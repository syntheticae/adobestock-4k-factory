import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderWebgl24k, getActiveNonAiBatchDir } from './render-webgl2-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_016 Flagship #6 — TRUE NATIVE 3840x2160 16:9 WebGL2 (240f @ 24fps = 10.0s, SSIM == 1.000000):
// Luxury Sunlit Ivory Limestone Curved Stepped Vault Relief 4K Loop (Cat 2 Architecture, Light-Mode Monochrome 2/2, ZERO horizontal rails!)
// +1 Measurable Craft Breakthrough:
//   - Monumental Sweeping Concentric Cantilevered Parisian Limestone Vault Terraces (4 Graduated 3D Z-Elevations Upper-Right +
//     Subtle Balancing Curved Plinth Arc Lower-Left -> ~71% Open Sunlit Honed Limestone Monolithic Sanctuary!)
//   - Exact Closed-Form 3D Curved-Riser Height-Parallax Skylight Step + Analytical Distance-Dependent Penumbra Curved Overhang
//     Drop-Shadows Composited Strictly via Physical min(skylightVis, riserVis) + Warm Ivory-Limestone GI Crevice Bounce!
//   - True 1:1 4K Honed Parisian Oolitic Limestone (Pierre de Bourgogne: Macro-Planar Warm Ivory-Alabaster, Golden-Ratio Staggered
//     Curved Radial Ashlar Masonry Joints on Vault Slabs, 1-2.5px Isotropic Calcite Crystal Tooth & Subtle Post-ACES Mineral Acuity)
//   - Skylight-Gated 45-deg Chamfered Brushed Satin Champagne-Platinum Architectural Reveal Arc Seated in 2.5px Shadow Kerf
//     (Seamless Analytic Radial AA -> ZERO inner hairline seam, Light-Mode Monochrome meanSat <= 0.06, WCAG #1A1613 p05 >= 11:1 AAA!)
export const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2  uRes;
uniform float uPhase;
uniform float uFrame;
uniform float uFlipY;
out vec4 fragColor;

const float PI  = 3.14159265359;
const float TAU = 6.28318530718;

// Monumental Upper-Right Concentric Curved Cantilevered Limestone Vault (centered off-frame upper-right)
// Single bold architectural anchor (~30% upper-right) leaving 70% pure sunlit monolithic gallery sanctuary (ZERO ghost corner scratch!)
const vec2  C_VAULT = vec2(1.12, 0.72);
const float R_T1    = 1.065; // Hero outer cantilevered vault curve (with inlaid 24px satin champagne-platinum reveal arc!)
const float R_T2    = 0.870; // Second stepped limestone terrace
const float R_T3    = 0.690; // Third stepped limestone terrace (with delicate secondary champagne-platinum reveal pin!)
const float R_T4    = 0.525; // Innermost proud cantilevered limestone soffit
const float Z_T1    = 0.048;
const float Z_T2    = 0.096;
const float Z_T3    = 0.148;
const float Z_T4    = 0.200;

const float Z_RAY_SCALE  = 0.80;   // bold physical Z-parallax step across terraces coupled 1:1 to curved overhang drop shadows!
const float METAL_MAIN_W = 0.0112; // ~24.2px sculpted flat-face + 45-deg chamfered satin champagne-platinum arc at 4K!
const float METAL_SUB_W  = 0.0056; // ~12.1px recessed secondary satin champagne-platinum reveal pin along R_T3!

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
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

float limestoneFbm(vec2 p) {
  mat2 r1 = mat2( 0.80, -0.60, 0.60,  0.80);
  mat2 r2 = mat2(-0.52, -0.85, 0.85, -0.52);
  float a = vnoiseGrad(p).x;
  float b = vnoiseGrad((r1 * p) * 2.15 + vec2(6.7, 2.3)).x;
  float c = vnoiseGrad((r2 * p) * 4.40 + vec2(-3.9, 8.8)).x;
  return a * 0.56 + b * 0.29 + c * 0.15;
}

vec3 acesFilm(vec3 x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}

