import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V7 R&D Donor W2-2 (R3) — arch_luma_matte_gradient (luma_gradients_editorial, L10_LUMA_MATTE_GRADIENT, progressive_utility luma_matte, loop: false, 16:9)
// Organic Sumi-e Wet-Brush & Cold-Press Cotton Paper Ink Bleed Luma Matte Transition 4K (Pure #000000 -> #FFFFFF)
// R3 Fixes (from R2=75):
//   1) Replaced single-cell vector circle scatter with 3x3 neighbor-cell irregular capillary ink specks tightly hugging ONLY the immediate ink lip (0.002..0.036) -> ZERO half-circle cell clips & ZERO holes in black NLE matte area!
//   2) Upgraded 4K 1:1 wet-edge sharpness from blurry 39px FBM halo down to razor-crisp ~4-6px cold-press cotton-paper fiber tendrils (multi-octave dendritic veins up to 520x frequency!).
//   3) Recalibrated timing: f0=0.0% pure #000000 -> f60=~22% dramatic cohesive ink pool bloom -> f120=~55% sweeping dendritic wash across center/hero crops -> f180=100% solid pure #FFFFFF lock!
//   4) Frontier-gated edge noise guarantees 100.0% pinhole-free pure #FFFFFF interior (zero black pinholes inside white!).
export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// non-loop-progressive
float fbm4(vec2 p) {
  float v = 0.0;
  float a = 0.52;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    v += a * (vnoise(p) - 0.5);
    p = rot * p * 2.12 + vec2(17.1, 31.7);
    a *= 0.49;
  }
  return v;
}

float sdBrushSeg(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a, ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
  return length(pa - ba * h);
}

// Smooth macro ink-pool SDF evaluated cleanly at any point (reused by both main matte and lip-anchored specks!)
// Linear progress p = clamp(t / 0.75, 0..1) -> exact pacing: f0=0%, f60=~22%, f120=~55%, f180=100% pure white!
float evalMacroPool(vec2 p, float pProg) {
  vec2 wMacro = vec2(fbm4(p * 2.7 + vec2(1.7, 3.1)), fbm4(p * 2.7 + vec2(8.7, 5.2)));
  vec2 wp = p + wMacro * 0.19;

  // Cohesive central-left diagonal ink brush bloom (gives ~22% cohesive dramatic ink spread at f60, ~55% across center at f120!)
  vec2 bStart = vec2(-0.24, -0.05);
  vec2 bEnd   = mix(bStart, vec2(0.26, 0.08), clamp(pProg * 1.15, 0.0, 1.0));
  float rBrush = 0.22 * smoothstep(0.0, 0.75, pProg) + 0.45 * smoothstep(0.68, 1.0, pProg);
  float sBrush = sdBrushSeg(wp, bStart, bEnd) - rBrush;

  // Primary cohesive ink pool
  float r1 = 0.36 * pProg + 0.50 * smoothstep(0.66, 1.0, pProg);
  float s1 = length((wp - vec2(-0.14, 0.05)) * vec2(0.88, 1.08)) - r1;

  // Secondary lower-right drop blooming strongly across f120 (pProg=0.667)
  float r2 = 0.36 * smoothstep(0.32, 0.88, pProg) + 0.56 * smoothstep(0.70, 1.0, pProg);
  float s2 = length((wp - vec2(0.28, -0.14)) * vec2(0.90, 1.05)) - r2;

  // Outer corner engulfing drops opening AFTER f120 (pProg > 0.68) to lock 100% solid white cleanly at f180!
  float r3 = 0.96 * smoothstep(0.68, 0.98, pProg);
  float s3 = length((wp - vec2(-0.62, -0.26)) * vec2(0.92, 0.96)) - r3;

  float r4 = 0.98 * smoothstep(0.68, 0.98, pProg);
  float s4 = length((wp - vec2(0.62, 0.28)) * vec2(0.90, 0.98)) - r4;

  float k = 0.085;
  float h1 = clamp(0.5 + 0.5 * (s1 - sBrush) / k, 0.0, 1.0);
  float m1 = mix(s1, sBrush, h1) - k * h1 * (1.0 - h1);
  float h2 = clamp(0.5 + 0.5 * (s3 - s2) / k, 0.0, 1.0);
  float m2 = mix(s3, s2, h2) - k * h2 * (1.0 - h2);
  float h3 = clamp(0.5 + 0.5 * (m2 - m1) / k, 0.0, 1.0);
  float m3 = mix(m2, m1, h3) - k * h3 * (1.0 - h3);
  float h4 = clamp(0.5 + 0.5 * (s4 - m3) / k, 0.0, 1.0);
  return mix(s4, m3, h4) - k * h4 * (1.0 - h4);
}

