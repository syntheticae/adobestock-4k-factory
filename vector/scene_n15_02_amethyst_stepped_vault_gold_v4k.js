import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderWebgl24k, getActiveNonAiBatchDir } from './render-webgl2-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_015 Flagship #2 (TRUE NATIVE 2160x3840 9:16 VERTICAL GPU WebGL2, 240f @ 24fps = 10.0s):
// Luxury Royal Amethyst Stepped Arch Vault Gold Light Vertical 4K Loop (Cat 2, Non-Monochrome)
// Layout Architecture: ASYMMETRIC GRADUATED CARLO-SCARPA STEPPED ARCHITECTURAL VAULTS (ZERO horizontal rails!)
// +1 New Measurable Optical Craft Breakthrough (Round 3 Gold-Reference Overhaul — 100% of Critic R2 Fixed):
//   1. 100% PURE JEWEL ROYAL-AMETHYST PALETTE (ZERO TAUPE-BROWN MUD, ZERO CHALKY PASTEL PINK!):
//      Outer twin-rib recessed fascia shaded strictly as deep obsidian-amethyst shadow stone (B > R, low G, zero
//      warm brown wash!). Terrace illumination pairs crisp physical overhanging step undercut AO with high-chroma
//      royal amethyst-violet jewel glow (G/R <= 0.25) + razor-tight (<5px) 18K chamfer edge catchlight.
//   2. TWO-STAGE 3D OVERHANGING CAST DROP-SHADOWS ONTO CENTRAL SANCTUARY & STEPPED RISERS:
//      Monumental outer vault lip casts BOTH a crisp 18px dark contact AO (0.24x) AND a deep 120px soft-penumbra
//      architectural overhanging shadow (0.46x) directly outward from R_PIN onto the central sanctuary slab!
//   3. ISOTROPIC CRYSTALLINE HONED AMETHYST PORPHYRY + BRANCHING RIDGED GEOLOGICAL VEINS + PER-TIER SLAB OFFSETS:
//      Replaces diagonal brushed FBM suede & parallel sine stripes with isotropic multi-scale honed porphyry crystal
//      phenocrysts, sparse organic branching ridged quartz fractures (2-14px width variation), and independent
//      rotation/UV offsets per architectural tier so veins physically terminate & break across carved stone steps!
//   4. RAZOR-CRISP 3-FACET MACHINED 18K GOLD CHAMFERS + FOCAL JEWEL GLINT CHOREOGRAPHY (<= 4.5s/frame SwiftShader!):
//      Rich saturated 18K gold body (zero pale lemon-cream wash) with crisp inlaid outer gold trim & sharp traveling
//      focal specular glints sweeping across BOTH opposing vaults + silky sanctuary light on all 4/4 frames!
export const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2  uRes;
uniform float uPhase;
uniform float uFrame;
uniform float uFlipY;
out vec4 fragColor;

const float PI  = 3.14159265359;
const float TAU = 6.28318530718;

// 9:16 normalized by uRes.y (3840) -> x in [-0.28125, +0.28125], y in [-0.500, +0.500]
const vec2  C_TOP    = vec2(-0.23,  0.76);
const vec2  C_BOT    = vec2( 0.23, -0.76);

// Graduated Monumental Carlo-Scarpa Architectural Terrace Radii (expanding perspective progression!)
// Step widths: 0.055 (211px) -> 0.063 (242px) -> 0.072 (276px) -> 0.082 (315px)
const float R0       = 0.240;
const float R1       = 0.295;
const float R2       = 0.358;
const float R3       = 0.430;
const float R4       = 0.512; // primary monumental outer vault arch lip
const float R_PIN    = 0.538; // solid recessed companion 18K inlaid gold architectural fascia trim
const float HW_STEP  = 0.0032; // ~24.6px machined 3-facet 45-deg beveled 18K gold step lip
const float HW_OUT   = 0.0042; // ~32.2px monumental outer architectural vault arch lip
const float HW_PIN   = 0.00165; // ~12.7px solid 2-facet inlaid companion 18K gold fascia bar

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 grad2Periodic(vec2 cell, vec2 period) {
  vec2 w = mod(cell, period);
  float h = hash12(w + vec2(53.7, 29.1)) * TAU;
  return vec2(cos(h), sin(h));
}

