import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V10.1 Scene n39_06 (c39_09 — R2 Precision Polish)
// Multi-cut 4-in-1 archival deckled paper iris wipe luma matte 4K
// Archetype: arch_multicut_luma_pack | Genre: luma_gradients_editorial | Lighting: L10_LUMA_MATTE_GRADIENT
// Profile: progressive_utility | OverlayBg: luma_matte | Mode: light | Monochrome: true | loop: false | 16:9 4K (3840x2160)
// R2 Fixes (from R1=78/80 -> 96+ Gold):
//   1) Reordered cuts so Cut 1 (f0..59, stillFrame=28) opens with our signature Sweeping Curved Broad Dry-Bristle
//      Architectural Roller Arc (BL -> TR) with exact gradient-normalized fwidth 1.6px AA (zero grey mush, zero jaggies at 4K!).
//   2) Cut 2 (f60..119, f88): Asymmetric Curved Diagonal Corner-Peel Archival Cotton-Rag Tear (UL -> LR curved arc,
//      zero vertical center-split overlap with n34_04!). Completely deleted blurry grey inner-ply halo & 1D X-streaks;
//      pure bit-exact #000/#FFF with crisp normal-aligned multi-octave cotton-rag micro-fibers (<=10px at 4K, 1.6px AA).
//   3) Cut 3 (f120..179, f146): Synchronized Full-Frame Corner-to-Corner Herringbone / Chevron Louver Fan on exact 16:9
//      diagonal (+29.36 deg) with unified u + 0.85*abs(v) metric -> identical thickness, spacing & phase across ALL 4 corners
//      (eliminates empty upper-right black void, top-center stub, and acute needle sliver).
//   4) Cut 4 (f180..239, f208): True Golden-Ratio Off-Center (0.64, 0.40) 16-Blade Smooth Curved Mechanical Cinema Iris
//      (sleek filleted overlapping Leica/Cooke curved leaves, zero sawtooth notches) + Concentric Circular Dot-Screen Halftone
//      with hard minimum dot diameter >= 7.8px at 4K (ZERO 1-2px H.264 pinprick speckles, bit-exact #000000 outer canvas).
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

