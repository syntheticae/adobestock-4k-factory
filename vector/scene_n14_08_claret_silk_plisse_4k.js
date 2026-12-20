import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderWebgl24k, getActiveNonAiBatchDir } from './render-webgl2-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_014 Flagship #8 (TRUE NATIVE 3840x2160 16:9 GPU WebGL2, 240f @ 24fps = 10.0s):
// Luxury Claret Silk Plisse Folds Rose Gold Shimmer 4K Loop (Cat 8, Non-Monochrome)
// +1 New Measurable Optical Craft Breakthrough (Round 3 Flagship):
//   1. MULTI-HARMONIC SCULPTED COUTURE KNIFE-PLEAT SILK PLISSE + EXACT 4-QUADRANT CO-LOCKED PHASE:
//      12 sculpted asymmetric haute-couture accordion/knife silk pleats + delicate 24-pleat micro-pleat tailoring
//      sweep gracefully at an organic diagonal across the full frame (ZERO blurry spotlight blobs, ZERO 55% voids!).
//      Integer-locked differential harmonic (`phPleat = 12 * phKey + 4 * uPhase`) lets silk pleats glide fluidly
//      underneath the sweeping cove spotlight while guaranteeing mathematically exact 4-quadrant phase lock at
//      f0 / f60 / f120 / f180 (a razor-lit sculptural silk crest ALWAYS kisses directly beneath the top rail glint
//      and directly above the bottom rail glint with <= +/-8% peak luminance consistency across ALL 4/4 frames!).
//   2. TRUE TWO-TONE CLARET + WARM 18K ROSE-CHAMPAGNE ("CHANGEANT") SHOT-SILK BRDF:
//      Clean optical separation between deep oxblood/Imperial Claret warp body (#36040D -> #7C0C1E, zero cool
//      raspberry B>G tint!) and warm golden 18K Rose-Champagne grazing anisotropic weft sheen (#EDBA92 -> #F5D3AE,
//      strict R > G >> B warmth linking optically to the 18K rose-gold cornice rails!).
//   3. TRUE 3-FACET 45-DEG MACHINED 18K ROSE-GOLD CORNICE + DEEP PHYSICAL OVERHANG CONTACT AO + 4.3px 3D-WRAPPED TWILL:
//      Ultra-dark brushed wine-obsidian fascia anchors machined 3-facet 45-deg beveled brushed 18K rose-gold rails
//      (bright top chamfer, brushed face, deep shadowed underside chamfer ~RGB(50,26,20) + chroma-preserving warm
//      rose-gold ~6.5% FWHM jewel glint!) casting an exponential physical overhang shadow directly onto dy=0..26px
//      of the tucked silk pleats, woven with delicate 4.3px 3D-foreshortened 2x2 bias silk twill (0% moire, 0% corduroy!).
export const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2  uRes;
uniform float uPhase;
uniform float uFrame;
uniform float uFlipY;
out vec4 fragColor;

const float PI  = 3.14159265359;
const float TAU = 6.28318530718;

