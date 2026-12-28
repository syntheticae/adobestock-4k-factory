import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V8 Scene n31_08 (c32_11) — Multi-cut 4-in-1 geometric radial iris wipe pack luma matte 4K
// Archetype: arch_multicut_luma_pack | Genre: luma_gradients_editorial | Lighting: L10_LUMA_MATTE_GRADIENT
// Profile: progressive_utility | OverlayBg: luma_matte | Loop: false | Monochrome: true | 16:9 4K
// 4 Independent 60f pure #000000 -> #FFFFFF broadcast wipe mattes (bit-exact #000 at localF<=3, #FFF at localF>=55):
//   Cut 1 (f0..59,   stillFrame=28, Q0=f28):  16-blade curved involute mechanical cinema camera iris aperture reveal + tapered shutter-leaf seams
//   Cut 2 (f60..119, Q1=f88):                 Twin-leaf -32 deg oblique diagonal interlocking barn doors with chamfered film-gate micro-tooth (strictly 2 doors, ZERO louvers)
//   Cut 3 (f120..179, Q2=f146):               Concentric hexagonal halftone wave wipe (4-neighbor cell-quantized circles, step(0.055, dotR), zero Voronoi seams/gray margin dots)
//   Cut 4 (f180..239, Q3=f208):               Lower-left to upper-right torn archival craft-paper collage edge reveal (rotated triangular-lattice 2D Simplex, zero ink bleed)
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

// Cut 1: Exact Euclidean SDF for 16-blade C1-tangent curved involute mechanical cinema camera iris
// All 16 curved shutter-blade arcs spiral monotonically outward with zero intersections, zero sawtooth spikes,
// and flush-aligned tapered shutter-leaf overlap seams carving cleanly between overlapping leaves.
float evalIris16Matte(vec2 p, float tRaw, float pxSize) {
  float tOpen = clamp(tRaw / 0.96, 0.0, 1.0);
  float ease = tOpen * tOpen * (3.0 - 2.0 * tOpen);
  float irisR = mix(-0.015, 1.16, pow(ease, 1.94));
  if (irisR <= 0.0005) return 0.0;

  float r = length(p);
  // Exact early-outs well clear of all edges -> blazing SwiftShader speed
  if (r < irisR * 0.94) return 1.0;
  float seamGate = smoothstep(0.05, 0.20, tOpen) * (1.0 - smoothstep(0.75, 0.92, tOpen));
  float outerBound = irisR * (1.06 + 0.44 * seamGate) + 0.025;
  if (r > outerBound) return 0.0;

  vec2 pNorm = p / irisR;
  float rot = 0.26 - 1.25 * ease;

  // Each blade edge is a circular arc of radius R_blade internally tangent to the unit aperture circle at (1, 0)
  // Slightly increasing curvature as iris opens for authentic mechanical cam-pin kinematics
  float R_blade = mix(1.95, 2.55, ease);
  vec2 C_blade = vec2(1.0 - R_blade, 0.0);

  // Tapered C1-tangent shutter-leaf seam arc parameters in [phiStart .. phiEnd]
  // Starts inside aperture (phiStart=0.04) on inner side of blade k (R_blade - halfW) -> zero outward bump,
  // unbroken outer arc on blade k, and crisp blunted shutter-leaf step articulation on blade k+1
  float phiStart = 0.04;
  float phiEnd = mix(0.04, 0.62, seamGate);
  float wRootNorm = (0.0072 / max(irisR, 0.05)) * seamGate;
  float wTipNorm  = (0.0028 / max(irisR, 0.05)) * seamGate;

  float dApertureNorm = 1e5;
  float dSeamBestNorm = 1e5;
  const float SECTOR = TAU / 16.0;

  for (int k = 0; k < 16; k++) {
    float a = float(k) * SECTOR + rot;
    float ca = cos(a);
    float sa = sin(a);
    vec2 q = vec2(pNorm.x * ca + pNorm.y * sa, -pNorm.x * sa + pNorm.y * ca);

    vec2 rel = q - C_blade;
    float distC = length(rel);
    // Intersection of 16 curved involute blade discs -> sleek 16-blade curved cinema aperture
    dApertureNorm = min(dApertureNorm, R_blade - distC);

    // Flush C1-tangent shutter-leaf separation seam continuing blade k's exact curved edge into the dark diaphragm
    if (seamGate > 0.001 && rel.x > 0.0 && rel.y > -0.05) {
      float phi = atan(rel.y, rel.x);
      if (phi > phiStart - 0.05 && phi < phiEnd + 0.05) {
        float uPhi = clamp((phi - phiStart) / max(phiEnd - phiStart, 1e-4), 0.0, 1.0);
        // Solid pure-white taper from vertex root to clean rounded outer tip (zero sub-pixel gray whiskers)
        float halfW = 0.5 * mix(wRootNorm, wTipNorm, pow(uPhi, 0.85));
        // Shift center inward by -halfW so outer edge stays 100% flush with blade k's unbroken curved arc
        float targetR = R_blade - halfW;
        float dRadial = abs(distC - targetR);
        float dPhiClamped = max(phiStart - phi, phi - phiEnd);
        float dArcEnd = max(dPhiClamped, 0.0) * targetR;
        float dSeg = length(vec2(dRadial, dArcEnd)) - halfW;
        dSeamBestNorm = min(dSeamBestNorm, dSeg);
      }
    }
  }

  float aa = 1.45 * pxSize;
  float coreMask = smoothstep(-aa, aa, dApertureNorm * irisR);
  float seamMask = seamGate > 0.001 ? smoothstep(aa, -aa, dSeamBestNorm * irisR) : 0.0;
  return clamp(max(coreMask, seamMask), 0.0, 1.0);
}

