import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V8 Scene n33_04 (c33_08) — Multi-cut 4-in-1 editorial paper brush wipe pack vertical luma 4K
// Archetype: arch_multicut_luma_pack | Genre: luma_gradients_editorial | Lighting: L10_LUMA_MATTE_GRADIENT
// Profile: progressive_utility | OverlayBg: luma_matte | Loop: false | Monochrome: true | 9:16 Vertical 4K (2160x3840)
// 4 Independent 60f pure #000000 -> #FFFFFF vertical editorial luma matte wipes (bit-exact #000 at localF<=3, #FFF at localF>=55):
//   Cut 1 (f0..59,   stillFrame=28, Q0=f28):  Vertical center-out twin hand-torn archival deckled paper split (narrow-band |dRough|<0.135 Simplex gating)
//   Cut 2 (f60..119, Q1=f88):                 3 bold vertical-sweeping dry-bristle gouache paint columns (alternating TD/BU/TD, narrow-band early-out)
//   Cut 3 (f120..179, Q2=f146):               3 bold staggered editorial magazine guillotine panels (18-deg oblique bevels, zero louvers, lateral seam seal)
//   Cut 4 (f180..239, Q3=f208):               Portrait 8-blade chamfered diamond-octagon aperture + cleanly separated 45-deg diamond-lattice halftone rim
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
// CUT 1: Vertical Center-Out Twin Hand-Torn Archival Deckled Paper Split
// ============================================================================
// Cheap analytic macro hand-rip centerline (ZERO Simplex -> used inside coarse narrow-band test)
float evalMacroAnalytic(float s) {
  float sway = 0.025 * sin(s * 5.2 + 0.45) - 0.014 * cos(s * 9.6 - 0.85);
  float jogA = 0.018 * tanh((s - 0.11) * 8.5) - 0.015 * tanh((s + 0.16) * 9.5);
  return sway + jogA;
}

// 6-octave perpendicular cotton-rag paper fiber fracture + crisp micro-hairs
// Evaluated ONLY inside the narrow band |dRough| < 0.135 -> skips >80% of 4K pixels!
float tearProfile1D(float s, float seed) {
  // Shared low-frequency complementary macro rip (common seed 2.3) + per-edge cotton deckle
  float fMacro = 0.032 * snoise2(s * 3.2 * vec2( 0.9397,  0.3420) + vec2(2.3,  4.1))
               + 0.016 * snoise2(s * 7.8 * vec2(-0.4540,  0.8910) + vec2(6.9, -2.8));

  // Alternating sheared paper bevels & ragged cotton pulp tufts (strictly single-valued -> ZERO camo blobs)
  float pulpBurst = 0.36 + 0.64 * smoothstep(-0.30, 0.55, snoise2(s * 9.5 * vec2(0.3090, 0.9511) + vec2(seed * 3.7, -2.1)));

  float f1 = snoise2(s *  17.5 * vec2( 0.8192,  0.5736) + vec2( seed * 2.9,  5.1));
  float f2 = snoise2(s *  44.0 * vec2(-0.6293,  0.7771) + vec2(-seed * 4.3, 10.8));
  float f3 = snoise2(s * 112.0 * vec2( 0.2756, -0.9613) + vec2( seed * 7.1, -6.4));
  float f4 = snoise2(s * 245.0 * vec2(-0.9135, -0.4067) + vec2(13.7 + seed,  8.2));
  float f5 = snoise2(s * 410.0 * vec2( 0.5446,  0.8387) + vec2(-8.6, 17.9 + seed));

  float coarseDeckle = 0.0145 * f1 + 0.0086 * (sign(f2) * pow(abs(f2), 0.86));
  float fineFibers   = (0.0054 * (sign(f3) * pow(abs(f3), 0.82)) + 0.0028 * f4 + 0.0015 * f5) * pulpBurst;
  return fMacro + coarseDeckle + fineFibers;
}

