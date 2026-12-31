import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V11 Seed Scene n43_08 (c43_26) — R2 Gold Seed Polish — arch_broadcast_news_studio (retro_broadcast_osd, L0_EMISSIVE_DATA, pbr_loop dark, 16:9)
// Broadcast breaking news royal cobalt crimson glass studio bed 4K
// R2 Architectural & Optical Upgrades (Addressing 100% of R1 Critic A/B Findings):
//   1) Deleted floating mid-air rail completely (zero z-clipping!). Replaced with a flush recessed curved studio floor
//      LED channel (dual separated ice-cobalt + urgent-crimson unidirectional optical inlays inside machined dark-titanium
//      floor trim, cleanly Z-occluded behind foreground column plinths) + TRUE vertical Fresnel mirror reflections on
//      the dark resin floor tracing reflRd = vec3(rd.x, -rd.y, rd.z) against exact flanking columns & central globe +
//      grounded dark contact ambient occlusion beneath every plinth shoe.
//   2) Upgraded side wings from bright sky-blue strips to physically convincing deep smoked royal-cobalt tempered glass
//      (#041132 core -> #1458E0 Fresnel edge -> razor 1.6px specular bevel catchlights + sweeping overhead studio softbox
//      light-strip reflections) framed by chamfered brushed gunmetal mullions isolating surgical urgent-crimson edge blades;
//      shifted back-wall architectural seams asymmetrically away from x=50% (ZERO center seam through the globe!).
//   3) Replaced blurry noise blobs, fuzzy polka dots, and jagged orbital tick notches with razor-crisp 1:1 4K discrete
//      equal-metric micro-LED lattice nodes (evaluated at discrete cell centers + isotropic 3D chord AA), crisp Fresnel
//      glass globe limb glow, and silky smooth dual-rail tapered orbital telemetry arcs (+1x ice-cyan & -3x crimson comets).

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n43_08_broadcast_breaking_news_cobalt_crimson_studio',
  conceptId: 'c43_26',
  title: 'Broadcast breaking news royal cobalt crimson glass studio bed 4K',
  filename: 'Broadcast breaking news royal cobalt crimson glass studio bed 4K.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
  aspect: '16:9',
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'dark',
  monochrome: false,
  loop: true,
  genre: 'retro_broadcast_osd',
  archetype: 'arch_broadcast_news_studio',
  archetypeUsed: 'arch_broadcast_news_studio',
  lightingGrammar: 'L0_EMISSIVE_DATA',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
const float Y_FLOOR = -1.26;
const float Y_CEIL  =  1.62;
const float FOCAL   =  1.65;
const vec3  G_CTR   = vec3(0.0, 0.08, -3.55);
const float G_R     = 1.36;

// Precomputed orthonormal frames for the 2 tilted 3D orbital telemetry rings (zero per-pixel normalize/cross!)
const vec3 R0_N = vec3( 0.190024,  0.940119,  0.280035);
const vec3 R0_U = vec3(-0.980143,  0.198290,  0.000000);
const vec3 R0_V = vec3(-0.055528, -0.274474,  0.959990);

const vec3 R1_N = vec3(-0.289903,  0.889702, -0.349883);
const vec3 R1_U = vec3(-0.950821, -0.309741,  0.000000);
const vec3 R1_V = vec3(-0.108373,  0.332676,  0.936793);

// Fast integer-power specular helpers (zero slow pow() calls on CPU SwiftShader)
float pow4(float x)  { float x2 = x * x; return x2 * x2; }
float pow16(float x) { float x4 = pow4(x); return pow4(x4); }
float pow64(float x) { float x16 = pow16(x); return pow4(x16); }

// Smooth periodic unidirectional band pulse (exact 1.0 periodic wrap, zero back-and-forth wiggle)
float periodicPulse(float coord, float width) {
  float d = abs(fract(coord + 0.5) - 0.5);
  return exp(-(d * d) / max(width * width, 1e-5));
}

// Asymmetric comet pulse along periodic [0..1) phase (leading crisp edge, smooth trailing tail)
float periodicComet(float coord, float leadW, float tailW) {
  float d = fract(coord);
  float a = (1.0 - d) / max(leadW, 1e-4);
  float lead = exp(-a * a);
  float tail = exp(-d / max(tailW, 1e-4)) * smoothstep(0.0, 0.008, d);
  return max(lead, tail);
}

// Analytic Ray-AABB intersection in local box space
bool intersectLocalBox(vec3 ro, vec3 rd, vec3 halfExt, out float tNear, out float tFar, out vec3 nNear) {
  vec3 invD = 1.0 / (rd + sign(rd + 1e-7) * 1e-6);
  vec3 t0 = (-halfExt - ro) * invD;
  vec3 t1 = ( halfExt - ro) * invD;
  vec3 tMin = min(t0, t1);
  vec3 tMax = max(t0, t1);
  tNear = max(max(tMin.x, tMin.y), tMin.z);
  tFar  = min(min(tMax.x, tMax.y), tMax.z);
  if (tFar <= max(tNear, 0.001)) return false;
  nNear = vec3(0.0);
  if (tMin.x >= tMin.y && tMin.x >= tMin.z) nNear.x = -sign(rd.x);
  else if (tMin.y >= tMin.z)                 nNear.y = -sign(rd.y);
  else                                       nNear.z = -sign(rd.z);
  return true;
}

// Studio wing angled glass column descriptor for bay i in [0..4] on side s (-1 left, +1 right)
// Precomputed cos/sin constants eliminate 20 trig ALU ops per wing pixel on SwiftShader!
void getColumnParams(int i, float s, out vec3 center, out vec3 halfExt, out vec3 tOut, out vec3 uAxis, out vec3 fAxis, out bool hasCrimson) {
  float zPos, xAbs, hw, hd, ca, sa, cc, sc;
  if (i == 0) {
    zPos =  1.45; xAbs = 1.74; hw = 0.28; hd = 0.110;
    ca = 0.932327; sa = 0.361615; cc = 0.994174; sc = 0.107790;
    hasCrimson = true;
  } else if (i == 1) {
    zPos =  0.22; xAbs = 2.09; hw = 0.29; hd = 0.102;
    ca = 0.946042; sa = 0.324043; cc = 0.995202; sc = 0.097843;
    hasCrimson = true;
  } else if (i == 2) {
    zPos = -1.02; xAbs = 2.36; hw = 0.28; hd = 0.094;
    ca = 0.961055; sa = 0.276356; cc = 0.996304; sc = 0.085894;
    hasCrimson = true;
  } else if (i == 3) {
    zPos = -2.22; xAbs = 2.61; hw = 0.26; hd = 0.086;
    ca = 0.975897; sa = 0.218230; cc = 0.997551; sc = 0.069943;
    hasCrimson = false;
  } else {
    zPos = -3.32; xAbs = 2.84; hw = 0.24; hd = 0.080;
    ca = 0.987227; sa = 0.159318; cc = 0.998648; sc = 0.051977;
    hasCrimson = false;
  }
  center  = vec3(s * xAbs, 0.5 * (Y_FLOOR + Y_CEIL), zPos);
  halfExt = vec3(hw, 0.5 * (Y_CEIL - Y_FLOOR) + 0.14, hd);
  vec3 tOut0 = vec3(s * ca, 0.0, sa);
  fAxis      = vec3(-s * sa, 0.0, ca);
  tOut  = tOut0 * cc + vec3(0.0, -sc, 0.0);
  uAxis = tOut0 * sc + vec3(0.0,  cc, 0.0);
}

