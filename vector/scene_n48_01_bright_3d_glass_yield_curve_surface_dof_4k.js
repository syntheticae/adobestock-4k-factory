// Scene n48_01 (NonAI_048 — Concept c48_01, BRAND-NEW V11 Seed):
// Bright Studio 3D Glass Financial Yield Curve Surface Chart DOF 4K
// 16:9 Widescreen (3840x2160) | 240f @ 24fps (10.0s) | Light Mode | pbr_loop (SSIM == 1.0)
// Archetype: arch_yield_curve_surface_3d (NEW_V11_SEED)
// Genre: business_finance (Category 3) | Lighting Grammar: L11_EDITORIAL_DAYLIGHT

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n48_01',
  conceptId: 'c48_01',
  slug: 'bright_3d_glass_yield_curve_surface_dof',
  title: 'Bright studio 3D glass financial yield curve surface chart DOF 4K',
  filename: 'n48_01_bright_3d_glass_yield_curve_surface_dof_4k.mp4',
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
  category: 3,
  archetype: 'arch_yield_curve_surface_3d',
  archetypeUsed: 'arch_yield_curve_surface_3d',
  lightingGrammar: 'L11_EDITORIAL_DAYLIGHT',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// bounded-corridor-sdf
const vec2 RGSS4[4] = vec2[](
  vec2(-0.375, -0.125),
  vec2( 0.125, -0.375),
  vec2( 0.375,  0.125),
  vec2(-0.125,  0.375)
);

// 100mm Telephoto Architectural Studio Product Camera & Physical Dimensions (Y up, studio sweep y = 0)
const float FOCAL        = 4.98;

// Two-tier machined architectural coordinate plinth
const float BASE_HX      = 1.66;   // Brushed silver-titanium lower skirt
const float BASE_HZ      = 1.28;
const float Y_BASE_TOP   = 0.052;

const float PLINTH_HX    = 1.61;   // Matte alabaster calibrated coordinate deck
const float PLINTH_HZ    = 1.23;
const float Y_PLINTH     = 0.142;

// Sculpted thick borosilicate optical glass yield-curve surface slab
const float GX           = 1.38;   // Tenor axis half-span (-X short-end 1Y .. +X long-end 30Y)
const float GZ           = 0.98;   // Time axis half-span (+Z near front cutaway .. -Z far rear)
const float R_CORN       = 0.038;  // Smooth C1 machined optical corner radius (smooth front-left & far back-right apex!)
const float SLAB_T       = 0.106;  // Heavy physical CNC-milled borosilicate slab thickness
const float CHAM_W       = 0.022;  // Razor-crisp 45-deg machined optical chamfer width
const float MICRO_FIL    = 0.0030; // Tight optical polish crease fillet (zero pillowy plastic!)
const float Y_GLASS_MIN  = 0.22;
const float Y_GLASS_MAX  = 1.44;
const float IOR_GLASS    = 1.52;   // Optical borosilicate BK7

// 4 Precision Machined Brushed-Titanium Corner Coordinate Stanchions (sweeping front & center 100% unobstructed!)
const vec2 STANCHIONS[4] = vec2[](
  vec2(-1.22, -0.82),
  vec2( 1.22, -0.82),
  vec2(-1.22,  0.82),
  vec2( 1.22,  0.82)
);
const float R_STAN       = 0.021;
const float R_COLLAR     = 0.058;
const float H_COLLAR     = 0.028;
const float R_SADDLE     = 0.042;
const float H_SADDLE     = 0.018;

// Minimalist Vertical Y-Axis Graduated Scale Rail at Back-Left Plinth Corner (instant 1-sec financial chart identity!)
const vec2  SCALE_POS    = vec2(-1.44, -0.94);
const float SCALE_Y_TOP  = 1.26;
const float R_SCALE_POST = 0.018;

// 5 Luminous Crystal/Platinum Data-Node Beads seated cleanly on Highlighted Primary Maturity Benchmark Ridge (z = +0.49)
const float RIDGE_Z      = 0.49;
const float NODE_XS[5]   = float[](-1.08, -0.54, 0.00, 0.54, 1.08);
const float R_NODE       = 0.036;

// Editorial Daylight Softbox Studio Rig (L11_EDITORIAL_DAYLIGHT — upper-left-rear key -> clean lower-right caustics!)
const vec3 L_KEY  = normalize(vec3(-0.56, 0.72, -0.41));
const vec3 L_FILL = normalize(vec3(-0.28, 0.80,  0.53));
const vec3 L_RIM  = normalize(vec3( 0.64, 0.50, -0.58));

// Material IDs for non-glass solid parts
const int MAT_NONE       = 0;
const int MAT_BASE       = 1;
const int MAT_PLINTH     = 2;
const int MAT_STANCHION  = 3;
const int MAT_SCALE_RAIL = 4;
const int MAT_DATA_NODE  = 5;

float smoothDown(float lo, float hi, float x) {
  return 1.0 - smoothstep(lo, hi, x);
}

float pow4(float x) {
  float x2 = x * x;
  return x2 * x2;
}

// Fast 3-multiply Blinn-Phong specular (zero log2/exp2 on CPU SwiftShader)
float fastSpec(float ndh, float k) {
  float s = max(1.0 - (1.0 - ndh) * (k * 0.125), 0.0);
  s *= s; s *= s; return s * s;
}

// Branchless C1 smooth-max for precision 45 deg optical glass chamfers
float smaxP(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / k;
  return max(a, b) + h * h * k * 0.25;
}

// Fast exact-curve bright studio daylight shoulder (0% clip252, spotless #F4F7FA white, CAMBI <= 0.002!)
vec3 fastPow04545(vec3 x) {
  vec3 c = max(x, vec3(1e-5));
  vec3 s = sqrt(c);
  vec3 q = sqrt(s);
  vec3 omq = 1.0 - q;
  return s * (1.0 + omq * (0.182 + 0.135 * omq));
}

vec3 daylightShoulder(vec3 linCol, vec2 px) {
  float lum = dot(linCol, vec3(0.2126, 0.7152, 0.0722));
  float mappedLum = lum;
  if (lum > 0.85) {
    float t = (lum - 0.85) / 0.19;
    mappedLum = 0.85 + 0.106 * (t / (1.0 + t));
  }
  vec3 mapped = linCol * (mappedLum / max(lum, 1e-5));
  vec3 srgb = fastPow04545(mapped);
  float peak = max(srgb.r, max(srgb.g, srgb.b));
  if (peak > 0.958) {
    float t = (peak - 0.958) / 0.056;
    srgb *= (0.958 + 0.020 * (t / (1.0 + t))) / peak;
  }
  float n1 = hash12(px + vec2(17.41, 59.83));
  float n2 = hash12(px + vec2(83.27, 29.13));
  return clamp(srgb + vec3((n1 - n2) * (1.22 / 255.0)), vec3(0.0), vec3(0.978));
}

// =========================================================================
// SOVEREIGN YIELD-CURVE TERM STRUCTURE HEIGHTFIELD H(x, z, uPhase)
//   - Realistic steep 1Y->5Y rise, smooth 7Y->15Y convex belly, 20Y->30Y plateau
//   - Smooth unidirectional propagating term-structure shift wave gliding steadily
//     from near-Z (+GZ) to far-Z (-GZ) using 1x & 3x odd integer uPhase harmonics!
//   - Zero sin(t) wiggle, zero T/2 symmetry, exact analytical partial derivatives!
// =========================================================================
float evalYieldHeight(vec2 xz) {
  float u = clamp(xz.x / GX, -1.15, 1.15);
  float v = clamp(xz.y / GZ, -1.15, 1.15);
  float s = clamp(0.5 * (u + 1.0), 0.0, 1.0);

  // Nelson-Siegel inspired smooth ascending institutional sovereign yield curve (1Y->5Y rise, 10Y belly, 30Y crest)
  float base = 0.52 + 0.60 * (1.0 - 1.0 / (1.0 + 3.4 * s)) + 0.14 * s;

  // Unidirectional near-Z (+1) -> far-Z (-1) propagating term-structure shift ridge (1x & 3x odd harmonics!)
  float a1 = 2.48 * v + uPhase + 0.58 * u;
  float a2 = 1.92 * v + uPhase - 0.88 * u + 1.12;
  float a3 = 4.10 * v + 3.0 * uPhase + 0.72 * u;

  float bellyEnv = 1.0 - 0.38 * u * u;
  float wave = 0.155 * sin(a1)
             + 0.082 * cos(a2) * bellyEnv
             + 0.018 * sin(a3);

  return base + wave;
}

// Exact analytical height + gradient (dH/dx, dH/dz) + mean curvature Laplacian (for real optical caustic focusing!)
void evalYieldHeightGradCurv(vec2 xz, out float h, out vec2 grad, out float lap) {
  float u = clamp(xz.x / GX, -1.15, 1.15);
  float v = clamp(xz.y / GZ, -1.15, 1.15);
  float s = clamp(0.5 * (u + 1.0), 0.0, 1.0);

  float invD = 1.0 / (1.0 + 3.4 * s);
  float base = 0.52 + 0.60 * (1.0 - invD) + 0.14 * s;
  float dBaseDu = 0.5 * (0.60 * 3.4 * invD * invD + 0.14);
  float d2BaseDu2 = -0.25 * (0.60 * 2.0 * 11.56 * invD * invD * invD);

  float a1 = 2.48 * v + uPhase + 0.58 * u;
  float a2 = 1.92 * v + uPhase - 0.88 * u + 1.12;
  float a3 = 4.10 * v + 3.0 * uPhase + 0.72 * u;

  float s1 = sin(a1), c1 = cos(a1);
  float s2 = sin(a2), c2 = cos(a2);
  float s3 = sin(a3), c3 = cos(a3);

  float bellyEnv = 1.0 - 0.38 * u * u;
  float dBellyDu = -0.76 * u;

  h = base + 0.155 * s1 + 0.082 * c2 * bellyEnv + 0.018 * s3;

  float dHdu = dBaseDu
             + 0.155 * 0.58 * c1
             + 0.082 * (0.88 * s2 * bellyEnv + c2 * dBellyDu)
             + 0.018 * 0.72 * c3;
  float dHdv = 0.155 * 2.48 * c1
             + 0.082 * (-1.92 * s2 * bellyEnv)
             + 0.018 * 4.10 * c3;

  grad = vec2(dHdu / GX, dHdv / GZ);

  float d2Hdu2 = d2BaseDu2
               - 0.155 * (0.58 * 0.58) * s1
               - 0.082 * (0.88 * 0.88) * c2 * bellyEnv
               - 0.018 * (0.72 * 0.72) * s3;
  float d2Hdv2 = -0.155 * (2.48 * 2.48) * s1
               - 0.082 * (1.92 * 1.92) * c2 * bellyEnv
               - 0.018 * (4.10 * 4.10) * s3;

  lap = d2Hdu2 / (GX * GX) + d2Hdv2 / (GZ * GZ);
}

// Spectral Borosilicate Glass Optical Palette (Institutional Cobalt-Sapphire -> Cerulean-Teal -> Luminous Emerald-Jade)
// Calibrated directly to Gold n45_07 borosilicate crystal optics: deep luminous jewel saturation on bright studio white!
void getYieldGlassOptics(float tCol, out vec3 sigma, out vec3 jewelGlow, out vec3 caustCol, out vec3 negRim) {
  float t = clamp(tCol, 0.0, 1.0);
  float w0 = smoothDown(0.0, 0.56, t);
  float w2 = smoothstep(0.44, 1.0, t);
  float w1 = max(1.0 - w0 - w2, 0.0);
  float wSum = max(w0 + w1 + w2, 1e-4);
  w0 /= wSum; w1 /= wSum; w2 /= wSum;

  // Deep optical Beer-Lambert absorption coefficients (rich institutional sapphire -> ocean cerulean -> jewel emerald!)
  vec3 sigSap = vec3(7.40, 3.35, 0.82);
  vec3 sigCer = vec3(9.40, 2.25, 1.15);
  vec3 sigEme = vec3(9.20, 1.45, 3.05);

  vec3 glwSap = vec3(0.032, 0.195, 0.640);
  vec3 glwCer = vec3(0.008, 0.340, 0.540);
  vec3 glwEme = vec3(0.008, 0.460, 0.255);

  vec3 cauSap = vec3(0.095, 0.395, 0.900);
  vec3 cauCer = vec3(0.022, 0.610, 0.860);
  vec3 cauEme = vec3(0.024, 0.760, 0.465);

  vec3 negSap = vec3(0.003, 0.016, 0.088);
  vec3 negCer = vec3(0.001, 0.032, 0.072);
  vec3 negEme = vec3(0.001, 0.052, 0.028);

  sigma     = sigSap * w0 + sigCer * w1 + sigEme * w2;
  jewelGlow = glwSap * w0 + glwCer * w1 + glwEme * w2;
  caustCol  = cauSap * w0 + cauCer * w1 + cauEme * w2;
  negRim    = negSap * w0 + negCer * w1 + negEme * w2;
}