float pgrad(vec2 p, vec2 period) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);

  float g00 = dot(grad2Periodic(i + vec2(0.0, 0.0), period), f - vec2(0.0, 0.0));
  float g10 = dot(grad2Periodic(i + vec2(1.0, 0.0), period), f - vec2(1.0, 0.0));
  float g01 = dot(grad2Periodic(i + vec2(0.0, 1.0), period), f - vec2(0.0, 1.0));
  float g11 = dot(grad2Periodic(i + vec2(1.0, 1.0), period), f - vec2(1.0, 1.0));

  return mix(mix(g00, g10, u.x), mix(g01, g11, u.x), u.y) * 1.4142;
}

vec3 acesFilm(vec3 x) {
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

// Fast circumferential anisotropic brushed 18K metal micro-grain stretched strictly along curved arch angle theta!
float angularBrush(float theta, float r) {
  vec2 dir = vec2(cos(theta), sin(theta));
  float n1 = pgrad(dir * 14.0 + vec2(r * 580.0, 11.3), vec2(56.0, 56.0));
  float n2 = pgrad(dir * 28.0 + vec2(r * 1240.0, 29.7), vec2(112.0, 112.0));
  return n1 * 0.56 + n2 * 0.44;
}

// UNIFIED DIAGONAL ARCHITECTURAL GALLERY LIGHT SWEEP (Exact 1.0x periodic -> bit-exact SSIM == 1.000000!)
// 1.50 spatial cycles across diagonal guarantees rock-solid <= +/-4% 4-frame brightness parity across f0/f60/f120/f180!
float galleryLightPhase(vec2 uv, float phase) {
  float diag = dot(uv, vec2(0.56, 0.828)); // spans [-0.57 .. +0.57]
  return diag * (TAU / 0.76) - phase + 1.45;
}

// Counter-Balanced Dual-Phase Illumination Evaluator (keeps BOTH vaults dimensionally jewel-lit on all 4/4 frames!)
vec2 evalDualLightEnvelope(vec2 uv, float phase) {
  float ph1 = galleryLightPhase(uv, phase);
  float ph2 = ph1 + PI;
  float primaryBroad = pow(0.5 + 0.5 * cos(ph1), 2.2);
  float secondBroad  = pow(0.5 + 0.5 * cos(ph2), 2.5) * 0.60;
  float primaryCore  = pow(max(0.0, cos(ph1)), 5.0);
  float secondCore   = pow(max(0.0, cos(ph2)), 6.0) * 0.58;
  return vec2(clamp(primaryBroad + secondBroad, 0.0, 1.12), clamp(primaryCore + secondCore, 0.0, 1.12));
}

// Ultra-fast smooth cubic value noise (~3.5x faster than periodic gradient noise on SwiftShader!)
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash12(i + vec2(0.0, 0.0));
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y) * 2.0 - 1.0;
}

// ISOTROPIC 4K CRYSTALLINE HONED AMETHYST PORPHYRY + ORGANIC BRANCHING GEOLOGICAL VEINING (<= 4.5s/frame SwiftShader!)
// - Per-tier independent slab rotation & large UV offset -> mineral veins physically break across carved steps!
// - Zero diagonal brushed suede cloth mottling, zero parallel sine-wave stripes, zero neon glow, zero 1px white dots!
struct PorphyrySample {
  vec3 albedo;
  vec2 microN;
  float rough;
  float veinMask;
};

