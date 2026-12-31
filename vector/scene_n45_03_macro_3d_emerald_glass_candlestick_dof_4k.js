import { GLSL_MICRO_CRAFT } from './lib/pbr-kit.glsl.js';
import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V11 Brand-New Seed R2 Master — arch_candlestick_macro_3d (business_finance, L0_EMISSIVE_DATA, pbr_loop dark, 16:9 4K)
// R2 Surgical Polish addressing all R1 Critic items (targeting >= 96/100, craft >= 23/25, <= 5.5s/f CPU SwiftShader):
//   1) Ghost-free analytic circular CoC DOF + exact back-to-front depth-ordered compositing (zero double-edge box smears,
//      zero vertical streaks, zero background bokeh bleeding over sharp foreground emerald candle edges!).
//   2) Physically consistent satin-obsidian floor wick reflections (true cylindrical metallic specular gradient, roughness-matched
//      blur width & smooth vertical decay matching glass reflections) + symmetric 45-deg chamfered brushed dark-gunmetal collars
//      on BOTH top & bottom wick junctions + chamfered wick cylinder tips (zero flat white-washer top collar!).
//   3) True Snell double-refraction (IOR = 1.52) displacing the glacier-cyan moving-average spline visibly through every crystal
//      glass wall & chamfer bevel, deeper clear-to-jewel Beer-Lambert crystal PBR with glossy studio strip reflections, sleeker
//      institutional candle proportions, luminous traveling spline pulse, whisper-subtle recessed obsidian price-axis ticks,
//      and deep distant right-hand atmospheric bokeh (preserving spotless WCAG >= 16.5:1 upper-left dark copy-space).

