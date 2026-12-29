import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V10 Scene n37_06 (c37_21 — R2 Polish)
// Multi-cut 4-in-1 editorial paper shutter luma matte vertical 4K
// Archetype: arch_multicut_luma_pack | Genre: luma_gradients_editorial | Lighting: L10_LUMA_MATTE_GRADIENT
// Profile: progressive_utility | OverlayBg: luma_matte | Mode: light | Monochrome: true | loop: false | 9:16 Vertical 4K (2160x3840)
// Mutated >= 5/6 anti-similarity axes & 4/4 native 9:16 vertical non-ink cut geometries vs v8_donor_multicut_luma_pack & n35_08:
//   Cut 1 (f0..59,   still/Q0=f28): Asymmetric ~7.5-deg canted top-to-bottom horizontal deckled 300gsm cotton paper peel on strictly
//                                   single-valued yTear(x) with micro-serrated cotton teeth & exact Euclidean slope-normalized 1.65px AA (ZERO gray smear, ZERO specks)
//   Cut 2 (f60..119, Q1=f88):       7 full-height vertical kinetic architectural shutter blinds opening left-to-right (90-deg orthogonal
//                                   to Cut 1, crisp 1.5px analytic AA, subtle eased stagger wave, seamless adjacent column fusion)
//   Cut 3 (f120..179,Q2=f146):      Bauhaus 4-tier concentric nested 9:16 portrait rectangular frame reveal in true isotropic constant-inset
//                                   metric space (identical top/bottom/left/right stroke & gap widths, 1.5px Euclidean AA, zero notches)
//   Cut 4 (f180..239,Q3=f208):      Steep 58-deg rising BL->TR circular-dot editorial halftone curtain on explicit 45-deg rotated isotropic
//                                   screen lattice (exact 4-corner circular interlocking union, hard step(0.055, dotR) #000000 margin lock)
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
// CUT 1 (f0..59, still/Q0=f28): Asymmetric Top-to-Bottom Horizontal 300gsm Cotton Paper Peel
// ============================================================================
// Cheap analytic asymmetric hand-rip sheet contour (~7.5-deg natural diagonal cant + off-center stepped ledges, ZERO symmetric center hump!)
float cottonAnalyticY(float x) {
  return -0.132 * x
       + 0.024 * sin(x * 2.4 + 0.85)
       - 0.026 * tanh((x + 0.23) * 13.0)
       + 0.021 * tanh((x - 0.16) * 11.0);
}

// Strictly single-valued 300gsm cotton-rag micro-serrated deckle curve yTear(x) (ZERO detached specks, ZERO gray smear!)
float cottonDeckleY(float x) {
  // Subtle strictly-monotonic 1D warp along x for organic asymmetric torn paper grain steps (dxW/dx > 0.88)
  float xW = x + 0.012 * snoise2(x * 5.0 * vec2(0.8660, 0.5000) + vec2(1.7, 3.3));

  // 7 mutually rotated triangular-lattice Simplex directions strictly in x (100% single-valued!)
  float macro = 0.021 * snoise2(xW * 3.2 * vec2( 0.9397,  0.3420) + vec2( 3.9,  6.2))
              + 0.011 * snoise2(xW * 8.6 * vec2(-0.4540,  0.8910) + vec2( 8.1, -4.5));

  // Alternating crisp sheared cotton bevels & dense micro-serrated cotton-pulp bursts
  float pulpBurst = 0.34 + 0.66 * smoothstep(-0.24, 0.52, snoise2(xW * 12.5 * vec2(0.3090, 0.9511) + vec2(5.2, -1.8)));

  float f1 = snoise2(xW *  24.0 * vec2( 0.8192,  0.5736) + vec2( 6.4,  3.1));
  float f2 = snoise2(xW *  60.0 * vec2(-0.6293,  0.7771) + vec2(-8.9, 11.7));
  float f3 = snoise2(xW * 142.0 * vec2( 0.2756, -0.9613) + vec2(13.2, -6.1));
  float f4 = snoise2(xW * 285.0 * vec2(-0.9135, -0.4067) + vec2(16.8,  9.5));
  float f5 = snoise2(xW * 455.0 * vec2( 0.5446,  0.8387) + vec2(-7.3, 22.1));

  // Crisp micro-serrated cotton rag teeth & fine torn paper fibers (binary crisp, zero murky vertical blur!)
  float coarse = 0.0084 * f1 + 0.0052 * (sign(f2) * pow(abs(f2), 0.84));
  float micro  = (0.0034 * (sign(f3) * pow(abs(f3), 0.80)) + 0.0020 * f4 + 0.0011 * f5) * pulpBurst;
  return cottonAnalyticY(x) + macro + coarse + micro;
}

