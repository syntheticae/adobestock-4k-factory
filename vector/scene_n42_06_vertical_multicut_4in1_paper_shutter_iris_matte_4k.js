import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V10.1 Scene n42_06 (c42_05 — R2 Draft Craft Polish)
// Multi-cut 4-in-1 vertical paper tear camera shutter iris matte 4K
// Archetype: arch_multicut_luma_pack | Genre: luma_gradients_editorial | Lighting: L10_LUMA_MATTE_GRADIENT
// Profile: progressive_utility | OverlayBg: luma_matte | Mode: light | Monochrome: true | loop: false | 9:16 Vertical 4K (2160x3840)
// Mutated >= 5/6 anti-similarity axes vs v8_donor_multicut_luma_pack, n37_06, and n40_06:
//   Cut 1 (f0..59,   still/Q0=f28): Top-to-bottom horizontal handmade two-layer deckled cotton-paper tear peeling downward
//                                   (non-periodic asymmetric hand-torn ledges + delaminated sheared cellulose fiber under-ply,
//                                    triangular-lattice rotated Simplex snoise2, ZERO Cartesian vnoise, 1.60px Euclidean AA)
//   Cut 2 (f60..119, Q1=f88):       Cascading 9-blade angled (+16.5-deg) Venetian architectural / cinema shutter slats pivoting open
//                                   sequentially top-to-bottom with crisp torsional angular lag & exact 1.60px analytical AA
//   Cut 3 (f120..179,Q2=f146):      Sweeping curved bottom-left to top-right circular-arc dry-chalk / charcoal-roller editorial swipe
//                                   with broad curved directional kasure dry-roller tracks & chunky cold-press paper-tooth skips (ZERO ink!)
//   Cut 4 (f180..239,Q3=f208):      Expanding 8-blade octagonal cinema camera aperture iris rotating open from center surrounded by
//                                   a 7-ring uniform-32 brick-staggered concentric circular halftone collar (hard step(0.055, dotR))
export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// non-loop-progressive

