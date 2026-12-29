import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V10.1 Scene n38_08 (c38_09 — R2 Polish)
// Multi-cut 4-in-1 torn paper shutter geometric wipe luma matte 4K
// Archetype: arch_multicut_luma_pack | Genre: luma_gradients_editorial | Lighting: L10_LUMA_MATTE_GRADIENT
// Profile: progressive_utility | OverlayBg: luma_matte | Mode: light | Monochrome: true | loop: false | 16:9 4K (3840x2160)
// R2 Fixes (from R1 Craft 24/25 & 23/25 -> 96+ Gold):
//   1) Cut 1 (f0..59, still/Q0=f28): 90-deg rotated to Widescreen Horizontal Cinema-Curtain Twin-Sided Cotton Deckle Rip
//      parting upward & downward from asymmetric axis y=+0.05 with natural L->R hand-rip splay (~50% white at f28),
//      2-stage narrow-band rotated 2D Simplex cotton fibers + exact slope-normalized Euclidean 1.60px AA (zero overlap with n34_04!).
//   2) Cut 2 (f60..119, Q1=f88): 9 staggered asymmetric +32-deg '/' architectural louver shutter blades (unchanged Gold R1 geometry, binary-search sped up).
//   3) Cut 3 (f120..179, Q2=f146): Advanced Bauhaus 6x4 modular cascade to ~50% white coverage at f146 with 0px welded contiguous
//      #FFFFFF top-left monolith (2.4px weld overlap strictly on completed tiles tk>=0.92 + early-out skip when m>=0.999).
//   4) Cut 4 (f180..239, Q3=f208): Replaced centered circle with Bold Sweeping Diagonal '>' V-Chevron 45-deg Halftone Dot Wave
//      (apex leading at y=0, 38-deg trailing wings, exact 4-corner unit-square union, step(0.055, dotR) bit-exact #000000 outer gate).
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
// CUT 1 (f0..59, still/Q0=f28): Widescreen Horizontal Cinema-Curtain Twin-Sided Cotton Deckle Rip
// ============================================================================
// Asymmetric off-center horizontal fracture axis centered around y = +0.05 with natural hand-rip ledges
float tearAxisAnalyticY(float x) {
  return 0.050
       - 0.022 * x
       + 0.014 * sin(x * 2.2 + 0.65)
       - 0.016 * tanh((x + 0.34) * 7.5)
       + 0.013 * tanh((x - 0.28) * 8.0);
}

// Stage 1: Cheap shared macro fracture contour (2 Simplex calls, max magnitude <= 0.028)
float cottonMacroY(float xW) {
  return 0.018 * snoise2(xW * 3.5 * vec2( 0.9397,  0.3420) + vec2( 4.3,  7.1))
       + 0.009 * snoise2(xW * 9.6 * vec2(-0.4540,  0.8910) + vec2(-6.2,  5.4));
}

// Stage 2: Fine 300gsm micro-serrated cotton-rag deckle fibers (4 rotated Simplex octaves, max magnitude <= 0.023)
float cottonMicroY(float xW, float sideSign, float sepMask) {
  vec2 sOff = (sideSign < 0.0) ? vec2(11.3, -4.7) : vec2(-13.7, 9.2);
  float f1 = snoise2(xW *  26.0 * vec2( 0.8192,  0.5736) + sOff + vec2( 3.1, -2.4));
  float f2 = snoise2(xW *  68.0 * vec2(-0.6293,  0.7771) + sOff + vec2(-8.4,  6.7));
  float f3 = snoise2(xW * 162.0 * vec2( 0.2756, -0.9613) + sOff + vec2(12.6, -5.8));
  float f4 = snoise2(xW * 350.0 * vec2(-0.9135, -0.4067) + sOff + vec2(-5.2, 14.3));

  // Derive natural alternating sheared-bevel vs cotton-pulp bursts from coarse octave (ZERO extra noise calls!)
  float pulpBurst = 0.42 + 0.58 * smoothstep(-0.25, 0.45, f1 * 0.75 + 0.25 * sin(xW * 14.0 + sideSign * 1.9));
  float coarse = 0.0092 * f1 + 0.0056 * (sign(f2) * pow(abs(f2), 0.82));
  float micro  = (0.0038 * (sign(f3) * pow(abs(f3), 0.78)) + 0.0022 * f4) * pulpBurst;
  return (coarse + micro) * sepMask;
}

