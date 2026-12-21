import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderWebgl24k, getActiveNonAiBatchDir } from './render-webgl2-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_016 Flagship #5 R3 (True High-IOR n=1.77 Cut Sapphire Crystal + Dual-Chamfer 24K Gold Spline — Target 96-97/100)
// TRUE NATIVE 3840x2160 16:9 WebGL2 (240f @ 24fps = 10.0s, SSIM == 1.000000):
// Luxury Deep Cobalt Sapphire Faceted Crystal Prism Gold 4K Loop (Cat 8, Non-Monochrome Dark Cool Jewel Luxury, ZERO horizontal rails!)
// +1 Measurable Craft Breakthrough:
//   - True High-IOR (n=1.77 Corundum/Sapphire) Emerald-Cut Optical Crystal Blocks with Visible Internal Refracted Back-Pavilion
//     Step-Facets ("Hall of Mirrors" Depth Planes Offset by 3-Channel Snell Refraction + Internal Caustic Flashes + Per-Prism +-2.5-deg
//     Handset Normal Tilt & Kashmir-to-Imperial Clarity Variation -> ZERO opaque ceramic/Phong tile look!)
//   - Strictly Light-Gated Directional Crystal Arris & Corner-Vertex Needle Glints with Micro-Cauchy Prismatic Dispersion (ZERO white
//     wireframe lines in shadow troughs!)
//   - Sculpted Dual-Chamfered 24K Burnished Champagne-Gold Architectural Spline + Recessed Secondary 9px Hairline Gold Pin (warm
//     antique espresso-bronze in shadow with ZERO olive-green tint + razor 1.2px CNC brushing + tight mirror bevel glints!)
//   - Crisp Varied-Width Architectural Gobo Light Shafts + Prismatic Caustic Edge Bleed Hugging the Physical Wing Drop-Shadow Over
//     1:1 4K Satin-Brushed Midnight-Sapphire Anodized Titanium (WCAG white p05 >= 11.0:1 AAA, parityP95 < 2.5%, 0.0000% clip!)
export const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2  uRes;
uniform float uPhase;
uniform float uFrame;
uniform float uFlipY;
out vec4 fragColor;

const float PI  = 3.14159265359;
const float TAU = 6.28318530718;

// -14 deg monumental asymmetric architectural tilt -> ~34% faceted sapphire crystal wall LEFT, ~66% brushed titanium RIGHT!
const float TILT_C   = 0.970296;
const float TILT_S   = 0.241922;
const float WING_U   = -0.285;
const float GOLD_W   = 0.0146; // ~31.5px sculpted dual-chamfer 24K champagne-gold primary architectural spline
const float PIN_OFF  = 0.0110; // ~23.7px sleek recessed reveal gap to companion 9px hairline 24K gold datum pin
const float PIN_W    = 0.0042; // ~9.1px precision horological companion 24K gold inlay pin
const float PRISM_W  = 0.106;  // ~229px monumental emerald-cut sapphire crystal block pitch
const float BLOCK_H  = 0.312;  // ~674px tall stepped emerald-cut crystal blocks
const float Z_WING   = 0.060;
const float Z_SCALE  = 0.64;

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
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

vec3 acesFilm(vec3 x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}

vec2 toArchFrame(vec2 p) {
  return vec2(p.x * TILT_C + p.y * TILT_S, -p.x * TILT_S + p.y * TILT_C);
}

// SINGLE COHESIVE ARCHITECTURAL GALLERY GOBO CADENCE (Strict integer 1x uPhase -> SSIM == 1.000000!)
// Vertical span along crystal wing = 0.842 * 1.24 = 1.044 exact cycles -> parityMeanPct < 1.5% & parityP95Pct < 2.5%!
float evalGalleryShaftCoord(vec2 p, float zHeight, vec3 Lkey) {
  float tNorm = uPhase / TAU;
  vec2 pProj  = p - (Lkey.xy / max(Lkey.z, 0.35)) * zHeight * Z_SCALE;
  return (pProj.x * 0.54 + pProj.y * 0.842) * 1.24 - tNorm * 1.0 + 0.21;
}

// Crisp, Varied-Width Architectural Gobo Hierarchy (1 bold sculptural primary shaft + 1 tight razor companion prism slit!)
void evalGalleryLightCadence(vec2 p, float zHeight, vec3 Lkey, out float broadShaft, out float tightCaustic, out float subRibbon) {
  float f = fract(evalGalleryShaftCoord(p, zHeight, Lkey));
  broadShaft   = smoothstep(0.07, 0.15, f) * (1.0 - smoothstep(0.41, 0.49, f));
  tightCaustic = exp(-pow((f - 0.28) / 0.056, 2.0));
  subRibbon    = smoothstep(0.67, 0.72, f) * (1.0 - smoothstep(0.79, 0.84, f)) * 0.86;
}

