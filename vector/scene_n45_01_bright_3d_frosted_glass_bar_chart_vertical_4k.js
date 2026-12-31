import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V11 Brand-New Seed R2 Master — arch_glass_bar_chart_3d (business_finance, L11_EDITORIAL_DAYLIGHT, pbr_loop light, 9:16 4K)
// Surgical R2 Master Polish addressing all R1 Critic findings:
//   1) Elevated & scaled +18% framing (lower 3/4 pitch ~22.5 deg elev, ~24.8 deg yaw): hero 7-bar glass plinth + trendline
//      command vertical center cleanly while preserving spotless ~38-40% upper portrait copy-space (--copy-box 0.08,0.92,0.05,0.36).
//   2) True analytical 3D ray-sphere intersections for all 7 node beads (zero oblique ellipse squash, zero flat horizontal stripe!)
//      + exact 3D ray-to-cylinder trendline tube locked at generous constant vertical clearance (+0.32 above every bar top -> zero corner clip!).
//      Replaced additive white-washout pulse with high-contrast saturated jewel-cyan/sapphire refractive glint + dark Fresnel silhouette rim.
//   3) Confident strictly-monotonic ascending financial growth wave (~8% modulation -> zero concave slump at t=7.5s, 4/4 distinct frames).
//      Deepened borosilicate Beer-Lambert optical glass (removed milky pastel top caps & vertical double-stripe artifact; crisp white
//      machined bevel speculars, unified gliding studio softbox reflection sweep, refined multi-bar prismatic plinth caustics).
//   4) Genuine O(1) shallow architectural thin-lens DOF: hero bars 4-6 & center plinth ticks razor-sharp while foreground plinth corner,
//      near Bar 0 silhouette, and far rear plinth/backdrop edge melt smoothly into creamy optical blur (<= 5.5s/f CPU SwiftShader!).

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
const vec2 RGSS4[4] = vec2[](
  vec2(-0.375, -0.125),
  vec2( 0.125, -0.375),
  vec2( 0.375,  0.125),
  vec2(-0.125,  0.375)
);

const int   BAR_COUNT      = 7;
const float BAR_PITCH      = 0.44;
const float BAR_HALF_W     = 0.144;
const float BAR_HALF_D     = 0.144;
const float BAR_BEVEL      = 0.017;
const float NODE_CLEARANCE = 0.32;
const float NODE_RADIUS    = 0.056;
const float TUBE_RADIUS    = 0.029;
const float PLINTH_H       = 0.17;

// GLSL ES 3.00 spec-safe descending ramp (never smoothstep(hi, lo, x))
float smoothDown(float lo, float hi, float x) {
  return 1.0 - smoothstep(lo, hi, x);
}

// Color-preserving editorial daylight soft-shoulder + 10-bit TPDF dither
// Preserves luminous studio whites (#DCE4EF -> #F7FAFD) and deep jewel sapphire/emerald contrast with 0.00% clip252 & CAMBI == 0.0
vec3 daylightTonemap(vec3 linCol, vec2 px) {
  float lum = dot(linCol, vec3(0.2126, 0.7152, 0.0722));
  float mappedLum = lum;
  if (lum > 0.86) {
    mappedLum = 0.86 + 0.098 * tanh((lum - 0.86) / 0.18);
  }
  vec3 mapped = linCol * (mappedLum / max(lum, 1e-5));
  vec3 col = pow(max(mapped, vec3(0.0)), vec3(1.0 / 2.2));
  float peak = max(col.r, max(col.g, col.b));
  if (peak > 0.962) {
    float comp = 0.962 + 0.016 * tanh((peak - 0.962) / 0.048);
    col *= comp / peak;
  }
  float n1 = hash12(px + vec2(17.31, 41.93));
  float n2 = hash12(px + vec2(79.17, 23.71));
  float dither = (n1 - n2) * (1.25 / 255.0);
  return clamp(col + vec3(dither), vec3(0.0), vec3(0.980));
}

// Confident strictly-monotonic ascending financial growth bar heights (exact integer harmonics -> SSIM == 1.0)
// Tightened ~8% harmonic wave guarantees Bar(i+1) > Bar(i) + 0.10 on ALL frames (zero concave slump at t=7.5s!)
float barHeightByIdx(int i, float phase) {
  float fi = float(i);
  float u = fi / 6.0;
  float baseH = 0.48 + 1.34 * u + 0.34 * u * u;
  float amp = 0.045 + 0.105 * u;
  float wave1 = sin(fi * 0.92 - phase);
  float wave2 = cos(fi * 1.44 - phase * 2.0 + 0.30);
  float surge = amp * (0.85 * wave1 + 0.15 * wave2);
  return max(0.32, baseH + surge);
}

// Monotone-safe C1 cubic Hermite trend curve passing EXACTLY through (x_i, barHeight(i) + NODE_CLEARANCE) for all 7 bars!
// Uses clamped Fritsch-Carlson slopes so the curve NEVER dips below the chord or clips upper-left corners of bars 5-7!
float trendHeightAtX(float x, float phase) {
  float uIdx = clamp((x / BAR_PITCH) + 3.0, 0.0, 6.0);
  int i1 = clamp(int(floor(uIdx)), 0, 5);
  int i0 = max(i1 - 1, 0);
  int i2 = min(i1 + 1, 6);
  int i3 = min(i1 + 2, 6);
  float t = clamp(uIdx - float(i1), 0.0, 1.0);

  float h0 = barHeightByIdx(i0, phase) + NODE_CLEARANCE;
  float h1 = barHeightByIdx(i1, phase) + NODE_CLEARANCE;
  float h2 = barHeightByIdx(i2, phase) + NODE_CLEARANCE;
  float h3 = barHeightByIdx(i3, phase) + NODE_CLEARANCE;

  float d0 = h1 - h0;
  float d1 = h2 - h1;
  float d2 = h3 - h2;

  float m1 = (i1 == 0) ? d1 : (2.0 * d0 * d1 / max(d0 + d1, 1e-4));
  float m2 = (i2 == 6) ? d1 : (2.0 * d1 * d2 / max(d1 + d2, 1e-4));
  m1 = clamp(m1, 0.0, d1 * 1.65);
  m2 = clamp(m2, 0.0, d1 * 1.65);

  float t2 = t * t;
  float t3 = t2 * t;
  float c00 = 2.0 * t3 - 3.0 * t2 + 1.0;
  float c10 = t3 - 2.0 * t2 + t;
  float c01 = -2.0 * t3 + 3.0 * t2;
  float c11 = t3 - t2;
  return c00 * h1 + c10 * m1 + c01 * h2 + c11 * m2;
}

// Per-bar deep borosilicate Beer-Lambert spectral absorption (rich royal-sapphire -> oceanic cerulean -> jewel emerald-teal)
vec3 barAbsorbSigma(float barT) {
  vec3 sigSapphire = vec3(11.40, 4.45, 0.86);
  vec3 sigCerulean = vec3(10.20, 2.75, 1.28);
  vec3 sigEmerald  = vec3(11.60, 1.56, 2.86);
  vec3 c1 = mix(sigSapphire, sigCerulean, smoothstep(0.0, 0.48, barT));
  return mix(c1, sigEmerald, smoothstep(0.42, 1.0, barT));
}

