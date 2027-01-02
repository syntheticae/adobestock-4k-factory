// Scene n52_08 (NonAI_052 — Concept c52_08, V12 Clone-Mutate from Gold n45_07):
// Bright Studio 3D Frosted Glass Portfolio Donut Chart Loop 4K
// 16:9 Widescreen (3840x2160) | 240f @ 24fps (10.0s) | Light Mode | pbr_loop (SSIM == 1.0)
// Archetype: arch_sculpted_donut_chart_3d | Genre: business_finance (Category 3)
// Lighting Grammar: L12_CLEAN_STUDIO_INFOGRAPHIC (ZERO L6 gobo, bright alabaster daylight studio)
// R2 Polish Master Upgrades:
//   1) 100% Watertight Unified 3-Wedge Euclidean SDF (k-1, k, k+1) + O(1) Bounding-Annulus Fast Path +
//      Unified Multi-Wedge Tetrahedral calcWedgeNormal + C1 Tri-Chamfer Junctions + 80-Step Safe Convergence (ZERO cutouts/tears!).
//   2) Authentic Translucent Frosted Borosilicate Glass Optics: reduced diffuse milky scatter (0.042) for crisp
//      refracted platinum plinth & 36 radial ticks through glass thickness, GGX microfacet separation between
//      satin acid-etched top caps vs razor-sharp polished 45 deg crystal chamfers, and dielectric TIR/Fresnel edge highlights.
//   3) Refined Executive Institutional Borosilicate Palette (deep architectural navy-sapphire, mineral teal-emerald,
//      understated champagne-bronze gold, cool slate-steel blue, muted royal plum-indigo) + softly feathered directional caustic tail.

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n52_08',
  conceptId: 'c52_08',
  title: 'Bright studio 3D frosted glass portfolio donut chart loop 4K',
  filename: 'Bright studio 3D frosted glass portfolio donut chart loop 4K.mp4',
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
  genre: 'business_finance',
  category: 3,
  archetype: 'arch_sculpted_donut_chart_3d',
  archetypeUsed: 'arch_sculpted_donut_chart_3d',
  lightingGrammar: 'L12_CLEAN_STUDIO_INFOGRAPHIC',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// bounded-corridor-sdf
const vec2 RGSS4[4] = vec2[](
  vec2(-0.375, -0.125),
  vec2( 0.125, -0.375),
  vec2( 0.375,  0.125),
  vec2(-0.125,  0.375)
);

// Exact 100% (360 deg) 5-Segment Institutional Portfolio Allocation Geometry
//   Wedge 0 (34% = 122.4 deg): [  0.0 .. 122.4 deg], mid =  61.2 deg — Royal Sapphire Cobalt (#1644A8)
//   Wedge 1 (24% =  86.4 deg): [122.4 .. 208.8 deg], mid = 165.6 deg — Deep Teal-Emerald (#0F7A70)
//   Wedge 2 (18% =  64.8 deg): [208.8 .. 273.6 deg], mid = 241.2 deg — Warm Champagne-Amber Gold (#C28426)
//   Wedge 3 (14% =  50.4 deg): [273.6 .. 324.0 deg], mid = 298.8 deg — Architectural Slate-Steel Blue (#45678E)
//   Wedge 4 (10% =  36.0 deg): [324.0 .. 360.0 deg], mid = 342.0 deg — Deep Royal Indigo-Amethyst (#4E3E90)
const float R_IN      = 0.88;
const float R_OUT     = 1.64;
const float R_MID     = 0.5 * (R_IN + R_OUT);
const float R_HALF    = 0.5 * (R_OUT - R_IN);
const float GAP_HALF  = 0.033;  // Crisp ~3.0 deg machined radial air-gaps
const float CHAMFER_W = 0.021;  // Razor-crisp 45 deg optically polished crystal chamfer
const float MICRO_FIL = 0.0046; // Tight optical polish crease fillet (zero pillowy plastic!)
const float FOCAL     = 3.42;   // 80mm architectural oblique studio lens (commanding hero presence)

const vec2 UMID0 = vec2( 0.48175367,  0.87630668); //  61.2 deg
const vec2 UMID1 = vec2(-0.96858316,  0.24868989); // 165.6 deg
const vec2 UMID2 = vec2(-0.48175367, -0.87630668); // 241.2 deg
const vec2 UMID3 = vec2( 0.48175367, -0.87630668); // 298.8 deg
const vec2 UMID4 = vec2( 0.95105652, -0.30901699); // 342.0 deg

const vec2 N0_0 = vec2( 0.00000000, -1.00000000); //   0.0 deg
const vec2 N0_1 = vec2( 0.84432793,  0.53582679); // 122.4 deg
const vec2 N0_2 = vec2(-0.48175367,  0.87630668); // 208.8 deg
const vec2 N0_3 = vec2(-0.99802673, -0.06279052); // 273.6 deg
const vec2 N0_4 = vec2(-0.58778525, -0.80901699); // 324.0 deg

const vec2 N1_0 = vec2(-0.84432793, -0.53582679); // 122.4 deg
const vec2 N1_1 = vec2( 0.48175367, -0.87630668); // 208.8 deg
const vec2 N1_2 = vec2( 0.99802673,  0.06279052); // 273.6 deg
const vec2 N1_3 = vec2( 0.58778525,  0.80901699); // 324.0 deg
const vec2 N1_4 = vec2( 0.00000000,  1.00000000); // 360.0 deg

const vec4  SEG_BASE_H03 = vec4(0.46, 0.41, 0.37, 0.34);
const float SEG_BASE_H4  = 0.31;
const vec4  SEG_LIFT_H03 = vec4(0.28, 0.27, 0.26, 0.25);
const float SEG_LIFT_H4  = 0.24;

// Opposite-direction rotation (+uPhase) with PHASE_OFFSET = 248.8 deg:
//   f0=Champagne-Amber Gold, f60=Deep Teal-Emerald, f120=Royal Sapphire Cobalt, f180=Indigo-Amethyst!
const float PHASE_OFFSET = 4.34237918;
const float SPOT_AZIMUTH = 2.26892803; // +130 deg front-left showcase spotlight datum
const vec2  SPOT_DIR_W   = vec2(-0.64278761, 0.76604444); // (cos(SPOT_AZIMUTH), sin(SPOT_AZIMUTH))

// Base Studio Softbox Lighting Rig (L12_CLEAN_STUDIO_INFOGRAPHIC — ZERO L6 gobo!)
const vec3 L_KEY_BASE = normalize(vec3(-0.54, 0.74, -0.40));
const vec3 L_FILL     = normalize(vec3(-0.34, 0.76,  0.55));
const vec3 L_RIM      = normalize(vec3( 0.68, 0.46, -0.57));

float smoothDown(float lo, float hi, float x) {
  return 1.0 - smoothstep(lo, hi, x);
}

float smaxP(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / k;
  return max(a, b) + h * h * k * 0.25;
}

float ggxD(float ndh, float alpha) {
  float a2 = alpha * alpha;
  float denom = ndh * ndh * (a2 - 1.0) + 1.0;
  return a2 / (PI * denom * denom + 1e-5);
}

// ACES-inspired color-preserving bright studio daylight shoulder (0% clip, ymax <= 243, +-1.25/255 dither)
vec3 daylightFilmicShoulder(vec3 linCol, vec2 px) {
  float lum = dot(linCol, vec3(0.2126, 0.7152, 0.0722));
  // Smooth filmic highlight compression above 0.84 linear preserving true jewel chromaticity & natural studio cove rolloff
  float mappedLum = lum;
  if (lum > 0.84) {
    float x = (lum - 0.84);
    mappedLum = 0.84 + 0.088 * (x / (0.18 + x));
  }
  vec3 mapped = linCol * (mappedLum / max(lum, 1e-5));
  float specBlend = smoothstep(1.05, 2.40, lum) * 0.24;
  mapped = mix(mapped, vec3(mappedLum), specBlend);

  vec3 srgb = pow(max(mapped, vec3(0.0)), vec3(1.0 / 2.2));
  float peak = max(srgb.r, max(srgb.g, srgb.b));
  if (peak > 0.942) {
    float compressed = 0.942 + 0.011 * tanh((peak - 0.942) / 0.040);
    srgb *= compressed / peak;
  }
  float n1 = hash12(px + vec2(23.17, 57.83));
  float n2 = hash12(px + vec2(79.41, 31.67));
  float dither = (n1 - n2) * (1.25 / 255.0);
  return clamp(srgb + vec3(dither), vec3(0.0), vec3(0.953));
}