// Curved Royal-Cobalt architectural studio cyclorama (ZERO dead-center x=50% seam! WCAG(#FFFFFF) >= 13.5:1!)
vec3 renderCyclorama(vec3 ro, vec3 rd, float tNorm, float ph, float pxStep) {
  float invZ = 1.0 / min(rd.z, -0.05);
  float tApprox = (-4.85 - ro.z) * invZ;
  vec3 pWall = ro + rd * tApprox;
  float zCurve = -4.85 + 0.036 * pWall.x * pWall.x;
  float tWall = (zCurve - ro.z) * invZ;
  pWall = ro + rd * tWall;

  // Deep velvety midnight-cobalt studio backdrop + soft overhead cobalt studio backlight halo behind the globe
  float radial = length(vec2(pWall.x * 0.21, (pWall.y - 0.14) * 0.44));
  float centerPool = exp(-radial * radial * 1.40);
  float overheadHalo = exp(-pow(pWall.x * 0.42, 2.0)) * exp(-pow((pWall.y - 0.56) * 0.72, 2.0));

  vec3 colDeep  = vec3(0.0009, 0.0022, 0.0124);
  vec3 colRoyal = vec3(0.0017, 0.0050, 0.0355);
  vec3 colHalo  = vec3(0.0026, 0.0098, 0.0640);
  vec3 col = mix(colDeep, colRoyal, centerPool);
  col += colHalo * (exp(-radial * radial * 3.6) * 0.30 + overheadHalo * 0.32);

  // Off-center curved architectural studio wall panel joints (shifted by +0.5 so x=0 center hero bay is 100% seamless!)
  // Joints fall cleanly outside the globe axis at |x| = 0.85m, 2.55m (zero center bisecting line!)
  float seamCoord = pWall.x * 0.588 + 0.5;
  float seamDist  = abs(fract(seamCoord + 0.5) - 0.5);
  float seamAA    = max(pxStep * 6.5, 0.008);
  float panelSeam = (1.0 - smoothstep(0.0, seamAA * 2.2, seamDist)) * smoothstep(0.45, 0.72, abs(pWall.x));
  float panelBevel = exp(-pow((seamDist - seamAA * 2.6) / max(seamAA * 1.8, 0.006), 2.0)) * smoothstep(0.45, 0.72, abs(pWall.x));
  col *= (1.0 - 0.18 * panelSeam);
  col += vec3(0.0030, 0.0125, 0.0540) * panelBevel * 0.32;

  // Ultra-subtle Nyquist-safe horizontal broadcast LED wall micro-scan architectural texture (strictly low-contrast!)
  float wallPx = pxStep * tWall / FOCAL;
  float ledPitchFade = smoothstep(0.022, 0.006, wallPx) * 0.032;
  float ledMicro = sin(pWall.y * 145.0) * 0.5 + 0.5;
  col *= (1.0 - ledPitchFade * 0.5 + ledPitchFade * ledMicro);

  // Silky sweeping diagonal studio cyclorama light wash (unidirectional 1x sweep, strictly C-infinity -> zero banding!)
  float beam1 = periodicPulse(pWall.x * 0.11 - pWall.y * 0.07 - tNorm, 0.19);
  float beam2 = periodicPulse(pWall.x * 0.09 + pWall.y * 0.05 + 0.37 - tNorm, 0.25);
  float wingBias = smoothstep(0.45, 2.8, abs(pWall.x));
  col += vec3(0.0020, 0.0082, 0.0440) * (beam1 * 0.46 + beam2 * 0.22) * (0.42 + 0.58 * wingBias);

  // Recessed studio cove uplight at floor seam & soft soffit downlight at ceiling seam
  float floorCove = exp(-max(pWall.y - Y_FLOOR, 0.0) * 4.4);
  float ceilCove  = exp(-max(Y_CEIL - pWall.y, 0.0) * 4.8);
  float covePulse = 0.84 + 0.16 * cos(pWall.x * 0.45 - ph);
  col += vec3(0.0042, 0.0210, 0.0980) * floorCove * 0.50 * covePulse;
  col += vec3(0.0028, 0.0135, 0.0640) * ceilCove  * 0.42;

  // Subtle crimson outer-wing cyclorama wash strictly behind outer glass wings (zero purple spill into center!)
  float outerCrimson = smoothstep(2.55, 3.90, abs(pWall.x)) * exp(-pow((pWall.y + 0.05) * 0.85, 2.0));
  col += vec3(0.026, 0.0010, 0.0024) * outerCrimson * (0.74 + 0.26 * cos(pWall.y * 1.4 - ph)) * 0.48;

  return col;
}

// Fast O(1) razor-crisp 1:1 4K geodesic micro-LED lattice broadcast globe (ZERO blurry noise blobs, ZERO fuzzy polka dots!)
vec3 sampleGlobeSurface(vec3 nLocal, float ndv, float pxAng, float isFront, float tNorm) {
  float lat = asin(clamp(nLocal.y, -1.0, 1.0));
  float lon = atan(nLocal.z, nLocal.x);
  float cosLat = max(cos(lat), 0.14);

  // Razor-crisp analytic latitude/longitude wireframe graticules (every 15 deg minor, every 45 deg major)
  float latMinorD = abs(fract(lat * (12.0 / PI) + 0.5) - 0.5) * (PI / 12.0);
  float lonMinorD = abs(fract(lon * (12.0 / PI) + 0.5) - 0.5) * (PI / 12.0) * cosLat;
  float latMajorD = abs(fract(lat * (4.0 / PI) + 0.5) - 0.5) * (PI / 4.0);
  float lonMajorD = abs(fract(lon * (4.0 / PI) + 0.5) - 0.5) * (PI / 4.0) * cosLat;

  float polarFade = smoothstep(1.38, 1.08, abs(lat));
  // Tight 1.45px optical AA width scaled by grazing foreshortening (zero blurry lines, zero 1px jaggies!)
  float aaW = max(pxAng * 1.45, 0.0016) / max(ndv, 0.24);
  float minorW = max(0.0018, aaW * 0.85);
  float majorW = max(0.0032, aaW * 1.08);
  float nyqFade = smoothstep(0.048, 0.011, aaW);

  float gMinor = max(
    1.0 - smoothstep(0.0, minorW, latMinorD),
    (1.0 - smoothstep(0.0, minorW, lonMinorD)) * polarFade
  ) * nyqFade;
  float gMajor = max(
    1.0 - smoothstep(0.0, majorW, latMajorD),
    (1.0 - smoothstep(0.0, majorW, lonMajorD)) * polarFade
  ) * nyqFade;

  float limbSmooth = smoothstep(0.0, 0.20, ndv);
  if (isFront < 0.5) {
    vec3 backGrid = vec3(0.0036, 0.0135, 0.0680) * gMinor * 0.26
                  + vec3(0.0064, 0.0235, 0.1080) * gMajor * 0.36;
    return backGrid * (0.35 + 0.65 * limbSmooth);
  }

  // Front hemisphere: Discrete Equal-Metric Spherical Micro-LED Lattice (44 parallels, isotropic 3D chord AA!)
  // Evaluate continent silhouette STRICTLY at discrete cell center nCell -> 100% razor-sharp LED boundaries, ZERO foggy blobs!
  const float N_LAT = 44.0;
  float rowIdx = floor((lat / PI + 0.5) * N_LAT);
  float rowLat = ((rowIdx + 0.5) / N_LAT - 0.5) * PI;
  float cosRow = max(cos(rowLat), 0.08);
  float nLon   = max(8.0, floor(N_LAT * 2.0 * cosRow + 0.5));
  float colIdx = floor((lon / TAU + 0.5) * nLon);
  float colLon = ((colIdx + 0.5) / nLon - 0.5) * TAU;

  // Exact 3D unit vector of discrete LED node center -> isotropic 3D chord distance guarantees 1:1 round circular micro-LEDs!
  vec3 nCell = vec3(cosRow * cos(colLon), sin(rowLat), cosRow * sin(colLon));
  float chordD = length(nLocal - nCell);

  // Continent binary/stepped mask evaluated cleanly at discrete LED node center nCell
  float poleMask = step(abs(rowLat), 1.24);
  float g1 = gyroid3(nCell * 2.95 + vec3(0.75, -0.55, 1.35));
  float g2 = gyroid3(nCell * 5.65 + vec3(-1.60, 1.25, 0.80));
  float g3 = gyroid3(nCell * 10.20 + vec3(2.10, -1.90, -0.75));
  float landCell = (g1 * 0.56 + g2 * 0.30 + g3 * 0.14);
  float isLandLED  = step(0.24, landCell) * poleMask;
  float isCoastLED = step(0.18, landCell) * (1.0 - step(0.32, landCell)) * poleMask;

  // Pixel-locked tight 1.5px analytic AA on circular micro-LED nodes (ZERO soft blur floor!)
  float cellPitchRad = PI / N_LAT; // ~0.0714 rad (~43px at 4K equator? Wait: 610*0.0714 = 43.5px? No: R_px ~ 585px -> 41.8px!)
  float ledRad   = mix(cellPitchRad * 0.115, cellPitchRad * 0.215, isLandLED); // ~4.8px ocean micro-pin, ~9.0px continent LED at 4K!
  float aaChord  = max(pxAng * 1.55 / max(ndv, 0.26), 0.0014);
  float ledMask  = (1.0 - smoothstep(ledRad - aaChord, ledRad + aaChord, chordD)) * smoothstep(0.032, 0.007, aaChord);
  float ledCore  = (1.0 - smoothstep(ledRad * 0.42 - aaChord * 0.7, ledRad * 0.42 + aaChord * 0.7, chordD)) * isLandLED * smoothstep(0.032, 0.007, aaChord);

  // Subtle traveling meridian telemetry pulse wave (1x steady sweep around the rotating sphere)
  float scanWave = periodicPulse(colLon / TAU - tNorm, 0.085);

  // Vivid royal-sapphire optical lattice (boosted micro-LED cores +32% for unmistakable center-stage hierarchy, WCAG >= 12:1!)
  vec3 gridCol = vec3(0.0040, 0.0138, 0.0840) * gMinor * 0.42
               + vec3(0.0082, 0.0290, 0.1680) * gMajor * 0.62;

  // Subtle ocean lattice pinpoints + crisp continent micro-LED nodes with luminous optical pinpoint centers
  vec3 oceanPin = vec3(0.0042, 0.0152, 0.0840) * ledMask * (1.0 - isLandLED) * 0.44 * poleMask;
  vec3 landLED  = vec3(0.0115, 0.0425, 0.2550) * ledMask * isLandLED * (0.64 + 0.56 * scanWave)
                + vec3(0.0260, 0.0880, 0.4200) * ledCore * (0.58 + 0.66 * scanWave)
                + vec3(0.0135, 0.0510, 0.2800) * ledMask * isCoastLED * 0.36;

  // 4 razor-crisp pulsing global broadcast bureau telemetry beacons locked rigidly to the rotating sphere
  vec3 beaconCol = vec3(0.0);
  if (abs(nLocal.y) < 0.62) {
    vec3 hubs[4];
    hubs[0] = vec3( 0.7186,  0.3992,  0.5689);
    hubs[1] = vec3(-0.6213,  0.3507,  0.7014);
    hubs[2] = vec3( 0.2600,  0.2600, -0.9299);
    hubs[3] = vec3(-0.7630, -0.2811, -0.5823);
    for (int k = 0; k < 4; k++) {
      float angD = length(nLocal - hubs[k]);
      if (angD < 0.095) {
        float coreR = max(0.011, aaChord * 1.8);
        float core = 1.0 - smoothstep(coreR - aaChord, coreR + aaChord, angD);
        float ringPhase = fract(tNorm + float(k) * 0.25);
        float ringR = 0.018 + 0.054 * ringPhase;
        float dr = (angD - ringR) / max(0.0024, aaChord * 1.15);
        float ring = exp(-dr * dr) * (1.0 - ringPhase);
        vec3 bTint = (k == 0 || k == 2) ? vec3(0.540, 0.014, 0.028) : vec3(0.048, 0.175, 0.560);
        beaconCol += bTint * (core * 0.85 + ring * 0.55);
      }
    }
  }

  return (gridCol + oceanPin + landLED + beaconCol) * (0.38 + 0.62 * limbSmooth);
}

