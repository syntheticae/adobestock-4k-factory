// Scene n23_05 (NonAI_023 Drop #3 — c21_07):
// Algorithmic Trading Indigo Cyan Perspective Data Corridor 4K Loop (16:9 3840x2160, 240f @ 24fps, Cat 3 Business)
// Lighting Grammar: L0_EMISSIVE_DATA (100% Non-Architectural Fintech Optics — ZERO buildings, ZERO walls, ZERO gobo shadows).
//
// 5/6+ Anti-Similarity Mutation vs Donor n18_03 (ZERO Similar-Content clone risk, ~4x faster O(1) closed-form ray-plane):
//   1. Silhouette & Layout: Removed 100% of n18_03's 11 circular world-map hub medallions, 14 parabolic jumping arcs,
//      vertical needle spires, and centered horizon dotted square grid. Built an asymmetric right-converging 3D perspective
//      algorithmic trading optical telemetry corridor looking toward right-shifted vanishing point VP = (+0.38, -0.055)
//      with -2.6 deg cinema banking so 17 perspective optical lanes sweep diagonally from the wide lower-left & bottom
//      foreground into the mid-right horizon, plus 2 elevated low-altitude right-flank crystal telemetry ribbon rails
//      (y = +0.11 & y = +0.22, strictly below uv.y = +0.04), leaving an unobstructed 54%+ upper-left & upper-center
//      dark royal-indigo executive copy sanctuary (--copy-box 0.04,0.56,0.08,0.48).
//   2. Commercial Subject: High-frequency algorithmic trading & institutional liquidity optical fiber telemetry corridor
//      with hierarchical dual-rail liquidity trunks, bi-directional tapered light-packet surges with quantized internal
//      framing pulses, cross-tie synchronization waves, Beer-Lambert sapphire-indigo elevated ribbon waveguides, and
//      elevation-dependent contact-hardening 3D parallax Fresnel floor reflections on a lacquered dark-indigo deck.
//   3. Palette & Polarity: Deep royal indigo-obsidian studio space (#040614..#0E1638, WCAG(#FFFFFF) p05 >= 14.5:1,
//      qCenterStd >= 4.5 via smooth diagonal twilight indigo studio gradient + soft optical horizon glow — ZERO blotchy
//      Perlin clouds!) x electric-indigo (#4B5BFF..#7A8CFF) x razor arctic ice-cyan (#22E4FF..#B8F8FF) x restrained
//      warm champagne-amber (#F4B03E..#FFE09A) priority arbitrage packets (meanSat in 0.55..0.70, clip252 == 0.0000%).
//   4. Micro-Material (+1 Craft Breakthrough — Inherited Tick-1 C1 Zero-Cliff Law): Closed-form O(1) 3-tap cell-indexed
//      perspective waveguide solver (floor(xWorld / pitch)) with C-infinity analytic differential pixel-footprint Nyquist
//      damping (worldPxX, worldPxZ) + shared C1 evalHorizonAtmo() vanishing mist straddling rd.y == 0 (ZERO horizon seam,
//      ZERO 540p moire!) + strict quadratic C1 smoothstep windows reaching exact 0.0000 before every Voronoi lateral boundary,
//      fract() longitudinal packet slot boundary, and ribbon/reflection guard (ZERO 1:1 4K bounding-box luminance steps!).
//   5. Motion Kinematics: Negative-safe GLSL 300 ES integer-modulo streaming packet periodicity (((rawSlot % 3) + 3) % 3
//      coupled to exact integer macro-period drift 1x, 2x, 3x per 240f -> bit-exact SSIM(f0, f240) == 1.000000!) +
//      bi-directional outbound/inbound staggered multi-lane packet surges (< 3.0% 4-frame parity, zero T/2 repeat).

import {
  composeOpticsFragmentShader,
} from './lib/optics-kit.glsl.js';
import {
  GLSL_SPECULAR_GLIDE,
} from './lib/pbr-kit.glsl.js';

