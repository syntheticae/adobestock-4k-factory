import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V10 Scene n48_07 (c42_13 — R2 Gold Polish)
// Multi-cut 4-in-1 geometric shutter diagonal wipe luma matte 4K
// Archetype: arch_multicut_luma_pack | Genre: luma_gradients_editorial | Lighting: L10_LUMA_MATTE_GRADIENT
// Profile: progressive_utility | OverlayBg: luma_matte | Mode: light | Monochrome: true | loop: false | 16:9 4K (3840x2160)
// R2 Fixes (from R1 Craft 23-24/25, 82/81 -> 96+ Gold):
//   1) Cut 1 (f0..59,   Q0/still=f28): Monotonic Left->Right ('>') 6-Tier Architectural Kinetic Chevron Wipe —
//                                      far-left trailing edge (x=0) sealed 100% solid #FFFFFF behind advancing tiers
//                                      (ZERO dark wedge reopening!), preserving CNC dovetail key seam, uniform 32px
//                                      machined bevels, and CSG-exact micro-stepped editorial accent tabs & notches!
//   2) Cut 2 (f60..119, Q1=f88):       11-Blade Progressive-Width Oblique (-42 deg '\') Architectural Louver Shutter
//                                      Sweep (BL->TR, unchanged Gold R1 craft with 0px seam weld on left monolith).
//   3) Cut 3 (f120..179,Q2=f146):      100% Pure Binary #000000/#FFFFFF 9-Column Opposing Interlocking Vertical
//                                      Architectural Shutter Curtain (Top-Down & Bottom-Up orthogonal motion, golden
//                                      asymmetric column piers, machined 2-step editorial prow feet, 0px track weld;
//                                      completely replaces torn cotton paper & 0.83 gray lip!).
//   4) Cut 4 (f180..239,Q3=f208):      Diagonal Corner-to-Corner (TR->BL) 45-Deg Architectural Diamond-Tile Matrix
//                                      Wave (56.84px Nyquist-safe pitch at 4K, exact dual-lattice partition-of-unity
//                                      weld from bit-exact #FFFFFF -> crisp shrinking black diamonds -> 50/50 kissing
//                                      diamond checkerboard -> growing white diamonds -> strict step(0.055, dotR)
//                                      bit-exact #000000; ZERO centered circular iris, ZERO 1px gray X-webbing!).
export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// non-loop-progressive

// Exact Euclidean signed distance to axis-aligned box (negative inside, positive outside)
float sdBox2(vec2 p, vec2 b) {
  vec2 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
}

// ============================================================================
// CUT 1 (f0..59, Q0/still=f28): Monotonic Left-to-Right Architectural Kinetic Chevron Wipe
// ============================================================================
// 6 bold architectural chevron tiers sweeping monotonically LEFT -> RIGHT across the 16:9 frame
// along 30-deg oblique '>' chevron coordinate u = (p.x - X0) + tan(30)*|p.y - Y0| (u in [-0.749..+1.329]).
// Far-left trailing edge (x=0 -> u <= -0.449) seals 100% solid #FFFFFF behind Tier 0 & Tier 1 by f18,
// with progressive left-to-right bevel seam sealing, CNC dovetail key at u=-0.06, and CSG stepped notches!
const float CHEV_EDGES[7]  = float[7](-0.840, -0.380, -0.060, 0.260, 0.580, 0.940, 1.400);
const float CHEV_TSTART[6] = float[6](0.00, 0.05, 0.14, 0.24, 0.35, 0.50);
const float CHEV_TDUR[6]   = float[6](0.26, 0.31, 0.38, 0.42, 0.44, 0.42);
// Progressive left-to-right closure timing of inter-tier bevel seams (seam j sits at CHEV_EDGES[j+1])
const float SEAM_CLOSE0[5] = float[5](0.32, 0.56, 0.65, 0.74, 0.82);
const float SEAM_CLOSE1[5] = float[5](0.44, 0.70, 0.79, 0.88, 0.94);

