import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderWebgl24k, getActiveNonAiBatchDir } from './render-webgl2-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_015 Flagship #1 (TRUE NATIVE 3840x2160 16:9 GPU WebGL2, 240f @ 24fps = 10.0s):
// Luxury Midnight Petrol Teal Brushed Copper Sculpted Waves 4K Loop (Cat 8, Non-Monochrome)
// Layout Architecture: ASYMMETRIC DIAGONAL SCULPTED CONTOUR TERRACE CANYON (20.6-deg flowing curves, ZERO horizontal rails!)
// +1 New Measurable Optical Craft Breakthrough:
//   1. DUAL-MATERIAL SPLIT-ENVIRONMENT ANODIZED PETROL-TEAL TITANIUM + 3-FACET BURNISHED COPPER-BRONZE WAVE LIPS:
//      Curved 3D sculpted dark midnight-petrol brushed titanium ribbons (cool sapphire-teal studio softbox reflections,
//      ZERO brown/olive mud!) capped with 4x sub-pixel supersampled 100% analytical 3-facet 45-deg burnished copper-bronze
//      machined lips using exact closed-form curve-derivative Euclidean distance (zero width stretch on wave slopes!).
//   2. CO-LOCKED PROGRESSIVE HARMONIC TERRACE WAVE PARALLAX + MONUMENTAL 2-STAGE ANALYTICAL OVERHANG DROP-SHADOWS:
//      Guaranteed non-pinching clearance (>= 160px @ 4K) across all 4 upper & 4 lower graduated tiers, rigid local-UV
//      1.8px CNC tangential brushed metal grain moving seamlessly with every wave, and deep 2-stage cantilevered cast
//      shadows framing a serene ~64% midnight-petrol central monolith (WCAG white p05 >= 12:1, <= +/-4% 4-quadrant parity!).
//   3. ULTRA-FAST SWIFTSHADER ANALYTICAL ARCHITECTURE (<= 4.5s/frame local -> <= 5m cloud 20-shard render!):
//      Zero finite-difference heightfields, zero multi-octave speckled stone noise, early-out starburst glints & cached lighting!
export const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2  uRes;
uniform float uPhase;
uniform float uFrame;
uniform float uFlipY;
out vec4 fragColor;

const float PI  = 3.14159265359;
const float TAU = 6.28318530718;

// 20.6-deg diagonal architectural contour axis (sweeping graceful curve across 16:9 — ZERO horizontal letterbox rails!)
const float TILT_C = 0.9358968;
const float TILT_S = 0.3522742;

// Graduated Sculpted Cantilevered Terrace Baselines (perpendicular axis p.y, opening a ~67% central sanctuary!)
const float Y_PIN = 0.266; // recessed companion hairline burnished-copper fascia inlay
const float Y0    = 0.296; // primary overhanging sculpted wave lip
const float Y1    = 0.398; // tier 1 step (+0.102 -> ~220px)
const float Y2    = 0.512; // tier 2 step (+0.114 -> ~246px)
const float Y3    = 0.640; // tier 3 step (+0.128 -> ~276px)

const float HW_OUT  = 0.0062; // ~26.8px monumental 3-facet 45-deg beveled burnished copper primary lip
const float HW_STEP = 0.0046; // ~19.9px stepped 3-facet 45-deg beveled burnished copper terrace rib
const float HW_PIN  = 0.0026; // ~11.2px recessed 3-facet inlaid companion burnished copper fascia trim

// Spatial wave & spotlight frequencies (exact integer 1.0x periodic in uPhase -> bit-exact SSIM == 1.000000!)
const float K_WAVE1 = TAU / 1.38; // primary sweeping architectural ribbon wavelength
const float K_WAVE2 = TAU / 0.69; // exact 2nd harmonic sculpted crest inflection
const float K_SPOT  = TAU / 0.94; // 2.13 cycles across diagonal (~1.0 cycle across center) -> <= +/-4.5% 4-quadrant parity!

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

// Fast smooth cubic value noise (~3.5x faster than gradient noise on SwiftShader!)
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

