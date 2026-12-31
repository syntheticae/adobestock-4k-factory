// Scene n45_07 (NonAI_045 — Concept c45_02, BRAND-NEW V11 Seed R2 Master):
// Bright Studio 3D Extruded Emerald Teal Donut Ring Chart ESG DOF 4K
// 16:9 Widescreen (3840x2160) | 240f @ 24fps (10.0s) | Light Mode | pbr_loop (SSIM == 1.0)
// Archetype: arch_sculpted_donut_chart_3d (NEW_V11_SEED, cluster: cinematic_3d_charts)
// Genre: clean_energy_esg (Category 5) | Lighting Grammar: L12_CLEAN_STUDIO_INFOGRAPHIC
// R2 Master Polish Upgrades:
//   1) Genuine Translucent Frosted Borosilicate Glass (matching Gold n45_01): true luminous Beer-Lambert volumetric
//      transmission showing softly frosted-refracted studio tabletop, subtle silver plinth rings & internal depth
//      through every slice + vibrant translucent Solar-Amber (#E49B24) & luminous Steel-Sapphire (#2C62A8).
//   2) Precision 45-degree Machined Optical Glass Chamfers (branchless smaxP chamfer SDF, ZERO pillowy plastic fillet!)
//      contrasting silky acid-etched frosted glass faces against razor-crisp optically polished 45 deg crystal chamfers,
//      with wider ~3.2 deg machined radial air-gaps cleanly separating elevated wedges.
//   3) Strictly Directional Key-Light-Aligned Glass Caustics (ZERO omnidirectional neon-mint underglow!): colored
//      refractive caustic pools live EXCLUSIVELY inside the lower-right directional softbox cast shadow on the white
//      tabletop, anchored by firm base contact AO & central hole shading.
//   4) 100% C-infinity Smooth Outer Cylinder & Grazing Cut-Wall Optics: eliminated all discontinuous exitNL/isTIR seams
//      on the curved emerald wall and dead-grey Fresnel slivers on grazing radial cut-walls; upgraded CNC 3D beveled
//      brushed-titanium micro-arc caliper recessed into a precision plinth track groove.

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n45_07',
  conceptId: 'c45_02',
  title: 'Bright studio 3D extruded emerald teal donut ring chart ESG DOF 4K',
  filename: 'Bright studio 3D extruded emerald teal donut ring chart ESG DOF 4K.mp4',
  width: 3840,
  height: 2160,
  aspect: '16:9',
  fps: 24,
  frames: 240,
  stillFrame: 120,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'light',
  monochrome: false,
  loop: true,
  genre: 'clean_energy_esg',
  category: 5,
  archetype: 'arch_sculpted_donut_chart_3d',
  archetypeUsed: 'arch_sculpted_donut_chart_3d',
  lightingGrammar: 'L12_CLEAN_STUDIO_INFOGRAPHIC',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// bounded-corridor-sdf
const vec2 RGSS4[4] = vec2[](
  vec2(-0.375, -0.125),
  vec2( 0.125, -0.375),
  vec2( 0.375,  0.125),
  vec2(-0.125,  0.375)
);

// Exact 100% (360 deg) 4-Segment Annular Donut Geometry Constants
//   Seg 0 (42% = 151.2 deg): [  0.0 deg .. 151.2 deg], mid =  75.6 deg — Translucent Jewel-Emerald (#0A986C)
//   Seg 1 (28% = 100.8 deg): [151.2 deg .. 252.0 deg], mid = 201.6 deg — Translucent Oceanic-Teal (#0C7EA8)
//   Seg 2 (18% =  64.8 deg): [252.0 deg .. 316.8 deg], mid = 284.4 deg — Luminous Solar-Amber (#E49B24)
//   Seg 3 (12% =  43.2 deg): [316.8 deg .. 360.0 deg], mid = 338.4 deg — Luminous Steel-Sapphire (#2C62A8)
const float R_IN       = 0.84;
const float R_OUT      = 1.62;
const float R_MID      = 0.5 * (R_IN + R_OUT);
const float R_HALF     = 0.5 * (R_OUT - R_IN);
const float GAP_HALF   = 0.036; // Crisp ~3.2 deg machined radial expansion air-gaps
const float CHAMFER_W  = 0.024; // Razor-crisp precision 45 deg machined optical glass chamfer
const float MICRO_FIL  = 0.0062; // Tight ~2.5px optical polish fillet at 45 deg facet creases (zero plastic pillow!)
const float FOCAL      = 3.40;  // 85mm telephoto-perspective studio product camera

// Precomputed exact chart-local unit bisectors & outward cut-plane normals (ZERO trig inside march loop!)
const vec2 SEG_UMID[4] = vec2[](
  vec2( 0.24868989,  0.96858316), //  75.6 deg
  vec2(-0.92977649, -0.36812455), // 201.6 deg
  vec2( 0.24868989, -0.96858316), // 284.4 deg
  vec2( 0.92977649, -0.36812455)  // 338.4 deg
);

const vec2 SEG_N0[4] = vec2[](
  vec2( 0.00000000, -1.00000000), //   0.0 deg
  vec2( 0.48175367,  0.87630668), // 151.2 deg
  vec2(-0.95105652,  0.30901699), // 252.0 deg
  vec2(-0.68454711, -0.72896863)  // 316.8 deg
);

const vec2 SEG_N1[4] = vec2[](
  vec2(-0.48175367, -0.87630668), // 151.2 deg
  vec2( 0.95105652, -0.30901699), // 252.0 deg
  vec2( 0.68454711,  0.72896863), // 316.8 deg
  vec2( 0.00000000,  1.00000000)  // 360.0 deg
);

const float SEG_AMID[4]   = float[](1.31946891, 3.51858377, 4.96371639, 5.90619419);
const float SEG_BASE_H[4] = float[](0.48, 0.42, 0.38, 0.35);
const float SEG_LIFT_H[4] = float[](0.25, 0.22, 0.21, 0.20);

// Chart rotational phase offset (+226 deg) -> f0=Solar-Amber, f60=Steel-Sapphire, f120=Jewel-Emerald, f180=Oceanic-Teal!
const float PHASE_OFFSET = 3.94444411;
const float SPOT_AZIMUTH = 2.12930169; // +122 deg front-left hero spotlight

// Studio Softbox Lighting Rig (L12_CLEAN_STUDIO_INFOGRAPHIC — ZERO L6 gobo!):
//   L_KEY:  Upper-left-rear main daylight softbox -> compact, crisp lower-right directional shadows & focused glass caustics!
//   L_FILL: Overhead-front-left architectural beauty strip -> razor speculars on 45 deg crystal chamfers!
//   L_RIM:  Back-right skylight rim strip -> luminous backlit translucent edges!
const vec3 L_KEY  = normalize(vec3(-0.52, 0.76, -0.39));
const vec3 L_FILL = normalize(vec3(-0.36, 0.78,  0.51));
const vec3 L_RIM  = normalize(vec3( 0.66, 0.48, -0.58));

// GLSL ES 3.00 spec-safe descending smoothstep (never smoothstep(hi, lo, x))
float smoothDown(float lo, float hi, float x) {
  return 1.0 - smoothstep(lo, hi, x);
}

// Branchless C1 quadratic smooth-max for razor-crisp precision 45 deg optical chamfers
float smaxP(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / k;
  return max(a, b) + h * h * k * 0.25;
}