// True 1:1 4K Honed Parisian Architectural Oolitic Limestone (Pierre de Bourgogne):
//   - Macro-planar warm alabaster-ivory (ZERO sand-dune waves, ZERO travertine streaks, ZERO putty grey!)
//   - Golden-angle rotated 1-2.5px oolitic calcite mineral grain + subtle fossil micro-flecks + gentle honed satin micro-sheen
void evalParisianLimestone(vec2 p, float blockSeed, out vec3 albedo, out vec2 normalXY, out float rough, out float calciteSpec) {
  mat2 rot1 = mat2( 0.80, -0.60, 0.60,  0.80);
  mat2 rot2 = mat2(-0.52, -0.85, 0.85, -0.52);
  mat2 rot3 = mat2( 0.36,  0.93, -0.93, 0.36);

  vec2 sOff = vec2(blockSeed * 4.13, blockSeed * 6.77);
  vec2 p1 = rot1 * (p + sOff * 0.11);
  vec2 p2 = rot2 * (p - sOff * 0.08);
  vec2 p3 = rot3 * (p + sOff * 0.15);

  // 1. Subtle broad warm-limestone mineral tonal bedding (very restrained +-4.5% drift -> museum-clean Light-Mode copy-space!)
  float cloudBroad = limestoneFbm(p1 * 2.2 + sOff);
  float cloudMed   = limestoneFbm(p2 * 7.8 + vec2(3.4, -5.9));
  float stoneMix   = smoothstep(0.18, 0.82, cloudBroad * 0.70 + cloudMed * 0.30);

  // 2. Crisp 1-3px honed oolitic calcite micro-grain (golden-angle rotated, zero Cartesian grid!)
  vec3 gFine1 = vnoiseGrad(p2 * 260.0 + vec2(11.3, blockSeed * 9.7));
  vec3 gFine2 = vnoiseGrad(p3 * 540.0 + vec2(blockSeed * 15.1, 7.2));
  vec3 gOolit = vnoiseGrad(p1 * 125.0 + vec2(4.8, blockSeed * 5.3));

  vec2 grad1 = transpose(rot2) * gFine1.yz;
  vec2 grad2 = transpose(rot3) * gFine2.yz;
  vec2 gradO = transpose(rot1) * gOolit.yz;

  // Dual-scale organic honed Parisian Pierre de Bourgogne oolitic limestone mineral flecks & subtle concave pit rim normals!
  float oolPit1   = smoothstep(0.75, 0.92, gOolit.x) * smoothstep(0.54, 0.86, gFine1.x);
  float oolPit2   = smoothstep(0.79, 0.95, gFine1.x) * smoothstep(0.62, 0.90, gFine2.x) * 0.65;
  float microPit  = clamp(max(oolPit1, oolPit2), 0.0, 1.0);
  calciteSpec     = smoothstep(0.74, 0.94, gFine1.x) * smoothstep(0.70, 0.93, gFine2.x) * (1.0 - microPit);

  // Macro-planar surface normal with enriched 1.65x honed oolitic stone micro-relief & subtle concave pit rim catchlights!
  vec2 pitRimNorm = (gradO * 0.032 + grad1 * 0.024) * microPit;
  normalXY = -(gradO * 0.024 + grad1 * 0.050 + grad2 * 0.042) + pitRimNorm;

  // Warm Parisian Ivory-Alabaster Light-Mode Monochrome palette (meanSat ~ 0.048-0.055 <= 0.06, richer stone clouding surviving ACES!)
  vec3 limeWarm  = vec3(0.798, 0.750, 0.684);
  vec3 limeIvory = vec3(0.968, 0.928, 0.866);
  vec3 pitTone   = vec3(0.618, 0.568, 0.502);

  float blockTone = 0.948 + 0.098 * hash12(vec2(blockSeed * 17.3, 2.9));
  albedo = mix(limeWarm, limeIvory, stoneMix) * blockTone;
  albedo = mix(albedo, pitTone, microPit * 0.56);
  albedo *= (0.962 + 0.054 * gFine1.x + 0.038 * (gFine2.x - 0.5));

  // Honed architectural limestone satin-matte roughness (0.56..0.72)
  rough = clamp(0.62 + (gFine1.x - 0.5) * 0.08 + microPit * 0.18, 0.50, 0.82);
}