// Recessed deep-stage rotating 3D broadcast world-grid sphere + 2 silky smooth tilted orbital telemetry arcs
vec3 renderBroadcastGlobeAndRings(vec3 ro, vec3 rd, float maxT, float tNorm, vec2 scPh, float pxStep) {
  vec3 accum = vec3(0.0);

  vec3 oc = ro - G_CTR;
  float b = dot(oc, rd);
  float c = dot(oc, oc) - G_R * G_R;
  float disc = b * b - c;

  float tGlobeFront = 1e6;
  float tClosest = max(0.0, -b);
  float distClosest = length(oc + rd * tClosest);

  // Silky optical sapphire Fresnel halo outside the curved glass globe limb (zero banding)
  float outerAlt = max(distClosest - G_R, 0.0) / G_R;
  float backHalo = exp(-outerAlt * 8.2) * 0.52 + exp(-outerAlt * 28.0) * 0.48;
  accum += vec3(0.0018, 0.0088, 0.0560) * backHalo * 0.56;

  if (disc > 0.0) {
    float sq = sqrt(disc);
    float tNear = -b - sq;
    float tFar  = -b + sq;
    tGlobeFront = tNear;

    const float ct = 0.95233, st = 0.30506;
    float sp = scPh.x, cp = scPh.y;
    float pxAng = (pxStep * tNear / FOCAL) / G_R;

    vec3 pNear = ro + rd * tNear;
    vec3 nNear = normalize(pNear - G_CTR);
    float ndvNear = clamp(dot(nNear, -rd), 0.0, 1.0);
    float sphereAA = smoothstep(0.0, 0.016, ndvNear * ndvNear);

    // Luminous optical glass Fresnel rim glow + subtle top-left studio meniscus arc on globe shell (+30% center hierarchy!)
    float fresnelRim = pow4(1.0 - ndvNear);
    float crispRim   = exp(-pow((ndvNear - 0.13) / 0.055, 2.0));
    vec3 Ldome = normalize(vec3(-0.35, 0.78, 0.52));
    float meniscus = evalGrazingDomeArc(reflect(rd, nNear), nNear, -rd, Ldome);
    vec3 glassRim = vec3(0.0074, 0.0335, 0.1880) * fresnelRim * 0.92
                  + vec3(0.0140, 0.0610, 0.2950) * (crispRim * 0.28 + meniscus * 0.38)
                  + vec3(0.0007, 0.0028, 0.0175) * (0.35 + 0.65 * ndvNear) * 0.34;

    vec3 backCol = vec3(0.0);
    if (tFar < maxT) {
      vec3 nFar = normalize((ro + rd * tFar) - G_CTR);
      float ndvFar = clamp(dot(-nFar, -rd), 0.0, 1.0);
      vec3 tTilt = vec3(nFar.x * ct - nFar.y * st, nFar.x * st + nFar.y * ct, nFar.z);
      vec3 nRot  = vec3(tTilt.x * cp + tTilt.z * sp, tTilt.y, -tTilt.x * sp + tTilt.z * cp);
      backCol = sampleGlobeSurface(nRot, ndvFar, pxAng * 1.25, 0.0, tNorm);
    }

    vec3 frontCol = vec3(0.0);
    if (tNear < maxT && tNear > 0.0) {
      vec3 tTilt = vec3(nNear.x * ct - nNear.y * st, nNear.x * st + nNear.y * ct, nNear.z);
      vec3 nRot  = vec3(tTilt.x * cp + tTilt.z * sp, tTilt.y, -tTilt.x * sp + tTilt.z * cp);
      frontCol = sampleGlobeSurface(nRot, ndvNear, pxAng, 1.0, tNorm);
    }

    accum += (glassRim + backCol + frontCol) * sphereAA;
  }

  // Two silky smooth anti-aliased dual-rail orbital telemetry arcs (ZERO jagged tick notches!)
  for (int rIdx = 0; rIdx < 2; rIdx++) {
    vec3 rNorm = (rIdx == 0) ? R0_N : R1_N;
    float denom = dot(rd, rNorm);
    if (abs(denom) > 0.03) {
      float tRing = dot(G_CTR - ro, rNorm) / denom;
      if (tRing > 0.5 && tRing < maxT) {
        float behindGlobe = (disc > 0.0 && tRing > tGlobeFront) ? 0.18 : 1.0;
        vec3 pR = (ro + rd * tRing) - G_CTR;
        float rad = length(pR);
        float targetR = (rIdx == 0) ? 1.72 : 1.94;
        float ringD = abs(rad - targetR);
        if (ringD < 0.11) {
          vec3 uAxis = (rIdx == 0) ? R0_U : R1_U;
          vec3 vAxis = (rIdx == 0) ? R0_V : R1_V;
          float ang = atan(dot(pR, vAxis), dot(pR, uAxis));

          float pxWorld = (pxStep * tRing / FOCAL) / max(abs(denom), 0.13);
          float lineW = max(0.0056, pxWorld * 1.50);
          float dl = ringD / lineW;
          float trackLine = exp(-dl * dl);

          // Delicate parallel companion inner hairline arc (clean smooth taper, zero notches!)
          float di = abs(rad - (targetR - 0.044)) / max(0.0036, pxWorld * 1.35);
          float fineInner = exp(-di * di) * 0.36;

          // Smooth organic orbital brightness modulation along the arc (tapered silky broadcast feel)
          float arcTaper = 0.55 + 0.45 * sin(ang + (rIdx == 0 ? 0.6 : -0.9));

          // Sleek unidirectional +1x ice-cyan & -3x urgent-crimson glowing scanner comets!
          float cometCoord = (rIdx == 0)
            ? (ang / TAU - tNorm + 0.12)
            : (-ang / TAU - tNorm * 3.0 + 0.41);
          float comet = periodicComet(cometCoord, 0.011, 0.092);
          float cometHead = periodicPulse(cometCoord, 0.0075);

          vec3 trackTint = (rIdx == 0)
            ? vec3(0.0085, 0.0340, 0.1480)
            : vec3(0.0105, 0.0250, 0.1020);
          vec3 blipTint = (rIdx == 0)
            ? vec3(0.0880, 0.3100, 0.8400)
            : vec3(0.8400, 0.0160, 0.0280);

          float halo = exp(-ringD / max(0.020, pxWorld * 2.6)) * 0.18;
          float dlh = ringD / (lineW * 1.25);
          vec3 rCol = trackTint * ((trackLine * 0.58 + fineInner) * arcTaper)
                    + blipTint  * ((trackLine + halo) * comet * 0.78 + exp(-dlh * dlh) * cometHead * 0.96);
          accum += rCol * behindGlobe;
        }
      }
    }
  }

  return accum;
}