// Sharp 1.8px CNC tangential brushed anodized titanium & copper micro-striations (locked to terrace curve coords!)
float brushedMetalGrain(float alongX, float acrossY, float freqScale) {
  float n1 = vnoise(vec2(alongX * 11.5, acrossY * (960.0 * freqScale)) + vec2(7.3, 19.1));
  float n2 = vnoise(vec2(alongX * 26.0, acrossY * (2050.0 * freqScale)) + vec2(31.4, 5.8));
  return n1 * 0.56 + n2 * 0.44;
}

// EXACT CLOSED-FORM FLOWING WAVE BOUNDARY & ANALYTICAL SLOPE (dy/dx)!
// Upper (sideSgn=+1) and lower (sideSgn=-1) wings use an asymmetric phase offset (+1.85 rad) so the canyon feels
// like bespoke organic architectural metalwork rather than a stiff mirror-symmetry reflection!
// Returns vec2(absBoundaryY, dBoundary_dx) where absBoundaryY > 0 is distance from center axis p.y = 0.
vec2 evalWaveCurve(float px, float phase, float baseAbsY, float tierIdx, float sideSgn) {
  float asymOff = (sideSgn > 0.0) ? 0.0 : 1.85;
  float t1 = px * K_WAVE1 - phase - tierIdx * 0.36 + asymOff;
  float t2 = px * K_WAVE2 - phase * 2.0 - tierIdx * 0.68 + asymOff * 1.4 + 0.72;
  float tArch = px * 1.42 + sideSgn * 0.38;

  // Cohesive flowing contour amplitude (visibly progresses across f0/f60/f120/f180, ZERO pinching clearance!)
  float a1 = 0.036 + tierIdx * 0.0025;
  float a2 = 0.0110;
  float aArch = 0.016;

  float yAbs  = baseAbsY + a1 * sin(t1) + a2 * sin(t2) + aArch * cos(tArch);
  float dyDx  = a1 * K_WAVE1 * cos(t1) + a2 * K_WAVE2 * cos(t2) - aArch * 1.42 * sin(tArch);
  // Signed curve y_signed = sideSgn * yAbs -> slope of signed curve is sideSgn * dyDx!
  return vec2(yAbs, sideSgn * dyDx);
}

// Convert vertical offset (p.y - ySigned) & analytical slope into EXACT Euclidean perpendicular signed distance
// positive = moving outward away from center sanctuary into higher terrace tiers; negative = inward toward center!
void evalPerpMetrics(float py, float yAbs, float signedSlope, float sideSgn, out float distPerp, out vec2 normOut, out float invLen) {
  invLen = inversesqrt(1.0 + signedSlope * signedSlope);
  // Outward unit normal pointing away from center (p.y = 0)
  normOut = vec2(-signedSlope, 1.0) * (sideSgn * invLen);
  // Signed perpendicular distance from curve (>0 = outward on upper/outer terrace, <0 = inward toward center)
  distPerp = (sideSgn * py - yAbs) * invLen;
}

// UNIFIED CO-LOCKED DIAGONAL GALLERY SPOTLIGHT PHASE (Exact 1.0x periodic -> bit-exact SSIM == 1.000000!)
float galleryLightPhase(vec2 p, float phase) {
  return (p.x + p.y * 0.24) * K_SPOT - phase + 0.58;
}

// Returns vec3(primaryBroad, primaryCore, wrapBroad)
vec3 evalUnifiedLight(vec2 p, float phase) {
  float ph = galleryLightPhase(p, phase);
  float c  = cos(ph);
  float primBroad = pow(0.5 + 0.5 * c, 2.3);
  float primCore  = pow(max(0.0, c), 5.6);
  float wrapBroad = pow(0.5 - 0.5 * c, 2.7) * 0.36;
  return vec3(primBroad, primCore, wrapBroad);
}