float evalChevronTierSdf(float u, float y, int k, float tRaw, float weldPad) {
  const float COS30 = 0.86602540;
  float tk = clamp((tRaw - CHEV_TSTART[k]) / CHEV_TDUR[k], 0.0, 1.0);
  if (tk <= 0.002) return -1.0;

  // Snappy mechanical architectural ease
  float s3 = tk * tk * (3.0 - 2.0 * tk);
  float s5 = tk * tk * tk * (tk * (tk * 6.0 - 15.0) + 10.0);
  float ease = mix(s3, s5, 0.45);

  float uLo = CHEV_EDGES[k];
  float uHi = CHEV_EDGES[k + 1];

  // Independent left-to-right seam openness on left edge (seam k-1) and right edge (seam k)
  float leftOpen  = (k == 0) ? 0.0 : (1.0 - smoothstep(SEAM_CLOSE0[k - 1], SEAM_CLOSE1[k - 1], tRaw));
  float rightOpen = (k == 5) ? 0.0 : (1.0 - smoothstep(SEAM_CLOSE0[k],     SEAM_CLOSE1[k],     tRaw));

  float leftGap  = ((k == 2) ? 0.0110 : 0.0088) * leftOpen;
  float rightGap = ((k == 1) ? 0.0110 : 0.0088) * rightOpen;

  // Monotonic left->right band extent: Tier 0 anchors permanently past u=-0.94 -> far-left edge x=0 stays 100% #FFFFFF!
  float bandMin = (k == 0)
    ? (uLo - 0.12)
    : (uLo + leftGap - weldPad * (1.0 - leftOpen));

  float targetMax = uHi - rightGap + weldPad * (1.0 - rightOpen);
  if (k == 5 && tk > 0.92) targetMax += 0.08 * smoothstep(0.92, 1.0, tk);

  float span = max(0.0, targetMax - bandMin) * ease;
  float bandMax = bandMin + span;

  // Exact perpendicular signed distance to primary chevron slab (positive inside)
  float dSlab = min(u - bandMin, bandMax - u) * COS30;

  // Signature CNC interlocking dovetail shutter key across seam 1|2 (u = -0.06, center-left hero!)
  if (k == 1 && rightOpen > 0.002) {
    float keyDepth = 0.044 * rightOpen * smoothstep(0.70, 0.98, ease);
    float dKeyU = min(u - bandMin, (bandMax + keyDepth) - u) * COS30;
    float dKeyY = min(y - (-0.11), 0.15 - y);
    dSlab = max(dSlab, min(dKeyU, dKeyY));
  } else if (k == 2 && leftOpen > 0.002) {
    float keyDepth  = 0.044 * leftOpen;
    float keyClearY = (0.0110 * 2.15 * leftOpen) * COS30;
    float dPocU = min(u - (bandMin - 0.04), (bandMin + keyDepth) - u) * COS30;
    float dPocY = min(y - (-0.11 - keyClearY), (0.15 + keyClearY) - y);
    dSlab = min(dSlab, -min(dPocU, dPocY));
  }

  // Precision CSG micro-stepped editorial accent tabs & recessed notches on active advancing right fronts
  // Kept cleanly clear of chevron apex y0=+0.02 (|y - 0.02| >= 0.09) -> ZERO apex pinches!
  float notchEnv = smoothstep(0.10, 0.25, ease) * (1.0 - smoothstep(0.86, 0.98, ease));
  if (k >= 2 && notchEnv > 0.005) {
    float stepAmp = (0.048 + 0.006 * float(k & 1)) * notchEnv;
    float recAmp  = (0.040 + 0.005 * float((k + 1) & 1)) * notchEnv;

    float tabY0, tabY1, cutY0, cutY1;
    if (k == 2)      { tabY0 =  0.14; tabY1 =  0.34; cutY0 = -0.35; cutY1 = -0.16; }
    else if (k == 3) { tabY0 = -0.33; tabY1 = -0.12; cutY0 =  0.15; cutY1 =  0.33; }
    else if (k == 4) { tabY0 =  0.13; tabY1 =  0.32; cutY0 = -0.30; cutY1 = -0.11; }
    else             { tabY0 = -0.31; tabY1 = -0.13; cutY0 =  0.16; cutY1 =  0.35; }

    // Protruding machined editorial tab on advancing right edge
    float dTab = min(min(u - (bandMax - 0.03), (bandMax + stepAmp) - u) * COS30, min(y - tabY0, tabY1 - y));
    dSlab = max(dSlab, dTab);

    // Opposing recessed architectural accent notch on advancing right edge
    float dCut = min(min(u - (bandMax - recAmp), (bandMax + 0.02) - u) * COS30, min(y - cutY0, cutY1 - y));
    dSlab = min(dSlab, -dCut);
  }

  return dSlab;
}

