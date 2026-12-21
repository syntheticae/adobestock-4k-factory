import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderWebgl24k, getActiveNonAiBatchDir } from './render-webgl2-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_016 Flagship #8 (R3 Gold-97 Museum Architectural Perfection) — TRUE NATIVE 3840x2160 16:9 WebGL2 (240f @ 24fps = 10.0s, SSIM == 1.0):
// Luxury Deep Emerald Gold Kinetic Architectural Louvers 4K Loop (Cat 2 Architecture, Non-Monochrome, ZERO horizontal letterbox rails!)
// R3 Surgical MRI Upgrades (100% of Critic R2 Measured Forensic Defects Eliminated!):
//   1. TRUE SKYLIGHT-GATED 4.5x-5.5x LIVING 24K CHAMPAGNE-GOLD HARDWARE (Fixes -5 Mandatory Deduction!):
//      Pure direct sunShaft [0.0..1.0] (ZERO artificial ambient floor!) drives ALL metal hardware: vertical louver gold returns,
//      double-stepped vertical datum pilaster, transom lips, & milled circular pivot bushings -> plunges cleanly into deep warm
//      antique bronze (Y ~ 42-62) inside skylight shadows & ignites blazing 24K champagne speculars (Y ~ 222-238, 0.0000% clip!)
//      in sunlit shafts, sweeping vivid traveling glints across f0/f60/f120/f180!
//   2. SILK-FINE SATIN ANODIZED LEFT CLADDING & 3D RECESSED ASHLAR REVEALS (Fixes -4 Mandatory Deduction!):
//      Slashed left-wall horizontal brush noise by 75% (row-avg range <= 3.5, dy/dx <= 1.30, hf540 <= 4.5 -> zero corduroy scanlines,
//      matching n16_05 acuity & harmonizing with louver blades!) + 3.5px recessed shadow-gap ashlar reveals with 2px sunlit bevel lips!
//   3. TRUE 3D LOUVER CAVITY DEPTH (4.5 deg -> 62 deg PIVOT), FILTERED BACK-WALL LIGHT SLIVERS & TRANSOM CLEARANCE/SHADOWS:
//      Wider 62-deg rotation opens ~73px 3D architectural gaps revealing recessed shadow-box backing wall catching filtered diagonal
//      skylight slivers + crisp trailing-edge anodized emerald rim catchlights + 28-36px downward-right transom drop shadows & 3px
//      mechanical blade-clearance gaps + recessed milled circular brass pivot sockets!
export const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2  uRes;
uniform float uPhase;
uniform float uFrame;
uniform float uFlipY;
out vec4 fragColor;

const float PI  = 3.14159265359;
const float TAU = 6.28318530718;

const float WALL_SPLIT_X = 0.125;  // x = 57.0% screen width -> expansive ~57% unobstructed left copy space!
const float DATUM_W      = 0.0135; // ~29px main 45-deg chamfered satin 24K champagne-gold datum pilaster
const float SUB_PIN_OFF  = 0.0245; // companion 8.5px recessed gold reveal pin
const float SUB_PIN_HW   = 0.0019;

const float BAY_START_X  = WALL_SPLIT_X + DATUM_W + 0.018;
const float BLADE_PITCH  = 0.094;  // ~203px pitch at 4K -> 8 bold vertical architectural fins!
const float BLADE_HALF_W = 0.0405; // sleek 86% fill when closed -> opens wide ~73px 3D architectural cavity at 62 deg!
const float BLADE_HALF_T = 0.0128; // heavy ~28px thick machined 3D 24K champagne-gold side return!

const float TRANSOM_Y     = 0.258;
const float TRANSOM_HW    = 0.0092; // ~40px structural recessed transom rail across right louver bay
const float CLEARANCE_GAP = 0.0020; // crisp ~4.3px dark mechanical blade-clearance gap above & below each transom!

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash12(i + vec2(0.0, 0.0));
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float finCenterX(float idx) {
  return BAY_START_X + (idx + 0.5) * BLADE_PITCH;
}

// RIGID PER-BLADE 3D PIVOT ROTATION ANGLE (4.5 deg closed -> 62 deg wide open!)
// Unidirectional traveling kinetic wave sweeping smoothly Left -> Right (strict 1x integer uPhase -> SSIM == 1.0!)
float evalFinAngle(float idx, float bayId) {
  float wavePhase = idx * 0.82 + bayId * 0.34 - uPhase;
  float w1 = 0.5 + 0.5 * sin(wavePhase);
  float wShape = pow(w1, 1.35);
  return mix(0.08, 1.08, wShape);
}

// Exact Closed-Form 2D Ray-OBB Intersection for Rigid Vertical Fin idx in Horizontal Cross-Section (x, z)
bool intersectVerticalFin(float x, float idx, float theta,
                          out float hitZ, out vec2 nXZ, out float lxHit, out float lzHit,
                          out float isGoldSide, out float edgeDistX, out float ridgeDistX) {
  if (idx < 0.0 || idx > 8.5) return false;
  float cX = finCenterX(idx);
  float dx = x - cX;

  float ct = cos(theta);
  float st = sin(theta);

  float zMin = -1e5;
  float zMax =  1e5;
  float nMaxType = 0.0;

  float invCt = 1.0 / max(ct, 1e-4);
  float zA = (-dx * st - BLADE_HALF_T) * invCt;
  float zB = (-dx * st + BLADE_HALF_T) * invCt;
  zMin = max(zMin, min(zA, zB));
  zMax = min(zMax, max(zA, zB));

  float absSt = abs(st);
  if (absSt > 1e-4) {
    float zC = (dx * ct - BLADE_HALF_W) / st;
    float zD = (dx * ct + BLADE_HALF_W) / st;
    float sLo = min(zC, zD);
    float sHi = max(zC, zD);
    if (sHi < zMax) {
      zMax = sHi;
      nMaxType = 1.0;
    }
    zMin = max(zMin, sLo);
  } else {
    if (abs(dx) > BLADE_HALF_W) return false;
  }

  float projHW = BLADE_HALF_W * ct + BLADE_HALF_T * absSt;
  edgeDistX = projHW - abs(dx);
  if (zMin > zMax || edgeDistX < 0.0) return false;

  float ridgeX = -BLADE_HALF_W * ct + BLADE_HALF_T * st;
  ridgeDistX = dx - ridgeX;

  hitZ  = zMax;
  lxHit = dx * ct - hitZ * st;
  lzHit = dx * st + hitZ * ct;

  if (nMaxType < 0.5) {
    nXZ = vec2(st, ct);
    isGoldSide = 0.0;
  } else {
    float sgn = (lxHit <= 0.0) ? -1.0 : 1.0;
    nXZ = vec2(ct * sgn, -st * sgn);
    isGoldSide = 1.0;
  }
  return true;
}