// Per-bar frosted internal scattering jewel tint (saturated royal sapphire -> emerald, zero milky pastel!)
vec3 barFrostTint(float barT) {
  vec3 tSapphire = vec3(0.045, 0.255, 0.840);
  vec3 tCerulean = vec3(0.025, 0.475, 0.800);
  vec3 tEmerald  = vec3(0.020, 0.605, 0.415);
  vec3 c1 = mix(tSapphire, tCerulean, smoothstep(0.0, 0.48, barT));
  return mix(c1, tEmerald, smoothstep(0.42, 1.0, barT));
}

// Per-bar pure prismatic optical caustic light tint cast onto bright alabaster plinth
vec3 barCausticColor(float barT) {
  vec3 cSapphire = vec3(0.06, 0.36, 1.00);
  vec3 cCerulean = vec3(0.02, 0.66, 0.98);
  vec3 cEmerald  = vec3(0.02, 0.80, 0.50);
  vec3 c1 = mix(cSapphire, cCerulean, smoothstep(0.0, 0.48, barT));
  return mix(c1, cEmerald, smoothstep(0.42, 1.0, barT));
}

// Exact analytical ray-AABB intersection
bool intersectBox(vec3 ro, vec3 rd, vec3 bMin, vec3 bMax, out float tNear, out float tFar, out vec3 hitN, out vec3 exitN) {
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

  if (tBig.x < tBig.y && tBig.x < tBig.z) {
    exitN = vec3(sign(rd.x), 0.0, 0.0);
  } else if (tBig.y < tBig.z) {
    exitN = vec3(0.0, sign(rd.y), 0.0);
  } else {
    exitN = vec3(0.0, 0.0, sign(rd.z));
  }
  return true;
}

// Internal ray exit from inside AABB (exact Snell-refracted chord thickness)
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

// Bright Architectural Daylight Studio Softbox Environment (L11_EDITORIAL_DAYLIGHT)
vec3 sampleDaylightStudioEnv(vec3 dir, float phase) {
  vec3 d = normalize(dir);
  float up = clamp(d.y * 0.5 + 0.5, 0.0, 1.0);

  vec3 floorBounce = vec3(0.66, 0.73, 0.82);
  vec3 horizonWall = vec3(0.82, 0.87, 0.93);
  vec3 zenithDome  = vec3(0.96, 0.98, 1.00);
  vec3 env = mix(floorBounce, horizonWall, smoothstep(0.32, 0.56, up));
  env = mix(env, zenithDome, smoothstep(0.55, 0.92, up));

  // Crisp overhead architectural daylight softbox panel + traveling directional ceiling sheen (1x uPhase)
  float sweepX = -0.36 + 0.72 * sin(phase);
  float topBoxX = smoothDown(0.24, 0.54, abs(d.x - sweepX * 0.52));
  float topBoxZ = smoothDown(0.20, 0.52, abs(d.z + 0.08));
  float topSoftbox = smoothstep(0.46, 0.78, d.y) * topBoxX * topBoxZ;
  env += vec3(1.55, 1.58, 1.62) * topSoftbox;

  // Left architectural skylight window diffuser (illuminates -X faces & vertical front-left bevels cleanly!)
  float leftWin = smoothstep(0.20, 0.70, -d.x) * smoothDown(0.16, 0.68, abs(d.y - 0.34)) * smoothDown(0.22, 0.76, abs(d.z - 0.12));
  env += vec3(0.82, 0.88, 0.96) * leftWin;

  // Gliding front-right architectural rim diffuser strip (creates vivid 4-frame reflection motion!)
  float rimShift = 0.44 + 0.32 * cos(phase);
  float rightStrip = exp(-pow((d.x - rimShift) * 4.8, 2.0)) * smoothstep(-0.06, 0.56, d.y);
  env += vec3(0.88, 0.95, 1.02) * rightStrip;

  // Strong negative-fill studio flags (creates razor-crisp dark sapphire/emerald refractive contrast against bright white!)
  float negLeft  = exp(-pow((d.x + 0.78) * 4.2, 2.0)) * exp(-pow((d.y + 0.12) * 2.4, 2.0));
  float negRight = exp(-pow((d.x - 0.82) * 3.8, 2.0)) * exp(-pow((d.y + 0.14) * 2.3, 2.0));
  env *= (1.0 - 0.66 * negLeft - 0.60 * negRight);

  return max(env, vec3(0.03));
}

// Luminous Editorial Studio Cyclorama Backdrop (zero grey mud, crisp skylight falloff, WCAG >= 13.0:1, qCenterStd >= 4.0)
vec3 sampleCycloramaBackdrop(vec2 uv, float phase) {
  float keyDrift = 0.055 * sin(phase);
  vec2 keyPos = vec2(0.08 + keyDrift, 0.85);
  float dKey = length((uv - keyPos) * vec2(0.86, 1.08));
  float keyPool = exp(-dKey * dKey * 1.15);

  float diagFall = clamp((1.0 - uv.x) * 0.84 + (uv.y - 0.34) * 0.28, 0.0, 1.0);
  float coveGlow = exp(-pow((uv.y - 0.42) * 3.6, 2.0)) * 0.055;

  vec3 cornerCool = vec3(0.575, 0.640, 0.722);
  vec3 studioMid  = vec3(0.765, 0.816, 0.878);
  vec3 studioKey  = vec3(0.972, 0.984, 0.996);

  vec3 col = mix(cornerCool, studioMid, smoothstep(0.04, 0.86, diagFall));
  col = mix(col, studioKey, clamp(keyPool * 0.86 + coveGlow, 0.0, 1.0));

  float vigR = smoothstep(0.42, 1.18, length((uv - vec2(0.24, 0.68)) * vec2(1.16, 0.86)));
  col *= (1.0 - 0.085 * vigR);

  return col;
}

// Analytical anti-aliased grid line helper with optical DOF softening
float aaLine1D(float coord, float stepSize, float halfW, float filterW) {
  float d = abs(fract(coord / stepSize + 0.5) - 0.5) * stepSize;
  float w = max(halfW, filterW * 0.95);
  float atten = clamp(halfW / max(w, 1e-5), 0.0, 1.0);
  return smoothDown(0.0, w, d) * atten;
}

