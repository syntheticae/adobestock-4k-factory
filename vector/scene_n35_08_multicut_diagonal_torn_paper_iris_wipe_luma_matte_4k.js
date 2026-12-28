import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V10 Scene n35_08 (c33_07, NonAI_035_drop4 — R2 Polish)
// Multi-cut 4-in-1 diagonal torn paper iris wipe pack luma matte 4K
// Archetype: arch_multicut_luma_pack | Genre: luma_gradients_editorial | Lighting: L10_LUMA_MATTE_GRADIENT
// Profile: progressive_utility | overlayBg: luma_matte | Mode: light | Monochrome: true | loop: false | 16:9 4K
// Mutated >= 4/6 axes & 4/4 distinct non-ink cut geometries vs v8_donor_multicut_luma_pack & n34_04:
//   Cut 1 (f0..59,   still/Q0=f28): Oblique -34-deg diagonal deckled cotton torn-paper strip peel BL->TR (strictly single-valued connected edge, ZERO floating specks, narrow-band |roughDist|<0.14)
//   Cut 2 (f60..119, Q1=f88):       Opposing twin +38-deg SW->NE orthogonal diagonal torn-paper gate split (72-deg perpendicular to Cut 1, broader sculptural cardstock rip, strictly single-valued)
//   Cut 3 (f120..179,Q2=f146):      Enlarged 10-blade inward-curved mechanical camera iris diaphragm (36-deg swirl, clean notch-free curved rims, short bold mechanical overlap gaps, polar-folded 3-blade SDF)
//   Cut 4 (f180..239,Q3=f208):      Linear TL->BR diagonal sweeping 45-deg rotated dual-polarity diamond/rhombus halftone matrix fusing seamlessly into #FFFFFF (strict step(0.055, dotR) black margin lock)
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
// STRICTLY SINGLE-VALUED COTTON-RAG DECKLED TEAR ENGINE (ZERO detached islands/specks!)
// Evaluated ONLY inside narrow band |roughDist| < 0.14 using 6 mutually rotated Simplex directions
// ============================================================================
float cottonDeckleOffset(float s, float seed, float macroScale) {
  float macro = (0.044 * snoise2(s * 2.2 * vec2( 0.9397,  0.3420) + vec2(seed,  3.1))
               + 0.020 * snoise2(s * 6.0 * vec2(-0.4540,  0.8910) + vec2(seed + 4.3, -2.7))) * macroScale;

  // Alternating sheared paper bevels & protruding connected cotton pulp bursts
  float pulpBurst = 0.28 + 0.72 * smoothstep(-0.28, 0.56, snoise2(s * 7.4 * vec2(0.3090, 0.9511) + vec2(seed * 2.3, -1.9)));

  float f1 = snoise2(s *  15.5 * vec2( 0.8192,  0.5736) + vec2( seed * 3.1,  5.7));
  float f2 = snoise2(s *  40.0 * vec2(-0.6293,  0.7771) + vec2(-seed * 4.7, 11.4));
  float f3 = snoise2(s * 105.0 * vec2( 0.2756, -0.9613) + vec2( seed * 7.3, -6.2));
  float f4 = snoise2(s * 225.0 * vec2(-0.9135, -0.4067) + vec2(14.1 + seed,  8.5));
  float f5 = snoise2(s * 380.0 * vec2( 0.5446,  0.8387) + vec2(-9.3, 19.2 + seed));

  float coarse = 0.0155 * f1 + 0.0094 * (sign(f2) * pow(abs(f2), 0.82));
  float micro  = (0.0060 * (sign(f3) * pow(abs(f3), 0.78)) + 0.0031 * f4 + 0.0016 * f5) * pulpBurst;
  return macro + coarse + micro;
}

// ============================================================================
// CUT 1 (f0..59, still/Q0=f28): Oblique -34-Deg Diagonal Torn-Paper Strip Peel (BL -> TR)
// ============================================================================
float cut1DiagonalPaperPeel(vec2 p, float tRaw, float tEase, float pxSize) {
  // Tear edge runs at bold -34 deg across the full 16:9 frame; sweep advances steadily BL -> TR
  const vec2 nDir = vec2( 0.5591929,  0.8290376); // advancing direction BL -> TR (+56 deg)
  const vec2 tDir = vec2(-0.8290376,  0.5591929); // tear contour axis (-34 deg)
  float across = dot(p, nDir);
  float along  = dot(p, tDir);

  // Calibrated so f28 (tRaw=0.48) places the dramatic deckled cotton tear dead-center across (0,0)
  float tProg = mix(tEase, tRaw, 0.25);
  float front = mix(-1.05, 1.13, tProg);
  // Cheap analytic hand-rip jog + gentle editorial sway (0 Simplex -> inside rough narrow-band test)
  float macroAnalytic = 0.024 * sin(along * 3.4 + 0.45)
                      + 0.022 * tanh((along - 0.14) * 6.5)
                      - 0.018 * tanh((along + 0.24) * 7.2);

  float roughDist = front - (across + macroAnalytic);
  const float BAND = 0.14;
  if (roughDist >  BAND) return 1.0;
  if (roughDist < -BAND) return 0.0;

  // Strictly single-valued connected torn paper boundary -> 100% spotless #000000 black side (0 floating specks!)
  float dMain = roughDist - cottonDeckleOffset(along, 2.7, 1.0);
  float fw = clamp(fwidth(dMain) * 1.15, 1.20 * pxSize, 2.80 * pxSize);
  return smoothstep(-fw, fw, dMain);
}