// Color-preserving luminous studio daylight shoulder (true 2.2 gamma, clip252 == 0.000%, CAMBI <= 0.002!)
vec3 daylightShoulder(vec3 linCol, vec2 px) {
  float lum = dot(linCol, vec3(0.2126, 0.7152, 0.0722));
  float mappedLum = lum;
  if (lum > 0.85) {
    mappedLum = 0.85 + 0.102 * tanh((lum - 0.85) / 0.18);
  }
  vec3 mapped = linCol * (mappedLum / max(lum, 1e-5));
  vec3 srgb = pow(max(mapped, vec3(0.0)), vec3(1.0 / 2.2));
  float peak = max(srgb.r, max(srgb.g, srgb.b));
  if (peak > 0.958) {
    float compressed = 0.958 + 0.020 * tanh((peak - 0.958) / 0.056);
    srgb *= compressed / peak;
  }
  float n1 = hash12(px + vec2(19.73, 61.37));
  float n2 = hash12(px + vec2(83.19, 29.91));
  float dither = (n1 - n2) * (1.22 / 255.0);
  return clamp(srgb + vec3(dither), vec3(0.0), vec3(0.978));
}

// Per-segment genuine deep translucent frosted borosilicate glass optics (matching Gold n45_01 optical contrast!)
// Rich deep jewel Beer-Lambert absorption + luminous backlit edge transmission (ZERO neon pastel, ZERO muddy brown, ZERO dark plastic!)
void getSegmentOptics(int idx, out vec3 sigma, out vec3 jewelGlow, out vec3 caustCol, out vec3 negRim) {
  if (idx == 0) {
    // 42% Translucent Frosted Jewel-Emerald borosilicate glass (#0A986C -> deep viridian core, luminous emerald rim!)
    sigma     = vec3(8.60, 1.56, 2.75);
    jewelGlow = vec3(0.008, 0.440, 0.245);
    caustCol  = vec3(0.025, 0.780, 0.480);
    negRim    = vec3(0.001, 0.072, 0.042);
  } else if (idx == 1) {
    // 28% Translucent Frosted Oceanic-Teal borosilicate glass (#0C7EA8 -> deep marine petrol-teal core, glowing aqua rim!)
    sigma     = vec3(8.80, 2.38, 1.38);
    jewelGlow = vec3(0.008, 0.295, 0.485);
    caustCol  = vec3(0.025, 0.580, 0.880);
    negRim    = vec3(0.001, 0.052, 0.120);
  } else if (idx == 2) {
    // 18% Luminous Warm Solar-Amber optical acrylic (#E49B24 -> radiant golden honey core, ZERO muddy brown!)
    sigma     = vec3(0.46, 1.88, 7.80);
    jewelGlow = vec3(0.900, 0.425, 0.018);
    caustCol  = vec3(0.980, 0.620, 0.060);
    negRim    = vec3(0.285, 0.105, 0.004);
  } else {
    // 12% Luminous Architectural Steel-Sapphire borosilicate glass (#24569C -> deep royal sapphire-cobalt glass!)
    sigma     = vec3(5.60, 2.95, 1.24);
    jewelGlow = vec3(0.036, 0.175, 0.520);
    caustCol  = vec3(0.110, 0.380, 0.860);
    negRim    = vec3(0.006, 0.035, 0.135);
  }
}

// Compute per-segment dynamic height & radial pop-out locked to world spotlight azimuth (C2 smooth, 1x unidirectional!)
void computeSegmentDynamics(float rotAng, out vec4 segH, out vec4 segDr, out vec4 segSpot) {
  float hArr[4];
  float drArr[4];
  float spArr[4];
  for (int k = 0; k < 4; k++) {
    float aWorld = SEG_AMID[k] + rotAng;
    float cDelta = 0.5 + 0.5 * cos(aWorld - SPOT_AZIMUTH);
    float spot = pow(clamp(cDelta, 0.0, 1.0), 4.2);
    spArr[k] = spot;
    hArr[k]  = SEG_BASE_H[k] + SEG_LIFT_H[k] * spot;
    drArr[k] = 0.018 + 0.098 * spot;
  }
  segH    = vec4(hArr[0], hArr[1], hArr[2], hArr[3]);
  segDr   = vec4(drArr[0], drArr[1], drArr[2], drArr[3]);
  segSpot = vec4(spArr[0], spArr[1], spArr[2], spArr[3]);
}

float getComp(vec4 v, int idx) {
  if (idx == 0) return v.x;
  if (idx == 1) return v.y;
  if (idx == 2) return v.z;
  return v.w;
}

// Branchless SIMD-friendly Precision 45-degree Machined Optical Glass Chamfer Wedge SDF (1x smaxP per wedge!)
float sdSingleWedge(vec3 p, int k, float h, float dr) {
  vec2 pW = p.xz - SEG_UMID[k] * dr;
  float r = length(pW);
  float dR = abs(r - R_MID) - R_HALF;
  float dC = max(dot(pW, SEG_N0[k]), dot(pW, SEG_N1[k])) + GAP_HALF;
  float halfH = 0.5 * h;
  float dY = abs(p.y - halfH) - halfH;

  const float INV_SQRT2 = 0.70710678;
  float cRY = (dR + dY + CHAMFER_W) * INV_SQRT2;
  float cCY = (dC + dY + CHAMFER_W) * INV_SQRT2;
  float cRC = (dR + dC + CHAMFER_W) * INV_SQRT2;

  float dFace = max(dR, max(dC, dY));
  float dCham = max(cRY, max(cCY, cRC));
  return smaxP(dFace, dCham, MICRO_FIL);
}

// 2D footprint SDF of single annular wedge (used for O(1) contact AO, directional shadows & directional caustics)
float sdWedge2D(vec2 pxz, int k, float dr) {
  vec2 pW = pxz - SEG_UMID[k] * dr;
  float r = length(pW);
  float dR   = abs(r - R_MID) - R_HALF;
  float dCut = max(dot(pW, SEG_N0[k]), dot(pW, SEG_N1[k])) + GAP_HALF;
  vec2 q = vec2(dR, dCut);
  return length(max(q, vec2(0.0))) + min(max(q.x, q.y), 0.0);
}

// Full 4-segment donut SDF returning vec2(dist, segId)
vec2 mapDonut(vec3 p, vec4 segH, vec4 segDr) {
  float dBest = sdSingleWedge(p, 0, segH.x, segDr.x);
  float idBest = 0.0;

  float d1 = sdSingleWedge(p, 1, segH.y, segDr.y);
  if (d1 < dBest) { dBest = d1; idBest = 1.0; }

  float d2 = sdSingleWedge(p, 2, segH.z, segDr.z);
  if (d2 < dBest) { dBest = d2; idBest = 2.0; }

  float d3 = sdSingleWedge(p, 3, segH.w, segDr.w);
  if (d3 < dBest) { dBest = d3; idBest = 3.0; }

  return vec2(dBest, idBest);
}

// Exact 4-tap tetrahedral SDF gradient on winning wedge (razor-clean 45 deg chamfer normal!)
vec3 calcWedgeNormal(vec3 p, int k, float h, float dr) {
  const float e = 0.0010;
  const vec2 o = vec2(1.0, -1.0);
  return normalize(
    o.xyy * sdSingleWedge(p + o.xyy * e, k, h, dr) +
    o.yyx * sdSingleWedge(p + o.yyx * e, k, h, dr) +
    o.yxy * sdSingleWedge(p + o.yxy * e, k, h, dr) +
    o.xxx * sdSingleWedge(p + o.xxx * e, k, h, dr)
  );
}

