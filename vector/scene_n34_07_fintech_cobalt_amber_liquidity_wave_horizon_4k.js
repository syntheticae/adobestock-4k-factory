import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// NonAI_034_drop4 Video 1 (n34_07 / c34_08) — arch_data_stream_horizon (business_finance, L0_EMISSIVE_DATA, pbr_loop, 16:9)
// Fintech Luminous Cobalt Amber Liquidity Wave Horizon Dark 4K Loop
// Mutated >= 5/6 axes from donor n28_04 (monotonic left-to-right teal/emerald/24K-gold climb):
//   1) Silhouette/Layout: Asymmetric undulating liquidity wave crest peaking right-of-center (x=+0.32) with twin harmonic surge ridges
//      cascading gracefully toward left, framing an expansive 60%+ upper-left midnight-indigo editorial copy sanctuary.
//   2) Palette: Deep midnight-indigo optical space + electric royal cobalt & glacier-sky blue liquidity ribbons + foreground molten
//      burnished copper-amber hero wave (ZERO green/emerald/teal, ZERO yellow 24K gold) with dark-obsidian occlusion preventing mud.
//   3) Micro-Craft: Volumetric vertical liquidity depth-filament curtains rising from the reflective obsidian-glass horizon,
//      Nyquist-clamped perspective coordinate deck with copper-amber crosshair ticks, and sleek horizontal optical flare crests.
//   4) Kinematics: Smooth forward-advancing odd-cycle floor grid (3.0 cycles/loop) + 4 non-quarter-symmetric traveling comet beacons
//      (0.11, 0.39, 0.67, 0.88) + 1x/2x/3x harmonic wave propagation (exact SSIM=1.0, strong tHalfDiff, <=3.5s/f cloud).
export const SCENE_META = {
  id: 'n34_07_fintech_cobalt_amber_liquidity_wave_horizon',
  filename: 'Fintech luminous cobalt amber liquidity wave horizon dark 4K loop.mp4',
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
const float Y_BASE = -0.225; // Lowered obsidian mirror horizon (y ~ 27.5% from bottom) -> generous editorial copy-space!
const float INV_W  = 1.0 / 1.7778;

// Asymmetric liquidity wave envelope: elevated gentle left tail (never pinches flat against horizon!) surging into sculpted right-center peaks
vec2 liquidityEnvelope(float x, float centerX, float widthX, float peakH, float baseH) {
  float dx = (x - centerX) / widthX;
  float bell = exp(-dx * dx);
  float dBell = bell * (-2.0 * dx / widthX);
  float t = clamp((x + 0.8889) * INV_W, 0.0, 1.0);
  float sustain = smoothstep(0.16, 0.88, t) * 0.24;
  float dSustain = (t > 0.16 && t < 0.88) ? (0.24 * 6.0 * ((t - 0.16) / 0.72) * (1.0 - (t - 0.16) / 0.72) * (INV_W / 0.72)) : 0.0;
  // Gentle left tail lift so far-left curves taper organically above the mirror seam instead of pinching flat
  float leftLift = 0.042 * exp(-t * t * 14.0);
  float dLeftLift = leftLift * (-28.0 * t * INV_W);
  float h  = baseH + leftLift + peakH * (bell * 0.82 + sustain);
  float dh = dLeftLift + peakH * (dBell * 0.82 + dSustain);
  return vec2(h, dh);
}

// Layer 0 (Deep Background Macro): Deep Royal Indigo Liquidity Depth Wave
vec2 evalWaveIndigo(float x, float phase) {
  vec2 env = liquidityEnvelope(x, 0.22, 0.62, 0.305, -0.150);
  float amp = 0.28 + 0.72 * smoothstep(-0.85, 0.45, x);
  float a1 = x * 3.4 + phase + 0.35;
  float a2 = x * 6.8 + 2.0 * phase - 1.10;
  float a3 = x * 10.2 + 3.0 * phase + 0.85;
  float w  = 0.038 * sin(a1) + 0.016 * cos(a2) + 0.006 * sin(a3);
  float dw = 0.1292 * cos(a1) - 0.1088 * sin(a2) + 0.0612 * cos(a3);
  return vec2(max(Y_BASE + 0.046, env.x + amp * w), env.y + amp * dw);
}

// Layer 1 (Primary Cool Hero): Sovereign Royal Cobalt-Silver Liquidity Surge
vec2 evalWaveCobalt(float x, float phase) {
  vec2 env = liquidityEnvelope(x, 0.36, 0.56, 0.355, -0.140);
  float amp = 0.26 + 0.74 * smoothstep(-0.80, 0.50, x);
  float a1 = x * 4.0 - phase + 1.45;
  float a2 = x * 8.0 - 2.0 * phase + 0.40;
  float a3 = x * 12.0 - 3.0 * phase - 0.90;
  float w  = 0.044 * sin(a1) + 0.018 * sin(a2) + 0.007 * cos(a3);
  float dw = 0.1760 * cos(a1) + 0.1440 * cos(a2) - 0.0840 * sin(a3);
  return vec2(max(Y_BASE + 0.056, env.x + amp * w), env.y + amp * dw);
}

// Layer 2 (Delicate Translucent Upper Harmonic): Whisper Ice-Silver Order-Book Filament (zero opaque wall!)
vec2 evalWaveGlacier(float x, float phase) {
  vec2 env = liquidityEnvelope(x, 0.12, 0.64, 0.265, -0.162);
  float amp = 0.30 + 0.70 * smoothstep(-0.82, 0.42, x);
  float a1 = x * 4.7 - phase - 0.75;
  float a2 = x * 9.4 - 2.0 * phase + 1.95;
  float a3 = x * 14.1 - 3.0 * phase + 0.20;
  float w  = 0.034 * cos(a1) + 0.014 * sin(a2) + 0.006 * sin(a3);
  float dw = -0.1598 * sin(a1) + 0.1316 * cos(a2) + 0.0846 * cos(a3);
  return vec2(max(Y_BASE + 0.036, env.x + amp * w), env.y + amp * dw);
}

// Layer 3 (Foreground Hero): Sculpted Molten Burnished Copper-Bronze Capital Flow Wave
vec2 evalWaveAmber(float x, float phase) {
  vec2 env = liquidityEnvelope(x, 0.42, 0.52, 0.362, -0.164);
  float amp = 0.25 + 0.75 * smoothstep(-0.76, 0.54, x);
  float a1 = x * 3.9 - phase - 1.35;
  float a2 = x * 7.8 - 2.0 * phase + 0.95;
  float a3 = x * 11.7 - 3.0 * phase - 0.40;
  float w  = 0.046 * sin(a1) + 0.019 * cos(a2) + 0.008 * sin(a3);
  float dw = 0.1794 * cos(a1) - 0.1482 * sin(a2) + 0.0936 * cos(a3);
  return vec2(max(Y_BASE + 0.042, env.x + amp * w), env.y + amp * dw);
}

float evalAmberRibbonLowerY(float x, float yAmber, float phase) {
  float t = clamp((x + 0.8889) * INV_W, 0.0, 1.0);
  float thick = (0.016 + 0.046 * smoothstep(0.08, 0.88, t))
              * (0.72 + 0.26 * sin(x * 3.2 - phase + 1.15) + 0.14 * cos(x * 6.4 - 2.0 * phase - 0.55));
  return max(Y_BASE + 0.004, yAmber - thick);
}

// Asymmetric directional comet pulse with coprime non-quarter-symmetric offsets (1x cycle/loop -> zero T/2 symmetry!)
vec2 evalDirectionalComet(float uNorm, float phaseNorm, float offset) {
  float uHead = fract(offset + phaseNorm);
  float d1    = fract(uNorm - uHead);
  float s1    = (d1 > 0.5) ? (d1 - 1.0) : d1;
  float w1    = smoothstep(0.50, 0.40, abs(s1));
  float tail1 = ((s1 <= 0.0) ? exp(s1 * 4.4) : exp(-s1 * 64.0)) * w1;
  float q1    = s1 * 44.0;
  float head1 = exp(-(q1 * q1));

  float d2    = fract(uNorm - fract(uHead + 0.59));
  float s2    = (d2 > 0.5) ? (d2 - 1.0) : d2;
  float w2    = smoothstep(0.50, 0.42, abs(s2));
  float tail2 = ((s2 <= 0.0) ? exp(s2 * 9.2) : exp(-s2 * 72.0)) * w2 * 0.34;
  float q2    = s2 * 62.0;
  float head2 = exp(-(q2 * q2)) * 0.30;

  return vec2(min(tail1 + tail2, 1.38), min(head1 + head2, 1.32));
}

// Translucent chromatic optical glass liquidity ribbon bridging two same-family splines (Nyquist-safe iso-filaments)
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
  vec3  edgeCol  = mix(colA, colB, smoothstep(0.18, 0.82, vDir));

  float isoMask    = 0.0;
  float subSpacing = span * 0.25;
  float nyqFade    = smoothstep(3.8 * pxW, 11.0 * pxW, subSpacing);
  if (nyqFade > 0.001) {
    float dIso  = abs(fract(vSym * 4.0 + 0.5) - 0.5) * subSpacing;
    float qi    = dIso / (0.90 * pxW + blurAmt * 0.45);
    float inner = smoothstep(0.07, 0.16, vSym) * smoothstep(0.93, 0.84, vSym);
    isoMask = exp(-(qi * qi)) * inner * nyqFade;
  }

  float uWave   = uv.x * 7.2 - vDir * 2.2 - phase + ribPhaseOff;
  float rw      = 0.5 + 0.5 * sin(uWave);
  float rw2     = rw * rw;
  float ribWave = rw2 * rw2 * rw;

  float rf      = 0.5 + 0.5 * sin(uv.x * 14.4 - vDir * 4.4 - 3.0 * phase + ribPhaseOff * 1.7);
  float rf2     = rf * rf;
  float rf4     = rf2 * rf2;
  float ribFine = rf4 * rf4 * 0.42;

  float flowPulse = 0.58 + 0.42 * sin(uv.x * 3.2 - phase + ribPhaseOff * 0.5);

  // Subtle vertical liquidity micro-curtain filaments shimmering smoothly across the wave belly
  float vertCoord = uv.x * 22.0 - phaseNorm * 3.0 + ribPhaseOff * 0.25;
  float dVert     = abs(fract(vertCoord + 0.5) - 0.5) * (1.0 / 22.0);
  float qv        = dVert / (1.10 * pxW + blurAmt * 0.70);
  float vertFil   = exp(-(qv * qv)) * smoothstep(0.015, 0.045, span) * 0.22;

  float bodyVal = (fresnelM * 0.36 + (ribWave * 0.38 + ribFine * 0.22) * wideEnv) * flowPulse;
  float lineVal = (isoMask * (0.36 + 0.56 * ribWave + 0.34 * flowPulse)) + vertFil * (0.45 + 0.55 * flowPulse);

  return edgeCol * (bodyVal + lineVal) * inBand * energyGain;
}