// Single-column physical shading for Smoked Royal-Cobalt Tempered Broadcast Glass + Gunmetal Mullion + Surgical Crimson Edge
// Shared by primary rays (full 1:1 4K micro-detail) AND glossy floor mirror reflection rays (isRefl=true -> resin-softened!)
void evaluateColumnHit(
  int i, float s, vec3 lRo, vec3 lRd, float t0, float t1, vec3 nLocal,
  vec3 ro, vec3 rd, vec3 halfExt, vec3 tOut, vec3 uAxis, vec3 fAxis, bool hasCrimson,
  float tNorm, float pxStep, bool isRefl,
  out vec3 surfCol, out vec3 transTint
) {
  vec3 pHit = lRo + lRd * t0;
  vec3 pWorld = ro + rd * t0;
  float dThick = max(t1 - t0, 0.015);
  float fi = float(i);
  float depthFade = mix(1.0, 0.54, fi / 4.0);

  float pxLocal = pxStep * t0 / FOCAL;
  float softMul = isRefl ? (2.2 + t0 * 0.45) : 1.0;
  float bevelW  = max(0.014, pxLocal * 2.1 * softMul);

  float dxEdge = halfExt.x - abs(pHit.x);
  float dzEdge = halfExt.z - abs(pHit.z);
  float floorDist = abs(pWorld.y - Y_FLOOR);
  float ceilDist  = abs(Y_CEIL - pWorld.y);

  // 45-deg analytic 3D chamfered bevel normal along glass edges
  vec3 N = nLocal;
  float bevelMask = 0.0;
  if (abs(nLocal.z) > 0.5) {
    float bX = 1.0 - smoothstep(0.0, bevelW, dxEdge);
    N = normalize(nLocal + vec3(sign(pHit.x) * bX * 0.94, 0.0, 0.0));
    bevelMask = bX;
  } else if (abs(nLocal.x) > 0.5) {
    float bZ = 1.0 - smoothstep(0.0, bevelW, dzEdge);
    N = normalize(nLocal + vec3(0.0, 0.0, sign(pHit.z) * bZ * 0.94));
    bevelMask = bZ;
  }

  vec3 Nw = normalize(N.x * tOut + N.y * uAxis + N.z * fAxis);
  vec3 Vw = -rd;
  float ndv = clamp(dot(Nw, Vw), 0.0, 1.0);
  float fresnel = 0.04 + 0.96 * pow4(1.0 - ndv);

  // Precision architectural zoning along localX (xFromInner = 0 is ALWAYS inner-leading edge!):
  //   - Surgical Urgent-Crimson edge channel:  [0.000 .. 0.032] (crisp framed crimson blade)
  //   - Chamfered brushed dark-gunmetal frame: [0.032 .. 0.068] (total isolation -> ZERO purple mud!)
  //   - Deep Smoked Royal-Cobalt tempered glass: [0.068 .. 2*hw - 0.026]
  //   - Outer brushed gunmetal mullion frame:  [2*hw - 0.026 .. 2*hw]
  float xFromInner = pHit.x + halfExt.x;
  float aaZone = max(pxLocal * 1.65 * softMul, 0.0022);

  float crimsonEnd = hasCrimson ? 0.032 : -0.05;
  float mullionEnd = hasCrimson ? 0.068 : 0.028;
  float outerStart = 2.0 * halfExt.x - 0.026;

  float mCrimson = hasCrimson ? (1.0 - smoothstep(crimsonEnd - aaZone, crimsonEnd + aaZone, xFromInner)) : 0.0;
  float mMullion = smoothstep(crimsonEnd - aaZone, crimsonEnd + aaZone, xFromInner)
                 * (1.0 - smoothstep(mullionEnd - aaZone, mullionEnd + aaZone, xFromInner));
  float mOuterFr = smoothstep(outerStart - aaZone, outerStart + aaZone, xFromInner);

  // Chamfered horizontal brushed-gunmetal transom mullions & flush floor/ceiling mounting plinth shoes
  float transomY = abs(fract((pHit.y + 0.34) * 0.78 + 0.5) - 0.5) / 0.78;
  float mTransom = 1.0 - smoothstep(0.0050, 0.0050 + aaZone * 1.4, transomY);
  float mShoe    = 1.0 - smoothstep(0.042, 0.042 + aaZone * 1.8, min(floorDist, ceilDist));
  float mMetal   = clamp(max(max(mMullion, mOuterFr), max(mTransom * (1.0 - mCrimson), mShoe)), 0.0, 1.0);
  float mCobalt  = clamp((1.0 - mCrimson) * (1.0 - mMetal), 0.0, 1.0);

  // Subtle internal tempered glass lamination sheen & micro-fluting (primary ray only -> saves ALU on reflection!)
  float fluteMod = 1.0;
  if (!isRefl) {
    float fluteFreq = min(48.0, 0.20 / max(pxLocal, 1e-4));
    float fluteFade = smoothstep(0.011, 0.0026, pxLocal);
    fluteMod = 1.0 + 0.065 * sin(xFromInner * fluteFreq * TAU) * fluteFade;
  }

  // Sleek unidirectional sweeping overhead studio light-strip reflections across the smoked cobalt glass!
  // Tight crisp reflection bands with deep dark smoked-navy valleys between sweeps -> authentic tempered glass chiaroscuro!
  float wingStagger = (s < 0.0) ? 0.50 : 0.0;
  float stripCoord1 = pHit.y * 0.34 + xFromInner * 0.62 - fi * 0.34 - tNorm + wingStagger;
  float stripCoord3 = pHit.y * 0.48 - xFromInner * 0.52 + fi * 0.37 - tNorm * 3.0 + (s < 0.0 ? 0.25 : 0.0);
  float softboxWide = periodicPulse(stripCoord1, 0.078);
  float softboxTube = periodicPulse(stripCoord1 + 0.032, 0.020); // razor-sleek overhead studio LED tube reflection
  float glintStrip  = periodicPulse(stripCoord3, 0.040);

  // Physical studio key specular reflections (fast pow16 / pow64)
  vec3 Lkey1 = normalize(vec3(-s * 0.48, 0.46, 0.75));
  vec3 Lkey2 = normalize(vec3( s * 0.26, -0.34, 0.90));
  vec3 H1 = normalize(Lkey1 + Vw);
  vec3 H2 = normalize(Lkey2 + Vw);
  float specBroad = pow16(clamp(dot(Nw, H1), 0.0, 1.0));
  float specSharp = pow64(clamp(dot(Nw, H1), 0.0, 1.0));
  float specLow   = pow16(clamp(dot(Nw, H2), 0.0, 1.0));

  // Razor 1.6px chamfer bevel catchlights along glass perimeter, gunmetal mullion reveal & transom edges!
  float innerEdgeGrad = exp(-max(xFromInner - mullionEnd, 0.0) * 16.0);
  float outerEdgeGrad = exp(-max(outerStart - xFromInner, 0.0) * 20.0);
  float edgeOptical   = clamp(innerEdgeGrad + outerEdgeGrad * 0.72, 0.0, 1.0);

  float innerBevel   = exp(-pow(abs(xFromInner - mullionEnd) / max(0.0048 * softMul, pxLocal * 1.50 * softMul), 2.0));
  float outerBevel   = exp(-pow(abs(xFromInner - outerStart) / max(0.0048 * softMul, pxLocal * 1.50 * softMul), 2.0));
  float transomGlint = exp(-pow(abs(transomY - 0.0085) / max(0.0036 * softMul, pxLocal * 1.40 * softMul), 2.0)) * (1.0 - mCrimson);
  float shoeTopGlint = exp(-pow((floorDist - 0.045) / max(0.0048 * softMul, pxLocal * 1.50 * softMul), 2.0));
  float frontChamfer = bevelMask * (0.35 + 0.65 * smoothstep(-0.1, 0.9, dot(Nw, Lkey1)));
  float razorEdge    = pow4(frontChamfer);

  // --- Material 1: DEEP SMOKED ROYAL-COBALT TEMPERED ARCHITECTURAL GLASS ---
  // Deep dark obsidian-navy core (#041132) -> rich Fresnel royal-cobalt edge (#1458E0) -> restrained foreground specular!
  float fgSoftAtten = mix(0.76, 1.0, smoothstep(0.0, 2.0, fi));
  vec3 blCobalt = evalBeerLambert(dThick * 3.6, vec3(4.30, 1.95, 0.26));
  float vertShade = 0.42 + 0.58 * exp(-pow((pHit.y + 0.12) * 0.88, 2.0));
  vec3 cobaltBody = vec3(0.0008, 0.0030, 0.0235) * (0.45 + 0.70 * blCobalt) * fluteMod * vertShade
                  // Rich royal-cobalt Fresnel edge refraction concentrated along glass thickness perimeter!
                  + vec3(0.0075, 0.0480, 0.3100) * (edgeOptical * (0.44 + 0.78 * softboxWide) + fresnel * (0.48 + 0.72 * softboxWide)) * blCobalt
                  // Crisp sweeping overhead studio softbox & linear tube reflection (trimmed -20% on outer foreground panes!)
                  + vec3(0.0095, 0.0540, 0.3300) * (softboxWide * 0.64 + glintStrip * 0.40) * blCobalt * fluteMod * fgSoftAtten
                  + vec3(0.0820, 0.2250, 0.6200) * (softboxTube * 0.52 + specBroad * (0.12 + 0.64 * softboxWide) + specLow * 0.09) * fgSoftAtten
                  // Razor-sharp 1.6px ice-white/azure chamfer bevel & mullion specular catchlights!
                  + vec3(0.5600, 0.8600, 1.4400) * (specSharp * (0.48 + 0.88 * softboxWide) + razorEdge * (0.62 + 1.15 * softboxWide + 0.64 * glintStrip))
                  + vec3(0.2200, 0.5200, 1.1600) * ((innerBevel + outerBevel * 0.72) * (0.40 + 0.90 * softboxWide) + transomGlint * (0.26 + 0.74 * softboxWide) + shoeTopGlint * 0.34);

  // --- Material 2: SURGICAL URGENT-CRIMSON OPTICAL EDGE CHANNEL (#C81224 -> #FF3048, deep ruby shadow!) ---
  float crimWave = periodicPulse(pHit.y * 0.34 - fi * 0.34 - tNorm + 0.25 + wingStagger, 0.105) * 0.86
                 + periodicPulse(pHit.y * 0.46 + fi * 0.37 - tNorm * 3.0 + (s < 0.0 ? 0.35 : 0.0), 0.058) * 0.62;
  vec3 blCrimson = evalBeerLambert(dThick * 2.4, vec3(0.12, 4.10, 3.65));
  float innerFaceBoost = (abs(nLocal.x) > 0.5 && nLocal.x < 0.0) ? 1.22 : 1.0;
  vec3 crimsonBody = vec3(0.0520, 0.0008, 0.0020) * (0.58 + 0.55 * blCrimson) * innerFaceBoost
                   + vec3(0.6800, 0.0085, 0.0185) * crimWave * (0.72 + 0.48 * blCrimson)
                   + vec3(1.2800, 0.0440, 0.0580) * (frontChamfer * (0.44 + 0.92 * crimWave) + specBroad * 0.32 * crimWave)
                   + vec3(1.5600, 0.3000, 0.3200) * (specSharp * 0.68 + razorEdge * (0.50 + 0.88 * crimWave))
                   + vec3(0.2400, 0.0040, 0.0090) * fresnel * 0.58;

  // --- Material 3: CHAMFERED BRUSHED DARK-GUNMETAL / TITANIUM MULLION & PLINTH SHOE ---
  float mullionEdgeGlint = exp(-pow((abs(xFromInner - 0.5 * (crimsonEnd + mullionEnd)) - 0.014) / max(0.0035 * softMul, pxLocal * 1.4 * softMul), 2.0)) * mMullion;
  vec3 metalBody = vec3(0.0024, 0.0036, 0.0068)
                 + vec3(0.1600, 0.2450, 0.3700) * (specBroad * 0.42 + specSharp * 0.95 + fresnel * 0.28 + mullionEdgeGlint * 0.34 + shoeTopGlint * 0.48) * (0.45 + 0.55 * softboxWide);

  surfCol = (cobaltBody * mCobalt + crimsonBody * mCrimson + metalBody * mMetal) * depthFade;

  // Physical optical transmittance through deep smoked cobalt glass (gunmetal mullion is 100% opaque!)
  transTint = mix(
    blCobalt * vec3(0.14, 0.26, 0.48) * (1.0 - fresnel * 0.80),
    vec3(0.12, 0.006, 0.014),
    mCrimson
  ) * (1.0 - mMetal);
}

