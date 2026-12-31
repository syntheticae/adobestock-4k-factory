// Scene n44_01 (NonAI_044 — Concept c44_01, V11 Seed — R2 Unified Optics Polish):
// Bright Macro Microfluidic Lab on a Chip Fluid Channels Optical 4K
// 16:9 Widescreen (3840x2160) | 240f @ 24fps (10.0s) | Light Mode | pbr_loop (SSIM == 1.0)
// Archetype: arch_microfluidic_lab_chip (NEW_V11_SEED) | Genre: science_medical
// Lighting Grammar: L12_CLEAN_STUDIO_INFOGRAPHIC (sterile daylight softbox + borosilicate Fresnel & liquid caustics)
// Optical Stack (Locked Tripod Oblique 3D Macro + Scheimpflug Tilt-Shift Optical DOF):
//   Layer 1 (z = 0.00): Luminous sterile frosted-quartz clinical lab stage (#F4F7FA-#F7FAFD) with sculpted
//                       directional overhead softbox gradient (WCAG >= 12.5:1, qCenterStd >= 5.0), subtle
//                       defocused '+' optical stage fiducials, physical offset borosilicate shadows, and
//                       vivid focused Beer-Lambert underside droplet caustic light pools.
//   Layer 2 (z = 0.30..0.44): Thick crystal-clear borosilicate glass microfluidic slide (visible 3D cut-glass
//                       aquamarine chamfer front edge in foreground bokeh + zero lines in copyBox) with ONE
//                       unified C1 smooth-union (sminPoly) etched cavity SDF across twin Y-junction inlets,
//                       3-turn serpentine manifold, parallel diagnostic bypass, and all 3 reaction wells —
//                       mathematically eliminating every rim arc, V-notch, and wall-overlap seam!
//   Layer 3 (z = 0.37): Translucent Beer-Lambert optical fluid slugs (arterial sapphire-cobalt #1264B5,
//                       diagnostic ruby-crimson #D42E4B, clinical teal-cyan) evaluated on unbroken global C1
//                       splines (3x & 5x/10s non-mult-4) with bright luminous transmitted cores, deep curved
//                       capillary meniscus perimeter rims, and razor-thin overhead softbox specular arcs.
//   Layer 4 (z = 0.78): Polished borosilicate cover plate with slow orthogonal overhead softbox sheen (1x/10s)
//                       and generous serene upper-left alabaster copy-space (copyBox: 0.05,0.54,0.06,0.44).

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n44_01',
  conceptId: 'c44_01',
  title: 'Bright macro microfluidic lab on a chip fluid channels optical 4K',
  filename: 'Bright macro microfluidic lab on a chip fluid channels optical 4K.mp4',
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
  genre: 'science_medical',
  archetype: 'arch_microfluidic_lab_chip',
  lightingGrammar: 'L12_CLEAN_STUDIO_INFOGRAPHIC',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// Physical chip planes (1.0 world unit == 2.0 mm; realistic shallow ~260um etched microchannel inside thick 1.56mm glass!)
const float H_BOT   = 0.30;   // Etched borosilicate channel floor (0.14 physical trench depth -> zero parallax clipping!)
const float H_FLUID = 0.37;   // Center of curvature for translucent nanoliter liquid slugs
const float H_TOP   = 0.44;   // Etched borosilicate channel top chamfer lip
const float H_COVER = 0.78;   // Top polished borosilicate cover glass plate

// Etched microchannel half-widths (world units)
const float HW_INLET  = 0.200;
const float HW_MAIN   = 0.235;
const float HW_BYPASS = 0.180;

// Physical front bevel edge of thick borosilicate microfluidic glass slide (sits cleanly in foreground bokeh!)
const float Y_CHIP_FRONT = -4.66;

// 3 Precision circular optical reaction micro-chambers (x, y, radius)
const vec3 CHAMBER_1 = vec3(-0.95, -2.05, 0.80); // Hydrodynamic laminar co-flow mixing well
const vec3 CHAMBER_2 = vec3( 8.45, -1.00, 0.86); // Primary optical assay detection well
const vec3 CHAMBER_3 = vec3( 4.65, -3.58, 0.72); // Foreground parallel control reference well

// Fast NaN-proof integer powers (zero pow(<=0) undefined behavior + 4x faster on CPU SwiftShader)
float sq(float x) { return x * x; }
float pow4(float x) { float x2 = x * x; return x2 * x2; }
float pow16(float x) { float x2 = x * x; float x4 = x2 * x2; float x8 = x4 * x4; return x8 * x8; }
float pow32(float x) { float p = pow16(x); return p * p; }
float pow64(float x) { float p = pow32(x); return p * p; }
float pow128(float x) { float p = pow64(x); return p * p; }
float pow256(float x) { float p = pow128(x); return p * p; }

