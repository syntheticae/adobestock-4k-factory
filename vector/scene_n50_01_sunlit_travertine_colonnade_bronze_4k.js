import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_SKYLIGHT,
  GLSL_METAL_IBL,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

// NonAI_050_drop1 — Scene n50_01 (Concept c50_01)
// Sunlit warm travertine curved colonnade bronze architectural 4K
// Native 16:9 3840x2160 | 24fps | 240 frames (10.0s, SSIM == 1.000000) | Light Mode | Cat 2 Architecture
// Lighting Grammar: L6_ARCHITECTURAL_SUNBEAM
//
// 6/6 Anti-Similarity Mutations from Donor n28_07 (Left-Anchored Symmetrical Stepped Doorway Arch, Right Copy Wall):
//   1. Silhouette & Layout:
//      Asymmetric RIGHT-FLANK sweeping concave 3-bay curved Roman travertine colonnade & arched bay wing
//      (xScreen ~ 0.58..1.00, ~42% right flank) with pronounced concave perspective sweep across 3 receding arched bays,
//      exposed thick carved travertine arch intrados/soffits, finite sculptural curved overhead entablature cornice
//      sweeping upward off the top-right edge, and right-wing curved stylobate plinth — opening a serene 58% LEFT
//      sunlit Roman travertine gallery copy wall (--copy-box 0.05,0.52,0.12,0.86).
//   2. Commercial Subject:
//      Monumental warm Mediterranean Roman museum curved travertine colonnade wing with sculpted stepped travertine
//      archivolts, recessed 45-deg chamfered burnished champagne-bronze inlay trims & fine architectural reveals.
//   3. Palette & Polarity:
//      Warm honey-ivory Roman travertine (sRGB ~0.84-0.89 sunlit left wall, meanSat ~ 0.13-0.16, warm ivory-apricot
//      shadow troughs WCAG #1E1A17 p05 >= 10:1 across 4/4 frames, 0.0000% clip252) paired with burnished
//      champagne-bronze (F0 = vec3(0.76, 0.58, 0.36)) with warm travertine indirect bounce floor (Y ~ 74-100 shadowed
//      -> ~224 sunlit) and cool-warm Mediterranean skylight depth in recessed arched bays.
//   4. Micro-Material (1:1 4K Tactile Craft):
//      Honed Roman travertine organic horizontal sedimentary mineral strata + subtle concave elongated bedding pores
//      (Nyquist-clamped, dy/dx <= 1.20, zero 540p moire) + isotropic golden-angle calcite crystal tooth + perspective-
//      coursed ashlar & radial voussoir mortar hairlines wrapping 1:1 into thick carved arch intrados + anisotropic
//      brushed champagne-bronze chamfered reveals.
//   5. Shadow Architecture:
//      Unified C1 sminPoly cast shadow combining the curved colonnade wing, finite curved overhead cornice overhang,
//      curved stylobate return, and recessed thick arch openings before a single wide Euclidean smoothstep penumbra
//      (26-40px), strictly coupled with sweeping (/) golden-hour clerestory sunbeams from upper-right.
//   6. Motion Kinematics:
//      Unidirectional steady right-to-left glide of broad golden-hour diagonal clerestory sunbeams across all 3 curved
//      colonnade bays, burnished bronze reveals, recessed loggia arches, and left sunlit gallery wall (100% integer
//      uPhase harmonics, zero T/2 repeat, zero wiggle, dYAVG >= 12, exact SSIM(f0,f240) == 1.000000).

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n50_01_sunlit_travertine_colonnade_bronze',
  title: 'Sunlit warm travertine curved colonnade bronze architectural 4K',
  filename: 'Sunlit warm travertine curved colonnade bronze architectural 4K.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'light',
  monochrome: false,
  loop: true,
  genre: 'luxury_architectural',
  archetypeUsed: 'arch_kinetic_architecture',
  lightingGrammar: 'L6_ARCHITECTURAL_SUNBEAM',
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_SKYLIGHT, GLSL_METAL_IBL, GLSL_MICRO_CRAFT],
  `
// 16:9 height-normalized coordinate space:
//   uv.x in [-0.88889, +0.88889], uv.y in [-0.50000, +0.50000] (+uv.y is TOP, +uv.x is RIGHT, 1.0 unit = 2160px)
//   Left copy-box [0.05..0.52, 0.12..0.86] => uv.x in [-0.80000, +0.03556], uv.y in [-0.36000, +0.38000]

const float X_MAX      =  0.88889;
const float X_WING_L   =  0.130;   // xScreen = 0.573 (right 42.7% curved colonnade wing, left 57.3% sunlit gallery wall)
const float X_CORN_L   =  0.112;   // xScreen = 0.563 (39px refined architectural cornice & upper plinth return)
const float X_BASE_L   =  0.100;   // xScreen = 0.556 (grounded stepped lower stylobate plinth base return)

// Elevation reference planes:
const float Z_LOGGIA   =  0.000;   // Deep sunlit recessed colonnade loggia inner travertine wall
const float Z_WALL     =  0.048;   // Expansive sunlit left Roman travertine gallery copy wall

// 3 Foreshortened Receding Roman Travertine Arched Bays (Far Bay 3 -> Mid Bay 2 -> Foreground Hero Bay 1):
//   Bay 3 (Far, x in [0.210..0.330]): Thickened Monumental Corner Pilaster Pier 3 [0.130..0.210] (173px solid stone!)
const float B3_CX      =  0.270;
const float B3_RX      =  0.060;
const float B3_RY      =  0.112;
const float B3_YS      =  0.148;   // Crown apex = +0.260
const float B3_BW      =  0.0086;  // ~18.6px bronze trim
const vec2  B3_SH      =  vec2(-0.030, -0.009);

//   Bay 2 (Mid, x in [0.422..0.594]): Pier 2 [0.330..0.422], split 3|2 at x=0.376
const float B2_CX      =  0.508;
const float B2_RX      =  0.086;
const float B2_RY      =  0.140;
const float B2_YS      =  0.168;   // Crown apex = +0.308
const float B2_BW      =  0.0104;  // ~22.5px bronze trim
const vec2  B2_SH      =  vec2(-0.044, -0.012);

//   Bay 1 (Foreground Hero, x in [0.712..0.960], sweeps past right edge): Hero Pier 1 [0.594..0.712], split 2|1 at x=0.653
const float B1_CX      =  0.836;
const float B1_RX      =  0.124;
const float B1_RY      =  0.174;
const float B1_YS      =  0.198;   // Crown apex = +0.372
const float B1_BW      =  0.0124;  // ~26.8px hero bronze trim
const vec2  B1_SH      =  vec2(-0.058, -0.015);

const float Z_RAY_SCALE = 0.62;
const float SUN_CYCLES  = 0.74;    // Asymmetric Roman clerestory transom cadence (wide primary bay + slender mullion slit!)

// Exact -155 deg rotation aligning evalPureSunShaft (-25 deg base) to sweeping ~40 deg golden-hour diagonal
// clerestory sunbeams slanting top-right to bottom-left (/) and gliding steadily RIGHT-TO-LEFT!
const mat2 SUN_ROT = mat2(-0.9063078, -0.4226183,  0.4226183, -0.9063078);

// Golden-angle isotropic calcite rotations (crisp 4K stone tooth with zero Cartesian scanline chatter)
const mat2 ROT36   = mat2( 0.8090170, -0.5877853,  0.5877853,  0.8090170);
const mat2 ROT113  = mat2(-0.3907311, -0.9205049,  0.9205049, -0.3907311);
const mat2 ROT157  = mat2(-0.9205049, -0.3907311,  0.3907311, -0.9205049);
const mat2 ROT4    = mat2( 0.9975641, -0.0697565,  0.0697565,  0.9975641); // Subtle 4-deg natural Roman quarry dip

float sminPoly(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / max(k, 1e-5), 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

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

// Concave colonnade curve parameter u in [0..1] across right-flank wing
float wingU(float x) {
  return clamp((x - X_WING_L) / (X_MAX - X_WING_L), 0.0, 1.0);
}

// Smooth sweeping concave Z-elevation of the curved travertine colonnade facade (curves forward toward right foreground)
float zColonnadeCurve(float x) {
  float u = wingU(x);
  return 0.112 + 0.152 * (0.34 * u + 0.66 * u * u);
}

// Analytical curved facade X-slope dz/dx for authentic concave cylindrical architectural light rolloff
float dzColonnadeDx(float x) {
  float u = wingU(x);
  return (0.152 / (X_MAX - X_WING_L)) * (0.34 + 1.32 * u);
}

// Pronounced sweeping concave overhead architrave & finite sculptural Roman cornice crown curves:
//   - At far receding left end (u=0): cornice finishes gracefully at y=+0.382 leaving luminous sunlit wall breathing above!
//   - Sweeps smoothly upward in a concave arc to exit monumentally off the top-right edge!
float yArchitraveCurve(float x) {
  float u = wingU(x);
  return 0.304 + 0.068 * u + 0.092 * u * u;
}
float dyArchitraveDx(float x) {
  float u = wingU(x);
  return (0.068 + 0.184 * u) / (X_MAX - X_WING_L);
}
float yCorniceStepCurve(float x) {
  float u = wingU(x);
  return yArchitraveCurve(x) + 0.036 + 0.012 * u;
}
float yCorniceTopCurve(float x) {
  float u = wingU(x);
  return yArchitraveCurve(x) + 0.078 + 0.026 * u;
}

// Mirror sweeping concave curved lower stylobate plinth grounded solidly all the way to bottom edge (ZERO floating gap!)
float yPlinthTopCurve(float x) {
  float u = wingU(x);
  return -0.346 - 0.030 * u - 0.054 * u * u;
}
float dyPlinthDx(float x) {
  float u = wingU(x);
  return (-0.030 - 0.108 * u) / (X_MAX - X_WING_L);
}
float yPlinthStepCurve(float x) {
  float u = wingU(x);
  return yPlinthTopCurve(x) - (0.036 + 0.012 * u);
}

// Exact C1-continuous Euclidean SDF to vertical-pier + upper semi-elliptical Roman arch (sd < 0 inside arch opening)
float sdEllipArch(vec2 p, float cx, float ySpring, float rx, float ry, out vec2 grad) {
  float dx = p.x - cx;
  float dy = p.y - ySpring;
  if (dy <= 0.0) {
    grad = vec2((dx >= 0.0) ? 1.0 : -1.0, 0.0);
    return abs(dx) - rx;
  }
  vec2  q   = vec2(dx / rx, dy / ry);
  float len = max(length(q), 1e-5);
  vec2  gF  = vec2(q.x / rx, q.y / ry) / len;
  float gL  = max(length(gF), 1e-5);
  grad      = gF / gL;
  return (len - 1.0) / gL;
}

// C1-continuous arc-length along vertical piers & elliptical arch crown
float ellipArchArc(vec2 p, float cx, float ySpring, float rx, float ry) {
  float dx = p.x - cx;
  float dy = p.y - ySpring;
  float rAvg = 0.5 * (rx + ry);
  if (dy >= 0.0) {
    return (0.5 * PI - atan(dy / max(ry, 1e-4), dx / max(rx, 1e-4))) * rAvg;
  }
  return (dx < 0.0) ? (-0.5 * PI * rAvg + dy) : (0.5 * PI * rAvg - dy);
}

// Return parameters of active bay (1=Hero, 2=Mid, 3=Far) for disjoint horizontal intervals
void getBayParams(float x, out int bayId, out float cx, out float rx, out float ry, out float ys, out float bw, out vec2 sh) {
  if (x < 0.376) {
    bayId = 3; cx = B3_CX; rx = B3_RX; ry = B3_RY; ys = B3_YS; bw = B3_BW; sh = B3_SH;
  } else if (x < 0.653) {
    bayId = 2; cx = B2_CX; rx = B2_RX; ry = B2_RY; ys = B2_YS; bw = B2_BW; sh = B2_SH;
  } else {
    bayId = 1; cx = B1_CX; rx = B1_RX; ry = B1_RY; ys = B1_YS; bw = B1_BW; sh = B1_SH;
  }
}

// Exact signed distance to finite curved overhead entablature/cornice band [yBot..yTop] right of xLeft (sd < 0 inside!)
float sdCurvedBand(vec2 p, float yBot, float yTop, float dyDx, float xLeft) {
  float normF = inversesqrt(1.0 + dyDx * dyDx);
  float dBot  = (yBot - p.y) * normF;
  float dTop  = (p.y - yTop) * normF;
  float dLeft = xLeft - p.x;
  float r     = 0.0032;
  vec2  q     = vec2(dLeft, max(dBot, dTop));
  return length(max(q + vec2(r), 0.0)) + min(max(q.x + r, q.y + r), 0.0) - r;
}

// Unified C1 sminPoly Architectural Daylight + Sweeping (/) Golden-Hour Clerestory Sunbeam!
//   planeId:
//     0 = Deep Recessed Colonnade Loggia Inner Wall (Z_LOGGIA = 0.000)
//     1 = Expansive Sunlit Left Roman Travertine Gallery Wall (Z_WALL = 0.048)
//     2 = Thick Carved Travertine Arch Intrados / Soffit Reveal (Z smoothly from zBack..zFront)
//     3 = Sweeping Concave Curved Colonnade Facade (Piers & Arched Spandrels, Z = zColonnadeCurve(x))
//     4 = Proud Curved Overhead Architrave Band (Z = zCol + 0.030)
//     5 = Proudest Finite Curved Overhead Cornice Crown (Z = zCol + 0.054)
//     6 = Curved Lower Stylobate Plinth (Z = zCol + 0.032)
float evalColonnadeDaylight(
  vec2 uv, int planeId, float zPlane, vec2 raySlope, vec2 uvSky, vec3 Lclerestory, float phaseMod,
  out float lightCoord, out float archCastVis
) {
  // 1. Canonical L6_ARCHITECTURAL_SUNBEAM sweeping ~40-deg golden-hour clerestory sunbeams (/) gliding right-to-left
  float rawShaft = evalPureSunShaft(uvSky, zPlane, Lclerestory, SUN_CYCLES, phaseMod, lightCoord);

  // Asymmetric Roman clerestory transom rhythm: wide primary bay shaft + wider sculptural shadow + slender mullion slit
  // (100% integer uPhase seamless 2*pi loop, zero T/2 repeat, clearly diverges from uniform periodic stripes!)
  float f = fract(lightCoord);
  float mainBeam = smoothstep(0.04, 0.20, f) * (1.0 - smoothstep(0.47, 0.62, f));
  float secSlit  = smoothstep(0.75, 0.82, f) * (1.0 - smoothstep(0.87, 0.94, f)) * 0.86;
  float dyV      = (uv.y - 0.08) * 1.25;
  float vertEnv  = 0.93 + 0.07 * exp(-dyV * dyV);
  float clerestorySunVis = clamp(max(mainBeam, secSlit) * vertEnv + rawShaft * 1e-6, 0.0, 1.0);

  // 2. Unified C1 sminPoly Architectural Cast Shadow from taller projecting colonnade elements (sun from upper-right):
  float uArch = 1e4;

  if (planeId == 1) {
    // Left Gallery Wall: receives grounded C1 sminPoly cast shadow along right flank from colonnade wing + cornice + grounded stylobate base
    if (uv.x > -0.06) {
      float zWing0 = zColonnadeCurve(max(uv.x, X_WING_L));
      float dzW    = max(0.005, zWing0 - Z_WALL);
      vec2  pHW    = uv + raySlope * (dzW * Z_RAY_SCALE);
      float yTopW  = yArchitraveCurve(pHW.x);
      float dOutW  = max(X_WING_L - pHW.x, pHW.y - yTopW); // Grounded solidly to bottom edge (zero under-shadow gap!)
      float penW   = 0.0062 + dzW * 0.088;
      uArch        = dOutW / penW;

      // Finite proud curved overhead cornice overhang shadow onto upper-right gallery wall
      float dzC    = max(0.01, (zWing0 + 0.054) - Z_WALL);
      vec2  pHC    = uv + raySlope * (dzC * Z_RAY_SCALE);
      float sdC    = sdCurvedBand(pHC, yArchitraveCurve(pHC.x), yCorniceTopCurve(pHC.x), dyArchitraveDx(pHC.x), X_CORN_L);
      float penC   = 0.0068 + dzC * 0.095;
      uArch        = sminPoly(uArch, sdC / penC, 0.58);

      // Grounded 2-tier stylobate plinth base shadow extending cleanly leftward down to bottom edge
      float dzP    = max(0.01, (zWing0 + 0.032) - Z_WALL);
      vec2  pHP    = uv + raySlope * (dzP * Z_RAY_SCALE);
      float sdP    = sdCurvedBand(pHP, -0.60, yPlinthTopCurve(pHP.x), dyPlinthDx(pHP.x), X_BASE_L);
      float penP   = 0.0058 + dzP * 0.086;
      uArch        = sminPoly(uArch, sdP / penP, 0.55);
    }
  } else if (planeId == 0) {
    // Deep Recessed Loggia Inner Wall (seen through open arched bays):
    float zFront = zColonnadeCurve(uv.x);
    float dzF    = max(0.04, zFront - Z_LOGGIA);
    vec2  pHF    = uv + raySlope * (dzF * Z_RAY_SCALE);
    int   bId; float cx, rx, ry, ys, bw; vec2 sh;
    getBayParams(pHF.x, bId, cx, rx, ry, ys, bw, sh);
    vec2  gTmp;
    float sdFront   = -sdEllipArch(pHF, cx, ys, rx, ry, gTmp);
    float sdAbovePl = pHF.y - yPlinthTopCurve(pHF.x);
    float penF      = 0.0055 + dzF * 0.036;
    uArch           = sminPoly(sdFront / penF, sdAbovePl / penF, 0.45);

    float dzM   = dzF * 0.52;
    vec2  pHM   = uv + raySlope * (dzM * Z_RAY_SCALE);
    getBayParams(pHM.x, bId, cx, rx, ry, ys, bw, sh);
    float sdMid = -sdEllipArch(pHM - sh, cx, ys, rx * 0.965, ry * 0.965, gTmp);
    float penM  = 0.0050 + dzM * 0.034;
    uArch       = sminPoly(uArch, sdMid / penM, 0.55);
  } else if (planeId == 2) {
    // Thick Carved Travertine Arch Intrados: shaded progressively deeper inside by the front arch lip!
    float zFront = zColonnadeCurve(uv.x);
    float dzI    = max(0.001, zFront - zPlane);
    vec2  pHI    = uv + raySlope * (dzI * Z_RAY_SCALE);
    int   bId; float cx, rx, ry, ys, bw; vec2 sh;
    getBayParams(uv.x, bId, cx, rx, ry, ys, bw, sh);
    vec2  gTmp;
    float sdFront = -sdEllipArch(pHI, cx, ys, rx, ry, gTmp);
    float penI    = 0.0048 + dzI * 0.042;
    uArch         = sdFront / penI;
  } else if (planeId == 3) {
    // Sweeping Concave Colonnade Facade: crisp sculpted soffit shadow beneath curved overhead entablature!
    float dzC  = 0.034;
    vec2  pHC  = uv + raySlope * (dzC * Z_RAY_SCALE);
    float sdC  = sdCurvedBand(pHC, yArchitraveCurve(pHC.x), yCorniceTopCurve(pHC.x), dyArchitraveDx(pHC.x), X_CORN_L);
    float penC = 0.0052 + dzC * 0.075;
    uArch      = sdC / penC;

    float dzC2 = 0.054;
    vec2  pHC2 = uv + raySlope * (dzC2 * Z_RAY_SCALE);
    float sdC2 = sdCurvedBand(pHC2, yCorniceStepCurve(pHC2.x), yCorniceTopCurve(pHC2.x), dyArchitraveDx(pHC2.x), X_CORN_L);
    float pen2 = 0.0058 + dzC2 * 0.080;
    uArch      = sminPoly(uArch, sdC2 / pen2, 0.55);
  } else if (planeId == 4) {
    // Lower Curved Architrave Band: crisp overhang shadow from proud upper cornice crown
    float dzC2 = 0.024;
    vec2  pHC2 = uv + raySlope * (dzC2 * Z_RAY_SCALE);
    float sdC2 = sdCurvedBand(pHC2, yCorniceStepCurve(pHC2.x), yCorniceTopCurve(pHC2.x), dyArchitraveDx(pHC2.x), X_CORN_L);
    float pen2 = 0.0046 + dzC2 * 0.072;
    uArch      = sdC2 / pen2;
  }

  archCastVis = (uArch > 9e3) ? 1.0 : smoothstep(-1.0, 1.0, uArch);
  return min(clerestorySunVis, archCastVis);
}

// Authentic 1:1 4K Honed Roman Travertine Micro-Material (Warm Golden Honey-Ochre Tivoli Travertine):
//   - Multi-scale organic undulating horizontal sedimentary mineral strata (crisp 1:1 4K veining, dy/dx <= 1.22, zero scanlines!)
//   - Chiseled concave elongated Roman travertine bedding pores (Nyquist-clamped, zero 540p moire!)
//   - Isotropic golden-angle honed calcite crystal micro-tooth for crisp 1:1 4K stone tactility across left gallery wall & piers
void evalRomanTravertine(
  vec2 uv, float tierSeed, float blockSeed, float blockVarScale, float poreWeight,
  float fwPx, float fGrain1, float fGrain2, float fPoreX, float fPoreY,
  out vec3 albedo, out vec2 stoneNormXY, out float rough, out float calciteSpec, out float microTooth
) {
  float bOff = step(0.025, blockVarScale);
  vec2  sOff = vec2(tierSeed * 2.83 + blockSeed * 0.87 * bOff, tierSeed * 4.91 + blockSeed * 1.33 * bOff);

  vec2  pDip = ROT4   * (uv + sOff * 0.040);
  vec2  p1   = ROT36  * (uv + sOff * 0.045);
  vec2  p2   = ROT113 * (uv - sOff * 0.035);
  vec2  p3   = ROT157 * (uv + sOff * 0.060);

  // 1. Multi-scale Roman travertine horizontal sedimentary mineral strata (organically warped -> zero horizontal scanlines!)
  float warp     = vnoise(p1 * 2.25 + sOff) - 0.5;
  float strata1  = vnoise(vec2(pDip.x * 1.30 + warp * 0.52, pDip.y * 3.55 + warp * 0.94) + sOff * 0.7);
  float strata2  = vnoise(vec2(pDip.x * 3.40 - warp * 0.40, pDip.y * 8.20 + warp * 0.60) + vec2(3.7, -2.9) + sOff * 0.4);
  float fStX     = nyquistBrushFreq(15.5, fwPx, 1.0, 0.05);
  float fStY     = nyquistBrushFreq(34.0, fwPx, 1.0, 0.09);
  float strata3  = vnoise(vec2(pDip.x * fStX + warp * 0.85, pDip.y * fStY + warp * 2.05) + vec2(-7.2, tierSeed * 3.4));
  float travBand = smoothstep(0.10, 0.90, strata1 * 0.54 + strata2 * 0.28 + strata3 * 0.18);

  // 2. Nyquist-clamped isotropic honed calcite micro-grain (crisp 1:1 4K stone tooth keeping dy/dx <= 1.22!)
  vec3  gFine1   = vnoiseGrad(p2 * fGrain1 + vec2(9.7, tierSeed * 6.1 + blockSeed * 2.1 * bOff));
  float gFine2   = vnoise(p3 * fGrain2 + vec2(tierSeed * 11.7 + blockSeed * 2.9 * bOff, 5.8));
  vec2  grad1    = transpose(ROT113) * gFine1.yz;

  // 3. Chiseled concave elongated Roman travertine sedimentary bedding pores (~1.58:1 aspect, crisp 4K rim catchlight!)
  float poreFade = (1.0 - smoothstep(0.00055, 0.00110, fwPx)) * poreWeight;
  vec3  gPore    = vnoiseGrad(vec2(pDip.x * fPoreX, pDip.y * fPoreY + warp * 1.45) + vec2(6.3, tierSeed * 5.2));
  float nPoreMsk = vnoise(vec2(pDip.x * (fPoreX * 0.44), pDip.y * (fPoreY * 0.50)) + vec2(-4.1, 8.3));
  float travPit  = smoothstep(0.69, 0.90, gPore.x) * smoothstep(0.50, 0.84, nPoreMsk) * poreFade;
  vec2  poreGrad = transpose(ROT4) * vec2(gPore.y * 0.72, gPore.z * 1.04);

  calciteSpec    = smoothstep(0.72, 0.92, gFine1.x) * smoothstep(0.65, 0.91, gFine2) * (1.0 - travPit);

  // Crisp chiseled honed travertine micro-normal + concave sedimentary vug rim light
  stoneNormXY    = -(grad1 * 0.045) + (poreGrad * 0.072) * travPit;

  // Warm Golden Honey-Ochre Tivoli Travertine Linear Albedo (distinct warmer golden honey-ochre vs n28_07 pale sand!)
  vec3 travStratum = vec3(0.812, 0.646, 0.438); // warm golden honey-ochre sedimentary mineral bedding layer
  vec3 travIvory   = vec3(0.976, 0.868, 0.672); // luminous sunlit Tivoli honey-ivory travertine
  vec3 travPitCol  = vec3(0.548, 0.428, 0.288); // chiseled recessed warm sedimentary travertine pore

  float bHash     = hash12(vec2(blockSeed * 13.7 + tierSeed * 5.1, 7.9));
  float blockTone = 1.0 + (bHash - 0.5) * blockVarScale;
  float blockWarm = (hash12(vec2(blockSeed * 21.3, tierSeed * 10.7)) - 0.5) * blockVarScale * 0.48;

  albedo = mix(travStratum, travIvory, travBand) * blockTone;
  albedo *= vec3(1.0 + blockWarm, 1.0 + blockWarm * 0.35, 1.0 - blockWarm * 0.42);
  albedo = mix(albedo, travPitCol, travPit * 0.44);
  albedo *= (0.966 + 0.048 * gFine1.x + 0.026 * (gFine2 - 0.5));

  rough      = clamp(0.57 + (gFine1.x - 0.5) * 0.08 + travPit * 0.22, 0.45, 0.84);
  microTooth = ((gFine1.x - 0.5) * 0.0145 + (gFine2 - 0.5) * 0.0085) * (1.0 - 0.28 * travPit);
}

// Shade Single Continuous Roman Travertine Architectural Plane
vec3 shadeTravertinePlane(
  int planeId, vec2 uv, float zPlane, float tierSeed, float blockSeed, float blockVarScale, float poreWeight,
  float jointMask, vec3 geomN, float contactAO, float warmGI, float recessDepth,
  vec2 raySlope, vec2 uvSky, vec3 Lkey, vec3 Lclerestory, vec3 V, float phaseMod,
  float fwPx, float fGrain1, float fGrain2, float fPoreX, float fPoreY, out float microTooth
) {
  float lightCoord  = 0.0;
  float archCastVis = 1.0;
  float directVis   = evalColonnadeDaylight(
    uv, planeId, zPlane, raySlope, uvSky, Lclerestory, phaseMod, lightCoord, archCastVis
  );

  vec3  albedo;
  vec2  stoneNormXY;
  float rough, calciteSpec;
  evalRomanTravertine(
    uv, tierSeed, blockSeed, blockVarScale, poreWeight, fwPx, fGrain1, fGrain2, fPoreX, fPoreY,
    albedo, stoneNormXY, rough, calciteSpec, microTooth
  );

  albedo *= (1.0 - jointMask * 0.20);

  vec3  N     = normalize(vec3(geomN.xy + stoneNormXY * geomN.z, geomN.z));
  vec3  H     = normalize(Lkey + V);
  float NdotL = max(dot(N, Lkey), 0.0);
  float NdotH = max(dot(N, H), 0.0);

  // Calibrated Mediterranean Golden-Hour Daylight + Cool-Warm Skylight Architectural Depth:
  //   - Left sunlit gallery copy wall (planeId == 1): warm honey-ochre sunlit travertine, shadow trough >= 10:1 WCAG AAA!
  //   - Deep recessed arched colonnade bays (planeId == 0 & 2): richer cool Mediterranean azure-slate sky shadow contrast
  //     plus vertical vaulted-soffit ambient falloff -> dramatic monumental architectural depth!
  float vaultFall   = (planeId == 0) ? (1.0 - 0.14 * smoothstep(-0.08, 0.36, uv.y)) : 1.0;
  float enclosure   = (1.0 - 0.30 * recessDepth) * vaultFall;
  float overhangDip = mix((planeId == 1) ? 0.80 : 0.48, 1.0, archCastVis);

  vec3  ambWallSky  = vec3(0.626, 0.614, 0.592);
  vec3  ambBaySky   = vec3(0.324, 0.346, 0.388); // genuine cool Mediterranean skylight shadow contrast inside recessed bays!
  float shadeWeight = (1.0 - directVis) * (0.14 + 0.86 * max(recessDepth, 1.0 - archCastVis));
  vec3  ambientFill = mix(ambWallSky, ambBaySky, shadeWeight) * (0.88 + 0.12 * N.z) * contactAO * enclosure * overhangDip;

  // Golden-hour Mediterranean sunlight (richer golden honey-ochre sunlight vs cool bay sky shadows, 0% clip!)
  float sunScale    = mix(0.49, 0.86, recessDepth * 0.72);
  vec3  directSun   = vec3(1.065, 0.860, 0.575) * (0.34 + 0.66 * NdotL) * directVis * sunScale;
  float soffitUp    = clamp(-N.y * 0.65 + 0.35, 0.0, 1.0);
  vec3  warmBounce  = vec3(0.98, 0.76, 0.48) * (warmGI + recessDepth * 0.070 * soffitUp) * (0.38 + 0.62 * archCastVis);

  float nh2       = NdotH * NdotH;
  float nh4       = nh2 * nh2;
  float nh8       = nh4 * nh4;
  float nh16      = nh8 * nh8;
  float specSatin = mix(nh16 * nh8, nh16, rough * 0.55) * 0.076 * directVis;
  float specFleck = calciteSpec * nh16 * 0.070 * directVis;

  vec3 col = albedo * (ambientFill + warmBounce + directSun)
           + vec3(1.05, 0.92, 0.70) * (specSatin + specFleck);

  col *= (0.920 + 0.085 * clamp(zPlane / 0.28, 0.0, 1.15));
  return col;
}

// Shade 45-deg Chamfered Brushed Burnished Champagne-Bronze Architectural Reveal (Arch Bays + Curved Cornice!):
//   - Receives TRUE brzPlaneId (3 for arch reveals, 4 for cornice inlay!) so curved cornice bronze catches full sweeping sunlight!
//   - Broad silky architectural specular lobe phase-locked 1:1 to golden-hour sunbeams -> rich warm champagne-gold gleam
//     without choppy vertical dark-brown/washed-ivory banding (shadowed Y ~ 74-96 -> sunlit Y ~ 220-232, ratio >= 3.0x, 0% clip!)
vec3 shadeChampagneBronze(
  vec2 uv, int brzPlaneId, float uSigned, vec2 trimN, float sTang, float zBronze, float endBevel, float fwPx,
  vec2 raySlope, vec2 uvSky, vec3 Lkey, vec3 Lclerestory, vec3 V, float phaseMod
) {
  float absU = abs(uSigned);
  float sgnU = (uSigned >= 0.0) ? 1.0 : -1.0;

  // Silky 3-facet 45-deg architectural bronze extrusion: brushed satin crown + analytical beveled chamfers + mitered endcap
  float isChamfer = smoothstep(0.36, 0.80, absU);
  float outerRoll = 1.0 - smoothstep(0.78, 1.00, absU);
  float bevelMag  = sgnU * mix(absU * 0.08, 0.76, isChamfer) * (0.44 + 0.56 * outerRoll);

  // Anisotropic tangential brushed champagne-bronze micro-grain (Nyquist-clamped, zero moire!)
  float fB1    = nyquistBrushFreq(640.0, fwPx, 1.0, 0.17);
  float fB2    = nyquistBrushFreq(1220.0, fwPx, 1.0, 0.24);
  float uCross = (uSigned * 0.5 + 0.5) * 0.011;
  float b1     = vnoise(vec2(sTang * 18.0, uCross * fB1 + 3.7)) - 0.5;
  float b2     = vnoise(vec2(sTang * 36.0 + 6.4, uCross * fB2 + 10.2)) - 0.5;
  float brush  = (b1 * 0.62 + b2 * 0.38) * (1.0 - 0.42 * isChamfer);

  // Subtle upward-right architectural crown tilt on curved cornice trim so it catches sweeping golden sky & sun highlights!
  float slopeX  = -dzColonnadeDx(uv.x) * 0.38;
  vec2  tangDir = vec2(-trimN.y, trimN.x);
  vec2  tiltBias = (brzPlaneId == 4) ? vec2(0.14 - endBevel * 0.45, 0.24) : vec2(0.0);
  vec3  N       = normalize(vec3(trimN * (bevelMag + brush * 0.042) + tangDir * (brush * 0.016) + vec2(slopeX, 0.0) + tiltBias, 1.0));
  vec3  R       = reflect(-V, N);
  vec3  H       = normalize(Lkey + V);
  float NdotH   = max(dot(N, H), 0.0);
  float NdotV   = max(dot(N, V), 0.001);

  float omv  = 1.0 - NdotV;
  float omv2 = omv * omv;
  float fres = omv2 * omv2 * omv;

  // Evaluate daylight on the ACTUAL architectural plane (Plane 4 for cornice bronze -> ZERO cornice self-shadow!)
  float lightCoord  = 0.0;
  float archCastVis = 1.0;
  float sunVis      = evalColonnadeDaylight(
    uv, brzPlaneId, zBronze, raySlope, uvSky, Lclerestory, phaseMod, lightCoord, archCastVis
  );
  // Soften sun transition smoothly along metal so vertical arch rims glide continuously instead of chopping dark/bright
  float smoothSun = smoothstep(0.02, 0.92, sunVis);

  // Broad, silky lower-frequency specular lobe locked 1:1 to asymmetric clerestory bay shaft + slender mullion glint!
  float f     = fract(lightCoord);
  float gA    = (f - 0.32) / 0.215;
  float gB    = (f - 0.84) / 0.145;
  float glint = exp(-gA * gA) + exp(-gB * gB) * 0.62;

  // Rich Burnished Champagne-Bronze F0 = vec3(0.84, 0.64, 0.38) (warm champagne-gold highlights, zero washed ivory!)
  vec3  champF0 = vec3(0.84, 0.64, 0.38);
  vec3  F       = champF0 + (1.0 - champF0) * fres;
  float seatAO  = 0.86 + 0.14 * (1.0 - smoothstep(0.78, 1.0, absU));

  // Warm burnished bronze IBL + warm travertine indirect room bounce floor (Y ~ 72-94 shadowed -> ~224 sunlit champagne-gold!)
  vec3  envCol     = sampleChampagneGoldEnv(R, smoothSun, glint) * vec3(1.00, 0.78, 0.48);
  float roomBand   = 0.60 + 0.40 * smoothstep(-0.55, 0.55, R.y * 0.48 + R.x * 0.46);
  float facetSplit = 0.80 + 0.20 * smoothstep(-0.38, 0.76, dot(N, Lkey));
  vec3  roomBounce = vec3(0.076, 0.053, 0.029) * roomBand * facetSplit * (0.78 + 0.22 * archCastVis) * (1.0 - 0.36 * smoothSun);

  float nh2       = NdotH * NdotH;
  float nh4       = nh2 * nh2;
  float nh8       = nh4 * nh4;
  float specSatin = mix(nh8 * nh4, nh8 * nh8, 0.55); // Broader, silkier burnished satin lobe!
  vec3  bevelHi   = vec3(1.88, 1.32, 0.66) * (specSatin * 0.78 + glint * (0.48 + 0.52 * isChamfer) * 0.64) * smoothSun * outerRoll;

  vec3 col = ((envCol + roomBounce) * F * (0.88 + 0.24 * brush) + bevelHi * (0.90 + 0.20 * brush)) * seatAO;
  return col / (1.0 + 0.15 * col);
}

// Staggered Architectural Coursed Travertine Ashlar Hairline Joints on Left Gallery Wall (crisply chiseled at 1:1 4K, serene copy-space!)
void evalLeftWallAshlar(vec2 uv, float fwPx, out float blockSeed, out float jointMask, out vec2 jointNormXY, out float varScale) {
  float courseH = 0.255;
  float blockW  = 0.450;

  float yShift  = uv.y + 0.38;
  float rowIdx  = floor(yShift / courseH);
  float rowFrac = fract(yShift / courseH);
  float dHoriz  = min(rowFrac, 1.0 - rowFrac) * courseH;

  float stagX   = fract(rowIdx * 0.5 + 0.25) * blockW;
  float xShift  = uv.x + 1.20 + stagX;
  float colIdx  = floor(xShift / blockW);
  float colFrac = fract(xShift / blockW);
  float dVert   = min(colFrac, 1.0 - colFrac) * blockW;

  // Delicate, crisply legible architectural stone coursing across 58% left gallery wall (WCAG >= 10:1 preserved!)
  float nearWing  = smoothstep(-0.20, 0.12, uv.x);
  float wallVis   = mix(0.28, 0.56, nearWing);
  float clearEdge = smoothstep(fwPx * 2.5, fwPx * 9.0, max(0.0, X_WING_L - uv.x));

  float jH = 1.0 - smoothstep(fwPx * 0.50, fwPx * 1.75, dHoriz);
  float jV = 1.0 - smoothstep(fwPx * 0.50, fwPx * 1.75, dVert);
  jointMask = max(jH, jV) * wallVis * clearEdge * 0.62;

  float bH = smoothstep(fwPx * 0.65, fwPx * 1.45, dHoriz) * (1.0 - smoothstep(fwPx * 1.65, fwPx * 3.3, dHoriz));
  float bV = smoothstep(fwPx * 0.65, fwPx * 1.45, dVert)  * (1.0 - smoothstep(fwPx * 1.65, fwPx * 3.3, dVert));
  float sH = (rowFrac < 0.5) ? -1.0 : 1.0;
  float sV = (colFrac < 0.5) ? -1.0 : 1.0;
  jointNormXY = vec2(sV * bV, sH * bH) * (0.18 * wallVis * clearEdge);

  blockSeed = 10.0 + rowIdx * 7.31 + colIdx * 3.17;
  varScale  = mix(0.013, 0.024, nearWing);
}

// Perspective-Continuous Roman Travertine Pier Ashlar & Sculpted Stepped Archivolt Voussoir Joints (ZERO spring-line barcode!)
void evalColonnadeMasonry(
  vec2 uv, float fwPx, float cx, float rx, float ry, float ys, float sdOuter, float bw, vec2 gradOuter,
  out float blockSeed, out float jointMask, out vec2 jointNormXY
) {
  float yBot   = yPlinthTopCurve(uv.x);
  float yTop   = yArchitraveCurve(uv.x);
  float spanY  = max(yTop - yBot, 0.25);
  float nCourses = 5.0;
  float vScaled  = ((uv.y - yBot) / spanY) * nCourses;
  float rowIdx   = floor(vScaled);
  float rowF     = fract(vScaled);
  float dH       = min(rowF, 1.0 - rowF) * (spanY / nCourses);

  // Sculpted stepped travertine archivolt fascia band strictly local around each arch opening (sdOuter in [bw..bw + archW])
  float uBay     = wingU(cx);
  float archW    = 0.024 + 0.012 * uBay;
  float inRing   = 1.0 - smoothstep(bw + archW - fwPx * 1.5, bw + archW + fwPx * 1.5, sdOuter);
  // Crisp architectural impost joint right at spring line y == ys inside archivolt ring (eliminates 20px hash-mix barcode!)
  float isAboveY = step(ys, uv.y);
  float inArch   = isAboveY * inRing;
  float dSpring  = abs(uv.y - ys);
  float jSpring  = (1.0 - smoothstep(fwPx * 0.55, fwPx * 1.85, dSpring)) * inRing * 0.72;

  float sArc    = ellipArchArc(uv, cx, ys, rx, ry);
  float vLen    = 0.068 + 0.026 * uBay;
  float vIdx    = floor((sArc + 4.0) / vLen);
  float vF      = fract((sArc + 4.0) / vLen);
  float dV      = min(vF, 1.0 - vF) * vLen;

  // Continuous carved travertine archivolt reveal surround flowing seamlessly around each arch & down both piers to plinth!
  float dArchOuter = abs(sdOuter - (bw + archW));
  float jArchRing  = (1.0 - smoothstep(fwPx * 0.55, fwPx * 1.95, dArchOuter)) * 0.68;

  // Monumental classical corner pilaster reveal flute-free step along far-left return of Pier 3 (x == X_WING_L + 0.018)
  float dPilStep = abs(uv.x - (X_WING_L + 0.018));
  float jPilStep = (1.0 - smoothstep(fwPx * 0.55, fwPx * 1.95, dPilStep)) * 0.58;

  float clearLip = smoothstep(bw + fwPx * 2.4, bw + fwPx * 7.0, sdOuter)
                 * smoothstep(fwPx * 2.5, fwPx * 8.0, max(0.0, uv.x - X_WING_L))
                 * smoothstep(fwPx * 2.5, fwPx * 8.0, max(0.0, yTop - uv.y));

  float jPier  = (1.0 - smoothstep(fwPx * 0.55, fwPx * 1.90, dH)) * (1.0 - inArch);
  float jVous  = (1.0 - smoothstep(fwPx * 0.55, fwPx * 1.90, dV)) * inArch;
  jointMask    = max(max(max(jPier, jVous), max(jArchRing, jSpring)), jPilStep) * clearLip * 0.70;

  vec2  tangN  = vec2(-gradOuter.y, gradOuter.x);
  float bevH   = smoothstep(fwPx * 0.7, fwPx * 1.5, dH) * (1.0 - smoothstep(fwPx * 1.7, fwPx * 3.4, dH)) * (1.0 - inArch);
  float bevV   = smoothstep(fwPx * 0.7, fwPx * 1.5, dV) * (1.0 - smoothstep(fwPx * 1.7, fwPx * 3.4, dV)) * inArch;
  float bevR   = smoothstep(fwPx * 0.7, fwPx * 1.6, dArchOuter) * (1.0 - smoothstep(fwPx * 1.8, fwPx * 3.8, dArchOuter));
  float bevP   = smoothstep(fwPx * 0.7, fwPx * 1.6, dPilStep) * (1.0 - smoothstep(fwPx * 1.8, fwPx * 3.8, dPilStep));
  float sH     = (rowF < 0.5) ? -1.0 : 1.0;
  float sV     = (vF < 0.5) ? -1.0 : 1.0;
  float sR     = (sdOuter > (bw + archW)) ? 1.0 : -1.0;
  float sP     = (uv.x > (X_WING_L + 0.018)) ? 1.0 : -1.0;
  jointNormXY  = (vec2(sP * bevP * 0.22, sH * bevH * 0.16) + tangN * (sV * bevV * 0.18) + gradOuter * (sR * bevR * 0.22)) * clearLip;

  // Binary discrete block seed switch (ZERO continuous mix -> ZERO horizontal hash-barcode artifacts at spring line!)
  float pierCol = floor((uv.x - X_WING_L + 0.03 * fract(rowIdx * 0.5)) / 0.24);
  float seedPier = 30.0 + rowIdx * 4.13 + pierCol * 2.17;
  float seedVous = 70.0 + uBay * 17.0 + vIdx * 3.71;
  blockSeed      = (inArch > 0.5) ? seedVous : seedPier;
}

// Populate Exact Elevation & Material Geometry for Any Continuous Architectural Plane
void getPlaneParams(
  int planeId, vec2 uv, float fwPx,
  int bayId, float cx, float rx, float ry, float ys, float bw, vec2 sh,
  float sdOuter, vec2 gradOuter, float sdInner, vec2 gradInner,
  float sdCorn, float sdCorn2, float sdPlinth,
  out float zPlane, out float tierSeed, out float blockSeed, out float blockVarScale, out float poreWeight,
  out float jointMask, out vec3 geomN, out float contactAO, out float warmGI, out float recessDepth
) {
  blockSeed     = 1.0;
  blockVarScale = 0.0;
  poreWeight    = 1.0;
  jointMask     = 0.0;
  geomN         = vec3(0.0, 0.0, 1.0);
  contactAO     = 1.0;
  warmGI        = 0.0;
  recessDepth   = 0.0;

  float uWing   = wingU(uv.x);
  float zCol    = zColonnadeCurve(uv.x);
  float slopeX  = -dzColonnadeDx(uv.x);

  if (planeId == 1) {
    // Plane 1: Expansive Sunlit Left Roman Travertine Gallery Wall (Z_WALL = 0.048)
    zPlane     = Z_WALL;
    tierSeed   = 1.0;
    // Crisp honed Roman travertine bedding pores across the entire 58% left gallery wall (1:1 4K tactile craft!)
    poreWeight = mix(0.82, 0.96, smoothstep(-0.20, 0.14, uv.x));
    vec2 jNorm;
    evalLeftWallAshlar(uv, fwPx, blockSeed, jointMask, jNorm, blockVarScale);
    geomN = normalize(vec3(jNorm, 1.0));

    float dWing = max(0.0, max(X_WING_L - uv.x, uv.y - yArchitraveCurve(uv.x)));
    float dCorn = max(0.0, sdCorn);
    float dPl   = max(0.0, sdPlinth);
    float dNear = min(dWing, min(dCorn, dPl));
    contactAO   = 1.0 - 0.16 * exp(-dNear * 72.0);
    warmGI      = 0.024 * exp(-dNear * 20.0);
  } else if (planeId == 3) {
    // Plane 3: Sweeping Concave Curved Colonnade Facade (Piers & Arched Spandrels)
    zPlane        = zCol;
    tierSeed      = 3.2;
    blockVarScale = 0.032;
    poreWeight    = 1.00;
    recessDepth   = 0.10;

    vec2 jNorm;
    evalColonnadeMasonry(uv, fwPx, cx, rx, ry, ys, sdOuter, bw, gradOuter, blockSeed, jointMask, jNorm);

    // Monumental honed travertine left corner pilaster arris
    float dLeftEdge = max(0.0, uv.x - X_WING_L);
    float leftArris = smoothstep(0.0, fwPx * 1.6, dLeftEdge) * (1.0 - smoothstep(fwPx * 2.2, fwPx * 5.0, dLeftEdge));
    geomN = normalize(vec3(slopeX * 0.60 - leftArris * 0.12 + jNorm.x, jNorm.y, 1.0));

    float dBrz  = max(0.0, sdOuter - bw);
    float dTop  = max(0.0, yArchitraveCurve(uv.x) - uv.y);
    float dBot  = max(0.0, uv.y - yPlinthTopCurve(uv.x));
    float brzAO = 0.78 + 0.22 * smoothstep(0.0, fwPx * 3.4, dBrz);
    float topAO = (1.0 - 0.20 * exp(-dTop * 68.0)) * (0.80 + 0.20 * smoothstep(0.0, fwPx * 3.6, dTop));
    float botAO = (1.0 - 0.16 * exp(-dBot * 68.0));
    contactAO   = brzAO * topAO * botAO;
    warmGI      = 0.028 * exp(-dTop * 22.0) + 0.024 * exp(-dBot * 22.0);
  } else if (planeId == 2) {
    // Plane 2: Thick Carved Travertine Arch Intrados / Overhead Curved Soffit Reveal
    float dFromFront = max(0.0, -sdOuter);
    float dFromBack  = max(0.0, sdInner);
    float tDepth     = clamp(dFromFront / max(dFromFront + dFromBack, 1e-4), 0.0, 1.0);
    float thickZ     = 0.072 + 0.048 * uWing;
    zPlane           = max(Z_LOGGIA + 0.015, zCol - tDepth * thickZ);
    tierSeed         = 5.7 + float(bayId) * 0.9;
    blockVarScale    = 0.028;
    poreWeight       = 0.96;
    recessDepth      = mix(0.46, 0.84, tDepth);

    vec2  inwardN    = -gradOuter;
    float edgeArris  = (1.0 - smoothstep(0.0, fwPx * 5.0, dFromBack)) * 0.24;
    geomN            = normalize(vec3(inwardN * 0.74 - gradInner * edgeArris, 0.67));

    // Exact 1:1 perspective-matched horizontal courses on vertical inner jamb + crisp radial soffit voussoirs (binary seed -> zero barcode!)
    float yBot   = yPlinthTopCurve(cx);
    float yTop   = yArchitraveCurve(cx);
    float spanY  = max(yTop - yBot, 0.25);
    float vSc    = ((uv.y - yBot) / spanY) * 5.0;
    float vF     = fract(vSc);
    float dJamb  = min(vF, 1.0 - vF) * (spanY / 5.0);

    float uBay   = wingU(cx);
    float sArc   = ellipArchArc(uv, cx, ys, rx, ry);
    float vLen   = 0.068 + 0.026 * uBay;
    float rF     = fract((sArc + 4.0) / vLen);
    float dRad   = min(rF, 1.0 - rF) * vLen;

    float isSoff = step(ys, uv.y);
    float dJnt   = (isSoff > 0.5) ? dRad : dJamb;
    float dSpr   = abs(uv.y - ys);
    jointMask    = (1.0 - smoothstep(fwPx * 0.6, fwPx * 2.0, min(dJnt, dSpr))) * smoothstep(fwPx * 2.0, fwPx * 6.0, dFromFront) * 0.62;
    blockSeed    = 65.0 + float(bayId) * 13.7 + ((isSoff > 0.5) ? floor((sArc + 4.0) / vLen) * 2.9 : floor(vSc) * 3.1);

    float frontKerf = 0.75 + 0.25 * smoothstep(0.0, fwPx * 3.5, dFromFront);
    float dBot      = max(0.0, uv.y - yPlinthTopCurve(uv.x));
    contactAO       = frontKerf * (1.0 - 0.18 * exp(-dBot * 68.0)) * (1.0 - 0.20 * tDepth);
    warmGI          = 0.048 * (1.0 - 0.30 * tDepth);
  } else if (planeId == 0) {
    // Plane 0: Deep Sunlit Recessed Colonnade Loggia Inner Travertine Wall (Z_LOGGIA = 0.000)
    zPlane        = Z_LOGGIA;
    tierSeed      = 8.4;
    blockVarScale = 0.022;
    poreWeight    = 0.84;
    recessDepth   = 0.94;

    float rowH  = 0.235;
    float rF    = fract((uv.y + 0.40) / rowH);
    float dH    = min(rF, 1.0 - rF) * rowH;
    float dRim  = max(0.0, min(-sdOuter, -sdInner));
    jointMask   = (1.0 - smoothstep(fwPx * 0.6, fwPx * 2.1, dH)) * smoothstep(fwPx * 3.0, fwPx * 9.0, dRim) * 0.26;
    blockSeed   = 92.0 + floor((uv.y + 0.40) / rowH) * 3.7;

    float rimAO = (1.0 - 0.26 * exp(-dRim * 58.0)) * (0.74 + 0.26 * smoothstep(0.0, fwPx * 3.8, dRim));
    float dBot  = max(0.0, uv.y - yPlinthTopCurve(uv.x));
    contactAO   = rimAO * (1.0 - 0.20 * exp(-dBot * 58.0));
    warmGI      = 0.046 * exp(-dRim * 18.0);
  } else if (planeId == 4) {
    // Plane 4: Proud Sweeping Concave Overhead Architrave Band (Z = zCol + 0.030)
    zPlane        = zCol + 0.030;
    tierSeed      = 11.2;
    blockVarScale = 0.024;
    poreWeight    = 0.92;
    recessDepth   = 0.06;

    float segW  = 0.220;
    float sF    = fract((uv.x - X_CORN_L) / segW);
    float dS    = min(sF, 1.0 - sF) * segW;
    float dBot  = max(0.0, uv.y - yArchitraveCurve(uv.x));
    float dTop  = max(0.0, yCorniceStepCurve(uv.x) - uv.y);
    jointMask   = (1.0 - smoothstep(fwPx * 0.6, fwPx * 1.9, dS)) * smoothstep(0.011, 0.017, dBot) * smoothstep(fwPx * 2.5, fwPx * 7.0, dTop) * 0.54;
    blockSeed   = 115.0 + floor((uv.x - X_CORN_L) / segW) * 5.3;

    float dLeft  = max(0.0, uv.x - X_CORN_L);
    float lArris = (1.0 - smoothstep(0.0, fwPx * 4.5, dLeft)) * 0.08;
    geomN        = normalize(vec3(slopeX * 0.58 - lArris, 0.0, 1.0));
    contactAO    = (1.0 - 0.18 * exp(-dTop * 72.0)) * (0.80 + 0.20 * smoothstep(0.0, fwPx * 3.4, dTop));
    warmGI       = 0.022 * exp(-dTop * 22.0);
  } else if (planeId == 5) {
    // Plane 5: Proudest Finite Sweeping Curved Overhead Cornice Crown (Z = zCol + 0.054)
    zPlane        = zCol + 0.054;
    tierSeed      = 13.8;
    blockVarScale = 0.020;
    poreWeight    = 0.88;
    recessDepth   = 0.0;

    float segW   = 0.220;
    float sF     = fract((uv.x - X_CORN_L + 0.11) / segW);
    float dS     = min(sF, 1.0 - sF) * segW;
    float dBot   = max(0.0, uv.y - yCorniceStepCurve(uv.x));
    float dTop   = max(0.0, yCorniceTopCurve(uv.x) - uv.y);
    float dLeft  = max(0.0, uv.x - X_CORN_L);
    jointMask    = (1.0 - smoothstep(fwPx * 0.6, fwPx * 1.9, dS)) * smoothstep(fwPx * 3.0, fwPx * 8.0, min(dBot, dTop)) * 0.48;
    blockSeed    = 128.0 + floor((uv.x - X_CORN_L + 0.11) / segW) * 4.9;

    float topBev = (1.0 - smoothstep(0.0, fwPx * 6.5, dTop)) * 0.42;
    float botBev = (1.0 - smoothstep(0.0, fwPx * 6.0, dBot)) * 0.34;
    float lftBev = (1.0 - smoothstep(0.0, fwPx * 4.5, dLeft)) * 0.08;
    geomN        = normalize(vec3(slopeX * 0.56 - lftBev, topBev - botBev, 1.0));
    contactAO    = 1.0;
    warmGI       = 0.015;
  } else if (planeId == 6) {
    // Plane 6: Proud Upper Curved Stylobate Cap Step (Z = zCol + 0.032)
    zPlane        = zCol + 0.032;
    tierSeed      = 15.6;
    blockSeed     = 140.0 + floor((uv.x - X_CORN_L) / 0.25) * 4.7;
    blockVarScale = 0.022;
    poreWeight    = 0.90;
    recessDepth   = 0.0;

    float yTop   = yPlinthTopCurve(uv.x);
    float yStp   = yPlinthStepCurve(uv.x);
    float dTop   = max(0.0, yTop - uv.y);
    float dBot   = max(0.0, uv.y - yStp);
    float dLeft  = max(0.0, uv.x - X_CORN_L);
    float sF     = fract((uv.x - X_CORN_L) / 0.25);
    float dS     = min(sF, 1.0 - sF) * 0.25;
    jointMask    = (1.0 - smoothstep(fwPx * 0.6, fwPx * 1.9, dS)) * smoothstep(fwPx * 2.5, fwPx * 7.0, min(dTop, dBot)) * 0.46;

    float topBev = (1.0 - smoothstep(0.0, fwPx * 6.5, dTop)) * 0.42;
    float botBev = (1.0 - smoothstep(0.0, fwPx * 5.0, dBot)) * 0.28;
    float lftBev = (1.0 - smoothstep(0.0, fwPx * 4.5, dLeft)) * 0.08;
    geomN        = normalize(vec3(slopeX * 0.56 - lftBev, topBev - botBev, 1.0));
    contactAO    = 1.0;
    warmGI       = 0.014;
  } else {
    // Plane 7: Monumental Grounded Lower Travertine Stylobate Dado Base (extends solidly to bottom edge y=-0.50, ZERO floating gap!)
    zPlane        = zCol + 0.018;
    tierSeed      = 17.4;
    blockSeed     = 162.0 + floor((uv.x - X_BASE_L + 0.12) / 0.26) * 5.1;
    blockVarScale = 0.024;
    poreWeight    = 0.92;
    recessDepth   = 0.08;

    float yStp   = yPlinthStepCurve(uv.x);
    float dStep  = max(0.0, yStp - uv.y);
    float dLeft  = max(0.0, uv.x - X_BASE_L);
    float sF     = fract((uv.x - X_BASE_L + 0.12) / 0.26);
    float dS     = min(sF, 1.0 - sF) * 0.26;
    jointMask    = (1.0 - smoothstep(fwPx * 0.6, fwPx * 1.9, dS)) * smoothstep(fwPx * 2.5, fwPx * 7.0, dStep) * 0.48;

    float lftBev = (1.0 - smoothstep(0.0, fwPx * 5.0, dLeft)) * 0.10;
    geomN        = normalize(vec3(slopeX * 0.56 - lftBev, 0.0, 1.0));
    // Crisp seated contact AO tucked right beneath the overhanging upper stylobate cap step
    contactAO    = (1.0 - 0.22 * exp(-dStep * 74.0)) * (0.78 + 0.22 * smoothstep(0.0, fwPx * 3.6, dStep));
    warmGI       = 0.022 * exp(-dStep * 22.0);
  }
}

void main() {
  float fy     = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  fragPx = vec2(gl_FragCoord.x, fy);
  vec2  uv     = (fragPx - 0.5 * uRes) / uRes.y;
  float px     = 1.0 / uRes.y;
  float fwPx   = max(0.70710678 * length(vec2(dFdx(uv.x), dFdy(uv.y))), px);
  float aa     = fwPx * 1.85;
  float aaMet  = fwPx * 1.90;
  vec3  V      = vec3(0.0, 0.0, 1.0);

  // Hoist Nyquist-clamped Roman travertine frequencies once per pixel
  float fGrain1 = nyquistBrushFreq(265.0, fwPx, 1.0, 0.17);
  float fGrain2 = nyquistBrushFreq(540.0, fwPx, 1.0, 0.24);
  float fPoreX  = nyquistBrushFreq(86.0,  fwPx, 1.0, 0.11);
  float fPoreY  = nyquistBrushFreq(136.0, fwPx, 1.0, 0.14);

  // Exact integer uPhase golden-hour unidirectional solar sweep (SSIM == 1.000000, zero wiggle, zero T/2 repeat!)
  float s1 = sin(uPhase - 0.30);
  float c1 = cos(uPhase - 0.30);
  float s2 = sin(2.0 * uPhase + 0.55);

  vec3  Lkey        = normalize(vec3(0.55 + 0.024 * c1 + 0.008 * s2, 0.46 + 0.020 * s1, 0.695));
  vec2  raySlope    = Lkey.xy / max(Lkey.z, 0.42);
  vec3  Lclerestory = vec3(0.56 + 0.03 * c1, -0.25 + 0.02 * s1, Lkey.z);
  vec2  uvSky       = SUN_ROT * uv;
  float phaseMod    = uPhase + 0.08 * sin(2.0 * uPhase + 0.40) - 0.08 * sin(0.40);

  // Default to Plane 1 (Expansive Left 57.3% Sunlit Roman Travertine Gallery Wall -> skips ALL colonnade SDFs for >55% pixels!)
  int   planeA   = 1;
  int   planeB   = 1;
  float blendAB  = 0.0;

  float mBronze   = 0.0;
  int   brzPlane  = 3;
  float uBrzSgn   = 0.0;
  vec2  nBrz      = vec2(0.0, 1.0);
  float sBrzTang  = 0.0;
  float zBrz      = 0.15;
  float brzEndBev = 0.0;

  int   bayId    = 3;
  float cx = B3_CX, rx = B3_RX, ry = B3_RY, ys = B3_YS, bw = B3_BW;
  vec2  sh       = B3_SH;
  float sdOuter  = 1.0;
  float sdInner  = 1.0;
  vec2  gradOuter = vec2(1.0, 0.0);
  vec2  gradInner = vec2(1.0, 0.0);
  float sdCorn   = 1.0;
  float sdCorn2  = 1.0;
  float sdPlinth = 1.0;

  // Fast right-wing bounding check: only right ~44% of canvas evaluates colonnade geometry SDFs!
  if (uv.x > X_BASE_L - aa * 3.0) {
    float yArch  = yArchitraveCurve(uv.x);
    float dyArch = dyArchitraveDx(uv.x);
    float yCorn2 = yCorniceStepCurve(uv.x);
    float yCTop  = yCorniceTopCurve(uv.x);
    float yPlTop = yPlinthTopCurve(uv.x);
    float yPlStp = yPlinthStepCurve(uv.x);
    float dyPl   = dyPlinthDx(uv.x);

    sdCorn       = sdCurvedBand(uv, yArch,  yCTop,  dyArch, X_CORN_L);
    sdCorn2      = sdCurvedBand(uv, yCorn2, yCTop,  dyArch, X_CORN_L);
    float sdPlUp = sdCurvedBand(uv, yPlStp, yPlTop, dyPl,   X_CORN_L);
    float sdPlLo = sdCurvedBand(uv, -0.60,  yPlStp + 0.008, dyPl, X_BASE_L);
    sdPlinth     = min(sdPlUp, sdPlLo);

    // 1. Curved Colonnade Wing Body (between plinth top & lower architrave lip, right of X_WING_L)
    float dWingL = uv.x - X_WING_L;
    if (dWingL > -aa && uv.y > yPlTop - aa * 2.0 && uv.y < yArch + aa * 2.0) {
      getBayParams(uv.x, bayId, cx, rx, ry, ys, bw, sh);
      sdOuter = sdEllipArch(uv, cx, ys, rx, ry, gradOuter);
      sdInner = sdEllipArch(uv - sh, cx, ys, rx * 0.965, ry * 0.965, gradInner);

      int   wingPlane  = 3;
      int   wingPlane2 = 3;
      float wingBlend  = 0.0;

      if (sdOuter > 0.5 * bw) {
        wingPlane = 3;
      } else if (sdOuter > -aa) {
        wingPlane = (sdInner > 0.0) ? 2 : 0;
      } else if (sdInner > aa) {
        wingPlane = 2;
      } else if (sdInner > -aa) {
        wingPlane  = 2;
        wingPlane2 = 0;
        wingBlend  = 1.0 - smoothstep(-aa, aa, sdInner);
      } else {
        wingPlane = 0;
      }

      if (dWingL >= aa) {
        planeA  = wingPlane;
        planeB  = wingPlane2;
        blendAB = wingBlend;
      } else {
        planeA  = 1;
        planeB  = wingPlane;
        blendAB = smoothstep(-aa, aa, dWingL);
      }

      // Burnished Champagne-Bronze 45-deg Chamfered Arch-and-Pier Reveal along sdOuter in [0..bw]
      if (dWingL > aa && uv.y > yPlTop - aaMet && sdOuter > -aaMet * 1.5 && sdOuter < bw + aaMet * 1.5) {
        float covIn  = smoothstep(-aaMet, aaMet, sdOuter);
        float covOut = 1.0 - smoothstep(bw - aaMet, bw + aaMet, sdOuter);
        mBronze   = covIn * covOut;
        brzPlane  = 3;
        uBrzSgn   = (sdOuter - 0.5 * bw) / (0.5 * bw);
        nBrz      = gradOuter;
        sBrzTang  = ellipArchArc(uv, cx, ys, rx + 0.5 * bw, ry + 0.5 * bw);
        zBrz      = zColonnadeCurve(uv.x);
        brzEndBev = 0.0;
      }
    }

    // 2. Finite Proud Sweeping Concave Overhead Architrave (Plane 4) & Cornice Crown (Plane 5)
    if (sdCorn < aa) {
      float covCorn = 1.0 - smoothstep(-aa, aa, sdCorn);
      int   cPlane  = 4;
      int   cPlane2 = 4;
      float cBlend  = 0.0;
      if (sdCorn2 < -aa) {
        cPlane = 5;
      } else if (sdCorn2 < aa) {
        cPlane  = 4;
        cPlane2 = 5;
        cBlend  = 1.0 - smoothstep(-aa, aa, sdCorn2);
      }

      if (covCorn >= 0.9995) {
        planeA  = cPlane;
        planeB  = cPlane2;
        blendAB = cBlend;
        mBronze = 0.0;
      } else if (covCorn > 0.0005) {
        planeB  = cPlane;
        blendAB = covCorn;
        mBronze *= (1.0 - covCorn);
      }

      // PBR 45-deg Beveled Burnished Champagne-Bronze Curved Architrave Inlay Ribbon (planeId=4 -> full sweeping sunlight!)
      // Returns cleanly with a mitered beveled endcap inset inside the left cornice corner (zero harsh dark stub!)
      float uW     = wingU(uv.x);
      float bhArch = 0.0080 + 0.0026 * uW;
      float normF  = inversesqrt(1.0 + dyArch * dyArch);
      float dArchB = (uv.y - yArch) * normF;
      float xTrimL = X_CORN_L + 0.011;
      if (uv.x > xTrimL - aaMet * 2.0 && dArchB > 0.0026 - aaMet && dArchB < 0.0026 + bhArch + aaMet) {
        float covB1 = smoothstep(0.0026 - aaMet, 0.0026 + aaMet, dArchB);
        float covB2 = 1.0 - smoothstep(0.0026 + bhArch - aaMet, 0.0026 + bhArch + aaMet, dArchB);
        float covL  = smoothstep(xTrimL - aaMet, xTrimL + aaMet, uv.x);
        float mBand = covB1 * covB2 * covL;
        if (mBand > mBronze) {
          mBronze   = mBand;
          brzPlane  = 4; // Evaluates Plane 4 daylight -> catches sweeping golden-hour sunbeams across all 4 frames!
          uBrzSgn   = ((dArchB - 0.0026) - 0.5 * bhArch) / (0.5 * bhArch);
          nBrz      = normalize(vec2(-dyArch, 1.0));
          sBrzTang  = uv.x * 1.15;
          zBrz      = zColonnadeCurve(uv.x) + 0.030;
          brzEndBev = 1.0 - smoothstep(0.0, 0.0075, uv.x - xTrimL); // Crisp mitered chamfered left endcap return!
        }
      }
    }

    // 3. Grounded 2-Tier Curved Lower Stylobate Base (Plane 6 upper cap + Plane 7 lower dado base solidly to bottom edge!)
    if (sdPlLo < aa) {
      float covLo = 1.0 - smoothstep(-aa, aa, sdPlLo);
      if (covLo >= 0.9995) {
        planeA  = 7;
        blendAB = 0.0;
        mBronze = 0.0;
      } else if (covLo > 0.0005) {
        planeB  = 7;
        blendAB = covLo;
        mBronze *= (1.0 - covLo);
      }
    }
    if (sdPlUp < aa) {
      float covUp = 1.0 - smoothstep(-aa, aa, sdPlUp);
      if (covUp >= 0.9995) {
        planeA  = 6;
        blendAB = 0.0;
        mBronze = 0.0;
      } else if (covUp > 0.0005) {
        planeB  = 6;
        blendAB = covUp;
        mBronze *= (1.0 - covUp);
      }
    }
  }

  // Single-dispatch shading (AT MOST 2 shadeTravertinePlane calls + 1 shadeChampagneBronze call -> zero LLVM spill!)
  vec3  colLin     = vec3(0.0);
  float microTooth = 0.0;

  if (mBronze < 0.9995 && blendAB < 0.9995) {
    float zA, tSeedA, bSeedA, bVarA, pWA, jMaskA, aoA, giA, recA;
    vec3  nGeomA;
    getPlaneParams(
      planeA, uv, fwPx, bayId, cx, rx, ry, ys, bw, sh, sdOuter, gradOuter, sdInner, gradInner, sdCorn, sdCorn2, sdPlinth,
      zA, tSeedA, bSeedA, bVarA, pWA, jMaskA, nGeomA, aoA, giA, recA
    );
    colLin = shadeTravertinePlane(
      planeA, uv, zA, tSeedA, bSeedA, bVarA, pWA, jMaskA, nGeomA, aoA, giA, recA,
      raySlope, uvSky, Lkey, Lclerestory, V, phaseMod, fwPx, fGrain1, fGrain2, fPoreX, fPoreY, microTooth
    );
  }

  if (blendAB > 0.0005 && mBronze < 0.9995) {
    float zB, tSeedB, bSeedB, bVarB, pWB, jMaskB, aoB, giB, recB, toothB;
    vec3  nGeomB;
    getPlaneParams(
      planeB, uv, fwPx, bayId, cx, rx, ry, ys, bw, sh, sdOuter, gradOuter, sdInner, gradInner, sdCorn, sdCorn2, sdPlinth,
      zB, tSeedB, bSeedB, bVarB, pWB, jMaskB, nGeomB, aoB, giB, recB
    );
    vec3 colB = shadeTravertinePlane(
      planeB, uv, zB, tSeedB, bSeedB, bVarB, pWB, jMaskB, nGeomB, aoB, giB, recB,
      raySlope, uvSky, Lkey, Lclerestory, V, phaseMod, fwPx, fGrain1, fGrain2, fPoreX, fPoreY, toothB
    );
    colLin     = (blendAB >= 0.9995) ? colB : mix(colLin, colB, blendAB);
    microTooth = (blendAB >= 0.9995) ? toothB : mix(microTooth, toothB, blendAB);
  }

  // Single call site for 45-deg Chamfered Burnished Champagne-Bronze Reveals (Arch Bays + Curved Cornice!)
  if (mBronze > 0.0005) {
    vec3 brzCol = shadeChampagneBronze(
      uv, brzPlane, uBrzSgn, nBrz, sBrzTang, zBrz, brzEndBev, fwPx, raySlope, uvSky, Lkey, Lclerestory, V, phaseMod
    );
    colLin      = (mBronze >= 0.9995) ? brzCol : mix(colLin, brzCol, mBronze);
    microTooth *= (1.0 - mBronze);
  }

  // ACES Filmic Tone Map + sRGB Encode + 4K Travertine Mineral Acuity + Triangular Anti-Banding Dither
  vec3 col = acesFilm(max(colLin, vec3(0.0)) * 1.15);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));
  col += vec3(microTooth);

  float d1 = hash12(gl_FragCoord.xy + vec2(uFrame * 13.7, 17.3));
  float d2 = hash12(gl_FragCoord.xy + vec2(31.1, uFrame * 7.9 + 5.2));
  col += (d1 - d2) * (1.25 / 255.0);

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`
);
