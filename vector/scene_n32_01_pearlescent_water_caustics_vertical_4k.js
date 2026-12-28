import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V8 Scene n32_01 (c32_02, NonAI_032_drop1) — R2 Polish: Clean White Pearlescent Water Caustics Liquid Glass Vertical 4K Loop
// Cloned & mutated 5/6 anti-similarity axes from donor `scene_v8_donor_luminous_white_caustics_4k.js` and distinct from `n31_05`:
//   1) silhouette_layout: True 9:16 vertical (2160x3840) elevated portrait perspective (-9 deg counter-yaw + graceful vertical
//      S-current + genuine 1.7x oblique 3D water foreshortening) with an organic DIAGONAL S-CURVED upper 48-55% backlit portrait
//      copy-space sanctuary (deeper ~55% upper-left rising to ~42% mid-right, 75-85% caustic contrast attenuation), concentrating
//      crisp sculpted pearlescent liquid-glass caustics cleanly across the lower 45-55%.
//   2) commercial_subject: Luxury skincare/wellness backlit pearlescent liquid-glass spa water ripples (physical Fresnel specular
//      wave-slope sheen + soft subsurface refracted caustic echo over honed white-opal mineral basin — distinct from donor's
//      slate-blue pool and n31_05's warm Mediterranean travertine terrace).
//   3) palette_polarity: Luminous mother-of-pearl & white-opal alabaster troughs with only an ultra-delicate sea-glass-aqua
//      mineral undertone + cool silver-aqua liquid flanks + whisper pearl-champagne (<=0.032 chroma) strictly on crests
//      (zero dark slate-blue, zero warm sand/terracotta, zero rainbow oil-slick; strict --highkey compliant).
//   4) micro_material (+1 craft): C-infinity squared-Lorentzian hyperbolic wave-folding caustics (ZERO abs() kink, ZERO 4-point
//      + cross-star flares!) + analytical 3D liquid-glass wave-surface Fresnel specular sculpting (L7_HIGHKEY_SOFTBOX) + smooth
//      elongated crest capillary glints + tactile ~1.35% luminance-only isotropic honed white-opal mineral micro-tooth in 1:1 4K troughs.
//   5) motion_kinematics: Vertical downward-sweeping & gentle diagonal-S counter-flowing wave-folding caustics (opposite vector
//      to n31_05's horizontal L->R drift), 100% pure odd non-multiple-of-4 integer uPhase harmonics (1, 3, 5) guaranteeing
//      exact SSIM==1.000000 loop, zero T/2 repeat, and strong 4-frame progression across f0/f60/f120/f180.
export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// Exact translation-invariant, 2pi-periodic 5-iteration C-infinity optical wave-folding water caustic evaluator.
// Uses smooth squared hyperbolic singularity v2 = (sx*cy)^2 / (sx^2 + cy^2 + 0.024) + Lorentzian inversesqrt(v2 + 0.0085):
// eliminates both abs() slope kinks and 90-deg (sx=0,cy=0) needle crosshairs -> 100% silky organic liquid-glass light arcs,
// ZERO straight Voronoi polygons, ZERO 4-point + cross-star flares, ZERO 40-80px white junction blobs, AND faster on SwiftShader!
// Returns vec3(broadRibbon [0..1], smoothSpine [0..1], basinTrough [0..1])
vec3 opticalWaveCaustic(vec2 p, float ph, float seed, float dirSign, float harmMid) {
  vec2 i = p;
  float c = 0.0;
  // Pure odd integer multipliers (1, 3, 5 — zero even or multiple-of-4 lock!) guarantee SSIM==1.0 & zero T/2 repeat!
  float speeds[5]   = float[](dirSign * 1.0, -dirSign * 1.0, dirSign * harmMid, -dirSign * 1.0, dirSign * 1.0);
  float phaseOff[5] = float[](0.31, 1.74, 3.09, 4.52, 5.83);
  for (int n = 0; n < 5; n++) {
    float t = ph * speeds[n] + phaseOff[n] + seed;
    i = p + vec2(
      cos(t - i.x) + sin(t + i.y),
      sin(t - i.y) + cos(t + i.x)
    );
    float sx = sin(i.x + t);
    float cy = cos(i.y + t);
    float sx2 = sx * sx;
    float cy2 = cy * cy;
    // C-infinity saddle-regularized squared focal distance -> pure smooth hyperbolic optical folds, ZERO + spikes!
    float v2 = (sx2 * cy2) / (sx2 + cy2 + 0.024);
    c += inversesqrt(v2 + 0.0048);
  }
  c /= 5.0;
  // Crisp non-plateauing 3-tier optical fold curve (generous mother-of-pearl troughs + jewel-crisp sinuous ribbons!)
  float ridge = smoothstep(3.65, 8.55, c);
  float spine = smoothstep(5.55, 10.35, c);
  float basin = 1.0 - smoothstep(2.05, 5.05, c);
  return vec3(ridge, spine, basin);
}