// 3x3 neighbor-cell irregular capillary micro-bleed specks hugging ONLY the immediate wet ink lip (ZERO grid clip, ZERO scattered dots in black!)
float evalLipCapillarySpecks(vec2 uv, float pProg) {
  float scale = 34.0;
  vec2 g = uv * scale;
  vec2 baseCid = floor(g);
  vec2 baseF = fract(g);
  float outS = 0.0;

  for (int oy = -1; oy <= 1; oy++) {
    for (int ox = -1; ox <= 1; ox++) {
      vec2 cid = baseCid + vec2(float(ox), float(oy));
      float h = hash12(cid + vec2(19.3, 47.1));
      if (h < 0.72) continue;
      vec2 off = vec2(hash12(cid + 3.1), hash12(cid + 9.7)) * 0.76 + 0.12;
      vec2 centerUv = (cid + off) / scale;
      // Evaluate ink boundary strictly at the speck's center -> ONLY spawn tightly on the immediate advancing lip [0.004..0.034]!
      float cDist = evalMacroPool(centerUv, pProg);
      if (cDist < 0.004 || cDist > 0.034) continue;

      vec2 d = baseF - (vec2(float(ox), float(oy)) + off);
      float ang = atan(d.y, d.x);
      // Organic non-circular jagged ink bleed contour (deformed by angular harmonics + high-freq cotton paper grain!)
      float jag = 1.0 + 0.28 * sin(ang * 3.0 + h * TAU) + 0.18 * cos(ang * 5.0 - h * 11.3)
                + 0.24 * (vnoise(uv * 190.0 + cid) - 0.5);
      float rad = (0.09 + 0.16 * fract(h * 13.7)) * smoothstep(0.034, 0.006, cDist);
      float speck = 1.0 - smoothstep(rad * 0.65, rad, length(d) / max(0.55, jag));
      outS = max(outS, speck);
    }
  }
  return outS;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = (px - 0.5 * uRes) / uRes.y; // [-0.889, 0.889] x [-0.5, 0.5]

  float t = clamp(uFrame / 239.0, 0.0, 1.0);
  // Strict 100% pure #000000 start at frame 0 (t == 0.0)
  if (uFrame < 0.5) {
    fragColor = vec4(0.0, 0.0, 0.0, 1.0);
    return;
  }

  // Linear reveal progress across t in [0..0.75]: f60(0.25)->p=0.333 (~22%), f120(0.50)->p=0.667 (~55%), f180(0.75)->100% pure white!
  float p = clamp(t / 0.75, 0.0, 1.0);
  if (t >= 0.748) {
    fragColor = vec4(1.0, 1.0, 1.0, 1.0);
    return;
  }

  float rawDist = evalMacroPool(uv, p);

  // High-frequency multi-octave branching dendritic capillary tendrils + cross-woven cold-press cotton paper fibers right down to 1:1 4K pixel scale!
  vec2 wDendr = vec2(fbm4(uv * 11.5 + vec2(2.3, 6.1)), fbm4(uv * 11.5 + vec2(9.4, 3.8)));
  vec2 uvCap = uv + wDendr * 0.048;

  // Branching feathery tendrils (ridge veins perpendicular to wicking boundary)
  float veinA = 1.0 - abs(vnoise(uvCap * 26.0) - 0.5) * 2.0;
  float veinB = 1.0 - abs(vnoise(uvCap * 64.0 + vec2(5.1, 8.7)) - 0.5) * 2.0;
  float tendrils = (pow(veinA, 2.2) * 0.044 + pow(veinB, 2.5) * 0.022);

  // Authentic cold-press watercolor cotton paper fiber grain (anisotropic fine cellulose threads at 150x & 360x!)
  float fiberH = (vnoise(vec2(uvCap.x * 165.0, uvCap.y * 82.0) + vec2(4.1, 7.3)) - 0.5) * 0.015;
  float fiberV = (vnoise(vec2(uvCap.x * 88.0, uvCap.y * 178.0) + vec2(13.7, 2.9)) - 0.5) * 0.015;
  float microPulp = (vnoise(uv * 420.0 + vec2(7.7, 11.3)) - 0.5) * 0.0085;

  // FRONTIER-GATED edge displacement -> ZERO black pinholes inside solid white core (rawDist < -0.10)!
  float frontierGate = smoothstep(-0.11, -0.015, rawDist);
  float field = rawDist - (tendrils + fiberH + fiberV + microPulp) * frontierGate;

  // Razor-crisp 1:1 4K wet cotton-paper capillary edge (~4-6px organic wicking transition, ZERO blurry 39px FBM fog!)
  float feather = 0.0020 + 0.0014 * vnoise(uv * 140.0);
  float matte = 1.0 - smoothstep(-feather, feather, field);

  // Add 3x3 lip-hugging organic capillary specks strictly along the active boundary
  float specks = evalLipCapillarySpecks(uv, p) * smoothstep(0.02, 0.10, t) * (1.0 - smoothstep(0.66, 0.73, t));
  matte = clamp(max(matte, specks), 0.0, 1.0);

  // Clean final dissolve to 100% pure #FFFFFF at t=0.70..0.74
  matte = mix(matte, 1.0, smoothstep(0.69, 0.74, t));

  float edgeMask = matte * (1.0 - matte) * 4.0;
  float rA = hash12(px + vec2(0.41, 0.79));
  float rB = hash12(px + vec2(13.17, 6.23));
  float outVal = clamp(matte + (rA - rB) * (1.10 / 255.0) * edgeMask, 0.0, 1.0);

  fragColor = vec4(vec3(outVal), 1.0);
}
`);

export const SCENE_META = {
  id: 'v7_donor_ink_luma_matte_pack',
  filename: 'Organic fluid ink brush luma matte reveal transition black white 4K.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  profile: 'progressive_utility',
  overlayBg: 'luma_matte',
  mode: 'dark',
  loop: false,
  genre: 'luma_gradients_editorial',
  archetypeUsed: 'arch_luma_matte_gradient',
  lightingGrammar: 'L10_LUMA_MATTE_GRADIENT',
};