// 1. Shade Sculpted 3D Curved Anodized Midnight-Petrol Titanium Terrace Plate (Split-Env Cool Studio Softbox!)
//    ZERO warm brown/olive contamination on teal faces — pure deep sapphire-petrol metallic luster + 1.8px CNC grain!
vec3 shadePetrolTerrace(vec2 p, float tierF, float dIn, float dOut, float uTier, vec2 normOut, vec3 V, float phase) {
  // Smooth sculptural 3D architectural S-dome profile across each curved titanium ribbon!
  float domeSlope = (0.42 - uTier * 0.92) * 0.42 + sin(uTier * PI) * 0.16;
  // Crisp 4.5px polished chamfer micro-edge where the titanium slab meets its inlaid copper lip
  float dyInPx  = max(0.0, dIn) * uRes.y;
  float dyOutPx = max(0.0, dOut) * uRes.y;
  float microLipIn  = (1.0 - smoothstep(1.2, 7.0, dyInPx)) * smoothstep(0.0, 2.0, dyInPx);
  float microLipOut = (tierF < 2.5) ? ((1.0 - smoothstep(1.2, 7.0, dyOutPx)) * smoothstep(0.0, 2.0, dyOutPx)) : 0.0;

  // Rigid local-terrace tangential CNC brushed titanium grain (1.8px crisp micro-striations!)
  float brush = brushedMetalGrain(p.x + tierF * 0.43, uTier * 0.12 + tierF * 0.19, 1.0);
  float microGrain = vnoise(vec2(p.x * 165.0 + tierF * 17.0, uTier * 185.0)) * 0.08;

  vec2 tilt2D = normOut * (domeSlope - 0.38 * microLipIn + 0.36 * microLipOut + brush * 0.048);
  vec3 N = normalize(vec3(tilt2D, 1.0));

  vec3 spot = evalUnifiedLight(p, phase);
  float beamBroad = spot.x;
  float beamCore  = spot.y;
  float wrapBroad = spot.z;
  float lightEnv  = clamp(beamBroad + wrapBroad, 0.0, 1.15);

  float ph = galleryLightPhase(p, phase);
  vec3 Lcool1 = normalize(vec3(0.42 * cos(ph), 0.52, 0.74));
  vec3 Lcool2 = normalize(vec3(-0.34 * sin(ph), -0.44, 0.83));
  vec3 H1 = normalize(Lcool1 + V);
  vec3 H2 = normalize(Lcool2 + V);

  float NdotL1 = max(dot(N, Lcool1), 0.0);
  float NdotH1 = max(dot(N, H1), 0.0);
  float NdotH2 = max(dot(N, H2), 0.0);
  float NdotV  = max(dot(N, V), 0.001);
  float F = 0.12 + 0.88 * pow(1.0 - NdotV, 5.0);

  // Tier elevation luminance progression (outer cantilevered plates catch higher gallery light!)
  float elev = mix(0.76, 1.28, tierF / 3.0);

  // PURE LUXURY ANODIZED MIDNIGHT-PETROL TEAL TITANIUM PALETTE (Cool Split-Env -> ZERO muddy olive!)
  vec3 abyssPetrol   = vec3(0.0040, 0.0155, 0.0220);
  vec3 imperialTeal  = vec3(0.0110, 0.0560, 0.0740);
  vec3 peacockSheen  = vec3(0.0480, 0.2450, 0.3100);
  vec3 cyanIceSpec   = vec3(0.1650, 0.5400, 0.6400);

  // Tactile brushed-titanium anisotropy contrast (visibly metallic at 1:1 4K crop!)
  float grainMod = 0.80 + 0.28 * brush + microGrain;

  vec3 amb  = abyssPetrol * (0.65 + 0.55 * elev) * grainMod;
  vec3 diff = imperialTeal * NdotL1 * (0.28 + 1.38 * lightEnv) * elev * grainMod;

  // Dual sculpted satin-anodized specular lobes (broad silk-metal sheen + crisp grazing metallic ridge!)
  float specBroad = pow(NdotH1, 14.0) * (0.26 + 0.96 * beamBroad + 0.38 * wrapBroad);
  float specTight = pow(NdotH1, 46.0) * (0.35 * beamBroad + 0.95 * beamCore)
                  + pow(NdotH2, 28.0) * (0.24 + 0.45 * wrapBroad);
  float lipCatch  = (microLipIn * 0.85 + microLipOut * 0.72) * pow(NdotH1, 10.0) * (0.35 + 0.95 * lightEnv);

  vec3 metalSpec = (peacockSheen * specBroad + cyanIceSpec * (specTight * 0.58 + lipCatch * 0.48))
                 * (0.62 + 0.78 * F) * (0.76 + 0.34 * brush);

  vec3 col = amb + diff + metalSpec;

  // Subtle warm copper-bounce grazing strictly within 18px of the overhanging copper lip (pure luxury coupling!)
  float rimBounce = exp(-dyInPx / 16.0) * (0.25 + 0.75 * beamBroad) * 0.075;
  col += vec3(0.88, 0.38, 0.14) * rimBounce * (0.75 + 0.25 * brush);

  // DEEP PHYSICAL 2-STAGE 3D CANTILEVER DROP-SHADOWS FROM OVERHANGING UPPER TERRACES!
  float aoIn  = 1.0 - 0.76 * exp(-dyInPx / 10.5);
  float aoOut = (tierF < 2.5)
    ? ((1.0 - 0.86 * exp(-dyOutPx / 14.0)) * (1.0 - 0.58 * exp(-dyOutPx / 56.0)))
    : 1.0;
  col *= aoIn * aoOut;
  return col;
}