// Cut 3: Exact cell-quantized circular dot inside concentric hexagonal halftone wave
float hexWaveDot(vec2 hp, vec2 cellC, vec2 origin, float waveFront, float bandW, float tOpen, float fwHex, float invScale) {
  // Inverse 15 deg rotation back to world space for undistorted per-cell wave progress
  vec2 cellP = vec2(cellC.x * 0.9659258 + cellC.y * 0.2588190,
                   -cellC.x * 0.2588190 + cellC.y * 0.9659258) * invScale;
  vec2 dv = cellP - origin;
  float rCell = length(dv);
  float angCell = atan(dv.y, dv.x);

  // Subtle curved 2-lobe radial wave front contour (zero jaggedness, purely editorial sweep)
  float curvedR = rCell + 0.026 * cos(2.0 * angCell - 0.75 + tOpen * 1.4) * smoothstep(0.04, 0.22, rCell);
  float uBand = clamp((waveFront - curvedR) / bandW, 0.0, 1.0);

  // Subtle concentric halftone wave ripple strictly inside mid-transition band (zero effect on #000/#FFF ends)
  float wavePulse = 0.038 * sin(curvedR * 26.0 - tOpen * 8.5) * sin(PI * uBand);
  float dotR = clamp((uBand * 0.635 + wavePulse) * smoothstep(0.0, 0.06, tOpen), 0.0, 0.64);

  // Strict outer #000000 margin gate: ZERO gray 0.5 sub-pixel dots outside wave front
  float inGate = step(0.055, dotR);
  if (inGate < 0.5) return 0.0;

  float dDot = dotR - length(hp - cellC);
  return smoothstep(-fwHex, fwHex, dDot);
}

float evalHalftoneWaveMatte(vec2 p, float tRaw, float tEase, float pxSize) {
  const float HEX_SCALE = 25.0;
  const float INV_SCALE = 1.0 / HEX_SCALE;
  const float SQRT3 = 1.7320508;
  const vec2 origin = vec2(-0.18, -0.02);

  float easeC3 = mix(tRaw, tEase, 0.55);
  float bandW = 0.52;
  float waveFront = mix(-0.06, 1.84, pow(easeC3, 0.90));

  // Rotate 15 deg into hexagonal print-screen space
  vec2 hp = vec2(p.x * 0.9659258 - p.y * 0.2588190,
                 p.x * 0.2588190 + p.y * 0.9659258) * HEX_SCALE;

  // Exact 4 candidate centers covering all possible circles of radius <= 0.75 (zero Voronoi clipping!)
  float rowA = floor(hp.y / SQRT3 + 0.5) * SQRT3;
  float colA0 = floor(hp.x);
  float rowB = (floor(hp.y / SQRT3) + 0.5) * SQRT3;
  float colB0 = floor(hp.x - 0.5) + 0.5;

  float fwHex = 1.35 * pxSize * HEX_SCALE;
  float m0 = hexWaveDot(hp, vec2(colA0,       rowA), origin, waveFront, bandW, tRaw, fwHex, INV_SCALE);
  float m1 = hexWaveDot(hp, vec2(colA0 + 1.0, rowA), origin, waveFront, bandW, tRaw, fwHex, INV_SCALE);
  float m2 = hexWaveDot(hp, vec2(colB0,       rowB), origin, waveFront, bandW, tRaw, fwHex, INV_SCALE);
  float m3 = hexWaveDot(hp, vec2(colB0 + 1.0, rowB), origin, waveFront, bandW, tRaw, fwHex, INV_SCALE);
  return max(max(m0, m1), max(m2, m3));
}