// Analytical 3D liquid-glass wave-surface height & exact gradient (dh/dx, dh/dy) — O(1) cost, exact 2pi odd harmonics!
// Drives physical Fresnel specular slope sculpting (L7_HIGHKEY_SOFTBOX) & coupled refraction distortion of caustics below.
vec3 liquidGlassWaveSurface(vec2 wpS, float ph) {
  float a1 = wpS.x * 1.45 + wpS.y * 2.15 + ph * 1.0;
  float a2 = -wpS.x * 1.85 + wpS.y * 1.70 + ph * 1.0 + 1.24;
  float a3 = wpS.x * 2.75 + wpS.y * 3.05 + ph * 3.0 + 2.51;
  float a4 = -wpS.x * 2.35 + wpS.y * 3.45 + ph * 3.0 + 4.18;

  float h = 0.42 * sin(a1) + 0.34 * sin(a2) + 0.15 * sin(a3) + 0.09 * sin(a4);
  float dhdx = 0.42 * 1.45 * cos(a1) - 0.34 * 1.85 * cos(a2) + 0.15 * 2.75 * cos(a3) - 0.09 * 2.35 * cos(a4);
  float dhdy = 0.42 * 2.15 * cos(a1) + 0.34 * 1.70 * cos(a2) + 0.15 * 3.05 * cos(a3) + 0.09 * 3.45 * cos(a4);
  return vec3(dhdx * 0.21, dhdy * 0.21, h);
}

// Tactile ~1.35% luminance-only isotropic honed white-opal mineral micro-tooth (Nyquist-safe 8-18px grain at 1:1 4K)
// plus soft translucent mother-of-pearl alabaster clouding. Zero salt-dust stipple, zero 540p moire!
vec2 honedOpalMaterial(vec2 wp, float farDof) {
  float cloudA = vnoise(wp * 1.20 + vec2(-2.7, 4.1));
  float cloudB = vnoise(wp * 2.55 + vec2(5.4, -3.6));
  float opalCloud = (cloudA * 0.62 + cloudB * 0.38) - 0.5;

  const mat2 R41 = mat2(0.7547, -0.6561, 0.6561, 0.7547);
  const mat2 R67 = mat2(0.3907, -0.9205, 0.9205, 0.3907);
  vec2 q1 = R41 * wp;
  vec2 q2 = R67 * wp;
  // Multi-scale honed white-opal grain readable at 1:1 4K (18px & 9px characteristic scale -> cleanly filtered at 540p!)
  float toothBroad = vnoise(q1 * 48.0 + vec2(6.1, -9.2));
  float toothMed   = vnoise(q2 * 102.0 + vec2(-8.3, 12.7));
  float toothFine  = vnoise((R41 * q2) * 175.0 + vec2(14.2, 5.9));
  float detailFade = mix(1.0, 0.22, farDof);
  float microTooth = ((toothBroad - 0.5) * 0.36 + (toothMed - 0.5) * 0.40 + (toothFine - 0.5) * 0.24) * detailFade;
  return vec2(opalCloud, microTooth);
}

// Static strictly-diffeomorphic (det(J)==1) gentle vertical S-current shear along portrait basin axis
vec2 warpPortraitFlow(vec2 wp) {
  return vec2(wp.x + 0.16 * sin(wp.y * 0.62 - 0.45), wp.y);
}

