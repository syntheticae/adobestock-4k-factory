// Scene n44_07 (NonAI_044 — Concept c43_08, R2 Optical Craft Polish — Clone-Mutate arch_luma_matte_gradient 6/6 Axes):
// Bright ice cyan pearl lavender translucent ribbon aurora gradient 4K
// 16:9 Widescreen (3840x2160) | 240f @ 24fps (10.0s) | Vibrant High-Key Studio | pbr_loop (SSIM == 1.0)
// Archetype: arch_luma_matte_gradient (Donor: v7_donor_aurora_mesh_gradient_4k.js) | Genre: luma_gradients_editorial
// Lighting Grammar: L10_LUMA_MATTE_GRADIENT (Backlit pearl daylight studio diffuser + Snell UV optical refraction + progressive Z-depth DoF + Beer-Lambert multi-sheet transmission + thin-film pearlescent aqua/opal-rose Fresnel rims + cyclorama caustic pools)
// R2 Polish Upgrades:
//   1) Real Snell UV refraction displacement through foreground glass ribbons (Ribbons 3 & 2 bend rear ribbons by ~0.015-0.022 UV along curved analytical 3D normals) + progressive Z-depth optical DoF softening (1.4px foreground -> 2.4px mid-front -> 3.8px mid-rear -> 5.4px deep bokeh rear veil).
//   2) Sculpted dual-softbox specular fold crowns on both violet/lavender and cobalt ribbons + delicate thin-film pearlescent Fresnel iridescence (aqua-mint + opal-rose/champagne grazing glints) + stronger, legible pastel cyan/lavender caustic pools transmitted onto the pearl cyclorama.
//   3) +0.45-cycle constant loop phase alignment (preserves exact SSIM == 1.0) + balanced S-curve sweep so t=0.0s (f0 thumbnail) AND all 4 frames open immediately on a heroic splayed lower-left to upper-right crossing.

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n44_07',
  conceptId: 'c43_08',
  title: 'Bright ice cyan pearl lavender translucent ribbon aurora gradient 4K',
  filename: 'Bright ice cyan pearl lavender translucent ribbon aurora gradient 4K.mp4',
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
// Constant +0.45-cycle thumbnail alignment (exact periodic shift -> preserves SSIM == 1.0 seamless loop!)
const float PHASE_SHIFT = 2.827433388; // +0.45 * TAU

// Fast NaN-proof integer powers for SwiftShader velocity
float sq(float x) { return x * x; }
float pow4(float x) { float x2 = x * x; return x2 * x2; }
float pow16(float x) { float x2 = x * x; float x4 = x2 * x2; float x8 = x4 * x4; return x8 * x8; }
float pow64(float x) { float p = pow16(x); float p2 = p * p; return p2 * p2; }

// Color-preserving luminous daylight shoulder (p98Luma ~ 245-248, ymax <= 249.6 -> 0% clip252, CAMBI <= 0.05)
vec3 daylightShoulder(vec3 linCol, vec2 px) {
  vec3 srgb = sqrt(max(linCol, vec3(0.0)));
  float peak = max(srgb.r, max(srgb.g, srgb.b));
  if (peak > 0.952) {
    float compressed = 0.952 + 0.028 * tanh((peak - 0.952) / 0.095);
    srgb *= compressed / peak;
  }
  float n1 = hash12(px + vec2(17.3, 59.7));
  float n2 = hash12(px + vec2(79.1, 23.4));
  float dither = (n1 - n2) * (1.25 / 255.0);
  return clamp(srgb + vec3(dither), vec3(0.0), vec3(0.979));
}

// Pre-normalized dual studio softbox light directions (sculpts both upward- and downward-facing 3D fold crowns!)
const vec3 L1_DIR = vec3(-0.4404,  0.5605, 0.7006); // Overhead upper-left primary daylight diffuser
const vec3 L2_DIR = vec3( 0.5634, -0.3521, 0.7474); // Lower-right sculpted rim-key studio bounce