// Cut 4: Multi-scale hand-torn archival craft-paper collage edge profile (rotated triangular Simplex, zero Cartesian grid)
float evalCollageTearProfile(float s) {
  // Organic hand-ripped 2-tier archival collage jog + gentle deckled curve
  float collageJog = 0.056 * tanh((s + 0.08) * 5.2) - 0.022 * sin(s * 3.1 + 0.55);

  // 6 mutually rotated irrational directions in the 2D triangular Simplex lattice
  float f = 0.0;
  f += 0.064  * snoise2(s *   2.1 * vec2( 0.9397,  0.3420) + vec2( 1.7,  3.1));
  f += 0.030  * snoise2(s *   5.8 * vec2(-0.4226,  0.9063) + vec2( 6.4, -2.3));
  f += 0.017  * snoise2(s *  14.8 * vec2( 0.6820, -0.7314) + vec2(-4.1,  8.9));
  f += 0.0076 * snoise2(s *  39.0 * vec2(-0.8829, -0.4695) + vec2(11.2,  5.7));
  f += 0.0034 * snoise2(s * 112.0 * vec2( 0.1908,  0.9816) + vec2(-9.3, 14.2));
  f += 0.0015 * snoise2(s * 275.0 * vec2(-0.7547,  0.6561) + vec2(21.6, -7.8));
  // Crisp microscopic cotton-fiber deckle serration (well below 4K Nyquist)
  f += 0.0020 * snoise2(s * 400.0 * vec2( 0.5150, -0.8572) + vec2(17.3,  4.1));
  return collageJog + f;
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
  float t = tRaw * tRaw * (3.0 - 2.0 * tRaw);
  float matte = 0.0;

  if (cutIdx == 0) {
    // CUT 1 (f0..59, stillFrame=28): 16-Blade C1-Tangent Curved Involute Mechanical Cinema Camera Iris
    matte = evalIris16Matte(p, tRaw, pxSize);
  } else if (cutIdx == 1) {
    // CUT 2 (f60..119, Q1=f88): Twin-Leaf -32 deg Oblique Diagonal Barn Doors (strictly 2 doors, ZERO louvers)
    const vec2 tDir = vec2(0.848048, -0.529919); // -32 deg primary seam tangent
    const vec2 nDir = vec2(0.529919,  0.848048); // perpendicular parting axis
    float along = dot(p, tDir);
    float across = dot(p, nDir);

    // Slight asymmetric staggered twin-door reveal with monumental dark door framing at f88
    float tA = clamp(tRaw / 0.90, 0.0, 1.0);
    float tB = clamp((tRaw - 0.07) / 0.89, 0.0, 1.0);
    float easeA = tA * tA * (3.0 - 2.0 * tA);
    float easeB = tB * tB * (3.0 - 2.0 * tB);
    float openA = 1.02 * pow(easeA, 1.76);
    float openB = 1.02 * pow(easeB, 1.76);

    if (openA + openB <= 1e-5) {
      matte = 0.0;
    } else {
      // Single ultra-clean 45-deg precision-milled interlocking barn-door chamfered rabbet + subtle film-gate micro-grain
      float rabbet = 0.032 * clamp((0.28 - abs(along)) / 0.032, 0.0, 1.0);
      float microMilled = 0.0005 * snoise2(vec2(along * 34.0, 2.7)) * smoothstep(0.0, 0.08, tRaw);
      float edgeProfile = rabbet + microMilled;

      // Exact interlocking closure: at tRaw=0, openA=openB=0 -> bit-exact #000000
      float dA = (openA + edgeProfile) - across;
      float dB = across - (-openB + edgeProfile);
      float dOpening = min(dA, dB);
      float fwDoor = max(fwidth(dOpening), pxSize) * 1.15;
      matte = smoothstep(-fwDoor, fwDoor, dOpening);
    }
  } else if (cutIdx == 2) {
    // CUT 3 (f120..179, Q2=f146): Concentric Hexagonal Halftone Wave Wipe (exact 4-neighbor cell-quantized circles)
    matte = evalHalftoneWaveMatte(p, tRaw, t, pxSize);
  } else {
    // CUT 4 (f180..239, Q3=f208): Torn Archival Craft-Paper Collage Edge Reveal (lower-left -> upper-right, ZERO ink bleed)
    const vec2 nDir = vec2(0.75996, 0.64997);
    const vec2 tDir = vec2(-nDir.y, nDir.x);
    float along = dot(p, tDir);
    float across = dot(p, nDir);

    float front = mix(-1.24, 1.24, t);
    float tearOff = evalCollageTearProfile(along);
    float dTear = front - (across + tearOff);
    float fwTear = max(fwidth(dTear), pxSize) * 1.15;
    matte = smoothstep(-fwTear, fwTear, dTear);
  }

  fragColor = vec4(vec3(matte), 1.0);
}
`);

export const SCENE_META = {
  id: 'n31_08',
  filename: 'Multi-cut 4-in-1 geometric radial iris wipe pack luma matte 4K.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  stillFrame: 28,
  stripFrames: [28, 88, 146, 208],
  profile: 'progressive_utility',
  overlayBg: 'luma_matte',
  loop: false,
  mode: 'light',
  monochrome: true,
  aspect: '16:9',
  genre: 'luma_gradients_editorial',
  archetype: 'arch_multicut_luma_pack',
  archetypeUsed: 'arch_multicut_luma_pack',
  lightingGrammar: 'L10_LUMA_MATTE_GRADIENT',
};