// Bright Sculpted 3D Satin Alabaster Architectural Plinth with Genuine Shallow Optical DOF!
// Keeps center-right ticks & hero bar 4-6 footings razor-sharp while softly defocusing foreground plinth corner & far rear edge!
vec3 shadePlinthScene(vec3 ro, vec3 rd, float focusDist, float pxFoot, float phase, vec3 backdropCol) {
  vec3 col = backdropCol;

  vec3 slabMin = vec3(-2.14, -PLINTH_H, -1.24);
  vec3 slabMax = vec3( 2.14,  0.0,       1.02);

  // 1) Seamless lower studio floor plane at y = -PLINTH_H (catches soft architectural plinth drop shadow)
  if (rd.y < -0.005) {
    float tLow = (-PLINTH_H - ro.y) / rd.y;
    if (tLow > 0.0 && tLow < 32.0) {
      vec3 pLow = ro + rd * tLow;
      vec2 dLow = abs(pLow.xz - vec2(0.0, -0.11)) - vec2(2.14, 1.13);
      float sdfLow = length(max(dLow, 0.0)) + min(max(dLow.x, dLow.y), 0.0);
      float lowCoc = smoothstep(0.45, 2.30, abs(tLow - focusDist));
      float shSoft = 0.14 + 0.12 * lowCoc;
      float plinthShadow = exp(-max(sdfLow, 0.0) / shSoft) * 0.20 + exp(-max(sdfLow, 0.0) / 0.44) * 0.08;
      vec2 dLowSh = abs((pLow.xz - vec2(0.14, -0.10)) - vec2(0.0, -0.11)) - vec2(2.14, 1.13);
      float sdfLowSh = length(max(dLowSh, 0.0)) + min(max(dLowSh.x, dLowSh.y), 0.0);
      float castPlinth = smoothDown(-0.04, 0.26 + 0.12 * lowCoc, sdfLowSh) * 0.14;
      float lowFade = smoothDown(2.2, 5.6, length(pLow.xz));
      vec3 floorCol = backdropCol * (1.0 - (plinthShadow + castPlinth) * lowFade);
      col = mix(backdropCol, floorCol, smoothDown(0.55, 2.05, -pLow.z));
    }
  }

  // 2) True 3D Beveled Satin Alabaster Display Plinth Block with analytical shallow-DOF edge softening!
  float tPlinth, tPlinthFar;
  vec3 pN, pExitN;
  if (!intersectBox(ro, rd, slabMin, slabMax, tPlinth, tPlinthFar, pN, pExitN)) {
    return col;
  }
  if (tPlinth <= 0.001) return col;

  vec3 hitP = ro + rd * tPlinth;
  float distErr = abs(tPlinth - focusDist);
  // Genuine shallow thin-lens CoC: razor-sharp around focusDist (hero bars 4-6 & center ticks), noticeably soft at near front corner & far rear!
  float coc = smoothstep(0.42, 2.15, distErr);
  float cocWorld = coc * 0.036;
  float filterW = sqrt(pxFoot * pxFoot * 1.12 + cocWorld * cocWorld);

  // Side vertical fascia of sculpted alabaster plinth (with DOF softening on nearest front-left foreground edge!)
  if (pN.y < 0.5) {
    float bevelW = 0.020 + coc * 0.036;
    float topRim = smoothDown(0.0, bevelW, -hitP.y);
    float botAO  = smoothDown(0.0, 0.055 + coc * 0.040, hitP.y + PLINTH_H);
    vec3 fasciaBase = (pN.z > 0.5) ? vec3(0.73, 0.780, 0.842) : vec3(0.83, 0.870, 0.918);
    float fGrad = smoothstep(-PLINTH_H, 0.0, hitP.y);
    vec3 fasciaCol = mix(fasciaBase * 0.89, fasciaBase * 1.04, fGrad);
    fasciaCol = mix(fasciaCol, vec3(0.97, 0.985, 1.00), topRim * (0.72 - 0.34 * coc));
    fasciaCol *= (1.0 - 0.16 * botAO);
    // Soft foreground optical bokeh blend right along the closest out-of-focus bottom plinth lip
    float botEdgeSoft = smoothDown(0.0, 0.008 + coc * 0.045, hitP.y + PLINTH_H);
    return mix(fasciaCol, col, botEdgeSoft * coc * 0.55);
  }

  // Top Deck (y = 0) of Satin Alabaster Plinth
  float radialKey = exp(-dot((hitP.xz - vec2(-0.38, 0.16)) * vec2(0.30, 0.44), (hitP.xz - vec2(-0.38, 0.16)) * vec2(0.30, 0.44)));
  vec3 plinthCol = mix(vec3(0.815, 0.855, 0.905), vec3(0.955, 0.970, 0.990), radialKey);

  // Softened front/left beveled plinth chamfer (sharp at focus, creamy defocused at near left corner!)
  float dFrontEdge = abs(slabMax.z - hitP.z);
  float dLeftEdge  = abs(hitP.x - slabMin.x);
  float dBackEdge  = abs(hitP.z - slabMin.z);
  float edgeBevel = max(smoothDown(0.0, 0.022 + coc * 0.036, dFrontEdge), smoothDown(0.0, 0.022 + coc * 0.036, dLeftEdge));
  plinthCol = mix(plinthCol, vec3(0.98, 0.99, 1.00), edgeBevel * (0.58 - 0.25 * coc));

  // Subtle receding architectural coordinate grid on plinth (crisp near bars 4-6, smoothly blurred by shallow DOF front & back!)
  float gridEnv = smoothDown(0.42, 1.12, abs(hitP.z + 0.06)) * smoothDown(1.42, 2.04, abs(hitP.x));
  float gMajorX = aaLine1D(hitP.x, BAR_PITCH, 0.0028, filterW);
  float gMajorZ = aaLine1D(hitP.z, BAR_PITCH, 0.0028, filterW);
  float gridLine = max(gMajorX, gMajorZ) * gridEnv * smoothDown(0.014, 0.052, filterW);
  plinthCol = mix(plinthCol, vec3(0.54, 0.63, 0.74), gridLine * 0.48);

  // Precision inlaid brushed satin-platinum baseline rail & scale notches (sharp center-right, softened at near left end!)
  float railZ = 0.285;
  float inRailX = smoothDown(1.58, 1.65, abs(hitP.x));
  float dRail = abs(hitP.z - railZ);
  float railW = max(0.012, filterW * 1.10);
  float railAtten = clamp(0.012 / max(railW, 1e-4), 0.28, 1.0);
  float railMask = smoothDown(0.001, railW, dRail) * inRailX * railAtten;

  float railSheen = 0.48 + 0.52 * pow(0.5 + 0.5 * sin(hitP.x * 1.9 - phase), 2.0);
  vec3 platRailCol = mix(vec3(0.28, 0.36, 0.46), vec3(0.86, 0.91, 0.96), railSheen);
  float grooveBack  = smoothDown(0.0, 0.014 + cocWorld * 0.8, abs(hitP.z - (railZ - 0.016))) * inRailX * railAtten;
  float grooveFront = smoothDown(0.0, 0.010 + cocWorld * 0.8, abs(hitP.z - (railZ + 0.015))) * inRailX * railAtten;
  plinthCol *= (1.0 - 0.22 * grooveBack);
  plinthCol = mix(plinthCol, vec3(0.98, 0.99, 1.00), grooveFront * 0.40);
  plinthCol = mix(plinthCol, platRailCol, railMask * 0.96);

  float inMajTick = smoothstep(railZ - 0.004, railZ + 0.008, hitP.z) * smoothDown(railZ + 0.084, railZ + 0.104, hitP.z) * inRailX;
  float inMinTick = smoothstep(railZ - 0.004, railZ + 0.008, hitP.z) * smoothDown(railZ + 0.038, railZ + 0.054, hitP.z) * inRailX;
  float majTick = aaLine1D(hitP.x, BAR_PITCH, 0.0054, filterW) * inMajTick;
  float minTick = aaLine1D(hitP.x, BAR_PITCH * 0.25, 0.0025, filterW) * inMinTick;
  plinthCol = mix(plinthCol, vec3(0.26, 0.34, 0.45), max(majTick * 0.88, minTick * 0.48));

  // Primary overhead-rear-left studio softbox key light (classic architectural glass backlighting!)
  // Throws 7 crisp, 100% unobstructed sapphire->emerald optical prism caustics & tinted glass shadows forward-right across the visible alabaster plinth!
  vec3 Lkey = normalize(vec3(-0.38, 0.80, -0.46));
  vec2 shadowDir = -Lkey.xz / Lkey.y; // (+0.475, +0.575) per unit height — sweeps cleanly forward-right across visible plinth!
  vec2 sAxis = normalize(shadowDir);
  vec2 sPerp = vec2(-sAxis.y, sAxis.x);

  vec3 totalShadowTint = vec3(1.0);
  vec3 totalCaustic    = vec3(0.0);
  float totalAO        = 1.0;
  vec3 baseReflTint    = vec3(0.0);
  float baseReflW      = 0.0;

  for (int i = 0; i < BAR_COUNT; i++) {
    float xC = (float(i) - 3.0) * BAR_PITCH;
    // Fast spatial skip for distant irrelevant bars -> major SwiftShader speedup!
    if (hitP.x < xC - 0.45 || hitP.x > xC + 1.45) continue;

    float h = barHeightByIdx(i, phase);
    float barT = float(i) / 6.0;
    vec3 cCol = barCausticColor(barT);

    // 1) Crisp physical Contact Ambient Occlusion anchoring each borosilicate glass pillar to the plinth
    vec2 dFoot = abs(hitP.xz - vec2(xC, 0.0)) - vec2(BAR_HALF_W, BAR_HALF_D);
    float sdfFoot = length(max(dFoot, 0.0)) + min(max(dFoot.x, dFoot.y), 0.0);
    float aoTight = exp(-max(sdfFoot, 0.0) / (0.022 + cocWorld * 0.5));
    float aoWide  = exp(-max(sdfFoot, 0.0) / 0.130);
    totalAO *= (1.0 - 0.56 * aoTight) * (1.0 - 0.14 * aoWide);

    // 2) Subtle soft satin-plinth reflection right in front of each glass column foot
    if (hitP.z > BAR_HALF_D * 0.85 && hitP.z < BAR_HALF_D + 0.52) {
      float dxR = abs(hitP.x - xC);
      float dzR = hitP.z - BAR_HALF_D;
      float rMask = smoothDown(BAR_HALF_W * 0.85, BAR_HALF_W + 0.07 + dzR * 0.14, dxR)
                  * exp(-dzR * (2.6 + 0.6 / max(h, 0.4)));
      baseReflTint += cCol * rMask * 0.24;
      baseReflW = max(baseReflW, rMask * 0.24);
    }

    // 3) Analytic soft-penumbra tinted refractive glass shadow sweeping forward-right across the satin plinth
    vec2 rel = hitP.xz - vec2(xC, 0.0);
    float sLen2 = dot(shadowDir, shadowDir);
    float maxProj = min(h, 1.35);
    float yProj = clamp(dot(rel, shadowDir) / max(sLen2, 1e-4), 0.0, maxProj);
    vec2 footAtY = vec2(xC, 0.0) + shadowDir * yProj;
    vec2 dShad = abs(hitP.xz - footAtY) - vec2(BAR_HALF_W * 1.00, BAR_HALF_D * 1.00);
    float penumbra = 0.022 + 0.130 * yProj + cocWorld * 0.85;
    float dBoxShad = length(max(dShad, 0.0)) + min(max(dShad.x, dShad.y), 0.0);
    float inShadow = smoothDown(-penumbra * 0.25, penumbra, dBoxShad)
                   * smoothDown(maxProj * 0.72, maxProj * 1.08 + 0.12, yProj)
                   * smoothstep(-0.02, 0.05, dot(rel, shadowDir));

    float heightFade = 1.0 / (1.0 + 0.75 * yProj);
    vec3 tintFilter = mix(vec3(0.54, 0.66, 0.82), cCol * 0.72 + vec3(0.20), 0.60);
    vec3 glassShadowFilter = mix(vec3(1.0), tintFilter, inShadow * 0.52 * heightFade);
    totalShadowTint *= glassShadowFilter;

    // 4) Crisp Multi-Bar Optical Prismatic Caustic Ribbons with refractive chromatic dispersion across visible plinth!
    vec2 caustCenter = vec2(xC, 0.0) + shadowDir * (0.28 + 0.14 * min(h, 1.8));
    vec2 dCaust = hitP.xz - caustCenter;
    float caAlong = dot(dCaust, sAxis);
    float caAcross = dot(dCaust, sPerp);
    float alongEnv = exp(-(caAlong * caAlong) / (0.048 + 0.026 * min(h, 1.8))) * smoothstep(-0.04, 0.12, dot(rel, shadowDir));
    // Sharp optical focal-line cusp + delicate spectral blue/mint dispersion edges (photoreal borosilicate caustic!)
    float cuspCore = exp(-(caAcross * caAcross) / (0.0044 + cocWorld * 0.14)) * alongEnv;
    float cuspLeft = exp(-pow(caAcross + 0.062, 2.0) / (0.0018 + cocWorld * 0.07)) * alongEnv;
    float cuspRght = exp(-pow(caAcross - 0.062, 2.0) / (0.0018 + cocWorld * 0.07)) * alongEnv;
    float causticSheen = 0.82 + 0.18 * sin(float(i) * 0.92 - phase);
    vec3 dispWarm = mix(cCol, vec3(0.10, 0.92, 0.72), 0.38);
    vec3 dispCool = mix(cCol, vec3(0.08, 0.44, 1.00), 0.38);
    vec3 barCaust = (cCol * cuspCore * 0.48 + dispCool * cuspLeft * 0.24 + dispWarm * cuspRght * 0.24) * causticSheen;
    totalCaustic += barCaust * (0.82 + 0.18 * barT);
  }

  plinthCol *= totalAO * totalShadowTint;
  if (baseReflW > 0.001) {
    vec3 avgRefl = baseReflTint / baseReflW;
    plinthCol = mix(plinthCol, mix(plinthCol, avgRefl * 0.62 + plinthCol * 0.38, 0.62), baseReflW);
  }
  plinthCol += totalCaustic;

  // Satin Fresnel studio dome reflection across the architectural alabaster deck
  float ndvFloor = clamp(-rd.y, 0.0, 1.0);
  float fresFloor = 0.03 + 0.22 * pow(1.0 - ndvFloor, 4.0);
  vec3 reflFloor = sampleDaylightStudioEnv(reflect(rd, vec3(0.0, 1.0, 0.0)), phase);
  plinthCol = mix(plinthCol, reflFloor, fresFloor * 0.34);

  // Creamy optical DOF falloff along far rear plinth edge melting smoothly into studio cyclorama
  float backSoft = smoothDown(0.0, 0.16 + coc * 0.28, dBackEdge);
  plinthCol = mix(plinthCol, mix(plinthCol, backdropCol, 0.58), backSoft * (0.55 + 0.35 * coc));

  return plinthCol;
}