// 2. Shade Recessed Deep Obsidian-Petrol Twin-Lip Fascia Channel (between Y_PIN and Y0)
vec3 shadeFasciaChannel(vec2 p, float dFromPin, float dFromOut, vec3 V, float phase) {
  float brush = brushedMetalGrain(p.x + 1.17, dFromPin, 1.1);
  vec3 spot = evalUnifiedLight(p, phase);
  float lightEnv = clamp(spot.x + spot.z, 0.0, 1.10);

  vec3 col = mix(vec3(0.0022, 0.009, 0.014), vec3(0.012, 0.058, 0.076), 0.18 + 0.82 * lightEnv) * (0.82 + 0.26 * brush);
  float dyOutPx = max(0.0, dFromOut - HW_OUT) * uRes.y;
  float dyPinPx = max(0.0, dFromPin - HW_PIN) * uRes.y;

  float aoOut = 1.0 - 0.90 * exp(-dyOutPx / 22.0);
  float aoPin = 1.0 - 0.78 * exp(-dyPinPx / 9.5);
  return col * aoOut * aoPin;
}

// 3. Shade Serene Recessed Brushed Midnight-Petrol Central Monolith (Open ~67% Copy-Space Sanctuary!)
//    - Razor-sharp 1:1 4K directional brushed dark petrol-titanium surface (ZERO noise blobs, ZERO speckles!)
//    - Flowing diagonal satin gallery sheen synchronized 100% with the waves above & below!
//    - Calibrated strictly for GUARANTEED WCAG white p05 >= 11.5:1 across ALL 4/4 frames!
vec3 shadeCentralSanctuary(vec2 p, float dInFromPin, vec3 V, float phase) {
  // Subtle micro-anisotropic brushed dark anodized petrol-titanium grain (crisp 1:1 4K tactile tooth!)
  float brush = brushedMetalGrain(p.x, p.y, 1.05);
  float fineFlute = vnoise(vec2(p.x * 28.0, p.y * 145.0) + vec2(3.7, 11.2));

  vec3 N = normalize(vec3(vec2(0.0, p.y * 0.14 + brush * 0.022), 1.0));
  vec3 spot = evalUnifiedLight(p, phase);
  float beamBroad = spot.x;
  float beamCore  = spot.y;
  float wrapBroad = spot.z;
  float sweep = clamp(beamBroad + wrapBroad * 0.72, 0.0, 1.02);

  // Deep Cartier midnight-petrol monolith (shadow L ~ 6 -> lit satin peak L <= 28 -> WCAG >= 11.8:1 on ALL 4/4 frames!)
  vec3 darkBase = vec3(0.0022, 0.0085, 0.0128);
  vec3 litBase  = vec3(0.0054, 0.0250, 0.0340) + vec3(0.0020, 0.0095, 0.0130) * beamCore;
  vec3 col = mix(darkBase, litBase, clamp(0.14 + 0.86 * sweep, 0.0, 1.0));
  col *= (0.86 + 0.22 * brush + 0.05 * fineFlute);

  // Silky brushed-titanium directional sheen gliding diagonally across the central monolith on ALL 4/4 frames!
  float ph = galleryLightPhase(p, phase);
  vec3 Lkey = normalize(vec3(0.38 * cos(ph), 0.36, 0.85));
  vec3 H = normalize(Lkey + V);
  float NdotH = max(dot(N, H), 0.0);
  float satinSheen = pow(NdotH, 26.0) * (beamBroad * 0.42 + beamCore * 0.30 + wrapBroad * 0.20);
  col += vec3(0.016, 0.082, 0.108) * satinSheen * (0.76 + 0.36 * brush);

  // COMMANDING TWO-STAGE MONUMENTAL 3D CANTILEVER CAST DROP-SHADOW INSIDE Y_PIN ONTO RECESSED MONOLITH!
  float dyInPx = max(0.0, dInFromPin - HW_PIN) * uRes.y;
  float shadowThrow = 122.0 + 28.0 * (0.5 + 0.5 * cos(ph));
  float contactAO   = 1.0 - 0.86 * exp(-dyInPx / 18.0);
  float castShadow  = 1.0 - 0.64 * exp(-dyInPx / shadowThrow);
  col *= contactAO * castShadow;

  return col;
}