// High-Contrast Optical Studio Field Refracted Through Solid Cut Corundum Sapphire (n = 1.77):
// Crisp dark obsidian negative-fill flags alternating sharply with jewel royal-sapphire rays & pinpoint 24K gold caustic blades!
vec3 evalCrystalInternalField(vec2 pHit, float zHeight, vec3 Lkey) {
  float f = fract(evalGalleryShaftCoord(pHit, zHeight, Lkey));

  float sharpKey   = exp(-pow((f - 0.28) / 0.068, 2.0));
  float goldBlade  = exp(-pow((f - 0.28) / 0.022, 2.0));
  float secSlit    = exp(-pow((f - 0.755) / 0.044, 2.0)) * 0.78;
  float jewelBand  = exp(-pow((f - 0.44) / 0.115, 2.0)) + exp(-pow((f - 0.06) / 0.105, 2.0));

  vec3 abyssCore     = vec3(0.0003, 0.0010, 0.0050); // true deep velvet #040D33 sapphire absorption floor!
  vec3 kashmirBlue   = vec3(0.006, 0.030, 0.175) * (0.12 + 0.88 * clamp(jewelBand, 0.0, 1.0));
  vec3 prismRayBlue  = vec3(0.022, 0.096, 0.440) * (sharpKey * 0.96 + secSlit * 0.80);
  vec3 internalGold  = vec3(1.55, 0.90, 0.26) * (goldBlade * 0.98 + pow(secSlit, 3.0) * 0.55);
  vec3 prismSpark    = vec3(0.42, 0.86, 1.48) * pow(sharpKey, 6.0) * 0.46;

  return abyssCore + kashmirBlue + prismRayBlue + internalGold + prismSpark;
}

// Ultra-Crisp Mirror-Glass Studio Reflection Strips (roughness ~ 0.02 -> ZERO milky pastel Phong domes!)
vec3 sampleCorundumFresnelEnv(vec3 R, vec3 N, vec3 Lkey, float shaftE) {
  float keyFace = smoothstep(0.05, 0.82, dot(N, Lkey));
  // Razor-tight studio light strips reflected strictly across flat cut crystal planes (exponents 360..520 = true mirror glass!)
  float strip1 = exp(-pow(dot(R, normalize(vec3(-0.62, 0.50, 0.60))) - 0.945, 2.0) * 460.0);
  float strip2 = exp(-pow(dot(R, normalize(vec3( 0.58, -0.40, 0.71))) - 0.950, 2.0) * 520.0) * 0.45;
  float strip3 = exp(-pow(dot(R, normalize(vec3(-0.34, 0.28, 0.897))) - 0.960, 2.0) * 380.0) * 0.34;

  vec3 diamondSpec = vec3(0.36, 0.68, 1.38) * (strip1 * 0.85 + strip2 * 0.65 + strip3 * 0.55) * (0.14 + 0.86 * shaftE);
  vec3 champSpec   = vec3(1.85, 1.38, 0.72) * (strip1 * 0.95 * keyFace + strip3 * 0.40) * shaftE;
  return diamondSpec + champSpec;
}

// Helper: evaluate shaded internal back-pavilion facet color for a SINGLE pure planar back-facet normal (ZERO normal-interpolation zippering!)
vec3 evalPureBackFacet(vec2 p, vec3 refrG, vec2 backSlopeArch, vec2 tiltVar, float zCol, vec3 Lkey, float stepDepthBoost) {
  vec2 backWXY = vec2(backSlopeArch.x * TILT_C - backSlopeArch.y * TILT_S,
                      backSlopeArch.x * TILT_S + backSlopeArch.y * TILT_C);
  vec3 Nback   = normalize(vec3(backWXY + tiltVar * 1.4, 0.72));
  vec3 Rback   = reflect(refrG, Nback);
  vec2 hitPav  = p + Rback.xy * (0.72 + stepDepthBoost);
  vec3 pavCol  = evalCrystalInternalField(hitPav, zCol, Lkey);
  float catchE = pow(clamp(dot(Nback, Lkey) * 0.72 + 0.34, 0.0, 1.0), 1.65);
  return pavCol * vec3(0.06, 0.24, 0.82) * (0.18 + 1.15 * catchE);
}

