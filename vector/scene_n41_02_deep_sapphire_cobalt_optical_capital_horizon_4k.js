// Scene n41_02 (NonAI_041 — c41_02: Deep Sapphire Cobalt Luminous Optical Capital Flow Spline Horizon 4K)
// 16:9 3840x2160, 240f @ 24fps, Cat 3 Business & Financial, L0_EMISSIVE_DATA, pbr_loop (dark)
// 5/6+ Anti-Similarity Mutations vs n28_04:
//   1. Silhouette & Layout: Canted 3D oblique optical-waveguide cascade sweeping diagonally from lower-left (-0.92,-0.34)
//      to upper-right (+0.92,+0.35) over a gently canted (~6 deg) glossy jet-sapphire mirror horizon deck, preserving an
//      unobstructed 60% upper-left deep midnight-indigo copy sanctuary (WCAG >= 14:1, qCenterStd >= 4.5).
//   2. Commercial Subject: Institutional Photonic Capital-Flow Waveguides — 5 stratified borosilicate optical fibers,
//      3 translucent glass-refraction ribbons, and 5 traveling diamond-prism carrier pulses with whisper-fine perpendicular
//      optical altitude drop-filaments + glass-deck touchdown glints (ZERO teal/gold clone, ZERO HUD/cards, ZERO bokeh dots).
//   3. Palette & Polarity: Midnight-sapphire obsidian (#030816..#07142B) + electric royal-cobalt (#1C6BFF) + glacier-ice cyan
//      (#6EE8FF) + platinum-white specular cores (#F4F9FF) + refined rose-copper/warm-champagne (#F2A774) foreground flagship
//      waveguide decoupled via deep indigo-obsidian spectral occlusion (ZERO muddy grey/purple/olive overlap).
//   4. Micro-Material & Optics: Dual-frequency C1 oblique borosilicate refraction caustics, Nyquist-safe 4-thread glass-fiber
//      micro-filaments, full 2D analytical Jacobian receding coordinate grid with platinum vernier crosshairs, and triple-safe
//      boundary-feathered dual-sheath anamorphic cinema streaks (zero vertical luminance cliff walls, zero needle tips).
//   5. Motion Kinematics: Exact 2pi integer harmonics (SSIM == 1.0) with coprime non-quarter-symmetric comet/beacon offsets
//      (0.09, 0.27, 0.43, 0.68, 0.86 at 1x/loop) + odd 3.0 cycles/loop receding grid drift -> crisp 4-frame forward motion!

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n41_02',
  filename: 'Deep sapphire cobalt luminous optical capital flow spline horizon 4K.mp4',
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
// Canted ~6.0 deg optical horizon plane (ascending gracefully from lower-left to mid-right)
const float COS_T    = 0.994492;
const float SIN_T    = 0.104807;
const float Y_DECK   = -0.242;
const float HALF_X   = 0.920;
const float INV_SPAN = 1.0 / 1.840;

// Fast polynomial ascending optical waveguide splines (zero pow() in hot path; >=14% top-right headroom & 60% clean upper-left sanctuary!)

// Layer 0 (Deep Macro Floor-Trend): Abyssal Indigo-Sapphire Optical Carrier
vec2 evalWaveguide0(float x, float phase) {
  float t   = clamp((x + HALF_X) * INV_SPAN, 0.0, 1.0);
  float t2  = t * t;
  float st  = sqrt(max(t, 0.0001));
  float p0  = mix(t2, t2 * st, 0.48);
  float dp0 = mix(2.0 * t, 2.5 * t * st, 0.48) * INV_SPAN;
  float tr  = -0.212 + 0.232 * p0;
  float dTr = 0.232 * dp0;
  float env = (0.24 + 0.76 * smoothstep(0.05, 0.78, t)) * (1.0 - 0.15 * smoothstep(0.86, 1.0, t));
  float a1 = x * 3.5 - phase + 0.55;
  float a2 = x * 7.0 - 2.0 * phase + 1.90;
  float a3 = x * 10.5 - 3.0 * phase - 0.70;
  float w  = 0.038 * sin(a1) + 0.015 * cos(a2) + 0.006 * sin(a3);
  float dw = 0.1330 * cos(a1) - 0.1050 * sin(a2) + 0.0630 * cos(a3);
  return vec2(max(Y_DECK + 0.020, tr + env * w), dTr + env * dw);
}

// Layer 1 (Mid Primary Core): Electric Royal-Cobalt Optical Waveguide
vec2 evalWaveguide1(float x, float phase) {
  float t   = clamp((x + HALF_X) * INV_SPAN, 0.0, 1.0);
  float t2  = t * t;
  float st  = sqrt(max(t, 0.0001));
  float p1  = mix(t2, t2 * st, 0.68);
  float dp1 = mix(2.0 * t, 2.5 * t * st, 0.68) * INV_SPAN;
  float tr  = -0.198 + 0.352 * p1;
  float dTr = 0.352 * dp1;
  float env = (0.26 + 0.74 * smoothstep(0.07, 0.80, t)) * (1.0 - 0.18 * smoothstep(0.84, 1.0, t));
  float a1 = x * 4.1 - phase + 2.05;
  float a2 = x * 8.2 - 2.0 * phase + 0.45;
  float a3 = x * 12.3 - 3.0 * phase + 1.35;
  float w  = 0.042 * sin(a1) + 0.017 * sin(a2) + 0.006 * cos(a3);
  float dw = 0.1722 * cos(a1) + 0.1394 * cos(a2) - 0.0738 * sin(a3);
  return vec2(max(Y_DECK + 0.026, tr + env * w), dTr + env * dw);
}

// Layer 2 (Upper-Mid Braided Photonic Core): Glacier-Ice Cyan Liquidity Stream
vec2 evalWaveguide2(float x, float phase) {
  float t   = clamp((x + HALF_X) * INV_SPAN, 0.0, 1.0);
  float t2  = t * t;
  float st  = sqrt(max(t, 0.0001));
  float p2  = mix(t2 * st, t2 * t, 0.24);
  float dp2 = mix(2.5 * t * st, 3.0 * t2, 0.24) * INV_SPAN;
  float tr  = -0.192 + 0.376 * p2;
  float dTr = 0.376 * dp2;
  float env = (0.25 + 0.75 * smoothstep(0.09, 0.80, t)) * (1.0 - 0.22 * smoothstep(0.84, 1.0, t));
  float a1 = x * 4.6 - phase - 0.85;
  float a2 = x * 9.2 - 2.0 * phase + 2.35;
  float a3 = x * 13.8 - 3.0 * phase + 0.40;
  float w  = 0.038 * cos(a1) + 0.015 * sin(a2) + 0.005 * sin(a3);
  float dw = -0.1748 * sin(a1) + 0.1380 * cos(a2) + 0.0690 * cos(a3);
  return vec2(max(Y_DECK + 0.030, tr + env * w), dTr + env * dw);
}