float evalVerticalTwinTearMatte(vec2 p, float tRaw, float tEase, float pxSize) {
  // Gently tilted horizontal centerline y = 0.04 * p.x
  const vec2 nDir = vec2(-0.039968, 0.999201); // vertical parting axis
  const vec2 tDir = vec2( 0.999201, 0.039968); // horizontal tear axis
  float across = dot(p, nDir);
  float along  = dot(p, tDir);

  // Calibrated progression: ~47% white split at f28 (tRaw=0.48), 100% solid white by f54 (tRaw=1.0)
  float openCurve = pow(mix(tEase, tRaw, 0.18), 1.30);
  float halfGapBase = 1.14 * openCurve;
  if (halfGapBase <= 1e-4) return 0.0;

  // Organic asymmetrically-zipped hand tear opening outward toward top (+0.89) and bottom (-0.89)
  float zipWave = 1.0 + 0.080 * sin(along * 4.4 - 0.55) * (1.0 - smoothstep(0.65, 0.95, tRaw));
  float splitTop = halfGapBase * 1.030 * zipWave;
  float splitBot = halfGapBase * 0.970 * (2.0 - zipWave * 0.92);

  // Narrow-band Simplex gating: compute coarse distance to upper & lower tear fronts FIRST (0 Simplex!)
  float macroA = evalMacroAnalytic(along);
  float dRoughTop = (macroA + splitTop) - across;
  float dRoughBot = across - (macroA - splitBot);

  const float BAND = 0.135; // strictly < 0.14 while safely > max Simplex swing (~0.090)
  if (dRoughTop < -BAND || dRoughBot < -BAND) return 0.0;
  if (dRoughTop >  BAND && dRoughBot >  BAND) return 1.0;

  float deckleAmt = smoothstep(0.0, 0.08, tRaw);
  float dTop = dRoughTop;
  float dBot = dRoughBot;

  // Evaluate ONLY the active front(s) inside |dRough| < 0.135 -> cuts Simplex load in half again!
  if (abs(dRoughTop) < BAND) {
    float tearTop = tearProfile1D(along, 1.9);
    float microTop = snoise2(vec2(along * 355.0, 5.3)) * 0.0018;
    dTop = (macroA + splitTop + deckleAmt * (tearTop + microTop)) - across;
  }
  if (abs(dRoughBot) < BAND) {
    float tearBot = tearProfile1D(along, 8.7);
    float microBot = snoise2(vec2(along * 355.0, 14.1)) * 0.0018;
    dBot = across - (macroA - splitBot + deckleAmt * (tearBot + microBot));
  }

  float dSplit = min(dTop, dBot);
  // Cap fwidth strictly below narrow-band margin -> ZERO branch-boundary hairline artifacts!
  float fwSplit = clamp(fwidth(dSplit) * 1.15, 1.15 * pxSize, 2.8 * pxSize);
  return smoothstep(-fwSplit, fwSplit, dSplit);
}

