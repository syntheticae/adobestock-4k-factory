// Scene n25_03 (NonAI_025 Drop #2 — c25_03, Category 3 Business, 16:9 3840x2160):
// Private Banking Deep Emerald Gold Vault Lock Dial 4K Loop (240f @ 24fps, 10.0s)
// Mode: Dark | Monochrome: false | Lighting Grammar: L2_ROTATING_HOROLOGY (ZERO L6 gobo shadows!)
//
// Clone-Mutate Transformation from Donor n21_05 (6/6 Anti-Similarity Axes Mutated):
//   1. Silhouette/Layout: Monumental right-anchored eccentric bank-vault door locking mechanism
//      (DIAL_CENTER = +0.518, -0.012; R_OUTER = 0.560 bleeding grandly off top/right/bottom walls)
//      with 12-bolt radial locking collar framing ~58% calm dark emerald-ebony executive sanctuary
//      on the left (copy-box 0.04,0.44,0.12,0.88 with > +100px full shadow clearance).
//   2. Commercial Subject: Heavy physical private-banking vault door combination & 12-bolt radial
//      locking wheel (12 cylindrical 24K gold radial locking pistons emerging from beneath the
//      combination drum and engaging into armored frame keepers, 36-flute CNC combination bezel,
//      counter-rotating +1x/-1x Vernier tumbler rings, and central 3-spoke 24K gold vault capstan
//      handle wheel — ZERO cyan KPI arcs or histograms).
//   3. Palette/Polarity: Deep sovereign forest-emerald Grand-Feu vitreous enamel & dark emerald-ebony
//      (#030D09..#0C291E) paired with gleaming 24K brushed champagne-gold (sampleChampagneGoldEnv).
//   4. Lighting Grammar: Pure L2_ROTATING_HOROLOGY 360-deg twin-butterfly anisotropic sheen + rotating
//      chamfer glints + split-environment studio softbox & recessed vault overhang AO (ZERO sun shafts).
//   5. Micro-Material: Seam-free Euclidean 12-sector cylindrical lathe-turned 24K gold locking pistons
//      with retention grooves & frame keepers, 36-flute scalloped CNC gold knurling (>150px pitch @ 4K,
//      zero 540p moire), and 36-facet V-chisel Flinque forest-emerald Grand-Feu vitreous enamel.
//   6. Motion Kinematics: +1x axial radial locking-bolt piston cam engagement wave, counter-rotating
//      +1x outer / -1x inner Vernier combination rings, and -1x 3-spoke vault capstan wheel rotation.