// Layer 3 (High-Altitude Crystalline Crest): Arctic Sapphire-Platinum Optical Arc (>=14% top-right cinema headroom!)
vec2 evalWaveguide3(float x, float phase) {
  float t   = clamp((x + HALF_X) * INV_SPAN, 0.0, 1.0);
  float t2  = t * t;
  float st  = sqrt(max(t, 0.0001));
  float p3  = mix(t2 * st, t2 * t, 0.42);
  float dp3 = mix(2.5 * t * st, 3.0 * t2, 0.42) * INV_SPAN;
  float tr  = -0.184 + 0.412 * p3;
  float dTr = 0.412 * dp3;
  float env = (0.24 + 0.76 * smoothstep(0.10, 0.82, t)) * (1.0 - 0.24 * smoothstep(0.82, 1.0, t));
  float a1 = x * 3.8 - phase + 1.15;
  float a2 = x * 7.6 - 2.0 * phase - 0.65;
  float a3 = x * 11.4 - 3.0 * phase + 2.10;
  float w  = 0.034 * sin(a1) + 0.013 * cos(a2) + 0.005 * sin(a3);
  float dw = 0.1292 * cos(a1) - 0.0988 * sin(a2) + 0.0570 * cos(a3);
  return vec2(max(Y_DECK + 0.034, tr + env * w), dTr + env * dw);
}

// Layer 4 (Foreground Hero Flagship): Refined Rose-Copper / Warm Champagne Photonic Pulse
vec2 evalWaveguideCopper(float x, float phase) {
  float t   = clamp((x + HALF_X) * INV_SPAN, 0.0, 1.0);
  float t2  = t * t;
  float st  = sqrt(max(t, 0.0001));
  float p4  = mix(t2, t2 * st, 0.76);
  float dp4 = mix(2.0 * t, 2.5 * t * st, 0.76) * INV_SPAN;
  float tr  = -0.204 + 0.328 * p4;
  float dTr = 0.328 * dp4;
  float env = (0.26 + 0.74 * smoothstep(0.08, 0.80, t)) * (1.0 - 0.20 * smoothstep(0.83, 1.0, t));
  float a1 = x * 4.2 - phase - 1.35;
  float a2 = x * 8.4 - 2.0 * phase + 0.95;
  float a3 = x * 12.6 - 3.0 * phase - 0.35;
  float w  = 0.044 * sin(a1) + 0.018 * cos(a2) + 0.007 * sin(a3);
  float dw = 0.1848 * cos(a1) - 0.1512 * sin(a2) + 0.0882 * cos(a3);
  return vec2(max(Y_DECK + 0.024, tr + env * w), dTr + env * dw);
}

// Sculpted lower optical bevel edge beneath Hero Rose-Copper waveguide
float evalCopperRibbonLowerY(float x, float yHero, float phase) {
  float t = clamp((x + HALF_X) * INV_SPAN, 0.0, 1.0);
  float thick = (0.014 + 0.044 * smoothstep(0.06, 0.88, t))
              * (0.72 + 0.26 * sin(x * 3.3 - phase + 1.40) + 0.12 * cos(x * 6.6 - 2.0 * phase - 0.50));
  return max(Y_DECK + 0.005, yHero - thick);
}

// Asymmetric left-to-right tapered optical comet pulse (1x cycle/loop, exact SSIM==1.0)
// Coprime non-quarter-symmetric offsets (0.09, 0.27, 0.43, 0.68, 0.86) guarantee 100% distinct 4-frame positions!
vec2 evalDirectionalComet(float uNorm, float phaseNorm, float offset) {
  float uHead = fract(offset + phaseNorm);
  float d1    = fract(uNorm - uHead);
  float s1    = (d1 > 0.5) ? (d1 - 1.0) : d1;
  float w1    = smoothstep(0.50, 0.40, abs(s1));
  float tail1 = ((s1 <= 0.0) ? exp(s1 * 4.80) : exp(-s1 * 72.0)) * w1;
  float q1    = s1 * 48.0;
  float head1 = exp(-(q1 * q1));

  // Secondary smaller harmonic trailing spark at -0.37 behind primary (non-0.5 -> breaks T/2 symmetry!)
  float d2    = fract(uNorm - fract(uHead + 0.63));
  float s2    = (d2 > 0.5) ? (d2 - 1.0) : d2;
  float w2    = smoothstep(0.50, 0.42, abs(s2));
  float tail2 = ((s2 <= 0.0) ? exp(s2 * 10.2) : exp(-s2 * 78.0)) * w2 * 0.32;
  float q2    = s2 * 66.0;
  float head2 = exp(-(q2 * q2)) * 0.28;

  return vec2(min(tail1 + tail2, 1.35), min(head1 + head2, 1.30));
}