// ============================================================================
// CUT 2: 3 Bold Vertical-Sweeping Dry-Bristle Gouache Paint Columns
// ============================================================================
float evalVerticalDryBrushCol(vec2 p, float xOffset, float halfWBase, float dirSign, float tb, float globalClose, float seed, float pxSize) {
  if (tb <= 0.001) return 0.0;

  // Unified gentle monotonic calligraphic S-bow along p.y shared by all 3 columns (ZERO V-kink cliff!)
  float curveX = xOffset + 0.028 * sin(p.y * 1.95 + 0.35) - 0.015 * (p.y * p.y - 0.30);
  float n = p.x - curveX;
  // Screen-space p.y increases upward (+0.89 = top, -0.89 = bottom); dirSign=-1 sweeps top->down, +1 sweeps bottom->up
  float sy = dirSign > 0.0 ? p.y : -p.y;

  // Smooth lateral expansion near end of cut so all 3 portrait columns seal to 100% #FFFFFF with zero gaps
  float halfW = mix(halfWBase, halfWBase + 0.042, globalClose);

  // Vertical sweep front covering full portrait span [-0.889 .. +0.889] + staggered bristle head
  float front = mix(-1.16, 1.24, tb);
  float behindTip = front - sy;

  // Narrow-band bounding early-out: skip ALL Simplex bristle math outside stroke width or ahead of head!
  if (abs(n) > halfW + 0.058 || behindTip < -0.24) return 0.0;

  // Solid-core inner early-out well away from edges/tip/kasure rims (zero fwidth artifact risk)
  if (abs(n) < halfW * 0.46 && behindTip > 0.48 && tb > 0.25) return 1.0;

  float tipRound = smoothstep(-0.06, 0.30, behindTip);
  float wLocal = halfW * (0.80 + 0.20 * tipRound) * smoothstep(0.0, 0.07, tb);

  // Crisp directional horsehair bristle strands strictly aligned along vertical stroke tangent sy
  float bCoarse = snoise2(vec2(n *  38.0 + seed * 5.3, sy * 1.15 + seed * 2.7));
  float bFine   = snoise2(vec2(n * 124.0 - seed * 4.1, sy * 2.85 - seed * 1.8));
  float bristle = bCoarse * 0.62 + bFine * 0.38;

  // Tactile bristle-fringe vertical column edges (clamped fwidth prevents any early-out quad spike)
  float edgeDist = wLocal + bristle * 0.024 - abs(n);
  float fwEdge = clamp(fwidth(edgeDist) * 1.15, 1.15 * pxSize, 2.8 * pxSize);
  float maskSide = smoothstep(-fwEdge, fwEdge, edgeDist);
  if (maskSide <= 0.001) return 0.0;

  // Tapered staggered horsehair bristle head (ZERO boxy square brush ends)
  float normN = clamp(abs(n) / max(wLocal, 0.015), 0.0, 1.25);
  float tuftHead = snoise2(vec2(n * 15.5 + seed * 3.1, seed * 1.9));
  float domeCurve = -0.075 * normN * normN;
  float headDist = behindTip + tuftHead * 0.155 + bCoarse * 0.062 + bFine * 0.030 + domeCurve;
  float fwHead = clamp(fwidth(headDist) * 1.15, 1.15 * pxSize, 3.2 * pxSize);
  float maskHead = smoothstep(-fwHead, fwHead, headDist);
  if (maskHead <= 0.001) return 0.0;

  // Binary dry-brush kasure skips strictly near sweeping tip & outer column rims (zero grey wash)
  float fillBody = smoothstep(0.05, 0.42, behindTip) * (1.0 - smoothstep(0.46, 0.90, normN));
  float dryField = bristle * 1.05 + 0.14 + fillBody * 1.08 + globalClose * 1.25;
  float fwDry = clamp(fwidth(dryField) * 1.15, 0.014, 0.065);
  float maskDry = smoothstep(-fwDry, fwDry, dryField);

  return maskSide * maskHead * maskDry;
}