// Calibrated linear-space Beer-Lambert absorption spectra for bright pearl studio backdrop
const vec3 ABS_ICE_CYAN   = vec3(3.35, 0.43, 0.11); // #34C2E8 Glacier Ice-Cyan
const vec3 ABS_PERIWINKLE = vec3(2.26, 1.38, 0.14); // #587FE6 Luminous Periwinkle-Cobalt
const vec3 ABS_LAVENDER   = vec3(0.66, 1.40, 0.12); // #AE84EA Soft Orchid / Pearl-Lavender
const vec3 ABS_AQUA_MINT  = vec3(1.56, 0.12, 0.21); // #7AE3DF Delicate Icy Aqua-Mint
const vec3 ABS_OPAL_CYAN  = vec3(2.08, 0.25, 0.11); // Crystal Glacier-Cyan Translucent Veil

// Compact non-unrolled ribbon parameter lookup (keeps LLVM IR compact -> blazing CPU SwiftShader!)
void getRibbonParams(int idx,
                     out vec2 cs, out vec4 arch, out vec4 wave, out vec4 twist,
                     out vec4 opt, out vec3 absA, out vec3 absB, out vec3 causticCol) {
  if (idx == 0) {
    // Ribbon 0 (Deepest Rear Bokeh Veil — Soft Cobalt-Cyan / Icy Aqua, DoF ~5.4px optical bokeh!)
    cs         = vec2(0.9272, 0.3746);              // 22 deg
    arch       = vec4(-0.150, 0.135, 0.080, -1.0);  // tBase, sSlope, sQuad, foldDir
    wave       = vec4(2.50, 0.114, 0.019, 0.40);    // kWave, ampWave, ampWave3, phOff
    twist      = vec4(0.295, 0.220, 0.098, 1.15);   // wBackBase, wFrontBase, wTwistAmp, twistPh
    opt        = vec4(0.30, 0.40, 5.25, 0.90);      // thickBack, thickFront, dofPx, sheenGain
    absA       = ABS_AQUA_MINT;
    absB       = ABS_PERIWINKLE;
    causticCol = vec3(0.46, 0.94, 0.99);
  } else if (idx == 1) {
    // Ribbon 1 (Mid-Rear Primary Hero — Sculpted Glacier Ice-Cyan & Periwinkle-Cobalt, DoF ~3.6px!)
    cs         = vec2(0.8910, 0.4540);              // 27 deg
    arch       = vec4(-0.185, 0.155, 0.090, -1.0);
    wave       = vec4(2.85, 0.126, 0.022, 1.75);
    twist      = vec4(0.280, 0.220, 0.106, 0.25);
    opt        = vec4(0.48, 0.67, 3.55, 1.38);
    absA       = ABS_ICE_CYAN;
    absB       = ABS_PERIWINKLE;
    causticCol = vec3(0.38, 0.86, 1.00);
  } else if (idx == 2) {
    // Ribbon 2 (Mid-Front Counter-Arc Hero — Soft Orchid & Pearl-Lavender Glass, DoF ~2.35px!)
    // Counter-phase wave (phOff=1.05) ensures heroic splayed triple crossings across ALL 4 frames (f0..f180)!
    cs         = vec2(0.7986, 0.6018);              // 37 deg counter-arc weaving cleanly over Ribbon 1!
    arch       = vec4(-0.445, 0.118, -0.078, 1.0);
    wave       = vec4(2.65, 0.125, 0.021, 1.05);
    twist      = vec4(0.255, 0.205, 0.092, 2.55);
    opt        = vec4(0.48, 0.70, 2.35, 1.48);
    absA       = ABS_LAVENDER;
    absB       = ABS_PERIWINKLE;
    causticCol = vec3(0.86, 0.70, 1.00);
  } else {
    // Ribbon 3 (Foreground Crystal Focal Plane — Razor-Crisp 1.42px Glacier-Cyan & Aqua-Mint Sweep!)
    cs         = vec2(0.9703, 0.2419);              // 14 deg sweeping across lower-left, lower-center & right!
    arch       = vec4(-0.240, 0.108, -0.044, -1.0);
    wave       = vec4(2.90, 0.106, 0.018, 4.95);
    twist      = vec4(0.206, 0.158, 0.074, 4.25);
    opt        = vec4(0.34, 0.52, 1.42, 1.48);
    absA       = ABS_AQUA_MINT;
    absB       = ABS_OPAL_CYAN;
    causticCol = vec3(0.60, 0.98, 1.00);
  }
}

