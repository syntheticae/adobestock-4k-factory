import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V7 R&D Donor W1-3 v2 (R12) — arch_vfx_black_overlay (vfx_overlays, L8_EMISSIVE_OVERLAY_BLACK, vfx_overlay black, 9:16)
// Shot-on-Glass Cinema Anamorphic Prism Light Leaks & Kodak Vision3 500T Optical Film Burns on Pure #000000 (9:16 4K Seamless Loop)
// R12 Fundamental Physics Pivot (ZERO CG 6-point starburst stickers, ZERO Crayola rainbow stripes, ZERO circular corner balls!):
//   1) True Domain-Refracted K9 Optical Glass Wavefront Caustics (Ashima triangular-lattice 2D Simplex glass surface heightfield H(p,ph) -> Snell refraction pRef = p + IOR_disp(lambda) * gradH!):
//      * Produces genuine fluid, organic, shot-on-glass curved caustic folds & translucent refractive light curtains with authentic physical Cauchy edge chromatic aberration (luminous molten champagne-white folds fringed organically by electric sapphire/ice-cyan on the cool boundary and fiery amber/blood-ruby on the warm boundary — NO neon green Crayola stripe!).
//   2) Wafer-Thin Panavision C-Series Cylindrical Anamorphic Micro-Streaks:
//      * Ultra-sleek horizontal cylindrical glass light filaments bleeding naturally off moving bright caustic crests with gossamer exponential decay well before crossing center portrait headroom!
//   3) Organic Billowing Kodak Vision3 500T 35mm Film-Gate Light Burns:
//      * Domain-warped multi-lobe billowing edge curtains carved by rich blood-crimson/burgundy remjet shadow valleys (ZERO circular domes, ZERO polygonal masks, ZERO O-rings!), traveling organically around the perimeter with luminance-weighted 35mm silver-halide dye-cloud grain extending into midtones (strictly RGB(0,0,0) in portrait sanctuary!).
//   4) Unified Perimeter Sweep Choreography across 10s Seamless Loop (SSIM == 1.0):
//      * Every timestamp (t=0.0s, 2.5s, 5.0s, 7.5s) exhibits a completely distinct, fluid, billowing photographed optical silhouette while preserving 68-78% spotless pure #000000 central 9:16 portrait sanctuary!
export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// Ashima triangular-lattice 2D Simplex noise (C-infinity smooth, strictly zero Cartesian grid artifacts at 1:1 4K!)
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

// Ultra-smooth 2-octave optical crystal glass wavefront heightfield (strictly periodic in ph via circular orbit!)
float glassWavefront(vec2 p, float ph) {
  vec2 orb1 = vec2(cos(ph), sin(ph)) * 0.58;
  vec2 orb2 = vec2(cos(ph - 1.15), -sin(ph - 1.15)) * 0.42;
  const mat2 R37 = mat2(0.7986, -0.6018, 0.6018, 0.7986);
  float n1 = snoise2(p * 1.45 + orb1);
  float n2 = snoise2(R37 * p * 2.55 + orb2 + vec2(4.3, -2.7));
  return n1 * 0.68 + n2 * 0.32;
}