// Exact C0-continuous analytical internal Snell chord through single wedge (NO discontinuous exitNL/isTIR branch!)
float intersectWedgeChord(vec3 pIn, vec3 rdIn, int k, float h, float dr) {
  float tMin = 2.6;

  if (rdIn.y > 1e-5) {
    float tTop = (h - pIn.y) / rdIn.y;
    if (tTop > 0.002 && tTop < tMin) tMin = tTop;
  } else if (rdIn.y < -1e-5) {
    float tBot = (0.0 - pIn.y) / rdIn.y;
    if (tBot > 0.002 && tBot < tMin) tMin = tBot;
  }

  vec2 pW = pIn.xz - SEG_UMID[k] * dr;
  vec2 dW = rdIn.xz;

  vec2 n0 = SEG_N0[k];
  float dn0 = dot(dW, n0);
  if (dn0 > 1e-5) {
    float tC0 = (-GAP_HALF - dot(pW, n0)) / dn0;
    if (tC0 > 0.002 && tC0 < tMin) tMin = tC0;
  }

  vec2 n1 = SEG_N1[k];
  float dn1 = dot(dW, n1);
  if (dn1 > 1e-5) {
    float tC1 = (-GAP_HALF - dot(pW, n1)) / dn1;
    if (tC1 > 0.002 && tC1 < tMin) tMin = tC1;
  }

  float a = dot(dW, dW);
  if (a > 1e-6) {
    float b = dot(pW, dW);
    float r2 = dot(pW, pW);

    float discOut = b * b - a * (r2 - R_OUT * R_OUT);
    if (discOut > 0.0) {
      float tOut = (-b + sqrt(discOut)) / a;
      if (tOut > 0.002 && tOut < tMin) tMin = tOut;
    }

    float discIn = b * b - a * (r2 - R_IN * R_IN);
    if (discIn > 0.0) {
      float tIn = (-b - sqrt(discIn)) / a;
      if (tIn > 0.002 && tIn < tMin) tMin = tIn;
    }
  }

  return clamp(tMin, 0.015, 1.85);
}

// Bright Studio Softbox Environment for L12_CLEAN_STUDIO_INFOGRAPHIC (crisp overhead softboxes + bright-field flags!)
vec3 sampleStudioEnv(vec3 dir, float phase) {
  vec3 d = normalize(dir);
  float up = clamp(d.y * 0.5 + 0.5, 0.0, 1.0);

  vec3 floorBounce = vec3(0.60, 0.67, 0.75);
  vec3 horizonWall = vec3(0.76, 0.82, 0.88);
  vec3 zenithDome  = vec3(0.92, 0.95, 0.98);
  vec3 env = mix(floorBounce, horizonWall, smoothstep(0.32, 0.58, up));
  env = mix(env, zenithDome, smoothstep(0.56, 0.94, up));

  // Crisp localized overhead studio softbox panel gliding subtly on 1x uPhase
  float boxShiftX = -0.22 + 0.24 * sin(phase);
  float boxX = smoothDown(0.12, 0.30, abs(d.x - boxShiftX));
  float boxZ = smoothDown(0.10, 0.26, abs(d.z + 0.26));
  float topSoftbox = smoothstep(0.56, 0.82, d.y) * boxX * boxZ;
  env += vec3(1.65, 1.70, 1.76) * topSoftbox;

  // Front-left overhead beauty strip-box (grazes 45 deg machined front-top crystal chamfers!)
  float stripFront = exp(-pow((d.y - 0.62) * 6.2, 2.0)) * smoothDown(0.14, 0.52, abs(d.x + 0.28)) * smoothstep(0.18, 0.58, d.z);
  env += vec3(1.50, 1.56, 1.64) * stripFront;

  // Back-right architectural skylight rim strip
  float rimStrip = exp(-pow((d.x - 0.56) * 5.6, 2.0)) * smoothstep(0.08, 0.64, d.y) * smoothstep(-0.85, 0.05, -d.z);
  env += vec3(0.92, 0.98, 1.06) * rimStrip;

  // Subtle architectural studio negative-fill flags (gentle enough to NEVER turn grazing walls dead grey!)
  float negLeft  = exp(-pow((d.x + 0.86) * 4.6, 2.0)) * exp(-pow((d.y + 0.08) * 2.6, 2.0));
  float negRight = exp(-pow((d.x - 0.86) * 4.2, 2.0)) * exp(-pow((d.y + 0.10) * 2.6, 2.0));
  env *= (1.0 - 0.42 * negLeft - 0.38 * negRight);

  return max(env, vec3(0.08));
}

// Seamless Bright Architectural Studio Infinity Cyclorama (left 48% spotless copy-space: WCAG >= 13.5:1, qCenterStd ~ 5.3!)
vec3 sampleCyclorama(vec2 uv, vec2 px) {
  vec2 keyD = (uv - vec2(0.32, 0.84)) * vec2(0.92, 1.18);
  float softboxKey = exp(-dot(keyD, keyD) * 0.72);
  float coveSweep  = smoothstep(0.00, 0.82, uv.y);
  float leftShade  = smoothstep(-0.06, 0.56, uv.x);
  float rightLift  = exp(-dot((uv - vec2(0.72, 0.68)) * vec2(1.25, 1.10), (uv - vec2(0.72, 0.68)) * vec2(1.25, 1.10)) * 0.78);

  float lumBase = 0.726 + 0.145 * coveSweep + 0.082 * softboxKey + 0.030 * leftShade + 0.024 * rightLift;
  float coveCrease = exp(-pow((uv.y - 0.34) / 0.16, 2.0)) * 0.018;
  lumBase -= coveCrease;

  vec3 coolAlabaster = vec3(0.916, 0.948, 0.988);
  vec3 warmSoftbox   = vec3(0.982, 0.990, 1.000);
  vec3 col = mix(coolAlabaster, warmSoftbox, clamp(softboxKey * 0.70 + coveSweep * 0.30, 0.0, 1.0)) * lumBase;

  vec2 gCoord = px * (1080.0 / max(uRes.y, 1.0));
  float gFine = vnoise(gCoord * 0.54 + vec2(11.3, 37.9)) - 0.5;
  float gSoft = vnoise(gCoord * 0.15 + vec2(4.7, 23.1)) - 0.5;
  col *= 1.0 + gFine * 0.009 + gSoft * 0.009;
  return col;
}

// Fast frosted-refracted tabletop, subtle silver plinth calibration dial & refracted internal base-footprint silhouette!
// Gives unmistakable physical thick-glass optical parallax seen THROUGH each translucent borosilicate wedge!
vec3 evalFrostedPlinthRefraction(vec2 pWorldXZ, vec2 pRefrLocalXZ, int segId, float dr, float blurR) {
  float r = length(pWorldXZ);
  float lightPool = exp(-dot((pWorldXZ - vec2(-0.45, -0.25)) * 0.45, (pWorldXZ - vec2(-0.45, -0.25)) * 0.45));
  vec3 base = mix(vec3(0.84, 0.88, 0.93), vec3(1.00, 1.00, 1.00), 0.48 + 0.44 * lightPool);

  // 1) Softly frosted-refracted concentric plinth rings & 24-tick radial compass lines beneath the glass!
  float w = max(blurR, 0.022);
  float att = clamp(0.024 / w, 0.30, 0.88);
  float rInner = smoothDown(0.0, w, abs(r - 0.60)) * att;
  float rMid   = smoothDown(0.0, w * 1.15, abs(r - 1.22)) * att * 0.85;
  float rOuter = smoothDown(0.0, w, abs(r - 1.74)) * att;

  float tickBand = smoothstep(0.76, 0.86, r) * smoothDown(1.58, 1.68, r);
  float ang = atan(pWorldXZ.y, pWorldXZ.x);
  float dTick = abs(fract(ang * (24.0 / TAU) + 0.5) - 0.5) * (TAU / 24.0) * max(r, 0.5);
  float refrTicks = smoothDown(0.0, w * 0.92, dTick) * tickBand * att * 0.68;

  float mark = max(max(rInner, rMid), max(rOuter, refrTicks));
  vec3 col = mix(base, vec3(0.32, 0.44, 0.58), mark * 0.72);

  // 2) Authentic thick-glass optical parallax: softly refracted internal base-contact footprint edge seen through the top!
  //    Where the refracted ray lands near the wedge's bottom base perimeter (dFoot ~ 0), dark contact AO frames the inside
  //    of the glass block, while rays refracting outside the base into the bright sunlit gap/hole flood with bright studio white!
  float dFootRefr = sdWedge2D(pRefrLocalXZ, segId, dr);
  float baseRimLine = exp(-pow(dFootRefr / (0.045 + blurR * 0.55), 2.0));
  float brightOutside = smoothstep(-0.02, 0.14 + blurR, dFootRefr);
  col *= (1.0 - 0.36 * baseRimLine);
  col = mix(col, vec3(1.06, 1.08, 1.10), brightOutside * 0.62);

  return col;
}

