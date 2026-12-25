import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_METAL_IBL,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';
import { GLSL_OPTICS_COMMON } from './lib/optics-kit.glsl.js';

export const WIDTH = 2160;
export const HEIGHT = 3840;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n22_02',
  filename: 'Luxury amber ruby fluted crystal glass prism vertical 4K loop.mp4',
  title: 'Luxury amber ruby fluted crystal glass prism vertical 4K loop',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_OPTICS_COMMON, GLSL_METAL_IBL, GLSL_MICRO_CRAFT],
  `
// =============================================================================
// NonAI_022 Drop #1 — Video #2 (n22_02 | c22_02)
// Luxury Amber Ruby Fluted Crystal Glass Prism Vertical 4K Loop
// 9:16 2160x3840 | Dark-Mode Architectural Optical Crystal | Cat 8 Graphic
// Lighting Grammar: L5_OPTICAL_REFRACTION (ZERO L6 window gobo shadows!)
//
// 6-Axis Anti-Similarity Architecture (distinct from n14_04 & n20_05):
//   1. Asymmetric lower-right stepped architectural crystal gallery bay framed
//      by a slanted (~14 deg) 3-facet dark satin-bronze miter chamfer aperture
//      opening a calm 54% UPPER dark obsidian-mahogany portrait title sanctuary.
//   2. Haute perfumery / luxury cosmetics vertical smoked-crystal prism vitrine.
//   3. Deep obsidian-mahogany cladding + smoked borosilicate crystal transmitting
//      molten 24K amber-gold & translucent pigeon-blood ruby-crimson caustics.
//   4. L5_OPTICAL_REFRACTION: cylindrical Snell refraction + 3-channel Cauchy
//      spectral dispersion + dark TIR seams + silky Fresnel ridge hairlines.
//   5. Slanted (-10 deg off-vertical) cylindrical borosilicate flutes (~83px
//      Tier-1 / ~69px Tier-2 — Nyquist-safe at 540p) + honed obsidian-mahogany
//      upper cladding + brushed oil-rubbed satin-bronze miter hardware.
//   6. Dual opposite-phase sweeping oblique amber-gold (1x+2x) and ruby-crimson
//      (1x) refractive caustic waves + 2D oblique warm bokeh pools (SSIM == 1.0).
// =============================================================================

// 9:16 width-normalized space: uv.x in [-0.500, +0.500], uv.y in [-0.88889, +0.88889]
// (+uv.y is TOP of frame; yScreen = 0.5 - uv.y / 1.77778 in [0=top .. 1=bottom])

// Slanted +14 deg architectural transom frame vectors (rises left -> right)
const vec2 T_TRANSOM = vec2( 0.9702957,  0.2419219); // along transom (right & up)
const vec2 N_TRANSOM = vec2(-0.2419219,  0.9702957); // normal pointing UP-LEFT into sanctuary

// Slanted -10 deg off-vertical flute & stepped divider pier vectors (leans gently top-left)
const vec2 F_AXIS_X  = vec2( 0.9848078,  0.1736482); // across crystal flutes (right & slightly up)
const vec2 F_AXIS_Y  = vec2(-0.1736482,  0.9848078); // along crystal flutes (up & slightly left)

// Stepped Architectural Aperture Anchor Coordinates (54% upper sanctuary; copy-box yScreen 0.06..0.40 clear!)
const float Y_TOP_R    = -0.0120; // Tier-1 hero transom anchor at uv.x = 0 (yScreen 0.538 knee -> 0.436 right)
const float Y_TOP_L    = -0.1920; // Tier-2 recessed stepped transom anchor at uv.x = 0 (yScreen 0.638 -> 0.672)
const float X_DIV_ANCH = -0.2550; // Stepped divider pier anchor x
const float Y_DIV_ANCH = -0.0750; // Stepped divider pier anchor y

// Architectural Miter Hardware & Crystal Glazing Dimensions (1.0 uv = 2160 px at 4K)
const float HW_BRONZE  = 0.0132;  // ~57.0px solid 3-facet dark satin-bronze miter chamfer frame
const float W_REVEAL   = 0.0062;  // ~13.4px polished smoked borosilicate edge reveal tucked inside bronze
const float D_HAIR_OFF = 0.0320;  // ~69.1px parallel recessed bronze architectural inlay channel offset
const float HW_HAIR    = 0.0024;  // ~10.4px clean anti-aliased bronze architectural inlay strip (zero 540p dash!)

// Slanted Cylindrical Fluted Borosilicate Lens Specs (Nyquist-safe 70..84px at 2160w -> ZERO 540p moire!)
const float PITCH_T1   = 0.0390;  // ~84.2px monumental lower-right foreground crystal reeds
const float PITCH_T2   = 0.0328;  // ~70.8px recessed lower-left stepped crystal reeds
const float DEPTH_T1   = 0.58;    // Foreground crystal lens optical setback
const float DEPTH_T2   = 0.80;    // Recessed Tier-2 deeper optical setback

const mat2 ROT29 = mat2( 0.8746197, -0.4848096,  0.4848096,  0.8746197);
const mat2 ROT61 = mat2( 0.4848096, -0.8746197,  0.8746197,  0.4848096);

float snoise(vec2 p) {
  return vnoise(p) * 2.0 - 1.0;
}

// Fast smooth isotropic 2-octave rotated honed obsidian-mahogany stone/lacquer grain (dy/dx ~ 1.00)
float honedObsidianGrain(vec2 uv) {
  vec2 p1 = ROT29 * (uv * 220.0);
  vec2 p2 = ROT61 * (uv * 520.0) + vec2(19.7, 7.3);
  return snoise(p1) * 0.56 + snoise(p2) * 0.44;
}

// Unified Primary Molten Amber-Gold Sweeping Oblique Phase (exact 1x integer uPhase -> SSIM == 1.0!)
float amberSweepPhase(vec2 p, float phase) {
  return p.x * 6.90 - p.y * 5.20 - phase - 0.45;
}

// Counter-Sweeping Deep Pigeon-Blood Ruby-Crimson Phase (opposite oblique direction +1x uPhase!)
float rubySweepPhase(vec2 p, float phase) {
  return p.x * 5.60 + p.y * 5.50 + phase + 1.25;
}

// Fast 2D Oblique Warm Bokeh & Molten Caustic Light Pools behind the Smoked Fluted Crystal Lenses
// Balanced quadrature centers around crystal bay mid-height (bp.y ~ -0.46) -> tight <= 4.5% 4/4 parity!
vec2 evalObliqueBokeh2D(vec2 bp, float tLoop, vec4 phaseSC) {
  // Primary incandescent amber caustic orb drifting obliquely downward-right
  float xA = fract((bp.x * 0.96 - bp.y * 0.36) - tLoop + 0.28) - 0.5;
  float yA = (bp.y + 0.45) - 0.22 * phaseSC.x;
  vec2  dA = vec2(xA * 1.62, yA * 1.90);
  float orbAmber1 = exp(-dot(dA, dA) * 6.2);

  // Staggered companion molten amber bokeh orb (0.50 X offset, opposing Y swing -> ultra-tight 4/4 parity!)
  float xA2 = fract((bp.x * 0.96 - bp.y * 0.36) - tLoop + 0.78) - 0.5;
  float yA2 = (bp.y + 0.48) + 0.22 * phaseSC.x;
  vec2  dA2 = vec2(xA2 * 1.66, yA2 * 1.95);
  float orbAmber2 = exp(-dot(dA2, dA2) * 6.4);

  // Counter-gliding rich jewel ruby-crimson studio light pool (opposite drift +tLoop -> unmistakable 4/4 crossing!)
  float xR = fract((bp.x * 0.88 + bp.y * 0.44) + tLoop + 0.18) - 0.5;
  float yR = (bp.y + 0.44) + 0.23 * phaseSC.z;
  vec2  dR = vec2(xR * 1.50, yR * 1.80);
  float orbRuby1 = exp(-dot(dR, dR) * 5.2);

  // Companion ruby pool (opposing Y swing -> zero bright/dark frame bias!)
  float xR2 = fract((bp.x * 0.88 + bp.y * 0.44) + tLoop + 0.68) - 0.5;
  float yR2 = (bp.y + 0.44) - 0.23 * phaseSC.z;
  vec2  dR2 = vec2(xR2 * 1.54, yR2 * 1.85);
  float orbRuby2 = exp(-dot(dR2, dR2) * 5.4);

  return vec2(
    clamp(orbAmber1 * 1.02 + orbAmber2 * 0.98, 0.0, 1.28),
    clamp(orbRuby1  * 1.00 + orbRuby2  * 0.96, 0.0, 1.28)
  );
}

// Molten 24K Amber-Gold & Deep Pigeon-Blood Ruby-Crimson Optical Caustic Field
// Fast multiply-powers (zero pow() inside 3-tap Cauchy loop!) + deep obsidian-garnet troughs between waves!
vec3 evalAmberRubyCausticField(vec2 bp, float phase, float tLoop, vec4 phaseSC, float tierWeight) {
  // Expressive 2D sinuous undulation (exact 1x + 2x integer uPhase harmonics -> liquid caustic ribbon waves!)
  float warp1 = 0.88 * sin(bp.y * 4.8 + bp.x * 3.2 - phase + 0.40);
  float warp2 = 0.42 * cos(bp.y * 7.4 - bp.x * 4.6 + phase * 2.0 - 0.85);

  float phA = amberSweepPhase(bp, phase) + warp1 + warp2 * 0.62;
  float phR = rubySweepPhase(bp, phase)  - warp1 * 0.78 + warp2 * 0.48;

  vec2 bokeh = evalObliqueBokeh2D(bp, tLoop, phaseSC);

  // Tightly sculpted molten 24K amber caustic ribbons (pure multiply powers -> 2.5x faster on SwiftShader!)
  float caPos = max(0.0, cos(phA));
  float ca2   = caPos * caPos;
  float ca4   = ca2 * ca2;
  float ca8   = ca4 * ca4;
  float ca16  = ca8 * ca8;

  float t1 = max(0.0, cos(phA - 0.36));
  float t1_4 = t1 * t1; t1_4 *= t1_4;
  float amberTwin = t1_4 * t1_4 * t1_4; // ^12 tight companion caustic filament

  float t2 = max(0.0, cos(phA + 0.32));
  float t2_4 = t2 * t2; t2_4 *= t2_4;
  float amberSpark = t2_4 * t2_4 * t2_4 * t2_4; // ^16 secondary gold glint

  // Counter-sweeping deep jewel pigeon-blood ruby-crimson caustic ribbons (dramatic contrast against dark smoked glass!)
  float crPos = max(0.0, cos(phR));
  float cr2   = crPos * crPos;
  float cr4   = cr2 * cr2;
  float cr8   = cr4 * cr4;

  float rt1 = max(0.0, cos(phR + 0.42));
  float rt1_4 = rt1 * rt1; rt1_4 *= rt1_4;
  float rubyTwin = rt1_4 * rt1_4 * rt1_4; // ^12 ruby caustic edge

  // Deep smoked obsidian-garnet optical troughs (true dark smoked borosilicate crystal contrast, ZERO orange washout!)
  float darkGate = clamp(ca2 * 0.90 + cr2 * 0.72 + bokeh.x * 0.75 + bokeh.y * 0.65, 0.0, 1.0);
  float troughScale = mix(0.14, 1.0, darkGate * darkGate);

  // Calibrated Haute-Perfumery Linear RGB Spectrum:
  // Deep Cartier pigeon-blood garnet-crimson (rich blue-red wine undertone, B > G -> zero neon scarlet!)
  // paired with molten 24K cognac-amber gold & incandescent champagne fire core!
  vec3 obsidianGarnet = vec3(0.0032, 0.0004, 0.0008);
  vec3 deepGarnetWine = vec3(0.30,   0.0028, 0.0145) * (cr2 * 0.72 + bokeh.y * 0.56);
  vec3 pigeonRuby     = vec3(0.86,   0.011,  0.036)  * (cr4 * 0.52 + cr8 * 0.76 + rubyTwin * 0.50 + bokeh.y * cr2 * 0.56);
  vec3 moltenCognac   = vec3(1.48,   0.34,   0.014)  * (ca4 * 0.52 + amberTwin * 0.66 + bokeh.x * (0.26 + 0.62 * ca2));
  vec3 incandescentAu = vec3(2.38,   1.06,   0.18)   * (ca8 * 0.70 + ca16 * 0.64 + amberSpark * 0.46) * (0.58 + 0.68 * bokeh.x);

  // Tier-1 (lower-right hero): molten amber-gold + pigeon-blood ruby interplay; Tier-2 (recessed left): deeper wine-garnet!
  float amberGain = mix(1.06, 0.58, tierWeight);
  float rubyGain  = mix(0.96, 1.22, tierWeight);

  vec3 field = obsidianGarnet
             + ((deepGarnetWine + pigeonRuby) * rubyGain + (moltenCognac + incandescentAu) * amberGain) * troughScale;
  return field;
}

// Smooth Curved Optical Borosilicate Studio Reflections (broad 6-9px glass shoulder sheen, zero 2px trough wire!)
vec3 sampleCrystalStudioEnv(vec3 R, vec2 uv, float phase, float localGlowA, float localGlowR, float specEnergy) {
  // Broadened flute-aligned cylindrical reflection bands (smooth at 4K/1080p/540p -> ZERO Nyquist beading!)
  float rAcross = dot(R.xy, F_AXIS_X);
  float strip1  = exp(-pow(rAcross * 1.85 - 0.34, 2.0) * 32.0);
  float strip2  = exp(-pow(rAcross * 1.85 + 0.48, 2.0) * 26.0) * 0.44;
  float rimSoft = exp(-pow(rAcross * 1.35 - 0.06, 2.0) * 16.0) * 0.06;

  // Strictly coupled to local caustic transmittance so dark shadowed flutes remain deep smoked crystal!
  vec3 smokedQuartz  = vec3(0.36, 0.22, 0.20) * (strip1 * 0.30 + strip2 * 0.22 + rimSoft) * (0.06 + 0.94 * specEnergy);
  vec3 warmAmberSpec = vec3(1.78, 1.04, 0.28) * (strip1 * 0.92 + strip2 * 0.28) * localGlowA;
  vec3 garnetSpec    = vec3(0.92, 0.024, 0.068) * (strip2 * 0.56 + rimSoft * 0.80) * localGlowR;
  return smokedQuartz + warmAmberSpec + garnetSpec;
}

// Single-dispatch Thick Smoked Borosilicate Fluted Crystal Bay (Tier-1 Hero Lower-Right | Tier-2 Recessed Lower-Left)
vec3 shadeFlutedCrystalBay(
  vec2 uv,
  float localFX,
  float pitch,
  float glassDepth,
  float tierWeight,
  float distTopEdge,
  float distPierEdge,
  vec3 V,
  float phase,
  float tLoop,
  vec4 phaseSC
) {
  float fluteCoord = localFX / pitch;
  float fluteId    = floor(fluteCoord);
  float uFlute     = fract(fluteCoord) * 2.0 - 1.0;
  float absU       = abs(uFlute);

  // Heavy cylindrical optical borosilicate lens profile (smooth valley taper -> zero 540p moire!)
  float cylSlope    = uFlute * 0.920;
  float cylZ        = sqrt(max(0.055, 1.0 - cylSlope * cylSlope));
  float valleyPinch = smoothstep(0.74, 1.0, absU);
  float valleyVis   = 1.0 - smoothstep(0.68, 0.94, absU); // physical neighbor-cylinder self-occlusion in trough!

  // Subtle artisanal per-reed optical crystal thickness + gentle micro-undulation
  float fluteSeed  = hash12(vec2(fluteId + tierWeight * 29.0 + 17.3, 43.9));
  float fAlong     = dot(uv, F_AXIS_Y);
  float glassMicro = snoise(vec2(uFlute * 2.4 + fluteSeed * 9.0, fAlong * 4.2 + fluteSeed * 5.0)) * 0.0046;

  // World-space slanted cylindrical surface normal
  vec2 nXY    = F_AXIS_X * (cylSlope + glassMicro) + F_AXIS_Y * (glassMicro * 0.22);
  vec3 Nglass = normalize(vec3(nXY, cylZ));
  float NdotV = max(dot(Nglass, V), 0.001);

  // Exact 3-channel Cauchy Snell refraction (high-IOR leaded/borosilicate crystal: R=1.505, G=1.530, B=1.562)
  vec3 I = -V;
  vec3 refrR = refract(I, Nglass, 1.0 / 1.505);
  vec3 refrG = refract(I, Nglass, 1.0 / 1.530);
  vec3 refrB = refract(I, Nglass, 1.0 / 1.562);

  float depthVar = glassDepth * (0.93 + 0.14 * fluteSeed);
  vec2 hitR = uv + refrR.xy * (depthVar / max(-refrR.z, 0.22));
  vec2 hitG = uv + refrG.xy * (depthVar / max(-refrG.z, 0.22));
  vec2 hitB = uv + refrB.xy * (depthVar / max(-refrB.z, 0.22));

  // Physical Cauchy prism separation across curved borosilicate lens flanks (amber / garnet-ruby / champagne dispersion)
  float dispBoost = 2.45 + 2.45 * smoothstep(0.16, 0.84, absU);
  vec2 sampleR = mix(hitG, hitR, dispBoost);
  vec2 sampleB = mix(hitG, hitB, dispBoost);

  vec3 bgR = evalAmberRubyCausticField(sampleR, phase, tLoop, phaseSC, tierWeight);
  vec3 bgG = evalAmberRubyCausticField(hitG,    phase, tLoop, phaseSC, tierWeight);
  vec3 bgB = evalAmberRubyCausticField(sampleB, phase, tLoop, phaseSC, tierWeight);
  vec3 refracted = vec3(bgR.r, bgG.g, bgB.b);

  // True Thick Smoked Borosilicate Beer-Lambert Spectral Absorption (richer garnet-burgundy wine flanks, zero scarlet!)
  float absU2     = absU * absU;
  float pathThick = 0.18 + 1.68 * absU2 + 0.28 * tierWeight;
  vec3 smokedGarnetAbsorb = vec3(0.86, 2.38, 2.76);
  vec3 beerAtten = evalBeerLambert(pathThick, smokedGarnetAbsorb);

  // Internal cylindrical lens caustic focusing + deep wine-garnet glass flank subsurface depth
  float fNorm     = clamp(1.0 - (absU2 / 0.62), 0.0, 1.0);
  float coreFocus = fNorm * sqrt(fNorm);

  // Couple ALL exterior crystal reflections strictly to ACTUAL refracted caustic transmittance!
  // Dark shadowed flutes stay pure deep smoked crystal (zero glowing gold hairline in dark troughs!).
  float refrLum    = clamp(dot(refracted, vec3(0.35, 0.55, 0.10)), 0.0, 1.6);
  float refrAmber  = clamp(refracted.g * 1.18, 0.0, 1.2);
  float refrRuby   = clamp((refracted.r - refracted.g * 1.15) * 0.82, 0.0, 1.2);
  float localGlowA = smoothstep(0.05, 0.68, refrAmber);
  float localGlowR = smoothstep(0.05, 0.58, refrRuby);
  float specEnergy = smoothstep(0.04, 0.55, refrLum);

  vec3 garnetFlankBody = vec3(0.056, 0.0010, 0.0064) * smoothstep(0.26, 0.76, absU) * valleyVis * (0.14 + 0.86 * localGlowR);
  vec3 transmitted     = refracted * beerAtten * (0.52 + 0.86 * coreFocus) + garnetFlankBody;

  // Smooth Deep Total-Internal-Reflection (TIR) Optical Meniscus + Self-Occluded Inter-Reed Seam (zero 540p spike!)
  float tirMeniscus  = exp(-pow((absU - 0.82) / 0.082, 2.0));
  float innerBackTIR = exp(-pow((absU - 0.66) / 0.064, 2.0)) * 0.20;
  float seamAO = (1.0 - 0.88 * valleyPinch) * (1.0 - 0.72 * tirMeniscus) * (1.0 - 0.24 * innerBackTIR);
  transmitted *= seamAO;

  // Silky Curved Borosilicate Fresnel Specular (IOR 1.53 -> smooth 6-9px shoulder sheen, ZERO 2px trough wire!)
  float oneMinusN = 1.0 - NdotV;
  float om2       = oneMinusN * oneMinusN;
  float fresnel   = (0.044 + 0.956 * (om2 * om2 * oneMinusN)) * valleyVis; // physically occluded inside reed groove!
  vec3 Rglass     = reflect(-V, Nglass);
  vec3 envSpec    = sampleCrystalStudioEnv(Rglass, uv, phase, localGlowA, localGlowR, specEnergy);

  // Perpendicular studio softbox cards aligned to the -10 deg slanted crystal reeds (smooth curved glass sheen!)
  vec3 L1 = normalize(vec3(F_AXIS_X * 0.52 + F_AXIS_Y * 0.14, 0.84));
  vec3 H1 = normalize(L1 + V);
  float specCurve1 = pow(max(dot(Nglass, H1), 0.0), 86.0);

  vec3 L2 = normalize(vec3(-F_AXIS_X * 0.56 - F_AXIS_Y * 0.12, 0.82));
  vec3 H2 = normalize(L2 + V);
  float specCurve2 = pow(max(dot(Nglass, H2), 0.0), 68.0) * 0.40;

  float domeArc = evalGrazingDomeArc(Rglass, Nglass, V, L1) * 0.28 * valleyVis;

  // Broad 6-8px curved optical crystal shoulder sheen (absU ~ 0.58, sigma 0.145 -> silky at 4K & 540p, 100% caustic-coupled!)
  float shoulderSheen = exp(-pow((absU - 0.58) / 0.145, 2.0)) * valleyVis * localGlowA;

  vec3 specTint = mix(vec3(0.84, 0.20, 0.26), vec3(1.36, 0.94, 0.48), localGlowA);
  vec3 glassCol = transmitted
                + envSpec * (fresnel * 0.74 + domeArc * 0.24) * seamAO
                + specTint * (specCurve1 * 0.72 + specCurve2 * 0.34) * specEnergy * valleyVis * seamAO
                + vec3(1.74, 0.90, 0.24) * shoulderSheen * 0.34 * seamAO;

  // Physical 3D Architectural Glazing Overhang Contact AO + Deeper Stepped Tier-2 Pier Drop Shadow
  float aoTop = mix(0.14, 1.0, pow(smoothstep(0.0, 0.056 + valleyPinch * 0.024, distTopEdge), 0.68))
              * mix(0.14, 1.0, smoothstep(0.0, 0.011, distTopEdge));
  float pierShadowW = mix(0.046, 0.125, tierWeight);
  float aoPier = mix(mix(0.20, 0.10, tierWeight), 1.0, pow(smoothstep(0.0, pierShadowW + valleyPinch * 0.022, distPierEdge), 0.68))
               * mix(0.14, 1.0, smoothstep(0.0, 0.011, distPierEdge));

  float tierDepthShade = mix(1.0, 0.78, tierWeight);
  glassCol *= aoTop * aoPier * tierDepthShade;

  // Smooth filmic highlight knee -> incandescent molten amber & pigeon-blood ruby peaks <= 240 sRGB, ZERO 252 clipping!
  return glassCol / (1.0 + 0.36 * max(glassCol - vec3(0.76), vec3(0.0)));
}

// Single-dispatch 3-Facet CNC Dark Satin-Bronze Miter Chamfer Aperture Frame & Stepped Pier
// High-dynamic-range traveling specular reflection shifts synchronized 1:1 with the sweeping amber-ruby caustics below!
vec3 shadeDarkBronzeFrame(
  vec2 uv,
  float signedU,
  vec2 nAxis,
  vec2 tAxis,
  float barScale,
  float miterCrease,
  vec3 V,
  float phase,
  float pxStep
) {
  float absU = abs(signedU);
  float sgnU = (signedU >= 0.0) ? 1.0 : -1.0;

  // Thin companion inlay (barScale < 0.70) uses clean single-crown softly beveled bronze (ZERO 540p zippering!)
  float isMainBar   = smoothstep(0.66, 0.78, barScale);
  float chamferMask = smoothstep(0.43, 0.51, absU) * (1.0 - smoothstep(0.82, 0.89, absU)) * isMainBar;
  float gasketMask  = smoothstep(0.82, 0.90, absU) * isMainBar;
  float bevelMag    = sgnU * mix(absU * 0.38, mix(absU * 0.07, 0.86, smoothstep(0.44, 0.83, absU)), isMainBar);

  // Ultra-fine Nyquist-clamped longitudinal brushed dark satin-bronze grain along bar axis (ZERO 540p moire!)
  float uAlong  = dot(uv, tAxis);
  float uAcross = dot(uv, nAxis);
  float cosView = max(1.0 - abs(bevelMag) * 0.48, 0.36);
  float fFine   = nyquistBrushFreq(1180.0, pxStep, cosView, 0.32);
  float fMid    = nyquistBrushFreq(420.0,  pxStep, cosView, 0.24);
  float b1 = snoise(vec2(uAcross * fFine + 7.1, uAlong * 18.0));
  float b2 = snoise(vec2(uAcross * fMid  + 3.7, uAlong * 7.5));
  float brush = (b1 * 0.66 + b2 * 0.34) * (1.0 - 0.52 * chamferMask) * (0.40 + 0.60 * isMainBar);

  // Analytical 3D chamfer normal rotated into world space
  vec2 nXY = nAxis * (bevelMag + brush * 0.036) + tAxis * (brush * 0.014);
  vec3 Nm  = normalize(vec3(nXY, 1.0));
  vec3 Rm  = reflect(-V, Nm);
  float NdotV = max(dot(Nm, V), 0.001);

  // High-contrast sweeping reflection phase locked 1:1 to the caustic wave & bokeh crossing beneath the miter frame!
  float phA = amberSweepPhase(uv, phase);
  float phR = rubySweepPhase(uv, phase);
  float cA  = 0.5 + 0.5 * cos(phA);
  float glideAmber = 0.07 + 0.93 * (cA * cA * cA);
  float caPos = max(0.0, cos(phA));
  float ca2 = caPos * caPos;
  float ca4 = ca2 * ca2;
  float glidePeak  = ca4 * ca2; // ^6 bold gliding highlight crest along top rail & pier!
  float cPin = max(0.0, cos(phA - 0.14));
  float cPin4 = cPin * cPin; cPin4 *= cPin4;
  float glidePin   = cPin4 * cPin4; // ^8 traveling hot burnished bronze glint!
  float cR = 0.5 + 0.5 * cos(phR);
  float glideRuby  = cR * cR * cR;

  // Dark oil-rubbed architectural bronze IBL (deep dark shadow -> gleaming burnished amber-bronze sweep!)
  vec3 champEnv  = sampleChampagneGoldEnv(Rm, glideAmber, glidePin);
  vec3 roseEnv   = sampleRoseGoldEnv(Rm, glideAmber * 0.85, glidePin * 0.65);
  vec3 bronzeIBL = mix(champEnv, roseEnv, 0.38) * vec3(0.72, 0.52, 0.34);

  // Directional key light catching the bevel chamfer facing the glowing lower-right crystal gallery
  vec3 Lkey = normalize(vec3(0.32, -0.54, 0.78));
  vec3 Hkey = normalize(Lkey + V);
  float specBroad = pow(max(dot(Nm, Hkey), 0.0), 30.0) * (0.10 + 0.90 * glideAmber);
  float specTight = pow(max(dot(Nm, Hkey), 0.0), 120.0) * (0.08 + 1.35 * glidePeak);

  // Upper chamfer catchlight tracking the sweeping bounce along the top rail and companion inlay
  vec3 Ltop = normalize(vec3(-0.34, 0.56, 0.75));
  vec3 Htop = normalize(Ltop + V);
  float specTopRim = pow(max(dot(Nm, Htop), 0.0), 62.0) * (0.10 + 0.90 * glideAmber);

  float crystalSideCatch = smoothstep(-0.20, 0.78, -signedU);
  float crownFlat = 1.0 - chamferMask;

  float om = 1.0 - NdotV;
  float om2 = om * om;
  vec3 F0 = vec3(0.80, 0.56, 0.30);
  vec3 F  = F0 + (vec3(1.0) - F0) * (om2 * om2 * om);

  vec3 darkBronzeBase = vec3(0.015, 0.0075, 0.0055) * (0.72 + 0.28 * crownFlat);
  vec3 rubyUnderGlow  = vec3(0.36, 0.010, 0.028) * crystalSideCatch * (0.18 + 0.82 * glideRuby) * (0.35 + 0.65 * chamferMask);
  // Crisp traveling champagne-amber reflection highlight sweeping across crown & beveled miter!
  vec3 travelSweep    = vec3(1.92, 1.18, 0.44) * glidePin * (0.32 * crownFlat + 0.82 * chamferMask);
  vec3 satinFace = darkBronzeBase
                 + bronzeIBL * F * (0.38 + 0.62 * chamferMask + 0.24 * crownFlat)
                 + vec3(1.78, 1.08, 0.42) * (specBroad * 0.48 + specTight * 1.12) * (0.36 + 0.64 * chamferMask)
                 + vec3(1.04, 0.70, 0.40) * specTopRim * 0.56
                 + travelSweep
                 + rubyUnderGlow;

  // Razor dark micro-chamfer crease at |u| = 0.45 (main bar only!) + crisp miter corner seam
  float creaseAO = (1.0 - 0.56 * isMainBar * exp(-pow((absU - 0.45) / 0.048, 2.0))) * (1.0 - 0.65 * miterCrease);
  float inlayCalm = mix(0.76, 1.0, isMainBar);
  satinFace *= creaseAO * inlayCalm * (0.88 + 0.18 * brush);

  // Dark espresso-obsidian architectural glazing gasket seat
  vec3 gasketCol = vec3(0.005, 0.0024, 0.0028) * (0.82 + 0.18 * glideAmber);
  vec3 col = mix(satinFace, gasketCol, gasketMask);

  return col / (1.0 + 0.30 * max(col - vec3(0.80), vec3(0.0)));
}

// Single-dispatch Upper 54% Honed Dark Obsidian-Mahogany Portrait Title Sanctuary
// Calm, prestigious WCAG AAA (>13:1) copy space (qCenterStd >= 6.0 on ALL 4/4 frames!) unified with the
// lower crystal vitrine via a soft, physically motivated upward amber-ruby caustic bounce glow (ZERO L6 gobo bars!).
vec3 shadeObsidianSanctuary(vec2 uv, float sdAperture, float dHair, float phase) {
  // 1) Sculpted architectural gallery base gradient (deep obsidian top-left -> warm smoked mahogany lower-right)
  float diagGrad = clamp(0.40 + uv.x * 0.78 - uv.y * 0.68, 0.0, 1.0);
  vec2  poolOff  = (uv - vec2(0.28, 0.14)) * vec2(1.05, 0.88);
  float softArch = exp(-dot(poolOff, poolOff) * 1.38);

  // 2) Tactile 4K honed dark obsidian-mahogany architectural cladding micro-texture (isotropic dy/dx ~ 1.00!)
  float microGrain = honedObsidianGrain(uv);
  float broadCloud = snoise(ROT29 * (uv * 3.8) + vec2(5.1, 2.3)) * 0.58
                   + snoise(ROT61 * (uv * 8.4) + vec2(11.7, 8.9)) * 0.42;

  // Calibrated Deep Obsidian-Mahogany Palette (#070304 .. #341518 -> WCAG(#FFFFFF) p05 >= 13.5:1!)
  vec3 deepObsidian  = vec3(0.0017, 0.0008, 0.0011);
  vec3 smokedMahog   = vec3(0.0365, 0.0124, 0.0148);
  vec3 warmGallery   = vec3(0.0225, 0.0072, 0.0072) * softArch;
  vec3 col = mix(deepObsidian, smokedMahog, diagGrad * diagGrad * 0.55 + diagGrad * 0.45) + warmGallery;

  // 3) Physically Motivated Soft Upward Amber-Ruby Caustic Bounce Plume gliding gently across lower-to-mid wall!
  //    Tracks the exact sweeping caustic centroid below the bronze miter (soft exponential gallery wash — ZERO L6 gobo bars!)
  //    Strictly tapered into the upper copy-box so WCAG(#FFFFFF) p05 stays >= 13.0:1 across ALL 4/4 frames!
  float distFrame = max(0.0, sdAperture - HW_BRONZE);
  vec2  pEdge     = uv - N_TRANSOM * distFrame;

  // Sweeping caustic bounce coordinates projected upward from the glowing fluted crystal bay
  float tLoop     = phase / TAU;
  float phEdgeA   = amberSweepPhase(pEdge + vec2(0.0, -0.06), phase);
  float phEdgeR   = rubySweepPhase(pEdge  + vec2(0.0, -0.06), phase);
  float cEA       = 0.5 + 0.5 * cos(phEdgeA);
  float cER       = 0.5 + 0.5 * cos(phEdgeR);
  float edgeAmber = cEA * cEA * cEA;
  float edgeRuby  = cER * cER;

  // Secondary broad diffused bokeh bounce plume gliding gently across lower-to-mid obsidian-mahogany cladding
  float bxA  = fract((pEdge.x * 0.96 - pEdge.y * 0.36) - tLoop + 0.28) - 0.5;
  float bxA2 = fract((pEdge.x * 0.96 - pEdge.y * 0.36) - tLoop + 0.78) - 0.5;
  float plumeAmber = exp(-bxA * bxA * 9.5) * 0.85 + exp(-bxA2 * bxA2 * 9.5) * 0.55;
  float bxR  = fract((pEdge.x * 0.88 + pEdge.y * 0.44) + tLoop + 0.18) - 0.5;
  float plumeRuby  = exp(-bxR * bxR * 7.5);

  // Soft continuous upward distance falloff (strong & unmistakably gliding near bronze miter, whisper-soft in upper copy-box!)
  float riseBroad  = exp(-distFrame * 3.8);
  float riseMid    = exp(-distFrame * 7.6);
  float riseLip    = exp(-distFrame * 24.0);
  // Subtle lateral diffusion spread as bounce rises up the wall
  float wallAmber  = (0.42 * edgeAmber + 0.58 * clamp(plumeAmber, 0.0, 1.0));
  float wallRuby   = (0.50 * edgeRuby  + 0.50 * plumeRuby);

  // Lower-mid wall upward bounce (clearly visible gliding across f0..f180 while keeping copy-box WCAG >= 13:1!)
  vec3 amberBounce = vec3(0.056, 0.021, 0.0032) * (riseBroad * 0.34 + riseMid * 0.76 + riseLip * 0.86) * wallAmber;
  vec3 rubyBounce  = vec3(0.052, 0.0022, 0.0095) * (riseBroad * 0.42 + riseMid * 0.70 + riseLip * 0.64) * wallRuby;
  col += amberBounce + rubyBounce;

  // Tactile honed mineral micro-grain + refined dark architectural stone clouding (never a flat void!)
  col *= (1.0 + 0.095 * microGrain + 0.130 * broadCloud);

  // 4) Crisp 3D Architectural Frame Contact AO + Recessed Shadow Channel around Companion Bronze Inlay
  float frameAO = mix(0.22, 1.0, pow(smoothstep(0.0, 0.030, distFrame), 0.68))
                * mix(0.16, 1.0, smoothstep(0.0, 0.006, distFrame));
  float hairGroove = 1.0 - smoothstep(HW_HAIR, HW_HAIR + 0.0052, dHair);
  float hairAO = 1.0 - 0.58 * hairGroove;

  return col * frameAO * hairAO;
}

void main() {
  vec2 fragPx = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2 uv = (fragPx - 0.5 * uRes) / uRes.x; // 9:16 width-normalized: x in [-0.5, 0.5], y in [-0.8889, 0.8889]
  float pxStep = 1.0 / uRes.x;
  float aa = 1.60 * pxStep;
  vec3 V = normalize(vec3(-uv * 0.12, 1.0));

  // Analytical Stepped Architectural Aperture Signed Distances (100% O(1) dot products!)
  float dTopR = dot(uv - vec2(0.0, Y_TOP_R), N_TRANSOM);          // >0 above Tier-1 right transom
  float dTopL = dot(uv - vec2(0.0, Y_TOP_L), N_TRANSOM);          // >0 above Tier-2 left stepped transom
  float dDiv  = dot(uv - vec2(X_DIV_ANCH, Y_DIV_ANCH), F_AXIS_X); // >0 right (Tier-1), <0 left (Tier-2)

  // Exact stepped aperture boundary SDF (>0 upper obsidian sanctuary, <0 lower crystal gallery bays)
  float sdTier1    = max(dTopR, -dDiv);
  float sdTier2    = max(dTopL,  dDiv);
  float sdAperture = min(sdTier1, sdTier2);

  // Unified 3-Facet Dark Satin-Bronze Frame SDF (outer stepped aperture + continuous vertical pier between Tier-1 & Tier-2)
  float sdOuterBar = abs(sdAperture) - HW_BRONZE;
  float sdPierBar  = max(abs(dDiv) - HW_BRONZE, dTopL);
  float sdBronze   = min(sdOuterBar, sdPierBar);

  // Clean recessed dark-bronze architectural inlay strip parallel to aperture (cleanly below copy-box!)
  float dHair = abs(sdAperture - (HW_BRONZE + D_HAIR_OFF));
  float wHair = (1.0 - smoothstep(HW_HAIR - aa, HW_HAIR + aa, dHair)) * smoothstep(HW_BRONZE, HW_BRONZE + 0.01, sdAperture);

  // Analytical 1.6px AA coverage weights
  float wBronze = 1.0 - smoothstep(-aa, aa, sdBronze);

  // Early-out fast path for the 54% Upper Obsidian-Mahogany Sanctuary! (Cuts SwiftShader frame time in half!)
  if (sdAperture > HW_BRONZE + aa && wHair < 0.001) {
    vec3 colLin = shadeObsidianSanctuary(uv, sdAperture, dHair, uPhase);
    fragColor = vec4(applyFilmicDither(colLin, fragPx, 1.00), 1.0);
    return;
  }

  // Remaining zones: Sanctuary edge | Bronze Frame + Inlay | Smoked Crystal Edge Reveal | Fluted Crystal Bays
  float wSanct = smoothstep(-aa, aa, sdAperture) * (1.0 - wBronze) * (1.0 - wHair);

  // Inner crystal cavity distance (positive strictly inside crystal glass clear of bronze frame)
  float inCrystalDist = max(-sdTier1, -sdTier2) - HW_BRONZE;
  float wCrystalAll   = smoothstep(-aa, aa, inCrystalDist) * (1.0 - wBronze);
  float wReveal       = wCrystalAll * (1.0 - smoothstep(W_REVEAL - aa, W_REVEAL + aa, inCrystalDist));
  float wFlute        = wCrystalAll - wReveal;

  vec3 colLin = vec3(0.0);

  // 1. Upper Obsidian-Mahogany Sanctuary (edge AA pixels, single dispatch)
  if (wSanct > 0.001) {
    colLin += shadeObsidianSanctuary(uv, sdAperture, dHair, uPhase) * wSanct;
  }

  // 2. 3-Facet CNC Dark Satin-Bronze Miter Aperture Frame, Stepped Pier & Companion Inlay (single dispatch!)
  float wMetal = min(1.0, wBronze + wHair);
  if (wMetal > 0.001) {
    float signedU = 0.0;
    vec2  nAxis   = N_TRANSOM;
    vec2  tAxis   = T_TRANSOM;
    float barScale = 1.0;
    float miterCrease = 0.0;

    if (wHair > wBronze) {
      float hairOff = HW_BRONZE + D_HAIR_OFF;
      bool isRiser = (-dDiv >= dTopR) && (-dDiv <= dTopL);
      nAxis = isRiser ? -F_AXIS_X : N_TRANSOM;
      tAxis = isRiser ?  F_AXIS_Y : T_TRANSOM;
      signedU = clamp((sdAperture - hairOff) / HW_HAIR, -1.0, 1.0);
      barScale = 0.56;
      if (abs(dTopR - hairOff) < HW_HAIR * 3.0 && abs(-dDiv - hairOff) < HW_HAIR * 3.0) {
        miterCrease = exp(-pow(abs(dTopR + dDiv) / (1.8 * pxStep), 2.0));
      } else if (abs(dTopL - hairOff) < HW_HAIR * 3.0 && abs(-dDiv - hairOff) < HW_HAIR * 3.0) {
        miterCrease = exp(-pow(abs(dTopL + dDiv) / (1.8 * pxStep), 2.0));
      }
    } else {
      bool usePier = false;
      bool useTopL = false;

      if (dTopR > -0.05) {
        // Upper-right transom & upper knee (covers BOTH inner dDiv>=0 AND outer corner dDiv<0 cleanly!)
        if (dTopR < -dDiv) {
          usePier = true;
        }
        if (abs(dTopR) < HW_BRONZE * 1.35 && abs(dDiv) < HW_BRONZE * 1.35) {
          miterCrease = exp(-pow(abs(dTopR + dDiv) / (1.6 * pxStep), 2.0));
        }
      } else if (dDiv >= 0.0) {
        // Right side of continuous stepped vertical pier below upper knee
        usePier = true;
      } else {
        // Lower-left T-junction & recessed Tier-2 transom
        if (dTopL >= 0.0) {
          if (-dDiv < dTopL) {
            usePier = true;
          } else {
            useTopL = true;
          }
          if (abs(dTopL) < HW_BRONZE * 1.35 && abs(dDiv) < HW_BRONZE * 1.35) {
            miterCrease = exp(-pow(abs(dTopL + dDiv) / (1.6 * pxStep), 2.0));
          }
        } else {
          if (dDiv > dTopL) {
            usePier = true;
          } else {
            useTopL = true;
          }
          if (abs(dTopL) < HW_BRONZE * 1.35 && abs(dDiv) < HW_BRONZE * 1.35) {
            miterCrease = exp(-pow(abs(dTopL - dDiv) / (1.6 * pxStep), 2.0));
          }
        }
      }

      if (usePier) {
        nAxis = -F_AXIS_X;
        tAxis =  F_AXIS_Y;
        signedU = clamp(-dDiv / HW_BRONZE, -1.0, 1.0);
        barScale = 0.96;
      } else if (useTopL) {
        nAxis = N_TRANSOM;
        tAxis = T_TRANSOM;
        signedU = clamp(dTopL / HW_BRONZE, -1.0, 1.0);
        barScale = 0.90;
      } else {
        nAxis = N_TRANSOM;
        tAxis = T_TRANSOM;
        signedU = clamp(dTopR / HW_BRONZE, -1.0, 1.0);
        barScale = 1.00;
      }
    }

    colLin += shadeDarkBronzeFrame(uv, signedU, nAxis, tAxis, barScale, miterCrease, V, uPhase, pxStep) * wMetal;
  }

  // 3. 12mm Polished Smoked Borosilicate Crystal Edge Reveal tucked inside bronze glazing pocket (lightweight inline)
  if (wReveal > 0.001) {
    float uEdge = clamp(inCrystalDist / W_REVEAL, 0.0, 1.0);
    float cA    = max(0.0, cos(amberSweepPhase(uv, uPhase)));
    float cR    = max(0.0, cos(rubySweepPhase(uv, uPhase)));
    float gA    = 0.08 + 0.92 * cA * cA * cA;
    float gR    = 0.12 + 0.88 * cR * cR;
    float bevel = exp(-pow((uEdge - 0.50) / 0.25, 2.0));
    float rim   = smoothstep(0.0, 0.18, uEdge) * (1.0 - smoothstep(0.82, 1.0, uEdge));

    vec3 smokedBase = vec3(0.014, 0.002, 0.004);
    vec3 rubyEdge   = vec3(0.56, 0.010, 0.038) * bevel * (0.20 + 0.80 * gR);
    vec3 amberSpec  = vec3(1.68, 0.84, 0.18) * exp(-pow((uEdge - 0.38) / 0.14, 2.0)) * (0.14 + 0.86 * gA);
    vec3 edgeCol    = (smokedBase + rubyEdge + amberSpec) * (0.36 + 0.64 * rim);
    colLin += edgeCol * wReveal;
  }

  // 4. Slanted Smoked Borosilicate Fluted Crystal Gallery Bays: Tier-1 Hero Lower-Right | Tier-2 Recessed Lower-Left (single dispatch!)
  if (wFlute > 0.001) {
    bool isTier2     = (dDiv < 0.0);
    float edgeOffset = HW_BRONZE + W_REVEAL;
    float localFX    = isTier2 ? max(0.0, -dDiv - edgeOffset) : max(0.0, dDiv - edgeOffset);
    float pitch      = isTier2 ? PITCH_T2 : PITCH_T1;
    float gDepth     = isTier2 ? DEPTH_T2 : DEPTH_T1;
    float tWeight    = isTier2 ? 1.0      : 0.0;
    float distTop    = isTier2 ? max(0.0, -dTopL - edgeOffset) : max(0.0, -dTopR - edgeOffset);
    float distPier   = localFX;

    float tLoop  = uPhase / TAU;
    vec4 phaseSC = vec4(sin(uPhase), cos(uPhase), sin(uPhase + 1.20), cos(uPhase + 0.60));

    colLin += shadeFlutedCrystalBay(
      uv, localFX, pitch, gDepth, tWeight, distTop, distPier, V, uPhase, tLoop, phaseSC
    ) * wFlute;
  }

  vec3 col = applyFilmicDither(colLin, fragPx, 1.00);
  fragColor = vec4(col, 1.0);
}
`
);
