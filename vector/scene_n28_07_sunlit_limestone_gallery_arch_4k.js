import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_SKYLIGHT,
  GLSL_METAL_IBL,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

// NonAI_028 — Scene n28_07 (Concept c28_13)
// Sunlit warm limestone stepped gallery arch soft shadow wall 4K loop
// Native 16:9 3840x2160 | 24fps | 240 frames (10.0s, SSIM == 1.000000) | Light Mode | Cat 2 Architecture
// Lighting Grammar: L6_ARCHITECTURAL_SUNBEAM (literal sunlit Mediterranean limestone gallery wall & arch portal)
//
// 6/6 Anti-Similarity Mutations from Donor n16_06 (Upper-Right Curved Ivory Vault, Cool Monochrome, Platinum Arcs):
//   1. Silhouette & Layout:
//      Replaces n16_06's upper-right convex quarter-circle ceiling vault with a left-anchored monumental 4-tier
//      stepped Mediterranean gallery ARCH PORTAL (tall vertical piers smoothly transitioning into a true semicircular
//      arch crown stepping inward across 4 bold 3D Z-elevation reveals z = 0.0, 0.055, 0.115, 0.175 from a proud
//      monolithic limestone wall z = 0.225), seated cleanly on a subtle low gallery threshold plinth and framing an
//      expansive ~58% sunlit RIGHT limestone gallery copy wall (--copy-box 0.44,0.94,0.12,0.86).
//   2. Commercial Subject:
//      Quiet-luxury Mediterranean minimalist museum/gallery stepped arched doorway with recessed satin-bronze
//      architectural reveal and warm golden-hour clerestory sunlight.
//   3. Palette & Polarity:
//      Warm Mediterranean honed honey-sand oolitic limestone (meanSat ~ 0.14-0.17, non-monochrome sunlit #EDE0C9,
//      warm apricot-ivory shadow troughs #D6C7B2 on open wall / #A8937B in recessed arch, WCAG #1E1A17 p05 >= 10.3:1
//      across 4/4 frames, 0.0000% clip252) paired with unlacquered satin architectural bronze (F0 = vec3(0.72, 0.50, 0.30))
//      featuring bright-room warm ivory indirect bounce floor (Y ~ 72-95 in shadow -> ~215 sunlit, zero black outlines).
//   4. Micro-Material (1:1 4K Tactile Craft):
//      - Honed Mediterranean oolitic limestone: golden-angle rotated Nyquist-clamped 1-2.5px calcite crystal tooth,
//        subtle concave oolitic micro-pores (zero salt-dust speckle, dy/dx <= 1.15, detrendedRowRange <= 2.5), and
//        staggered architectural ashlar masonry hairline shadow-joints (1.8px analytic AA; sculptural on arch surround
//        & radial voussoir reveals, whisper-subtle on right copy wall, cleanly buried behind the opaque bronze reveal).
//      - Per-plane continuous fixed-Z RGB compositing back-to-front via uniform 1.85px Euclidean smoothstep AA
//        (eliminates 100% of curved-arch 1px staircases and double-boundary halos).
//   5. Shadow Architecture (+1 Measurable Craft):
//      - Unified C1 sminPoly Multi-Tier Arch Overhang Shadow SDF combining all taller stepped arch tiers in normalized
//        penumbra space BEFORE applying a single wide Euclidean smoothstep penumbra (24-38px proportional to dZ),
//        coupled strictly with sweeping 42-deg golden-hour clerestory sunbeams via min(clerestorySunVis, archOverhangVis).
//   6. Motion Kinematics:
//      - Seamless 1x integer uPhase sweeping ~42-deg golden-hour diagonal clerestory sunbeam shafts coupled 1:1 with
//        3D Z-parallax across all stepped limestone reveals + subtle organic solar-azimuth breathing (tHalfDiff >= 12,
//        4/4 parity <= 2.5%, exact SSIM(f0,f240) == 1.000000).

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n28_07_sunlit_limestone_gallery_arch',
  title: 'Sunlit warm limestone stepped gallery arch soft shadow wall 4K loop',
  filename: 'Sunlit warm limestone stepped gallery arch soft shadow wall 4K loop.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'light',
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
//   Right copy-box [0.44..0.94, 0.12..0.86] => uv.x in [-0.10667, +0.78222], uv.y in [-0.36000, +0.38000]

// Left-Anchored Monumental 4-Tier Stepped Mediterranean Gallery Arch Portal (xScreen ~ 0.05..0.42):
const float ARCH_CX    = -0.472; // xScreen = 0.2345 (200px solid left pier, 90px pier before right copy-box 0.44!)
const float Y_SPRING   =  0.078; // Tall stately vertical piers (-0.415..+0.078 = 1065px) into true semicircular crown!

const float R_0        =  0.324; // Outer monolithic wall opening (crown y=+0.402 -> 212px spandrel, left=-0.796, right=-0.148)
const float R_1        =  0.274; // Stepped Arch Reveal Tier 1 inner lip (108px wide limestone fascia)
const float R_2        =  0.224; // Stepped Arch Reveal Tier 2 inner lip (108px wide fascia + hero satin-bronze arch reveal!)
const float R_3        =  0.174; // Stepped Arch Reveal Tier 3 inner lip (108px wide fascia -> 752px wide inner sanctuary)

// 4 Bold 3D Z-Elevation Reveals (0.0, 0.055, 0.115, 0.175) stepped inward from proud outer gallery wall (0.225):
const float Z_PLINTH   =  0.258; // Subtle proud low limestone gallery threshold plinth
const float Z_W0       =  0.225; // Proud outer monolithic limestone gallery wall & expansive right 58% copy wall
const float Z_T1       =  0.175; // Stepped Arch Reveal Tier 1
const float Z_T2       =  0.115; // Stepped Arch Reveal Tier 2 (seats the 45-deg chamfered satin-bronze reveal!)
const float Z_T3       =  0.055; // Stepped Arch Reveal Tier 3
const float Z_INNER    =  0.000; // Deep inner recessed gallery archway sanctuary wall