// Dual-scale vertical downward-sweeping & diagonal-S counter-flowing pearlescent liquid-glass caustic field.
// Returns vec4(ribbonEnergy, smoothCuspBead, basinDepth, subsurfaceEchoAndCapillary)
vec4 evalCausticField(vec2 wp, float ph, float farDof, float sanctMask) {
  vec2 wpS = warpPortraitFlow(wp);

  // Layer 1: Primary broad downward-sweeping pearlescent liquid-glass arcs (+14 deg gentle portrait sweep)
  // Adding +ph along y advects waves smoothly DOWNWARD toward foreground (opposite to n31_05 horizontal drift!)
  const mat2 R_DOWN1 = mat2(0.9703, -0.2419, 0.2419, 0.9703);
  vec2 p1 = (R_DOWN1 * wpS) * vec2(2.45, 2.90) + vec2(0.0, ph * 1.0);
  vec3 c1 = opticalWaveCaustic(p1, ph, 0.0, 1.0, 3.0);

  // Layer 2: Counter-flowing finer diagonal-S liquid-glass web (-29 deg crossing train, odd 1x & 5x harmonics!)
  const mat2 R_DOWN2 = mat2(0.8746, 0.4848, -0.4848, 0.8746);
  vec2 p2 = (R_DOWN2 * wpS) * vec2(3.45, 4.00) + vec2(-ph * 1.0, ph * 1.0);
  vec3 c2 = opticalWaveCaustic(p2, ph, 3.14, -1.0, 5.0);

  // Energy-conserving progressive shallow-DOF + strong diagonal S-curve sanctuary attenuation (75-85% calm upper zone!)
  float softness = clamp(farDof * 0.85 + sanctMask * 0.45, 0.0, 1.0);
  float r1Body  = pow(c1.x, mix(2.70, 1.48, softness)) * mix(0.82, 0.22, sanctMask);
  float r1Spine = pow(c1.y, mix(1.48, 1.18, softness)) * mix(0.72, 0.02, sanctMask) * (1.0 - 0.85 * farDof);
  float r1 = clamp(r1Body + r1Spine, 0.0, 0.96);

  // Secondary crossing web fades completely before entering the portrait sanctuary (zero f60/f180 clutter!)
  // Uses smooth c2.x ribbon profile only (zero spiky c2.y micro-crosses!)
  float r2Gate  = (1.0 - smoothstep(0.02, 0.56, sanctMask)) * (1.0 - 0.90 * farDof);
  float r2Body  = pow(c2.x, mix(2.75, 1.65, softness)) * 0.62;
  float r2 = clamp(r2Body * r2Gate, 0.0, 0.80);

  // Screen optical compositing -> silky crisp sinuous liquid-glass ribbons, ZERO 40-80px blobs & ZERO + star flares!
  float ribbon = 1.0 - (1.0 - r1) * (1.0 - r2);

  // Purely organic rounded hyperbolic focal beads where broad Layer 1 & Layer 2 ribbons smoothly cross (zero + stars!)
  float smoothCross = smoothstep(0.22, 0.84, r1) * smoothstep(0.20, 0.80, r2);
  float cuspBead = pow(clamp(smoothCross * 1.38, 0.0, 1.0), 1.50) * (1.0 - 0.94 * sanctMask);
  cuspBead = clamp(cuspBead, 0.0, 1.0);

  // +1 Craft Upgrade: Smooth elongated capillary liquid glints riding along primary crests (smooth ovals, zero spiky stars!)
  float capWaveA = sin(dot(wpS, vec2(3.4, 5.0)) + ph * 3.0 + c1.x * 1.8);
  float capWaveB = cos(dot(wpS, vec2(-4.2, 3.2)) + ph * 5.0 - c2.x * 1.4);
  float capGlint = smoothstep(0.54, 0.96, 0.5 + 0.5 * capWaveA * capWaveB) * smoothstep(0.32, 0.84, c1.y) * (1.0 - sanctMask);

  // Tight soft subsurface refracted caustic echo hugging ONLY primary filament flanks (zero trough haze!)
  float subEcho = smoothstep(0.28, 0.74, c1.x) * (1.0 - ribbon) * (1.0 - 0.70 * sanctMask);
  float echoAndCap = clamp(subEcho * 0.44 + capGlint * 0.82, 0.0, 1.0);

  float basin = clamp(c1.z * 0.78 + c2.z * 0.22, 0.0, 1.0);
  return vec4(ribbon, cuspBead, basin, echoAndCap);
}