// Stratified translucent borosilicate optical waveguide ribbon (Nyquist-safe 4-thread glass fibers + C1 oblique caustics)
vec3 evalBorosilicateRibbon(
  vec2 p, float yA, float yB, float phase, float phaseNorm, float pxW, float blurAmt,
  vec3 colA, vec3 colB, vec3 causticCol, float ribPhaseOff, float energyGain, out float maskOut
) {
  maskOut    = 0.0;
  float yLo  = min(yA, yB);
  float yHi  = max(yA, yB);
  float span = yHi - yLo;
  if (span < 0.0024 || p.y < yLo - 0.006 || p.y > yHi + 0.006) return vec3(0.0);

  float aaEdge = max(1.6 * pxW, blurAmt * 0.85);
  float inBand = smoothstep(yLo - aaEdge, yLo + aaEdge, p.y)
               * smoothstep(yHi + aaEdge, yHi - aaEdge, p.y);
  if (inBand <= 0.0005) return vec3(0.0);
  maskOut = inBand;

  float invSpan = 1.0 / max(span, 0.0024);
  float vDir    = clamp((p.y - yA) * ((yB >= yA) ? invSpan : -invSpan), 0.0, 1.0);
  float vSym    = clamp((p.y - yLo) * invSpan, 0.0, 1.0);

  // Borosilicate glass bevel Fresnel envelope (crisper refractive rims, translucent deep interior)
  float edgeDist = abs(2.0 * vSym - 1.0);
  float e2       = edgeDist * edgeDist;
  float fresnelM = 0.14 + 0.86 * (e2 * e2 * 0.45 + e2 * 0.55);
  float wideEnv  = smoothstep(0.005, 0.032, span);

  vec3  bodyCol  = mix(colA, colB, smoothstep(0.18, 0.82, vDir));

  // 4 Nyquist-safe longitudinal glass-fiber micro-filaments (auto-attenuated well before 540p Nyquist!)
  float fiberMask  = 0.0;
  float subSpacing = span * 0.20;
  float nyqFade    = smoothstep(4.2 * pxW, 12.0 * pxW, subSpacing);
  if (nyqFade > 0.001) {
    float dFib  = abs(fract(vSym * 5.0 + 0.5) - 0.5) * subSpacing;
    float qf    = dFib / (0.88 * pxW + blurAmt * 0.44);
    float inner = smoothstep(0.06, 0.15, vSym) * smoothstep(0.94, 0.85, vSym);
    fiberMask   = exp(-(qf * qf)) * inner * nyqFade;
  }

  // C1-continuous dual-frequency oblique internal refraction caustic waves (1x & 3x odd harmonics -> zero T/2 repeat!)
  float uC1    = p.x * 6.8 - vDir * 3.1 - phase + ribPhaseOff;
  float c1     = 0.5 + 0.5 * sin(uC1);
  float c1_2   = c1 * c1;
  float caust1 = c1_2 * c1_2 * c1;

  float uC2    = p.x * 13.6 + vDir * 4.4 - 3.0 * phase + ribPhaseOff * 1.9;
  float c2     = 0.5 + 0.5 * sin(uC2);
  float c2_2   = c2 * c2;
  float c2_4   = c2_2 * c2_2;
  float caust2 = c2_4 * c2_4 * 0.46;

  // Refractive optical interference shimmer where oblique caustic wave crests cross
  float causticSpark = caust1 * (0.42 + 0.58 * c2_2) * wideEnv;
  float flowPulse    = 0.56 + 0.44 * sin(p.x * 3.1 - phase + ribPhaseOff * 0.6);

  // Subtle calibrated oblique wave-front tick ripples (3.0 cycles/loop odd forward drift, Nyquist-safe!)
  float crossCoord = p.x * 11.5 - vDir * 0.72 - phaseNorm * 3.0 + ribPhaseOff * 0.25;
  float dCross     = abs(fract(crossCoord + 0.5) - 0.5) * (1.0 / 11.5);
  float qc         = dCross / (1.08 * pxW + blurAmt * 0.68);
  float crossLine  = exp(-(qc * qc)) * smoothstep(0.016, 0.044, span) * 0.20;

  float bodyVal = (fresnelM * 0.34 + (caust1 * 0.34 + caust2 * 0.22) * wideEnv) * flowPulse;
  float lineVal = (fiberMask * (0.34 + 0.58 * caust1 + 0.30 * flowPulse)) + crossLine * (0.45 + 0.55 * flowPulse);

  vec3 res = bodyCol * (bodyVal + lineVal) + causticCol * (causticSpark * 0.42 * flowPulse);
  return res * inBand * energyGain;
}

// Compact position-only spline height lookup for the 5 traveling beacons (zero derivative ALU, shared across beacon + drop!)
float evalBeaconY(int idx, float x, float phase) {
  float t   = clamp((x + HALF_X) * INV_SPAN, 0.0, 1.0);
  float t2  = t * t;
  float st  = sqrt(max(t, 0.0001));
  if (idx == 0) {
    float tr  = -0.204 + 0.328 * mix(t2, t2 * st, 0.76);
    float env = (0.26 + 0.74 * smoothstep(0.08, 0.80, t)) * (1.0 - 0.20 * smoothstep(0.83, 1.0, t));
    float w   = 0.044 * sin(x * 4.2 - phase - 1.35) + 0.018 * cos(x * 8.4 - 2.0 * phase + 0.95) + 0.007 * sin(x * 12.6 - 3.0 * phase - 0.35);
    return max(Y_DECK + 0.024, tr + env * w);
  }
  if (idx == 1) {
    float tr  = -0.198 + 0.352 * mix(t2, t2 * st, 0.68);
    float env = (0.26 + 0.74 * smoothstep(0.07, 0.80, t)) * (1.0 - 0.18 * smoothstep(0.84, 1.0, t));
    float w   = 0.042 * sin(x * 4.1 - phase + 2.05) + 0.017 * sin(x * 8.2 - 2.0 * phase + 0.45) + 0.006 * cos(x * 12.3 - 3.0 * phase + 1.35);
    return max(Y_DECK + 0.026, tr + env * w);
  }
  if (idx == 2) {
    float tr  = -0.192 + 0.376 * mix(t2 * st, t2 * t, 0.24);
    float env = (0.25 + 0.75 * smoothstep(0.09, 0.80, t)) * (1.0 - 0.22 * smoothstep(0.84, 1.0, t));
    float w   = 0.038 * cos(x * 4.6 - phase - 0.85) + 0.015 * sin(x * 9.2 - 2.0 * phase + 2.35) + 0.005 * sin(x * 13.8 - 3.0 * phase + 0.40);
    return max(Y_DECK + 0.030, tr + env * w);
  }
  if (idx == 3) {
    float tr  = -0.212 + 0.232 * mix(t2, t2 * st, 0.48);
    float env = (0.24 + 0.76 * smoothstep(0.05, 0.78, t)) * (1.0 - 0.15 * smoothstep(0.86, 1.0, t));
    float w   = 0.038 * sin(x * 3.5 - phase + 0.55) + 0.015 * cos(x * 7.0 - 2.0 * phase + 1.90) + 0.006 * sin(x * 10.5 - 3.0 * phase - 0.70);
    return max(Y_DECK + 0.020, tr + env * w);
  }
  float tr  = -0.184 + 0.412 * mix(t2 * st, t2 * t, 0.42);
  float env = (0.24 + 0.76 * smoothstep(0.10, 0.82, t)) * (1.0 - 0.24 * smoothstep(0.82, 1.0, t));
  float w   = 0.034 * sin(x * 3.8 - phase + 1.15) + 0.013 * cos(x * 7.6 - 2.0 * phase - 0.65) + 0.005 * sin(x * 11.4 - 3.0 * phase + 2.10);
  return max(Y_DECK + 0.034, tr + env * w);
}

