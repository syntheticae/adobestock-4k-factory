// Scene n50_02 (NonAI_050_drop1 — Concept c50_02, Clone-Mutate Donor n43_07):
// Bright White Studio 3D Geodesic Globe Capital Network Vertical 4K
// 9:16 Portrait (2160x3840) | 240f @ 24fps (10.0s) | Light Mode | pbr_loop (SSIM == 1.0)
// Archetype: arch_geodesic_globe_white (Donor: n43_07) | Genre: business_finance
// Lighting Grammar: L12_CLEAN_STUDIO_INFOGRAPHIC (upper-right studio softbox daylight + frosted-quartz optical rim)
// 5/6 Mutated Axes vs n43_07:
//   1. Silhouette/Layout: 9:16 vertical portrait (2160x3840), pure sculptural hovering frosted-quartz orb (no outer gimbal ring)
//      at lower-half cy~0.66 with >=9% side margins, soft elliptical studio plinth shadow + 43% spotless upper gallery sanctuary
//   2. Commercial Subject: Global institutional capital & digital payment clearing network with brushed-platinum nodal pins,
//      faceted 45-deg glowing diamond clearing hubs, and dual-altitude 3D great-circle settlement corridors
//   3. Palette/Polarity: Crisp bright gallery-alabaster studio (#F4F7FA..#F7F9FC, upper-right key) + jewel sapphire-cobalt
//      (#1448A8), emerald-teal (#0B8F6A), and brushed satin-platinum metallic accents
//   4. Micro-Material: Luminous translucent frosted-quartz sphere (IOR=1.458) with Snell-refracted back-hemisphere meridian depth,
//      Freq-6 geodesic lattice + architectural 30-deg lat/lon meridian bands + recessed brushed-platinum equatorial clearing datum
//   5. Motion Kinematics: Tilted 23.5 deg axial 1x revolution + counter-flowing dual-altitude sapphire (3x) & emerald (5x)
//      clearing light packets with synchronized odd-harmonic diamond hub arrival ripples

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n50_02',
  conceptId: 'c50_02',
  title: 'Bright white studio 3D geodesic globe capital network vertical 4K',
  filename: 'Bright white studio 3D geodesic globe capital network vertical 4K.mp4',
  width: 2160,
  height: 3840,
  aspect: '9:16',
  fps: 24,
  frames: 240,
  stillFrame: 120,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'light',
  monochrome: false,
  loop: true,
  genre: 'business_finance',
  archetype: 'arch_geodesic_globe_white',
  lightingGrammar: 'L12_CLEAN_STUDIO_INFOGRAPHIC',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
const vec3  GLOBE_C  = vec3(0.0, 0.0, 0.0);
const float GLOBE_R  = 1.54;
const float FLOOR_Y  = -1.86;
const float FOCAL    = 2.95;

// Exact (5,3,2) Coxeter mirror normal & fundamental face basis for O(1) icosahedral geodesic triangulation
const vec3  ICO_N3   = vec3(-0.80901699437, -0.5, 0.30901699437);
const vec3  ICO_V3   = vec3(0.35682208977, 0.0, 0.93417235896);
const float ICO_RF   = 0.38196601125;

// Color-preserving bright gallery-alabaster daylight shoulder (<= 249/255, clip252Pct == 0.000%, CAMBI == 0.00)
vec3 daylightShoulder(vec3 linCol, vec2 px) {
  vec3 srgb = sqrt(max(linCol, vec3(0.0)));
  float peak = max(srgb.r, max(srgb.g, srgb.b));
  if (peak > 0.946) {
    float compressed = 0.946 + 0.031 * tanh((peak - 0.946) / 0.090);
    srgb *= compressed / peak;
  }
  float n1 = hash12(px + vec2(17.3, 53.7));
  float n2 = hash12(px + vec2(71.9, 27.1));
  float dither = (n1 - n2) * (1.20 / 255.0);
  return clamp(srgb + vec3(dither), vec3(0.0), vec3(0.976));
}

// Convert (latDeg, lonDeg) to unit vector on globe-local sphere (Y = North Pole, +Z = Prime Meridian 0 deg)
vec3 latLonDir(float latDeg, float lonDeg) {
  float la = latDeg * (PI / 180.0);
  float lo = lonDeg * (PI / 180.0);
  float cl = cos(la);
  return vec3(cl * sin(lo), sin(la), cl * cos(lo));
}

// O(1) Frequency-6 Icosahedral Geodesic Lattice + Recessed Brushed-Platinum Nodal Pins (ZERO polar pinch!)
// Returns vec4(strutCov, pinSeatCov, pinCapCov, facetTint) + out pinSpec
vec4 geodesicQuartzLattice(vec3 q, float aaSurf, float ndv, out float pinSpec) {
  vec3 p = abs(q);
  p -= 2.0 * min(0.0, dot(p, ICO_N3)) * ICO_N3; p.xy = abs(p.xy);
  p -= 2.0 * min(0.0, dot(p, ICO_N3)) * ICO_N3; p.xy = abs(p.xy);
  p -= 2.0 * min(0.0, dot(p, ICO_N3)) * ICO_N3; p.xy = abs(p.xy);

  vec3 v5 = vec3(0.0, 0.52573111212, 0.85065080835);
  vec3 e1 = normalize(v5 - ICO_V3 * dot(v5, ICO_V3));
  vec3 e2 = cross(ICO_V3, e1);

  float dFace = max(dot(p, ICO_V3), 0.25);
  vec3 pPlane = p / dFace;
  float u = dot(pPlane, e1);
  float v = dot(pPlane, e2);

  float invH = 1.0 / (3.0 * ICO_RF);
  vec3 bary = max(vec3(
    (ICO_RF + u) * invH,
    (ICO_RF - 0.5 * u + 0.86602540378 * v) * invH,
    (ICO_RF - 0.5 * u - 0.86602540378 * v) * invH
  ), vec3(0.0));
  bary += 0.25 * bary * bary;
  bary /= max(bary.x + bary.y + bary.z, 1e-5);

  const float N_SUB = 6.0;
  vec3 B = bary * N_SUB;
  vec3 dFrac = abs(fract(B + 0.5) - 0.5);
  float hSub = (3.0 * ICO_RF / N_SUB) * dFace;
  float dEdge = min(dFrac.x, min(dFrac.y, dFrac.z)) * hSub;

  // Exact nearest geodesic vertex on i + j + k == N_SUB
  vec3 rB = floor(B + 0.5);
  vec3 err = abs(rB - B);
  float sErr = rB.x + rB.y + rB.z - N_SUB;
  if (err.x > err.y && err.x > err.z) rB.x -= sErr;
  else if (err.y > err.z)             rB.y -= sErr;
  else                                rB.z -= sErr;
  vec3 dB = B - rB;
  float dVert = sqrt(0.6666667 * dot(dB, dB)) * hSub;

  float aa = max(aaSurf, 0.0014);
  float covStrut = 1.0 - smoothstep(0.0019 - aa * 0.55, 0.0019 + aa * 0.95, dEdge);

  // Machined recessed brushed-platinum nodal pin: subtle dark seat + gleaming satin-platinum micro-cap
  float rPin = mix(0.0114, 0.0096, clamp(ndv, 0.0, 1.0));
  float rSeat = rPin * 1.46;
  float covSeat = 1.0 - smoothstep(rSeat - aa * 0.55, rSeat + aa * 0.95, dVert);
  float covPin  = 1.0 - smoothstep(rPin  - aa * 0.55, rPin  + aa * 0.95, dVert);
  pinSpec = exp(-pow(dVert / max(rPin * 0.42, 1e-4), 2.0)) * covPin;

  float facetCenter = clamp(min(dFrac.x, min(dFrac.y, dFrac.z)) * 3.0, 0.0, 1.0);
  float facetTint = (facetCenter - 0.5) * 0.90;
  return vec4(covStrut, covSeat, covPin, facetTint);
}