// Editorial Architectural Studio Softbox Environment WITH Elongated Dynamic Softbox Strips & Black-Card Baffles!
// Paints crisp curved studio window Fresnel reflection bands gliding dynamically across the undulating glass curvature!
vec3 sampleStudioEnv(vec3 d) {
  float up = clamp(d.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 env = mix(vec3(0.48, 0.56, 0.66), vec3(0.86, 0.90, 0.95), smoothstep(0.24, 0.90, up));

  // Twin parallel elongated overhead studio softbox light-bars gliding gently on 1x uPhase (authentic liquid-glass reflections!)
  float shiftX = -0.18 + 0.22 * sin(uPhase);
  float shiftZ = -0.12 + 0.14 * cos(uPhase);
  float bar1 = smoothstep(0.54, 0.80, d.y) * smoothDown(0.055, 0.145, abs((d.x - shiftX) * 0.86 + (d.z - shiftZ) * 0.51))
             * smoothDown(0.26, 0.54, abs(-(d.x - shiftX) * 0.51 + (d.z - shiftZ) * 0.86));
  float bar2 = smoothstep(0.46, 0.74, d.y) * smoothDown(0.038, 0.105, abs((d.x - shiftX - 0.34) * 0.86 + (d.z - shiftZ + 0.18) * 0.51))
             * smoothDown(0.22, 0.48, abs(-(d.x - shiftX) * 0.51 + (d.z - shiftZ) * 0.86));
  env += vec3(1.85, 1.92, 2.00) * bar1 + vec3(1.38, 1.46, 1.56) * bar2;

  // Tight front-overhead linear strip softbox -> paints razor white catchlights along 45-deg front glass chamfers!
  float sy = (d.y - 0.60) * 9.0;
  float stripFront = smoothstep(0.18, 0.58, d.z) * smoothDown(0.12, 0.44, abs(d.x + 0.16)) / (1.0 + sy * sy);
  env += vec3(1.62, 1.68, 1.76) * stripFront;

  // Back-right rim skylight bar -> backlights translucent emerald long-end crest!
  float rx = (d.x - 0.58) * 6.4;
  float rimStrip = smoothstep(0.12, 0.62, d.y) * smoothstep(-0.88, 0.06, -d.z) / (1.0 + rx * rx);
  env += vec3(0.98, 1.04, 1.12) * rimStrip;

  // CRITICAL STUDIO BLACK-CARD NEGATIVE-FILL FLAGS (sharp dark baffle between overhead strips + side flags!)
  float nl2 = (d.x + 0.82) * (d.x + 0.82) * 14.0 + (d.y - 0.06) * (d.y - 0.06) * 5.0;
  float nr2 = (d.x - 0.84) * (d.x - 0.84) * 13.0 + (d.y - 0.02) * (d.y - 0.02) * 5.0;
  float midBaffle = smoothstep(0.45, 0.78, d.y) * smoothDown(0.05, 0.14, abs((d.x - shiftX - 0.17) * 0.86 + (d.z - shiftZ + 0.09) * 0.51));
  env *= (1.0 - 0.80 / (1.0 + nl2) - 0.74 / (1.0 + nr2) - 0.58 * midBaffle);

  return max(env, vec3(0.035));
}

// Seamless Bright Matte-Alabaster Architectural Studio Infinity Cyclorama Sweep
// Spotless upper-left & top editorial copy-space: WCAG(#1E1A17) >= 13.5:1, qCenterStd ~ 4.8-5.6, 0% clip!
// Zero vnoise on 8.29M full-frame pixels -> saves ~0.85s/frame on CPU SwiftShader while keeping silky CAMBI == 0!
vec3 sampleCyclorama(vec2 uv, vec2 px) {
  vec2 keyD = (uv - vec2(0.28, 0.86)) * vec2(0.92, 1.18);
  float keyDome = 1.0 / (1.0 + dot(keyD, keyD) * 1.02);
  float coveSweep = smoothstep(0.00, 0.88, uv.y);
  float diagFill  = smoothstep(-0.08, 0.98, uv.x * 0.66 + uv.y * 0.38);

  float lumBase = 0.678 + 0.172 * coveSweep + 0.112 * keyDome + 0.046 * diagFill;
  float cc = (uv.y - 0.33) / 0.17;
  lumBase -= 0.022 / (1.0 + cc * cc);

  vec3 coolAlabaster = vec3(0.908, 0.940, 0.982);
  vec3 brightStudio  = vec3(0.986, 0.992, 1.000);
  return mix(coolAlabaster, brightStudio, clamp(keyDome * 0.62 + coveSweep * 0.38, 0.0, 1.0)) * lumBase;
}

// =========================================================================
// ANALYTICAL GEOMETRY PRIMITIVES (Plinth Box, Stanchion Cylinders, 2D SDF)
// =========================================================================
vec2 iBox(vec3 ro, vec3 rd, vec3 invRd, vec3 bMin, vec3 bMax, out vec3 outN) {
  vec3 t0 = (bMin - ro) * invRd;
  vec3 t1 = (bMax - ro) * invRd;
  vec3 tMinV = min(t0, t1);
  vec3 tMaxV = max(t0, t1);
  float tN = max(max(tMinV.x, tMinV.y), tMinV.z);
  float tF = min(min(tMaxV.x, tMaxV.y), tMaxV.z);
  vec3 sgn = -sign(invRd);
  outN = sgn * step(tMinV.yzx, tMinV.xyz) * step(tMinV.zxy, tMinV.xyz);
  return vec2(tN, tF);
}

float sdBox2D(vec2 p, vec2 b) {
  vec2 q = abs(p) - b;
  return length(max(q, vec2(0.0))) + min(max(q.x, q.y), 0.0);
}

// Analytical vertical capped cylinder intersection (centerXZ, yBot..yTop, radius)
float iVertCyl(vec3 ro, vec3 rd, vec2 cenXZ, float yBot, float yTop, float rad, out vec3 outN) {
  outN = vec3(0.0, 1.0, 0.0);
  vec2 oc = ro.xz - cenXZ;
  float a = dot(rd.xz, rd.xz);
  float tBest = 1e9;

  if (a > 1e-6) {
    float b = dot(oc, rd.xz);
    float c = dot(oc, oc) - rad * rad;
    float disc = b * b - a * c;
    if (disc >= 0.0) {
      float tSide = (-b - sqrt(disc)) / a;
      if (tSide > 0.001) {
        float yS = ro.y + rd.y * tSide;
        if (yS >= yBot && yS <= yTop) {
          tBest = tSide;
          vec2 nXZ = normalize(oc + rd.xz * tSide);
          outN = vec3(nXZ.x, 0.0, nXZ.y);
        }
      }
    }
  }

  // Top cap check (only visible when camera is above yTop)
  if (rd.y < -1e-5) {
    float tTop = (yTop - ro.y) / rd.y;
    if (tTop > 0.001 && tTop < tBest) {
      vec2 pTop = oc + rd.xz * tTop;
      if (dot(pTop, pTop) <= rad * rad) {
        tBest = tTop;
        outN = vec3(0.0, 1.0, 0.0);
      }
    }
  }
  return tBest;
}

// =========================================================================
// DIRECTIONAL GLASS CAST SHADOW + CURVATURE-FOCUSED PRISMATIC CAUSTIC POOL
// Strictly nested INSIDE the directional lower-right shadow core (ZERO underglow!)
// =========================================================================
vec3 applyGlassShadowAndCaustics(vec3 baseCol, vec3 pSurf, float coc) {
  // Single-pass analytic projection upward along L_KEY from pSurf to curved glass surface H(xz)
  vec2 lStep = L_KEY.xz / max(L_KEY.y, 0.25);
  vec2 pProj = pSurf.xz + lStep * max(0.76 - pSurf.y, 0.14);

  float hG, lapG;
  vec2 gradG;
  evalYieldHeightGradCurv(clamp(pProj, vec2(-GX, -GZ), vec2(GX, GZ)), hG, gradG, lapG);
  float dzH = max(hG - 0.5 * SLAB_T - pSurf.y, 0.10);
  pProj = pSurf.xz + lStep * dzH;

  // Distance to projected glass rectangle [-GX, GX] x [-GZ, GZ]
  float dSh = sdBox2D(pProj, vec2(GX, GZ));
  float pen = 0.048 + 0.155 * dzH + coc * 0.065;
  float shMask = smoothDown(-pen * 0.30, pen, dSh);
  if (shMask < 0.002) return baseCol;

  // Spectral jewel tint matching the overhead yield-curve coordinate that blocks/focuses the light!
  float uP = clamp(pProj.x / GX, -1.0, 1.0);
  float hNormP = clamp((hG - 0.35) / 0.88, 0.0, 1.0);
  float tColP = clamp(0.66 * (0.5 * (uP + 1.0)) + 0.34 * hNormP, 0.0, 1.0);
  vec3 sig, jGlow, caustCol, nRim;
  getYieldGlassOptics(tColP, sig, jGlow, caustCol, nRim);

  // Grounded cool-slate architectural directional shadow (ZERO uniform cyan wash!)
  float slopeTilt = clamp(length(gradG), 0.0, 1.4);
  float edgeRimDark = smoothstep(-0.28, 0.02, dSh) * shMask;
  vec3 shColor = mix(vec3(0.46, 0.54, 0.64), caustCol * 0.34 + vec3(0.26), 0.18);
  vec3 shadowed = baseCol * mix(vec3(1.0), shColor, shMask * (0.58 + 0.20 * edgeRimDark + 0.06 * slopeTilt));

  // SURFACE-CURVATURE-DRIVEN REFRACTIVE CAUSTIC LIGHT RIBBONS (Laplacian focusing inside directional shadow core!)
  // Convex wave lenses (lapG < 0) & wave-inflection fold caustics focus bright sapphire->cerulean->emerald light ribbons
  // sharply across the darker cool-slate shadow on the white alabaster plinth!
  float inCore = smoothstep(0.06, 0.24, -dSh) * shMask;
  float onPlinthGate = (pSurf.y > 0.05) ? 1.0 : 0.34;
  float cocSoft = 1.0 + coc * 0.85;

  // Primary convex lens focus ribbon (sharp bright refractive band where Laplacian lapG peaks negative! Fast rational Gaussian!)
  float fLens1 = (lapG + 0.92) / (0.62 * cocSoft);
  float r1d = 1.0 + 0.55 * fLens1 * fLens1;
  float ribbon1 = 1.0 / (r1d * r1d);
  // Secondary conjugate fold-caustic ribbon following opposite wave inflection + diagonal slope focus
  float fLens2 = (lapG - 1.18) / (0.58 * cocSoft);
  float r2d = 1.0 + 0.55 * fLens2 * fLens2;
  float ribbon2 = (1.0 / (r2d * r2d)) * 0.72;
  // Crisp thin bevel-edge prismatic caustic cusp hugging strictly inside the lower-right glass rim shadow
  float rc = (dSh + 0.13) / (0.055 * cocSoft + 0.020 * dzH);
  float rcd = 1.0 + 0.55 * rc * rc;
  float rimCusp = (1.0 / (rcd * rcd)) * shMask * smoothstep(0.03, 0.11, -dSh);

  // Darken shadow troughs cleanly between caustic ribbons for unmistakable optical focus contrast!
  float focusSum = clamp(ribbon1 * 1.25 + ribbon2 * 0.80 + rimCusp * 0.90, 0.0, 1.45);
  float troughMask = inCore * smoothDown(0.08, 0.50, focusSum);
  shadowed *= (1.0 - troughMask * 0.24 * onPlinthGate);

  // Focused luminous sapphire-cerulean-emerald prismatic caustic ribbons shining crisply OVER the darker cool-slate shadow!
  float caustMix = clamp((inCore * (0.96 * ribbon1 + 0.62 * ribbon2) + rimCusp * 0.76) * onPlinthGate, 0.0, 0.95);
  vec3 causticCore = mix(caustCol * 1.12, vec3(0.94, 0.99, 1.00), clamp(0.36 + 0.44 * ribbon1, 0.0, 0.80));
  shadowed = mix(shadowed, causticCore * (0.88 + 0.24 * baseCol), caustMix * 0.84);
  // Hot bright prism core along the peak focusing caustic crest
  shadowed += mix(caustCol, vec3(1.02, 1.04, 1.06), 0.58) * (inCore * ribbon1 * ribbon1 * 0.28 * onPlinthGate);

  return shadowed;
}

// Ultra-lean refracted plinth coordinate grid (dedicated for Snell refraction inside shadeGlassSlab -> cuts LLVM IR in half!)
vec3 evalRefractedPlinthGrid(vec2 pXZ, float filterW) {
  vec2 dg = (pXZ - vec2(-0.55, -0.35)) * 0.42;
  float deckGrad = 1.0 / (1.0 + dot(dg, dg));
  vec3 col = mix(vec3(0.84, 0.88, 0.92), vec3(0.96, 0.98, 1.00), 0.35 + 0.52 * deckGrad) * (0.86 + 0.14 * deckGrad);

  if (abs(pXZ.x) <= GX + 0.06 && abs(pXZ.y) <= GZ + 0.06) {
    float stepX = (2.0 * GX) / 12.0;
    float stepZ = (2.0 * GZ) / 8.0;
    float gx = (pXZ.x + GX) / stepX;
    float gz = (pXZ.y + GZ) / stepZ;

    float dGridX = abs(fract(gx + 0.5) - 0.5) * stepX;
    float dGridZ = abs(fract(gz + 0.5) - 0.5) * stepZ;
    float dMajX  = abs(fract(gx * 0.5 + 0.5) - 0.5) * (2.0 * stepX);
    float dMajZ  = abs(fract(gz * 0.5 + 0.5) - 0.5) * (2.0 * stepZ);

    float inDom = smoothDown(GX, GX + 0.02, abs(pXZ.x)) * smoothDown(GZ, GZ + 0.02, abs(pXZ.y));
    float minW = max(0.0075, filterW * 1.05);
    float majW = max(0.0115, filterW * 1.15);
    float covMin = max(smoothDown(0.0, minW, dGridX), smoothDown(0.0, minW, dGridZ)) * clamp(0.0052 / minW, 0.25, 1.0) * inDom;
    float covMaj = max(smoothDown(0.0, majW, dMajX),  smoothDown(0.0, majW, dMajZ))  * clamp(0.0085 / majW, 0.30, 1.0) * inDom;

    col = mix(col, vec3(0.46, 0.56, 0.68), covMin * 0.62);
    col = mix(col, vec3(0.20, 0.30, 0.44), covMaj * 0.88);
  }
  // Soft refracted floor-collar contact AO grounding the continuous Snell-refracted rear stanchions onto the plinth!
  float rStRefr = length(abs(pXZ) - vec2(1.22, 0.82));
  if (rStRefr < 0.14) {
    float aoRefr = exp(-max(rStRefr - R_COLLAR, 0.0) / 0.034) * 0.48;
    col *= (1.0 - aoRefr);
  }
  return col;
}

// =========================================================================
// MACHINED ARCHITECTURAL PLINTH TOP DECK MARKINGS (Engraved Grid, Vernier Ticks,
// Recessed Corner Anchor Pins & Stanchion Contact Shadows — ZERO Text/Trademarks!)
// =========================================================================
vec3 evalPlinthDeckSurface(vec2 pXZ, float filterW, float coc) {
  // Subtle directional studio lighting gradient across matte-alabaster architectural ceramic-stone deck
  float deckGrad = exp(-dot((pXZ - vec2(-0.55, -0.35)) * 0.42, (pXZ - vec2(-0.55, -0.35)) * 0.42));
  vec3 col = mix(vec3(0.860, 0.892, 0.930), vec3(0.955, 0.972, 0.992), 0.35 + 0.52 * deckGrad);

  // Subtle alabaster fine ceramic stone micro-texture (Nyquist safe)
  float g1 = vnoise(pXZ * 54.0 + vec2(3.1, 17.4)) - 0.5;
  col *= 1.0 + g1 * 0.012 * (1.0 - 0.65 * coc);

  // 1) Crisp CNC-Mitered 90-deg Anodized Perimeter Border Channel (Chebyshev max -> razor 90-deg corners, ZERO rounded loop!)
  vec2 qFrame = abs(pXZ) - vec2(GX + 0.055, GZ + 0.055);
  float dFrame = abs(max(qFrame.x, qFrame.y));
  float fwFrame = max(0.0078, filterW * 1.15);
  float attFrame = clamp(0.0078 / max(fwFrame, 1e-4), 0.24, 1.0);
  float frameCov = smoothDown(0.0, fwFrame, dFrame) * attFrame;
  col = mix(col, vec3(0.32, 0.42, 0.54), frameCov * 0.80);

  // 2) Crisp Anti-Aliased Slate-Grey Engraved Tenor (12 cols) x Time (8 rows) Coordinate Grid!
  if (abs(pXZ.x) <= GX + 0.025 && abs(pXZ.y) <= GZ + 0.025) {
    float stepX = (2.0 * GX) / 12.0; // 12 tenor grid cells (major every 2 -> 6 bands: 1Y..30Y)
    float stepZ = (2.0 * GZ) / 8.0;  // 8 time-series grid cells (major every 2)

    float gx = (pXZ.x + GX) / stepX;
    float gz = (pXZ.y + GZ) / stepZ;

    float dGridX = abs(fract(gx + 0.5) - 0.5) * stepX;
    float dGridZ = abs(fract(gz + 0.5) - 0.5) * stepZ;

    float dMajX = abs(fract(gx * 0.5 + 0.5) - 0.5) * (2.0 * stepX);
    float dMajZ = abs(fract(gz * 0.5 + 0.5) - 0.5) * (2.0 * stepZ);

    float inDomain = smoothDown(GX, GX + max(0.01, filterW), abs(pXZ.x))
                   * smoothDown(GZ, GZ + max(0.01, filterW), abs(pXZ.y));

    float minW = max(0.0044, filterW * 1.05);
    float majW = max(0.0076, filterW * 1.10);

    float attMin = clamp(0.0048 / max(minW, 1e-4), 0.25, 1.0);
    float attMaj = clamp(0.0080 / max(majW, 1e-4), 0.30, 1.0);

    float covMin = max(smoothDown(0.0, minW, dGridX), smoothDown(0.0, minW, dGridZ)) * attMin * inDomain;
    float covMaj = max(smoothDown(0.0, majW, dMajX),  smoothDown(0.0, majW, dMajZ))  * attMaj * inDomain;

    float covNode = smoothDown(0.0, majW * 1.35, length(vec2(dMajX, dMajZ)) - 0.014) * attMaj * inDomain;

    vec3 minInk = vec3(0.50, 0.59, 0.70);
    vec3 majInk = vec3(0.24, 0.34, 0.46);
    col = mix(col, minInk, covMin * 0.48);
    col = mix(col, majInk, clamp(covMaj * 0.78 + covNode * 0.32, 0.0, 0.92));
  }

  // 3) Fine Laser-Etched Graduation Vernier Ticks along Front (+Z) and Right/Left (+-X) Plinth Bevel Margins
  {
    float aaT = max(0.0042, filterW * 1.08);
    float attT = clamp(0.0045 / aaT, 0.22, 1.0);
    // Front (+Z) tenor vernier ruler (z in [1.06 .. 1.16], x in [-GX .. +GX])
    if (pXZ.y > GZ + 0.065 && pXZ.y < PLINTH_HZ - 0.045 && abs(pXZ.x) <= GX + 0.01) {
      float subStep = (2.0 * GX) / 36.0;
      float uTick = (pXZ.x + GX) / subStep;
      float dSub = abs(fract(uTick + 0.5) - 0.5) * subStep;
      float dBig = abs(fract(uTick / 3.0 + 0.5) - 0.5) * (subStep * 3.0);
      bool isBig = (dBig < 0.012);
      float tLen = isBig ? 0.072 : 0.038;
      float zBand = smoothstep(GZ + 0.078, GZ + 0.088, pXZ.y) * smoothDown(GZ + 0.082 + tLen, GZ + 0.094 + tLen, pXZ.y);
      float covT = smoothDown(0.0, isBig ? aaT * 1.35 : aaT, dSub) * zBand * attT;
      col = mix(col, isBig ? vec3(0.20, 0.29, 0.40) : vec3(0.42, 0.52, 0.62), covT * (isBig ? 0.85 : 0.58));
    }
    // Right (+X) & Left (-X) time-horizon vernier ruler (|x| in [1.45 .. 1.56], z in [-GZ .. +GZ])
    if (abs(pXZ.x) > GX + 0.065 && abs(pXZ.x) < PLINTH_HX - 0.045 && abs(pXZ.y) <= GZ + 0.01) {
      float subStepZ = (2.0 * GZ) / 24.0;
      float vTick = (pXZ.y + GZ) / subStepZ;
      float dSubZ = abs(fract(vTick + 0.5) - 0.5) * subStepZ;
      float dBigZ = abs(fract(vTick / 3.0 + 0.5) - 0.5) * (subStepZ * 3.0);
      bool isBigZ = (dBigZ < 0.012);
      float tLenZ = isBigZ ? 0.070 : 0.036;
      float ax = abs(pXZ.x);
      float xBand = smoothstep(GX + 0.078, GX + 0.088, ax) * smoothDown(GX + 0.082 + tLenZ, GX + 0.094 + tLenZ, ax);
      float covTZ = smoothDown(0.0, isBigZ ? aaT * 1.35 : aaT, dSubZ) * xBand * attT;
      col = mix(col, isBigZ ? vec3(0.20, 0.29, 0.40) : vec3(0.42, 0.52, 0.62), covTZ * (isBigZ ? 0.85 : 0.58));
    }

    // 4) 4 True 3D Recessed Counterbore & Chamfered Anodized-Titanium Hex-Socket Cap Fasteners at (+-1.505, +-1.125)
    vec2 pinCen = vec2(sign(pXZ.x) * 1.505, sign(pXZ.y) * 1.125);
    vec2 pPin = pXZ - pinCen;
    float rPin = length(pPin);
    if (rPin < 0.062) {
      vec2 radHat = pPin / max(rPin, 1e-5);
      float litSide = dot(radHat, normalize(L_KEY.xz)); // +1 facing toward key light, -1 away
      float aaP = max(0.0022, filterW * 1.10);

      // Outer 3D chamfered alabaster counterbore rim (lit on far inner wall, shadowed on near inner wall!)
      float outerCham = smoothstep(0.036, 0.044, rPin) * smoothDown(0.044, 0.052 + aaP, rPin);
      vec3 chamShade = mix(vec3(0.98, 0.99, 1.00), vec3(0.56, 0.64, 0.74), 0.5 + 0.5 * litSide);
      col = mix(col, chamShade, outerCham * 0.85);

      // Deep shadowed recessed counterbore well cavity (r in 0.028 .. 0.040)
      float boreMask = smoothDown(0.039 - aaP, 0.041 + aaP, rPin);
      float boreWallLit = clamp(0.28 + 0.68 * max(-litSide, 0.0), 0.14, 0.92);
      col = mix(col, vec3(0.26, 0.34, 0.44) * boreWallLit, boreMask * 0.92);

      // Chamfered CNC satin-titanium socket cap screw head seated inside counterbore (r <= 0.031)
      float headMask = smoothDown(0.030 - aaP, 0.032 + aaP, rPin);
      if (headMask > 0.01) {
        float bevelSlope = smoothstep(0.021, 0.030, rPin);
        vec3 nCap = normalize(vec3(radHat.x * bevelSlope * 0.78, 1.0, radHat.y * bevelSlope * 0.78));
        float capDiff = 0.24 + 0.56 * max(dot(nCap, L_KEY), 0.0) + 0.28 * max(dot(nCap, L_FILL), 0.0);
        float capSpec = fastSpec(max(dot(nCap, normalize(L_KEY + vec3(-0.35, 0.55, 0.75))), 0.0), 120.0);
        vec3 capCol = mix(vec3(0.18, 0.25, 0.34), vec3(0.74, 0.82, 0.90), capDiff) + vec3(0.96, 0.99, 1.00) * capSpec * 0.75;

        // Crisp dark 6-sided recessed Allen hex socket centered in cap head!
        vec2 ap = abs(pPin);
        float dHex = max(ap.x * 0.866025 + ap.y * 0.5, ap.y) - 0.0125;
        float hexMask = smoothDown(-aaP, aaP, dHex);
        float hexLit = clamp(0.12 + 0.36 * max(-litSide, 0.0), 0.08, 0.48);
        capCol = mix(capCol, vec3(0.16, 0.22, 0.30) * hexLit, hexMask * 0.95);
        col = mix(col, capCol, headMask);
      }
    }
  }

  // 5) Grounded Contact AO & Directional Cast Shadows from the 4 Corner Cylindrical Stanchions onto Plinth Deck!
  {
    vec2 shDir = -L_KEY.xz / max(L_KEY.y, 0.25);
    float stanOcc = 0.0;
    for (int i = 0; i < 4; i++) {
      vec2 sc = STANCHIONS[i];
      vec2 rel = pXZ - sc;
      float r = length(rel);
      float collarAO = exp(-max(r - R_COLLAR, 0.0) / (0.024 + coc * 0.012)) * 0.58;
      float proj = dot(rel, normalize(shDir));
      if (proj > 0.0 && proj < 0.72) {
        float perp = abs(dot(rel, vec2(-shDir.y, shDir.x)) / max(length(shDir), 1e-4));
        float sW = R_STAN * (1.1 + proj * 0.85) + coc * 0.014;
        float rodSh = smoothDown(sW * 0.4, sW * 1.6, perp) * smoothDown(0.55, 0.72, proj) * 0.36;
        stanOcc = max(stanOcc, rodSh);
      }
      stanOcc = max(stanOcc, collarAO);
    }
    // Grounded contact AO + subtle directional shadow from Back-Left Vertical Y-Axis Scale Rail!
    vec2 relSc = pXZ - SCALE_POS;
    float rSc = length(relSc);
    stanOcc = max(stanOcc, exp(-max(rSc - 0.048, 0.0) / (0.024 + coc * 0.012)) * 0.56);
    float projSc = dot(relSc, normalize(shDir));
    if (projSc > 0.0 && projSc < 0.85) {
      float perpSc = abs(dot(relSc, vec2(-shDir.y, shDir.x)) / max(length(shDir), 1e-4));
      float sWSc = R_SCALE_POST * (1.2 + projSc * 0.75) + coc * 0.016;
      stanOcc = max(stanOcc, smoothDown(sWSc * 0.4, sWSc * 1.6, perpSc) * smoothDown(0.65, 0.85, projSc) * 0.34);
    }
    col *= (1.0 - clamp(stanOcc, 0.0, 0.66));
  }

  // 6) Apply Directional Yield-Curve Glass Shadow + Curvature-Focused Sapphire-Teal-Emerald Caustics!
  col = applyGlassShadowAndCaustics(col, vec3(pXZ.x, Y_PLINTH, pXZ.y), coc);

  return col;
}

// =========================================================================
// STUDIO SWEEP FLOOR SHADING (y = 0): Plinth Grounding AO + Cast Shadows + Glass Overflow Shadow
// =========================================================================
vec3 shadeStudioFloor(vec3 ro, vec3 rd, float focusDist, vec3 cycloramaCol, out float tFloorOut) {
  tFloorOut = 1e9;
  if (rd.y >= -0.004) return cycloramaCol;
  float tFloor = -ro.y / rd.y;
  if (tFloor <= 0.0 || tFloor > 45.0) return cycloramaCol;
  tFloorOut = tFloor;

  vec3 pW = ro + rd * tFloor;
  float dBase = sdBox2D(pW.xz, vec2(BASE_HX, BASE_HZ));
  if (dBase > 1.80) return cycloramaCol;

  float coc = smoothstep(0.42, 2.20, abs(tFloor - focusDist));
  vec2 shDir = -L_KEY.xz / max(L_KEY.y, 0.30);

  // Tight grounded perimeter contact AO wrapping ALL 4 edges of the brushed-titanium lower base flange!
  float aoTight = exp(-max(dBase, 0.0) / (0.036 + coc * 0.022)) * 0.78;
  float aoMid   = exp(-max(dBase, 0.0) / (0.165 + coc * 0.048)) * 0.28;

  // Directional lower-right studio softbox cast shadow from the plinth body (softens naturally with rear DOF!)
  float dShPlinth = sdBox2D(pW.xz - shDir * Y_PLINTH * 1.15, vec2(PLINTH_HX, PLINTH_HZ));
  float dShBroad  = sdBox2D(pW.xz - shDir * Y_PLINTH * 2.15, vec2(PLINTH_HX, PLINTH_HZ));
  float shTight = smoothDown(-0.02, 0.14 + coc * 0.12, dShPlinth);
  float shBroad = smoothDown(-0.03, 0.36 + coc * 0.18, dShBroad);

  float occ = clamp(aoTight + aoMid * 0.70 + shTight * 0.38 + shBroad * 0.16, 0.0, 0.80);
  vec3 col = cycloramaCol * mix(vec3(0.54, 0.63, 0.74), vec3(1.0), 1.0 - occ);

  // Where the elevated yield-curve glass projects beyond the right/front edge of the plinth, cast subtle tinted caustic onto floor!
  if (dBase < 1.35 && (pW.x > PLINTH_HX - 0.30 || pW.z > PLINTH_HZ - 0.30)) {
    col = applyGlassShadowAndCaustics(col, pW, coc);
  }

  // Subtle matte-satin Fresnel dome sheen on alabaster studio tabletop
  float ndvF = clamp(-rd.y, 0.0, 1.0);
  float fresF = 0.020 + 0.12 * pow4(1.0 - ndvF);
  col = mix(col, sampleStudioEnv(reflect(rd, vec3(0.0, 1.0, 0.0))), fresF * 0.16 * smoothDown(1.35, 1.80, dBase));

  return col;
}

// Analytical sphere intersection for 5 crystal/platinum benchmark yield-curve data-node beads
float iSphere(vec3 ro, vec3 rd, vec3 cen, float rad, out vec3 outN) {
  vec3 oc = ro - cen;
  float b = dot(oc, rd);
  float c = dot(oc, oc) - rad * rad;
  float disc = b * b - c;
  if (disc < 0.0) { outN = vec3(0.0, 1.0, 0.0); return 1e9; }
  float t = -b - sqrt(disc);
  if (t <= 0.001) { outN = vec3(0.0, 1.0, 0.0); return 1e9; }
  outN = normalize((oc + rd * t) / rad);
  return t;
}

// =========================================================================
// TRACE SOLID RIG: 2-Tier Plinth + 4 Brushed-Titanium Stanchions +
//                  Vertical Y-Axis Graduated Scale Rail + 5 Crystal/Platinum Data Nodes
// =========================================================================
int traceSolidRig(vec3 ro, vec3 rd, out float tHit, out vec3 nHit, out float edgeProx, out int subPart) {
  vec3 invRd = 1.0 / (rd + vec3(lessThan(abs(rd), vec3(1e-6))) * 1e-6);
  tHit = 1e9;
  nHit = vec3(0.0, 1.0, 0.0);
  edgeProx = 1.0;
  subPart = 0;
  int matId = MAT_NONE;

  vec3 nTmp;
  vec2 bb = iBox(ro, rd, invRd, vec3(-BASE_HX - 0.02, 0.0, -BASE_HZ - 0.02),
                 vec3(BASE_HX + 0.02, Y_GLASS_MAX + 0.06, BASE_HZ + 0.02), nTmp);
  if (bb.x > bb.y || bb.y < 0.0) return MAT_NONE;

  // 1) Upper Matte-Alabaster Calibrated Plinth Deck (true edge distance EXCLUDING hit face -> never 0 across deck!)
  vec2 hPlinth = iBox(ro, rd, invRd, vec3(-PLINTH_HX, Y_BASE_TOP, -PLINTH_HZ),
                      vec3(PLINTH_HX, Y_PLINTH, PLINTH_HZ), nTmp);
  if (hPlinth.x <= hPlinth.y && hPlinth.x > 0.001 && hPlinth.x < tHit) {
    tHit = hPlinth.x; nHit = nTmp; matId = MAT_PLINTH;
    vec3 p = ro + rd * tHit;
    float eX = PLINTH_HX - abs(p.x), eZ = PLINTH_HZ - abs(p.z);
    float eY = min(Y_PLINTH - p.y, p.y - Y_BASE_TOP);
    edgeProx = (abs(nTmp.y) > 0.5) ? min(eX, eZ) : ((abs(nTmp.x) > 0.5) ? min(eZ, eY) : min(eX, eY));
  }

  // 2) Lower Brushed Silver-Titanium Skirt Flange
  vec2 hBase = iBox(ro, rd, invRd, vec3(-BASE_HX, 0.0, -BASE_HZ),
                    vec3(BASE_HX, Y_BASE_TOP, BASE_HZ), nTmp);
  if (hBase.x <= hBase.y && hBase.x > 0.001 && hBase.x < tHit) {
    tHit = hBase.x; nHit = nTmp; matId = MAT_BASE;
    vec3 p = ro + rd * tHit;
    float eX = BASE_HX - abs(p.x), eZ = BASE_HZ - abs(p.z);
    float eY = min(Y_BASE_TOP - p.y, p.y);
    edgeProx = (abs(nTmp.y) > 0.5) ? min(eX, eZ) : ((abs(nTmp.x) > 0.5) ? min(eZ, eY) : min(eX, eY));
  }

  // 3) 4 Precision CNC Brushed-Titanium Corner Coordinate Stanchions (Stepped Chamfer Collar + Rod + Top Saddle)
  for (int i = 0; i < 4; i++) {
    vec2 sc = STANCHIONS[i];
    vec2 oc = ro.xz - sc;
    float a = dot(rd.xz, rd.xz);
    float tProj = clamp(-dot(oc, rd.xz) / max(a, 1e-6), 0.0, 20.0);
    vec2 closest = oc + rd.xz * tProj;
    if (dot(closest, closest) > (R_COLLAR + 0.015) * (R_COLLAR + 0.015)) continue;

    float hBotGlass = evalYieldHeight(sc) - SLAB_T - 0.008;
    vec3 nC;
    // Lower wide chamfered base collar
    float tC = iVertCyl(ro, rd, sc, Y_PLINTH, Y_PLINTH + H_COLLAR * 0.68, R_COLLAR, nC);
    if (tC < tHit) { tHit = tC; nHit = nC; matId = MAT_STANCHION; subPart = 1; edgeProx = 0.003; }
    // Stepped upper collar sleeve
    float tC2 = iVertCyl(ro, rd, sc, Y_PLINTH + H_COLLAR * 0.64, Y_PLINTH + H_COLLAR * 1.18, R_COLLAR * 0.68, nC);
    if (tC2 < tHit) { tHit = tC2; nHit = nC; matId = MAT_STANCHION; subPart = 3; edgeProx = 0.003; }
    // Main slender CNC brushed-titanium rod
    float tR = iVertCyl(ro, rd, sc, Y_PLINTH + H_COLLAR, hBotGlass, R_STAN, nC);
    if (tR < tHit) { tHit = tR; nHit = nC; matId = MAT_STANCHION; subPart = 0; edgeProx = 0.003; }
    // Top underside chamfered dark-anodized compression saddle collar meeting glass underside cleanly
    float tS = iVertCyl(ro, rd, sc, hBotGlass - H_SADDLE, hBotGlass, R_SADDLE, nC);
    if (tS < tHit) { tHit = tS; nHit = nC; matId = MAT_STANCHION; subPart = 2; edgeProx = 0.003; }
  }

  // 4) Minimalist Vertical Y-Axis Graduated Scale Rail at Back-Left Corner (O(1) tight box gated!)
  vec2 bbSc = iBox(ro, rd, invRd,
                   vec3(SCALE_POS.x - 0.06, Y_PLINTH, SCALE_POS.y - 0.06),
                   vec3(SCALE_POS.x + 0.12, SCALE_Y_TOP + 0.04, SCALE_POS.y + 0.06), nTmp);
  if (bbSc.x <= bbSc.y && bbSc.y > 0.0 && bbSc.x < tHit) {
    vec3 nC;
    // Chamfered base mount collar
    float tSB = iVertCyl(ro, rd, SCALE_POS, Y_PLINTH, Y_PLINTH + 0.032, 0.046, nC);
    if (tSB < tHit) { tHit = tSB; nHit = nC; matId = MAT_SCALE_RAIL; subPart = 0; edgeProx = 0.003; }
    // Sleek vertical dark-anodized graphite-titanium scale mast
    float tSM = iVertCyl(ro, rd, SCALE_POS, Y_PLINTH + 0.025, SCALE_Y_TOP, R_SCALE_POST, nC);
    if (tSM < tHit) { tHit = tSM; nHit = nC; matId = MAT_SCALE_RAIL; subPart = 1; edgeProx = 0.003; }
    // Crisp machined top finial cap
    float tSC = iSphere(ro, rd, vec3(SCALE_POS.x, SCALE_Y_TOP, SCALE_POS.y), R_SCALE_POST * 1.15, nC);
    if (tSC < tHit) { tHit = tSC; nHit = nC; matId = MAT_SCALE_RAIL; subPart = 2; edgeProx = 0.003; }
    // 7 Horizontal Satin-Platinum Yield Elevation Graduation Tick Fins (0.30 .. 1.20, alternating major/minor!)
    for (int k = 0; k < 7; k++) {
      float yTick = 0.30 + float(k) * 0.15;
      bool isMaj = (k == 0 || k == 2 || k == 4 || k == 6);
      float finLen = isMaj ? 0.088 : 0.052;
      float finH   = isMaj ? 0.0075 : 0.0052;
      vec2 hFin = iBox(ro, rd, invRd,
                       vec3(SCALE_POS.x + 0.004, yTick - finH, SCALE_POS.y - 0.0085),
                       vec3(SCALE_POS.x + 0.004 + finLen, yTick + finH, SCALE_POS.y + 0.0085), nC);
      if (hFin.x <= hFin.y && hFin.x > 0.001 && hFin.x < tHit) {
        tHit = hFin.x; nHit = nC; matId = MAT_SCALE_RAIL; subPart = isMaj ? 2 : 3; edgeProx = 0.003;
      }
    }
  }

  // 5) 5 Crisp Luminous Crystal/Platinum Data-Node Beads seated cleanly on Primary Maturity Ridge (z = RIDGE_Z)!
  //    Fast 2D ray-cylinder proximity skip BEFORE evalYieldHeight -> skips 99.6% of pixels with ZERO trig!
  vec2 bbNd = iBox(ro, rd, invRd,
                   vec3(-1.18, 0.25, RIDGE_Z - 0.065),
                   vec3( 1.18, 1.38, RIDGE_Z + 0.065), nTmp);
  if (bbNd.x <= bbNd.y && bbNd.y > 0.0 && bbNd.x < tHit) {
    float aXZ = max(dot(rd.xz, rd.xz), 1e-6);
    for (int i = 0; i < 5; i++) {
      float nx = NODE_XS[i];
      vec2 ocN = ro.xz - vec2(nx, RIDGE_Z);
      float tPrN = clamp(-dot(ocN, rd.xz) / aXZ, 0.0, 20.0);
      vec2 clN = ocN + rd.xz * tPrN;
      if (dot(clN, clN) > 0.0024) continue; // (0.049)^2 -> instant O(1) skip for 99.6% of rays!

      float hy = evalYieldHeight(vec2(nx, RIDGE_Z));
      vec3 nN;
      float rCup = R_NODE * 1.12;
      float tCup = iVertCyl(ro, rd, vec2(nx, RIDGE_Z), hy - 0.003, hy + 0.014, rCup, nN);
      if (tCup < tHit) {
        tHit = tCup; nHit = nN; matId = MAT_DATA_NODE; subPart = 10 + i;
        edgeProx = abs(dot(nN, rd));
      }
      float tSph = iSphere(ro, rd, vec3(nx, hy + 0.025, RIDGE_Z), R_NODE, nN);
      if (tSph < tHit) {
        tHit = tSph; nHit = nN; matId = MAT_DATA_NODE; subPart = i;
        edgeProx = abs(dot(nN, rd));
      }
    }
  }

  return matId;
}

// =========================================================================
// SHADE SOLID RIG (Plinth, Brushed-Titanium Stanchions, Scale Rail & Data Nodes)
// =========================================================================
vec3 shadeSolidRig(vec3 ro, vec3 rd, float tHit, vec3 nGeom, int matId, int subPart, float focusDist) {
  vec3 p = ro + rd * tHit;
  vec3 V = -rd;
  vec3 H_KEY  = normalize(L_KEY + V);
  vec3 H_FILL = normalize(L_FILL + V);
  vec3 H_RIM  = normalize(L_RIM + V);
  float coc = smoothstep(0.42, 2.20, abs(tHit - focusDist));
  float pxWorld = (tHit / FOCAL) * (2.0 / max(uRes.y, 1.0));
  float filterW = sqrt(pxWorld * pxWorld * 1.15 + (coc * 0.044) * (coc * 0.044));

  // Case 1: High-Contrast CNC Lathe-Turned Brushed Titanium Stanchions & Chamfered Mounting Collars!
  if (matId == MAT_STANCHION) {
    vec3 N = nGeom;
    // Chamfer top edges of base collar & stepped sleeve for razor specular bevels!
    if (subPart == 1 || subPart == 3) {
      float yTopC = (subPart == 1) ? (Y_PLINTH + H_COLLAR * 0.68) : (Y_PLINTH + H_COLLAR * 1.18);
      if (N.y < 0.5 && yTopC - p.y < 0.008) {
        N = normalize(N + vec3(0.0, smoothDown(0.0, 0.008, yTopC - p.y) * 0.85, 0.0));
      }
    }
    float az = atan(N.z, N.x);
    float brush = (vnoise(vec2(az * 16.0, p.y * 240.0)) - 0.5) * 0.18 * (1.0 - 0.65 * coc);
    float ndlKey  = clamp(dot(N, L_KEY) * 0.54 + 0.46, 0.0, 1.0);
    float ndlFill = clamp(dot(N, L_FILL) * 0.54 + 0.46, 0.0, 1.0);
    float ndv = clamp(dot(N, V), 0.0, 1.0);

    // Rich brushed cylindrical metallic contrast: deep gunmetal studio negative-fill stripe vs bright satin silver!
    float cnb = dot(normalize(vec2(N.x, N.z) + vec2(1e-5)), normalize(vec2(0.76, -0.65))) * 3.2;
    float cylNegBand = 1.0 / (1.0 + cnb * cnb);
    vec3 titDark   = vec3(0.06, 0.10, 0.16);
    vec3 titMid    = (subPart == 2) ? vec3(0.24, 0.31, 0.40) : vec3(0.56, 0.64, 0.74);
    vec3 titBright = vec3(0.97, 0.99, 1.00);

    vec3 envR = sampleStudioEnv(reflect(rd, N));
    float specK = fastSpec(max(dot(N, H_KEY), 0.0), max(220.0 * (1.0 - 0.55 * coc), 18.0));
    float specF = fastSpec(max(dot(N, H_FILL), 0.0), max(165.0 * (1.0 - 0.55 * coc), 16.0));
    float specR = fastSpec(max(dot(N, H_RIM), 0.0), max(140.0 * (1.0 - 0.55 * coc), 16.0));

    vec3 metal = mix(titDark, titMid, clamp(0.14 + 0.54 * ndlKey + 0.24 * ndlFill + brush, 0.0, 1.0));
    metal *= (1.0 - 0.42 * cylNegBand * (1.0 - N.y));
    // Grounded seating groove AO at base floor collar & collar step!
    float botAO = 1.0 - 0.42 * smoothDown(Y_PLINTH, Y_PLINTH + 0.022, p.y);
    float stepGroove = 1.0 - 0.34 * smoothDown(0.0, 0.012, abs(p.y - (Y_PLINTH + H_COLLAR * 0.68)));
    metal *= botAO * stepGroove;

    float fresM = 0.34 + 0.62 * pow4(1.0 - ndv);
    metal = mix(metal, envR * vec3(0.84, 0.90, 0.96), fresM * 0.56);
    metal += titBright * (specK * 1.48 + specF * 0.88 + specR * 0.42);
    return metal;
  }

  // Case 2: Minimalist Vertical Y-Axis Graduated Scale Rail (Dark Satin Anodized Post + Brushed Platinum Ticks!)
  if (matId == MAT_SCALE_RAIL) {
    vec3 N = nGeom;
    float ndv = clamp(dot(N, V), 0.0, 1.0);
    float diff = 0.24 + 0.52 * max(dot(N, L_KEY), 0.0) + 0.26 * max(dot(N, L_FILL), 0.0);
    vec3 envR = sampleStudioEnv(reflect(rd, N));
    float specK = fastSpec(max(dot(N, H_KEY), 0.0), max(200.0 * (1.0 - 0.55 * coc), 18.0));
    float specF = fastSpec(max(dot(N, H_FILL), 0.0), max(150.0 * (1.0 - 0.55 * coc), 16.0));
    bool isBrightTick = (subPart == 2);
    bool isMinorTick  = (subPart == 3);
    vec3 baseM = isBrightTick ? vec3(0.74, 0.81, 0.90) : (isMinorTick ? vec3(0.46, 0.55, 0.66) : vec3(0.14, 0.21, 0.30));
    vec3 col = mix(baseM * diff, envR * (isBrightTick ? vec3(0.95, 0.98, 1.00) : vec3(0.55, 0.64, 0.76)), 0.32 + 0.50 * pow4(1.0 - ndv));
    col += vec3(0.98, 1.00, 1.02) * (specK * (isBrightTick ? 1.40 : 0.92) + specF * 0.58);
    return col;
  }

  // Case 3: 5 Crisp Luminous Crystal/Platinum Benchmark Yield-Curve Data-Node Beads!
  if (matId == MAT_DATA_NODE) {
    vec3 N = nGeom;
    float ndv = clamp(dot(N, V), 0.0, 1.0);
    vec3 envR = sampleStudioEnv(reflect(rd, N));
    float specK = fastSpec(max(dot(N, H_KEY), 0.0), max(380.0 * (1.0 - 0.5 * coc), 24.0));
    float specF = fastSpec(max(dot(N, H_FILL), 0.0), max(280.0 * (1.0 - 0.5 * coc), 20.0));

    if (subPart >= 10) {
      // Precision dark-anodized titanium micro-bezel cup holding crystal node flush on glass curve
      float diffB = 0.22 + 0.56 * max(dot(N, L_KEY), 0.0) + 0.24 * max(dot(N, L_FILL), 0.0);
      vec3 bezel = mix(vec3(0.08, 0.14, 0.22) * diffB, envR * vec3(0.65, 0.75, 0.88), 0.36 + 0.52 * pow4(1.0 - ndv));
      return bezel + vec3(0.98, 1.00, 1.02) * (specK * 1.15 + specF * 0.65);
    }

    // Polished Platinum + Luminous Spectral Sapphire-to-Emerald Optical Crystal Benchmark Sphere!
    float tNode = float(subPart) * 0.25;
    vec3 sig, jGlow, cCol, nRim;
    getYieldGlassOptics(tNode, sig, jGlow, cCol, nRim);

    float fresN = 0.08 + 0.92 * pow4(1.0 - ndv);
    float coreGlow = smoothstep(0.18, 0.92, ndv);
    vec3 platCore = mix(vec3(0.86, 0.94, 1.00), cCol * 1.18 + vec3(0.28), 0.45);
    vec3 jewelBody = mix(nRim * 1.6 + jGlow * 0.45, platCore, coreGlow * 0.82);
    vec3 col = mix(jewelBody, envR * vec3(0.96, 0.99, 1.00), clamp(fresN * 0.78, 0.12, 0.86));
    col += vec3(1.42, 1.46, 1.52) * (specK * 1.65 + specF * 0.95);
    return col;
  }

  // Case 2: Two-Tier Machined Plinth (Alabaster Deck + Brushed Silver-Titanium Skirt)
  float hx = (matId == MAT_BASE) ? BASE_HX : PLINTH_HX;
  float hz = (matId == MAT_BASE) ? BASE_HZ : PLINTH_HZ;
  float topY = (matId == MAT_BASE) ? Y_BASE_TOP : Y_PLINTH;

  float dEdgeX = hx - abs(p.x);
  float dEdgeZ = hz - abs(p.z);
  float dPerim = min(dEdgeX, dEdgeZ);
  float dTop = max(topY - p.y, 0.0);

  // Analytical 45-degree chamfer normal blending along plinth outer perimeter
  float bevW = 0.026 + coc * 0.012;
  float bevMask = max(smoothDown(0.0, bevW, dPerim), smoothDown(0.0, bevW, dTop));
  vec3 N = nGeom;
  if (nGeom.y > 0.5) {
    vec2 gP = vec2(0.0);
    if (dEdgeX < bevW) gP.x += sign(p.x) * smoothDown(0.0, bevW, dEdgeX);
    if (dEdgeZ < bevW) gP.y += sign(p.z) * smoothDown(0.0, bevW, dEdgeZ);
    N = normalize(N + vec3(gP.x, 0.0, gP.y) * 0.82);
  } else if (dTop < bevW) {
    N = normalize(N + vec3(0.0, smoothDown(0.0, bevW, dTop) * 0.78, 0.0));
  }

  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float fres = 0.045 + 0.88 * pow4(1.0 - ndv);
  vec3 envR = sampleStudioEnv(reflect(rd, N));

  if (matId == MAT_BASE) {
    // Machined Brushed Cool Silver-Titanium Lower Flange Skirt
    float brush = (vnoise(vec2((p.x + p.z) * 42.0, p.y * 240.0)) - 0.5) * 0.12 * (1.0 - 0.65 * coc);
    float diff = 0.30 + 0.44 * max(dot(N, L_KEY), 0.0) + 0.28 * max(dot(N, L_FILL), 0.0) + 0.10 * max(dot(N, L_RIM), 0.0);
    float footAO = 1.0 - 0.38 * smoothDown(0.0, 0.020, p.y);
    float stepAO = (nGeom.y > 0.5) ? (1.0 - 0.44 * smoothDown(0.0, 0.042, sdBox2D(p.xz, vec2(PLINTH_HX, PLINTH_HZ)))) : 1.0;

    vec3 titBase = mix(vec3(0.30, 0.38, 0.48), vec3(0.68, 0.75, 0.83), clamp(diff + brush, 0.0, 1.0)) * footAO * stepAO;
    float spK = fastSpec(max(dot(N, H_KEY), 0.0), max(mix(120.0, 280.0, bevMask) * (1.0 - 0.5 * coc), 18.0));
    float spF = fastSpec(max(dot(N, H_FILL), 0.0), max(mix(90.0, 220.0, bevMask) * (1.0 - 0.5 * coc), 16.0));
    vec3 col = mix(titBase, envR * vec3(0.86, 0.90, 0.96), clamp(0.24 + fres * 0.48, 0.18, 0.68));
    col += vec3(1.18, 1.24, 1.30) * (spK * mix(0.45, 1.25, bevMask) + spF * mix(0.28, 0.85, bevMask));
    return col;
  }

  // Upper Matte-Alabaster Calibrated Coordinate Deck & Machined Side Walls
  vec3 surfCol;
  if (nGeom.y > 0.5) {
    surfCol = evalPlinthDeckSurface(p.xz, filterW, coc);
    // Crisp dark-anodized edge accent on outer 3px chamfer so bright plinth separates cleanly from white studio sweep!
    float rimSep = smoothDown(0.0, 0.024 + coc * 0.010, dPerim) * 0.22;
    surfCol *= (1.0 - rimSep);
  } else {
    float diffS = 0.36 + 0.40 * max(dot(N, L_KEY), 0.0) + 0.30 * max(dot(N, L_FILL), 0.0) + 0.10 * max(dot(N, L_RIM), 0.0);
    float seamAO = 1.0 - 0.30 * smoothDown(Y_BASE_TOP, Y_BASE_TOP + 0.024, p.y);
    // Fine recessed architectural trim groove midway down the alabaster plinth side wall
    float gY = (p.y - (Y_BASE_TOP + 0.044)) / 0.008;
    float groove = exp(-gY * gY) * 0.22;
    surfCol = vec3(0.86, 0.90, 0.945) * diffS * seamAO * (1.0 - groove);
  }

  float spK = fastSpec(max(dot(N, H_KEY), 0.0), max(mix(64.0, 240.0, bevMask) * (1.0 - 0.5 * coc), 14.0));
  float spF = fastSpec(max(dot(N, H_FILL), 0.0), max(mix(48.0, 180.0, bevMask) * (1.0 - 0.5 * coc), 14.0));
  vec3 col = mix(surfCol, envR, clamp(fres * mix(0.14, 0.56, bevMask), 0.02, 0.52));
  col += vec3(1.16, 1.22, 1.28) * (spK * mix(0.10, 0.96, bevMask) + spF * mix(0.08, 0.62, bevMask));
  return col;
}

// =========================================================================
// THICK SCULPTED BOROSILICATE GLASS YIELD-CURVE SLAB SDF & TIGHT AABB MARCH
// Smooth C1 machined corner radius R_CORN eliminates front-left bevel vertex pinch!
// =========================================================================
float sdGlassPerim2D(vec2 xz) {
  vec2 q = abs(xz) - vec2(GX - R_CORN, GZ - R_CORN);
  return length(max(q, vec2(0.0))) + min(max(q.x, q.y), 0.0) - R_CORN;
}

float sdGlassSlabFast(vec3 p) {
  float h = evalYieldHeight(p.xz);
  float dY = (abs(p.y - (h - 0.5 * SLAB_T)) - 0.5 * SLAB_T) * 0.72;
  float dEdge = sdGlassPerim2D(p.xz);
  float cSE = (dY + dEdge + CHAM_W) * 0.70710678;
  return smaxP(max(dY, dEdge), cSE, MICRO_FIL);
}

// Exact O(1) Analytical Normal for Thick Curved Glass Slab + Smooth C1 Rounded-Corner 45-deg Chamfers!
vec3 calcGlassNormal(vec3 p, out float isTopFace, out float chamferMask, out float isCutWall, out float hSurf, out vec2 gradSurf) {
  float lapTmp;
  evalYieldHeightGradCurv(p.xz, hSurf, gradSurf, lapTmp);

  float dEdgePerim = max(-sdGlassPerim2D(p.xz), 0.0);
  float yMid = hSurf - 0.5 * SLAB_T;
  bool onTop = (p.y >= yMid);
  float dFaceY = onTop ? max(hSurf - p.y, 0.0) : max(p.y - (hSurf - SLAB_T), 0.0);

  vec3 nAnalyticTop = normalize(vec3(-gradSurf.x, 1.0, -gradSurf.y));
  vec3 nVert = onTop ? nAnalyticTop : -nAnalyticTop;

  // Broad interior top or underside face -> immediate O(1) analytical normal!
  if (dEdgePerim > CHAM_W + 0.008) {
    isTopFace   = onTop ? 1.0 : 0.0;
    chamferMask = 0.0;
    isCutWall   = 0.0;
    return nVert;
  }

  // Exact C1-continuous outward gradient of rounded-rectangle sdGlassPerim2D (ZERO corner vertex pinch!)
  vec2 innerB = vec2(GX - R_CORN, GZ - R_CORN);
  vec2 qC = abs(p.xz) - innerB;
  vec2 sideXZ;
  if (qC.x > 0.0 && qC.y > 0.0) {
    sideXZ = normalize(qC) * sign(p.xz);
  } else {
    sideXZ = (qC.x > qC.y) ? vec2(sign(p.x), 0.0) : vec2(0.0, sign(p.z));
  }
  vec3 nSide = normalize(vec3(sideXZ.x, 0.0, sideXZ.y));

  // Smooth C1 blend between curved top/bottom face, 45-deg machined chamfer bevel, and flat vertical cutaway wall!
  float nearTopBot = smoothDown(CHAM_W * 0.30, CHAM_W * 1.18, dFaceY);
  float nearSide   = smoothDown(CHAM_W * 0.22, CHAM_W * 1.18, dEdgePerim);

  float sideMix = smoothstep(0.001, CHAM_W * 0.94, dFaceY - dEdgePerim + CHAM_W * 0.46);
  vec3 N = normalize(mix(nVert, nSide, sideMix));

  float alignTop = dot(N, nAnalyticTop);
  isTopFace   = smoothstep(0.84, 0.96, alignTop);
  isCutWall   = smoothDown(0.26, 0.56, abs(alignTop));
  chamferMask = clamp(nearTopBot * nearSide, 0.0, 1.0);
  return N;
}

// Exact 2-step secant root-finder on fTop(t) = p.y - H(p.xz) == 0 -> < 2e-5 precision (ZERO sawtooth!)
float solveTopSurface(vec3 ro, vec3 rd, float tA, float fA, float tB, float fB) {
  for (int k = 0; k < 2; k++) {
    float frac = clamp(fA / max(fA - fB, 1e-6), 0.05, 0.95);
    float tM = mix(tA, tB, frac);
    vec3 pM = ro + rd * tM;
    float fM = pM.y - evalYieldHeight(pM.xz);
    if (fM > 0.0) { tA = tM; fA = fM; } else { tB = tM; fB = fM; }
  }
  return mix(tA, tB, clamp(fA / max(fA - fB, 1e-6), 0.0, 1.0));
}

// Exact 2-step secant refinement on chamfered slab SDF (used ONLY near 45-deg perimeter bevels & underside!)
bool refineSlabBracket(vec3 ro, vec3 rd, float tA, float tB, out float tOut) {
  float dA = sdGlassSlabFast(ro + rd * tA);
  float dB = sdGlassSlabFast(ro + rd * tB);
  if (dA <= 0.0) { tOut = tA; return true; }
  if (dB > 0.0) {
    float tMid = 0.5 * (tA + tB);
    float dMid = sdGlassSlabFast(ro + rd * tMid);
    if (dMid <= 0.0) {
      tB = tMid; dB = dMid;
    } else {
      tOut = 1e9;
      return false;
    }
  }
  for (int k = 0; k < 2; k++) {
    float frac = clamp(dA / max(dA - dB, 1e-6), 0.08, 0.92);
    float tM = mix(tA, tB, frac);
    float dM = sdGlassSlabFast(ro + rd * tM);
    if (dM > 0.0) { tA = tM; dA = dM; } else { tB = tM; dB = dM; }
  }
  tOut = mix(tA, tB, clamp(dA / max(dA - dB, 1e-6), 0.0, 1.0));
  return true;
}

bool marchGlassSlab(vec3 ro, vec3 rd, float tMaxLimit, out float tHit, out float minMissD, out float boxSpan) {
  tHit = 1e9;
  minMissD = 1e9;
  boxSpan = 0.0;

  vec3 invRd = 1.0 / (rd + vec3(lessThan(abs(rd), vec3(1e-6))) * 1e-6);
  vec3 nTmp;
  // Pad ONLY the far rear (-Z) and back-right (+X) exit boundaries (+0.024) so upper-left & back-right background
  // pixels trigger smooth both-sides RGSS AA while front (+Z) & left (-X) entry cutaways remain razor-exact!
  vec2 bb = iBox(ro, rd, invRd, vec3(-GX - 0.002, Y_GLASS_MIN, -GZ - 0.024),
                 vec3(GX + 0.024, Y_GLASS_MAX, GZ + 0.002), nTmp);
  float tStart = max(0.05, bb.x);
  float tEnd   = min(bb.y, tMaxLimit);
  if (tStart >= tEnd) return false;
  boxSpan = tEnd - tStart;

  // Precompute exact initial phasors ONCE (reused for BOTH entry h0 AND 8-step recurrence -> saves 3 trig/ray!)
  vec3 p0 = ro + rd * tStart;
  float uCur = p0.x / GX;
  float vCur = p0.z / GZ;
  float yCur = p0.y;

  float a1_0 = 2.48 * vCur + uPhase + 0.58 * uCur;
  float a2_0 = 1.92 * vCur + uPhase - 0.88 * uCur + 1.12;
  float a3_0 = 4.10 * vCur + 3.0 * uPhase + 0.72 * uCur;

  vec2 z1 = vec2(cos(a1_0), sin(a1_0));
  vec2 z2 = vec2(cos(a2_0), sin(a2_0));
  vec2 z3 = vec2(cos(a3_0), sin(a3_0));

  float uc0 = clamp(uCur, -1.15, 1.15);
  float s0  = clamp(0.5 * (uc0 + 1.0), 0.0, 1.0);
  float h0  = 0.52 + 0.60 * (1.0 - 1.0 / (1.0 + 3.4 * s0)) + 0.14 * s0
            + 0.155 * z1.y + 0.082 * z2.x * (1.0 - 0.38 * uc0 * uc0) + 0.018 * z3.y;

  float fTop0 = p0.y - h0;
  float fBot0 = (h0 - SLAB_T) - p0.y;
  float dPerim0 = sdGlassPerim2D(p0.xz);
  minMissD = min(minMissD, max(max(fTop0, fBot0), dPerim0));

  // Entry wall check: ray entering front/left cutaway wall or clipping its 45-deg entry chamfer!
  if (fTop0 <= 0.030 && fBot0 <= 0.030 && dPerim0 <= 0.006) {
    float dEntry = sdGlassSlabFast(p0);
    minMissD = min(minMissD, abs(dEntry));
    if (dEntry <= 0.0005) {
      tHit = tStart;
      return true;
    }
    float tChEnd = min(tStart + 0.080, tEnd);
    float dtC = (tChEnd - tStart) * 0.333333;
    float tPrevC = tStart;
    for (int c = 1; c <= 3; c++) {
      float tCurC = tStart + float(c) * dtC;
      float dCurC = sdGlassSlabFast(ro + rd * tCurC);
      minMissD = min(minMissD, abs(dCurC));
      if (dCurC <= 0.0) {
        return refineSlabBracket(ro, rd, tPrevC, tCurC, tHit);
      }
      tPrevC = tCurC;
    }
  }

  // 2) Stratified 8-step heightfield sign-change scan using EXACT phasor recurrence (ZERO sin/cos inside loop!)
  const int STEPS = 8;
  float dt = (tEnd - tStart) / float(STEPS);
  float prevT   = tStart;
  float prevTop = fTop0;
  float prevBot = fBot0;

  float duDt = (rd.x / GX) * dt;
  float dvDt = (rd.z / GZ) * dt;
  float dyDt = rd.y * dt;

  float da1 = 2.48 * dvDt + 0.58 * duDt;
  float da2 = 1.92 * dvDt - 0.88 * duDt;
  float da3 = 4.10 * dvDt + 0.72 * duDt;

  vec2 r1 = vec2(cos(da1), sin(da1));
  vec2 r2 = vec2(cos(da2), sin(da2));
  vec2 r3 = vec2(cos(da3), sin(da3));

  for (int i = 1; i <= STEPS; i++) {
    float t = tStart + float(i) * dt;
    uCur += duDt;
    vCur += dvDt;
    yCur += dyDt;

    z1 = vec2(z1.x * r1.x - z1.y * r1.y, z1.x * r1.y + z1.y * r1.x);
    z2 = vec2(z2.x * r2.x - z2.y * r2.y, z2.x * r2.y + z2.y * r2.x);
    z3 = vec2(z3.x * r3.x - z3.y * r3.y, z3.x * r3.y + z3.y * r3.x);

    float uc = clamp(uCur, -1.15, 1.15);
    float s  = clamp(0.5 * (uc + 1.0), 0.0, 1.0);
    float h  = 0.52 + 0.60 * (1.0 - 1.0 / (1.0 + 3.4 * s)) + 0.14 * s
             + 0.155 * z1.y + 0.082 * z2.x * (1.0 - 0.38 * uc * uc) + 0.018 * z3.y;

    float fTop = yCur - h;
    float fBot = (h - SLAB_T) - yCur;
    minMissD = min(minMissD, abs(max(fTop, fBot)));

    if (prevTop > 0.0 && fTop <= 0.0) {
      float tTop = solveTopSurface(ro, rd, prevT, prevTop, t, fTop);
      vec3 pTop = ro + rd * tTop;
      float dPerimSigned = sdGlassPerim2D(pTop.xz);
      if (dPerimSigned > 0.0) {
        // Ray crossed yield surface just OUTSIDE upper-left / back-right glass boundary -> record exact distance!
        minMissD = min(minMissD, dPerimSigned);
      } else if (-dPerimSigned > CHAM_W + 0.010) {
        tHit = tTop;
        return true;
      } else if (refineSlabBracket(ro, rd, prevT, min(tTop + 0.055, tEnd), tHit)) {
        return true;
      } else {
        minMissD = min(minMissD, max(dPerimSigned, 0.001));
      }
    } else if ((prevBot > 0.0 && fBot <= 0.0) || (fTop <= 0.0 && fBot <= 0.0)) {
      if (refineSlabBracket(ro, rd, prevT, t, tHit)) {
        return true;
      }
    }

    prevT   = t;
    prevTop = fTop;
    prevBot = fBot;
  }
  return false;
}

// =========================================================================
// CINEMA-GRADE OPTICAL BOROSILICATE GLASS YIELD-CURVE SHADER (R2 Master)
//   - True physical Snell lateral refractive offset on BOTH plinth grid AND rear titanium stanchions!
//   - Luminous translucent cut-edge TIR light-piping + dynamic overhead studio softbox Fresnel bands!
//   - Highlighted brushed-platinum primary maturity ridge connecting the 5 benchmark data nodes!
//   - Widened foreshortening-proof Jacobian AA isolines + gentle front-to-back macro optical DOF!
// =========================================================================
vec3 shadeGlassSlab(
  vec3 ro, vec3 rd, vec3 camRight, vec3 camUp, float tHit, float focusDist, vec3 bgBehind,
  out float silEdgeCov
) {
  vec3 p = ro + rd * tHit;
  vec3 V = -rd;
  vec3 H_KEY  = normalize(L_KEY + V);
  vec3 H_FILL = normalize(L_FILL + V);
  vec3 H_RIM  = normalize(L_RIM + V);

  float coc = smoothstep(0.42, 2.20, abs(tHit - focusDist));
  float pxWorld = (tHit / FOCAL) * (2.0 / max(uRes.y, 1.0));

  float isTopFace, chamferMask, isCutWall, hSurf;
  vec2 gradSurf;
  vec3 N = calcGlassNormal(p, isTopFace, chamferMask, isCutWall, hSurf, gradSurf);
  vec3 nSurfTop = normalize(vec3(-gradSurf.x, 1.0, -gradSurf.y));

  // Analytical sub-pixel silhouette + progressive far-field DOF edge coverage along rear glass boundaries!
  // Keeps hero front-left & front-right bevels razor-sharp while feathering upper-left (-GZ) & back-right (+GX) smoothly!
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float topGrazing = clamp(dot(nSurfTop, V), 0.0, 1.0);
  float dPerimEdge = max(-sdGlassPerim2D(p.xz), 0.0);
  float isRearEdge = max(smoothDown(0.0, 0.08, p.z + GZ), smoothDown(0.0, 0.08, GX - p.x));
  float rearPerimCov = mix(1.0, smoothstep(0.0, pxWorld * (1.85 + coc * 3.6), dPerimEdge), isRearEdge);
  float grazCov = smoothstep(0.0, 0.024 + coc * 0.028, topGrazing * topGrazing + (1.0 - isTopFace));
  silEdgeCov = clamp(min(grazCov, rearPerimCov), 0.0, 1.0);

  // Yield-curve spectral optical parameters (Cobalt-Sapphire short-end -> Cerulean mid -> Emerald long-end)
  float uX = clamp(p.x / GX, -1.0, 1.0);
  float hNorm = clamp((hSurf - 0.36) / 0.90, 0.0, 1.0);
  float tCol = clamp(0.64 * (0.5 * (uX + 1.0)) + 0.36 * hNorm, 0.0, 1.0);

  vec3 sigma, jewelGlow, caustCol, negRim;
  getYieldGlassOptics(tCol, sigma, jewelGlow, caustCol, negRim);

  // 1) TRUE PHYSICAL SNELL REFRACTION THROUGH THICK CURVED BOROSILICATE GLASS!
  vec3 rdIn = refract(rd, N, 1.0 / IOR_GLASS);
  if (dot(rdIn, rdIn) < 0.01) rdIn = rd;

  float cosInSurf = max(abs(dot(rdIn, nSurfTop)), 0.22);
  float chordTop  = clamp(SLAB_T / cosInSurf, SLAB_T * 0.95, 0.38);

  float tWallMax = 0.62;
  if (abs(rdIn.x) > 1e-4) {
    float tx = ((rdIn.x > 0.0 ? GX : -GX) - p.x) / rdIn.x;
    if (tx > 0.015) tWallMax = min(tWallMax, tx);
  }
  if (abs(rdIn.z) > 1e-4) {
    float tz = ((rdIn.z > 0.0 ? GZ : -GZ) - p.z) / rdIn.z;
    if (tz > 0.015) tWallMax = min(tWallMax, tz);
  }

  float chord = mix(clamp(tWallMax, 0.16, 0.58), min(chordTop, tWallMax), isTopFace);
  chord *= (1.0 - 0.30 * chamferMask);

  vec3 pExit = p + rdIn * chord;

  // Exit refraction back into air using curved bottom-surface normal (produces authentic optical lateral shift!)
  vec3 nExitUp = normalize(vec3(-gradSurf.x * 0.90, 1.0, -gradSurf.y * 0.90));
  vec3 rdOut = refract(rdIn, nExitUp, IOR_GLASS);
  if (dot(rdOut, rdOut) < 0.01) rdOut = normalize(mix(rdIn, reflect(rdIn, nExitUp), 0.35));

  // Trace refracted exit ray down onto the calibrated matte-alabaster plinth deck (y = Y_PLINTH) or studio floor!
  vec3 refractedBg = bgBehind;
  float tRefrLimit = 20.0;
  if (rdOut.y < -0.04 && pExit.y > Y_PLINTH + 0.01) {
    float tPlinth = (Y_PLINTH - pExit.y) / rdOut.y;
    tRefrLimit = tPlinth;
    vec2 pHitPlinth = pExit.xz + rdOut.xz * tPlinth;
    float dInPlinth = sdBox2D(pHitPlinth, vec2(PLINTH_HX, PLINTH_HZ));

    if (dInPlinth < 0.04) {
      float refrBlur = sqrt(pxWorld * pxWorld * 1.55 + (0.009 + coc * 0.038) * (0.009 + coc * 0.038));
      vec3 plinthCol = evalRefractedPlinthGrid(pHitPlinth, refrBlur);
      float edgeFade = smoothDown(-0.02, 0.04, dInPlinth);
      refractedBg = mix(bgBehind, plinthCol, edgeFade);
    } else {
      refractedBg = vec3(0.86, 0.91, 0.96);
    }

    // TRUE CONTINUOUS SNELL LATERAL REFRACTION OF CORNER STANCHIONS FROM TOP SADDLE DOWN TO BASE COLLAR!
    // Exact 2D ray-segment AABB cull [min(pExit.xz, pHitPlinth), max(pExit.xz, pHitPlinth)] guarantees zero mid-shaft cutoff!
    vec2 segMin = min(pExit.xz, pHitPlinth) - vec2(R_COLLAR + 0.025);
    vec2 segMax = max(pExit.xz, pHitPlinth) + vec2(R_COLLAR + 0.025);
    for (int i = 0; i < 4; i++) {
      vec2 sc = STANCHIONS[i];
      if (sc.x < segMin.x || sc.x > segMax.x || sc.y < segMin.y || sc.y > segMax.y) continue;
      vec3 nRS, nRC, nRC2;
      float tRS  = iVertCyl(pExit, rdOut, sc, Y_PLINTH + H_COLLAR * 0.6, pExit.y + 0.06, R_STAN * 1.08, nRS);
      float tRC  = iVertCyl(pExit, rdOut, sc, Y_PLINTH, Y_PLINTH + H_COLLAR * 0.72, R_COLLAR * 0.98, nRC);
      float tRC2 = iVertCyl(pExit, rdOut, sc, Y_PLINTH + H_COLLAR * 0.64, Y_PLINTH + H_COLLAR * 1.18, R_COLLAR * 0.68, nRC2);
      float tHitS = tRS;
      vec3 nHitS = nRS;
      if (tRC < tHitS)  { tHitS = tRC;  nHitS = nRC; }
      if (tRC2 < tHitS) { tHitS = tRC2; nHitS = nRC2; }
      if (tHitS < tRefrLimit && tHitS > 0.002) {
        vec3 pHitS = pExit + rdOut * tHitS;
        float litS = 0.22 + 0.56 * max(dot(nHitS, L_KEY), 0.0) + 0.28 * max(dot(nHitS, L_FILL), 0.0);
        float cnbS = dot(normalize(vec2(nHitS.x, nHitS.z) + vec2(1e-5)), normalize(vec2(0.76, -0.65))) * 3.0;
        float botAOS = 1.0 - 0.34 * smoothDown(Y_PLINTH, Y_PLINTH + 0.025, pHitS.y);
        vec3 refrMetal = mix(vec3(0.10, 0.16, 0.24), vec3(0.78, 0.85, 0.93), litS) * (1.0 - 0.32 / (1.0 + cnbS * cnbS)) * botAOS;
        refractedBg = mix(refractedBg, refrMetal, mix(0.86, 0.68, coc));
        break;
      }
    }
  } else {
    refractedBg = mix(bgBehind, sampleStudioEnv(rdOut), 0.56);
  }

  // 2) DEEP LUMINOUS BEER-LAMBERT BOROSILICATE JEWEL ABSORPTION + TRANSLUCENT CUT-WALL TIR OPTICS!
  float grazingThick = 1.0 + 1.55 * (1.0 - ndv) * (1.0 - ndv);
  float keyWrap  = clamp(dot(N, L_KEY) * 0.54 + 0.46, 0.0, 1.0);
  float fillWrap = clamp(dot(N, L_FILL) * 0.54 + 0.46, 0.0, 1.0);
  float rimWrap  = clamp(dot(N, L_RIM) * 0.52 + 0.48, 0.0, 1.0);
  float slopeDepth = 0.84 + 0.54 * (1.0 - keyWrap);

  // Translucent jewel cut-wall (0.68..1.05 instead of opaque dark blue!) so internal TIR light-piping glows!
  float absorbDepth = mix(0.68 + 0.64 * chord, 0.38 + 0.84 * chord * grazingThick * slopeDepth, isTopFace);
  absorbDepth *= (1.0 - 0.38 * chamferMask);

  vec3 transmittance = evalBeerLambert(absorbDepth, sigma);
  float planeLight = 0.72 + 0.30 * keyWrap + 0.22 * fillWrap + 0.10 * rimWrap;
  vec3 bodyCol = refractedBg * transmittance * planeLight;

  // LUMINOUS INTERNAL TIR RIM HIGHLIGHTS ALONG CUT BOROSILICATE WALL (branch-gated & zero exp/pow!)
  float rimPipe = smoothDown(0.0, 0.056, dPerimEdge) * (0.48 + 0.52 * fillWrap);
  float crestFactor = smoothstep(0.56, 1.18, hSurf);
  bodyCol = mix(bodyCol, jewelGlow * (0.72 + 0.46 * keyWrap), isTopFace * (0.07 + 0.05 * crestFactor));
  if (isCutWall > 0.01) {
    float yRelWall = clamp((p.y - (hSurf - SLAB_T)) / SLAB_T, 0.0, 1.0);
    float tb = (yRelWall - 0.16) / 0.12;
    float tt = (yRelWall - 0.86) / 0.11;
    float tc = (yRelWall - 0.50) / 0.22;
    float tirBotBand = (1.0 / (1.0 + tb * tb)) * isCutWall;
    float tirTopBand = (1.0 / (1.0 + tt * tt)) * isCutWall;
    float tirCoreShadow = (1.0 / (1.0 + tc * tc)) * isCutWall;
    bodyCol *= (1.0 - tirCoreShadow * 0.26);
    bodyCol += mix(caustCol, vec3(0.94, 0.99, 1.00), 0.42) * (tirBotBand * 0.62 + tirTopBand * 0.48)
             + jewelGlow * (isCutWall * 0.24 * fillWrap);
  }
  bodyCol += jewelGlow * (rimPipe * 0.22);

  // 3) EMBEDDED ISO-YIELD CONTOUR RIBS, TENOR SPLINES & HIGHLIGHTED BENCHMARK MATURITY RIDGE (Widened Jacobian AA!)
  float contourSpecBoost = 0.0;
  if (isTopFace > 0.25 && dPerimEdge > CHAM_W + 0.005) {
    float topFade = isTopFace * smoothstep(CHAM_W + 0.005, CHAM_W + 0.030, dPerimEdge);

    // Exact analytical screen-space Jacobian projected onto tangent plane N (ZERO fwidth 2x2 artifacts, ZERO moire!)
    float invNdRd = 1.0 / max(abs(dot(rd, N)), 0.16);
    vec3 dpDx = pxWorld * (camRight + rd * (dot(camRight, N) * invNdRd));
    vec3 dpDy = pxWorld * (camUp    + rd * (dot(camUp,    N) * invNdRd));
    float dxPerPx = sqrt(dpDx.x * dpDx.x + dpDy.x * dpDy.x);
    float dzPerPx = sqrt(dpDx.z * dpDx.z + dpDy.z * dpDy.z);
    float dhPerPx = sqrt(dpDx.y * dpDx.y + dpDy.y * dpDy.y);

    // A) Primary Iso-Yield Topographic Contour Hairlines (widened smooth AA filter >= 1.85px -> butter-smooth at 1:1 4K!)
    float isoStep = 0.112;
    float isoPhase = hSurf / isoStep;
    float dIsoH = abs(fract(isoPhase + 0.5) - 0.5) * isoStep;
    float gradMag = sqrt(dot(gradSurf, gradSurf) + 0.060);
    float cocH = coc * 0.016 * gradMag;

    float isoW    = max(0.0076 * gradMag, dhPerPx * 1.90 + cocH);
    float coreW   = max(isoW * 0.58, dhPerPx * 1.32 + cocH * 0.72);
    float isoAtt  = clamp((0.0076 * gradMag) / max(isoW, 1e-4), 0.34, 1.0) * (1.0 - 0.54 * coc);
    float covIso  = smoothDown(0.0, isoW,  dIsoH) * isoAtt * topFade;
    float covCore = smoothDown(0.0, coreW, dIsoH) * isoAtt * topFade;

    float isoMajor = smoothDown(0.0, 0.22, abs(fract(isoPhase * 0.5 + 0.5) - 0.5));
    vec3 isoDark   = negRim * 0.85 + vec3(0.004, 0.018, 0.045);
    vec3 isoPlat   = mix(vec3(0.84, 0.92, 0.98), vec3(1.00, 1.04, 1.08), isoMajor);
    float sheenIso = clamp(0.45 + 0.45 * fastSpec(max(dot(N, H_KEY), 0.0), 28.0) + 0.30 * fastSpec(max(dot(N, H_FILL), 0.0), 22.0), 0.0, 1.0);

    // B) Refined Tenor Maturity Meridian Splines (7 maturities along X) & 5 Time-Horizon Splines along Z
    float tenorStep = (2.0 * GX) / 6.0;
    float timeStep  = (2.0 * GZ) / 4.0;
    float dTenor = abs(fract((p.x + GX) / tenorStep + 0.5) - 0.5) * tenorStep;
    float dTime  = abs(fract((p.z + GZ) / timeStep  + 0.5) - 0.5) * timeStep;

    float splWX = max(0.0062, dxPerPx * 1.85 + coc * 0.016);
    float splWZ = max(0.0062, dzPerPx * 1.85 + coc * 0.016);
    float covTenor = smoothDown(0.0, splWX, dTenor) * clamp(0.0062 / splWX, 0.26, 1.0);
    float covTime  = smoothDown(0.0, splWZ, dTime)  * clamp(0.0062 / splWZ, 0.26, 1.0) * 0.66;
    float covSpline = max(covTenor, covTime) * (1.0 - 0.58 * coc) * topFade;

    // C) Highlighted Primary Benchmark Maturity Ridge Spline (z = RIDGE_Z = 0.49) connecting all 5 Crystal Data Nodes!
    float dRidge = abs(p.z - RIDGE_Z);
    float ridgeW = max(0.0105, dzPerPx * 2.05 + coc * 0.014);
    float covRidge = smoothDown(0.0, ridgeW, dRidge) * clamp(0.0105 / ridgeW, 0.35, 1.0) * topFade;
    float covRidgeCore = smoothDown(0.0, ridgeW * 0.52, dRidge) * clamp(0.0105 / ridgeW, 0.35, 1.0) * topFade;

    bodyCol = mix(bodyCol, mix(isoDark, vec3(0.88, 0.95, 1.00), 0.62), covSpline * 0.46);
    bodyCol = mix(bodyCol, isoDark, covIso * (0.64 + 0.14 * isoMajor));
    bodyCol = mix(bodyCol, mix(isoDark, isoPlat, 0.64 + 0.36 * sheenIso), covCore * (0.78 + 0.12 * isoMajor));
    // Gleaming brushed-platinum benchmark maturity ridge inlay
    bodyCol = mix(bodyCol, isoDark, covRidge * 0.68);
    bodyCol = mix(bodyCol, vec3(0.94, 0.98, 1.02), covRidgeCore * 0.88);
    contourSpecBoost = covCore * 0.42 + covSpline * 0.16 + covRidgeCore * 0.72;
  }

  // 4) HIGH NEGATIVE-FILL FRESNEL RIM CONTRAST + DYNAMIC ELONGATED OVERHEAD SOFTBOX REFLECTION BANDS!
  float negRimBand = smoothstep(0.42, 0.90, 1.0 - ndv) * (1.0 - chamferMask * 0.72) * (1.0 - isCutWall * 0.52);
  bodyCol = mix(bodyCol, negRim, negRimBand * 0.68);

  // Physical Schlick Fresnel + Dynamic Undulating Overhead Studio Softbox Reflection Bands!
  float fresnel = 0.046 + 0.954 * pow4(1.0 - ndv);
  vec3 R = reflect(rd, N);
  vec3 envRefl = sampleStudioEnv(R);

  // Overhead softbox window strips (R.y > 0.44) stay liquid-crystal glossy white across the undulating curvature,
  // while downward/mid reflections tint with rich saturated jewel glass (ZERO milky haze!)
  float downwardRefl = smoothDown(-0.04, 0.44, R.y);
  vec3 envTinted = envRefl * mix(vec3(1.0), caustCol * 1.06 + jewelGlow * 0.55, downwardRefl * (1.0 - chamferMask * 0.76) * 0.74);

  // Elongated curved overhead studio softbox Fresnel specular ribbon gliding dynamically across moving wave ridges!
  float gCoord = (p.x * 0.48 - p.z * 0.56 + gradSurf.y * 0.42) - 0.92 * sin(uPhase);
  float sb1 = 1.0 + 6.5 * gCoord * gCoord;
  float sb2 = 1.0 + 18.0 * (gCoord - 0.28) * (gCoord - 0.28);
  float softboxBand1 = (1.0 / (sb1 * sb1)) * isTopFace * (1.0 - 0.45 * coc);
  float softboxBand2 = (1.0 / (sb2 * sb2)) * isTopFace * 0.72 * (1.0 - 0.45 * coc);

  float reflCap = mix(0.56, 0.90, chamferMask);
  float reflAmt = clamp(fresnel * mix(0.36, 0.92, chamferMask) + chamferMask * 0.16 * (1.0 - ndv), 0.032, reflCap);
  vec3 col = mix(bodyCol, envTinted, reflAmt);

  // Razor-crisp optical glass specular catchlights on undulating wave crests & 45-degree CNC machined chamfers!
  float roughDof = 1.0 - 0.62 * coc;
  float spPowKey  = mix(220.0, 520.0, chamferMask) * roughDof;
  float spPowFill = mix(165.0, 400.0, chamferMask) * roughDof;
  float spKey  = fastSpec(max(dot(N, H_KEY), 0.0), max(spPowKey, 16.0));
  float spFill = fastSpec(max(dot(N, H_FILL), 0.0), max(spPowFill, 14.0));
  float spRim  = fastSpec(max(dot(N, H_RIM), 0.0), max(mix(125.0, 300.0, chamferMask) * roughDof, 14.0));

  col += mix(caustCol, vec3(0.98, 0.995, 1.00), 0.84) * (softboxBand1 * 0.22 + softboxBand2 * 0.18);
  col += vec3(1.38, 1.42, 1.48) * spKey  * (mix(0.54, 2.05, chamferMask) + contourSpecBoost * 0.50);
  col += vec3(1.24, 1.30, 1.36) * spFill * (mix(0.38, 1.65, chamferMask) + contourSpecBoost * 0.34);
  col += vec3(1.00, 1.08, 1.16) * spRim  * mix(0.20, 0.96, chamferMask);

  // Crisp optically polished 45-deg front cutaway chamfer jewel highlight!
  float fca = clamp(dot(N, normalize(vec3(-0.28, 0.74, 0.61))), 0.0, 1.0);
  float frontChamAlign = fca * fca * fca;
  col += mix(caustCol, vec3(1.08, 1.12, 1.16), 0.84) * chamferMask * frontChamAlign * 0.62;

  return col;
}

// =========================================================================
// MAIN SINGLE-DISPATCH RENDERER (Diagonal Copy-Space Early-Out + Selective 5-Tap + Analytical Silhouette AA!)
// =========================================================================
void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = px / uRes;

  vec3 cycloramaCol = sampleCyclorama(uv, px);
  vec3 col = cycloramaCol;

  // Tight conservative screen-space polygon skip: spotless upper-left, top & lower-left copy-space (~55% of 4K pixels)
  // skips ALL 3D raytracing, heightfield bracketing & plinth evaluation in O(1)! (No bottom shadow clip!)
  if (uv.x > 0.285 && uv.y > 0.01 && uv.y < 0.865 && (uv.y < 0.54 + 0.54 * uv.x)) {
    vec2 ndc = (uv - 0.5) * 2.0;
    float aspect = uRes.x / uRes.y;

    // 100mm Telephoto Oblique 3/4 Product Camera (+6% bolder subject scale, >=5.8% right/bottom margins, >=50% spotless copy-space!)
    float camYaw = 0.0185 * sin(uPhase);
    float cy = cos(camYaw), sy = sin(camYaw);
    vec3 baseOffset = vec3(-3.36, 3.68, 7.04);
    vec3 rotOffset  = vec3(baseOffset.x * cy - baseOffset.z * sy, baseOffset.y, baseOffset.x * sy + baseOffset.z * cy);

    vec3 target = vec3(-0.76, 0.72, -0.04);
    vec3 ro     = target + rotOffset;

    vec3 camFwd   = normalize(target - ro);
    vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
    vec3 camUp    = cross(camRight, camFwd);
    vec3 rd = normalize(camFwd * FOCAL + camRight * (ndc.x * aspect) + camUp * ndc.y);

    // Macro telephoto focal plane locked razor-sharp onto hero front cutaway bevel & benchmark data-node ridge!
    // Progressive front-to-back optical DOF softens far-rear corner, rear stanchion & distant shadow organically!
    float focusDist = length(vec3(-0.14, 0.72, 0.56) - ro);

    // Step 1: Single-call-site solid rig intersection (plinth + 4 stanchions + Y-axis scale rail + 5 data nodes!)
    float tSolid0, edgeSolid0;
    vec3 nSolid0;
    int subSolid0;
    int matSolid0 = traceSolidRig(ro, rd, tSolid0, nSolid0, edgeSolid0, subSolid0);

    // For BOTH data-node spheres AND curved dark-anodized micro-bezel cup rims resting ON glass:
    // trace glass underneath on outer grazing rim for razor-smooth halo-free analytical AA!
    bool isNodeRim = (matSolid0 == MAT_DATA_NODE && edgeSolid0 < 0.34);
    float glassLimit = (matSolid0 != MAT_NONE && !isNodeRim) ? tSolid0 : 40.0;

    // Step 2: Single-call-site glass slab trace + both-sides boundary 4-tap RGSS silhouette AA (ZERO 1px jaggies!)
    float covG = 0.0;
    float accW = 0.0;
    bool  hasG = false;
    bool  hitGlass0 = false;
    float tGWin = 1e9;
    vec3  rdGWin = rd;
    bool  needGlassAA = false;
    float coc0 = 0.0;

    for (int s = 0; s < 4; s++) {
      vec3 curRd = rd;
      if (s > 0) {
        float tapScale = 1.00 + coc0 * 3.2 * (uRes.y / 2160.0);
        vec2 subNdc = ndc + (RGSS4[s] * (2.0 * tapScale)) / uRes;
        curRd = normalize(camFwd * FOCAL + camRight * (subNdc.x * aspect) + camUp * subNdc.y);
      }
      float tSG, mSG, spanSG;
      bool hitSG = marchGlassSlab(ro, curRd, glassLimit, tSG, mSG, spanSG);
      accW += 1.0;
      if (hitSG) {
        covG += 1.0;
        if (!hasG) {
          hasG = true;
          tGWin = tSG;
          rdGWin = curRd;
        }
      }
      if (s == 0) {
        hitGlass0 = hitSG;
        float tRef = hitSG ? tSG : (matSolid0 != MAT_NONE ? tSolid0 : focusDist);
        coc0 = smoothstep(0.42, 2.20, abs(tRef - focusDist));
        float pxW = (tRef / FOCAL) * (2.0 / max(uRes.y, 1.0));
        // Both-sides ~3px boundary detection: hits 1-3px OUTSIDE upper-left/back-right edges AND 1-3px INSIDE!
        if (!hitSG && mSG < (pxW * 4.5 + 0.0065 + coc0 * 0.012)) {
          needGlassAA = true;
        } else if (hitSG) {
          vec3 pG = ro + rd * tSG;
          float dEdgeG = max(-sdGlassPerim2D(pG.xz), 0.0);
          if (dEdgeG < (pxW * 3.8 + 0.004 + coc0 * 0.010) || spanSG < 0.095) {
            needGlassAA = true;
          }
        }
        if (!needGlassAA) break;
      }
    }

    bool needSolidAA = ((!hasG) && matSolid0 != MAT_NONE && matSolid0 != MAT_DATA_NODE && edgeSolid0 < (0.0075 + coc0 * 0.008));

    // Lazy floor shading: skip completely when opaque plinth or solid interior glass covers pixel!
    vec3 floorCol = cycloramaCol;
    if (matSolid0 == MAT_NONE || needSolidAA || (hasG && covG < accW - 0.01 && matSolid0 == MAT_NONE)) {
      float tFloor0;
      floorCol = shadeStudioFloor(ro, rd, focusDist, cycloramaCol, tFloor0);
    }
    vec3 underCol = floorCol;

    // Single-call-site solid shading + O(1) analytical edge AA (ZERO duplicate traceSolidRig LLVM inline tree!)
    vec3 solidCol = floorCol;
    bool hasSolidShaded = false;
    if (matSolid0 != MAT_NONE && (!hitGlass0 || isNodeRim || needGlassAA)) {
      solidCol = shadeSolidRig(ro, rd, tSolid0, nSolid0, matSolid0, subSolid0, focusDist);
      hasSolidShaded = true;
      if (needSolidAA && !isNodeRim) {
        // Analytical sub-pixel silhouette coverage for plinth/stanchion/scale rail (zero 2nd traceSolidRig!)
        float pxS = (tSolid0 / FOCAL) * (2.0 / max(uRes.y, 1.0));
        float solidEdgeCov = (matSolid0 == MAT_STANCHION || matSolid0 == MAT_SCALE_RAIL)
          ? smoothstep(0.0, 0.28 + coc0 * 0.14, abs(dot(nSolid0, rd)))
          : smoothstep(0.0, pxS * 1.65 + coc0 * 0.008, edgeSolid0);
        underCol = mix(floorCol, solidCol, clamp(solidEdgeCov, 0.18, 1.0));
      } else if (!isNodeRim) {
        underCol = solidCol;
      }
    }

    col = underCol;
    if (hasG) {
      float silCov = 1.0;
      vec3 glassCol = shadeGlassSlab(ro, rdGWin, camRight, camUp, tGWin, focusDist, underCol, silCov);
      float effCov = (covG / accW) * (needGlassAA ? silCov : 1.0);
      col = (effCov >= 0.995) ? glassCol : mix(underCol, glassCol, effCov);
    }

    // Halo-free analytical AA compositing for BOTH spheres & curved micro-bezel cup rims on top of glass!
    if (isNodeRim && hasSolidShaded) {
      float nodeCov = smoothstep(0.0, 0.34, edgeSolid0);
      col = mix(col, solidCol, nodeCov);
    }
  }

  fragColor = vec4(daylightShoulder(col, px), 1.0);
}
`);