float cut1HorizontalCottonPeel(vec2 p, float tRaw, float tEase, float pxSize) {
  // Steady top-to-bottom horizontal peel (+0.889 -> -0.889); white paper reveals downward from top
  float tProg = mix(tEase, tRaw, 0.25);
  float frontY = mix(1.12, -1.08, tProg);

  // Coarse narrow-band reject (ZERO Simplex calls on >84% of 4K pixels!)
  float roughDist = p.y - (frontY + cottonAnalyticY(p.x));
  const float BAND = 0.14;
  if (roughDist >  BAND) return 1.0;
  if (roughDist < -BAND) return 0.0;

  // Evaluate single-valued torn curve y0; fast interior/exterior return outside +-30px of exact contour!
  float y0 = frontY + cottonDeckleY(p.x);
  float dy = p.y - y0;
  const float EDGE_BAND = 0.015;
  if (dy >  EDGE_BAND) return 1.0;
  if (dy < -EDGE_BAND) return 0.0;

  // Exact Euclidean slope normalization ONLY on the <0.8% edge pixels -> uniform razor-crisp 1.65px AA everywhere!
  float yL = frontY + cottonDeckleY(p.x - pxSize);
  float yR = frontY + cottonDeckleY(p.x + pxSize);
  float slope = (yR - yL) / (2.0 * pxSize);
  float dEuclid = dy * inversesqrt(1.0 + slope * slope);

  float aa = 1.65 * pxSize;
  return smoothstep(-aa, aa, dEuclid);
}

// ============================================================================
// CUT 2 (f60..119, Q1=f88): 7 Vertical Kinetic Architectural Shutter Blinds (L -> R)
// ============================================================================
// Strictly vertical full-height columns opening horizontally left-to-right (90-deg orthogonal to Cut 1!)
float evalVerticalShutterBlade(float px, float k, float tRaw, float aa) {
  const float COLS = 7.0;
  const float COL_W = 1.0 / COLS;
  float startK = (k / (COLS - 1.0)) * 0.34;
  float tk = clamp((tRaw - startK) / (1.0 - 0.34), 0.0, 1.0);
  if (tk <= 0.0005) return 0.0;

  float ease = tk * tk * (3.0 - 2.0 * tk);
  // Subtle overlap (+1.8% column width) near full open seals adjacent blades to 100% #FFFFFF with ZERO 1px seam!
  float openFrac = mix(0.0, 1.018, ease);

  float xL = (k < 0.5) ? -0.55 : (-0.5 + k * COL_W);
  float xR = (-0.5 + k * COL_W) + COL_W * openFrac;
  if (k > COLS - 1.5 && tk > 0.96) {
    xR = max(xR, mix(xR, 0.55, smoothstep(0.96, 1.0, tk)));
  }

  float dBlade = min(px - xL, xR - px);
  return smoothstep(-aa, aa, dBlade);
}

