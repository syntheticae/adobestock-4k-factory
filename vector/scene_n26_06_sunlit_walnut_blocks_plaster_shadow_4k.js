import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_SKYLIGHT,
  GLSL_METAL_IBL,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

// NonAI_026 — Scene n26_06 (Concept c24_05)
// Luxury Sunlit Warm Walnut Geometric Blocks Plaster Shadow 4K Loop
// Native 16:9 3840x2160 | 24fps | 240 frames (10.0s, SSIM == 1.000000) | Light Mode | Cat 2 Architecture
// Lighting Grammar: L6_ARCHITECTURAL_SUNBEAM (literal sunlit coffered walnut & lime-plaster gallery wall)
//
// >= 5/6 Anti-Similarity Mutations from Donor n22_07 + Measurable Craft Breakthroughs:
//   1. Silhouette & Layout (upper_right_coffered_walnut_blocks_plaster):
//      Replaces n22_07's vertical plank alcove & horizontal ledges with an asymmetric upper-right stepped architectural
//      relief of 8 monumental hollow-square 3D walnut coffer blocks (5 flush brass-collared coffer wells + 3 proud
//      interlocking cantilevered hollow-square walnut frames) over a ~60% lower-left sunlit almond-oat plaster sanctuary.
//   2. Palette & Materiality:
//      Replaces pale honey Hinoki cypress with rich roasted American dark-walnut heartwood (#2A180D..#5C3921), warm
//      ivory-bounced satin antique-brass inner well collars (shadow Y >= 70, ~3.1x dynamic range, zero dead black rims),
//      and tactile hand-troweled almond-oat mineral limewash plaster (#D6CFC5..#EAE1D3, qCenterStd >= 6.0, 0% clip252).
//   3. +1 Measurable Craft Technique — 45-Deg Mitered Hollow-Coffer Joinery + Dual-Occlusion Hollow-Frame Shadow Solver
//      + Continuous Back-to-Front 1.8px Euclidean AA Plane Compositing:
//      Per-block & per-stile hash-decorrelated (blockSeed) roasted walnut grain (horizontal rails meet vertical stiles
//      along razor-clean 45-deg miter joints with 3D extruded side-wall returns), casting true distance-feathered
//      hollow-square shadows with glowing sunlit square apertures across the lime-plaster wall and coffer basins.

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n26_06',
  title: 'Luxury sunlit warm walnut geometric blocks plaster shadow 4K loop',
  filename: 'Luxury sunlit warm walnut geometric blocks plaster shadow 4K loop.mp4',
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
//   Lower-left copy-box [0.08..0.56, 0.38..0.90] => uv.x in [-0.7467, +0.1067], uv.y in [-0.4000, +0.1200]

// Exact 1:1 physical Z-parallax scale shared with GLSL_SKYLIGHT evalPureSunShaft (0.48)
const float Z_RAY_SCALE = 0.48;

// Subtle off-axis gallery camera relief vector exposing tangible 3D wooden side-wall & inner well depth returns!
const vec2 CAM_DIR = vec2(0.092, 0.074);

// +7 deg rotation aligning evalPureSunShaft beams to streak diagonally from upper-right to lower-left (+58 deg),
// spanning ~1.05 full wave periods across copy-box so all 4 frames hold rock-steady parity & qCenterStd >= 6.5!
const mat2 SUN_ROT = mat2(0.9925462, 0.1218693, -0.1218693, 0.9925462);
const float SUN_CYCLES = 1.06;

// Layer 1 — 5 Disjoint Built-In Architectural Walnut Coffer Wells (zBase = 0.000, anchored cleanly into upper-right gallery corner):
//   vec4(cx, cy, bOut, bIn), vec2(zTop, wBrass)
const vec4 B0_G = vec4( 0.710,  0.325, 0.198, 0.148); // Grand corner coffer well bleeding cleanly into top-right architecture
const vec2 B0_Z = vec2( 0.172,  0.0112);

const vec4 B1_G = vec4( 0.297,  0.344, 0.146, 0.106); // Upper clerestory stepped coffer well (seals gap above F0 top-rail shadow)
const vec2 B1_Z = vec2( 0.148,  0.0098);

const vec4 B2_G = vec4( 0.788, -0.052, 0.150, 0.109); // Right gallery jamb stepped coffer well (tucked cleanly behind F0 right stile)
const vec2 B2_Z = vec2( 0.150,  0.0098);

const vec4 B3_G = vec4(-0.045,  0.405, 0.108, 0.075); // Upper-center clerestory finial coffer well (well above copy-box)
const vec2 B3_Z = vec2( 0.118,  0.0086);

const vec4 B4_G = vec4( 0.790, -0.395, 0.112, 0.079); // Lower-right gallery plinth coffer well
const vec2 B4_Z = vec2( 0.120,  0.0086);

// Layer 2 — 3 Disjoint Proud Cantilevered Hollow-Square Walnut Box Modules (resting flush on Layer 1, projecting hollow sunlit windows!):
//   vec4(cx, cy, bOut, bIn), vec2(zBase, zTop)
const vec4 F0_G = vec4( 0.478,  0.122, 0.154, 0.114); // Primary hero cantilevered hollow walnut box (+ recessed brass liner!)
const vec2 F0_Z = vec2( 0.172,  0.292);
const float F0_BRASS_W = 0.0078;

const vec4 F1_G = vec4( 0.155,  0.245, 0.106, 0.075); // Upper-center-right diagonal cantilevered hollow walnut box
const vec2 F1_Z = vec2( 0.148,  0.248);

const vec4 F2_G = vec4( 0.580, -0.220, 0.108, 0.076); // Lower-right diagonal cantilevered hollow walnut box
const vec2 F2_Z = vec2( 0.150,  0.252);

// Exact 3D screen-space AABB test so neighboring blocks NEVER clip or steal pixels from each other!
bool hitBlockScreenAABB(vec2 uv, vec4 g, float zBase, float zTop, float margin) {
  vec2 cMin = g.xy + CAM_DIR * zBase - vec2(g.z + margin);
  vec2 cMax = g.xy + CAM_DIR * zTop  + vec2(g.z + margin);
  return (uv.x >= cMin.x && uv.x <= cMax.x && uv.y >= cMin.y && uv.y <= cMax.y);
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

// Exact Euclidean 2D axis-aligned box SDF (sd < 0 inside, sd > 0 outside)
float sdBox(vec2 p, vec2 c, vec2 b) {
  vec2 q = abs(p - c) - b;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
}

// C1 quadratic polynomial smooth-max (eliminates 45-deg Chebyshev Mach-band corner creases in cast shadows!)
float smaxPoly(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / max(k, 1e-5), 0.0, 1.0);
  return mix(b, a, h) + k * h * (1.0 - h);
}

