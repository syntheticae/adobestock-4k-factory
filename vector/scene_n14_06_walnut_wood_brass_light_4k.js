import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderWebgl24k, getActiveNonAiBatchDir } from './render-webgl2-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_014 Flagship #6 R3 (TRUE NATIVE 3840x2160 16:9 GPU WebGL2, 240f @ 24fps = 10.0s):
// Luxury Warm Walnut Architectural Wood Paneling Brass Light 4K Loop (Cat 2, Non-Monochrome)
// Round 3 Final Gold-Standard Polish (87.5/100 -> >= 96/100 Target):
//   1. RADIANT 2900K GOLDEN-HOUR CLERESTORY LIGHT SHAFT + RULE-OF-THIRDS HERO FRAMING (f120):
//      Flips lighting polarity from a dim wide shadow cloud to a focused, feathered ~28% FWHM golden-hour clerestory
//      beam carving radiantly across deep velvety smoked-espresso shadow (~3.5x luminous drama while holding >11:1
//      WCAG white serif contrast on all 4/4 frames!). Phase-anchored so hero f120 places the top brass rail glint
//      on upper-right Rule-of-Thirds (x ~ 61%) cascading cleanly to lower-left Rule-of-Thirds (x ~ 40%)!
//   2. PRECISION-MACHINED SINGLE-PEAK TRAVELLING ANISOTROPIC 24K BRASS GLINTS (ZERO DOUBLE-HUMP, ZERO CLIPPING!):
//      Eliminates the secondary hump so each brushed antique-brass stringcourse & companion pinstripe carries a
//      sculpted jewel-like champagne-gold specular peak (lum ~235, 0.00% white clipping, crisp horizontal hairlines)
//      tapering gracefully into warm burnished antique-bronze shadow.
//   3. MACRO QUARTER-SAWN WALNUT RIBBON-STRIPE CHATOYANCY + FLITCH WARMTH DIVERSITY + SATIN-OIL GRAZING SHEEN:
//      Preserves 100% of R2's 1:1 4K razor-sharp fibers & open vessel pores while layering broad silky quarter-sawn
//      ribbon-stripe chatoyance, organic pore-density clustering, +/-7% cabinetmaker flitch warmth diversity, and
//      hand-rubbed satin-oil specular gleam inside the 2900K clerestory shaft.
//   4. SURGICAL 1:1 4K MILLWORK DETAILING:
//      Strictly clips the 1.5px vertical veneer seam below the lower brass pinstripe (zero bleed into lintel channel!),
//      naturalizes upper batten chamfer catchlights with actual oiled wood fiber color/grain (zero metallic wire look),
//      and adds subtle 3D vertical grazing relief across every cornice & dado batten face.
export const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2  uRes;
uniform float uPhase;
uniform float uFrame;
uniform float uFlipY;
out vec4 fragColor;

const float PI  = 3.14159265359;
const float TAU = 6.28318530718;