// Physically Coupled 3D Z-Displaced Sunlit Gallery Clerestory Skylight Cadence (Exact 1x uPhase -> SSIM == 1.0, parity <= 2.5%!)
// Sun comes from UPPER-RIGHT Lkey = normalize(vec3(+0.62, +0.52, +0.587)), so elevated curved terraces step sunlight visibly!
float evalVaultSkylight(vec2 p, float zHeight, vec3 Lkey) {
  float tNorm = uPhase / TAU;
  // Exact 3D ray-plane intersection offset (coupled 1:1 with Z_RAY_SCALE curved riser overhang shadows!)
  vec2 pProj = p - (Lkey.xy / max(Lkey.z, 0.35)) * zHeight * Z_RAY_SCALE;

  // Sweeping architectural colonnade sun shafts gliding smoothly down-left (~1.30 spatial cycles across 16:9 width!)
  float coord = (pProj.x * 0.72 - pProj.y * 0.69) * 1.06 + tNorm * 1.0 + 0.22;
  float f     = fract(coord);

  // Wide serene gallery sunlit shaft + architectural stone mullion shadow + crisp secondary clerestory light ribbon
  float mainShaft = smoothstep(0.06, 0.16, f) * (1.0 - smoothstep(0.54, 0.64, f));
  float subSlit   = smoothstep(0.71, 0.79, f) * (1.0 - smoothstep(0.88, 0.96, f)) * 0.90;
  return clamp(max(mainShaft, subSlit), 0.0, 1.0);
}

// Exact Closed-Form 3D Curved-Riser Overhang Drop-Shadow Solver (Upper-Right Concentric Vault casting shadows DOWN-LEFT!)
// Ray marches upward along +Lkey from (p, zHere) to each taller curved terrace plane z_m > zHere -> O(1), ZERO banding!
float evalCurvedRiserShadow(vec2 p, float zHere, vec3 Lkey) {
  vec2 raySlope = Lkey.xy / max(Lkey.z, 0.35);
  float vis = 1.0;

  // Terrace 1 (z = Z_T1, radius R_T1) casts bold 3D architectural shadow onto open gallery wall (zHere < Z_T1)
  if (zHere < Z_T1 - 0.001) {
    float dz = Z_T1 - zHere;
    vec2 pHit = p + raySlope * dz * Z_RAY_SCALE;
    float dCast = R_T1 - length(pHit - C_VAULT);
    float pen   = 0.0026 + dz * 0.112;
    vis = min(vis, 1.0 - smoothstep(-pen, pen, dCast));
  }
  // Terrace 2 (z = Z_T2, radius R_T2)
  if (zHere < Z_T2 - 0.001) {
    float dz = Z_T2 - zHere;
    vec2 pHit = p + raySlope * dz * Z_RAY_SCALE;
    float dCast = R_T2 - length(pHit - C_VAULT);
    float pen   = 0.0026 + dz * 0.112;
    vis = min(vis, 1.0 - smoothstep(-pen, pen, dCast));
  }
  // Terrace 3 (z = Z_T3, radius R_T3)
  if (zHere < Z_T3 - 0.001) {
    float dz = Z_T3 - zHere;
    vec2 pHit = p + raySlope * dz * Z_RAY_SCALE;
    float dCast = R_T3 - length(pHit - C_VAULT);
    float pen   = 0.0026 + dz * 0.112;
    vis = min(vis, 1.0 - smoothstep(-pen, pen, dCast));
  }
  // Terrace 4 (z = Z_T4, radius R_T4)
  if (zHere < Z_T4 - 0.001) {
    float dz = Z_T4 - zHere;
    vec2 pHit = p + raySlope * dz * Z_RAY_SCALE;
    float dCast = R_T4 - length(pHit - C_VAULT);
    float pen   = 0.0026 + dz * 0.112;
    vis = min(vis, 1.0 - smoothstep(-pen, pen, dCast));
  }

  return vis;
}

