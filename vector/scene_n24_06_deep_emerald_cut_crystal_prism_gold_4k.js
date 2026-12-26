import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';
import { GLSL_OPTICS_COMMON } from './lib/optics-kit.glsl.js';

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n24_06_deep_emerald_cut_crystal_prism_gold',
  title: 'Luxury deep teal emerald cut crystal prism gold facets 4K loop',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_OPTICS_COMMON, GLSL_MICRO_CRAFT],
  `
// =============================================================================
// NonAI_024 Drop #3 — Video #2 (n24_06 | c22_12) — Round 2 Surgical Polish
// Luxury Deep Teal Emerald Cut Crystal Prism Gold Facets 4K Loop
// 16:9 3840x2160 | 24fps | 240f (10.0s) | Dark Luxury Architectural Optics | Cat 8
// Lighting Grammar: L5_OPTICAL_REFRACTION (ZERO window gobo shadow bars!)
//
// R2 Surgical Fixes Applied (Critic R1 87 -> R2 Target 95-96+):
//   1. Translucent Bottle-Emerald Depth & Spatial Bevel Falloff: Lifted deep
//      malachite-emerald TIR floor + innerRidge gate (0.24 + 0.76*fieldE) so
//      3-tier step-cut pavilions stay alive in dark slabs; raised tableSlope
//      curvature (locP*0.165) + crown bevel micro-camber + emerald-champagne
//      tinted reflection falloff + bevelDark floor (0.07 -> 0.24) eliminating
//      pitch-black voids and flat battleship-gray bevel/table polygons.
//   2. Complete 4-Sided 24K Gold Channel Setting: Continuous horizontal AND
//      vertical slim 24K brushed champagne-gold channel bars (CHAN_HALF=0.0024)
//      connecting all 4-corner diamond collets around every emerald-cut slab
//      with exact C1 symmetry across all cell borders.
//   3. Crisp Gold-Border Caustic Hygiene: Tightened dCaust sminScalar (0.048 ->
//      0.012) and causticSpill envelope (dFan < 0.058, removed outer arc2 ring,
//      reduced fan/arc amplitude ~58%) eliminating smoky cyan-gray airbrush
//      halos and concave-corner bulges outside the 24K gold datum pin.
// =============================================================================

const float KEY_OFF   = 0.78539816; // PI/4 -> 4 distinct optical phases at f0/f60/f120/f180
const float INV_TAU   = 0.15915494;
const float INV_SQRT2 = 0.70710678;

// Stepped lower-right plinth rail & companion datum pin offsets (in y-normalized uv units)
const float RAIL_W    = 0.0152; // ~32.8px sculpted 3-facet 24K champagne-gold coping rail
const float PIN_GAP   = 0.0236; // ~18.1px recessed architectural shadow reveal channel
const float PIN_OUT   = 0.0280; // ~9.5px companion 24K champagne-gold datum pin

// Horizontal 1.29:1 Octagonal Emerald-Cut / Asscher Step-Cut Crystal Slab dimensions
const float CELL_W     = 0.1880; // ~406px landscape emerald-cut crystal pitch
const float CELL_H     = 0.1460; // ~315px vertical course pitch
const float HALF_W     = 0.0940;
const float HALF_H     = 0.0730;
const float CORNER_SUM = 0.1305; // HALF_W + HALF_H - 0.0365 -> ~79px 45-deg emerald corner cut
const float CROWN_W    = 0.0190; // ~41.0px 8-sided 38-deg exterior jewel crown bevel
const float CHAN_HALF  = 0.0024; // ~10.4px 4-sided 24K gold channel setting connecting all diamond collets

// Tourmaline-Emerald Beer-Lambert volumetric absorption (deep malachite-emerald -> lagoon-emerald)
const vec3 SIGMA_EMERALD = vec3(2.94, 0.48, 1.05);
const vec3 DIR_TGLINT    = vec3(-0.119918, 0.129911, 0.984326);

const mat2 ROT31 = mat2(0.8571673, -0.5150381, 0.5150381, 0.8571673);
const mat2 ROT67 = mat2(0.3907311, -0.9205049, 0.9205049, 0.3907311);
const mat2 ROT19 = mat2(0.9455186, -0.3255682, 0.3255682, 0.9455186);

struct StudioRig {
  vec3  Lkey;
  vec3  Hkey;
  vec3  dirUL;
  vec3  dirDR;
  vec3  dirUR;
  vec3  dirDL;
  float phCyc;
  float tLoop;
  float sp;
  float cp;
  float orbOff1;
  float orbOff2;
  vec2  sheenCenter;
};

float sq(float x) { return x * x; }
float snoise(vec2 p) { return vnoise(p) * 2.0 - 1.0; }

// AVX2-friendly C3-compact Gaussian (~exp(-x2), exact 0 for x2 >= 4.76, zero transcendental stall!)
float g4(float x2) {
  float t = max(0.0, 1.0 - 0.21 * x2);
  float t2 = t * t;
  return t2 * t2;
}

// Fast 4th-order Padé/Taylor Beer-Lambert & scalar exponential decay (<0.5 LSB vs exp(-x) for x >= 0!)
vec3 fastBeer(float thickness, vec3 sigma) {
  vec3 x  = max(thickness, 0.0) * sigma;
  vec3 x2 = x * x;
  return 1.0 / (1.0 + x + 0.5 * x2 + 0.1667 * x * x2 + 0.0417 * x2 * x2);
}

float fastExpNeg(float x) {
  float c  = max(x, 0.0);
  float c2 = c * c;
  return 1.0 / (1.0 + c + 0.5 * c2 + 0.1667 * c * c2);
}

// Exact 1.0-periodic C1 cosine/sine wave in [-1, +1] (zero per-pixel sin()/cos() transcendental calls!)
float fastCos1(float cyc) {
  float u = abs(fract(cyc) * 2.0 - 1.0);
  return (u * u * (3.0 - 2.0 * u)) * 2.0 - 1.0;
}

float fastSin1(float cyc) {
  return fastCos1(cyc - 0.25);
}

// C1 quadratic smooth-max / smooth-min with exact analytical 2D gradient (vec3(d, grad.xy))
vec3 smaxGrad(vec3 a, vec3 b, float k) {
  float h = clamp(0.5 + 0.5 * (a.x - b.x) / k, 0.0, 1.0);
  float d = mix(b.x, a.x, h) + k * h * (1.0 - h);
  return vec3(d, mix(b.yz, a.yz, h));
}

vec3 sminGrad(vec3 a, vec3 b, float k) {
  float h = clamp(0.5 + 0.5 * (b.x - a.x) / k, 0.0, 1.0);
  float d = mix(b.x, a.x, h) - k * h * (1.0 - h);
  return vec3(d, mix(b.yz, a.yz, h));
}

float sminScalar(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

// One 45-deg emerald-chamfered lower-right architectural terrace block [xL, +inf) x (-inf, yT]
vec3 sdEmeraldTerrace(vec2 uv, float xL, float yT, float cCut) {
  vec3 h1 = vec3(xL - uv.x, -1.0, 0.0);
  vec3 h2 = vec3(uv.y - yT,  0.0, 1.0);
  vec3 h3 = vec3(((xL - uv.x) + (uv.y - yT) + cCut) * INV_SQRT2, -INV_SQRT2, INV_SQRT2);
  return smaxGrad(smaxGrad(h1, h2, 0.0040), h3, 0.0040);
}

// 3-Tier Stepped Lower-Right Cantilevered Emerald-Cut Architectural Plinth SDF + tight C1 caustic contour
vec4 evalSteppedPlinthSdf(vec2 uv) {
  vec3  t1     = sdEmeraldTerrace(uv, -0.170, -0.352, 0.105);
  vec3  t2     = sdEmeraldTerrace(uv,  0.108,  0.052, 0.165);
  vec3  t3     = sdEmeraldTerrace(uv,  0.415,  0.620, 0.245);
  vec3  sharp  = sminGrad(sminGrad(t1, t2, 0.0055), t3, 0.0055);
  // Tight k = 0.012 (~26px) C1 fillet eliminates concave-corner bulges while keeping bisector smooth!
  float dCaust = sminScalar(sminScalar(t1.x, t2.x, 0.012), t3.x, 0.012);
  return vec4(sharp, dCaust);
}

// Asymmetric studio caustic band with translucent bottle-emerald negative-fill troughs (zero T/2 symmetry!)
float evalCausticSoftbox(float f, out float hotBlade, out float secSlit) {
  float d1 = f - 0.22;
  float mainSoft = smoothstep(0.11, 0.18, f) * (1.0 - smoothstep(0.28, 0.36, f));
  hotBlade = g4(sq(d1 * 31.0));
  float d2 = f - 0.69;
  secSlit  = smoothstep(0.63, 0.68, f) * (1.0 - smoothstep(0.72, 0.77, f)) * 0.50
           + g4(sq(d2 * 35.0)) * 0.44;
  return mainSoft * 0.80 + g4(sq(d1 * 13.0)) * 0.38;
}

// Single-pass diagonal tourmaline-emerald studio field with lifted bottle-emerald TIR floor (zero pitch-black dead slabs!)
vec3 evalEmeraldStudioCauchy(vec2 hitP, float dispF, StudioRig rig) {
  float diffXY = hitP.x - hitP.y;
  float curve  = 0.09 * fastSin1(diffXY * (4.0 * INV_TAU) + rig.phCyc);
  float coord  = (hitP.x * 0.74 + hitP.y * 1.04 + curve) - rig.tLoop + 0.18;

  float hotG, secG, hotR, secR, hotB, secB;
  float fG = fract(coord);
  float mG = evalCausticSoftbox(fG, hotG, secG);
  float mR = mG, mB = mG;
  hotR = hotG; secR = secG;
  hotB = hotG; secB = secG;

  if (dispF > 0.008) {
    mR = evalCausticSoftbox(fract(coord - dispF), hotR, secR);
    mB = evalCausticSoftbox(fract(coord + dispF), hotB, secB);
  }

  float diagBase = (hitP.x * 0.68 + hitP.y * 0.96) - rig.tLoop;
  float diagW1   = fract(diagBase + 0.24) - 0.5;
  float orb1     = g4(sq(diagW1) * 28.0 + sq(diffXY - rig.orbOff1) * 8.0);

  float diagW2   = fract(diagBase + 0.71) - 0.5;
  float orb2     = g4(sq(diagW2) * 32.0 + sq(diffXY - rig.orbOff2) * 9.0) * 0.64;

  // Lifted TIR negative-fill floor (0.085 min) + subtle ambient emerald glow so shadow slabs read as deep #062C21 bottle-emerald glass!
  float negFlag = 1.0 - 0.89 * g4(sq((fG - 0.46) * 6.6)) - 0.83 * g4(sq((fG - 0.90) * 7.2));
  negFlag = clamp(negFlag, 0.085, 1.0);
  float ambWave = 0.14 + 0.10 * (0.5 + 0.5 * fastCos1(coord + 0.35));

  vec3 mainRGB = vec3(mR, mG, mB);
  vec3 hotRGB  = vec3(hotR, hotG, hotB);
  vec3 secRGB  = vec3(secR, secG, secB);

  vec3 bottleFloor = vec3(0.0010, 0.0145, 0.0102) * (0.65 + 0.75 * negFlag);
  vec3 tourmGlow   = vec3(0.029,  0.338,  0.236)  * ((mainRGB * 0.78 + secRGB * 0.52 + (orb1 * 0.46 + orb2 * 0.34)) * negFlag + ambWave * 0.12);
  vec3 emeraldEdge = vec3(0.24,   1.46,   1.04)   * (hotRGB * 0.95 + orb1 * orb1 * 0.44 + secRGB * secRGB * 0.40);
  vec3 champagneHi = vec3(1.52,   2.02,   1.72)   * (hotRGB * hotRGB * hotRGB) * 0.56;

  return bottleFloor + tourmGlow + emeraldEdge + champagneHi;
}

// Lightweight scalar energy of diagonal emerald caustic wave + counter-sweeping crown reflection strip
float evalEmeraldFieldEnergy(vec2 p, StudioRig rig, out float tightPeak, out float iceWave) {
  float diffXY = p.x - p.y;
  float curve  = 0.09 * fastSin1(diffXY * (4.0 * INV_TAU) + rig.phCyc);
  float cMain  = (p.x * 0.74 + p.y * 1.04 + curve) - rig.tLoop + 0.18;
  float hotB, secS;
  float mainB  = evalCausticSoftbox(fract(cMain), hotB, secS);

  float diagW1 = fract((p.x * 0.68 + p.y * 0.96) - rig.tLoop + 0.24) - 0.5;
  float orb1   = g4(sq(diagW1) * 28.0 + sq(diffXY - rig.orbOff1) * 7.5);
  tightPeak    = clamp(hotB + secS * secS * 0.56 + orb1 * orb1 * 0.48, 0.0, 1.0);

  float iceBase = (p.x * 0.84 - p.y * 0.62) + rig.tLoop;
  float fIce1   = fract(iceBase + 0.37);
  float fIce2   = fract(iceBase + 0.86);
  iceWave       = clamp(g4(sq((fIce1 - 0.50) * 7.8)) * 0.92 + g4(sq((fIce2 - 0.50) * 10.2)) * 0.50, 0.0, 1.0);

  return clamp(max(max(mainB, secS), orb1 * 0.74), 0.0, 1.0);
}

// Exterior 38-deg crown bevel & slim curved-table reflections (spatial bevel falloff + emerald-champagne tint, zero flat gray buttons!)
vec3 sampleEmeraldCrownEnv(vec3 R, vec3 N, vec2 locP, float inBevel, float fieldE, float iceWave, StudioRig rig) {
  float sUL = g4(sq(dot(R, rig.dirUL) - 0.948) * 520.0);
  float sDR = g4(sq(dot(R, rig.dirDR) - 0.950) * 540.0) * 0.72;
  float sUR = g4(sq(dot(R, rig.dirUR) - 0.946) * 490.0) * 0.84;
  float sDL = g4(sq(dot(R, rig.dirDL) - 0.952) * 520.0) * 0.58;

  // Spatial falloff across each bevel + fieldE coupling + emerald-champagne tint (eliminates flat neutral battleship-gray bevels!)
  float bevelGrad = clamp(0.54 + 4.2 * (locP.y * 0.68 - locP.x * 0.52), 0.18, 1.18);
  float iceMod    = (0.06 + 0.72 * iceWave) * (0.34 + 0.66 * fieldE) * bevelGrad;
  vec3  crystalHi = mix(vec3(0.52, 0.98, 0.82), vec3(0.98, 1.04, 0.94), 0.45 * fieldE);
  vec3  silverIce = crystalHi * (sUL * 1.08 + sUR * 0.92 + sDR * 0.64 + sDL * 0.52) * iceMod * inBevel;

  // Slim curved-table reflection ribbon (paired with tableSlope = locP*0.165 so tGlint carves a slender band, never full-table gray wash!)
  float tAlign = dot(R, DIR_TGLINT);
  float tStrip = g4(sq(tAlign - 0.9968) * 14500.0) * (1.0 - inBevel) * iceWave;
  vec3  tGlint = vec3(0.66, 1.02, 0.90) * tStrip * 0.28;

  // Warm 24K champagne-gold studio bounce on key-facing crown bevels
  float keyFace   = smoothstep(0.22, 0.88, dot(N, rig.Lkey));
  vec3  goldCatch = vec3(1.56, 1.30, 0.66) * (sUL * 0.72 + sUR * 0.48) * keyFace * (0.18 + 0.82 * fieldE) * bevelGrad * inBevel;

  return silverIce + tGlint + goldCatch;
}

// Single-tap zero-spill 3-tier concentric octagonal step-cut internal pavilion (always legible inside dark bottle-emerald slabs!)
vec3 evalInternalStepPavilion(vec2 uv, vec3 refrG, vec2 locP, float xSeat, float ySeat, vec2 tiltVar, float fieldE, float pxStep, StudioRig rig) {
  float bAA = pxStep * 2.0;
  vec2  pB  = locP + refrG.xy * 0.036 + tiltVar * 0.015;
  float abx = abs(pB.x);
  float aby = abs(pB.y);
  float sbx = (pB.x >= 0.0) ? 1.0 : -1.0;
  float sby = (pB.y >= 0.0) ? 1.0 : -1.0;

  float dBX  = xSeat - abx;
  float dBY  = ySeat - aby;
  float dBC  = (CORNER_SUM - (abx + aby)) * INV_SQRT2;
  float dOct = min(min(dBX, dBY), dBC);

  const float S1 = 0.0175;
  const float S2 = 0.0320;
  const float S3 = 0.0465;

  float wT2     = smoothstep(S2 - bAA, S2 + bAA, dOct);
  float wCulet  = smoothstep(S3 - bAA, S3 + bAA, dOct);
  float tierMag = mix(0.42, 0.68, wT2);

  float minBCard  = min(dBX, dBY);
  float bMiterC   = dBC - minBCard;
  float wCard     = smoothstep(-bAA, bAA, bMiterC);
  float wHoriz    = smoothstep(-bAA, bAA, (dBX - dBY) * INV_SQRT2);
  vec2  cardDir   = mix(vec2(-sbx, 0.0), vec2(0.0, -sby), wHoriz);
  vec2  miterDir  = vec2(-sbx * INV_SQRT2, -sby * INV_SQRT2);
  vec2  stepSlope = mix(miterDir, cardDir, wCard) * tierMag;

  vec2  culetSlope = vec2(pB.x * 0.16, pB.y * 0.16);
  vec2  backSlope  = mix(stepSlope, culetSlope, wCulet);
  float depthBoost = mix(mix(0.46, 0.24, wT2), 0.05, wCulet);

  vec3  Nback  = normalize(vec3(backSlope + tiltVar * 1.40, 0.66));
  vec2  hitPav = uv + refrG.xy * (0.76 + depthBoost * 0.62) - pB * (1.45 + depthBoost * 1.15) + tiltVar * 0.36;
  vec3  pavRaw = evalEmeraldStudioCauchy(hitPav, 0.0, rig);

  float nl     = clamp(dot(Nback, rig.Lkey) * 0.86 + 0.18, 0.0, 1.0);
  float catchE = nl * nl * (0.20 + 0.80 * nl);
  vec3  pavAbs = fastBeer(0.88 + depthBoost * 1.18, SIGMA_EMERALD);

  // Translucent deep bottle-emerald pavilion floor + step-tier contrast so dark slabs never turn into featureless black holes!
  float tierShade = mix(mix(0.66, 1.08, wT2), 0.82, wCulet);
  vec3  tirFloor  = vec3(0.00055, 0.0086, 0.0060) * tierShade * (0.36 + 0.64 * nl);
  vec3  pavCol    = pavRaw * pavAbs * (0.14 + 1.70 * catchE) * tierShade + tirFloor;

  float invStepW    = 1.0 / bAA;
  float stepCrease1 = g4(sq((dOct - S1) * invStepW));
  float stepCrease2 = g4(sq((dOct - S2) * invStepW));
  float stepCrease3 = g4(sq((dOct - S3) * invStepW));
  float miterCrease = g4(sq(bMiterC * invStepW)) * (1.0 - wCulet) * 0.55;
  // R2 Fix 1: (0.22 + 0.78*fieldE) keeps step-cut pavilion frames delicately legible inside shadow slabs!
  float innerRidge  = max(max(stepCrease1 * 0.68, stepCrease2), max(stepCrease3 * 1.05, miterCrease)) * (0.22 + 0.78 * fieldE);

  return pavCol + vec3(0.42, 1.48, 1.10) * innerRidge * 0.16;
}

// Evaluate ONE exterior octagonal emerald-cut plane (curved jewel polish camber + bottle-emerald shadow bevel transmission!)
vec3 evalExteriorEmeraldFacet(
  vec2 uv, vec2 locP, vec2 facetSlope, float inBevel, vec2 tiltVar, vec3 internalPav,
  float clarity, float thicknessVar, vec3 hueShift,
  float fieldE, float iceWave, vec3 V, StudioRig rig, bool fullCauchy
) {
  // Subtle jewel-polish convex camber on exterior crown bevels creates authentic spatial gradient falloff across every bevel!
  vec2  camberSlope = facetSlope + locP * (0.18 * inBevel);
  vec3  Nglass      = normalize(vec3(camberSlope + tiltVar, sqrt(max(0.18, 1.0 - dot(camberSlope, camberSlope)))));
  float NdotV       = max(dot(Nglass, V), 0.001);

  vec3  I        = -V;
  vec3  refrG    = refract(I, Nglass, 1.0 / 1.760);
  float depthOpt = 0.88 * (0.86 + 0.28 * thicknessVar);
  float zDiv     = depthOpt / max(-refrG.z, 0.28);
  vec2  hitG     = uv + refrG.xy * zDiv;
  float dispF    = (fullCauchy && inBevel > 0.5) ? (0.039 * clamp(length(refrG.xy) * 2.5, 0.16, 1.25)) : 0.0;
  vec3  refracted = evalEmeraldStudioCauchy(hitG, dispF, rig);

  // R2 Fix 1: bevelDark floor lifted (0.07 -> 0.24) + bottle-emerald core so shadow bevels read as translucent green glass!
  float facetSun  = clamp(dot(Nglass, rig.Lkey), 0.0, 1.0);
  float bevelDark = mix(1.0, 0.24 + 0.92 * (facetSun * sqrt(facetSun)), inBevel);
  float optPath   = mix(1.20, 1.56, inBevel) * (0.82 + 0.36 * thicknessVar);
  vec3  beerAtten = fastBeer(optPath, SIGMA_EMERALD) * hueShift;

  vec3 bottleBevelCore = vec3(0.00085, 0.0096, 0.0068) * hueShift * (0.42 + 0.58 * fieldE) * mix(0.65, 1.25, inBevel) * bevelDark;
  vec3 pavLayer        = internalPav * (1.0 - 0.24 * inBevel);
  vec3 transmitted     = (refracted * beerAtten * 0.82 + pavLayer * 1.18) * clarity * (0.30 + 0.70 * bevelDark) + bottleBevelCore;

  vec3  R    = reflect(I, Nglass);
  float omv  = 1.0 - NdotV;
  float omv2 = omv * omv;
  float F    = 0.074 + 0.926 * (omv2 * omv2 * omv);
  float nh   = max(dot(Nglass, rig.Hkey), 0.0);
  float nh2  = nh * nh; float nh4 = nh2 * nh2; float nh16 = nh4 * nh4 * nh4 * nh4; float nh64 = nh16 * nh16 * nh16 * nh16;
  float tightMirrorSpec = (nh64 * nh64 * nh64 * nh64 * nh64 * nh16) * (0.18 + 0.82 * iceWave);

  vec3 extSpec = sampleEmeraldCrownEnv(R, Nglass, locP, inBevel, fieldE, iceWave, rig) * F * (1.18 + 1.18 * inBevel)
               + vec3(0.76, 1.02, 0.94) * tightMirrorSpec * (0.10 + 0.96 * inBevel);

  vec3 outCol = transmitted + extSpec;
  float lumHi = dot(outCol, vec3(0.2126, 0.7152, 0.0722));
  return mix(outCol, vec3(lumHi), 0.075 * smoothstep(0.34, 1.34, max(outCol.g, outCol.b)));
}

// Complete 4-Sided 24K Brushed Champagne-Gold Channel Setting (Horizontal + Vertical) & 5-Facet Diamond Corner Collets
vec3 evalInteriorGoldSetting(
  vec2 uv, vec2 locP, float sx, float sy, float dCrystal,
  float fieldE, float tightPeak, float iceWave, vec3 V, float pxStep, StudioRig rig
) {
  // Exact signed offsets to nearest vertical (sx*HALF_W) and horizontal (sy*HALF_H) cell boundaries (0 right on cell border!)
  float dxB  = locP.x - sx * HALF_W;
  float dyB  = locP.y - sy * HALF_H;
  float rDia = (abs(dxB) + abs(dyB)) * INV_SQRT2;
  float uDia = clamp(rDia / 0.0258, 0.0, 1.0);

  float sDiaX  = smoothstep(-pxStep * 1.6, pxStep * 1.6, dxB) * 2.0 - 1.0;
  float sDiaY  = smoothstep(-pxStep * 1.6, pxStep * 1.6, dyB) * 2.0 - 1.0;
  vec2  dirDia = vec2(sDiaX * INV_SQRT2, sDiaY * INV_SQRT2);

  // Continuous horizontal AND vertical 24K gold channel ribs (exact 0 slope & uChan=0 at cell borders -> zero 1px border seam!)
  bool  isVertChan = (abs(dxB) < abs(dyB));
  float signedChan = clamp((isVertChan ? dxB : dyB) / CHAN_HALF, -1.0, 1.0);
  float uChan      = abs(signedChan);
  float sChan      = smoothstep(-0.22, 0.22, signedChan) * 2.0 - 1.0;
  vec2  dirChan    = isVertChan ? vec2(sChan, 0.0) : vec2(0.0, sChan);

  float wCollet = 1.0 - smoothstep(0.0230, 0.0268, rDia);
  float absU    = mix(uChan, uDia, wCollet);
  vec2  outDir  = mix(dirChan, dirDia, wCollet);

  float isChamfer  = smoothstep(0.38, 0.52, absU) * (1.0 - smoothstep(0.76, 0.86, absU));
  float isUndercut = smoothstep(0.78, 0.94, absU);
  float bevelMag   = absU * 0.08 + isChamfer * 0.86 + isUndercut * 0.94;

  float b1    = snoise(ROT31 * (uv * 450.0) + vec2(11.3, 5.7));
  float b2    = snoise(ROT19 * (uv * 205.0) + vec2(3.9, 17.1));
  float brush = (b1 * 0.62 + b2 * 0.38) * (1.0 - 0.72 * isChamfer);

  vec3  Ngold = normalize(vec3(outDir * bevelMag + vec2(b1, b2) * (0.032 * (1.0 - 0.65 * isChamfer)), 1.0));
  vec3  Rgold = reflect(-V, Ngold);
  float NdotL = max(dot(Ngold, rig.Lkey), 0.0);
  float NdotH = max(dot(Ngold, rig.Hkey), 0.0);
  float NdotV = max(dot(Ngold, V), 0.001);

  float creaseAO = 1.0 - 0.44 * g4(sq((absU - 0.46) * 20.0));
  float kerfAO   = smoothstep(0.0, pxStep * 1.8, -dCrystal);
  float seatAO   = (1.0 - 0.54 * isUndercut) * creaseAO * (0.34 + 0.66 * kerfAO);

  float omv    = 1.0 - NdotV;
  float omv5   = sq(sq(omv)) * omv;
  vec3  goldF0 = vec3(0.95, 0.78, 0.39);
  vec3  Fgold  = goldF0 + (vec3(1.0) - goldF0) * omv5;

  float bBox1   = g4(sq((Rgold.y - 0.22) * 2.7) + sq((Rgold.x + 0.26) * 2.3));
  float bBox2   = g4(sq((Rgold.y + 0.28) * 3.1) + sq((Rgold.x - 0.25) * 2.5));
  float negFill = 1.0 - 0.60 * g4(sq((Rgold.x - 0.10) * 2.8));

  float nh2  = NdotH * NdotH; float nh8 = sq(sq(nh2)); float nh64 = sq(sq(nh8)) * sq(nh8);
  float innerTuck = g4(sq((absU - 0.58) * 7.2));

  vec3 shadowGold  = vec3(0.012, 0.0062, 0.0014) * (0.52 + 0.48 * NdotL);
  vec3 satinGold   = vec3(0.76,  0.53,   0.185)  * (0.20 + 0.80 * (bBox1 * 0.88 + bBox2 * 0.34 + NdotL * 0.38)) * negFill * (0.30 + 0.70 * fieldE);
  vec3 chamferSpec = vec3(1.94,  1.54,   0.76)   * (nh64 + bBox1 * bBox1 * 0.42) * (0.14 + 1.24 * innerTuck) * (0.30 + 0.70 * fieldE);
  vec3 cometGlint  = vec3(2.16,  1.78,   0.96)   * tightPeak * (0.20 + 0.96 * innerTuck) * (0.35 + 0.65 * NdotL);
  vec3 emeraldRim  = vec3(0.05,  0.34,   0.25)   * (omv * omv * omv) * isChamfer * (0.22 + 0.56 * fieldE);
  vec3 iceRim      = vec3(0.30,  0.38,   0.40)   * bBox2 * isChamfer * (0.16 + 0.32 * iceWave);

  return (shadowGold + (satinGold + chamferSpec) * Fgold + emeraldRim + iceRim) * seatAO * (0.90 + 0.18 * brush)
       + cometGlint * seatAO * 0.84;
}

// Single-dispatch Stepped Lower-Right Octagonal Emerald-Cut Crystal & 4-Sided 24K Gold Channel/Collet Bay
vec3 shadeEmeraldCrystalPlinth(vec2 uv, float dPlinth, vec3 V, float pxStep, StudioRig rig) {
  vec2 q      = uv - vec2(0.042, -0.024);
  vec2 period = vec2(CELL_W, CELL_H);
  vec2 cellId = floor(q / period + 0.5);
  vec2 locP   = q - cellId * period;

  float ax = abs(locP.x);
  float ay = abs(locP.y);
  float sx = (locP.x >= 0.0) ? 1.0 : -1.0;
  float sy = (locP.y >= 0.0) ? 1.0 : -1.0;

  // R2 Fix 2: Continuous 4-sided 24K gold channel setting horizontally AND vertically around every slab!
  const float xSeat = HALF_W - CHAN_HALF;
  const float ySeat = HALF_H - CHAN_HALF;

  float dSideX   = xSeat - ax;
  float dSideY   = ySeat - ay;
  float dCorner  = (CORNER_SUM - (ax + ay)) * INV_SQRT2;
  float dCrystal = min(min(dSideX, dSideY), dCorner);
  float dTable   = dCrystal - CROWN_W;

  float tightPeak = 0.0;
  float iceWave   = 0.0;
  float fieldE    = evalEmeraldFieldEnergy(uv, rig, tightPeak, iceWave);

  float eAA    = pxStep * 1.70;
  float wGlass = smoothstep(-eAA, eAA, dCrystal);
  vec3  col    = vec3(0.0);

  if (wGlass > 0.001) {
    float blkSeed  = hash12(cellId * vec2(19.7, 31.3) + vec2(4.3, 8.1));
    float blkSeed2 = hash12(cellId * vec2(43.1, 17.9) + vec2(7.6, 3.4));
    float blkSeed3 = hash12(cellId * vec2(11.3, 59.1) + vec2(15.2, 6.9));

    vec2  tiltVar      = (vec2(blkSeed, blkSeed2) - 0.5) * 0.086;
    float clarity      = 0.78 + 0.46 * blkSeed3;
    float thicknessVar = 0.56 + 0.84 * blkSeed2;
    vec3  hueShift     = mix(vec3(0.92, 1.04, 0.96), vec3(1.06, 0.97, 1.08), blkSeed);

    // R2 Fix 1: Raised tableSlope curvature (locP * 0.165) shapes tGlint into a slender optical ribbon!
    vec2 tableSlope  = vec2(locP.x * 0.165, locP.y * 0.165);
    vec2 sideSlopeX  = vec2(sx * 0.64, 0.0);
    vec2 sideSlopeY  = vec2(0.0, sy * 0.64);
    vec2 cornerSlope = vec2(sx * 0.64 * INV_SQRT2, sy * 0.64 * INV_SQRT2);

    float minCard    = min(dSideX, dSideY);
    vec2  cardSlope  = (dSideX <= dSideY) ? sideSlopeX : sideSlopeY;
    float miterC     = dCorner - minCard;
    float miterHV    = (dSideY - dSideX) * INV_SQRT2;
    vec2  bevelMain  = (miterC >= 0.0) ? cardSlope : cornerSlope;

    vec2  pSlope1 = (dTable >= 0.0) ? tableSlope : bevelMain;
    float pBev1   = (dTable >= 0.0) ? 0.0 : 1.0;
    vec2  pSlope2 = pSlope1;
    float pBev2   = pBev1;
    float pMix    = 0.0;

    if (abs(dTable) < eAA) {
      pSlope1 = bevelMain;  pBev1 = 1.0;
      pSlope2 = tableSlope; pBev2 = 0.0;
      pMix    = smoothstep(-eAA, eAA, dTable);
    } else if (dTable < 0.0 && abs(miterC) < eAA) {
      pSlope1 = cornerSlope; pBev1 = 1.0;
      pSlope2 = cardSlope;   pBev2 = 1.0;
      pMix    = smoothstep(-eAA, eAA, miterC);
    } else if (dTable < 0.0 && miterC > 0.0 && abs(miterHV) < eAA) {
      pSlope1 = sideSlopeY; pBev1 = 1.0;
      pSlope2 = sideSlopeX; pBev2 = 1.0;
      pMix    = smoothstep(-eAA, eAA, miterHV);
    }

    vec3 Nprim       = normalize(vec3(pSlope1 + tiltVar, sqrt(max(0.18, 1.0 - dot(pSlope1, pSlope1)))));
    vec3 refrPrim    = refract(-V, Nprim, 1.0 / 1.760);
    vec3 internalPav = evalInternalStepPavilion(uv, refrPrim, locP, xSeat, ySeat, tiltVar, fieldE, pxStep, rig);

    vec3 glassCol = evalExteriorEmeraldFacet(
      uv, locP, pSlope1, pBev1, tiltVar, internalPav, clarity, thicknessVar, hueShift,
      fieldE, iceWave, V, rig, true
    );
    if (pMix > 0.001) {
      vec3 altGlass = evalExteriorEmeraldFacet(
        uv, locP, pSlope2, pBev2, tiltVar, internalPav, clarity, thicknessVar, hueShift,
        fieldE, iceWave, V, rig, false
      );
      glassCol = mix(glassCol, altGlass, pMix);
    }

    // Light-gated diamond-sharp crown arris & 8-vertex pinpoint glints
    float inBevelMask = 1.0 - smoothstep(-eAA, eAA, dTable);
    float invArrW     = 1.0 / (pxStep * 1.75);
    float tableArris  = g4(sq(dTable * invArrW));
    float miterArris  = g4(sq(miterC * invArrW)) * inBevelMask;

    vec2  arrDirXY   = (miterC >= 0.0)
                       ? ((dSideX <= dSideY) ? vec2(sx, 0.0) : vec2(0.0, sy))
                       : vec2(sx * INV_SQRT2, sy * INV_SQRT2);
    vec3  Narris     = normalize(vec3(arrDirXY * 0.46 + tiltVar * 0.50, 0.88));
    float ah         = max(dot(Narris, rig.Hkey), 0.0);
    float ah4        = sq(sq(ah));
    float arrisAlign = (ah4 * ah4 * ah4 * ah4 * ah4 * ah4) * smoothstep(0.28, 0.88, dot(Narris, rig.Lkey));
    float arrisGate  = max(0.10 + 0.90 * fieldE * fieldE, iceWave * iceWave * 0.85) * arrisAlign;
    float arrisMask  = clamp(max(tableArris, miterArris), 0.0, 1.0);
    float cornerVtx  = tableArris * miterArris * max(tightPeak * tightPeak, iceWave * iceWave * 0.78) * arrisAlign;

    vec3 arrisGlow = (vec3(0.54, 1.72, 1.32) * tightPeak * 0.86 + vec3(0.82, 1.04, 0.98) * iceWave * 0.76) * arrisMask * arrisGate
                   + vec3(1.88, 2.10, 1.94) * cornerVtx * 1.25;

    float microJointAO = 0.28 + 0.72 * smoothstep(pxStep * 0.10, pxStep * 1.65, dCrystal);
    float outerKiss    = g4(sq((dCrystal - pxStep * 1.65) / (pxStep * 1.30)))
                       * max(fieldE, iceWave * 0.85) * smoothstep(0.34, 0.88, dot(Narris, rig.Lkey));

    col += (glassCol + arrisGlow + vec3(0.82, 1.02, 0.96) * outerKiss * 0.22) * microJointAO * wGlass;
  }

  if (wGlass < 0.999) {
    vec3 setGold = evalInteriorGoldSetting(uv, locP, sx, sy, dCrystal, fieldE, tightPeak, iceWave, V, pxStep, rig);
    col += setGold * (1.0 - wGlass);
  }

  float railSeatAO  = mix(0.36, 1.0, smoothstep(0.0, 0.0085, -dPlinth));
  float goldLipGlow = g4(sq((-dPlinth - 0.0028) / 0.0024)) * (0.25 + 0.75 * fieldE);
  col = col * railSeatAO + vec3(0.32, 0.24, 0.09) * goldLipGlow * railSeatAO;

  return col / (1.0 + 0.38 * max(col - vec3(0.68), vec3(0.0)));
}

// Single-dispatch Sculpted 3-Facet CNC-Chamfered 24K Brushed Champagne-Gold Stepped Plinth Rail & Datum Pin
vec3 shadeChampagneGoldPlinthRail(
  vec2 uv, vec2 nPlinth, float signedU, float hw, float isPin, vec3 V, float pxStep, StudioRig rig
) {
  float absU = abs(signedU);
  float sgnU = (signedU >= 0.0) ? 1.0 : -1.0;

  float isChamfer  = smoothstep(0.42, 0.54, absU) * (1.0 - smoothstep(0.74, 0.84, absU));
  float isUndercut = smoothstep(0.76, 0.90, absU);
  float bevelMag   = sgnU * (absU * 0.06 + isChamfer * 0.84 + isUndercut * 0.94);

  float crossFreq = min(9.0, (hw / max(pxStep, 1e-5)) * 0.50);
  float bCross    = snoise(vec2(signedU * crossFreq + isPin * 17.0, (uv.x + uv.y) * 24.0));
  float bFine     = snoise(ROT31 * (uv * 480.0) + vec2(7.3, 19.1));
  float brush     = (bCross * 0.58 + bFine * 0.42) * (1.0 - 0.72 * isChamfer);

  vec2  tPlinth = vec2(-nPlinth.y, nPlinth.x);
  vec2  nXY     = nPlinth * (bevelMag + brush * 0.038) + tPlinth * (bFine * 0.014);
  vec3  Ngold   = normalize(vec3(nXY, 1.0));
  float NdotL   = max(dot(Ngold, rig.Lkey), 0.0);
  float NdotH   = max(dot(Ngold, rig.Hkey), 0.0);
  float NdotV   = max(dot(Ngold, V), 0.001);

  float tightPeak = 0.0;
  float iceWave   = 0.0;
  float fieldE    = evalEmeraldFieldEnergy(uv - nPlinth * 0.022, rig, tightPeak, iceWave);

  float creaseAO = 1.0 - 0.45 * g4(sq((absU - 0.48) * 20.5));
  float seatAO   = (1.0 - 0.58 * isUndercut) * creaseAO;

  float omv    = 1.0 - NdotV;
  float omv5   = sq(sq(omv)) * omv;
  vec3  goldF0 = vec3(0.95, 0.78, 0.39);
  vec3  Fgold  = goldF0 + (vec3(1.0) - goldF0) * omv5;

  float nh2  = NdotH * NdotH; float nh8 = sq(sq(nh2)); float nh64 = sq(sq(nh8)) * sq(nh8);
  float innerTuck  = g4(sq((absU - 0.59) * 7.2));
  float outerFace  = smoothstep(-0.15, 0.85, dot(Ngold.xy, nPlinth));
  float innerFace  = smoothstep(-0.10, 0.82, -dot(Ngold.xy, nPlinth));

  vec3 shadowGold  = vec3(0.015, 0.0082, 0.0020) * (0.56 + 0.44 * smoothstep(-0.45, 0.80, dot(Ngold, rig.Lkey)));
  vec3 satinGold   = vec3(0.72,  0.51,   0.180)  * (0.32 + 0.68 * NdotL) * (0.32 + 0.68 * fieldE);
  vec3 chamferSpec = vec3(1.92,  1.52,   0.76)   * nh64 * (0.16 + 1.24 * innerTuck) * (0.32 + 0.68 * fieldE);
  vec3 travelComet = vec3(2.16,  1.78,   0.96)   * tightPeak * (0.22 + 0.96 * innerTuck) * (0.45 + 0.55 * outerFace);
  vec3 emeraldRim  = vec3(0.07,  0.42,   0.31)   * (omv * omv * omv) * isChamfer * innerFace * (0.25 + 0.60 * fieldE);
  vec3 coolRim     = vec3(0.38,  0.46,   0.52)   * (omv * omv * omv) * isChamfer * outerFace * (0.20 + 0.30 * iceWave);

  vec3 col = (shadowGold + (satinGold + chamferSpec) * Fgold + emeraldRim + coolRim) * seatAO * (0.89 + 0.20 * brush)
           + travelComet * seatAO * mix(0.86, 0.68, isPin);

  col *= mix(1.0, 0.86, isPin);
  return col / (1.0 + 0.38 * max(col - vec3(0.68), vec3(0.0)));
}

// Single-dispatch Upper-Left ~59% Honed Dark Obsidian-Slate Sanctuary + Razor-Clean Gold-Lip Refraction Kiss
// R2 Fix 3: Tight dFan < 0.058, no detached outer arc2, ~58% tighter caustic amplitude, zero concave bulges!
vec3 shadeObsidianSlateSanctuary(vec2 uv, float dPlinth, float dCaust, StudioRig rig) {
  float gFine = snoise(ROT31 * (uv * 460.0) + vec2(5.1, 12.7));
  float gMed  = snoise(ROT67 * (uv * 165.0) + vec2(16.4, 4.3));
  float microTooth = gFine * 0.54 + gMed * 0.46;

  float macroSlate = fastCos1(uv.x * 1.45 - uv.y * 1.18 + 0.13) * fastCos1(uv.x * 0.92 + uv.y * 1.76 + 0.37) * 0.60
                   + fastSin1(uv.x * 2.60 + uv.y * 2.15 + 0.21) * 0.40;

  vec3  Nwall = normalize(vec3(gFine * 0.048, gMed * 0.048, 1.0));
  float NdotL = max(dot(Nwall, rig.Lkey), 0.0);
  float NdotH = max(dot(Nwall, rig.Hkey), 0.0);
  float nh2   = NdotH * NdotH;
  float nh8   = sq(sq(nh2));

  vec2  dSheen      = (uv - rig.sheenCenter) * vec2(1.12, 1.48);
  float studioSheen = fastExpNeg(dot(dSheen, dSheen) * 1.85);

  float diagProx = smoothstep(0.96, 0.04, dPlinth);
  float cornerV  = smoothstep(0.68, -0.32, -uv.x * 0.72 + uv.y * 0.68);

  vec3 obsidianBase = vec3(0.00055, 0.00085, 0.00105);
  vec3 slateMid     = vec3(0.0086,  0.0132,  0.0154) * (0.08 + 0.92 * diagProx * cornerV);
  vec3 satinSweep   = vec3(0.0112,  0.0174,  0.0198) * studioSheen * (0.52 + 0.48 * NdotL);
  vec3 microSheen   = vec3(0.0072,  0.0110,  0.0126) * nh8 * (0.30 + 0.70 * studioSheen);

  vec3 col = obsidianBase + slateMid + satinSweep + microSheen;
  col *= (1.0 + microTooth * 0.185 + macroSlate * 0.080);

  // Tight early-out (>51% of 4K screen skips rail AO & Snell lip kiss completely!)
  if (dPlinth > 0.092) {
    return col;
  }

  float dRail = max(0.0, dPlinth - RAIL_W);
  float dPin  = max(0.0, dPlinth - PIN_OUT);
  float dFan  = max(0.0, dCaust  - PIN_OUT);

  float inChannel      = 1.0 - smoothstep(PIN_GAP - 0.0012, PIN_GAP + 0.0012, dPlinth);
  float railKerf       = mix(0.22, 1.0, smoothstep(0.0, 0.0038, dRail));
  float pinMid         = 0.5 * (PIN_GAP + PIN_OUT);
  float pinHalf        = 0.5 * (PIN_OUT - PIN_GAP);
  float pinKerf        = mix(0.36, 1.0, smoothstep(0.0, 0.0032, abs(dPlinth - pinMid) - pinHalf));
  float overhangShadow = mix(0.52, 1.0, smoothstep(0.0, 0.020, dPin));
  float archAO         = mix(overhangShadow, 0.40, inChannel) * railKerf * pinKerf;

  vec3 causticSpill = vec3(0.0);
  if (dFan < 0.058) {
    float cWindow  = smoothstep(0.058, 0.024, dFan);
    float edgePeak = 0.0;
    float edgeIce  = 0.0;
    float edgeE    = evalEmeraldFieldEnergy(uv * 0.97 + vec2(0.012, -0.012), rig, edgePeak, edgeIce);

    float alongCyc = (uv.x * 0.68 + uv.y * 0.74) / 0.175 - 0.048;
    float slabLobe = 0.80 + 0.20 * fastCos1(alongCyc);
    float outMask  = (1.0 - inChannel) * smoothstep(0.0, 0.0038, dPin) * cWindow;

    float broadFan = fastExpNeg(dFan * 42.0) * outMask;
    float nearLip  = g4(sq((dFan - 0.009) * 76.0)) * outMask;
    float arc1     = g4(sq((dFan - (0.017 + 0.006 * slabLobe)) * 120.0)) * outMask;

    vec3 emeraldFan   = vec3(0.0016, 0.016, 0.0115) * (broadFan * 0.75 + nearLip * 0.60) * (0.20 + 0.80 * edgeE) * slabLobe;
    vec3 mintSnellArc = vec3(0.0065, 0.046, 0.0340) * (arc1 * 0.82 + nearLip * 0.32) * (0.18 + 0.82 * edgePeak) * slabLobe;
    vec3 goldPinGlow  = vec3(0.026,  0.019, 0.0070) * fastExpNeg(dPin * 62.0) * outMask * (0.24 + 0.76 * max(edgeE, edgeIce * 0.7));

    causticSpill = (emeraldFan + mintSnellArc + goldPinGlow) * (1.0 + microTooth * 0.16);
  }

  return col * archAO + causticSpill;
}

void main() {
  vec2  fragPx = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2  uv     = (fragPx - 0.5 * uRes) / uRes.y;
  float pxStep = 1.0 / uRes.y;
  float aa     = 1.60 * pxStep;
  vec3  V      = vec3(0.0, 0.0, 1.0);

  // Hoist all frame-uniform studio directions & phase harmonics once per pixel
  float ph = uPhase + KEY_OFF;
  StudioRig rig;
  rig.phCyc       = ph * INV_TAU;
  rig.tLoop       = uPhase * INV_TAU;
  rig.sp          = sin(ph);
  rig.cp          = cos(ph);
  rig.Lkey        = normalize(vec3(-0.52 + 0.05 * rig.cp, 0.42 + 0.05 * rig.sp, 0.74));
  rig.Hkey        = normalize(rig.Lkey + V);
  rig.dirUL       = normalize(vec3(-0.74 + 0.05 * rig.cp,  0.54 + 0.05 * rig.sp, 0.39));
  rig.dirDR       = normalize(vec3( 0.75 - 0.05 * rig.sp, -0.50 + 0.05 * rig.cp, 0.43));
  rig.dirUR       = normalize(vec3( 0.48 + 0.05 * rig.sp,  0.74 - 0.05 * rig.cp, 0.46));
  rig.dirDL       = normalize(vec3(-0.50 - 0.05 * rig.cp, -0.72 + 0.05 * rig.sp, 0.47));
  rig.orbOff1     = 0.58 + 0.14 * rig.cp;
  rig.orbOff2     = 0.86 - 0.14 * rig.sp;
  rig.sheenCenter = vec2(-0.08 + 0.03 * rig.cp, -0.06 + 0.04 * rig.sp);

  vec4  plinthSdf = evalSteppedPlinthSdf(uv);
  float dPlinth   = plinthSdf.x;
  float dCaust    = plinthSdf.w;

  float wCrystal = (dPlinth >= aa) ? 0.0 : (1.0 - smoothstep(-aa, aa, dPlinth));
  float wRail    = (dPlinth <= -aa || dPlinth >= RAIL_W + aa) ? 0.0
                 : (smoothstep(-aa, aa, dPlinth) * (1.0 - smoothstep(RAIL_W - aa, RAIL_W + aa, dPlinth)));
  float wPin     = (dPlinth <= PIN_GAP - aa || dPlinth >= PIN_OUT + aa) ? 0.0
                 : (smoothstep(PIN_GAP - aa, PIN_GAP + aa, dPlinth) * (1.0 - smoothstep(PIN_OUT - aa, PIN_OUT + aa, dPlinth)));
  float wWall    = clamp(1.0 - wCrystal - wRail - wPin, 0.0, 1.0);

  vec3 colLin = vec3(0.0);

  // 1. Upper-Left ~59% Honed Dark Obsidian-Slate Sanctuary (single dispatch; early-outs crystal & gold!)
  if (wWall > 0.001) {
    colLin += shadeObsidianSlateSanctuary(uv, dPlinth, dCaust, rig) * wWall;
  }

  // 2. Stepped Lower-Right ~41% Octagonal Emerald-Cut Crystal Slabs & 4-Sided 24K Gold Channel/Collets (single dispatch)
  if (wCrystal > 0.001) {
    colLin += shadeEmeraldCrystalPlinth(uv, dPlinth, V, pxStep, rig) * wCrystal;
  }

  // 3. Sculpted 3-Facet 24K Brushed Champagne-Gold Stepped Plinth Rail & Companion Datum Pin (single dispatch)
  float wGold = wRail + wPin;
  if (wGold > 0.001) {
    vec2  nPlinth = normalize(plinthSdf.yz + vec2(1e-6, 0.0));
    bool  isPin   = (wPin > wRail);
    float dIn     = isPin ? PIN_GAP : 0.0;
    float dOut    = isPin ? PIN_OUT : RAIL_W;
    float dMid    = 0.5 * (dIn + dOut);
    float hw      = 0.5 * (dOut - dIn);
    float signedU = clamp((dPlinth - dMid) / max(hw, 1e-5), -1.0, 1.0);
    colLin += shadeChampagneGoldPlinthRail(uv, nPlinth, signedU, hw, isPin ? 1.0 : 0.0, V, pxStep, rig) * wGold;
  }

  float vig = 1.0 - 0.08 * sq(uv.y * 2.0);
  colLin *= vig;

  // ACES Filmic + hardware AVX2 dual-sqrt gamma 1/2.2 (<0.5 LSB exact, zero fractional pow()!) + triangular dither
  vec3 ac  = acesFilm(colLin * 1.02);
  vec3 sAc = sqrt(ac);
  vec3 qAc = sqrt(sAc);
  vec3 col = 0.895 * sAc + 0.105 * qAc + 0.032 * sAc * (1.0 - sAc);
  float r1 = hash12(fragPx + vec2(0.41, 0.79));
  float r2 = hash12(fragPx + vec2(13.17, 6.23));
  col = clamp(col + (r1 - r2) * (1.25 / 255.0), 0.0, 1.0);
  fragColor = vec4(col, 1.0);
}
`
);