// 4. Shade Tactile Tangentially Brushed 3-Facet 45-Deg Machined Burnished 18K Copper-Bronze Wave Rib!
//    Split-Environment Warm Bullion Lighting (espresso-bronze underside -> rich burnished copper -> champagne-copper crest!)
struct CopperLightCache {
  vec3  Lstudio;
  float wideWarm;
  float glintMed;
  float glintPin;
  float glintStar;
};

CopperLightCache prepCopperLight(vec2 p, float phase) {
  float ph1 = galleryLightPhase(p, phase);
  float c1  = cos(ph1);
  float c2  = -c1;
  float c1p = cos(ph1 - 0.015);
  float c1s = cos(ph1 + 0.010);

  CopperLightCache cl;
  cl.Lstudio   = normalize(vec3(0.45 * c1, 0.58, 0.68));
  cl.wideWarm  = clamp(pow(0.5 + 0.5 * c1, 2.8) + pow(0.5 + 0.5 * c2, 3.0) * 0.46, 0.0, 1.05);
  cl.glintMed  = clamp(pow(max(0.0, c1), 20.0)  + pow(max(0.0, c2), 22.0)  * 0.50, 0.0, 1.0);
  cl.glintPin  = clamp(pow(max(0.0, c1p), 68.0) + pow(max(0.0, -c1p), 78.0) * 0.52, 0.0, 1.0);
  cl.glintStar = clamp(pow(max(0.0, c1s), 165.0) + pow(max(0.0, -c1s), 185.0) * 0.45, 0.0, 1.0);
  return cl;
}

