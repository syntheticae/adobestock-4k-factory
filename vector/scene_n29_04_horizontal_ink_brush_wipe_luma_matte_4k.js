import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// NonAI_029_drop2 Video 2 (n29_04 / c29_05) — Horizontal Black Ink Brush Stroke Wipe White Paper Luma Matte 4K
// Archetype: arch_luma_matte_gradient | Genre: luma_gradients_editorial | Lighting: L10_LUMA_MATTE_GRADIENT
// Profile: progressive_utility | overlayBg: luma_matte | mode: light | loop: false | monochrome: true (16:9 4K, 24fps, 240f)
// Clone-Mutated 5/6 axes from v7_donor_ink_luma_matte_pack:
//   1) Silhouette/Layout: Center-outward radial capillary ink drop -> 5 staggered wide horizontal calligraphic horsehair brush-stroke wipe passes sweeping LEFT -> RIGHT
//   2) Commercial Subject: Directional horizontal ink brush-stroke track-matte transition wipe for editorial & documentary scene reveals
//   3) Palette/Polarity: Pre-ACES scalar B&W luma matte (meanSat == 0.0): #FFFFFF untouched cotton paper at f0 -> velvety sumi-e dry-brush & wet carbon sweeps at f60/f120 -> 100% #000000 lock at f180..f239
//   4) Micro-Material: Ashima rotated triangular-lattice 2D Simplex noise (snoise2, ZERO Cartesian grid, ZERO ridge spiderwebs) + curved fanning horsehair bristle bundles, flying-white (kasure) dry-brush tips catching 300gsm cold-press cotton paper peaks, capillary wet-edge pigment pooling & carbon granulation
//   5) Motion Kinematics: Strictly monotonic non-looping staggered 5-pass horizontal brush choreography + left-to-right wet-brush follow-through seal
export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// non-loop-progressive

// True Ashima/Gustavson 2D Triangular-Lattice Simplex Noise -> zero screen-aligned Cartesian grid axes at 1:1 4K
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
  m = m * m;
  m = m * m;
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

// Compute stroke head position in normalized horizontal coordinates [-0.98 .. +1.35]
float strokeHeadX(float t, float tStart, float dur) {
  float uProg = (t - tStart) / dur;
  if (uProg <= 0.0) return -1.60;
  float p = clamp(uProg, 0.0, 1.0);
  float uEase = p * (1.28 - 0.28 * p) + max(0.0, uProg - 1.0) * 1.15;
  return mix(-0.98, 1.08, uEase);
}

// Stroke geometry helpers (cheap analytical bounds used both for fast early-out and stroke sampling)
float strokeCenterY(float x, vec4 cfgA, vec4 cfgB) {
  return cfgA.x
    + cfgB.z * sin(x * cfgB.w + cfgB.x)
    + cfgB.z * 0.45 * cos(x * (cfgB.w * 1.65) - cfgB.x * 0.7)
    + cfgB.y * 0.020 * x;
}

float strokeHalfW(float x, float t, vec4 cfgA, vec4 cfgB) {
  float xRel = x + 0.90;
  float pressEnv = 1.0 + 0.095 * sin(xRel * 2.25 + cfgB.x * 1.7) - 0.070 * smoothstep(0.55, 1.75, xRel);
  float lateWiden = 1.0 + 0.34 * smoothstep(0.55, 0.725, t);
  return cfgA.y * pressEnv * lateWiden;
}

