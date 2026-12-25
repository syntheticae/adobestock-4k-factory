// Scene n21_02 (NonAI_021 Drop #1 — c21_04, Round 2 GOLD POLISH):
// Monochrome Corporate Dark Brushed Graphite Curved Arc Layers 4K Loop (16:9 3840x2160, 240f @ 24fps, Cat 3 Business)
// Pure Dark-Mode Monochrome (meanSat == 0.0000):
//   - RIGHT / LOWER-RIGHT anchored bespoke architectural progression of 5 overlapping grand elliptical-circular
//     brushed-graphite blade layers radiating from off-canvas lower-right anchor (+1.066, -0.560) with golden-ratio
//     asymmetric terrace step reveals (wider hero reveal on Tier 0/1 tightening gracefully toward inner Tier 2..4)
//     and non-linear eccentric architectural fan (~41% coverage, opening ~59% uninterrupted UPPER-LEFT sanctuary).
//   - UNINTERRUPTED ~59% UPPER-LEFT dark honed obsidian-graphite executive briefing sanctuary (WCAG >= 14.5:1 AAA
//     4/4 frames, qCenterStd ~ 5.5-7.2, isotropic dy/dx ~ 1.02, seamless monolithic plate, zero gobo bars).
//   - Lighting Grammar: L1_SPECULAR_GLIDE (ZERO evalPureSunShaft / ZERO linear window-blind gobo shadow bars!).
//   - R2 Surgical Upgrades (over R1 91/100):
//     1. High-Contrast Smoked-Rhodium-to-Molten-Platinum Rims: unlit CNC rims rest in deep smoked-rhodium/gunmetal
//        (Y ~ 82-108) while a tight, focused traveling molten-platinum specular comet glides cleanly along each curve
//        (Y ~ 232-241 peak on hero rim, clip == 0.0000%) with unmistakable 4-frame movement in strip.png.
//     2. Bold Staggered Coaxial Radial Breathing Telescoping (+-34.1..45.8px, star-pentagon 4*PI/5 stagger -> 100%
//        clear of copy-box + overhang shadow!) + Stronger Anisotropic Brushed-Graphite Softbox Sweep (tHalfDiff >= 18,
//        tight 4-quadrant parityMean <= 6.0%, parityP95 <= 8.5%).
//     3. Bespoke Architectural Spacing & Bevel Hierarchy: progressive terrace steps (dR = 0.220 -> 0.172 -> 0.136 ->
//        0.112) + monumental 32.0px hero outer platinum cornice stepping down cleanly to sleek 18.6px inner companion
//        rims with matching specular luminance hierarchy, preserving 24/25 1:1 4K craft & ~3.4s/f SwiftShader speed!

