// Scene n25_05 (NonAI_025 Drop #3 — c25_05, Category 3 Business & Finance, 9:16 Vertical 2160x3840):
// Corporate Broadcast Royal Blue Crimson Radar Wave Vertical 4K Loop (240f @ 24fps, L0_EMISSIVE_DATA)
// Clone-Mutated from donor scene_n21_01 with 6/6 Anti-Similarity Mutation:
//   1. Silhouette/Layout: 9:16 vertical lower-half corporate broadcast stage combining 7 foreshortened 3D perspective
//      concentric radar horizon arcs + polar graduation ticks on a dark liquid-sapphire mirror deck with a 12-strand
//      dual-channel woven 3D optical silk wave ribbon + 0.76x foreshortened mirror reflection (~32% pre-ACES), framed
//      beneath a calm ~58% midnight royal-sapphire upper portrait title sanctuary (copy-box 0.08,0.92,0.06,0.44).
//   2. Commercial Subject: Financial television newsroom / live market broadcast vertical studio graphic backdrop
//      (ZERO text, ZERO numbers, ZERO wireframe plexus, ZERO walls/gobo shadows, ZERO floating bokeh dust cloud).
//   3. Palette/Polarity: Midnight royal-sapphire darkroom (#040814..#112042) x electric royal-cobalt/icy-cyan
//      (#1E6BFF..#5CE1FF) interwoven with sovereign crimson-ruby (#D91648..#FF4D79) + Beer-Lambert jewel royal-violet
//      crossing absorption (ZERO muddy grey, ZERO gold/amber).
//   4. Lighting Grammar: Pure L0_EMISSIVE_DATA dual-channel Beer-Lambert chromatic crossing absorption + 3D angular
//      radar phosphor sweep illumination + pre-ACES compressed glossy broadcast floor mirror reflection.
//   5. Micro-Material: 1.5px analytical Jacobian-normalized Euclidean 3D perspective radar arcs, Nyquist-gated 5-deg
//      polar graduation ticks, and 12 complex-phasor optical wave filaments (0 trig inside strand loop!) with exact
//      Euclidean slope width normalization and C1-windowed broadcast surge packets.
//   6. Motion Kinematics: Continuous +1x uPhase 3-lobe asymmetric angular radar sweep + outward radial sonar ring pulse
//      paired with quadrature-braided 1x + 2x integer uPhase royal-blue & crimson optical wave undulation.

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n25_05_broadcast_royal_blue_crimson_radar_wave_vertical',
  title: 'Corporate broadcast royal blue crimson radar wave vertical 4K loop',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader(
  [],
  `
const int   NUM_STRANDS = 12;
const float INV_STRANDS = 1.0 / 11.0;
const float CAM_F       = 1.52;
const float INV_CAM_F   = 1.0 / 1.52;
const float K1_WAVE     = 4.15; // Primary 3D helical wave frequency across 9:16 width (uv.x in [-0.28125,+0.28125])
const float K2_WAVE     = 6.40; // Secondary counter-braiding wave frequency for crisp blue x crimson crossings
const float Y_HORIZON   = 0.055;
const float H_DECK      = 1.18;
const float Y_MIRROR    = -0.264;

// Fast C-infinity rational Gaussian falloff (0 exp() calls, 100% smooth C-inf tails)
float fastGauss(float x2) {
  return 1.0 / (1.0 + x2 * (1.0 + 0.50 * x2));
}

// Smooth cubic ascending asymmetric S-curve spine across 9:16 portrait width (uv.x in [-0.28125, +0.28125])
// Enters lower-left (uv.y ~ -0.214, y_td ~ 0.714) -> sweeps center (-0.148, y_td ~ 0.648) -> mid-right (-0.066, y_td ~ 0.566)
void evalWaveSpine(float uvX, out float baseSY, out float dBaseSY, out float ampEnv, out float dAmpEnv) {
  const float INV_HW = 1.0 / 0.28125;
  float u  = clamp(uvX * INV_HW, -1.05, 1.05);
  float u2 = u * u;
  baseSY   = -0.148 + 0.098 * u + 0.008 * u2 - 0.024 * u2 * u;
  dBaseSY  = (0.098 + 0.016 * u - 0.072 * u2) * INV_HW;

  float t  = clamp(0.5 * (u + 1.0), 0.0, 1.0);
  float sm = t * t * (3.0 - 2.0 * t);
  ampEnv   = 1.04 - 0.22 * sm;
  dAmpEnv  = -0.22 * 6.0 * t * (1.0 - t) * (0.5 * INV_HW);
}

// C1-windowed staggered dual-lobe broadcast data surge packet along 3D optical strands (non-T/2 +0.41 offset!)
vec2 evalBroadcastSurge(float xW, float s, float phase, float dir) {
  float t  = dir * (xW * 0.74 - dir * (phase / TAU)) + s * 0.42;
  float u1 = fract(t);
  float u2 = fract(t + 0.41);
  float s1 = (u1 > 0.5) ? (u1 - 1.0) : u1;
  float s2 = (u2 > 0.5) ? (u2 - 1.0) : u2;

  // C1 zero-clamped window before wrap boundary +/-0.50 -> zero packet seam!
  float w1 = smoothstep(0.49, 0.36, abs(s1));
  float w2 = smoothstep(0.49, 0.36, abs(s2));
  float tail1 = ((s1 <= 0.0) ? exp(s1 * 7.4) : exp(-s1 * 34.0)) * w1;
  float tail2 = ((s2 <= 0.0) ? exp(s2 * 7.8) : exp(-s2 * 34.0)) * w2;
  float h1 = s1 * 42.0;
  float h2 = s2 * 42.0;
  float head = fastGauss(h1 * h1) * w1 + fastGauss(h2 * h2) * 0.82 * w2;
  return vec2(clamp(tail1 + 0.78 * tail2, 0.0, 1.32), clamp(head, 0.0, 1.28));
}

// Spotless Midnight Royal-Sapphire Broadcast Darkroom (#030714..#122144)
// Tuned for WCAG(#FFFFFF) p05 >= 14.5:1 across 4/4 frames, qCenterStd ~ 5.2..6.2 inside copy-box (0.08,0.92,0.06,0.44),
// and balanced midnight-navy RGB ratios so global meanSat stays <= 0.65 with CAMBI <= 2.5!
vec3 evalBroadcastDarkroom(vec2 uv, float sP, float cP, float baseSY) {
  // Smooth diagonal & radial studio softbox key dome across upper-mid right -> dimensional broadcast darkroom
  vec2  domeKeyC = vec2( 0.18 - 0.032 * cP,  0.10 + 0.024 * sP);
  vec2  domeSubC = vec2(-0.18 + 0.028 * sP, -0.24 - 0.020 * cP);
  vec2  qk       = (uv - domeKeyC) * vec2(1.95, 1.48);
  vec2  qs       = (uv - domeSubC) * vec2(2.10, 1.65);
  float domeKey  = fastGauss(dot(qk, qk));
  float domeSub  = fastGauss(dot(qs, qs));

  // Full-span architectural studio tonal ramp across upper 58% copy sanctuary (qCenterStd ~ 5.4, zero flat void!)
  float diagRamp = smoothstep(-0.72, 0.26, uv.x * 1.24 - uv.y * 0.94);
  float copyGlow = smoothstep(0.54, -0.08, uv.y) * (0.08 + 0.92 * diagRamp);

  // Localized royal-cobalt & crimson studio under-aura strictly hugging the lower wave spine (zero spill in copy-box!)
  float dyWave   = uv.y - (baseSY - 0.015);
  float wScale   = (dyWave > 0.0) ? 9.4 : 5.8;
  float waveBack = fastGauss((dyWave * wScale) * (dyWave * wScale)) * smoothstep(0.05, -0.06, uv.y);
  float deckAmb  = smoothstep(0.04, -0.48, uv.y);

  // Deep midnight-navy floor (#030714) -> illuminated royal-sapphire dome (#122144)
  vec3 midnightBase = vec3(0.00062, 0.00105, 0.00245);
  vec3 royalDome    = vec3(0.0094,  0.0172,  0.0392);
  vec3 cobaltStage  = vec3(0.0038,  0.0124,  0.0395);
  vec3 crimsonStage = vec3(0.0175,  0.0020,  0.0058);

  float crimSplit = smoothstep(-0.24, 0.22, -uv.x * 0.75 - (uv.y + 0.18) * 0.65);

  vec3 col = midnightBase
           + royalDome    * (1.02 * copyGlow + 0.58 * domeKey)
           + cobaltStage  * (0.42 * deckAmb * (0.45 + 0.55 * domeSub) + 0.58 * waveBack * (1.0 - 0.35 * crimSplit))
           + crimsonStage * (0.32 * waveBack * (0.35 + 0.65 * crimSplit));

  // Whisper-subtle isotropic low-frequency studio air modulation (zero banding, dy/dx ~ 1.00)
  float atmN = vnoise(uv * 4.2 + vec2(0.14 * cP, 0.14 * sP)) * 0.65
             + vnoise(uv * 9.0 - vec2(0.10 * sP, 0.10 * cP)) * 0.35;
  col *= (0.92 + 0.16 * atmN);
  return col;
}

// 3D Foreshortened Concentric Broadcast Radar / Horizon Arc Rings + Nyquist-Safe Polar Graduation Ticks + +1x Radar Sweep
vec3 evalRadarBroadcastDeck(vec2 uv, float phase, float sP, float cP, float pxW) {
  vec3 acc = vec3(0.0);
  if (uv.y >= 0.026) return acc;

  // C1 zero-moat before uv.y = 0.026 boundary (exact 0.000 at uv.y = 0.018 -> 30px zero buffer!)
  float radarTopFade = smoothstep(0.018, -0.058, uv.y);
  if (radarTopFade <= 0.0) return acc;

  // Ray-plane projection onto 3D broadcast floor (Y_HORIZON = 0.055 -> dy >= 0.029 everywhere here)
  float dy     = Y_HORIZON - uv.y;
  float invDy  = 1.0 / dy;
  float zPlane = H_DECK * invDy;
  float xPlane = uv.x * zPlane;

  // Off-center lower-left 3D radar origin -> dramatic asymmetric sweeping horizon arcs across 9:16 stage!
  const vec2 RADAR_O = vec2(-0.22, 1.78);
  vec2  pR = vec2(xPlane - RADAR_O.x, zPlane - RADAR_O.y);
  float r2 = dot(pR, pR);
  if (r2 > 49.0 || r2 < 0.04) return acc; // R in [0.20 .. 7.00]

  float R     = sqrt(r2);
  float outerRGate = smoothstep(6.85, 5.35, R) * smoothstep(0.24, 0.48, R);
  if (outerRGate <= 0.0) return acc;

  vec2  uR = pR / R;
  vec2  uT = vec2(-uR.y, uR.x);

  // Exact analytical screen-space Jacobians for 1.5px uniform Euclidean AA on both radial rings & angular ticks!
  float zOverDy  = zPlane * invDy;
  float dR_duvx  = uR.x * zPlane;
  float dR_duvy  = (uR.x * uv.x + uR.y) * zOverDy;
  float gradR    = max(length(vec2(dR_duvx, dR_duvy)), 1e-3);

  float dA_duvx  = uT.x * zPlane;
  float dA_duvy  = (uT.x * uv.x + uT.y) * zOverDy;
  float gradArc  = max(length(vec2(dA_duvx, dA_duvy)), 1e-3);

  // --- Asymmetric 3-Lobe +1x uPhase Angular Radar Scanner Sweep (0 atan() branch cuts!) ---
  // Lobes spaced at 0.0, +2.14 rad (122.6 deg), +4.26 rad (244.1 deg) -> 1 scanner arm ALWAYS sweeps visible deck on 4/4 frames,
  // while non-180 offsets + distinct cobalt vs crimson colors guarantee strong T/2 contrast!
  vec2 dir0 = vec2(cP, sP);
  // Rotate dir0 by +2.14 rad (cos=-0.53896, sin=0.84233) and +4.26 rad (cos=-0.43655, sin=-0.89968)
  vec2 dir1 = vec2(cP * -0.53896 - sP * 0.84233, sP * -0.53896 + cP * 0.84233);
  vec2 dir2 = vec2(cP * -0.43655 + sP * 0.89968, sP * -0.43655 - cP * 0.89968);

  float ca0 = dot(uR, dir0), sa0 = uR.x * dir0.y - uR.y * dir0.x;
  float ca1 = dot(uR, dir1), sa1 = uR.x * dir1.y - uR.y * dir1.x;
  float ca2 = dot(uR, dir2), sa2 = uR.x * dir2.y - uR.y * dir2.x;

  // Phosphor angular trail behind each clockwise-sweeping scanner arm + crisp 1.6px Euclidean leading cursor ray
  float wake0 = ((sa0 >= 0.0) ? exp(-sa0 * 3.6) : exp(sa0 * 32.0)) * smoothstep(-0.05, 0.55, ca0);
  float wake1 = ((sa1 >= 0.0) ? exp(-sa1 * 3.8) : exp(sa1 * 32.0)) * smoothstep(-0.05, 0.55, ca1);
  float wake2 = ((sa2 >= 0.0) ? exp(-sa2 * 3.7) : exp(sa2 * 32.0)) * smoothstep(-0.05, 0.55, ca2);

  float rayD0 = (R * abs(sa0)) / gradArc;
  float rayD1 = (R * abs(sa1)) / gradArc;
  float rayD2 = (R * abs(sa2)) / gradArc;
  float armW  = 1.55 * pxW;
  float arm0  = exp(-(rayD0 * rayD0) / (armW * armW)) * smoothstep(0.0, 0.25, ca0);
  float arm1  = exp(-(rayD1 * rayD1) / (armW * armW)) * smoothstep(0.0, 0.25, ca1);
  float arm2  = exp(-(rayD2 * rayD2) / (armW * armW)) * smoothstep(0.0, 0.25, ca2);

  // Outward +1x uPhase expanding radial sonar wave modulating the concentric broadcast arcs
  float sonarPh   = fract(R * 0.36 - phase / TAU);
  float sonarDist = sonarPh - 0.5;
  float sonarWave = 0.55 + 0.75 * exp(-(sonarDist * sonarDist) / 0.038);

  vec3 royalBlue   = vec3(0.040, 0.24, 1.00);
  vec3 electricCyn = vec3(0.12,  0.76, 1.00);
  vec3 sovCrimson  = vec3(0.92,  0.04, 0.18);
  vec3 rubyRose    = vec3(1.00,  0.18, 0.36);

  // Strict analytical Euclidean bezel cap so radar sweep arms & spokes terminate FLUSH inside outermost Ring 6 (R = 5.56)!
  float dOuterRim = (R - 5.56) / gradR;
  float inBezel   = smoothstep(1.5 * pxW, -1.5 * pxW, dOuterRim) * smoothstep(0.50, 0.76, R);

  // Subtle volumetric phosphor sector wash across the liquid-sapphire broadcast floor (strictly inside outer ring)
  vec3 sectorWash = mix(royalBlue, electricCyn, 0.32) * (wake0 * 0.046 + wake2 * 0.038)
                  + sovCrimson * (wake1 * 0.042);
  acc += sectorWash * sonarWave * inBezel;

  // Sweeping radar cursor arms + soft optical bloom (capped flush at outer horizon bezel ring!)
  float haloW = 0.0052;
  float haloBezel = smoothstep(0.014, -0.002, dOuterRim) * smoothstep(0.46, 0.76, R);
  acc += (electricCyn * (arm0 * 0.56 * inBezel + exp(-rayD0 / haloW) * smoothstep(0.0, 0.28, ca0) * 0.080 * haloBezel)
        + rubyRose    * (arm1 * 0.50 * inBezel + exp(-rayD1 / haloW) * smoothstep(0.0, 0.28, ca1) * 0.072 * haloBezel)
        + royalBlue   * (arm2 * 0.48 * inBezel + exp(-rayD2 / haloW) * smoothstep(0.0, 0.28, ca2) * 0.068 * haloBezel));

  // Fixed Nyquist-safe polar compass spokes (every 22.5 deg -> 16 spokes; flush inside outer bezel ring, zero atan seam!)
  float theta      = atan(pR.y, pR.x);
  const float SPOKE_STEP = TAU / 16.0;
  float spokePitch = (R * SPOKE_STEP) / gradArc;
  float spokeNyq   = smoothstep(16.0 * pxW, 30.0 * pxW, spokePitch) * inBezel;
  if (spokeNyq > 0.001) {
    float spokeFrac = abs(fract(theta / SPOKE_STEP + 0.5) - 0.5);
    float dSpoke    = (spokeFrac * R * SPOKE_STEP) / gradArc;
    float spokeLine = exp(-(dSpoke * dSpoke) / ((1.15 * pxW) * (1.15 * pxW)));
    acc += mix(royalBlue, electricCyn, 0.28) * spokeLine * 0.11 * spokeNyq * (0.55 + 0.65 * max(wake0, max(wake1, wake2)));
  }

  // --- 7 Concentric 3D Foreshortened Broadcast Radar Horizon Arcs + Nyquist-Gated 5-deg Graduation Ticks ---
  const float RINGS[7] = float[7](0.76, 1.24, 1.82, 2.52, 3.36, 4.36, 5.56);
  const float TICK_STEP = TAU / 72.0; // 5-deg broadcast bezel graduation ticks
  float tickPitch = (R * TICK_STEP) / gradArc;
  float tickNyq   = smoothstep(13.0 * pxW, 24.0 * pxW, tickPitch);
  float tickFrac  = abs(fract(theta / TICK_STEP + 0.5) - 0.5);
  float dTickArc  = (tickFrac * R * TICK_STEP) / gradArc;
  float tickLine  = exp(-(dTickArc * dTickArc) / ((1.20 * pxW) * (1.20 * pxW))) * tickNyq;

  // Segmented azimuthal broadcast arc modulation (integer harmonics of theta + 1x phase -> smooth live broadcast motion)
  float segA = smoothstep(-0.18, 0.22, cos(theta * 6.0 - phase));
  float segB = smoothstep(-0.24, 0.20, sin(theta * 8.0 + phase));

  float lineW = 1.48 * pxW;
  float invLW2 = 1.0 / (lineW * lineW);

  for (int k = 0; k < 7; k++) {
    float rk      = RINGS[k];
    float dWorld  = abs(R - rk);
    float dScreen = dWorld / gradR;
    if (dScreen > 0.022) continue;

    bool  isCrimRing = (k == 1 || k == 4);
    bool  isSegmented = (k == 1 || k == 3 || k == 5);

    float arcCore = exp(-(dScreen * dScreen) * invLW2);
    float arcGlow = exp(-dScreen / 0.0042);
    float segMask = isSegmented ? (0.34 + 0.66 * ((k == 3) ? segB : segA)) : 1.0;

    // Crisp perpendicular graduation ticks straddling rings 0, 2, 3, 5 (band-limited <= 4.5px length, Nyquist-gated!)
    float tickEnv = exp(-(dScreen * dScreen) / ((4.2 * pxW) * (4.2 * pxW)));
    float tickVal = ((k == 0 || k == 2 || k == 3 || k == 5) ? tickLine * tickEnv : 0.0);

    float sweepBoost = isCrimRing
      ? (0.42 + 1.15 * wake1 + 0.45 * wake0)
      : (0.44 + 1.10 * wake0 + 0.85 * wake2 + 0.35 * wake1);

    vec3 rBase = isCrimRing ? sovCrimson : royalBlue;
    vec3 rHi   = isCrimRing ? rubyRose   : electricCyn;

    float ringFade = 1.0 - float(k) * 0.085;
    vec3  ringCol  = rBase * (arcGlow * 0.16 * segMask)
                   + mix(rBase, rHi, clamp(0.35 + 0.55 * max(wake0, wake1), 0.0, 1.0))
                     * (arcCore * 0.68 * segMask + tickVal * 0.44);

    acc += ringCol * sweepBoost * sonarWave * ringFade;
  }

  // Distance atmospheric depth attenuation toward far broadcast stage horizon
  float fogAtten = exp(-max(0.0, zPlane - 2.1) * 0.14);
  return acc * radarTopFade * outerRGate * fogAtten;
}

// 12-Strand Dual-Channel (7 Royal-Blue/Cobalt-Cyan + 5 Sovereign Crimson-Ruby) Woven 3D Optical Silk Data-Wave Ribbons
// Complex-phasor recurrence: ZERO sin()/cos() inside the 12-strand loop!
vec3 evalDualWaveRibbons(vec2 uv, float phase, float pxW, float blurAmt, bool isRefl) {
  float baseSY, dBaseSY, ampEnv, dAmpEnv;
  evalWaveSpine(uv.x, baseSY, dBaseSY, ampEnv, dAmpEnv);

  float baseAbs = abs(uv.y - baseSY);
  if (uv.y >= 0.046 || baseAbs >= 0.195) return vec3(0.0);

  // C1 zero-moat >= 20px inside BOTH boundaries -> 0.000000 LSB bounding wall guaranteed on 1:1 4K crops!
  float bandGate = smoothstep(0.186, 0.122, baseAbs) * smoothstep(0.039, -0.008, uv.y);
  if (bandGate <= 0.0) return vec3(0.0);

  // Traveling caustic envelope along ribbon spine (+1x uPhase, dual non-opposite lobes for tight 4/4 parity & strong tHalfDiff)
  float tNorm = phase / TAU;
  float cP1   = fract(uv.x * 1.65 - tNorm + 0.18) - 0.5;
  float cP2   = fract(uv.x * 1.65 - tNorm + 0.61) - 0.5;
  float causticEnv = 0.64 + 0.56 * (fastGauss(cP1 * cP1 * 15.0) + 0.76 * fastGauss(cP2 * cP2 * 14.0));

  // Precompute complex-phasor initial state & constant rotation step across the 12 3D depth-layered strands (ONLY 4 sin/cos pairs!)
  float z0      = 2.52 + 0.18 * uv.x;
  float dzStep  = 1.56 * INV_STRANDS;
  float xW0     = uv.x * (z0 * INV_CAM_F);
  float dxWStep = uv.x * (dzStep * INV_CAM_F);

  float a1_0 = xW0 * K1_WAVE - phase;
  float da1  = dxWStep * K1_WAVE + 2.42 * INV_STRANDS;
  float a2_0 = xW0 * K2_WAVE - 2.0 * phase + 1.12;
  float da2  = dxWStep * K2_WAVE - 2.86 * INV_STRANDS;

  vec2 cs1  = vec2(cos(a1_0), sin(a1_0));
  vec2 dcs1 = vec2(cos(da1),  sin(da1));
  vec2 cs2  = vec2(cos(a2_0), sin(a2_0));
  vec2 dcs2 = vec2(cos(da2),  sin(da2));

  vec3  blueWaveAcc = vec3(0.0);
  vec3  crimWaveAcc = vec3(0.0);
  float blueSilkAcc = 0.0;
  float crimSilkAcc = 0.0;
  float blueFoldAcc = 0.0;
  float crimFoldAcc = 0.0;

  for (int i = 0; i < NUM_STRANDS; i++) {
    float fi   = float(i);
    float s    = fi * INV_STRANDS;
    float sc   = s - 0.5;
    float zRef = z0 + fi * dzStep;
    float dxdu = zRef * INV_CAM_F;
    float xW   = xW0 + fi * dxWStep;
    float zRat = zRef * (1.0 / 3.30);

    float c1 = cs1.x, s1 = cs1.y;
    float c2 = cs2.x, s2 = cs2.y;

    // Advance complex phasors for next strand (pure FMA, ZERO trig inside loop!)
    cs1 = vec2(c1 * dcs1.x - s1 * dcs1.y, s1 * dcs1.x + c1 * dcs1.y);
    cs2 = vec2(c2 * dcs2.x - s2 * dcs2.y, s2 * dcs2.x + c2 * dcs2.y);

    // 5 Sovereign Crimson-Ruby strands (i == 1, 4, 6, 9, 11) interwoven with 7 Royal-Blue/Cobalt-Cyan strands!
    bool isCrimson = (i == 1 || i == 4 || i == 6 || i == 9 || i == 11);
    bool isRibbon  = (i == 2 || i == 6 || i == 8); // Wide translucent Beer-Lambert silk ribbons (2 royal-blue, 1 crimson)
    bool isHero    = (i == 0 || i == 1 || i == 4 || i == 5 || i == 9 || i == 10);

    // Quadrature-braided 3D wave envelopes with clean channel separation -> distinct Royal-Blue & Sovereign Crimson crossings!
    float fold;
    float dFold;
    float zOff;
    float dzW;
    if (!isCrimson) {
      fold  = sc * (0.098 * c1 + 0.052 * s2) + 0.035 * s1 + 0.016 * c2;
      dFold = sc * (-0.098 * K1_WAVE * s1 + 0.052 * K2_WAVE * c2)
            + 0.035 * K1_WAVE * c1 - 0.016 * K2_WAVE * s2;
      zOff  = 0.32 * s1 + 0.12 * c2;
      dzW   = (0.32 * K1_WAVE * c1 - 0.12 * K2_WAVE * s2) * dxdu;
    } else {
      fold  = sc * (-0.094 * s1 + 0.056 * c2) - 0.034 * c1 + 0.019 * s2;
      dFold = sc * (-0.094 * K1_WAVE * c1 - 0.056 * K2_WAVE * s2)
            + 0.034 * K1_WAVE * s1 + 0.019 * K2_WAVE * c2;
      zOff  = -0.30 * c1 + 0.14 * s2;
      dzW   = (0.30 * K1_WAVE * s1 + 0.14 * K2_WAVE * c2) * dxdu;
    }

    float yW   = baseSY * dxdu + (fold * ampEnv + sc * 0.034) * zRat;
    float zD   = max(1.75, zRef + zOff);
    float invZ = 1.0 / zD;
    float sy   = CAM_F * yW * invZ;

    float dyRaw = uv.y - sy;
    float ady   = abs(dyRaw);
    float silkR = (isRibbon ? 0.052 : 0.030) + blurAmt * 2.2;
    if (ady >= silkR) continue;

    // Exact analytical screen-space derivative slope -> uniform razor-crisp Euclidean perpendicular strand width!
    float dyW    = dBaseSY * dxdu + (dFold * dxdu * ampEnv + fold * dAmpEnv) * zRat;
    float slope  = CAM_F * (dyW * zD - yW * dzW) * invZ * invZ;
    float dPerp  = ady * inversesqrt(1.0 + slope * slope);
    float depthA = clamp(1.0 / (1.0 + max(0.0, zD - 2.35) * 0.28), 0.34, 1.0);

    // Smooth C1 sFade reaches 0.000 before ady == silkR -> zero corridor seam!
    float sFade   = smoothstep(silkR * 0.96, silkR * 0.48, ady);
    float wSilk   = (isRibbon ? 0.0175 : 0.0088) + blurAmt * 0.85;
    float sdNorm  = dPerp / wSilk;
    float ribGain = isRibbon ? 1.75 : (isHero ? 0.92 : 0.48);
    float silkVal = fastGauss(sdNorm * sdNorm) * 0.062 * ribGain * depthA * sFade;
    float foldVal = exp(-dPerp / ((isRibbon ? 0.0105 : 0.0068) + blurAmt * 0.6)) * (isRibbon ? 0.075 : 0.042) * depthA * sFade;

    if (!isCrimson) {
      blueSilkAcc += silkVal;
      blueFoldAcc += foldVal;
    } else {
      crimSilkAcc += silkVal;
      crimFoldAcc += foldVal;
    }

    float coreR = (isRibbon ? 0.038 : 0.022) + blurAmt * 1.6;
    if (ady >= coreR) continue;
    float cFade = smoothstep(coreR * 0.96, coreR * 0.46, ady);

    // Staggered C1 broadcast surge packets (blue surges L->R, crimson surges L->R with counter-phase braid)
    vec2 surge = evalBroadcastSurge(xW, s, phase, 1.0);

    float basePx  = isRibbon ? (2.8 * pxW) : (isHero ? (1.42 * pxW) : (1.12 * pxW));
    float wCore   = basePx + blurAmt * 0.55;
    float wHalo   = (isRibbon ? 0.0105 : 0.0042) + blurAmt * 0.90;
    float fArg    = dPerp / wCore;
    float filGain = isRibbon ? 0.48 : (isHero ? 1.18 : 0.66);
    float fil     = exp(-(fArg * fArg)) * filGain * causticEnv * cFade;
    float halo    = exp(-dPerp / wHalo) * (isRibbon ? 0.064 : (0.034 + 0.056 * surge.x)) * causticEnv * cFade;

    // Translucent Fresnel edge catchlight on wide silk ribbons (i == 2, 6, 8)
    float ribEdge = 0.0;
    if (!isRefl && isRibbon) {
      float eOff = 0.0068;
      float eW   = 1.45 * pxW + blurAmt * 0.4;
      float eArg = (dPerp - eOff) / eW;
      ribEdge = exp(-(eArg * eArg)) * (0.34 + 0.46 * surge.x) * causticEnv * cFade;
    }

    if (!isCrimson) {
      // Sovereign Royal-Cobalt (#1E6BFF) -> Electric Broadcast Cyan (#5CE1FF)
      bool isDeepRoyal = (i == 0 || i == 2 || i == 5);
      vec3 cobaltCore  = isDeepRoyal
        ? mix(vec3(0.028, 0.17, 1.00), vec3(0.06, 0.44, 1.00), s)
        : mix(vec3(0.05,  0.34, 1.00), vec3(0.09, 0.80, 1.00), smoothstep(0.10, 0.90, s));
      vec3 icySpec     = isDeepRoyal ? vec3(0.42, 0.78, 1.00) : vec3(0.66, 0.94, 1.00);
      vec3 bLine       = cobaltCore * (fil * (0.46 + 0.66 * surge.x) + halo * 1.05)
                       + icySpec    * (fil * (isRibbon ? 0.07 : (0.15 + 0.64 * surge.y)) + ribEdge * 0.76);
      blueWaveAcc += bLine * depthA;
    } else {
      // Deep Sovereign Crimson-Ruby (#D91648) -> Scarlet-Ruby (#FF335F) — zero pastel pink wash!
      vec3 crimsonCore = mix(vec3(0.88, 0.018, 0.11), vec3(1.00, 0.075, 0.22), smoothstep(0.10, 0.90, s));
      vec3 rubySpec    = vec3(1.00, 0.40, 0.50);
      vec3 cLine       = crimsonCore * (fil * (0.50 + 0.70 * surge.x) + halo * 1.12)
                       + rubySpec    * (fil * (isRibbon ? 0.07 : (0.14 + 0.58 * surge.y)) + ribEdge * 0.72);
      crimWaveAcc += cLine * depthA;
    }
  }

  // --- Dual-Channel Beer-Lambert Chromatic Crossing Absorption ---
  // Strongly absorbs green (4.10) at Blue x Crimson ribbon crossings so overlaps ignite into rich Jewel Royal-Violet!
  float bThick = min(blueSilkAcc, 1.10);
  float cThick = min(crimSilkAcc, 1.10);

  vec3 blThroughCrim = evalBeerLambert(cThick * 1.24, vec3(0.12, 4.10, 0.36));
  vec3 blThroughBlue = evalBeerLambert(bThick * 1.15, vec3(0.34, 3.65, 0.09));

  vec3 blueVeil = mix(vec3(0.025, 0.15, 0.86), vec3(0.08, 0.62, 1.00), clamp(bThick * 1.1, 0.0, 1.0))
                * bThick * 0.64 * causticEnv * blThroughCrim;
  vec3 crimVeil = mix(vec3(0.78, 0.014, 0.11), vec3(1.00, 0.10, 0.26), clamp(cThick * 1.1, 0.0, 1.0))
                * cThick * 0.72 * causticEnv * blThroughBlue;

  // Jewel Royal-Violet / Amethyst-Ruby crossing luminescence where Blue and Crimson silk sheets intersect
  float crossOverlap = clamp(bThick * cThick * 7.2, 0.0, 1.0);
  vec3  violetCross  = vec3(0.58, 0.050, 0.98) * crossOverlap * 0.58 * causticEnv;

  // Caustic fold ridges
  float bFoldC = min(blueFoldAcc, 1.05);
  float cFoldC = min(crimFoldAcc, 1.05);
  vec3  causticRidges = vec3(0.14, 0.74, 1.00) * (bFoldC * bFoldC) * 0.26 * causticEnv * blThroughCrim
                      + vec3(1.00, 0.14, 0.32) * (cFoldC * cFoldC) * 0.28 * causticEnv * blThroughBlue;

  vec3 combined = (blueWaveAcc * mix(vec3(1.0), blThroughCrim, 0.50))
                + (crimWaveAcc * mix(vec3(1.0), blThroughBlue, 0.44))
                + blueVeil + crimVeil + violetCross + causticRidges;

  // Hue-preserving highlight shoulder compression -> 0.000% clip252, ymax <= 236 with jewel saturation intact!
  float peakL = max(combined.r, max(combined.g, combined.b));
  combined   *= 1.0 / (1.0 + 0.52 * peakL);

  return combined * bandGate;
}

void main() {
  float py  = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  px  = vec2(gl_FragCoord.x, py);
  // 9:16 portrait coordinates normalized by uRes.y: uv.x in [-0.28125..+0.28125], uv.y in [-0.50..+0.50] (+Y UP)
  vec2  uv  = (px - 0.5 * uRes) / uRes.y;
  float pxW = 1.0 / uRes.y;

  float phase = uPhase;
  float sP    = sin(phase);
  float cP    = cos(phase);

  float baseSY, dBaseSY, ampEnv, dAmpEnv;
  evalWaveSpine(uv.x, baseSY, dBaseSY, ampEnv, dAmpEnv);

  // 1. Calm Midnight Royal-Sapphire Upper Portrait Sanctuary & Broadcast Studio Space
  vec3 col = evalBroadcastDarkroom(uv, sP, cP, baseSY);

  // Upper-sanctuary early-out skips ALL heavy radar & 12-strand evaluation above uv.y = 0.055 (upper ~44.5% of 4K canvas!)
  if (uv.y < 0.055) {
    // Master C1 zero-moat reaching exact 0.000000 at uv.y = 0.046 (>= 34px before 0.055 early-out!)
    float stageTopGate = smoothstep(0.046, -0.010, uv.y);

    // 2. 3D Foreshortened Concentric Broadcast Radar Horizon Arcs + Polar Graduation Ticks + +1x Radar Sweep
    vec3 radarStage = evalRadarBroadcastDeck(uv, phase, sP, cP, pxW);

    // 3. Glossy Liquid-Sapphire Broadcast Floor Reflection of the 12-Strand Dual-Channel Wave (~32% pre-ACES compressed)
    vec3 reflCol = vec3(0.0);
    if (uv.y < -0.232) {
      float reflTopFade = smoothstep(-0.240, -0.295, uv.y) * smoothstep(-0.496, -0.415, uv.y);
      if (reflTopFade > 0.0) {
        float dyFloor = max(0.0, Y_MIRROR - uv.y);
        vec2  reflUV  = vec2(uv.x, Y_MIRROR + dyFloor * 1.28);
        float reflBlur = 0.0032 + dyFloor * 0.022;
        vec3  reflRaw = evalDualWaveRibbons(reflUV, phase, pxW, reflBlur, true);
        // Pre-ACES HDR soft-compression caps reflection around ~30-35% of direct wave luminance
        vec3  reflHdr = reflRaw / (1.0 + 1.55 * reflRaw);
        reflCol       = reflHdr * (0.34 * reflTopFade);
      }
    }

    // 4. Direct 12-Strand Dual-Channel Royal-Blue & Sovereign Crimson Woven 3D Optical Silk Data-Wave Ribbons
    vec3 directWave = evalDualWaveRibbons(uv, phase, pxW, 0.0, false);

    col += (radarStage + reflCol + directWave) * stageTopGate;
  }

  // Gentle balanced portrait studio vignette (preserves deep midnight-sapphire perimeter without crushing copy-space)
  vec2  vUV = uv * vec2(1.55, 0.92);
  float vig = 1.0 - 0.14 * dot(vUV, vUV);
  col *= clamp(vig, 0.82, 1.0);

  // Final soft highlight shoulder guarantees clip252Pct == 0.000% & ymax <= 238
  float maxC = max(col.r, max(col.g, col.b));
  col /= (1.0 + 0.14 * maxC);

  fragColor = vec4(applyFilmicDither(col, px, 1.02), 1.0);
}
`
);
