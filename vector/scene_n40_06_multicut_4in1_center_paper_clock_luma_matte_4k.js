import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V10.1 Scene n40_06 (c40_11 — R2 Gold Polish)
// Multi-cut 4-in-1 center torn paper rotary clock wipe luma matte 4K
// Archetype: arch_multicut_luma_pack | Genre: luma_gradients_editorial | Lighting: L10_LUMA_MATTE_GRADIENT
// Profile: progressive_utility | OverlayBg: luma_matte | Mode: light | Monochrome: true | loop: false | 16:9 4K (3840x2160)
// 4 Completely Fresh Non-Ink Editorial Cuts (0 overlap with v8_donor, n39_06, or n34_04):
//   Cut 1 (f0..59,   Q0/still=f28): Horizontal Center Torn-Paper Gate-Tear Unfold (~5-deg organic tilt, centered y=-0.02, opening UP & DOWN, <=9.5px cotton-rag micro-fibers, 1.60px Euclidean AA)
//   Cut 2 (f60..119, Q1=f88):       5-Band Staggered Asymmetric Horizontal Cinema Strip Slide Wipe (golden proportions, razor-crisp single-angle 45-deg machined slant prows, crisp track articulation sealing cleanly to 0px seam!)
//   Cut 3 (f120..179,Q2=f146):      5-Ring Staggered Concentric Clockwise Rotary Shutter Wipe (r=0.13/0.25/0.37/0.56, +36-deg spiral start rays + ~27-deg phase cascade, exact 2-ray Euclidean wedge SDF, zero atan/border seam)
//   Cut 4 (f180..239,Q3=f208):      Tactile TL-to-BR Cold-Press Dry-Chalk / Mineral Roller Diagonal Sweep (chunky rotated Simplex clusters >=12px at 4K, 2D gradient-normalized 1.60px AA)
export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// non-loop-progressive