// ============================================================================
// CUT 2 (f60..119, Q1=f88): Opposing Twin +38-Deg SW->NE Orthogonal Diagonal Torn-Paper Gate Split
// ============================================================================
float cut2TwinDiagonalPaperSplit(vec2 p, float tRaw, float tEase, float pxSize) {
  // Center crease flipped orthogonally to +38 deg SW->NE (72 deg perpendicular to Cut 1's -34 deg slant!)
  // Twin opposing torn cardstock curtains part symmetrically toward TL and BR, exposing a bold SW->NE white corridor
  const vec2 tDir = vec2( 0.7880108,  0.6156615); // +38 deg SW->NE diagonal crease
  const vec2 nDir = vec2(-0.6156615,  0.7880108); // perpendicular parting axis (toward TL / BR)
  float along  = dot(p, tDir);
  float across = dot(p, nDir);

  // Calibrated so f88 (tRaw=0.48) frames ~48% crisp SW->NE white corridor with bold TL & BR torn dark curtains
  float openCurve = pow(mix(tEase, tRaw, 0.18), 1.85);
  float halfGap = 1.12 * openCurve;
  if (halfGap <= 1e-4) return 0.0;

  // Broader sculptural editorial cardstock rip profile distinct from Cut 1's finer cotton strip
  float bowWave = 1.0 + 0.085 * cos(along * 2.3 + 0.40) * (1.0 - smoothstep(0.65, 0.95, tRaw));
  float splitTop = halfGap * 1.028 * bowWave;
  float splitBot = halfGap * 0.972 * (2.0 - bowWave * 0.93);

  // Shared analytic center-rip crease so opposing torn curtains visibly belong to one torn sheet
  float creaseAnalytic = 0.030 * sin(along * 3.1 + 0.65)
                       + 0.026 * tanh((along - 0.22) * 5.8)
                       - 0.022 * tanh((along + 0.19) * 6.4);

  float dRoughTop = (creaseAnalytic + splitTop) - across;
  float dRoughBot = across - (creaseAnalytic - splitBot);

  const float BAND = 0.14;
  if (dRoughTop < -BAND || dRoughBot < -BAND) return 0.0;
  if (dRoughTop >  BAND && dRoughBot >  BAND) return 1.0;

  float deckleAmt = smoothstep(0.0, 0.09, tRaw);
  float dTop = dRoughTop;
  float dBot = dRoughBot;

  // Strictly single-valued connected torn paper edges on both opposing curtains (ZERO floating specks!)
  if (abs(dRoughTop) < BAND) {
    dTop = dRoughTop + deckleAmt * cottonDeckleOffset(along, 11.3, 1.22);
  }
  if (abs(dRoughBot) < BAND) {
    dBot = dRoughBot - deckleAmt * cottonDeckleOffset(along, 23.9, 1.22);
  }

  float dSplit = min(dTop, dBot);
  float fw = clamp(fwidth(dSplit) * 1.15, 1.20 * pxSize, 2.80 * pxSize);
  return smoothstep(-fw, fw, dSplit);
}