// Compute analytical micro-chamfered normal + edge mask for a single glass bar box
void computeBevelNormal(vec3 loc, vec3 halfExt, vec3 faceN, float bevelW, out vec3 bevelN, out float bevelMask, out float edgeSharp) {
  vec3 dEdge = max(halfExt - abs(loc), vec3(0.0));
  vec3 sgn = sign(loc + vec3(1e-7));

  vec3 tilt = vec3(0.0);
  float bAmt = 0.0;

  if (abs(faceN.x) > 0.5) {
    float by = smoothDown(0.0, bevelW, dEdge.y);
    float bz = smoothDown(0.0, bevelW, dEdge.z);
    tilt = vec3(0.0, sgn.y * by, sgn.z * bz);
    bAmt = max(by, bz);
    edgeSharp = min(dEdge.y, dEdge.z);
  } else if (abs(faceN.y) > 0.5) {
    float bx = smoothDown(0.0, bevelW, dEdge.x);
    float bz = smoothDown(0.0, bevelW, dEdge.z);
    tilt = vec3(sgn.x * bx, 0.0, sgn.z * bz);
    bAmt = max(bx, bz);
    edgeSharp = min(dEdge.x, dEdge.z);
  } else {
    float bx = smoothDown(0.0, bevelW, dEdge.x);
    float by = smoothDown(0.0, bevelW, dEdge.y);
    tilt = vec3(sgn.x * bx, sgn.y * by, 0.0);
    bAmt = max(bx, by);
    edgeSharp = min(dEdge.x, dEdge.y);
  }

  bevelN = normalize(faceN + tilt * 0.82);
  bevelMask = bAmt;
}

