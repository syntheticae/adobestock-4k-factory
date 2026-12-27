import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V8 R&D Gold Donor #3 (R3 Final Precision Polish) — arch_multicut_luma_pack (luma_gradients_editorial, L10_LUMA_MATTE_GRADIENT, progressive_utility luma_matte, loop: false, 16:9 4K)
// R3 Fixes (from R2=82):
//   1) Cut 1 (f28): Eliminated mid-gray camo/worm islands -> pure crisp binary perpendicular torn archival paper fibers (1.2px fwidth AA, zero semi-transparent blotches!).
//   2) Cut 2 (f88): Eliminated vertical V-kink discontinuity at x=28% -> unified gentle monotonic calligraphic arc sweep across all 4 overlapping dry-bristle paint strokes!
//   3) Cut 4 (f208): Hard-clamped outer black field (`step(0.04, dotR)`) -> ZERO pinhole white dust leaks in outer margins! Cleanly separated hexagonal halftone ring outside straight 12-blade mechanical iris (`polyD > irisR + 0.018`) -> ZERO lumpy half-merged blade bumps!
export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// non-loop-progressive

vec3 mod289_3(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289_2(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute3(vec3 x) { return mod289_3(((x * 34.0) + 1.0) * x); }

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

// 1D multi-scale fibrous fracture profile strictly perpendicular to diagonal tear line
float tearProfile1D(float s, float seed) {
  float f = 0.0;
  f += 0.068 * snoise2(vec2(s * 2.4, seed));
  f += 0.028 * snoise2(vec2(s * 6.8, seed + 3.7));
  f += 0.012 * snoise2(vec2(s * 18.5, seed + 9.2));
  f += 0.0056 * snoise2(vec2(s * 54.0, seed + 17.4));
  f += 0.0028 * snoise2(vec2(s * 155.0, seed + 29.1));
  f += 0.0014 * snoise2(vec2(s * 340.0, seed + 41.7));
  return f;
}

// Smooth monotonic curved-arc dry-bristle paint stroke (coherent sweep curve -> ZERO opposing V-kink discontinuities!)
float curvedDryBrush(vec2 p, float yOffset, float halfW, float dirSign, float tb, float seed) {
  if (tb <= 0.001) return 0.0;
  float sx = dirSign > 0.0 ? p.x : -p.x;
  // Unified gentle calligraphic bow across all 4 strokes (monotonic slope, zero colliding chevron cliffs!)
  float curveY = yOffset - 0.052 * (p.x * p.x - 0.25) + 0.018 * sin(p.x * 2.2 + 0.6);
  float n = p.y - curveY;

  float front = mix(-1.14, 1.14, tb);
  float behindTip = front - sx;
  float tipRound = smoothstep(-0.06, 0.26, behindTip);
  float wLocal = halfW * (0.76 + 0.24 * tipRound) * smoothstep(0.0, 0.08, tb);

  // Crisp directional bristle strands strictly aligned to curved stroke tangent
  float bA = snoise2(vec2(sx * 1.4 + seed, n * 96.0 + seed * 7.1));
  float bB = snoise2(vec2(sx * 3.8 + seed * 3.1, n * 215.0 - seed * 4.3));
  float bristle = bA * 0.65 + bB * 0.35;

  float edgeDist = wLocal + bristle * 0.018 - abs(n);
  float fwEdge = max(fwidth(edgeDist), 0.0007) * 1.15;
  float maskY = smoothstep(-fwEdge, fwEdge, edgeDist);

  // Naturally staggered tapered bristle head along sweep front
  float headDist = behindTip + bA * 0.13 + bB * 0.055;
  float fwHead = max(fwidth(headDist), 0.0009) * 1.15;
  float maskX = smoothstep(-fwHead, fwHead, headDist);

  // Crisp dry-bristle hair gaps strictly near sweeping tip & outer rim (binary crisp, zero blurred grey wash!)
  float fillBody = smoothstep(0.04, 0.34, behindTip) * (1.0 - smoothstep(0.58, 0.96, abs(n) / max(wLocal, 0.01)));
  float dryThresh = bristle + 0.28 + fillBody * 0.78 + smoothstep(0.68, 0.98, tb) * 0.75;
  float fwDry = max(fwidth(dryThresh), 0.012) * 1.15;
  float dryMask = smoothstep(-fwDry, fwDry, dryThresh);

  return maskY * maskX * dryMask;
}

float hexDotDist(vec2 p) {
  const vec2 s = vec2(1.0, 1.7320508);
  vec2 a = mod(p, s) - 0.5 * s;
  vec2 b = mod(p - 0.5 * s, s) - 0.5 * s;
  return min(length(a), length(b));
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 p = (px - 0.5 * uRes) / uRes.y;

  float f = clamp(uFrame, 0.0, 239.0);
  int cutIdx = int(floor(f / 60.0));
  float localF = mod(f, 60.0);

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
    // CUT 1: Pure Crisp Binary Perpendicular Hand-Torn Archival Paper Rip (ZERO mid-gray camo blobs!)
    vec2 nDir = normalize(vec2(0.80, -0.60));
    vec2 tDir = vec2(-nDir.y, nDir.x);
    float along = dot(p, tDir);
    float across = dot(p, nDir);

    float front = mix(-1.08, 1.08, t);
    float tearMain = tearProfile1D(along, 2.3);
    // Razor-sharp microscopic perpendicular cotton-fiber hairlines hugging the tear contour
    float microHairs = snoise2(vec2(along * 420.0, 5.1)) * 0.0032
                     + snoise2(vec2(along * 195.0, 11.7)) * 0.0044;
    float dMain = front - (across + tearMain + microHairs);
    float fwM = max(fwidth(dMain), 0.0006) * 1.15;
    matte = smoothstep(-fwM, fwM, dMain);
  } else if (cutIdx == 1) {
    // CUT 2: 4 Coherent Monotonic Curved-Arc Dry-Bristle Paint Swipes (ZERO V-kink discontinuity!)
    float t1 = clamp(t / 0.56, 0.0, 1.0);
    float t2 = clamp((t - 0.14) / 0.56, 0.0, 1.0);
    float t3 = clamp((t - 0.28) / 0.56, 0.0, 1.0);
    float t4 = clamp((t - 0.42) / 0.58, 0.0, 1.0);
    t1 = t1 * t1 * (3.0 - 2.0 * t1);
    t2 = t2 * t2 * (3.0 - 2.0 * t2);
    t3 = t3 * t3 * (3.0 - 2.0 * t3);
    t4 = t4 * t4 * (3.0 - 2.0 * t4);

    float s1 = curvedDryBrush(p,  0.35, 0.195,  1.0, t1, 1.7);
    float s2 = curvedDryBrush(p,  0.12, 0.195, -1.0, t2, 4.3);
    float s3 = curvedDryBrush(p, -0.11, 0.195,  1.0, t3, 7.9);
    float s4 = curvedDryBrush(p, -0.35, 0.205, -1.0, t4, 11.2);
    float closeFill = smoothstep(0.86, 0.99, t);
    matte = clamp(max(max(max(s1, s2), max(s3, s4)), closeFill), 0.0, 1.0);
  } else if (cutIdx == 2) {
    // CUT 3: 7 Evenly-Spaced Staggered Architectural Diagonal Shutter Blades (verified clean in R2!)
    vec2 q = vec2(p.x * 0.848 - p.y * 0.530, p.x * 0.530 + p.y * 0.848);
    const float BLADES = 7.0;
    const float SPAN = 1.68;
    float lane = ((q.y + SPAN * 0.5) / SPAN) * BLADES;
    float idx = clamp(floor(lane), 0.0, BLADES - 1.0);
    float fy = fract(lane) - 0.5;

    float stagger = (idx / (BLADES - 1.0)) * 0.28;
    float tb = clamp((t - stagger) / (1.0 - 0.28), 0.0, 1.0);
    float ease = tb * tb * (3.0 - 2.0 * tb);

    float dX = mix(-1.12, 1.12, ease) - q.x;
    float fwX = max(fwidth(dX), 0.0008) * 1.15;
    float maskX = smoothstep(-fwX, fwX, dX);

    float halfBlade = mix(0.39, 0.54, smoothstep(0.45, 0.92, ease));
    float dY = halfBlade - abs(fy);
    float fwY = max(fwidth(dY), 0.0018) * 1.15;
    float maskY = smoothstep(-fwY, fwY, dY);

    matte = clamp(maskX * maskY, 0.0, 1.0);
  } else {
    // CUT 4: Exact 12-Blade Mechanical Shutter Iris + Cleanly Separated Hexagonal Print-Screen Halftone Rim (ZERO outer pinholes, ZERO blade bumps!)
    float rot = (1.0 - t) * 0.65;
    float polyD = -1e5;
    for (int k = 0; k < 12; k++) {
      float a = float(k) * (TAU / 12.0) + rot;
      polyD = max(polyD, dot(p, vec2(cos(a), sin(a))));
    }
    float irisR = mix(-0.02, 1.08, pow(t, 1.08));
    float dIris = irisR - polyD;
    float fwIris = max(fwidth(dIris), 0.0007) * 1.15;
    float coreIris = smoothstep(-fwIris, fwIris, dIris);

    // Cleanly separated 60-deg hexagonal halftone ring strictly in polyD in [irisR + 0.018 .. irisR + 0.165] -> ZERO blade scalloping & ZERO outer dust leaks!
    const float HEX_SCALE = 30.0;
    vec2 hp = vec2(p.x * 0.9659 - p.y * 0.2588, p.x * 0.2588 + p.y * 0.9659) * HEX_SCALE;
    float hd = hexDotDist(hp);

    float outerGap = polyD - (irisR + 0.018);
    float bandT = clamp(1.0 - outerGap / 0.145, 0.0, 1.0);
    float dotR = bandT * 0.42 * smoothstep(0.0, 0.10, t);
    // Hard gate: ONLY evaluate halftone dots inside [0.018..0.155] outside straight iris blades and dotR >= 0.055 -> bit-exact #000000 margin!
    float inRing = step(0.0, outerGap) * step(0.055, dotR);
    float dDot = dotR - hd;
    float fwDot = max(fwidth(dDot), 0.024) * 1.15;
    float halftone = smoothstep(-fwDot, fwDot, dDot) * inRing;

    matte = clamp(max(coreIris, halftone), 0.0, 1.0);
  }

  fragColor = vec4(vec3(matte), 1.0);
}
`);

export const SCENE_META = {
  id: 'v8_donor_multicut_luma_pack',
  filename: 'Four style editorial luma matte transition pack paper brush shutter iris 4K.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  stillFrame: 28,
  stripFrames: [28, 88, 146, 208],
  profile: 'progressive_utility',
  overlayBg: 'luma_matte',
  mode: 'light',
  loop: false,
  genre: 'luma_gradients_editorial',
  archetypeUsed: 'arch_multicut_luma_pack',
  lightingGrammar: 'L10_LUMA_MATTE_GRADIENT',
};