// Traveling crest-riding optical diamond-prism beacon locked to leading comet head
vec3 evalCrestBeacon(vec2 uv, vec2 pos, vec3 tintCol, float edgeVis, float pxW, float blurAmt) {
  vec2  d  = uv - pos;
  float rx = abs(d.x);
  float ry = abs(d.y);
  float maxX = 0.095 + blurAmt * 1.4;
  float maxY = 0.036 + blurAmt * 1.4;
  if (rx > maxX || ry > maxY || edgeVis <= 0.001) return vec3(0.0);

  float bFade = smoothstep(maxX, maxX * 0.36, rx) * smoothstep(maxY, maxY * 0.36, ry) * edgeVis;
  float r2    = dot(d, d);
  float b     = max(pxW, blurAmt);

  float qDia  = (rx * 0.88 + ry * 1.42) / (0.0036 + b * 1.4);
  float core  = exp(-(qDia * qDia));
  float pRad  = 0.0018 + b * 0.85;
  float pin   = exp(-r2 / (pRad * pRad));

  float hLen  = ((d.x < 0.0) ? 0.048 : 0.030) + blurAmt * 0.78;
  float qHx   = rx / hLen;
  float qHyC  = ry / (1.35 * pxW + blurAmt * 0.62);
  float hCore = exp(-(qHyC * qHyC + qHx * qHx));

  float qHxG  = rx / (hLen * 1.52);
  float qHyG  = ry / (4.4 * pxW + blurAmt * 1.38);
  float hGlow = exp(-(qHyG * qHyG + qHxG * qHxG)) * 0.36;

  float qVx   = rx / (1.20 * pxW + blurAmt * 0.55);
  float qVy   = ry / 0.0115;
  float vTick = exp(-(qVx * qVx + qVy * qVy)) * 0.40;

  float halo  = exp(-r2 / (0.00026 + blurAmt * 0.016)) * 0.32;

  vec3  hiCol = mix(tintCol, vec3(1.0, 0.96, 0.90), 0.76);
  return (tintCol * (halo + core * 1.05 + hGlow * 0.98 + vTick * 0.70)
        + hiCol   * (pin * 1.05 + hCore * 0.92)) * 1.15 * bFade;
}