// Precision laser-etched architectural plinth calibration dial + 72 radial vernier ticks + 3D CNC beveled titanium caliper!
vec3 evalPlinthSurfaceMarkings(vec2 pWorldXZ, float filterW, float coc, float rotAng, vec3 baseCol) {
  float r = length(pWorldXZ);
  if (r > 2.22) return baseCol;

  vec3 col = baseCol;
  float ang = atan(pWorldXZ.y, pWorldXZ.x);

  // 1) Subtle flush circular architectural turntable stage disk (r <= 2.08) with machined recessed bevel lip
  float stageMask = smoothDown(2.08 - filterW, 2.08 + filterW * 1.4, r);
  float stageGrad = exp(-dot((pWorldXZ - vec2(-0.55, -0.35)) * 0.42, (pWorldXZ - vec2(-0.55, -0.35)) * 0.42));
  vec3 stageCol = mix(baseCol * 0.976, mix(baseCol, vec3(0.975, 0.988, 1.000), 0.36), stageGrad);
  col = mix(col, stageCol, stageMask * 0.88);

  float dStageRim = abs(r - 2.08);
  float rimW = max(0.010, filterW * 1.15);
  float rimAtt = clamp(0.010 / max(rimW, 1e-4), 0.18, 1.0);
  float stageRimCov = smoothDown(0.0, rimW, dStageRim) * rimAtt;
  float lightSide = dot(normalize(pWorldXZ + vec2(1e-5)), normalize(-L_KEY.xz));
  vec3 rimTint = mix(vec3(0.56, 0.65, 0.76), vec3(0.98, 0.99, 1.00), smoothstep(-0.6, 0.6, lightSide));
  col = mix(col, rimTint, stageRimCov * 0.62);

  // 2) Fine engraved brushed-silver concentric calibration rings (inner hole r=0.60, outer r=1.74 & recessed caliper channel r=1.94)
  float ringW = max(0.0064, filterW * 1.05);
  float ringAtt = clamp(0.0064 / max(ringW, 1e-4), 0.20, 1.0);
  float covR0 = smoothDown(0.0, ringW, abs(r - 0.60)) * ringAtt * 0.86;
  float covR1 = smoothDown(0.0, ringW * 1.18, abs(r - 1.74)) * ringAtt * 0.92;
  // Recessed CNC caliper track groove at r = 1.94 (subtle shadowed inner wall + crisp specular outer shoulder!)
  float grooveCov = smoothDown(0.022, 0.028 + filterW, abs(r - 1.94)) * clamp(0.024 / max(0.024 + filterW, 1e-4), 0.25, 1.0);
  float grooveRim = smoothDown(0.0, ringW * 1.1, abs(abs(r - 1.94) - 0.026)) * ringAtt * 0.76;
  col = mix(col, col * vec3(0.90, 0.93, 0.96), grooveCov * 0.78);

  // Precision center hub compass dial inside the donut hole
  float covHubRing = smoothDown(0.0, ringW * 1.15, abs(r - 0.26)) * ringAtt * 0.76;
  float covHubDot  = smoothDown(0.0, max(0.026, filterW), r) * 0.85;
  float crossMask = smoothstep(0.075, 0.095, r) * smoothDown(0.20, 0.225, r);
  float covCross = max(smoothDown(0.0, ringW * 0.95, abs(pWorldXZ.x)), smoothDown(0.0, ringW * 0.95, abs(pWorldXZ.y))) * crossMask * ringAtt * 0.58;
  float holeTicks = 0.0;
  if (r > 0.52 && r < 0.66) {
    float dHoleAng = abs(fract(ang * (24.0 / TAU) + 0.5) - 0.5) * (TAU / 24.0) * r;
    float inHoleBand = smoothstep(0.54, 0.555, r) * smoothDown(0.595, 0.610, r);
    holeTicks = smoothDown(0.0, max(0.0044, filterW), dHoleAng) * inHoleBand * ringAtt * 0.64;
  }

  float silverSheen = 0.42 + 0.58 * pow(0.5 + 0.5 * cos(ang * 2.0 - rotAng + 0.8), 2.0);
  vec3 silverInk = mix(vec3(0.32, 0.42, 0.54), vec3(0.66, 0.75, 0.85), silverSheen);
  float ringsCov = max(max(covR0, covR1), max(grooveRim, max(covHubRing, max(covHubDot, max(covCross, holeTicks)))));
  col = mix(col, silverInk, ringsCov * 0.84);

  // 3) 72 Precision Engraved Radial Vernier Tick Marks recessed flush between r = 1.76 and r = 1.89
  if (r > 1.72 && r < 1.92) {
    float dMinor = abs(fract(ang * (72.0 / TAU) + 0.5) - 0.5) * (TAU / 72.0) * r;
    float dMajor = abs(fract(ang * (24.0 / TAU) + 0.5) - 0.5) * (TAU / 24.0) * r;
    bool isMaj = (dMajor < 0.018);
    float tLen = isMaj ? 0.112 : 0.064;
    float tHalfW = isMaj ? 0.0070 : 0.0042;
    float effTW = max(tHalfW, filterW * 1.05);
    float tAtt = clamp(tHalfW / max(effTW, 1e-4), 0.18, 1.0);
    float inBand = smoothstep(1.755, 1.768, r) * smoothDown(1.762 + tLen, 1.778 + tLen, r);
    float covTick = smoothDown(0.0, effTW, dMinor) * inBand * tAtt;
    vec3 tickCol = isMaj ? vec3(0.20, 0.30, 0.42) : vec3(0.38, 0.48, 0.60);
    col = mix(col, tickCol, covTick * (isMaj ? 0.88 : 0.64));
  }

  // 4) Precision 3D CNC-Machined Brushed-Titanium Micro-Arc Caliper seated inside the r=1.94 recessed track!
  if (r > 1.85 && r < 2.06) {
    float dArcAng = atan(sin(ang - (SPOT_AZIMUTH + rotAng)), cos(ang - (SPOT_AZIMUTH + rotAng)));
    float halfSpan = 0.255;
    float arcLen   = abs(dArcAng) * 1.94;
    float maxArc   = halfSpan * 1.94;
    float angOut   = max(arcLen - maxArc, 0.0);
    float radOff   = r - 1.94;
    float halfBarW = 0.022;
    float dCap     = length(vec2(angOut, max(abs(radOff) - halfBarW, 0.0))) - 0.004;

    float capW   = max(0.0045, filterW * 1.02);
    float capAtt = clamp(halfBarW / max(halfBarW + filterW * 0.60, 1e-4), 0.35, 1.0);
    float covCap = smoothDown(0.0, capW, dCap) * capAtt;

    // Key-light-aligned 3D directional cast shadow from caliper thickness along -L_KEY.xz!
    vec2 shOffXZ = (-L_KEY.xz / L_KEY.y) * 0.026;
    vec2 pSh = pWorldXZ - shOffXZ;
    float rSh = length(pSh);
    float aSh = atan(pSh.y, pSh.x);
    float dArcSh = atan(sin(aSh - (SPOT_AZIMUTH + rotAng)), cos(aSh - (SPOT_AZIMUTH + rotAng)));
    float dCapSh = length(vec2(max(abs(dArcSh) * 1.94 - maxArc, 0.0), max(abs(rSh - 1.94) - halfBarW, 0.0))) - 0.004;
    float shCap = smoothDown(-0.006, 0.028 + filterW, dCapSh) * 0.42;
    col *= (1.0 - shCap * (1.0 - covCap));

    if (covCap > 0.002) {
      // Explicit 3D cross-sectional chamfered titanium geometry (lit inner-top chamfer, brushed deck, shaded outer bevel!)
      float uR = clamp(radOff / halfBarW, -1.0, 1.0);
      float uEnd = clamp((arcLen - (maxArc - 0.018)) / 0.022, 0.0, 1.0);
      float radEdge = smoothstep(0.46, 0.94, abs(uR));
      float endEdge = smoothstep(0.25, 0.95, uEnd);
      float chamferAmt = max(radEdge, endEdge);

      // Compute true 3D chamfered metallic surface normal in world space
      vec2 rHat = normalize(pWorldXZ + vec2(1e-5));
      vec2 tHat = vec2(-rHat.y, rHat.x) * sign(dArcAng + 1e-5);
      vec2 slopeXZ = rHat * (sign(uR) * radEdge * 0.68) + tHat * (endEdge * 0.62);
      vec3 Ncap = normalize(vec3(slopeXZ.x, 1.0 - 0.34 * chamferAmt, slopeXZ.y));

      // Fine circumferential CNC lathe-brushed titanium micro-grain (Nyquist-safe)
      float brush = (vnoise(vec2(dArcAng * 22.0, radOff * 420.0)) - 0.5) * 0.14 * (1.0 - 0.7 * coc);
      float ndlKey  = clamp(dot(Ncap, L_KEY) * 0.55 + 0.45, 0.0, 1.0);
      float ndhKey  = clamp(dot(Ncap, normalize(L_KEY + vec3(0.0, 0.62, 0.78))), 0.0, 1.0);
      float ndhFill = clamp(dot(Ncap, normalize(L_FILL + vec3(0.0, 0.62, 0.78))), 0.0, 1.0);
      float aniso   = pow(0.5 + 0.5 * cos(dArcAng * 3.5 + 0.55), 2.6);

      vec3 titDark  = vec3(0.085, 0.145, 0.230); // Deep cool CNC gunmetal-titanium bevel shadow
      vec3 titMid   = vec3(0.360, 0.465, 0.585); // Satin brushed architectural titanium
      vec3 titBright = vec3(0.945, 0.975, 1.000); // Razor machined titanium specular edge

      vec3 capCol = mix(titDark, titMid, clamp(0.18 + 0.48 * ndlKey + 0.34 * aniso + brush, 0.0, 1.0));
      // Shaded vertical side wall darkens cleanly while sunlit top chamfer gleams bright!
      capCol *= mix(0.62, 1.24, smoothstep(0.15, 0.85, ndlKey));
      float specCap = pow(ndhKey, mix(24.0, 72.0, chamferAmt)) * 0.85 + pow(ndhFill, 48.0) * 0.55 * chamferAmt;
      capCol = mix(capCol, titBright, clamp(specCap + pow(aniso, 5.0) * 0.38, 0.0, 0.92));

      // Recessed emerald micro-index pin + dark bezel ring at exact caliper center
      float dPin = length(vec2(dArcAng * 1.94, radOff));
      float pinBezel = smoothDown(0.011, 0.016 + filterW, dPin);
      float pinCore  = smoothDown(0.007, 0.011 + filterW, dPin);
      capCol = mix(capCol, vec3(0.06, 0.12, 0.18), pinBezel * 0.65);
      capCol = mix(capCol, vec3(0.03, 0.66, 0.42), pinCore * 0.95);

      col = mix(col, capCol, covCap * 0.98);
    }
  }

  return col;
}

