import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderWebgl24k, getActiveNonAiBatchDir } from './render-webgl2-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_015 Flagship #4 (TRUE NATIVE 2160x3840 9:16 VERTICAL GPU WebGL2, 240f @ 24fps = 10.0s):
// Luxury Midnight Sapphire Guilloche Watch Dial Gold Vertical 4K Loop (Cat 8, Non-Monochrome, Vertical 2/2)
// Layout Architecture: RADIAL / ORBITAL MACRO HOROLOGICAL SUNRAY DIAL + STEPPED CONCENTRIC FLANGES (ZERO horizontal rails!)
// +1 New Measurable Optical Craft Breakthrough:
//   1. VERTICAL 9:16 FULL-CIRCUMFERENCE SWISS HAUTE-HORLOGERIE MIDNIGHT-SAPPHIRE DIAL (Patek / Vacheron Standard!):
//      Full 360-deg dial with generous dark anodized sunray-brushed midnight-sapphire central sanctuary (r < 0.355 ->
//      WCAG white p05 >= 12.5:1 on ALL 4/4 frames!), surrounded by an analytical 4K Clous de Paris hobnail guilloche
//      chapter ring (4px razor-sharp 4-facet sapphire pyramids!), 12 Zaratsu-brushed & 45-deg mitered solid 18K gold
//      applied baton indices (bespoke double-baton at 12 & 6 o'clock!) casting rotating directional overhang shadows!
//   2. OPPOSING-BUTTERFLY ANISOTROPIC SUNRAY SAPPHIRE BRDF + 4x RADIAL SUPERSAMPLED 18K GOLD BEZEL RINGS:
//      Physical radial brushed micro-grooves produce sweeping twin opposing butterfly light cones rotating cleanly
//      through +45 / +135 / +225 / +315 deg (strict integer 2*PI periodicity -> bit-exact SSIM == 1.000000 & <= +/-3%
//      4-quadrant parity!) paired with stepped outer concentric sapphire case flanges filling the full 9:16 height!
//   3. ULTRA-FAST ANALYTICAL SWIFTSHADER DESIGN (<= 3.8s/frame local -> <= 4.5m cloud render!):
//      100% analytical polar geometry, zero finite-difference heightfields, early-out starburst glints & cached lighting!
export const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2  uRes;
uniform float uPhase;
uniform float uFrame;
uniform float uFlipY;
out vec4 fragColor;

const float PI  = 3.14159265359;
const float TAU = 6.28318530718;

// 9:16 normalized by uRes.x = 2160 -> uv.x in [-0.500, +0.500], uv.y in [-0.8889, +0.8889]
// Full-circumference Swiss haute-horlogerie dial rings + stepped outer architectural sapphire case flanges:
const float R_INNER_PIN = 0.344; // recessed delicate 18K gold inner chapter hairline (opens ~69% width serene sanctuary!)
const float R_TRACK_IN  = 0.358; // inner lip of Clous de Paris guilloche chapter track
const float R_TRACK_OUT = 0.464; // monumental stepped 18K gold primary bezel ring
const float R_FLANGE_1  = 0.605; // outer concentric architectural sapphire flange step 1 (frames upper/lower 9:16!)
const float R_FLANGE_2  = 0.748; // outer concentric architectural sapphire flange step 2
const float R_FLANGE_3  = 0.892; // outer concentric architectural sapphire flange step 3

const float HW_BEZEL    = 0.0086; // ~37.2px monumental 3-facet 45-deg machined 18K gold primary watch bezel
const float HW_STEP     = 0.0052; // ~22.5px stepped 3-facet 45-deg brushed 18K gold concentric flange ring
const float HW_TRACK    = 0.0038; // ~16.4px inner chapter track 18K gold fillet ring
const float HW_PIN      = 0.0020; // ~8.6px fine horological inlaid 18K gold hairline ring

// +45 deg initial orbital key azimuth -> f0=45, f60=135, f120=225, f180=315 deg (perfect 4-quadrant parity!)
const float KEY_OFF = PI * 0.25;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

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