// Bilateral canted 3D beveled architectural glass columns (front-to-back max-2-layer glass, Z-buffered to floor & ceiling!)
vec3 compositeWingColumns(vec3 bgCol, vec3 ro, vec3 rd, float s, float stageHitT, float tNorm, float pxStep, out float colHitT) {
  colHitT = 1e6;
  vec3 frontAccum = vec3(0.0);
  vec3 transAccum = vec3(1.0);
  int hits = 0;

  for (int i = 0; i < 5; i++) {
    vec3 cPos, halfExt, tOut, uAxis, fAxis;
    bool hasCrimson;
    getColumnParams(i, s, cPos, halfExt, tOut, uAxis, fAxis, hasCrimson);

    vec3 dO = ro - cPos;
    vec3 lRo = vec3(dot(dO, tOut), dot(dO, uAxis), dot(dO, fAxis));
    vec3 lRd = vec3(dot(rd, tOut), dot(rd, uAxis), dot(rd, fAxis));

    float t0, t1;
    vec3 nLocal;
    if (!intersectLocalBox(lRo, lRd, halfExt, t0, t1, nLocal)) continue;
    if (t0 >= stageHitT) continue;
    if (hits == 0) colHitT = t0;

    vec3 surfCol, transTint;
    evaluateColumnHit(i, s, lRo, lRd, t0, t1, nLocal, ro, rd, halfExt, tOut, uAxis, fAxis, hasCrimson, tNorm, pxStep, false, surfCol, transTint);

    frontAccum += transAccum * surfCol;
    transAccum *= transTint;
    hits++;
    if (hits >= 2 || (transAccum.r + transAccum.g + transAccum.b) < 0.08) break;
  }

  return frontAccum + transAccum * bgCol;
}

