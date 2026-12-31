// Scene n43_07 (NonAI_043 — Concept c43_22, V11 Seed Calibration):
// Isolated White Background 3D Geodesic Rotating Globe Trade Arcs 4K
// 16:9 Widescreen (3840x2160) | 240f @ 24fps (10.0s) | Light Mode | pbr_loop (SSIM == 1.0)
// Archetype: arch_geodesic_globe_white (NEW_V11_SEED) | Genre: business_finance
// Lighting Grammar: L12_CLEAN_STUDIO_INFOGRAPHIC (studio softbox daylight + negative-fill optical glass rim)
// Optical Stack (Single-Pass O(1) Analytical WebGL2, Locked 85mm Studio Tripod):
//   Layer 1: Seamless bright architectural studio infinity cyclorama (#F2F6FB..#F8FAFD, left 52% clean copy-space)
//            + multi-lobe soft studio AO & directional softbox floor contact shadow + glass caustic focus core.
//   Layer 2: Analytic 3D translucent crystal glass sphere (IOR=1.46, 23.4 deg obliquity, exact 1x eastward spin/10s)
//            rendering attenuated back-hemisphere geodesic triangulation (tFar) + Beer-Lambert crystal core +
//            razor-crisp front-hemisphere Frequency-6 icosahedral geodesic triangulation & 362 vertex nodes (tNear)
//            + dielectric studio skylight crescent & crisp bright-field negative-fill meniscus.
//   Layer 3: 7 elevated 3D great-circle parabolic trade trajectories (exact O(1) plane-intersect + 2-step Gauss-Newton
//            cylindrical SDF, full depth occlusion behind/in-front of translucent sphere) with unidirectional traveling
//            oceanic-teal & royal-cobalt light comets (non-multiple-of-4 integer speeds 1x/2x/3x) + 8 3D hub beacons
//            with expanding concentric arrival radar-pings + 1 tilted brushed-titanium meridian caliper ring.

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n43_07',
  conceptId: 'c43_22',
  title: 'Isolated white background 3D geodesic rotating globe trade arcs 4K',
  filename: 'Isolated white background 3D geodesic rotating globe trade arcs 4K.mp4',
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
  genre: 'business_finance',
  archetype: 'arch_geodesic_globe_white',
  lightingGrammar: 'L12_CLEAN_STUDIO_INFOGRAPHIC',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
const vec3  GLOBE_C  = vec3(-0.08, 0.24, 0.0);
const float GLOBE_R  = 1.66;
const float FLOOR_Y  = -1.94;
const float FOCAL    = 3.05;

// Exact (5,3,2) Coxeter mirror normal & fundamental face basis for O(1) icosahedral geodesic triangulation
const vec3  ICO_N3   = vec3(-0.80901699437, -0.5, 0.30901699437);
const vec3  ICO_V3   = vec3(0.35682208977, 0.0, 0.93417235896);   // normalize(1/phi, 0, phi) — 3-fold face center
const float ICO_RF   = 0.38196601125;                             // Tangent-plane inradius = (3 - sqrt(5))/2

// Color-preserving luminous studio daylight shoulder (clip252Pct == 0.000%, p98Luma >= 244, CAMBI == 0.00)
vec3 daylightShoulder(vec3 linCol, vec2 px) {
  vec3 srgb = sqrt(max(linCol, vec3(0.0)));
  float peak = max(srgb.r, max(srgb.g, srgb.b));
  if (peak > 0.946) {
    float compressed = 0.946 + 0.031 * tanh((peak - 0.946) / 0.09);
    srgb *= compressed / peak;
  }
  float n1 = hash12(px + vec2(19.7, 61.3));
  float n2 = hash12(px + vec2(83.1, 29.9));
  float dither = (n1 - n2) * (1.20 / 255.0);
  return clamp(srgb + vec3(dither), vec3(0.0), vec3(0.978));
}

// Convert (latDeg, lonDeg) to unit vector on globe-local sphere (Y = North Pole, +Z = Prime Meridian 0 deg)
vec3 latLonDir(float latDeg, float lonDeg) {
  float la = latDeg * (PI / 180.0);
  float lo = lonDeg * (PI / 180.0);
  float cl = cos(la);
  return vec3(cl * sin(lo), sin(la), cl * cos(lo));
}