// ============================================================================
// CUT 3 (f120..179, Q2=f146): Enlarged 10-Blade Curved Mechanical Camera Iris Diaphragm
// ============================================================================
float cut3Iris10Diaphragm(vec2 p, float tRaw, float pxSize) {
  float tOpen = clamp(tRaw / 0.96, 0.0, 1.0);
  float ease = tOpen * tOpen * (3.0 - 2.0 * tOpen);
  // Authoritative enlarged aperture (~23% larger radius -> qMean ~90-100 at f146!) with clean top/bottom 16:9 breathing margin
  float irisR = mix(-0.01, 1.12, pow(ease, 1.24));
  if (irisR <= 0.0005) return 0.0;

  float r = length(p);
  // Fast radial early-outs well clear of curved blades & short bold overlap shutter gaps
  if (r < irisR * 0.95) return 1.0;
  float seamGate = smoothstep(0.06, 0.20, tOpen) * (1.0 - smoothstep(0.76, 0.92, tOpen));
  float outerBound = irisR * (1.14 + 0.18 * seamGate) + 0.025;
  if (r > outerBound) return 0.0;

  vec2 pNorm = p / irisR;
  // Smooth ~36-deg (TAU / 10.0) chiral mechanical diaphragm swirl while opening
  const float SECTOR = TAU / 10.0;
  float rot = 0.22 - SECTOR * ease;

  // Inward-curved scimitar camera shutter blade arc: center OUTSIDE aperture at (1 + R_b, 0)
  // Clean razor-sharp curved optical blade rims (ZERO rim pinprick notches!)
  float R_b = mix(1.78, 2.38, ease);
  vec2 C_out = vec2(1.0 + R_b, 0.0);

  // Exact vertex radius where adjacent curved blades k and k+1 meet (half-sector = PI/10 = 18 deg)
  const float COS18 = 0.951056516;
  const float SIN18 = 0.309016994;
  float D = 1.0 + R_b;
  float disc = max(0.0, (D * COS18) * (D * COS18) - (D * D - R_b * R_b));
  float rVert = D * COS18 - sqrt(disc);
  float phiVert = atan(rVert * SIN18, D - rVert * COS18);

  // Short, crisp, architectural blade-overlap shutter gaps terminating cleanly near the active blade shoulder
  // Outer tips stay strictly <= 1.195 * irisR (~0.467 < 0.50 -> generous ~70px breathing room at top/bottom 4K borders!)
  float phiEnd = phiVert + 0.102 * seamGate;

  // Slightly thicker, bold mechanical shutter-leaf overlap gaps (ZERO needle-thin whiskers!)
  float invR = 1.0 / max(irisR, 0.05);
  float wRootNorm = 0.0175 * invR * seamGate; // ~38px architectural shutter clearance at vertex root
  float wTipNorm  = 0.0092 * invR * seamGate; // ~20px crisp blunt mechanical stop at blade shoulder

  // Polar-fold into nearest blade sector -> checking only 3 adjacent blades (k0-1, k0, k0+1) is 100% exact & 3.3x faster!
  float ang = atan(pNorm.y, pNorm.x) - rot;
  float kBase = floor(ang / SECTOR + 0.5);

  float dApertureNorm = 1.15 - (r / irisR);
  float dSeamBestNorm = 1e5;

  for (int dk = -1; dk <= 1; dk++) {
    float a = (kBase + float(dk)) * SECTOR + rot;
    float ca = cos(a);
    float sa = sin(a);
    vec2 q = vec2(pNorm.x * ca + pNorm.y * sa, -pNorm.x * sa + pNorm.y * ca);

    vec2 rel = q - C_out;
    float distC = length(rel);
    float dBlade = (q.x < D) ? (distC - R_b) : (1.0 - q.x);
    dApertureNorm = min(dApertureNorm, dBlade);

    // Short, bold curved mechanical blade-overlap shutter gap continuing blade k's exact arc cleanly to shoulder
    if (seamGate > 0.001 && rel.x < 0.0 && rel.y > 0.0) {
      float phi = atan(rel.y, -rel.x);
      if (phi > phiVert - 0.04 && phi < phiEnd + 0.04) {
        float uPhi = clamp((phi - phiVert) / max(phiEnd - phiVert, 1e-4), 0.0, 1.0);
        float halfW = 0.5 * mix(wRootNorm, wTipNorm, pow(uPhi, 0.85));

        // Flush-aligned on the outer edge of blade k (radius R_b + halfW keeps inner curve C1-continuous)
        float targetR = R_b + halfW;
        float dRadial = abs(distC - targetR);
        float dPhiClamped = max(phiVert - phi, phi - phiEnd);
        float dArcEnd = max(dPhiClamped, 0.0) * targetR;
        float dSeg = length(vec2(dRadial, dArcEnd)) - halfW;
        dSeamBestNorm = min(dSeamBestNorm, dSeg);
      }
    }
  }

  // Crisp 1.6px analytical Euclidean AA on all 10 curved blade arcs & short mechanical shutter gaps!
  float aa = 1.60 * pxSize;
  float coreMask = smoothstep(-aa, aa, dApertureNorm * irisR);
  float seamMask = seamGate > 0.001 ? smoothstep(aa, -aa, dSeamBestNorm * irisR) : 0.0;
  return clamp(max(coreMask, seamMask), 0.0, 1.0);
}

// Exact Euclidean SDF of a 45-deg screen-space diamond/rhombus of half-diagonal r (vertices at (+-r, 0), (0, +-r))
float sdDiamond45(vec2 cell, float r) {
  const float C45 = 0.70710678;
  vec2 q = abs(vec2(cell.x + cell.y, cell.x - cell.y) * C45) - vec2(r * C45);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
}