// 5-Color Refined Executive Institutional Translucent Frosted Borosilicate Glass Optics
void getSegmentOptics(int idx, out vec3 sigma, out vec3 jewelGlow, out vec3 caustCol, out vec3 negRim) {
  if (idx == 0) {
    // 34% Deep Architectural Navy-Sapphire — executive midnight-sapphire core, crisp crystalline cobalt rim
    sigma     = vec3(6.25, 3.68, 1.62);
    jewelGlow = vec3(0.036, 0.132, 0.395);
    caustCol  = vec3(0.135, 0.345, 0.760);
    negRim    = vec3(0.007, 0.024, 0.098);
  } else if (idx == 1) {
    // 24% Refined Mineral Teal-Emerald — calm museum-grade architectural mineral teal borosilicate
    sigma     = vec3(6.40, 2.35, 2.48);
    jewelGlow = vec3(0.028, 0.290, 0.280);
    caustCol  = vec3(0.100, 0.560, 0.540);
    negRim    = vec3(0.006, 0.052, 0.052);
  } else if (idx == 2) {
    // 18% Understated Warm Champagne-Bronze Gold — refined bullion champagne glass (zero tangerine orange!)
    sigma     = vec3(1.18, 2.18, 4.35);
    jewelGlow = vec3(0.620, 0.405, 0.135);
    caustCol  = vec3(0.820, 0.610, 0.280);
    negRim    = vec3(0.165, 0.095, 0.024);
  } else if (idx == 3) {
    // 14% Cool Architectural Slate-Steel Blue — crisp smoked glacier steel-blue borosilicate
    sigma     = vec3(3.35, 2.42, 1.62);
    jewelGlow = vec3(0.155, 0.255, 0.405);
    caustCol  = vec3(0.320, 0.490, 0.700);
    negRim    = vec3(0.028, 0.052, 0.096);
  } else {
    // 10% Muted Royal Plum-Indigo — understated smoky architectural plum-indigo glass (zero vivid toy purple!)
    sigma     = vec3(3.65, 4.65, 2.05);
    jewelGlow = vec3(0.215, 0.140, 0.415);
    caustCol  = vec3(0.420, 0.315, 0.710);
    negRim    = vec3(0.045, 0.028, 0.105);
  }
}

// Register-resident zero-array wedge lookup (eliminates LLVM float[5] stack spills on CPU SwiftShader!)
void getWedgeGeom(
  int k, vec4 h03, float h4, vec4 dr03, float dr4,
  out vec2 umid, out vec2 n0, out vec2 n1, out float h, out float dr
) {
  if (k == 0)      { umid = UMID0; n0 = N0_0; n1 = N1_0; h = h03.x; dr = dr03.x; }
  else if (k == 1) { umid = UMID1; n0 = N0_1; n1 = N1_1; h = h03.y; dr = dr03.y; }
  else if (k == 2) { umid = UMID2; n0 = N0_2; n1 = N1_2; h = h03.z; dr = dr03.z; }
  else if (k == 3) { umid = UMID3; n0 = N0_3; n1 = N1_3; h = h03.w; dr = dr03.w; }
  else             { umid = UMID4; n0 = N0_4; n1 = N1_4; h = h4;    dr = dr4;    }
}

float getSpot5(int k, vec4 sp03, float sp4) {
  if (k == 0) return sp03.x;
  if (k == 1) return sp03.y;
  if (k == 2) return sp03.z;
  if (k == 3) return sp03.w;
  return sp4;
}

// Fully register-resident zero-trig, zero-pow segment dynamics (vec4 + float, ZERO arrays!)
void computeSegmentDynamics(
  mat2 worldToLocalXZ,
  out vec4 segH03, out float segH4,
  out vec4 segDr03, out float segDr4,
  out vec4 segSp03, out float segSp4
) {
  vec2 sL = worldToLocalXZ * SPOT_DIR_W;
  vec4 c03 = clamp(vec4(0.5) + 0.5 * vec4(dot(UMID0, sL), dot(UMID1, sL), dot(UMID2, sL), dot(UMID3, sL)), vec4(0.0), vec4(1.0));
  vec4 c03_2 = c03 * c03;
  segSp03 = c03_2 * c03_2 * sqrt(c03);
  segH03  = SEG_BASE_H03 + SEG_LIFT_H03 * segSp03;
  segDr03 = vec4(0.014) + 0.094 * segSp03;

  float c4 = clamp(0.5 + 0.5 * dot(UMID4, sL), 0.0, 1.0);
  float c4_2 = c4 * c4;
  segSp4 = c4_2 * c4_2 * sqrt(c4);
  segH4  = SEG_BASE_H4 + SEG_LIFT_H4 * segSp4;
  segDr4 = 0.014 + 0.094 * segSp4;
}

// Lean March Wedge SDF: zero redundant sqrt(), skips chamfer math >28mm from surface (Lipschitz <= 1.0!)
float sdSingleWedgeMarch(vec3 p, vec2 umid, vec2 n0, vec2 n1, float h, float dr) {
  vec2 pW = p.xz - umid * dr;
  float r = length(pW);
  float dR = abs(r - R_MID) - R_HALF;
  float dC = max(dot(pW, n0), dot(pW, n1)) + GAP_HALF;
  float halfH = 0.5 * h;
  float dY = abs(p.y - halfH) - halfH;

  float dFace = max(dR, max(dC, dY));
  if (dFace > 0.028) return dFace;

  const float INV_SQRT2 = 0.70710678;
  float cRY = (dR + dY + CHAMFER_W) * INV_SQRT2;
  float cCY = (dC + dY + CHAMFER_W) * INV_SQRT2;
  float cRC = (dR + dC + CHAMFER_W) * INV_SQRT2;

  float dCham = min(max(cRY, max(cCY, cRC)), dFace + CHAMFER_W * INV_SQRT2);
  return smaxP(dFace, dCham, MICRO_FIL);
}

// High-precision C1 Tri-Chamfer Wedge SDF (called ONLY once per hit pixel inside calcWedgeNormal!)
float sdSingleWedgeG(vec3 p, vec2 umid, vec2 n0, vec2 n1, float h, float dr) {
  vec2 pW = p.xz - umid * dr;
  float r = length(pW);
  float dR = abs(r - R_MID) - R_HALF;
  float dC = max(dot(pW, n0), dot(pW, n1)) + GAP_HALF;
  float halfH = 0.5 * h;
  float dY = abs(p.y - halfH) - halfH;

  float dMax  = max(dR, max(dC, dY));
  float dEucl = length(max(vec3(dR, dC, dY), vec3(0.0))) + min(dMax, 0.0);

  const float INV_SQRT2 = 0.70710678;
  float cRY = (dR + dY + CHAMFER_W) * INV_SQRT2;
  float cCY = (dC + dY + CHAMFER_W) * INV_SQRT2;
  float cRC = (dR + dC + CHAMFER_W) * INV_SQRT2;

  float dChamRaw = smaxP(cRY, smaxP(cCY, cRC, MICRO_FIL * 1.35), MICRO_FIL * 1.35);
  float dCham    = min(dChamRaw, dEucl + CHAMFER_W * INV_SQRT2);
  return smaxP(dEucl, dCham, MICRO_FIL);
}

// 2D footprint SDF of single annular wedge (pure registers!)
float sdWedge2DG(vec2 pxz, vec2 umid, vec2 n0, vec2 n1, float dr) {
  vec2 pW = pxz - umid * dr;
  float r = length(pW);
  float dR   = abs(r - R_MID) - R_HALF;
  float dCut = max(dot(pW, n0), dot(pW, n1)) + GAP_HALF;
  vec2 q = vec2(dR, dCut);
  return length(max(q, vec2(0.0))) + min(max(q.x, q.y), 0.0);
}

// Zero-Trig, Zero-Array 1-to-2 Wedge Angular-Pruned SDF + O(1) Bounding-Annulus Fast Path!
vec2 mapDonut(vec3 p, vec4 segH03, float segH4, vec4 segDr03, float segDr4, float maxH) {
  float r = length(p.xz);
  float dRadB = max(R_IN - r, r - (R_OUT + 0.11));
  float dYB   = max(-p.y, p.y - maxH);
  float dAnn  = max(dRadB, dYB);
  if (dAnn > 0.032) {
    return vec2(dAnn, 0.0);
  }

  // Exact zero-trig sector lookup (0/36000 angle error!)
  int k;
  if (p.z >= 0.0) {
    k = (dot(p.xz, N0_1) > 0.0) ? 0 : 1;
  } else {
    if (dot(p.xz, N0_2) > 0.0)      k = 1;
    else if (dot(p.xz, N0_3) > 0.0) k = 2;
    else if (dot(p.xz, N0_4) > 0.0) k = 3;
    else                            k = 4;
  }

  vec2 umid, n0, n1; float hk, drk;
  getWedgeGeom(k, segH03, segH4, segDr03, segDr4, umid, n0, n1, hk, drk);

  float dBest  = sdSingleWedgeMarch(p, umid, n0, n1, hk, drk);
  float idBest = float(k);

  // Exact convex-sector ray distances: evaluate ONLY the single closer neighbor & ONLY when within range!
  float dRay0 = -dot(p.xz, n0);
  float dRay1 = -dot(p.xz, n1);

  if (dRay0 < dRay1) {
    if (dRay0 + GAP_HALF < dBest) {
      int kp = (k == 0) ? 4 : (k - 1);
      vec2 umidA, n0A, n1A; float hA, drA;
      getWedgeGeom(kp, segH03, segH4, segDr03, segDr4, umidA, n0A, n1A, hA, drA);
      float dp = sdSingleWedgeMarch(p, umidA, n0A, n1A, hA, drA);
      if (dp < dBest) { dBest = dp; idBest = float(kp); }
    }
    dBest = min(dBest, dRay1 + GAP_HALF);
  } else {
    if (dRay1 + GAP_HALF < dBest) {
      int kn = (k == 4) ? 0 : (k + 1);
      vec2 umidA, n0A, n1A; float hA, drA;
      getWedgeGeom(kn, segH03, segH4, segDr03, segDr4, umidA, n0A, n1A, hA, drA);
      float dn = sdSingleWedgeMarch(p, umidA, n0A, n1A, hA, drA);
      if (dn < dBest) { dBest = dn; idBest = float(kn); }
    }
    dBest = min(dBest, dRay0 + GAP_HALF);
  }

  return vec2(dBest, idBest);
}