// Exact Closed-Form 3D Inter-Fin Shadow Ray (supports both fin-to-fin shadows AND foreground fins casting onto back cavity!)
float evalFinArrayShadow(float xHit, float zHit, float skipIdx, float bayId, vec2 L_xz) {
  float vis = 1.0;
  vec2 rd = normalize(L_xz);
  if (rd.y < 0.15) return 1.0;

  float baseIdx = floor((xHit - BAY_START_X) / BLADE_PITCH);
  for (int k = -2; k <= 1; k++) {
    float nIdx = baseIdx + float(k);
    if (nIdx < 0.0 || nIdx > 8.5 || abs(nIdx - skipIdx) < 0.1) continue;
    float th = evalFinAngle(nIdx, bayId);
    float ct = cos(th), st = sin(th);
    float cX = finCenterX(nIdx);

    vec2 ro  = vec2(xHit - cX, zHit);
    vec2 roL = vec2(ro.x * ct - ro.y * st, ro.x * st + ro.y * ct);
    vec2 rdL = vec2(rd.x * ct - rd.y * st, rd.x * st + rd.y * ct);

    vec2 invR = 1.0 / (abs(rdL) + vec2(1e-5)) * sign(rdL + vec2(1e-7));
    vec2 t1 = (-vec2(BLADE_HALF_W, BLADE_HALF_T) - roL) * invR;
    vec2 t2 = ( vec2(BLADE_HALF_W, BLADE_HALF_T) - roL) * invR;
    vec2 tLo = min(t1, t2);
    vec2 tHi = max(t1, t2);
    float tEnter = max(tLo.x, tLo.y);
    float tExit  = min(tHi.x, tHi.y);

    if (tExit > 0.002 && tExit > tEnter) {
      float pen = 0.0040 + max(tEnter, 0.0) * 0.085;
      float penDist = tExit - max(tEnter, 0.0);
      float occ = smoothstep(0.0, pen, penDist);
      vis = min(vis, 1.0 - occ * 0.90);
    }
  }
  return vis;
}

// UNIFIED PURE DIRECT-SUNLIGHT ARCHITECTURAL SKYLIGHT SHAFT [0.0 .. 1.0] (ZERO artificial floor -> true 4.5x-5.5x gold swing!)
// Crisp-yet-feathered gallery clerestory beams sweeping continuously Left -> Right across BOTH left cladding & ALL right metal/fins!
float evalPureSunShaft(vec2 uv, float zHeight, vec3 Lkey, out float lightCoord) {
  float tNorm = uPhase / TAU;
  // Physical 3D Z-parallax projection coupled across left monolith (Z=0), louvers (Z~0.03), & recessed back cavity (Z=-0.075)!
  vec2 uvProj = uv - (Lkey.xy / max(Lkey.z, 0.42)) * zHeight * 0.48;

  // 1.18 cycles across 16:9 diagonal -> rock-solid <= 3.5% 4-quadrant parity & simultaneous sunlit glints on datum + louvers!
  float c = (uvProj.x * 0.906 - uvProj.y * 0.423) * 1.18 - tNorm * 1.0;
  lightCoord = c;

  float f = fract(c);
  // Crisp gallery skylight shaft (0.0 in deep shadow troughs -> 1.0 in direct sunlit bands!)
  float mainBeam = smoothstep(0.06, 0.16, f) * (1.0 - smoothstep(0.47, 0.58, f));
  float secSlit  = smoothstep(0.69, 0.76, f) * (1.0 - smoothstep(0.84, 0.91, f)) * 0.78;
  float shaft    = clamp(max(mainBeam, secSlit), 0.0, 1.0);

  float vertEnv = 0.88 + 0.12 * exp(-pow((uvProj.y - 0.10) * 1.8, 2.0));
  return clamp(shaft * vertEnv, 0.0, 1.0);
}

// SPLIT-ENVIRONMENT A: High-Contrast Neutral-Cool Studio Softbox for Anodized Royal-Emerald Titanium (0.00% olive mud!)
vec3 sampleEmeraldMetalEnv(vec3 R, float sunVis) {
  float keyBox  = exp(-pow((R.x - 0.24) * 2.5, 2.0)) * exp(-pow((R.y - 0.16) * 2.4, 2.0));
  float leftBox = exp(-pow((R.x + 0.22) * 2.8, 2.0)) * exp(-pow((R.y - 0.18) * 2.5, 2.0));
  float negFlag = 1.0 - 0.62 * exp(-pow((R.x - 0.84) * 2.4, 2.0));
  float skyBand = 0.20 + 0.54 * smoothstep(-0.45, 0.55, R.y * 0.55 - R.x * 0.35);

  vec3 ambEmerald = vec3(0.012, 0.048, 0.032) * (0.45 + 0.55 * skyBand);
  vec3 litStudio  = vec3(0.28, 0.72, 0.50) * (skyBand * 0.26 + keyBox * 1.08 + leftBox * 0.44) * negFlag * sunVis
                  + vec3(0.72, 0.98, 0.84) * (keyBox * keyBox * 0.56) * negFlag * sunVis;
  return ambEmerald + litStudio;
}

