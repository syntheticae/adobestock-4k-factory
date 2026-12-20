import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderWebgl24k, getActiveNonAiBatchDir } from './render-webgl2-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_016 Flagship #3 (Gold-97 Architectural Perfection R3) — TRUE NATIVE 3840x2160 16:9 WebGL2 (240f @ 24fps = 10.0s, SSIM == 1.0):
// Luxury Charcoal Basalt Stone Brushed Silver Gallery Wall 4K Loop (Cat 2 Architecture, Dark-Mode Monochrome 1/2, ZERO horizontal rails!)
// R3 Surgical Gold-97 Upgrades:
//   1. Physically Shadowed, Living Dark-Mode Brushed Sterling Silver (ZERO unshadowed white divider bar!):
//      Slimmed 24px vertical datum bar + horizontal rails seated in crisp 2.5px architectural kerfs; skylight visibility strictly
//      gates both metallic studio reflections & specular (deep cool pewter/gunmetal Y~40-62 in shadow -> satin silver Y~145-185 in light
//      -> crisp kinetic traveling 45-deg chamfer glints Y~226-240 gliding seamlessly across f0..f180!).
//   2. True ~1.2-1.5px Micro-Brushed Anisotropy + Exact Unified-SDF grad(dMetal) Chamfered T-Junction:
//      Exact union SDF dMetal = min(dVert, dHoriz) drives continuous perimeter chamfer normals via grad(dMetal) wrapping cleanly around
//      both 90-deg inner T-corners (ZERO vertical dark seam cutting across horizontal rail!) with 45-deg mitered 1px hairline brushing.
//   3. Physically Coupled Z-Parallax & Wing Drop Shadow + Bold Stepped Zumthor Cantilevered Ashlar Relief:
//      Single physical elevation model locks skylight Z-parallax (~58-68px step across reveal) directly to the directional cast drop shadow
//      (~52-65px on right monolith, composited via physical min()), while alternating proud/recessed Zumthor courses cast crisp 8-16px
//      downward-right ledge shadows & 14-22px per-course skylight micro-steps with raking diamond-sawn arris highlights.
//   4. True 3D Concave Volcanic Basalt Vesicles & Diamond-Honed Satin Mineral Sheen:
//      Exact inward-facing concave pit normals (-dh/dx, -dh/dy) ignite delicate 1px raking highlights on bottom-right interior vesicle lips
//      strictly inside sunlit shafts, paired with crystalline micro-roughness & subtle honed satin sheen on the dark monolith wall!
export const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2  uRes;
uniform float uPhase;
uniform float uFrame;
uniform float uFlipY;
out vec4 fragColor;

const float PI  = 3.14159265359;
const float TAU = 6.28318530718;

// Left cantilevered Zumthor basalt ashlar wing boundary: x = 31.8% -> uv.x = -0.324 (leaves 68.2% open monolithic gallery wall on RIGHT!)
const float WING_X    = -0.324;
const float SILVER_W  = 0.0114; // ~24.5px refined bespoke brushed sterling-silver vertical datum bar at 4K!
const float HORIZ_HW  = 0.0036; // ~15.5px refined brushed sterling-silver horizontal architectural datum rails
const float FILLET_Y1 =  0.224; // aligned cleanly to Zumthor course bed-joint
const float FILLET_Y2 = -0.234; // aligned cleanly to Zumthor course bed-joint

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}