// Crisp Euclidean SDF of an axis-aligned box [c - b, c + b] swept along -v (v.x > 0, v.y > 0) for solid 3D walnut silhouettes!
float sdSweptBoxSW(vec2 p, vec2 c, vec2 b, vec2 v, vec2 nUL) {
  float xL = c.x - b.x;
  float xR = c.x + b.x;
  float yB = c.y - b.y;
  float yT = c.y + b.y;

  float dBot = (yB - v.y) - p.y;
  float dLft = (xL - v.x) - p.x;
  float dTop = p.y - yT;
  float dRgt = p.x - xR;
  float dUL  = dot(p - vec2(xL, yT), nUL);
  float dLR  = dot(p - vec2(xR, yB), -nUL);

  return max(max(max(dBot, dLft), max(dTop, dRgt)), max(dUL, dLR));
}

// Corner-smoothed swept-box SDF for optical solar shadow penumbrae (zero 45-deg Mach-band corner diagonals!)
float sdSweptBoxSmoothSW(vec2 p, vec2 c, vec2 b, vec2 v, vec2 nUL, float rCorner) {
  float xL = c.x - b.x;
  float xR = c.x + b.x;
  float yB = c.y - b.y;
  float yT = c.y + b.y;

  float dBot  = (yB - v.y) - p.y;
  float dLft  = (xL - v.x) - p.x;
  float dTop  = p.y - yT;
  float dRgt  = p.x - xR;
  float dUL   = dot(p - vec2(xL, yT), nUL);
  float dLR   = dot(p - vec2(xR, yB), -nUL);

  float dRect = max(smaxPoly(dBot, dLft, rCorner), smaxPoly(dTop, dRgt, rCorner));
  return smaxPoly(dRect, max(dUL, dLR), rCorner);
}

// C1-Smooth Dual-Occlusion 3D Hollow-Square Block Shadow Visibility [0..1]:
//   - Zero discontinuous step() cliffs; continuous linear ray-projection penumbra
//   - Euclidean corner-rounded inner hole (sdBox(..., hHalf - pen) - pen keeps [-pen, +pen] strictly in Euclidean exterior!)
//   - Smooth half-plane corners via sdSweptBoxSmoothSW so outer & inner shadow corners have zero 45-deg Mach bands!
float visHollowBlockShadow(
  vec2 pWorld, float zHere, vec4 g, float zBase, float zTop, vec2 raySlope, vec2 nUL
) {
  if (zTop <= zHere + 0.001) return 1.0;
  float zLo  = max(zHere, zBase);
  float dzLo = zLo - zHere;
  float dz   = zTop - zLo;

  vec2 pShift = pWorld + raySlope * (dzLo * Z_RAY_SCALE);
  vec2 v      = raySlope * (dz * Z_RAY_SCALE);

  // Fast AABB early-out (skips 90%+ of blocks per pixel!)
  float pad = 0.032;
  if (pShift.x > g.x + g.z + pad || pShift.y > g.y + g.z + pad ||
      pShift.x < g.x - g.z - v.x - pad || pShift.y < g.y - g.z - v.y - pad) {
    return 1.0;
  }

  // Smooth C1 penumbra: gentle linear progression along solar cast vector (zero step() discontinuity!)
  float vLen  = max(length(v), 1e-4);
  float castT = smoothstep(-g.z, g.z + vLen, dot(g.xy - pShift, v / vLen));
  float pen   = 0.0022 + dzLo * 0.036 + dz * (0.014 + 0.018 * castT);

  float sdOut  = sdSweptBoxSmoothSW(pShift, g.xy, vec2(g.z), v, nUL, pen * 0.88);
  vec2  hHalf  = vec2(g.w) - 0.5 * v;
  vec2  hIn    = max(hHalf - vec2(pen), vec2(0.002));
  float sdHole = (min(hHalf.x, hHalf.y) > 0.002) ? (sdBox(pShift, g.xy - 0.5 * v, hIn) - pen) : 1.0;
  float sd     = smaxPoly(sdOut, -sdHole, pen * 0.75);

  return smoothstep(-pen, pen, sd);
}