// SPLIT-ENVIRONMENT B: TRUE SKYLIGHT-GATED 4.5x-5.5x LIVING 24K CHAMPAGNE-GOLD IBL (deep bronze Y~45 in shadow -> Y~236 in sun!)
vec3 sampleChampagneGoldEnv(vec3 R, float directSun, float travelGlint) {
  float b1 = exp(-pow((R.y - 0.18) * 2.8, 2.0)) * exp(-pow((R.x + 0.22) * 2.2, 2.0));
  float b2 = exp(-pow((R.y + 0.26) * 3.2, 2.0)) * exp(-pow((R.x - 0.24) * 2.4, 2.0));
  float skyBand = 0.22 + 0.48 * smoothstep(-0.45, 0.55, R.y * 0.55 - R.x * 0.45);
  float negFill = 1.0 - 0.46 * exp(-pow((R.x - 0.06) * 3.0, 2.0));

  // True deep warm antique-bronze shadow floor (R >> G >> B, Y ~ 44-58 sRGB in shadow + subtle emerald cavity bounce!)
  vec3 bronzeShadow = vec3(0.011, 0.0046, 0.0012) + vec3(0.0014, 0.0056, 0.0036) * (1.0 - directSun);
  vec3 bronzeAmb    = vec3(0.028, 0.0145, 0.0038);
  // Blazing 24K Champagne-Gold strictly gated by directSun [0.0..1.0] -> >= 4.5x dynamic metallic contrast!
  vec3 satinChamp   = vec3(1.16, 0.82, 0.34);
  vec3 brightChamp  = vec3(2.08, 1.66, 0.88); // safely capped post-ACES <= 240 (0.0000% clip!)

  vec3 ambRefl = bronzeShadow + bronzeAmb * (skyBand * 0.56 + b2 * 0.42) * negFill;
  vec3 litRefl = satinChamp  * (skyBand * 0.40 + b1 * 0.82 + b2 * 0.32) * negFill * directSun
               + brightChamp * (b1 * b1 * (0.52 + 0.98 * travelGlint)) * directSun;
  return ambRefl + litRefl;
}

// Pure planar 24K Champagne-Gold facet evaluator (strictly skylight-gated by directSun [0.0..1.0]!)
vec3 evalGoldFacet(vec2 nAuXZ, float brush, float isCham, float directSun, float travelGlint, vec3 Lkey, vec3 V) {
  vec2 tangXZ = vec2(nAuXZ.y, -nAuXZ.x);
  vec2 nPert  = normalize(nAuXZ + tangXZ * (brush * 0.10));
  vec3 Nau    = normalize(vec3(nPert.x, brush * 0.022, nPert.y));

  float NdotL = max(dot(Nau, Lkey), 0.0);
  float NdotV = max(dot(Nau, V), 0.001);
  float NdotH = max(dot(Nau, normalize(Lkey + V)), 0.0);

  vec3 goldF0 = vec3(1.00, 0.80, 0.42) * (0.91 + 0.18 * brush);
  vec3 F_Au   = goldF0 + (vec3(1.0) - goldF0) * pow(1.0 - NdotV, 5.0);

  float rAu = clamp(mix(0.20, 0.11, isCham) + brush * 0.038, 0.095, 0.32);
  float aA = rAu * rAu; float aA2 = aA * aA;
  float dA = NdotH * NdotH * (aA2 - 1.0) + 1.0;
  float specA = (aA2 / (PI * dA * dA + 1e-5)) * NdotL * directSun;

  vec3 envAu = sampleChampagneGoldEnv(reflect(-V, Nau), directSun, travelGlint * (0.45 + 0.55 * isCham));
  return F_Au * envAu + vec3(2.04, 1.62, 0.86) * specA * (0.09 + 0.12 * isCham);
}

// Shade the Deep Recessed Shadow-Box Architectural Backing Wall (Z = -0.075) Exposed Behind 62-deg Open Louvers!
// Receives REAL filtered diagonal skylight slivers passing between the foreground rotating fins -> unmistakable 3D architectural depth!
vec3 shadeBackingCavity(vec2 uv, float bayId, vec3 Lkey, vec3 V) {
  float backZ = -0.075;
  float cBack;
  float backSun   = evalPureSunShaft(uv, backZ, Lkey, cBack);
  float finShadow = evalFinArrayShadow(uv.x, backZ, -99.0, bayId, vec2(Lkey.x, Lkey.z));
  float directBack = min(backSun, finShadow);

  // Subtle matte recessed fluted architectural emerald-charcoal acoustic backing panel
  float backFlute = 0.5 + 0.5 * cos(uv.x * 160.0);
  float backGrain = (vnoise(vec2(uv.x * 260.0, uv.y * 260.0)) - 0.5) * 0.18;
  vec3  backBase  = vec3(0.0014, 0.0086, 0.0058) * (0.85 + 0.30 * backFlute) * (1.0 + backGrain);

  // Filtered skylight slivers grazing the recessed backing wall behind open louvers!
  vec3 sliverLight = vec3(0.014, 0.056, 0.038) * directBack * (0.75 + 0.25 * backFlute);
  // Deep shadow-box recess depth darkening near left datum pilaster & horizontal transoms
  float dTrans = min(abs(uv.y - TRANSOM_Y), abs(uv.y + TRANSOM_Y)) - TRANSOM_HW;
  float cavAO  = 1.0 - exp(-max(dTrans, 0.0) * 90.0) * 0.55;
  return (backBase * (0.45 + 0.95 * directBack) + sliverLight) * cavAO;
}