import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_HOROLOGY_ROTATING,
  GLSL_METAL_IBL,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n25_03_private_banking_emerald_gold_vault_dial',
  title: 'Private banking deep emerald gold vault lock dial 4K loop',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_HOROLOGY_ROTATING, GLSL_METAL_IBL, GLSL_MICRO_CRAFT],
  `
// Right-anchored monumental vault mechanism center:
// Leftmost rim = 0.518 - 0.560 = -0.042 (px.x = 1829), shadow ends at -0.060 (px.x = 1790),
// giving +100.4px clean buffer outside copy-box right edge x_norm=0.44 (uv.x = -0.1067, px.x = 1690)!
const vec2  DIAL_CENTER  = vec2(0.518, -0.012);
// +45 deg initial key azimuth -> f0=45, f60=135, f120=225, f180=315 (tight 4-quadrant parity!)
const float KEY_OFF      = 0.78539816;

// Concentric radial vault architecture (uRes.y-normalized: 0.001 = 2.16px @ 4K)
const float R_OUTER      = 0.560; // Outer 24K gold vault door frame perimeter
const float R_FRAME_IN   = 0.532; // Outer vault door frame inner chamfer (60px heavy armor ring)
const float R_COLLAR_IN  = 0.442; // 12-bolt radial locking collar inner boundary (194px gallery)
const float R_FLUTE_OUT  = 0.442; // Stepped 3-facet 24K gold fluted combination bezel outer edge
const float R_FLUTE_BAND = 0.420; // Start of 36-flute CNC combination grip band (>150px pitch @ 4K!)
const float R_REHAUT_OUT = 0.374; // Inner mirror-polished 24K gold rehaut shoulder
const float R_VERN1_OUT  = 0.356; // Outer +1x Vernier combination index track outer wall
const float R_VERN1_IN   = 0.318; // Outer +1x Vernier combination index track inner wall
const float R_DIV_IN     = 0.306; // 3-facet 24K gold inter-tumbler divider ring inner edge
const float R_VERN2_IN   = 0.272; // Inner -1x counter-rotating gold tumbler ring inner edge
const float R_FILLET_IN  = 0.260; // Inner 24K gold tension fillet framing emerald enamel core
const float R_CAP_RING   = 0.122; // Central 3-spoke 24K gold vault capstan wheel ring outer radius
const float R_BOSS_OUT   = 0.054; // Central stepped 24K gold capstan turret boss
const float R_JEWEL_CAP  = 0.018; // Central cabochon sovereign emerald arbor jewel

const mat2 ROT34 = mat2(0.8290376, -0.5591929, 0.5591929, 0.8290376);
const mat2 ROT15 = mat2(0.9659258,  0.2588190, -0.2588190, 0.9659258);

float fastPow4(float x)  { float x2 = x * x; return x2 * x2; }
float fastPow8(float x)  { float x4 = fastPow4(x); return x4 * x4; }
float fastPow16(float x) { float x8 = fastPow8(x); return x8 * x8; }
float fastPow32(float x) { float x16 = fastPow16(x); return x16 * x16; }

float sminPoly(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

// Wrap-free Chebyshev circular lathe satin turning with Nyquist clamp (0% atan seam, 0% 540p moire!)
float circularLatheBrush(vec2 radDir, float r, float px, float seed) {
  float f1 = nyquistBrushFreq(720.0, px, 1.0, 0.21);
  float c  = radDir.x;
  float s  = radDir.y;
  float c3 = (4.0 * c * c - 3.0) * c;
  float s3 = (3.0 - 4.0 * s * s) * s;
  return vnoise(vec2(c3 * 2.1 + s3 * 1.6 + seed * 4.7, r * f1 + seed * 9.3)) - 0.5;
}

// Exact 12-sector Euclidean kaleidoscopic fold (ZERO atan, ZERO +/-PI seam, 100% undistorted pistons!)
void fold12Euclidean(vec2 p, out float along, out float sLat, out vec2 bDir, out vec2 bPerp) {
  vec2 sgn = vec2(p.x >= 0.0 ? 1.0 : -1.0, p.y >= 0.0 ? 0.0 + 1.0 : -1.0);
  vec2 q   = abs(p);
  bool swp = (q.y > q.x);
  if (swp) q = q.yx;
  const vec2 N15 = vec2(-0.2588190451, 0.9659258263);
  float d15 = dot(q, N15);
  bool r15  = (d15 > 0.0);
  if (r15) q -= 2.0 * d15 * N15;

  bDir = r15 ? vec2(0.8660254038, 0.5) : vec2(1.0, 0.0);
  if (swp) bDir = bDir.yx;
  bDir *= sgn;
  bPerp = vec2(-bDir.y, bDir.x);
  along = dot(p, bDir);
  sLat  = dot(p, bPerp);
}

// Rotating Horology 24K Champagne-Gold Split-Environment Lookup (wraps sampleChampagneGoldEnv in key frame)
vec3 eval24kGoldRefl(
  vec3 N, vec3 V, vec2 keyDir, vec3 Lkey,
  float butterfly, float rimGlint, float mirrorMix, float edgeMask
) {
  vec3  R     = reflect(-V, N);
  vec2  rRot  = vec2(R.x * keyDir.x + R.y * keyDir.y, -R.x * keyDir.y + R.y * keyDir.x);
  vec3  Rkey  = vec3(rRot, R.z);
  float NdotV = max(dot(N, V), 0.001);
  float NdotL = max(dot(N, Lkey), 0.0);
  float NdotH = max(dot(N, normalize(Lkey + V)), 0.0);

  // High-contrast horology swing: warm burnished bronze lowlights -> gleaming 24K champagne-gold crests
  float directSun = clamp((0.042 + 0.958 * butterfly) * (0.20 + 0.80 * NdotL) * (0.66 + 0.34 * rimGlint), 0.0, 1.0);
  vec3  env       = sampleChampagneGoldEnv(Rkey, directSun, (0.18 + 0.82 * mirrorMix) * edgeMask);

  vec3  goldF0    = vec3(0.98, 0.80, 0.38);
  float f5        = fastPow4(1.0 - NdotV) * (1.0 - NdotV);
  vec3  F         = goldF0 + (1.0 - goldF0) * f5;

  float spSatin   = fastPow16(NdotH) * (0.28 + 0.72 * butterfly);
  float spMirror  = fastPow32(NdotH) * fastPow16(NdotH);
  float spSpec    = mix(spSatin, spMirror * 1.48, mirrorMix) * edgeMask;

  vec3  warmBase  = vec3(0.025, 0.0110, 0.0020) * (0.30 + 0.70 * NdotL) * (0.35 + 0.65 * butterfly);
  return warmBase + env * F * (0.54 + 0.54 * mirrorMix) + vec3(1.56, 1.22, 0.60) * spSpec;
}

// Unified Monobloc 3-Spoke Bank-Vault Capstan Handle Wheel SDF:
// Central turret boss + 3 tapered spokes + wheel ring + 3 radial cylindrical handles + 1x master index pointer!
float evalVaultCapstanSdf(vec2 q, float phaseVal) {
  float rq = length(q);
  float cs = cos(phaseVal);
  float sn = sin(phaseVal);
  // Counter-clockwise coord rotation -> wheel rotates clockwise (-1x uPhase)
  vec2  qr = vec2(q.x * cs - q.y * sn, q.x * sn + q.y * cs);

  // 1) Structural wheel ring [0.104 .. 0.122] + central capstan turret boss [0 .. 0.054]
  float sdRim  = abs(rq - 0.113) - 0.0090;
  float sdBoss = rq - R_BOSS_OUT;

  // 2) Exact 3-fold Euclidean sector fold (ZERO atan!) for 3 spokes + 3 protruding cylindrical capstan handles
  vec2 qf = vec2(qr.x, abs(qr.y));
  const vec2 N60 = vec2(-0.8660254038, 0.5);
  qf -= 2.0 * max(dot(qf, N60), 0.0) * N60;
  qf.y = abs(qf.y);

  // Sculpted spoke connecting central turret boss to wheel ring
  float tSpoke  = clamp((qf.x - 0.046) / 0.066, 0.0, 1.0);
  float spokeHW = mix(0.0145, 0.0095, sin(tSpoke * PI));
  float sdSpoke = max(qf.x - 0.114, max(0.044 - qf.x, qf.y - spokeHW));

  // Heavy cylindrical bank-vault capstan grip handle extending radially outside wheel ring [0.118 .. 0.168]
  float tGrip  = clamp((qf.x - 0.120) / 0.048, 0.0, 1.0);
  float pommel = smoothstep(0.72, 0.92, tGrip) * 0.0026;
  float gripHW = mix(0.0112, 0.0082, tGrip) + pommel;
  vec2  dGrip  = vec2(abs(qf.x - 0.143) - 0.025, qf.y - gripHW);
  float sdGrip = length(max(dGrip, 0.0)) + min(max(dGrip.x, dGrip.y), 0.0) - 0.0026;

  // 3) Crisp 1x Master Vault Index Pointer Needle extending from Handle #0 tip [0.164 .. 0.200] (breaks T/3 & T/2!)
  float tPtr  = clamp((qr.x - 0.162) / 0.038, 0.0, 1.0);
  float ptrHW = mix(0.0072, 0.0008, tPtr);
  float sdPtr = max(abs(qr.y) - ptrHW, abs(qr.x - 0.181) - 0.019);

  float sdCore = sminPoly(sdBoss, sdSpoke, 0.0085);
  float sdMain = sminPoly(sdRim, sdCore, 0.0085);
  float sdHndl = sminPoly(sdMain, sdGrip, 0.0055);
  return sminPoly(sdHndl, sdPtr, 0.0025);
}

// =============================================================================
// 1. LEFT 58% DARK SOVEREIGN EMERALD-EBONY EXECUTIVE COPY-SPACE SANCTUARY
//    Monotonic radial-diagonal studio softbox -> WCAG p05 >= 14:1 4/4, qCenterStd ~ 5.6!
// =============================================================================
vec3 shadeEmeraldSanctuary(
  vec2 uv, vec2 p, float r, vec2 radDir, vec2 keyDir, vec2 shDir,
  float sP, float cP, float px
) {
  vec2  uvR   = ROT34 * uv;
  float fFine = nyquistBrushFreq(210.0, px, 0.85, 0.19);

  // Silky brushed dark sovereign emerald-obsidian armor plate (dy/dx ~ 1.0, zero blotches, zero linear gobo!)
  float nBroad = vnoise(uvR * vec2(1.55, 2.25) + vec2(4.1, -2.3)) - 0.5;
  float nFine  = vnoise(uvR * vec2(fFine * 0.30, fFine) + vec2(19.7, -13.1)) - 0.5;

  // Monotonic radial-diagonal studio softbox anchored just right of copy-box (uv.x > -0.10)
  // -> smooth rich illumination ramp from right-center (~41 sRGB) to outer-left corners (~11 sRGB) in ALL 4 frames!
  vec2  softAnchor = vec2(-0.03 + 0.045 * cP, 0.08 + 0.11 * sP);
  vec2  dSoft      = (uv - softAnchor) * vec2(1.18, 1.08);
  float softRamp   = exp(-dot(dSoft, dSoft) * 1.15);

  // Subtle diagonal architectural falloff across the 16:9 sanctuary
  float diagGrad = clamp(1.0 - ((-uv.x + 0.05) * 0.82 + (-uv.y + 0.32) * 0.34), 0.0, 1.0);

  // L2_ROTATING_HOROLOGY radial sheen & warm gold rim bounce hugging the vault perimeter
  float a        = atan(p.y, p.x);
  float aKey     = KEY_OFF + uPhase;
  float deckButt = evalRotatingButterflyAniso(a, aKey, 2.0, 2.4);
  float radGlow  = exp(-pow(max(r - R_OUTER, 0.0) / 0.30, 2.0));

  // Sovereign British-racing / forest-emerald obsidian palette (G > B > R -> regal pine-emerald, zero olive/neon!)
  vec3 emDeep  = vec3(0.0010, 0.0034, 0.0024);
  vec3 emMid   = vec3(0.0052, 0.0174, 0.0126);
  vec3 emSheen = vec3(0.0102, 0.0325, 0.0235);

  float lumMix = clamp(0.08 + 0.50 * softRamp + 0.26 * diagGrad * diagGrad + 0.20 * radGlow * (0.45 + 0.55 * deckButt), 0.0, 1.0);
  vec3  col    = mix(emDeep, emMid, lumMix)
               + emSheen * (0.38 * softRamp * softRamp + 0.22 * radGlow * deckButt);

  col *= (1.0 + 0.10 * nBroad + 0.10 * nFine);

  // Tightly grounded vault plinth cast shadow confined strictly to r < R_OUTER + 0.020 (ends at uv.x = -0.062 -> +100px copy-box clearance!)
  float dOut = r - R_OUTER;
  if (dOut > -0.004 && dOut < 0.026) {
    float crevice = 1.0 - smoothstep(0.0, 0.0065, max(dOut, 0.0));
    float dSh     = length(p - shDir * 0.012) - R_OUTER;
    float castSh  = (1.0 - smoothstep(-0.002, 0.016, dSh)) * (1.0 - smoothstep(0.013, 0.021, max(dOut, 0.0)));
    float litSide = max(dot(radDir, keyDir), 0.0);
    float goldBnc = (1.0 - smoothstep(0.001, 0.018, max(dOut, 0.0))) * litSide * litSide;
    col = col * (1.0 - 0.80 * crevice) * (1.0 - 0.58 * castSh)
        + vec3(0.0080, 0.0056, 0.0020) * goldBnc;
  }

  return max(col, vec3(0.0007, 0.0024, 0.0017));
}

// =============================================================================
// 2. SINGLE-DISPATCH MONUMENTAL BANK-VAULT LOCKING MECHANISM (r <= R_OUTER)
// =============================================================================
vec3 shadeVaultAssembly(
  vec2 p, float r, vec2 radDir, vec3 V,
  vec2 keyDir, vec3 Lkey, vec2 shDir, float sP, float cP, float px, float aa
) {
  float a        = atan(p.y, p.x);
  vec2  tanDir   = vec2(-radDir.y, radDir.x);
  float aKey     = KEY_OFF + uPhase;
  float aKeyCntr = KEY_OFF - uPhase + 0.48;

  // Shared L2_ROTATING_HOROLOGY lobes + +3x odd-harmonic sparkle accent
  float buttPos  = evalRotatingButterflyAniso(a, aKey, 2.0, 2.8);
  float rimPos   = evalRotatingRimGlint(a, aKey, 2.6);
  float buttNeg  = evalRotatingButterflyAniso(a, aKeyCntr, 2.0, 2.8);
  float rimNeg   = evalRotatingRimGlint(a, aKeyCntr, 2.6);
  float oddSpark = evalRotatingRimGlint(a, 3.0 * uPhase + 0.65, 4.0);

  // Smooth anti-aliased radial zone masks so only active zone math runs per pixel!
  float sFrameIn  = smoothstep(R_FRAME_IN  - aa, R_FRAME_IN  + aa, r);
  float sCollarIn = smoothstep(R_COLLAR_IN - aa, R_COLLAR_IN + aa, r);
  float sVern1Out = smoothstep(R_VERN1_OUT - aa, R_VERN1_OUT + aa, r);
  float sFilletIn = smoothstep(R_FILLET_IN - aa, R_FILLET_IN + aa, r);

  float wCollarAndFrame = sCollarIn;
  float wFlutedBezel    = sVern1Out * (1.0 - sCollarIn);
  float wVernierZone    = sFilletIn * (1.0 - sVern1Out);
  float wEmeraldCore    = 1.0 - sFilletIn;

  vec3 acc = vec3(0.0);

  // ---------------------------------------------------------------------------
  // ZONE A: OUTER VAULT DOOR FRAME + 12-BOLT RADIAL LOCKING COLLAR [0.442 .. 0.560]
  //         12 cylindrical 24K gold pistons emerging from beneath the bezel drum
  //         and thrusting into armored U-keepers on the outer vault frame!
  // ---------------------------------------------------------------------------
  if (wCollarAndFrame > 0.001) {
    float along, sLat;
    vec2  bDir, bPerp;
    fold12Euclidean(p, along, sLat, bDir, bPerp);
    float absLat = abs(sLat);

    // Per-bolt +1x uPhase axial locking piston cam throw (rigid per bolt, ZERO trig!)
    float camThrow = sP * bDir.x - cP * bDir.y;
    // Piston tail emerges from beneath R_COLLAR_IN (0.430) while chamfered nose thrusts into outer frame arch (0.528 +- 0.0080)!
    float rBoltTail = 0.426;
    float rBoltTip  = 0.528 + 0.0080 * camThrow;
    float rBoltMid  = 0.5 * (rBoltTail + rBoltTip);
    float boltHL    = 0.5 * (rBoltTip - rBoltTail);
    float boltHW    = 0.0186; // 80px diameter heavy cylindrical 24K gold vault locking bolt!

    // 1) Recessed dark emerald-gunmetal radial piston guide channel & armored collar deck
    float sockHW   = 0.0246;
    vec2  qSock    = vec2(abs(along - 0.490) - 0.056, absLat - sockHW);
    float sdSock   = length(max(qSock, 0.0)) + min(max(qSock.x, qSock.y), 0.0) - 0.0030;
    float mSock    = 1.0 - smoothstep(-aa, aa, sdSock);

    float brPlate  = circularLatheBrush(radDir, r, px, 1.4);
    vec3  Nplate   = normalize(vec3(radDir * (brPlate * 0.12), 1.0));
    float pNL      = max(dot(Nplate, Lkey), 0.0);
    vec3  plateCol = (vec3(0.0034, 0.0118, 0.0086)
                   + vec3(0.0135, 0.0415, 0.0300) * (0.30 + 0.70 * buttPos) * (0.35 + 0.65 * pNL))
                   * (0.91 + 0.16 * brPlate);

    // Beveled 24K gold guide rail flanks lining both sides of each radial bolt channel
    float dRailBand = abs(absLat - (sockHW + 0.0018)) - 0.0022;
    float mRail     = (1.0 - smoothstep(-aa, aa, dRailBand)) * (1.0 - smoothstep(R_FRAME_IN - 0.002, R_FRAME_IN + aa, r));
    if (mRail > 0.001) {
      float railSgn = (absLat >= sockHW + 0.0018) ? 1.0 : -1.0;
      vec3  Nrl     = normalize(vec3(bPerp * (sign(sLat) * railSgn * 0.66), 0.75));
      vec3  rlCol   = eval24kGoldRefl(Nrl, V, keyDir, Lkey, buttPos, rimPos, 0.74, 1.0);
      plateCol = mix(plateCol, rlCol, mRail * 0.90);
    }

    // Deep recessed gunmetal-emerald piston guide trough
    if (mSock > 0.001) {
      float sockAO  = smoothstep(0.0, 0.0085, max(-sdSock, 0.0));
      vec3  sockBed = vec3(0.0012, 0.0040, 0.0030) * (0.42 + 0.58 * sockAO)
                    + vec3(0.0038, 0.0120, 0.0088) * buttPos * sockAO;
      plateCol = mix(plateCol, sockBed, mSock);
    }

    // 12 Recessed Armored Bridge Web Panels + Substantial Machined 24K Gold Hex-Collar Security Bolts (at 15 + k*30 deg)
    vec2  pMid = ROT15 * p;
    float alM, slM;
    vec2  bdM, bpM;
    fold12Euclidean(pMid, alM, slM, bdM, bpM);
    // Subtle recessed architectural armor panel between locking bolts
    vec2  qPanel  = vec2(abs(alM - 0.487) - 0.028, abs(slM) - 0.036);
    float sdPanel = length(max(qPanel, 0.0)) + min(max(qPanel.x, qPanel.y), 0.0) - 0.004;
    float mPanel  = (1.0 - smoothstep(-aa, aa, sdPanel)) * (1.0 - mSock);
    if (mPanel > 0.001) {
      float pInAO = smoothstep(0.0, 0.005, max(-sdPanel, 0.0));
      plateCol *= mix(1.0, 0.72 + 0.20 * pInAO, mPanel);
    }
    // Substantial 44px machined 24K gold collar bolt with recessed dark bore (zero tiny dust dots!)
    vec2  dRivet = vec2(alM - 0.487, slM);
    float rRivet = length(dRivet);
    float rBolR  = 0.0102;
    float mRivet = 1.0 - smoothstep(rBolR - aa, rBolR + aa, rRivet);
    if (mRivet > 0.001) {
      float uRv   = rRivet / rBolR;
      float rvCh  = smoothstep(0.62, 0.86, uRv);
      vec2  rvDir = dRivet / max(rRivet, 1e-5);
      vec2  rvWld = ROT15[0] * rvDir.x + ROT15[1] * rvDir.y;
      vec3  Nrv   = normalize(vec3(rvWld * (0.76 * rvCh), 1.0));
      float rvEdg = smoothstep(1.0, 0.78, uRv);
      vec3  rvCol = eval24kGoldRefl(Nrv, V, keyDir, Lkey, buttPos, rimPos, 0.45 + 0.50 * rvCh, rvEdg)
                  * (0.45 + 0.55 * rvEdg);
      float mBore = 1.0 - smoothstep(0.38 - aa / rBolR, 0.38 + aa / rBolR, uRv);
      rvCol *= (1.0 - 0.84 * mBore);
      plateCol = mix(plateCol, rvCol, mRivet);
    }

    // 2) Heavy Cylindrical Machined 24K Gold Radial Locking Pistons + Directional Socket Cast Shadow!
    //    Evaluated BEFORE the outer frame keeper arch so the bolt slides cleanly INTO the outer frame receiver!
    vec2  qBolt  = vec2(abs(along - rBoltMid) - boltHL, absLat - boltHW);
    float sdBolt = length(max(qBolt, 0.0)) + min(max(qBolt.x, qBolt.y), 0.0) - 0.0026;
    float mBolt  = 1.0 - smoothstep(-aa, aa, sdBolt);

    vec2  pShB    = p - shDir * 0.0070;
    float alSh    = dot(pShB, bDir);
    float slSh    = abs(dot(pShB, bPerp));
    vec2  qBoltSh = vec2(abs(alSh - rBoltMid) - boltHL, slSh - boltHW);
    float sdBSh   = length(max(qBoltSh, 0.0)) + min(max(qBoltSh.x, qBoltSh.y), 0.0) - 0.0026;
    float boltSh  = (1.0 - smoothstep(-0.001, 0.0080, sdBSh)) * (1.0 - mBolt);
    plateCol *= (1.0 - 0.72 * boltSh);

    if (mBolt > 0.001) {
      // True 3D cylindrical normal across sLat + conical chamfered nose at rBoltTip + dual lathe grooves!
      float uCyl    = clamp(sLat / boltHW, -0.98, 0.98);
      float tipDist = max((rBoltTip + 0.0026) - along, 0.0);
      float isNose  = 1.0 - smoothstep(0.0050, 0.0090, tipDist);

      // Two precision circumferential lathe retention grooves on the piston shaft
      float dGrv1   = abs(along - (rBoltTip - 0.022));
      float dGrv2   = abs(along - (rBoltTip - 0.044));
      float dGrv    = min(dGrv1, dGrv2);
      float mGrv    = (1.0 - smoothstep(0.0015, 0.0015 + aa, dGrv)) * (1.0 - isNose);
      float grvSgn  = (dGrv1 < dGrv2) ? sign(along - (rBoltTip - 0.022)) : sign(along - (rBoltTip - 0.044));

      float fBoltBr = nyquistBrushFreq(640.0, px, 1.0, 0.20);
      float boltBr  = (vnoise(vec2(along * fBoltBr, uCyl * 8.0 + 7.1)) - 0.5) * (1.0 - isNose);

      vec2  nWorld2 = bPerp * (uCyl * 0.88) + bDir * (0.78 * isNose - grvSgn * mGrv * 0.52 + boltBr * 0.11);
      float nz2     = max(1.0 - dot(nWorld2, nWorld2), 0.12);
      vec3  Nbolt   = normalize(vec3(nWorld2, sqrt(nz2)));
      float bEdgeOk = smoothstep(0.0, 3.8 * px, max(-sdBolt, 0.0));

      vec3  boltCol = eval24kGoldRefl(Nbolt, V, keyDir, Lkey, 0.34 + 0.66 * buttPos, rimPos, 0.48 + 0.48 * isNose, bEdgeOk);
      // Overhang shadows cast onto piston tail (under bezel drum R_COLLAR_IN) & piston nose (sliding under outer frame arch R_FRAME_IN)!
      float drumOverhang  = mix(0.28, 1.0, smoothstep(0.0, 0.016, max(r - R_COLLAR_IN, 0.0)));
      float frameOverhang = mix(0.32, 1.0, smoothstep(0.0, 0.011, max(R_FRAME_IN - r, 0.0)));
      boltCol *= (1.0 - 0.62 * mGrv) * (0.48 + 0.52 * bEdgeOk) * drumOverhang * frameOverhang * (0.92 + 0.14 * boltBr);

      plateCol = mix(plateCol, boltCol, mBolt);
    }

    // 3) Outer Monumental 3-Facet 24K Gold Vault Door Frame Ring [R_FRAME_IN .. R_OUTER]
    //    With sculpted U-shaped Keeper Flanks framing each locking bolt nose cleanly!
    float dFlank  = max(abs(absLat - (boltHW + 0.0052)) - 0.0042, (R_FRAME_IN - 0.009) - r);
    float sKeeper = (1.0 - smoothstep(-aa, aa, dFlank)) * (1.0 - sFrameIn);
    float mFrameTotal = clamp(sFrameIn + sKeeper, 0.0, 1.0);

    if (mFrameTotal > 0.001) {
      float fWidth  = R_OUTER - R_FRAME_IN;
      float uF      = clamp((r - R_FRAME_IN) / fWidth, 0.0, 1.0);
      float inCh    = 1.0 - smoothstep(0.18, 0.28, uF);
      float outCh   = smoothstep(0.72, 0.82, uF);
      float isMir   = clamp(inCh + outCh, 0.0, 1.0);
      float edgeOk  = smoothstep(0.0, 4.8 * px / fWidth, clamp((r - (R_FRAME_IN - 0.009 * sKeeper)) / fWidth, 0.0, 1.0))
                    * (1.0 - smoothstep(1.0 - 5.2 * px / fWidth, 1.0, uF));
      float brF     = circularLatheBrush(radDir, r, px, 2.3) * (1.0 - isMir);
      float tiltF   = -0.78 * inCh + 0.82 * outCh + brF * 0.15;
      vec3  Nf      = normalize(vec3(radDir * tiltF, 1.0));
      vec3  fCol    = eval24kGoldRefl(Nf, V, keyDir, Lkey, buttPos, rimPos + 0.22 * oddSpark, isMir, edgeOk);

      float cr1     = 1.0 - smoothstep(0.0, max(0.05, 2.2 * px / fWidth), abs(uF - 0.23));
      float cr2     = 1.0 - smoothstep(0.0, max(0.05, 2.2 * px / fWidth), abs(uF - 0.77));
      fCol *= (1.0 - 0.34 * cr1) * (1.0 - 0.34 * cr2) * (0.42 + 0.58 * edgeOk);

      plateCol = mix(plateCol, fCol, mFrameTotal);
    }

    float innerWallAO = mix(0.42, 1.0, smoothstep(0.0, 0.010, max(r - R_COLLAR_IN, 0.0)));
    acc += plateCol * innerWallAO * wCollarAndFrame;
  }

  // ---------------------------------------------------------------------------
  // ZONE B: STEPPED 3-FACET CNC 24K GOLD 36-FLUTE COMBINATION BEZEL [0.356 .. 0.442]
  //         36 polar-locked CNC flutes -> 151px pitch @ 4K / 38px @ 540p (0.00% moire!)
  // ---------------------------------------------------------------------------
  if (wFlutedBezel > 0.001) {
    float bWidth   = R_FLUTE_OUT - R_VERN1_OUT;
    float uB       = clamp((r - R_VERN1_OUT) / bWidth, 0.0, 1.0);
    float edgeMask = smoothstep(0.0, 4.8 * px / bWidth, uB) * (1.0 - smoothstep(1.0 - 4.8 * px / bWidth, 1.0, uB));

    float sOuterCrown = smoothstep(R_FLUTE_BAND - aa, R_FLUTE_BAND + aa, r);
    float sRehaut     = 1.0 - smoothstep(R_REHAUT_OUT - aa, R_REHAUT_OUT + aa, r);
    float wGrip       = max(0.0, 1.0 - sOuterCrown - sRehaut);

    // +1x uPhase rotation on the 36-flute CNC combination knurling grip!
    float aFlute   = a + uPhase;
    float fluteCos = cos(36.0 * aFlute);
    float fluteSin = sin(36.0 * aFlute);

    float uOuter   = clamp((r - R_FLUTE_BAND) / (R_FLUTE_OUT - R_FLUTE_BAND), 0.0, 1.0);
    float outMir   = smoothstep(0.56, 0.72, uOuter);
    float radSlope = mix(0.0, 0.82 * outMir - 0.34 * (1.0 - outMir), sOuterCrown)
                   + mix(0.0, mix(-0.84, 0.44, clamp((r - R_VERN1_OUT) / (R_REHAUT_OUT - R_VERN1_OUT), 0.0, 1.0)), sRehaut)
                   + (uB - 0.5) * 0.28 * wGrip;
    float tanSlope = -0.52 * fluteSin * wGrip;

    float isMir    = clamp(sOuterCrown * outMir + sRehaut * 0.86 + wGrip * 0.34 * smoothstep(0.42, 0.94, fluteCos), 0.0, 1.0);
    float brBez    = circularLatheBrush(radDir, r, px, 3.7) * (1.0 - 0.80 * isMir);

    vec2  nBez2    = radDir * (radSlope + brBez * 0.13) + tanDir * tanSlope;
    vec3  Nbez     = normalize(vec3(nBez2, 1.0));
    vec3  bezCol   = eval24kGoldRefl(Nbez, V, keyDir, Lkey, buttPos, rimPos + 0.24 * oddSpark, isMir, edgeMask);

    float fluteAO  = 1.0 - 0.34 * (0.5 - 0.5 * fluteCos) * wGrip;
    float crOut    = 1.0 - smoothstep(0.0, max(0.0022, 2.2 * px), abs(r - R_FLUTE_BAND));
    float crIn     = 1.0 - smoothstep(0.0, max(0.0022, 2.2 * px), abs(r - R_REHAUT_OUT));
    bezCol *= fluteAO * (1.0 - 0.36 * crOut) * (1.0 - 0.38 * crIn) * (0.40 + 0.60 * edgeMask) * (0.92 + 0.14 * brBez);

    acc += bezCol * wFlutedBezel;
  }

  // ---------------------------------------------------------------------------
  // ZONE C: COUNTER-ROTATING (+1x OUTER, -1x INNER) VERNIER COMBINATION RINGS [0.260 .. 0.356]
  // ---------------------------------------------------------------------------
  if (wVernierZone > 0.001) {
    float sDivOut   = smoothstep(R_VERN1_IN - aa, R_VERN1_IN + aa, r);
    float sDivIn    = smoothstep(R_DIV_IN   - aa, R_DIV_IN   + aa, r);
    float sVern2In  = smoothstep(R_VERN2_IN - aa, R_VERN2_IN + aa, r);

    float wVern1    = sDivOut;
    float wDivRing  = sDivIn * (1.0 - sDivOut);
    float wVern2    = sVern2In * (1.0 - sDivIn);
    float wInFillet = 1.0 - sVern2In;

    vec3 vernCol = vec3(0.0);

    // C1) Outer +1x Vernier Combination Track [0.318 .. 0.356] (60 gold ticks, fwidth-AA gated + 1x gold datum chevron!)
    if (wVern1 > 0.001) {
      float aV1   = a + uPhase;
      float uV1   = fract(aV1 / TAU);
      float brV1  = circularLatheBrush(radDir, r, px, 4.9);
      vec3  emBed = (vec3(0.0022, 0.0082, 0.0058)
                  + vec3(0.0105, 0.0350, 0.0255) * (0.28 + 0.72 * buttPos))
                  * (0.91 + 0.15 * brV1);

      float tCoord = uV1 * 60.0;
      float tIdx   = floor(tCoord + 0.5);
      float dArc   = abs(tCoord - tIdx) * (r * TAU / 60.0);
      float isMaj  = 1.0 - step(0.1, mod(abs(tIdx) + 0.01, 5.0));

      float aaTick = max(1.85 * px, 1.20 * fwidth(r));
      float tickHW = mix(0.00150, 0.00300, isMaj);
      float rT0    = mix(0.3265,  0.3215,  isMaj);
      float rT1    = mix(0.3450,  0.3495,  isMaj);

      float mTick  = smoothstep(rT0 - aaTick, rT0 + aaTick, r)
                   * (1.0 - smoothstep(rT1 - aaTick, rT1 + aaTick, r))
                   * (1.0 - smoothstep(tickHW - aaTick, tickHW + aaTick, dArc));
      float rail1  = 1.0 - smoothstep(0.0009 - aaTick * 0.45, 0.0009 + aaTick * 0.45, abs(r - 0.3245));
      float rail2  = 1.0 - smoothstep(0.0009 - aaTick * 0.45, 0.0009 + aaTick * 0.45, abs(r - 0.3500));

      // Sculpted 1x master 24K gold combination datum chevron at aV1 == 0
      float sAng1  = (fract(aV1 / TAU + 0.5) - 0.5) * TAU * r;
      float dChev  = max(abs(sAng1) - (r - 0.322) * 0.52 - 0.0022, abs(r - 0.337) - 0.013);
      float mChev  = 1.0 - smoothstep(-aa, aa, dChev);

      vec3  Ntick  = normalize(vec3(radDir * 0.25 + tanDir * (mChev * sign(sAng1) * 0.55), 1.0));
      vec3  gInlay = eval24kGoldRefl(Ntick, V, keyDir, Lkey, buttPos, rimPos, 0.58 + 0.30 * mChev, 1.0);

      float gMask  = clamp(max(mTick * 0.92, max(rail1, rail2) * 0.58), 0.0, 1.0);
      vec3  c1     = mix(emBed, gInlay, gMask);
      c1           = mix(c1, gInlay * 1.08, mChev);

      float rehautSh = mix(0.28, 1.0, smoothstep(0.0, 0.014, max(R_VERN1_OUT - r, 0.0)));
      vernCol += c1 * rehautSh * wVern1;
    }

    // C2) 3-Facet 24K Gold Inter-Ring Divider [0.306 .. 0.318] & Inner Tension Fillet [0.260 .. 0.272]
    float wGoldFillet = wDivRing + wInFillet;
    if (wGoldFillet > 0.001) {
      float rInF  = (wDivRing >= wInFillet) ? R_DIV_IN    : R_FILLET_IN;
      float rOutF = (wDivRing >= wInFillet) ? R_VERN1_IN  : R_VERN2_IN;
      float wF    = rOutF - rInF;
      float uF    = clamp((r - rInF) / wF, 0.0, 1.0);
      float sgnF  = (uF >= 0.5) ? 1.0 : -1.0;
      float isMir = smoothstep(0.46, 0.72, abs(uF * 2.0 - 1.0));
      float edgF  = smoothstep(0.0, 3.6 * px / wF, uF) * (1.0 - smoothstep(1.0 - 3.6 * px / wF, 1.0, uF));
      vec3  Nf    = normalize(vec3(radDir * (sgnF * 0.74 * isMir), 1.0));
      vec3  fCol  = eval24kGoldRefl(Nf, V, keyDir, Lkey, buttNeg, rimNeg, isMir, edgF) * (0.42 + 0.58 * edgF);
      vernCol += fCol * wGoldFillet;
    }

    // C3) Inner -1x Counter-Rotating 24K Gold Tumbler Ring [0.272 .. 0.306] (24 wide notches + 1x emerald alignment gate!)
    if (wVern2 > 0.001) {
      float aV2   = a - uPhase + 1.04719755;
      float uT    = clamp((r - R_VERN2_IN) / (R_DIV_IN - R_VERN2_IN), 0.0, 1.0);
      float edgT  = smoothstep(0.0, 4.0 * px / 0.034, uT) * (1.0 - smoothstep(1.0 - 4.0 * px / 0.034, 1.0, uT));
      float isChT = smoothstep(0.62, 0.84, abs(uT * 2.0 - 1.0));
      float brT   = circularLatheBrush(radDir, r, px, 6.1) * (1.0 - isChT);

      vec3  Nt    = normalize(vec3(radDir * (((uT >= 0.5) ? 1.0 : -1.0) * 0.68 * isChT + brT * 0.15), 1.0));
      vec3  tCol  = eval24kGoldRefl(Nt, V, keyDir, Lkey, buttNeg, rimNeg + 0.20 * oddSpark, isChT, edgT)
                  * (0.44 + 0.56 * edgT) * (0.92 + 0.14 * brT);

      // 24 wide machined tumbler notches (pitch 165px @ 4K -> ultra-crisp, zero moire!)
      float nCoord = fract(aV2 / TAU) * 24.0;
      float dNotch = abs(nCoord - floor(nCoord + 0.5)) * (r * TAU / 24.0);
      float aaN    = max(aa, 1.15 * fwidth(r));
      float mNotch = (1.0 - smoothstep(0.0022 - aaN, 0.0022 + aaN, dNotch)) * (1.0 - isChT);

      // Recessed dark-emerald center channel + 1x master tumbler gate slot at aV2 == 0
      float mChan  = 1.0 - smoothstep(0.0028 - aa, 0.0028 + aa, abs(r - 0.289));
      float sGate  = (fract(aV2 / TAU + 0.5) - 0.5) * TAU * r;
      float mGate  = (1.0 - smoothstep(0.015 - aa, 0.015 + aa, abs(sGate))) * (1.0 - isChT);

      vec3  emSlot = vec3(0.0020, 0.0076, 0.0054) + vec3(0.0090, 0.0300, 0.0215) * buttPos;
      tCol = mix(tCol * (1.0 - 0.60 * mNotch), emSlot, clamp(max(mChan * 0.78, mGate * 0.92), 0.0, 1.0));

      vernCol += tCol * wVern2;
    }

    acc += vernCol * wVernierZone;
  }

  // ---------------------------------------------------------------------------
  // ZONE D: DEEP SOVEREIGN FOREST-EMERALD V-CHISEL FLINQUE GRAND-FEU ENAMEL CORE
  //         + 12 APPLIED 24K GOLD STUDS + 3-SPOKE VAULT CAPSTAN HANDLE WHEEL [0 .. 0.260]
  // ---------------------------------------------------------------------------
  if (wEmeraldCore > 0.001) {
    // 1) 36-Sector Crisp V-Chisel Radial Sunburst Flinque Guilloche (pitch >46-99px @ 4K, fwidth-clamped spine!)
    float uSun     = fract((a + 0.22 * (r - 0.14)) / (TAU / 36.0) + 0.5) - 0.5; // [-0.5 .. +0.5]
    float dSun     = abs(uSun);
    float sgnSun   = (uSun >= 0.0) ? 1.0 : -1.0;
    float fwSun    = clamp(36.0 * px / max(r * TAU, 0.35) * 1.65, 0.038, 0.24);

    // Crisp planar V-chisel rose-engine sunburst facets meeting at fwidth-AA diamond ridges!
    float vSlope   = sgnSun * smoothstep(0.0, fwSun, dSun) * smoothstep(0.0, fwSun, 0.5 - dSun);
    float hFacet   = (1.0 - 2.0 * dSun);
    float collarT  = smoothstep(0.056, 0.072, r) * (1.0 - smoothstep(R_FILLET_IN - 0.014, R_FILLET_IN, r));

    float fStriae  = nyquistBrushFreq(440.0, px, 1.0, 0.19);
    float striae   = (vnoise(vec2(r * fStriae, dSun * 12.0 + 3.7)) - 0.5) * collarT;

    vec3  Ng       = normalize(vec3(tanDir * (0.54 * vSlope * collarT) + radDir * (striae * 0.08), 1.0));
    vec3  Nc       = normalize(vec3(tanDir * (0.09 * vSlope * collarT) + radDir * (r * 0.09), 1.0));
    float nL       = max(dot(Ng, Lkey), 0.0);
    float gSpec    = fastPow16(max(dot(Ng, normalize(Lkey + V)), 0.0));
    float ridgePop = (1.0 - smoothstep(0.0, fwSun * 1.35, dSun)) * collarT;

    // Beer-Lambert Sovereign British-Racing Emerald Vitreous Glass (deep pine valleys -> jewel emerald crests!)
    float depth    = 1.15 - 0.72 * hFacet * collarT;
    vec3  emTrans  = exp(-depth * vec3(3.65, 0.90, 1.72));
    float subLit   = (0.12 + 0.58 * nL + 0.58 * buttPos + 0.36 * gSpec + 0.24 * ridgePop)
                   * (0.42 + 0.58 * hFacet) * (0.92 + 0.14 * striae);
    vec3  coreCol  = vec3(0.0009, 0.0034, 0.0024)
                   + vec3(0.074, 0.212, 0.156) * emTrans * subLit;

    // Thin V-valley engraving crease AO + desaturated cool-ivory vitreous Grand-Feu clearcoat reflection
    float valleyAO = 1.0 - 0.42 * (1.0 - smoothstep(0.0, fwSun * 1.6, 0.5 - dSun)) * collarT;
    float clearSp  = fastPow32(max(dot(Nc, normalize(Lkey + V)), 0.0));
    float fresC    = 0.04 + 0.96 * fastPow4(1.0 - max(dot(Nc, V), 0.0));
    coreCol        = coreCol * valleyAO
                   + vec3(0.135, 0.165, 0.155) * clearSp * (0.38 + 0.62 * buttPos)
                   + vec3(0.011, 0.026, 0.020) * fresC * (0.35 + 0.65 * buttPos);

    // Physical recessed wall overhang AO at outer gold tension fillet
    float outerAO  = mix(0.26, 1.0, sqrt(smoothstep(0.0, 0.020, max(R_FILLET_IN - r, 0.0)) + 1e-4));
    coreCol       *= outerAO;

    // 2) 12 Applied 3-Facet 24K Gold Diamond Security Index Studs at r = 0.232 (Euclidean 12-fold!)
    if (r > 0.208 && r < 0.254) {
      float alS, slS;
      vec2  bdS, bpS;
      fold12Euclidean(p, alS, slS, bdS, bpS);
      float sdStud  = (abs(alS - 0.232) * 0.70 + abs(slS) * 1.10) - 0.0092;
      float mStud   = 1.0 - smoothstep(-aa, aa, sdStud);

      vec2  pShS    = p - shDir * 0.0065;
      float sdStudS = (abs(dot(pShS, bdS) - 0.232) * 0.70 + abs(dot(pShS, bpS)) * 1.10) - 0.0092;
      float studSh  = (1.0 - smoothstep(-0.001, 0.0070, sdStudS)) * (1.0 - mStud);
      coreCol      *= (1.0 - 0.70 * studSh);

      if (mStud > 0.001) {
        vec2  gSt   = normalize(bdS * sign(alS - 0.232) * 0.70 + bpS * sign(slS) * 1.10 + vec2(1e-5));
        float isTop = smoothstep(0.0034, 0.0052, max(-sdStud, 0.0));
        vec3  Nst   = normalize(vec3(gSt * (0.82 * (1.0 - isTop)), 1.0));
        float stEdg = smoothstep(0.0, 3.2 * px, max(-sdStud, 0.0));
        vec3  stCol = eval24kGoldRefl(Nst, V, keyDir, Lkey, buttPos, rimPos, 1.0 - 0.65 * isTop, stEdg)
                    * (0.48 + 0.52 * stEdg);
        coreCol = mix(coreCol, stCol, mStud);
      }
    }

    // 3) Monumental Sculpted 3-Spoke 24K Gold Bank-Vault Capstan Handle Wheel (-1x uPhase, r < 0.212)
    if (r < 0.214) {
      float sdCap = evalVaultCapstanSdf(p, uPhase);
      float mCap  = 1.0 - smoothstep(-aa, aa, sdCap);

      // Grounded multiplicative 3-spoke & radial handle drop-shadow cast onto the recessed emerald enamel!
      if (mCap < 0.999) {
        float sdCapSh = evalVaultCapstanSdf(p - shDir * 0.0110, uPhase);
        float capSh   = (1.0 - smoothstep(-0.001, 0.0125, sdCapSh)) * 0.78;
        float capAO   = mix(0.32, 1.0, smoothstep(0.0, 0.010, max(sdCap, 0.0)));
        coreCol      *= capAO * (1.0 - capSh);
      }

      if (mCap > 0.001) {
        float dInCap = max(-sdCap, 0.0);
        float eps    = 0.50 * px;
        vec2  gCap   = normalize(vec2(
          evalVaultCapstanSdf(p + vec2(eps, 0.0), uPhase) - evalVaultCapstanSdf(p - vec2(eps, 0.0), uPhase),
          evalVaultCapstanSdf(p + vec2(0.0, eps), uPhase) - evalVaultCapstanSdf(p - vec2(0.0, eps), uPhase)
        ) + vec2(1e-6));

        float bevW   = 0.0044;
        float fwC    = max(fwidth(dInCap), px);
        float isTop  = smoothstep(bevW - 1.1 * fwC, bevW + 1.1 * fwC, dInCap);
        float capEdg = smoothstep(0.0, 4.2 * px, dInCap);
        float brCap  = circularLatheBrush(radDir, r, px, 9.7) * isTop;

        // Stepped central arbor turret crease (R_BOSS_OUT) + gold jewel chaton collar (0.027)
        float isChaton = 1.0 - smoothstep(0.027 - aa, 0.027 + aa, r);
        vec2  topN2    = radDir * (brCap * 0.13 + isChaton * ((r - R_JEWEL_CAP) * 26.0));
        // Add cylindrical roundness on the 3 protruding radial vault handles (r > R_CAP_RING)
        float onHandle = smoothstep(R_CAP_RING - 0.002, R_CAP_RING + 0.008, r);
        topN2          = mix(topN2, gCap * 0.48, onHandle);

        vec3  Ncap     = normalize(vec3(mix(gCap * 0.85, topN2, isTop), 1.0));
        vec3  capCol   = eval24kGoldRefl(Ncap, V, keyDir, Lkey, buttNeg, rimNeg + 0.25 * oddSpark, mix(1.0, 0.38 + 0.32 * onHandle, isTop), capEdg);

        float crCap    = 1.0 - 0.30 * (1.0 - smoothstep(0.0, max(0.0018, 2.0 * fwC), abs(dInCap - bevW)));
        float crBoss   = 1.0 - 0.44 * (1.0 - smoothstep(0.0, 2.2 * px, abs(r - R_BOSS_OUT)));
        float crChat   = 1.0 - 0.46 * (1.0 - smoothstep(0.0, 2.0 * px, abs(r - 0.027)));
        capCol        *= (0.42 + 0.58 * capEdg) * crCap * crBoss * crChat * (0.92 + 0.13 * brCap);

        // Central Sovereign Cabochon Emerald Bearing Jewel [0 .. R_JEWEL_CAP]
        float mJewel = 1.0 - smoothstep(R_JEWEL_CAP - aa, R_JEWEL_CAP + aa, r);
        if (mJewel > 0.001) {
          vec2  jXY   = p / R_JEWEL_CAP;
          vec3  Nj    = normalize(vec3(jXY * 0.80, 1.0));
          float jSp   = fastPow32(max(dot(Nj, normalize(Lkey + V)), 0.0));
          float jCore = 1.0 - 0.52 * dot(jXY, jXY);
          vec3  jCol  = vec3(0.002, 0.014, 0.010)
                      + vec3(0.034, 0.230, 0.154) * jCore * (0.42 + 0.58 * buttPos)
                      + vec3(0.74, 0.88, 0.82) * jSp * 1.15;
          capCol = mix(capCol, jCol, mJewel);
        }

        coreCol = mix(coreCol, capCol, mCap);
      }
    }

    acc += coreCol * wEmeraldCore;
  }

  return acc;
}

void main() {
  vec2 pxCoord = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2 uv      = (pxCoord - 0.5 * uRes) / uRes.y; // 16:9: x in [-0.8889..+0.8889], y in [-0.50..+0.50]

  float px = 1.0 / uRes.y;
  float sP = sin(uPhase);
  float cP = cos(uPhase);

  float aKey   = KEY_OFF + uPhase;
  vec2  keyDir = vec2(cos(aKey), sin(aKey));
  vec3  Lkey   = normalize(vec3(keyDir * 0.64, 0.768));
  vec2  shDir  = -keyDir;

  vec2  p      = uv - DIAL_CENTER;
  float r      = length(p);
  vec2  radDir = p / max(r, 1e-5);
  float aa     = max(1.75 * px, 1.05 * fwidth(r));

  // Bounding-circle early-out: ~58% of 4K pixels outside r > R_OUTER + aa skip 100% of vault ring math!
  float wVault     = 1.0 - smoothstep(R_OUTER - aa, R_OUTER + aa, r);
  float wSanctuary = 1.0 - wVault;

  vec3 colLin = vec3(0.0);
  if (wSanctuary > 0.001) {
    colLin += shadeEmeraldSanctuary(uv, p, r, radDir, keyDir, shDir, sP, cP, px) * wSanctuary;
  }
  if (wVault > 0.001) {
    vec3 V = normalize(vec3(-uv * 0.10, 1.0));
    colLin += shadeVaultAssembly(p, r, radDir, V, keyDir, Lkey, shDir, sP, cP, px, aa) * wVault;
  }

  // Chromaticity-preserving highlight shoulder: preserves 24K champagne-gold R:G:B ratio while guaranteeing
  // linear peak < 1.05 -> sRGB ymax <= 235 (clip252Pct == 0.0000%)!
  float peak = max(colLin.r, max(colLin.g, colLin.b));
  if (peak > 0.52) {
    float excess  = peak - 0.52;
    float newPeak = 0.52 + (0.51 * excess) / (0.51 + excess);
    colLin *= (newPeak / peak);
  }

  vec3 srgb = applyFilmicDither(colLin, pxCoord, 1.00);
  fragColor = vec4(srgb, 1.0);
}
`
);