// Lossless 1-to-2 Wedge Tetrahedral Gradient (pure registers, ZERO stack spill!)
vec3 calcWedgeNormal(vec3 p, int k, vec4 segH03, float segH4, vec4 segDr03, float segDr4) {
  const float e = 0.0010;
  const vec2 o = vec2(1.0, -1.0);
  vec2 umid, n0, n1; float hk, drk;
  getWedgeGeom(k, segH03, segH4, segDr03, segDr4, umid, n0, n1, hk, drk);
  float dRay0 = -dot(p.xz, n0);
  float dRay1 = -dot(p.xz, n1);

  if (min(dRay0, dRay1) > 0.016) {
    return normalize(
      o.xyy * sdSingleWedgeG(p + o.xyy * e, umid, n0, n1, hk, drk) +
      o.yyx * sdSingleWedgeG(p + o.yyx * e, umid, n0, n1, hk, drk) +
      o.yxy * sdSingleWedgeG(p + o.yxy * e, umid, n0, n1, hk, drk) +
      o.xxx * sdSingleWedgeG(p + o.xxx * e, umid, n0, n1, hk, drk)
    );
  }

  int ka = (dRay0 < dRay1) ? ((k == 0) ? 4 : (k - 1)) : ((k == 4) ? 0 : (k + 1));
  vec2 umidA, n0A, n1A; float hA, drA;
  getWedgeGeom(ka, segH03, segH4, segDr03, segDr4, umidA, n0A, n1A, hA, drA);
  float d0 = min(sdSingleWedgeG(p + o.xyy * e, umid, n0, n1, hk, drk), sdSingleWedgeG(p + o.xyy * e, umidA, n0A, n1A, hA, drA));
  float d1 = min(sdSingleWedgeG(p + o.yyx * e, umid, n0, n1, hk, drk), sdSingleWedgeG(p + o.yyx * e, umidA, n0A, n1A, hA, drA));
  float d2 = min(sdSingleWedgeG(p + o.yxy * e, umid, n0, n1, hk, drk), sdSingleWedgeG(p + o.yxy * e, umidA, n0A, n1A, hA, drA));
  float d3 = min(sdSingleWedgeG(p + o.xxx * e, umid, n0, n1, hk, drk), sdSingleWedgeG(p + o.xxx * e, umidA, n0A, n1A, hA, drA));
  return normalize(o.xyy * d0 + o.yyx * d1 + o.yxy * d2 + o.xxx * d3);
}

// Exact C0-continuous analytical internal Snell chord through single wedge (pure registers!)
float intersectWedgeChord(vec3 pIn, vec3 rdIn, vec2 umid, vec2 n0, vec2 n1, float h, float dr) {
  float tMin = 2.6;

  if (rdIn.y > 1e-5) {
    float tTop = (h - pIn.y) / rdIn.y;
    if (tTop > 0.002 && tTop < tMin) tMin = tTop;
  } else if (rdIn.y < -1e-5) {
    float tBot = (0.0 - pIn.y) / rdIn.y;
    if (tBot > 0.002 && tBot < tMin) tMin = tBot;
  }

  vec2 pW = pIn.xz - umid * dr;
  vec2 dW = rdIn.xz;

  float dn0 = dot(dW, n0);
  if (dn0 > 1e-5) {
    float tC0 = (-GAP_HALF - dot(pW, n0)) / dn0;
    if (tC0 > 0.002 && tC0 < tMin) tMin = tC0;
  }

  float dn1 = dot(dW, n1);
  if (dn1 > 1e-5) {
    float tC1 = (-GAP_HALF - dot(pW, n1)) / dn1;
    if (tC1 > 0.002 && tC1 < tMin) tMin = tC1;
  }

  float a = dot(dW, dW);
  if (a > 1e-6) {
    float b = dot(pW, dW);
    float r2 = dot(pW, pW);

    float discOut = b * b - a * (r2 - R_OUT * R_OUT);
    if (discOut > 0.0) {
      float tOut = (-b + sqrt(discOut)) / a;
      if (tOut > 0.002 && tOut < tMin) tMin = tOut;
    }

    float discIn = b * b - a * (r2 - R_IN * R_IN);
    if (discIn > 0.0) {
      float tIn = (-b - sqrt(discIn)) / a;
      if (tIn > 0.002 && tIn < tMin) tMin = tIn;
    }
  }

  return clamp(tMin, 0.015, 1.85);
}

// Bright Studio Softbox Environment for L12_CLEAN_STUDIO_INFOGRAPHIC (synchronized with dynamic Lkey sweep!)
vec3 sampleStudioEnv(vec3 dir, vec3 Lkey, float phase) {
  vec3 d = normalize(dir);
  float up = clamp(d.y * 0.5 + 0.5, 0.0, 1.0);

  vec3 floorBounce = vec3(0.62, 0.68, 0.76);
  vec3 horizonWall = vec3(0.78, 0.83, 0.89);
  vec3 zenithDome  = vec3(0.93, 0.96, 0.99);
  vec3 env = mix(floorBounce, horizonWall, smoothstep(0.32, 0.58, up));
  env = mix(env, zenithDome, smoothstep(0.56, 0.94, up));

  // Main overhead studio softbox aligned with dynamic Lkey azimuth sweep (1x integer uPhase harmonic!)
  float boxShiftX = Lkey.x * 0.52 + 0.14 * sin(phase);
  float boxShiftZ = Lkey.z * 0.62;
  float boxX = smoothDown(0.12, 0.30, abs(d.x - boxShiftX));
  float boxZ = smoothDown(0.10, 0.27, abs(d.z - boxShiftZ));
  float topSoftbox = smoothstep(0.54, 0.80, d.y) * boxX * boxZ;
  env += vec3(1.62, 1.67, 1.74) * topSoftbox;

  // Front-left architectural beauty strip-box (grazes 45 deg optically polished crystal chamfers!)
  float sfY = (d.y - 0.60) * 6.0;
  float stripFront = exp(-sfY * sfY) * smoothDown(0.14, 0.50, abs(d.x + 0.26)) * smoothstep(0.18, 0.58, d.z);
  env += vec3(1.48, 1.54, 1.62) * stripFront;

  // Back-right skylight rim strip (separates translucent edges cleanly!)
  float rsX = (d.x - 0.58) * 5.6;
  float rimStrip = exp(-rsX * rsX) * smoothstep(0.08, 0.64, d.y) * smoothstep(-0.85, 0.05, -d.z);
  env += vec3(0.92, 0.98, 1.06) * rimStrip;

  // Subtle architectural studio negative-fill flags (gentle contrast without greying vertical glass corners)
  float nlX = (d.x + 0.88) * 4.6, nlY = (d.y + 0.08) * 2.6;
  float nrX = (d.x - 0.88) * 4.2, nrY = (d.y + 0.10) * 2.6;
  float negLeft  = exp(-(nlX * nlX + nlY * nlY));
  float negRight = exp(-(nrX * nrX + nrY * nrY));
  env *= (1.0 - 0.40 * negLeft - 0.36 * negRight);

  return max(env, vec3(0.08));
}

// Seamless Bright Architectural Alabaster Studio Infinity Cyclorama (#F4F7FA feel, WCAG >= 13.3:1, qCenterStd ~ 4.8)
vec3 sampleCyclorama(vec2 uv, vec2 px) {
  vec2 keyD = (uv - vec2(0.34, 0.88)) * vec2(0.96, 1.12);
  float softboxKey = exp(-dot(keyD, keyD) * 0.92);
  float coveSweep  = smoothstep(0.00, 0.86, uv.y);
  float leftShade  = smoothstep(-0.08, 0.52, uv.x);
  float rightLift  = exp(-dot((uv - vec2(0.70, 0.70)) * vec2(1.22, 1.08), (uv - vec2(0.70, 0.70)) * vec2(1.22, 1.08)) * 0.82);

  float lumBase = 0.700 + 0.156 * coveSweep + 0.094 * softboxKey + 0.036 * leftShade + 0.022 * rightLift;
  float cc = (uv.y - 0.34) / 0.15;
  float coveCrease = exp(-cc * cc) * 0.018;
  lumBase -= coveCrease;

  vec3 coolAlabaster = vec3(0.920, 0.950, 0.990);
  vec3 warmSoftbox   = vec3(0.988, 0.994, 1.000);
  vec3 col = mix(coolAlabaster, warmSoftbox, clamp(softboxKey * 0.68 + coveSweep * 0.32, 0.0, 1.0)) * lumBase;

  vec2 gCoord = px * (1080.0 / max(uRes.y, 1.0));
  float gFine = vnoise(gCoord * 0.54 + vec2(17.3, 41.9)) - 0.5;
  float gSoft = vnoise(gCoord * 0.14 + vec2(6.7, 29.1)) - 0.5;
  col *= 1.0 + gFine * 0.010 + gSoft * 0.011;
  return col;
}