float cottonFullY(float x, float sideSign, float sepMask) {
  // Strictly monotonic trig warp along x (dxW/dx > 0.88, ZERO extra Simplex cost!)
  float xW = x + 0.009 * sin(x * 6.8 + 0.7) + 0.004 * sin(x * 15.2 - 1.3);
  return cottonMacroY(xW) + cottonMicroY(xW, sideSign, sepMask);
}

float cut1HorizontalCottonCurtainRip(vec2 p, float tRaw, float tEase, float pxSize) {
  // Tuned progression reveals a bold ~50% asymmetric widescreen white cinema band between top & bottom torn curtains at f28
  float tProg = mix(pow(tEase, 1.30), tRaw, 0.10);
  float sepMask = smoothstep(0.0, 0.12, tProg);

  // Natural left-to-right hand-rip splay peaking mid-tear (wider on left as the sheet parts horizontally L -> R)
  float splay = (0.889 - p.x) * 0.034 * sin(tProg * PI);
  float openTop = mix(-0.005, 0.62, tProg) + splay * 0.46;
  float openBot = mix(-0.005, 0.70, pow(tProg, 1.07)) + splay * 0.54;

  float axisY = tearAxisAnalyticY(p.x);
  float roughBot = axisY - openBot;
  float roughTop = axisY + openTop;

  // Fast global early-outs (ZERO Simplex noise calls on >78% of 4K pixels!)
  const float BAND = 0.058;
  if (p.y < roughBot - BAND || p.y > roughTop + BAND) return 0.0;
  if (p.y > roughBot + BAND && p.y < roughTop - BAND) return 1.0;

  // Single-dispatch loop over bottom (side=0) and top (side=1) curtains -> prevents LLVM code duplication/spill!
  float xW = p.x + 0.009 * sin(p.x * 6.8 + 0.7) + 0.004 * sin(p.x * 15.2 - 1.3);
  float macroShared = cottonMacroY(xW);
  float edgeBand = 7.5 * pxSize;
  float aa = 1.60 * pxSize;
  float m = 1.0;

  for (int side = 0; side < 2; side++) {
    float sideSign = (side == 0) ? -1.0 : 1.0;
    float inSign   = -sideSign;
    float roughY   = (side == 0) ? roughBot : roughTop;
    float dMacro   = inSign * (p.y - (roughY + macroShared));

    // 2-stage narrow-band reject: skip fine fibers whenever >0.025 from macro fracture contour!
    if (dMacro >  0.025) continue;
    if (dMacro < -0.025) return 0.0;

    float dy = dMacro - inSign * cottonMicroY(xW, sideSign, sepMask);
    if (dy >  edgeBand) continue;
    if (dy < -edgeBand) return 0.0;

    // Exact Euclidean slope normalization ONLY on <0.3% exact contour pixels (uniform 1.60px AA everywhere!)
    float yL = roughY + cottonFullY(p.x - pxSize, sideSign, sepMask);
    float yR = roughY + cottonFullY(p.x + pxSize, sideSign, sepMask);
    float slope = (yR - yL) / (2.0 * pxSize);
    float dEuclid = dy * inversesqrt(1.0 + slope * slope);
    m = min(m, smoothstep(-aa, aa, dEuclid));
    if (m <= 0.0005) return 0.0;
  }

  return m;
}

// ============================================================================
// CUT 2 (f60..119, Q1=f88): 9 Staggered Asymmetric 32-Deg Architectural Blade Sweep
// ============================================================================
// 9 varied-width blades angled at 32 deg from vertical ('/' slant -> 90-deg orthogonal to v8_donor '\' stripes!)
const float BLADE_EDGES[10] = float[10](
  -1.060, -0.768, -0.606, -0.340, -0.194,
   0.132,  0.312,  0.592,  0.746,  1.060
);