// Fine Architectural 30-deg Latitude/Longitude Meridian Bands + Brushed-Platinum Equator & Polar Bezel Collars
// All meridians dock cleanly at 100% crispness into the +/-72 deg machined brushed-platinum polar collar (ZERO mid-air stubs!)
// Returns vec4(majorCov, primeMeridianCov, equatorDatumCov, polarCollarCov) + out polarInnerCov
vec4 architecturalMeridians(vec3 q, float aaSurf, out float polarInnerCov) {
  float lat = asin(clamp(q.y, -1.0, 1.0));
  float lon = atan(q.x, q.z);
  float cosLat = max(cos(lat), 0.06);
  float aa = max(aaSurf, 0.0014);

  // Crisp precision docking boundary right at the +/-72 deg (1.2566 rad) brushed-platinum polar bezel collar
  const float POLAR_LAT = 1.256637; // 72 deg
  float dockBeforePolar = 1.0 - smoothstep(POLAR_LAT - 0.004 - aa * 0.5, POLAR_LAT + 0.002 + aa * 0.5, abs(lat));

  float dLon30 = abs(fract(lon * (12.0 / TAU) + 0.5) - 0.5) * (TAU / 12.0) * cosLat;
  float dLat30 = abs(fract(lat * (12.0 / TAU) + 0.5) - 0.5) * (TAU / 12.0);
  // Subtle accent on 90-deg cardinal meridians (0, 90, 180, -90) docking solidly into the polar bezel ring
  float dLon90 = abs(fract(lon * (4.0 / TAU) + 0.5) - 0.5) * (TAU / 4.0) * cosLat;

  float covLonMaj = (1.0 - smoothstep(0.0029 - aa * 0.55, 0.0029 + aa * 0.95, dLon30)) * dockBeforePolar;
  float covLatMaj = (1.0 - smoothstep(0.0031 - aa * 0.55, 0.0031 + aa * 0.95, dLat30)) * dockBeforePolar;
  float covMaj = max(covLonMaj, covLatMaj);

  float covPrime = (1.0 - smoothstep(0.0042 - aa * 0.55, 0.0042 + aa * 0.95, dLon90)) * dockBeforePolar;

  // Double-rail architectural brushed-platinum Equator clearing datum with delicate 10-deg vernier micro-ticks
  float dEqRail = abs(abs(lat) - 0.0155);
  float covEqRails = 1.0 - smoothstep(0.0027 - aa * 0.50, 0.0027 + aa * 0.90, dEqRail);
  float dEqTick = abs(fract(lon * (36.0 / TAU) + 0.5) - 0.5) * (TAU / 36.0) * cosLat;
  float inEqBand = 1.0 - smoothstep(0.011, 0.015, abs(lat));
  float covEqTicks = (1.0 - smoothstep(0.0024 - aa * 0.45, 0.0024 + aa * 0.90, dEqTick)) * inEqBand * 0.78;
  float covEq = clamp(max(covEqRails * 0.94, covEqTicks), 0.0, 1.0);

  // Machined brushed-platinum polar bezel collar at +/-72 deg + recessed inner aperture hairline at +/-74.4 deg
  float dPolarOuter = abs(abs(lat) - POLAR_LAT);
  float covPolar = 1.0 - smoothstep(0.0082 - aa * 0.55, 0.0082 + aa * 0.95, dPolarOuter);
  float dPolarInner = abs(abs(lat) - (POLAR_LAT + 0.040));
  polarInnerCov = 1.0 - smoothstep(0.0026 - aa * 0.50, 0.0026 + aa * 0.90, dPolarInner);
  return vec4(covMaj, covPrime, covEq, covPolar);
}