// Crisp frosted-refracted tabletop, concentric hairline grooves, 36 degree ticks & platinum collars seen THROUGH thick glass!
vec3 evalFrostedPlinthRefraction(vec2 pWorldXZ, vec2 pRefrLocalXZ, vec2 umid, vec2 n0, vec2 n1, float dr, float blurR) {
  float r = length(pWorldXZ);
  float lightPool = exp(-dot((pWorldXZ - vec2(-0.42, -0.22)) * 0.44, (pWorldXZ - vec2(-0.42, -0.22)) * 0.44));
  vec3 base = mix(vec3(0.88, 0.91, 0.95), vec3(1.00, 1.00, 1.00), 0.52 + 0.42 * lightPool);

  // Crisp refracted brushed-platinum inner (r=0.46..0.82) & outer (r=1.72..2.06) stepped collars through glass edges!
  float inPlat  = smoothstep(0.46, 0.52, r) * smoothDown(0.79, 0.84, r);
  float outPlat = smoothstep(1.70, 1.75, r) * smoothDown(2.03, 2.08, r);
  float prW = max(blurR * 0.9, 0.016);
  float prI = (r - 0.81) / prW, prO = (r - 1.74) / prW;
  float platRim = max(exp(-prI * prI), exp(-prO * prO));
  base = mix(base, vec3(0.60, 0.67, 0.75), clamp(inPlat + outPlat, 0.0, 1.0) * 0.72);
  base = mix(base, vec3(1.04, 1.06, 1.08), platRim * 0.48);

  // Frosted-refracted concentric hairline grooves (r = 0.98, 1.26, 1.54) & 36 fine radial degree ticks!
  float w = max(blurR, 0.017);
  float att = clamp(0.020 / w, 0.28, 0.88);
  float gIn  = smoothDown(0.0, w, abs(r - 0.98)) * att;
  float gMid = smoothDown(0.0, w * 1.06, abs(r - 1.26)) * att * 0.92;
  float gOut = smoothDown(0.0, w, abs(r - 1.54)) * att;
  float gCol = max(smoothDown(0.0, w, abs(r - 0.80)), smoothDown(0.0, w, abs(r - 1.74))) * att * 0.90;

  float tickBand = smoothstep(0.84, 0.90, r) * smoothDown(1.64, 1.71, r);
  float ang = atan(pWorldXZ.y, pWorldXZ.x);
  float dTick = abs(fract(ang * (36.0 / TAU) + 0.5) - 0.5) * (TAU / 36.0) * max(r, 0.5);
  float dMaj  = abs(fract(ang * (12.0 / TAU) + 0.5) - 0.5) * (TAU / 12.0) * max(r, 0.5);
  float refrTicks = max(
    smoothDown(0.0, w * 0.78, dTick) * 0.70,
    smoothDown(0.0, w * 1.00, dMaj)  * 0.92
  ) * tickBand * att;

  float mark = max(max(gIn, gMid), max(max(gOut, gCol), refrTicks));
  vec3 col = mix(base, vec3(0.30, 0.39, 0.51), mark * 0.64);

  // Thick-glass internal optical parallax: crisp refracted base-contact perimeter shadow + sunlit gap/hole flood!
  float dFootRefr = sdWedge2DG(pRefrLocalXZ, umid, n0, n1, dr);
  float brT = dFootRefr / (0.036 + blurR * 0.48);
  float baseRimLine = exp(-brT * brT);
  float brightOutside = smoothstep(-0.015, 0.11 + blurR, dFootRefr);
  col *= (1.0 - 0.42 * baseRimLine);
  col = mix(col, vec3(1.08, 1.10, 1.12), brightOutside * 0.70);

  return col;
}