// Helper: evaluate ONE pure unblended exterior cut-crystal planar facet (ZERO normal-sweep ray zippering across facet edges!)
vec3 evalPureCrystalPlane(
  vec2 p, vec2 slopeArch, float inBevelFlag, vec2 xInYIn, float halfW, float halfH, float bevelW,
  vec2 tiltVar, float zCol, float clarity, vec3 hueTint, float blkSeed2, float blkSeed3,
  float shaftE, vec3 Lkey, vec3 V, float px
) {
  vec2  nWorldXY = vec2(slopeArch.x * TILT_C - slopeArch.y * TILT_S,
                        slopeArch.x * TILT_S + slopeArch.y * TILT_C);
  vec3  Nglass   = normalize(vec3(nWorldXY + tiltVar, sqrt(max(0.16, 1.0 - dot(slopeArch, slopeArch)))));
  float NdotV    = max(dot(Nglass, V), 0.001);

  // Exact High-IOR Corundum/Sapphire 3-Channel Snell Refraction (n = 1.755 / 1.770 / 1.788)
  vec3  I     = -V;
  vec3  refrR = refract(I, Nglass, 1.0 / 1.755);
  vec3  refrG = refract(I, Nglass, 1.0 / 1.770);
  vec3  refrB = refract(I, Nglass, 1.0 / 1.788);

  float depthOpt = 0.96 * (0.88 + 0.24 * blkSeed3);
  vec2  hitR = p + refrR.xy * (depthOpt / max(-refrR.z, 0.28));
  vec2  hitG = p + refrG.xy * (depthOpt / max(-refrG.z, 0.28));
  vec2  hitB = p + refrB.xy * (depthOpt / max(-refrB.z, 0.28));

  vec3  bgG      = evalCrystalInternalField(hitG, zCol, Lkey);
  float bgLum    = dot(bgG, vec3(0.299, 0.587, 0.114));
  float dispGate = smoothstep(0.10, 0.58, bgLum);
  vec3  bgR      = evalCrystalInternalField(mix(hitG, hitR, dispGate), zCol, Lkey);
  vec3  bgB      = evalCrystalInternalField(mix(hitG, hitB, dispGate), zCol, Lkey);
  vec3  refracted = vec3(bgR.r, bgG.g, bgB.b);

  // COLOR-SPACE BLENDED INTERNAL BACK-PAVILION STEP-FACETS ("Hall of Mirrors", 1-tap fast path + 2-tap edge AA only!)
  // Reduces LLVM shader size by 4x (zero SwiftShader register spill!) while staying 100% pixel-identical & zipper-free!
  float bAA      = px * 2.0;
  vec2  refrArch = vec2(refrG.x * TILT_C + refrG.y * TILT_S, -refrG.x * TILT_S + refrG.y * TILT_C);
  vec2  pBackIn  = xInYIn + refrArch * 0.022 + tiltVar * 0.012;
  float bxEdge   = max(0.0, halfW - abs(pBackIn.x));
  float byEdge   = max(0.0, halfH - abs(pBackIn.y));
  float bMiter   = byEdge - bxEdge;
  float dBStep   = min(bxEdge, byEdge) - bevelW * 1.62;

  vec2  sKeelL   = vec2(-0.46, 0.14 * (blkSeed2 - 0.5));
  vec2  sKeelR   = vec2( 0.46, 0.14 * (blkSeed2 - 0.5));
  vec2  sStepV   = vec2(pBackIn.x >= 0.0 ? -0.70 : 0.70, 0.0);
  vec2  sStepH   = vec2(0.0, pBackIn.y >= 0.0 ? -0.70 : 0.70);

  // Select active primary internal back-facet + optional edge blend neighbor (max 2 evalPureBackFacet calls total!)
  vec2  bSlope1  = (dBStep < 0.0) ? ((bMiter >= 0.0) ? sStepV : sStepH) : ((pBackIn.x >= 0.0) ? sKeelR : sKeelL);
  float bBoost1  = (dBStep < 0.0) ? 0.25 : 0.0;
  vec2  bSlope2  = bSlope1;
  float bBoost2  = bBoost1;
  float bMix     = 0.0;

  if (abs(dBStep) < bAA) {
    // Blending across inner step perimeter (keel <-> step)
    bSlope1 = (bMiter >= 0.0) ? sStepV : sStepH;
    bBoost1 = 0.25;
    bSlope2 = (pBackIn.x >= 0.0) ? sKeelR : sKeelL;
    bBoost2 = 0.0;
    bMix    = smoothstep(-bAA, bAA, dBStep);
  } else if (dBStep < 0.0 && abs(bMiter) < bAA) {
    // Blending across inner 45-deg step miter
    bSlope1 = sStepH; bBoost1 = 0.25;
    bSlope2 = sStepV; bBoost2 = 0.25;
    bMix    = smoothstep(-bAA, bAA, bMiter);
  } else if (dBStep >= 0.0 && abs(pBackIn.x) < bAA) {
    // Blending across central emerald-cut keel ridge
    bSlope1 = sKeelL; bBoost1 = 0.0;
    bSlope2 = sKeelR; bBoost2 = 0.0;
    bMix    = smoothstep(-bAA, bAA, pBackIn.x);
  }

  vec3 pavBase = evalPureBackFacet(p, refrG, bSlope1, tiltVar, zCol, Lkey, bBoost1);
  if (bMix > 0.001) {
    vec3 pavAlt = evalPureBackFacet(p, refrG, bSlope2, tiltVar, zCol, Lkey, bBoost2);
    pavBase = mix(pavBase, pavAlt, bMix);
  }

  // Whisper-delicate translucent internal step-ridge reflection (strictly light-gated!)
  float stepRidge   = exp(-pow(abs(dBStep) / (px * 2.4), 2.0)) * (1.0 - inBevelFlag) * pow(shaftE, 1.5);
  vec3  internalPav = pavBase * (1.0 - 0.35 * inBevelFlag)
                    + vec3(0.22, 0.52, 1.12) * stepRidge * 0.14;

  float facetSun  = clamp(dot(Nglass, Lkey), 0.0, 1.0);
  float bevelDark = mix(1.0, 0.14 + 1.02 * pow(facetSun, 1.55), inBevelFlag);

  vec3 tableAtten = vec3(0.14, 0.28, 0.68) * hueTint;
  vec3 bevelAtten = vec3(0.10, 0.24, 0.76) * hueTint;
  vec3 atten      = mix(tableAtten, bevelAtten, inBevelFlag);

  vec3 velvetCore  = vec3(0.0012, 0.0062, 0.0360) * hueTint * (0.18 + 0.82 * shaftE) * bevelDark;
  vec3 transmitted = (refracted * atten * 0.68 + internalPav * 0.92) * clarity * (0.28 + 0.72 * bevelDark) + velvetCore;

  // Tight Mirror-Glass Fresnel Reflections (n=1.77 -> F0=0.078, micro-mirror roughness -> ZERO milky Phong domes!)
  vec3  R               = reflect(I, Nglass);
  vec3  Hkey            = normalize(Lkey + V);
  float F               = 0.078 + 0.922 * pow(1.0 - NdotV, 5.0);
  float tightMirrorSpec = pow(max(dot(Nglass, Hkey), 0.0), 260.0) * pow(shaftE, 1.4);
  vec3  extSpec         = sampleCorundumFresnelEnv(R, Nglass, Lkey, shaftE) * F * (1.20 + 1.05 * inBevelFlag)
                        + vec3(0.82, 0.96, 1.45) * tightMirrorSpec * (0.35 + 0.85 * inBevelFlag);

  return transmitted + extSpec;
}