// Shade Skylight-Gated 45-deg Chamfered Brushed Satin Champagne-Platinum Curved Architectural Reveal Arc
// Light-Mode Monochrome compatible (meanSat <= 0.06): calm satin pewter in shadow -> gleaming champagne-silver in sunlight!
vec3 shadeChampagnePlatinumArc(vec2 p, float r, float rCenter, float barW, float zHeight, vec2 radDir, vec3 Lkey, vec3 V, float sunVis) {
  float uSigned = (r - rCenter) / (0.5 * barW); // [-1 .. +1] across curved metallic reveal
  float absU    = abs(uSigned);
  float sgnU    = (uSigned >= 0.0) ? 1.0 : -1.0;

  // Flat satin metallic face (62%) + exact analytical radial 45-deg chamfer shoulders (38%)
  float isChamfer = smoothstep(0.58, 0.88, absU);
  float bevelMag  = sgnU * mix(absU * 0.08, 0.84, isChamfer);

  // True 1.3px tangential micro-brushed anisotropy curving strictly along arc angle!
  float theta = atan(p.y - C_VAULT.y, p.x - C_VAULT.x);
  float b1 = vnoiseGrad(vec2(r * 1360.0, theta * 34.0)).x - 0.5;
  float b2 = vnoiseGrad(vec2(r * 2650.0 + 4.3, theta * 72.0 + 8.1)).x - 0.5;
  float brush = (b1 * 0.62 + b2 * 0.38) * (1.0 - 0.50 * isChamfer);

  vec2 tangDir = vec2(-radDir.y, radDir.x);
  vec3 Nmetal  = normalize(vec3(radDir * (bevelMag + brush * 0.042) + tangDir * (brush * 0.016), 1.0));

  vec3 H = normalize(Lkey + V);
  float NdotL = max(dot(Nmetal, Lkey), 0.0);
  float NdotH = max(dot(Nmetal, H), 0.0);
  float NdotV = max(dot(Nmetal, V), 0.001);

  // Traveling kinetic specular pulse strictly synced to the exact skylight sunlight cadence!
  float tNorm = uPhase / TAU;
  vec2 pProj  = p - (Lkey.xy / max(Lkey.z, 0.35)) * zHeight * Z_RAY_SCALE;
  float coord = (pProj.x * 0.72 - pProj.y * 0.69) * 1.06 + tNorm * 1.0 + 0.22;
  float f     = fract(coord);
  float glintPeak = exp(-pow((f - 0.30) / 0.055, 2.0)) + exp(-pow((f - 0.83) / 0.048, 2.0)) * 0.72;

  // Warm satin brushed champagne-titanium / platinum F0 (high contrast against ivory limestone, Light-Mode Monochrome pure!)
  vec3 platF0 = vec3(0.88, 0.82, 0.72);
  vec3 F      = platF0 + (1.0 - platF0) * pow(1.0 - NdotV, 5.0);
  float seatAO = 0.74 + 0.26 * (1.0 - smoothstep(0.74, 1.0, absU));

  // Shadowed brushed architectural pewter-bronze floor (unmistakably rich machined metal Y~88-108 in shadow -> gleams to Y~236 in sun!)
  float bevelSplit = smoothstep(-0.35, 0.78, dot(Nmetal, Lkey));
  vec3 shadowPewter = vec3(0.145, 0.134, 0.120) * (0.68 + 0.52 * (0.5 + 0.5 * dot(Nmetal, normalize(vec3(-0.4, -0.3, 0.86)))));
  // Direct sunlit satin champagne-platinum + crisp chamfer specular catchlight (STRICTLY sunVis-gated!)
  float specBroad = pow(NdotH, 24.0);
  float specTight = pow(NdotH, 105.0);
  vec3 litSilver   = vec3(0.74, 0.68, 0.59) * (0.38 + 0.62 * bevelSplit) * sunVis;
  vec3 chamferSpec = vec3(1.38, 1.28, 1.12) * (specBroad * 0.48 + specTight * 0.68) * sunVis;
  vec3 travelGlint = vec3(1.62, 1.50, 1.32) * glintPeak * sunVis * (0.40 + 0.60 * isChamfer) * 0.62;

  vec3 col = (shadowPewter + (litSilver + chamferSpec) * F) * seatAO * (0.86 + 0.28 * brush)
           + travelGlint * seatAO;
  return col / (1.0 + 0.28 * col);
}