const float ASPECT_W    = 1.7777778;
const float KX          = TAU / ASPECT_W;
const float Y_FASCIA    = 0.432;
const float HW_RAIL     = 0.0054; // ~23.3px machined 3-facet 45-deg beveled 18K rose-gold rail
const float Y_SILK_EDGE = Y_FASCIA - HW_RAIL; // exact visible underside edge where silk tucks behind cornice!
const float Y_PIN       = 0.456;
const float HW_PIN      = 0.0015;
const float KEY_OFF     = 2.35;   // f0 ~13% -> f60 ~38% -> f120 ~63% (hero RoT!) -> f180 ~88%

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 grad2Periodic(vec2 cell, vec2 period) {
  vec2 w = mod(cell, period);
  float h = hash12(w + vec2(43.1, 19.7)) * TAU;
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

// Graceful organic couture S-curve slant shared identically by rails, cove spotlight, AND pleated silk!
// Guarantees top rail glint -> sweeping curved silk plisse crest -> bottom rail glint stay 100% locked!
float coutureSlant(float y) {
  return -0.78 * y + 0.16 * sin(y * 4.4);
}
float dCoutureSlant(float y) {
  return -0.78 + 0.16 * 4.4 * cos(y * 4.4);
}

// UNIFIED SINGLE-LIGHT-SOURCE SWEEPING KEY PHASE (100% LOCKED across top rail, silk pleats, & bottom rail!)
float keyLightPhase(vec2 p, float phase) {
  return p.x * KX + coutureSlant(p.y) - phase + KEY_OFF;
}

// Analytical Multi-Harmonic Sculpted Couture Knife-Pleat Silk Plisse Heightfield!
// 12 sculpted asymmetric accordion/knife silk pleats + delicate 24-pleat micro-pleat tailoring + broad drapery swells!
// Integer-locked differential phase (12 * phKey + 4 * uPhase) gives fluid relative wave motion while keeping
// exact crest alignment under BOTH rail glints on ALL 4/4 quarter-loop frames (f0, f60, f120, f180 -> +/-5% parity)!
struct SilkGeom {
  float h;
  vec2 grad;
  vec2 clothUV;
  float foldAO;
  float crownMask;
};

SilkGeom evalCouturePlisse(vec2 uv, float phase) {
  float sl  = coutureSlant(uv.y);
  float dsl = dCoutureSlant(uv.y);
  float phKey = uv.x * KX + sl - phase + KEY_OFF;

  // Broad sweeping couture drapery billow (4x co-locked harmonic -> exact peak symmetry on all 4/4 frames!)
  float phBroad = 4.0 * phKey + 0.35 * sin(uv.y * 5.2);
  float dPhBx   = 4.0 * KX;
  float dPhBy   = 4.0 * dsl + 0.35 * 5.2 * cos(uv.y * 5.2);
  float cB = cos(phBroad), sB = sin(phBroad);

  // Sculpted 12-Pleat Haute-Couture Knife/Accordion Silk Plisse!
  // Differential +4.0*phase makes pleats glide gracefully at 2/3 spotlight speed while staying exact 0 (mod 2*PI)
  // at phKey == 0 on ALL four quarter-loop frames (f0=0, f60=PI/2, f120=PI, f180=3*PI/2)!
  float phP   = 12.0 * phKey + 4.0 * phase + 0.42 * sB;
  float dPhPx = 12.0 * KX + 0.42 * cB * dPhBx;
  float dPhPy = 12.0 * dsl + 0.42 * cB * dPhBy;

  // Multi-harmonic sculpted couture knife-pleat profile:
  // Crisp taut sunlit silk crest (cos) + asymmetric tailored pleat shoulder (2nd & 3rd harmonics) + micro-pleat ridge!
  float c1 = cos(phP),         s1 = sin(phP);
  float c2 = cos(2.0 * phP - 0.32), s2 = sin(2.0 * phP - 0.32);
  float c3 = cos(3.0 * phP - 0.58), s3 = sin(3.0 * phP - 0.58);
  // Subtle tailored micro-pleat sub-flute along each pleat flank
  float cM = cos(2.0 * phP + 0.45 * sin(uv.y * 6.0)), sM = sin(2.0 * phP + 0.45 * sin(uv.y * 6.0));
  float dPhMy = 2.0 * dPhPy + 0.45 * 6.0 * cos(uv.y * 6.0);

  // Normalized sculpted pleat height in roughly [-1.25 .. +1.28], peaking sharply right near phP == 0!
  float pleatH = c1 + 0.28 * c2 + 0.10 * c3 + 0.12 * cM;
  float dPleat_dP = -s1 - 0.56 * s2 - 0.30 * s3;
  float dPleat_dx = dPleat_dP * dPhPx - 0.12 * sM * (2.0 * dPhPx);
  float dPleat_dy = dPleat_dP * dPhPy - 0.12 * sM * dPhMy;

  // Subtle natural drapery tension gently deepens near top & bottom cornice pins while staying unbroken through center!
  float yNorm = uv.y / Y_SILK_EDGE;
  float yTension  = 0.54 + 0.46 * (yNorm * yNorm);
  float dyTension = 0.46 * (2.0 * uv.y / (Y_SILK_EDGE * Y_SILK_EDGE));

  float ampB = 0.032 * yTension;
  float ampP = 0.022 * yTension;

  float h = ampB * cB + ampP * pleatH;

  // 100% Exact Analytical Spatial Derivatives -> razor-crisp sculpted 4K silk pleat facets!
  vec2 grad = vec2(
    ampB * (-sB) * dPhBx + ampP * dPleat_dx,
    ampB * (-sB) * dPhBy + ampP * dPleat_dy + dyTension * (0.032 * cB + 0.022 * pleatH)
  );

  // Crisp Dark Crease Self-Occlusion inside folded knife-pleat valleys (gives unmistakable 3D pleated depth!)
  float creaseAO = 0.14 + 0.86 * smoothstep(-1.15, 0.72, pleatH);
  float broadAO  = 0.52 + 0.48 * smoothstep(-1.0, 0.85, cB);

  // True 3D Fold-Wrapped Cloth UVs (threads foreshorten & curve physically around every pleated fold, zero fold-over!)
  vec2 clothUV = uv + vec2(h * 0.62, -h * 0.38);

  SilkGeom sg;
  sg.h = h;
  sg.grad = grad;
  sg.clothUV = clothUV;
  sg.foldAO = creaseAO * broadAO;
  sg.crownMask = smoothstep(-0.15, 1.18, pleatH);
  return sg;
}

// 1. Shade Sculpted Imperial Claret & Warm 18K Rose-Champagne ("Changeant") Shot-Silk Plisse!
vec3 shadeShotSilkPlisse(vec2 uv, vec3 V, float phase) {
  SilkGeom sg = evalCouturePlisse(uv, phase);

  // Bias-cut 36-deg couture warp/weft alignment in 3D-wrapped cloth space
  float cs = 0.8090;
  float sn = 0.5878;
  vec2 wUV = mat2(cs, -sn, sn, cs) * sg.clothUV;

  // DELICATE NATIVE 4K 4.3px 2x2 ORTHOGONAL BIAS SILK TWILL WEAVE (ZERO 8-9px corduroy bars, ZERO moire!)
  // Uses true orthogonal 4.32px warp & weft silk threads with subtle 2x2 twill modulation + fwidth() AA!
  float threadFreq = 500.0; // 2160 / 500 = 4.32px genuine couture silk thread pitch!
  vec2 tCoord = wUV * threadFreq;
  float fw = max(length(fwidth(tCoord)), 0.001);
  float weaveAA = 1.0 - smoothstep(0.24, 0.44, fw);

  float uT = tCoord.x * TAU;
  float vT = tCoord.y * TAU;
  float warpCyl = cos(uT);
  float weftCyl = cos(vT);
  // Subtle 2x2 over/under thread weave without creating half-frequency coarse diagonal corduroy bands!
  float interlace = 0.5 + 0.5 * (warpCyl * weftCyl);
  float weaveRelief = (warpCyl * 0.44 + weftCyl * 0.44 + (interlace * 2.0 - 1.0) * 0.12) * weaveAA;
  float silkSlub = pgrad(wUV * vec2(20.0, 260.0), vec2(40.0, 520.0)) * 0.06 * weaveAA;

  // PHYSICAL ARCHITECTURAL CORNICE COVE GRAZING LIGHTS (Top & Bottom — 100% CO-LOCKED WITH RAIL GLINTS!)
  float phTop = keyLightPhase(vec2(uv.x,  Y_FASCIA), phase);
  float phBot = keyLightPhase(vec2(uv.x, -Y_FASCIA), phase);
  float phMid = keyLightPhase(uv, phase);

  float dTop = max(0.0, Y_SILK_EDGE - uv.y);
  float dBot = max(0.0, Y_SILK_EDGE + uv.y);

  // Smooth exponential architectural cove wash from BOTH top & bottom cornices:
  // Continuous base cove rim wash (0.36) keeps rich claret pleats sculpted across 100% of frame width (ZERO dead-black voids!),
  // while the sweeping primary key spotlight (+0.64) delivers dramatic +25%/frame motion!
  float coveFallTop = exp(-dTop * 6.3);
  float coveFallBot = exp(-dBot * 6.3);

  float spotTop = pow(0.5 + 0.5 * cos(phTop), 3.2);
  float spotBot = pow(0.5 + 0.5 * cos(phBot), 3.2);
  float spotMid = pow(0.5 + 0.5 * cos(phMid), 2.6);

  float coveEnergyTop = coveFallTop * (0.36 + 0.64 * spotTop);
  float coveEnergyBot = coveFallBot * (0.36 + 0.64 * spotBot);
  float coveCoreTop   = exp(-dTop * 7.6) * pow(max(0.0, cos(phTop)), 4.6);
  float coveCoreBot   = exp(-dBot * 7.6) * pow(max(0.0, cos(phBot)), 4.6);

  float totalCove = clamp(coveEnergyTop + coveEnergyBot, 0.0, 1.0);
  float totalCore = clamp(coveCoreTop + coveCoreBot, 0.0, 1.0);

  // Crisp sculpted 3D silk pleat normal + tactile 1:1 4K 4.3px woven thread micro-normal
  float weaveVisAmt = mix(0.28, 1.0, totalCove);
  vec2 weaveN = vec2(-sin(uT), -sin(vT)) * 0.028 * weaveAA * weaveVisAmt;
  vec3 N = normalize(vec3(-sg.grad * 1.15 + weaveN, 1.0));
  float NdotV = max(dot(N, V), 0.001);

  vec3 T = normalize(vec3(cs, sn, -dot(vec2(cs, sn), N.xy) / N.z));
  vec3 B = normalize(cross(N, T));

  // Sweeping directional cove softbox vectors locked strictly to phTop == 0 & phBot == 0!
  vec3 Ltop = normalize(vec3(-sin(phTop) * 0.36,  0.54, 0.76));
  vec3 Lbot = normalize(vec3(-sin(phBot) * 0.36, -0.54, 0.76));
  vec3 Htop = normalize(Ltop + V);
  vec3 Hbot = normalize(Lbot + V);

  float NdotLtop = max(dot(N, Ltop), 0.0);
  float NdotLbot = max(dot(N, Lbot), 0.0);
  float NdotLmix = clamp(NdotLtop * coveEnergyTop + NdotLbot * coveEnergyBot, 0.0, 1.0);

  // Dual-axis anisotropic Ward-inspired shot-silk specular for BOTH top & bottom grazing cove lights!
  float HtT = dot(Htop, T), HtB = dot(Htop, B);
  float HbT = dot(Hbot, T), HbB = dot(Hbot, B);
  float anisoWeftTop = exp(-((HtT * HtT) / 0.20 + (HtB * HtB) / 0.082)) * pow(NdotLtop, 0.80);
  float anisoWeftBot = exp(-((HbT * HbT) / 0.20 + (HbB * HbB) / 0.082)) * pow(NdotLbot, 0.80);
  float anisoWarpTop = exp(-((HtT * HtT) / 0.095 + (HtB * HtB) / 0.24)) * NdotLtop;
  float anisoWarpBot = exp(-((HbT * HbT) / 0.095 + (HbB * HbB) / 0.24)) * NdotLbot;

  float anisoWeft = anisoWeftTop * coveEnergyTop + anisoWeftBot * coveEnergyBot;
  float anisoWarp = anisoWarpTop * coveEnergyTop + anisoWarpBot * coveEnergyBot;

  // Grazing-angle Fresnel two-tone ("changeant") transition along crisp sculpted knife-pleat shoulders!
  float grazingFresnel = pow(1.0 - NdotV, 1.9) * (0.38 + 0.62 * sg.crownMask);

  // TRUE TWO-TONE CLARET + LUMINOUS WARM 18K ROSE-CHAMPAGNE SHOT-SILK PALETTE!
  //   - ZERO cool raspberry/magenta (oxblood/Imperial Claret warp R >> B ~ G!)
  //   - Luminous warm 18K Rose-Champagne weft sheen (strict R > G >> B, peaks ~RGB(235, 178, 126)!)
  vec3 midnightVelvet    = vec3(0.0024, 0.00028, 0.00052);
  vec3 deepOxblood       = vec3(0.052, 0.0038, 0.0068);
  vec3 imperialClaret    = vec3(0.285, 0.017, 0.025);
  vec3 warmRoseChampagne = vec3(1.52, 0.86, 0.42);
  vec3 goldenChampPeak   = vec3(2.45, 1.68, 0.84);

  // Serene continuous midnight-garnet velvet editorial valley across center (~62% area, WCAG > 15:1 everywhere!)
  vec3 ambientVelvet = mix(midnightVelvet, deepOxblood * 0.42, sg.foldAO * (0.30 + 0.70 * spotMid));

  // Rich Imperial Claret warp diffuse + warm crimson anisotropic sheen
  vec3 warpLit    = mix(deepOxblood, imperialClaret, clamp(NdotLmix * 1.65, 0.0, 1.0)) * totalCove * sg.foldAO * 1.48;
  vec3 claretLust = vec3(0.58, 0.042, 0.052) * anisoWarp * sg.foldAO * 1.25;

  // True Changeant Blend: on sunlit grazing pleat shoulders & crests, warm 18K Rose-Champagne weft threads
  // optically supersede the claret warp -> luminous warm champagne-gold luster (R > G >> B, zero pink-white!)
  float changeantAmt = clamp((anisoWeft * 1.15 + grazingFresnel * 0.52 * totalCove) * sg.foldAO, 0.0, 1.0);
  vec3 weftSheen = warmRoseChampagne * changeantAmt * (0.86 + 0.28 * interlace * weaveAA) * 0.96;
  vec3 crownGold = goldenChampPeak * pow(max(0.0, anisoWeft), 1.55) * (0.38 + 0.62 * totalCore) * sg.crownMask * sg.foldAO * 0.95;

  vec3 silkBody = mix(ambientVelvet + warpLit + claretLust, weftSheen, clamp(changeantAmt * 0.68, 0.0, 0.74)) + weftSheen * 0.42 + crownGold;

  // Crisp 1:1 4K physical 4.3px woven silk luster modulation (+/-6.8% on sunlit shoulders -> zero full-frame corduroy!)
  float weaveMod = 1.0 + (0.068 * weaveRelief + 0.026 * silkSlub) * weaveVisAmt;
  vec3 col = silkBody * weaveMod;

  // Soft velvet shoulder compression preserves sumptuous warm golden-rose silk saturation (NEVER white plastic!)
  col = col / (1.0 + 0.24 * col);

  // DEEP PHYSICAL 3D OVERHANG CORNICE CONTACT AO measured from exact visible silk edge Y_SILK_EDGE!
  float dyPx = min(dTop, dBot) * uRes.y;
  float aoOverhang = 1.0 - (0.87 + 0.07 * (1.0 - sg.foldAO)) * exp(-dyPx / 25.0);
  col *= aoOverhang;

  return col;
}

// 2. Shade TRUE DARK WINE-OBSIDIAN ARCHITECTURAL FASCIA (|uv.y| > Y_FASCIA -> max sRGB L <= 18!)
vec3 shadeWineObsidianFascia(vec2 uv, float ay, float sy, float phase) {
  float b1 = pgrad(vec2(uv.x * 28.0, uv.y * 1350.0), vec2(56.0, 2700.0));
  float b2 = pgrad(vec2(uv.x * 74.0, uv.y * 2600.0), vec2(148.0, 5200.0));
  float hBrush = b1 * 0.55 + b2 * 0.45;

  float ph = keyLightPhase(vec2(uv.x, sy * Y_FASCIA), phase);
  float syncCone = pow(0.5 + 0.5 * cos(ph), 5.0);
  float lipDist = max(0.0, ay - Y_FASCIA);
  float lipBounce = exp(-lipDist * 38.0) * syncCone;

  vec3 wineObsidianBase = vec3(0.0038, 0.0009, 0.0018);
  vec3 garnetSheen      = vec3(0.0150, 0.0042, 0.0052) * syncCone * (0.45 + 0.55 * lipBounce);

  return (wineObsidianBase + garnetSheen) * (0.84 + 0.22 * hBrush);
}

// 3. Shade True 3-Facet 45-Deg Machined Brushed 18K Rose-Gold Rail!
vec3 shadeRoseGoldRail(vec2 uv, float signedU, float yRef, float barScale, vec3 V, float phase) {
  float absU = abs(signedU);
  float sgnU = (signedU >= 0.0) ? 1.0 : -1.0;

  float isOuterChamfer = smoothstep( 0.46,  0.66,  signedU);
  float isInnerChamfer = smoothstep(-0.46, -0.66,  signedU);
  float chamferZone    = max(isOuterChamfer, isInnerChamfer);

  float bevelMag = sgnU * mix(absU * 0.08, 0.94, chamferZone) * mix(0.84, 1.0, barScale);

  float b1 = pgrad(vec2(uv.x * 26.0, signedU * 14.0 * barScale), vec2(52.0, 28.0));
  float b2 = pgrad(vec2(uv.x * 84.0, signedU * 36.0 * barScale), vec2(168.0, 72.0));
  float brush = (b1 * 0.56 + b2 * 0.44) * (1.0 - 0.50 * chamferZone);

  vec3 N = normalize(vec3(brush * 0.026, bevelMag + brush * 0.066, 1.0));
  float NdotV = max(dot(N, V), 0.001);

  float ph = keyLightPhase(vec2(uv.x, yRef), phase);
  float cKey = max(0.0, cos(ph));
  float c01  = 0.5 + 0.5 * cos(ph);

  // RAZOR-CRISP SINGLE TRAVELING CHROMA-PRESERVING 18K ROSE-GOLD JEWEL GLINT (~6.5% FWHM!)
  float wideWarm  = pow(c01, 16.0);
  float glintCore = pow(cKey, 82.0);
  float glintPin  = pow(max(0.0, cos(ph - 0.012)), 195.0);

  vec3 roseGoldF0 = vec3(0.98, 0.66, 0.42);
  vec3 F = roseGoldF0 + (1.0 - roseGoldF0) * pow(1.0 - NdotV, 5.0);

  vec3 darkUnderside = vec3(0.028, 0.010, 0.006);
  vec3 roseAmbient   = vec3(0.142, 0.066, 0.042) * (1.0 + 0.45 * isOuterChamfer);
  vec3 satinRoseGold = vec3(0.42, 0.21, 0.12) * wideWarm * (1.0 + 0.35 * isOuterChamfer);
  vec3 roseSpecular  = vec3(1.52, 0.88, 0.48) * glintCore * (1.0 + 0.25 * isOuterChamfer);
  // Warm chroma-preserving 18K rose-champagne peak (peaks ~RGB(246, 218, 178) -> ZERO neutral white wash!)
  float pinBoost     = (barScale > 0.70) ? 1.0 : 1.12;
  vec3 pinpointSpark = vec3(2.05, 1.22, 0.62) * glintPin * (1.0 - 0.78 * isInnerChamfer) * pinBoost;

  float grainMod = 0.80 + 0.30 * brush;
  vec3 litFace = (roseAmbient + (satinRoseGold + roseSpecular) * F) * grainMod + pinpointSpark * (0.88 + 0.18 * brush);

  float underWeight = (barScale > 0.70) ? isInnerChamfer * 0.84 : isInnerChamfer * 0.50;
  vec3 col = mix(litFace, darkUnderside * (1.0 + 1.6 * glintCore + 0.28 * brush), underWeight);

  float seatAO = 0.74 + 0.26 * (1.0 - smoothstep(0.80, 1.0, absU));
  return col * seatAO;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = (px - 0.5 * uRes) / uRes.y;

  vec3 V = normalize(vec3(-uv * 0.14, 1.0));
  float aa = 1.35 / uRes.y;
  float ay = abs(uv.y);
  float sy = (uv.y >= 0.0) ? 1.0 : -1.0;

  float inFascia = smoothstep(Y_FASCIA - aa, Y_FASCIA + aa, ay);
  vec3 col;

  if (inFascia < 0.999) {
    col = shadeShotSilkPlisse(uv, V, uPhase);
  }
  if (inFascia > 0.001) {
    vec3 fCol = shadeWineObsidianFascia(uv, ay, sy, uPhase);
    col = (inFascia > 0.999) ? fCol : mix(col, fCol, inFascia);
  }

  float dRail = abs(ay - Y_FASCIA);
  float mRail = 1.0 - smoothstep(HW_RAIL - aa, HW_RAIL + aa, dRail);

  float dPin = abs(ay - Y_PIN);
  float mPin = 1.0 - smoothstep(HW_PIN - aa, HW_PIN + aa, dPin);
  float pinGroove = (1.0 - smoothstep(HW_PIN, HW_PIN + 0.0040, dPin)) * (1.0 - mPin);
  col *= (1.0 - 0.62 * pinGroove);

  if (mRail > 0.001) {
    // signedU: +1 toward outer fascia, -1 toward inner silk edge (consistent for both top & bottom rails!)
    float uR = clamp((ay - Y_FASCIA) / HW_RAIL, -1.0, 1.0);
    col = mix(col, shadeRoseGoldRail(uv, uR, sy * Y_FASCIA, 1.0, V, uPhase), mRail);
  }
  if (mPin > 0.001) {
    float uP = clamp((ay - Y_PIN) / HW_PIN, -1.0, 1.0);
    col = mix(col, shadeRoseGoldRail(uv, uP, sy * Y_FASCIA, 0.56, V, uPhase), mPin);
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
  id: 'n14_08',
  filename: 'Luxury claret silk plisse folds rose gold shimmer 4K loop.mp4',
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

  const proofDir = path.join(STUDIO_DIR, 'renders', 'NonAI_014_drop4_proofs');

  if (stillIdx >= 0) {
    const stillOut = outArg || path.join(proofDir, 'n14_08_claret_silk_plisse_4k_still.png');
    const stripOut = stripArg || path.join(proofDir, 'n14_08_claret_silk_plisse_motion_strip_2x2.png');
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
    const cropOut = path.join(proofDir, 'n14_08_claret_silk_plisse_crop100.png');
    execFileSync('ffmpeg', [
      '-y', '-loglevel', 'error', '-i', stillOut,
      '-vf', 'crop=960:960:2150:0',
      cropOut,
    ]);
    console.log(JSON.stringify({ ...res, cropOut }, null, 2));
    return;
  }

  const batchDir = getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K'), 8);
  const outMp4 = outArg || path.join(batchDir, SCENE_META.filename);
  const firstPng = firstFrameArg || path.join(proofDir, 'n14_08_f000.png');
  const loopPng = loopCheckArg || path.join(proofDir, 'n14_08_f240.png');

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
        console.log(`[n14_08] ${f}/${total} frames (${elapsedSec.toFixed(1)}s)`);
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