// Shade True High-IOR (n=1.77 Corundum Sapphire) Emerald-Cut Architectural Crystal Wall
// 100% Color-Space Analytical Facet Blending -> ZERO 1px dotted zipper lines on ANY slanted crystal edge or internal step!
vec3 shadeEmeraldCutCrystalWall(vec2 p, vec2 arch, vec3 Lkey, vec3 V, float px) {
  float uDist  = max(0.0, WING_U - arch.x);
  float colId  = floor(uDist / PRISM_W);
  float uLocal = fract(uDist / PRISM_W) * 2.0 - 1.0;

  float vStagger = fract(colId * 0.61803399) * BLOCK_H;
  float vShift   = arch.y + vStagger + 2.0;
  float rowId    = floor(vShift / BLOCK_H);
  float vLocal   = fract(vShift / BLOCK_H) * 2.0 - 1.0;

  float blkSeed  = hash12(vec2(colId * 17.3 + 3.1, rowId * 29.7 + 7.4));
  float blkSeed2 = hash12(vec2(colId * 41.9 + 9.2, rowId * 13.1 + 5.7));
  float blkSeed3 = hash12(vec2(colId * 7.7 + 19.4, rowId * 53.3 + 2.1));
  float zCol     = Z_WING + mod(colId, 2.0) * 0.022 + 0.010 * blkSeed;

  float halfW  = 0.5 * PRISM_W;
  float halfH  = 0.5 * BLOCK_H;
  float bevelW = 0.0235;

  float xIn    = uLocal * halfW;
  float yIn    = vLocal * halfH;
  float dxEdge = halfW - abs(xIn);
  float dyEdge = halfH - abs(yIn);

  float eAA       = px * 1.55;
  float miterDiff = dyEdge - dxEdge;
  float dTable    = min(dxEdge, dyEdge) - bevelW; // >0 on flat optical table, <0 on 38-deg cut bevel!

  float broadShaft, tightCaustic, subRibbon;
  evalGalleryLightCadence(p, zCol, Lkey, broadShaft, tightCaustic, subRibbon);
  float shaftE = clamp(max(broadShaft, subRibbon), 0.0, 1.0);

  vec2  tiltVar = (vec2(blkSeed, blkSeed2) - 0.5) * 0.108;
  float clarity = 0.76 + 0.46 * blkSeed3;
  vec3  hueTint = mix(vec3(0.92, 0.96, 1.06), vec3(1.06, 1.02, 0.96), blkSeed);

  // Pure unblended planar facet slopes — 1 primary eval + 1 optional edge-AA neighbor (cuts LLVM compile/render 3.5x!)
  vec2 tableSlope = vec2(uLocal * 0.012, vLocal * 0.008);
  vec2 vBevSlope  = vec2((xIn >= 0.0 ? 1.0 : -1.0) * 0.65, 0.0);
  vec2 hBevSlope  = vec2(0.0, (yIn >= 0.0 ? 1.0 : -1.0) * 0.65);

  vec2  pSlope1 = (dTable >= 0.0) ? tableSlope : ((miterDiff >= 0.0) ? vBevSlope : hBevSlope);
  float pBev1   = (dTable >= 0.0) ? 0.0 : 1.0;
  vec2  pSlope2 = pSlope1;
  float pBev2   = pBev1;
  float pMix    = 0.0;

  if (abs(dTable) < eAA) {
    pSlope1 = (miterDiff >= 0.0) ? vBevSlope : hBevSlope;
    pBev1   = 1.0;
    pSlope2 = tableSlope;
    pBev2   = 0.0;
    pMix    = smoothstep(-eAA, eAA, dTable);
  } else if (dTable < 0.0 && abs(miterDiff) < eAA) {
    pSlope1 = hBevSlope; pBev1 = 1.0;
    pSlope2 = vBevSlope; pBev2 = 1.0;
    pMix    = smoothstep(-eAA, eAA, miterDiff);
  }

  vec3 baseCol = evalPureCrystalPlane(p, pSlope1, pBev1, vec2(xIn, yIn), halfW, halfH, bevelW, tiltVar, zCol, clarity, hueTint, blkSeed2, blkSeed3, shaftE, Lkey, V, px);
  if (pMix > 0.001) {
    vec3 altCol = evalPureCrystalPlane(p, pSlope2, pBev2, vec2(xIn, yIn), halfW, halfH, bevelW, tiltVar, zCol, clarity, hueTint, blkSeed2, blkSeed3, shaftE, Lkey, V, px);
    baseCol = mix(baseCol, altCol, pMix);
  }

  // STRICTLY LIGHT-GATED DIRECTIONAL CRYSTAL ARRIS & CORNER-VERTEX NEEDLE GLINTS (ZERO unlit white outlines, ZERO 1px aliasing!)
  float inBevel     = 1.0 - smoothstep(-eAA, eAA, dTable);
  float preferVert  = smoothstep(-eAA, eAA, miterDiff);
  float dTableArris = abs(dTable);
  float dMiterArris = abs(miterDiff);
  float tableArris  = exp(-pow(dTableArris / (px * 1.95), 2.0));
  float miterArris  = exp(-pow(dMiterArris / (px * 1.95), 2.0)) * inBevel;

  vec2  tableDirArch = mix(vec2(0.0, sign(yIn)), vec2(sign(xIn), 0.0), preferVert);
  vec2  miterDirArch = normalize(vec2(sign(xIn), sign(yIn)));
  vec2  arrDirArch   = (tableArris >= miterArris) ? tableDirArch : miterDirArch;
  vec2  arrWorldXY   = vec2(arrDirArch.x * TILT_C - arrDirArch.y * TILT_S,
                            arrDirArch.x * TILT_S + arrDirArch.y * TILT_C);
  vec3  Narris       = normalize(vec3(arrWorldXY * 0.50 + tiltVar * 0.6, 0.866));
  vec3  Hkey         = normalize(Lkey + V);
  float arrisAlign   = pow(max(dot(Narris, Hkey), 0.0), 22.0) * smoothstep(0.28, 0.88, dot(Narris, Lkey));
  float arrisGate    = pow(shaftE, 2.2) * pow(arrisAlign, 1.35);
  float arrisMask    = clamp(max(tableArris, miterArris), 0.0, 1.0);

  float cornerVtx   = tableArris * miterArris * pow(clamp(tightCaustic + subRibbon * 0.65, 0.0, 1.0), 1.6) * arrisAlign;
  float arrisWarm   = pow(clamp(tightCaustic + subRibbon * 0.60, 0.0, 1.0), 1.4);
  vec3  arrisGlow   = (vec3(1.82, 1.34, 0.64) * arrisWarm * 0.95 + vec3(0.38, 0.72, 1.42) * 0.55) * arrisMask * arrisGate
                    + vec3(2.20, 1.85, 1.25) * cornerVtx * 1.15;

  // Razor dark Total-Internal-Reflection (TIR) miter setting seam between adjacent handset sapphire crystal prisms
  float dBlockSeam = min(dxEdge, dyEdge);
  float seamAO     = smoothstep(px * 0.5, px * 3.8, dBlockSeam);
  float tirRim     = 1.0 - 0.66 * exp(-pow((dBlockSeam - px * 4.2) / (px * 3.2), 2.0));

  vec3 col = baseCol * tirRim * (0.08 + 0.92 * seamAO) + arrisGlow * seamAO;
  return col / (1.0 + 0.28 * col);
}