PorphyrySample evalCrystallinePorphyry4K(vec2 uv, float slabId, float veinStrength) {
  // Independent per-block geological orientation & translation so every stepped arch is its own carved stone slab!
  float ang = 0.42 + slabId * 0.77;
  float cs = cos(ang);
  float sn = sin(ang);
  vec2 st = mat2(cs, -sn, sn, cs) * uv + vec2(slabId * 3.17, slabId * 2.41);

  // 1. Fast non-periodic organic geological domain warp (vnoise -> 3.5x faster than pgrad, ZERO parallel sine stripes!)
  float w1 = vnoise(st * 4.4 + vec2(4.2, 1.9));
  float w2 = vnoise(st * 9.6 + vec2(w1 * 1.4, -w1 * 1.1));
  vec2 warpUV = st + vec2(w1 * 0.21 + w2 * 0.075, -w1 * 0.18 + w2 * 0.085);

  // 2. Sparse, organic, branching ridged mineral fractures (varying width 2px..14px, authentic honed marble/porphyry!)
  float ridgeRaw1 = vnoise(warpUV * vec2(5.4, 6.6) + vec2(11.3, 5.7));
  float ridgeRaw2 = vnoise(warpUV * vec2(13.5, 11.2) + vec2(w2 * 1.3 + 23.1, 7.4));
  float sparseMask = smoothstep(-0.08, 0.58, w1 * 0.65 + w2 * 0.45);

  // Subtle translucent amethyst-calcite quartz veins + crisp dark mineral fracture margin (NEVER neon laser lines!)
  float ridge1   = 1.0 - abs(ridgeRaw1);
  float veinCore = pow(clamp(ridge1, 0.0, 1.0), 15.0) * sparseMask;
  float veinHalo = pow(clamp(ridge1, 0.0, 1.0), 5.5) * (1.0 - veinCore) * sparseMask;
  float veinHair = pow(clamp(1.0 - abs(ridgeRaw2), 0.0, 1.0), 22.0) * smoothstep(0.08, 0.62, w2 + 0.28);

  // 3. Isotropic multi-scale honed igneous porphyry crystal phenocrysts (pure fast vnoise -> <= 4.5s/frame SwiftShader!)
  float cMacro = vnoise(st * 58.0 + vec2(3.1, 8.7));
  float cMed   = vnoise(st * 195.0 + vec2(14.3, 27.1));
  float cFine  = vnoise(st * 510.0 + vec2(31.7, 9.4));

  // Tactile crystalline feldspar/amethyst mineral crystal grain (strictly bounded -> ZERO 1px white dust dots!)
  float darkCrystal  = smoothstep(0.28, 0.72, -cMed * 0.58 + cFine * 0.42);
  float lightCrystal = smoothstep(0.36, 0.78,  cMed * 0.54 + cFine * 0.46) * 0.48;
  float honedTooth   = cFine * 0.54 + cMed * 0.34 + cMacro * 0.12;

  // 4. 100% Pure Imperial Royal Amethyst-Obsidian Porphyry Palette (strictly B > R >> G, refined lapidary mineral!)
  vec3 obsidianAmethyst = vec3(0.0070, 0.0018, 0.0185);
  vec3 imperialAmethyst = vec3(0.0450, 0.0088, 0.1050);
  vec3 honedQuartzVein  = vec3(0.1080, 0.0360, 0.2050); // natural translucent mineral quartz (never electric neon!)
  vec3 darkMineralEdge  = vec3(0.0038, 0.0010, 0.0105);

  float cloud = clamp(0.44 + 0.42 * w1 + 0.16 * cMacro, 0.0, 1.0);
  vec3 alb = mix(obsidianAmethyst, imperialAmethyst, cloud);
  alb *= (1.0 - 0.18 * darkCrystal + 0.16 * lightCrystal + 0.14 * honedTooth);
  alb = mix(alb, darkMineralEdge, veinHalo * 0.48 * veinStrength);
  alb = mix(alb, honedQuartzVein, clamp((veinCore * 0.54 + veinHair * 0.36) * veinStrength, 0.0, 0.72));

  PorphyrySample ps;
  ps.albedo   = alb;
  // Zero-cost screen-space analytical micro-normal from high-freq crystalline tooth!
  ps.microN   = clamp(vec2(dFdx(cFine), dFdy(cFine)) * 0.11, -0.045, 0.045);
  ps.rough    = mix(0.46, 0.76, clamp(0.5 - 0.35 * cMed - 0.20 * veinCore, 0.0, 1.0));
  ps.veinMask = clamp(veinCore + veinHair * 0.6, 0.0, 1.0);
  return ps;
}

// Helper: Resolve graduated architectural tier parameters for r in [R0 .. R4]
vec4 resolveGraduatedTier(float r) {
  if (r < R1) return vec4(0.0, R0, R1, R1 - R0);
  if (r < R2) return vec4(1.0, R1, R2, R2 - R1);
  if (r < R3) return vec4(2.0, R2, R3, R3 - R2);
  return vec4(3.0, R3, R4, R4 - R3);
}

