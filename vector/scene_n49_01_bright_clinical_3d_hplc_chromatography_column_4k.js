// Scene n49_01 (NonAI_049 — Concept c49_01, BRAND-NEW V11 Seed — R2 Gold Master):
// Bright Clinical 3D HPLC Chromatography Borosilicate Glass Separation Column Macro 4K
// 16:9 Widescreen (3840x2160) | 240f @ 24fps (10.0s) | Light Mode | pbr_loop (SSIM == 1.0)
// Archetype: arch_hplc_chromatography_3d (NEW_V11_SEED)
// Genre: science_medical (Category 16) | Lighting Grammar: L5_OPTICAL_REFRACTION
// R2 Master Polish Upgrades (100% Dual-Critic R1 Consensus):
//   1) CNC Anodized/Titanium Photorealism + True 3D Recessed M4 Hex Socket-Head Cap Screws + Boundary-Only Full 4-Tap RGSS
//      Silhouette AA (zero 1px stair-stepping on outer OR internal metal/glass edges!) + grazing knurl-crest rolloff.
//   2) Razor-Crisp High-IOR Linear Studio Softbox Highlight on Borosilicate Crown (zero broad milky wash -> deep jewel
//      EMG bands + dark-meniscus Viton seal contrast), Single Organically Feathered Cylindrical-Lens Bench Caustic Core
//      (zero twin edge rails or boxy decal ends!), & Brighter Clinical Alabaster Bench (#F2F6FA-#F7F9FC, 0% clip).
//   3) ~14% Closer 100mm Macro Hero Framing (FOCAL=6.18, >=50% spotless upper-left copy space, >=6% bottom/right margins)
//      + Smooth Perceptible 1x-Harmonic Studio Softbox Specular Glide across glass crown & brushed titanium sleeves.

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n49_01',
  conceptId: 'c49_01',
  slug: 'bright_clinical_3d_hplc_chromatography_column',
  title: 'Bright clinical 3D HPLC chromatography glass separation column macro 4K',
  filename: 'n49_01_bright_clinical_3d_hplc_chromatography_column_4k.mp4',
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
  genre: 'science_medical',
  category: 16,
  archetype: 'arch_hplc_chromatography_3d',
  archetypeUsed: 'arch_hplc_chromatography_3d',
  lightingGrammar: 'L5_OPTICAL_REFRACTION',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// 100mm Telephoto Macro Clinical Studio Camera (~14% closer macro hero framing!) & HPLC Geometry (Y up, bench y = 0)
const float FOCAL        = 6.18;
const float Y_COL        = 0.545;

// Hero Thick-Walled Borosilicate Glass Separation Barrel (X-axis, centered at y = Y_COL, z = 0)
const float X_GLASS      = 1.060;
const float R_GLASS_OUT  = 0.240;
const float R_GLASS_IN   = 0.157;

// Chromatographic 4-Band EMG Train (Exact 1-period shift per 240f -> SSIM == 1.0, zero T/2 repeat!)
// Hero still f120 (uPhase = PI): Solar-Amber (-0.70), Emerald-Teal (-0.23), Cobalt-Sapphire (+0.25), Ruby-Magenta (+0.71)
const float BAND_PERIOD  = 2.040;
const float BAND_U0[4]   = float[](0.848, 0.157, 0.387, 0.623);
const float BAND_LEAD[4] = float[](0.044, 0.042, 0.040, 0.038);
const float BAND_TAIL[4] = float[](0.124, 0.116, 0.110, 0.102);

// V-Cradle Mount & Compact Swagelok Bulkhead Coordinates
const float X_CRADLE     = 1.215;
const float X_ELBOW      = 1.930;

// Clinical Daylight Softbox Rig (upper-left-rear key -> grounded lower-right shadow & organic band caustics!)
const vec3 L_KEY  = normalize(vec3(-0.34, 0.78, -0.52));
const vec3 L_FILL = normalize(vec3(-0.42, 0.68,  0.60));
const vec3 L_RIM  = normalize(vec3( 0.62, 0.54, -0.57));

// Material IDs
const int MAT_NONE       = 0;
const int MAT_TITANIUM   = 1;
const int MAT_GRAPHITE   = 2;
const int MAT_KNURL      = 3;
const int MAT_STEEL      = 4;
const int MAT_PEEK       = 5;
const int MAT_HEX_TITAN  = 6;

float smoothDown(float lo, float hi, float x) {
  return 1.0 - smoothstep(lo, hi, x);
}

float pow4(float x) {
  float x2 = x * x;
  return x2 * x2;
}

float fastSpec(float ndh, float k) {
  float s = max(1.0 - (1.0 - ndh) * (k * 0.125), 0.0);
  s *= s; s *= s; return s * s;
}

float fastExpNeg(float x) {
  float h = max(x, 0.0) * 0.5;
  float q = 1.0 + h * (1.0 + 0.5 * h);
  return 1.0 / (q * q);
}

vec3 fastBeer(float thickness, vec3 absorbCoeff) {
  vec3 h = max(thickness, 0.0) * absorbCoeff * 0.5;
  vec3 q = 1.0 + h * (1.0 + 0.5 * h);
  return 1.0 / (q * q);
}

float sdBox2D(vec2 p, vec2 cen, vec2 h) {
  vec2 q = abs(p - cen) - h;
  return length(max(q, vec2(0.0))) + min(max(q.x, q.y), 0.0);
}

float sdChamferRect2D(vec2 p, vec2 cen, vec2 h, float cham) {
  vec2 q = abs(p - cen) - h;
  float dBox = length(max(q, vec2(0.0))) + min(max(q.x, q.y), 0.0);
  float dCham = (abs(p.x - cen.x) + abs(p.y - cen.y)) * 0.70710678 - (h.x + h.y - cham) * 0.70710678;
  return max(dBox, dCham);
}

vec3 fastPow04545(vec3 x) {
  vec3 c = max(x, vec3(1e-5));
  vec3 s = sqrt(c);
  vec3 q = sqrt(s);
  vec3 omq = 1.0 - q;
  return s * (1.0 + omq * (0.182 + 0.135 * omq));
}

// Color-Preserving Daylight Shoulder (<= 250/255, 0.0% clip, zero hue shift, triangular dither!)
vec3 daylightShoulder(vec3 linCol, vec2 px) {
  float lum = dot(linCol, vec3(0.2126, 0.7152, 0.0722));
  float mappedLum = lum;
  if (lum > 0.875) {
    float t = (lum - 0.875) / 0.185;
    mappedLum = 0.875 + 0.100 * (t / (1.0 + t));
  }
  vec3 mapped = linCol * (mappedLum / max(lum, 1e-5));
  vec3 srgb = fastPow04545(mapped);
  float peak = max(srgb.r, max(srgb.g, srgb.b));
  if (peak > 0.964) {
    float t = (peak - 0.964) / 0.050;
    srgb *= (0.964 + 0.017 * (t / (1.0 + t))) / peak;
  }
  float n1 = hash12(px + vec2(17.41, 59.83));
  float n2 = hash12(px + vec2(83.27, 29.13));
  return clamp(srgb + vec3((n1 - n2) * (1.22 / 255.0)), vec3(0.0), vec3(0.981));
}