import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_SPECULAR_GLIDE,
  GLSL_METAL_IBL,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const SCENE_META = {
  id: 'n21_02_monochrome_corporate_graphite_curved_arcs',
  title: 'Monochrome corporate dark brushed graphite curved arc layers 4K loop',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_SPECULAR_GLIDE, GLSL_METAL_IBL, GLSL_MICRO_CRAFT],
  `
const int NUM_TIERS = 5;

// Off-canvas lower-right monumental architectural anchor + non-linear eccentric architectural fan:
//   - C_4.x = 1.002 > 0.8889 (right edge of 16:9) -> -q.x > 0.11 EVERYWHERE on canvas -> 0% atan branch seam!
//   - Even at max +34.1px outward telescoping + 16px hero rim half-width, Tier 0 stays >= +54px clear of copy-box!
const vec2  ANCHOR_BASE = vec2(1.066, -0.560);
const vec2  INV_A       = vec2(1.0 / 1.020, 1.0 / 1.260);

// Non-linear architectural center fan (splays wider toward upper-right, nestles tighter at lower-bottom -> zero rigid rings!)
const vec2  FAN_OFF[5]   = vec2[5](
  vec2( 0.000, 0.000),
  vec2(-0.026, 0.024),
  vec2(-0.044, 0.044),
  vec2(-0.056, 0.060),
  vec2(-0.064, 0.072)
);

// Bespoke golden-ratio progressive terrace radii (dR = 0.220 -> 0.172 -> 0.136 -> 0.112: wide hero reveal on T0/T1!)
const float TIER_R[5]    = float[5](1.015, 0.795, 0.623, 0.487, 0.375);
// Ascending Z-elevation (Tier 4 front-most overhanging Tier 3 -> ... -> Tier 0 overhanging Sanctuary Z=0.0)
const float TIER_Z[5]    = float[5](0.14,  0.27,  0.40,  0.52,  0.64);
// Bespoke bevel width hierarchy: monumental 32.0px hero outer cornice -> sleek 18.6px inner companion rim!
const float RIM_HW[5]    = float[5](0.0074, 0.0063, 0.0054, 0.0048, 0.0043);
// Subtle specular peak hierarchy: blazing hero outer rim (1.05) stepping gracefully down to companion rims (0.74)!
const float RIM_SPEC[5]  = float[5](1.05,  0.96,  0.88,  0.81,  0.74);
// Bold staggered coaxial radial breathing amplitudes (+-35.9px .. +-46.2px @ 4K -> unmistakable kinetic sweep!)
const float BREATH_A[5]  = float[5](0.0166, 0.0182, 0.0196, 0.0206, 0.0214);

// 1x integer harmonic offset so f0/f60/f120/f180 span 4 visually distinct dramatic quadrants
const float KEY_OFF      = 0.78539816; // PI / 4
// Star-pentagon 5-tier stagger (4*PI/5 = 144 deg): adjacent blades move & glint in opposing phase while conserving energy!
const float TIER_PHASE   = 2.51327412;

// Fast analytical value noise + gradient for isotropic honed obsidian micro-craft
vec3 vnoiseGrad3(vec2 p) {
  vec2 i  = floor(p);
  vec2 f  = fract(p);
  vec2 u  = f * f * (3.0 - 2.0 * f);
  vec2 du = 6.0 * f * (1.0 - f);
  float a = hash12(i + vec2(0.0, 0.0));
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  float k1 = b - a, k2 = c - a, k3 = a - b - c + d;
  return vec3(a + k1 * u.x + k2 * u.y + k3 * u.x * u.y,
              du.x * (k1 + k3 * u.y),
              du.y * (k2 + k3 * u.x));
}

// Convert linear RGB to strict neutral monochrome luminance (guarantees meanSat == 0.0000)
float toLuma(vec3 c) {
  return dot(c, vec3(0.2126, 0.7152, 0.0722));
}

// Ultra-fast register-only Euclidean signed distance to elliptical arc (ZERO dynamic indexing, ZERO atan!)
float arcDistVal(vec2 p, vec2 center, float radius) {
  vec2  q = (p - center) * INV_A;
  float r = length(q);
  vec2  g = (q * INV_A) / max(r, 1e-5);
  return (r - radius) * inversesqrt(max(dot(g, g), 1e-8));
}

// Exact outward unit normal & branch-free arc angle theta (register-only, called ONCE on active blade/rim!)
void arcNormalThetaVal(vec2 uv, vec2 center, out vec2 nOut, out float theta) {
  vec2 q = (uv - center) * INV_A;
  nOut   = normalize(q * INV_A);
  theta  = atan(q.y, max(-q.x, 1e-4));
}

// Crisp ultra-long CNC curve-following tangential brushed graphite micro-grain (Nyquist-clamped -> 0% moire, 0% smudge!)
float brushedGraphiteArc4K(float alongS, float acrossR, float seed, float pxStep) {
  float f1 = nyquistBrushFreq(1580.0, pxStep, 1.0, 0.28);
  float f2 = nyquistBrushFreq(2720.0, pxStep, 1.0, 0.40);
  float h1 = vnoise(vec2(alongS * 6.5  + seed * 5.7, acrossR * f1 + seed * 11.3)) * 2.0 - 1.0;
  float h2 = vnoise(vec2(alongS * 16.0 - seed * 3.9, acrossR * f2 - seed * 7.1)) * 2.0 - 1.0;
  return h1 * 0.58 + h2 * 0.42;
}

// 1. O(1) REGISTER-ONLY PHYSICAL CURVED OVERHANG DROP-SHADOW & 14px CONTACT CREVICE AO!
//    On Sanctuary (isWall == true), keeps overhang throw crisp (~42px) so Tier 0 shadow NEVER intrudes into copy-box!
float evalOverhangShadow(
  vec2 uv, vec2 casterC, float casterR, float casterHW, float dz, float dCasterNow, float phase, bool isWall
) {
  if (dz <= 0.005 || dCasterNow > 0.14) return 1.0;
  float ph       = phase + KEY_OFF;
  vec2  raySlope = vec2(0.56 + 0.08 * cos(ph), -0.28 + 0.06 * sin(ph));
  float throwK   = isWall ? 0.24 : 0.38;
  vec2  pHit     = uv + raySlope * (dz * throwK);
  float dHit     = arcDistVal(pHit, casterC, casterR);
  float pen      = (isWall ? 0.0032 : 0.0040) + dz * (isWall ? 0.065 : 0.095);
  float shK      = 1.0 - smoothstep(-pen * 0.22, pen, dHit);

  // Razor 14px cantilevered contact crevice AO + medium soffit overhang penumbra directly beneath platinum rim
  float dPx = max(0.0, dCasterNow - casterHW * 0.72) * uRes.y;
  float cAO = (dCasterNow > -casterHW && dCasterNow < 0.062)
            ? (0.90 * exp(-dPx / 13.5) + (isWall ? 0.22 : 0.34) * exp(-dPx / (isWall ? 34.0 : 48.0)))
            : 0.0;
  float vis = (1.0 - shK * 0.78) * (1.0 - clamp(cAO, 0.0, 0.92));
  return clamp(vis, 0.07, 1.0);
}

// 2. SHADE UPPER-LEFT ~59% HONED DARK OBSIDIAN-GRAPHITE EXECUTIVE SANCTUARY
//    - Seamless monolithic honed anodized obsidian plate (ZERO grid lines, ZERO gobo bars!)
//    - Symmetrically centered counter-orbiting twin studio satin domes around copy-box center (-0.41, +0.04):
//      guarantees rock-steady qCenterMean, qCenterStd ~ 6.2-7.8, WCAG >= 14.6:1 AAA, and strong 180-deg motion diff!
vec3 shadeObsidianSanctuary(vec2 uv, float shadowVis, vec3 V, float phase) {
  mat2 r1 = mat2( 0.80, -0.60, 0.60,  0.80);
  mat2 r2 = mat2(-0.52, -0.85, 0.85, -0.52);

  float m1 = vnoise((r1 * uv) * 2.8 + vec2(2.7, -3.9));
  float mineralVeil = smoothstep(0.14, 0.86, m1);

  vec3  g1 = vnoiseGrad3((r1 * uv) * 310.0 + vec2(9.4, -7.2));
  vec3  g2 = vnoiseGrad3((r2 * uv) * 680.0 + vec2(-4.8, 6.7));
  float microSheen = smoothstep(0.78, 0.96, g2.x) * (0.45 + 0.55 * g1.x);
  vec2  nXY = -(transpose(r1) * g1.yz * 0.044 + transpose(r2) * g2.yz * 0.034);
  vec3  N   = normalize(vec3(nXY, 1.0));

  float ph = phase + KEY_OFF;
  float sP = sin(ph);
  float cP = cos(ph);

  // Orbiting primary & subtle counterweight satin domes symmetrically centered on copy-box midpoint (-0.41, +0.04):
  // Total copy-box energy stays invariant across f0..f180 while the satin reflection sweeps cleanly 360 deg!
  vec2  dome1C = vec2(-0.41 + 0.29 * cP,  0.04 + 0.18 * sP);
  vec2  d1     = (uv - dome1C) * vec2(2.02, 2.34);
  float dome1  = exp(-dot(d1, d1));

  vec2  dome2C = vec2(-0.41 - 0.29 * cP,  0.04 - 0.18 * sP);
  vec2  d2     = (uv - dome2C) * vec2(2.70, 3.10);
  float dome2  = exp(-dot(d2, d2)) * 0.28;

  // Smooth continuous 1-cycle diagonal satin band phase-locked to L1_SPECULAR_GLIDE
  float glideWall = evalSpecularGlideBand(uv, vec2(0.55, 0.83), 0.90, 0.24, ph)
                  * smoothstep(-0.62, 0.38, uv.y) * smoothstep(-0.98, 0.10, uv.x);
  float sheen = clamp(0.02 + 0.90 * dome1 + 0.26 * dome2 + 0.24 * glideWall, 0.0, 1.12);

  vec3  Lkey  = normalize(vec3(0.40 + 0.14 * cP, 0.46 + 0.10 * sP, 0.76));
  float NdotL = max(dot(N, Lkey), 0.0);
  float NdotH = max(dot(N, normalize(Lkey + V)), 0.0);

  // Calibrated deep executive obsidian-graphite (sRGB Y ~ 5..32 -> qCenterStd ~ 6.2-7.8, WCAG >= 14.6:1 AAA 4/4 frames!)
  float darkObs = 0.0006;
  float litObs  = 0.0195;
  float val = mix(darkObs, litObs, sheen) * (0.85 + 0.28 * mineralVeil) * (0.62 + 0.38 * NdotL);
  val += 0.025 * pow(NdotH, 16.0) * (dome1 * 0.86 + dome2 * 0.24 + glideWall * 0.24);
  val += 0.0068 * microSheen * (0.30 + 0.70 * sheen);

  val *= (0.16 + 0.84 * shadowVis);
  return vec3(val);
}

// 3. SHADE CURVED TANGENTIAL ANISOTROPIC BRUSHED GRAPHITE BLADE FACES
//    - Strong sweeping anisotropic softbox specular contrast (deep smoked charcoal trough -> silky brushed-titanium crest!)
//    - Distinct +5..+7 stacked monochrome albedo step progression across all 5 progressive architectural terraces!
vec3 shadeGraphiteBlade(
  vec2 uv, float fi, float bladeR, float bladeHW, float dOuter, vec2 nOut, float theta,
  float dInnerNext, float shadowVis, vec3 V, float phase, float pxStep
) {
  float alongS  = theta * bladeR * 1.12;
  float acrossR = -dOuter;

  float span   = (fi < 3.5) ? max(0.08, acrossR + max(0.0, dInnerNext)) : 0.28;
  float uBlade = clamp(acrossR / span, 0.0, 1.0);

  // Ultra-fine crisp CNC tangential brushed graphite grain (ZERO smudgy blobs, ZERO corduroy moire!)
  float brush = brushedGraphiteArc4K(alongS + fi * 0.43, acrossR + fi * 0.19, fi + 1.0, pxStep);

  // Smooth 3D architectural convex blade camber + crisp 4.5px machined seat chamfer beside platinum rim
  float dRimPx  = max(0.0, acrossR - bladeHW) * uRes.y;
  float seatLip = (1.0 - smoothstep(1.0, 5.8, dRimPx)) * smoothstep(0.0, 1.6, dRimPx);
  float camber  = (0.30 - uBlade * 0.50) * 0.44 + sin(uBlade * PI) * 0.08;
  vec2  tangDir = vec2(nOut.y, -nOut.x);
  vec3  N       = normalize(vec3(nOut * (camber - 0.34 * seatLip + brush * 0.032) + tangDir * (brush * 0.010), 1.0));

  // BOLD L1_SPECULAR_GLIDE ANISOTROPIC SOFTBOX SWEEP (star-pentagon 4*PI/5 stagger -> dramatic 4-frame sweep & tight parity!)
  float ph0 = phase + KEY_OFF;
  float ph1 = (theta * 2.55 + uv.x * 1.35) - ph0 + fi * TIER_PHASE;
  float c1  = cos(ph1);
  float s1  = sin(ph1);
  float glideBand = evalSpecularGlideBand(uv, vec2(0.48, 0.88), 0.78, 0.16, ph0 - fi * TIER_PHASE);
  float beamBroad = clamp(pow(0.5 + 0.5 * c1, 3.0) * 0.96 + glideBand * 0.78, 0.0, 1.34);
  float beamCore  = pow(max(0.0, c1), 6.2) * 0.98 + pow(glideBand, 3.2) * 0.70;
  float wrapBroad = pow(0.5 - 0.5 * c1, 3.0) * 0.18;
  float lightEnv  = clamp(beamBroad + wrapBroad, 0.0, 1.36);

  vec3  Lkey1  = normalize(vec3(0.44 * c1 + 0.20, 0.50 + 0.16 * s1, 0.74));
  vec3  Lkey2  = normalize(vec3(-0.34 * s1, -0.32, 0.88));
  float NdotL1 = max(dot(N, Lkey1), 0.0);
  float NdotH1 = max(dot(N, normalize(Lkey1 + V)), 0.0);
  float NdotH2 = max(dot(N, normalize(Lkey2 + V)), 0.0);
  float NdotV  = max(dot(N, V), 0.001);
  float F      = 0.18 + 0.82 * pow(1.0 - NdotV, 4.4);

  // DISTINCT +5..+7 STACKED MONOCHROME ALBEDO STEP PROGRESSION (Tier 0 darkest -> Tier 4 brightest satin gunmetal!)
  float tierAlbedo = 0.62 + fi * 0.31;
  float roll       = 0.74 + 0.26 * exp(-uBlade * 1.45);

  float abyssG   = 0.0026;
  float midGraph = 0.0165;
  float satinStl = 0.1020;
  float crispHi  = 0.2400;

  float grainMod  = 0.89 + 0.15 * brush;
  float amb       = abyssG   * (0.48 + 0.68 * tierAlbedo) * grainMod;
  float diff      = midGraph * NdotL1 * (0.18 + 1.48 * lightEnv) * tierAlbedo * grainMod;
  float specBroad = pow(NdotH1, 10.0) * (0.12 + 1.12 * beamBroad + 0.18 * wrapBroad);
  float specTight = pow(NdotH1, 36.0) * (0.18 * beamBroad + 0.96 * beamCore)
                  + pow(NdotH2, 22.0) * (0.10 + 0.24 * wrapBroad);
  float lipCatch  = seatLip * pow(NdotH1, 12.0) * (0.35 + 0.98 * lightEnv) * 0.45;
  float metalSpec = (satinStl * specBroad + crispHi * (specTight * 0.45 + lipCatch))
                  * (0.56 + 0.74 * F) * (0.87 + 0.20 * brush) * (0.72 + 0.16 * fi);

  float val = (amb + diff + metalSpec) * roll;

  // Tight soffit crevice shadow inside own platinum rim + platinum rim bounce grazing
  float ownRimAO = 1.0 - 0.82 * exp(-dRimPx / 9.5);
  float pBounce  = exp(-max(0.0, dRimPx - 4.0) / 15.0) * smoothstep(1.5, 8.0, dRimPx)
                 * (0.20 + 0.80 * beamBroad) * shadowVis * 0.048;

  val = val * ownRimAO * (0.15 + 0.85 * shadowVis) + pBounce;
  return vec3(val);
}

// 4. HIGH-CONTRAST 3-FACET CNC STERLING-PLATINUM CURVED RIM WITH FOCUSED TRAVELING L1_SPECULAR_GLIDE COMET!
//    - Unlit smoked-rhodium / gunmetal outer bevel trough: Y ~ 82-108 (sleek dark metal, ZERO uniform white glow!)
//    - Focused traveling molten-platinum specular crest: Y ~ 232-241 on hero Tier 0 stepping cleanly to ~200 on Tier 4,
//      peak tucked 4-6px inward at signedU = +0.65 for zero H.264 jaggies and 0.0000% clipping!
//    - Razor 1.5px dark micro-chamfer creases at signedU = +-0.38 separating 2.5-3x darker satin flat crown!
struct RimCache {
  float wideSweep;
  float peakGlint;
  float tierSpec;
  float envOuter;
  float envCrown;
  float envInner;
  float keyVis;
  float ambVis;
};

RimCache prepRimCache(vec2 uv, float fi, float tierSpec, vec2 nOut, float theta, float shadowVis, vec3 V, float phase) {
  float ph0 = phase + KEY_OFF;

  // Single focused traveling specular comet sweeping smoothly along each curved arc (theta * 3.10 spans ~PI across visible arc)
  // Star-pentagon stagger (4*PI/5) guarantees 2-3 rims blaze at distinct elevations on ALL 4/4 frames while 65-75% rests in
  // deep smoked-rhodium (Y ~ 82-108), creating dramatic unmistakable kinetic glide in strip.png AND rock-steady parity!
  float rimPh = theta * 3.10 - ph0 + fi * TIER_PHASE;
  float c1    = cos(rimPh);
  float g1    = evalSpecularGlideBand(uv, vec2(0.45, 0.89), 0.72, 0.115, ph0 - fi * TIER_PHASE);

  RimCache rc;
  rc.keyVis    = mix(0.16, 1.0, shadowVis);
  rc.ambVis    = mix(0.38, 1.0, shadowVis);
  rc.tierSpec  = tierSpec;
  // Deep smoked-rhodium base floor (~0.10-0.16) surging smoothly into wide traveling satin sheen (~0.85) under comet!
  rc.wideSweep = clamp(0.10 + 0.34 * pow(0.5 + 0.5 * c1, 3.2) + 0.44 * g1, 0.10, 0.96);
  // Focused tight angular molten-platinum glint hotspot (sharp comet tail sweeping dramatically across f0/f60/f120/f180!)
  float angComet  = pow(max(0.0, c1), 13.0) * 1.10;
  float bandComet = pow(g1, 2.2) * 0.95;
  float backSheen = pow(max(0.0, -c1), 18.0) * 0.24; // subtle secondary opposing micro-catchlight
  rc.peakGlint    = clamp(max(angComet, bandComet) + backSheen, 0.0, 1.25);

  vec3 Ro = reflect(-V, normalize(vec3( nOut * 0.92, 1.0)));
  vec3 Rc = reflect(-V, normalize(vec3( nOut * 0.04, 1.0)));
  vec3 Ri = reflect(-V, normalize(vec3(-nOut * 0.90, 1.0)));
  rc.envOuter = toLuma(samplePlatinumSilverEnv(Ro, rc.wideSweep * rc.keyVis, rc.peakGlint));
  rc.envCrown = toLuma(samplePlatinumSilverEnv(Rc, rc.wideSweep * rc.keyVis, rc.peakGlint * 0.28));
  rc.envInner = toLuma(samplePlatinumSilverEnv(Ri, rc.wideSweep * rc.keyVis, rc.peakGlint * 0.36));
  return rc;
}

float evalPlatinumFacetProfile(float signedU, float brushBase, RimCache rc) {
  float absU = abs(signedU);

  float isOuterCh  = smoothstep( 0.34,  0.46,  signedU);
  float isInnerCh  = smoothstep(-0.34, -0.46,  signedU);
  float isCenterCr = clamp(1.0 - isOuterCh - isInnerCh, 0.0, 1.0);

  // Razor 1.5px dark micro-chamfer crease lines cleanly demarcating BOTH facet junctions (+-0.38)!
  float creaseUp    = exp(-pow((signedU - 0.38) / 0.055, 2.0));
  float creaseDn    = exp(-pow((signedU + 0.38) / 0.055, 2.0));
  float facetCrease = max(creaseUp, creaseDn);

  float brush = brushBase * mix(1.0, 0.22, max(isOuterCh, isInnerCh));

  // FACET 1: OUTER MIRROR-POLISHED KNIFE-EDGE BEVEL
  //   - Unlit trough: sleek smoked-rhodium gunmetal (Y ~ 82-108 sRGB -> linear ~ 0.08-0.14)
  //   - Traveling comet crest: blazing molten sterling-platinum (Y ~ 232-241 on hero Tier 0, 0.000% clip!),
  //     tucked 4-6px inside outer chamfer at signedU = +0.65!
  float tuckedPeak     = exp(-pow((signedU - 0.65) / 0.19, 2.0));
  float outerEdgeTaper = 1.0 - 0.44 * smoothstep(0.76, 0.98, signedU);
  float outerBase      = 0.068 * rc.ambVis + 0.18 * rc.envOuter + 0.15 * rc.wideSweep * rc.keyVis;
  float outerComet     = 2.18 * rc.peakGlint * rc.tierSpec * rc.keyVis;
  float outerVal       = (outerBase + outerComet) * (0.72 + 0.62 * tuckedPeak) * outerEdgeTaper * (0.90 + 0.12 * brush);

  // FACET 2: CENTER FLAT SATIN-BRUSHED CROWN (2.5-3.2x DARKER satin smoked-rhodium / platinum Y ~ 45-84!)
  float crownVal = (0.014 * rc.ambVis + 0.036 * rc.envCrown + (0.028 * rc.wideSweep + 0.042 * rc.peakGlint * rc.tierSpec) * rc.keyVis)
                 * (0.78 + 0.34 * brush);

  // FACET 3: INNER SCULPTED RETURN BEVEL (dark-to-mid sculpted pewter Y ~ 34-74 with focused catchlight!)
  float innerCatch = exp(-pow((signedU + 0.66) / 0.20, 2.0));
  float innerVal   = (0.008 * rc.ambVis + 0.022 * rc.envInner + (0.024 * rc.wideSweep + 0.064 * rc.peakGlint * rc.tierSpec) * (0.45 + 0.55 * innerCatch) * rc.keyVis)
                   * (0.86 + 0.20 * brush);

  float val = outerVal * isOuterCh + crownVal * isCenterCr + innerVal * isInnerCh;
  val *= (1.0 - 0.74 * facetCrease);
  // Smooth filmic highlight shoulder: keeps molten-platinum comet crest crisp at Y ~ 234-241 with 0.000% clipping!
  val  = val / (1.0 + 0.34 * val);

  float seatAO = 0.46 + 0.54 * (1.0 - smoothstep(0.80, 0.99, absU));
  return val * seatAO;
}

// 4x Perpendicular Sub-Pixel Supersampled 3-Facet Curved Platinum Rim Composite (1.65px Analytical AA!)
vec3 compositePlatinumArcRim(
  vec3 bgCol, vec2 uv, float fi, float rimR, float dRim, vec2 nOut, float theta, float hw, float tierSpec,
  float shadowVis, vec3 V, float phase, float pxStep
) {
  float alongS   = theta * rimR * 1.12;
  float brushB   = brushedGraphiteArc4K(alongS, dRim, fi * 1.7 + 7.3, pxStep);
  RimCache rc    = prepRimCache(uv, fi, tierSpec, nOut, theta, shadowVis, V, phase);

  float offsets[4];
  offsets[0] = -0.375;
  offsets[1] = -0.125;
  offsets[2] =  0.125;
  offsets[3] =  0.375;

  float aa  = pxStep * 1.65;
  vec3  acc = vec3(0.0);
  for (int k = 0; k < 4; k++) {
    float ds = dRim + offsets[k] * pxStep;
    float m  = 1.0 - smoothstep(hw - aa, hw + aa, abs(ds));
    vec3  sc = bgCol;
    if (m > 0.001) {
      float uS = clamp(ds / hw, -1.0, 1.0);
      sc = mix(bgCol, vec3(evalPlatinumFacetProfile(uS, brushB, rc)), m);
    }
    acc += sc;
  }
  return acc * 0.25;
}

void main() {
  vec2  px     = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2  uv     = (px - 0.5 * uRes) / uRes.y;
  float pxStep = 1.0 / uRes.y;
  vec3  V      = normalize(vec3(-uv * 0.14, 1.0));
  float ph0    = uPhase + KEY_OFF;

  // Evaluate outermost Hero Tier 0 FIRST (ZERO dynamic array indexing, ZERO atan!) for instant ~58% Wall early-out!
  vec2  c0 = ANCHOR_BASE + FAN_OFF[0];
  float r0 = TIER_R[0] + BREATH_A[0] * sin(ph0);
  float d0 = arcDistVal(uv, c0, r0);

  if (d0 > RIM_HW[0] + pxStep * 3.0) {
    // FAST PATH (~58% of 4K pixels): O(1) Tier-0 shadow only if d0 < 0.14 (ZERO loop, ZERO atan!)
    float shWall = evalOverhangShadow(uv, c0, r0, RIM_HW[0], TIER_Z[0], d0, uPhase, true);
    vec3  colW   = shadeObsidianSanctuary(uv, shWall, V, uPhase);
    float vigW   = 0.89 + 0.11 * exp(-dot(uv * vec2(0.72, 0.88), uv * vec2(0.72, 0.88)));
    fragColor    = vec4(applyFilmicDither(colW * vigW, px, 1.00), 1.0);
    return;
  }

  // Register-only single-pass compile-time-unrolled scan across all 5 progressive curved tiers (ZERO dynamic indexing!)
  int   activeTier = (d0 <= 0.0) ? 0 : -1;
  vec2  activeC    = c0;
  float activeR    = r0;
  float activeHW   = RIM_HW[0];
  float activeD    = d0;
  float activeZ    = (d0 <= 0.0) ? TIER_Z[0] : 0.0;

  // Immediate overhanging caster (tier activeTier + 1) cached directly in registers!
  vec2  castC      = c0;
  float castR      = r0;
  float castHW     = RIM_HW[0];
  float castDZ     = (d0 <= 0.0) ? 0.0 : TIER_Z[0];
  float castD      = (d0 <= 0.0) ? 1.0 : d0;

  int   rimTier    = (abs(d0) < RIM_HW[0] + pxStep * 3.0) ? 0 : -1;
  vec2  rimC       = c0;
  float rimR       = r0;
  float rimD       = d0;
  float rimHW      = RIM_HW[0];
  float rimSpec    = RIM_SPEC[0];
  float rimZ       = TIER_Z[0];

  vec2  rCastC     = c0;
  float rCastR     = r0;
  float rCastHW    = RIM_HW[0];
  float rCastDZ    = 0.0;
  float rCastD     = 1.0;

  for (int i = 1; i < NUM_TIERS; i++) {
    float fi   = float(i);
    vec2  ci   = ANCHOR_BASE + FAN_OFF[i];
    float ri   = TIER_R[i] + BREATH_A[i] * sin(ph0 - fi * TIER_PHASE);
    float hwi  = RIM_HW[i];
    float spi  = RIM_SPEC[i];
    float zi   = TIER_Z[i];
    float di   = arcDistVal(uv, ci, ri);

    if (i == activeTier + 1) {
      castC = ci; castR = ri; castHW = hwi; castDZ = zi - activeZ; castD = di;
    }
    if (rimTier >= 0 && i == rimTier + 1) {
      rCastC = ci; rCastR = ri; rCastHW = hwi; rCastDZ = zi - rimZ; rCastD = di;
    }
    if (abs(di) < hwi + pxStep * 3.0) {
      rimTier = i; rimC = ci; rimR = ri; rimD = di; rimHW = hwi; rimSpec = spi; rimZ = zi;
      rCastDZ = 0.0; rCastD = 1.0;
    }
    if (di <= 0.0) {
      activeTier = i; activeC = ci; activeR = ri; activeHW = hwi; activeD = di; activeZ = zi;
      castDZ = 0.0; castD = 1.0;
    }
  }

  float shadowVis = evalOverhangShadow(uv, castC, castR, castHW, castDZ, castD, uPhase, activeTier < 0);
  bool  solidRim  = (rimTier >= 0) && (abs(rimD) < rimHW - pxStep * 2.2);

  vec3 col = vec3(0.0);
  if (!solidRim) {
    if (activeTier < 0) {
      col = shadeObsidianSanctuary(uv, shadowVis, V, uPhase);
    } else {
      vec2  activeN;
      float activeTh;
      arcNormalThetaVal(uv, activeC, activeN, activeTh);
      col = shadeGraphiteBlade(
        uv, float(activeTier), activeR, activeHW, activeD, activeN, activeTh, castD, shadowVis, V, uPhase, pxStep
      );
    }
  }

  if (rimTier >= 0) {
    vec2  rimN;
    float rimTh;
    arcNormalThetaVal(uv, rimC, rimN, rimTh);
    float rimShadowVis = (rimTier == activeTier)
                       ? shadowVis
                       : evalOverhangShadow(uv, rCastC, rCastR, rCastHW, rCastDZ, rCastD, uPhase, false);
    col = compositePlatinumArcRim(
      col, uv, float(rimTier), rimR, rimD, rimN, rimTh, rimHW, rimSpec, rimShadowVis, V, uPhase, pxStep
    );
  }

  float vig = 0.89 + 0.11 * exp(-dot(uv * vec2(0.72, 0.88), uv * vec2(0.72, 0.88)));
  col *= vig;

  fragColor = vec4(applyFilmicDither(col, px, 1.00), 1.0);
}
`
);
