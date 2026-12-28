import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V8 Scene n32_04 (c32_12) — Multi-cut 4-in-1 tactile dry brush torn paper wipe pack luma matte 4K
// Archetype: arch_multicut_luma_pack | Genre: luma_gradients_editorial | Lighting: L10_LUMA_MATTE_GRADIENT
// Profile: progressive_utility | OverlayBg: luma_matte | Loop: false | Monochrome: true | 16:9 4K
// 4 Independent 60f pure #000000 -> #FFFFFF editorial luma matte transitions (bit-exact #000 at localF<=3, #FFF at localF>=55):
//   Cut 1 (f0..59,   stillFrame=28, Q0=f28):  Twin center-out torn deckled cotton-rag paper split (complementary macro tear + modulated rag pulp tufts)
//   Cut 2 (f60..119, Q1=f88):                 Crossed broad dry-bristle gouache paint swipes (opposing diagonal X-crosshatch, continuous horsehair kasure, 18-28% staggered tips)
//   Cut 3 (f120..179, Q2=f146):               Stepped kinetic diagonal chevron-staircase wipe blocks cascading BL->TR (7 contiguous architectural tiers, exact zero-seam complement SDF)
//   Cut 4 (f180..239, Q3=f208):               Off-center circular print-screen halftone dot bloom (22.5 deg rotated square screen, 4-corner exact overlap, step(0.055, dotR) outer clamp)
export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// non-loop-progressive

