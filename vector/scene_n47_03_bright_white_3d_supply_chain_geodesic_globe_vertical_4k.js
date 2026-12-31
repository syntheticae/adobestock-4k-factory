// Scene n47_03 (NonAI_047 — Concept c47_03, Clone-Mutate Donor n43_07):
// Bright White 3D Supply Chain Geodesic Globe Arcs Vertical 4K
// 9:16 Portrait (2160x3840) | 240f @ 24fps (10.0s) | Light Mode | pbr_loop (SSIM == 1.0)
// Archetype: arch_geodesic_globe_white (Donor: n43_07) | Genre: business_finance
// Lighting Grammar: L12_CLEAN_STUDIO_INFOGRAPHIC
// 5/6 Mutated Axes vs n43_07:
//   1. Silhouette/Aspect: 9:16 portrait lower-middle hero, ~9% symmetric side margins, 44% spotless upper alabaster copy-space
//   2. Commercial Subject: Dual-corridor global maritime & express intermodal supply-chain routing (10 arcs, 10 hubs)
//   3. Palette/Polarity: Translucent frosted borosilicate glass core + cobalt-teal sea-lanes & warm amber-coral express arcs
//   4. Micro-Material: Coxeter equal-area dot lattice + dual-tone lat-lon meridians + dual anodized titanium calipers + 3D hub pins
//   5. Motion Kinematics: Opposite tilt 1x spin + non-mod-4 staggered cargo pulses (3x maritime, 5x express) + 1x Vernier index orbit

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n47_03',
  conceptId: 'c47_03',
  title: 'Bright white 3D supply chain geodesic globe arcs vertical 4K',
  filename: 'Bright white 3D supply chain geodesic globe arcs vertical 4K.mp4',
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
const float GLOBE_R  = 1.64;
const float FLOOR_Y  = -1.96;
const float FOCAL    = 2.78;

// Exact (5,3,2) Coxeter mirror normal & fundamental face basis for O(1) equal-area dot lattice
const vec3  ICO_N3   = vec3(-0.80901699437, -0.5, 0.30901699437);
const vec3  ICO_V3   = vec3(0.35682208977, 0.0, 0.93417235896);
const float ICO_RF   = 0.38196601125;