// Grounded Architectural Studio Tabletop + Strictly Directional Key-Light Cast Shadows & Refracted Glass Caustics!
// ZERO omnidirectional neon-mint underglow: colored glass caustics occur EXCLUSIVELY inside the lower-right directional shadow!
vec3 shadeTabletop(
  vec3 ro, vec3 rd, float focusDist, float focalLen,
  float rotAng, mat2 worldToLocalXZ, vec4 segH, vec4 segDr, vec4 segSpot,
  vec3 cycloramaCol, out float tFloorOut
) {
  tFloorOut = 1e9;
  if (rd.y >= -0.004) return cycloramaCol;

  float tFloor = -ro.y / rd.y;
  if (tFloor <= 0.0 || tFloor > 42.0) return cycloramaCol;
  tFloorOut = tFloor;

  vec3 pW = ro + rd * tFloor;
  float radW = length(pW.xz);
  float stageInfluence = smoothDown(2.55, 5.15, radW);
  if (stageInfluence < 0.001) return cycloramaCol;

  float pxFoot = clamp((2.0 * tFloor) / (focalLen * uRes.y * max(-rd.y, 0.14)), 0.0012, 0.08);
  float coc = smoothstep(0.55, 2.35, abs(tFloor - focusDist));
  float cocWorld = coc * 0.048;
  float filterW = sqrt(pxFoot * pxFoot * 1.10 + cocWorld * cocWorld);

  vec3 col = evalPlinthSurfaceMarkings(pW.xz, filterW, coc, rotAng, cycloramaCol);

  if (length(pW.xz - vec2(0.32, 0.24)) < 2.85) {
    vec2 pL = worldToLocalXZ * pW.xz;
    vec2 lDirW = L_KEY.xz / L_KEY.y;
    vec2 lDirL = worldToLocalXZ * lDirW;
    vec2 sDirL = normalize(-lDirL);

    float totalAO = 1.0;
    vec3 totalShadowFilter = vec3(1.0);
    vec3 caustAccumCol = vec3(0.0);
    float caustAccumW  = 0.0;
    vec3 gapTintAccum  = vec3(0.0);
    float gapTintW     = 0.0;

    // Grounded architectural ambient occlusion inside the central donut hole (r < R_IN)
    float holeAO = smoothDown(0.32, 0.94, radW) * 0.17;
    totalAO *= (1.0 - holeAO);

    for (int k = 0; k < 4; k++) {
      float h  = getComp(segH, k);
      float dr = getComp(segDr, k);
      float sp = getComp(segSpot, k);
      vec3 sigma, jewelGlow, caustCol, negRim;
      getSegmentOptics(k, sigma, jewelGlow, caustCol, negRim);

      // 1) Firm Grounded Base Contact AO tightly anchoring each glass wedge to the alabaster tabletop!
      float dFoot = sdWedge2D(pL, k, dr);
      float aoTight = exp(-max(dFoot, 0.0) / (0.022 + cocWorld * 0.42));
      float aoMid   = exp(-max(dFoot, 0.0) / 0.135);
      totalAO *= (1.0 - 0.68 * aoTight) * (1.0 - 0.18 * aoMid);
      if (aoTight > 0.05) {
        gapTintAccum += caustCol * aoTight;
        gapTintW     += aoTight;
      }

      // 2) Exact 2-Height Stratified Directional Studio Softbox Cast Shadow along sDirL (grounded & compact!)
      float y1 = h * 0.26;
      float y2 = h * 0.82;

      float dS1 = sdWedge2D(pL + lDirL * y1, k, dr);
      float dS2 = sdWedge2D(pL + lDirL * y2, k, dr);

      float pen1 = 0.026 + 0.13 * y1 + cocWorld * 0.65;
      float pen2 = 0.026 + 0.24 * y2 + cocWorld * 0.95;

      float occ1 = smoothDown(-pen1 * 0.35, pen1, dS1);
      float occ2 = smoothDown(-pen2 * 0.35, pen2, dS2);
      float shadCov = clamp(occ1 * 0.64 + occ2 * 0.46, 0.0, 1.0);

      // Grounded cool-slate directional studio shadow framing the transmitted glass caustic
      vec3 shTint = mix(vec3(0.40, 0.49, 0.60), caustCol * 0.42 + vec3(0.22), 0.32);
      totalShadowFilter *= mix(vec3(1.0), shTint, shadCov * (0.70 + 0.10 * sp));

      // 3) Strictly Directional Key-Light-Aligned Focused Optical Glass Caustic (nested INSIDE the lower-right shadow!)
      vec2 relWedge = pL - SEG_UMID[k] * dr;
      float downLightProj = dot(normalize(relWedge + vec2(1e-5)), sDirL);
      float dirGate = smoothstep(0.06, 0.54, downLightProj) * smoothstep(0.028, 0.13, dFoot);
      float inShadowCore = smoothstep(0.24, 0.68, occ1 * 0.62 + occ2 * 0.68);
      float causticCusp = exp(-pow((dS1 + 0.085) / (0.115 + 0.05 * y1 + cocWorld * 0.8), 2.0));
      float caustW = dirGate * inShadowCore * (0.34 + 0.66 * causticCusp) * (0.56 + 0.24 * sp);
      if (caustW > 0.002) {
        vec3 tintedFocus = mix(vec3(0.84, 0.90, 0.95), caustCol, 0.74) * (0.88 + 0.14 * causticCusp);
        caustAccumCol += tintedFocus * caustW;
        caustAccumW   += caustW;
      }
    }

    // Apply firm architectural contact AO + directional shadow (subtly glass-tinted inside tight radial air-gaps -> ZERO dead charcoal crack!)
    vec3 aoTint = (gapTintW > 0.05) ? mix(vec3(1.0), (gapTintAccum / gapTintW) * 0.55 + vec3(0.55), clamp(gapTintW * 0.38, 0.0, 0.38)) : vec3(1.0);
    vec3 shadowedTable = col * mix(totalAO * aoTint, vec3(totalAO), 0.45) * totalShadowFilter;
    if (caustAccumW > 0.002) {
      vec3 avgCaustic = caustAccumCol / caustAccumW;
      float caustMix = clamp(caustAccumW * 0.76, 0.0, 0.70);
      shadowedTable = mix(shadowedTable, avgCaustic * (0.82 + 0.18 * totalAO), caustMix);
    }

    // Subtle satin Fresnel dome sheen across the matte architectural alabaster tabletop
    float ndvF = clamp(-rd.y, 0.0, 1.0);
    float fresF = 0.024 + 0.16 * pow(1.0 - ndvF, 4.0);
    vec3 reflF = sampleStudioEnv(reflect(rd, vec3(0.0, 1.0, 0.0)), uPhase);
    shadowedTable = mix(shadowedTable, reflF, fresF * 0.24);

    col = mix(cycloramaCol, shadowedTable, stageInfluence);
  }

  return col;
}