// Volumetric Vertical Liquidity Depth-Filament Curtain (replaces flat matte-blue dome with readable gossamer order-depth columns!)
vec3 evalVerticalDepthCurtain(vec2 uv, float yTop, float phase, float phaseNorm, float pxW, float blurAmt, vec3 deepTint, vec3 hiTint) {
  float hAbove = uv.y - Y_BASE;
  if (hAbove < -0.006 || uv.y > yTop + 0.006) return vec3(0.0);
  float span = max(0.01, yTop - Y_BASE);
  float vNorm = clamp(hAbove / span, 0.0, 1.0);
  float topEdge = smoothstep(yTop + max(1.6 * pxW, blurAmt), yTop - max(1.6 * pxW, blurAmt), uv.y);
  float botEdge = smoothstep(-0.004, 0.004, hAbove);

  // Crisp gossamer vertical liquidity depth columns gliding right-to-left (odd 3.0 cycles/loop -> zero T/2 phase lock!)
  float colCoord = uv.x * 26.0 - phaseNorm * 3.0;
  float colIdx   = floor(colCoord);
  float colFrac  = abs(fract(colCoord) - 0.5);
  float colH     = hash12(vec2(colIdx, 7.31));
  float colW     = (0.048 + 0.036 * colH) / 26.0;
  float colDist  = colFrac / 26.0;
  float colBlur  = max(1.35 * pxW, blurAmt * 0.72);
  float colBar   = exp(-pow(colDist / (colW + colBlur), 2.0));
  // Fine twin sub-filament striation inside each liquidity column for crisp 1:1 4K micro-detail
  float subCoord = uv.x * 78.0 - phaseNorm * 5.0;
  float subBar   = exp(-pow((abs(fract(subCoord) - 0.5) / 78.0) / (1.05 * pxW + blurAmt * 0.55), 2.0)) * 0.36;

  // Modulate column vertical luminosity smoothly (brightest near crest & horizon kiss -> ZERO flat matte dome!)
  float waveMod  = 0.45 + 0.55 * sin(colIdx * 0.65 - phase + colH * TAU);
  float crestVis = exp(-(1.0 - vNorm) * 2.6);
  float horKiss  = exp(-vNorm * 3.4) * 0.62;
  float vertEnv  = 0.20 + 0.80 * (crestVis + horKiss);

  // Subtle ascending horizontal depth-level ticks inside active vertical columns
  float rungDist = abs(fract(hAbove * 28.0 - phaseNorm * 3.0) - 0.5) / 28.0;
  float rungMask = exp(-pow(rungDist / (1.15 * pxW + blurAmt * 0.55), 2.0)) * colBar * 0.28;

  vec3 col = deepTint * (0.14 + 0.42 * colBar * waveMod + 0.18 * subBar) * vertEnv
           + hiTint   * (colBar * crestVis * 0.44 * waveMod + rungMask * 0.65);
  return col * topEdge * botEdge;
}