vec3 mod289_3(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289_2(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute3(vec3 x) { return mod289_3(((x * 34.0) + 1.0) * x); }

// True triangular-lattice rotated 2D Simplex noise (ZERO Cartesian vnoise grid artifacts)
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
// CUT 1 (f0..59, still/Q0=f28): Top-to-Bottom Horizontal Two-Layer Deckled Cotton-Paper Tear
// ============================================================================
// Non-periodic asymmetric hand-torn editorial contour (+9.5 deg rising left-to-right with crisp natural stepped ledges,
// ZERO repeating sine hills!)
float deckleMacroY(float x) {
  return 0.165 * x
       - 0.044 * tanh((x + 0.24) * 8.5)
       + 0.052 * tanh((x - 0.06) * 7.2)
       - 0.028 * tanh((x - 0.31) * 12.0);
}

// Layer 1: Primary dense archival cotton-rag sheet tear contour (strictly single-valued -> ZERO detached specks!)
float cottonCoreTearY(float x) {
  float xW = x + 0.014 * snoise2(x * 3.8 * vec2(0.8192, 0.5736) + vec2(4.1, -2.7));
  float m1 = 0.028 * snoise2(xW *   2.7 * vec2( 0.9063,  0.4226) + vec2( 5.7,  3.2));
  float m2 = 0.015 * snoise2(xW *   7.3 * vec2(-0.5299,  0.8480) + vec2(-9.4,  6.1));
  float f1 = snoise2(xW *  22.0 * vec2( 0.7431, -0.6691) + vec2( 8.9, -4.2));
  float f2 = snoise2(xW *  58.0 * vec2(-0.3420,  0.9397) + vec2(-3.7, 12.6));
  float f3 = snoise2(xW * 146.0 * vec2( 0.9659,  0.2588) + vec2(14.3, -9.1));

  // Crisp jagged angular paper fracture shelves + organic ragged cellulose bursts
  float ragBurst = 0.42 + 0.58 * smoothstep(-0.26, 0.48, snoise2(xW * 8.5 * vec2(0.3907, 0.9205) + vec2(-2.4, 8.7)));
  float shelf = 0.0105 * (sign(f1) * pow(abs(f1), 0.86)) + 0.0052 * (sign(f2) * pow(abs(f2), 0.82));
  float micro = 0.0026 * f3 * ragBurst;
  return deckleMacroY(x) + m1 + m2 + shelf + micro;
}

// Layer 2: Delaminated ragged cellulose deckle under-ply protruding organically beneath Layer 1
// Evaluated in sheared pull-axis coordinate xS -> authentic overhanging torn cotton fibers, 100% rooted to Layer 1!
float cottonUnderPlyY(float xS, float coreY) {
  // Broad asymmetric delamination zones (wider organic spacing -> dramatic torn cotton plumes without periodic rhythm!)
  float delamEnv = smoothstep(-0.28, 0.52, snoise2(xS * 3.9 * vec2(0.6428, 0.7660) + vec2(12.6, -4.1)));
  float baseDrop = 0.007 + 0.036 * delamEnv;

  // Multi-scale torn cellulose fiber wisps along rotated triangular-lattice Simplex directions
  float w1 = snoise2(xS *  19.0 * vec2(-0.7660,  0.6428) + vec2(-11.4,  4.9));
  float w2 = snoise2(xS *  48.0 * vec2( 0.4226, -0.9063) + vec2(  6.7, 15.2));
  float w3 = snoise2(xS * 118.0 * vec2( 0.8829,  0.4695) + vec2(-14.1, -8.3));
  float w4 = snoise2(xS * 240.0 * vec2(-0.2588, -0.9659) + vec2( 18.6,  7.4));
  float w5 = snoise2(xS * 385.0 * vec2( 0.6157,  0.7880) + vec2( -9.5, 23.1));

  // Crisp protruding cellulose teeth across BOTH protruding shelves & recessed bays (always rooted to Layer 1!)
  float fiberMask = 0.42 + 0.58 * delamEnv;
  float plume = 0.0135 * (0.5 + 0.5 * w1)
              + 0.0092 * (sign(w2) * pow(abs(w2), 0.78))
              + 0.0056 * (sign(w3) * pow(abs(w3), 0.75))
              + 0.0030 * w4
              + 0.0014 * w5;

  float offsetDown = max(0.0015, baseDrop + plume * fiberMask);
  return coreY - offsetDown;
}

float cut1HorizontalTwoLayerCottonTear(vec2 p, float tRaw, float tEase, float pxSize) {
  // Smooth top-to-bottom peel downward across 9:16 portrait frame (+1.10 -> -1.10)
  float tProg = mix(tEase, tRaw, 0.20);
  float frontY = mix(1.10, -1.10, tProg);

  // Stage 1 fast narrow-band reject (>80% of 4K pixels skip ALL Simplex calls!)
  float yMacro = frontY + deckleMacroY(p.x);
  float roughDy = p.y - yMacro;
  if (roughDy >  0.15) return 1.0;
  if (roughDy < -0.22) return 0.0;

  float aa = 1.60 * pxSize;

  // Evaluate Layer 1 (Primary dense cotton sheet tear)
  float yCore = frontY + cottonCoreTearY(p.x);
  float dyCore = p.y - yCore;
  if (dyCore > 0.016) return 1.0;

  float maskCore = 0.0;
  if (dyCore > -0.016) {
    float yCoreR = frontY + cottonCoreTearY(p.x + pxSize);
    float slopeC = (yCoreR - yCore) / pxSize;
    float dEuclidC = dyCore * inversesqrt(1.0 + slopeC * slopeC);
    maskCore = smoothstep(-aa, aa, dEuclidC);
  }

  // Evaluate Layer 2 (Delaminated ragged cellulose deckle under-ply with 11-deg organic pull shear)
  float shearX = p.x + 0.19 * clamp(p.y - yCore, -0.10, 0.02);
  float yPly = cottonUnderPlyY(shearX, yCore);
  float dyPly = p.y - yPly;
  if (dyPly < -0.024) return maskCore;
  if (dyPly >  0.024) return 1.0;

  // 2-tap exact 2D gradient normalization for Layer 2 sheared overhanging cellulose fibers -> razor-crisp 1.60px AA!
  float yCorePx = frontY + cottonCoreTearY(p.x + pxSize);
  float shearXPx = (p.x + pxSize) + 0.19 * clamp(p.y - yCorePx, -0.10, 0.02);
  float dyPlyPx = p.y - cottonUnderPlyY(shearXPx, yCorePx);

  float shearXPy = p.x + 0.19 * clamp((p.y + pxSize) - yCore, -0.10, 0.02);
  float dyPlyPy = (p.y + pxSize) - cottonUnderPlyY(shearXPy, yCore);

  vec2 gradPly = vec2(dyPlyPx - dyPly, dyPlyPy - dyPly) / pxSize;
  float dEuclidPly = dyPly / max(length(gradPly), 1.0);
  float maskPly = smoothstep(-aa, aa, dEuclidPly);

  return max(maskCore, maskPly);
}

// ============================================================================
// CUT 2 (f60..119, Q1=f88): Cascading 9-Blade Angled Venetian Cinema Shutter
// ============================================================================
// 9 parallel architectural Venetian slats (+16.5 deg rake) pivoting open sequentially top-to-bottom
// with clean torsional angular lag along each slat & exact analytical 1.60px Euclidean AA!
float evalVenetianSlat(vec2 q, float k, float tRaw, float aa) {
  const float SLATS   = 9.0;
  const float SPAN    = 2.02;
  const float SLAT_H  = SPAN / SLATS;
  const float INV_DUR = 1.0 / 0.50;

  // Top-to-bottom sequential cascade (k=0 at top +q.y -> k=8 at bottom -q.y)
  // Tuned so all 9 slats articulate boldly at f88 (slat 8 opens into a clean visible light shaft, slat 0 keeps a crisp dark bar)
  float startK = (k / (SLATS - 1.0)) * 0.36;
  // Clean torsional angular lag across slat length q.x (left linkage leads right end slightly as slat pivots open!)
  float uX = clamp(q.x / 0.65, -1.0, 1.0);
  float lagX = 0.045 * (uX + 1.0);
  float tk = clamp((tRaw - startK - lagX) * INV_DUR, 0.0, 1.0);
  if (tk <= 0.0005) return 0.0;

  float ease = tk * tk * (3.0 - 2.0 * tk);
  // Slight +1.6% seal overlap at full open welds adjacent Venetian slats seamlessly to 100% #FFFFFF (ZERO 1px seam!)
  float halfOpen = 0.5 * SLAT_H * 1.016 * ease;
  float yMid = SPAN * 0.5 - (k + 0.5) * SLAT_H;
  float dy = abs(q.y - yMid);
  float dRaw = halfOpen - dy;

  // Exact analytical slope d(halfOpen)/d(q.x) -> exact Euclidean distance & razor-crisp 1.60px AA!
  float inRampX = step(-0.65, q.x) * step(q.x, 0.65) * step(0.0005, tk) * step(tk, 0.9995);
  float dEaseDtk = 6.0 * tk * (1.0 - tk);
  float dtkDqx = (-0.045 / 0.65) * INV_DUR * inRampX;
  float slope = (0.5 * SLAT_H * 1.016) * dEaseDtk * dtkDqx;

  float dEuclid = dRaw * inversesqrt(1.0 + slope * slope);
  return smoothstep(-aa, aa, dEuclid);
}

float cut2CascadingVenetianShutter(vec2 p, float tRaw, float pxSize) {
  // Architectural +16.5 deg diagonal Venetian rake across tall 9:16 portrait screen
  const float C_ANG = 0.9588197;
  const float S_ANG = 0.2840153;
  vec2 q = vec2(p.x * C_ANG - p.y * S_ANG, p.x * S_ANG + p.y * C_ANG);

  const float SLATS = 9.0;
  const float SPAN  = 2.02;
  float lane = ((SPAN * 0.5 - q.y) / SPAN) * SLATS;
  float idx = clamp(floor(lane), 0.0, SLATS - 1.0);
  float aa = 1.60 * pxSize;

  // Evaluate own slat + immediate upper & lower neighbors for seamless overlap fusion when open
  float m = evalVenetianSlat(q, idx, tRaw, aa);
  if (idx > 0.5) {
    m = max(m, evalVenetianSlat(q, idx - 1.0, tRaw, aa));
  }
  if (idx < SLATS - 1.5) {
    m = max(m, evalVenetianSlat(q, idx + 1.0, tRaw, aa));
  }
  return clamp(m, 0.0, 1.0);
}

// ============================================================================
// CUT 3 (f120..179, Q2=f146): Sweeping Curved Dry-Chalk / Charcoal-Roller Diagonal Swipe (BL -> TR Arc)
// ============================================================================
// Pronounced circular arm-sweep arc centered at C=(1.48, -1.04) sweeping Bottom-Left -> Top-Right across 9:16 portrait!
// Tactile curved directional kasure dry-chalk drag bands (~4.5:1 aspect curving concentrically along the BL->TR arc)
// + chunky plateau cold-press cotton-paper tooth skips (>=12px at 4K, ZERO liquid ink drops or pinprick dust!).
float evalCurvedChalkField(vec2 p, float phiFront, float grainMask) {
  const vec2 PIVOT = vec2(1.48, -1.04);
  vec2 d = vec2(PIVOT.x - p.x, p.y - PIVOT.y); // dx >= 0.98, dy >= 0.15 -> Quadrant 1 everywhere, ZERO atan seam!
  float rad = length(d);
  float phi = atan(d.y, d.x);

  // Bold sweeping curved charcoal-roller wrist arc across the 9:16 diagonal center
  float rRel = rad - 1.809;
  float arcBow = 0.115 - 0.125 * (rRel * rRel) + 0.028 * sin(rad * 4.8 - 0.5);
  float behind = (phiFront + arcBow) - phi;

  // Concentric arc-length coordinates strictly aligned to curved BL -> TR roller sweep
  float arcS = rad * phi;
  float arcR = rad;

  // Tactile curved kasure dry-chalk / charcoal-roller drag bands (4.5:1 aspect curving smoothly BL -> TR, zero comb needles!)
  vec2 kCoordA = vec2(arcS * 3.1, arcR * 15.0);
  vec2 kCoordB = vec2(arcS * 6.8 + 3.7, arcR * 33.0 - 5.4);
  float kasureA = snoise2(kCoordA + vec2(2.4, -3.1));
  float kasureB = snoise2(kCoordB + vec2(-5.8, 4.9));
  float kasure = 0.64 * kasureA + 0.36 * kasureB;

  // Chunky cold-press cotton-paper tooth skips (rotated triangular-lattice Simplex <= 56.0 -> tactile >=12px dry-chalk mineral clusters!)
  vec2 p1 = vec2(p.x *  0.9063 - p.y * 0.4226, p.x * 0.4226 + p.y *  0.9063);
  vec2 p2 = vec2(p.x *  0.3420 - p.y * 0.9397, p.x * 0.9397 + p.y *  0.3420);
  vec2 p3 = vec2(p.x * -0.5736 - p.y * 0.8192, p.x * 0.8192 + p.y * -0.5736);

  float t1 = snoise2(p1 * 13.0 + vec2( 2.7, -5.3));
  float t2 = snoise2(p2 * 28.0 + vec2(-7.1,  4.4));
  float t3 = snoise2(p3 * 54.0 + vec2( 9.3, -8.8));
  float paperTooth = 0.44 * t1 + 0.38 * t2 + 0.18 * t3;

  // Plateau-shaped dry-chalk response: unmistakable curved kasure roller streaks + chunky cold-press paper-tooth skips!
  float dryMedia = tanh((0.55 * kasure + 0.45 * paperTooth) * 1.62) * grainMask;

  // Bold sweeping dry-chalk band (width ~0.29 rad) with crisp entry/exit ramp eliminating stray outer dust
  float sNorm = clamp((behind + 0.045) / 0.290, 0.0, 1.0);
  float sEase = sNorm * sNorm * (3.0 - 2.0 * sNorm);
  float thresh = mix(1.16, -1.14, sEase);
  return dryMedia - thresh;
}

float cut3CurvedDryChalkSwipe(vec2 p, float tRaw, float tEase, float pxSize) {
  const vec2 PIVOT = vec2(1.48, -1.04);
  // Calibrated so f146 (localF=26, tRaw=0.44, tEase=0.410) sweeps boldly across the 9:16 diagonal center (~50% white / ~50% black!)
  float tProg = mix(pow(tEase, 0.78), tRaw, 0.30);
  float phiFront = mix(-0.16, 1.56, tProg);
  float grainMask = smoothstep(0.0, 0.06, tProg) * (1.0 - smoothstep(0.92, 0.99, tProg));

  // Stage 1 fast global angular early-outs (skips ALL Simplex noise & gradient taps on >68% of 4K pixels!)
  vec2 d = vec2(PIVOT.x - p.x, p.y - PIVOT.y);
  float rad = length(d);
  float phi = atan(d.y, d.x);
  float rRel = rad - 1.809;
  float arcBow = 0.115 - 0.125 * (rRel * rRel) + 0.028 * sin(rad * 4.8 - 0.5);
  float behind = (phiFront + arcBow) - phi;

  if (behind >  0.27) return 1.0;
  if (behind < -0.07) return 0.0;

  float dField = evalCurvedChalkField(p, phiFront, grainMask);
  if (dField >  0.30) return 1.0;
  if (dField < -0.30) return 0.0;

  // Compact 2-tap 2D Euclidean gradient normalization -> razor-crisp 1.60px AA & fast SwiftShader!
  float hPx = evalCurvedChalkField(p + vec2(pxSize, 0.0), phiFront, grainMask);
  float hPy = evalCurvedChalkField(p + vec2(0.0, pxSize), phiFront, grainMask);
  vec2 grad = vec2(hPx - dField, hPy - dField) / pxSize;
  float dEuclid = dField / max(length(grad), 4.0);

  float aa = 1.60 * pxSize;
  return smoothstep(-aa, aa, dEuclid);
}

// ============================================================================
// CUT 4 (f180..239, Q3=f208): Expanding 8-Blade Octagonal Cinema Aperture Iris + Staggered Circular Halftone Collar
// ============================================================================
// Exact 8-blade rotating cinema camera aperture iris + 7-ring uniform-32 brick-staggered concentric circular halftone collar.
// Constant N=32 across all 7 rings gives 100% mathematically flawless spiral brick stagger (ZERO beat-frequency collisions!),
// full unclipped Ring 0 inside 9:16 width at f208, clean gap around straight octagonal blades, and hard step(0.055, dotR) gate!
float cut4OctagonalIrisHalftone(vec2 p, float tRaw, float tEase, float pxSize) {
  float aa = 1.60 * pxSize;

  // Expanding 8-blade octagonal cinema camera aperture iris with smooth mechanical blade rotation
  float rot = 0.3926991 + (1.0 - tEase) * 0.54;
  float polyD = -1e5;
  for (int k = 0; k < 8; k++) {
    float a = float(k) * (TAU / 8.0) + rot;
    polyD = max(polyD, dot(p, vec2(cos(a), sin(a))));
  }

  // Sweeps from -0.02 (closed) through ~0.348 at f208 (entire octagon + full Ring 0 fit inside 9:16 width!) to 1.15 (> corner 1.020)
  float irisR = mix(-0.02, 1.15, pow(tEase, 1.52));
  float dIris = irisR - polyD;
  float coreIris = smoothstep(-aa, aa, dIris);
  if (coreIris >= 0.9995) return 1.0;

  // 7-ring uniform-32 brick-staggered concentric circular editorial halftone dot transition collar
  // Starts cleanly outside octagonal circumradius (irisR / cos(22.5 deg) = 1.082392 * irisR) -> ZERO blade scalloping!
  const float DR      = 0.056;
  const float M_RINGS = 7.0;
  const float N_DOTS  = 32.0; // exact 4x8 symmetry across all 7 rings -> flawless interlocking brick stagger!
  float r0 = max(irisR, 0.0) * 1.082392 + 0.048;
  float r = length(p);

  // Fast global early-out: dark outer margin stays 100% bit-exact #000000!
  if (r < r0 - 0.5 * DR || r > r0 + (M_RINGS - 0.5) * DR) {
    return coreIris;
  }

  float mf = clamp(floor((r - r0) / DR + 0.5), 0.0, M_RINGS - 1.0);
  float rRing = r0 + mf * DR;

  // Graduated editorial halftone dot size across the 7 concentric staggered rings (Ring 0 bold -> Ring 6 crisp fine)
  float bandT = 1.0 - mf / (M_RINGS - 0.25);
  float startRamp = smoothstep(0.0, 0.12, tRaw);
  float dotR = bandT * 0.45 * startRamp;

  // MANDATORY hard halftone gate: ZERO stray 0.5 grey speckles in outer #000000 margin!
  float dotOn = step(0.055, dotR);
  if (dotOn < 0.5) {
    return coreIris;
  }

  const float SECTOR = TAU / N_DOTS;
  float stagger = mod(mf, 2.0) * 0.5;
  // Subtle counter-rotation of circular halftone lens collar against expanding 8-blade aperture iris
  float ringRot = -0.26 * rot;

  float ang = atan(p.y, p.x) - ringRot;
  float kAng = floor(ang / SECTOR - stagger + 0.5);
  float dotAng = (kAng + stagger) * SECTOR + ringRot;
  vec2 dotPos = rRing * vec2(cos(dotAng), sin(dotAng));

  // Scale normalized dotR to isotropic screen units, capped safely below angular pitch so dots never collide at launch
  float maxSafeR = min(0.47 * DR, 0.38 * (TAU * rRing / N_DOTS));
  float dotRadScreen = min(dotR * DR, maxSafeR);

  float dDot = dotRadScreen - length(p - dotPos);
  float halftone = smoothstep(-aa, aa, dDot) * dotOn;

  return clamp(max(coreIris, halftone), 0.0, 1.0);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  // Isotropic 9:16 portrait coordinates: p.x in [-0.5..+0.5], p.y in [-0.8889..+0.8889]
  vec2 p = (px - 0.5 * uRes) / uRes.x;
  float pxSize = 1.0 / uRes.x;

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
    matte = cut1HorizontalTwoLayerCottonTear(p, tRaw, tEase, pxSize);
  } else if (cutIdx == 1) {
    matte = cut2CascadingVenetianShutter(p, tRaw, pxSize);
  } else if (cutIdx == 2) {
    matte = cut3CurvedDryChalkSwipe(p, tRaw, tEase, pxSize);
  } else {
    matte = cut4OctagonalIrisHalftone(p, tRaw, tEase, pxSize);
  }

  fragColor = vec4(vec3(matte), 1.0);
}
`);

export const SCENE_META = {
  id: 'n42_06',
  conceptId: 'c42_05',
  filename: 'Multi-cut 4-in-1 vertical paper tear camera shutter iris matte 4K.mp4',
  width: 2160,
  height: 3840,
  aspect: '9:16',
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
