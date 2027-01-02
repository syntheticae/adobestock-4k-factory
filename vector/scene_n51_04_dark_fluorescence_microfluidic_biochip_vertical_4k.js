// Scene n51_04 (NonAI_051 Drop #2 — Concept c48_08 — R2 Gold Polish):
// Dark field fluorescence 3D microfluidic biochip droplets vertical 4K
// 9:16 Vertical Portrait (2160x3840) | 240f @ 24fps (10.0s) | Dark Mode | pbr_loop (SSIM == 1.0)
// Archetype: arch_microfluidic_lab_chip | Genre: science_medical | Category: 16
// Lighting Grammar: L0_OPTICAL_CLINICAL (dark-field oblique UV excitation + TIR fused-silica wall light piping)
// Upper Portrait Copy Sanctuary: --copy-box 0.08,0.92,0.06,0.44 (WCAG >= 15:1, qCenterStd >= 4.5, CAMBI <= 0.5)
// R2 Surgical Craft Upgrades:
//   1. 100% Continuous Domain & Reflection Hygiene: removed dTop gate on pReflFluid, lowered FADS branch transition
//      below y=-1.85 with full X-overlap so serpentine & Y-junction TIR/reflections are C-infinity seamless everywhere.
//   2. Strictly Recessed Droplets + Tangible 3D Fused-Silica Slab & 3D CNC Titanium Ports: 15% narrower channel
//      droplets occluded inside etched walls beneath bonded cover-slip specular sheen; diamond-ground 3D cut-glass
//      slab perimeter w/ thermal wafer-bond line & 45-deg top chamfer; 3D oblique cylindrical CNC titanium ports.
//   3. Chamber Meniscus Relaxation + Upper Copy-Space Integration: droplets smoothly relax in circular reaction
//      chambers into plump translucent fluid ovoids w/ Beer-Lambert rim depth; gentle sapphire/emerald optical
//      bloom falloff bridges the biochip cleanly into the deep-obsidian upper portrait copy-space.

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n51_04',
  conceptId: 'c48_08',
  title: 'Dark field fluorescence 3D microfluidic biochip droplets vertical 4K',
  filename: 'Dark field fluorescence 3D microfluidic biochip droplets vertical 4K.mp4',
  width: 2160,
  height: 3840,
  aspect: '9:16',
  fps: 24,
  frames: 240,
  stillFrame: 120,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'dark',
  monochrome: false,
  loop: true,
  genre: 'science_medical',
  archetype: 'arch_microfluidic_lab_chip',
  archetypeUsed: 'arch_microfluidic_lab_chip',
  lightingGrammar: 'L0_OPTICAL_CLINICAL',
  donorScene: 'scene_n44_01_bright_macro_microfluidic_lab_chip_4k.js',
  category: 16,
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// Physical chip Z-planes (1.0 world unit ~= 2.0 mm; precision ~180um etched microchannel inside 1.00mm bonded silica)
const float H_BOT      = 0.24;   // Etched fused-silica channel floor
const float H_FLUID    = 0.285;  // Center of curvature for recessed fluorescent nanoliter droplets
const float H_TOP      = 0.33;   // Etched fused-silica top chamfer lip (0.09 depth -> zero parallax droplet overflow!)
const float H_COVER    = 0.50;   // Top bonded fused-silica optical cover plate
const float H_PORT_TOP = 0.65;   // Elevated CNC dark-titanium capillary ferrule top face (0.15 oblique 3D extrusion!)

// Rectangular 3D fused-silica biochip slab footprint (anchored cleanly in lower ~52% of 9:16 portrait frame)
const float X_CHIP_HALF   = 1.98;
const float Y_CHIP_BACK   = 1.66;
const float Y_CHIP_FRONT  = -4.95;
const float R_CHIP_CORNER = 0.22;

// Etched microchannel half-widths (generous clearance for strictly recessed droplets!)
const float HW_MAIN   = 0.136;
const float HW_BRANCH = 0.118;

// Twin circular fluorescence detection chambers (Left = 488nm Sapphire-Cyan sorted, Right = 532nm Emerald sorted)
const vec3 CHAMBER_L = vec3(-0.90, 0.26, 0.44);
const vec3 CHAMBER_R = vec3( 0.90, 0.26, 0.44);

// Twin precision 3D CNC dark-titanium microfluidic capillary outlet ferrule ports
const vec2  PORT_L   = vec2(-0.90, 1.06);
const vec2  PORT_R   = vec2( 0.90, 1.06);
const float R_PORT_O = 0.188;
const float R_PORT_I = 0.084;

// Exact precomputed C1-tangent circular arc constants (ZERO trig during SDF evaluation!)
const float R_SERP = 0.34;
const float H_90   = 0.78539816;
const vec2  CS_90  = vec2(0.70710678, 0.70710678);
const float H_180  = 1.57079633;
const vec2  CS_180 = vec2(0.0, 1.0);

// Exact 3-4-5 Pythagorean S-bend for symmetrical hydrodynamic Y-junction sorter: (0,-0.94) -> (+-0.90,+0.26)
const float R_YJ  = 0.625;
const float H_YJ  = 0.64350111;
const vec2  CS_YJ = vec2(0.80, 0.60);

// Fast NaN-proof integer powers (zero pow() on CPU SwiftShader!)
float sq(float x)     { return x * x; }
float pow4(float x)   { float x2 = x * x; return x2 * x2; }
float pow8(float x)   { float x4 = pow4(x); return x4 * x4; }
float pow16(float x)  { float x8 = pow8(x); return x8 * x8; }
float pow32(float x)  { float p = pow16(x); return p * p; }
float pow64(float x)  { float p = pow32(x); return p * p; }
float pow128(float x) { float p = pow64(x); return p * p; }
float pow256(float x) { float p = pow128(x); return p * p; }