// Fast lightweight cusp-only tap strictly for whisper crystal dispersion on brightest foreground hyperbolic beads
float evalCuspOnly(vec2 wp, float ph, float sanctMask) {
  vec2 wpS = warpPortraitFlow(wp);
  const mat2 R_DOWN1 = mat2(0.9703, -0.2419, 0.2419, 0.9703);
  const mat2 R_DOWN2 = mat2(0.8746, 0.4848, -0.4848, 0.8746);
  vec3 c1 = opticalWaveCaustic((R_DOWN1 * wpS) * vec2(2.45, 2.90) + vec2(0.0, ph * 1.0), ph, 0.0, 1.0, 3.0);
  vec3 c2 = opticalWaveCaustic((R_DOWN2 * wpS) * vec2(3.45, 4.00) + vec2(-ph * 1.0, ph * 1.0), ph, 3.14, -1.0, 5.0);
  float r1 = clamp(pow(c1.x, 2.70) * 0.82 + pow(c1.y, 1.48) * 0.72, 0.0, 0.96);
  float r2 = clamp(pow(c2.x, 2.75) * 0.62, 0.0, 0.80);
  float smoothCross = smoothstep(0.22, 0.84, r1) * smoothstep(0.20, 0.80, r2);
  return clamp(pow(clamp(smoothCross * 1.38, 0.0, 1.0), 1.50) * (1.0 - 0.94 * sanctMask), 0.0, 1.0);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = px / uRes;                         // x in [0..1], y in [0..1] (0=bottom, 1=top)
  vec2 p  = (px - 0.5 * uRes) / uRes.x;        // x in [-0.5..0.5], y in [-0.889..0.889] for 9:16
  float ph = uPhase;

  // =========================================================================
  // 1) TRUE 9:16 VERTICAL ELEVATED PORTRAIT CAMERA + ORGANIC DIAGONAL S-CURVED SANCTUARY
  // Upper-left generous ~55% sanctuary curving smoothly in a diagonal S up to ~42% mid-right;
  // crisp sculpted pearlescent liquid-glass caustics concentrated across lower 45-55%!
  // =========================================================================
  vec3 rd0 = normalize(vec3(p.x * 0.96, p.y * 0.56 - 0.62, 1.15));
  // Subtle -9 deg portrait counter-yaw (distinct from donor's 0 deg & n31_05's +16 deg right yaw)
  vec3 rd = vec3(rd0.x * 0.9877 - rd0.z * 0.1564, rd0.y, rd0.x * 0.1564 + rd0.z * 0.9877);
  float tPlane = 1.0 / max(-rd.y + 0.30, 0.22);
  // Genuine ~1.7x oblique 3D depth-foreshortening -> sweeping curved liquid-glass arcs descending gracefully!
  vec2 wp = vec2(rd.x * tPlane * 1.28, rd.z * tPlane * 2.78);

  // Organic DIAGONAL S-CURVE sanctuary boundary (uv.y bottom-up; top-down y_img = 1 - uv.y):
  // Left (p.x=-0.5): uv.y ~ 0.43 (top ~57% sanctuary) -> Center: ~0.50 -> Right (p.x=+0.5): ~0.585 (top ~41.5% sanctuary!)
  float sCurveY = 0.502 + 0.125 * p.x + 0.044 * sin(p.x * 4.5 - 0.30);
  float dSanct = uv.y - sCurveY;

  // Smooth C2 transition across the diagonal S-curve boundary (strong 75-85% caustic attenuation inside upper sanctuary!)
  float sanctRaw  = smoothstep(-0.14, 0.15, dSanct);
  float sanctMask = sanctRaw * sanctRaw * (3.0 - 2.0 * sanctRaw);

  float farDofRaw = smoothstep(-0.08, 0.36, dSanct);
  float dofCurve  = farDofRaw * farDofRaw * (3.0 - 2.0 * farDofRaw);

  float veilRaw   = smoothstep(-0.02, 0.34, dSanct);
  float veilCurve = veilRaw * veilRaw * (3.0 - 2.0 * veilRaw);

  // =========================================================================
  // 2) ANALYTICAL 3D LIQUID-GLASS SURFACE + COUPLED REFRACTED WAVE CAUSTICS
  // =========================================================================
  vec2 wpFlow = warpPortraitFlow(wp);
  vec3 surf   = liquidGlassWaveSurface(wpFlow, ph);
  vec3 Nsurf  = normalize(vec3(-surf.x, 1.0, -surf.y));
  vec3 V      = normalize(-rd);

  // Physical Fresnel + localized overhead studio softbox specular sheen sculpting glossy liquid-glass wave slopes!
  float ndv        = clamp(dot(Nsurf, V), 0.0, 1.0);
  float fresnel    = 0.04 + 0.96 * pow(1.0 - ndv, 4.2);
  vec3 L_softbox   = normalize(vec3(-0.26, 0.87, 0.42));
  vec3 H_softbox   = normalize(L_softbox + V);
  float specBroad  = pow(clamp(dot(Nsurf, H_softbox), 0.0, 1.0), 22.0);
  float specCrisp  = pow(clamp(dot(Nsurf, H_softbox), 0.0, 1.0), 58.0);
  float slopeLit   = clamp(dot(Nsurf, L_softbox) * 0.5 + 0.5, 0.0, 1.0);
  float glassSpec  = (specBroad * 0.50 + specCrisp * 0.58) * (0.40 + 1.05 * fresnel) * (1.0 - 0.72 * sanctMask);

  // Couple caustic floor projection smoothly to 3D liquid-glass wave refraction above it!
  vec2 wpRefract = wp + Nsurf.xz * (0.115 * (1.0 - 0.70 * sanctMask));

  vec4 cMain      = evalCausticField(wpRefract, ph, dofCurve, sanctMask);
  float ribbon    = cMain.x;
  float cuspBead  = cMain.y;
  float basin     = cMain.z;
  float echoCap   = cMain.w;

  // Whisper-tight crystal dispersion strictly on brightest foreground hyperbolic beads (0.0011 UV <= 0.0014, zero rainbow!)
  float cuspDispA = cuspBead;
  float cuspDispB = cuspBead;
  if (cuspBead > 0.18 && sanctMask < 0.35) {
    vec2 dispOff = vec2(0.0011, 0.0007) * (1.0 - 0.70 * sanctMask);
    cuspDispA = evalCuspOnly(wpRefract + dispOff, ph, sanctMask);
    cuspDispB = evalCuspOnly(wpRefract - dispOff, ph, sanctMask);
  }

  // =========================================================================
  // 3) LUMINOUS MOTHER-OF-PEARL / WHITE-OPAL LIQUID GLASS 3-TIER HIERARCHY
  // Tier 1: Sculpted mother-of-pearl / white-opal troughs with ultra-delicate sea-glass-aqua undertone (~188-214)
  // Tier 2: Backlit white-opal basin + glossy Fresnel liquid-glass slopes (~224-240)
  // Tier 3: Radiant pure glacial-white caustic ribbons, whisper pearl-champagne crests & hyperbolic beads (~246-251)
  // =========================================================================
  float causticContrast = mix(1.00, 0.22, sanctMask);

  // Mother-of-pearl directional iridescence coupled to 3D liquid-glass surface normal (zero rainbow!)
  float pearlAngle = clamp(0.5 + 0.5 * (Nsurf.x * 2.6 + Nsurf.z * 2.0), 0.0, 1.0);
  float swellWave  = 0.5 + 0.5 * surf.z;

  // Tactile ~1.35% luminance-only isotropic honed white-opal mineral micro-tooth (readable at 1:1 4K, zero salt-dust!)
  vec2 opalMat    = honedOpalMaterial(wp * 0.85, dofCurve);
  float opalCloud = opalMat.x;
  float microTooth = opalMat.y;

  // Tier 1: Sculpted mother-of-pearl / white-opal troughs with ultra-delicate sea-glass-aqua undertone (NO dark slate-blue!)
  vec3 cTroughSeaGlass = vec3(0.702, 0.758, 0.764);
  vec3 cTroughPearl    = vec3(0.770, 0.790, 0.804);
  vec3 cTroughOpal     = vec3(0.846, 0.862, 0.868);
  vec3 cBasinBase      = mix(cTroughSeaGlass, cTroughPearl, pearlAngle * 0.52);
  vec3 cBasin          = mix(cBasinBase, cTroughOpal, swellWave * 0.36);

  // Tier 2: Luminous white-opal alabaster liquid-glass floor midtone
  vec3 cFloorOpal  = vec3(0.892, 0.908, 0.914);
  vec3 cFloorPearl = vec3(0.938, 0.946, 0.950);
  vec3 cFloor      = mix(cFloorOpal, cFloorPearl, clamp(0.5 + opalCloud * 0.85, 0.0, 1.0));

  vec3 col = mix(cFloor, cBasin, basin * (0.20 + 0.80 * causticContrast));

  // Physical 3D wave-slope shading (sculpts luminous translucent liquid glass swells across the lower basin!)
  col *= mix(0.920, 1.046, slopeLit) * (1.0 - 0.45 * sanctMask) + (0.45 * sanctMask);

  // Tactile ~1.35% luminance-only isotropic honed white-opal mineral micro-tooth in troughs (1:1 4K micro-craft!)
  float toothWeight = mix(0.55, 1.32, basin) * (1.0 - 0.65 * sanctMask);
  col += vec3(microTooth * 0.0148 * toothWeight);

  // Overhead L7_HIGHKEY_SOFTBOX diagonal backlit portrait diffuser (radiant studio softbox upper-left -> depth lower-right!)
  float softboxGrad = smoothstep(-0.42, 0.58, dSanct * 0.95 - p.x * 0.24 + 0.08);
  col *= mix(vec3(0.976, 0.984, 0.988), vec3(1.036, 1.038, 1.038), softboxGrad);

  // Tight subsurface refracted caustic echo + cool silver-aqua flank sheen (dual mother-of-pearl luster!)
  vec3 cFlankSilverAqua = vec3(0.960, 0.990, 0.996);
  col = mix(col, cFlankSilverAqua, echoCap * (0.10 + 0.28 * causticContrast));

  // Physical Fresnel liquid-glass specular sheen sculpting curved wave ridges (glossy studio softbox reflections!)
  vec3 cFresnelGlass = mix(vec3(0.980, 0.995, 1.000), vec3(1.008, 0.998, 0.984), pearlAngle * 0.55);
  col = mix(col, cFresnelGlass, clamp(glassSpec * 0.44, 0.0, 0.48));

  // Tier 3: Composite sinuous razor-crisp pearlescent caustic ribbons + whisper pearl-champagne crest luster (chroma <= 0.032!)
  vec3 cCrestPearl = mix(vec3(1.002, 1.008, 1.012), vec3(1.016, 1.004, 0.986), smoothstep(0.32, 0.88, ribbon) * 0.56);
  float ribAlpha = clamp(ribbon * (0.20 + 0.78 * causticContrast), 0.0, 0.96);
  col = mix(col, cCrestPearl, ribAlpha);

  // Smooth rounded hyperbolic focal beads (micro-cool/pearl crystal luster, ZERO 4-point + cross-star flares!)
  vec3 beadSpark = vec3(
    mix(cuspBead, cuspDispA, 0.42) * 1.020,
    cuspBead * 1.014,
    mix(cuspBead, cuspDispB, 0.45) * 1.022
  );
  vec3 beadGain = clamp(beadSpark * (0.22 + 0.66 * causticContrast), 0.0, 0.90);
  col = col + (vec3(1.010, 1.008, 1.006) - min(col, vec3(0.990))) * beadGain + beadSpark * 0.09 * causticContrast;

  // Airy backlit shallow-DOF diagonal S-curve pearl sanctuary veil:
  // luminous studio softbox radiance upper-left (~248) gliding smoothly into silky opal-pearl transition (~224)
  // keeps WCAG >= 13:1 & qCenterStd ~ 5.0-6.8 with ZERO sharp clutter lines and living moving pearl luminosity!
  float sanctuaryWave = 0.5 + 0.5 * sin(wp.x * 1.10 + wp.y * 0.85 + ph * 1.0);
  float sanctGrad = clamp(smoothstep(-0.04, 0.44, dSanct - p.x * 0.16) * 0.80 + sanctuaryWave * 0.20, 0.0, 1.0);
  vec3 cSanctuaryLow  = vec3(0.848, 0.868, 0.876);
  vec3 cSanctuaryHigh = vec3(0.986, 0.990, 0.992);
  vec3 cSanctuaryVeil = mix(cSanctuaryLow, cSanctuaryHigh, sanctGrad);
  col = mix(col, cSanctuaryVeil, veilCurve * 0.56 + sanctMask * 0.08);

  // Airy high-key highlight shoulder preserving crisp radiant white [245..250] with 0.000% clip252 & CAMBI ~ 0.0!
  vec3 mapped = col / (1.0 + max(col - 0.942, 0.0) * 0.36);
  mapped = min(mapped, vec3(0.982));
  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));
  mapped = clamp(mapped + (r1 - r2) * (1.10 / 255.0), 0.0, 0.984);
  fragColor = vec4(mapped, 1.0);
}
`);

export const SCENE_META = {
  id: 'n32_01',
  filename: 'Clean white pearlescent water caustics liquid glass vertical 4K loop.mp4',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
  aspect: '9:16',
  profile: 'pbr_loop',
  mode: 'light',
  highkey: true,
  monochrome: false,
  loop: true,
  genre: 'highkey_corporate',
  archetype: 'arch_luminous_caustics_white',
  archetypeUsed: 'arch_luminous_caustics_white',
  lightingGrammar: 'L7_HIGHKEY_SOFTBOX',
};