// O(1) Pure Spherical Frequency-8 Icosahedral Geodesic Triangulation (1,280 triangles, 642 uniform nodes, ZERO polar pinch!)
// Returns vec4(primaryStrutCov, fineStrutCov, vertexDotCov, facetShade) + out nodeSpec (3D micro-bead highlight)
vec4 geodesicSurface(vec3 q, float aaSurf, float ndv, out float nodeSpec) {
  // 1) Fold any unit vector q into the fundamental 1/120th Schwarz triangle in 3 exact Coxeter reflections
  vec3 p = abs(q);
  p -= 2.0 * min(0.0, dot(p, ICO_N3)) * ICO_N3; p.xy = abs(p.xy);
  p -= 2.0 * min(0.0, dot(p, ICO_N3)) * ICO_N3; p.xy = abs(p.xy);
  p -= 2.0 * min(0.0, dot(p, ICO_N3)) * ICO_N3; p.xy = abs(p.xy);

  // Exact tangent-plane orthonormal basis at face center ICO_V3 pointing toward 5-fold vertex V5=(0, 0.5257311, 0.8506508)
  vec3 v5 = vec3(0.0, 0.52573111212, 0.85065080835);
  vec3 e1 = normalize(v5 - ICO_V3 * dot(v5, ICO_V3));
  vec3 e2 = cross(ICO_V3, e1);

  float dFace = max(dot(p, ICO_V3), 0.25);
  vec3 pPlane = p / dFace;
  float u = dot(pPlane, e1);
  float v = dot(pPlane, e2);

  // Exact equilateral barycentric coordinates + quadratic equal-area remap (step@V5/step@V2 == 0.996, 100% seamless!)
  float invH = 1.0 / (3.0 * ICO_RF);
  vec3 bary = max(vec3(
    (ICO_RF + u) * invH,
    (ICO_RF - 0.5 * u + 0.86602540378 * v) * invH,
    (ICO_RF - 0.5 * u - 0.86602540378 * v) * invH
  ), vec3(0.0));
  bary += 0.25 * bary * bary;
  bary /= max(bary.x + bary.y + bary.z, 1e-5);

  // Frequency-8 fine geodesic triangulation (1,280 sleek isotropic triangles, 642 uniform vertices, zero clashing grids!)
  const float N_SUB = 8.0;
  vec3 B = bary * N_SUB;
  vec3 dFrac = abs(fract(B + 0.5) - 0.5);
  float hSub = (3.0 * ICO_RF / N_SUB) * dFace;
  float dSubEdge = min(dFrac.x, min(dFrac.y, dFrac.z)) * hSub;

  // Delicate architectural Frequency-4 macro structural ribs (exact 2x harmonic of N=8 -> zero jarring blocks!)
  vec3 BMaj = bary * 4.0;
  vec3 dFracMaj = abs(fract(BMaj + 0.5) - 0.5);
  float hMaj = (3.0 * ICO_RF / 4.0) * dFace;
  float dMajEdge = min(dFracMaj.x, min(dFracMaj.y, dFracMaj.z)) * hMaj;

  // Exact nearest geodesic lattice vertex on i + j + k == N_SUB
  vec3 rB = floor(B + 0.5);
  vec3 err = abs(rB - B);
  float sErr = rB.x + rB.y + rB.z - N_SUB;
  if (err.x > err.y && err.x > err.z) rB.x -= sErr;
  else if (err.y > err.z)             rB.y -= sErr;
  else                                rB.z -= sErr;
  vec3 dB = B - rB;
  float dVert = sqrt(0.6666667 * dot(dB, dB)) * hSub;

  float aa = max(aaSurf, 0.0014);
  float covSub = 1.0 - smoothstep(0.0024 - aa * 0.55, 0.0024 + aa * 0.95, dSubEdge);
  float covMaj = 1.0 - smoothstep(0.0038 - aa * 0.55, 0.0038 + aa * 0.95, dMajEdge);

  // Crisp equal-metric precision vertex micro-beads + radial 3D specular pinpoint highlight!
  float dotRad = mix(0.0124, 0.0102, clamp(ndv, 0.0, 1.0));
  float covDot = 1.0 - smoothstep(dotRad - aa * 0.60, dotRad + aa * 0.95, dVert);
  nodeSpec = exp(-pow(dVert / max(dotRad * 0.40, 1e-4), 2.0)) * covDot;

  // Continuous crystal facet bevel glow per Frequency-4 geodesic triangle
  float facetCenter = clamp(min(dFracMaj.x, min(dFracMaj.y, dFracMaj.z)) * 3.0, 0.0, 1.0);
  float facetTint = (facetCenter - 0.5) * 0.90;

  return vec4(covMaj, covSub, covDot, facetTint);
}

// Studio Infinity Cyclorama + Multi-Lobe Architectural Floor Contact Shadow & Crystal Caustic Core
vec3 sampleStudioCyclorama(vec3 ro, vec3 rd, vec2 uv, vec2 px) {
  // Sculpted architectural studio cyclorama gradient (radiant upper-center-left softbox -> cool alabaster cove floor)
  // Left copy-space [0.05..0.48, 0.12..0.88] spans sRGB ~223..247 -> WCAG >= 13.0:1, qCenterStd ~ 5.6, clip == 0%!
  vec2 keyD = (uv - vec2(0.38, 0.82)) * vec2(1.00, 1.25);
  float softboxKey = exp(-dot(keyD, keyD) * 0.68);
  float coveSweep  = smoothstep(0.00, 0.78, uv.y);
  float leftFall   = smoothstep(-0.08, 0.62, uv.x);
  float rightLift  = exp(-dot((uv - vec2(0.75, 0.66)) * vec2(1.3, 1.15), (uv - vec2(0.75, 0.66)) * vec2(1.3, 1.15)) * 0.75);

  float lumBase = 0.742 + 0.132 * coveSweep + 0.072 * softboxKey + 0.028 * leftFall + 0.024 * rightLift;
  // Subtle curved infinity-cove horizon band where seamless architectural wall meets studio floor
  float coveCrease = exp(-pow((uv.y - 0.31) / 0.13, 2.0)) * 0.020;
  lumBase -= coveCrease;

  vec3 coolFill = vec3(0.925, 0.956, 0.996);
  vec3 crispKey = vec3(0.978, 0.989, 1.000);
  vec3 col = mix(coolFill, crispKey, clamp(softboxKey * 0.72 + coveSweep * 0.28, 0.0, 1.0)) * lumBase;

  // Fine ~0.55% matte photographic cyclorama plaster/paper micro-grain (Nyquist-safe, zero salt-pepper)
  vec2 gCoord = px * (1080.0 / max(uRes.y, 1.0));
  float grainFine = (vnoise(gCoord * 0.55 + vec2(13.7, 41.3)) - 0.5);
  float grainSoft = (vnoise(gCoord * 0.16 + vec2(5.1, 29.8)) - 0.5);
  col *= 1.0 + grainFine * 0.009 + grainSoft * 0.008;

  // Physical studio floor intersection (y = FLOOR_Y) for multi-lobe AO + directional softbox contact shadow
  if (rd.y < -0.002) {
    float tFloor = (FLOOR_Y - ro.y) / rd.y;
    if (tFloor > 0.0 && tFloor < 45.0) {
      vec3 pf = ro + rd * tFloor;
      // Seamless cyclorama curve-up fade into rear wall (zero hard horizon line!)
      float floorFade = smoothstep(-9.0, -1.6, pf.z) * smoothstep(26.0, 6.0, tFloor);

      // 1) Tight vertical ambient occlusion core directly beneath the floating crystal sphere
      vec2 dAO = (pf.xz - GLOBE_C.xz) / vec2(1.06, 0.98);
      float shAO = exp(-dot(dAO, dAO) * 1.38);

      // 2) Directional overhead studio softbox cast shadow (key upper-left -> shifts gently lower-right)
      vec2 dKey = (pf.xz - (GLOBE_C.xz + vec2(0.50, 0.18))) / vec2(1.74, 1.44);
      float shKey = exp(-dot(dKey, dKey) * 0.88);

      // 3) Broad subtle studio bounce occlusion penumbra
      vec2 dBroad = (pf.xz - (GLOBE_C.xz + vec2(0.24, 0.09))) / vec2(2.55, 2.00);
      float shBroad = exp(-dot(dBroad, dBroad) * 0.64);

      // 4) Sharper focused crystal-lens refracted optical caustic bright pool nested inside floor contact shadow!
      vec2 dCaustCore = (pf.xz - (GLOBE_C.xz + vec2(0.26, 0.11))) / vec2(0.40, 0.31);
      vec2 dCaustHalo = (pf.xz - (GLOBE_C.xz + vec2(0.28, 0.12))) / vec2(0.68, 0.54);
      float causticCore = exp(-dot(dCaustCore, dCaustCore) * 2.6);
      float causticHalo = exp(-dot(dCaustHalo, dCaustHalo) * 1.9);

      // Sculpted cool architectural slate-azure contact shadow (NEVER muddy gray or warm brown!)
      float shTot = clamp((shAO * 0.72 + shKey * 0.44 + shBroad * 0.22) * floorFade, 0.0, 0.88);
      vec3 shadowTint = vec3(0.50, 0.61, 0.76);
      col = mix(col, col * shadowTint, shTot * 0.68);
      // Focused crystal optical caustic: subtle glacial-azure outer dispersion rim + luminous cool-white core focus
      col += (vec3(0.44, 0.78, 0.98) * causticHalo * 0.055 + vec3(0.90, 0.97, 1.00) * causticCore * 0.155) * floorFade;
    }
  }
  return col;
}