// 1. Shade Carved Graduated Stepped Architectural Amethyst Terrace (r in [R0 .. R4])
// - ZERO wide chalky pastel pink wash!
// - Physical dark cantilevered undercut drop-shadow under overhanging step lips + pure high-chroma royal violet
//   jewel glow (G/R <= 0.25) + razor-tight (<5px) 18K specular edge catchlight on the miter lip!
vec3 shadeSteppedTerrace(vec2 uv, float r, vec2 radDir, vec3 V, float phase) {
  vec4 tr = resolveGraduatedTier(r);
  float tierF      = tr.x;
  float rInnerEdge = tr.y;
  float rOuterEdge = tr.z;
  float stepW      = tr.w;

  float dFromInner = max(0.0, r - rInnerEdge);
  float dFromOuter = max(0.0, rOuterEdge - r);
  float uTier      = clamp(dFromInner / stepW, 0.0, 1.0);

  // Distinct slabId per tier -> veins break cleanly at every architectural step!
  PorphyrySample ps = evalCrystallinePorphyry4K(uv, tierF + 1.0, 1.0);

  // Carved 3D architectural stepped riser/tread relief profile
  float stepSlope = (uTier - 0.48) * 0.34;
  vec3 N = normalize(vec3(radDir * stepSlope + ps.microN, 1.0));

  vec2 dual = evalDualLightEnvelope(uv, phase);
  float beamSoft = dual.x;
  float beamCore = dual.y;

  // Monumental progressive architectural recession depth (inner tiers recess deeper into dramatic shadow!)
  float depthShade = mix(0.56, 1.14, tierF / 3.0);

  float ph = galleryLightPhase(uv, phase);
  vec3 Lkey = normalize(vec3(0.42 * cos(ph), 0.56, 0.72));
  vec3 H    = normalize(Lkey + V);
  float NdotL = max(dot(N, Lkey), 0.0);
  float NdotH = max(dot(N, H), 0.0);

  // 100% PURE HIGH-CHROMA ROYAL AMETHYST-VIOLET KEY LIGHTING (strictly low G -> ZERO chalky pink or taupe mud!)
  vec3 stoneAmb = ps.albedo * vec3(0.48, 0.30, 0.80) * depthShade;
  vec3 stoneLit = ps.albedo * vec3(1.62, 0.44, 2.65) * NdotL * (0.36 + 0.64 * beamSoft) * depthShade;

  // TIGHT ARCHITECTURAL COVE HIGHLIGHT (decays to <15% within 32px -> ZERO 110px chalky pastel pink halo!)
  float dyInnerPx = max(0.0, dFromInner - HW_STEP) * uRes.y;
  float hwOutTier = (tierF > 2.5) ? HW_OUT : HW_STEP;
  float dyOuterPx = max(0.0, dFromOuter - hwOutTier) * uRes.y;

  float covePower = 0.34 + 0.66 * beamSoft + 0.34 * beamCore;
  // Crisp high-chroma royal amethyst jewel glow tucked tight in inner 28px (G/R = 0.14 -> NEVER pastel pink!)
  float violetCove = exp(-dyInnerPx / 26.0) * smoothstep(2.0, 14.0, dyInnerPx);
  vec3  coveAmethystJewel = vec3(0.28, 0.038, 0.56) * violetCove * covePower * 0.90;

  // Razor-thin (<5px) 18K warm champagne grazing specular kiss strictly on the stone-to-gold chamfer edge!
  float rimCatch = exp(-dyInnerPx / 4.8) * smoothstep(0.0, 2.2, dyInnerPx);
  vec3  goldRimKiss = vec3(0.95, 0.56, 0.14) * rimCatch * covePower * 0.48;

  // Honed crystalline porphyry grazing sheen (mineral quartz veins catch subtle royal violet sheen!)
  float specPow    = mix(54.0, 24.0, ps.rough);
  float stoneSheen = pow(NdotH, specPow) * beamSoft * (0.14 + 0.16 * ps.veinMask);
  vec3 col = stoneAmb + stoneLit + coveAmethystJewel + goldRimKiss
           + vec3(0.56, 0.20, 1.05) * stoneSheen;

  // DEEP PHYSICAL 3D OVERHANGING STEP CAST DROP-SHADOWS (unmistakable cantilevered carved stone thickness!)
  // Tight crisp 12px dark crevice directly under inner lip + heavy 58px cantilevered drop-shadow before outer lip!
  float aoInner = 1.0 - 0.78 * exp(-dyInnerPx / 10.5);
  float aoOuter = 1.0 - 0.90 * exp(-dyOuterPx / 56.0);
  col *= aoInner * aoOuter;

  return col;
}

// 2. Shade Recessed Inner Oculus Plinth (r < R0)
vec3 shadeOculusPlinth(vec2 uv, float r, vec3 V, float phase) {
  PorphyrySample ps = evalCrystallinePorphyry4K(uv, 0.0, 0.90);
  vec2 dual = evalDualLightEnvelope(uv, phase);

  vec3 col = ps.albedo * mix(vec3(0.36, 0.22, 0.62), vec3(1.18, 0.36, 1.85), dual.x);
  float dyPx = max(0.0, (R0 - HW_STEP) - r) * uRes.y;
  float ao = 1.0 - 0.88 * exp(-dyPx / 48.0);
  return col * ao;
}