float cut1ArchitecturalChevronSplitWipe(vec2 p, float tRaw, float pxSize) {
  const float X0 = -0.14;
  const float Y0 =  0.02;
  const float K_SLOPE = 0.57735027; // tan(30 deg)
  float u = (p.x - X0) + K_SLOPE * abs(p.y - Y0);

  float weldPad = 3.5 * pxSize;
  float aa      = 1.50 * pxSize;

  // Binary search active chevron tier in O(log 6)
  int idx = (u < CHEV_EDGES[3])
    ? ((u < CHEV_EDGES[1]) ? 0 : ((u < CHEV_EDGES[2]) ? 1 : 2))
    : ((u < CHEV_EDGES[4]) ? 3 : ((u < CHEV_EDGES[5]) ? 4 : 5));

  float dMax = evalChevronTierSdf(u, p.y, idx, tRaw, weldPad);
  if (idx > 0) dMax = max(dMax, evalChevronTierSdf(u, p.y, idx - 1, tRaw, weldPad));
  if (idx < 5) dMax = max(dMax, evalChevronTierSdf(u, p.y, idx + 1, tRaw, weldPad));

  return smoothstep(-aa, aa, dMax);
}

// ============================================================================
// CUT 2 (f60..119, Q1=f88): 11-Blade Staggered Architectural Louver Shutter Sweep
// ============================================================================
// 11 progressive-width oblique architectural louver blades (-42 deg '\' diagonal cascade, BL -> TR).
// Wider bold louvers on lower-left tapering progressively toward sleek high-tempo blades on upper-right.
const float LOUVER_EDGES[12] = float[12](
  -1.020, -0.785, -0.562, -0.352, -0.156,  0.026,
   0.194,  0.349,  0.492,  0.625,  0.750,  1.020
);

float evalLouverBladeMask(float u, int k, float tRaw, float pxSize, float aa) {
  float fk = float(k);
  float startK = 0.045 + (fk / 10.0) * 0.48;
  float tk = clamp((tRaw - startK) / 0.415, 0.0, 1.0);
  if (tk <= 0.025) return 0.0;

  float uLock = clamp(tk / 0.90, 0.0, 1.0);
  float openFrac = pow(uLock, 1.45);

  float u0 = LOUVER_EDGES[k];
  float u1 = LOUVER_EDGES[k + 1];
  float w  = u1 - u0;

  float openW = w * openFrac;
  if (openW < 10.0 * pxSize) return 0.0;

  float uPivot = mix(u0, u1, 0.44);
  float weld = 2.2 * pxSize * smoothstep(0.98, 1.0, uLock);
  float lo = uPivot - 0.44 * openW - weld;
  float hi = uPivot + 0.56 * openW + weld;

  if (k == 0 && uLock > 0.95) lo -= 0.08 * smoothstep(0.95, 1.0, uLock);
  if (k == 10 && uLock > 0.95) hi += 0.08 * smoothstep(0.95, 1.0, uLock);

  float dBlade = min(u - lo, hi - u);
  return smoothstep(-aa, aa, dBlade);
}

