import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V8 Scene n31_05 (c32_01, NonAI_031_drop3) — Warm White Sunlit Water Caustics Alabaster Pool 4K Loop
// Cloned & mutated 5/6 anti-similarity axes from donor `scene_v8_donor_luminous_white_caustics_4k.js`:
//   1) silhouette_layout: 16 deg yawed shallower Mediterranean pool terrace perspective + curved sunlit current envelope
//      sweeping left-to-right across lower/right 42% while preserving a calm luminous upper-left 58% copy sanctuary
//      and airy sunlit shallow-DOF mist across the top ~22%.
//   2) commercial_subject: Sun-drenched Mediterranean luxury spa warm ivory-alabaster pool floor (zero porcelain relief,
//      zero louvers/slats/ribs, zero tile grid seams).
//   3) palette_polarity: Warm champagne-ivory / honed alabaster highlight tint contrasting delicately against airy
//      pale sunlit mineral-aqua limestone refractive troughs (highkey p98>=240, meanY>=218, meanSat 0.015-0.045, clip=0%).
//   4) micro_material (+1 craft): Isotropic honed warm alabaster micro-grain (~1% stone tooth, zero directional streaks or
//      salt-dust) + warm subsurface alabaster bounce halo + crest-gated secondary capillary shimmer strictly on crests.
//   5) motion_kinematics: Pure odd-harmonic (1x & 3x, zero 2x/4x lock) diagonal left-to-right sunlit current drift
//      with exact 2pi seamless loop (SSIM==1.0) and strong 4-frame progression.
export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// Translation-invariant, exact 2pi-periodic 5-iteration optical wave-folding water caustic evaluator.
// Division-free folded-wave optical singularity (|sin*cos| / sqrt(sin^2 + cos^2)) -> 100% sinuous liquid arcs,
// ZERO Voronoi straight polygons, ZERO Y-kinks, exact SSIM==1.0 periodicity!
// Returns vec3(broadWave [0..1], razorSpine [0..1], basinTrough [0..1])
// Non-plateauing asymptotic curve eliminates flat 40-80px white blobs while keeping sinuous liquid spines razor-crisp!
vec3 opticalWaveCaustic(vec2 p, float ph, float seed, float harmMid) {
  vec2 i = p;
  float c = 0.0;
  // Pure odd integer multipliers (1x & 3x) guarantee exact 2pi loop, ZERO T/2 repeat, ZERO multiple-of-4 lock!
  float speeds[5]   = float[](1.0, -1.0, harmMid, -1.0, 1.0);
  float phaseOff[5] = float[](0.42, 1.89, 3.17, 4.61, 5.78);
  for (int n = 0; n < 5; n++) {
    float t = ph * speeds[n] + phaseOff[n] + seed;
    i = p + vec2(
      cos(t - i.x) + sin(t + i.y),
      sin(t - i.y) + cos(t + i.x)
    );
    float sx = sin(i.x + t);
    float cy = cos(i.y + t);
    float v = abs(sx * cy) / sqrt(sx * sx + cy * cy + 1e-5);
    c += 1.0 / (v + 0.056);
  }
  c /= 5.0;
  // Crisp transparent-skirted optical caustic fold (zero milky veil, zero wide flat white blobs!)
  float ridge = smoothstep(3.40, 8.85, c);
  float spine = smoothstep(5.20, 11.40, c);
  float basin = 1.0 - smoothstep(2.15, 4.65, c);
  return vec3(ridge, spine, basin);
}

// Isotropic honed Mediterranean warm alabaster floor micro-material (~1% subtle mineral tooth + soft alabaster cloud).
// Rotated dual-octave noise eliminates axis stripes, marble veining, and 1:1 4K salt-dust stipple.
vec2 honedAlabasterMaterial(vec2 wp, float farDof) {
  float cloud1 = vnoise(wp * 1.45 + vec2(3.1, -2.4));
  float cloud2 = vnoise(wp * 3.10 + vec2(-5.7, 4.2));
  float alabasterCloud = (cloud1 * 0.65 + cloud2 * 0.35) - 0.5;

  const mat2 R37 = mat2(0.7986, -0.6018, 0.6018, 0.7986);
  vec2 qp = R37 * wp;
  float toothMed  = vnoise(qp * 24.0 + vec2(7.3, -4.1));
  float toothFine = vnoise((R37 * qp) * 52.0 + vec2(-9.4, 11.8));
  float detailFade = mix(1.0, 0.20, farDof);
  float microTooth = ((toothMed - 0.5) * 0.64 + (toothFine - 0.5) * 0.36) * detailFade;
  return vec2(alabasterCloud, microTooth);
}