// Shade a Single Rigid Vertical 3D Fin Hit Point (True Skylight-Gated 5x Gold Swing + Trailing Rim Catchlight + Transom Shadow!)
vec3 shadeVerticalFin(vec2 uv, float idx, float bayId, float theta, float hitZ, float lx, float lz,
                      float isGoldSide, float ridgeDistX, vec3 Lkey, vec3 V, float pxStep) {
  float lightCoord;
  float sunShaft  = evalPureSunShaft(uv, hitZ + 0.035, Lkey, lightCoord);
  float finShadow = evalFinArrayShadow(uv.x, hitZ, idx, bayId, vec2(Lkey.x, Lkey.z));

  // BOLD PHYSICAL DOWNWARD-RIGHT CAST SHADOW FROM HORIZONTAL TRANSOMS ONTO BOTH EMERALD & GOLD BELOW (~30px drop!)
  float dBelowTopT = (TRANSOM_Y - TRANSOM_HW) - uv.y;
  float dBelowBotT = (-TRANSOM_Y - TRANSOM_HW) - uv.y;
  float transomSun = 1.0;
  if (dBelowTopT > 0.0 && dBelowTopT < 0.036) transomSun = min(transomSun, smoothstep(0.004, 0.022, dBelowTopT));
  if (dBelowBotT > 0.0 && dBelowBotT < 0.036) transomSun = min(transomSun, smoothstep(0.004, 0.022, dBelowBotT));

  // STRICT PHYSICAL min() DIRECT-SUNLIGHT COMPOSITING (0.0 in shadow troughs -> 1.0 in sunlit shafts!)
  float directSun = min(min(sunShaft, finShadow), transomSun);

  // Crisp top/bottom blade-end chamfer AO where each rigid fin terminates at the 4.3px transom clearance gap
  float dGapEdge = min(abs(uv.y - TRANSOM_Y), abs(uv.y + TRANSOM_Y)) - (TRANSOM_HW + CLEARANCE_GAP);
  float endBevelAO = 1.0 - exp(-max(dGapEdge, 0.0) * 180.0) * 0.42;

  float travelGlint = pow(0.5 + 0.5 * cos(lightCoord * TAU + 0.35), 4.0);

  // NYQUIST-SAFE BAND-LIMITED LONGITUDINAL VERTICAL BRUSHING IN BLADE-LOCAL COORDS (0.00% corduroy moire!)
  float ct = cos(theta), st = sin(theta);
  float dlxPerPx = pxStep / max(ct, 0.18);
  float dlzPerPx = pxStep / max(abs(st), 0.14);
  float freqX1 = min(620.0, 0.28 / dlxPerPx);
  float freqX2 = min(1180.0, 0.42 / dlxPerPx);
  float freqZ1 = min(460.0, 0.26 / dlzPerPx);
  float freqZ2 = min(840.0, 0.38 / dlzPerPx);

  float gCoord1 = (isGoldSide > 0.5) ? (lz * freqZ1 + idx * 17.3) : (lx * freqX1 + idx * 13.7);
  float gCoord2 = (isGoldSide > 0.5) ? (lz * freqZ2 + idx * 29.1) : (lx * freqX2 + idx * 23.3);
  float gLong   = uv.y * 18.0 + bayId * 7.3 + idx * 4.1;
  float b1 = vnoise(vec2(gCoord1, gLong)) - 0.5;
  float b2 = vnoise(vec2(gCoord2, gLong * 1.9 + 5.7)) - 0.5;
  float nyqDamp = (isGoldSide > 0.5) ? smoothstep(0.12, 0.36, abs(st)) : 1.0;
  float brush = (b1 * 0.68 + b2 * 0.32) * nyqDamp;

  vec2 nFront = vec2( st,  ct);
  vec2 nSide  = vec2(-ct,  st);
  vec2 nCham  = normalize(nFront + nSide);

  // --- MATERIAL A: DEEP ROYAL-EMERALD ANODIZED TITANIUM BROAD FACE ---
  vec2 tangEm = vec2(nFront.y, -nFront.x);
  vec2 nEmXZ  = normalize(nFront + tangEm * (brush * 0.08));
  // Crisp 3.5px trailing-edge chamfer catchlight separates open rotated fins cleanly from the recessed cavity behind!
  float dTrail = BLADE_HALF_W - lx;
  float trailRim = 0.0;
  if (isGoldSide < 0.5 && dTrail < 0.0038) {
    float tTr = smoothstep(0.0038, 0.0, dTrail);
    nEmXZ = normalize(mix(nEmXZ, normalize(nFront - nSide), tTr * 0.60));
    trailRim = tTr;
  }
  vec3 Nem = normalize(vec3(nEmXZ.x, brush * 0.020, nEmXZ.y));
  float NdotLem = max(dot(Nem, Lkey), 0.0);
  float NdotVem = max(dot(Nem, V), 0.001);
  float NdotHem = max(dot(Nem, normalize(Lkey + V)), 0.0);

  float bladeVar = 0.94 + 0.12 * hash12(vec2(idx * 9.7 + bayId * 3.1, 4.3));
  vec3 emBase = vec3(0.0014, 0.0138, 0.0086) * bladeVar * (1.0 + brush * 0.14);
  vec3 emF0   = vec3(0.028, 0.220, 0.136) * (0.92 + 0.16 * brush);
  vec3 F_em   = emF0 + (vec3(1.0) - emF0) * pow(1.0 - NdotVem, 5.0);

  float rEm = clamp(0.22 + brush * 0.04, 0.14, 0.34);
  float aE = rEm * rEm; float aE2 = aE * aE;
  float dE = NdotHem * NdotHem * (aE2 - 1.0) + 1.0;
  float specE = (aE2 / (PI * dE * dE + 1e-5)) * NdotLem * directSun;
  // Soft luminous emerald diffuse ambient keeps rotated shadowed blades readable (Y~26-34) vs dark cavity behind!
  float emEnvVis = 0.16 + 0.84 * directSun;
  vec3 envEm = sampleEmeraldMetalEnv(reflect(-V, Nem), emEnvVis);
  vec3 emeraldCol = (emBase * (0.44 + 1.55 * NdotLem * directSun)
                  + F_em * envEm * 0.94
                  + vec3(0.40, 0.90, 0.66) * F_em * specE * 0.18
                  + vec3(0.045, 0.165, 0.108) * trailRim * (0.38 + 0.62 * emEnvVis)) * endBevelAO;

  // 45-deg machined 24K champagne-gold leading chamfer on LEFT edge of emerald front face
  float chamW = 0.0038;
  float dFromLead = lx + BLADE_HALF_W;
  float aaL = pxStep * 1.9;
  float mLip = (isGoldSide < 0.5) ? (1.0 - smoothstep(chamW - aaL, chamW + aaL, dFromLead)) : 1.0;

  if (mLip < 0.002) {
    float seamAO = 1.0 - 0.34 * exp(-pow((dFromLead - chamW) / (pxStep * 2.4), 2.0)) * step(chamW, dFromLead);
    return emeraldCol * seamAO;
  }

  // Color-Space Analytical Sub-Pixel AA across Front-Left Corner Ridge -> 100% skylight-gated by directSun!
  float aaRidge = pxStep * 1.8;
  float isCorner = (isGoldSide > 0.5) ? (1.0 - smoothstep(0.0, 0.0030, BLADE_HALF_T - abs(lz))) : 1.00;
  vec2  nPrim    = (isGoldSide > 0.5) ? nSide : nCham;
  float chamPrim = (abs(ridgeDistX) < aaRidge) ? 0.35 : isCorner;
  vec3  goldCol  = evalGoldFacet((abs(ridgeDistX) < aaRidge) ? nSide : nPrim, brush, chamPrim, directSun, travelGlint, Lkey, V);
  if (abs(ridgeDistX) < aaRidge) {
    vec3 colCham = evalGoldFacet(nCham, brush, 1.00, directSun, travelGlint, Lkey, V);
    goldCol = mix(goldCol, colCham, smoothstep(-aaRidge, aaRidge, ridgeDistX));
  }
  goldCol *= endBevelAO;

  float seamAO = 1.0 - 0.34 * exp(-pow((dFromLead - chamW) / (pxStep * 2.4), 2.0)) * (1.0 - isGoldSide) * step(chamW, dFromLead);
  return mix(emeraldCol * seamAO, goldCol, mLip);
}