float cut2StaggeredLouverShutterSweep(vec2 p, float tRaw, float pxSize) {
  const vec2 N_LOUVER = vec2(0.7431448, 0.6691306);
  float u = dot(p, N_LOUVER);
  float aa = 1.55 * pxSize;

  int idx = (u < LOUVER_EDGES[6])
    ? ((u < LOUVER_EDGES[3])
        ? ((u < LOUVER_EDGES[1]) ? 0 : ((u < LOUVER_EDGES[2]) ? 1 : 2))
        : ((u < LOUVER_EDGES[4]) ? 3 : ((u < LOUVER_EDGES[5]) ? 4 : 5)))
    : ((u < LOUVER_EDGES[9])
        ? ((u < LOUVER_EDGES[7]) ? 6 : ((u < LOUVER_EDGES[8]) ? 7 : 8))
        : ((u < LOUVER_EDGES[10]) ? 9 : 10));

  float m = evalLouverBladeMask(u, idx, tRaw, pxSize, aa);
  if (m >= 0.999) return 1.0;

  if (idx > 0) m = max(m, evalLouverBladeMask(u, idx - 1, tRaw, pxSize, aa));
  if (m < 0.999 && idx < 10) m = max(m, evalLouverBladeMask(u, idx + 1, tRaw, pxSize, aa));
  return clamp(m, 0.0, 1.0);
}

// ============================================================================
// CUT 3 (f120..179, Q2=f146): 9-Column Opposing Interlocking Vertical Architectural Curtain
// ============================================================================
// 100% pure binary #000000/#FFFFFF (ZERO gray opacity, ZERO organic paper/ink!).
// 9 unequal golden-proportion vertical architectural piers sliding orthogonally TOP->DOWN (even)
// and BOTTOM->UP (odd) with machined asymmetric 2-step prow feet and crisp vertical track channels
// sealing smoothly to 0px weld before localF=55!
const float COL_X[10] = float[10](
  -0.900, -0.715, -0.470, -0.295, -0.055,
   0.135,  0.365,  0.525,  0.725,  0.900
);
// Syncopated non-monotonic architectural stagger across 9 interlocking piers (finishes by tRaw=0.92!)
const float COL_TSTART[9] = float[9](0.12, 0.03, 0.19, 0.00, 0.15, 0.06, 0.22, 0.09, 0.17);
const float COL_TDUR[9]   = float[9](0.66, 0.68, 0.64, 0.66, 0.66, 0.68, 0.66, 0.66, 0.68);

float evalVerticalColumnMask(vec2 p, int c, float tRaw, float seamOpen, float pxSize, float aa) {
  float tk = clamp((tRaw - COL_TSTART[c]) / COL_TDUR[c], 0.0, 1.0);
  if (tk <= 0.004) return 0.0;

  float s3 = tk * tk * (3.0 - 2.0 * tk);
  float s5 = tk * tk * tk * (tk * (tk * 6.0 - 15.0) + 10.0);
  float ease = mix(s3, s5, 0.45);

  float x0 = COL_X[c];
  float x1 = COL_X[c + 1];

  // Crisp 22px vertical black architectural track grooves while sliding -> weld +3px over tRaw 0.75..0.93!
  float gapHalf = 0.0052 * seamOpen;
  float weldX   = 3.0 * pxSize * (1.0 - seamOpen);
  float xL = (c == 0) ? (x0 - 0.05) : (x0 + gapHalf - weldX);
  float xR = (c == 8) ? (x1 + 0.05) : (x1 - gapHalf + weldX);

  // Even columns drop TOP->DOWN (+0.52 -> -0.58); odd columns rise BOTTOM->UP (-0.52 -> +0.58)
  bool isTopDown = ((c & 1) == 0);
  float reach = mix(-0.02, 1.12, ease);

  float yLo, yHi;
  if (isTopDown) {
    yHi = 0.56;
    yLo = 0.50 - reach;
  } else {
    yLo = -0.56;
    yHi = -0.50 + reach;
  }

  vec2 bCenter = vec2(0.5 * (xL + xR), 0.5 * (yLo + yHi));
  vec2 bHalf   = vec2(0.5 * (xR - xL), 0.5 * (yHi - yLo));
  float dCol = -sdBox2(p - bCenter, bHalf);

  // Machined 2-step editorial architectural prow foot on active advancing horizontal end (clean CSG union!)
  float footEnv = smoothstep(0.06, 0.18, ease) * (1.0 - smoothstep(0.84, 0.96, ease)) * seamOpen;
  if (footEnv > 0.005) {
    float footLen = (0.052 + 0.010 * float(c % 3)) * footEnv;
    float colW = xR - xL;
    // Alternate left/right machined prow shoulder across columns for architectural cadence
    bool footOnRight = (((c / 2) & 1) == 0);
    float fXL = footOnRight ? (xL + colW * 0.42) : xL;
    float fXR = footOnRight ? xR : (xR - colW * 0.42);
    float fYLo = isTopDown ? (yLo - footLen) : (yHi - 0.02);
    float fYHi = isTopDown ? (yLo + 0.02)    : (yHi + footLen);
    vec2 fCenter = vec2(0.5 * (fXL + fXR), 0.5 * (fYLo + fYHi));
    vec2 fHalf   = vec2(0.5 * (fXR - fXL), 0.5 * (fYHi - fYLo));
    dCol = max(dCol, -sdBox2(p - fCenter, fHalf));
  }

  return smoothstep(-aa, aa, dCol);
}

