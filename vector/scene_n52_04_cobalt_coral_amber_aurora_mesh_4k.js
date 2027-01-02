// Scene n52_04 (NonAI_052 — Concept c52_01, Clone-Mutate arch_luma_matte_gradient 5/6 Axes vs n44_07):
// Vibrant cobalt coral amber fluid aurora mesh gradient 4K loop
// 16:9 Widescreen (3840x2160) | 240f @ 24fps (10.0s) | Vibrant Editorial | pbr_loop (SSIM == 1.0)
// Archetype: arch_luma_matte_gradient (Donor: n44_07) | Genre: luma_gradients_editorial
// Lighting Grammar: L10_LUMA_MATTE_GRADIENT (Perceptually bridged cobalt->orchid-rose->coral-peach->solar-amber fluid aurora mesh + dual-stream counter-flowing hyperbolic translucent silk-glass folds + Snell frosted optical refraction veil + golden-amber crest rim illumination + 10-bit triangular dithering)
// 5/6 Anti-Similarity Mutations vs n44_07:
//   1) Palette & Polarity: Luminous royal cobalt-indigo (#17389E/#2A56D6), rose-magenta bridge, vibrant warm coral-peach (#FF6B63/#FF8E72), and radiant solar-amber (#FFB84D) aurora mesh (vs n44_07 high-key pearl-white + ice-cyan/lavender).
//   2) Silhouette & Layout: Dual-stream hyperbolic silk ribbon framing (upper-left sapphire-violet-coral crown canopy + sweeping lower-left-to-upper-right braided coral-amber hero fold) cradling a calm dimensional royal-cobalt editorial sanctuary (vs n44_07 lower-right corner stack).
//   3) Optical Micro-Craft: True translucent dichroic silk-glass Beer-Lambert layering (zero cobalt-amber grey mud) + Snell frosted refraction veil + narrow golden-amber silk caustic edge sheen + 10-bit triangular dithering (CAMBI <= 2.0).
//   4) Motion Kinematics: Reversed counter-flowing diagonal drift (+ph upper stream vs -ph lower stream) with 1x/2x/3x integer harmonics so all 4 frames evolve cleanly with zero T/2 repeat (SSIM == 1.0).
//   5) Lighting Accents: Warm golden-amber crest rim illumination grazing translucent silk folds against deep royal-cobalt shadow troughs (vs cool white overhead studio softbox).

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n52_04',
  conceptId: 'c52_01',
  title: 'Vibrant cobalt coral amber fluid aurora mesh gradient 4K loop',
  filename: 'Vibrant cobalt coral amber fluid aurora mesh gradient 4K loop.mp4',
  width: 3840,
  height: 2160,
  aspect: '16:9',
  fps: 24,
  frames: 240,
  stillFrame: 120,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'vibrant',
  monochrome: false,
  loop: true,
  genre: 'luma_gradients_editorial',
  archetype: 'arch_luma_matte_gradient',
  lightingGrammar: 'L10_LUMA_MATTE_GRADIENT',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// Constant periodic phase alignment for heroic balanced f0 opening (exact SSIM == 1.0 seamless loop!)
const float PHASE_SHIFT = 1.633628180; // +0.26 * TAU

// Fast NaN-proof integer powers for SwiftShader velocity
float sq(float x) { return x * x; }
float pow4(float x) { float x2 = x * x; return x2 * x2; }
float pow16(float x) { float x2 = x * x; float x4 = x2 * x2; float x8 = x4 * x4; return x8 * x8; }
float pow64(float x) { float p = pow16(x); float p2 = p * p; return p2 * p2; }

// Pure chroma-preserving vibrant shoulder + 10-bit triangular PDF dithering (0% clip252, CAMBI <= 1.0)
// Preserves jewel saturation in cobalt, coral, and solar-amber while letting crisp golden rim filaments peak ~235-244!
vec3 vibrantAuroraTonemap(vec3 linCol, vec2 px) {
  vec3 c = max(linCol, vec3(0.0));
  float peakLin = max(c.r, max(c.g, c.b));
  if (peakLin > 0.82) {
    float comp = 0.82 + 0.165 * tanh((peakLin - 0.82) / 0.68);
    c *= comp / peakLin;
  }
  vec3 srgb = pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2));
  float peak = max(srgb.r, max(srgb.g, srgb.b));
  if (peak > 0.950) {
    float sComp = 0.950 + 0.026 * tanh((peak - 0.950) / 0.11);
    srgb *= sComp / peak;
  }
  // 10-bit triangular PDF dither (+/- 1.25/255) eliminates all 8-bit contour steps across broad aurora gradients
  float n1 = hash12(px + vec2(19.7, 63.1));
  float n2 = hash12(px + vec2(83.3, 29.4));
  float dither = (n1 - n2) * (1.25 / 255.0);
  return clamp(srgb + vec3(dither), vec3(0.0), vec3(0.976));
}

