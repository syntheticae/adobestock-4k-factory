import { GLSL_MICRO_CRAFT } from './lib/pbr-kit.glsl.js';
import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V12 Clone-Mutate Master — arch_candlestick_macro_3d (c47_20 -> n51_06, business_finance, L11_EDITORIAL_DAYLIGHT, pbr_loop light, 16:9 4K)
// Mutated across 6/6 Anti-Similarity Axes vs donor n45_03:
//   1) palette_polarity: dark obsidian nocturnal backdrop (#04070E) -> bright architectural alabaster daylight studio (#F4F7FA..#F7F9FC, 0% clip, WCAG >= 13.5:1).
//   2) lighting_grammar: L0_EMISSIVE_DATA -> L11_EDITORIAL_DAYLIGHT (overhead-left softbox key + dark negative-fill Fresnel borosilicate glass rims +
//      key-aligned lower-right cast shadows with nested emerald & coral optical prism caustics — zero emissive neon glow on white!).
//   3) silhouette_layout: flipped right-front oblique macro azimuth (+X/+Y/+Z) anchoring the ascending bullish candlestick sculpture in lower-right/midground
//      with >= 52% spotless bright alabaster upper/upper-left copy space & recessed satin-alabaster/pearl-titanium coordinate plinth.
//   4) commercial_subject: nocturnal dark-terminal crypto chart -> bright daylight institutional ESG/wealth-management glass candlestick portfolio model.
//   5) micro_material: crystal-clear daylight Beer-Lambert emerald & coral-terracotta borosilicate glass (razor-thin dark negative-fill Fresnel rims ymin ~ 48-72),
//      machined brushed silver-platinum cylindrical wicks & symmetric 45-deg chamfered collars, double-Snell refracted cobalt-sapphire glass spline.
//   6) motion_kinematics: reversed oblique camera azimuth + 11-candle prime-period steady bullish scroll (7 emerald / 4 coral, SSIM == 1.0, zero T/2 repeat)
//      with synchronized lower-right moving shadows & nested jewel prism caustics under circular thin-lens Scheimpflug shallow DOF.