float evalVerticalGouacheMatte(vec2 p, float tRaw, float pxSize) {
  // Alternating top-down / bottom-up / top-down staggered cubic timings tuned for dramatic f88 (~50% white)
  float t1 = clamp(tRaw / 0.70, 0.0, 1.0);
  float t2 = clamp((tRaw - 0.12) / 0.68, 0.0, 1.0);
  float t3 = clamp((tRaw - 0.23) / 0.68, 0.0, 1.0);
  t1 = t1 * t1 * (3.0 - 2.0 * t1);
  t2 = t2 * t2 * (3.0 - 2.0 * t2);
  t3 = t3 * t3 * (3.0 - 2.0 * t3);

  float globalClose = smoothstep(0.74, 0.95, tRaw);

  // Left: top-down (-1.0), Center: bottom-up (+1.0), Right: top-down (-1.0)
  float m = evalVerticalDryBrushCol(p, -0.33, 0.205, -1.0, t1, globalClose, 1.7, pxSize);
  if (m >= 0.999) return 1.0;
  m = max(m, evalVerticalDryBrushCol(p,  0.00, 0.205,  1.0, t2, globalClose, 5.4, pxSize));
  if (m >= 0.999) return 1.0;
  m = max(m, evalVerticalDryBrushCol(p,  0.33, 0.205, -1.0, t3, globalClose, 9.8, pxSize));

  // Crisp dry-bristle final seal over tRaw in [0.86..0.99] guaranteeing 100% #FFFFFF before localF = 55
  if (tRaw > 0.86 && m < 0.999) {
    float cT = clamp((tRaw - 0.86) / 0.13, 0.0, 1.0);
    float cEase = cT * cT * (3.0 - 2.0 * cT);
    float cGrain = snoise2(vec2(p.x * 48.0 + 3.1, p.y * 2.0));
    float cField = cEase * 1.45 - 0.22 + 0.18 * cGrain;
    float fwC = clamp(fwidth(cField) * 1.15, 0.014, 0.065);
    m = max(m, smoothstep(-fwC, fwC, cField));
  }
  return clamp(m, 0.0, 1.0);
}

// ============================================================================
// CUT 3: 3 Bold Staggered Editorial Magazine Guillotine Panels (Louver-Free!)
// ============================================================================
float evalGuillotinePanel(vec2 p, float xMin, float xMax, float xCenter, float dirSign, float tk, float pxSize) {
  if (tk <= 0.001) return 0.0;
  float ease = tk * tk * (3.0 - 2.0 * tk);
  // 18-degree oblique guillotine leading bevel (cos 18 = 0.951057, tan 18 = 0.324920)
  const float COS18 = 0.9510565;
  const float TAN18 = 0.3249197;

  float front = mix(-0.98, 0.99, ease);
  float sy = dirSign * p.y;
  float dSide  = min(p.x - xMin, xMax - p.x);
  float dBevel = (front - sy - TAN18 * (p.x - xCenter)) * COS18;
  float dPanel = min(dSide, dBevel);

  float fwP = max(fwidth(dPanel), pxSize) * 1.15;
  return smoothstep(-fwP, fwP, dPanel);
}

float evalEditorialGuillotineMatte(vec2 p, float tRaw, float pxSize) {
  // Clean cubic stagger across EXACTLY 3 wide magazine columns (Left TD, Center BU, Right TD)
  float t0 = clamp(tRaw / 0.75, 0.0, 1.0);
  float t1 = clamp((tRaw - 0.08) / 0.75, 0.0, 1.0);
  float t2 = clamp((tRaw - 0.17) / 0.75, 0.0, 1.0);

  // Crisp editorial black column gutter mid-cut that smoothly expands laterally to overlap & seal 100% #FFFFFF by f54
  float gap = mix(0.0110, -0.015, smoothstep(0.66, 0.93, tRaw));

  float m0 = evalGuillotinePanel(p, -0.55,        -0.17 - gap, -0.335, -1.0, t0, pxSize);
  float m1 = evalGuillotinePanel(p, -0.17 + gap,   0.17 - gap,  0.000,  1.0, t1, pxSize);
  float m2 = evalGuillotinePanel(p,  0.17 + gap,   0.55,        0.335, -1.0, t2, pxSize);
  return clamp(max(max(m0, m1), m2), 0.0, 1.0);
}

// ============================================================================
// CUT 4: Portrait 8-Blade Chamfered Diamond-Octagon Aperture + 45-deg Halftone Rim
// ============================================================================
// Portrait-proportioned 8-blade mechanical chamfered diamond-octagon metric
float evalDiamondOctagonD(vec2 p, float ca, float sa) {
  vec2 q = p * vec2(1.16, 0.86);
  vec2 r = vec2(q.x * ca - q.y * sa, q.x * sa + q.y * ca);
  float dDiag = (abs(r.x) + abs(r.y)) * 0.70710678;
  float dCard = max(abs(r.x), abs(r.y)) * 0.90;
  return max(dDiag, dCard);
}

