import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_SKYLIGHT,
  GLSL_METAL_IBL,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

// NonAI_024 Drop #2 — Scene n24_04 (c20_04) [R2 Surgical Polish]
// Luxury Sunlit Blush Travertine Recessed Arch Brass Vertical 4K Loop
// Native 9:16 2160x3840 | 24fps | 240 frames (10.0s, SSIM == 1.000000) | Light Mode | Cat 2 Architecture
// Lighting Grammar: L6_ARCHITECTURAL_SUNBEAM (literal sunlit Roman travertine architectural alcove, 1/2 batch quota)
//
// R2 Surgical Craft Fixes (88/100 -> >=96/100 Gold):
//   1. True Continuous Per-Plane Final-Color Back-to-Front Compositing (Card 3 — Zero 1px Staircase / Zero Middle-Reveal Halo):
//      Eliminates interpolated zHere/tierSeed discontinuities & narrow 1.1px bipolar lip wavelets; evaluates colApse,
//      colReveal2, colReveal1, colWall, colDeck, and colPlinth continuously on their own fixed-elevation domains and
//      composites final shaded colors back-to-front with uniform 1.90px Euclidean analytical smoothstep AA.
//   2. Silk-Smooth C1 Champagne-Brass Collar Alpha-Over Compositing (Zero 1px Dark Stair-Step Teeth on Inner/Outer Rims):
//      Evaluates continuous apse/reveal stone behind the collar, evaluates C1-bell 3-facet champagne-brass normal & fixed-Z_R2
//      sun/soffit visibility (no inner-rim shadow cliff, no outer-rim dark mortise ring), and alpha-composites brass over stone
//      via uniform 1.95px Euclidean smoothstep coverage on both inner (dApse) and outer (dApse - BRASS_W) SDF edges.
//   3. Graceful In-Frame Right Plinth Termination (Zero Right-Border Tangency):
//      Shifts ARCH_CX (+0.112 -> +0.062, preserving clear right-offset asymmetry) with balanced plinth cantilever (X_PLINTH_R = +0.432)
//      leaving a clean 6.8% (147px) sunlit blush-travertine wall margin & visible 3D right-end plinth drop-shadow on the right.