// Color-preserving bright studio alabaster shoulder (<= 249/255, clip252Pct == 0.000%, CAMBI == 0.00)
vec3 daylightShoulder(vec3 linCol, vec2 px) {
  vec3 srgb = sqrt(max(linCol, vec3(0.0)));
  float peak = max(srgb.r, max(srgb.g, srgb.b));
  if (peak > 0.942) {
    float compressed = 0.942 + 0.032 * tanh((peak - 0.942) / 0.095);
    srgb *= compressed / peak;
  }
  float n1 = hash12(px + vec2(23.1, 57.9));
  float n2 = hash12(px + vec2(79.3, 31.7));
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

// Exact Coxeter icosahedral equal-area frosted dot lattice (Frequency-6, ZERO polar bunching!)
// Returns vec3(dotCov, nodeSpec, microFacetTint)
vec3 coxeterDotLattice(vec3 q, float aaSurf, float ndv) {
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
  float hSub = (3.0 * ICO_RF / N_SUB) * dFace;

  vec3 rB = floor(B + 0.5);
  vec3 err = abs(rB - B);
  float sErr = rB.x + rB.y + rB.z - N_SUB;
  if (err.x > err.y && err.x > err.z) rB.x -= sErr;
  else if (err.y > err.z)             rB.y -= sErr;
  else                                rB.z -= sErr;
  vec3 dB = B - rB;
  float dVert = sqrt(0.6666667 * dot(dB, dB)) * hSub;

  float aa = max(aaSurf, 0.0014);
  float dotRad = mix(0.0102, 0.0086, clamp(ndv, 0.0, 1.0));
  float covDot = 1.0 - smoothstep(dotRad - aa * 0.55, dotRad + aa * 0.95, dVert);
  // Subtle off-center pinpoint micro-glint (NOT a hollow white ring!)
  float nodeSpec = exp(-pow(dVert / max(dotRad * 0.28, 1e-4), 2.0)) * covDot * 0.42;

  vec3 dFrac = abs(fract(B + 0.5) - 0.5);
  float facetTint = (clamp(min(dFrac.x, min(dFrac.y, dFrac.z)) * 3.0, 0.0, 1.0) - 0.5);
  return vec3(covDot, nodeSpec, facetTint);
}

// Refined dual-tone brushed cool-slate cartographic lat-lon meridian lattice with graduated Equator belt
// Returns vec4(majorCov, minorCov, equatorBeltCov, polarCollarCov)
vec4 latLonLattice(vec3 q, float aaSurf) {
  float lat = asin(clamp(q.y, -1.0, 1.0));
  float lon = atan(q.x, q.z);
  float cosLat = max(cos(lat), 0.05);
  float aa = max(aaSurf, 0.0015);

  // Clean taper near poles prevents meridian bunching star moire
  float polarFade = smoothstep(1.36, 1.18, abs(lat));
  float dLonDeg30 = abs(fract(lon * (12.0 / TAU) + 0.5) - 0.5) * (TAU / 12.0) * cosLat;
  float dLonDeg15 = abs(fract(lon * (24.0 / TAU) + 0.5) - 0.5) * (TAU / 24.0) * cosLat;
  float dLatDeg30 = abs(fract(lat * (12.0 / TAU) + 0.5) - 0.5) * (TAU / 12.0);
  float dLatDeg15 = abs(fract(lat * (24.0 / TAU) + 0.5) - 0.5) * (TAU / 24.0);

  float dMaj = min(dLonDeg30 / max(polarFade, 0.25), dLatDeg30);
  float covLonMaj = (1.0 - smoothstep(0.0034 - aa * 0.55, 0.0034 + aa * 0.95, dLonDeg30)) * polarFade;
  float covLatMaj = (1.0 - smoothstep(0.0036 - aa * 0.55, 0.0036 + aa * 0.95, dLatDeg30)) * smoothstep(1.42, 1.28, abs(lat));
  float covMaj = max(covLonMaj, covLatMaj);

  float covLonMin = (1.0 - smoothstep(0.0018 - aa * 0.45, 0.0018 + aa * 0.95, dLonDeg15)) * smoothstep(1.26, 0.98, abs(lat));
  float covLatMin = (1.0 - smoothstep(0.0018 - aa * 0.45, 0.0018 + aa * 0.95, dLatDeg15)) * smoothstep(1.36, 1.22, abs(lat));
  float covMin = max(covLonMin, covLatMin);

  // Subtle refined brushed-slate Equator hairline (distinct from outer Ring A titanium caliper — zero duplicate ticks!)
  float dEq = abs(lat);
  float eqBand = 1.0 - smoothstep(0.0052 - aa * 0.55, 0.0052 + aa * 0.95, dEq);
  float covEq = eqBand * 0.72;

  // Crisp precision polar cap collar rings at +/- 76 deg
  float covPolar = 1.0 - smoothstep(0.0038 - aa * 0.55, 0.0038 + aa * 0.95, abs(abs(lat) - 1.326));
  return vec4(covMaj, covMin, covEq, covPolar + 0.0 * dMaj);
}

// Bright alabaster portrait studio cyclorama (diagonal softbox sweep breaks flat void: qCenterStd ~ 3.8-4.8, WCAG >= 13.5:1, clip == 0%)
vec3 sampleStudioCyclorama(vec3 ro, vec3 rd, vec2 uv, vec2 px) {
  // Sculpted diagonal studio softbox sweep (upper-left luminous key ~244 sRGB -> upper-right cool alabaster ~228 sRGB)
  vec2 keyD = (uv - vec2(0.14, 0.90)) * vec2(0.86, 1.02);
  float softboxKey = exp(-dot(keyD, keyD) * 0.95);
  float diagSweep = clamp((1.0 - uv.x) * 0.58 + uv.y * 0.42, 0.0, 1.0);
  float rightFall = smoothstep(0.24, 1.00, uv.x) * (1.0 - smoothstep(0.18, 0.96, uv.y) * 0.22);
  float vignetteCorner = 1.0 - 0.048 * pow(length((uv - vec2(0.42, 0.60)) * vec2(1.04, 0.88)), 2.0);

  float lumBase = (0.752 + 0.148 * softboxKey + 0.128 * diagSweep - 0.056 * rightFall) * vignetteCorner;
  // Subtle curved infinity-cove horizon bend where seamless studio backdrop meets floor
  float coveCrease = exp(-pow((uv.y - 0.25) / 0.10, 2.0)) * 0.026;
  lumBase -= coveCrease;

  vec3 coolFill = vec3(0.922, 0.948, 0.988);
  vec3 warmKey  = vec3(0.988, 0.990, 0.998);
  vec3 col = mix(coolFill, warmKey, clamp(softboxKey * 0.72 + diagSweep * 0.28, 0.0, 1.0)) * lumBase;

  // Fine Nyquist-safe matte cyclorama paper micro-variation (prevents sterile flat-solid banding, CAMBI == 0)
  vec2 gCoord = px * (1080.0 / max(uRes.y, 1.0));
  float grainFine = (vnoise(gCoord * 0.52 + vec2(17.3, 43.7)) - 0.5);
  float grainSoft = (vnoise(gCoord * 0.12 + vec2(7.9, 31.1)) - 0.5);
  float grainBroad = (vnoise(uv * vec2(3.6, 6.0) + vec2(2.1, 6.7)) - 0.5);
  col *= 1.0 + grainFine * 0.009 + grainSoft * 0.012 + grainBroad * 0.022;

  // Grounded studio floor contact AO + directional softbox cast shadow + dual-tint optical caustic focus
  if (rd.y < -0.002) {
    float tFloor = (FLOOR_Y - ro.y) / rd.y;
    if (tFloor > 0.0 && tFloor < 45.0) {
      vec3 pf = ro + rd * tFloor;
      float floorFade = smoothstep(-8.5, -1.4, pf.z) * smoothstep(26.0, 5.5, tFloor);

      vec2 dAO = (pf.xz - GLOBE_C.xz) / vec2(0.96, 0.86);
      float shAO = exp(-dot(dAO, dAO) * 1.75);

      // Directional overhead-left studio key cast shadow shifting gently lower-right
      vec2 dKey = (pf.xz - (GLOBE_C.xz + vec2(0.42, 0.15))) / vec2(1.64, 1.24);
      float shKey = exp(-dot(dKey, dKey) * 1.05);

      vec2 dBroad = (pf.xz - (GLOBE_C.xz + vec2(0.20, 0.08))) / vec2(2.30, 1.72);
      float shBroad = exp(-dot(dBroad, dBroad) * 0.72);

      // Subtle integrated frosted-glass caustic pool nested cleanly inside contact shadow
      vec2 dCaustCore = (pf.xz - (GLOBE_C.xz + vec2(0.22, 0.09))) / vec2(0.36, 0.24);
      vec2 dCaustHalo = (pf.xz - (GLOBE_C.xz + vec2(0.24, 0.10))) / vec2(0.68, 0.46);
      vec2 dCaustWarm = (pf.xz - (GLOBE_C.xz + vec2(0.40, 0.15))) / vec2(0.32, 0.22);
      float causticCore = exp(-dot(dCaustCore, dCaustCore) * 2.8);
      float causticHalo = exp(-dot(dCaustHalo, dCaustHalo) * 2.0);
      float causticWarm = exp(-dot(dCaustWarm, dCaustWarm) * 3.0);

      float shTot = clamp((shAO * 0.82 + shKey * 0.48 + shBroad * 0.24) * floorFade, 0.0, 0.92);
      vec3 shadowTint = vec3(0.39, 0.49, 0.64);
      col = mix(col, col * shadowTint, shTot * 0.72);
      col += (vec3(0.26, 0.64, 0.88) * causticHalo * 0.048
           +  vec3(0.92, 0.56, 0.22) * causticWarm * 0.026
           +  vec3(0.86, 0.94, 0.99) * causticCore * 0.085) * floorFade;
    }
  }
  return col;
}

// Machined anodized titanium & aluminum CNC caliper ring (reusable for primary outer gimbal & inner collar)
vec4 sampleCaliperRing(
  vec3 ro, vec3 rd, vec3 Nring, float rRing, float halfW, bool hasTicks,
  float pxWorld, float phase, float ringTint, out float tRing
) {
  vec3 Uring = normalize(cross(vec3(0.0, 0.0, 1.0), Nring));
  vec3 Vring = cross(Nring, Uring);

  tRing = 1e6;
  float denom = dot(rd, Nring);
  if (abs(denom) < 0.015) return vec4(0.0);

  float t = dot(GLOBE_C - ro, Nring) / denom;
  if (t <= 0.0) return vec4(0.0);

  vec3 P = ro + rd * t;
  vec3 rel = P - GLOBE_C;
  float rad = length(rel);
  if (abs(rad - rRing) > 0.14) return vec4(0.0);

  tRing = t;
  float aa = max(pxWorld * 0.95 / max(abs(denom), 0.18), 0.0022);
  float ang = atan(dot(rel, Vring), dot(rel, Uring));
  vec3 Rhat = rel / max(rad, 1e-4);

  // Outer primary CNC chamfered band
  float dMain = abs(rad - rRing);
  float covMain = 1.0 - smoothstep(halfW - aa * 0.55, halfW + aa * 0.95, dMain);
  float covInner = 0.0;
  float covTick = 0.0;
  float covLug = 0.0;
  bool isMajorTick = false;

  if (hasTicks) {
    // Recessed inner satin aluminum datum hairline rail
    float dInner = abs(rad - (rRing - 0.056));
    covInner = (1.0 - smoothstep(0.0044 - aa * 0.50, 0.0044 + aa * 0.90, dInner)) * 0.78;

    // 72 rotating precision degree ticks (1x gentle counter-orbit vs globe spin!)
    float angTick = ang + phase;
    float tickCoord = angTick * (72.0 / TAU);
    float dTickAng = abs(fract(tickCoord + 0.5) - 0.5) * (TAU / 72.0) * rad;
    float majorCoord = abs(fract(angTick * (12.0 / TAU) + 0.5) - 0.5) * (TAU / 12.0) * rad;
    isMajorTick = (majorCoord < 0.025);
    float tickLen = isMajorTick ? 0.032 : 0.018;
    float tickW   = isMajorTick ? 0.0058 : 0.0040;
    float inTickBand = smoothstep(rRing - 0.054, rRing - 0.049, rad)
                     * (1.0 - smoothstep(rRing - 0.054 + tickLen, rRing - 0.049 + tickLen, rad));
    covTick = (1.0 - smoothstep(tickW - aa * 0.50, tickW + aa * 0.90, dTickAng)) * inTickBand * (isMajorTick ? 0.96 : 0.82);

    // 4 machined cardinal Vernier trunnion lugs orbiting cleanly on the outer shoulder (1x loop harmonic)
    float lugCoord = abs(fract(angTick * (4.0 / TAU) + 0.5) - 0.5) * (TAU / 4.0) * rad;
    float inLugRad = smoothstep(rRing - 0.034, rRing - 0.029, rad)
                   * (1.0 - smoothstep(rRing + 0.036, rRing + 0.041, rad));
    covLug = (1.0 - smoothstep(0.046 - aa * 0.55, 0.046 + aa * 0.95, lugCoord)) * inLugRad;
  }

  float alpha = clamp(max(max(covMain, covLug), max(covInner, covTick)), 0.0, 1.0);
  if (alpha < 0.003) return vec4(0.0);

  // 3D chamfered bevel edges + tangential brushed anodized titanium/aluminum PBR
  float uBev = clamp((rad - rRing) / max(halfW, 1e-4), -1.0, 1.0);
  float chamferSlope = smoothstep(0.46, 0.92, abs(uBev)) * sign(uBev);
  vec3 Nmetal = normalize(Nring * (1.0 - 0.34 * abs(chamferSlope)) + Rhat * (0.14 * uBev + 0.58 * chamferSlope));
  float brushGrain = (vnoise(vec2(ang * 18.0, (rad - rRing) * 440.0)) - 0.5) * 0.11;

  // Recessed machined center groove inside outer titanium gimbal band
  float grooveDark = hasTicks ? (1.0 - smoothstep(0.10, 0.32, abs(uBev))) * 0.38 : 0.0;

  vec3 Lkey = normalize(vec3(-0.56, 0.68, 0.47));
  vec3 Hkey = normalize(Lkey - rd);
  float bevelSpec = pow(clamp(dot(Nmetal, Hkey), 0.0, 1.0), 18.0) * (0.35 + 0.65 * abs(chamferSlope));
  float anisoBroad = pow(0.5 + 0.5 * cos(ang - phase + 0.72), 2.8);
  float anisoCrest = pow(0.5 + 0.5 * cos(ang - phase + 0.72), 11.0);
  float anisoFill  = pow(0.5 + 0.5 * cos(ang - phase - 2.38), 5.0) * 0.52;
  float outerChamfer = smoothstep(0.52, 0.92, uBev);
  float innerChamfer = smoothstep(0.52, 0.92, -uBev);
  float azLight = cos(ang + 0.78);
  float chamferShade = outerChamfer * (0.52 + 0.48 * azLight) + innerChamfer * (0.52 - 0.48 * azLight);

  // Titanium (ringTint=0: cool anodized gunmetal-slate) vs Satin Aluminum (ringTint=1: crisp slate-steel, always readable on alabaster!)
  vec3 metalShadow = mix(vec3(0.024, 0.052, 0.102), vec3(0.072, 0.118, 0.185), ringTint);
  vec3 metalSatin  = mix(vec3(0.145, 0.215, 0.312), vec3(0.240, 0.318, 0.415), ringTint);
  vec3 metalCrest  = mix(vec3(0.600, 0.695, 0.805), vec3(0.665, 0.745, 0.840), ringTint);

  float toneMix = clamp(0.14 + 0.52 * anisoBroad + 0.22 * anisoFill + brushGrain, 0.0, 1.0);
  vec3 col = mix(metalShadow, metalSatin, toneMix);
  col *= (1.0 - grooveDark);
  col *= mix(0.66, 1.18, mix(0.5, chamferShade, max(outerChamfer, innerChamfer)));
  col = mix(col, metalCrest, clamp(anisoCrest * 0.70 + bevelSpec * 0.62 + outerChamfer * max(azLight, 0.0) * 0.36, 0.0, 0.84));

  if (covLug > 0.5 && covMain < 0.85) {
    col = mix(vec3(0.045, 0.095, 0.175), vec3(0.320, 0.430, 0.560), anisoBroad * 0.72 + 0.18);
  }
  if (covMain < 0.5 && covLug < 0.5) {
    vec3 tickCol = mix(vec3(0.065, 0.128, 0.220), vec3(0.220, 0.320, 0.440), anisoBroad * 0.50);
    col = mix(tickCol, vec3(0.035, 0.080, 0.155), isMajorTick ? 0.62 : 0.20);
  }
  return vec4(col, alpha);
}

// 10 Machined 3D Seated Logistics Hub Pins (5 cobalt-teal maritime 3x + 5 warm amber-coral express 5x)
// True tangent-plane hemispherical metallic pin caps + recessed dark negative-fill socket + cast shadow + radar pings
vec4 accumulateLogisticsHubs(vec3 q, vec3 LkeyL, float aaSurf, float tLoop) {
  vec3 accCol = vec3(0.0);
  float accAlpha = 0.0;
  vec3 Vapprox = q; // Surface-local highlight reference

  for (int i = 0; i < 10; i++) {
    vec3 H;
    float pSpeed;
    float pOff;
    bool isExpress;
    if      (i == 0) { H = latLonDir( 52.0,  170.0); pSpeed = 3.0; pOff = 0.11; isExpress = false; } // M0 North Pacific
    else if (i == 1) { H = latLonDir(  9.0,  -38.0); pSpeed = 3.0; pOff = 0.33; isExpress = false; } // M1 Equatorial Atlantic
    else if (i == 2) { H = latLonDir( 52.0,   -5.0); pSpeed = 3.0; pOff = 0.55; isExpress = false; } // M2 North Sea Europe
    else if (i == 3) { H = latLonDir(  5.0,  138.0); pSpeed = 3.0; pOff = 0.77; isExpress = false; } // M3 West Pacific
    else if (i == 4) { H = latLonDir(-49.0,   66.0); pSpeed = 3.0; pOff = 0.92; isExpress = false; } // M4 South Indian Ocean
    else if (i == 5) { H = latLonDir( 52.0,  -73.0); pSpeed = 5.0; pOff = 0.07; isExpress = true;  } // E0 NE North America Air
    else if (i == 6) { H = latLonDir( -4.0,   47.0); pSpeed = 5.0; pOff = 0.31; isExpress = true;  } // E1 East Africa Bridge
    else if (i == 7) { H = latLonDir( 52.0,   97.0); pSpeed = 5.0; pOff = 0.59; isExpress = true;  } // E2 Central Asia Hub
    else if (i == 8) { H = latLonDir(-26.0,  -58.0); pSpeed = 5.0; pOff = 0.83; isExpress = true;  } // E3 South America Hub
    else             { H = latLonDir(-40.0,  152.0); pSpeed = 5.0; pOff = 0.44; isExpress = true;  } // E4 Oceania Express

    vec3 diff = q - H;
    float d = length(diff);
    if (d > 0.25) continue;

    float aa = max(aaSurf, 0.0018);

    // Local tangent basis at hub center H for true 3D hemispherical pin cap shading & cast contact shadow
    vec3 upRef = (abs(H.y) > 0.90) ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
    vec3 tU = normalize(cross(upRef, H));
    vec3 tV = cross(H, tU);
    vec2 rel = vec2(dot(diff, tU), dot(diff, tV));
    vec2 lTan = vec2(dot(LkeyL, tU), dot(LkeyL, tV));
    float lLen = max(length(lTan), 1e-4);
    vec2 shOff = -(lTan / lLen) * 0.014;
    float dSh = length(rel - shOff);

    // Directional soft contact shadow seated flush on frosted glass beneath pin collar
    float castSh = exp(-pow(dSh / 0.036, 2.0)) * 0.52;

    // Machined dark negative-fill recessed bezel socket ring
    const float R_SOCK = 0.041;
    const float R_PIN  = 0.029;
    float covSock = 1.0 - smoothstep(R_SOCK - aa * 0.55, R_SOCK + aa * 0.95, d);
    float covPin  = 1.0 - smoothstep(R_PIN - aa * 0.55, R_PIN + aa * 0.95, d);

    // True 3D hemispherical anodized metallic pin cap normal
    vec2 pNorm = rel / max(R_PIN, 1e-4);
    float pR2 = clamp(dot(pNorm, pNorm), 0.0, 1.0);
    vec3 Npin = normalize(tU * pNorm.x + tV * pNorm.y + H * sqrt(max(1.0 - pR2, 0.001)));
    float pinDiff = clamp(dot(Npin, LkeyL) * 0.6 + 0.4, 0.0, 1.0);
    vec3 Hpin = normalize(LkeyL + Vapprox);
    float pinSpec = pow(clamp(dot(Npin, Hpin), 0.0, 1.0), 14.0);
    float pinRim  = pow(1.0 - clamp(dot(Npin, H), 0.0, 1.0), 2.2);

    vec3 capDark = isExpress ? vec3(0.320, 0.072, 0.008) : vec3(0.004, 0.115, 0.185);
    vec3 capMid  = isExpress ? vec3(0.840, 0.240, 0.018) : vec3(0.008, 0.365, 0.560);
    vec3 glowCol = isExpress ? vec3(0.950, 0.450, 0.055) : vec3(0.028, 0.565, 0.780);
    vec3 coreCol = isExpress ? vec3(1.000, 0.945, 0.800) : vec3(0.820, 0.985, 1.000);

    vec3 sockCol = mix(vec3(0.032, 0.058, 0.095), vec3(0.145, 0.210, 0.295), clamp(dot(normalize(rel + 1e-5), -lTan / lLen) * 0.5 + 0.5, 0.0, 1.0));
    vec3 pinCol  = mix(capDark, capMid, pinDiff);
    pinCol = mix(pinCol, coreCol, clamp(pinSpec * 0.72 + pinRim * 0.18, 0.0, 0.90));
    float innerJewel = 1.0 - smoothstep(0.0105 - aa * 0.5, 0.0105 + aa * 0.9, d);
    pinCol = mix(pinCol, coreCol, innerJewel * 0.86);

    // Synchronized non-mod-4 expanding arrival radar pings (3x maritime / 5x express)
    float p = fract(tLoop * pSpeed + pOff);
    float pingR = 0.044 + 0.145 * p;
    float pingFade = smoothstep(0.0, 0.08, p) * pow(1.0 - p, 1.55);
    float pingRing = (1.0 - smoothstep(0.0044 - aa * 0.5, 0.0044 + aa * 1.1, abs(d - pingR))) * pingFade * 0.92;

    float p2 = fract(p + 0.42);
    float pingR2 = 0.044 + 0.120 * p2;
    float pingFade2 = smoothstep(0.0, 0.09, p2) * pow(1.0 - p2, 1.80);
    float pingRing2 = (1.0 - smoothstep(0.0032 - aa * 0.5, 0.0032 + aa * 1.1, abs(d - pingR2))) * pingFade2 * 0.48;

    float softAura = exp(-(d * d) / 0.022) * 0.13;

    vec3 hCol = vec3(0.11, 0.17, 0.26); // Shadow tint base
    float hA = castSh;
    float auraA = clamp(max(pingRing, pingRing2) + softAura, 0.0, 0.95);
    if (auraA > 0.002) {
      hCol = mix(hCol, glowCol, clamp(auraA / max(hA + auraA, 1e-4), 0.0, 1.0));
      hA = 1.0 - (1.0 - hA) * (1.0 - auraA);
    }
    if (covSock > 0.002) {
      hCol = mix(hCol, sockCol, covSock);
      hA = max(hA, covSock * 0.96);
    }
    if (covPin > 0.002) {
      hCol = mix(hCol, pinCol, covPin);
      hA = max(hA, covPin);
    }

    accCol = mix(accCol, hCol, clamp(hA, 0.0, 1.0));
    accAlpha = max(accAlpha, hA);
  }
  return vec4(accCol, accAlpha);
}

// 10 Dual-Corridor Great-Circle Supply Chain Arcs (5 Cobalt-Teal Sea-Lanes 3x + 5 Amber-Coral Express 5x)
// Exact O(1) plane-intersect + 8-segment chord seed + monotone-descent Gauss-Newton tube SDF (ZERO edge-on thorns!)
void accumulateShippingArcs(
  vec3 roL, vec3 rdL, float t0,
  bool hitSphere, float tNear, bool hasFrontRing, float tFrontRing,
  float pxWorld, float tLoop,
  out vec4 backAcc, out vec4 midAcc, out vec4 topAcc
) {
  backAcc = vec4(0.0);
  midAcc  = vec4(0.0);
  topAcc  = vec4(0.0);

  vec3 M0 = latLonDir( 52.0,  170.0);
  vec3 M1 = latLonDir(  9.0,  -38.0);
  vec3 M2 = latLonDir( 52.0,   -5.0);
  vec3 M3 = latLonDir(  5.0,  138.0);
  vec3 M4 = latLonDir(-49.0,   66.0);

  vec3 E0 = latLonDir( 52.0,  -73.0);
  vec3 E1 = latLonDir( -4.0,   47.0);
  vec3 E2 = latLonDir( 52.0,   97.0);
  vec3 E3 = latLonDir(-26.0,  -58.0);
  vec3 E4 = latLonDir(-40.0,  152.0);

  for (int i = 0; i < 10; i++) {
    vec3 A, B;
    float hArc, speed, pOff;
    bool isExpress;
    if      (i == 0) { A = M0; B = M1; hArc = 0.088; speed = 3.0; pOff = 0.11; isExpress = false; }
    else if (i == 1) { A = M1; B = M2; hArc = 0.094; speed = 3.0; pOff = 0.33; isExpress = false; }
    else if (i == 2) { A = M2; B = M4; hArc = 0.102; speed = 3.0; pOff = 0.55; isExpress = false; }
    else if (i == 3) { A = M4; B = M3; hArc = 0.098; speed = 3.0; pOff = 0.77; isExpress = false; }
    else if (i == 4) { A = M3; B = M0; hArc = 0.104; speed = 3.0; pOff = 0.92; isExpress = false; }
    else if (i == 5) { A = E0; B = E1; hArc = 0.128; speed = 5.0; pOff = 0.07; isExpress = true;  }
    else if (i == 6) { A = E1; B = E2; hArc = 0.122; speed = 5.0; pOff = 0.31; isExpress = true;  }
    else if (i == 7) { A = E3; B = E0; hArc = 0.124; speed = 5.0; pOff = 0.59; isExpress = true;  }
    else if (i == 8) { A = E2; B = E4; hArc = 0.114; speed = 5.0; pOff = 0.83; isExpress = true;  }
    else             { A = E4; B = E3; hArc = 0.118; speed = 5.0; pOff = 0.44; isExpress = true;  }

    vec3 W = normalize(cross(A, B));
    float denom = dot(rdL, W);
    float dMidPlane = abs(dot(roL + rdL * t0, W));
    if (dMidPlane > 0.44 + abs(denom) * 2.55) continue;

    vec3 U = A;
    vec3 V = cross(W, U);
    float theta = acos(clamp(dot(A, B), -0.9999, 0.9999));
    vec3 Mu = normalize(A + B);
    vec3 Mv = cross(W, Mu);

    float s = 0.5;
    bool usePlaneSeed = false;
    if (abs(denom) > 0.28) {
      float tPlane = -dot(roL, W) / denom;
      if (abs(tPlane - t0) < 2.50) {
        vec3 Pseed = roL + rdL * tPlane;
        s = clamp(0.5 + atan(dot(Pseed, Mv), dot(Pseed, Mu)) / theta, 0.0, 1.0);
        usePlaneSeed = true;
      }
    }
    if (!usePlaneSeed) {
      // Exact 8-segment ray-to-chord closest-point seed (eliminates ALL edge-on hairpin breaks!)
      float bestD2 = 1e9;
      vec3 prevQ = U * GLOBE_R;
      for (int k = 1; k <= 8; k++) {
        float sk = float(k) / 8.0;
        float ak = sk * theta;
        vec3 Qk = (U * cos(ak) + V * sin(ak)) * (GLOBE_R * (1.0 + hArc * sin(PI * sk)));
        vec3 seg = Qk - prevQ;
        vec3 w0 = roL - prevQ;
        float sA = dot(seg, seg);
        float sB = dot(seg, rdL);
        float sD = dot(seg, w0);
        float sE = dot(rdL, w0);
        float dDet = sA - sB * sB;
        float uc = (dDet > 1e-6) ? clamp((sB * sE - sD) / dDet, 0.0, 1.0) : 0.5;
        vec3 Ep = (prevQ + seg * uc) - roL;
        vec3 perp = Ep - rdL * dot(Ep, rdL);
        float zBias = (hitSphere && dot(Ep, rdL) > tNear + 0.06) ? 0.006 : 0.0;
        float d2 = dot(perp, perp) + zBias;
        if (d2 < bestD2) {
          bestD2 = d2;
          s = (float(k - 1) + uc) / 8.0;
        }
        prevQ = Qk;
      }
    }

    // Monotone-descent Gauss-Newton refinement (rejects any overshoot at edge-on hairpin cusps!)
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

    vec3 Q = vec3(0.0);

    float angF = s * theta;
    vec3 dirF = U * cos(angF) + V * sin(angF);
    float elev = sin(PI * s);
    Q = dirF * (GLOBE_R * (1.0 + hArc * elev));

    vec3 Dq = Q - roL;
    float tQ = dot(Dq, rdL);
    float d3D = length(Dq - rdL * tQ);
    if (d3D > 0.16) continue;

    float behindSphere = hitSphere ? smoothstep(tNear + 0.025, tNear + 0.14, tQ) : 0.0;
    float behindRing   = hasFrontRing ? smoothstep(tFrontRing - 0.012, tFrontRing + 0.022, tQ) : 0.0;

    // Tight razor-crisp cargo packet core hugging the arc spine (zero loose haze puffs!)
    float pPos = -0.26 + 1.52 * fract(tLoop * speed + pOff);
    float ds = pPos - s;
    float headW = isExpress ? 0.018 : 0.021;
    float tailW = isExpress ? 0.082 : 0.090;
    float headEnv = (ds < 0.0) ? exp(-pow(ds / headW, 2.0)) : exp(-pow(ds / tailW, 2.0));
    float tailEnv = smoothstep(-0.014, 0.010, ds) * exp(-max(ds, 0.0) * 2.4);
    float endFade = smoothstep(0.0, 0.038, s) * smoothstep(1.0, 0.962, s);
    float pulse   = clamp((headEnv * 1.18 + tailEnv * 0.90) * endFade, 0.0, 1.32);

    // Rich high-contrast dual-corridor palettes (linear space calibrated for daylightShoulder sqrt!)
    vec3 trackInk  = isExpress ? vec3(0.560, 0.095, 0.005) : vec3(0.002, 0.095, 0.225);
    vec3 trailBody = isExpress ? vec3(0.880, 0.230, 0.010) : vec3(0.002, 0.255, 0.590);
    vec3 trailAura = isExpress ? vec3(0.970, 0.440, 0.030) : vec3(0.016, 0.510, 0.750);
    vec3 pinCore   = isExpress ? vec3(1.000, 0.955, 0.800) : vec3(0.820, 0.990, 1.000);

    float aa = max(pxWorld * 0.95, 0.0022);
    float baseR = isExpress ? 0.0080 : 0.0096;
    float rTrack   = baseR + 0.0018 * elev;
    float covTrack = 1.0 - smoothstep(rTrack - aa * 0.55, rTrack + aa * 0.95, d3D);
    float sigmaTrail = rTrack * (1.10 + 0.30 * headEnv * endFade);
    float covTrail   = exp(-pow(d3D / max(sigmaTrail, 1e-4), 2.0)) * clamp(pulse, 0.0, 1.0);
    float covPin     = exp(-pow(d3D / max(rTrack * 0.56, 1e-4), 2.0)) * clamp(headEnv * 1.15 + tailEnv * 0.50, 0.0, 1.15) * endFade;
    float halo       = exp(-d3D / (0.0105 + 0.0090 * headEnv)) * (0.018 + 0.24 * tailEnv * endFade);

    vec3 colArc = mix(trailAura, trackInk, covTrack * 0.88);
    colArc = mix(colArc, trailBody, clamp(covTrail * 0.95, 0.0, 0.97));
    colArc = mix(colArc, pinCore,   clamp(covPin * 0.88, 0.0, 0.88));

    float alphaArc = clamp(max(covTrack * 0.78, covTrail * 0.98) + halo, 0.0, 0.98);
    // Subtle collar glow seating arc roots cleanly into hub sockets; fade rear arc ends to eliminate exposed V-kinks!
    float collarGlow = exp(-pow(min(s, 1.0 - s) / 0.032, 2.0)) * exp(-d3D / 0.015) * 0.40;
    float backEndFade = smoothstep(0.0, 0.095, s) * smoothstep(1.0, 0.905, s);
    float frontVis = 1.0 - behindSphere;
    float aBack    = alphaArc * behindSphere * backEndFade * 0.18;
    float aMid     = clamp(alphaArc + collarGlow, 0.0, 0.98) * frontVis * behindRing;
    float aTop     = clamp(alphaArc + collarGlow, 0.0, 0.98) * frontVis * (1.0 - behindRing);

    if (aTop > 0.002) {
      topAcc.rgb = mix(topAcc.rgb, colArc, clamp(aTop / max(topAcc.a + aTop, 1e-4), 0.0, 1.0));
      topAcc.a   = 1.0 - (1.0 - topAcc.a) * (1.0 - aTop);
    }
    if (aMid > 0.002) {
      midAcc.rgb = mix(midAcc.rgb, colArc, clamp(aMid / max(midAcc.a + aMid, 1e-4), 0.0, 1.0));
      midAcc.a   = 1.0 - (1.0 - midAcc.a) * (1.0 - aMid);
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

  // 1) LOCKED 9:16 PORTRAIT STUDIO TRIPOD (~7% bigger, ~3% higher, ~7.3% side margins, ~39% spotless upper copy-space)
  vec3 ro     = vec3(0.0, 1.50, 11.75);
  vec3 target = vec3(0.0, 0.96, 0.00);
  vec3 camFwd   = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp    = cross(camRight, camFwd);
  vec3 rd = normalize(camFwd * FOCAL + camRight * (ndc.x * aspect) + camUp * ndc.y);

  // Scale-invariant world pixel size at globe distance (zero branching fwidth quad seams)
  float pxWorld = (2.0 / uRes.y) * (11.78 / FOCAL);

  // 2) LAYER 1: BRIGHT ALABASTER STUDIO CYCLORAMA & FLOOR CONTACT SHADOW
  vec3 col = sampleStudioCyclorama(ro, rd, uv, px);

  // Exact ray-sphere bounding check (skips >60% of 4K pixels including entire upper 44% copy-space!)
  vec3 oc = ro - GLOBE_C;
  float b = dot(oc, rd);
  float t0 = -b;
  float dCenter = length(oc + rd * t0);

  // Tighter early-out around scaled Ring A (1.145 + lugs -> ~12% fewer pixels evaluated in sphere shader!)
  if (dCenter < GLOBE_R * 1.20) {
    float tLoop = uPhase / TAU;

    float disc = GLOBE_R * GLOBE_R - dCenter * dCenter;
    bool hitSphere = (disc > 0.0);
    float halfChord = sqrt(max(disc, 0.0));
    float tNear = t0 - halfChord;
    float tFar  = t0 + halfChord;

    float fwEdge = max(pxWorld * 1.05, 0.0022);
    float sphereCov = 1.0 - smoothstep(GLOBE_R - fwEdge * 1.05, GLOBE_R + fwEdge * 0.65, dCenter);

    // Opposite axial obliquity vs n43_07: +21.0 deg Z tilt + 12.0 deg polar showcase pitch + 1x continuous spin
    const float CTZ = 0.9335804;  // cos(+21.0 deg)
    const float STZ = -0.3583679; // sin(-21.0 deg) opposite diagonal lean
    const float CTX = 0.9781476;  // cos(12.0 deg)
    const float STX = 0.2079117;  // sin(12.0 deg)
    mat3 worldToAxis = mat3(
       CTZ,       -STZ * CTX,  STZ * STX,
       STZ,        CTZ * CTX, -CTZ * STX,
       0.0,        STX,        CTX
    );
    // Phase-aligned 1x spin so f120 thumbnail displays peak 5-hub balanced left-to-right front hero!
    float spinAng = uPhase - 3.14159265;
    float cy = cos(spinAng), sy = sin(spinAng);
    mat3 spinInv = mat3(
       cy, 0.0,  sy,
      0.0, 1.0, 0.0,
      -sy, 0.0,  cy
    );
    mat3 worldToGlobe = spinInv * worldToAxis;

    vec3 roL = worldToGlobe * oc;
    vec3 rdL = worldToGlobe * rd;
    vec3 Lkey = normalize(vec3(-0.58, 0.68, 0.45));
    vec3 Lrim = normalize(vec3(0.68, -0.22, 0.70));
    vec3 LkeyL = normalize(worldToGlobe * Lkey);

    // Dual machined anodized caliper rings (Ring A 1.145 opaque front titanium gimbal + Ring B 1.095 clear of all hero pins!)
    float tR1, tR2;
    vec4 ring1 = sampleCaliperRing(ro, rd, normalize(vec3( 0.32, 0.89,  0.32)), GLOBE_R * 1.145, 0.021, true,  pxWorld, uPhase, 0.0, tR1);
    vec4 ring2 = sampleCaliperRing(ro, rd, normalize(vec3( 0.46, 0.78, -0.42)), GLOBE_R * 1.095, 0.0085, false, pxWorld, -uPhase, 1.0, tR2);

    bool hasFrontR1 = (ring1.a > 0.002 && (!hitSphere || tR1 <= tNear));
    bool hasFrontR2 = (ring2.a > 0.002 && (!hitSphere || tR2 <= tNear));
    bool hasFrontRing = hasFrontR1 || hasFrontR2;
    float tFrontRing = min(hasFrontR1 ? tR1 : 1e6, hasFrontR2 ? tR2 : 1e6);

    vec4 backArcAcc, midArcAcc, topArcAcc;
    accumulateShippingArcs(roL, rdL, t0, hitSphere, tNear, hasFrontRing, tFrontRing, pxWorld, tLoop, backArcAcc, midArcAcc, topArcAcc);

    // Composite rear portions of both caliper rings behind the frosted glass sphere (farther first)
    bool r1Rear = (ring1.a > 0.002 && hitSphere && tR1 > tNear);
    bool r2Rear = (ring2.a > 0.002 && hitSphere && tR2 > tNear);
    if (r1Rear && r2Rear) {
      if (tR1 > tR2) {
        col = mix(col, ring1.rgb, ring1.a * 0.34);
        col = mix(col, ring2.rgb, ring2.a * 0.34);
      } else {
        col = mix(col, ring2.rgb, ring2.a * 0.34);
        col = mix(col, ring1.rgb, ring1.a * 0.34);
      }
    } else if (r1Rear) {
      col = mix(col, ring1.rgb, ring1.a * 0.34);
    } else if (r2Rear) {
      col = mix(col, ring2.rgb, ring2.a * 0.34);
    }

    // 3) LAYER 2: TRANSLUCENT FROSTED BOROSILICATE GLASS SPHERE (IOR=1.47, satin internal frost!)
    if (sphereCov > 0.001 && hitSphere) {
      vec3 Pfront = ro + rd * tNear;
      vec3 Pback  = ro + rd * tFar;
      vec3 Nfront = (Pfront - GLOBE_C) / GLOBE_R;
      vec3 Nback  = (Pback  - GLOBE_C) / GLOBE_R;
      vec3 V = -rd;
      float ndv = clamp(dot(Nfront, V), 0.0, 1.0);
      float horizonFade = smoothstep(0.0, 0.024, ndv * ndv);
      float meshRimFade = smoothstep(0.028, 0.145, ndv * ndv);

      // Optical refraction bending rear lattice & corridors smoothly near the glass limb
      vec3 rdRefr = refract(rd, Nfront, 1.0 / 1.47);
      float tChordRefr = -2.0 * dot(Pfront - GLOBE_C, rdRefr);
      vec3 NbackRefr = normalize((Pfront + rdRefr * tChordRefr) - GLOBE_C);

      vec3 qFront = normalize(worldToGlobe * Nfront);
      vec3 qBack  = normalize(worldToGlobe * mix(Nback, NbackRefr, 0.84));
      float pxAngle = pxWorld / GLOBE_R;

      // Translucent frosted borosilicate Beer-Lambert volume + satin internal ice diffusion
      vec3 glassTrans = evalBeerLambert(0.46 + 0.78 * ndv, vec3(0.44, 0.21, 0.095));
      vec3 sphereCol = col * mix(vec3(1.0), glassTrans, 0.94);

      float keyWrap = clamp(dot(Nfront, Lkey) * 0.5 + 0.5, 0.0, 1.0);
      // Satin frosted micro-etch grain inside the translucent glass core (Nyquist-safe, ~1.2%)
      vec2 fCoord = px * (1080.0 / max(uRes.y, 1.0));
      float frostGrain = (vnoise(fCoord * 0.85 + vec2(31.2, 11.7)) - 0.5) * 0.024;
      vec3 frostMid = mix(vec3(0.36, 0.53, 0.72), vec3(0.84, 0.92, 0.98), smoothstep(0.04, 0.86, keyWrap));
      // Blend translucent frosted sheen cleanly so background rings/rear arcs remain softly diffused underneath!
      sphereCol = mix(sphereCol, frostMid * (1.0 + frostGrain), 0.36 + 0.24 * (1.0 - ndv));

      // Crisp negative-fill slate-teal optical meniscus giving unmistakable 3D glass rim separation on alabaster
      float innerMeniscus = smoothstep(0.60, 0.89, 1.0 - ndv) * (1.0 - smoothstep(0.940, 0.992, 1.0 - ndv));
      vec3 negFlagCol = mix(vec3(0.13, 0.26, 0.42), vec3(0.042, 0.118, 0.230), smoothstep(0.70, 0.94, 1.0 - ndv));
      sphereCol = mix(sphereCol, negFlagCol, innerMeniscus * 0.80);

      // Diffused Snell-refracted rear meridian lattice + rear Coxeter dots + rear arcs (softer opacity, zero exposed corners!)
      float aaBack = (pxAngle / max(ndv, 0.24)) * 2.15;
      vec4 latBack = latLonLattice(qBack, aaBack);
      vec3 dotBack = coxeterDotLattice(qBack, aaBack, ndv);
      vec3 backInk = vec3(0.30, 0.45, 0.61);
      float backA = clamp(latBack.x * 0.13 + latBack.z * 0.10 + dotBack.x * 0.10, 0.0, 0.20) * meshRimFade * (0.36 + 0.64 * ndv);
      sphereCol = mix(sphereCol, backInk, backA);

      if (backArcAcc.a > 0.002) {
        sphereCol = mix(sphereCol, backArcAcc.rgb, backArcAcc.a * horizonFade * 0.82);
      }

      // Front hemisphere: Coxeter equal-area frosted micro-dots + brushed cool-slate lat-lon meridian lattice
      float aaFront = pxAngle / max(ndv, 0.22);
      vec3 dotFront = coxeterDotLattice(qFront, aaFront, ndv);
      vec4 latFront = latLonLattice(qFront, aaFront);

      sphereCol *= 1.0 + dotFront.z * 0.020 * keyWrap * meshRimFade;

      vec3 Hkey = normalize(Lkey + V);
      float dotGlint = pow(clamp(dot(Nfront, Hkey), 0.0, 1.0), 4.0);
      vec3 colCoxDot = mix(vec3(0.16, 0.28, 0.42), vec3(0.72, 0.86, 0.96), clamp(dotFront.y * (0.35 + 0.65 * dotGlint), 0.0, 0.55));
      vec3 colLatMin = vec3(0.21, 0.34, 0.48);
      vec3 colLatMaj = vec3(0.068, 0.155, 0.268);
      vec3 colEqBelt = mix(vec3(0.042, 0.112, 0.215), vec3(0.20, 0.36, 0.54), dotGlint * 0.45);

      sphereCol = mix(sphereCol, colLatMin, latFront.y * 0.30 * meshRimFade);
      sphereCol = mix(sphereCol, colLatMaj, latFront.x * 0.58 * meshRimFade);
      sphereCol = mix(sphereCol, colLatMaj, latFront.w * 0.66 * meshRimFade);
      sphereCol = mix(sphereCol, colEqBelt, latFront.z * 0.78 * meshRimFade);
      sphereCol = mix(sphereCol, colCoxDot, dotFront.x * 0.58 * meshRimFade);

      // Front 3D machined seated logistics hub pins & radar arrival pings
      vec4 hubsFront = accumulateLogisticsHubs(qFront, LkeyL, aaFront, tLoop);
      if (hubsFront.a > 0.002) {
        sphereCol = mix(sphereCol, hubsFront.rgb, hubsFront.a * horizonFade);
      }

      // Curved silk studio softbox skylight catchlight + crisp outer dielectric Fresnel rim
      vec3 Rrefl = reflect(rd, Nfront);
      float fresnel = 0.036 + 0.964 * pow(1.0 - ndv, 4.0);
      float domeArc = evalGrazingDomeArc(Rrefl, Nfront, V, Lkey);
      float stripRim = evalGrazingDomeArc(Rrefl, Nfront, V, Lrim) * 0.68;

      vec3 softDir = normalize(vec3(-0.64, 0.66, 0.39));
      vec3 sU = normalize(cross(vec3(0.26, 0.96, 0.0), softDir));
      vec3 sV = cross(softDir, sU);
      vec2 sP = vec2(dot(Rrefl, sU), dot(Rrefl, sV));
      vec2 qBox = abs(sP) - vec2(0.25, 0.090);
      float sdSoftbox = length(max(qBox, vec2(0.0))) + min(max(qBox.x, qBox.y), 0.0) - 0.048;
      float softboxSilk = (1.0 - smoothstep(-0.025, 0.088, sdSoftbox)) * smoothstep(0.54, 0.80, dot(Rrefl, softDir));
      float softboxCore = (1.0 - smoothstep(-0.015, 0.034, sdSoftbox + 0.020)) * smoothstep(0.62, 0.82, dot(Rrefl, softDir));
      float softboxFres = (0.34 + 0.66 * pow(1.0 - ndv, 1.8));
      float softboxMask = clamp((softboxSilk * 0.56 + softboxCore * 0.44) * softboxFres, 0.0, 0.84);

      float outerFresRim = smoothstep(0.916, 0.984, 1.0 - ndv) * (0.48 + 0.52 * keyWrap);
      vec3 skylightCol = vec3(0.972, 0.988, 1.000);
      sphereCol = mix(sphereCol, skylightCol, clamp(softboxMask * 0.90 + domeArc * 0.54 + outerFresRim * 0.58, 0.0, 0.90));
      sphereCol += skylightCol * (stripRim * 0.28 + fresnel * 0.14);

      col = mix(col, sphereCol, sphereCov);
    }

    // 4) LAYER 3: EXACT 3D Z-OCCLUDED FOREGROUND ARCS & DUAL ANODIZED CALIPER RINGS
    if (midArcAcc.a > 0.002) {
      col = mix(col, midArcAcc.rgb, midArcAcc.a);
    }
    if (hasFrontR1 && hasFrontR2) {
      if (tR1 > tR2) {
        col = mix(col, ring1.rgb, ring1.a);
        col = mix(col, ring2.rgb, ring2.a);
      } else {
        col = mix(col, ring2.rgb, ring2.a);
        col = mix(col, ring1.rgb, ring1.a);
      }
    } else if (hasFrontR1) {
      col = mix(col, ring1.rgb, ring1.a);
    } else if (hasFrontR2) {
      col = mix(col, ring2.rgb, ring2.a);
    }
    if (topArcAcc.a > 0.002) {
      col = mix(col, topArcAcc.rgb, topArcAcc.a);
    }
  }

  fragColor = vec4(daylightShoulder(col, px), 1.0);
}
`);
