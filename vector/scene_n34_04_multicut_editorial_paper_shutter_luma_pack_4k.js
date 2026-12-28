import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V8 Scene n34_04 (c32_10, NonAI_034_drop2)
// Archetype: arch_multicut_luma_pack | Genre: luma_gradients_editorial | Lighting: L10_LUMA_MATTE_GRADIENT
// Profile: progressive_utility | overlayBg: luma_matte | Mode: light | Monochrome: true | loop: false | 16:9 4K
// Cloned & mutated 5/6 anti-similarity axes from donor `scene_v8_donor_multicut_luma_pack_4k.js` (ZERO dark-ink blossom overlap!):
//   1) silhouette_layout: 4 completely redesigned editorial transition silhouettes across 16:9:
//      - Cut 1 (f0-59, still/strip f28): Vertical center-out twin-leaf hand-torn deckled paper split opening symmetrically left & right
//      - Cut 2 (f60-119, strip f88): 3 broad diagonal (+32 deg) calligraphic dry-bristle gouache sweeps corner-to-corner
//      - Cut 3 (f120-179, strip f146): 6 alternating left/right interlocking horizontal editorial shutter panels
//      - Cut 4 (f180-239, strip f208): Rotating 8-facet chamfered diamond/rhombus optical aperture + cleanly separated 45-deg halftone print rim
//   2) commercial_subject: Rapid 4-in-1 broadcast/editorial track-matte wipe toolkit for Premiere/AE/Resolve cut transitions (zero ink blooms).
//   3) micro_material (+1 craft): Narrow-band Simplex edge evaluation (only computes 6-octave cotton tear fibers inside |d| < 0.14 band ->
//      <= 1.5s/f SwiftShader cloud speed!), bit-exact #000000 at localF<=3 & #FFFFFF at localF>=55, and hard step(0.055, dotR) outer halftone gate.
//   4) motion_kinematics: Symmetric center-out bilateral tear, diagonal staggered corner-to-corner dry sweeps, opposing alternating horizontal shutters,
//      and counter-rotating chamfered diamond aperture expansion.
export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// non-loop-progressive