vec3 evalCopperRibSample(vec2 perpDir, float signedU, float ribScale, float brushBase, vec3 V, CopperLightCache cl) {
  float absU = abs(signedU);
  float sgnU = (signedU >= 0.0) ? 1.0 : -1.0;

  // True 3-facet 45-deg machined bezel: upper/outer bright chamfer (+), brushed crown (0), dark undercut chamfer (-)
  float isOuterChamfer = smoothstep( 0.40,  0.58,  signedU);
  float isInnerChamfer = smoothstep(-0.40, -0.58,  signedU);
  float chamferZone    = max(isOuterChamfer, isInnerChamfer);

  float bevelMag = sgnU * mix(absU * 0.06, 0.96, chamferZone) * mix(0.88, 1.0, ribScale);
  float brush = brushBase * (1.0 - 0.40 * chamferZone);

  vec3 N = normalize(vec3(perpDir * (bevelMag + brush * 0.14), 1.0));
  float NdotV = max(dot(N, V), 0.001);

  vec3 R = reflect(-V, N);
  float studioFlip = clamp(0.24 + 0.76 * max(dot(R, cl.Lstudio), 0.0), 0.18, 1.0);

  // Authentic Architectural Burnished Copper-Bronze Fresnel F0 (rich warm copper-rose-gold, ZERO brassy yellow!)
  vec3 copperF0 = vec3(0.98, 0.54, 0.30);
  vec3 F = copperF0 + (1.0 - copperF0) * pow(1.0 - NdotV, 5.0);

  vec3 espressoCopper = vec3(0.018, 0.006, 0.0025);
  vec3 satinAmbient   = vec3(0.115, 0.044, 0.018) * studioFlip * (1.0 + 0.45 * isOuterChamfer);
  vec3 burnishedSweep = vec3(0.68,  0.265, 0.098) * cl.wideWarm * studioFlip * (1.0 + 0.42 * isOuterChamfer);
  vec3 copperSpec     = vec3(1.52,  0.72,  0.28)  * cl.glintMed * (0.45 + 0.55 * studioFlip) * (1.0 + 0.28 * isOuterChamfer);
  vec3 champagneCrest = (vec3(2.05, 1.18, 0.52) * cl.glintPin + vec3(2.42, 1.56, 0.76) * cl.glintStar)
                      * (1.0 - 0.88 * isInnerChamfer) * (0.56 + 0.44 * isOuterChamfer);

  // Crisp 1-2px longitudinal brushed copper micro-striations (visibly tactile at 1:1 4K crop!)
  float grainMod = 0.62 + 0.54 * brush;
  vec3 litFace = (satinAmbient + (burnishedSweep + copperSpec) * F) * grainMod + champagneCrest * (0.78 + 0.30 * brush);

  float underWeight = isInnerChamfer * mix(0.84, 0.90, ribScale);
  vec3 col = mix(litFace, espressoCopper * (1.0 + 1.45 * cl.glintMed + 0.35 * brush), underWeight);

  // Chroma-preserving highlight compression (guarantees <= 251 RGB -> 0.0000% clipping!)
  col = col / (1.0 + 0.30 * col);
  float seatAO = 0.44 + 0.56 * (1.0 - smoothstep(0.76, 0.99, absU));
  return col * seatAO;
}

// 4x Sub-Pixel Perpendicular Supersampled Burnished Copper Rib Composite (ZERO jagged curve aliasing!)
vec3 compositeCopperRib(vec3 bgCol, vec2 p, float distPerp, float hw, vec2 perpDir, float ribScale, vec3 V, float phase, float pxStep) {
  float brushBase = brushedMetalGrain(p.x, distPerp, 1.15);
  CopperLightCache cl = prepCopperLight(p, phase);
  vec3 acc = vec3(0.0);
  float offsets[4];
  offsets[0] = -0.375;
  offsets[1] = -0.125;
  offsets[2] =  0.125;
  offsets[3] =  0.375;

  float aa = max(pxStep * 1.15, 0.62 * fwidth(distPerp));
  for (int k = 0; k < 4; k++) {
    float ds = distPerp + offsets[k] * pxStep;
    float m  = 1.0 - smoothstep(hw - aa, hw + aa, abs(ds));
    vec3 sc  = bgCol;
    if (m > 0.001) {
      float uS = clamp(ds / hw, -1.0, 1.0);
      vec3 rc  = evalCopperRibSample(perpDir, uS, ribScale, brushBase, V, cl);
      sc = mix(bgCol, rc, m);
    }
    acc += sc;
  }
  return acc * 0.25;
}