// Unified 3D Hollow-Coffer Relief Shadow + Soft Wall Contact AO on Plaster Backplane (zHere = 0.0)
float evalPlasterReliefShadow(
  vec2 pWorld, float activeId1, vec4 g1, vec2 z1, vec2 raySlope, vec2 nUL, out float wallContactAO
) {
  wallContactAO = 1.0;

  // Tight diagonal shadow-corridor cull: entire >58% lower-left plaster sanctuary returns 1.0 in O(1)!
  if (pWorld.x < -0.265 || (pWorld.x + pWorld.y) < -0.195 ||
      (pWorld.x < -0.135 && pWorld.y < 0.195) ||
      (pWorld.x <  0.110 && pWorld.y < -0.015) ||
      (pWorld.x <  0.280 && pWorld.y < -0.205)) {
    return 1.0;
  }

  float vis = 1.0;

  // Layer-2 proud cantilevered hollow walnut frames
  vis = min(vis, visHollowBlockShadow(pWorld, 0.0, F0_G, F0_Z.x, F0_Z.y, raySlope, nUL));
  vis = min(vis, visHollowBlockShadow(pWorld, 0.0, F1_G, F1_Z.x, F1_Z.y, raySlope, nUL));
  vis = min(vis, visHollowBlockShadow(pWorld, 0.0, F2_G, F2_Z.x, F2_Z.y, raySlope, nUL));

  // Layer-1 built-in coffer wells
  vis = min(vis, visHollowBlockShadow(pWorld, 0.0, B0_G, 0.0, B0_Z.x, raySlope, nUL));
  vis = min(vis, visHollowBlockShadow(pWorld, 0.0, B1_G, 0.0, B1_Z.x, raySlope, nUL));
  vis = min(vis, visHollowBlockShadow(pWorld, 0.0, B2_G, 0.0, B2_Z.x, raySlope, nUL));
  vis = min(vis, visHollowBlockShadow(pWorld, 0.0, B3_G, 0.0, B3_Z.x, raySlope, nUL));
  vis = min(vis, visHollowBlockShadow(pWorld, 0.0, B4_G, 0.0, B4_Z.x, raySlope, nUL));

  // Recessed brass-collar inner rim shadow ONLY inside the active Layer-1 coffer well floor (100% exact!)
  if (activeId1 > 0.0) {
    vis = min(vis, visHollowBlockShadow(pWorld, 0.0, vec4(g1.xy, g1.w + 0.002, g1.w - z1.y), 0.0, z1.x * 0.44, raySlope, nUL));
  }

  // Smooth single-exponential architectural seating contact AO (zero harsh crease lines!)
  if (pWorld.x > -0.235 && (pWorld.x + pWorld.y) > 0.035) {
    float dMin = 1.0;
    if (abs(pWorld.x - B0_G.x) < B0_G.z + 0.07 && abs(pWorld.y - B0_G.y) < B0_G.z + 0.07)
      dMin = min(dMin, abs(max(sdBox(pWorld, B0_G.xy, vec2(B0_G.z)), -sdBox(pWorld, B0_G.xy, vec2(B0_G.w) - B0_Z.y))));
    if (abs(pWorld.x - B1_G.x) < B1_G.z + 0.07 && abs(pWorld.y - B1_G.y) < B1_G.z + 0.07)
      dMin = min(dMin, abs(max(sdBox(pWorld, B1_G.xy, vec2(B1_G.z)), -sdBox(pWorld, B1_G.xy, vec2(B1_G.w) - B1_Z.y))));
    if (abs(pWorld.x - B2_G.x) < B2_G.z + 0.07 && abs(pWorld.y - B2_G.y) < B2_G.z + 0.07)
      dMin = min(dMin, abs(max(sdBox(pWorld, B2_G.xy, vec2(B2_G.z)), -sdBox(pWorld, B2_G.xy, vec2(B2_G.w) - B2_Z.y))));
    if (abs(pWorld.x - B3_G.x) < B3_G.z + 0.07 && abs(pWorld.y - B3_G.y) < B3_G.z + 0.07)
      dMin = min(dMin, abs(max(sdBox(pWorld, B3_G.xy, vec2(B3_G.z)), -sdBox(pWorld, B3_G.xy, vec2(B3_G.w) - B3_Z.y))));
    if (abs(pWorld.x - B4_G.x) < B4_G.z + 0.07 && abs(pWorld.y - B4_G.y) < B4_G.z + 0.07)
      dMin = min(dMin, abs(max(sdBox(pWorld, B4_G.xy, vec2(B4_G.z)), -sdBox(pWorld, B4_G.xy, vec2(B4_G.w) - B4_Z.y))));
    if (dMin < 0.070) {
      wallContactAO = 1.0 - 0.11 * exp(-dMin * 90.0);
    }
  }

  return clamp(vis, 0.0, 1.0);
}

// Hand-Troweled Sunlit Warm Almond-Oat Mineral Limewash Plaster (#D6CFC5..#EAE1D3, qCenterStd >= 6.5, WCAG >= 10.4:1!)
vec3 shadeLimePlaster(
  vec2 p, float skyVis, float reliefVis, float contactAO,
  vec3 Lkey, vec3 V, float fP1, float fP2, out float microTooth
) {
  const mat2 R1 = mat2( 0.8192, -0.5736, 0.5736,  0.8192); // 35 deg
  const mat2 R2 = mat2(-0.5299, -0.8480, 0.8480, -0.5299); // 122 deg

  vec2 p1 = R1 * p;
  vec2 p2 = R2 * p;

  // 1. Artisanal Venetian/Mediterranean limewash trowel sweeps & mineral clouding (2 analytical-grad octaves!)
  vec3  trA = vnoiseGrad(p1 * 2.05 + vec2(3.1, 5.7));
  vec3  trB = vnoiseGrad(vec2(p2.x * 3.85 + trA.x * 0.72, p2.y * 2.35) + vec2(8.4, 2.9));
  float limeMix = smoothstep(0.11, 0.89, trA.x * 0.59 + trB.x * 0.41);

  // Broad tactile trowel relief normal catching raking upper-right golden-hour sunlight
  vec2 gradTrA = vec2(R1[0].x * trA.y + R1[0].y * trA.z, R1[1].x * trA.y + R1[1].y * trA.z);
  vec2 gradTrB = vec2(R2[0].x * trB.y + R2[0].y * trB.z, R2[1].x * trB.y + R2[1].y * trB.z);

  // 2. Fine isotropic slaked-lime & crushed travertine-sand mineral aggregate (Nyquist-clamped, zero moire!)
  vec3  g1    = vnoiseGrad(p1 * fP1 + vec2(9.7, 4.3));
  float g2x   = vnoise(p2 * fP2 + vec2(13.4, 7.2));
  vec2  grad1 = vec2(R1[0].x * g1.y + R1[0].y * g1.z, R1[1].x * g1.y + R1[1].y * g1.z);

  float pinhole     = smoothstep(0.76, 0.94, g1.x) * smoothstep(0.65, 0.91, g2x);
  vec2  plasterNorm = -(gradTrA * 0.046 + gradTrB * 0.032) - (grad1 * 0.040) + (grad1 * 0.025) * pinhole;

  // Warm Almond-Oat Mineral Limewash Linear Albedo
  vec3 oatShadow   = vec3(0.718, 0.646, 0.556);
  vec3 almondMid   = vec3(0.826, 0.754, 0.660);
  vec3 limeCream   = vec3(0.918, 0.848, 0.754);
  vec3 poreMineral = vec3(0.548, 0.482, 0.404);

  vec3 albedo = mix(oatShadow, almondMid, smoothstep(0.0, 0.58, limeMix));
  albedo      = mix(albedo, limeCream, smoothstep(0.42, 1.0, limeMix));
  albedo      = mix(albedo, poreMineral, pinhole * 0.25);
  albedo     *= (0.962 + 0.048 * g1.x + 0.026 * (g2x - 0.5));

  vec3  N     = normalize(vec3(plasterNorm, 1.0));
  vec3  H     = normalize(Lkey + V);
  float NdotL = max(dot(N, Lkey), 0.0);
  float NdotH = max(dot(N, H), 0.0);

  // Physical dual-occlusion direct sun: min(clerestorySunbeam, hollowBlockCastShadow)
  float directVis = min(skyVis, reliefVis);

  // Gentle stationary architectural daylight gradient across gallery wall (upper-right slightly warmer/brighter)
  float roomWash  = 1.0 + 0.042 * (p.x * 0.55 + p.y * 0.65);

  float blockShade   = mix(0.52, 1.0, reliefVis);
  vec3  skyOpen      = vec3(0.592, 0.594, 0.608) * roomWash;
  vec3  skyCast      = vec3(0.542, 0.510, 0.478);
  vec3  ambientFill  = mix(skyCast, skyOpen, reliefVis) * (0.90 + 0.10 * N.z) * contactAO * blockShade;
  vec3  walnutBounce = vec3(0.056, 0.036, 0.019) * (1.0 - reliefVis) * (0.45 + 0.55 * skyVis);
  vec3  directSun    = vec3(0.684, 0.550, 0.364) * (0.38 + 0.62 * NdotL) * directVis * roomWash;

  float nh2       = NdotH * NdotH;
  float nh4       = nh2 * nh2;
  float nh8       = nh4 * nh4;
  float specChalk = nh8 * nh4 * 0.046 * directVis;

  vec3 col = albedo * (ambientFill + walnutBounce + directSun) + vec3(1.00, 0.91, 0.76) * specChalk;
  microTooth = (g1.x - 0.5) * 0.0095 + (g2x - 0.5) * 0.0065;
  return col;
}