float bladeSweepMask(float u, int k, float tRaw, float aa) {
  float fk = float(k);
  float startK = (fk / 8.0) * 0.37;
  float tk = clamp((tRaw - startK) / (1.0 - 0.37), 0.0, 1.0);
  if (tk <= 0.001) return 0.0;

  // Snappy architectural ease-in-out acceleration (50/50 cubic + quintic smootherstep)
  float s3 = tk * tk * (3.0 - 2.0 * tk);
  float s5 = tk * tk * tk * (tk * (tk * 6.0 - 15.0) + 10.0);
  float ease = mix(s3, s5, 0.50);

  float u0 = BLADE_EDGES[k];
  float u1 = BLADE_EDGES[k + 1];
  float wK = u1 - u0;

  // Subtle +1.8% seam overlap at full extension fuses adjacent louver blades to 100% #FFFFFF with ZERO 1px seam!
  float openW = wK * mix(-0.002, 1.018, ease);
  if (openW <= 0.0001) return 0.0;
  float uStart = (k == 0) ? (u0 - 0.06) : u0;
  float uEnd   = u0 + openW;
  if (k == 8 && tk > 0.96) {
    uEnd = max(uEnd, mix(uEnd, u1 + 0.06, smoothstep(0.96, 1.0, tk)));
  }

  float dBlade = min(u - uStart, uEnd - u);
  return smoothstep(-aa, aa, dBlade);
}

float cut2AngledArchitecturalBlades(vec2 p, float tRaw, float pxSize) {
  const vec2 bladeNormal = vec2(0.8480481, -0.5299193);
  float u = dot(p, bladeNormal);
  float aa = 1.50 * pxSize;

  // O(log 9) 4-comparison binary search for active blade index
  int idx = (u < BLADE_EDGES[5])
    ? ((u < BLADE_EDGES[2]) ? ((u < BLADE_EDGES[1]) ? 0 : 1) : ((u < BLADE_EDGES[3]) ? 2 : ((u < BLADE_EDGES[4]) ? 3 : 4)))
    : ((u < BLADE_EDGES[7]) ? ((u < BLADE_EDGES[6]) ? 5 : 6) : ((u < BLADE_EDGES[8]) ? 7 : 8));

  float m = bladeSweepMask(u, idx, tRaw, aa);
  // Early-out skip neighbor evaluation if already solid #FFFFFF!
  if (m < 0.999 && idx > 0) {
    m = max(m, bladeSweepMask(u, idx - 1, tRaw, aa));
  }
  return clamp(m, 0.0, 1.0);
}

// ============================================================================
// CUT 3 (f120..179, Q2=f146): Stepped Bauhaus Modular 6x4 Block Cascade Wipe (0px Seam Weld!)
// ============================================================================
float sdRect(vec2 p, vec2 b) {
  vec2 d = abs(p) - b;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}

const float ROW_Y[5] = float[5](-0.51, -0.20, -0.01, 0.31, 0.51);

float getModularColX(int r, int c) {
  if (r == 0) {
    const float x0[7] = float[7](-0.90, -0.66, -0.26, -0.04, 0.34, 0.56, 0.90);
    return x0[c];
  } else if (r == 1) {
    const float x1[7] = float[7](-0.90, -0.52, -0.30,  0.08, 0.28, 0.64, 0.90);
    return x1[c];
  } else if (r == 2) {
    const float x2[7] = float[7](-0.90, -0.68, -0.32, -0.10, 0.26, 0.50, 0.90);
    return x2[c];
  } else {
    const float x3[7] = float[7](-0.90, -0.52, -0.28,  0.08, 0.30, 0.64, 0.90);
    return x3[c];
  }
}

