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
  id: 'n20_09_smoky_quartz_crystal_bronze_prism',
  title: 'Luxury dark smoky quartz faceted crystal bronze prism wall 4K loop',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_OPTICS_COMMON, GLSL_MICRO_CRAFT],
  `
// =============================================================================
// NonAI_020 Drop #5 Finale (n20_09 | c20_05) — Draft 3 (Gold Calibration)
// Luxury Dark Smoky Quartz Faceted Crystal Bronze Prism Wall 4K Loop
// 16:9 3840x2160 | 24fps | 240f (10.0s) | Dark Luxury Architectural Optics | Cat 8
// Lighting Grammar: L5_OPTICAL_REFRACTION (ZERO L6 window gobo shadow bars!)
//
// Craft Architecture:
//   - Straight 0-deg LEFT architectural bay (~41.8% width) of interlocking
//     elongated hexagonal jewel-cut smoky-quartz crystal prisms (O(1) dual-grid
//     analytic hex tiling, tight hairline optical kiss, color-space edge-only AA).
//   - Calibrated Smoky Quartz Beer-Lambert Volume Absorption (vec3(0.85, 1.48, 3.15)):
//     deep smoky obsidian-espresso core (#080402..#1B0D05, ZERO milky table haze,
//     ZERO ruby/rust cast) -> warm cognac-amber (#9C4510 -> #E69B3E) -> radiant
//     honey-gold (#F7CD7C) internal back-pavilion "Hall of Mirrors" step-facets
//     with single-pass analytical Cauchy RGB dispersion!
//   - Complementary 1.00-cycle sweeping cool platinum-ice (#D6E2F2) mirror-glass
//     studio reflection strips on exterior 38-deg crystal bevels (roughness ~ 0.02,
//     mirror exponents 360..480) -> tight 4-quadrant parity (<= 3.5%) & bold 4/4 motion!
//   - Sculpted 3-facet CNC-chamfered burnished antique-bronze vertical edge rail
//     (~32px) + 20px recessed shadow reveal + 9px companion bronze datum pin
//     (R >> G >> B, zero olive mud, highlight tucked ~5-6px inside chamfer edge).
//   - Uninterrupted ~56% RIGHT fine honed/bead-blasted dark smoked-obsidian
//     espresso-titanium sanctuary (WCAG #FFFFFF p05 >= 14.5:1 AAA 4/4, dy/dx ~ 1.0)
//     kissed along x ~ 0.43..0.52 by a delicate localized amber Snell caustic fan
//     + broad serene dark-studio satin sheen (ZERO L6 gobo shadow bars!).
// =============================================================================

const float KEY_OFF = 0.78539816; // PI/4 -> 4 unmistakably distinct phases across f0/f60/f120/f180!

// Straight 0-deg vertical architectural zones in y-normalized 16:9 space (uv.x in [-0.8889, +0.8889])
const float X_RAIL_L = -0.1460; // Left crystal bay ends cleanly at x_scr = 0.4179 (~41.8% width)
const float X_RAIL_R = -0.1312; // Primary 3-facet antique-bronze vertical rail (~32.0px at 4K)
const float X_PIN_L  = -0.1220; // Recessed 20px architectural shadow reveal channel
const float X_PIN_R  = -0.1178; // Companion 9.1px recessed bronze datum pin (x_scr = 0.4337)

// Elongated hexagonal jewel-cut smoky quartz prism masonry dimensions
const float HEX_W       = 0.1480; // ~320px monumental crystal width pitch
const float HEX_HALF_W  = 0.0740;
const float HEX_H_MID   = 0.2360; // ~510px tall vertical waist
const float HEX_HALF_M  = 0.1180;
const float HEX_H_CAP   = 0.0760; // ~164px 45.8-deg architectural jewel chevron cap
const float HEX_DY      = 0.3120; // Row pitch = HEX_H_MID + HEX_H_CAP (~674px)
const float HEX_BEVEL_W = 0.0285; // ~62px crisp 38-deg exterior crown cut bevel

// Unit outward normal of slanted hex cap edge: normalize(vec2(HEX_H_CAP, HEX_HALF_W))
const vec2  HEX_NCAP    = vec2(0.716471, 0.697617);
const float HEX_CAP_OFF = 0.135338;

const mat2 ROT31 = mat2(0.8571673, -0.5150381, 0.5150381, 0.8571673);
const mat2 ROT67 = mat2(0.3907311, -0.9205049, 0.9205049, 0.3907311);
const mat2 ROT19 = mat2(0.9455186, -0.3255682, 0.3255682, 0.9455186);

float sq(float x) { return x * x; }
float snoise(vec2 p) { return vnoise(p) * 2.0 - 1.0; }

// Crisp studio softbox band response for fractional optical phase f in [0,1)
// ~58% deep dark obsidian negative-fill troughs alternating with sharp cognac-amber & honey-gold caustic blades!
float evalSoftboxBand(float f, out float hotBlade, out float secSlit) {
  float d1 = f - 0.24;
  float mainSoft = smoothstep(0.10, 0.17, f) * (1.0 - smoothstep(0.31, 0.39, f));
  hotBlade = exp(-sq(d1 * 30.0));
  float d2 = f - 0.74;
  secSlit  = smoothstep(0.67, 0.72, f) * (1.0 - smoothstep(0.78, 0.84, f)) * 0.64
           + exp(-sq(d2 * 32.0)) * 0.52;
  return mainSoft * 0.84 + exp(-sq(d1 * 12.5)) * 0.42;
}

// Single-pass orbiting studio optical field with analytical 3-channel Cauchy RGB dispersion!
// Exact 1.00 vertical cycle span -> locked 4-quadrant parity (parityMeanPct <= 3.0%, parityP95Pct <= 5.5%)!
vec3 evalSmokyStudioCauchy(vec2 hitP, float dispF, float ph, float tLoop, float sp, float cp) {
  float curveX = 0.11 * sin(hitP.x * 4.2 + ph);
  float coord  = (hitP.y * 1.00 + hitP.x * 0.48 + curveX) - tLoop + 0.19;

  float hotG, secG, hotR, secR, hotB, secB;
  float fG = fract(coord);
  float mG = evalSoftboxBand(fG, hotG, secG);

  float mR = mG, mB = mG;
  hotR = hotG; secR = secG;
  hotB = hotG; secB = secG;
  if (dispF > 0.001) {
    mR = evalSoftboxBand(fract(coord - dispF), hotR, secR);
    mB = evalSoftboxBand(fract(coord + dispF), hotB, secB);
  }

  // Orbiting 2D studio reflector bokeh pools wrapped cleanly at 1.00 vertical cycle (zero parity drift!)
  float yW1  = fract(hitP.y * 1.00 - tLoop + 0.24) - 0.5;
  float xO1  = hitP.x - (-0.48 + 0.13 * cp);
  float orb1 = exp(-(sq(yW1) * 28.0 + sq(xO1) * 8.0));

  float yW2  = fract(hitP.y * 1.00 - tLoop + 0.74) - 0.5;
  float xO2  = hitP.x - (-0.30 - 0.13 * sp);
  float orb2 = exp(-(sq(yW2) * 32.0 + sq(xO2) * 9.0)) * 0.70;

  // Deep obsidian studio negative-fill flag carving true #080402..#1B0D05 dark smoky quartz contrast!
  float negFlag = 1.0 - 0.90 * exp(-sq((fG - 0.51) * 7.0));

  vec3 mainRGB = vec3(mR, mG, mB);
  vec3 hotRGB  = vec3(hotR, hotG, hotB);
  vec3 secRGB  = vec3(secR, secG, secB);

  // Calibrated true smoky cognac-amber -> golden-honey optical studio radiance (ZERO ruby/reddish cast!)
  vec3 abyssCore  = vec3(0.0004, 0.0002, 0.00007);
  vec3 cognacGlow = vec3(0.46, 0.215, 0.044) * (mainRGB * 0.80 + secRGB * 0.58 + (orb1 * 0.54 + orb2 * 0.44)) * negFlag;
  vec3 honeyBlade = vec3(1.62, 0.96,  0.26)  * (hotRGB * 0.98 + orb1 * orb1 * 0.52 + secRGB * secRGB * 0.44);
  vec3 prismSpark = vec3(2.10, 1.62,  0.86)  * (hotRGB * hotRGB * hotRGB) * 0.52;

  return abyssCore + cognacGlow + honeyBlade + prismSpark;
}

// Lightweight scalar energy of warm cognac field + phase-offset cool platinum-ice reflection sweep
// Both span exact 1.00 vertical cycle -> rock-solid 4-quadrant parity & dramatic 4/4 movement!
float evalSmokyFieldEnergy(vec2 p, float ph, float tLoop, float sp, float cp, out float tightPeak, out float iceWave) {
  float curveX = 0.11 * sin(p.x * 4.2 + ph);
  float cWarm  = (p.y * 1.00 + p.x * 0.48 + curveX) - tLoop + 0.19;
  float f      = fract(cWarm);
  float hotB, secS;
  float mainB  = evalSoftboxBand(f, hotB, secS);
  float yW1    = fract(p.y * 1.00 - tLoop + 0.24) - 0.5;
  float orb1   = exp(-(sq(yW1) * 26.0 + sq(p.x + 0.44 - 0.13 * cp) * 6.5));
  tightPeak    = clamp(hotB + secS * secS * 0.60 + orb1 * orb1 * 0.52, 0.0, 1.0);

  // Complementary sweeping cool platinum-ice overhead studio reflection strip (exact 1.00 vertical cycle, offset by 0.34!)
  float fIce1  = fract((p.y * 1.00 - p.x * 0.36) - tLoop + 0.53);
  float fIce2  = fract((p.y * 1.00 - p.x * 0.36) - tLoop + 0.05);
  iceWave      = clamp(exp(-sq((fIce1 - 0.50) * 6.8)) * 0.95 + exp(-sq((fIce2 - 0.50) * 9.0)) * 0.62, 0.0, 1.0);

  return clamp(max(max(mainB, secS), orb1 * 0.80), 0.0, 1.0);
}

// Razor-sharp cool platinum-ice (#D6E2F2) studio reflection strips on mirror-polished 38-deg crystal bevels!
// Parity-balanced stationary studio reflection rig modulated spatially by 1.00-cycle iceWave & fieldE ->
// ZERO milky table wash, ZERO f120/f180 global brightness jump!
vec3 sampleQuartzFresnelEnv(vec3 R, vec3 N, vec3 Lkey, float inBevel, float fieldE, float iceWave, float sp, float cp) {
  // Subtle micro-shimmer on studio strip angle (+-3 deg) while spatial iceWave sweeps cleanly across bevels!
  vec3 dirIceL  = normalize(vec3(-0.78 + 0.05 * cp,  0.48 + 0.06 * sp, 0.36));
  vec3 dirIceR  = normalize(vec3( 0.76 - 0.05 * sp, -0.46 + 0.06 * cp, 0.42));
  vec3 dirIceU  = normalize(vec3(-0.42 + 0.06 * sp,  0.76 - 0.05 * cp, 0.44));
  vec3 dirIceD  = normalize(vec3( 0.44 - 0.06 * cp, -0.74 + 0.05 * sp, 0.44));

  float sL = exp(-sq(dot(R, dirIceL) - 0.948) * 460.0);
  float sR = exp(-sq(dot(R, dirIceR) - 0.950) * 480.0) * 0.72;
  float sU = exp(-sq(dot(R, dirIceU) - 0.946) * 420.0) * 0.88;
  float sD = exp(-sq(dot(R, dirIceD) - 0.952) * 460.0) * 0.58;

  // Razor-sharp cool platinum-ice (#D6E2F2) reflections strictly on cut exterior bevels (ZERO milky table haze!)
  float iceMod  = 0.14 + 0.86 * iceWave;
  vec3 platIce  = vec3(0.88, 0.96, 1.16) * (sL * 1.18 + sU * 1.02 + sR * 0.74 + sD * 0.62) * iceMod * inBevel;

  // Subtle pinpoint table graze strictly when a hand-tilted crystal table aligns tightly with overhead strip (exp ~ 440!)
  float tAlign  = dot(R, normalize(vec3(-0.14, 0.12, 0.983)));
  float tStrip  = exp(-sq(tAlign - 0.996) * 9000.0) * (1.0 - inBevel) * iceWave;
  vec3  tGlint  = vec3(0.86, 0.94, 1.12) * tStrip * 0.42;

  // Crisp warm champagne-amber catchlight strictly on bevels facing primary studio keycard in warm wave
  float keyFace   = smoothstep(0.24, 0.88, dot(N, Lkey));
  vec3  warmCatch = vec3(1.68, 1.14, 0.48) * (sL * 0.72 + sU * 0.48) * keyFace * fieldE * inBevel;

  return platIce + tGlint + warmCatch;
}

// Fast single-tap internal back-pavilion step-facet ("Hall of Mirrors" inside deep smoky quartz!)
vec3 evalBackPavilionFacet(vec2 uv, vec3 refrG, vec2 backSlope, vec2 tiltVar, vec3 Lkey, float ph, float tLoop, float sp, float cp, float depthBoost) {
  vec3 Nback  = normalize(vec3(backSlope + tiltVar * 1.45, 0.66));
  vec3 Rback  = reflect(refrG, Nback);
  vec2 hitPav = uv + Rback.xy * (0.68 + depthBoost);
  vec3 pavRaw = evalSmokyStudioCauchy(hitPav, 0.015, ph, tLoop, sp, cp);

  // High-contrast angular facet ignition: opposing internal keel/step facets split cleanly into dark obsidian vs cognac-gold!
  float nl     = clamp(dot(Nback, Lkey) * 0.78 + 0.24, 0.0, 1.0);
  float catchE = nl * nl * (0.28 + 0.72 * nl);
  // Calibrated Smoky Quartz Beer-Lambert absorption (true warm cognac-gold -> deep espresso, ZERO ruby/red cast!)
  vec3  pavAbs = evalBeerLambert(0.95 + depthBoost * 1.15, vec3(0.85, 1.48, 3.15));
  return pavRaw * pavAbs * (0.10 + 1.62 * catchE);
}

// Evaluate ONE pure unblended exterior cut-quartz planar facet (allowBackAA=false on 2nd exterior AA tap -> zero 2x2 spill!)
vec3 evalPureSmokyQuartzPlane(
  vec2 uv, vec2 facetSlope, float inBevel, vec2 locP, vec2 tiltVar,
  float clarity, float thicknessVar, vec3 hueShift, float blkSeed2,
  float fieldE, float iceWave, vec3 Lkey, vec3 V, float ph, float tLoop, float sp, float cp, float pxStep, bool allowBackAA
) {
  vec3  Nglass = normalize(vec3(facetSlope + tiltVar, sqrt(max(0.18, 1.0 - dot(facetSlope, facetSlope)))));
  float NdotV  = max(dot(Nglass, V), 0.001);

  // High-dispersion smoky lead-quartz refraction (IOR G = 1.66) + single-pass analytical Cauchy dispersion!
  vec3  I        = -V;
  vec3  refrG    = refract(I, Nglass, 1.0 / 1.660);
  float depthOpt = 0.88 * (0.86 + 0.28 * thicknessVar);
  float zDiv     = depthOpt / max(-refrG.z, 0.28);
  vec2  hitG     = uv + refrG.xy * zDiv;
  float dispF    = (0.013 + 0.024 * inBevel) * clamp(length(refrG.xy) * 2.4, 0.15, 1.2);
  vec3  refracted = evalSmokyStudioCauchy(hitG, dispF, ph, tLoop, sp, cp);

  // INTERNAL ELONGATED-HEXAGONAL BACK-PAVILION STEP-FACETS ("Hall of Mirrors", 1-tap fast path + conditional crease AA!)
  float bAA      = pxStep * 2.0;
  vec2  pBack    = locP + refrG.xy * 0.030 + tiltVar * 0.014;
  float abx      = abs(pBack.x);
  float aby      = abs(pBack.y);
  float sbx      = (pBack.x >= 0.0) ? 1.0 : -1.0;
  float sby      = (pBack.y >= 0.0) ? 1.0 : -1.0;

  float bSide    = max(0.0, HEX_HALF_W - abx);
  float bCap     = max(0.0, HEX_CAP_OFF - dot(vec2(abx, aby), HEX_NCAP));
  float bMiter   = bCap - bSide;
  float dBStep   = min(bSide, bCap) - HEX_BEVEL_W * 1.44;

  // Steep opposing internal keel & pavilion step-facets for dramatic dark-obsidian vs cognac-gold jewel contrast!
  vec2 sKeelL    = vec2(-0.66, 0.20 * (blkSeed2 - 0.5));
  vec2 sKeelR    = vec2( 0.66, -0.20 * (blkSeed2 - 0.5));
  vec2 sStepSide = vec2(-sbx * 0.84, 0.0);
  vec2 sStepCap  = vec2(-sbx * HEX_NCAP.x * 0.84, -sby * HEX_NCAP.y * 0.84);

  vec2  bSlope1  = (dBStep < 0.0) ? ((bMiter >= 0.0) ? sStepSide : sStepCap) : ((pBack.x >= 0.0) ? sKeelR : sKeelL);
  float bBoost1  = (dBStep < 0.0) ? 0.30 : 0.0;
  vec2  bSlope2  = bSlope1;
  float bBoost2  = bBoost1;
  float bMix     = 0.0;

  if (allowBackAA) {
    if (abs(dBStep) < bAA) {
      bSlope1 = (bMiter >= 0.0) ? sStepSide : sStepCap;
      bBoost1 = 0.30;
      bSlope2 = (pBack.x >= 0.0) ? sKeelR : sKeelL;
      bBoost2 = 0.0;
      bMix    = smoothstep(-bAA, bAA, dBStep);
    } else if (dBStep < 0.0 && abs(bMiter) < bAA) {
      bSlope1 = sStepCap;  bBoost1 = 0.30;
      bSlope2 = sStepSide; bBoost2 = 0.30;
      bMix    = smoothstep(-bAA, bAA, bMiter);
    } else if (dBStep >= 0.0 && abs(pBack.x) < bAA) {
      bSlope1 = sKeelL; bBoost1 = 0.0;
      bSlope2 = sKeelR; bBoost2 = 0.0;
      bMix    = smoothstep(-bAA, bAA, pBack.x);
    }
  }

  vec3 pavBase = evalBackPavilionFacet(uv, refrG, bSlope1, tiltVar, Lkey, ph, tLoop, sp, cp, bBoost1);
  if (allowBackAA && bMix > 0.001) {
    vec3 pavAlt = evalBackPavilionFacet(uv, refrG, bSlope2, tiltVar, Lkey, ph, tLoop, sp, cp, bBoost2);
    pavBase = mix(pavBase, pavAlt, bMix);
  }

  // Crisp internal step-facet & keel ridge optical flash strictly in lit caustic zones (C1 smooth at keel tips!)
  float keelFade   = smoothstep(-pxStep * 1.5, pxStep * 3.5, dBStep);
  float innerRidge = max(exp(-sq(dBStep / (pxStep * 2.0))), exp(-sq(abx / (pxStep * 2.0))) * keelFade * 0.80)
                   * (1.0 - inBevel) * (fieldE * fieldE);
  vec3 internalPav = pavBase * (1.0 - 0.34 * inBevel)
                   + vec3(1.38, 0.92, 0.38) * innerRidge * 0.18;

  // Calibrated Deep Smoky-Quartz Beer-Lambert Absorption (#080402..#1B0D05 -> #9C4510 -> #E69B3E -> #F7CD7C!)
  float facetSun  = clamp(dot(Nglass, Lkey), 0.0, 1.0);
  float bevelDark = mix(1.0, 0.07 + 1.08 * (facetSun * sqrt(facetSun)), inBevel);
  float optPath   = mix(1.22, 1.66, inBevel) * (0.80 + 0.38 * thicknessVar);
  vec3  beerAtten = evalBeerLambert(optPath, vec3(0.85, 1.48, 3.15)) * hueShift;

  // Pure dark smoky obsidian-espresso absorption floor (ZERO milky crystal table haze, ZERO red rust!)
  vec3 smokyCore   = vec3(0.0014, 0.00065, 0.00022) * hueShift * (0.20 + 0.80 * fieldE) * bevelDark;
  vec3 transmitted = (refracted * beerAtten * 0.82 + internalPav * 1.18) * clarity * (0.20 + 0.80 * bevelDark) + smokyCore;

  // Razor-sharp cool platinum-ice Fresnel exterior reflections (F0 = 0.062, mirror exponents 360..480!)
  vec3  R      = reflect(I, Nglass);
  vec3  Hkey   = normalize(Lkey + V);
  float omv    = 1.0 - NdotV;
  float omv2   = omv * omv;
  float F      = 0.062 + 0.938 * (omv2 * omv2 * omv);
  float nh     = max(dot(Nglass, Hkey), 0.0);
  float nh2    = nh * nh; float nh4 = nh2 * nh2; float nh16 = nh4 * nh4 * nh4 * nh4; float nh64 = nh16 * nh16 * nh16 * nh16;
  float tightMirrorSpec = (nh64 * nh64 * nh64 * nh64 * nh64 * nh16) * (0.25 + 0.75 * iceWave); // ~nh^336!
  vec3  extSpec         = sampleQuartzFresnelEnv(R, Nglass, Lkey, inBevel, fieldE, iceWave, sp, cp) * F * (1.35 + 1.35 * inBevel)
                        + vec3(0.90, 0.97, 1.15) * tightMirrorSpec * (0.14 + 1.10 * inBevel);

  return transmitted + extSpec;
}

// Single-dispatch Elongated Hexagonal Step-Cut Smoky Quartz Crystal Masonry Bay (LEFT ~41.8%)
vec3 shadeSmokyQuartzCrystalBay(vec2 uv, vec3 Lkey, vec3 V, float ph, float tLoop, float sp, float cp, float pxStep) {
  vec2 q      = vec2(X_RAIL_L - uv.x + HEX_HALF_W, uv.y + 0.06);
  vec2 period = vec2(HEX_W, 2.0 * HEX_DY);

  // Exact O(1) dual-grid elongated hexagon containment test
  vec2  idA    = floor(q / period + 0.5);
  vec2  pA     = q - idA * period;
  float dEdgeA = min(HEX_HALF_W - abs(pA.x), HEX_CAP_OFF - dot(abs(pA), HEX_NCAP));

  vec2  idB    = floor((q - 0.5 * period) / period + 0.5);
  vec2  pB     = q - (idB + 0.5) * period;
  float dEdgeB = min(HEX_HALF_W - abs(pB.x), HEX_CAP_OFF - dot(abs(pB), HEX_NCAP));

  bool useA   = (dEdgeA >= dEdgeB);
  vec2 locP   = useA ? pA : pB;
  locP.x      = -locP.x;
  vec2 cellId = useA ? (idA * 2.0) : (idB * 2.0 + vec2(1.0, 1.0));

  float ax = abs(locP.x);
  float ay = abs(locP.y);
  float sx = (locP.x >= 0.0) ? 1.0 : -1.0;
  float sy = (locP.y >= 0.0) ? 1.0 : -1.0;

  float dSide     = HEX_HALF_W - ax;
  float dCap      = HEX_CAP_OFF - dot(vec2(ax, ay), HEX_NCAP);
  float dEdge     = min(dSide, dCap);
  float miterDiff = dCap - dSide;
  float dTable    = dEdge - HEX_BEVEL_W;

  // Per-crystal artisanal variation (+-2.6 deg handset normal tilt, smoky clarity & cognac depth variance)
  float blkSeed  = hash12(cellId * vec2(17.3, 29.7) + vec2(3.1, 7.4));
  float blkSeed2 = hash12(cellId * vec2(41.9, 13.1) + vec2(9.2, 5.7));
  float blkSeed3 = hash12(cellId * vec2( 7.7, 53.3) + vec2(19.4, 2.1));

  vec2  tiltVar      = (vec2(blkSeed, blkSeed2) - 0.5) * 0.096;
  float clarity      = 0.72 + 0.56 * blkSeed3;
  float thicknessVar = 0.55 + 0.90 * blkSeed2;
  vec3  hueShift     = mix(vec3(1.05, 0.98, 0.90), vec3(0.95, 1.02, 1.08), blkSeed);

  float tightPeak = 0.0;
  float iceWave   = 0.0;
  float fieldE    = evalSmokyFieldEnergy(uv, ph, tLoop, sp, cp, tightPeak, iceWave);

  // Pure unblended exterior crystal planar slopes (color-space edge-only AA -> zero zippering!)
  vec2 tableSlope = vec2(locP.x * 0.075, locP.y * 0.042);
  vec2 sideSlope  = vec2(sx * 0.64, 0.0);
  vec2 capSlope   = vec2(sx * HEX_NCAP.x * 0.64, sy * HEX_NCAP.y * 0.64);
  vec2 capSlopeL  = vec2(-HEX_NCAP.x * 0.64, sy * HEX_NCAP.y * 0.64);
  vec2 capSlopeR  = vec2( HEX_NCAP.x * 0.64, sy * HEX_NCAP.y * 0.64);

  float eAA     = pxStep * 1.65;
  vec2  pSlope1 = (dTable >= 0.0) ? tableSlope : ((miterDiff >= 0.0) ? sideSlope : capSlope);
  float pBev1   = (dTable >= 0.0) ? 0.0 : 1.0;
  vec2  pSlope2 = pSlope1;
  float pBev2   = pBev1;
  float pMix    = 0.0;

  if (abs(dTable) < eAA) {
    pSlope1 = (miterDiff >= 0.0) ? sideSlope : capSlope;
    pBev1   = 1.0;
    pSlope2 = tableSlope;
    pBev2   = 0.0;
    pMix    = smoothstep(-eAA, eAA, dTable);
  } else if (dTable < 0.0 && abs(miterDiff) < eAA) {
    pSlope1 = capSlope;  pBev1 = 1.0;
    pSlope2 = sideSlope; pBev2 = 1.0;
    pMix    = smoothstep(-eAA, eAA, miterDiff);
  } else if (dTable < 0.0 && miterDiff < 0.0 && ax < eAA) {
    pSlope1 = capSlopeL; pBev1 = 1.0;
    pSlope2 = capSlopeR; pBev2 = 1.0;
    pMix    = smoothstep(-eAA, eAA, locP.x);
  }

  vec3 baseCol = evalPureSmokyQuartzPlane(
    uv, pSlope1, pBev1, locP, tiltVar, clarity, thicknessVar, hueShift, blkSeed2, fieldE, iceWave, Lkey, V, ph, tLoop, sp, cp, pxStep, true
  );
  if (pMix > 0.001) {
    vec3 altCol = evalPureSmokyQuartzPlane(
      uv, pSlope2, pBev2, locP, tiltVar, clarity, thicknessVar, hueShift, blkSeed2, fieldE, iceWave, Lkey, V, ph, tLoop, sp, cp, pxStep, false
    );
    baseCol = mix(baseCol, altCol, pMix);
  }

  // STRICTLY LIGHT-GATED CRYSTAL ARRIS & VERTEX NEEDLE GLINTS (ZERO glowing wireframe outlines in dark troughs!)
  float inBevelMask = 1.0 - smoothstep(-eAA, eAA, dTable);
  float invArrW     = 1.0 / (pxStep * 1.80);
  float tableArris  = exp(-sq(dTable * invArrW));
  float miterArris  = exp(-sq(miterDiff * invArrW)) * inBevelMask;
  float tipArris    = exp(-sq(ax * invArrW)) * inBevelMask * (1.0 - smoothstep(-eAA, eAA, miterDiff));

  vec2  arrDirXY = (tableArris >= max(miterArris, tipArris))
                   ? ((miterDiff >= 0.0) ? vec2(sx, 0.0) : vec2(sx * HEX_NCAP.x, sy * HEX_NCAP.y))
                   : ((miterArris >= tipArris) ? normalize(vec2(sx, sy * 0.72)) : vec2(0.0, sy));
  vec3  Narris     = normalize(vec3(arrDirXY * 0.48 + tiltVar * 0.55, 0.87));
  vec3  Hkey       = normalize(Lkey + V);
  float ah         = max(dot(Narris, Hkey), 0.0);
  float ah4        = sq(sq(ah));
  float arrisAlign = (ah4 * ah4 * ah4 * ah4 * ah4 * ah4) * smoothstep(0.32, 0.88, dot(Narris, Lkey));
  float arrisGate  = max(fieldE * fieldE, iceWave * iceWave * 0.85) * arrisAlign;
  float arrisMask  = clamp(max(tableArris, max(miterArris, tipArris)), 0.0, 1.0);

  float cornerVtx  = tableArris * max(miterArris, tipArris) * max(tightPeak * tightPeak, iceWave * iceWave * 0.75) * arrisAlign;
  vec3  arrisGlow  = (vec3(1.88, 1.32, 0.54) * tightPeak * 0.85 + vec3(0.88, 0.96, 1.18) * iceWave * 0.78) * arrisMask * arrisGate
                   + vec3(2.15, 1.88, 1.48) * cornerVtx * 1.25;

  // Razor-fitted crystal-to-crystal optical kiss (~1.6px tight hairline TIR contact, ZERO thick dark mortar seams!)
  float microJointAO = 0.22 + 0.78 * smoothstep(pxStep * 0.12, pxStep * 1.65, dEdge);
  float outerKiss    = exp(-sq((dEdge - pxStep * 1.7) / (pxStep * 1.35))) * max(fieldE, iceWave * 0.85) * smoothstep(0.36, 0.88, dot(Narris, Lkey));

  // Crisp architectural glazing contact AO where crystal bay seats cleanly into vertical antique-bronze rail
  float dRailSeat  = max(0.0, X_RAIL_L - uv.x);
  float railSeatAO = mix(0.42, 1.0, smoothstep(0.0, 0.0075, dRailSeat));

  vec3 col = baseCol * microJointAO * railSeatAO
           + (arrisGlow + vec3(0.88, 0.96, 1.14) * outerKiss * 0.26) * microJointAO * railSeatAO;
  return col / (1.0 + 0.36 * max(col - vec3(0.70), vec3(0.0)));
}

// Single-dispatch Sculpted 3-Facet CNC-Chamfered Burnished Antique-Bronze Vertical Rail & Datum Pin
// Oil-rubbed statuary bronze (R >> G >> B, ZERO olive mud!), specular peak tucked ~5-6px inside chamfer edge!
vec3 shadeBronzeArchitecturalRail(
  vec2 uv, float signedU, float xRef, float isPin,
  vec3 Lkey, vec3 V, float ph, float tLoop, float sp, float cp, float pxStep
) {
  float absU = abs(signedU);
  float sgnU = (signedU >= 0.0) ? 1.0 : -1.0;

  float isChamfer  = smoothstep(0.42, 0.54, absU) * (1.0 - smoothstep(0.74, 0.84, absU));
  float isUndercut = smoothstep(0.76, 0.90, absU);
  float bevelMag   = sgnU * (absU * 0.06 + isChamfer * 0.84 + isUndercut * 0.94);

  // Nyquist-safe vertical CNC anisotropic satin brushing strictly on flat center crest
  float cosView = max(1.0 - abs(bevelMag) * 0.46, 0.38);
  float fFineX  = nyquistBrushFreq(1580.0, pxStep, cosView, 0.34);
  float fMidX   = nyquistBrushFreq(580.0,  pxStep, cosView, 0.25);
  float b1 = snoise(vec2(uv.x * fFineX + xRef * 37.0, uv.y * 22.0));
  float b2 = snoise(vec2(uv.x * fMidX  + xRef * 19.0, uv.y * 9.0));
  float brush = (b1 * 0.64 + b2 * 0.36) * (1.0 - 0.72 * isChamfer);

  vec3  Nbronze = normalize(vec3(bevelMag + brush * 0.040, brush * 0.014, 1.0));
  vec3  H       = normalize(Lkey + V);
  float NdotL   = max(dot(Nbronze, Lkey), 0.0);
  float NdotH   = max(dot(Nbronze, H), 0.0);
  float NdotV   = max(dot(Nbronze, V), 0.001);

  float tightPeak = 0.0;
  float iceWave   = 0.0;
  float fieldE    = evalSmokyFieldEnergy(vec2(X_RAIL_L - 0.02, uv.y), ph, tLoop, sp, cp, tightPeak, iceWave);

  float creaseAO = 1.0 - 0.46 * exp(-sq((absU - 0.48) * 20.8));
  float seatAO   = (1.0 - 0.58 * isUndercut) * creaseAO;

  // Oil-rubbed burnished antique bronze (R >> G >> B -> ZERO olive/greenish shadow mud!)
  float omv      = 1.0 - NdotV;
  float omv5     = sq(sq(omv)) * omv;
  vec3  bronzeF0 = vec3(0.86, 0.54, 0.24);
  vec3  Fbronze  = bronzeF0 + (vec3(1.0) - bronzeF0) * omv5;

  float nh2  = NdotH * NdotH; float nh8 = sq(sq(nh2)); float nh64 = sq(sq(nh8)) * sq(nh8);
  vec3 shadowUmber  = vec3(0.015, 0.0066, 0.0020) * (0.56 + 0.44 * smoothstep(-0.45, 0.80, dot(Nbronze, Lkey)));
  vec3 satinBronze  = vec3(0.46, 0.235, 0.084) * (0.34 + 0.66 * NdotL) * (0.32 + 0.68 * fieldE);
  float innerTuck   = exp(-sq((absU - 0.60) * 7.2));
  vec3 chamferSpec  = vec3(1.54, 0.96, 0.40) * nh64 * (0.16 + 1.24 * innerTuck) * (0.32 + 0.68 * fieldE);
  vec3 travelGlint  = vec3(1.98, 1.38, 0.66) * tightPeak * (0.22 + 0.96 * innerTuck) * (0.48 + 0.52 * smoothstep(-0.1, 0.85, -Nbronze.x));
  vec3 coolRim      = vec3(0.42, 0.48, 0.58) * (omv * omv * omv) * isChamfer * smoothstep(0.1, 0.8, Nbronze.x) * (0.22 + 0.32 * iceWave);

  vec3 col = (shadowUmber + (satinBronze + chamferSpec) * Fbronze + coolRim) * seatAO * (0.88 + 0.22 * brush)
           + travelGlint * seatAO * mix(0.86, 0.68, isPin);

  col *= mix(1.0, 0.86, isPin);
  return col / (1.0 + 0.38 * max(col - vec3(0.70), vec3(0.0)));
}

// Single-dispatch Uninterrupted ~56% RIGHT Honed / Bead-Blasted Dark Smoked-Obsidian Espresso-Titanium Sanctuary
// Crisp 1:1 4K isotropic mineral tooth (dy/dx ~ 1.00, Nyquist-safe at 540p, ZERO L6 gobo shadow bars!)
// Kissed along x ~ 0.43..0.52 by a sculpted localized warm amber-gold Snell caustic fan from the crystal pier!
vec3 shadeHonedTitaniumSanctuary(vec2 uv, vec3 Lkey, vec3 V, float ph, float tLoop, float sp, float cp) {
  // 1) Crisp 1:1 4K fine honed / bead-blasted dark smoked-espresso titanium micro-tooth (Nyquist-safe at 540p!)
  float gFine = snoise(ROT31 * (uv * 490.0) + vec2(4.7, 11.3));
  float gSpec = snoise(ROT19 * (uv * 255.0) + vec2(9.2, 21.7));
  float gMed  = snoise(ROT67 * (uv * 125.0) + vec2(17.1, 3.9));
  float microTooth = gFine * 0.30 + gSpec * 0.42 + gMed * 0.28;

  // Subtle architectural anodized patina depth
  float macroPatina = snoise(ROT31 * (uv * 3.4) + vec2(2.3, 6.1)) * 0.58
                    + snoise(ROT67 * (uv * 7.2) + vec2(13.5, 4.2)) * 0.42;

  vec3  Nwall = normalize(vec3(gFine * 0.046 + gMed * 0.022, gSpec * 0.046 - gMed * 0.020, 1.0));
  vec3  Hkey  = normalize(Lkey + V);
  float NdotL = max(dot(Nwall, Lkey), 0.0);
  float NdotH = max(dot(Nwall, Hkey), 0.0);
  float nh2   = NdotH * NdotH;
  float nh8   = sq(sq(nh2));

  // 2) Broad, calm dark-studio satin sheen orbiting symmetrically around y=0 inside right sanctuary (parity-locked!)
  vec2  sheenCenter = vec2(0.22 + 0.04 * cp, 0.24 * sp);
  vec2  dSheen      = (uv - sheenCenter) * vec2(1.04, 1.50);
  float studioSheen = exp(-dot(dSheen, dSheen) * 1.55);

  // Sculpted natural editorial luminance gradient (rich dark obsidian-espresso left-to-right falloff -> qCenterStd ~ 5.5!)
  float horizDepth  = smoothstep(0.92, -0.14, uv.x);
  float vertGrace   = 0.80 + 0.20 * exp(-sq(uv.y * 1.90));

  // Rich dark smoked-obsidian espresso-titanium PBR base (WCAG #FFFFFF p05 >= 14.5:1 AAA 4/4!)
  vec3 obsidianBase = vec3(0.0020, 0.0016, 0.0014);
  vec3 honedMid     = vec3(0.0098, 0.0074, 0.0058) * (0.28 + 0.72 * horizDepth) * vertGrace;
  vec3 satinSweep   = vec3(0.0156, 0.0112, 0.0080) * studioSheen * (0.55 + 0.45 * NdotL);
  vec3 microSheen   = vec3(0.0115, 0.0090, 0.0072) * nh8 * (0.36 + 0.64 * studioSheen);

  vec3 col = obsidianBase + honedMid + satinSweep + microSheen;
  col *= (1.0 + microTooth * 0.175 + macroPatina * 0.065);

  // 3) PHYSICALLY-MOTIVATED LOCALIZED WARM AMBER-GOLD SNELL CAUSTIC FAN & CONTACT SHADOW (x ~ 0.43..0.52!)
  float dRail = max(0.0, uv.x - X_RAIL_R);
  float dPin  = max(0.0, uv.x - X_PIN_R);

  float inChannel      = 1.0 - smoothstep(X_PIN_L - 0.001, X_PIN_L + 0.001, uv.x);
  float railKerf       = mix(0.22, 1.0, smoothstep(0.0, 0.0038, dRail));
  float pinKerf        = mix(0.36, 1.0, smoothstep(0.0, 0.0032, abs(uv.x - 0.5 * (X_PIN_L + X_PIN_R)) - 0.5 * (X_PIN_R - X_PIN_L)));
  float overhangShadow = mix(0.54, 1.0, smoothstep(0.0, 0.020, dPin));
  float archAO         = mix(overhangShadow, 0.42, inChannel) * railKerf * pinKerf;

  vec3 causticSpill = vec3(0.0);
  if (dRail < 0.26) {
    float edgePeak = 0.0;
    float edgeIce  = 0.0;
    float edgeE    = evalSmokyFieldEnergy(vec2(X_RAIL_L - 0.018, uv.y - dRail * 0.22), ph, tLoop, sp, cp, edgePeak, edgeIce);

    // Sculpted feathery refracted Snell caustic fan from the rightmost faceted smoky-quartz prisms
    float hexLobe  = 0.58 + 0.42 * cos((uv.y + 0.06) * (TAU / HEX_DY) - 0.28);
    float outMask  = (1.0 - inChannel) * smoothstep(0.0, 0.0045, dPin);
    float broadFan = exp(-dPin * 12.2) * outMask;
    float nearLip  = exp(-sq((dPin - 0.015) * 36.0)) * outMask;
    // Delicate refracted prismatic twin-arc filaments hugging the shadow lip (unmistakable optical glass refraction!)
    float arc1     = exp(-sq((dPin - (0.024 + 0.018 * hexLobe)) * 74.0)) * outMask;
    float arc2     = exp(-sq((dPin - (0.052 + 0.016 * (1.0 - hexLobe))) * 50.0)) * outMask * 0.56;

    vec3 warmCognacFan = vec3(0.044, 0.020,  0.0045) * (broadFan * 0.84 + nearLip * 0.68) * (0.24 + 0.76 * edgeE) * hexLobe;
    vec3 goldSnellArc  = vec3(0.128, 0.068,  0.0175) * (arc1 * 0.84 + arc2 * 0.54 + nearLip * 0.40) * (0.24 + 0.76 * edgePeak) * hexLobe;
    vec3 coolPinBounce = vec3(0.016, 0.019,  0.026)  * exp(-dPin * 46.0) * outMask * (0.24 + 0.76 * edgeIce);

    causticSpill = (warmCognacFan + goldSnellArc + coolPinBounce) * (1.0 + microTooth * 0.18);
  }

  col = col * archAO + causticSpill;
  return col;
}

void main() {
  vec2  fragPx = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2  uv     = (fragPx - 0.5 * uRes) / uRes.y;
  float pxStep = 1.0 / uRes.y;
  float aa     = 1.55 * pxStep;
  vec3  V      = vec3(0.0, 0.0, 1.0);

  // Parity-locked studio keycard with subtle living breath while 1.00-cycle optical waves sweep across crystal bay!
  float ph    = uPhase + KEY_OFF;
  float tLoop = uPhase / TAU;
  float sp    = sin(ph);
  float cp    = cos(ph);
  vec3  Lkey  = normalize(vec3(-0.54 + 0.05 * cp, 0.38 + 0.06 * sp, 0.75));

  // Analytical 1.55px AA coverage weights with strict right-wall early-out (>56% of 4K frame skips crystal math!)
  float wCrystal = 1.0 - smoothstep(X_RAIL_L - aa, X_RAIL_L + aa, uv.x);
  float wRail    = smoothstep(X_RAIL_L - aa, X_RAIL_L + aa, uv.x) * (1.0 - smoothstep(X_RAIL_R - aa, X_RAIL_R + aa, uv.x));
  float wPin     = smoothstep(X_PIN_L  - aa, X_PIN_L  + aa, uv.x) * (1.0 - smoothstep(X_PIN_R  - aa, X_PIN_R  + aa, uv.x));
  float wWall    = clamp(1.0 - wCrystal - wRail - wPin, 0.0, 1.0);

  vec3 colLin = vec3(0.0);

  // 1. LEFT ~41.8% Elongated Hexagonal Step-Cut Smoky Quartz Crystal Bay (single dispatch)
  if (wCrystal > 0.001) {
    colLin += shadeSmokyQuartzCrystalBay(uv, Lkey, V, ph, tLoop, sp, cp, pxStep) * wCrystal;
  }

  // 2. Sculpted 3-Facet Burnished Antique-Bronze Vertical Rail & Companion Datum Pin (single dispatch)
  float wBronze = wRail + wPin;
  if (wBronze > 0.001) {
    bool  isPin   = (wPin > wRail);
    float xL      = isPin ? X_PIN_L  : X_RAIL_L;
    float xR      = isPin ? X_PIN_R  : X_RAIL_R;
    float xMid    = 0.5 * (xL + xR);
    float hw      = 0.5 * (xR - xL);
    float signedU = clamp((uv.x - xMid) / max(hw, 1e-5), -1.0, 1.0);
    colLin += shadeBronzeArchitecturalRail(uv, signedU, xMid, isPin ? 1.0 : 0.0, Lkey, V, ph, tLoop, sp, cp, pxStep) * wBronze;
  }

  // 3. RIGHT ~56% Honed Smoked-Obsidian Espresso-Titanium Sanctuary + Localized Snell Caustic Fan (single dispatch)
  if (wWall > 0.001) {
    colLin += shadeHonedTitaniumSanctuary(uv, Lkey, V, ph, tLoop, sp, cp) * wWall;
  }

  float vig = 1.0 - 0.09 * sq(uv.y * 2.0);
  colLin *= vig;

  vec3 col = applyFilmicDither(colLin, fragPx, 1.02);
  fragColor = vec4(col, 1.0);
}
`
);