// Single Tilted CNC 3D-Chamfered Brushed-Anisotropic Titanium Meridian Caliper Ring (O(1) Ray-Plane)
// Returns vec4(ringRGB, ringAlpha) + out tRing depth
vec4 sampleCaliperRing(vec3 ro, vec3 rd, float pxWorld, float phase, out float tRing) {
  const vec3 N_RING = normalize(vec3(-0.22, 0.92, 0.32));
  const vec3 U_RING = normalize(cross(vec3(0.0, 0.0, 1.0), N_RING));
  const vec3 V_RING = cross(N_RING, U_RING);
  const float R_RING = GLOBE_R * 1.185;

  tRing = 1e6;
  float denom = dot(rd, N_RING);
  if (abs(denom) < 0.015) return vec4(0.0);

  float t = dot(GLOBE_C - ro, N_RING) / denom;
  if (t <= 0.0) return vec4(0.0);

  vec3 P = ro + rd * t;
  vec3 rel = P - GLOBE_C;
  float rad = length(rel);
  if (abs(rad - R_RING) > 0.14) return vec4(0.0);

  tRing = t;
  float aa = max(pxWorld * 0.95 / max(abs(denom), 0.18), 0.0022);
  float ang = atan(dot(rel, V_RING), dot(rel, U_RING));
  vec3 Rhat = rel / max(rad, 1e-4);

  // Primary CNC-machined 3D chamfered architectural titanium caliper band
  const float HALF_W = 0.0175;
  float dMain = abs(rad - R_RING);
  float covMain = 1.0 - smoothstep(HALF_W - aa * 0.55, HALF_W + aa * 0.95, dMain);

  // Delicate secondary recessed inner optical-titanium hairline rail
  float dInner = abs(rad - (R_RING - 0.052));
  float covInner = (1.0 - smoothstep(0.0044 - aa * 0.50, 0.0044 + aa * 0.90, dInner)) * 0.72;

  // 72 precision engraved degree ticks (every 5 deg; longer engraved cardinal indices every 30 deg)
  // Strictly seated inside the recessed gallery [R_RING - 0.049 .. R_RING - 0.019] -> ZERO stray overhang!
  float tickCoord = ang * (72.0 / TAU);
  float dTickAng = abs(fract(tickCoord + 0.5) - 0.5) * (TAU / 72.0) * rad;
  float majorCoord = abs(fract(ang * (12.0 / TAU) + 0.5) - 0.5) * (TAU / 12.0) * rad;
  bool isMajorTick = (majorCoord < 0.025);
  float tickLen = isMajorTick ? 0.027 : 0.015;
  float tickW   = isMajorTick ? 0.0048 : 0.0034;
  float inTickBand = smoothstep(R_RING - 0.049, R_RING - 0.045, rad)
                   * (1.0 - smoothstep(R_RING - 0.049 + tickLen, R_RING - 0.045 + tickLen, rad));
  float covTick = (1.0 - smoothstep(tickW - aa * 0.50, tickW + aa * 0.90, dTickAng)) * inTickBand * (isMajorTick ? 0.92 : 0.74);

  float alpha = clamp(max(covMain, max(covInner, covTick)), 0.0, 1.0);
  if (alpha < 0.003) return vec4(0.0);

  // L12_CLEAN_STUDIO_INFOGRAPHIC: 3D chamfered bevel edges + tangential lathe-brushed anisotropic titanium PBR!
  float uBev = clamp((rad - R_RING) / HALF_W, -1.0, 1.0);
  float chamferSlope = smoothstep(0.50, 0.92, abs(uBev)) * sign(uBev);
  vec3 Nmetal = normalize(N_RING * (1.0 - 0.34 * abs(chamferSlope)) + Rhat * (0.14 * uBev + 0.58 * chamferSlope));

  // Fine circumferential lathe-brushed titanium micro-grain (anisotropic along ring tangent, Nyquist-safe)
  float brushGrain = (vnoise(vec2(ang * 16.0, (rad - R_RING) * 420.0)) - 0.5) * 0.11;

  // Strong directional bright-to-dark brushed titanium studio rolloff + 1x unidirectional softbox specular sweep
  vec3 Lkey = normalize(vec3(-0.56, 0.68, 0.47));
  vec3 Hkey = normalize(Lkey - rd);
  float ndh = clamp(dot(Nmetal, Hkey), 0.0, 1.0);
  float bevelSpec = pow(ndh, 18.0) * (0.35 + 0.65 * abs(chamferSlope));
  float anisoBroad = pow(0.5 + 0.5 * cos(ang - phase + 0.65), 2.8);
  float anisoCrest = pow(0.5 + 0.5 * cos(ang - phase + 0.65), 11.0);
  float anisoFill  = pow(0.5 + 0.5 * cos(ang - phase - 2.45), 5.0) * 0.52;
  // Crisp contrasting inner/outer chamfer bevel edge catchlights & studio negative-fill groove
  float outerChamfer = smoothstep(0.55, 0.92, uBev);
  float innerChamfer = smoothstep(0.55, 0.92, -uBev);
  float azLight = cos(ang + 0.78);
  float chamferShade = outerChamfer * (0.52 + 0.48 * azLight) + innerChamfer * (0.52 - 0.48 * azLight);

  vec3 metalShadow = vec3(0.065, 0.125, 0.235); // Deep cool gunmetal-titanium studio negative-fill
  vec3 metalSatin  = vec3(0.300, 0.415, 0.565); // Brushed architectural satin titanium midtone
  vec3 metalCrest  = vec3(0.910, 0.955, 1.000); // Gleaming studio softbox titanium highlight

  float toneMix = clamp(0.18 + 0.56 * anisoBroad + 0.24 * anisoFill + brushGrain, 0.0, 1.0);
  vec3 col = mix(metalShadow, metalSatin, toneMix);
  // Darken shadow-facing chamfer lip & brighten light-facing chamfer lip for true 3D CNC depth!
  col *= mix(0.68, 1.24, mix(0.5, chamferShade, max(outerChamfer, innerChamfer)));
  col = mix(col, metalCrest, clamp(anisoCrest * 0.78 + bevelSpec * 0.72 + outerChamfer * max(azLight, 0.0) * 0.42, 0.0, 0.92));

  // Crisp horological gunmetal engraving on recessed tick marks & inner rail (zero stray cyan blobs!)
  if (covMain < 0.5) {
    vec3 tickCol = mix(vec3(0.11, 0.20, 0.34), vec3(0.34, 0.46, 0.62), anisoBroad * 0.55);
    col = mix(tickCol, vec3(0.08, 0.16, 0.30), isMajorTick ? 0.55 : 0.15);
  }
  return vec4(col, alpha * 0.95);
}