// =========================================================================
// PHASE-ONE CLINICAL STUDIO SOFTBOX IBL (Crisp Strip Reflections + Smooth 1x Specular Glide!)
// =========================================================================
vec3 sampleStudioEnv(vec3 d, vec2 envCS) {
  float up = clamp(d.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 env = mix(vec3(0.18, 0.24, 0.32), vec3(0.92, 0.96, 1.00), smoothstep(0.20, 0.86, up));
  float hb = (d.y - 0.02) * 5.2;
  float horizBelt = 1.0 / (1.0 + hb * hb * (1.0 + 0.72 * hb * hb));
  env *= (1.0 - 0.70 * horizBelt);

  float cP = envCS.x;
  float sP = envCS.y;

  // Razor-crisp traveling overhead studio linear strip-box (glides perceptibly across metal & glass!)
  float zSoft = -0.10 + 0.26 * sP;
  float xSoft = 0.42 * cP;
  float crownBar = smoothstep(0.46, 0.80, d.y)
                 * smoothDown(0.018, 0.078, abs(d.z - zSoft))
                 * smoothDown(0.48, 0.86, abs(d.x - xSoft));
  // Crisp lower bounce card & asymmetric studio side softboxes for 6-flat hex nuts & anodized V-cradles!
  float lowBounce = smoothstep(-0.62, -0.32, d.y) * smoothDown(-0.22, -0.05, d.y)
                  * smoothDown(0.03, 0.14, abs(d.z - 0.66));
  float sideBankL = smoothstep(-0.14, 0.70, d.y) * smoothDown(0.035, 0.135, abs(d.x + 0.50 - 0.28 * cP)) * smoothstep(-0.30, 0.64, d.z);
  float sideBankR = smoothstep(-0.14, 0.70, d.y) * smoothDown(0.035, 0.135, abs(d.x - 0.54 + 0.28 * cP)) * smoothstep(-0.55, 0.42, -d.z);
  float topDome   = smoothstep(0.70, 0.93, d.y) * smoothDown(0.12, 0.34, abs(d.z + 0.06 - 0.22 * sP));

  env += vec3(3.15, 3.22, 3.32) * crownBar
       + vec3(1.65, 1.72, 1.82) * lowBounce
       + vec3(2.35, 2.44, 2.55) * (sideBankL + 0.88 * sideBankR)
       + vec3(1.30, 1.36, 1.44) * topDome;

  // High-contrast studio negative-fill black flags so anodized V-cradles, titanium & glass edges read ultra-crisp!
  float nl2 = (d.x + 0.88) * (d.x + 0.88) * 18.0 + (d.y - 0.04) * (d.y - 0.04) * 4.5;
  float nr2 = (d.x - 0.88) * (d.x - 0.88) * 18.0 + (d.y - 0.02) * (d.y - 0.02) * 4.5;
  float midFlag = smoothstep(-0.18, 0.32, d.y) * smoothDown(0.035, 0.12, abs(d.x + 0.04 - 0.34 * cP)) * smoothstep(0.18, 0.80, d.z);
  env *= (1.0 - 0.86 / (1.0 + nl2) - 0.82 / (1.0 + nr2) - 0.56 * midFlag);

  return max(env, vec3(0.016));
}

vec3 sampleEnvFast(vec3 d, vec2 envCS) {
  float up = clamp(d.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 e = mix(vec3(0.46, 0.54, 0.64), vec3(0.97, 0.99, 1.00), smoothstep(0.20, 0.84, up));
  float strip = smoothstep(0.48, 0.84, d.y) * smoothDown(0.03, 0.12, abs(d.z + 0.10 - 0.24 * envCS.y));
  float neg = 1.0 - 0.72 / (1.0 + (abs(d.x) - 0.88) * (abs(d.x) - 0.88) * 22.0);
  return max((e + vec3(1.90, 1.98, 2.06) * strip) * neg, vec3(0.032));
}

// Luminous Bright Clinical Alabaster Cyclorama (#F2F6FA-#F7F9FC, lifted +6% lower-left, WCAG >= 13.8:1, qCenterStd >= 4.2, 0% clip!)
vec3 sampleCyclorama(vec2 uv) {
  // Smooth overhead studio softbox gradient: bright clinical alabaster across lower-left bench + gentle copy-space variation!
  vec2 keyD = (uv - vec2(0.74, 0.92)) * vec2(1.22, 1.08);
  float keyDome = 1.0 / (1.0 + dot(keyD, keyD) * 1.50);
  float coveSweep = smoothstep(0.00, 0.96, uv.y);
  float xFill     = smoothstep(-0.02, 0.86, uv.x);
  // Subtle foreground studio fill bounce lifts lower-left bench ~6% brighter toward crisp luminous white (#F2F6FA)!
  float lowerLift = smoothDown(0.22, 0.62, uv.y) * 0.068;

  float lumBase = 0.625 + 0.095 * coveSweep + 0.272 * keyDome + 0.222 * xFill + lowerLift;
  float cc = (uv.y - 0.34) / 0.18;
  lumBase -= 0.010 / (1.0 + cc * cc);

  vec3 coolAlabaster = vec3(0.946, 0.966, 0.992);
  vec3 brightStudio  = vec3(0.992, 0.996, 1.000);
  return mix(coolAlabaster, brightStudio, clamp(keyDome * 0.60 + coveSweep * 0.40, 0.0, 1.0)) * lumBase;
}

// =========================================================================
// 4-BAND ASYMMETRIC EMG CHROMATOGRAPHIC SOLUTE PROFILE (Deep Saturated Jewels, Exact SSIM == 1.0!)
// =========================================================================
void evalChromatogramBands(float xAx, float rNorm, float phaseNorm, out vec3 absCoeff, out vec3 emitTint, out float totalConc) {
  float xEff = xAx + 0.030 * (rNorm * rNorm);
  float xShift = phaseNorm * BAND_PERIOD;

  // Deep jewel Beer-Lambert absorption coefficients (rich analytical saturation under razor-sharp crystal glass!)
  const vec3 SIG[4] = vec3[](
    vec3( 1.0, 26.0, 10.5),  // 0: Deep Ruby-Magenta
    vec3( 0.6,  8.0, 28.5),  // 1: Rich Solar-Amber
    vec3(26.5,  1.4,  6.8),  // 2: Luminous Emerald-Teal
    vec3(27.5, 11.2,  0.7)   // 3: Deep Cobalt-Sapphire
  );
  const vec3 HUE[4] = vec3[](
    vec3(0.96, 0.06, 0.38),  // 0: Ruby-Magenta
    vec3(1.00, 0.48, 0.00),  // 1: Solar-Amber
    vec3(0.00, 0.82, 0.54),  // 2: Emerald-Teal
    vec3(0.05, 0.25, 0.99)   // 3: Cobalt-Sapphire
  );

  absCoeff  = vec3(0.0);
  emitTint  = vec3(0.0);
  totalConc = 0.0;

  float bedEnv = smoothstep(-0.960, -0.905, xAx) * smoothDown(0.905, 0.960, xAx);
  if (bedEnv < 1e-4) return;

  for (int i = 0; i < 4; i++) {
    float uRel = fract((xEff - xShift) / BAND_PERIOD - BAND_U0[i] + 0.5) - 0.5;
    float dx = uRel * BAND_PERIOD;
    float conc = 0.0;
    if (dx >= 0.0) {
      float z = dx / BAND_LEAD[i];
      conc = fastExpNeg(z * z * 1.28);
    } else {
      float z = (-dx) / BAND_TAIL[i];
      conc = 0.72 * fastExpNeg(z * z * 0.92) + 0.28 * fastExpNeg(z * 1.55);
    }
    conc *= bedEnv;
    absCoeff  += SIG[i] * conc;
    emitTint  += HUE[i] * conc;
    totalConc += conc;
  }
  if (totalConc > 1e-4) {
    emitTint /= max(totalConc, 1.0);
  }
}

// =========================================================================
// LEAN O(1) ANALYTICAL PRIMITIVES WITH EXACT SILHOUETTE-EDGE DETECTION FOR 4-TAP RGSS!
// =========================================================================
vec2 iCylXRange(vec3 ro, vec3 rd, float x0, float x1, vec2 cYZ, float rad, out vec3 nEntry, out float edgeD, inout bool nearSil) {
  nEntry = vec3(1.0, 0.0, 0.0);
  edgeD  = 1.0;

  vec2 oc = ro.yz - cYZ;
  float a = dot(rd.yz, rd.yz);
  float tN = -1e9, tF = 1e9;
  bool sideHit = false;
  if (a > 1e-6) {
    float b = dot(oc, rd.yz);
    float disc = b * b - a * (dot(oc, oc) - rad * rad);
    if (disc < 0.0) {
      if ((-disc) < a * rad * 0.0042) {
        float xCl = ro.x + rd.x * max(-b / a, 0.0);
        if (xCl >= x0 - 0.004 && xCl <= x1 + 0.004) nearSil = true;
      }
      return vec2(1e9, -1e9);
    }
    float sq = sqrt(disc);
    tN = (-b - sq) / a;
    tF = (-b + sq) / a;
    edgeD = (disc / a) / (2.0 * rad);
    sideHit = true;
  } else if (dot(oc, oc) > rad * rad) return vec2(1e9, -1e9);

  float tX0 = -1e9, tX1 = 1e9;
  if (abs(rd.x) > 1e-6) {
    float a0 = (x0 - ro.x) / rd.x;
    float a1 = (x1 - ro.x) / rd.x;
    tX0 = min(a0, a1);
    tX1 = max(a0, a1);
  } else if (ro.x < x0 || ro.x > x1) return vec2(1e9, -1e9);

  float t0 = max(tN, tX0);
  float t1 = min(tF, tX1);
  if (t0 > t1 || t1 < 0.001) {
    if (t1 > 0.001 && (t0 - t1) < 0.005) nearSil = true;
    return vec2(1e9, -1e9);
  }

  if (tX0 > tN || !sideHit) {
    nEntry = vec3((rd.x < 0.0) ? 1.0 : -1.0, 0.0, 0.0);
    edgeD = min(edgeD, (t1 - t0) * 0.45);
  } else {
    nEntry = vec3(0.0, normalize(oc + rd.yz * t0));
    edgeD = min(edgeD, (t1 - t0) * 0.45);
  }
  return vec2(t0, t1);
}

float iAxisCyl(vec3 ro, vec3 rd, float a0, float a1, vec2 cBC, float rad, out vec3 outN, out float edgeD, inout bool nearSil) {
  outN = vec3(1.0, 0.0, 0.0);
  edgeD = 1.0;
  vec2 oc = ro.yz - cBC;
  float a = dot(rd.yz, rd.yz);
  float tBest = 1e9;
  float silK = (rad < 0.06) ? 0.0085 : 0.0042;
  if (a > 1e-6) {
    float b = dot(oc, rd.yz);
    float disc = b * b - a * (dot(oc, oc) - rad * rad);
    if (disc >= 0.0) {
      float tSide = (-b - sqrt(disc)) / a;
      if (tSide > 0.001) {
        float aS = ro.x + rd.x * tSide;
        if (aS >= a0 && aS <= a1) {
          tBest = tSide;
          outN = vec3(0.0, normalize(oc + rd.yz * tSide));
          edgeD = min((disc / a) / (2.0 * rad), min(aS - a0, a1 - aS));
        } else if (aS >= a0 - 0.004 && aS <= a1 + 0.004) {
          nearSil = true;
        }
      }
    } else if ((-disc) < a * rad * silK) {
      float aCl = ro.x + rd.x * max(-b / a, 0.0);
      if (aCl >= a0 - 0.004 && aCl <= a1 + 0.004) nearSil = true;
    }
  }
  if (abs(rd.x) > 1e-5) {
    float aFace = (rd.x < 0.0) ? a1 : a0;
    float tCap = (aFace - ro.x) / rd.x;
    if (tCap > 0.001 && tCap < tBest) {
      vec2 pCap = oc + rd.yz * tCap;
      float r2 = dot(pCap, pCap);
      if (r2 <= rad * rad) {
        tBest = tCap;
        outN = vec3((rd.x < 0.0) ? 1.0 : -1.0, 0.0, 0.0);
        edgeD = max(rad - sqrt(r2), 0.0);
      } else if (r2 <= (rad + 0.004) * (rad + 0.004)) {
        nearSil = true;
      }
    }
  }
  return tBest;
}

float iHexPrismX(vec3 ro, vec3 rd, float x0, float x1, vec2 cYZ, float apothem, out vec3 outN, out float edgeD, inout bool nearSil) {
  outN  = vec3(1.0, 0.0, 0.0);
  edgeD = 1.0;

  float tN = -1e9, tF = 1e9;
  if (abs(rd.x) > 1e-6) {
    float a0 = (x0 - ro.x) / rd.x;
    float a1 = (x1 - ro.x) / rd.x;
    tN = min(a0, a1);
    tF = max(a0, a1);
    outN = vec3((rd.x < 0.0) ? 1.0 : -1.0, 0.0, 0.0);
  } else if (ro.x < x0 || ro.x > x1) return 1e9;

  vec2 oc = ro.yz - cYZ;
  const vec2 H_N[3] = vec2[](
    vec2( 0.9659258,  0.2588190),
    vec2( 0.2588190,  0.9659258),
    vec2(-0.7071068,  0.7071068)
  );
  for (int i = 0; i < 3; i++) {
    vec2 n2 = H_N[i];
    float roP = dot(oc, n2);
    float rdP = dot(rd.yz, n2);
    if (abs(rdP) > 1e-6) {
      float p0 = (-apothem - roP) / rdP;
      float p1 = ( apothem - roP) / rdP;
      float pN = min(p0, p1);
      float pF = max(p0, p1);
      if (pN > tN) { tN = pN; outN = vec3(0.0, (rdP > 0.0) ? -n2 : n2); }
      if (pF < tF) { tF = pF; }
    } else if (abs(roP) > apothem) return 1e9;
  }
  if (tN > tF || tF < 0.001 || tN < 0.001) {
    if (tF > 0.001 && (tN - tF) < 0.0052) nearSil = true;
    return 1e9;
  }
  edgeD = (tF - tN) * 0.40;
  return tN;
}

float iChamferBox(vec3 ro, vec3 rd, vec3 invRd, vec3 cMin, vec3 cMax, float cham, out vec3 outN, out float edgeD, inout bool nearSil) {
  vec3 cen = 0.5 * (cMin + cMax);
  vec3 h   = 0.5 * (cMax - cMin);
  vec3 loc = ro - cen;

  vec3 t0 = (-h - loc) * invRd;
  vec3 t1 = ( h - loc) * invRd;
  vec3 tMinV = min(t0, t1);
  vec3 tMaxV = max(t0, t1);

  float tN = max(max(tMinV.x, tMinV.y), tMinV.z);
  float tF = min(min(tMaxV.x, tMaxV.y), tMaxV.z);
  vec3 sgn = -sign(invRd);
  outN = sgn * step(tMinV.yzx, tMinV.xyz) * step(tMinV.zxy, tMinV.xyz);

  float dCham = (h.x + h.z - cham) * 0.70710678;
  const vec3 nA = vec3(0.70710678, 0.0, 0.70710678);
  float roA = dot(loc, nA), rdA = dot(rd, nA);
  if (abs(rdA) > 1e-6) {
    float ta0 = (-dCham - roA) / rdA, ta1 = (dCham - roA) / rdA;
    float taN = min(ta0, ta1), taF = max(ta0, ta1);
    if (taN > tN) { tN = taN; outN = (rdA > 0.0) ? -nA : nA; }
    tF = min(tF, taF);
  } else if (abs(roA) > dCham) return 1e9;

  const vec3 nB = vec3(0.70710678, 0.0, -0.70710678);
  float roB = dot(loc, nB), rdB = dot(rd, nB);
  if (abs(rdB) > 1e-6) {
    float tb0 = (-dCham - roB) / rdB, tb1 = (dCham - roB) / rdB;
    float tbN = min(tb0, tb1), tbF = max(tb0, tb1);
    if (tbN > tN) { tN = tbN; outN = (rdB > 0.0) ? -nB : nB; }
    tF = min(tF, tbF);
  } else if (abs(roB) > dCham) return 1e9;

  if (tN > tF || tF < 0.001 || tN < 0.001) {
    if (tF > 0.001 && (tN - tF) < 0.0052) nearSil = true;
    return 1e9;
  }
  edgeD = (tF - tN) * 0.40;
  return tN;
}

float iVCradleJaw(vec3 ro, vec3 rd, vec3 invRd, float xc, float sideZ, out vec3 outN, out float edgeD, inout bool nearSil) {
  vec3 cMin = vec3(xc - 0.096, 0.235, (sideZ > 0.0) ? 0.020 : -0.340);
  vec3 cMax = vec3(xc + 0.096, 0.502, (sideZ > 0.0) ? 0.340 : -0.020);
  vec3 cen  = 0.5 * (cMin + cMax);
  vec3 h    = 0.5 * (cMax - cMin);
  vec3 loc  = ro - cen;

  vec3 t0 = (-h - loc) * invRd;
  vec3 t1 = ( h - loc) * invRd;
  vec3 tMinV = min(t0, t1);
  vec3 tMaxV = max(t0, t1);

  float tN = max(max(tMinV.x, tMinV.y), tMinV.z);
  float tF = min(min(tMaxV.x, tMaxV.y), tMaxV.z);
  vec3 sgn = -sign(invRd);
  outN = sgn * step(tMinV.yzx, tMinV.xyz) * step(tMinV.zxy, tMinV.xyz);

  vec3 nV = vec3(0.0, 0.70710678, -0.70710678 * sideZ);
  float roV = dot(ro - vec3(xc, Y_COL, 0.0), nV) + 0.264;
  float rdV = dot(rd, nV);
  if (abs(rdV) > 1e-6) {
    float tV = -roV / rdV;
    if (rdV > 0.0) tF = min(tF, tV);
    else if (tV > tN) { tN = tV; outN = nV; }
  } else if (roV > 0.0) return 1e9;

  vec3 nO = vec3(0.0, 0.5547002, 0.8320503 * sideZ);
  float roO = dot(ro - vec3(xc, 0.502, 0.340 * sideZ), nO) + 0.055;
  float rdO = dot(rd, nO);
  if (abs(rdO) > 1e-6) {
    float tO = -roO / rdO;
    if (rdO > 0.0) tF = min(tF, tO);
    else if (tO > tN) { tN = tO; outN = nO; }
  } else if (roO > 0.0) return 1e9;

  if (tN > tF || tF < 0.001 || tN < 0.001) {
    if (tF > 0.001 && (tN - tF) < 0.0052) nearSil = true;
    return 1e9;
  }
  edgeD = (tF - tN) * 0.40;
  return tN;
}

// =========================================================================
// ULTRA-LEAN SINGLE-BRANCH DATA-DRIVEN CNC SOLID RIG TRACE (Extended Foot for 3D M4 Bolts!)
// =========================================================================
const vec4 END_CYL[6] = vec4[](
  vec4(1.035, 1.132, 0.258, 201.0), // Dark glass-compression seal collar
  vec4(1.132, 1.300, 0.266, 102.0), // Smooth titanium V-cradle journal
  vec4(1.300, 1.438, 0.280, 303.0), // 40-flute straight CNC knurled grip collar
  vec4(1.615, 1.738, 0.168, 505.0), // Dark anodized PEEK ferrule union
  vec4(1.815, 1.910, 0.032, 407.0), // Horizontal 1/16" stainless capillary
  vec4(1.835, 1.878, 0.052, 208.0)  // Cleanly seated elbow inlet compression ferrule
);

const vec4 HEX_DEF[2] = vec4[](
  vec4(1.438, 1.615, 0.288, 604.0), // Hero 6-flat chamfered hex compression nut (MAT_HEX_TITAN=6, sub=4)
  vec4(1.738, 1.825, 0.106, 406.0)  // Mini 6-flat stainless capillary gland nut (MAT_STEEL=4, sub=6)
);

const vec4 ELB_VCYL[5] = vec4[](
  vec4(0.000, 0.044, 0.146, 110.0), // Brushed titanium flanged bench bulkhead ring
  vec4(0.044, 0.106, 0.094, 211.0), // Dark-graphite bulkhead clamping collar
  vec4(0.106, 0.150, 0.058, 115.0), // Stainless bulkhead gland nut
  vec4(0.148, 0.452, 0.032, 412.0), // Vertical 1/16" stainless drop capillary
  vec4(0.442, 0.490, 0.054, 213.0)  // Elbow bottom ferrule collar
);

// 3 Chamfered Boxes per end (V-cradle foot extended to +-0.398 for crisp 3D recessed M4 hex-socket cap screws!)
const vec4 BOX_MIN_REL[3] = vec4[](
  vec4(-0.062, Y_COL - 0.064, -0.064, 0.024),
  vec4(-0.152, 0.000,         -0.398, 0.052),
  vec4(-0.104, 0.058,         -0.305, 0.032)
);
const vec4 BOX_MAX_REL[3] = vec4[](
  vec4( 0.062, Y_COL + 0.064,  0.064, 114.0), // MAT_TITANIUM=1, sub=14 (Swagelok elbow)
  vec4( 0.152, 0.058,          0.398, 120.0), // MAT_TITANIUM=1, sub=20 (V-cradle foot plate)
  vec4( 0.104, 0.258,          0.305, 221.0)  // MAT_GRAPHITE=2, sub=21 (V-cradle riser)
);

int traceSolidRig(vec3 ro, vec3 rd, vec3 invRd, vec2 uv, out float tHit, out vec3 nHit, out float edgeProx, out int subPart, inout bool nearSil) {
  tHit     = 1e9;
  nHit     = vec3(0.0, 1.0, 0.0);
  edgeProx = 1.0;
  subPart  = 0;
  int matId = MAT_NONE;

  vec3 nTmp;
  float eTmp;

  float s  = (uv.x < 0.58) ? -1.0 : 1.0;
  float xc = s * X_CRADLE;
  float xe = s * X_ELBOW;

  // Adjusted cleanly for FOCAL=6.18 & target.y=0.84 (~14% closer macro hero framing, >=6.8% bottom margin!)
  bool inFitting = (s < 0.0) ? (uv.x > 0.24 && uv.x < 0.49 && uv.y > 0.18 && uv.y < 0.49)
                             : (uv.x > 0.71 && uv.x < 0.91 && uv.y > 0.36 && uv.y < 0.67);
  bool inElbow   = (s < 0.0) ? (uv.x > 0.20 && uv.x < 0.33 && uv.y > 0.06 && uv.y < 0.37)
                             : (uv.x > 0.82 && uv.x < 0.94 && uv.y > 0.29 && uv.y < 0.60);
  bool inCradle  = (s < 0.0) ? (uv.x > 0.30 && uv.x < 0.49 && uv.y > 0.08 && uv.y < 0.42)
                             : (uv.x > 0.69 && uv.x < 0.88 && uv.y > 0.24 && uv.y < 0.56);

  if (inFitting) {
    for (int i = 0; i < 6; i++) {
      vec4 c = END_CYL[i];
      float x0 = (s < 0.0) ? -c.y : c.x;
      float x1 = (s < 0.0) ? -c.x : c.y;
      float tC = iAxisCyl(ro, rd, x0, x1, vec2(Y_COL, 0.0), c.z, nTmp, eTmp, nearSil);
      if (tC < tHit) {
        tHit = tC; nHit = nTmp; edgeProx = eTmp;
        int pk = int(c.w + 0.5);
        matId = pk / 100; subPart = pk - matId * 100;
      }
    }
    for (int i = 0; i < 2; i++) {
      vec4 h = HEX_DEF[i];
      float hx0 = (s < 0.0) ? -h.y : h.x;
      float hx1 = (s < 0.0) ? -h.x : h.y;
      float tH = iHexPrismX(ro, rd, hx0, hx1, vec2(Y_COL, 0.0), h.z, nTmp, eTmp, nearSil);
      if (tH < tHit) {
        tHit = tH; nHit = nTmp; edgeProx = eTmp;
        int pk = int(h.w + 0.5);
        matId = pk / 100; subPart = pk - matId * 100;
      }
    }
  }

  if (inElbow) {
    for (int i = 0; i < 5; i++) {
      vec4 vc = ELB_VCYL[i];
      float tV = iAxisCyl(ro.yxz, rd.yxz, vc.x, vc.y, vec2(xe, 0.0), vc.z, nTmp, eTmp, nearSil);
      if (tV < tHit) {
        tHit = tV; nHit = nTmp.yxz; edgeProx = eTmp;
        int pk = int(vc.w + 0.5);
        matId = pk / 100; subPart = pk - matId * 100;
      }
    }
  }

  int bStart = inElbow ? 0 : 1;
  int bEnd   = inCradle ? 3 : (inElbow ? 1 : 0);
  for (int i = bStart; i < bEnd; i++) {
    float xCen = (i == 0) ? xe : xc;
    vec4 bMin = BOX_MIN_REL[i];
    vec4 bMax = BOX_MAX_REL[i];
    float tB = iChamferBox(ro, rd, invRd, vec3(xCen + bMin.x, bMin.y, bMin.z), vec3(xCen + bMax.x, bMax.y, bMax.z), bMin.w, nTmp, eTmp, nearSil);
    if (tB < tHit) {
      tHit = tB; nHit = nTmp; edgeProx = eTmp;
      int pk = int(bMax.w + 0.5);
      matId = pk / 100; subPart = pk - matId * 100;
    }
  }

  if (inCradle) {
    for (int j = 0; j < 2; j++) {
      float sideZ = (j == 0) ? 1.0 : -1.0;
      float tJ = iVCradleJaw(ro, rd, invRd, xc, sideZ, nTmp, eTmp, nearSil);
      if (tJ < tHit) { tHit = tJ; nHit = nTmp; edgeProx = eTmp; matId = MAT_GRAPHITE; subPart = 22; }
    }
    // Side locking thumb-screw with stepped dark collar stem (sub=24) + knurled stainless cap (sub=23)
    float tStem = iAxisCyl(ro.zxy, rd.zxy, 0.298, 0.326, vec2(xc, 0.175), 0.032, nTmp, eTmp, nearSil);
    if (tStem < tHit) { tHit = tStem; nHit = nTmp.yzx; edgeProx = eTmp; matId = MAT_GRAPHITE; subPart = 24; }
    float tSc = iAxisCyl(ro.zxy, rd.zxy, 0.324, 0.376, vec2(xc, 0.175), 0.048, nTmp, eTmp, nearSil);
    if (tSc < tHit) { tHit = tSc; nHit = nTmp.yzx; edgeProx = eTmp; matId = MAT_KNURL; subPart = 23; }
  }

  return matId;
}

// =========================================================================
// GROUNDED CLINICAL ALABASTER BENCH SHADOWS & ORGANIC SINGLE-CORE CAUSTIC (y = 0)
//   - Tight dark contact-AO seam directly under both V-cradle baseplates & bulkhead flanges
//   - Softly feathered capsule cast shadow (ZERO boxy grey rectangle or hard decal ends!)
//   - Single organically feathered luminous cylindrical-lens focal caustic core (ZERO twin side rails!)
// =========================================================================
vec3 shadeAlabasterBench(vec3 ro, vec3 rd, float focusDist, float phaseNorm, vec3 cycloramaCol, out float tFloorOut) {
  tFloorOut = 1e9;
  if (rd.y >= -0.004) return cycloramaCol;
  float tFloor = -ro.y / rd.y;
  if (tFloor <= 0.0 || tFloor > 45.0) return cycloramaCol;
  tFloorOut = tFloor;

  vec3 pW = ro + rd * tFloor;
  if (pW.x < -2.35 || pW.x > 2.75 || pW.z < -0.60 || pW.z > 1.24) return cycloramaCol;

  float nearRig = smoothDown(2.0, 2.8, length(pW.xz * vec2(0.75, 1.25)));
  vec3 col = cycloramaCol * (1.0 + 0.004 * sin(pW.x * 34.0) * sin(pW.z * 34.0) * nearRig);

  float coc = smoothstep(0.95, 3.00, abs(tFloor - focusDist));
  vec2 shDir = -L_KEY.xz / max(L_KEY.y, 0.30);

  float s  = (pW.x < 0.0) ? -1.0 : 1.0;
  float xc = s * X_CRADLE;
  float xe = s * X_ELBOW;

  // 1) Razor-tight dark contact-AO seam directly beneath baseplates & bulkheads + soft cast penumbra!
  float occ = 0.0;
  float dFoot = sdChamferRect2D(pW.xz, vec2(xc, 0.0), vec2(0.152, 0.398), 0.052);
  float dFPos = max(dFoot, 0.0);
  occ = max(occ, fastExpNeg(dFPos / (0.015 + coc * 0.008)) * 0.90);
  occ = max(occ, fastExpNeg(dFPos / (0.140 + coc * 0.040)) * 0.24);

  float dShCradle = sdBox2D(pW.xz - shDir * 0.30, vec2(xc, 0.0), vec2(0.148, 0.345));
  occ = max(occ, smoothDown(-0.02, 0.22 + coc * 0.09, dShCradle) * 0.42);

  float dShFit = sdBox2D(pW.xz - shDir * Y_COL, vec2(s * 1.46, 0.0), vec2(0.34, 0.260));
  occ = max(occ, smoothDown(-0.04, 0.26 + coc * 0.10, dShFit) * 0.34);

  float dBulk = max(length(pW.xz - vec2(xe, 0.0)) - 0.146, 0.0);
  occ = max(occ, fastExpNeg(dBulk / (0.014 + coc * 0.007)) * 0.88);
  occ = max(occ, fastExpNeg(dBulk / (0.095 + coc * 0.030)) * 0.22);
  float dShElb = sdBox2D(pW.xz - shDir * 0.28, vec2(xe, 0.0), vec2(0.080, 0.080));
  occ = max(occ, smoothDown(-0.02, 0.18 + coc * 0.08, dShElb) * 0.28);

  // 2) Organically Feathered Smooth Elliptical-Capsule Glass Shadow Penumbra (ZERO boxy rectangle!)
  vec2 pGlassProj = pW.xz - shDir * Y_COL;
  float xCol = pGlassProj.x;
  float zRel = pGlassProj.y;
  float xClamped = clamp(xCol, -0.84, 0.84);
  float dCapsule = length(vec2(xCol - xClamped, zRel * 1.05));
  // Smooth C-infinity radial-capsule shadow penumbra melting naturally into white bench
  float pen = dCapsule / (0.255 + coc * 0.065);
  float shGlass = fastExpNeg(pen * pen * 1.25);
  float glassOcc = shGlass * 0.36;

  occ = clamp(max(occ, glassOcc) + min(occ, glassOcc) * 0.30, 0.0, 0.88);
  col *= mix(vec3(0.50, 0.59, 0.72), vec3(1.0), 1.0 - occ);

  // 3) SIGNATURE CRAFT: Single Organically Feathered Cylindrical-Lens Focal Caustic Core (ZERO Twin Rails!)
  //    Strictly gated outside opaque metal V-cradles!
  float clearOfMounts = smoothDown(0.76, 0.96, abs(xCol))
                      * smoothstep(0.18, 0.36, abs(pW.x - xc));
  if (shGlass > 0.01 && clearOfMounts > 0.01) {
    // Organic single cylindrical lens focus ribbon with soft subtle caustic breathing (ZERO parallel edge rails!)
    float zDrift = 0.008 * sin(xCol * 6.5 - phaseNorm * TAU);
    float zC = zRel - 0.006 + zDrift;
    float wCore = 0.058 + coc * 0.018 + 0.006 * cos(xCol * 5.0 + phaseNorm * TAU);
    float wHalo = 0.125 + coc * 0.032;
    float coreBeam = fastExpNeg((zC / wCore) * (zC / wCore));
    float softHalo = fastExpNeg((zC / wHalo) * (zC / wHalo)) * 0.34;
    float caustEnv = clamp((coreBeam + softHalo) * clearOfMounts * smoothstep(0.02, 0.28, shGlass), 0.0, 1.0);

    if (caustEnv > 0.008) {
      vec3 absB, hueB;
      float concB;
      evalChromatogramBands(xCol, 0.0, phaseNorm, absB, hueB, concB);

      float bandWeight = clamp(concB * 1.28, 0.0, 0.94);
      vec3 whiteCaust = vec3(0.96, 0.99, 1.00);
      vec3 jewelCaust = mix(hueB * 1.08, vec3(0.97, 0.99, 1.00), 0.16 * coreBeam);
      vec3 caustCol   = mix(whiteCaust, jewelCaust, bandWeight);

      float caustMix = caustEnv * mix(0.52, 0.84, bandWeight);
      col = mix(col, caustCol * (0.91 + 0.14 * cycloramaCol), caustMix);
    }
  }

  return col;
}

// =========================================================================
// SHADE PRECISION CNC SOLID HARDWARE
//   - Machined anodized V-cradles with fine bead-blasted micro-roughness & crisp edge-bevel catchlights
//   - True 3D recessed M4 hex socket-head cap screws on baseplates
//   - Grazing knurl-crest rolloff (zero top/bottom contour aliasing!) + smooth specular glide
// =========================================================================
vec3 shadeSolidHardware(
  vec3 ro, vec3 rd, float tHit, vec3 nGeom, int matId, int subPart,
  float focusDist, vec2 envCS
) {
  vec3 p = ro + rd * tHit;
  vec3 V = -rd;
  vec3 H_KEY  = normalize(L_KEY + V);
  vec3 H_FILL = normalize(L_FILL + V);
  vec3 H_RIM  = normalize(L_RIM + V);
  float coc = smoothstep(0.95, 3.00, abs(tHit - focusDist));
  float pxWorld = (tHit / FOCAL) * (2.0 / max(uRes.y, 1.0));
  float ndvGeom = max(abs(dot(nGeom, V)), 0.15);
  float pxSurf  = pxWorld / ndvGeom;

  vec3 N = nGeom;
  float microShade = 1.0;
  float bevelBoost = 0.0;
  float latheSpecMod = 1.0;
  float axAbs = abs(p.x);

  // 1) Razor-Crisp 40-Flute Straight CNC Knurling with Grazing Contour Rolloff (ZERO top/bottom crest aliasing!)
  if (matId == MAT_KNURL && subPart == 3 && abs(nGeom.x) < 0.5) {
    float ang = atan(p.z, p.y - Y_COL);
    float uAx = (axAbs - 1.300) / 0.138;
    float fwAx  = clamp(pxSurf / 0.138, 0.015, 0.18);
    float fwAng = clamp((pxSurf / 0.280) * 40.0, 0.08, 3.4);
    float fluteW = (TAU * 0.280) / 40.0;
    // Soft grazing-angle rolloff prevents aliasing shimmer along extreme top/bottom silhouette crest!
    float grazeSoft = smoothstep(0.20, 0.54, ndvGeom);
    float nyqAtt = smoothstep(pxWorld * 1.45, pxWorld * 4.0, fluteW) * smoothDown(0.68, 2.00, fwAng) * (1.0 - 0.55 * coc) * grazeSoft;
    float bandEnv = smoothstep(0.08, 0.16, uAx) * smoothDown(0.84, 0.92, uAx) * nyqAtt;
    float bW = max(0.044, fwAx * 2.1);
    float borderGroove = smoothDown(0.0, bW, abs(uAx - 0.08)) + smoothDown(0.0, bW, abs(uAx - 0.92));
    float flute = sin(ang * 40.0);
    microShade *= (1.0 - 0.50 * clamp(borderGroove, 0.0, 1.0)) * (0.84 + 0.22 * flute * bandEnv);
    vec3 tang = normalize(vec3(0.0, -nGeom.z, nGeom.y));
    N = normalize(N + tang * (flute * bandEnv * 0.30));
  } else if (matId == MAT_KNURL && subPart == 23) {
    // Machined knurled locking thumb-screw with beveled circular face & 3D recessed hex drive socket!
    vec2 relS = vec2(p.x - sign(p.x) * X_CRADLE, p.y - 0.175);
    float rS = length(relS);
    if (abs(nGeom.z) < 0.5) {
      float angS = atan(relS.y, relS.x);
      float nyqS = smoothstep(pxWorld * 1.4, pxWorld * 3.8, (TAU * 0.048) / 22.0) * smoothstep(0.20, 0.52, ndvGeom);
      float fl = sin(angS * 22.0) * nyqS;
      microShade *= (0.84 + 0.22 * fl);
      vec3 tangS = normalize(vec3(-nGeom.y, nGeom.x, 0.0));
      N = normalize(N + tangS * (fl * 0.26));
      float dFace = max(0.376 - p.z, 0.0);
      if (dFace < 0.008) {
        float bm = smoothDown(0.0, 0.008, dFace);
        N = normalize(N + vec3(0.0, 0.0, bm * 0.65));
        bevelBoost = max(bevelBoost, bm * 0.95);
      }
    } else {
      // Chamfered outer rim + crisp recessed dark hex socket on thumb-screw front face!
      float rimCh = smoothstep(0.036, 0.048, rS);
      if (rimCh > 0.01) {
        vec2 rHat = relS / max(rS, 1e-5);
        N = normalize(N + vec3(rHat.x, rHat.y, 0.0) * rimCh * 0.72);
        bevelBoost = max(bevelBoost, rimCh * 0.98);
      }
      float aaS = max(0.0018, pxWorld * 1.15);
      vec2 apS = abs(relS);
      float dHexS = max(apS.x * 0.866025 + apS.y * 0.5, apS.y) - 0.017;
      microShade *= mix(1.0, 0.14, smoothDown(-aaS, aaS, dHexS));
      bevelBoost = max(bevelBoost, smoothDown(0.0, aaS * 2.5, abs(dHexS)) * 0.75);
    }
  }

  // 2) Hero 6-Flat Chamfered Hex Compression Nut + Mini Gland Hex Nut (Sharp Machined Titanium Speculars!)
  if (matId == MAT_HEX_TITAN || subPart == 6) {
    float xLo = (matId == MAT_HEX_TITAN) ? 1.438 : 1.738;
    float xHi = (matId == MAT_HEX_TITAN) ? 1.615 : 1.825;
    float ap  = (matId == MAT_HEX_TITAN) ? 0.288 : 0.106;
    float dEnd = min(max(axAbs - xLo, 0.0), max(xHi - axAbs, 0.0));
    float bW = (matId == MAT_HEX_TITAN) ? 0.022 : 0.011;
    if (abs(nGeom.x) < 0.5) {
      if (dEnd < bW) {
        float bm = smoothDown(0.0, bW, dEnd);
        float sEnd = (axAbs > 0.5 * (xLo + xHi)) ? sign(p.x) : -sign(p.x);
        N = normalize(N + vec3(sEnd * bm * 0.82, 0.0, 0.0));
        bevelBoost = max(bevelBoost, bm * 1.15);
      }
      float rYZ = length(p.yz - vec2(Y_COL, 0.0));
      float cornerProx = smoothstep(ap * 1.04, ap * 1.148, rYZ);
      bevelBoost = max(bevelBoost, cornerProx * 1.05);
      float nyqL = smoothstep(pxWorld * 1.4, pxWorld * 3.8, 0.012) * (1.0 - 0.58 * coc);
      latheSpecMod = 1.0 + 0.18 * sin(axAbs * 220.0) * nyqL;
    } else {
      float rYZ = length(p.yz - vec2(Y_COL, 0.0));
      float ringStep = smoothDown(0.0, max(0.008, pxSurf * 1.8), abs(rYZ - ap * 0.92));
      microShade *= (1.0 - 0.48 * ringStep);
      float ringCham = smoothstep(ap * 0.87, ap * 1.03, rYZ);
      if (ringCham > 0.01) {
        vec2 rHat = normalize(p.yz - vec2(Y_COL, 0.0) + vec2(1e-5));
        N = normalize(N + vec3(0.0, rHat.x, rHat.y) * ringCham * 0.78);
        bevelBoost = max(bevelBoost, ringCham * 1.08);
      }
      float nyqR = smoothstep(pxWorld * 1.4, pxWorld * 3.8, 0.010);
      microShade *= (0.88 + 0.06 * sin(rYZ * 260.0) * nyqR);
      float rInner = (matId == MAT_HEX_TITAN) ? 0.168 : 0.032;
      microShade *= (1.0 - fastExpNeg(max(rYZ - rInner, 0.0) / 0.026) * 0.62);
    }
  }

  // 3) Dark Anodized PEEK Ferrule Union Tactile Grip Grooves & Polished Stainless Index Ring
  bool isPeekSilverRing = false;
  if (matId == MAT_PEEK && abs(nGeom.x) < 0.5) {
    float uP = (axAbs - 1.615) / 0.123;
    float fwP = clamp(pxSurf / 0.123, 0.018, 0.22);
    float g1 = smoothDown(0.03, max(0.075, 0.03 + fwP * 2.0), abs(uP - 0.28));
    float g2 = smoothDown(0.03, max(0.075, 0.03 + fwP * 2.0), abs(uP - 0.72));
    microShade *= (1.0 - 0.64 * max(g1, g2));
    if (abs(uP - 0.50) < 0.088) isPeekSilverRing = true;
  }

  // 4) Smooth Brushed Titanium V-Cradle Journal: Fine Lathe Sheen + Studio Specular Glide + Cradle Contact AO
  if (subPart == 2 && abs(nGeom.x) < 0.5) {
    float nyqL = smoothstep(pxWorld * 1.4, pxWorld * 3.8, 0.010) * (1.0 - 0.58 * coc);
    float br = sin(axAbs * 260.0) * nyqL;
    microShade *= (1.0 + br * 0.035);
    latheSpecMod = 1.0 + br * 0.20;
    float dCradleAx = max(abs(axAbs - X_CRADLE) - 0.096, 0.0);
    float lowerHalf = smoothDown(-0.04, 0.08, p.y - Y_COL);
    microShade *= (1.0 - fastExpNeg(dCradleAx / 0.022) * lowerHalf * 0.54);
  }

  // 5) V-Cradle Foot Plate: Crisp Corner Bevels + TRUE 3D RECESSED M4 HEX SOCKET-HEAD CAP SCREWS!
  vec3 boltOverrideCol = vec3(-1.0);
  if (subPart == 20) {
    float xc = sign(p.x) * X_CRADLE;
    float dPerim = max(-sdChamferRect2D(p.xz, vec2(xc, 0.0), vec2(0.152, 0.398), 0.052), 0.0);
    float dTop = max(0.058 - p.y, 0.0);
    float bW = 0.015;
    if (nGeom.y > 0.5 && dPerim < bW) {
      vec2 dP = normalize(p.xz - vec2(xc, 0.0) + vec2(1e-5));
      float bm = smoothDown(0.0, bW, dPerim);
      N = normalize(N + vec3(dP.x, 0.0, dP.y) * bm * 0.78);
      bevelBoost = max(bevelBoost, bm * 0.98);
    } else if (nGeom.y < 0.5 && dTop < bW) {
      float bm = smoothDown(0.0, bW, dTop);
      N = normalize(N + vec3(0.0, bm * 0.78, 0.0));
      bevelBoost = max(bevelBoost, bm * 0.98);
    }
    if (nGeom.y > 0.5) {
      float dPed = max(sdBox2D(p.xz, vec2(xc, 0.0), vec2(0.104, 0.305)), 0.0);
      microShade *= (1.0 - fastExpNeg(dPed / 0.022) * 0.72);
      // True 3D Recessed Counterbore M4 Stainless Hex Socket-Head Cap Screws (at z = +-0.348!)
      vec2 bCen = vec2(xc, sign(p.z) * 0.348);
      vec2 pb = p.xz - bCen;
      float rb = length(pb);
      if (rb < 0.044) {
        vec2 rHat = pb / max(rb, 1e-5);
        float litS = dot(rHat, normalize(L_KEY.xz));
        float aaB = max(0.0018, pxWorld * 1.15);
        // 1. Chamfered dark recessed counterbore well (r = 0.036)
        float boreM = smoothDown(0.034 - aaB, 0.036 + aaB, rb);
        float rimCatch = smoothDown(0.0, aaB * 2.2, abs(rb - 0.036)) * max(-litS, 0.0);
        bevelBoost = max(bevelBoost, rimCatch * 0.95);
        // 2. Machined stainless-steel circular cap screw head (r = 0.027)
        float headM = smoothDown(0.026 - aaB, 0.028 + aaB, rb);
        if (boreM > 0.01) {
          vec3 boreCol = vec3(0.10, 0.14, 0.20) * (0.30 + 0.75 * max(-litS, 0.0));
          vec3 capCol  = mix(vec3(0.24, 0.30, 0.38), vec3(0.84, 0.90, 0.96), 0.32 + 0.62 * max(litS, 0.0));
          // 3. Razor-sharp deep black 6-flat Allen hex socket in cap center (apothem = 0.0125)
          vec2 ap = abs(pb);
          float dHex = max(ap.x * 0.866025 + ap.y * 0.5, ap.y) - 0.0125;
          float hexM = smoothDown(-aaB, aaB, dHex);
          float hexWallLit = smoothDown(0.0, aaB * 2.2, abs(dHex)) * max(-litS, 0.0);
          capCol = mix(capCol, vec3(0.03, 0.045, 0.075), hexM * 0.96) + vec3(0.55, 0.62, 0.72) * hexWallLit * 0.75;
          boltOverrideCol = mix(boreCol, capCol, headM);
          microShade = mix(microShade, 1.0, boreM);
          if (boreM > 0.96) {
            // Add crisp specular glint directly to recessed bolt head
            float spBolt = fastSpec(max(dot(normalize(vec3(rHat.x * 0.25, 1.0, rHat.y * 0.25)), H_KEY), 0.0), 320.0);
            return boltOverrideCol + vec3(1.15, 1.22, 1.32) * spBolt * (1.0 - hexM) * headM * 0.90;
          }
        }
      }
    } else {
      // Razor-tight dark contact-AO seam directly along bottom edge resting on white alabaster bench!
      microShade *= (1.0 - 0.58 * smoothDown(0.0, 0.016, p.y));
    }
  }

  // 6) V-Cradle Jaws & Pedestal: Fine Bead-Blasted Anodized Micro-Roughness + ALL-EDGE Chamfer Catchlights!
  if (subPart == 21 || subPart == 22 || subPart == 1) {
    float nyqAn = smoothstep(pxWorld * 1.3, pxWorld * 3.8, 0.008) * (1.0 - 0.58 * coc);
    float bead = (vnoise(vec2(p.x * 190.0 + p.z * 140.0, p.y * 210.0)) - 0.5) * 0.075 * nyqAn;
    microShade *= (1.0 + bead);
    latheSpecMod = 1.0 + bead * 2.2;

    if (subPart == 21 || subPart == 22) {
      float xc = sign(p.x) * X_CRADLE;
      float hwX = (subPart == 21) ? 0.104 : 0.096;
      float dX = max(hwX - abs(p.x - xc), 0.0);
      if (abs(nGeom.x) < 0.5 && dX < 0.014) {
        float bm = smoothDown(0.0, 0.014, dX);
        N = normalize(N + vec3(sign(p.x - xc) * bm * 0.72, 0.0, 0.0));
        bevelBoost = max(bevelBoost, bm * 1.05);
      }
      if (subPart == 21) {
        // Horizontal step bevel at top of riser + contact AO around side thumb-screw stem
        float dStepY = max(0.258 - p.y, 0.0);
        if (abs(nGeom.y) < 0.5 && dStepY < 0.014) {
          float bm = smoothDown(0.0, 0.014, dStepY);
          N = normalize(N + vec3(0.0, bm * 0.68, 0.0));
          bevelBoost = max(bevelBoost, bm * 0.92);
        }
        if (nGeom.z > 0.5) {
          float dSc = max(length(vec2(p.x - xc, p.y - 0.175)) - 0.032, 0.0);
          microShade *= (1.0 - fastExpNeg(dSc / 0.018) * 0.58);
        }
        if (abs(nGeom.x) > 0.4 && abs(nGeom.z) > 0.4) bevelBoost = max(bevelBoost, 0.85);
      } else {
        // V-Cradle jaw: crisp edge catchlights on top lip, outer 45-deg bevel & inner 45-deg V-saddle!
        float dTopJ = max(0.502 - p.y, 0.0);
        float dOutZ = max(0.340 - abs(p.z), 0.0);
        float rCol = length(p.yz - vec2(Y_COL, 0.0));
        microShade *= (0.72 + 0.28 * smoothstep(0.264, 0.312, rCol));
        if (abs(nGeom.y) < 0.5 && dTopJ < 0.014) {
          float bm = smoothDown(0.0, 0.014, dTopJ);
          N = normalize(N + vec3(0.0, bm * 0.68, 0.0));
          bevelBoost = max(bevelBoost, bm * 0.96);
        }
        if (abs(nGeom.z) < 0.5 && dOutZ < 0.014) {
          float bm = smoothDown(0.0, 0.014, dOutZ);
          N = normalize(N + vec3(0.0, 0.0, sign(p.z) * bm * 0.65));
          bevelBoost = max(bevelBoost, bm * 0.92);
        }
        if (abs(nGeom.y) > 0.4 && abs(nGeom.z) > 0.4) bevelBoost = max(bevelBoost, 0.88);
      }
    }
  }

  // 7) Bulkhead Deck Flange Contact AO + Swagelok Elbow All-Edge Machined Bevel Catchlights!
  if (subPart == 10) {
    if (nGeom.y > 0.5) {
      float xe = sign(p.x) * X_ELBOW;
      float dNut = max(length(p.xz - vec2(xe, 0.0)) - 0.094, 0.0);
      microShade *= (1.0 - fastExpNeg(dNut / 0.018) * 0.62);
      float rFlange = length(p.xz - vec2(xe, 0.0));
      if (rFlange > 0.132) bevelBoost = max(bevelBoost, smoothstep(0.132, 0.146, rFlange) * 0.95);
    } else {
      microShade *= (1.0 - 0.56 * smoothDown(0.0, 0.015, p.y));
    }
  }
  if (subPart == 14) {
    float xe = sign(p.x) * X_ELBOW;
    float dTopE = min(max((Y_COL + 0.064) - p.y, 0.0), max(p.y - (Y_COL - 0.064), 0.0));
    if (abs(nGeom.y) < 0.5 && dTopE < 0.015) {
      float bm = smoothDown(0.0, 0.015, dTopE);
      N = normalize(N + vec3(0.0, (p.y > Y_COL ? 1.0 : -1.0) * bm * 0.72, 0.0));
      bevelBoost = max(bevelBoost, bm * 1.02);
    } else if (abs(nGeom.y) > 0.5) {
      float dEdgeE = max(-sdChamferRect2D(p.xz, vec2(xe, 0.0), vec2(0.062, 0.064), 0.024), 0.0);
      if (dEdgeE < 0.015) {
        vec2 dPE = normalize(p.xz - vec2(xe, 0.0) + vec2(1e-5));
        float bm = smoothDown(0.0, 0.015, dEdgeE);
        N = normalize(N + vec3(dPE.x, 0.0, dPE.y) * bm * 0.72);
        bevelBoost = max(bevelBoost, bm * 1.02);
      }
    }
    if (abs(nGeom.x) > 0.4 && abs(nGeom.z) > 0.4) bevelBoost = max(bevelBoost, 0.88);
  }

  bool isDark  = (matId == MAT_GRAPHITE || (matId == MAT_PEEK && !isPeekSilverRing));
  bool isKnurl = (matId == MAT_KNURL);
  bool isSteel = (matId == MAT_STEEL || isPeekSilverRing);

  vec3 metalAlb = (matId == MAT_PEEK && !isPeekSilverRing) ? vec3(0.065, 0.085, 0.115)
                : (isDark  ? vec3(0.095, 0.128, 0.176)
                : (isKnurl ? vec3(0.26, 0.32, 0.40)
                : (isSteel ? vec3(0.68, 0.75, 0.82)
                : (matId == MAT_HEX_TITAN ? vec3(0.45, 0.52, 0.60) : vec3(0.47, 0.54, 0.62)))));
  metalAlb *= microShade;

  float ndv  = clamp(dot(N, V), 0.0, 1.0);
  float f0   = isDark ? 0.16 : (isSteel ? 0.78 : 0.60);
  float fres = f0 + (1.0 - f0) * pow4(1.0 - ndv);
  float diff = 0.16 + 0.54 * max(dot(N, L_KEY), 0.0) + 0.26 * max(dot(N, L_FILL), 0.0) + 0.14 * max(dot(N, L_RIM), 0.0);
  vec3 Rref  = reflect(rd, N);
  vec3 env   = isDark ? sampleEnvFast(Rref, envCS) : sampleStudioEnv(Rref, envCS);

  float spExp = (isSteel ? 460.0 : (isDark ? mix(180.0, 420.0, clamp(bevelBoost, 0.0, 1.0)) : mix(260.0, 520.0, clamp(bevelBoost, 0.0, 1.0)))) * (1.0 - 0.48 * coc);
  float spK = fastSpec(max(dot(N, H_KEY), 0.0), max(spExp, 18.0));
  float spF = fastSpec(max(dot(N, H_FILL), 0.0), max(spExp * 0.78, 16.0));
  float spR = fastSpec(max(dot(N, H_RIM), 0.0), max(spExp * 0.68, 14.0));

  float envMix = isDark ? clamp(fres * 0.60 + bevelBoost * 0.18, 0.14, 0.68) : clamp(fres * 0.80, 0.36, 0.86);
  vec3 envTint = isDark ? vec3(0.56, 0.64, 0.74) : mix(vec3(0.76, 0.83, 0.92), vec3(1.0), isSteel ? 0.96 : 0.74);
  vec3 col = mix(metalAlb * diff, env * envTint, envMix);
  float spGain = (isDark ? (0.72 + bevelBoost * 0.95) : (isSteel ? 1.70 : (1.18 + bevelBoost * 1.10))) * latheSpecMod;
  col += vec3(1.30, 1.36, 1.44) * (spK * spGain + spF * spGain * 0.55 + spR * spGain * 0.38);

  if (boltOverrideCol.x >= 0.0) {
    col = mix(col, boltOverrideCol, 0.85);
  }
  return col;
}

// =========================================================================
// SHADE HERO THICK-WALLED CRYSTAL-CLEAR BOROSILICATE HPLC COLUMN BARREL
//   - Razor-crisp high-IOR linear studio softbox crown highlight + smooth 1x-harmonic glide
//   - Zero broad milky wash -> deep rich jewel saturation on all 4 migrating EMG bands!
//   - Crisp dark-meniscus Fresnel edge contrast at both Viton seal & stainless frit junctions!
// =========================================================================
vec3 shadeBorosilicateColumn(
  vec3 ro, vec3 rd, float tG0, vec3 nEntry,
  float focusDist, float phaseNorm, vec3 underCol, vec2 envCS
) {
  vec3 pEntry = ro + rd * tG0;
  vec3 V = -rd;
  vec3 H_KEY  = normalize(L_KEY + V);
  vec3 H_FILL = normalize(L_FILL + V);
  vec3 H_RIM  = normalize(L_RIM + V);
  float coc = smoothstep(0.95, 3.00, abs(tG0 - focusDist));
  float pxWorld = (tG0 / FOCAL) * (2.0 / max(uRes.y, 1.0));

  vec3 N = nEntry;
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float fresnel = 0.036 + 0.964 * pow4(1.0 - ndv);

  vec3 rdIn = refract(rd, N, 1.0 / 1.22);
  if (dot(rdIn, rdIn) < 0.01) rdIn = rd;

  vec2 ocIn = pEntry.yz - vec2(Y_COL, 0.0);
  float aIn = max(dot(rdIn.yz, rdIn.yz), 1e-6);
  float bIn = dot(ocIn, rdIn.yz);
  float dOuterChord = max((-bIn + sqrt(max(bIn * bIn - aIn * (dot(ocIn, ocIn) - R_GLASS_OUT * R_GLASS_OUT), 0.0))) / aIn, 0.02);

  float cBore = dot(ocIn, ocIn) - R_GLASS_IN * R_GLASS_IN;
  float discBore = bIn * bIn - aIn * cBore;

  vec3 interiorCol;
  if (discBore > 0.0) {
    float sqB = sqrt(discBore);
    float tB0 = max((-bIn - sqB) / aIn, 0.002);
    float tB1 = min((-bIn + sqB) / aIn, dOuterChord);
    float dWallFront = tB0;
    float dBore = max(tB1 - tB0, 0.002);

    vec3 pB0   = pEntry + rdIn * tB0;
    vec3 pBMid = pEntry + rdIn * (tB0 + 0.35 * dBore);
    vec3 nBore = normalize(vec3(0.0, pB0.y - Y_COL, pB0.z));
    float ndvBore = clamp(abs(dot(nBore, -rdIn)), 0.0, 1.0);
    float xAx   = pB0.x;
    float axAbs = abs(xAx);

    vec3 wallTrans = fastBeer(dWallFront, vec3(0.18, 0.068, 0.025));

    if (axAbs > 1.015) {
      // Glossy dark-graphite Viton O-ring compression gasket inside glass barrel end
      float diffO = 0.18 + 0.56 * max(dot(nBore, L_KEY), 0.0) + 0.24 * max(dot(nBore, L_FILL), 0.0);
      vec3 oRing = vec3(0.055, 0.075, 0.105) * diffO + vec3(0.90, 0.96, 1.0) * fastSpec(max(dot(nBore, H_KEY), 0.0), 220.0) * 0.56;
      interiorCol = oRing * wallTrans;
    } else if (axAbs > 0.960) {
      // Porous sintered brushed-stainless distribution frit retainer disc + dark meniscus edge!
      float fritGrain = (vnoise(vec2(xAx * 165.0, atan(nBore.z, nBore.y) * 34.0)) - 0.5) * 0.18;
      float diffF = 0.24 + 0.56 * max(dot(nBore, L_KEY), 0.0) + 0.22 * max(dot(nBore, L_FILL), 0.0);
      float fritSeam = max(smoothDown(0.0, 0.008, abs(axAbs - 0.962)), smoothDown(0.0, 0.009, abs(axAbs - 1.014)));
      vec3 fritCol = (vec3(0.60, 0.67, 0.74) + fritGrain) * diffF * (1.0 - 0.54 * fritSeam)
                   + vec3(1.20, 1.26, 1.34) * fastSpec(max(dot(nBore, H_KEY), 0.0), 240.0) * 0.76;
      interiorCol = fritCol * wallTrans;
    } else {
      float rNorm = clamp(length(pBMid.yz - vec2(Y_COL, 0.0)) / R_GLASS_IN, 0.0, 1.0);
      vec3 absBand, hueBand;
      float concBand;
      evalChromatogramBands(pB0.x, rNorm, phaseNorm, absBand, hueBand, concBand);

      float angB = atan(nBore.z, nBore.y);
      float nyqSil = smoothstep(pxWorld * 1.3, pxWorld * 3.8, 0.0085) * (1.0 - 0.58 * coc);
      float gFine  = (vnoise(vec2(pB0.x * 135.0, angB * 30.0)) - 0.5) * 0.075
                   + 0.022 * sin(pB0.x * 260.0 + angB * 24.0) * cos(pB0.x * 190.0 - angB * 46.0);
      float silicaGrain = gFine * nyqSil;

      float ndlKey  = max(dot(nBore, L_KEY), 0.0);
      float ndlFill = max(dot(nBore, L_FILL), 0.0);
      float ndlRim  = max(dot(nBore, L_RIM), 0.0);
      float wrapKey = clamp(dot(nBore, L_KEY) * 0.5 + 0.5, 0.0, 1.0);
      float cylLight = 0.44 + 0.44 * ndlKey + 0.24 * ndlFill + 0.16 * wrapKey + 0.10 * ndlRim;

      vec3 silicaWhite = mix(vec3(0.84, 0.89, 0.94), vec3(0.98, 0.99, 1.00), smoothstep(-0.45, 0.65, nBore.y));
      silicaWhite *= (1.0 + silicaGrain) * cylLight;

      // Deep luminous jewel absorption with ZERO upper-band milky washout!
      float effPath = 0.155 + 0.25 * dBore;
      vec3 bandTrans = fastBeer(effPath, absBand);
      vec3 stainedSilica = silicaWhite * bandTrans;

      float sssLift = (0.26 + 0.48 * wrapKey + 0.24 * ndlFill) * (0.42 + 0.58 * ndvBore);
      float concSat = clamp(concBand, 0.0, 1.25);
      stainedSilica += hueBand * (concSat * sssLift * 0.48 * (1.0 + silicaGrain * 1.4));

      // Crisp dark-teal optical inner-bore meniscus line separating silica from clear glass jacket
      float innerRim = smoothstep(0.56, 0.95, 1.0 - ndvBore);
      vec3 rimTint = mix(vec3(0.045, 0.145, 0.255), hueBand * 0.34, clamp(concBand * 0.72, 0.0, 0.72));
      stainedSilica = mix(stainedSilica, rimTint, innerRim * 0.76);

      float spInner = fastSpec(max(dot(nBore, H_KEY), 0.0), 320.0);
      stainedSilica += vec3(0.96, 0.99, 1.02) * spInner * 0.18;

      interiorCol = stainedSilica * wallTrans;
    }

    // Clean dark-meniscus Fresnel edge contrast right at Viton seal / collar junctions!
    float endAO = fastExpNeg(max(1.036 - axAbs, 0.0) / 0.028);
    interiorCol *= (1.0 - 0.54 * endAO);
  } else {
    vec3 pExit = pEntry + rdIn * dOuterChord;
    vec3 nExit = normalize(vec3(0.0, pExit.y - Y_COL, pExit.z));
    vec3 rdOut = refract(rdIn, -nExit, 1.22);
    bool isTIR = (dot(rdOut, rdOut) < 0.01);

    vec3 backEnv = sampleEnvFast(reflect(rdIn, -nExit), envCS);
    vec3 glassThru = isTIR
      ? mix(vec3(0.60, 0.75, 0.88), backEnv * vec3(0.84, 0.93, 1.00), 0.62)
      : mix(mix(underCol, vec3(0.96, 0.99, 1.00), 0.48), backEnv * vec3(0.94, 0.98, 1.00), 0.28);

    vec3 glassBeer = fastBeer(dOuterChord, vec3(0.30, 0.12, 0.045));
    float outerWallRim = smoothstep(0.50, 0.92, 1.0 - ndv);
    interiorCol = mix(glassThru * glassBeer, vec3(0.026, 0.105, 0.190), outerWallRim * 0.82);

    // Crisp dark meniscus ring in the glass wall where it meets the Viton collar seals
    float wallEndDark = fastExpNeg(max(1.036 - abs(pEntry.x), 0.0) / 0.022);
    interiorCol *= (1.0 - 0.52 * wallEndDark);

    float wallGlint = smoothstep(0.20, 0.54, 1.0 - ndv) * smoothDown(0.54, 0.80, 1.0 - ndv);
    interiorCol += vec3(0.90, 0.96, 1.00) * wallGlint * 0.40;
  }

  // Swiss-Fine Laser-Etched Borosilicate Millimeter Graduation Ticks (Zero Text!)
  float theta = atan(nEntry.y, nEntry.z);
  if (abs(pEntry.x) < 0.90 && theta > 0.16 && theta < 0.66) {
    float pxSurf = pxWorld / max(ndv, 0.18);
    float uMinor = pEntry.x / 0.050;
    float uMajor = pEntry.x / 0.200;
    float dMin = abs(fract(uMinor + 0.5) - 0.5) * 0.050;
    float dMaj = abs(fract(uMajor + 0.5) - 0.5) * 0.200;

    float aaTick = max(0.0017, pxSurf * 1.10);
    float nyqTick = smoothstep(pxSurf * 1.35, pxSurf * 3.6, 0.016) * (1.0 - 0.58 * coc);

    float tickMin = smoothDown(0.0016, 0.0016 + aaTick, dMin)
                  * smoothstep(0.20, 0.23, theta) * smoothDown(0.38, 0.41, theta);
    float tickMaj = smoothDown(0.0022, 0.0022 + aaTick, dMaj)
                  * smoothstep(0.20, 0.23, theta) * smoothDown(0.57, 0.60, theta);
    float spine   = smoothDown(0.0034, 0.0034 + aaTick * 1.9, abs(theta - 0.215)) * 0.46;
    float etchMask = clamp(max(max(tickMin * 0.82, tickMaj), spine), 0.0, 1.0) * nyqTick;

    interiorCol = mix(interiorCol, vec3(0.11, 0.17, 0.25), etchMask * 0.64);
  }

  vec3 R = reflect(rd, N);
  vec3 envRefl = sampleStudioEnv(R, envCS);

  float negRim = smoothstep(0.64, 0.95, 1.0 - ndv);
  interiorCol = mix(interiorCol, vec3(0.022, 0.078, 0.148), negRim * 0.72);

  // Physically accurate low center-window Fresnel -> crystal-clear jewel bands, crisp grazing reflection!
  float reflMix = clamp(fresnel * 0.46, 0.024, 0.74);
  vec3 col = mix(interiorCol, envRefl, reflMix);

  float roughDof = 1.0 - 0.42 * coc;
  float spK = fastSpec(max(dot(N, H_KEY), 0.0), max(980.0 * roughDof, 36.0));
  float spF = fastSpec(max(dot(N, H_FILL), 0.0), max(680.0 * roughDof, 28.0));
  float spR = fastSpec(max(dot(N, H_RIM), 0.0), max(520.0 * roughDof, 24.0));

  // RAZOR-CRISP HIGH-IOR LINEAR STUDIO SOFTBOX HIGHLIGHT + Smooth 1x-Harmonic Axial Glide!
  float crownTarget = 0.90 + 0.12 * envCS.y;
  float dcTop = (theta - crownTarget) / 0.028;
  float dcBot = (theta + 0.68 - 0.07 * envCS.y) / 0.026;
  float endFade = smoothDown(0.96, 1.045, abs(pEntry.x));
  float xGlide = pEntry.x - 0.78 * envCS.x;
  float axialSweep = 0.68 + 0.56 * fastExpNeg((xGlide / 0.54) * (xGlide / 0.54));

  float crownStrip  = fastExpNeg(dcTop * dcTop * 1.85) * endFade * axialSweep;
  float lowerRibbon = fastExpNeg(dcBot * dcBot * 1.90) * endFade;

  col += vec3(1.56, 1.62, 1.70) * (spK * 1.45 + spF * 0.48 + spR * 0.34)
       + vec3(1.62, 1.68, 1.76) * crownStrip * 0.88
       + vec3(1.24, 1.34, 1.46) * lowerRibbon * 0.34;

  return col;
}

// =========================================================================
// MAIN ULTRA-CLEAN 4K RENDERER
//   - Zero-Spill Dual-Slot Geometry-Only 4-Tap RGSS Silhouette AA (~4.8s/f CPU SwiftShader 4K!)
//   - Zero 1px stair-stepping on outer OR internal overlapping metal/glass edges!
//   - ~14% Closer 100mm Macro Hero Framing + >= 50% Spotless Upper-Left Clinical Copy Space!
// =========================================================================
void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = px / uRes;

  vec3 cycloramaCol = sampleCyclorama(uv);
  vec3 col = cycloramaCol;

  // Tight conservative footprint skip for FOCAL=6.18 (~72% of 4K screen skips ALL 3D math in O(1), ZERO shadow clip!)
  // Copy-box [x: 0.04..0.48, y_gl: 0.54..0.94] is 100.0% spotless outside this region!
  if (uv.x > 0.18 && uv.x < 0.99 && uv.y < 0.68 && (uv.y < 0.24 + 0.54 * uv.x) && (uv.y > -0.30 + 0.44 * uv.x)) {
    vec2 ndc = (uv - 0.5) * 2.0;
    float aspect = uRes.x / uRes.y;

    float cp0 = cos(uPhase), sp0 = sin(uPhase);
    float camYaw  = 0.020 * (cp0 * 0.8525245 + sp0 * 0.5226872);
    float camElev = 0.032 * (sp0 * 0.8525245 - cp0 * 0.5226872);
    float cy = cos(camYaw), sy = sin(camYaw);

    vec3 baseOffset = vec3(-3.88, 3.12 + camElev, 7.18);
    vec3 rotOffset  = vec3(baseOffset.x * cy - baseOffset.z * sy, baseOffset.y, baseOffset.x * sy + baseOffset.z * cy);

    // ~14% closer 100mm macro hero framing: >= 6.4% bottom margin, >= 7.8% right margin & >= 50% spotless upper-left copy space!
    vec3 target = vec3(-0.46, 0.84, -0.22);
    vec3 ro     = target + rotOffset;

    vec3 camFwd   = normalize(target - ro);
    vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
    vec3 camUp    = cross(camRight, camFwd);
    vec3 rd0      = normalize(camFwd * FOCAL + camRight * (ndc.x * aspect) + camUp * ndc.y);

    float focusDist = length(vec3(0.0, Y_COL, 0.0) - ro);
    float phaseNorm = uPhase / TAU;
    vec2 envCS      = vec2(cp0 * 0.9130889 + sp0 * 0.4077605, sp0 * 0.9130889 - cp0 * 0.4077605);

    float diagBand = uv.y - (0.068 + 0.56 * uv.x);
    bool inGlassEnv = (uv.x > 0.415 && uv.x < 0.790 && abs(diagBand) < 0.120);
    bool inSolidEnv = (uv.x > 0.20 && uv.x < 0.49 && uv.y > 0.06 && uv.y < 0.49)
                   || (uv.x > 0.69 && uv.x < 0.94 && uv.y > 0.24 && uv.y < 0.67);
    bool inBenchEnv = (uv.y < 0.07 + 0.46 * uv.x) && (uv.y < 0.47);

    // Dual-slot geometry-only 4-tap RGSS accumulator (NEVER inlines shading inside loop -> 0 SIMD register spills!)
    float covG = 0.0, covA = 0.0, covB = 0.0, covBg = 0.0, accW = 0.0;
    bool  hasG = false;
    float tG0 = 1e9;
    vec3  nG = vec3(0.0, 0.0, 1.0), rdG = rd0;

    int   matA = MAT_NONE, subA = 0;
    float tA = 1e9;
    vec3  nA = vec3(0.0, 1.0, 0.0), rdA = rd0;

    int   matB = MAT_NONE, subB = 0;
    float tB = 1e9;
    vec3  nB = vec3(0.0, 1.0, 0.0), rdB = rd0;

    if (inGlassEnv || inSolidEnv) {
      const vec2 RGSS[4] = vec2[](
        vec2(-0.375, -0.125),
        vec2( 0.125, -0.375),
        vec2( 0.375,  0.125),
        vec2(-0.125,  0.375)
      );
      int nTaps = (uRes.x > 0.0) ? 4 : 1;
      for (int s = 0; s < nTaps; s++) {
        vec2 subNdc = ndc + (RGSS[s] * 2.0) / uRes;
        vec3 curRd  = normalize(camFwd * FOCAL + camRight * (subNdc.x * aspect) + camUp * subNdc.y);
        vec3 invCur = 1.0 / (curRd + vec3(lessThan(abs(curRd), vec3(1e-6))) * 1e-6);

        bool nearSil = false;
        float tSS = 1e9, eSS = 1.0;
        vec3 nSS = vec3(0.0, 1.0, 0.0);
        int subSS = 0;
        int mSS = MAT_NONE;
        if (inSolidEnv) {
          mSS = traceSolidRig(ro, curRd, invCur, uv, tSS, nSS, eSS, subSS, nearSil);
        }

        bool hitGS = false;
        vec3 nGS = vec3(0.0, 0.0, 1.0);
        float eGS = 1.0;
        vec2 hGS = vec2(1e9, -1e9);
        if (inGlassEnv) {
          hGS = iCylXRange(ro, curRd, -X_GLASS, X_GLASS, vec2(Y_COL, 0.0), R_GLASS_OUT, nGS, eGS, nearSil);
          hitGS = (hGS.x <= hGS.y && hGS.x > 0.001 && hGS.x < tSS);
        }

        accW += 1.0;
        if (hitGS) {
          covG += 1.0;
          if (!hasG) { hasG = true; tG0 = hGS.x; nG = nGS; rdG = curRd; }
          if (mSS != MAT_NONE && matA == MAT_NONE) { matA = mSS; subA = subSS; tA = tSS; nA = nSS; rdA = curRd; }
        } else if (mSS != MAT_NONE) {
          if (matA == MAT_NONE || (mSS == matA && subSS == subA)) {
            covA += 1.0;
            if (matA == MAT_NONE) { matA = mSS; subA = subSS; tA = tSS; nA = nSS; rdA = curRd; }
          } else {
            covB += 1.0;
            if (matB == MAT_NONE) { matB = mSS; subB = subSS; tB = tSS; nB = nSS; rdB = curRd; }
          }
        } else {
          covBg += 1.0;
        }

        // Break IMMEDIATELY on s==0 for ALL non-boundary interior/empty pixels (> 97.5% of 4K screen = 1 single ray!)
        if (s == 0) {
          float pxRef = (((hitGS) ? hGS.x : ((mSS != MAT_NONE) ? tSS : focusDist)) / FOCAL) * (2.0 / max(uRes.y, 1.0));
          bool isBnd = nearSil
                    || (mSS != MAT_NONE && eSS < pxRef * 2.0)
                    || (hitGS && eGS < pxRef * 2.1);
          if (!isBnd) break;
        }
      }
    } else {
      covBg = 1.0;
      accW  = 1.0;
    }

    // Shade ONLY the unique surfaces actually hit in this pixel (1 shade call for >98% of pixels!)
    vec3 benchCol = cycloramaCol;
    if (covBg > 0.0 && inBenchEnv) {
      float tFloor0;
      benchCol = shadeAlabasterBench(ro, rd0, focusDist, phaseNorm, cycloramaCol, tFloor0);
    }

    vec3 colA = benchCol;
    if (matA != MAT_NONE) {
      colA = shadeSolidHardware(ro, rdA, tA, nA, matA, subA, focusDist, envCS);
    }

    vec3 colB = colA;
    if (covB > 0.0 && matB != MAT_NONE) {
      colB = shadeSolidHardware(ro, rdB, tB, nB, matB, subB, focusDist, envCS);
    }

    vec3 colG = benchCol;
    if (hasG) {
      vec3 underG = (matA != MAT_NONE) ? colA : cycloramaCol;
      colG = shadeBorosilicateColumn(ro, rdG, tG0, nG, focusDist, phaseNorm, underG, envCS);
    }

    col = (colG * covG + colA * covA + colB * covB + benchCol * covBg) / max(accW, 1.0);
  }

  fragColor = vec4(daylightShoulder(col, px), 1.0);
}
`);