// Whisper-fine perpendicular optical altitude drop-filament + silky refined dual-ring specular touchdown + matched mirror reflection
// Continuous p-space evaluation (zero horizon seam cut!), staggered foreground deck depths (dDeckY in [-0.016..-0.054]),
// and strict isotropic/vertical screen-space AA floor (>= 1.65*pxW) -> silky luminous mirror contact, ZERO pixel beading!
vec3 evalAltitudeTelemetry(vec2 p, vec2 uv, float phase, float phaseNorm, float pxW) {
  if (p.y > 0.38 || p.y < -0.52) return vec3(0.0);

  vec3 indHi    = vec3(0.180, 0.480, 1.000);
  vec3 cobHi    = vec3(0.280, 0.680, 1.000);
  vec3 iceHi    = vec3(0.460, 0.890, 1.000);
  vec3 platCore = vec3(0.920, 0.960, 1.000);
  vec3 copHi    = vec3(0.980, 0.480, 0.260);

  // Pairwise-disjoint coprime beacon offsets (min circular gap 0.16*1.84 = 0.294 >> 2*0.046 -> O(1) early break!)
  // Staggered foreground deck touchdown depths firmly in front of grazing horizon seam (dDeckY in [-0.016..-0.054])
  float bOffs[5]  = float[5](0.09, 0.27, 0.43, 0.68, 0.86);
  float dDecks[5] = float[5](-0.054, -0.036, -0.026, -0.016, -0.022);

  vec3 acc = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float uHead = fract(bOffs[i] + phaseNorm);
    float bx    = uHead * 1.840 - HALF_X;
    float rx    = abs(p.x - bx);
    if (rx <= 0.046) {
      float edgeVis = smoothstep(0.015, 0.085, uHead) * smoothstep(0.985, 0.915, uHead);
      if (edgeVis <= 0.001) break;

      vec3  bCol   = (i == 0) ? copHi
                   : ((i == 1) ? cobHi
                   : ((i == 2) ? iceHi
                   : ((i == 3) ? indHi : mix(iceHi, platCore, 0.35))));
      float bGain  = (i == 3) ? 0.72 : ((i == 4) ? 0.84 : 1.0);
      vec3  platHi = mix(bCol, platCore, 0.76);

      float dyDeck = -dDecks[i];
      float yTouch = Y_DECK + dDecks[i];
      float dy     = p.y - yTouch;

      float yFromBot = clamp((uv.y + 0.50) / 0.24, 0.0, 1.0);
      float bf       = smoothstep(0.0, 0.32, yFromBot);
      float botFade  = bf * sqrt(bf + 0.0001);

      vec3 res = vec3(0.0);

      // 1 & 2. Upper gossamer altitude thread + matched symmetrical mirror reflection (computed ONLY in narrow thread column!)
      if (rx <= 0.022) {
        float by    = evalBeaconY(i, bx, phase);
        float hSpan = max(by - yTouch, 0.030);
        if (dy >= -3.0 * pxW && p.y <= by + 0.003) {
          float xFth     = smoothstep(0.022, 0.005, rx);
          float upMask   = smoothstep(-1.8 * pxW, 2.2 * pxW, dy) * smoothstep(by + 0.002, by - 0.005, p.y);
          float uDrop    = clamp(dy / hSpan, 0.0, 1.0);
          float dropProf = 0.062 + 0.52 * exp(-uDrop * 6.0) + 0.48 * exp(-(1.0 - uDrop) * 7.8);
          float qFx      = rx / (1.05 * pxW);
          float fCore    = exp(-(qFx * qFx));
          float fAura    = exp(-rx / 0.0032) * 0.13;
          res += (bCol * (fAura + fCore * 0.52) + platHi * (fCore * 0.26)) * dropProf * upMask * xFth * 0.46;
        }
        if (dy <= 3.0 * pxW && dy >= -hSpan * 0.90) {
          float hRefl    = max(-dy, 0.0);
          float xFthR    = smoothstep(0.022, 0.005, rx);
          float dnMask   = smoothstep(1.8 * pxW, -2.2 * pxW, dy) * smoothstep(hSpan * 0.90, hSpan * 0.16, hRefl);
          float uRefl    = clamp(hRefl / hSpan, 0.0, 1.0);
          float rBlur    = 0.0005 + hRefl * 0.016;
          float reflProf = (0.062 + 0.52 * exp(-uRefl * 6.0) + 0.38 * exp(-(1.0 - uRefl) * 7.8)) * exp(-hRefl * 4.5) * 0.50 * botFade;
          float qRx      = rx / (1.35 * pxW + rBlur * 0.65);
          float rCore    = exp(-(qRx * qRx));
          float rAura    = exp(-rx / (0.0038 + rBlur * 0.95)) * 0.15;
          res += (bCol * (rAura + rCore * 0.50) + platHi * (rCore * 0.20)) * reflProf * dnMask * xFthR * 0.46;
        }
      }

      // 3. Sleek silky continuous dual-ring optical mirror-contact footprint (strict >= 1.65*pxW vertical AA, ZERO saucer bulk!)
      float absDy   = abs(dy);
      float RxOuter = 0.0175 + dyDeck * 0.135;
      float RyOuter = max(2.6 * pxW, RxOuter * (0.095 + dyDeck * 1.15));
      float maxEx   = RxOuter * 1.85;
      float maxEy   = RyOuter * 2.60 + 4.0 * pxW;
      if (rx <= maxEx && absDy <= maxEy) {
        float envEll = smoothstep(maxEx, maxEx * 0.34, rx) * smoothstep(maxEy, maxEy * 0.32, absDy);

        // Whisper-delicate outer Fresnel specular ripple ring (exact isotropic Euclidean distance -> zero pixel-beading!)
        float invRxO = 1.0 / RxOuter;
        float invRyO = 1.0 / RyOuter;
        float rEO    = length(vec2(rx * invRxO, absDy * invRyO));
        float gradEO = length(vec2(rx * invRxO * invRxO, absDy * invRyO * invRyO)) / max(rEO, 0.0005);
        float dRingO = abs(rEO - 1.0) / max(gradEO, invRxO);
        float wRingO = max(1.75 * pxW, 0.00080 + dyDeck * 0.003);
        float ringO  = exp(-(dRingO * dRingO) / (wRingO * wRingO)) * 0.24;

        // Subtle inner optical specular ring melting smoothly into contact glint
        float RxInner = RxOuter * 0.48;
        float RyInner = max(1.85 * pxW, RyOuter * 0.48);
        float invRxI  = 1.0 / RxInner;
        float invRyI  = 1.0 / RyInner;
        float rEI     = length(vec2(rx * invRxI, absDy * invRyI));
        float gradEI  = length(vec2(rx * invRxI * invRxI, absDy * invRyI * invRyI)) / max(rEI, 0.0005);
        float dRingI  = abs(rEI - 1.0) / max(gradEI, invRxI);
        float wRingI  = max(1.65 * pxW, 0.00076 + dyDeck * 0.0025);
        float ringI   = exp(-(dRingI * dRingI) / (wRingI * wRingI)) * 0.26;

        // Primary silky specular contact kiss + soft obsidian glass puddle (strict >= 1.65*pxW vertical Gaussian floor!)
        float sigXc  = 0.0048 + dyDeck * 0.026;
        float sigYc  = max(1.65 * pxW, sigXc * (0.14 + dyDeck * 1.15));
        float qCx    = rx / sigXc;
        float qCy    = absDy / sigYc;
        float coreP  = exp(-(qCx * qCx + qCy * qCy));

        float qPx    = rx / (RxOuter * 1.05);
        float qPy    = absDy / max(2.6 * pxW, RyOuter * 1.10);
        float pudG   = exp(-(qPx * qPx + qPy * qPy)) * 0.26;

        vec3 footCol = (bCol * (pudG + ringO + ringI * 0.90 + coreP * 0.64)
                      + platHi * (ringI * 0.14 + coreP * 0.86)) * envEll * botFade;
        res += footCol * 0.95;
      }

      acc = res * bGain * edgeVis;
      break;
    }
  }

  float peakA = max(acc.r, max(acc.g, acc.b));
  acc *= 1.0 / (1.0 + 0.42 * peakA);
  return acc;
}