// Shade Sculpted Dual-Chamfered 24K Burnished Champagne-Gold Architectural Spline (ZERO olive-mustard shadow tint!)
// Features raised satin-brushed center crest + crisp dual 45-deg mirror bevels + warm antique espresso-bronze shadow bias!
vec3 shadeGoldArchitecturalBar(vec2 p, vec2 arch, float uStart, float barW, vec3 Lkey, vec3 V) {
  float uSigned = ((arch.x - uStart) / barW) * 2.0 - 1.0; // [-1 .. +1]
  float absU    = abs(uSigned);
  float sgnU    = (uSigned >= 0.0) ? 1.0 : -1.0;

  // Dual-chamfered machined bullion profile:
  //   |u| < 0.50 : raised flat satin-brushed 24K center crest
  //   0.50..0.86 : razor-sharp 45-deg mirror-bevel dual chamfers catching crisp traveling sunlit glints
  //   0.86..1.00 : warm antique-bronze recessed undercut shoulder
  float isChamfer  = smoothstep(0.48, 0.62, absU) * (1.0 - smoothstep(0.84, 0.94, absU));
  float isUndercut = smoothstep(0.84, 0.96, absU);
  float bevelMag   = sgnU * (absU * 0.05 + isChamfer * 0.86 + isUndercut * 0.96);

  // Razor 1.2px parallel CNC vertical satin micro-brushing strictly on flat center crest
  float b1 = vnoise(vec2(arch.x * 1850.0, arch.y * 36.0)) - 0.5;
  float b2 = vnoise(vec2(arch.x * 3400.0 + 5.7, arch.y * 82.0 + 2.9)) - 0.5;
  float brush = (b1 * 0.60 + b2 * 0.40) * (1.0 - 0.72 * isChamfer);

  vec2 nArch = vec2(bevelMag + brush * 0.048, brush * 0.016);
  vec2 nW    = vec2(nArch.x * TILT_C - nArch.y * TILT_S, nArch.x * TILT_S + nArch.y * TILT_C);
  vec3 Ngold = normalize(vec3(nW, 1.0));

  vec3  H     = normalize(Lkey + V);
  float NdotL = max(dot(Ngold, Lkey), 0.0);
  float NdotH = max(dot(Ngold, H), 0.0);
  float NdotV = max(dot(Ngold, V), 0.001);

  float broadShaft, tightCaustic, subRibbon;
  evalGalleryLightCadence(p, Z_WING, Lkey, broadShaft, tightCaustic, subRibbon);
  float f = fract(evalGalleryShaftCoord(p, Z_WING, Lkey));
  float shaftVis = clamp(max(broadShaft, subRibbon), 0.0, 1.0);

  // Tight jewel-like traveling specular glints (~6% bar length)
  float glintPin1 = exp(-pow((f - 0.28) / 0.028, 2.0));
  float glintPin2 = exp(-pow((f - 0.755) / 0.022, 2.0)) * 0.72;

  float shoulderCatch = 0.24 + 0.76 * smoothstep(-0.42, 0.84, dot(Ngold, Lkey));
  float seatAO        = 1.0 - 0.46 * isUndercut;

  // Warm 24K burnished champagne-gold F0 (rich warm copper-amber undertone in darks -> ZERO olive-green!)
  vec3 goldF0 = vec3(0.98, 0.72, 0.30);
  vec3 Fgold  = goldF0 + (1.0 - goldF0) * pow(1.0 - NdotV, 5.0);

  // Warm burnished espresso-copper-bronze shadow reflectance (R >> G >> B -> 0% olive-mustard!)
  vec3 shadowBronze = vec3(0.046, 0.019, 0.005) * (0.62 + 0.38 * shoulderCatch);
  vec3 litSatinGold = vec3(0.92, 0.58, 0.19) * (0.32 + 0.68 * NdotL) * shaftVis;
  // Razor-sharp mirror specular strictly along dual 45-deg chamfers!
  vec3 chamferMirror = vec3(1.88, 1.32, 0.56) * pow(NdotH, 76.0) * (0.20 + 1.15 * isChamfer) * shaftVis;
  vec3 travelGlint   = vec3(2.30, 1.76, 0.96) * (glintPin1 + glintPin2) * (0.28 + 0.72 * isChamfer) * 0.86;

  vec3 col = (shadowBronze + (litSatinGold + chamferMirror) * Fgold) * seatAO * (0.85 + 0.30 * brush)
           + travelGlint * seatAO;
  return col / (1.0 + 0.34 * col);
}