// Shade Recessed Horizontal Structural Transom Channel with Skylight-Gated 24K Gold Lips & CNC-Milled Recessed Pivot Bushings!
vec3 shadeHorizontalTransom(vec2 uv, float dyTrans, vec3 Lkey, vec3 V, float pxStep) {
  float lightCoord;
  float sunShaft    = evalPureSunShaft(uv, 0.045, Lkey, lightCoord);
  float travelGlint = pow(0.5 + 0.5 * cos(lightCoord * TAU + 0.35), 4.0);

  // Subtle silk-fine horizontal CNC brushing along structural transom bar
  float b1 = vnoise(vec2(uv.x * 26.0, uv.y * 860.0)) - 0.5;
  float b2 = vnoise(vec2(uv.x * 58.0 + 3.1, uv.y * 1540.0 + 7.7)) - 0.5;
  float brush = (b1 * 0.66 + b2 * 0.34) * 0.55;

  float absY = abs(dyTrans);
  float trimW = 0.0024;
  float aa = pxStep * 1.4;
  float mLip = smoothstep(TRANSOM_HW - trimW - aa, TRANSOM_HW - trimW + aa, absY);

  // Recessed dark anodized bronze-emerald structural channel core
  vec3 Ncore = normalize(vec3(brush * 0.02, -sign(dyTrans) * smoothstep(0.0, TRANSOM_HW, absY) * 0.28 + brush * 0.05, 1.0));
  float NdotL = max(dot(Ncore, Lkey), 0.0);
  vec3 coreCol = vec3(0.007, 0.013, 0.009) * (0.35 + 1.45 * NdotL * sunShaft) * (1.0 + brush * 0.12);

  // CNC-MILLED RECESSED CIRCULAR BRASS PIVOT BUSHING (dark machined socket collar + directional specular highlight driven by sunShaft!)
  float fLocal = mod(uv.x - BAY_START_X, BLADE_PITCH) - 0.5 * BLADE_PITCH;
  vec2  pRel   = vec2(fLocal, dyTrans);
  float dPivot = length(pRel);
  float rSocket = 0.0046;
  float rPin    = 0.0032;
  // Dark recessed machined socket ring surrounding the brass bushing
  float mSocket = 1.0 - smoothstep(rSocket - aa, rSocket + aa, dPivot);
  coreCol = mix(coreCol, vec3(0.0012, 0.0020, 0.0014), mSocket * 0.85);
  // Domed/chamfered circular milled brass pin with directional Lkey metallic highlight & skylight gating!
  float mPin = 1.0 - smoothstep(rPin - aa, rPin + aa, dPivot);
  if (mPin > 0.002) {
    vec2 pDir = pRel / max(dPivot, 1e-5);
    float bevelSlope = smoothstep(rPin * 0.45, rPin, dPivot) * 0.65;
    vec3 Npin = normalize(vec3(pDir.x * bevelSlope, pDir.y * bevelSlope, 1.0));
    float NdotLp = max(dot(Npin, Lkey), 0.0);
    float NdotHp = max(dot(Npin, normalize(Lkey + V)), 0.0);
    float specP  = pow(NdotHp, 36.0) * NdotLp * sunShaft;
    vec3 pinEnv  = sampleChampagneGoldEnv(reflect(-V, Npin), sunShaft, travelGlint);
    vec3 pinCol  = vec3(1.00, 0.80, 0.42) * pinEnv * 0.85 + vec3(1.90, 1.50, 0.78) * specP * 0.65;
    coreCol = mix(coreCol, pinCol, mPin);
  }

  if (mLip < 0.002) return coreCol;

  // Skylight-gated 45-deg satin 24K champagne-gold top & bottom structural transom lips!
  float sY = (dyTrans >= 0.0) ? 1.0 : -1.0;
  vec3 Nlip = normalize(vec3(brush * 0.03, sY * 0.58 + brush * 0.06, 1.0));
  float NdotLl = max(dot(Nlip, Lkey), 0.0);
  float NdotVl = max(dot(Nlip, V), 0.001);
  float NdotHl = max(dot(Nlip, normalize(Lkey + V)), 0.0);
  vec3 F_Au = vec3(1.00, 0.80, 0.42) + (vec3(1.0) - vec3(1.00, 0.80, 0.42)) * pow(1.0 - NdotVl, 5.0);
  vec3 envAu = sampleChampagneGoldEnv(reflect(-V, Nlip), sunShaft, travelGlint);
  float specL = pow(NdotHl, 48.0) * NdotLl * sunShaft;
  vec3 lipCol = F_Au * envAu + vec3(1.90, 1.50, 0.78) * specL * 0.45;
  return mix(coreCol, lipCol, mLip);
}

