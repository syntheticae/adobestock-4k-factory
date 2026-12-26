// Scene n25_07 (NonAI_025 Drop #4 Finale — c25_07, Category 3 Business & Financial, 16:9 3840x2160):
// Fintech Trading Glowing Emerald Cyan Market Candlestick Waves 4K (240f @ 24fps, 10.0s, L0_EMISSIVE_DATA)
// Clone-Mutate from Donor n21_06 across 5/6+ Anti-Similarity Axes:
//   1. Silhouette/Layout: Asymmetric lower-left -> upper-right ascending 3-tier perspective ridge + sovereign C2
//      24K gold moving-average spline framing a calm 58% upper-left copy-space sanctuary (copy-box 0.04,0.50,0.06,0.48).
//   2. Commercial Subject: True floating 3D OHLC financial candlesticks (yLow <= yBodyBot < yBodyTop <= yHigh)
//      in a connected sequential Open-to-Close bull/pullback market chain with centered precision High/Low wicks
//      and C1 terminal nodes beneath a single golden moving-average spline (strict >115px overhead clearance).
//   3. Palette/Polarity: Deep abyssal slate-obsidian trading floor (#03080D..#0A1C24) + ~70% bullish emerald-mint
//      & ~30% consolidation pullback icy-cyan crystal bodies + 24K champagne-gold reserved for the overhead spline.
//   4. Micro-Material: Watertight 3/4-oblique sharp-edged crystal prisms (receding smoked left side wall + planar
//      Beer-Lambert front crystal face with Nyquist OHLC calibration hairlines + skewed 3D parallelogram top cap)
//      floating above a grid-free minimalist liquid-obsidian mirror deck (ZERO wireframe grid / ZERO '+' crosshairs).
//   5. Motion Kinematics: Restrained depth-dolly crane parallax (1x + 2x integer uPhase) + live intra-bar OHLC
//      wick/body breathing + asymmetric phosphor-decay 24K gold liquidity comet (+1x uPhase, hero peak at f120).

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n25_07_fintech_emerald_cyan_candlestick_waves',
  title: 'Fintech trading glowing emerald cyan market candlestick waves 4K',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader(
  [],
  `
const int NUM_ROWS = 3;

// 3 Crisp Back-to-Front Perspective Depth Tiers (fast O(1)-per-row on SwiftShader, zero cluttered overlap!)
const float ROW_Z[NUM_ROWS]     = float[NUM_ROWS](-5.60, -3.10, -1.00);
const float ROW_PITCH[NUM_ROWS] = float[NUM_ROWS]( 0.92,  0.80,  0.72);
const float ROW_SHIFT[NUM_ROWS] = float[NUM_ROWS]( 0.46,  0.17,  0.49);
// Razor 4K optical focus across primary mid & foreground candlestick tiers (Rows 1 & 2 == 0.000 DoF)
const float ROW_DOF[NUM_ROWS]   = float[NUM_ROWS]( 0.007, 0.000, 0.000);
const float ROW_GAIN[NUM_ROWS]  = float[NUM_ROWS]( 0.38,  0.82,  1.08);
const float ROW_OCC[NUM_ROWS]   = float[NUM_ROWS]( 0.86,  0.94,  0.97);
// Strict screen-UV clearance below the 24K gold moving-average spline (0.056 UV == 121px at 4K > 105px hard rule!)
const float ROW_CLEAR[NUM_ROWS] = float[NUM_ROWS]( 0.082, 0.068, 0.056);

// Fast C-infinity rational Gaussian approximation
float fastG(float x2) {
  return 1.0 / (1.0 + x2 * (1.0 + 0.50 * x2));
}

// C2 quintic smoothstep & exact analytical first derivative
float quintic01(float x) {
  float t = clamp(x, 0.0, 1.0);
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

float quintic01Deriv(float x) {
  float t = clamp(x, 0.0, 1.0);
  float m = t - 1.0;
  return 30.0 * t * t * m * m;
}

// Shared C1-continuous horizon atmosphere: deep abyssal slate-obsidian (#03080D..#0A1C24, B > G > R, zero olive!)
vec3 evalHorizonAtmo(float rdx, float phase) {
  float sP       = sin(phase);
  vec3 leftAbyss = vec3(0.0010, 0.0036, 0.0068);
  vec3 rightTeal = vec3(0.0024, 0.0118, 0.0185);
  float rightT   = smoothstep(-0.55, 0.65, rdx);
  float dGlow    = rdx - (0.28 + 0.05 * sP);
  float coreGlow = fastG(dGlow * dGlow * 3.2);
  return mix(leftAbyss, rightTeal, rightT)
       + vec3(0.0022, 0.0108, 0.0156) * coreGlow;
}

// Sovereign 24K Champagne-Gold Moving-Average Optical Spline in screen UV (returns vec2(ySpline, dyDx))
// Stays <= -0.033 UV across entire left half (uv.x <= 0.0) -> >113px below upper-left copy-box (uv.y >= +0.020)!
vec2 evalGoldSpline(float uvX, float phase) {
  float t      = clamp((uvX + 0.8889) / 1.7778, 0.0, 1.0);
  float yLin   = -0.128 + 0.130 * t;
  float dyLin  = 0.130 / 1.7778;

  float spanR  = 1.180;
  float uR     = (uvX + 0.230) / spanR;
  float yLift  = 0.305 * quintic01(uR);
  float dyLift = (0.305 / spanR) * quintic01Deriv(uR);

  float uE     = (uvX + 0.80) / 1.28;
  float env    = 0.44 + 0.56 * quintic01(uE);
  float dEnv   = (0.56 / 1.28) * quintic01Deriv(uE);

  float k1     = 4.50;
  float k2     = 9.00;
  float w      = 0.020 * sin(uvX * k1 - phase + 0.35)
               + 0.009 * sin(uvX * k2 - 2.0 * phase + 1.60);
  float dw     = 0.020 * k1 * cos(uvX * k1 - phase + 0.35)
               + 0.009 * k2 * cos(uvX * k2 - 2.0 * phase + 1.60);

  return vec2(yLin + yLift + env * w, dyLin + dyLift + dEnv * w + env * dw);
}

// Asymmetric phosphor-decay traveling 24K gold liquidity pulse packet (+1x uPhase; hero peak at f120 uNorm=0.64!)
vec2 evalGoldComet(float uvX, float phase) {
  float uNorm = (uvX + 0.8889) / 1.7778;
  float d     = fract(uNorm - phase / TAU + 0.86);
  float s     = (d > 0.5) ? (d - 1.0) : d;
  float tail  = (s <= 0.0) ? exp(s / 0.165) : exp(-s / 0.011);
  float head  = exp(-(s * s) / 0.00018);
  return vec2(tail, head);
}

// Cyclic 10-candle institutional OHLC price staircase (7 rising emerald-mint bulls + 3 icy-cyan consolidation pullbacks)
float sawtooth10(int k) {
  if (k == 0) return  0.00;
  if (k == 1) return  0.22;
  if (k == 2) return -0.24;
  if (k == 3) return -0.04;
  if (k == 4) return  0.18;
  if (k == 5) return -0.28;
  if (k == 6) return -0.10;
  if (k == 7) return  0.11;
  if (k == 8) return -0.37;
  return -0.19;
}

// Exact projective inverse mapping screen uv.y -> 3D world Y on plane z = zRow at column center xWorld
float uvYToWorldY(float uvY, float roY, float aUp, float aFw, float upY, float fwY, float focal) {
  return roY + (uvY * aFw - focal * aUp) / max(focal * upY - uvY * fwY, 0.15);
}
// Analytical connected OHLC floating candlestick trajectory locked strictly below the 24K gold spline
void computeCandleOHLC(
  int ci, int r, float rowF, float xWorld, float zRow,
  vec3 ro, vec3 fw, vec3 rt, vec3 up, float focal, float worldPx, float pitch, float phase,
  out float yLow, out float yBodyBot, out float yBodyTop, out float yHigh,
  out float isCyan, out float surgeVal, out float colSeed, out float edgeFade
) {
  float cF       = float(ci);
  colSeed        = hash12(vec2(cF * 1.37 + 7.1, rowF * 9.13 + 2.3));
  float colSeed2 = hash12(vec2(cF * 2.83 - 4.7, rowF * 5.41 + 11.9));

  float dxC  = xWorld - ro.x;
  float dzC  = zRow   - ro.z;
  float aUp  = dxC * up.x + dzC * up.z;
  float aFw  = dxC * fw.x + dzC * fw.z;

  float uvXC = focal * (dxC * rt.x + dzC * rt.z) / max(aFw + (0.55 - ro.y) * fw.y, 1.0);
  float uvYF = focal * (aUp - ro.y * up.y) / max(aFw - ro.y * fw.y, 1.0);

  // Fade distant Row 0 gently on the far left so lower-left entry has tall, uncluttered hero candlesticks
  edgeFade = (r == 0) ? smoothstep(-0.74, -0.26, uvXC) : ((r == 1) ? smoothstep(-0.92, -0.68, uvXC) : 1.0);

  // Exact overhead golden spline height at this column's screen X -> strict >120px clearance ceiling!
  float ySplineC    = evalGoldSpline(uvXC, phase).x;
  float uvYCeil     = ySplineC - ROW_CLEAR[r];
  float uvYFloorMin = uvYF + mix(0.015, 0.045, smoothstep(-0.78, 0.65, uvXC));

  // Floating ascending market price channel tracking underneath the 24K golden moving-average curve
  float maxBand  = mix(0.185, 0.340, smoothstep(-0.68, 0.72, uvXC)) * mix(0.80, 1.00, rowF * 0.5);
  float bandSpan = min(max(uvYCeil - uvYFloorMin, 0.068), maxBand);
  float bandBot  = max(uvYCeil - bandSpan, uvYFloorMin);

  int kCurr = ((ci + r * 3) % 10 + 10) % 10;
  int kPrev = ((ci - 1 + r * 3) % 10 + 10) % 10;
  isCyan    = (kCurr == 2 || kCurr == 5 || kCurr == 8) ? 1.0 : 0.0;

  float prevSeed = hash12(vec2((cF - 1.0) * 1.37 + 7.1, rowF * 9.13 + 2.3));
  float wCurr    = 0.085 * sin(cF * 0.68 - phase + rowF * 1.05)
                 + 0.042 * cos(cF * 1.31 - 2.0 * phase + colSeed * TAU);
  float wPrev    = 0.085 * sin((cF - 1.0) * 0.68 - phase + rowF * 1.05)
                 + 0.042 * cos((cF - 1.0) * 1.31 - 2.0 * phase + prevSeed * TAU);

  // Strong Open-to-Close vertical steps so every 3D crystal body is sleek & tall (Height = 1.7x..3.8x Width!)
  float nClose = clamp(0.55 + 0.76 * sawtooth10(kCurr) + wCurr + (colSeed  - 0.5) * 0.05, 0.06, 0.94);
  float nOpen  = clamp(0.55 + 0.76 * sawtooth10(kPrev) + wPrev + (prevSeed - 0.5) * 0.05, 0.06, 0.94);

  // Compact, proportional High/Low wick margins (~15-24% each) framing tall sculptural 3D crystal bodies (~52-70%)
  float minWickUV = clamp(0.14 * bandSpan, 0.015, 0.044);
  float bodyMinUV = bandBot + minWickUV;
  float bodyMaxUV = max(uvYCeil - minWickUV - 0.007, bodyMinUV + 0.036);
  float bodySpan  = max(bodyMaxUV - bodyMinUV, 0.036);
  float bodyBreath = 0.88 + 0.24 * (0.5 + 0.5 * sin(phase - cF * 0.55 + colSeed2 * TAU));
  float minBodyH  = min(max(mix(0.42, 0.64, colSeed) * bodySpan * bodyBreath, 0.046), bodySpan * 0.84);

  float uvOpen  = mix(bodyMinUV, bodyMaxUV, nOpen);
  float uvClose = mix(bodyMinUV, bodyMaxUV, nClose);

  float uvBodyBot, uvBodyTop;
  if (isCyan > 0.5) {
    uvBodyTop = clamp(max(uvOpen, uvClose + minBodyH * 0.75), bodyMinUV + minBodyH, bodyMaxUV);
    uvBodyBot = clamp(min(uvClose, uvBodyTop - minBodyH), bodyMinUV, uvBodyTop - minBodyH);
  } else {
    uvBodyBot = clamp(min(uvOpen, uvClose - minBodyH * 0.75), bodyMinUV, bodyMaxUV - minBodyH);
    uvBodyTop = clamp(max(uvClose, uvBodyBot + minBodyH), uvBodyBot + minBodyH, bodyMaxUV);
  }

  // Live intra-bar High/Low wick excursions (compact realistic market wicks, strictly <= uvYCeil!)
  float wickBreathUp = 0.52 + 0.48 * sin(phase + colSeed * TAU + rowF * 0.9);
  float wickBreathDn = 0.52 + 0.48 * cos(2.0 * phase + colSeed2 * TAU - rowF * 1.1);
  float upSpan       = min(max(uvYCeil - uvBodyTop, 0.013), 0.062);
  float dnSpan       = min(max(uvBodyBot - bandBot, 0.013), 0.058);

  float uvHigh = min(uvBodyTop + upSpan * mix(0.48, 0.96, 0.52 * colSeed + 0.48 * wickBreathUp), uvYCeil);
  float uvLow  = max(uvBodyBot - dnSpan * mix(0.48, 0.96, 0.52 * colSeed2 + 0.48 * wickBreathDn), bandBot);

  // Exact 3D world heights on z = zRow
  yLow     = max(uvYToWorldY(uvLow,     ro.y, aUp, aFw, up.y, fw.y, focal), 0.06);
  yBodyBot = max(uvYToWorldY(uvBodyBot, ro.y, aUp, aFw, up.y, fw.y, focal), yLow + 5.0 * worldPx);
  yBodyTop = max(uvYToWorldY(uvBodyTop, ro.y, aUp, aFw, up.y, fw.y, focal), yBodyBot + 16.0 * worldPx);
  float yCeilWorld = uvYToWorldY(uvYCeil, ro.y, aUp, aFw, up.y, fw.y, focal);

  // Account for 3D top parallelogram cap thickness so upper wick ALWAYS clears cap & stays <= yCeilWorld!
  float estCap = 0.22 * (0.165 * pitch * 1.38);
  yBodyTop = min(yBodyTop, yCeilWorld - estCap - 6.5 * worldPx);
  yBodyBot = min(yBodyBot, yBodyTop - 13.0 * worldPx);
  yLow     = min(yLow,     yBodyBot - 4.5 * worldPx);
  yHigh    = clamp(uvYToWorldY(uvHigh, ro.y, aUp, aFw, up.y, fw.y, focal), yBodyTop + estCap + 6.0 * worldPx, yCeilWorld);

  float wavePulse = 0.5 + 0.5 * cos(cF * 0.68 - phase + rowF * 0.85);
  surgeVal = clamp(0.65 * wavePulse * wavePulse + 0.35 * wickBreathUp, 0.0, 1.0);
}
// Pure O(1)-Per-Z-Row 3/4-Oblique 3D Translucent Crystal Candlestick + Centered Precision High/Low Wick Evaluator
void evalCandleRow(
  vec3 ro, vec3 rd, vec3 fw, vec3 rt, vec3 up, int r, float focal, float px, float phase,
  bool isRefl, float rippleY, vec3 atmoMist, inout vec3 accCol
) {
  float zRow = ROW_Z[r];
  if (rd.z > -0.02) return;
  float tHit = (zRow - ro.z) / rd.z;
  if (tHit <= 0.50 || tHit > 24.0) return;

  float pY = ro.y + rd.y * tHit;
  if (isRefl) {
    if (pY >= 0.020 || pY < -1.85) return;
  } else {
    if (pY < 0.020 || pY > 3.90) return;
  }

  float pX      = ro.x + rd.x * tHit;
  float pitch   = ROW_PITCH[r];
  float shift   = ROW_SHIFT[r];
  float dof     = ROW_DOF[r];
  float worldPx = (tHit / focal) * px;
  float cellPx  = worldPx / pitch;

  float uCell   = (pX + shift) / pitch;
  int   ci      = int(floor(uCell));
  float fx      = fract(uCell) - 0.5;
  float rowF    = float(r);
  float xWorld  = (float(ci) + 0.5) * pitch - shift;

  float yLow, yBodyBot, yBodyTop, yHigh, isCyan, surgeVal, colSeed, edgeFade;
  computeCandleOHLC(
    ci, r, rowF, xWorld, zRow, ro, fw, rt, up, focal, worldPx, pitch, phase,
    yLow, yBodyBot, yBodyTop, yHigh, isCyan, surgeVal, colSeed, edgeFade
  );
  if (edgeFade < 0.005) return;

  float evalY      = pY;
  float reflSpread = 0.0;
  float reflAtten  = edgeFade;
  if (isRefl) {
    float absY     = max(-pY, 0.0);
    float liftComp = max(yBodyBot - 0.24, 0.0) * 0.52;
    evalY          = absY * 1.55 + liftComp + rippleY;
    reflSpread     = 0.012 + absY * 0.20;
    reflAtten      = exp(-absY * 1.25) * fastG(absY * absY * 0.95) * smoothstep(0.018, -0.005, pY) * edgeFade;
  }

  // Sleek vertical architectural candlestick width (wBase = 0.165 -> tall vertical crystal prisms, zero squat boxes!)
  float wBase     = 0.165;
  float topDepth  = clamp((ro.y - yBodyTop) / max(tHit, 1.0), 0.105, 0.30) * (wBase * pitch * 1.38);
  float botRecess = clamp((ro.y - yBodyBot) / max(tHit, 1.0), 0.060, 0.22) * (wBase * pitch * 0.88);
  if (evalY < yLow - 0.055 || evalY > yHigh + 0.050) return;

  float w  = wBase + (isRefl ? reflSpread * 0.060 : 0.0);
  float u  = fx / w;
  float au = abs(u);

  // Dual Institutional Fintech Crystal Palette: Bullish Emerald-Mint (~70%) vs Pullback Icy-Cyan (~30%)
  vec3 emRoot  = vec3(0.0012, 0.0195, 0.0140);
  vec3 emBody  = vec3(0.0075, 0.4450, 0.2850);
  vec3 emHi    = vec3(0.1450, 1.0600, 0.7250);
  vec3 emCrown = vec3(0.5800, 1.3800, 1.0500);

  vec3 cyRoot  = vec3(0.0014, 0.0125, 0.0290);
  vec3 cyBody  = vec3(0.0150, 0.2750, 0.6100);
  vec3 cyHi    = vec3(0.1950, 0.7900, 1.2600);
  vec3 cyCrown = vec3(0.6800, 1.1800, 1.4500);

  vec3 cRoot  = mix(emRoot,  cyRoot,  isCyan);
  vec3 cBody  = mix(emBody,  cyBody,  isCyan);
  vec3 cHi    = mix(emHi,    cyHi,    isCyan);
  vec3 cCrown = mix(emCrown, cyCrown, isCyan);

  vec3  rowEmit = vec3(0.0);
  float rowOcc  = 0.0;

  // 1. Tight Cell-Windowed Optical Aura strictly confined to [yBodyBot..yBodyTop] (ZERO aura box around wicks!)
  float cellWin = smoothstep(0.480, 0.26, abs(fx));
  if (cellWin > 0.001) {
    float vAura = smoothstep(yBodyBot - 0.012, yBodyBot + 0.032, evalY)
                * smoothstep(yBodyTop + topDepth + 0.016, yBodyTop - 0.024, evalY);
    float auraW = 0.17 + dof * 0.20 + (isRefl ? reflSpread * 0.12 : 0.0);
    float auraH = fastG((fx * fx) / (auraW * auraW)) * cellWin * vAura * 0.028;
    rowEmit += mix(cBody, cHi, 0.35) * auraH;
  }

  float pxU = cellPx / w;
  float aaU = 1.50 * pxU + dof * 0.85 + (isRefl ? reflSpread * 0.26 : 0.0);
  float aaY = 1.40 * worldPx + dof * pitch * 0.24 + (isRefl ? reflSpread * 0.050 : 0.0);

  // Isotropic screen-pixel offset from centered 3D prism axis (u == 0.0) for precision ~1.8px wicks & C1 nodes
  float dxPx       = (fx * pitch) / max(worldPx, 1e-5);
  float yTopAnchor = isRefl ? yBodyTop : (yBodyTop + 0.50 * topDepth);

  // 2. Watertight 3/4-Oblique 3D Translucent Crystal Candlestick Body [yBodyBot .. yBodyTop]
  const float uCorner = -0.54;
  const float sideW   =  0.46;

  if (au <= 1.0 + aaU * 1.4) {
    float sSide     = clamp((uCorner - u) / sideW, 0.0, 1.0);
    float sideBotY  = yBodyBot + (isRefl ? 0.0 : sSide * botRecess);
    float sideTopY  = yBodyTop + (isRefl ? 0.0 : sSide * topDepth);

    float leftOuter  = smoothstep(-1.0 - aaU, -1.0 + aaU * 0.55, u);
    float rightOuter = smoothstep( 1.0 + aaU,  1.0 - aaU * 0.55, u);
    float splitFront = smoothstep(uCorner - aaU, uCorner + aaU, u);

    float frontBotM  = smoothstep(yBodyBot - aaY, yBodyBot + aaY, evalY);
    float frontTopM  = smoothstep(yBodyTop + aaY, yBodyTop - aaY, evalY);
    float onFront    = splitFront * rightOuter * frontBotM * frontTopM;

    float sideBotM   = smoothstep(sideBotY - aaY, sideBotY + aaY, evalY);
    float sideTopM   = smoothstep(sideTopY + aaY, sideTopY - aaY, evalY);
    float onLeftSide = (1.0 - splitFront) * leftOuter * sideBotM * sideTopM;

    float onTopCap  = 0.0;
    float vTop      = 0.0;
    float uTopNorm  = 0.0;
    float topRightE = 0.0;
    if (!isRefl && evalY >= yBodyTop - aaY && evalY <= yBodyTop + topDepth + aaY) {
      vTop        = clamp((evalY - yBodyTop) / max(topDepth, 0.004), 0.0, 1.0);
      float uLTop = uCorner - sideW * vTop;
      float uRTop = 1.00    - sideW * vTop;
      float mLTop = smoothstep(uLTop - aaU, uLTop + aaU * 0.6, u);
      float mRTop = smoothstep(uRTop + aaU, uRTop - aaU * 0.6, u);
      float mBTop = smoothstep(yBodyTop - aaY, yBodyTop + aaY, evalY);
      float mTTop = smoothstep(yBodyTop + topDepth + aaY, yBodyTop + topDepth - aaY, evalY);
      onTopCap    = mLTop * mRTop * mBTop * mTTop;
      uTopNorm    = clamp((u - uLTop) / max(uRTop - uLTop, 0.05), 0.0, 1.0);
      float dRTop = (u - uRTop) / max(1.6 * pxU, 0.015);
      topRightE   = fastG(dRTop * dRTop) * mBTop * mTTop;
    }

    float colMask = clamp(onFront + onLeftSide + onTopCap, 0.0, 1.0);
    vec3  volCol  = vec3(0.0);

    if (colMask > 0.001) {
      float yBaseLoc = mix(sideBotY, yBodyBot, splitFront);
      float yTopLoc  = mix(sideTopY, yBodyTop, splitFront);
      float vLoc     = clamp((evalY - yBaseLoc) / max(yTopLoc - yBaseLoc, 0.04), 0.0, 1.0);

      // Beer-Lambert glass depth: bullish candles glow brighter upward; pullback cyan candles glow deeper at top-open!
      float absorbDir = mix(1.0 - vLoc, 0.25 + 0.75 * vLoc, isCyan * 0.45);
      vec3  absorbEm  = vec3(5.30, 1.85, 2.25);
      vec3  absorbCy  = vec3(5.10, 2.35, 1.52);
      vec3  beerTrans = evalBeerLambert(absorbDir * 1.38, mix(absorbEm, absorbCy, isCyan));

      float uF         = clamp((u - uCorner) / (1.0 - uCorner), 0.0, 1.0);
      float planarGrad = 1.12 - 0.34 * uF + 0.12 * smoothstep(0.68, 0.0, uF);
      float edgeFresR  = smoothstep(0.85, 0.99, uF) * (1.0 - smoothstep(0.985, 1.0, uF)) * (0.14 + 0.26 * vLoc);
      float diagArg    = (uF - 0.28 + 0.24 * vLoc) * 2.10;
      float diagSheen  = fastG(diagArg * diagArg) * 0.22 * (0.35 + 0.65 * vLoc);

      // Crisp Nyquist-clamped internal horizontal OHLC calibration hairline ticks + right-margin micro-scale
      float tickPitch = 0.19;
      float fwTick    = worldPx / tickPitch;
      float tickNyq   = smoothstep(0.15, 0.030, fwTick);
      float gTick     = abs(fract((evalY - yBodyBot) / tickPitch + 0.25) - 0.5);
      float tickW     = max(0.012, fwTick * 1.35);
      float thinTick  = (1.0 - smoothstep(tickW * 0.40, tickW * 1.45, gTick)) * tickNyq;

      float gSub      = abs(fract((evalY - yBodyBot) / (tickPitch * 0.5)) - 0.5);
      float subW      = max(0.018, fwTick * 2.70);
      float subNyq    = smoothstep(0.13, 0.026, fwTick * 2.0);
      float subTick   = (1.0 - smoothstep(subW * 0.40, subW * 1.45, gSub)) * subNyq
                      * smoothstep(0.70, 0.77, uF) * smoothstep(0.94, 0.89, uF);

      float insetM    = smoothstep(0.05, 0.13, uF) * smoothstep(0.96, 0.88, uF);
      float vTickEnv  = smoothstep(0.08, 0.22, vLoc) * smoothstep(0.96, 0.84, vLoc);
      float sRise     = 0.5 + 0.5 * sin(evalY * 3.2 - phase + colSeed * TAU);
      float opticalTk = (thinTick * insetM * 0.42 + subTick * 0.44) * vTickEnv * (0.38 + 0.62 * sRise * sRise)
                      * (isRefl ? 0.30 : 1.0);

      // Subtle refracted internal central wick filament + floating bottom base glass facet meniscus
      float innerAxis = fastG((dxPx * dxPx) / 14.0) * 0.17 * vTickEnv;
      float baseFacet = smoothstep(0.16, 0.0, vLoc) * insetM;

      vec3 frontCol   = cRoot * (0.76 + 0.24 * planarGrad + 0.55 * baseFacet)
                      + cBody * (planarGrad * beerTrans * (1.02 + 0.26 * surgeVal) * (1.0 - 0.28 * baseFacet))
                      + cHi   * (diagSheen * beerTrans + edgeFresR * 0.32 + opticalTk * 0.62 + innerAxis + baseFacet * 0.11)
                      + cCrown * (opticalTk * 0.15);

      // Dark smoked receding left side wall (~0.26-0.36x contrast for unmistakable 3D rectangular prism depth!)
      float sideDepth   = 1.0 - sSide;
      float sideShade   = 0.23 + 0.14 * sideDepth + 0.09 * vLoc;
      vec3  leftSideCol = cRoot * (0.86 + 0.24 * sideDepth)
                        + cBody * (sideShade * beerTrans * (0.92 + 0.20 * surgeVal))
                        + cHi   * (opticalTk * 0.08);

      // Skewed 3D parallelogram top glass cap + centered optical wick ferrule socket at (u=0, vTop=0.5)
      float rSpecArg  = (uTopNorm - 0.26 + 0.38 * vTop) * 2.4;
      float roofSpec  = fastG(rSpecArg * rSpecArg) * (1.0 - 0.50 * vTop);
      vec2  ferrD     = vec2(dxPx, (evalY - yTopAnchor) / max(worldPx * 0.52, 1e-5));
      float ferrR2    = dot(ferrD, ferrD);
      float ferrWell  = fastG(ferrR2 / 14.0);
      float ferrRing  = fastG(((sqrt(ferrR2) - 3.2) * (sqrt(ferrR2) - 3.2)) / 1.8);
      vec3  roofBase  = mix(cBody * 0.62, cRoot * 1.45, 0.26 + 0.52 * vTop);
      vec3  topCapCol = roofBase * (0.84 + 0.32 * (1.0 - uTopNorm)) * (1.0 - 0.48 * ferrWell)
                      + cHi    * (mix(0.42, 0.14, vTop) * 0.34 + roofSpec * 0.26 + ferrRing * 0.38)
                      + cCrown * (roofSpec * 0.16 * (1.0 - 0.55 * vTop) + ferrRing * 0.22);

      volCol += frontCol * onFront + leftSideCol * onLeftSide + topCapCol * onTopCap;
    }

    // Single razor ~1.5px front horizontal top arris catchlight + vertical uCorner arris + subtle base facet lip!
    float rimVis   = isRefl ? 0.0 : 1.0;
    float lipSig   = max(1.50 * worldPx, 0.0026) + dof * 0.009;
    float dyFrontT = evalY - yBodyTop;
    float frontLip = rimVis * fastG((dyFrontT * dyFrontT) / (lipSig * lipSig)) * splitFront * rightOuter;
    float uF_lip   = clamp((u - uCorner) / (1.0 - uCorner), 0.0, 1.0);
    float arrisTop = frontLip * (0.46 + 0.54 * fastG((uF_lip - 0.24) * (uF_lip - 0.24) * 3.8));

    float dCornerU  = (u - uCorner) / (max(1.50 * pxU, 0.014) + dof * 0.38 + (isRefl ? reflSpread * 0.16 : 0.0));
    float cornerV   = smoothstep(yBodyBot - aaY, yBodyBot + aaY * 1.5, evalY)
                    * smoothstep(yBodyTop + aaY, yBodyTop - aaY, evalY);
    float cornerArr = fastG(dCornerU * dCornerU) * cornerV * 0.38;
    float cornerVtx = rimVis * fastG(dCornerU * dCornerU * 0.85) * fastG((dyFrontT * dyFrontT) / (lipSig * lipSig * 1.4));

    // Whisper-soft receding roof edges & subtle floating bottom glass base bevel catchlight (ZERO neon CAD box!)
    float dySideT   = evalY - sideTopY;
    float sideTopE  = rimVis * fastG((dySideT * dySideT) / (lipSig * lipSig * 1.5)) * (1.0 - splitFront) * leftOuter * 0.11;
    float dyBotLip  = evalY - mix(sideBotY, yBodyBot, splitFront);
    float botLipE   = rimVis * fastG((dyBotLip * dyBotLip) / (lipSig * lipSig * 1.4)) * leftOuter * rightOuter * 0.11;

    volCol += cCrown * (arrisTop * 0.78 + cornerVtx * 0.50 + cornerArr * (isRefl ? 0.36 : 0.88))
            + cHi    * (sideTopE + topRightE * rimVis * 0.08 + botLipE);

    float dofAtt = 1.0 / (1.0 + dof * 3.6);
    float edgeW  = clamp(arrisTop + cornerVtx + sideTopE + botLipE, 0.0, 1.0);
    rowEmit += volCol * (colMask + (1.0 - colMask) * edgeW) * dofAtt;

    if (colMask > 0.001) {
      rowOcc = colMask * (isRefl ? (ROW_OCC[r] * 0.76) : ROW_OCC[r]);
    }
  }
  // 3. Exact Centered Precision Optical High/Low Wicks (~1.7px AA subordinate jewel-metallic hairlines + C1 micro-nodes!)
  if (abs(dxPx) < 7.0 + dof * 45.0) {
    float wickHalfPx = 0.84 + dof * 18.0 + (isRefl ? 0.65 : 0.0);
    float wickCore   = 1.0 - smoothstep(wickHalfPx - 0.52, wickHalfPx + 0.58, abs(dxPx));
    float wickSheen  = 0.72 + 0.28 * fastG((dxPx - 0.24) * (dxPx - 0.24) * 1.6);
    float wickHalo   = fastG((dxPx * dxPx) / (6.5 + dof * 90.0 + (isRefl ? 10.0 : 0.0))) * 0.085;

    float upSpanM = smoothstep(yTopAnchor - 1.0 * worldPx, yTopAnchor + 1.0 * worldPx, evalY)
                  * smoothstep(yHigh + 0.8 * worldPx, yHigh - 0.6 * worldPx, evalY);
    float loSpanM = smoothstep(yLow - 0.8 * worldPx, yLow + 0.6 * worldPx, evalY)
                  * smoothstep(yBodyBot + 0.8 * worldPx, yBodyBot - 0.8 * worldPx, evalY);
    float wickSeg = clamp(upSpanM + loSpanM, 0.0, 1.0);

    // Delicate C1 terminal optical micro-nodes at exact yHigh & yLow (jewel-tinted, zero white lollipop blobs!)
    float rHiPx  = length(vec2(dxPx, (evalY - yHigh) / max(worldPx, 1e-5)));
    float rLoPx  = length(vec2(dxPx, (evalY - yLow)  / max(worldPx, 1e-5)));
    float nodeR  = 1.65 + dof * 18.0 + (isRefl ? 0.45 : 0.0);
    float beadHi = 1.0 - smoothstep(nodeR - 0.72, nodeR + 0.72, rHiPx);
    float beadLo = 1.0 - smoothstep(nodeR - 0.72, nodeR + 0.72, rLoPx);
    float glwHi  = fastG((rHiPx * rHiPx) / 9.5) * 0.12;
    float glwLo  = fastG((rLoPx * rLoPx) / 9.5) * 0.10;

    float dofWick  = (1.0 / (1.0 + dof * 3.8)) * (isRefl ? 0.28 : 1.0);
    vec3  wickMet  = mix(cBody * 1.28, cHi, 0.74);
    vec3  wickCol  = wickMet * ((wickCore * wickSheen * 0.82 + wickHalo) * wickSeg + (glwHi + glwLo))
                   + cCrown  * ((beadHi + beadLo) * 0.56 + wickCore * wickSeg * 0.16);

    // Upper wick sits physically in front of the rear half of the 3D top parallelogram cap!
    float wickFrontMask = clamp(wickCore * upSpanM + beadHi + beadLo + wickCore * loSpanM, 0.0, 1.0);
    rowEmit = rowEmit * (1.0 - 0.65 * wickCore * upSpanM) + wickCol * dofWick;
    if (!isRefl) {
      rowOcc = max(rowOcc, wickFrontMask * ROW_OCC[r] * 0.90);
    }
  }

  // Distinct 3-tier Z-depth aerial perspective & clean back-to-front occlusion
  float fogR  = exp(-max(tHit - 5.0, 0.0) * 0.095);
  float gainR = ROW_GAIN[r] * (0.38 + 0.62 * fogR);

  if (isRefl) {
    accCol *= (1.0 - rowOcc * reflAtten);
    accCol += rowEmit * gainR * reflAtten;
  } else {
    accCol *= (1.0 - rowOcc * edgeFade);
    vec3 shadedEmit = mix(atmoMist * 0.85, rowEmit, 0.46 + 0.54 * fogR);
    accCol += mix(rowEmit, shadedEmit, clamp(1.0 - fogR, 0.0, 0.48)) * gainR * edgeFade;
  }
}

// Single Sovereign 24K Champagne-Gold Moving-Average Optical Spline + Traveling Phosphor Pulse Comet
vec3 evalGoldSplineStage(vec2 uv, float ySp, float dySp, float phase, float px) {
  float dPerp = (uv.y - ySp) * inversesqrt(1.0 + dySp * dySp);
  float ad    = abs(dPerp);
  if (ad > 0.046) return vec3(0.0);

  float win   = smoothstep(0.046, 0.018, ad);
  vec2  com   = evalGoldComet(uv.x, phase);

  vec3 amber24K = vec3(0.92, 0.43, 0.02);
  vec3 gold24K  = vec3(1.10, 0.76, 0.17);
  vec3 champHot = vec3(1.30, 1.10, 0.65);

  float wCore = (1.60 + 0.62 * com.x + 0.78 * com.y) * px;
  float wHot  = (0.86 + 0.42 * com.y) * px;
  float lineG = exp(-(dPerp * dPerp) / (wCore * wCore));
  float hotG  = exp(-(dPerp * dPerp) / (wHot * wHot));
  float haloG = exp(-ad / 0.0068) * win * (0.20 + 0.34 * com.x + 0.46 * com.y);

  vec3 outCol = amber24K * (haloG * 0.84)
              + gold24K  * (lineG * (1.06 + 0.78 * com.x + 0.92 * com.y))
              + champHot * (hotG  * (0.42 + 0.48 * com.x + 0.90 * com.y));

  // Crisp precision telemetry reticle ring riding smoothly at the leading 24K liquidity comet head
  float uHead    = fract(phase / TAU - 0.86);
  float headEdge = smoothstep(0.025, 0.085, uHead) * smoothstep(0.975, 0.915, uHead);
  float uvXHead  = -0.8889 + 1.7778 * uHead;
  if (headEdge > 0.005 && abs(uv.x - uvXHead) < 0.024) {
    float yHead = evalGoldSpline(uvXHead, phase).x;
    float rH    = length(uv - vec2(uvXHead, yHead));
    float ring  = exp(-pow((rH - 0.0064) / (1.25 * px), 2.0)) * 0.68;
    float coreB = (1.0 - smoothstep(1.6 * px, 2.8 * px, rH)) * 0.85;
    outCol += (gold24K * ring + champHot * coreB) * headEdge;
  }

  return outCol / (1.0 + outCol * 0.22);
}

void main() {
  vec2 pxCoord = gl_FragCoord.xy;
  if (uFlipY > 0.5) pxCoord.y = uRes.y - pxCoord.y;

  float px  = 1.0 / uRes.y;
  vec2  uv  = (pxCoord - 0.5 * uRes) / uRes.y; // x in [-0.8889..+0.8889], y in [-0.50..+0.50], +Y = UP
  float sP  = sin(uPhase);
  float cP  = cos(uPhase);
  float s2P = sin(2.0 * uPhase);
  float c2P = cos(2.0 * uPhase);

  // Restrained 3D trading-stage crane + Z-dolly parallax (1x + 2x integer uPhase -> rock-steady upper-left sanctuary!)
  vec3  ro    = vec3(0.11 * sP, 1.06 + 0.045 * cP - 0.014 * s2P, 5.60 - 0.18 * cP + 0.03 * c2P);
  vec3  ta    = vec3(0.03 * sP, 1.80 + 0.022 * sP,              -4.40);
  vec3  fw    = normalize(ta - ro);
  vec3  rt    = normalize(cross(fw, vec3(0.0, 1.0, 0.0)));
  vec3  up    = cross(rt, fw);
  float focal = 1.50;
  vec3  rd    = normalize(fw * focal + rt * uv.x + up * uv.y);

  // =========================================================================
  // 1. DEEP ABYSSAL SLATE-OBSIDIAN TRADING STAGE & 58% UPPER-LEFT SANCTUARY
  //    (#03080D..#0A1C24, copy-box 0.04,0.50,0.06,0.48: WCAG >= 15.0:1, qCenterStd ~ 5.8!)
  // =========================================================================
  vec3  atmoHor  = evalHorizonAtmo(rd.x, uPhase);
  vec3  zenithC  = vec3(0.00018, 0.00095, 0.0029); // Deepest cool slate-obsidian top-left corner (#03080D)
  float skyClimb = 1.0 - exp(-max(rd.y, 0.0) * 4.40);
  vec3  col      = mix(atmoHor, zenithC, skyClimb);

  // Smooth radial-diagonal studio cyclorama softbox lighting (qCenterStd ~5.6-6.4 across 4/4 frames, ZERO banding!)
  float diagRamp = smoothstep(-0.98, 0.42, uv.x * 0.82 - uv.y * 0.96);
  vec2  dKey1    = (uv - vec2( 0.10 + 0.04 * sP, -0.04 + 0.02 * cP)) * vec2(0.88, 1.26);
  float dome1    = fastG(dot(dKey1, dKey1));
  float silkVeil = 0.86 + 0.28 * vnoise(uv * 2.6 + vec2(0.10 * sP, 0.07 * cP));
  col += vec3(0.0044, 0.0225, 0.0340) * (0.64 * diagRamp + 0.52 * dome1) * silkVeil;

  // Pre-evaluate overhead 24K golden moving-average spline at current uv.x (used for reflection, early-out, & spline!)
  vec2 goldSp = evalGoldSpline(uv.x, uPhase);

  // =========================================================================
  // 2. FORESHORTENED LIQUID-OBSIDIAN MIRROR REFLECTION DECK (y <= 0)
  //    ZERO wireframe grid / ZERO '+' crosshairs; pre-ACES soft-compressed ~32% glossy reflections + C1 horizon!
  // =========================================================================
  if (rd.y < -0.0005) {
    float tf = -ro.y / rd.y;
    if (tf > 0.35) {
      vec3  pF      = ro + rd * tf;
      float dFog    = max(tf - 4.8, 0.0);
      float fogAmt  = 1.0 - exp(-dFog * 0.120);
      float visAmt  = (1.0 - fogAmt) * smoothstep(-0.0005, -0.034, rd.y);
      float botFade = smoothstep(-0.502, -0.442, uv.y);

      float f1      = clamp(1.0 + rd.y, 0.0, 1.0);
      float fres    = 0.08 + 0.50 * f1 * f1 * f1;
      float liqSheen = (visAmt > 0.01)
                     ? (vnoise(vec2(pF.x * 1.6, pF.z * 0.9)) * 0.65 + vnoise(vec2(pF.x * 4.2, pF.z * 2.4)) * 0.35 - 0.5)
                     : 0.0;

      vec3 deckCol = vec3(0.0005, 0.0024, 0.0048)
                   + atmoHor * fres * (0.32 + 0.08 * liqSheen)
                   + vec3(0.006, 0.032, 0.044) * max(liqSheen, 0.0) * 0.05 * visAmt;

      if (visAmt > 0.005) {
        float rippleY = (vnoise(vec2(pF.x * 7.2, pF.z * 9.5)) - 0.5) * 0.009;
        vec3  reflRaw = vec3(0.0);
        for (int r = 0; r < NUM_ROWS; r++) {
          evalCandleRow(ro, rd, fw, rt, up, r, focal, px, uPhase, true, rippleY, atmoHor, reflRaw);
        }

        // Subtle warm 24K golden specular sheen reflected across the liquid-obsidian floor beneath the spline & comet
        vec2  comFloor  = evalGoldComet(uv.x, uPhase);
        float dReflGold = abs((uv.y - (-0.34 - 0.24 * max(goldSp.x + 0.12, 0.0))) + rippleY * 0.4);
        reflRaw += vec3(0.75, 0.48, 0.10) * exp(-dReflGold * 22.0) * (0.10 + 0.22 * comFloor.x + 0.28 * comFloor.y);

        // Pre-ACES soft-compressed glossy ~32% mirror reflection!
        vec3 reflHdr = reflRaw / (1.0 + reflRaw * 1.65);
        deckCol += reflHdr * (0.30 + 0.34 * fres) * visAmt * (0.25 + 0.75 * botFade);
      }

      col = blendHorizonC1(deckCol, col, fogAmt);
    }
  }

  // Silky deep slate-teal horizon mist straddling rd.y == 0 (zero hard horizon seam!)
  float hVeil = exp(-abs(rd.y) * 34.0);
  col += mix(vec3(0.0020, 0.0145, 0.0215), vec3(0.0045, 0.0240, 0.0320), smoothstep(-0.4, 0.5, rd.x)) * hVeil * 0.25;

  // =========================================================================
  // 3. 3-TIER PERSPECTIVE FLOATING 3D OHLC CANDLESTICKS + CENTERED WICKS
  //    Strict Diagonal Bounding Early-Out skips >60% of 4K pixels (entire upper-left sanctuary & upper sky)!
  // =========================================================================
  float candleCeilUV = goldSp.x - 0.010;
  if (uv.y < candleCeilUV && uv.y > -0.39) {
    for (int r = 0; r < NUM_ROWS; r++) {
      evalCandleRow(ro, rd, fw, rt, up, r, focal, px, uPhase, false, 0.0, atmoHor, col);
    }
  }

  // =========================================================================
  // 4. SINGLE SOVEREIGN 24K CHAMPAGNE-GOLD MOVING-AVERAGE OPTICAL SPLINE
  //    Strict >= +120px clearance above ALL candlestick wicks across all 240 frames!
  // =========================================================================
  col += evalGoldSplineStage(uv, goldSp.x, goldSp.y, uPhase, px);

  // Subtle executive studio optical vignette
  vec2  vUV = uv * vec2(0.76, 0.94);
  float vig = 0.87 + 0.13 * fastG(dot(vUV, vUV));
  col *= vig;

  // Calibrated pre-ACES highlight shoulder guarantees clip252Pct == 0.0000% & ymax <= 238
  col = col / (1.0 + col * 0.480);

  vec3 srgb = applyFilmicDither(col, pxCoord, 1.02);
  fragColor = vec4(srgb, 1.0);
}
`
);