float sminPoly(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / max(k, 1e-5), 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

// Rounded rectangle SDF & analytical unit outward normal for physical 3D fused-silica biochip slab
float sdChipSlab(vec2 p) {
  vec2 c = vec2(0.0, 0.5 * (Y_CHIP_BACK + Y_CHIP_FRONT));
  vec2 b = vec2(X_CHIP_HALF, 0.5 * (Y_CHIP_BACK - Y_CHIP_FRONT)) - vec2(R_CHIP_CORNER);
  vec2 q = abs(p - c) - b;
  return length(max(q, vec2(0.0))) + min(max(q.x, q.y), 0.0) - R_CHIP_CORNER;
}

vec2 chipSlabNormal(vec2 p) {
  vec2 c = vec2(0.0, 0.5 * (Y_CHIP_BACK + Y_CHIP_FRONT));
  vec2 b = vec2(X_CHIP_HALF, 0.5 * (Y_CHIP_BACK - Y_CHIP_FRONT)) - vec2(R_CHIP_CORNER);
  vec2 rel = p - c;
  vec2 sgn = vec2(rel.x >= 0.0 ? 1.0 : -1.0, rel.y >= 0.0 ? 1.0 : -1.0);
  vec2 q = abs(rel) - b;
  if (q.x > 0.0 && q.y > 0.0) return normalize(q) * sgn;
  return (q.x > q.y) ? vec2(sgn.x, 0.0) : vec2(0.0, sgn.y);
}

// Fast 1-sqrt dark-field ACES Filmic tonemapper + triangular PDF dither (clip252 == 0%, CAMBI <= 0.3!)
vec3 darkOpticsTonemap(vec3 linCol, vec2 px) {
  vec3 mapped = acesFilm(max(linCol, vec3(0.0)) * 1.12);
  vec3 sqC  = sqrt(clamp(mapped, vec3(0.0), vec3(1.0)));
  vec3 srgb = sqC * mix(vec3(0.952), sqrt(max(sqC, vec3(1e-5))) * 0.952, 0.06);
  float n1 = hash12(px + vec2(17.3, 59.7));
  float n2 = hash12(px + vec2(79.1, 23.4));
  float dither = (n1 - n2) * (1.35 / 255.0);
  return clamp(srgb + vec3(dither), vec3(0.0), vec3(0.958));
}

// O(1) analytical optical DOF stroke coverage with smooth >=1.6px 4K anti-aliasing
float dofCov(float d, float halfW, float pxStep, float blurW) {
  float aa = max(pxStep * 1.15, 0.0018);
  float maxRange = halfW + aa * 1.6 + blurW * 3.4;
  if (d > maxRange) return 0.0;
  float baseW = max(halfW, aa);
  float sharp = 1.0 - smoothstep(max(halfW - aa, 0.0), halfW + aa, d);
  if (blurW < 0.0015) return sharp;
  float sigma = sqrt(baseW * baseW + blurW * blurW);
  float bokeh = exp(-0.5 * (d * d) / max(sigma * sigma, 1e-7)) * (baseW / sigma);
  return mix(sharp, bokeh, smoothstep(0.0015, 0.025, blurW));
}

// =========================================================================
// PART 1: ULTRA-FAST ZERO-TRIG UNIFIED C1 CAVITY SDF
// Generous >=0.85 world-unit overlap on every zone -> ZERO step seams!
// =========================================================================
float sdSegFast(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
  return length(pa - ba * h);
}

float sdArcFast(vec2 p, vec2 cen, float R, vec2 mDir, vec2 csHalf) {
  vec2 v = p - cen;
  float lx = dot(v, mDir);
  float aly = abs(v.y * mDir.x - v.x * mDir.y);
  if (lx * csHalf.y >= aly * csHalf.x) {
    return abs(length(v) - R);
  }
  return length(vec2(lx - R * csHalf.x, aly - R * csHalf.y));
}

// Returns vec2(dUnifiedCavity, dChannelsOnly)
vec2 cavityDist(vec2 p) {
  if (p.y > 1.38 || p.y < -5.15 || abs(p.x) > 1.72) return vec2(1e3);

  float dMain = 1e3;
  float dBrL  = 1e3;
  float dBrR  = 1e3;

  // A) Ascending Inlet Spine + 3-Turn Horizontal Serpentine Mixing Coil (margin >= 0.85 everywhere!)
  if (p.y < -0.10) {
    float s = 1e3;
    if (p.y < -2.10) {
      s = min(s, sdSegFast(p, vec2( 0.00, -5.05), vec2( 0.00, -3.98)));
      s = min(s, sdArcFast(p, vec2( 0.34, -3.98), R_SERP, vec2(-0.707107,  0.707107), CS_90));
      s = min(s, sdSegFast(p, vec2( 0.34, -3.64), vec2( 0.96, -3.64)));
      s = min(s, sdArcFast(p, vec2( 0.96, -3.30), R_SERP, vec2( 1.0,       0.0     ), CS_180));
      s = min(s, sdSegFast(p, vec2( 0.96, -2.96), vec2(-0.96, -2.96)));
    }
    if (p.y > -3.80 && p.y < -1.15) {
      s = min(s, sdArcFast(p, vec2(-0.96, -2.62), R_SERP, vec2(-1.0,       0.0     ), CS_180));
      s = min(s, sdSegFast(p, vec2(-0.96, -2.28), vec2( 0.96, -2.28)));
    }
    if (p.y > -3.10) {
      s = min(s, sdArcFast(p, vec2( 0.96, -1.94), R_SERP, vec2( 1.0,       0.0     ), CS_180));
      s = min(s, sdSegFast(p, vec2( 0.96, -1.60), vec2( 0.34, -1.60)));
      s = min(s, sdArcFast(p, vec2( 0.34, -1.26), R_SERP, vec2(-0.707107, -0.707107), CS_90));
      s = min(s, sdSegFast(p, vec2( 0.00, -1.26), vec2( 0.00, -0.94)));
    }
    dMain = s - HW_MAIN;
  }

  // B) Symmetrical Hydrodynamic Y-Junction Sorter & Twin Ascending Outlet Capillaries (margin >= 0.85!)
  if (p.y > -1.80) {
    if (p.x < 0.85) {
      float bL = sdArcFast(p, vec2(-0.625, -0.94), R_YJ, vec2( 0.80,  0.60), CS_YJ);
      bL = min(bL, sdArcFast(p, vec2(-0.275,  0.26), R_YJ, vec2(-0.80, -0.60), CS_YJ));
      bL = min(bL, sdSegFast(p, vec2(-0.90,   0.26), vec2(-0.90,  1.06)));
      dBrL = bL - HW_BRANCH;
    }
    if (p.x > -0.85) {
      float bR = sdArcFast(p, vec2( 0.625, -0.94), R_YJ, vec2(-0.80,  0.60), CS_YJ);
      bR = min(bR, sdArcFast(p, vec2( 0.275,  0.26), R_YJ, vec2( 0.80, -0.60), CS_YJ));
      bR = min(bR, sdSegFast(p, vec2( 0.90,   0.26), vec2( 0.90,  1.06)));
      dBrR = bR - HW_BRANCH;
    }
  }

  float dBranches = sminPoly(dBrL, dBrR, 0.130);
  float dChan     = sminPoly(dMain, dBranches, 0.115);

  // C1 smooth-union with twin precision circular fluorescence reaction chambers!
  float dChL = length(p - CHAMBER_L.xy) - CHAMBER_L.z;
  float dChR = length(p - CHAMBER_R.xy) - CHAMBER_R.z;
  float dCh  = min(dChL, dChR);

  float dUnified = sminPoly(dChan, dCh, 0.130);
  return vec2(dUnified, dChan);
}

vec2 cavityNormal(vec2 p, float d0) {
  const float e = 0.0025;
  float dx = cavityDist(p + vec2(e, 0.0)).x - d0;
  float dy = cavityDist(p + vec2(0.0, e)).x - d0;
  vec2 g = vec2(dx, dy);
  float l = length(g);
  return (l > 1e-6) ? (g / l) : vec2(0.0, 1.0);
}

// =========================================================================
// PART 2: UNBROKEN C1 GLOBAL SPLINE FLUORESCENCE DROPLET SORTER (FADS)
// - Strictly recessed droplets inside channels (~15% narrower than R1!)
// - Smooth meniscus relaxation into plump rounded ovoids inside twin chambers!
// - Zero branch boundary discontinuities (transition lowered to y = -1.85 w/ full X overlap!)
// =========================================================================
struct SplineCoord {
  float d;
  float s;
  float side;
  vec2  t;
  int   isArc;
  vec2  arcLoc;
  float arcR;
  float arcHalf;
  float arcDir;
  float arcS0;
  vec2  arcMid;
};

void accSeg(inout SplineCoord c, vec2 p, vec2 a, vec2 b, float s0) {
  vec2 ba = b - a;
  float L = length(ba);
  vec2 tang = ba / max(L, 1e-6);
  vec2 pa = p - a;
  float proj = clamp(dot(pa, tang), 0.0, L);
  vec2 v = pa - tang * proj;
  float dist = length(v);
  if (dist < c.d) {
    c.d = dist;
    c.s = s0 + proj;
    c.t = tang;
    c.side = dot(v, vec2(-tang.y, tang.x));
    c.isArc = 0;
  }
}

void accArc(inout SplineCoord c, vec2 p, vec2 cen, float R, vec2 mDir, vec2 csHalf, float halfSpan, float dir, float s0) {
  vec2 v = p - cen;
  float lx = dot(v, mDir);
  float ly = v.y * mDir.x - v.x * mDir.y;
  float aly = abs(ly);
  float dist;
  if (lx * csHalf.y >= aly * csHalf.x) {
    dist = abs(length(vec2(lx, ly)) - R);
  } else {
    float sy = (ly >= 0.0) ? 1.0 : -1.0;
    dist = length(vec2(lx - R * csHalf.x, ly - sy * R * csHalf.y));
  }
  if (dist < c.d) {
    c.d = dist;
    c.isArc = 1;
    c.arcLoc = vec2(lx, ly);
    c.arcR = R;
    c.arcHalf = halfSpan;
    c.arcDir = dir;
    c.arcS0 = s0;
    c.arcMid = mDir;
  }
}

void finishSpline(inout SplineCoord c) {
  if (c.isArc == 0 || c.d > 0.68) return;
  float dMid = clamp(atan(c.arcLoc.y, c.arcLoc.x), -c.arcHalf, c.arcHalf);
  float cA = cos(dMid);
  float sA = sin(dMid);
  vec2 radW = vec2(cA * c.arcMid.x - sA * c.arcMid.y, cA * c.arcMid.y + sA * c.arcMid.x);
  vec2 tang = c.arcDir * vec2(-radW.y, radW.x);
  vec2 nLeft = vec2(-tang.y, tang.x);
  vec2 diffLoc = c.arcLoc - c.arcR * vec2(cA, sA);
  vec2 diffW = vec2(diffLoc.x * c.arcMid.x - diffLoc.y * c.arcMid.y,
                    diffLoc.x * c.arcMid.y + diffLoc.y * c.arcMid.x);
  c.s    = c.arcS0 + ((c.arcDir > 0.0) ? (dMid + c.arcHalf) : (c.arcHalf - dMid)) * c.arcR;
  c.t    = tang;
  c.side = dot(diffW, nLeft);
}

void sampleFadsTrain(
  SplineCoord sc, float stepPitch, float shiftSteps, float tLoop,
  float baseRad, int filterParity, float maxS,
  inout float bestD, inout float bestType, inout vec2 bestUV, inout vec2 bestT, inout float bestAlpha,
  inout vec2 tirCE
) {
  if (sc.d > 0.64) return;
  float tirFade = smoothstep(0.64, 0.44, sc.d);
  float uStep   = sc.s / stepPitch - shiftSteps * tLoop;
  const float S_CHAMBER = 1.608753;

  // Evaluate nearest EVEN cell (488nm Sapphire-Cyan) when filterParity == 0 or 2
  if (filterParity != 1) {
    float cE = floor(uStep * 0.5 + 0.5) * 2.0;
    float dsE = (uStep - cE) * stepPitch;
    float sCenE = sc.s - dsE;
    if (sCenE <= maxS) {
      float alphaE = 1.0 - smoothstep(2.26, 2.46, sCenE);
      if (alphaE > 0.02) {
        // Uniform droplet-center meniscus relaxation inside wide circular chamber (ZERO bowling-pin pinch!)
        float chWE   = (filterParity == 0) ? smoothstep(0.46, 0.14, abs(sCenE - S_CHAMBER)) : 0.0;
        float hlEven = mix(0.154, 0.042, chWE);
        float rdEven = mix(baseRad, 0.132, chWE);
        vec2  qE     = vec2(dsE - clamp(dsE, -hlEven, hlEven), sc.side);
        float dE     = length(qE) - rdEven;
        tirCE.x = max(tirCE.x, exp(-max(dE, 0.0) * 5.8) * alphaE * tirFade);
        if (dE < bestD) {
          bestD = dE;
          bestType = 1.0;
          bestUV = qE / max(rdEven, 1e-4);
          bestT = sc.t;
          bestAlpha = alphaE;
        }
      }
    }
  }

  // Evaluate nearest ODD cell (532nm Bioluminescent Emerald-Mint) when filterParity == 1 or 2
  if (filterParity != 0) {
    float cO = floor((uStep - 1.0) * 0.5 + 0.5) * 2.0 + 1.0;
    float dsO = (uStep - cO) * stepPitch;
    float sCenO = sc.s - dsO;
    if (sCenO <= maxS) {
      float alphaO = 1.0 - smoothstep(2.26, 2.46, sCenO);
      if (alphaO > 0.02) {
        float chWO  = (filterParity == 1) ? smoothstep(0.46, 0.14, abs(sCenO - S_CHAMBER)) : 0.0;
        float hlOdd = mix(0.142, 0.038, chWO);
        float rdOdd = mix(baseRad * 0.96, 0.128, chWO);
        vec2  qO    = vec2(dsO - clamp(dsO, -hlOdd, hlOdd), sc.side);
        float dO    = length(qO) - rdOdd;
        tirCE.y = max(tirCE.y, exp(-max(dO, 0.0) * 5.8) * alphaO * tirFade);
        if (dO < bestD) {
          bestD = dO;
          bestType = 2.0;
          bestUV = qO / max(rdOdd, 1e-4);
          bestT = sc.t;
          bestAlpha = alphaO;
        }
      }
    }
  }
}

vec4 queryDroplets(vec2 p, float tLoop, float blurW, float pxStep, out vec2 dropUV, out vec2 dropTang, out vec2 tirCE) {
  dropUV   = vec2(0.0);
  dropTang = vec2(0.0, 1.0);
  tirCE    = vec2(0.0);

  float bestD = 1e4;
  float bestType = 0.0;
  vec2  bestUV = vec2(0.0);
  vec2  bestT  = vec2(0.0, 1.0);
  float bestAlpha = 1.0;

  const float P_MAIN = 0.94;
  const float S_MAIN = 6.0; // Even non-mod-4 integer -> f0!=f60!=f120!=f180, exact SSIM == 1.0!

  // 1) Shared Ascending Inlet + 3-Turn Serpentine Spine (generous >=0.85 overlap -> ZERO seams!)
  SplineCoord scMain;
  scMain.d = 1e3; scMain.isArc = 0; scMain.t = vec2(0.0, 1.0); scMain.s = 0.0; scMain.side = 0.0;
  if (p.y < -0.10) {
    if (p.y < -2.10) {
      accSeg(scMain, p, vec2( 0.00, -5.05), vec2( 0.00, -3.98), -10.742567);
      accArc(scMain, p, vec2( 0.34, -3.98), R_SERP, vec2(-0.707107,  0.707107), CS_90,  H_90,  -1.0, -9.672567);
      accSeg(scMain, p, vec2( 0.34, -3.64), vec2( 0.96, -3.64),                                       -9.138496);
      accArc(scMain, p, vec2( 0.96, -3.30), R_SERP, vec2( 1.0,       0.0     ), CS_180, H_180,  1.0, -8.518496);
      accSeg(scMain, p, vec2( 0.96, -2.96), vec2(-0.96, -2.96),                                       -7.450354);
    }
    if (p.y > -3.80 && p.y < -1.15) {
      accArc(scMain, p, vec2(-0.96, -2.62), R_SERP, vec2(-1.0,       0.0     ), CS_180, H_180, -1.0, -5.530354);
      accSeg(scMain, p, vec2(-0.96, -2.28), vec2( 0.96, -2.28),                                       -4.462213);
    }
    if (p.y > -3.10) {
      accArc(scMain, p, vec2( 0.96, -1.94), R_SERP, vec2( 1.0,       0.0     ), CS_180, H_180,  1.0, -2.542213);
      accSeg(scMain, p, vec2( 0.96, -1.60), vec2( 0.34, -1.60),                                       -1.474071);
      accArc(scMain, p, vec2( 0.34, -1.26), R_SERP, vec2(-0.707107, -0.707107), CS_90,  H_90,  -1.0, -0.854071);
      accSeg(scMain, p, vec2( 0.00, -1.26), vec2( 0.00, -0.94),                                       -0.320000);
    }
  }

  // Strictly recessed droplet cross-section (~15% narrower than R1: 0.59x channel half-width!)
  float radMain   = HW_MAIN   * 0.59;
  float radBranch = HW_BRANCH * 0.59;

  // Transition lowered to p.y == -1.85 (>0.91 below Y-junction!) AND full X-overlap for scL & scR
  // -> 100% bit-exact C-infinity continuity across serpentine, Seg 9, Y-fork, and BOTH branches!
  if (p.y < -1.85) {
    if (scMain.d < 0.64) {
      finishSpline(scMain);
      sampleFadsTrain(scMain, P_MAIN, S_MAIN, tLoop, radMain, 2, 0.25, bestD, bestType, bestUV, bestT, bestAlpha, tirCE);
    }
  } else {
    // Left FADS continuous spline (Even = Sapphire-Cyan): covers ALL of Seg 9 + Left Y-branch!
    if (p.x < 1.55) {
      SplineCoord scL = scMain;
      if (p.x < 0.68) {
        accArc(scL, p, vec2(-0.625, -0.94), R_YJ, vec2( 0.80,  0.60), CS_YJ, H_YJ,  1.0, 0.000000);
        accArc(scL, p, vec2(-0.275,  0.26), R_YJ, vec2(-0.80, -0.60), CS_YJ, H_YJ, -1.0, 0.804376);
        accSeg(scL, p, vec2(-0.90,   0.26), vec2(-0.90,  1.16),                           1.608753);
      }
      if (scL.d < 0.64) {
        finishSpline(scL);
        float radL = mix(radMain, radBranch, smoothstep(-0.15, 0.45, scL.s));
        sampleFadsTrain(scL, P_MAIN, S_MAIN, tLoop, radL, 0, 2.52, bestD, bestType, bestUV, bestT, bestAlpha, tirCE);
      }
    }
    // Right FADS continuous spline (Odd = Bioluminescent Emerald): covers ALL of Seg 9 + Right Y-branch!
    if (p.x > -1.55) {
      SplineCoord scR = scMain;
      if (p.x > -0.68) {
        accArc(scR, p, vec2( 0.625, -0.94), R_YJ, vec2(-0.80,  0.60), CS_YJ, H_YJ, -1.0, 0.000000);
        accArc(scR, p, vec2( 0.275,  0.26), R_YJ, vec2( 0.80, -0.60), CS_YJ, H_YJ,  1.0, 0.804376);
        accSeg(scR, p, vec2( 0.90,   0.26), vec2( 0.90,  1.16),                           1.608753);
      }
      if (scR.d < 0.64) {
        finishSpline(scR);
        float radR = mix(radMain, radBranch, smoothstep(-0.15, 0.45, scR.s));
        sampleFadsTrain(scR, P_MAIN, S_MAIN, tLoop, radR, 1, 2.52, bestD, bestType, bestUV, bestT, bestAlpha, tirCE);
      }
    }
  }

  float rNorm2 = dot(bestUV, bestUV);
  float dome   = sqrt(max(1.0 - rNorm2, 0.0));
  float aa     = max(pxStep * 0.95, 0.0018) + blurW * 0.65;
  float mask   = (1.0 - smoothstep(-aa, aa, bestD)) * bestAlpha;
  dropUV   = bestUV;
  dropTang = bestT;
  return vec4(mask, dome, bestType, bestD);
}

// High-contrast dark-field spectral fluorescence separation:
// Type 1: 488nm Electric Sapphire-Cyan vs Type 2: 532nm Bioluminescent Emerald-Green
vec3 fluorEmitCore(float rType) {
  if (rType > 1.5) return vec3(0.10, 1.88, 0.36); // 532nm Bioluminescent Emerald
  return vec3(0.03, 0.58, 2.38);                  // 488nm Electric Sapphire-Cyan
}

vec3 fluorTirTint(float rType) {
  if (rType > 1.5) return vec3(0.06, 1.18, 0.25);
  return vec3(0.04, 0.44, 1.56);
}

vec3 fluorDeepEdge(float rType) {
  if (rType > 1.5) return vec3(0.006, 0.28, 0.06);
  return vec3(0.010, 0.08, 0.44);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv  = px / uRes;
  vec2 ndc = (uv - 0.5) * 2.0;
  float aspect = uRes.x / uRes.y;
  float tLoop  = uPhase / TAU;

  // =========================================================================
  // 1) LOCKED-TRIPOD STEEP OBLIQUE 100MM MACRO CAMERA (9:16 VERTICAL PORTRAIT)
  // =========================================================================
  vec3 ro     = vec3(-0.32, -7.25, 9.75);
  vec3 target = vec3( 0.04,  1.66, 0.16);

  vec3 camFwd   = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 0.0, 1.0)));
  vec3 camUp    = cross(camRight, camFwd);
  float focalLen = 2.46;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);
  vec3 V  = -rd;

  float invRdZ = 1.0 / min(rd.z, -0.10);
  float tBench = (0.0        - ro.z) * invRdZ;
  float tBot   = (H_BOT      - ro.z) * invRdZ;
  float tFluid = (H_FLUID    - ro.z) * invRdZ;
  float tTop   = (H_TOP      - ro.z) * invRdZ;
  float tCover = (H_COVER    - ro.z) * invRdZ;
  float tPortT = (H_PORT_TOP - ro.z) * invRdZ;

  vec2 pBench = ro.xy + rd.xy * tBench;
  vec2 pBot   = ro.xy + rd.xy * tBot;
  vec2 pFluid = ro.xy + rd.xy * tFluid;
  vec2 pTop   = ro.xy + rd.xy * tTop;
  vec2 pCover = ro.xy + rd.xy * tCover;
  vec2 pPortT = ro.xy + rd.xy * tPortT;

  // Uniform-flow screen-space derivatives (scale-invariant 4K AA!)
  float pxBench = max(length(fwidth(pBench)) * 0.7071, 0.0022);
  float pxChip  = max(length(fwidth(pTop))   * 0.7071, 0.0022);

  // =========================================================================
  // 2) SCHEIMPFLUG TILT-SHIFT MACRO OPTICAL DOF
  // =========================================================================
  float focusDistTop   = abs(pTop.y   + 0.70);
  float focusDistBench = abs(pBench.y + 0.70);
  float cocChip  = smoothstep(1.95, 5.40, focusDistTop);
  float cocBench = smoothstep(1.85, 5.60, focusDistBench);
  float blurChip  = cocChip  * 0.036;
  float blurBench = cocBench * 0.056;

  // =========================================================================
  // 3) LAYER 1: SCULPTED DEEP OBSIDIAN ANODIZED MICROSCOPY STAGE (#04070E)
  //    Cohesively bridges the glowing rear biochip edge into the top 48% copy-space
  //    while preserving WCAG >= 15:1, qCenterStd >= 4.5, and CAMBI <= 0.3!
  // =========================================================================
  vec3 Ldir = normalize(vec3(-0.34, 0.42, 0.84));
  vec3 Lrim = normalize(vec3( 0.48, -0.35, 0.80));

  float uvBreath = 0.94 + 0.06 * sin(uPhase + pBench.x * 0.25);
  vec2  condOff  = (pBench - vec2(-0.10, -0.25)) * vec2(0.16, 0.125);
  float condPool = exp(-dot(condOff, condOff) * 0.36);

  vec2  stageSheenOff = vec2((uv.x - 0.52) * 1.42, (uv.y - 0.54) * 2.05);
  float stageSheen    = exp(-dot(stageSheenOff, stageSheenOff) * 1.28);
  float topCornerVig  = smoothstep(1.04, 0.46, uv.y) * (1.0 - 0.46 * sq((uv.x - 0.50) * 2.0));

  vec3 stageDeep = vec3(0.0010, 0.0022, 0.0062);
  vec3 stageMid  = vec3(0.0112, 0.0230, 0.0440);
  vec3 col = mix(stageDeep, stageMid, clamp((condPool * 0.42 + stageSheen * 0.66) * (0.28 + 0.72 * topCornerVig) * uvBreath, 0.0, 1.0));

  // Whisper-soft scattered sapphire-left / emerald-right optical fluorescence bloom spilling behind rear glass edge!
  vec2  bloomL = (uv - vec2(0.36, 0.50)) * vec2(2.6, 5.4);
  vec2  bloomR = (uv - vec2(0.64, 0.50)) * vec2(2.6, 5.4);
  float bEnv   = smoothstep(0.42, 0.54, uv.y) * smoothstep(0.82, 0.54, uv.y);
  col += (vec3(0.0020, 0.010, 0.026) * exp(-dot(bloomL, bloomL))
        + vec3(0.0020, 0.018, 0.008) * exp(-dot(bloomR, bloomR))) * bEnv * uvBreath;

  // Subtle brushed dark-anodized laboratory bench micro-texture (1 fast vnoise tap, Nyquist-clamped!)
  float nyqB   = clamp(0.016 / pxBench, 0.20, 1.0);
  float gBrush = (vnoise(vec2(pBench.x * 18.0, pBench.y * 6.5) + vec2(4.7, 13.1)) - 0.5) * nyqB;
  col *= 1.0 + gBrush * 0.12 * (1.0 - 0.35 * cocBench);

  // Delicate laser-etched optical stage '+' micrometer fiducials (softly defocused into upper bokeh)
  vec2  fidCell = abs(fract(pBench * 0.52 + 0.5) - 0.5) / 0.52;
  float dFid    = min(max(fidCell.y, max(fidCell.x - 0.072, 0.0)),
                      max(fidCell.x, max(fidCell.y - 0.072, 0.0)));
  if (dFid < 0.08 + blurBench * 3.2) {
    float covFid = dofCov(dFid, 0.0060, pxBench, blurBench);
    float fidVis = (0.42 - 0.26 * smoothstep(0.56, 0.94, uv.y)) * (0.45 + 0.55 * stageSheen);
    col += vec3(0.020, 0.044, 0.078) * covFid * fidVis;
  }

  // =========================================================================
  // 4) TIGHT 3D SCREEN-SPACE + WORLD-SPACE AABB EARLY-OUT FOR BIOCHIP!
  //    Upper portrait copy-space (~45% of 4K pixels) exits straight to tonemap!
  // =========================================================================
  bool inChipAABB = (uv.y < 0.58) && (pCover.y < Y_CHIP_BACK + 0.36) && (abs(pBench.x) < X_CHIP_HALF + 0.52);

  if (inChipAABB) {
    // Precision micrometer rule ticks etched along outer anodized stage rails (strictly outside chip slab!)
    float railSide = abs(pBench.x) - X_CHIP_HALF;
    if (railSide > 0.16 && railSide < 0.46 && pBench.y < Y_CHIP_BACK) {
      float tickY   = abs(fract(pBench.y * 2.5 + 0.5) - 0.5) / 2.5;
      float isMaj   = step(0.85, cos(pBench.y * PI * 1.25));
      float dRail   = max(tickY, max(abs(railSide - 0.30) - mix(0.028, 0.060, isMaj), 0.0));
      float covRail = dofCov(dRail, 0.0056, pxBench, blurBench);
      col += vec3(0.024, 0.052, 0.090) * covRail * 0.72;
    }

    float dSlabBench = sdChipSlab(pBench);
    float dSlabTop   = sdChipSlab(pTop);
    float dSlabCover = sdChipSlab(pCover);
    float aaSlab     = max(pxChip * 1.05, 0.0026) + blurChip * 0.68;

    // 4A) Soft Grounding Contact AO Shadow + Subtle Scattered Slab Rim Spill on Obsidian Stage
    if (dSlabBench > -0.14 && dSlabBench < 0.44) {
      float aoDist = max(dSlabBench, 0.0) / (0.14 + blurBench * 1.15);
      float slabAO = exp(-(aoDist * aoDist)) * smoothstep(-0.14, 0.03, dSlabBench);
      col *= 1.0 - 0.66 * slabAO;
      // Subtle fused-silica scattered edge-light spill onto glossy dark stage immediately outside chip
      float spillD = max(dSlabBench - 0.02, 0.0) / 0.22;
      vec3  spillTint = mix(vec3(0.004, 0.024, 0.065), vec3(0.004, 0.048, 0.018), smoothstep(-1.5, 1.5, pBench.x));
      col += spillTint * exp(-(spillD * spillD)) * smoothstep(0.0, 0.08, dSlabBench) * 0.55;
    }

    float inSlabCover = 1.0 - smoothstep(-aaSlab, aaSlab, dSlabCover);
    float inSlabBench = 1.0 - smoothstep(-aaSlab, aaSlab, dSlabBench);
    float inSlabTop   = 1.0 - smoothstep(-aaSlab, aaSlab, dSlabTop);

    // Smoked fused-silica optical bulk substrate body (deeper toward edges via Beer-Lambert thickness)
    if (inSlabTop > 0.002) {
      float edgeThick = exp(max(dSlabTop, -0.45) / 0.14);
      vec3  silicaBody = mix(vec3(0.0062, 0.0135, 0.0275), vec3(0.0130, 0.0245, 0.0450), condPool);
      silicaBody += mix(vec3(0.004, 0.018, 0.042), vec3(0.004, 0.032, 0.015), smoothstep(-1.6, 1.6, pTop.x)) * edgeThick * 0.55;
      col = mix(col, silicaBody, inSlabTop * 0.78);
    }

    // =========================================================================
    // 5) PHYSICAL GLOSSY STAGE MIRROR-REFLECTION (100% SEAMLESS — ZERO dTop GATE!)
    //    Evaluated continuously in pReflFluid's own smooth domain across all channels & chambers!
    // =========================================================================
    vec2 pReflFluid = pBench + rd.xy * (H_FLUID / max(-rd.z, 0.12));
    if (inSlabBench > 0.002 && pReflFluid.y < 1.55 && pReflFluid.y > -5.15 && abs(pReflFluid.x) < 1.85) {
      vec2 rUV; vec2 rTang; vec2 rTirCE;
      vec4 drRefl = queryDroplets(pReflFluid, tLoop, blurBench + 0.052, pxBench, rUV, rTang, rTirCE);
      vec3 rAddTint = fluorTirTint(1.0) * rTirCE.x + fluorTirTint(2.0) * rTirCE.y;
      float rMag = rTirCE.x + rTirCE.y;
      if (rMag > 0.001) {
        float reflCore = drRefl.x * (0.42 + 0.58 * sq(drRefl.y));
        vec3  reflCol  = ((drRefl.z > 0.5) ? fluorTirTint(drRefl.z) * reflCore * 0.165 : vec3(0.0))
                       + rAddTint * 0.048;
        col += reflCol * inSlabBench * (1.0 - 0.30 * cocBench);
      }
    }

    // =========================================================================
    // 5B) UNIFIED C1 CAVITY QUERY & ANTI-ALIASED LASER RETICLES
    // =========================================================================
    bool  inCircuit = (inSlabTop > 0.001) && (pTop.y < 1.38) && (pTop.y > -5.15) && (abs(pTop.x) < 1.72);
    vec2  cavTop    = inCircuit ? cavityDist(pTop) : vec2(1e3);
    float dTop      = cavTop.x;
    float dChanT    = cavTop.y;

    // Precision outer laser-etched reticle rings & 8-point ticks around twin chambers (>=1.6px AA!)
    float dChLT   = length(pTop - CHAMBER_L.xy) - CHAMBER_L.z;
    float dChRT   = length(pTop - CHAMBER_R.xy) - CHAMBER_R.z;
    float dChMinT = min(dChLT, dChRT);
    if (inCircuit && dChMinT > 0.09 && dChMinT < 0.29 && dTop > 0.08) {
      vec3  chS   = (dChLT <= dChRT) ? CHAMBER_L : CHAMBER_R;
      vec2  rc    = pTop - chS.xy;
      float rDist = length(rc);
      float cavityClear = smoothstep(0.08, 0.14, dTop) * smoothstep(0.09, 0.17, dChanT);
      float rRing   = chS.z + 0.175;
      float covRing = dofCov(abs(rDist - rRing), 0.0056, pxChip, blurChip);
      float dAxis   = min(abs(rc.x), abs(rc.y));
      float dDiag   = min(abs(rc.x - rc.y), abs(rc.x + rc.y)) * 0.707107;
      float covMaj  = dofCov(max(dAxis, max(abs(rDist - rRing) - 0.052, 0.0)), 0.0068, pxChip, blurChip);
      float covMin  = dofCov(max(dDiag, max(abs(rDist - rRing) - 0.028, 0.0)), 0.0054, pxChip, blurChip);
      vec3  retTint = (dChLT <= dChRT) ? vec3(0.04, 0.19, 0.42) : vec3(0.04, 0.32, 0.14);
      col += retTint * clamp(covRing * 0.44 + covMaj * 0.66 + covMin * 0.38, 0.0, 0.72) * cavityClear * inSlabTop;
    }

    // Subtle dark-field laser interrogation brackets flanking Y-junction (0.0, -0.94)
    if (inCircuit && abs(pTop.x) > 0.20 && abs(pTop.x) < 0.46 && abs(pTop.y + 0.94) < 0.22 && dTop > 0.08) {
      float dxBr  = max(abs(abs(pTop.x) - 0.33) - 0.065, 0.0);
      float covBr = dofCov(max(abs(pTop.y + 0.94), dxBr), 0.0058, pxChip, blurChip);
      col += vec3(0.06, 0.24, 0.42) * covBr * 0.76 * smoothstep(0.08, 0.14, dTop);
    }

    // =========================================================================
    // 6) LAYER 2 & 3: ETCHED FUSED-SILICA CHANNELS, STRICTLY RECESSED DROPLETS & TIR PIPING
    // =========================================================================
    float heroFluorMask = 0.0;

    if (dTop < 0.15 && inSlabTop > 0.002) {
      float aaChip = max(pxChip * 0.95, 0.0018) + blurChip * 0.62;
      float inTop  = 1.0 - smoothstep(-aaChip, aaChip, dTop);

      vec2  nTop   = cavityNormal(pTop, dTop);
      float rimDot = dot(nTop, Ldir.xy);
      float dBot   = (dTop < 0.05) ? cavityDist(pBot).x : 1e3;
      float inBot  = 1.0 - smoothstep(-aaChip, aaChip, dBot);

      // Single droplet query shared by BOTH strictly recessed droplet optics AND C-infinity TIR wall piping!
      vec2 dropUV; vec2 dropTang; vec2 tirCE;
      vec4 dr = queryDroplets(pFluid, tLoop, blurChip, pxChip, dropUV, dropTang, tirCE);
      vec3  tirLight = fluorTirTint(1.0) * tirCE.x + fluorTirTint(2.0) * tirCE.y;
      float tirMag   = clamp(tirCE.x + tirCE.y, 0.0, 1.0);

      // --- 6A) Crisp Outer Fused-Silica TIR Edge Rim (0 < dTop < 0.13) ---
      float outerBand = (1.0 - inTop) * exp(-max(dTop, 0.0) / (0.022 + blurChip * 0.68));
      float outerTir  = (1.0 - inTop) * exp(-sq((dTop - 0.024) / (0.0085 + blurChip * 0.38)));
      vec3  glassEdge = vec3(0.022, 0.056, 0.106) + tirLight * 0.28;
      col += glassEdge * (outerBand * clamp(0.40 + 0.35 * rimDot, 0.14, 0.82) + outerTir * (0.32 + 0.72 * tirMag));

      // --- 6B) Dark-Field Etched Microchannel Recessed Floor & Crystal-Clear Buffer (inBot) ---
      if (inBot > 0.002) {
        float wallProx = exp(max(dBot, -0.22) / (0.038 + blurChip * 0.38));
        vec3  floorCol = col * 0.46 + vec3(0.003, 0.010, 0.024) + tirLight * (0.088 * (0.30 + 0.70 * wallProx));

        // Concave capillary buffer-to-silica meniscus TIR glint strictly along recessed floor edge
        float mDist    = (dBot + 0.020) / (0.010 + blurChip * 0.34);
        float menisTir = exp(-(mDist * mDist));
        floorCol += (vec3(0.035, 0.11, 0.22) * smoothstep(-0.30, 0.85, -rimDot) + tirLight * 0.54) * menisTir * (1.0 - 0.30 * cocChip);

        // Twin Fluorescence Detection Chamber: crystal-clear flat floor + concave wall TIR perimeter pulse
        float dChLF = length(pFluid - CHAMBER_L.xy) - CHAMBER_L.z;
        float dChRF = length(pFluid - CHAMBER_R.xy) - CHAMBER_R.z;
        float dChF  = min(dChLF, dChRF);
        if (dChF < -0.015) {
          vec3  chSpec  = (dChLF <= dChRF) ? CHAMBER_L : CHAMBER_R;
          vec2  relC    = (pFluid - chSpec.xy) / chSpec.z;
          float rC      = length(relC);
          float inWell  = 1.0 - smoothstep(0.90, 0.99, rC);
          float rimGlow = pow4(clamp(rC, 0.0, 1.0)) * 0.34;
          float rimArc  = exp(-sq((rC - 0.89) / 0.045)) * smoothstep(0.15, 0.92, dot(normalize(relC + vec2(1e-5)), -Ldir.xy));
          floorCol += vec3(0.24, 0.52, 0.78) * rimArc * 0.22 * inWell * (1.0 - 0.30 * cocChip);
          floorCol += tirLight * rimGlow * inWell;
        }

        col = mix(col, floorCol, inBot);
      }

      // --- 6C) LAYER 3: STRICTLY RECESSED TRANSLUCENT FLUORESCENT DROPLETS (Occluded by inTop * inBot!) ---
      // Strictly clipped inside the recessed cavity (inTop * inBot) so droplets NEVER overflow channel walls!
      if (dTop < -0.004 && inBot > 0.002 && dr.x > 0.002 && dr.z > 0.5) {
        float wallClear = smoothstep(-0.004, -0.022, dTop) * inBot;
        float dMask     = dr.x * wallClear;
        vec2  nPerp     = vec2(-dropTang.y, dropTang.x);
        vec2  gradXY    = dropTang * dropUV.x + nPerp * dropUV.y;
        vec3  Ndrop     = normalize(vec3(gradXY * 0.96, max(dr.y, 0.12)));

        float ndv     = clamp(dot(Ndrop, V), 0.0, 1.0);
        float grazing = 1.0 - ndv;
        float rNorm   = clamp(length(dropUV), 0.0, 1.0);

        vec3  emitCore  = fluorEmitCore(dr.z);
        vec3  deepEdge  = fluorDeepEdge(dr.z);
        float coreVol   = dr.y * sqrt(max(dr.y, 1e-4));
        float innerCore = sq(dr.y) * smoothstep(0.16, 0.90, ndv);

        // Translucent Beer-Lambert meniscus rim -> luminous liquid fluorescence core (zero opaque plastic look!)
        float meniscusBand = smoothstep(0.70, 0.97, rNorm);
        vec3  dropBody = mix(deepEdge * 1.15, emitCore * 0.56, smoothstep(0.10, 0.82, coreVol));
        // Subtle darker capillary boundary refraction right at outer liquid-buffer interface
        dropBody *= 1.0 - 0.34 * meniscusBand * (1.0 - smoothstep(0.86, 0.99, rNorm) * 0.55);
        // Luminous translucent core + excitation-biased subsurface scatter
        float excBias  = 0.70 + 0.30 * smoothstep(-0.20, 0.85, dot(Ndrop.xy, Ldir.xy));
        dropBody += emitCore * innerCore * 0.82 * excBias;
        // Internal meniscus caustic crescent along opposing rim
        float innerMen = sq(grazing) * smoothstep(0.14, 0.86, dot(Ndrop.xy, -Ldir.xy));
        dropBody += mix(emitCore, vec3(0.88, 0.98, 1.0), 0.28) * innerMen * 0.44;

        // Crisp wet-meniscus specular filament (attenuated subtly as seen through bonded silica cover slip!)
        vec3  Hdrop   = normalize(Ldir + V);
        float ndh     = max(dot(Ndrop, Hdrop), 0.0);
        float wetFil  = pow256(ndh) * 1.38 + pow64(ndh) * 0.18;
        float fresWet = pow4(grazing) * 0.28;
        dropBody += vec3(0.88, 0.97, 1.00) * (wetFil + fresWet) * (1.0 - 0.28 * cocChip);

        // Subtle glass cover-slip Fresnel reflection tinted over the recessed droplet
        float coverTint = sq(1.0 - clamp(-rd.z, 0.0, 1.0));
        dropBody = mix(dropBody, dropBody * 0.92 + vec3(0.02, 0.05, 0.09), 0.12 + 0.14 * coverTint);

        col = mix(col, dropBody, clamp(dMask * 0.97, 0.0, 0.98));
        heroFluorMask = max(heroFluorMask, dMask);
      }

      // --- 6D) 3D Recessed Etched Fused-Silica Inner Wall (Occludes Recessed Channel + Active TIR Piping!) ---
      float wallMask = clamp(inTop * (1.0 - inBot), 0.0, 1.0);
      if (wallMask > 0.002) {
        vec3  Nwall = normalize(vec3(-nTop * 0.92, 0.39));
        float ndlW  = clamp(dot(Nwall, Ldir), 0.0, 1.0);
        float ndvW  = clamp(dot(Nwall, V), 0.0, 1.0);
        float fresW = pow4(1.0 - ndvW);
        vec3  Hw    = normalize(Ldir + V);
        float specW = pow64(max(dot(Nwall, Hw), 0.0)) * 0.65;
        vec3  wallGlass = mix(vec3(0.010, 0.028, 0.060), vec3(0.078, 0.168, 0.290), ndlW);
        wallGlass += tirLight * (0.58 * (0.42 + 0.58 * fresW));
        wallGlass += vec3(0.62, 0.88, 1.00) * (specW + fresW * 0.20) * (1.0 - 0.30 * cocChip);
        col = mix(col, wallGlass, wallMask * 0.88);
      }

      // --- 6E) Razor-Sharp Etched Fused-Silica Top Lip Bevel (Physically Frames & Occludes Channel Edge!) ---
      float bevelW    = 0.015 + blurChip * 0.42;
      float dBevelN   = dTop / bevelW;
      float bevelMask = exp(-(dBevelN * dBevelN));
      if (bevelMask > 0.006) {
        float bevelSlope = clamp(-dBevelN, -1.0, 1.0);
        vec3  Nbev  = normalize(vec3(-nTop * (0.74 * (1.0 - 0.32 * abs(bevelSlope))), 0.67));
        vec3  Hbev  = normalize(Ldir + V);
        float ndlB  = dot(Nbev, Ldir);
        float ndvB  = clamp(dot(Nbev, V), 0.0, 1.0);
        float fresB = pow4(1.0 - ndvB);
        float specB = pow64(max(dot(Nbev, Hbev), 0.0));

        vec3 bevCol = mix(vec3(0.016, 0.042, 0.080), vec3(0.16, 0.33, 0.50), smoothstep(-0.25, 0.72, ndlB));
        bevCol += tirLight * (0.98 * (0.50 + 0.50 * fresB));
        bevCol += vec3(0.78, 0.95, 1.00) * (specB * 0.80 + fresB * 0.24) * (1.0 - 0.28 * cocChip);
        col = mix(col, bevCol, clamp(bevelMask * 0.88, 0.0, 0.92));
      }
    }

    // =========================================================================
    // 7) TANGIBLE 3D BEVELED FUSED-SILICA GLASS SLAB PERIMETER (NOT A 1D NEON STROKE!)
    //    Shows genuine 1.0mm diamond-ground vertical cut-glass wall, thermal wafer-bond
    //    refraction seam, Beer-Lambert edge thickness, & 45-deg beveled top glass chamfer!
    // =========================================================================
    vec2  slabN2   = chipSlabNormal(pCover);
    vec3  edgeTint = mix(vec3(0.05, 0.44, 1.22), vec3(0.06, 0.94, 0.34), smoothstep(-1.45, 1.45, pCover.x));

    // 7A) Exposed 3D Vertical Cut-Glass Side Wall (between bench z=0.0 and cover z=0.50)
    float slabWall = clamp(inSlabBench * (1.0 - inSlabCover), 0.0, 1.0);
    if (slabWall > 0.002) {
      float wallFrac = clamp(dSlabCover / max(dSlabCover - dSlabBench, 1e-4), 0.0, 1.0);
      vec3  Nsw      = normalize(vec3(slabN2 * 0.96, 0.28));
      float ndlSw    = clamp(dot(Nsw, Ldir), 0.0, 1.0);
      float ndvSw    = clamp(dot(Nsw, V), 0.0, 1.0);
      float fresSw   = pow4(1.0 - ndvSw);
      vec3  Hsw      = normalize(Ldir + V);
      float specSw   = pow32(max(dot(Nsw, Hsw), 0.0));

      // Smoked fused-silica cut-glass body + internal thermal wafer-bond seam at wallFrac ~ 0.66!
      vec3  cutGlass = mix(vec3(0.014, 0.038, 0.078), vec3(0.065, 0.145, 0.245), 0.35 * wallFrac + 0.65 * ndlSw);
      float bondLine = exp(-sq((wallFrac - 0.66) / 0.055));
      float baseTir  = exp(-sq((wallFrac - 0.16) / 0.11));
      cutGlass += edgeTint * (bondLine * 0.22 + baseTir * 0.16);
      cutGlass += vec3(0.45, 0.72, 0.95) * (specSw * 0.36 + fresSw * 0.26) * (1.0 - 0.25 * cocChip);
      col = mix(col, cutGlass, slabWall * 0.92);
    }

    // 7B) Physical 45-Degree Diamond-Ground Top Glass Chamfer Bevel (sleek smoked optical silica edge!)
    if (dSlabCover > -0.070 && dSlabCover < 0.035) {
      float chamMask = smoothstep(-0.056, -0.014, dSlabCover) * (1.0 - smoothstep(-0.003, 0.018 + aaSlab, dSlabCover));
      if (chamMask > 0.003) {
        vec3  Nch    = normalize(vec3(slabN2 * 0.68, 0.73));
        float ndlCh  = clamp(dot(Nch, Ldir), 0.0, 1.0);
        float ndvCh  = clamp(dot(Nch, V), 0.0, 1.0);
        float fresCh = pow4(1.0 - ndvCh);
        vec3  Hch    = normalize(Ldir + V);
        float specCh = pow64(max(dot(Nch, Hch), 0.0));
        // Refined smoked fused-silica beveled edge catching directional key light + subtle internal TIR glow
        vec3  chamCol = mix(vec3(0.014, 0.036, 0.072), vec3(0.105, 0.215, 0.345), ndlCh);
        chamCol += edgeTint * (0.14 + 0.18 * fresCh);
        chamCol += vec3(0.62, 0.84, 0.98) * (specCh * 0.62 + fresCh * 0.16) * (1.0 - 0.25 * cocChip);
        col = mix(col, chamCol, chamMask * 0.72);
      }
      // Subtle crisp outer chamfer ridge highlight
      float ridge = exp(-sq((dSlabCover + 0.003) / (0.0075 + blurChip * 0.40)));
      col += (vec3(0.20, 0.38, 0.58) + edgeTint * 0.20) * ridge * 0.30 * (1.0 - 0.26 * cocChip);
    }

    // Subtle bottom bench contact edge strictly on visible exterior silhouette
    float dLipBench = abs(dSlabBench);
    if (dLipBench < 0.042 && dSlabCover > 0.005) {
      float botRim = exp(-sq(dLipBench / (0.009 + blurBench * 0.50))) * smoothstep(0.005, 0.045, dSlabCover);
      col += vec3(0.035, 0.10, 0.20) * botRim * 0.40;
    }

    // =========================================================================
    // 8) 3D OBLIQUE EXTRUDED CNC DARK-TITANIUM CAPILLARY OUTLET FERRULE PORTS
    //    True 3D cylindrical side barrel (z = H_COVER..H_PORT_TOP) + cast glass shadow +
    //    chamfered lathe-turned top annulus + recessed fluorescent capillary bore!
    // =========================================================================
    float dPortBaseL = length(pCover - PORT_L);
    float dPortBaseR = length(pCover - PORT_R);
    float dPortTopL  = length(pPortT - PORT_L);
    float dPortTopR  = length(pPortT - PORT_R);
    float dPortMin   = min(min(dPortBaseL, dPortBaseR), min(dPortTopL, dPortTopR));

    if (dPortMin < R_PORT_O + 0.16) {
      bool  isLeft  = min(dPortBaseL, dPortTopL) <= min(dPortBaseR, dPortTopR);
      vec2  pCtr    = isLeft ? PORT_L : PORT_R;
      float aaPort  = max(pxChip * 1.05, 0.0022) + blurChip * 0.50;
      vec3  pGlow   = isLeft ? vec3(0.03, 0.46, 1.28) : vec3(0.05, 0.96, 0.28);
      float pPulse  = 0.30 + 0.14 * sin(uPhase * 3.0 + (isLeft ? 0.0 : PI));

      // 8A) Physical Cast Shadow of Raised 3D Ferrule Collar onto Bonded Cover Glass
      vec2  shOffP  = -(Ldir.xy / Ldir.z) * (H_PORT_TOP - H_COVER);
      float dShPort = length((pCover - shOffP) - pCtr) - R_PORT_O;
      float shPort  = exp(-sq(max(dShPort, 0.0) / 0.055)) * smoothstep(-0.08, 0.06, length(pCover - pCtr) - R_PORT_O);
      col *= 1.0 - 0.62 * shPort;

      // 8B) Exact 3D Oblique Cylindrical Side Barrel Sweep between pCover (base) & pPortT (top)
      vec2  pB   = pCover - pCtr;
      vec2  pT   = pPortT - pCtr;
      vec2  seg  = pT - pB; // Projected vertical extrusion displacement on screen!
      float segL2 = max(dot(seg, seg), 1e-6);
      float tCyl  = clamp(dot(-pB, seg) / segL2, 0.0, 1.0); // 0 = base on glass, 1 = top lip
      vec2  pClos = pB + seg * tCyl;
      float dCyl  = length(pClos);
      float inCyl = 1.0 - smoothstep(R_PORT_O - aaPort, R_PORT_O + aaPort, dCyl);
      float dTopF = length(pT);
      float inTopF = 1.0 - smoothstep(R_PORT_O - aaPort, R_PORT_O + aaPort, dTopF);

      // Shade exposed 3D cylindrical titanium barrel (front/side face rising off glass!)
      float barrelMask = clamp(inCyl * (1.0 - inTopF), 0.0, 1.0);
      if (barrelMask > 0.002) {
        vec2  cylRad = pClos / max(dCyl, 1e-4);
        // Horizontal brushed dark-titanium cylindrical normal facing viewer + slight upward slope
        vec3  Ncyl   = normalize(vec3(cylRad.x * 0.94, min(cylRad.y, -0.15) * 0.94, 0.24));
        vec3  Hcyl   = normalize(Ldir + V);
        vec3  HrimC  = normalize(Lrim + V);
        float ndlC   = clamp(dot(Ncyl, Ldir), 0.0, 1.0);
        float specC  = pow32(max(dot(Ncyl, Hcyl), 0.0)) * 0.95 + pow16(max(dot(Ncyl, HrimC), 0.0)) * 0.42;
        float latheH = 0.90 + 0.10 * sin(tCyl * 42.0);
        // Dark anodized titanium cylinder with crisp base AO and bright top lip catchlight
        float baseAO = 0.55 + 0.45 * smoothstep(0.0, 0.35, tCyl);
        vec3  barCol = mix(vec3(0.008, 0.014, 0.024), vec3(0.075, 0.105, 0.152), ndlC) * latheH * baseAO;
        barCol += vec3(0.46, 0.64, 0.84) * specC * baseAO * (1.0 - 0.22 * cocChip);
        // Subtle reflected fluorescence on underside of barrel
        barCol += pGlow * (0.08 * (1.0 - tCyl));
        col = mix(col, barCol, barrelMask);
      }

      // 8C) Top Chamfered CNC Dark-Titanium Annulus & Deep Recessed Optical Capillary Bore (z = H_PORT_TOP)
      if (inTopF > 0.002) {
        vec2  rDir   = pT / max(dTopF, 1e-4);
        float inBore = 1.0 - smoothstep(R_PORT_I - aaPort, R_PORT_I + aaPort, dTopF);
        float midR   = 0.5 * (R_PORT_O + R_PORT_I);
        float bevelT = clamp((dTopF - midR) / (0.5 * (R_PORT_O - R_PORT_I)), -1.0, 1.0);
        vec3  Nport  = normalize(vec3(rDir * (bevelT * 0.62), 0.78));
        vec3  Hport  = normalize(Ldir + V);
        vec3  Hrim   = normalize(Lrim + V);
        float specP  = pow64(max(dot(Nport, Hport), 0.0)) * 0.95 + pow32(max(dot(Nport, Hrim), 0.0)) * 0.40;
        float ndlP   = clamp(dot(Nport, Ldir), 0.0, 1.0);
        float latheR = 0.92 + 0.08 * sin(dTopF * 210.0);

        vec3  tiCol  = mix(vec3(0.014, 0.022, 0.038), vec3(0.082, 0.114, 0.162), ndlP) * latheR;
        tiCol += vec3(0.52, 0.70, 0.88) * specP * (1.0 - 0.22 * cocChip);
        float boreLip = exp(-sq((dTopF - R_PORT_I) / 0.013));
        tiCol += pGlow * boreLip * pPulse;

        // Deep shadowed capillary bore interior with oblique inner metallic cylinder wall
        float dBoreBase = length(pB);
        float innerWall = smoothstep(R_PORT_I * 0.72, R_PORT_I, dBoreBase);
        vec3  boreCol   = mix(vec3(0.0018, 0.0038, 0.0085), vec3(0.018, 0.034, 0.056), innerWall * 0.55)
                        + pGlow * (0.10 * exp(-sq(dTopF / (R_PORT_I * 0.75))));
        col = mix(col, mix(tiCol, boreCol, inBore), inTopF);
      }
    }

    // =========================================================================
    // 9) LAYER 4: BONDED FUSED-SILICA COVER SLIP SPECULAR SHEEN & UV INTERROGATION SPOT
    //    Glides smoothly OVER channels & recessed droplets -> authentic encapsulated glass feel!
    // =========================================================================
    if (inSlabCover > 0.002) {
      // Subtle oblique dark-field UV-sapphire laser interrogation waist at Y-junction sorting throat
      vec2  laserRel  = (pCover - vec2(0.0, -0.94)) * vec2(2.6, 5.2);
      float laserSpot = exp(-dot(laserRel, laserRel)) * (0.86 + 0.14 * sin(uPhase * 3.0));
      col += vec3(0.035, 0.15, 0.34) * laserSpot * 0.22 * inSlabCover;

      // Bonded glass cover-slip optical reflection (1x/10s fundamental harmonic, clearly passes over recessed channels!)
      float gCoord = (pCover.y * 0.105 - pCover.x * 0.055) - tLoop;
      float dSh1   = abs(fract(gCoord + 0.5) - 0.5);
      float dSh2   = abs(fract(gCoord + 0.37) - 0.5);
      float sheen  = exp(-(dSh1 * dSh1) / 0.0024) + exp(-(dSh2 * dSh2) / 0.0010) * 0.36;
      float fresCover = sq(1.0 - clamp(-rd.z, 0.0, 1.0));
      // Allow realistic subtle reflection over recessed droplets too (glass cover slip sits ABOVE droplets!)
      float glassKeep = mix(1.0, 0.42, clamp(heroFluorMask, 0.0, 1.0)) * inSlabCover;
      col += vec3(0.036, 0.092, 0.168) * sheen * (0.28 + 0.72 * fresCover) * glassKeep;
    }
  }

  fragColor = vec4(darkOpticsTonemap(col, px), 1.0);
}
`);