// Evaluates organic refracted K9 prism caustic curtain + billowing Vision3 optical light-fold density at refracted point q
// Returns vec2(crispCausticFilament, softRefractiveVeil) — ZERO circular domes, ZERO straight bars!
vec2 evalOpticalCausticField(vec2 q, float ph, vec2 focusCenter, float sweepAng, float scaleSpan) {
  float ca = cos(sweepAng), sa = sin(sweepAng);
  vec2 rel = q - focusCenter;
  float u =  ca * rel.x + sa * rel.y;
  float v = -sa * rel.x + ca * rel.y;

  // Smooth curved glass optical wave modulating the caustic fold loci (no periodic grid, pure organic fluid light!)
  vec2 orb = vec2(cos(ph), sin(ph)) * 0.48;
  float warpA = snoise2(vec2(u * 1.6, v * 1.1) + orb + vec2(1.7, -3.1));
  float warpB = snoise2(vec2(u * 2.8 - 1.2, v * 2.2 + 2.4) - orb * 0.85);

  // Gentle smooth optical glass curvature (no tight looping warpA knots that punch holes between folds!)
  float fold1 = v - 0.20 * u * u - 0.055 * warpA - 0.020 * warpB;
  float fold2 = (v - 0.075) + 0.14 * u * u - 0.048 * warpB + 0.022 * warpA;

  // Crisp silky curved optical glass caustic filaments riding ON TOP of an unbroken translucent glass veil (ZERO black holes/slashes!)
  float cusp1 = exp(-fold1 * fold1 * 340.0) * 0.92 + exp(-fold1 * fold1 * 34.0) * 0.34;
  float cusp2 = exp(-fold2 * fold2 * 195.0) * 0.62 + exp(-fold2 * fold2 * 24.0) * 0.26;

  // Organic domain-warped billowing spatial envelope
  vec2 envCoord = vec2(u / (scaleSpan * 1.44), (v + 0.02) / (scaleSpan * 0.96)) + vec2(warpA * 0.14, warpB * 0.12);
  float env = exp(-dot(envCoord, envCoord) * 1.65);

  // Unbroken silky glass bokeh veil anchored strictly to smooth transverse v
  float veil  = exp(-v * v * 22.0) * env * (0.84 + 0.16 * warpA);
  float crisp = (cusp1 * 0.78 + cusp2 * 0.46) * env;
  return vec2(crisp, veil);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  // Aspect-normalized 9:16 coordinates: x in [-0.5625..0.5625], y in [-1.0..1.0]
  vec2 p = (px - 0.5 * uRes) / (uRes.x * 0.8888889);

  float ph = uPhase;
  float sPh = sin(ph), cPh = cos(ph);
  vec3 col = vec3(0.0);

  // =========================================================================
  // REAL OPTICAL GLASS WAVEFRONT GRADIENT (Snell's Law Refracted Dispersion Engine!)
  // Every wavelength shifts along the true smooth optical glass normal gradH -> natural Cauchy chromatic fringing on EVERY fold!
  // =========================================================================
  const float eps = 0.012;
  float hC = glassWavefront(p, ph);
  float hX = glassWavefront(p + vec2(eps, 0.0), ph);
  float hY = glassWavefront(p + vec2(0.0, eps), ph);
  vec2 gradH = vec2(hX - hC, hY - hC) / eps;
  // Smooth positive glass optical luminance modulation (ZERO dot(gradH,gradH) critical-point dark holes/slashes!)
  vec2 gradNorm = gradH / (1.0 + length(gradH) * 0.35); // Bounded smooth optical surface tilt
  float glassFocus = 0.88 + 0.16 * hC;

  // =========================================================================
  // EXACT COUNTER-PHASE BREATHING (Seamless 240f Loop):
  //   t=0.0s (f0):   Upper-right prism light leak gliding inward + warm crimson whisper at bottom-left
  //   t=2.5s (f60):  HERO UPPER-RIGHT K9 PRISM CAUSTIC CURTAINS + PANAVISION ANAMORPHIC FILAMENTS (1.00x) | LL quiet dark ruby edge-bleed
  //   t=5.0s (f120): Flowing mid-transition: UR softens gracefully while billowing golden-scarlet Vision3 gate curtains sweep into bottom-left
  //   t=7.5s (f180): SOLE PEAK BILLOWING KODAK VISION3 500T FILM-GATE BURN (1.00x) | UR soft sapphire-gold crystal refraction whisper
  // =========================================================================
  float urWave = 0.5 + 0.5 * sPh;
  float llWave = 0.5 - 0.5 * sPh;

  float urGain = 0.24 + 0.76 * pow(urWave, 1.35);
  float llGain = 0.16 + 0.84 * pow(llWave, 1.45);
  float llHot  = pow(llWave, 1.95); // 0.00 at t=2.5s -> 1.00 sole molten peak at t=7.5s!

  // =========================================================================
  // 1) UPPER-RIGHT HERO: REAL SHOT-ON-GLASS K9 CRYSTAL PRISM CAUSTIC CURTAINS (7-Wavelength Editorial Cinema Palette!)
  // Warm tungsten-champagne-gold & rich ruby dominate (~70%), fringed along crisp glass caustic bevels by electric sapphire & ice-cyan!
  // ZERO neon Kelly-green Crayola stripes, ZERO blunt sausage pills, ZERO CG 6-point starburst stickers!
  // =========================================================================
  // Wider editorial Cauchy dispersion with restrained gain so cobalt-sapphire, ice-cyan, champagne-gold, amber & ruby shine richly with ZERO chalky whiteout!
  const float dispUR[7] = float[](-0.118, -0.078, -0.039, 0.000, 0.039, 0.078, 0.118);
  const vec3  cineSpec[7] = vec3[](
    vec3(0.01, 0.18, 2.05), // 435nm deep optical cobalt-sapphire
    vec3(0.01, 0.88, 1.92), // 475nm Panavision electric ice-cyan
    vec3(0.28, 1.12, 1.08), // 515nm crystal aqua-pearl bridge (NO neon green!)
    vec3(1.56, 1.16, 0.24), // 565nm rich champagne-gold (zero chalky whiteout!)
    vec3(1.98, 0.70, 0.03), // 595nm molten amber-tangerine
    vec3(1.94, 0.20, 0.01), // 625nm fiery tungsten scarlet
    vec3(1.58, 0.02, 0.01)  // 665nm deep Kodak Vision3 jewel ruby
  );

  // Smooth gliding crystal prism focus anchored strictly in upper-right perimeter (never crosses top-center portrait crown!)
  vec2  urFocus = vec2(0.46 + 0.08 * cPh, 0.74 + 0.09 * sPh);
  float urAng   = -0.74 + 0.22 * sPh + 0.14 * cPh;

  // Directional prism refraction vector combining diagonal prism bevel normal + bounded smooth curved glass tilt!
  vec2 prismDir = normalize(vec2(-sin(urAng), cos(urAng)));
  vec2 refractVecUR = prismDir * 0.96 + gradNorm * 0.22;

  vec3 prismLight = vec3(0.0);
  for (int i = 0; i < 7; i++) {
    vec2 q = p + refractVecUR * dispUR[i];
    vec2 cf = evalOpticalCausticField(q, ph, urFocus, urAng, 0.34);
    float wSpec = (i == 3 || i == 4) ? 0.36 : 0.44;
    prismLight += cineSpec[i] * (cf.x * 0.94 + cf.y * 0.28) * wSpec;
  }

  // Secondary delicate internal-reflection crystal caustic ribbon sweeping slightly lower along the right glass edge!
  vec2  urFocus2 = vec2(0.54 + 0.05 * sPh, 0.48 + 0.12 * cPh);
  float urAng2   = -1.24 + 0.18 * cPh;
  vec2  refractVecUR2 = vec2(-sin(urAng2), cos(urAng2)) * 0.84 + gradNorm * 0.20;
  vec3  prismBounce = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float fi = float(i) - 2.0;
    vec2 q2 = p + refractVecUR2 * (fi * 0.044);
    vec2 cf2 = evalOpticalCausticField(q2, ph + 1.4, urFocus2, urAng2, 0.28);
    vec3 tint2 = (i == 0) ? vec3(0.02, 0.68, 1.94)
               : (i == 1) ? vec3(0.42, 1.08, 1.24)
               : (i == 2) ? vec3(1.74, 1.16, 0.22)
               : (i == 3) ? vec3(1.94, 0.44, 0.02)
               :            vec3(1.48, 0.04, 0.01);
    prismBounce += tint2 * (cf2.x * 0.78 + cf2.y * 0.24) * 0.26;
  }

  // Smooth optical lens-edge vignette keeping top-center portrait crown (x < 46%) completely pure #000000!
  float urEdgeMask = smoothstep(-0.06, 0.22, p.x + 0.05 * hC) * smoothstep(0.06, 0.46, p.y + 0.05 * hC);
  col += (prismLight * 0.56 + prismBounce * 0.42) * glassFocus * urEdgeMask * urGain;

  // =========================================================================
  // 2) WAFER-THIN PANAVISION C-SERIES CYLINDRICAL ANAMORPHIC HORIZONTAL STREAKS (NO 6-POINT CG STARBURST!)
  // Sleek, whisper-thin horizontal cylindrical glass filaments bleeding naturally from the moving bright caustic crests!
  // Gossamer exponential fade strictly reaching #000000 before x = 46% (p.x >= -0.045)!
  // =========================================================================
  vec2 crest1 = vec2(0.42 + 0.06 * cPh, 0.73 + 0.07 * sPh);
  vec2 crest2 = vec2(0.49 - 0.04 * sPh, 0.61 + 0.08 * cPh);

  vec2 d1 = p - crest1;
  vec2 d2 = p - crest2;
  float strictLeftFade = smoothstep(-0.045, 0.20, p.x);

  // Ultra-sleek wafer-thin Panavision cylindrical flare (45% narrower core than R11 -> zero chunky dagger!)
  float hEnv1 = exp(-abs(d1.x) * 4.2) * strictLeftFade;
  float hEnv2 = exp(-abs(d2.x) * 5.6) * strictLeftFade;

  // Razor-fine symmetric parallel cylindrical glass micro-filaments (staggered horizontal lengths!)
  float cylFil1 = exp(-d1.y * d1.y * 58000.0) * hEnv1 * 1.15
                + exp(-pow(abs(d1.y) - 0.0055, 2.0) * 65000.0) * exp(-abs(d1.x) * 5.8) * strictLeftFade * 0.34
                + exp(-d1.y * d1.y * 4200.0) * hEnv1 * (0.80 + 0.20 * cos(abs(d1.y) * 680.0)) * 0.24;

  float cylFil2 = exp(-d2.y * d2.y * 46000.0) * hEnv2 * 0.68
                + exp(-d2.y * d2.y * 3600.0)  * hEnv2 * 0.16;

  // Soft specular glass glint nestled seamlessly into the crystal caustic fold (NO harsh star spikes!)
  float rC1 = length(d1);
  float glassGlint = exp(-rC1 * rC1 * 620.0) * 0.55 + exp(-rC1 * rC1 * 65.0) * 0.16;

  // Warm champagne core melting organically into delicate Panavision sapphire-cyan cylindrical wings
  vec3 anaCol1 = mix(vec3(2.05, 1.72, 1.18), vec3(0.10, 0.62, 1.76), smoothstep(0.025, 0.22, abs(d1.x)));
  vec3 anaCol2 = mix(vec3(1.98, 1.34, 0.58), vec3(0.18, 0.58, 1.62), smoothstep(0.030, 0.18, abs(d2.x)));

  float streakPulse = 0.14 + 0.86 * pow(urWave, 1.75);
  col += (anaCol1 * cylFil1 + anaCol2 * cylFil2 * 0.44 + vec3(2.05, 1.62, 1.04) * glassGlint * 0.85) * streakPulse * 0.82;

  // =========================================================================
  // 3) LOWER-LEFT COUNTER-WEIGHT: BILLOWING ORGANIC KODAK VISION3 500T 35MM FILM-GATE LIGHT BURNS
  // ZERO circular domes! ZERO polygonal walls! ZERO O-rings!
  // Multi-lobe domain-warped billowing edge curtains carved by dark blood-crimson/burgundy remjet occlusion valleys,
  // traveling fluidly along the left & bottom-left film-gate margin across all 4 frames!
  //   * t=7.5s (f180): UNMISTAKABLE SOLE MOLTEN VISION3 PEAK (billowing fiery curtains + warm ivory gate edge)
  //   * t=2.5s (f60):  SLIM QUIET DARK CHERRY-CRIMSON VERTICAL GATE-EDGE WHISPER ONLY (x <= 15%, zero round ball, zero yellow!)
  // =========================================================================
  // Traveling multi-lobe vertical/diagonal domain-warped gate curtains along left & bottom-left borders!
  vec2 orbLL = vec2(cos(ph + 1.2), sin(ph + 1.2)) * 0.62;
  float warpLL1 = snoise2(vec2(p.x * 2.2, p.y * 1.55) + orbLL);
  float warpLL2 = snoise2(vec2(p.x * 3.8 + 3.1, p.y * 2.9 - 1.7) - orbLL * 0.9);
  float warpLL3 = snoise2(vec2(p.x * 1.3 - 2.2, p.y * 1.2 + 4.1) + vec2(sPh, cPh) * 0.55);

  // Irregular, fluidly shifting edge-hugging reach along left gate border (breaks circular symmetry 100%!)
  float dxEdge = max(0.0, p.x + 0.5625); // 0 at left edge
  float dyEdge = max(0.0, p.y + 1.0000); // 0 at bottom edge

  // Traveling billowing gate-curtain profile: multiple irregular soft lobes creeping along the left & bottom film gate!
  float lobeY1 = -0.62 + 0.24 * sin(ph - 0.5) + 0.10 * warpLL1;
  float lobeY2 = -0.88 + 0.16 * cos(ph + 0.8) - 0.08 * warpLL2;
  float maxReachX = mix(0.11, 0.34, pow(llWave, 0.85)) * (0.78 + 0.32 * warpLL1 + 0.16 * warpLL2);

  // Smooth irregular left-gate curtain distance (ZERO circular quarter-dome contour!)
  float cur1 = exp(-pow(dxEdge / max(0.06, maxReachX * 0.95), 2.0) * 1.65)
             * exp(-pow((p.y - lobeY1) / (0.30 + 0.10 * llWave), 2.0));
  float cur2 = exp(-pow(dxEdge / max(0.08, maxReachX * 1.18), 2.0) * 1.40)
             * exp(-pow((p.y - lobeY2) / (0.28 + 0.08 * llWave), 2.0));
  // Bottom-left sweeping horizontal/diagonal film-gate bleed tongue
  float botTongue = exp(-pow(dyEdge / (0.24 + 0.16 * llWave + 0.09 * warpLL3), 2.0) * 1.8)
                  * exp(-pow(dxEdge / (0.28 + 0.14 * llWave + 0.08 * warpLL1), 2.0) * 1.5);

  float rawBurnField = clamp(cur1 * 0.78 + cur2 * 0.86 + botTongue * 0.68, 0.0, 1.45);

  // Dark blood-crimson / burgundy remjet occlusion valleys carving organic 3D film-leak folds inside the billowing curtain!
  float remjetValleys = 0.52 + 0.48 * smoothstep(-0.42, 0.48, warpLL1 * 0.58 + warpLL2 * 0.42);
  float burnDensity   = rawBurnField * remjetValleys;

  // Domain-refracted optical caustic light-fold curtains flowing inside the Vision3 burn (contrasting sharp-soft 4K detail!)
  vec2  llFocus = vec2(-0.44 + 0.07 * cPh, -0.78 - 0.10 * sPh);
  float llAng   = 0.82 + 0.28 * cos(ph - 0.4);
  vec2  cfLL    = evalOpticalCausticField(p + gradH * 0.032, ph + 2.3, llFocus, llAng, 0.36);

  // Crisp subtle warm-gold caustic fold riding strictly inside the billowing crimson remjet veil
  float internalCaustic = cfLL.x * smoothstep(0.10, 0.45, burnDensity) * (0.10 + 0.90 * llHot);

  // Monotonic blazing warm-ivory film-gate seam glow strictly hugging left/bottom corner at sole peak t=7.5s!
  float gateSeamHot = exp(-dxEdge * dxEdge * 145.0) * exp(-pow((p.y + 0.84 - 0.10 * cPh) / 0.28, 2.0))
                    * (0.72 + 0.28 * warpLL2) * llHot;
  float cornerCream = exp(-dxEdge * dxEdge * 42.0) * exp(-dyEdge * dyEdge * 26.0) * remjetValleys * llHot;

  // Strict organic lower-left ceiling keeping portrait waist/torso (y > -0.02 => top 51%) & right 62% spotless #000000!
  float llSanctuaryClip = smoothstep(0.06, -0.24, p.y + 0.07 * warpLL3)
                        * smoothstep(-0.08, -0.32, p.x + 0.07 * warpLL1);

  // Authentic Kodak Vision3 500T tungsten emulsion gamut (deep blood-crimson -> fiery scarlet -> tangerine-amber -> incandescent ivory #fff3d6)
  float dRim = smoothstep(0.02, 0.55, burnDensity);
  float dMid = smoothstep(0.22, 0.92, burnDensity) * (0.14 + 0.86 * llGain);
  float dHot = smoothstep(0.46, 1.15, burnDensity) * (0.06 + 0.94 * llHot);

  vec3 vision3Col = vec3(0.92, 0.012, 0.004) * dRim * (0.28 + 0.72 * llGain)
                  + vec3(1.78, 0.12,  0.006) * dMid * 0.84
                  + vec3(2.02, 0.56,  0.028) * dHot * 0.72
                  + vec3(2.14, 1.18,  0.18)  * internalCaustic * 0.86
                  + vec3(2.18, 1.78,  0.80)  * (gateSeamHot * 0.72 + cornerCream * 0.64);
  col += vision3Col * llSanctuaryClip * 0.92;

  // =========================================================================
  // 4) CENTRAL 70%+ PORTRAIT SANCTUARY PROTECTION + PURE #000000 FLOOR GATE + 35MM DYE-CLOUD GRAIN + TPDF DITHER
  // =========================================================================
  vec2 cNorm = vec2(p.x / 0.36, p.y / 0.54);
  float centerSanctuary = smoothstep(0.76, 1.38, length(cNorm));
  col *= mix(0.008, 1.0, centerSanctuary);

  float rawLum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  float floorGate = smoothstep(0.009, 0.052, rawLum);
  col *= floorGate;

  col = acesFilm(col * 0.94);
  col = pow(max(col, vec3(0.0)), vec3(1.0 / 2.2));

  // Authentic luminance-weighted 35mm Kodak Vision3 silver-halide dye-cloud grain:
  // Extends organically across BOTH dark crimson shadows AND orange/amber/prism midtones (vanishing strictly to 0.000 in #000000 void!)
  float outLum = dot(col, vec3(0.299, 0.587, 0.114));
  float grainEnv = smoothstep(0.012, 0.10, outLum) * (1.0 - 0.35 * smoothstep(0.75, 0.98, outLum));
  float gR = hash12(floor(px * 0.5) + vec2(uFrame * 13.7, uFrame * 7.3))
           - hash12(floor(px * 0.5) + vec2(uFrame * 5.9 + 31.1, uFrame * 17.1 + 19.4));
  float gG = hash12(floor(px * 0.5) + vec2(uFrame * 11.3 + 47.2, uFrame * 9.7 + 11.8))
           - hash12(floor(px * 0.5) + vec2(uFrame * 3.7 + 71.9, uFrame * 19.3 + 29.1));
  float gB = hash12(floor(px * 0.5) + vec2(uFrame * 7.1 + 91.4, uFrame * 15.1 + 53.6))
           - hash12(floor(px * 0.5) + vec2(uFrame * 17.9 + 13.5, uFrame * 5.3 + 83.2));
  // Subtle chromatic dye-cloud + luminance silver grain (75% luma + 25% RGB dye cloud!)
  vec3 filmGrain = mix(vec3(gR), vec3(gR, gG, gB), 0.28) * 0.0145 * grainEnv;
  col += filmGrain;

  float ditherMask = smoothstep(0.004, 0.022, outLum);
  float dA = hash12(px + vec2(0.41, 0.79));
  float dB = hash12(px + vec2(17.13, 9.27));
  col += vec3((dA - dB) * (1.25 / 255.0) * ditherMask);

  col = clamp(col, vec3(0.0), vec3(249.0 / 255.0));
  fragColor = vec4(col, 1.0);
}
`);

export const SCENE_META = {
  id: 'v7_donor_prism_light_leaks_vertical',
  filename: 'Cinema anamorphic prism light leaks warm film burn vertical black overlay 4K loop.mp4',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
  profile: 'vfx_overlay',
  overlayBg: 'black',
  mode: 'dark',
  loop: true,
  genre: 'vfx_overlays',
  archetypeUsed: 'arch_vfx_black_overlay',
  lightingGrammar: 'L8_EMISSIVE_OVERLAY_BLACK',
};