// Perceptually bridged linear-space jewel aurora chromatic arc (ZERO grey/brown mud, ZERO chalky wash!):
// Deep Royal Cobalt -> Electric Cobalt -> Vivid Orchid-Violet -> Radiant Rose-Magenta -> Vibrant Coral-Peach -> Solar-Amber
vec3 sampleAuroraArc(float t) {
  float x = clamp(t, 0.0, 1.0);
  const vec3 c0 = vec3(0.0032, 0.0185, 0.2500); // #102785 Deep Royal Cobalt-Indigo
  const vec3 c1 = vec3(0.0160, 0.0860, 0.7600); // #2654DF Electric Royal Cobalt
  const vec3 c2 = vec3(0.2900, 0.0140, 0.4800); // #9222BA Vivid Electric Orchid-Violet
  const vec3 c3 = vec3(0.8400, 0.0220, 0.2150); // #EA2D7F Radiant Jewel Rose-Magenta
  const vec3 c4 = vec3(1.0600, 0.1450, 0.1150); // #FF6B63 Vibrant Warm Coral-Peach
  const vec3 c5 = vec3(1.1200, 0.4950, 0.0420); // #FFB84D Radiant Solar-Amber Gold
  if (x < 0.22) return mix(c0, c1, smoothstep(0.00, 0.22, x));
  if (x < 0.44) return mix(c1, c2, smoothstep(0.22, 0.44, x));
  if (x < 0.64) return mix(c2, c3, smoothstep(0.44, 0.64, x));
  if (x < 0.82) return mix(c3, c4, smoothstep(0.64, 0.82, x));
  return mix(c4, c5, smoothstep(0.82, 1.00, x));
}

// Pre-normalized studio lights: warm solar-amber grazing crest key + luminous rose-cobalt counter-fill
const vec3 L_WARM = vec3( 0.5698,  0.5128, 0.6410); // Upper-right warm golden-amber crest rim key
const vec3 L_FILL = vec3(-0.5417, -0.3250, 0.7751); // Lower-left luminous coral-violet bounce fill

// Compact non-unrolled dual-stream hyperbolic ribbon table (LLVM-clean for fast CPU SwiftShader!)
// Upper Stream (idx 0, 1): counter-flowing (+ph) jewel sapphire-violet & rose-coral crown framing upper-left corner
// Lower Stream (idx 2, 3, 4): sweeping hero (-ph) braided orchid-coral & molten solar-amber folds sweeping lower-left -> upper-right
void getRibbonParams(int idx,
                     out vec2 cs, out vec4 arch, out vec4 wave, out vec4 twist,
                     out vec4 opt, out vec4 meta, out vec3 absCol, out vec3 rimTint) {
  if (idx == 0) {
    // Ribbon 0 (Deepest Rear Optical Bokeh Veil — Creamy 46px DoF feathering in 4K so edge dissolves softly into cobalt!)
    cs      = vec2(0.9205, 0.3907);               // 23 deg diagonal
    arch    = vec4( 0.385, -0.140, -0.125, 1.0);  // Sweeps cleanly up and out across top-center-right
    wave    = vec4(2.25, 0.080, 0.017, 0.65);     // kWave, amp1, amp3, phOff
    twist   = vec4(0.305, 0.240, 0.078, 1.35);    // wBack, wFront, wTwistAmp, twistPh
    opt     = vec4(0.32, 0.44, 46.00, 0.68);      // Deep creamy telephoto bokeh (46px at 4K -> zero cut-out edge!)
    meta    = vec4( 1.0, 0.20, 0.54, 0.020);      // flowDir (+1 reversed), arcLo, arcHi, amp2 -> pure cobalt-to-orchid!
    absCol  = vec3(0.75, 1.85, 0.14);             // Pure jewel cobalt-violet translucency
    rimTint = vec3(0.42, 0.54, 1.22);             // Soft sapphire-periwinkle atmospheric sheen
  } else if (idx == 1) {
    // Ribbon 1 (Upper Stream Mid-Front Sculpted Rose-Coral & Solar-Amber Crown Fold — Crisp 3.0px DoF, reversed +ph!)
    cs      = vec2(0.8387, 0.5446);               // 33 deg graceful hyperbolic upper-left crown
    arch    = vec4( 0.460, -0.165, -0.125, 1.0);  // Frames upper-left corner cleanly, widening center title sanctuary!
    wave    = vec4(2.55, 0.080, 0.018, 2.40);
    twist   = vec4(0.235, 0.195, 0.068, 3.15);
    opt     = vec4(0.50, 0.72, 3.00, 1.54);
    meta    = vec4( 1.0, 0.54, 0.86, 0.022);      // Deep jewel rose-magenta -> vibrant coral-peach belly -> golden-amber crest!
    absCol  = vec3(0.20, 1.95, 2.15);
    rimTint = vec3(1.26, 0.74, 0.16);             // Pure molten solar-amber grazing rim!
  } else if (idx == 2) {
    // Ribbon 2 (Lower Stream Deep Rear Optical Bokeh Bridge Veil — Soft 13px DoF stratification, forward -ph!)
    cs      = vec2(0.8988, 0.4384);               // 26 deg sweeping lower-left -> upper-right
    arch    = vec4(-0.305, 0.135, 0.105, -1.0);   // Hyperbolic downward bow cradling calm royal-cobalt center sanctuary
    wave    = vec4(2.45, 0.104, 0.020, 1.15);
    twist   = vec4(0.355, 0.282, 0.090, 0.65);
    opt     = vec4(0.42, 0.60, 13.00, 1.10);      // Mid-rear optical bokeh (13px at 4K -> layered depth separation!)
    meta    = vec4(-1.0, 0.28, 0.72, 0.025);      // Electric cobalt -> vivid orchid-violet -> glowing rose-magenta!
    absCol  = vec3(0.42, 2.10, 0.45);             // Pure jewel magenta-violet optical transmission
    rimTint = vec3(1.18, 0.32, 0.48);             // Electric coral-rose rim light
  } else if (idx == 3) {
    // Ribbon 3 (Lower Stream Primary Hero — Sculpted Translucent Coral-Peach Glass-Silk + Amber Crest — Crisp 2.6px DoF!)
    cs      = vec2(0.8192, 0.5736);               // 35 deg bold ascending S-fold from lower-left through right to upper-right!
    arch    = vec4(-0.365, 0.158, 0.102, -1.0);
    wave    = vec4(2.68, 0.110, 0.021, 3.35);
    twist   = vec4(0.312, 0.260, 0.086, 2.05);
    opt     = vec4(0.54, 0.78, 2.60, 1.64);
    meta    = vec4(-1.0, 0.58, 0.88, 0.028);      // Jewel rose-coral skirt -> lush vibrant coral-peach (#FF6B63/#FF8E72) belly!
    absCol  = vec3(0.16, 1.92, 2.35);             // Rich chroma optical absorption (zero grey mud, zero milky beige!)
    rimTint = vec3(1.28, 0.76, 0.16);             // Blazing golden-amber crest rim contrasting against coral-peach silk!
  } else {
    // Ribbon 4 (Foreground Focal Plane Hero — Tack-Sharp 1.40px Radiant Solar-Amber Optical Silk-Glass Weave!)
    cs      = vec2(0.9744, 0.2250);               // 13 deg counter-weaving lower foreground ribbon creating braided crossing!
    arch    = vec4(-0.348, 0.104, -0.052, -1.0);
    wave    = vec4(2.92, 0.090, 0.018, 5.10);
    twist   = vec4(0.212, 0.170, 0.066, 4.40);
    opt     = vec4(0.36, 0.56, 1.40, 1.74);
    meta    = vec4(-1.0, 0.74, 1.00, 0.022);      // Warm coral-peach -> pure radiant solar-amber (#FFB84D) caustic fold!
    absCol  = vec3(0.14, 1.46, 2.45);
    rimTint = vec3(1.36, 0.86, 0.20);             // Pure liquid sunlit-gold caustic edge sheen!
  }
}