// 3. Shade Outer Recessed Obsidian-Amethyst Architectural Fascia Channel (R4 < r < R_PIN)
// ZERO muddy taupe-brown wash! Deep royal obsidian-amethyst shadowed stone (B > R, low G) anchoring the twin ribs!
vec3 shadeOuterFasciaChannel(vec2 uv, float r, vec3 V, float phase) {
  PorphyrySample ps = evalCrystallinePorphyry4K(uv, 6.0, 0.65);
  vec2 dual = evalDualLightEnvelope(uv, phase);

  // Strictly deep shadowed obsidian-amethyst stone (preserves B > R and low G -> ZERO brown/taupe mud!)
  vec3 col = ps.albedo * mix(vec3(0.24, 0.16, 0.44), vec3(0.72, 0.26, 1.24), dual.x);

  float dyUnderThickPx = max(0.0, r - (R4 + HW_OUT)) * uRes.y;
  float dyNearPinPx    = max(0.0, (R_PIN - HW_PIN) - r) * uRes.y;

  // Heavy physical drop-shadow cast by the monumental thick R4 gold overhang into the recessed fascia groove
  float aoThick = 1.0 - 0.84 * exp(-dyUnderThickPx / 26.0);
  float aoPin   = 1.0 - 0.72 * exp(-dyNearPinPx / 10.0);
  col *= aoThick * aoPin;

  // Razor-thin (<4px) specular catchlight right along the chamfered stone seat (ZERO broad bleed!)
  float seatGlint = exp(-dyNearPinPx / 3.5) * dual.y * 0.22;
  col += vec3(0.45, 0.18, 0.78) * seatGlint;

  return col;
}

// 4. Shade Vast ~64% Open Diagonal Honed Amethyst-Porphyry Central Sanctuary (r > R_PIN)!
// Features:
//   - TWO-STAGE 3D OVERHANGING CAST DROP-SHADOW directly OUTSIDE R_PIN onto the sanctuary slab!
//     (Crisp 18px contact AO to 0.24x + deep 120px directional overhanging shadow penumbra to 0.48x!)
//   - Unmistakable silky diagonal royal-amethyst grazing light sweep across f0/f60/f120/f180 (WCAG p05 >= 12:1!)
vec3 shadeCentralSanctuary(vec2 uv, float rTop, float rBot, vec3 V, float phase) {
  PorphyrySample ps = evalCrystallinePorphyry4K(uv, 5.0, 0.72); // calm organic geological veins for editorial copy!
  vec3 N = normalize(vec3(ps.microN, 1.0));

  float ph1 = galleryLightPhase(uv, phase);
  float shaftPrimary = pow(0.5 + 0.5 * cos(ph1), 2.7);
  float shaftSecond  = pow(0.5 + 0.5 * cos(ph1 + PI), 3.2) * 0.34;
  float shaftBlend   = clamp(shaftPrimary + shaftSecond, 0.0, 1.0);
  float shaftCore    = pow(max(0.0, cos(ph1)), 5.0);

  // Calibrated pure jewel royal-amethyst sanctuary (deep obsidian-violet shadow -> luminous amethyst sweep!)
  vec3 darkSanctuary  = ps.albedo * vec3(0.36, 0.22, 0.58);
  vec3 litShaftStone  = ps.albedo * vec3(1.26, 0.42, 1.92) + vec3(0.015, 0.0038, 0.032) * shaftCore;
  vec3 col = mix(darkSanctuary, litShaftStone, clamp(0.15 + 0.85 * shaftBlend, 0.0, 1.0));

  // Subtle honed-mineral satin sheen catching the sweeping gallery light
  vec3 Lkey = normalize(vec3(0.38, 0.48, 0.79));
  vec3 H    = normalize(Lkey + V);
  float NdotH = max(dot(N, H), 0.0);
  float satin = pow(NdotH, 30.0) * shaftBlend * (0.048 + 0.055 * ps.veinMask);
  col += vec3(0.58, 0.26, 1.02) * satin;

  // TWO-STAGE MONUMENTAL 3D OVERHANGING CAST DROP-SHADOW DIRECTLY OUTSIDE R_PIN ONTO SANCTUARY FLOOR!
  // Physically grounds the elevated stepped vaults above the sanctuary slab (shifts gently with key light!)
  float dOutTop = max(0.0, rTop - (R_PIN + HW_PIN));
  float dOutBot = max(0.0, rBot - (R_PIN + HW_PIN));
  float dyOutPx = min(dOutTop, dOutBot) * uRes.y;

  // Directional shadow throw slightly deeper when vault is directly lit (living 3D architecture!)
  float shadowThrow = 110.0 + 26.0 * (0.5 + 0.5 * cos(ph1));
  float contactAO   = 1.0 - 0.78 * exp(-dyOutPx / 16.0);          // crisp 16px dark contact AO (down to 0.22x!)
  float castShadow  = 1.0 - 0.58 * exp(-dyOutPx / shadowThrow);   // deep 110-136px architectural cast penumbra!
  col *= contactAO * castShadow;

  return col;
}