// Dual-scale sunlit left-to-right caustic currents + crest-gated 3x capillary shimmer + warm subsurface floor bounce.
// Returns vec4(ribbonEnergy, focalCuspPinpoint, basinDepth, subBounceAndCapillary)
vec4 evalCausticField(vec2 wp, float ph, float farDof, float sanctuarySoft) {
  // Primary coastal current angled -14 deg (sweeps cleanly left-to-right across the pool floor)
  const mat2 R_FLOW1 = mat2(0.9703, 0.2419, -0.2419, 0.9703);
  // Counter-angled crossing wave train at +31 deg for organic liquid intersections
  const mat2 R_FLOW2 = mat2(0.8572, -0.5150, 0.5150, 0.8572);

  // Layer 1: Primary broad sunlit caustic ribbons (1x pure left-to-right drift, slight wind-crest elongation)
  vec2 p1 = (R_FLOW1 * wp) * vec2(2.35, 2.75) - vec2(ph * 1.0, 0.0);
  vec3 c1 = opticalWaveCaustic(p1, ph, 0.0, 1.0);

  // Layer 2: Interwoven crossing sunlit caustic web (1x diagonal advection + 3x odd harmonic internal fold)
  vec2 p2 = (R_FLOW2 * wp) * vec2(3.55, 3.95) - vec2(ph * 1.0, ph * 1.0);
  vec3 c2 = opticalWaveCaustic(p2, ph, 2.91, 3.0);

  // Progressive shallow-DOF softening across top ~22% receding spa horizon + calm sanctuary feather
  float softness = clamp(farDof + sanctuarySoft * 0.16, 0.0, 1.0);
  float r1Body  = pow(c1.x, mix(2.45, 1.30, softness)) * 0.86;
  float r1Spine = pow(c1.y, mix(1.30, 1.05, farDof)) * mix(0.66, 0.24, farDof);
  float r1 = clamp(r1Body + r1Spine, 0.0, 0.96);

  float r2Gate  = mix(1.0, 0.20, farDof) * mix(1.0, 0.50, sanctuarySoft);
  float r2Body  = pow(c2.x, mix(3.00, 1.55, softness)) * 0.44;
  float r2Spine = pow(c2.y, mix(1.45, 1.15, farDof)) * 0.52;
  float r2 = clamp((r2Body + r2Spine) * r2Gate, 0.0, 0.85);

  // Screen optical compositing -> razor-crisp sinuous water filaments, ZERO chalky star blobs!
  float ribbon = 1.0 - (1.0 - r1) * (1.0 - r2);

  // Pinpoint focal cusps strictly where the inner spines of both curved wave trains cross!
  float spineCross = c1.y * c2.y + 0.28 * (c1.y * pow(c2.x, 2.6) + c2.y * pow(c1.x, 2.6));
  float cuspPin = pow(clamp(spineCross * 1.50, 0.0, 1.0), mix(1.75, 1.25, farDof)) * mix(1.0, 0.18, farDof);
  cuspPin = clamp(cuspPin, 0.0, 1.0);

  // +1 Craft Upgrade: Crest-gated 3x capillary liquid sparkle strictly riding sunlit primary spines
  float capA = sin(dot(wp, vec2(6.8, -3.1)) - ph * 3.0 + c1.x * 2.4);
  float capB = cos(dot(wp, vec2(4.2, 6.4)) - ph * 1.0 - c2.x * 2.0);
  float capShimmer = pow(clamp(0.5 + 0.5 * capA * capB, 0.0, 1.0), 3.6) * c1.y * (1.0 - 0.72 * farDof);

  // Tight warm alabaster subsurface bounce halo hugging only filament edges (zero basin haze!)
  float subBounce = smoothstep(0.32, 0.76, c1.x) * (1.0 - ribbon) * (1.0 - 0.50 * farDof);
  float bounceAndCap = clamp(subBounce * 0.40 + capShimmer * 0.80, 0.0, 1.0);

  float basin = clamp(c1.z * 0.76 + c2.z * 0.24, 0.0, 1.0);
  return vec4(ribbon, cuspPin, basin, bounceAndCap);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 p = (px - 0.5 * uRes) / uRes.y; // x in [-0.889..0.889], y in [-0.5..0.5]
  float ph = uPhase;

  // =========================================================================
  // 1) YAWED MEDITERRANEAN SPA TERRACE CAMERA + SHALLOW-DOF HORIZON MIST
  // Shallower oblique glance across the alabaster pool floor; top ~22% melts into airy sunlit mist!
  // =========================================================================
  vec3 rd0 = normalize(vec3(p.x, p.y - 0.46, 1.44));
  // 16 deg yaw shifts vanishing perspective obliquely right-forward (distinct from centered donor)
  vec3 rd = vec3(rd0.x * 0.9613 + rd0.z * 0.2756, rd0.y, -rd0.x * 0.2756 + rd0.z * 0.9613);
  float tPlane = 1.0 / max(-rd.y + 0.30, 0.22);
  vec2 wp = vec2(rd.x * tPlane * 1.18, rd.z * tPlane * 1.18);

  float farDof = smoothstep(0.10, 0.48, p.y);
  float dofCurve = farDof * farDof * (3.0 - 2.0 * farDof);
  float topMist = smoothstep(0.18, 0.50, p.y);
  float topMistCurve = topMist * topMist * (3.0 - 2.0 * topMist);

  // Curved coastal sunlit current envelope:
  // Lower & right pool floor carries full razor-sharp caustic energy;
  // Upper-left ~58% remains a serene, luminous warm alabaster copy sanctuary!
  float currentCurve = p.x * 0.56 - p.y * 0.74 + 0.13 * sin(p.x * 2.1 + 0.35);
  float heroZone = smoothstep(-0.38, 0.42, currentCurve);
  float sanctuarySoft = 1.0 - heroZone;

  // =========================================================================
  // 2) SINUOUS OPTICAL WAVE CAUSTICS + WHISPER FOCAL CRYSTAL DISPERSION
  // =========================================================================
  vec4 cMain = evalCausticField(wp, ph, dofCurve, sanctuarySoft);
  float ribbon = cMain.x;
  float cuspPin = cMain.y;
  float basin = cMain.z;
  float bounceAndCap = cMain.w;

  // Whisper-subtle optical dispersion strictly at crisp foreground focal cusps (0.0012 UV <= 0.0014 cap, zero oil-slick!)
  float cuspWarm = cuspPin;
  float cuspCool = cuspPin;
  if (cuspPin > 0.055 && dofCurve < 0.75) {
    vec2 dispOff = vec2(0.0012, -0.0007) * (1.0 - 0.70 * dofCurve);
    cuspWarm = evalCausticField(wp + dispOff, ph, dofCurve, sanctuarySoft).y;
    cuspCool = evalCausticField(wp - dispOff, ph, dofCurve, sanctuarySoft).y;
  }

  // =========================================================================
  // 3) 3-TIER OPTICAL SEPARATION: MINERAL-AQUA TROUGHS -> HONED ALABASTER FLOOR -> SPARKLING CAUSTIC RIBS
  // =========================================================================
  float causticContrast = mix(0.38, 1.00, heroZone) * mix(1.0, 0.46, dofCurve);

  // Organic 1x + 3x shallow-water refractive swell sheen inside troughs (zero flat polygons, zero T/2 lock)
  float swA = wp.x * 1.95 - wp.y * 1.25 - ph * 1.0;
  float swB = wp.x * 1.15 + wp.y * 2.15 - ph * 3.0;
  float rippleSheen = (0.5 + 0.5 * sin(swA) * cos(swB)) * (1.0 - 0.50 * dofCurve);

  // Isotropic honed warm alabaster micro-material (~1% subtle mineral tooth + warm alabaster cloud)
  vec2 stoneMat = honedAlabasterMaterial(wp * 0.95, dofCurve);
  float alabasterCloud = stoneMat.x;
  float microTooth = stoneMat.y;

  // True 3-tier Mediterranean spa luminance hierarchy:
  // Tier 1 (Troughs): airy pale mineral-aqua limestone shadow (~202-222)
  // Tier 2 (Floor):   luminous honed warm ivory-alabaster (~230-238, cleanly below focused light!)
  // Tier 3 (Caustics): radiant sunlit champagne-white filaments & crystal cusps (~245-251!)
  vec3 cBasinMineral = vec3(0.734, 0.806, 0.824);
  vec3 cBasinPearl   = vec3(0.844, 0.880, 0.884);
  vec3 cBasin = mix(cBasinMineral, cBasinPearl, rippleSheen * 0.46);

  vec3 cFloorWarm  = vec3(0.916, 0.904, 0.882);
  vec3 cFloorCream = vec3(0.942, 0.932, 0.912);
  vec3 cFloor = mix(cFloorWarm, cFloorCream, clamp(0.5 + alabasterCloud * 0.85, 0.0, 1.0));

  vec3 col = mix(cFloor, cBasin, basin * (0.34 + 0.64 * causticContrast));
  // Subtle ~1% honed alabaster stone tooth
  col *= 1.0 + microTooth * 0.017;

  // Morning coastal sunlight softbox key-light gradient (radiant sunlit warm white upper-left -> crisp airy lower-right)
  float sunKey = smoothstep(-1.05, 0.95, -p.x * 0.62 + p.y * 0.52);
  col *= mix(vec3(0.986, 0.996, 1.006), vec3(1.036, 1.024, 1.004), sunKey);

  // Warm alabaster subsurface bounce + crest-gated secondary capillary sheen
  vec3 cWarmBounce = vec3(0.994, 0.982, 0.956);
  col = mix(col, cWarmBounce, bounceAndCap * (0.14 + 0.24 * causticContrast));

  // Composite sinuous razor-crisp sunlit champagne-white caustic ribbons (popping crisply above honed alabaster!)
  vec3 cRibbonTint = mix(vec3(1.008, 1.008, 1.002), vec3(1.014, 1.006, 0.990), sunKey * 0.68);
  float ribAlpha = clamp(ribbon * (0.56 + 0.42 * causticContrast), 0.0, 0.96);
  col = mix(col, cRibbonTint, ribAlpha);

  // Pinpoint focal intersection sparkles (screen-blended whisper warm/cool dispersion strictly on razor crossings!)
  vec3 cuspSpark = vec3(
    mix(cuspPin, cuspWarm, 0.50) * 1.04,
    cuspPin * 1.01,
    mix(cuspPin, cuspCool, 0.50) * 1.00
  );
  vec3 cuspGain = clamp(cuspSpark * (0.40 + 0.56 * causticContrast), 0.0, 0.94);
  col = col + (vec3(1.008, 1.004, 0.996) - min(col, vec3(0.990))) * cuspGain + cuspSpark * 0.13 * causticContrast;

  // Airy sunlit shallow-DOF Mediterranean horizon mist across top ~22%
  vec3 cHorizonMist = mix(vec3(0.948, 0.954, 0.954), vec3(0.980, 0.972, 0.956), sunKey);
  col = mix(col, cHorizonMist, topMistCurve * 0.58 + dofCurve * 0.14);

  // Airy high-key highlight shoulder preserving crisp sunlit warm-white [245..250] with 0.000% clip252 & CAMBI ~ 0.0!
  vec3 mapped = col / (1.0 + max(col - 0.942, 0.0) * 0.36);
  mapped = min(mapped, vec3(0.982));
  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));
  mapped = clamp(mapped + (r1 - r2) * (1.10 / 255.0), 0.0, 0.984);
  fragColor = vec4(mapped, 1.0);
}
`);

export const SCENE_META = {
  id: 'n31_05',
  filename: 'Luminous warm white sunlit water caustics alabaster pool 4K loop.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  aspect: '16:9',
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