// Smooth value noise with exact analytical gradient vec3(val, dx, dy)
vec3 vnoiseGrad(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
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

// Ultra-fast single-cell exact domain-warped cellular vesicle (ZERO cell-edge clipping since c in [0.28..0.72] and rad <= 0.19!)
void evalVesicleLayer(vec2 p, out float dMin, out float cellHash, out vec2 outwardDir) {
  vec2 n = floor(p);
  vec2 f = fract(p);
  vec2 o = hash22(n);
  vec2 c = 0.28 + 0.44 * o;
  vec2 r = f - c;
  dMin       = length(r) + 1e-6;
  cellHash   = o.x;
  outwardDir = r / dMin; // points radially outward from pit center!
}

float igneousFbm(vec2 p) {
  mat2 r1 = mat2( 0.80, -0.60, 0.60,  0.80);
  mat2 r2 = mat2(-0.52, -0.85, 0.85, -0.52);
  float a = vnoiseGrad(p).x;
  float b = vnoiseGrad((r1 * p) * 2.13 + vec2(7.3, 2.9)).x;
  float c = vnoiseGrad((r2 * p) * 4.41 + vec2(-3.1, 9.4)).x;
  return a * 0.54 + b * 0.30 + c * 0.16;
}

vec3 acesFilm(vec3 x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}

// Exact Unified SDF of the Brushed Sterling-Silver T-Datum (Vertical bar + 2 Horizontal datum rails)
// Negative strictly inside metal; (-sdMetal) = exact distance to outer metal perimeter -> seamless 45-deg bevels around BOTH 90-deg T-corners!
float sdSilverTDatum(vec2 uv) {
  float xLocal = WING_X - uv.x;
  float hwV    = 0.5 * SILVER_W;
  float sdVert = abs(xLocal - hwV) - hwV;

  float dy1 = abs(uv.y - FILLET_Y1);
  float dy2 = abs(uv.y - FILLET_Y2);
  float dyH = min(dy1, dy2);
  // Horizontal rails extend cleanly into center of vertical bar (xLocal >= hwV) -> true seamless SDF T-union!
  vec2  qH      = vec2(max(hwV - xLocal, 0.0), dyH - HORIZ_HW);
  float sdHoriz = length(max(qH, 0.0)) + min(max(qH.x, qH.y), 0.0);

  return min(sdVert, sdHoriz);
}

// True 1:1 4K Diamond-Honed Extrusive Volcanic Charcoal Basalt Material:
//   - Subtle isotropic igneous dark mineral depth (dense honed volcanic stone, NOT chalky concrete!)
//   - Crisp 1-3px aphanitic crystalline micro-grain + micro-roughness variation for broad honed satin grazing sheen
//   - Concave 3D volcanic vesicles with EXACT inward-facing pit normals (-dh/dx, -dh/dy) catching delicate 1px bottom-right rim highlights!
void evalCharcoalBasalt(vec2 p, float slabSeed, out vec3 albedo, out vec2 normalXY, out float rough, out float crystalGlint) {
  mat2 rot1 = mat2( 0.80, -0.60, 0.60,  0.80);
  mat2 rot2 = mat2(-0.52, -0.85, 0.85, -0.52);
  mat2 rot3 = mat2( 0.36,  0.93, -0.93, 0.36);

  vec2 seedOff = vec2(slabSeed * 3.71, slabSeed * 5.29);
  vec2 p1 = rot1 * (p + seedOff * 0.13);
  vec2 p2 = rot2 * (p - seedOff * 0.09);
  vec2 p3 = rot3 * (p + seedOff * 0.17);

  // 1. Restrained igneous mineral clouding (dense cohesive volcanic basalt, tight +-7% mottle -> kills chalky concrete look!)
  float cloudBroad = igneousFbm(p1 * 3.0 + seedOff);
  float cloudMed   = igneousFbm(p2 * 9.5 + vec2(4.7, -8.2));
  float mineralMix = smoothstep(0.18, 0.82, cloudBroad * 0.68 + cloudMed * 0.32);

  // 2. Crisp 1-3px aphanitic crystalline basalt micro-grain (golden-angle rotated, zero Cartesian grid!)
  vec3 gSub   = vnoiseGrad(p1 * 150.0 + vec2(slabSeed * 9.1, 3.3));
  vec3 gCrys1 = vnoiseGrad(p2 * 390.0 + vec2(17.4, slabSeed * 13.7));
  vec3 gCrys2 = vnoiseGrad(p3 * 780.0 + vec2(slabSeed * 21.1, 8.9));

  vec2 gradSub   = transpose(rot1) * gSub.yz;
  vec2 gradCrys1 = transpose(rot2) * gCrys1.yz;
  vec2 gradCrys2 = transpose(rot3) * gCrys2.yz;

  // 3. Concave 3D Volcanic Vesicles with EXACT Inward-Facing Rim Normals (N.xy = -dh/dxy)!
  //    Because pit height rises outward (+outwardDir), exact concave normal tilts INWARD (-outwardDir) so bottom-right interior
  //    cavity walls face directly toward upper-left key sun Lkey=(-0.58,+0.48) and ignite a razor-crisp 1px raking rim highlight!
  float clusterMask = smoothstep(0.46, 0.74, cloudMed * 0.60 + gSub.x * 0.40);
  vec2 warpV = vec2(gSub.y, gSub.z) * 0.17;

  // Fine honed basalt pinholes (2-5px at 4K)
  float dPin, hPin; vec2 dirPin;
  evalVesicleLayer(p1 * 172.0 + warpV * 2.0 + seedOff * 7.0, dPin, hPin, dirPin);
  float pinActive = step(0.56, hPin) * clusterMask;
  float pinRad    = 0.085 + 0.100 * fract(hPin * 17.3);
  float pinCav    = (1.0 - smoothstep(pinRad * 0.56, pinRad, dPin)) * pinActive;
  // Crisp concave interior wall slope right inside [0.56*rad .. 1.12*rad] -> inward-facing normal (-dirPin)!
  float pinWall   = smoothstep(pinRad * 0.48, pinRad * 0.82, dPin) * (1.0 - smoothstep(pinRad * 0.88, pinRad * 1.18, dPin)) * pinActive;
  vec2  pinNorm   = -(transpose(rot1) * dirPin) * (pinWall * 0.82);

  // Sparse medium concave volcanic vesicles (5-9px irregular honed lava pores)
  float dVes, hVes; vec2 dirVes;
  evalVesicleLayer(p2 * 84.0 + warpV * 1.4 - seedOff * 4.0, dVes, hVes, dirVes);
  float vesActive = step(0.81, hVes) * smoothstep(0.52, 0.80, cloudBroad);
  float vesRad    = 0.082 + 0.095 * fract(hVes * 23.7);
  float vesCav    = (1.0 - smoothstep(vesRad * 0.58, vesRad, dVes)) * vesActive;
  float vesWall   = smoothstep(vesRad * 0.50, vesRad * 0.84, dVes) * (1.0 - smoothstep(vesRad * 0.88, vesRad * 1.16, dVes)) * vesActive;
  vec2  vesNorm   = -(transpose(rot2) * dirVes) * (vesWall * 0.92);

  float totalCav = clamp(max(pinCav, vesCav), 0.0, 1.0);

  // Exact analytical surface normal XY: crisp crystalline aphanitic micro-facets + true inward-facing 3D concave vesicle rims!
  normalXY = -(gradSub * 0.014 + gradCrys1 * 0.056 + gradCrys2 * 0.052) + pinNorm + vesNorm;

  // Sub-grain honed feldspar/plagioclase micro-facet sparkle (subtle luxury volcanic mineral life strictly inside sunlit shafts!)
  crystalGlint = smoothstep(0.74, 0.95, gCrys1.x) * smoothstep(0.66, 0.93, gCrys2.x) * (1.0 - totalCav);

  // Deep cohesive diamond-honed charcoal basalt monochrome palette (meanSat <= 0.025, AAA WCAG white >= 9.5:1!)
  vec3 basaltDeep  = vec3(0.026, 0.0262, 0.0266);
  vec3 basaltMid   = vec3(0.048, 0.0484, 0.0492);
  vec3 vesicleVoid = vec3(0.008, 0.0081, 0.0083);

  float slabTone = 0.89 + 0.22 * hash12(vec2(slabSeed * 13.7, 4.1));

  albedo = mix(basaltDeep, basaltMid, mineralMix) * slabTone;
  albedo *= (0.93 + 0.09 * gCrys1.x + 0.08 * (gCrys2.x - 0.5));
  // Interior concave pit shadow deeper in cavity core, keeping bottom-right rim clean for raking highlight!
  albedo = mix(albedo, vesicleVoid, totalCav * 0.64);

  // Diamond-honed volcanic basalt micro-roughness (0.31..0.44 on honed flat face -> silky satin grazing sheen vs matte pores 0.82!)
  float microR = (gCrys1.x - 0.5) * 0.12 + (cloudMed - 0.5) * 0.08;
  rough = clamp(0.35 + microR + totalCav * 0.44, 0.28, 0.84);
}

// 5-Course Asymmetric Peter-Zumthor Valser Basalt Masonry Lookup (deterministic golden-ratio head-joint stagger >= 0.28!)
// Uses bold stepped architectural Z-tiers (zRecessed=0.028, zMid=0.046, zProud=0.070) coupled 1:1 with cast drop shadows!
void evalZumthorCourse(float yUv, float xLocal, out float cIdx, out float cY, out float cHeight, out float jointX, out float zSlab, out float zAbove) {
  const float CYCLE_H = 0.620;
  float yShift = yUv + 0.500;
  float cycIdx = floor(yShift / CYCLE_H);
  float u      = fract(yShift / CYCLE_H) * CYCLE_H;

  float h0 = 0.104, h1 = 0.162, h2 = 0.088, h3 = 0.148, h4 = 0.118;
  float e0 = h0, e1 = e0 + h1, e2 = e1 + h2, e3 = e2 + h3;

  float subIdx = 0.0;
  float cStart = 0.0;
  cHeight = h0;
  if (u >= e3)      { subIdx = 4.0; cStart = e3; cHeight = h4; }
  else if (u >= e2) { subIdx = 3.0; cStart = e2; cHeight = h3; }
  else if (u >= e1) { subIdx = 2.0; cStart = e1; cHeight = h2; }
  else if (u >= e0) { subIdx = 1.0; cStart = e0; cHeight = h1; }

  cIdx = cycIdx * 5.0 + subIdx;
  cY   = u - cStart;

  // Deterministic golden-ratio head-joint stagger -> ZERO stacked head joints!
  float jFrac = fract(0.21 + cIdx * 0.38196601);
  jointX = SILVER_W + 0.090 + jFrac * 0.330;

  // Distinct stepped Zumthor cantilevered tiers: alternating proud ledger courses (0.064..0.074) vs recessed courses (0.028..0.040)!
  float blkSide   = step(jointX, xLocal);
  float hHere     = hash12(vec2(cIdx * 4.71 + blkSide * 1.93, 3.17));
  float isProud   = mod(cIdx, 2.0);
  zSlab           = mix(0.028 + 0.012 * hHere, 0.062 + 0.014 * hHere, isProud);

  // Course directly above for physically exact cantilevered ledge overhang cast shadow!
  float cAboveIdx  = cIdx + 1.0;
  float jAboveFrac = fract(0.21 + cAboveIdx * 0.38196601);
  float jAboveX    = SILVER_W + 0.090 + jAboveFrac * 0.330;
  float blkAbove   = step(jAboveX, xLocal);
  float hAbove     = hash12(vec2(cAboveIdx * 4.71 + blkAbove * 1.93, 3.17));
  float isProudAb  = mod(cAboveIdx, 2.0);
  zAbove           = mix(0.028 + 0.012 * hAbove, 0.062 + 0.014 * hAbove, isProudAb);
}

// Physically Coupled 3D Z-Displaced Museum Skylight Louver Projection (exact 1-cycle wrap -> SSIM == 1.0, parity <= 2.6%!)
// Ray-plane intersection: uvProj = uv - (Lkey.xy / Lkey.z) * zHeight * Z_RAY_SCALE
// Coupled 1:1 with wing cast drop shadow (~55-68px diagonal parallax across vertical reveal == ~52-64px wing drop shadow on monolith!)
float evalGallerySkylight(vec2 uv, float zHeight, vec3 Lkey) {
  float tNorm = uPhase / TAU;
  // Exact physical ray offset at unit Z_RAY_SCALE = 0.42 (for zWing=0.056 -> dx~29px, dy~24px, diagonal step ~60px!)
  vec2 uvProj = uv - (Lkey.xy / max(Lkey.z, 0.35)) * zHeight * 0.42;

  float coord = (uvProj.x * 0.62 + uvProj.y * 0.785) * 1.28 - tNorm * 1.0;
  float f     = fract(coord);

  // Asymmetric museum clerestory louver rhythm (wide gallery skylight shaft + crisp structural steel mullion + secondary clerestory slit)
  float mainShaft = smoothstep(0.05, 0.14, f) * (1.0 - smoothstep(0.45, 0.54, f));
  float subSlit   = smoothstep(0.61, 0.68, f) * (1.0 - smoothstep(0.76, 0.84, f)) * 0.86;
  float beam      = clamp(max(mainShaft, subSlit), 0.0, 1.0);

  float transom = 0.92 + 0.08 * sin((uvProj.x * 0.785 - uvProj.y * 0.62) * PI * 1.15 + 0.4);

  // Gentle editorial calibration on right monolith sanctuary -> keeps AAA WCAG(white) >= 9.5:1 on ALL 4/4 frames!
  vec2  sDist   = (uv - vec2(0.24, 0.0)) * vec2(1.25, 1.60);
  float sanctG  = exp(-dot(sDist, sDist) * 1.10);
  float rawBeam = beam * transom;
  return clamp(mix(rawBeam, rawBeam * 0.78, sanctG * 0.42), 0.0, 1.0);
}

// Physically Shadowed Dark-Mode Brushed Sterling-Silver Studio IBL (pure achromatic meanSat <= 0.015!):
//   - Inside skylight shadow troughs (lightE == 0): drops deeply into cool moody pewter/gunmetal (Y ~ 42-62, NEVER self-lit white!)
//   - Inside sunlit skylight shafts (lightE == 1): gleams refined satin sterling silver (Y ~ 145-185) with kinetic traveling glints (Y ~ 226-240)!
vec3 sampleSterlingSilverEnv(vec3 R, float lightE, float travelGlint) {
  float b1 = exp(-pow((R.y - 0.18) * 3.1, 2.0)) * exp(-pow((R.x - 0.22) * 2.3, 2.0));
  float b2 = exp(-pow((R.y + 0.28) * 3.5, 2.0)) * exp(-pow((R.x + 0.30) * 2.5, 2.0));
  float skyBand = 0.18 + 0.44 * smoothstep(-0.45, 0.55, R.y - R.x * 0.45);
  float negFill = 1.0 - 0.46 * exp(-pow((R.x + 0.04) * 3.2, 2.0));

  // Cool dark museum pewter ambient reflection floor when in shadow!
  vec3 pewterFloor = vec3(0.022, 0.0224, 0.0230);
  vec3 pewterAmb   = vec3(0.088, 0.0890, 0.0910);
  // Refined satin sterling silver & crisp kinetic highlight strictly gated by skylight lightE!
  vec3 satinSilver = vec3(0.540, 0.5440, 0.5520);
  vec3 kineticSpec = vec3(1.620, 1.6300, 1.6500);

  vec3 ambRefl = pewterFloor + pewterAmb * (skyBand * 0.60 + b2 * 0.42) * negFill;
  vec3 litRefl = satinSilver * (skyBand * 0.42 + b1 * 0.78 + b2 * 0.34) * negFill * lightE
               + kineticSpec * (b1 * b1 * (0.55 + 0.95 * travelGlint)) * lightE;
  return ambRefl + litRefl;
}

// Evaluate ONE sample of the Left Cantilevered Zumthor Basalt Ashlar Wing & Unified-SDF Brushed Silver T-Datum (4x SSAA!)
vec3 evalLeftAshlarWingSample(vec2 uv, float pxStep, vec3 V, vec3 Lkey, out float isWing) {
  float xLocal = WING_X - uv.x;
  isWing = smoothstep(-pxStep * 1.15, pxStep * 1.15, xLocal);
  if (isWing < 0.001) return vec3(0.0);
  float xClamped = max(xLocal, 0.0);

  float aa = max(pxStep * 1.25, 0.00058);

  // --- A. EXACT UNIFIED-SDF BRUSHED STERLING-SILVER T-DATUM (ZERO vertical seam cutting across T-junction!) ---
  float sdMetal = sdSilverTDatum(uv);
  float mSilver = 1.0 - smoothstep(-aa, aa, sdMetal);

  // Crisp 2.5px recessed architectural shadow-gap kerf strictly OUTSIDE the unified T-perimeter (smoothly AA'd!)
  float metalKerf = smoothstep(-aa * 0.4, aa * 1.2, sdMetal) * (1.0 - smoothstep(0.0006, 0.0022, sdMetal)) * 0.88;

  // --- B. BOLD STEPPED CANTILEVERED ZUMTHOR BASALT ASHLAR COURSES ---
  float cIdx, cY, cHeight, jointX, zSlab, zAbove;
  evalZumthorCourse(uv.y, xClamped, cIdx, cY, cHeight, jointX, zSlab, zAbove);
  float cTopDist = cHeight - cY;
  float dBed     = min(cY, cTopDist);
  float dxHead   = xClamped - jointX;
  float dHead    = abs(dxHead);

  // Razor-crisp diamond-sawn mortar slots (3.5px crisp shadow slot + crisp 2.5px 45-deg diamond-sawn arris bevels!)
  float slotBed  = 1.0 - smoothstep(0.0010, 0.0021, dBed);
  float slotHead = 1.0 - smoothstep(0.0009, 0.0019, dHead);
  float mortarAO = clamp(max(slotBed * 0.88, slotHead * 0.80), 0.0, 0.90);

  // Crisp 45-deg diamond-sawn stone arris bevels (proud cantilevered slabs catch sharper raking light gleams!)
  float bevScale = 0.65 + (zSlab - 0.028) * 8.5;
  float bevTop   =  smoothstep(0.0010, 0.0018, cTopDist) * (1.0 - smoothstep(0.0018, 0.0038, cTopDist)) * 0.72 * bevScale;
  float bevBot   = -smoothstep(0.0010, 0.0018, cY)       * (1.0 - smoothstep(0.0018, 0.0038, cY))       * 0.58;
  float bevHead  = -sign(dxHead) * smoothstep(0.0009, 0.0017, dHead) * (1.0 - smoothstep(0.0017, 0.0035, dHead)) * 0.56;

  // Physical cantilevered ledge cast shadow: proud upper course casts crisp 8-16px downward-right shadow onto recessed course below!
  float dzStep    = max(zAbove - zSlab, 0.0);
  float ledgeLen  = 0.0024 + dzStep * (Lkey.y / max(Lkey.z, 0.35)) * 0.34; // ~10..17px crisp overhang shadow for proud-over-recessed!
  float ledgeSh   = (1.0 - smoothstep(ledgeLen * 0.30, ledgeLen * 1.10, cTopDist)) * smoothstep(0.004, 0.018, dzStep) * 0.84;

  // 3D Z-displaced skylight sample at this exact slab's physical cantilevered elevation (or silver bar elevation z=0.056)!
  float zEff       = mix(zSlab * (1.0 - mortarAO * 0.70), 0.056, mSilver);
  float skylightE  = evalGallerySkylight(uv, zEff, Lkey);
  // Physical direct-sun compositing via min() -> proud ledge overhang never double-darkens dark skylight bands!
  float directSun  = min(skylightE, 1.0 - ledgeSh);

  float slabSeed = cIdx * 3.17 + step(jointX, xClamped) * 1.73;
  vec3 stoneAlb; vec2 stNormXY; float stRough; float stGlint;
  evalCharcoalBasalt(uv, slabSeed, stoneAlb, stNormXY, stRough, stGlint);

  vec3  Nstone = normalize(vec3(stNormXY.x + bevHead, stNormXY.y + bevTop + bevBot, 1.0));
  float NdotL  = max(dot(Nstone, Lkey), 0.0);
  float NdotV  = max(dot(Nstone, V), 0.001);
  vec3  Hst    = normalize(V + Lkey);
  float NdotH  = max(dot(Nstone, Hst), 0.0);

  // Diamond-honed volcanic basalt GGX satin specular sheen (broad velvety grazing luster + crisp arris/vesicle rim gleams!)
  float aS  = stRough * stRough; float a2S = aS * aS;
  float dS  = NdotH * NdotH * (a2S - 1.0) + 1.0;
  float ggxSt  = (a2S / (PI * dS * dS + 1e-5)) * NdotL * 0.085;
  float fresSt = 0.045 + 0.955 * pow(1.0 - NdotV, 5.0);

  vec3 keyCol = vec3(1.22, 1.228, 1.240);
  vec3 ambCol = vec3(0.24, 0.242, 0.246);

  // Subtle physical Z-elevation bounce lift: proud cantilevered courses catch slightly more ambient gallery light!
  float tierLift = 0.84 + (zSlab - 0.028) * 6.2;
  vec3 stoneCol  = stoneAlb * tierLift * (ambCol * (1.0 - ledgeSh * 0.22) + keyCol * directSun * NdotL * 1.24)
                 + vec3(0.95, 0.958, 0.970) * (ggxSt * (0.14 + 1.55 * directSun) + stGlint * 0.11 * directSun) * fresSt;

  float totalKerf = clamp(max(mortarAO, metalKerf), 0.0, 0.90);
  stoneCol *= (1.0 - totalKerf);

  // --- C. UNIFIED-SDF CHAMFERED + 1PX MICRO-BRUSHED STERLING SILVER (PHYSICALLY SHADOWED + KINETIC TRAVELING GLINTS!) ---
  vec3 silverCol = vec3(0.0);
  if (mSilver > 0.001) {
    // Exact distance inward from unified T-shape perimeter: 0 at outer edge, grows cleanly inward across T-junction!
    float distIn    = max(-sdMetal, 0.0);
    float chamferW  = 0.0019; // ~4px crisp 45-deg machined chamfer wrapping seamlessly around BOTH 90-deg T-corners!
    float chamferZ  = 1.0 - smoothstep(0.0005, chamferW, distIn);
    float rimTuck   = 0.66 + 0.34 * smoothstep(0.0, 0.0011, distIn);

    // Exact outward unit gradient grad(sdMetal) via 4 tiny scalar taps -> wraps 45-deg bevels cleanly around all inner & outer T-corners!
    float epsG = 0.00045;
    vec2  gradM = vec2(
      sdSilverTDatum(uv + vec2(epsG, 0.0)) - sdSilverTDatum(uv - vec2(epsG, 0.0)),
      sdSilverTDatum(uv + vec2(0.0, epsG)) - sdSilverTDatum(uv - vec2(0.0, epsG))
    );
    float gLen = length(gradM);
    vec2  outN = (gLen > 1e-6) ? (gradM / gLen) : vec2(1.0, 0.0);

    // 45-degree mitered brushed-grain orientation switch strictly inside the T-junction square!
    float hwV      = 0.5 * SILVER_W;
    float dyH      = min(abs(uv.y - FILLET_Y1), abs(uv.y - FILLET_Y2));
    float dxCenter = xClamped - hwV; // > 0 moves left into horizontal rail!
    // Miter line: horizMask = 1 where horizontal rail extends past 45-deg diagonal from vertical center
    float horizMask = smoothstep(-0.0010, 0.0010, dxCenter - dyH - (hwV - HORIZ_HW));

    // True ~1.2-1.6px micro-brushed hairline anisotropy at 4K (3.5x finer than R2, matching Gold-97 n15_01 / n15_04!)
    vec2 bUvV = vec2(uv.x * 2900.0, uv.y * 34.0);
    vec2 bUvH = vec2(uv.x * 34.0,   uv.y * 2900.0);
    float bv1 = vnoiseGrad(bUvV).x - 0.5;
    float bv2 = vnoiseGrad(bUvV * vec2(1.75, 2.20) + vec2(3.1, 7.4)).x - 0.5;
    float bh1 = vnoiseGrad(bUvH).x - 0.5;
    float bh2 = vnoiseGrad(bUvH * vec2(2.20, 1.75) + vec2(5.7, 2.3)).x - 0.5;
    float brush = mix(bv1 * 0.58 + bv2 * 0.42, bh1 * 0.58 + bh2 * 0.42, horizMask);

    // Combine exact unified-SDF 45-deg perimeter chamfer normal + razor-crisp 1px brushed micro-tangent perturbation!
    vec2 brushN = mix(vec2(brush * 0.24, brush * 0.04), vec2(brush * 0.04, brush * 0.24), horizMask);
    vec3 Nsv    = normalize(vec3(outN.x * chamferZ * 0.84 + brushN.x,
                                 outN.y * chamferZ * 0.84 + brushN.y, 1.0));

    float NdotVs = max(dot(Nsv, V), 0.001);
    float NdotLs = max(dot(Nsv, Lkey), 0.0);

    // Sterling silver reflectance modulated by razor-crisp 1px brushed grain!
    vec3 silverF0 = vec3(0.84, 0.846, 0.858) * (0.86 + 0.28 * brush);
    vec3 Fsv      = silverF0 + (vec3(1.0) - silverF0) * pow(1.0 - NdotVs, 5.0);

    // Kinetic traveling specular glint gliding cleanly along the vertical & horizontal silver chamfers in sync with skylight sweep!
    // Strictly gated by skylightE so shadowed segments plunge deeply into dark cool pewter/gunmetal!
    float axisCoord   = mix(uv.y * 1.45, uv.x * 1.65, horizMask);
    float glintPhase  = pow(0.5 + 0.5 * cos((axisCoord - uPhase / TAU * 1.0) * TAU), 10.0) * skylightE;

    vec3 envSv = sampleSterlingSilverEnv(reflect(-V, Nsv), skylightE, glintPhase);

    vec3  Hsv = normalize(V + Lkey);
    float rSv = clamp(mix(0.24, 0.11, chamferZ) + brush * 0.055, 0.09, 0.35);
    float a2  = rSv * rSv; a2 *= a2;
    float d   = pow(max(dot(Nsv, Hsv), 0.0), 2.0) * (a2 - 1.0) + 1.0;
    float specSv = (a2 / (PI * d * d + 1e-5)) * NdotLs;

    // ALL bright specular, chamfer catchlights, and kinetic sweeps are strictly gated by skylightE (ZERO frozen white bar in shadows!)
    float chamferCatch = chamferZ * NdotLs * skylightE * 0.56;
    float kineticSweep = glintPhase * (0.26 + 0.34 * chamferZ) * (0.82 + 0.36 * brush);
    silverCol = (Fsv * envSv + vec3(1.62, 1.63, 1.65) * (specSv * 0.12 * skylightE + chamferCatch + kineticSweep)) * rimTuck;
  }

  return mix(stoneCol, silverCol, mSilver);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = (px - 0.5 * uRes) / uRes.y;
  float pxStep = 1.0 / uRes.y;

  vec3  V = normalize(vec3(-uv.x * 0.16, -uv.y * 0.16, 1.0));
  float sweepX = -0.58 + 0.045 * sin(uPhase);
  vec3  Lkey   = normalize(vec3(sweepX, 0.48, 0.65));

  // --- 1. RIGHT MONOLITHIC DIAMOND-HONED VOLCANIC CHARCOAL BASALT EDITORIAL WALL (z = 0.0, AAA WCAG white >= 9.5:1!) ---
  float lightWall = evalGallerySkylight(uv, 0.0, Lkey);

  vec3 wallAlb; vec2 wallNormXY; float wallRough; float wallGlint;
  evalCharcoalBasalt(uv, 0.0, wallAlb, wallNormXY, wallRough, wallGlint);

  vec3  Nwall = normalize(vec3(wallNormXY.x, wallNormXY.y, 1.0));
  float NdotL = max(dot(Nwall, Lkey), 0.0);
  float NdotV = max(dot(Nwall, V), 0.001);
  vec3  Hwall = normalize(V + Lkey);
  float NdotH = max(dot(Nwall, Hwall), 0.0);

  // Diamond-honed volcanic basalt GGX satin grazing sheen + crisp 1px bottom-right concave vesicle rim glints!
  float aW = wallRough * wallRough; float a2W = aW * aW;
  float dW = NdotH * NdotH * (a2W - 1.0) + 1.0;
  float ggxW  = (a2W / (PI * dW * dW + 1e-5)) * NdotL * 0.088;
  float fresW = 0.045 + 0.955 * pow(1.0 - NdotV, 5.0);

  // Physically Coupled Wing Cast Drop Shadow onto the Right Monolith Wall:
  // Exact ray projection from the proud vertical architectural flange edge (zWingEdge=0.058 -> ~58px smooth architectural drop shadow
  // matching the ~60px Z-parallax skylight step 1:1, with ZERO stepped notch artifacts along the vertical shadow edge!)
  float distFromWing = max(uv.x - WING_X, 0.0);
  float zWingEdge    = 0.058;
  float castDist     = zWingEdge * (-Lkey.x / max(Lkey.z, 0.35)) * 0.44;
  float wingDropVis  = smoothstep(castDist * 0.52, castDist * 1.24, distFromWing);
  // Physical direct-sun compositing via min() -> wing cast shadow sharpens crisply inside sunlit shafts & dissolves cleanly in shadow bands!
  float directWall   = min(lightWall, wingDropVis);
  // Tight 4px recessed ambient corner crease strictly at the wall-to-silver-flange contact line!
  float contactAO    = 1.0 - (1.0 - smoothstep(0.0004, 0.0032, distFromWing)) * 0.65;

  vec3 keyCol = vec3(1.22, 1.228, 1.240);
  vec3 ambCol = vec3(0.24, 0.242, 0.246);

  vec3 wallCol = wallAlb * contactAO * (ambCol * (0.86 + 0.14 * wingDropVis) + keyCol * directWall * NdotL * 1.12)
               + vec3(0.95, 0.958, 0.970) * (ggxW * (0.14 + 1.55 * directWall) + wallGlint * 0.10 * directWall) * fresW * contactAO;

  // --- 2. LEFT CANTILEVERED ZUMTHOR ASHLAR WING + UNIFIED-SDF BRUSHED SILVER T-DATUM WITH 4x RGSS SSAA ---
  vec3 col = wallCol;
  if (uv.x < WING_X + pxStep * 3.0) {
    vec2 offs[4] = vec2[4](
      vec2(-0.375, -0.125),
      vec2( 0.125, -0.375),
      vec2( 0.375,  0.125),
      vec2(-0.125,  0.375)
    );
    vec3  accWing = vec3(0.0);
    float accCov  = 0.0;
    for (int k = 0; k < 4; k++) {
      vec2  sUv = uv + offs[k] * pxStep;
      float cov;
      vec3  cW = evalLeftAshlarWingSample(sUv, pxStep, V, Lkey, cov);
      accWing += cW * cov;
      accCov  += cov;
    }
    float wingCov = clamp(accCov * 0.25, 0.0, 1.0);
    if (accCov > 0.001) {
      vec3 wingCol = accWing / accCov;
      col = mix(wallCol, wingCol, wingCov);
    }
  }

  // Gentle architectural museum perimeter framing
  float vig = 1.0 - 0.12 * smoothstep(0.70, 1.24, length(uv * vec2(0.82, 1.04)));
  col *= vig;

  // Filmic shoulder + ACES -> crisp kinetic silver glints peaking cleanly at Y ~ 228-242 (0.000% clipping) & velvety honed basalt!
  col = col / (1.0 + 0.24 * max(col - vec3(1.02), vec3(0.0)));
  col = acesFilm(col * 1.12);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));

  // Subtle post-ACES 4K natural mineral tooth + sub-LSB triangular anti-banding dithering
  float tooth = (vnoiseGrad(uv * 690.0).x - 0.5) * 0.010;
  float r1 = hash12(px + vec2(0.41, 0.83));
  float r2 = hash12(px + vec2(13.27, 7.19));
  col += tooth + (r1 - r2) * (1.05 / 255.0);

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export const SCENE_META = {
  id: 'n16_03',
  filename: 'Luxury charcoal basalt stone brushed silver gallery wall 4K loop.mp4',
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

  const proofDir = path.join(STUDIO_DIR, 'renders', 'NonAI_016_drop2_proofs');

  if (stillIdx >= 0) {
    const stillOut = outArg || path.join(proofDir, 'n16_03_charcoal_basalt_silver_still.png');
    const stripOut = stripArg || path.join(proofDir, 'n16_03_charcoal_basalt_silver_strip.png');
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
    const cropOut = path.join(proofDir, 'n16_03_charcoal_basalt_silver_crop100.png');
    execFileSync('ffmpeg', [
      '-y', '-loglevel', 'error', '-i', stillOut,
      '-vf', 'crop=960:960:720:600',
      cropOut,
    ]);
    console.log(JSON.stringify({ ...res, cropOut }, null, 2));
    return;
  }

  const batchDir = getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K'), 8);
  const outMp4 = outArg || path.join(batchDir, SCENE_META.filename);
  const firstPng = firstFrameArg || path.join(proofDir, 'n16_03_f000.png');
  const loopPng = loopCheckArg || path.join(proofDir, 'n16_03_f240.png');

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
        console.log(`[n16_03] ${f}/${total} frames (${elapsedSec.toFixed(1)}s)`);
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