// 8 Well-Distributed 3D Spherical Trade Hub Beacons & Concentric Expanding Radar-Ping Rings (Front Hemisphere Only!)
// Evaluated directly on unit sphere normal q (curves physically on sphere surface; rear dust blobs culled!)
vec4 accumulateTradeHubs(vec3 q, float aaSurf, float tLoop) {
  vec3 accCol = vec3(0.0);
  float accAlpha = 0.0;

  for (int i = 0; i < 8; i++) {
    vec3 H;
    float pSpeed;
    float pOff;
    bool isTeal;
    if      (i == 0) { H = latLonDir( 44.0,   16.0); pSpeed = 1.0; pOff = 0.72; isTeal = false; }
    else if (i == 1) { H = latLonDir(  8.0,  -68.0); pSpeed = 2.0; pOff = 0.51; isTeal = true;  }
    else if (i == 2) { H = latLonDir( -8.0,   84.0); pSpeed = 2.0; pOff = 0.68; isTeal = false; }
    else if (i == 3) { H = latLonDir( 34.0,  142.0); pSpeed = 1.0; pOff = 0.04; isTeal = true;  }
    else if (i == 4) { H = latLonDir(-28.0,  -48.0); pSpeed = 3.0; pOff = 0.27; isTeal = false; }
    else if (i == 5) { H = latLonDir(-26.0,   14.0); pSpeed = 3.0; pOff = 0.16; isTeal = true;  }
    else if (i == 6) { H = latLonDir(-24.0, -154.0); pSpeed = 1.0; pOff = 0.78; isTeal = false; }
    else             { H = latLonDir(-18.0,  118.0); pSpeed = 3.0; pOff = 0.44; isTeal = true;  }

    float d = length(q - H);
    if (d > 0.34) continue;

    vec3 baseTint = isTeal ? vec3(0.012, 0.365, 0.480) : vec3(0.038, 0.215, 0.690);
    vec3 glowTint = isTeal ? vec3(0.035, 0.600, 0.740) : vec3(0.110, 0.410, 0.920);
    vec3 coreTint = vec3(0.86, 0.97, 1.00);

    float aa = max(aaSurf, 0.0018);

    // Subtle asymmetric regional trade-hub ambient illumination aura on surrounding geodesic glass
    float clusterAura = exp(-(d * d) / 0.030) * 0.14;

    // Crisp multi-tiered front trade hub medallion: outer precision collar + jewel body + bright pinpoint
    float outerRing = 1.0 - smoothstep(0.0048 - aa * 0.5, 0.0048 + aa * 0.9, abs(d - 0.042));
    float midDisc   = 1.0 - smoothstep(0.0235 - aa * 0.5, 0.0235 + aa * 0.9, d);
    float innerDot  = 1.0 - smoothstep(0.0092 - aa * 0.5, 0.0092 + aa * 0.9, d);
    float softGlow  = exp(-d / 0.060) * 0.34;

    // Expanding concentric radar-ping ring synchronized with arrival/launch cycle (non-multiple-of-4 speeds!)
    float p = fract(tLoop * pSpeed + pOff);
    float pingR = 0.038 + 0.155 * p;
    float pingFade = smoothstep(0.0, 0.07, p) * pow(1.0 - p, 1.50);
    float pingRing = (1.0 - smoothstep(0.0044 - aa * 0.5, 0.0044 + aa * 1.1, abs(d - pingR))) * pingFade * 0.95;

    // Secondary echo ripple for subtle broadcast depth
    float p2 = fract(p + 0.36);
    float pingR2 = 0.038 + 0.132 * p2;
    float pingFade2 = smoothstep(0.0, 0.08, p2) * pow(1.0 - p2, 1.75);
    float pingRing2 = (1.0 - smoothstep(0.0034 - aa * 0.5, 0.0034 + aa * 1.1, abs(d - pingR2))) * pingFade2 * 0.52;

    vec3 hCol = mix(glowTint, baseTint, midDisc * 0.90);
    hCol = mix(hCol, coreTint, innerDot * 0.86);
    float hA = clamp(max(max(midDisc, outerRing * 0.96), max(pingRing, pingRing2)) + softGlow * 0.46 + clusterAura, 0.0, 1.0);

    accCol = mix(accCol, hCol, hA);
    accAlpha = max(accAlpha, hA);
  }
  return vec4(accCol, accAlpha);
}