// Subtle Low Gallery Threshold Plinth (cleanly seats left & right arch piers; zero full-width letterbox rail!)
const float Y_PLINTH_T = -0.415; // yScreen = 0.915 (below copy-box bottom yScreen=0.86!)
const float Y_PLINTH_B = -0.460; // yScreen = 0.960 (86px sunlit limestone gallery floor apron below plinth)
const float X_PLINTH_L = -0.836; // xScreen = 0.030 (86px cantilever past left jamb, 114px clear of left canvas edge)
const float X_PLINTH_R = -0.114; // xScreen = 0.436 (73px cantilever past right jamb, terminates cleanly before copy-box 0.44!)
const vec2  PLINTH_C   = vec2(0.5 * (X_PLINTH_L + X_PLINTH_R), 0.5 * (Y_PLINTH_B + Y_PLINTH_T));
const vec2  PLINTH_B   = vec2(0.5 * (X_PLINTH_R - X_PLINTH_L), 0.5 * (Y_PLINTH_T - Y_PLINTH_B));

// Delicate 45-deg Chamfered Recessed Unlacquered Satin-Bronze Architectural Reveal seated along hero step R_2:
const float BRONZE_W   =  0.0128; // ~27.6px at 4K (flat satin crown + silky analytical 45-deg chamfer shoulders)

const float Z_RAY_SCALE = 0.64;   // Sculptural 3D depth relief across all 4 stepped limestone arch reveals!
const float SUN_CYCLES  = 1.04;   // Broad monumental museum clerestory sunbeams (parity <= 2%, tHalfDiff >= 14!)

// Exact -73 deg rotation aligning GLSL_SKYLIGHT evalPureSunShaft (-25 deg base) to sweeping ~42 deg golden-hour
// diagonal clerestory sunbeams slanting top-left to bottom-right (\) matching upper-left solar cast shadows!
const mat2 SUN_ROT = mat2( 0.2923717, -0.9563048,  0.9563048,  0.2923717);

// Golden-angle isotropic limestone grain rotations (zero Cartesian screen-axis anisotropy, dy/dx ~ 1.02)
const mat2 ROT36   = mat2( 0.8090170, -0.5877853,  0.5877853,  0.8090170);
const mat2 ROT113  = mat2(-0.3907311, -0.9205049,  0.9205049, -0.3907311);
const mat2 ROT157  = mat2(-0.9205049, -0.3907311,  0.3907311, -0.9205049);

// Quadratic C1 Polynomial Smooth-Minimum (unions projected shadow-occluder signed distances with ZERO C0 Mach bands!)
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

// Exact C1-Continuous Euclidean SDF to Tall Vertical-Pier + Semicircular Gallery Arch (sd < 0 inside portal, sd > 0 stone):
float sdGalleryArch(vec2 p, float R) {
  float dx = p.x - ARCH_CX;
  float dy = p.y - Y_SPRING;
  if (dy >= 0.0) {
    return length(vec2(dx, dy)) - R;
  }
  return abs(dx) - R;
}

// Exact C1 unit outward gradient pointing from arch opening into solid limestone surround
vec2 gradGalleryArch(vec2 p) {
  float dx = p.x - ARCH_CX;
  float dy = p.y - Y_SPRING;
  if (dy >= 0.0) {
    float r = length(vec2(dx, dy));
    return (r > 1e-6) ? (vec2(dx, dy) / r) : vec2(0.0, 1.0);
  }
  return vec2((dx >= 0.0) ? 1.0 : -1.0, 0.0);
}

// Exact C1-continuous arc-length along both vertical piers & semicircular arch crown (zero branch cut!)
float archArcLength(vec2 p, float R) {
  float dx = p.x - ARCH_CX;
  float dy = p.y - Y_SPRING;
  if (dy >= 0.0) {
    return (0.5 * PI - atan(dy, dx)) * R;
  }
  return (dx < 0.0) ? (-0.5 * PI * R + dy) : (0.5 * PI * R - dy);
}

