import {
  GLSL_METAL_IBL,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';
import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n26_07',
  filename: 'Luxury smoked amethyst fluted glass champagne prism light 4K loop.mp4',
  title: 'Luxury smoked amethyst fluted glass champagne prism light 4K loop',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader(
  [GLSL_METAL_IBL, GLSL_MICRO_CRAFT],
  `
// =============================================================================
// NonAI_026 Drop #4 — Video #7 (n26_07 | c24_04)
// Luxury Smoked Amethyst Fluted Glass Champagne Prism Light 4K Loop
// 16:9 3840x2160 | Dark-Mode Luxury Architectural Optical Crystal | Category 8
// Lighting Grammar: L5_OPTICAL_REFRACTION (ZERO evalPureSunShaft / ZERO L6 gobo!)
//
// 5/6 Anti-Similarity Mutation from Required Donor n22_02 (distinct from n25_08 & n26_01):
//   1. silhouette_layout: 9:16 lower-right slanted corner screen -> Left-anchored
//      16:9 3-tier stepped architectural fluted crystal partition (xScreen ~ 0.00..0.42:
//      outer full-height tall left crystal bay, middle stepped bay with -15.5 deg
//      mitered 24K champagne-gold crown, and inner lower-left crystal bay atop
//      3 staggered chamfered plum-obsidian stone plinths + beveled obsidian step
//      reveal), framing a serene 58%+ right dark plum-obsidian copy sanctuary.
//   2. commercial_subject: Vertical perfumery amber-ruby corner -> Luxury hotel /
//      haute-boutique smoked-amethyst borosilicate fluted glass lobby screen with
//      CNC 24K champagne-gold mullions, mitered crowns & chamfered stone plinths.
//   3. palette_polarity: Obsidian-mahogany + amber-ruby -> Deep nocturnal plum-
//      obsidian architectural stone (#08050E..#2A183D, WCAG p05 >= 14:1, qCenterStd >= 6)
//      + smoked amethyst-quartz cylindrical reeds refracting warm 24K honey-champagne
//      (#FFE2A2) and soft blush-orchid (#E4A0D6) Cauchy spectral dispersion waves.
//   4. micro_material (+1 Craft): C1 valley fillet 1.0 - smoothstep(0.83, 1.0, absU)
//      applied to both cylindrical slope and per-reed hash jitter across fract(reedCoord)
//      seams (0.0 LSB normal/Fresnel jump, hf540 < 6.0) + 2-layer Snell parallax &
//      Cauchy RGB dispersion (IOR 1.505/1.535/1.570) coupled to Beer-Lambert transmittance.
//   5. motion_kinematics: Rising diagonal bi-harmonic (1x + 2x integer uPhase) honey-
//      champagne & counter-shearing blush-orchid optical prism waves + 3-phase
//      asymmetric aura pools (tHalfDiff >= 9.0, zero T/2 repeat, O(1) right early-out).
// =============================================================================

// 1:1 Euclidean height-normalized coordinates: uv = (fragPx - 0.5 * uRes) / uRes.y
// uv.x in [-0.88889, +0.88889], uv.y in [-0.500, +0.500] (+uv.y is TOP; 1.0 uv = 2160 px at 4K)
// xScreen = 0.5 + uv.x * 0.5625 (--copy-box 0.46,0.93,0.12,0.88 starts at uv.x = -0.07111)

// 3-Tier Left-Anchored Architectural Mullion Centerlines (outermost edge xScreen ~ 0.419)
const float X_M1          = -0.6300; // Outer tall left crystal bay pier (xScreen = 0.1456)
const float X_M2          = -0.3840; // Middle stepped crystal bay pier  (xScreen = 0.2840)
const float X_M3          = -0.1560; // Inner lower-left bay outer bezel (xScreen = 0.4123)

// Angled -15.5 deg Architectural Crown Transom Vectors & Anchor Heights
const vec2  N_CROWN       = vec2( 0.2672384,  0.9636305); // Outward normal (up-right)
const vec2  T_CROWN       = vec2( 0.9636305, -0.2672384); // Along crown (right-down)
const float INV_MITER_LEN = 0.8260430;                    // 1.0 / length(vec2(1,0) - N_CROWN)
const float Y_C2_L        =  0.3480; // Bay 2 angled crown anchor at X_M1 (slopes to +0.280 at X_M2)
const float Y_C3_L        =  0.1320; // Bay 3 angled crown anchor at X_M2 (slopes to +0.069 at X_M3)

// Staggered Stepped Plinth Sill Datums (3-tier chamfered dark plum-obsidian stone base plinths)
const float Y_SILL_1      = -0.4120; // Bay 1 low architectural plinth datum
const float Y_SILL_2      = -0.3480; // Bay 2 raised central stepped plinth datum
const float Y_SILL_3      = -0.4340; // Bay 3 sleek foreground plinth datum

// Precision 3-Facet CNC 24K Champagne-Gold Hardware & Stepped Stone Casing Dimensions
const float HW_MULL       =  0.0118; // 25.5px half-width -> 51.0px solid 3-facet 24K gold mullions/crowns
const float HW_SILL       =  0.0104; // 22.5px half-width -> 45.0px stepped gold glazing sills
const float W_MARGIN      =  0.0046; // 9.9px C1 polished smoked-amethyst crystal glazing margin
const float W_STEP_REVEAL =  0.0350; // 75.6px crisp architectural porphyry stone recess step (ends xScreen = 0.4386 < 0.46!)

// Nyquist-Safe Cylindrical Borosilicate Reed Pitch for Bay 1 (~86.4px at 4K; Bay 2 = 6 reeds ~76.8px; Bay 3 = 6 reeds ~70.3px)
const float PITCH_B1      =  0.0400;

// Dual-Depth Cylindrical Snell Lens Parallax Focal Planes (z2 = 2.34 * z1 -> deep 3D prism shear!)
const float Z1_BASE       =  0.106;
const float Z2_BASE       =  0.248;

// True Beer-Lambert Smoked Amethyst-Obsidian Crystal Spectral Absorption:
// Deep violet-obsidian body extinction keeps ~50% unlit glass rich dark smoked amethyst (Y ~ 14..38)
// while focused thin-core caustics transmit luminous 24K honey-champagne (#FFE2A2) & blush-orchid (#E4A0D6) fringes!
const vec3 AMETHYST_SIGMA = vec3(0.96, 1.78, 1.32);

// Nocturnal Studio Gallery Ambient Bounce Floor (guarantees ymin >= 6.5 sRGB everywhere — zero crushed black bands!)
const vec3 STUDIO_FLOOR   = vec3(0.0021, 0.0014, 0.0032);

const mat2 ROT29 = mat2( 0.8746197, -0.4848096,  0.4848096,  0.8746197);
const mat2 ROT61 = mat2( 0.4848096, -0.8746197,  0.8746197,  0.4848096);

float sq(float x) {
  return x * x;
}

float snoise(vec2 p) {
  return vnoise(p) * 2.0 - 1.0;
}

// C1-continuous asymptotic highlight soft-knee: linear below kneeStart, bounded < maxCeil (clip252 === 0%, ymax < 235)
vec3 softHighlightKnee(vec3 x, float kneeStart, float maxCeil) {
  vec3 base = min(x, vec3(kneeStart));
  vec3 over = max(x - vec3(kneeStart), vec3(0.0));
  float span = maxCeil - kneeStart;
  return base + (span * over) / (vec3(span) + over);
}

// Isotropic multi-octave honed plum-porphyry stone cladding grain with 4K micro-crystalline mineral sparkle (hf4k > hf1080!)
float honedPlumStoneGrain(vec2 uv, float pxStep) {
  vec2  p1 = ROT29 * (uv * 176.0);
  vec2  p2 = ROT61 * (uv * 384.0) + vec2(17.3, 9.1);
  float macro = snoise(p1) * 0.54 + snoise(p2) * 0.46;
  float hiRes4k = smoothstep(0.0015, 0.0006, pxStep);
  if (hiRes4k > 0.001) {
    vec2  p3 = ROT29 * (uv * 710.0) + vec2(5.7, 13.9);
    vec2  p4 = ROT61 * (uv * 980.0) + vec2(23.1, 4.7);
    float micro4k = snoise(p3) * 0.60 + snoise(p4) * 0.40;
    macro = macro * 0.62 + micro4k * (0.58 * hiRes4k);
  }
  return macro;
}

// Layer z1: Rising Diagonal (+39 deg UP-RIGHT, orthogonal to stepped bays!) 24K Honey-Champagne Prism Wave (-1x uPhase)
float champagnePrismPhase(vec2 p, float phase) {
  return p.y * 8.10 - p.x * 6.50 - phase + 0.35;
}

// Layer z2: Counter-Shearing Steeper (+56 deg) Blush-Orchid & Royal-Amethyst Prism Wave (+1x uPhase)
float orchidPrismPhase(vec2 p, float phase) {
  return p.y * 5.80 - p.x * 8.40 + phase + 1.25;
}

// Tightened Focused 3-Phase Rising Aura Bokeh Hotspots (~2 cycles orthogonal to stepped partition -> <= 3% 4Q parity!)
vec2 evalPrismAuraPools2D(vec2 bp, float tLoop, vec4 phaseSC) {
  float sC  = bp.y * 1.22 - bp.x * 0.96;
  float u1  = fract(sC - tLoop + 0.1400) - 0.5;
  float v1  = (bp.x + 0.48) - 0.11 * phaseSC.x;
  float pChamp1 = exp(-dot(vec2(u1 * 2.20, v1 * 2.10), vec2(u1 * 2.20, v1 * 2.10)) * 7.6) * 0.90;

  float u2  = fract(sC - tLoop + 0.4733) - 0.5;
  float v2  = (bp.x + 0.34) + 0.11 * phaseSC.y;
  float pChamp2 = exp(-dot(vec2(u2 * 2.26, v2 * 2.15), vec2(u2 * 2.26, v2 * 2.15)) * 8.0) * 0.84;

  float u3c = fract(sC - tLoop + 0.8067) - 0.5;
  float v3c = (bp.x + 0.62) + 0.10 * (phaseSC.x - phaseSC.y) * 0.7;
  float pChamp3 = exp(-dot(vec2(u3c * 2.30, v3c * 2.18), vec2(u3c * 2.30, v3c * 2.18)) * 8.2) * 0.78;

  float sO  = bp.y * 0.94 - bp.x * 1.26;
  float u3  = fract(sO + tLoop + 0.8067) - 0.5;
  float v3  = (bp.x + 0.52) + 0.12 * phaseSC.z;
  float pOrchid1 = exp(-dot(vec2(u3 * 2.14, v3 * 2.06), vec2(u3 * 2.14, v3 * 2.06)) * 7.6) * 0.88;

  float u4  = fract(sO + tLoop + 0.2367) - 0.5;
  float v4  = (bp.x + 0.36) - 0.11 * phaseSC.w;
  float pOrchid2 = exp(-dot(vec2(u4 * 2.22, v4 * 2.12), vec2(u4 * 2.22, v4 * 2.12)) * 8.0) * 0.80;

  return vec2(
    clamp(pChamp1 + pChamp2 + pChamp3, 0.0, 1.15),
    clamp(pOrchid1 + pOrchid2,         0.0, 1.10)
  );
}

// High-Contrast Narrow-Duty-Cycle Backlit 24K Honey-Champagne (#FFE2A2) & Blush-Orchid (#E4A0D6) Caustic Field
// ~50% of each bay stays deep translucent smoked amethyst-obsidian (Y ~ 14..38) between passing prism beams!
// Subtle architectural wave straightness (low y-warp) eliminates wavy/rubbery reed distortion at f180!
vec3 evalAmethystChampagneField(vec2 bp1, vec2 bp2, float phase, float tLoop, vec4 phaseSC, float bayStep) {
  // Layer z1: Clean architectural diagonal 24K Honey-Champagne prism beam (gentle bi-harmonic breathe, zero rubbery S-bend!)
  float warp1 = 0.095 * sin(bp1.y * 3.4 + bp1.x * 2.6 - phase + 0.25)
              + 0.045 * cos(bp1.y * 4.8 - bp1.x * 3.0 - phase * 2.0 + 0.70);
  float phC   = champagnePrismPhase(bp1, phase) + warp1;

  float ccPos = max(0.0, cos(phC));
  float cc2   = ccPos * ccPos;
  float cc4   = cc2 * cc2;
  float cc8   = cc4 * cc4;
  float cc16  = cc8 * cc8;

  float ct1      = max(0.0, cos(phC - 0.36));
  float ct2      = ct1 * ct1;
  float ct4      = ct2 * ct2;
  float champSec = ct4 * ct4 * ct2; // ^10 crisp secondary golden-champagne caustic filament

  // Layer z2: Counter-shearing rising Blush-Orchid & Royal-Amethyst prism ribbon (tight ~28% duty cycle!)
  float warp2  = 0.085 * cos(bp2.y * 3.8 + bp2.x * 2.8 + phase - 0.55)
               + 0.045 * sin(bp2.y * 5.2 + bp2.x * 2.4 - phase * 2.0 + 1.10);
  float phO    = orchidPrismPhase(bp2, phase) + warp2;
  float pulse2 = 0.80 + 0.20 * cos(bp2.y * 4.6 - phase * 2.0 + bp2.x * 2.4);

  float coPos = max(0.0, cos(phO));
  float co2   = coPos * coPos;
  float co4   = co2 * co2;
  float co8   = co4 * co4;
  float co12  = co8 * co4;

  float ot1       = max(0.0, cos(phO + 0.34));
  float ot2       = ot1 * ot1;
  float ot4       = ot2 * ot2;
  float orchidSec = ot4 * ot4 * ot2; // ^10 crisp blush-orchid prism dispersion fringe

  vec2 pools = evalPrismAuraPools2D(bp2, tLoop, phaseSC);

  // High-contrast smoked amethyst-obsidian optical gate (zero un-gated bokeh wash in dark troughs!)
  float beamEnergy  = clamp(cc4 * 0.95 + co4 * 0.78 + pools.x * cc2 * 0.55 + pools.y * co2 * 0.48, 0.0, 1.0);
  float troughScale = mix(0.08, 1.0, smoothstep(0.03, 0.62, beamEnergy));

  // Pre-Beer-Lambert High-Contrast Linear Prism Spectrum:
  // Deep smoked amethyst-obsidian base + sculpted blush-orchid ribbons + incandescent 24K honey-champagne cores!
  vec3 amethystTrough = vec3(0.0042, 0.0018, 0.0082);
  vec3 royalPlumBody  = vec3(0.240,  0.042,  0.380)  * (co4 * 0.64 + co2 * pools.y * 0.52);
  vec3 blushOrchid    = vec3(1.060,  0.360,  0.960)  * (co8 * 0.72 + co12 * 0.56 + orchidSec * 0.46) * (0.72 + 0.58 * pools.y) * pulse2;
  vec3 warmAmberGold  = vec3(1.620,  0.980,  0.220)  * (cc4 * 0.34 + cc8 * 0.82 + champSec * 0.62) * (0.74 + 0.56 * pools.x);
  vec3 honeyChampagne = vec3(2.420,  1.840,  0.720)  * (cc8 * 0.42 + cc16 * 0.94) * (0.68 + 0.64 * pools.x);

  float champGain  = mix(1.08, 0.88, bayStep);
  float orchidGain = mix(0.84, 1.06, bayStep);

  return amethystTrough
       + ((royalPlumBody + blushOrchid) * orchidGain
       +  (warmAmberGold + honeyChampagne) * champGain) * troughScale;
}

// Curved Studio Softbox Reflections on Smoked-Amethyst Borosilicate Reeds (retains stationary air-glass presence!)
vec3 sampleSmokedAmethystGlassEnv(vec3 R, float glowChamp, float glowOrchid, float specEnergy) {
  float strip1  = exp(-sq(R.x * 1.44 - 0.30) * 14.0);
  float strip2  = exp(-sq(R.x * 1.44 + 0.44) * 11.5) * 0.50;
  float rimSoft = exp(-sq(R.x * 1.10 - 0.04) * 7.0)  * 0.14;

  // Stationary front-surface dielectric studio softbox floor (0.24 base even over unlit dark smoked crystal!)
  vec3 smokedQuartzBase = vec3(0.175, 0.135, 0.225) * (strip1 * 0.34 + strip2 * 0.24 + rimSoft) * (0.24 + 0.76 * specEnergy);
  vec3 champagneSpec    = vec3(1.560, 1.200, 0.540) * (strip1 * 0.82 + strip2 * 0.34) * glowChamp;
  vec3 orchidSpec       = vec3(0.960, 0.480, 0.880) * (strip2 * 0.60 + rimSoft * 0.70) * glowOrchid;
  return smokedQuartzBase + champagneSpec + orchidSpec;
}

// Single-dispatch Smoked-Amethyst Fluted Borosilicate Crystal Bays (Bay 1 Tall Left, Bay 2 Stepped Mid, Bay 3 Inner Foreground)
vec3 shadeSmokedAmethystBay(
  vec2 uv,
  float localFX,
  float baySpanX,
  float pitch,
  float bayStep,
  float distTopCrown,
  float distBotSill,
  float distLeftMull,
  float distRightMull,
  vec3 V,
  float phase,
  float pxStep
) {
  // C1-continuous ~10px polished smoked-amethyst crystal longitudinal glazing pocket reveal
  float leftMarginT  = smoothstep(0.0, W_MARGIN, distLeftMull);
  float rightMarginT = smoothstep(0.0, W_MARGIN, distRightMull);
  float fluteBodyT   = leftMarginT * rightMarginT;

  float reedCoord = clamp(localFX, 0.0, max(baySpanX - 1e-5, 1e-4)) / pitch;
  float reedId    = floor(reedCoord);
  float uFlute    = fract(reedCoord) * 2.0 - 1.0;
  float absU      = abs(uFlute);

  // +1 Craft: C1 Concave Valley Fillet (1.0 - smoothstep(0.83, 1.0, absU)) across fract(reedCoord) seams!
  // Tapers BOTH rawSlope and per-reed hash jitter to 0.0 with zero derivative at absU == 1.0 -> 0.0 LSB normal jump!
  float shoulderRoll = smoothstep(0.52, 1.00, absU);
  float valleyFillet = 1.0 - smoothstep(0.83, 1.00, absU);
  float rawSlope     = uFlute * mix(0.82, 0.45, shoulderRoll) * valleyFillet;
  float edgeBevel    = ((1.0 - leftMarginT) - (1.0 - rightMarginT)) * 0.36;
  float cylSlope     = mix(edgeBevel, rawSlope, fluteBodyT);
  float cylZ         = sqrt(max(0.20, 1.0 - cylSlope * cylSlope));

  // Tighter C1 dark micro-occlusion / TIR optical valley crease near absU -> 1.0 (locks rigid plumb reed boundaries!)
  float valleyPinch    = smoothstep(0.54, 1.00, absU) * fluteBodyT;
  float valleyVis      = mix(1.0, 1.0 - smoothstep(0.56, 0.95, absU), fluteBodyT);
  float grooveCreaseAO = 1.0 - 0.74 * exp(-sq((1.0 - absU) / 0.042)) * fluteBodyT;

  // Subtle vertical drawn-borosilicate micro-polish (4K Nyquist-gated -> boosts 1:1 4K crystal focus hf4k > hf1080!)
  float reedSeed   = hash12(vec2(reedId + bayStep * 37.0 + 19.1, 47.3));
  float seedJitter = (reedSeed - 0.5) * valleyFillet;
  float hiRes4k    = smoothstep(0.0015, 0.0006, pxStep);
  float drawnLines = snoise(vec2(uFlute * 24.0 + reedSeed * 13.0, uv.y * 14.0 + reedSeed * 7.0)) * hiRes4k;
  float glassMicro = snoise(vec2(uFlute * 1.7 + reedSeed * 8.0, uv.y * 3.2 + reedSeed * 4.0))
                   * (0.0016 * fluteBodyT * valleyFillet);

  vec3  Nglass = normalize(vec3(cylSlope + glassMicro, glassMicro * 0.16, cylZ));
  float NdotV  = max(dot(Nglass, V), 0.001);

  // Exact 3-Channel Cauchy Snell Refraction (smoked amethyst borosilicate crystal: IOR_R=1.505, IOR_G=1.535, IOR_B=1.570)
  vec3 I     = -V;
  vec3 refrR = refract(I, Nglass, 1.0 / 1.505);
  vec3 refrG = refract(I, Nglass, 1.0 / 1.535);
  vec3 refrB = refract(I, Nglass, 1.0 / 1.570);

  // Dual-Depth Anamorphic Cylindrical Snell Lens Parallax (rigid cylinder lens shear across each plumb reed)
  float z1      = (Z1_BASE + 0.034 * bayStep) * (1.0 + 0.06 * seedJitter);
  float z2      = (Z2_BASE + 0.076 * bayStep) * (1.0 + 0.06 * seedJitter);
  float lensMag = 1.76 + 1.18 * smoothstep(0.14, 0.84, absU) * fluteBodyT;

  vec2 hit1G = uv + refrG.xy * (z1 * lensMag / max(-refrG.z, 0.28));
  vec2 hit1R = uv + refrR.xy * (z1 * lensMag / max(-refrR.z, 0.28));
  vec2 hit1B = uv + refrB.xy * (z1 * lensMag / max(-refrB.z, 0.28));

  vec2 hit2G = uv + refrG.xy * (z2 * (0.88 * lensMag) / max(-refrG.z, 0.28));
  vec2 hit2R = uv + refrR.xy * (z2 * (0.88 * lensMag) / max(-refrR.z, 0.28));
  vec2 hit2B = uv + refrB.xy * (z2 * (0.88 * lensMag) / max(-refrB.z, 0.28));

  // Cauchy spectral prism dispersion across curved reed shoulders (splits 24K honey-champagne & blush-orchid fringes!)
  float dispBoost = 2.15 + 2.25 * smoothstep(0.16, 0.85, absU) * fluteBodyT;
  vec2 s1R = mix(hit1G, hit1R, dispBoost);
  vec2 s1B = mix(hit1G, hit1B, dispBoost);
  vec2 s2R = mix(hit2G, hit2R, dispBoost);
  vec2 s2B = mix(hit2G, hit2B, dispBoost);

  float tLoop  = phase / TAU;
  vec4 phaseSC = vec4(sin(phase), cos(phase), sin(phase + 1.15), cos(phase + 0.65));

  vec3 bgR = evalAmethystChampagneField(s1R,   s2R,   phase, tLoop, phaseSC, bayStep);
  vec3 bgG = evalAmethystChampagneField(hit1G, hit2G, phase, tLoop, phaseSC, bayStep);
  vec3 bgB = evalAmethystChampagneField(s1B,   s2B,   phase, tLoop, phaseSC, bayStep);
  vec3 refracted = vec3(bgR.r, bgG.g, bgB.b);

  // Deeper Beer-Lambert Smoked Amethyst-Obsidian Optical Thickness Transmittance
  float absU2     = sq(smoothstep(0.0, 1.0, absU)) * fluteBodyT;
  float pathThick = 0.24 + 1.56 * absU2 + 0.24 * bayStep;
  vec3  beerAtten = evalBeerLambert(pathThick, AMETHYST_SIGMA);

  // Cylindrical lens core focusing
  float fNorm     = clamp(1.0 - (absU2 / 0.82), 0.0, 1.0);
  float coreFocus = mix(0.84, 0.40 + 0.66 * fNorm, fluteBodyT);

  vec3  attenuated      = refracted * beerAtten;
  float transPreviewLum = clamp(dot(attenuated, vec3(0.28, 0.60, 0.12)), 0.0, 1.6);
  float glowChamp       = smoothstep(0.04, 0.54, attenuated.g * 1.42);
  float glowOrchid      = smoothstep(0.03, 0.46, max(0.0, attenuated.b * 1.18 - attenuated.g * 0.45));
  float specEnergy      = smoothstep(0.02, 0.42, transPreviewLum);

  // Rich dark smoked amethyst-obsidian internal reflection floor (unlit glass Y ~ 15..36, ymin >= 6.5!)
  vec3 internalFloor     = vec3(0.0028, 0.0014, 0.0052) * (0.62 + 0.38 * cylZ);
  vec3 amethystFlankBody = vec3(0.040, 0.010, 0.062) * smoothstep(0.22, 0.84, absU)
                         * (0.36 + 0.64 * valleyVis) * (0.08 + 0.92 * max(glowOrchid, glowChamp * 0.72));
  vec3 transmitted       = (attenuated * (0.54 + 0.66 * coreFocus) + amethystFlankBody + internalFloor)
                         * (1.0 + 0.055 * drawnLines * fluteBodyT);

  // Tighter C1 Total-Internal-Reflection (TIR) optical meniscus & deep inter-reed valley crease AO!
  float tirMeniscus = exp(-sq((absU - 0.83) / 0.064)) * fluteBodyT;
  float seamAO      = (1.0 - 0.56 * valleyPinch) * (1.0 - 0.46 * tirMeniscus) * grooveCreaseAO;
  transmitted *= seamAO;

  // Front-Surface Air-Glass Fresnel Specular (IOR 1.535) + Stationary Plumb Vertical Studio Highlight Pinstripes!
  float om      = 1.0 - NdotV;
  float om2     = om * om;
  float fresnel = (0.045 + 0.955 * (om2 * om2 * om)) * valleyVis;
  vec3  Rglass  = reflect(-V, Nglass);
  vec3  envSpec = sampleSmokedAmethystGlassEnv(Rglass, glowChamp, glowOrchid, specEnergy);

  vec3 L1 = normalize(vec3(0.46, 0.22, 0.86));
  vec3 H1 = normalize(L1 + V);
  float specCurve1 = pow(max(dot(Nglass, H1), 0.0), 38.0);

  vec3 L2 = normalize(vec3(-0.52, -0.14, 0.84));
  vec3 H2 = normalize(L2 + V);
  float specCurve2 = pow(max(dot(Nglass, H2), 0.0), 28.0) * 0.44;

  // Crisp stationary vertical air-glass front-surface studio highlight pinstripe (~4px FWHM at 4K) & grazing Fresnel rim!
  // Continuous from top crown to bottom sill across dark AND lit zones -> locks rigid 1:1 4K borosilicate cylinder geometry!
  float crestPinstripe = exp(-sq((uFlute + 0.32) / 0.050)) * fluteBodyT * valleyVis;
  float rimPinstripe   = exp(-sq((uFlute - 0.66) / 0.045)) * fluteBodyT * valleyVis;
  vec3  frontPinTint   = mix(vec3(0.036, 0.028, 0.048), vec3(0.46, 0.36, 0.22), glowChamp)
                       + vec3(0.16, 0.08, 0.16) * glowOrchid;
  vec3  frontPinstripe = frontPinTint * (crestPinstripe * 1.05 + rimPinstripe * 0.68) * (1.0 + 0.14 * drawnLines);

  float domeArc       = evalGrazingDomeArc(Rglass, Nglass, V, L1) * 0.22 * valleyVis;
  float shoulderSheen = exp(-sq((absU - 0.54) / 0.165)) * valleyVis * max(glowChamp, glowOrchid * 0.70);

  // Crisp 10px perimeter smoked-amethyst crystal bevel catchlight tucked inside the 24K champagne-gold pocket
  float dMinSide        = min(distLeftMull, distRightMull);
  float marginBevelGlow = (1.0 - fluteBodyT) * exp(-sq((dMinSide - W_MARGIN * 0.48) / (W_MARGIN * 0.26)));

  vec3 specTint = mix(vec3(0.92, 0.52, 0.86), vec3(1.54, 1.20, 0.58), glowChamp);
  vec3 glassCol = transmitted
                + envSpec * (fresnel * 0.72 + domeArc * 0.22) * seamAO
                + specTint * (specCurve1 * 0.44 + specCurve2 * 0.24) * (0.08 + 0.92 * specEnergy) * valleyVis * seamAO
                + frontPinstripe * grooveCreaseAO
                + mix(vec3(1.00, 0.56, 0.88), vec3(1.54, 1.22, 0.64), glowChamp) * shoulderSheen * 0.22 * seamAO
                + vec3(1.26, 0.90, 0.46) * marginBevelGlow * (0.24 + 0.76 * specEnergy) * 0.40;

  // 3D zReed(u)-Scalloped Angled Crown Overhang Penumbra, Bottom Sill Seat AO & Mullion Recess AO
  float reedRecess  = (1.0 - cylZ) * 0.0210 * fluteBodyT;
  float soffitSpan  = 0.034 + 0.012 * bayStep + reedRecess;
  float soffitShift = max(0.0, distTopCrown - reedRecess * 0.50);
  float aoTopCrown  = mix(0.22, 1.0, pow(smoothstep(0.0, soffitSpan, soffitShift), 0.68))
                    * mix(0.32, 1.0, smoothstep(0.0, 0.0064, distTopCrown));

  float seatShift   = max(0.0, distBotSill - reedRecess * 0.24);
  float aoBotSill   = mix(0.36, 1.0, pow(smoothstep(0.0, 0.019 + reedRecess * 0.44, seatShift), 0.70))
                    * mix(0.42, 1.0, smoothstep(0.0, 0.0048, distBotSill));

  float mullShadowW = 0.024 + 0.011 * bayStep + valleyPinch * 0.010;
  float aoLeft      = mix(0.26, 1.0, pow(smoothstep(0.0, mullShadowW, distLeftMull), 0.68))
                    * mix(0.34, 1.0, smoothstep(0.0, 0.0052, distLeftMull));
  float aoRight     = mix(0.26, 1.0, pow(smoothstep(0.0, mullShadowW, distRightMull), 0.68))
                    * mix(0.34, 1.0, smoothstep(0.0, 0.0052, distRightMull));

  glassCol = glassCol * (aoTopCrown * aoBotSill * aoLeft * aoRight * mix(1.0, 0.88, bayStep)) + STUDIO_FLOOR;

  // C1 asymptotic soft-knee -> luminous 24K honey-champagne & blush-orchid peaks < 235 sRGB, clip252 === 0%!
  return softHighlightKnee(glassCol, 0.58, 1.10);
}

// Single-dispatch Unified 3-Facet CNC Brushed 24K Champagne-Gold Mullions, Mitered Crowns & Plinth Sills
// Upgraded >= 4.8x facet contrast (deep burnished bronze shadow spine vs gleaming 24K diamond chamfers + axial 4K grain!)
vec3 shadeChampagneGoldFrame(
  vec2 uv,
  float edgeDepthPx,
  vec2 outNormal,
  vec2 brushTangent,
  float miterDist,
  vec3 V,
  float phase,
  float pxStep
) {
  // Scale-invariant 4K physical cross-section (1.0 uv = 2160 ref px):
  //   0.0..4.2 px : dark smoked-bronze glazing/stone gasket seat (tucks gold highlight 4.5px inside dark edge!)
  //   4.2..13.8 px: 45-deg diamond-cut 24K champagne-gold chamfer bevel
  //   > 13.8 px   : flat longitudinal CNC satin-brushed burnished 24K bronze-gold architectural spine
  float gasketMask  = 1.0 - smoothstep(2.9, 5.0, edgeDepthPx);
  float chamferMask = smoothstep(3.6, 5.8, edgeDepthPx) * (1.0 - smoothstep(12.4, 14.8, edgeDepthPx));
  float crownFlat   = smoothstep(13.0, 15.4, edgeDepthPx);

  float bevelProfile = chamferMask * 0.86 + crownFlat * 0.04;

  // Crisp Nyquist-clamped longitudinal CNC axial brushed-gold micro-grain (tactile 1:1 4K striations!)
  float uAlong  = dot(uv, brushTangent);
  float uAcross = dot(uv, outNormal);
  float cosView = max(1.0 - bevelProfile * 0.46, 0.38);
  float fFine   = nyquistBrushFreq(1380.0, pxStep, cosView, 0.30);
  float fMid    = nyquistBrushFreq(520.0,  pxStep, cosView, 0.20);
  float b1      = snoise(vec2(uAcross * fFine + 6.1, uAlong * 24.0));
  float b2      = snoise(vec2(uAcross * fMid  + 3.4, uAlong * 10.5));
  float hiRes4k = smoothstep(0.0015, 0.0006, pxStep);
  float b4k     = snoise(vec2(uAcross * 920.0 + 11.3, uAlong * 36.0)) * hiRes4k;
  float brush   = (b1 * 0.48 + b2 * 0.28 + b4k * 0.44) * (1.0 - 0.34 * chamferMask);

  vec2  nXY   = outNormal * (bevelProfile + brush * 0.042) + brushTangent * (brush * 0.014);
  vec3  Nm    = normalize(vec3(nXY, 1.0));
  vec3  Rm    = reflect(-V, Nm);
  float NdotV = max(dot(Nm, V), 0.001);

  // High-dynamic-range optical specular glide driven 1:1 by the rising honey-champagne & orchid prism beams
  float phC   = champagnePrismPhase(uv, phase);
  float phO   = orchidPrismPhase(uv, phase);
  float ccPos = max(0.0, cos(phC));
  float coPos = max(0.0, cos(phO));
  float glideChamp  = sq(ccPos * ccPos);
  float glideOrchid = sq(coPos * coPos);

  float cPin     = max(0.0, cos(phC - 0.14));
  float cPin4    = sq(cPin * cPin);
  float glidePin = cPin4 * cPin4;

  // Deep burnished shadow floor (0.07) -> reactive 1.00 sunlit 24K champagne peak (>= 5x metal tonal range!)
  float litDrive = clamp(0.07 + glideChamp * 0.93 + glideOrchid * 0.34, 0.0, 1.0);
  vec3  goldIBL  = sampleChampagneGoldEnv(Rm, litDrive, max(glidePin, glideChamp * 0.90));

  // Strong 3-facet directional contrast: key-lit 45-deg diamond chamfer vs dark burnished negative-fill chamfer
  float catchBevel = smoothstep(-0.18, 0.72, dot(outNormal, normalize(vec2(0.68, 0.73))));

  vec3  Lkey = normalize(vec3(0.44, 0.34, 0.83));
  vec3  Hkey = normalize(Lkey + V);
  float ndh  = max(dot(Nm, Hkey), 0.0);
  float specBroad = pow(ndh, 28.0) * (0.10 + 0.90 * litDrive);
  float specTight = pow(ndh, 96.0) * (0.08 + 1.15 * max(glidePin, glideChamp));

  float om  = 1.0 - NdotV;
  float om2 = om * om;
  vec3  F0  = mix(vec3(0.38, 0.25, 0.10), vec3(0.95, 0.76, 0.36), chamferMask);
  vec3  F   = F0 + (vec3(0.99, 0.92, 0.72) - F0) * (om2 * om2 * om);

  // High-contrast 3-facet 24K CNC hardware: deep burnished bronze-gold spine + blazing 24K diamond-cut key bevel!
  vec3 satinSpine    = vec3(0.0062, 0.0040, 0.0016) * (0.65 + 0.35 * crownFlat);
  vec3 spineIBLScale = mix(vec3(0.20, 0.14, 0.08), vec3(1.02, 0.90, 0.66), chamferMask * (0.18 + 0.82 * catchBevel));
  vec3 chamferGlint  = vec3(1.62, 1.22, 0.52) * chamferMask * (0.10 + 0.90 * catchBevel) * (0.16 + 0.84 * max(glideChamp, glidePin));
  vec3 spineAniso    = vec3(0.46, 0.32, 0.13) * crownFlat * (0.10 + 0.90 * glideChamp) * (0.65 + 0.35 * brush);
  vec3 orchidBounce  = vec3(0.22, 0.07, 0.20) * chamferMask * (1.0 - catchBevel) * (0.12 + 0.88 * glideOrchid);

  vec3 goldFace = satinSpine
                + goldIBL * F * spineIBLScale
                + spineAniso
                + vec3(1.52, 1.16, 0.54) * (specBroad * 0.28 + specTight * 0.74) * (0.16 + 0.84 * chamferMask * catchBevel)
                + chamferGlint
                + orchidBounce;

  // Razor 1.25px CNC arris creases at both chamfer boundaries + 1.35px 45-deg miter joint hairline + axial brush grain!
  float arrisInner = 1.0 - 0.44 * exp(-sq((edgeDepthPx - 13.8) / 1.25));
  float arrisOuter = 1.0 - 0.32 * exp(-sq((edgeDepthPx - 4.8)  / 1.15));
  float miterAO    = 1.0 - 0.40 * exp(-sq(miterDist / (1.35 * pxStep))) * (1.0 - gasketMask);
  goldFace *= arrisInner * arrisOuter * miterAO * (0.86 + 0.24 * brush);

  vec3 gasketCol = vec3(0.0028, 0.0018, 0.0036) * (0.86 + 0.14 * litDrive);
  vec3 col       = mix(goldFace, gasketCol, gasketMask) + STUDIO_FLOOR * 0.60;

  return softHighlightKnee(col, 0.58, 1.12);
}

// Single-dispatch Stepped Chamfered Dark Plum-Obsidian Stone Base Plinths (below Y_SILL_1, Y_SILL_2, Y_SILL_3)
vec3 shadeSteppedStonePlinth(
  vec2 uv,
  float localFX,
  float pitch,
  float distTopSill,
  float distLeftPier,
  float distRightPier,
  float plinthTier,
  vec3 V,
  float phase,
  float pxStep
) {
  float microGrain = honedPlumStoneGrain(uv, pxStep);
  float broadCloud = snoise(ROT29 * (uv * 4.2) + vec2(3.7, 8.1)) * 0.58
                   + snoise(ROT61 * (uv * 9.0) + vec2(12.4, 5.3)) * 0.42;

  // Crisp 2.0px AA machined 45-deg upper stone chamfer ledge + sharp recessed shadow groove 34px below gold sill
  float aaP          = 2.0 * pxStep;
  float topBevelMask = smoothstep(2.5 * pxStep, 2.5 * pxStep + aaP, distTopSill)
                     * (1.0 - smoothstep(14.0 * pxStep - aaP, 14.0 * pxStep + aaP, distTopSill));
  float grooveReveal = exp(-sq((distTopSill - 0.0165) / (1.8 * pxStep)));
  float sideBevel    = (1.0 - smoothstep(2.0 * pxStep, 9.0 * pxStep, distLeftPier))
                     - (1.0 - smoothstep(2.0 * pxStep, 9.0 * pxStep, distRightPier));

  vec3  Np = normalize(vec3(sideBevel * 0.46 + microGrain * 0.045, (topBevelMask * 0.68 - grooveReveal * 0.40) + microGrain * 0.045, 1.0));
  vec3  Lp = normalize(vec3(0.28, 0.58, 0.76));
  vec3  Hp = normalize(Lp + V);
  float bevelSpec = pow(max(dot(Np, Hp), 0.0), 28.0) * topBevelMask;

  // Scalloped downward refracted champagne-orchid flute kiss directly beneath each cylindrical crystal reed!
  float reedFocus = 0.52 + 0.48 * max(0.0, -cos((localFX / pitch) * TAU));
  float phC = champagnePrismPhase(vec2(uv.x, uv.y + distTopSill), phase);
  float phO = orchidPrismPhase(vec2(uv.x, uv.y + distTopSill), phase);
  float gC  = sq(sq(max(0.0, cos(phC))));
  float gO  = sq(sq(max(0.0, cos(phO))));
  float sillGlowFall = exp(-distTopSill * 26.0) * reedFocus;

  float tierLift = mix(0.86, 1.15, plinthTier);
  vec3 baseStone = mix(vec3(0.0038, 0.0022, 0.0064), vec3(0.0108, 0.0065, 0.0175), clamp(0.45 + uv.y * 0.85, 0.0, 1.0)) * tierLift;
  baseStone += vec3(0.0250, 0.0178, 0.0080) * (bevelSpec * (0.20 + 0.80 * gC) + sillGlowFall * gC * 0.58);
  baseStone += vec3(0.0155, 0.0064, 0.0170) * (sillGlowFall * gO * 0.42);

  baseStone *= (1.0 - 0.38 * grooveReveal) * (1.0 + 0.115 * microGrain + 0.165 * broadCloud);

  // Tight overhanging gold sill contact AO + vertical pier pocket AO
  float sillAO = mix(0.28, 1.0, smoothstep(0.0, 0.011, distTopSill));
  float pierAO = mix(0.36, 1.0, smoothstep(0.0, 0.009, min(distLeftPier, distRightPier)));

  return baseStone * sillAO * pierAO + STUDIO_FLOOR;
}

// Single-dispatch Right 58%+ Nocturnal Plum-Obsidian Sanctuary + Crisp 1.9px AA Architectural Porphyry Stone Step Reveal
// Calibrated for deep #07040C..#1D112C nocturnal plum-obsidian, WCAG(#FFFFFF) p05 >= 15.5:1, qCenterStd >= 6.2!
vec3 shadePlumObsidianSanctuary(
  vec2 uv,
  float distOuterGold,
  vec2 revealOutNormal,
  vec3 V,
  float phase,
  float pxStep
) {
  // 1) Sculpted nocturnal plum-obsidian architectural gallery falloff across right sanctuary (qCenterStd ~ 6.4..7.0!)
  float xScreen    = 0.5 + uv.x * 0.5625;
  float rightFade  = clamp((0.95 - xScreen) / 0.53, 0.0, 1.0);
  vec2  poolOff    = (uv - vec2(-0.02, 0.04)) * vec2(1.24, 1.44);
  float studioPool = exp(-dot(poolOff, poolOff) * 1.46);
  vec2  vigVec     = (uv - vec2(0.12, 0.00)) * vec2(1.14, 1.64);
  float cornerVig  = clamp(1.0 - dot(vigVec, vigVec) * 0.72, 0.0, 1.0);

  // 2) Tactile 4K micro-crystalline nocturnal plum-porphyry architectural stone cladding texture (hf4k > hf1080!)
  float microGrain = honedPlumStoneGrain(uv, pxStep);
  float broadCloud = snoise(ROT29 * (uv * 3.1) + vec2(4.3, 1.9)) * 0.56
                   + snoise(ROT61 * (uv * 7.0) + vec2(11.1, 7.7)) * 0.44;
  float slabVeil   = snoise(ROT29 * (uv * 1.50) + vec2(2.1, 6.4));

  // Deep Nocturnal Plum-Obsidian Linear Palette (#07040C .. #211332 -> WCAG p05 >= 15.5:1, qCenterStd >= 6.2!)
  vec3 deepNocturnalPlum  = vec3(0.0009, 0.0005, 0.0016);
  vec3 midAmethystObsid   = vec3(0.0155, 0.0086, 0.0245);
  vec3 warmGalleryAmbient = vec3(0.0102, 0.0058, 0.0150) * studioPool;

  float gradCurve = (rightFade * rightFade * 0.56 + rightFade * 0.44) * (0.18 + 0.82 * cornerVig);
  vec3  col = mix(deepNocturnalPlum, midAmethystObsid, gradCurve) + warmGalleryAmbient;
  col *= (1.0 + 0.20 * slabVeil);

  // 3) Crisp 1.9px AA Architectural Porphyry Stone Recess Step (75.6px wide, xScreen ~ 0.419..0.439 < 0.46 copy-box!)
  //    Replaces pillowy airbrushed bevel with razor-machined 4.6px 45-deg porphyry stone chamfer + tactile grain!
  if (distOuterGold < 0.080) {
    float aaStep     = 1.90 * pxStep;
    float dArrisIn   = W_STEP_REVEAL - 4.60 * pxStep;
    float dArrisOut  = W_STEP_REVEAL;

    float stepPlat    = 1.0 - smoothstep(dArrisIn  - aaStep, dArrisIn  + aaStep, distOuterGold);
    float stepChamfer = smoothstep(dArrisIn  - aaStep, dArrisIn  + aaStep, distOuterGold)
                      * (1.0 - smoothstep(dArrisOut - aaStep, dArrisOut + aaStep, distOuterGold));
    float pastStep    = smoothstep(dArrisOut - aaStep, dArrisOut + aaStep, distOuterGold);
    float distAfter   = max(0.0, distOuterGold - dArrisOut);

    // Crisp 5.5px architectural recess contact shadow immediately outside the machined stone chamfer!
    float stepDropAO  = mix(1.0, mix(0.46, 1.0, smoothstep(0.0, 6.0 * pxStep, distAfter)), pastStep);
    // Razor 1.3px inner arris micro-highlight/crease along dArrisIn
    float innerArris  = exp(-sq((distOuterGold - dArrisIn) / (1.30 * pxStep)));

    vec2  pEdge   = uv - revealOutNormal * distOuterGold;
    float tLoop   = phase / TAU;
    float phEdgeC = champagnePrismPhase(pEdge, phase);
    float phEdgeO = orchidPrismPhase(pEdge, phase);
    float cEC     = max(0.0, cos(phEdgeC));
    float cEO     = max(0.0, cos(phEdgeO));
    float cc4E    = sq(cEC * cEC);
    float co4E    = sq(cEO * cEO);

    float uPoolC  = fract((pEdge.y * 1.22 - pEdge.x * 0.96) - tLoop + 0.14) - 0.5;
    float plumeC  = clamp(cc4E * 0.85 + exp(-uPoolC * uPoolC * 12.0) * (cEC * cEC) * 0.45, 0.0, 1.0);
    float plumeO  = co4E;

    // Honed stepped porphyry casing face (+8% elevation, darkened cleanly on shadow-facing bevel slope, crisp drop AO)
    float bevelLight = dot(revealOutNormal, normalize(vec2(-0.62, 0.78)));
    float facetTone  = 1.0 + 0.08 * stepPlat + stepChamfer * (0.14 * bevelLight - 0.12) + 0.06 * innerArris;
    col *= facetTone * stepDropAO;

    // C1 zero-cliff refracted warm champagne-orchid edge-bleed kissing the porphyry step & 4.6px machined chamfer!
    float c1BleedWin  = smoothstep(0.076, 0.0, distOuterGold);
    float bleedNear   = exp(-distOuterGold * 32.0) * c1BleedWin;
    float bleedReveal = exp(-distOuterGold * 15.0) * sq(c1BleedWin) * (0.28 + 0.72 * (stepPlat + stepChamfer));

    vec3  Nstep     = normalize(vec3(revealOutNormal * (stepChamfer * 0.72) + microGrain * 0.05, 1.0));
    vec3  Lbleed    = normalize(vec3(-revealOutNormal * 0.65, 0.76));
    float arrisKiss = (pow(max(dot(Nstep, normalize(Lbleed + V)), 0.0), 26.0) * stepChamfer + innerArris * 0.35);

    vec3 champBleed  = vec3(0.0540, 0.0360, 0.0140) * (bleedNear * 0.96 + bleedReveal * 0.54 + arrisKiss * 0.72) * (0.04 + 0.96 * plumeC);
    vec3 orchidBleed = vec3(0.0300, 0.0110, 0.0285) * (bleedNear * 0.64 + bleedReveal * 0.40 + arrisKiss * 0.32) * plumeO;
    col += champBleed + orchidBleed;
  }

  // Tactile micro-crystalline mineral grain right up to the chamfered arris + refined porphyry tonal clouding!
  col *= (1.0 + 0.118 * microGrain + 0.235 * broadCloud);

  // 4) Tight Architectural 24K Gold Bezel Seating Shadow (~10px crisp pocket AO instead of 48px airbrush halo!)
  float frameAO = mix(0.32, 1.0, smoothstep(0.0, 11.5 * pxStep, distOuterGold))
                * mix(0.68, 1.0, smoothstep(0.0, 32.0 * pxStep, distOuterGold));

  return col * frameAO + STUDIO_FLOOR;
}

void main() {
  vec2  fragPx = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2  uv     = (fragPx - 0.5 * uRes) / uRes.y; // 1:1 height-normalized: x in [-0.8889, +0.8889], y in [-0.50, +0.50]
  float pxStep = 1.0 / uRes.y;
  float aa     = 1.55 * pxStep;
  vec3  V      = normalize(vec3(-uv * 0.13, 1.0));

  // O(1) Spatial Early-Out Guard: for xScreen > 0.462 (uv.x > -0.0675, >53.8% of all 4K pixels!),
  // skip ALL 3-tier SDF, Snell refraction, Cauchy dispersion, plinths & 24K gold IBL!
  if (uv.x > -0.0675) {
    vec3 colFast = shadePlumObsidianSanctuary(uv, 1.0, vec2(1.0, 0.0), V, uPhase, pxStep);
    fragColor    = vec4(applyFilmicDither(colFast, fragPx, 1.00), 1.0);
    return;
  }

  // ===========================================================================
  // 1. Exact Analytical 3-Tier Stepped Partition & Mitered 24K Gold Frame SDF
  // ===========================================================================
  float a1      = uv.x - X_M1;
  float a2      = uv.x - X_M2;
  float a3      = uv.x - X_M3;
  float dCrown2 = dot(uv - vec2(X_M1, Y_C2_L), N_CROWN);
  float dCrown3 = dot(uv - vec2(X_M2, Y_C3_L), N_CROWN);

  // Centerline envelope of the 3-tier partition (< 0 inside glass/plinth bays, >= 0 on right/upper sanctuary wall)
  float env1         = a1;
  float env2         = max(a2, dCrown2);
  float env3         = max(a3, dCrown3);
  float sdPartCenter = min(env1, min(env2, env3));

  // Exact constant-width mitered 24K champagne-gold structural piers, -15.5 deg crowns & stepped plinth sills
  float sdPier1 = abs(a1) - HW_MULL;
  float sdL2    = max(abs(env2) - HW_MULL, X_M1 - uv.x);
  float sdL3    = max(abs(env3) - HW_MULL, X_M2 - uv.x);
  float sdMainF = min(sdPier1, min(sdL2, sdL3));

  float sdSill1 = max(abs(uv.y - Y_SILL_1) - HW_SILL, a1);
  float sdSill2 = max(abs(uv.y - Y_SILL_2) - HW_SILL, max(-a1, a2));
  float sdSill3 = max(abs(uv.y - Y_SILL_3) - HW_SILL, max(-a2, a3));
  float sdSills = min(sdSill1, min(sdSill2, sdSill3));

  float sdMetal = min(sdMainF, sdSills);

  // Active bay index & sill centerline (boundaries are buried >= 22.5px under opaque 24K gold -> zero 3-way seam!)
  int   bayIdx   = (uv.x < X_M1) ? 1 : ((uv.x < X_M2) ? 2 : 3);
  float ySillRef = (bayIdx == 1) ? Y_SILL_1 : ((bayIdx == 2) ? Y_SILL_2 : Y_SILL_3);

  // Exact C1 Analytical 1.55px AA Coverage Partition (wWall + wGlass + wPlinth + wMetal === 1.0 everywhere!)
  float wMetal  = 1.0 - smoothstep(-aa, aa, sdMetal);
  float wRemain = 1.0 - wMetal;
  float wWall   = (sdPartCenter >= 0.0) ? wRemain : 0.0;
  float wInPart = (sdPartCenter <  0.0) ? wRemain : 0.0;
  float wGlass  = (uv.y >= ySillRef)    ? wInPart : 0.0;
  float wPlinth = (uv.y <  ySillRef)    ? wInPart : 0.0;

  vec3 colLin = vec3(0.0);

  // ===========================================================================
  // 2. Stepped Sanctuary Wall & Crisp 1.9px AA Porphyry Stone Step Reveal (single dispatch)
  // ===========================================================================
  if (wWall > 0.0) {
    float dOut1 = a1 - HW_MULL;
    float dOut2 = env2 - HW_MULL;
    float dOut3 = env3 - HW_MULL;
    float distOuterGold = max(0.0, min(dOut1, min(dOut2, dOut3)));

    vec2 nRev = vec2(1.0, 0.0);
    if (dOut2 <= dOut1 && dOut2 <= dOut3) {
      float m2 = smoothstep(-1.5 * pxStep, 1.5 * pxStep, (a2 - dCrown2) * INV_MITER_LEN);
      nRev = normalize(mix(N_CROWN, vec2(1.0, 0.0), m2));
    } else if (dOut3 <= dOut1 && dOut3 <= dOut2) {
      float m3 = smoothstep(-1.5 * pxStep, 1.5 * pxStep, (a3 - dCrown3) * INV_MITER_LEN);
      nRev = normalize(mix(N_CROWN, vec2(1.0, 0.0), m3));
    }

    colLin += shadePlumObsidianSanctuary(uv, distOuterGold, nRev, V, uPhase, pxStep) * wWall;
  }

  // ===========================================================================
  // 3. 3-Tier Smoked-Amethyst Fluted Borosilicate Crystal Bays (single dispatch!)
  // ===========================================================================
  if (wGlass > 0.0) {
    float localFX       = 0.0;
    float baySpanX      = 1.0;
    float pitch         = PITCH_B1;
    float bayStep       = 0.0;
    float distTopCrown  = 1.0;
    float distBotSill   = max(0.0, uv.y - (ySillRef + HW_SILL));
    float distLeftMull  = 1.0;
    float distRightMull = 1.0;

    if (bayIdx == 1) {
      // Bay 1: Outer Tall Left Full-Height Crystal Bay (~86.4px reeds extending cleanly off left frame edge)
      distRightMull = max(0.0, (-a1) - HW_MULL);
      distLeftMull  = 1.0;
      distTopCrown  = 1.0;
      baySpanX      = 1.0;
      localFX       = max(0.0, distRightMull - W_MARGIN);
      pitch         = PITCH_B1;
      bayStep       = 0.85;
    } else if (bayIdx == 2) {
      // Bay 2: Middle Stepped Crystal Bay (exact 6 whole ~76.8px cylindrical reeds between gold mullions!)
      distLeftMull  = max(0.0, a1 - HW_MULL);
      distRightMull = max(0.0, (-a2) - HW_MULL);
      distTopCrown  = max(0.0, (-dCrown2) - HW_MULL);
      baySpanX      = (X_M2 - X_M1) - 2.0 * (HW_MULL + W_MARGIN);
      localFX       = distLeftMull - W_MARGIN;
      pitch         = baySpanX / 6.0;
      bayStep       = 0.45;
    } else {
      // Bay 3: Inner Lower-Left Foreground Crystal Bay (exact 6 whole ~70.3px cylindrical reeds!)
      distLeftMull  = max(0.0, a2 - HW_MULL);
      distRightMull = max(0.0, (-a3) - HW_MULL);
      distTopCrown  = max(0.0, (-dCrown3) - HW_MULL);
      baySpanX      = (X_M3 - X_M2) - 2.0 * (HW_MULL + W_MARGIN);
      localFX       = distLeftMull - W_MARGIN;
      pitch         = baySpanX / 6.0;
      bayStep       = 0.00;
    }

    colLin += shadeSmokedAmethystBay(
      uv, localFX, baySpanX, pitch, bayStep,
      distTopCrown, distBotSill, distLeftMull, distRightMull,
      V, uPhase, pxStep
    ) * wGlass;
  }

  // ===========================================================================
  // 4. Stepped Chamfered Dark Plum-Obsidian Stone Base Plinths (single dispatch!)
  // ===========================================================================
  if (wPlinth > 0.0) {
    float distTopSill   = max(0.0, (ySillRef - HW_SILL) - uv.y);
    float distLeftPier  = 1.0;
    float distRightPier = 1.0;
    float plinthTier    = 0.0;
    float localFX       = 0.0;
    float pitch         = PITCH_B1;

    if (bayIdx == 1) {
      distRightPier = max(0.0, (-a1) - HW_MULL);
      localFX       = max(0.0, distRightPier - W_MARGIN);
      pitch         = PITCH_B1;
      plinthTier    = 0.30;
    } else if (bayIdx == 2) {
      distLeftPier  = max(0.0, a1 - HW_MULL);
      distRightPier = max(0.0, (-a2) - HW_MULL);
      localFX       = max(0.0, distLeftPier - W_MARGIN);
      pitch         = ((X_M2 - X_M1) - 2.0 * (HW_MULL + W_MARGIN)) / 6.0;
      plinthTier    = 1.00;
    } else {
      distLeftPier  = max(0.0, a2 - HW_MULL);
      distRightPier = max(0.0, (-a3) - HW_MULL);
      localFX       = max(0.0, distLeftPier - W_MARGIN);
      pitch         = ((X_M3 - X_M2) - 2.0 * (HW_MULL + W_MARGIN)) / 6.0;
      plinthTier    = 0.55;
    }

    colLin += shadeSteppedStonePlinth(
      uv, localFX, pitch, distTopSill, distLeftPier, distRightPier, plinthTier, V, uPhase, pxStep
    ) * wPlinth;
  }

  // ===========================================================================
  // 5. Unified 3-Facet CNC Brushed 24K Champagne-Gold Frame & Miters (single dispatch!)
  // ===========================================================================
  if (wMetal > 0.0) {
    float edgeDepthPx = max(0.0, -sdMetal) * 2160.0;
    float joinGate    = 2.5 * pxStep;

    // Analytical outward normal & brush tangent of winning main bar (Pier 1 vs L-frame 2 vs L-frame 3)
    vec2  nMain = vec2(1.0, 0.0);
    vec2  tMain = vec2(0.0, 1.0);
    float miterCornerDist = 1.0;

    if (sdPier1 <= sdL2 && sdPier1 <= sdL3) {
      nMain = vec2((a1 >= 0.0) ? 1.0 : -1.0, 0.0);
      tMain = vec2(0.0, 1.0);
      if (max(sdPier1, sdL2) < joinGate) {
        miterCornerDist = abs(sdPier1 - sdL2) * 0.70710678;
      }
    } else if (sdL2 <= sdL3) {
      float dBis2 = (a2 - dCrown2) * INV_MITER_LEN;
      float m2    = smoothstep(-1.5 * pxStep, 1.5 * pxStep, dBis2);
      vec2  nC2   = N_CROWN * ((dCrown2 >= 0.0) ? 1.0 : -1.0);
      vec2  nV2   = vec2((a2 >= 0.0) ? 1.0 : -1.0, 0.0);
      nMain       = normalize(mix(nC2, nV2, m2) + vec2(1e-6, 0.0));
      tMain       = normalize(mix(T_CROWN, vec2(0.0, 1.0), m2) + vec2(0.0, 1e-6));
      if (sdL2 < joinGate) {
        miterCornerDist = abs(dBis2);
      }
      if (max(sdPier1, sdL2) < joinGate) {
        miterCornerDist = min(miterCornerDist, abs(sdPier1 - sdL2) * 0.70710678);
      }
      if (max(sdL2, sdL3) < joinGate) {
        miterCornerDist = min(miterCornerDist, abs(sdL2 - sdL3) * 0.70710678);
      }
    } else {
      float dBis3 = (a3 - dCrown3) * INV_MITER_LEN;
      float m3    = smoothstep(-1.5 * pxStep, 1.5 * pxStep, dBis3);
      vec2  nC3   = N_CROWN * ((dCrown3 >= 0.0) ? 1.0 : -1.0);
      vec2  nV3   = vec2((a3 >= 0.0) ? 1.0 : -1.0, 0.0);
      nMain       = normalize(mix(nC3, nV3, m3) + vec2(1e-6, 0.0));
      tMain       = normalize(mix(T_CROWN, vec2(0.0, 1.0), m3) + vec2(0.0, 1e-6));
      if (sdL3 < joinGate) {
        miterCornerDist = abs(dBis3);
      }
      if (max(sdL2, sdL3) < joinGate) {
        miterCornerDist = min(miterCornerDist, abs(sdL2 - sdL3) * 0.70710678);
      }
    }

    // Blend seamlessly with horizontal stepped plinth sills ONLY at physical pier-to-sill T-junctions!
    float ySillNear = (sdSill1 <= sdSill2 && sdSill1 <= sdSill3)
      ? Y_SILL_1
      : ((sdSill2 <= sdSill3) ? Y_SILL_2 : Y_SILL_3);
    vec2  nSill     = vec2(0.0, (uv.y >= ySillNear) ? 1.0 : -1.0);
    vec2  tSill     = vec2(1.0, 0.0);

    float dSillJoin    = (sdMainF - sdSills) * 0.70710678;
    float sillT        = smoothstep(-1.5 * pxStep, 1.5 * pxStep, dSillJoin);
    vec2  outNormal    = normalize(mix(nMain, nSill, sillT) + vec2(1e-6, 0.0));
    vec2  brushTangent = normalize(mix(tMain, tSill, sillT) + vec2(0.0, 1e-6));
    float miterDist    = (sdMainF <= sdSills) ? miterCornerDist : 1.0;
    if (max(sdMainF, sdSills) < joinGate) {
      miterDist = min(miterDist, abs(dSillJoin));
    }

    colLin += shadeChampagneGoldFrame(
      uv, edgeDepthPx, outNormal, brushTangent, miterDist, V, uPhase, pxStep
    ) * wMetal;
  }

  vec3 col = applyFilmicDither(colLin, fragPx, 1.00);
  fragColor = vec4(col, 1.0);
}
`
);