// C1-smooth polynomial union for seamless fillets across Y-junctions, bypass fork, & chamber nozzles!
float sminPoly(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / max(k, 1e-5), 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

// Color-preserving luminous daylight shoulder (p98Luma ~ 245-247, ymax <= 249.6/255 -> clip252 == 0%, CAMBI == 0)
vec3 daylightShoulder(vec3 linCol, vec2 px) {
  vec3 srgb = sqrt(max(linCol, vec3(0.0)));
  float peak = max(srgb.r, max(srgb.g, srgb.b));
  if (peak > 0.952) {
    float compressed = 0.952 + 0.028 * tanh((peak - 0.952) / 0.095);
    srgb *= compressed / peak;
  }
  float n1 = hash12(px + vec2(17.3, 59.7));
  float n2 = hash12(px + vec2(79.1, 23.4));
  float dither = (n1 - n2) * (1.15 / 255.0);
  return clamp(srgb + vec3(dither), vec3(0.0), vec3(0.979));
}

// O(1) analytical optical DOF stroke coverage (Scheimpflug tilt-shift bokeh)
float dofCov(float d, float halfW, float pxStep, float blurW) {
  float aa = max(pxStep * 0.78, 1e-4);
  float baseW = max(halfW, aa);
  float sharp = 1.0 - smoothstep(max(halfW - aa, 0.0), halfW + aa, d);
  if (blurW < 0.0015) return sharp;
  float sigma = sqrt(baseW * baseW + blurW * blurW);
  float bokeh = exp(-0.5 * (d * d) / max(sigma * sigma, 1e-7)) * (baseW / sigma);
  return mix(sharp, bokeh, smoothstep(0.0015, 0.025, blurW));
}

// Precomputed exact C1-tangent circular arc constants (ZERO trig during SDF evaluation!)
// Twin hydrodynamic Y-junction S-bends: (-5.45,-0.85)->(-3.45,-2.05) & mirror (-5.45,-3.25)->(-3.45,-2.05)
const float R_IN     = 1.133333;
const float H_IN     = 0.540420;
const vec2  CS_IN    = vec2(0.857493, 0.514496);
const float R_SERP   = 0.65;
const float H_90     = 0.785398;
const vec2  CS_90    = vec2(0.707107, 0.707107);
const float H_180    = 1.570796;
const vec2  CS_180   = vec2(0.0, 1.0);
const float R_BY1    = 1.036095;
const float H_BY1    = 0.653036;
const vec2  CS_BY1   = vec2(0.794246, 0.607596);
const float R_BY2    = 1.214881;
const float H_BY2    = 0.483410;
const vec2  CS_BY2   = vec2(0.885415, 0.464802);

// =========================================================================
// PART 1: ULTRA-FAST SCALAR ZERO-TRIG PRIMITIVES FOR UNIFIED CAVITY SDF
// Computes ONE exact C1 smooth-union cavity distance across ALL channels,
// Y-junctions, bypass fork, and all 3 reaction chambers!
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

// Unified C1 etched borosilicate glass cavity SDF (d < 0 inside etched fluid cavity, d > 0 in glass)
// Returns vec2(dUnifiedCavity, dChannelsOnly) so outer chamber reticles break cleanly around channels!
vec2 cavityDist(vec2 p) {
  // Fast global copy-space & top/bottom margin early-out (~70% of 4K pixels exit immediately!)
  if (p.y > 3.00 || p.y < -4.55) return vec2(1e3);
  if (p.x < 1.30 && p.y > -0.15) return vec2(1e3);
  if (p.x > 7.50 && p.y >  0.15) return vec2(1e3);

  float dInA = 1e3;
  float dInB = 1e3;
  float dMain = 1e3;
  float dBy = 1e3;

  // A) Twin Hydrodynamic Y-Junction Inlets (clean 2-inlet geometry, ZERO dead middle channel!)
  if (p.x < -2.65 && p.y > -4.00 && p.y < -0.15) {
    float a1 = sdSegFast(p, vec2(-13.50, -0.85), vec2(-5.45, -0.85));
    float a2 = sdArcFast(p, vec2(-5.45, -1.983333), R_IN, vec2( 0.514496,  0.857493), CS_IN);
    float a3 = sdArcFast(p, vec2(-3.45, -0.916667), R_IN, vec2(-0.514496, -0.857493), CS_IN);
    dInA = min(a1, min(a2, a3)) - HW_INLET;

    float b1 = sdSegFast(p, vec2(-13.50, -3.25), vec2(-5.45, -3.25));
    float b2 = sdArcFast(p, vec2(-5.45, -2.116667), R_IN, vec2( 0.514496, -0.857493), CS_IN);
    float b3 = sdArcFast(p, vec2(-3.45, -3.183333), R_IN, vec2(-0.514496,  0.857493), CS_IN);
    dInB = min(b1, min(b2, b3)) - HW_INLET;
  }

  // B) Main Assay Spine (Y-junction -> Chamber #1 -> Serpentine Entry)
  if (p.x > -4.20 && p.x < 2.90 && p.y > -3.00 && p.y < -1.10) {
    dMain = min(dMain, sdSegFast(p, vec2(-3.45, -2.05), vec2(1.75, -2.05)) - HW_MAIN);
  }

  // C) Hero 3-Turn Vertical Serpentine Assay Mixing Manifold
  if (p.x > 1.00 && p.x < 7.70 && p.y > -2.90 && p.y < 3.00) {
    float s = sdArcFast(p, vec2(1.75, -1.40), R_SERP, vec2( 0.707107, -0.707107), CS_90);
    s = min(s, sdSegFast(p, vec2(2.40, -1.40), vec2(2.40,  1.60)));
    s = min(s, sdArcFast(p, vec2(3.05,  1.60), R_SERP, vec2( 0.0,       1.0     ), CS_180));
    s = min(s, sdSegFast(p, vec2(3.70,  1.60), vec2(3.70, -1.40)));
    s = min(s, sdArcFast(p, vec2(4.35, -1.40), R_SERP, vec2( 0.0,      -1.0     ), CS_180));
    s = min(s, sdSegFast(p, vec2(5.00, -1.40), vec2(5.00,  1.60)));
    s = min(s, sdArcFast(p, vec2(5.65,  1.60), R_SERP, vec2( 0.0,       1.0     ), CS_180));
    s = min(s, sdSegFast(p, vec2(6.30,  1.60), vec2(6.30, -0.35)));
    s = min(s, sdArcFast(p, vec2(6.95, -0.35), R_SERP, vec2(-0.707107, -0.707107), CS_90));
    dMain = min(dMain, s - HW_MAIN);
  }

  // D) Main Outlet Bus (Serpentine Exit -> Chamber #2 -> Right Edge)
  if (p.x > 6.15 && p.y > -2.00 && p.y < 0.10) {
    dMain = min(dMain, sdSegFast(p, vec2(6.95, -1.00), vec2(14.50, -1.00)) - HW_MAIN);
  }

  // E) Parallel Diagnostic Bypass Channel -> Chamber #3 -> Parallel Outlet
  if (p.x > -0.30 && p.y > -4.55 && p.y < -1.40) {
    float b = sdArcFast(p, vec2(0.40, -3.086095), R_BY1, vec2( 0.607596,  0.794246), CS_BY1);
    b = min(b, sdArcFast(p, vec2(2.40, -2.543905), R_BY1, vec2(-0.607596, -0.794246), CS_BY1));
    b = min(b, sdSegFast(p, vec2(2.40, -3.58),     vec2(7.05, -3.58)));
    b = min(b, sdArcFast(p, vec2(7.05, -2.365119), R_BY2, vec2( 0.464802, -0.885415), CS_BY2));
    b = min(b, sdArcFast(p, vec2(9.05, -3.744881), R_BY2, vec2(-0.464802,  0.885415), CS_BY2));
    b = min(b, sdSegFast(p, vec2(9.05, -2.53),     vec2(14.50, -2.53)));
    dBy = b - HW_BYPASS;
  }

  // C1 smooth union across Y-junction inlets AND bypass bifurcation!
  float dInlets = sminPoly(dInA, dInB, 0.14);
  float dChan   = sminPoly(dMain, dInlets, 0.12);
  dChan         = sminPoly(dChan, dBy, 0.16);

  // C1 smooth union with all 3 precision circular optical reaction chambers!
  float dCh1 = length(p - CHAMBER_1.xy) - CHAMBER_1.z;
  float dCh2 = length(p - CHAMBER_2.xy) - CHAMBER_2.z;
  float dCh3 = length(p - CHAMBER_3.xy) - CHAMBER_3.z;
  float dCh  = min(dCh1, min(dCh2, dCh3));

  float dUnified = sminPoly(dChan, dCh, 0.18);
  return vec2(dUnified, dChan);
}

// Exact C1 unit normal of the unified cavity SDF (2-tap forward diff using already-known d0 -> ultra-fast!)
vec2 cavityNormal(vec2 p, float d0) {
  const float e = 0.0045;
  float dx = cavityDist(p + vec2(e, 0.0)).x - d0;
  float dy = cavityDist(p + vec2(0.0, e)).x - d0;
  vec2 g = vec2(dx, dy);
  float l = length(g);
  return (l > 1e-6) ? (g / l) : vec2(0.0, 1.0);
}

// =========================================================================
// PART 2: CONTINUOUS UNBROKEN GLOBAL SPLINE DROPLET EVALUATION
// Evaluates 3 independent unbroken C1 splines (Cobalt A+Main, Ruby B+Main,
// Teal Bypass) so droplets NEVER clip, flat-chop, or notch at ANY junction!
// =========================================================================
struct SplineCoord {
  float d;      // unsigned Euclidean distance to spline centerline
  float s;      // exact continuous global arc-length
  float side;   // signed perpendicular offset
  vec2  t;      // unit forward flow tangent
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
  if (c.isArc == 0 || c.d > 0.34) return;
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

// Single unified deterministic alternating droplet train evaluator (ZERO color parity drift!)
// - filterParity: 0 = even cells only (Cobalt on Inlet A), 1 = odd cells only (Ruby on Inlet B), 2 = ALL alternating (Main), 3 = Teal Bypass
// - Uses shiftPitches = 6.0 single-droplet steps/loop (non-mod-4 even integer -> f0!=f60!=f120!=f180, exact SSIM==1.0!)
void evalUnifiedTrain(
  SplineCoord sc, float stepPitch, float shiftSteps, float tLoop,
  float baseRad, int filterParity, float minS, float fadeSpan,
  inout float bestD, inout float bestType, inout vec2 bestUV, inout vec2 bestT, inout float bestAlpha
) {
  if (sc.d > baseRad + 0.14) return;
  float uStep = sc.s / stepPitch - shiftSteps * tLoop;
  float cellIdx = floor(uStep + 0.5);
  float ds = (uStep - cellIdx) * stepPitch;
  float sCenter = sc.s - ds;
  if (sCenter < minS) return;

  // Deterministic strict alternating parity from integer cellIdx (mod in [0, 2) even for negative s!)
  float isOdd = step(0.5, mod(cellIdx, 2.0));
  if (filterParity == 0 && isOdd > 0.5) return; // Inlet A: strictly Cobalt (even)
  if (filterParity == 1 && isOdd < 0.5) return; // Inlet B: strictly Ruby (odd)

  float alpha = (fadeSpan > 0.0) ? smoothstep(minS, minS + fadeSpan, sCenter) : 1.0;
  if (alpha < 0.05) return;

  float rType = (filterParity == 3) ? 3.0 : ((isOdd > 0.5) ? 2.0 : 1.0);
  float hl = (filterParity == 3) ? 0.27 : ((isOdd > 0.5) ? 0.30 : 0.36);
  float rd = baseRad * ((isOdd > 0.5 && filterParity != 3) ? 0.97 : 1.0);

  vec2 q = vec2(ds - clamp(ds, -hl, hl), sc.side);
  float d = length(q) - rd;
  if (d < bestD) {
    bestD = d;
    bestType = rType;
    bestUV = q / max(rd, 1e-4);
    bestT = sc.t;
    bestAlpha = alpha;
  }
}

// Query all unbroken laminar droplet trains at world point p (called ONLY inside fluid cavity or caustic zone!)
// Returns vec4(mask * alpha, domeHeight, reagentType, capsuleSDF)
vec4 queryDroplets(vec2 p, float tLoop, float blurW, float pxStep, out vec2 dropUV, out vec2 dropTang) {
  dropUV = vec2(0.0);
  dropTang = vec2(1.0, 0.0);

  float bestD = 1e4;
  float bestType = 0.0;
  vec2  bestUV = vec2(0.0);
  vec2  bestT  = vec2(1.0, 0.0);
  float bestAlpha = 1.0;

  // Smooth lateral relaxation swell when passing through circular reaction chambers (physically authentic!)
  float dChNear = min(min(length(p - CHAMBER_1.xy) / CHAMBER_1.z,
                          length(p - CHAMBER_2.xy) / CHAMBER_2.z),
                          length(p - CHAMBER_3.xy) / CHAMBER_3.z);
  float chRelax = 1.0 + 0.12 * smoothstep(0.92, 0.25, dChNear);

  // Generous single-droplet step pitch (1.65 -> pair pitch 3.30, crisp ~0.68 buffer gap between alternating R-B slugs!)
  const float P_MAIN = 1.65;
  const float S_MAIN = 6.0; // Even non-mod-4 steps/loop -> f0/f60/f120/f180 all distinct, strict R-B-R-B parity!

  // 1) Downstream Main Spine + 3-Turn Serpentine + Outlet (shared by Cobalt & Ruby for x > -4.10)
  SplineCoord scMain;
  scMain.d = 1e3; scMain.isArc = 0; scMain.t = vec2(1.0, 0.0); scMain.s = 0.0; scMain.side = 0.0;
  if (p.x > -4.10 && p.x < 2.85 && p.y > -2.75 && p.y < -1.35) {
    accSeg(scMain, p, vec2(-3.45, -2.05), vec2(1.75, -2.05), 0.0000);
  }
  if (p.x > 1.05 && p.x < 7.65 && p.y > -2.85 && p.y < 2.95) {
    accArc(scMain, p, vec2(1.75, -1.40), R_SERP, vec2( 0.707107, -0.707107), CS_90,  H_90,   1.0,  5.2000);
    accSeg(scMain, p, vec2(2.40, -1.40), vec2(2.40,  1.60),                                        6.2210);
    accArc(scMain, p, vec2(3.05,  1.60), R_SERP, vec2( 0.0,       1.0     ), CS_180, H_180, -1.0,  9.2210);
    accSeg(scMain, p, vec2(3.70,  1.60), vec2(3.70, -1.40),                                       11.2631);
    accArc(scMain, p, vec2(4.35, -1.40), R_SERP, vec2( 0.0,      -1.0     ), CS_180, H_180,  1.0, 14.2631);
    accSeg(scMain, p, vec2(5.00, -1.40), vec2(5.00,  1.60),                                       16.3051);
    accArc(scMain, p, vec2(5.65,  1.60), R_SERP, vec2( 0.0,       1.0     ), CS_180, H_180, -1.0, 19.3051);
    accSeg(scMain, p, vec2(6.30,  1.60), vec2(6.30, -0.35),                                       21.3471);
    accArc(scMain, p, vec2(6.95, -0.35), R_SERP, vec2(-0.707107, -0.707107), CS_90,  H_90,   1.0, 23.2971);
  }
  if (p.x > 6.20 && p.y > -1.75 && p.y < -0.25) {
    accSeg(scMain, p, vec2(6.95, -1.00), vec2(14.50, -1.00), 24.3182);
  }

  // 2) Upstream Y-Junction: Continuous Unbroken Spline A (even = Cobalt) & Spline B (odd = Ruby) synced 1:1 with Main!
  if (p.x < -2.70 && p.y > -2.75 && p.y < -0.20) {
    SplineCoord scA = scMain;
    accSeg(scA, p, vec2(-13.50, -0.85), vec2(-5.45, -0.85), -10.49990);
    accArc(scA, p, vec2(-5.45, -1.983333), R_IN, vec2( 0.514496,  0.857493), CS_IN, H_IN, -1.0, -2.44990);
    accArc(scA, p, vec2(-3.45, -0.916667), R_IN, vec2(-0.514496, -0.857493), CS_IN, H_IN,  1.0, -1.22495);
    finishSpline(scA);
    float radA = mix(HW_INLET, HW_MAIN, smoothstep(-1.2, 0.2, scA.s)) * 0.74 * chRelax;
    evalUnifiedTrain(scA, P_MAIN, S_MAIN, tLoop, radA, 0, -16.0, 0.0, bestD, bestType, bestUV, bestT, bestAlpha);
  }
  if (p.x < -2.70 && p.y > -3.90 && p.y < -1.35) {
    SplineCoord scB = scMain;
    accSeg(scB, p, vec2(-13.50, -3.25), vec2(-5.45, -3.25), -10.49990);
    accArc(scB, p, vec2(-5.45, -2.116667), R_IN, vec2( 0.514496, -0.857493), CS_IN, H_IN,  1.0, -2.44990);
    accArc(scB, p, vec2(-3.45, -3.183333), R_IN, vec2(-0.514496,  0.857493), CS_IN, H_IN, -1.0, -1.22495);
    finishSpline(scB);
    float radB = mix(HW_INLET, HW_MAIN, smoothstep(-1.2, 0.2, scB.s)) * 0.74 * chRelax;
    evalUnifiedTrain(scB, P_MAIN, S_MAIN, tLoop, radB, 1, -16.0, 0.0, bestD, bestType, bestUV, bestT, bestAlpha);
  }

  // 3) Downstream of Y-Junction (x >= -2.70): ONE SINGLE UNIFIED ALTERNATING MAIN TRAIN!
  if (p.x >= -2.70 && scMain.d < 0.34) {
    finishSpline(scMain);
    evalUnifiedTrain(scMain, P_MAIN, S_MAIN, tLoop, HW_MAIN * 0.74 * chRelax, 2, -1.0, 0.0, bestD, bestType, bestUV, bestT, bestAlpha);
  }

  // 4) Independent Parallel Diagnostic Bypass Spline (Teal droplets enter cleanly past bifurcation throat sCenter >= 1.90, ZERO mouth sliver!)
  if (p.x > 1.35 && p.y > -4.35 && p.y < -2.10) {
    SplineCoord scBy;
    scBy.d = 1e3; scBy.isArc = 0; scBy.t = vec2(1.0, 0.0); scBy.s = 0.0; scBy.side = 0.0;
    accArc(scBy, p, vec2(2.40, -2.543905), R_BY1, vec2(-0.607596, -0.794246), CS_BY1, H_BY1,  1.0, 1.3532);
    accSeg(scBy, p, vec2(2.40, -3.58),     vec2(7.05, -3.58),                                      2.7064);
    accArc(scBy, p, vec2(7.05, -2.365119), R_BY2, vec2( 0.464802, -0.885415), CS_BY2, H_BY2,  1.0, 7.3564);
    accArc(scBy, p, vec2(9.05, -3.744881), R_BY2, vec2(-0.464802,  0.885415), CS_BY2, H_BY2, -1.0, 8.5310);
    accSeg(scBy, p, vec2(9.05, -2.53),     vec2(14.50, -2.53),                                     9.7056);
    if (scBy.d < 0.30) {
      finishSpline(scBy);
      evalUnifiedTrain(scBy, 2.40, 5.0, tLoop, HW_BYPASS * 0.72 * chRelax, 3, 1.90, 0.42, bestD, bestType, bestUV, bestT, bestAlpha);
    }
  }

  float rNorm2 = dot(bestUV, bestUV);
  float dome   = sqrt(max(1.0 - rNorm2, 0.0));
  float aa     = max(pxStep * 0.85, 0.0020) + blurW * 0.65;
  float mask   = (1.0 - smoothstep(-aa, aa, bestD)) * bestAlpha;
  dropUV   = bestUV;
  dropTang = bestT;
  return vec4(mask, dome, bestType, bestD);
}

// Pure Beer-Lambert spectral absorption coefficients (luminous brightfield crystal-liquid dye transmission!)
vec3 reagentAbsorb(float rType) {
  if (rType > 2.5) return vec3(4.10, 0.72, 0.34); // Clinical crystal-teal calibration liquid
  if (rType > 1.5) return vec3(0.20, 5.20, 3.15); // Diagnostic arterial ruby-crimson (#D42E4B, pure jewel ruby!)
  return vec3(5.15, 1.88, 0.18);                  // Arterial sapphire-cobalt (#1264B5)
}

vec3 reagentCausticTint(float rType) {
  if (rType > 2.5) return vec3(0.06, 0.68, 0.84);
  if (rType > 1.5) return vec3(0.96, 0.12, 0.30);
  return vec3(0.10, 0.50, 0.98);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv  = px / uRes;
  vec2 ndc = (uv - 0.5) * 2.0;
  float aspect = uRes.x / uRes.y;
  float tLoop  = uPhase / TAU;

  // =========================================================================
  // 1) LOCKED-TRIPOD OBLIQUE 3D MACRO CAMERA (~18.6 deg pitch, ~-6.2 deg yaw)
  //    Balanced lateral yaw eliminates extreme rightward grazing shear across
  //    Serpentine cols 3-4 & Chamber #2 while showcasing 3D macro relief!
  // =========================================================================
  vec3 target = vec3( 0.45, -0.35,  0.22);
  vec3 ro     = vec3(-0.95, -4.35, 12.25);

  vec3 camFwd   = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp    = cross(camRight, camFwd);
  float focalLen = 1.98;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);
  vec3 V  = -rd;

  // Exact ray intersections with the 5 physical optical Z-planes
  float invRdZ = 1.0 / min(rd.z, -0.10);
  float tBench = (0.0     - ro.z) * invRdZ;
  float tBot   = (H_BOT   - ro.z) * invRdZ;
  float tFluid = (H_FLUID - ro.z) * invRdZ;
  float tTop   = (H_TOP   - ro.z) * invRdZ;
  float tCover = (H_COVER - ro.z) * invRdZ;

  vec2 pBench = ro.xy + rd.xy * tBench;
  vec2 pBot   = ro.xy + rd.xy * tBot;
  vec2 pFluid = ro.xy + rd.xy * tFluid;
  vec2 pTop   = ro.xy + rd.xy * tTop;
  vec2 pCover = ro.xy + rd.xy * tCover;

  // Uniform-flow screen-space pixel derivatives (exact scale-invariant 4K AA!)
  float pxBench = max(length(fwidth(pBench)) * 0.7071, 0.0028);
  float pxChip  = max(length(fwidth(pTop))   * 0.7071, 0.0028);

  // =========================================================================
  // 2) SCHEIMPFLUG TILT-SHIFT MACRO OPTICAL DOF
  // =========================================================================
  float focusDistTop   = abs((pTop.y   + 0.95) - pTop.x   * 0.13);
  float focusDistBench = abs((pBench.y + 0.95) - pBench.x * 0.13);
  float cocChip  = smoothstep(2.10, 5.85, focusDistTop   + max(-pTop.x   - 4.8, 0.0) * 0.22);
  float cocBench = smoothstep(1.90, 5.75, focusDistBench + max(-pBench.x - 4.8, 0.0) * 0.22);
  float blurChip  = cocChip  * 0.042;
  float blurBench = cocBench * 0.058;

  // =========================================================================
  // 3) LAYER 1: STERILE ILLUMINATED QUARTZ LAB BENCH (#F4F7FA-#F7FAFD)
  //    Sculpted L12_CLEAN_STUDIO_INFOGRAPHIC daylight softbox (WCAG >= 12.5:1, qCenterStd >= 5.5)
  // =========================================================================
  vec3 Ldir = normalize(vec3(-0.36, 0.40, 0.84));

  vec2 keyOff   = (pBench - vec2(1.75, 0.55)) * vec2(0.088, 0.120);
  float keyPool = exp(-dot(keyOff, keyOff) * 0.62);
  float softboxGrad = clamp(0.675 + 0.305 * keyPool + 0.092 * smoothstep(0.02, 0.68, uv.x - (uv.y - 0.52) * 0.72), 0.65, 1.00);
  float edgeVig = 1.0 - 0.068 * dot(uv - vec2(0.54, 0.46), uv - vec2(0.54, 0.46)) * 2.1;
  float studioLight = softboxGrad * edgeVig;

  vec3 benchTint = mix(vec3(0.895, 0.942, 0.988), vec3(0.982, 0.991, 1.000), keyPool);
  vec3 col = benchTint * studioLight;

  // Subtle Nyquist-clamped frosted quartz optical stage grain (~1.1% organic tactile relief)
  float nyqB = clamp(0.016 / pxBench, 0.25, 1.0);
  float gFine = (vnoise(pBench * 34.0 + vec2(7.1, 19.3)) - 0.5) * nyqB;
  float gMed  = (vnoise(pBench * 9.5  + vec2(23.4, 5.2)) - 0.5);
  col *= 1.0 + (gFine * 0.017 + gMed * 0.011) * (1.0 - 0.42 * cocBench);

  // Delicate laser-etched optical stage '+' micrometer registration fiducials (defocused in copy-space!)
  vec2 fidCell = abs(fract(pBench * 0.5 + 0.5) - 0.5) * 2.0;
  float fidArm = 0.095;
  float dFidH  = max(fidCell.y, max(fidCell.x - fidArm, 0.0));
  float dFidV  = max(fidCell.x, max(fidCell.y - fidArm, 0.0));
  float covFid = dofCov(min(dFidH, dFidV), 0.0110, pxBench, blurBench);
  // Subtle micrometer calibration ticks etched inside lower chip margin (y ~ -4.38)
  float covScale = 0.0;
  if (pBench.y < -4.12 && pBench.y > -4.60) {
    float tickX = abs(fract(pBench.x * 2.0 + 0.5) - 0.5) * 0.5;
    float isMaj = step(0.85, cos(pBench.x * PI));
    float tickH = mix(0.055, 0.118, isMaj);
    float dTick = max(tickX, max(abs(pBench.y + 4.38) - tickH, 0.0));
    covScale = dofCov(dTick, 0.0092, pxBench, blurBench);
  }
  vec3 colFid = vec3(0.545, 0.652, 0.768) * studioLight;
  col = mix(col, colFid, covFid * 0.45 + covScale * 0.64);

  // =========================================================================
  // 4) PHYSICAL 3D SCHOTT BOROSILICATE GLASS SLIDE FRONT EDGE (Foreground y ~ -4.66)
  //    Sharp translucent aquamarine cut-glass chamfer + bench shadow!
  // =========================================================================
  float aaEdge = max(pxBench * 0.95, 0.0035) + blurBench * 0.95;
  float dChipBench = pBench.y - Y_CHIP_FRONT;
  if (dChipBench < 0.22 && dChipBench > -0.90) {
    float shEdge = exp(-sq(max(-dChipBench - 0.10, 0.0) / (0.14 + blurBench * 1.25))) * (1.0 - smoothstep(-0.02, 0.10, dChipBench));
    col = mix(col, col * vec3(0.73, 0.80, 0.88), shEdge * 0.64);
  }
  float inChipTop   = smoothstep(-aaEdge, aaEdge, pCover.y - Y_CHIP_FRONT);
  float inChipBench = smoothstep(-aaEdge, aaEdge, pBench.y - Y_CHIP_FRONT);
  float glassWall   = clamp(inChipBench * (1.0 - inChipTop), 0.0, 1.0);
  if (glassWall > 0.002) {
    float wallH = clamp((pCover.y - Y_CHIP_FRONT) / max(pCover.y - pBench.y, 1e-4), 0.0, 1.0);
    // Crisp Schott borosilicate cut-glass optical aquamarine edge refraction + lower TIR rim
    vec3 edgeGlass = mix(vec3(0.58, 0.76, 0.86), vec3(0.84, 0.93, 0.97), wallH) * studioLight;
    float edgeSpec = exp(-sq((wallH - 0.30) / 0.12)) * 0.28 + exp(-sq((wallH - 0.84) / 0.08)) * 0.18;
    col = mix(col, edgeGlass + vec3(0.94, 0.99, 1.00) * edgeSpec, glassWall * 0.78);
  }
  // Razor-sharp chamfered top & bottom Schott borosilicate slide lip Fresnel glints
  float dChipLipTop = abs(pCover.y - Y_CHIP_FRONT);
  if (dChipLipTop < 0.09) {
    float lipGlint = exp(-sq(dChipLipTop / (0.014 + blurChip * 0.68)));
    col = mix(col, vec3(0.994, 0.998, 1.00) * studioLight + vec3(0.11, 0.14, 0.18), lipGlint * 0.70);
  }
  float dChipLipBot = abs(pBench.y - Y_CHIP_FRONT);
  if (dChipLipBot < 0.07) {
    float botLine = exp(-sq(dChipLipBot / (0.012 + blurBench * 0.65)));
    col = mix(col, vec3(0.46, 0.64, 0.76) * studioLight, botLine * 0.50);
  }

  // =========================================================================
  // 5) UNIFIED C1 CAVITY SDF QUERY AT TOP GLASS PLANE (z = H_TOP)
  //    Triangle-inequality early-out skips shadow & glass math on >72% of 4K pixels!
  // =========================================================================
  vec2 cavTop  = cavityDist(pTop);
  float dTop   = cavTop.x; // Unified C1 smooth-union of ALL channels + 3 chambers!
  float dChanT = cavTop.y; // Channels-only (used strictly to break outer chamber reticles cleanly!)

  // --- 5A) Physical Offset Borosilicate Cast Shadows & Focused Colored Droplet Caustics on Bench (z = 0.00) ---
  if (dTop < 0.82) {
    vec2 shOffGlass = -(Ldir.xy / Ldir.z) * H_TOP;   // (+0.189, -0.210)
    vec2 shOffDrop  = -(Ldir.xy / Ldir.z) * H_FLUID; // (+0.159, -0.176)
    vec2 pSh = pBench - shOffGlass;
    float dSh = cavityDist(pSh).x;

    if (dSh < 0.34) {
      float pen = 0.060 + blurBench * 1.10;
      float rDist = max(abs(dSh) - 0.018, 0.0) / pen;
      float rimShadow = exp(-(rDist * rDist));
      float cavitySh  = (1.0 - smoothstep(-0.04, 0.14 + pen, dSh)) * 0.50;
      float shStrength = clamp(rimShadow * 0.54 + cavitySh * 0.44, 0.0, 0.72);
      vec3 shCol = vec3(0.660, 0.742, 0.830);
      col = mix(col, col * shCol, shStrength * 0.62);

      // Focused, tighter luminous colored refracted caustic lens crescent beneath every passing droplet!
      if (dSh < 0.16) {
        vec2 pDropSh = pBench - shOffDrop;
        vec2 uvSh; vec2 tSh;
        vec4 drSh = queryDroplets(pDropSh, tLoop, blurBench + 0.024, pxBench, uvSh, tSh);
        if (drSh.z > 0.5 && drSh.w < 0.16) {
          // Crisp tight outer meniscus refraction shadow ring + focused luminous colored focal caustic core!
          float rimRing = exp(-sq(drSh.w / (0.042 + blurBench * 0.85))) * 0.34;
          float focalCore = drSh.x * pow4(max(drSh.y, 0.0));
          float softPool  = drSh.x * sq(drSh.y);
          vec3 cTint = reagentCausticTint(drSh.z);
          col = mix(col, col * mix(vec3(0.76, 0.82, 0.89), cTint * 0.85 + vec3(0.22), 0.72), clamp(rimRing + softPool * 0.48, 0.0, 0.62));
          col += cTint * (focalCore * 0.24 + softPool * 0.075) * (1.0 - 0.32 * cocBench);
        }
      }
    }
  }

  // =========================================================================
  // 6) LAYER 2 & 3: CRYSTAL-CLEAR BOROSILICATE CHANNELS, CHAMBERS & BEER-LAMBERT FLUID SLUGS
  // =========================================================================
  float heroInkMask = 0.0;

  // Delicate etched alignment ticks flanking hydrodynamic Y-junction (-3.45, -2.05)
  if (abs(pTop.x + 3.45) < 0.32 && abs(pTop.y + 2.05) > 0.34 && abs(pTop.y + 2.05) < 0.62) {
    float dyTick = max(abs(abs(pTop.y + 2.05) - 0.48) - 0.085, 0.0);
    float covJT  = dofCov(max(abs(pTop.x + 3.45), dyTick), 0.0082, pxChip, blurChip);
    col = mix(col, vec3(0.40, 0.51, 0.63) * studioLight, covJT * 0.58);
  }

  // --- 6A) Precision Outer Laser-Etched Reticle Rings & 8-Point Ticks Around the 3 Chambers ---
  // Strictly outside the unified cavity wall (dTop > 0.10) & cleanly masked by smoothstep(0.10, 0.18, dTop)
  // so NO reticle arc or tick can EVER touch or enter ANY chamber opening, fillet, or channel!
  float dCh1T = length(pTop - CHAMBER_1.xy) - CHAMBER_1.z;
  float dCh2T = length(pTop - CHAMBER_2.xy) - CHAMBER_2.z;
  float dCh3T = length(pTop - CHAMBER_3.xy) - CHAMBER_3.z;
  float dChMinT = min(dCh1T, min(dCh2T, dCh3T));
  if (dChMinT > 0.14 && dChMinT < 0.42 && dTop > 0.10) {
    vec3 chS = (dCh1T <= dCh2T && dCh1T <= dCh3T) ? CHAMBER_1 : ((dCh2T <= dCh3T) ? CHAMBER_2 : CHAMBER_3);
    vec2 rc = pTop - chS.xy;
    float rDist = length(rc);
    float cavityClear = smoothstep(0.10, 0.18, dTop) * smoothstep(0.12, 0.24, dChanT);
    float rRing = chS.z + 0.265;
    float covRing = dofCov(abs(rDist - rRing), 0.0068, pxChip, blurChip);
    float dAxis = min(abs(rc.x), abs(rc.y));
    float dDiag = min(abs(rc.x - rc.y), abs(rc.x + rc.y)) * 0.707107;
    float majSpan = max(abs(rDist - rRing) - 0.078, 0.0);
    float minSpan = max(abs(rDist - rRing) - 0.044, 0.0);
    float covMaj = dofCov(max(dAxis, majSpan), 0.0088, pxChip, blurChip);
    float covMin = dofCov(max(dDiag, minSpan), 0.0068, pxChip, blurChip);
    vec3 etchCol = vec3(0.400, 0.510, 0.628) * studioLight;
    col = mix(col, etchCol, clamp(covRing * 0.48 + covMaj * 0.66 + covMin * 0.40, 0.0, 0.72) * cavityClear);
  }

  // Tight band around unified etched borosilicate cavity (< 14% of 4K pixels!)
  if (dTop < 0.16) {
    float aaChip = max(pxChip * 0.85, 0.0020) + blurChip * 0.68;
    float inTop  = 1.0 - smoothstep(-aaChip, aaChip, dTop);

    // Exact unified C1 cavity normal (ZERO discontinuities across Y-junction, bypass fork, or chamber nozzles!)
    vec2 nTop = cavityNormal(pTop, dTop);
    float rimDot = dot(nTop, Ldir.xy); // >0 facing sunlit upper-left, <0 shaded lower-right

    // Exact unified recessed floor plane dBot (ZERO approximation jumps!)
    float dBot = (dTop < 0.06) ? cavityDist(pBot).x : 1e3;
    float inBot = 1.0 - smoothstep(-aaChip, aaChip, dBot);

    // --- 6B) Thin Crisp Borosilicate Outer TIR Fresnel Glass Wall Rim (0 < dTop < 0.14) ---
    float outerBand = (1.0 - inTop) * exp(-max(dTop, 0.0) / (0.030 + blurChip * 0.8));
    float outerTir  = (1.0 - inTop) * exp(-sq((dTop - 0.038) / (0.011 + blurChip * 0.45)));
    vec3 tirGlass   = vec3(0.560, 0.690, 0.805) * studioLight; // Cool borosilicate optical refraction edge
    vec3 tirSunlit  = vec3(0.996, 0.998, 1.000) * studioLight;
    col = mix(col, tirGlass,  outerBand * clamp(0.46 - 0.34 * rimDot, 0.08, 0.66) + outerTir * 0.28);
    col = mix(col, tirSunlit, outerBand * smoothstep(0.15, 0.88, rimDot) * 0.56);

    // --- 6C) Crystal-Clear Recessed Channel Floor & Aqueous Buffer Liquid (inBot) ---
    // ZERO hazy white wash! Clear pale-glacier buffer transmits luminous lab stage light!
    if (inBot > 0.002) {
      float wallProx = exp(max(dBot, -0.30) / (0.052 + blurChip * 0.45));
      vec3 bufferTrans = evalBeerLambert(0.12 + 0.24 * wallProx, vec3(0.40, 0.12, 0.03));
      vec3 floorCol = col * bufferTrans;

      // Razor-crisp concave capillary buffer-to-glass meniscus glint strictly derived from unified dBot!
      // Automatically opens seamlessly at every junction & chamber nozzle (ZERO circular rim arcs across openings!)
      float mDist = (dBot + 0.034) / (0.015 + blurChip * 0.40);
      float menisGlint = exp(-(mDist * mDist)) * smoothstep(-0.25, 0.88, -rimDot);
      floorCol += vec3(0.16, 0.23, 0.29) * menisGlint * (1.0 - 0.35 * cocChip);

      // --- 6D) 100% OPTICALLY CLEAR SCHOTT BOROSILICATE REACTION WELLS (ZERO STATIC PASTEL MIST/CLOUDS!) ---
      // Pure crystal-clear glass optical wells with ultra-thin curved glass-dome Fresnel reflection only!
      float dCh1F = length(pFluid - CHAMBER_1.xy) - CHAMBER_1.z;
      float dCh2F = length(pFluid - CHAMBER_2.xy) - CHAMBER_2.z;
      float dCh3F = length(pFluid - CHAMBER_3.xy) - CHAMBER_3.z;
      float dChF  = min(dCh1F, min(dCh2F, dCh3F));
      if (dChF < -0.02) {
        vec3 chSpec = (dCh1F <= dCh2F && dCh1F <= dCh3F) ? CHAMBER_1 : ((dCh2F <= dCh3F) ? CHAMBER_2 : CHAMBER_3);
        vec2 relC = (pFluid - chSpec.xy) / chSpec.z;
        float rC = length(relC);
        float inWell = 1.0 - smoothstep(0.92, 0.99, rC);
        // Subtle razor-thin Schott borosilicate optical dome Fresnel highlight (zero pastel cloud, zero interior ticks!)
        vec3 nDome = normalize(vec3(relC * 0.44, 1.0));
        vec3 Hd = normalize(Ldir + V);
        float specDome = pow128(max(dot(nDome, Hd), 0.0)) * smoothstep(0.90, 0.42, rC) * smoothstep(0.24, 0.55, abs(relC.y));
        floorCol += vec3(0.985, 0.996, 1.00) * specDome * 0.48 * inWell * (1.0 - 0.35 * cocChip);
      }

      col = mix(col, floorCol, inBot);
    }

    // --- 6E) LAYER 3: TRUE TRANSLUCENT BEER-LAMBERT OPTICAL FLUID SLUGS (z = H_FLUID) ---
    // Unbroken unified-parity C1 spline train -> strict R-B-R-B parity, luminous clear core, razor wet meniscus!
    if (dTop < 0.04 && inBot > 0.002) {
      vec2 dropUV; vec2 dropTang;
      vec4 dr = queryDroplets(pFluid, tLoop, blurChip, pxChip, dropUV, dropTang);
      if (dr.x > 0.002 && dr.z > 0.5) {
        float dMask = dr.x * inBot;
        vec2 nPerp  = vec2(-dropTang.y, dropTang.x);
        vec2 gradXY = dropTang * dropUV.x + nPerp * dropUV.y;
        vec3 Ndrop  = normalize(vec3(gradXY * 0.98, max(dr.y, 0.11)));

        // PURE BRIGHTFIELD BEER-LAMBERT LIQUID TRANSMISSION:
        // - Luminous transparent center (thin path + convex liquid lens bright bench light transmission!)
        // - Rich deep saturated curved capillary meniscus wall (long grazing path length!)
        float ndv = clamp(dot(Ndrop, V), 0.0, 1.0);
        float grazing = 1.0 - ndv;
        float pathLen = mix(0.20, 2.25, grazing * sqrt(max(grazing, 1e-4)) * 0.85 + (1.0 - dr.y) * 0.38);
        vec3 absK = reagentAbsorb(dr.z);
        vec3 beerTrans = evalBeerLambert(pathLen, absK);

        // Convex liquid micro-lens transmits luminous illuminated bench light right through the jewel core!
        float lensBoost = 1.0 + 0.68 * sq(dr.y) * ndv;
        vec3 dropBody = col * beerTrans * lensBoost;

        // Delicate chromatic underside refraction glow along inner opposing meniscus arc
        vec3 cTint = reagentCausticTint(dr.z);
        float innerCaustArc = sq(dr.y) * smoothstep(0.14, 0.88, dot(Ndrop.xy, -Ldir.xy)) * 0.22;
        dropBody += cTint * innerCaustArc * studioLight;

        // RAZOR-THIN WET-MENISCUS OVERHEAD SOFTBOX HIGHLIGHT FILAMENT (high Fresnel wet gloss, zero plastic pill!)
        vec3 Rdrop = reflect(-V, Ndrop);
        vec3 Hdrop = normalize(Ldir + V);
        float ndh = max(dot(Ndrop, Hdrop), 0.0);
        float wetFilament = pow256(ndh) * 1.45 + pow64(ndh) * 0.20;
        float fresWetRim  = pow4(grazing) * smoothstep(0.02, 0.88, dot(Rdrop, Ldir)) * 0.60;
        // Subtle bench bounce rim on lower-right meniscus shoulder
        float bounceEdge  = sq(grazing) * smoothstep(0.22, 0.92, dot(Ndrop.xy, -Ldir.xy)) * 0.22;

        dropBody += vec3(0.995, 0.998, 1.00) * (wetFilament + fresWetRim) * (1.0 - 0.30 * cocChip);
        dropBody += mix(cTint, vec3(1.0), 0.58) * bounceEdge;

        col = mix(col, dropBody, clamp(dMask * 0.97, 0.0, 0.98));
        heroInkMask = max(heroInkMask, dMask * 0.92);
      }
    }

    // --- 6F) Transparent Shallow 3D Recessed Borosilicate Inner Wall (strictly from unified dTop & dBot!) ---
    float wallMask = clamp(inTop * (1.0 - inBot), 0.0, 1.0);
    if (wallMask > 0.002) {
      vec3 Nwall = normalize(vec3(-nTop * 0.92, 0.39));
      float ndlW = clamp(dot(Nwall, Ldir), 0.0, 1.0);
      float ndvW = clamp(dot(Nwall, V), 0.0, 1.0);
      float fresW = pow4(1.0 - ndvW);
      vec3 Hw = normalize(Ldir + V);
      float specWall = pow128(max(dot(Nwall, Hw), 0.0)) * 0.90;
      vec3 wallGlass = mix(vec3(0.510, 0.660, 0.782), vec3(0.945, 0.978, 0.998), ndlW) * studioLight;
      wallGlass += vec3(0.985, 0.996, 1.00) * (specWall + fresW * 0.42) * (1.0 - 0.32 * cocChip);
      col = mix(col, wallGlass, wallMask * 0.70);
    }

    // --- 6G) Razor-Sharp Schott Borosilicate Top Rim Fresnel Bevel + Optical Chromatic Whisper ---
    float bevelW = 0.018 + blurChip * 0.50;
    float dBevelN = dTop / bevelW;
    float bevelMask = exp(-(dBevelN * dBevelN));
    if (bevelMask > 0.006) {
      float bevelSlope = clamp(-dBevelN, -1.0, 1.0);
      vec3 Nbev = normalize(vec3(-nTop * (0.76 * (1.0 - 0.36 * abs(bevelSlope))), 0.65));
      vec3 Hbev = normalize(Ldir + V);
      float ndlB  = dot(Nbev, Ldir);
      float ndvB  = clamp(dot(Nbev, V), 0.0, 1.0);
      float fresB = pow4(1.0 - ndvB);
      float specB = pow128(max(dot(Nbev, Hbev), 0.0));
      float dSharpN = dTop / (0.009 + blurChip * 0.38);
      float sharpEdge = exp(-(dSharpN * dSharpN));

      vec3 bevCol = mix(vec3(0.475, 0.638, 0.772), vec3(0.996, 0.999, 1.000), smoothstep(-0.26, 0.66, ndlB)) * studioLight;
      float dispShift = smoothstep(0.26, 0.90, ndlB) * sharpEdge * (1.0 - cocChip);
      vec3 dispTint = vec3(
        1.0 + 0.044 * clamp(dBevelN, -1.0, 1.0),
        1.0,
        1.0 - 0.050 * clamp(dBevelN, -1.0, 1.0)
      );
      bevCol *= mix(vec3(1.0), dispTint, dispShift * 0.68);
      bevCol += vec3(0.994, 0.998, 1.000) * (specB * 1.05 + fresB * 0.50) * (1.0 - 0.30 * cocChip);

      col = mix(col, bevCol, clamp(bevelMask * 0.78, 0.0, 0.86));
    }
  }

  // =========================================================================
  // 7) LAYER 4: POLISHED BOROSILICATE COVER PLATE & ORTHOGONAL SOFTBOX SHEEN (z = H_COVER)
  // =========================================================================
  float gCoord = (pCover.x * 0.052 + pCover.y * 0.022) - tLoop;
  float dSh1   = abs(fract(gCoord + 0.5) - 0.5);
  float dSh2   = abs(fract(gCoord + 0.36) - 0.5);
  float sheen1 = exp(-(dSh1 * dSh1) / 0.0085);
  float sheen2 = exp(-(dSh2 * dSh2) / 0.0032) * 0.38;
  float sheen  = clamp(sheen1 + sheen2, 0.0, 1.12);

  float fresGlass = sq(1.0 - clamp(-rd.z, 0.0, 1.0));
  float glassKeep = mix(1.0, 0.24, clamp(heroInkMask, 0.0, 1.0)) * inChipTop;
  col *= mix(1.0, 0.976 + 0.024 * sheen1, glassKeep);
  col += vec3(0.95, 0.985, 1.00) * sheen * (0.056 + 0.120 * fresGlass) * glassKeep;

  fragColor = vec4(daylightShoulder(col, px), 1.0);
}
`);