// Shade Honed Parisian Limestone Surface (with physical min() skylight+riser shadows, warm ivory GI bounce & honed chamfer arris)
vec3 shadeLimestoneSurface(vec2 p, float zHere, float blockSeed, vec2 arrisNormXY, float jointMask, float creviceDist, vec3 Lkey, vec3 V) {
  vec3 albedo;
  vec2 stoneNormXY;
  float rough, calciteSpec;
  evalParisianLimestone(p, blockSeed, albedo, stoneNormXY, rough, calciteSpec);

  // Crisp finely honed mortar joint darkening strictly on curved ashlar vault blocks (ZERO joints on open monolith wall!)
  albedo *= (1.0 - jointMask * 0.22);

  vec3 N = normalize(vec3(stoneNormXY + arrisNormXY, 1.0));
  vec3 H = normalize(Lkey + V);
  float NdotL = max(dot(N, Lkey), 0.0);
  float NdotH = max(dot(N, H), 0.0);

  // Physically coupled direct sunlight: EXACT min(skylightVis, curvedRiserShadow) — NEVER multiply!
  float skyVis   = evalVaultSkylight(p, zHere, Lkey);
  float riserVis = evalCurvedRiserShadow(p, zHere, Lkey);
  float directVis = min(skyVis, riserVis);

  // Bold physical cantilevered contact AO right under stepped curved risers (ZERO warmGI self-cancellation inside cast shadows!)
  // Extra shadow depth strictly inside cantilevered riser cast shadows (riserVis < 1) gives sculptural 3D punch while keeping
  // the open gallery wall strictly WCAG #1E1A17 >= 10.0:1 AAA across ALL 4/4 frames!
  float contactAO = 1.0 - 0.36 * exp(-creviceDist * 55.0);
  float warmGI    = exp(-creviceDist * 20.0) * 0.020 * skyVis;
  float riserDeep = mix(0.86, 1.0, riserVis); // deepens cantilevered overhang shadow strictly under curved risers!

  // Sculptural 3100K Golden-Hour Parisian Sunlight vs Crisp Cool-Ivory Skylight Fill (ΔY ~ 42, WCAG >= 10.0:1 AAA, 0% clip!)
  vec3 ambientSkyFill = vec3(0.440, 0.441, 0.448) * (0.90 + 0.10 * N.z) * contactAO * riserDeep;
  vec3 warmBounceGI   = vec3(0.68, 0.61, 0.51) * warmGI;
  vec3 directSun      = vec3(0.655, 0.594, 0.506) * (0.38 + 0.62 * NdotL) * directVis;

  // Delicate honed limestone satin grazing micro-sheen & crystalline calcite flecks strictly in sunlit shafts
  float specSatin = pow(NdotH, mix(18.0, 42.0, 1.0 - rough)) * 0.110 * directVis;
  float specFleck = calciteSpec * pow(NdotH, 14.0) * 0.105 * directVis;

  vec3 col = albedo * (ambientSkyFill + warmBounceGI + directSun)
           + vec3(0.98, 0.92, 0.82) * (specSatin + specFleck);

  // Architectural elevation depth lift (higher cantilevered vault terraces catch slightly more gallery zenith sky)
  col *= (0.982 + zHere * 0.16);
  return col;
}

// Evaluate a specific curved limestone vault tier (1..4) cleanly for exact sub-pixel AA across R_T2 & R_T4 boundaries!
vec3 evalVaultTierColor(vec2 p, float rV, vec2 radV, float angV, float tierIdx, float px, vec3 Lkey, vec3 V) {
  float zTier  = (tierIdx > 3.5) ? Z_T4 : ((tierIdx > 2.5) ? Z_T3 : ((tierIdx > 1.5) ? Z_T2 : Z_T1));
  float rOuter = (tierIdx > 3.5) ? R_T4 : ((tierIdx > 2.5) ? R_T3 : ((tierIdx > 1.5) ? R_T2 : R_T1));
  float rInner = (tierIdx > 3.5) ? 0.0  : ((tierIdx > 2.5) ? R_T4 : ((tierIdx > 1.5) ? R_T3 : R_T2));

  float dOuter = max(0.0, rOuter - rV);
  float dInner = (tierIdx > 3.5) ? 1.0 : max(0.0, rV - rInner);

  float angStep   = 0.255;
  float angOffset = fract(tierIdx * 0.38196601) * angStep;
  float blkIdx    = floor((angV + PI + angOffset) / angStep);
  float blkFrac   = fract((angV + PI + angOffset) / angStep);
  float dJointArc = min(blkFrac, 1.0 - blkFrac) * angStep * rV;

  float blockSeed = 10.0 + tierIdx * 7.3 + blkIdx * 1.91;
  float jointMask = 1.0 - smoothstep(px * 0.6, px * 2.1, dJointArc);

  float arrisW    = px * 4.2;
  float lipMask   = 1.0 - smoothstep(0.0, arrisW, dOuter);
  vec2  tangV     = vec2(-radV.y, radV.x);
  float jSideSign = (blkFrac < 0.5) ? -1.0 : 1.0;
  float jBevel    = smoothstep(px * 0.8, px * 1.6, dJointArc) * (1.0 - smoothstep(px * 1.8, px * 3.6, dJointArc));
  vec2  arrisXY   = radV * (lipMask * 0.50) + tangV * (jSideSign * jBevel * 0.24);

  return shadeLimestoneSurface(p, zTier, blockSeed, arrisXY, jointMask, dInner, Lkey, V);
}

