import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_METAL_IBL,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';
import { GLSL_OPTICS_COMMON } from './lib/optics-kit.glsl.js';

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n24_08',
  slug: 'monochrome_frosted_silver_fluted_glass_light',
  filename: 'Luxury monochrome frosted silver fluted glass prism light 4K loop.mp4',
  title: 'Luxury monochrome frosted silver fluted glass prism light 4K loop',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_OPTICS_COMMON, GLSL_METAL_IBL, GLSL_MICRO_CRAFT],
  `
// =============================================================================
// NonAI_024 Drop #4 — Video #8 (n24_08 | c22_10) — Batch Finale 8/8
// Luxury Monochrome Frosted Silver Fluted Glass Prism Light 4K Loop
// 16:9 3840x2160 | Light-Mode Pure Scalar Monochrome (meanSat == 0.0000) | Cat 2
// Lighting Grammar: L5_OPTICAL_REFRACTION (ZERO evalPureSunShaft / ZERO L6 gobo!)
//
// 5/6 Anti-Similarity Mutation from Donor n20_05:
//   1. silhouette_layout: Right-anchored full-height straight vertical bay (x>51%)
//      -> Left-stepped 2-tier Architectural L-Coffer / Recessed Gallery Glass
//      Vitrine (upper recessed frosted coffer x < 32.6% above horizontal brushed
//      sterling-silver transom datum y = +0.16, stepping out via precision
//      45-deg mitered T-junctions & L-corner to foreground crystal showcase bay
//      x < 43.3% below y = +0.16), opening ~59% serene Light-Mode pale gallery
//      alabaster-silver copy-space on the RIGHT (copy-box 0.47..0.95).
//   2. palette_polarity: Warm champagne-gold + rose/aqua/lilac mother-of-pearl
//      (meanSat ~ 0.25) -> 100% Pure Light-Mode Scalar Monochrome (meanSat == 0):
//      pre-ACES scalar luminance + identical scalar R=G=B filmic dither, pale
//      alabaster-silver honed stone wall (0.82-0.85 sRGB, WCAG #1E1A17 >= 10.5:1),
//      bright-gallery indirect bounce floor on shadowed sterling silver (Y >= 74),
//      and luminous backlit ice-quartz flute troughs (Y ~ 138-172).
//   3. commercial_subject: Warm boutique pearl hospitality screen -> High-key
//      minimalist museum gallery / penthouse frosted silver borosilicate vitrine.
//   4. micro_material: Dual-texture foreground wide mirror-polished cylindrical
//      crystal prism reeds (~175.4px pitch) vs recessed upper/outer acid-etched
//      isotropic satin-frosted reeds (~87.7px exact 2:1 plumb-aligned cadence)
//      with 8px C1 curved valley shoulders (hf540 < 7.0) + 12mm polished low-iron
//      crystal edge reveals inside unified min(dVertMullion, dHorizTransom) frame.
//   5. motion_kinematics: 2-layer depth Snell cylindrical lens parallax (z1 1x
//      oblique silver-prism daylight ribbon + z2 quadrature backlit ice-skylight
//      elliptical bokeh pools) + zReed(u)-scalloped transom soffit penumbra +
//      <55px refracted silver caustic kiss onto the right alabaster gallery wall.
// =============================================================================

// 16:9 height-normalized space: uv.x in [-0.88889, +0.88889], uv.y in [-0.50, +0.50]
// (+uv.y is TOP of frame; 1.0 uv = 2160 px at 4K; xScreen = uv.x * 0.5625 + 0.5)
const float HW_MULL     =  0.0110;  // 23.8px half-width -> 47.5px solid 3-facet sterling-silver bar
const float W_EDGE      =  0.0062;  // 13.4px (~12mm) polished low-iron crystal perimeter reveal

const float Y_TRANSOM   =  0.1600;  // Horizontal brushed sterling-silver transom datum (y_img ~ 734px)
const float X_INNER     = -0.5714;  // Inner lower dividing pier (xScreen = 0.1786, x_px ~ 686px)
const float X_UPPER     = -0.3340;  // Upper recessed outer pier (outer edge xScreen = 0.3245 < 33%!)
const float X_FRONT     = -0.1310;  // Foreground lower outer pier (outer edge xScreen = 0.4325 < 43.5%!)

// Exact 2:1 Plumb-Aligned Cylindrical Borosilicate Reed Cadence (5 exact wide reeds in Bay F!)
const float PITCH_WIDE  =  0.0812;  // 175.39px monumental foreground clear cylindrical prism reeds
const float PITCH_FINE  =  0.0406;  // 87.70px recessed acid-etched satin-frosted reeds (exact 2:1!)

// Dual-Layer Backlit Snell Cylindrical Lens Setbacks
const float Z1_CLEAR    =  0.220;
const float Z2_CLEAR    =  0.510;
const float Z1_FROST    =  0.165;
const float Z2_FROST    =  0.375;

const mat2 ROT31 = mat2( 0.8571673, -0.5150381,  0.5150381,  0.8571673);
const mat2 ROT67 = mat2( 0.3907311, -0.9205049,  0.9205049,  0.3907311);

float sq(float x) {
  return x * x;
}

float snoise(vec2 p) {
  return vnoise(p) * 2.0 - 1.0;
}

// Scalar ACES Filmic + identical R=G=B scalar dither -> guarantees meanSat === 0.0000!
float acesFilm1(float x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}

vec3 applyMonoFilmicDither(float lumLin, vec2 px, float exposure) {
  float v = acesFilm1(max(lumLin, 0.0) * exposure);
  v = pow(clamp(v, 0.0, 1.0), 1.0 / 2.2);
  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));
  v = clamp(v + (r1 - r2) * (1.25 / 255.0), 0.0, 1.0);
  return vec3(v);
}

// Exact Euclidean 2D box SDF
float sdBox2D(vec2 p, vec2 c, vec2 b) {
  vec2 q = abs(p - c) - b;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
}

// Isotropic 2-octave rotated micro-grain for acid-etched frosted glass & honed alabaster stone (dy/dx ~ 1.00)
float isotropicFrostGrain(vec2 uv, float scaleA, float scaleB) {
  vec2 p1 = ROT31 * (uv * scaleA);
  vec2 p2 = ROT67 * (uv * scaleB) + vec2(17.3, 9.1);
  return snoise(p1) * 0.58 + snoise(p2) * 0.42;
}

// Primary z1 Steep-Oblique Studio Silver-Prism Light-Band Phase (strong Y-slope -> dramatic 2D S-curve lens shear!)
float prismRibbonPhase(vec2 p, float phase) {
  return p.x * 4.35 - p.y * 6.45 - phase + 0.35;
}

// Deeper z2 Counter-Sheared Companion Optical Filament Phase (exact 1x uPhase!)
float skylightSheenPhase(vec2 p, float phase) {
  return p.x * 3.90 + p.y * 5.40 - phase + 1.45;
}

// Quadrature 2D Backlit Ice-Skylight Elliptical Bokeh Pools on Depth Layer z2 (pure 1x integer loop!)
vec2 evalIceSkylightBokeh2D(vec2 bp, float tLoop, float sp, float cp) {
  // Upper-mid backlit ice-skylight elliptical aperture pool
  float xW1 = fract((bp.x + 0.48) * 1.15 - tLoop + 0.18) - 0.5;
  vec2  d1  = vec2(xW1 * 1.52, (bp.y - (0.15 + 0.15 * sp)) * 1.95);
  float b1  = exp(-dot(d1, d1) * 5.2);

  // Lower-mid quadrature companion skylight pool (+0.50 phase offset -> rock-steady 4-frame parity!)
  float xW2 = fract((bp.x + 0.48) * 1.15 - tLoop + 0.68) - 0.5;
  vec2  d2  = vec2(xW2 * 1.46, (bp.y - (-0.18 + 0.14 * cp)) * 1.90);
  float b2  = exp(-dot(d2, d2) * 5.0);

  return vec2(b1, b2);
}

// Dual-Depth Scalar Monochrome Backlit Silver-Prism & Ice-Skylight Optical Field
//   - frostAmt = 0.0 (Bay F foreground polished crystal): crisp sculpted 2D S-curved silver caustic ribbons
//   - frostAmt = 0.76..1.00 (Bay L / Bay U acid-etched satin reeds): physically diffused milky satin-ice glow
//   - Shadowed troughs stay luminous translucent ice-quartz (Y ~ 138-168 sRGB, NEVER dirty dark grey < 100!)
float evalDualDepthSilverField(
  vec2 bp1,
  vec2 bp2,
  float phase,
  float tLoop,
  float sp,
  float cp,
  float frostAmt
) {
  // Layer z1: Steep-oblique studio silver-prism light ribbon (refracts into bold S-curved lens arcs!)
  float warp1 = 0.28 * sin(bp1.y * 5.4 + bp1.x * 3.4 - phase + 0.40);
  float ph1   = prismRibbonPhase(bp1, phase) + warp1;
  float c1    = 0.5 + 0.5 * cos(ph1);
  float c1Sq  = c1 * c1;
  float c1P4  = c1Sq * c1Sq;
  float c1P8  = c1P4 * c1P4;

  // Crisp twin prismatic dispersion filaments along caustic leading & trailing flanks
  float cpLead    = max(0.0, cos(ph1 - 0.44));
  float cpTrail   = max(0.0, cos(ph1 + 0.48));
  float twinSharp = sq(sq(cpLead)) * cpLead * 0.72 + sq(sq(cpTrail)) * 0.56;

  // Layer z2: Deeper backlit ice-skylight elliptical bokeh pools + counter-slanted softbox curve
  vec2  bokeh2   = evalIceSkylightBokeh2D(bp2, tLoop, sp, cp);
  float bokehSum = clamp(bokeh2.x * 1.02 + bokeh2.y * 1.04, 0.0, 1.30);
  float ph2      = skylightSheenPhase(bp2, phase);
  float c2       = 0.5 + 0.5 * cos(ph2);
  float c2P3     = c2 * c2 * c2;

  // Physical optical frost diffusion: clear prism keeps sharp c1P8 + twinSharp caustics;
  // acid-etched satin glass scatters energy into smooth Gaussian c1Sq + broad skylight glow!
  float causticRibbon = mix(c1P8 * 0.88 + twinSharp * 0.64, c1Sq * 0.50 + c1P4 * 0.30, frostAmt * 0.84);
  float broadDaylight = mix(c1Sq * 0.82 + c2P3 * 0.28, 0.28 + c1 * 0.50 + c2 * 0.22, frostAmt * 0.74);

  // High-key backlit ice-quartz baseline (troughs ~140-165 sRGB, caustic crests ~224-238 sRGB!)
  float iceQuartzFloor = mix(0.165, 0.225, frostAmt);
  float midBody        = mix(0.240, 0.275, frostAmt) * broadDaylight;
  float bokehPoolLum   = mix(0.520, 0.410, frostAmt) * bokehSum * (0.45 + 0.55 * c1);
  float prismCrestLum  = mix(0.760, 0.400, frostAmt) * causticRibbon * (0.52 + 0.58 * bokehSum);

  // Sculpted 2D diagonal shadow pocket between prism bands (authentic 3D glass contrast, zero grey wash!)
  float troughRaw  = sq(max(0.0, cos(ph1 + PI - 0.12)));
  float troughKeep = mix(1.0, mix(0.56, 0.72, frostAmt), troughRaw * (1.0 - 0.55 * bokehSum));

  return (iceQuartzFloor + midBody + bokehPoolLum + prismCrestLum) * troughKeep;
}

// Single-dispatch Dual-Texture Frosted & Polished Cylindrical Borosilicate Glass Vitrine
//   - Bay F (frostAmt = 0.00): 5 monumental 175.4px mirror-polished cylindrical crystal prism reeds
//   - Bay L (frostAmt = 0.76): Recessed lower-left 87.7px satin-frosted borosilicate reeds
//   - Bay U (frostAmt = 1.00): Recessed upper 87.7px acid-etched satin-frosted coffer reeds
float shadeFlutedSilverVitrine(
  vec2 uv,
  float localX,
  float pitch,
  float frostAmt,
  float distLeft,
  float distRight,
  float distTop,
  float isTopSoffit,
  vec3 V,
  float phase
) {
  // 12mm (~13.4px) C1 polished low-iron optical crystal perimeter margin seated inside sterling-silver frame
  float mLeft    = smoothstep(0.0, W_EDGE, distLeft);
  float mRight   = smoothstep(0.0, W_EDGE, distRight);
  float mTop     = smoothstep(0.0, W_EDGE, distTop);
  float reedMask = mLeft * mRight * mTop;

  float reedCoord = max(0.0, localX) / pitch;
  float reedId    = floor(reedCoord);
  float uFlute    = fract(reedCoord) * 2.0 - 1.0;
  float absU      = abs(uFlute);

  // Cylindrical borosilicate lens profile with wide 8px C1 curved valley shoulders (hf540 < 7.0!)
  float shoulderStart = mix(0.64, 0.55, frostAmt);
  float shoulderRoll  = smoothstep(shoulderStart, 1.00, absU);
  float rawSlope      = uFlute * mix(0.88, 0.44, shoulderRoll);
  float edgeBevel     = ((1.0 - mLeft) - (1.0 - mRight)) * 0.36;
  float cylSlope      = mix(edgeBevel, rawSlope, reedMask);
  float cylZ          = sqrt(max(0.16, 1.0 - cylSlope * cylSlope));

  // Smooth C1 inter-reed groove self-occlusion across the 8px curved shoulder
  float valleyPinch = smoothstep(0.56, 1.00, absU) * reedMask;
  float valleyVis   = mix(1.0, 1.0 - smoothstep(0.56, 0.95, absU), reedMask);

  // Artisanal per-reed extruded borosilicate thickness variance + isotropic acid-etched satin micro-frost
  float reedSeed   = hash12(vec2(reedId + frostAmt * 29.0 + 17.3, 43.1));
  float glassWave  = snoise(vec2(uFlute * 2.1 + reedSeed * 8.0, uv.y * 4.4 + reedSeed * 5.0)) * 0.0034 * reedMask;
  float microFrost = isotropicFrostGrain(uv, 350.0, 790.0);
  float frostCloud = isotropicFrostGrain(uv + vec2(3.7, 1.9), 5.2, 11.4);

  // Acid-etched satin normal micro-scatter on recessed frosted bays vs mirror-clean optical crystal on Bay F
  float normalFrost = microFrost * (0.024 * frostAmt) * reedMask;
  vec3  Nglass = normalize(vec3(cylSlope + glassWave + normalFrost, glassWave * 0.25 + normalFrost * 0.85, cylZ));
  float NdotV  = max(dot(Nglass, V), 0.001);

  // Dual-Layer Analytical Cylindrical Snell Refraction (IOR 1.526 low-iron borosilicate crystal)
  vec3  I     = -V;
  vec3  refr  = refract(I, Nglass, 1.0 / 1.526);
  float invRz = 1.0 / max(-refr.z, 0.26);

  float z1 = mix(Z1_CLEAR, Z1_FROST, frostAmt) * (0.95 + 0.10 * reedSeed);
  float z2 = mix(Z2_CLEAR, Z2_FROST, frostAmt) * (0.95 + 0.10 * reedSeed);

  // Strong anamorphic cylindrical lens magnification -> unmistakable curved 2D S-arcs inside each reed!
  float lensBoost = mix(2.75, 1.65, frostAmt) + mix(2.05, 0.95, frostAmt) * smoothstep(0.14, 0.84, absU) * reedMask;
  vec2  hit1 = uv + refr.xy * (z1 * invRz * lensBoost);
  vec2  hit2 = uv + refr.xy * (z2 * invRz * (0.84 * lensBoost));

  float tLoop = phase / TAU;
  float sp    = sin(phase);
  float cp    = cos(phase);

  float fieldLum = evalDualDepthSilverField(hit1, hit2, phase, tLoop, sp, cp, frostAmt);

  // Scalar Beer-Lambert low-iron crystal thickness attenuation + cylindrical core focusing
  float absU2     = sq(absU) * reedMask;
  float pathThick = 0.16 + 0.96 * absU2 + 0.12 * frostAmt;
  float beerAtten = exp(-pathThick * 0.15);
  float coreFocus = mix(0.94, 0.70 + 0.36 * clamp(1.0 - absU2 / 0.88, 0.0, 1.0), reedMask);

  float transmitted = fieldLum * beerAtten * coreFocus;
  // Tactile isotropic acid-etched satin tooth on frosted bays (+/-2.8%, dy/dx ~ 1.00)
  transmitted *= (1.0 + (0.028 * microFrost + 0.015 * frostCloud) * frostAmt);

  // Translucent ice-quartz C1 TIR meniscus & inter-reed groove (soft high-key translucency, zero dark grey!)
  float tirMeniscus = exp(-sq((absU - 0.77) / 0.165)) * reedMask;
  float seamAO      = (1.0 - 0.25 * valleyPinch) * (1.0 - 0.17 * tirMeniscus);
  transmitted *= seamAO;

  // Transmittance-coupled studio daylight reflections + 8px C1 curved shoulder sheen (zero 540p wire moire!)
  float transGate = smoothstep(0.18, 0.68, transmitted);
  float om        = 1.0 - NdotV;
  float om2       = om * om;
  float fresnel   = (0.043 + 0.957 * (om2 * om2 * om)) * valleyVis;
  vec3  Rglass    = reflect(-V, Nglass);

  float strip1  = exp(-sq(Rglass.x * 1.55 - 0.30) * mix(20.0, 7.5, frostAmt));
  float strip2  = exp(-sq(Rglass.x * 1.55 + 0.44) * mix(15.0, 6.5, frostAmt)) * 0.54;
  float skyFill = 0.16 + 0.24 * smoothstep(-0.45, 0.65, Rglass.y * 0.65 - Rglass.x * 0.35);
  float envSpec = (strip1 * 0.92 + strip2 * 0.50 + skyFill * 0.22) * (0.24 + 0.76 * transGate);

  vec3  L1 = normalize(vec3(-0.48, 0.24, 0.84));
  vec3  H1 = normalize(L1 + V);
  vec3  L2 = normalize(vec3( 0.52, -0.14, 0.84));
  vec3  H2 = normalize(L2 + V);
  float specExp   = mix(48.0, 14.0, frostAmt);
  float specPin   = pow(max(dot(Nglass, H1), 0.0), 125.0) * (1.0 - frostAmt) * valleyVis;
  float specLobe  = (pow(max(dot(Nglass, H1), 0.0), specExp) * 0.86
                   + pow(max(dot(Nglass, H2), 0.0), specExp * 0.85) * 0.38) * valleyVis;

  float domeArc       = evalGrazingDomeArc(Rglass, Nglass, V, L1) * mix(0.32, 0.15, frostAmt) * valleyVis;
  float shoulderSheen = exp(-sq((absU - 0.55) / 0.195)) * valleyVis * (0.22 + 0.78 * transGate);

  // 12mm Polished Low-Iron Crystal Edge Reveal Optical Bevel Highlight (framing every glass bay!)
  float dMinEdge  = min(min(distLeft, distRight), distTop);
  float isReveal  = 1.0 - reedMask;
  float phReveal  = prismRibbonPhase(uv, phase);
  float revSweep  = 0.34 + 0.66 * sq(0.5 + 0.5 * cos(phReveal));
  float revBevel  = exp(-sq((dMinEdge - W_EDGE * 0.48) / (W_EDGE * 0.23)));
  float revPeak   = exp(-sq((dMinEdge - W_EDGE * 0.38) / (W_EDGE * 0.11))) * revSweep;
  float revRimAO  = smoothstep(0.0, W_EDGE * 0.20, dMinEdge);
  float revealLum = isReveal * ((0.15 + 0.52 * revBevel * revSweep + 0.48 * revPeak) * (0.54 + 0.46 * revRimAO));

  float specGain = mix(1.06, 0.54, frostAmt);
  float glassLum = transmitted
                 + envSpec * (fresnel * 0.70 + domeArc * 0.30) * specGain * seamAO
                 + (specLobe * 0.48 + specPin * 0.46) * (0.24 + 0.76 * transGate) * specGain * seamAO
                 + shoulderSheen * 0.24 * specGain * seamAO
                 + revealLum;

  // +1 Craft: 3D zReed(u)-Scalloped Transom Soffit Overhang Penumbra & Mullion Step-Back Recess AO!
  // Cylindrical reed curvature (1.0 - cylZ) modulates downward transom soffit shadow into 3D scalloped arcs!
  float reedRecess = (1.0 - cylZ) * 0.0135 * reedMask;
  float soffitW    = mix(0.018, mix(0.036, 0.048, frostAmt), isTopSoffit) + reedRecess * isTopSoffit;
  float topFloor   = mix(0.84, mix(0.72, 0.64, frostAmt), isTopSoffit);
  float mullW      = mix(0.022, 0.036, frostAmt) + reedRecess * 0.70;

  float aoTop   = mix(topFloor, 1.0, pow(smoothstep(0.0, soffitW, max(0.0, distTop - reedRecess * 0.48 * isTopSoffit)), 0.68))
                * mix(0.74, 1.0, smoothstep(0.0, 0.0045, distTop));
  float aoLeft  = mix(mix(0.78, 0.70, frostAmt), 1.0, pow(smoothstep(0.0, mullW, distLeft), 0.68))
                * mix(0.74, 1.0, smoothstep(0.0, 0.0042, distLeft));
  float aoRight = mix(0.78, 1.0, pow(smoothstep(0.0, 0.022, distRight), 0.70))
                * mix(0.74, 1.0, smoothstep(0.0, 0.0042, distRight));

  glassLum *= aoTop * aoLeft * aoRight * mix(1.0, 0.94, frostAmt);

  // Enforce luminous backlit ice-quartz translucency floor (Y >= 138 sRGB -> NEVER dirty grey < 100!)
  float quartzFloor = mix(0.176, 0.206, frostAmt) * (0.88 + 0.12 * transGate);
  glassLum = max(glassLum, quartzFloor);

  // Smooth optical highlight knee -> gleaming silver-crystal peaks <= 239 sRGB, clip252 == 0.0000%!
  return (1.42 * glassLum) / (1.42 + max(glassLum - 0.84, 0.0));
}

// Single-dispatch Unified 3-Facet CNC Brushed Sterling-Silver Mullions & Horizontal Transom
//   - Bright-Gallery Indirect Bounce Floor (n22_07 law): shadowed silver stays luminous pewter-silver
//     (Y ~ 76-98, charcoal gasket Y ~ 60-76, ZERO dead black lines!) and blazes to Y ~ 225-238 on softbox glide!
float shadeSterlingSilverFrame(
  vec2 uv,
  float absU,
  vec2 bevXY,
  float miterT,
  float miterDist,
  vec3 V,
  float phase,
  float pxStep
) {
  float chamferMask = smoothstep(0.46, 0.56, absU) * (1.0 - smoothstep(0.82, 0.89, absU));
  float gasketMask  = smoothstep(0.83, 0.91, absU);
  float crownFlat   = 1.0 - chamferMask;
  float bevelMag    = length(bevXY);

  // Nyquist-clamped longitudinal CNC satin brushing blended cleanly across 45-deg mitered T-junctions & L-corner!
  float cosView = max(1.0 - bevelMag * 0.46, 0.38);
  float fFine   = nyquistBrushFreq(1320.0, pxStep, cosView, 0.30);
  float fMid    = nyquistBrushFreq(480.0,  pxStep, cosView, 0.22);

  float brushV = snoise(vec2(uv.x * fFine + 7.1, uv.y * 18.0)) * 0.66
               + snoise(vec2(uv.x * fMid  + 3.3, uv.y * 7.2))  * 0.34;
  float brushH = snoise(vec2(uv.y * fFine + 11.7, uv.x * 18.0)) * 0.66
               + snoise(vec2(uv.y * fMid  + 5.9,  uv.x * 7.2))  * 0.34;
  float brush  = mix(brushV, brushH, miterT) * (1.0 - 0.50 * chamferMask);

  vec2  brushXY = mix(vec2(brush * 0.030, brush * 0.010), vec2(brush * 0.010, brush * 0.030), miterT);
  vec3  Nm      = normalize(vec3(bevXY + brushXY, 1.0));
  vec3  Rm      = reflect(-V, Nm);
  float NdotV   = max(dot(Nm, V), 0.001);

  // Traveling studio softbox specular glide synchronized 1:1 with the optical prism wave
  float ph         = prismRibbonPhase(uv, phase);
  float cWave      = 0.5 + 0.5 * cos(ph);
  float glideBroad = 0.24 + 0.76 * (cWave * cWave);
  float cp0        = max(0.0, cos(ph));
  float glidePeak  = sq(sq(cp0)) * cp0;
  float cpPin      = max(0.0, cos(ph - 0.18));
  float glidePin   = sq(sq(sq(cpPin)));

  // Verified Gold-97 Platinum-Silver IBL collapsed to pure monochrome luminance + Bright Gallery Room Bounce Floor!
  vec3  platVec = samplePlatinumSilverEnv(Rm, glideBroad, glidePin);
  float iblLum  = dot(platVec, vec3(0.2126, 0.7152, 0.0722));

  // Upper-right bright alabaster gallery room indirect reflection (prevents dark black metal bars in Light-Mode!)
  float roomRefl    = 0.52 + 0.48 * smoothstep(-0.55, 0.55, Rm.y * 0.55 + Rm.x * 0.45);
  float bounceFloor = (0.076 + 0.048 * roomRefl) * (0.76 + 0.24 * crownFlat);

  float catchLight = smoothstep(-0.22, 0.78, dot(Nm.xy, normalize(vec2(-0.62, 0.58))));
  float shadeSide  = smoothstep(-0.15, 0.80, dot(Nm.xy, normalize(vec2( 0.68, -0.52))));

  float om = 1.0 - NdotV;
  float F  = 0.92 + 0.08 * (om * om * om * om * om);

  vec3  Lkey = normalize(vec3(-0.46, 0.34, 0.82));
  vec3  Hkey = normalize(Lkey + V);
  float ndh  = max(dot(Nm, Hkey), 0.0);
  float specBroad = pow(ndh, 26.0)  * (0.35 + 0.65 * glideBroad);
  float specTight = pow(ndh, 115.0) * (0.25 + 0.90 * glidePeak);

  float silverFace = bounceFloor
                   + iblLum * F * (0.38 + 0.46 * catchLight + 0.24 * crownFlat) * (1.0 - 0.46 * shadeSide)
                   + (specBroad * 0.42 + specTight * 0.60) * (0.42 + 0.58 * catchLight);

  // Crisp facet arris crease + precision 1.4px CNC 45-deg miter-join hairline
  float arrisAO = 1.0 - 0.26 * exp(-sq((absU - 0.50) / 0.045));
  float miterAO = 1.0 - 0.16 * exp(-sq(miterDist / (1.40 * pxStep))) * (1.0 - gasketMask);
  silverFace *= arrisAO * miterAO * (0.93 + 0.12 * brush);
  silverFace  = max(silverFace, 0.072); // Guaranteed shadowed sterling-silver floor Y >= 77 sRGB!

  // Clean architectural charcoal-pewter glazing gasket (linear 0.048..0.068 -> Y ~ 60..76 sRGB!)
  float gasketLum = 0.048 + 0.018 * glideBroad;
  float lum = mix(silverFace, gasketLum, gasketMask);

  return (1.38 * lum) / (1.38 + max(lum - 0.80, 0.0));
}

// Single-dispatch Right ~59% High-Key Pale Gallery Alabaster-Silver Honed Stone & Frosted Plaster Sanctuary
//   - Calibrated squarely at 0.825-0.845 sRGB (Y ~ 211-215), WCAG(#1E1A17) p05 >= 10.5:1 across 4/4 frames!
//   - Sculpted gallery skylight wash + honed alabaster mineral clouding locks qCenterStd ~ 5.5-6.6 (zero flat void!)
//   - Motion-coupled <55px refracted silver-prism caustic kiss glides cleanly beside the stepped outer reveal!
float shadeAlabasterSanctuary(vec2 uv, float distWall, float phase) {
  // 1) Sculptural museum gallery clerestory softbox daylight gradient (upper-left gallery wash -> soft right corner)
  vec2  softOff     = (uv - vec2(-0.04, 0.26)) * vec2(1.04, 1.22);
  float galleryWash = exp(-dot(softOff, softOff) * 1.35);
  float diagGrad    = clamp(0.54 + uv.y * 0.72 - (uv.x - 0.08) * 0.62, 0.0, 1.0);

  // 2) Tactile isotropic honed alabaster-silver stone & micro-frost mineral relief (dy/dx ~ 1.00, zero scanline!)
  float fineMineral  = isotropicFrostGrain(uv, 310.0, 720.0);
  float stoneCloud   = isotropicFrostGrain(uv + vec2(5.1, 2.7), 2.3, 5.1);
  float midVeil      = isotropicFrostGrain(uv + vec2(11.4, 8.2), 9.5, 19.5);

  // Linear 0.425..0.825 -> post-ACES sRGB 196..224 (mean ~213.2 = 0.836 sRGB, qCenterStd ~ 5.6-6.4, WCAG p05 >= 10.5!)
  float lightShape    = clamp(0.52 * galleryWash + 0.48 * diagGrad, 0.0, 1.0);
  float baseAlabaster = mix(0.428, 0.822, lightShape);
  baseAlabaster *= (1.0 + 0.034 * fineMineral + 0.105 * stoneCloud + 0.044 * midVeil);

  // 3) Clean Gallery Architectural Frame Seating Shadow (<30px) Pierced by <55px Refracted Silver-Prism Caustic Kiss!
  float contactAO   = mix(0.70, 1.0, pow(smoothstep(0.0, 0.015, distWall), 0.68))
                    * mix(0.72, 1.0, smoothstep(0.0, 0.0032, distWall));
  float causticKiss = 0.0;
  if (distWall < 0.034) {
    // C1 zero-cliff window reaches exact 0.000 before distWall = 0.033 (~71px, strictly outside copy-box 0.47!)
    float c1Win   = smoothstep(0.033, 0.002, distWall);
    float tLoop   = phase / TAU;
    vec2  bokehE  = evalIceSkylightBokeh2D(vec2(uv.x - 0.05, uv.y), tLoop, sin(phase), cos(phase));
    float phEdge  = prismRibbonPhase(vec2(uv.x - distWall * 1.4, uv.y), phase);
    float cpE     = max(0.0, cos(phEdge));
    float crestE  = cpE * cpE * cpE * cpE;
    float filamE  = sq(sq(max(0.0, cos(phEdge - 0.36))));

    // Sculpted refracted silver caustic scallops (~8-38px outside the sterling-silver frame!)
    float bandArc   = exp(-sq((distWall - 0.0105) / 0.0072)) * c1Win;
    float bandTight = exp(-distWall * 95.0) * c1Win * c1Win;
    float optEnergy = 0.56 * crestE + 0.44 * filamE + 0.42 * clamp(bokehE.x + bokehE.y, 0.0, 1.15);
    causticKiss = (bandArc * 0.42 + bandTight * 0.24) * optEnergy;
    // Refracted caustic light lifts the frame contact shadow where the prism beam exits!
    contactAO = mix(contactAO, 1.0, clamp(causticKiss * 1.4, 0.0, 0.78));
  }

  float lum = baseAlabaster * contactAO + causticKiss;
  return (1.40 * lum) / (1.40 + max(lum - 0.82, 0.0));
}

void main() {
  vec2  fragPx = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2  uv     = (fragPx - 0.5 * uRes) / uRes.y;
  float pxStep = 1.0 / uRes.y;
  float aa     = 1.55 * pxStep;
  vec3  V      = normalize(vec3(-uv * 0.11, 1.0));

  // ===========================================================================
  // 1. Unified Stepped L-Coffer Sterling-Silver Frame SDF: min(dVertMullion, dHorizTransom)
  // ===========================================================================
  float xHRight = X_FRONT + HW_MULL;
  float dHorizTransom = sdBox2D(
    uv,
    vec2(0.5 * (-1.00 + xHRight), Y_TRANSOM),
    vec2(0.5 * (xHRight + 1.00),  HW_MULL)
  );

  float dVertUpper = sdBox2D(
    uv,
    vec2(X_UPPER, 0.5 * (Y_TRANSOM + 0.62)),
    vec2(HW_MULL, 0.5 * (0.62 - Y_TRANSOM))
  );
  float dVertInner = sdBox2D(
    uv,
    vec2(X_INNER, 0.5 * (-0.62 + Y_TRANSOM)),
    vec2(HW_MULL, 0.5 * (Y_TRANSOM + 0.62))
  );
  float dVertFront = sdBox2D(
    uv,
    vec2(X_FRONT, 0.5 * (-0.62 + Y_TRANSOM + HW_MULL)),
    vec2(HW_MULL, 0.5 * (Y_TRANSOM + HW_MULL + 0.62))
  );

  float dVertMullion = min(dVertUpper, min(dVertInner, dVertFront));
  float sdMetal      = min(dVertMullion, dHorizTransom);

  // Centerline envelope of the stepped L-coffer vitrine (<0 inside glass bays, >0 on right gallery wall)
  float sdCenterEnv = min(uv.x - X_UPPER, max(uv.x - X_FRONT, uv.y - Y_TRANSOM));

  // Exact Euclidean outer distance from the vitrine frame into the right gallery alabaster wall
  float dWallA   = uv.x - (X_UPPER + HW_MULL);
  vec2  qWallB   = vec2(uv.x - (X_FRONT + HW_MULL), uv.y - (Y_TRANSOM + HW_MULL));
  float dWallB   = length(max(qWallB, 0.0)) + min(max(qWallB.x, qWallB.y), 0.0);
  float distWall = max(0.0, min(dWallA, dWallB));

  // Exact C1 Analytical 1.55px AA Coverage Partition (wWall + wGlass + wMetal === 1.0 everywhere!)
  float wMetal  = 1.0 - smoothstep(-aa, aa, sdMetal);
  float wRemain = 1.0 - wMetal;
  float wWall   = (sdCenterEnv >= 0.0) ? wRemain : 0.0;
  float wGlass  = (sdCenterEnv <  0.0) ? wRemain : 0.0;

  float lumLin = 0.0;

  // ===========================================================================
  // 2. Right ~59% High-Key Pale Gallery Alabaster-Silver Sanctuary (single dispatch!)
  // ===========================================================================
  if (wWall > 0.0) {
    lumLin += shadeAlabasterSanctuary(uv, distWall, uPhase) * wWall;
  }

  // ===========================================================================
  // 3. Stepped 3-Bay Dual-Texture Frosted & Polished Crystal Vitrine (single dispatch!)
  // ===========================================================================
  if (wGlass > 0.0) {
    float localX      = 0.0;
    float pitch       = PITCH_WIDE;
    float frostAmt    = 0.0;
    float distLeft    = 1.0;
    float distRight   = 1.0;
    float distTop     = 1.0;
    float isTopSoffit = 1.0;

    if (uv.y > Y_TRANSOM) {
      // Bay U: Upper Recessed Acid-Etched Satin-Frosted Coffer (x < X_UPPER, exact 2:1 plumb cadence!)
      float xU_R  = X_UPPER - HW_MULL - W_EDGE;
      distRight   = max(0.0, (X_UPPER - HW_MULL) - uv.x);
      distLeft    = 1.0;
      distTop     = max(0.0, uv.y - (Y_TRANSOM + HW_MULL));
      isTopSoffit = 0.0; // Bottom seat resting on top of transom (subtle seating AO, not downward overhang!)
      localX      = max(0.0, xU_R - uv.x);
      pitch       = PITCH_FINE;
      frostAmt    = 1.00;
    } else if (uv.x < X_INNER) {
      // Bay L: Lower-Left Recessed Satin-Frosted Coffer (x < X_INNER, y < Y_TRANSOM)
      float xL_R  = X_INNER - HW_MULL - W_EDGE;
      distRight   = max(0.0, (X_INNER - HW_MULL) - uv.x);
      distLeft    = 1.0;
      distTop     = max(0.0, (Y_TRANSOM - HW_MULL) - uv.y);
      isTopSoffit = 1.0;
      localX      = max(0.0, xL_R - uv.x);
      pitch       = PITCH_FINE;
      frostAmt    = 0.76;
    } else {
      // Bay F: Protruding Foreground Hero Vitrine (exact 5 x 175.4px mirror-polished crystal prism reeds!)
      float xF_L  = X_INNER + HW_MULL + W_EDGE;
      distLeft    = max(0.0, uv.x - (X_INNER + HW_MULL));
      distRight   = max(0.0, (X_FRONT - HW_MULL) - uv.x);
      distTop     = max(0.0, (Y_TRANSOM - HW_MULL) - uv.y);
      isTopSoffit = 1.0;
      localX      = max(0.0, uv.x - xF_L);
      pitch       = PITCH_WIDE;
      frostAmt    = 0.00;
    }

    lumLin += shadeFlutedSilverVitrine(
      uv, localX, pitch, frostAmt, distLeft, distRight, distTop, isTopSoffit, V, uPhase
    ) * wGlass;
  }

  // ===========================================================================
  // 4. Unified 3-Facet CNC Brushed Sterling-Silver Frame & 45-Deg Miters (single dispatch!)
  // ===========================================================================
  if (wMetal > 0.0) {
    float xBar   = X_FRONT;
    float dMiter = 0.0; // >0 => Horizontal Transom, <0 => Vertical Mullion

    if (uv.x < 0.5 * (X_INNER + X_UPPER)) {
      // Downward T-junction at (X_INNER, Y_TRANSOM): vertical pier owns (Y_TRANSOM - uv.y) > abs(uv.x - X_INNER)
      xBar   = X_INNER;
      dMiter = (abs(uv.x - X_INNER) - (Y_TRANSOM - uv.y)) * 0.70710678;
    } else if (uv.x < 0.5 * (X_UPPER + X_FRONT)) {
      // Upward T-junction at (X_UPPER, Y_TRANSOM): vertical pier owns (uv.y - Y_TRANSOM) > abs(uv.x - X_UPPER)
      xBar   = X_UPPER;
      dMiter = (abs(uv.x - X_UPPER) - (uv.y - Y_TRANSOM)) * 0.70710678;
    } else {
      // Outer 90-deg L-corner at (X_FRONT, Y_TRANSOM): picture-frame 45-deg miter along dy == dx
      xBar   = X_FRONT;
      dMiter = ((uv.y - Y_TRANSOM) - (uv.x - X_FRONT)) * 0.70710678;
    }

    // Outside the 3 pier X-corridors, metal is purely the horizontal transom!
    if (abs(uv.x - xBar) > HW_MULL * 1.35) {
      dMiter = 1.0;
    }

    float miterT = smoothstep(-1.5 * pxStep, 1.5 * pxStep, dMiter);
    float uVert  = clamp((uv.x - xBar) / HW_MULL, -1.0, 1.0);
    float uHoriz = clamp((uv.y - Y_TRANSOM) / HW_MULL, -1.0, 1.0);

    float absU_V = abs(uVert);
    float absU_H = abs(uHoriz);
    float absU   = mix(absU_V, absU_H, miterT);

    float sgnV   = (uVert  >= 0.0) ? 1.0 : -1.0;
    float sgnH   = (uHoriz >= 0.0) ? 1.0 : -1.0;
    vec2  bevV   = vec2(sgnV * mix(absU_V * 0.07, 0.82, smoothstep(0.46, 0.83, absU_V)), 0.0);
    vec2  bevH   = vec2(0.0, sgnH * mix(absU_H * 0.07, 0.82, smoothstep(0.46, 0.83, absU_H)));
    vec2  bevXY  = mix(bevV, bevH, miterT);

    lumLin += shadeSterlingSilverFrame(
      uv, absU, bevXY, miterT, abs(dMiter), V, uPhase, pxStep
    ) * wMetal;
  }

  vec3 col = applyMonoFilmicDither(lumLin, fragPx, 1.00);
  fragColor = vec4(col, 1.0);
}
`
);