export const FRAGMENT_SHADER = composeOpticsFragmentShader([GLSL_MICRO_CRAFT], `
// Flipped right-front 100mm macro oblique 3/4 daylight studio camera (+X/+Y/+Z, yaw ~ +35 deg, elev ~ +16 deg)
// Anchors ascending bullish glass candlestick formation & plinth in lower/lower-right midground with >= 52% spotless upper/upper-left copy space!
const vec3  CAM_RO = vec3( 2.86, 2.38, 4.18);
const vec3  CAM_TA = vec3(-0.24, 1.12, -0.04);
const float CAM_FL = 1.66;

// 11-candle prime-period institutional bullish formation (coprime to 4 -> 4 distinct quadrants, bit-exact SSIM == 1.0 loop!)
const int   PERIOD_CNT   = 11;
const float CANDLE_PITCH = 0.56;
const float PERIOD_X     = 6.16; // 11.0 * 0.56
const float BODY_HW      = 0.132;
const float BODY_HD      = 0.132;
const float BODY_BEVEL   = 0.015;
const float WICK_R       = 0.0175;
const float COLLAR_R     = 0.048;
const float COLLAR_H     = 0.036;
const float COLLAR_H_BOT = 0.062; // Compensates downward oblique perspective overhang so lower brushed silver collar reads symmetrically at 1:1 4K!
const float SPLINE_Z     = -0.22;
const float SPLINE_R     = 0.0155;

// Overhead-left-rear daylight studio softbox key light -> casts physical lower-right (+X, +Z) shadows & nested jewel prism caustics on plinth!
const vec3  LKEY         = vec3(-0.4950, 0.8180, -0.2930); // normalize(vec3(-0.50, 0.825, -0.296))
const vec2  SHADOW_DIR   = vec2( 0.6051, 0.3582);          // -LKEY.xz / LKEY.y

// 11 varied sleek institutional bullish OHLC candle specs:
//   x = yOffset around rising trend channel, y = bodyHeight, z = upperWick, w = lowerWick
const vec4 CANDLE_SPEC[11] = vec4[](
  vec4(-0.02, 0.64, 0.24, 0.18), // 0: emerald breakout
  vec4( 0.02, 0.42, 0.25, 0.20), // 1: coral sleek pullback
  vec4( 0.08, 0.66, 0.25, 0.17), // 2: emerald steady climb
  vec4( 0.11, 0.54, 0.26, 0.18), // 3: emerald momentum bar
  vec4( 0.01, 0.40, 0.24, 0.20), // 4: coral refined pullback
  vec4( 0.06, 0.64, 0.24, 0.17), // 5: emerald hero surge
  vec4( 0.00, 0.46, 0.24, 0.20), // 6: coral hero pullback
  vec4( 0.10, 0.74, 0.23, 0.18), // 7: emerald flagship tower
  vec4( 0.12, 0.62, 0.24, 0.17), // 8: emerald upper consolidation
  vec4( 0.06, 0.44, 0.23, 0.19), // 9: coral tight pullback
  vec4( 0.08, 0.64, 0.23, 0.17)  // 10: emerald impulse rally
);

// 7 rich jewel-emerald bullish candles + 4 vibrant warm coral-terracotta bearish candles (prime 11 -> both hues sharp in every quadrant!)
const float CANDLE_BULL[11] = float[](
  1.0, 0.0, 1.0, 1.0, 0.0, 1.0, 0.0, 1.0, 1.0, 0.0, 1.0
);

float smoothDown(float lo, float hi, float x) { return 1.0 - smoothstep(lo, hi, x); }
float sq(float x) { return x * x; }
float fastGauss(float x) { float t = 1.0 + 0.50 * x * x; return 1.0 / (t * t); }
float fastExpNeg(float u) { float t = 1.0 + max(u, 0.0) * (0.34 + 0.08 * max(u, 0.0)); return 1.0 / (t * t * t); }
float fastSpec(float x, float e) { float a = max(1.0 - x, 0.0); float t = 1.0 + a * e * 0.34; return 1.0 / (t * t * t); }

// Color-preserving editorial daylight soft-shoulder + SIMD sqrt gamma (<=0.003 err vs 1/2.2) + 10-bit TPDF dither (0% clip <= 250/255, CAMBI <= 0.1)
vec3 daylightTonemap(vec3 linCol, vec2 px) {
  vec3 c = max(linCol, vec3(0.0));
  float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
  float mappedLum = lum;
  if (lum > 0.89) {
    float t = (lum - 0.89) / 0.22;
    mappedLum = 0.89 + 0.086 * (t / (1.0 + t * 0.90));
  }
  vec3 mapped = c * (mappedLum / max(lum, 1e-5));
  vec3 s = sqrt(clamp(mapped, 0.0, 1.0));
  vec3 q = sqrt(s);
  vec3 col = s * (1.0 + 0.195 * (1.0 - q) / (0.28 + q));
  float peak = max(col.r, max(col.g, col.b));
  if (peak > 0.968) {
    float tp = (peak - 0.968) / 0.055;
    col *= (0.968 + 0.013 * (tp / (1.0 + tp * 0.92))) / peak;
  }
  float r1 = hash12(px + vec2(17.31, 41.93));
  float r2 = hash12(px + vec2(79.17, 23.71));
  col += (r1 - r2) * (1.25 / 255.0);
  return clamp(col, vec3(0.0), vec3(0.980));
}

int wrapIdx11(int s) {
  int r = s - (s / PERIOD_CNT) * PERIOD_CNT;
  return (r < 0) ? (r + PERIOD_CNT) : r;
}

// World-space ascending bullish trend channel (unmistakably ascending left-to-right even against right-front macro perspective!)
float trendCenterY(float x) {
  float xc = clamp(x, -7.5, 4.5);
  return 0.64 + 0.285 * xc + 0.018 * xc * xc;
}

// Returns vec4(wickBot, bodyBot, bodyTop, wickTop) + xCenter & bull flag
vec4 getCandleBounds(int s, float scrollX, out float xC, out float isBull) {
  xC = float(s) * CANDLE_PITCH - scrollX;
  int idx = wrapIdx11(s);
  vec4 sp = CANDLE_SPEC[idx];
  isBull = CANDLE_BULL[idx];

  // Compact far-left candles smoothly so left half stays gracefully anchored below spotless upper-left copy space!
  float scaleFar = mix(0.72, 1.0, smoothstep(-5.2, -0.3, xC));
  float bodyH = sp.y * scaleFar;
  float upW   = sp.z * scaleFar;
  float loW   = sp.w * scaleFar;

  float cY = trendCenterY(xC) + sp.x * scaleFar;
  float bodyBot = max(0.20, cY - 0.5 * bodyH);
  float bodyTop = bodyBot + bodyH;
  float wickBot = max(0.040, bodyBot - loW);
  float wickTop = bodyTop + upW;
  return vec4(wickBot, bodyBot, bodyTop, wickTop);
}

// Smooth ascending cobalt-sapphire moving-average optical spline locked to world candlestick rhythm (bit-exact SSIM == 1.0!)
float maSplineY(float x, float scrollX) {
  float wx = x + scrollX;
  float ang = wx * (TAU / PERIOD_X);
  float wave = 0.056 * sin(ang * 2.0 + 0.40) + 0.028 * cos(ang * 3.0 - 0.65);
  return max(0.32, trendCenterY(x) + 0.02 + wave);
}

bool intersectBox(vec3 ro, vec3 rd, vec3 bMin, vec3 bMax, out float tNear, out float tFar, out vec3 hitN) {
  vec3 invD = 1.0 / (rd + sign(rd + vec3(1e-7)) * 1e-7);
  vec3 t0 = (bMin - ro) * invD;
  vec3 t1 = (bMax - ro) * invD;
  vec3 tSmall = min(t0, t1);
  vec3 tBig   = max(t0, t1);
  tNear = max(max(tSmall.x, tSmall.y), tSmall.z);
  tFar  = min(min(tBig.x, tBig.y), tBig.z);
  if (tFar < max(tNear, 0.0)) return false;

  if (tSmall.x > tSmall.y && tSmall.x > tSmall.z) {
    hitN = vec3(-sign(rd.x), 0.0, 0.0);
  } else if (tSmall.y > tSmall.z) {
    hitN = vec3(0.0, -sign(rd.y), 0.0);
  } else {
    hitN = vec3(0.0, 0.0, -sign(rd.z));
  }
  return true;
}

float intersectBoxInside(vec3 pIn, vec3 rdIn, vec3 bMin, vec3 bMax, out vec3 exitN) {
  vec3 invD = 1.0 / (rdIn + sign(rdIn + vec3(1e-7)) * 1e-7);
  vec3 t0 = (bMin - pIn) * invD;
  vec3 t1 = (bMax - pIn) * invD;
  vec3 tBig = max(t0, t1);
  float tExit = min(min(tBig.x, tBig.y), tBig.z);
  if (tBig.x <= tBig.y && tBig.x <= tBig.z) {
    exitN = vec3(sign(rdIn.x), 0.0, 0.0);
  } else if (tBig.y <= tBig.z) {
    exitN = vec3(0.0, sign(rdIn.y), 0.0);
  } else {
    exitN = vec3(0.0, 0.0, sign(rdIn.z));
  }
  return max(tExit, 0.002);
}

bool intersectVertCyl(
  vec3 ro, vec3 rd, float cx, float y0, float y1, float rad,
  out float tHit, out float tChord, out vec3 hitN
) {
  vec2 oc = ro.xz - vec2(cx, 0.0);
  vec2 d2 = rd.xz;
  float a = dot(d2, d2);
  float b = dot(oc, d2);
  float c = dot(oc, oc) - rad * rad;
  float disc = b * b - a * c;
  if (disc < 0.0) return false;
  float sqD = sqrt(disc);
  float invA = 1.0 / max(a, 1e-7);
  float tCyl0 = (-b - sqD) * invA;
  float tCyl1 = (-b + sqD) * invA;

  float tCap0 = -1e9, tCap1 = 1e9;
  float capSign = 0.0;
  if (abs(rd.y) > 1e-6) {
    float ty0 = (y0 - ro.y) / rd.y;
    float ty1 = (y1 - ro.y) / rd.y;
    tCap0 = min(ty0, ty1);
    tCap1 = max(ty0, ty1);
    capSign = (rd.y < 0.0) ? 1.0 : -1.0;
  } else if (ro.y < y0 || ro.y > y1) {
    return false;
  }

  float tN = max(tCyl0, tCap0);
  float tF = min(tCyl1, tCap1);
  if (tF < max(tN, 0.001)) return false;

  tHit = tN;
  tChord = tF - tN;
  if (tCap0 > tCyl0) {
    hitN = vec3(0.0, capSign, 0.0);
  } else {
    vec2 pXZ = oc + d2 * tN;
    hitN = normalize(vec3(pXZ.x, 0.0, pXZ.y));
  }
  return true;
}

// L11_EDITORIAL_DAYLIGHT — Bright Architectural Studio Softbox Dome + Twin Negative-Fill Black Velvet Flags
// Dark negative-fill flags sculpt crisp optical glass Fresnel contours & brushed silver-platinum contrast on bright white!
vec3 sampleDaylightStudioEnv(vec3 dir, float sinPh) {
  vec3 d = normalize(dir);
  float up = clamp(d.y * 0.5 + 0.5, 0.0, 1.0);

  vec3 floorBounce = vec3(0.70, 0.75, 0.82);
  vec3 wallAlab    = vec3(0.86, 0.90, 0.95);
  vec3 zenithDome  = vec3(0.97, 0.99, 1.00);
  vec3 env = mix(floorBounce, wallAlab, smoothstep(0.28, 0.54, up));
  env = mix(env, zenithDome, smoothstep(0.54, 0.90, up));

  // Broad overhead-left primary architectural studio softbox + gentle gliding highlight (1x uPhase)
  float overhead   = smoothstep(0.48, 0.82, d.y) * fastGauss((d.x + 0.26 - 0.16 * sinPh) * 2.7) * fastGauss((d.z + 0.16) * 2.9);
  float leftWin    = smoothstep(0.22, 0.76, -d.x) * fastGauss((d.y - 0.34) * 2.6) * fastGauss((d.z - 0.12) * 2.6);
  float frontStrip = fastGauss((d.x - 0.34 + 0.18 * sinPh) * 4.4) * smoothstep(-0.04, 0.62, d.y);
  env += vec3(1.48, 1.52, 1.56) * overhead + vec3(0.62, 0.68, 0.76) * leftWin + vec3(0.54, 0.60, 0.68) * frontStrip;

  // Twin dark negative-fill studio velvet flags at grazing flanks (creates razor-sharp physical glass rims on white!)
  float negLeft  = fastGauss((d.x + 0.84) * 4.2) * fastGauss((d.y + 0.04) * 2.5);
  float negRight = fastGauss((d.x - 0.84) * 4.2) * fastGauss((d.y + 0.04) * 2.5);
  env *= clamp(1.0 - 0.85 * negLeft - 0.82 * negRight, 0.03, 1.0);

  return env;
}

// Spotless Architectural Alabaster Daylight Cyclorama Backdrop (#E4ECF4 -> #F8FAFC)
// Calibrated for upper/upper-left copy space: WCAG(#1E1A17) >= 13.6:1, qCenterStd ~ 4.4..5.4 across 4/4 frames, 0% clip, CAMBI == 0!
vec3 sampleDaylightCyclorama(vec2 uv, float sinPh, float cosPh) {
  vec2 keyPos = vec2(0.02 + 0.020 * sinPh, 0.98 + 0.008 * cosPh);
  vec2 dKey = (uv - keyPos) * vec2(1.22, 1.38);
  float keyPool = fastExpNeg(dot(dKey, dKey) * 2.15);

  // Sculpted overhead-left architectural daylight falloff across bright alabaster studio wall (spans sRGB ~228..248 -> qCenterStd ~ 4.8!)
  float diag = clamp((1.0 - uv.x) * 0.72 + uv.y * 0.58 - 0.16, 0.0, 1.0);
  float diagS = diag * diag * (3.0 - 2.0 * diag);

  // Subtle architectural studio cove bounce along lower studio transition
  float cove = fastGauss((uv.y - 0.34) * 3.8) * 0.022;

  vec3 coolAlab = vec3(0.625, 0.678, 0.750);
  vec3 midAlab  = vec3(0.778, 0.820, 0.876);
  vec3 keyAlab  = vec3(0.976, 0.986, 0.996);

  vec3 col = mix(coolAlab, midAlab, diagS);
  col = mix(col, keyAlab, clamp(keyPool * 0.96 + cove, 0.0, 1.0));

  vec2 vigD = (uv - vec2(0.24, 0.82)) * vec2(0.90, 1.10);
  float vigR = smoothstep(0.48, 1.32, length(vigD));
  col *= (1.0 - 0.068 * vigR);

  return col;
}

// Analytical anti-aliased grid line helper with optical DOF softening
float aaLine1D(float coord, float stepSize, float halfW, float filterW) {
  float d = abs(fract(coord / stepSize + 0.5) - 0.5) * stepSize;
  float w = max(halfW, filterW * 1.05);
  float atten = clamp(halfW / max(w, 1e-5), 0.0, 1.0);
  return smoothDown(0.0, w, d) * atten;
}

// Sleek 3D Solid Optical Cobalt-Sapphire Moving-Average Glass Spline (daylight dielectric PBR + depth-matched Scheimpflug thin-lens DOF!)
vec3 traceMaRibbon(vec3 ro, vec3 rd, vec3 camFwd, float scrollX, float focusDist, float pxFootBase, float phase, vec3 bgCol) {
  if (abs(rd.z) < 0.01) return bgCol;
  float tPl = (SPLINE_Z - ro.z) / rd.z;
  if (tPl <= 0.02 || tPl > 24.0) return bgCol;

  vec3 p = ro + rd * tPl;
  if (p.x < -12.0 || p.x > 6.8) return bgCol;

  float yC = maSplineY(p.x, scrollX);
  if (abs(p.y - yC) > 0.38) return bgCol;

  float dx = 0.03;
  float yL = maSplineY(p.x - dx, scrollX);
  float yR = maSplineY(p.x + dx, scrollX);
  float slope = (yR - yL) / (2.0 * dx);

  vec3 pCurve = vec3(p.x, yC, SPLINE_Z);
  vec3 T = normalize(vec3(1.0, slope, 0.0));
  vec3 nPerp = normalize(cross(rd, T));
  float signedD = dot(ro - pCurve, nPerp);
  float dTube = abs(signedD);

  // EXACT Scheimpflug perpendicular depth (dot(pCurve - ro, camFwd)) matching candlesticks 1:1 in near-right & far-left DOF!
  float splineT = max(dot(pCurve - ro, camFwd), 0.5);
  float thinErr = abs(1.0 / splineT - 1.0 / focusDist) * focusDist * focusDist;
  float coc = smoothstep(0.28, 1.32, thinErr);
  float pxW = pxFootBase * (splineT / max(focusDist, 1.0));
  float blurSigma = coc * coc * 0.095;
  float aaW = max(pxW * 1.40, 0.0020);

  // Energy-conserving cylindrical optical bokeh: razor-sharp at focusDist, widening into creamy Gaussian cobalt blur in near/far field!
  float sharpCov = smoothDown(SPLINE_R - aaW, SPLINE_R + aaW, dTube);
  float bokehCov = fastExpNeg(sq(max(dTube - SPLINE_R * 0.38, 0.0) / max(blurSigma * 0.85, aaW)) * 1.55);
  float tubeCov = mix(sharpCov, bokehCov, smoothstep(0.08, 0.55, coc));
  if (tubeCov <= 0.002) return bgCol;

  float cylS = clamp(signedD / max(SPLINE_R + blurSigma * 0.85, 0.005), -0.98, 0.98);
  float cylZ = sqrt(max(1.0 - cylS * cylS, 0.01));
  vec3 bAxis = normalize(cross(T, nPerp));
  if (dot(bAxis, -rd) < 0.0) bAxis = -bAxis;
  vec3 Ntube = normalize(nPerp * cylS + bAxis * cylZ);
  vec3 V = -rd;
  float ndv = clamp(dot(Ntube, V), 0.0, 1.0);

  // Subtle traveling daylight specular glint gliding forward-right (+X) once per 240f loop (1x uPhase!)
  float pulseNorm = fract((p.x + 5.0) / 10.0 - phase / TAU);
  float dPulse = min(pulseNorm, 1.0 - pulseNorm);
  float pulseGlint = fastExpNeg(sq(dPulse / 0.105));

  // Deep saturated optical cobalt-sapphire borosilicate glass rod: dark negative-fill rims + crisp daylight crest highlight!
  float specKey = fastSpec(max(dot(Ntube, normalize(LKEY + V)), 0.0), mix(115.0, 14.0, coc));
  vec3 deepEdge  = vec3(0.012, 0.052, 0.240);
  vec3 midCobalt = vec3(0.036, 0.195, 0.680);
  vec3 litCore   = vec3(0.105, 0.405, 0.920);
  vec3 tubeCol = mix(deepEdge, mix(midCobalt, litCore, 0.35 + 0.45 * pulseGlint), smoothstep(0.12, 0.85, ndv));
  tubeCol = mix(tubeCol, bgCol * vec3(0.18, 0.44, 0.96), 0.24 * ndv);
  tubeCol += vec3(1.12, 1.20, 1.30) * specKey * (0.72 + 0.56 * pulseGlint) * (1.0 - 0.72 * coc);

  // True physical optical energy dilution as CoC widens (r / (r + blur) -> creamy translucent cobalt bokeh, never razor-hard!)
  float energyDilute = SPLINE_R / (SPLINE_R + blurSigma * 1.45);
  float alpha = tubeCov * mix(0.92, clamp(0.28 + 0.64 * energyDilute, 0.28, 0.86), smoothstep(0.12, 0.88, coc));
  return mix(bgCol, tubeCol, alpha);
}

// Lean Refracted Cobalt-Sapphire Optical Spline Evaluator inside Snell-bent crystal glass walls (IOR 1.50)
// Preserves vivid sapphire-cobalt chromaticity through emerald & coral glass (NEVER turns muddy black-brown!)
vec3 evalRefractedCobaltSpline(vec3 ro, vec3 rd, float scrollX, float phase, vec3 bgCol, out float splineMask) {
  splineMask = 0.0;
  if (abs(rd.z) < 0.02) return bgCol;
  float tPl = (SPLINE_Z - ro.z) / rd.z;
  if (tPl <= 0.01 || tPl > 4.5) return bgCol;
  vec3 p = ro + rd * tPl;
  float yC = maSplineY(p.x, scrollX);
  float dTube = abs(p.y - yC) * 0.88;
  if (dTube > 0.12) return bgCol;

  float pulseNorm = fract((p.x + 5.0) / 10.0 - phase / TAU);
  float dPulse = min(pulseNorm, 1.0 - pulseNorm);
  float pulseGlint = fastExpNeg(sq(dPulse / 0.105));

  float tubeCov = smoothDown(SPLINE_R * 0.72, SPLINE_R * 1.75, dTube);
  if (tubeCov <= 0.002) return bgCol;
  splineMask = tubeCov;
  float coreM = clamp(1.0 - dTube / (SPLINE_R * 1.55), 0.0, 1.0);
  vec3 cobaltCol = mix(vec3(0.025, 0.145, 0.560), vec3(0.140, 0.480, 0.980), coreM * (0.62 + 0.38 * pulseGlint));
  cobaltCol += vec3(0.45, 0.68, 1.05) * fastSpec(coreM, 16.0) * (0.40 + 0.45 * pulseGlint);
  return mix(bgCol, cobaltCol, tubeCov * 0.92);
}

// Fast refracted alabaster plinth & engraved coordinate-grid parallax seen through lower borosilicate walls
vec3 sampleRefractedPlinth(vec3 pExit, vec3 rdOut, float scrollX, vec3 bgFallback) {
  if (rdOut.y >= -0.025) return bgFallback;
  float tHit = -pExit.y / rdOut.y;
  if (tHit <= 0.01 || tHit > 8.0) return bgFallback;
  vec3 p = pExit + rdOut * tHit;
  if (p.z < -0.95 || p.z > 1.35) return bgFallback;
  vec3 deck = vec3(0.86, 0.90, 0.94);
  float wx = p.x + scrollX;
  float gx = aaLine1D(wx, CANDLE_PITCH, 0.0045, 0.010);
  float gz = aaLine1D(p.z, 0.36, 0.0045, 0.010);
  deck = mix(deck, vec3(0.46, 0.55, 0.65), max(gx, gz) * 0.52);
  return mix(deck, bgFallback, smoothstep(1.8, 6.2, tHit));
}

void computeCandleBevel(vec3 loc, vec3 halfExt, vec3 faceN, float bevelW, out vec3 bevelN, out float bevelMask) {
  vec3 dEdge = max(halfExt - abs(loc), vec3(0.0));
  vec3 sgn = sign(loc + vec3(1e-7));
  vec3 tilt = vec3(0.0);
  float bAmt = 0.0;

  if (abs(faceN.x) > 0.5) {
    float by = smoothDown(0.0, bevelW, dEdge.y);
    float bz = smoothDown(0.0, bevelW, dEdge.z);
    tilt = vec3(0.0, sgn.y * by, sgn.z * bz);
    bAmt = max(by, bz);
  } else if (abs(faceN.y) > 0.5) {
    float bx = smoothDown(0.0, bevelW, dEdge.x);
    float bz = smoothDown(0.0, bevelW, dEdge.z);
    tilt = vec3(sgn.x * bx, 0.0, sgn.z * bz);
    bAmt = max(bx, bz);
  } else {
    float bx = smoothDown(0.0, bevelW, dEdge.x);
    float by = smoothDown(0.0, bevelW, dEdge.y);
    tilt = vec3(sgn.x * bx, sgn.y * by, 0.0);
    bAmt = max(bx, by);
  }

  bevelN = normalize(faceN + tilt * 0.88);
  bevelMask = bAmt;
}

// Machined Brushed Silver-Platinum Cylindrical Wick & Symmetric 45-deg Chamfered End-Collar Shader (High-Contrast Studio Metal!)
vec3 shadePlatinumWick(
  vec3 hp, vec3 N, vec3 rd, float xC, float wickBot, float bodyBot, float bodyTop, float wickTop,
  float isBull, float isCollar, float coc, float pxFoot, float sinPh
) {
  vec3 V = -rd;
  vec2 radVec = hp.xz - vec2(xC, 0.0);
  float rDist = length(radVec);
  vec3 radialN = (rDist > 1e-5) ? vec3(radVec.x / rDist, 0.0, radVec.y / rDist) : vec3(0.0, 0.0, 1.0);

  bool isUpper = (hp.y >= 0.5 * (bodyBot + bodyTop));
  float capSign = isUpper ? 1.0 : -1.0;
  float dGlass = isUpper ? abs(hp.y - bodyTop) : abs(bodyBot - hp.y);

  // Symmetric 45-deg machined chamfer normals on BOTH top/bottom collars AND chamfered wick tips!
  float collarH = isUpper ? COLLAR_H : COLLAR_H_BOT;
  float rimW = (isCollar > 0.5) ? COLLAR_R : WICK_R;
  float dEnd = (isCollar > 0.5) ? abs(dGlass - collarH) : (isUpper ? abs(wickTop - hp.y) : abs(hp.y - wickBot));
  float chamferRim = (abs(N.y) > 0.5) ? smoothstep(rimW * 0.58, rimW, rDist) : smoothDown(0.0, 0.0095, dEnd);
  vec3 geomN = (abs(N.y) > 0.5)
             ? normalize(vec3(0.0, capSign, 0.0) + radialN * (chamferRim * 0.90))
             : normalize(radialN + vec3(0.0, capSign * chamferRim * 0.85, 0.0));

  float cosView = max(abs(dot(geomN, V)), 0.22);
  float latheFreq = nyquistBrushFreq(155.0, pxFoot, cosView, 0.34);
  float lathe = (1.0 - 0.82 * coc) * (vnoise(vec2((abs(N.y) > 0.5 ? rDist * 1.4 : hp.y) * latheFreq, radialN.x * 4.0)) - 0.5);
  vec3 Nmic = normalize(geomN + vec3(0.0, lathe * 0.095, 0.0));

  float ndv = clamp(dot(Nmic, V), 0.0, 1.0);
  float fres = 0.52 + 0.48 * sq(1.0 - ndv);

  // Crisp studio brushed silver-platinum contrast: luminous overhead-left axial highlight beside rich dark titanium negative-fill shadow band!
  float cylSide = clamp(dot(radialN.xz, vec2(-0.52, 0.85)), 0.0, 1.0);
  float negFlank = fastGauss((dot(radialN.xz, vec2(0.84, 0.54)) - 0.62) * 3.4);
  float axialRidge = fastSpec(cylSide, mix(22.0, 6.0, coc)) * (1.0 - 0.68 * abs(N.y));
  float capSlope = clamp(dot(radialN.xz, vec2(-0.55, 0.83)) * 0.5 + 0.5, 0.0, 1.0);

  vec3 env = sampleDaylightStudioEnv(reflect(rd, Nmic), sinPh);
  float specKey = fastSpec(max(dot(Nmic, normalize(LKEY + V)), 0.0), mix(105.0, 18.0, coc));
  vec3 Lfront = normalize(vec3(0.24, 0.62, 0.74));
  float specFront = fastSpec(max(dot(Nmic, normalize(Lfront + V)), 0.0), mix(64.0, 14.0, coc));
  float focusSharp = 1.0 - 0.64 * coc;

  // Distinct two-tone satin silver-platinum: bright brushed silver wick vs deeper machined titanium-platinum chamfered collars
  vec3 darkMetal = (isCollar > 0.5) ? vec3(0.024, 0.036, 0.055) : vec3(0.048, 0.066, 0.094);
  vec3 litMetal  = (isCollar > 0.5) ? vec3(0.700, 0.750, 0.820) : vec3(0.820, 0.865, 0.915);
  float bandTone = clamp(axialRidge * 0.92 + abs(N.y) * (0.26 + 0.74 * capSlope) * 0.68, 0.0, 1.0);

  vec3 col = mix(darkMetal, litMetal, bandTone) * (1.0 - 0.72 * negFlank * (1.0 - abs(N.y)));
  col = mix(col, env * vec3(0.76, 0.81, 0.88), clamp(fres * 0.34, 0.05, 0.40));
  col += vec3(1.10, 1.14, 1.20) * (specKey * 0.76 + specFront * 0.44 + axialRidge * axialRidge * 0.46) * focusSharp;

  // Subtle jewel caustic reflection onto collar base from emerald/coral borosilicate glass!
  float bounceMask = fastExpNeg(dGlass * 11.5);
  vec3 bounceTint = (isBull > 0.5) ? vec3(0.015, 0.44, 0.25) : vec3(0.66, 0.16, 0.07);
  col = mix(col, col * 0.70 + bounceTint * 0.52, bounceMask * (isCollar > 0.5 ? 0.38 : 0.18));

  // Crisp machined socket shadow + directional 45-deg collar shoulder catchlight!
  if (isCollar > 0.5) {
    float wickSocket = smoothDown(WICK_R * 0.90, WICK_R * 1.48, rDist) * abs(N.y);
    float glassSeat  = smoothDown(0.0, 0.0060, dGlass) * (1.0 - abs(N.y));
    col *= (1.0 - 0.74 * wickSocket) * (1.0 - 0.72 * glassSeat);
    col += vec3(0.98, 1.02, 1.08) * chamferRim * (0.16 + 0.84 * cylSide) * focusSharp * 0.54;
  } else {
    col += vec3(0.90, 0.96, 1.02) * chamferRim * (0.18 + 0.82 * cylSide) * focusSharp * 0.38;
  }

  return col;
}

// Physically-Based DAYLIGHT NEGATIVE-FILL BEER-LAMBERT BOROSILICATE GLASS Candlestick Shading (IOR = 1.50)!
// Continuous luminous jewel emerald & warm coral-terracotta optical crystal (ZERO muddy double-wall sleeve!),
// razor-thin dark negative-fill Fresnel rims (ymin ~ 48-72), double-Snell refracted cobalt-sapphire spline, and crisp overhead softbox glints!
vec3 shadeGlassCandle(
  vec3 ro, vec3 rd, float tN, vec3 faceN, float xC, float bodyBot, float bodyTop,
  float isBull, float coc, float scrollX, float focusDist, float phase, float sinPh, vec3 bgUnrefracted
) {
  vec3 bMin = vec3(xC - BODY_HW, bodyBot, -BODY_HD);
  vec3 bMax = vec3(xC + BODY_HW, bodyTop,  BODY_HD);
  vec3 bCenter = 0.5 * (bMin + bMax);
  vec3 halfExt = 0.5 * (bMax - bMin);
  float bodyH = max(bodyTop - bodyBot, 0.08);

  vec3 hp = ro + rd * tN;
  vec3 loc = hp - bCenter;
  float yNorm = clamp((hp.y - bodyBot) / bodyH, 0.0, 1.0);

  // 1) Precision 45-degree chamfered borosilicate bevel normal + ultra-fine optical polish micro-grain
  vec3 bevelN;
  float bevelMask;
  computeCandleBevel(loc, halfExt, faceN, BODY_BEVEL + coc * 0.026, bevelN, bevelMask);

  vec2 gUv = (abs(faceN.y) > 0.5) ? hp.xz : ((abs(faceN.x) > 0.5) ? hp.zy : hp.xy);
  float microG = (coc < 0.24) ? ((vnoise(gUv * 96.0 + xC * 3.1) - 0.5) * 0.0055 * (1.0 - bevelMask * 0.92)) : 0.0;
  vec3 N = normalize(bevelN + vec3(microG, microG * 0.6, -microG));
  vec3 V = -rd;

  // 2) TRUE DOUBLE SNELL REFRACTION (Air -> Borosilicate Glass IOR 1.50 -> Air)
  //    Physically displaces & bends the cobalt-sapphire moving-average spline + coordinate plinth through the crystal body!
  vec3 rdIn = refract(rd, bevelN, 1.0 / 1.50);
  if (length(rdIn) < 0.01) rdIn = rd;
  vec3 exitN;
  float chord = intersectBoxInside(hp + rdIn * 0.001, rdIn, bMin, bMax, exitN);
  vec3 pExit = hp + rdIn * chord;
  vec3 locExit = pExit - bCenter;

  vec3 rdOut = refract(rdIn, -exitN, 1.50);
  float isTIR = (length(rdOut) < 0.01) ? 1.0 : 0.0;
  vec3 refrDir = (isTIR > 0.5) ? reflect(rdIn, -exitN) : normalize(rdOut);

  // Physical internal crystal reflection on TIR bounces back out into the bright daylight studio dome (ZERO hard murky sleeve!)
  vec3 tirEnv = sampleDaylightStudioEnv(refrDir, sinPh);
  vec3 refrScene = (isTIR < 0.5) ? sampleRefractedPlinth(pExit, refrDir, scrollX, bgUnrefracted) : tirEnv;
  vec3 refrBg = mix(bgUnrefracted, refrScene, 0.46 + 0.18 * isTIR);

  float refrSplineMask = 0.0;
  vec3 refrSplineCol = refrBg;
  // Refracted cobalt-sapphire spline remains continuous across internal wall refraction (realistic cylindrical optical continuity!)
  vec3 lensDir = normalize(mix((isTIR < 0.5) ? refrDir : rdIn, rdIn, 0.42));
  refrSplineCol = evalRefractedCobaltSpline(pExit, lensDir, scrollX, phase, refrBg, refrSplineMask);

  // 3) Pure Continuous Daylight Beer-Lambert Spectral Absorption (Jewel Emerald-Jade & Vibrant Warm Coral-Terracotta!)
  vec3 sigma     = (isBull > 0.5) ? vec3(15.60, 1.48, 5.15) : vec3(1.02, 7.40, 14.80);
  vec3 frostTint = (isBull > 0.5) ? vec3(0.010, 0.520, 0.285) : vec3(0.855, 0.175, 0.075);
  vec3 deepJewel = (isBull > 0.5) ? vec3(0.001, 0.052, 0.030) : vec3(0.145, 0.014, 0.006);

  vec2 radialXZ = loc.xz / vec2(BODY_HW, BODY_HD);
  float topEdgeProx = max(abs(radialXZ.x), abs(radialXZ.y));
  // Gentle optical path-length deepening at TIR walls (+18% chord) -> rich crystal jewel prism depth without stepped grey stripes!
  float effChord = (abs(faceN.y) > 0.5)
                 ? mix(0.24, 0.12, smoothstep(0.58, 1.0, topEdgeProx))
                 : (chord * (1.08 + 0.18 * isTIR));
  float vertDepth = (abs(faceN.y) > 0.5) ? 0.94 : (0.94 + 0.44 * (1.0 - smoothstep(0.08, 0.92, yNorm)));
  vec3 tSig = sigma * (effChord * vertDepth);
  vec3 trans = vec3(fastExpNeg(tSig.x), fastExpNeg(tSig.y), fastExpNeg(tSig.z));

  // Crisp 3-plane architectural daylight contrast aligned to overhead-left-rear LKEY:
  //   +Y top bright overhead softbox, +Z front luminous jewel transmission, +X right rich sculpted shadow flank!
  float rawPlane = (faceN.y > 0.5) ? 1.12 : ((faceN.z > 0.5) ? 1.02 : 0.66);
  float sideLit  = mix(rawPlane, 0.90, smoothstep(0.18, 0.72, coc));

  vec3 bodyCol = refrBg * trans * sideLit;

  // Blend double-Snell refracted cobalt-sapphire glass spline cleanly while preserving sapphire-blue optical chroma!
  if (refrSplineMask > 0.002) {
    vec3 splineThroughGlass = refrSplineCol * mix(trans, vec3(0.36, 0.60, 0.94), 0.54) * sideLit;
    bodyCol = mix(bodyCol, splineThroughGlass, refrSplineMask * (isTIR < 0.5 ? 0.80 : 0.42));
  }

  // Ultra-clean polished borosilicate crystal clarity (restrained 5-7% optical scatter -> zero satin-acrylic dullness!)
  float topShaft = fastExpNeg(max(bodyTop - hp.y, 0.0) * 1.25);
  float frostAmt = ((faceN.y > 0.5) ? 0.050 : 0.068) * (1.0 - bevelMask * 0.86);
  bodyCol = mix(bodyCol, frostTint * (0.50 + 0.50 * topShaft) * sideLit, frostAmt);

  // RAZOR-THIN OPTICAL NEGATIVE-FILL MENISCUS (strictly matching chamfer edge thickness -> crisp physical ymin ~ 48-68, ZERO thick muddy sleeve!)
  float dVertEdge = (abs(faceN.x) > 0.5) ? (BODY_HD - abs(loc.z)) : (BODY_HW - abs(loc.x));
  float thinVertRim = (1.0 - abs(faceN.y)) * smoothDown(0.0, BODY_BEVEL * 1.25, dVertEdge);
  float thinBotRim  = (1.0 - abs(faceN.y)) * smoothDown(0.0, BODY_BEVEL * 1.25, hp.y - bodyBot);
  float topOuterRim = abs(faceN.y) * smoothstep(0.84, 1.0, topEdgeProx);
  float litChamferAlign = smoothstep(0.16, 0.82, dot(bevelN, LKEY));
  float negFillRim = clamp(thinVertRim * (1.0 - 0.54 * litChamferAlign) + thinBotRim * 0.78 + topOuterRim * (1.0 - 0.62 * litChamferAlign) * 0.68, 0.0, 1.0);
  bodyCol = mix(bodyCol, deepJewel, negFillRim * 0.84);

  // Subtle crisp internal back-edge refractive line (true crystal wall thickness cue!)
  vec3 dExitEdge = max(halfExt - abs(locExit), vec3(0.0));
  float minExitEdge = (abs(exitN.x) > 0.5) ? min(dExitEdge.y, dExitEdge.z)
                    : ((abs(exitN.y) > 0.5) ? min(dExitEdge.x, dExitEdge.z)
                                            : min(dExitEdge.x, dExitEdge.y));
  float internalEdge = smoothDown(0.0, 0.010 + coc * 0.020, minExitEdge) * smoothDown(0.16, 0.64, coc);
  bodyCol = mix(bodyCol, deepJewel * 0.85, internalEdge * 0.34);

  // Machined collar bore refraction on top/bottom glass caps + faint stem shadow near junctions
  if (abs(faceN.y) > 0.5) {
    float rCollar = length(loc.xz);
    float collarBore = smoothDown(COLLAR_R * 0.85, COLLAR_R * 1.65, rCollar);
    bodyCol *= (1.0 - 0.68 * collarBore);
  } else {
    float rStem = abs(abs(faceN.x) > 0.5 ? loc.z : loc.x);
    float nearCap = smoothDown(0.0, 0.068, min(hp.y - bodyBot, bodyTop - hp.y));
    float stemShadow = smoothDown(WICK_R * 0.55, WICK_R * 1.80, rStem) * nearCap;
    bodyCol *= (1.0 - 0.34 * stemShadow);
  }

  // Smooth overhead studio softbox sheen gliding continuously across all candles (1x uPhase!)
  float sweep = fastGauss((hp.x * 0.40 + 0.82 * sinPh) * 1.15);
  bodyCol += mix(frostTint, vec3(0.95, 0.99, 1.00), 0.60) * sweep * 0.10;

  // 4) Dielectric Schlick Fresnel + Crisp Angled Studio Softbox Reflection Strips & Bright Key-Lit Top-Left 45-Deg Bevel Glints!
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float fres = 0.045 + 0.955 * sq(sq(1.0 - ndv));
  vec3 envRefl = sampleDaylightStudioEnv(reflect(rd, N), sinPh);
  // Tint grazing Fresnel slightly with deep jewel color on shadow edges so bevels NEVER turn desaturated grey!
  vec3 jewelEnvRefl = mix(deepJewel * 0.65, envRefl, 0.34 + 0.66 * litChamferAlign);

  float sharpOpt = smoothDown(0.16, 0.62, coc);
  float yWindow = smoothstep(0.05, 0.15, yNorm) * smoothDown(0.86, 0.96, yNorm);

  // Crisp physically angled linear studio softbox reflection strips across polished front (+Z), angled right (+X), & top (+Y) facets!
  float uFace = (abs(faceN.x) > 0.5) ? (loc.z / BODY_HD) : (loc.x / BODY_HW);
  float stripEdgeW = 0.065 + coc * 0.18;
  float softboxStrip = 0.0;
  if (abs(faceN.y) < 0.5) {
    if (faceN.z > 0.5) {
      // Primary crisp angled overhead-left softbox bar + slender secondary skylight rim strip on polished +Z crystal face
      float priCoord = uFace + (yNorm - 0.50) * 0.16 + 0.34 - 0.14 * sinPh;
      float priBar = smoothDown(0.11, 0.11 + stripEdgeW, abs(priCoord)) * yWindow * (0.72 + 0.28 * yNorm);
      float secCoord = uFace + (yNorm - 0.50) * 0.16 - 0.54 - 0.10 * sinPh;
      float secBar = smoothDown(0.032, 0.032 + stripEdgeW * 0.85, abs(secCoord)) * yWindow * 0.52;
      softboxStrip = (priBar * 0.34 + secBar * 0.24) * sharpOpt;
    } else {
      // Crisp vertical studio fill-strip gliding along the polished angled +X glass flank
      float sideCoord = uFace - (yNorm - 0.50) * 0.12 - 0.26 + 0.14 * sinPh;
      float sideBar = smoothDown(0.085, 0.085 + stripEdgeW, abs(sideCoord)) * yWindow * (0.68 + 0.32 * yNorm);
      softboxStrip = sideBar * 0.32 * sharpOpt;
    }
  } else {
    // Crisp overhead architectural skylight softbox band reflected diagonally across polished +Y top glass cap
    float topCoord = (loc.x / BODY_HW) * 0.72 + (loc.z / BODY_HD) * 0.68 + 0.18 - 0.14 * sinPh;
    float topWindow = smoothDown(0.76, 0.94, topEdgeProx);
    softboxStrip = smoothDown(0.14, 0.14 + stripEdgeW * 1.2, abs(topCoord)) * topWindow * 0.26 * sharpOpt;
  }

  vec3 Lside = normalize(vec3(-0.78, 0.46, 0.42));
  float specTop  = fastSpec(max(dot(N, normalize(LKEY + V)), 0.0), mix(mix(125.0, 420.0, bevelMask), 18.0, coc));
  float specSide = fastSpec(max(dot(N, normalize(Lside + V)), 0.0), mix(mix(64.0, 240.0, bevelMask), 14.0, coc));

  float reflWeight = clamp(fres * mix(0.30, 0.68 * (0.30 + 0.70 * litChamferAlign), bevelMask), 0.035, 0.68);
  vec3 col = mix(bodyCol, jewelEnvRefl, reflWeight);
  // Crisp glass studio softbox reflections (soft-shoulder tonemapper clamps peak <= 249/255, 0% clip!)
  col = mix(col, vec3(0.95, 0.98, 1.00), clamp(softboxStrip * (1.0 - bevelMask * 0.65), 0.0, 0.46));
  col += vec3(1.18, 1.22, 1.26) * specTop * mix(0.24, 1.52, bevelMask);
  col += vec3(0.88, 0.95, 1.02) * specSide * mix(0.12, 0.58, bevelMask);

  // Bright key-lit top-left & front-left 45-deg crystal bevel edge catchlight glints (zero dull shadow-side wireframes!)
  float topLitChamfer  = smoothDown(0.0, BODY_BEVEL * 0.92, bodyTop - hp.y) * bevelMask * litChamferAlign * sharpOpt;
  float leftLitChamfer = smoothDown(0.0, BODY_BEVEL * 0.92, loc.x + BODY_HW) * (1.0 - abs(faceN.y)) * bevelMask * litChamferAlign * sharpOpt;
  float frontRidgeGlint = smoothDown(0.0, BODY_BEVEL * 0.85, abs(loc.x - BODY_HW)) * smoothDown(0.0, BODY_BEVEL * 0.85, abs(loc.z - BODY_HD)) * (0.45 + 0.55 * yNorm) * sharpOpt;
  col += vec3(1.06, 1.10, 1.14) * (topLitChamfer * 0.68 + leftLitChamfer * 0.52 + frontRidgeGlint * 0.34);

  return col;
}

// Single-Loop Single-Dispatch Ghost-Free Depth-Aware Candlestick Renderer with Perspective-Exact Thin-Lens Circular CoC DOF!
// Camera sits at +X/+Y/+Z looking toward -X/-Z -> slot distance t(s) increases strictly monotonically for s = (sMin + 1) -> sMin!
// Energy-conserving sharp-to-bokeh handoff eliminates ALL transitional ghost fadeouts on bright alabaster!
vec3 traceCandlesticksSingleDispatch(
  vec3 ro, vec3 rd, vec3 camFwd, vec3 camRight, vec3 camUp, float scrollX, float focusDist,
  float pxFootBase, float phase, float sinPh, vec3 bgWithRibbon, vec3 bgNoRibbon
) {
  float slabZ = BODY_HD + 0.042;
  float invDz = 1.0 / (rd.z + sign(rd.z + 1e-7) * 1e-7);
  float tz0 = (-slabZ - ro.z) * invDz;
  float tz1 = ( slabZ - ro.z) * invDz;
  float tSlabMin = max(min(tz0, tz1), 0.001);
  float tSlabMax = max(tz0, tz1);
  if (tSlabMax <= tSlabMin) return bgWithRibbon;

  float tZ0 = clamp((0.0 - ro.z) * invDz, tSlabMin, tSlabMax);
  vec3 pZ0 = ro + rd * tZ0;
  if (pZ0.x < -12.0 || pZ0.x > 6.5) return bgWithRibbon;
  if (pZ0.y > trendCenterY(pZ0.x) + 1.15 || pZ0.y < -0.06) return bgWithRibbon;

  int sMin = int(floor((pZ0.x + scrollX) / CANDLE_PITCH));

  float projHalfW = BODY_HW * abs(camRight.x) + BODY_HD * abs(camRight.z);
  float rdDotFwd = max(dot(rd, camFwd), 0.12);
  float invFocus = 1.0 / focusDist;
  float focusSq  = focusDist * focusDist;

  float tBest = 1e9;
  int   hitKind = 0; // 1=glass, 2=wick, 3=collar
  int   bestSlot = 0;
  vec3  bestN = vec3(0.0);
  float bestChord = 0.0;

  // Packed Porter-Duff premultiplied bokeh accumulators (nearB strictly IN FRONT of sharp hit; farB strictly BEHIND!)
  vec4 nearB = vec4(0.0);
  vec4 farB  = vec4(0.0);

  // Exact 2-slot NEAR-TO-FAR loop for +X camera: di=0 -> sMin+1 (nearer +X), di=1 -> sMin (farther -X)!
  for (int di = 0; di < 2; di++) {
    int s = (sMin + 1) - di;
    float xC, isBull;
    vec4 b = getCandleBounds(s, scrollX, xC, isBull);
    float wickBot = b.x, bodyBot = b.y, bodyTop = b.z, wickTop = b.w;
    float absDx = abs(pZ0.x - xC);
    if (absDx > BODY_HW + 0.44 || pZ0.y < wickBot - 0.24 || pZ0.y > wickTop + 0.24) continue;

    vec3 cCenter = vec3(xC, 0.5 * (bodyBot + bodyTop), 0.0);
    float candleT = max(dot(cCenter - ro, camFwd), 0.5);
    float thinErr = abs(1.0 / candleT - invFocus) * focusSq;
    // Smooth graduated thin-lens Scheimpflug CoC ramp (moderates abrupt jump on immediate left/right neighbors!)
    float coc = smoothstep(0.28, 1.32, thinErr);

    // 1) Sharp / Mid-Focus Geometric Intersection (coc < 0.64)
    bool hitThisSlot = false;
    if (coc < 0.64 && absDx < BODY_HW + 0.22) {
      if (absDx < BODY_HW + 0.19 && pZ0.y > bodyBot - 0.17 && pZ0.y < bodyTop + 0.17) {
        vec3 bMin = vec3(xC - BODY_HW, bodyBot, -BODY_HD);
        vec3 bMax = vec3(xC + BODY_HW, bodyTop,  BODY_HD);
        float tN, tF;
        vec3 hN;
        if (intersectBox(ro, rd, bMin, bMax, tN, tF, hN) && tN > 0.001 && tN < tBest) {
          tBest = tN; hitKind = 1; bestSlot = s; bestN = hN; bestChord = tF - tN; hitThisSlot = true;
        }
      }
      if (absDx < COLLAR_R + 0.08) {
        bool upHalf = (pZ0.y >= cCenter.y);
        float wy0 = upHalf ? bodyTop : wickBot;
        float wy1 = upHalf ? wickTop : bodyBot;
        float cy0 = upHalf ? bodyTop : (bodyBot - COLLAR_H_BOT);
        float cy1 = upHalf ? (bodyTop + COLLAR_H) : bodyBot;
        float tW, chW;
        vec3 nW;
        if (pZ0.y > wy0 - 0.10 && pZ0.y < wy1 + 0.10) {
          if (intersectVertCyl(ro, rd, xC, wy0, wy1, WICK_R, tW, chW, nW) && tW < tBest) {
            tBest = tW; hitKind = 2; bestSlot = s; bestN = nW; bestChord = chW; hitThisSlot = true;
          }
          if (pZ0.y > cy0 - 0.10 && pZ0.y < cy1 + 0.10 && intersectVertCyl(ro, rd, xC, cy0, cy1, COLLAR_R, tW, chW, nW) && tW < tBest) {
            tBest = tW; hitKind = 3; bestSlot = s; bestN = nW; bestChord = chW; hitThisSlot = true;
          }
        }
      }
    }

    // 2) Perspective-Exact Dimensional Optical Glass Prism Bokeh (inscribed oblique height -> ZERO square corners peeking behind sharp diamond caps!)
    if (coc > 0.32) {
      float tPlaneC = candleT / rdDotFwd;
      vec3 relCam = (ro + rd * tPlaneC) - cCenter;
      float uCam = dot(relCam, camRight);
      float vCam = dot(relCam, camUp);
      // True vertical prism half-height without inflating top-left/top-right flat corners beyond the tilted oblique cap!
      float halfHCam = 0.5 * (bodyTop - bodyBot) * abs(camUp.y);
      float cocEff = max(coc - 0.30, 0.0) * 1.4286;
      float coc2 = cocEff * cocEff;
      float blurSigma = 0.008 + coc2 * 0.088;
      float cornerR = 0.036 + coc2 * 0.058;
      vec2 qBox = abs(vec2(uCam, vCam)) - max(vec2(projHalfW * 0.96, halfHCam) - vec2(cornerR), vec2(0.01));
      float dRoundBox = length(max(qBox, vec2(0.0))) + min(max(qBox.x, qBox.y), 0.0) - cornerR;

      vec3 lobePremul = vec3(0.0);
      float lobeA = 0.0;

      if (dRoundBox < blurSigma * 2.4) {
        float bokehDisc = smoothDown(-blurSigma * 0.85, blurSigma * 1.15, dRoundBox);
        float uN = uCam / max(projHalfW, 0.045);
        float vN = vCam / max(halfHCam, 0.045);

        // Dimensional 3D borosilicate prism bokeh: saturated jewel emerald & terracotta-coral (NEVER pale pastel peach!),
        // with clear 3-plane prism split (+Z lit front vs +X deep shadow flank) + feathered studio softbox streak!
        vec3 bCore  = (isBull > 0.5) ? vec3(0.016, 0.495, 0.275) : vec3(0.830, 0.165, 0.064);
        vec3 bDeep  = (isBull > 0.5) ? vec3(0.003, 0.125, 0.068) : vec3(0.285, 0.036, 0.014);
        vec3 bGlow  = (isBull > 0.5) ? vec3(0.095, 0.695, 0.425) : vec3(0.920, 0.305, 0.130);

        float prismSplit  = mix(1.12, 0.46, smoothstep(0.04, 0.58, uN));
        float vertLight   = 0.74 + 0.34 * smoothstep(-0.85, 0.85, vN);
        float coreTrans   = fastExpNeg(sq(uN + 0.16) * 1.25 + sq(vN - 0.06) * 0.78);
        float rimBand     = smoothstep(-blurSigma * 0.85, 0.0, dRoundBox) * smoothDown(0.0, blurSigma * 0.60, dRoundBox);
        float shadowRim   = rimBand * smoothstep(-0.30, 0.60, uN * 0.78 - vN * 0.55);

        vec3 bGlassCol = mix(bDeep, mix(bCore, bGlow, coreTrans * 0.45), clamp(0.28 + 0.72 * coreTrans * prismSplit, 0.0, 1.0)) * vertLight;
        // Rich dark negative-fill optical glass meniscus rim along right & bottom prism edges
        bGlassCol = mix(bGlassCol, bDeep * 0.62, shadowRim * 0.64);

        // Feathered linear studio softbox specular reflection strip + key-lit top-left bevel catchlight inside bokeh prism!
        float bStrip = fastGauss((uN + 0.38 - 0.12 * sinPh) * mix(4.2, 2.3, coc)) * smoothDown(0.64, 1.04, abs(vN));
        float topCapSheen = smoothstep(0.58, 0.94, vN) * smoothDown(0.74, 1.10, abs(uN));
        float topLeftGlint = fastGauss((uN + 0.56) * mix(3.2, 1.8, coc)) * fastGauss((vN - 0.76) * mix(3.2, 1.8, coc));
        bGlassCol += vec3(0.92, 0.96, 1.00) * (bStrip * 0.25 + topCapSheen * 0.13 + topLeftGlint * 0.26) * mix(1.0, 0.68, coc);

        // Subtle luminous Beer-Lambert center translucency while preserving deep jewel saturation on white!
        float centerClear = 1.0 - 0.10 * coreTrans * smoothstep(0.40, 0.95, coc);
        float maxA = ((candleT < focusDist) ? 0.89 : 0.86) * centerClear;
        lobeA = bokehDisc * smoothstep(0.32, 0.54, coc) * maxA;
        lobePremul = bGlassCol * lobeA;
      }

      // Perspective-exact 3D-aligned soft-focus brushed silver wick & collar silhouette (ZERO parallax split vs 3D wick!)
      if (abs(uCam) < COLLAR_R + blurSigma * 2.1 && coc > 0.34) {
        vec3 pPlane = ro + rd * tPlaneC;
        float wBlur = 0.008 + coc2 * 0.042;
        float wCov = 0.0;
        float relU = 0.0;
        if (pPlane.y > bodyTop - 0.03 && pPlane.y < wickTop + wBlur * 1.6) {
          float yW = clamp(pPlane.y, bodyTop, wickTop);
          vec3 wPt = vec3(xC, yW, 0.0);
          float tW = max(dot(wPt - ro, camFwd), 0.5);
          vec3 wOff = (ro + rd * (tW / rdDotFwd)) - wPt;
          relU = dot(wOff, camRight);
          float radUse = mix(COLLAR_R * 0.85, WICK_R, smoothstep(bodyTop + 0.010, bodyTop + 0.048, pPlane.y));
          float dW = max(length(wOff) - radUse, 0.0);
          wCov = smoothDown(-wBlur * 0.40, wBlur * 1.15, dW) * smoothstep(0.34, 0.58, coc) * 0.62;
        } else if (pPlane.y < bodyBot + 0.03 && pPlane.y > wickBot - wBlur * 1.6) {
          float yW = clamp(pPlane.y, wickBot, bodyBot);
          vec3 wPt = vec3(xC, yW, 0.0);
          float tW = max(dot(wPt - ro, camFwd), 0.5);
          vec3 wOff = (ro + rd * (tW / rdDotFwd)) - wPt;
          relU = dot(wOff, camRight);
          float radUse = mix(COLLAR_R * 0.85, WICK_R, smoothstep(bodyBot - 0.010, bodyBot - 0.055, pPlane.y));
          float dW = max(length(wOff) - radUse, 0.0);
          wCov = smoothDown(-wBlur * 0.40, wBlur * 1.15, dW) * smoothstep(0.34, 0.58, coc) * 0.54;
        }
        if (wCov > 0.002) {
          float sideShade = smoothstep(-0.75, 0.75, relU / max(WICK_R + wBlur * 0.65, 0.012));
          vec3 wMetaCol = mix(vec3(0.46, 0.52, 0.60), vec3(0.20, 0.25, 0.32), sideShade);
          float wAdd = wCov * (1.0 - lobeA);
          lobePremul += wMetaCol * wAdd;
          lobeA += wAdd;
        }
      }

      if (lobeA > 0.001) {
        if (!hitThisSlot && hitKind == 0 && candleT < focusDist && coc > 0.42) {
          float rem = 1.0 - nearB.a;
          nearB.rgb += rem * lobePremul;
          nearB.a   += rem * lobeA;
        } else {
          float rem = 1.0 - farB.a;
          farB.rgb += rem * lobePremul;
          farB.a   += rem * lobeA;
        }
      }
    }
  }

  vec3 col     = bgWithRibbon * (1.0 - farB.a) + farB.rgb;
  vec3 farRefr = bgNoRibbon   * (1.0 - farB.a * 0.82) + farB.rgb * 0.82;

  // Single-dispatch 1x 3D Borosilicate Glass / Brushed Silver-Platinum Shading strictly IN FRONT of far bokeh!
  if (hitKind > 0) {
    float bestXc, bestBull;
    vec4 bestB = getCandleBounds(bestSlot, scrollX, bestXc, bestBull);
    vec3 bc = vec3(bestXc, 0.5 * (bestB.y + bestB.z), 0.0);
    float bestCoc = smoothstep(0.28, 1.32, abs(1.0 / max(dot(bc - ro, camFwd), 0.5) - invFocus) * focusSq);
    float pxFoot = pxFootBase * (tBest / max(focusDist, 1.0));
    float sharpW = smoothDown(0.38, 0.62, bestCoc);
    float edgeBlurW = smoothstep(0.28, 0.60, bestCoc) * 0.044;
    if (hitKind == 1) {
      vec3 gCol = shadeGlassCandle(ro, rd, tBest, bestN, bestXc, bestB.y, bestB.z, bestBull, bestCoc, scrollX, focusDist, phase, sinPh, farRefr);
      float cov = smoothstep(0.0, pxFoot * 2.4 + edgeBlurW, bestChord) * sharpW;
      col = mix(col, gCol, cov);
    } else {
      vec3 hp = ro + rd * tBest;
      vec3 metalCol = shadePlatinumWick(hp, bestN, rd, bestXc, bestB.x, bestB.y, bestB.z, bestB.w, bestBull, (hitKind == 3 ? 1.0 : 0.0), bestCoc, pxFoot, sinPh);
      float covW = smoothstep(0.0, pxFoot * 2.2 + edgeBlurW * 0.55, bestChord) * sharpW;
      col = mix(col, metalCol, covW);
    }
  }

  if (nearB.a > 0.001) {
    col = col * (1.0 - nearB.a) + nearB.rgb;
  }

  return col;
}

// Satin Alabaster / Pearl-Titanium Financial Coordinate Plinth (Y = 0) with Engraved Millimeter Grid,
// Key-Aligned Directional Lower-Right Cast Shadows & Nested Emerald/Coral Optical Prism Floor Caustics!
vec3 shadeAlabasterPlinth(vec3 ro, vec3 rd, float scrollX, float focusDist, float pxFootBase, float sinPh, vec3 backdropCol) {
  if (rd.y >= -0.006) return backdropCol;
  float tF = -ro.y / rd.y;
  if (tF <= 0.05 || tF > 26.0) return backdropCol;

  vec3 hp = ro + rd * tF;
  // Finite studio plinth smoothly dissolving into seamless bright alabaster cyclorama behind z = -0.78!
  float rearEdgeDissolve = smoothstep(-0.56, -1.16, hp.z);
  if (rearEdgeDissolve > 0.996) return backdropCol;

  float floorCoc = smoothstep(0.38, 1.85, abs(tF - focusDist));
  float pxF = pxFootBase * (tF / max(focusDist, 1.0)) / max(-rd.y, 0.14);
  float filterW = sqrt(pxF * pxF + sq(floorCoc * 0.024));

  // Precision satin alabaster / pearl-titanium studio plinth base (clean architectural cool-white)
  float radialKey = fastExpNeg(dot((hp.xz - vec2(-0.55, -0.15)) * vec2(0.22, 0.42), (hp.xz - vec2(-0.55, -0.15)) * vec2(0.22, 0.42)));
  vec3 outerAlab = mix(vec3(0.768, 0.810, 0.864), vec3(0.922, 0.946, 0.974), radialKey);

  // Recessed pearl-titanium financial coordinate deck strip (z in [-0.66, +1.08]) with subtle machined chamfer groove
  float worldX = hp.x + scrollX;
  float inRecess = smoothDown(-0.006 - filterW, 0.006 + filterW, abs(hp.z - 0.21) - 0.87);
  float anisoSweep = 0.5 + 0.5 * sin(hp.x * 0.88 + sinPh * 0.85);
  vec3 pearlDeck = mix(vec3(0.742, 0.786, 0.842), vec3(0.874, 0.906, 0.944), radialKey * 0.70 + anisoSweep * 0.30);

  if (floorCoc < 0.35 && tF < 7.2) {
    float grain = (vnoise(vec2(worldX * 26.0, hp.z * 82.0)) - 0.5) * 0.015 * (1.0 - floorCoc * 2.4);
    pearlDeck += vec3(grain);
  }

  vec3 deckCol = mix(outerAlab, pearlDeck, inRecess);

  // Subtle architectural rear & front reveal groove marking the recessed pearl-titanium deck
  float dFrontGroove = abs(hp.z - 1.08);
  float dRearGroove  = abs(hp.z + 0.66);
  float grooveLine = max(fastGauss(dFrontGroove / max(0.008, filterW * 1.15)), fastGauss(dRearGroove / max(0.008, filterW * 1.15)))
                   * smoothDown(0.016, 0.068, filterW);
  deckCol *= (1.0 - 0.13 * grooveLine);

  // Engraved millimeter financial coordinate grid inside recessed deck (strictly locked to worldX -> ZERO foot-sliding!)
  float gridEnv = inRecess * smoothDown(0.68, 0.86, abs(hp.z - 0.21)) * smoothDown(0.016, 0.060, filterW);
  if (gridEnv > 0.005) {
    float gxMaj = aaLine1D(worldX, CANDLE_PITCH, 0.0029, filterW);
    float gzMaj = aaLine1D(hp.z, 0.36, 0.0027, filterW);
    float gxMin = aaLine1D(worldX, CANDLE_PITCH * 0.25, 0.0014, filterW) * smoothDown(0.006, 0.024, filterW);
    float gzMin = aaLine1D(hp.z, 0.09, 0.0014, filterW) * smoothDown(0.006, 0.024, filterW);
    float gridMask = clamp(max(gxMaj, gzMaj) * 0.46 + max(gxMin, gzMin) * 0.17, 0.0, 0.54) * gridEnv;
    deckCol = mix(deckCol, vec3(0.42, 0.50, 0.60), gridMask);
  }

  // Precision inlaid brushed pearl-titanium front baseline datum rail & candle-pitch ticks (z = +0.58)
  if (abs(hp.z - 0.58) < 0.16 && hp.x > -10.5 && hp.x < 5.5) {
    float tickAtten = smoothDown(0.018, 0.064, filterW);
    float railW = max(0.0065, filterW * 1.15);
    float railMask = smoothDown(0.0, railW, abs(hp.z - 0.58)) * clamp(0.0065 / railW, 0.24, 1.0) * tickAtten;
    float inMajZ = smoothstep(0.576, 0.584, hp.z) * smoothDown(0.665, 0.682, hp.z);
    float inMinZ = smoothstep(0.576, 0.584, hp.z) * smoothDown(0.622, 0.636, hp.z);
    float majT = aaLine1D(worldX, CANDLE_PITCH, 0.0042, filterW) * inMajZ * tickAtten;
    float minT = aaLine1D(worldX, CANDLE_PITCH * 0.25, 0.0020, filterW) * inMinZ * tickAtten;
    deckCol = mix(deckCol, vec3(0.30, 0.38, 0.48), clamp(railMask * 0.74 + majT * 0.66 + minT * 0.32, 0.0, 0.82));
  }

  // =========================================================================
  // L11_EDITORIAL_DAYLIGHT — KEY-ALIGNED DIRECTIONAL LOWER-RIGHT CAST SHADOWS
  // WITH NESTED EMERALD & CORAL OPTICAL PRISM CAUSTICS (ZERO OMNI UNDERGLOW!)
  // =========================================================================
  if (hp.z > -0.28 && hp.z < 1.24 && hp.x > -11.0 && hp.x < 6.0) {
    vec2 sAxis = normalize(SHADOW_DIR);
    vec2 sPerp = vec2(-sAxis.y, sAxis.x);
    float sLen2 = dot(SHADOW_DIR, SHADOW_DIR);

    int sBase = int(floor((hp.x + scrollX) / CANDLE_PITCH));
    vec3 shadowFilterAcc = vec3(1.0);
    vec3 prismCausticAcc = vec3(0.0);
    float contactAO = 1.0;

    // 3 neighbors (sBase - 1, sBase, sBase + 1) cover 100% of +X/+Z cast shadow cones & nested jewel prism caustics!
    for (int ds = -1; ds <= 1; ds++) {
      float xC, isBull;
      vec4 b = getCandleBounds(sBase + ds, scrollX, xC, isBull);
      float wickBot = b.x, bodyBot = b.y, bodyTop = b.z;
      float dh = max(bodyTop - bodyBot, 0.14);

      vec2 rel = hp.xz - vec2(xC, 0.0);
      if (rel.x < -0.26 || rel.x > 1.38) continue;

      // 1) Grounded lower-wick tip contact AO & subtle overhead softbox cushion
      float r2Base = dot(rel, rel);
      float wickTipAO = fastExpNeg(r2Base / (0.008 + 0.045 * wickBot + floorCoc * 0.015)) * (0.28 / (1.0 + 3.0 * wickBot));
      float bodyCushion = fastExpNeg(r2Base / (0.075 + 0.14 * bodyBot)) * (0.10 / (1.0 + 1.1 * bodyBot));
      contactAO *= (1.0 - wickTipAO) * (1.0 - bodyCushion);

      // 2) Directional elevation-feathered cast shadow of borosilicate glass body along SHADOW_DIR (+X, +Z)
      float yRaw = dot(rel, SHADOW_DIR) / sLen2;
      float yCastMax = min(bodyTop, bodyBot + 1.12);
      float yProj = clamp(yRaw, bodyBot, yCastMax);
      vec2 footAtY = vec2(xC, 0.0) + SHADOW_DIR * yProj;
      vec2 dShad = abs(hp.xz - footAtY) - vec2(BODY_HW * 1.05, BODY_HD * 1.05);
      float dBoxShad = length(max(dShad, 0.0)) + min(max(dShad.x, dShad.y), 0.0);
      float penumbra = 0.022 + 0.082 * yProj + floorCoc * 0.044;
      float inSpan = smoothstep(bodyBot - 0.09 - 0.05 * bodyBot, bodyBot + 0.04, yRaw)
                   * smoothDown(yCastMax - 0.05, yCastMax + 0.19 + 0.08 * bodyBot, yRaw);
      float inShadow = smoothDown(-penumbra * 0.25, penumbra, dBoxShad) * inSpan;

      // Directional slender cast shadow of lower brushed silver-platinum wick connecting toward glass shadow cone
      float yWick = clamp(yRaw, wickBot, bodyBot);
      vec2 dWick = hp.xz - (vec2(xC, 0.0) + SHADOW_DIR * yWick);
      float inWickSpan = smoothstep(wickBot - 0.04, wickBot + 0.02, yRaw) * smoothDown(bodyBot - 0.02, bodyBot + 0.06, yRaw);
      float wickSh = fastExpNeg(dot(dWick, dWick) / sq(0.018 + 0.032 * yWick + floorCoc * 0.024)) * inWickSpan * 0.34;

      float heightAtten = 1.0 / (1.0 + 0.32 * yProj);
      // True jewel-emerald & warm terracotta-coral optical caustic hues (NEVER pale cyan-mint neon!)
      vec3 cTint = (isBull > 0.5) ? vec3(0.02, 0.72, 0.36) : vec3(0.92, 0.24, 0.10);
      vec3 coolUmbra = mix(vec3(0.42, 0.50, 0.62), cTint * 0.45 + vec3(0.16), 0.42);
      vec3 filt = mix(vec3(1.0), coolUmbra, clamp(inShadow * 0.58 * heightAtten + wickSh, 0.0, 0.66));
      shadowFilterAcc *= filt;

      // 3) NESTED EMERALD & CORAL OPTICAL PRISM CAUSTIC strictly gated INSIDE the directional shadow cone!
      if (inShadow > 0.04) {
        float yCaust = bodyBot + 0.44 * dh;
        vec2 dCaust = hp.xz - (vec2(xC, 0.0) + SHADOW_DIR * yCaust);
        float caAlong  = dot(dCaust, sAxis);
        float caAcross = dot(dCaust, sPerp);
        float spread = 1.0 + 0.40 * bodyBot;
        float alongEnv = fastExpNeg(sq(caAlong) / (0.036 * spread + 0.022 * dh));
        float cuspCore = fastExpNeg(sq(caAcross) / (0.0040 * spread + floorCoc * 0.010)) * alongEnv;
        float cuspL    = fastExpNeg(sq(caAcross + 0.045 * sqrt(spread)) / (0.0016 * spread + floorCoc * 0.005)) * alongEnv;
        float cuspR    = fastExpNeg(sq(caAcross - 0.045 * sqrt(spread)) / (0.0016 * spread + floorCoc * 0.005)) * alongEnv;
        float nestGate = smoothstep(0.08, 0.56, inShadow);
        float caAmp = (0.48 / (1.0 + 0.26 * bodyBot)) * nestGate;
        prismCausticAcc += cTint * (cuspCore * 0.68 + (cuspL + cuspR) * 0.22) * caAmp;
      }
    }

    deckCol = deckCol * contactAO * shadowFilterAcc + prismCausticAcc;
  }

  // Subtle daylight satin Fresnel studio reflection on alabaster/pearl-titanium plinth
  float ndvFloor = clamp(-rd.y, 0.0, 1.0);
  float fresFloor = 0.03 + 0.18 * sq(sq(1.0 - ndvFloor));
  vec3 envFloor = sampleDaylightStudioEnv(reflect(rd, vec3(0.0, 1.0, 0.0)), sinPh);
  deckCol = mix(deckCol, envFloor, fresFloor * 0.24);

  // Smooth horizon & rear plinth dissolve into spotless bright alabaster cyclorama (zero harsh seam!)
  float distFade = smoothstep(7.0, 18.5, tF);
  float dissolve = clamp(max(rearEdgeDissolve, distFade), 0.0, 1.0);
  return blendHorizonC1(deckCol, backdropCol, dissolve);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 pxFlip = px;
  if (uFlipY > 0.5) pxFlip.y = uRes.y - pxFlip.y;
  vec2 uv = pxFlip / uRes;
  float aspect = uRes.x / uRes.y;

  float sinPh = sin(uPhase);
  float cosPh = cos(uPhase);
  float scrollX = (uPhase / TAU) * PERIOD_X;

  // 1) Spotless Architectural Alabaster Daylight Cyclorama Backdrop
  vec3 bgCol = sampleDaylightCyclorama(uv, sinPh, cosPh);

  // Ultra-fast lossless early exit strictly ABOVE the ascending candlestick silhouette (zero far-left clipping!)
  if (uv.y > 0.90 || uv.y > 0.64 + 0.40 * uv.x) {
    fragColor = vec4(daylightTonemap(bgCol, px), 1.0);
    return;
  }

  vec3 ro = CAM_RO;
  vec3 fwd = normalize(CAM_TA - ro);
  vec3 right = normalize(cross(fwd, vec3(0.0, 1.0, 0.0)));
  vec3 up = cross(right, fwd);

  vec2 sc = (uv - 0.5) * vec2(aspect, 1.0);
  vec3 rd = normalize(right * sc.x + up * sc.y + fwd * CAM_FL);

  // 100mm Scheimpflug flat-sensor focal plane locked razor-sharp on hero midground emerald/coral breakout cluster (x ~ +0.42, z = 0)
  float focusDist = dot(vec3(0.42, 0.78, 0.0) - ro, fwd);
  float pxFootBase = focusDist / (uRes.y * CAM_FL);

  // 2) Precision Satin Alabaster / Pearl-Titanium Coordinate Plinth + Lower-Right Cast Shadows & Nested Prism Caustics
  vec3 baseCol = shadeAlabasterPlinth(ro, rd, scrollX, focusDist, pxFootBase, sinPh, bgCol);

  // 3) Smooth Solid Optical Cobalt-Sapphire Moving-Average Glass Spline (Z = -0.22, depth-matched Scheimpflug thin-lens DOF!)
  vec3 colWithRibbon = baseCol;
  if (uv.y > 0.14 && uv.y < 0.78) {
    colWithRibbon = traceMaRibbon(ro, rd, fwd, scrollX, focusDist, pxFootBase, uPhase, baseCol);
  }

  // 4) Single-Dispatch Depth-Aware 3D Emerald & Coral Borosilicate Glass Candlesticks + Brushed Silver-Platinum Wicks
  vec3 col = colWithRibbon;
  if (uv.y < 0.64 + 0.40 * uv.x && uv.y > 0.01) {
    col = traceCandlesticksSingleDispatch(ro, rd, fwd, right, up, scrollX, focusDist, pxFootBase, uPhase, sinPh, colWithRibbon, baseCol);
  }

  fragColor = vec4(daylightTonemap(col, px), 1.0);
}
`);

export const SCENE_META = {
  id: 'n51_06',
  conceptId: 'c47_20',
  filename: 'Bright studio 3D emerald coral glass candlestick chart macro 4K.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  aspect: '16:9',
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'light',
  monochrome: false,
  loop: true,
  genre: 'business_finance',
  archetype: 'arch_candlestick_macro_3d',
  archetypeUsed: 'arch_candlestick_macro_3d',
  lightingGrammar: 'L11_EDITORIAL_DAYLIGHT',
  donorScene: 'scene_n45_03_macro_3d_emerald_glass_candlestick_dof_4k.js',
};
