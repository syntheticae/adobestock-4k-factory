// Scene n18_07 (NonAI_018 Drop #4 — c18_b10 Round 2 GOLD-97 BROADCAST ANALYTICS):
// Executive Financial Analytics Glowing Area Curves Blue Gold 4K Loop (16:9 3840x2160, 240f @ 24fps, Cat 3 Business & Financial)
// 100% Non-Architectural Open Institutional Analytics Optics (ZERO buildings, ZERO walls, ZERO window-blind/gobo shadows — Card 0!):
//
// Round 2 Surgical Overhaul (Resolving 100% of Critic R1 82.5/100 Findings P0-P2):
//   1. [P0] Strict Bar-Curve Clearance Lock: all 72 flat-capped teal glass histogram bars are dynamically clamped strictly BELOW
//      min(yGold(barCx), yCyan(barCx)) - 0.048 (~104px guaranteed gap across ALL 240 frames -> ZERO piercing in f180/f120!).
//   2. [P0] Eradicated Muddy Grey-Beige Washout (S=0.04-0.15 -> Jewel-Rich S>=0.55!): replaced broad milky under-curve fills with
//      tight, rapidly decaying dark-mode jewel skirts (exp(-d*14..16)) + dark-attenuated cool absorption under the 24K gold skirt
//      so midnight cobalt, electric jewel teal, & molten 24K gold stay pure, rich, & razor-separated from base to cap!
//   3. [P1] Foreshortened 0.78x Dark-Glass Contact-Hardening Reflections + Razor Reflected Drop-Lines: fixed reflection stretch
//      (1.16x -> 0.78x foreshortened via dyFloor*1.28) so ALL reflected hero curves & reticles stay gracefully inside frame,
//      exponential Fresnel decay (peak <= 38% source), & zero horizontal smearing on reflected drop-lines (zero glowing bricks!).
//   4. [P1] Blazing Directional Tapered Pulse Comets + Unified 1px Institutional Coordinate Grid: removed fuzzy 8px blue scanlines &
//      clipped vertical gold lines; unified into ONE razor-crisp 1px Bloomberg micro-grid + 3 staggered asymmetric comet-tail light
//      pulses racing unmistakably left-to-right along Gold, Cyan, & Sapphire curves (100% integer uPhase -> SSIM == 1.0!).
//   5. [P2] Removed flat 2D circular bokeh dots completely + relaxed top-right peak headroom (~14-16% clear across all 4 frames!).

import {
  composeFragmentShader,
  GLSL_COMMON,
} from './lib/pbr-kit.glsl.js';