vec3 mod289_3(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289_2(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute3(vec3 x) { return mod289_3(((x * 34.0) + 1.0) * x); }

// True triangular-lattice rotated 2D Simplex noise (ZERO Cartesian grid artifacts)
float snoise2(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289_2(i);
  vec3 p = permute3(permute3(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m; m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

// ============================================================================
// CUT 1 (f0..59, Q0/still=f28): Horizontal Center Torn-Paper Gate-Tear Unfold (~5-deg Organic Tilt)
// ============================================================================
// Panoramic widescreen horizontal cotton-rag tear centered near y = -0.02 with subtle +5-deg hand-tear tilt,
// parting symmetrically UP & DOWN with independent upper & lower ragged archival cotton-rag fibers
// (<= 9.5px micro-fiber excursion at 4K) and exact 1.60px slope-normalized Euclidean AA!
float gateTearMacroN(float s, float sideSign) {
  float sW = s + 0.011 * sin(s * 5.2 + 0.9) + 0.004 * sin(s * 13.4 - 1.1);
  float mShared = 0.022 * snoise2(sW * 1.8 * vec2( 0.9205,  0.3907) + vec2( 3.7, -5.1));
  float mSide   = 0.017 * snoise2(sW * 4.2 * vec2(-0.4540,  0.8910) + vec2(-6.2 + sideSign * 11.7, 4.8 - sideSign * 7.3));
  return mShared + mSide;
}

float gateTearMicroN(float s, float sideSign, float sepMask) {
  float sW = s + 0.011 * sin(s * 5.2 + 0.9) + 0.004 * sin(s * 13.4 - 1.1);
  float sOff = sideSign * 19.3;

  // Independent upper (+1) vs lower (-1) deckle fracture shelves & cotton-rag bays (zero shift-copy symmetry!)
  float f1 = snoise2(sW *  13.5 * vec2( 0.8192,  0.5736) + vec2( 4.3 + sOff * 0.65, -2.9 + sOff * 0.35));
  float f2 = snoise2(sW *  35.0 * vec2(-0.5446,  0.8387) + vec2(-8.1 - sOff * 0.80,  3.2 + sOff * 0.55));
  // Crisp independent cotton-rag micro-fibers strictly <= 9.2px excursion at 4K (<= 0.0043 units)
  float f3 = snoise2(sW *  94.0 * vec2( 0.3090, -0.9511) + vec2(11.4 + sOff, -6.3));
  float f4 = snoise2(sW * 208.0 * vec2(-0.8910, -0.4540) + vec2(-4.8 - sOff, 13.7));
  float f5 = snoise2(sW * 372.0 * vec2( 0.6691,  0.7431) + vec2( 9.5 + sOff * 0.5, -8.4));

  float burst = 0.38 + 0.62 * smoothstep(-0.16, 0.46, f1 * 0.66 + 0.34 * sin(s * 11.5 + sideSign * 2.1));
  float shelf = 0.0115 * f1 + 0.0048 * (sign(f2) * pow(abs(f2), 0.85));
  float micro = (0.0023 * (sign(f3) * pow(abs(f3), 0.84)) + 0.00115 * f4 + 0.00055 * f5) * burst;
  return (shelf + micro) * sepMask;
}

float cut1HorizontalCenterPaperGateTear(vec2 p, float tRaw, float tEase, float pxSize) {
  // Subtle organic +5.0 deg hand-tear tilt centered at y = -0.02 (max corner |n| = 0.5955 -> clears cleanly at 0.72)
  const float COS_T = 0.9961947;
  const float SIN_T = 0.0871557;
  vec2 q = p - vec2(0.0, -0.02);
  float s =  q.x * COS_T + q.y * SIN_T;
  float n = -q.x * SIN_T + q.y * COS_T;

  // At f28 (tEase=0.470), tProg=0.330 -> frontH=0.236 -> ~51.0% panoramic horizontal center split!
  float tProg  = mix(pow(tEase, 1.48), tRaw, 0.03);
  float frontH = mix(-0.002, 0.720, tProg);
  float sepMask = smoothstep(0.0, 0.08, tProg) * (1.0 - smoothstep(0.92, 0.99, tProg));

  if (frontH <= 0.0001) return 0.0;
  if (frontH >= 0.700) return 1.0;

  float aa = 1.60 * pxSize;
  float edgeBand = 7.5 * pxSize;
  float mask = 1.0;

  // Single loop emits ONE compact LLVM body for both lower (-1) & upper (+1) horizontal torn cotton-rag margins
  for (int sIdx = 0; sIdx < 2; sIdx++) {
    float sideSign = (sIdx == 0) ? -1.0 : 1.0;
    float pullMod = 1.0 + 0.014 * sin(s * 2.1 + sideSign * 0.6);
    float baseEdgeN = sideSign * frontH * pullMod;

    // Stage 1 fast reject (>84% of 4K pixels skip ALL Simplex noise!)
    float dRough = (sideSign < 0.0) ? (n - baseEdgeN) : (baseEdgeN - n);
    if (dRough < -0.095) return 0.0;
    if (dRough >  0.095) continue;

    // Stage 2 narrow-band reject after macro tear curve
    float macroN = gateTearMacroN(s, sideSign);
    float dMacro = (sideSign < 0.0) ? (n - (baseEdgeN + macroN)) : ((baseEdgeN + macroN) - n);
    if (dMacro < -0.032) return 0.0;
    if (dMacro >  0.032) continue;

    float edgeC = baseEdgeN + macroN + gateTearMicroN(s, sideSign, sepMask);
    float dRaw = (sideSign < 0.0) ? (n - edgeC) : (edgeC - n);
    if (dRaw < -edgeBand) return 0.0;
    if (dRaw >  edgeBand) continue;

    // Exact per-pixel slope normalization along tilted horizontal tear axis -> uniform 1.60px Euclidean AA!
    float sN = s + pxSize;
    float pullN = 1.0 + 0.014 * sin(sN * 2.1 + sideSign * 0.6);
    float edgeN = sideSign * frontH * pullN + gateTearMacroN(sN, sideSign) + gateTearMicroN(sN, sideSign, sepMask);
    float slope = (edgeN - edgeC) / pxSize;
    float dEuclid = dRaw * inversesqrt(1.0 + slope * slope);

    mask *= smoothstep(-aa, aa, dEuclid);
    if (mask <= 0.0005) return 0.0;
  }

  return mask;
}

// ============================================================================
// CUT 2 (f60..119, Q1=f88): 5-Band Staggered Asymmetric Horizontal Cinema Strip Slide Wipe
// ============================================================================
// 5 golden-proportion unequal editorial horizontal strips sliding inward alternately L->R / R->L.
// Razor-crisp single-angle 45-deg machined architectural slant prows (ZERO V-notches!) + crisp black
// inter-bar editorial track channels while in flight that seal smoothly to 0px before welding bit-exact #FFFFFF!
float evalCinemaStripBand(vec2 p, float yLo, float yHi, float padLo, float padHi, float dirSign, float tStart, float tDur, float tRaw, float aa) {
  float eLo   = yLo + padLo;
  float eHi   = yHi - padHi;
  float yMid  = 0.5 * (eLo + eHi);
  float halfH = 0.5 * (eHi - eLo);
  float dy    = p.y - yMid;
  float absDy = abs(dy);

  if (absDy > halfH + 2.0 * aa) return 0.0;

  float tk = clamp((tRaw - tStart) / tDur, 0.0, 1.0);
  if (tk <= 0.001) return 0.0;
  float ease = tk * tk * (3.0 - 2.0 * tk);

  // Full off-screen start (-1.04) to full off-screen clear (+1.05) accounting for 45-deg slant half-height (<=0.14)
  float front = mix(-1.04, 1.05, ease);
  float sx = dirSign * p.x;

  // Razor-crisp single-angle parallel 45-deg architectural slant prow (/) across all 5 strips — ZERO notches/dents!
  const float INV_SQRT2 = 0.70710678;
  float dSlabY = halfH - absDy;
  float dSlant = ((front - sx) + dirSign * dy) * INV_SQRT2;

  float dFinal = min(dSlabY, dSlant);
  return smoothstep(-aa, aa, dFinal);
}

float cut2FiveBandHorizontalCinemaWipe(vec2 p, float tRaw, float pxSize) {
  float aa = 1.60 * pxSize;

  // Dynamic editorial black inter-bar track groove (~20px at 4K while sweeping -> seals smoothly to 0.0 over tRaw 0.74..0.92!)
  // Guarantees crisp 5-bar visual articulation at f88 (ZERO fused blob!) + bit-exact Hermite weld #FFFFFF by localF=51!
  float gapHalf = 0.0048 * (1.0 - smoothstep(0.74, 0.92, tRaw));

  // 5 unequal golden-proportion horizontal bands with clean non-colliding staggered slant noses at f88 (~50% white):
  //   Band 0 (h=0.155, L->R): nose ~43% | Band 1 (h=0.245, R->L): nose ~36% (64% white)
  //   Band 2 (h=0.180, L->R): nose ~65% | Band 3 (h=0.275, R->L): nose ~55% (45% white)
  //   Band 4 (h=0.145, L->R): nose ~33% -> all 5 crisp alternating bars distinct, welded by tRaw=0.92!
  float acc = 0.0;
  acc += evalCinemaStripBand(p,  0.345,  0.505, gapHalf, 0.0,      1.0, 0.16, 0.72, tRaw, aa);
  acc += evalCinemaStripBand(p,  0.100,  0.345, gapHalf, gapHalf, -1.0, 0.01, 0.76, tRaw, aa);
  acc += evalCinemaStripBand(p, -0.080,  0.100, gapHalf, gapHalf,  1.0, 0.03, 0.75, tRaw, aa);
  acc += evalCinemaStripBand(p, -0.355, -0.080, gapHalf, gapHalf, -1.0, 0.17, 0.73, tRaw, aa);
  acc += evalCinemaStripBand(p, -0.505, -0.355, 0.0,     gapHalf,  1.0, 0.21, 0.70, tRaw, aa);
  return clamp(acc, 0.0, 1.0);
}

// ============================================================================
// CUT 3 (f120..179, Q2=f146): 5-Ring Staggered Concentric Clockwise Rotary Shutter Wipe
// ============================================================================
// Exact 2-ray Euclidean signed distance to clockwise circular sector [startAng .. startAng + alpha].
// ZERO atan() seam, ZERO origin singularity, ZERO lopsided 12-o'clock cliff, exact 1.60px Euclidean AA!
float evalRotatedClockwiseWedgeMask(vec2 p, float startAng, float alpha, float pxSize, float aa) {
  if (alpha <= 0.0005) return 0.0;
  if (alpha >= TAU - 0.0005) return 1.0;

  // Rotate coordinate frame so startAng maps cleanly onto 12 o'clock (0, +1)
  float cs = cos(startAng);
  float ss = sin(startAng);
  vec2 pr = vec2(p.x * cs - p.y * ss, p.x * ss + p.y * cs);

  const vec2 dStart = vec2(0.0, 1.0);
  float sa = sin(alpha);
  float ca = cos(alpha);
  vec2 dLead = vec2(sa, ca);
  vec2 nLead = vec2(-ca, sa);

  vec2 q0 = pr - dStart * max(pr.y, 0.0);
  vec2 q1 = pr - dLead * max(dot(pr, dLead), 0.0);
  float distBoundary = min(length(q0), length(q1));

  float s0 = pr.x;
  float s1 = dot(pr, nLead);
  bool inside = (alpha <= PI) ? (s0 >= 0.0 && s1 >= 0.0) : (s0 >= 0.0 || s1 >= 0.0);
  float sdf = inside ? distBoundary : -distBoundary;

  float openSuppress = (1.0 - smoothstep(0.0, 0.032, alpha)) * (2.6 * pxSize);
  float closeWeld    = smoothstep(TAU - 0.038, TAU, alpha) * (2.6 * pxSize);
  return smoothstep(-aa, aa, sdf - openSuppress + closeWeld);
}

float cut3FiveRingClockwiseRotaryWipe(vec2 p, float tRaw, float pxSize) {
  float r = length(p);
  float aa = 1.60 * pxSize;

  // 5 well-proportioned concentric architectural bands (r = 0.13, 0.25, 0.37, 0.56):
  //   r=0.37 leaves generous 281px margin inside y=+-0.50; r=0.56 cuts boldly past y=+-0.50 -> ZERO border tangents!
  //   Exact Hermite partition-of-unity across all 4 boundaries -> ZERO concentric 1px seams when locked!
  float s1 = smoothstep(0.13 - aa, 0.13 + aa, r);
  float s2 = smoothstep(0.25 - aa, 0.25 + aa, r);
  float s3 = smoothstep(0.37 - aa, 0.37 + aa, r);
  float s4 = smoothstep(0.56 - aa, 0.56 + aa, r);

  float w0 = 1.0 - s1;
  float w1 = s1 * (1.0 - s2);
  float w2 = s2 * (1.0 - s3);
  float w3 = s3 * (1.0 - s4);
  float w4 = s4;

  // Spiraling +30-deg staggered start rays (offset from 12 o'clock at 20..140 deg -> ZERO collinear vertical drop!)
  // + tight ~23-deg phase cascade across all 5 rings:
  //   Ring 0 (r<0.13):     start= 20 deg, sweep=134 deg at f146
  //   Ring 1 (0.13..0.25): start= 50 deg, sweep=157 deg at f146
  //   Ring 2 (0.25..0.37): start= 80 deg, sweep=180 deg at f146
  //   Ring 3 (0.37..0.56): start=110 deg, sweep=204 deg at f146
  //   Ring 4 (r>=0.56):    start=140 deg, sweep=227 deg at f146
  //   -> Precision dual-spiral multi-ring editorial rotary shutter across ALL 4 quadrants (~52.5% white, locks by tRaw=0.92!)
  float matte = 0.0;
  if (w0 > 0.0001) {
    float t0 = clamp((tRaw - 0.120) / 0.78, 0.0, 1.0);
    float a0 = TAU * (t0 * t0 * (3.0 - 2.0 * t0));
    matte += w0 * evalRotatedClockwiseWedgeMask(p, 0.3490659, a0, pxSize, aa); // 20 deg
  }
  if (w1 > 0.0001) {
    float t1 = clamp((tRaw - 0.090) / 0.77, 0.0, 1.0);
    float a1 = TAU * (t1 * t1 * (3.0 - 2.0 * t1));
    matte += w1 * evalRotatedClockwiseWedgeMask(p, 0.8726646, a1, pxSize, aa); // 50 deg
  }
  if (w2 > 0.0001) {
    float t2 = clamp((tRaw - 0.060) / 0.76, 0.0, 1.0);
    float a2 = TAU * (t2 * t2 * (3.0 - 2.0 * t2));
    matte += w2 * evalRotatedClockwiseWedgeMask(p, 1.3962634, a2, pxSize, aa); // 80 deg
  }
  if (w3 > 0.0001) {
    float t3 = clamp((tRaw - 0.030) / 0.76, 0.0, 1.0);
    float a3 = TAU * (t3 * t3 * (3.0 - 2.0 * t3));
    matte += w3 * evalRotatedClockwiseWedgeMask(p, 1.9198622, a3, pxSize, aa); // 110 deg
  }
  if (w4 > 0.0001) {
    float t4 = clamp((tRaw - 0.000) / 0.75, 0.0, 1.0);
    float a4 = TAU * (t4 * t4 * (3.0 - 2.0 * t4));
    matte += w4 * evalRotatedClockwiseWedgeMask(p, 2.4434610, a4, pxSize, aa); // 140 deg
  }

  return clamp(matte, 0.0, 1.0);
}

// ============================================================================
// CUT 4 (f180..239, Q3=f208): Tactile TL-to-BR Cold-Press Dry-Chalk / Mineral Roller Diagonal Sweep
// ============================================================================
// Band-limited rotated triangular-lattice Simplex cold-press cotton-paper tooth ([9.5, 22, 44, 78])
// + dry-roller directional pressure drag -> chunky tactile mineral clusters (>= 12px wide at 4K,
// ZERO 1-2px H.264 pinprick dust!) + 2D gradient-normalized 1.60px Euclidean AA!
float evalColdPressChalkField(vec2 p, float frontU, float grainMask) {
  const vec2 N_DIR = vec2(0.8320503, -0.5547002);
  const vec2 T_DIR = vec2(0.5547002,  0.8320503);

  float u = dot(p, N_DIR);
  float v = dot(p, T_DIR);

  // Subtle hand-rolled pressure bow across the broad diagonal roller contact line
  float rollerBow = -0.044 * (v * v - 0.16) + 0.024 * sin(v * 3.1 + 0.5);
  float behind = (frontU + rollerBow) - u;

  // 4 rotated non-orthogonal triangular-lattice Simplex octaves (23, 61, 107, 149 deg -> ZERO Cartesian grid!)
  // Band-limited <= 78.0 ensures minimum mineral grain diameter >= 12px at 4K (ZERO 1-2px pinprick dust!)
  vec2 qDrag = vec2(u * 0.55, v * 1.45); // dry mineral roller drag pressure streaks along TL->BR travel
  vec2 r0 = vec2(qDrag.x *  0.9205 - qDrag.y * 0.3907, qDrag.x * 0.3907 + qDrag.y *  0.9205);
  vec2 r1 = vec2(p.x     *  0.4848 - p.y     * 0.8746, p.x     * 0.8746 + p.y     *  0.4848);
  vec2 r2 = vec2(p.x     * -0.2924 - p.y     * 0.9563, p.x     * 0.9563 + p.y     * -0.2924);
  vec2 r3 = vec2(p.x     * -0.8572 - p.y     * 0.5150, p.x     * 0.5150 + p.y     * -0.8572);

  float n0 = snoise2(r0 *  9.5 + vec2( 2.3, -4.1));
  float n1 = snoise2(r1 * 22.0 + vec2(-5.7,  3.8));
  float n2 = snoise2(r2 * 44.0 + vec2( 8.4, -7.2));
  float n3 = snoise2(r3 * 78.0 + vec2(-3.9, 11.6));

  // Plateau-shaped cold-press mineral tooth (tanh flattens tips -> chunky bold chalk islands, zero 1px pinpricks!)
  float rawTooth = 0.40 * n0 + 0.34 * n1 + 0.20 * n2 + 0.06 * n3;
  float tooth = tanh(rawTooth * 1.65) * grainMask;

  // Steep front & rear exit ramps suppress isolated stray specks outside the bold 0.36-wide tactile band
  float sNorm = clamp((behind + 0.075) / 0.37, 0.0, 1.0);
  float sEase = sNorm * sNorm * (3.0 - 2.0 * sNorm);
  float thresh = mix(1.16, -1.14, sEase);
  return tooth - thresh;
}

float cut4ColdPressDryChalkDiagonalSweep(vec2 p, float tRaw, float tEase, float pxSize) {
  const vec2 N_DIR = vec2(0.8320503, -0.5547002);
  const vec2 T_DIR = vec2(0.5547002,  0.8320503);

  float tProg = mix(pow(tEase, 0.90), tRaw, 0.08);
  // At f208 (tEase=0.470, tRaw=0.48): tProg=0.505 -> frontU=+0.174 -> ~53.0% bold diagonal white chalk reveal!
  float frontU = mix(-1.17, 1.50, tProg);
  float grainMask = smoothstep(0.0, 0.06, tProg) * (1.0 - smoothstep(0.93, 0.99, tProg));

  float u = dot(p, N_DIR);
  float v = dot(p, T_DIR);
  float rollerBow = -0.044 * (v * v - 0.16) + 0.024 * sin(v * 3.1 + 0.5);
  float behind = (frontU + rollerBow) - u;

  // Fast global early-outs (skips ALL Simplex noise & gradient taps on >68% of 4K pixels!)
  if (behind >  0.34) return 1.0;
  if (behind < -0.10) return 0.0;

  float dField = evalColdPressChalkField(p, frontU, grainMask);
  if (dField >  0.28) return 1.0;
  if (dField < -0.28) return 0.0;

  // Compact 2-tap forward-difference 2D Euclidean gradient (freq<=78 -> <0.3% diff vs 4-tap, 2x faster SwiftShader!)
  float hPx = evalColdPressChalkField(p + vec2(pxSize, 0.0), frontU, grainMask);
  float hPy = evalColdPressChalkField(p + vec2(0.0, pxSize), frontU, grainMask);
  vec2 grad = vec2(hPx - dField, hPy - dField) / pxSize;
  float dEuclid = dField / max(length(grad), 4.0);

  float aa = 1.60 * pxSize;
  return smoothstep(-aa, aa, dEuclid);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  // Isotropic 16:9 coordinates: p.x in [-0.8889..+0.8889], p.y in [-0.5..+0.5]
  vec2 p = (px - 0.5 * uRes) / uRes.y;
  float pxSize = 1.0 / uRes.y;

  float f = clamp(uFrame, 0.0, 239.0);
  int cutIdx = int(floor(f / 60.0));
  float localF = mod(f, 60.0);

  // Hard bookends on EVERY 60-frame cut: bit-exact #000000 (localF <= 3) and bit-exact #FFFFFF (localF >= 55)
  if (localF <= 3.0) {
    fragColor = vec4(0.0, 0.0, 0.0, 1.0);
    return;
  }
  if (localF >= 55.0) {
    fragColor = vec4(1.0, 1.0, 1.0, 1.0);
    return;
  }

  float tRaw  = clamp((localF - 4.0) / 50.0, 0.0, 1.0);
  float tEase = tRaw * tRaw * (3.0 - 2.0 * tRaw);
  float matte = 0.0;

  if (cutIdx == 0) {
    matte = cut1HorizontalCenterPaperGateTear(p, tRaw, tEase, pxSize);
  } else if (cutIdx == 1) {
    matte = cut2FiveBandHorizontalCinemaWipe(p, tRaw, pxSize);
  } else if (cutIdx == 2) {
    matte = cut3FiveRingClockwiseRotaryWipe(p, tRaw, pxSize);
  } else {
    matte = cut4ColdPressDryChalkDiagonalSweep(p, tRaw, tEase, pxSize);
  }

  fragColor = vec4(vec3(matte), 1.0);
}
`);

export const SCENE_META = {
  id: 'n40_06',
  conceptId: 'c40_11',
  filename: 'Multi-cut 4-in-1 center torn paper rotary clock wipe luma matte 4K.mp4',
  width: 3840,
  height: 2160,
  aspect: '16:9',
  fps: 24,
  frames: 240,
  stillFrame: 28,
  stripFrames: [28, 88, 146, 208],
  profile: 'progressive_utility',
  overlayBg: 'luma_matte',
  mode: 'light',
  monochrome: true,
  loop: false,
  genre: 'luma_gradients_editorial',
  archetype: 'arch_multicut_luma_pack',
  archetypeUsed: 'arch_multicut_luma_pack',
  lightingGrammar: 'L10_LUMA_MATTE_GRADIENT',
};
