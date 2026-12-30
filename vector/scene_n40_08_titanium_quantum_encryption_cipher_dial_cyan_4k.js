// NonAI_040 Video 8 (n40_08 / c39_17) — arch_radial_precision (cyber_ai_infra, L2_ROTATING_HOROLOGY, pbr_loop, 16:9)
// Dark Anodized Titanium Quantum Encryption Cipher Dial Cyan 4K Loop (R2 Micro-Craft Polish)
// Mutated 5/6 axes vs donor n34_08 (right-anchored cobalt dress-watch dial):
//   1) Silhouette/Layout: Mirror-flipped LEFT-ANCHORED monumental CNC cryptographic dial (DIAL_C = vec2(-0.46, -0.015))
//      sweeping across the left ~48% of the 16:9 widescreen, leaving ~54% RIGHT-SIDE matte bead-blasted gunmetal-titanium
//      copy sanctuary (WCAG #FFFFFF p05 >= 12:1, qCenterStd >= 4.2). Replaces dress-watch rings with interlocking 6-blade
//      central iris core, counter-rotating 16-detent cipher rotor, 8 heavy asymmetric CNC locking lugs, 72-division vernier
//      calibration track, and 12-bore chamfered hex-socket armored outer titanium housing flange.
//   2) Commercial Subject: Enterprise cybersecurity, zero-trust hardware encryption & quantum cryptography CNC mechanism
//      (cyber_ai_infra, Category 19 Technology).
//   3) Palette/Polarity: Dark satin gunmetal & bead-blasted charcoal anodized titanium (#0C1117 -> #263240) + machined
//      satin steel-titanium chamfer catchlights + restrained recessed optical electric-cyan (#1EF0FF) waveguide slits & pips
//      (ZERO gold, clip252 = 0%, CAMBI <= 0.5).
//   4) Micro-Material: Continuous 1D aperiodic radial CNC lathe micro-grooves + rotated 2D triangular-lattice simplex sheen
//      (ZERO rectangular/polar value-noise tiling at 1:1 4K), rotated 37/73-deg simplex micro-bead-blasted titanium sanctuary,
//      exact 2D sdArc isotropic cyan waveguide bloom spill (ZERO radial knife-cut ends), and razor-crisp sdHexagon chamfered
//      6-sided recessed hex-socket countersunk perimeter fasteners.
//   5) Motion Kinematics: Pure L2_ROTATING_HOROLOGY 360-deg orbiting twin-butterfly studio softbox rig (+1x uPhase) PLUS
//      physical counter-rotating mechanical CNC rings (inner cipher rotor -1x CCW, heavy lugged locking ring +1x CW,
//      and coupled optical cyan read-head lock pulse — 100% odd integer harmonics, bit-exact SSIM = 1.0, zero T/2 repeat).
export const SCENE_META = {
  id: 'n40_08',
  conceptId: 'c39_17',
  filename: 'Dark anodized titanium quantum encryption cipher dial cyan 4K loop.mp4',
  width: 3840,
  height: 2160,
  aspect: '16:9',
  fps: 24,
  frames: 240,
  stillFrame: 120,
  profile: 'pbr_loop',
  mode: 'dark',
  monochrome: false,
  loop: true,
  genre: 'cyber_ai_infra',
  archetype: 'arch_radial_precision',
  archetypeUsed: 'arch_radial_precision',
  lightingGrammar: 'L2_ROTATING_HOROLOGY',
};

export const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2  uRes;
uniform float uPhase;
uniform float uFrame;
uniform float uFlipY;
out vec4 fragColor;

const float PI  = 3.14159265359;
const float TAU = 6.28318530718;

// Mirror-flipped left-anchored monumental CNC cryptographic cipher dial
// Rightmost housing tangent: -0.46 + 0.546 = +0.086 -> x_norm = 0.548 (curving to 0.46 at top/bottom),
// leaving ~54% clean right-side matte bead-blasted gunmetal-titanium copy sanctuary!
const vec2  DIAL_C     = vec2(-0.46, -0.015);
const float R_CORE     = 0.108;  // recessed central quantum core iris-lock aperture
const float R_ROTOR    = 0.246;  // inner counter-rotating (-1x CCW) 16-detent cipher rotor
const float R_LUGS     = 0.392;  // primary heavy locking-lug ring (+1x CW) with 8 asymmetric CNC clamps
const float R_VERNIER  = 0.462;  // stationary 72-division precision vernier calibration track
const float R_STEP     = 0.502;  // stepped inner collar -> armored perimeter flange transition
const float R_HOUSING  = 0.546;  // heavy outer CNC armored titanium bezel & chamfered housing

const float HW_CORE    = 0.0030;
const float HW_ROTOR   = 0.0044;
const float HW_LUGS    = 0.0046;
const float HW_VERNIER = 0.0034;
const float HW_STEP    = 0.0028;
const float HW_HOUSING = 0.0052;
const float KEY_OFF    = 0.78539816; // +45 deg diagonal studio butterfly quadrants across f0/f60/f120/f180

const vec3 CYAN_CORE   = vec3(0.14, 0.94, 1.00);
const vec3 CYAN_GLOW   = vec3(0.05, 0.68, 0.92);

// Mutually rotated irrational-angle matrices (37 deg & 73 deg) for zero-axis-aligned aerospace bead-blast & lathe grain
const mat2 ROT37 = mat2(0.7986355, -0.6018150, 0.6018150, 0.7986355);
const mat2 ROT73 = mat2(0.2923717, -0.9563048, 0.9563048, 0.2923717);

struct StudioRig {
  float a1;
  vec2  keyDir2D;
  vec3  L1;
  vec3  L2;
  vec3  Lrim;
  vec3  H1;
  vec3  H2;
};

float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy) * 2.0 - 1.0;
}

// Smooth 1D aperiodic value noise for continuous concentric CNC lathe micro-grooves & linear brushed striations
float vnoise1(float x) {
  float i = floor(x);
  float f = fract(x);
  float u = f * f * (3.0 - 2.0 * f);
  return mix(hash11(i), hash11(i + 1.0), u) * 2.0 - 1.0;
}

// Fast zero-trig 2D equilateral triangular-lattice simplex noise (ZERO Cartesian square tiling at 1:1 4K!)
float snoise2(vec2 p) {
  const float K1 = 0.366025404; // (sqrt(3)-1)/2
  const float K2 = 0.211324865; // (3-sqrt(3))/6
  vec2 i = floor(p + (p.x + p.y) * K1);
  vec2 a = p - i + (i.x + i.y) * K2;
  float m = step(a.y, a.x);
  vec2 o = vec2(m, 1.0 - m);
  vec2 b = a - o + K2;
  vec2 c = a - 1.0 + 2.0 * K2;
  vec3 h = max(0.5 - vec3(dot(a, a), dot(b, b), dot(c, c)), 0.0);
  vec3 h4 = h * h * h * h;
  vec3 n = h4 * vec3(dot(a, hash22(i)), dot(b, hash22(i + o)), dot(c, hash22(i + 1.0)));
  return dot(n, vec3(70.0));
}

// Continuous aerospace CNC concentric lathe micro-grooves + rotated triangular-simplex sheen (ZERO polar blocks!)
float latheMetalGrain(vec2 pLocal, float r, float radFreq) {
  float g1 = vnoise1(r * radFreq);
  float g2 = vnoise1(r * (radFreq * 1.83) + 27.4);
  float grooves = g1 * 0.62 + g2 * 0.38;
  float sheen = snoise2(ROT37 * (pLocal * 38.0) + vec2(11.3, 5.7));
  return clamp(grooves * (0.76 + 0.24 * sheen) + sheen * 0.14, -1.0, 1.0);
}

// Continuous linear aerospace CNC metal brushing along an axis (ZERO bilinear rectangular tiles!)
float linearBrushGrain(float along, float across, float acrossFreq, float seed) {
  float b1 = vnoise1(across * acrossFreq + seed);
  float b2 = vnoise1(across * (acrossFreq * 1.84) + seed * 2.31 + 19.7);
  float streaks = b1 * 0.62 + b2 * 0.38;
  float mod2d = snoise2(ROT37 * vec2(along * 44.0, across * 56.0) + vec2(seed, seed * 0.7));
  return clamp(streaks * (0.78 + 0.22 * mod2d) + mod2d * 0.12, -1.0, 1.0);
}