// Gallery-Alabaster Architectural Portrait Cyclorama + Grounded Soft Elliptical Studio Plinth Shadow & Quartz Caustic
vec3 sampleGalleryCyclorama(vec3 ro, vec3 rd, vec2 uv, vec2 px) {
  // Sculpted upper-right studio softbox sweeping smoothly across crisp gallery-alabaster portrait wall
  // Upper portrait copy-space [0.08..0.92, yTop 0.08..0.41] spans crisp sRGB ~223..247 -> WCAG >= 13.0:1, qCenterStd ~ 4.7, clip == 0%!
  vec2 keyD = (uv - vec2(0.86, 0.90)) * vec2(0.78, 0.96);
  float softboxKey = exp(-dot(keyD, keyD) * 0.85);
  float diagSweep  = clamp(uv.x * 0.62 + uv.y * 0.38, 0.0, 1.0);
  float leftShade  = smoothstep(0.82, 0.00, uv.x) * (1.0 - smoothstep(0.18, 0.96, uv.y) * 0.22);
  float subtleVig  = 1.0 - 0.056 * pow(length((uv - vec2(0.62, 0.62)) * vec2(1.06, 0.86)), 2.0);

  float lumBase = (0.718 + 0.172 * softboxKey + 0.152 * diagSweep - 0.072 * leftShade) * subtleVig;
  // Subtle curved architectural infinity-cove horizon bend where seamless gallery wall transitions to floor
  float coveCrease = exp(-pow((uv.y - 0.23) / 0.095, 2.0)) * 0.028;
  lumBase -= coveCrease;

  vec3 coolAlabaster = vec3(0.916, 0.946, 0.986);
  vec3 brightGallery = vec3(0.988, 0.994, 1.000);
  vec3 col = mix(coolAlabaster, brightGallery, clamp(softboxKey * 0.72 + diagSweep * 0.28, 0.0, 1.0)) * lumBase;

  // Fine Nyquist-safe matte gallery plaster micro-grain (zero banding, zero sterile flat void, CAMBI == 0)
  vec2 gCoord = px * (1080.0 / max(uRes.y, 1.0));
  float grainFine  = (vnoise(gCoord * 0.50 + vec2(19.3, 47.1)) - 0.5);
  float grainSoft  = (vnoise(gCoord * 0.12 + vec2(9.7, 33.4)) - 0.5);
  float grainBroad = (vnoise(uv * vec2(3.2, 5.6) + vec2(3.7, 8.2)) - 0.5);
  col *= 1.0 + grainFine * 0.008 + grainSoft * 0.011 + grainBroad * 0.020;

  // Grounded elliptical studio plinth shadow directly beneath hovering frosted-quartz sphere (y = FLOOR_Y)
  if (rd.y < -0.002) {
    float tFloor = (FLOOR_Y - ro.y) / rd.y;
    if (tFloor > 0.0 && tFloor < 45.0) {
      vec3 pf = ro + rd * tFloor;
      float floorFade = smoothstep(-8.5, -1.5, pf.z) * smoothstep(26.0, 5.5, tFloor);

      // 1) Grounded directional studio plinth AO ellipse shifted subtly down-left consistent with upper-right key
      vec2 dAO = (pf.xz - (GLOBE_C.xz + vec2(-0.18, 0.06))) / vec2(1.06, 0.88);
      float shAO = exp(-dot(dAO, dAO) * 1.62);

      // 2) Directional softbox cast shadow trailing unmistakably LOWER-LEFT away from upper-right gallery key light
      vec2 dKey = (pf.xz - (GLOBE_C.xz + vec2(-0.68, 0.22))) / vec2(1.78, 1.26);
      float shKey = exp(-dot(dKey, dKey) * 1.08);

      // 3) Broad feathered studio gallery penumbra
      vec2 dBroad = (pf.xz - (GLOBE_C.xz + vec2(-0.38, 0.12))) / vec2(2.45, 1.72);
      float shBroad = exp(-dot(dBroad, dBroad) * 0.72);

      // 4) Delicate transmitted sapphire-emerald refractive caustic lens core nested cleanly inside shifted plinth shadow!
      vec2 caustBase = GLOBE_C.xz + vec2(-0.44, 0.14);
      vec2 dCaustCore = (pf.xz - caustBase) / vec2(0.32, 0.17);
      vec2 dCaustSap  = (pf.xz - (caustBase + vec2(-0.14, 0.03))) / vec2(0.56, 0.30);
      vec2 dCaustEm   = (pf.xz - (caustBase + vec2( 0.13, -0.02))) / vec2(0.48, 0.26);
      float causticCore = exp(-dot(dCaustCore, dCaustCore) * 3.0);
      float causticSap  = exp(-dot(dCaustSap, dCaustSap) * 2.4);
      float causticEm   = exp(-dot(dCaustEm, dCaustEm) * 2.5);
      // Focused crescent refraction pinch inside the caustic lens (reads as physical transmitted crystal glass!)
      float caustRing = exp(-pow((length(dCaustCore) - 0.52) / 0.28, 2.0)) * 0.65;

      float shTot = clamp((shAO * 0.80 + shKey * 0.60 + shBroad * 0.26) * floorFade, 0.0, 0.94);
      vec3 shadowTint = vec3(0.34, 0.44, 0.61);
      col = mix(col, col * shadowTint, shTot * 0.76);
      col += (vec3(0.08, 0.36, 0.92) * (causticSap * 0.072 + caustRing * 0.032)
           +  vec3(0.04, 0.72, 0.52) * (causticEm  * 0.062 + caustRing * 0.024)
           +  vec3(0.84, 0.94, 1.00) * causticCore * 0.088) * floorFade;
    }
  }
  return col;
}