// Stepped Machined Brushed-Platinum/Titanium Inner & Outer Plinth Calibration Rings Recessed Flush with Studio Floor!
vec3 evalPlinthSurfaceMarkings(vec2 pWorldXZ, float filterW, float coc, vec3 Lkey, vec3 baseCol) {
  float r = length(pWorldXZ);
  if (r > 2.13) return baseCol;

  vec3 col = baseCol;
  float ang = atan(pWorldXZ.y, pWorldXZ.x);
  vec2 rHat = pWorldXZ / max(r, 1e-4);
  float lightSide = dot(rHat, normalize(Lkey.xz));
  float keyAz = atan(Lkey.z, Lkey.x);

  // 1) Seamless flush circular architectural presentation dais (r <= 2.10) with micro-bevel recess seam
  float stageMask = smoothDown(2.10 - filterW, 2.10 + filterW * 1.4, r);
  float stageGrad = exp(-dot((pWorldXZ - vec2(-0.52, -0.34)) * 0.42, (pWorldXZ - vec2(-0.52, -0.34)) * 0.42));
  vec3 stageCol = mix(baseCol * 0.980, mix(baseCol, vec3(0.982, 0.992, 1.000), 0.34), stageGrad);
  col = mix(col, stageCol, stageMask * 0.86);

  float rimW = max(0.0085, filterW * 1.10);
  float rimAtt = clamp(0.0085 / max(rimW, 1e-4), 0.20, 1.0);
  float daisSeam = smoothDown(0.0, rimW, abs(r - 2.10)) * rimAtt;
  vec3 seamTint = mix(vec3(0.60, 0.67, 0.76), vec3(0.98, 0.99, 1.00), smoothstep(-0.6, 0.6, -lightSide));
  col = mix(col, seamTint, daisSeam * 0.56);

  // 2) OUTER STEPPED MACHINED BRUSHED-PLATINUM/TITANIUM CALIBRATION COLLAR (r = 1.72 .. 2.06)
  if (r > 1.69 && r < 2.09) {
    float outerCollarMask = smoothstep(1.72 - filterW, 1.72 + filterW, r) * smoothDown(2.06 - filterW, 2.06 + filterW, r);
    if (outerCollarMask > 0.002) {
      // Stepped metallic normal: outer raised chamfer lip (2.01..2.06), recessed inner step (1.72..1.78), main brushed deck (1.78..2.01)
      float isInnerStep = smoothDown(1.775 - filterW, 1.785 + filterW, r);
      float outerChamf = smoothstep(2.015, 2.055, r) * smoothDown(2.055, 2.068, r);
      float bw = max(0.014, filterW * 1.8);
      float bIn = clamp(1.0 - abs(r - 1.782) / bw, 0.0, 1.0);
      float bOut = clamp(1.0 - abs(r - 2.056) / bw, 0.0, 1.0);
      float bLip = clamp(1.0 - abs(r - 1.724) / bw, 0.0, 1.0);
      float innerEdgeBevel = bIn * bIn;
      float outerEdgeBevel = bOut * bOut;
      float stepLipBevel   = bLip * bLip;

      float bevelSlope = outerEdgeBevel * 0.58 - innerEdgeBevel * 0.52 - stepLipBevel * 0.45;
      vec3 Nplat = normalize(vec3(rHat.x * bevelSlope, 1.0, rHat.y * bevelSlope));

      // Circumferential CNC lathe-brushed platinum micro-grain (Nyquist-attenuated by filterW & coc -> zero 540p moire!)
      float brushFade = clamp(0.0075 / max(filterW, 0.004), 0.15, 1.0) * (1.0 - 0.72 * coc);
      float latheBrush = (vnoise(vec2(ang * 32.0, r * 320.0)) - 0.5) * 0.11 * brushFade;
      float anC = 0.5 + 0.5 * cos((ang - keyAz) * 2.0 + 0.6);
      float aniso = anC * anC;

      float ndlK = clamp(dot(Nplat, Lkey) * 0.55 + 0.45, 0.0, 1.0);
      float ndhK = clamp(dot(Nplat, normalize(Lkey + vec3(0.0, 0.58, 0.81))), 0.0, 1.0);
      float ndhF = clamp(dot(Nplat, normalize(L_FILL + vec3(0.0, 0.58, 0.81))), 0.0, 1.0);

      vec3 platDark   = vec3(0.22, 0.28, 0.36);
      vec3 platMid    = vec3(0.64, 0.70, 0.77);
      vec3 platBright = vec3(0.96, 0.98, 1.00);

      vec3 platCol = mix(platDark, platMid, clamp(0.26 + 0.38 * ndlK + 0.34 * aniso + latheBrush, 0.0, 1.0));
      platCol *= mix(1.0, 0.78, isInnerStep);
      float rimCatch = (innerEdgeBevel + outerEdgeBevel + stepLipBevel);
      float nk4 = ndhK * ndhK; nk4 *= nk4;
      float nk16 = nk4 * nk4; nk16 *= nk16;
      float nf4 = ndhF * ndhF; nf4 *= nf4;
      float nf16 = nf4 * nf4; nf16 *= nf16;
      float specPlat = mix(nk16, nk16 * nk16 * nk16, clamp(rimCatch, 0.0, 1.0)) * 0.64
                     + nf16 * nf16 * nf16 * 0.52 * clamp(rimCatch + outerChamf, 0.0, 1.0);
      platCol = mix(platCol, platBright, clamp(specPlat + rimCatch * smoothstep(-0.25, 0.70, -lightSide) * 0.52, 0.0, 0.92));

      // Fine recessed concentric datum groove at r = 1.91
      float grooveW = max(0.0046, filterW * 1.02);
      float grooveCov = smoothDown(0.0, grooveW, abs(r - 1.91)) * clamp(0.0046 / grooveW, 0.22, 1.0);
      platCol = mix(platCol, vec3(0.24, 0.31, 0.40), grooveCov * 0.58);

      // 72 Precision Laser-Etched Radial Degree Calibration Ticks on main platinum deck (r = 1.80..1.98)
      if (r > 1.78 && r < 2.01) {
        float d5  = abs(fract(ang * (72.0 / TAU) + 0.5) - 0.5) * (TAU / 72.0) * r;
        float d10 = abs(fract(ang * (36.0 / TAU) + 0.5) - 0.5) * (TAU / 36.0) * r;
        float d30 = abs(fract(ang * (12.0 / TAU) + 0.5) - 0.5) * (TAU / 12.0) * r;
        bool isMaj = (d30 < 0.016);
        bool isMed = (!isMaj && d10 < 0.016);
        float tLen   = isMaj ? 0.145 : (isMed ? 0.092 : 0.056);
        float tHalfW = isMaj ? 0.0068 : (isMed ? 0.0048 : 0.0036);
        float effTW  = max(tHalfW, filterW * 1.04);
        float tAtt   = clamp(tHalfW / max(effTW, 1e-4), 0.20, 1.0);
        float inBand = smoothstep(1.795, 1.808, r) * smoothDown(1.805 + tLen, 1.820 + tLen, r);
        float covTk  = smoothDown(0.0, effTW, d5) * inBand * tAtt;
        vec3 tkCol   = isMaj ? vec3(0.14, 0.20, 0.30) : vec3(0.28, 0.35, 0.45);
        platCol = mix(platCol, tkCol, covTk * (isMaj ? 0.90 : 0.66));
      }

      // Stationary Front-Left Showcase Azimuth Index Caret at SPOT_AZIMUTH (130 deg) with Royal Sapphire optical jewel bar!
      float dSpotAng = atan(sin(ang - SPOT_AZIMUTH), cos(ang - SPOT_AZIMUTH));
      float spotArc = abs(dSpotAng) * 1.94;
      if (spotArc < 0.24 && r > 1.84 && r < 2.04) {
        float dCaret = length(vec2(max(spotArc - 0.14, 0.0), max(abs(r - 1.94) - 0.024, 0.0))) - 0.005;
        float cCov = smoothDown(0.0, max(0.0045, filterW), dCaret);
        float innerBar = smoothDown(0.0, max(0.0045, filterW), length(vec2(max(spotArc - 0.085, 0.0), max(abs(r - 1.94) - 0.009, 0.0))) - 0.002);
        vec3 caretMetal = mix(vec3(0.12, 0.17, 0.25), vec3(0.42, 0.50, 0.60), 0.45 + 0.45 * ndlK);
        vec3 caretCol = mix(caretMetal, vec3(0.10, 0.26, 0.58), innerBar * 0.92);
        platCol = mix(platCol, caretCol, cCov * 0.96);
      }

      col = mix(col, platCol, outerCollarMask * 0.96);
    }
  }

  // 3) INNER STEPPED MACHINED BRUSHED-PLATINUM/TITANIUM HUB COLLAR INSIDE DONUT CAVITY (r = 0.44 .. 0.82)
  if (r < 0.85) {
    float innerCollarMask = smoothstep(0.44 - filterW, 0.44 + filterW, r) * smoothDown(0.82 - filterW, 0.82 + filterW, r);
    if (innerCollarMask > 0.002) {
      float isInnerShelf = smoothDown(0.515 - filterW, 0.525 + filterW, r);
      float bwi = max(0.013, filterW * 1.7);
      float boI = clamp(1.0 - abs(r - 0.812) / bwi, 0.0, 1.0);
      float bmI = clamp(1.0 - abs(r - 0.522) / bwi, 0.0, 1.0);
      float biI = clamp(1.0 - abs(r - 0.446) / bwi, 0.0, 1.0);
      float outerLip = boI * boI;
      float midStep  = bmI * bmI;
      float innerLip = biI * biI;

      float bSlope = outerLip * 0.55 - midStep * 0.48 - innerLip * 0.52;
      vec3 Ninn = normalize(vec3(rHat.x * bSlope, 1.0, rHat.y * bSlope));
      float brushFade = clamp(0.0075 / max(filterW, 0.004), 0.15, 1.0) * (1.0 - 0.72 * coc);
      float lBrush = (vnoise(vec2(ang * 24.0, r * 320.0)) - 0.5) * 0.11 * brushFade;
      float anCI = 0.5 + 0.5 * cos((ang - keyAz) * 2.0 + 0.4);
      float anisoI = anCI * anCI;
      float ndlI = clamp(dot(Ninn, Lkey) * 0.55 + 0.45, 0.0, 1.0);
      float ndhI = clamp(dot(Ninn, normalize(Lkey + vec3(0.0, 0.58, 0.81))), 0.0, 1.0);

      vec3 innCol = mix(vec3(0.24, 0.30, 0.38), vec3(0.66, 0.72, 0.79), clamp(0.28 + 0.38 * ndlI + 0.32 * anisoI + lBrush, 0.0, 1.0));
      innCol *= mix(1.0, 0.80, isInnerShelf);
      float rimC = outerLip + midStep + innerLip;
      float ni4 = ndhI * ndhI; ni4 *= ni4;
      float ni16 = ni4 * ni4; ni16 *= ni16;
      innCol = mix(innCol, vec3(0.96, 0.98, 1.00), clamp(ni16 * ni16 * ni16 * 0.74 * rimC + rimC * smoothstep(-0.25, 0.70, -lightSide) * 0.46, 0.0, 0.90));

      // 36 Precision fine radial calibration ticks on inner platinum collar (r = 0.55..0.75)
      float d36 = abs(fract(ang * (36.0 / TAU) + 0.5) - 0.5) * (TAU / 36.0) * r;
      float d12 = abs(fract(ang * (12.0 / TAU) + 0.5) - 0.5) * (TAU / 12.0) * r;
      bool isMajI = (d12 < 0.012);
      float tLenI = isMajI ? 0.140 : 0.082;
      float tWI   = isMajI ? 0.0056 : 0.0036;
      float effTI = max(tWI, filterW * 1.02);
      float inBI  = smoothstep(0.555, 0.568, r) * smoothDown(0.568 + tLenI, 0.582 + tLenI, r);
      float covTI = smoothDown(0.0, effTI, d36) * inBI * clamp(tWI / effTI, 0.22, 1.0);
      innCol = mix(innCol, vec3(0.16, 0.22, 0.32), covTI * (isMajI ? 0.86 : 0.60));

      col = mix(col, innCol, innerCollarMask * 0.96);
    }

    // Center recessed architectural alabaster datum hub (r < 0.44)
    if (r < 0.44) {
      float hw = max(0.0054, filterW * 1.05);
      float hAtt = clamp(0.0054 / hw, 0.22, 1.0);
      float covHubR = smoothDown(0.0, hw, abs(r - 0.24)) * hAtt * 0.72;
      float covDot  = smoothDown(0.0, max(0.022, filterW), r) * 0.82;
      float cMask   = smoothstep(0.065, 0.085, r) * smoothDown(0.185, 0.208, r);
      float covCr   = max(smoothDown(0.0, hw, abs(pWorldXZ.x)), smoothDown(0.0, hw, abs(pWorldXZ.y))) * cMask * hAtt * 0.54;
      col = mix(col, vec3(0.32, 0.40, 0.50), max(covHubR, max(covDot, covCr)) * 0.78);
    }
  }

  // 4) UNDER-GLASS FINE CONCENTRIC HAIRLINE GROOVES & 36 RADIAL TICKS (visible in crisp 3.0 deg radial air-gaps!)
  if (r > 0.84 && r < 1.70) {
    float gw = max(0.0052, filterW * 1.05);
    float gAtt = clamp(0.0052 / gw, 0.22, 1.0);
    float g1 = smoothDown(0.0, gw, abs(r - 0.98)) * gAtt;
    float g2 = smoothDown(0.0, gw, abs(r - 1.26)) * gAtt;
    float g3 = smoothDown(0.0, gw, abs(r - 1.54)) * gAtt;
    float dTk = abs(fract(ang * (36.0 / TAU) + 0.5) - 0.5) * (TAU / 36.0) * r;
    float tk  = smoothDown(0.0, max(0.0040, filterW), dTk) * gAtt * 0.62;
    col = mix(col, vec3(0.42, 0.50, 0.60), max(max(g1, g2), max(g3, tk)) * 0.58);
  }

  return col;
}