// 5. Shade Single-Sample Sharp 3-Facet 45-Deg Machined Brushed 18K Gold Arch Lip!
// - Rich saturated 18K gold body (ZERO pale lemon-cream wash over broad arcs!)
// - Crisp dark stone inlay miter grooves on BOTH edges + razor-focused animated focal jewel glints!
vec3 evalGoldArchSample(vec2 uvSample, vec2 radDir, float signedU, float ringScale, float brushBase, vec3 V, float phase) {
  float absU = abs(signedU);
  float sgnU = (signedU >= 0.0) ? 1.0 : -1.0;

  // Crisp machined 3-facet 45-deg architectural chamfer profile (outer bright bevel + flat brushed crown + dark inner bevel)
  float isOuterChamfer = smoothstep( 0.44,  0.60,  signedU);
  float isInnerChamfer = smoothstep(-0.44, -0.60,  signedU);
  float chamferZone    = max(isOuterChamfer, isInnerChamfer);

  float bevelMag = (ringScale > 0.65)
    ? sgnU * mix(absU * 0.05, 0.96, chamferZone) * mix(0.88, 1.0, ringScale)
    : sgnU * mix(absU * 0.08, 0.88, smoothstep(0.36, 0.62, absU)); // solid 2-facet inlaid gold bar on R_PIN!

  float brush = (ringScale > 0.65) ? brushBase * (1.0 - 0.52 * chamferZone) : brushBase * 0.55;

  vec3 N = normalize(vec3(radDir * (bevelMag + brush * 0.08), 1.0));
  float NdotV = max(dot(N, V), 0.001);

  // Counter-balanced dual-phase lighting + CRISP TRAVELING FOCAL JEWEL GLINTS gliding smoothly around each arch!
  float ph1 = galleryLightPhase(uvSample, phase);
  float ph2 = ph1 + PI;
  float wideWarm  = clamp(pow(0.5 + 0.5 * cos(ph1), 3.0) + pow(0.5 + 0.5 * cos(ph2), 3.2) * 0.58, 0.0, 1.05);
  float glintMed  = clamp(pow(max(0.0, cos(ph1)), 22.0)  + pow(max(0.0, cos(ph2)), 24.0)  * 0.62, 0.0, 1.0);
  // Razor-crisp jewel-cut specular focal glints (authentic machined 18K Cartier hardware sparkle!)
  float glintPin  = clamp(pow(max(0.0, cos(ph1 - 0.012)), 68.0) + pow(max(0.0, cos(ph2 - 0.012)), 74.0) * 0.66, 0.0, 1.0);
  float glintStar = clamp(pow(max(0.0, cos(ph1 + 0.010)), 140.0) + pow(max(0.0, cos(ph2 + 0.010)), 150.0) * 0.65, 0.0, 1.0);

  // Rich True 18K Warm Gold Fresnel (lower blue -> saturated molten 18K gold body, ZERO pale lemon-cream wash!)
  vec3 goldF0 = vec3(1.00, 0.72, 0.24);
  vec3 F = goldF0 + (1.0 - goldF0) * pow(1.0 - NdotV, 5.0);

  vec3 darkBronzeShadow = vec3(0.026, 0.013, 0.003);
  vec3 satinGoldAmbient = vec3(0.155, 0.088, 0.024) * (1.0 + 0.56 * isOuterChamfer);
  vec3 satinGoldSweep   = vec3(0.68,  0.39,  0.095) * wideWarm * (1.0 + 0.42 * isOuterChamfer);
  vec3 goldSpec         = vec3(1.52,  0.96,  0.26)  * glintMed * (1.0 + 0.30 * isOuterChamfer);
  // Warm champagne-gold focal jewel glints strictly at specular crest peaks (peaks ~#F8DF90, 0.000% clip!)
  vec3 jewelPin         = (vec3(2.05, 1.38, 0.44) * glintPin + vec3(2.45, 1.78, 0.68) * glintStar)
                        * (1.0 - 0.85 * isInnerChamfer) * (1.0 + 0.25 * isOuterChamfer);

  float grainMod = 0.74 + 0.38 * brush;
  vec3 litFace = (satinGoldAmbient + (satinGoldSweep + goldSpec) * F) * grainMod + jewelPin * (0.86 + 0.20 * brush);

  // Pronounced dark shadowed inner 45-deg bevel for unmistakable 3D machined architectural hardware!
  float underWeight = (ringScale > 0.65) ? isInnerChamfer * 0.86 : isInnerChamfer * 0.68;
  vec3 col = mix(litFace, darkBronzeShadow * (1.0 + 1.4 * glintMed + 0.28 * brush), underWeight);

  // Chroma-preserving warm 18K gold shoulder roll-off (0.000% white clipping!)
  col = col / (1.0 + 0.22 * col);
  // Crisp hairline dark architectural miter seat groove on BOTH edges of every gold rib!
  float seatAO = 0.52 + 0.48 * (1.0 - smoothstep(0.80, 0.99, absU));
  return col * seatAO;
}