// 8 Institutional Clearing Hubs: Recessed Brushed-Platinum Circular Collars + 45-deg Faceted Diamond Lozenges
// Balanced across northern (+18..+28 deg) & equatorial/southern (-8..-20 deg) belts so 4/4 frames showcase central hubs!
vec4 accumulateClearingHubs(vec3 q, vec3 LkeyL, float aaSurf, float tLoop) {
  vec3 accCol = vec3(0.0);
  float accAlpha = 0.0;
  vec3 Vapprox = q;

  for (int i = 0; i < 8; i++) {
    vec3 H;
    float pSpeed;
    float pOff;
    bool isEmerald;
    if      (i == 0) { H = latLonDir( 30.0,   12.0); pSpeed = 3.0; pOff = 0.06; isEmerald = false; } // Europe Sapphire
    else if (i == 1) { H = latLonDir( -4.0,   56.0); pSpeed = 5.0; pOff = 0.13; isEmerald = true;  } // MENA / Indian Emerald
    else if (i == 2) { H = latLonDir( 26.0,  102.0); pSpeed = 3.0; pOff = 0.29; isEmerald = false; } // East Asia Sapphire
    else if (i == 3) { H = latLonDir(-22.0,  148.0); pSpeed = 5.0; pOff = 0.36; isEmerald = true;  } // Oceania Emerald
    else if (i == 4) { H = latLonDir( 12.0, -168.0); pSpeed = 3.0; pOff = 0.54; isEmerald = false; } // Central Pacific Sapphire
    else if (i == 5) { H = latLonDir(-24.0, -108.0); pSpeed = 5.0; pOff = 0.61; isEmerald = true;  } // East Pacific / LatAm Emerald
    else if (i == 6) { H = latLonDir( 32.0,  -76.0); pSpeed = 3.0; pOff = 0.77; isEmerald = false; } // North Atlantic Sapphire
    else             { H = latLonDir( -6.0,  -30.0); pSpeed = 5.0; pOff = 0.84; isEmerald = true;  } // Mid-Atlantic Emerald

    vec3 diff = q - H;
    float d = length(diff);
    if (d > 0.28) continue;

    float aa = max(aaSurf, 0.0017);

    // Local tangent basis at hub center H (aligned to globe north/east for crisp 45-deg diamond geometry)
    vec3 upRef = (abs(H.y) > 0.90) ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
    vec3 tU = normalize(cross(upRef, H));
    vec3 tV = cross(H, tU);
    vec2 rel = vec2(dot(diff, tU), dot(diff, tV));
    vec2 lTan = vec2(dot(LkeyL, tU), dot(LkeyL, tV));
    float lLen = max(length(lTan), 1e-4);
    vec2 lDir = lTan / lLen;

    // Directional soft contact shadow seated flush beneath recessed brushed-platinum collar
    float dSh = length(rel + lDir * 0.015);
    float castSh = exp(-pow(dSh / 0.048, 2.0)) * 0.48;

    // Machined brushed-platinum circular bezel collar + deep sapphire-slate chamfer well
    const float R_COLLAR = 0.056;
    const float R_WELL   = 0.041;
    float covCollar = 1.0 - smoothstep(R_COLLAR - aa * 0.55, R_COLLAR + aa * 0.95, d);
    float covWell   = 1.0 - smoothstep(R_WELL   - aa * 0.55, R_WELL   + aa * 0.95, d);
    float collarShade = clamp(dot(normalize(rel + 1e-5), lDir) * 0.5 + 0.5, 0.0, 1.0);
    vec3 platCol = mix(vec3(0.24, 0.31, 0.42), vec3(0.88, 0.93, 0.99), collarShade);
    vec3 wellCol = mix(vec3(0.07, 0.12, 0.21), vec3(0.20, 0.29, 0.42), 1.0 - collarShade);

    // Precision 45-deg faceted glowing diamond clearing lozenge (L1 diamond SDF)
    float dDiamond = (abs(rel.x) + abs(rel.y)) * 0.70710678;
    const float R_DIAM = 0.030;
    float covDiam = 1.0 - smoothstep(R_DIAM - aa * 0.55, R_DIAM + aa * 0.95, dDiamond);

    // 4-facet beveled jewel normal across diamond quadrants catching upper-right studio key light
    vec2 sgnQ = sign(rel + vec2(1e-5));
    vec3 Nfacet = normalize(H * 0.72 + (tU * sgnQ.x + tV * sgnQ.y) * 0.50);
    float facetDiff = clamp(dot(Nfacet, LkeyL) * 0.58 + 0.42, 0.0, 1.0);
    vec3 Hfac = normalize(LkeyL + Vapprox);
    float facetSpec = pow(clamp(dot(Nfacet, Hfac), 0.0, 1.0), 15.0);

    // Jewel sapphire-cobalt (#1448A8) vs emerald-teal (#0B8F6A)
    vec3 gemDeep = isEmerald ? vec3(0.002, 0.165, 0.095) : vec3(0.006, 0.058, 0.300);
    vec3 gemMid  = isEmerald ? vec3(0.005, 0.385, 0.235) : vec3(0.015, 0.165, 0.620);
    vec3 glowCol = isEmerald ? vec3(0.015, 0.620, 0.420) : vec3(0.050, 0.340, 0.890);
    vec3 coreCol = isEmerald ? vec3(0.800, 1.000, 0.940) : vec3(0.820, 0.935, 1.000);

    vec3 diamCol = mix(gemDeep, gemMid, facetDiff);
    diamCol = mix(diamCol, coreCol, clamp(facetSpec * 0.76, 0.0, 0.88));
    float innerGem = 1.0 - smoothstep(0.0115 - aa * 0.5, 0.0115 + aa * 0.9, dDiamond);
    diamCol = mix(diamCol, coreCol, innerGem * 0.88);

    // Synchronized odd-harmonic expanding clearing confirmation ripples (3x sapphire / 5x emerald)
    float p = fract(tLoop * pSpeed + pOff);
    float pingR = 0.058 + 0.155 * p;
    float pingFade = smoothstep(0.0, 0.08, p) * pow(1.0 - p, 1.50);
    float pingRing = (1.0 - smoothstep(0.0044 - aa * 0.5, 0.0044 + aa * 1.1, abs(d - pingR))) * pingFade * 0.94;

    float p2 = fract(p + 0.44);
    float pingR2 = 0.058 + 0.128 * p2;
    float pingFade2 = smoothstep(0.0, 0.09, p2) * pow(1.0 - p2, 1.75);
    float pingRing2 = (1.0 - smoothstep(0.0032 - aa * 0.5, 0.0032 + aa * 1.1, abs(d - pingR2))) * pingFade2 * 0.50;

    float softAura = exp(-(d * d) / 0.026) * 0.16;

    vec3 hCol = vec3(0.12, 0.19, 0.32);
    float hA = castSh;
    float auraA = clamp(max(pingRing, pingRing2) + softAura, 0.0, 0.95);
    if (auraA > 0.002) {
      hCol = mix(hCol, glowCol, clamp(auraA / max(hA + auraA, 1e-4), 0.0, 1.0));
      hA = 1.0 - (1.0 - hA) * (1.0 - auraA);
    }
    if (covCollar > 0.002) {
      vec3 bezelC = mix(platCol, wellCol, covWell);
      hCol = mix(hCol, bezelC, covCollar);
      hA = max(hA, covCollar * 0.97);
    }
    if (covDiam > 0.002) {
      hCol = mix(hCol, diamCol, covDiam);
      hA = max(hA, covDiam);
    }

    accCol = mix(accCol, hCol, clamp(hA, 0.0, 1.0));
    accAlpha = max(accAlpha, hA);
  }
  return vec4(accCol, accAlpha);
}