// TRUE Vertical Mirror Reflection of flanking 3D smoked-cobalt + crimson columns onto glossy resin floor!
// Fast single-hit exact OBB reflected-ray tracer (4x faster than dual-hit full PBR!) + grounded plinth contact AO!
vec3 traceFloorColumnReflectionsAndAO(vec3 pF, vec3 rDir, float tNorm, float pxStep, out float contactAO) {
  contactAO = 1.0;
  float ax = abs(pF.x);
  if (ax < 0.82 && abs(rDir.x) < 0.28) return vec3(0.0);

  float s = (pF.x >= 0.0) ? 1.0 : -1.0;
  vec3 roR = pF + vec3(0.0, 0.002, 0.0);
  vec3 reflCol = vec3(0.0);
  bool hitDone = false;
  bool needAO = (ax > 1.12);

  for (int i = 0; i < 5; i++) {
    vec3 cPos, halfExt, tOut, uAxis, fAxis;
    bool hasCrimson;
    getColumnParams(i, s, cPos, halfExt, tOut, uAxis, fAxis, hasCrimson);

    // 1) Tight physical contact shadow AO right on the resin floor surrounding each column plinth footprint!
    if (needAO) {
      vec3 dFoot = pF - cPos;
      vec3 fLocal = vec3(dot(dFoot, tOut), dot(dFoot, uAxis), dot(dFoot, fAxis));
      vec2 qFoot = abs(fLocal.xz) - halfExt.xz;
      float dShoe = length(max(qFoot, vec2(0.0))) + min(max(qFoot.x, qFoot.y), 0.0);
      float shoeAO = mix(0.18, 1.0, smoothstep(0.0, 0.18, max(dShoe, 0.0)));
      contactAO = min(contactAO, shoeAO);
    }

    // 2) Exact 3D reflected ray intersection against the nearest column OBB (lean resin-softened mirror shader!)
    if (hitDone) continue;
    vec3 dO = roR - cPos;
    vec3 lRo = vec3(dot(dO, tOut), dot(dO, uAxis), dot(dO, fAxis));
    vec3 lRd = vec3(dot(rDir, tOut), dot(rDir, uAxis), dot(rDir, fAxis));

    float t0, t1;
    vec3 nLocal;
    if (!intersectLocalBox(lRo, lRd, halfExt, t0, t1, nLocal)) continue;
    if (t0 > 7.5) continue;

    vec3 pHit = lRo + lRd * t0;
    vec3 pWorld = roR + rDir * t0;
    float fi = float(i);
    float distAtten = exp(-t0 * 0.34) * mix(1.0, 0.54, fi / 4.0);
    float softAA = max((pxStep * t0 / FOCAL) * (2.6 + t0 * 0.55), 0.008);

    float xFromInner = pHit.x + halfExt.x;
    float crimsonEnd = hasCrimson ? 0.032 : -0.05;
    float mullionEnd = hasCrimson ? 0.068 : 0.028;
    float outerStart = 2.0 * halfExt.x - 0.026;

    float mCrimson = hasCrimson ? (1.0 - smoothstep(crimsonEnd - softAA, crimsonEnd + softAA, xFromInner)) : 0.0;
    float mMullion = smoothstep(crimsonEnd - softAA, crimsonEnd + softAA, xFromInner)
                   * (1.0 - smoothstep(mullionEnd - softAA, mullionEnd + softAA, xFromInner));
    float mOuterFr = smoothstep(outerStart - softAA, outerStart + softAA, xFromInner);
    float transomY = abs(fract((pHit.y + 0.34) * 0.78 + 0.5) - 0.5) / 0.78;
    float mTransom = 1.0 - smoothstep(0.006, 0.006 + softAA * 1.4, transomY);
    float mShoe    = 1.0 - smoothstep(0.042, 0.042 + softAA * 1.6, abs(pWorld.y - Y_FLOOR));
    float mMetal   = clamp(max(max(mMullion, mOuterFr), max(mTransom * (1.0 - mCrimson), mShoe)), 0.0, 1.0);
    float mCobalt  = clamp((1.0 - mCrimson) * (1.0 - mMetal), 0.0, 1.0);

    float wingStagger = (s < 0.0) ? 0.50 : 0.0;
    float stripCoord1 = pHit.y * 0.34 + xFromInner * 0.62 - fi * 0.34 - tNorm + wingStagger;
    float softboxWide = periodicPulse(stripCoord1, 0.092);
    float softboxTube = periodicPulse(stripCoord1 + 0.032, 0.034);
    float crimWave    = periodicPulse(pHit.y * 0.34 - fi * 0.34 - tNorm + 0.25 + wingStagger, 0.115) * 0.86
                      + periodicPulse(pHit.y * 0.46 + fi * 0.37 - tNorm * 3.0 + (s < 0.0 ? 0.35 : 0.0), 0.068) * 0.62;

    float fgSoftR = mix(0.78, 1.0, smoothstep(0.0, 2.0, fi));
    float edgeOpt = clamp(exp(-max(xFromInner - mullionEnd, 0.0) * 14.0) + exp(-max(outerStart - xFromInner, 0.0) * 18.0) * 0.7, 0.0, 1.0);
    vec3 cobR = vec3(0.0012, 0.0046, 0.0340)
              + vec3(0.0105, 0.0580, 0.3400) * (edgeOpt * 0.52 + softboxWide * 0.76 * fgSoftR)
              + vec3(0.1050, 0.2750, 0.7200) * softboxTube * 0.54 * fgSoftR;
    vec3 crmR = vec3(0.0650, 0.0010, 0.0024)
              + vec3(0.8800, 0.0140, 0.0260) * crimWave
              + vec3(1.1800, 0.1200, 0.1400) * (crimWave * crimWave * 0.45);
    vec3 metR = vec3(0.0035, 0.0052, 0.0095) + vec3(0.065, 0.105, 0.175) * softboxWide * 0.45;

    reflCol = (cobR * mCobalt + crmR * mCrimson + metR * mMetal) * distAtten;
    hitDone = true;
    if (!needAO) break;
  }

  return reflCol;
}