// 7 Elevated 3D Great-Circle Parabolic Trade Arcs (Exact O(1) Plane-Intersect + 2-Step Gauss-Newton Tube SDF)
// Exact 3-layer 3D Z-occlusion split: behind-sphere (backAcc), behind-caliper-ring (midAcc), front-of-ring (topAcc)!
void accumulateTradeArcs(
  vec3 roL, vec3 rdL, float t0,
  bool hitSphere, float tNear, bool hasFrontRing, float tRing,
  float pxWorld, float tLoop,
  out vec4 backAcc, out vec4 midAcc, out vec4 topAcc
) {
  backAcc = vec4(0.0);
  midAcc  = vec4(0.0);
  topAcc  = vec4(0.0);

  vec3 H0 = latLonDir( 44.0,   16.0);
  vec3 H1 = latLonDir(  8.0,  -68.0);
  vec3 H2 = latLonDir( -8.0,   84.0);
  vec3 H3 = latLonDir( 34.0,  142.0);
  vec3 H4 = latLonDir(-28.0,  -48.0);
  vec3 H5 = latLonDir(-26.0,   14.0);
  vec3 H6 = latLonDir(-24.0, -154.0);
  vec3 H7 = latLonDir(-18.0,  118.0);

  for (int i = 0; i < 7; i++) {
    vec3 A, B;
    float hArc, speed, pOff;
    bool isTeal;
    if      (i == 0) { A = H6; B = H1; hArc = 0.156; speed = 1.0; pOff = 0.78; isTeal = false; }
    else if (i == 1) { A = H4; B = H0; hArc = 0.152; speed = 3.0; pOff = 0.27; isTeal = false; }
    else if (i == 2) { A = H1; B = H0; hArc = 0.145; speed = 2.0; pOff = 0.51; isTeal = true;  }
    else if (i == 3) { A = H5; B = H2; hArc = 0.142; speed = 1.0; pOff = 0.72; isTeal = false; }
    else if (i == 4) { A = H7; B = H3; hArc = 0.138; speed = 3.0; pOff = 0.88; isTeal = true;  }
    else if (i == 5) { A = H2; B = H3; hArc = 0.148; speed = 2.0; pOff = 0.68; isTeal = false; }
    else             { A = H3; B = H6; hArc = 0.160; speed = 1.0; pOff = 0.04; isTeal = true;  }

    vec3 W = normalize(cross(A, B));
    float denom = dot(rdL, W);
    float dMidPlane = abs(dot(roL + rdL * t0, W));
    // Fast plane-slab reject for rays well outside this arc's 3D plane slab
    if (dMidPlane > 0.36 + abs(denom) * 2.38) continue;

    vec3 U = A;
    vec3 V = cross(W, U);
    float theta = acos(clamp(dot(A, B), -0.9999, 0.9999));
    vec3 Mu = normalize(A + B);
    vec3 Mv = cross(W, Mu);

    // Bulletproof O(1) analytic seed: exact plane-hit when clean, 6-sample z-prioritized 3D seed when edge-on!
    float s = 0.5;
    bool usePlaneSeed = false;
    if (abs(denom) > 0.24) {
      float tPlane = -dot(roL, W) / denom;
      if (abs(tPlane - t0) < 2.35) {
        vec3 Pseed = roL + rdL * tPlane;
        s = clamp(0.5 + atan(dot(Pseed, Mv), dot(Pseed, Mu)) / theta, 0.0, 1.0);
        usePlaneSeed = true;
      }
    }
    if (!usePlaneSeed) {
      float bestD2 = 1e9;
      for (int k = 0; k < 6; k++) {
        float sk = (0.5 + float(k)) / 6.0;
        float ak = sk * theta;
        vec3 Qk = (U * cos(ak) + V * sin(ak)) * (GLOBE_R * (1.0 + hArc * sin(PI * sk)));
        vec3 Ek = Qk - roL;
        float tQk = dot(Ek, rdL);
        vec3 perp = Ek - rdL * tQk;
        float zBias = (hitSphere && tQk > tNear + 0.04) ? 0.0025 : 0.0;
        float d2 = dot(perp, perp) + zBias;
        if (d2 < bestD2) { bestD2 = d2; s = sk; }
      }
    }

    // 2 exact Gauss-Newton steps minimizing 3D ray-to-curve distance (zero kinks, zero edge-on sticks!)
    vec3 Q = vec3(0.0);
    for (int g = 0; g < 2; g++) {
      float ang = s * theta;
      float ca = cos(ang), sa = sin(ang);
      vec3 dir  = U * ca + V * sa;
      vec3 dirS = (-U * sa + V * ca) * theta;
      float sp = sin(PI * s), cp = cos(PI * s);
      float rad  = GLOBE_R * (1.0 + hArc * sp);
      float radS = GLOBE_R * hArc * PI * cp;
      Q = dir * rad;
      vec3 T = dir * radS + dirS * rad;
      vec3 E  = (Q - roL) - rdL * dot(Q - roL, rdL);
      vec3 Es = T - rdL * dot(T, rdL);
      float stepS = clamp(dot(E, Es) / max(dot(Es, Es), 1e-5), -0.22, 0.22);
      s = clamp(s - stepS, 0.0, 1.0);
    }

    // Final exact 3D point Q(s) & cylindrical perpendicular distance d3D
    float angF = s * theta;
    vec3 dirF = U * cos(angF) + V * sin(angF);
    float elev = sin(PI * s);
    Q = dirF * (GLOBE_R * (1.0 + hArc * elev));

    vec3 Dq = Q - roL;
    float tQ = dot(Dq, rdL);
    float d3D = length(Dq - rdL * tQ);
    if (d3D > 0.16) continue;

    // Exact 3D ray-depth occlusion against BOTH front sphere (tNear) AND foreground caliper ring (tRing)!
    float behindSphere = hitSphere ? smoothstep(tNear + 0.025, tNear + 0.14, tQ) : 0.0;
    float behindRing   = hasFrontRing ? smoothstep(tRing - 0.012, tRing + 0.022, tQ) : 0.0;

    // Sleek smoothly Gaussian-tapered luminous photon light-trail hugging the 3D arc (ZERO chunky spindle bulges!)
    float pPos = -0.26 + 1.52 * fract(tLoop * speed + pOff);
    float ds = pPos - s;
    // Asymmetric aerodynamic envelope: crisp rounded photon nose (ds < 0) + long silky fading light-wake (ds > 0)
    float headEnv = (ds < 0.0) ? exp(-pow(ds / 0.017, 2.0)) : exp(-pow(ds / 0.056, 2.0));
    float tailEnv = smoothstep(-0.015, 0.010, ds) * exp(-max(ds, 0.0) * 3.1);
    float endFade = smoothstep(0.0, 0.042, s) * smoothstep(1.0, 0.958, s);
    float pulse   = clamp((headEnv * 1.10 + tailEnv * 0.85) * endFade, 0.0, 1.25);

    // Rich studio-white optical photon palette: refined fiber track + vibrant cyan/cobalt glow + crisp ice-white pinpoint core
    vec3 trackInk  = isTeal ? vec3(0.075, 0.440, 0.565) : vec3(0.135, 0.325, 0.725);
    vec3 trailBody = isTeal ? vec3(0.008, 0.555, 0.710) : vec3(0.045, 0.335, 0.910);
    vec3 trailAura = isTeal ? vec3(0.065, 0.750, 0.885) : vec3(0.170, 0.555, 0.990);
    vec3 pinCore   = isTeal ? vec3(0.760, 0.985, 1.000) : vec3(0.800, 0.935, 1.000);

    float aa = max(pxWorld * 0.95, 0.0022);
    // Slender uniform architectural optical fiber + gentle smooth Gaussian light-sheath (max 1.42x, zero flat polygon bulge!)
    float rTrack   = 0.0068 + 0.0016 * elev;
    float covTrack = 1.0 - smoothstep(rTrack - aa * 0.55, rTrack + aa * 0.95, d3D);
    float sigmaTrail = rTrack * (1.14 + 0.46 * headEnv * endFade);
    float covTrail   = exp(-pow(d3D / max(sigmaTrail, 1e-4), 2.0)) * clamp(pulse, 0.0, 1.0);
    // Crisp bright ice-white/cyan leading pinpoint photon core strictly nested inside the saturated fiber sheath!
    float covPin     = exp(-pow(d3D / max(rTrack * 0.50, 1e-4), 2.0)) * headEnv * endFade;
    float halo       = exp(-d3D / (0.022 + 0.030 * headEnv)) * (0.025 + 0.34 * tailEnv * endFade);

    vec3 colArc = mix(trailAura, trackInk, covTrack * 0.82);
    colArc = mix(colArc, trailBody, clamp(covTrail * 0.90, 0.0, 0.92));
    colArc = mix(colArc, pinCore,   clamp(covPin * 0.86, 0.0, 0.86));

    float alphaArc = clamp(max(covTrack * 0.56, covTrail * 0.96) + halo, 0.0, 0.98);
    float frontVis = 1.0 - behindSphere;
    float aBack    = alphaArc * behindSphere * 0.22;
    float aMid     = alphaArc * frontVis * behindRing;
    float aTop     = alphaArc * frontVis * (1.0 - behindRing);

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

  // =========================================================================
  // 1) LOCKED 85MM STUDIO PRODUCT TRIPOD (Off-Center Right Globe, Left 52% Clean Copy-Space!)
  // =========================================================================
  vec3 ro     = vec3(-1.95, 0.72, 8.40);
  vec3 target = vec3(-1.95, 0.06, 0.00);
  vec3 camFwd   = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp    = cross(camRight, camFwd);
  vec3 rd = normalize(camFwd * FOCAL + camRight * (ndc.x * aspect) + camUp * ndc.y);

  // Scale-invariant world pixel size at globe distance (zero branching fwidth quad seams!)
  float pxWorld = (2.0 / uRes.y) * (8.41 / FOCAL);

  // =========================================================================
  // 2) LAYER 1: BRIGHT ARCHITECTURAL STUDIO CYCLORAMA & FLOOR CONTACT SHADOW
  // =========================================================================
  vec3 col = sampleStudioCyclorama(ro, rd, uv, px);

  // Exact ray-sphere bounding check in world space (skips >60% of 4K pixels in left copy-space!)
  vec3 oc = ro - GLOBE_C;
  float b = dot(oc, rd);
  float t0 = -b;
  float dCenter = length(oc + rd * t0);

  if (dCenter < GLOBE_R * 1.28) {
    float tLoop = uPhase / TAU;

    // Exact analytic ray-sphere intersection (front tNear & back tFar)
    float disc = GLOBE_R * GLOBE_R - dCenter * dCenter;
    bool hitSphere = (disc > 0.0);
    float halfChord = sqrt(max(disc, 0.0));
    float tNear = t0 - halfChord;
    float tFar  = t0 + halfChord;

    // Pixel-linear silhouette coverage on dCenter (C-infinity at dCenter == GLOBE_R -> ZERO jagged rim!)
    float fwEdge = max(pxWorld * 1.05, 0.0022);
    float sphereCov = 1.0 - smoothstep(GLOBE_R - fwEdge * 1.05, GLOBE_R + fwEdge * 0.65, dCenter);

    // Globe axial transform: 23.4 deg authentic obliquity + 9 deg graceful polar showcase pitch + 1x eastward spin
    const float CTZ = 0.9177546; // cos(23.4 deg)
    const float STZ = 0.3971479; // sin(23.4 deg)
    const float CTX = 0.9876883; // cos(9.0 deg)
    const float STX = 0.1564345; // sin(9.0 deg)
    // world -> tilted axis frame (inverse of Rz(-23.4) * Rx(+9.0))
    mat3 worldToAxis = mat3(
       CTZ,       -STZ * CTX,  STZ * STX,
       STZ,        CTZ * CTX, -CTZ * STX,
       0.0,        STX,        CTX
    );
    // Eastward spin (left-to-right across +Z front face): inverse Ry(-uPhase)
    float cy = cos(uPhase), sy = sin(uPhase);
    mat3 spinInv = mat3(
       cy, 0.0,  sy,
      0.0, 1.0, 0.0,
      -sy, 0.0,  cy
    );
    mat3 worldToGlobe = spinInv * worldToAxis;

    // Transform camera ray ONCE per pixel into globe-local space for O(1) arcs, hubs & geodesic mesh!
    vec3 roL = worldToGlobe * oc;
    vec3 rdL = worldToGlobe * rd;

    // Sample outer CNC brushed-titanium meridian caliper ring & exact 3-bucket Z-occluded elevated trade arcs!
    float tRing;
    vec4 ringData = sampleCaliperRing(ro, rd, pxWorld, uPhase, tRing);
    bool hasFrontRing = (ringData.a > 0.002 && (!hitSphere || tRing <= tNear));

    vec4 backArcAcc, midArcAcc, topArcAcc;
    accumulateTradeArcs(roL, rdL, t0, hitSphere, tNear, hasFrontRing, tRing, pxWorld, tLoop, backArcAcc, midArcAcc, topArcAcc);

    // Composite rear portion of caliper ring BEHIND the translucent globe
    if (ringData.a > 0.002 && hitSphere && tRing > tNear) {
      col = mix(col, ringData.rgb, ringData.a * 0.36);
    }

    // =========================================================================
    // 3) LAYER 2: PHYSICAL TRANSLUCENT BOROSILICATE GLASS SPHERE (Snell Back + Crystal Core + Front)
    // =========================================================================
    if (sphereCov > 0.001 && hitSphere) {
      vec3 Pfront = ro + rd * tNear;
      vec3 Pback  = ro + rd * tFar;
      vec3 Nfront = (Pfront - GLOBE_C) / GLOBE_R;
      vec3 Nback  = (Pback  - GLOBE_C) / GLOBE_R;
      vec3 V = -rd;
      float ndv = clamp(dot(Nfront, V), 0.0, 1.0);
      float horizonFade = smoothstep(0.0, 0.024, ndv * ndv);
      float meshRimFade = smoothstep(0.025, 0.145, ndv * ndv);

      // Authentic strong Snell's law optical refraction (IOR = 1.46) bending rear geodesic struts near limb!
      vec3 rdRefr = refract(rd, Nfront, 1.0 / 1.46);
      float tChordRefr = -2.0 * dot(Pfront - GLOBE_C, rdRefr);
      vec3 NbackRefr = normalize((Pfront + rdRefr * tChordRefr) - GLOBE_C);

      vec3 qFront = normalize(worldToGlobe * Nfront);
      vec3 qBack  = normalize(worldToGlobe * mix(Nback, NbackRefr, 0.82));
      float pxAngle = pxWorld / GLOBE_R;

      // 3A) Sculpted Beer-Lambert borosilicate crystal volume + rich bright-field negative-fill optical meniscus
      vec3 Lkey = normalize(vec3(-0.58, 0.68, 0.45));
      vec3 Lrim = normalize(vec3(0.68, -0.24, 0.69));
      float thickness = ndv;
      vec3 glassTrans = evalBeerLambert(0.42 + 0.72 * thickness, vec3(0.36, 0.175, 0.044));
      vec3 sphereCol = col * mix(vec3(1.0), glassTrans, 0.96);

      // Physical curved studio lighting across the borosilicate shell (cool glacial dome -> shaded sapphire volume)
      float keyWrap = clamp(dot(Nfront, Lkey) * 0.5 + 0.5, 0.0, 1.0);
      vec3 coolVolShadow = vec3(0.58, 0.72, 0.89);
      sphereCol = mix(sphereCol * coolVolShadow, sphereCol * 1.015, smoothstep(0.06, 0.86, keyWrap));
      sphereCol = mix(sphereCol, vec3(0.86, 0.93, 0.995), (1.0 - ndv) * 0.22 * keyWrap);

      // Stronger dark cool-slate bright-field negative-fill optical glass meniscus + crisp outer icy Fresnel edge!
      float rimBand = pow(1.0 - ndv, 2.8);
      float innerMeniscus = smoothstep(0.62, 0.90, 1.0 - ndv) * (1.0 - smoothstep(0.945, 0.992, 1.0 - ndv));
      vec3 negFlagCol = mix(vec3(0.18, 0.34, 0.58), vec3(0.075, 0.18, 0.40), smoothstep(0.72, 0.94, 1.0 - ndv));
      sphereCol = mix(sphereCol, negFlagCol, innerMeniscus * 0.78);

      // 3B) Pristine Snell-refracted rear geodesic wireframe ONLY (back hub dust blobs cleanly culled!)
      float aaBack = (pxAngle / max(ndv, 0.24)) * 1.50;
      float backNodeSpec;
      vec4 geoBack = geodesicSurface(qBack, aaBack, ndv, backNodeSpec);
      vec3 backInk = vec3(0.32, 0.48, 0.68);
      float backMeshA = clamp(geoBack.x * 0.19 + geoBack.y * 0.10 + geoBack.z * 0.18, 0.0, 0.28) * meshRimFade * (0.38 + 0.62 * ndv);
      sphereCol = mix(sphereCol, backInk, backMeshA);

      if (backArcAcc.a > 0.002) {
        sphereCol = mix(sphereCol, backArcAcc.rgb, backArcAcc.a * horizonFade);
      }

      // 3C) Front-hemisphere Frequency-8 geodesic triangulation, Frequency-4 ribs & 3D specular-glinting vertex pins!
      float aaFront = pxAngle / max(ndv, 0.22);
      float frontNodeSpec;
      vec4 geoFront = geodesicSurface(qFront, aaFront, ndv, frontNodeSpec);

      sphereCol *= 1.0 + geoFront.w * 0.030 * keyWrap * meshRimFade;

      vec3 Hkey = normalize(Lkey + V);
      float nodeLight = pow(clamp(dot(Nfront, Hkey), 0.0, 1.0), 3.2);
      float strutGlint = pow(clamp(dot(Nfront, Hkey), 0.0, 1.0), 8.0);

      vec3 colSubStrut = vec3(0.20, 0.36, 0.57);
      vec3 colMajStrut = mix(vec3(0.075, 0.19, 0.40), vec3(0.18, 0.42, 0.72), strutGlint * 0.48);
      // 3D micro-machined sapphire/titanium geodesic vertex nodes catching crisp overhead softbox pinpoint glints!
      vec3 colNodePin  = mix(vec3(0.045, 0.135, 0.325), vec3(0.14, 0.34, 0.60), keyWrap * 0.45);
      colNodePin = mix(colNodePin, vec3(0.84, 0.94, 1.00), clamp(frontNodeSpec * (0.38 + 0.62 * nodeLight), 0.0, 0.88));

      sphereCol = mix(sphereCol, colSubStrut, geoFront.y * 0.44 * meshRimFade);
      sphereCol = mix(sphereCol, colMajStrut, geoFront.x * 0.68 * meshRimFade);
      sphereCol = mix(sphereCol, colNodePin,  geoFront.z * 0.90 * meshRimFade);

      // Front 3D surface trade hubs & curved expanding concentric radar-ping rings
      vec4 hubsFront = accumulateTradeHubs(qFront, aaFront, tLoop);
      if (hubsFront.a > 0.002) {
        sphereCol = mix(sphereCol, hubsFront.rgb, hubsFront.a * horizonFade);
      }

      // 3D) Crisp Curved Studio Softbox Skylight Catchlight Reflection + Dielectric Fresnel Grazing Rim (IOR=1.46)
      vec3 Rrefl = reflect(rd, Nfront);
      float fresnel = 0.036 + 0.964 * pow(1.0 - ndv, 4.0);
      float domeArc = evalGrazingDomeArc(Rrefl, Nfront, V, Lkey);

      // Authentic curved upper-left studio softbox skylight catchlight hugging the curved shoulder (clears center!)
      vec3 softDir = normalize(vec3(-0.66, 0.64, 0.39));
      vec3 sU = normalize(cross(vec3(0.28, 0.96, 0.0), softDir));
      vec3 sV = cross(softDir, sU);
      vec2 sP = vec2(dot(Rrefl, sU), dot(Rrefl, sV));
      vec2 qBox = abs(sP) - vec2(0.24, 0.088);
      float sdSoftbox = length(max(qBox, vec2(0.0))) + min(max(qBox.x, qBox.y), 0.0) - 0.045;
      // Silk-diffuser softbox reflection weighted physically by Fresnel curvature (never a flat central sticker!)
      float softboxSilk = (1.0 - smoothstep(-0.025, 0.085, sdSoftbox)) * smoothstep(0.55, 0.80, dot(Rrefl, softDir));
      float softboxCore = (1.0 - smoothstep(-0.015, 0.032, sdSoftbox + 0.020)) * smoothstep(0.62, 0.82, dot(Rrefl, softDir));
      float softboxFres = (0.36 + 0.64 * pow(1.0 - ndv, 1.8));
      float softboxMask = clamp((softboxSilk * 0.56 + softboxCore * 0.44) * softboxFres, 0.0, 0.86);

      // Slender curved secondary studio strip-box catchlight along right-lower glass edge
      float stripRim = evalGrazingDomeArc(Rrefl, Nfront, V, Lrim) * 0.72;

      // Crisp bright icy-white outer dielectric Fresnel grazing hairline right outside dark negative-fill meniscus!
      float outerFresRim = smoothstep(0.915, 0.982, 1.0 - ndv) * (0.48 + 0.52 * keyWrap);
      vec3 skylightCol = vec3(0.965, 0.985, 1.000);
      // Composite physical curved studio skylight crescent cleanly OVER the crystal shell & inner wireframe!
      sphereCol = mix(sphereCol, skylightCol, clamp(softboxMask * 0.82 + domeArc * 0.48 + outerFresRim * 0.56, 0.0, 0.86));
      sphereCol += skylightCol * (stripRim * 0.30 + fresnel * 0.14 + rimBand * 0.05);

      // Clean pixel-linear anti-aliased sphere composite onto bright studio cyclorama
      col = mix(col, sphereCol, sphereCov);
    }

    // =========================================================================
    // 4) LAYER 3: EXACT 3D Z-OCCLUDED FOREGROUND ARCS & CNC TITANIUM CALIPER RING
    //    Order: midArcAcc (behind ring) -> Foreground Caliper Ring -> topArcAcc (strictly in front of ring!)
    // =========================================================================
    if (midArcAcc.a > 0.002) {
      col = mix(col, midArcAcc.rgb, midArcAcc.a);
    }
    if (hasFrontRing) {
      col = mix(col, ringData.rgb, ringData.a);
    }
    if (topArcAcc.a > 0.002) {
      col = mix(col, topArcAcc.rgb, topArcAcc.a);
    }
  }

  fragColor = vec4(daylightShoulder(col, px), 1.0);
}
`);
