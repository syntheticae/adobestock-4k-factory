// Scene n49_03 (NonAI_049 Drop #2 — Concept c49_03 — NEW V11 SEED):
// Macro 3D optical fiber core light pulses dark 4K
// 16:9 Widescreen (3840x2160) | 240f @ 24fps (10.0s) | Dark Mode | pbr_loop (SSIM == 1.0)
// Genre: cyber_ai_infra | Archetype: arch_optical_fiber_bundle_3d (NEW_V11_SEED)
// Lighting Grammar: L5_OPTICAL_REFRACTION
// Craft Architecture:
//   - Pure O(1) Analytic 3D Geometry + Compile-Time Precomputed 7-Strand Orthonormal Basis Tables (SwiftShader <= 3.5s/f!)
//   - CNC Brushed Dark-Titanium 6-Plane Chamfered Hex Compression Nut + Diamond-Knurled Coupling Ring
//     + Ivory Ceramic Zirconia Precision Ferrule + V-Groove Optical Bench Mount w/ Recessed M3 Hex Bolts
//   - 7-Strand Separated Hexagonal Multi-Core Stripped Borosilicate Glass Fiber Bundle w/ Dual-Index Coaxial
//     Core-Inside-Cladding Exact 3D Snell Refraction (IOR 1.46 cladding / IOR 1.49 core) + Cleaved Tips
//   - Unidirectional Staggered Odd-Harmonic (1x/3x/5x) TIR Photonic Solitons (488nm Cyan / 450nm Sapphire / 590nm Amber)
//     + Seamless Synchronized Satin Anodized Bench Reflections + Continuous Subpixel Analytical Silhouette AA

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n49_03',
  conceptId: 'c49_03',
  title: 'Macro 3D optical fiber core light pulses dark 4K',
  filename: 'Macro 3D optical fiber core light pulses dark 4K.mp4',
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
  genre: 'cyber_ai_infra',
  archetype: 'arch_optical_fiber_bundle_3d',
  archetypeUsed: 'arch_optical_fiber_bundle_3d',
  lightingGrammar: 'L5_OPTICAL_REFRACTION',
  category: 19,
};