// Exact 2D Euclidean distance to a regular hexagon of apothem r (for razor-crisp 6-sided recessed hex sockets!)
float sdHexagon(vec2 p, float r) {
  const vec3 k = vec3(-0.866025404, 0.5, 0.577350269);
  p = abs(p);
  p -= 2.0 * min(dot(k.xy, p), 0.0) * k.xy;
  p -= vec2(clamp(p.x, -k.z * r, k.z * r), r);
  return length(p) * sign(p.y);
}

float wrapPi(float a) {
  return mod(a + PI, TAU) - PI;
}

// Exact 2D Euclidean distance to a circular arc segment centerline (rArc, centerAng +- halfAng) -> 100% isotropic bloom!
float sdArcCenterline(float r, float th, float rArc, float centerAng, float halfAng) {
  float dTh = abs(wrapPi(th - centerAng));
  if (dTh <= halfAng) return abs(r - rArc);
  float eTh = dTh - halfAng;
  float d2  = max(0.0, r * r + rArc * rArc - 2.0 * r * rArc * cos(eTh));
  return sqrt(d2);
}

vec3 acesFilm(vec3 x) {
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

float pow5(float x) {
  float x2 = x * x;
  return x2 * x2 * x;
}

float pow18(float x) {
  float x2 = x * x;
  float x4 = x2 * x2;
  float x8 = x4 * x4;
  return x8 * x8 * x2;
}

float pow36(float x) {
  float x2 = x * x;
  float x4 = x2 * x2;
  float x8 = x4 * x4;
  float x16 = x8 * x8;
  return x16 * x16 * x4;
}

// Pure L2_ROTATING_HOROLOGY 360-deg Orbiting Twin-Butterfly Studio Softbox Rig (cool titanium/steel key, ZERO gold!)
vec3 evalHorologyEnv(vec3 R, StudioRig rig) {
  float d1   = 1.0 - max(0.0, dot(R, rig.L1));
  float d2   = 1.0 - max(0.0, dot(R, rig.L2));
  float dRim = 1.0 - max(0.0, dot(R, rig.Lrim));

  float s1      = exp(-d1 * 10.0);
  float s1Sharp = exp(-d1 * 54.0);
  float s2      = exp(-d2 * 13.0) * 0.46;
  float s2Sharp = exp(-d2 * 58.0) * 0.36;
  float sRim    = exp(-dRim * 19.0) * 0.16;

  vec3 gunmetalVoid = vec3(0.0022, 0.0034, 0.0052);
  vec3 satinSteel   = vec3(0.76, 0.84, 0.92) * (s1 * 1.02 + s2 + sRim);
  vec3 mirrorSteel  = vec3(1.56, 1.70, 1.86) * (s1Sharp * 1.20 + s2Sharp);
  return gunmetalVoid + satinSteel + mirrorSteel;
}

// Lean precomputed-half-vector Ward anisotropic specular (zero per-call normalize/sqrt!)
float anisoWardFast(vec3 N, vec3 H, vec2 tan2, vec2 rad2, float invAT2, float invAB2, float gain) {
  float NdotH = max(dot(N, H), 0.001);
  float HdotT = dot(H.xy, tan2);
  float HdotB = dot(H.xy, rad2);
  float expo  = -2.0 * (HdotT * HdotT * invAT2 + HdotB * HdotB * invAB2) / (1.0 + NdotH);
  return exp(expo) * gain;
}

// Fast right-side matte bead-blasted dark gunmetal titanium copy sanctuary (r > R_HOUSING -> ~54% of pixels!)
// Rotated 37/73-deg equilateral triangular simplex micro-grit -> ZERO Cartesian square cells at 1:1 4K!
vec3 shadeTitaniumSanctuary(vec2 uv, vec2 dUv, float r, vec2 radDir, StudioRig rig) {
  float g1 = snoise2(ROT37 * (uv * 310.0) + vec2(3.1, 7.4));
  float g2 = snoise2(ROT73 * (uv * 670.0) + vec2(19.7, 11.2));
  float beadGrain = g1 * 0.56 + g2 * 0.44;

  vec3 Np   = vec3((g2 - g1) * 0.028, (g1 + g2) * 0.022, 0.999);
  float sP1 = pow18(max(dot(Np, rig.H1), 0.0));
  float sP2 = pow18(max(dot(Np, rig.H2), 0.0)) * 0.50;

  float rightFalloff = 1.0 - smoothstep(-0.02, 0.90, uv.x);
  float centerBand   = 1.0 - 0.62 * smoothstep(0.08, 0.52, abs(uv.y + 0.01));
  float dEdge        = max(0.0, r - R_HOUSING);
  float housingWash  = 1.0 / (1.0 + dEdge * 2.35 + dEdge * dEdge * 2.75);
  float cKey         = dot(radDir, rig.keyDir2D);
  float deckShift    = 0.64 + 0.24 * cos(uv.y * 2.2 - rig.a1) + 0.11 * (0.5 + 0.5 * cKey);

  vec3 tiPlateBase   = vec3(0.0026, 0.0040, 0.0060);
  vec3 tiPlateSatin  = vec3(0.021, 0.029, 0.040) * (0.24 + 0.76 * rightFalloff) * centerBand * deckShift;
  vec3 tiPlateSheen  = vec3(0.034, 0.046, 0.062) * min(sP1 + sP2, 0.92) * (0.30 + 0.70 * housingWash) * centerBand;
  vec3 col = (tiPlateBase + tiPlateSatin + tiPlateSheen) * (0.90 + 0.15 * beadGrain);

  // Wide physical armored housing overhang drop shadow cast onto right titanium plate opposite orbiting key light (-L_xy)
  float rSh = length(dUv + rig.keyDir2D * 0.052);
  float housingCastSh = (1.0 - smoothstep(R_HOUSING - 0.006, R_HOUSING + 0.105, rSh)) * 0.76;
  float tAO = max(0.0, 1.0 - dEdge * 14.5);
  float rimCreaseAO = 1.0 - 0.78 * (tAO * tAO * tAO);
  col *= (1.0 - housingCastSh) * rimCreaseAO;

  return col / (1.0 + 0.24 * col);
}

// 1. Recessed Central Quantum Core Aperture (r < R_CORE): 6 overlapping CNC iris-lock blades + cyan optical laser ring
vec3 shadeQuantumCore(vec2 dUv, float r, float theta, vec2 radDir, vec3 V, float phase, float fwR, StudioRig rig) {
  float rEmitter   = 0.036;
  float rLaser     = 0.0315;
  float rCenterCap = 0.025;
  float aa         = max(fwR * 1.45, 0.0006);

  float cKey  = dot(radDir, rig.keyDir2D);
  float c1    = max(0.0, cKey);
  float c2    = max(0.0, -cKey);
  float align = clamp(c1 * c1 + 0.44 * c2 * c2, 0.0, 1.0);

  // Fast path for central chamfered 6-sided hex-socket titanium emitter cap
  if (r < rCenterCap - aa) {
    float hexD     = sdHexagon(dUv, 0.0088);
    float inHex    = 1.0 - smoothstep(-aa * 0.85, aa * 0.85, hexD);
    float hexBevel = smoothstep(0.0, 0.0008, hexD) * (1.0 - smoothstep(0.0022, 0.0036, hexD));
    vec2  hexGrad  = vec2(0.0);
    if (hexBevel > 0.005) {
      float e = 0.0005;
      hexGrad = normalize(vec2(
        sdHexagon(dUv + vec2(e, 0.0), 0.0088) - sdHexagon(dUv - vec2(e, 0.0), 0.0088),
        sdHexagon(dUv + vec2(0.0, e), 0.0088) - sdHexagon(dUv - vec2(0.0, e), 0.0088)
      ) + vec2(1e-6));
    }
    float capBrush = snoise2(ROT37 * (dUv * 540.0)) * 0.35;
    vec3 cN        = normalize(vec3(radDir * (r * 9.0 + capBrush * 0.035) - hexGrad * (hexBevel * 0.82), 1.0));
    vec3 cEnv      = evalHorologyEnv(reflect(-V, cN), rig);
    float hSpec    = pow36(max(dot(cN, rig.H1), 0.0)) + 0.40 * pow36(max(dot(cN, rig.H2), 0.0));
    vec3 capCol    = vec3(0.011, 0.016, 0.024) + cEnv * vec3(0.38, 0.45, 0.54) * (0.24 + 0.62 * align);
    capCol        += vec3(0.86, 0.96, 1.08) * hexBevel * (0.22 + 0.90 * hSpec + 0.50 * max(dot(cN, rig.L1), 0.0));
    capCol         = mix(capCol, vec3(0.0020, 0.0032, 0.0052), inHex * 0.96);
    float wallSpillInner = exp(-max(0.0, rCenterCap - r) * 125.0);
    float pulseWall = 0.72 + 0.28 * exp(-pow(wrapPi(theta - phase) / 0.95, 2.0));
    capCol += CYAN_GLOW * wallSpillInner * 0.26 * pulseWall;
    return capCol / (1.0 + 0.32 * capCol);
  }

  // 6 overlapping CNC titanium iris-lock shutter plates (tangent-aligned leafIdx -> ZERO offset tonal jump!)
  float step6   = TAU / 6.0;
  float rTanOff = 0.022;
  float thBlade = wrapPi(theta - asin(clamp(rTanOff / max(r, rTanOff + 0.0005), -0.995, 0.995)));
  float leafIdx = floor((thBlade + PI) / step6);
  float leafAng = (leafIdx + 0.5) * step6 - PI;
  vec2  lDir    = vec2(cos(leafAng), sin(leafAng));
  vec2  lPerp   = vec2(-lDir.y, lDir.x);

  float minAbsD  = 1.0;
  float signedD  = 1.0;
  vec2  seamPerp = lPerp;
  for (int k = -1; k <= 1; k++) {
    float idx   = leafIdx + float(k);
    float ang   = idx * step6 - PI;
    vec2  sDir  = vec2(cos(ang), sin(ang));
    vec2  sPerp = vec2(-sDir.y, sDir.x);
    float dLine = dot(dUv, sPerp) - rTanOff;
    float along = dot(dUv, sDir);
    if (along > -0.004) {
      float ad = abs(dLine);
      if (ad < minAbsD) {
        minAbsD  = ad;
        signedD  = dLine;
        seamPerp = sPerp;
      }
    }
  }

  // Continuous 1D linear CNC blade brushing + rotated simplex modulation (ZERO rectangular patches!)
  float bladeBrush = linearBrushGrain(dot(dUv, lDir), dot(dUv, lPerp), 460.0, leafIdx * 7.3);

  float seamCrease = 1.0 - smoothstep(0.0004, 0.0018 + aa, minAbsD);
  float upperLip   = smoothstep(0.0, 0.0016, signedD) * (1.0 - smoothstep(0.0016, 0.0052, signedD));
  float lowerShad  = smoothstep(0.0, 0.0014, -signedD) * (1.0 - smoothstep(0.0014, 0.0110, -signedD));

  vec3 N = normalize(vec3(
    radDir * (0.08 + r * 0.38) + seamPerp * (-upperLip * 0.68) + lPerp * (bladeBrush * 0.032),
    1.0
  ));
  float s1 = anisoWardFast(N, rig.H1, lDir, lPerp, 7.7, 51.0, 1.35);
  float s2 = anisoWardFast(N, rig.H2, lDir, lPerp, 5.7, 30.8, 0.56);
  vec3 env = evalHorologyEnv(reflect(-V, N), rig);

  float bladeTone = 0.80 + 0.18 * sin(leafIdx * 2.1 + 0.6);
  vec3 irisBase = vec3(0.0055, 0.0088, 0.0135) * bladeTone;
  vec3 irisLit  = (vec3(0.022, 0.032, 0.046) * align
                + vec3(0.24, 0.30, 0.38) * min(s1 + s2, 1.25)
                + env * vec3(0.18, 0.23, 0.30) * (0.18 + 0.56 * align)) * (0.89 + 0.15 * bladeBrush);
  vec3 col = (irisBase + irisLit) * (1.0 - 0.82 * seamCrease) * (1.0 - 0.52 * lowerShad);

  float lipLit = max(dot(normalize(vec3(-seamPerp * 0.78, 0.62)), rig.L1), 0.0)
               + 0.40 * max(dot(normalize(vec3(-seamPerp * 0.78, 0.62)), rig.L2), 0.0);
  col += vec3(0.46, 0.56, 0.68) * upperLip * lipLit * 0.48;

  float boreWall = smoothstep(rCenterCap - aa, rCenterCap + aa, r) * (1.0 - smoothstep(rEmitter - aa, rEmitter + aa, r));
  float boreAO   = 1.0 - 0.76 * exp(-max(0.0, r - rEmitter) * 95.0);
  col *= boreAO;

  if (boreWall > 0.001) {
    float dRing     = abs(r - rLaser);
    float slitCore  = 1.0 - smoothstep(0.0013 - aa * 0.5, 0.0018 + aa * 0.8, dRing);
    float slitHalo  = exp(-(dRing * dRing) / 0.00001156);
    float pulseAng  = wrapPi(theta - phase);
    float scanPulse = 0.68 + 0.32 * exp(-(pulseAng * pulseAng) / 0.7225);
    vec3 boreFloor  = vec3(0.0025, 0.0050, 0.0090);
    vec3 laserCol   = boreFloor + CYAN_GLOW * slitHalo * 0.48 * scanPulse + CYAN_CORE * slitCore * 1.18 * scanPulse;
    col = mix(col, laserCol, boreWall);
  }

  float wallSpillOuter = exp(-max(0.0, r - rEmitter) * 98.0) * smoothstep(rEmitter - aa, rEmitter + 0.003, r);
  float pulseWall = 0.72 + 0.28 * exp(-pow(wrapPi(theta - phase) / 0.95, 2.0));
  col += CYAN_GLOW * wallSpillOuter * 0.34 * pulseWall;

  float dIn = max(0.0, R_CORE - r);
  col *= mix(0.20, 1.0, smoothstep(0.0, 0.022, dIn));

  return col / (1.0 + 0.32 * col);
}

// 2. Inner Counter-Rotating Cipher Rotor (R_CORE..R_ROTOR, rotating -1x CCW: thetaIn = theta - phase)
// Features exact 2D sdArcCenterline isotropic cyan waveguide glow spill (ZERO radial knife-cut ends!)
vec3 shadeCipherRotor(float r, float theta, vec2 radDir, vec2 tanDir, vec3 V, float phase, float pxStep, float fwR, StudioRig rig) {
  float cKey  = dot(radDir, rig.keyDir2D);
  float sKey  = radDir.y * rig.keyDir2D.x - radDir.x * rig.keyDir2D.y;
  float c1    = max(0.0, cKey);
  float c2    = max(0.0, -cKey);
  float align = clamp(c1 * c1 + 0.44 * c2 * c2, 0.0, 1.0);
  float studioBand = 0.5 + 0.5 * (2.0 * sKey * cKey * 0.92 + (1.0 - 2.0 * sKey * sKey) * 0.39);

  float thRot  = wrapPi(theta - phase);
  vec2  pRot   = vec2(cos(thRot), sin(thRot)) * r;
  float aa     = max(pxStep * 1.45, fwR * 1.45);
  // Continuous 1D radial CNC lathe grooves + rotated simplex sheen (ZERO polar tiling blocks!)
  float lathe  = latheMetalGrain(pRot, r, 460.0);

  float rNorm    = clamp((r - R_CORE) / (R_ROTOR - R_CORE), 0.0, 1.0);
  float stepLip  = smoothstep(0.46, 0.50, rNorm) - smoothstep(0.50, 0.54, rNorm);
  float radSlope = 0.08 + stepLip * 0.34 + lathe * 0.032;

  // --- A) 16 Crisp CNC-Milled Cryptographic Detent Notches (r in 0.178..0.236) ---
  float notchStep = TAU / 16.0;
  float notchIdx  = floor((thRot + notchStep * 0.5) / notchStep);
  float notchAng  = wrapPi(thRot - notchIdx * notchStep);
  float notchArcX = notchAng * r;

  bool isMasterNotch = (abs(mod(notchIdx + 16.0, 16.0)) < 0.25);
  bool isAltNotch    = (abs(mod(notchIdx + 16.0, 4.0)) < 0.25);
  float nR0   = isMasterNotch ? 0.178 : (isAltNotch ? 0.186 : 0.194);
  float nR1   = 0.236;
  float nRMid = 0.5 * (nR0 + nR1);
  float nHLen = 0.5 * (nR1 - nR0);
  float nHWid = isMasterNotch ? 0.0115 : (isAltNotch ? 0.0086 : 0.0066);

  vec2  qNotch    = vec2(abs(r - nRMid) - nHLen, abs(notchArcX) - nHWid);
  float sdfNotch  = length(max(qNotch, 0.0)) + min(max(qNotch.x, qNotch.y), 0.0) - 0.0014;
  float inNotch   = 1.0 - smoothstep(-aa, aa, sdfNotch);
  float notchWall = (1.0 - smoothstep(0.0, 0.0042, abs(sdfNotch))) * smoothstep(-0.0036, 0.0006, sdfNotch);

  vec2 notchWallDir = vec2(0.0);
  if (notchWall > 0.005) {
    float dr    = r - nRMid;
    float sgnR  = (dr >= 0.0) ? 1.0 : -1.0;
    float sgnT  = (notchArcX >= 0.0) ? 1.0 : -1.0;
    float isEnd = smoothstep(-0.0015, 0.0015, (nHWid - abs(notchArcX)) - (nHLen - abs(dr)));
    notchWallDir = mix(tanDir * (-sgnT), radDir * (-sgnR), isEnd);
  }

  // --- B) Recessed Annular Optical Channel (r in 0.139..0.163) with TRUE 2D sdArc Isotropic Cyan Waveguides ---
  float rChanC   = 0.151;
  float hwChan   = 0.0112;
  float dChan    = abs(r - rChanC);
  float inChan   = 1.0 - smoothstep(hwChan - aa, hwChan + aa, dChan);
  float chanWall = (1.0 - smoothstep(hwChan - 0.0040, hwChan + 0.0030, dChan)) * smoothstep(hwChan - 0.0052, hwChan - 0.0012, dChan);
  float chanSgn  = (r >= rChanC) ? -1.0 : 1.0;

  // Exact 2D Euclidean distance to the 3 asymmetric optical waveguide arc centerlines (rounded endpoints, ZERO knife-cut!)
  float dArcA   = sdArcCenterline(r, thRot, rChanC,  0.00, 0.39);
  float dArcB   = sdArcCenterline(r, thRot, rChanC,  2.18, 0.25);
  float dArcC   = sdArcCenterline(r, thRot, rChanC, -1.72, 0.16);
  float dArcMin = min(dArcA, min(dArcB, dArcC));
  float segGap  = smoothstep(0.08, 0.18, abs(sin(thRot * 24.0)));

  vec3 N = normalize(vec3(
    radDir * (radSlope + chanSgn * chanWall * 0.62) + notchWallDir * (notchWall * 0.72),
    1.0
  ));
  float spec1 = anisoWardFast(N, rig.H1, tanDir, radDir, 8.65, 64.0, 1.55);
  float spec2 = anisoWardFast(N, rig.H2, tanDir, radDir, 6.25, 36.7, 0.62);
  vec3 env    = evalHorologyEnv(reflect(-V, N), rig);

  vec3 tiDark = vec3(0.006, 0.010, 0.015) * (0.68 + 0.52 * studioBand);
  vec3 tiBody = mix(vec3(0.018, 0.027, 0.040), vec3(0.098, 0.124, 0.160), studioBand) * (0.26 + 0.74 * align);
  vec3 tiSpec = vec3(0.54, 0.64, 0.76) * min(spec1 + spec2, 1.40) * (0.28 + 0.78 * align);
  vec3 col    = (tiDark + tiBody + env * vec3(0.26, 0.32, 0.40) * (0.16 + 0.50 * align) + tiSpec)
              * (0.87 + 0.17 * lathe);

  if (inNotch > 0.001) {
    float keyR = dot(rig.keyDir2D, radDir);
    float keyT = dot(rig.keyDir2D, tanDir);
    float floorShadow = 0.40 + 0.60 * smoothstep(-0.006, 0.008, (r - nRMid) * keyR + notchArcX * keyT);
    vec3 cavityCol = (vec3(0.0030, 0.0048, 0.0080) + vec3(0.014, 0.021, 0.032) * align * floorShadow)
                   * (0.87 + 0.15 * lathe);
    if (isMasterNotch) {
      float pipD    = length(vec2(r - (nR0 + 0.012), notchArcX));
      float pipCore = 1.0 - smoothstep(0.0020, 0.0034, pipD);
      float pipHalo = exp(-(pipD * pipD) / 0.00004356);
      cavityCol += CYAN_GLOW * pipHalo * 0.40 + CYAN_CORE * pipCore * 1.12;
    }
    col = mix(col, cavityCol, inNotch);
  }
  if (notchWall > 0.005) {
    vec3  nwN   = normalize(vec3(notchWallDir * 0.80, 0.60));
    float nwLit = max(dot(nwN, rig.L1), 0.0) + 0.42 * max(dot(nwN, rig.L2), 0.0);
    col += vec3(0.52, 0.62, 0.74) * notchWall * nwLit * 0.56;
  }

  // Recessed channel bed + 2D Euclidean sdArc cyan core & isotropic channel halo (rounded caps, zero slice!)
  if (inChan > 0.001) {
    float slitCore  = (1.0 - smoothstep(0.0020 - aa * 0.5, 0.0030 + aa, dArcMin)) * (0.28 + 0.72 * segGap);
    float slitHalo  = exp(-(dArcMin * dArcMin) / 0.000034);
    vec3 chanFloor  = vec3(0.0022, 0.0040, 0.0072) + vec3(0.007, 0.012, 0.020) * align * 0.42;
    vec3 optEmit    = CYAN_GLOW * slitHalo * 0.46 + CYAN_CORE * slitCore * 1.14;
    col = mix(col, chanFloor + optEmit, inChan);
  }
  // 100% isotropic 2D Euclidean cyan light-spill wrapping softly around rounded arc tips onto adjacent brushed rings!
  float isoWallSpill = exp(-(dArcMin * dArcMin) / 0.00021);
  float isoSurfSpill = exp(-(dArcMin * dArcMin) / 0.00034) * smoothstep(hwChan - aa, hwChan + 0.003, dChan);
  col += CYAN_GLOW * (chanWall * isoWallSpill * 0.62 + isoSurfSpill * 0.30);

  float dIn  = max(0.0, r - R_CORE);
  float dOut = max(0.0, R_ROTOR - r);
  col *= mix(0.20, 1.0, smoothstep(0.0, 0.018, dIn)) * mix(0.18, 1.0, smoothstep(0.0, 0.020, dOut));

  return col / (1.0 + 0.30 * col);
}

// 3. Primary Locking-Lug Carrier Track (R_ROTOR..R_LUGS, rotating +1x CW: thetaOut = theta + phase)
vec3 shadeLugCarrierTrack(float r, float theta, vec2 radDir, vec2 tanDir, vec3 V, float phase, StudioRig rig) {
  float cKey  = dot(radDir, rig.keyDir2D);
  float c1    = max(0.0, cKey);
  float c2    = max(0.0, -cKey);
  float align = clamp(c1 * c1 + 0.44 * c2 * c2, 0.0, 1.0);

  float thCW  = wrapPi(theta + phase);
  vec2  pCW   = vec2(cos(thCW), sin(thCW)) * r;
  // Continuous 1D concentric radial CNC lathe grooves + rotated simplex sheen (ZERO polar tiling blocks!)
  float lathe = latheMetalGrain(pCW, r, 480.0);

  float rMid = 0.5 * (R_ROTOR + R_LUGS);
  float railA = 1.0 - smoothstep(0.0022, 0.0052, abs(r - (rMid - 0.036)));
  float railB = 1.0 - smoothstep(0.0022, 0.0052, abs(r - (rMid + 0.036)));
  float railGroove = max(railA, railB);
  float gearAng   = mod(thCW + PI / 32.0, TAU / 32.0) - PI / 32.0;
  float gearBand  = smoothstep(R_ROTOR + 0.006, R_ROTOR + 0.012, r) * (1.0 - smoothstep(R_ROTOR + 0.022, R_ROTOR + 0.028, r));
  float gearTooth = (1.0 - smoothstep(0.0038, 0.0062, abs(gearAng) * r)) * gearBand;

  float slope = 0.06 + (railA * sign(r - (rMid - 0.036)) + railB * sign(r - (rMid + 0.036))) * 0.32 + lathe * 0.032;
  vec3 N = normalize(vec3(radDir * slope, 1.0));
  float spec1 = anisoWardFast(N, rig.H1, tanDir, radDir, 6.92, 47.6, 1.25);
  float spec2 = anisoWardFast(N, rig.H2, tanDir, radDir, 5.16, 29.2, 0.50);
  vec3 env    = evalHorologyEnv(reflect(-V, N), rig);

  vec3 trackBase = vec3(0.0040, 0.0065, 0.0105);
  vec3 trackLit  = vec3(0.020, 0.030, 0.044) * align
                 + vec3(0.20, 0.26, 0.34) * min(spec1 + spec2, 1.22) * (0.24 + 0.76 * align)
                 + env * vec3(0.13, 0.17, 0.23) * (0.14 + 0.44 * align);
  vec3 col = (trackBase + trackLit) * (0.88 + 0.16 * lathe);
  col *= (1.0 - 0.64 * railGroove);
  col += vec3(0.042, 0.056, 0.076) * gearTooth * (0.30 + 0.85 * align);

  float dIn  = max(0.0, r - R_ROTOR);
  float dOut = max(0.0, R_LUGS - r);
  col *= mix(0.16, 1.0, smoothstep(0.0, 0.022, dIn)) * mix(0.16, 1.0, smoothstep(0.0, 0.022, dOut));

  return col / (1.0 + 0.30 * col);
}

// 4. Stationary 72-Division Precision Vernier Track & Stepped Armored CNC Titanium Housing (R_LUGS..R_HOUSING)
vec3 shadeOuterVernierAndHousing(vec2 dUv, float r, float theta, vec2 radDir, vec2 tanDir, vec3 V, float phase, float pxStep, float fwR, StudioRig rig) {
  float cKey  = dot(radDir, rig.keyDir2D);
  float sKey  = radDir.y * rig.keyDir2D.x - radDir.x * rig.keyDir2D.y;
  float c1    = max(0.0, cKey);
  float c2    = max(0.0, -cKey);
  float align = clamp(c1 * c1 + 0.44 * c2 * c2, 0.0, 1.0);
  float negFill    = 0.14 + 0.86 * (c1 * c1) + 0.38 * (c2 * c2);
  float studioBand = 0.5 + 0.5 * (2.0 * sKey * cKey * 0.90 + (1.0 - 2.0 * sKey * sKey) * 0.44);
  float aa         = max(pxStep * 1.45, fwR * 1.45);

  // Continuous 1D radial aerospace CNC lathe micro-grooves + rotated triangular-simplex modulation (ZERO polar tiles!)
  float lathe = latheMetalGrain(dUv, r, 480.0);

  float isHousing   = smoothstep(R_VERNIER - fwR * 1.8, R_VERNIER + fwR * 1.8, r);
  float isOuterTier = smoothstep(R_STEP - fwR * 1.8, R_STEP + fwR * 1.8, r);

  float uStep = clamp((r - R_VERNIER) / max(R_HOUSING - R_VERNIER, 0.01), 0.0, 1.0);
  float housingSlope = mix(0.16, -0.18, smoothstep(0.42, 0.58, uStep)) + (uStep - 0.5) * 0.24;
  vec3 N = normalize(vec3(radDir * (lathe * 0.036 + mix(0.08, housingSlope, isHousing)), 1.0));
  float spec1 = anisoWardFast(N, rig.H1, tanDir, radDir, 7.71, 59.2, 1.42);
  float spec2 = anisoWardFast(N, rig.H2, tanDir, radDir, 5.16, 34.6, 0.56);
  vec3 envB   = evalHorologyEnv(reflect(-V, N), rig);

  vec3 col;
  if (r < R_VERNIER) {
    // --- Zone 3: 72-Division Stationary Precision Vernier Calibration Track (R_LUGS..R_VERNIER) ---
    vec3 vernierCol = (vec3(0.0045, 0.0075, 0.012)
                    + vec3(0.028, 0.042, 0.060) * align * 0.72
                    + vec3(0.22, 0.29, 0.38) * min(spec1 + spec2, 1.32) * (0.28 + 0.72 * align))
                    * (0.88 + 0.16 * lathe);

    float div72    = TAU / 72.0;
    float tickIdx  = floor((theta + div72 * 0.5) / div72);
    float tickAng  = wrapPi(theta - tickIdx * div72);
    float tickDist = abs(tickAng) * r;

    float m9 = abs(mod(tickIdx + 72.0, 9.0));
    float m3 = abs(mod(tickIdx + 72.0, 3.0));
    bool isMajor  = (m9 < 0.15 || m9 > 8.85);
    bool isMedium = (!isMajor && (m3 < 0.15 || m3 > 2.85));

    float tickHW = isMajor ? 0.0021 : (isMedium ? 0.0013 : 0.00095);
    float rLo    = isMajor ? (R_LUGS + 0.0075) : (isMedium ? (R_LUGS + 0.0125) : (R_LUGS + 0.0175));
    float rHi    = isMajor ? (R_VERNIER - 0.021) : (isMedium ? (R_VERNIER - 0.016) : (R_VERNIER - 0.019));
    float rGate  = smoothstep(rLo - aa, rLo + aa, r) * (1.0 - smoothstep(rHi - aa, rHi + aa, r));

    float tGroove = (1.0 - smoothstep(tickHW, tickHW + aa * 2.0, tickDist)) * rGate;
    float tMask   = (1.0 - smoothstep(tickHW - aa, tickHW + aa, tickDist)) * rGate;
    vernierCol *= (1.0 - 0.58 * tGroove);
    vec3 tickSteel = vec3(0.50, 0.60, 0.72) * (0.38 + 0.96 * align);
    vernierCol = mix(vernierCol, tickSteel, tMask * 0.94);

    // 8 Stationary Recessed Micro-Cyan Optical Read-Head Indicator Pips coupled to Master Locking Bolt (-phase)
    if (r > R_VERNIER - 0.025) {
      float div8   = TAU / 8.0;
      float pipIdx = floor((theta + div8 * 0.5) / div8);
      float pipAng = pipIdx * div8;
      vec2  pipPos = vec2(cos(pipAng), sin(pipAng)) * (R_VERNIER - 0.0115);
      float dPip   = length(dUv - pipPos);
      if (dPip < 0.022) {
        float pipSocket = 1.0 - smoothstep(0.0052 - aa, 0.0052 + aa, dPip);
        float pipCore   = 1.0 - smoothstep(0.0023 - aa * 0.6, 0.0031 + aa * 0.7, dPip);
        float pipHalo   = exp(-(dPip * dPip) / 0.000064);
        float dBoltAng  = abs(wrapPi(pipAng + phase));
        float readPulse = 0.24 + 0.96 * exp(-(dBoltAng * dBoltAng) / 0.5184);
        vernierCol = mix(vernierCol, vec3(0.002, 0.004, 0.007), pipSocket * 0.90);
        vernierCol += CYAN_GLOW * pipHalo * 0.34 * readPulse + CYAN_CORE * pipCore * 1.18 * readPulse;
      }
    }
    col = vernierCol;
  } else {
    // --- Zone 4: Heavy Stepped Outer CNC Armored Titanium Housing Flange (R_VERNIER..R_HOUSING) ---
    vec3 darkTi    = vec3(0.0055, 0.0088, 0.0135) * (0.52 + 0.86 * studioBand);
    vec3 gunmetal  = mix(vec3(0.018, 0.025, 0.036), vec3(0.145, 0.180, 0.228), studioBand) * negFill;
    vec3 tiSpec    = vec3(0.74, 0.84, 0.96) * min(spec1 + spec2, 1.50) * (0.22 + 0.86 * negFill);
    float tierTone = mix(1.06, 0.82, isOuterTier);
    vec3 housingCol = (darkTi + gunmetal + envB * vec3(0.35, 0.41, 0.50) * (0.14 + 0.44 * negFill) + tiSpec)
                    * (0.87 + 0.18 * lathe) * tierTone;

    // 12 Razor-Crisp Chamfered 6-Sided Recessed Hex-Socket Countersunk Perimeter Fasteners (r = 0.5235, O(1)!)
    if (isOuterTier > 0.02) {
      float div12 = TAU / 12.0;
      float bIdx  = floor((theta + div12 * 0.5) / div12);
      float bAng  = bIdx * div12;
      vec2  bPos  = vec2(cos(bAng), sin(bAng)) * 0.5235;
      vec2  bRel  = dUv - bPos;
      float bDist = length(bRel);
      if (bDist < 0.0175) {
        float headR     = 0.0108;
        float chamIn    = 0.0114;
        float chamOuter = 0.0156;
        float isCham    = smoothstep(chamIn - aa, chamIn + aa, bDist) * (1.0 - smoothstep(chamOuter - aa, chamOuter + aa, bDist));
        float isGap     = smoothstep(headR - aa * 0.8, headR + aa * 0.8, bDist) * (1.0 - smoothstep(chamIn - aa * 0.8, chamIn + aa * 0.8, bDist));
        float inHead    = 1.0 - smoothstep(headR - aa, headR + aa, bDist);

        // Bright 45-deg machined outer countersink ring bevel catching orbiting key-light specular glint
        vec2  bDir   = (bDist > 1e-5) ? (bRel / bDist) : vec2(1.0, 0.0);
        vec3  bN     = normalize(vec3(-bDir * 0.78, 1.0));
        float bSpec  = pow36(max(dot(bN, rig.H1), 0.0)) + 0.42 * pow36(max(dot(bN, rig.H2), 0.0));
        float bLit   = max(dot(bN, rig.L1), 0.0) * 0.82 + max(dot(bN, rig.L2), 0.0) * 0.42;
        vec3 chamCol = vec3(0.024, 0.032, 0.044) + vec3(0.32, 0.39, 0.48) * bLit + vec3(1.12, 1.24, 1.38) * bSpec * 0.92;
        housingCol = mix(housingCol, chamCol, isCham * isOuterTier);
        housingCol = mix(housingCol, vec3(0.0018, 0.0028, 0.0044), isGap * isOuterTier * 0.94);

        // Seated machined titanium screw head + razor-crisp chamfered 6-sided recessed hex socket (sdHexagon!)
        if (inHead > 0.001) {
          // Rotate local coordinates into bolt's radial frame for architectural 6-sided CNC symmetry
          float cb = cos(bAng), sb = sin(bAng);
          vec2  bLoc = vec2(cb * bRel.x + sb * bRel.y, -sb * bRel.x + cb * bRel.y);
          float hexApothem = 0.0054;
          float hexD  = sdHexagon(bLoc, hexApothem);
          float inHex = 1.0 - smoothstep(-aa * 0.8, aa * 0.8, hexD);
          // Crisp 6-sided machined inner chamfer wall rim catching directional L1/L2 specular!
          float hexWall = smoothstep(-0.0002, 0.0005, hexD) * (1.0 - smoothstep(0.0016, 0.0028, hexD));
          vec2  hGradW  = vec2(0.0);
          if (hexWall > 0.005) {
            float e = 0.00045;
            vec2 hGradL = normalize(vec2(
              sdHexagon(bLoc + vec2(e, 0.0), hexApothem) - sdHexagon(bLoc - vec2(e, 0.0), hexApothem),
              sdHexagon(bLoc + vec2(0.0, e), hexApothem) - sdHexagon(bLoc - vec2(0.0, e), hexApothem)
            ) + vec2(1e-6));
            hGradW = vec2(cb * hGradL.x - sb * hGradL.y, sb * hGradL.x + cb * hGradL.y);
          }

          vec3  headN   = normalize(vec3(bRel * 16.0 - hGradW * (hexWall * 0.86), 1.0));
          vec3  headEnv = evalHorologyEnv(reflect(-V, headN), rig);
          float hSpec   = pow36(max(dot(headN, rig.H1), 0.0)) + 0.42 * pow36(max(dot(headN, rig.H2), 0.0));
          float hDiff   = max(dot(headN, rig.L1), 0.0) * 0.78 + max(dot(headN, rig.L2), 0.0) * 0.38;

          // Bright machined satin titanium screw face so the crisp dark 6-sided hex socket & bevel pop unmistakably!
          float outerHeadBevel = smoothstep(headR - 0.0016, headR - 0.0003, bDist);
          vec3 headCol = vec3(0.022, 0.030, 0.042)
                       + headEnv * vec3(0.36, 0.42, 0.50) * (0.26 + 0.62 * align)
                       + vec3(0.14, 0.18, 0.24) * hDiff;
          headCol *= (1.0 - 0.42 * outerHeadBevel);
          // Razor-bright directional chamfer catchlight on the 6-sided hex socket edges
          headCol += vec3(0.88, 0.98, 1.12) * hexWall * (0.18 + 0.62 * hDiff + 0.95 * hSpec);
          // Deep recessed dark-anodized hex bore cavity
          vec3 boreCavity = vec3(0.0014, 0.0022, 0.0036) + vec3(0.008, 0.012, 0.018) * smoothstep(-0.0035, 0.0, hexD) * align;
          headCol = mix(headCol, boreCavity, inHex * 0.98);
          housingCol = mix(housingCol, headCol, inHead * isOuterTier);
        }
      }
    }
    col = housingCol;
  }

  float dLugs = max(0.0, r - R_LUGS);
  float dHous = max(0.0, R_HOUSING - r);
  float ao    = mix(0.20, 1.0, smoothstep(0.0, 0.016, dLugs)) * mix(0.26, 1.0, smoothstep(0.0, 0.016, dHous));
  return (col * ao) / (1.0 + 0.30 * col);
}

// 5. Single-Sample 100% Analytical Curved CNC Brushed Steel-Titanium Bevel Ring (C1 rim taper -> ZERO 1px dotted edges!)
vec3 sampleTitaniumBevelRing(float r, vec2 radDir, float signedU, float ringScale, vec3 V, StudioRig rig) {
  float absU = abs(signedU);
  float sgnU = (signedU >= 0.0) ? 1.0 : -1.0;

  float rimTaper = 1.0 - smoothstep(0.84, 1.0, absU);
  float bevelMag = (ringScale > 0.70)
    ? sgnU * mix(absU * 0.16, 0.76, smoothstep(0.40, 0.85, absU)) * rimTaper * mix(0.84, 1.0, ringScale)
    : signedU * 0.46 * rimTaper;

  float brush = (ringScale > 0.70)
    ? (vnoise1(r * 420.0) * 0.65 + vnoise1(r * 780.0 + 13.7) * 0.35) * (1.0 - smoothstep(0.46, 0.82, absU))
    : 0.0;

  vec3 N = normalize(vec3(radDir * (bevelMag + brush * 0.032), 1.0));
  vec3 R = reflect(-V, N);
  float NdotV = max(dot(N, V), 0.001);

  float cKey = dot(radDir, rig.keyDir2D);
  float c1   = max(0.0, cKey);
  float c2   = max(0.0, -cKey);
  float beamBroad = clamp(c1 * c1 + 0.44 * c2 * c2, 0.0, 1.0);
  float glint1    = pow18(c1) * c1 * c1;
  float glint2    = pow18(c2) * c2 * c2 * 0.42;

  vec3 tiF0   = vec3(0.76, 0.82, 0.88);
  vec3 F      = tiF0 + (1.0 - tiF0) * pow5(1.0 - NdotV);
  vec3 env    = evalHorologyEnv(R, rig);
  float seatAO = 0.54 + 0.46 * (1.0 - smoothstep(0.62, 0.98, absU));

  vec3 darkTi      = vec3(0.011, 0.016, 0.023);
  vec3 litTi       = env * F * (0.18 + 0.94 * beamBroad);
  float glintGain  = (ringScale > 0.70) ? 0.84 : 0.58;
  vec3 travelGlint = vec3(1.90, 2.06, 2.24) * (glint1 + glint2) * (1.0 - smoothstep(0.14, 0.76, absU)) * glintGain;

  vec3 col = (darkTi + litTi) * seatAO * (0.87 + 0.16 * brush) + travelGlint * seatAO;
  return col / (1.0 + 0.40 * col);
}

// Adaptive Edge-Only 4x Sub-Pixel Radial Supersampled Ring Composite using UNIFORM-FLOW fwR (3x faster, ZERO dotted seams!)
vec3 compositeSupersampledRing(vec3 bgCol, float r, float rCenter, float hw, vec2 radDir, float ringScale, vec3 V, float pxStep, float fwR, StudioRig rig) {
  float aa = max(pxStep * 1.55, fwR * 1.65);
  float d0 = abs(r - rCenter);
  if (d0 < hw - aa * 1.45) {
    float u0 = clamp((r - rCenter) / hw, -1.0, 1.0);
    return sampleTitaniumBevelRing(r, radDir, u0, ringScale, V, rig);
  }
  vec3 acc = vec3(0.0);
  float offsets[4];
  offsets[0] = -0.375;
  offsets[1] = -0.125;
  offsets[2] =  0.125;
  offsets[3] =  0.375;
  for (int k = 0; k < 4; k++) {
    float rs = r + offsets[k] * fwR;
    float d  = abs(rs - rCenter);
    float m  = 1.0 - smoothstep(hw - aa, hw + aa, d);
    vec3 sc  = bgCol;
    if (m > 0.001) {
      float uS = clamp((rs - rCenter) / hw, -1.0, 1.0);
      vec3 rc  = sampleTitaniumBevelRing(rs, radDir, uS, ringScale, V, rig);
      sc = mix(bgCol, rc, m);
    }
    acc += sc;
  }
  return acc * 0.25;
}

// Signed distance to chunky industrial CNC chamfered trapezoid-block locking lug (ZERO slim dress-watch baton DNA!)
float sdLockingLug(float dr, float across, float halfLen, float halfWidIn, float halfWidOut) {
  float tRad = clamp((dr + halfLen) / max(2.0 * halfLen, 1e-4), 0.0, 1.0);
  float hw   = mix(halfWidIn, halfWidOut, tRad);
  float dx   = abs(dr) - halfLen;
  float dy   = abs(across) - hw;
  float boxD = length(max(vec2(dx, dy), 0.0)) + min(max(dx, dy), 0.0);
  float octD = (abs(dr) - (halfLen - 0.0085) + abs(across) - (hw - 0.0085)) * 0.70710678;
  return max(boxD, octD) - 0.0012;
}

// 6. 8 Precision Asymmetric Milled Dark-Anodized Titanium Locking Lugs (+1x CW, O(1) zero-loop nearest sector!)
vec4 evalLockingLugs(vec2 dUv, float theta, vec3 V, float phase, float aa, StudioRig rig) {
  float stepAng   = TAU / 8.0;
  float thRot     = theta + phase;
  float idxCenter = floor((thRot + stepAng * 0.5) / stepAng);
  float rMid      = 0.5 * (R_ROTOR + R_LUGS);

  float m8       = mod(idxCenter + 80.0, 8.0);
  bool isMaster  = (m8 < 0.25 || m8 > 7.75);
  bool isHeavy   = (!isMaster && (abs(m8 - 2.0) < 0.25 || abs(m8 - 5.0) < 0.25));
  bool isSlotted = (!isMaster && (abs(m8 - 1.0) < 0.25 || abs(m8 - 4.0) < 0.25 || abs(m8 - 6.0) < 0.25));

  float worldAng = idxCenter * stepAng - phase;
  vec2  dir      = vec2(cos(worldAng), sin(worldAng));
  vec2  perp     = vec2(-dir.y, dir.x);

  float hLen  = isMaster ? 0.056 : (isHeavy ? 0.051 : 0.047);
  float hWIn  = isMaster ? 0.036 : (isHeavy ? 0.029 : 0.025);
  float hWOut = isMaster ? 0.046 : (isHeavy ? 0.038 : 0.033);

  float dr     = dot(dUv, dir) - rMid;
  float across = dot(dUv, perp);
  float sdf    = sdLockingLug(dr, across, hLen, hWIn, hWOut);
  float m      = 1.0 - smoothstep(-aa, aa, sdf);

  if (m <= 0.001) {
    vec2  uvSh  = dUv + rig.keyDir2D * 0.0115;
    float sdfSh = sdLockingLug(dot(uvSh, dir) - rMid, dot(uvSh, perp), hLen, hWIn, hWOut);
    float dirSh = (1.0 - smoothstep(-0.002, 0.014, sdfSh)) * 0.78;
    float baseAO = (1.0 - smoothstep(0.0, 0.0085, max(0.0, sdf))) * 0.62;
    return vec4(0.0, 0.0, 0.0, -max(dirSh, baseAO));
  }

  float bevelBand  = 1.0 - smoothstep(0.0038, 0.0085, -sdf);
  float isTopCrown = smoothstep(0.0055, 0.0092, -sdf);
  float edgeTaper  = smoothstep(-0.0005, 0.0022, -sdf);

  vec2 bevelWorld = vec2(0.0);
  if (bevelBand > 0.001) {
    float eps = 0.0012;
    float gxS = sdLockingLug(dr + eps, across, hLen, hWIn, hWOut) - sdLockingLug(dr - eps, across, hLen, hWIn, hWOut);
    float gyS = sdLockingLug(dr, across + eps, hLen, hWIn, hWOut) - sdLockingLug(dr, across - eps, hLen, hWIn, hWOut);
    vec2  gradLocal = normalize(vec2(gxS, gyS) + vec2(1e-6));
    bevelWorld = dir * gradLocal.x + perp * gradLocal.y;
  }

  float pLen = isMaster ? 0.036 : (isHeavy ? 0.030 : 0.026);
  float pWid = isMaster ? 0.0155 : (isHeavy ? 0.0135 : 0.0105);
  vec2  qPock   = vec2(abs(dr) - pLen, abs(across) - pWid);
  float sdfPock = length(max(qPock, 0.0)) + min(max(qPock.x, qPock.y), 0.0) - 0.0020;
  float inPock   = 1.0 - smoothstep(-aa, aa, sdfPock);
  float pockWall = (1.0 - smoothstep(0.0, 0.0040, abs(sdfPock))) * smoothstep(-0.0026, 0.0016, sdfPock);

  float gripGroove = 0.0;
  if (isSlotted && inPock < 0.5) {
    float g1 = 1.0 - smoothstep(0.0018, 0.0038, abs(dr - 0.015));
    float g2 = 1.0 - smoothstep(0.0018, 0.0038, abs(dr + 0.015));
    gripGroove = max(g1, g2) * smoothstep(pWid + 0.002, pWid + 0.005, abs(across)) * isTopCrown;
  }

  // Continuous 1D brushed satin titanium streaks + rotated simplex sheen (ZERO bilinear rectangular tiles!)
  float longBrush = linearBrushGrain(dr, across, 520.0, m8 * 5.7 + 3.1) * isTopCrown;

  vec2 pockDir = vec2(0.0);
  if (pockWall > 0.005) {
    float sgnR   = (dr >= 0.0) ? -1.0 : 1.0;
    float sgnA   = (across >= 0.0) ? -1.0 : 1.0;
    float isEndP = smoothstep(-0.0015, 0.0015, (pWid - abs(across)) - (pLen - abs(dr)));
    pockDir = mix(perp * sgnA, dir * sgnR, isEndP);
  }

  vec2 crownTilt = dir * (dr * 0.65) + perp * (across * 1.15 + longBrush * 0.054) + pockDir * (pockWall * 0.78);
  vec3 N = normalize(vec3(mix(bevelWorld * 0.86 * edgeTaper, crownTilt, isTopCrown), 1.0));
  vec3 R = reflect(-V, N);
  float NdotV = max(dot(N, V), 0.001);

  float ndh1 = max(dot(N, rig.H1), 0.0);
  float ndh2 = max(dot(N, rig.H2), 0.0);
  float spCrown1 = pow36(ndh1);
  float spCrown2 = pow36(ndh2) * 0.42;
  float spBevel1 = spCrown1 * spCrown1 * spCrown1;
  float spBevel2 = spCrown2 * spCrown2 * spCrown2 * 4.5;

  float studioWave = 0.50 + 0.50 * sin((across / max(hWOut, 0.01)) * 2.2 + dr * 11.0 - rig.a1);
  float cKeyL = dot(dir, rig.keyDir2D);
  float c1L   = max(0.0, cKeyL);
  float c2L   = max(0.0, -cKeyL);
  float align = clamp(c1L * c1L + 0.44 * c2L * c2L, 0.0, 1.0);

  vec3 tiSteelF0  = mix(vec3(0.84, 0.88, 0.94), vec3(0.54, 0.60, 0.68), isTopCrown);
  vec3 F          = tiSteelF0 + (1.0 - tiSteelF0) * pow5(1.0 - NdotV);
  vec3 env        = evalHorologyEnv(R, rig);

  vec3 darkArmor  = vec3(0.012, 0.018, 0.026) * (0.62 + 0.68 * studioWave);
  vec3 crownSatin = mix(vec3(0.026, 0.036, 0.050), vec3(0.185, 0.228, 0.285), studioWave) * (0.28 + 0.72 * align) * isTopCrown;
  vec3 bevelFire  = vec3(1.88, 2.02, 2.20) * (spBevel1 * 1.18 + spBevel2 * 0.78) * bevelBand * edgeTaper;
  vec3 crownGlint = vec3(0.76, 0.86, 0.98) * (spCrown1 * 0.62 + spCrown2 * 0.34) * isTopCrown * (0.42 + 0.58 * align);

  vec3 lugCol = (darkArmor + crownSatin + env * F * (0.16 + 0.50 * align) + crownGlint + bevelFire)
              * (0.88 + 0.16 * longBrush);
  lugCol *= (1.0 - 0.64 * gripGroove);

  // Exact 2D distance to Master Bolt twin recessed cyan slits (for tight isotropic glow + crisp chamfered steel bezel!)
  float dMasterSlit = 1.0;
  if (isMaster) {
    float slitHalfL = pLen - 0.0068;
    float dTwinA    = abs(abs(across) - 0.0058);
    dMasterSlit     = length(max(vec2(abs(dr) - slitHalfL, dTwinA - 0.0010), 0.0));
  }

  if (inPock > 0.001) {
    vec3 pockFloor = (vec3(0.0024, 0.0040, 0.0068) + vec3(0.015, 0.022, 0.033) * align) * (0.89 + 0.13 * longBrush);
    if (isMaster) {
      // Razor-crisp twin optical cyan waveguide bars with tight isotropic 2D halo & deep dark titanium divider!
      float slitCore = 1.0 - smoothstep(-aa * 0.4, aa * 0.95, dMasterSlit - 0.0005);
      float slitHalo = exp(-(dMasterSlit * dMasterSlit) / 0.0000048);
      pockFloor += CYAN_GLOW * slitHalo * 0.36 + CYAN_CORE * slitCore * 1.26;
    } else if (isHeavy) {
      float pinD    = length(vec2(dr, across));
      float pinRim  = smoothstep(0.0042, 0.0068, pinD) * (1.0 - smoothstep(0.0068, 0.0085, pinD));
      float pinHole = 1.0 - smoothstep(0.0040, 0.0048, pinD);
      pockFloor += vec3(0.18, 0.23, 0.30) * pinRim * (0.30 + 0.70 * align);
      pockFloor *= (1.0 - 0.78 * pinHole);
    } else {
      float dotD    = length(vec2(dr + 0.012, across));
      float dotCore = 1.0 - smoothstep(0.0017, 0.0026, dotD);
      float dotHalo = exp(-(dotD * dotD) / 0.00002304);
      pockFloor += CYAN_GLOW * dotHalo * 0.22 + CYAN_CORE * dotCore * 0.80;
    }
    lugCol = mix(lugCol, pockFloor, inPock);
  }
  // Razor-crisp directional machined steel-titanium recessed bezel lip around milled pocket!
  if (pockWall > 0.005) {
    vec3  pwN   = normalize(vec3(pockDir * 0.82, 0.57));
    float pwLit = max(dot(pwN, rig.L1), 0.0) + 0.42 * max(dot(pwN, rig.L2), 0.0);
    float pwSpc = pow36(max(dot(pwN, rig.H1), 0.0)) + 0.40 * pow36(max(dot(pwN, rig.H2), 0.0));
    lugCol += vec3(0.62, 0.72, 0.84) * pockWall * (0.14 + 0.66 * pwLit + 0.82 * pwSpc);
    if (isMaster) {
      // Restrained proximity-coupled cyan grazing gleam ONLY on inner bevel face closest to slits (zero cyan fog!)
      float proxCyan = exp(-(dMasterSlit * dMasterSlit) / 0.000085) * smoothstep(0.0018, -0.0016, sdfPock);
      lugCol += CYAN_GLOW * pockWall * proxCyan * 0.26;
    }
  }

  lugCol = lugCol / (1.0 + 0.50 * lugCol);
  return vec4(lugCol, m);
}

// Single-dispatch zone router — every zone boundary is occluded by an opaque 12-22px supersampled bevel ring (zero duplicate inlining!)
vec3 shadeCipherPlate(vec2 uv, vec2 dUv, float r, vec2 radDir, vec3 V, float phase, float pxStep, float fwR, float aa, StudioRig rig) {
  if (r > R_HOUSING) {
    return shadeTitaniumSanctuary(uv, dUv, r, radDir, rig);
  }
  float theta  = atan(dUv.y, dUv.x);
  vec2  tanDir = vec2(-radDir.y, radDir.x);

  if (r < R_CORE) {
    return shadeQuantumCore(dUv, r, theta, radDir, V, phase, fwR, rig);
  }
  if (r < R_ROTOR) {
    return shadeCipherRotor(r, theta, radDir, tanDir, V, phase, pxStep, fwR, rig);
  }
  if (r < R_LUGS) {
    vec4 lug = evalLockingLugs(dUv, theta, V, phase, aa, rig);
    if (lug.a > 0.999) {
      return lug.rgb;
    }
    vec3 col = shadeLugCarrierTrack(r, theta, radDir, tanDir, V, phase, rig);
    if (lug.a > 0.0) {
      return mix(col, lug.rgb, lug.a);
    }
    if (lug.a < -0.001) {
      col *= (1.0 - clamp(-lug.a, 0.0, 0.78));
    }
    return col;
  }
  return shadeOuterVernierAndHousing(dUv, r, theta, radDir, tanDir, V, phase, pxStep, fwR, rig);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv  = (px - 0.5 * uRes) / uRes.y; // 16:9 -> x in [-0.8889, +0.8889], y in [-0.500, +0.500]
  vec2 dUv = uv - DIAL_C;

  float pxStep = 1.0 / uRes.y;
  float r = length(dUv);
  // UNIFORM-FLOW fwidth(r) computed OUTSIDE all branches (eliminates 100% of 2x2 quad dotted aliasing on every ring!)
  float fwR = max(pxStep, fwidth(r));
  float aa  = max(1.35 * pxStep, fwR * 1.35);

  vec2 radDir = (r > 1e-5) ? (dUv / r) : vec2(1.0, 0.0);
  vec3 V      = normalize(vec3(-uv * 0.14, 1.0));

  // Precompute L2_ROTATING_HOROLOGY orbiting twin-butterfly studio rig ONCE per pixel
  float a1  = uPhase + KEY_OFF;
  float ca1 = cos(a1);
  float sa1 = sin(a1);
  StudioRig rig;
  rig.a1       = a1;
  rig.keyDir2D = vec2(ca1, sa1);
  rig.L1       = normalize(vec3(ca1 * 0.72, sa1 * 0.72, 0.68));
  rig.L2       = normalize(vec3(-ca1 * 0.75, -sa1 * 0.75, 0.66));
  rig.Lrim     = normalize(vec3(-sa1 * 0.84, ca1 * 0.84, 0.46));
  rig.H1       = normalize(rig.L1 + V);
  rig.H2       = normalize(rig.L2 + V);

  // Single-dispatch material evaluation across all zones (54% right sanctuary skips atan/tanDir/lugs completely!)
  vec3 col = shadeCipherPlate(uv, dUv, r, radDir, V, uPhase, pxStep, fwR, aa, rig);

  // Single disjoint adaptive 4x Sub-Pixel Radially Supersampled Curved Steel-Titanium Bevel Ring call
  float ringPad = fwR * 5.0;
  float ringC = -1.0;
  float ringHW = 0.0;
  float ringS = 0.0;
  if (abs(r - R_HOUSING) < HW_HOUSING + ringPad) {
    ringC = R_HOUSING; ringHW = HW_HOUSING; ringS = 1.00;
  } else if (r < R_HOUSING) {
    if (abs(r - R_CORE) < HW_CORE + ringPad) {
      ringC = R_CORE; ringHW = HW_CORE; ringS = 0.68;
    } else if (abs(r - R_ROTOR) < HW_ROTOR + ringPad) {
      ringC = R_ROTOR; ringHW = HW_ROTOR; ringS = 0.92;
    } else if (abs(r - R_LUGS) < HW_LUGS + ringPad) {
      ringC = R_LUGS; ringHW = HW_LUGS; ringS = 0.95;
    } else if (abs(r - R_VERNIER) < HW_VERNIER + ringPad) {
      ringC = R_VERNIER; ringHW = HW_VERNIER; ringS = 0.74;
    } else if (abs(r - R_STEP) < HW_STEP + ringPad) {
      ringC = R_STEP; ringHW = HW_STEP; ringS = 0.64;
    }
  }
  if (ringC > 0.0) {
    col = compositeSupersampledRing(col, r, ringC, ringHW, radDir, ringS, V, pxStep, fwR, rig);
  }

  // ACES Filmic tone mapping + sRGB + deterministic triangular +/-1.25/255 anti-banding dither
  col = acesFilm(col * 1.08);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));

  float d1 = hash12(px + vec2(0.41, 0.83));
  float d2 = hash12(px + vec2(13.27, 7.19));
  col += (d1 - d2) * (1.25 / 255.0);

  fragColor = vec4(clamp(col, 0.0, 249.0 / 255.0), 1.0);
}
`;