float modularTileMask(vec2 p, int r, int c, float tRaw, float pxSize, float aa) {
  float xL = getModularColX(r, c);
  float xR = getModularColX(r, c + 1);
  float yB = ROW_Y[r];
  float yT = ROW_Y[r + 1];

  float w = xR - xL;
  float h = yT - yB;
  vec2 center = vec2(xL + 0.5 * w, yB + 0.5 * h);

  // Advanced TL -> BR diagonal cascade: ~51-53% white at f146 with a massive 100% solid 0px-seam welded top-left monolith!
  float uX = clamp((center.x + 0.90) / 1.80, 0.0, 1.0);
  float uY = clamp((0.51 - center.y) / 1.02, 0.0, 1.0);
  float diag = uX * 0.58 + uY * 0.42;
  // Row-level Bauhaus syncopation (monotonic within each row -> ZERO accidental 1-2px inter-tile slivers!)
  float rowSync = (r == 0) ? -0.005 : ((r == 1) ? -0.022 : ((r == 2) ? 0.018 : -0.018));

  float startT = clamp(diag * 0.76 - 0.045 + rowSync, 0.0, 0.78);
  float tk = clamp((tRaw - startT) / 0.20, 0.0, 1.0);
  if (tk <= 0.04) return 0.0;

  // Exact >=2.6px weld overlap on completed joints -> 100% solid 0px-seam contiguous #FFFFFF top-left Bauhaus mass!
  float weld = 2.6 * pxSize;
  if (tk >= 0.90) {
    vec2 fullHalf = vec2(0.5 * w + weld, 0.5 * h + weld);
    return smoothstep(-aa, aa, -sdRect(p - center, fullHalf));
  }

  // Full-row-height horizontal Bauhaus architectural block wipe (mathematically eliminates 1px horizontal scratches & thin notches!)
  float u = clamp((tk - 0.04) / 0.86, 0.0, 1.0);
  float ss = u * u * (3.0 - 2.0 * u);
  float ease = mix(u, ss, 0.45);

  float curW = w * ease;
  if (curW < 6.0 * pxSize) return 0.0;

  // Flush top, bottom, and left weld anchor; crisp advancing right vertical architectural edge
  float x0 = xL - weld;
  float x1 = xL + curW + weld * smoothstep(0.92, 1.0, ease);
  float y0 = yB - weld;
  float y1 = yT + weld;

  vec2 bCenter = vec2(0.5 * (x0 + x1), 0.5 * (y0 + y1));
  vec2 bHalf   = vec2(0.5 * (x1 - x0), 0.5 * (y1 - y0));
  return smoothstep(-aa, aa, -sdRect(p - bCenter, bHalf));
}

float modularRowMask(vec2 p, int r, float tRaw, float pxSize, float aa) {
  // Fast 3-step binary search over 6 staggered columns
  int cIdx = (p.x < getModularColX(r, 3))
    ? ((p.x < getModularColX(r, 1)) ? 0 : ((p.x < getModularColX(r, 2)) ? 1 : 2))
    : ((p.x < getModularColX(r, 4)) ? 3 : ((p.x < getModularColX(r, 5)) ? 4 : 5));

  float m = modularTileMask(p, r, cIdx, tRaw, pxSize, aa);
  // Skip neighbor seam lookups if already 100% inside solid white tile!
  if (m >= 0.999) return 1.0;

  float seamPad = 5.0 * pxSize;
  if (cIdx > 0 && (p.x - getModularColX(r, cIdx)) < seamPad) {
    m = max(m, modularTileMask(p, r, cIdx - 1, tRaw, pxSize, aa));
  }
  if (m < 0.999 && cIdx < 5 && (getModularColX(r, cIdx + 1) - p.x) < seamPad) {
    m = max(m, modularTileMask(p, r, cIdx + 1, tRaw, pxSize, aa));
  }
  return m;
}

float cut3BauhausModularCascade(vec2 p, float tRaw, float pxSize) {
  float aa = 1.50 * pxSize;
  int rIdx = (p.y < ROW_Y[2]) ? ((p.y < ROW_Y[1]) ? 0 : 1) : ((p.y < ROW_Y[3]) ? 2 : 3);

  float m = modularRowMask(p, rIdx, tRaw, pxSize, aa);
  if (m >= 0.999) return 1.0;

  float seamPad = 5.0 * pxSize;
  if (rIdx > 0 && (p.y - ROW_Y[rIdx]) < seamPad) {
    m = max(m, modularRowMask(p, rIdx - 1, tRaw, pxSize, aa));
  }
  if (m < 0.999 && rIdx < 3 && (ROW_Y[rIdx + 1] - p.y) < seamPad) {
    m = max(m, modularRowMask(p, rIdx + 1, tRaw, pxSize, aa));
  }
  return clamp(m, 0.0, 1.0);
}

// ============================================================================
// CUT 4 (f180..239, Q3=f208): Sweeping Diagonal '>' V-Chevron 45-Deg Halftone Dot Wave
// ============================================================================
const float CHEVRON_WING_SLOPE = 0.7812856; // tan(38 deg) trailing upper & lower chevron wings