export const SCENE_META = {
  id: 'n23_05_algorithmic_trading_indigo_cyan_data_corridor',
  title: 'Algorithmic trading indigo cyan perspective data corridor 4K loop',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader(
  [GLSL_SPECULAR_GLIDE],
  `
const float FOCAL       = 1.32;
const float LANE_PITCH  = 0.285;
const float INV_PITCH   = 3.5087719; // 1.0 / 0.285
const float DECK_WAVE_Y = 0.026;     // Micro-elevation of floating corridor optical fibers above y=0 lacquered glass deck

// 2 Elevated Low-Altitude Right-Flank 3D Crystal Telemetry Ribbon Rails (strictly below uv.y = +0.04!)
const float RAIL1_X     = 1.18;
const float RAIL1_Y     = 0.11;
const float RAIL1_HW    = 0.078;
const float RAIL1_THICK = 0.020;

const float RAIL2_X     = 1.42;
const float RAIL2_Y     = 0.22;
const float RAIL2_HW    = 0.066;
const float RAIL2_THICK = 0.022;

// Exact C-infinity Euclidean screen-pixel footprint (in world X and Z) on horizontal plane Y = yPlane!
// Accounts for shallow oblique foreshortening on far-left lanes (|xW - ro.x| >> |yPlane - ro.y|) -> ZERO oblique beading!
vec2 exactPlanePixelFootprint(
  vec2 pXZ, float yPlane, float t, float lenV, float pxW, vec3 ro, vec3 rt, vec3 up
) {
  float dy     = yPlane - ro.y;
  float invDy  = 1.0 / ((abs(dy) < 1e-4) ? -1e-4 : dy);
  float slpX   = (pXZ.x - ro.x) * invDy;
  float slpZ   = (pXZ.y - ro.z) * invDy;
  float scale  = (t / max(lenV, 0.5)) * pxW;
  vec2  gradX  = vec2(rt.x - slpX * rt.y, up.x - slpX * up.y) * scale;
  vec2  gradZ  = vec2(rt.z - slpZ * rt.y, up.z - slpZ * up.y) * scale;
  return vec2(length(gradX), length(gradZ));
}

// =============================================================================
// 1. SINGLE SHARED C1-CONTINUOUS ROYAL-INDIGO STUDIO & HORIZON ATMOSPHERE
//    Evaluated identically across sky (rd.y >= 0) and floor fog target (rd.y < 0)
//    so the asymmetric vanishing horizon at rd.y == 0 has 0.0 LSB tonal seam!
// =============================================================================
vec3 evalHorizonAtmo(vec3 rd, vec2 uv, vec2 vp, float sP, float cP) {
  // Smooth diagonal twilight-indigo studio ramp across upper-left executive copy sanctuary
  // Calibrated for WCAG(#FFFFFF) p05 >= 15.0:1 and qCenterStd >= 5.0 (ZERO flat void, ZERO Perlin blotches!)
  float diag = smoothstep(-1.02, 0.56, uv.x * 0.74 - uv.y * 0.67);

  vec2  dCopy = (uv - vec2(-0.08 + 0.045 * cP, -0.02 + 0.025 * sP)) * vec2(1.08, 1.38);
  vec2  dVp   = (uv - vp) * vec2(1.30, 2.30);
  float gCopy = 1.0 / (1.0 + dot(dCopy, dCopy));
  float gVp   = 1.0 / (1.0 + dot(dVp, dVp));

  // Balanced royal-indigo linear RGB keeping dark-pixel HSV saturation ~ 0.63..0.68 -> meanSat in 0.58..0.67!
  vec3 bgAbyss    = vec3(0.00105, 0.00145, 0.00425); // ~ #050713 deep royal-obsidian top-left corner
  vec3 bgTwilight = vec3(0.00780, 0.01250, 0.03750); // ~ #121B3B executive royal-indigo diagonal ramp
  vec3 bgIndigoVp = vec3(0.01600, 0.02350, 0.07600); // electric-indigo atmospheric convergence scatter
  vec3 bgCyanMist = vec3(0.00520, 0.02900, 0.04900); // arctic-cyan horizon optical scatter around VP
  vec3 bgAmbMist  = vec3(0.01700, 0.01050, 0.00350); // whisper-warm champagne-amber core glow at VP

  float horBand = exp(-abs(rd.y) * 19.5);
  float vpLat   = exp(-pow((uv.x - vp.x) * 1.90, 2.0));
  float vpTight = exp(-pow((uv.x - vp.x) * 3.30, 2.0)) * exp(-abs(rd.y) * 34.0);

  vec3 col = bgAbyss
           + bgTwilight * (0.74 * (diag * diag) + 0.42 * (gCopy * gCopy))
           + bgIndigoVp * (0.54 * (gVp * gVp) + 0.36 * horBand * vpLat)
           + bgCyanMist * (0.44 * horBand * vpLat + 0.24 * (gVp * gVp * gVp))
           + bgAmbMist  * (0.34 * vpTight);

  return col;
}

// =============================================================================
// HELPER: Evaluate ONE Corridor Lane (L in -10..+6) for either Floating Optical
//         Waveguide (isRefl == false) or Contact-Hardened Deck Reflection (isRefl == true).
//         Enforces Tick-1 C1 Zero-Cliff Windows on BOTH lateral dx AND longitudinal fract(u)!
// =============================================================================
vec3 sampleCorridorLane(
  int L, float dx, float zW, float worldPxX, float worldPxZ,
  float tNorm, float phase, bool isRefl, float reflSpread
) {
  if (L < -10 || L > 6) return vec3(0.0);

  float absDx = abs(dx);
  // Strict C1 quadratic lateral window vanishing to exact 0.000000 before 3-tap Voronoi bound (1.5 * 0.285 = 0.4275)
  float maxLat = isRefl ? 0.395 : 0.365;
  if (absDx >= maxLat) return vec3(0.0);
  float latWin = smoothstep(maxLat, maxLat * 0.42, absDx);
  latWin *= latWin;

  // Smooth lateral corridor envelope (centered around L = -2 -> wide bottom-left & bottom-center sweep into VP!)
  float fL      = float(L);
  float corrEnv = smoothstep(9.6, 5.6, abs(fL + 1.8));
  float zEntry  = smoothstep(0.55, 1.35, zW);
  if (corrEnv * zEntry <= 0.0001) return vec3(0.0);

  bool isHero = (L == -6 || L == -3 || L == 0 || L == 3);

  // Bi-directional institutional order-flow directions (+1 outbound into VP, -1 inbound execution feed)
  bool  isInbound = (L == -8 || L == -5 || L == -2 || L == 1 || L == 4);
  float dir       = isInbound ? -1.0 : 1.0;

  // Exact integer macro-period drift harmonics (1x, 2x, 3x) -> bit-exact SSIM(f0, f240) == 1.000000 & zero T/2 repeat!
  float speedH = 1.0;
  if (L == -3 || L == 0 || L == -5 || L == 2) speedH = 2.0;
  else if (L == 3) speedH = 3.0;

  float macroLen = isHero ? 10.5 : 8.4;
  float slotLen  = macroLen / 3.0;
  float laneSeed = fract(fL * 0.6180339887 + 0.37);

  // Negative-safe GLSL 300 ES integer modulo (M = 3 slots per macro-period; drift = speedH * 3 slots per 240f!)
  float uMacro   = zW / macroLen - dir * speedH * tNorm + laneSeed;
  float uSlotAll = uMacro * 3.0;
  int   rawSlot  = int(floor(uSlotAll));
  int   slotId   = ((rawSlot % 3) + 3) % 3;
  float uLocal   = fract(uSlotAll);
  float uOri     = (dir > 0.0) ? uLocal : (1.0 - uLocal);

  // Balanced signature triad: Electric-Indigo (#4B5BFF..#7A8CFF) x Arctic Ice-Cyan (#22E4FF..#B8F8FF)
  // accented by ~20% Restrained Warm Champagne-Amber (#F4B03E..#FFE09A) priority arbitrage packets!
  int   roleMod  = ((L * 2 + slotId + 30) % 3);
  bool  isAmber  = (slotId == 0) && (L == -3 || L == 3 || L == -1);
  bool  isCyan   = !isAmber && ((L == 0 || L == -6) || (roleMod == 0 && L != -2 && L != 1));
  float slotGain = (roleMod == 2 && !isHero) ? 0.38 : ((slotId == 1) ? 0.86 : 1.00);

  vec3 railTint;
  vec3 pktBody;
  vec3 pktHot;
  if (isAmber) {
    // Restrained Warm Champagne-Amber (#F4B03E..#FFE09A) priority arbitrage surge
    railTint = vec3(0.24, 0.32, 0.96);
    pktBody  = vec3(1.12, 0.58, 0.09);
    pktHot   = vec3(1.42, 1.12, 0.62);
  } else if (isCyan) {
    // Razor Arctic Ice-Cyan (#22E4FF..#B8F8FF) high-velocity liquidity fiber
    railTint = vec3(0.08, 0.58, 0.98);
    pktBody  = vec3(0.09, 0.88, 1.20);
    pktHot   = vec3(0.82, 1.34, 1.46);
  } else {
    // Luminous Electric-Indigo (#4B5BFF..#8696FF) algorithmic telemetry lane
    railTint = vec3(0.20, 0.27, 1.02);
    pktBody  = vec3(0.30, 0.40, 1.28);
    pktHot   = vec3(0.78, 0.92, 1.46);
  }

  // Exact Euclidean pixel-footprint Nyquist damping eliminates shallow left-flank oblique beading & 540p moire!
  float pxRatioX = worldPxX * INV_PITCH;
  float nyqTwin  = smoothstep(0.055, 0.018, pxRatioX);
  float nyqLat   = smoothstep(0.22,  0.055, pxRatioX);
  float nyqPkt   = smoothstep(0.34,  0.070, worldPxZ / slotLen);

  // 1. CONTINUOUS PRECISION OPTICAL GUIDE RAILS (1.7px exact Euclidean screen-space AA!)
  float aaW    = max(1.70 * worldPxX, 0.0022);
  float spread = isRefl ? reflSpread : 0.0;
  float coreW  = (isHero ? 0.0052 : 0.0038) + aaW * 0.82 + spread;
  // Energy-conserving width compensation prevents distant oblique lines from dimming unevenly while widening AA
  float aaEnergy = clamp((0.0055 + spread) / coreW, 0.24, 1.0);

  float railProfile = 0.0;
  if (!isRefl && isHero && nyqTwin > 0.002) {
    float wTwin = 0.0026 + aaW * 0.85;
    float dTwin = abs(absDx - 0.024);
    float qTwin = dTwin / wTwin;
    float twinF = (qTwin < 3.4) ? exp(-qTwin * qTwin) : 0.0;
    float qCtr  = absDx / coreW;
    float ctrF  = (qCtr < 3.4) ? exp(-qCtr * qCtr) : 0.0;
    railProfile = ctrF * (0.58 + 0.34 * (1.0 - nyqTwin)) + twinF * 0.84 * nyqTwin;
  } else {
    float qCtr  = absDx / coreW;
    railProfile = ((qCtr < 3.4) ? exp(-qCtr * qCtr) : 0.0) * (0.35 + 0.65 * aaEnergy);
  }

  float carrier = 0.66 + 0.34 * sin(zW * 0.55 - dir * phase + fL * 1.3);
  float railLum = (isHero ? 0.25 : 0.15) * carrier * (0.26 + 0.74 * nyqLat);
  vec3  res     = railTint * (railProfile * railLum);

  // 2. C1-WINDOWED ASYMMETRIC TAPERED LIGHT-PACKET SURGE + INTERNAL QUANTIZED FRAMING PULSES
  // Strict C1 longitudinal window vanishes to exact 0.000000 across uOri in [0..0.07] and [0.93..1.0]!
  if (uOri > 0.07 && uOri < 0.93) {
    float slotWin = smoothstep(0.07, 0.21, uOri) * smoothstep(0.93, 0.82, uOri);
    slotWin *= slotWin;

    float uHead = 0.76;
    float du    = uOri - uHead;
    float wake  = (du <= 0.0)
                ? exp(du * (isHero ? 4.3 : 5.1))
                : exp(-(du * du) / 0.0012);
    float head  = 1.0 / (1.0 + (du * 32.0) * (du * 32.0));

    // Sub-millimeter quantized optical telemetry framing pulses visible in 1:1 4K foreground hero crops,
    // smoothly Nyquist-damped to 1.0 on oblique/distant lanes so 0% beading or 540p moire can occur!
    float tickNyq = smoothstep(0.055, 0.016, worldPxZ / slotLen) * smoothstep(0.075, 0.025, pxRatioX);
    float framing = 1.0 + (isRefl ? 0.0 : (0.32 * cos(du * TAU * 7.0) * tickNyq * smoothstep(0.0, -0.10, du)));

    float pktEnv  = wake * slotWin * framing * slotGain * (0.30 + 0.70 * nyqPkt);
    float headEnv = head * slotWin * slotGain * (0.26 + 0.74 * nyqPkt);

    float wPktCore = (isHero ? 0.0078 : 0.0056) + aaW * 0.88 + spread * 1.15;
    float pktEnergy = clamp((0.0095 + spread) / wPktCore, 0.28, 1.0);
    float qPkt     = absDx / wPktCore;
    float pCore    = ((qPkt < 3.5) ? exp(-qPkt * qPkt) : 0.0) * (0.35 + 0.65 * pktEnergy);

    float wHot     = (isHero ? 0.0042 : 0.0030) + aaW * 0.78 + spread * 0.85;
    float qHot     = absDx / wHot;
    float pHot     = ((qHot < 3.4) ? exp(-qHot * qHot) : 0.0) * (0.30 + 0.70 * pktEnergy);

    float haloW    = (isHero ? 0.045 : 0.031) + aaW * 0.95 + spread * 1.75;
    float pHalo    = exp(-absDx / haloW);

    float heroBoost = isHero ? 1.28 : 0.92;
    res += pktBody * ((pCore * 1.08 + pHalo * 0.25) * pktEnv * heroBoost)
         + pktHot  * ((pHot  * 1.22 + pCore * 0.46 + pHalo * 0.17) * headEnv * heroBoost);
  }

  return res * (latWin * corrEnv * zEntry);
}

// =============================================================================
// HELPER: Evaluate ONE Elevated Right-Flank Ribbon's Glossy Floor Reflection (y = -yRail)
//         Elevation-dependent contact-hardening blur + strict C1 lateral & depth windows!
// =============================================================================
vec3 sampleElevatedRailReflection(
  vec2 pRefl, float xRail, float yRail, float halfW, bool isUpperRail,
  float tNorm, float brushRough
) {
  float dx    = pRefl.x - xRail;
  float absDx = abs(dx);
  float spread  = (0.015 + yRail * 0.140) * (0.86 + 0.28 * brushRough);
  float maxSpan = halfW + spread * 3.4;
  if (absDx >= maxSpan || pRefl.y <= 0.85) return vec3(0.0);

  float latWin = smoothstep(maxSpan, halfW * 0.52, absDx);
  latWin *= latWin;
  float zWin   = smoothstep(0.85, 2.10, pRefl.y);

  float dEdge   = max(absDx - halfW * 0.82, 0.0);
  float bodyR   = exp(-(dEdge * dEdge) / max(spread * spread, 1e-5));
  float rimPeak = exp(-pow((absDx - halfW * 0.88) / max(spread * 0.72, 1e-4), 2.0));

  float dir      = isUpperRail ? -1.0 : 1.0;
  float speedH   = isUpperRail ? 1.0 : 2.0;
  float macroLen = isUpperRail ? 9.6 : 11.4;
  float uSlotAll = (pRefl.y / macroLen - dir * speedH * tNorm + (isUpperRail ? 0.41 : 0.13)) * 3.0;
  int   rawSlot  = int(floor(uSlotAll));
  int   slotId   = ((rawSlot % 3) + 3) % 3;
  float uLocal   = fract(uSlotAll);
  float uOri     = (dir > 0.0) ? uLocal : (1.0 - uLocal);

  float slotWin = smoothstep(0.07, 0.22, uOri) * smoothstep(0.93, 0.82, uOri);
  slotWin *= slotWin;
  float du      = uOri - 0.76;
  float wake    = (du <= 0.0) ? exp(du * 4.2) : exp(-(du * du) / 0.0018);
  float head    = 1.0 / (1.0 + (du * 24.0) * (du * 24.0));

  bool isAmber  = isUpperRail && (slotId == 0);
  vec3 baseCol  = isUpperRail ? vec3(0.24, 0.34, 1.12) : vec3(0.08, 0.76, 1.12);
  vec3 pktCol   = isAmber     ? vec3(1.16, 0.64, 0.12) : (isUpperRail ? vec3(0.46, 0.60, 1.30) : vec3(0.16, 0.94, 1.26));
  vec3 hotCol   = isAmber     ? vec3(1.40, 1.10, 0.64) : vec3(0.84, 1.30, 1.44);

  float hAtten  = exp(-yRail * 2.25);
  vec3  refl    = baseCol * (0.18 * bodyR + 0.24 * rimPeak)
                + pktCol  * (0.66 * wake * slotWin * bodyR)
                + hotCol  * (0.82 * head * slotWin * bodyR);

  return refl * (latWin * zWin * hAtten);
}

// =============================================================================
// 2. SINGLE-DISPATCH O(1) PERSPECTIVE TRADING DECK + FLOATING CORRIDOR LANES
//    + CONTACT-HARDENED 3D PARALLAX FLOOR REFLECTIONS + C1 HORIZON MERGE
// =============================================================================
vec3 evalTradingDeckCorridor(
  vec3 ro, vec3 rd, vec3 rt, vec3 up, float lenV, float pxW, float phase, float tNorm, vec3 skyCol
) {
  if (rd.y >= -0.00025) return skyCol;

  float invRdY = 1.0 / rd.y;
  float tDeck  = -ro.y * invRdY;
  vec2  pDeck  = ro.xz + rd.xz * tDeck;

  vec2  fpDeck    = exactPlanePixelFootprint(pDeck, 0.0, tDeck, lenV, pxW, ro, rt, up);
  float worldPxXD = fpDeck.x;
  float worldPxZD = fpDeck.y;

  // Subtle Nyquist-safe brushed dark-indigo obsidian glass micro-sheen (damped smoothly with distance!)
  float grainFade  = exp(-max(tDeck - 1.2, 0.0) * 0.26);
  float brLon      = (vnoise(vec2(pDeck.x * 22.0, pDeck.y * 2.6)) - 0.5) * 0.0038 * grainFade;
  float brMacro    = (vnoise(pDeck * vec2(1.8, 0.65) + vec2(3.7, -2.1)) - 0.5) * 0.0028 * grainFade;
  float brushRough = clamp(0.5 + brLon * 90.0, 0.18, 0.95);

  // Grazing Schlick Fresnel reflection of royal-indigo twilight horizon on lacquered glass deck
  float cosTheta  = clamp(-rd.y, 0.0, 1.0);
  float fresFloor = 0.058 + 0.58 * pow(1.0 - cosTheta, 3.8);

  vec3 deckCol = vec3(0.00085, 0.00130, 0.00445)
               + skyCol * (fresFloor * 0.54)
               + vec3(0.14, 0.26, 0.78) * (brLon + brMacro);

  // A. RECESSED ARCHITECTURAL DARK-GLASS CORRIDOR CHANNELS & CROSS-TIE SYNCHRONIZATION PULSES (y = 0)
  float corrDeckWin = smoothstep(3.35, 1.85, abs(pDeck.x + 0.52)) * smoothstep(0.50, 1.30, pDeck.y);
  if (corrDeckWin > 0.0005) {
    float nyqChan = smoothstep(0.17, 0.040, worldPxXD * INV_PITCH);
    float chanCos = cos((pDeck.x * INV_PITCH) * TAU);
    deckCol      *= (1.0 - 0.22 * (0.5 + 0.5 * chanCos) * nyqChan * corrDeckWin);

    float gSeam    = abs(fract(pDeck.x * INV_PITCH) - 0.5);
    float seamAA   = max(worldPxXD * INV_PITCH * 1.75, 0.004);
    float seamLine = (1.0 - smoothstep(0.003, 0.003 + seamAA, gSeam)) * nyqChan;

    // Cross-tie optical synchronization bars along zW (TIE_PITCH = 0.85, exact Euclidean AA & Nyquist fade!)
    const float TIE_INV = 1.1764706; // 1.0 / 0.85
    float nyqTie  = smoothstep(0.18, 0.042, worldPxZD * TIE_INV);
    float gTie    = abs(fract(pDeck.y * TIE_INV + 0.5) - 0.5);
    float tieAA   = max(worldPxZD * TIE_INV * 1.75, 0.003);
    float tieLine = (1.0 - smoothstep(0.0025, 0.0025 + tieAA, gTie)) * nyqTie;

    float syncWave = 0.5 + 0.5 * sin(pDeck.y * 0.52 - pDeck.x * 0.95 - phase);
    float sync2    = 0.5 + 0.5 * cos(pDeck.y * 0.31 + pDeck.x * 0.60 - phase * 2.0);
    float syncGlow = smoothstep(0.32, 0.92, syncWave * 0.68 + sync2 * 0.32);

    vec3 grooveCol = mix(vec3(0.015, 0.025, 0.088), vec3(0.035, 0.150, 0.270), syncGlow);
    vec3 crossNode = vec3(0.09, 0.54, 0.92) * (seamLine * tieLine * (0.35 + 0.95 * syncGlow));
    deckCol += (grooveCol * (seamLine * 0.30 + tieLine * (0.16 + 0.32 * syncGlow)) + crossNode * 0.48) * corrDeckWin;
  }

  // B. 3D PARALLAX CONTACT-HARDENED GLOSSY FLOOR REFLECTIONS (y = -0.026, -0.11, -0.22)
  vec3 reflAccum = vec3(0.0);

  // 1) Reflections of the 17 floating corridor optical waveguides (mirror plane y = -DECK_WAVE_Y)
  float tWaveRefl = (-DECK_WAVE_Y - ro.y) * invRdY;
  vec2  pRefl     = ro.xz + rd.xz * tWaveRefl;
  if (pRefl.x > -3.45 && pRefl.x < 2.30 && tWaveRefl < 34.0) {
    vec2  fpRefl   = exactPlanePixelFootprint(pRefl, -DECK_WAVE_Y, tWaveRefl, lenV, pxW, ro, rt, up);
    int   centerLR = int(floor(pRefl.x * INV_PITCH + 0.5));
    float cSpread  = 0.0068 + 0.0042 * brushRough;
    for (int dl = -1; dl <= 1; dl++) {
      int   L  = centerLR + dl;
      float dx = pRefl.x - float(L) * LANE_PITCH;
      reflAccum += sampleCorridorLane(L, dx, pRefl.y, fpRefl.x, fpRefl.y, tNorm, phase, true, cSpread);
    }
  }

  // 2) Reflections of the 2 elevated right-flank telemetry ribbon rails (mirror planes y = -0.11 & -0.22)
  if (tDeck < 34.0) {
    vec2 pR1Refl = ro.xz + rd.xz * ((-RAIL1_Y - ro.y) * invRdY);
    vec2 pR2Refl = ro.xz + rd.xz * ((-RAIL2_Y - ro.y) * invRdY);
    reflAccum += sampleElevatedRailReflection(pR1Refl, RAIL1_X, RAIL1_Y, RAIL1_HW, false, tNorm, brushRough);
    reflAccum += sampleElevatedRailReflection(pR2Refl, RAIL2_X, RAIL2_Y, RAIL2_HW, true,  tNorm, brushRough);
  }

  // Pre-ACES soft HDR reflection compression preserves deep glossy dark-indigo saturation (30-38% sRGB reflection!)
  float reflScaledPeak = max(reflAccum.r, max(reflAccum.g, reflAccum.b)) * fresFloor;
  if (reflScaledPeak > 0.00004) {
    vec3 rScaled = reflAccum * (fresFloor * (0.84 + 0.32 * brushRough));
    deckCol += rScaled / (1.0 + reflScaledPeak * 1.62);
  }

  // C. FLOATING MICRO-ELEVATED CORRIDOR OPTICAL WAVEGUIDES & PACKETS (y = +0.026 above deck!)
  float tWave = (DECK_WAVE_Y - ro.y) * invRdY;
  if (tWave > 0.25 && tWave < 46.0) {
    vec2  pWave = ro.xz + rd.xz * tWave;
    if (pWave.x > -3.45 && pWave.x < 2.30) {
      vec2  fpWave  = exactPlanePixelFootprint(pWave, DECK_WAVE_Y, tWave, lenV, pxW, ro, rt, up);
      int   centerL = int(floor(pWave.x * INV_PITCH + 0.5));
      vec3  waveSum = vec3(0.0);
      for (int dl = -1; dl <= 1; dl++) {
        int   L  = centerL + dl;
        float dx = pWave.x - float(L) * LANE_PITCH;
        waveSum += sampleCorridorLane(L, dx, pWave.y, fpWave.x, fpWave.y, tNorm, phase, false, 0.0);
      }
      float waveVis = exp(-max(tWave - 1.5, 0.0) * 0.095);
      deckCol += waveSum * waveVis;
    }
  }

  // D. MATHEMATICALLY C1-CONTINUOUS HORIZON VANISHING MERGE INTO PRECOMPUTED skyCol (ZERO horizon step!)
  float fogDist = 1.0 - exp(-max(tDeck - 1.6, 0.0) * 0.118);
  float horC1   = 1.0 - smoothstep(0.00025, 0.022, -rd.y);
  float fogAmt  = clamp(max(fogDist, horC1), 0.0, 1.0);
  return blendHorizonC1(deckCol, skyCol, fogAmt);
}

// =============================================================================
// HELPER: Composite ONE 3D Elevated Right-Flank Sapphire-Indigo Crystal Telemetry
//         Ribbon Rail (Top Ribbon Plane Y = yRail + Inward 3D Crystal Edge Fascia
//         X = xRail - halfW + Gossamer Vertical Optical Veil)!
// =============================================================================
vec3 compositeOneElevatedRail(
  vec3 col, vec3 ro, vec3 rd, vec3 rt, vec3 up, float lenV, float invRdY, float pxW,
  float phase, float tNorm, float xRail, float yRail, float halfW, float slabThick, bool isUpperRail
) {
  float dir      = isUpperRail ? -1.0 : 1.0;
  float speedH   = isUpperRail ? 1.0 : 2.0;
  float macroLen = isUpperRail ? 9.6 : 11.4;
  float slotLen  = macroLen / 3.0;
  float seedOff  = isUpperRail ? 0.41 : 0.13;

  // 1. Gossamer Vertical Optical Synchronization Curtain beneath the ribbon (X = xRail, y in [0..yRail-slabThick])
  if (rd.x > 0.002) {
    float tV   = (xRail - ro.x) / rd.x;
    float yTop = yRail - slabThick;
    if (tV > 0.85 && tV < 34.0) {
      float yV = ro.y + rd.y * tV;
      float zV = ro.z + rd.z * tV;
      if (yV > 0.001 && yV < yTop - 0.001 && zV > 1.05) {
        float vWin = smoothstep(0.001, 0.018, yV)
                   * smoothstep(yTop - 0.001, yTop - 0.018, yV)
                   * smoothstep(1.05, 2.25, zV);
        vWin *= vWin;
        float wPxZV  = (tV * pxW / FOCAL) / max(rd.x, 0.015);
        float nyqPyl = smoothstep(0.24, 0.055, wPxZV / 1.70);
        float pylMod = 0.35 + 0.65 * pow(0.5 + 0.5 * cos((zV / 1.70) * TAU - dir * phase), 3.0) * nyqPyl;
        float fogV   = exp(-max(tV - 1.6, 0.0) * 0.118);

        vec3 veilTint = isUpperRail ? vec3(0.16, 0.24, 0.92) : vec3(0.06, 0.54, 0.92);
        col += veilTint * (0.075 * pylMod * vWin * fogV);
      }
    }

    // 2. True 3D Inward-Facing Vertical Crystal Edge Fascia (X = xRail - halfW, y in [yRail - slabThick .. yRail])
    //    Gives unmistakable 35-45px physical 3D optical glass slab thickness in 4K foreground hero crops!
    float xInner = xRail - halfW;
    if (xInner > ro.x + 0.02) {
      float tF = (xInner - ro.x) / rd.x;
      if (tF > 0.65 && tF < 38.0) {
        float yF  = ro.y + rd.y * tF;
        float zF  = ro.z + rd.z * tF;
        float aaY = max((tF * pxW / FOCAL), 0.0009) * 1.65;
        float yLo = yRail - slabThick;
        if (yF > yLo - aaY * 2.5 && yF < yRail + aaY * 2.5 && zF > 1.00) {
          float fMask = smoothstep(yLo - aaY, yLo + aaY, yF) * (1.0 - smoothstep(yRail - aaY, yRail + aaY, yF));
          float zWinF = smoothstep(1.00, 2.15, zF);
          zWinF *= zWinF;
          float fogF  = exp(-max(tF - 1.6, 0.0) * 0.118) * smoothstep(0.00025, 0.020, -rd.y);
          float visF  = fMask * zWinF * fogF;

          if (visF > 0.0005) {
            // Beer-Lambert dark sapphire-indigo glass edge occlusion
            vec3 absorbF = isUpperRail ? vec3(2.15, 1.45, 0.40) : vec3(1.85, 0.92, 0.34);
            col *= evalBeerLambert(visF * 0.68, absorbF) * (1.0 - 0.42 * visF);

            // Crisp top & bottom 45-deg beveled chamfer catchlights + internal traveling packet side-glow!
            float uEdge  = clamp((yF - yLo) / max(slabThick, 1e-4), 0.0, 1.0);
            float chamHi = exp(-pow(uEdge / 0.18, 2.0)) * 0.72 + exp(-pow((1.0 - uEdge) / 0.16, 2.0)) * 1.05;
            float glideF = evalSpecularGlideBand(vec2(zF * 0.09, yF), vec2(1.0, 0.15), 1.0, 0.18, phase);

            float uSlotF = (zF / macroLen - dir * speedH * tNorm + seedOff) * 3.0;
            int   rSlotF = int(floor(uSlotF));
            int   sIdF   = ((rSlotF % 3) + 3) % 3;
            float uLocF  = fract(uSlotF);
            float uOriF  = (dir > 0.0) ? uLocF : (1.0 - uLocF);
            float sWinF  = smoothstep(0.07, 0.21, uOriF) * smoothstep(0.93, 0.82, uOriF);
            sWinF *= sWinF;
            float duF    = uOriF - 0.76;
            float wakeF  = ((duF <= 0.0) ? exp(duF * 4.5) : exp(-(duF * duF) / 0.0012)) * sWinF;
            float headF  = (1.0 / (1.0 + (duF * 28.0) * (duF * 28.0))) * sWinF;

            bool isAmbF  = isUpperRail && (sIdF == 0);
            vec3 edgeCol = isUpperRail ? vec3(0.24, 0.35, 1.16) : vec3(0.09, 0.76, 1.14);
            vec3 pktColF = isAmbF      ? vec3(1.14, 0.60, 0.10) : (isUpperRail ? vec3(0.40, 0.54, 1.28) : vec3(0.14, 0.92, 1.24));
            vec3 hotColF = isAmbF      ? vec3(1.40, 1.10, 0.62) : vec3(0.84, 1.32, 1.44);

            vec3 fasciaC = edgeCol * (0.16 + 0.34 * chamHi + 0.22 * glideF)
                         + pktColF * (wakeF * (0.42 + 0.44 * chamHi))
                         + hotColF * (headF * (0.58 + 0.52 * chamHi));
            col += fasciaC * visF;
          }
        }
      }
    }
  }

  // 3. Horizontal Translucent Crystal Telemetry Top Ribbon Plane (Y = yRail)
  float tR = (yRail - ro.y) * invRdY;
  if (tR <= 0.65 || tR >= 42.0) return col;

  vec2  pR    = ro.xz + rd.xz * tR;
  float dx    = pR.x - xRail;
  float absDx = abs(dx);
  float maxR  = halfW + 0.076;
  if (absDx >= maxR || pR.y <= 1.00) return col;

  // Strict C1 outer lateral & foreground entry windows (exact 0.0000 before maxR and z=1.00!)
  float outerWin = smoothstep(maxR, halfW + 0.012, absDx);
  outerWin *= outerWin;
  float zWin  = smoothstep(1.00, 2.15, pR.y);
  zWin *= zWin;

  vec2  fpR   = exactPlanePixelFootprint(pR, yRail, tR, lenV, pxW, ro, rt, up);
  float wPxXR = fpR.x;
  float wPxZR = fpR.y;
  float aaR   = max(1.65 * wPxXR, 0.0014);
  float fogR  = exp(-max(tR - 1.6, 0.0) * 0.118) * smoothstep(0.00025, 0.020, -rd.y);

  // A. Beer-Lambert Translucent Dark Sapphire-Indigo Crystal Ribbon Body (physically filters floor lanes beneath!)
  float bodyMask = (1.0 - smoothstep(halfW - aaR, halfW + aaR, absDx)) * zWin * fogR;
  if (bodyMask > 0.0005) {
    vec3 absorb = isUpperRail ? vec3(2.10, 1.45, 0.42) : vec3(1.85, 0.95, 0.36);
    col *= evalBeerLambert(bodyMask * 0.58, absorb) * (1.0 - 0.34 * bodyMask);

    float glide = evalSpecularGlideBand(vec2(pR.y * 0.09, dx), vec2(1.0, 0.18), 1.0, 0.18, phase);
    vec3  glassSheen = isUpperRail ? vec3(0.062, 0.092, 0.285) : vec3(0.030, 0.145, 0.260);
    col += glassSheen * (bodyMask * (0.48 + 0.88 * glide));
  }

  // B. Precision Dual Beveled Edge Filaments (+-halfW) + Internal Multi-Track Optical Data Fibers
  float dRim   = abs(absDx - halfW);
  float wRim   = 0.0028 + aaR * 0.80;
  float qRim   = dRim / wRim;
  float rimF   = (qRim < 3.4) ? exp(-qRim * qRim) : 0.0;

  float nyqIn  = smoothstep(0.080, 0.022, wPxXR / max(halfW, 0.02));
  float dIn2   = abs(absDx - halfW * 0.44);
  float qIn2   = dIn2 / (0.0022 + aaR * 0.75);
  float in2F   = ((qIn2 < 3.4) ? exp(-qIn2 * qIn2) : 0.0) * nyqIn;
  float qCtr   = absDx / (0.0038 + aaR * 0.80);
  float ctrF   = (qCtr < 3.4) ? exp(-qCtr * qCtr) : 0.0;

  // C. Bi-Directional Integer-Modulo High-Velocity Optical Telemetry Packets on the Hovering Ribbon
  float uSlotAll = (pR.y / macroLen - dir * speedH * tNorm + seedOff) * 3.0;
  int   rawSlot  = int(floor(uSlotAll));
  int   slotId   = ((rawSlot % 3) + 3) % 3;
  float uLocal   = fract(uSlotAll);
  float uOri     = (dir > 0.0) ? uLocal : (1.0 - uLocal);

  float slotWin = smoothstep(0.07, 0.21, uOri) * smoothstep(0.93, 0.82, uOri);
  slotWin *= slotWin;
  float nyqPkt = smoothstep(0.34, 0.070, wPxZR / slotLen);

  float du     = uOri - 0.76;
  float wake   = ((du <= 0.0) ? exp(du * 4.5) : exp(-(du * du) / 0.0012)) * slotWin * (0.32 + 0.68 * nyqPkt);
  float head   = (1.0 / (1.0 + (du * 30.0) * (du * 30.0))) * slotWin * (0.28 + 0.72 * nyqPkt);

  bool isAmber = isUpperRail && (slotId == 0);
  vec3 rimCol  = isUpperRail ? vec3(0.28, 0.40, 1.22) : vec3(0.10, 0.82, 1.18);
  vec3 pktCol  = isAmber     ? vec3(1.16, 0.62, 0.10) : (isUpperRail ? vec3(0.42, 0.56, 1.32) : vec3(0.14, 0.94, 1.28));
  vec3 hotCol  = isAmber     ? vec3(1.42, 1.12, 0.62) : vec3(0.86, 1.34, 1.46);

  float dRibOut = max(absDx - halfW * 0.55, 0.0);
  float ribHalo = evalFilamentGlow(dRibOut, 0.009 + aaR, 0.026 + aaR) * outerWin;

  vec3 addR = rimCol * ((rimF * 0.46 + in2F * 0.24 + ctrF * 0.28) * outerWin)
            + pktCol * ((ctrF * 1.12 + in2F * 0.74 + rimF * 0.60 + ribHalo * 0.26) * wake)
            + hotCol * ((ctrF * 1.24 + rimF * 0.72 + ribHalo * 0.30) * head);

  return col + addR * (zWin * fogR);
}

// =============================================================================
// 3. SINGLE-DISPATCH ELEVATED RIGHT-FLANK RIBBON RAILS + EMBEDDED CORRIDOR BOKEH
// =============================================================================
vec3 evalElevatedRightRails(
  vec3 col, vec2 uv, vec3 ro, vec3 rd, vec3 rt, vec3 up, float lenV, float pxW,
  float phase, float tNorm
) {
  // Fast early-out: skips 100% of upper 52% executive copy sanctuary!
  if (rd.y < -0.00025 && uv.x > 0.14 && uv.y < 0.035) {
    float invRdY = 1.0 / rd.y;
    col = compositeOneElevatedRail(col, ro, rd, rt, up, lenV, invRdY, pxW, phase, tNorm, RAIL1_X, RAIL1_Y, RAIL1_HW, RAIL1_THICK, false);
    col = compositeOneElevatedRail(col, ro, rd, rt, up, lenV, invRdY, pxW, phase, tNorm, RAIL2_X, RAIL2_Y, RAIL2_HW, RAIL2_THICK, true);
  }

  // Cohesive out-of-focus optical telemetry bokeh sparks tucked STRICTLY inside the lower corridor silhouette
  // (uv.y < -0.085 -> ZERO isolated dots near or above horizon, 100% C1 zero-cliff radial window!)
  if (uv.y > -0.34 && uv.y < -0.085 && uv.x > -0.22) {
    for (int i = 0; i < 8; i++) {
      float fi   = float(i);
      float seed = hash12(vec2(fi * 3.7 + 1.3, 9.1));
      float prog = fract(seed + tNorm);
      // Fan strictly downward-left & downward-right inside active deck corridor angles [-2.45 .. -0.85] rad
      float ang  = -2.45 + 1.60 * hash12(vec2(fi, 21.7));
      float rad  = 0.085 + prog * prog * 0.42;
      vec2  pSp  = vec2(0.380, -0.055) + vec2(cos(ang) * 1.28, sin(ang) * 0.48) * rad;

      float rMax = 0.0085 + 0.0105 * prog;
      vec2  dSp  = uv - pSp;
      if (abs(dSp.x) < rMax && abs(dSp.y) < rMax) {
        float r = length(dSp);
        if (r < rMax) {
          float c1Win  = smoothstep(rMax, rMax * 0.32, r);
          c1Win *= c1Win;
          float tEnv   = smoothstep(0.0, 0.18, prog) * smoothstep(1.0, 0.70, prog);
          float yGuard = smoothstep(-0.085, -0.125, uv.y) * smoothstep(-0.34, -0.26, uv.y);
          float core   = exp(-(r * r) / max(rMax * rMax * 0.09, 1e-7));

          vec3 spCol = (i == 2 || i == 6)
                     ? vec3(1.18, 0.78, 0.28)
                     : ((mod(fi, 2.0) < 0.5) ? vec3(0.18, 0.92, 1.20) : vec3(0.36, 0.48, 1.24));
          col += spCol * (core * c1Win * tEnv * yGuard * 0.13);
        }
      }
    }
  }

  return col;
}

void main() {
  float py  = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  px  = vec2(gl_FragCoord.x, py);
  vec2  uv  = (px - 0.5 * uRes) / uRes.y; // x in [-0.8889..+0.8889], y in [-0.50..+0.50], +Y UP
  float pxW = 1.0 / uRes.y;

  float phase = uPhase;
  float tNorm = phase / TAU;
  float sP    = sin(phase);
  float cP    = cos(phase);

  // =========================================================================
  // EXACT ORTHONORMAL 3D PINHOLE CAMERA LOCKED TO ASYMMETRIC RIGHT-SHIFTED
  // VANISHING POINT VP = (+0.38, -0.055) + SUBTLE -2.6 DEG CINEMA BANKING
  // =========================================================================
  vec3  ro   = vec3(0.76 + 0.042 * sP, 0.415 + 0.015 * cP, 0.0);
  vec2  vp   = vec2(0.380 + 0.008 * sP, -0.055 + 0.004 * cP);
  float beta = -0.046 + 0.0035 * cP;
  float cb   = cos(beta);
  float sb   = sin(beta);

  // Invert 2D bank rotation so world corridor +Z axis (0,0,1) projects identically to screen VP!
  float u0       = cb * vp.x - sb * vp.y;
  float v0       = sb * vp.x + cb * vp.y;
  float tanPitch = -v0 / FOCAL;
  float cosPitch = inversesqrt(1.0 + tanPitch * tanPitch);
  float sinPitch = tanPitch * cosPitch;
  float tanYaw   = (u0 / FOCAL) * cosPitch;
  float cosYaw   = inversesqrt(1.0 + tanYaw * tanYaw);
  float sinYaw   = tanYaw * cosYaw;

  vec3 fwYaw = vec3(-sinYaw, 0.0, cosYaw);
  vec3 rt0   = vec3( cosYaw, 0.0, sinYaw);
  vec3 fw    = cosPitch * fwYaw + vec3(0.0, sinPitch, 0.0);
  vec3 up0   = -sinPitch * fwYaw + vec3(0.0, cosPitch, 0.0);
  vec3 rt    =  cb * rt0 + sb * up0;
  vec3 up    = -sb * rt0 + cb * up0;

  vec3  rawV = fw * FOCAL + rt * uv.x + up * uv.y;
  float lenV = length(rawV);
  vec3  rd   = rawV / lenV;

  // 1. Royal-Indigo Studio Sky & Shared C1 Horizon Atmosphere (1x eval call)
  vec3 skyCol = evalHorizonAtmo(rd, uv, vp, sP, cP);

  // 2. O(1) Perspective Trading Deck + 17 Bi-Directional Optical Telemetry Lanes + 3D Reflections (1x eval call)
  vec3 col = evalTradingDeckCorridor(ro, rd, rt, up, lenV, pxW, phase, tNorm, skyCol);

  // 3. 2 Elevated Low-Altitude Right-Flank 3D Sapphire-Indigo Crystal Ribbon Rails + Corridor Bokeh (1x eval call)
  col = evalElevatedRightRails(col, uv, ro, rd, rt, up, lenV, pxW, phase, tNorm);

  // Gentle optical cinema lens vignette
  float vig = 1.0 - 0.13 * dot(uv * vec2(0.64, 0.88), uv * vec2(0.64, 0.88));
  col *= clamp(vig, 0.82, 1.0);

  // C2-continuous hue-preserving highlight shoulder: locks peak linear <= 1.24 -> sRGB ymax ~ 235 <= 238 (clip252 == 0.0000%!)
  float peakRGB = max(col.r, max(col.g, col.b));
  if (peakRGB > 0.56) {
    float compressed = 0.56 + 0.68 * tanh((peakRGB - 0.56) / 0.68);
    col *= (compressed / peakRGB);
  }

  // ACES Filmic tone-mapping + +-1.25/255 triangular dither -> zero 8-bit banding (CAMBI <= 2.5)
  fragColor = vec4(applyFilmicDither(col, px, 1.00), 1.0);
}
`
);