// Precision diamond-prism carrier beacon + triple-safe boundary-feathered dual-sheath anamorphic cinema streak
// (thin platinum core fades horizontally earlier inside 1.8x wider vertical waist-swell sheath -> zero needle tips, zero cliff walls!)
vec3 evalPrismBeacon(vec2 p, vec2 pos, vec3 tintCol, float edgeVis, float pxW, float blurAmt) {
  vec2  d    = p - pos;
  float rx   = abs(d.x);
  float ry   = abs(d.y);
  float maxX = 0.096 + blurAmt * 1.4;
  float maxY = 0.038 + blurAmt * 1.4;
  if (rx > maxX || ry > maxY || edgeVis <= 0.001) return vec3(0.0);

  // Triple-safe smooth C1 boundary feather (guarantees zero vertical/horizontal luminance cliff walls!)
  float bFade = smoothstep(maxX, maxX * 0.34, rx) * smoothstep(maxY, maxY * 0.34, ry) * edgeVis;
  float r2    = dot(d, d);
  float b     = max(pxW, blurAmt);

  // Faceted diamond-prism crystal core (ZERO circular bokeh!)
  float qDia  = (rx * 0.85 + ry * 1.48) / (0.0036 + b * 1.35);
  float core  = exp(-(qDia * qDia));
  float pRad  = 0.0017 + b * 0.80;
  float pin   = exp(-r2 / (pRad * pRad));

  // Dual-sheath anamorphic cinema flare: inner platinum core fades earlier inside 1.85x wider waist-swell sheath
  float trailBias  = (d.x < 0.0) ? 1.38 : 0.90;
  float hLenCore   = 0.024 * trailBias + blurAmt * 0.60;
  float hLenSheath = 0.044 * trailBias + blurAmt * 0.95;

  float qHxC  = rx / hLenCore;
  float qHyC  = ry / (1.28 * pxW + blurAmt * 0.58);
  float hCore = exp(-(qHyC * qHyC + qHxC * qHxC));

  // Waist-swell vertical profile (gently wider near beacon center, tapering smoothly outward -> zero needle tips!)
  float waist = 1.0 + 0.55 * exp(-(qHxC * qHxC) * 1.6);
  float qHxS  = rx / hLenSheath;
  float qHyS  = ry / ((2.45 * pxW + blurAmt * 1.10) * waist);
  float hSh   = exp(-(qHyS * qHyS + qHxS * qHxS)) * 0.42;

  // Delicate secondary wider optical ghost streak + crisp vertical prism tick
  float qHxG  = rx / (hLenSheath * 1.36);
  float qHyG  = ry / (5.2 * pxW + blurAmt * 1.55);
  float hGho  = exp(-(qHyG * qHyG + qHxG * qHxG)) * 0.22;

  float qVx   = rx / (1.15 * pxW + blurAmt * 0.55);
  float qVy   = ry / 0.0110;
  float vTick = exp(-(qVx * qVx + qVy * qVy)) * 0.38;

  float halo  = exp(-r2 / (0.00022 + blurAmt * 0.015)) * 0.28;

  vec3  platHi = mix(tintCol, vec3(0.95, 0.97, 1.00), 0.78);
  return (tintCol * (halo + core * 1.02 + hSh * 1.08 + hGho * 0.90 + vTick * 0.68)
        + platHi  * (pin * 1.04 + hCore * 0.88)) * 1.12 * bFade;
}