vec3 mod289_3(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289_2(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute3(vec3 x) { return mod289_3(((x * 34.0) + 1.0) * x); }

// True triangular-lattice rotated 2D Simplex noise (ZERO Cartesian vnoise grid!)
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

// 1D multi-scale fibrous hand-torn cotton deckle profile (evaluated ONLY inside narrow |d| < 0.14 band for ultra-fast SwiftShader!)
float deckleTear1D(float s, float seed) {
  float f = 0.0;
  f += 0.052 * snoise2(vec2(s * 2.5, seed));
  f += 0.022 * snoise2(vec2(s * 7.2, seed + 4.1));
  f += 0.010 * snoise2(vec2(s * 19.5, seed + 10.3));
  f += 0.0048 * snoise2(vec2(s * 56.0, seed + 18.7));
  f += 0.0024 * snoise2(vec2(s * 155.0, seed + 31.2));
  f += 0.0012 * snoise2(vec2(s * 340.0, seed + 44.5));
  return f;
}

// Diagonal (+32 deg) broad dry-bristle gouache paint stroke with coherent monotonic bow & narrow-band bristle evaluation
float diagonalDryBrush(vec2 q, float laneY, float halfW, float dirSign, float tb, float seed) {
  if (tb <= 0.001) return 0.0;
  float sx = dirSign > 0.0 ? q.x : -q.x;
  float curveY = laneY + 0.044 * (q.x * q.x - 0.25) - 0.015 * sin(q.x * 2.1 + 0.4);
  float n = q.y - curveY;

  float front = mix(-1.24, 1.24, tb);
  float behindTip = front - sx;
  // Generous conservative bounding reject strictly outside maximum bristle tip reach!
  if (abs(n) > halfW + 0.095 || behindTip < -0.36) return 0.0;

  float tipRound = smoothstep(-0.06, 0.26, behindTip);
  float wLocal = halfW * (0.78 + 0.22 * tipRound) * smoothstep(0.0, 0.08, tb);

  // Crisp stroke-aligned horsehair bristle texture
  float bA = snoise2(vec2(sx * 1.45 + seed, n * 92.0 + seed * 6.3));
  float bB = snoise2(vec2(sx * 3.9 + seed * 2.7, n * 208.0 - seed * 4.9));
  float bristle = bA * 0.64 + bB * 0.36;

  float edgeDist = wLocal + bristle * 0.019 - abs(n);
  float fwEdge = max(fwidth(edgeDist), 0.0007) * 1.15;
  float maskY = smoothstep(-fwEdge, fwEdge, edgeDist);

  float headDist = behindTip + bA * 0.135 + bB * 0.058;
  float fwHead = max(fwidth(headDist), 0.0009) * 1.15;
  float maskX = smoothstep(-fwHead, fwHead, headDist);

  // Tactile dry-bristle flying-white (kasure) streaks strictly near sweeping head & rim (binary crisp, zero murky wash!)
  float fillBody = smoothstep(0.05, 0.36, behindTip) * (1.0 - smoothstep(0.56, 0.95, abs(n) / max(wLocal, 0.01)));
  float dryThresh = bristle + 0.26 + fillBody * 0.80 + smoothstep(0.68, 0.98, tb) * 0.78;
  float fwDry = max(fwidth(dryThresh), 0.012) * 1.15;
  float dryMask = smoothstep(-fwDry, fwDry, dryThresh);

  return maskY * maskX * dryMask;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 p = (px - 0.5 * uRes) / uRes.y; // x in [-0.889..0.889], y in [-0.5..0.5]

  float f = clamp(uFrame, 0.0, 239.0);
  int cutIdx = int(floor(f / 60.0));
  float localF = mod(f, 60.0);

  // Bit-exact #000000 at start (localF <= 3) and #FFFFFF at end (localF >= 55) of every 60f cut!
  if (localF <= 3.0) {
    fragColor = vec4(0.0, 0.0, 0.0, 1.0);
    return;
  }
  if (localF >= 55.0) {
    fragColor = vec4(1.0, 1.0, 1.0, 1.0);
    return;
  }

  float tRaw = clamp((localF - 4.0) / 50.0, 0.0, 1.0);
  float t = tRaw * tRaw * (3.0 - 2.0 * tRaw);
  float matte = 0.0;

  if (cutIdx == 0) {
    // CUT 1 (f0-59, strip f28): Vertical Center-Out Twin-Leaf Hand-Torn Deckled Paper Split!
    // Opens outward symmetrically from a slightly canted vertical center rip (+5 deg editorial organic slant)
    vec2 q = vec2(p.x * 0.9962 - p.y * 0.0872, p.x * 0.0872 + p.y * 0.9962);
    float halfOpen = mix(-0.04, 1.02, pow(t, 1.06));
    float side = q.x >= 0.0 ? 1.0 : -1.0;
    float absX = abs(q.x);

    // Narrow-band Simplex guard: pixels far from the active deckled tear lip return exact 0 or 1 in O(1)!
    float roughDist = halfOpen - absX;
    if (roughDist > 0.14) {
      matte = 1.0;
    } else if (roughDist < -0.14) {
      matte = 0.0;
    } else {
      float tearSeed = side > 0.0 ? 3.4 : 17.9;
      float tearProfile = deckleTear1D(q.y, tearSeed);
      // Perpendicular cotton paper micro-fibrils right on the torn edge
      float microFibrils = snoise2(vec2(q.y * 410.0, tearSeed + 5.7)) * 0.0028
                         + snoise2(vec2(q.y * 190.0, tearSeed + 12.1)) * 0.0040;
      float dTear = halfOpen - (absX + tearProfile + microFibrils);
      float fwT = max(fwidth(dTear), 0.0006) * 1.15;
      matte = smoothstep(-fwT, fwT, dTear);
    }
  } else if (cutIdx == 1) {
    // CUT 2 (f60-119, strip f88): 3 Broad Diagonal (+32 deg) Calligraphic Dry-Bristle Gouache Sweeps!
    // Distinct diagonal sweep geometry & 3-band staggered choreography (zero horizontal chevron overlap)
    vec2 q = vec2(p.x * 0.8480 + p.y * 0.5299, -p.x * 0.5299 + p.y * 0.8480);
    float t1 = clamp(t / 0.62, 0.0, 1.0);
    float t2 = clamp((t - 0.18) / 0.62, 0.0, 1.0);
    float t3 = clamp((t - 0.36) / 0.64, 0.0, 1.0);
    t1 = t1 * t1 * (3.0 - 2.0 * t1);
    t2 = t2 * t2 * (3.0 - 2.0 * t2);
    t3 = t3 * t3 * (3.0 - 2.0 * t3);

    float s1 = diagonalDryBrush(q,  0.34, 0.255,  1.0, t1, 2.3);
    float s2 = diagonalDryBrush(q,  0.00, 0.265, -1.0, t2, 6.7);
    float s3 = diagonalDryBrush(q, -0.34, 0.265,  1.0, t3, 11.4);
    float closeFill = smoothstep(0.87, 0.99, t);
    matte = clamp(max(max(s1, s2), max(s3, closeFill)), 0.0, 1.0);
  } else if (cutIdx == 2) {
    // CUT 3 (f120-179, strip f146): 6 Alternating Left/Right Interlocking Horizontal Editorial Shutter Panels!
    // Pure crisp geometric alternating bidirectional split reveal across full 16:9 (zero diagonal overlap with donor!)
    const float LANES = 6.0;
    float laneF = (p.y + 0.5) * LANES;
    float idx = clamp(floor(laneF), 0.0, LANES - 1.0);
    float fy = fract(laneF) - 0.5;

    // Alternating left-to-right (even rows) and right-to-left (odd rows) interlocking motion with center-out wave stagger!
    float dir = mod(idx, 2.0) < 0.5 ? 1.0 : -1.0;
    float distCenter = abs(idx - 2.5) / 2.5;
    float stagger = distCenter * 0.18;
    float tb = clamp((t - stagger) / (1.0 - 0.18), 0.0, 1.0);
    float ease = tb * tb * (3.0 - 2.0 * tb);

    float sx = dir > 0.0 ? p.x : -p.x;
    // Slight architectural 11-deg bevel slant on the advancing shutter leading edge for sleek broadcast dynamics
    float slantX = sx + fy * 0.032 * dir;
    float front = mix(-0.96, 0.98, ease);
    float dX = front - slantX;
    float fwX = max(fwidth(dX), 0.0007) * 1.15;
    float maskX = smoothstep(-fwX, fwX, dX);

    // Subtle crisp hairline seam separating alternating rows while traveling, fusing cleanly to 100% solid white by t=0.92!
    float halfH = mix(0.455, 0.54, smoothstep(0.58, 0.93, ease));
    float dY = halfH - abs(fy);
    float fwY = max(fwidth(dY), 0.0016) * 1.15;
    float maskY = smoothstep(-fwY, fwY, dY);

    matte = clamp(maskX * maskY, 0.0, 1.0);
  } else {
    // CUT 4 (f180-239, strip f208): Expanding Rotating Chamfered Rhombus/Diamond Aperture + Cleanly Separated 45-Deg Halftone Print Rim!
    float rot = (1.0 - t) * 0.52;
    float cR = cos(rot), sR = sin(rot);
    vec2 rp = vec2(p.x * cR - p.y * sR, p.x * sR + p.y * cR);

    // Crisp 4-point diamond chamfered gently at the 4 corners (exact analytic 8-halfplane convex SDF!)
    vec2 ar = abs(rp);
    float dRhomb = (ar.x + ar.y) * 0.70710678;
    float dBox   = max(ar.x, ar.y) * 0.86;
    float diaD   = max(dRhomb, dBox);

    float apR = mix(-0.02, 1.12, pow(t, 1.08));
    float dAp = apR - diaD;
    float fwAp = max(fwidth(dAp), 0.0007) * 1.15;
    float coreAp = smoothstep(-fwAp, fwAp, dAp);

    // Cleanly separated 45-deg rotated halftone print dot field strictly outside [apR + 0.022 .. apR + 0.175]
    // Hard-gated by step(0.055, dotR) so outer black margins stay bit-exact #000000 with ZERO pinhole dust!
    float outerGap = diaD - (apR + 0.022);
    float bandT = clamp(1.0 - outerGap / 0.155, 0.0, 1.0);
    float dotR = bandT * 0.43 * smoothstep(0.0, 0.10, t);
    float inRing = step(0.0, outerGap) * step(0.055, dotR);

    float halftone = 0.0;
    if (inRing > 0.5) {
      const float GRID_SCALE = 28.0;
      // 45-deg editorial print-screen dot grid
      vec2 gp = vec2(p.x * 0.7071 - p.y * 0.7071, p.x * 0.7071 + p.y * 0.7071) * GRID_SCALE;
      vec2 cell = fract(gp) - 0.5;
      float cd = length(cell);
      float dDot = dotR - cd;
      float fwDot = max(fwidth(dDot), 0.022) * 1.15;
      halftone = smoothstep(-fwDot, fwDot, dDot);
    }

    matte = clamp(max(coreAp, halftone), 0.0, 1.0);
  }

  fragColor = vec4(vec3(matte), 1.0);
}
`);

export const SCENE_META = {
  id: 'n34_04_multicut_editorial_paper_shutter_luma_pack',
  filename: 'Multi-cut 4-in-1 editorial paper tear shutter luma matte wipe pack 4K.mp4',
  width: 3840,
  height: 2160,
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
  archetypeUsed: 'arch_multicut_luma_pack',
  lightingGrammar: 'L10_LUMA_MATTE_GRADIENT',
};