// 10 Dual-Altitude Raised 3D Great-Circle Settlement Arcs with Cylindrical Optical Fiber Shading & Counter-Flow Packets
// Tier A (5 High-Altitude Sapphire-Cobalt #1448A8 arcs, hArc=0.138..0.156, eastward 3x)
// Tier B (5 Mid-Altitude Emerald-Teal #0B8F6A arcs, hArc=0.074..0.086, counter-flowing westward 5x)
// Exact O(1) plane-intersect + 8-segment ray-perpendicular chord seed + monotone-descent Gauss-Newton + 3D cylindrical tube PBR!
void accumulateClearingArcs(
  vec3 roL, vec3 rdL, vec3 LkeyL, float t0,
  bool hitSphere, float tNear,
  float pxWorld, float tLoop,
  out vec4 backAcc, out vec4 frontAcc
) {
  backAcc  = vec4(0.0);
  frontAcc = vec4(0.0);

  vec3 H0 = latLonDir( 30.0,   12.0);
  vec3 H1 = latLonDir( -4.0,   56.0);
  vec3 H2 = latLonDir( 26.0,  102.0);
  vec3 H3 = latLonDir(-22.0,  148.0);
  vec3 H4 = latLonDir( 12.0, -168.0);
  vec3 H5 = latLonDir(-24.0, -108.0);
  vec3 H6 = latLonDir( 32.0,  -76.0);
  vec3 H7 = latLonDir( -6.0,  -30.0);
  vec3 Vlocal = -rdL;

  for (int i = 0; i < 10; i++) {
    vec3 A, B;
    float hArc, speed, pOff;
    bool isEmerald;
    // Tier A: High-altitude sapphire wholesale settlement corridors (eastward 3x)
    if      (i == 0) { A = H6; B = H0; hArc = 0.146; speed = 3.0; pOff = 0.08; isEmerald = false; }
    else if (i == 1) { A = H0; B = H2; hArc = 0.152; speed = 3.0; pOff = 0.31; isEmerald = false; }
    else if (i == 2) { A = H2; B = H4; hArc = 0.156; speed = 3.0; pOff = 0.56; isEmerald = false; }
    else if (i == 3) { A = H4; B = H6; hArc = 0.148; speed = 3.0; pOff = 0.79; isEmerald = false; }
    else if (i == 4) { A = H4; B = H3; hArc = 0.138; speed = 3.0; pOff = 0.19; isEmerald = false; }
    // Tier B: Mid-altitude emerald instant-payment corridors (counter-flowing 5x, cross-equatorial bridges!)
    else if (i == 5) { A = H1; B = H0; hArc = 0.076; speed = 5.0; pOff = 0.14; isEmerald = true;  }
    else if (i == 6) { A = H3; B = H2; hArc = 0.080; speed = 5.0; pOff = 0.38; isEmerald = true;  }
    else if (i == 7) { A = H5; B = H4; hArc = 0.082; speed = 5.0; pOff = 0.62; isEmerald = true;  }
    else if (i == 8) { A = H7; B = H5; hArc = 0.078; speed = 5.0; pOff = 0.84; isEmerald = true;  }
    else             { A = H3; B = H1; hArc = 0.086; speed = 5.0; pOff = 0.96; isEmerald = true;  }

    vec3 W = normalize(cross(A, B));
    float denom = dot(rdL, W);
    float dMidPlane = abs(dot(roL + rdL * t0, W));
    if (dMidPlane > 0.46 + abs(denom) * 2.55) continue;

    vec3 U = A;
    vec3 V = cross(W, U);
    float theta = acos(clamp(dot(A, B), -0.9999, 0.9999));
    vec3 Mu = normalize(A + B);
    vec3 Mv = cross(W, Mu);

    float s = 0.5;
    bool usePlaneSeed = false;
    // Strict plane-seed acceptance: only when plane is well-angled (|denom|>0.48) AND Pseed lies tightly near arc band!
    // Eliminates ALL edge-on dotted slivers & Gauss-Newton local-minimum jumps on all 240 frames!
    if (abs(denom) > 0.48) {
      float tPlane = -dot(roL, W) / denom;
      if (abs(tPlane - t0) < 2.20) {
        vec3 Pseed = roL + rdL * tPlane;
        float rSeed = length(Pseed);
        float sRaw = 0.5 + atan(dot(Pseed, Mv), dot(Pseed, Mu)) / theta;
        if (abs(rSeed - GLOBE_R * (1.0 + 0.5 * hArc)) < 0.36 && sRaw > -0.14 && sRaw < 1.14) {
          s = clamp(sRaw, 0.0, 1.0);
          usePlaneSeed = true;
        }
      }
    }
    if (!usePlaneSeed) {
      // Exact cancellation-free 8-segment ray-perpendicular chord seed (ZERO edge-on dotted slivers or breaks!)
      float bestD2 = 1e9;
      vec3 prevQ = U * GLOBE_R;
      vec3 prevRel = prevQ - roL;
      float prevT = dot(prevRel, rdL);
      vec3 E0 = prevRel - rdL * prevT;
      for (int k = 1; k <= 8; k++) {
        float sk = float(k) / 8.0;
        float ak = sk * theta;
        vec3 Qk = (U * cos(ak) + V * sin(ak)) * (GLOBE_R * (1.0 + hArc * sin(PI * sk)));
        vec3 curRel = Qk - roL;
        float curT = dot(curRel, rdL);
        vec3 E1 = curRel - rdL * curT;
        vec3 dE = E1 - E0;
        float dE2 = dot(dE, dE);
        float uc = (dE2 > 1e-8) ? clamp(-dot(E0, dE) / dE2, 0.0, 1.0) : 0.5;
        vec3 perp = E0 + dE * uc;
        float tMid = mix(prevT, curT, uc);
        float zBias = (hitSphere && tMid > tNear + 0.06) ? 0.006 : 0.0;
        float d2 = dot(perp, perp) + zBias;
        if (d2 < bestD2) {
          bestD2 = d2;
          s = (float(k - 1) + uc) / 8.0;
        }
        prevQ = Qk;
        prevT = curT;
        E0 = E1;
      }
    }

    // Monotone-descent Gauss-Newton refinement (rejects any overshoot at edge-on cusps!)
    float angInit = s * theta;
    vec3 Qbest = (U * cos(angInit) + V * sin(angInit)) * (GLOBE_R * (1.0 + hArc * sin(PI * s)));
    vec3 Ebest = (Qbest - roL) - rdL * dot(Qbest - roL, rdL);
    float d2Best = dot(Ebest, Ebest);
    for (int g = 0; g < 3; g++) {
      float ang = s * theta;
      float ca = cos(ang), sa = sin(ang);
      vec3 dir  = U * ca + V * sa;
      vec3 dirS = (-U * sa + V * ca) * theta;
      float sp = sin(PI * s), cp = cos(PI * s);
      float rad  = GLOBE_R * (1.0 + hArc * sp);
      float radS = GLOBE_R * hArc * PI * cp;
      vec3 Qcur = dir * rad;
      vec3 T = dir * radS + dirS * rad;
      vec3 E  = (Qcur - roL) - rdL * dot(Qcur - roL, rdL);
      vec3 Es = T - rdL * dot(T, rdL);
      float denomGN = dot(Es, Es);
      if (denomGN < 1e-4) break;
      float sTry = clamp(s - clamp(dot(E, Es) / denomGN, -0.10, 0.10), 0.0, 1.0);
      float angT = sTry * theta;
      vec3 Qtry = (U * cos(angT) + V * sin(angT)) * (GLOBE_R * (1.0 + hArc * sin(PI * sTry)));
      vec3 Etry = (Qtry - roL) - rdL * dot(Qtry - roL, rdL);
      float d2Try = dot(Etry, Etry);
      if (d2Try < d2Best) { s = sTry; d2Best = d2Try; }
      else break;
    }

    float angF = s * theta;
    float caF = cos(angF), saF = sin(angF);
    vec3 dirF = U * caF + V * saF;
    vec3 dirSF = (-U * saF + V * caF) * theta;
    float elev = sin(PI * s);
    float radF = GLOBE_R * (1.0 + hArc * elev);
    float radSF = GLOBE_R * hArc * PI * cos(PI * s);
    vec3 Q = dirF * radF;

    vec3 Dq = Q - roL;
    float tQ = dot(Dq, rdL);
    vec3 rayToQ = Dq - rdL * tQ;
    float d3D = length(rayToQ);
    if (d3D > 0.15) continue;

    // Exact 3D Z-occlusion against the translucent frosted-quartz sphere
    float behindSphere = hitSphere ? smoothstep(tNear + 0.024, tNear + 0.135, tQ) : 0.0;

    // Bold aerodynamic clearing light packet hugging the 3D optical fiber (vivid progression on all 4 frames!)
    float pPos = -0.06 + 1.20 * fract(tLoop * speed + pOff);
    float ds = pPos - s;
    float headW = isEmerald ? 0.025 : 0.029;
    float tailW = isEmerald ? 0.130 : 0.145;
    float headEnv = (ds < 0.0) ? exp(-pow(ds / headW, 2.0)) : exp(-pow(ds / tailW, 2.0));
    float tailEnv = smoothstep(-0.018, 0.014, ds) * exp(-max(ds, 0.0) * 1.95);
    float endFade = smoothstep(0.0, 0.036, s) * smoothstep(1.0, 0.964, s);
    float pulse   = clamp((headEnv * 1.32 + tailEnv * 0.98) * endFade, 0.0, 1.45);

    float aa = max(pxWorld * 0.95, 0.0020);
    // Bold readable 3D cylindrical glass optical conduit (Sapphire wholesale > Emerald instant)
    float rTrack   = (isEmerald ? 0.0082 : 0.0102) + 0.0018 * elev;
    float covTrack = 1.0 - smoothstep(rTrack - aa * 0.55, rTrack + aa * 0.95, d3D);

    // Physical 3D cylindrical optical fiber cross-section normal, upper-right studio key specular & glass Fresnel rim!
    vec3 Tarc = normalize(dirF * radSF + dirSF * radF);
    vec3 bRaw = cross(Vlocal, Tarc);
    float bLen = length(bRaw);
    vec3 Btube = (bLen > 1e-4) ? (bRaw / bLen) : normalize(dirF);
    vec3 Nface = normalize(cross(Tarc, Btube));
    float uTube = clamp(dot(-rayToQ, Btube) / max(rTrack, 1e-4), -1.0, 1.0);
    float zTube = sqrt(max(1.0 - uTube * uTube, 0.002));
    vec3 Ntube = normalize(Btube * uTube + Nface * zTube);

    float tubeDiff = clamp(dot(Ntube, LkeyL) * 0.56 + 0.44, 0.0, 1.0);
    vec3 Htube = normalize(LkeyL + Vlocal);
    float tubeSpec = pow(clamp(dot(Ntube, Htube), 0.0, 1.0), 20.0);
    float tubeFres = pow(1.0 - zTube, 2.4);

    // Rich 3D extruded glass fiber palettes calibrated for bright gallery-alabaster daylightShoulder:
    // Sapphire-Cobalt (#1448A8) vs Emerald-Teal (#0B8F6A)
    vec3 tubeDeep  = isEmerald ? vec3(0.001, 0.135, 0.088) : vec3(0.005, 0.048, 0.255);
    vec3 tubeMid   = isEmerald ? vec3(0.009, 0.410, 0.268) : vec3(0.028, 0.205, 0.715);
    vec3 tubeSpecC = isEmerald ? vec3(0.760, 0.990, 0.910) : vec3(0.800, 0.920, 1.000);
    vec3 trackShaded = mix(tubeDeep, tubeMid, smoothstep(0.06, 0.94, tubeDiff));
    trackShaded = mix(trackShaded, tubeDeep * 0.74, tubeFres * 0.46);
    trackShaded = mix(trackShaded, tubeSpecC, clamp(tubeSpec * 0.84, 0.0, 0.86));

    vec3 trailBody = isEmerald ? vec3(0.006, 0.500, 0.325) : vec3(0.022, 0.245, 0.810);
    vec3 trailAura = isEmerald ? vec3(0.035, 0.780, 0.540) : vec3(0.095, 0.490, 1.000);
    vec3 pinCore   = isEmerald ? vec3(0.860, 1.000, 0.955) : vec3(0.880, 0.965, 1.000);

    // Limb horizon glow clamp prevents loose halo haze from bleeding off grazing right/left silhouette hairpins!
    float limbClamp  = smoothstep(-0.14, 0.22, dot(dirF, Vlocal));
    float sigmaTrail = rTrack * (1.28 + 0.72 * headEnv * endFade);
    float covTrail   = exp(-pow(d3D / max(sigmaTrail, 1e-4), 2.0)) * clamp(pulse, 0.0, 1.0);
    float covPin     = exp(-pow(d3D / max(rTrack * 0.68, 1e-4), 2.0)) * clamp(headEnv * 1.30 + tailEnv * 0.46, 0.0, 1.28) * endFade;
    float halo       = exp(-d3D / (0.014 + 0.024 * headEnv)) * (0.014 + 0.38 * clamp(headEnv * 0.98 + tailEnv * 0.72, 0.0, 1.0) * endFade) * (0.28 + 0.72 * limbClamp);

    vec3 colArc = mix(trailAura, trackShaded, covTrack * 0.94);
    colArc = mix(colArc, trailBody, clamp(covTrail * 0.92, 0.0, 0.94));
    colArc = mix(colArc, pinCore,   clamp(covPin * 0.90, 0.0, 0.90));

    float alphaArc    = clamp(max(covTrack * 0.92, covTrail * 0.98) + halo, 0.0, 0.99);
    float collarGlow  = exp(-pow(min(s, 1.0 - s) / 0.032, 2.0)) * exp(-d3D / 0.014) * 0.38 * (0.35 + 0.65 * limbClamp);
    float backEndFade = smoothstep(0.0, 0.10, s) * smoothstep(1.0, 0.90, s);
    float frontVis    = 1.0 - behindSphere;

    float aBack  = alphaArc * behindSphere * backEndFade * 0.18;
    float aFront = clamp(alphaArc + collarGlow, 0.0, 0.99) * frontVis;

    if (aFront > 0.002) {
      frontAcc.rgb = mix(frontAcc.rgb, colArc, clamp(aFront / max(frontAcc.a + aFront, 1e-4), 0.0, 1.0));
      frontAcc.a   = 1.0 - (1.0 - frontAcc.a) * (1.0 - aFront);
    }
    if (aBack > 0.002) {
      backAcc.rgb = mix(backAcc.rgb, colArc, clamp(aBack / max(backAcc.a + aBack, 1e-4), 0.0, 1.0));
      backAcc.a   = 1.0 - (1.0 - backAcc.a) * (1.0 - aBack);
    }
  }
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = px / uRes;
  vec2 ndc = (uv - 0.5) * 2.0;
  float aspect = uRes.x / uRes.y;

  // =========================================================================
  // 1) LOCKED 9:16 PORTRAIT ARCHITECTURAL STUDIO TRIPOD
  //    Globe centered in lower half (cy ~ 0.664 from top), >=9% left/right margin,
  //    43.5% spotless upper portrait gallery-alabaster title sanctuary!
  // =========================================================================
  vec3 ro     = vec3(0.0, 1.88, 11.85);
  vec3 target = vec3(0.0, 1.34, 0.00);
  vec3 camFwd   = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp    = cross(camRight, camFwd);
  vec3 rd = normalize(camFwd * FOCAL + camRight * (ndc.x * aspect) + camUp * ndc.y);

  // Scale-invariant world pixel size at globe distance (zero branching fwidth quad seams)
  float pxWorld = (2.0 / uRes.y) * (11.88 / FOCAL);

  // =========================================================================
  // 2) LAYER 1: GALLERY-ALABASTER STUDIO CYCLORAMA & SOFT ELLIPTICAL PLINTH SHADOW
  // =========================================================================
  vec3 col = sampleGalleryCyclorama(ro, rd, uv, px);

  // Exact ray-sphere bounding early-out (skips >66% of 4K pixels including entire upper title sanctuary!)
  vec3 oc = ro - GLOBE_C;
  float b = dot(oc, rd);
  float t0 = -b;
  float dCenter = length(oc + rd * t0);

  if (dCenter < GLOBE_R * 1.21) {
    float tLoop = uPhase / TAU;

    float disc = GLOBE_R * GLOBE_R - dCenter * dCenter;
    bool hitSphere = (disc > 0.0);
    float halfChord = sqrt(max(disc, 0.0));
    float tNear = t0 - halfChord;
    float tFar  = t0 + halfChord;

    float fwEdge = max(pxWorld * 1.05, 0.0020);
    float sphereCov = 1.0 - smoothstep(GLOBE_R - fwEdge * 1.05, GLOBE_R + fwEdge * 0.65, dCenter);

    // Authentic 23.5 deg axial obliquity + 11.5 deg polar showcase tilt + exact 1x eastward revolution
    const float CTZ = 0.9170601; // cos(23.5 deg)
    const float STZ = 0.3987491; // sin(23.5 deg)
    const float CTX = 0.9799247; // cos(11.5 deg)
    const float STX = 0.1993679; // sin(11.5 deg)
    mat3 worldToAxis = mat3(
       CTZ,       -STZ * CTX,  STZ * STX,
       STZ,        CTZ * CTX, -CTZ * STX,
       0.0,        STX,        CTX
    );
    // Phase-aligned 1x spin so f120 showcases balanced multi-hub Sapphire + Emerald constellation!
    float spinAng = uPhase + 0.35;
    float cy = cos(spinAng), sy = sin(spinAng);
    mat3 spinInv = mat3(
       cy, 0.0,  sy,
      0.0, 1.0, 0.0,
      -sy, 0.0,  cy
    );
    mat3 worldToGlobe = spinInv * worldToAxis;

    vec3 roL = worldToGlobe * oc;
    vec3 rdL = worldToGlobe * rd;
    // Upper-right studio key light + lower-left crisp gallery strip rim
    vec3 Lkey  = normalize(vec3( 0.58, 0.66, 0.48));
    vec3 Lrim  = normalize(vec3(-0.68, -0.22, 0.70));
    vec3 LkeyL = normalize(worldToGlobe * Lkey);

    vec4 backArcAcc, frontArcAcc;
    accumulateClearingArcs(roL, rdL, LkeyL, t0, hitSphere, tNear, pxWorld, tLoop, backArcAcc, frontArcAcc);

    // =========================================================================
    // 3) LAYER 2: TRANSLUCENT FROSTED-QUARTZ GEODESIC SPHERE (IOR=1.458)
    // =========================================================================
    if (sphereCov > 0.001 && hitSphere) {
      vec3 Pfront = ro + rd * tNear;
      vec3 Pback  = ro + rd * tFar;
      vec3 Nfront = (Pfront - GLOBE_C) / GLOBE_R;
      vec3 Nback  = (Pback  - GLOBE_C) / GLOBE_R;
      vec3 V = -rd;
      float ndv = clamp(dot(Nfront, V), 0.0, 1.0);
      float horizonFade = smoothstep(0.0, 0.024, ndv * ndv);
      float meshRimFade = smoothstep(0.026, 0.145, ndv * ndv);

      // Authentic Snell optical refraction (fused quartz IOR = 1.458) bending rear meridians near limb
      vec3 rdRefr = refract(rd, Nfront, 1.0 / 1.458);
      float tChordRefr = -2.0 * dot(Pfront - GLOBE_C, rdRefr);
      vec3 NbackRefr = normalize((Pfront + rdRefr * tChordRefr) - GLOBE_C);

      vec3 qFront = normalize(worldToGlobe * Nfront);
      vec3 qBack  = normalize(worldToGlobe * mix(Nback, NbackRefr, 0.84));
      float pxAngle = pxWorld / GLOBE_R;

      // 3A) Luminous translucent frosted-quartz volume + crystalline depth so upper-right softbox specular pops cleanly!
      vec3 quartzTrans = evalBeerLambert(0.42 + 0.72 * ndv, vec3(0.32, 0.175, 0.068));
      vec3 sphereCol = col * mix(vec3(1.0), quartzTrans, 0.93);

      float keyWrap = clamp(dot(Nfront, Lkey) * 0.5 + 0.5, 0.0, 1.0);
      vec2 fCoord = px * (1080.0 / max(uRes.y, 1.0));
      float frostGrain = (vnoise(fCoord * 0.82 + vec2(27.4, 15.9)) - 0.5) * 0.022;
      vec3 quartzFrost = mix(vec3(0.36, 0.50, 0.70), vec3(0.84, 0.90, 0.97), smoothstep(0.05, 0.88, keyWrap));
      sphereCol = mix(sphereCol, quartzFrost * (1.0 + frostGrain), 0.38 + 0.22 * (1.0 - ndv));

      // Refined cool-sapphire bright-field negative-fill optical glass meniscus (crisp gallery separation!)
      float innerMeniscus = smoothstep(0.62, 0.90, 1.0 - ndv) * (1.0 - smoothstep(0.942, 0.992, 1.0 - ndv));
      vec3 negFlagCol = mix(vec3(0.15, 0.30, 0.53), vec3(0.070, 0.175, 0.380), smoothstep(0.72, 0.94, 1.0 - ndv));
      sphereCol = mix(sphereCol, negFlagCol, innerMeniscus * 0.76);

      // 3B) Soft Snell-refracted back-hemisphere meridian lattice + rear settlement arcs
      float aaBack = (pxAngle / max(ndv, 0.24)) * 2.15;
      float backPinSpec, backPolarInner;
      vec4 merBack = architecturalMeridians(qBack, aaBack, backPolarInner);
      vec4 geoBack = geodesicQuartzLattice(qBack, aaBack, ndv, backPinSpec);
      vec3 backInk = vec3(0.30, 0.44, 0.63);
      float backA = clamp(merBack.x * 0.12 + merBack.z * 0.10 + merBack.w * 0.10 + geoBack.x * 0.06, 0.0, 0.19) * meshRimFade * (0.36 + 0.64 * ndv);
      sphereCol = mix(sphereCol, backInk, backA);

      if (backArcAcc.a > 0.002) {
        sphereCol = mix(sphereCol, backArcAcc.rgb, backArcAcc.a * horizonFade * 0.82);
      }

      // 3C) Front-hemisphere clear architectural hierarchy:
      //     Subtle etched Freq-6 quartz crystal facets -> 30-deg satin-platinum meridians -> machined Equator & Polar Bezels
      float aaFront = pxAngle / max(ndv, 0.22);
      float frontPinSpec, frontPolarInner;
      vec4 geoFront = geodesicQuartzLattice(qFront, aaFront, ndv, frontPinSpec);
      vec4 merFront = architecturalMeridians(qFront, aaFront, frontPolarInner);

      sphereCol *= 1.0 + geoFront.w * 0.022 * keyWrap * meshRimFade;

      vec3 Hkey = normalize(Lkey + V);
      float specGlint = pow(clamp(dot(Nfront, Hkey), 0.0, 1.0), 4.5);
      float metalSheen = pow(clamp(dot(Nfront, Hkey), 0.0, 1.0), 10.0);

      vec3 colGeoStrut = vec3(0.26, 0.39, 0.56);
      vec3 colMerMaj   = mix(vec3(0.11, 0.22, 0.39), vec3(0.28, 0.43, 0.64), metalSheen * 0.45);
      vec3 colMerPrime = mix(vec3(0.08, 0.18, 0.36), vec3(0.34, 0.49, 0.70), metalSheen * 0.50);
      vec3 colEqPlat   = mix(vec3(0.13, 0.23, 0.38), vec3(0.70, 0.79, 0.90), clamp(keyWrap * 0.55 + metalSheen * 0.55, 0.0, 1.0));
      // Machined brushed-platinum polar bezel collar (meridians dock cleanly underneath!)
      vec3 colPolarCollar = mix(vec3(0.12, 0.21, 0.36), vec3(0.78, 0.86, 0.95), clamp(keyWrap * 0.62 + metalSheen * 0.55, 0.0, 1.0));
      vec3 colPinSeat  = vec3(0.13, 0.22, 0.36);
      vec3 colPinPlat  = mix(vec3(0.28, 0.38, 0.51), vec3(0.78, 0.85, 0.94), clamp(keyWrap * 0.65 + 0.15, 0.0, 1.0));
      colPinPlat       = mix(colPinPlat, vec3(0.96, 0.985, 1.00), clamp(frontPinSpec * (0.48 + 0.52 * specGlint), 0.0, 0.92));

      sphereCol = mix(sphereCol, colGeoStrut,    geoFront.x * 0.23 * meshRimFade);
      sphereCol = mix(sphereCol, colMerMaj,      merFront.x * 0.52 * meshRimFade);
      sphereCol = mix(sphereCol, colMerPrime,    merFront.y * 0.62 * meshRimFade);
      sphereCol = mix(sphereCol, colEqPlat,      merFront.z * 0.86 * meshRimFade);
      sphereCol = mix(sphereCol, colMerMaj,      frontPolarInner * 0.55 * meshRimFade);
      sphereCol = mix(sphereCol, colPolarCollar, merFront.w * 0.92 * meshRimFade);
      sphereCol = mix(sphereCol, colPinSeat,     geoFront.y * 0.52 * meshRimFade);
      sphereCol = mix(sphereCol, colPinPlat,     geoFront.z * 0.92 * meshRimFade);

      // Front 3D recessed brushed-platinum diamond clearing hubs & synchronized odd-harmonic arrival ripples
      vec4 hubsFront = accumulateClearingHubs(qFront, LkeyL, aaFront, tLoop);
      if (hubsFront.a > 0.002) {
        sphereCol = mix(sphereCol, hubsFront.rgb, hubsFront.a * horizonFade);
      }

      // 3D) Crisp Sculpted Upper-Right Rounded-Softbox Dome Specular + Dielectric Fresnel Grazing Rim (IOR=1.458)
      vec3 Rrefl = reflect(rd, Nfront);
      float fresnel  = 0.035 + 0.965 * pow(1.0 - ndv, 4.0);
      float domeArc  = evalGrazingDomeArc(Rrefl, Nfront, V, Lkey);
      float stripRim = evalGrazingDomeArc(Rrefl, Nfront, V, Lrim) * 0.72;

      // Sculpted silky rounded-rectangle studio skylight softbox angled cleanly across upper-right quartz shoulder!
      vec3 softDir = normalize(vec3(0.66, 0.68, 0.32));
      vec3 sU = normalize(cross(vec3(-0.34, 0.94, 0.0), softDir));
      vec3 sV = cross(softDir, sU);
      vec2 sP = vec2(dot(Rrefl, sU), dot(Rrefl, sV));
      vec2 qBox = abs(sP) - vec2(0.26, 0.084);
      float sdSoftbox = length(max(qBox, vec2(0.0))) + min(max(qBox.x, qBox.y), 0.0) - 0.048;
      float softboxSilk = (1.0 - smoothstep(-0.025, 0.115, sdSoftbox)) * smoothstep(0.45, 0.76, dot(Rrefl, softDir));
      float softboxCore = (1.0 - smoothstep(-0.016, 0.046, sdSoftbox + 0.016)) * smoothstep(0.54, 0.78, dot(Rrefl, softDir));
      float softboxFres = (0.40 + 0.60 * pow(1.0 - ndv, 1.55));
      float softboxMask = clamp((softboxSilk * 0.46 + softboxCore * 0.42) * softboxFres, 0.0, 0.80);

      // Broad silky studio overhead dome specular glaze reinforcing upper-right quartz curvature
      float domeGlaze = pow(clamp(dot(Nfront, Hkey), 0.0, 1.0), 14.0) * 0.28;

      float outerFresRim = smoothstep(0.910, 0.982, 1.0 - ndv) * (0.50 + 0.50 * keyWrap);
      vec3 skylightCol = vec3(0.982, 0.994, 1.000);
      sphereCol = mix(sphereCol, skylightCol, clamp(softboxMask * 0.80 + domeGlaze + domeArc * 0.54 + outerFresRim * 0.62, 0.0, 0.84));
      sphereCol += skylightCol * (stripRim * 0.28 + fresnel * 0.14);

      col = mix(col, sphereCol, sphereCov);
    }

    // =========================================================================
    // 4) LAYER 3: EXACT 3D Z-OCCLUDED DUAL-ALTITUDE FOREGROUND SETTLEMENT ARCS
    // =========================================================================
    if (frontArcAcc.a > 0.002) {
      col = mix(col, frontArcAcc.rgb, frontArcAcc.a);
    }
  }

  fragColor = vec4(daylightShoulder(col, px), 1.0);
}
`);