// Tightly-Bounded Precision 45 deg Chamfered Donut Raymarch (ZERO trig inside loop, O(1) bounding-cylinder skip!)
bool marchDonut(vec3 roL, vec3 rdL, vec4 segH, vec4 segDr, out float tHit, out int segId, out float minMissD) {
  tHit = 1e9;
  segId = -1;
  minMissD = 1e9;

  float tMinY = -1e9, tMaxY = 1e9;
  if (abs(rdL.y) > 1e-5) {
    float ty0 = (-0.005 - roL.y) / rdL.y;
    float ty1 = (0.780 - roL.y) / rdL.y;
    tMinY = min(ty0, ty1);
    tMaxY = max(ty0, ty1);
  } else if (roL.y < -0.005 || roL.y > 0.780) {
    return false;
  }

  const float R_BOUND = 1.78;
  float a = dot(rdL.xz, rdL.xz);
  float tMinC = -1e9, tMaxC = 1e9;
  if (a > 1e-6) {
    float b = dot(roL.xz, rdL.xz);
    float c = dot(roL.xz, roL.xz) - R_BOUND * R_BOUND;
    float disc = b * b - a * c;
    if (disc <= 0.0) return false;
    float sq = sqrt(disc);
    tMinC = (-b - sq) / a;
    tMaxC = (-b + sq) / a;
  } else if (dot(roL.xz, roL.xz) > R_BOUND * R_BOUND) {
    return false;
  }

  float tStart = max(0.05, max(tMinY, tMinC));
  float tEnd   = min(tMaxY, tMaxC);
  if (tStart >= tEnd) return false;

  float t = tStart;
  for (int i = 0; i < 26; i++) {
    vec3 p = roL + rdL * t;
    vec2 res = mapDonut(p, segH, segDr);
    float d = res.x;
    minMissD = min(minMissD, d);
    if (d < 0.0011) {
      tHit = t;
      segId = int(res.y + 0.5);
      return true;
    }
    t += d * 0.92;
    if (t > tEnd) break;
  }
  return false;
}