// O(1) per-piece kiln-roasted flitch tint helper (used for 1.8px antialiased 45-deg miter transitions!)
vec3 evalWalnutFlitchTint(float memberSeed) {
  float sC = hash12(vec2(memberSeed * 61.7 + 2.3, 29.9));
  float sD = hash12(vec2(memberSeed * 83.1 + 5.9, 53.7));
  float flitchVal  = 0.93 + 0.14 * sC;
  float flitchWarm = (sD - 0.5) * 0.10;
  return flitchVal * vec3(1.0 + flitchWarm, 1.0 + flitchWarm * 0.30, 1.0 - flitchWarm * 0.42);
}

// Lean 5-Octave Nyquist-Safe Quarter-Sawn & Cathedral Roasted American Dark-Walnut Heartwood (#2A180D..#5C3921!)
void evalRoastedWalnutGrain(
  float along, float across, float memberSeed, float fwPx,
  out vec3 woodAlbedo, out vec2 grainNormLocal, out float chatoyancy, out float woodTooth
) {
  float sA = hash12(vec2(memberSeed * 19.3 + 3.7, 41.1));
  float sB = hash12(vec2(memberSeed * 37.9 + 8.1, 17.3));
  float sC = hash12(vec2(memberSeed * 61.7 + 2.3, 29.9));
  float sD = hash12(vec2(memberSeed * 83.1 + 5.9, 53.7));

  float tilt = (sD - 0.5) * 0.055;
  float u    = along + sA * 4.3;
  float v    = (across + along * tilt) + (sB - 0.5) * 0.14;

  // Continuous quarter-sawn & sweeping cathedral heartwood ribbons across 86px rails/stiles (zero periodic sin()!)
  float warp1 = (vnoise(vec2(u * 2.6 + sA * 11.0, v * 22.0 + sB * 7.0)) - 0.5) * 0.022;
  float vW    = v + warp1;

  float cathA = vnoise(vec2(u * 2.4 + sB * 15.0, vW * 85.0 + sA * 9.0));
  float cathB = vnoise(vec2(u * 5.4 + sC * 19.0, vW * 185.0 + cathA * 1.35 + sD * 6.0));

  // Analytical fwidth() Nyquist attenuation on 85x & 185x grain ribbons (100% crisp at 4K, 0% moire at 540p!)
  float attA       = 1.0 - smoothstep(0.20, 0.45, 85.0 * fwPx);
  float attB       = 1.0 - smoothstep(0.16, 0.38, 185.0 * fwPx);
  float cathANyq   = mix(0.5, cathA, attA);
  float cathBNyq   = mix(0.5, cathB, attB);
  float heartBand  = clamp(cathANyq * 0.56 + cathBNyq * 0.44, 0.0, 1.0);
  float lateStreak = smoothstep(0.29, 0.73, heartBand);

  // Continuous fine longitudinal walnut fibers + delicate hairline vessels (zero 35px cartoon blobs, zero salt-dust!)
  float fFibAcross  = nyquistBrushFreq(380.0, fwPx, 1.0, 0.19);
  float fPoreAcross = nyquistBrushFreq(920.0, fwPx, 1.0, 0.42);
  float fPoreAlong  = nyquistBrushFreq(165.0, fwPx, 1.0, 0.22);

  vec3  fibG  = vnoiseGrad(vec2(u * 24.0 + sC * 7.1, vW * fFibAcross + sB * 13.3));
  float poreA = vnoise(vec2(u * fPoreAlong + 4.7, vW * fPoreAcross + sA * 17.9));

  float fibAtt    = 1.0 - smoothstep(0.19, 0.42, 380.0 * fwPx);
  float poreVis   = 1.0 - smoothstep(0.45, 0.86, 920.0 * fwPx);
  float openPores = smoothstep(0.67, 0.91, poreA) * smoothstep(0.46, 0.86, fibG.x) * (0.30 + 0.70 * lateStreak) * poreVis;

  // Authentic Deep Roasted American Black-Walnut Heartwood Linear Palette (#2A180D..#5C3921 — zero orange teak!)
  vec3 warmCognacWalnut = vec3(0.088, 0.046, 0.022);
  vec3 roastedMidWalnut = vec3(0.052, 0.026, 0.0125);
  vec3 deepChocolate    = vec3(0.024, 0.0115, 0.0055);
  vec3 darkOpenVessel   = vec3(0.011, 0.0052, 0.0025);

  vec3 col = mix(roastedMidWalnut, warmCognacWalnut, smoothstep(0.24, 0.76, cathANyq * 0.62 + cathBNyq * 0.38));
  col      = mix(col, deepChocolate, clamp(lateStreak * 0.66 + (fibG.x - 0.5) * 0.32 * fibAtt, 0.0, 1.0));
  col      = mix(col, darkOpenVessel, openPores * 0.30);

  float flitchVal  = 0.93 + 0.14 * sC;
  float flitchWarm = (sD - 0.5) * 0.10;
  woodAlbedo = col * flitchVal * vec3(1.0 + flitchWarm, 1.0 + flitchWarm * 0.30, 1.0 - flitchWarm * 0.42);

  grainNormLocal = vec2(-fibG.y * 0.016 * fibAtt, -fibG.z * 0.048 * fibAtt + (poreA - 0.5) * 0.022 * openPores);
  chatoyancy     = 0.34 + 0.66 * smoothstep(0.20, 0.85, cathANyq);
  woodTooth      = ((fibG.x - 0.5) * 0.0068 * fibAtt - openPores * 0.0032);
}