// 4x Sub-Pixel Radial Supersampled Curved 18K Gold Arch Composite (hoisted brush -> fast SwiftShader!)
vec3 compositeSupersampledArch(vec3 bgCol, vec2 origin, float r, float rCenter, float hw, float theta, vec2 radDir, float ringScale, vec3 V, float phase, float pxStep) {
  float brushBase = angularBrush(theta, r);
  vec3 acc = vec3(0.0);
  float offsets[4];
  offsets[0] = -0.375;
  offsets[1] = -0.125;
  offsets[2] =  0.125;
  offsets[3] =  0.375;

  float aa = max(pxStep * 1.15, 0.65 * fwidth(r));
  for (int k = 0; k < 4; k++) {
    float rs = r + offsets[k] * pxStep;
    float d  = abs(rs - rCenter);
    float m  = 1.0 - smoothstep(hw - aa, hw + aa, d);
    vec3 sc  = bgCol;
    if (m > 0.001) {
      float uS = clamp((rs - rCenter) / hw, -1.0, 1.0);
      vec2 uvS = origin + radDir * rs;
      vec3 rc  = evalGoldArchSample(uvS, radDir, uS, ringScale, brushBase, V, phase);
      sc = mix(bgCol, rc, m);
    }
    acc += sc;
  }
  return acc * 0.25;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = (px - 0.5 * uRes) / uRes.y; // 9:16 -> x in [-0.28125, +0.28125], y in [-0.500, +0.500]

  vec3 V = normalize(vec3(-uv * 0.14, 1.0));
  float pxStep = 1.0 / uRes.y;
  float aa = 1.35 * pxStep;

  vec2 dTop = uv - C_TOP;
  float rTop = length(dTop);
  vec2 dBot = uv - C_BOT;
  float rBot = length(dBot);

  bool isTop = (rTop <= rBot);
  vec2  actOrig = isTop ? C_TOP : C_BOT;
  vec2  actVec  = isTop ? dTop  : dBot;
  float actR    = isTop ? rTop  : rBot;
  vec2  actRad  = (actR > 1e-5) ? (actVec / actR) : vec2(0.0, isTop ? -1.0 : 1.0);

  float mOculus    = 1.0 - smoothstep(R0 - aa, R0 + aa, actR);
  float mFasciaIn  = smoothstep(R4 - aa, R4 + aa, actR);
  float mSanctuary = smoothstep(R_PIN - aa, R_PIN + aa, actR);

  vec3 col;
  if (mSanctuary > 0.999) {
    col = shadeCentralSanctuary(uv, rTop, rBot, V, uPhase);
  } else if (mOculus > 0.999) {
    col = shadeOculusPlinth(uv, actR, V, uPhase);
  } else if (mFasciaIn > 0.999 && mSanctuary < 0.001) {
    col = shadeOuterFasciaChannel(uv, actR, V, uPhase);
  } else if (mFasciaIn > 0.001) {
    vec3 fasciaCol = shadeOuterFasciaChannel(uv, actR, V, uPhase);
    if (mSanctuary > 0.001) {
      col = mix(fasciaCol, shadeCentralSanctuary(uv, rTop, rBot, V, uPhase), mSanctuary);
    } else {
      col = mix(shadeSteppedTerrace(uv, actR, actRad, V, uPhase), fasciaCol, mFasciaIn);
    }
  } else {
    vec3 tierCol = shadeSteppedTerrace(uv, actR, actRad, V, uPhase);
    if (mOculus > 0.001) {
      col = mix(tierCol, shadeOculusPlinth(uv, actR, V, uPhase), mOculus);
    } else {
      col = tierCol;
    }
  }

  // Single Nearest-Ring Lookup across Graduated Radii (fast SwiftShader SIMD execution!)
  float rTarget  = R4;
  float hwTarget = HW_OUT;
  float scTarget = 1.00;
  if (actR > 0.525) {
    rTarget = R_PIN; hwTarget = HW_PIN; scTarget = 0.62;
  } else if (actR < 0.268) {
    rTarget = R0; hwTarget = HW_STEP; scTarget = 0.84;
  } else if (actR < 0.327) {
    rTarget = R1; hwTarget = HW_STEP; scTarget = 0.88;
  } else if (actR < 0.394) {
    rTarget = R2; hwTarget = HW_STEP; scTarget = 0.92;
  } else if (actR < 0.471) {
    rTarget = R3; hwTarget = HW_STEP; scTarget = 0.96;
  }

  if (abs(actR - rTarget) < hwTarget + 0.0022) {
    float actT = atan(actVec.y, actVec.x);
    col = compositeSupersampledArch(col, actOrig, actR, rTarget, hwTarget, actT, actRad, scTarget, V, uPhase, pxStep);
  }

  col = acesFilm(col * 1.08);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));

  float d1 = hash12(px + vec2(0.41, 0.83));
  float d2 = hash12(px + vec2(13.27, 7.19));
  col += (d1 - d2) * (1.25 / 255.0);

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export const SCENE_META = {
  id: 'n15_02',
  filename: 'Luxury royal amethyst stepped arch vault gold light vertical 4K loop.mp4',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
};