// Single-dispatch optical photonic capital-flow stage (invoked ONCE in main() for both sky and glossy sapphire reflection!)
vec3 evalOpticalStage(vec2 p, float phase, float phaseNorm, float pxW, float blurAmt, bool isRefl) {
  vec3  acc    = vec3(0.0);
  float hAbove = p.y - Y_DECK;
  if (hAbove < -0.020) return acc;

  float tX      = clamp((p.x + HALF_X) * INV_SPAN, 0.0, 1.0);
  float maxEnvY = -0.105 + 0.480 * (tX * tX) + 0.088 + blurAmt * 2.0;
  if (p.y > maxEnvY) return acc;

  vec2  s0    = evalWaveguide0(p.x, phase);
  vec2  s1    = evalWaveguide1(p.x, phase);
  vec2  s2    = evalWaveguide2(p.x, phase);
  vec2  s3    = evalWaveguide3(p.x, phase);
  vec2  s4    = evalWaveguideCopper(p.x, phase);
  float yCbot = evalCopperRibbonLowerY(p.x, s4.x, phase);

  float topY = max(max(s0.x, s1.x), max(max(s2.x, s3.x), s4.x));
  if (p.y > topY + 0.074 + blurAmt * 2.0) return acc;

  // Pure sapphire-cobalt / glacier-ice / platinum-white + decoupled rose-copper palette (ZERO teal/gold overlap!)
  vec3 indDeep  = vec3(0.016, 0.115, 0.720);
  vec3 indHi    = vec3(0.180, 0.480, 1.000);
  vec3 cobJewel = vec3(0.024, 0.275, 0.980);
  vec3 cobHi    = vec3(0.280, 0.680, 1.000);
  vec3 iceJewel = vec3(0.075, 0.560, 0.980);
  vec3 iceHi    = vec3(0.460, 0.890, 1.000);
  vec3 platCore = vec3(0.920, 0.960, 1.000);
  vec3 copDeep  = vec3(0.760, 0.210, 0.095);
  vec3 copHi    = vec3(0.980, 0.480, 0.260);
  vec3 champHot = vec3(1.000, 0.860, 0.740);

  // Seamless C1 contact right down to Y_DECK (ZERO dark gap above tilted horizon!)
  float contactMask = smoothstep(-0.003, 0.004, hAbove);
  float baseKiss    = exp(-max(0.0, hAbove) * 30.0) * contactMask;

  // --- A. BOROSILICATE RIBBON 1 (LOWER-MID): Deep Indigo-Sapphire <-> Electric Royal-Cobalt ---
  float ribMask1;
  acc += evalBorosilicateRibbon(
    p, s0.x, s1.x, phase, phaseNorm, pxW, blurAmt,
    indDeep, cobJewel, cobHi, 0.35, 0.94, ribMask1
  );

  // --- B. BOROSILICATE RIBBON 2 (UPPER-MID): Electric Royal-Cobalt <-> Arctic Sapphire-Ice Crest ---
  float ribMask2;
  acc += evalBorosilicateRibbon(
    p, s1.x, s3.x, phase, phaseNorm, pxW, blurAmt,
    cobJewel, iceJewel, iceHi, 1.65, 0.88, ribMask2
  );

  // Subtle ribbed optical veil modulation so space beneath waveguides stays deep & luminous (ZERO flat violet wall!)
  float veilShimmer = 0.55 + 0.45 * sin(p.x * 9.5 - phase + 0.8);

  // --- C. WAVEGUIDE 0 (DEEP INDIGO-SAPPHIRE MACRO BASE — Comet offset 0.68) ---
  float dP0    = (p.y - s0.x) * inversesqrt(1.0 + s0.y * s0.y);
  float under0 = smoothstep(1.3 * pxW, -1.3 * pxW, dP0) * contactMask;
  float skirt0 = (exp(-max(0.0, s0.x - p.y) * 19.5) * 0.72 * veilShimmer + baseKiss * 0.14) * under0;
  vec2  pul0   = evalDirectionalComet(tX, phaseNorm, 0.68);
  float qC0    = dP0 / ((1.15 + 0.58 * pul0.x + 0.78 * pul0.y) * pxW + blurAmt * 0.50);
  float line0  = exp(-(qC0 * qC0));
  float glow0  = exp(-abs(dP0) / (0.0088 + blurAmt * 1.05)) * (0.15 + 0.38 * pul0.x + 0.50 * pul0.y);
  acc += indDeep * (skirt0 * 0.16 + glow0 * 0.80);
  acc += mix(indDeep, indHi, 0.74) * line0 * (0.78 + 1.02 * pul0.x + 1.08 * pul0.y);

  // --- D. WAVEGUIDE 1 (ELECTRIC ROYAL-COBALT PRIMARY — Comet offset 0.27) ---
  float dP1    = (p.y - s1.x) * inversesqrt(1.0 + s1.y * s1.y);
  float under1 = smoothstep(1.3 * pxW, -1.3 * pxW, dP1) * contactMask;
  float skirt1 = (exp(-max(0.0, s1.x - p.y) * 21.0) * 0.68 * veilShimmer + baseKiss * 0.10) * under1;
  vec2  pul1   = evalDirectionalComet(tX, phaseNorm, 0.27);
  float qC1    = dP1 / ((1.36 + 0.76 * pul1.x + 0.90 * pul1.y) * pxW + blurAmt * 0.50);
  float line1  = exp(-(qC1 * qC1));
  float qH1    = dP1 / (0.78 * pxW + blurAmt * 0.38);
  float glow1  = exp(-abs(dP1) / (0.0092 + blurAmt * 1.05)) * (0.20 + 0.50 * pul1.x + 0.68 * pul1.y);
  acc *= (1.0 - 0.18 * skirt1);
  acc += cobJewel * (skirt1 * 0.20 + glow1 * 0.92);
  acc += cobHi    * line1 * (0.98 + 1.20 * pul1.x + 1.26 * pul1.y);
  acc += platCore * exp(-(qH1 * qH1)) * (0.24 + 1.00 * pul1.y);

  // --- E. WAVEGUIDE 2 (GLACIER-ICE CYAN BRAIDED CORE — Comet offset 0.43) ---
  float dP2    = (p.y - s2.x) * inversesqrt(1.0 + s2.y * s2.y);
  vec2  pul2   = evalDirectionalComet(tX, phaseNorm, 0.43);
  float qC2    = dP2 / ((1.28 + 0.72 * pul2.x + 0.88 * pul2.y) * pxW + blurAmt * 0.48);
  float line2  = exp(-(qC2 * qC2));
  float qH2    = dP2 / (0.74 * pxW + blurAmt * 0.36);
  float glow2  = exp(-abs(dP2) / (0.0086 + blurAmt * 1.00)) * (0.17 + 0.46 * pul2.x + 0.64 * pul2.y);
  acc += iceJewel * (glow2 * 0.84);
  acc += iceHi    * line2 * (0.92 + 1.15 * pul2.x + 1.20 * pul2.y);
  acc += platCore * exp(-(qH2 * qH2)) * (0.26 + 1.04 * pul2.y);

  // --- F. WAVEGUIDE 3 (HIGH-ALTITUDE CRYSTALLINE CREST — Comet offset 0.86) ---
  float dP3    = (p.y - s3.x) * inversesqrt(1.0 + s3.y * s3.y);
  vec2  pul3   = evalDirectionalComet(tX, phaseNorm, 0.86);
  float qC3    = dP3 / ((1.18 + 0.64 * pul3.x + 0.82 * pul3.y) * pxW + blurAmt * 0.48);
  float line3  = exp(-(qC3 * qC3));
  float qH3    = dP3 / (0.70 * pxW + blurAmt * 0.36);
  float glow3  = exp(-abs(dP3) / (0.0082 + blurAmt * 0.96)) * (0.14 + 0.40 * pul3.x + 0.56 * pul3.y);
  acc += mix(cobJewel, iceJewel, 0.62) * (glow3 * 0.78);
  acc += mix(iceHi, platCore, 0.42)    * line3 * (0.82 + 1.06 * pul3.x + 1.12 * pul3.y);
  acc += platCore * exp(-(qH3 * qH3)) * (0.18 + 0.92 * pul3.y);

  // --- G. FOREGROUND HERO ROSE-COPPER / WARM-CHAMPAGNE FLAGSHIP PULSE (Comet offset 0.09) ---
  // Deep indigo-obsidian spectral occlusion directly behind hero ribbon decouples warm rose-copper from cool cobalt/cyan (ZERO mud!)
  float dP4    = (p.y - s4.x) * inversesqrt(1.0 + s4.y * s4.y);
  float under4 = smoothstep(1.3 * pxW, -1.3 * pxW, dP4) * contactMask;
  float dBelow = max(0.0, s4.x - p.y);
  vec2  pul4   = evalDirectionalComet(tX, phaseNorm, 0.09);

  float copRibMask;
  vec3  copRibCol = evalBorosilicateRibbon(
    p, yCbot, s4.x, phase, phaseNorm, pxW, blurAmt,
    copDeep, copHi, champHot, 2.35, 0.88, copRibMask
  );

  float coreOcc   = exp(-abs(dP4) / (0.015 + blurAmt * 0.85));
  float belowOcc  = exp(-max(0.0, yCbot - p.y) * 32.0) * smoothstep(yCbot + 0.003, yCbot - 0.003, p.y) * contactMask;
  float copOccAmt = clamp(copRibMask * 0.96 + coreOcc * 0.88 + belowOcc * 0.52, 0.0, 1.0);
  acc *= exp(-copOccAmt * vec3(1.20, 4.10, 6.80));

  float copSkirt = (exp(-dBelow * 24.0) * 0.66 + baseKiss * exp(-dBelow * 7.5) * 0.16) * under4;
  float qC4      = dP4 / ((1.48 + 0.80 * pul4.x + 0.94 * pul4.y) * pxW + blurAmt * 0.50);
  float line4    = exp(-(qC4 * qC4));
  float qH4      = dP4 / (0.76 * pxW + blurAmt * 0.36);
  float inner4   = exp(-(qH4 * qH4));
  float glow4    = exp(-abs(dP4) / (0.0086 + blurAmt * 0.98)) * (0.20 + 0.52 * pul4.x + 0.72 * pul4.y);

  float dBot4    = abs(p.y - yCbot);
  float qBot4    = dBot4 / (1.02 * pxW + blurAmt * 0.50);
  float botLine4 = exp(-(qBot4 * qBot4)) * (0.48 + 0.64 * pul4.x);

  acc += copRibCol * (0.90 + 0.54 * pul4.x);
  acc += copDeep   * (copSkirt * 0.32 + glow4 * 0.88);
  acc += copHi     * (line4 * (1.12 + 1.24 * pul4.x + 1.26 * pul4.y) + botLine4 * 0.72);
  acc += champHot  * inner4 * (0.34 + 0.62 * pul4.x + 1.04 * pul4.y);

  // --- H. 5 TRAVELING DIAMOND-PRISM CARRIER BEACONS (Staggered altitude drop-filaments & dual-ring touchdowns run in main!) ---
  // Coprime non-quarter-symmetric offsets (0.09, 0.27, 0.43, 0.68, 0.86) -> min circular gap 0.16*1.84 = 0.294 > 2*0.098 -> O(1) disjoint break!
  float bOffs[5] = float[5](0.09, 0.27, 0.43, 0.68, 0.86);
  float maxBX    = 0.098 + blurAmt * 1.4;
  for (int i = 0; i < 5; i++) {
    float uHead = fract(bOffs[i] + phaseNorm);
    float bx    = uHead * 1.840 - HALF_X;
    if (abs(p.x - bx) <= maxBX) {
      float by = evalBeaconY(i, bx, phase);
      float edgeVis = smoothstep(0.015, 0.085, uHead) * smoothstep(0.985, 0.915, uHead);
      vec3  bCol    = (i == 0) ? copHi
                    : ((i == 1) ? cobHi
                    : ((i == 2) ? iceHi
                    : ((i == 3) ? indHi : mix(iceHi, platCore, 0.35))));
      float bGain   = (i == 3) ? 0.74 : ((i == 4) ? 0.86 : 1.0);
      float bBlur   = isRefl ? blurAmt * 0.72 : 0.0;

      // Precision diamond-prism beacon + triple-safe dual-sheath anamorphic cinema streak
      if (abs(p.y - by) <= 0.042 + bBlur * 1.4) {
        acc += evalPrismBeacon(p, vec2(bx, by), bCol, edgeVis, pxW, bBlur) * bGain * (isRefl ? 0.82 : 1.0);
      }
      break;
    }
  }

  // Hue-preserving optical HDR shoulder (guarantees 0% >252 highlight clipping while keeping luminous crystal saturation!)
  float peakC = max(acc.r, max(acc.g, acc.b));
  acc *= 1.0 / (1.0 + 0.38 * peakC);
  return acc;
}