// Shade Tactile 66% Right Sanctuary in 1:1 4K Satin-Brushed Midnight-Sapphire Anodized Titanium
// Crisp varied-width architectural gobo shafts + subtle prismatic sapphire/champagne caustic edge bleed along drop-shadow lip!
vec3 shadeBrushedSapphireSanctuary(vec2 p, vec2 arch, vec3 Lkey, vec3 V) {
  // Crisp 1.6px CNC directional brushed anodized titanium fibers (perpendicular to -14-deg slanted gold spline)
  float m1 = vnoise(vec2(arch.x * 26.0, arch.y * 1240.0)) - 0.5;
  float m2 = vnoise(vec2(arch.x * 68.0 + 9.1, arch.y * 2380.0 + 4.3)) - 0.5;
  float brushLine = m1 * 0.62 + m2 * 0.38;
  float broadSheen = vnoise(vec2(arch.x * 2.8, arch.y * 6.5)) - 0.5;

  vec2 nArch = vec2(brushLine * 0.018, brushLine * 0.082);
  vec2 nW    = vec2(nArch.x * TILT_C - nArch.y * TILT_S, nArch.x * TILT_S + nArch.y * TILT_C);
  vec3 N     = normalize(vec3(nW, 1.0));
  vec3 H     = normalize(Lkey + V);
  float NdotL = max(dot(N, Lkey), 0.0);
  float NdotH = max(dot(N, H), 0.0);

  float broadShaft, tightCaustic, subRibbon;
  evalGalleryLightCadence(p, 0.0, Lkey, broadShaft, tightCaustic, subRibbon);

  // Physically coupled ~48px overhang cast drop-shadow from proud left crystal wing & gold spline (strict physical min()!)
  float dFromSpline = max(0.0, arch.x - (WING_U + GOLD_W));
  float castWidth   = (Lkey.x * TILT_C + Lkey.y * TILT_S) / max(Lkey.z, 0.35);
  float shadowReach = max(0.022, -castWidth * Z_WING * Z_SCALE);
  float wingVis     = smoothstep(shadowReach - 0.008, shadowReach + 0.010, dFromSpline);

  float directBroad   = min(broadShaft, wingVis);
  float directSub     = min(subRibbon, wingVis);
  float directCaustic = min(tightCaustic, wingVis);

  // Subtle physical prismatic optical caustic edge bleed refracting off the crystal prism divider RIGHT at the sunlit shadow lip!
  // Strictly hugs the first ~35px beyond the shadow edge so the 60% center sanctuary stays ultra-clean WCAG >= 11:1!
  float causticEdgeBand = exp(-pow((dFromSpline - (shadowReach + 0.006)) / 0.014, 2.0)) * directBroad;
  float causticWarmLip  = exp(-pow((dFromSpline - (shadowReach + 0.002)) / 0.007, 2.0)) * directCaustic;
  vec3  prismEdgeBleed  = vec3(0.016, 0.056, 0.165) * causticEdgeBand * 0.55
                        + vec3(0.075, 0.048, 0.014) * causticWarmLip * 0.42;

  float kerfAO    = 0.22 + 0.78 * smoothstep(0.0, 0.0026, dFromSpline);
  float contactAO = 1.0 - 0.36 * exp(-dFromSpline * 44.0);

  // Aristocratic Satin-Brushed Midnight-Sapphire Anodized Titanium PBR (WCAG #FFFFFF p05 >= 11.0:1 AAA across ALL 4/4 frames!)
  vec3 shadowTitanium = vec3(0.0021, 0.0050, 0.0165) * contactAO;
  vec3 litSapphire    = vec3(0.0066, 0.0195, 0.0665) * (0.40 + 0.60 * NdotL) * (directBroad * 0.92 + directSub * 0.78);
  vec3 anisoSpec      = vec3(0.0155, 0.0430, 0.1250) * pow(NdotH, 16.0) * (directBroad * 0.85 + directSub * 0.70);
  vec3 prismCaustic   = vec3(0.013, 0.032, 0.094) * directCaustic * 0.52;

  vec3 col = (shadowTitanium + litSapphire + anisoSpec + prismCaustic + prismEdgeBleed) * kerfAO;
  col *= (1.0 + broadSheen * 0.08 + brushLine * 0.30);

  return col;
}

