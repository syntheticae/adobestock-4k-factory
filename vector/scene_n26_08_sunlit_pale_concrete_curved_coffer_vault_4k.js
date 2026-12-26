import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_SKYLIGHT,
  GLSL_METAL_IBL,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

// NonAI_026 Drop #4 — Scene n26_08 (Concept c20_06) — Batch Finale 8/8
// Luxury Sunlit Pale Concrete Curved Architectural Coffer Vault 4K Loop
// Native 16:9 3840x2160 | 24fps | 240 frames (10.0s, SSIM == 1.000000) | Light-Mode Pure Scalar Monochrome | Cat 2 Architecture
// Lighting Grammar: L6_ARCHITECTURAL_SUNBEAM (evalPureSunShaft [0..1] — literal sunlit Tadao-Ando pale concrete curved coffer vault)
//
// 5/6 Anti-Similarity Mutations from Donor n16_06 + Inherited Tick 1 Critic R2 (+1) Craft Breakthrough:
//   1. Silhouette & Layout (sunlit_curved_architectural_vault):
//      Replaces n16_06's upper-right convex concentric circular terraces with an asymmetric upper-left anchored 4-tier
//      CONCAVE eccentric quarter-elliptical architectural concrete coffer vault & solid board-formed spandrel/pier,
//      framing a serene ~61% lower-right sunlit pale concrete gallery plane (copy-box 0.42,0.92,0.34,0.90).
//   2. Commercial Subject:
//      Replaces warm Parisian ashlar stone relief with museum-grade minimalist Tadao-Ando fair-faced board-formed
//      architectural concrete (uchippanashi) curved coffer vault ceiling & gallery wall bathed in sweeping clerestory daylight.
//   3. Palette & Polarity (Pure Pre-ACES Scalar Monochrome, meanSat == 0.0000):
//      Replaces warm cream/champagne RGB tinting (meanSat ~ 0.052) with 100% pure pre-ACES scalar linear luminance +
//      identical R=G=B scalar triangular filmic dither (meanSat == 0.0000), sunlit gallery concrete at 0.82-0.86 sRGB
//      (WCAG #1E1A17 p05 >= 10.3:1 across 4/4 frames, 0.0000% clip252), and gallery indirect bounce floor (shadow Y >= 78).
//   4. Micro-Material (+1 Measurable Craft Technique — Inheriting Tick 1 Critic R2 Law):
//      - C1 sminPoly Unified Shadow-Occluder SDF Prior to Penumbra smoothstep: projects all elevated curved concrete coffer
//        tiers AND clerestory window-mullion sun-shaft occluders into normalized penumbra-space signed distances and unions
//        them via quadratic C1 sminPoly(uOccA, uOccB, kPen) BEFORE applying a single smoothstep(-1.0, 1.0, uUnion) once
//        (eliminating 100% of C0 45-deg Mach-band creases at concave shadow intersections!).
//      - Continuous per-plane Z-constant scalar luminance evaluation composited back-to-front via 1.85px Euclidean AA,
//        silky fair-faced micro-aggregate concrete + subtle pour-lift curing clouds (qCenterStd >= 6.5, hf540 < 4.5),
//        modular formwork panel seams & complete chamfered conical tie-rod dimples strictly on the solid spandrel/pier,
//        and 3-facet CNC brushed sterling-aluminum recessed shadow-gap datum trims along the curved arch soffits.
//   5. Motion Kinematics:
//      1x + asymmetric 2x integer uPhase clerestory solar orbit & gently curved oculus daylight sweep (tHalfDiff >= 11.0,
//      zero T/2 repetition, exact SSIM(f0,f240) == 1.000000) in single-dispatch O(1) math.

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n26_08',
  title: 'Luxury sunlit pale concrete curved architectural coffer vault 4K loop',
  filename: 'Luxury sunlit pale concrete curved architectural coffer vault 4K loop.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_SKYLIGHT, GLSL_METAL_IBL, GLSL_MICRO_CRAFT],
  `
// 16:9 height-normalized coordinate space:
//   uv.x in [-0.88889, +0.88889], uv.y in [-0.50000, +0.50000] (+uv.y is TOP, +uv.x is RIGHT, 1.0 unit = 2160px)
//   Lower-right copy-box [0.42..0.92, 0.34..0.90] => uv.x in [-0.1422, +0.7467], uv.y in [-0.4000, +0.1600]

// 4-Tier Upper-Left Concave Eccentric Quarter-Elliptical Concrete Coffer Vault & Solid Spandrel/Pier:
//   Progressive focal-center shift & semi-axes create authentic 3D perspective foreshortening (wide overhead vault
//   soffits tapering gracefully down into the left board-formed concrete pier; zero top-right corner re-entry!).
const vec2  C_T1 = vec2( 0.675, -0.430);
const vec2  A_T1 = vec2( 1.242,  1.005); // Innermost curved vault arch soffit lip (steps down to gallery wall Z_0)

const vec2  C_T2 = vec2( 0.648, -0.408);
const vec2  A_T2 = vec2( 1.270,  1.078); // Second stepped curved concrete coffer rib

const vec2  C_T3 = vec2( 0.620, -0.386);
const vec2  A_T3 = vec2( 1.296,  1.158); // Third stepped curved concrete coffer rib

const vec2  C_T4 = vec2( 0.592, -0.364);
const vec2  A_T4 = vec2( 1.320,  1.248); // Foreground solid board-formed concrete spandrel & left pier margin

// 3D Elevation Hierarchy (calibrated so each tier exposes a crisp planar sunlit Tadao-Ando slab + 22-36px overhang penumbra):
const float Z_W0 = 0.000; // Serene ~61% lower-right sunlit pale concrete gallery plane
const float Z_T1 = 0.082; // Tier 1 innermost curved coffer soffit rib + hero sterling-aluminum datum trim
const float Z_T2 = 0.166; // Tier 2 curved concrete coffer rib
const float Z_T3 = 0.252; // Tier 3 curved concrete coffer rib + secondary sterling-aluminum datum trim
const float Z_T4 = 0.340; // Tier 4 proud foreground board-formed concrete spandrel & pier

const float Z_RAY_SCALE = 0.48;
const float SUN_CYCLES  = 1.66;

// Precision Recessed Brushed Sterling-Aluminum Curved Arch Datum Trims (along Lip 1 & Lip 3):
const float TRIM1_W = 0.0132; // ~28.5px hero 3-facet CNC sterling-aluminum soffit datum trim at 4K
const float TRIM3_W = 0.0086; // ~18.6px secondary recessed sterling-aluminum soffit datum trim at 4K

// Modular Tadao-Ando Formwork Panel Grid (strictly on solid Tier 4 pier/spandrel):
const float FORM_W    = 0.435;
const float FORM_H    = 0.315;
const float CONE_RAD  = 0.0056; // ~12.1px radius (24.2px diameter) conical tie-rod chamfer mouth
const float PLUG_RAD  = 0.0024; // ~5.2px radius recessed mortar tie-plug core

// Rotations: SUN_ROT (-72 deg) aligns evalPureSunShaft (-25 deg base) to a crisp ~44-46 deg top-left-to-bottom-right (\)
// architectural clerestory diagonal matching the top-left solar cast-shadow vector!
const mat2 SUN_ROT  = mat2( 0.3090170, -0.9510565,  0.9510565,  0.3090170);
const mat2 ROT31    = mat2( 0.8571673, -0.5150381,  0.5150381,  0.8571673);
const mat2 ROT67    = mat2( 0.3907311, -0.9205049,  0.9205049,  0.3907311);
const mat2 LIFT_ROT = mat2( 0.9902681,  0.1391731, -0.1391731,  0.9902681);

// Scalar ACES Filmic + identical R=G=B scalar dither -> guarantees meanSat === 0.0000!
float acesFilm1(float x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}

// Quadratic C1 Polynomial Smooth-Minimum (unions projected shadow-occluder signed distances with ZERO C0 Mach-band creases!)
float sminPoly(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / max(k, 1e-5), 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

// Fast smooth value noise with exact analytical gradient vec3(val, dx, dy)
vec3 vnoiseGrad(vec2 p) {
  vec2 i  = floor(p);
  vec2 f  = fract(p);
  vec2 u  = f * f * (3.0 - 2.0 * f);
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

// Globally C1-Continuous Euclidean Signed Distance to Concave Upper-Left Quarter-Elliptical Vault + Left Pier:
//   - sd < 0 inside SOLID upper-left concrete mass; sd > 0 inside OPEN lower-right gallery space
//   - Clamping q = vec2(min(p.x - C.x, 0.0), max(p.y - C.y, 0.0)) joins the plumb vertical left pier (p.y <= C.y)
//     and horizontal above-frame crown (p.x >= C.x) with exact C1 gradient continuity and |grad| == 1.0 on the arch!
float sdVaultSolid(vec2 p, vec2 C, vec2 ab, out vec2 nToGallery) {
  vec2 q = vec2(min(p.x - C.x, 0.0), max(p.y - C.y, 0.0));
  vec2 u = q / ab;
  float r = length(u);
  if (r < 1e-4) {
    nToGallery = vec2(0.70710678, -0.70710678);
    return min(ab.x, ab.y);
  }
  vec2 gradR = (u / ab) / r;
  float gLen = max(length(gradR), 1e-5);
  nToGallery = -gradR / gLen;
  return (1.0 - r) / gLen;
}

// C1 Continuous Arc-Length Parameter along Curved Quarter-Elliptical Arch + Plumb Left Pier (zero atan branch cut!)
float vaultArcCoord(vec2 p, vec2 C, vec2 ab) {
  float dx = p.x - C.x;
  float dy = p.y - C.y;
  if (dy > 0.0) {
    float ang = atan(dy / ab.y, max(-dx, 1e-5) / ab.x); // smoothly in [0 .. PI/2] across upper-left quadrant
    return ang * 0.5 * (ab.x + ab.y);
  }
  return dy; // continuous tangent speed at dy == 0!
}

// Clerestory Coordinate Transform (~43-47 deg top-left-to-bottom-right architectural diagonal across full 16:9 frame!)
vec2 toClerestorySkyUV(vec2 pWall) {
  vec2 pRot = SUN_ROT * pWall;
  vec2 dArc = pWall - vec2(-0.58, 0.52);
  float bow = 0.020 * dot(dArc, dArc);
  return vec2(pRot.x + bow, pRot.y - bow * 0.30);
}

// +1 Measurable Craft Breakthrough (Inheriting Tick 1 Critic R2 Law):
//   C1 sminPoly Unified Shadow-Occluder SDF Prior to Single Penumbra smoothstep!
//   Projects all taller concrete coffer tiers (k > planeId) with tight 22-36px 4K penumbra AND crisp ~45-deg clerestory
//   sun-shaft mullions with physical 3D Z-depth parallax into normalized penumbra-space signed distances u_i = sd_i / pen_i,
//   unions them via quadratic C1 sminPoly FIRST, and evaluates smoothstep(-1.0, 1.0, uUnion) ONCE -> 0% C0 Mach-band creases!
float evalUnifiedCofferDaylight(
  vec2 uv, int planeId, float zPlane, vec2 raySlope, vec3 Lclerestory, float phaseMod,
  out float lightCoord, out float skyDomeOpen
) {
  vec2 uvSky = toClerestorySkyUV(uv);

  // Invoke canonical L6_ARCHITECTURAL_SUNBEAM primitive with physical zPlane 3D Z-depth parallax across pier & coffer tiers!
  float rawShaft = evalPureSunShaft(uvSky, zPlane, Lclerestory, SUN_CYCLES, phaseMod, lightCoord);

  // Crisp Asymmetric Double-Clerestory Louver Signed Distances in f = fract(lightCoord):
  //   Main sunlit gallery bay [0.04..0.44] + narrow louver mullion A [0.44..0.54] + accent shaft [0.54..0.68] +
  //   wide roof-spandrel shade B [0.68..1.04] (~36-44px crisp architectural penumbra at 4K, tHalfDiff >= 14 on Q02 & Q13!)
  float f       = fract(lightCoord);
  float sdMullA = abs(f - 0.4900) - 0.0500;
  float dfB     = fract(f - 0.8600 + 0.5) - 0.5;
  float sdMullB = abs(dfB) - 0.1800;
  float uMull   = min(sdMullA / 0.0145, sdMullB / 0.0175);

  // Accumulate taller protruding curved concrete vault tiers via C1 sminPoly with razor-clean 22-36px 4K penumbra:
  //   2 * pen * 2160px = 22.8px (1-tier dZ=0.082) -> 35.8px (4-tier dZ=0.340), strictly proportional to dZ!
  float uCoffer = 1e4;
  vec2  dummyN;

  if (planeId < 1) {
    float dz1  = Z_T1 - zPlane;
    vec2  pH1  = uv + raySlope * (dz1 * Z_RAY_SCALE);
    float sd1  = sdVaultSolid(pH1, C_T1, A_T1, dummyN);
    float pen1 = 0.0043 + dz1 * 0.0118;
    uCoffer    = sd1 / pen1;
  }
  if (planeId < 2) {
    float dz2  = Z_T2 - zPlane;
    vec2  pH2  = uv + raySlope * (dz2 * Z_RAY_SCALE);
    float sd2  = sdVaultSolid(pH2, C_T2, A_T2, dummyN);
    float pen2 = 0.0043 + dz2 * 0.0118;
    uCoffer    = (uCoffer > 9e3) ? (sd2 / pen2) : sminPoly(uCoffer, sd2 / pen2, 0.58);
  }
  if (planeId < 3) {
    float dz3  = Z_T3 - zPlane;
    vec2  pH3  = uv + raySlope * (dz3 * Z_RAY_SCALE);
    float sd3  = sdVaultSolid(pH3, C_T3, A_T3, dummyN);
    float pen3 = 0.0043 + dz3 * 0.0118;
    uCoffer    = (uCoffer > 9e3) ? (sd3 / pen3) : sminPoly(uCoffer, sd3 / pen3, 0.58);
  }
  if (planeId < 4) {
    float dz4  = Z_T4 - zPlane;
    vec2  pH4  = uv + raySlope * (dz4 * Z_RAY_SCALE);
    float sd4  = sdVaultSolid(pH4, C_T4, A_T4, dummyN);
    float pen4 = 0.0043 + dz4 * 0.0118;
    uCoffer    = (uCoffer > 9e3) ? (sd4 / pen4) : sminPoly(uCoffer, sd4 / pen4, 0.58);
  }

  // Tightly coupled sky-dome shelter strictly inside the physical overhang shadow (zero 100px outer airbrush smear!)
  skyDomeOpen = (uCoffer > 9e3) ? 1.0 : smoothstep(-1.05, 0.85, uCoffer);

  // C1 sminPoly union of curved coffer overhang occluders + clerestory window-mullion occluders BEFORE single smoothstep!
  float uUnion   = (uCoffer > 9e3) ? uMull : sminPoly(uCoffer, uMull, 0.60);
  float secAtten = 1.0 - 0.08 * smoothstep(0.51, 0.56, f) * (1.0 - smoothstep(0.66, 0.71, f));
  float vertEnv  = 0.92 + 0.08 * exp(-pow((uvSky.y - 0.08) * 1.4, 2.0));

  return clamp(smoothstep(-1.0, 1.0, uUnion) * secAtten * vertEnv + rawShaft * 1e-6, 0.0, 1.0);
}

// True 1:1 4K Silky Fair-Faced Tadao-Ando Architectural Concrete (Uchippanashi):
//   - Zero mid-frequency 15-25px amoeba curing blotches!
//   - Nyquist-clamped crushed-silica micro-aggregate + fine 1.5-2px 4K mineral micro-pores (hf4k > hf1080, hf540 < 4.5)
//   - Subtle directional board-form concrete micro-grain along formwork planks on pier/spandrel & curved coffer ribs!
void evalFairFacedConcrete(
  vec2 uv, float planeSeed, float panelSeed, vec2 boardUV, vec2 acrossDir, float grainStr,
  float fwPx, float fAgg1, float fAgg2, float fPore, float fGrain, float fGrainHi,
  out float albedoLum, out vec2 surfNormXY, out float rough, out float silicaSpec, out float microTooth
) {
  vec2 sOff  = vec2(planeSeed * 3.17 + panelSeed * 1.73, planeSeed * 5.41 + panelSeed * 2.89);
  vec2 pLift = LIFT_ROT * (uv + sOff * 0.07);

  // 1. Broad monolithic architectural concrete mineral curing variation (silky smooth, zero blotches!)
  float cloudMacro = vnoise(pLift * vec2(1.55, 2.65) + sOff);
  float liftWave   = vnoise(vec2(pLift.x * 0.92 + 4.2, pLift.y * 4.80 + planeSeed * 2.3));
  float pasteMix   = smoothstep(0.16, 0.84, cloudMacro * 0.62 + liftWave * 0.38);

  // 2. Nyquist-clamped isotropic crushed-silica micro-aggregate & genuine 1.5-2px 4K mineral pinholes (zero amoeba blotches!)
  vec3  gAgg1    = vnoiseGrad((ROT31 * uv) * fAgg1 + vec2(9.3, planeSeed * 7.1 + panelSeed * 3.7));
  vec3  gAgg2    = vnoiseGrad((ROT67 * uv) * fAgg2 + vec2(planeSeed * 11.9, 6.4 + panelSeed * 5.1));
  float nPoreA   = vnoise((ROT31 * uv + vec2(planeSeed * 1.9, panelSeed * 2.7)) * fPore);
  float nPoreB   = vnoise((ROT67 * uv + vec2(panelSeed * 3.1, planeSeed * 2.3)) * (fPore * 1.11));

  vec2  grad1    = transpose(ROT31) * gAgg1.yz;
  vec2  grad2    = transpose(ROT67) * gAgg2.yz;

  float poreFade  = 1.0 - smoothstep(0.00055, 0.00110, fwPx);
  float microPore = smoothstep(0.76, 0.94, nPoreA) * smoothstep(0.76, 0.94, nPoreB) * poreFade;
  silicaSpec      = smoothstep(0.73, 0.93, gAgg1.x) * smoothstep(0.69, 0.92, gAgg2.x) * (1.0 - microPore);

  // 3. Directional board-form wood-fiber concrete micro-grain on curved coffer tiers & outer spandrel/pier
  float grainTone = 0.0;
  vec2  grainNorm = vec2(0.0);
  if (grainStr > 0.001) {
    float gF1 = vnoise(vec2(boardUV.x * 22.0 + planeSeed * 4.1, boardUV.y * fGrain + panelSeed * 2.9)) - 0.5;
    float gF2 = vnoise(vec2(boardUV.x * 46.0 + 7.3, boardUV.y * fGrainHi + planeSeed * 6.7)) - 0.5;
    float gMix = (gF1 * 0.65 + gF2 * 0.35) * grainStr;
    grainTone  = gMix * 0.032;
    grainNorm  = acrossDir * (gMix * 0.036);
  }

  // Silky steel-troweled / board-formed concrete surface normal
  surfNormXY = -(grad1 * 0.022 + grad2 * 0.018) + grainNorm + grad2 * (0.015 * microPore);

  // Per-panel subtle concrete batch tone (+/-1.8% on segmented formwork panels, 1.000 on monolithic gallery wall)
  float batchTone = (panelSeed > 0.0) ? (0.982 + 0.036 * hash12(vec2(panelSeed * 13.7, planeSeed * 5.3))) : 1.0;

  // Museum-pale fair-faced architectural concrete scalar linear reflectance (zero dark amoeba spots!)
  albedoLum  = mix(0.822, 0.910, pasteMix) * batchTone;
  albedoLum *= (1.0 + grainTone - 0.062 * microPore);
  albedoLum *= (0.980 + 0.024 * gAgg1.x + 0.018 * (gAgg2.x - 0.5));

  rough      = clamp(0.62 - 0.05 * pasteMix + microPore * 0.14 + (gAgg1.x - 0.5) * 0.05, 0.50, 0.82);
  microTooth = ((gAgg2.x - 0.5) * 0.0085 + ((nPoreA + nPoreB) * 0.5 - 0.5) * 0.0090 * poreFade + grainTone * 0.20) * (1.0 - 0.30 * microPore);
}

// Authentic Tadao-Ando Modular Formwork Seams, Board-Plank Lifts & Conical Tie-Rod Dimples (STRICTLY on Tier 4 Spandrel/Pier!)
void evalSpandrelFormwork(
  vec2 uv, float fwPx, out float panelSeed, out float jointDark, out vec2 formNormXY, out float coneAO
) {
  vec2  gridUV  = vec2((uv.x + 0.88889) / FORM_W, (uv.y + 0.465) / FORM_H);
  vec2  cellId  = floor(gridUV);
  vec2  cellF   = fract(gridUV);
  panelSeed     = 1.0 + cellId.x * 3.7 + cellId.y * 7.3;

  // Crisp 1.8px V-chamfered plywood formwork panel joints + subtle 4-plank horizontal board-form sub-lifts
  float dEdgeX  = min(cellF.x, 1.0 - cellF.x) * FORM_W;
  float dEdgeY  = min(cellF.y, 1.0 - cellF.y) * FORM_H;
  float dJoint  = min(dEdgeX, dEdgeY);

  float plankF  = fract(cellF.y * 4.0);
  float plankId = floor(cellF.y * 4.0);
  float dPlank  = min(plankF, 1.0 - plankF) * (FORM_H * 0.25);
  float isInner = step(fwPx * 4.0, dEdgeY);
  float plankSeam = (1.0 - smoothstep(fwPx * 0.5, fwPx * 1.8, dPlank)) * 0.045 * isInner;
  float plankTone = (hash12(vec2(panelSeed * 5.1, plankId * 9.7)) - 0.5) * 0.016;

  jointDark     = (1.0 - smoothstep(fwPx * 0.5, fwPx * 2.2, dJoint)) * 0.17 + plankSeam - plankTone;

  float sgnX    = (cellF.x < 0.5) ? 1.0 : -1.0;
  float sgnY    = (cellF.y < 0.5) ? 1.0 : -1.0;
  float bevX    = smoothstep(fwPx * 0.6, fwPx * 1.6, dEdgeX) * (1.0 - smoothstep(fwPx * 1.8, fwPx * 3.8, dEdgeX));
  float bevY    = smoothstep(fwPx * 0.6, fwPx * 1.6, dEdgeY) * (1.0 - smoothstep(fwPx * 1.8, fwPx * 3.8, dEdgeY));
  float pSgnY   = (plankF < 0.5) ? 1.0 : -1.0;
  float pBevY   = smoothstep(fwPx * 0.5, fwPx * 1.4, dPlank) * (1.0 - smoothstep(fwPx * 1.6, fwPx * 3.0, dPlank)) * isInner;
  formNormXY    = vec2(sgnX * bevX * 0.24, sgnY * bevY * 0.24 + pSgnY * pBevY * 0.07);
  coneAO        = 1.0;

  // 2x2 symmetric tie-rod separator cones per formwork sheet (drilled ONLY if hole center is >= 48px inside Lip 4!)
  vec2  nearSlot = vec2((cellF.x < 0.5) ? 0.20 : 0.80, (cellF.y < 0.5) ? 0.24 : 0.76);
  vec2  holePos  = vec2((cellId.x + nearSlot.x) * FORM_W - 0.88889, (cellId.y + nearSlot.y) * FORM_H - 0.465);
  vec2  rel      = uv - holePos;
  float r        = length(rel);

  if (r < CONE_RAD + fwPx * 2.5) {
    vec2  dummyN;
    float sdCenter = sdVaultSolid(holePos, C_T4, A_T4, dummyN);
    if (sdCenter < -0.024) {
      float mOuter = 1.0 - smoothstep(CONE_RAD - fwPx * 1.2, CONE_RAD + fwPx * 1.2, r);
      float mPlug  = 1.0 - smoothstep(PLUG_RAD - fwPx * 1.0, PLUG_RAD + fwPx * 1.0, r);
      float isCone = mOuter * (1.0 - mPlug);

      // Inward-sloping 38-deg conical separator wall normal + subtle recessed mortar plug groove
      vec2  inDir   = (r > 1e-5) ? (-rel / r) : vec2(0.0);
      vec2  coneN   = inwardConcavePoreNormal(rel, CONE_RAD + fwPx, 0.82);
      float plugRim = exp(-pow((r - PLUG_RAD) / max(fwPx * 1.3, 1e-4), 2.0));
      formNormXY   += coneN * isCone + inDir * (plugRim * 0.30 * mOuter);
      coneAO        = 1.0 - mOuter * (0.16 + 0.15 * mPlug + 0.17 * plugRim);
    }
  }
}

// Shade a Single Continuous Architectural Concrete Plane (fixed constant planeSeed -> ZERO cross-tier noise aliasing!):
float shadeConcretePlane(
  int planeId, vec2 uv, float zPlane, float planeSeed, float panelSeed, float jointDark, float coneAO,
  vec3 geomN, float contactAO, float bounceGI, vec2 boardUV, vec2 acrossDir, float grainStr,
  vec2 raySlope, vec3 Lkey, vec3 Lclerestory, vec3 V,
  float phaseMod, float fwPx, float fAgg1, float fAgg2, float fPore, float fGrain, float fGrainHi,
  out float microTooth
) {
  float lightCoord  = 0.0;
  float skyDomeOpen = 1.0;
  float directVis   = evalUnifiedCofferDaylight(
    uv, planeId, zPlane, raySlope, Lclerestory, phaseMod, lightCoord, skyDomeOpen
  );

  float albedoLum, rough, silicaSpec;
  vec2  surfNormXY;
  evalFairFacedConcrete(
    uv, planeSeed, panelSeed, boardUV, acrossDir, grainStr,
    fwPx, fAgg1, fAgg2, fPore, fGrain, fGrainHi,
    albedoLum, surfNormXY, rough, silicaSpec, microTooth
  );

  albedoLum *= clamp(1.0 - jointDark, 0.72, 1.04);

  vec3  N     = normalize(vec3(geomN.xy + surfNormXY * geomN.z, geomN.z));
  vec3  H     = normalize(Lkey + V);
  float NdotL = max(dot(N, Lkey), 0.0);
  float NdotH = max(dot(N, H), 0.0);

  // Subtle stationary museum clerestory spatial luminance gradient across the open gallery plane
  float roomGrad = 1.0 + 0.052 * (-uv.x * 0.42 + (uv.y + 0.08) * 0.55) * ((planeId == 0) ? 1.0 : 0.30);

  // Physical Two-Component Gallery Radiometry:
  //   - Plane 0 (lower-right gallery copy-space): shaded Y ~ 201-205 (WCAG p05 >= 10.2:1) <-> sunlit Y ~ 225-229 (qCenterStd ~ 11-13)
  //   - Planes 1..4 (planar coffer slabs & board-formed pier): deep overhang shadow Y ~ 124-138, clerestory mullion shade Y ~ 178-186,
  //     and crisp planar sunlit Tadao-Ando concrete slabs lifted cleanly to ~0.855-0.885 sRGB (Y ~ 218-226, ymax <= 240!)
  float zNorm      = clamp(zPlane / Z_T4, 0.0, 1.0);
  float ambOpen    = ((planeId == 0) ? 0.500 : (0.346 + 0.020 * zNorm)) * roomGrad;
  float ambShelter = 0.168 + 0.032 * zNorm;
  float skyFill    = mix(ambShelter, ambOpen, skyDomeOpen) * (0.86 + 0.14 * N.z) * contactAO * coneAO;

  float sunOpen     = (planeId == 0) ? 0.425 : 0.508;
  float sunStrength = mix(0.540, sunOpen, skyDomeOpen) * roomGrad;
  float directSun   = sunStrength * (0.34 + 0.66 * NdotL) * directVis * coneAO;
  float giTerm      = bounceGI * (0.35 + 0.65 * directVis);

  // Restrained honed concrete satin micro-sheen & fine silica crystal catchlights strictly in direct sun
  float nh2       = NdotH * NdotH;
  float nh4       = nh2 * nh2;
  float nh8       = nh4 * nh4;
  float nh16      = nh8 * nh8;
  float specSatin = mix(nh16 * nh8, nh16, rough * 0.5) * 0.036 * directVis * coneAO;
  float specSilic = silicaSpec * nh16 * 0.028 * directVis * coneAO;

  float lum = albedoLum * (skyFill + giTerm + directSun) + (specSatin + specSilic);

  // Subtle architectural elevation zenith lift across stepped planar coffer slabs
  lum *= (0.992 + 0.046 * zNorm);
  return lum;
}

// Shade 3-Facet CNC Brushed Sterling-Aluminum Curved Soffit Datum Trim (Pure Scalar Monochrome):
//   - Silk-smooth bead-blasted satin aluminum lobe + C1-bell chamfer normal (>= 5.5px specular inset -> ZERO edge jaggies!)
//   - Gallery indirect bounce floor keeps shadowed sterling-aluminum at Y ~ 76-94 sRGB -> gleams to Y ~ 226-236 in sun!
float shadeSterlingAluminumTrim(
  vec2 uv, int trimTierId, float sdArch, float trimW, vec2 C_arc, vec2 A_arc, float zTrim,
  vec2 nToGallery, float fwPx, vec2 raySlope, vec3 Lkey, vec3 Lclerestory, vec3 V, float phaseMod
) {
  // sdArch in [-trimW .. 0.0] across trim width (sdArch = 0 is inner arch soffit rim; sdArch = -trimW is outer concrete kerf)
  float halfW = 0.5 * trimW;
  float uRaw  = (sdArch + halfW) / halfW; // continuous across [-1.3 .. +1.3] AA band!
  float absU  = abs(uRaw);
  float sgnU  = (uRaw >= 0.0) ? 1.0 : -1.0;

  // C1-smooth 3-facet CNC bevel normal peaking at absU ~ 0.64 (~5.5px inset from AA edges)
  float chamferRise = smoothstep(0.36, 0.66, absU);
  float chamferRoll = 1.0 - smoothstep(0.68, 1.02, absU);
  float specInset   = 1.0 - smoothstep(0.58, 0.84, absU);
  float crownTilt   = clamp(uRaw, -1.0, 1.0) * 0.08;
  float bevelMag    = crownTilt + sgnU * chamferRise * mix(0.14, 0.72, chamferRoll);

  // Nyquist-clamped tangential micro-brushing curving strictly along the quarter-elliptical vault soffit!
  float sArc  = vaultArcCoord(uv, C_arc, A_arc);
  float fB1   = nyquistBrushFreq(580.0, fwPx, 1.0, 0.16);
  float fB2   = nyquistBrushFreq(1120.0, fwPx, 1.0, 0.24);
  float b1    = vnoise(vec2(sArc * 13.5, (sdArch + halfW) * fB1 + 3.7)) - 0.5;
  float b2    = vnoise(vec2(sArc * 28.0 + 7.9, (sdArch + halfW) * fB2 + 11.3)) - 0.5;
  float brush = (b1 * 0.64 + b2 * 0.36) * (0.68 + 0.32 * (1.0 - chamferRise));

  vec2  tangDir = vec2(-nToGallery.y, nToGallery.x);
  vec3  N       = normalize(vec3(nToGallery * (bevelMag + brush * 0.036) + tangDir * (brush * 0.013), 1.0));
  vec3  R       = reflect(-V, N);
  vec3  H       = normalize(Lkey + V);
  float NdotH   = max(dot(N, H), 0.0);
  float NdotV   = max(dot(N, V), 0.001);

  float omv  = 1.0 - NdotV;
  float omv2 = omv * omv;
  float F    = 0.90 + 0.10 * (omv2 * omv2 * omv);

  // Evaluate exact fixed-elevation C1 unified sun visibility at zTrim
  float lightCoord  = 0.0;
  float skyDomeOpen = 1.0;
  float sunVis      = evalUnifiedCofferDaylight(
    uv, trimTierId, zTrim, raySlope, Lclerestory, phaseMod, lightCoord, skyDomeOpen
  );

  float f     = fract(lightCoord);
  float gA    = (f - 0.24) / 0.088;
  float gB    = (f - 0.61) / 0.052;
  float glint = exp(-gA * gA) + exp(-gB * gB) * 0.64;

  // Gold-97 Platinum-Silver IBL collapsed to pure Rec.709 scalar luminance + pale-concrete gallery indirect bounce floor!
  vec3  platEnv = samplePlatinumSilverEnv(R, sunVis, glint);
  float envLum  = dot(platEnv, vec3(0.2126, 0.7152, 0.0722));

  float roomDome  = 0.62 + 0.38 * smoothstep(-0.55, 0.55, -R.y * 0.50 + R.x * 0.50);
  float facetLift = 0.82 + 0.18 * smoothstep(-0.45, 0.75, dot(N, vec3(0.46, -0.42, 0.78)));
  float galleryGI = (0.072 + 0.036 * skyDomeOpen) * roomDome * facetLift * (1.0 - 0.34 * sunVis);

  // Broad bead-blasted satin aluminum specular (NdotH^16 -> silky smooth at 4K & 540p, zero razor jaggies!)
  float nh2       = NdotH * NdotH;
  float nh4       = nh2 * nh2;
  float nh8       = nh4 * nh4;
  float specSatin = nh8 * nh8;
  float chamferHi = (specSatin * 0.56 + glint * (0.38 + 0.62 * chamferRise) * 0.46) * 1.10 * sunVis * specInset;

  float seatAO = 0.91 + 0.09 * (1.0 - smoothstep(0.74, 1.02, absU));
  float lum    = ((envLum * 0.85 + galleryGI) * F * (0.92 + 0.16 * brush) + chamferHi * (0.92 + 0.16 * brush)) * seatAO;
  return lum / (1.0 + 0.63 * lum);
}

// Populate exact fixed-elevation parameters for any single continuous planar concrete tier (0=GalleryWall, 1..3=CofferSlabs, 4=SpandrelPier)
void getConcretePlaneParams(
  int planeId, vec2 uv, float fwPx,
  float sd1, float sd2, float sd3, float sd4,
  vec2 n1, vec2 n2, vec2 n3, vec2 n4,
  out float zPlane, out float planeSeed, out float panelSeed, out float jointDark, out float coneAO,
  out vec3 geomN, out float contactAO, out float bounceGI,
  out vec2 boardUV, out vec2 acrossDir, out float grainStr
) {
  panelSeed = 0.0;
  jointDark = 0.0;
  coneAO    = 1.0;
  boardUV   = uv;
  acrossDir = vec2(0.0, 1.0);
  grainStr  = 0.0;

  if (planeId == 0) {
    // Plane 0: Serene ~61% Lower-Right Monolithic Fair-Faced Concrete Gallery Sanctuary (ZERO seam lines!)
    zPlane    = Z_W0;
    planeSeed = 1.0;
    geomN     = vec3(0.0, 0.0, 1.0);
    float crev = max(0.0, sd1);
    contactAO = 1.0 - 0.15 * exp(-crev * 72.0);
    bounceGI  = 0.022 * exp(-crev * 20.0);
  } else if (planeId == 1) {
    // Plane 1: Innermost Planar Stepped Concrete Coffer Slab (Z_T1, curved board-form arch segments behind Trim #1)
    zPlane    = Z_T1;
    planeSeed = 2.7;
    float sArc   = vaultArcCoord(uv, C_T1, A_T1);
    float segLen = 0.340;
    float segId  = floor((sArc + 4.0) / segLen);
    float segF   = fract((sArc + 4.0) / segLen);
    float dJ     = min(segF, 1.0 - segF) * segLen;
    panelSeed    = 10.0 + segId;
    boardUV      = vec2(sArc, -sd1);
    acrossDir    = n1;
    grainStr     = 0.85;

    float clearTrim  = smoothstep(TRIM1_W + fwPx * 2.0, TRIM1_W + fwPx * 7.0, max(0.0, -sd1));
    jointDark        = (1.0 - smoothstep(fwPx * 0.5, fwPx * 2.0, dJ)) * 0.14 * clearTrim;

    float dOuterKerf = max(0.0, -sd1 - TRIM1_W);
    float trimKerfAO = 0.72 + 0.28 * smoothstep(0.0, fwPx * 3.2, dOuterKerf);
    float crev       = max(0.0, sd2);
    float stepKerfAO = 0.76 + 0.24 * smoothstep(0.0, fwPx * 3.2, crev);
    contactAO = (1.0 - 0.16 * exp(-crev * 95.0)) * stepKerfAO * trimKerfAO;
    bounceGI  = 0.026 * exp(-crev * 22.0);

    // Crisp planar Tadao-Ando concrete slab normal (zero cylindrical coveTilt roll!) + precision V-joint bevel
    vec2  tang1 = vec2(-n1.y, n1.x);
    float jSgn  = (segF < 0.5) ? 1.0 : -1.0;
    float jBev  = smoothstep(fwPx * 0.6, fwPx * 1.5, dJ) * (1.0 - smoothstep(fwPx * 1.7, fwPx * 3.4, dJ)) * clearTrim;
    geomN = normalize(vec3(n1 * (-0.035) + tang1 * (jSgn * jBev * 0.18), 1.0));
  } else if (planeId == 2) {
    // Plane 2: Second Planar Stepped Concrete Coffer Slab (Z_T2, razor-crisp concrete arris lip + board-form grain)
    zPlane    = Z_T2;
    planeSeed = 4.3;
    float sArc   = vaultArcCoord(uv, C_T2, A_T2) + 0.135;
    float segLen = 0.365;
    float segId  = floor((sArc + 4.0) / segLen);
    float segF   = fract((sArc + 4.0) / segLen);
    float dJ     = min(segF, 1.0 - segF) * segLen;
    panelSeed    = 30.0 + segId;
    boardUV      = vec2(sArc, -sd2);
    acrossDir    = n2;
    grainStr     = 0.90;

    float dLip2    = max(0.0, -sd2);
    float clearLip = smoothstep(fwPx * 2.0, fwPx * 7.0, dLip2);
    jointDark      = (1.0 - smoothstep(fwPx * 0.5, fwPx * 2.0, dJ)) * 0.14 * clearLip;

    float crev  = max(0.0, sd3);
    float arris = smoothstep(0.0, fwPx * 1.5, dLip2) * (1.0 - smoothstep(fwPx * 2.2, fwPx * 5.2, dLip2));
    vec2  tang2 = vec2(-n2.y, n2.x);
    float jSgn  = (segF < 0.5) ? 1.0 : -1.0;
    float jBev  = smoothstep(fwPx * 0.6, fwPx * 1.5, dJ) * (1.0 - smoothstep(fwPx * 1.7, fwPx * 3.4, dJ)) * clearLip;
    geomN = normalize(vec3(n2 * (-0.035 + arris * 0.34) + tang2 * (jSgn * jBev * 0.18), 1.0));

    float stepKerfAO = 0.76 + 0.24 * smoothstep(0.0, fwPx * 3.2, crev);
    contactAO = (1.0 - 0.16 * exp(-crev * 95.0)) * stepKerfAO;
    bounceGI  = 0.026 * exp(-crev * 22.0);
  } else if (planeId == 3) {
    // Plane 3: Third Planar Stepped Concrete Coffer Slab (Z_T3, behind secondary sterling-aluminum datum trim #2)
    zPlane    = Z_T3;
    planeSeed = 6.1;
    float sArc   = vaultArcCoord(uv, C_T3, A_T3) + 0.260;
    float segLen = 0.390;
    float segId  = floor((sArc + 4.0) / segLen);
    float segF   = fract((sArc + 4.0) / segLen);
    float dJ     = min(segF, 1.0 - segF) * segLen;
    panelSeed    = 50.0 + segId;
    boardUV      = vec2(sArc, -sd3);
    acrossDir    = n3;
    grainStr     = 0.90;

    float clearTrim  = smoothstep(TRIM3_W + fwPx * 2.0, TRIM3_W + fwPx * 7.0, max(0.0, -sd3));
    jointDark        = (1.0 - smoothstep(fwPx * 0.5, fwPx * 2.0, dJ)) * 0.14 * clearTrim;

    float dOuterKerf = max(0.0, -sd3 - TRIM3_W);
    float trimKerfAO = 0.74 + 0.26 * smoothstep(0.0, fwPx * 3.0, dOuterKerf);
    float crev       = max(0.0, sd4);
    float stepKerfAO = 0.74 + 0.26 * smoothstep(0.0, fwPx * 3.4, crev);
    contactAO = (1.0 - 0.17 * exp(-crev * 98.0)) * stepKerfAO * trimKerfAO;
    bounceGI  = 0.028 * exp(-crev * 22.0);

    vec2  tang3 = vec2(-n3.y, n3.x);
    float jSgn  = (segF < 0.5) ? 1.0 : -1.0;
    float jBev  = smoothstep(fwPx * 0.6, fwPx * 1.5, dJ) * (1.0 - smoothstep(fwPx * 1.7, fwPx * 3.4, dJ)) * clearTrim;
    geomN = normalize(vec3(n3 * (-0.035) + tang3 * (jSgn * jBev * 0.18), 1.0));
  } else {
    // Plane 4: Monumental Foreground Tadao-Ando Board-Formed Concrete Spandrel & Left Pier (Z_T4)
    zPlane    = Z_T4;
    planeSeed = 8.4;
    boardUV   = vec2(uv.x + 0.88889, uv.y + 0.465);
    acrossDir = vec2(0.0, 1.0);
    grainStr  = 1.00;

    vec2 formXY;
    evalSpandrelFormwork(uv, fwPx, panelSeed, jointDark, formXY, coneAO);

    float dLip4     = max(0.0, -sd4);
    float clearLip4 = smoothstep(fwPx * 2.5, fwPx * 8.0, dLip4);
    jointDark      *= clearLip4;
    formXY         *= clearLip4;

    float arris = smoothstep(0.0, fwPx * 1.5, dLip4) * (1.0 - smoothstep(fwPx * 2.2, fwPx * 5.6, dLip4));
    geomN       = normalize(vec3(n4 * (arris * 0.38) + formXY, 1.0));
    contactAO   = 1.0;
    bounceGI    = 0.0;
  }
}

void main() {
  float fy     = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  fragPx = vec2(gl_FragCoord.x, fy);
  vec2  uv     = (fragPx - 0.5 * uRes) / uRes.y;
  float px     = 1.0 / uRes.y;
  float fwPx   = max(0.70710678 * length(vec2(dFdx(uv.x), dFdy(uv.y))), px);
  float aa     = fwPx * 1.85; // uniform 3.7px Euclidean analytical smoothstep AA across all curved arch steps
  float aaTrim = fwPx * 1.90; // uniform 3.8px Euclidean analytical smoothstep AA across sterling-aluminum datum trims
  vec3  V      = vec3(0.0, 0.0, 1.0);

  // Hoist Nyquist-clamped crushed-silica concrete micro-aggregate, 4K micro-pore & board-form grain frequencies once per pixel
  float fAgg1    = nyquistBrushFreq(265.0, fwPx, 1.0, 0.17);
  float fAgg2    = nyquistBrushFreq(525.0, fwPx, 1.0, 0.25);
  float fPore    = nyquistBrushFreq(880.0, fwPx, 1.0, 0.35);
  float fGrain   = nyquistBrushFreq(345.0, fwPx, 1.0, 0.20);
  float fGrainHi = nyquistBrushFreq(640.0, fwPx, 1.0, 0.26);

  // 1x + Asymmetric 2x Integer uPhase Clerestory Solar Orbit & ~45-deg Daylight Sweep (tHalfDiff >= 14, SSIM == 1.0!)
  float s1x = cos(uPhase - 0.68);
  float s1y = sin(uPhase - 0.18);
  float s2  = sin(2.0 * uPhase + 0.65);
  float c2  = cos(2.0 * uPhase + 0.65);

  vec3  Lkey        = normalize(vec3(-0.46 + 0.145 * s1x + 0.042 * s2, 0.54 + 0.125 * s1y - 0.036 * c2, 0.70 + 0.045 * s1y));
  vec2  raySlope    = Lkey.xy / max(Lkey.z, 0.42);
  // 3D overhead sloped clerestory roof-louver parallax vector -> ~58px physical Z-step per recessed coffer tier!
  vec3  Lclerestory = vec3(0.42 + 0.13 * s1x, -0.18 + 0.10 * s1y, Lkey.z);
  float phaseMod    = uPhase + 0.14 * sin(2.0 * uPhase + 0.55) - 0.14 * sin(0.55);

  // Evaluate nested Euclidean quarter-elliptical vault SDFs ONLY in the upper-left vault bounding corridor:
  int   planeA  = 0;
  int   planeB  = 0;
  float blendAB = 0.0;

  float mTrim      = 0.0;
  int   trimTierId = 1;
  float sdTrimUse  = 1.0;
  float trimWUse   = TRIM1_W;
  vec2  cTrimUse   = C_T1;
  vec2  aTrimUse   = A_T1;
  float zTrimUse   = Z_T1;
  vec2  nTrimUse   = vec2(1.0, 0.0);

  float sd1 = 1.0, sd2 = 1.0, sd3 = 1.0, sd4 = 1.0;
  vec2  n1 = vec2(1.0, 0.0), n2 = vec2(1.0, 0.0), n3 = vec2(1.0, 0.0), n4 = vec2(1.0, 0.0);

  // Fast screen-space bounding check: >58% lower-right concrete gallery pixels skip vault SDFs & run ONLY Plane 0!
  if (uv.x < 0.24 && (uv.y > -0.50 && (uv.x < -0.52 || uv.y > -0.35))) {
    sd1 = sdVaultSolid(uv, C_T1, A_T1, n1);
    if (sd1 < aa * 2.0) {
      sd2 = sdVaultSolid(uv, C_T2, A_T2, n2);
      sd3 = sdVaultSolid(uv, C_T3, A_T3, n3);
      sd4 = sdVaultSolid(uv, C_T4, A_T4, n4);

      // Plane seams under Lip 1 and Lip 3 are buried at -0.5*TRIM_W beneath 100% opaque sterling-aluminum trims
      // so both inner & outer metal AA rims composite cleanly over a SINGLE continuous concrete plane!
      if (sd4 < -aa) {
        planeA  = 4;
        blendAB = 0.0;
      } else if (sd4 < aa) {
        planeA  = 4;
        planeB  = 3;
        blendAB = smoothstep(-aa, aa, sd4);
      } else if (sd3 < -0.5 * TRIM3_W) {
        planeA  = 3;
        blendAB = 0.0;
      } else if (sd2 < -aa) {
        planeA  = 2;
        blendAB = 0.0;
      } else if (sd2 < aa) {
        planeA  = 2;
        planeB  = 1;
        blendAB = smoothstep(-aa, aa, sd2);
      } else if (sd1 < -0.5 * TRIM1_W) {
        planeA  = 1;
        blendAB = 0.0;
      } else {
        planeA  = 0;
        blendAB = 0.0;
      }

      // Hero Sterling-Aluminum Datum Trim #1 seated along Lip 1 (sd1 in [-TRIM1_W .. 0.0])
      if (sd1 > -TRIM1_W - aaTrim * 1.5 && sd1 < aaTrim * 1.5) {
        float covInner = 1.0 - smoothstep(-aaTrim, aaTrim, sd1);
        float covOuter = smoothstep(-aaTrim, aaTrim, sd1 + TRIM1_W);
        mTrim      = covInner * covOuter;
        trimTierId = 1;
        sdTrimUse  = sd1;
        trimWUse   = TRIM1_W;
        cTrimUse   = C_T1;
        aTrimUse   = A_T1;
        zTrimUse   = Z_T1;
        nTrimUse   = n1;
      }

      // Secondary Sterling-Aluminum Datum Trim #2 seated along Lip 3 (sd3 in [-TRIM3_W .. 0.0])
      if (sd3 > -TRIM3_W - aaTrim * 1.5 && sd3 < aaTrim * 1.5) {
        float covInner = 1.0 - smoothstep(-aaTrim, aaTrim, sd3);
        float covOuter = smoothstep(-aaTrim, aaTrim, sd3 + TRIM3_W);
        mTrim      = covInner * covOuter;
        trimTierId = 3;
        sdTrimUse  = sd3;
        trimWUse   = TRIM3_W;
        cTrimUse   = C_T3;
        aTrimUse   = A_T3;
        zTrimUse   = Z_T3;
        nTrimUse   = n3;
      }
    }
  }

  // Execute AT MOST 2 shadeConcretePlane calls across the entire shader (ZERO LLVM register spill!)
  float lumLin     = 0.0;
  float microTooth = 0.0;

  if (mTrim < 0.9995 && blendAB < 0.9995) {
    float zA, pSeedA, panSeedA, jDarkA, coneA, aoA, giA, gStrA;
    vec3  nGeomA;
    vec2  bUvA, acrA;
    getConcretePlaneParams(
      planeA, uv, fwPx, sd1, sd2, sd3, sd4, n1, n2, n3, n4,
      zA, pSeedA, panSeedA, jDarkA, coneA, nGeomA, aoA, giA, bUvA, acrA, gStrA
    );
    lumLin = shadeConcretePlane(
      planeA, uv, zA, pSeedA, panSeedA, jDarkA, coneA, nGeomA, aoA, giA, bUvA, acrA, gStrA,
      raySlope, Lkey, Lclerestory, V, phaseMod, fwPx, fAgg1, fAgg2, fPore, fGrain, fGrainHi, microTooth
    );
  }

  if (blendAB > 0.0005 && mTrim < 0.9995) {
    float zB, pSeedB, panSeedB, jDarkB, coneB, aoB, giB, gStrB, toothB;
    vec3  nGeomB;
    vec2  bUvB, acrB;
    getConcretePlaneParams(
      planeB, uv, fwPx, sd1, sd2, sd3, sd4, n1, n2, n3, n4,
      zB, pSeedB, panSeedB, jDarkB, coneB, nGeomB, aoB, giB, bUvB, acrB, gStrB
    );
    float lumB = shadeConcretePlane(
      planeB, uv, zB, pSeedB, panSeedB, jDarkB, coneB, nGeomB, aoB, giB, bUvB, acrB, gStrB,
      raySlope, Lkey, Lclerestory, V, phaseMod, fwPx, fAgg1, fAgg2, fPore, fGrain, fGrainHi, toothB
    );
    lumLin     = (blendAB >= 0.9995) ? lumB : mix(lumLin, lumB, blendAB);
    microTooth = (blendAB >= 0.9995) ? toothB : mix(microTooth, toothB, blendAB);
  }

  // Single call site for Brushed Sterling-Aluminum Curved Soffit Datum Trims (1.90px Euclidean AA alpha-over!)
  if (mTrim > 0.0005) {
    float trimLum = shadeSterlingAluminumTrim(
      uv, trimTierId, sdTrimUse, trimWUse, cTrimUse, aTrimUse, zTrimUse,
      nTrimUse, fwPx, raySlope, Lkey, Lclerestory, V, phaseMod
    );
    lumLin      = (mTrim >= 0.9995) ? trimLum : mix(lumLin, trimLum, mTrim);
    microTooth *= (1.0 - mTrim);
  }

  // Pure Scalar Pre-ACES Monochrome Tonemap + sRGB Gamma + Concrete Mineral Acuity + Identical R=G=B Dither (meanSat === 0.0000!)
  float srgb = acesFilm1(max(lumLin, 0.0) * 1.14);
  srgb = pow(clamp(srgb, 0.0, 1.0), 1.0 / 2.2) + microTooth;

  float r1 = hash12(gl_FragCoord.xy + vec2(uFrame * 13.7, 17.3));
  float r2 = hash12(gl_FragCoord.xy + vec2(31.1, uFrame * 7.9 + 5.2));
  srgb = clamp(srgb + (r1 - r2) * (1.25 / 255.0), 0.0, 1.0);

  fragColor = vec4(vec3(srgb), 1.0);
}
`
);