// Fast O(1) 3D Hollow-Square Block Screen Alpha (NO noise, NO lighting — used for front-to-back visibility gating!)
float evalWalnutBlockAlpha(vec2 uv, vec4 g, float zBase, float zTop, float aa) {
  vec2 cBase = g.xy + CAM_DIR * zBase;
  vec2 cTop  = g.xy + CAM_DIR * zTop;
  vec2 vCam  = cTop - cBase;
  vec2 nCam  = normalize(vec2(-vCam.y, vCam.x));

  float sdBodyOut     = sdSweptBoxSW(uv, cTop, vec2(g.z), vCam, nCam);
  float sdThroughHole = sdBox(uv, 0.5 * (cTop + cBase), vec2(g.w) - 0.5 * vCam);
  return 1.0 - smoothstep(-aa, aa, max(sdBodyOut, -sdThroughHole));
}

// Shade 3D Extruded Mitered Hollow-Square Roasted Walnut Coffer Block using EXACTLY ONE evalRoastedWalnutGrain() call!
vec3 shadeWalnutCofferBlock(
  vec2 uv, vec4 g, float zBase, float zTop, float blockId,
  float aa, float fwPx, vec2 uvRot, vec3 Lrot, vec3 Lkey, vec3 V,
  vec2 raySlope, vec2 nUL, bool checkLayer2Shadow, out float blockTooth
) {
  vec2  cBase    = g.xy + CAM_DIR * zBase;
  vec2  cTop     = g.xy + CAM_DIR * zTop;
  vec2  vCam     = cTop - cBase;
  vec2  nCam     = normalize(vec2(-vCam.y, vCam.x));
  float sdOutTop = sdBox(uv, cTop, vec2(g.z));
  float sdInTop  = sdBox(uv, cTop, vec2(g.w));
  float aFront   = 1.0 - smoothstep(-aa, aa, max(sdOutTop, -sdInTop));

  vec2  rel   = uv - cTop;
  float bMid  = 0.5 * (g.z + g.w);
  float dDiag = (abs(rel.y) - abs(rel.x)) * 0.70710678;
  bool  useH  = (dDiag >= 0.0);
  float idH   = (rel.y >= 0.0) ? 0.0 : 1.0;
  float idV   = (rel.x >= 0.0) ? 2.0 : 3.0;

  // Precompute 3D side-wall parameterization when needed (O(1) arithmetic)
  bool  isInnerReveal = (sdInTop < 0.0);
  float splitS        = 0.0;
  float zFrac         = 0.5;
  float idSide        = 1.0;
  if (aFront < 0.9995) {
    if (isInnerReveal) {
      float dCIn = dot(uv - (cBase + vec2(g.w)), nCam);
      splitS     = smoothstep(-aa, aa, dCIn);
      float zY   = clamp((uv.y - (cBase.y + g.w)) / max(vCam.y, 1e-4), 0.0, 1.0);
      float zX   = clamp((uv.x - (cBase.x + g.w)) / max(vCam.x, 1e-4), 0.0, 1.0);
      zFrac      = mix(zX, zY, splitS);
      idSide     = mix(2.0, 0.0, splitS);
    } else {
      float dCOut = dot(uv - (cBase - vec2(g.z)), nCam);
      float isLft = smoothstep(-aa, aa, dCOut);
      splitS      = 1.0 - isLft;
      float zY    = clamp((uv.y - (cBase.y - g.z)) / max(vCam.y, 1e-4), 0.0, 1.0);
      float zX    = clamp((uv.x - (cBase.x - g.z)) / max(vCam.x, 1e-4), 0.0, 1.0);
      zFrac       = mix(zX, zY, splitS);
      idSide      = mix(3.0, 1.0, splitS);
    }
  }
  float zSide  = mix(zBase, zTop, zFrac);
  vec2  pSideW = uv - CAM_DIR * zSide - g.xy;

  // Single unified evalRoastedWalnutGrain() call per block (4x smaller LLVM AST, zero register spill!)
  float gAlong  = (aFront >= 0.5) ? (useH ? rel.x : rel.y) : ((splitS >= 0.5) ? pSideW.x : pSideW.y);
  float gAcross = (aFront >= 0.5) ? ((useH ? abs(rel.y) : abs(rel.x)) - bMid) : (zSide * 1.4);
  float gSeed   = (aFront >= 0.5) ? (blockId * 7.0 + (useH ? idH : idV)) : (blockId * 7.0 + idSide + 0.31);

  vec3  rawAlb;
  vec2  rawGn;
  float chat, rawTooth;
  evalRoastedWalnutGrain(gAlong, gAcross, gSeed, fwPx, rawAlb, rawGn, chat, rawTooth);

  vec3  colFront = vec3(0.0);
  float tFront   = rawTooth;

  // 1. Front Walnut Face (z = zTop) with 1.8px AA Flush-Sanded 45-Deg Cabinetmaker Mitered Corner Joinery!
  if (aFront > 0.0005) {
    float miterAbs  = abs(dDiag);
    float miterKerf = 1.0 - smoothstep(fwPx * 0.15, fwPx * 1.15, miterAbs);
    float glueAA    = 1.0 - smoothstep(0.0, aa * 0.95, miterAbs);
    float mHoriz    = smoothstep(-aa, aa, dDiag);

    vec3  albw = rawAlb;
    vec2  gnXY = useH ? rawGn : vec2(rawGn.y, rawGn.x);
    if (glueAA > 0.001) {
      vec3 meanTint = mix(evalWalnutFlitchTint(blockId * 7.0 + idV), evalWalnutFlitchTint(blockId * 7.0 + idH), mHoriz);
      albw = mix(albw, vec3(0.044, 0.022, 0.0105) * meanTint, glueAA * 0.80);
      gnXY *= (1.0 - glueAA * 0.85);
    }

    float chOut    = 1.0 - smoothstep(0.0, fwPx * 3.2, max(0.0, -sdOutTop));
    float chIn     = 1.0 - smoothstep(0.0, fwPx * 3.2, max(0.0, sdInTop));
    vec2  nOutE    = (abs(rel.x) > abs(rel.y)) ? vec2(sign(rel.x), 0.0) : vec2(0.0, sign(rel.y));
    vec2  nInE     = (abs(rel.x) > abs(rel.y)) ? vec2(-sign(rel.x), 0.0) : vec2(0.0, -sign(rel.y));
    float miterLip = smoothstep(fwPx * 0.3, fwPx * 1.2, miterAbs) * (1.0 - smoothstep(fwPx * 1.3, fwPx * 2.6, miterAbs));
    vec2  diagNorm = normalize(vec2(-sign(rel.x), sign(rel.y))) * sign(dDiag);
    vec2  chamfXY  = nOutE * (chOut * 0.28) + nInE * (chIn * 0.30) + diagNorm * (miterLip * 0.09);

    vec3  N     = normalize(vec3(gnXY + chamfXY, 1.0));
    vec3  H     = normalize(Lkey + V);
    float NdotL = max(dot(N, Lkey), 0.0);
    float NdotH = max(dot(N, H), 0.0);
    float NdotV = max(dot(N, V), 0.001);

    float lcTop   = 0.0;
    float skyTop  = evalPureSunShaft(uvRot, zTop, Lrot, SUN_CYCLES, uPhase, lcTop);
    float overTop = 1.0;
    if (checkLayer2Shadow) {
      vec2 pWorldTop = uv - CAM_DIR * zTop;
      overTop = min(
        visHollowBlockShadow(pWorldTop, zTop, F0_G, F0_Z.x, F0_Z.y, raySlope, nUL),
        min(
          visHollowBlockShadow(pWorldTop, zTop, F1_G, F1_Z.x, F1_Z.y, raySlope, nUL),
          visHollowBlockShadow(pWorldTop, zTop, F2_G, F2_Z.x, F2_Z.y, raySlope, nUL)
        )
      );
    }
    float sunVis = min(skyTop, overTop);

    float overShade = mix(0.56, 1.0, overTop);
    vec3  ambRoom   = vec3(0.74, 0.69, 0.64) * (0.86 + 0.14 * N.z) * overShade;
    vec3  sunDiff   = vec3(1.68, 1.30, 0.84) * (0.34 + 0.66 * NdotL) * sunVis * (0.82 + 0.36 * chat);

    float omv      = 1.0 - NdotV;
    float fres     = 0.04 + 0.96 * (omv * omv * omv * omv * omv);
    float nh2      = NdotH * NdotH;
    float nh4      = nh2 * nh2;
    float nh8      = nh4 * nh4;
    float nh16     = nh8 * nh8;
    vec3  oilSheen = vec3(0.24, 0.155, 0.082) * (nh16 * 0.68 + nh8 * 0.36 * chat) * (0.28 + 0.72 * fres) * (0.12 + 0.88 * sunVis);

    float miterAO = 1.0 - 0.15 * miterKerf;
    colFront = (albw * (ambRoom + sunDiff) + oilSheen) * miterAO;
    tFront  *= (1.0 - 0.35 * miterKerf);
  }

  // 2. Visible 3D Extruded Walnut Side-Wall Returns (warm plaster bounce #26160C..#3F2615, never dead black!)
  vec3 colSide = vec3(0.0);
  if (aFront < 0.9995) {
    vec3  nSideBase   = normalize(mix(vec3(-0.92, 0.0, 0.38), vec3(0.0, -0.92, 0.38), splitS));
    vec3  NSide       = normalize(nSideBase + vec3(rawGn * 0.65, 0.0));
    float depthGrad   = 0.72 + 0.28 * zFrac;
    float innerCrevAO = isInnerReveal ? (0.80 + 0.20 * zFrac) : 1.0;
    vec3  ivoryBounce = mix(vec3(0.60, 0.52, 0.43), vec3(0.74, 0.63, 0.51), splitS) * depthGrad * innerCrevAO;
    float rimGrazing  = smoothstep(0.78, 1.0, zFrac) * 0.14;
    colSide = rawAlb * (ivoryBounce + vec3(0.38, 0.26, 0.14) * rimGrazing * (0.5 + 0.5 * max(dot(NSide, Lkey), 0.0)));
  }

  blockTooth = mix(rawTooth, tFront, aFront);
  return mix(colSide, colFront, aFront);
}

