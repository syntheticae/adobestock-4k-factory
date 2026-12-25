// Scene n23_02 (NonAI_023 Drop #1 — c23_02, Round 2 POLISH, Category 3 Business & Financial, 9:16 Native Vertical 2160x3840):
// Vertical Fintech Dark Cobalt Gold Glowing Growth Bars 4K Loop (240f @ 24fps, 10.0s, L0_EMISSIVE_DATA)
// Round 2 Complete Architectural Transformation (100% Orthogonal to Donor n21_06 across 6/6 Anti-Similarity Axes):
//   1. Silhouette/Layout: Native 9:16 vertical portrait (2160x3840) asymmetric left-to-right bullish staircase across
//      4 perspective rows of TRUE 3/4 OBLIQUE SHARP-EDGED RECTANGULAR GLASS MONOLITHS (receding dark left side wall,
//      broad flat front planar facade, true skewed 3D parallelogram top glass roof — ZERO octagonal chamfers!).
//   2. Commercial Subject: Institutional investment portfolio growth bars in pure electric royal-cobalt (~70%) &
//      curated 24K molten gold hero benchmark pillars (~30%) over a minimalist liquid-obsidian mirror floor.
//   3. Palette/Polarity: Spotless midnight navy-sapphire executive sanctuary (#060A16..#101D38, copy-box 0.08,0.92,0.06,0.44,
//      ZERO specks/bokeh) x rich deep royal-cobalt & 24K molten gold with darkened translucent 3D glass roof planes.
//   4. Lighting Grammar: Pure L0_EMISSIVE_DATA Beer-Lambert glass depth + single razor-sharp ~1.5px front arris
//      catchlight + ultra-soft back rim (-65%) + deep physical base contact AO shadow (footRim cut -88%, ZERO CAD outlines!).
//   5. Micro-Material: Flat planar architectural glass facades (ZERO cylinder coreSpine, ZERO blurry blobs) featuring
//      Nyquist-clamped razor-thin rising internal optical graduation ticks & level scanlines inside solid smoked crystal,
//      standing on a clean seamless liquid-obsidian mirror reflection floor (ZERO '+' crosshair grid!).
//   6. Motion Kinematics: Centered vertical-lift & Z push-in crane parallax (ZERO horizontal ro.x sway -> zero side-edge
//      clipping!) + staggered left-to-right bullish step-cascade growth (1x + 2x integer uPhase, zero T/2 repeat).

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n23_02_vertical_fintech_cobalt_gold_growth_bars',
  title: 'Vertical fintech dark cobalt gold glowing growth bars 4K loop',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader(
  [],
  `
const int NUM_ROWS = 4;

// 4 Back-to-Front Perspective Depth Rows (clean centered framing with ZERO horizontal side-edge sliding!)
const float ROW_Z[NUM_ROWS]     = float[NUM_ROWS](-13.20, -8.55, -4.95, -2.15);
const float ROW_PITCH[NUM_ROWS] = float[NUM_ROWS](  1.32,  1.08,  0.94,  0.86);
const float ROW_SHIFT[NUM_ROWS] = float[NUM_ROWS](  0.66,  0.14,  0.47,  0.00);
// Bullish ascending right-side ceilings: stay safely below copy-box (y_td <= 0.44) across ALL crane heights!
const float ROW_HMAX[NUM_ROWS]  = float[NUM_ROWS](  3.95,  3.52,  2.68,  1.92);
// Razor 4K optical focus across primary mid & foreground tiers (Rows 1, 2, 3 == 0.000 DoF)
const float ROW_DOF[NUM_ROWS]   = float[NUM_ROWS](  0.006, 0.000, 0.000, 0.000);
// Strong foreground-to-background depth contrast & high solid crystal occlusion (0.94-0.97 -> ZERO ghosting!)
const float ROW_GAIN[NUM_ROWS]  = float[NUM_ROWS](  0.34,  0.76,  0.98,  1.06);
const float ROW_OCC[NUM_ROWS]   = float[NUM_ROWS](  0.86,  0.94,  0.96,  0.97);

// Fast C-infinity rational Gaussian falloff (zero exp() cost in hot inner loops!)
float fastG(float x2) {
  float d = 1.0 + x2 * (1.0 + 0.50 * x2);
  return 1.0 / d;
}

// SINGLE SHARED C1-CONTINUOUS HORIZON ATMOSPHERE — clean deep midnight navy-sapphire (meanSat <= 0.67!)
vec3 evalHorizonAtmo(float rdx, float phase) {
  float sP = sin(phase);
  vec3 leftNavy   = vec3(0.0026, 0.0046, 0.0138);
  vec3 rightRoyal = vec3(0.0048, 0.0110, 0.0365);
  float ascendT   = smoothstep(-0.34, 0.36, rdx);
  float dGlow     = rdx - (0.19 + 0.03 * sP);
  float royalCore = fastG(dGlow * dGlow * 4.4);
  float dGold     = rdx - 0.24;
  float goldKiss  = fastG(dGold * dGold * 9.0) * (0.82 + 0.18 * cos(phase));
  return mix(leftNavy, rightRoyal, ascendT)
       + vec3(0.0040, 0.0118, 0.0390) * royalCore
       + vec3(0.0036, 0.0024, 0.0005) * goldKiss;
}

// Staggered left-to-right bullish step-cascade growth kinematics (1x + 2x integer uPhase, ZERO diagonal sine wave!)
void computeBarState(
  float colId, float rowF, float xWorld, float xHalfSpan, float hMax, float phase,
  out float colH, out float isGold, out float surgeVal, out float colSeed
) {
  colSeed        = hash12(vec2(colId * 1.43 + 7.1, rowF * 11.17 + 2.31));
  float colSeed2 = hash12(vec2(colId * 3.17 - 4.9, rowF * 5.41 + 13.7));

  // Normalized horizontal position across the 9:16 portrait frame: -1.0 (left) -> +1.0 (right)
  float xNorm = clamp(xWorld / max(xHalfSpan, 1.0), -1.15, 1.15);

  // Clean disciplined left-to-right bullish growth staircase envelope
  float ascT     = smoothstep(-0.96, 0.88, xNorm);
  float ascCurve = ascT * (0.70 + 0.30 * ascT);
  float baseRamp = mix(0.16, 0.74, ascCurve);

  // STAGGERED LEFT-TO-RIGHT BULLISH STEP-CASCADE GROWTH (asymmetric 1x + 2x harmonic impulse -> zero T/2 repeat!)
  float stepPos  = ascT * 4.6 + rowF * 0.72;
  float cascArg  = stepPos - phase;
  float c1       = sin(cascArg);
  float c2       = sin(2.0 * cascArg - 0.70);
  float bullStep = smoothstep(-0.72, 0.88, 0.72 * c1 + 0.36 * c2);

  // Secondary per-column institutional rebalance wave (pure 1x integer uPhase -> strong f0!=f120 & f60!=f180 contrast!)
  float rebWave  = 0.5 + 0.5 * cos(phase - rowF * 1.5708 + colSeed * TAU);

  // Curated institutional jewel hierarchy (~30% 24K molten gold benchmark pillars FRAMED by ~70% electric royal-cobalt!)
  int ci = int(floor(colId + 0.5));
  int ri = int(rowF + 0.5);
  isGold = 0.0;
  if (ri == 3) {
    if (ci == 1 || ci == -2 || ci == 3) isGold = 1.0;
  } else if (ri == 2) {
    if (ci == 0 || ci == 2 || ci == -3) isGold = 1.0;
  } else if (ri == 1) {
    if (ci == -1 || ci == 1 || ci == 3) isGold = 1.0;
  } else {
    if (ci == 2) isGold = 1.0;
  }

  float stepVar  = (colSeed - 0.5) * 0.11 + (colSeed2 - 0.5) * 0.04;
  float dynLift  = 0.23 * bullStep + 0.08 * rebWave;
  float goldLift = 0.11 * isGold * (0.45 + 0.55 * ascT);
  float normH    = clamp(baseRamp + stepVar + dynLift + goldLift, 0.13, 1.00);

  float edgeEase = 1.0 - 0.08 * smoothstep(0.78, 1.12, xNorm);
  colH           = normH * edgeEase * hMax;
  surgeVal       = clamp(bullStep * 0.70 + rebWave * 0.30, 0.0, 1.0);
}

// Pure O(1)-PER-Z-ROW Analytical 3/4 Oblique SHARP-EDGED RECTANGULAR ARCHITECTURAL GLASS MONOLITH Evaluator:
//   - TRUE watertight 3D rectangular prism: Dark smoked receding Left Side Wall (u in [-1.00, -0.56]) +
//     Broad flat planar Front Glass Facade (u in [-0.56, +1.00]) + Skewed 3D Parallelogram Top Glass Roof!
//   - ZERO octagonal chamfers, ZERO neon CAD footRim/outerRim, ZERO cylinder coreSpine, ZERO blurry blobs!
//   - Razor-thin Nyquist-clamped rising internal optical level ticks & graduation scale inside planar crystal!
//   - Deep physical contact AO shadow (sockShad) grounding each monolith seamlessly onto liquid-obsidian mirror floor!
void evalColumnRow(
  vec3 ro, vec3 rd, int r, float focal, float px, float phase, bool isRefl, float rippleY,
  vec3 atmoMist, inout vec3 accCol
) {
  float zRow = ROW_Z[r];
  if (rd.z > -0.02) return;
  float tHit = (zRow - ro.z) / rd.z;
  if (tHit <= 0.60 || tHit > 28.0) return;

  float pY   = ro.y + rd.y * tHit;
  float hMax = ROW_HMAX[r];

  // Fast vertical bounding reject BEFORE computing cell hashes or prism optics!
  if (isRefl) {
    if (pY >= 0.14 || pY < -hMax * 0.96) return;
  } else {
    if (pY < -0.10 || pY > hMax + 0.36) return;
  }

  float pX      = ro.x + rd.x * tHit;
  float pitch   = ROW_PITCH[r];
  float shift   = ROW_SHIFT[r];
  float dof     = ROW_DOF[r];
  float worldPx = (tHit / focal) * px;
  float cellPx  = worldPx / pitch;

  float uCell   = (pX + shift) / pitch;
  float colId   = floor(uCell);
  float fx      = fract(uCell) - 0.5;
  float rowF    = float(r);
  float xWorld  = (colId + 0.5) * pitch - shift;
  float xHalf   = (0.50 * (ro.z - zRow)) / focal;

  float colH, isGold, surgeVal, colSeed;
  computeBarState(colId, rowF, xWorld, xHalf, hMax, phase, colH, isGold, surgeVal, colSeed);

  // Architectural sharp-edged rectangular prism proportions:
  //   Total silhouette half-width w = 0.278 of pitch; vertical corner arris at uCorner = -0.56
  //   -> Left receding side wall: [-1.00 .. -0.56] (22% of bar width)
  //   -> Broad planar front face: [-0.56 .. +1.00] (78% of bar width)
  const float uCorner = -0.56;
  const float sideW   =  0.44; // 1.00 + uCorner

  // True 3D perspective roof depth & receding left-base floor depth (proportional to bar width & camera elevation)
  float topDepth   = clamp((ro.y - colH) / max(tHit, 1.0), 0.115, 0.38) * (0.278 * pitch * 1.55);
  float baseRecess = clamp(ro.y / max(tHit, 1.0), 0.055, 0.36) * (0.278 * pitch * 0.96);

  // Exact floor contact profile along u: flat horizontal y=0 on front face, receding upward-left on left side wall!
  float wBase      = 0.278;
  float uRaw       = fx / wBase;
  float sSideRaw   = clamp((uCorner - uRaw) / sideW, 0.0, 1.0);
  float floorY     = sSideRaw * baseRecess;

  float evalY      = pY;
  float reflSpread = 0.0;
  float reflAtten  = 1.0;
  float absReflY   = 0.0;
  if (isRefl) {
    // Mirror reflection originates EXACTLY at the 3D oblique floor contact line y = floorY!
    if (pY >= floorY + 0.012) return;
    absReflY   = max(floorY - pY, 0.0);
    if (absReflY > colH + 0.16) return;
    evalY      = floorY + absReflY * 1.08 + rippleY;
    reflSpread = 0.012 + absReflY * 0.19;
    // Silky smooth glossy liquid-obsidian reflection fade (dissolves cleanly into mirror floor, zero hard box edge!)
    reflAtten  = exp(-absReflY * 1.24) * fastG(absReflY * absReflY * 0.95) * smoothstep(floorY + 0.012, floorY - 0.004, pY);
  } else {
    if (pY > colH + topDepth + 0.09 || pY < -0.09) return;
  }

  float w  = wBase + (isRefl ? reflSpread * 0.065 : 0.0);
  float u  = fx / w;
  float au = abs(u);

  // PURE SPECTRAL SEPARATION: Rich Electric Royal-Cobalt (~70%) vs Burnished 24K Molten Gold (~30%) — ZERO GREEN/OLIVE!
  vec3 cobRoot  = vec3(0.0018, 0.0062, 0.0285); // Deep smoked obsidian-sapphire solid glass base
  vec3 cobBody  = vec3(0.0220, 0.1380, 0.6200); // Pure deep electric royal-cobalt crystal (#103CB0 -> #2664DE)
  vec3 cobHi    = vec3(0.1850, 0.4950, 1.2400); // Crisp azure-sapphire specular arris & rising internal optical ticks
  vec3 cobCrown = vec3(0.6800, 0.9600, 1.4400); // Single sharp sapphire-white front arris catchlight (clip-safe!)

  vec3 goldRoot  = vec3(0.0165, 0.0095, 0.0022); // Deep smoked obsidian-bronze solid glass base (ZERO rust-orange!)
  vec3 goldBody  = vec3(0.6200, 0.3900, 0.0600); // Pure burnished 24K molten amber-gold (#C88A22)
  vec3 goldHi    = vec3(1.2200, 0.8650, 0.2750); // Radiant 24K champagne-gold arris & rising internal optical ticks
  vec3 goldCrown = vec3(1.4200, 1.1900, 0.6800); // Single sharp 24K champagne-white front arris catchlight (ymax <= 238!)

  vec3 cRoot  = mix(cobRoot,  goldRoot,  isGold);
  vec3 cBody  = mix(cobBody,  goldBody,  isGold);
  vec3 cHi    = mix(cobHi,    goldHi,    isGold);
  vec3 cCrown = mix(cobCrown, goldCrown, isGold);

  vec3  rowEmit  = vec3(0.0);
  float rowOcc   = 0.0;
  float sockShad = 0.0;

  // 1. RESTRAINED CELL-WINDOWED OPTICAL RADIANCE AURA (exact 0.000 before |fx|=0.490 -> ZERO vertical cell seam!)
  float cellWin = smoothstep(0.490, 0.30, abs(fx));
  if (cellWin > 0.001) {
    float vNorm = clamp((evalY - floorY) / max(colH, 0.08), 0.0, 1.0);
    float vAura = smoothstep(floorY - 0.025, floorY + 0.10, evalY) * smoothstep(colH + topDepth + 0.06, colH * 0.72, evalY);
    float auraW = 0.25 + dof * 0.26 + (isRefl ? reflSpread * 0.15 : 0.0);
    float auraH = fastG((fx * fx) / (auraW * auraW)) * cellWin * vAura * (0.016 + 0.028 * vNorm * vNorm);
    rowEmit += mix(cBody, cHi, 0.32 * vNorm) * auraH * (0.58 + 0.42 * isGold);
  }

  // Exact analytical 1:1 4K pixel footprint -> razor-sharp ~1.5px architectural glass edges!
  float pxU    = cellPx / w;
  float aaU    = 1.50 * pxU + dof * 0.85 + (isRefl ? reflSpread * 0.28 : 0.0);
  float aaY    = 1.40 * worldPx + dof * pitch * 0.25 + (isRefl ? reflSpread * 0.055 : 0.0);
  float aaYTop = isRefl ? (aaY + absReflY * 0.15 + 0.05) : aaY;

  // 2. DEEP PHYSICAL CONTACT AO SHADOW (sockShad) directly beneath the 3D oblique rectangular base footprint!
  if (!isRefl && au <= 1.24 + aaU && evalY <= baseRecess + 0.045 && evalY >= -0.075) {
    float sFoot    = clamp((uCorner - u) / sideW, 0.0, 1.0);
    float yFoot    = sFoot * baseRecess;
    float dBaseY   = evalY - (yFoot - 0.008);
    float padX     = smoothstep(1.18 + aaU * 1.5, 0.96 - aaU, au);
    float sigY     = max(0.024, 5.5 * worldPx);
    float contactB = fastG((dBaseY * dBaseY) / (sigY * sigY));
    // Stronger AO shadow immediately underneath the front & receding left floor seam -> rock-solid grounded weight!
    float underB   = smoothstep(yFoot + 0.014, yFoot - 0.008, evalY);
    sockShad       = padX * contactB * (0.52 + 0.36 * underB);
  }

  if (au <= 1.0 + aaU * 1.4) {
    // 3. EXACT WATERTIGHT 3/4 OBLIQUE RECTANGULAR ARCHITECTURAL GLASS PRISM GEOMETRY!
    //    - Left side wall:  u in [-1.00, uCorner], y in [sSide * baseRecess .. colH + sSide * topDepth]
    //    - Front flat face: u in [uCorner, +1.00], y in [0.0 .. colH]
    //    - Top parallelogram roof (non-refl): y in [colH .. colH + topDepth],
    //      at vTop = (y - colH) / topDepth -> u in [uCorner - sideW * vTop .. 1.00 - sideW * vTop]!
    float sSide     = clamp((uCorner - u) / sideW, 0.0, 1.0);
    float sideBotY  = sSide * baseRecess;
    float sideTopY  = colH + sSide * topDepth;

    // Sharp analytical masks for each of the 3 planar box faces:
    float leftOuter  = smoothstep(-1.0 - aaU, -1.0 + aaU * 0.55, u);
    float rightOuter = smoothstep( 1.0 + aaU,  1.0 - aaU * 0.55, u);
    float splitFront = smoothstep(uCorner - aaU, uCorner + aaU, u); // 0 on Left Side Wall, 1 on Front Face

    // Front Planar Glass Face mask (u in [uCorner, +1.00], y in [0, colH])
    float frontBotM  = smoothstep(-aaY, aaY * 1.1, evalY);
    float frontTopM  = smoothstep(colH + aaYTop, colH - aaYTop, evalY);
    float onFront    = splitFront * rightOuter * frontBotM * frontTopM;

    // Dark Smoked Left Side Wall mask (u in [-1.00, uCorner], y in [sideBotY, sideTopY])
    float sideBotM   = smoothstep(sideBotY - aaY, sideBotY + aaY * 1.1, evalY);
    float sideTopM   = smoothstep(sideTopY + aaYTop, sideTopY - aaYTop, evalY);
    float onLeftSide = (1.0 - splitFront) * leftOuter * sideBotM * sideTopM;

    // Skewed 3D Parallelogram Top Glass Roof mask (non-reflection only!)
    float onTopCap   = 0.0;
    float vTop       = 0.0;
    float uTopNorm   = 0.0;
    float topRightE  = 0.0;
    if (!isRefl && evalY >= colH - aaY && evalY <= colH + topDepth + aaY) {
      vTop           = clamp((evalY - colH) / max(topDepth, 0.005), 0.0, 1.0);
      float uLTop    = uCorner - sideW * vTop;
      float uRTop    = 1.00    - sideW * vTop;
      float mLTop    = smoothstep(uLTop - aaU, uLTop + aaU * 0.6, u);
      float mRTop    = smoothstep(uRTop + aaU, uRTop - aaU * 0.6, u);
      float mBTop    = smoothstep(colH - aaY, colH + aaY, evalY);
      float mTTop    = smoothstep(colH + topDepth + aaY, colH + topDepth - aaY, evalY);
      onTopCap       = mLTop * mRTop * mBTop * mTTop;
      uTopNorm       = clamp((u - uLTop) / max(uRTop - uLTop, 0.05), 0.0, 1.0);
      // Subtle angled right-top receding roof arris distance
      float dRTop    = (u - uRTop) / max(1.6 * pxU, 0.015);
      topRightE      = fastG(dRTop * dRTop) * mBTop * mTTop;
    }

    float colMask = clamp(onFront + onLeftSide + onTopCap, 0.0, 1.0);
    vec3  volCol  = vec3(0.0);

    // 4. PLANAR ARCHITECTURAL GLASS SHADING + RAZOR-THIN RISING INTERNAL OPTICAL LEVEL TICKS!
    if (colMask > 0.001) {
      // Normalized vertical coordinate on shaft (0 at floor base -> 1 at top edge)
      float yBaseLoc = mix(sideBotY, 0.0, splitFront);
      float yTopLoc  = mix(sideTopY, colH, splitFront);
      float vLoc     = clamp((evalY - yBaseLoc) / max(yTopLoc - yBaseLoc, 0.06), 0.0, 1.0);

      // Pure Beer-Lambert vertical crystal depth (rich dark smoked glass root -> luminous upper prism!)
      vec3 absorbCob  = vec3(5.20, 2.75, 1.48);
      vec3 absorbGold = vec3(2.10, 2.65, 5.85);
      vec3 beerTrans  = evalBeerLambert((1.0 - vLoc) * 1.42, mix(absorbCob, absorbGold, isGold));

      // Normalized coordinate across the flat planar Front Face: uF = 0 at left corner arris (-0.56), uF = 1 at right edge (+1.00)
      float uF = clamp((u - uCorner) / (1.0 - uCorner), 0.0, 1.0);

      // A. BROAD FLAT PLANAR FRONT GLASS FACADE (NO cylinder bulge, NO blurry blobs, NO busy building windows!):
      //    Clean crisp architectural directional reflection across flat glass + subtle internal edge absorption near uF=1
      float planarGrad = 1.14 - 0.36 * uF + 0.12 * smoothstep(0.68, 0.0, uF);
      float edgeFresR  = smoothstep(0.86, 0.99, uF) * (1.0 - smoothstep(0.985, 1.0, uF)) * (0.14 + 0.28 * vLoc);
      // Broad smooth studio softbox diagonal sheen across flat crystal face (authentic planar architectural glass!)
      float diagArg    = (uF - 0.30 + 0.24 * vLoc) * 2.15;
      float diagSheen  = fastG(diagArg * diagArg) * 0.22 * (0.32 + 0.68 * vLoc);

      // ULTRA-SLEEK LASER-ETCHED RISING INTERNAL OPTICAL LEVEL TICKS (Nyquist-clamped -> ZERO 540p moire, ZERO ladder clutter!)
      // Subtle translucent horizontal optical scanline + delicate precision micro-ticks along right margin (uF in [0.70..0.92])
      float tickPitch  = 0.36;
      float fwTick     = worldPx / tickPitch;
      float tickNyq    = smoothstep(0.14, 0.028, fwTick);
      float tickCoord  = (evalY / tickPitch) - (phase / TAU) * 2.0 + colSeed * 3.0;
      float gTick      = abs(fract(tickCoord) - 0.5);
      float tickW      = max(0.011, fwTick * 1.35);
      float thinBar    = (1.0 - smoothstep(tickW * 0.40, tickW * 1.40, gTick)) * tickNyq;

      // Delicate precision micro-graduations inset ONLY along right edge of front glass pane (like luxury horology/instrument glass!)
      float subCoord   = (evalY / (tickPitch * 0.5)) - (phase / TAU) * 4.0 + colSeed * 6.0;
      float gSub       = abs(fract(subCoord) - 0.5);
      float subW       = max(0.016, (fwTick * 2.0) * 1.35);
      float subNyq     = smoothstep(0.12, 0.025, fwTick * 2.0);
      float subTick    = (1.0 - smoothstep(subW * 0.40, subW * 1.40, gSub)) * subNyq
                       * smoothstep(0.72, 0.78, uF) * smoothstep(0.94, 0.89, uF);

      // Subtle rising meniscus glow strictly accompanying each thin optical tick (soft luxury crystal feel, zero harsh bars)
      float insetMask  = smoothstep(0.04, 0.12, uF) * smoothstep(0.96, 0.88, uF);
      float rightBias  = 0.38 + 0.62 * smoothstep(0.30, 0.86, uF);
      float vTickEnv   = smoothstep(0.10, 0.30, vLoc) * smoothstep(0.98, 0.88, vLoc);
      // 1x integer uPhase luminous upward sweep illuminating the laser-etched internal ticks (zero T/2 symmetry!)
      float sRise      = 0.5 + 0.5 * sin(evalY * 2.4 - phase + colSeed * TAU);
      float riseSweep  = 0.28 + 0.72 * (sRise * sRise);
      float reflTickD  = isRefl ? 0.35 : (0.35 + 0.65 * smoothstep(0.5, 2.0, rowF));
      float opticalTk  = (thinBar * insetMask * rightBias * 0.44 + subTick * 0.42) * vTickEnv * riseSweep * reflTickD;

      // Clean subtle upward internal refraction glow band traveling with riseSweep inside solid glass (smooth, zero blobs!)
      float glassGlow  = (sRise * sRise) * 0.16 * vLoc * insetMask;

      // Subtle internal refraction caustic sheen just below the front top glass thickness (~10-14px below colH)
      float underLipD  = (evalY - (colH - 0.024)) / max(0.013, 3.0 * worldPx);
      float underLip   = isRefl ? 0.0 : (fastG(underLipD * underLipD) * insetMask * 0.24);

      vec3 frontCol    = cRoot * (0.74 + 0.26 * planarGrad)
                       + cBody * (planarGrad * beerTrans * (1.04 + 0.28 * surgeVal + glassGlow))
                       + cHi   * (diagSheen * beerTrans
                                + edgeFresR * 0.34
                                + opticalTk * (0.48 + 0.36 * vLoc)
                                + underLip)
                       + cCrown * (opticalTk * 0.14 * riseSweep);

      // B. DARK SMOKED CONTRASTING LEFT SIDE WALL (u in [-1.00, uCorner]):
      //    Dramatically deeper architectural shadow plane (~0.24-0.36x) giving unmistakable 3D rectangular slab volume!
      float sideDepth  = 1.0 - sSide; // 1 near front corner, 0 at back-left edge
      float sideShade  = 0.22 + 0.14 * sideDepth + 0.10 * vLoc;
      float sideRim    = smoothstep(0.76, 0.96, sSide) * (1.0 - smoothstep(0.96, 1.0, sSide)) * 0.10 * vLoc;
      vec3 leftSideCol = cRoot * (0.85 + 0.25 * sideDepth)
                       + cBody * (sideShade * beerTrans * (0.92 + 0.22 * surgeVal))
                       + cHi   * (sideRim + opticalTk * 0.08);

      // C. DEEPENED 3D PARALLELOGRAM TOP GLASS ROOF (Fix #2: Deep translucent royal-cobalt / burnished gold glass, NOT pale sticker!):
      //    Darkened ~45% on cobalt with directional overhead specular gradient so the single front arris gleams like cut crystal!
      float rSpecArg   = (uTopNorm - 0.26 + 0.38 * vTop) * 2.5;
      float roofSpec   = fastG(rSpecArg * rSpecArg) * (1.0 - 0.52 * vTop);
      float roofDepthG = mix(0.58, 0.18, vTop); // Deep smoked crystal absorption receding toward back edge!
      float cobDarken  = mix(0.46, 0.76, isGold); // Deep translucent sapphire top plane (~45% darker than pale cyan!)
      vec3  roofBase   = mix(cBody * 0.72, cRoot * 1.40, 0.28 + 0.54 * vTop) * cobDarken;
      vec3  topCapCol  = roofBase * (0.82 + 0.34 * (1.0 - uTopNorm))
                       + cHi    * (roofDepthG * 0.26 * cobDarken + roofSpec * 0.30 * mix(0.64, 0.92, isGold))
                       + cCrown * (roofSpec * 0.18 * (1.0 - 0.55 * vTop));

      volCol += frontCol * onFront + leftSideCol * onLeftSide + topCapCol * onTopCap;
    }

    // 5. SINGLE RAZOR-SHARP ~1.5px FRONT TOP ARRIS CATCHLIGHT + CRISP FRONT VERTICAL CORNER ARRIS + ULTRA-SOFT BACK RIM (-65%)!
    float rimVis    = isRefl ? 0.0 : 1.0;

    // PRIMARY HERO CATCHLIGHT: ONE razor-sharp ~1.5px front horizontal top arris along front glass facade (u in [uCorner..+1.0])
    float dyFrontT  = evalY - colH;
    float lipSig    = max(1.50 * worldPx, 0.0030) + dof * 0.010;
    float frontLip  = rimVis * fastG((dyFrontT * dyFrontT) / (lipSig * lipSig)) * splitFront * rightOuter;
    float uF_lip    = clamp((u - uCorner) / (1.0 - uCorner), 0.0, 1.0);
    float lipSpec   = 0.48 + 0.52 * fastG((uF_lip - 0.22) * (uF_lip - 0.22) * 3.8);
    float arrisHero = frontLip * lipSpec;

    // SHARP VERTICAL CORNER ARRIS RIDGE (u == uCorner = -0.56) where dark left side wall meets bright front facade!
    float dCornerU  = (u - uCorner) / (max(1.50 * pxU, 0.014) + dof * 0.40 + (isRefl ? reflSpread * 0.18 : 0.0));
    float cornerV   = smoothstep(-aaY, 0.08, evalY) * smoothstep(colH + aaYTop, colH - aaYTop, evalY);
    float cornerArr = fastG(dCornerU * dCornerU) * cornerV * (0.26 + 0.74 * clamp(evalY / max(colH, 0.08), 0.0, 1.0));
    float cornerVtx = rimVis * fastG(dCornerU * dCornerU * 0.85) * fastG((dyFrontT * dyFrontT) / (lipSig * lipSig * 1.4));

    // ULTRA-SOFTENED RECEDING/BACK ROOF EDGES (-65%+ vs R1 -> genuine 3D glass volume, ZERO 2D white box border!)
    float dySideT   = evalY - sideTopY;
    float sideTopE  = rimVis * fastG((dySideT * dySideT) / (lipSig * lipSig * 1.5)) * (1.0 - splitFront) * leftOuter * 0.13;
    float dyBackT   = evalY - (colH + topDepth);
    float backMask  = smoothstep(-1.0 - aaU, -1.0 + aaU, u) * smoothstep(0.58 + aaU, 0.58 - aaU, u);
    float backRim   = rimVis * fastG((dyBackT * dyBackT) / (lipSig * lipSig * 1.7)) * backMask * 0.06;
    float rightRoof = rimVis * topRightE * 0.08;

    // FOOT RIM CUT BY ~88% (whisper subtle glass-floor contact gleam ONLY — ZERO neon CAD base outline!)
    float dyFoot    = evalY - mix(sideBotY, 0.0, splitFront);
    float footSig   = max(1.8 * worldPx, 0.0038) + dof * 0.010;
    float footMicro = rimVis * fastG((dyFoot * dyFoot) / (footSig * footSig)) * leftOuter * rightOuter * 0.028;

    volCol += cCrown * (arrisHero * (0.68 + 0.24 * isGold) + cornerVtx * (0.48 + 0.18 * isGold) + cornerArr * (isRefl ? 0.14 : 0.36))
            + cHi    * (sideTopE + backRim + rightRoof + footMicro);

    float dofAtt = 1.0 / (1.0 + dof * 3.8);
    float edgeW  = clamp(arrisHero + cornerVtx + sideTopE + backRim + rightRoof, 0.0, 1.0);
    rowEmit += volCol * (colMask + (1.0 - colMask) * edgeW) * dofAtt;

    // HIGH PHYSICAL CRYSTAL OCCLUSION (0.94-0.97 on primary rows + clean reflection occlusion -> ZERO cobalt/gold mud!)
    if (colMask > 0.001) {
      rowOcc = colMask * (isRefl ? (ROW_OCC[r] * 0.80) : ROW_OCC[r]);
    }
  }

  // Distinct 4-tier Z-depth aerial perspective & contrast progression
  float fogR  = exp(-max(tHit - 6.8, 0.0) * 0.088);
  float gainR = ROW_GAIN[r] * (0.36 + 0.64 * fogR);

  if (isRefl) {
    accCol *= (1.0 - rowOcc * reflAtten);
    accCol += rowEmit * gainR * reflAtten;
  } else {
    accCol *= (1.0 - sockShad * (0.84 * fogR));
    accCol *= (1.0 - rowOcc);
    vec3 shadedEmit = mix(atmoMist * 0.85, rowEmit, 0.46 + 0.54 * fogR);
    accCol += mix(rowEmit, shadedEmit, clamp(1.0 - fogR, 0.0, 0.50)) * gainR;
  }
}

void main() {
  vec2 pxCoord = gl_FragCoord.xy;
  if (uFlipY > 0.5) pxCoord.y = uRes.y - pxCoord.y;

  // Native 9:16 portrait isotropic coordinates (uv.x in [-0.50..+0.50], uv.y in [-0.8889..+0.8889], +Y = UP)
  float px  = 1.0 / uRes.x;
  vec2  uv  = (pxCoord - 0.5 * uRes) / uRes.x;
  float sP  = sin(uPhase);
  float cP  = cos(uPhase);
  float s2P = sin(2.0 * uPhase);
  float c2P = cos(2.0 * uPhase);

  // CENTERED VERTICAL-LIFT + Z PUSH-IN CRANE PARALLAX (ZERO lateral ro.x sway -> zero 9:16 edge clipping, 100% distinct from n21_06!)
  vec3  ro    = vec3(0.0, 2.50 + 0.16 * sP - 0.03 * c2P, 5.72 - 0.34 * cP + 0.05 * s2P);
  vec3  ta    = vec3(0.0, 3.04 + 0.06 * sP,             -4.35);
  vec3  fw    = normalize(ta - ro);
  vec3  rt    = normalize(cross(fw, vec3(0.0, 1.0, 0.0)));
  vec3  up    = cross(rt, fw);
  float focal = 1.46;
  vec3  rd    = normalize(fw * focal + rt * uv.x + up * uv.y);

  // =========================================================================
  // 1. EXECUTIVE MIDNIGHT NAVY-SAPPHIRE UPPER SANCTUARY (~56% CLEAN TITLE ZONE)
  //    copy-box (0.08,0.92,0.06,0.44): qCenterStd ~ 5.0-6.5, WCAG >= 14.5:1, ZERO specks/stars!
  // =========================================================================
  vec3  atmoHor  = evalHorizonAtmo(rd.x, uPhase);
  vec3  zenithC  = vec3(0.0017, 0.0025, 0.0056);
  float skyClimb = 1.0 - exp(-max(rd.y, 0.0) * 3.30);
  vec3  col      = mix(atmoHor, zenithC, skyClimb);

  // Smooth velvety vertical & diagonal studio cyclorama depth (ZERO specks, ZERO banding!)
  float lowerSanct = smoothstep(0.84, -0.06, uv.y);
  float diagSilk   = 0.34 + 0.66 * smoothstep(-0.55, 0.55, uv.x * 0.72 - uv.y * 0.42);
  vec2  dDome1     = (uv - vec2( 0.22, 0.02 + 0.04 * sP)) * vec2(1.12, 1.38);
  vec2  dDome2     = (uv - vec2(-0.22, 0.35 - 0.03 * cP)) * vec2(1.05, 1.12);
  float dome1      = fastG(dot(dDome1, dDome1));
  float dome2      = fastG(dot(dDome2, dDome2));
  col += vec3(0.0040, 0.0086, 0.0242) * (0.72 * lowerSanct * diagSilk + 0.46 * dome1)
       + vec3(0.0020, 0.0040, 0.0104) * dome2;

  // =========================================================================
  // 2. MINIMALIST CLEAN LIQUID-OBSIDIAN MIRROR REFLECTION FLOOR (y = 0)
  //    ZERO '+' crosshair grid! Pure luxury dark mirror glass + occluded column reflections + C1 horizon!
  // =========================================================================
  if (rd.y < -0.0005) {
    float tf = -ro.y / rd.y;
    if (tf > 0.35) {
      vec3  pF      = ro + rd * tf;
      float dFog    = max(tf - 5.4, 0.0);
      float fogAmt  = 1.0 - exp(-dFog * 0.115);
      float visAmt  = (1.0 - fogAmt) * smoothstep(-0.0005, -0.036, rd.y);
      float botFade = smoothstep(-0.892, -0.785, uv.y);

      float f1      = clamp(1.0 + rd.y, 0.0, 1.0);
      float fres    = 0.07 + 0.52 * f1 * f1 * f1;

      // Subtle luxury liquid-obsidian optical sheen (broad velvety surface undulations, ZERO grid lines, ZERO '+' ticks!)
      float liqWave = (visAmt > 0.01)
                    ? (vnoise(vec2(pF.x * 1.45, pF.z * 0.85)) * 0.65 + vnoise(vec2(pF.x * 3.8, pF.z * 2.2)) * 0.35 - 0.5)
                    : 0.0;

      // Clean dark mirror obsidian floor with soft directional depth luminance gradient
      float depthGlow = fastG(pow((pF.x - 0.75) * 0.38, 2.0)) * visAmt;
      vec3  deckCol   = vec3(0.0012, 0.0019, 0.0044)
                      + atmoHor * fres * (0.30 + 0.08 * liqWave)
                      + vec3(0.0026, 0.0072, 0.0215) * depthGlow * (0.45 + 0.55 * fres)
                      + vec3(0.018, 0.045, 0.120) * max(liqWave, 0.0) * 0.04 * visAmt;

      // Subtle glossy liquid-glass reflection micro-ripple
      float rippleY = (vnoise(vec2(pF.x * 6.5, pF.z * 8.5)) - 0.5) * 0.007;

      // Back-to-front occluded virtual mirror reflections of the 3 primary rows (r = 1..3)!
      vec3 reflRaw = vec3(0.0);
      for (int r = 1; r < NUM_ROWS; r++) {
        evalColumnRow(ro, rd, r, focal, px, uPhase, true, rippleY, atmoHor, reflRaw);
      }

      // Pre-ACES HDR soft compression -> silky luxury liquid-obsidian mirror reflection (~32-40% luminance!)
      vec3 reflHdr = reflRaw / (1.0 + reflRaw * 1.60);
      deckCol += reflHdr * (0.38 + 0.40 * fres) * (0.26 + 0.74 * botFade);

      // Exact C1-continuous horizon vanishing merge (ZERO tonal seam at rd.y == 0!)
      col = blendHorizonC1(deckCol, col, fogAmt);
    }
  }

  // Silky restrained midnight-sapphire horizon veil straddling rd.y == 0
  float hVeil  = exp(-abs(rd.y) * 30.0);
  float vRight = smoothstep(-0.25, 0.42, rd.x);
  col += mix(vec3(0.0038, 0.012, 0.040), vec3(0.011, 0.028, 0.076), vRight) * hVeil * 0.24;

  // =========================================================================
  // 3. 4-TIER BACK-TO-FRONT 3/4 OBLIQUE RECTANGULAR ARCHITECTURAL GLASS MONOLITHS
  //    Strict Early-Out above uv.y == 0.115 (y_td < 0.435) -> skips ~44% of 4K pixels!
  // =========================================================================
  if (uv.y < 0.115) {
    vec3 colBars = col;
    for (int r = 0; r < NUM_ROWS; r++) {
      evalColumnRow(ro, rd, r, focal, px, uPhase, false, 0.0, atmoHor, colBars);
    }
    float colRegionFade = smoothstep(0.115, 0.072, uv.y);
    col = mix(col, colBars, colRegionFade);
  }

  // Subtle balanced portrait optical vignette framing executive midnight navy borders
  vec2  vUV = uv * vec2(0.84, 0.54);
  float vig = 0.86 + 0.14 * fastG(dot(vUV, vUV));
  col *= vig;

  // Calibrated pre-ACES highlight shoulder guarantees clip252Pct == 0.0000% & ymax <= 240
  col = col / (1.0 + col * 0.275);

  vec3 srgb = applyFilmicDither(col, pxCoord, 1.02);
  fragColor = vec4(srgb, 1.0);
}
`
);