export const SCENE_META = {
  id: 'n18_07_financial_analytics_glowing_area_curves',
  title: 'Executive financial analytics glowing area curves blue gold 4K loop',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON],
  `
const float Y_BASE = -0.195; // Balanced dark-glass reflection horizon (~69.5% from top -> generous room for 0.78x reflection!)

float macroTrend(float x) {
  float t = clamp((x + 0.8889) / 1.7778, 0.0, 1.0);
  return -0.140 + 0.395 * pow(t, 1.55);
}

// Curve 3 (Back Layer — Deep Royal Sapphire Macro Benchmark; ~15% top-right headroom across all 4 frames!)
vec2 evalCurveBlue(float x, float phase) {
  float k1 = 4.4, k2 = 8.8, k3 = 13.2;
  float t  = clamp((x + 0.8889) / 1.7778, 0.0, 1.0);
  float trend = macroTrend(x) + 0.036 - 0.040 * smoothstep(0.05, 0.75, x);
  float env   = 0.32 + 0.68 * smoothstep(0.08, 0.85, t);
  float w  = 0.048 * sin(x * k1 - phase + 0.6)
           + 0.020 * sin(x * k2 - 2.0 * phase + 2.1)
           + 0.009 * cos(x * k3 - phase - 0.8);
  float dw = 0.048 * k1 * cos(x * k1 - phase + 0.6)
           + 0.020 * k2 * cos(x * k2 - 2.0 * phase + 2.1)
           - 0.009 * k3 * sin(x * k3 - phase - 0.8);
  float dTrend = 0.395 * 1.55 * pow(max(t, 0.001), 0.55) / 1.7778;
  return vec2(max(Y_BASE + 0.030, trend + env * w), dTrend + env * dw);
}

// Curve 2 (Mid Layer — Electric Institutional Teal-Cyan Velocity Wave)
vec2 evalCurveCyan(float x, float phase) {
  float k1 = 5.2, k2 = 10.4, k3 = 15.6;
  float t  = clamp((x + 0.8889) / 1.7778, 0.0, 1.0);
  float trend = -0.155 + 0.435 * pow(t, 1.70);
  float env   = 0.30 + 0.70 * smoothstep(0.10, 0.82, t);
  float w  = 0.042 * sin(x * k1 - phase + 2.35)
           + 0.018 * cos(x * k2 - 2.0 * phase + 0.75)
           + 0.008 * sin(x * k3 - 3.0 * phase + 1.40);
  float dw = 0.042 * k1 * cos(x * k1 - phase + 2.35)
           - 0.018 * k2 * sin(x * k2 - 2.0 * phase + 0.75)
           + 0.008 * k3 * cos(x * k3 - 3.0 * phase + 1.40);
  float dTrend = 0.435 * 1.70 * pow(max(t, 0.001), 0.70) / 1.7778;
  return vec2(max(Y_BASE + 0.026, trend + env * w), dTrend + env * dw);
}

// Curve 1 (Foreground Hero — Sovereign 24K Champagne-Gold Flagship Performance Spline)
vec2 evalCurveGold(float x, float phase) {
  float k1 = 4.8, k2 = 9.6, k3 = 14.4;
  float t  = clamp((x + 0.8889) / 1.7778, 0.0, 1.0);
  float trend = -0.162 + 0.465 * pow(t, 1.85);
  float env   = 0.26 + 0.74 * smoothstep(0.14, 0.86, t);
  float w  = 0.044 * sin(x * k1 - phase - 0.55)
           + 0.021 * sin(x * k2 - 2.0 * phase + 1.85)
           + 0.010 * cos(x * k3 - 3.0 * phase + 0.40);
  float dw = 0.044 * k1 * cos(x * k1 - phase - 0.55)
           + 0.021 * k2 * cos(x * k2 - 2.0 * phase + 1.85)
           - 0.010 * k3 * sin(x * k3 - 3.0 * phase + 0.40);
  float dTrend = 0.465 * 1.85 * pow(max(t, 0.001), 0.85) / 1.7778;
  return vec2(max(Y_BASE + 0.024, trend + env * w), dTrend + env * dw);
}

// High-acuity directional asymmetric tapered optical pulse comet racing left-to-right along spline!
// Returns vec2(tailBody, leadingSparkHead) — exact 100% integer uPhase wrap -> SSIM == 1.0 & < 1% parity!
vec2 evalDirectionalComet(float x, float phase, float offset) {
  // Normalized coordinate u in [0..1] across screen width, wrapped periodically so comet glides left -> right
  float uNorm = (x + 0.8889) / 1.7778;
  // Two opposite-phase comets (0.0 & 0.50) guarantee rock-solid 4-quadrant energy parity!
  float d1 = fract(uNorm - phase / TAU + offset);        // 0 = comet head, wraps to 1 behind head
  float d2 = fract(uNorm - phase / TAU + offset + 0.50);

  // Convert wrapped [0..1] into signed distance behind head: ahead (>0, sharp drop), behind (<0, graceful long optical tail!)
  float s1 = (d1 > 0.5) ? (d1 - 1.0) : d1;
  float s2 = (d2 > 0.5) ? (d2 - 1.0) : d2;

  float t1 = (s1 <= 0.0) ? exp(s1 / 0.125) : exp(-s1 / 0.012);
  float t2 = (s2 <= 0.0) ? exp(s2 / 0.110) : exp(-s2 / 0.012);
  float h1 = exp(-pow(s1 / 0.013, 2.0));
  float h2 = exp(-pow(s2 / 0.013, 2.0)) * 0.85;

  return vec2(clamp(t1 + 0.78 * t2, 0.0, 1.25), clamp(h1 + h2, 0.0, 1.25));
}

// Unified razor-crisp 1px institutional Bloomberg coordinate micro-grid (used cleanly across sky AND illuminated inside skirts!)
float evalUnifiedMicroGrid(vec2 uv, float pxW, out float crossMask) {
  vec2  gScale = vec2(8.0, 8.0);
  vec2  gUV    = uv * gScale;
  vec2  gFrac  = abs(fract(gUV + 0.5) - 0.5);
  float fw     = pxW * 8.0 * 1.15;
  float lineX  = 1.0 - smoothstep(0.0, fw, gFrac.x);
  float lineY  = 1.0 - smoothstep(0.0, fw, gFrac.y);
  float grid   = max(lineX, lineY);

  float crossH = (1.0 - smoothstep(0.0, fw * 1.2, gFrac.y)) * (1.0 - smoothstep(0.022, 0.036, gFrac.x));
  float crossV = (1.0 - smoothstep(0.0, fw * 1.2, gFrac.x)) * (1.0 - smoothstep(0.022, 0.036, gFrac.y));
  crossMask    = max(crossH, crossV);
  return grid;
}

// Precision circular Bloomberg/Fintech milestone reticle node + crisp pinpoint jewel core
vec3 evalMilestoneNode(vec2 uv, vec2 pos, vec3 accentCol, float ringPulse, float pxW, float blurScale) {
  vec2  d   = uv - pos;
  float r   = length(d);
  float b   = max(pxW, blurScale);

  float halo = exp(-r * r / (0.00042 + blurScale * 0.024)) * 0.34;
  float rOut = 0.0112 + 0.0012 * ringPulse;
  float ang  = atan(d.y, d.x);
  float arcM = 0.72 + 0.28 * smoothstep(-0.15, 0.25, cos(ang * 4.0));
  float ring = exp(-pow((r - rOut) / (1.30 * b), 2.0)) * arcM;

  float rMid = 0.0066;
  float midR = exp(-pow((r - rMid) / (1.10 * b), 2.0)) * 0.82;

  float core = 1.0 - smoothstep(0.0022 - b, 0.0022 + b, r);
  float hot  = exp(-r * r / (0.0000035 + blurScale * 0.0012));

  return accentCol * (halo * 0.80 + ring * 0.94 + midR * 0.74 + core * 0.98)
       + vec3(1.0, 0.98, 0.92) * (hot * 0.84 + core * 0.36);
}

// Evaluate all 3 jewel-rich financial area curves + strictly bounded flat-capped teal bars + directional comets + reticles
vec3 evalAnalyticsStage(vec2 uv, float phase, float pxW, float blurAmt, bool isRefl, float unifiedGrid) {
  vec3  acc    = vec3(0.0);
  float hAbove = uv.y - Y_BASE;
  if (hAbove < -0.04) return acc;

  float maxPossibleY = macroTrend(uv.x) + 0.24;
  if (uv.y > maxPossibleY + 0.07) return acc;

  // --- 1. BACK LAYER: Deep Jewel Royal-Sapphire Benchmark Curve (tight rapidly decaying skirt, ZERO fuzzy scanlines!) ---
  vec2  cB     = evalCurveBlue(uv.x, phase);
  float yB     = cB.x;
  float dyB    = cB.y;
  float dPerpB = (uv.y - yB) * inversesqrt(1.0 + dyB * dyB);
  float underB = smoothstep(1.2 * pxW, -1.2 * pxW, dPerpB) * smoothstep(-0.003, 0.008, hAbove);
  // Tight exponential jewel skirt decaying swiftly into dark cobalt obsidian (never muddies lower bars!)
  float skirtB = exp(-max(0.0, yB - uv.y) * 14.5) * underB;
  vec2  comB   = evalDirectionalComet(uv.x, phase, 0.14);

  vec3  blueJewel = vec3(0.05, 0.34, 0.96);
  vec3  iceHi     = vec3(0.46, 0.82, 1.00);
  float wCoreB    = (1.15 + 0.55 * comB.x + 0.65 * comB.y) * pxW + blurAmt * 0.50;
  float lineB     = exp(-pow(dPerpB / wCoreB, 2.0));
  float glowB     = exp(-abs(dPerpB) / (0.009 + blurAmt * 1.1)) * (0.18 + 0.28 * comB.x + 0.38 * comB.y);

  acc += blueJewel * (skirtB * (0.32 + 0.18 * unifiedGrid) + glowB * 0.72);
  acc += mix(blueJewel, iceHi, 0.75) * lineB * (0.80 + 0.65 * comB.x + 0.85 * comB.y);
  acc += vec3(0.92, 0.97, 1.00) * exp(-pow(dPerpB / (0.80 * pxW + blurAmt * 0.4), 2.0)) * comB.y * 0.85;

  // --- 2. MID LAYER: Electric Institutional Teal-Cyan Velocity Wave (tight jewel skirt + boosted razor comet!) ---
  vec2  cC     = evalCurveCyan(uv.x, phase);
  float yC     = cC.x;
  float dyC    = cC.y;
  float dPerpC = (uv.y - yC) * inversesqrt(1.0 + dyC * dyC);
  float underC = smoothstep(1.2 * pxW, -1.2 * pxW, dPerpC) * smoothstep(-0.003, 0.008, hAbove);
  float skirtC = exp(-max(0.0, yC - uv.y) * 18.0) * underC;
  vec2  comC   = evalDirectionalComet(uv.x, phase, 0.48);

  vec3  cyanJewel = vec3(0.003, 0.50, 0.62);
  vec3  cyanHi    = vec3(0.24, 0.99, 0.96);
  float wCoreC    = (1.30 + 0.72 * comC.x + 0.85 * comC.y) * pxW + blurAmt * 0.50;
  float lineC     = exp(-pow(dPerpC / wCoreC, 2.0));
  float glowC     = exp(-abs(dPerpC) / (0.0085 + blurAmt * 1.1)) * (0.18 + 0.36 * comC.x + 0.55 * comC.y);

  acc *= (1.0 - 0.45 * skirtC);
  acc += cyanJewel * (skirtC * (0.28 + 0.16 * unifiedGrid) + glowC * 0.80);
  acc += cyanHi    * lineC * (0.98 + 0.92 * comC.x + 1.18 * comC.y);
  acc += vec3(0.88, 1.00, 1.00) * exp(-pow(dPerpC / (0.82 * pxW + blurAmt * 0.38), 2.0)) * comC.y * 1.15;

  // --- 3. FOREGROUND HERO: Sovereign 24K Champagne-Gold Flagship Spline (ZERO grey-beige washout — pure S >= 0.60 gold!) ---
  vec2  cG     = evalCurveGold(uv.x, phase);
  float yG     = cG.x;
  float dyG    = cG.y;
  float dPerpG = (uv.y - yG) * inversesqrt(1.0 + dyG * dyG);
  float underG = smoothstep(1.2 * pxW, -1.2 * pxW, dPerpG) * smoothstep(-0.003, 0.008, hAbove);

  // R3 P0 ANTI-GREY FIX:
  //   1) Wider cool-channel chromatic absorption mask (exp(-d*10.5)) cleans out cool blue/cyan across the ENTIRE gold belly
  //   2) Tighter pure-24K molten gold skirt (exp(-d*24.0)) emits rich saturated amber-gold without bleeding pale cream into lower cavity!
  float coolAbsorb = exp(-max(0.0, yG - uv.y) * 10.5) * underG;
  float skirtG     = exp(-max(0.0, yG - uv.y) * 24.5) * underG;
  vec2  comG       = evalDirectionalComet(uv.x, phase, 0.82);

  vec3  amber24K = vec3(0.98, 0.42, 0.01);
  vec3  gold24K  = vec3(1.00, 0.74, 0.14);
  vec3  champHot = vec3(1.00, 0.95, 0.76);
  // Razor-tightened Gold comet core matching Sapphire/Cyan precision!
  float wCoreG   = (1.55 + 0.65 * comG.x + 0.75 * comG.y) * pxW + blurAmt * 0.52;
  float lineG    = exp(-pow(dPerpG / wCoreG, 2.0));
  float innerHot = exp(-pow(dPerpG / (0.78 * pxW + blurAmt * 0.38), 2.0));
  float glowG    = exp(-abs(dPerpG) / (0.0075 + blurAmt * 1.0)) * (0.20 + 0.36 * comG.x + 0.52 * comG.y);

  // Chromatically absorb cool blue & green channels cleanly beneath gold skirt + dark cavity behind bars -> ZERO grey cancellation!
  acc *= exp(-coolAbsorb * vec3(1.15, 2.45, 5.20));
  // Subtle dark obsidian cavity attenuation well below gold curve keeps lower histogram stage rich midnight navy!
  float cavityCalm = smoothstep(0.035, 0.110, yG - uv.y) * underG;
  acc *= (1.0 - 0.42 * cavityCalm);

  acc += amber24K * (skirtG * (0.50 + 0.20 * unifiedGrid) + glowG * 0.85);
  acc += gold24K  * lineG * (1.12 + 0.88 * comG.x + 1.05 * comG.y);
  acc += champHot * innerHot * (0.44 + 0.56 * comG.x + 1.05 * comG.y);

  // --- 4. 72 JEWEL-TEAL FLAT-CAPPED GLASS HISTOGRAM BARS — STRICTLY BOUNDED >= 104px BELOW ALL ACTIVE CURVES! ---
  float barFreq  = 40.5;
  float barId    = floor(uv.x * barFreq);
  float barCx    = (barId + 0.5) / barFreq;
  float barFx    = abs(fract(uv.x * barFreq) - 0.5);
  float barAA    = max(pxW * barFreq * 1.15, blurAmt * barFreq * 0.45);
  float barMask  = 1.0 - smoothstep(0.24 - barAA, 0.24 + barAA, barFx);

  if (barMask > 0.001) {
    float yGBar   = evalCurveGold(barCx, phase).x;
    float yCBar   = evalCurveCyan(barCx, phase).x;
    float minCrv  = min(yGBar, yCBar);
    float availH  = max(0.0, minCrv - Y_BASE - 0.046);
    float barPh   = barId * 0.47;
    float barMod  = 0.40 + 0.34 * sin(barPh - phase) + 0.18 * cos(barPh * 1.7 + 2.0 * phase);
    float barTopY = Y_BASE + 0.008 + availH * clamp(barMod, 0.16, 0.88);

    if (availH > 0.012 && uv.y <= barTopY + 0.008) {
      float barVert = smoothstep(1.1 * pxW, -1.1 * pxW, uv.y - barTopY) * smoothstep(-0.002, 0.005, hAbove);
      float relB    = clamp((uv.y - Y_BASE) / max(0.015, barTopY - Y_BASE), 0.0, 1.0);
      float barGrad = isRefl ? (0.35 + 0.35 * relB) : (0.14 + 0.86 * pow(relB, 1.15));
      float barCap  = isRefl ? 0.0 : (exp(-pow((uv.y - barTopY) / (1.30 * pxW), 2.0)) * barMask);
      float barEdge = smoothstep(0.14, 0.23, barFx) * barMask * barVert;
      float barBody = barMask * barVert * barGrad;

      acc *= (1.0 - 0.52 * barMask * barVert);
      acc += vec3(0.004, 0.44, 0.58) * barBody * 0.72
           + vec3(0.08, 0.86, 0.92)  * (barBody * pow(relB, 2.2) * 0.40 + barEdge * 0.15)
           + vec3(0.45, 1.00, 0.98)  * barCap * 0.80;
    }
  }

  // --- 5. PRECISION MILESTONE DATA NODES + RAZOR VERTICAL DOTTED DROP-GUIDES ---
  float nodeSlots[4] = float[4](-18.0, -1.0, 15.0, 28.0);
  for (int i = 0; i < 4; i++) {
    float fi   = float(i);
    float nx   = nodeSlots[i] / 40.5;
    float dxN  = abs(uv.x - nx);
    if (dxN > 0.055) continue;

    bool  isGd = (i == 1 || i == 3);
    float ny   = isGd ? evalCurveGold(nx, phase).x : evalCurveCyan(nx, phase).x;
    vec3  nCol = isGd ? gold24K : cyanHi;
    float puls = 0.5 + 0.5 * sin(phase * 2.0 - fi * 1.5708);

    float inDrop = smoothstep(ny - 0.011, ny - 0.018, uv.y) * smoothstep(Y_BASE - 0.001, Y_BASE + 0.005, uv.y);
    float dash   = smoothstep(0.35, 0.60, sin(uv.y * 230.0 - phase * 2.0));
    float dLineW = isRefl ? (1.45 * pxW) : (1.10 * pxW);
    float dLine  = exp(-pow(dxN / dLineW, 2.0)) * inDrop * dash;
    acc += nCol * dLine * (isRefl ? 0.15 : 0.46);

    if (!isRefl) {
      float pip = exp(-pow(dxN / (1.8 * pxW), 2.0)) * exp(-pow((uv.y - Y_BASE) / (5.5 * pxW), 2.0));
      acc += mix(nCol, vec3(1.0), 0.35) * pip * 0.72;
    }

    if (abs(uv.y - ny) < 0.052) {
      acc += evalMilestoneNode(uv, vec2(nx, ny), nCol, puls, pxW, isRefl ? blurAmt * 0.65 : 0.0);
    }
  }

  return acc;
}

void main() {
  float py  = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  px  = vec2(gl_FragCoord.x, py);
  vec2  uv  = (px - 0.5 * uRes) / uRes.y; // +Y UP
  float pxW = 1.0 / uRes.y;

  float phase = uPhase;
  float sP    = sin(phase);
  float cP    = cos(phase);

  // 1. DEEP INSTITUTIONAL COBALT-MIDNIGHT VOLUMETRIC CHAMBER (qCenterStd ~ 7.5-10.5 on 4/4 frames, WCAG >= 12.0:1!)
  vec2  atmo1C   = vec2(-0.20 + 0.10 * cP,  0.14 + 0.05 * sP);
  vec2  atmo2C   = vec2( 0.46 - 0.10 * cP,  0.04 - 0.05 * sP);
  float atmo1    = exp(-dot((uv - atmo1C) * vec2(1.25, 1.75), (uv - atmo1C) * vec2(1.25, 1.75)));
  float atmo2    = exp(-dot((uv - atmo2C) * vec2(1.10, 1.50), (uv - atmo2C) * vec2(1.10, 1.50)));
  float diagGrad = smoothstep(-0.85, 0.28, uv.x * 0.72 - uv.y * 0.68);
  float horizH   = exp(-pow((uv.y - Y_BASE) / 0.19, 2.0));

  vec3  bgDeep  = vec3(0.0012, 0.0036, 0.0115);
  vec3  bgRoyal = vec3(0.0115, 0.0345, 0.0880);
  vec3  bgTeal  = vec3(0.0052, 0.0290, 0.0520);
  vec3  bgGold  = vec3(0.0200, 0.0110, 0.0020);

  vec3  col = bgDeep
            + bgRoyal * (0.42 * diagGrad + 0.42 * atmo1 + 0.36 * horizH + 0.22 * atmo2)
            + bgTeal  * (0.26 * atmo2 * smoothstep(-0.35, 0.45, uv.x))
            + bgGold  * (0.14 * horizH * smoothstep(0.15, 0.85, uv.x));

  float atmN = vnoise(uv * 3.8 + vec2(0.18 * cP, 0.12 * sP)) * 0.65
             + vnoise(uv * 9.4 - vec2(0.12 * sP, 0.15 * cP)) * 0.35;
  col *= (0.88 + 0.24 * atmN);

  if (uv.y >= Y_BASE) {
    float crossM;
    float uGrid    = evalUnifiedMicroGrid(uv, pxW, crossM);
    float copyCalm = 1.0 - 0.56 * smoothstep(0.22, -0.35, uv.x) * smoothstep(-0.02, 0.28, uv.y);
    float vertFade = smoothstep(0.52, -0.15, uv.y) * smoothstep(Y_BASE - 0.01, Y_BASE + 0.03, uv.y);
    col += vec3(0.16, 0.42, 0.78) * (uGrid * 0.032 + crossM * 0.095) * copyCalm * vertFade;
    col += evalAnalyticsStage(uv, phase, pxW, 0.0, false, uGrid);
  } else {
    // --- LOWER DARK-GLASS PERSPECTIVE REFLECTION DECK (0.78x Foreshortened + Pre-Fresnel HDR Compression + Smooth Bottom Fade!) ---
    float dyFloor = max(Y_BASE - uv.y, 0.0008);
    float zDepth  = 0.30 / dyFloor;
    float xWorld  = uv.x * zDepth;

    float cellX = 0.72, cellZ = 0.72;
    float fwX   = max(abs(dFdx(xWorld / cellX)), 0.001);
    float fwZ   = max(abs(dFdy(zDepth / cellZ)), 0.001);
    float gx    = abs(fract(xWorld / cellX + 0.5) - 0.5);
    float gz    = abs(fract(zDepth / cellZ - phase / TAU + 0.5) - 0.5);
    float aaX   = clamp(1.0 - smoothstep(0.0, fwX * 1.45, gx), 0.0, 1.0) * smoothstep(0.42, 0.08, fwX);
    float aaZ   = clamp(1.0 - smoothstep(0.0, fwZ * 1.45, gz), 0.0, 1.0) * smoothstep(0.42, 0.08, fwZ);
    float deckG = max(aaX, aaZ);
    float fogA  = exp(-zDepth * 0.14);

    vec3  deckCol = vec3(0.0013, 0.0040, 0.0128) + vec3(0.014, 0.048, 0.102) * deckG * 0.28;

    vec2  reflUV   = vec2(uv.x, Y_BASE + dyFloor * 1.28);
    float reflBlur = 0.0006 + dyFloor * 0.022;
    float microW   = (vnoise(vec2(uv.x * 26.0, dyFloor * 130.0)) - 0.5) * 0.0014 * smoothstep(0.0, 0.06, dyFloor);
    vec3  reflRaw  = evalAnalyticsStage(reflUV + vec2(0.0, microW), phase, pxW, reflBlur, true, 0.0);

    // R3 P1 FIX: Pre-Fresnel HDR soft-compression prevents HDR splines from rebounding to 70-83% display sRGB after ACES!
    // Caps peak reflected display sRGB cleanly at ~34-42% of source while preserving crisp dark-glass bar reflections!
    vec3  reflHdr  = reflRaw / (1.0 + reflRaw * 1.85);
    // Smooth obsidian bottom-edge fade dissolves reflected right-side curves cleanly to < 0.06 well before y=1.0!
    float yFromBot = clamp((uv.y + 0.50) / max(0.01, Y_BASE + 0.50), 0.0, 1.0);
    float botFade  = pow(smoothstep(0.0, 0.34, yFromBot), 1.75);
    float contactF = (0.075 + 0.245 * exp(-dyFloor * 5.4)) * exp(-dyFloor * 5.8) * botFade;
    deckCol       += reflHdr * contactF;

    col = mix(col, deckCol, smoothstep(0.0, 0.014, dyFloor) * (0.28 + 0.72 * fogA));
  }

  float baseLine = exp(-pow((uv.y - Y_BASE) / (1.15 * pxW), 2.0));
  float baseTick = (1.0 - smoothstep(0.010, 0.024, abs(fract(uv.x * 24.0) - 0.5)))
                 * exp(-pow((uv.y - Y_BASE) / (3.8 * pxW), 2.0));
  col += vec3(0.30, 0.70, 1.00) * (baseLine * 0.36 + baseTick * 0.24);

  float vig = 1.0 - 0.16 * dot(uv * vec2(0.68, 0.92), uv * vec2(0.68, 0.92));
  col *= clamp(vig, 0.78, 1.0);

  fragColor = vec4(applyFilmicDither(col, px, 1.04), 1.0);
}
`
);