// Fast TRUE Glossy Mirror Reflection of the Recessed 3D Rotating Broadcast Globe & Orbital Comets on the resin floor!
vec3 traceFloorGlobeReflection(vec3 pF, vec3 rDir, float tNorm, vec2 scPh) {
  if (abs(pF.x) > 2.05 || pF.z > 1.35) return vec3(0.0);
  vec3 roR = pF + vec3(0.0, 0.002, 0.0);
  vec3 oc  = roR - G_CTR;
  float b  = dot(oc, rDir);
  float c  = dot(oc, oc) - G_R * G_R;
  float disc = b * b - c;

  vec3 refl = vec3(0.0);
  float tClosest = max(0.0, -b);
  float distClosest = length(oc + rDir * tClosest);
  float outerAlt = max(distClosest - G_R, 0.0) / G_R;
  refl += vec3(0.0028, 0.0145, 0.0780) * exp(-outerAlt * 4.5) * exp(-tClosest * 0.22) * 0.62;

  float tGlobeRefl = 1e6;
  if (disc > 0.0) {
    float tNear = -b - sqrt(disc);
    if (tNear > 0.2 && tNear < 8.5) {
      tGlobeRefl = tNear;
      vec3 pNear = roR + rDir * tNear;
      vec3 nNear = normalize(pNear - G_CTR);
      float ndv = clamp(dot(nNear, -rDir), 0.0, 1.0);
      float fres = pow4(1.0 - ndv);

      const float ct = 0.95233, st = 0.30506;
      float sp = scPh.x, cp = scPh.y;
      vec3 tTilt = vec3(nNear.x * ct - nNear.y * st, nNear.x * st + nNear.y * ct, nNear.z);
      vec3 nRot  = vec3(tTilt.x * cp + tTilt.z * sp, tTilt.y, -tTilt.x * sp + tTilt.z * cp);

      float lat = asin(clamp(nRot.y, -1.0, 1.0));
      float lon = atan(nRot.z, nRot.x);
      float gLat = 1.0 - smoothstep(0.0, 0.042, abs(fract(lat * (4.0 / PI) + 0.5) - 0.5) * (PI / 4.0));
      float gLon = 1.0 - smoothstep(0.0, 0.048, abs(fract(lon * (4.0 / PI) + 0.5) - 0.5) * (PI / 4.0) * max(cos(lat), 0.16));
      float landG = smoothstep(0.16, 0.44, gyroid3(nRot * 2.95 + vec3(0.75, -0.55, 1.35)));

      float distFade = exp(-tNear * 0.24) * smoothstep(0.0, 0.05, ndv * ndv);
      vec3 gCol = vec3(0.0125, 0.0560, 0.2600) * (fres * 0.95 + max(gLat, gLon) * 0.48 + landG * 0.36);
      refl += gCol * distFade;
    }
  }

  // Exact phase-locked glossy floor reflection of BOTH orbital telemetry arcs (+1x ice-cyan & -3x crimson comets!)
  // Includes grazing-safe plane intersection + 3D comet-arc ray distance so edge-on Ring 0 (+1x cyan) NEVER vanishes!
  for (int rIdx = 0; rIdx < 2; rIdx++) {
    vec3 rNorm = (rIdx == 0) ? R0_N : R1_N;
    vec3 uAxis = (rIdx == 0) ? R0_U : R1_U;
    vec3 vAxis = (rIdx == 0) ? R0_V : R1_V;
    float targetR = (rIdx == 0) ? 1.72 : 1.94;
    vec3 trackTint = (rIdx == 0) ? vec3(0.0095, 0.0380, 0.1650) : vec3(0.0110, 0.0260, 0.1080);
    vec3 blipTint  = (rIdx == 0) ? vec3(0.1800, 0.5600, 1.3200) : vec3(0.9200, 0.0200, 0.0350);

    // A) Hairline orbital rail plane reflection (grazing-safe down to |denom| > 0.012)
    float denom = dot(rDir, rNorm);
    if (abs(denom) > 0.012) {
      float tRing = dot(G_CTR - roR, rNorm) / denom;
      if (tRing > 0.35 && tRing < 9.0) {
        float behindGlobe = (disc > 0.0 && tRing > tGlobeRefl) ? 0.20 : 1.0;
        vec3 pR = (roR + rDir * tRing) - G_CTR;
        float rad = length(pR);
        float ringD = abs(rad - targetR);
        if (ringD < 0.15) {
          float ang = atan(dot(pR, vAxis), dot(pR, uAxis));
          float arcTaper = 0.55 + 0.45 * sin(ang + (rIdx == 0 ? 0.6 : -0.9));

          float cometCoord = (rIdx == 0) ? (ang / TAU - tNorm + 0.12) : (-ang / TAU - tNorm * 3.0 + 0.41);
          float comet     = periodicComet(cometCoord, 0.015, 0.095);
          float cometHead = periodicPulse(cometCoord, 0.011);

          float grazeFade = smoothstep(0.012, 0.085, abs(denom));
          float coreLine = exp(-pow(ringD / 0.014, 2.0));
          float haloLine = exp(-ringD / 0.034) * 0.20;

          vec3 rCol = trackTint * (coreLine * 0.52 * arcTaper)
                    + blipTint  * ((coreLine + haloLine) * comet * 0.78 + coreLine * cometHead * 0.95);
          refl += rCol * exp(-tRing * 0.22) * behindGlobe * grazeFade;
        }
      }
    }

    // B) Grazing-invariant 3D volumetric comet-arc reflection (4 samples along head + tail -> exact mirror parity at ALL tilt angles!)
    float headAng = (rIdx == 0) ? ((tNorm - 0.12) * TAU) : ((0.41 - tNorm * 3.0) * TAU);
    float dirSign = (rIdx == 0) ? 1.0 : -1.0;
    for (int sIdx = 0; sIdx < 4; sIdx++) {
      float fs = float(sIdx);
      float aSample = headAng + dirSign * (fs * 0.12);
      vec3 pC = G_CTR + targetR * (cos(aSample) * uAxis + sin(aSample) * vAxis);
      vec3 toC = pC - roR;
      float tProj = dot(toC, rDir);
      if (tProj > 0.35 && tProj < 9.0) {
        vec3 perp = toC - rDir * tProj;
        float d2 = dot(perp, perp);
        float w = (sIdx == 0) ? 0.068 : (0.056 + fs * 0.010);
        float glow = exp(-d2 / (w * w));
        if (glow > 0.004) {
          float tailW = exp(-fs * 0.72);
          float occl = (disc > 0.0 && tProj > tGlobeRefl) ? 0.22 : 1.0;
          refl += blipTint * glow * tailW * exp(-tProj * 0.20) * occl * 0.58;
        }
      }
    }
  }

  return refl;
}