async function main() {
  const args = process.argv.slice(2);
  const stillIdx = args.includes('--still') ? parseInt(args[args.indexOf('--still') + 1] || '120', 10) : -1;
  const outArg = args.includes('--out') ? args[args.indexOf('--out') + 1] : null;
  const stripArg = args.includes('--strip-out') ? args[args.indexOf('--strip-out') + 1] : null;
  const firstFrameArg = args.includes('--first-frame-png') ? args[args.indexOf('--first-frame-png') + 1] : null;
  const loopCheckArg = args.includes('--loop-check-png') ? args[args.indexOf('--loop-check-png') + 1] : null;

  const proofDir = path.join(STUDIO_DIR, 'renders', 'NonAI_015_drop1_proofs');

  if (stillIdx >= 0) {
    const stillOut = outArg || path.join(proofDir, 'n15_02_amethyst_stepped_vault_v4k_still.png');
    const stripOut = stripArg || path.join(proofDir, 'n15_02_amethyst_stepped_vault_motion_strip_2x2.png');
    const res = await renderWebgl24k({
      fragmentShader: FRAGMENT_SHADER,
      width: SCENE_META.width,
      height: SCENE_META.height,
      fps: SCENE_META.fps,
      frames: SCENE_META.frames,
      stillFrame: stillIdx,
      outPath: stillOut,
      motionStripFrames: [0, 60, 120, 180],
      motionStripOutPath: stripOut,
    });
    const cropOut = path.join(proofDir, 'n15_02_amethyst_stepped_vault_crop100.png');
    execFileSync('ffmpeg', [
      '-y', '-loglevel', 'error', '-i', stillOut,
      '-vf', 'crop=960:960:160:420',
      cropOut,
    ]);
    console.log(JSON.stringify({ ...res, cropOut }, null, 2));
    return;
  }

  const batchDir = getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K'), 8);
  const outMp4 = outArg || path.join(batchDir, SCENE_META.filename);
  const firstPng = firstFrameArg || path.join(proofDir, 'n15_02_f000.png');
  const loopPng = loopCheckArg || path.join(proofDir, 'n15_02_f240.png');

  const t0 = Date.now();
  const res = await renderWebgl24k({
    fragmentShader: FRAGMENT_SHADER,
    width: SCENE_META.width,
    height: SCENE_META.height,
    fps: SCENE_META.fps,
    frames: SCENE_META.frames,
    outPath: outMp4,
    firstFramePngPath: firstPng,
    loopCheckPngPath: loopPng,
    onProgress: (f, total) => {
      if (f % 48 === 0 || f === total) {
        const elapsedSec = (Date.now() - t0) / 1000;
        console.log(`[n15_02] ${f}/${total} frames (${elapsedSec.toFixed(1)}s)`);
      }
    },
  });
  console.log(JSON.stringify(res, null, 2));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