float cut2VerticalShutterBlinds(vec2 p, float tRaw, float pxSize) {
  const float COLS = 7.0;
  float colCoord = (p.x + 0.5) * COLS;
  float idx = clamp(floor(colCoord), 0.0, COLS - 1.0);
  float aa = 1.50 * pxSize;

  // Evaluate own vertical blade + immediate left neighbor for crisp 1.5px AA on both edges & seamless fusion when open
  float m = evalVerticalShutterBlade(p.x, idx, tRaw, aa);
  if (idx > 0.5) {
    m = max(m, evalVerticalShutterBlade(p.x, idx - 1.0, tRaw, aa));
  }
  return clamp(m, 0.0, 1.0);
}

// ============================================================================
// CUT 3 (f120..179, Q2=f146): Bauhaus 4-Tier Concentric Nested Portrait Frame Reveal
// ============================================================================
// Exact isotropic Euclidean signed distance to axis-aligned rectangle of half-size b
float sdRect(vec2 p, vec2 b) {
  vec2 d = abs(p) - b;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}

float cut3BauhausNestedFrames(vec2 p, float tRaw, float pxSize) {
  // True isotropic constant-inset 9:16 portrait frames:
  // Outer canvas half-size is (0.5, 8/9 = 0.8888889); height excess over width is (8/9 - 0.5) = 0.3888889.
  // Subtracting identical scalar inset from BOTH halfSize.x and halfSize.y guarantees 100% uniform isotropic
  // top == bottom == left == right stroke and gap thickness across all 4 concentric Bauhaus frames!
  const float HALF_W = 0.5;
  const float EXCESS_H = 0.3888889;
  const float PITCH = HALF_W * 0.25; // 0.125 exact isotropic band pitch (270px per tier on ALL 4 sides!)
  float aa = 1.50 * pxSize;
  float matte = 0.0;

  // 4 crisp concentric nested isotropic portrait rectangular bands expanding center-outward with staggered timing
  for (int i = 0; i < 4; i++) {
    float fk = float(i);
    float startK = fk * 0.10;
    float tk = clamp((tRaw - startK) / 0.67, 0.0, 1.0);
    if (tk <= 0.0005) continue;

    // Architectural Bauhaus easing: crisp decisive launch with poised smoothstep settle
    float ss = tk * tk * (3.0 - 2.0 * tk);
    float qOut = 1.0 - (1.0 - tk) * (1.0 - tk);
    float ease = mix(ss, qOut, 0.35);

    float rIn = fk * PITCH;
    // Slight outer overlap at full extension fuses concentric frames seamlessly to 100% #FFFFFF with ZERO 1px seam!
    float over = (i == 3) ? 1.12 : 1.045;
    float rOut = rIn + PITCH * over * ease;

    // For innermost core (i==0), smoothly grow height from center point over early ease [0..0.22] -> pop-free launch,
    // locking to exact constant-inset vec2(rOut, rOut + EXCESS_H) well before mid-cut f146!
    float coreH = (i == 0) ? (EXCESS_H * smoothstep(0.0, 0.22, ease)) : EXCESS_H;
    vec2 halfOut = vec2(rOut, rOut + coreH);
    float dOuter = -sdRect(p, halfOut);

    float dBand = dOuter;
    if (i > 0) {
      vec2 halfIn = vec2(rIn, rIn + EXCESS_H);
      float dInner = sdRect(p, halfIn);
      dBand = min(dOuter, dInner);
    }
    matte = max(matte, smoothstep(-aa, aa, dBand));
  }

  return clamp(matte, 0.0, 1.0);
}

// ============================================================================
// CUT 4 (f180..239, Q3=f208): Steep 58-Deg Rising Circular-Dot Editorial Halftone Curtain
// ============================================================================
// Evaluates one isotropic circular halftone dot on the explicit 45-deg rotated screen lattice with hard step(0.055, dotR) gate
float evalHalftoneCorner(vec2 gp, vec2 cellId, float front, float bandW, float startRamp, float invScale, vec2 sDir, mat2 invRot45) {
  // Exact inverse 45-deg transform from rotated screen lattice back to isotropic portrait space p
  vec2 cellP = (invRot45 * cellId) * invScale;
  float sCell = dot(cellP, sDir);
  float uCell = clamp((front - sCell) / bandW, 0.0, 1.0);

  // Full coverage radius on unit square lattice is sqrt(0.5) = 0.7071 -> 0.755 guarantees 100% seamless #FFFFFF fusion!
  float dotR = uCell * 0.755 * startRamp;
  // Mandatory hard margin gate: ZERO grey 0.5 sub-pixel speckles in unrevealed #000000 margin!
  float dotOn = step(0.055, dotR);
  if (dotOn < 0.5) return -10.0;

  return dotR - length(gp - cellId);
}