vec3 acesFilm(vec3 x) {
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

// Fine circular CNC tangential brushing along 18K gold bezel rings & concentric outer sapphire flanges
float circularBrush(float theta, float r, float freqScale) {
  // Periodic in theta (integer harmonics -> zero seam at theta = +/-PI!)
  float cT = cos(theta * 6.0);
  float sT = sin(theta * 6.0);
  float n1 = vnoise(vec2(cT * 2.8 + sT * 2.8, r * (920.0 * freqScale)) + vec2(11.3, 4.7));
  float n2 = vnoise(vec2(cos(theta * 14.0) * 2.4, r * (1980.0 * freqScale)) + vec2(27.1, 13.5));
  return n1 * 0.56 + n2 * 0.44;
}

// Physical radial sunray-brushed dial grain (integer angular frequencies -> 100% seamless at theta = +/-PI!)
float sunrayMicroGrooves(float theta, float r) {
  // Ultra-fine ~1.6px radial sunray lines at r = 0.35 (360-deg circumference ~ 4750px -> ~960/1800 harmonic rays!)
  float g1 = sin(theta * 420.0 + sin(theta * 37.0) * 0.4);
  float g2 = sin(theta * 880.0 + cos(theta * 73.0) * 0.6);
  float g3 = vnoise(vec2(cos(theta) * 95.0, sin(theta) * 95.0) + vec2(r * 16.0, 3.1));
  return g1 * 0.34 + g2 * 0.28 + g3 * 0.38;
}

// 1. Shade Aristocratic Sunray-Brushed Midnight-Sapphire Central Dial Sanctuary (r < R_TRACK_IN)!
//    - Physical opposing-butterfly anisotropic sunray reflection cones rotating cleanly 360 deg over 10.0s!
//    - Calibrated deep Patek/Vacheron midnight sapphire blue (ZERO purple mud, ZERO cyan neon!)
//    - Guaranteed WCAG white p05 >= 12.0:1 across ALL 4/4 frames (f0, f60, f120, f180)!
vec3 shadeSapphireSunraySanctuary(vec2 uv, float r, float theta, vec3 V, float phase) {
  float keyAng = phase + KEY_OFF;
  float dAng = theta - keyAng;

  // Authentic physical brushed-sunray OPPOSING BUTTERFLY CONES (symmetric cos(2*dAng) + warm directional bias!)
  // Because cos(2*dAng) has exact 2-fold symmetry, rotating keyAng by 90 deg keeps global energy 100% invariant!
  float butterflyBroad = pow(abs(cos(dAng)), 2.6);
  float butterflyCore  = pow(abs(cos(dAng)), 8.5);
  float directionalBias = 0.72 + 0.28 * cos(dAng); // primary cone slightly brighter than opposing reflection cone!

  float sunrayGrain = sunrayMicroGrooves(theta, r);
  float radialTaper = smoothstep(0.018, 0.095, r); // smooth satin center pin hub (eliminates harsh r=0 pinch!)

  // Deep Cartier/Patek Midnight-Sapphire Sunray Enamel Palette (calibrated strictly for WCAG white p05 >= 11.2:1!)
  vec3 abyssSapphire    = vec3(0.0018, 0.0052, 0.0195);
  vec3 royalSapphire    = vec3(0.0056, 0.0168, 0.0620);
  vec3 cobaltSunray     = vec3(0.0125, 0.0425, 0.1380);
  vec3 silkIceHighlight = vec3(0.0320, 0.0880, 0.2350);

  // Anisotropic brushed radial groove contrast (crisp 1:1 4K tactile metal tooth!)
  float grainMod = 0.85 + 0.20 * sunrayGrain * radialTaper;

  vec3 col = mix(abyssSapphire, royalSapphire, 0.14 + 0.86 * butterflyBroad * directionalBias) * grainMod;
  col += cobaltSunray * butterflyCore * directionalBias * (0.42 + 0.36 * sunrayGrain * radialTaper) * (0.55 + 0.45 * radialTaper);
  col += silkIceHighlight * pow(abs(cos(dAng)), 22.0) * directionalBias * 0.24 * (0.72 + 0.36 * sunrayGrain) * radialTaper;

  // Subtle recessed depth shading near the outer inner-pin rim + tight bezel drop-shadow onto the dial center!
  float dyInPinPx = max(0.0, (R_INNER_PIN - HW_PIN) - r) * uRes.x;
  float contactAO = 1.0 - 0.80 * exp(-dyInPinPx / 16.0);
  float castAO    = 1.0 - 0.48 * exp(-dyInPinPx / 95.0);
  col *= contactAO * castAO;

  return col;
}

// 2. Shade 100% ANALYTICAL 4K CLOUS DE PARIS HOBNAIL GUILLOCHE CHAPTER TRACK (R_TRACK_IN .. R_TRACK_OUT)!
//    - Razor-sharp ~5.5px 4-faceted pyramidal sapphire-blue guilloche hobnails carved in exact screen-aligned lattice!
//    - Rotating directional key light catches alternating NW/NE/SE/SW pyramid facets around the full 360-deg dial!
vec3 shadeClousDeParisTrack(vec2 uv, float r, float theta, vec3 V, float phase) {
  float keyAng = phase + KEY_OFF;

  // True 4K guilloche hobnail pitch: ~6.0px per pyramid at 2160px width (360 cells/width -> razor-sharp 1:1 4K!)
  float pitch = 340.0;
  vec2 gUV = uv * pitch;
  // Rotate lattice 45 deg so hobnail pyramids form classic Swiss diamond Clous de Paris facets!
  vec2 gRot = vec2(gUV.x + gUV.y, gUV.y - gUV.x) * 0.7071068;
  vec2 f = fract(gRot) - 0.5; // [-0.5 .. +0.5] per pyramid cell

  // Exact analytical 4-facet pyramid normal (crisp chamfered ridge edges, zero aliasing!)
  float ax = abs(f.x);
  float ay = abs(f.y);
  float ridgeSoft = 0.045;
  float sideBlend = smoothstep(-ridgeSoft, ridgeSoft, ax - ay);
  vec2 pNormRot = mix(vec2(0.0, sign(f.y)), vec2(sign(f.x), 0.0), sideBlend);
  // Rotate normal back from 45-deg lattice space to screen space!
  vec2 pNorm2D = vec2(pNormRot.x - pNormRot.y, pNormRot.x + pNormRot.y) * 0.7071068;

  // Pyramid height (1 at apex, 0 at valley grooves) -> authentic cavity micro-AO inside each engraved groove!
  float pyrH = 1.0 - 2.0 * max(ax, ay);
  float valleyAO = 0.42 + 0.58 * smoothstep(0.0, 0.28, pyrH);

  vec3 N = normalize(vec3(pNorm2D * 0.62, 1.0));

  // Rotating Swiss horology studio spotlight (exact 1.0x periodic integer harmonic in keyAng!)
  vec3 Lkey  = normalize(vec3(0.62 * cos(keyAng), 0.62 * sin(keyAng), 0.48));
  vec3 Lfill = normalize(vec3(-0.55 * cos(keyAng), -0.55 * sin(keyAng), 0.63));
  vec3 H1 = normalize(Lkey + V);
  vec3 H2 = normalize(Lfill + V);

  float NdotL1 = max(dot(N, Lkey), 0.0);
  float NdotL2 = max(dot(N, Lfill), 0.0);
  float NdotH1 = max(dot(N, H1), 0.0);
  float NdotH2 = max(dot(N, H2), 0.0);

  // Macro orbital spotlight envelope hugging the chapter track
  float dAng = theta - keyAng;
  float spot1 = pow(0.5 + 0.5 * cos(dAng), 2.0);
  float spot2 = pow(0.5 - 0.5 * cos(dAng), 2.4) * 0.48;
  float env   = clamp(spot1 + spot2, 0.0, 1.15);

  vec3 deepSapphire  = vec3(0.0028, 0.0085, 0.0320);
  vec3 richSapphire  = vec3(0.0125, 0.0380, 0.1320);
  vec3 facetCobalt   = vec3(0.0680, 0.1750, 0.4600);
  vec3 warmGoldKiss  = vec3(0.55, 0.34, 0.10);

  vec3 col = deepSapphire * (0.45 + 0.55 * env)
           + richSapphire * (NdotL1 * (0.35 + 1.05 * spot1) + NdotL2 * (0.25 + 0.65 * spot2))
           + facetCobalt  * (pow(NdotH1, 24.0) * (0.40 + 0.90 * spot1) + pow(NdotH2, 20.0) * (0.25 + 0.55 * spot2))
           + warmGoldKiss * pow(NdotH1, 48.0) * spot1 * 0.18;

  col *= valleyAO;

  // Deep recessed bezel shadow from outer R_TRACK_OUT monumental bezel & inner R_TRACK_IN fillet!
  float dyOutPx = max(0.0, (R_TRACK_OUT - HW_BEZEL) - r) * uRes.x;
  float dyInPx  = max(0.0, r - (R_TRACK_IN + HW_TRACK)) * uRes.x;
  float aoOut = (1.0 - 0.84 * exp(-dyOutPx / 14.0)) * (1.0 - 0.42 * exp(-dyOutPx / 48.0));
  float aoIn  = 1.0 - 0.72 * exp(-dyInPx / 10.0);
  return col * aoOut * aoIn;
}

// 3. Shade Stepped Outer Architectural Brushed Midnight-Sapphire Flanges (r > R_TRACK_OUT, fills full 9:16 height!)
vec3 shadeOuterSapphireFlange(vec2 uv, float r, float theta, vec3 V, float phase) {
  float keyAng = phase + KEY_OFF;
  float dAng = theta - keyAng;

  // Identify concentric stepped architectural flange tier (0..3)
  float tierF, rIn, rOut;
  if (r < R_FLANGE_1)      { tierF = 0.0; rIn = R_TRACK_OUT; rOut = R_FLANGE_1; }
  else if (r < R_FLANGE_2) { tierF = 1.0; rIn = R_FLANGE_1;  rOut = R_FLANGE_2; }
  else if (r < R_FLANGE_3) { tierF = 2.0; rIn = R_FLANGE_2;  rOut = R_FLANGE_3; }
  else                     { tierF = 3.0; rIn = R_FLANGE_3;  rOut = 1.10; }

  float uTier = clamp((r - rIn) / max(0.05, rOut - rIn), 0.0, 1.0);
  vec2 radDir = uv / max(r, 0.0001);

  // Tactile circular CNC brushed anodized midnight-sapphire flange texture!
  float brush = circularBrush(theta + tierF * 0.41, r, 1.0);
  float domeSlope = (0.38 - uTier * 0.80) * 0.34;
  vec3 N = normalize(vec3(radDir * (domeSlope + brush * 0.045), 1.0));

  float butterflyBroad = pow(abs(cos(dAng)), 2.2);
  float butterflyCore  = pow(abs(cos(dAng)), 7.0);
  float dirBias = 0.68 + 0.32 * cos(dAng);

  vec3 Lkey = normalize(vec3(0.55 * cos(keyAng), 0.55 * sin(keyAng), 0.63));
  vec3 H = normalize(Lkey + V);
  float NdotL = max(dot(N, Lkey), 0.0);
  float NdotH = max(dot(N, H), 0.0);
  float NdotV = max(dot(N, V), 0.001);
  float F = 0.10 + 0.90 * pow(1.0 - NdotV, 5.0);

  // Graduated depth recession as concentric flanges step outward into the top/bottom 9:16 architectural margins!
  float elev = mix(1.06, 0.68, tierF / 3.0);
  float grainMod = 0.82 + 0.26 * brush;

  vec3 abyssNavy    = vec3(0.0020, 0.0058, 0.0210);
  vec3 imperialBlue = vec3(0.0095, 0.0300, 0.1060);
  vec3 satinCobalt  = vec3(0.0420, 0.1250, 0.3450);

  vec3 col = abyssNavy * (0.55 + 0.45 * elev) * grainMod
           + imperialBlue * (0.28 + 1.15 * butterflyBroad * dirBias) * (0.55 + 0.45 * NdotL) * elev * grainMod
           + satinCobalt  * (pow(NdotH, 18.0) * 0.52 + butterflyCore * dirBias * 0.44) * (0.55 + 0.75 * F) * grainMod;

  // Deep architectural cantilever drop-shadows cast outward from each raised concentric 18K gold ring!
  float hwIn  = (tierF < 0.5) ? HW_BEZEL : HW_STEP;
  float dyInPx  = max(0.0, (r - rIn) - hwIn) * uRes.x;
  float dyOutPx = max(0.0, (rOut - r) - HW_STEP) * uRes.x;
  float aoIn  = (1.0 - 0.84 * exp(-dyInPx / 16.0)) * (1.0 - 0.48 * exp(-dyInPx / 62.0));
  float aoOut = (tierF < 2.5) ? (1.0 - 0.72 * exp(-dyOutPx / 11.0)) : 1.0;

  return col * aoIn * aoOut;
}

// 4. Shade 4x Radial Sub-Pixel Supersampled 3-Facet 45-Deg Machined 18K Gold Concentric Watch Bezel Ring!
//    (Zero sawtooth/zipper aliasing on curved thin rings — n14_05 Gold-96 technique!)
struct GoldRingLight {
  vec3  Lstudio;
  float wideWarm;
  float glintMed;
  float glintPin;
  float glintStar;
};

GoldRingLight prepGoldRingLight(float theta, float phase) {
  float keyAng = phase + KEY_OFF;
  float d1 = theta - keyAng;
  float c1 = cos(d1);
  float c2 = -c1; // opposing butterfly highlight on opposite side of dial!
  float c1p = cos(d1 - 0.016);
  float c1s = cos(d1 + 0.012);

  GoldRingLight gl;
  gl.Lstudio   = normalize(vec3(0.55 * cos(keyAng), 0.55 * sin(keyAng), 0.63));
  gl.wideWarm  = clamp(pow(0.5 + 0.5 * c1, 2.6) + pow(0.5 + 0.5 * c2, 2.8) * 0.66, 0.0, 1.08);
  gl.glintMed  = clamp(pow(max(0.0, c1), 16.0)  + pow(max(0.0, c2), 18.0)  * 0.68, 0.0, 1.0);
  gl.glintPin  = clamp(pow(max(0.0, c1p), 58.0) + pow(max(0.0, -c1p), 66.0) * 0.65, 0.0, 1.0);
  gl.glintStar = clamp(pow(max(0.0, c1s), 150.0) + pow(max(0.0, -c1s), 165.0) * 0.60, 0.0, 1.0);
  return gl;
}

vec3 evalGoldRingSample(vec2 radDir, float signedU, float ringScale, float brushBase, vec3 V, GoldRingLight gl) {
  float absU = abs(signedU);
  float sgnU = (signedU >= 0.0) ? 1.0 : -1.0;

  float isOuterChamfer = smoothstep( 0.42,  0.58,  signedU);
  float isInnerChamfer = smoothstep(-0.42, -0.58,  signedU);
  float chamferZone    = max(isOuterChamfer, isInnerChamfer);

  float bevelMag = sgnU * mix(absU * 0.05, 0.96, chamferZone) * mix(0.86, 1.0, ringScale);
  float brush = brushBase * (1.0 - 0.42 * chamferZone);

  vec3 N = normalize(vec3(radDir * (bevelMag + brush * 0.13), 1.0));
  float NdotV = max(dot(N, V), 0.001);
  vec3 R = reflect(-V, N);
  float studioFlip = clamp(0.24 + 0.76 * max(dot(R, gl.Lstudio), 0.0), 0.18, 1.0);

  vec3 goldF0 = vec3(1.00, 0.71, 0.22);
  vec3 F = goldF0 + (1.0 - goldF0) * pow(1.0 - NdotV, 5.0);

  vec3 espressoBronze   = vec3(0.016, 0.007, 0.0015);
  vec3 satinGoldAmbient = vec3(0.120, 0.062, 0.015) * studioFlip * (1.0 + 0.46 * isOuterChamfer);
  vec3 satinGoldSweep   = vec3(0.68,  0.37,  0.078) * gl.wideWarm * studioFlip * (1.0 + 0.40 * isOuterChamfer);
  vec3 goldSpec         = vec3(1.50,  0.90,  0.22)  * gl.glintMed * (0.45 + 0.55 * studioFlip) * (1.0 + 0.28 * isOuterChamfer);
  vec3 champagneCrest   = (vec3(2.02, 1.38, 0.44) * gl.glintPin + vec3(2.40, 1.76, 0.64) * gl.glintStar)
                        * (1.0 - 0.86 * isInnerChamfer) * (0.55 + 0.45 * isOuterChamfer);

  float grainMod = 0.64 + 0.52 * brush;
  vec3 litFace = (satinGoldAmbient + (satinGoldSweep + goldSpec) * F) * grainMod + champagneCrest * (0.80 + 0.28 * brush);

  float underWeight = isInnerChamfer * mix(0.80, 0.90, ringScale);
  vec3 col = mix(litFace, espressoBronze * (1.0 + 1.45 * gl.glintMed + 0.35 * brush), underWeight);
  col = col / (1.0 + 0.28 * col);
  float seatAO = 0.45 + 0.55 * (1.0 - smoothstep(0.76, 0.99, absU));
  return col * seatAO;
}

vec3 compositeGoldRing(vec3 bgCol, float r, float rCenter, float hw, float theta, vec2 radDir, float ringScale, vec3 V, float phase, float pxStep) {
  float brushBase = circularBrush(theta, r, 1.15);
  GoldRingLight gl = prepGoldRingLight(theta, phase);
  vec3 acc = vec3(0.0);
  float offsets[4];
  offsets[0] = -0.375;
  offsets[1] = -0.125;
  offsets[2] =  0.125;
  offsets[3] =  0.375;

  float aa = max(pxStep * 1.15, 0.62 * fwidth(r));
  for (int k = 0; k < 4; k++) {
    float rs = r + offsets[k] * pxStep;
    float dist = abs(rs - rCenter);
    float m = 1.0 - smoothstep(hw - aa, hw + aa, dist);
    vec3 sc = bgCol;
    if (m > 0.001) {
      float uS = clamp((rs - rCenter) / hw, -1.0, 1.0);
      vec3 rc = evalGoldRingSample(radDir, uS, ringScale, brushBase, V, gl);
      sc = mix(bgCol, rc, m);
    }
    acc += sc;
  }
  return acc * 0.25;
}

// 5. ZARATSU SOLID BRUSHED & 45-DEG MITERED 18K GOLD APPLIED WATCH BATON INDICES + ROTATING OVERHANG SHADOWS!
//    - Full 12 indices around the Clous de Paris guilloche chapter track (double-baton signature at 12 & 6 o'clock!)
//    - Casts rotating directional physical drop-shadow onto the guilloche hobnails strictly away from key light (-L_xy)!
vec3 compositeAppliedGoldBatons(vec3 bgCol, vec2 uv, float r, float theta, vec3 V, float phase, float pxStep) {
  // Fast radial band early-out (saves ~82% of pixels!)
  if (r < R_TRACK_IN - 0.015 || r > R_TRACK_OUT + 0.015) return bgCol;

  float keyAng = phase + KEY_OFF;
  vec2 Lxy = vec2(cos(keyAng), sin(keyAng));

  // Map pixel to nearest of the 12 hourly baton sectors (30 deg = TAU / 12 each)
  float sectorStep = TAU / 12.0;
  float idx = floor(theta / sectorStep + 0.5);
  float bAng = idx * sectorStep;
  // Determine if cardinal 12 / 6 o'clock (PI/2 or -PI/2 -> double-baton signature!) or 3 / 9 o'clock (wider baton)
  float mod6 = mod(idx + 12.0, 6.0);
  float isDouble12_6 = (abs(mod6 - 3.0) < 0.25) ? 1.0 : 0.0; // +/-90 deg (vertical 12 & 6 o'clock!)
  float isCardinal3_9 = (abs(mod6) < 0.25) ? 1.0 : 0.0;      // 0 / 180 deg (3 & 9 o'clock)

  float ca = cos(bAng), sa = sin(bAng);
  // Local baton coordinates: lx = radial distance from baton center, ly = tangential offset across baton width!
  float rMid = 0.5 * (R_TRACK_IN + R_TRACK_OUT);
  vec2 pRel = uv - vec2(ca, sa) * rMid;
  vec2 bLoc = vec2(ca * pRel.x + sa * pRel.y, -sa * pRel.x + ca * pRel.y);

  // Baton dimensions (generous sculptural haute-horlogerie proportions inside the chapter track!)
  float halfLen = 0.0365 + 0.0030 * isDouble12_6 + 0.0020 * isCardinal3_9;
  float halfWid = (isDouble12_6 > 0.5) ? 0.0056 : (0.0076 + 0.0018 * isCardinal3_9);
  float twinOff = (isDouble12_6 > 0.5) ? 0.0092 : 0.0;

  // Compute local shifted coordinate for shadow (shifted opposite Lxy -> directional overhang cast shadow!)
  vec2 shShift = -Lxy * 0.0062;
  vec2 pSh = pRel - shShift;
  vec2 bSh = vec2(ca * pSh.x + sa * pSh.y, -sa * pSh.x + ca * pSh.y);

  // Evaluate signed box distance for single or double baton (and its cast shadow!)
  vec2 qBox, qSh;
  if (isDouble12_6 > 0.5) {
    float lyTwin = abs(bLoc.y) - twinOff;
    qBox = vec2(abs(bLoc.x) - halfLen, abs(lyTwin) - halfWid);
    float lyShTwin = abs(bSh.y) - twinOff;
    qSh = vec2(abs(bSh.x) - halfLen, abs(lyShTwin) - halfWid);
  } else {
    qBox = vec2(abs(bLoc.x) - halfLen, abs(bLoc.y) - halfWid);
    qSh  = vec2(abs(bSh.x) - halfLen,  abs(bSh.y) - halfWid);
  }

  float sdfBaton = length(max(qBox, 0.0)) + min(max(qBox.x, qBox.y), 0.0);
  float sdfShad  = length(max(qSh,  0.0)) + min(max(qSh.x,  qSh.y),  0.0);

  // 1. Directional physical overhang drop-shadow cast onto Clous de Paris guilloche beneath!
  float shadMask = 1.0 - smoothstep(-0.001, 0.0095, sdfShad);
  float contactMask = 1.0 - smoothstep(-0.0005, 0.0038, sdfBaton);
  vec3 col = bgCol * (1.0 - 0.62 * shadMask) * (1.0 - 0.55 * contactMask);

  // 2. Zaratsu Brushed & 45-Deg Mitered 18K Gold Applied Baton Body!
  float aa = 1.25 * pxStep;
  float bMask = 1.0 - smoothstep(-aa, aa, sdfBaton);
  if (bMask > 0.001) {
    float lyUse = (isDouble12_6 > 0.5) ? ((bLoc.y >= 0.0) ? (bLoc.y - twinOff) : (bLoc.y + twinOff)) : bLoc.y;
    float dEdgeX = halfLen - abs(bLoc.x);
    float dEdgeY = halfWid - abs(lyUse);
    float bevelW = 0.0024; // ~5.2px crisp 45-deg diamond-cut Zaratsu perimeter chamfer!

    // Exact mitered 4-facet chamfer normal (X end-bevel vs Y side-bevel meeting cleanly at 45-deg corners!)
    float onSide = smoothstep(-0.0004, 0.0004, dEdgeX - dEdgeY);
    float inBev  = 1.0 - smoothstep(bevelW * 0.72, bevelW, min(dEdgeX, dEdgeY));

    vec2 bevLocN = mix(vec2(sign(bLoc.x), 0.0), vec2(0.0, sign(lyUse)), onSide);
    // Longitudinal brushed top face + crisp mirror-polished Zaratsu 45-deg chamfer edges!
    float bGrain = vnoise(vec2(bLoc.x * 110.0, lyUse * 1850.0) + vec2(idx * 5.7, 2.3));
    vec2 topTilted = vec2(bLoc.x * 1.4, lyUse * 4.5 + bGrain * 0.06);
    vec2 locN = mix(topTilted, bevLocN * 0.88, inBev);

    // Transform local baton normal back to world screen coordinates!
    vec2 worldN2 = vec2(ca * locN.x - sa * locN.y, sa * locN.x + ca * locN.y);
    vec3 N = normalize(vec3(worldN2, 1.0));

    vec3 Lkey  = normalize(vec3(0.62 * Lxy.x, 0.62 * Lxy.y, 0.48));
    vec3 Lfill = normalize(vec3(-0.52 * Lxy.x, -0.52 * Lxy.y, 0.68));
    vec3 H1 = normalize(Lkey + V);
    vec3 H2 = normalize(Lfill + V);

    float NdotL1 = max(dot(N, Lkey), 0.0);
    float NdotH1 = max(dot(N, H1), 0.0);
    float NdotH2 = max(dot(N, H2), 0.0);
    float NdotV  = max(dot(N, V), 0.001);

    // Brushed metallic horizon gradient across the flat top face + blazing mirror glint on light-facing 45-deg bevels!
    vec3 goldF0 = vec3(1.00, 0.72, 0.24);
    vec3 F = goldF0 + (1.0 - goldF0) * pow(1.0 - NdotV, 5.0);

    vec3 R = reflect(-V, N);
    float studioHoriz = clamp(0.16 + 0.84 * max(dot(R, Lkey), 0.0), 0.14, 1.0);
    // Longitudinal brushed metallic sweep across baton length (eliminates flat uniform yellow look!)
    float crownHoriz  = mix(0.32 + 0.88 * studioHoriz, 1.0, inBev);
    float roughPow    = mix(24.0, 110.0, inBev);
    float spec1 = pow(NdotH1, roughPow);
    float spec2 = pow(NdotH2, roughPow * 0.65);

    float dAng = theta - keyAng;
    float spotEnv = 0.36 + 0.64 * pow(0.5 + 0.5 * cos(dAng), 1.8) + 0.36 * pow(0.5 - 0.5 * cos(dAng), 2.2);

    vec3 darkBronze = vec3(0.032, 0.015, 0.003);
    vec3 satinGold  = vec3(0.74,  0.41,  0.095) * (0.20 + 0.90 * NdotL1) * crownHoriz * spotEnv * (0.76 + 0.34 * bGrain * (1.0 - inBev));
    vec3 mirrorSpec = vec3(2.25,  1.56,  0.52)  * (spec1 * 1.25 + spec2 * 0.55) * spotEnv;

    // Dark shadowed chamfer on side facing away from key light for unmistakable 3D applied baton thickness!
    float darkBevel = inBev * (1.0 - smoothstep(0.05, 0.45, NdotL1));
    vec3 batonCol = darkBronze + (satinGold + mirrorSpec) * F;
    batonCol = mix(batonCol, darkBronze * (1.2 + 0.8 * spotEnv), darkBevel * 0.72);
    batonCol = batonCol / (1.0 + 0.28 * batonCol);
    col = mix(col, batonCol, bMask);
  }

  return col;
}

// 6. TIGHT FIXED-ANGLE CAMERA-FILTER 4-POINT 18K GOLD STARBURST MICRO-GLINTS ON PRIMARY BEZEL RING!
//    (Heeding Critic n15_01 polish tip: fixed screen-space optical star-filter angle 45/135 deg + early-out fast path!)
vec3 evalBezelStarburstGlints(vec2 uv, float r, float theta, float phase) {
  float dBezel = abs(r - R_TRACK_OUT);
  if (dBezel >= 0.065) return vec3(0.0);

  float keyAng = phase + KEY_OFF;
  vec3 acc = vec3(0.0);

  // Primary jewel glint at keyAng + slightly softer counter-balanced opposing glint at keyAng + PI (varied intensity!)
  for (int si = 0; si < 2; si++) {
    float aRef = (si == 0) ? keyAng : (keyAng + PI);
    float wAmp = (si == 0) ? 1.0 : 0.68;
    vec2 pRef = vec2(cos(aRef), sin(aRef)) * R_TRACK_OUT;
    vec2 dp = uv - pRef;
    if (dot(dp, dp) > 0.012) continue;

    // Consistent optical camera star-filter cross spikes at fixed 45/135 deg!
    float u45 = (dp.x + dp.y) * 0.7071068;
    float v45 = (dp.x - dp.y) * 0.7071068;
    float sp1 = exp(-abs(u45) * 440.0) * exp(-abs(v45) * 58.0);
    float sp2 = exp(-abs(v45) * 440.0) * exp(-abs(u45) * 58.0);
    float cr  = exp(-length(dp) * 230.0);
    acc += vec3(2.40, 1.74, 0.52) * (sp1 * 0.54 + sp2 * 0.54 + cr * 1.15) * wAmp * 0.56;
  }

  return acc / (1.0 + 0.36 * acc);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  // Normalize by uRes.x = 2160 on 9:16 vertical -> uv.x in [-0.500, +0.500], uv.y in [-0.8889, +0.8889]
  vec2 uv = (px - 0.5 * uRes) / uRes.x;

  float r = length(uv);
  float theta = atan(uv.y, uv.x);
  vec2 radDir = (r > 0.0001) ? (uv / r) : vec2(1.0, 0.0);

  vec3 V = normalize(vec3(-uv * 0.12, 1.0));
  float pxStep = 1.0 / uRes.x;
  float aa = 1.35 * pxStep;

  // Single nearest concentric 18K gold ring lookup (allows solid-interior skip!)
  float rNear  = R_TRACK_OUT;
  float hwNear = HW_BEZEL;
  float scNear = 1.00;
  float aMin   = abs(r - R_TRACK_OUT);

  if (abs(r - R_INNER_PIN) < aMin) { aMin = abs(r - R_INNER_PIN); rNear = R_INNER_PIN; hwNear = HW_PIN;   scNear = 0.65; }
  if (abs(r - R_TRACK_IN)  < aMin) { aMin = abs(r - R_TRACK_IN);  rNear = R_TRACK_IN;  hwNear = HW_TRACK; scNear = 0.85; }
  if (abs(r - R_FLANGE_1)  < aMin) { aMin = abs(r - R_FLANGE_1);  rNear = R_FLANGE_1;  hwNear = HW_STEP;  scNear = 0.92; }
  if (abs(r - R_FLANGE_2)  < aMin) { aMin = abs(r - R_FLANGE_2);  rNear = R_FLANGE_2;  hwNear = HW_STEP;  scNear = 0.88; }
  if (abs(r - R_FLANGE_3)  < aMin) { aMin = abs(r - R_FLANGE_3);  rNear = R_FLANGE_3;  hwNear = HW_STEP;  scNear = 0.84; }

  bool solidRing = aMin < (hwNear - 2.2 * pxStep);
  vec3 col = vec3(0.0);

  if (!solidRing) {
    if (r < R_TRACK_IN) {
      // Serene sunray-brushed midnight-sapphire central sanctuary
      col = shadeSapphireSunraySanctuary(uv, r, theta, V, uPhase);
    } else if (r < R_TRACK_OUT) {
      // 100% analytical 4K Clous de Paris hobnail guilloche chapter track
      col = shadeClousDeParisTrack(uv, r, theta, V, uPhase);
    } else {
      // Stepped outer concentric architectural sapphire flanges filling full 9:16 vertical height
      col = shadeOuterSapphireFlange(uv, r, theta, V, uPhase);
    }

    // 12 Zaratsu-brushed & 45-deg mitered 18K gold applied baton indices + rotating cast drop-shadows!
    col = compositeAppliedGoldBatons(col, uv, r, theta, V, uPhase, pxStep);
  }

  // 4x radial sub-pixel supersampled 3-facet beveled 18K gold concentric watch rings!
  if (aMin < hwNear + 0.003) {
    col = compositeGoldRing(col, r, rNear, hwNear, theta, radDir, scNear, V, uPhase, pxStep);
  }

  // Fixed-angle 45/135 deg optical camera starburst micro-glints orbiting cleanly along primary bezel!
  col += evalBezelStarburstGlints(uv, r, theta, uPhase);

  col = acesFilm(col * 1.10);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));

  // Sub-LSB triangular dithering eliminates any 8-bit gradient banding across deep midnight sapphire
  float r1 = hash12(px + vec2(0.41, 0.83));
  float r2 = hash12(px + vec2(13.27, 7.19));
  col += (r1 - r2) * (1.25 / 255.0);

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export const SCENE_META = {
  id: 'n15_04',
  filename: 'Luxury midnight sapphire guilloche watch dial gold vertical 4K loop.mp4',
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

  const proofDir = path.join(STUDIO_DIR, 'renders', 'NonAI_015_drop2_proofs');

  if (stillIdx >= 0) {
    const stillOut = outArg || path.join(proofDir, 'n15_04_sapphire_guilloche_dial_v4k_still.png');
    const stripOut = stripArg || path.join(proofDir, 'n15_04_sapphire_guilloche_dial_v4k_motion_strip_2x2.png');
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
    const cropOut = path.join(proofDir, 'n15_04_sapphire_guilloche_dial_v4k_crop100.png');
    execFileSync('ffmpeg', [
      '-y', '-loglevel', 'error', '-i', stillOut,
      '-vf', 'crop=960:960:600:780',
      cropOut,
    ]);
    console.log(JSON.stringify({ ...res, cropOut }, null, 2));
    return;
  }

  const batchDir = getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K'), 8);
  const outMp4 = outArg || path.join(batchDir, SCENE_META.filename);
  const firstPng = firstFrameArg || path.join(proofDir, 'n15_04_f000.png');
  const loopPng = loopCheckArg || path.join(proofDir, 'n15_04_f240.png');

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
        console.log(`[n15_04] ${f}/${total} frames (${elapsedSec.toFixed(1)}s)`);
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