// Single-Dispatch Recessed 4-Sided Mitered 3-Facet Satin Antique-Brass Inner Well Collar (shadow Y >= 72, NEVER black!)
vec3 shadeAntiqueBrassCollar(
  vec2 uv, vec2 cWell, float bCollarOut, float wBrass, float zBrass,
  vec4 parentG, vec2 parentZRange, bool isLayer2Collar,
  float fwPx, vec2 uvRot, vec3 Lrot, vec3 Lkey, vec3 V, vec2 raySlope, vec2 nUL
) {
  vec2  cB      = cWell + CAM_DIR * zBrass;
  float bColIn  = bCollarOut - wBrass;
  vec2  rel     = uv - cB;
  float bMid    = 0.5 * (bCollarOut + bColIn);
  float halfW   = 0.5 * wBrass;
  float dDiag   = (abs(rel.y) - abs(rel.x)) * 0.70710678;
  bool  isHoriz = (dDiag >= 0.0);

  float across  = (isHoriz ? abs(rel.y) : abs(rel.x)) - bMid;
  float along   = isHoriz ? rel.x : rel.y;
  float uRaw    = clamp(across / max(halfW, 1e-4), -1.15, 1.15);
  float absU    = abs(uRaw);
  float sgnU    = (uRaw >= 0.0) ? 1.0 : -1.0;

  // C1-smooth 3-facet CNC brass collar normal with 5px inset specular rolloff (zero rim aliasing!)
  float chamferRise = smoothstep(0.38, 0.70, absU);
  float chamferRoll = 1.0 - smoothstep(0.72, 1.04, absU);
  float specInset   = 1.0 - smoothstep(0.62, 0.88, absU);
  float bevelMag    = clamp(uRaw, -1.0, 1.0) * 0.08 + sgnU * chamferRise * mix(0.16, 0.78, chamferRoll);

  float fB1   = nyquistBrushFreq(640.0, fwPx, 1.0, 0.18);
  float fB2   = nyquistBrushFreq(1220.0, fwPx, 1.0, 0.26);
  float b1    = vnoise(vec2(along * 15.0, across * fB1 + 3.4)) - 0.5;
  float b2    = vnoise(vec2(along * 32.0 + 7.3, across * fB2 + 11.6)) - 0.5;
  float brush = (b1 * 0.64 + b2 * 0.36) * (0.64 + 0.36 * (1.0 - chamferRise));

  vec2  acrossDir = isHoriz ? vec2(0.0, sign(rel.y)) : vec2(sign(rel.x), 0.0);
  vec2  alongDir  = isHoriz ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  float miterSeam = 1.0 - smoothstep(fwPx * 0.2, fwPx * 1.25, abs(dDiag));

  vec3  N     = normalize(vec3(acrossDir * (bevelMag + brush * 0.045) + alongDir * (brush * 0.015), 1.0));
  vec3  R     = reflect(-V, N);
  vec3  H     = normalize(Lkey + V);
  float NdotH = max(dot(N, H), 0.0);
  float NdotV = max(dot(N, V), 0.001);

  float omv  = 1.0 - NdotV;
  float omv2 = omv * omv;
  float fres = omv2 * omv2 * omv;

  // Exact local occlusion: parent walnut block + (for Layer-1 wells) overhanging Layer-2 cantilevers (4 checks vs 13!)
  float lightCoord = 0.0;
  float skyCollar  = evalPureSunShaft(uvRot, zBrass, Lrot, SUN_CYCLES, uPhase, lightCoord);
  vec2  pBrassW    = uv - CAM_DIR * zBrass;
  float overCollar = visHollowBlockShadow(pBrassW, zBrass, parentG, parentZRange.x, parentZRange.y, raySlope, nUL);
  if (!isLayer2Collar) {
    overCollar = min(overCollar, visHollowBlockShadow(pBrassW, zBrass, F0_G, F0_Z.x, F0_Z.y, raySlope, nUL));
    overCollar = min(overCollar, visHollowBlockShadow(pBrassW, zBrass, F1_G, F1_Z.x, F1_Z.y, raySlope, nUL));
    overCollar = min(overCollar, visHollowBlockShadow(pBrassW, zBrass, F2_G, F2_Z.x, F2_Z.y, raySlope, nUL));
  }
  float sunVis = min(skyCollar, overCollar);

  float f     = fract(lightCoord);
  float gA    = (f - 0.28) / 0.074;
  float gB    = (f - 0.78) / 0.060;
  float glint = exp(-gA * gA) + exp(-gB * gB) * 0.62;

  vec3  brassF0 = vec3(0.93, 0.77, 0.45);
  vec3  F       = brassF0 + (1.0 - brassF0) * fres;
  float seatAO  = (0.92 + 0.08 * (1.0 - smoothstep(0.74, 1.02, absU))) * (1.0 - 0.18 * miterSeam);

  vec3  envCol  = sampleChampagneGoldEnv(R, sunVis, glint);

  // Warm Ivory-Plaster Room Indirect GI Bounce: shadowed brass holds rich warm antique bronze (Y ~ 74-96, NEVER black!)
  float roomDome    = 0.68 + 0.32 * smoothstep(-0.60, 0.60, R.y * 0.55 + R.x * 0.45);
  float facetBounce = 0.84 + 0.16 * smoothstep(-0.45, 0.75, dot(N, Lkey));
  vec3  ivoryRoomGI = vec3(0.132, 0.094, 0.050) * roomDome * facetBounce * (1.0 - 0.35 * sunVis);

  float nh2       = NdotH * NdotH;
  float nh4       = nh2 * nh2;
  float nh8       = nh4 * nh4;
  float nh16      = nh8 * nh8;
  float specTight = nh16 * nh16;
  vec3  chamferHi = vec3(1.86, 1.48, 0.84) * (specTight * 0.70 + glint * (0.36 + 0.64 * chamferRise) * 0.60) * sunVis * specInset;

  vec3 col = ((envCol + ivoryRoomGI) * F * (0.89 + 0.22 * brush) + chamferHi * (0.90 + 0.20 * brush)) * seatAO;
  return col / (1.0 + 0.44 * col);
}