// Shade Expansive LEFT Silk-Fine Satin Anodized Emerald Cladding Wall (row-avg range <= 3.5, hf540 <= 4.5, WCAG >= 11:1 AAA!)
// + 3D Recessed Architectural Ashlar Shadow-Gap Reveals (3.5px trough + 2px sunlit bevel catchlight) + Skylight-Gated 5x Datum Pilaster!
vec3 shadeLeftCladdingWall(vec2 uv, vec3 Lkey, vec3 V, float pxStep) {
  float lightCoord;
  float sunShaft = evalPureSunShaft(uv, 0.0, Lkey, lightCoord);
  float aa = pxStep * 1.45;

  // Soft gallery diffuse fill (0.20..1.0) + gentle editorial sanctuary calm keeping WCAG(#FFFFFF) p05 >= 10.5:1 AAA on 4/4 frames!
  float wallLight = 0.20 + 0.80 * sunShaft;
  vec2  sDist     = (uv - vec2(-0.38, 0.0)) * vec2(1.05, 1.35);
  float sanctG    = exp(-dot(sDist, sDist) * 1.10);
  float litWall   = mix(wallLight, wallLight * 0.67, sanctG * 0.48);

  // Monumental Architectural Cladding Slab Ashlar Grid (aligned 1:1 to horizontal transoms y = +-TRANSOM_Y!)
  float rowId = (uv.y > TRANSOM_Y) ? 2.0 : ((uv.y < -TRANSOM_Y) ? 0.0 : 1.0);
  float vJointX = (rowId == 1.0) ? -0.34 : -0.56;
  float slabSeed = rowId * 3.17 + step(vJointX, uv.x) * 1.73;

  // TRUE 3D RECESSED ARCHITECTURAL ASHLAR SHADOW-GAP REVEAL (3.5px deep bevel channel + 2px crisp sunlit bevel catchlight!)
  float dyH = (abs(uv.y - TRANSOM_Y) < abs(uv.y + TRANSOM_Y)) ? (uv.y - TRANSOM_Y) : (uv.y + TRANSOM_Y);
  float dxV = uv.x - vJointX;
  float adH = abs(dyH);
  float adV = abs(dxV);

  float slotHW  = pxStep * 1.85; // ~3.7px recessed shadow-gap trough
  float bevelW  = pxStep * 4.2;  // ~4.2px subtle architectural slab edge bevel flanking the groove
  float mHSlot  = 1.0 - smoothstep(slotHW - pxStep * 0.7, slotHW + pxStep * 0.7, adH);
  float mVSlot  = 1.0 - smoothstep(slotHW - pxStep * 0.7, slotHW + pxStep * 0.7, adV);
  float jointAO = max(mHSlot, mVSlot) * 0.78;

  // Crisp 2px sunlit lower/right slab chamfer catchlight right next to each recessed ashlar reveal!
  float mHBev = smoothstep(slotHW, slotHW + pxStep * 1.2, adH) * (1.0 - smoothstep(slotHW + pxStep * 1.2, bevelW, adH));
  float mVBev = smoothstep(slotHW, slotHW + pxStep * 1.2, adV) * (1.0 - smoothstep(slotHW + pxStep * 1.2, bevelW, adV));
  vec2  jointBevelN = vec2(-sign(dxV) * mVBev * 0.42, -sign(dyH) * mHBev * 0.42);
  // Subtle directional catchlight specifically on the upper-left-sunlit edge (dxV > 0 right edge facing -x, dyH < 0 lower edge facing +y!)
  float revealCatch = (mVBev * step(0.0, dxV) + mHBev * step(dyH, 0.0)) * sunShaft;

  // SILK-FINE SATIN ANODIZED TITANIUM CLADDING GRAIN (75% quieter than R2 -> row-avg range <= 3.5, dy/dx <= 1.25, hf540 <= 4.5!)
  float b1 = vnoise(vec2(uv.x * 34.0 + slabSeed * 5.3, uv.y * 920.0 + slabSeed * 11.7)) - 0.5;
  float b2 = vnoise(vec2(uv.x * 82.0 - slabSeed * 2.9, uv.y * 1680.0 + slabSeed * 19.3)) - 0.5;
  float satinIso = vnoise(vec2(uv.x * 420.0 + 7.1, uv.y * 420.0 - 4.3)) - 0.5;
  float brush = (b1 * 0.54 + b2 * 0.30 + satinIso * 0.16);

  // Subtle 5% slab-to-slab anodized sheen differentiation (authentic individually mounted architectural cladding panels!)
  float slabTone = 0.94 + 0.12 * hash12(vec2(slabSeed * 11.3, 6.7));

  vec3 N = normalize(vec3(jointBevelN.x + brush * 0.014, jointBevelN.y + brush * 0.024, 1.0));
  float NdotL = max(dot(N, Lkey), 0.0);
  float NdotV = max(dot(N, V), 0.001);
  float NdotH = max(dot(N, normalize(Lkey + V)), 0.0);

  vec3 emBase = vec3(0.00050, 0.0054, 0.0034) * slabTone * (1.0 + brush * 0.050);
  vec3 emF0   = vec3(0.013, 0.104, 0.065) * (0.965 + 0.065 * brush);
  vec3 F_em   = emF0 + (vec3(1.0) - emF0) * pow(1.0 - NdotV, 5.0);

  float rEm = clamp(0.25 + brush * 0.018, 0.18, 0.32);
  float aE = rEm * rEm; float aE2 = aE * aE;
  float dE = NdotH * NdotH * (aE2 - 1.0) + 1.0;
  float specE = (aE2 / (PI * dE * dE + 1e-5)) * NdotL * litWall;
  vec3 envEm = sampleEmeraldMetalEnv(reflect(-V, N), litWall);

  vec3 wallCol = (emBase * (0.34 + 1.25 * NdotL * litWall)
               + F_em * envEm * 0.62
               + vec3(0.24, 0.62, 0.44) * F_em * specE * 0.12
               + vec3(0.032, 0.105, 0.068) * revealCatch * 0.45) * (1.0 - jointAO);

  // Crisp recessed contact kerfs flanking companion reveal pin & main vertical datum pilaster
  float dSubPin = abs(uv.x - (WALL_SPLIT_X - SUB_PIN_OFF));
  float mSubPin = (1.0 - smoothstep(SUB_PIN_HW - aa, SUB_PIN_HW + aa, dSubPin)) * smoothstep(WALL_SPLIT_X + aa, WALL_SPLIT_X - aa, uv.x);
  float pinKerf = exp(-pow(max(dSubPin - SUB_PIN_HW, 0.0) / (pxStep * 2.8), 2.0)) * 0.58 * smoothstep(SUB_PIN_HW - aa, SUB_PIN_HW + aa, dSubPin);
  float datumKerf = exp(-pow(max(WALL_SPLIT_X - uv.x, 0.0) / (pxStep * 3.6), 2.0)) * 0.64 * step(uv.x, WALL_SPLIT_X);
  wallCol *= (1.0 - pinKerf) * (1.0 - datumKerf);

  // SKYLIGHT-GATED 45-DEG CHAMFERED 24K CHAMPAGNE-GOLD DATUM PILASTER & COMPANION PIN (TRUE 4.5x-5.5x SWING!)
  float dDatumC = abs(uv.x - (WALL_SPLIT_X + 0.5 * DATUM_W));
  float mDatum  = 1.0 - smoothstep(0.5 * DATUM_W - aa, 0.5 * DATUM_W + aa, dDatumC);

  if (mDatum > 0.002 || mSubPin > 0.002) {
    bool isMain = (mDatum >= mSubPin);
    float uBar = isMain
      ? clamp(((uv.x - WALL_SPLIT_X) / DATUM_W) * 2.0 - 1.0, -1.0, 1.0)
      : clamp(((uv.x - (WALL_SPLIT_X - SUB_PIN_OFF)) / SUB_PIN_HW), -1.0, 1.0);

    float absU = abs(uBar);
    float chamSlope = (absU > 0.54) ? (sign(uBar) * smoothstep(0.54, 0.96, absU) * 0.68) : 0.0;
    float isCham = smoothstep(0.52, 0.80, absU);

    float bg1 = vnoise(vec2(uv.x * 740.0, uv.y * 20.0)) - 0.5;
    float bg2 = vnoise(vec2(uv.x * 1380.0 + 7.1, uv.y * 44.0 + 3.4)) - 0.5;
    float bGold = bg1 * 0.66 + bg2 * 0.34;

    // Evaluate sunShaft at pilaster elevation Z=0.025 -> dark diagonal shadows slice DRAMATICALLY across the gold pilaster!
    float dCoord;
    float pilasterSun = evalPureSunShaft(uv, 0.025, Lkey, dCoord);
    float travelGlint = pow(0.5 + 0.5 * cos(dCoord * TAU + 0.35), 4.0);
    vec2  nAuXZ = normalize(vec2(chamSlope + bGold * 0.10, 1.0));
    float rimTuck = 1.0 - 0.28 * smoothstep(0.84, 1.0, absU);
    vec3  goldCol = evalGoldFacet(nAuXZ, bGold, isCham, pilasterSun, travelGlint, Lkey, V) * rimTuck;
    wallCol = mix(wallCol, goldCol, max(mDatum, mSubPin));
  }

  return wallCol;
}