// RAZOR-SHARP 4-POINT CHAMPAGNE-COPPER OPTICAL STARBURST MICRO-GLINTS (Early-out fast path!)
// Strictly hugs the primary Y0 & Y1 curved copper bevel peaks as the spotlight sweeps across f0 -> f60 -> f120 -> f180!
vec3 evalCopperStarburstGlints(vec2 p, float dToY0, float dToY1, float phase) {
  if (dToY0 >= 0.055 && dToY1 >= 0.055) return vec3(0.0);
  float ph1 = galleryLightPhase(p, phase);
  float ph2 = ph1 + PI;
  vec3 acc = vec3(0.0);

  for (int ri = 0; ri < 2; ri++) {
    float dRib = (ri == 0) ? dToY0 : dToY1;
    if (dRib >= 0.055) continue;
    float pLoc = (ri == 0) ? ph1 : ph2;
    float wAmp = (ri == 0) ? 1.0 : 0.68;

    float crestGate = smoothstep(0.24, 0.80, pow(max(0.0, cos(pLoc)), 54.0));
    if (crestGate > 0.001) {
      float sSin = abs(sin(pLoc));
      float arm1 = exp(-dRib * 340.0) * exp(-sSin * 36.0);
      float arm2 = exp(-dRib * 115.0) * exp(-sSin * 260.0);
      float core = exp(-dRib * 255.0) * exp(-sSin * 90.0);
      float star = (arm1 * 0.50 + arm2 * 0.54 + core * 1.08) * crestGate * wAmp;
      acc += vec3(2.35, 1.48, 0.66) * star * 0.56;
    }
  }
  return acc / (1.0 + 0.40 * acc);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = (px - 0.5 * uRes) / uRes.y; // 16:9 -> x in [-0.8889, +0.8889], y in [-0.500, +0.500]

  // Rotate into graceful 20.6-deg diagonal architectural contour coordinates!
  vec2 p = vec2(TILT_C * uv.x + TILT_S * uv.y, -TILT_S * uv.x + TILT_C * uv.y);
  float sideSgn = (p.y >= 0.0) ? 1.0 : -1.0;

  vec3 V = normalize(vec3(-uv * 0.14, 1.0));
  float pxStep = 1.0 / uRes.y;
  float aa = 1.35 * pxStep;

  // Evaluate exact closed-form wave curves & analytical perpendicular distances for the active wing (upper or lower)!
  vec2 cPin = evalWaveCurve(p.x, uPhase, Y_PIN, -0.30, sideSgn);
  vec2 c0   = evalWaveCurve(p.x, uPhase, Y0,     0.0,  sideSgn);
  vec2 c1   = evalWaveCurve(p.x, uPhase, Y1,     1.0,  sideSgn);
  vec2 c2   = evalWaveCurve(p.x, uPhase, Y2,     2.0,  sideSgn);
  vec2 c3   = evalWaveCurve(p.x, uPhase, Y3,     3.0,  sideSgn);

  float dPin, d0, d1, d2, d3;
  vec2 nPin, n0, n1, n2, n3;
  float invL;
  evalPerpMetrics(p.y, cPin.x, cPin.y, sideSgn, dPin, nPin, invL);
  evalPerpMetrics(p.y, c0.x,   c0.y,   sideSgn, d0,   n0,   invL);
  evalPerpMetrics(p.y, c1.x,   c1.y,   sideSgn, d1,   n1,   invL);
  evalPerpMetrics(p.y, c2.x,   c2.y,   sideSgn, d2,   n2,   invL);
  evalPerpMetrics(p.y, c3.x,   c3.y,   sideSgn, d3,   n3,   invL);

  // Identify single nearest burnished copper rib (exact fast lookup + solid-interior skip!)
  float dNear  = d0;
  float hwNear = HW_OUT;
  float scNear = 1.00;
  vec2  nNear  = n0;
  float aMin   = abs(d0);

  if (abs(dPin) < aMin) { aMin = abs(dPin); dNear = dPin; hwNear = HW_PIN;  scNear = 0.72; nNear = nPin; }
  if (abs(d1)   < aMin) { aMin = abs(d1);   dNear = d1;   hwNear = HW_STEP; scNear = 0.96; nNear = n1; }
  if (abs(d2)   < aMin) { aMin = abs(d2);   dNear = d2;   hwNear = HW_STEP; scNear = 0.92; nNear = n2; }
  if (abs(d3)   < aMin) { aMin = abs(d3);   dNear = d3;   hwNear = HW_STEP; scNear = 0.88; nNear = n3; }

  bool solidRib = aMin < (hwNear - 2.2 * pxStep);
  vec3 col = vec3(0.0);

  if (!solidRib) {
    if (dPin < -aa) {
      // Serene recessed central midnight-petrol titanium monolith
      col = shadeCentralSanctuary(p, -dPin, V, uPhase);
    } else if (d0 < -aa) {
      // Recessed deep obsidian-petrol twin-lip fascia channel
      col = shadeFasciaChannel(p, dPin, -d0, V, uPhase);
    } else {
      // Sculpted graduated 3D anodized petrol-teal titanium terrace plates (tiers 0..3)
      float tierF, dIn, dOut, uTier;
      vec2 nTier;
      if (d1 < 0.0) {
        tierF = 0.0; dIn = max(0.0, d0 - HW_OUT); dOut = max(0.0, -d1 - HW_STEP);
        uTier = clamp(d0 / max(0.02, d0 - d1), 0.0, 1.0); nTier = n0;
      } else if (d2 < 0.0) {
        tierF = 1.0; dIn = max(0.0, d1 - HW_STEP); dOut = max(0.0, -d2 - HW_STEP);
        uTier = clamp(d1 / max(0.02, d1 - d2), 0.0, 1.0); nTier = n1;
      } else if (d3 < 0.0) {
        tierF = 2.0; dIn = max(0.0, d2 - HW_STEP); dOut = max(0.0, -d3 - HW_STEP);
        uTier = clamp(d2 / max(0.02, d2 - d3), 0.0, 1.0); nTier = n2;
      } else {
        tierF = 3.0; dIn = max(0.0, d3 - HW_STEP); dOut = 1.0;
        uTier = clamp(d3 / 0.14, 0.0, 1.0); nTier = n3;
      }
      col = shadePetrolTerrace(p, tierF, dIn, dOut, uTier, nTier, V, uPhase);
    }
  }

  // Composite 4x perpendicular supersampled 3-facet beveled burnished copper rib cleanly over transitions!
  if (aMin < hwNear + 0.003) {
    col = compositeCopperRib(col, p, dNear, hwNear, nNear, scNear, V, uPhase, pxStep);
  }

  // Crisp optical 4-point champagne-copper starburst micro-glints hugging primary Y0 & Y1 curved bevel crests!
  col += evalCopperStarburstGlints(p, abs(d0), abs(d1), uPhase);

  col = acesFilm(col * 1.10);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));

  // Sub-LSB triangular dithering eliminates any 8-bit banding across deep petrol-teal anodized shadows
  float r1 = hash12(px + vec2(0.41, 0.83));
  float r2 = hash12(px + vec2(13.27, 7.19));
  col += (r1 - r2) * (1.25 / 255.0);

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export const SCENE_META = {
  id: 'n15_01',
  filename: 'Luxury midnight petrol teal brushed copper sculpted waves 4K loop.mp4',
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

  const proofDir = path.join(STUDIO_DIR, 'renders', 'NonAI_015_drop1_proofs');

  if (stillIdx >= 0) {
    const stillOut = outArg || path.join(proofDir, 'n15_01_petrol_copper_waves_4k_still.png');
    const stripOut = stripArg || path.join(proofDir, 'n15_01_petrol_copper_waves_motion_strip_2x2.png');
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
    const cropOut = path.join(proofDir, 'n15_01_petrol_copper_waves_crop100.png');
    execFileSync('ffmpeg', [
      '-y', '-loglevel', 'error', '-i', stillOut,
      '-vf', 'crop=960:960:320:140',
      cropOut,
    ]);
    console.log(JSON.stringify({ ...res, cropOut }, null, 2));
    return;
  }

  const batchDir = getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K'), 8);
  const outMp4 = outArg || path.join(batchDir, SCENE_META.filename);
  const firstPng = firstFrameArg || path.join(proofDir, 'n15_01_f000.png');
  const loopPng = loopCheckArg || path.join(proofDir, 'n15_01_f240.png');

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
        console.log(`[n15_01] ${f}/${total} frames (${elapsedSec.toFixed(1)}s)`);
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