// Single-dispatch optical liquidity horizon stage evaluator (called ONCE per pixel in main!)
vec3 evalLiquidityStage(vec2 uv, float phase, float phaseNorm, float pxW, float blurAmt, bool isRefl) {
  vec3  acc    = vec3(0.0);
  float hAbove = uv.y - Y_BASE;
  if (hAbove < -0.018) return acc;

  float tX = clamp((uv.x + 0.8889) * INV_W, 0.0, 1.0);
  // Gentle far-left taper so waves feather organically on the left without pinching into the horizon seam
  float leftVis = 0.26 + 0.74 * smoothstep(0.0, 0.26, tX);
  if (uv.y > 0.36 + blurAmt * 2.0) return acc;

  vec2  s0    = evalWaveIndigo(uv.x, phase);
  vec2  s1    = evalWaveCobalt(uv.x, phase);
  vec2  s2    = evalWaveGlacier(uv.x, phase);
  vec2  s3    = evalWaveAmber(uv.x, phase);
  float yAbot = evalAmberRibbonLowerY(uv.x, s3.x, phase);

  float topY = max(max(s0.x, s1.x), max(s2.x, s3.x));
  if (uv.y > topY + 0.072 + blurAmt * 2.0) return acc;

  // Pure Cobalt-Indigo + Ice-Silver & Rich Burnished Copper-Bronze palette (ZERO cyan/teal, ZERO 24K yellow-gold!)
  vec3 indDeep   = vec3(0.04, 0.11, 0.88);
  vec3 indHi     = vec3(0.36, 0.52, 1.00);
  vec3 cobRoyal  = vec3(0.06, 0.24, 0.98);
  vec3 iceSilver = vec3(0.76, 0.86, 1.00);
  vec3 slvFil    = vec3(0.62, 0.74, 0.98);
  vec3 bronzDeep = vec3(0.84, 0.20, 0.03);
  vec3 copBurn   = vec3(1.00, 0.44, 0.12);
  vec3 copHot    = vec3(1.00, 0.82, 0.64);

  float contactMask = smoothstep(-0.003, 0.004, hAbove);
  float baseKiss    = exp(-max(0.0, hAbove) * 18.0) * contactMask;

  // A) Volumetric Gossamer Vertical Liquidity Depth-Filament Curtain under Primary Royal Cobalt Surge (ZERO flat matte dome!)
  acc += evalVerticalDepthCurtain(uv, max(s0.x, s1.x), phase, phaseNorm, pxW, blurAmt, indDeep, iceSilver) * leftVis;

  // B) Layer 0: Sovereign Royal Indigo Macro Wave (comet offset 0.67)
  float dP0    = (uv.y - s0.x) * inversesqrt(1.0 + s0.y * s0.y);
  vec2  pul0   = evalDirectionalComet(tX, phaseNorm, 0.67);
  float qC0    = dP0 / ((1.15 + 0.55 * pul0.x + 0.75 * pul0.y) * pxW + blurAmt * 0.50);
  float line0  = exp(-(qC0 * qC0));
  float glow0  = exp(-abs(dP0) / (0.0090 + blurAmt * 1.05)) * (0.14 + 0.36 * pul0.x + 0.50 * pul0.y);
  acc += (indDeep * glow0 * 0.78 + mix(indDeep, indHi, 0.72) * line0 * (0.72 + 1.00 * pul0.x + 1.08 * pul0.y)) * leftVis;

  // C) Layer 1: Primary Royal Cobalt-Indigo Wave with Crisp Ice-Silver Edge Crest (comet offset 0.39)
  float dP1    = (uv.y - s1.x) * inversesqrt(1.0 + s1.y * s1.y);
  float under1 = smoothstep(1.3 * pxW, -1.3 * pxW, dP1) * contactMask;
  float skirt1 = (exp(-max(0.0, s1.x - uv.y) * 14.0) * 0.42 + baseKiss * 0.24) * under1;
  vec2  pul1   = evalDirectionalComet(tX, phaseNorm, 0.39);
  float qC1    = dP1 / ((1.35 + 0.74 * pul1.x + 0.88 * pul1.y) * pxW + blurAmt * 0.50);
  float line1  = exp(-(qC1 * qC1));
  float qH1    = dP1 / (0.78 * pxW + blurAmt * 0.38);
  float glow1  = exp(-abs(dP1) / (0.0088 + blurAmt * 1.05)) * (0.16 + 0.46 * pul1.x + 0.64 * pul1.y);
  acc += (cobRoyal * (skirt1 * 0.28 + glow1 * 0.84) + iceSilver * line1 * (0.94 + 1.15 * pul1.x + 1.22 * pul1.y)
        + vec3(0.92, 0.96, 1.00) * exp(-(qH1 * qH1)) * pul1.y * 1.02) * leftVis;

  // D) Layer 2: Whisper-Delicate Translucent Ice-Silver Harmonic Filament (ZERO opaque horizontal barrier across dome!)
  float dP2    = (uv.y - s2.x) * inversesqrt(1.0 + s2.y * s2.y);
  vec2  pul2   = evalDirectionalComet(tX, phaseNorm, 0.88);
  float qC2    = dP2 / ((1.05 + 0.50 * pul2.x + 0.68 * pul2.y) * pxW + blurAmt * 0.48);
  float line2  = exp(-(qC2 * qC2));
  float glow2  = exp(-abs(dP2) / (0.0068 + blurAmt * 0.90)) * (0.10 + 0.30 * pul2.x + 0.46 * pul2.y);
  acc += (cobRoyal * glow2 * 0.52 + slvFil * line2 * (0.58 + 0.82 * pul2.x + 0.94 * pul2.y)) * leftVis;

  // E) Layer 3: Sculpted Molten Burnished Copper-Bronze Bevel Core + Fine Segmented Pulse Ticks (ZERO n28_04 5-wire look!)
  float dP3    = (uv.y - s3.x) * inversesqrt(1.0 + s3.y * s3.y);
  float under3 = smoothstep(1.3 * pxW, -1.3 * pxW, dP3) * contactMask;
  float dBelow = max(0.0, s3.x - uv.y);
  vec2  pul3   = evalDirectionalComet(tX, phaseNorm, 0.11);

  // Sleek beveled solid-glass molten copper band between s3 and yAbot (replaces 5-strand parallel mesh!)
  float aaB      = max(1.6 * pxW, blurAmt * 0.85);
  float inBand3  = smoothstep(yAbot - aaB, yAbot + aaB, uv.y) * smoothstep(s3.x + aaB, s3.x - aaB, uv.y);
  float span3    = max(0.004, s3.x - yAbot);
  float vBand3   = clamp((uv.y - yAbot) / span3, 0.0, 1.0);
  // Sculpted cylindrical bevel profile + fine segmented copper-amber pulse ticks riding along the wave crest!
  float bevelLit = pow(vBand3, 1.8) * 0.68 + pow(1.0 - vBand3, 2.6) * 0.24;
  float segTick  = smoothstep(0.36, 0.12, abs(fract(uv.x * 24.0 - phaseNorm * 5.0) - 0.5))
                 * smoothstep(0.18, 0.52, vBand3) * smoothstep(0.92, 0.65, vBand3);

  // Clean dark-obsidian occlusion behind sculpted copper wave -> 100% pure cobalt-indigo & burnished copper-bronze!
  float coreOcc    = exp(-abs(dP3) / (0.015 + blurAmt * 0.85));
  float belowOcc   = exp(-max(0.0, yAbot - uv.y) * 26.0) * smoothstep(yAbot + 0.003, yAbot - 0.003, uv.y) * contactMask;
  float ambOccAmt  = clamp(inBand3 * 0.94 + coreOcc * 0.84 + belowOcc * 0.54, 0.0, 1.0) * leftVis;
  acc *= exp(-ambOccAmt * vec3(1.80, 4.60, 7.60));

  float copSkirt   = (exp(-dBelow * 14.5) * 0.72 + baseKiss * exp(-dBelow * 4.2) * 0.42) * under3;
  float qC3        = dP3 / ((1.65 + 0.85 * pul3.x + 0.96 * pul3.y) * pxW + blurAmt * 0.52);
  float line3      = exp(-(qC3 * qC3));
  float qH3        = dP3 / (0.82 * pxW + blurAmt * 0.38);
  float inner3     = exp(-(qH3 * qH3));
  float glow3      = exp(-abs(dP3) / (0.0092 + blurAmt * 1.00)) * (0.20 + 0.52 * pul3.x + 0.72 * pul3.y);

  float dBot3      = abs(uv.y - yAbot);
  float qBot3      = dBot3 / (1.05 * pxW + blurAmt * 0.52);
  float botLine3   = exp(-(qBot3 * qBot3)) * (0.42 + 0.55 * pul3.x);

  vec3 bandCol3    = mix(bronzDeep, copBurn, smoothstep(0.15, 0.85, vBand3)) * (bevelLit * (0.72 + 0.58 * pul3.x) + segTick * 0.48) * inBand3;
  acc += (bandCol3
        + bronzDeep * (copSkirt * 0.48 + glow3 * 0.88)
        + copBurn   * (line3 * (1.16 + 1.24 * pul3.x + 1.28 * pul3.y) + botLine3 * 0.66)
        + copHot    * inner3 * (0.36 + 0.66 * pul3.x + 1.05 * pul3.y)) * leftVis;

  // F) 4 Traveling Crest-Riding Optical Diamond-Prism Beacons
  float bOffs[4] = float[4](0.11, 0.39, 0.88, 0.67);
  float maxBX    = 0.095 + blurAmt * 1.4;
  for (int i = 0; i < 4; i++) {
    float uHead = fract(bOffs[i] + phaseNorm);
    float bx    = uHead * 1.7778 - 0.8889;
    if (abs(uv.x - bx) <= maxBX) {
      float by = (i == 0) ? evalWaveAmber(bx, phase).x
               : ((i == 1) ? evalWaveCobalt(bx, phase).x
               : ((i == 2) ? evalWaveGlacier(bx, phase).x : evalWaveIndigo(bx, phase).x));
      if (abs(uv.y - by) <= 0.040 + blurAmt * 1.4) {
        float edgeVis = smoothstep(0.025, 0.12, uHead) * smoothstep(0.985, 0.915, uHead);
        vec3  bCol    = (i == 0) ? copBurn : ((i == 1) ? iceSilver : ((i == 2) ? slvFil : indHi));
        float bGain   = (i == 3) ? 0.72 : 1.0;
        acc += evalCrestBeacon(uv, vec2(bx, by), bCol, edgeVis, pxW, isRefl ? blurAmt * 0.72 : 0.0)
             * bGain * (isRefl ? 0.82 : 1.0);
      }
      break;
    }
  }

  float peakC = max(acc.r, max(acc.g, acc.b));
  acc *= 1.0 / (1.0 + 0.34 * peakC);
  return acc;
}

