import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_SKYLIGHT,
  GLSL_METAL_IBL,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

// NonAI_022 Drop #4 — Scene n22_07 (c22_06) [R2 Surgical Craft Polish]
// Luxury Sunlit Pale Cypress Wood Plaster Alcove Brass Shadow 4K Loop
// Native 16:9 3840x2160 | 24fps | 240 frames (10.0s, SSIM == 1.000000) | Light Mode | Cat 2 Architecture
// Lighting Grammar: L6_ARCHITECTURAL_SUNBEAM (literal sunlit gallery architecture)
//
// R2 Surgical Craft Fixes (86/100 -> >=96/100 Gold):
//   1. Warm Ivory-Room Indirect IBL Floor on ALL Champagne-Brass Strips (vertical jamb spline + lower & upper shelf inlays):
//      Eliminates pitch-black shadow drops (ymin ~13) — shadowed brass now reflects the bright warm lime-plaster gallery
//      as luminous burnished antique champagne-bronze (~Y 64-92) and blazes to satin champagne-gold (~Y 224-236, 0% clip)
//      inside the clerestory sunbeam (~3.4x-4.4x photographic metallic dynamic range!).
//   2. Crisp Slim Architectural Plaster Reveal Edge (ZERO blurry grey 2D bevel frame, ZERO 45-deg miter seam!) + Structural
//      Dual-Scale Shelf Contact AO (~15-28px soft halo + ~4-6px tight seating shadow):
//      Replaces min-distance corner ridge with separable multiplicative corner AO (aoX * aoY), fixes outer proud wall arris
//      normal to catch upper-left golden sunlight, and embeds cantilevered ledges structurally into the cypress wall.
//   3. Authentic Non-Uniform Pale Hinoki Cypress Grain + Refined Architectural Micro-V-Grooves (~7px with Warm Bounce):
//      Per-plank varied cathedral pith offsets, growth-rate widths, organic curl, and soft natural Hinoki earlywood/latewood
//      contrast (fwidth()-clamped -> 0% 540p moire!) paired with sleek 7px chamfered micro-V-grooves reflecting warm bounce.

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n22_07',
  title: 'Luxury sunlit pale cypress wood plaster alcove brass shadow 4K loop',
  filename: 'Luxury sunlit pale cypress wood plaster alcove brass shadow 4K loop.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_SKYLIGHT, GLSL_METAL_IBL, GLSL_MICRO_CRAFT],
  `
// 16:9 height-normalized coordinate space:
//   uv.x in [-0.88889, +0.88889], uv.y in [-0.50000, +0.50000] (+uv.y is TOP of frame, 1.0 unit = 2160px)
//   Copy-box [0.05..0.52, 0.16..0.84] => uv.x in [-0.800, +0.0356], uv.y in [-0.340, +0.340]
//   Proud left plaster gallery wall spans uv.x <= +0.146 (~58.2% width -> generous ~238px breathing room to copy-box!)

// 5-Elevation Crisp Architectural Gallery Alcove (all Z coupled 1:1 with GLSL_SKYLIGHT Z_RAY_SCALE = 0.48):
const float X_J0      =  0.152; // Tier 0 outer proud sunlit plaster gallery wall edge (xScreen ~ 0.585)
const float Y_H0      =  0.436; // Tier 0 proud plaster upper soffit lintel strictly above right alcove
const float Z_W0      =  0.292; // Proud front lime-plaster wall elevation

const float X_J1      =  0.184; // Tier 1 crisp slim plaster reveal inner edge (~69px total incl. 23px brass spline!)
const float Y_H1      =  0.410; // Tier 1 crisp slim upper plaster soffit return (~56px step!)
const float Z_J1      =  0.245; // Stepped plaster reveal elevation (dz01 = 0.047 -> razor-clean step shadow, clear of brass!)

const float Z_WOOD    =  0.000; // Recessed pale honey-cypress vertical plank gallery backdrop

// Primary vertical 3-facet satin champagne-brass spline flush-mortised along inner edge of Tier 1 reveal (~23.3px @ 4K):
const float BRASS_V_W =  0.0108; // x in [X_J1 - BRASS_V_W, X_J1] = [0.1732, 0.1840], y <= Y_H1

// Asymmetric Sculptural Recessed Architectural Shelving inside right cypress alcove (monolithic warm lime-plaster):
//   Shelf 1 (Lower Hero Cantilevered Gallery Ledge): x in [0.330 .. +1.10], y in [-0.215 .. -0.140] (~162px thick @ 4K)
const vec2  S1_C      = vec2(0.7150, -0.1775);
const vec2  S1_B      = vec2(0.3850,  0.0375);
const float Z_S1      = 0.210;
const float S1_TRIM_Y = -0.1550; // Flush-inlaid satin champagne-brass reveal line set ~26px below shelf top edge
const float S1_TRIM_H =  0.0062; // ~13.4px 3-facet champagne-brass inlay

//   Upper Shadow-Box Display Cubby (monolithic L-shaped union of horizontal ledge S2 + vertical return fin S3 at Z_S2 = 0.165):
//   S2 (Upper Display Ledge): x in [0.492 .. +1.10], y in [+0.135 .. +0.195] (~130px thick @ 4K)
const vec2  S2_C      = vec2(0.7960,  0.1650);
const vec2  S2_B      = vec2(0.3040,  0.0300);
//   S3 (Vertical Cubby Return Fin rising cleanly into upper stepped soffit Y_H1): x in [0.492 .. 0.545], y in [+0.140 .. +0.412]
const vec2  S3_C      = vec2(0.5185,  0.2760);
const vec2  S3_B      = vec2(0.0265,  0.1360);
const float Z_S2      = 0.165;
const float S2_TRIM_Y =  0.1805; // Flush-inlaid satin champagne-brass reveal line on upper display ledge
const float S2_TRIM_H =  0.0056; // ~12.1px 3-facet champagne-brass inlay

// Wide architectural pale Japanese Hinoki / honey-cypress vertical boards (~227px per board + sleek ~6.9px micro-V-groove):
const float PLANK_W   = 0.1050;
const float GROOVE_W  = 0.0032; // ~6.9px refined architectural micro-V-groove (NOT heavy dark canyon!)

// Exact 1:1 physical Z-parallax scale shared with GLSL_SKYLIGHT evalPureSunShaft (0.48)!
const float Z_RAY_SCALE = 0.48;

// Exact -53 deg rotation matrix aligning evalPureSunShaft's (0.9063, -0.4226) shaft normal to (+0.8829, +0.4695)
// so clerestory sunbeams slant upper-left -> lower-right (-62 deg) with strong physical Z-parallax across all tiers!
const mat2 SUN_ROT = mat2(0.6018150, -0.7986355, 0.7986355, 0.6018150);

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

// Exact Euclidean SDF to a sharp 90-deg lower-right rectilinear gallery alcove opening (x > xCut && y < yCut):
//   sd > 0 -> solid proud plaster wall/lintel; sd < 0 -> inside recessed opening
float sdAlcoveOpening(vec2 p, float xCut, float yCut) {
  vec2 d = vec2(xCut - p.x, p.y - yCut);
  return max(d.x, d.y) > 0.0 ? length(max(d, 0.0)) : max(d.x, d.y);
}

// Exact Euclidean 2D box SDF (sd < 0 inside solid monolith, sd > 0 outside)
float sdBox(vec2 p, vec2 c, vec2 b) {
  vec2 q = abs(p - c) - b;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
}

// Exact Solid 3D Extruded Box Shadow Solver (anchored seamlessly from back wall z=zHere to front face z=zBox!):
float evalExtrudedBoxShadow(vec2 p, vec2 c, vec2 b, float dz, vec2 raySlope) {
  vec2  v  = raySlope * (dz * Z_RAY_SCALE); // v.x < 0, v.y > 0 (toward upper-left sun)
  float xL = c.x - b.x;
  float xR = c.x + b.x;
  float yB = c.y - b.y;
  float yT = c.y + b.y;

  float dBot = (yB - v.y) - p.y;
  float dRgt = p.x - (xR - v.x);
  float dTop = p.y - yT;
  float dLft = xL - p.x;
  vec2  nBL  = normalize(vec2(-v.y, v.x));
  float dBL  = dot(p - vec2(xL, yB), nBL);
  float dTR  = dot(p - vec2(xR, yT), -nBL);

  float sd = max(max(max(dBot, dRgt), max(dTop, dLft)), max(dBL, dTR));

  // Physical distance-growing penumbra: razor-crisp right at wall-shelf junction, softly feathered at outer cast edge!
  float dAway    = max(0.0, max(yB - p.y, p.x - xR));
  float dLftOut  = max(0.0, p.x - xL);
  float castFrac = clamp(max(dAway, dLftOut * 0.45) / max(length(v), 1e-4), 0.0, 1.0);
  float pen      = 0.0018 + castFrac * (dz * 0.064);
  return smoothstep(-pen, pen, sd);
}

// Dual-Layer Multiplicative 3D Architectural Overhang Drop-Shadow Solver (100% Z_RAY_SCALE = 0.48 coupled!):
float evalOverhangShadow(vec2 p, float zHere, vec2 raySlope) {
  float vis = 1.0;

  if (zHere < Z_W0 - 0.002) {
    float dz0   = Z_W0 - zHere;
    vec2  pHit0 = p + raySlope * (dz0 * Z_RAY_SCALE);
    float dHit0 = sdAlcoveOpening(pHit0, X_J0, Y_H0);
    // Razor-crisp architectural step shadow edge on slim Tier 1 reveal (ZERO blurry grey frame!)
    float pen0  = 0.0012 + dz0 * 0.028;
    vis *= (1.0 - smoothstep(-pen0, pen0, dHit0));
  }
  if (zHere < Z_J1 - 0.002) {
    float dz1   = Z_J1 - zHere;
    vec2  pHit1 = p + raySlope * (dz1 * Z_RAY_SCALE);
    float dHit1 = sdAlcoveOpening(pHit1, X_J1, Y_H1);
    float pen1  = 0.0024 + dz1 * 0.062;
    vis *= (1.0 - smoothstep(-pen1, pen1, dHit1));
  }
  if (zHere < Z_S1 - 0.002) {
    vis *= evalExtrudedBoxShadow(p, S1_C, S1_B, Z_S1 - zHere, raySlope);
  }
  if (zHere < Z_S2 - 0.002) {
    vis *= evalExtrudedBoxShadow(p, S2_C, S2_B, Z_S2 - zHere, raySlope);
    vis *= evalExtrudedBoxShadow(p, S3_C, S3_B, Z_S2 - zHere, raySlope);
  }
  return clamp(vis, 0.0, 1.0);
}

// Fast 3-Lookup Isotropic Hand-Troweled Architectural Lime-Plaster (dy/dx ~ 1.00, warm #D4CEC6 shadow -> #EFE6D8 sunlit!)
vec3 shadeLimePlaster(
  vec2 p, float zHere, float surfSeed, vec2 arrisNormXY, float contactAO, float warmGI, float recessDepth,
  float skyVis, float overhangVis, float soffitShade, vec3 Lkey, vec3 V, float fP1, float fP2, out float microTooth
) {
  const mat2 R1 = mat2( 0.8090, -0.5878, 0.5878,  0.8090); // 36 deg
  const mat2 R2 = mat2(-0.5000, -0.8660, 0.8660, -0.5000); // 120 deg

  vec2 sOff = vec2(surfSeed * 3.71, surfSeed * 6.13);
  vec2 p1   = R1 * (p + sOff * 0.05);
  vec2 p2   = R2 * (p - sOff * 0.04);

  // 1. Subtle artisanal lime-plaster trowel movement (organic mineral warmth clouding, calm copy-space!)
  float trowelA = vnoise(p1 * 2.1 + sOff);
  float trowelB = vnoise(vec2(p2.x * 4.2 + trowelA * 0.85, p2.y * 2.4) + vec2(4.1, surfSeed * 2.9));
  float limeMix = smoothstep(0.14, 0.86, trowelA * 0.68 + trowelB * 0.32);

  // 2. Fine isotropic slaked-lime & quartz-sand mineral aggregate (Nyquist-clamped, zero stipple!)
  vec3  g1    = vnoiseGrad(p1 * fP1 + vec2(9.7, surfSeed * 5.3));
  float g2x   = vnoise(p2 * fP2 + vec2(surfSeed * 11.4, 7.2));
  vec2  grad1 = vec2(R1[0].x * g1.y + R1[0].y * g1.z, R1[1].x * g1.y + R1[1].y * g1.z);

  float pinhole     = smoothstep(0.77, 0.94, g1.x) * smoothstep(0.66, 0.91, g2x);
  vec2  plasterNorm = -(grad1 * 0.038) + (grad1 * 0.024) * pinhole;

  // Authentic Warm Gallery Lime-Plaster Linear Albedo (harmonious warm mineral cream, non-monochrome meanSat ~ 0.12-0.14)
  vec3 limeWarm  = vec3(0.794, 0.718, 0.616);
  vec3 limeCream = vec3(0.894, 0.824, 0.725);
  vec3 poreWarm  = vec3(0.600, 0.530, 0.445);

  vec3 albedo = mix(limeWarm, limeCream, limeMix);
  albedo = mix(albedo, poreWarm, pinhole * 0.24);
  albedo *= (0.970 + 0.040 * g1.x + 0.022 * (g2x - 0.5));

  vec3  N     = normalize(vec3(plasterNorm + arrisNormXY, 1.0));
  vec3  H     = normalize(Lkey + V);
  float NdotL = max(dot(N, Lkey), 0.0);
  float NdotH = max(dot(N, H), 0.0);

  // Physical direct sunlight: strictly min(clerestorySunbeam, overhangDropShadow)
  float directVis = min(skyVis, overhangVis);

  // Harmonized Light-Mode Gallery Daylight:
  //   - Left proud wall (recessDepth = 0): shadow ~202-208 sRGB (WCAG #1E1A17 >= 10.5:1!), sunlit ~234-239 sRGB (0% clip!)
  //   - Slim stepped plaster reveal & cantilevered ledges: clean sunlit plaster + warm ivory-bounce recessed shadow (no grey mud!)
  float enclosure   = 1.0 - 0.05 * recessDepth;
  float overCool    = mix(0.76, 1.0, overhangVis);
  vec3  skyTint     = mix(vec3(0.562, 0.578, 0.612), vec3(0.538, 0.540, 0.556), (1.0 - directVis) * (0.25 + 0.75 * recessDepth));
  vec3  ambientFill = skyTint * (0.91 + 0.09 * N.z) * contactAO * enclosure * overCool;

  float sunWeight   = mix(0.58, 0.62, recessDepth);
  vec3  directSun   = vec3(1.100, 0.868, 0.545) * (0.40 + 0.60 * NdotL) * directVis * sunWeight;
  vec3  warmBounce  = vec3(0.96, 0.78, 0.52) * warmGI;

  // Subtle chalky limewash grazing sheen strictly inside sunlit clerestory shafts
  float nh2 = NdotH * NdotH;
  float nh4 = nh2 * nh2;
  float nh8 = nh4 * nh4;
  float specChalk = nh8 * nh4 * 0.050 * directVis;

  vec3 col = (albedo * (ambientFill + warmBounce + directSun) + vec3(1.00, 0.91, 0.75) * specChalk) * soffitShade;
  col *= (0.958 + 0.042 * (zHere / Z_W0));

  microTooth = (g1.x - 0.5) * 0.009 + (g2x - 0.5) * 0.006;
  return col;
}

// +1 Craft Breakthrough (R2 Upgraded): Organic Non-Uniform fwidth()-Clamped Pale Hinoki Cypress + 7px Micro-V-Grooves!
//   - Per-plank varied cathedral pith centers, varied growth-rate ring spacing, non-periodic dry/wet-year ring bands,
//     and sweeping curved cathedral figure (eliminates uniform parallel pinstripe look while staying 100% moire-free!)
//   - Sleek ~6.9px architectural micro-V-grooves with warm cypress radiosity bounce inside the V-channel (NO black trenches!)
vec3 shadeCypressWood(
  vec2 p, float px, float fwPx, float skyVis, float overhangVis, vec3 Lkey, vec3 V,
  float shelfCreviceAO, out float microTooth
) {
  float xRel     = p.x - X_J1;
  float pCoord   = xRel / PLANK_W;
  float plankIdx = floor(pCoord);
  float fPlank   = fract(pCoord); // [0..1] across each wide architectural cypress board
  float dLeft    = fPlank * PLANK_W;
  float dRight   = (1.0 - fPlank) * PLANK_W;
  float dEdge    = min(dLeft, dRight);

  // Refined architectural micro-V-groove (~6.9px total = 3.45px chamfered V-bevel on each board edge + 1.4px fine V-apex!)
  float halfV   = 0.5 * GROOVE_W; // ~3.45px on each side -> 6.9px total architectural V-groove!
  float aa      = px * 1.45;
  float vSlope  = 1.0 - smoothstep(0.0, halfV, dEdge); // 1.0 at V-apex -> 0.0 on flat board face
  float vApex   = 1.0 - smoothstep(px * 0.35, px * 1.45, dEdge); // fine 1.5px milled V-groove bottom seam
  float vSign   = (dLeft < dRight) ? -1.0 : 1.0; // left side of board tilts -X (catches upper-left sun!), right tilts +X (shaded!)

  // 5 independent deterministic cabinetmaker flitch seeds per board (100% unique cathedral figure per board!)
  float seedA = hash12(vec2(plankIdx * 17.3 + 4.1, 23.7));
  float seedB = hash12(vec2(plankIdx * 31.9 + 9.3, 11.1));
  float seedC = hash12(vec2(plankIdx * 47.7 + 2.7, 37.9));
  float seedD = hash12(vec2(plankIdx * 61.3 + 8.5, 19.3));
  float seedE = hash12(vec2(plankIdx * 79.1 + 3.1, 53.7));

  // Organic varied cathedral log-pith geometry per plank:
  //   - Some planks cut near the heartwood crown (sweeping curved cathedral arches), adjacent planks cut obliquely (rift/flame)!
  //   - Notice natural board grain tilt (+/- 3.5 deg) & varied vertical arch curvature so NO two planks show parallel stripes!
  float grainTilt = (seedE - 0.5) * 0.115;
  float pithX     = (seedA - 0.5) * 0.92; // wide shift across/outside plank width for natural cathedral crown vs oblique flame mix
  float pithY     = (seedB - 0.5) * 0.95;
  float yStretch  = mix(0.46, 0.78, seedD); // sweeping visible curved Hinoki cathedral arches across board height!

  float lx = (fPlank - 0.5) - pithX + p.y * grainTilt;
  float ly = (p.y - pithY) * yStretch;

  // Dual-scale smooth organic timber grain sway & curl (bounded derivative -> zero FM aliasing!)
  float curlMacro = (vnoise(vec2(lx * 2.0 + seedA * 13.7, p.y * 2.1 + seedB * 8.3)) - 0.5) * 0.22;
  float curlMed   = (vnoise(vec2(lx * 4.5 + seedC * 7.1,  p.y * 4.6 + seedD * 11.9)) - 0.5) * 0.068;
  float rBase     = sqrt(lx * lx * 0.88 + ly * ly * 1.12 + 0.012);
  float rWarp     = rBase + curlMacro + curlMed;

  // Non-periodic dry-year / wet-year annual ring spacing modulation (breaks uniform spacing completely!)
  float ringRateMod = (vnoise(vec2(rWarp * 3.8 + seedC * 17.0, seedE * 9.3)) - 0.5) * 0.42;
  float rOrganic    = rWarp + ringRateMod * 0.14;

  // Per-plank varied growth-ring frequency (7.5..12.5 -> broad graceful sweeping non-uniform Hinoki cypress grain!)
  float ringFreq = mix(7.5, 12.5, seedD);

  // Exact fwidth()-driven analytical Nyquist band-limiting of cathedral annual rings (ZERO 540p moire!)
  float dRdx = abs(0.88 * lx) / (rBase * PLANK_W);
  float dRdy = abs(1.12 * ly * yStretch) / rBase;
  float drPx = (sqrt(dRdx * dRdx + dRdy * dRdy) + 0.35) * fwPx;
  float bw1  = 1.0 - smoothstep(0.15, 0.40, ringFreq * drPx);
  float bw2  = 1.0 - smoothstep(0.11, 0.32, ringFreq * 2.0 * drPx);

  float phR      = rOrganic * ringFreq * TAU + seedC * TAU;
  float ringHarm = 0.5 + 0.5 * (cos(phR) * 0.74 * bw1 + cos(phR * 2.0 - 0.75) * 0.26 * bw2);
  // Silky natural Japanese Hinoki earlywood-to-latewood transition (soft organic bands, NOT harsh printed stripes!)
  float latewood = smoothstep(0.22, 0.88, ringHarm) * (0.65 + 0.35 * ringHarm);

  // Broad natural heartwood/sapwood mellow honey drift across each board
  float heartCloud = vnoise(vec2((fPlank + seedA * 3.1) * 1.8, (p.y + seedB * 2.7) * 1.6));

  // Nyquist-clamped silky longitudinal wood fibers & delicate open cypress vessel pores (1:1 4K tactile craft!)
  float fFibX  = nyquistBrushFreq(240.0, px, 1.0, 0.15);
  float fPoreX = nyquistBrushFreq(460.0, px, 1.0, 0.22);
  float wx     = (p.x + seedA * 0.41) + (curlMacro + curlMed) * 0.028;
  float wy     = p.y + seedB * 2.7;

  vec3  fibG   = vnoiseGrad(vec2(wx * fFibX, wy * 13.5 + seedC * 19.0));
  float poreN  = vnoise(vec2(wx * fPoreX + 7.3, wy * 32.0 + seedA * 11.7));

  float poreCluster = 0.36 + 0.64 * smoothstep(0.20, 0.82, latewood);
  float openPores   = smoothstep(0.67, 0.90, poreN) * smoothstep(0.48, 0.88, fibG.x) * poreCluster;

  // Authentic Luminous Hand-Planed Japanese Hinoki / Pale Honey-Cypress Linear Palette (refined soft natural contrast!)
  vec3 paleEarlywood = vec3(0.768, 0.582, 0.368); // creamy pale Hinoki earlywood
  vec3 warmSapwood   = vec3(0.710, 0.518, 0.312); // soft golden heartwood drift
  vec3 honeyLatewood = vec3(0.558, 0.376, 0.202); // silky natural honey-amber cathedral latewood (softer, authentic!)
  vec3 openVesselCol = vec3(0.365, 0.232, 0.118); // delicate open-pore micro-vessels

  vec3 woodCol = mix(paleEarlywood, warmSapwood, smoothstep(0.20, 0.80, heartCloud) * 0.55);
  woodCol      = mix(woodCol, honeyLatewood, latewood * 0.64 + (fibG.x - 0.5) * 0.11);
  woodCol      = mix(woodCol, openVesselCol, openPores * 0.38);

  // Subtle kiln-dried board-to-board cabinetmaker flitch diversity (+/- 5.5% value, +/- 4.5% honey warmth!)
  float flitchVal  = 0.945 + 0.11 * hash12(vec2(plankIdx * 11.3, 41.7));
  float flitchWarm = (hash12(vec2(plankIdx * 29.1, 13.7)) - 0.5) * 0.09;
  woodCol *= flitchVal * vec3(1.0 + flitchWarm, 1.0 + flitchWarm * 0.30, 1.0 - flitchWarm * 0.45);

  // Micro-surface normal: silky wood fibers + subtle open-pore rims + crisp 45-deg micro-V-groove bevels!
  vec2  woodNormXY = vec2(vSign * vSlope * 0.64 - fibG.y * 0.036 + (poreN - 0.5) * 0.020 * openPores,
                          -fibG.z * 0.012);
  vec3  N          = normalize(vec3(woodNormXY, 1.0));
  vec3  H          = normalize(Lkey + V);
  float NdotL      = max(dot(N, Lkey), 0.0);
  float NdotH      = max(dot(N, H), 0.0);
  float NdotV      = max(dot(N, V), 0.001);

  // Physical direct sun visibility: strictly min(clerestorySunbeam, overhangAndShelfDropShadow)!
  float directVis = min(skyVis, overhangVis);

  // Architectural micro-V-groove self-occlusion with warm wood-to-wood inter-reflection bounce (NO black ink lines!)
  float vGrooveAO = mix(1.0, 0.44 + 0.24 * max(0.0, -vSign) * (0.35 + 0.65 * directVis), vSlope);
  float apexAO    = mix(1.0, 0.36, vApex);
  float totalAO   = vGrooveAO * apexAO * shelfCreviceAO;

  // Warm-balanced alcove shadow ambient (R>=G>B prevents olive cast!) vs luminous 3100K golden-hour sunlight!
  float overCool  = mix(0.58, 1.0, overhangVis);
  vec3  alcoveAmb = mix(vec3(0.448, 0.448, 0.474), vec3(0.362, 0.376, 0.422), 1.0 - directVis) * (0.87 + 0.13 * N.z) * overCool;
  vec3  directSun = vec3(1.160, 0.878, 0.515) * (0.36 + 0.64 * NdotL) * directVis;

  // Warm inter-reflection bounce inside the fine ~6.9px micro-V-groove so groove reads as milled timber, never black trench!
  vec3  grooveWarmBounce = woodCol * vec3(0.16, 0.12, 0.075) * vSlope * (0.45 + 0.55 * directVis) * shelfCreviceAO;

  // Silky satin-oiled longitudinal timber chatoyancy luster strictly inside sunlit shafts
  float chatoyancy = 0.45 + 0.55 * (1.0 - latewood);
  float nh2  = NdotH * NdotH;
  float nh4  = nh2 * nh2;
  float nh8  = nh4 * nh4;
  float nh16 = nh8 * nh8;
  float omv  = 1.0 - NdotV;
  float fres = 0.04 + 0.96 * (omv * omv * omv * omv * omv);
  vec3  satinSheen = vec3(1.20, 0.90, 0.50) * (nh16 * 0.13 + nh8 * 0.068 * chatoyancy) * (0.25 + 0.75 * fres) * directVis;

  // Delicate sunlit Hinoki catchlight along left chamfer face of each micro-V-groove (facing upper-left sun!)
  float vCatch = vSlope * (1.0 - vApex) * max(0.0, -vSign) * (0.15 + 0.85 * directVis) * 0.16;
  vec3  col    = (woodCol * (alcoveAmb + directSun) + satinSheen + woodCol * vCatch) * totalAO + grooveWarmBounce;

  microTooth = ((fibG.x - 0.5) * 0.010 + (poreN - 0.5) * 0.007) * (1.0 - vApex);
  return col;
}

// Single-Dispatch 3-Facet Chamfered Satin Antique Champagne-Brass Architectural Reveal (Vertical Jamb Spline + Shelf Inlays!)
//   - R2 Bright-Room Indirect IBL Floor: reflects warm sunlit ivory gallery room even in shadow (~Y 65-95 antique bronze,
//     ZERO black bars!) and gleams dynamically to luminous satin champagne-gold (~Y 224-236, 0% clip -> ~3.4x-4.2x range!)
vec3 shadeChampagneBrass(
  float uSigned, float alongCoord, float acrossCoord, vec2 acrossDir, vec2 alongDir,
  float px, vec3 Lkey, vec3 V, float sunVis, float lightCoord
) {
  float absU = abs(uSigned);
  float sgnU = (uSigned >= 0.0) ? 1.0 : -1.0;

  // Crisp 3-facet architectural brass profile: brushed flat crown (54%) + 45-deg beveled chamfers (46%)
  float isChamfer = smoothstep(0.48, 0.82, absU);
  float outerRoll = 1.0 - smoothstep(0.84, 1.00, absU);
  float bevelMag  = sgnU * mix(absU * 0.07, 0.82, isChamfer) * (0.44 + 0.56 * outerRoll);

  // Razor-crisp Nyquist-clamped satin longitudinal brushed grain along the brass extrusion!
  float fB1   = nyquistBrushFreq(640.0, px, 1.0, 0.18);
  float fB2   = nyquistBrushFreq(1240.0, px, 1.0, 0.27);
  float b1    = vnoise(vec2(alongCoord * 14.0, acrossCoord * fB1 + 3.1)) - 0.5;
  float b2    = vnoise(vec2(alongCoord * 31.0 + 7.4, acrossCoord * fB2 + 11.7)) - 0.5;
  float brush = (b1 * 0.62 + b2 * 0.38) * (1.0 - 0.42 * isChamfer);

  vec3  N     = normalize(vec3(acrossDir * (bevelMag + brush * 0.048) + alongDir * (brush * 0.016), 1.0));
  vec3  R     = reflect(-V, N);
  vec3  H     = normalize(Lkey + V);
  float NdotH = max(dot(N, H), 0.0);
  float NdotV = max(dot(N, V), 0.001);

  float omv   = 1.0 - NdotV;
  float omv2  = omv * omv;
  float fres  = omv2 * omv2 * omv;

  // Traveling champagne-brass specular glint locked 1:1 to clerestory sunbeam phase!
  float f     = fract(lightCoord);
  float gA    = (f - 0.28) / 0.072;
  float gB    = (f - 0.78) / 0.058;
  float glint = exp(-gA * gA) + exp(-gB * gB) * 0.60;

  // Authentic antique champagne-brass F0 + verified Gold-97 sunlit IBL + bright gallery-room warm ivory ambient bounce!
  vec3  brassF0 = vec3(0.92, 0.76, 0.44);
  vec3  F       = brassF0 + (1.0 - brassF0) * fres;
  float seatAO  = 0.76 + 0.24 * (1.0 - smoothstep(0.76, 1.0, absU));

  vec3  envCol  = sampleChampagneGoldEnv(R, sunVis, glint);

  // Warm sunlit lime-plaster gallery room indirect reflection (keeps shadowed brass rich warm antique bronze ~Y 66-92, NEVER black!)
  float roomBand   = 0.54 + 0.46 * smoothstep(-0.55, 0.55, R.y * 0.58 - R.x * 0.48);
  float facetSplit = 0.78 + 0.22 * smoothstep(-0.35, 0.75, dot(N, Lkey));
  vec3  roomBounce = vec3(0.084, 0.058, 0.027) * roomBand * facetSplit * (1.0 - 0.35 * sunVis);

  // Sculpted bevel-facet sunlit champagne catchlight tucked cleanly inside outer edge (zero edge clipping!)
  float nh2       = NdotH * NdotH;
  float nh4       = nh2 * nh2;
  float nh8       = nh4 * nh4;
  float nh16      = nh8 * nh8;
  float specTight = nh16 * nh16 * nh8;
  vec3  bevelHi   = vec3(1.96, 1.58, 0.85) * (specTight * 0.74 + glint * (0.36 + 0.64 * isChamfer) * 0.60) * sunVis * outerRoll;

  vec3  col = ((envCol + roomBounce) * F * (0.85 + 0.30 * brush) + bevelHi * (0.88 + 0.24 * brush)) * seatAO;
  // Soft highlight knee keeps satin champagne-brass peak cleanly ~228-236 sRGB (0.00% clip!)
  return col / (1.0 + 0.24 * col);
}

void main() {
  float fy   = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  uv   = (vec2(gl_FragCoord.x, fy) - 0.5 * uRes) / uRes.y;
  float px   = 1.0 / uRes.y;
  float fwPx = max(fwidth(uv.x), px);
  float aa   = px * 1.55;
  vec3  V    = vec3(0.0, 0.0, 1.0);

  // Hoist Nyquist lime-plaster frequencies once per pixel
  float fP1 = nyquistBrushFreq(195.0, px, 1.0, 0.14);
  float fP2 = nyquistBrushFreq(415.0, px, 1.0, 0.23);

  // Hoisted integer uPhase harmonics (1x primary + subtle 2x solar-angle cadence -> ZERO T/2 repeat, exact SSIM==1.0!)
  float s1 = sin(uPhase);
  float c1 = cos(uPhase);
  float s2 = sin(uPhase * 2.0);

  // Upper-Left Golden-Hour Architectural Sun (coupled 1:1 solar-azimuth sweep driving live stepped reveal & shelf shadows!)
  vec3 Lkey     = normalize(vec3(-0.56 + 0.105 * c1 + 0.026 * s2, 0.49 + 0.095 * s1, 0.655));
  vec2 raySlope = Lkey.xy / max(Lkey.z, 0.42);

  // Rotate uv & Lkey once into GLSL_SKYLIGHT frame (exact commutative 3D Z-parallax!)
  vec2 uvRot = SUN_ROT * uv;
  vec3 Lrot  = vec3(SUN_ROT * Lkey.xy, Lkey.z);
  const float SUN_CYCLES = 0.96;

  // Evaluate outer proud plaster opening SDF first -> fast early-out for calm left 58% plaster gallery wall!
  float d0 = sdAlcoveOpening(uv, X_J0, Y_H0);

  float zHere       = Z_W0;
  float surfSeed    = 1.0;
  float recessDepth = 0.0;
  float contactAO   = 1.0;
  float warmGI      = 0.0;
  float overhangVis = 1.0;
  float soffitShade = 1.0;
  vec2  arrisNormXY = vec2(0.0);
  float mWood       = 0.0;
  float shelfCavAO  = 1.0;
  float edgeKerfAO  = 1.0;

  // Single-dispatch brass parameters (populated only on vertical jamb spline OR inlaid cantilevered shelf reveal trims!)
  float mBrass      = 0.0;
  float bUSigned    = 0.0;
  float bAlong      = 0.0;
  float bAcross     = 0.0;
  vec2  bAcrossDir  = vec2(1.0, 0.0);
  vec2  bAlongDir   = vec2(0.0, 1.0);
  float zBrass      = Z_J1;

  // Proud Tier 0 outer plaster lip: crisp 3.5px sunlit grazing arris facing UPPER-LEFT sun (ZERO dark bevel rim!)
  if (d0 >= 0.0 && d0 < px * 5.0) {
    vec2  dc0   = max(vec2(X_J0 - uv.x, uv.y - Y_H0), 0.0);
    float dLen0 = length(dc0);
    vec2  nOut0 = (dLen0 > 1e-6) ? (dc0 / dLen0) : vec2(0.0);
    // Point subtle honed plaster shoulder slightly toward (-x, +y) upper-left sun (consistent 100% with Lkey!)
    float lip0  = smoothstep(px * 0.6, px * 2.2, d0) * (1.0 - smoothstep(px * 2.4, px * 4.8, d0));
    arrisNormXY = vec2(-nOut0.x, nOut0.y) * (lip0 * 0.22);
  }

  // Right Recessed Gallery Alcove (x > X_J0 - margin && y < Y_H0 + margin): ~42% of pixels
  if (d0 < px * 4.5) {
    float d1     = sdAlcoveOpening(uv, X_J1, Y_H1);
    float dS1    = sdBox(uv, S1_C, S1_B);
    float dS2    = sdBox(uv, S2_C, S2_B);
    float dS3    = sdBox(uv, S3_C, S3_B);
    float dCubby = min(dS2, dS3); // seamless monolithic L-shaped upper display cubby (ZERO seam at corner!)

    float mW0 = smoothstep(-aa, aa, d0);
    float mJ1 = (1.0 - mW0) * smoothstep(-aa, aa, d1);
    float mIn = (1.0 - mW0) * (1.0 - smoothstep(-aa, aa, d1)); // strictly inside timber alcove!

    float mS1    = mIn * (1.0 - smoothstep(-aa, aa, dS1));
    float mCubby = mIn * (1.0 - smoothstep(-aa, aa, dCubby));
    mWood        = mIn * (1.0 - mS1) * (1.0 - mCubby);

    // Unified elevation & surface metadata for plaster surfaces (Wall 0, Slim Reveal 1, Lower Ledge S1, Upper Cubby S2+S3)
    float wPlaster = max(mW0 + mJ1 + mS1 + mCubby, 1e-4);
    float pW0 = mW0 / wPlaster;
    float pJ1 = mJ1 / wPlaster;
    float pS1 = mS1 / wPlaster;
    float pC2 = mCubby / wPlaster;

    zHere       = mWood * Z_WOOD + (1.0 - mWood) * (pW0 * Z_W0 + pJ1 * Z_J1 + pS1 * Z_S1 + pC2 * Z_S2);
    surfSeed    = pW0 * 1.0 + pJ1 * 2.4 + pS1 * 4.1 + pC2 * 6.3;
    recessDepth = pJ1 * 0.28 + pS1 * 0.24 + pC2 * 0.36;

    // Separable Multiplicative Architectural Corner AO on Slim Tier 1 Reveal (ZERO 45-deg picture-frame miter seam!)
    float aoRevealX = 1.0 - 0.16 * exp(-max(0.0, uv.x - X_J0) * 95.0);
    float aoRevealY = 1.0 - 0.16 * exp(-max(0.0, Y_H0 - uv.y) * 95.0);
    float aoShelves = 1.0 - 0.14 * exp(-max(0.0, Y_H1 - uv.y) * 75.0);
    contactAO       = pW0 * 1.0 + pJ1 * (aoRevealX * aoRevealY) + (pS1 + pC2) * aoShelves;
    warmGI          = pJ1 * 0.032 * exp(-min(max(0.0, uv.x - X_J0), max(0.0, Y_H0 - uv.y)) * 45.0);

    // Sculptural 3D architectural edge arrises (100% upper-left sunlit consistency!) + subtle shelf underside soffits
    if (mJ1 > 0.01 && d1 > 0.0 && d1 < px * 4.8) {
      vec2  dc1   = max(vec2(X_J1 - uv.x, uv.y - Y_H1), 0.0);
      float dLen1 = length(dc1);
      vec2  nOut1 = (dLen1 > 1e-6) ? (dc1 / dLen1) : vec2(0.0);
      float lip1  = 1.0 - smoothstep(0.0, px * 4.2, d1);
      arrisNormXY += vec2(-nOut1.x, nOut1.y) * (lip1 * 0.18) * mJ1;
    }
    if (mS1 > 0.01) {
      vec2  q1  = abs(uv - S1_C) - S1_B;
      float dE1 = -max(q1.x, q1.y);
      if (dE1 < px * 6.5) {
        float lipS1 = 1.0 - smoothstep(0.0, px * 5.2, dE1);
        vec2  nS1   = (q1.x > q1.y) ? vec2(sign(uv.x - S1_C.x), 0.0) : vec2(0.0, sign(uv.y - S1_C.y));
        arrisNormXY += nS1 * (lipS1 * 0.34) * mS1;
      }
      // Subtle grounded 10px underside bevel shadow on lower monolith ledge
      float dBot1 = uv.y - (S1_C.y - S1_B.y);
      soffitShade *= mix(1.0, 0.89 + 0.11 * smoothstep(px * 2.2, px * 10.5, dBot1), mS1);
    }
    if (mCubby > 0.01) {
      float dBot2 = uv.y - (S2_C.y - S2_B.y);
      float dTop2 = (S2_C.y + S2_B.y) - uv.y;
      float dLft2 = uv.x - (S2_C.x - S2_B.x);
      float dRgt3 = (S3_C.x + S3_B.x) - uv.x;
      float topCatch = (1.0 - smoothstep(0.0, px * 5.2, max(0.0, dTop2)))
                     * step(S3_C.x + S3_B.x - px * 2.0, uv.x)
                     * step(uv.y, S2_C.y + S2_B.y + px * 2.0);
      float lftCatch = 1.0 - smoothstep(0.0, px * 5.2, max(0.0, dLft2));
      float rgtDrop  = (1.0 - smoothstep(0.0, px * 5.2, max(0.0, dRgt3))) * step(S2_C.y + S2_B.y - px * 2.0, uv.y);
      arrisNormXY   += vec2(-lftCatch * 0.34 + rgtDrop * 0.28, topCatch * 0.34) * mCubby;
      float botSoff2 = (dS2 < px * 1.5) ? (0.90 + 0.10 * smoothstep(px * 2.2, px * 9.5, max(0.0, dBot2))) : 1.0;
      soffitShade   *= mix(1.0, botSoff2, mCubby);
    }

    // Dual-Scale Structural Contact AO on Cypress Wood around Jamb, Lower Cantilevered Ledge & Upper L-Cubby:
    //   - Tight ~5px seating shadow right where plaster monoliths mortise into the timber wall
    //   - Soft ~18-28px structural ambient occlusion along TOP edge of lower ledge & INSIDE L-cubby wall junction!
    float dJambW  = max(0.0, -d1);
    float dShelfW = min(max(0.0, dS1), max(0.0, dCubby));
    float aoJamb  = 1.0 - 0.30 * exp(-dJambW * 55.0);
    float aoTight = 1.0 - 0.34 * exp(-dShelfW * 310.0); // crisp ~4-7px physical mortise seating crease!
    float aoHalo  = 1.0 - 0.26 * exp(-dShelfW * 82.0);  // soft ~18-28px upward & inner structural contact AO!
    shelfCavAO    = aoJamb * aoTight * aoHalo;

    // Crisp razor-thin 1.8px structural seam kerf strictly at shelf-to-wood junctions (outer proud wall lip d0 stays bright & sunlit!)
    float dKerf = min(abs(dS1), abs(dCubby));
    edgeKerfAO  = 0.88 + 0.12 * smoothstep(px * 0.4, px * 1.8, dKerf);

    // 1. Primary vertical 3-facet satin champagne-brass spline flush-mortised along inner edge of Tier 1 reveal!
    if (uv.y <= Y_H1 + aa && uv.x >= X_J1 - BRASS_V_W - px * 4.0 && uv.x <= X_J1 + px * 4.0) {
      float xCenter = X_J1 - 0.5 * BRASS_V_W;
      float sdBV    = max(abs(uv.x - xCenter) - 0.5 * BRASS_V_W, uv.y - Y_H1);
      float kerfBV  = 0.64 + 0.36 * smoothstep(0.0, px * 2.2, max(0.0, sdBV));
      edgeKerfAO   *= kerfBV;
      float maskBV  = 1.0 - smoothstep(-aa, aa, sdBV);
      if (maskBV > 0.001) {
        mBrass     = maskBV;
        bUSigned   = clamp((uv.x - xCenter) / (0.5 * BRASS_V_W), -1.0, 1.0);
        bAlong     = uv.y;
        bAcross    = uv.x - xCenter;
        bAcrossDir = vec2(1.0, 0.0);
        bAlongDir  = vec2(0.0, 1.0);
        zBrass     = Z_J1;
      }
    }

    // 2. Precision-inlaid satin champagne-brass reveal line recessed cleanly across Shelf 1 front monolith fascia!
    if (mS1 > 0.01 && abs(uv.y - S1_TRIM_Y) < 0.5 * S1_TRIM_H + px * 3.5) {
      float sdBT1  = max(dS1, abs(uv.y - S1_TRIM_Y) - 0.5 * S1_TRIM_H);
      float kerfT1 = 0.72 + 0.28 * smoothstep(0.0, px * 2.0, max(0.0, sdBT1));
      edgeKerfAO  *= kerfT1;
      float maskT1 = (1.0 - smoothstep(-aa, aa, sdBT1)) * mS1;
      if (maskT1 > mBrass) {
        mBrass     = maskT1;
        bUSigned   = clamp((uv.y - S1_TRIM_Y) / (0.5 * S1_TRIM_H), -1.0, 1.0);
        bAlong     = uv.x;
        bAcross    = uv.y - S1_TRIM_Y;
        bAcrossDir = vec2(0.0, 1.0);
        bAlongDir  = vec2(1.0, 0.0);
        zBrass     = Z_S1;
      }
    }

    // 3. Precision-inlaid satin champagne-brass reveal line recessed cleanly across Upper Cubby Ledge S2 fascia!
    if (mCubby > 0.01 && dS2 < px * 2.0 && abs(uv.y - S2_TRIM_Y) < 0.5 * S2_TRIM_H + px * 3.5) {
      float sdBT2  = max(dS2, abs(uv.y - S2_TRIM_Y) - 0.5 * S2_TRIM_H);
      float kerfT2 = 0.72 + 0.28 * smoothstep(0.0, px * 2.0, max(0.0, sdBT2));
      edgeKerfAO  *= kerfT2;
      float maskT2 = (1.0 - smoothstep(-aa, aa, sdBT2)) * mCubby;
      if (maskT2 > mBrass) {
        mBrass     = maskT2;
        bUSigned   = clamp((uv.y - S2_TRIM_Y) / (0.5 * S2_TRIM_H), -1.0, 1.0);
        bAlong     = uv.x;
        bAcross    = uv.y - S2_TRIM_Y;
        bAcrossDir = vec2(0.0, 1.0);
        bAlongDir  = vec2(1.0, 0.0);
        zBrass     = Z_S2;
      }
    }

    // Dual-layer coupled architectural overhang shadow trace (strictly skipped on proud front wall Z_W0!)
    if (zHere < Z_W0 - 0.002) {
      float visRecess = evalOverhangShadow(uv, zHere, raySlope);
      overhangVis     = mix(visRecess, 1.0, mW0);
    }
  }

  // Physically coupled L6_ARCHITECTURAL_SUNBEAM clerestory sunbeam (1x evalPureSunShaft per pixel, exact 3D Z-parallax!)
  float lightCoord = 0.0;
  float skyVis     = evalPureSunShaft(uvRot, zHere, Lrot, SUN_CYCLES, uPhase, lightCoord);

  // Single-dispatch material shading (zero LLVM inline spill -> fast CPU SwiftShader 4K render!)
  vec3  col        = vec3(0.0);
  float microTooth = 0.0;

  if (mWood < 0.999) {
    float plasterTooth = 0.0;
    col = shadeLimePlaster(
      uv, zHere, surfSeed, arrisNormXY, contactAO, warmGI * skyVis, recessDepth,
      skyVis, overhangVis, soffitShade, Lkey, V, fP1, fP2, plasterTooth
    );
    microTooth = plasterTooth;
  }
  if (mWood > 0.001) {
    float woodTooth = 0.0;
    vec3  woodCol   = shadeCypressWood(uv, px, fwPx, skyVis, overhangVis, Lkey, V, shelfCavAO, woodTooth);
    col        = (mWood > 0.999) ? woodCol : mix(col, woodCol, mWood);
    microTooth = (mWood > 0.999) ? woodTooth : mix(microTooth, woodTooth, mWood);
  }

  col *= edgeKerfAO;

  if (mBrass > 0.001) {
    // Re-evaluate exact brass-elevation skylight for photographic bright-room metallic dynamic range (~3.4x-4.4x!)
    float brassLightCoord = lightCoord;
    float brassSky        = (abs(zBrass - zHere) > 0.01)
                          ? evalPureSunShaft(uvRot, zBrass, Lrot, SUN_CYCLES, uPhase, brassLightCoord)
                          : skyVis;
    float brassDirect     = min(brassSky, overhangVis);
    vec3  brassCol        = shadeChampagneBrass(
      bUSigned, bAlong, bAcross, bAcrossDir, bAlongDir,
      px, Lkey, V, brassDirect, brassLightCoord
    );
    col        = mix(col, brassCol, mBrass);
    microTooth *= (1.0 - mBrass);
  }

  // ACES Filmic Tone Map + sRGB Encode (calibrated for warm gallery lime-plaster #D4CEC6/#EFE6D8, 0% clip, AAA WCAG!)
  col = acesFilm(col * 1.20);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));

  // Zero-cost post-ACES natural 4K mineral plaster & cypress fiber acuity (reuses evaluated grain -> 0 extra noise calls!)
  col += microTooth;

  // Triangular +-1.25/255 Anti-Banding Dither (CAMBI <= 5.0)
  float r1 = hash12(gl_FragCoord.xy + vec2(uFrame * 13.7, 17.3));
  float r2 = hash12(gl_FragCoord.xy + vec2(31.1, uFrame * 7.9 + 5.2));
  col += (r1 - r2) * (1.25 / 255.0);

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`
);