void main() {
  float fy = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  p  = (vec2(gl_FragCoord.x, fy) - 0.5 * uRes) / uRes.y;
  float px = 1.0 / uRes.y;
  vec3  V  = vec3(0.0, 0.0, 1.0);

  // Upper-Right Architectural Golden-Hour Sun -> casts monumental curved stepped vault shadows DOWN-LEFT onto open wall!
  vec3 Lkey = normalize(vec3(0.62, 0.52, 0.587));

  vec2  dVault = p - C_VAULT;
  float rV     = length(dVault);
  vec2  radV   = dVault / max(rV, 1e-5);
  float angV   = atan(dVault.y, dVault.x);

  float aa = px * 1.35;
  vec3  col = vec3(0.0);

  // Seamless sub-pixel analytic AA across ALL curved stone terrace step lips (ZERO 1px stair-stepping on R_T2 & R_T4!)
  if (rV < R_T4 - aa * 1.5) {
    col = evalVaultTierColor(p, rV, radV, angV, 4.0, px, Lkey, V);
  } else if (rV < R_T4 + aa * 1.5) {
    vec3 cIn  = evalVaultTierColor(p, rV, radV, angV, 4.0, px, Lkey, V);
    vec3 cOut = evalVaultTierColor(p, rV, radV, angV, 3.0, px, Lkey, V);
    col = mix(cIn, cOut, smoothstep(R_T4 - aa, R_T4 + aa, rV));
  } else if (rV < R_T3) {
    col = evalVaultTierColor(p, rV, radV, angV, 3.0, px, Lkey, V);
  } else if (rV < R_T2 - aa * 1.5) {
    col = evalVaultTierColor(p, rV, radV, angV, 2.0, px, Lkey, V);
  } else if (rV < R_T2 + aa * 1.5) {
    vec3 cIn  = evalVaultTierColor(p, rV, radV, angV, 2.0, px, Lkey, V);
    vec3 cOut = evalVaultTierColor(p, rV, radV, angV, 1.0, px, Lkey, V);
    col = mix(cIn, cOut, smoothstep(R_T2 - aa, R_T2 + aa, rV));
  } else if (rV < R_T1) {
    col = evalVaultTierColor(p, rV, radV, angV, 1.0, px, Lkey, V);
  } else {
    // Vast ~70% Pure Open Sunlit Honed Parisian Limestone Monolithic Gallery Sanctuary!
    col = shadeLimestoneSurface(p, 0.0, 1.0, vec2(0.0), 0.0, max(0.0, rV - R_T1), Lkey, V);
  }

  // Subtle crisp 2.2px architectural step-shadow kerf strictly at non-metallic terrace step transitions (R_T2, R_T4)
  float dStepKerf = min(abs(rV - R_T2), abs(rV - R_T4));
  float stepKerfAO = 0.64 + 0.36 * smoothstep(px * 0.4, px * 2.5, dStepKerf);
  col *= stepKerfAO;

  // Hero Inlaid Skylight-Gated Brushed Satin Champagne-Platinum Curved Architectural Reveal Arc (along R_T1!)
  float rMainCenter = R_T1 - 0.5 * METAL_MAIN_W;
  float sdMainMetal = abs(rV - rMainCenter) - 0.5 * METAL_MAIN_W;
  if (sdMainMetal < px * 4.5) {
    float kerfMain = 0.38 + 0.62 * smoothstep(0.0, px * 2.6, max(0.0, sdMainMetal));
    col *= kerfMain;

    float mMain = 1.0 - smoothstep(-aa, aa, sdMainMetal);
    if (mMain > 0.001) {
      float sunMain = min(evalVaultSkylight(p, Z_T1, Lkey), evalCurvedRiserShadow(p, Z_T1, Lkey));
      vec3 metalMain = shadeChampagnePlatinumArc(p, rV, rMainCenter, METAL_MAIN_W, Z_T1, radV, Lkey, V, sunMain);
      col = mix(col, metalMain, mMain);
    }
  }

  // Secondary Delicate Inlaid Satin Champagne-Platinum Architectural Reveal Pin (along R_T3!)
  float rSubCenter = R_T3 - 0.5 * METAL_SUB_W;
  float sdSubMetal = abs(rV - rSubCenter) - 0.5 * METAL_SUB_W;
  if (sdSubMetal < px * 4.5) {
    float kerfSub = 0.44 + 0.56 * smoothstep(0.0, px * 2.4, max(0.0, sdSubMetal));
    col *= kerfSub;

    float mSub = 1.0 - smoothstep(-aa, aa, sdSubMetal);
    if (mSub > 0.001) {
      float sunSub = min(evalVaultSkylight(p, Z_T3, Lkey), evalCurvedRiserShadow(p, Z_T3, Lkey));
      vec3 metalSub = shadeChampagnePlatinumArc(p, rV, rSubCenter, METAL_SUB_W, Z_T3, radV, Lkey, V, sunSub);
      col = mix(col, metalSub, mSub);
    }
  }

  // ACES Filmic Tone Map + sRGB Encode (calibrated strictly for 0.0000% clip ymax <= 242 & WCAG #1E1A17 >= 10.0:1 AAA!)
  col = acesFilm(col * 1.23);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));

  // Delicate post-ACES photographic 4K limestone mineral crystal tooth (genuine carved stone acuity, zero smooth plastic!)
  float tooth1 = vnoiseGrad(p * 390.0 + vec2(7.3, 19.1)).x - 0.5;
  float tooth2 = vnoiseGrad(p * 790.0 + vec2(-11.4, 5.8)).x - 0.5;
  col += (tooth1 * 0.015 + tooth2 * 0.009);

  // Triangular +-1.25/255 Anti-Banding Dither
  float d1 = hash12(gl_FragCoord.xy + vec2(uFrame * 13.7, 17.3));
  float d2 = hash12(gl_FragCoord.xy + vec2(31.1, uFrame * 7.9 + 5.2));
  col += (d1 - d2) * (1.25 / 255.0);

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export const SCENE_META = {
  id: 'n16_06',
  filename: 'Luxury sunlit ivory limestone curved stepped vault relief 4K loop.mp4',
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
    const stillOut = outArg || path.join(proofDir, 'n16_06_ivory_limestone_vault_still.png');
    const stripOut = stripArg || path.join(proofDir, 'n16_06_ivory_limestone_vault_strip.png');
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
    const cropHeroOut = path.join(proofDir, 'n16_06_ivory_limestone_vault_crop_hero.png');
    const cropCenterOut = path.join(proofDir, 'n16_06_ivory_limestone_vault_crop_center.png');
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', stillOut, '-vf', 'crop=960:960:2280:360', cropHeroOut]);
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', stillOut, '-vf', 'crop=960:960:1140:660', cropCenterOut]);
    console.log(JSON.stringify({ ...res, cropHeroOut, cropCenterOut }, null, 2));
    return;
  }

  const batchDir = getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K'), 8);
  const outMp4 = outArg || path.join(batchDir, SCENE_META.filename);
  const firstPng = firstFrameArg || path.join(proofDir, 'n16_06_f000.png');
  const loopPng = loopCheckArg || path.join(proofDir, 'n16_06_f240.png');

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
        console.log(`[n16_06] ${f}/${total} frames (${elapsedSec.toFixed(1)}s)`);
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