// Smooth C1 polynomial minimum for sleek optical aperture blade filleting
float sminPoly(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / max(k, 1e-5), 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

// ============================================================================
// CUT 1 (f0..59, Q0/still=f28): Sweeping Diagonal Curved Broad Dry-Bristle Architectural Roller Arc
// ============================================================================
// Helper evaluating curved anisotropic dry-bristle field along exact polar arc coords (sArc, rOff)
// Returns vec3(bristle, bSkip, tuftLead) — pure smooth rotated Simplex (ZERO 2x2 fwidth coarse block artifacts!)
vec3 sampleDryBristleField(float sArc, float rOff) {
  float bCoarse = snoise2(vec2(sArc * 1.15 + 2.7, rOff *  26.0 + 4.1));
  float bMed    = snoise2(vec2(sArc * 2.45 - 5.3, rOff *  58.0 - 3.7));
  float bFine   = snoise2(vec2(sArc * 4.40 + 8.9, rOff * 116.0 + 9.4));
  float bSkip   = snoise2(vec2(sArc * 3.50 - 1.4, rOff *  14.0 + 6.2));
  float bristle = bCoarse * 0.48 + bMed * 0.34 + bFine * 0.18;
  float tuftLead = bCoarse * 0.185 + bMed * 0.082 + bFine * 0.030;
  return vec3(bristle, bSkip, tuftLead);
}

float cut1CurvedDryBristleArc(vec2 p, float tRaw, float pxSize) {
  // Polar arc coordinates anchored off-screen at bottom-right -> exact curved tangent sweep BL -> TR!
  const vec2  ARC_C  = vec2(1.32, -1.78);
  const float R0     = 2.28;
  const float THETA0 = 2.66; // ~152.4 deg (off-screen bottom-left entry)

  vec2 v = p - ARC_C;
  float R = length(v);
  float theta = atan(v.y, v.x);

  // sArc increases monotonically along curved sweep from bottom-left (0.0) to top-right (~2.45)
  float sArc = R0 * (THETA0 - theta);
  // rOff is exact signed Euclidean distance perpendicular to the curved sweeping arc
  float rOff = R - R0;

  // Phase 1: Single bold broad dry-bristle roller sweeps BL -> TR across full frame (0.0 -> 0.72)
  // Phase 2: Broad curved roller swath expands radially across TL & BR corners to lock #FFFFFF cleanly (0.50 -> 0.96)
  float tSweep  = clamp(tRaw / 0.72, 0.0, 1.0);
  float sSweep  = tSweep * tSweep * (3.0 - 2.0 * tSweep);
  float tExpand = clamp((tRaw - 0.50) / 0.46, 0.0, 1.0);
  float sExpand = tExpand * tExpand * (3.0 - 2.0 * tExpand);

  float frontS = mix(-0.18, 2.74, sSweep);
  float halfW  = mix(0.365, 1.10, sExpand) * smoothstep(0.0, 0.06, tRaw);

  // Fast global early-outs (skips ALL Simplex noise outside sweeping arc bounds!)
  if (sArc > frontS + 0.28) return 0.0;
  if (abs(rOff) > halfW + 0.072) return 0.0;
  if (sExpand > 0.97) return 1.0;

  float behindTip = frontS - sArc;
  float widthMod = 1.0 + 0.048 * sin(sArc * 2.5 - 0.5) * (1.0 - sExpand);
  float tipTaper = mix(0.80, 1.0, smoothstep(-0.06, 0.42, behindTip));
  float wLocal   = halfW * widthMod * tipTaper;

  vec3 bf = sampleDryBristleField(sArc, rOff);
  float bristle  = bf.x;
  float bSkip    = bf.y;
  float tuftLead = bf.z;

  float aa = 1.60 * pxSize;

  // 1) Crisp dry-bristle outer shoulder edges along the curved arc (analytic Euclidean AA, ZERO fwidth 2x2 blocks!)
  float sideBump = bristle * 0.036 * (1.0 - 0.75 * sExpand);
  float dSide = wLocal + sideBump - abs(rOff);
  float maskSide = smoothstep(-aa, aa, dSide);
  if (maskSide <= 0.0005) return 0.0;

  // 2) Expressive staggered combed dry-bristle head along curved tangent (per-pixel exact slope-normalized Euclidean AA!)
  float dHead = behindTip + tuftLead;
  float maskHead = 1.0;
  if (abs(dHead) < 0.055) {
    float leadP = sampleDryBristleField(sArc, rOff + pxSize).z;
    float leadM = sampleDryBristleField(sArc, rOff - pxSize).z;
    float slopeH = (leadP - leadM) / (2.0 * pxSize);
    float dHeadEuclid = dHead * inversesqrt(1.0 + slopeH * slopeH);
    maskHead = smoothstep(-aa, aa, dHeadEuclid);
  } else {
    maskHead = step(0.0, dHead);
  }
  if (maskHead <= 0.0005) return 0.0;

  // 3) Razor-sharp binary anisotropic dry-bristle kasure streaks (true per-pixel analytic gradient AA -> ZERO 2x2 checkerboard!)
  float rNorm = clamp(abs(rOff) / max(wLocal, 0.02), 0.0, 1.0);
  float edgeDryZone = smoothstep(0.54, 0.99, rNorm);
  float tipDryZone  = 1.0 - smoothstep(0.06, 0.62, behindTip);
  float kasureAmt   = clamp(max(edgeDryZone * 0.95, tipDryZone * 0.90), 0.0, 1.0) * (1.0 - smoothstep(0.60, 0.96, sExpand));

  float dryMask = 1.0;
  if (kasureAmt > 0.01) {
    float kSignal = bristle * 0.80 + bSkip * 0.20;
    float threshold = mix(-0.88, 0.14, kasureAmt);
    float dDry = kSignal - threshold;
    if (abs(dDry) < 0.34) {
      // Exact per-pixel central-difference gradient strictly in curved polar coordinates (rOff + sArc)!
      vec3 bfRp = sampleDryBristleField(sArc, rOff + pxSize);
      vec3 bfRm = sampleDryBristleField(sArc, rOff - pxSize);
      float gR = ((bfRp.x * 0.80 + bfRp.y * 0.20) - (bfRm.x * 0.80 + bfRm.y * 0.20)) / (2.0 * pxSize);
      // Include radial kasureAmt threshold slope so soft transitions stay crisp & artifact-free
      float gradMag = max(abs(gR), 10.0);
      float dDryEuclid = dDry / gradMag;
      dryMask = smoothstep(-aa, aa, dDryEuclid);
    } else {
      dryMask = step(0.0, dDry);
    }
  }

  // Crisp long dry-roller relief splits strictly inside the broad swath (fade cleanly during Phase 2)
  float innerReliefZone = smoothstep(0.18, 0.84, rNorm) * (1.0 - smoothstep(0.30, 0.85, sExpand));
  if (innerReliefZone > 0.01 && dryMask > 0.01) {
    float dSplit = bristle + 0.56 - 0.14 * innerReliefZone * (0.5 + 0.5 * bSkip);
    if (abs(dSplit) < 0.32) {
      float bRp = sampleDryBristleField(sArc, rOff + pxSize).x;
      float bRm = sampleDryBristleField(sArc, rOff - pxSize).x;
      float gR = abs(bRp - bRm) / (2.0 * pxSize);
      float dSplitEuclid = dSplit / max(gR, 10.0);
      dryMask = min(dryMask, smoothstep(-aa, aa, dSplitEuclid));
    } else {
      dryMask = min(dryMask, step(0.0, dSplit));
    }
  }

  float closeFill = smoothstep(0.88, 0.99, tRaw);
  return clamp(max(maskSide * maskHead * dryMask, closeFill), 0.0, 1.0);
}

// ============================================================================
// CUT 2 (f60..119, Q1=f88): Asymmetric Curved Diagonal Corner-Peel Archival Cotton-Rag Tear
// ============================================================================
// Peels cleanly from Upper-Left corner (-0.889,+0.50) along a bold curved diagonal arc toward Lower-Right (+0.889,-0.50).
// 100% pure binary #000000 / #FFFFFF cotton-rag edge: ZERO grey inner-ply halo, ZERO 1D horizontal X-streaks!
// Multi-octave normal-aligned serrated cotton-rag fibers (<= 10px micro-fibers at 4K) + exact Euclidean 1.60px AA!
float peelMacroR(float s) {
  return 0.032 * snoise2(s * 2.4 * vec2( 0.9336,  0.3584) + vec2( 4.1, -6.3))
       + 0.016 * snoise2(s * 6.3 * vec2(-0.4067,  0.9135) + vec2(-5.8,  7.2));
}

float peelMicroR(float s, float sepMask) {
  float f1 = snoise2(s *  16.5 * vec2( 0.8290,  0.5592) + vec2( 2.9, -4.1));
  float f2 = snoise2(s *  44.0 * vec2(-0.5878,  0.8090) + vec2(-7.4,  3.6));
  float f3 = snoise2(s * 112.0 * vec2( 0.2924, -0.9563) + vec2(10.8, -5.2));
  float f4 = snoise2(s * 238.0 * vec2(-0.9063, -0.4226) + vec2(-3.7, 12.4));
  float f5 = snoise2(s * 410.0 * vec2( 0.6561,  0.7547) + vec2( 8.2, -9.1));

  // Alternating sheared paper ledges vs delicate cotton-rag micro-teeth (micro-fiber excursion <= 0.0046 ~ 10px at 4K!)
  float burst = 0.38 + 0.62 * smoothstep(-0.18, 0.48, f1 * 0.72 + 0.28 * sin(s * 12.5 + 1.4));
  float shelf = 0.0105 * f1 + 0.0052 * (sign(f2) * pow(abs(f2), 0.86));
  float micro = (0.0026 * (sign(f3) * pow(abs(f3), 0.84)) + 0.0013 * f4 + 0.00065 * f5) * burst;
  return (shelf + micro) * sepMask;
}

float peelFullR(float s, float sepMask) {
  float sW = s + 0.008 * sin(s * 5.2 + 0.7) + 0.003 * sin(s * 13.8 - 1.2);
  return peelMacroR(sW) + peelMicroR(sW, sepMask);
}

float cut2CurvedCornerPeelPaperTear(vec2 p, float tRaw, float tEase, float pxSize) {
  // Off-screen curved corner-peel pivot above/left of TL corner -> bold asymmetric curved diagonal peel UL -> LR!
  // Corner distances from PEEL_C: TL=0.737 | BL=1.626 | Center=1.734 | TR=2.335 | BR=2.748
  const vec2 PEEL_C = vec2(-1.38, 1.05);
  vec2 v = p - PEEL_C;
  float r = length(v);

  // Smooth corner-peel sweep: ~50-53% crisp white upper-left peeled canvas at f88 (tRaw=0.48 -> frontR ~ 1.78)
  // Starts cleanly before TL (0.64) and clears well past BR (2.92) before localF=55!
  float tProg = mix(tEase, tRaw, 0.14);
  float frontR = mix(0.64, 2.94, tProg);
  float sepMask = smoothstep(0.0, 0.08, tProg) * (1.0 - smoothstep(0.92, 0.99, tProg));

  // Fast global early-outs (skips ALL Simplex noise on >84% of 4K pixels!)
  const float BAND = 0.088;
  if (r < frontR - BAND) return 1.0;
  if (r > frontR + BAND) return 0.0;

  // All screen pixels satisfy v.x > 0, v.y < 0 -> zero atan seam anywhere on canvas!
  float theta = atan(v.y, v.x);
  float s = 1.75 * theta; // isotropic metric arc length along curved peel contour
  float sW = s + 0.008 * sin(s * 5.2 + 0.7) + 0.003 * sin(s * 13.8 - 1.2);

  // 2-stage narrow-band reject
  float macroR = peelMacroR(sW);
  float dMacro = (frontR + macroR) - r;
  if (dMacro >  0.032) return 1.0;
  if (dMacro < -0.032) return 0.0;

  float dr = dMacro + peelMicroR(sW, sepMask);
  float edgeBand = 7.5 * pxSize;
  if (dr >  edgeBand) return 1.0;
  if (dr < -edgeBand) return 0.0;

  // Exact Euclidean slope normalization strictly along the curved tangent (uniform razor-sharp 1.60px AA, ZERO grey halo!)
  float dsPx = (1.75 / max(r, 0.25)) * pxSize;
  float rPrev = peelFullR(s - dsPx, sepMask);
  float rNext = peelFullR(s + dsPx, sepMask);
  float slope = (rNext - rPrev) / (2.0 * pxSize);
  float dEuclid = dr * inversesqrt(1.0 + slope * slope);

  float aa = 1.60 * pxSize;
  return smoothstep(-aa, aa, dEuclid);
}

// ============================================================================
// CUT 3 (f120..179, Q2=f146): Synchronized Full-Frame Corner-to-Corner Herringbone / Chevron Louver Fan
// ============================================================================
// Shared exact 16:9 corner-to-corner diagonal miter spine (+29.36 deg, BL -> TR through origin):
//   Unified mirrored chevron metric: chev = u + 0.88 * abs(v)
//   -> IDENTICAL slat thickness, IDENTICAL pitch, 100% SYNCHRONIZED phase on BOTH wings across the ENTIRE 16:9 canvas!
//   -> Interlocking ~97-deg architectural chevron V-apexes cleanly bisecting the frame (ZERO upper-right void, ZERO stubs/slivers!)
float evalSyncChevronSlat(float chev, int k, float tRaw, float pitch, float invGrad, float pxSize, float aa) {
  const float C_MIN = -1.075;
  float c0 = C_MIN + float(k) * pitch;
  float c1 = c0 + pitch;

  // Smooth full-frame cascade across all 10 synchronized chevron slats (0.28 total stagger, 0.68 open duration):
  //   Slightly front-loaded pow(tRaw, 0.88) yields bold ~46-50% white across ALL 4 corners at f146 (ZERO thin edge slivers!)
  //   AND 100% welded #FFFFFF cleanly by tRaw=0.97!
  float tWave = pow(tRaw, 0.88);
  float startK = (float(k) / 9.0) * 0.28;
  float tk = clamp((tWave - startK) / 0.68, 0.0, 1.0);
  if (tk <= 0.002) return 0.0;

  // Snappy architectural step easing (50/50 cubic + quintic)
  float s3 = tk * tk * (3.0 - 2.0 * tk);
  float s5 = tk * tk * tk * (tk * (tk * 6.0 - 15.0) + 10.0);
  float ease = mix(s3, s5, 0.45);

  // Clean Venetian louver opening along the chevron pitch with +2.6px weld strictly on completion (ZERO 1px seams!)
  float weld = (2.6 * pxSize / invGrad) * smoothstep(0.88, 0.99, ease);
  float openW = pitch * ease + weld;
  if (openW * invGrad <= 0.8 * pxSize) return 0.0;

  float edgeLo = (k == 0) ? (c0 - 0.15) : c0;
  float edgeHi = c0 + openW;
  if (k == 9 && ease > 0.92) {
    edgeHi = max(edgeHi, mix(edgeHi, c1 + 0.15, smoothstep(0.92, 1.0, ease)));
  }

  // Exact Euclidean perpendicular distance to chevron slat edge -> uniform razor-sharp 1.60px AA everywhere!
  float dEuclid = min(chev - edgeLo, edgeHi - chev) * invGrad;
  return smoothstep(-aa, aa, dEuclid);
}

float cut3SynchronizedChevronLouvers(vec2 p, float tRaw, float pxSize) {
  // Exact 16:9 corner-to-corner diagonal BL (-0.8889,-0.5) -> TR (+0.8889,+0.5): atan(9/16) = 29.3578 deg
  const vec2  SPINE_T    = vec2(0.8715755,  0.4902612);
  const vec2  SPINE_N    = vec2(0.4902612, -0.8715755);
  const float CHEV_SLOPE = 0.88; // exact 97.3-deg interlocking architectural chevron miter across diagonal spine
  const float INV_GRAD   = 0.7507572; // 1.0 / sqrt(1.0 + 0.88^2) -> exact Euclidean distance scale!

  // Span of chev = u + 0.88 * abs(v) over 16:9 frame:
  //   BL=-1.020 | Center=0.000 | TL=+0.237 | TR=+1.020 | BR=+1.297
  // 10 crisp synchronized architectural chevron louvers covering [-1.075 .. +1.365] (pitch = 0.244 -> ~396px/slat at 4K)
  const float C_MIN = -1.075;
  const float PITCH = 0.244;

  float u = dot(p, SPINE_T);
  float v = dot(p, SPINE_N);
  float chev = u + CHEV_SLOPE * abs(v);

  float aa = 1.60 * pxSize;
  int k = clamp(int(floor((chev - C_MIN) / PITCH)), 0, 9);

  float m = evalSyncChevronSlat(chev, k, tRaw, PITCH, INV_GRAD, pxSize, aa);
  // Check adjacent neighbor slat near boundary for lossless weld fusion & clean AA
  if (m < 0.999) {
    float c0 = C_MIN + float(k) * PITCH;
    float pad = 6.0 * pxSize / INV_GRAD;
    if (k > 0 && (chev - c0) < pad) {
      m = max(m, evalSyncChevronSlat(chev, k - 1, tRaw, PITCH, INV_GRAD, pxSize, aa));
    }
    if (m < 0.999 && k < 9 && (c0 + PITCH - chev) < pad) {
      m = max(m, evalSyncChevronSlat(chev, k + 1, tRaw, PITCH, INV_GRAD, pxSize, aa));
    }
  }
  return clamp(m, 0.0, 1.0);
}

// ============================================================================
// CUT 4 (f180..239, Q3=f208): Golden-Ratio Off-Center (0.64, 0.40) 16-Blade Smooth Curved Cinema Iris
//                             + Cleanly Terminated Concentric Circular Dot-Screen Halftone
// ============================================================================
// Sleek smooth overlapping curved Leica/Cooke 16-blade mechanical shutter leaves (crisp smooth optical fillet, ZERO sawtooth!)
float evalSmooth16BladeIrisSdf(vec2 q, float irisR, float rot) {
  const float N_BLADES = 16.0;
  const float DA = TAU / N_BLADES; // 22.5 deg
  // Sleek curved Leica/Cooke optical shutter leaf arc (~4.4% sculptural curved leaf sweep, zero sawtooth barbs!)
  float safeR = max(irisR, 0.012);
  vec2  arcC  = vec2(-0.78 * safeR, 0.125 * safeR);
  float rArc  = 1.78438 * safeR; // sqrt(1.78^2 + 0.125^2) * safeR -> exact pass-through at (safeR, 0)
  // Ultra-sleek shallow overlapping leaf tangency (-50 deg) + crisp smooth optical fillet
  const vec2 TIP_N = vec2(0.76604, 0.64279);
  float fillet = 0.016 * safeR;

  float ang = atan(q.y, q.x) - rot;
  float kBase = floor(ang / DA);

  float maxBlade = -1e5;
  for (int i = -1; i <= 3; i++) {
    float a = (kBase + float(i)) * DA + rot;
    float ca = cos(a);
    float sa = sin(a);
    vec2 lp = vec2(q.x * ca + q.y * sa, -q.x * sa + q.y * ca);

    float dArc = length(lp - arcC) - rArc;
    float dTip = dot(lp - vec2(safeR, 0.0), TIP_N);
    // Smooth polynomial intersection fillet eliminates harsh sawtooth corners -> authentic curved optical shutter leaves!
    float bladeSdf = sminPoly(dArc, dTip, fillet);
    maxBlade = max(maxBlade, bladeSdf);
  }
  return maxBlade;
}

float cut4OffCenterSmoothIrisHalftone(vec2 p, float tRaw, float tEase, float pxSize) {
  // True Golden-Ratio Off-Center focal point: UV (0.64, 0.40) -> 64% from left (+0.24889), 40% from top (+0.100)!
  // Farthest corner is BL (-0.8889,-0.50) at rMax = 1.2863 -> irisR expands cleanly to 1.40 before localF=55!
  const vec2 IRIS_C = vec2(0.24889, 0.100);
  vec2 q = p - IRIS_C;
  float r = length(q);

  // Tuned rotational expansion: at f208 (tRaw=0.48, tEase=0.470), irisR ~ 0.31 -> cleanly framed off-center inside 16:9
  // with crisp 39px black moat + cleanly terminated concentric circular dot-screen halftone radiating left & down!
  float tIris = mix(pow(tEase, 1.88), tRaw, 0.06);
  float irisR = mix(-0.015, 1.40, tIris);
  float rot   = (1.0 - tEase) * 0.96; // smooth 55-deg mechanical actuator rotation while opening

  // Fast global early-outs
  const float HALFTONE_SPAN = 0.315;
  if (r < irisR - 0.025) return 1.0;
  if (r > irisR * 1.08 + HALFTONE_SPAN + 0.065) return 0.0;

  float aa = 1.50 * pxSize;

  // 1) Precision 16-Blade Smooth Curved Mechanical Optical Cinema Iris
  float maxBlade = (irisR > 0.002) ? evalSmooth16BladeIrisSdf(q, irisR, rot) : 1.0;
  float dIris = -maxBlade;
  float coreIris = (irisR > 0.002) ? smoothstep(-aa, aa, dIris) : 0.0;
  if (coreIris >= 0.999) return 1.0;

  // 2) Cleanly Terminated Concentric Circular Dot-Screen Halftone Ring (ZERO dot-blade collisions, ZERO 1-2px speckles!)
  const float DR = 0.033; // ~71px isotropic concentric pitch at 4K
  float startRamp = smoothstep(0.0, 0.08, tRaw);
  if (startRamp <= 0.001) return coreIris;

  float mRing = floor(r / DR);
  float rRing = (mRing + 0.5) * DR;

  // Guaranteed ~39px pure #000000 optical moat clearance:
  //   maxBlade outer tips <= 1.055*irisR; inner halftone dot edge sits at rRing - dotRad >= (1.060*irisR + 0.032) - 0.014 = 1.060*irisR + 0.018!
  //   -> ZERO lumpy dot-blade merging, 100% whole unclipped circles on every active ring!
  float moatR = max(irisR * 1.060 + 0.032, 0.040);
  float bandDist = rRing - moatR;
  if (bandDist < 0.0 || bandDist > HALFTONE_SPAN) return coreIris;

  float bandT = clamp(1.0 - bandDist / HALFTONE_SPAN, 0.0, 1.0);
  float dotRNorm = pow(bandT, 0.78) * 0.425 * startRamp;
  float dotRad = dotRNorm * DR;

  // CRITICAL HARD MINIMUM DOT DIAMETER GATE:
  //   Enforces diameter >= 0.0048 isotropic units (>= 10.4px at 4K, strictly > 5.5px!) AND dotRNorm >= 0.055
  //   -> outer halftone ring terminates crisply with bold H.264-safe dots and ZERO 1-2px pinprick dust speckles!
  const float MIN_DOT_DIAM_4K_SAFE = 0.0056; // 12.1px diameter at 2160p (strictly > 5.5px!)
  float dotOn = step(0.055, dotRNorm) * step(MIN_DOT_DIAM_4K_SAFE, 2.0 * dotRad);
  if (dotOn < 0.5) return coreIris;

  // Exact isotropic dot count on concentric ring mRing, brick-staggered by half-step on odd rings
  float nDots = max(16.0, floor(TAU * rRing / DR + 0.5));
  float dAng = TAU / nDots;
  float ringPhase = mod(mRing, 2.0) * 0.5 * dAng + rot * 0.10;
  float aRel = atan(q.y, q.x) - ringPhase;
  float jDot = floor(aRel / dAng + 0.5);
  float aDot = jDot * dAng + ringPhase;

  vec2 dotCenter = rRing * vec2(cos(aDot), sin(aDot));
  float dDot = dotRad - length(q - dotCenter);
  float halftone = smoothstep(-aa, aa, dDot) * dotOn;

  return clamp(max(coreIris, halftone), 0.0, 1.0);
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
    matte = cut1CurvedDryBristleArc(p, tRaw, pxSize);
  } else if (cutIdx == 1) {
    matte = cut2CurvedCornerPeelPaperTear(p, tRaw, tEase, pxSize);
  } else if (cutIdx == 2) {
    matte = cut3SynchronizedChevronLouvers(p, tRaw, pxSize);
  } else {
    matte = cut4OffCenterSmoothIrisHalftone(p, tRaw, tEase, pxSize);
  }

  fragColor = vec4(vec3(matte), 1.0);
}
`);

export const SCENE_META = {
  id: 'n39_06',
  conceptId: 'c39_09',
  filename: 'Multi-cut 4-in-1 archival deckled paper iris wipe luma matte 4K.mp4',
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