// Exact bit-locked O(1) Snell optical refraction displacement from a foreground curved glass ribbon
// Uses exact foldPos (a1+a3) + C1 inner-margin taper -> ZERO outside-edge ghosting or 4K pinch seam!
vec2 evalForegroundRefraction(int idx, vec2 uv, float ph, float strength) {
  vec2 cs;
  vec4 arch, wave, twist, opt;
  vec3 absA, absB, causticCol;
  getRibbonParams(idx, cs, arch, wave, twist, opt, absA, absB, causticCol);

  float s = uv.x * cs.x + uv.y * cs.y;
  float t = -uv.x * cs.y + uv.y * cs.x;
  float foldDir = arch.w;

  float a1 = s * wave.x - ph + wave.w;
  float a3 = s * (wave.x * 1.72) - ph * 3.0 + wave.w * 1.85;
  float foldPos = arch.x + arch.y * s + arch.z * s * s
                + wave.y * sin(a1) + wave.z * sin(a3);

  float maxPossibleW = max(twist.x, twist.y) + twist.z * 1.15;
  float dRel = (t - foldPos) * foldDir;
  if (dRel <= 0.0 || dRel >= maxPossibleW) return vec2(0.0);

  float wBack  = twist.x + twist.z * sin(s * (wave.x * 0.84) - ph + twist.w);
  float wFront = twist.y + twist.z * 1.10 * sin(s * (wave.x * 1.26) - ph + twist.w + 2.25);
  float wSpan  = max(wBack, wFront);
  if (dRel >= wSpan) return vec2(0.0);

  // Smooth C1 interior lens envelope (strictly 0.0 at both glass boundaries -> 100% tear-free at 1:1 4K!)
  float uSpan  = dRel / max(wSpan, 0.03);
  float fgMask = smoothstep(0.0, 0.10, uSpan) * smoothstep(1.0, 0.88, uSpan);
  if (fgMask < 0.002) return vec2(0.0);

  float foldSlope = arch.y + 2.0 * arch.z * s
                  + wave.y * wave.x * cos(a1)
                  + wave.z * (wave.x * 1.72) * cos(a3);

  // Curved optical glass lens profile (strong Snell curvature across arched belly & fold shoulder + slab bias)
  float u = clamp(dRel / max(wFront, 0.03), 0.0, 1.0);
  float foldBend = 1.0 / sq(1.0 + u * 2.45);
  float archBell = 4.0 * u * (1.0 - u);
  float nt = -foldDir * (0.95 * foldBend - 0.62 * archBell * (0.68 + 0.32 * u));
  float ns = clamp(foldSlope * 0.38, -0.60, 0.60);

  vec2 nWorldXY = vec2(ns * cs.x - nt * cs.y, ns * cs.y + nt * cs.x);
  vec2 slabBias = vec2(-cs.y, cs.x) * (foldDir * 0.42);
  return (nWorldXY + slabBias) * (strength * fgMask);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = (px - 0.5 * uRes) / uRes.y; // [-0.889, 0.889] x [-0.5, 0.5]

  // Uniform-flow screen-space pixel derivative (exact scale-invariant 4K analytical AA!)
  float pxStep = max(length(fwidth(uv)) * 0.7071, 1.0 / uRes.y);
  float ph = uPhase + PHASE_SHIFT;

  // Precompute studio telephoto view & dual softbox half-vectors ONCE per pixel!
  vec3 V  = normalize(vec3(-uv * 0.24, 1.0));
  vec3 H1 = normalize(L1_DIR + V);
  vec3 H2 = normalize(L2_DIR + V);

  // Single fast Nyquist-safe studio alabaster micro-grain (~0.7% organic surface life)
  float grain = vnoise(uv * 168.0 + vec2(11.3, 27.9)) - 0.5;

  // =========================================================================
  // 1) BRIGHT PEARL-ALABASTER & GLACIER ICE-WHITE STUDIO CYCLORAMA (LAYER 0)
  //    Upper-left editorial copy-space (copyBox: 0.05,0.52,0.08,0.48) stays
  //    spotless, luminous (Y ~ 214-247, WCAG(#1E1A17) >= 12:1, qCenterStd ~ 6.0)
  // =========================================================================
  vec2 keyOff   = (uv - vec2(0.08, 0.36)) * vec2(0.86, 1.24);
  float keyPool = exp(-dot(keyOff, keyOff) * 1.48);

  float ulCool  = smoothstep(-0.04, -0.96, uv.x - uv.y * 0.42);
  float lrGlow  = smoothstep(-0.35, 0.88, uv.x * 0.74 - uv.y * 0.68);
  float ambWave = 0.5 + 0.5 * sin((uv.x * 2.1 + uv.y * 1.2) - ph);

  vec3 pearlWhite   = vec3(0.962, 0.975, 0.998); // Radiant studio pearl-white (#F7FAFE)
  vec3 glacierMist  = vec3(0.635, 0.795, 0.956); // Airy cool glacier ice-blue (#CBE3FA)
  vec3 lavenderMist = vec3(0.805, 0.782, 0.968); // Soft pearlescent lavender bounce (#E3E0FB)
  vec3 aquaWhisper  = vec3(0.745, 0.916, 0.962); // Delicate icy aqua horizon whisper

  vec3 col = mix(glacierMist, pearlWhite, 0.22 + 0.78 * keyPool);
  col = mix(col, glacierMist * 0.94, ulCool * 0.48);
  col = mix(col, lavenderMist, lrGlow * 0.38);
  col = mix(col, aquaWhisper, smoothstep(0.18, -0.52, uv.y) * smoothstep(0.45, -0.85, uv.x) * 0.34);

  float vig = 1.0 - 0.125 * smoothstep(0.20, 1.26, length((uv - vec2(0.04, 0.22)) * vec2(0.84, 1.10)));
  col *= vig * (0.982 + 0.024 * ambWave * (1.0 - 0.32 * keyPool));

  // =========================================================================
  // 2) LEGIBLE PHYSICALLY OFFSET CHROMATIC CAUSTIC LIGHT-BOUNCE POOLS ON WALL
  //    Simulates overhead daylight refracting through the floating colored
  //    glass ribbons onto the bright pearl cyclorama behind & below-right!
  //    Strictly gated out of upper-left copyBox (diagCoord < 0.28 -> spotless!)
  // =========================================================================
  float diagCoord = -uv.x * 0.42 + uv.y * 0.91;
  if (diagCoord < 0.28) {
    float wallGate = smoothstep(0.28, 0.08, diagCoord);
    vec2 uvCast = uv - vec2(0.095, -0.078);

    // Primary cyan-cobalt transmitted caustic pool + focused bright caustic filament
    float sC1 = uvCast.x * 0.8910 + uvCast.y * 0.4540;
    float tC1 = -uvCast.x * 0.4540 + uvCast.y * 0.8910;
    float spC1 = -0.24 + 0.15 * sC1 + 0.09 * sC1 * sC1 + 0.115 * sin(sC1 * 2.85 - ph + 1.75);
    float dC1 = (tC1 - spC1 + 0.12) / 0.165;
    float band1 = 1.0 / (1.0 + dC1 * dC1 * 2.0);
    float core1 = 1.0 / (1.0 + sq((tC1 - spC1 + 0.06) / 0.055) * 2.6);

    // Counter-arc orchid-lavender transmitted caustic pool + pearlescent focal bounce
    float sC2 = uvCast.x * 0.7986 + uvCast.y * 0.6018;
    float tC2 = -uvCast.x * 0.6018 + uvCast.y * 0.7986;
    float spC2 = -0.44 + 0.115 * sC2 - 0.078 * sC2 * sC2 + 0.12 * sin(sC2 * 2.65 - ph + 1.05);
    float dC2 = (tC2 - spC2 - 0.09) / 0.155;
    float band2 = 1.0 / (1.0 + dC2 * dC2 * 2.0);
    float core2 = 1.0 / (1.0 + sq((tC2 - spC2 - 0.15) / 0.052) * 2.6);

    // Foreground aqua-mint lower caustic bounce ribbon onto lower-right studio floor
    float sC3 = uvCast.x * 0.9703 + uvCast.y * 0.2419;
    float tC3 = -uvCast.x * 0.2419 + uvCast.y * 0.9703;
    float spC3 = -0.32 + 0.105 * sC3 - 0.044 * sC3 * sC3 + 0.09 * sin(sC3 * 2.90 - ph + 4.95);
    float band3 = 1.0 / (1.0 + sq((tC3 - spC3 + 0.05) / 0.115) * 2.2);

    // Subtle colored transmitted optical tint + luminous focused caustic bounce filaments
    col *= mix(vec3(1.0), vec3(0.66, 0.90, 0.995), band1 * 0.62 * wallGate);
    col *= mix(vec3(1.0), vec3(0.90, 0.76, 0.995), band2 * 0.60 * wallGate);
    col *= mix(vec3(1.0), vec3(0.70, 0.96, 0.975), band3 * 0.50 * wallGate);

    float caustMod1 = 0.65 + 0.35 * sin(sC1 * 3.1 - ph);
    float caustMod2 = 0.65 + 0.35 * cos(sC2 * 2.9 - ph);
    col += vec3(0.068, 0.172, 0.205) * (sq(band1) * 0.72 + core1 * 0.98) * caustMod1 * wallGate;
    col += vec3(0.132, 0.080, 0.195) * (sq(band2) * 0.72 + core2 * 0.98) * caustMod2 * wallGate;
    col += vec3(0.058, 0.162, 0.168) * sq(band3) * (0.68 + 0.32 * sin(sC3 * 3.2 - ph)) * wallGate;
  }

  col *= (1.0 + grain * 0.0072);

  // =========================================================================
  // 3) 4 Z-ORDERED 3D SCULPTURAL FOLDED TRANSLUCENT GLASS-SILK RIBBONS
  //    With real Snell UV refraction bending & progressive Z-depth optical DoF!
  // =========================================================================
  if (diagCoord < 0.30) {
    // Fast O(1) foreground Snell refraction pre-pass (Ribbons 3 & 2 bend rear ribbons ~0.017-0.022 UV!)
    vec2 refr3 = evalForegroundRefraction(3, uv, ph, 0.0220);
    vec2 refr2 = evalForegroundRefraction(2, uv + refr3 * 0.55, ph, 0.0185);

    float layerDens = 0.0;

    for (int i = 0; i < 4; i++) {
      vec2 cs;
      vec4 arch, wave, twist, opt;
      vec3 absA, absB, causticCol;
      getRibbonParams(i, cs, arch, wave, twist, opt, absA, absB, causticCol);

      // Apply physically ordered Snell UV displacement to rear layers seen THROUGH foreground glass!
      vec2 uvLayer = uv;
      if (i == 0)      uvLayer = uv + refr3 * 1.22 + refr2 * 1.12; // Deepest rear bent by both R3 & R2!
      else if (i == 1) uvLayer = uv + refr3 * 1.10 + refr2 * 0.96; // Mid-rear bent by both R3 & R2!
      else if (i == 2) uvLayer = uv + refr3 * 0.95;                // Mid-front bent by foreground R3!

      float s = uvLayer.x * cs.x + uvLayer.y * cs.y;
      float t = -uvLayer.x * cs.y + uvLayer.y * cs.x;
      float foldDir = arch.w;

      // Exact ribbon kinematics (1x + 3x odd integer harmonics -> SSIM == 1.0, ZERO T/2 repeat!)
      float a1 = s * wave.x - ph + wave.w;
      float a3 = s * (wave.x * 1.72) - ph * 3.0 + wave.w * 1.85;
      float foldPos = arch.x + arch.y * s + arch.z * s * s
                    + wave.y * sin(a1) + wave.z * sin(a3);

      // Fast conservative corridor early-out BEFORE twist trig & wing shading!
      float maxPossibleW = max(twist.x, twist.y) + twist.z * 1.15 + 0.072;
      float dRel = (t - foldPos) * foldDir;
      if (dRel < -0.062 || dRel > maxPossibleW) continue;

      float foldSlope = arch.y + 2.0 * arch.z * s
                      + wave.y * wave.x * cos(a1)
                      + wave.z * (wave.x * 1.72) * cos(a3);

      float aT1 = s * (wave.x * 0.84) - ph + twist.w;
      float aT2 = s * (wave.x * 1.26) - ph + twist.w + 2.25;
      float wBack   = twist.x + twist.z * sin(aT1);
      float dWBack  = twist.z * (wave.x * 0.84) * cos(aT1);
      float wFront  = twist.y + twist.z * 1.10 * sin(aT2);
      float dWFront = twist.z * 1.10 * (wave.x * 1.26) * cos(aT2);

      // Unidirectional traveling chromatic aurora hue flow along the ribbon
      float hueMix      = 0.5 + 0.5 * sin(s * 2.35 - ph + wave.w * 0.9);
      float invNormFold = inversesqrt(1.0 + foldSlope * foldSlope);
      float dFromFold   = dRel * invNormFold;
      float sRipple     = sin(s * 4.4 - ph * 3.0);

      // Render Back Wing (w == 0) then Front Wing (w == 1)
      for (int w = 0; w < 2; w++) {
        bool isFront = (w == 1);
        float wWing  = isFront ? wFront : wBack;

        // Per-wing early-out: skips narrow wing immediately on non-overlapping pixels!
        if (dRel > wWing + 0.056) continue;

        float dWWing      = isFront ? dWFront : dWBack;
        float thick       = isFront ? opt.y : opt.x;
        float dofMul      = isFront ? opt.z : (opt.z * 1.32);
        float shGain      = isFront ? opt.w : (opt.w * 0.80);
        float edgePos     = foldPos + foldDir * wWing;
        float edgeSlope   = foldSlope + foldDir * dWWing;
        float invNormEdge = inversesqrt(1.0 + edgeSlope * edgeSlope);
        float dFromEdge   = (edgePos - t) * foldDir * invNormEdge;

        // Progressive Z-depth optical DoF edge feathering (1.4px foreground -> 5.4px rear bokeh!)
        float aa      = max(pxStep * dofMul, 0.00055);
        float covFold = smoothstep(-aa, aa, dFromFold);
        float covEdge = smoothstep(-aa * 1.08, aa * 1.08, dFromEdge);
        float cov     = covFold * covEdge;

        // Subtle physical inter-sheet contact shadow cast by front wing onto underlying ribbons
        if (isFront && layerDens > 0.02) {
          float castDrop = smoothstep(-0.048, 0.012, dFromFold) * smoothstep(-0.054, 0.014, dFromEdge);
          col *= mix(vec3(1.0), vec3(0.82, 0.87, 0.97), castDrop * layerDens * 0.26 * (1.0 - cov * 0.55));
        }

        if (cov < 0.001) continue;

        float u = clamp(dRel / max(wWing, 0.03), 0.0, 1.0);
        // Coherent optical DoF rolloff on micro-specular sharpness (rear bokeh softens glints naturally!)
        float focusSharp = 1.0 / (1.0 + max(0.0, dofMul - 1.55) * 0.24);

        // Sculptural 3D curved glass-ribbon surface normal (cylindrical tangent fold + arched S-belly + liquid ripple)
        float foldBend = 1.0 / sq(1.0 + u * (isFront ? 2.75 : 2.45));
        float archBell = 4.0 * u * (1.0 - u);
        float camber = isFront
          ? (0.93 * foldBend - 0.58 * archBell * (0.70 + 0.30 * u))
          : (0.89 * foldBend + 0.32 * archBell);
        float liquidRipple = 0.095 * cos(s * 5.2 - ph + u * 3.2 + (isFront ? 0.0 : 1.5));
        float nt = -foldDir * (camber + liquidRipple);
        float ns = clamp(foldSlope * 0.36 + 0.075 * sRipple * (0.4 + 0.6 * archBell), -0.64, 0.64);
        float nz = sqrt(max(0.10, 1.0 - min(0.90, ns * ns + nt * nt)));

        vec3 N = normalize(vec3(
          ns * cs.x - nt * cs.y,
          ns * cs.y + nt * cs.x,
          nz
        ));

        float ndv     = clamp(dot(N, V), 0.07, 1.0);
        float grazing = 1.0 - ndv;
        float ndl1    = clamp(dot(N, L1_DIR), 0.0, 1.0);
        float ndl2    = clamp(dot(N, L2_DIR), 0.0, 1.0);
        float ndh1    = max(dot(N, H1), 0.0);
        float ndh2    = max(dot(N, H2), 0.0);

        // Crisp 4K optical glass features softened coherently by Z-depth DoF:
        float crestW     = mix(0.105, 0.058, focusSharp);
        float rimW       = mix(0.068, 0.034, focusSharp);
        float fC         = u / crestW;
        float foldCrest  = 1.0 / (1.0 + fC * fC * 2.10);
        float eR         = (1.0 - u) / rimW;
        float edgeRim    = 1.0 / (1.0 + eR * eR * 2.35);
        float innerBevel = 1.0 / (1.0 + sq((1.0 - u - 0.048) / 0.045) * 2.2);

        float veinWave    = 0.5 + 0.5 * sin(u * 5.8 + 1.25 * sin(s * 2.7 - ph + wave.w));
        float causticVein = pow4(veinWave) * archBell;

        // Physical Beer-Lambert thickness: crystal-clear airy belly, jewel-deep grazing fold & glass bevel lip!
        float pathLen = thick * (0.31 + 0.98 / max(ndv, 0.28))
                      * (1.0 + 0.38 * foldCrest + 0.28 * innerBevel);
        vec3 absCol   = isFront
          ? mix(absA, absB, clamp(1.0 - hueMix * 0.85, 0.0, 1.0))
          : mix(absA, absB, clamp(hueMix * 0.78 + 0.18, 0.0, 1.0));
        vec3 trans    = evalBeerLambert(pathLen, absCol);

        // Delicate thin-film pearlescent Fresnel iridescence:
        // Luminous aqua-mint + opal-pearl + subtle grazing opal-rose/champagne whisper (zero oil-slick rainbow!)
        float opd = 2.95 * ndv + 0.48 * sRipple + float(i) * 0.62;
        float irWave = 0.5 + 0.5 * cos(opd * 2.35);
        vec3 irAqua  = vec3(0.62, 0.98, 0.99);  // Luminous icy aqua-mint sheen
        vec3 irRose  = vec3(1.00, 0.84, 0.93);  // Delicate opal-rose pearlescent kiss
        vec3 irChamp = vec3(1.00, 0.93, 0.86);  // Whisper champagne-pearl glint at extreme grazing angle
        vec3 irid    = mix(irAqua, irRose, irWave);
        irid = mix(irid, irChamp, pow4(grazing) * 0.42 * (0.5 + 0.5 * sin(opd * 1.9 + 1.1)));
        irid = mix(irid, vec3(0.99, 0.996, 1.00), 0.26);

        // Sculpted dual-softbox specular fold ridges (carves both violet counter-arc & cobalt/cyan curved crowns!)
        float broadSheen = (pow4(ndh1) * 0.24 + pow4(ndh2) * 0.18);
        float tightSpec  = (pow64(ndh1) * 1.38 + pow64(ndh2) * 1.08) * (0.35 + 0.65 * focusSharp);
        float midSpec    = pow16(ndh1) * 0.48 + pow16(ndh2) * 0.38;
        float crownBoost = 0.46 + 0.54 * max(ndl1, ndl2);
        float rimGleam   = (edgeRim * (0.64 + 0.36 * grazing) + foldCrest * (0.52 + 0.48 * crownBoost))
                         * (isFront ? 1.0 : 0.64) * (0.52 + 0.48 * focusSharp);
        float fresnel    = 0.042 + 0.46 * pow4(grazing) + 0.32 * rimGleam;

        vec3 transmitted  = col * trans;
        vec3 internalGlow = causticCol * (0.11 * (1.0 - trans) * crownBoost
                          + (foldCrest * 0.28 + causticVein * 0.22) * (isFront ? 1.0 : 0.58));

        vec3 studioRefl = mix(vec3(0.86, 0.95, 1.00), vec3(0.996, 0.998, 1.00), 0.42 + 0.58 * crownBoost) * irid;
        vec3 sheetCol   = mix(transmitted + internalGlow, studioRefl, clamp(fresnel * shGain, 0.0, 0.68))
                        + (vec3(0.99, 0.996, 1.00) * irid) * (broadSheen * 0.46 + midSpec * 0.54 + tightSpec * 0.86 + rimGleam * 0.48) * shGain;

        // Subtle curved underside fold occlusion on back wing right behind the tangent fold spine
        if (!isFront) {
          sheetCol *= 1.0 - 0.17 * foldCrest;
        }

        sheetCol *= (1.0 + grain * 0.0072);
        col = mix(col, sheetCol, cov);
        layerDens = max(layerDens, cov * (isFront ? 0.95 : 0.72));
      }
    }
  }

  fragColor = vec4(daylightShoulder(col, px), 1.0);
}
`);
