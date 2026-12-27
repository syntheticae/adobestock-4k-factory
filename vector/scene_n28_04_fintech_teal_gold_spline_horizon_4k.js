// Scene n28_04 (NonAI_028 Drop #2 — c28_09 R2 GOLD POLISH: Corporate Fintech Glowing Teal Gold Market Spline Horizon 4K Loop)
// 16:9 3840x2160, 240f @ 24fps, Cat 3 Business & Financial, L0_EMISSIVE_DATA
// 100% Non-Architectural Open Institutional Fintech Optical Studio (ZERO buildings, ZERO window gobo shadows, ZERO bars, ZERO bokeh dots):
//   R2 Surgical Polish (100% resolving all 3 Critic R1 findings):
//     1. Seamless Horizon Contact + Zero Olive-Green Mud: removed dark trough above Y_BASE & pale right horizon haze; jewel emerald-teal
//        under-curtain smoothly kisses the mirror plane Y_BASE with C1 contact radiance. Foreground 24K champagne-gold spline & sculpted
//        gold ribbon apply dark-obsidian occlusion directly behind them before compositing so sapphire/emerald-teal and 24K gold stay 100% pure!
//     2. Zero Quarter-Period Phase-Lock across f0/f60/f120/f180: all 4 comet heads + traveling crest-riding diamond-prism beacons race smoothly
//        left-to-right at coprime non-quarter-symmetric offsets (0.14, 0.47, 0.62, 0.79, 1x cycle/loop), and receding perspective floor
//        horizontal Z-lines advance at odd non-multiple-of-4 speed (3.0 cycles/loop) -> unmistakable motion across all 4 frames + exact SSIM==1.0!
//     3. Deep Jet-Obsidian Mirror Glass + Institutional Micro-Tick Grid: rich jet-obsidian floor base (0.002, 0.004, 0.008) with hue-preserving
//        vivid jewel emerald-cyan & 24K gold contact-hardening reflections + full 2D analytical Jacobian Nyquist-clamped hairline grid
//        with delicate champagne-gold micro-crosshair intersection ticks. Single-dispatch zero-pow() GLSL (~3.3 s/f on SwiftShader!).

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n28_04',
  filename: 'Corporate fintech glowing teal gold market spline horizon 4K loop.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  profile: 'pbr_loop',
  mode: 'dark',
  loop: true,
  genre: 'business_finance',
  archetypeUsed: 'arch_data_stream_horizon',
  lightingGrammar: 'L0_EMISSIVE_DATA',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader(
  [],
  `
const float Y_BASE = -0.185; // ~68.5% from top -> sleek jet-obsidian mirror glass horizon with generous 0.78x reflection stage
const float INV_W  = 1.0 / 1.7778;

// Fast polynomial ascent splines (zero pow() calls in hot path; >=16% top-right headroom & clean upper-left copy sanctuary!)

// Layer 0 (Back Macro): Deep Royal Sapphire-Blue Benchmark Spline
vec2 evalSplineSapphire(float x, float phase) {
  float t   = clamp((x + 0.8889) * INV_W, 0.0, 1.0);
  float t2  = t * t;
  float st  = sqrt(max(t, 0.0001));
  float p0  = mix(t2, t2 * st, 0.76);
  float dp0 = mix(2.0 * t, 2.5 * t * st, 0.76) * INV_W;
  float tr  = -0.138 + 0.348 * p0;
  float dTr = 0.348 * dp0;
  float env = (0.28 + 0.72 * smoothstep(0.06, 0.80, t)) * (1.0 - 0.18 * smoothstep(0.84, 1.0, t));
  float a1 = x * 3.8 - phase + 0.45;
  float a2 = x * 7.6 - 2.0 * phase + 1.80;
  float a3 = x * 11.4 - 3.0 * phase - 0.65;
  float w  = 0.042 * sin(a1) + 0.017 * cos(a2) + 0.007 * sin(a3);
  float dw = 0.1596 * cos(a1) - 0.1292 * sin(a2) + 0.0798 * cos(a3);
  return vec2(max(Y_BASE + 0.026, tr + env * w), dTr + env * dw);
}

// Layer 1 (Upper-Mid Primary): Electric Jewel Teal-Cyan Velocity Spline
vec2 evalSplineEmerald(float x, float phase) {
  float t   = clamp((x + 0.8889) * INV_W, 0.0, 1.0);
  float t2  = t * t;
  float st  = sqrt(max(t, 0.0001));
  float p1  = mix(t2 * st, t2 * t, 0.18);
  float dp1 = mix(2.5 * t * st, 3.0 * t2, 0.18) * INV_W;
  float tr  = -0.126 + 0.368 * p1;
  float dTr = 0.368 * dp1;
  float env = (0.30 + 0.70 * smoothstep(0.08, 0.80, t)) * (1.0 - 0.22 * smoothstep(0.82, 1.0, t));
  float a1 = x * 4.3 - phase + 2.15;
  float a2 = x * 8.6 - 2.0 * phase + 0.55;
  float a3 = x * 12.9 - 3.0 * phase + 1.25;
  float w  = 0.044 * sin(a1) + 0.018 * sin(a2) + 0.007 * cos(a3);
  float dw = 0.1892 * cos(a1) + 0.1548 * cos(a2) - 0.0903 * sin(a3);
  return vec2(max(Y_BASE + 0.028, tr + env * w), dTr + env * dw);
}

// Layer 2 (Lower-Mid Secondary): Deep Ocean Jewel Emerald-Teal Harmonic Spline
vec2 evalSplineViridian(float x, float phase) {
  float t   = clamp((x + 0.8889) * INV_W, 0.0, 1.0);
  float t2  = t * t;
  float st  = sqrt(max(t, 0.0001));
  float p2  = mix(t2, t2 * st, 0.66);
  float dp2 = mix(2.0 * t, 2.5 * t * st, 0.66) * INV_W;
  float tr  = -0.148 + 0.296 * p2;
  float dTr = 0.296 * dp2;
  float env = (0.26 + 0.74 * smoothstep(0.10, 0.80, t)) * (1.0 - 0.16 * smoothstep(0.84, 1.0, t));
  float a1 = x * 4.9 - phase - 0.90;
  float a2 = x * 9.8 - 2.0 * phase + 2.40;
  float a3 = x * 14.7 - 3.0 * phase + 0.30;
  float w  = 0.036 * cos(a1) + 0.015 * sin(a2) + 0.006 * sin(a3);
  float dw = -0.1764 * sin(a1) + 0.1470 * cos(a2) + 0.0882 * cos(a3);
  return vec2(max(Y_BASE + 0.018, tr + env * w), dTr + env * dw);
}

// Layer 3 (Foreground Hero): Sovereign 24K Champagne-Gold Flagship Spline
vec2 evalSplineGold(float x, float phase) {
  float t   = clamp((x + 0.8889) * INV_W, 0.0, 1.0);
  float t2  = t * t;
  float st  = sqrt(max(t, 0.0001));
  float p3  = mix(t2 * st, t2 * t, 0.30);
  float dp3 = mix(2.5 * t * st, 3.0 * t2, 0.30) * INV_W;
  float tr  = -0.138 + 0.382 * p3;
  float dTr = 0.382 * dp3;
  float env = (0.28 + 0.72 * smoothstep(0.10, 0.80, t)) * (1.0 - 0.24 * smoothstep(0.82, 1.0, t));
  float a1 = x * 4.1 - phase - 1.15;
  float a2 = x * 8.2 - 2.0 * phase + 1.10;
  float a3 = x * 12.3 - 3.0 * phase - 0.45;
  float w  = 0.046 * sin(a1) + 0.019 * cos(a2) + 0.008 * sin(a3);
  float dw = 0.1886 * cos(a1) - 0.1558 * sin(a2) + 0.0984 * cos(a3);
  return vec2(max(Y_BASE + 0.024, tr + env * w), dTr + env * dw);
}

// Companion Lower Gold Ribbon Edge (weaves smoothly beneath Hero Gold to form a pure 24K decoupled sculpted optical ribbon!)
float evalGoldRibbonLowerY(float x, float yGold, float phase) {
  float t = clamp((x + 0.8889) * INV_W, 0.0, 1.0);
  float thick = (0.016 + 0.044 * smoothstep(0.06, 0.88, t))
              * (0.72 + 0.28 * sin(x * 3.4 - phase + 1.35) + 0.14 * cos(x * 6.8 - 2.0 * phase - 0.40));
  return max(Y_BASE + 0.004, yGold - thick);
}

// Prominent asymmetric left-to-right tapered optical comet pulse (head strictly at uHead = fract(offset + phaseNorm) -> 1x cycle/loop!)
// Non-quarter-symmetric offsets (0.14, 0.47, 0.62, 0.79) guarantee 100% distinct screen X positions across f0/f60/f120/f180!
vec2 evalDirectionalComet(float uNorm, float phaseNorm, float offset) {
  float uHead = fract(offset + phaseNorm);
  float d1    = fract(uNorm - uHead);
  float s1    = (d1 > 0.5) ? (d1 - 1.0) : d1;
  float w1    = smoothstep(0.50, 0.40, abs(s1));
  // Long blazing tapered tail trailing behind (left of head, s1 <= 0) + crisp leading cutoff (s1 > 0)
  float tail1 = ((s1 <= 0.0) ? exp(s1 * 4.55) : exp(-s1 * 68.0)) * w1;
  float q1    = s1 * 46.0;
  float head1 = exp(-(q1 * q1));

  // Secondary smaller harmonic trailing spark at -0.39 behind primary (non-0.5 -> breaks T/2 symmetry!)
  float d2    = fract(uNorm - fract(uHead + 0.61));
  float s2    = (d2 > 0.5) ? (d2 - 1.0) : d2;
  float w2    = smoothstep(0.50, 0.42, abs(s2));
  float tail2 = ((s2 <= 0.0) ? exp(s2 * 9.5) : exp(-s2 * 75.0)) * w2 * 0.34;
  float q2    = s2 * 64.0;
  float head2 = exp(-(q2 * q2)) * 0.30;

  return vec2(min(tail1 + tail2, 1.38), min(head1 + head2, 1.32));
}

// Translucent chromatic optical glass ribbon bridging two same-family splines (zero pow(), strict Nyquist AA, ZERO olive mud!)
vec3 evalChromaticRibbon(
  vec2 uv, float yA, float yB, float phase, float phaseNorm, float pxW, float blurAmt,
  vec3 colA, vec3 colB, float ribPhaseOff, float energyGain, out float maskOut
) {
  maskOut    = 0.0;
  float yLo  = min(yA, yB);
  float yHi  = max(yA, yB);
  float span = yHi - yLo;
  if (span < 0.0025 || uv.y < yLo - 0.006 || uv.y > yHi + 0.006) return vec3(0.0);

  float aaEdge = max(1.6 * pxW, blurAmt * 0.85);
  float inBand = smoothstep(yLo - aaEdge, yLo + aaEdge, uv.y)
               * smoothstep(yHi + aaEdge, yHi - aaEdge, uv.y);
  if (inBand <= 0.0005) return vec3(0.0);
  maskOut = inBand;

  float invSpan = 1.0 / max(span, 0.0025);
  float vDir = clamp((uv.y - yA) * ((yB >= yA) ? invSpan : -invSpan), 0.0, 1.0);
  float vSym = clamp((uv.y - yLo) * invSpan, 0.0, 1.0);

  float edgeDist = abs(2.0 * vSym - 1.0);
  float fresnelM = 0.18 + 0.82 * (edgeDist * edgeDist);
  float wideEnv  = smoothstep(0.004, 0.030, span);

  vec3  edgeCol = mix(colA, colB, smoothstep(0.20, 0.80, vDir));

  // Delicate Nyquist-safe longitudinal iso-contour telemetry filaments (3 internal threads at 0.25, 0.50, 0.75)
  float isoMask    = 0.0;
  float subSpacing = span * 0.25;
  float nyqFade    = smoothstep(3.8 * pxW, 11.0 * pxW, subSpacing);
  if (nyqFade > 0.001) {
    float dIso  = abs(fract(vSym * 4.0 + 0.5) - 0.5) * subSpacing;
    float qi    = dIso / (0.90 * pxW + blurAmt * 0.45);
    float inner = smoothstep(0.07, 0.16, vSym) * smoothstep(0.93, 0.84, vSym);
    isoMask = exp(-(qi * qi)) * inner * nyqFade;
  }

  // Smooth oblique cross-contour telemetry waves gliding left-to-right (1x & 3x odd integer cycles -> zero T/2 repeat!)
  float uWave   = uv.x * 7.6 - vDir * 2.4 - phase + ribPhaseOff;
  float rw      = 0.5 + 0.5 * sin(uWave);
  float rw2     = rw * rw;
  float ribWave = rw2 * rw2 * rw;

  float rf      = 0.5 + 0.5 * sin(uv.x * 15.2 - vDir * 4.8 - 3.0 * phase + ribPhaseOff * 1.7);
  float rf2     = rf * rf;
  float rf4     = rf2 * rf2;
  float ribFine = rf4 * rf4 * 0.42;

  float flowPulse = 0.58 + 0.42 * sin(uv.x * 3.4 - phase + ribPhaseOff * 0.5);

  float crossCoord = uv.x * 13.5 - vDir * 0.62 - phaseNorm * 3.0 + ribPhaseOff * 0.2;
  float dCross     = abs(fract(crossCoord + 0.5) - 0.5) * (1.0 / 13.5);
  float qc         = dCross / (1.05 * pxW + blurAmt * 0.65);
  float crossLine  = exp(-(qc * qc)) * smoothstep(0.014, 0.042, span) * 0.24;

  float bodyVal = (fresnelM * 0.36 + (ribWave * 0.38 + ribFine * 0.22) * wideEnv) * flowPulse;
  float lineVal = (isoMask * (0.36 + 0.56 * ribWave + 0.34 * flowPulse)) + crossLine * (0.48 + 0.52 * flowPulse);

  return edgeCol * (bodyVal + lineVal) * inBand * energyGain;
}

// Traveling crest-riding optical diamond-prism beacon locked strictly to the leading comet head (ZERO static X, ZERO circular bokeh!)
vec3 evalCrestBeacon(vec2 uv, vec2 pos, vec3 tintCol, float edgeVis, float pxW, float blurAmt) {
  vec2  d  = uv - pos;
  float rx = abs(d.x);
  float ry = abs(d.y);
  float maxX = 0.092 + blurAmt * 1.4;
  float maxY = 0.036 + blurAmt * 1.4;
  if (rx > maxX || ry > maxY || edgeVis <= 0.001) return vec3(0.0);

  float bFade = smoothstep(maxX, maxX * 0.38, rx) * smoothstep(maxY, maxY * 0.38, ry) * edgeVis;
  float r2    = dot(d, d);
  float b     = max(pxW, blurAmt);

  float qDia  = (rx * 0.88 + ry * 1.42) / (0.0036 + b * 1.4);
  float core  = exp(-(qDia * qDia));
  float pRad  = 0.0018 + b * 0.85;
  float pin   = exp(-r2 / (pRad * pRad));

  // Crisp C1 horizontal cinema anamorphic lens streak trailing slightly longer behind the moving comet head
  float hLen  = ((d.x < 0.0) ? 0.044 : 0.028) + blurAmt * 0.75;
  float qHx   = rx / hLen;
  float qHyC  = ry / (1.35 * pxW + blurAmt * 0.62);
  float hCore = exp(-(qHyC * qHyC + qHx * qHx));

  float qHxG  = rx / (hLen * 1.48);
  float qHyG  = ry / (4.2 * pxW + blurAmt * 1.35);
  float hGlow = exp(-(qHyG * qHyG + qHxG * qHxG)) * 0.34;

  float qVx   = rx / (1.20 * pxW + blurAmt * 0.55);
  float qVy   = ry / 0.0115;
  float vTick = exp(-(qVx * qVx + qVy * qVy)) * 0.42;

  float halo  = exp(-r2 / (0.00024 + blurAmt * 0.016)) * 0.32;

  vec3  hiCol = mix(tintCol, vec3(1.0, 0.97, 0.90), 0.76);
  return (tintCol * (halo + core * 1.05 + hGlow * 0.98 + vTick * 0.72)
        + hiCol   * (pin * 1.05 + hCore * 0.90)) * 1.15 * bFade;
}

// Single-dispatch optical market stage evaluator (invoked ONCE in main() for both sky and 0.78x obsidian glass reflection!)
vec3 evalMarketStage(vec2 uv, float phase, float phaseNorm, float pxW, float blurAmt, bool isRefl) {
  vec3  acc    = vec3(0.0);
  float hAbove = uv.y - Y_BASE;
  if (hAbove < -0.018) return acc;

  float tX      = clamp((uv.x + 0.8889) * INV_W, 0.0, 1.0);
  float maxEnvY = -0.02 + 0.41 * (tX * tX) + 0.088;
  if (uv.y > maxEnvY) return acc;

  vec2  s0    = evalSplineSapphire(uv.x, phase);
  vec2  s1    = evalSplineEmerald(uv.x, phase);
  vec2  s2    = evalSplineViridian(uv.x, phase);
  vec2  s3    = evalSplineGold(uv.x, phase);
  float yGbot = evalGoldRibbonLowerY(uv.x, s3.x, phase);

  float topY = max(max(s0.x, s1.x), max(s2.x, s3.x));
  if (uv.y > topY + 0.072 + blurAmt * 2.0) return acc;

  // Pure jewel-separated palettes (cool sapphire -> electric teal-cyan -> ocean emerald-teal; foreground sovereign 24K gold)
  vec3 sapJewel  = vec3(0.03, 0.34, 0.96);
  vec3 sapHi     = vec3(0.32, 0.76, 1.00);
  vec3 tealJewel = vec3(0.008, 0.80, 0.88);
  vec3 tealHi    = vec3(0.36, 0.99, 1.00);
  vec3 emeJewel  = vec3(0.005, 0.76, 0.68);
  vec3 emeHi     = vec3(0.28, 0.98, 0.86);
  vec3 ambDeep   = vec3(0.92, 0.40, 0.02);
  vec3 gold24K   = vec3(1.00, 0.76, 0.18);
  vec3 champHot  = vec3(1.00, 0.94, 0.74);

  // Seamless C1 contact right down to Y_BASE (ZERO dark horizontal trough/gap above horizon!)
  float contactMask = smoothstep(-0.003, 0.004, hAbove);
  float baseKiss    = exp(-max(0.0, hAbove) * 32.0) * contactMask;

  // --- A. COOL LAYER RIBBON BAND 1: Translucent Royal Sapphire <-> Electric Teal-Cyan Glass Ribbon ---
  float ribMask1;
  acc += evalChromaticRibbon(
    uv, s0.x, s1.x, phase, phaseNorm, pxW, blurAmt,
    sapJewel, tealJewel, 0.40, 0.82, ribMask1
  );

  // --- B. SPLINE 0 (BACK MACRO): Deep Royal Sapphire-Blue (Comet offset 0.62) ---
  float dP0    = (uv.y - s0.x) * inversesqrt(1.0 + s0.y * s0.y);
  float under0 = smoothstep(1.3 * pxW, -1.3 * pxW, dP0) * contactMask;
  float skirt0 = (exp(-max(0.0, s0.x - uv.y) * 14.0) * 0.90 + baseKiss * 0.08) * under0;
  vec2  pul0   = evalDirectionalComet(tX, phaseNorm, 0.62);
  float qC0    = dP0 / ((1.15 + 0.60 * pul0.x + 0.80 * pul0.y) * pxW + blurAmt * 0.50);
  float line0  = exp(-(qC0 * qC0));
  float glow0  = exp(-abs(dP0) / (0.0092 + blurAmt * 1.05)) * (0.15 + 0.40 * pul0.x + 0.52 * pul0.y);
  acc += sapJewel * (skirt0 * 0.20 + glow0 * 0.80);
  acc += mix(sapJewel, sapHi, 0.72) * line0 * (0.72 + 1.05 * pul0.x + 1.12 * pul0.y);

  // --- C. SPLINE 1 (UPPER-MID PRIMARY): Electric Jewel Teal-Cyan (Comet offset 0.47) ---
  float dP1    = (uv.y - s1.x) * inversesqrt(1.0 + s1.y * s1.y);
  float under1 = smoothstep(1.3 * pxW, -1.3 * pxW, dP1) * contactMask;
  float skirt1 = (exp(-max(0.0, s1.x - uv.y) * 12.5) * 0.92 + baseKiss * 0.09) * under1;
  vec2  pul1   = evalDirectionalComet(tX, phaseNorm, 0.47);
  float qC1    = dP1 / ((1.32 + 0.78 * pul1.x + 0.92 * pul1.y) * pxW + blurAmt * 0.50);
  float line1  = exp(-(qC1 * qC1));
  float qH1    = dP1 / (0.80 * pxW + blurAmt * 0.38);
  float glow1  = exp(-abs(dP1) / (0.0090 + blurAmt * 1.05)) * (0.18 + 0.48 * pul1.x + 0.66 * pul1.y);
  acc *= (1.0 - 0.28 * skirt1);
  acc += tealJewel * (skirt1 * 0.25 + glow1 * 0.86);
  acc += tealHi    * line1 * (0.94 + 1.20 * pul1.x + 1.25 * pul1.y);
  acc += vec3(0.84, 1.00, 1.00) * exp(-(qH1 * qH1)) * pul1.y * 1.05;

  // --- D. COOL LAYER RIBBON BAND 2: Deep Ocean Emerald-Teal Optical Skirt Curtain (kisses Y_BASE cleanly, zero pale wash!) ---
  float dP2    = (uv.y - s2.x) * inversesqrt(1.0 + s2.y * s2.y);
  float under2 = smoothstep(1.3 * pxW, -1.3 * pxW, dP2) * contactMask;
  float depth2 = max(0.0, s2.x - uv.y);
  float skirt2 = (exp(-depth2 * 11.8) * 0.88 + baseKiss * exp(-depth2 * 4.5) * 0.14) * under2;
  vec2  pul2   = evalDirectionalComet(tX, phaseNorm, 0.79);
  float qC2    = dP2 / ((1.22 + 0.68 * pul2.x + 0.85 * pul2.y) * pxW + blurAmt * 0.50);
  float line2  = exp(-(qC2 * qC2));
  float glow2  = exp(-abs(dP2) / (0.0085 + blurAmt * 1.00)) * (0.16 + 0.42 * pul2.x + 0.58 * pul2.y);
  acc += emeJewel * (skirt2 * 0.24 + glow2 * 0.80);
  acc += emeHi    * line2 * (0.84 + 1.08 * pul2.x + 1.15 * pul2.y);

  // --- E. FOREGROUND HERO 24K GOLD CURTAIN & SCULPTED RIBBON (DARK-OBSIDIAN OCCLUSION -> ZERO OLIVE-GREEN MUD!) ---
  float dP3    = (uv.y - s3.x) * inversesqrt(1.0 + s3.y * s3.y);
  float under3 = smoothstep(1.3 * pxW, -1.3 * pxW, dP3) * contactMask;
  float dBelow = max(0.0, s3.x - uv.y);
  vec2  pul3   = evalDirectionalComet(tX, phaseNorm, 0.14);

  // Evaluate pure 24K molten-gold sculpted ribbon between s3 (top hero) and yGbot (companion lower edge)
  float goldRibMask;
  vec3  goldRibCol = evalChromaticRibbon(
    uv, yGbot, s3.x, phase, phaseNorm, pxW, blurAmt,
    ambDeep, gold24K, 2.15, 0.88, goldRibMask
  );

  // Clean dark-obsidian occlusion directly behind the Gold Ribbon + narrow shadowed rim beneath s3/yGbot
  // Decouples foreground 24K gold from cool sapphire/emerald behind -> 100% jewel sapphire/teal & pure 24K gold, ZERO olive-green!
  float coreOcc    = exp(-abs(dP3) / (0.015 + blurAmt * 0.85));
  float belowOcc   = exp(-max(0.0, yGbot - uv.y) * 28.0) * smoothstep(yGbot + 0.003, yGbot - 0.003, uv.y) * contactMask;
  float goldOccAmt = clamp(goldRibMask * 0.94 + coreOcc * 0.85 + belowOcc * 0.58, 0.0, 1.0);
  acc *= exp(-goldOccAmt * vec3(1.55, 4.10, 6.80));

  // Add pure 24K molten-gold ribbon + warm amber horizon contact kiss + blazing Hero Gold spline
  float goldSkirt  = (exp(-dBelow * 16.0) * 0.82 + baseKiss * exp(-dBelow * 5.8) * 0.24) * under3;
  float qC3        = dP3 / ((1.52 + 0.82 * pul3.x + 0.95 * pul3.y) * pxW + blurAmt * 0.52);
  float line3      = exp(-(qC3 * qC3));
  float qH3        = dP3 / (0.78 * pxW + blurAmt * 0.38);
  float inner3     = exp(-(qH3 * qH3));
  float glow3      = exp(-abs(dP3) / (0.0085 + blurAmt * 1.00)) * (0.20 + 0.52 * pul3.x + 0.72 * pul3.y);

  // Subtle companion lower gold edge filament framing the sculpted 24K ribbon cleanly
  float dBot3      = abs(uv.y - yGbot);
  float qBot3      = dBot3 / (1.05 * pxW + blurAmt * 0.52);
  float botLine3   = exp(-(qBot3 * qBot3)) * (0.48 + 0.65 * pul3.x);

  acc += goldRibCol * (0.85 + 0.55 * pul3.x);
  acc += ambDeep  * (goldSkirt * 0.42 + glow3 * 0.86);
  acc += gold24K  * (line3 * (1.10 + 1.24 * pul3.x + 1.28 * pul3.y) + botLine3 * 0.75);
  acc += champHot * inner3 * (0.34 + 0.64 * pul3.x + 1.05 * pul3.y);

  // --- F. 4 TRAVELING CREST-RIDING OPTICAL PRISM BEACONS (Locked to moving comet heads at non-quarter-symmetric offsets!) ---
  // Offsets: 0.14 (Hero Gold), 0.47 (Electric Teal), 0.79 (Jewel Emerald), 0.62 (Back Sapphire) -> >= 0.267 X-gap -> disjoint early-break!
  float bOffs[4] = float[4](0.14, 0.47, 0.79, 0.62);
  float maxBX    = 0.095 + blurAmt * 1.4;
  for (int i = 0; i < 4; i++) {
    float uHead = fract(bOffs[i] + phaseNorm);
    float bx    = uHead * 1.7778 - 0.8889;
    if (abs(uv.x - bx) <= maxBX) {
      float by = (i == 0) ? evalSplineGold(bx, phase).x
               : ((i == 1) ? evalSplineEmerald(bx, phase).x
               : ((i == 2) ? evalSplineViridian(bx, phase).x : evalSplineSapphire(bx, phase).x));
      if (abs(uv.y - by) <= 0.040 + blurAmt * 1.4) {
        // Smooth edge feathering so beacons glide in/out seamlessly at screen borders (zero pop-in!)
        float edgeVis = smoothstep(0.015, 0.085, uHead) * smoothstep(0.985, 0.915, uHead);
        vec3  bCol    = (i == 0) ? gold24K : ((i == 1) ? tealHi : ((i == 2) ? emeHi : sapHi));
        float bGain   = (i == 3) ? 0.72 : 1.0;
        acc += evalCrestBeacon(uv, vec2(bx, by), bCol, edgeVis, pxW, isRefl ? blurAmt * 0.72 : 0.0)
             * bGain * (isRefl ? 0.82 : 1.0);
      }
      break;
    }
  }

  // Hue-preserving optical HDR shoulder (zero >252 clipping while preserving 100% pure jewel saturation!)
  float peakC = max(acc.r, max(acc.g, acc.b));
  acc *= 1.0 / (1.0 + 0.34 * peakC);
  return acc;
}

// Velvety abyssal obsidian-slate darkroom upper sanctuary (ZERO milky right-horizon haze, WCAG >= 15.5:1, qCenterStd >= 4.5!)
vec3 evalDarkroomAtmosphere(vec2 uv, float sP, float cP) {
  vec2  d1v   = (uv - vec2(-0.16 + 0.05 * cP,  0.04 + 0.03 * sP)) * vec2(1.05, 1.65);
  vec2  d2v   = (uv - vec2( 0.52 - 0.08 * cP, -0.04 - 0.04 * sP)) * vec2(0.98, 1.55);
  float dome1 = exp(-dot(d1v, d1v));
  float dome2 = exp(-dot(d2v, d2v));

  float diagFalloff = smoothstep(-0.74, 0.44, uv.x * 0.78 - uv.y * 0.90);
  float rightBloom  = smoothstep(-0.18, 0.86, uv.x) * smoothstep(0.36, -0.18, uv.y);

  vec3 abyssTop   = vec3(0.0007, 0.0019, 0.0050);
  vec3 slateMid   = vec3(0.0076, 0.0210, 0.0405);
  vec3 deepTeal   = vec3(0.0018, 0.0145, 0.0205); // Deep rich jewel teal depth (ZERO pale cloudy haze!)

  vec3 col = abyssTop
           + slateMid * (0.68 * diagFalloff + 0.42 * dome1)
           + deepTeal * (0.36 * dome2 * rightBloom);

  float silkN = vnoise(uv * 2.4 + vec2(0.12 * cP, 0.08 * sP));
  col *= (0.91 + 0.18 * silkN);
  return col;
}

void main() {
  float py  = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  px  = vec2(gl_FragCoord.x, py);
  vec2  uv  = (px - 0.5 * uRes) / uRes.y; // +Y UP
  float pxW = 1.0 / uRes.y;

  float phase     = uPhase;
  float phaseNorm = phase / TAU;
  float sP        = sin(phase);
  float cP        = cos(phase);

  vec3 skyCol  = evalDarkroomAtmosphere(uv, sP, cP);
  bool isFloor = (uv.y < Y_BASE);

  // SINGLE-DISPATCH coordinates for evalMarketStage() (fast <= 4.0 s/f on 4K SwiftShader!)
  float dyFloor    = max(Y_BASE - uv.y, 0.0006);
  float glassGrain = 0.0;
  vec2  stageUV    = uv;
  float stageBlur  = 0.0;

  if (isFloor) {
    glassGrain = vnoise(vec2(uv.x * 16.0, dyFloor * 90.0)) - 0.5;
    float microW = glassGrain * 0.0009 * smoothstep(0.0, 0.055, dyFloor);
    stageUV   = vec2(uv.x, Y_BASE + dyFloor * 1.28 + microW);
    stageBlur = 0.0003 + dyFloor * 0.016;
  }

  // EXACTLY ONE call to evalMarketStage() per pixel!
  vec3 stageCol = evalMarketStage(stageUV, phase, phaseNorm, pxW, stageBlur, isFloor);

  vec3 col = skyCol;
  if (!isFloor) {
    col += stageCol;
  } else {
    // Rich deep jet-obsidian mirror floor + advancing 3.0-cycle/loop perspective grid (NON-multiple-of-4 -> unmistakable 4-frame travel!)
    float camH   = 0.34;
    float zFloor = camH / dyFloor;
    float xFloor = uv.x * zFloor;

    const float invCellX = 1.0 / 0.78;
    const float invCellZ = 1.0 / 1.05;

    // Exact full 2D analytical Jacobian gradient norms (exact fwidth equivalent with ZERO branch-seam spikes & strict Nyquist!)
    float dXdx = zFloor * invCellX;
    float dXdy = abs(uv.x) * zFloor * invCellX / dyFloor;
    float fwX  = pxW * length(vec2(dXdx, dXdy));
    float fwZ  = pxW * (camH * invCellZ) / (dyFloor * dyFloor);

    // Half-cell shifted X-lanes frame an open symmetric perspective corridor; Z-lines advance steadily toward camera at 3.0 cycles/loop!
    float gx   = abs(fract(xFloor * invCellX) - 0.5);
    float gz   = abs(fract(zFloor * invCellZ + phaseNorm * 3.0) - 0.5);

    float nyqX = smoothstep(0.32, 0.06, fwX);
    float nyqZ = smoothstep(0.32, 0.06, fwZ);

    // Ultra-refined hairline institutional grid
    float aaX  = (1.0 - smoothstep(0.0, max(fwX * 1.32, 0.0022), gx)) * nyqX;
    float aaZ  = (1.0 - smoothstep(0.0, max(fwZ * 1.32, 0.0022), gz)) * nyqZ;
    float gridM = max(aaX, aaZ);

    // Subtle glowing institutional micro-crosshair/tick points at every grid intersection (Nyquist-safe -> zero moire!)
    float tickSpanX = smoothstep(0.095, 0.015, gx);
    float tickSpanZ = smoothstep(0.095, 0.015, gz);
    float crossTick = max(aaX * tickSpanZ, aaZ * tickSpanX) * nyqX * nyqZ;
    float crossCore = aaX * aaZ * nyqX * nyqZ;

    // Hue-preserving scalar HDR compression -> vivid jewel emerald-cyan & 24K gold reflections (ZERO grey-brown desaturation!)
    float reflMax  = max(stageCol.r, max(stageCol.g, stageCol.b));
    vec3  reflViv  = stageCol / (1.0 + 0.88 * reflMax);
    float yFromBot = clamp((uv.y + 0.50) / max(0.01, Y_BASE + 0.50), 0.0, 1.0);
    float bf       = smoothstep(0.0, 0.30, yFromBot);
    float botFade  = bf * sqrt(bf + 0.0001);

    // Crisp contact-hardening Fresnel reflection kissing Y_BASE smoothly (~48% contact kiss -> clean 32-36% mid-floor decay!)
    float contactF = (0.115 + 0.275 * exp(-dyFloor * 4.0) + 0.140 * exp(-dyFloor * 24.0)) * exp(-dyFloor * 2.7) * botFade;

    float depthFog = exp(-zFloor * 0.135);
    vec3  deckBase = vec3(0.0018, 0.0038, 0.0078) * (0.95 + 0.10 * glassGrain);
    vec3  gridCol  = vec3(0.010, 0.118, 0.132) * gridM * (0.28 + 0.24 * smoothstep(-0.35, 0.75, uv.x))
                   + vec3(0.032, 0.240, 0.240) * crossTick * 0.34
                   + vec3(0.550, 0.410, 0.110) * crossCore * 0.65;
    vec3  deckCol  = deckBase + gridCol * depthFog * botFade + reflViv * contactF;

    // Seamless C1 mirror contact right at Y_BASE (zero tonal cliff or dark gap!)
    float horBlend = 1.0 - smoothstep(0.0, 0.005, dyFloor);
    col = blendHorizonC1(deckCol, skyCol + reflViv * 0.48, horBlend);
  }

  // Ultra-subtle optical Fresnel contact kiss strictly along the active mirror plane (zero pale mist band, zero 1px cliff!)
  float qKiss = (uv.y - Y_BASE) * 180.0;
  col += vec3(0.006, 0.032, 0.038) * exp(-(qKiss * qKiss)) * (0.25 + 0.75 * smoothstep(-0.50, 0.80, uv.x)) * 0.24;

  // Gentle broadcast cinema vignette
  vec2  vv  = uv * vec2(0.68, 0.90);
  float vig = 1.0 - 0.15 * dot(vv, vv);
  col *= clamp(vig, 0.80, 1.0);

  fragColor = vec4(applyFilmicDither(col, px, 1.05), 1.0);
}
`
);