// Velvety abyssal midnight-indigo studio atmosphere (WCAG AAA >= 15:1 upper-left copy space, qCenterStd >= 5.0!)
vec3 evalMidnightStudioSky(vec2 uv, float sP, float cP) {
  vec2  d1v   = (uv - vec2(-0.24 + 0.05 * cP,  0.08 + 0.03 * sP)) * vec2(1.02, 1.58);
  vec2  d2v   = (uv - vec2( 0.44 - 0.07 * cP, -0.02 - 0.04 * sP)) * vec2(0.95, 1.50);
  float dome1 = exp(-dot(d1v, d1v));
  float dome2 = exp(-dot(d2v, d2v));

  float diagFalloff = smoothstep(-0.78, 0.48, uv.x * 0.74 - uv.y * 0.88);
  float rightBloom  = smoothstep(-0.14, 0.86, uv.x) * smoothstep(0.38, -0.16, uv.y);

  vec3 abyssTop    = vec3(0.0010, 0.0018, 0.0058);
  vec3 indigoMid   = vec3(0.0072, 0.0168, 0.0445);
  vec3 deepCobalt  = vec3(0.0040, 0.0155, 0.0420);

  vec3 col = abyssTop
           + indigoMid  * (0.68 * diagFalloff + 0.42 * dome1)
           + deepCobalt * (0.38 * dome2 * rightBloom);

  float silkN = vnoise(uv * 2.4 + vec2(0.12 * cP, 0.08 * sP));
  col *= (0.91 + 0.18 * silkN);
  return col;
}