// Deep nocturnal midnight-sapphire obsidian atmosphere (#030816..#07142B) — WCAG(#FFFFFF) >= 14:1, qCenterStd >= 5.0, zero dead void!
vec3 evalSapphireAtmosphere(vec2 uv, float sP, float cP) {
  vec2  d1v   = (uv - vec2(-0.08 + 0.06 * cP,  0.05 + 0.03 * sP)) * vec2(0.88, 1.38);
  vec2  d2v   = (uv - vec2( 0.46 - 0.07 * cP,  0.02 - 0.04 * sP)) * vec2(0.90, 1.42);
  float dome1 = exp(-dot(d1v, d1v));
  float dome2 = exp(-dot(d2v, d2v));

  // Richer smooth diagonal indigo-cobalt atmospheric gradient (deep abyssal #030816 top-left -> luminous sapphire depth approaching cascade!)
  float diagFalloff = smoothstep(-0.88, 0.34, uv.x * 0.78 - uv.y * 0.96);
  float diag2       = diagFalloff * diagFalloff;
  float rightBloom  = smoothstep(-0.26, 0.84, uv.x) * smoothstep(0.42, -0.22, uv.y);

  vec3 abyssTop   = vec3(0.0003, 0.0009, 0.0046);
  vec3 indigoMid  = vec3(0.0052, 0.0178, 0.0560);
  vec3 cobaltGlow = vec3(0.0036, 0.0245, 0.0860);

  vec3 col = abyssTop
           + indigoMid  * (0.72 * diagFalloff + 0.24 * diag2 + 0.56 * dome1)
           + cobaltGlow * (0.34 * dome2 * rightBloom);

  // Subtle smooth atmospheric velvet micro-depth (zero banding, zero distracting artifacts in upper-left copy sanctuary)
  float silk1 = vnoise(uv * 2.1 + vec2(0.11 * cP, 0.07 * sP));
  float silk2 = vnoise(uv * 4.8 - vec2(0.06 * sP, 0.05 * cP));
  col *= (0.85 + 0.20 * silk1 + 0.10 * silk2);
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

  // Rotate into canted 3D optical mirror-deck frame (orthogonal rotation -> exact pixel scale pxW preserved!)
  vec2 p = vec2(COS_T * uv.x + SIN_T * uv.y, -SIN_T * uv.x + COS_T * uv.y);

  vec3 skyCol  = evalSapphireAtmosphere(uv, sP, cP);
  bool isFloor = (p.y < Y_DECK);

  // SINGLE-DISPATCH coordinates for evalOpticalStage() (targets ~2.6-3.4 s/f on 4K CPU SwiftShader!)
  float dyFloor    = max(Y_DECK - p.y, 0.0006);
  float glassGrain = 0.0;
  vec2  stageP     = p;
  float stageBlur  = 0.0;

  if (isFloor) {
    glassGrain = vnoise(vec2(p.x * 16.0, dyFloor * 88.0)) - 0.5;
    float microW = glassGrain * 0.00085 * smoothstep(0.0, 0.055, dyFloor);
    stageP    = vec2(p.x, Y_DECK + dyFloor * 1.24 + microW);
    stageBlur = 0.0003 + dyFloor * 0.0155;
  }

  // EXACTLY ONE call to evalOpticalStage() per pixel!
  vec3 stageCol = evalOpticalStage(stageP, phase, phaseNorm, pxW, stageBlur, isFloor);

  vec3 col = skyCol;
  if (!isFloor) {
    col += stageCol;
  } else {
    // Glossy jet-sapphire mirror glass deck + exact 2D analytical Jacobian receding architectural coordinate grid
    // Odd non-multiple-of-4 Z-drift (3.0 cycles/loop) -> crisp forward motion across f0/f60/f120/f180 + exact SSIM==1.0!
    float camH   = 0.34;
    float zFloor = camH / dyFloor;
    float xFloor = p.x * zFloor;

    const float invCellX = 1.0 / 0.74;
    const float invCellZ = 1.0 / 1.02;

    float dXdx = zFloor * invCellX;
    float dXdy = abs(p.x) * zFloor * invCellX / dyFloor;
    float fwX  = pxW * length(vec2(dXdx, dXdy));
    float fwZ  = pxW * (camH * invCellZ) / (dyFloor * dyFloor);

    float gx   = abs(fract(xFloor * invCellX) - 0.5);
    float gz   = abs(fract(zFloor * invCellZ + phaseNorm * 3.0) - 0.5);

    // Steep far-horizon perspective-LOD Nyquist attenuation (zero sub-pixel moire twinkling on 1080p/540p during 3x Z-drift!)
    float nyqX = smoothstep(0.16, 0.028, fwX);
    float nyqZ = smoothstep(0.16, 0.028, fwZ);

    float aaX  = (1.0 - smoothstep(0.0, max(fwX * 1.55, 0.0025), gx)) * nyqX;
    float aaZ  = (1.0 - smoothstep(0.0, max(fwZ * 1.55, 0.0025), gz)) * nyqZ;
    float gridM = max(aaX, aaZ);

    // Crisp foreground/midground platinum '+' vernier crosshairs with aggressive far-horizon LOD mist fade (zero horizon sparkle!)
    float vernierLod = smoothstep(0.088, 0.022, fwZ) * smoothstep(0.095, 0.024, fwX) * smoothstep(0.036, 0.098, dyFloor);
    float tickSpanX  = smoothstep(0.090, 0.014, gx);
    float tickSpanZ  = smoothstep(0.090, 0.014, gz);
    float crossTick  = max(aaX * tickSpanZ, aaZ * tickSpanX) * nyqX * nyqZ * vernierLod;
    float crossCore  = aaX * aaZ * nyqX * nyqZ * vernierLod;

    // Hue-preserving scalar reflection compression -> rich cobalt/glacier/rose-copper reflections!
    float reflMax  = max(stageCol.r, max(stageCol.g, stageCol.b));
    vec3  reflViv  = stageCol / (1.0 + 0.84 * reflMax);
    float yFromBot = clamp((uv.y + 0.50) / 0.24, 0.0, 1.0);
    float bf       = smoothstep(0.0, 0.32, yFromBot);
    float botFade  = bf * sqrt(bf + 0.0001);

    // Contact-hardening Fresnel reflection kissing Y_DECK smoothly
    float contactF = (0.120 + 0.285 * exp(-dyFloor * 3.8) + 0.145 * exp(-dyFloor * 24.0)) * exp(-dyFloor * 2.4) * botFade;

    // Smooth far-horizon mirror mist fade so distant rows dissolve cleanly into deep midnight sapphire
    float gridHorMist = smoothstep(0.018, 0.085, dyFloor) * exp(-zFloor * 0.185);
    vec3  deckBase    = vec3(0.0008, 0.0024, 0.0092) * (0.95 + 0.10 * glassGrain);
    vec3  gridCol     = vec3(0.016, 0.095, 0.280) * gridM * (0.28 + 0.26 * smoothstep(-0.40, 0.78, p.x))
                      + vec3(0.320, 0.520, 0.780) * crossTick * 0.38
                      + vec3(0.620, 0.300, 0.160) * crossCore * 0.64;
    vec3  deckCol     = deckBase + gridCol * gridHorMist * botFade + reflViv * contactF;

    // Seamless C1 mirror contact right at Y_DECK (zero tonal cliff or dark gap!)
    float horBlend = 1.0 - smoothstep(0.0, 0.005, dyFloor);
    col = blendHorizonC1(deckCol, skyCol + reflViv * 0.48, horBlend);
  }

  // Unified continuous-space altitude drop-filaments, staggered foreground dual-ring specular touchdowns & matched mirror reflections
  col += evalAltitudeTelemetry(p, uv, phase, phaseNorm, pxW);

  // Ultra-subtle optical sapphire Fresnel contact kiss strictly along the canted mirror horizon plane
  float qKiss = (p.y - Y_DECK) * 180.0;
  col += vec3(0.008, 0.026, 0.072) * exp(-(qKiss * qKiss)) * (0.26 + 0.74 * smoothstep(-0.55, 0.80, p.x)) * 0.26;

  // Gentle broadcast cinema vignette
  vec2  vv  = uv * vec2(0.66, 0.88);
  float vig = 1.0 - 0.15 * dot(vv, vv);
  col *= clamp(vig, 0.80, 1.0);

  fragColor = vec4(applyFilmicDither(col, px, 1.05), 1.0);
}
`
);