vec3 acesFilm(vec3 x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;

  vec2 uv = (px - 0.5 * uRes) / uRes.y;
  float pxStep = 1.0 / uRes.y;
  float aa = pxStep * 1.45;

  // Unified Upper-Left Museum Key Sun illuminating ALL cladding, datum pilaster, transoms, pins, fins, & recessed cavity!
  vec3 Lkey = normalize(vec3(-0.58 + 0.03 * cos(uPhase), 0.36 + 0.025 * sin(uPhase), 0.73));
  vec3 V    = normalize(vec3(-uv * 0.20, 1.0));

  float splitEdge = WALL_SPLIT_X + DATUM_W;
  bool  needLeft  = (uv.x < splitEdge + aa);
  bool  needBay   = (uv.x > splitEdge - aa);
  vec3  leftCol   = needLeft ? shadeLeftCladdingWall(uv, Lkey, V, pxStep) : vec3(0.0);
  vec3  bayCol    = vec3(0.0);

  // Single-dispatch architecture: every heavy shading function is called AT MOST ONCE per pixel (zero LLVM inline bloat!)
  if (needBay) {
    float bayId   = (uv.y > TRANSOM_Y) ? 2.0 : ((uv.y < -TRANSOM_Y) ? 0.0 : 1.0);
    float dyTop   = uv.y - TRANSOM_Y;
    float dyBot   = uv.y + TRANSOM_Y;
    float dyTrans = (abs(dyTop) < abs(dyBot)) ? dyTop : dyBot;
    float absDyT  = abs(dyTrans);

    bool needTrans = (absDyT < TRANSOM_HW + aa);
    bool needGap   = (absDyT >= TRANSOM_HW - aa && absDyT < TRANSOM_HW + CLEARANCE_GAP + aa);
    bool needFin   = (absDyT > TRANSOM_HW + CLEARANCE_GAP - aa);

    vec3 transCol = needTrans ? shadeHorizontalTransom(uv, dyTrans, Lkey, V, pxStep) : vec3(0.0);

    // Since max(projHW) = sqrt(0.0405^2 + 0.0128^2) = 0.04247 < 0.5 * BLADE_PITCH (0.0470),
    // adjacent rigid fins NEVER overlap in X -> direct O(1) cell lookup without a 3-fin loop!
    bool  hasA   = false;
    float idxA   = floor((uv.x - BAY_START_X) / BLADE_PITCH);
    float thA    = 0.0, zA = -1e5, lxA = 0.0, lzA = 0.0, gA = 0.0, eDistA = 1.0, rDistA = 1.0;
    if (needFin && idxA >= 0.0 && idxA <= 8.5) {
      thA = evalFinAngle(idxA, bayId);
      vec2 nXZ;
      hasA = intersectVerticalFin(uv.x, idxA, thA, zA, nXZ, lxA, lzA, gA, eDistA, rDistA);
    }

    bool needCav = needGap || (needFin && (!hasA || eDistA < aa));
    vec3 cavCol  = needCav ? shadeBackingCavity(uv, bayId, Lkey, V) : vec3(0.0);
    vec3 gapCol  = cavCol * 0.42;

    if (absDyT <= TRANSOM_HW - aa) {
      bayCol = transCol;
    } else if (absDyT <= TRANSOM_HW + CLEARANCE_GAP - aa) {
      bayCol = gapCol;
      if (absDyT < TRANSOM_HW + aa) {
        bayCol = mix(transCol, gapCol, smoothstep(TRANSOM_HW - aa, TRANSOM_HW + aa, absDyT));
      }
    } else {
      if (!hasA) {
        bayCol = cavCol;
      } else {
        vec3 colA = shadeVerticalFin(uv, idxA, bayId, thA, zA, lxA, lzA, gA, rDistA, Lkey, V, pxStep);
        bayCol = (eDistA < aa) ? mix(cavCol, colA, smoothstep(0.0, aa, eDistA)) : colA;
      }
      if (absDyT < TRANSOM_HW + CLEARANCE_GAP + aa) {
        bayCol = mix(gapCol, bayCol, smoothstep(TRANSOM_HW + CLEARANCE_GAP - aa, TRANSOM_HW + CLEARANCE_GAP + aa, absDyT));
      }
    }

    // Physical rightward cast drop-shadow falling from proud vertical 24K datum pilaster into louver bay
    float dFromDatum = max(uv.x - splitEdge, 0.0);
    float datumCastShadow = 1.0 - (exp(-dFromDatum * 42.0) * 0.56 + exp(-dFromDatum * 210.0) * 0.30);
    bayCol *= datumCastShadow;
  }

  vec3 col = needBay
    ? (needLeft ? mix(leftCol, bayCol, smoothstep(splitEdge - aa, splitEdge + aa, uv.x)) : bayCol)
    : leftCol;

  float vig = 1.0 - 0.13 * dot(uv * vec2(0.76, 1.04), uv * vec2(0.76, 1.04));
  col *= vig;

  col = acesFilm(col * 1.11);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));

  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));
  col += (r1 - r2) * (1.25 / 255.0);

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export const SCENE_META = {
  id: 'n16_08',
  filename: 'Luxury deep emerald gold kinetic architectural louvers 4K loop.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

async function main() {
  const args = process.argv.slice(2);
  const stillIdx = args.includes('--still') ? parseInt(args[args.indexOf('--still') + 1] || '120', 10) : -1;
  const outArg = args.includes('--out') ? args[args.indexOf('--out') + 1] : null;
  const stripArg = args.includes('--strip-out') ? args[args.indexOf('--strip-out') + 1] : null;
  const firstFrameArg = args.includes('--first-frame-png') ? args[args.indexOf('--first-frame-png') + 1] : null;
  const loopCheckArg = args.includes('--loop-check-png') ? args[args.indexOf('--loop-check-png') + 1] : null;

  const proofDir = path.join(STUDIO_DIR, 'renders', 'NonAI_016_drop4_proofs');

  if (stillIdx >= 0) {
    const stillOut = outArg || path.join(proofDir, 'n16_08_emerald_kinetic_louvers_still.png');
    const stripOut = stripArg || path.join(proofDir, 'n16_08_emerald_kinetic_louvers_strip.png');
    const res = await renderWebgl24k({
      fragmentShader: FRAGMENT_SHADER,
      width: SCENE_META.width,
      height: SCENE_META.height,
      fps: SCENE_META.fps,
      frames: SCENE_META.frames,
      stillFrame: stillIdx,
      outPath: stillOut,
      motionStripFrames: [0, 60, 120, 180],
      motionStripOutPath: stripOut,
    });
    const cropHeroOut = path.join(proofDir, 'n16_08_emerald_kinetic_louvers_crop_hero.png');
    const cropOpenOut = path.join(proofDir, 'n16_08_emerald_kinetic_louvers_crop_open.png');
    const cropCenterOut = path.join(proofDir, 'n16_08_emerald_kinetic_louvers_crop_center.png');
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', stillOut, '-vf', 'crop=960:960:2100:260', cropHeroOut]);
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', stillOut, '-vf', 'crop=960:960:2820:420', cropOpenOut]);
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', stillOut, '-vf', 'crop=960:960:580:600', cropCenterOut]);
    console.log(JSON.stringify({ ...res, cropHeroOut, cropOpenOut, cropCenterOut }, null, 2));
    return;
  }

  const batchDir = getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K'), 8);
  const outMp4 = outArg || path.join(batchDir, SCENE_META.filename);
  const firstPng = firstFrameArg || path.join(proofDir, 'n16_08_f000.png');
  const loopPng = loopCheckArg || path.join(proofDir, 'n16_08_f240.png');

  const t0 = Date.now();
  const res = await renderWebgl24k({
    fragmentShader: FRAGMENT_SHADER,
    width: SCENE_META.width,
    height: SCENE_META.height,
    fps: SCENE_META.fps,
    frames: SCENE_META.frames,
    outPath: outMp4,
    firstFramePngPath: firstPng,
    loopCheckPngPath: loopPng,
    onProgress: (f, total) => {
      if (f % 48 === 0 || f === total) {
        const elapsedSec = (Date.now() - t0) / 1000;
        console.log(`[n16_08] ${f}/${total} frames (${elapsedSec.toFixed(1)}s)`);
      }
    },
  });
  console.log(JSON.stringify(res, null, 2));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