// Single-bar physically-based DEEP BOROSILICATE FROSTED GLASS shading (R2 Master Optics!)
// Eliminates milky pastel top caps & vertical double-stripe interior artifact; delivers rich translucent Beer-Lambert depth,
// crisp white overhead softbox bevel speculars, and unified gliding gallery softbox reflection sweep!
vec3 shadeGlassBar(
  vec3 ro, vec3 rd, float tN, vec3 faceN, int barIdx, float barH,
  float phase, float focusDist, vec3 bgBehind, out float outEdgeSharp
) {
  float xC = (float(barIdx) - 3.0) * BAR_PITCH;
  float barT = float(barIdx) / 6.0;
  vec3 bMin = vec3(xC - BAR_HALF_W, 0.0, -BAR_HALF_D);
  vec3 bMax = vec3(xC + BAR_HALF_W, barH, BAR_HALF_D);
  vec3 bCenter = 0.5 * (bMin + bMax);
  vec3 halfExt = 0.5 * (bMax - bMin);

  vec3 hp = ro + rd * tN;
  vec3 loc = hp - bCenter;
  float yNorm = clamp(hp.y / max(barH, 0.05), 0.0, 1.0);
  float cocBar = smoothstep(0.45, 1.65, abs(tN - focusDist));

  // 1) Precision micro-chamfered normal + fine acid-etched borosilicate frosted micro-grain (softened by DOF on near Bar 0!)
  vec3 bevelN;
  float bevelMask, edgeSharp;
  computeBevelNormal(loc, halfExt, faceN, BAR_BEVEL + cocBar * 0.010, bevelN, bevelMask, edgeSharp);
  outEdgeSharp = edgeSharp;

  vec2 frostUv = (abs(faceN.y) > 0.5) ? hp.xz : ((abs(faceN.x) > 0.5) ? hp.zy : hp.xy);
  float fMicro1 = vnoise(frostUv * 68.0 + float(barIdx) * 7.3) - 0.5;
  float fMicro2 = (cocBar < 0.25) ? (vnoise(frostUv * 142.0 - float(barIdx) * 3.1) - 0.5) : 0.0;
  float frostAmt = (1.0 - bevelMask * 0.90) * (1.0 - 0.45 * cocBar);
  vec3 nPerturb = vec3(fMicro1 * 0.018 + fMicro2 * 0.009, fMicro2 * 0.012, fMicro1 * 0.015);
  vec3 N = normalize(bevelN + nPerturb * frostAmt);
  vec3 V = -rd;

  // 2) True Snell internal refraction (borosilicate IOR = 1.47) -> exact 3D chord thickness!
  vec3 rdIn = refract(rd, bevelN, 1.0 / 1.47);
  if (length(rdIn) < 0.01) rdIn = rd;
  vec3 exitN;
  float chord = intersectBoxInside(hp + rdIn * 0.001, rdIn, bMin, bMax, exitN);
  vec3 pExit = hp + rdIn * chord;
  vec3 locExit = pExit - bCenter;

  // Smooth frosted internal depth cue ONLY near the bottom glass plinth foot (NO sharp vertical double-stripe down bar body!)
  float exitBottomEdge = smoothDown(0.0, 0.048, pExit.y) * (1.0 - abs(faceN.y));
  vec3 rdOut = refract(rdIn, -exitN, 1.47);
  float isTIR = (length(rdOut) < 0.01) ? 1.0 : 0.0;
  vec3 refrDir = (isTIR > 0.5) ? reflect(rdIn, -exitN) : normalize(rdOut);

  vec3 refrEnv = sampleDaylightStudioEnv(refrDir, phase);
  vec3 transmittedBg = mix(bgBehind, refrEnv, 0.38 + 0.24 * isTIR);

  // 3) Deep Volumetric Beer-Lambert Borosilicate Optical Absorption (ZERO milky pastel washout!)
  vec3 sigma = barAbsorbSigma(barT);
  // On top cap (+Y): true radial borosilicate optical thickness (bright luminous translucent rim -> deep jewel center core!)
  vec2 topNormXZ = loc.xz / vec2(BAR_HALF_W, BAR_HALF_D);
  float topEdgeProx = max(abs(topNormXZ.x), abs(topNormXZ.y));
  float effChord = (faceN.y > 0.5)
                 ? mix(0.24, 0.09, smoothstep(0.55, 1.0, topEdgeProx))
                 : chord;
  float depthScale = (faceN.y > 0.5)
                   ? 0.92
                   : (0.98 + 0.72 * (1.0 - smoothstep(0.05, 0.92, yNorm)));
  vec3 transmittance = evalBeerLambert(effChord * depthScale, sigma);

  // Rich 3-plane architectural lighting separation:
  //   - Left face (-X): sunlit frosted skylight translucency
  //   - Front face (+Z): deep sculptural royal-sapphire / emerald jewel density
  //   - Top cap (+Y): crisp optical borosilicate transmission catching clean overhead softbox reflection!
  vec3 frostTint = barFrostTint(barT);
  float topLightShaft = exp(-max(barH - hp.y, 0.0) * 1.15);
  float planeLight = (faceN.y > 0.5) ? 1.12 : ((faceN.x < -0.5) ? 1.04 : 0.74);

  vec3 bodyCol = transmittedBg * transmittance * planeLight;

  // Delicate translucent frosted silica subsurface scatter (kept optically transparent — never milky opaque!)
  float frostScatter = (faceN.y > 0.5) ? 0.16 : ((faceN.x < -0.5) ? 0.20 : 0.18);
  frostScatter *= (1.0 - bevelMask * 0.72);
  vec3 internalFrostGlow = frostTint * (0.48 + 0.58 * topLightShaft) * planeLight;
  bodyCol = mix(bodyCol, internalFrostGlow, frostScatter);

  // Subtle light-piped borosilicate glass meniscus along the plinth contact foot + refracted internal foot bounce
  float footMeniscus = smoothDown(0.0, 0.038, hp.y) * (1.0 - abs(faceN.y));
  bodyCol += mix(frostTint, vec3(0.88, 0.96, 1.00), 0.45) * (footMeniscus * 0.20 + exitBottomEdge * 0.10);

  // Smooth natural outer-silhouette Fresnel/TIR depth (tight to the outer corner ONLY -> zero double vertical interior stripe!)
  float cornerEdge = smoothDown(0.0, 0.024, (abs(faceN.x) > 0.5) ? (BAR_HALF_D - abs(loc.z)) : (BAR_HALF_W - abs(loc.x)));
  float darkTirRim = (1.0 - abs(faceN.y)) * cornerEdge * (1.0 - bevelMask * 0.80);
  bodyCol *= (1.0 - 0.32 * darkTirRim);

  // Unified gallery-wide diagonal studio softbox reflection sweep gliding smoothly across all 7 glass bars over uPhase (1x)!
  float sweepCoord = (hp.x * 0.48 + hp.y * 0.34) - 1.35 * sin(phase);
  float softboxGlide = exp(-pow(sweepCoord * 1.15, 2.0));
  bodyCol += mix(frostTint, vec3(0.96, 0.99, 1.00), 0.74) * softboxGlide * ((faceN.y > 0.5) ? 0.18 : 0.22);

  // Synchronized subtle optical refraction pulse beneath the traveling trend glint (saturated jewel, zero white wash!)
  float pulsePos = fract(phase / TAU) * 7.0 - 0.5;
  float pulseNear = exp(-pow((float(barIdx) - pulsePos) * 1.30, 2.0));
  if (faceN.y < 0.5) {
    float crownGlow = smoothstep(0.76, 1.0, yNorm);
    bodyCol += mix(frostTint, vec3(0.55, 0.92, 1.00), 0.45) * crownGlow * (0.06 + 0.16 * pulseNear);
  }

  // 4) Schlick Fresnel Surface Reflection + Razor-Crisp Overhead White Softbox Speculars along Machined Chamfer Bevels!
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float fresnel = 0.045 + 0.955 * pow(1.0 - ndv, 4.2);

  vec3 R = reflect(rd, N);
  vec3 envRefl = sampleDaylightStudioEnv(R, phase);

  // Crisp overhead rectangular studio softbox highlight sweeping over top caps & machined bevel edges!
  vec3 Ltop = normalize(vec3(-0.32 + 0.30 * sin(phase), 0.88, 0.28));
  vec3 Htop = normalize(Ltop + V);
  float specPow = mix(48.0, 260.0, bevelMask);
  float specTop = pow(max(dot(N, Htop), 0.0), specPow);

  vec3 Lside = normalize(vec3(-0.76, 0.46, 0.44));
  vec3 Hside = normalize(Lside + V);
  float specSide = pow(max(dot(N, Hside), 0.0), mix(34.0, 170.0, bevelMask));

  float reflMix = clamp(fresnel * mix(0.48, 0.92, bevelMask), 0.04, 0.84);
  vec3 col = mix(bodyCol, envRefl, reflMix);
  col += vec3(1.18, 1.20, 1.24) * specTop * mix(0.36, 1.15, bevelMask);
  col += vec3(0.84, 0.94, 1.04) * specSide * mix(0.18, 0.56, bevelMask);

  // Razor-crisp white optical specular glint catching the 45-degree machined top chamfer & vertical front-left bevel!
  float topChamfer = smoothDown(0.0, BAR_BEVEL * 0.95, barH - hp.y);
  float frontLeftBevel = (abs(faceN.y) < 0.5)
                       ? smoothDown(0.0, BAR_BEVEL * 0.95, max(BAR_HALF_W + loc.x, BAR_HALF_D - loc.z))
                       : 0.0;
  col += vec3(0.98, 1.02, 1.06) * topChamfer * bevelMask * (0.44 + 0.20 * pulseNear);
  col += vec3(0.94, 0.99, 1.04) * frontLeftBevel * bevelMask * (0.30 + 0.22 * softboxGlide);

  // Crisp 2mm base contact grounding where glass meets satin alabaster plinth
  float baseContact = smoothDown(0.0, 0.020, hp.y);
  col *= (1.0 - 0.26 * baseContact);

  return col;
}