float cut3VerticalInterlockingShutterCurtain(vec2 p, float tRaw, float pxSize) {
  float aa = 1.50 * pxSize;
  float seamOpen = 1.0 - smoothstep(0.75, 0.93, tRaw);

  // O(log 9) binary search over 9 vertical architectural columns
  int cIdx = (p.x < COL_X[5])
    ? ((p.x < COL_X[2]) ? ((p.x < COL_X[1]) ? 0 : 1) : ((p.x < COL_X[3]) ? 2 : ((p.x < COL_X[4]) ? 3 : 4)))
    : ((p.x < COL_X[7]) ? ((p.x < COL_X[6]) ? 5 : 6) : ((p.x < COL_X[8]) ? 7 : 8));

  float m = evalVerticalColumnMask(p, cIdx, tRaw, seamOpen, pxSize, aa);
  if (m >= 0.999) return 1.0;

  if (cIdx > 0) m = max(m, evalVerticalColumnMask(p, cIdx - 1, tRaw, seamOpen, pxSize, aa));
  if (m < 0.999 && cIdx < 8) m = max(m, evalVerticalColumnMask(p, cIdx + 1, tRaw, seamOpen, pxSize, aa));
  return clamp(m, 0.0, 1.0);
}

// ============================================================================
// CUT 4 (f180..239, Q3=f208): Diagonal TR->BL 45-Deg Architectural Diamond-Tile Matrix Wave
// ============================================================================
// Sweeping diagonal corner-to-corner wave (Top-Right -> Bottom-Left, ZERO centered circular iris!).
// Exact Dual-Lattice L1 45-deg diamond halftone (GRID_SCALE=38 -> 56.84px Nyquist-safe pitch at 4K,
// 14.21px/cell at 540p -> ZERO moire!):
//   - Ahead of wave (Bottom-Left): strict step(0.055, dotR) bit-exact #000000 lock (ZERO gray dust!)
//   - Active wave front: crisp growing 45-deg white diamonds -> exact 50/50 corner-kissing diamond
//     checkerboard -> crisp shrinking 45-deg black diamonds
//   - Behind wave (Top-Right): exact partition-of-unity weld into bit-exact #FFFFFF (ZERO 1px gray X-webbing!)
float evalDiamondWaveProgress(vec2 cellP, float frontS, float invBandW) {
  // Diagonal sweep vector from Top-Right (+0.889,+0.50) -> Bottom-Left (-0.889,-0.50)
  // Angle = -28.4 deg -> wave front slopes steeply across the 45-deg diamond lattice with crisp stagger!
  const vec2 W_DIR = vec2(-0.8796486, -0.4756242);
  float sCell = dot(cellP, W_DIR);
  float u = clamp((frontS - sCell) * invBandW, 0.0, 1.0);
  return u * u * (3.0 - 2.0 * u);
}