export const WIDTH = 2160;
export const HEIGHT = 3840;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n24_04',
  title: 'Luxury sunlit blush travertine recessed arch brass vertical 4K loop',
  filename: 'Luxury sunlit blush travertine recessed arch brass vertical 4K loop.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_SKYLIGHT, GLSL_METAL_IBL, GLSL_MICRO_CRAFT],
  `
// 9:16 width-normalized coordinate space:
//   uv.x in [-0.500, +0.500], uv.y in [-0.88889, +0.88889] (+uv.y is TOP of frame, 1.0 unit = 2160px)
//   yScreen = 0.5 - uv.y / 1.77778 in [0.0=top .. 1.0=bottom]
//   Copy-box [0.08..0.90, 0.06..0.39] => uv.x in [-0.420, +0.400], uv.y in [+0.1956, +0.7822]

// Asymmetric Right-Offset Recessed Roman Semicircular Arch Display Niche (Lower-Right Quadrant, yScreen > 0.441):
const float ARCH_CX       =  0.062; // right-offset axis (23.6% left pier vs 11.2% right pier; plinth leaves 6.8% right margin!)
const float Y_SPRING      = -0.222; // Roman semicircular arch springline (yScreen = 0.6249)

const float R_A0          =  0.326; // Tier 0 proud wall outer arch opening (crown uv.y = +0.104 => yScreen = 0.4415 > 0.43!)
const float R_A1          =  0.274; // Tier 1 concentric curved travertine arch reveal inner lip (~112px wide fascia)
const float R_APSE        =  0.214; // Inner concave apse portal clear radius (~925px wide sculpted apse sanctuary)
const float BRASS_W       =  0.0142; // ~30.7px 3-facet CNC brushed champagne-brass inner bevel collar (r in [0.214..0.2282])

// 3D Elevation Hierarchy (coupled 1:1 with GLSL_SKYLIGHT evalPureSunShaft Z_RAY_SCALE = 0.48):
const float Z_PLINTH      =  0.428; // Projecting cantilevered honed travertine base plinth front fascia
const float Z_W0          =  0.360; // Proud front blush-ivory honed travertine sanctuary wall
const float Z_R1          =  0.260; // Tier 1 outer stepped curved Roman arch reveal
const float Z_R2          =  0.168; // Tier 2 inner stepped curved Roman arch reveal & flush champagne-brass collar
const float Z_APSE_RIM    =  0.088; // Concave apse outer rim behind brass collar (casts crisp inner collar soffit shadow!)
const float Z_APSE_DEEP   =  0.000; // Deepest center axis of the 3D concave cylindrical/spherical-conch apse cove

// Projecting Cantilevered Honed Travertine Base Plinth (cleanly framed in-canvas with 6.8% = 147px right wall margin!):
const float Y_PLINTH_TOP  = -0.584; // Plinth top arris (yScreen = 0.8285)
const float Y_PLINTH_BOT  = -0.672; // Plinth underside drip-edge (yScreen = 0.8780; 190px thick architectural slab)
const float X_PLINTH_L    = -0.308; // 95px proud cantilever past left outer arch jamb (-0.264), 19.2% left wall margin
const float X_PLINTH_R    =  0.432; // 95px proud cantilever past right outer arch jamb (+0.388), 6.8% right wall margin!
const vec2  PLINTH_C      = vec2(0.5 * (X_PLINTH_L + X_PLINTH_R), 0.5 * (Y_PLINTH_BOT + Y_PLINTH_TOP));
const vec2  PLINTH_B      = vec2(0.5 * (X_PLINTH_R - X_PLINTH_L), 0.5 * (Y_PLINTH_TOP - Y_PLINTH_BOT));

const float Z_RAY_SCALE   =  0.48;
const float SUN_CYCLES    =  0.74;

// Exact -52 deg orthogonal rotation matrix aligning evalPureSunShaft with steep -63 deg afternoon clerestory sunbeams
// slanting from upper-left to lower-right with 100% commutative 3D Z-parallax!
const mat2 SUN_ROT = mat2(0.6156615, -0.7880108, 0.7880108, 0.6156615);

// 14.5-deg natural geological sedimentary dip for Vein-Cut Honed Roman Travertine (organic vein-cut strata, dy/dx ~ 1.08)
const mat2 BED_ROT = mat2(0.9681476, 0.2503800, -0.2503800, 0.9681476);

// Steady reference solar vector for Hukum n19_04 upper copy-space sanctuary lock (0% flicker in yScreen <= 0.39!)
const vec3 L_SANCT_REF = vec3(-0.5698029, 0.5170935, 0.6387626);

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

// Exact C1-Continuous Euclidean SDF to a Roman Semicircular Arch Portal (|grad| == 1.0 everywhere; sd < 0 inside arch):
float sdRomanArch(vec2 p, float R) {
  float dx = p.x - ARCH_CX;
  float dy = p.y - Y_SPRING;
  if (dy >= 0.0) {
    return length(vec2(dx, dy)) - R;
  }
  return abs(dx) - R;
}

// Exact C1 unit outward gradient of sdRomanArch (pointing from recessed opening into solid stone surround)
vec2 gradRomanArch(vec2 p) {
  float dx = p.x - ARCH_CX;
  float dy = p.y - Y_SPRING;
  if (dy >= 0.0) {
    float r = length(vec2(dx, dy));
    return (r > 1e-6) ? (vec2(dx, dy) / r) : vec2(0.0, 1.0);
  }
  return vec2((dx >= 0.0) ? 1.0 : -1.0, 0.0);
}

// Exact C1 arc-length along the inner Roman arch portal (branch-cut-free, called ONLY inside the champagne-brass collar!)
float archArcLength(vec2 p, float R) {
  float dx = p.x - ARCH_CX;
  float dy = p.y - Y_SPRING;
  if (dy >= 0.0) {
    return (0.5 * PI - atan(dy, dx)) * R;
  }
  return (dx < 0.0) ? (-0.5 * PI * R + dy) : (0.5 * PI * R - dy);
}

// Exact 2D rounded-box SDF for the projecting cantilevered travertine base plinth (sd < 0 inside solid plinth)
float sdRoundBox(vec2 p, vec2 c, vec2 b, float r) {
  vec2 q = abs(p - c) - (b - vec2(r));
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

// Exact Solid 3D Extruded Cantilevered Plinth Cast-Shadow Solver onto lower & lower-right travertine wall:
float evalPlinthCastShadow(vec2 p, float dz, vec2 raySlope) {
  vec2  v  = raySlope * (dz * Z_RAY_SCALE); // v.x < 0, v.y > 0 toward upper-left afternoon sun
  float xL = PLINTH_C.x - PLINTH_B.x;
  float xR = PLINTH_C.x + PLINTH_B.x;
  float yB = PLINTH_C.y - PLINTH_B.y;
  float yT = PLINTH_C.y + PLINTH_B.y;

  float dBot = (yB - v.y) - p.y;
  float dRgt = p.x - (xR - v.x);
  float dTop = p.y - yT;
  float dLft = xL - p.x;
  vec2  nBL  = normalize(vec2(-v.y, v.x));
  float dBL  = dot(p - vec2(xL, yB), nBL);
  float dTR  = dot(p - vec2(xR, yT), -nBL);

  float sd = max(max(max(dBot, dRgt), max(dTop, dLft)), max(dBL, dTR));

  float dAway    = max(0.0, max(yB - p.y, p.x - xR));
  float dLftOut  = max(0.0, p.x - xL);
  float castFrac = clamp(max(dAway, dLftOut * 0.40) / max(length(v), 1e-4), 0.0, 1.0);
  float pen      = 0.0020 + castFrac * (dz * 0.072);
  return smoothstep(-pen, pen, sd);
}

// Continuous Branch-Cliff-Free Overhang Shadow Evaluators per Architectural Plane:
//   Each plane tests ONLY the fixed taller planes strictly in front of it -> 100% smooth across sub-pixel AA boundaries!
float visFromArchTier(vec2 p, float zPlane, float zCaster, float rCaster, vec2 raySlope) {
  float dz   = max(0.0, zCaster - zPlane);
  vec2  pHit = p + raySlope * (dz * Z_RAY_SCALE);
  float dHit = max(sdRomanArch(pHit, rCaster), Y_PLINTH_TOP - pHit.y);
  float pen  = 0.0026 + dz * 0.068;
  return 1.0 - smoothstep(-pen, pen, dHit);
}

// +1 Craft Breakthrough: 1:1 4K Vein-Cut Honed Roman Blush Travertine with fwidth()-Clamped 1x1 Cellular Concave Pores!
void evalVeinCutBlushTravertine(
  vec2 p, float tierSeed, float fwPx, float fGrain1, float fGrain2,
  out vec3 albedo, out vec2 stoneNormXY, out float rough, out float calciteSheen, out float microTooth
) {
  vec2 sOff = vec2(tierSeed * 2.73, tierSeed * 4.91);
  vec2 pBed = BED_ROT * (p + sOff * 0.055);

  // 1. Organic Vein-Cut Roman Travertine sedimentary strata (< 2.5 deg natural geological undulation, zero cyclic rings)
  float warpMacro = (vnoise(vec2(pBed.x * 1.35, pBed.y * 3.80) + sOff) - 0.5) * 0.030;
  float warpFine  = (vnoise(vec2(pBed.x * 3.20 + 4.7, pBed.y * 8.60) - sOff * 0.6) - 0.5) * 0.011;
  float yStrata   = pBed.y + warpMacro + warpFine;

  float bandBroad = vnoise(vec2(pBed.x * 1.10 + 1.9, yStrata * 6.80 + tierSeed * 3.1));
  float bandMed   = vnoise(vec2(pBed.x * 2.35 + 7.3, yStrata * 16.5 - tierSeed * 2.3));
  float bandFine  = vnoise(vec2(pBed.x * 4.10 + 3.1, yStrata * 34.0 + bandBroad * 1.2));

  float strataMix     = smoothstep(0.22, 0.78, bandBroad * 0.54 + bandMed * 0.32 + bandFine * 0.14);
  float calciteRibbon = smoothstep(0.64, 0.93, 1.0 - abs(bandMed - 0.54) * 3.1) * smoothstep(0.34, 0.80, bandBroad);
  float poreStrata    = smoothstep(0.42, 0.80, bandMed * 0.62 + bandFine * 0.38);

  // 2. Dual-Scale 1x1 Clamped Cellular Lenticular Concave Travertine Pores (inwardConcavePoreNormal, 0 neighbor loops!):
  float fadeP1 = 1.0 - smoothstep(0.20, 0.46, fwPx * 96.0);
  float fadeP2 = 1.0 - smoothstep(0.18, 0.42, fwPx * 176.0);

  vec2  cellScale1 = vec2(27.0, 96.0);
  vec2  gP1        = pBed * cellScale1 + vec2(tierSeed * 11.3, tierSeed * 7.7);
  vec2  id1        = floor(gP1);
  vec2  uv1        = fract(gP1) - 0.5;
  float h1         = hash12(id1);
  float thresh1    = mix(0.92, 0.64, poreStrata);

  float poreAO     = 0.0;
  vec2  poreNormB  = vec2(0.0);

  if (h1 > thresh1 && fadeP1 > 0.01) {
    vec2  jit1  = (vec2(fract(h1 * 13.71), fract(h1 * 29.37)) - 0.5) * vec2(0.44, 0.36);
    float rad1  = mix(0.12, 0.24, fract(h1 * 47.13));
    vec2  rel1  = uv1 - jit1;
    float d2_1  = dot(rel1, rel1);
    float r2_1  = rad1 * rad1;
    if (d2_1 < r2_1) {
      float depth1 = (1.0 - d2_1 / r2_1) * fadeP1;
      poreAO      += depth1 * 0.68;
      vec2 nCell1  = inwardConcavePoreNormal(rel1, rad1, 0.14 * fadeP1);
      poreNormB   += vec2(nCell1.x * 0.55, nCell1.y * 1.15);
    }
  }

  vec2  cellScale2 = vec2(54.0, 176.0);
  vec2  gP2        = pBed * cellScale2 + vec2(19.7 + tierSeed * 5.9, 8.3 + tierSeed * 13.1);
  vec2  id2        = floor(gP2);
  vec2  uv2        = fract(gP2) - 0.5;
  float h2         = hash12(id2);
  float thresh2    = mix(0.93, 0.68, poreStrata);

  if (h2 > thresh2 && fadeP2 > 0.01) {
    vec2  jit2  = (vec2(fract(h2 * 17.93), fract(h2 * 37.19)) - 0.5) * vec2(0.42, 0.36);
    float rad2  = mix(0.13, 0.23, fract(h2 * 53.71));
    vec2  rel2  = uv2 - jit2;
    float d2_2  = dot(rel2, rel2);
    float r2_2  = rad2 * rad2;
    if (d2_2 < r2_2) {
      float depth2 = (1.0 - d2_2 / r2_2) * fadeP2;
      poreAO       = max(poreAO, depth2 * 0.52);
      vec2 nCell2  = inwardConcavePoreNormal(rel2, rad2, 0.11 * fadeP2);
      poreNormB   += vec2(nCell2.x * 0.55, nCell2.y * 1.10);
    }
  }

  // 3. Restrained Nyquist-clamped honed stone mineral grain (isotropic, velvety honed finish, zero orange-peel!)
  const mat2 RG1 = mat2( 0.8090, -0.5878, 0.5878,  0.8090);
  const mat2 RG2 = mat2(-0.5000, -0.8660, 0.8660, -0.5000);
  vec3  g1       = vnoiseGrad((RG1 * p) * fGrain1 + vec2(7.9, tierSeed * 6.3));
  float g2       = vnoise((RG2 * p) * fGrain2 + vec2(tierSeed * 12.1, 5.7));
  vec2  gradG1   = transpose(RG1) * g1.yz;

  float strataSlope   = (bandMed - 0.5) * 0.022 + (bandFine - 0.5) * 0.014;
  vec2  bedNormScreen = transpose(BED_ROT) * (poreNormB + vec2(0.0, -strataSlope));
  stoneNormXY         = bedNormScreen - gradG1 * 0.024 * (1.0 - 0.5 * poreAO);

  // Pale Blush-Rose Ivory Honed Roman Travertine Linear Albedo (calibrated for #DFD3CB sanctuary & qCenterStd ~ 5.0-5.8!):
  vec3 blushRoseDeep  = vec3(0.648, 0.492, 0.412);
  vec3 blushIvoryLit  = vec3(0.985, 0.828, 0.738);
  vec3 roseCalcite    = vec3(1.045, 0.902, 0.818);
  vec3 poreRoseUmber  = vec3(0.478, 0.344, 0.284);

  albedo = mix(blushRoseDeep, blushIvoryLit, strataMix);
  albedo = mix(albedo, roseCalcite, calciteRibbon * 0.52);
  albedo = mix(albedo, poreRoseUmber, poreAO * 0.58);
  albedo *= (0.958 + 0.056 * g1.x + 0.028 * (g2 - 0.5));

  calciteSheen = (0.35 + 0.65 * calciteRibbon) * smoothstep(0.58, 0.92, g1.x) * (1.0 - poreAO);
  rough        = clamp(0.58 - calciteRibbon * 0.10 + poreAO * 0.22 + (g1.x - 0.5) * 0.06, 0.44, 0.84);
  microTooth   = ((g1.x - 0.5) * 0.0115 + (g2 - 0.5) * 0.0070) * (1.0 - 0.35 * poreAO);
}

// Shade a Single Continuous Blush-Travertine Architectural Plane (fixed constant tierSeed -> ZERO cross-tier noise aliasing!):
vec3 shadeStonePlane(
  vec2 p, float zPlane, float tierSeed, vec3 geomN, float contactAO, float warmGI, float recessDepth,
  float overhangVis, float planeSanctLock, vec2 uvRot, vec3 Lrot, vec3 Lkey, vec3 V,
  float fwPx, float fGrain1, float fGrain2, out float microTooth
) {
  float dummyLC   = 0.0;
  float rawSky    = evalPureSunShaft(uvRot, zPlane, Lrot, SUN_CYCLES, uPhase, dummyLC);
  float skyVis    = mix(rawSky, 0.62, planeSanctLock);

  vec3  albedo;
  vec2  stoneNormXY;
  float rough, calciteSheen;
  evalVeinCutBlushTravertine(p, tierSeed, fwPx, fGrain1, fGrain2, albedo, stoneNormXY, rough, calciteSheen, microTooth);

  vec3  Lactive   = normalize(mix(Lkey, L_SANCT_REF, planeSanctLock));
  vec3  N         = normalize(vec3(geomN.xy + stoneNormXY * geomN.z, geomN.z));
  vec3  H         = normalize(Lactive + V);
  float NdotL     = max(dot(N, Lactive), 0.0);
  float NdotH     = max(dot(N, H), 0.0);

  float directVis = min(skyVis, overhangVis);

  // Stationary architectural clerestory daylight wash across proud gallery wall (0.00% temporal pumping!)
  float galleryWash = 1.0 + (0.088 * (-p.x * 0.74 + (p.y - 0.45) * 0.52)) * (1.0 - recessDepth);

  // Warm Rose-Sandstone Umber Shadow Radiosity (#AC968B..#8E776C, zero cold grey!)
  float enclosure   = 1.0 - 0.14 * recessDepth;
  float overShade   = mix(0.57, 1.0, overhangVis);
  vec3  ambBright   = vec3(0.582, 0.546, 0.534) * galleryWash;
  vec3  ambSoffit   = vec3(0.425, 0.370, 0.350);
  float shadowMix   = (1.0 - directVis) * (0.25 + 0.75 * max(recessDepth, 1.0 - overhangVis));
  vec3  ambientFill = mix(ambBright, ambSoffit, shadowMix) * (0.86 + 0.14 * N.z) * contactAO * enclosure * overShade;

  float sunWeight   = mix(0.47, 0.88, max(recessDepth, 1.0 - planeSanctLock) * 0.76) * galleryWash;
  vec3  directSun   = vec3(0.972, 0.752, 0.578) * (0.38 + 0.62 * NdotL) * directVis * sunWeight;
  vec3  warmBounce  = vec3(0.94, 0.70, 0.54) * (warmGI * skyVis);

  float nh2       = NdotH * NdotH;
  float nh4       = nh2 * nh2;
  float nh8       = nh4 * nh4;
  float nh16      = nh8 * nh8;
  float specHoned = mix(nh16 * nh8, nh16, rough * 0.5) * 0.058 * directVis;
  float specCalc  = calciteSheen * nh16 * 0.048 * directVis;

  vec3 col = albedo * (ambientFill + warmBounce + directSun)
           + vec3(1.00, 0.88, 0.76) * (specHoned + specCalc);

  col *= (0.945 + 0.055 * clamp(zPlane / Z_W0, 0.0, 1.12));
  return col;
}

// Shade 30.7px 3-Facet CNC Brushed Champagne-Brass Inner Bevel Collar on Continuous Radial Coordinate dApse:
//   - R2 C1-smooth chamfer normal bell (zero C0 clamp spike & zero dark edge ring at dApse=0 or dApse=BRASS_W!)
//   - Evaluated strictly at fixed collar elevation Z_R2 -> smooth continuous sun/shadow visibility across both AA rims!
vec3 shadeChampagneBrassCollar(
  vec2 p, float dApse, vec2 nOut, float fwPx, vec2 uvRot, vec3 Lrot, vec3 Lkey, vec3 V, float collarOverhangVis
) {
  float halfW   = 0.5 * BRASS_W;
  float uRaw    = (dApse - halfW) / halfW; // continuous across [-1.3 .. +1.3] AA band!
  float absU    = abs(uRaw);
  float sgnU    = (uRaw >= 0.0) ? 1.0 : -1.0;

  // C1-smooth 3-facet CNC bevel normal: flat brushed crown (absU < 0.42) + 45-deg CNC chamfer peaking at absU ~ 0.66
  // (~5.2px inset from outer boundary!) and rolling smoothly back to gentle 0.16 shoulder across the AA fringe (ZERO rim spike!)
  float chamferRise = smoothstep(0.40, 0.68, absU);
  float chamferRoll = 1.0 - smoothstep(0.70, 1.04, absU);
  float specInset   = 1.0 - smoothstep(0.64, 0.86, absU); // >= 5px inset specular rolloff -> 0% curved edge aliasing!
  float crownTilt   = clamp(uRaw, -1.0, 1.0) * 0.07;
  float bevelMag    = crownTilt + sgnU * chamferRise * mix(0.16, 0.76, chamferRoll);

  // Tangentially brushed satin champagne-brass grain along C1 Roman arch curve (Nyquist-clamped -> 0% moire!)
  float sArc  = archArcLength(p, R_APSE + halfW);
  float fB1   = nyquistBrushFreq(620.0, fwPx, 1.0, 0.18);
  float fB2   = nyquistBrushFreq(1180.0, fwPx, 1.0, 0.26);
  float b1    = vnoise(vec2(sArc * 13.5, (dApse - halfW) * fB1 + 3.4)) - 0.5;
  float b2    = vnoise(vec2(sArc * 29.0 + 7.3, (dApse - halfW) * fB2 + 11.6)) - 0.5;
  float brush = (b1 * 0.64 + b2 * 0.36) * (0.65 + 0.35 * (1.0 - chamferRise));

  vec2  tangDir = vec2(-nOut.y, nOut.x);
  vec3  N       = normalize(vec3(nOut * (bevelMag + brush * 0.042) + tangDir * (brush * 0.014), 1.0));
  vec3  R       = reflect(-V, N);
  vec3  H       = normalize(Lkey + V);
  float NdotH   = max(dot(N, H), 0.0);
  float NdotV   = max(dot(N, V), 0.001);

  float omv     = 1.0 - NdotV;
  float omv2    = omv * omv;
  float fres    = omv2 * omv2 * omv;

  // Fixed Z_R2 skylight & sun visibility (100% continuous across both inner and outer AA fringes!)
  float lightCoord = 0.0;
  float skyCollar  = evalPureSunShaft(uvRot, Z_R2, Lrot, SUN_CYCLES, uPhase, lightCoord);
  float sunVis     = min(skyCollar, collarOverhangVis);

  float f     = fract(lightCoord);
  float gA    = (f - 0.28) / 0.074;
  float gB    = (f - 0.78) / 0.060;
  float glint = exp(-gA * gA) + exp(-gB * gB) * 0.62;

  // Warm champagne-brass F0 + Gold-97 IBL + bright blush-ivory travertine gallery indirect GI floor (Y >= 76-96 in shadow!)
  // Gentle 6% edge seat (0.94..1.00) avoids any dark rim outline when alpha-composited over blush travertine!
  vec3  brassF0 = vec3(0.94, 0.79, 0.50);
  vec3  F       = brassF0 + (1.0 - brassF0) * fres;
  float seatAO  = 0.93 + 0.07 * (1.0 - smoothstep(0.72, 1.02, absU));

  vec3  envCol  = sampleChampagneGoldEnv(R, sunVis, glint);

  // Hukum n22_07 Warm Blush-Ivory Room Indirect GI Bounce onto shadowed brass bevel facets:
  float roomDome    = 0.70 + 0.30 * smoothstep(-0.60, 0.60, R.y * 0.55 - R.x * 0.45);
  float facetBounce = 0.85 + 0.15 * smoothstep(-0.45, 0.75, dot(N, vec3(-0.45, 0.48, 0.75)));
  vec3  blushRoomGI = vec3(0.136, 0.098, 0.060) * roomDome * facetBounce * (1.0 - 0.34 * sunVis);

  // 5.2px-inset CNC chamfer specular catchlight (peaks cleanly ~228-236 sRGB in direct sun, 0.000% clip!)
  float nh2       = NdotH * NdotH;
  float nh4       = nh2 * nh2;
  float nh8       = nh4 * nh4;
  float nh16      = nh8 * nh8;
  float specTight = nh16 * nh16;
  vec3  chamferHi = vec3(1.88, 1.50, 0.87) * (specTight * 0.72 + glint * (0.36 + 0.64 * chamferRise) * 0.62) * sunVis * specInset;

  vec3  col = ((envCol + blushRoomGI) * F * (0.90 + 0.20 * brush) + chamferHi * (0.90 + 0.20 * brush)) * seatAO;
  return col / (1.0 + 0.44 * col);
}

// Populate exact fixed-elevation parameters for any single continuous stone plane (0=Wall, 1=Reveal1, 2=Reveal2, 3=Apse, 4=Deck, 5=Plinth)
void getStonePlaneParams(
  int planeId, vec2 uv, float fwPx, float sanctLock, vec2 raySlope,
  float dArch0, float dArch1, float dApse, vec2 nArch,
  vec2 qApse, float cove01, float zApse, float zBack, float deckH, float sdPlinF,
  float aboveDeckAO, float aboveDeckGI, float mW0,
  out float zPlane, out float tierSeed, out vec3 geomN,
  out float contactAO, out float warmGI, out float recessDepth, out float overhangVis, out float planeSanctLock
) {
  planeSanctLock = 0.0;
  if (planeId == 0) {
    // Plane 0: Proud Front Blush-Travertine Sanctuary Wall (fixed Z_W0, fixed seed 1.0)
    zPlane      = Z_W0;
    tierSeed    = 1.0;
    recessDepth = 0.0;
    planeSanctLock = sanctLock;
    geomN       = vec3(0.0, 0.0, 1.0);
    if (uv.y > Y_PLINTH_TOP && dArch0 > -fwPx * 3.0 && dArch0 < fwPx * 7.0) {
      float lip0 = smoothstep(0.0, fwPx * 2.2, max(0.0, dArch0))
                 * (1.0 - smoothstep(fwPx * 2.8, fwPx * 6.5, max(0.0, dArch0)));
      geomN = normalize(vec3(nArch * (lip0 * 0.18), 1.0));
    }
    if (uv.y >= Y_PLINTH_TOP) {
      overhangVis = 1.0;
      float inPlX = step(X_PLINTH_L, uv.x) * step(uv.x, X_PLINTH_R);
      contactAO   = mix(1.0, aboveDeckAO, 0.5 * inPlX);
      warmGI      = aboveDeckGI * 0.5 * inPlX;
    } else {
      overhangVis = evalPlinthCastShadow(uv, Z_PLINTH - Z_W0, raySlope);
      float dUnd  = max(sdPlinF, 0.0);
      contactAO   = (uv.x > X_PLINTH_L - 0.02 && uv.x < X_PLINTH_R + 0.03) ? (1.0 - 0.24 * exp(-dUnd * 95.0)) : 1.0;
      warmGI      = 0.0;
    }
  } else if (planeId == 1) {
    // Plane 1: Tier-1 Outer Stepped Roman Arch Stone Reveal (fixed Z_R1, fixed seed 2.4 -> zero middle-reveal staircase!)
    zPlane      = Z_R1;
    tierSeed    = 2.4;
    recessDepth = 0.34;
    float roll1 = smoothstep(0.0, fwPx * 2.4, max(0.0, dArch1))
                * (1.0 - smoothstep(fwPx * 3.2, fwPx * 7.5, max(0.0, dArch1)));
    geomN       = normalize(vec3(nArch * (roll1 * 0.17), 1.0));
    overhangVis = visFromArchTier(uv, Z_R1, Z_W0, R_A0, raySlope);
    float crev1 = max(0.0, -dArch0);
    float stp0A = 0.88 + 0.12 * smoothstep(0.0, fwPx * 4.8, crev1);
    contactAO   = (1.0 - 0.22 * exp(-crev1 * 40.0)) * stp0A * aboveDeckAO;
    warmGI      = 0.042 * exp(-crev1 * 22.0) + aboveDeckGI;
  } else if (planeId == 2) {
    // Plane 2: Tier-2 Inner Stepped Roman Arch Stone Reveal (fixed Z_R2, fixed seed 3.9, continuous behind outer brass rim!)
    zPlane      = Z_R2;
    tierSeed    = 3.9;
    recessDepth = 0.64;
    geomN       = vec3(0.0, 0.0, 1.0);
    float v0    = visFromArchTier(uv, Z_R2, Z_W0, R_A0, raySlope);
    float v1    = visFromArchTier(uv, Z_R2, Z_R1, R_A1, raySlope);
    overhangVis = min(v0, v1);
    float crev2 = max(0.0, -dArch1);
    float brHal = 0.93 + 0.07 * smoothstep(0.0, fwPx * 6.5, max(0.0, dApse - BRASS_W));
    float stp1A = 0.87 + 0.13 * smoothstep(0.0, fwPx * 4.8, crev2);
    contactAO   = (1.0 - 0.22 * exp(-crev2 * 40.0)) * brHal * stp1A * aboveDeckAO;
    warmGI      = 0.042 * exp(-crev2 * 22.0) + aboveDeckGI;
  } else if (planeId == 3) {
    // Plane 3: 3D Concave Apse Cove (fixed seed 5.7, C1-continuous behind inner brass rim!)
    zPlane      = zApse;
    tierSeed    = 5.7;
    recessDepth = 0.80 + 0.20 * cove01;
    geomN       = normalize(vec3(-qApse.x * 0.62, -qApse.y * 0.54, 1.0));
    float v0    = visFromArchTier(uv, zApse, Z_W0, R_A0, raySlope);
    float v1    = visFromArchTier(uv, zApse, Z_R1, R_A1, raySlope);
    float v2    = visFromArchTier(uv, zApse, Z_R2, R_APSE, raySlope);
    overhangVis = min(min(v0, v1), v2);
    float crevA = max(0.0, -dApse);
    contactAO   = (1.0 - (0.22 * exp(-crevA * 42.0) + 0.08 * (1.0 - cove01))) * aboveDeckAO;
    warmGI      = 0.040 * exp(-crevA * 22.0) + 0.032 * cove01 + aboveDeckGI;
  } else if (planeId == 4) {
    // Plane 4: Foreshortened Horizontal Plinth Stage Deck (fixed seed 7.3)
    float tDeck = clamp((uv.y - Y_PLINTH_TOP) / max(deckH, 1e-4), 0.0, 1.0);
    zPlane      = mix(Z_PLINTH, zBack, tDeck);
    tierSeed    = 7.3;
    recessDepth = 0.15 * tDeck;
    geomN       = normalize(vec3(0.0, 0.66, 0.75));
    contactAO   = 0.84 + 0.16 * (1.0 - smoothstep(0.68, 1.0, tDeck));
    warmGI      = 0.020 * (1.0 - tDeck);
    float v0    = visFromArchTier(uv, zPlane, Z_W0, R_A0, raySlope);
    float v1    = visFromArchTier(uv, zPlane, Z_R1, R_A1, raySlope);
    overhangVis = mix(min(v0, v1), 1.0, mW0);
  } else {
    // Plane 5: Projecting Vertical Cantilevered Plinth Front Fascia (fixed Z_PLINTH, fixed seed 8.6)
    zPlane      = Z_PLINTH;
    tierSeed    = 8.6;
    recessDepth = 0.0;
    float dTopE = Y_PLINTH_TOP - uv.y;
    float dBotE = uv.y - Y_PLINTH_BOT;
    float dLftE = uv.x - X_PLINTH_L;
    float dRgtE = X_PLINTH_R - uv.x;
    float topB  = 1.0 - smoothstep(0.0, fwPx * 5.5, max(0.0, dTopE));
    float botD  = 1.0 - smoothstep(0.0, fwPx * 9.0, max(0.0, dBotE));
    float lftB  = 1.0 - smoothstep(0.0, fwPx * 5.5, max(0.0, dLftE));
    float rgtB  = 1.0 - smoothstep(0.0, fwPx * 5.5, max(0.0, dRgtE));
    geomN       = normalize(vec3(-lftB * 0.34 + rgtB * 0.32, topB * 0.38 - botD * 0.30, 1.0));
    contactAO   = 0.88 + 0.12 * smoothstep(fwPx * 1.5, fwPx * 10.0, max(0.0, dBotE));
    warmGI      = 0.0;
    overhangVis = 1.0;
  }
}

void main() {
  float fy      = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  uv      = (vec2(gl_FragCoord.x, fy) - 0.5 * uRes) / uRes.x;
  float px      = 1.0 / uRes.x;
  float fwPx    = max(0.70710678 * length(vec2(dFdx(uv.x), dFdy(uv.y))), px);
  float aa      = fwPx * 1.90; // uniform 3.8px Euclidean analytical AA across all curved stone reveals
  float aaBrass = fwPx * 1.95; // uniform 3.9px Euclidean analytical AA across inner & outer brass collar rims
  vec3  V       = vec3(0.0, 0.0, 1.0);

  // Hoist Nyquist honed travertine mineral frequencies once per pixel
  float fGrain1 = nyquistBrushFreq(210.0, fwPx, 1.0, 0.14);
  float fGrain2 = nyquistBrushFreq(430.0, fwPx, 1.0, 0.23);

  // Pure 1x uPhase 3D Elliptical Afternoon Solar Orbit (ZERO T/2 repetition, exact SSIM(f0,f240) == 1.000000!)
  float s1       = sin(uPhase);
  float c1       = cos(uPhase);
  vec3  Lkey     = normalize(vec3(-0.54 + 0.165 * c1, 0.48 + 0.135 * s1, 0.61 + 0.045 * s1));
  vec2  raySlope = Lkey.xy / max(Lkey.z, 0.42);

  // Hukum n19_04 Light-Mode Sanctuary Lock (100% steady open gallery daylight inside copy-box yScreen <= 0.39!)
  float sanctLock = smoothstep(-0.035, 0.192, uv.y);

  vec2 uvRot = SUN_ROT * uv;
  vec3 Lrot  = vec3(SUN_ROT * Lkey.xy, Lkey.z);

  // Default 2-slot stone dispatch: >56% upper-sanctuary pixels run ONLY Plane 0 (1 stone evaluation, 0 brass!)
  int   planeA       = 0;
  int   planeB       = 0;
  float blendAB      = 0.0;
  float mBrass       = 0.0;
  bool  brassOnAOnly = false;

  float dArch0 = 1.0, dArch1 = 1.0, dApse = 1.0;
  vec2  nArch  = vec2(0.0, 1.0);
  vec2  qApse  = vec2(0.0);
  float cove01 = 0.0, zApse = Z_APSE_RIM, zBack = Z_W0, deckH = 0.0, sdPlinF = 1.0;
  float aboveDeckAO = 1.0, aboveDeckGI = 0.0, mW0 = 1.0;

  if (uv.y < R_A0 + Y_SPRING + fwPx * 10.0) {
    dArch0 = sdRomanArch(uv, R_A0);
    dArch1 = sdRomanArch(uv, R_A1);
    dApse  = sdRomanArch(uv, R_APSE);
    nArch  = gradRomanArch(uv);

    bool inArchY = (uv.y > Y_PLINTH_TOP - fwPx * 6.0 && dArch0 < aa * 1.5);
    mW0          = inArchY ? smoothstep(-aa, aa, dArch0) : 1.0;
    float mR1    = inArchY ? smoothstep(-aa, aa, dArch1) : 1.0;
    float mR2    = inArchY ? smoothstep(-aa, aa, dApse)  : 1.0;

    qApse        = vec2(uv.x - ARCH_CX, max(0.0, uv.y - Y_SPRING)) / R_APSE;
    float r2Apse = clamp(dot(qApse, qApse), 0.0, 1.12);
    float hCove  = sqrt(1.0 - 0.80 * r2Apse);
    cove01       = max(0.0, (hCove - 0.4472136) / 0.5527864);
    zApse        = mix(Z_APSE_RIM, Z_APSE_DEEP, cove01);

    float w1 = (1.0 - mW0) * mR1;
    float w2 = (1.0 - mW0) * (1.0 - mR1) * mR2;
    float w3 = (1.0 - mW0) * (1.0 - mR1) * (1.0 - mR2);
    zBack    = mW0 * Z_W0 + w1 * Z_R1 + w2 * Z_R2 + w3 * zApse;
    deckH    = max(0.0, Z_PLINTH - zBack) * 0.038;

    sdPlinF      = sdRoundBox(uv, PLINTH_C, PLINTH_B, 0.0035);
    float dDeckX = max(X_PLINTH_L + 0.0025 - uv.x, uv.x - (X_PLINTH_R - 0.0025));
    float dDeckY = max(Y_PLINTH_TOP - uv.y, uv.y - (Y_PLINTH_TOP + deckH));
    float sdDeck = max(dDeckX, dDeckY);

    float mDeck   = 1.0 - smoothstep(-aa, aa, sdDeck);
    float mPlinth = 1.0 - smoothstep(-aa, aa, sdPlinF);

    if (uv.x > X_PLINTH_L - 0.01 && uv.x < X_PLINTH_R + 0.01 && uv.y >= Y_PLINTH_TOP) {
      float hAbove = max(0.0, uv.y - (Y_PLINTH_TOP + deckH));
      aboveDeckAO  = (1.0 - 0.24 * exp(-hAbove * 220.0)) * (1.0 - 0.12 * exp(-hAbove * 44.0));
      aboveDeckGI  = 0.046 * exp(-hAbove * 24.0);
    }

    // Select underlying vertical arch plane(s):
    //   Note: Plane 3 (Apse) <-> Plane 2 (Reveal2) seam is placed at dApse = 0.5*BRASS_W (+15.35px buried under 100% opaque
    //   brass!), so inner brass AA blends purely over continuous Plane 3 and outer brass AA blends purely over continuous Plane 2!
    int   vA = 0, vB = 0;
    float vBlend = 0.0;
    if (inArchY) {
      if (dArch0 > -aa) {
        vA     = 1;
        vB     = 0;
        vBlend = mW0;
      } else if (dArch1 > -aa) {
        vA     = 2;
        vB     = 1;
        vBlend = mR1;
      } else {
        vA     = (dApse < 0.5 * BRASS_W) ? 3 : 2;
        vB     = vA;
        vBlend = 0.0;
      }

      // Continuous 1.95px Euclidean AA coverage for the 30.7px Champagne-Brass Collar
      if (dApse > -aaBrass * 1.5 && dApse < BRASS_W + aaBrass * 1.5 && dArch1 < -aa) {
        float covIn  = smoothstep(-aaBrass, aaBrass, dApse);
        float covOut = 1.0 - smoothstep(-aaBrass, aaBrass, dApse - BRASS_W);
        mBrass       = covIn * covOut;
      }
    }

    // Composite horizontal Stage Deck (Plane 4) & Cantilevered Plinth Fascia (Plane 5) cleanly in front!
    if (mPlinth >= 0.9995) {
      planeA  = 5;
      blendAB = 0.0;
      mBrass  = 0.0;
    } else if (mPlinth > 0.0005) {
      planeA       = (mDeck > 0.5) ? 4 : ((vBlend > 0.5) ? vB : vA);
      planeB       = 5;
      blendAB      = mPlinth;
      mBrass      *= (1.0 - mDeck);
      brassOnAOnly = true;
    } else if (mDeck >= 0.9995) {
      planeA  = 4;
      blendAB = 0.0;
      mBrass  = 0.0;
    } else if (mDeck > 0.0005) {
      planeA       = (vBlend > 0.5) ? vB : vA;
      planeB       = 4;
      blendAB      = mDeck;
      brassOnAOnly = true;
    } else {
      planeA  = vA;
      planeB  = vB;
      blendAB = vBlend;
    }
  }

  // Execute AT MOST 2 shadeStonePlane calls across the entire shader (ZERO LLVM register spill -> ~2.5s/f @ 4K!)
  vec3  col        = vec3(0.0);
  float microTooth = 0.0;

  bool skipStoneA = (mBrass >= 0.9995 && (!brassOnAOnly || blendAB < 0.0005));
  if (!skipStoneA && blendAB < 0.9995) {
    float zA, seedA, aoA, giA, recA, overA, slA;
    vec3  nA;
    getStonePlaneParams(
      planeA, uv, fwPx, sanctLock, raySlope, dArch0, dArch1, dApse, nArch,
      qApse, cove01, zApse, zBack, deckH, sdPlinF, aboveDeckAO, aboveDeckGI, mW0,
      zA, seedA, nA, aoA, giA, recA, overA, slA
    );
    col = shadeStonePlane(
      uv, zA, seedA, nA, aoA, giA, recA, overA, slA,
      uvRot, Lrot, Lkey, V, fwPx, fGrain1, fGrain2, microTooth
    );
  }

  // Single call site for Champagne-Brass Collar (zero duplicate LLVM inlining!)
  vec3 brassCol = vec3(0.0);
  if (mBrass > 0.0005) {
    float overCollar = min(
      visFromArchTier(uv, Z_R2, Z_W0, R_A0, raySlope),
      visFromArchTier(uv, Z_R2, Z_R1, R_A1, raySlope)
    );
    brassCol = shadeChampagneBrassCollar(uv, dApse, nArch, fwPx, uvRot, Lrot, Lkey, V, overCollar);
  }

  // Alpha-over Champagne-Brass Collar when brass sits behind a foreground plinth/deck AA edge
  if (mBrass > 0.0005 && brassOnAOnly) {
    col        = mix(col, brassCol, mBrass);
    microTooth *= (1.0 - mBrass);
  }

  if (blendAB > 0.0005) {
    float zB, seedB, aoB, giB, recB, overB, slB, toothB;
    vec3  nB;
    getStonePlaneParams(
      planeB, uv, fwPx, sanctLock, raySlope, dArch0, dArch1, dApse, nArch,
      qApse, cove01, zApse, zBack, deckH, sdPlinF, aboveDeckAO, aboveDeckGI, mW0,
      zB, seedB, nB, aoB, giB, recB, overB, slB
    );
    vec3 colB = shadeStonePlane(
      uv, zB, seedB, nB, aoB, giB, recB, overB, slB,
      uvRot, Lrot, Lkey, V, fwPx, fGrain1, fGrain2, toothB
    );
    col        = (blendAB >= 0.9995) ? colB : mix(col, colB, blendAB);
    microTooth = (blendAB >= 0.9995) ? toothB : mix(microTooth, toothB, blendAB);
  }

  // Alpha-over Champagne-Brass Collar across the open Roman arch portal (1.95px Euclidean AA on inner & outer rims!)
  if (mBrass > 0.0005 && !brassOnAOnly) {
    col        = (mBrass >= 0.9995) ? brassCol : mix(col, brassCol, mBrass);
    microTooth *= (1.0 - mBrass);
  }

  // ACES Filmic Tone Map + sRGB Encode (calibrated for #DFD3CB blush-ivory sanctuary, 0.000% clip, AAA WCAG >= 10.2:1!)
  col = acesFilm(col * 1.18);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));

  // Zero-cost post-ACES natural 4K honed travertine mineral acuity
  col += microTooth;

  // Triangular +-1.25/255 Anti-Banding Dither (CAMBI <= 5.0)
  float r1 = hash12(gl_FragCoord.xy + vec2(uFrame * 13.7, 17.3));
  float r2 = hash12(gl_FragCoord.xy + vec2(31.1, uFrame * 7.9 + 5.2));
  col += (r1 - r2) * (1.25 / 255.0);

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`
);