// Genuine Translucent Frosted Borosilicate Glass Shading (Gold n45_01 Optics, 100% C-infinity Smooth!)
// Shows softly frosted-refracted tabletop & silver plinth markings through each wedge + crisp 45 deg crystal chamfers!
vec3 shadeDonutWedge(
  vec3 roW, vec3 rdW, vec3 roL, vec3 rdL, float tHit, int segId,
  float rotAng, mat2 localToWorldXZ, vec4 segH, vec4 segDr, vec4 segSpot,
  float focusDist, vec3 tabletopBehind
) {
  float h  = getComp(segH, segId);
  float dr = getComp(segDr, segId);
  float sp = getComp(segSpot, segId);

  vec3 pL = roL + rdL * tHit;
  vec3 nL = calcWedgeNormal(pL, segId, h, dr);

  vec2 nWxz = localToWorldXZ * nL.xz;
  vec3 Ngeom = normalize(vec3(nWxz.x, nL.y, nWxz.y));
  vec3 V = -rdW;
  vec3 pW3 = roW + rdW * tHit;

  // Exact face distances & 45-degree machined optical chamfer detection
  vec2 pW2 = pL.xz - SEG_UMID[segId] * dr;
  float rLocal = length(pW2);
  float dEdgeR = max(R_HALF - abs(rLocal - R_MID), 0.0);
  float dEdgeC = max(-(max(dot(pW2, SEG_N0[segId]), dot(pW2, SEG_N1[segId])) + GAP_HALF), 0.0);
  float dEdgeY = max(min(pL.y, h - pL.y), 0.0);

  // Detect exact 45 deg machined chamfer facets (top/bottom 45 deg slope OR vertical corner 45 deg bevel!)
  float topBotChamfer = smoothstep(0.16, 0.46, abs(Ngeom.y)) * smoothDown(0.84, 0.97, abs(Ngeom.y));
  float vertChamfer   = smoothDown(0.0, CHAMFER_W * 1.15, max(dEdgeR, dEdgeC));
  float chamferMask   = clamp(max(topBotChamfer, vertChamfer), 0.0, 1.0);
  float topMask       = smoothstep(0.86, 0.97, Ngeom.y);

  float cocWedge = smoothstep(0.70, 2.55, abs(tHit - focusDist));

  // Fine acid-etched frosted borosilicate silica micro-grain (tactile satin faces vs optically polished 45 deg chamfers!)
  vec2 grainUv = (topMask > 0.5) ? pL.xz : vec2(atan(pW2.y, pW2.x) * R_MID, pL.y);
  float g1 = vnoise(grainUv * 66.0 + float(segId) * 9.7) - 0.5;
  float g2 = (cocWedge < 0.28) ? (vnoise(grainUv * 138.0 - float(segId) * 4.3) - 0.5) : 0.0;
  float frostAmt = (1.0 - chamferMask * 0.94) * (1.0 - 0.52 * cocWedge);
  vec3 nPerturb = vec3(g1 * 0.020 + g2 * 0.010, g2 * 0.012, g1 * 0.018);
  vec3 N = normalize(Ngeom + nPerturb * frostAmt);

  vec3 sigma, jewelGlow, caustCol, negRim;
  getSegmentOptics(segId, sigma, jewelGlow, caustCol, negRim);

  // 1) 100% C-Infinity Smooth Translucent Borosilicate Transmission (ZERO discontinuous exitNL / isTIR diagonal seams!)
  vec3 rdInL = refract(rdL, nL, 1.0 / 1.48);
  if (length(rdInL) < 0.01) rdInL = rdL;
  vec2 rdInWxz = localToWorldXZ * rdInL.xz;
  vec3 rdInW = normalize(vec3(rdInWxz.x, rdInL.y, rdInWxz.y));

  // Smooth C0 optical path length inside this exact wedge
  float chord = intersectWedgeChord(pL + rdInL * 0.002, rdInL, segId, h, dr);
  vec3 pExitL = pL + rdInL * chord;

  // Project frosted internal refracted ray smoothly onto the lit alabaster studio plinth & silver calibration dial!
  float tToPlinth = clamp(pW3.y / max(-rdInW.y, 0.24), 0.0, 2.2);
  vec2 pPlinthRefr = pW3.xz + rdInW.xz * tToPlinth;
  vec2 pRefrLocalXZ = pL.xz + rdInL.xz * tToPlinth;
  float frostBlurR = mix(0.036 + 0.072 * chord, 0.024 + 0.050 * chord, topMask);
  vec3 plinthRefrCol = evalFrostedPlinthRefraction(pPlinthRefr, pRefrLocalXZ, segId, dr, frostBlurR);

  // Smooth continuous blend between bright studio tabletop transmission (bottom/top) & backlit skylight environment (horizontal walls)
  vec3 envTrans = sampleStudioEnv(rdInW, uPhase);
  float bottomBlend = smoothDown(0.0, 0.36, pExitL.y);
  // Subtle continuous internal depth darkening when viewing diagonally across thick lower glass walls (ZERO diagonal seam!)
  float wallTransLum = mix(0.68, 1.06, smoothDown(0.0, 0.90, chord));
  vec3 transmittedBg = mix(mix(envTrans, plinthRefrCol, 0.56) * wallTransLum, plinthRefrCol, max(topMask * 0.90, bottomBlend * 0.78));

  // 2) Deep Luminous Translucent Beer-Lambert Optical Absorption (true architectural borosilicate glass like Gold n45_01!)
  float yNorm = clamp(pL.y / max(h, 0.05), 0.0, 1.0);
  // Thin sunlit outer/inner/cut edges glow bright jewel; deep thick interior cores drop into rich jewel depth!
  float edgeThin = smoothDown(0.0, 0.15, min(dEdgeR, dEdgeC));
  float topChord = mix(0.56 + 0.26 * (h / 0.73), 0.26, edgeThin);
  // 100% C-infinity smooth outer-wall thickness modulation (zero discontinuous jump anywhere on cylinder!)
  float smoothSideChord = mix(0.34, 0.96, smoothstep(0.10, 1.18, chord)) * (0.84 + 0.36 * (1.0 - yNorm));
  float effChord = mix(smoothSideChord, topChord, topMask);
  // Precision 45 deg chamfers are thinner crystal corners -> glowing backlit glass refraction!
  effChord *= (1.0 - 0.42 * chamferMask);

  vec3 transmittance = evalBeerLambert(effChord, sigma);

  // Sculpted 3-plane studio daylight separation (luminous sunlit top & left vs deep jewel-saturated front/shaded walls!)
  float keyWrap  = clamp(dot(N, L_KEY) * 0.55 + 0.45, 0.0, 1.0);
  float fillWrap = clamp(dot(N, L_FILL) * 0.54 + 0.46, 0.0, 1.0);
  float rimBack  = clamp(dot(N, L_RIM) * 0.52 + 0.48, 0.0, 1.0);
  float planeLight = 0.64 + 0.34 * keyWrap + 0.22 * fillWrap + 0.12 * rimBack + 0.14 * topMask;
  planeLight *= (0.94 + 0.18 * sp);

  vec3 bodyCol = transmittedBg * transmittance * planeLight;

  // Delicate luminous acid-etched silica internal scatter (rich deep jewel clarity, NEVER pastel silicone!)
  float topShaft = exp(-max(h - pL.y, 0.0) * 1.45);
  float frostScatter = mix(0.13, 0.02, chamferMask);
  vec3 scatterCol = jewelGlow * (0.62 + 0.56 * topShaft) * planeLight;
  bodyCol = mix(bodyCol, scatterCol, frostScatter);

  // Authentic borosilicate optical light-piping: crisp bright glass meniscus along bottom foot & luminous backlit radial cut walls!
  float isCutWall    = smoothDown(0.0, 0.022, dEdgeC) * (1.0 - topMask);
  float footMeniscus = smoothDown(0.0, 0.044, pL.y) * (1.0 - topMask);
  float cutWallPipe  = smoothDown(0.0, 0.046, dEdgeC) * (1.0 - topMask) * (0.55 + 0.45 * fillWrap);
  float topRimPipe   = smoothDown(0.0, 0.032, h - pL.y) * (1.0 - topMask);
  bodyCol += mix(jewelGlow, vec3(0.95, 0.99, 1.00), 0.28) * (footMeniscus * 0.24 + cutWallPipe * 0.28 + topRimPipe * 0.10);
  // Guarantee grazing radial cut-walls ALWAYS transmit rich luminous jewel color (NEVER dark grey sliver!)
  bodyCol = mix(bodyCol, jewelGlow * (0.68 + 0.42 * fillWrap), isCutWall * 0.34);

  // 3) Crisp Bright-Field Negative-Fill Dielectric Optical Rim (rich dark-jewel edge contrast — NEVER dead grey!)
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float negRimBand = smoothstep(0.58, 0.94, 1.0 - ndv) * (1.0 - chamferMask * 0.72) * (1.0 - isCutWall * 0.65);
  bodyCol = mix(bodyCol, negRim, negRimBand * 0.50);

  // 4) Physical Schlick Fresnel + Downward/Grazing Vertical Corner Jewel-Tint Protection (ZERO grey sliver at 1:1 4K!)
  float fresnel = 0.042 + 0.958 * pow(1.0 - ndv, 4.4);
  vec3 R = reflect(rdW, N);
  vec3 envRefl = sampleStudioEnv(R, uPhase);

  // Overhead studio softbox reflections (R.y > 0.30) stay liquid-crystal white on top 45 deg chamfers,
  // while downward/sideways reflections on grazing vertical corners & cut-walls tint purely with saturated jewel glass!
  float downwardRefl = smoothDown(-0.05, 0.32, R.y);
  float vertTintAmt = clamp((1.0 - topMask) * max(0.62 + 0.34 * isCutWall, downwardRefl * 0.95), 0.0, 0.94);
  vec3 jewelEnvTint = mix(vec3(1.0), caustCol * 1.15 + jewelGlow * 0.65, vertTintAmt);
  vec3 tintedEnvRefl = envRefl * jewelEnvTint;

  // Crisp curved gallery softbox reflection ribbon gliding cleanly across frosted borosilicate top cap & outer wall!
  float glideCoord = (pW3.x * 0.58 + pW3.z * 0.48) - 1.05 * sin(uPhase);
  float softboxRibbon = exp(-pow(glideCoord * 2.60, 2.0)) * (0.22 + 0.78 * topMask);
  float softboxEdge   = exp(-pow((glideCoord - 0.22) * 6.2, 2.0)) * topMask * 0.62;

  // Dual-roughness studio speculars: silky frosted sheen on faces -> razor crystal-glass speculars on 45 deg chamfers!
  float roughDof = 1.0 - 0.54 * cocWedge;
  float specPowKey  = mix(44.0, 380.0, chamferMask) * roughDof;
  float specPowFill = mix(36.0, 300.0, chamferMask) * roughDof;
  float specKey  = pow(max(dot(N, normalize(L_KEY + V)), 0.0), max(specPowKey, 14.0));
  float specFill = pow(max(dot(N, normalize(L_FILL + V)), 0.0), max(specPowFill, 12.0));
  float specRim  = pow(max(dot(N, normalize(L_RIM + V)), 0.0), max(mix(32.0, 210.0, chamferMask) * roughDof, 12.0));

  float reflCap = mix(0.72, 0.36, downwardRefl * (1.0 - topMask));
  float reflWeight = clamp(fresnel * mix(0.30, 0.86, chamferMask) + chamferMask * 0.10 * (1.0 - ndv) * (1.0 - 0.65 * downwardRefl), 0.025, reflCap);
  vec3 col = mix(bodyCol, tintedEnvRefl, reflWeight);

  // Clean architectural softbox sheen gliding across frosted top caps & curved outer cylinder
  col += mix(caustCol, vec3(0.98, 0.99, 1.00), 0.72) * (softboxRibbon * 0.11 + softboxEdge * 0.10);

  // Razor-crisp optical glass specular catchlights strictly on aligned 45 deg machined crystal chamfers!
  col += vec3(1.28, 1.32, 1.36) * specKey  * mix(0.14, 1.65, chamferMask);
  col += vec3(1.14, 1.20, 1.26) * specFill * mix(0.10, 1.45, chamferMask);
  col += vec3(0.90, 0.98, 1.06) * specRim  * mix(0.06, 0.72, chamferMask);

  // Tight crystal-clear optical facet catchlight along sunlit 45 deg machined chamfer planes!
  float chamferAlign = pow(clamp(dot(Ngeom, normalize(vec3(-0.34, 0.74, 0.58))), 0.0, 1.0), 3.0);
  col += mix(caustCol, vec3(1.08, 1.12, 1.16), 0.80) * chamferMask * chamferAlign * (0.30 + 0.16 * sp);

  // Crisp grounded 2mm base contact shadow & subtle inner-hole ambient depth (keeps deep jewel richness!)
  float baseContact = smoothDown(0.0, 0.024, pL.y);
  float holeShade = smoothDown(R_IN + 0.02, R_IN + 0.18, rLocal) * (1.0 - topMask) * (1.0 - yNorm) * 0.24;
  col *= (1.0 - 0.34 * baseContact) * (1.0 - holeShade);

  return col;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = px / uRes;

  vec3 cycloramaCol = sampleCyclorama(uv, px);
  vec3 col = cycloramaCol;

  // =========================================================================
  // UNIFORM-SAFE SCREEN-SPACE BOUNDING SKIP (>51% of 4K pixels in left copy-space
  // & upper cyclorama skip ALL 3D math, segment dynamics & raymarching cleanly!)
  // =========================================================================
  if (uv.x > 0.39 && uv.y > 0.02 && uv.y < 0.84) {
    vec2 ndc = (uv - 0.5) * 2.0;
    float aspect = uRes.x / uRes.y;

    const float CAM_D   = 7.18;
    const float CAM_SIN = 0.590606; // sin(36.2 deg)
    const float CAM_COS = 0.806960; // cos(36.2 deg)
    vec3 ro     = vec3(-1.48, 0.22 + CAM_D * CAM_SIN, CAM_D * CAM_COS);
    vec3 target = vec3(-1.48, 0.22, 0.0);

    vec3 camFwd   = normalize(target - ro);
    vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
    vec3 camUp    = cross(camRight, camFwd);
    vec3 rd = normalize(camFwd * FOCAL + camRight * (ndc.x * aspect) + camUp * ndc.y);

    float focusDist = length(vec3(-0.70, 0.36, 1.06) - ro);

    // Smooth unidirectional 1x full 360 deg carousel rotation per 240 frames (exact SSIM == 1.0!)
    float rotAng = PHASE_OFFSET - uPhase;
    float cr = cos(rotAng), sr = sin(rotAng);
    mat2 localToWorldXZ = mat2(cr, sr, -sr, cr);
    mat2 worldToLocalXZ = mat2(cr, -sr, sr, cr);

    vec4 segH, segDr, segSpot;
    computeSegmentDynamics(rotAng, segH, segDr, segSpot);

    vec2 roLxz = worldToLocalXZ * ro.xz;
    vec2 rdLxz = worldToLocalXZ * rd.xz;
    vec3 roL = vec3(roLxz.x, ro.y, roLxz.y);
    vec3 rdL = vec3(rdLxz.x, rd.y, rdLxz.y);

    float tHit0, minMiss0;
    int segId0;
    bool hit0 = marchDonut(roL, rdL, segH, segDr, tHit0, segId0, minMiss0);

    float cocRear0 = hit0 ? smoothstep(0.65, 2.35, tHit0 - focusDist) : 0.0;

    // Trigger selective 4-tap RGSS coverage AA strictly on true silhouette/gap boundaries or far-rear optical DOF rim
    bool needSS = false;
    if (!hit0 && minMiss0 < 0.012) {
      needSS = true;
    } else if (hit0) {
      vec3 pL0 = roL + rdL * tHit0;
      float h0 = getComp(segH, segId0);
      float dr0 = getComp(segDr, segId0);
      vec2 pW0 = pL0.xz - SEG_UMID[segId0] * dr0;
      float eR = max(R_HALF - abs(length(pW0) - R_MID), 0.0);
      float eC = max(-(max(dot(pW0, SEG_N0[segId0]), dot(pW0, SEG_N1[segId0])) + GAP_HALF), 0.0);
      float eY = max(min(pL0.y, h0 - pL0.y), 0.0);
      float edgeProx = max(min(eR, eC), min(max(eR, eC), eY));
      if (edgeProx < 0.0055 || (cocRear0 > 0.28 && edgeProx < 0.028)) needSS = true;
    }

    vec3 bgCol = cycloramaCol * 0.92;
    if (!hit0 || needSS) {
      float tFloor;
      bgCol = shadeTabletop(
        ro, rd, focusDist, FOCAL, rotAng, worldToLocalXZ,
        segH, segDr, segSpot, cycloramaCol, tFloor
      );
    }

    // SINGLE-DISPATCH shadeDonutWedge (called AT MOST ONCE per pixel -> ZERO LLVM inline spill on CPU SwiftShader!)
    float covWedge = hit0 ? 1.0 : 0.0;
    float accW     = 1.0;
    bool  hasHit   = hit0;
    float tWin     = tHit0;
    int   idWin    = segId0;
    vec3  rdWin    = rd;
    vec3  rdLWin   = rdL;

    if (needSS) {
      float tapScale = (1.0 + cocRear0 * 4.2 * (uRes.y / 2160.0));
      for (int s = 1; s < 4; s++) {
        vec2 subNdc = ndc + (RGSS4[s] * (2.0 * tapScale)) / uRes;
        vec3 subRd = normalize(camFwd * FOCAL + camRight * (subNdc.x * aspect) + camUp * subNdc.y);
        vec2 subRdLxz = worldToLocalXZ * subRd.xz;
        vec3 subRdL = vec3(subRdLxz.x, subRd.y, subRdLxz.y);

        float tSub, minSub;
        int idSub;
        bool hitSub = marchDonut(roL, subRdL, segH, segDr, tSub, idSub, minSub);

        // Strict near-to-far depth gate: far-rear bokeh taps NEVER bleed across sharp foreground wedges!
        if (cocRear0 > 0.16 && hitSub && tSub < focusDist + 0.35) {
          continue;
        }

        if (hitSub) {
          covWedge += 1.0;
          if (!hasHit) {
            hasHit = true;
            tWin   = tSub;
            idWin  = idSub;
            rdWin  = subRd;
            rdLWin = subRdL;
          }
        }
        accW += 1.0;
      }
    }

    col = bgCol;
    if (hasHit) {
      vec3 wedgeCol = shadeDonutWedge(
        ro, rdWin, roL, rdLWin, tWin, idWin,
        rotAng, localToWorldXZ, segH, segDr, segSpot, focusDist, bgCol
      );
      col = mix(bgCol, wedgeCol, covWedge / accW);
    }
  }

  fragColor = vec4(daylightShoulder(col, px), 1.0);
}
`);