float cut4DiagonalCircularHalftone(vec2 p, float tRaw, float tEase, float pxSize) {
  // Steep ~58-deg rising diagonal wave sweeping Bottom-Left -> Top-Right across 9:16 portrait canvas
  const vec2 sDir = vec2(0.5299193, 0.8480481); // cos(58 deg), sin(58 deg)
  const float BAND_W = 0.92;
  const float GRID_SCALE = 20.0; // crisp classic offset-litho print-screen circular dots (108px isotropic pitch at 4K)
  const float INV_SCALE  = 1.0 / GRID_SCALE;
  // Explicit 45-deg offset-litho screen rotation matrix and exact orthogonal inverse
  const mat2 ROT45     = mat2(0.70710678, -0.70710678,  0.70710678, 0.70710678);
  const mat2 INV_ROT45 = mat2(0.70710678,  0.70710678, -0.70710678, 0.70710678);

  float front = mix(-1.08, 1.08 + BAND_W, tEase);
  float sApprox = dot(p, sDir);

  // Fast global early-outs well clear of active halftone transition band
  if (sApprox > front + 0.14) return 0.0;
  if (sApprox < front - BAND_W - 0.14 && tRaw > 0.08) return 1.0;

  float startRamp = smoothstep(0.0, 0.06, tRaw);
  if (startRamp <= 0.001) return 0.0;

  // Classic 45-deg rotated isotropic screen lattice (exact circles, ZERO oval distortion on 9:16!)
  vec2 gp = (ROT45 * p) * GRID_SCALE;
  vec2 i0 = floor(gp);

  // Exact 4-corner unit-square union (100% exact for all dotR <= 0.755 -> smooth circular kissing & interlocking!)
  float d00 = evalHalftoneCorner(gp, i0 + vec2(0.0, 0.0), front, BAND_W, startRamp, INV_SCALE, sDir, INV_ROT45);
  float d10 = evalHalftoneCorner(gp, i0 + vec2(1.0, 0.0), front, BAND_W, startRamp, INV_SCALE, sDir, INV_ROT45);
  float d01 = evalHalftoneCorner(gp, i0 + vec2(0.0, 1.0), front, BAND_W, startRamp, INV_SCALE, sDir, INV_ROT45);
  float d11 = evalHalftoneCorner(gp, i0 + vec2(1.0, 1.0), front, BAND_W, startRamp, INV_SCALE, sDir, INV_ROT45);

  float dMax = max(max(d00, d10), max(d01, d11));
  if (dMax < -5.0) return 0.0;

  float fwGrid = 1.35 * pxSize * GRID_SCALE;
  return smoothstep(-fwGrid, fwGrid, dMax);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  // Isotropic 9:16 portrait coordinates: p.x in [-0.5..0.5], p.y in [-0.8889..+0.8889]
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
    matte = cut1HorizontalCottonPeel(p, tRaw, tEase, pxSize);
  } else if (cutIdx == 1) {
    matte = cut2VerticalShutterBlinds(p, tRaw, pxSize);
  } else if (cutIdx == 2) {
    matte = cut3BauhausNestedFrames(p, tRaw, pxSize);
  } else {
    matte = cut4DiagonalCircularHalftone(p, tRaw, tEase, pxSize);
  }

  fragColor = vec4(vec3(matte), 1.0);
}
`);

export const SCENE_META = {
  id: 'n37_06',
  filename: 'Multi-cut 4-in-1 editorial paper shutter luma matte vertical 4K.mp4',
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