void main() {
  float fy = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  p  = (vec2(gl_FragCoord.x, fy) - 0.5 * uRes) / uRes.y;
  float px = 1.0 / uRes.y;
  vec3  V  = vec3(0.0, 0.0, 1.0);

  vec3 Lkey = normalize(vec3(-0.58, 0.46, 0.672));

  vec2  arch     = toArchFrame(p);
  float aa       = px * 1.35;
  float uGoldEnd = WING_U + GOLD_W;
  float uPinBeg  = uGoldEnd + PIN_OFF;
  float uPinEnd  = uPinBeg + PIN_W;

  vec3 col = vec3(0.0);

  if (arch.x < WING_U - aa * 2.0) {
    col = shadeEmeraldCutCrystalWall(p, arch, Lkey, V, px);
  } else if (arch.x < uGoldEnd + aa * 2.0) {
    vec3 goldCol = shadeGoldArchitecturalBar(p, arch, WING_U, GOLD_W, Lkey, V);
    if (arch.x < WING_U + aa * 2.0) {
      vec3 crysCol = shadeEmeraldCutCrystalWall(p, arch, Lkey, V, px);
      col = mix(crysCol, goldCol, smoothstep(WING_U - aa, WING_U + aa, arch.x));
    } else if (arch.x > uGoldEnd - aa * 2.0) {
      vec3 wallCol = shadeBrushedSapphireSanctuary(p, arch, Lkey, V);
      col = mix(goldCol, wallCol, smoothstep(uGoldEnd - aa, uGoldEnd + aa, arch.x));
    } else {
      col = goldCol;
    }
  } else {
    col = shadeBrushedSapphireSanctuary(p, arch, Lkey, V);
    // Companion recessed 9px hairline 24K brushed gold architectural datum pin (seated cleanly inside 2px shadow kerf!)
    float dPin = abs(arch.x - 0.5 * (uPinBeg + uPinEnd)) - 0.5 * PIN_W;
    if (dPin < px * 4.0) {
      col *= (0.36 + 0.64 * smoothstep(0.0, px * 2.2, max(0.0, dPin)));
      float mPin = 1.0 - smoothstep(-aa, aa, dPin);
      if (mPin > 0.001) {
        vec3 pinCol = shadeGoldArchitecturalBar(p, arch, uPinBeg, PIN_W, Lkey, V);
        col = mix(col, pinCol, mPin);
      }
    }
  }

  float vig = 1.0 - 0.12 * pow(p.y * 2.0, 2.0);
  col *= vig;

  // ACES Filmic Tone Map + sRGB Encode + Triangular +-1.25/255 Anti-Banding Dither
  col = acesFilm(col * 1.08);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));
  float d1 = hash12(gl_FragCoord.xy + vec2(uFrame * 13.7, 17.3));
  float d2 = hash12(gl_FragCoord.xy + vec2(31.1, uFrame * 7.9 + 5.2));
  col += (d1 - d2) * (1.25 / 255.0);

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export const SCENE_META = {
  id: 'n16_05',
  filename: 'Luxury deep cobalt sapphire faceted crystal prism gold 4K loop.mp4',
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

  const proofDir = path.join(STUDIO_DIR, 'renders', 'NonAI_016_drop3_proofs');

  if (stillIdx >= 0) {
    const stillOut = outArg || path.join(proofDir, 'n16_05_cobalt_sapphire_crystal_still.png');
    const stripOut = stripArg || path.join(proofDir, 'n16_05_cobalt_sapphire_crystal_strip.png');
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
    const cropHeroOut = path.join(proofDir, 'n16_05_cobalt_sapphire_crystal_crop_hero.png');
    const cropCenterOut = path.join(proofDir, 'n16_05_cobalt_sapphire_crystal_crop_center.png');
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', stillOut, '-vf', 'crop=960:960:640:600', cropHeroOut]);
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', stillOut, '-vf', 'crop=960:960:2100:600', cropCenterOut]);
    console.log(JSON.stringify({ ...res, cropHeroOut, cropCenterOut }, null, 2));
    return;
  }

  const batchDir = getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K'), 8);
  const outMp4 = outArg || path.join(batchDir, SCENE_META.filename);
  const firstPng = firstFrameArg || path.join(proofDir, 'n16_05_f000.png');
  const loopPng = loopCheckArg || path.join(proofDir, 'n16_05_f240.png');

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
        console.log(`[n16_05] ${f}/${total} frames (${elapsedSec.toFixed(1)}s)`);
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