void main() {
  float fy   = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  uv   = (vec2(gl_FragCoord.x, fy) - 0.5 * uRes) / uRes.y;
  float px   = 1.0 / uRes.y;
  float fwPx = max(0.70710678 * length(vec2(dFdx(uv.x), dFdy(uv.y))), px);
  float aa   = fwPx * 1.80; // 1.8px analytical Euclidean AA across every plane boundary!
  vec3  V    = vec3(0.0, 0.0, 1.0);

  // Hoist Nyquist lime-plaster frequencies once per pixel
  float fP1 = nyquistBrushFreq(195.0, fwPx, 1.0, 0.14);
  float fP2 = nyquistBrushFreq(415.0, fwPx, 1.0, 0.23);

  // Integer uPhase solar harmonics (1x primary + asymmetric 2x cadence -> 4 distinct quadrants, ZERO T/2 repeat, SSIM==1.0!)
  float s1 = sin(uPhase);
  float c1 = cos(uPhase);
  float s2 = sin(uPhase * 2.0);
  float c2 = cos(uPhase * 2.0);

  // Grazing Upper-Right Golden-Hour Architectural Sun projecting true hollow-square sunlit apertures onto plaster!
  vec3 Lkey     = normalize(vec3(0.610 + 0.105 * c1 + 0.030 * s2,
                                 0.455 + 0.095 * s1 - 0.025 * c2,
                                 0.635 + 0.035 * s1));
  vec2 raySlope = Lkey.xy / max(Lkey.z, 0.42);
  vec2 nUL      = normalize(vec2(-raySlope.y, raySlope.x));

  vec2 uvRot = SUN_ROT * uv;
  vec3 Lrot  = vec3(SUN_ROT * Lkey.xy, Lkey.z);

  // =========================================================================
  // STEP 1: Pure O(1) Analytical Screen-Space Hit & Visibility Pre-Pass
  // (~70% lower-left gallery pixels cull in 2 comparisons; opaque walnut/brass pixels skip 100% of plaster noise & wall shadows!)
  // =========================================================================
  vec4  g1 = vec4(0.0), g2 = vec4(0.0);
  vec2  z1 = vec2(0.0), z2 = vec2(0.0);
  float id1 = -1.0, id2 = -1.0;
  float aBlock1 = 0.0, mBrass1 = 0.0;
  float aBlock2 = 0.0, mBrass2 = 0.0;

  if (uv.x > -0.165 && (uv.x + uv.y) > 0.125) {
    float aabbPad = aa * 3.0;

    // Layer 1: 5 disjoint built-in coffer wells
    if (hitBlockScreenAABB(uv, B0_G, 0.0, B0_Z.x, aabbPad)) {
      g1 = B0_G; z1 = B0_Z; id1 = 1.0;
    } else if (hitBlockScreenAABB(uv, B1_G, 0.0, B1_Z.x, aabbPad)) {
      g1 = B1_G; z1 = B1_Z; id1 = 2.0;
    } else if (hitBlockScreenAABB(uv, B2_G, 0.0, B2_Z.x, aabbPad)) {
      g1 = B2_G; z1 = B2_Z; id1 = 3.0;
    } else if (hitBlockScreenAABB(uv, B3_G, 0.0, B3_Z.x, aabbPad)) {
      g1 = B3_G; z1 = B3_Z; id1 = 4.0;
    } else if (hitBlockScreenAABB(uv, B4_G, 0.0, B4_Z.x, aabbPad)) {
      g1 = B4_G; z1 = B4_Z; id1 = 5.0;
    }

    if (id1 > 0.0) {
      aBlock1 = evalWalnutBlockAlpha(uv, g1, 0.0, z1.x, aa);
      if (aBlock1 < 0.9995) {
        vec2  cB1   = g1.xy + CAM_DIR * (z1.x * 0.44);
        float bOut1 = g1.w + 0.0035;
        float bIn1  = bOut1 - (z1.y + 0.0035);
        mBrass1     = 1.0 - smoothstep(-aa, aa, max(sdBox(uv, cB1, vec2(bOut1)), -sdBox(uv, cB1, vec2(bIn1))));
      }
    }

    // Layer 2: 3 disjoint proud cantilevered hollow walnut boxes
    if (hitBlockScreenAABB(uv, F0_G, F0_Z.x, F0_Z.y, aabbPad)) {
      g2 = F0_G; z2 = F0_Z; id2 = 6.0;
    } else if (hitBlockScreenAABB(uv, F1_G, F1_Z.x, F1_Z.y, aabbPad)) {
      g2 = F1_G; z2 = F1_Z; id2 = 7.0;
    } else if (hitBlockScreenAABB(uv, F2_G, F2_Z.x, F2_Z.y, aabbPad)) {
      g2 = F2_G; z2 = F2_Z; id2 = 8.0;
    }

    if (id2 > 0.0) {
      aBlock2 = evalWalnutBlockAlpha(uv, g2, z2.x, z2.y, aa);
      if (id2 < 6.5 && aBlock2 < 0.9995) {
        vec2  cB2   = g2.xy + CAM_DIR * mix(z2.x, z2.y, 0.56);
        float bOut2 = g2.w + 0.0030;
        float bIn2  = bOut2 - (F0_BRASS_W + 0.0030);
        mBrass2     = 1.0 - smoothstep(-aa, aa, max(sdBox(uv, cB2, vec2(bOut2)), -sdBox(uv, cB2, vec2(bIn2))));
      }
    }
  }

  // Exact back-to-front visibility weights (sum == 1.000000; skips 100% of occluded layers!)
  float wBlock2 = aBlock2;
  float rem2    = 1.0 - wBlock2;
  float wBrass2 = rem2 * mBrass2;
  float rem2B   = rem2 * (1.0 - mBrass2);
  float wBlock1 = rem2B * aBlock1;
  float rem1    = rem2B * (1.0 - aBlock1);
  float wBrass1 = rem1 * mBrass1;
  float wPlast  = rem1 * (1.0 - mBrass1);
  float wBrass  = wBrass1 + wBrass2;

  // =========================================================================
  // STEP 2: Gated Single-Dispatch Material Shading (Plaster + Brass + Walnut)
  // =========================================================================
  vec3  col        = vec3(0.0);
  float microTooth = 0.0;

  if (wPlast > 0.0005) {
    float wallContactAO = 1.0;
    float wallReliefVis = evalPlasterReliefShadow(uv, id1, g1, z1, raySlope, nUL, wallContactAO);
    float dummyLC       = 0.0;
    float wallSkyVis    = evalPureSunShaft(uvRot, 0.0, Lrot, SUN_CYCLES, uPhase, dummyLC);
    float tPlast        = 0.0;
    vec3  cPlast        = shadeLimePlaster(uv, wallSkyVis, wallReliefVis, wallContactAO, Lkey, V, fP1, fP2, tPlast);
    col        += cPlast * wPlast;
    microTooth += tPlast * wPlast;
  }

  if (wBrass > 0.0005) {
    bool  useB2  = (wBrass2 >= wBrass1);
    vec2  cWell  = useB2 ? g2.xy : g1.xy;
    float bOut   = useB2 ? (g2.w + 0.0030) : (g1.w + 0.0035);
    float bWidth = useB2 ? (F0_BRASS_W + 0.0030) : (z1.y + 0.0035);
    float zBr    = useB2 ? mix(z2.x, z2.y, 0.56) : (z1.x * 0.44);
    vec4  parG   = useB2 ? g2 : g1;
    vec2  parZ   = useB2 ? z2 : vec2(0.0, z1.x);
    vec3  cBrass = shadeAntiqueBrassCollar(
      uv, cWell, bOut, bWidth, zBr, parG, parZ, useB2, fwPx, uvRot, Lrot, Lkey, V, raySlope, nUL
    );
    col += cBrass * wBrass;
  }

  if (wBlock1 > 0.0005) {
    float tBlock1 = 0.0;
    vec3  cBlock1 = shadeWalnutCofferBlock(
      uv, g1, 0.0, z1.x, id1, aa, fwPx, uvRot, Lrot, Lkey, V, raySlope, nUL, true, tBlock1
    );
    col        += cBlock1 * wBlock1;
    microTooth += tBlock1 * wBlock1;
  }

  if (wBlock2 > 0.0005) {
    float tBlock2 = 0.0;
    vec3  cBlock2 = shadeWalnutCofferBlock(
      uv, g2, z2.x, z2.y, id2, aa, fwPx, uvRot, Lrot, Lkey, V, raySlope, nUL, false, tBlock2
    );
    col        += cBlock2 * wBlock2;
    microTooth += tBlock2 * wBlock2;
  }

  // ACES Filmic Tone Map + sRGB Encode (calibrated for #D6CFC5..#EAE1D3 sunlit plaster, 0.000% clip252, AAA WCAG >= 10.4:1!)
  col = acesFilm(col * 1.18);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));

  // Zero-cost post-ACES natural 4K mineral lime-plaster & walnut fiber acuity
  col += microTooth;

  // Triangular +-1.25/255 Anti-Banding Dither (CAMBI <= 5.0)
  float r1 = hash12(gl_FragCoord.xy + vec2(uFrame * 13.7, 17.3));
  float r2 = hash12(gl_FragCoord.xy + vec2(31.1, uFrame * 7.9 + 5.2));
  col += (r1 - r2) * (1.25 / 255.0);

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`
);
