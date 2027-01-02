// Scene c53_03 (n53_05 — V12 arch_ramadhan_lantern_editorial):
// Eid Mubarak silver brass lantern sapphire bokeh dark studio 4K
// 16:9 UHD (3840x2160) | 240f @ 24fps (10.0s) | Dark Mode | pbr_loop (SSIM == 1.0)
// Archetype: arch_ramadhan_lantern_editorial | Genre: seasonal_festive_timely (Category 15)
// Lighting Grammar: L5_OPTICAL_REFRACTION

import { GLSL_MICRO_CRAFT } from './lib/pbr-kit.glsl.js';
import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n53_05_eid_mubarak_silver_brass_lantern_sapphire_bokeh',
  conceptId: 'c53_03',
  title: 'Eid Mubarak silver brass lantern sapphire bokeh dark studio 4K',
  filename: 'Eid Mubarak silver brass lantern sapphire bokeh dark studio 4K.mp4',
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
// Optical & Architectural Constants (Tall Hexagonal Twin-Tier Eid Fanous Lantern)
// -----------------------------------------------------------------------------
const float FOCAL       = 2.68;
const float CAM_Z       = 3.80;
const vec3  PIVOT_WORLD = vec3(1.19, 1.56, 0.0);
const float PIVOT_DY    = 1.62;
const float S60         = 0.86602540378;
const float TAN30       = 0.57735026919;
const float S45         = 0.70710678118;

// Architectural Tier Vertical Anchors (Local Lantern Space)
const float Y_BOT_NECK  = -0.785; // Lower pavilion base -> drop finial collar
const float Y_T1_BOT    = -0.520; // Tier 1 main scalloped-ogee body bottom
const float Y_T1_TOP    =  0.160; // Tier 1 main body top -> cantilevered gallery
const float R_T1_BOT    =  0.268;
const float R_T1_TOP    =  0.342;
const float Y_T2_BOT    =  0.262; // Tier 2 recessed upper clerestory bottom
const float Y_T2_TOP    =  0.526; // Tier 2 upper clerestory top
const float R_T2_BOT    =  0.228;
const float R_T2_TOP    =  0.244;

// Lighting Rig (L5_OPTICAL_REFRACTION: champagne studio key + royal sapphire rim)
const vec3 L_KEY_DIR    = normalize(vec3(-0.56, 0.58, 0.59));
const vec3 L_RIM_DIR    = normalize(vec3(-0.84, 0.30, -0.45));
const vec3 L_RIGHT_RIM  = normalize(vec3( 0.82, 0.28, -0.50));

const int MAT_NONE      = 0;
const int MAT_FINIAL    = 1;
const int MAT_TIER1     = 2;
const int MAT_TIER2     = 3;
const int MAT_CORNICE   = 4;
const int MAT_BASE      = 5;
const int MAT_DOME      = 6;
const int MAT_CHAIN     = 7;
const int MAT_CRESCENT  = 8;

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

// Hardware-sqrt sRGB gamma (fast across 8.3M 4K pixels)
vec3 fastToSrgb(vec3 x) {
  vec3 c = max(x, vec3(0.0));
  vec3 s1 = sqrt(c);
  vec3 s2 = sqrt(s1);
  vec3 s3 = sqrt(s1 * s2);
  vec3 s4 = sqrt(s1 * s3);
  vec3 s5 = sqrt(s1 * s4);
  return mix(s4, s5, 0.54545);
}

float sdCrescent2D(vec2 p, float rOut, float rIn, vec2 offsetIn) {
  return max(length(p) - rOut, -(length(p - offsetIn) - rIn));
}

// Precomputed constant rotations (ZERO per-pixel sin/cos inside SDF raymarch loops!)
const mat2 ROT_CRES_DROP = mat2(0.97133797, 0.23770263, -0.23770263, 0.97133797); // rot2(-0.24)
const mat2 ROT_45        = mat2(S45, -S45, S45, S45);

// Fast high-contrast dual-tone metallic IBL (Polished/Brushed Sterling Silver-Champagne <-> Antique Brass)
vec3 fastDualMetalEnv(vec3 R, float directSun, float travelGlint, float brassMix) {
  float dx1 = (R.x + 0.26) * 2.5;
  float dy1 = (R.y - 0.16) * 3.0;
  float b1  = fastGauss(dx1 * dx1 + dy1 * dy1);

  float dx2 = (R.x - 0.24) * 2.6;
  float dy2 = (R.y + 0.22) * 3.4;
  float b2  = fastGauss(dx2 * dx2 + dy2 * dy2);

  // Crisp studio vertical strip softbox reflection for authentic gleaming sterling silver!
  float stripX = (R.x + 0.34) * 5.2;
  float stripY = (R.y - 0.08) * 1.4;
  float softbox = fastGauss(stripX * stripX + stripY * stripY);

  float skyBand = 0.12 + 0.56 * smoothstep(-0.40, 0.58, R.y * 0.55 - R.x * 0.45);
  float nx      = (R.x - 0.04) * 3.4;
  float negFill = 1.0 - 0.68 * fastGauss(nx * nx);

  // Deep royal-indigo metallic darks + crisp luminous sterling silver-champagne reflections (ZERO flat grey!)
  vec3 silShadow = vec3(0.0016, 0.0034, 0.0110);
  vec3 silAmb    = vec3(0.0068, 0.0145, 0.0380);
  vec3 silSatin  = vec3(0.76, 0.80, 0.90);
  vec3 silBright = vec3(2.38, 2.28, 2.12);

  // Rich antique burnished brass reflections
  vec3 brShadow  = vec3(0.009, 0.0040, 0.0010);
  vec3 brAmb     = vec3(0.024, 0.0120, 0.0032);
  vec3 brSatin   = vec3(1.16, 0.78, 0.28);
  vec3 brBright  = vec3(2.24, 1.68, 0.82);

  vec3 shCol  = mix(silShadow, brShadow, brassMix);
  vec3 amCol  = mix(silAmb,    brAmb,    brassMix);
  vec3 saCol  = mix(silSatin,  brSatin,  brassMix);
  vec3 hiCol  = mix(silBright, brBright, brassMix);

  vec3 ambRefl = shCol + amCol * (skyBand * 0.52 + b2 * 0.38) * negFill;
  vec3 litRefl = saCol * (skyBand * 0.24 + b1 * 0.78 + softbox * 0.85 + b2 * 0.26) * negFill * directSun
               + hiCol * ((b1 * b1 * 0.45 + softbox * softbox * 0.78) * (0.55 + 0.95 * travelGlint)) * directSun;
  return ambRefl + litRefl;
}