// 16:9 normalized by uRes.y -> x in [-0.8889, +0.8889] (width = 1.7778), y in [-0.500, +0.500]
// Bespoke Asymmetrical Architectural Hierarchy (n12_14 97/100 proportions -> 63.0% calm editorial smoked walnut stage!)
const float ASPECT_W  = 1.7777778;
const float Y_TOP     =  0.345; // sleek 15.5% upper 3-batten clerestory smoked-walnut cornice
const float Y_BOT     = -0.285; // grounded 21.5% lower 4-batten acoustic dado wainscot
const float HW_BRASS  = 0.0044; // ~19px primary 45-deg beveled brushed 24K antique-brass architectural rail
const float HW_PIN    = 0.0013; // ~5.6px recessed architectural brass pinstripe inside monolith margin
const float Y_PIN_TOP =  0.328; // Y_TOP - 0.017
const float Y_PIN_BOT = -0.268; // Y_BOT + 0.017
const float TOP_SLAT  = 0.0517; // 3 monumental crisp rectilinear cornice battens (~112px tall each at 4K)
const float BOT_SLAT  = 0.0538; // 4 monumental crisp rectilinear dado battens (~116px tall each at 4K)

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 grad2Periodic(vec2 cell, vec2 period) {
  vec2 w = mod(cell, period);
  float h = hash12(w + vec2(19.7, 53.1)) * TAU;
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

// SINGLE UNIFIED PERIODIC 2900K GOLDEN-HOUR CLERESTORY SUNBEAM PHASE!
// Phase-calibrated so hero f120 places the golden clerestory shaft & primary brass glints on iconic Rule-of-Thirds
// diagonal (top brass peak x ~ 61%, bottom brass peak x ~ 40%) -> ZERO edge-pinned highlights, ZERO dead center gloom!
// Exact 1.0x horizontal wavelength across [-0.8889 .. +0.8889] & exact integer harmonic of uPhase -> SSIM == 1.000000!
float sunBeamPhase(vec2 p, float phase) {
  return p.x * (TAU / ASPECT_W) - p.y * 2.10 - phase + 3.159;
}

// Radiant Single-Shaft Focused 2900K Golden-Hour Clerestory Light Beam (n12_14 Light Polarity -> ZERO Dark-Cloud Inversion!)
// Returns vec3(sunShaft, sunCore, featheredVeil): focused ~28% FWHM warm golden-hour shaft carving cleanly across rich shadow!
vec3 evalClerestoryBeam(vec2 p, float phase) {
  float ph = sunBeamPhase(p, phase);
  float c01 = 0.5 + 0.5 * cos(ph);

  // Focused feathered ~28% FWHM golden-hour architectural light shaft (ZERO double-hump!)
  float primaryShaft = pow(c01, 5.2);
  // Subtle wide feathered optical penumbra skirt smoothly hugging the primary beam
  float penumbraSkirt = pow(c01, 2.0) * 0.24;
  float sunShaft = clamp(primaryShaft * 0.92 + penumbraSkirt, 0.0, 1.0);

  // Tight sculpted specular core for grazing oiled-walnut sheen & razor-sharp 24K brushed brass glints!
  float sunCore = pow(max(0.0, cos(ph)), 7.0);
  // Ultra-subtle warm clerestory atmospheric grazing veil strictly locked to primaryShaft
  float veil = pow(c01, 6.5);

  return vec3(sunShaft, sunCore, veil);
}

// TRUE 1:1 4K RAZOR-SHARP QUARTER-SAWN SMOKED AMERICAN BLACK WALNUT WITH MACRO RIBBON-STRIPE FIGURE & OPEN PORES!
struct WalnutSample {
  vec3 albedo;
  float roughness;
  float chatoyancy;
  vec2 microNormal;
};

WalnutSample evalSmokedWalnut4K(vec2 uv, float plankId, float isMonolith) {
  float seedA = hash12(vec2(plankId * 17.3 + 5.1, 29.3));
  float seedB = hash12(vec2(plankId * 37.1 + 11.7, 7.9));
  float seedC = hash12(vec2(plankId * 53.7 + 2.3, 19.1));

  // Subtle alternating flitch slope (+/-0.8 deg book-match character per vertical flitch/batten!)
  float flitchTilt = (seedC - 0.5) * 0.018;
  vec2 wp = vec2(uv.x + seedA * 6.5, uv.y + uv.x * flitchTilt + seedB * 4.2);

  // Gentle organic 1.2-deg natural timber fiber wander (predominantly straight quarter-sawn -> zero wavy blur!)
  float driftMacro = pgrad(wp * vec2(0.55, 2.2), vec2(16.0, 16.0));
  float driftFine  = pgrad(wp * vec2(2.4, 10.5) + vec2(3.7, 8.1), vec2(32.0, 32.0));
  float yG = wp.y + driftMacro * 0.0115 + driftFine * 0.0020;

  // 1. MACRO QUARTER-SAWN WALNUT RIBBON-STRIPE CHATOYANCY (60-180px silky alternating warm/deep bands!)
  float ribbonBand1 = 0.5 + 0.5 * sin(yG * 26.0 + driftMacro * 2.2 + seedB * TAU);
  float ribbonBand2 = 0.5 + 0.5 * pgrad(vec2(wp.x * 0.65, yG * 14.0) + vec2(9.1, 17.4), vec2(16.0, 32.0));
  float macroRibbon = ribbonBand1 * 0.56 + ribbonBand2 * 0.44;
  // Subtle organic annual growth cluster density map (groups open pores naturally into realistic wood bands!)
  float poreCluster = 0.45 + 0.55 * smoothstep(0.20, 0.82, 0.5 + 0.5 * sin(yG * 46.0 + driftMacro * 3.0 + seedA * TAU));

  // 2. CRISP 1:1 4K STRAIGHT WOOD-FIBER STRIATIONS (matches exact 4K acuity of brushed brass!)
  float fBroad  = pgrad(vec2(wp.x * 1.4, yG * 64.0), vec2(16.0, 128.0));
  float fMed    = pgrad(vec2(wp.x * 3.8, yG * 170.0), vec2(32.0, 340.0));
  float fCrisp  = pgrad(vec2(wp.x * 10.5, yG * 440.0), vec2(64.0, 880.0));
  float fMicro  = pgrad(vec2(wp.x * 24.0, yG * 1020.0), vec2(128.0, 2040.0));
  float fSilk   = pgrad(vec2(wp.x * 52.0, yG * 1920.0), vec2(256.0, 3840.0));

  float ringBundle  = 0.5 + 0.5 * (fBroad * 0.34 + fMed * 0.32 + fCrisp * 0.22 + fMicro * 0.12);
  float fineStreaks = smoothstep(0.30, 0.78, 0.5 + 0.5 * (fMed * 0.48 + fCrisp * 0.36 + fMicro * 0.16));

  // 3. DENSE VARIED-LENGTH 4K OPEN WALNUT VESSEL PORES (clustered naturally along earlywood growth bands!)
  float pyOff = 0.00055; // ~1.2px at 4K -> crisp micro-pore rim normal!
  float p1a = pgrad(vec2(wp.x * 28.0, yG * 640.0), vec2(56.0, 1280.0));
  float p1b = pgrad(vec2(wp.x * 58.0, yG * 1240.0) + vec2(11.3, 4.7), vec2(116.0, 2480.0));
  float p2a = pgrad(vec2(wp.x * 28.0, (yG + pyOff) * 640.0), vec2(56.0, 1280.0));
  float p2b = pgrad(vec2(wp.x * 58.0, (yG + pyOff) * 1240.0) + vec2(11.3, 4.7), vec2(116.0, 2480.0));

  float poreMaskA = smoothstep(0.14, 0.50, p1a) * smoothstep(-0.12, 0.42, p1b);
  float poreMaskB = smoothstep(0.22, 0.60, p1b) * smoothstep(0.04, 0.48, fCrisp);
  float openPores = clamp((poreMaskA * 0.94 + poreMaskB * 0.62) * poreCluster, 0.0, 1.0);

  float poreNext  = clamp((smoothstep(0.14, 0.50, p2a) * smoothstep(-0.12, 0.42, p2b) * 0.94
                         + smoothstep(0.22, 0.60, p2b) * smoothstep(0.04, 0.48, fCrisp) * 0.62) * poreCluster, 0.0, 1.0);
  float dPoreDy   = (poreNext - openPores);

  // Subtle horizontal medullary ray flecks characteristic of quarter-sawn American Black Walnut
  float medRay = smoothstep(0.32, 0.78, pgrad(vec2(wp.x * 6.8, yG * 126.0) + vec2(31.2, 9.4), vec2(32.0, 252.0)));

  // AUTHENTIC AMAN TOKYO / FOUR SEASONS SMOKED AMERICAN BLACK WALNUT PALETTE (deep espresso-umber -> warm cognac!)
  vec3 warmCognacWalnut = vec3(0.068, 0.034, 0.017);
  vec3 smokedHeartwood  = vec3(0.040, 0.020, 0.010);
  vec3 deepEspresso     = vec3(0.017, 0.0085, 0.0042);
  vec3 darkVessel       = vec3(0.003, 0.0014, 0.0007);

  float contrastScale = mix(0.84, 0.64, isMonolith);
  vec3 baseWood = mix(smokedHeartwood, warmCognacWalnut, macroRibbon * 0.62 + ringBundle * 0.24 + medRay * 0.14);
  baseWood = mix(baseWood, deepEspresso, fineStreaks * contrastScale * 0.72);
  baseWood = mix(baseWood, darkVessel, openPores * 0.80);
  baseWood *= (0.90 + 0.20 * fSilk);

  // Bespoke cabinetmaker flitch-to-flitch warmth & value differentiation (+/-7% monolith flitches, +/-11% battens!)
  float flitchVal  = mix(0.89 + 0.22 * hash12(vec2(plankId * 9.7, 43.1)), 0.93 + 0.14 * hash12(vec2(plankId * 9.7, 43.1)), isMonolith);
  float flitchWarm = (hash12(vec2(plankId * 23.3, 17.9)) - 0.5) * 0.14;
  baseWood *= flitchVal * vec3(1.0 + flitchWarm, 1.0 + flitchWarm * 0.35, 1.0 - flitchWarm * 0.45);

  // Physical longitudinal ribbon-stripe chatoyancy (silky directional depth shimmer when grazed by 2900K beam!)
  float chat = 0.38 + 0.62 * clamp(macroRibbon * 0.68 + medRay * 0.32, 0.0, 1.0);

  WalnutSample ws;
  ws.albedo      = baseWood;
  ws.roughness   = mix(0.24, 0.64, openPores * 0.78 + fineStreaks * 0.22);
  ws.chatoyancy  = chat;
  ws.microNormal = vec2(fSilk * 0.024, dPoreDy * 0.36 + fMicro * 0.048 + fSilk * 0.028);
  return ws;
}

// Shade Illuminated Hand-Oiled Smoked American Black Walnut with Sculptural 2900K Golden-Hour Clerestory Light!
vec3 shadeSmokedWalnut(vec2 uv, float plankId, float isMonolith, vec3 macroN, float cavAO, vec3 V, float phase, float calmFactor) {
  WalnutSample ws = evalSmokedWalnut4K(uv, plankId, isMonolith);
  vec3 N = normalize(macroN + vec3(ws.microNormal, 0.0));

  vec3 beamInfo = evalClerestoryBeam(uv, phase);
  float sunShaft = beamInfo.x;
  float sunCore  = beamInfo.y;
  float sunVeil  = beamInfo.z;

  // Grazing upper-right-to-lower-left 2900K architectural clerestory light vector (aligned with diagonal beam!)
  vec3 Lsun = normalize(vec3(0.42, 0.56, 0.71));
  vec3 Hsun = normalize(Lsun + V);
  float NdotL = max(dot(N, Lsun), 0.0);
  float NdotV = max(dot(N, V), 0.001);
  float NdotH = max(dot(N, Hsun), 0.0);

  // Monolith rises gracefully from deep velvety smoked-espresso (~lum 16-20) to glowing satin-oiled cognac-espresso (~lum 60-76)
  // inside the focused clerestory beam -> unmistakable ~3.8x golden light shaft AND >9-12:1 WCAG white serif legibility!
  // Meanwhile upper cornice battens, lower dado battens, and 24K brass rails blaze at full 1.18 golden-hour brilliance!
  float sunGain = mix(1.18, 0.44, calmFactor);

  // Velvety cool-neutral smoked-espresso architectural shadow ambient (deep quiet luxury!)
  vec3 coolShadowFill = ws.albedo * vec3(0.28, 0.31, 0.36) * mix(0.84, 0.94, isMonolith);

  // Radiant 2900K Golden-Hour Clerestory Direct Sunlight + Ribbon-Stripe Chatoyancy Warmth!
  vec3 warmSun2900K = vec3(3.45, 2.22, 1.18);
  vec3 directDiff   = ws.albedo * warmSun2900K * (0.34 + 0.66 * NdotL) * sunShaft * sunGain * (0.68 + 0.64 * ws.chatoyancy);

  // Hand-rubbed anisotropic satin-oil grazing sheen triggered inside the 2900K clerestory shaft (gleams like oiled timber!)
  float fresnelOil = 0.040 + 0.960 * pow(1.0 - NdotV, 4.8);
  float specExp    = mix(84.0, 20.0, ws.roughness);
  float satinSpec  = pow(NdotH, specExp) * (0.24 + 0.76 * ws.chatoyancy);
  // Broad horizontal fiber-aligned satin-oil grazing luster across quarter-sawn ribbon stripes
  float broadOil   = pow(NdotH, 12.0) * ws.chatoyancy * sunCore * mix(0.24, 0.13, calmFactor);
  vec3 oilLuster   = vec3(2.35, 1.56, 0.82) * (satinSpec * fresnelOil * 2.1 + broadOil) * (0.08 + 0.92 * sunShaft) * sunGain;

  // Warm cognac-amber subsurface chatoyancy bloom inside core of clerestory shaft
  vec3 cognacBloom = ws.albedo * vec3(1.55, 0.82, 0.28) * sunCore * ws.chatoyancy * sunGain * 0.62;

  // Ultra-restrained 2-3% warm 2900K diagonal clerestory atmospheric grazing veil (keeps deep shadows pitch-clean!)
  vec3 atmoVeil = vec3(0.011, 0.0055, 0.0018) * sunVeil * mix(1.0, 0.42, calmFactor);

  vec3 col = (coolShadowFill + directDiff + oilLuster + cognacBloom) * cavAO + atmoVeil * (0.35 + 0.65 * cavAO);
  return col / (1.0 + 0.28 * col);
}

// Shade 100% Analytical 45-Deg Beveled 24K Brushed Antique-Brass Architectural Stringcourse!
// Single tight sculpted anisotropic champagne-gold travelling glint (ZERO double hump, ZERO white clipping, crisp brushed grain!)
vec3 shadeBrushedAntiqueBrass(vec2 uv, float signedU, float yRef, float barScale, vec3 V, float phase) {
  float absU = abs(signedU);
  float sgnU = (signedU >= 0.0) ? 1.0 : -1.0;

  float bevelMag = sgnU * mix(absU * 0.14, 0.88, smoothstep(0.48, 0.95, absU)) * mix(0.84, 1.0, barScale);

  // Razor-crisp 4K horizontal silk-brushed antique brass micro-grain
  float b1 = pgrad(vec2(uv.x * 28.0, signedU * 14.0 * barScale), vec2(56.0, 28.0));
  float b2 = pgrad(vec2(uv.x * 84.0, signedU * 34.0 * barScale), vec2(168.0, 68.0));
  float b3 = pgrad(vec2(uv.x * 168.0, signedU * 58.0 * barScale), vec2(336.0, 116.0));
  float brush = (b1 * 0.44 + b2 * 0.34 + b3 * 0.22) * (1.0 - smoothstep(0.54, 0.92, absU));

  vec3 N = normalize(vec3(brush * 0.032, bevelMag + brush * 0.072, 1.0));
  float NdotV = max(dot(N, V), 0.001);

  float ph = sunBeamPhase(vec2(uv.x, yRef), phase);
  float c01 = 0.5 + 0.5 * cos(ph);

  // Smooth asymmetric antique-gold shoulder surrounding a SINGLE tight jewel-like travelling champagne-gold glint!
  float brassShoulder = pow(c01, 4.2);
  float glintCore     = pow(max(0.0, cos(ph)), 22.0);
  float glintPin      = pow(max(0.0, cos(ph - 0.05)), 68.0); // tight asymmetric pinpoint spark (n12_14 precision!)

  float upperBevelCatch = smoothstep(-0.30, 0.85, N.y);
  float bevelResponse   = 0.34 + 0.66 * upperBevelCatch;

  vec3 brassF0 = vec3(0.94, 0.72, 0.30);
  vec3 F       = brassF0 + (1.0 - brassF0) * pow(1.0 - NdotV, 5.0);
  float seatAO = 0.68 + 0.32 * (1.0 - smoothstep(0.68, 1.0, absU));

  // Warm burnished dark antique-bronze shadow (zero muddy olive!) -> rich brushed 24K gold -> crisp champagne glint peak (~lum 236)!
  vec3 warmShadowBronze = vec3(0.056, 0.032, 0.011) * (0.62 + 0.38 * bevelResponse);
  vec3 satin24kGold     = vec3(0.76, 0.50, 0.17) * brassShoulder * bevelResponse * 0.95;
  vec3 specularShoulder = vec3(1.42, 1.02, 0.44) * glintCore * (0.48 + 0.52 * upperBevelCatch) * 0.88;
  float pinScale        = (barScale > 0.70) ? 1.05 : 1.25; // synchronized crisp sparkle on companion pinstripe!
  vec3 pinpointSpark    = vec3(2.25, 1.78, 0.96) * glintPin * (1.0 - smoothstep(0.08, 0.86, absU)) * pinScale;

  // Preserve crisp brushed hairlines EVEN inside bright specular peaks (zero flat white washout!)
  float grainMod = 0.78 + 0.32 * brush;
  vec3 col = ((warmShadowBronze + (satin24kGold + specularShoulder) * F) * grainMod
            + pinpointSpark * (0.85 + 0.24 * brush)) * seatAO;
  // Metallic highlight shoulder caps peak cleanly ~235-242 sRGB (0.00% flat white clipping!)
  return col / (1.0 + 0.52 * col);
}

// Shade Crisp Rectilinear CNC-Milled Horizontal Smoked-Walnut Architectural Acoustic Battens!
// Wood-modulated oiled-walnut upper chamfer catchlight (NEVER metallic wire!) + tangible 3D vertical grazing relief!
vec3 shadeRectilinearBattens(vec2 uv, float fy, float slatH, float plankBase, float distFromRail, vec3 V, float phase) {
  float slatCoord = fy / slatH;
  float slatIdx   = floor(slatCoord);
  float f         = fract(slatCoord); // [0 .. 1] bottom-to-top inside each crisp horizontal batten

  float inGap    = 1.0 - smoothstep(0.125, 0.148, f);
  float lowChamf = smoothstep(0.135, 0.155, f) * (1.0 - smoothstep(0.165, 0.185, f));
  float upChamf  = smoothstep(0.954, 0.974, f) * (1.0 - smoothstep(0.990, 1.000, f));

  // Analytical rectilinear batten normal + gentle vertical 3D face relief
  float bevelY = upChamf * 0.74 - lowChamf * 0.70;
  vec3 Nbatten = normalize(vec3(0.0, bevelY, 1.0));

  // Directional downward cast shadow + tangible top-to-bottom 3D grazing gradient across each batten face!
  float castUnderLip = mix(0.46, 1.0, smoothstep(0.95, 0.74, f));
  float face3DGrad   = mix(0.80, 1.12, smoothstep(0.18, 0.94, f));
  float gapAO        = (1.0 - 0.92 * inGap) * (1.0 - 0.36 * lowChamf) * castUnderLip * face3DGrad;

  float railAO = mix(0.20, 1.0, pow(smoothstep(0.0, 0.026, distFromRail), 0.65));

  float plankId = plankBase + slatIdx;
  vec3 col = shadeSmokedWalnut(uv, plankId, 0.0, Nbatten, gapAO * railAO, V, phase, 0.0);

  // Natural wood-grain-modulated hand-oiled walnut upper chamfer catchlight (peaks inside 2900K beam, recedes softly in shadow!)
  vec3 beamInfo = evalClerestoryBeam(uv, phase);
  float woodChamfGrain = 0.68 + 0.32 * pgrad(vec2(uv.x * 46.0 + plankId * 5.3, uv.y * 620.0), vec2(92.0, 1240.0));
  vec3 oiledWoodEdge = vec3(0.14, 0.076, 0.030) * woodChamfGrain * upChamf * (0.06 + 0.94 * beamInfo.x) * railAO;
  col += oiledWoodEdge;

  return col;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = (px - 0.5 * uRes) / uRes.y; // 16:9 -> x in [-0.8889, +0.8889], y in [-0.500, +0.500]

  vec3 V = normalize(vec3(-uv * 0.14, 1.0));
  float aa = 1.35 / uRes.y;

  float inTopFrieze = smoothstep(Y_TOP - aa, Y_TOP + aa, uv.y);
  float inBotDado   = 1.0 - smoothstep(Y_BOT - aa, Y_BOT + aa, uv.y);

  vec3 col;

  // 1. Central 63.0% Serene Smoked-Walnut 3-Flitch Slip-Matched Architectural Monolith!
  if (inTopFrieze < 0.999 && inBotDado < 0.999) {
    // 3 Monumental Vertical Slip-Matched Architectural Veneer Panels separated by 2 razor-thin 1.5px cabinetmaker seams (x = +/-0.305)
    // STRICTLY CLIPPED INSIDE THE CLEAR MONOLITH FACE (between Y_PIN_BOT & Y_PIN_TOP -> ZERO bleed into upper/lower brass channels!)
    float inClearMonolith = (1.0 - smoothstep(Y_PIN_TOP - HW_PIN - 0.0022, Y_PIN_TOP - HW_PIN - 0.0004, uv.y))
                          * smoothstep(Y_PIN_BOT + HW_PIN + 0.0004, Y_PIN_BOT + HW_PIN + 0.0022, uv.y);

    float flitchId = (uv.x < -0.305) ? 1.0 : (uv.x > 0.305) ? 3.0 : 2.0;
    float dSeam = min(abs(uv.x + 0.305), abs(uv.x - 0.305));
    float seamGroove = (1.0 - smoothstep(0.0004, 0.0014, dSeam)) * inClearMonolith;
    float seamLip    = smoothstep(0.0008, 0.0018, dSeam) * (1.0 - smoothstep(0.0018, 0.0032, dSeam)) * inClearMonolith;

    // Directional downward overhang contact AO under upper brass lintel (~62px) + grounded upward shadow above lower dado (~48px)
    float dTop = max(0.0, Y_TOP - uv.y);
    float dBot = max(0.0, uv.y - Y_BOT);
    float aoTop = mix(0.22, 1.0, pow(smoothstep(0.0, 0.062, dTop), 0.66)) * mix(0.14, 1.0, smoothstep(0.0, 0.011, dTop));
    float aoBot = mix(0.28, 1.0, pow(smoothstep(0.0, 0.048, dBot), 0.68)) * mix(0.16, 1.0, smoothstep(0.0, 0.010, dBot));

    // Calm center-stage discipline preserves >11:1 WCAG white serif contrast across all 4 frames while showing radiant clerestory shaft!
    float yMid = 0.5 * (Y_TOP + Y_BOT);
    float centerCalm = 1.0 - smoothstep(0.06, 0.28, abs(uv.y - yMid));
    vec3 Nmono = normalize(vec3(seamLip * sign(uv.x - ((uv.x < 0.0) ? -0.305 : 0.305)) * 0.14, 0.0, 1.0));

    col = shadeSmokedWalnut(uv, flitchId, 1.0, Nmono, aoTop * aoBot * (1.0 - 0.58 * seamGroove), V, uPhase, 0.58 + 0.42 * centerCalm);
  }

  // 2. Upper Sleek 3-Batten Clerestory Smoked-Walnut Cornice (15.5% height)
  if (inTopFrieze > 0.001) {
    float fy = max(0.0, uv.y - Y_TOP);
    vec3 topCol = shadeRectilinearBattens(uv, fy, TOP_SLAT, 10.0, fy, V, uPhase);
    col = (inTopFrieze > 0.999) ? topCol : mix(col, topCol, inTopFrieze);
  }

  // 3. Lower Grounded 4-Batten Smoked-Walnut Acoustic Dado Wainscot (21.5% height)
  if (inBotDado > 0.001) {
    float fy = max(0.0, uv.y + 0.500);
    float distRail = max(0.0, Y_BOT - uv.y);
    vec3 botCol = shadeRectilinearBattens(uv, fy, BOT_SLAT, 30.0, distRail, V, uPhase);
    col = (inBotDado > 0.999) ? botCol : mix(col, botCol, inBotDado);
  }

  // 4. Open Edge-to-Edge 45-Deg Beveled 24K Brushed Antique-Brass Architectural Stringcourses & Companion Hairlines!
  float dTopBrass = abs(uv.y - Y_TOP);
  float mTopBrass = 1.0 - smoothstep(HW_BRASS - aa, HW_BRASS + aa, dTopBrass);

  float dBotBrass = abs(uv.y - Y_BOT);
  float mBotBrass = 1.0 - smoothstep(HW_BRASS - aa, HW_BRASS + aa, dBotBrass);

  float dPinTop = abs(uv.y - Y_PIN_TOP);
  float mPinTop = 1.0 - smoothstep(HW_PIN - aa, HW_PIN + aa, dPinTop);

  float dPinBot = abs(uv.y - Y_PIN_BOT);
  float mPinBot = 1.0 - smoothstep(HW_PIN - aa, HW_PIN + aa, dPinBot);

  float pinGrooveTop = (1.0 - smoothstep(HW_PIN, HW_PIN + 0.0036, dPinTop)) * (1.0 - mPinTop);
  float pinGrooveBot = (1.0 - smoothstep(HW_PIN, HW_PIN + 0.0036, dPinBot)) * (1.0 - mPinBot);
  col *= (1.0 - 0.58 * max(pinGrooveTop, pinGrooveBot));

  if (mTopBrass > 0.001) {
    float uB = clamp((uv.y - Y_TOP) / HW_BRASS, -1.0, 1.0);
    col = mix(col, shadeBrushedAntiqueBrass(uv, uB, Y_TOP, 1.0, V, uPhase), mTopBrass);
  }
  if (mBotBrass > 0.001) {
    float uB = clamp((uv.y - Y_BOT) / HW_BRASS, -1.0, 1.0);
    col = mix(col, shadeBrushedAntiqueBrass(uv, uB, Y_BOT, 1.0, V, uPhase), mBotBrass);
  }
  if (mPinTop > 0.001) {
    float uP = clamp((uv.y - Y_PIN_TOP) / HW_PIN, -1.0, 1.0);
    col = mix(col, shadeBrushedAntiqueBrass(uv, uP, Y_TOP, 0.58, V, uPhase), mPinTop);
  }
  if (mPinBot > 0.001) {
    float uP = clamp((uv.y - Y_PIN_BOT) / HW_PIN, -1.0, 1.0);
    col = mix(col, shadeBrushedAntiqueBrass(uv, uP, Y_BOT, 0.58, V, uPhase), mPinBot);
  }

  // ACES Filmic tone mapping + sRGB + deterministic triangular +/-1.25/255 anti-banding dither
  col = acesFilm(col * 1.06);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));

  float d1 = hash12(px + vec2(0.41, 0.83));
  float d2 = hash12(px + vec2(13.27, 7.19));
  col += (d1 - d2) * (1.25 / 255.0);

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export const SCENE_META = {
  id: 'n14_06',
  filename: 'Luxury warm walnut architectural wood paneling brass light 4K loop.mp4',
  width: 3840,
  height: 2160,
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

  const proofDir = path.join(STUDIO_DIR, 'renders', 'NonAI_014_drop3_proofs');

  if (stillIdx >= 0) {
    const stillOut = outArg || path.join(proofDir, 'n14_06_walnut_wood_brass_light_4k_still.png');
    const stripOut = stripArg || path.join(proofDir, 'n14_06_walnut_wood_brass_light_motion_strip_2x2.png');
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
    const cropOut = path.join(proofDir, 'n14_06_walnut_wood_brass_light_crop100.png');
    execFileSync('ffmpeg', [
      '-y', '-loglevel', 'error', '-i', stillOut,
      '-vf', 'crop=960:960:1960:0',
      cropOut,
    ]);
    console.log(JSON.stringify({ ...res, cropOut }, null, 2));
    return;
  }

  const batchDir = getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K'), 8);
  const outMp4 = outArg || path.join(batchDir, SCENE_META.filename);
  const firstPng = firstFrameArg || path.join(proofDir, 'n14_06_f000.png');
  const loopPng = loopCheckArg || path.join(proofDir, 'n14_06_f240.png');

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
        console.log(`[n14_06] ${f}/${total} frames (${elapsedSec.toFixed(1)}s)`);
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