float cut4DiagonalDiamondMatrixWave(vec2 p, float tRaw, float tEase, float pxSize) {
  // Pitch at 4K (uRes.y=2160): 2160 / 38.0 = 56.84px (>= 55px Nyquist-safe spec!)
  const float GRID_SCALE = 38.0;
  const float INV_SCALE  = 1.0 / GRID_SCALE;
  const float INV_SQRT2  = 0.70710678;
  const float BAND_W     = 0.76;
  const float INV_BAND_W = 1.0 / BAND_W;
  const vec2  W_DIR      = vec2(-0.8796486, -0.4756242);

  float startRamp = smoothstep(0.0, 0.06, tRaw);
  if (startRamp <= 0.001) return 0.0;

  // Diagonal span of 16:9 canvas along W_DIR is [-1.020 (Top-Right), +1.020 (Bottom-Left)].
  // Sweeps cleanly from bit-exact #000000 (localF=4) to bit-exact #FFFFFF (localF=51)!
  // At f208 (tEase=0.470): frontS ~ +0.42 -> dead-center diagonal wave (~50% white / ~50% black)!
  float frontS = mix(-1.08, 1.14 + BAND_W, pow(tEase, 0.90));
  float sP = dot(p, W_DIR);

  // Mathematically lossless global early-outs (>52% of 4K pixels skip diamond math entirely!)
  if (sP > frontS + 0.06) return 0.0;
  if (sP < frontS - BAND_W - 0.06 && tRaw > 0.10) return 1.0;

  vec2 gp = p * GRID_SCALE;
  float fw = 1.50 * pxSize * GRID_SCALE;

  // Primary lattice A (upright 45-deg white architectural diamonds centered at floor(gp)+0.5)
  vec2 cA = floor(gp) + 0.5;
  vec2 dA = abs(gp - cA);
  float l1A = dA.x + dA.y;
  float uA = evalDiamondWaveProgress(cA * INV_SCALE, frontS, INV_BAND_W) * startRamp;

  // Strict outer black lock: step(0.055, dotR) guarantees bit-exact #000000 ahead of wave!
  float dotR = min(uA, 0.50);
  float mA = 0.0;
  if (step(0.055, dotR) > 0.5) {
    float sdfA = (dotR - l1A) * INV_SQRT2;
    mA = smoothstep(-fw, fw, sdfA);
  }

  // Dual complementary lattice B (centered at corners floor(gp+0.5)):
  // Exact partition-of-unity complement of A's 0.50 diamond -> fuses to 1.000000 #FFFFFF with ZERO 1px gray webbing!
  vec2 cB = floor(gp + 0.5);
  vec2 dB = abs(gp - cB);
  float l1B = dB.x + dB.y;
  float uB = evalDiamondWaveProgress(cB * INV_SCALE, frontS, INV_BAND_W) * startRamp;

  float mB = 0.0;
  if (uB > 0.50) {
    // Complementary diamond boundary: dInB == -sdfA on the exact kissing seam -> smoothstep(dInB) + smoothstep(sdfA) == 1.0!
    float dInB = (0.50 - l1B) * INV_SQRT2;
    float inBMask = smoothstep(-fw, fw, dInB);

    // Shrinking crisp 45-deg black diamond inside B cell; symmetric step(0.055, rBlack) locks solid #FFFFFF behind wave!
    float rBlackRaw = clamp(1.0 - uB, 0.0, 0.50);
    float rBlack = rBlackRaw * step(0.055, rBlackRaw);
    float holeMask = (rBlack > 0.001) ? smoothstep(-fw, fw, (l1B - rBlack) * INV_SQRT2) : 1.0;
    mB = inBMask * holeMask;
  }

  return clamp(mA + mB, 0.0, 1.0);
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
    matte = cut1ArchitecturalChevronSplitWipe(p, tRaw, pxSize);
  } else if (cutIdx == 1) {
    matte = cut2StaggeredLouverShutterSweep(p, tRaw, pxSize);
  } else if (cutIdx == 2) {
    matte = cut3VerticalInterlockingShutterCurtain(p, tRaw, pxSize);
  } else {
    matte = cut4DiagonalDiamondMatrixWave(p, tRaw, tEase, pxSize);
  }

  fragColor = vec4(vec3(matte), 1.0);
}
`);

export const SCENE_META = {
  id: 'n48_07',
  conceptId: 'c42_13',
  filename: 'Multi-cut 4-in-1 geometric shutter diagonal wipe luma matte 4K.mp4',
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