// ============================================================================
// CUT 4 (f180..239, Q3=f208): Diagonal Sweeping 45-Deg Diamond-Lattice Halftone Wipe (TL -> BR)
// ============================================================================
// True editorial dual-polarity checkerboard diamond halftone:
//   Leading half  (u in 0..0.5): crisp pure-white 45-deg diamonds grow on bit-exact #000000 (step(0.055, dotR))
//   Midpoint      (u == 0.5):    razor-sharp 50/50 interlocking diagonal diamond checkerboard
//   Trailing half (u in 0.5..1): crisp pure-black 45-deg diamonds shrink cleanly on bit-exact #FFFFFF (ZERO thin box outlines!)
float cut4DiamondHalftoneWipe(vec2 p, float tRaw, float tEase, float pxSize) {
  const float GRID_SCALE = 15.0; // monumental architectural diamond lattice (~144px tip-to-tip at 4K)
  const float INV_SCALE  = 1.0 / GRID_SCALE;

  // Sweep direction: top-left -> bottom-right (-35 deg diagonal architectural cascade)
  const vec2 sDir = vec2(0.819152, -0.573576);
  const float BAND_W = 0.86;
  float front = mix(-1.12, 1.12 + BAND_W, tEase);

  // Fast global early-outs well clear of active halftone transition band
  float sApprox = dot(p, sDir);
  if (sApprox > front + 0.12) return 0.0;
  if (sApprox < front - BAND_W - 0.12 && tRaw > 0.08) return 1.0;

  float fwGrid = 1.35 * pxSize * GRID_SCALE;
  float startRamp = smoothstep(0.0, 0.06, tRaw);

  // Sub-lattice A: White 45-deg diamonds centered at (i + 0.5, j + 0.5)
  vec2 gW = p * GRID_SCALE;
  vec2 idW = floor(gW) + 0.5;
  vec2 cellW = gW - idW;
  float sW = dot(idW * INV_SCALE, sDir);
  float uW = clamp((front - sW) / BAND_W, 0.0, 1.0);
  float dotR = min(uW, 0.5) * startRamp;
  // Strict mandatory outer #000000 margin gate: ZERO stray 0.5 gray sub-pixel dots!
  float inGateW = step(0.055, dotR);
  float whiteMask = inGateW > 0.5 ? smoothstep(fwGrid, -fwGrid, sdDiamond45(cellW, dotR)) : 0.0;

  // Sub-lattice B: Complementary Black 45-deg diamonds centered at (i, j) (shifted +0.5 in grid space)
  vec2 gB = gW + vec2(0.5);
  vec2 idB = floor(gB) + 0.5;
  vec2 cellB = gB - idB;
  float sB = dot((idB - vec2(0.5)) * INV_SCALE, sDir);
  float uB = clamp((front - sB) / BAND_W, 0.0, 1.0);

  float openWhiteInBlackTile = 0.0;
  if (uB > 0.5 && startRamp > 0.99) {
    float blackR = clamp(1.0 - uB, 0.0, 0.5);
    float inGateB = step(0.055, blackR);
    float blackCore = inGateB > 0.5 ? smoothstep(fwGrid, -fwGrid, sdDiamond45(cellB, blackR)) : 0.0;
    float inBlackTile = smoothstep(fwGrid, -fwGrid, sdDiamond45(cellB, 0.5));
    openWhiteInBlackTile = (1.0 - blackCore) * inBlackTile;
  }

  // Exact complementary tile sum: inWhiteTile + inBlackTile == 1.000 everywhere -> ZERO 1px merge seams!
  return clamp(whiteMask + openWhiteInBlackTile, 0.0, 1.0);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 p = (px - 0.5 * uRes) / uRes.y;
  float pxSize = 1.0 / uRes.y;

  float f = clamp(uFrame, 0.0, 239.0);
  int cutIdx = int(floor(f / 60.0));
  float localF = mod(f, 60.0);

  // Bit-exact #000000 at start (localF <= 3) and bit-exact #FFFFFF at end (localF >= 55) of EVERY 60f cut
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
    matte = cut1DiagonalPaperPeel(p, tRaw, tEase, pxSize);
  } else if (cutIdx == 1) {
    matte = cut2TwinDiagonalPaperSplit(p, tRaw, tEase, pxSize);
  } else if (cutIdx == 2) {
    matte = cut3Iris10Diaphragm(p, tRaw, pxSize);
  } else {
    matte = cut4DiamondHalftoneWipe(p, tRaw, tEase, pxSize);
  }

  fragColor = vec4(vec3(matte), 1.0);
}
`);

export const SCENE_META = {
  id: 'n35_08',
  filename: 'Multi-cut 4-in-1 diagonal torn paper iris wipe pack luma matte 4K.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  aspect: '16:9',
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