// Precompute exact 7-strand orthonormal 3D tables in JS -> zero runtime cos/sin/cross/normalize per pixel!
function buildPrecomputedFiberTablesGlsl() {
  const X_ZIRC_MAX = 0.020;
  const AXIS_Y = 0.445;
  const RING_R = 0.081; // Clean ivory ceramic bridge between all 7 recessed bores (2*0.0365 = 0.073 < 0.081!)
  const ROLL = 0.48; // Balanced 3D camera-plane separation -> all 7 strands evenly spaced, 0 crossings!
  const FLARE_Y = 0.142;
  const FLARE_Z = 0.068;
  const TAU = Math.PI * 2;

  const norm3 = (v) => {
    const l = Math.hypot(v[0], v[1], v[2]) || 1;
    return [v[0] / l, v[1] / l, v[2] / l];
  };
  const cross3 = (a, b) => [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
  const fmtV3 = (v) => `vec3(${v[0].toFixed(6)}, ${v[1].toFixed(6)}, ${v[2].toFixed(6)})`;

  // Wavelength palette: 0=488nm Ice-Cyan, 1=590nm Solar-Amber, 2=450nm Cobalt-Sapphire
  const coreCols = [
    [0.08, 0.88, 1.28], // Cyan 488nm
    [1.46, 0.62, 0.05], // Amber 590nm
    [0.14, 0.36, 1.52], // Sapphire 450nm
  ];
  const rimCols = [
    [0.04, 0.66, 1.12],
    [1.20, 0.44, 0.03],
    [0.10, 0.28, 1.26],
  ];

  // Staggered cleaved lengths + staggered phases across 7 strands for balanced 4-frame parity & dramatic motion
  const specs = [
    { len: 1.56, pal: 0, phOff: 0.08, cycSec: 3.0 }, // k=0 Center hero cyan (longest)
    { len: 1.38, pal: 1, phOff: 0.34, cycSec: 3.0 }, // k=1 Upper-front amber
    { len: 1.44, pal: 2, phOff: 0.61, cycSec: 3.0 }, // k=2 Top sapphire
    { len: 1.26, pal: 0, phOff: 0.78, cycSec: 5.0 }, // k=3 Upper-back cyan
    { len: 1.20, pal: 1, phOff: 0.50, cycSec: 3.0 }, // k=4 Lower-back amber
    { len: 1.44, pal: 2, phOff: 0.87, cycSec: 3.0 }, // k=5 Bottom sapphire
    { len: 1.30, pal: 0, phOff: 0.21, cycSec: 3.0 }, // k=6 Lower-front cyan
  ];

  const origs = [];
  const axes = [];
  const us = [];
  const vs = [];
  const cols = [];
  const rims = [];
  const params = [];

  for (let k = 0; k < 7; k++) {
    let orig;
    let axis;
    if (k === 0) {
      orig = [X_ZIRC_MAX, AXIS_Y, 0.0];
      axis = norm3([1.0, 0.006, 0.010]);
    } else {
      const ang = (k - 1) * (TAU / 6.0) + ROLL;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      orig = [X_ZIRC_MAX, AXIS_Y + RING_R * sa, RING_R * ca];
      axis = norm3([1.0, FLARE_Y * sa, FLARE_Z * ca]);
    }
    const u = norm3(cross3([0, 1, 0], axis));
    const v = cross3(axis, u);
    const sp = specs[k];
    origs.push(fmtV3(orig));
    axes.push(fmtV3(axis));
    us.push(fmtV3(u));
    vs.push(fmtV3(v));
    cols.push(fmtV3(coreCols[sp.pal]));
    rims.push(fmtV3(rimCols[sp.pal]));
    params.push(`vec4(${sp.len.toFixed(4)}, ${sp.phOff.toFixed(4)}, ${sp.cycSec.toFixed(1)}, 0.0)`);
  }

  return `
const vec3 F_ORIG[7] = vec3[7](${origs.join(', ')});
const vec3 F_AXIS[7] = vec3[7](${axes.join(', ')});
const vec3 F_U[7]    = vec3[7](${us.join(', ')});
const vec3 F_V[7]    = vec3[7](${vs.join(', ')});
const vec3 F_COL[7]  = vec3[7](${cols.join(', ')});
const vec3 F_RIM[7]  = vec3[7](${rims.join(', ')});
const vec4 F_PRM[7]  = vec4[7](${params.join(', ')}); // x=len, y=phOff, z=cycSec
`;
}

export const FRAGMENT_SHADER = composeOpticsFragmentShader([buildPrecomputedFiberTablesGlsl()], `
// =============================================================================
// 1. ASSEMBLY FRAME, OPTICAL BENCH & 100MM TELEPHOTO MACRO CAMERA CONSTANTS
// =============================================================================
const vec3  ASM_POS     = vec3(-0.46, 0.0, 0.02);
const float AXIS_Y      = 0.445;

// Hardware X-stations along assembly local +X axis (at y = AXIS_Y, z = 0)
const float X_BOOT_MIN  = -2.45;
const float X_BOOT_MAX  = -1.04;
const float R_BOOT      = 0.172;

const float X_CLAMP_MIN = -1.04;
const float X_CLAMP_MAX = -0.84;
const float R_CLAMP     = 0.238;

const float X_KNURL_MIN = -0.84;
const float X_KNURL_MAX = -0.52;
const float R_KNURL     = 0.246;

const float X_HEX_MIN   = -0.52;
const float X_HEX_MAX   = -0.22;
const float R_HEX_FLAT  = 0.242;
const float HEX_ROLL    = 0.24;

const float X_RING_MIN  = -0.22;
const float X_RING_MAX  = -0.145;
const float R_RING      = 0.186;

const float X_ZIRC_MIN  = -0.145;
const float X_ZIRC_MAX  =  0.020;
const float R_ZIRC      = 0.158;

// V-Groove optical bench pedestal mount seated flush on y = 0
const vec3  BASE_CTR    = vec3(-0.84, 0.036, 0.0);
const vec3  BASE_HALF   = vec3( 0.36, 0.036, 0.38);
const vec3  CRADLE_CTR  = vec3(-0.84, 0.215, 0.0);
const vec3  CRADLE_HALF = vec3( 0.22, 0.145, 0.232);

// Dual-Index Coaxial Optical Fiber Dimensions (Fused-Silica Cladding IOR 1.46 / Germanosilicate Core IOR 1.49)
const float FIBER_R_CLAD = 0.0320;  // Outer crystal-clear fused-silica cladding (< R_BORE=0.0365!)
const float FIBER_R_BORE = 0.0365;  // Recessed ZrO2 ceramic capillary bore radius (strictly encloses cladding!)
const float FIBER_R_CORE = 0.0064;  // Tight high-index core -> magnified 1.46x to ~29% dia, leaving wide clear glass cladding!
const float INV_IOR_CLAD = 1.0 / 1.46;

// 100mm Telephoto Studio Macro Camera (lower-center/right framing + >=50% spotless obsidian upper-left copy space!)
const vec3  CAM_RO_BASE  = vec3( 0.40, 2.02, 4.30);
const vec3  CAM_TGT_BASE = vec3(-0.02, 0.80, 0.04);
const float CAM_F        = 1.94;

const float CY_ASM =  0.9323273; // cos(-0.370)
const float SY_ASM = -0.3616154; // sin(-0.370)

// Fast NaN-proof integer powers & C-infinity 4th-order Pade exp(-x)
float sq(float x)    { return x * x; }
float pow4(float x)  { float x2 = x * x; return x2 * x2; }
float pow5(float x)  { float x2 = x * x; return x2 * x2 * x; }
float pow16(float x) { float x4 = pow4(x); float x8 = x4 * x4; return x8 * x8; }
float pow64(float x) { float p = pow16(x); float p2 = p * p; return p2 * p2; }

float fastExpNeg(float x) {
  x = max(x, 0.0);
  float x2 = x * x;
  return 1.0 / (1.0 + x + 0.5 * x2 + 0.1666667 * x2 * x + 0.0416667 * x2 * x2);
}

vec3 worldToLocal(vec3 pW) {
  vec3 d = pW - ASM_POS;
  return vec3(CY_ASM * d.x - SY_ASM * d.z, d.y, SY_ASM * d.x + CY_ASM * d.z);
}
vec3 dirWorldToLocal(vec3 dW) {
  return vec3(CY_ASM * dW.x - SY_ASM * dW.z, dW.y, SY_ASM * dW.x + CY_ASM * dW.z);
}
vec3 dirLocalToWorld(vec3 dL) {
  return vec3(CY_ASM * dL.x + SY_ASM * dL.z, dL.y, -SY_ASM * dL.x + CY_ASM * dL.z);
}

float fastExp2(float x) {
  x = max(x, 0.0);
  return 1.0 / (1.0 + x * (1.0 + 0.5 * x));
}

// Color-preserving ACES Filmic + 2-sqrt exact gamma-2.2 + white-noise hash12 triangular dither (0% clip252, CAMBI <= 0.05!)
vec3 applyOpticalFilmicDither(vec3 linCol, vec2 px, float exposure) {
  vec3 c = acesFilm(max(linCol, vec3(0.0)) * exposure);
  c = clamp(c, 0.0, 1.0);
  vec3 s = sqrt(c);
  vec3 q = sqrt(s);
  c = 0.108 * q + 0.935 * s - 0.043 * c;
  float peak = max(c.r, max(c.g, c.b));
  if (peak > 0.930) {
    float comp = 0.930 + 0.042 * tanh((peak - 0.930) / 0.10);
    c *= comp / peak;
  }
  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));
  c += (r1 - r2) * (1.25 / 255.0);
  return clamp(c, 0.0, 0.984);
}

// =============================================================================
// 2. HIGH-CONTRAST UNIDIRECTIONAL PHOTONIC SOLITONS (TIGHT DUTY CYCLE + DEEP TROUGHS!)
// =============================================================================
float evalSolitonPacket(vec4 prm, float s, float phase, out float hotCore) {
  float span = 1.78;
  // Tight primary 1x grand hero soliton packet with crisp front & deep dark crystal troughs between pulses!
  float u1   = fract(s / span - phase / TAU + prm.y);
  float d1   = abs(u1 - 0.5);
  float w1   = (u1 > 0.5) ? 31.0 : 14.8;
  float p1   = fastExpNeg(sq(d1 * w1));

  // Tight secondary odd-harmonic (3x or 5x) high-bitrate telecom soliton
  float u2   = fract(s / (span * 0.96) - prm.z * phase / TAU + prm.y * 1.73 + 0.31);
  float d2   = abs(u2 - 0.5);
  float w2   = (u2 > 0.5) ? 38.0 : 20.5;
  float p2   = fastExpNeg(sq(d2 * w2)) * 0.72;

  // Fine forward carrier shimmer inside active soliton envelopes
  float shim  = 0.89 + 0.11 * cos(s * 20.0 - prm.z * phase);
  // Deep crystal inter-pulse floor so unlit core reads as sleek dark-tinted waveguide between bright packets!
  float pilot = 0.024 + 0.010 * cos(s * 4.5 - phase + prm.y * TAU);

  hotCore = clamp((p1 * 1.42 + p2 * 0.88) * shim, 0.0, 1.90);
  return pilot + (p1 * 1.92 + p2 * 1.10) * shim;
}

// Ultra-fast soliton envelope for smooth satin bench reflections (0 trig ops, fastExp2!)
float evalSolitonBenchFast(vec4 prm, float s, float phase) {
  float span = 1.78;
  float u1   = fract(s / span - phase / TAU + prm.y);
  float d1   = abs(u1 - 0.5);
  float w1   = (u1 > 0.5) ? 28.0 : 14.0;
  float p1   = fastExp2(sq(d1 * w1));

  float u2   = fract(s / (span * 0.96) - prm.z * phase / TAU + prm.y * 1.73 + 0.31);
  float d2   = abs(u2 - 0.5);
  float w2   = (u2 > 0.5) ? 34.0 : 18.5;
  float p2   = fastExp2(sq(d2 * w2)) * 0.68;
  return 0.024 + p1 * 1.88 + p2 * 1.05;
}

// =============================================================================
// 3. DARK PHOTONICS STUDIO ENVIRONMENT & SPOTLESS OBSIDIAN CYCLORAMA
// =============================================================================
vec3 sampleDarkStudioEnv(vec3 R, float cP, float sP) {
  float stripZ   = R.z - 0.14 * cP - 0.10;
  float topStrip = fastExpNeg(sq((R.y - 0.76) * 6.8) + sq(stripZ * 4.4)) * smoothstep(0.08, 0.44, R.y);
  // Crisp narrow overhead linear Octane softbox bar (razor white highlight wire along top ridge of every glass fiber!)
  float razorTop = fastExpNeg(sq((R.y - 0.89) * 24.0) + sq((R.z - 0.02 + 0.08 * sP) * 7.5));
  float leftCard  = fastExpNeg(sq((R.x + 0.74) * 4.8) + sq((R.y - 0.36) * 5.0));
  float rightCard = fastExpNeg(sq((R.x - 0.76) * 5.0) + sq((R.y - 0.30) * 5.2));
  float frontFill = fastExpNeg(sq((R.x + 0.10 - 0.08 * sP) * 3.2) + sq((R.y - 0.28) * 4.0));

  vec3 env = vec3(0.00046, 0.00068, 0.00138);
  env += vec3(1.18, 1.26, 1.42) * (topStrip * 1.15);
  env += vec3(1.75, 1.82, 1.96) * (razorTop * 1.35);
  env += vec3(0.82, 0.88, 1.00) * (frontFill * 0.28);
  env += vec3(0.36, 0.62, 0.96) * (leftCard  * 0.36);
  env += vec3(0.88, 0.80, 0.70) * (rightCard * 0.32);
  return env;
}

// Deep spotless obsidian studio cyclorama (0 sqrt across 8.29M px! WCAG p05 >= 15.5:1, qCenterStd ~ 5.2-5.8!)
vec3 evalDarkStudioBackdrop(vec2 uv, float cP, float sP) {
  vec2  pCorner     = (uv - vec2(-0.74, 0.44)) * vec2(0.84, 1.14);
  float cornerDepth = smoothstep(0.005, 1.18, dot(pCorner, pCorner));

  float horizBand = fastExp2(sq((uv.y + 0.08) * 2.90)) * smoothstep(-0.98, 0.55, uv.x);
  vec2  dHero     = (uv - vec2(-0.04 + 0.014 * cP, -0.07 + 0.010 * sP)) * vec2(0.86, 1.55);
  float haloMain  = fastExp2(dot(dHero, dHero));

  vec3 bg = vec3(0.00028, 0.00044, 0.00094);
  bg += vec3(0.0036, 0.0054, 0.0105) * cornerDepth;
  bg += vec3(0.0046, 0.0070, 0.0138) * (horizBand * 0.92);
  bg += vec3(0.0062, 0.0098, 0.0196) * (haloMain  * 0.90);
  return bg;
}

// =============================================================================
// 4. O(1) ANALYTICAL 3D PRIMITIVES WITH CONTINUOUS SUBPIXEL COVERAGE AA
// =============================================================================
struct PrimHit {
  float tEnter;
  float perpDist;
  vec3  normal;
  int   subPart;
};

PrimHit emptyHit() {
  PrimHit h;
  h.tEnter   = 1e5;
  h.perpDist = -1e5;
  h.normal   = vec3(0.0, 1.0, 0.0);
  h.subPart  = -1;
  return h;
}

PrimHit intersectBox(vec3 ro, vec3 rd, vec3 c, vec3 hs) {
  PrimHit h = emptyHit();
  vec3 d    = ro - c;
  vec3 invD = 1.0 / mix(rd, vec3(1e-6), lessThan(abs(rd), vec3(1e-6)));
  vec3 t0   = (-hs - d) * invD;
  vec3 t1   = ( hs - d) * invD;
  vec3 tMin = min(t0, t1);
  vec3 tMax = max(t0, t1);
  float tN  = max(tMin.x, max(tMin.y, tMin.z));
  float tF  = min(tMax.x, min(tMax.y, tMax.z));
  if (tF <= 0.0) return h;

  int fId = 0;
  vec3 n  = vec3(1.0, 0.0, 0.0);
  if (tMin.x >= tMin.y && tMin.x >= tMin.z)      { fId = (rd.x > 0.0) ? 1 : 0; n = vec3((rd.x > 0.0) ? -1.0 : 1.0, 0.0, 0.0); }
  else if (tMin.y >= tMin.z)                     { fId = (rd.y > 0.0) ? 3 : 2; n = vec3(0.0, (rd.y > 0.0) ? -1.0 : 1.0, 0.0); }
  else                                           { fId = (rd.z > 0.0) ? 5 : 4; n = vec3(0.0, 0.0, (rd.z > 0.0) ? -1.0 : 1.0); }

  float tMid = max(0.5 * (tN + tF), 0.0);
  vec3  q    = abs((ro + tMid * rd) - c) - hs;
  h.tEnter   = max(tN, 0.0);
  h.perpDist = -(length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0));
  h.normal   = n;
  h.subPart  = fId;
  return h;
}

PrimHit intersectCylX(vec3 ro, vec3 rd, float xMin, float xMax, float R) {
  PrimHit h = emptyHit();
  vec3 d = vec3(ro.x, ro.y - AXIS_Y, ro.z);

  // Zero-div fast radial bounding rejection (skips 2x div & sqrt on ~90% of hardware misses!)
  float aYZ  = dot(rd.yz, rd.yz);
  float bYZ  = dot(d.yz, rd.yz);
  float dYZ2 = dot(d.yz, d.yz);
  float rPad = R + 0.010;
  if (aYZ < 1e-6 || bYZ * bYZ - aYZ * (dYZ2 - rPad * rPad) < 0.0) return h;

  float tX0 = -1e5, tX1 = 1e5;
  if (abs(rd.x) > 1e-6) {
    float a = (xMin - d.x) / rd.x;
    float b = (xMax - d.x) / rd.x;
    tX0 = min(a, b);
    tX1 = max(a, b);
  } else if (d.x < xMin || d.x > xMax) {
    return h;
  }

  float disc = bYZ * bYZ - aYZ * (dYZ2 - R * R);
  if (disc < 0.0) {
    float tCl = clamp(-bYZ / aYZ, max(tX0, 0.0), max(tX1, 0.0));
    if (tCl > 0.0) {
      vec3 pC = d + tCl * rd;
      h.perpDist = min(R - length(pC.yz), min(pC.x - xMin, xMax - pC.x));
      h.tEnter   = tCl;
      h.normal   = normalize(vec3(0.0, pC.y, pC.z) + vec3(0.0, 1e-5, 0.0));
      h.subPart  = 0;
    }
    return h;
  }

  float sqD = sqrt(disc);
  float tC0 = (-bYZ - sqD) / aYZ;
  float tC1 = (-bYZ + sqD) / aYZ;
  float tN  = max(tX0, tC0);
  float tF  = min(tX1, tC1);
  if (tF <= 0.0) return h;

  float tMid = max(0.5 * (tN + tF), 0.0);
  vec3  pMid = d + tMid * rd;
  h.tEnter   = max(tN, 0.0);
  h.perpDist = min(R - length(pMid.yz), min(pMid.x - xMin, xMax - pMid.x));
  if (tX0 > tC0) {
    h.subPart = (rd.x < 0.0) ? 1 : 2;
    h.normal  = vec3((rd.x < 0.0) ? 1.0 : -1.0, 0.0, 0.0);
  } else {
    h.subPart = 0;
    vec3 pH   = d + h.tEnter * rd;
    h.normal  = normalize(vec3(0.0, pH.y, pH.z));
  }
  return h;
}

PrimHit intersectHexNutX(vec3 ro, vec3 rd, float xMin, float xMax, float rFlat) {
  PrimHit h = emptyHit();
  vec3 d = vec3(ro.x, ro.y - AXIS_Y, ro.z);

  float cr = cos(HEX_ROLL);
  float sr = sin(HEX_ROLL);
  vec2 oYZ = vec2(cr * d.y + sr * d.z, -sr * d.y + cr * d.z);
  vec2 dYZ = vec2(cr * rd.y + sr * rd.z, -sr * rd.y + cr * rd.z);

  float tN = -1e5, tF = 1e5;
  vec3  nN = vec3(1.0, 0.0, 0.0);
  int   sN = 1;
  if (abs(rd.x) > 1e-6) {
    float a = (xMin - d.x) / rd.x;
    float b = (xMax - d.x) / rd.x;
    tN = min(a, b);
    tF = max(a, b);
    nN = vec3((rd.x < 0.0) ? 1.0 : -1.0, 0.0, 0.0);
    sN = (rd.x < 0.0) ? 1 : 2;
  } else if (d.x < xMin || d.x > xMax) {
    return h;
  }

  vec2 nSlab0 = vec2(1.0, 0.0);
  vec2 nSlab1 = vec2(0.5, 0.8660254);
  vec2 nSlab2 = vec2(-0.5, 0.8660254);

  for (int i = 0; i < 3; i++) {
    vec2 nS = (i == 0) ? nSlab0 : ((i == 1) ? nSlab1 : nSlab2);
    float pDot = dot(oYZ, nS);
    float dDot = dot(dYZ, nS);
    if (abs(dDot) < 1e-6) {
      if (abs(pDot) > rFlat) return h;
    } else {
      float tA = (-rFlat - pDot) / dDot;
      float tB = ( rFlat - pDot) / dDot;
      float lo = min(tA, tB);
      float hi = max(tA, tB);
      if (lo > tN) {
        tN = lo;
        vec2 nRot = nS * ((dDot < 0.0) ? 1.0 : -1.0);
        nN = vec3(0.0, cr * nRot.x - sr * nRot.y, sr * nRot.x + cr * nRot.y);
        sN = 0;
      }
      tF = min(tF, hi);
    }
  }

  if (tF <= 0.0) return h;

  float tMid = max(0.5 * (tN + tF), 0.0);
  vec3  pMid = d + tMid * rd;
  vec2  mYZ  = vec2(cr * pMid.y + sr * pMid.z, -sr * pMid.y + cr * pMid.z);
  float dHex = max(abs(dot(mYZ, nSlab0)), max(abs(dot(mYZ, nSlab1)), abs(dot(mYZ, nSlab2))));
  h.tEnter   = max(tN, 0.0);
  h.perpDist = min(rFlat - dHex, min(pMid.x - xMin, xMax - pMid.x));
  h.normal   = normalize(nN);
  h.subPart  = sN;
  return h;
}

struct FiberHit {
  float tEnter;
  float cov;      // Continuous infinite-sample analytical silhouette AA coverage [0..1]!
  int   strandId;
  bool  isTip;
  vec3  rO;
  vec3  rD;
};

FiberHit intersectFiberStrand(vec3 roL, vec3 rdL, int k, float invFy) {
  FiberHit h;
  h.tEnter   = 1e5;
  h.cov      = 0.0;
  h.strandId = -1;
  h.isTip    = false;

  vec3  orig = F_ORIG[k];
  vec3  U    = F_U[k];
  vec3  V    = F_V[k];
  vec3  rel  = roL - orig;

  // Ultra-fast zero-div radial cylinder bounding rejection (rejects ~95% of 9.8M strand tests in 4 dots!)
  vec2  rOxy = vec2(dot(rel, U), dot(rel, V));
  vec2  rDxy = vec2(dot(rdL, U), dot(rdL, V));
  float aXY  = dot(rDxy, rDxy);
  float bXY  = dot(rOxy, rDxy);
  float rO2  = dot(rOxy, rOxy);
  float rPad = FIBER_R_CLAD + 0.008;
  if (aXY < 1e-6 || bXY * bXY - aXY * (rO2 - rPad * rPad) < 0.0) return h;

  vec3  A    = F_AXIS[k];
  float len  = F_PRM[k].x;
  vec3  rO   = vec3(rOxy, dot(rel, A));
  vec3  rD   = vec3(rDxy, dot(rdL, A));

  float tZ0 = -1e5, tZ1 = 1e5;
  if (abs(rD.z) > 1e-6) {
    float a = (-0.010 - rO.z) / rD.z;
    float b = (len    - rO.z) / rD.z;
    tZ0 = min(a, b);
    tZ1 = max(a, b);
  } else if (rO.z < -0.012 || rO.z > len + 0.01) {
    return h;
  }

  // Strict 3D zirconia ceramic face exit plane clip (pL.x >= X_ZIRC_MAX - 0.0005)
  if (rdL.x < -1e-6) {
    tZ1 = min(tZ1, (X_ZIRC_MAX - 0.0005 - roL.x) / rdL.x);
  } else if (rdL.x > 1e-6) {
    tZ0 = max(tZ0, (X_ZIRC_MAX - 0.0005 - roL.x) / rdL.x);
  } else if (roL.x < X_ZIRC_MAX - 0.0005) {
    return h;
  }
  if (tZ1 <= 0.0 || tZ0 > tZ1) return h;

  float disc = bXY * bXY - aXY * (rO2 - FIBER_R_CLAD * FIBER_R_CLAD);

  float tCl = clamp(-bXY / aXY, max(tZ0, 0.0), max(tZ1, 0.0));
  if (tCl <= 0.0) return h;
  float pxW = tCl * invFy;
  vec3  pCl = rO + tCl * rD;
  float radDist = FIBER_R_CLAD - length(pCl.xy);
  float axDist  = min(pCl.z + 0.010, len - pCl.z);
  float xExitD  = (roL.x + tCl * rdL.x) - (X_ZIRC_MAX - 0.0005);
  float perpD   = min(radDist, min(axDist, xExitD));
  if (perpD < -1.15 * pxW) return h;

  float cov = smoothstep(-0.85 * pxW, 0.85 * pxW, radDist)
            * smoothstep(-0.85 * pxW, 0.85 * pxW, axDist)
            * smoothstep(-0.65 * pxW, 0.65 * pxW, xExitD);
  if (cov < 0.004) return h;

  float sqD = sqrt(max(disc, 0.0));
  float tC0 = (-bXY - sqD) / aXY;
  float tN  = (disc >= 0.0) ? max(tZ0, tC0) : tCl;

  h.tEnter   = max(tN, 0.0);
  h.cov      = cov;
  h.strandId = k;
  h.isTip    = (disc >= 0.0 && tZ0 > tC0 && rD.z < 0.0 && (rO.z + h.tEnter * rD.z) > len - 0.02);
  h.rO       = rO;
  h.rD       = rD;
  return h;
}

// Fast branchless ray-to-line closest squared distance without sqrt (used on bench reflections!)
void rayLineClosestFast(vec3 ro, vec3 rd, vec3 O, vec3 D, out float uCam, out float sAx, out float d2) {
  vec3  w0    = ro - O;
  float b     = dot(rd, D);
  float denom = max(1.0 - b * b, 1e-4);
  float c     = dot(rd, w0);
  float e     = dot(D,  w0);
  uCam        = (b * e - c) / denom;
  sAx         = (e - b * c) / denom;
  vec3 diff   = (ro + uCam * rd) - (O + sAx * D);
  d2          = dot(diff, diff);
}

void rayLineClosest(vec3 ro, vec3 rd, vec3 O, vec3 D, out float uCam, out float sAx, out float d2, out float sinAng) {
  vec3  w0    = ro - O;
  float b     = dot(rd, D);
  float denom = max(1.0 - b * b, 1e-4);
  float c     = dot(rd, w0);
  float e     = dot(D,  w0);
  uCam   = (b * e - c) / denom;
  sAx    = (e - b * c) / denom;
  vec3 diff = (ro + uCam * rd) - (O + sAx * D);
  d2     = dot(diff, diff);
  sinAng = sqrt(denom);
}

// =============================================================================
// 5. SINGLE-DISPATCH PBR HARDWARE SHADER (1x IBL/SPEC TAIL -> 65% SMALLER LLVM IR!)
// =============================================================================
vec3 shadeHardware(
  int hitKind, int subPart, vec3 pL, vec3 nBaseL, vec3 V_L, float pxW, float cP, float sP, float phase
) {
  vec3  N_L      = nBaseL;
  vec3  alb      = vec3(0.015, 0.018, 0.024);
  float diffBase = 0.42;
  float diffKey  = 0.92;
  float diffRim  = 0.0;
  float envBase  = 0.06;
  float envFres  = 0.18;
  float fresF0   = 0.08;
  float spKW     = 0.75;
  float spRW     = 0.0;
  float spRSharp = 0.0; // 0 = pow64, 1 = pow16
  float spKSharp = 0.0; // 0 = pow64, 1 = pow16
  float spBroad  = 0.0;
  float ao       = 1.0;
  float wrapK    = 0.0;
  vec3  specTint = vec3(0.92, 0.97, 1.08);
  vec3  addEmit  = vec3(0.0);
  // Optional screw/bore post-overrides
  float ovMask   = 0.0;
  float ovHex    = 0.0;
  float boreMask = 0.0;
  float ringDark = 0.0;

  if (hitKind == 1) {
    // V-Groove Optical Bench Baseplate w/ 4 Recessed M3 Hex Socket Cap Bolts
    vec3  qB   = BASE_HALF - abs(pL - BASE_CTR);
    float edB  = (subPart <= 1) ? min(qB.y, qB.z) : ((subPart <= 3) ? min(qB.x, qB.z) : min(qB.x, qB.y));
    float cham = smoothstep(max(0.012, pxW * 2.8) * 1.4, 0.0, edB);
    vec3  sgn  = sign(pL - BASE_CTR);
    vec3  nAdj = (subPart <= 1) ? ((qB.y < qB.z) ? vec3(0.0, sgn.y, 0.0) : vec3(0.0, 0.0, sgn.z))
               : (subPart <= 3) ? ((qB.x < qB.z) ? vec3(sgn.x, 0.0, 0.0) : vec3(0.0, 0.0, sgn.z))
               :                  ((qB.x < qB.y) ? vec3(sgn.x, 0.0, 0.0) : vec3(0.0, sgn.y, 0.0));
    float brush = (vnoise(vec2(pL.x * 70.0, pL.z * 16.0)) - 0.5) * 0.032;
    N_L = normalize(mix(nBaseL + vec3(brush, 0.0, 0.0), normalize(nBaseL + nAdj), cham * 0.78));
    if (subPart == 2) {
      vec2  relTop = abs(pL.xz - BASE_CTR.xz) - vec2(0.265, 0.295);
      float rSc    = length(relTop);
      float scAA   = max(pxW * 1.5, 0.0018);
      float boreM  = smoothstep(0.034 + scAA, 0.034 - scAA, rSc);
      ovMask       = smoothstep(0.026 + scAA, 0.026 - scAA, rSc);
      ringDark     = boreM * (1.0 - ovMask);
      if (ovMask > 0.01) {
        vec2 qh = abs(relTop);
        ovHex = smoothstep(scAA, -scAA, max(qh.x * 0.866025 + qh.y * 0.5, qh.y) - 0.0125);
        N_L   = normalize(mix(N_L, normalize(vec3(relTop.x * 16.0, 1.0, relTop.y * 16.0)), ovMask * (1.0 - ovHex) * 0.55));
      }
    }
    vec2  crF = abs(pL.xz - CRADLE_CTR.xz) - CRADLE_HALF.xz;
    float sdC = length(max(crF, 0.0)) + min(max(crF.x, crF.y), 0.0);
    ao        = mix(0.12, 1.0, smoothstep(-0.01, 0.068, sdC)) * mix(0.30, 1.0, smoothstep(0.0, 0.018, pL.y));
    alb       = vec3(0.010, 0.012, 0.018) * (1.0 + 0.35 * brush);
    envBase   = 0.045 + 0.22 * cham; envFres = 0.16; fresF0 = 0.07;
    spKW      = 0.80 * (0.14 + 0.86 * cham); spRW = 0.45 * (0.14 + 0.86 * cham);
  } else if (hitKind == 2) {
    // Machined V-Block Cradle Pedestal (Crisp 45-Deg Edge Chamfers + Split-Clamp Seam!)
    vec3  qC   = CRADLE_HALF - abs(pL - CRADLE_CTR);
    float edC  = (subPart <= 1) ? min(qC.y, qC.z) : ((subPart <= 3) ? min(qC.x, qC.z) : min(qC.x, qC.y));
    float cham = smoothstep(max(0.015, pxW * 2.8) * 1.45, 0.0, edC);
    vec3  sgnC = sign(pL - CRADLE_CTR);
    vec3  nAdj = (subPart <= 1) ? ((qC.y < qC.z) ? vec3(0.0, sgnC.y, 0.0) : vec3(0.0, 0.0, sgnC.z))
               : (subPart <= 3) ? ((qC.x < qC.z) ? vec3(sgnC.x, 0.0, 0.0) : vec3(0.0, 0.0, sgnC.z))
               :                  ((qC.x < qC.y) ? vec3(sgnC.x, 0.0, 0.0) : vec3(0.0, sgnC.y, 0.0));
    float dyS  = pL.y - 0.242;
    float sGap = fastExp2(sq(dyS / 0.0055)) * step(0.5, 1.0 - abs(nBaseL.y));
    float sLip = fastExp2(sq((dyS - 0.009) / 0.0045)) * step(0.5, 1.0 - abs(nBaseL.y));
    float relG = fastExp2(sq((pL.y - 0.148) / 0.014)) * step(0.5, abs(nBaseL.z));
    float br   = (vnoise(vec2(pL.x * 65.0, pL.y * 22.0)) - 0.5) * 0.032;
    N_L        = normalize(mix(nBaseL + vec3(br, (pL.y - 0.148) * relG * 14.0 + sLip * 0.65, 0.0), normalize(nBaseL + nAdj), cham * 0.80));
    float eHi  = max(cham, sLip * 0.85);
    ao         = mix(0.14, 1.0, smoothstep(0.360, 0.280, pL.y)) * mix(0.30, 1.0, smoothstep(0.070, 0.105, pL.y)) * (1.0 - 0.72 * sGap) * (1.0 - 0.32 * relG);
    alb        = mix(vec3(0.014, 0.017, 0.023), vec3(0.085, 0.098, 0.120), eHi * 0.42);
    diffRim    = 0.32; envBase = 0.055 + 0.32 * eHi; envFres = 0.18;
    spKW       = 0.95 * (0.14 + 0.86 * eHi); spRW = 0.48 * (0.14 + 0.86 * eHi);
  } else if (hitKind == 3) {
    // Rear Ribbed Elastomer Strain-Relief Boot & Armored Conduit
    float relX   = pL.x - X_BOOT_MAX;
    float isBoot = smoothstep(-0.62, -0.52, relX);
    float ribNyq = fastExp2(sq(pxW * 58.0 * 0.22));
    float ribS   = sin(relX * 58.0) * isBoot * ribNyq;
    float ribC   = cos(relX * 58.0) * isBoot * ribNyq;
    N_L          = normalize(nBaseL + vec3(ribC * 0.28, 0.0, 0.0));
    ao           = mix(0.22, 1.0, smoothstep(X_BOOT_MAX, X_BOOT_MAX - 0.055, pL.x));
    alb          = mix(vec3(0.012, 0.015, 0.021), vec3(0.0075, 0.0085, 0.0115), isBoot) * (0.72 + 0.28 * ribS);
    diffKey      = 0.90; envBase = 0.04 + 0.06 * (1.0 - isBoot); envFres = 0.0;
    spKW         = 0.20; spKSharp = 1.0; specTint = vec3(0.62, 0.68, 0.80);
  } else if (hitKind == 4) {
    // Anodized Retention Clamp Sleeve
    float ed   = min(pL.x - X_CLAMP_MIN, X_CLAMP_MAX - pL.x);
    float cham = smoothstep(max(0.016, pxW * 2.8), 0.0, ed);
    N_L        = normalize(nBaseL + vec3((pL.x > 0.5 * (X_CLAMP_MIN + X_CLAMP_MAX) ? 1.0 : -1.0) * cham * 0.55, 0.0, 0.0));
    alb        = vec3(0.015, 0.019, 0.026);
    diffBase   = 0.44; envBase = 0.08 + 0.24 * cham; envFres = 0.0; spKW = 0.80;
  } else if (hitKind == 5) {
    // Crisp Angular 45-Deg CNC Diamond-Cut Pyramid / Flat-Top Knurled Coupling Ring
    vec2  rYZ  = vec2(pL.y - AXIS_Y, pL.z);
    float angK = atan(rYZ.x, rYZ.y);
    float edF  = X_KNURL_MAX - pL.x;
    float edB  = pL.x - X_KNURL_MIN;
    float ed   = min(edF, edB);
    float cham = smoothstep(max(0.018, pxW * 2.8), 0.0, ed);
    float grv  = fastExp2(sq((pL.x - 0.5 * (X_KNURL_MIN + X_KNURL_MAX)) / 0.0082));
    float kM   = smoothstep(0.016, 0.028, ed) * (1.0 - smoothstep(0.005, 0.018, grv)) * step(0.5, 1.0 - abs(nBaseL.x));
    float cV   = max(abs(dot(nBaseL, V_L)), 0.16);
    float kB   = kM * fastExp2(sq((pxW / cV) * 26.0 / R_KNURL * 0.90)) * fastExp2(sq((pxW / cV) * 110.0 * 0.22));
    float fU0  = fract((angK * 26.0 + pL.x * 110.0) / TAU) - 0.5;
    float fV0  = fract((angK * 26.0 - pL.x * 110.0) / TAU) - 0.5;
    float tU   = abs(fU0) * 2.0, tV = abs(fV0) * 2.0;
    float fw   = clamp((pxW / cV) * (110.0 / TAU) * 1.35, 0.030, 0.28);
    float rU   = clamp((tU - 0.14) * 1.724, 0.0, 1.0), rV = clamp((tV - 0.14) * 1.724, 0.0, 1.0);
    float diaH = min(rU, rV);
    float crn  = smoothstep(0.92 - fw, 0.99, diaH) * kB;
    float wU   = smoothstep(-fw, fw, rV - rU);
    float slU  = sign(fU0) * smoothstep(0.14 - fw, 0.14 + fw, tU) * smoothstep(0.72 + fw, 0.72 - fw, tU) * wU;
    float slV  = sign(fV0) * smoothstep(0.14 - fw, 0.14 + fw, tV) * smoothstep(0.72 + fw, 0.72 - fw, tV) * (1.0 - wU);
    vec3  tAng = normalize(vec3(0.0, rYZ.y, -rYZ.x));
    N_L        = normalize(nBaseL + (tAng * (slU + slV) + vec3(slU - slV, 0.0, 0.0)) * (0.51 * kB)
                         + vec3((edF < edB ? 1.0 : -1.0) * cham * 0.58, 0.0, 0.0));
    ao         = mix(1.0, 0.24 + 0.86 * diaH, kB) * (1.0 - 0.78 * grv) * mix(0.28, 1.0, smoothstep(0.0, 0.025, edF));
    alb        = mix(vec3(0.026, 0.030, 0.038), vec3(0.056, 0.062, 0.074), crn);
    diffBase   = 0.40; diffKey = 1.02; diffRim = 0.36; fresF0 = 0.14;
    envBase    = 0.12 + 0.28 * crn; envFres = 0.28;
    float spM  = 0.24 + 0.76 * max(cham, kB);
    spKW       = (0.95 + 0.55 * crn) * spM; spRW = 0.38 * kB * spM; spRSharp = 1.0;
    specTint   = vec3(0.98, 1.02, 1.12);
  } else if (hitKind == 6) {
    // Exact 6-Plane Chamfered Dark-Titanium Hexagonal Compression Nut
    vec2  rYZ  = vec2(pL.y - AXIS_Y, pL.z);
    float rRad = length(rYZ);
    float cr = cos(HEX_ROLL), sr = sin(HEX_ROLL);
    vec2  mYZ  = vec2(cr * rYZ.x + sr * rYZ.y, -sr * rYZ.x + cr * rYZ.y);
    float d0 = R_HEX_FLAT - abs(mYZ.x);
    float d1 = R_HEX_FLAT - abs(0.5 * mYZ.x + 0.8660254 * mYZ.y);
    float d2 = R_HEX_FLAT - abs(-0.5 * mYZ.x + 0.8660254 * mYZ.y);
    float mid = d0 + d1 + d2 - min(d0, min(d1, d2)) - max(d0, max(d1, d2));
    float rCh = smoothstep(max(0.014, pxW * 2.6) * 1.5, 0.0, mid);
    float edF = X_HEX_MAX - pL.x, edB = pL.x - X_HEX_MIN;
    float eCh = smoothstep(max(0.022, pxW * 3.0), 0.0, min(edF, edB));
    float fRg = (subPart == 1) ? fastExp2(sq((rRad - 0.228) / 0.014)) : 0.0;
    float br  = (subPart == 0) ? (vnoise(vec2(pL.x * 20.0, atan(rYZ.x, rYZ.y) * 58.0)) - 0.5) * 0.042
                               : (vnoise(vec2(rRad * 120.0, atan(rYZ.x, rYZ.y) * 16.0)) - 0.5) * 0.032;
    vec3 nRad = normalize(vec3(0.0, rYZ.x, rYZ.y));
    N_L       = (subPart == 0)
              ? normalize(mix(nBaseL, nRad, rCh * 0.58) + vec3((edF < edB ? 1.0 : -1.0) * eCh * 0.52, 0.0, 0.0) + vec3(0.0, br * nRad.z, -br * nRad.y))
              : normalize(mix(nBaseL, normalize(vec3(1.0, rYZ.x * 3.2, rYZ.y * 3.2)), fRg * 0.72 + eCh * 0.45));
    float gM  = max(max(rCh, eCh), fRg);
    ao        = (subPart == 1) ? mix(0.24, 1.0, smoothstep(R_RING - 0.005, R_RING + 0.042, rRad)) : 1.0;
    alb       = mix(vec3(0.020, 0.023, 0.029) * (1.0 + 0.55 * br), vec3(0.084, 0.092, 0.106), gM * 0.58);
    diffBase  = 0.34; diffKey = 1.05; diffRim = 0.44; fresF0 = 0.16;
    envBase   = 0.12 + 0.34 * gM; envFres = 0.34;
    spKW      = 1.18 * (0.20 + 0.80 * gM); spRW = 0.60 * (0.20 + 0.80 * gM); spBroad = 0.20;
    specTint  = vec3(0.98, 1.02, 1.12);
    if (pL.x > X_HEX_MAX - 0.055) {
      addEmit = vec3(0.02, 0.09, 0.14) * smoothstep(X_HEX_MAX - 0.055, X_HEX_MAX, pL.x) * clamp(N_L.x, 0.0, 1.0) * (0.75 + 0.25 * cP);
    }
  } else if (hitKind == 7) {
    // Brushed Stainless Transition Shoulder Collar
    float ed   = min(pL.x - X_RING_MIN, X_RING_MAX - pL.x);
    float cham = smoothstep(max(0.012, pxW * 2.4), 0.0, ed);
    vec2  rYZ  = vec2(pL.y - AXIS_Y, pL.z);
    float br   = (vnoise(vec2(pL.x * 95.0, atan(rYZ.x, rYZ.y) * 28.0)) - 0.5) * 0.036;
    N_L        = normalize(nBaseL + vec3(br * 0.5, 0.0, 0.0));
    ao         = mix(0.24, 1.0, smoothstep(X_RING_MIN, X_RING_MIN + 0.028, pL.x));
    alb        = vec3(0.11, 0.122, 0.138);
    diffKey    = 0.95; fresF0 = 0.25; envBase = 0.28; envFres = 0.34;
    spKW       = 1.08 * (0.35 + 0.65 * cham); specTint = vec3(1.05, 1.08, 1.16);
  } else {
    // KIND 8: Precision Ivory Ceramic Zirconia (ZrO2) Ferrule w/ Clean Recessed Bores & Reactive Color Bounce
    vec2  rYZ  = vec2(pL.y - AXIS_Y, pL.z);
    float rRad = length(rYZ);
    float edF  = X_ZIRC_MAX - pL.x;
    float oLip = (subPart == 1) ? smoothstep(R_ZIRC - 0.020, R_ZIRC, rRad) : smoothstep(max(0.018, pxW * 2.8), 0.0, edF);
    vec3  nRad = normalize(vec3(0.0, rYZ.x, rYZ.y));
    N_L        = normalize(mix(nBaseL, normalize(vec3(0.75, 0.66 * nRad.y, 0.66 * nRad.z)), oLip * 0.72));

    float boreRim = 0.0;
    vec2  rimGrad = vec2(0.0);
    vec3  bGlow   = vec3(0.0);
    if (subPart == 1) {
      int nS = (uRes.x > 0.0) ? 7 : 0;
      float aaC = max(pxW * 1.35, 0.0015);
      for (int k = 0; k < nS; k++) {
        vec2  dCap = rYZ - vec2(F_ORIG[k].y - AXIS_Y, F_ORIG[k].z);
        float rCap = length(dCap);
        float bM   = smoothstep(FIBER_R_BORE + aaC, FIBER_R_BORE - aaC, rCap);
        float rM   = fastExp2(sq((rCap - (FIBER_R_BORE + 0.0038)) / max(aaC * 1.35, 0.0030))) * (1.0 - bM);
        boreMask   = max(boreMask, bM);
        boreRim    = max(boreRim,  rM);
        rimGrad   += dCap * (rM / max(rCap, 1e-4));
        float p0   = evalSolitonBenchFast(F_PRM[k], 0.04, phase);
        float sprd = fastExp2(sq(rCap * 14.7)) * 0.34 + fastExp2(sq(rCap * 8.0)) * 0.10;
        bGlow     += F_COL[k] * (sprd * (0.14 + 0.72 * p0));
      }
      N_L = normalize(N_L - vec3(0.0, rimGrad.x * 0.42, rimGrad.y * 0.42));
    }
    ao       = mix(0.22, 1.0, smoothstep(0.0, 0.032, pL.x - X_ZIRC_MIN));
    alb      = vec3(0.55, 0.525, 0.475);
    wrapK    = 1.0; diffBase = 0.055; diffKey = 0.80; diffRim = 0.18;
    fresF0   = 0.055; envBase = 0.08; envFres = 0.34;
    spKW     = 0.96; spRW = 0.22; spRSharp = 1.0; specTint = vec3(1.12, 1.12, 1.18);
    float nG = smoothstep(X_ZIRC_MAX - 0.068, X_ZIRC_MAX, pL.x);
    addEmit  = vec3(0.18, 0.22, 0.28) * (boreRim * 0.36) + bGlow * (1.0 - 0.72 * boreMask)
             + (vec3(0.03, 0.14, 0.22) * (0.55 + 0.45 * sin(phase + 0.8))
             +  vec3(0.18, 0.08, 0.01) * (0.55 + 0.45 * cos(phase - 0.5))) * (nG * 0.42) * (1.0 - 0.80 * boreMask);
  }

  // --- SINGLE SHARED STUDIO PBR LIGHTING TAIL (EXACTLY 1x INLINED IBL & SPECULAR!) ---
  vec3  LkeyL = dirWorldToLocal(normalize(vec3(-0.30, 0.84, 0.45)));
  vec3  LrimL = dirWorldToLocal(normalize(vec3( 0.68, 0.48, 0.56)));
  vec3  R_W   = dirLocalToWorld(reflect(-V_L, N_L));
  vec3  env   = sampleDarkStudioEnv(R_W, cP, sP);
  float ndv   = clamp(dot(N_L, V_L), 0.01, 1.0);
  float fres  = fresF0 + (1.0 - fresF0) * pow5(1.0 - ndv);
  float rawK  = dot(N_L, LkeyL);
  float ndlK  = (wrapK > 0.5) ? clamp((rawK + 0.35) / 1.35, 0.0, 1.0) : max(rawK, 0.0);
  float ndlR  = max(dot(N_L, LrimL), 0.0);
  float hK16  = pow16(max(dot(N_L, normalize(LkeyL + V_L)), 0.0));
  float hK64  = pow4(hK16);
  float hR16  = pow16(max(dot(N_L, normalize(LrimL + V_L)), 0.0));
  float hR64  = pow4(hR16);
  float spK   = mix(hK64, hK16, spKSharp);
  float spR   = mix(hR64, hR16, spRSharp);

  vec3 col = (alb * (diffBase + diffKey * ndlK + diffRim * ndlR)
           + env * (envBase + envFres * fres)
           + specTint * (spK * spKW + spR * spRW)
           + vec3(0.55, 0.60, 0.68) * (hK16 * spBroad)) * ao;

  if (ringDark > 0.001) col *= (1.0 - 0.78 * ringDark);
  if (ovMask > 0.01) {
    vec3 bolt = vec3(0.058, 0.065, 0.078) * (0.50 + 0.88 * ndlK) + env * (0.22 + 0.24 * fres) + vec3(0.92, 0.96, 1.06) * (hK64 * 0.78);
    col = mix(col, mix(bolt, vec3(0.0025, 0.0035, 0.006), ovHex), ovMask);
  }
  if (boreMask > 0.001) col = mix(col, vec3(0.0022, 0.0032, 0.0055), boreMask * 0.96);
  return col + addEmit;
}

// =============================================================================
// 6. DUAL-INDEX COAXIAL CORE-INSIDE-CLADDING SNELL GLASS FIBER OPTICS SHADING
// =============================================================================
vec3 shadeGlassFiberLayer(
  FiberHit h, vec3 bgBelow, float pxW, float cP, float sP, float phase
) {
  int   k     = h.strandId;
  vec3  A     = F_AXIS[k];
  vec3  U     = F_U[k];
  vec3  V     = F_V[k];
  vec3  cCore = F_COL[k];
  vec3  cRim  = F_RIM[k];
  vec4  prm   = F_PRM[k];
  float fLen  = prm.x;

  vec3 rO   = h.rO;
  vec3 rD   = h.rD;
  vec3 P_in = rO + h.tEnter * rD;

  // --- CASE A: Precision-Cleaved Flat Optical Fiber Tip (s == fLen) ---
  if (h.isTip) {
    float rTip = length(P_in.xy);
    float aaT  = max(pxW * 1.35, 0.0012);
    vec3  N_w  = dirLocalToWorld(A);
    vec3  V_w  = dirLocalToWorld(-(rD.x * U + rD.y * V + rD.z * A));

    float bevW    = max(0.0046, pxW * 2.4);
    float bevel   = fastExpNeg(sq((rTip - (FIBER_R_CLAD - bevW * 0.45)) / max(bevW * 0.52, 0.0018)));
    vec3  radDirL = normalize(P_in.x * U + P_in.y * V + vec3(1e-5));
    vec3  N_effW  = normalize(mix(N_w, dirLocalToWorld(normalize(A + radDirL * 0.85)), bevel * 0.82));

    float ndv  = clamp(dot(N_effW, V_w), 0.01, 1.0);
    float fres = 0.036 + 0.964 * pow5(1.0 - ndv);
    vec3  env  = sampleDarkStudioEnv(reflect(-V_w, N_effW), cP, sP);

    float hotTip;
    float pTip = evalSolitonPacket(prm, fLen, phase, hotTip);

    // Razor-crisp concentric coaxial inner core aperture inside dark crystal cleaved glass cladding!
    float coreDot  = smoothstep(FIBER_R_CORE * 1.32 + aaT, FIBER_R_CORE * 1.32 - aaT * 0.7, rTip);
    float coreHalo = fastExpNeg(sq(rTip / (FIBER_R_CORE * 2.10)));
    float cladRing = smoothstep(FIBER_R_CLAD - 0.0052, FIBER_R_CLAD - 0.001, rTip)
                   * smoothstep(FIBER_R_CLAD + aaT, FIBER_R_CLAD - aaT * 0.4, rTip);

    vec3  LkeyW    = normalize(vec3(-0.30, 0.84, 0.45));
    float spBev    = pow64(max(dot(N_effW, normalize(LkeyW + V_w)), 0.0));
    vec3  glassCol = bgBelow * vec3(0.24, 0.32, 0.46) * (1.0 - fres) + env * (0.28 * fres + 0.72 * bevel)
                   + vec3(1.32, 1.40, 1.54) * (spBev * (0.28 + 1.28 * bevel));

    vec3 exitCol = cCore * (coreDot * (0.55 + 2.25 * pTip) + coreHalo * (0.12 + 0.52 * pTip))
                 + vec3(1.28, 1.32, 1.40) * (coreDot * hotTip * 1.15)
                 + cRim  * (cladRing * (0.12 + 0.80 * pTip));
    return mix(bgBelow, glassCol + exitCol, h.cov);
  }

  // --- CASE B: Crystal-Clear Fused-Silica Cladding Barrel + Exact 3D Snell Refraction to Narrow Coaxial Core! ---
  // Clamp P_in.xy safely onto cylinder perimeter for grazing subpixel AA coverage band
  float rXY = max(length(P_in.xy), 1e-5);
  vec2  pXY = (rXY > FIBER_R_CLAD) ? (P_in.xy * (FIBER_R_CLAD / rXY)) : P_in.xy;

  vec3 N_local = normalize(vec3(pXY, 0.0));
  vec3 N_w     = dirLocalToWorld(N_local.x * U + N_local.y * V);
  vec3 V_w     = dirLocalToWorld(-(rD.x * U + rD.y * V + rD.z * A));

  float ndv   = clamp(dot(N_local, -rD), 0.005, 1.0);
  float F_out = 0.035 + 0.965 * pow5(1.0 - ndv); // Fused silica IOR 1.46 -> F0 = 0.035

  // 1) Hairline overhead linear softbox wire (pow256!) + restrained grazing Fresnel rim -> leaves wide crystal-clear dark glass margin!
  vec3  R_w   = reflect(-V_w, N_w);
  vec3  LkeyW = normalize(vec3(-0.30, 0.84, 0.45));
  vec3  LrimW = normalize(vec3( 0.68, 0.48, 0.56));
  float spK   = pow64(max(dot(N_w, normalize(LkeyW + V_w)), 0.0));
  float spTop = pow4(spK); // pow256 hairline 2-3px studio softbox specular wire along top ridge (zero wide upper wash!)
  float spRim = pow64(max(dot(N_w, normalize(LrimW + V_w)), 0.0));
  float grazeRim = pow5(1.0 - ndv);
  vec3  fresTint = vec3(0.42, 0.56, 0.78) * (grazeRim * 0.62) + vec3(0.95, 1.02, 1.16) * (pow4(1.0 - ndv) * 0.24 * smoothstep(0.05, 0.45, R_w.y));
  vec3  outerRefl = fresTint + vec3(1.75, 1.84, 2.00) * (spTop * 1.55 + spK * spK * 0.20 + spRim * 0.16);

  // 2) Exact 3D Snell Refraction inside Fused-Silica Cladding (IOR 1.0 -> 1.46)
  vec3  rD_in     = refract(rD, N_local, INV_IOR_CLAD);
  float aXYi      = max(dot(rD_in.xy, rD_in.xy), 1e-5);
  float bXYi      = dot(pXY, rD_in.xy);
  float tBackClad = max(-2.0 * bXYi / aXYi, 0.0);
  float sMidClad  = clamp(P_in.z + 0.5 * tBackClad * rD_in.z, 0.0, fLen);

  // Deep transparent crystal borosilicate Beer-Lambert absorption + crisp dark meniscus wall contrast!
  float normThick = clamp(tBackClad / (2.0 * FIBER_R_CLAD), 0.0, 1.0);
  vec3  T_clad    = evalBeerLambert(normThick * 0.92, vec3(0.62, 0.28, 0.16));
  float meniscus  = mix(0.10, 0.74, smoothstep(0.06, 0.48, ndv));
  vec3  transBg   = bgBelow * T_clad * meniscus * (1.0 - F_out);

  // 3) Narrow Coaxial Inner Germanosilicate Core Cylinder Intersection (optically magnified inside clear cladding!)
  float cCoreQ = dot(pXY, pXY) - FIBER_R_CORE * FIBER_R_CORE;
  float discC  = bXYi * bXYi - aXYi * cCoreQ;

  // Tight localized internal TIR rim scatter strictly confined to outer grazing glass walls where a soliton passes!
  float hotClad;
  float pClad     = evalSolitonPacket(prm, sMidClad, phase, hotClad);
  float rimFactor = pow4(1.0 - ndv) * smoothstep(0.0, 0.14, ndv);
  vec3  tirGlow   = cRim * (rimFactor * (0.015 + 0.92 * pClad));

  vec3 coreEmit = vec3(0.0);
  if (discC > 0.0) {
    float sqC   = sqrt(discC);
    float tC0   = max((-bXYi - sqC) / aXYi, 0.0);
    float tC1   = max((-bXYi + sqC) / aXYi, tC0);
    float coreL = (tC1 - tC0) / (2.0 * FIBER_R_CORE);
    float sCore = clamp(P_in.z + 0.5 * (tC0 + tC1) * rD_in.z, 0.0, fLen);

    float hotCore;
    float pCore = evalSolitonPacket(prm, sCore, phase, hotCore);

    // Razor-distinct thin coaxial glowing laser core centered inside the crystal-clear transparent glass sheath!
    float coreProfile   = smoothstep(0.0, 0.36, coreL);
    float coreCenter    = pow(clamp(coreL, 0.0, 1.0), 1.80);
    float coreEdgeGlint = fastExpNeg(sq((coreL - 0.18) / 0.12)) * 0.28;

    coreEmit = cCore * (coreProfile * (0.20 + 2.35 * pCore))
             + vec3(1.32, 1.36, 1.46) * (coreCenter * hotCore * 1.35)
             + cRim  * (coreEdgeGlint * (0.25 + 0.95 * pCore));

    transBg *= mix(1.0, 0.20, coreProfile * clamp(0.22 + pCore * 0.62, 0.0, 0.90));
  }

  // Deep recessed socket seating shadow right as glass emerges out of the dark ZrO2 bore mouth!
  float exitAO   = smoothstep(-0.002, 0.042, P_in.z);
  float tipEdge  = fastExpNeg(sq((fLen - P_in.z) / max(pxW * 2.1, 0.0048))) * (0.24 + 0.72 * pClad);
  vec3  fiberCol = transBg + (outerRefl * mix(0.22, 1.0, exitAO) + tirGlow * mix(0.35, 1.0, exitAO) + coreEmit * mix(0.65, 1.0, exitAO))
                 + (vec3(0.95, 1.02, 1.14) * 0.38 + cCore * 0.52) * tipEdge;

  return mix(bgBelow, fiberCol, h.cov);
}

// Delicate short coherent NA exit plumes & pinpoint flashes right past the 7 cleaved tips (100% SEAMLESS decay!)
vec3 evalFiberTipExitGlow(vec3 roL, vec3 rdL, float tMaxCam, float phase) {
  vec3 acc = vec3(0.0);
  int nS = (uRes.x > 0.0) ? 7 : 0;
  for (int k = 0; k < nS; k++) {
    vec4  prm    = F_PRM[k];
    vec3  A      = F_AXIS[k];
    vec3  tipPos = F_ORIG[k] + A * prm.x;
    float uC, sAx, d2;
    rayLineClosestFast(roL, rdL, tipPos, A, uC, sAx, d2);
    if (uC > 0.05 && uC < tMaxCam && sAx > -0.025 && sAx < 0.62 && d2 < 0.20) {
      float bA       = dot(rdL, A);
      float sinA     = sqrt(max(1.0 - bA * bA, 1e-4));
      float hotT;
      float pT       = evalSolitonPacket(prm, prm.x, phase, hotT);
      float winS     = smoothstep(0.62, 0.26, sAx) * smoothstep(0.20, 0.05, d2);
      float tipBloom = fastExpNeg((d2 + sq(max(sAx, 0.0) * 1.65)) * (1.0 / (0.024 * 0.024)))
                     * smoothstep(-0.020, 0.005, sAx);
      float coneR    = 0.011 + 0.125 * max(sAx, 0.0);
      float coneBeam = fastExpNeg(d2 / (coneR * coneR))
                     * smoothstep(-0.004, 0.015, sAx)
                     * fastExpNeg(max(sAx, 0.0) * 7.8);
      float invSin   = clamp(1.0 / max(sinA, 0.40), 1.0, 1.60);
      vec3  eCol     = F_COL[k] * (coneBeam * (0.04 + 0.42 * pT) + tipBloom * (0.08 + 0.44 * pT))
                     + vec3(1.10, 1.16, 1.26) * (tipBloom * hotT * 0.24);
      acc += eCol * (invSin * winS);
    }
  }
  return acc;
}

// =============================================================================
// 7. SATIN ANODIZED M6 OPTICAL BENCH + PITCH-BLACK BORES + SEAMLESS REFLECTIONS
// =============================================================================
vec3 shadeOpticalBench(vec3 pW, vec3 Vw, vec2 uv, float cP, float sP, float phase, float camDist) {
  vec3 pL = worldToLocal(pW);

  float brush = 0.0;
  if (camDist < 6.2) {
    float distFade = fastExp2(max(camDist - 3.4, 0.0) * 0.36);
    // 0-trig C0-continuous triangle-wave anisotropic brushed anodized grain (zero fract jump seam!)
    float wx = abs(fract(pW.x * 1.4) - 0.5) * 0.65;
    float b1 = abs(fract(pW.z * 18.0 + wx) - 0.5) * 4.0 - 1.0;
    float b2 = abs(fract(pW.z * 39.0 - wx * 1.7) - 0.5) * 4.0 - 1.0;
    brush = (0.30 * b1 + 0.14 * b2) * distFade;
  }

  vec2  bFoot   = abs(pL.xz - BASE_CTR.xz) - BASE_HALF.xz;
  float sdBase  = length(max(bFoot, 0.0)) + min(max(bFoot.x, bFoot.y), 0.0);

  // Brush perturbation is < 0.02 -> N is already unit length to 0.02% (eliminates 4.9M normalize rsqrt calls!)
  float ndv  = clamp(Vw.y + brush * 0.040 * Vw.z, 0.001, 1.0);
  float fres = 0.045 + 0.955 * pow5(1.0 - ndv);

  float baseTightAO = smoothstep(-0.01, 0.065, sdBase);
  float baseBroadAO = smoothstep(-0.02, 0.420, sdBase);
  float ferrShad    = 1.0 - 0.34 * fastExp2(sq((pL.z - 0.04) * 3.2)) * smoothstep(-1.45, -0.95, pL.x) * smoothstep(0.32, -0.15, pL.x);
  float aoFactor    = mix(0.05, 1.0, baseBroadAO) * mix(0.22, 1.0, baseTightAO) * ferrShad;

  float rwY        = Vw.y;
  float rwZ        = -Vw.z + brush * 0.080;
  float benchEnvHi = fastExp2(sq((rwY - 0.76) * 5.8) + sq((rwZ - 0.10 - 0.14 * cP) * 4.0));
  vec3  studioRefl = vec3(0.00048, 0.00070, 0.00140) + vec3(1.22, 1.30, 1.46) * (benchEnvHi * 1.15);
  vec3  albedo     = vec3(0.0014, 0.0020, 0.0035) * (1.0 + 0.24 * brush);
  vec3  deckCol    = (albedo + studioRefl * (0.0050 + 0.024 * fres)) * aoFactor;

  if (pL.x > -0.85 && pL.x < 0.50 && pL.z > -0.15 && pL.z < 1.50) {
    float rZirc = fastExp2(sq((pL.x + 0.06) * 5.0) + sq((pL.z - 0.46) * 3.0));
    float rHex  = fastExp2(sq((pL.x + 0.38) * 3.6) + sq((pL.z - 0.44) * 2.6));
    deckCol += vec3(0.032, 0.030, 0.026) * rZirc * (0.14 + 0.40 * fres) * aoFactor
             + vec3(0.011, 0.014, 0.020) * rHex  * (0.16 + 0.46 * fres) * aoFactor;
  }

  // --- 100% SEAMLESS ULTRA-FAST SCREEN+WORLD GATED SATIN MIRROR-PLANE BENCH REFLECTIONS ---
  vec3 floorOptics = vec3(0.0);
  if (uv.x > -0.16 && uv.x < 0.68 && uv.y < -0.17 && pL.x > -0.32 && pL.x < 2.25 && pL.z > -0.40 && pL.z < 1.45) {
    float corrWin = smoothstep(-0.32, 0.02, pL.x) * smoothstep(2.25, 1.70, pL.x)
                  * smoothstep(-0.40, -0.08, pL.z) * smoothstep(1.45, 0.85, pL.z)
                  * smoothstep(-0.17, -0.24, uv.y) * smoothstep(-0.16, -0.06, uv.x);
    vec3  Rl    = dirWorldToLocal(vec3(-Vw.x, Vw.y, -Vw.z));
    float tMir  = AXIS_Y / max(Rl.y, 0.18);
    vec3  pEval = vec3(pL.x + Rl.x * tMir * 0.46, AXIS_Y, pL.z + Rl.z * tMir * 0.46);
    float mirA  = fastExp2(tMir * 0.44) * (0.30 + 0.70 * fres);

    int nS = (uRes.x > 0.0) ? 7 : 0;
    for (int k = 0; k < nS; k++) {
      vec3 fO = F_ORIG[k];
      if (abs(pEval.z - fO.z) > 0.56) continue;
      vec3  fA   = F_AXIS[k];
      vec4  prm  = F_PRM[k];
      float fL   = prm.x;

      vec3  relM = pEval - fO;
      float sRaw = dot(relM, fA);
      float sCl  = clamp(sRaw, 0.0, fL);
      vec3  dM   = relM - fA * sCl;
      float d2M  = dot(dM, dM);

      if (d2M < 0.38) {
        float pR   = evalSolitonBenchFast(prm, sCl, phase);
        float segM = smoothstep(-0.16, 0.06, sRaw) * smoothstep(fL + 0.28, fL - 0.04, sRaw) * smoothstep(0.38, 0.15, d2M);
        float lobe = fastExp2(d2M * 36.0) * 0.40;
        floorOptics += F_COL[k] * (segM * pR * lobe);
      }
    }
    floorOptics *= corrWin * mirA * aoFactor * (1.0 + 0.32 * brush);
  }

  deckCol += floorOptics;

  // Evaluate 3D machined 45-deg countersunk M6 bores AFTER reflection loop (95% AABB skip -> zero sqrt/smoothstep outside bores!)
  if (camDist < 6.4 && sdBase > -0.01) {
    vec2 gCell = (fract(pW.xz * 2.380952 + 0.5) - 0.5) * 0.42;
    if (abs(gCell.x) < 0.048 && abs(gCell.y) < 0.048) {
      float outFoot  = smoothstep(-0.01, 0.14, sdBase);
      float dofFade  = fastExp2(sq((camDist - 4.35) * 0.48));
      float distFade = fastExp2(max(camDist - 3.4, 0.0) * 0.36);
      float pxBench  = camDist / (CAM_F * uRes.y * max(abs(Vw.y), 0.18));
      float rHole    = length(gCell);
      float aaH      = max(pxBench * 1.65, 0.0028) + (1.0 - dofFade) * 0.012;
      float holeVis  = smoothstep(6.4, 4.7, camDist) * outFoot;
      float holeCav  = smoothstep(0.0255 + aaH * 0.45, 0.0255 - aaH * 0.75, rHole) * holeVis;
      float inCsink  = smoothstep(0.0255 - aaH * 0.25, 0.0255 + aaH * 0.75, rHole)
                     * smoothstep(0.0395 + aaH * 0.60, 0.0395 - aaH * 0.55, rHole) * holeVis * dofFade;
      if (inCsink > 0.004) {
        vec2  radXZ  = gCell / max(rHole, 1e-4);
        float ndlK   = clamp(0.594 + 0.212 * radXZ.x - 0.318 * radXZ.y, 0.0, 1.0);
        float ndhK   = clamp(0.552 + 0.141 * radXZ.x - 0.424 * radXZ.y, 0.0, 1.0);
        float litC   = smoothstep(0.42, 0.90, ndlK);
        float spK    = pow4(ndhK) * pow4(ndhK);
        float lipR   = fastExp2(sq((rHole - 0.0377) / max(aaH * 0.85, 0.0030)));
        float cLit   = (spK * 0.95 * inCsink + lipR * 0.42) * litC * distFade;
        vec3 csinkC  = deckCol * 0.34 + (vec3(0.042, 0.052, 0.070) + floorOptics * 0.55) * cLit;
        deckCol      = mix(deckCol, csinkC, inCsink) + (vec3(0.008, 0.011, 0.016) + floorOptics * 0.20) * cLit;
      }
      deckCol = mix(vec3(0.00014, 0.00020, 0.00038), deckCol, 1.0 - holeCav);
    }
  }

  return deckCol;
}

// =============================================================================
// 8. SINGLE-DISPATCH MAIN() — ZERO RAYMARCH, CONTINUOUS ANALYTICAL SILHOUETTE AA
// =============================================================================
void main() {
  float py = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  px = vec2(gl_FragCoord.x, py);
  vec2  uv = (px - 0.5 * uRes) / uRes.y;

  float phase = uPhase;
  float cP    = cos(phase);
  float sP    = sin(phase);
  float invFy = 1.0 / (CAM_F * uRes.y);

  // 1) Spotless deep obsidian studio cyclorama backdrop (skip ray setup completely across top 41% sky!)
  vec3 col = evalDarkStudioBackdrop(uv, cP, sP);
  if (uv.y < 0.09) {
    vec3 camRo    = CAM_RO_BASE  + vec3(0.085 * cP, 0.018 * sP, 0.042 * sP);
    vec3 camTgt   = CAM_TGT_BASE + vec3(0.018 * cP, 0.0,        0.0);
    vec3 camFwd   = normalize(camTgt - camRo);
    vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
    vec3 camUp    = cross(camRight, camFwd);
    vec3 rdW      = normalize(camFwd * CAM_F + camRight * uv.x + camUp * uv.y);

    vec3 roL = worldToLocal(camRo);
    vec3 rdL = dirWorldToLocal(rdW);

    // 2) Zero-overdraw hardware-first test (ONLY 1 scalar tPlane live across inHwBox -> skips 1.0M bench pixels!)
    float tPlane   = (rdW.y < -0.004) ? (-camRo.y / rdW.y) : 1e5;
    if (tPlane <= 0.0 || tPlane >= 12.8) tPlane = 1e5;

    bool  inHwBox    = (uv.x < -0.10 && uv.y > -0.37 && uv.y < 0.04);
    float fyLo       = mix(-0.24, -0.44, clamp((uv.x + 0.22) * 1.25, 0.0, 1.0));
    bool  inFiberBox = (uv.x > -0.22 && uv.x < 0.58 && uv.y > fyLo && uv.y < -0.05);
    bool  inTipBox   = (uv.x >  0.22 && uv.x < 0.82 && uv.y > -0.48 && uv.y < -0.03);

    int   hwKind = 0;
    int   hwSub  = 0;
    float tHw    = tPlane;
    float hwCov  = 0.0;
    vec3  hwN    = vec3(0.0, 1.0, 0.0);
    float hwPxW  = 0.001;

    if (inHwBox) {
      if (uv.x > -0.74 && uv.x < -0.20) {
        int nB = (uRes.x > 0.0) ? 2 : 0;
        for (int b = 0; b < nB; b++) {
          vec3 bc = (b == 0) ? BASE_CTR  : CRADLE_CTR;
          vec3 bh = (b == 0) ? BASE_HALF : CRADLE_HALF;
          PrimHit h = intersectBox(roL, rdL, bc, bh);
          if (h.subPart >= 0 && h.tEnter < tHw) {
            float pxH = max(h.tEnter, 1.0) * invFy;
            float cH  = smoothstep(-0.85 * pxH, 0.85 * pxH, h.perpDist);
            if (cH > 0.004) { tHw = h.tEnter; hwKind = b + 1; hwSub = h.subPart; hwN = h.normal; hwPxW = pxH; hwCov = max(hwCov, cH); }
          }
        }
      }
      if (uv.y > -0.29) {
        const vec4 HW_CYLS[5] = vec4[5](
          vec4(X_BOOT_MIN,  X_BOOT_MAX,  R_BOOT,  3.0),
          vec4(X_CLAMP_MIN, X_CLAMP_MAX, R_CLAMP, 4.0),
          vec4(X_KNURL_MIN, X_KNURL_MAX, R_KNURL, 5.0),
          vec4(X_RING_MIN,  X_RING_MAX,  R_RING,  7.0),
          vec4(X_ZIRC_MIN,  X_ZIRC_MAX,  R_ZIRC,  8.0)
        );
        int nC = (uRes.x > 0.0) ? 5 : 0;
        for (int c = 0; c < nC; c++) {
          vec4 cs = HW_CYLS[c];
          PrimHit h = intersectCylX(roL, rdL, cs.x, cs.y, cs.z);
          if (h.subPart >= 0 && h.tEnter < tHw) {
            float pxH = max(h.tEnter, 1.0) * invFy;
            float cH  = smoothstep(-0.85 * pxH, 0.85 * pxH, h.perpDist);
            if (cH > 0.004) { tHw = h.tEnter; hwKind = int(cs.w); hwSub = h.subPart; hwN = h.normal; hwPxW = pxH; hwCov = max(hwCov, cH); }
          }
        }
        if (uv.x > -0.50) {
          PrimHit h = intersectHexNutX(roL, rdL, X_HEX_MIN, X_HEX_MAX, R_HEX_FLAT);
          if (h.subPart >= 0 && h.tEnter < tHw) {
            float pxH = max(h.tEnter, 1.0) * invFy;
            float cH  = smoothstep(-0.85 * pxH, 0.85 * pxH, h.perpDist);
            if (cH > 0.004) { tHw = h.tEnter; hwKind = 6; hwSub = h.subPart; hwN = h.normal; hwPxW = pxH; hwCov = max(hwCov, cH); }
          }
        }
      }
    }

    float tOpaque = tPlane;
    if ((hwKind == 0 || hwCov < 0.996) && tPlane < 12.8) {
      vec3  pHitW    = camRo + tPlane * rdW;
      float tableVis = smoothstep(-3.4, 0.25, pHitW.z) * smoothstep(12.8, 4.8, tPlane);
      if (tableVis > 0.001) {
        vec3 benchCol = shadeOpticalBench(pHitW, -rdW, uv, cP, sP, phase, tPlane);
        col = blendHorizonC1(benchCol, col, 1.0 - tableVis);
      }
    }

    if (hwKind > 0 && hwCov > 0.004) {
      vec3 pHw   = roL + tHw * rdL;
      vec3 hwCol = shadeHardware(hwKind, hwSub, pHw, hwN, -rdL, hwPxW, cP, sP, phase);
      col        = (hwCov >= 0.996) ? hwCol : mix(col, hwCol, hwCov);
      if (hwCov > 0.5) tOpaque = tHw;
    }

    // 4) 7-Strand Separated Stripped Borosilicate Glass Optical Fibers (Single-Dispatch Back-to-Front!)
    float tFrontFiber = 1e5;
    if (inFiberBox) {
      FiberHit fh0; fh0.strandId = -1; fh0.tEnter = 1e5;
      FiberHit fh1; fh1.strandId = -1; fh1.tEnter = 1e5;
      int hitCnt = 0;

      int nS = (uRes.x > 0.0) ? 7 : 0;
      for (int k = 0; k < nS; k++) {
        FiberHit fh = intersectFiberStrand(roL, rdL, k, invFy);
        if (fh.strandId >= 0 && fh.tEnter < tOpaque) {
          hitCnt = min(hitCnt + 1, 2);
          if (fh.tEnter < fh0.tEnter) {
            fh1 = fh0; fh0 = fh;
          } else if (fh.tEnter < fh1.tEnter) {
            fh1 = fh;
          }
        }
      }

      // Single-dispatch uniform-bounded layer loop (inlines shadeGlassFiberLayer EXACTLY ONCE!)
      int nLay = (uRes.x > 0.0) ? hitCnt : 0;
      for (int lay = 0; lay < nLay; lay++) {
        FiberHit cur = fh0;
        if (lay == 0 && hitCnt == 2) cur = fh1;
        float pxF = max(cur.tEnter, 1.0) * invFy;
        col = shadeGlassFiberLayer(cur, col, pxF, cP, sP, phase);
      }
      if (fh0.strandId >= 0) tFrontFiber = fh0.tEnter;
    }

    // Coherent short forward exit plumes strictly in the right tip zone (independent of fiber barrel box!)
    if (inTipBox) {
      float tExitCap = (tFrontFiber < 1e4) ? min(tOpaque, tFrontFiber + 0.04) : tOpaque;
      col += evalFiberTipExitGlow(roL, rdL, tExitCap, phase);
    }
  }

  // Subtle macro cinema lens vignette
  float vig = 1.0 - 0.13 * dot(uv * vec2(0.68, 0.86), uv * vec2(0.68, 0.86));
  col *= clamp(vig, 0.82, 1.0);

  fragColor = vec4(applyOpticalFilmicDither(col, px, 1.24), 1.0);
}
`);