// Grounded Architectural Studio Tabletop + Strictly Directional Key-Light Cast Shadows & Nested Colored Floor Caustics!
vec3 shadeTabletop(
  vec3 ro, vec3 rd, float focusDist, float focalLen,
  vec3 Lkey, mat2 worldToLocalXZ,
  vec4 segH03, float segH4, vec4 segDr03, float segDr4, vec4 segSp03, float segSp4,
  vec3 cycloramaCol, out float tFloorOut
) {
  tFloorOut = 1e9;
  if (rd.y >= -0.004) return cycloramaCol;

  float tFloor = -ro.y / rd.y;
  if (tFloor <= 0.0 || tFloor > 42.0) return cycloramaCol;
  tFloorOut = tFloor;

  vec3 pW = ro + rd * tFloor;
  float radW = length(pW.xz);
  float distShadowBox = length(pW.xz - vec2(0.45, 0.32));
  float stageInfluence = smoothDown(2.48, 2.95, distShadowBox);
  if (stageInfluence < 0.001) return cycloramaCol;

  float pxFoot = clamp((2.0 * tFloor) / (focalLen * uRes.y * max(-rd.y, 0.14)), 0.0012, 0.08);
  float coc = smoothstep(0.55, 2.35, abs(tFloor - focusDist));
  float cocWorld = coc * 0.044;
  float filterW = sqrt(pxFoot * pxFoot * 1.08 + cocWorld * cocWorld);

  vec3 col = evalPlinthSurfaceMarkings(pW.xz, filterW, coc, Lkey, cycloramaCol);

  if (distShadowBox < 2.95) {
    vec2 pL = worldToLocalXZ * pW.xz;
    vec2 lDirW = Lkey.xz / Lkey.y;
    vec2 lDirL = worldToLocalXZ * lDirW;
    vec2 sDirL = normalize(-lDirL);

    float totalAO = 1.0;
    vec3 totalShadowFilter = vec3(1.0);
    vec3 caustAccumCol = vec3(0.0);
    float caustAccumW  = 0.0;
    vec3 gapTintAccum  = vec3(0.0);
    float gapTintW     = 0.0;

    float holeAO = smoothDown(0.38, 0.96, radW) * 0.15;
    totalAO *= (1.0 - holeAO);

    float cfT = max(radW - 1.92, 0.0) / 0.46;
    float sfT = max(radW - 1.96, 0.0) / 0.58;
    float causticRadialFeather = exp(-cfT * cfT);
    float shadowOuterFeather   = exp(-sfT * sfT);

    for (int k = 0; k < 5; k++) {
      vec2 umid, n0, n1; float h, dr;
      getWedgeGeom(k, segH03, segH4, segDr03, segDr4, umid, n0, n1, h, dr);
      float dFoot = sdWedge2DG(pL, umid, n0, n1, dr);
      if (dFoot > 0.92) continue;

      float sp = getSpot5(k, segSp03, segSp4);
      vec3 sigma, jewelGlow, caustCol, negRim;
      getSegmentOptics(k, sigma, jewelGlow, caustCol, negRim);

      float aoTight = exp(-max(dFoot, 0.0) / (0.020 + cocWorld * 0.38));
      float aoMid   = exp(-max(dFoot, 0.0) / 0.125);
      totalAO *= (1.0 - 0.56 * aoTight) * (1.0 - 0.15 * aoMid);
      if (aoTight > 0.05) {
        gapTintAccum += caustCol * aoTight;
        gapTintW     += aoTight;
      }

      float y1 = h * 0.26;
      float y2 = h * 0.80;

      float dS1 = sdWedge2DG(pL + lDirL * y1, umid, n0, n1, dr);
      float dS2 = sdWedge2DG(pL + lDirL * y2, umid, n0, n1, dr);

      float farFoot = max(dFoot, 0.0);
      float pen1 = 0.036 + 0.18 * y1 + 0.10 * farFoot + cocWorld * 0.62;
      float pen2 = 0.048 + 0.30 * y2 + 0.16 * farFoot + cocWorld * 0.94;

      float occ1 = smoothDown(-pen1 * 0.38, pen1, dS1);
      float occ2 = smoothDown(-pen2 * 0.38, pen2, dS2);
      float occSum = occ1 + occ2;
      if (occSum < 0.004) continue;

      float shadCov = clamp(occ1 * 0.62 + occ2 * 0.44, 0.0, 1.0) * (0.28 + 0.72 * shadowOuterFeather);

      vec3 shTint = mix(vec3(0.45, 0.52, 0.62), caustCol * 0.42 + vec3(0.24), 0.34);
      totalShadowFilter *= mix(vec3(1.0), shTint, shadCov * (0.66 + 0.10 * sp));

      if (dFoot > 0.024 && occSum > 0.28 && causticRadialFeather > 0.004) {
        vec2 relWedge = pL - umid * dr;
        float downLightProj = dot(normalize(relWedge + vec2(1e-5)), sDirL);
        if (downLightProj > 0.08) {
          float dirGate = smoothstep(0.08, 0.54, downLightProj) * smoothstep(0.024, 0.118, dFoot);
          float inShadowCore = smoothstep(0.20, 0.62, occ1 * 0.62 + occ2 * 0.68);
          float ccT = (dS1 + 0.075) / (0.120 + 0.07 * y1 + cocWorld * 0.80);
          float causticCusp = exp(-ccT * ccT);
          float caustW = dirGate * inShadowCore * causticRadialFeather * (0.36 + 0.64 * causticCusp) * (0.66 + 0.28 * sp);
          if (caustW > 0.002) {
            vec3 tintedFocus = mix(vec3(0.86, 0.91, 0.96), caustCol, 0.78) * (0.90 + 0.15 * causticCusp);
            caustAccumCol += tintedFocus * caustW;
            caustAccumW   += caustW;
          }
        }
      }
    }

    vec3 aoTint = (gapTintW > 0.05) ? mix(vec3(1.0), (gapTintAccum / gapTintW) * 0.52 + vec3(0.60), clamp(gapTintW * 0.46, 0.0, 0.46)) : vec3(1.0);
    vec3 shadowedTable = col * mix(totalAO * aoTint, vec3(totalAO), 0.38) * totalShadowFilter;
    if (caustAccumW > 0.002) {
      vec3 avgCaustic = caustAccumCol / caustAccumW;
      float caustMix = clamp(caustAccumW * 0.80, 0.0, 0.72);
      shadowedTable = mix(shadowedTable, avgCaustic * (0.85 + 0.15 * totalAO), caustMix);
    }

    // Fast analytic studio dome Fresnel sheen on matte architectural alabaster tabletop (zero env-exp/pow overhead!)
    float ndvF = clamp(-rd.y, 0.0, 1.0);
    float omF = 1.0 - ndvF;
    float fresF = 0.022 + 0.15 * (omF * omF * omF * omF);
    vec3 reflF = mix(vec3(0.78, 0.83, 0.89), vec3(0.94, 0.97, 0.99), smoothstep(0.08, 0.65, ndvF));
    shadowedTable = mix(shadowedTable, reflF, fresF * 0.22);

    col = mix(cycloramaCol, shadowedTable, stageInfluence);
  }

  return col;
}

// Tightly-Bounded Watertight 5-Wedge Donut Raymarch (pure registers, exact cylinder entry, 48-step cap!)
bool marchDonut(
  vec3 roL, vec3 rdL, vec4 segH03, float segH4, vec4 segDr03, float segDr4, float maxH,
  out float tHit, out int segId, out float minMissD
) {
  tHit = 1e9;
  segId = -1;
  minMissD = 1e9;

  float tMinY = -1e9, tMaxY = 1e9;
  if (abs(rdL.y) > 1e-5) {
    float ty0 = (-0.005 - roL.y) / rdL.y;
    float ty1 = (maxH + 0.015 - roL.y) / rdL.y;
    tMinY = min(ty0, ty1);
    tMaxY = max(ty0, ty1);
  } else if (roL.y < -0.005 || roL.y > maxH + 0.015) {
    return false;
  }

  const float R_BOUND = 1.76;
  float a = dot(rdL.xz, rdL.xz);
  float tMinC = -1e9, tMaxC = 1e9;
  if (a > 1e-6) {
    float b = dot(roL.xz, rdL.xz);
    float c = dot(roL.xz, roL.xz) - R_BOUND * R_BOUND;
    float disc = b * b - a * c;
    if (disc <= 0.0) return false;
    float sq = sqrt(disc);
    tMinC = (-b - sq) / a;
    tMaxC = (-b + sq) / a;
  } else if (dot(roL.xz, roL.xz) > R_BOUND * R_BOUND) {
    return false;
  }

  float tStart = max(0.05, max(tMinY, tMinC));
  float tEnd   = min(tMaxY, tMaxC);
  if (tStart >= tEnd) return false;

  float t = tStart;
  for (int i = 0; i < 46; i++) {
    vec3 p = roL + rdL * t;
    vec2 res = mapDonut(p, segH03, segH4, segDr03, segDr4, maxH);
    float d = res.x;
    minMissD = min(minMissD, d);
    if (d < 0.0017) {
      tHit = t;
      segId = int(res.y + 0.5);
      return true;
    }
    t += d * 0.96;
    if (t > tEnd) break;
  }
  return false;
}