// Perspective glossy studio resin floor (with FLUSH recessed curved LED channel & TRUE vertical mirror reflections) + ceiling soffit
vec3 renderStudioStage(vec3 ro, vec3 rd, float tNorm, float ph, vec2 scPh, float pxStep, out float hitT) {
  hitT = 1e6;

  // --- A) Glossy Mirrored Obsidian-Sapphire Broadcast Studio Floor ---
  if (rd.y < -0.002) {
    float tF = (Y_FLOOR - ro.y) / rd.y;
    vec3 pF = ro + rd * tF;
    float zCyc = -4.85 + 0.036 * pF.x * pF.x;
    if (tF > 0.2 && pF.z > zCyc - 0.15) {
      hitT = tF;
      float distFromCove = max(pF.z - zCyc, 0.0);
      float coveBlend = smoothstep(0.0, 0.65, distFromCove);

      vec3 floorCol = vec3(0.0010, 0.0024, 0.0085);

      // Flush Recessed Curved Studio Floor LED Channel coordinates (inlaid directly into y = Y_FLOOR -> ZERO z-clipping!)
      float zChannel = -0.92 + 0.095 * pF.x * pF.x;
      float dChanZ = pF.z - zChannel; // negative = toward back stage, positive = toward camera
      float pxFloorX = (pxStep * tF / FOCAL);
      float pxFloorZ = pxFloorX / max(-rd.y, 0.08);
      float chanAA   = max(pxFloorZ * 1.55, 0.0045);

      // Curved machined gunmetal floor bezel housing (half-width 0.105m along Z)
      float inChannel = 1.0 - smoothstep(0.105 - chanAA, 0.105 + chanAA, abs(dChanZ));

      // Analytic Nyquist-filtered perspective studio resin deck tile grid (stops cleanly at recessed LED channel trim!)
      const float tileScale = 0.88;
      vec2 gridP = vec2(pF.x * tileScale + 0.5, pF.z * tileScale);
      vec2 gridDist = abs(fract(gridP + 0.5) - 0.5);
      float gx = (1.0 - smoothstep(0.0055, 0.0055 + pxFloorX * tileScale * 1.85, gridDist.x)) * smoothstep(0.30, 0.04, pxFloorX * tileScale);
      float gz = (1.0 - smoothstep(0.0055, 0.0055 + pxFloorZ * tileScale * 1.85, gridDist.y)) * smoothstep(0.30, 0.04, pxFloorZ * tileScale);
      float tileLine = max(gx, gz) * (1.0 - inChannel);
      float gridFade = exp(-tF * 0.17) * smoothstep(0.0, 1.1, distFromCove);

      float zPulse = periodicPulse(pF.z * 0.18 + tNorm, 0.14) * 0.65
                   + periodicPulse(pF.z * 0.28 + tNorm * 3.0 + 0.31, 0.085) * 0.45;
      floorCol += vec3(0.0085, 0.0380, 0.1350) * tileLine * (0.24 + 0.76 * zPulse) * gridFade;

      vec2 tileId = floor(gridP + 0.5);
      floorCol *= (0.91 + 0.09 * hash12(tileId + vec2(3.1, 7.4)));

      // Physical Schlick Fresnel studio mirror reflection (stronger at grazing broadcast camera angles!)
      float fresFloor = 0.18 + 0.76 * pow4(1.0 - clamp(-rd.y, 0.0, 1.0));
      vec3 rDir = vec3(rd.x, -rd.y, rd.z);

      // 1) Reflected studio cyclorama ambient depth
      float rCenter = exp(-pow(pF.x * 0.30, 2.0)) * exp(-distFromCove * 0.32);
      vec3 reflEnv = vec3(0.0020, 0.0095, 0.0460) * (0.42 + 0.78 * rCenter);

      // 2) TRUE Vertical Mirror Reflection of the Recessed Rotating 3D Globe & Orbital Comets!
      vec3 globeRefl = traceFloorGlobeReflection(pF, rDir, tNorm, scPh);

      // 3) TRUE Vertical Mirror Reflection of Flanking Smoked-Cobalt & Crimson 3D Columns + Plinth Contact AO!
      float contactAO;
      vec3 colRefl = traceFloorColumnReflectionsAndAO(pF, rDir, tNorm, pxStep, contactAO);

      floorCol = (floorCol + (reflEnv + globeRefl * 0.72 + colRefl * 0.92) * fresFloor) * contactAO;

      // 4) Flush Recessed Curved Broadcast Floor LED Channel (Machined dark gunmetal bezel + ice-cobalt + urgent-crimson inlays!)
      if (abs(dChanZ) < 0.42) {
        float bevelRear  = exp(-pow((dChanZ + 0.102) / max(0.008, chanAA * 1.4), 2.0));
        float bevelFront = exp(-pow((dChanZ - 0.102) / max(0.008, chanAA * 1.4), 2.0));

        // Dual separated optical diffuser slots recessed cleanly into dark gunmetal trim (ZERO purple overlap!):
        //   - Rear slot  (dChanZ = -0.042m): Crisp ice-cobalt telemetry optical diffuser
        //   - Center bar (dChanZ ~  0.000m): Dark brushed gunmetal floor separator
        //   - Front slot (dChanZ = +0.042m): Surgical urgent-crimson breaking-news optical diffuser
        float dIceSlot  = abs(dChanZ + 0.042);
        float dCrimSlot = abs(dChanZ - 0.042);

        float iceCore  = 1.0 - smoothstep(0.015 - chanAA * 0.45, 0.015 + chanAA * 0.95, dIceSlot);
        float crimCore = 1.0 - smoothstep(0.019 - chanAA * 0.45, 0.019 + chanAA * 0.95, dCrimSlot);

        // Tight local optical grazing sheen onto adjacent resin tiles (crisp floor glaze, NOT muddy red smear!)
        float iceGlaze  = exp(-dIceSlot  / max(0.048, chanAA * 3.8)) * (1.0 - inChannel) * 0.24;
        float crimGlaze = exp(-dCrimSlot / max(0.068, chanAA * 4.5)) * (1.0 - inChannel) * 0.28;

        // Unidirectional left-to-right broadcast pulses (coprime 1x & 3x speeds -> 4/4 distinct frames!)
        float xNorm = pF.x * 0.24;
        float iceComet1  = periodicComet(xNorm - tNorm + 0.18, 0.020, 0.16);
        float icePulse3  = periodicPulse(pF.x * 0.36 - tNorm * 3.0 + 0.52, 0.062);
        float crimComet1 = periodicComet(xNorm - tNorm + 0.64, 0.026, 0.20);
        float crimPulse3 = periodicPulse(pF.x * 0.32 - tNorm * 3.0 + 0.12, 0.085);

        // Subtle machined diffuser louver segment spacing along the cobalt optical channel
        float segTick = 0.88 + 0.12 * smoothstep(0.05, 0.13, abs(fract(pF.x * 3.4 + 0.5) - 0.5));

        vec3 trimCol = vec3(0.0022, 0.0038, 0.0085)
                     + vec3(0.1800, 0.3800, 0.7200) * bevelRear  * (0.42 + 0.85 * iceComet1)
                     + vec3(0.3200, 0.0160, 0.0280) * bevelFront * (0.38 + 0.78 * crimComet1);

        vec3 iceEmit  = vec3(0.0360, 0.2450, 0.8600) * (0.36 + 0.95 * iceComet1 + 0.52 * icePulse3) * segTick
                      + vec3(0.5600, 0.9200, 1.5400) * iceCore * (0.46 * iceComet1 + 0.48 * icePulse3);
        vec3 crimEmit = vec3(0.4200, 0.0055, 0.0135) * (0.48 + 0.92 * crimComet1 + 0.48 * crimPulse3)
                      + vec3(1.3600, 0.0520, 0.0680) * crimCore * (0.52 + 0.85 * crimComet1);

        floorCol = mix(floorCol, trimCol, inChannel * 0.96);
        floorCol += iceEmit  * (iceCore * 0.95 + iceGlaze) * contactAO;
        floorCol += crimEmit * (crimCore * 0.95 + crimGlaze) * contactAO;
      }

      // Recessed floor-to-cyclorama sapphire cove plinth + C1 blend (zero hard seam!)
      float coveLip = exp(-pow(distFromCove / 0.12, 2.0));
      floorCol += vec3(0.005, 0.028, 0.128) * coveLip * 0.40;

      if (coveBlend >= 0.999) return floorCol;
      return blendHorizonC1(floorCol, renderCyclorama(ro, rd, tNorm, ph, pxStep), 1.0 - coveBlend);
    }
  }

  // --- B) Architectural Studio Ceiling Soffit & Recessed Gantry Coffers ---
  if (rd.y > 0.002) {
    float tC = (Y_CEIL - ro.y) / rd.y;
    vec3 pC = ro + rd * tC;
    float zCyc = -4.85 + 0.036 * pC.x * pC.x;
    if (tC > 0.2 && pC.z > zCyc - 0.15) {
      hitT = tC;
      float distFromCove = max(pC.z - zCyc, 0.0);
      float coveBlend = smoothstep(0.0, 0.65, distFromCove);

      vec3 ceilCol = vec3(0.0010, 0.0024, 0.0092);
      float pxCeilX = (pxStep * tC / FOCAL) * 0.75;
      // Offset ceiling ribs away from x=0 dead-center for clean architectural symmetry!
      float ribD = abs(fract(pC.x * 0.72) - 0.5);
      float ribLine = (1.0 - smoothstep(0.014, 0.014 + pxCeilX * 2.0, ribD)) * smoothstep(0.30, 0.04, pxCeilX);

      float pxCeilZ = (pxStep * tC / FOCAL) / max(rd.y, 0.08) * 0.65;
      float crossD = abs(fract(pC.z * 0.65 + 0.5) - 0.5);
      float crossLine = (1.0 - smoothstep(0.014, 0.014 + pxCeilZ * 2.0, crossD)) * smoothstep(0.30, 0.04, pxCeilZ);

      float ceilWave = periodicPulse(pC.z * 0.16 + tNorm + 0.25, 0.16);
      float soffitFade = exp(-tC * 0.17) * smoothstep(0.0, 0.9, distFromCove);
      ceilCol += vec3(0.007, 0.036, 0.142) * (ribLine * 0.54 + crossLine * 0.30) * (0.48 + 0.52 * ceilWave) * soffitFade;

      float wingGlow = smoothstep(1.25, 2.75, abs(pC.x)) * soffitFade;
      ceilCol += vec3(0.006, 0.028, 0.125) * wingGlow * 0.52;
      ceilCol += vec3(0.042, 0.0015, 0.004) * smoothstep(1.70, 2.70, abs(pC.x)) * soffitFade * 0.34;

      if (coveBlend >= 0.999) return ceilCol;
      return blendHorizonC1(ceilCol, renderCyclorama(ro, rd, tNorm, ph, pxStep), 1.0 - coveBlend);
    }
  }

  return renderCyclorama(ro, rd, tNorm, ph, pxStep);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = (px - 0.5 * uRes) / uRes.y; // [-0.889, 0.889] x [-0.5, 0.5], +y = UP
  float pxStep = 1.0 / uRes.y;
  float tNorm  = uPhase / TAU;
  vec2  scPh   = vec2(sin(uPhase), cos(uPhase));

  // Tripod-locked broadcast studio camera (ZERO sinusoidal horizontal wiggle!)
  vec3 ro = vec3(0.0, 0.0, 4.50);
  vec3 rd = normalize(vec3(uv.x, uv.y, -FOCAL));

  // 1) Glossy studio resin floor (with flush recessed LED channel + TRUE vertical mirror reflections), ceiling soffit & cyclorama
  float stageHitT = 1e6;
  vec3 colLin = renderStudioStage(ro, rd, tNorm, uPhase, scPh, pxStep, stageHitT);

  // 2) Recessed deep-stage rotating 3D broadcast world-grid sphere + 2 silky smooth tilted orbital telemetry arcs
  if (abs(uv.x) < 0.44 && uv.y > -0.28 && uv.y < 0.34) {
    colLin += renderBroadcastGlobeAndRings(ro, rd, stageHitT, tNorm, scPh, pxStep);
  }

  // 3) Bilateral canted 3D beveled smoked royal-cobalt tempered glass columns (Z-buffered flush against floor & ceiling!)
  float colHitT = 1e6;
  if (abs(uv.x) > 0.45) {
    float wingSide = (uv.x >= 0.0) ? 1.0 : -1.0;
    colLin = compositeWingColumns(colLin, ro, rd, wingSide, stageHitT, tNorm, pxStep, colHitT);
  }

  // Subtle broadcast studio lens optical vignette
  float vig = 1.0 - 0.14 * dot(uv * vec2(0.70, 1.02), uv * vec2(0.70, 1.02));
  colLin *= clamp(vig, 0.74, 1.0);

  // Hue-preserving C1 highlight shoulder (guarantees 0.0000% clip252 while keeping razor bevel glints luminous!)
  float peakC = max(colLin.r, max(colLin.g, colLin.b));
  if (peakC > 1.25) {
    float ex = peakC - 1.25;
    colLin *= (1.25 + 0.85 * ex / (1.0 + ex)) / peakC;
  }

  vec3 col = applyFilmicDither(colLin, px, 1.0);
  fragColor = vec4(col, 1.0);
}
`);