float evalPortraitOctagonHalftoneMatte(vec2 p, float tRaw, float tEase, float pxSize) {
  float rot = (1.0 - tEase) * 0.42;
  float ca = cos(rot);
  float sa = sin(rot);

  float polyD = evalDiamondOctagonD(p, ca, sa);
  float irisR = mix(-0.02, 1.05, pow(tEase, 1.40));

  // Fast interior solid-white / exterior pure-black early-outs
  if (polyD < irisR - 0.015) return 1.0;
  if (polyD > irisR + 0.22)  return 0.0;

  float dIris = irisR - polyD;
  float fwIris = clamp(fwidth(dIris) * 1.15, 1.15 * pxSize, 2.8 * pxSize);
  float coreIris = smoothstep(-fwIris, fwIris, dIris);

  // Cleanly separated 45-degree rotated square/diamond-lattice halftone dot rim
  // Cell-quantized polyD guarantees 100% whole crisp dots, ZERO sliced edges & ZERO outer pinhole dust!
  const float GRID_SCALE = 30.0;
  const float INV_SCALE = 1.0 / GRID_SCALE;
  const float SQRT2_HALF = 0.70710678;

  vec2 dp = vec2(p.x - p.y, p.x + p.y) * (SQRT2_HALF * GRID_SCALE);
  vec2 cell = floor(dp + 0.5);
  float hd = length(dp - cell);

  // Inverse 45-deg rotation of cell center back to world space p
  vec2 cellP = vec2(cell.x + cell.y, cell.y - cell.x) * (SQRT2_HALF * INV_SCALE);
  float polyCell = evalDiamondOctagonD(cellP, ca, sa);

  float outerGap = polyCell - (irisR + 0.018);
  float bandT = clamp(1.0 - outerGap / 0.137, 0.0, 1.0);
  float dotR = bandT * 0.40 * smoothstep(0.0, 0.10, tRaw);

  // Strict outer #000000 margin gate: ONLY dots inside [0.018..0.155] with dotR >= 0.055
  float inRing = step(0.0, outerGap) * step(0.055, dotR);
  float dDot = dotR - hd;
  float fwDot = 1.25 * pxSize * GRID_SCALE;
  float halftone = smoothstep(-fwDot, fwDot, dDot) * inRing;

  return clamp(max(coreIris, halftone), 0.0, 1.0);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 p = (px - 0.5 * uRes) / uRes.x;
  float pxSize = 1.0 / uRes.x;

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
    // CUT 1 (f0..59, stillFrame=28): Vertical Center-Out Twin Hand-Torn Archival Deckled Paper Split
    matte = evalVerticalTwinTearMatte(p, tRaw, tEase, pxSize);
  } else if (cutIdx == 1) {
    // CUT 2 (f60..119, Q1=f88): 3 Bold Vertical-Sweeping Dry-Bristle Gouache Paint Columns
    matte = evalVerticalGouacheMatte(p, tRaw, pxSize);
  } else if (cutIdx == 2) {
    // CUT 3 (f120..179, Q2=f146): 3 Bold Staggered Editorial Magazine Guillotine Panels (Louver-Free!)
    matte = evalEditorialGuillotineMatte(p, tRaw, pxSize);
  } else {
    // CUT 4 (f180..239, Q3=f208): Portrait 8-Blade Chamfered Diamond-Octagon Aperture + 45-deg Halftone Rim
    matte = evalPortraitOctagonHalftoneMatte(p, tRaw, tEase, pxSize);
  }

  fragColor = vec4(vec3(matte), 1.0);
}
`);

export const SCENE_META = {
  id: 'n33_04',
  filename: 'Multi-cut 4-in-1 editorial paper brush wipe pack vertical luma 4K.mp4',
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