// -----------------------------------------------------------------------------
// Compact 3-Axis O(1) Regular Hexagonal Frustum Intersector (25% faster than Oct!)
// Faces at 0, +/-60, +/-120, 180 deg around Y (front face aligns cleanly to +Z)
// -----------------------------------------------------------------------------
bool iHexFrustum(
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
  float yTermRo = -kSlope * ro.y;
  float yTermRd = -kSlope * rd.y;

  for (int a = 0; a < 3; a++) {
    vec2 h = (a == 0) ? vec2(0.0, 1.0)
           : (a == 1) ? vec2(S60, 0.5)
                      : vec2(-S60, 0.5);
    float pH = dot(ro.xz, h);
    float dH = dot(rd.xz, h);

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
// Lipschitz-Safe C1 Architectural Lathe SDFs (6-Rib Slender Cupola, Crown Spire,
// Elongated Drop Pendant + Interlocked 3D Beveled Hanging Crescent Finial)
// -----------------------------------------------------------------------------
float domeProfileR(float y, vec2 xzNorm) {
  // Smooth, silky Moroccan onion-ogee cupola (y = 0.580 R=0.256 -> slender tip R=0.026, ZERO rib pinching!)
  float t = clamp((y - 0.580) / (0.935 - 0.580), 0.0, 1.0);
  float omt = 1.0 - t;
  float ogee = omt * omt * (1.0 + 1.66 * t) * (0.96 + 0.14 * sin(t * PI));
  float baseR = 0.026 + 0.232 * ogee;

  // C2-smooth 6-fold architectural sterling-silver meridian flutes (tapered cleanly above base collar!)
  float c = xzNorm.y;
  float c2 = c * c;
  float c6 = c2 * (c2 * (32.0 * c2 - 48.0) + 18.0) - 1.0;
  float ribH = clamp(0.5 - 0.5 * c6, 0.0, 1.0);
  float ribC = ribH * ribH;
  float ribEnv = smoothstep(0.10, 0.26, t) * smoothDown(0.72, 0.92, t);
  return baseR + 0.0082 * ribC * ribEnv;
}

float sdDomeLathe(vec3 p) {
  float r = length(p.xz);
  vec2 xzN = p.xz / max(r, 1e-5);
  float dOgee = (r - domeProfileR(p.y, xzN)) * 0.65;
  dOgee = max(dOgee, 0.578 - p.y);
  dOgee = max(dOgee, p.y - 0.938);
  // Smooth C2 rounded collar torus seating cupola seamlessly onto Tier 2 crown cornice
  float dBaseBead = length(vec2(r - 0.244, p.y - 0.586)) - 0.014;
  return smin(dOgee, dBaseBead, 0.014);
}

vec3 calcDomeNormal(vec3 p) {
  const vec2 k = vec2(1.0, -1.0);
  const float e = 0.0018;
  return normalize(
    k.xyy * sdDomeLathe(p + k.xyy * e) +
    k.yyx * sdDomeLathe(p + k.yyx * e) +
    k.yxy * sdDomeLathe(p + k.yxy * e) +
    k.xxx * sdDomeLathe(p + k.xxx * e)
  );
}

// Precision Lathe-Turned Crown Spire + Crisp Stepped Brass Collar + Bail Ring (y in [0.922 .. 1.125])
float sdSpireSolid(vec3 p) {
  float r = length(p.xz);
  // 1. Rounded sterling-silver seating collar torus crowning cupola apex
  float dCollar = length(vec2(r - 0.035, p.y - 0.936)) - 0.0125;
  // 2. Clean precision lathe-turned stepped antique-brass bevel collar (ZERO wavy wobble!)
  float dBrassRing = length(vec2(r - 0.042, p.y - 0.964)) - 0.0095;
  float dBrassBead = length(vec2(r - 0.030, p.y - 0.978)) - 0.0058;
  // 3. Turned spindle neck
  float dNeck = max(r - 0.019, max(0.928 - p.y, p.y - 1.062));
  // 4. Sterling silver finial orb (y = 1.012)
  float dOrb = length(p - vec3(0.0, 1.012, 0.0)) - 0.034;
  // 5. Stepped upper cap bead beneath bail ring (y = 1.054)
  float dCap = length(vec2(r - 0.014, p.y - 1.054)) - 0.0092;
  // 6. Forged circular bail ring in XY plane (y = 1.088)
  vec3 pb = p - vec3(0.0, 1.088, 0.0);
  float dBail = length(vec2(length(pb.xy) - 0.028, pb.z)) - 0.0082;

  float dBase = smin(dCollar, smin(dBrassRing, dBrassBead, 0.004), 0.005);
  float dTurned = smin(dBase, smin(dNeck, smin(dOrb, dCap, 0.006), 0.006), 0.006);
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

// Sculpted Lower Drop Pendant + Interlocked 3D Beveled Hanging Crescent Finial (y in [-1.125 .. -0.775])
float sdDropLathe(vec3 p) {
  float r = length(p.xz);
  // Upper silver turned drop pendant
  float dCollar = length(vec2(r - 0.072, p.y + 0.788)) - 0.015;
  float dNeck   = max(r - 0.021, max(-0.900 - p.y, p.y + 0.782));
  float dOrb    = length(p - vec3(0.0, -0.875, 0.0)) - 0.044;
  float tCap    = clamp((-0.905 - p.y) / 0.045, 0.0, 1.0);
  float dCap    = max((r - mix(0.028, 0.010, tCap)) * 0.74, max(-0.952 - p.y, p.y + 0.900));
  float dUpper  = smin(smin(dCollar, dNeck, 0.010), smin(dOrb, dCap, 0.010), 0.009);

  // Forged antique-brass jump ring (YZ plane) interlocking drop cap into hanging crescent finial
  vec3 pr = p - vec3(0.0, -0.962, 0.0);
  float dJump = length(vec2(length(pr.yz) - 0.016, pr.x)) - 0.0046;

  // 3D Beveled Sculpted Brass Hilal Crescent Finial (center y = -1.044, bold heirloom R = 0.074!)
  vec3 pq = p - vec3(0.0, -1.044, 0.0);
  vec2 qc = ROT_CRES_DROP * pq.xy;
  float dC2 = sdCrescent2D(qc, 0.074, 0.059, vec2(0.025, 0.007));
  vec2 wC = vec2(max(dC2, 0.0), max(abs(pq.z) - 0.0082, 0.0));
  float dCres = min(max(dC2, abs(pq.z) - 0.0082), 0.0) + length(wC) - 0.0052;

  // Micro suspension pin + 3D diamond-faceted star charm suspended inside crescent hollow
  vec3 ps = p - vec3(0.018, -1.040, 0.0);
  float dPin = max(length(p.xz - vec2(0.018, 0.0)) - 0.0028, max(p.y + 0.978, -1.032 - p.y));
  vec3 as = abs(ps);
  float dOct = (as.x + as.y + as.z * 1.45 - 0.0205) * 0.577;
  vec2 qs = abs(ROT_45 * ps.xy);
  float dOct2 = (qs.x + qs.y + as.z * 1.45 - 0.0205) * 0.577;
  float dStar = min(dOct, dOct2);

  return min(min(dUpper, dJump), min(dCres, min(dPin, dStar)));
}

vec3 calcDropNormal(vec3 p) {
  const vec2 k = vec2(1.0, -1.0);
  const float e = 0.0010;
  return normalize(
    k.xyy * sdDropLathe(p + k.xyy * e) +
    k.yyx * sdDropLathe(p + k.yyx * e) +
    k.yxy * sdDropLathe(p + k.yxy * e) +
    k.xxx * sdDropLathe(p + k.xxx * e)
  );
}

// Articulated 3D Silver-Champagne & Brass Chain (Link 0 orthogonally hooks into XY bail ring!)
float sdOvalLink(vec3 p) {
  vec3 q = vec3(p.x, max(abs(p.y) - 0.023, 0.0), p.z);
  return length(vec2(length(q.xy) - 0.019, q.z)) - 0.0074;
}

float sdChain(vec3 p) {
  const float PITCH = 0.062;
  float yRel = p.y - 1.126;
  float id = floor(yRel / PITCH + 0.5);
  float dMin = 1e9;
  for (int k = -1; k <= 1; k++) {
    float idx = id + float(k);
    if (idx < 0.0) continue;
    vec3 q = vec3(p.x, yRel - idx * PITCH, p.z);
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
// Physical Pierced-Metal Aperture Helper (3-Zone Thick Metalwork Bevel)
// Returns vec3(holeVoidMask, recessedDarkWallMask, outerCatchlightLipMask)
// -----------------------------------------------------------------------------
vec3 evalPiercedRim(float dHole, float aa, float rimW) {
  float holeVoid = smoothDown(-aa * 1.1, aa * 1.1, dHole + rimW * 0.25);
  float darkWall = smoothDown(-aa * 1.1, aa * 1.1, dHole - rimW * 0.55) * (1.0 - holeVoid);
  float lipDist  = (dHole - rimW * 1.05) / max(rimW * 0.85, 1e-4);
  float catchLip = fastGauss(lipDist * lipDist) * (1.0 - holeVoid) * (1.0 - darkWall * 0.65);
  return vec3(holeVoid, darkWall, catchLip);
}

// Regal Open Moroccan 8-Point Star Medallion + Slender Leaded Tracery (Tier 1)
float sdImperialTracery(vec2 p) {
  // Center medallion slightly above chamber midpoint (y = +0.020)
  vec2 pm = p - vec2(0.0, 0.020);
  vec2 q = abs(pm);
  vec2 qs = (q.x < q.y) ? q.yx : q.xy;

  // Outer 8-point Khatam star ring (radius ~0.072m)
  float sqA = max(abs(qs.x - 0.056), qs.y - 0.056);
  float sqB = max(abs((qs.x + qs.y) * S45 - 0.056), (qs.x - qs.y) * S45 - 0.056);
  float dStarOuter = min(abs(sqA), abs(sqB));

  // Inner smaller 8-point compass core (open center lets candle flame shine clearly!)
  float inA = max(abs(qs.x - 0.028), qs.y - 0.028);
  float inB = max(abs((qs.x + qs.y) * S45 - 0.028), (qs.x - qs.y) * S45 - 0.028);
  float dStarInner = min(abs(inA), abs(inB));

  // Slender structural leaded strapwork connecting medallion to arch & lower sill
  float dDiagStrap = max(abs(q.x - q.y * 0.68) * 0.82, 0.056 - length(pm));
  float dVertAxis  = max(q.x, 0.056 - abs(pm.y));
  // Lower arched apron diamond bar at y ~ -0.205
  vec2 pb = vec2(abs(p.x), p.y + 0.215);
  float dBotDiam   = abs(abs(pb.x * 1.15) + abs(pb.y * 1.35) - 0.095) * 0.62;
  float dBotRing   = max(dBotDiam, -p.y - 0.305);

  return min(min(dStarOuter, dStarInner), min(min(dDiagStrap, dVertAxis), dBotRing));
}

// Tier 1 Main Hexagonal Scalloped-Ogee Window Panel (Continuous C1 Arch-to-Stile Joinery + Grazing Filter!)
void evalTier1Panel(
  vec2 pMetric, float halfSideW, float aaMetric, float grazeFilter,
  out float silverFrameMask, out float brassFiligreeMask,
  out vec3 pinRim, out vec2 bevelDir
) {
  float axM = abs(pMetric.x);
  float halfH = (Y_T1_TOP - Y_T1_BOT) * 0.5; // 0.340
  float stileX = halfSideW - 0.025;

  // Brushed sterling silver corner colonnettes (0.025m) & horizontal sill/lintel rails (0.040m)
  float dPillar = stileX - axM;
  float dRail   = (halfH - 0.040) - abs(pMetric.y);
  float dRect   = max(-dPillar, -dRail);

  // C1-continuous scalloped Moroccan ogee arch: meets vertical side colonnette stiles tangent-flush at y=archSpringY!
  // For y <= archSpringY, dyArch == 0 => dArch == axM - stileX == -dPillar (ZERO cut ends or step jump!)
  float archSpringY = 0.068;
  float archOffX    = 0.088;
  float dyArch      = max(pMetric.y - archSpringY, 0.0);
  float archR       = stileX + archOffX;
  float dArchArc    = length(vec2(axM + archOffX, dyArch)) - archR;
  float cusp        = 0.0;
  pinRim            = vec3(0.0);

  if (pMetric.y > archSpringY) {
    float angA = atan(dyArch, axM + archOffX);
    cusp = 0.0068 * sin(angA * 14.0)
         * smoothstep(archSpringY + 0.014, archSpringY + 0.048, pMetric.y)
         * smoothDown(0.264, 0.294, pMetric.y) * grazeFilter;

    // Pierced antique-brass filigree rosettes in upper arch spandrels (grazing band-limited!)
    if (pMetric.y > 0.140 && pMetric.y < 0.296 && axM < stileX - 0.002 && grazeFilter > 0.05) {
      vec2 sp1 = vec2(axM - 0.100, pMetric.y - 0.246);
      vec2 sp2 = vec2(axM - 0.060, pMetric.y - 0.273);
      vec2 sp3 = vec2(axM - 0.126, pMetric.y - 0.194);
      float dPin = min(length(sp1) - 0.0112, min(length(sp2) - 0.0072, length(sp3) - 0.0068));
      if (grazeFilter > 0.30) {
        float aSp = atan(sp1.y, sp1.x);
        float dotRing = length(vec2(length(sp1) - 0.0215, sin(aSp * 8.0) * 0.0038)) - 0.0036;
        dPin = min(dPin, mix(1.0, dotRing, smoothstep(0.30, 0.60, grazeFilter)));
      }
      float inSpandrel = smoothstep(aaMetric * 2.4, aaMetric * 5.2, dArchArc + cusp)
                       * smoothDown(-aaMetric * 5.2, -aaMetric * 2.4, dRect);
      pinRim = evalPiercedRim(dPin, aaMetric, 0.0025) * (inSpandrel * grazeFilter);
    }
  }

  float dArch = dArchArc + cusp;
  float dOpen = max(dRect, dArch);
  float solidOuter = smoothstep(-aaMetric * 1.25, aaMetric * 1.25, dOpen) * (1.0 - pinRim.x);

  // Continuous antique-brass inner molding smoothly uniting the scalloped ogee arch into both vertical jambs & sill!
  float isSpandrelBrass = smoothstep(0.0, 0.008, pMetric.y - archSpringY)
                        * smoothstep(-aaMetric * 1.2, aaMetric * 1.2, dArch)
                        * smoothDown(-0.004, 0.004, dRect + 0.002);
  float dArchCollar = abs(dOpen + 0.0085) - 0.0066;
  float archCollarMask = smoothDown(-aaMetric * 1.25, aaMetric * 1.25, dArchCollar);

  // Open interior antique-brass imperial 8-point medallion & slender tracery (band-limited at extreme grazing!)
  float dTrac = sdImperialTracery(pMetric);
  const float STRUT_HW = 0.0045;
  float insideOpen = smoothDown(-aaMetric * 1.25, aaMetric * 1.25, dOpen);
  float tracMask = smoothDown(-aaMetric * 1.35, aaMetric * 1.35, dTrac - STRUT_HW) * insideOpen * smoothstep(0.08, 0.36, grazeFilter);

  brassFiligreeMask = clamp(max(max(isSpandrelBrass * solidOuter, archCollarMask * (1.0 - pinRim.x)), tracMask), 0.0, 1.0);
  silverFrameMask   = clamp(solidOuter * (1.0 - isSpandrelBrass) * (1.0 - archCollarMask * 0.85), 0.0, 1.0);

  // Analytic surface bevel normals for crisp specular catchlights
  float bp = abs(dPillar) * 72.0;
  float br = abs(dRail) * 72.0;
  vec2 gPillar = vec2(sign(pMetric.x) * fastGauss(bp * bp), 0.0);
  vec2 gRail   = vec2(0.0, sign(pMetric.y) * fastGauss(br * br));
  vec2 gArch   = vec2(0.0);
  if (pMetric.y > archSpringY) {
    float ba = abs(dArch) * 66.0;
    gArch = normalize(vec2(sign(pMetric.x) * (axM + archOffX), dyArch + 1e-4)) * fastGauss(ba * ba) * smoothstep(archSpringY, archSpringY + 0.012, pMetric.y);
  }

  vec2 gStrut = vec2(0.0);
  if (tracMask > 0.01) {
    vec2 gK = vec2(
      sdImperialTracery(pMetric + vec2(0.0014, 0.0)) - dTrac,
      sdImperialTracery(pMetric + vec2(0.0, 0.0014)) - dTrac
    );
    float kLen = length(gK);
    if (kLen > 1e-5) {
      gStrut = (gK / kLen) * clamp((STRUT_HW - dTrac) / STRUT_HW, -1.0, 1.0) * tracMask;
    }
  }

  bevelDir = gPillar * 0.72 + gRail * 0.72 + gArch * 0.62 + gStrut * 0.56;
}

// Tier 2 Structurally Connected Moroccan Brass Trellis SDF (Diamond Medallion + Anchored Vertical/Transom Muntins!)
float sdTier2Trellis(vec2 pMetric) {
  float axM   = abs(pMetric.x);
  float xPair = abs(axM - 0.062);
  float yRel  = pMetric.y + 0.008;
  // Central diamond leaded medallion (open golden center)
  float dDiam = abs(xPair * 1.15 + abs(yRel) - 0.024) * 0.66;
  // Physically anchored vertical muntin bar joining top arch apex & bottom sill cleanly into diamond tips!
  float dVBar = max(xPair, 0.023 - abs(yRel));
  // Physically anchored horizontal transom bar joining left & right lancet stiles into diamond corners!
  float dHBar = max(abs(yRel), 0.020 - xPair);
  return min(dDiam, min(dVBar, dHBar));
}

// Tier 2 Recessed Upper Clerestory Panel: Twin Pointed Lancets with Anchored Gold-Brass Trellis Muntins!
void evalTier2Panel(
  vec2 pMetric, float halfSideW, float aaMetric, float grazeFilter,
  out float silverFrameMask, out float brassTrimMask, out vec2 bevelDir
) {
  float axM = abs(pMetric.x);
  float halfH = (Y_T2_TOP - Y_T2_BOT) * 0.5; // 0.132

  // Outer silver pillars (0.019m), center twin-arch divider mullion (0.012m), top/bottom rails (0.022m)
  float dOuterP = (halfSideW - 0.019) - axM;
  float dMidP   = axM - 0.012;
  float dRail   = (halfH - 0.022) - abs(pMetric.y);
  float dRect   = max(max(-dOuterP, -dMidP), -dRail);

  // Twin pointed Moroccan lancet arches C1-joined to vertical lancet stiles (zero cut ends!)
  float xPair = abs(axM - 0.062);
  float springY = 0.022;
  float dyA = max(pMetric.y - springY, 0.0);
  float dArc = length(vec2(xPair + 0.024, dyA)) - 0.073;
  float cusp = 0.0;
  if (pMetric.y > springY) {
    float ang = atan(dyA, xPair + 0.024);
    cusp = 0.0024 * sin(ang * 10.0) * smoothstep(springY + 0.008, springY + 0.024, pMetric.y) * grazeFilter;
  }
  float dArch = dArc + cusp;

  float dOpen = max(dRect, dArch);
  float solidFrame = smoothstep(-aaMetric * 1.25, aaMetric * 1.25, dOpen);
  float insideOpen = 1.0 - solidFrame;

  // Antique-brass arched border trim + physically anchored gold-brass diamond trellis muntin bars!
  const float T2_HW = 0.0036;
  float dBrassBorder = abs(dOpen + 0.0055) - 0.0048;
  float dTrellis     = sdTier2Trellis(pMetric);
  float brassMaskA   = smoothDown(-aaMetric * 1.2, aaMetric * 1.2, dBrassBorder);
  float brassMaskB   = smoothDown(-aaMetric * 1.3, aaMetric * 1.3, dTrellis - T2_HW) * insideOpen * smoothstep(0.10, 0.36, grazeFilter);
  float isSpandrel   = smoothstep(0.0, 0.006, pMetric.y - springY)
                     * smoothstep(-aaMetric * 1.2, aaMetric * 1.2, dArch)
                     * smoothDown(-0.004, 0.004, dRect);

  brassTrimMask   = clamp(max(max(brassMaskA, brassMaskB), isSpandrel * solidFrame), 0.0, 1.0);
  silverFrameMask = clamp(solidFrame * (1.0 - isSpandrel) * (1.0 - brassMaskA * 0.85), 0.0, 1.0);

  float bp = abs(dOuterP) * 90.0;
  float bm = abs(dMidP) * 90.0;
  float br = abs(dRail) * 90.0;
  vec2 gFrame = vec2(sign(pMetric.x) * (fastGauss(bp * bp) - fastGauss(bm * bm) * 0.8), sign(pMetric.y) * fastGauss(br * br)) * 0.65;

  // Matching metallic 3D bevel relief on Tier 2 trellis muntins!
  vec2 gTrellis = vec2(0.0);
  if (brassMaskB > 0.01) {
    vec2 gK = vec2(
      sdTier2Trellis(pMetric + vec2(0.0012, 0.0)) - dTrellis,
      sdTier2Trellis(pMetric + vec2(0.0, 0.0012)) - dTrellis
    );
    float kLen = length(gK);
    if (kLen > 1e-5) {
      gTrellis = (gK / kLen) * clamp((T2_HW - dTrellis) / T2_HW, -1.0, 1.0) * brassMaskB * 0.58;
    }
  }
  bevelDir = gFrame + gTrellis;
}

// -----------------------------------------------------------------------------
// Single-Dispatch Dual-Tone Tactile Brushed Sterling Silver-Champagne & Antique Brass PBR
// Nyquist-clamped 12:1 anisotropic brushed satin grain visible at 1:1 4K (zero moire!)
// -----------------------------------------------------------------------------
vec3 shadeDualToneMetal(
  vec3 posL, vec3 N, vec3 V, vec3 T,
  float ao, float pxWorld, float flamePower, float patinaAmt, float brassMix, float phase
) {
  vec3 B = normalize(cross(N, T));
  float cosAng = max(abs(dot(N, V)), 0.16);
  float grazeVis = smoothstep(0.16, 0.42, cosAng);

  // Tactile Nyquist-clamped micro-brushed satin silver/brass anisotropic grain (12:1 stretched hairlines!)
  float fCross = nyquistBrushFreq(360.0, pxWorld, cosAng, 0.22);
  float uAlong = dot(posL, T) * 24.0;
  float uCross = dot(posL, B) * fCross;
  float b1 = vnoise(vec2(uAlong, uCross)) - 0.5;
  float b2 = vnoise(vec2(uAlong * 2.1 + 7.3, uCross * 1.85 + 3.1)) - 0.5;
  float brushGrain = (b1 * 0.66 + b2 * 0.34) * grazeVis;
  float fineRipple = sin(uCross * 1.6 + b1 * 2.4) * 0.014 * grazeVis;

  vec3 Np = normalize(N + B * (brushGrain * 0.115 + fineRipple) + T * (b2 * 0.024 * grazeVis));

  vec3 f0Silver = mix(vec3(0.90, 0.90, 0.94), vec3(0.09, 0.12, 0.23), patinaAmt) * (1.0 + brushGrain * 0.12);
  vec3 f0Brass  = mix(vec3(0.97, 0.72, 0.26), vec3(0.20, 0.09, 0.024), patinaAmt) * (1.0 + brushGrain * 0.10);
  vec3 f0Metal  = mix(f0Silver, f0Brass, brassMix);

  float ndv  = clamp(dot(Np, V), 0.0, 1.0);
  float fres = pow4(1.0 - ndv);
  vec3 F     = f0Metal + (vec3(1.0) - f0Metal) * fres;

  vec3 R = reflect(-V, Np);
  float travelGlint = 0.52 + 0.48 * cos(phase - 0.40 + posL.y * 1.65);
  vec3 envMetal = fastDualMetalEnv(R, 0.92 * ao, travelGlint, brassMix) * (1.0 + brushGrain * 0.22);

  // 1. Primary Warm Champagne-Ivory Studio Key Light (crisp anisotropic brushed specular!)
  vec3 Hk = normalize(L_KEY_DIR + V);
  float ndlK = clamp(dot(Np, L_KEY_DIR), 0.0, 1.0);
  float spK  = fastSpec(max(dot(Np, Hk), 0.0), mix(152.0, 52.0, patinaAmt));
  float spK2 = fastSpec(max(dot(Np, Hk), 0.0), mix(38.0, 18.0, patinaAmt));
  vec3 keyTint = mix(vec3(1.48, 1.43, 1.34), vec3(1.58, 1.06, 0.36), brassMix);
  vec3 keyCol  = keyTint * (ndlK * mix(0.06, 0.14, brassMix) + (spK * 2.10 + spK2 * 0.40) * (1.0 + brushGrain * 0.26)) * ao;

  // 2. Internal Lantern Warm Molten-Amber Candle Bounce
  vec3 toFlame = vec3(0.0, -0.14, 0.0) - posL;
  float dFlame = length(toFlame) + 0.18;
  vec3 Lf = toFlame / max(dFlame, 1e-4);
  float ndlF = clamp(dot(Np, Lf) * 0.62 + 0.18, 0.0, 1.0);
  float spF  = fastSpec(max(dot(Np, normalize(Lf + V)), 0.0), 58.0);
  float attF = flamePower / (0.24 + dFlame * dFlame * 2.6);
  vec3 warmBounce = vec3(1.82, 0.88, 0.18) * (ndlF * 0.16 + spF * 1.12) * attF;

  // 3. Royal Midnight Sapphire-Cobalt Rim Light (vivid metallic edge sculpture!)
  vec3 Hr = normalize(L_RIM_DIR + V);
  float ndlR = clamp(dot(Np, L_RIM_DIR), 0.0, 1.0);
  float spR  = fastSpec(max(dot(Np, Hr), 0.0), 82.0);
  vec3 coolRim = vec3(0.16, 0.48, 1.24) * (ndlR * 0.09 + spR * 1.32) * (0.40 + 0.60 * fres);

  // 4. Right Rear Sapphire-Champagne Separation Edge Light
  vec3 Hr2 = normalize(L_RIGHT_RIM + V);
  float spR2 = fastSpec(max(dot(Np, Hr2), 0.0), 66.0);
  vec3 rightRim = mix(vec3(0.24, 0.56, 1.05), vec3(0.86, 0.56, 0.18), brassMix) * spR2 * (0.35 + 0.65 * fres) * 0.78;

  float envWeight = mix(0.62, 0.18, patinaAmt);
  vec3 ambBase = mix(vec3(0.0018, 0.0038, 0.0105), vec3(0.0055, 0.0024, 0.0006), brassMix);
  return envMetal * F * envWeight
       + F * (keyCol + warmBounce + coolRim + rightRim)
       + ambBase * ao;
}

// -----------------------------------------------------------------------------
// Translucent Ribbed/Frosted Moroccan Honey-Amber Stained Glass
// C1-filleted optical reeding + Grazing-angle Nyquist band-limiting (ZERO stippling!)
// -----------------------------------------------------------------------------
vec3 shadeAmberStainedGlass(
  vec3 pHit, vec3 nFace, vec3 V, vec3 rdL,
  vec2 fuv, vec2 pMetric, float tEnter, float tExit,
  float flamePower, float phase, float yawAng, bool isClerestory
) {
  // Grazing-angle Nyquist band-limit so far-right narrow facet stays silky jewel amber (ZERO stipple!)
  float ndvFace = abs(dot(nFace, V));
  float grazeBand = smoothstep(0.18, 0.46, ndvFace);

  // C1-filleted cylindrical optical glass reeds (tapered cleanly at absU=1.0 -> zero 1px jaggies!)
  float reedScale = isClerestory ? 52.0 : 44.0;
  float reedCoord = pMetric.x * reedScale + 0.15 * vnoise(pMetric * 18.0) * grazeBand;
  float uReed = fract(reedCoord) * 2.0 - 1.0;
  float absU = abs(uReed);
  float valleyFillet = 1.0 - smoothstep(0.80, 1.0, absU);
  float reedSlope = uReed * valleyFillet * 0.24 * grazeBand;

  // Hand-blown frosted seed-glass micro-ripple (strictly band-limited at grazing!)
  float seedRipple = sin(pMetric.x * 76.0 + pMetric.y * 60.0) * sin(pMetric.y * 86.0 - pMetric.x * 52.0) * 0.022 * grazeBand;

  vec3 T = normalize(cross(vec3(0.0, 1.0, 0.0), nFace));
  vec3 B = cross(nFace, T);
  vec3 Nglass = normalize(nFace + T * (reedSlope + seedRipple) + B * (seedRipple * 0.60));

  vec3 rdRefr = refract(rdL, Nglass, 1.0 / 1.52);
  if (dot(rdRefr, rdRefr) < 0.01) rdRefr = rdL;

  float denomAxis = max(dot(rdRefr.xz, rdRefr.xz), 1e-4);
  float tAxis = clamp(-dot(pHit.xz, rdRefr.xz) / denomAxis, 0.04, max(tExit - tEnter, 0.14));
  vec3 pCore = pHit + rdRefr * tAxis;

  // Beer-Lambert molten honey-amber -> rich deep cognac spectral absorption
  float ndv = clamp(dot(Nglass, V), 0.08, 1.0);
  float mUV = max(abs(fuv.x), abs(fuv.y));
  float edgeThick = 0.24 + 1.15 * (mUV * mUV) + 0.50 * (1.0 - ndv);
  vec3 amberTransmit = evalBeerLambert(edgeThick, vec3(0.42, 1.66, 4.75));

  float edgeAO = smoothDown(0.58, 0.85, abs(fuv.x)) * smoothDown(0.66, 0.88, abs(fuv.y));
  float mullionAO = 0.28 + 0.72 * edgeAO;

  vec3 glassCol = vec3(0.0);
  float causticDrive = 0.0;

  if (!isClerestory) {
    // Tier 1 Main Chamber: Living Dancing Teardrop Candle Flame (1x + 3x harmonics -> distinct 4-frame motion!)
    float swayFlameX = 0.024 * sin(phase + 0.50) + 0.012 * sin(3.0 * phase - 0.35);
    float swayFlameZ = 0.018 * cos(phase - 0.25) + 0.009 * cos(3.0 * phase + 0.95);
    float flameY     = -0.205 + 0.020 * sin(3.0 * phase + 0.40) + 0.012 * cos(phase - 0.70);

    vec3 qF = pCore - vec3(swayFlameX, flameY, swayFlameZ);
    float tipTaper = 1.0 - 0.48 * clamp((qF.y + 0.02) / 0.18, 0.0, 0.85);
    float reedStretch = 1.0 + 0.26 * (1.0 - absU * absU) * grazeBand;
    vec3 qTip   = vec3(qF.x / (0.042 * tipTaper * reedStretch), (qF.y - 0.036) / 0.128, qF.z / (0.048 * tipTaper));
    vec3 qOuter = vec3(qF.x / (0.086 * reedStretch), (qF.y - 0.026) / 0.185, qF.z / (0.092));

    float flameHeart = fastGauss(dot(qTip, qTip) * 2.45);
    float flameBody  = fastGauss(dot(qOuter, qOuter) * 1.65);
    float flameHalo  = fastGauss(dot(qF.xy / vec2(0.22, 0.30), qF.xy / vec2(0.22, 0.30)) * 1.45);
    float wideGlow   = fastGauss(dot(fuv * vec2(0.95, 0.90), fuv * vec2(0.95, 0.90)) * 1.35);

    // Sculpted warm ivory beeswax pillar candle below flame (y in [-0.50, -0.25])
    float dCandleX   = length(pCore.xz) - 0.074;
    float candleMask = smoothDown(-0.018, 0.026, dCandleX) * smoothstep(-0.52, -0.45, pCore.y) * smoothDown(-0.25, -0.21, pCore.y);
    float dw         = max(-0.23 - pCore.y, 0.0) * 7.8;
    float waxSSS     = candleMask / (1.0 + dw * (1.0 + 0.5 * dw));
    float pedMask    = smoothDown(-0.02, 0.03, length(pCore.xz) - 0.125) * smoothDown(-0.48, -0.42, pCore.y);

    // High-contrast molten amber glass: incandescent champagne heart -> saffron-amber -> deep cognac glass borders!
    vec3 heartCol  = vec3(4.15, 2.75, 0.95) * flameHeart * 1.02;
    vec3 bodyCol   = vec3(2.45, 1.18, 0.19) * flameBody * 0.85;
    vec3 midAmber  = vec3(1.50, 0.52, 0.055) * (flameHalo * 0.82 + wideGlow * 0.34);
    vec3 waxGlow   = vec3(1.25, 0.56, 0.10) * waxSSS * 0.54;
    vec3 deepGlass = vec3(0.16, 0.038, 0.004) * (0.35 + 0.65 * wideGlow);

    glassCol = (heartCol + bodyCol + midAmber + waxGlow + deepGlass) * amberTransmit * mullionAO * flamePower;
    glassCol *= (1.0 - 0.56 * pedMask);
    glassCol = mix(glassCol, glassCol * vec3(0.60, 0.42, 0.26), candleMask * smoothDown(-0.37, -0.27, pCore.y) * 0.54);
    causticDrive = flameBody * 0.72 + flameHalo * 0.34;
  } else {
    // Tier 2 Upper Clerestory: Deep honey-amber candle glow rising cleanly into upper gallery!
    float riseGrad = smoothDown(-0.48, 0.88, fuv.y);
    float centerGlow = fastGauss(fuv.x * fuv.x * 1.75) * (0.42 + 0.58 * riseGrad);
    float shimmerWave = 0.80 + 0.20 * sin(pMetric.x * 26.0 - phase * 3.0 + yawAng * 5.0);
    vec3 clerCore  = vec3(2.85, 1.56, 0.34) * centerGlow * (0.62 + 0.38 * riseGrad) * shimmerWave;
    vec3 clerMid   = vec3(1.36, 0.49, 0.058) * (0.34 + 0.66 * riseGrad);
    vec3 clerEdge  = vec3(0.15, 0.036, 0.004);
    glassCol = (clerCore + clerMid + clerEdge) * amberTransmit * mullionAO * flamePower * 0.90;
    causticDrive = centerGlow * 0.64;
  }

  // Refracted internal flame caustic streaks (strictly Nyquist-attenuated at grazing angles!)
  float reedFocus = 1.0 - absU * absU;
  float waveShift = 0.5 + 0.5 * sin(reedCoord * TAU + yawAng * 6.0 + sin(phase * 3.0 + pMetric.y * 8.0) * 0.85);
  float causticRib = pow4(reedFocus * (0.48 + 0.52 * waveShift)) * valleyFillet * causticDrive * 0.64 * grazeBand;
  glassCol += vec3(2.55, 1.52, 0.40) * causticRib * amberTransmit * flamePower;

  // Dynamic swinging dielectric Fresnel + sapphire studio reflection (grazing-gated!)
  float omv = 1.0 - ndv;
  float grazeGate = smoothstep(0.14, 0.38, ndvFace);
  float fres = (0.04 + 0.96 * pow4(omv) * omv) * (0.28 + 0.72 * grazeGate);
  vec3 R = reflect(-V, Nglass);
  vec3 dynKey = normalize(L_KEY_DIR + vec3(0.34 * sin(yawAng * 3.0), 0.08 * cos(phase), 0.0));
  float spReed = fastSpec(max(dot(Nglass, normalize(dynKey + V)), 0.0), 94.0);
  float domeArc = evalGrazingDomeArc(R, Nglass, V, dynKey);
  vec3 reflCol = vec3(1.24, 1.08, 0.78) * (spReed * 0.58 + domeArc * 0.30) * grazeGate
               + vec3(0.04, 0.18, 0.54) * fres * 0.66;

  return glassCol + reflCol * (0.20 + 0.80 * fres);
}

// 6-Fold Pierced Moroccan Cupola Dome Vents with Metric-Projected Analytic AA (razor-clean up to steep apex!)
vec3 evalDomeFiligreePinholes(float phi, float y, float aaDome) {
  float t = clamp((y - 0.612) / (0.892 - 0.612), 0.0, 1.0);
  if (t <= 0.05 || t >= 0.86) return vec3(0.0);
  float gore = fract((phi / TAU) * 6.0 + 0.25) - 0.5;
  float rowCoord = t * 4.5;
  float rowV = fract(rowCoord) - 0.5;
  float diam = (abs(gore) * 1.40 + abs(rowV) * 0.90) - (0.146 * (1.0 - 0.34 * t));
  float uSide = abs(gore) - 0.24;
  float dSide = length(vec2(uSide * 1.72, (fract(rowCoord + 0.5) - 0.5) * 0.92)) - (0.068 * (1.0 - 0.32 * t));
  float dMin = min(diam, dSide);
  float env = smoothDown(0.31, 0.40, abs(gore)) * smoothstep(0.06, 0.15, t) * smoothDown(0.76, 0.85, t);
  return evalPiercedRim(dMin, aaDome, max(0.024, aaDome * 1.35)) * env;
}

// -----------------------------------------------------------------------------
// Single-Dispatch Tall Hexagonal Twin-Tier Eid Fanous Intersector & Shader
// Unified Rigid Pendulum Assembly (Chain -> Crown -> Cupola -> Tier 2 -> Tier 1 -> Crescent Drop!)
// -----------------------------------------------------------------------------
vec4 evalLantern3D(vec3 roW, vec3 rdW, float pxWorld, float phase, float flamePower, mat2 rSwayInv, mat2 rYawInv, float yawAng) {
  vec3 roP = roW - PIVOT_WORLD;
  vec3 rdP = rdW;
  roP.xy = rSwayInv * roP.xy;
  rdP.xy = rSwayInv * rdP.xy;
  vec3 roL = roP + vec3(0.0, PIVOT_DY, 0.0);
  vec3 rdL = rdP;
  roL.xz = rYawInv * roL.xz;
  rdL.xz = rYawInv * rdL.xz;

  vec2 bbAll = iCylinderY(roL, rdL, 0.46, -1.14, 1.78);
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

  // 1..3: Single-Site Loop over Hexagonal Twin-Tier Frustums (fast Y-band skipping!)
  if (yEst > -0.88 && yEst < 0.66) {
    bool midTier1Only = (yEst > -0.44 && yEst < 0.08);
    bool midTier2Only = (yEst > 0.32 && yEst < 0.46);
    int pStart = midTier2Only ? 4 : 0;
    int pEnd   = midTier1Only ? 1 : (midTier2Only ? 5 : 9);

    for (int part = 0; part < 9; part++) {
      if (part < pStart || part >= pEnd) continue;
      float py0, py1, pr0, pr1;
      int pMat;
      if (part == 0) {
        if (yEst < -0.64 || yEst > 0.28) continue;
        py0 = Y_T1_BOT; py1 = Y_T1_TOP; pr0 = R_T1_BOT; pr1 = R_T1_TOP; pMat = MAT_TIER1;
      } else if (part == 1) {
        if (yEst < 0.06 || yEst > 0.36) continue;
        py0 = 0.155; py1 = 0.198; pr0 = 0.344; pr1 = 0.376; pMat = MAT_CORNICE;
      } else if (part == 2) {
        if (yEst < 0.08 || yEst > 0.38) continue;
        py0 = 0.198; py1 = 0.242; pr0 = 0.352; pr1 = 0.354; pMat = MAT_CORNICE;
      } else if (part == 3) {
        if (yEst < 0.14 || yEst > 0.40) continue;
        py0 = 0.240; py1 = 0.268; pr0 = 0.372; pr1 = 0.256; pMat = MAT_CORNICE;
      } else if (part == 4) {
        if (yEst < 0.18 || yEst > 0.62) continue;
        py0 = Y_T2_BOT; py1 = Y_T2_TOP; pr0 = R_T2_BOT; pr1 = R_T2_TOP; pMat = MAT_TIER2;
      } else if (part == 5) {
        if (yEst < 0.44 || yEst > 0.66) continue;
        py0 = 0.522; py1 = 0.558; pr0 = 0.248; pr1 = 0.286; pMat = MAT_CORNICE;
      } else if (part == 6) {
        if (yEst < 0.48 || yEst > 0.66) continue;
        py0 = 0.556; py1 = 0.586; pr0 = 0.286; pr1 = 0.254; pMat = MAT_CORNICE;
      } else if (part == 7) {
        if (yEst < -0.68 || yEst > -0.42) continue;
        py0 = -0.580; py1 = -0.518; pr0 = 0.302; pr1 = 0.274; pMat = MAT_CORNICE;
      } else {
        if (yEst < -0.88 || yEst > -0.48) continue;
        py0 = Y_BOT_NECK; py1 = -0.576; pr0 = 0.094; pr1 = 0.278; pMat = MAT_BASE;
      }

      float t0, t1;
      vec3 n0;
      vec2 fH;
      if (iHexFrustum(roL, rdL, py0, py1, pr0, pr1, t0, t1, n0, fH) && t0 < tBest) {
        tBest = t0; tBestExit = t1; nBest = n0; matBest = pMat; faceHBest = fH;
        yMinPart = py0; yMaxPart = py1;
        silAA = smoothstep(0.0, pxWorld * 4.2, t1 - t0);
      }
    }
  }

  // 4A. Slender 6-Rib Pointed Moroccan Ogee Cupola Dome (y: 0.576 .. 0.942)
  if (yEst > 0.52 && yEst < 0.98) {
    vec2 bbDome = iCylinderY(roL, rdL, 0.280, 0.576, 0.942);
    if (bbDome.x <= bbDome.y && bbDome.x < tBest) {
      float tCur = bbDome.x;
      float tLim = min(bbDome.y, tBest);
      float minD = 1e9, tMinD = tCur;
      float prevT = tCur, prevD = 1e9;
      for (int s = 0; s < 12; s++) {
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

  // 4B. Precision Turned Crown Spire + Brass Collar + Bail Ring (y: 0.920 .. 1.132)
  if (yEst > 0.88 && yEst < 1.17) {
    vec2 bbSpire = iCylinderY(roL, rdL, 0.064, 0.920, 1.132);
    if (bbSpire.x <= bbSpire.y && bbSpire.x < tBest) {
      float tCur = bbSpire.x;
      float tLim = min(bbSpire.y, tBest);
      float minD = 1e9, tMinD = tCur;
      for (int s = 0; s < 9; s++) {
        vec3 p = roL + rdL * tCur;
        float d = sdSpireSolid(p);
        if (d < minD) { minD = d; tMinD = tCur; }
        if (d < 0.0005) {
          tBest = tCur; nBest = calcSpireNormal(p); matBest = MAT_FINIAL; silAA = 1.0;
          break;
        }
        tCur += max(d, 0.0006);
        if (tCur > tLim) break;
      }
      if (matBest == MAT_NONE && minD < pxWorld * 1.40) {
        tBest = tMinD; nBest = calcSpireNormal(roL + rdL * tMinD);
        matBest = MAT_FINIAL; silAA = smoothDown(0.0, pxWorld * 1.40, minD);
      }
    }
  }

  // 5. Lower Drop Pendant + Interlocked 3D Beveled Hanging Brass Crescent Finial (y: -1.14 .. -0.77)
  if (yEst < -0.72) {
    vec2 bbDrop = iCylinderY(roL, rdL, 0.108, -1.140, -0.772);
    if (bbDrop.x <= bbDrop.y && bbDrop.x < tBest) {
      float tCur = bbDrop.x;
      float tLim = min(bbDrop.y, tBest);
      float minD = 1e9, tMinD = tCur;
      for (int s = 0; s < 11; s++) {
        vec3 p = roL + rdL * tCur;
        float d = sdDropLathe(p);
        if (d < minD) { minD = d; tMinD = tCur; }
        if (d < 0.0005) {
          tBest = tCur; nBest = calcDropNormal(p);
          matBest = (p.y < -0.950) ? MAT_CRESCENT : MAT_FINIAL;
          silAA = 1.0;
          break;
        }
        tCur += max(d, 0.0006);
        if (tCur > tLim) break;
      }
      if (matBest == MAT_NONE && minD < pxWorld * 1.40) {
        vec3 pM = roL + rdL * tMinD;
        tBest = tMinD; nBest = calcDropNormal(pM);
        matBest = (pM.y < -0.950) ? MAT_CRESCENT : MAT_FINIAL;
        silAA = smoothDown(0.0, pxWorld * 1.40, minD);
      }
    }
  }

  // 6. Articulated 3D Silver-Champagne & Brass Chain (y: 1.08 .. 1.78)
  if (yEst > 1.05) {
    vec2 bbChain = iCylinderY(roL, rdL, 0.040, 1.080, 1.78);
    if (bbChain.x <= bbChain.y && bbChain.x < tBest) {
      float tCur = bbChain.x;
      float tLim = min(bbChain.y, tBest);
      float minD = 1e9, tMinD = tCur;
      for (int s = 0; s < 8; s++) {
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

  // Unified Single-Dispatch Material Parameters (1x shadeDualToneMetal + 1x shadeAmberStainedGlass!)
  vec3  Nmetal     = nBest;
  float metalAO    = 0.74;
  float patina     = 0.22;
  float brassMix   = 0.0; // 0 = Sterling Silver-Champagne, 1 = Antique Burnished Brass
  float metalFlame = flamePower;
  float metalMask  = 1.0;
  vec3  metalAdd   = vec3(0.0);
  vec3  glassCol   = vec3(0.0);

  if ((matBest == MAT_TIER1 || matBest == MAT_TIER2) && dot(faceHBest, faceHBest) > 0.5) {
    bool isT2 = (matBest == MAT_TIER2);
    float yBot = isT2 ? Y_T2_BOT : Y_T1_BOT;
    float yTop = isT2 ? Y_T2_TOP : Y_T1_TOP;
    float rBot = isT2 ? R_T2_BOT : R_T1_BOT;
    float rTop = isT2 ? R_T2_TOP : R_T1_TOP;

    vec2 tF = vec2(faceHBest.y, -faceHBest.x);
    float yNorm = (pHit.y - yBot) / (yTop - yBot);
    float rHere = mix(rBot, rTop, yNorm);
    float halfSideW = rHere * TAN30;
    float xMetric = dot(pHit.xz, tF);
    float yMetric = pHit.y - 0.5 * (yBot + yTop);
    vec2 pMetric = vec2(xMetric, yMetric);
    vec2 fuv = vec2(xMetric / max(halfSideW, 1e-4), yNorm * 2.0 - 1.0);

    float ndvFace = max(abs(dot(nBest, V)), 0.12);
    float aaMetric = clamp(pxWorld * (1.35 / ndvFace), 0.0006, 0.018);
    float grazeFilter = smoothstep(0.18, 0.46, ndvFace);

    float silverMask = 0.0, brassMask = 0.0;
    vec3 pinRim = vec3(0.0);
    vec2 bevelDir = vec2(0.0);

    if (!isT2) {
      evalTier1Panel(pMetric, halfSideW, aaMetric, grazeFilter, silverMask, brassMask, pinRim, bevelDir);
    } else {
      evalTier2Panel(pMetric, halfSideW, aaMetric, grazeFilter, silverMask, brassMask, bevelDir);
    }

    metalMask = clamp(max(silverMask, brassMask), 0.0, 1.0);
    brassMix  = clamp(brassMask / max(metalMask, 1e-4), 0.0, 1.0);

    // Fluted architectural molding along brushed silver corner colonnettes (smoothly band-limited at grazing!)
    float dFromEdge = halfSideW - abs(xMetric);
    float fluteA = (dFromEdge - 0.0085) / 0.0036;
    float fluteB = (dFromEdge - 0.0175) / 0.0036;
    float fluteSlope = (-fluteA * fastGauss(fluteA * fluteA) - fluteB * fastGauss(fluteB * fluteB)) * 0.14 * sign(xMetric) * grazeFilter;
    float fluteGrooveAO = 1.0 - 0.18 * (fastGauss(fluteA * fluteA) + fastGauss(fluteB * fluteB)) * grazeFilter;

    // Smooth chamfer miter right on hexagonal corner ridges (prevents harsh facet snap!)
    float cornerBlend = smoothDown(0.0, 0.014, dFromEdge);
    vec3 nCornerCyl = normalize(vec3(pHit.x, nBest.y * max(length(pHit.xz), 0.05) / max(length(nBest.xz), 0.05), pHit.z));
    vec3 nSmoothed = normalize(mix(nBest, nCornerCyl, cornerBlend * 0.55));

    Nmetal = normalize(nSmoothed + T * (bevelDir.x * 0.44 + fluteSlope) + cross(nBest, T) * (bevelDir.y * 0.44));

    float railAO = (0.56 + 0.44 * smoothstep(0.0, 0.14, 1.0 - abs(fuv.y))) * fluteGrooveAO;
    float isBrassOnly = brassMask * (1.0 - silverMask);
    // Keep Tier 2 gold-brass trellis gleaming antique gold (matching Tier 1, zero dead dark outline!)
    patina  = clamp(mix(0.18, isT2 ? 0.28 : 0.44, isBrassOnly) + pinRim.y * 0.48 - pinRim.z * 0.16, 0.06, 0.88);
    metalAO = mix(railAO, isT2 ? 0.62 : 0.48, isBrassOnly * 0.60) * (1.0 - 0.58 * pinRim.y);
    metalAdd = vec3(1.62, 0.92, 0.18) * (isBrassOnly * clamp(length(bevelDir), 0.0, 1.0) * 0.36 + pinRim.y * 0.24) * flamePower
             + vec3(1.82, 1.38, 0.54) * (pinRim.z * 0.48) * flamePower;

    if (metalMask < 0.996) {
      glassCol = shadeAmberStainedGlass(pHit, nBest, V, rdL, fuv, pMetric, tBest, tBestExit, flamePower, phase, yawAng, isT2);
      if (pinRim.x > 0.01) {
        glassCol = mix(glassCol, vec3(2.45, 1.44, 0.34) * flamePower, pinRim.x * 0.86);
      }
    }
  } else if (matBest == MAT_DOME) {
    float phi = atan(pHit.z, pHit.x);
    float rDome = max(length(pHit.xz), 0.045);
    float ndvDome = max(abs(dot(nBest, V)), 0.18);
    // Exact metric-projected analytic AA footprint in cupola gore-UV space (razor-clean upper diamond vents!)
    float dGorePx = (pxWorld * 6.0) / max(TAU * rDome * ndvDome, 1e-4);
    float dRowPx  = (pxWorld * 4.5) / max(0.280 * ndvDome, 1e-4);
    float aaDome  = clamp(max(dGorePx, dRowPx) * 1.45, 0.012, 0.062);

    vec3 pinRim = evalDomeFiligreePinholes(phi, pHit.y, aaDome);
    float ribPeak = pow4(max(0.5 - 0.5 * cos(6.0 * phi), 0.0));
    // Sterling silver-champagne cupola shell + antique-brass pierced filigree rim bezels!
    brassMix   = clamp(pinRim.y * 0.90 + pinRim.z * 0.85, 0.0, 1.0);
    metalAO    = (0.54 + 0.46 * smoothstep(0.58, 0.68, pHit.y)) * (1.0 - 0.62 * pinRim.y);
    patina     = clamp(mix(0.36, 0.10, ribPeak) + pinRim.y * 0.34 - pinRim.z * 0.22, 0.06, 0.86);
    metalFlame = flamePower * 1.15;
    metalMask  = 1.0 - pinRim.x;
    metalAdd   = vec3(1.78, 1.32, 0.50) * (pinRim.z * 0.46) * flamePower
               + vec3(1.42, 0.72, 0.14) * (pinRim.y * 0.24) * flamePower;
    float domeGlowFall = smoothDown(0.62, 0.90, pHit.y);
    glassCol   = vec3(2.60, 1.48, 0.32) * (0.62 + 0.56 * domeGlowFall) * flamePower;
  } else if (matBest == MAT_CORNICE || matBest == MAT_BASE) {
    float phi = atan(pHit.z, pHit.x);
    // Smooth bevel normal blending across hexagonal cornice ridges (eliminates abrupt gold-to-black front ridge snap!)
    if (dot(faceHBest, faceHBest) > 0.5) {
      vec2 tF = vec2(faceHBest.y, -faceHBest.x);
      float xLoc = abs(dot(pHit.xz, tF));
      float rFace = max(dot(pHit.xz, faceHBest), 0.05);
      float halfW = rFace * TAN30;
      float dCorner = max(halfW - xLoc, 0.0);
      float cBlend = smoothDown(0.0, 0.032, dCorner);
      vec3 nCyl = normalize(vec3(pHit.x, nBest.y * max(length(pHit.xz), 0.05) / max(length(nBest.xz), 0.05), pHit.z));
      // Also gently lift steep downward eaves normal slightly so underside catches warm champagne bounce instead of dead black!
      vec3 nLifted = normalize(vec3(nBest.x, max(nBest.y, -0.42), nBest.z));
      vec3 nCylLift = normalize(vec3(nCyl.x, max(nCyl.y, -0.42), nCyl.z));
      Nmetal = normalize(mix(nLifted, nCylLift, cBlend * 0.85));
    }

    // Mid-gallery pierced antique-brass frieze band (y in 0.202..0.238)
    float friezeBand = smoothstep(0.201, 0.207, pHit.y) * smoothDown(0.233, 0.239, pHit.y);
    float fU = fract((phi / TAU) * 18.0) - 0.5;
    float fV = (pHit.y - 0.220) / 0.015;
    float dFrieze = abs(fU) * 1.35 + abs(fV) - 0.38;
    vec3 friezeRim = evalPiercedRim(dFrieze, 0.048, 0.095) * friezeBand;

    vec3 baseRim = vec3(0.0);
    if (matBest == MAT_BASE) {
      float tBase = clamp((pHit.y - Y_BOT_NECK) / (-0.576 - Y_BOT_NECK), 0.0, 1.0);
      float goreB = fract((phi / TAU) * 6.0 + 0.25) - 0.5;
      float dMain = length(vec2(goreB * 2.4, (tBase - 0.56) * 2.2)) - 0.135;
      float dFlank = length(vec2((abs(goreB) - 0.15) * 3.0, (tBase - 0.64) * 2.9)) - 0.085;
      float baseEnv = smoothstep(0.16, 0.28, tBase) * smoothDown(0.78, 0.88, tBase);
      baseRim = evalPiercedRim(min(dMain, dFlank), 0.025, 0.048) * baseEnv;
    }

    vec3 pRim = max(friezeRim, baseRim);
    float edgeDist = min(abs(pHit.y - yMinPart), abs(pHit.y - yMaxPart));
    float isBrassBand = clamp(friezeBand + smoothstep(0.522, 0.530, pHit.y) * smoothDown(0.556, 0.564, pHit.y)
                      + smoothstep(-0.580, -0.572, pHit.y) * smoothDown(-0.548, -0.540, pHit.y)
                      + pRim.y + pRim.z, 0.0, 1.0);
    brassMix   = isBrassBand;
    metalAO    = (0.52 + 0.48 * smoothstep(0.0, 0.020, edgeDist)) * (1.0 - 0.62 * pRim.y);
    patina     = clamp(mix(0.32, 0.12, metalAO) + pRim.y * 0.34 - pRim.z * 0.20, 0.06, 0.86);
    metalFlame = flamePower * 1.18;
    metalMask  = 1.0 - pRim.x * 0.92;
    metalAdd   = vec3(1.74, 1.28, 0.48) * (pRim.z * 0.42) * flamePower
               + vec3(1.38, 0.68, 0.12) * (pRim.y * 0.22) * flamePower;
    glassCol   = vec3(2.38, 1.28, 0.26) * flamePower;
  } else if (matBest == MAT_CHAIN) {
    float heightFade = smoothDown(1.12, 1.66, pHit.y);
    // Alternating brushed silver-champagne and antique-brass chain links!
    float linkIdx = floor((pHit.y - 1.126) / 0.062 + 0.5);
    brassMix   = (mod(linkIdx, 2.0) < 0.5) ? 0.85 : 0.08;
    metalAO    = 0.58 + 0.42 * abs(nBest.z);
    patina     = 0.22;
    metalFlame = flamePower * (0.40 + 0.72 * heightFade);
  } else if (matBest == MAT_CRESCENT) {
    // Gleaming antique burnished brass hanging crescent finial + star charm!
    brassMix   = 0.96;
    metalAO    = 0.68 + 0.32 * abs(nBest.z);
    patina     = 0.12;
    metalFlame = flamePower * 1.28;
  } else {
    // Crown spire & drop pendant: brushed silver orb with antique brass calyx collar!
    float isCalyx = smoothstep(0.950, 0.960, pHit.y) * smoothDown(0.978, 0.988, pHit.y);
    brassMix   = clamp(isCalyx + smoothstep(1.064, 1.074, pHit.y) * 0.85, 0.0, 1.0);
    metalAO    = 0.60 + 0.40 * smoothstep(-0.96, -0.82, pHit.y);
    patina     = 0.15;
    metalFlame = flamePower * 1.02;
  }

  vec3 metalCol = vec3(0.0);
  if (metalMask > 0.004) {
    metalCol = shadeDualToneMetal(pHit, Nmetal, V, T, metalAO, pxWorld, metalFlame, patina, brassMix, phase) + metalAdd;
  }

  vec3 col = mix(glassCol, metalCol, metalMask);
  return vec4(col, clamp(silAA, 0.0, 1.0));
}

// -----------------------------------------------------------------------------
// Deep Midnight Sapphire-Indigo Studio + Clean Luminous Warm-Gold Lantern Halo
// + Delicate Pierced 8-Point Moroccan Filigree Light-Play (ZERO muddy brown-mauve!)
// -----------------------------------------------------------------------------
vec3 sampleMidnightSapphireChamber(
  vec2 uv, float aspect, float flamePower, vec2 lanternUv,
  float yawAng, float sP1, float cP1, mat2 rFil
) {
  // Deep royal midnight sapphire-indigo velvety studio (#040B1B .. #08152E — ZERO grey haze!)
  vec3 deepAbyss    = vec3(0.0004, 0.0014, 0.0074);
  vec3 midSapphire  = vec3(0.0013, 0.0046, 0.0220);
  vec3 royalWash    = vec3(0.0024, 0.0092, 0.0400);

  float horizGrad = smoothstep(0.02, 0.70, uv.x);
  float dyV = (uv.y - 0.48) * 1.38;
  float vertEnv = fastGauss(dyV * dyV);
  vec3 col = mix(deepAbyss, midSapphire, horizGrad * 0.56 + vertEnv * 0.42);

  // Subtle royal sapphire velvety depth breathing across left editorial field (WCAG >= 14:1 & qCenterStd >= 6.0!)
  vec2 pAtm = (uv - vec2(0.30 + 0.026 * sP1, 0.52 + 0.018 * cP1)) * vec2(aspect * 0.72, 1.0);
  float atmGlow = fastGauss(dot(pAtm, pAtm) * 2.10);
  col += royalWash * (atmGlow * (0.46 + 0.08 * cP1));

  // Clean Luminous Warm-Gold Candle Glow (#FFD166..#FFAE33 — suppresses blue under core -> ZERO brown-mauve mud!)
  vec2 dL = (uv - lanternUv) * vec2(aspect, 1.0);
  float r2 = dot(dL, dL);

  float copySafe  = smoothstep(0.46, 0.64, uv.x);
  float midAura   = fastGauss(r2 * 22.5) * copySafe;
  float tightHalo = fastGauss(r2 * 44.0);

  // Attenuate cool indigo directly behind close golden glow so warm gold never mixes into mauve/brown!
  col *= 1.0 - 0.62 * fastGauss(r2 * 18.0) * copySafe;
  col += vec3(0.004, 0.014, 0.048) * fastGauss(r2 * 5.2) * copySafe * (1.0 - midAura);
  col += vec3(0.145, 0.092, 0.012) * midAura * flamePower;
  col += vec3(0.465, 0.285, 0.042) * tightHalo * flamePower;

  // Delicate Pierced 8-Point Geometric Filigree Shadow-Play & Golden Caustic Petals (tight, crisp, pure warm-gold!)
  if (r2 > 0.009 && r2 < 0.29 && uv.x > 0.48) {
    float invR = inversesqrt(r2);
    vec2 vDir = dL * invR;
    vec2 uR = rFil * vDir;
    vec2 u2 = vec2(uR.x * uR.x - uR.y * uR.y, 2.0 * uR.x * uR.y);
    vec2 u4 = vec2(u2.x * u2.x - u2.y * u2.y, 2.0 * u2.x * u2.y);
    float c8  = u4.x * u4.x - u4.y * u4.y;
    float c16 = 2.0 * c8 * c8 - 1.0;

    float rWave = 0.5 + 0.5 * cos(r2 * 44.0 - yawAng * 2.4);
    float star8  = clamp(0.5 + 0.5 * c8, 0.0, 1.0);
    float star16 = clamp(0.5 + 0.5 * c16, 0.0, 1.0);
    float lacePetal = star8 * star8 * star8 * (0.56 + 0.44 * rWave) + star16 * star16 * 0.26 * (1.0 - rWave);

    float envFil = smoothstep(0.012, 0.052, r2) * fastGauss(r2 * 10.8) * smoothDown(0.20, 0.285, r2) * copySafe;
    col += vec3(0.185, 0.122, 0.018) * (lacePetal * envFil) * flamePower;
  }

  // Gentle studio perimeter vignette preserving rich midnight sapphire depth
  vec2 vig = (uv - vec2(0.56, 0.50)) * vec2(1.16, 1.28);
  col *= 1.0 - 0.36 * clamp(dot(vig, vig), 0.0, 1.0);

  return col;
}

// -----------------------------------------------------------------------------
// Clean Cinema-Lens Optical Bokeh Discs & Sparkling Ascending Golden Embers
// Velvety aperture feather (ZERO airbrush blobs, ZERO hard circles, ZERO O-rings!)
// Strictly coprime 1x & 3x ascending + -1x counter-drifting (zero T/2 lock!)
// -----------------------------------------------------------------------------
float cinemaBokehDisc(float u2) {
  // Smooth creamy aperture plateau (u2 < 0.36) + velvety optical lens feather (0.36..1.38) + soft veiling halo!
  float disc = smoothDown(0.36, 1.38, u2) * (0.86 + 0.14 * smoothDown(0.0, 0.95, u2));
  float veil = fastGauss(u2 * 1.18) * 0.16 * smoothDown(2.2, 3.6, u2);
  return disc + veil;
}

vec3 addOpticalBokehLayers(
  vec3 col, vec2 uv, float aspect, float tLoop,
  float sP1, float cP1, float flamePower
) {
  vec3 acc = vec3(0.0);
  const mat2 STEP_R = mat2(0.2419219, -0.9702957, 0.9702957, 0.2419219);

  vec3 cSapphire = vec3(0.052, 0.295, 0.860);
  vec3 cTeal     = vec3(0.028, 0.400, 0.640);
  vec3 cGold     = vec3(1.52, 0.96, 0.18);
  vec3 cChamp    = vec3(1.78, 1.24, 0.30);
  vec3 cAmber    = vec3(1.54, 0.82, 0.12);
  vec3 cEmber    = vec3(2.55, 1.56, 0.36);

  // Region A: 3 distant counter-drifting jewel sapphire-teal cinema bokeh discs on left (max reach x < 0.56!)
  if (uv.x < 0.58) {
    vec2 vL = vec2(cP1, sP1);
    for (int i = 0; i < 3; i++) {
      float fi = float(i);
      vL = STEP_R * vL;
      float w1 = fract(fi * 0.61803399 + 0.13);
      float w3 = fract(fi * 0.56984029 + 0.41);
      float rad = 0.044 + w3 * 0.018;
      float xPos = (0.14 + w1 * 0.28) - 0.028 * (vL.y + 0.42 * vL.x * vL.y);
      float dxA = (uv.x - xPos) * aspect;
      float bound = rad * 1.90;
      if (abs(dxA) > bound) continue;

      float yNorm = fract(fract(fi * 0.75487767 + 0.27) - tLoop);
      float dyA = uv.y - (-0.15 + yNorm * 1.30);
      if (abs(dyA) > bound) continue;

      float u2 = (dxA * dxA + dyA * dyA) / (rad * rad);
      float shape = cinemaBokehDisc(u2);
      float edgeFade = smoothstep(0.0, 0.16, yNorm) * smoothDown(0.84, 1.0, yNorm);
      float twinkle = 0.78 + 0.22 * vL.y;
      vec3 tint = ((i & 1) == 0) ? cSapphire : cTeal;
      acc += tint * (shape * 0.044 * edgeFade * twinkle);
    }
  }

  // Region B: 14 right-side cinema-lens bokeh discs & rising golden embers (min reach x > 0.42 -> ZERO clip!)
  if (uv.x > 0.40) {
    vec2 v1 = mat2(-0.6743024, 0.7384554, -0.7384554, -0.6743024) * vec2(cP1, sP1);
    for (int i = 3; i < 17; i++) {
      float fi = float(i);
      v1 = STEP_R * v1;

      float w1 = fract(fi * 0.61803399 + 0.19);
      float w3 = fract(fi * 0.56984029 + 0.37);
      bool isSapphireOrb = (i < 6);
      bool isMidGold     = (i >= 6 && i < 11);
      bool isEmber       = (i >= 11);

      float xBase, rad, speedY, swayAmp;
      if (isSapphireOrb) {
        xBase = 0.56 + w1 * 0.38; rad = 0.048 + w3 * 0.018; speedY = -1.0; swayAmp = 0.032;
      } else if (isMidGold) {
        xBase = 0.55 + w1 * 0.39; rad = 0.020 + w3 * 0.015;
        speedY = ((i & 1) == 0) ? 1.0 : 3.0; swayAmp = 0.030;
      } else {
        xBase = 0.56 + w1 * 0.37; rad = 0.0052 + w3 * 0.0028;
        speedY = ((i & 1) == 0) ? 1.0 : 3.0; swayAmp = 0.026;
      }

      float bound = isEmber ? (rad * 4.0) : (rad * 1.90);
      float xPos = xBase + swayAmp * (v1.y + 0.46 * v1.x * v1.y);
      float dxA = (uv.x - xPos) * aspect;
      if (abs(dxA) > bound) continue;

      float yNorm = fract(fract(fi * 0.75487767 + 0.29) + tLoop * speedY);
      float dyA = uv.y - (-0.14 + yNorm * 1.28);
      if (abs(dyA) > bound) continue;

      float u2 = (dxA * dxA + dyA * dyA) / (rad * rad);
      float shape, baseOp;
      vec3 tint;
      if (isSapphireOrb) {
        shape = cinemaBokehDisc(u2);
        baseOp = 0.135; tint = ((i & 1) == 0) ? cSapphire : cTeal;
      } else if (isMidGold) {
        shape = cinemaBokehDisc(u2);
        baseOp = 0.185; tint = ((i & 1) == 0) ? cChamp : cAmber;
      } else {
        shape = (fastGauss(u2 * 3.80) + 0.34 * fastGauss(u2 * 0.72)) * smoothDown(9.5, 16.0, u2);
        baseOp = 0.78; tint = ((i & 1) == 0) ? cEmber : cGold;
      }

      float edgeFade = smoothstep(0.0, 0.15, yNorm) * smoothDown(0.85, 1.0, yNorm);
      float sin3 = v1.y * (3.0 - 4.0 * v1.y * v1.y);
      float twinkle = 0.74 + 0.18 * v1.y + 0.08 * sin3;
      acc += tint * (shape * baseOp * edgeFade * twinkle);
    }
  }

  float copyAtten = mix(0.45, 1.0, smoothstep(0.36, 0.56, uv.x));
  return col + acc * (copyAtten * flamePower);
}

// -----------------------------------------------------------------------------
// Filmic ACES Tone-Mapper + Zero-Clip Highlight Shoulder (<= 242/255 sRGB)
// + Hardware-Sqrt sRGB Gamma + Triangular PDF Dither (CAMBI <= 1.0)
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

  float tLoop = uPhase / TAU;
  float sP1 = sin(uPhase), cP1 = cos(uPhase);

  // Seamless integer 1x + 3x harmonics -> crisp 4-frame divergence, zero T/2 repeat!
  float flamePower = 1.0 + 0.075 * sin(uPhase - 0.45) + 0.048 * sin(3.0 * uPhase + 0.80);
  // Gentle 1x/loop harmonic pendulum sway (+-1.8 deg = +-0.0314 rad) + subtle 3x harmonic
  float swayAng    = 0.0314 * cos(uPhase - 0.30) + 0.0045 * sin(3.0 * uPhase + 0.55);
  float yawAng     = 0.14 + 0.155 * sin(uPhase + 0.35) + 0.028 * cos(3.0 * uPhase - 0.40);

  // Precompute frame-uniform rotation matrix ONCE per pixel
  mat2 rFil = rot2(0.26 * sin(uPhase + 0.35) + swayAng * 1.4);

  float lanternCenterX = 0.738 + 0.024 * sin(swayAng);
  vec2 lanternUv = vec2(lanternCenterX, 0.435);

  // 1. Deep Midnight Sapphire-Indigo Studio + Clean Warm-Gold Halo + Delicate 8-Point Filigree Light-Play
  vec3 col = sampleMidnightSapphireChamber(uv, aspect, flamePower, lanternUv, yawAng, sP1, cP1, rFil);

  // 2. Layered Cinema-Lens Optical Bokeh Discs (Counter-Drifting Sapphire-Teal + Rising Golden Embers)
  col = addOpticalBokehLayers(col, uv, aspect, tLoop, sP1, cP1, flamePower);

  // 3. Tall Hexagonal Twin-Tier Brushed Silver-Champagne & Antique Brass Eid Fanous (Tight Corridor Early-Out!)
  float halfCorrX = (uv.y > 0.86) ? 0.030 : ((uv.y > 0.58) ? 0.086 : ((uv.y < 0.24) ? 0.072 : 0.114));
  if (abs(uv.x - lanternCenterX) < halfCorrX && uv.y > 0.048) {
    vec2 ndc = (uv - 0.5) * 2.0;
    vec3 camPos = vec3(
      0.014 * sin(uPhase + 0.25),
      0.008 * cos(uPhase - 0.35),
      CAM_Z
    );
    vec3 rdW = normalize(vec3(ndc.x * aspect, ndc.y, -FOCAL));
    float pxWorld = (CAM_Z / FOCAL) * (2.0 / max(uRes.y, 1.0));
    mat2 rSwayInv = rot2(-swayAng);
    mat2 rYawInv  = rot2(-yawAng);

    vec4 lantern = evalLantern3D(camPos, rdW, pxWorld, uPhase, flamePower, rSwayInv, rYawInv, yawAng);
    if (lantern.a > 0.001) {
      col = mix(col, lantern.rgb, lantern.a);
    }
  }

  // 4. Delicate Foreground Creamy Cinema-Lens Bokeh Veil (guard uv.x > 0.48 -> ZERO clip!)
  if (uv.x > 0.48 && uv.x < 0.99) {
    for (int f = 0; f < 2; f++) {
      float xF = (f == 0) ? (0.855 + 0.032 * sin(uPhase + 0.7)) : (0.642 + 0.028 * cos(uPhase - 0.6));
      float yN = (f == 0) ? fract(0.24 + tLoop) : fract(0.72 - tLoop);
      float yF = -0.15 + yN * 1.30;
      vec2 dF = (uv - vec2(xF, yF)) * vec2(aspect, 1.0);
      float radF = (f == 0) ? 0.062 : 0.056;
      if (abs(dF.x) > radF * 1.90 || abs(dF.y) > radF * 1.90) continue;
      float u2 = dot(dF, dF) / (radF * radF);
      float fadeF = smoothstep(0.0, 0.16, yN) * smoothDown(0.84, 1.0, yN);
      float discF = cinemaBokehDisc(u2);
      vec3 veilCol = (f == 0) ? vec3(1.62, 1.04, 0.20) : vec3(0.058, 0.32, 0.86);
      float veilOp = (f == 0) ? 0.068 : 0.078;
      col += veilCol * (discF * veilOp * fadeF * flamePower);
    }
  }

  fragColor = vec4(filmicDarkStudioOut(col, px), 1.0);
}
`);