// Single horizontal calligraphic horsehair brush-stroke pass
// Returns vec2(inkCoverage, tonalDensity) — strictly monotonic in time t
vec2 sampleBrushStroke(
  vec2 pW,
  float t,
  float paperTooth,
  float paperValleys,
  float carbonGran,
  vec4 cfgA, // (y0, halfW, tStart, dur)
  vec4 cfgB  // (seed, slant, curveAmp, curveFreq)
) {
  float headX = strokeHeadX(t, cfgA.z, cfgA.w);
  if (pW.x > headX + 0.34) return vec2(0.0);

  float yCurve = strokeCenterY(pW.x, cfgA, cfgB);
  float hw = strokeHalfW(pW.x, t, cfgA, cfgB);
  float dy = pW.y - yCurve;

  if (abs(dy) > hw * 1.34) return vec2(0.0);

  float vNorm = dy / max(hw, 0.04);
  float absV = abs(vNorm);

  // Curved fanning horsehair bristle coordinates: gentle organic wrist bend & subtle lateral splay toward tip
  float bx = pW.x + cfgB.x * 1.37;
  float splay = 1.0 - 0.08 * smoothstep(-0.35, 0.85, pW.x);
  float by = dy * splay + cfgB.x * 0.73;

  // Coarse + medium bristle bundles computed first for early rejection of empty white paper gaps
  float bMacro = snoise2(vec2(bx * 1.15, by * 11.0));
  float bMed   = snoise2(vec2(bx * 1.95 + bMacro * 0.22, by * 31.0 + bMacro * 0.52));

  // Chiseled calligraphic brush tip + combed bristle spearhead
  float tipArc = 0.088 * (absV * absV) + cfgB.y * 0.042 * vNorm;
  float roughAhead = (headX - pW.x) - tipArc + bMacro * 0.132 + bMed * 0.075;
  if (roughAhead < -0.10) return vec2(0.0);

  float roughEdge = (0.92 + 0.12 * bMacro + 0.095 * bMed) - absV;
  if (roughEdge < -0.14) return vec2(0.0);

  // Fine split horsehair filaments (Simplex-based -> zero grid, zero 540p moire)
  float bFine = snoise2(vec2(bx * 3.60 + bMed * 0.16, by * 82.0 + bMed * 0.44));

  // Ultra-fine individual horsehair micro-tips evaluated selectively in dry-tip & ragged flank zones (zero wasted ALU in deep wet core!)
  float bHair = 0.0;
  if (roughAhead < 0.42 || roughEdge < 0.34) {
    bHair = snoise2(vec2(bx * 5.20 + bFine * 0.10, by * 152.0 + bFine * 0.30));
  }

  // Full multi-scale combed spearhead distance behind advancing horsehair tips
  float behindTip = roughAhead + bFine * 0.042 + bHair * 0.018;
  if (behindTip <= -0.055) return vec2(0.0);

  // Ragged top & bottom horizontal stray-bristle borders interacting with 300gsm cold-press cotton paper tooth
  float edgeClearance = roughEdge + bFine * 0.058 + bHair * 0.026 + paperTooth * 0.036;
  if (edgeClearance <= -0.045) return vec2(0.0);

  // Monotonic wetness progression behind tip (0 at dry spearhead -> 1 in wet core)
  float tipWet = smoothstep(-0.025, 0.34, behindTip);
  float edgeCore = smoothstep(-0.020, 0.18, edgeClearance);

  // Authentic Japanese sumi-e flying-white (kasure) ink-load gradient:
  // Heavy wet ink on left touchdown -> progressively drier, fibrous & paper-skipping toward right & flanks
  float lateWet = smoothstep(0.55, 0.725, t);
  float xDry = smoothstep(-0.55, 0.82, pW.x);
  float flankDry = smoothstep(0.42, 1.02, absV);
  float dryness = clamp((0.26 + 0.56 * xDry + 0.42 * flankDry) * (1.0 - lateWet), 0.0, 1.0);

  // Bristle ridges carry sumi-e pigment; deep bristle splits & cold-press paper valleys stay dry-white
  float bristleTrack = bMacro * 0.30 + bMed * 0.42 + bFine * 0.36 + bHair * 0.22;
  // Raised 300gsm cold-press cotton paper hills (+paperTooth) physically catch dry horsehair ink
  float paperPeaks = smoothstep(-0.28, 0.58, paperTooth + carbonGran * 0.22);
  float paperCatch = paperTooth * 0.44 + carbonGran * 0.16;

  // 1) Solid wet ink core with authentic dry-brush kasure carving in dry zones
  float depBase = min(tipWet * 1.22, edgeCore * 1.18);
  float tipSkipBoost = 0.72 - 0.42 * tipWet;
  float dryCarve = dryness * tipSkipBoost * max(0.0, 0.56 - bristleTrack * 0.72 - paperCatch * 0.62);
  float wetSignal = depBase - dryCarve + (paperValleys - 0.46) * 0.065 * (1.0 - tipWet * 0.55);

  float bodyAlpha = smoothstep(0.08, 0.29, wetSignal);

  // 2) Feathered multi-tone dry-brush tail & paper-peak tooth catch right at advancing bristle tips & ragged flanks
  float dryFeatherEnv = smoothstep(-0.045, 0.14, behindTip) * smoothstep(-0.038, 0.12, edgeClearance);
  float bristleTipRidge = smoothstep(-0.22, 0.55, bristleTrack + 0.28 * (1.0 - absV));
  float dryPeakCatch = dryFeatherEnv * bristleTipRidge * (0.20 + 0.80 * paperPeaks) * (1.0 - lateWet * 0.4);
  float featheredAlpha = clamp(dryPeakCatch * (0.58 + 0.38 * smoothstep(-0.01, 0.18, wetSignal)), 0.0, 0.92);

  float inkAlpha = max(bodyAlpha, featheredAlpha);
  if (inkAlpha <= 0.002) return vec2(0.0);

  // 3) Velvety Sumi-e Carbon Density: authoritative wet jet-black core (#050505..#1C1C1C) + silky horsehair drag tracks
  // Paper tooth granulation is applied ONCE in main() (avoids chalky double-grain in wet cores!)
  float rimBand = smoothstep(0.05, 0.22, wetSignal) * (1.0 - smoothstep(0.24, 0.52, wetSignal));
  float capillaryRim = rimBand * (0.14 + 0.10 * paperValleys) * (1.0 - lateWet * 0.85);

  float dragGrooves = (bMacro * 0.044 + bMed * 0.056 + bFine * 0.038 + bHair * 0.018);
  float wetWashCore = mix(0.835, 0.968, smoothstep(0.08, 0.55, tipWet) * (1.0 - 0.14 * xDry));
  float dryWashTone = mix(0.42, 0.86, paperPeaks);
  float baseTone = mix(dryWashTone, wetWashCore, smoothstep(0.14, 0.84, bodyAlpha));

  float tonalDensity = clamp(
    baseTone + capillaryRim + dragGrooves * (1.0 - lateWet * 0.85),
    0.34,
    1.0
  );

  return vec2(inkAlpha, tonalDensity);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = (px - 0.5 * uRes) / uRes.y; // [-0.889..0.889] x [-0.5..0.5], +Y up

  float t = clamp(uFrame / 239.0, 0.0, 1.0);
  // Pure spotless #FFFFFF untouched cold-press cotton paper at f0 (t=0.0s)
  if (uFrame < 0.5) {
    fragColor = vec4(1.0, 1.0, 1.0, 1.0);
    return;
  }
  // 100% pure #000000 matte black lock by f180..f239 (t >= 0.748)
  if (t >= 0.748) {
    fragColor = vec4(0.0, 0.0, 0.0, 1.0);
    return;
  }

  // Zero-cost smooth organic hand/paper macro drift (strictly non-folding)
  vec2 pW = uv + vec2(
    0.011 * sin(uv.y * 5.3 + 0.8) + 0.006 * cos(uv.x * 2.9 - 1.2),
    0.009 * cos(uv.x * 3.7 + 0.5) + 0.005 * sin(uv.y * 4.4 + 2.1)
  );

  // 5 staggered overlapping horizontal sumi-e horsehair brush passes sweeping LEFT -> RIGHT
  // cfgA = (y0, halfW, tStart, dur) | cfgB = (seed, slant, curveAmp, curveFreq)
  vec4 cfgA[5];
  vec4 cfgB[5];
  cfgA[0] = vec4( 0.185, 0.144, 0.008, 0.588); cfgB[0] = vec4(1.3, -0.68, 0.025, 2.05); // Upper-mid hero lead (framed cleanly inside right border at f120)
  cfgA[1] = vec4(-0.178, 0.148, 0.042, 0.578); cfgB[1] = vec4(3.7,  0.58, 0.023, 1.85); // Lower-mid counter hero
  cfgA[2] = vec4( 0.415, 0.158, 0.118, 0.555); cfgB[2] = vec4(6.1,  0.48, 0.019, 2.00); // Top crown sweep
  cfgA[3] = vec4(-0.420, 0.162, 0.176, 0.525); cfgB[3] = vec4(8.9, -0.52, 0.020, 2.18); // Bottom base sweep
  cfgA[4] = vec4(-0.004, 0.132, 0.218, 0.488); cfgB[4] = vec4(11.4, 0.42, 0.022, 2.35); // Center seam bridge

  // Fast analytical early-out across all 5 strokes + final sealing wave before computing 4K paper tooth
  float sealU = clamp((t - 0.538) / 0.204, 0.0, 1.0);
  float sealHead = mix(-1.08, 1.24, sealU);
  bool nearAny = (sealU > 0.0 && pW.x <= sealHead + 0.28);
  if (!nearAny) {
    for (int i = 0; i < 5; i++) {
      float hx = strokeHeadX(t, cfgA[i].z, cfgA[i].w);
      if (pW.x <= hx + 0.34) {
        float yc = strokeCenterY(pW.x, cfgA[i], cfgB[i]);
        float hw = strokeHalfW(pW.x, t, cfgA[i], cfgB[i]);
        if (abs(pW.y - yc) <= hw * 1.34) {
          nearAny = true;
          break;
        }
      }
    }
  }
  if (!nearAny) {
    fragColor = vec4(1.0, 1.0, 1.0, 1.0);
    return;
  }

  // Native-4K Isotropic 300gsm Cold-Press Cotton-Paper Dimple Tooth & Carbon Pigment Granulation
  // 100% irrational-rotated triangular-lattice Simplex noise -> ZERO Cartesian grid artifacts at 1:1 4K
  const mat2 rot1 = mat2(0.848, -0.530, 0.530, 0.848);  // 32 deg
  const mat2 rot2 = mat2(0.292, -0.956, 0.956, 0.292);  // 73 deg
  const mat2 rot3 = mat2(-0.485, -0.875, 0.875, -0.485); // 119 deg
  float toothCoarse = snoise2(rot1 * uv * 195.0 + vec2(4.1, 7.3));  // ~11px pressed rag dimples
  float toothMed    = snoise2(rot2 * uv * 425.0 + vec2(13.7, 2.9)); // ~5px cold-press paper valleys
  float toothFine   = snoise2(rot3 * uv * 890.0 + vec2(7.3, 19.1)); // ~2.4px cellulose & carbon micro-granulation
  float paperTooth  = toothCoarse * 0.44 + toothMed * 0.36 + toothFine * 0.20;
  float paperValleys = smoothstep(-0.35, 0.55, paperTooth);
  float carbonGran   = toothFine * 0.65 + toothMed * 0.35;

  // Accumulate all 5 staggered horizontal brush passes with authentic wet-on-dry carbon layering
  float accumInk = 0.0;
  float overlapMass = 0.0;
  for (int i = 0; i < 5; i++) {
    vec2 s = sampleBrushStroke(pW, t, paperTooth, paperValleys, carbonGran, cfgA[i], cfgB[i]);
    if (s.x > 0.001) {
      float layerInk = s.x * s.y;
      accumInk = 1.0 - (1.0 - accumInk) * (1.0 - layerInk);
      overlapMass += s.x;
    }
  }

  // Final horizontal wet-ink broad-brush sealing sweep (f129..f178 -> seamless 100% #000000 matte lock)
  float lateSeal = smoothstep(0.62, 0.742, t);
  if (sealU > 0.0) {
    float sealBristle = snoise2(vec2(pW.x * 1.5, pW.y * 15.0 + 3.1)) * 0.14
                      + snoise2(vec2(pW.x * 3.0, pW.y * 44.0 + 9.4)) * 0.065
                      + paperTooth * 0.032;
    float sealMask = smoothstep(-0.02, 0.16, (sealHead - pW.x) + sealBristle);
    accumInk = max(accumInk, sealMask * (0.95 + 0.05 * lateSeal));
  }

  // Pure spotless #FFFFFF untouched cotton paper outside all active brushstrokes
  if (accumInk <= 0.002) {
    fragColor = vec4(1.0, 1.0, 1.0, 1.0);
    return;
  }

  // Single refined 4K rag-paper & carbon granulation pass + wet-in-wet overlap depth (velvety sumi-e, zero gritty noise)
  float overlapDeepen = smoothstep(1.05, 1.85, overlapMass) * 0.048;
  float granTex = ((paperValleys - 0.48) * 0.058 + carbonGran * 0.026) * (1.0 - lateSeal * 0.85) * smoothstep(0.10, 0.45, accumInk);
  float inkDensity = clamp(accumInk + overlapDeepen + granTex, 0.0, 1.0);

  // Smooth full-frame saturation to 100% bit-exact #000000 across t=0.695..0.745
  inkDensity = mix(inkDensity, 1.0, smoothstep(0.695, 0.745, t));

  // Leak-free pure #FFFFFF floor lock (guarantees 0% grey ghosting in NLE luma track mattes)
  inkDensity *= smoothstep(0.008, 0.024, inkDensity);

  float luma = 1.0 - clamp(inkDensity, 0.0, 1.0);

  // Triangular TPDF dither strictly in active grey midtones (pure #FFFFFF and #000000 stay bit-exact)
  float activeMid = luma * (1.0 - luma) * 4.0;
  float rA = hash12(px + vec2(0.41, 0.79));
  float rB = hash12(px + vec2(13.17, 6.23));
  luma = clamp(luma + (rA - rB) * (1.15 / 255.0) * smoothstep(0.01, 0.06, activeMid), 0.0, 1.0);

  fragColor = vec4(vec3(luma), 1.0);
}
`);

export const SCENE_META = {
  id: 'n29_04',
  conceptId: 'c29_05',
  title: 'Horizontal black ink brush stroke wipe white paper luma matte 4K',
  filename: 'Horizontal black ink brush stroke wipe white paper luma matte 4K.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  profile: 'progressive_utility',
  overlayBg: 'luma_matte',
  mode: 'light',
  loop: false,
  monochrome: true,
  genre: 'luma_gradients_editorial',
  archetypeUsed: 'arch_luma_matte_gradient',
  lightingGrammar: 'L10_LUMA_MATTE_GRADIENT',
};