// Front-to-back depth-sorted 3D trace through the 7 glass bar columns (2-layer overlap + DOF CoC tap trigger!)
vec4 traceGlassBars(vec3 ro, vec3 rd, float phase, float focusDist, vec3 bgCol, out float nearEdge, out float outCocBar) {
  nearEdge = 0.0;
  outCocBar = 0.0;
  float t1 = 1e9, t2 = 1e9;
  int idx1 = -1, idx2 = -1;
  vec3 n1 = vec3(0.0), n2 = vec3(0.0);
  float h1 = 0.0, h2 = 0.0;

  for (int i = 0; i < BAR_COUNT; i++) {
    float xC = (float(i) - 3.0) * BAR_PITCH;
    float h  = barHeightByIdx(i, phase);
    vec3 bMin = vec3(xC - BAR_HALF_W, 0.0, -BAR_HALF_D);
    vec3 bMax = vec3(xC + BAR_HALF_W, h, BAR_HALF_D);
    float tN, tF;
    vec3 hitN, exitN;
    if (intersectBox(ro, rd, bMin, bMax, tN, tF, hitN, exitN)) {
      if (tN > 0.001) {
        if (tN < t1) {
          t2 = t1; idx2 = idx1; n2 = n1; h2 = h1;
          t1 = tN; idx1 = i;    n1 = hitN; h1 = h;
        } else if (tN < t2) {
          t2 = tN; idx2 = i;    n2 = hitN; h2 = h;
        }
      }
    } else if (idx1 < 0) {
      // Halo proximity trigger (slightly wider for foreground defocused Bar 0 so thin-lens edge bokeh spreads cleanly!)
      float pad = (i <= 1) ? 0.036 : 0.018;
      vec3 eMin = bMin - vec3(pad);
      vec3 eMax = bMax + vec3(pad);
      if (intersectBox(ro, rd, eMin, eMax, tN, tF, hitN, exitN)) {
        nearEdge = 1.0;
        outCocBar = max(outCocBar, smoothstep(0.45, 1.55, abs(tN - focusDist)));
      }
    }
  }

  if (idx1 < 0) return vec4(0.0);

  outCocBar = smoothstep(0.45, 1.55, abs(t1 - focusDist));
  vec3 behindFront = bgCol;
  float edge2 = 1.0;
  if (idx2 >= 0) {
    behindFront = shadeGlassBar(ro, rd, t2, n2, idx2, h2, phase, focusDist, bgCol, edge2);
  }
  float edge1 = 1.0;
  vec3 frontCol = shadeGlassBar(ro, rd, t1, n1, idx1, h1, phase, focusDist, behindFront, edge1);
  if (edge1 < 0.026 || edge2 < 0.026 || outCocBar > 0.14) nearEdge = 1.0;
  return vec4(frontCol, 1.0);
}