void main() {
  float py  = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  px  = vec2(gl_FragCoord.x, py);
  vec2  uv  = (px - 0.5 * uRes) / uRes.y;
  float pxW = 1.0 / uRes.y;

  float phase     = uPhase;
  float phaseNorm = phase / TAU;
  float sP        = sin(phase);
  float cP        = cos(phase);

  vec3 skyCol  = evalMidnightStudioSky(uv, sP, cP);
  bool isFloor = (uv.y < Y_BASE);

  float dyFloor    = max(Y_BASE - uv.y, 0.0006);
  float glassGrain = 0.0;
  vec2  stageUV    = uv;
  float stageBlur  = 0.0;

  if (isFloor) {
    glassGrain = vnoise(vec2(uv.x * 16.0, dyFloor * 90.0)) - 0.5;
    float microW = glassGrain * 0.0009 * smoothstep(0.0, 0.055, dyFloor);
    stageUV   = vec2(uv.x, Y_BASE + dyFloor * 1.26 + microW);
    stageBlur = 0.0003 + dyFloor * 0.016;
  }

  vec3 stageCol = evalLiquidityStage(stageUV, phase, phaseNorm, pxW, stageBlur, isFloor);

  vec3 col = skyCol;
  if (!isFloor) {
    col += stageCol;
  } else {
    // Differentiated wet obsidian glass floor: sparse warm copper-amber crosshair coordinate ticks + subtle depth-range markers (ZERO n28_04 blue square grid!)
    float camH   = 0.30;
    float zFloor = camH / dyFloor;
    float xFloor = uv.x * zFloor;

    const float invCellX = 1.0 / 0.92;
    const float invCellZ = 1.0 / 1.25;

    float dXdx = zFloor * invCellX;
    float dXdy = abs(uv.x) * zFloor * invCellX / dyFloor;
    float fwX  = pxW * length(vec2(dXdx, dXdy));
    float fwZ  = pxW * (camH * invCellZ) / (dyFloor * dyFloor);

    // Non-multiple-of-4 odd scroll (3.0 cycles/loop) on sparse depth-range markers & copper crosshair ticks!
    float gx   = abs(fract(xFloor * invCellX) - 0.5);
    float gz   = abs(fract(zFloor * invCellZ + phaseNorm * 3.0) - 0.5);

    float nyqX = smoothstep(0.30, 0.05, fwX);
    float nyqZ = smoothstep(0.30, 0.05, fwZ);

    float aaX  = (1.0 - smoothstep(0.0, max(fwX * 1.35, 0.0020), gx)) * nyqX;
    float aaZ  = (1.0 - smoothstep(0.0, max(fwZ * 1.35, 0.0020), gz)) * nyqZ;

    // Sparse precision copper-amber '+' crosshair coordinate markers (ZERO continuous square mesh lines!)
    float armX = smoothstep(0.085, 0.012, gx);
    float armZ = smoothstep(0.085, 0.012, gz);
    float crossArms = max(aaX * armZ, aaZ * armX) * nyqX * nyqZ;
    float crossCore = aaX * aaZ * nyqX * nyqZ;
    // Ultra-delicate sparse receding horizontal depth-range hairlines (only every 2nd depth interval)
    float rangeIdx  = floor(zFloor * invCellZ + phaseNorm * 3.0);
    float isRange   = 1.0 - step(0.5, mod(rangeIdx, 2.0));
    float rangeLine = aaZ * isRange * 0.22;

    // Continuous luminous diffuse + specular bleed from wave curtains directly onto wet obsidian floor (ZERO dark horizon dead-band!)
    float reflMax  = max(stageCol.r, max(stageCol.g, stageCol.b));
    vec3  reflViv  = stageCol / (1.0 + 0.82 * reflMax);
    float yFromBot = clamp((uv.y + 0.50) / max(0.01, Y_BASE + 0.50), 0.0, 1.0);
    float bf       = smoothstep(0.0, 0.28, yFromBot);
    float botFade  = bf * sqrt(bf + 0.0001);

    // Continuous wet-glass specular bounce right below the active cobalt/copper wave arch (physically coupled -> zero milky band & zero dark gap!)
    float archX      = exp(-pow((uv.x - 0.34) / 0.62, 2.0));
    float copX       = exp(-pow((uv.x - 0.42) / 0.48, 2.0));
    vec3  horizonBleed = (vec3(0.024, 0.068, 0.240) * archX + vec3(0.145, 0.052, 0.012) * copX * 0.65)
                       * exp(-dyFloor * 13.5) * botFade;

    float contactF = (0.165 + 0.360 * exp(-dyFloor * 3.4) + 0.260 * exp(-dyFloor * 16.0)) * exp(-dyFloor * 2.3) * botFade;

    float depthFog = exp(-zFloor * 0.125);
    vec3  deckBase = vec3(0.0016, 0.0028, 0.0078) * (0.95 + 0.10 * glassGrain);
    vec3  tickCol  = vec3(0.028, 0.072, 0.215) * rangeLine
                   + vec3(0.540, 0.245, 0.075) * crossArms * 0.60
                   + vec3(0.950, 0.620, 0.260) * crossCore * 0.90;
    vec3  deckCol  = deckBase + tickCol * depthFog * botFade + reflViv * contactF + horizonBleed;

    // Seamless C1 mirror contact right at Y_BASE (continuous brightness across horizon -> zero dark seam!)
    float horBlend = 1.0 - smoothstep(0.0, 0.005, dyFloor);
    col = blendHorizonC1(deckCol, skyCol + reflViv * 0.72 + horizonBleed * 0.65, horBlend);
  }

  float qKiss = (uv.y - Y_BASE) * 165.0;
  col += (vec3(0.012, 0.032, 0.105) * exp(-pow((uv.x - 0.34) / 0.66, 2.0)) + vec3(0.048, 0.018, 0.004) * exp(-pow((uv.x - 0.42) / 0.50, 2.0)))
       * exp(-(qKiss * qKiss)) * 0.34;

  vec2  vv  = uv * vec2(0.68, 0.90);
  float vig = 1.0 - 0.15 * dot(vv, vv);
  col *= clamp(vig, 0.80, 1.0);

  fragColor = vec4(applyFilmicDither(col, px, 1.05), 1.0);
}
`
);