vec3 mod289_3(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289_2(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute3(vec3 x) { return mod289_3(((x * 34.0) + 1.0) * x); }

// 2D triangular-lattice Simplex noise (zero Cartesian grid artifacts)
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
// CUT 1: Twin Center-Out Torn Deckled Cotton-Rag Paper Split
// ============================================================================
// Shared macro hand-ripped seam with directional tear jogs so both halves read as complementary torn sheets
float evalMacroTearSeam(float s) {
  float sway = 0.036 * sin(s * 3.5 + 0.50) - 0.022 * cos(s * 7.2 - 0.90);
  float jogA = 0.038 * tanh((s - 0.14) * 6.8) - 0.030 * tanh((s + 0.21) * 7.5);
  float jogB = 0.018 * tanh((s + 0.02) * 11.0);
  float n1   = 0.048 * snoise2(s * 2.2 * vec2( 0.9397,  0.3420) + vec2( 1.9,  4.2));
  float n2   = 0.024 * snoise2(s * 5.8 * vec2(-0.4540,  0.8910) + vec2( 7.3, -3.1));
  return sway + jogA + jogB + n1 + n2;
}

// Authentic 300gsm hand-torn archival cotton-rag deckle fringe:
// alternates smooth sheared tear spans with ragged protruding fibrous pulp tufts (strictly single-valued -> ZERO camo/islands!)
float evalCottonDeckleFringe(float s, float seed) {
  float warp = 0.0095 * snoise2(s * 10.5 * vec2(0.7431, -0.6691) + vec2(seed * 2.3, -seed * 1.7));
  float sw = s + warp;

  // Pulp-delamination modulation: creates organic alternating sheared bevels & ragged fibrous bursts
  float pulpBurst = 0.30 + 0.70 * smoothstep(-0.32, 0.58, snoise2(s * 6.8 * vec2(0.3090, 0.9511) + vec2(seed * 4.1, -2.6)));

  float f1 = snoise2(sw *  14.0 * vec2( 0.8192,  0.5736) + vec2( seed * 3.1,  5.4));
  float f2 = snoise2(sw *  34.0 * vec2(-0.6293,  0.7771) + vec2(-seed * 4.7, 11.2));
  float f3 = snoise2(sw *  86.0 * vec2( 0.2756, -0.9613) + vec2( seed * 7.9, -6.8));
  float f4 = snoise2(sw * 192.0 * vec2(-0.9135, -0.4067) + vec2(14.3 + seed,  8.6));
  float f5 = snoise2(sw * 355.0 * vec2( 0.5446,  0.8387) + vec2(-9.1, 19.4 + seed));

  // Stepped fibrous tooth + fine cotton micro-hairlines modulated by local paper ply tearing
  float coarseDeckle = 0.0165 * f1 + 0.0098 * (sign(f2) * pow(abs(f2), 0.86));
  float fineFibers   = (0.0064 * (sign(f3) * pow(abs(f3), 0.82)) + 0.0032 * f4 + 0.0017 * f5) * pulpBurst;
  return coarseDeckle + fineFibers;
}

float evalTwinTornPaperMatte(vec2 p, float tRaw, float tEase, float pxSize) {
  // Subtle 5.5 deg editorial tilt so the twin center-out split feels organically hand-torn
  const vec2 nDir = vec2(0.995396,  0.095846); // parting axis (left <-> right)
  const vec2 tDir = vec2(-0.095846, 0.995396); // vertical tear line axis
  float across = dot(p, nDir);
  float along  = dot(p, tDir);

  // Subtle vertical hand-rip zipping bow: tears slightly wider in upper-middle as halves separate
  float zipWave = 1.0 + 0.085 * sin(along * 2.8 + 0.60) * (1.0 - smoothstep(0.65, 0.96, tRaw));
  // Tuned progression: ~44% white fill at f28 (edges near p.x ≈ +-0.39), 100% white by f54
  float openCurve = pow(mix(tEase, tRaw, 0.20), 1.40);
  float halfGapBase = 1.15 * openCurve;

  // Natural 3.5% hand-pull asymmetry between left & right paper halves
  float splitL = halfGapBase * 0.982 * zipWave;
  float splitR = halfGapBase * 1.018 * (2.0 - zipWave * 0.94);

  if (halfGapBase <= 1e-4) return 0.0;

  // Fast outer/inner early-out well clear of max possible tear swing (~0.21)
  if (across < -splitL - 0.26 || across > splitR + 0.26) return 0.0;
  if (across > -splitL + 0.26 && across < splitR - 0.26) return 1.0;

  float macroSeam = evalMacroTearSeam(along);
  float deckleAmt = smoothstep(0.0, 0.09, tRaw);

  float edgeL = macroSeam - splitL + deckleAmt * evalCottonDeckleFringe(along, 1.7);
  float edgeR = macroSeam + splitR + deckleAmt * evalCottonDeckleFringe(along, 8.9);

  float dLeft  = across - edgeL;
  float dRight = edgeR - across;
  float dSplit = min(dLeft, dRight);

  // Pure crisp binary 1.25px analytic AA strictly on the cotton-rag tear contour (ZERO mid-gray blur!)
  float fwSplit = max(fwidth(dSplit), pxSize) * 1.20;
  return smoothstep(-fwSplit, fwSplit, dSplit);
}

// ============================================================================
// CUT 2: Crossed Broad Dry-Bristle Gouache Paint Swipes (Opposing Diagonals)
// ============================================================================
float evalCrossDryBrushStroke(vec2 p, vec2 anchor, vec2 dir, float halfW, float tb, float globalClose, float seed, float pxSize) {
  if (tb <= 0.001) return 0.0;

  vec2 perp = vec2(-dir.y, dir.x);
  vec2 rel = p - anchor;
  float s = dot(rel, dir);
  float n = dot(rel, perp);

  // Gentle monotonic calligraphic wrist bow along each swipe (zero V-kink artifacts)
  float bow = 0.038 * (s * s - 0.24) + 0.012 * sin(s * 2.4 + seed);
  float nb = n - bow;

  // Fast coarse bounding reject well outside stroke width + leading tip stagger
  float front = mix(-1.26, 1.42, tb);
  float behindTip = front - s;
  if (abs(nb) > halfW * 1.52 + 0.045 || behindTip < -0.34) return 0.0;

  // Organic stroke-width breathing along brush pull (ZERO rigid ruler side walls)
  float wNoise = snoise2(vec2(s * 2.0 + seed * 1.9, seed * 3.7));
  float tipTaper = 0.80 + 0.20 * smoothstep(-0.08, 0.34, behindTip);
  float wLocal = halfW * (0.88 + 0.16 * wNoise) * tipTaper * smoothstep(0.0, 0.07, tb);

  // 3-octave stroke-aligned hog/horsehair bristle strands (rotated Simplex, below 4K Nyquist)
  float bCoarse = snoise2(vec2(s * 1.15 + seed * 2.7, nb * 36.0 + seed * 5.3));
  float bMid    = snoise2(vec2(s * 2.60 - seed * 1.8, nb * 92.0 - seed * 4.1));
  float bFine   = snoise2(vec2(s * 5.10 + seed * 4.2, nb * 198.0 + seed * 2.9));
  float bristle = bCoarse * 0.48 + bMid * 0.34 + bFine * 0.18;

  // Continuous tactile bristle-fringe outer contour along full length of every swipe
  float rimTuft = snoise2(vec2(s * 3.2 + seed * 6.1, nb * 26.0 - seed * 2.2));
  float edgeDist = wLocal + bristle * 0.026 + rimTuft * 0.012 - abs(nb);
  float fwEdge = max(fwidth(edgeDist), pxSize) * 1.20;
  float maskSide = smoothstep(-fwEdge, fwEdge, edgeDist);
  if (maskSide <= 0.001) return 0.0;

  // Dramatic 18-28% staggered bristle-clump leading head (ZERO boxy square cut ends!)
  float normN = clamp(abs(nb) / max(wLocal, 0.015), 0.0, 1.25);
  float tuftA = snoise2(vec2(nb * 14.5 + seed * 3.1, seed * 1.4));
  float tuftB = snoise2(vec2(nb * 40.0 - seed * 2.6, seed * 6.3));
  float domeCurve = -0.085 * normN * normN;
  float tipStagger = (tuftA * 0.165 + tuftB * 0.075 + bFine * 0.032) + domeCurve;

  float headDist = behindTip + tipStagger;
  float fwHead = max(fwidth(headDist), pxSize) * 1.20;
  float maskHead = smoothstep(-fwHead, fwHead, headDist);
  if (maskHead <= 0.001) return 0.0;

  // Authentic crisp horsehair dry-brush kasure gaps preserved along outer rims & brush head throughout mid-cut,
  // while inner core saturates to pure #FFFFFF -> ZERO gray overlap seams and ZERO ruler-straight bands!
  float innerCore = smoothstep(0.08, 0.46, behindTip) * (1.0 - smoothstep(0.42, 0.88, normN));
  float dryTrack  = snoise2(vec2(s * 0.72 + seed * 5.1, nb * 28.0 + seed * 1.3));
  float kasureField = bristle * 1.08 + 0.30 * dryTrack + 0.06 + innerCore * 1.12 + globalClose * 1.25;
  float fwDry = max(fwidth(kasureField), 0.015) * 1.15;
  float maskDry = smoothstep(-fwDry, fwDry, kasureField);

  return maskSide * maskHead * maskDry;
}

float evalCrossedGouacheMatte(vec2 p, float tRaw, float pxSize) {
  // Opposing diagonal travel vectors (+25 deg UL->LR / LR->UL and -25 deg LL->UR / UR->LL)
  const vec2 dirA = vec2( 0.906308, -0.422618);
  const vec2 dirB = vec2( 0.906308,  0.422618);

  // Calibrated stagger so at f88 (tRaw=0.48), 4 bold crossing strokes show rich tactile dry-brush heads & kasure (~52% white)
  float t1 = clamp(tRaw / 0.58, 0.0, 1.0);
  float t2 = clamp((tRaw - 0.09) / 0.56, 0.0, 1.0);
  float t3 = clamp((tRaw - 0.19) / 0.54, 0.0, 1.0);
  float t4 = clamp((tRaw - 0.28) / 0.52, 0.0, 1.0);
  float t5 = clamp((tRaw - 0.39) / 0.48, 0.0, 1.0);
  float t6 = clamp((tRaw - 0.49) / 0.44, 0.0, 1.0);
  float t7 = clamp((tRaw - 0.58) / 0.39, 0.0, 1.0);

  t1 = t1 * t1 * (3.0 - 2.0 * t1);
  t2 = t2 * t2 * (3.0 - 2.0 * t2);
  t3 = t3 * t3 * (3.0 - 2.0 * t3);
  t4 = t4 * t4 * (3.0 - 2.0 * t4);
  t5 = t5 * t5 * (3.0 - 2.0 * t5);
  t6 = t6 * t6 * (3.0 - 2.0 * t6);
  t7 = t7 * t7 * (3.0 - 2.0 * t7);

  // Only fill dry-rim kasure in the final 22% of cut so mid-cut f88 keeps full painterly dry-brush texture on every stroke
  float globalClose = smoothstep(0.76, 0.97, tRaw);

  float m = 0.0;
  m = max(m, evalCrossDryBrushStroke(p, vec2(-0.05,  0.14),  dirA, 0.148, t1, globalClose,  1.3, pxSize));
  m = max(m, evalCrossDryBrushStroke(p, vec2( 0.02, -0.05),  dirB, 0.156, t2, globalClose,  4.7, pxSize));
  m = max(m, evalCrossDryBrushStroke(p, vec2( 0.06, -0.24), -dirA, 0.152, t3, globalClose,  8.2, pxSize));
  m = max(m, evalCrossDryBrushStroke(p, vec2(-0.08,  0.30), -dirB, 0.158, t4, globalClose, 11.9, pxSize));
  m = max(m, evalCrossDryBrushStroke(p, vec2( 0.14, -0.39),  dirB, 0.195, t5, globalClose, 15.4, pxSize));
  m = max(m, evalCrossDryBrushStroke(p, vec2(-0.14,  0.44),  dirA, 0.215, t6, globalClose, 19.1, pxSize));
  m = max(m, evalCrossDryBrushStroke(p, vec2( 0.04, -0.49), -dirA, 0.245, t7, globalClose, 23.6, pxSize));

  // Crisp dry-brush textured final closure over tRaw in [0.82..0.99] so outer corners seal cleanly to pure #FFFFFF
  if (tRaw > 0.82) {
    float closeT = clamp((tRaw - 0.82) / 0.17, 0.0, 1.0);
    float closeEase = closeT * closeT * (3.0 - 2.0 * closeT);
    float cGrain = snoise2(vec2(dot(p, dirB) * 2.2, dot(p, vec2(-dirB.y, dirB.x)) * 55.0 + 3.7));
    float cField = closeEase * 1.45 - 0.22 + 0.18 * cGrain;
    float fwC = max(fwidth(cField), 0.015) * 1.15;
    m = max(m, smoothstep(-fwC, fwC, cField));
  }

  return clamp(m, 0.0, 1.0);
}

// ============================================================================
// CUT 3: Stepped Kinetic Diagonal Chevron-Staircase Wipe Blocks (BL -> TR)
// ============================================================================
// Exact Euclidean distance to the stepped staircase boundary via complement-union:
// signedDist = dToBlack - dToWhite has ZERO internal seams and exact 1.5px analytic AA at every 90 deg step!
float sdHalfSlab(vec2 q, float frontX, float yMin, float yMax, bool isWhiteSide) {
  float dx = isWhiteSide ? (q.x - frontX) : (frontX - q.x);
  float yMid = 0.5 * (yMin + yMax);
  float yHalf = 0.5 * (yMax - yMin);
  float dy = abs(q.y - yMid) - yHalf;
  return length(max(vec2(dx, dy), 0.0)) + min(max(dx, dy), 0.0);
}

float evalSteppedDiagonalMatte(vec2 p, float tRaw, float pxSize) {
  // Diagonal BL -> TR travel axis (+31 deg)
  const vec2 dDir = vec2( 0.857167,  0.515038);
  const vec2 pDir = vec2(-0.515038,  0.857167);
  vec2 q = vec2(dot(p, dDir), dot(p, pDir));

  // 7 contiguous asymmetric architectural tiers tightly composed inside viewport -> 6-7 crisp visible steps at f146!
  // Zero gaps between filled tiers -> unified monumental stepped chevron staircase
  float yBounds[8];
  yBounds[0] = -1.10;
  yBounds[1] = -0.46;
  yBounds[2] = -0.29;
  yBounds[3] = -0.11;
  yBounds[4] =  0.10;
  yBounds[5] =  0.28;
  yBounds[6] =  0.46;
  yBounds[7] =  1.10;

  // Compact editorial phase stagger so ALL 7 stepped chevron tiers cascade visibly across the canvas at f146!
  float delays[7];
  delays[0] = 0.23; // outer lower-right step
  delays[1] = 0.14;
  delays[2] = 0.06;
  delays[3] = 0.00; // monumental leading center block
  delays[4] = 0.09;
  delays[5] = 0.17;
  delays[6] = 0.25; // outer upper-left step

  const float maxSpan = 1.0 - 0.25;
  float tProg = pow(tRaw, 0.84);
  float dToWhite = 1e5;
  float dToBlack = 1e5;

  for (int k = 0; k < 7; k++) {
    float tk = clamp((tProg - delays[k]) / maxSpan, 0.0, 1.0);
    // Clean cubic S-curve ease so every stepped tier advances smoothly in echelon
    float ease = tk * tk * (3.0 - 2.0 * tk);
    float frontK = mix(-1.14, 1.14, ease);

    float sdW = sdHalfSlab(q, frontK, yBounds[k], yBounds[k + 1], true);
    float sdB = sdHalfSlab(q, frontK, yBounds[k], yBounds[k + 1], false);
    dToWhite = min(dToWhite, max(sdW, 0.0));
    dToBlack = min(dToBlack, max(sdB, 0.0));
  }

  float signedDist = dToBlack - dToWhite;
  float aa = 1.45 * pxSize;
  return smoothstep(-aa, aa, signedDist);
}

// ============================================================================
// CUT 4: Circular Print-Screen Halftone Dot Bloom (22.5 deg Square Screen)
// ============================================================================
float evalSquareScreenDot(vec2 gp, vec2 cellG, vec2 origin, float bloomFront, float bandW, float tRaw, float fwGrid, float invScale) {
  // Inverse 22.5 deg rotation back to world space -> exact cell-quantized circular dot radius
  vec2 cellP = vec2(cellG.x * 0.9238795 + cellG.y * 0.3826834,
                   -cellG.x * 0.3826834 + cellG.y * 0.9238795) * invScale;
  vec2 dv = cellP - origin;
  float rCell = length(dv);
  float ang = atan(dv.y, dv.x);

  // Smooth organic circular risograph modulation (gentle 2-lobe editorial oval + low-freq Simplex, zero triangularity)
  float radialFade = smoothstep(0.05, 0.26, rCell);
  float organicMod = (0.030 * snoise2(vec2(cos(ang) * 1.15 + 2.3, sin(ang) * 1.15 - 1.7))
                    + 0.018 * cos(2.0 * ang - 0.55 + tRaw * 0.70)) * radialFade;
  float effR = rCell + organicMod;

  float uBand = clamp((bloomFront - effR) / bandW, 0.0, 1.0);
  // Square grid circles touch at r=0.50 and merge 100% solid white at r=sqrt(0.5)=0.7071 -> ramp to 0.76
  float dotR = clamp(uBand * 0.76 * smoothstep(0.0, 0.06, tRaw), 0.0, 0.76);

  // Mandatory outer #000000 margin gate: ZERO gray 0.5 sub-pixel specks outside bloom front!
  float inGate = step(0.055, dotR);
  if (inGate < 0.5) return 0.0;

  float dDot = dotR - length(gp - cellG);
  return smoothstep(-fwGrid, fwGrid, dDot);
}

float evalPrintHalftoneBloomMatte(vec2 p, float tRaw, float tEase, float pxSize) {
  // Classic editorial risograph 22.5 deg rotated square halftone print screen (NOT hex grid!)
  const float GRID_SCALE = 26.0;
  const float INV_SCALE = 1.0 / GRID_SCALE;
  // Off-center focal point at UV (0.38, 0.48) -> p = ((0.38-0.5)*16/9, 0.48-0.5) = (-0.2133, -0.0200)
  const vec2 origin = vec2(-0.213333, -0.020000);

  float easeC4 = mix(tRaw, tEase, 0.55);
  float bandW = 0.56;
  // Tuned exponent 1.18 so f208 frames the full dramatic circular halftone bloom (~48% white) while still hitting 100% white by f54
  float bloomFront = mix(-0.04, 1.98, pow(easeC4, 1.18));

  // Fast interior solid-white / exterior pure-black early-outs well clear of halftone ring
  float rApprox = length(p - origin);
  if (rApprox > bloomFront + 0.18) return 0.0;
  if (rApprox < bloomFront - bandW - 0.18 && tRaw > 0.10) return 1.0;

  // Rotate +22.5 deg into classic screen-print square lattice
  vec2 gp = vec2(p.x * 0.9238795 - p.y * 0.3826834,
                 p.x * 0.3826834 + p.y * 0.9238795) * GRID_SCALE;

  // Exact 4 surrounding square-grid corners -> 100% exact overlapping circles up to r=0.76 (ZERO Voronoi clipping!)
  vec2 base = floor(gp);
  float fwGrid = 1.40 * pxSize * GRID_SCALE;

  float m0 = evalSquareScreenDot(gp, base + vec2(0.0, 0.0), origin, bloomFront, bandW, tRaw, fwGrid, INV_SCALE);
  float m1 = evalSquareScreenDot(gp, base + vec2(1.0, 0.0), origin, bloomFront, bandW, tRaw, fwGrid, INV_SCALE);
  float m2 = evalSquareScreenDot(gp, base + vec2(0.0, 1.0), origin, bloomFront, bandW, tRaw, fwGrid, INV_SCALE);
  float m3 = evalSquareScreenDot(gp, base + vec2(1.0, 1.0), origin, bloomFront, bandW, tRaw, fwGrid, INV_SCALE);
  return max(max(m0, m1), max(m2, m3));
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 p = (px - 0.5 * uRes) / uRes.y;
  float pxSize = 1.0 / uRes.y;

  float f = clamp(uFrame, 0.0, 239.0);
  int cutIdx = int(floor(f / 60.0));
  float localF = mod(f, 60.0);

  // Bit-exact #000000 hold at cut start and #FFFFFF hold at cut end
  if (localF <= 3.0) {
    fragColor = vec4(0.0, 0.0, 0.0, 1.0);
    return;
  }
  if (localF >= 55.0) {
    fragColor = vec4(1.0, 1.0, 1.0, 1.0);
    return;
  }

  float tRaw = clamp((localF - 4.0) / 50.0, 0.0, 1.0);
  float tEase = tRaw * tRaw * (3.0 - 2.0 * tRaw);
  float matte = 0.0;

  if (cutIdx == 0) {
    // CUT 1 (f0..59, stillFrame=28): Twin Center-Out Torn Deckled Cotton-Rag Paper Split
    matte = evalTwinTornPaperMatte(p, tRaw, tEase, pxSize);
  } else if (cutIdx == 1) {
    // CUT 2 (f60..119, Q1=f88): Crossed Broad Dry-Bristle Gouache Paint Swipes
    matte = evalCrossedGouacheMatte(p, tRaw, pxSize);
  } else if (cutIdx == 2) {
    // CUT 3 (f120..179, Q2=f146): Stepped Kinetic Diagonal Chevron-Staircase Wipe Blocks
    matte = evalSteppedDiagonalMatte(p, tRaw, pxSize);
  } else {
    // CUT 4 (f180..239, Q3=f208): Off-Center 22.5 deg Circular Print-Screen Halftone Dot Bloom
    matte = evalPrintHalftoneBloomMatte(p, tRaw, tEase, pxSize);
  }

  fragColor = vec4(vec3(matte), 1.0);
}
`);

export const SCENE_META = {
  id: 'n32_04',
  filename: 'Multi-cut 4-in-1 tactile dry brush torn paper wipe pack luma matte 4K.mp4',
  width: 3840,
  height: 2160,
  aspect: '16:9',
  fps: 24,
  frames: 240,
  stillFrame: 28,
  stripFrames: [28, 88, 146, 208],
  profile: 'progressive_utility',
  overlayBg: 'luma_matte',
  loop: false,
  mode: 'light',
  monochrome: true,
  genre: 'luma_gradients_editorial',
  archetype: 'arch_multicut_luma_pack',
  archetypeUsed: 'arch_multicut_luma_pack',
  lightingGrammar: 'L10_LUMA_MATTE_GRADIENT',
};