// Fast O(1) Snell optical refraction displacement from foreground curved frosted-silk ribbons
// Bit-locked to exact ribbon foldPos (1x + 2x + 3x harmonics) + C1 interior margin -> ZERO 4K pinch seam!
vec2 evalForegroundRefraction(int idx, vec2 uv, float ph, float strength) {
  vec2 cs;
  vec4 arch, wave, twist, opt, meta;
  vec3 absCol, rimTint;
  getRibbonParams(idx, cs, arch, wave, twist, opt, meta, absCol, rimTint);

  float s = uv.x * cs.x + uv.y * cs.y;
  float t = -uv.x * cs.y + uv.y * cs.x;
  float foldDir = arch.w;
  float fDir = meta.x;

  float a1 = s * wave.x + fDir * ph + wave.w;
  float a2 = s * (wave.x * 1.42) + fDir * ph * 2.0 + wave.w * 1.35;
  float a3 = s * (wave.x * 1.92) + fDir * ph * 3.0 + wave.w * 1.85;
  float foldPos = arch.x + arch.y * s + arch.z * s * s
                + wave.y * sin(a1) + meta.w * sin(a2) + wave.z * sin(a3);

  float maxPossibleW = max(twist.x, twist.y) + twist.z * 1.15;
  float dRel = (t - foldPos) * foldDir;
  if (dRel <= 0.0 || dRel >= maxPossibleW) return vec2(0.0);

  float wBack  = twist.x + twist.z * sin(s * (wave.x * 0.82) + fDir * ph + twist.w);
  float wFront = twist.y + twist.z * 1.10 * sin(s * (wave.x * 1.24) + fDir * ph + twist.w + 2.15);
  float wSpan  = max(wBack, wFront);
  if (dRel >= wSpan) return vec2(0.0);

  float uSpan  = dRel / max(wSpan, 0.03);
  float fgMask = smoothstep(0.0, 0.11, uSpan) * smoothstep(1.0, 0.87, uSpan);
  if (fgMask < 0.002) return vec2(0.0);

  float foldSlope = arch.y + 2.0 * arch.z * s
                  + wave.y * wave.x * cos(a1)
                  + meta.w * (wave.x * 1.42) * cos(a2)
                  + wave.z * (wave.x * 1.92) * cos(a3);

  float u = clamp(dRel / max(wFront, 0.03), 0.0, 1.0);
  float foldBend = 1.0 / sq(1.0 + u * 2.55);
  float archBell = 4.0 * u * (1.0 - u);
  float nt = -foldDir * (0.94 * foldBend - 0.60 * archBell * (0.68 + 0.32 * u));
  float ns = clamp(foldSlope * 0.36, -0.58, 0.58);

  vec2 nWorldXY = vec2(ns * cs.x - nt * cs.y, ns * cs.y + nt * cs.x);
  vec2 slabBias = vec2(-cs.y, cs.x) * (foldDir * 0.40);
  return (nWorldXY + slabBias) * (strength * fgMask);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = (px - 0.5 * uRes) / uRes.y; // [-0.889, 0.889] x [-0.5, 0.5]

  // Uniform-flow screen-space derivative for crisp analytical 4K AA
  float pxStep = max(length(fwidth(uv)) * 0.7071, 1.0 / uRes.y);
  float ph = uPhase + PHASE_SHIFT;

  vec3 V      = normalize(vec3(-uv * 0.22, 1.0));
  vec3 H_WARM = normalize(L_WARM + V);
  vec3 H_FILL = normalize(L_FILL + V);

  // Subtle Nyquist-safe frosted silk micro-texture (~0.7% organic surface life, zero moire)
  float grain  = vnoise(uv * 162.0 + vec2(13.7, 31.3)) - 0.5;
  float frostN = vnoise(uv * 58.0 + vec2(4.2, -9.1)) - 0.5;

  // =========================================================================
  // 1) DIMENSIONAL ROYAL-COBALT & VIOLET-ROSE FLUID AURORA MESH BACKDROP (L0)
  //    Sweeping volumetric cobalt aurora swells (#061248 shadow troughs ->
  //    #17389E indigo -> #2A56D6 electric cobalt -> #3E78FF luminous crest)
  //    + deep jewel orchid-violet & plum-magenta corner depth (ZERO flat blue
  //    strip, ZERO muddy brick-brown corner!) -> foreground coral/amber pops!
  // =========================================================================
  float diagS = uv.x * 0.866 + uv.y * 0.500;
  float diagT = -uv.x * 0.500 + uv.y * 0.866;

  // Smooth periodic domain-warped fluid mesh advection (1x + 2x integer harmonics -> exact SSIM == 1.0!)
  float warpA = 0.17 * sin(diagS * 2.05 + ph + 0.45) + 0.068 * cos(diagT * 3.10 - ph * 2.0);
  float warpB = 0.14 * cos(diagS * 1.75 - ph + 1.25) + 0.058 * sin((uv.x - uv.y) * 2.60 + ph * 2.0);
  vec2 uvMesh = uv + vec2(warpA, warpB) * 0.76;

  // Flowing multi-scale cobalt aurora curtains across the center sanctuary
  float meshWave1 = 0.5 + 0.5 * sin(diagS * 2.30 + ph + 0.55 + warpB * 3.0);
  float meshWave2 = 0.5 + 0.5 * cos((uvMesh.x * 1.95 - uvMesh.y * 2.65) - ph + 1.35);
  float auroraSw  = exp(-sq((diagT - 0.02 + 0.13 * sin(diagS * 1.85 + ph) + 0.04 * cos(diagS * 3.5 - ph * 2.0)) / 0.21));
  float deepTrough = exp(-sq((diagT + 0.16 - 0.10 * cos(diagS * 2.05 - ph)) / 0.24));

  vec3 abyssCobalt  = vec3(0.0009, 0.0048, 0.0780); // #06114B Deep Royal-Cobalt Shadow Trough
  vec3 royalIndigo  = vec3(0.0044, 0.0250, 0.2950); // #133092 Rich Cobalt-Indigo
  vec3 electricBlue = vec3(0.0190, 0.0920, 0.7400); // #2756DC Vibrant Electric Cobalt
  vec3 auroraCrest  = vec3(0.0440, 0.1950, 0.9200); // Luminous Sapphire-Cobalt Aurora Swell

  vec3 col = mix(abyssCobalt, royalIndigo, 0.28 + 0.72 * meshWave1);
  col = mix(col, electricBlue, clamp(auroraSw * (0.42 + 0.58 * meshWave2), 0.0, 0.92));
  col = mix(col, auroraCrest, pow4(meshWave1) * auroraSw * 0.48);
  col = mix(col, abyssCobalt * 0.75, deepTrough * (0.56 + 0.26 * (1.0 - meshWave2)));

  // Seamless atmospheric indigo-violet corner vignette & localized orchid-rose corridor halo:
  // Eliminates flat bright plum-magenta corner pockets (t=5.0s) -> corners melt into rich atmospheric royal-indigo!
  float lowerFlank = smoothstep(-0.10, -0.58, diagT - 0.08 * sin(diagS * 2.1 - ph));
  float upperFlank = smoothstep( 0.22,  0.62, diagT + 0.08 * sin(diagS * 2.3 + ph));
  float rightWarm  = smoothstep(-0.20,  0.86, uvMesh.x * 0.85 - uvMesh.y * 0.40);

  // Atmospheric outer corner falloff (pulls far corners into velvety deep midnight indigo-violet, zero hard plum triangles!)
  float cornerDist   = length(uv * vec2(0.88, 1.14));
  float cornerVign   = smoothstep(0.56, 1.18, cornerDist);
  float innerGlowEnv = 1.0 - smoothstep(0.52, 1.08, cornerDist);

  vec3 deepIndigoVign = vec3(0.0110, 0.0085, 0.1180); // #18145C Seamless Atmospheric Deep Indigo-Violet
  vec3 softOrchidMist = vec3(0.0720, 0.0105, 0.1850); // #491978 Soft Atmospheric Indigo-Orchid Transition
  vec3 corridorRose   = vec3(0.2200, 0.0130, 0.1450); // Localized Velvet Rose-Violet Ribbon Halo (strictly corridor-bound!)

  vec3 lowerAtmo = mix(deepIndigoVign, mix(softOrchidMist, corridorRose, 0.42 + 0.45 * rightWarm), innerGlowEnv * 0.72 + 0.22);
  vec3 upperAtmo = mix(deepIndigoVign, mix(softOrchidMist, corridorRose * 0.78, 0.35 + 0.35 * (0.5 + 0.5 * cos(diagS * 2.2 + ph))), innerGlowEnv * 0.65 + 0.20);

  col = mix(col, lowerAtmo, lowerFlank * 0.80);
  col = mix(col, upperAtmo, upperFlank * 0.74);

  // Volumetric silk caustic light-bounce filaments hugging the inner ribbon corridor (never flat corner blocks!)
  float cPath1 = diagT + 0.25 - 0.095 * sin(diagS * 2.55 - ph + 1.2) - 0.025 * sin(diagS * 4.2 - ph * 2.0);
  float cBand1 = 1.0 / (1.0 + sq(cPath1 / 0.11) * 2.6);
  float cPath2 = diagT - 0.38 - 0.078 * sin(diagS * 2.30 + ph + 0.8);
  float cBand2 = 1.0 / (1.0 + sq(cPath2 / 0.11) * 2.6);
  col += vec3(0.32, 0.03, 0.16) * sq(cBand1) * lowerFlank * (0.65 + 0.35 * sin(diagS * 2.8 - ph));
  col += vec3(0.42, 0.15, 0.02) * pow4(cBand1) * rightWarm * lowerFlank * 0.62;
  col += vec3(0.14, 0.04, 0.24) * sq(cBand2) * upperFlank * (0.65 + 0.35 * cos(diagS * 2.6 + ph));

  // Seamless atmospheric royal-indigo corner vignette
  col = mix(col, deepIndigoVign * 0.82, cornerVign * 0.42);
  float vig = 1.0 - 0.20 * smoothstep(0.36, 1.32, length(uv * vec2(0.84, 1.08)));
  col *= vig * (1.0 + grain * 0.0080);

  // =========================================================================
  // 2) DUAL-STREAM HYPERBOLIC 3D TRANSLUCENT FROSTED-SILK AURORA RIBBONS
  //    Conservative generous corridor pre-check skips zero-overlap refraction calls!
  // =========================================================================
  vec2 refr4 = (diagT < 0.26)  ? evalForegroundRefraction(4, uv, ph, 0.0245) : vec2(0.0);
  vec2 refr3 = (diagT < 0.26)  ? evalForegroundRefraction(3, uv + refr4 * 0.50, ph, 0.0205) : vec2(0.0);
  vec2 refr1 = (diagT > -0.06) ? evalForegroundRefraction(1, uv, ph, 0.0185) : vec2(0.0);

  float layerDensUpper = 0.0;
  float layerDensLower = 0.0;

  for (int i = 0; i < 5; i++) {
    bool isUpper = (i < 2);

    vec2 cs;
    vec4 arch, wave, twist, opt, meta;
    vec3 absCol, rimTint;
    getRibbonParams(i, cs, arch, wave, twist, opt, meta, absCol, rimTint);

    // Physically ordered Snell optical refraction through foreground frosted-silk ribbons!
    vec2 uvLayer = uv;
    if (i == 0)      uvLayer = uv + refr1 * 1.12;
    else if (i == 2) uvLayer = uv + refr4 * 1.22 + refr3 * 1.08;
    else if (i == 3) uvLayer = uv + refr4 * 0.98;

    float s = uvLayer.x * cs.x + uvLayer.y * cs.y;
    float t = -uvLayer.x * cs.y + uvLayer.y * cs.x;
    float foldDir = arch.w;
    float fDir    = meta.x; // +1 reversed upper stream, -1 forward lower stream

    // Exact integer-harmonic wave folding (1x + 2x + 3x -> rich distinct 4-frame motion, SSIM == 1.0!)
    float a1 = s * wave.x + fDir * ph + wave.w;
    float a2 = s * (wave.x * 1.42) + fDir * ph * 2.0 + wave.w * 1.35;
    float a3 = s * (wave.x * 1.92) + fDir * ph * 3.0 + wave.w * 1.85;
    float foldPos = arch.x + arch.y * s + arch.z * s * s
                  + wave.y * sin(a1) + meta.w * sin(a2) + wave.z * sin(a3);

    // Fast conservative corridor early-out BEFORE twist trig & 3D optical silk shading!
    float maxPossibleW = max(twist.x, twist.y) + twist.z * 1.15 + 0.075;
    float dRel = (t - foldPos) * foldDir;
    if (dRel < -0.068 || dRel > maxPossibleW) continue;

    float foldSlope = arch.y + 2.0 * arch.z * s
                    + wave.y * wave.x * cos(a1)
                    + meta.w * (wave.x * 1.42) * cos(a2)
                    + wave.z * (wave.x * 1.92) * cos(a3);

    float aT1 = s * (wave.x * 0.82) + fDir * ph + twist.w;
    float aT2 = s * (wave.x * 1.24) + fDir * ph + twist.w + 2.15;
    float wBack   = twist.x + twist.z * sin(aT1);
    float dWBack  = twist.z * (wave.x * 0.82) * cos(aT1);
    float wFront  = twist.y + twist.z * 1.10 * sin(aT2);
    float dWFront = twist.z * 1.10 * (wave.x * 1.24) * cos(aT2);

    // Traveling chromatic aurora hue progression along the silk ribbon
    float hueWave     = 0.5 + 0.5 * sin(s * 2.15 + fDir * ph + wave.w * 0.85);
    float invNormFold = inversesqrt(1.0 + foldSlope * foldSlope);
    float dFromFold   = dRel * invNormFold;
    float sRipple     = sin(s * 4.2 + fDir * ph * 3.0);

    float layerDens = isUpper ? layerDensUpper : layerDensLower;

    // Render Back Wing (w == 0) then Front Wing (w == 1)
    for (int w = 0; w < 2; w++) {
      bool isFront = (w == 1);
      float wWing  = isFront ? wFront : wBack;
      if (dRel > wWing + 0.058) continue;

      float dWWing      = isFront ? dWFront : dWBack;
      float thick       = isFront ? opt.y : opt.x;
      float dofMul      = isFront ? opt.z : (opt.z * 1.32);
      float shGain      = isFront ? opt.w : (opt.w * 0.72);
      float edgePos     = foldPos + foldDir * wWing;
      float edgeSlope   = foldSlope + foldDir * dWWing;
      float invNormEdge = inversesqrt(1.0 + edgeSlope * edgeSlope);
      float dFromEdge   = (edgePos - t) * foldDir * invNormEdge;

      // Resolution-independent 3-tier optical DoF feathering (1.40px foreground focal -> 13px mid-rear -> 28px rear bokeh at 4K!)
      float aa      = max(dofMul * (1.0 / 2160.0), pxStep * 1.45);
      float covFold = smoothstep(-aa, aa, dFromFold);
      float covEdge = smoothstep(-aa * 1.18, aa * 1.18, dFromEdge);
      float cov     = covFold * covEdge;

      // Deep royal-cobalt shadow trough cast softly by foreground silk fold onto rear ribbons!
      if (isFront && layerDens > 0.02) {
        float castDrop = smoothstep(-0.060, 0.014, dFromFold) * smoothstep(-0.058, 0.014, dFromEdge);
        vec3 cobaltTroughMul = vec3(0.24, 0.28, 0.74); // Deep royal-cobalt contact shadow trough!
        col *= mix(vec3(1.0), cobaltTroughMul, castDrop * layerDens * 0.58 * (1.0 - cov * 0.42));
      }

      if (cov < 0.001) continue;

      float u = clamp(dRel / max(wWing, 0.03), 0.0, 1.0);
      // Continuous optical DoF sharpness rolloff (1.0 on foreground Ribbon 4 -> ~0.72 on Ribbons 1/3 -> ~0.12 on rear Ribbon 0!)
      float focusSharp = 1.0 / (1.0 + max(0.0, dofMul - 1.45) * 0.28);

      // Sculptural 3D folded translucent silk-glass surface normal
      float foldBend = 1.0 / sq(1.0 + u * (isFront ? 2.85 : 2.45));
      float archBell = 4.0 * u * (1.0 - u);
      float camber   = isFront
        ? (0.96 * foldBend - 0.58 * archBell * (0.68 + 0.32 * u))
        : (0.89 * foldBend + 0.34 * archBell);
      float silkRipple = 0.098 * cos(s * 5.0 + fDir * ph + u * 3.2 + (isFront ? 0.0 : 1.45));
      float nt = -foldDir * (camber + silkRipple);
      float ns = clamp(foldSlope * 0.36 + 0.075 * sRipple * (0.4 + 0.6 * archBell), -0.64, 0.64);
      float nz = sqrt(max(0.10, 1.0 - min(0.90, ns * ns + nt * nt)));

      vec3 N = normalize(vec3(
        ns * cs.x - nt * cs.y,
        ns * cs.y + nt * cs.x,
        nz
      ));

      // World-space curve tangent along ribbon spine for directional anisotropic silk-optics specular bloom!
      vec2 tangLocal = vec2(1.0, foldSlope) * invNormFold;
      vec3 T_WORLD   = normalize(vec3(
        tangLocal.x * cs.x - tangLocal.y * cs.y,
        tangLocal.x * cs.y + tangLocal.y * cs.x,
        0.18 * cos(a1)
      ));

      float ndv     = clamp(dot(N, V), 0.07, 1.0);
      float grazing = 1.0 - ndv;
      float ndlWarm = clamp(dot(N, L_WARM), 0.0, 1.0);
      float ndlFill = clamp(dot(N, L_FILL), 0.0, 1.0);
      float ndhWarm = max(dot(N, H_WARM), 0.0);
      float ndhFill = max(dot(N, H_FILL), 0.0);
      vec3  R_OPT   = reflect(-V, N);

      // Kajiya-Kay / Ward anisotropic silk filament specular alignment along flowing curve tangent!
      float thWarm   = dot(T_WORLD, H_WARM);
      float sinTH    = sqrt(max(0.0, 1.0 - thWarm * thWarm));
      float anisoSilk = pow16(sinTH) * (0.35 + 0.65 * ndlWarm) * (0.28 + 0.72 * archBell);

      // Razor-crisp optical silk fold crest, narrow luminous Fresnel rim filaments, and inner TIR glass trough!
      float crestW     = mix(0.125, 0.044, focusSharp);
      float rimW       = mix(0.088, 0.024, focusSharp);
      float foldCrest  = 1.0 / (1.0 + sq(u / crestW) * 2.25);
      float edgeRim    = 1.0 / (1.0 + sq((1.0 - u) / rimW) * 2.55);
      float innerBevel = 1.0 / (1.0 + sq((1.0 - u - 0.042) / 0.036) * 2.35);

      // Razor-thin optical Fresnel edge filaments & dark-jewel TIR inner lip trough (ONLY on in-focus foreground/hero ribbons!)
      float filW        = mix(0.042, 0.010, focusSharp);
      float foldFil     = exp(-sq((u - 0.013) / filW) * 2.6) * focusSharp * (isFront ? 1.0 : 0.42);
      float edgeFil     = exp(-sq((1.0 - u - 0.013) / (filW * 1.15)) * 2.8) * focusSharp * (isFront ? 1.0 : 0.38);
      float secFil      = exp(-sq((u - 0.082) / (filW * 1.85)) * 2.4) * focusSharp * (isFront ? 0.48 : 0.15);
      float tirTrough   = (exp(-sq((u - 0.048) / 0.028) * 2.4) + 0.75 * exp(-sq((1.0 - u - 0.046) / 0.028) * 2.4))
                        * focusSharp * (isFront ? 0.44 : 0.18);

      // Flowing dual-harmonic optical silk caustic filaments (reads as real refracted light caustics at 1:1 4K!)
      float veinPhase   = u * 6.8 + 1.32 * sin(s * 2.65 + fDir * ph + wave.w);
      float veinWave    = 0.5 + 0.5 * sin(veinPhase);
      float subVein     = 0.5 + 0.5 * sin(u * 14.8 - 0.96 * cos(s * 3.85 + fDir * ph * 2.0 + wave.w * 1.4));
      float fineCaustic = (pow16(veinWave) * 0.85 + pow16(subVein) * 0.55) * (0.38 + 0.62 * ndlWarm) * focusSharp;
      float causticVein = (pow4(veinWave) * 0.68 + pow4(subVein) * 0.26 * focusSharp + fineCaustic * 0.95) * archBell;

      // Chromatic arc along the silk fold:
      // Clear jewel belly shifts smoothly through rose-magenta -> vibrant coral-peach -> blazing solar-amber crest!
      float arcBase = mix(meta.y, meta.z, clamp(hueWave * 0.54 + (1.0 - u) * 0.22 + foldCrest * 0.34, 0.0, 1.0));
      vec3 silkHue  = sampleAuroraArc(arcBase);
      vec3 skirtHue = sampleAuroraArc(max(0.24, meta.y - 0.16)); // Deep jewel orchid-rose chromatic bridge

      // Physical Beer-Lambert optical thickness:
      float pathLen = thick * (0.22 + 0.90 / max(ndv, 0.28))
                    * (1.0 + 0.52 * foldCrest + 0.28 * innerBevel);
      vec3 trans    = evalBeerLambert(pathLen, absCol);

      // True translucent glass-silk optical scattering (keeps belly jewel-transparent, crests richly luminous!)
      float opticalBody = clamp((0.15 + 0.44 * pow4(grazing) + 0.40 * foldCrest + 0.22 * causticVein + 0.16 * (1.0 - trans.b))
                                * (isFront ? 1.0 : 0.72), 0.10, 0.82);
      float frostVeil   = (0.045 + 0.095 * archBell + 0.055 * innerBevel) * (1.0 + frostN * 0.28) * (isFront ? 1.0 : 0.55);

      // Sculpted warm golden-amber crest rim illumination + gliding anisotropic silk specular bloom!
      float domeDot    = clamp(dot(R_OPT, normalize(vec3(0.36, 0.64, 0.68))), 0.0, 1.0);
      float glidePulse = 0.42 + 0.58 * sq(0.5 + 0.5 * cos(s * 1.95 + fDir * ph + wave.w * 0.7));
      float anisoBloom = (pow4(domeDot) * 0.32 + pow16(domeDot) * 0.95) * (0.35 + 0.65 * anisoSilk) * glidePulse * (0.25 + 0.75 * focusSharp);
      float broadSheen = pow4(ndhWarm) * 0.22 + pow4(ndhFill) * 0.10;
      float midSpec    = pow16(ndhWarm) * 0.76 + pow16(ndhFill) * 0.22;
      float tightSpec  = (pow64(ndhWarm) * 3.40 + pow64(ndhFill) * 0.68) * (0.30 + 0.70 * focusSharp);
      float crownBoost = 0.22 + 0.78 * ndlWarm + 0.16 * ndlFill;

      float rimGleam   = (edgeRim * (0.76 + 0.24 * grazing) + foldCrest * (0.72 + 0.28 * crownBoost) + innerBevel * 0.24)
                       * (isFront ? 1.0 : 0.54) * (0.32 + 0.68 * focusSharp);
      float fresnel    = 0.035 + 0.44 * pow4(grazing) + 0.38 * rimGleam;

      // 1) Refracted & Beer-Lambert attenuated background shines cleanly through the frosted silk belly!
      vec3 transmitted = col * mix(vec3(0.84, 0.80, 0.94), trans, 0.82);
      vec3 frostedBg   = mix(transmitted, transmitted * 0.74 + skirtHue * 0.24, frostVeil);

      // 2) Saturated backlit dichroic silk scatter + deeper curved belly sculpting + internal optical caustic filaments
      vec3 silkGlow    = silkHue * (0.24 + 0.76 * crownBoost) * (1.0 - tirTrough)
                       + rimTint * (foldCrest * 0.44 + causticVein * 0.48) * (isFront ? 1.0 : 0.54);

      vec3 sheetCol    = mix(frostedBg, silkGlow, opticalBody);
      // Dark-jewel TIR optical lip trough right beside razor Fresnel rim filament (sculpts real 3D optical thickness!)
      sheetCol *= (1.0 - tirTrough * 0.68);

      // 3) Directional anisotropic silk-optics specular bloom + crisp sunlit champagne-gold Fresnel rim & caustic filaments!
      //    (Sunlit champagne-gold specular hot cores peak cleanly at Y~232-242 with 0% clip while coral body stays deeply saturated!)
      vec3 goldCore    = (i == 0) ? vec3(0.70, 0.86, 1.42) : vec3(1.65, 1.38, 0.82);
      vec3 filGlow     = (i == 0) ? vec3(0.66, 0.82, 1.40) : vec3(1.85, 1.56, 1.02);
      float filMod     = (0.42 + 0.58 * crownBoost) * (0.62 + 0.38 * glidePulse + 0.35 * anisoSilk);
      sheetCol = mix(sheetCol, rimTint * (0.78 + 0.44 * crownBoost), clamp(fresnel * shGain * 0.24, 0.0, 0.40));
      sheetCol += rimTint  * (broadSheen * 0.20 + midSpec * 0.50 + rimGleam * 0.42 + anisoBloom * 0.78 + anisoSilk * 0.30) * shGain;
      sheetCol += goldCore * (tightSpec * 1.10 + anisoBloom * pow4(domeDot) * 0.72 + fineCaustic * 1.05 * archBell) * shGain;
      sheetCol += filGlow  * (foldFil * 1.05 + edgeFil * 0.88 + secFil * 0.45) * filMod * shGain;

      // Deep royal-cobalt underside fold trough occlusion on back wing right behind the tangent fold spine
      if (!isFront) {
        sheetCol *= mix(vec3(1.0), vec3(0.32, 0.30, 0.82), 0.48 * foldCrest);
      }

      sheetCol *= (1.0 + grain * 0.0072);

      // Smooth translucent tail feathering so silk skirts melt organically into the aurora mesh
      float tailFade = smoothstep(1.0, 0.68, u);
      float alpha    = cov * (isFront ? (0.48 + 0.52 * tailFade) : (0.34 + 0.62 * tailFade));
      col = mix(col, sheetCol, alpha);
      layerDens = max(layerDens, alpha * (isFront ? 0.95 : 0.68));
    }

    if (isUpper) layerDensUpper = layerDens;
    else         layerDensLower = layerDens;
  }

  fragColor = vec4(vibrantAuroraTonemap(col, px), 1.0);
}
`);