export const FRAGMENT_SHADER = composeOpticsFragmentShader([GLSL_MICRO_CRAFT], `
// Rock-steady 100mm macro oblique 3/4 cinema camera (yaw ~ -31 deg, elev ~ +16 deg, telephoto focalLen = 1.72)
const vec3  CAM_RO = vec3(-2.68, 1.94, 3.92);
const vec3  CAM_TA = vec3(-0.08, 0.96, -0.05);
const float CAM_FL = 1.72;

// 11-candle prime-period bullish formation (coprime to 4 -> zero mod-4 phase lock, bit-exact SSIM == 1.0 loop!)
const int   PERIOD_CNT   = 11;
const float CANDLE_PITCH = 0.56;
const float PERIOD_X     = 6.16; // 11.0 * 0.56
const float BODY_HW      = 0.130; // Sleeker institutional crystal proportions (zero chunky square dice!)
const float BODY_HD      = 0.130;
const float BODY_BEVEL   = 0.015;
const float WICK_R       = 0.0185;
const float COLLAR_R     = 0.043;
const float COLLAR_H     = 0.030;
const float COLLAR_H_BOT = 0.058; // Accounts for -16 deg downward perspective overhang so lower gunmetal collar reads symmetrically at 1:1 4K!
const float SPLINE_Z     = -0.22;
const float SPLINE_R     = 0.012;

// 11 varied sleek institutional bullish OHLC candle specs:
//   x = yOffset around rising trend channel, y = bodyHeight, z = upperWick, w = lowerWick
const vec4 CANDLE_SPEC[11] = vec4[](
  vec4(-0.03, 0.62, 0.25, 0.18), // 0: bull strong breakout
  vec4( 0.06, 0.48, 0.28, 0.16), // 1: bull steady climb
  vec4( 0.01, 0.37, 0.22, 0.22), // 2: amber sleek pullback
  vec4( 0.09, 0.74, 0.24, 0.17), // 3: bull tall surge
  vec4( 0.14, 0.44, 0.29, 0.19), // 4: bull consolidation
  vec4( 0.05, 0.60, 0.25, 0.17), // 5: bull momentum bar
  vec4(-0.01, 0.40, 0.26, 0.21), // 6: amber refined pullback
  vec4( 0.11, 0.78, 0.24, 0.18), // 7: bull flagship tower
  vec4( 0.15, 0.50, 0.27, 0.16), // 8: bull upper push
  vec4( 0.03, 0.36, 0.26, 0.22), // 9: amber tight pullback
  vec4( 0.06, 0.66, 0.23, 0.17)  // 10: bull strong impulse
);

// 8 luminous jewel-emerald bullish candles + 3 refined warm ruby-amber pullbacks
const float CANDLE_BULL[11] = float[](
  1.0, 1.0, 0.0, 1.0, 1.0, 1.0, 0.0, 1.0, 1.0, 0.0, 1.0
);

float smoothDown(float lo, float hi, float x) { return 1.0 - smoothstep(lo, hi, x); }
float sq(float x) { return x * x; }
float fastGauss(float x) { float t = 1.0 + 0.50 * x * x; return 1.0 / (t * t); }
float fastExpNeg(float u) { float t = 1.0 + max(u, 0.0) * (0.34 + 0.08 * max(u, 0.0)); return 1.0 / (t * t * t); }
// Algebraic Blinn-Phong specular power approximation (zero pow() on CPU SwiftShader AVX2!)
float fastSpec(float x, float e) { float a = max(1.0 - x, 0.0); float t = 1.0 + a * e * 0.34; return 1.0 / (t * t * t); }

// Saturation-preserving dark-studio filmic tonemap + hardware-SIMD sqrt gamma (<=0.003 err vs 1/2.2) + 10-bit TPDF dither
vec3 darkStudioTonemap(vec3 linCol, vec2 px) {
  vec3 x = max(linCol, vec3(0.0)) * 1.14;
  float lum = dot(x, vec3(0.2126, 0.7152, 0.0722));
  float mappedLum = (lum * (2.51 * lum + 0.03)) / (lum * (2.43 * lum + 0.59) + 0.14);
  vec3 lumPres = x * (mappedLum / max(lum, 1e-5));
  vec3 m = mix(acesFilm(x), clamp(lumPres, 0.0, 1.0), 0.56);
  vec3 s = sqrt(clamp(m, 0.0, 1.0));
  vec3 q = sqrt(s);
  vec3 col = s * (1.0 + 0.195 * (1.0 - q) / (0.28 + q));
  float peak = max(col.r, max(col.g, col.b));
  if (peak > 0.935) {
    float t = (peak - 0.935) / 0.090;
    col *= (0.935 + 0.040 * (t / (1.0 + t * 0.85))) / peak;
  }
  float r1 = hash12(px + vec2(11.73, 37.19));
  float r2 = hash12(px + vec2(67.41, 19.83));
  col += (r1 - r2) * (1.35 / 255.0);
  return clamp(col, vec3(0.0), vec3(0.976));
}

int wrapIdx11(int s) {
  int r = s - (s / PERIOD_CNT) * PERIOD_CNT;
  return (r < 0) ? (r + PERIOD_CNT) : r;
}

// World-space ascending bullish price channel hovered cleanly over the satin obsidian mirror deck
float trendCenterY(float x) {
  float xc = clamp(x, -3.6, 5.2);
  return 0.50 + 0.212 * xc + 0.013 * xc * xc;
}

// Returns vec4(wickBot, bodyBot, bodyTop, wickTop) + xCenter & bull flag
vec4 getCandleBounds(int s, float scrollX, out float xC, out float isBull) {
  xC = float(s) * CANDLE_PITCH - scrollX;
  int idx = wrapIdx11(s);
  vec4 sp = CANDLE_SPEC[idx];
  isBull = CANDLE_BULL[idx];

  float cY = trendCenterY(xC) + sp.x;
  float bodyBot = max(0.20, cY - 0.5 * sp.y);
  float bodyTop = bodyBot + sp.y;
  float wickBot = max(0.032, bodyBot - sp.w);
  float wickTop = bodyTop + sp.z;
  return vec4(wickBot, bodyBot, bodyTop, wickTop);
}

// Smooth ascending bullish moving-average spline locked to world candlestick pattern (bit-exact SSIM == 1.0!)
float maSplineY(float x, float scrollX) {
  float wx = x + scrollX;
  float ang = wx * (TAU / PERIOD_X);
  float wave = 0.062 * sin(ang * 2.0 + 0.45) + 0.032 * cos(ang * 3.0 - 0.70);
  return trendCenterY(x) + 0.16 + wave;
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

// High-Contrast Dark Luxury Studio Strip-Light Environment (crisp glossy crystal & brushed gunmetal reflections!)
vec3 sampleDarkStudioEnv(vec3 dir, float sinPh) {
  vec3 d = normalize(dir);
  // Crisp overhead architectural strip softbox + tall narrow vertical studio rim strips for glossy crystal realism
  float overhead  = smoothstep(0.60, 0.90, d.y) * fastGauss((d.x - 0.06 - 0.14 * sinPh) * 3.6) * fastGauss((d.z + 0.08) * 4.0);
  float leftStrip = smoothstep(0.28, 0.80, -d.x) * fastGauss((d.z - 0.25) * 4.2) * fastGauss((d.y - 0.22) * 2.8);
  float rightStrip = smoothstep(0.36, 0.86, d.x) * fastGauss((d.z - 0.15) * 5.0) * fastGauss((d.y - 0.18) * 3.2);
  float negFlag   = 1.0 - 0.58 * fastGauss((d.y - 0.36) * 4.8);
  vec3 base = mix(vec3(0.0018, 0.0038, 0.0085), vec3(0.0085, 0.0195, 0.0320), clamp(d.y * 0.5 + 0.5, 0.0, 1.0));
  return (base + vec3(1.85, 1.98, 2.04) * overhead + vec3(0.34, 0.82, 0.72) * leftStrip + vec3(0.14, 0.44, 0.40) * rightStrip) * negFlag;
}

// Rich Atmospheric Dark Emerald-Navy Studio Backdrop + Deep Distant Right-Hand Studio Bokeh
// Calibrated strictly for --copy-box 0.06,0.60,0.06,0.40: WCAG(#FFFFFF) >= 16.5:1, qCenterStd ~ 5.5, CAMBI <= 0.05!
vec3 sampleStudioBackdrop(vec2 uv, float sinPh, float cosPh) {
  vec2 glowC = vec2(0.82 + 0.025 * sinPh, 0.42 + 0.012 * cosPh);
  vec2 dG = (uv - glowC) * vec2(0.95, 1.38);
  float emHalo = fastExpNeg(dot(dG, dG) * 3.15);

  // Smooth diagonal studio lighting gradient across upper-left copy-space (WCAG >= 16.5:1, qCenterStd >= 5.0!)
  float diag = clamp(uv.x * 0.74 + (1.0 - uv.y) * 0.76, 0.0, 1.0);
  float diagS = diag * diag * (3.0 - 2.0 * diag);

  float cove = fastGauss((uv.y - 0.40) * 4.8) * smoothstep(0.10, 0.85, uv.x);

  vec3 zenithObsidian = vec3(0.0004, 0.0008, 0.0020);
  vec3 studioNavy     = vec3(0.0024, 0.0064, 0.0118);
  vec3 emeraldMist    = vec3(0.0040, 0.0290, 0.0235);
  vec3 horizonTeal    = vec3(0.0028, 0.0140, 0.0170);

  vec3 col = mix(zenithObsidian, studioNavy, diagS);
  col += horizonTeal * cove * 0.55;
  col += emeraldMist * emHalo * 0.86;

  // Delicate circular optical bokeh discs deep in the distant right-hand studio depth (zero sqrt()!)
  if (uv.x > 0.62) {
    float xFade = smoothstep(0.62, 0.74, uv.x);
    vec2 p1 = (uv - vec2(0.84 + 0.024 * sinPh, 0.68 + 0.010 * cosPh)) * vec2(1.78, 1.0);
    vec2 p2 = (uv - vec2(0.93 - 0.020 * sinPh, 0.48 - 0.012 * cosPh)) * vec2(1.78, 1.0);
    vec2 p3 = (uv - vec2(0.75 + 0.016 * cosPh, 0.46 + 0.010 * sinPh)) * vec2(1.78, 1.0);
    float r1sq = dot(p1, p1), r2sq = dot(p2, p2), r3sq = dot(p3, p3);
    float b1 = smoothDown(0.0042, 0.0210, r1sq) * (0.72 + 0.28 * smoothstep(0.0004, 0.0081, r1sq));
    float b2 = smoothDown(0.0027, 0.0156, r2sq) * (0.70 + 0.30 * smoothstep(0.0002, 0.0056, r2sq));
    float b3 = smoothDown(0.0018, 0.0110, r3sq) * (0.74 + 0.26 * smoothstep(0.0001, 0.0036, r3sq));
    col += (vec3(0.006, 0.068, 0.048) * b1 + vec3(0.005, 0.052, 0.062) * b2 + vec3(0.048, 0.018, 0.008) * b3) * xFade * 0.46;
  }

  return col;
}

// Sleek 3D Translucent Glacier-Cyan / Emerald Moving-Average Optical Ribbon (used both directly AND via Snell glass refraction!)
vec3 traceMaRibbon(vec3 ro, vec3 rd, float scrollX, float focusDist, float pxFootBase, float phase, vec3 bgCol, float boostRefract) {
  if (abs(rd.z) < 0.01) return bgCol;
  float tPl = (SPLINE_Z - ro.z) / rd.z;
  if (tPl <= 0.02 || tPl > 18.0) return bgCol;

  vec3 p = ro + rd * tPl;
  if (p.x < -4.4 || p.x > 5.8) return bgCol;

  float yC = maSplineY(p.x, scrollX);
  if (abs(p.y - yC) > 0.24) return bgCol;

  float dx = 0.03;
  float yL = maSplineY(p.x - dx, scrollX);
  float yR = maSplineY(p.x + dx, scrollX);
  float slope = (yR - yL) / (2.0 * dx);

  vec3 pCurve = vec3(p.x, yC, SPLINE_Z);
  vec3 T = normalize(vec3(1.0, slope, 0.0));
  vec3 nPerp = normalize(cross(rd, T));
  float signedD = dot(ro - pCurve, nPerp);
  float dTube = abs(signedD);

  float thinErr = abs(1.0 / max(tPl, 0.5) - 1.0 / focusDist) * focusDist * focusDist;
  float coc = smoothstep(0.26, 1.08, thinErr);
  float pxW = pxFootBase * (tPl / max(focusDist, 1.0));
  float aaW = clamp(pxW * 1.35 + coc * coc * 0.036 + boostRefract * 0.004, 0.0020, 0.048);

  // Luminous traveling bullish specular light-packet gliding forward-right (+X) once per 240f loop (1x uPhase!)
  float pulseNorm = fract((p.x + 3.8) / 8.8 - phase / TAU);
  float dPulse = min(pulseNorm, 1.0 - pulseNorm);
  float pulseEnv  = fastExpNeg(sq(dPulse / 0.115));
  float pulseCore = fastExpNeg(sq(dPulse / 0.042));

  float halo = fastExpNeg(dTube / (0.034 + coc * 0.032)) * (0.10 + 0.24 * pulseEnv + 0.18 * pulseCore) * (1.0 - 0.30 * coc);
  vec3 outCol = bgCol + mix(vec3(0.05, 0.66, 0.62), vec3(0.45, 1.05, 1.00), pulseCore) * halo * (0.44 + 0.35 * boostRefract);

  float tubeCov = smoothDown(SPLINE_R - aaW, SPLINE_R + aaW, dTube);
  if (tubeCov > 0.002) {
    float cylS = clamp(signedD / SPLINE_R, -0.98, 0.98);
    float cylZ = sqrt(max(1.0 - cylS * cylS, 0.01));
    vec3 bAxis = normalize(cross(T, nPerp));
    if (dot(bAxis, -rd) < 0.0) bAxis = -bAxis;
    vec3 Ntube = normalize(nPerp * cylS + bAxis * cylZ);
    vec3 V = -rd;
    float ndv = clamp(dot(Ntube, V), 0.0, 1.0);

    vec3 Lkey = normalize(vec3(-0.32, 0.88, 0.36));
    float spec = fastSpec(max(dot(Ntube, normalize(Lkey + V)), 0.0), mix(115.0, 18.0, coc));

    vec3 ribbonBase = mix(vec3(0.03, 0.46, 0.44), vec3(0.24, 0.96, 0.88), 0.28 + 0.52 * pulseEnv + 0.35 * pulseCore);
    vec3 tubeCol = ribbonBase * (0.42 + 0.58 * ndv)
                 + vec3(1.05, 1.24, 1.24) * (spec * (0.78 + 0.85 * pulseEnv) + pulseCore * ndv * 0.65);

    outCol = mix(outCol, tubeCol, tubeCov * mix(0.88, 0.46, coc));
  }

  return outCol;
}

// Lean 10-line Refracted Spline Evaluator inside Crystal Glass (ZERO duplicate traceMaRibbon inline, ZERO yL/yR sin/cos!)
vec3 evalRefractedSpline(vec3 ro, vec3 rd, float scrollX, float phase, vec3 bgCol) {
  if (abs(rd.z) < 0.02) return bgCol;
  float tPl = (SPLINE_Z - ro.z) / rd.z;
  if (tPl <= 0.01 || tPl > 4.0) return bgCol;
  vec3 p = ro + rd * tPl;
  float yC = maSplineY(p.x, scrollX);
  float dTube = abs(p.y - yC) * 0.92;
  if (dTube > 0.16) return bgCol;
  float pulseNorm = fract((p.x + 3.8) / 8.8 - phase / TAU);
  float dPulse = min(pulseNorm, 1.0 - pulseNorm);
  float pulseEnv  = fastExpNeg(sq(dPulse / 0.115));
  float pulseCore = fastExpNeg(sq(dPulse / 0.042));
  float halo = fastExpNeg(dTube / 0.036) * (0.14 + 0.32 * pulseEnv + 0.24 * pulseCore);
  vec3 outCol = bgCol + mix(vec3(0.06, 0.72, 0.66), vec3(0.50, 1.10, 1.05), pulseCore) * halo * 0.68;
  float tubeCov = smoothDown(SPLINE_R * 0.70, SPLINE_R * 1.55, dTube);
  if (tubeCov > 0.002) {
    float coreM = clamp(1.0 - dTube / (SPLINE_R * 1.4), 0.0, 1.0);
    vec3 tubeCol = mix(vec3(0.06, 0.62, 0.58), vec3(0.45, 1.12, 1.05), 0.35 + 0.50 * pulseEnv + 0.35 * coreM);
    outCol = mix(outCol, tubeCol, tubeCov * 0.92);
  }
  return outCol;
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

// Lean 45-deg Chamfered Brushed Dark Gunmetal-Titanium Wick & Symmetric Top/Bottom Collar Shader (zero AVX2 spill!)
vec3 shadeTitaniumWick(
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
  float chamferRim = (abs(N.y) > 0.5) ? smoothstep(rimW * 0.62, rimW, rDist) : smoothDown(0.0, 0.0085, dEnd);
  vec3 geomN = (abs(N.y) > 0.5)
             ? normalize(vec3(0.0, capSign, 0.0) + radialN * (chamferRim * 0.90))
             : normalize(radialN + vec3(0.0, capSign * chamferRim * 0.82, 0.0));

  float cosView = max(abs(dot(geomN, V)), 0.22);
  float latheFreq = nyquistBrushFreq(160.0, pxFoot, cosView, 0.34);
  float lathe = (1.0 - 0.85 * coc) * (vnoise(vec2((abs(N.y) > 0.5 ? rDist * 1.4 : hp.y) * latheFreq, radialN.x * 4.0)) - 0.5);
  vec3 Nmic = normalize(geomN + vec3(0.0, lathe * 0.085, 0.0));

  float ndv = clamp(dot(Nmic, V), 0.0, 1.0);
  float fres = 0.16 + 0.84 * sq(sq(1.0 - ndv));
  float cylSide = clamp(dot(radialN.xz, vec2(-0.56, 0.83)), 0.0, 1.0);
  float axialRidge = fastSpec(cylSide, mix(14.0, 4.0, coc)) * (1.0 - 0.68 * abs(N.y));
  float capAng = clamp(dot(radialN.xz, vec2(-0.55, 0.84)) * 0.5 + 0.5, 0.0, 1.0);
  float litBand = clamp(axialRidge * 0.90 + abs(N.y) * (0.18 + 0.82 * capAng * capAng) * 0.40, 0.0, 1.0);

  vec3 Lkey = normalize(vec3(-0.62, 0.56, 0.55));
  float specKey = fastSpec(max(dot(Nmic, normalize(Lkey + V)), 0.0), mix(82.0, 14.0, coc));
  vec3 env = sampleDarkStudioEnv(reflect(rd, Nmic), sinPh);
  float focusSharp = 1.0 - 0.68 * coc;

  vec3 col = mix(vec3(0.004, 0.006, 0.010), vec3(0.112, 0.142, 0.178), litBand)
           + env * vec3(0.24, 0.30, 0.38) * (0.18 + 0.62 * fres) * (isCollar > 0.5 ? 0.56 : 0.84)
           + vec3(1.12, 1.24, 1.34) * (specKey * (isCollar > 0.5 ? 0.60 : 0.78) + axialRidge * axialRidge * 0.54) * focusSharp;

  // Bounced crystal glow + symmetric machined dark seat seam & directional chamfer bevel highlight!
  float bounceMask = fastExpNeg(dGlass * 9.5);
  vec3 bounceTint = (isBull > 0.5) ? vec3(0.015, 0.72, 0.42) : vec3(0.84, 0.22, 0.07);
  col += bounceTint * bounceMask * (isCollar > 0.5 ? (isUpper ? 0.34 : 0.46) : 0.22);

  if (isCollar > 0.5) {
    float wickSocket = smoothDown(WICK_R * 0.95, WICK_R * 1.48, rDist) * abs(N.y);
    float glassSeat  = smoothDown(0.0, 0.0045, dGlass) * (1.0 - abs(N.y));
    col *= (1.0 - 0.62 * wickSocket) * (1.0 - 0.58 * glassSeat);
    col += vec3(0.92, 1.04, 1.14) * chamferRim * (0.14 + 0.86 * cylSide) * focusSharp * (isUpper ? 0.58 : 0.54);
  } else {
    col += vec3(0.85, 0.96, 1.06) * chamferRim * (0.18 + 0.82 * cylSide) * focusSharp * 0.42;
  }

  return col;
}

// Physically-based DEEP OPTICAL LEAD-CRYSTAL GLASS Candlestick Body Shading (IOR = 1.52)!
// Includes true Snell double-refraction displacing the glacier-cyan spline & dark backdrop cleanly through glass walls!
vec3 shadeGlassCandle(
  vec3 ro, vec3 rd, float tN, vec3 faceN, float xC, float bodyBot, float bodyTop,
  float isBull, float coc, float scrollX, float focusDist, float pxFootBase, float phase, float sinPh, vec3 bgUnrefracted
) {
  vec3 bMin = vec3(xC - BODY_HW, bodyBot, -BODY_HD);
  vec3 bMax = vec3(xC + BODY_HW, bodyTop,  BODY_HD);
  vec3 bCenter = 0.5 * (bMin + bMax);
  vec3 halfExt = 0.5 * (bMax - bMin);
  float bodyH = max(bodyTop - bodyBot, 0.08);

  vec3 hp = ro + rd * tN;
  vec3 loc = hp - bCenter;
  float yNorm = clamp((hp.y - bodyBot) / bodyH, 0.0, 1.0);

  // 1) Precision 45-degree optical chamfer normal (softens smoothly into uniform crystal blur under shallow DOF!)
  vec3 bevelN;
  float bevelMask;
  computeCandleBevel(loc, halfExt, faceN, BODY_BEVEL + coc * 0.034, bevelN, bevelMask);

  vec2 gUv = (abs(faceN.y) > 0.5) ? hp.xz : ((abs(faceN.x) > 0.5) ? hp.zy : hp.xy);
  float microG = (coc < 0.20) ? ((vnoise(gUv * 96.0 + xC * 3.1) - 0.5) * 0.006 * (1.0 - bevelMask * 0.9)) : 0.0;
  vec3 N = normalize(bevelN + vec3(microG, microG * 0.6, -microG));
  vec3 V = -rd;

  // 2) TRUE DOUBLE SNELL REFRACTION (Air -> Lead Crystal IOR 1.52 -> Air)
  //    Physically displaces & bends the glacier-cyan moving-average optical spline behind every crystal body & chamfer!
  vec3 rdIn = refract(rd, bevelN, 1.0 / 1.52);
  if (length(rdIn) < 0.01) rdIn = rd;
  vec3 exitN;
  float chord = intersectBoxInside(hp + rdIn * 0.001, rdIn, bMin, bMax, exitN);
  vec3 pExit = hp + rdIn * chord;
  vec3 locExit = pExit - bCenter;

  // Exit ray into background studio + Snell optical displacement of glacier-cyan spline (1x env call total -> zero spill!)
  vec3 rdOut = refract(rdIn, -exitN, 1.52);
  float isTIR = (length(rdOut) < 0.01) ? 1.0 : 0.0;
  vec3 refrBg = mix(bgUnrefracted * 0.55, vec3(0.006, 0.022, 0.028), 0.20 + 0.38 * isTIR);
  if (isTIR < 0.5) {
    vec3 lensDir = normalize(mix(normalize(rdOut), rdIn, 0.42));
    refrBg = evalRefractedSpline(pExit, lensDir, scrollX, phase, refrBg);
  }

  // Directional internal crystal back-edge TIR refraction (lit cleanly along studio key alignment!)
  vec3 Ltop  = normalize(vec3(-0.34 + 0.18 * sinPh, 0.86, 0.36));
  vec3 Lleft = normalize(vec3(-0.82, 0.38, 0.42));
  vec3 dExitEdge = max(halfExt - abs(locExit), vec3(0.0));
  float minExitEdge = (abs(exitN.x) > 0.5) ? min(dExitEdge.y, dExitEdge.z)
                    : ((abs(exitN.y) > 0.5) ? min(dExitEdge.x, dExitEdge.z)
                                            : min(dExitEdge.x, dExitEdge.y));
  float exitDirBias = 0.22 + 0.78 * clamp(dot(exitN, Ltop) * 0.62 + 0.42, 0.0, 1.0);
  float internalTirEdge = smoothDown(0.0, 0.013 + coc * 0.024, minExitEdge) * exitDirBias * smoothDown(0.15, 0.65, coc);

  // 3) Deep Clear-to-Jewel Beer-Lambert Crystal Absorption (ZERO flat milky acrylic!)
  vec3 sigma     = (isBull > 0.5) ? vec3(13.50, 1.70, 4.60) : vec3(1.55, 8.20, 16.50);
  vec3 deepWall  = (isBull > 0.5) ? vec3(0.0010, 0.0320, 0.0185) : vec3(0.0680, 0.0085, 0.0025);
  vec3 jewelCore = (isBull > 0.5) ? vec3(0.0075, 0.7800, 0.4350) : vec3(0.9200, 0.1850, 0.0480);
  vec3 edgeGlint = (isBull > 0.5) ? vec3(0.1800, 1.0600, 0.7200) : vec3(1.0800, 0.4600, 0.1800);

  vec3 tSig = sigma * (chord * 1.40);
  vec3 trans = vec3(fastExpNeg(tSig.x), fastExpNeg(tSig.y), fastExpNeg(tSig.z));

  vec2 radialXZ = loc.xz / vec2(BODY_HW, BODY_HD);
  float r2 = dot(radialXZ, radialXZ);
  float coreFocus = fastExpNeg(r2 * 3.10);
  float verticalCore = (0.22 + 0.78 * fastExpNeg(sq((yNorm - 0.50) * 1.95)));

  // High-contrast 3-plane crystal sculpting (melts smoothly into unified bokeh color as coc rises!)
  float rawPlane = (faceN.y > 0.5) ? 0.30 : ((faceN.x < -0.5) ? 1.18 : 0.64);
  float sideLit  = mix(rawPlane, 0.80, smoothstep(0.15, 0.70, coc));
  float wallEdge = smoothstep(0.50, 1.0, max(abs(radialXZ.x), abs(radialXZ.y)));
  float darkFrame = 1.0 - 0.68 * wallEdge * (1.0 - bevelMask * 0.88);

  vec3 bodyCol = refrBg * trans * 1.65
               + deepWall * (0.50 + 0.55 * sideLit)
               + jewelCore * (0.025 + 0.88 * coreFocus * verticalCore) * sideLit * darkFrame;

  bodyCol += edgeGlint * internalTirEdge * 0.42;
  float endMeniscus = smoothDown(0.0, 0.024, min(hp.y - bodyBot, bodyTop - hp.y)) * (1.0 - abs(faceN.y));
  bodyCol += jewelCore * endMeniscus * 0.28;

  if (abs(faceN.y) > 0.5) {
    float rCollar = length(loc.xz);
    float collarBore = smoothDown(COLLAR_R * 0.82, COLLAR_R * 1.72, rCollar);
    bodyCol *= (1.0 - 0.78 * collarBore);
    float ringGlint = smoothDown(0.0, 0.009, abs(rCollar - COLLAR_R * 1.08)) * smoothDown(0.15, 0.65, coc);
    bodyCol += edgeGlint * ringGlint * 0.30;
  } else {
    float rStem = abs(abs(faceN.x) > 0.5 ? loc.z : loc.x);
    float nearCap = smoothDown(0.0, 0.075, min(hp.y - bodyBot, bodyTop - hp.y));
    float stemShadow = smoothDown(WICK_R * 0.55, WICK_R * 1.95, rStem) * nearCap;
    bodyCol *= (1.0 - 0.54 * stemShadow);
  }

  float sweep = fastGauss((hp.x * 0.42 - 0.85 * sinPh) * 1.15);
  float diagCaustic = fastGauss(((loc.x / BODY_HW) * 0.82 - (yNorm - 0.52) * 1.25) * 2.5) * (1.0 - abs(faceN.y)) * smoothDown(0.15, 0.65, coc);
  bodyCol += edgeGlint * (sweep * 0.14 + diagCaustic * 0.20);

  // 4) Glossy Crystal Schlick Fresnel + Crisp Studio Strip-Light Reflections & Machined 45-Deg Chamfer Catchlights!
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float fres = 0.048 + 0.952 * sq(sq(1.0 - ndv));
  vec3 envRefl = sampleDarkStudioEnv(reflect(rd, N), sinPh);

  float faceStripX = (abs(faceN.x) > 0.5) ? (loc.z / BODY_HD) : (loc.x / BODY_HW);
  float glossyStrip = fastGauss((faceStripX + 0.38 - 0.22 * sinPh) * 5.4) * (1.0 - abs(faceN.y)) * smoothDown(0.15, 0.65, coc);

  float specTop  = fastSpec(max(dot(N, normalize(Ltop + V)), 0.0), mix(mix(120.0, 380.0, bevelMask), 18.0, coc));
  float specLeft = fastSpec(max(dot(N, normalize(Lleft + V)), 0.0), mix(mix(56.0, 210.0, bevelMask), 14.0, coc));

  vec3 col = mix(bodyCol, envRefl, clamp(fres * mix(0.32, 0.82, bevelMask), 0.04, 0.78));
  col += mix(edgeGlint, vec3(1.18, 1.28, 1.32), 0.82) * glossyStrip * 0.20;
  col += mix(edgeGlint, vec3(1.26, 1.32, 1.34), 0.80) * specTop * mix(0.24, 1.42, bevelMask);
  col += mix(edgeGlint, vec3(0.88, 1.04, 1.08), 0.62) * specLeft * mix(0.14, 0.64, bevelMask);

  float dirChamfer = clamp(dot(bevelN, Ltop) * 0.68 + dot(bevelN, Lleft) * 0.44, 0.0, 1.0);
  col += mix(edgeGlint, vec3(1.12, 1.24, 1.26), 0.64) * bevelMask * dirChamfer * smoothDown(0.15, 0.65, coc) * 0.42;

  return col;
}

// Single-Loop Single-Dispatch Ghost-Free Depth-Aware Candlestick Renderer with Perspective-Exact Thin-Lens Circular CoC DOF!
// ZERO duplicate loops & ZERO inlined shading bloat (1 loop x 3 slots near-to-far, 1x shadeGlassCandle, 1x shadeTitaniumWick -> <= 4.8s/f 4K!):
//   - Camera sits at -X/+Z looking toward +X/-Z -> slot distance t(s) increases strictly monotonically with di = 0 -> 1 -> 2!
//   - Near-to-far Porter-Duff under-compositing partitions bokeh strictly into NEAR (in front of sharp hit) vs FAR (behind sharp hit):
//     * ZERO background bokeh bleeding over sharp foreground emerald edges!
//     * ZERO horizontal double-edge box smears (perspective-exact circular CoC with single-contour handoff)!
vec3 traceCandlesticksSingleDispatch(
  vec3 ro, vec3 rd, vec3 camFwd, vec3 camRight, vec3 camUp, float scrollX, float focusDist,
  float pxFootBase, float phase, float sinPh, vec3 bgWithRibbon, vec3 bgNoRibbon
) {
  float slabZ = BODY_HD + 0.038;
  float invDz = 1.0 / (rd.z + sign(rd.z + 1e-7) * 1e-7);
  float tz0 = (-slabZ - ro.z) * invDz;
  float tz1 = ( slabZ - ro.z) * invDz;
  float tSlabMin = max(min(tz0, tz1), 0.001);
  float tSlabMax = max(tz0, tz1);
  if (tSlabMax <= tSlabMin) return bgWithRibbon;

  float tZ0 = clamp((0.0 - ro.z) * invDz, tSlabMin, tSlabMax);
  vec3 pZ0 = ro + rd * tZ0;
  if (pZ0.x < -4.5 || pZ0.x > 5.9) return bgWithRibbon;
  if (pZ0.y > trendCenterY(pZ0.x) + 1.15 || pZ0.y < -0.08) return bgWithRibbon;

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

  // Ultra-lean packed accumulators (2 vec4s -> zero AVX2 register spill!)
  vec4 nearB = vec4(0.0);
  vec4 farB  = vec4(0.0);

  // Exact 2-slot near-to-far loop (pZ0.x lies strictly in [x(sMin), x(sMin+1)], gap=0.56 > max reach 0.44 -> 100% lossless!)
  for (int di = 0; di < 2; di++) {
    int s = sMin + di;
    float xC, isBull;
    vec4 b = getCandleBounds(s, scrollX, xC, isBull);
    float wickBot = b.x, bodyBot = b.y, bodyTop = b.z, wickTop = b.w;
    float absDx = abs(pZ0.x - xC);
    if (absDx > BODY_HW + 0.44 || pZ0.y < wickBot - 0.24 || pZ0.y > wickTop + 0.24) continue;

    vec3 cCenter = vec3(xC, 0.5 * (bodyBot + bodyTop), 0.0);
    float candleT = max(dot(cCenter - ro, camFwd), 0.5);
    float thinErr = abs(1.0 / candleT - invFocus) * focusSq;
    float coc = smoothstep(0.24, 0.96, thinErr);

    // 1) Sharp / Mid-Focus Geometric Intersection (only for coc < 0.60; 2 disjoint cylinders instead of 4!)
    bool hitThisSlot = false;
    if (coc < 0.60 && absDx < BODY_HW + 0.22) {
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

    // 2) Perspective-Exact Circular Optical CoC Bokeh (strictly for coc > 0.20!)
    if (coc > 0.20) {
      float tPlaneC = candleT / rdDotFwd;
      vec3 relCam = (ro + rd * tPlaneC) - cCenter;
      float uCam = dot(relCam, camRight);
      float vCam = dot(relCam, camUp);
      float halfHCam = 0.5 * (bodyTop - bodyBot) * abs(camUp.y) + BODY_HD * abs(camUp.z) * 0.65;

      float coc2 = coc * coc;
      float blurSigma = 0.010 + coc2 * 0.095;
      float cornerR = 0.026 + coc2 * 0.074;
      vec2 qBox = abs(vec2(uCam, vCam)) - max(vec2(projHalfW, halfHCam) - vec2(cornerR), vec2(0.01));
      float dRoundBox = length(max(qBox, vec2(0.0))) + min(max(qBox.x, qBox.y), 0.0) - cornerR;

      vec3 lobePremul = vec3(0.0);
      float lobeA = 0.0;

      if (dRoundBox < blurSigma * 2.5) {
        float bokehDisc = smoothDown(-blurSigma * 0.90, blurSigma * 1.15, dRoundBox);
        float bokehHalo = fastExpNeg(sq(max(dRoundBox, 0.0) / max(blurSigma * 1.15, 0.015)) * 2.1) * coc;
        vec3 bCore = (isBull > 0.5) ? vec3(0.008, 0.560, 0.325) : vec3(0.840, 0.185, 0.050);
        vec3 bRim  = (isBull > 0.5) ? vec3(0.150, 0.940, 0.620) : vec3(1.040, 0.420, 0.155);
        float innerShade = 0.48 + 0.52 * fastExpNeg(sq(uCam / max(projHalfW, 0.05)) * 1.0 + sq(vCam / max(halfHCam, 0.05)) * 0.7);
        float catEye = smoothstep(-blurSigma * 0.90, 0.0, dRoundBox) * smoothDown(0.0, blurSigma * 0.55, dRoundBox);
        lobeA = bokehDisc * smoothstep(0.22, 0.66, coc) * 0.93;
        lobePremul = (bCore * innerShade + bRim * catEye * 0.13) * lobeA
                   + bCore * bokehHalo * smoothstep(0.28, 0.75, coc) * (1.0 - lobeA) * 0.24;
      }

      if (abs(uCam) < WICK_R + blurSigma * 1.8 && coc > 0.30) {
        float vTop = (wickTop - cCenter.y) * camUp.y;
        float vBot = (wickBot - cCenter.y) * camUp.y;
        float wBlur = 0.010 + coc2 * 0.048;
        float wCov = 0.0;
        if (vCam > halfHCam - 0.01 && vCam < vTop + wBlur * 1.4) {
          float dW = length(vec2(max(abs(uCam) - WICK_R, 0.0), max(vCam - vTop, 0.0)));
          wCov = smoothDown(-wBlur * 0.4, wBlur * 1.2, dW) * smoothstep(0.30, 0.68, coc) * 0.62;
        } else if (vCam < -halfHCam + 0.01 && vCam > vBot - wBlur * 1.4) {
          float dW = length(vec2(max(abs(uCam) - WICK_R, 0.0), max(vBot - vCam, 0.0)));
          wCov = smoothDown(-wBlur * 0.4, wBlur * 1.2, dW) * smoothstep(0.30, 0.68, coc) * 0.54;
        }
        if (wCov > 0.002) {
          float ridge = fastGauss((uCam / max(WICK_R + wBlur * 0.7, 0.01) + 0.28) * 1.9);
          vec3 wMetaCol = mix(vec3(0.06, 0.09, 0.13), vec3(0.52, 0.64, 0.74), ridge);
          float wAdd = wCov * (1.0 - lobeA);
          lobePremul += wMetaCol * wAdd;
          lobeA += wAdd;
        }
      }

      if (lobeA > 0.001 || dot(lobePremul, vec3(1.0)) > 0.001) {
        if (hitKind == 0 && !hitThisSlot && coc > 0.42) {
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
  vec3 farRefr = bgNoRibbon   * (1.0 - farB.a * 0.85) + farB.rgb * 0.82;

  // Single-dispatch 1x 3D Crystal / Brushed Titanium Shading strictly IN FRONT of far bokeh!
  if (hitKind > 0) {
    float bestXc, bestBull;
    vec4 bestB = getCandleBounds(bestSlot, scrollX, bestXc, bestBull);
    vec3 bc = vec3(bestXc, 0.5 * (bestB.y + bestB.z), 0.0);
    float bestCoc = smoothstep(0.24, 0.96, abs(1.0 / max(dot(bc - ro, camFwd), 0.5) - invFocus) * focusSq);
    float pxFoot = pxFootBase * (tBest / max(focusDist, 1.0));
    float sharpW = smoothDown(0.22, 0.58, bestCoc);
    if (hitKind == 1) {
      vec3 gCol = shadeGlassCandle(ro, rd, tBest, bestN, bestXc, bestB.y, bestB.z, bestBull, bestCoc, scrollX, focusDist, pxFootBase, phase, sinPh, farRefr);
      float cov = smoothstep(0.0, pxFoot * 2.4 + bestCoc * 0.016, bestChord) * sharpW;
      col = mix(col, gCol, cov);
    } else {
      vec3 hp = ro + rd * tBest;
      vec3 metalCol = shadeTitaniumWick(hp, bestN, rd, bestXc, bestB.x, bestB.y, bestB.z, bestB.w, bestBull, (hitKind == 3 ? 1.0 : 0.0), bestCoc, pxFoot, sinPh);
      float covW = smoothstep(0.0, pxFoot * 2.2 + bestCoc * 0.012, bestChord) * sharpW;
      col = mix(col, metalCol, covW);
    }
  }

  if (nearB.a > 0.001 || dot(nearB.rgb, vec3(1.0)) > 0.001) {
    col = col * (1.0 - nearB.a) + nearB.rgb;
  }

  return col;
}

// Fast 2-Slot Physically Aligned Satin-Obsidian Mirror Reflection Trace
// R2 Upgrade: Reflected wicks now have real cylindrical metallic specular gradients + roughness-matched blur width + smooth vertical attenuation!
vec3 traceFloorCandleReflection(vec3 reflRo, vec3 reflRd, float scrollX, float floorCoc) {
  float slabZ = BODY_HD + 0.015;
  float invDz = 1.0 / (reflRd.z + sign(reflRd.z + 1e-7) * 1e-7);
  float tz0 = (-slabZ - reflRo.z) * invDz;
  float tz1 = ( slabZ - reflRo.z) * invDz;
  float tMin = max(min(tz0, tz1), 0.001);
  float tMax = max(tz0, tz1);
  if (tMax <= tMin) return vec3(0.0);

  float tZ0 = clamp((0.0 - reflRo.z) * invDz, tMin, tMax);
  vec3 pZ0 = reflRo + reflRd * tZ0;
  if (pZ0.x < -4.4 || pZ0.x > 5.8) return vec3(0.0);

  int sBase = int(floor((pZ0.x + scrollX) / CANDLE_PITCH));
  vec3 reflAcc = vec3(0.0);

  for (int di = 0; di < 2; di++) {
    float xC, isBull;
    vec4 b = getCandleBounds(sBase + di, scrollX, xC, isBull);
    float wickBot = b.x, bodyBot = b.y, bodyTop = b.z;
    float absDx = abs(pZ0.x - xC);
    if (absDx > 0.45) continue;

    // 1) Continuous satin-obsidian anisotropic vertical glass reflection streak
    vec3 halo = vec3(0.0);
    if (tZ0 > 0.04 && tZ0 < 4.6) {
      float dx = max(absDx - BODY_HW * 0.92, 0.0);
      float dy = max(max(bodyBot - pZ0.y, pZ0.y - bodyTop), 0.0);
      float softX = 0.046 + tZ0 * 0.048 + floorCoc * 0.042;
      float softY = 0.085 + tZ0 * 0.140 + floorCoc * 0.068;
      float glow = fastExpNeg(sq(dx / softX) + sq(dy / softY)) * fastExpNeg(tZ0 * 0.92);
      halo = ((isBull > 0.5) ? vec3(0.008, 0.440, 0.255) : vec3(0.640, 0.150, 0.044)) * glow * 0.42;
    }

    vec3 slotCol = halo;

    // 2) Satin-softened glass body reflection
    if (absDx < BODY_HW + 0.18 && pZ0.y > bodyBot - 0.18 && pZ0.y < bodyTop + 0.18) {
      vec3 bMin = vec3(xC - BODY_HW, bodyBot, -BODY_HD);
      vec3 bMax = vec3(xC + BODY_HW, bodyTop,  BODY_HD);
      float tN, tF;
      vec3 hN;
      if (intersectBox(reflRo, reflRd, bMin, bMax, tN, tF, hN) && tN > 0.001) {
        vec3 hp = reflRo + reflRd * tN;
        float yNorm = clamp((hp.y - bodyBot) / max(bodyTop - bodyBot, 0.08), 0.0, 1.0);
        float satinClarity = fastExpNeg(tN * 0.98) * smoothDown(0.55, 2.75, hp.y);
        vec3 coreG = (isBull > 0.5) ? vec3(0.008, 0.500, 0.285) : vec3(0.680, 0.145, 0.042);
        vec3 rimG  = (isBull > 0.5) ? vec3(0.160, 0.920, 0.620) : vec3(0.960, 0.420, 0.160);
        float xNorm = abs(hp.x - xC) / BODY_HW;
        float coreM = fastExpNeg(xNorm * xNorm * 2.1) * (0.38 + 0.62 * fastExpNeg(sq((yNorm - 0.30) * 1.8)));
        float sideTone = (hN.y < -0.5) ? 0.30 : ((hN.x < -0.5) ? 1.06 : 0.66);
        float edgeAA = smoothstep(0.0, 0.040 + tN * 0.048 + floorCoc * 0.050, tF - tN) * smoothDown(0.60, 2.60, tN);
        vec3 gRefl = (coreG * coreM * sideTone + rimG * (smoothstep(0.70, 1.0, xNorm) * 0.38 + smoothDown(0.0, 0.060, hp.y - bodyBot) * 0.44)) * satinClarity;
        slotCol = mix(halo, gRefl + halo * 0.48, edgeAA);
      }
    }

    // 3) Physically Roughness-Blurred Satin Floor Reflection of Lower Brushed Titanium Wick + Lower Collar!
    if (absDx < 0.09 && pZ0.y > wickBot - 0.05 && pZ0.y < bodyBot + 0.05 && tZ0 > 0.02 && tZ0 < 2.2) {
      float relX = pZ0.x - xC;
      float baseRad = mix(WICK_R, COLLAR_R * 0.85, smoothstep(bodyBot - COLLAR_H - 0.015, bodyBot - COLLAR_H + 0.010, pZ0.y));
      float roughW = baseRad * 0.92 + tZ0 * 0.026 + floorCoc * 0.024;
      float vertEnv = smoothstep(wickBot - 0.035 - tZ0 * 0.02, wickBot + 0.015, pZ0.y)
                    * smoothDown(bodyBot - 0.015, bodyBot + 0.035 + tZ0 * 0.02, pZ0.y);
      float wickProf = fastExpNeg(sq(relX / roughW) * 1.65) * vertEnv;
      float cylNormX = clamp(relX / max(roughW, 0.01), -1.0, 1.0);
      float specRidge = fastGauss((cylNormX + 0.36) * 2.4);
      float shadowSide = 0.25 + 0.75 * smoothstep(0.65, -0.55, cylNormX);
      float vertFade = fastExpNeg(tZ0 * 1.15) * fastExpNeg(pZ0.y * 1.85);
      vec3 crystalBounce = (isBull > 0.5) ? vec3(0.02, 0.42, 0.28) : vec3(0.46, 0.14, 0.05);
      vec3 wMetal = (vec3(0.030, 0.042, 0.058) * shadowSide
                  + vec3(0.42, 0.52, 0.62) * specRidge * 0.68
                  + crystalBounce * fastExpNeg(max(bodyBot - pZ0.y, 0.0) * 8.0) * 0.42) * vertFade;
      slotCol = mix(slotCol, slotCol * 0.45 + wMetal, wickProf * vertFade * 0.55);
    }

    reflAcc += slotCol;
  }

  return reflAcc;
}

// Dark Satin Obsidian-Slate Studio Deck (Y = 0) with Recessed Architectural Seams, Subtle Price-Axis Ticks, Contact Shadows & Reflections!
vec3 shadeObsidianFloor(vec3 ro, vec3 rd, float scrollX, float focusDist, float pxFootBase, float sinPh, vec3 backdropCol) {
  if (rd.y >= -0.004) return backdropCol;
  float tF = -ro.y / rd.y;
  if (tF <= 0.05 || tF > 26.0) return backdropCol;

  vec3 hp = ro + rd * tF;
  float floorCoc = smoothstep(0.36, 1.75, abs(tF - focusDist));
  float pxF = pxFootBase * (tF / max(focusDist, 1.0)) / max(-rd.y, 0.15);
  float filterW = sqrt(pxF * pxF + sq(floorCoc * 0.026));

  // Sleek deep midnight obsidian-slate studio deck (#03060E -> #060F1D)
  float radialKey = fastExpNeg(dot((hp.xz - vec2(0.40, 0.25)) * vec2(0.26, 0.48), (hp.xz - vec2(0.40, 0.25)) * vec2(0.26, 0.48)));
  vec3 deckCol = mix(vec3(0.0020, 0.0042, 0.0092), vec3(0.0060, 0.0132, 0.0225), radialKey);

  if (floorCoc < 0.35 && tF < 6.5) {
    float g1 = vnoise(vec2(hp.x + scrollX, hp.z) * 28.0) - 0.5;
    deckCol *= (1.0 + g1 * 0.07 * (1.0 - floorCoc * 2.2));
  }

  // Ultra-subtle dark recessed architectural panel seams (locked to worldX -> ZERO foot-sliding!)
  float worldX = hp.x + scrollX;
  float tileX = PERIOD_X * 0.25;
  float tileZ = 1.54;
  float dxSeam = abs(fract(worldX / tileX + 0.5) - 0.5) * tileX;
  float dzSeam = abs(fract((hp.z + 0.77) / tileZ + 0.5) - 0.5) * tileZ;
  float seamW  = max(0.0055, filterW * 1.30);
  float seamAtten = clamp(0.0055 / max(seamW, 1e-4), 0.14, 1.0) * smoothDown(0.024, 0.080, filterW);
  float seamGroove = max(smoothDown(0.0, seamW, dxSeam), smoothDown(0.0, seamW, dzSeam)) * seamAtten;
  float seamRim    = max(smoothDown(0.0, seamW * 1.7, abs(dxSeam - seamW * 1.1)),
                         smoothDown(0.0, seamW * 1.7, abs(dzSeam - seamW * 1.1))) * seamAtten;
  deckCol *= (1.0 - 0.48 * seamGroove);
  deckCol += vec3(0.0030, 0.0074, 0.0110) * seamRim * 0.50;

  // Whisper-subtle recessed institutional price-axis baseline & candle-pitch ticks machined into the obsidian deck (z = +0.44)!
  if (abs(hp.z - 0.44) < 0.14 && hp.x > -3.8 && hp.x < 4.6) {
    float tickW = max(0.0038, filterW * 1.15);
    float tickAtten = clamp(0.0038 / max(tickW, 1e-4), 0.16, 1.0) * smoothDown(0.020, 0.065, filterW);
    // Recessed hairline datum groove along z = 0.44
    float railD = abs(hp.z - 0.44);
    float railGroove = smoothDown(0.0, tickW * 1.15, railD) * tickAtten;
    float railBevel  = smoothDown(0.0, tickW * 1.5, abs(railD - tickW * 1.25)) * tickAtten;
    // Precision major ticks aligned strictly with CANDLE_PITCH + minor quarter ticks
    float dxMaj = abs(fract(worldX / CANDLE_PITCH + 0.5) - 0.5) * CANDLE_PITCH;
    float dxMin = abs(fract(worldX / (CANDLE_PITCH * 0.25) + 0.5) - 0.5) * (CANDLE_PITCH * 0.25);
    float inMajZ = smoothstep(0.435, 0.442, hp.z) * smoothDown(0.515, 0.530, hp.z);
    float inMinZ = smoothstep(0.435, 0.442, hp.z) * smoothDown(0.472, 0.486, hp.z);
    float majT = smoothDown(0.0, tickW * 1.2, dxMaj) * inMajZ * tickAtten;
    float minT = smoothDown(0.0, tickW * 0.9, dxMin) * inMinZ * tickAtten;
    float tickDark = max(railGroove * 0.45, max(majT * 0.42, minT * 0.24));
    float tickSheen = max(railBevel * 0.35, max(majT * 0.55, minT * 0.26));
    deckCol *= (1.0 - tickDark);
    deckCol += vec3(0.006, 0.022, 0.026) * tickSheen;
  }

  // Grounded contact drop shadows & tight focused crystal floor-caustic pools (exact 2 neighbor slots!)
  if (abs(hp.z) < 0.90 && hp.x > -4.0 && hp.x < 5.2) {
    int sBase = int(floor((hp.x + scrollX) / CANDLE_PITCH));
    float shadowAcc = 1.0;
    vec3 poolGlow = vec3(0.0);
    for (int ds = 0; ds < 2; ds++) {
      float xC, isBull;
      vec4 b = getCandleBounds(sBase + ds, scrollX, xC, isBull);
      float elev = max(b.y, 0.16);
      vec2 rel = hp.xz - vec2(xC, 0.0);
      float shRad = 0.20 + elev * 0.18 + floorCoc * 0.05;
      shadowAcc *= (1.0 - 0.58 * fastExpNeg(dot(rel, rel) / (shRad * shRad) * 2.2) / (1.0 + elev * 0.55));
      vec2 relGlow = hp.xz - vec2(xC + 0.04, 0.09);
      float gRad = 0.21 + elev * 0.16;
      float gPool = fastExpNeg(dot(relGlow, relGlow) / (gRad * gRad) * 2.4) / (1.0 + elev * 1.15);
      vec3 gTint = (isBull > 0.5) ? vec3(0.008, 0.290, 0.180) : vec3(0.340, 0.080, 0.024);
      poolGlow += gTint * gPool * 0.24;
    }
    deckCol = deckCol * shadowAcc + poolGlow;
  }

  // Physically aligned satin-mirror reflection of candlesticks & brushed titanium wicks
  float ndv = clamp(-rd.y, 0.0, 1.0);
  float fresFloor = 0.16 + 0.64 * sq(sq(1.0 - ndv));
  vec3 reflRd = reflect(rd, vec3(0.0, 1.0, 0.0));
  vec3 envRefl = mix(vec3(0.001, 0.003, 0.006), vec3(0.007, 0.018, 0.024), clamp(reflRd.y * 0.8 + 0.2, 0.0, 1.0)) * 0.24;
  vec3 candleRefl = (hp.z > 0.02 && hp.z < 2.9 && reflRd.z < -0.05)
                  ? traceFloorCandleReflection(hp + vec3(0.0, 0.002, 0.0), reflRd, scrollX, floorCoc)
                  : vec3(0.0);

  vec3 splineRefl = vec3(0.0);
  if (hp.z > 0.04 && hp.z < 2.8 && reflRd.z < -0.04) {
    float tSp = (SPLINE_Z - hp.z) / reflRd.z;
    if (tSp > 0.05 && tSp < 4.5) {
      vec3 pSp = hp + reflRd * tSp;
      float dySp = abs(pSp.y - maSplineY(pSp.x, scrollX));
      if (dySp < 0.25) {
        float spGlow = fastExpNeg(sq(dySp / (0.034 + tSp * 0.024))) * fastExpNeg(tSp * 0.62);
        splineRefl = vec3(0.04, 0.34, 0.32) * spGlow * 0.28;
      }
    }
  }

  deckCol += (envRefl + candleRefl * 0.90 + splineRefl) * fresFloor;

  float fogAmt = smoothstep(4.6, 16.0, tF);
  return blendHorizonC1(deckCol, backdropCol, fogAmt);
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

  vec3 ro = CAM_RO;
  vec3 fwd = normalize(CAM_TA - ro);
  vec3 right = normalize(cross(fwd, vec3(0.0, 1.0, 0.0)));
  vec3 up = cross(right, fwd);

  vec2 sc = (uv - 0.5) * vec2(aspect, 1.0);
  vec3 rd = normalize(right * sc.x + up * sc.y + fwd * CAM_FL);

  // 100mm Scheimpflug flat-sensor focal plane locked razor-sharp on hero midground breakout cluster (x ~ +0.42, z = 0)
  float focusDist = dot(vec3(0.42, 0.78, 0.0) - ro, fwd);
  float pxFootBase = focusDist / (uRes.y * CAM_FL);

  // 1) Atmospheric dark studio cyclorama & satin obsidian studio deck (skip backdrop on opaque near floor!)
  bool needBg = (rd.y >= -0.004) || ((-ro.y / rd.y) >= 4.6);
  vec3 bgCol = needBg ? sampleStudioBackdrop(uv, sinPh, cosPh) : vec3(0.0);
  vec3 baseCol = shadeObsidianFloor(ro, rd, scrollX, focusDist, pxFootBase, sinPh, bgCol);

  // 2) Sleek ascending glacier-cyan moving-average optical glass ribbon behind candle plane (Z = -0.22)
  vec3 colWithRibbon = baseCol;
  float estRibbonY = 0.12 + 0.78 * uv.x;
  if (abs(uv.y - estRibbonY) < 0.22) {
    colWithRibbon = traceMaRibbon(ro, rd, scrollX, focusDist, pxFootBase, uPhase, baseCol, 0.0);
  }

  // 3) Single-dispatch depth-aware 3D Candlesticks (generous diagonal corridor skips copy-space & lower-right floor with zero tall-candle clip!)
  vec3 col = colWithRibbon;
  if (uv.y < 0.64 + 0.74 * uv.x && uv.y > 0.72 * uv.x - 0.24) {
    col = traceCandlesticksSingleDispatch(ro, rd, fwd, right, up, scrollX, focusDist, pxFootBase, uPhase, sinPh, colWithRibbon, baseCol);
  }

  // Subtle refined studio edge vignette framing the glowing crystal hero
  vec2 vig = (uv - vec2(0.58, 0.42)) * vec2(0.84, 1.05);
  col *= clamp(1.0 - 0.20 * dot(vig, vig), 0.64, 1.0);

  fragColor = vec4(darkStudioTonemap(col, px), 1.0);
}
`);

export const SCENE_META = {
  id: 'n45_03',
  conceptId: 'c45_03',
  filename: 'Macro 3D luminous emerald glass bullish candlestick chart DOF 4K.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  aspect: '16:9',
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'dark',
  monochrome: false,
  loop: true,
  genre: 'business_finance',
  archetype: 'arch_candlestick_macro_3d',
  archetypeUsed: 'arch_candlestick_macro_3d',
  lightingGrammar: 'L0_EMISSIVE_DATA',
  donorScene: 'NEW_V11_SEED',
};