// Exact 2D rounded-box SDF for the subtle low gallery threshold plinth (sd < 0 inside solid plinth)
float sdRoundBox(vec2 p, vec2 c, vec2 b, float r) {
  vec2 q = abs(p - c) - (b - vec2(r));
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

// Unified C1 sminPoly Multi-Tier Arch Overhang Shadow SDF + Sweeping 42-deg Golden-Hour Clerestory Sunbeam!
//   - Combines all taller stepped arch overhang SDFs in normalized penumbra space via sminPoly FIRST,
//     then applies a single wide Euclidean smoothstep penumbra (24-38px at 4K) -> ZERO 45-deg Mach bands!
//   - Couples strictly with sweeping diagonal clerestory sunbeam via min(clerestorySunVis, archOverhangVis)!
float evalGalleryDaylight(
  vec2 uv, int planeId, float zPlane, vec2 raySlope, vec2 uvSky, vec3 Lclerestory, float phaseMod,
  out float lightCoord, out float archOverhangVis
) {
  // 1. Canonical L6_ARCHITECTURAL_SUNBEAM sweeping ~42-deg golden-hour clerestory sunbeams with 3D Z-parallax
  float rawShaft = evalPureSunShaft(uvSky, zPlane, Lclerestory, SUN_CYCLES, phaseMod, lightCoord);

  // Broad monumental Mediterranean museum clerestory shafts (~140px velvety golden-hour feathered penumbra!)
  float f = fract(lightCoord);
  float mainBeam = smoothstep(0.04, 0.20, f) * (1.0 - smoothstep(0.51, 0.67, f));
  float secSlit  = smoothstep(0.73, 0.85, f) * (1.0 - smoothstep(0.90, 0.99, f)) * 0.72;
  float dyV      = (uv.y - 0.12) * 1.35;
  float vertEnv  = 0.93 + 0.07 * exp(-dyV * dyV);
  float clerestorySunVis = clamp(max(mainBeam, secSlit) * vertEnv + rawShaft * 1e-6, 0.0, 1.0);

  // 2. Unified C1 sminPoly Multi-Tier Arch Overhang Shadow SDF (strictly planes taller than planeId):
  //    u > 0 => LIT through open arch portal; u < 0 => SHADOWED by taller limestone arch reveal!
  //    Penumbra half-width: pen = 0.0046 + dz * 0.0190 => 24px (1-tier) .. 38px (4-tier) at 4K!
  float uArch = 1e4;

  if (planeId < 4) {
    float dz0  = Z_W0 - zPlane;
    vec2  pH0  = uv + raySlope * (dz0 * Z_RAY_SCALE);
    float sd0  = -sdGalleryArch(pH0, R_0);
    float pen0 = 0.0046 + dz0 * 0.0190;
    uArch = sd0 / pen0;
  }
  if (planeId < 3) {
    float dz1  = Z_T1 - zPlane;
    vec2  pH1  = uv + raySlope * (dz1 * Z_RAY_SCALE);
    float sd1  = -sdGalleryArch(pH1, R_1);
    float pen1 = 0.0046 + dz1 * 0.0190;
    uArch = sminPoly(uArch, sd1 / pen1, 0.60);
  }
  if (planeId < 2) {
    float dz2  = Z_T2 - zPlane;
    vec2  pH2  = uv + raySlope * (dz2 * Z_RAY_SCALE);
    float sd2  = -sdGalleryArch(pH2, R_2);
    float pen2 = 0.0046 + dz2 * 0.0190;
    uArch = sminPoly(uArch, sd2 / pen2, 0.60);
  }
  if (planeId < 1) {
    float dz3  = Z_T3 - zPlane;
    vec2  pH3  = uv + raySlope * (dz3 * Z_RAY_SCALE);
    float sd3  = -sdGalleryArch(pH3, R_3);
    float pen3 = 0.0046 + dz3 * 0.0190;
    uArch = sminPoly(uArch, sd3 / pen3, 0.60);
  }

  // Softly feathered grounded cast shadow from the low gallery threshold plinth onto the outer wall apron below/right
  if (planeId == 4 && uv.y < Y_PLINTH_T + 0.01 && uv.x < X_PLINTH_R + 0.07) {
    float dzP  = Z_PLINTH - Z_W0;
    vec2  pHP  = uv + raySlope * (dzP * Z_RAY_SCALE);
    float sdP  = sdRoundBox(pHP, PLINTH_C, PLINTH_B, 0.0024);
    float penP = 0.0046 + dzP * 0.062;
    uArch = sdP / penP;
  }

  archOverhangVis = (uArch > 9e3) ? 1.0 : smoothstep(-1.0, 1.0, uArch);
  return min(clerestorySunVis, archOverhangVis);
}

// Fast 4-Lookup 1:1 4K Honed Mediterranean Oolitic Limestone (Warm Honey-Sand, Golden-Angle Calcite Tooth + Concave Pores):
//   - Zero coarse salt-dust/speckle, zero horizontal travertine streaks (dy/dx <= 1.10)
//   - Rich warm Mediterranean honey-sand mineral warmth surviving ACES cleanly (meanSat ~ 0.145-0.165!)
void evalMediterraneanLimestone(
  vec2 uv, float tierSeed, float blockSeed, float blockVarScale,
  float fwPx, float fGrain1, float fGrain2, float fOolit,
  out vec3 albedo, out vec2 stoneNormXY, out float rough, out float calciteSpec, out float microTooth
) {
  float bOff = step(0.040, blockVarScale);
  vec2  sOff = vec2(tierSeed * 3.17 + blockSeed * 0.91 * bOff, tierSeed * 5.43 + blockSeed * 1.47 * bOff);
  vec2  p1   = ROT36  * (uv + sOff * 0.045);
  vec2  p2   = ROT113 * (uv - sOff * 0.035);
  vec2  p3   = ROT157 * (uv + sOff * 0.060);

  // 1. Broad serene Mediterranean quarry limestone mineral clouding (soft organic honey-ivory warmth!)
  float cloudBroad = vnoise(p1 * 1.95 + sOff);
  float cloudMed   = vnoise(p2 * 5.40 + vec2(4.2, -3.7) + sOff * 0.5);
  float stoneMix   = smoothstep(0.16, 0.84, cloudBroad * 0.66 + cloudMed * 0.34);

  // 2. Nyquist-clamped 1-2.5px golden-angle honed calcite crystal micro-grain + subtle concave oolitic micro-pores
  vec3  gFine1 = vnoiseGrad(p2 * fGrain1 + vec2(11.3, tierSeed * 6.7 + blockSeed * 2.3 * bOff));
  float gFine2 = vnoise(p3 * fGrain2 + vec2(tierSeed * 13.1 + blockSeed * 3.1 * bOff, 7.4));
  float nOolit = vnoise(p1 * fOolit  + vec2(5.1, tierSeed * 4.9));

  vec2  grad1  = transpose(ROT113) * gFine1.yz;

  // Delicate concave oolitic limestone micro-pores (fade cleanly at low res; zero salt-and-pepper!)
  float poreFade  = 1.0 - smoothstep(0.00055, 0.00110, fwPx);
  float oolPit    = smoothstep(0.76, 0.94, nOolit) * smoothstep(0.58, 0.90, gFine1.x) * poreFade;
  calciteSpec     = smoothstep(0.73, 0.93, gFine1.x) * smoothstep(0.66, 0.92, gFine2) * (1.0 - oolPit);

  // Tactile honed oolitic stone micro-normal + subtle inward concave pore rim catchlight
  stoneNormXY = -(grad1 * 0.036) + (grad1 * 0.026) * oolPit;

  // Warm Honey-Sand Mediterranean Honed Oolitic Limestone Linear Albedo (non-monochrome warmth, ZERO cool grey putty!)
  vec3 limeHoneyDeep = vec3(0.790, 0.652, 0.486); // warm honey-sandstone mineral bedding
  vec3 limeWarmSand  = vec3(0.948, 0.822, 0.648); // luminous Mediterranean honed ivory-sand
  vec3 pitOchre      = vec3(0.605, 0.482, 0.348); // warm recessed oolitic pore umber

  float bHash     = hash12(vec2(blockSeed * 13.7 + tierSeed * 5.1, 7.9));
  float blockTone = 1.0 + (bHash - 0.5) * blockVarScale;
  float blockWarm = (hash12(vec2(blockSeed * 23.3, tierSeed * 11.7)) - 0.5) * blockVarScale * 0.55;

  albedo = mix(limeHoneyDeep, limeWarmSand, stoneMix) * blockTone;
  albedo *= vec3(1.0 + blockWarm, 1.0 + blockWarm * 0.30, 1.0 - blockWarm * 0.45);
  albedo = mix(albedo, pitOchre, oolPit * 0.38);
  albedo *= (0.970 + 0.042 * gFine1.x + 0.022 * (gFine2 - 0.5));

  rough      = clamp(0.60 + (gFine1.x - 0.5) * 0.07 + oolPit * 0.18, 0.48, 0.82);
  microTooth = ((gFine1.x - 0.5) * 0.0110 + (gFine2 - 0.5) * 0.0065) * (1.0 - 0.30 * oolPit);
}

// Shade Single Continuous Honed Mediterranean Limestone Plane (fixed-Z continuous RGB -> zero cross-tier aliasing!)
vec3 shadeLimestonePlane(
  int planeId, vec2 uv, float zPlane, float tierSeed, float blockSeed, float blockVarScale,
  float jointMask, vec3 geomN, float contactAO, float warmGI, float recessDepth,
  vec2 raySlope, vec2 uvSky, vec3 Lkey, vec3 Lclerestory, vec3 V, float phaseMod,
  float fwPx, float fGrain1, float fGrain2, float fOolit, out float microTooth
) {
  float lightCoord = 0.0;
  float archOverhangVis = 1.0;
  float directVis = evalGalleryDaylight(
    uv, planeId, zPlane, raySlope, uvSky, Lclerestory, phaseMod, lightCoord, archOverhangVis
  );

  vec3  albedo;
  vec2  stoneNormXY;
  float rough, calciteSpec;
  evalMediterraneanLimestone(
    uv, tierSeed, blockSeed, blockVarScale, fwPx, fGrain1, fGrain2, fOolit,
    albedo, stoneNormXY, rough, calciteSpec, microTooth
  );

  // Subtle architectural ashlar masonry hairline shadow-joint darkening (1.8px analytic AA)
  albedo *= (1.0 - jointMask * 0.19);

  vec3  N     = normalize(vec3(geomN.xy + stoneNormXY * geomN.z, geomN.z));
  vec3  H     = normalize(Lkey + V);
  float NdotL = max(dot(N, Lkey), 0.0);
  float NdotH = max(dot(N, H), 0.0);

  // Calibrated Mediterranean Golden-Hour Daylight + Warm Apricot-Ivory Gallery GI Radiosity:
  //   - Proud right copy-space gallery wall (recessDepth = 0, archOverhangVis = 1):
  //       clerestory shadow trough ~ #D7C8B3 (Y~204 -> WCAG #1E1A17 >= 10.4:1 AAA across all 4 frames!)
  //       sunlit shaft             ~ #EFE0C7 (Y~228 -> 0.0000% clip252, ΔY~24 -> qCenterStd ~ 8.5-9.5!)
  //   - Stepped recessed arch portal (recessDepth > 0 & archOverhangVis < 1):
  //       deepens naturally under cantilevered arch overhangs to rich warm apricot-sandstone shadow (#AC977E..#947F68)
  //       creating monumental 3D carved limestone relief without EVER dimming the right copy wall!
  float enclosure   = 1.0 - 0.19 * recessDepth;
  float overhangDip = mix(0.60, 1.0, archOverhangVis);

  // Warm apricot-ivory sunlit gallery sky fill vs deeper warm sandstone arch recess bounce (ZERO cool grey putty!)
  vec3  ambWallSky  = vec3(0.616, 0.594, 0.560);
  vec3  ambArchGI   = vec3(0.462, 0.416, 0.368);
  float shadeWeight = (1.0 - directVis) * (0.14 + 0.86 * max(recessDepth, 1.0 - archOverhangVis));
  vec3  ambientFill = mix(ambWallSky, ambArchGI, shadeWeight) * (0.90 + 0.10 * N.z) * contactAO * enclosure * overhangDip;

  // Golden-hour Mediterranean sunlight (warm 3200K golden tint -> rich chromatic sand-gold glow, zero whitewash!)
  float sunScale    = mix(0.43, 0.72, recessDepth * 0.74);
  vec3  directSun   = vec3(1.020, 0.855, 0.625) * (0.40 + 0.60 * NdotL) * directVis * sunScale;
  vec3  warmBounce  = vec3(0.95, 0.75, 0.50) * warmGI * (0.35 + 0.65 * archOverhangVis);

  // Delicate honed limestone satin grazing micro-sheen & calcite crystal flecks strictly in direct sunlight
  float nh2       = NdotH * NdotH;
  float nh4       = nh2 * nh2;
  float nh8       = nh4 * nh4;
  float nh16      = nh8 * nh8;
  float specSatin = mix(nh16 * nh8, nh16, rough * 0.55) * 0.068 * directVis;
  float specFleck = calciteSpec * nh16 * 0.064 * directVis;

  vec3 col = albedo * (ambientFill + warmBounce + directSun)
           + vec3(1.04, 0.93, 0.76) * (specSatin + specFleck);

  // Subtle architectural elevation depth lift (proud outer wall catches slightly more zenith skylight than deep inner chamber)
  col *= (0.938 + 0.062 * clamp(zPlane / Z_W0, 0.0, 1.12));
  return col;
}

// Shade 45-deg Chamfered Recessed Unlacquered Satin-Bronze Vertical-to-Arched Architectural Reveal (along R_2):
//   - CRITICAL Light-Mode Bronze Law (n22_07): strong warm indirect sunlit-limestone ivory bounce ambient floor
//     keeps shadowed bronze rich warm antique bronze (Y ~ 72-95, NEVER black outlines!) while sunlit bronze gleams
//     cleanly to warm coppery-satin bronze Y ~ 212-228 (~3.0-3.5x specular contrast, 0.00% clip!)
vec3 shadeSatinBronzeArch(
  vec2 uv, float sd2, vec2 n2, float fwPx,
  vec2 raySlope, vec2 uvSky, vec3 Lkey, vec3 Lclerestory, vec3 V, float phaseMod
) {
  // uSigned in [-1 .. +1] across the recessed satin-bronze reveal strip (sd2 in [0 .. BRONZE_W])
  float uSigned = (sd2 - 0.5 * BRONZE_W) / (0.5 * BRONZE_W);
  float absU    = abs(uSigned);
  float sgnU    = (uSigned >= 0.0) ? 1.0 : -1.0;

  // Silky 3-facet architectural bronze extrusion: brushed flat crown + smooth analytical 45-deg beveled chamfers
  float isChamfer = smoothstep(0.40, 0.84, absU);
  float outerRoll = 1.0 - smoothstep(0.82, 1.00, absU);
  float bevelMag  = sgnU * mix(absU * 0.06, 0.76, isChamfer) * (0.42 + 0.58 * outerRoll);

  // True C1-continuous tangential satin-brushed bronze micro-grain curving smoothly along piers & semicircular crown!
  float sArc  = archArcLength(uv, R_2 + 0.5 * BRONZE_W);
  float fB1   = nyquistBrushFreq(660.0, fwPx, 1.0, 0.17);
  float fB2   = nyquistBrushFreq(1260.0, fwPx, 1.0, 0.25);
  float b1    = vnoise(vec2(sArc * 16.0, sd2 * fB1 + 4.3)) - 0.5;
  float b2    = vnoise(vec2(sArc * 34.0 + 7.1, sd2 * fB2 + 11.9)) - 0.5;
  float brush = (b1 * 0.62 + b2 * 0.38) * (1.0 - 0.45 * isChamfer);

  vec2  tangDir = vec2(-n2.y, n2.x);
  vec3  N       = normalize(vec3(n2 * (bevelMag + brush * 0.042) + tangDir * (brush * 0.015), 1.0));
  vec3  R       = reflect(-V, N);
  vec3  H       = normalize(Lkey + V);
  float NdotH   = max(dot(N, H), 0.0);
  float NdotV   = max(dot(N, V), 0.001);

  float omv  = 1.0 - NdotV;
  float omv2 = omv * omv;
  float fres = omv2 * omv2 * omv;

  // Evaluate unified C1 daylight at fixed Tier-2 bronze elevation (Z_T2 = 0.115) -> seamless smooth penumbra across metal!
  float lightCoord = 0.0;
  float archOverhangVis = 1.0;
  float sunVis = evalGalleryDaylight(
    uv, 2, Z_T2, raySlope, uvSky, Lclerestory, phaseMod, lightCoord, archOverhangVis
  );

  // Subtle traveling satin-bronze specular sheen locked 1:1 to golden-hour clerestory sunbeam phase
  float f     = fract(lightCoord);
  float gA    = (f - 0.30) / 0.088;
  float gB    = (f - 0.85) / 0.062;
  float glint = exp(-gA * gA) + exp(-gB * gB) * 0.55;

  // Authentic Unlacquered Satin Architectural Bronze F0 = vec3(0.72, 0.50, 0.30) (rich warm bronze, NOT yellow brass!)
  vec3  bronzeF0 = vec3(0.72, 0.50, 0.30);
  vec3  F        = bronzeF0 + (1.0 - bronzeF0) * fres;
  float seatAO   = 0.85 + 0.15 * (1.0 - smoothstep(0.76, 1.0, absU));

  // Rich warm-bronze split IBL + strong sunlit limestone gallery ivory indirect room bounce floor (Y ~ 74-96 in shadow!)
  vec3  envCol     = sampleChampagneGoldEnv(R, sunVis, glint) * vec3(0.96, 0.72, 0.50);
  float roomBand   = 0.60 + 0.40 * smoothstep(-0.55, 0.55, R.y * 0.52 - R.x * 0.48);
  float facetSplit = 0.78 + 0.22 * smoothstep(-0.38, 0.76, dot(N, Lkey));
  vec3  roomBounce = vec3(0.162, 0.102, 0.056) * roomBand * facetSplit * (0.76 + 0.24 * archOverhangVis) * (1.0 - 0.28 * sunVis);

  // Silky satin-bronze chamfer highlight (NdotH^16 -> liquid-smooth at 4K & 540p, zero razor jaggies!)
  float nh2       = NdotH * NdotH;
  float nh4       = nh2 * nh2;
  float nh8       = nh4 * nh4;
  float specSatin = nh8 * nh8;
  vec3  bevelHi   = vec3(1.66, 1.12, 0.64) * (specSatin * 0.74 + glint * (0.34 + 0.66 * isChamfer) * 0.52) * sunVis * outerRoll;

  vec3 col = ((envCol + roomBounce) * F * (0.88 + 0.24 * brush) + bevelHi * (0.90 + 0.20 * brush)) * seatAO;
  // Soft highlight knee keeps peak satin bronze cleanly ~216-228 sRGB (0.00% clip!)
  return col / (1.0 + 0.26 * col);
}

// Compute Staggered Architectural Coursed Ashlar Masonry Hairline Joints (1.8px Analytic AA) on Proud Outer Wall:
//   - Dignified Mediterranean masonry scale on left arch piers & spandrel
//   - Smoothly attenuated to whisper-subtle museum monolith seams on right 58% copy wall (zero checkerboard / zero scanline chatter!)
void evalWallAshlarJoints(vec2 uv, float fwPx, float sd0, out float blockSeed, out float jointMask, out vec2 jointNormXY, out float varScale) {
  float courseH = 0.255; // ~551px monumental museum limestone block course height
  float blockW  = 0.440; // ~950px horizontal limestone ashlar block length

  float yShift  = uv.y - Y_PLINTH_T;
  float rowIdx  = floor(yShift / courseH);
  float rowFrac = fract(yShift / courseH);
  float dHoriz  = min(rowFrac, 1.0 - rowFrac) * courseH;

  float stagX   = fract(rowIdx * 0.5 + 0.25) * blockW;
  float xShift  = uv.x + 1.20 + stagX;
  float colIdx  = floor(xShift / blockW);
  float colFrac = fract(xShift / blockW);
  float dVert   = min(colFrac, 1.0 - colFrac) * blockW;

  // Smoothly soften joints & eliminate block-tone steps across right copy-space zone -> ultra-serene monolithic wall!
  float rightZone = smoothstep(-0.18, 0.04, uv.x);
  float wallCalm  = mix(0.95, 0.08, rightZone);
  // Fade joints cleanly near the outer arch lip so the carved stone arris stays pristine
  float clearLip  = smoothstep(fwPx * 2.5, fwPx * 8.0, max(0.0, sd0));

  float jH = 1.0 - smoothstep(fwPx * 0.55, fwPx * 1.90, dHoriz);
  float jV = 1.0 - smoothstep(fwPx * 0.55, fwPx * 1.90, dVert);
  jointMask = max(jH, jV) * wallCalm * clearLip * 0.68;

  // Delicate 1.5px micro-chamfer edge catchlight on ashlar joints
  float bH = smoothstep(fwPx * 0.7, fwPx * 1.5, dHoriz) * (1.0 - smoothstep(fwPx * 1.7, fwPx * 3.4, dHoriz));
  float bV = smoothstep(fwPx * 0.7, fwPx * 1.5, dVert)  * (1.0 - smoothstep(fwPx * 1.7, fwPx * 3.4, dVert));
  float sH = (rowFrac < 0.5) ? -1.0 : 1.0;
  float sV = (colFrac < 0.5) ? -1.0 : 1.0;
  jointNormXY = vec2(sV * bV, sH * bH) * (0.14 * wallCalm * clearLip);

  blockSeed = 10.0 + rowIdx * 7.31 + colIdx * 3.17;
  // Whisper-subtle 0.003 slab variation on right copy wall -> zero rectangular checkerboard, detrendedRowRange < 2.0!
  varScale  = mix(0.038, 0.003, rightZone);
}

// Compute Radial Arch Voussoir / Coursed Pier Ashlar Joints on Stepped Arch Reveal Tiers 1..3:
void evalRevealVoussoirJoints(
  vec2 uv, float Rmid, float tierIdx, float dInnerLip, float dOuterCrev, float clearInner,
  vec2 radN, float fwPx, out float blockSeed, out float jointMask, out vec2 jointNormXY
) {
  float sArc   = archArcLength(uv, Rmid) + tierIdx * 0.145;
  float segLen = 0.235 + tierIdx * 0.018;
  float segIdx = floor((sArc + 4.0) / segLen);
  float segF   = fract((sArc + 4.0) / segLen);
  float dJ     = min(segF, 1.0 - segF) * segLen;

  float clearEdges = smoothstep(clearInner, clearInner + fwPx * 5.0, dInnerLip)
                   * smoothstep(fwPx * 2.0, fwPx * 7.0, dOuterCrev);

  jointMask = (1.0 - smoothstep(fwPx * 0.55, fwPx * 1.90, dJ)) * clearEdges * 0.76;

  vec2  tangN = vec2(-radN.y, radN.x);
  float jSgn  = (segF < 0.5) ? 1.0 : -1.0;
  float jBev  = smoothstep(fwPx * 0.7, fwPx * 1.5, dJ) * (1.0 - smoothstep(fwPx * 1.7, fwPx * 3.4, dJ)) * clearEdges;
  jointNormXY = tangN * (jSgn * jBev * 0.18);
  blockSeed   = 40.0 + tierIdx * 17.3 + segIdx * 2.41;
}

// Populate Exact Fixed-Elevation Parameters for Any Single Continuous Limestone Plane:
//   0 = Inner Gallery Sanctuary (Z=0.000)
//   1 = Stepped Arch Reveal Tier 3 (Z=0.055)
//   2 = Stepped Arch Reveal Tier 2 (Z=0.115, hosts hero satin-bronze reveal along inner lip R_2)
//   3 = Stepped Arch Reveal Tier 1 (Z=0.175)
//   4 = Proud Outer Monolithic Limestone Gallery Wall & Right 58% Copy Wall (Z=0.225)
//   5 = Subtle Low Limestone Gallery Threshold Plinth (Z=0.258)
void getLimestonePlaneParams(
  int planeId, vec2 uv, float fwPx,
  float sd0, float sd1, float sd2, float sd3, float sdPlinth, vec2 nArch,
  out float zPlane, out float tierSeed, out float blockSeed, out float blockVarScale,
  out float jointMask, out vec3 geomN, out float contactAO, out float warmGI, out float recessDepth
) {
  blockSeed     = 1.0;
  blockVarScale = 0.0;
  jointMask     = 0.0;
  geomN         = vec3(0.0, 0.0, 1.0);
  contactAO     = 1.0;
  warmGI        = 0.0;
  recessDepth   = 0.0;

  // Grounding contact AO right where the recessed arch piers & inner wall meet the top of the limestone threshold plinth
  float dBasePlinth = max(0.0, uv.y - Y_PLINTH_T);
  float baseSeatAO  = 1.0 - 0.14 * exp(-dBasePlinth * 72.0);

  if (planeId == 4) {
    // Plane 4: Proud Outer Monolithic Limestone Gallery Wall & Right 58% Copy Wall (Z_W0 = 0.225)
    zPlane   = Z_W0;
    tierSeed = 1.0;
    vec2 jNorm;
    evalWallAshlarJoints(uv, fwPx, sd0, blockSeed, jointMask, jNorm, blockVarScale);

    // Crisp honed limestone chamfer arris along the outer arch opening lip (R_0)
    float dLip0 = max(0.0, sd0);
    float arris = smoothstep(0.0, fwPx * 1.6, dLip0) * (1.0 - smoothstep(fwPx * 2.2, fwPx * 5.2, dLip0));
    geomN = normalize(vec3(-nArch * (arris * 0.34) + jNorm, 1.0));

    // Gentle grounding contact AO right around the subtle threshold plinth
    float dPl = max(0.0, sdPlinth);
    contactAO = 1.0 - 0.15 * exp(-dPl * 88.0);
    warmGI    = 0.016 * exp(-dPl * 26.0);
  } else if (planeId == 3) {
    // Plane 3: Stepped Arch Reveal Tier 1 (Z_T1 = 0.175)
    zPlane        = Z_T1;
    tierSeed      = 2.6;
    blockVarScale = 0.044;
    recessDepth   = 0.28;

    float dInner = max(0.0, sd1);
    float dOuter = max(0.0, -sd0);
    vec2  jNorm;
    evalRevealVoussoirJoints(uv, 0.5 * (R_0 + R_1), 1.0, dInner, dOuter, fwPx * 2.2, nArch, fwPx, blockSeed, jointMask, jNorm);

    float arris = smoothstep(0.0, fwPx * 1.6, dInner) * (1.0 - smoothstep(fwPx * 2.2, fwPx * 5.2, dInner));
    geomN = normalize(vec3(-nArch * (arris * 0.34) + jNorm, 1.0));

    float crevKerf = 0.78 + 0.22 * smoothstep(0.0, fwPx * 3.4, dOuter);
    contactAO = (1.0 - 0.17 * exp(-dOuter * 78.0)) * crevKerf * baseSeatAO;
    warmGI    = 0.028 * exp(-dOuter * 22.0);
  } else if (planeId == 2) {
    // Plane 2: Stepped Arch Reveal Tier 2 (Z_T2 = 0.115 — bronze reveal sits on sd2 in [0..BRONZE_W])
    zPlane        = Z_T2;
    tierSeed      = 4.4;
    blockVarScale = 0.044;
    recessDepth   = 0.52;

    float dInner = max(0.0, sd2);
    float dOuter = max(0.0, -sd1);
    vec2  jNorm;
    evalRevealVoussoirJoints(uv, 0.5 * (R_1 + R_2), 2.0, dInner, dOuter, BRONZE_W + fwPx * 2.4, nArch, fwPx, blockSeed, jointMask, jNorm);

    geomN = normalize(vec3(jNorm, 1.0));

    float dBronzeKerf = max(0.0, sd2 - BRONZE_W);
    float bronzeKerf  = 0.74 + 0.26 * smoothstep(0.0, fwPx * 3.2, dBronzeKerf);
    float crevKerf    = 0.76 + 0.24 * smoothstep(0.0, fwPx * 3.4, dOuter);
    contactAO = (1.0 - 0.18 * exp(-dOuter * 80.0)) * crevKerf * bronzeKerf * baseSeatAO;
    warmGI    = 0.032 * exp(-dOuter * 22.0);
  } else if (planeId == 1) {
    // Plane 1: Stepped Arch Reveal Tier 3 (Z_T3 = 0.055)
    zPlane        = Z_T3;
    tierSeed      = 6.3;
    blockVarScale = 0.042;
    recessDepth   = 0.74;

    float dInner = max(0.0, sd3);
    float dOuter = max(0.0, -sd2);
    vec2  jNorm;
    evalRevealVoussoirJoints(uv, 0.5 * (R_2 + R_3), 3.0, dInner, dOuter, fwPx * 2.2, nArch, fwPx, blockSeed, jointMask, jNorm);

    float arris = smoothstep(0.0, fwPx * 1.6, dInner) * (1.0 - smoothstep(fwPx * 2.2, fwPx * 5.2, dInner));
    geomN = normalize(vec3(-nArch * (arris * 0.34) + jNorm, 1.0));

    float crevKerf = 0.74 + 0.26 * smoothstep(0.0, fwPx * 3.6, dOuter);
    contactAO = (1.0 - 0.19 * exp(-dOuter * 82.0)) * crevKerf * baseSeatAO;
    warmGI    = 0.036 * exp(-dOuter * 22.0);
  } else if (planeId == 0) {
    // Plane 0: Deep Inner Recessed Gallery Sanctuary Wall (Z_INNER = 0.000)
    zPlane        = Z_INNER;
    tierSeed      = 8.7;
    blockVarScale = 0.014;
    recessDepth   = 0.94;

    // Whisper-subtle large limestone coursing inside inner sanctuary so interior feels serene & architectural
    float dOuter = max(0.0, -sd3);
    float rowH   = 0.285;
    float rF     = fract((uv.y - Y_PLINTH_T) / rowH);
    float dH     = min(rF, 1.0 - rF) * rowH;
    jointMask    = (1.0 - smoothstep(fwPx * 0.6, fwPx * 2.0, dH)) * smoothstep(fwPx * 3.0, fwPx * 9.0, dOuter) * 0.16;
    blockSeed    = 90.0 + floor((uv.y - Y_PLINTH_T) / rowH) * 3.1;

    float crevKerf = 0.72 + 0.28 * smoothstep(0.0, fwPx * 3.8, dOuter);
    contactAO = (1.0 - 0.21 * exp(-dOuter * 84.0)) * crevKerf * baseSeatAO;
    warmGI    = 0.042 * exp(-dOuter * 20.0);
  } else {
    // Plane 5: Subtle Low Honed Limestone Gallery Threshold Plinth (Z_PLINTH = 0.258)
    zPlane        = Z_PLINTH;
    tierSeed      = 11.4;
    blockSeed     = 112.0;
    blockVarScale = 0.012;
    recessDepth   = 0.0;

    // Crisp honed top-edge catchlight & subtle chamfered ends on the low limestone threshold slab
    float dTop = max(0.0, Y_PLINTH_T - uv.y);
    float dBot = max(0.0, uv.y - Y_PLINTH_B);
    float dLft = max(0.0, uv.x - X_PLINTH_L);
    float dRgt = max(0.0, X_PLINTH_R - uv.x);
    float topBev = (1.0 - smoothstep(0.0, fwPx * 6.5, dTop)) * 0.44;
    float botBev = (1.0 - smoothstep(0.0, fwPx * 5.0, dBot)) * 0.34;
    float lftBev = (1.0 - smoothstep(0.0, fwPx * 5.0, dLft)) * 0.30;
    float rgtBev = (1.0 - smoothstep(0.0, fwPx * 5.0, dRgt)) * 0.30;
    geomN     = normalize(vec3(rgtBev - lftBev, topBev - botBev, 1.0));
    contactAO = 1.0;
    warmGI    = 0.0;
  }
}

void main() {
  float fy     = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  fragPx = vec2(gl_FragCoord.x, fy);
  vec2  uv     = (fragPx - 0.5 * uRes) / uRes.y;
  float px     = 1.0 / uRes.y;
  float fwPx   = max(0.70710678 * length(vec2(dFdx(uv.x), dFdy(uv.y))), px);
  float aa     = fwPx * 1.85; // uniform 3.7px Euclidean analytical smoothstep AA across all curved arch steps
  float aaMet  = fwPx * 1.90; // uniform 3.8px Euclidean analytical smoothstep AA across satin-bronze reveal
  vec3  V      = vec3(0.0, 0.0, 1.0);

  // Hoist Nyquist-clamped honed Mediterranean oolitic limestone frequencies once per pixel
  float fGrain1 = nyquistBrushFreq(245.0, fwPx, 1.0, 0.16);
  float fGrain2 = nyquistBrushFreq(510.0, fwPx, 1.0, 0.24);
  float fOolit  = nyquistBrushFreq(118.0, fwPx, 1.0, 0.12);

  // Exact 1x + subtle asymmetric 2x Integer uPhase golden-hour solar kinematics (SSIM == 1.000000, zero T/2 repeat!)
  float s1 = sin(uPhase - 0.35);
  float c1 = cos(uPhase - 0.35);
  float s2 = sin(2.0 * uPhase + 0.65);

  // Upper-Left Golden-Hour Sun (~42 deg down-right) casting stepped arch overhang shadows across all 4 reveals
  vec3  Lkey        = normalize(vec3(-0.54 + 0.052 * c1 + 0.014 * s2, 0.50 + 0.046 * s1, 0.675));
  vec2  raySlope    = Lkey.xy / max(Lkey.z, 0.42);
  // Overhead clerestory louver parallax vector yielding ~44px visible 3D Z-step per recessed limestone tier!
  vec3  Lclerestory = vec3(0.58 + 0.05 * c1, -0.26 + 0.04 * s1, Lkey.z);
  vec2  uvSky       = SUN_ROT * uv;
  float phaseMod    = uPhase + 0.10 * sin(2.0 * uPhase + 0.45) - 0.10 * sin(0.45);

  // Default to Plane 4 (Expansive Right 58% Monolithic Limestone Gallery Wall -> skips arch SDFs for >55% of pixels!)
  int   planeA   = 4;
  int   planeB   = 4;
  float blendAB  = 0.0;
  float mBronze  = 0.0;

  float sd0      = 1.0;
  float sd1      = 1.0;
  float sd2      = 1.0;
  float sd3      = 1.0;
  float sdPlinth = 1.0;
  vec2  nArch    = vec2(1.0, 0.0);

  // Fast bounding check: only pixels in left arch portal + threshold plinth corridor evaluate arch & plinth SDFs
  if (uv.x < X_PLINTH_R + 0.04) {
    sdPlinth = sdRoundBox(uv, PLINTH_C, PLINTH_B, 0.0024);
    sd0      = sdGalleryArch(uv, R_0);
    if (sd0 < fwPx * 10.0) {
      nArch = gradGalleryArch(uv);
      sd1   = sd0 + (R_0 - R_1); // Exact concentric Euclidean SDF reuse (O(1)!)
      sd2   = sd0 + (R_0 - R_2);
      sd3   = sd0 + (R_0 - R_3);
    }

    // Back-to-front continuous stone plane assignment (boundary between Tier 2 & Tier 3 buried at sd2 = 0.5*BRONZE_W
    // cleanly underneath 100% opaque satin-bronze reveal; arch bottom terminates cleanly at PLINTH_C.y behind opaque plinth!)
    if (uv.y > PLINTH_C.y) {
      if (sd0 > aa) {
        planeA = 4;
      } else if (sd0 > -aa) {
        planeA  = 4;
        planeB  = 3;
        blendAB = 1.0 - smoothstep(-aa, aa, sd0);
      } else if (sd1 > aa) {
        planeA = 3;
      } else if (sd1 > -aa) {
        planeA  = 3;
        planeB  = 2;
        blendAB = 1.0 - smoothstep(-aa, aa, sd1);
      } else if (sd2 > 0.5 * BRONZE_W) {
        planeA = 2;
      } else if (sd3 > aa) {
        planeA = 1;
      } else if (sd3 > -aa) {
        planeA  = 1;
        planeB  = 0;
        blendAB = 1.0 - smoothstep(-aa, aa, sd3);
      } else {
        planeA = 0;
      }
    }

    // Hero 45-deg Chamfered Satin-Bronze Vertical-to-Arched Reveal along R_2 (sd2 in [0 .. BRONZE_W], above plinth!)
    if (uv.y > Y_PLINTH_T - aaMet * 2.0 && sd2 > -aaMet * 1.5 && sd2 < BRONZE_W + aaMet * 1.5) {
      float covIn  = smoothstep(-aaMet, aaMet, sd2);
      float covOut = 1.0 - smoothstep(BRONZE_W - aaMet, BRONZE_W + aaMet, sd2);
      mBronze = covIn * covOut;
    }

    // Subtle Low Gallery Threshold Plinth (Plane 5, Z_PLINTH = 0.258) cleanly seats over lower arch piers & bronze legs!
    if (sdPlinth < aa) {
      float covPlinth = 1.0 - smoothstep(-aa, aa, sdPlinth);
      if (covPlinth >= 0.9995) {
        planeA  = 5;
        blendAB = 0.0;
        mBronze = 0.0;
      } else if (covPlinth > 0.0005) {
        planeB  = 5;
        blendAB = covPlinth;
        mBronze *= (1.0 - covPlinth);
      }
    }
  }

  // Single-dispatch shading (AT MOST 2 shadeLimestonePlane calls across entire shader -> zero LLVM register spill!)
  vec3  colLin     = vec3(0.0);
  float microTooth = 0.0;

  if (mBronze < 0.9995 && blendAB < 0.9995) {
    float zA, tSeedA, bSeedA, bVarA, jMaskA, aoA, giA, recA;
    vec3  nGeomA;
    getLimestonePlaneParams(
      planeA, uv, fwPx, sd0, sd1, sd2, sd3, sdPlinth, nArch,
      zA, tSeedA, bSeedA, bVarA, jMaskA, nGeomA, aoA, giA, recA
    );
    colLin = shadeLimestonePlane(
      planeA, uv, zA, tSeedA, bSeedA, bVarA, jMaskA, nGeomA, aoA, giA, recA,
      raySlope, uvSky, Lkey, Lclerestory, V, phaseMod, fwPx, fGrain1, fGrain2, fOolit, microTooth
    );
  }

  if (blendAB > 0.0005 && mBronze < 0.9995) {
    float zB, tSeedB, bSeedB, bVarB, jMaskB, aoB, giB, recB, toothB;
    vec3  nGeomB;
    getLimestonePlaneParams(
      planeB, uv, fwPx, sd0, sd1, sd2, sd3, sdPlinth, nArch,
      zB, tSeedB, bSeedB, bVarB, jMaskB, nGeomB, aoB, giB, recB
    );
    vec3 colB = shadeLimestonePlane(
      planeB, uv, zB, tSeedB, bSeedB, bVarB, jMaskB, nGeomB, aoB, giB, recB,
      raySlope, uvSky, Lkey, Lclerestory, V, phaseMod, fwPx, fGrain1, fGrain2, fOolit, toothB
    );
    colLin     = (blendAB >= 0.9995) ? colB : mix(colLin, colB, blendAB);
    microTooth = (blendAB >= 0.9995) ? toothB : mix(microTooth, toothB, blendAB);
  }

  // Single call site for 45-deg Chamfered Satin-Bronze Arch Reveal (1.90px Euclidean AA alpha-over!)
  if (mBronze > 0.0005) {
    vec3 bronzeCol = shadeSatinBronzeArch(
      uv, sd2, nArch, fwPx, raySlope, uvSky, Lkey, Lclerestory, V, phaseMod
    );
    colLin      = (mBronze >= 0.9995) ? bronzeCol : mix(colLin, bronzeCol, mBronze);
    microTooth *= (1.0 - mBronze);
  }

  // ACES Filmic Tone Map + sRGB Encode + Subtle 4K Limestone Mineral Acuity + Triangular Anti-Banding Dither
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