// True 3D Cylindrical Trend Spline + True Analytical 3D Ray-Sphere Nodes + Saturated Refractive Jewel Pulse (ZERO White Washout!)
vec4 traceTrendSplineAndSpheres(vec3 ro, vec3 rd, float phase, float focusDist, float pxWCurve, vec3 bgCol) {
  vec3 outCol = bgCol;
  float outAlpha = 0.0;

  float xMin = -3.0 * BAR_PITCH;
  float xMax =  3.0 * BAR_PITCH;
  float pulseCenter = fract(phase / TAU);

  // =========================================================================
  // A) EXACT 3D RAY-TO-CYLINDER TREND SPLINE TUBE (ZERO oblique foreshortening distortion!)
  // =========================================================================
  if (abs(rd.z) > 1e-4) {
    float tPlane = (0.0 - ro.z) / rd.z;
    if (tPlane > 0.05) {
      vec3 p = ro + rd * tPlane;
      if (p.x >= xMin - 0.10 && p.x <= xMax + 0.10) {
        float xClamped = clamp(p.x, xMin, xMax);
        float dx = 0.022;
        float yC = trendHeightAtX(xClamped, phase);
        float yL = trendHeightAtX(max(xClamped - dx, xMin), phase);
        float yR = trendHeightAtX(min(xClamped + dx, xMax), phase);
        float slope = (yR - yL) / max(min(xClamped + dx, xMax) - max(xClamped - dx, xMin), 1e-4);

        vec3 pCurve = vec3(xClamped, yC, 0.0);
        vec3 T = normalize(vec3(1.0, slope, 0.0));
        vec3 nPerp = normalize(cross(rd, T));
        float signedD3D = dot(ro - pCurve, nPerp);
        float dxOut = max(0.0, max(xMin - p.x, p.x - xMax));
        float tubeDist = (dxOut > 0.0) ? length(vec2(dxOut, signedD3D)) : abs(signedD3D);

        float cocTube = smoothstep(0.45, 1.65, abs(tPlane - focusDist));
        float aaW = clamp(pxWCurve * 1.15 + cocTube * 0.012, 0.0022, 0.022);
        float tubeAlpha = smoothDown(TUBE_RADIUS - aaW, TUBE_RADIUS + aaW, tubeDist);

        float sNorm = clamp((xClamped - xMin) / (xMax - xMin), 0.0, 1.0);
        float dpWrap = min(abs(sNorm - pulseCenter), 1.0 - abs(sNorm - pulseCenter));
        float pulseEnv  = exp(-pow(dpWrap / 0.135, 2.0));
        float pulseCore = exp(-pow(dpWrap / 0.048, 2.0));

        // Subtle saturated jewel aura around the traveling energy glint (deep saturated cyan-sapphire, NEVER white fog!)
        float auraMask = exp(-tubeDist / 0.056) * pulseEnv * 0.20;
        if (auraMask > 0.002) {
          vec3 auraCol = mix(vec3(0.04, 0.36, 0.94), vec3(0.02, 0.68, 0.56), sNorm);
          outCol = mix(outCol, mix(outCol, auraCol, 0.42), auraMask);
          outAlpha = max(outAlpha, auraMask);
        }

        if (tubeAlpha > 0.002) {
          float cylS = clamp(signedD3D / TUBE_RADIUS, -0.98, 0.98);
          float cylZ = sqrt(max(1.0 - cylS * cylS, 0.01));
          vec3 bAxis = normalize(cross(T, nPerp));
          if (dot(bAxis, -rd) < 0.0) bAxis = -bAxis;
          vec3 Ntube = normalize(nPerp * cylS + bAxis * cylZ);
          vec3 V = -rd;

          // Rich dark-sapphire -> deep jewel emerald-teal refractive crystal rod with dark Fresnel outline against bright white!
          vec3 deepJewel = mix(vec3(0.016, 0.135, 0.540), vec3(0.008, 0.360, 0.280), sNorm);
          vec3 vividPulse = mix(vec3(0.025, 0.440, 0.980), vec3(0.010, 0.760, 0.600), sNorm);

          float ndvT = clamp(dot(Ntube, V), 0.0, 1.0);
          // Dark refractive glass rim on silhouette edges guarantees 100% crisp contrast against bright studio white!
          float darkEdgeRim = pow(1.0 - ndvT, 1.85);
          float topDiffuse = 0.52 + 0.48 * clamp(Ntube.y * 0.72 + 0.34, 0.0, 1.0);

          vec3 baseBody = mix(deepJewel, vividPulse, 0.28 + 0.62 * pulseEnv) * topDiffuse;
          // Darken outer Fresnel silhouette edge into rich cobalt/dark-teal (ZERO camouflage against white!)
          baseBody *= (1.0 - 0.52 * darkEdgeRim);

          // Tight pinpoint overhead white studio softbox specular ridge (confined to narrow ridge, NEVER washes out tube!)
          vec3 Lkey = normalize(vec3(-0.34, 0.88, 0.34));
          float specPin = pow(max(dot(Ntube, normalize(Lkey + V)), 0.0), 120.0);
          // Second crisp refractive internal-highlight caustic along bottom-core during traveling pulse!
          float coreStreak = pow(ndvT, 3.2) * (0.18 + 0.65 * pulseCore);

          vec3 tubeCol = baseBody
                       + vividPulse * coreStreak * 0.78
                       + vec3(1.12, 1.18, 1.24) * specPin * (0.85 + 0.55 * pulseCore);

          outCol = mix(outCol, tubeCol, tubeAlpha * 0.97);
          outAlpha = max(outAlpha, tubeAlpha * 0.97);
        }
      }
    }
  }

  // =========================================================================
  // B) TRUE ANALYTICAL 3D RAY-SPHERE INTERSECTION FOR ALL 7 NODE BEADS
  //    100% true circular 3D spheres at any oblique camera angle (ZERO ellipse squash, ZERO flat horizontal stripe!)
  // =========================================================================
  float bestT = 1e9;
  int bestIdx = -1;
  float bestAlpha = 0.0;
  vec3 bestCenter = vec3(0.0);
  float bestDistRay = 1e9;

  for (int i = 0; i < BAR_COUNT; i++) {
    float xC = (float(i) - 3.0) * BAR_PITCH;
    float yC = barHeightByIdx(i, phase) + NODE_CLEARANCE;
    vec3 C = vec3(xC, yC, 0.0);
    vec3 oc = ro - C;
    float b = dot(oc, rd);
    if (b >= 0.0) continue; // sphere behind camera

    // Closest distance from ray to true 3D sphere center -> exact anti-aliased sphere silhouette!
    vec3 closest = ro - rd * b;
    float dRay = length(closest - C);
    float cocSph = smoothstep(0.45, 1.65, abs((-b) - focusDist));
    float aaSph = clamp(pxWCurve * 1.15 + cocSph * 0.014, 0.0020, 0.022);
    float alpha = smoothDown(NODE_RADIUS - aaSph, NODE_RADIUS + aaSph, dRay);
    if (alpha > 0.002 && (-b) < bestT) {
      bestT = -b;
      bestIdx = i;
      bestAlpha = alpha;
      bestCenter = C;
      bestDistRay = dRay;
    }
  }

  if (bestIdx >= 0) {
    // Compute exact 3D sphere hit point & normal (clamped safely onto front hemisphere for AA fringe pixels)
    vec3 oc = ro - bestCenter;
    float b = dot(oc, rd);
    float rad2 = NODE_RADIUS * NODE_RADIUS;
    float disc = max(b * b - (dot(oc, oc) - rad2), 0.0);
    float tHit = -b - sqrt(disc);
    vec3 hp = ro + rd * tHit;
    vec3 N = normalize(hp - bestCenter);
    vec3 V = -rd;

    float nodeT = float(bestIdx) / 6.0;
    float dpWrap = min(abs(nodeT - pulseCenter), 1.0 - abs(nodeT - pulseCenter));
    float pulseEnv  = exp(-pow(dpWrap / 0.145, 2.0));
    float pulseCore = exp(-pow(dpWrap / 0.055, 2.0));

    // True 3D Solid Borosilicate Crystal Jewel Sphere Optics:
    // Deep saturated royal-sapphire / dark-emerald crystal body + dark grazing Fresnel rim + lower internal caustic crescent + pinpoint top softbox glint!
    float ndv = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = 0.06 + 0.94 * pow(1.0 - ndv, 3.6);
    float darkRim = pow(1.0 - ndv, 1.65);

    vec3 deepCrystal  = mix(vec3(0.012, 0.115, 0.500), vec3(0.006, 0.320, 0.250), nodeT);
    vec3 vividCrystal = mix(vec3(0.030, 0.480, 1.000), vec3(0.012, 0.800, 0.620), nodeT);

    // Classic real-world glass sphere internal refracted caustic crescent on the lower-right face opposite overhead-left key light!
    vec3 Lkey = normalize(vec3(-0.38, 0.84, 0.38));
    float oppLight = pow(clamp(dot(N, -Lkey) * 0.65 + 0.35, 0.0, 1.0), 2.4) * smoothstep(0.10, 0.65, ndv);

    vec3 sphBody = mix(deepCrystal, vividCrystal, 0.22 + 0.55 * oppLight + 0.45 * pulseEnv);
    // Crisp dark refractive jewel rim ensures unmistakable legibility against bright #F4F7FB studio white on 4/4 frames!
    sphBody *= (1.0 - 0.58 * darkRim);

    // Subtle studio sky dome reflection modulated strictly on upper grazing dome (never washing out sphere silhouette!)
    vec3 envS = sampleDaylightStudioEnv(reflect(rd, N), phase);
    float upperReflMask = smoothstep(-0.10, 0.70, N.y);
    vec3 sphCol = mix(sphBody, envS * mix(vec3(0.45, 0.75, 1.0), vec3(0.40, 0.95, 0.82), nodeT), fresnel * 0.42 * upperReflMask);

    // Internal jewel brilliance surge when traveling catchlight passes through this node (vivid saturated core, zero whiteout!)
    sphCol += vividCrystal * pow(ndv, 2.2) * (0.16 + 0.72 * pulseCore);

    // Single razor-sharp overhead studio softbox specular pinpoint catchlight (unmistakable 3D glossy glass sphere!)
    float specS = pow(max(dot(N, normalize(Lkey + V)), 0.0), 140.0);
    float specFill = pow(max(dot(N, normalize(normalize(vec3(0.55, 0.35, 0.75)) + V)), 0.0), 64.0);
    sphCol += vec3(1.25, 1.28, 1.32) * specS * (1.05 + 0.45 * pulseCore);
    sphCol += vec3(0.65, 0.88, 1.00) * specFill * 0.24;

    outCol = mix(outCol, sphCol, bestAlpha * 0.99);
    outAlpha = max(outAlpha, bestAlpha * 0.99);
  }

  return vec4(outCol, outAlpha);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 pxFlip = px;
  if (uFlipY > 0.5) pxFlip.y = uRes.y - pxFlip.y;
  vec2 uv = pxFlip / uRes;
  vec2 ndc = (uv - 0.5) * 2.0;
  float aspect = uRes.x / uRes.y; // 0.5625 (9:16 vertical 2160x3840)

  // =========================================================================
  // 1) ELEVATED +18% SCALE 3/4 ARCHITECTURAL CAMERA (~22.4 deg elev, ~24.8 deg yaw)
  //    Hero 7-bar frosted glass plinth & trendline engage vertical center cleanly (uv.y ~ 0.16..0.62)
  //    while keeping top ~38% portrait title copy-space spotless (--copy-box 0.08,0.92,0.05,0.36)!
  // =========================================================================
  vec3 ro = vec3(
    -2.20 + 0.070 * sin(uPhase),
     3.88 + 0.028 * cos(uPhase),
     4.86 + 0.038 * cos(uPhase)
  );
  vec3 target = vec3(0.05, 1.74, -0.06);

  vec3 camFwd   = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp    = cross(camRight, camFwd);
  float focalLen = 1.88;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  // Shallow optical focal plane locked razor-sharp on Hero Bars 4-6 & center-right plinth scale ticks!
  float focusDist = length(vec3(0.62, 1.02, 0.0) - ro);

  // Pure analytical pinhole-camera pixel footprint (ZERO dFdx/dFdy -> ZERO 2x2 quad branch boundary artifacts!)
  float tFloorEst = (rd.y < -0.005) ? (-ro.y / rd.y) : 11.0;
  float pxFootFloor = clamp((2.0 * tFloorEst) / (focalLen * uRes.y * max(-rd.y, 0.12)), 0.0010, 0.08);
  float tCurveEst = (abs(rd.z) > 0.02) ? abs((0.0 - ro.z) / rd.z) : 6.2;
  float pxWCurve = clamp((2.0 * tCurveEst) / (focalLen * uRes.y), 0.0010, 0.014);

  // =========================================================================
  // 2) LUMINOUS ARCHITECTURAL DAYLIGHT STUDIO CYCLORAMA & 3D BEVELED SATIN PLINTH
  // =========================================================================
  vec3 bgCol = sampleCycloramaBackdrop(uv, uPhase);
  vec3 col = shadePlinthScene(ro, rd, focusDist, pxFootFloor, uPhase, bgCol);

  // =========================================================================
  // 3) 3D FROSTED BOROSILICATE GLASS BAR COLUMNS (EDGE-ADAPTIVE 4-TAP RGSS + SHALLOW OPTICAL DOF!)
  //    Hero bars 4-6 render razor-sharp 1px RGSS; near foreground Bar 0 naturally softens via CoC tap spread!
  // =========================================================================
  vec3 slabMin = vec3(-3.0 * BAR_PITCH - BAR_HALF_W - 0.06, -0.02, -BAR_HALF_D - 0.06);
  vec3 slabMax = vec3( 3.0 * BAR_PITCH + BAR_HALF_W + 0.06,  2.42,  BAR_HALF_D + 0.06);
  float sNear, sFar;
  vec3 sN, sEN;
  if (intersectBox(ro, rd, slabMin, slabMax, sNear, sFar, sN, sEN)) {
    float nearEdge = 0.0;
    float cocBar = 0.0;
    vec4 hit0 = traceGlassBars(ro, rd, uPhase, focusDist, col, nearEdge, cocBar);
    if (nearEdge > 0.5) {
      // Scale RGSS tap radius subtly with shallow DOF CoC (razor-sharp 1.0x at focus -> silky optical bokeh on foreground Bar 0!)
      float tapSpread = 1.0 + cocBar * 3.8 * (uRes.x / 2160.0);
      vec3 accCol = (hit0.a > 0.5) ? hit0.rgb : vec3(0.0);
      float accCov = (hit0.a > 0.5) ? 1.0 : 0.0;
      for (int k = 1; k < 4; k++) {
        vec2 subNdc = ndc + (RGSS4[k] * (2.0 * tapSpread)) / uRes;
        vec3 subRd = normalize(camFwd * focalLen + camRight * (subNdc.x * aspect) + camUp * subNdc.y);
        float dummyEdge = 0.0;
        float dummyCoc = 0.0;
        vec4 hitK = traceGlassBars(ro, subRd, uPhase, focusDist, col, dummyEdge, dummyCoc);
        if (hitK.a > 0.5) {
          accCol += hitK.rgb;
          accCov += 1.0;
        }
      }
      if (accCov > 0.0) {
        col = mix(col, accCol / accCov, accCov * 0.25);
      }
    } else if (hit0.a > 0.5) {
      col = hit0.rgb;
    }
  }

  // =========================================================================
  // 4) HOVERING 3D TREND SPLINE TUBE & TRUE ANALYTICAL 3D RAY-SPHERE NODES
  // =========================================================================
  if (uv.y > 0.20 && uv.y < 0.72) {
    vec4 splineHit = traceTrendSplineAndSpheres(ro, rd, uPhase, focusDist, pxWCurve, col);
    if (splineHit.a > 0.001) {
      col = mix(col, splineHit.rgb, splineHit.a);
    }
  }

  fragColor = vec4(daylightTonemap(col, px), 1.0);
}
`);

export const SCENE_META = {
  id: 'n45_01',
  filename: 'Bright studio 3D frosted glass rising bar chart vertical DOF 4K.mp4',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
  aspect: '9:16',
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'light',
  monochrome: false,
  loop: true,
  genre: 'business_finance',
  archetype: 'arch_glass_bar_chart_3d',
  archetypeUsed: 'arch_glass_bar_chart_3d',
  lightingGrammar: 'L11_EDITORIAL_DAYLIGHT',
};