// Genuine Translucent Acid-Etched Frosted Borosilicate Glass Shading (GGX Chamfers + Crisp Refracted Ticks + Dielectric TIR!)
vec3 shadeDonutWedge(
  vec3 roW, vec3 rdW, vec3 roL, vec3 rdL, float tHit, int segId,
  vec3 Lkey, mat2 localToWorldXZ,
  vec4 segH03, float segH4, vec4 segDr03, float segDr4, vec4 segSp03, float segSp4,
  float focusDist
) {
  vec2 umid, n0, n1; float h, dr;
  getWedgeGeom(segId, segH03, segH4, segDr03, segDr4, umid, n0, n1, h, dr);
  float sp = getSpot5(segId, segSp03, segSp4);

  vec3 pL = roL + rdL * tHit;
  vec3 nL = calcWedgeNormal(pL, segId, segH03, segH4, segDr03, segDr4);

  vec2 nWxz = localToWorldXZ * nL.xz;
  vec3 Ngeom = normalize(vec3(nWxz.x, nL.y, nWxz.y));
  vec3 V = -rdW;
  vec3 pW3 = roW + rdW * tHit;

  // Exact face distances & 45-degree optically polished chamfer detection
  vec2 pW2 = pL.xz - umid * dr;
  float rLocal = length(pW2);
  float dEdgeR = max(R_HALF - abs(rLocal - R_MID), 0.0);
  float dEdgeC = max(-(max(dot(pW2, n0), dot(pW2, n1)) + GAP_HALF), 0.0);

  float topBotChamfer = smoothstep(0.16, 0.46, abs(Ngeom.y)) * smoothDown(0.84, 0.97, abs(Ngeom.y));
  float vertChamfer   = smoothDown(0.0, CHAMFER_W * 1.15, max(dEdgeR, dEdgeC));
  float chamferMask   = clamp(max(topBotChamfer, vertChamfer), 0.0, 1.0);
  float topMask       = smoothstep(0.86, 0.97, Ngeom.y);
  float isCutWall     = smoothDown(0.0, 0.024, dEdgeC) * (1.0 - topMask);

  float cocWedge = smoothstep(0.70, 2.55, abs(tHit - focusDist));

  // Dual-finish optical micro-material:
  //   - Acid-etched micro-frosted top surface (tactile frosted silica grain)
  //   - Optically polished crystal-clear 45 deg chamfers & crisp radial cut walls!
  vec2 grainUv = (topMask > 0.5) ? pL.xz : vec2(atan(pW2.y, pW2.x) * R_MID, pL.y);
  float g1 = vnoise(grainUv * 78.0 + float(segId) * 11.3) - 0.5;
  float g2 = (cocWedge < 0.28) ? (vnoise(grainUv * 158.0 - float(segId) * 5.1) - 0.5) : 0.0;
  float faceFrostWeight = mix(0.46, 1.0, topMask) * (1.0 - isCutWall * 0.72);
  float frostAmt = faceFrostWeight * (1.0 - chamferMask * 0.97) * (1.0 - 0.50 * cocWedge);
  vec3 nPerturb = vec3(g1 * 0.024 + g2 * 0.012, g2 * 0.013, g1 * 0.022);
  vec3 N = normalize(Ngeom + nPerturb * frostAmt);

  vec3 sigma, jewelGlow, caustCol, negRim;
  getSegmentOptics(segId, sigma, jewelGlow, caustCol, negRim);

  // 1) Crisp Physical Snell Refraction & Beer-Lambert Borosilicate Optical Transmission (ZERO waxy acrylic cloudiness!)
  vec3 rdInL = refract(rdL, nL, 1.0 / 1.50);
  if (length(rdInL) < 0.01) rdInL = rdL;
  vec2 rdInWxz = localToWorldXZ * rdInL.xz;
  vec3 rdInW = normalize(vec3(rdInWxz.x, rdInL.y, rdInWxz.y));

  float chord = intersectWedgeChord(pL + rdInL * 0.002, rdInL, umid, n0, n1, h, dr);
  vec3 pExitL = pL + rdInL * chord;

  // Optical frosted blur: crisp softly-frosted ticks through top cap, thicker optical diffusion through curved side walls!
  float tToPlinth = clamp(pW3.y / max(-rdInW.y, 0.24), 0.0, 2.2);
  vec2 pPlinthRefr = pW3.xz + rdInW.xz * tToPlinth;
  vec2 pRefrLocalXZ = pL.xz + rdInL.xz * tToPlinth;
  float frostBlurR = mix(0.026 + 0.068 * chord, 0.021 + 0.040 * chord, topMask) * (1.0 - 0.54 * chamferMask);
  vec3 plinthRefrCol = evalFrostedPlinthRefraction(pPlinthRefr, pRefrLocalXZ, umid, n0, n1, dr, frostBlurR);

  vec3 envTrans = sampleStudioEnv(rdInW, Lkey, uPhase);
  float bottomBlend = smoothDown(0.0, 0.42, pExitL.y);
  float wallTransLum = mix(0.74, 1.10, smoothDown(0.0, 0.90, chord));
  vec3 transmittedBg = mix(mix(envTrans, plinthRefrCol, 0.62) * wallTransLum, plinthRefrCol, max(topMask * 0.93, bottomBlend * 0.80));

  // 2) Executive Borosilicate Beer-Lambert Volumetric Absorption (crystal-clear refracted floor + deep jewel thickness!)
  float yNorm = clamp(pL.y / max(h, 0.05), 0.0, 1.0);
  float edgeThin = smoothDown(0.0, 0.14, min(dEdgeR, dEdgeC));
  float topChord = mix(0.51 + 0.22 * (h / 0.74), 0.23, edgeThin);
  float smoothSideChord = mix(0.32, 0.92, smoothstep(0.10, 1.18, chord)) * (0.82 + 0.36 * (1.0 - yNorm));
  float effChord = mix(smoothSideChord, topChord, topMask);
  effChord *= (1.0 - 0.40 * chamferMask);

  vec3 transmittance = evalBeerLambert(effChord, sigma);

  float keyWrap  = clamp(dot(N, Lkey) * 0.55 + 0.45, 0.0, 1.0);
  float fillWrap = clamp(dot(N, L_FILL) * 0.54 + 0.46, 0.0, 1.0);
  float rimBack  = clamp(dot(N, L_RIM) * 0.52 + 0.48, 0.0, 1.0);
  float planeLight = 0.68 + 0.34 * keyWrap + 0.22 * fillWrap + 0.14 * rimBack + 0.12 * topMask;
  planeLight *= (0.95 + 0.18 * sp);

  vec3 bodyCol = transmittedBg * transmittance * planeLight;

  // Minimal whisper of acid-etched silica internal scatter (<= 4.5% -> ZERO waxy/milky acrylic veiling!)
  float topShaft = exp(-max(h - pL.y, 0.0) * 1.55);
  float frostScatter = mix(mix(0.032, 0.048, topMask), 0.008, chamferMask);
  vec3 scatterCol = jewelGlow * (0.72 + 0.46 * topShaft) * planeLight;
  bodyCol = mix(bodyCol, scatterCol, frostScatter);

  // Crisp dielectric internal-wall Fresnel / TIR rim highlights & optical light-piping along radial/curved walls!
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float omV = 1.0 - ndv;
  float omV2 = omV * omV;
  float omV4 = omV2 * omV2;
  float tirWallRim   = omV2 * omV * sqrt(omV) * (1.0 - topMask);
  float footMeniscus = smoothDown(0.0, 0.038, pL.y) * (1.0 - topMask);
  float cutWallPipe  = smoothDown(0.0, 0.042, dEdgeC) * (1.0 - topMask) * (0.60 + 0.40 * fillWrap);
  float innerWallRim = smoothDown(0.0, 0.040, dEdgeR) * (1.0 - topMask);
  float topRimPipe   = smoothDown(0.0, 0.028, h - pL.y) * (1.0 - topMask);
  vec3 tirCol = mix(caustCol, vec3(0.95, 0.98, 1.00), 0.46);
  bodyCol += tirCol * (footMeniscus * 0.28 + cutWallPipe * 0.34 + topRimPipe * 0.14 + tirWallRim * (0.24 + 0.26 * innerWallRim));
  bodyCol = mix(bodyCol, mix(bodyCol, jewelGlow * (0.82 + 0.45 * fillWrap), 0.42), isCutWall * 0.45);

  // 3) Clean Bright-Field Negative-Fill Optical Depth Rim (suppressed on chamfers & cut walls -> ZERO dark-grey edge fringes!)
  float negRimBand = smoothstep(0.64, 0.95, omV) * (1.0 - chamferMask * 0.92) * (1.0 - isCutWall * 0.92);
  bodyCol = mix(bodyCol, negRim, negRimBand * 0.38);

  // 4) Physical Schlick Fresnel + Dual-Finish GGX Microfacet Specular Separation (Satin Frosted Top vs Crystal 45 deg Chamfers!)
  float fresnel = 0.044 + 0.956 * (omV4 * sqrt(omV));
  vec3 R = reflect(rdW, N);
  vec3 envRefl = sampleStudioEnv(R, Lkey, uPhase);

  float downwardRefl = smoothDown(-0.05, 0.32, R.y);
  float vertTintAmt = clamp((1.0 - topMask) * max(0.56 + 0.34 * isCutWall, downwardRefl * 0.92), 0.0, 0.92);
  vec3 jewelEnvTint = mix(vec3(1.0), caustCol * 1.18 + jewelGlow * 0.62, vertTintAmt);
  vec3 tintedEnvRefl = envRefl * jewelEnvTint;

  // Synchronized architectural softbox sheen gliding smoothly across satin-frosted top caps
  float glideCoord = (pW3.x * 0.56 + pW3.z * 0.50) + 1.05 * sin(uPhase);
  float srT = glideCoord * 2.40;
  float seT = (glideCoord - 0.24) * 5.8;
  float softboxRibbon = exp(-srT * srT) * (0.18 + 0.82 * topMask);
  float softboxEdge   = exp(-seT * seT) * topMask * 0.54;

  // Physical GGX roughness separation: satin acid-etched top (alpha=0.24) -> polished cut-wall (0.09) -> razor 45 deg crystal chamfer (0.048)!
  float dofRoughAdd = 0.09 * cocWedge;
  float alphaBase = mix(mix(0.14, 0.24, topMask), 0.085, isCutWall);
  float alphaGGX  = clamp(mix(alphaBase, 0.048, chamferMask) + dofRoughAdd, 0.045, 0.36);

  float ndhKey  = max(dot(N, normalize(Lkey + V)), 0.0);
  float ndhFill = max(dot(N, normalize(L_FILL + V)), 0.0);
  float ndhRim  = max(dot(N, normalize(L_RIM + V)), 0.0);

  float ggxKey  = clamp(ggxD(ndhKey,  alphaGGX) * 0.022, 0.0, 2.2);
  float ggxFill = clamp(ggxD(ndhFill, alphaGGX) * 0.020, 0.0, 1.9);
  float ggxRim  = clamp(ggxD(ndhRim,  alphaGGX * 1.15) * 0.016, 0.0, 1.1);

  float reflCap = mix(0.80, 0.40, downwardRefl * (1.0 - topMask));
  float reflWeight = clamp(fresnel * mix(0.28, 0.88, chamferMask) + chamferMask * 0.09 * (1.0 - ndv) * (1.0 - 0.65 * downwardRefl), 0.028, reflCap);
  vec3 col = mix(bodyCol, tintedEnvRefl, reflWeight);

  col += mix(caustCol, vec3(0.98, 0.99, 1.00), 0.78) * (softboxRibbon * 0.095 + softboxEdge * 0.080);

  // Razor-sharp optical crystal GGX catchlights strictly on aligned 45 deg chamfers & crisp cut edges!
  col += vec3(1.38, 1.42, 1.46) * ggxKey  * mix(0.26, 1.35, chamferMask);
  col += vec3(1.24, 1.30, 1.36) * ggxFill * mix(0.20, 1.15, chamferMask);
  col += vec3(0.96, 1.04, 1.12) * ggxRim  * mix(0.14, 0.72, chamferMask);

  float ca1 = clamp(dot(Ngeom, normalize(vec3(Lkey.x * 0.6 + L_FILL.x * 0.4, 0.76, 0.56))), 0.0, 1.0);
  float ca2 = ca1 * ca1;
  float chamferAlign = ca2 * ca2 * ca2;
  col += mix(caustCol, vec3(1.12, 1.16, 1.20), 0.84) * chamferMask * chamferAlign * (0.18 + 0.14 * sp);

  // Crisp grounded 2mm base contact shadow & subtle inner-cavity optical depth
  float baseContact = smoothDown(0.0, 0.022, pL.y);
  float holeShade = smoothDown(R_IN + 0.02, R_IN + 0.16, rLocal) * (1.0 - topMask) * (1.0 - yNorm) * 0.20;
  col *= (1.0 - 0.30 * baseContact) * (1.0 - holeShade);

  return col;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = px / uRes;

  vec3 cycloramaCol = sampleCyclorama(uv, px);
  vec3 col = cycloramaCol;

  // =========================================================================
  // UNIFORM-SAFE SCREEN-SPACE BOUNDING SKIP (>61% of 4K pixels in left editorial
  // copy-space & studio margins skip ALL 3D math, segment dynamics & raymarching!)
  // =========================================================================
  if (uv.x > 0.370 && uv.x < 0.955 && uv.y > 0.070 && uv.y < 0.735) {
    vec2 ndc = (uv - 0.5) * 2.0;
    float aspect = uRes.x / uRes.y;

    // Slightly deeper 31.5 deg architectural oblique 3/4 view anchored cleanly at x ~ 0.648
    const float CAM_D   = 7.45;
    const float CAM_SIN = 0.52249856; // sin(31.5 deg)
    const float CAM_COS = 0.85264016; // cos(31.5 deg)
    vec3 ro     = vec3(-1.14, 0.24 + CAM_D * CAM_SIN, CAM_D * CAM_COS);
    vec3 target = vec3(-1.14, 0.24, 0.0);

    vec3 camFwd   = normalize(target - ro);
    vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
    vec3 camUp    = cross(camRight, camFwd);
    vec3 rd = normalize(camFwd * FOCAL + camRight * (ndc.x * aspect) + camUp * ndc.y);

    float focusDist = length(vec3(-0.72, 0.42, 1.02) - ro);

    // Opposite-direction smooth 1x continuous carousel rotation (+uPhase, exact SSIM == 1.0!)
    float rotAng = PHASE_OFFSET + uPhase;
    float cr = cos(rotAng), sr = sin(rotAng);
    mat2 localToWorldXZ = mat2(cr, sr, -sr, cr);
    mat2 worldToLocalXZ = mat2(cr, -sr, sr, cr);

    // Synchronized subtle softbox key-azimuth sweep (+-11 deg on 1x integer uPhase harmonic!)
    float keySweep = 0.19 * sin(uPhase);
    float kc = cos(keySweep), ks = sin(keySweep);
    vec3 Lkey = normalize(vec3(
      L_KEY_BASE.x * kc - L_KEY_BASE.z * ks,
      L_KEY_BASE.y,
      L_KEY_BASE.x * ks + L_KEY_BASE.z * kc
    ));

    vec4 segH03, segDr03, segSp03;
    float segH4, segDr4, segSp4;
    computeSegmentDynamics(worldToLocalXZ, segH03, segH4, segDr03, segDr4, segSp03, segSp4);
    float maxH = max(max(segH03.x, segH03.y), max(max(segH03.z, segH03.w), segH4));

    vec2 roLxz = worldToLocalXZ * ro.xz;
    vec2 rdLxz = worldToLocalXZ * rd.xz;
    vec3 roL = vec3(roLxz.x, ro.y, roLxz.y);
    vec3 rdL = vec3(rdLxz.x, rd.y, rdLxz.y);

    float tHit0, minMiss0;
    int segId0;
    bool hit0 = marchDonut(roL, rdL, segH03, segH4, segDr03, segDr4, maxH, tHit0, segId0, minMiss0);

    float cocRear0 = hit0 ? smoothstep(0.65, 2.35, tHit0 - focusDist) : 0.0;

    // Trigger selective 4-tap RGSS coverage AA strictly on silhouette/gap edges or far-rear optical DOF rim
    bool needSS = false;
    if (!hit0 && minMiss0 < 0.0075) {
      needSS = true;
    } else if (hit0) {
      vec3 pL0 = roL + rdL * tHit0;
      vec2 umid0, n0_0, n1_0; float h0, dr0;
      getWedgeGeom(segId0, segH03, segH4, segDr03, segDr4, umid0, n0_0, n1_0, h0, dr0);
      vec2 pW0 = pL0.xz - umid0 * dr0;
      float eR = max(R_HALF - abs(length(pW0) - R_MID), 0.0);
      float eC = max(-(max(dot(pW0, n0_0), dot(pW0, n1_0)) + GAP_HALF), 0.0);
      float eY = max(min(pL0.y, h0 - pL0.y), 0.0);
      float edgeProx = max(min(eR, eC), min(max(eR, eC), eY));
      if (edgeProx < 0.0048 || (cocRear0 > 0.28 && edgeProx < 0.026)) needSS = true;
    }

    vec3 bgCol = cycloramaCol * 0.92;
    if (!hit0 || needSS) {
      float tFloor;
      bgCol = shadeTabletop(
        ro, rd, focusDist, FOCAL, Lkey, worldToLocalXZ,
        segH03, segH4, segDr03, segDr4, segSp03, segSp4, cycloramaCol, tFloor
      );
    }

    // SINGLE-DISPATCH shadeDonutWedge (called AT MOST ONCE per pixel -> ZERO LLVM inline spill on CPU SwiftShader!)
    float covWedge = hit0 ? 1.0 : 0.0;
    float accW     = 1.0;
    bool  hasHit   = hit0;
    float tWin     = tHit0;
    int   idWin    = segId0;
    vec3  rdWin    = rd;
    vec3  rdLWin   = rdL;

    if (needSS) {
      float tapScale = (1.0 + cocRear0 * 4.2 * (uRes.y / 2160.0));
      for (int s = 1; s < 4; s++) {
        vec2 subNdc = ndc + (RGSS4[s] * (2.0 * tapScale)) / uRes;
        vec3 subRd = normalize(camFwd * FOCAL + camRight * (subNdc.x * aspect) + camUp * subNdc.y);
        vec2 subRdLxz = worldToLocalXZ * subRd.xz;
        vec3 subRdL = vec3(subRdLxz.x, subRd.y, subRdLxz.y);

        float tSub, minSub;
        int idSub;
        bool hitSub = marchDonut(roL, subRdL, segH03, segH4, segDr03, segDr4, maxH, tSub, idSub, minSub);

        if (cocRear0 > 0.16 && hitSub && tSub < focusDist + 0.35) {
          continue;
        }

        if (hitSub) {
          covWedge += 1.0;
          if (!hasHit) {
            hasHit = true;
            tWin   = tSub;
            idWin  = idSub;
            rdWin  = subRd;
            rdLWin = subRdL;
          }
        }
        accW += 1.0;
      }
    }

    col = bgCol;
    if (hasHit) {
      vec3 wedgeCol = shadeDonutWedge(
        ro, rdWin, roL, rdLWin, tWin, idWin,
        Lkey, localToWorldXZ, segH03, segH4, segDr03, segDr4, segSp03, segSp4, focusDist
      );
      col = mix(bgCol, wedgeCol, covWedge / accW);
    }
  }

  fragColor = vec4(daylightFilmicShoulder(col, px), 1.0);
}
`);