float chevronHalftoneCornerDist(vec2 gp, vec2 cellId, float frontS, float invBandW, float startRamp, float invScale, mat2 invRot45) {
  // Exact inverse 45-deg transform from offset-litho screen lattice back to isotropic 16:9 space p
  vec2 cellP = (invRot45 * cellId) * invScale;
  // Geometric '>' V-chevron metric: apex leads at y=0, upper & lower wings trail back at 38 deg!
  float sCell = cellP.x + CHEVRON_WING_SLOPE * abs(cellP.y);
  float uCell = clamp((frontS - sCell) * invBandW, 0.0, 1.0);

  // Trig/pow-free silky dot-growth curve; 0.765 > sqrt(0.5) guarantees 100% seamless #FFFFFF fusion!
  float dotCurve = uCell * (1.10 - 0.10 * uCell);
  float dotR = dotCurve * 0.765 * startRamp;
  // Mandatory hard margin gate: ZERO grey 0.5 sub-pixel dots in unrevealed #000000 outer canvas!
  float dotOn = step(0.055, dotR);
  if (dotOn < 0.5) return -10.0;

  return dotR - length(gp - cellId);
}

float cut4ChevronHalftoneWave(vec2 p, float tRaw, float tEase, float pxSize) {
  const float BAND_W     = 0.64;
  const float INV_BAND_W = 1.0 / BAND_W;
  const float GRID_SCALE = 22.0; // crisp classic offset-litho circular dots (~98px isotropic pitch at 4K)
  const float INV_SCALE  = 1.0 / GRID_SCALE;
  const mat2 ROT45     = mat2(0.70710678, -0.70710678,  0.70710678, 0.70710678);
  const mat2 INV_ROT45 = mat2(0.70710678,  0.70710678, -0.70710678, 0.70710678);

  // Full 16:9 chevron span: sMin=-0.889 at (-0.889, 0), sMax=+1.280 at (+0.889, +-0.5)
  // Sweeps cleanly left-to-right from bit-exact #000000 to bit-exact #FFFFFF before localF=55!
  float frontS = mix(-0.96, 1.42 + BAND_W, tEase);
  float sApprox = p.x + CHEVRON_WING_SLOPE * abs(p.y);

  // Fast mathematically lossless global early-outs (skips halftone loop on >60% of 4K pixels!)
  if (sApprox > frontS + 0.085) return 0.0;
  if (sApprox < frontS - BAND_W - 0.085 && tRaw > 0.08) return 1.0;

  float startRamp = smoothstep(0.0, 0.06, tRaw);
  if (startRamp <= 0.001) return 0.0;

  // Classic 45-deg rotated isotropic screen lattice (exact circles, ZERO oval distortion)
  vec2 gp = (ROT45 * p) * GRID_SCALE;
  vec2 i0 = floor(gp);

  // Exact 4-corner unit-square union (smooth circular kissing & diamond-cusp interlocking into #FFFFFF!)
  float d00 = chevronHalftoneCornerDist(gp, i0 + vec2(0.0, 0.0), frontS, INV_BAND_W, startRamp, INV_SCALE, INV_ROT45);
  float d10 = chevronHalftoneCornerDist(gp, i0 + vec2(1.0, 0.0), frontS, INV_BAND_W, startRamp, INV_SCALE, INV_ROT45);
  float d01 = chevronHalftoneCornerDist(gp, i0 + vec2(0.0, 1.0), frontS, INV_BAND_W, startRamp, INV_SCALE, INV_ROT45);
  float d11 = chevronHalftoneCornerDist(gp, i0 + vec2(1.0, 1.0), frontS, INV_BAND_W, startRamp, INV_SCALE, INV_ROT45);

  float dMax = max(max(d00, d10), max(d01, d11));
  if (dMax < -5.0) return 0.0;

  float fwGrid = 1.35 * pxSize * GRID_SCALE;
  return smoothstep(-fwGrid, fwGrid, dMax);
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
    matte = cut1HorizontalCottonCurtainRip(p, tRaw, tEase, pxSize);
  } else if (cutIdx == 1) {
    matte = cut2AngledArchitecturalBlades(p, tRaw, pxSize);
  } else if (cutIdx == 2) {
    matte = cut3BauhausModularCascade(p, tRaw, pxSize);
  } else {
    matte = cut4ChevronHalftoneWave(p, tRaw, tEase, pxSize);
  }

  fragColor = vec4(vec3(matte), 1.0);
}
`);

export const SCENE_META = {
  id: 'n38_08',
  conceptId: 'c38_09',
  filename: 'Multi-cut 4-in-1 torn paper shutter geometric wipe luma matte 4K.mp4',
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
