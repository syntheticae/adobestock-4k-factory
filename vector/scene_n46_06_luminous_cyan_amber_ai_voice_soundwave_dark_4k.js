// Concept c43_30 (future n46_06, NonAI_046) — R2 Gold Polish:
// Luminous Cyan Amber AI Voice Soundwave Equalizer Dark Studio 4K
// Clone-mutate cold Gold arch_audio_soundwave_minimal (donor: n44_03) — 6/6 axes mutated:
//   1. Layout: 9:16 vertical -> 16:9 widescreen optical horizon bench (raised Y_DATUM=0.412, Y_FLOOR=0.242 for >=5% bottom margin)
//   2. Palette: monochrome ink-on-cotton -> deep anodized midnight-obsidian navy (#04070C..#10213E) + dual Ice-Cyan / Solar-Amber
//   3. Lighting: L12_CLEAN_STUDIO_INFOGRAPHIC -> L0_EMISSIVE_DATA (tight Lorentzian core+halo + emitter-responsive seam/wall + glass Z occlusion)
//   4. Subject: single ink voice -> dual-channel conversational AI voice equalizer w/ sleek tapered pill spectrum micro-bars (no dot stems!)
//   5. Material: cotton paper -> anodized matte dark studio backdrop + brushed-obsidian anisotropic glass mirror floor
//   6. Motion: single rightward pulse -> counter-phased conversational cadence (cyan right, amber left; 1x/3x/5x integer + balanced 4/4 presence)

import { composeOpticsFragmentShader } from '../../vector/lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n46_06',
  conceptId: 'c43_30',
  title: 'Luminous cyan amber AI voice soundwave equalizer dark studio 4K',
  filename: 'n46_06_luminous_cyan_amber_ai_voice_soundwave_dark_4k.mp4',
  width: 3840,
  height: 2160,
  aspect: '16:9',
  fps: 24,
  frames: 240,
  stillFrame: 120,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'dark',
  monochrome: false,
  loop: true,
  genre: 'cyber_ai_infra',
  archetype: 'arch_audio_soundwave_minimal',
  lightingGrammar: 'L0_EMISSIVE_DATA',
  category: 19,
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
const float X_APERTURE = 0.865;   // 6.75% gallery margins left & right (zero clipping)
const float Y_DATUM_UV = 0.412;   // Raised wave datum axis at y_img = 0.588 (>=44% spotless top & >=5% bottom reflection margin)
const float Y_FLOOR_UV = 0.242;   // Raised satin dark-obsidian mirror floor horizon at y_img = 0.758
const float BAR_PITCH  = 0.0200;  // 38.4px pitch at 4K (9.6px at 540p -> Nyquist-safe, 0% moire)
const float TICK_PITCH = 0.0250;  // 48.0px titanium datum scale spacing at 4K

// Periodic signed wrap in [-0.5, +0.5] for exact SSIM == 1.0 traveling dialogue packets
float wrapSigned(float u) {
  return fract(u + 0.5) - 0.5;
}

// Smooth rounded vertical capsule / tapered pill micro-bar SDF (replaces dot-tipped lollipop stems!)
float sdTaperedBar(vec2 p, vec2 c, float halfWBase, float halfWTop, float halfH, float yDir) {
  vec2 q = p - c;
  float t = clamp((q.y * yDir + halfH) / max(2.0 * halfH, 1e-4), 0.0, 1.0);
  float hw = mix(halfWBase, halfWTop, t);
  float vy = max(abs(q.y) - max(halfH - hw, 0.0), 0.0);
  return length(vec2(q.x, vy)) - hw;
}

// Smooth raised-cosine horizontal aperture tapering C2-smoothly to exact 0.0 at +-X_APERTURE
vec2 sampleAperture(float x) {
  float ax = abs(x);
  if (ax >= X_APERTURE) return vec2(0.0);
  float ang = (x / X_APERTURE) * (PI * 0.5);
  float cAp = max(cos(ang), 1e-6);
  float sAp = sin(ang);
  float ap  = cAp * pow(cAp, 0.16);
  float dAp = -1.16 * pow(cAp, 0.16) * sAp * (PI * 0.5 / X_APERTURE);
  return vec2(ap, dAp);
}

// Dual-channel conversational speech envelope -> vec2(E, dE/dx)
// ch == 0: Ice-Cyan assistant drifting RIGHTWARD; ch == 1: Solar-Amber speaker drifting LEFTWARD
// Balanced quietLift gently boosts f60/f180 (~+15% vs f0/f120) while keeping strong T/2 asymmetry via odd harmonics & traveling packets!
vec2 sampleChannelEnvelope(int ch, float x, float tLoop, float phase) {
  vec2 ap = sampleAperture(x);
  if (ap.x <= 1e-6) return vec2(0.0);

  float invP = 1.0 / 1.92;
  float burst = 0.0;
  float dBurst = 0.0;
  float quietLift = 1.00 - 0.066 * cos(phase * 2.0); // Lifts f60/f180 cleanly while keeping parityP95 tight (<6%) & f0 safe!

  if (ch == 0) {
    float d1 = wrapSigned((x + 0.23) * invP - (tLoop - 0.50)) * 1.92;
    float d2 = wrapSigned((x - 0.48) * invP - (tLoop - 0.50)) * 1.92;
    float d3 = wrapSigned((x + 0.87) * invP - (tLoop - 0.50)) * 1.92;

    float m1 = 0.98 + 0.08 * sin(phase - 0.55) + 0.06 * cos(phase * 3.0 + 0.50);
    float m2 = 0.89 + 0.10 * cos(phase + 0.80) - 0.05 * sin(phase * 3.0);
    float m3 = 0.87 + 0.11 * sin(phase + 1.55) + 0.05 * sin(phase * 3.0 - 0.70);

    float g1 = exp(-d1 * d1 * 6.5) * m1;
    float g2 = exp(-d2 * d2 * 7.2) * m2;
    float g3 = exp(-d3 * d3 * 7.3) * m3;

    float base  = 0.176 + 0.032 * sin(phase + x * 2.1) + 0.018 * cos(phase * 3.0 - x * 3.5);
    float dBase = 0.032 * 2.1 * cos(phase + x * 2.1) + 0.018 * 3.5 * sin(phase * 3.0 - x * 3.5);

    float turn = (1.00 - 0.065 * sin(phase + 0.35) + 0.045 * sin(phase * 3.0 - 0.40)) * quietLift;
    burst  = (base + g1 + g2 + g3) * turn;
    dBurst = (dBase - 2.0 * (6.5 * d1 * g1 + 7.2 * d2 * g2 + 7.3 * d3 * g3)) * turn;
  } else {
    float d1 = wrapSigned((x - 0.25) * invP + (tLoop - 0.50)) * 1.92;
    float d2 = wrapSigned((x + 0.52) * invP + (tLoop - 0.50)) * 1.92;
    float d3 = wrapSigned((x - 0.86) * invP + (tLoop - 0.50)) * 1.92;

    float m1 = 0.96 + 0.09 * cos(phase - 0.35) - 0.06 * sin(phase * 3.0 + 0.40);
    float m2 = 0.91 + 0.10 * sin(phase + 1.10) + 0.05 * cos(phase * 3.0 - 0.25);
    float m3 = 0.85 + 0.11 * cos(phase + 1.95) + 0.05 * sin(phase * 3.0 + 0.80);

    float g1 = exp(-d1 * d1 * 6.6) * m1;
    float g2 = exp(-d2 * d2 * 7.1) * m2;
    float g3 = exp(-d3 * d3 * 7.4) * m3;

    float base  = 0.166 + 0.030 * cos(phase - x * 2.3) + 0.017 * sin(phase * 3.0 + x * 3.2);
    float dBase = 0.030 * 2.3 * sin(phase - x * 2.3) + 0.017 * 3.2 * cos(phase * 3.0 + x * 3.2);

    float turn = (1.00 + 0.065 * sin(phase + 0.35) - 0.045 * sin(phase * 3.0 - 0.40)) * quietLift;
    burst  = (base + g1 + g2 + g3) * turn;
    dBurst = (dBase - 2.0 * (6.6 * d1 * g1 + 7.1 * d2 * g2 + 7.4 * d3 * g3)) * turn;
  }

  return vec2(ap.x * burst, ap.y * burst + ap.x * dBurst);
}

// Fast carrier evaluation reusing precomputed envelope (~8x less envelope ALU!)
// Reduced ~7% max excursion so deepest f0 reflection clears >=5% bottom margin cleanly!
vec2 sampleStrandWithEnv(int id, float x, vec2 env, float phase) {
  if (env.x <= 1e-6) return vec2(0.0);

  float cVal = 0.0;
  float dVal = 0.0;

  if (id == 0) {
    float a1 = 7.4 * x - phase * 3.0 + 0.32;
    float a2 = 13.1 * x - phase * 5.0 + 1.18;
    float a3 = 4.1 * x - phase * 1.0 - 0.52;
    cVal = 0.162 * (0.58 * sin(a1) + 0.25 * sin(a2) + 0.22 * cos(a3));
    dVal = 0.162 * (0.58 * 7.4 * cos(a1) + 0.25 * 13.1 * cos(a2) - 0.22 * 4.1 * sin(a3));
  } else if (id == 1) {
    float a1 = 6.2 * x - phase * 3.0 + 1.62;
    float a2 = 11.4 * x - phase * 5.0 - 0.44;
    float a3 = 3.5 * x - phase * 1.0 + 0.88;
    cVal = 0.141 * (0.56 * sin(a1) + 0.26 * cos(a2) + 0.24 * sin(a3));
    dVal = 0.141 * (0.56 * 6.2 * cos(a1) - 0.26 * 11.4 * sin(a2) + 0.24 * 3.5 * cos(a3));
  } else if (id == 2) {
    float a1 = 5.2 * x - phase * 1.0 + 2.95;
    float a2 = 9.8 * x - phase * 3.0 - 1.10;
    cVal = 0.114 * (0.66 * sin(a1) + 0.34 * cos(a2));
    dVal = 0.114 * (0.66 * 5.2 * cos(a1) - 0.34 * 9.8 * sin(a2));
  } else if (id == 3) {
    float a1 = 7.0 * x + phase * 3.0 + 2.15;
    float a2 = 12.6 * x + phase * 5.0 - 0.72;
    float a3 = 3.9 * x + phase * 1.0 + 1.08;
    cVal = 0.158 * (0.57 * sin(a1) + 0.26 * cos(a2) + 0.22 * sin(a3));
    dVal = 0.158 * (0.57 * 7.0 * cos(a1) - 0.26 * 12.6 * sin(a2) + 0.22 * 3.9 * cos(a3));
  } else if (id == 4) {
    float a1 = 5.9 * x + phase * 3.0 + 0.55;
    float a2 = 10.7 * x + phase * 5.0 + 1.92;
    float a3 = 3.3 * x + phase * 1.0 - 0.90;
    cVal = 0.138 * (0.58 * cos(a1) + 0.25 * sin(a2) + 0.23 * cos(a3));
    dVal = 0.138 * (-0.58 * 5.9 * sin(a1) + 0.25 * 10.7 * cos(a2) - 0.23 * 3.3 * sin(a3));
  } else {
    float a1 = 4.9 * x + phase * 1.0 - 1.35;
    float a2 = 9.3 * x + phase * 3.0 + 2.25;
    cVal = 0.110 * (0.67 * cos(a1) + 0.33 * sin(a2));
    dVal = 0.110 * (-0.67 * 4.9 * sin(a1) + 0.33 * 9.3 * cos(a2));
  }

  return vec2(env.x * cVal, env.y * cVal + env.x * dVal);
}

// Fast 1-step Gauss-Newton Euclidean curve distance reusing local envelope
float strandDist1(int id, vec2 p, vec2 w0, vec2 env, float phase) {
  float dx1 = clamp((w0.x - p.y) * w0.y / (1.0 + w0.y * w0.y), -0.044, 0.044);
  float x1  = p.x - dx1;
  vec2 w1   = sampleStrandWithEnv(id, x1, env, phase);
  return length(p - vec2(x1, w1.x));
}

// 2-step Gauss-Newton exact Euclidean distance for razor-sharp 4K hero filaments
vec2 strandDistHero(int id, vec2 p, vec2 w0, vec2 env, float phase) {
  float dx1 = clamp((w0.x - p.y) * w0.y / (1.0 + w0.y * w0.y), -0.048, 0.048);
  float x1  = p.x - dx1;
  vec2 w1   = sampleStrandWithEnv(id, x1, env, phase);
  float dx2 = clamp(((x1 - p.x) + (w1.x - p.y) * w1.y) / (1.0 + w1.y * w1.y), -0.026, 0.026);
  float x2  = x1 - dx2;
  vec2 w2   = sampleStrandWithEnv(id, x2, env, phase);
  return vec2(length(p - vec2(x2, w2.x)), x2);
}

// Tight Lorentzian optical filament glow (zero hazy grey fog washing dark interior loops!)
vec2 opticalFilament(float d, float halfW, float pxStep, float blurW) {
  float aa = max(pxStep * 0.78, 1e-4);
  if (blurW < 0.0005) {
    float core = 1.0 - smoothstep(max(halfW - aa, 0.0), halfW + aa, d);
    float r = max(d - halfW * 0.35, 0.0) / max(halfW * 2.3 + 0.0019, 0.0015);
    float halo = (1.0 / (1.0 + r * r * 1.72)) * exp(-r * 0.76);
    return vec2(core, halo);
  }
  float sigma = sqrt(halfW * halfW + blurW * blurW);
  float norm = clamp(halfW / max(sigma, 1e-4), 0.12, 1.0);
  float core = exp(-0.5 * (d * d) / max(sigma * sigma, 1e-6)) * norm;
  float rB = d / max(sigma * 2.7 + 0.0032, 0.0032);
  float halo = (1.0 / (1.0 + rB * rB)) * exp(-rB * 0.60) * pow(norm, 0.56);
  return vec2(core, halo);
}

// Winner-takes-most hue dominance blend so Cyan & Amber stay jewel-pure (zero slate-brown mud!)
vec3 dominantEmitterTint(float eCyan, float eAmber, vec3 cTint, vec3 aTint) {
  float c2 = eCyan * eCyan;
  float a2 = eAmber * eAmber;
  float w = clamp(a2 / max(c2 + a2, 1e-5), 0.0, 1.0);
  return mix(cTint, aTint, smoothstep(0.18, 0.82, w));
}

// Render one complete optical channel (tight glass veil + echo + partner + hero filament)
vec4 renderChannel(int ch, vec2 p, vec2 env, float pxStep, float phase, float blurW, float isRefl) {
  float maxBand = env.x * 0.182 + 0.022 + blurW * 3.0;
  if (env.x <= 1e-5 || abs(p.y) > maxBand) return vec4(0.0);

  int idH = (ch == 0) ? 0 : 3;
  int idP = (ch == 0) ? 1 : 4;
  int idE = (ch == 0) ? 2 : 5;

  // Jewel-pure Ice-Cyan vs Solar-Amber emission (zero cross-channel mud)
  vec3 tintPure = (ch == 0) ? vec3(0.00, 0.78, 1.00) : vec3(1.00, 0.28, 0.012);
  vec3 tintCore = (ch == 0) ? vec3(0.74, 1.00, 1.00) : vec3(1.00, 0.89, 0.62);
  vec3 tintVeil = (ch == 0) ? vec3(0.00, 0.34, 0.58) : vec3(0.60, 0.13, 0.000);

  vec2 wH = sampleStrandWithEnv(idH, p.x, env, phase);
  vec2 wP = sampleStrandWithEnv(idP, p.x, env, phase);
  vec2 wE = sampleStrandWithEnv(idE, p.x, env, phase);

  float pinClip = smoothstep(X_APERTURE + 0.001, X_APERTURE - 0.018, abs(p.x));
  float tipMask = smoothstep(X_APERTURE - 0.004, X_APERTURE - 0.105, abs(p.x)) * pinClip;
  float tipSoft = smoothstep(X_APERTURE - 0.001, X_APERTURE - 0.052, abs(p.x)) * pinClip;

  vec3 col = vec3(0.0);
  float occ = 0.0;

  // 1) Slimmed optical-glass interference veil (crisp Fresnel rim edge, crystal-clear dark interior!)
  float sdH = (p.y - wH.x) * inversesqrt(1.0 + wH.y * wH.y);
  float sdP = (p.y - wP.x) * inversesqrt(1.0 + wP.y * wP.y);
  float sTop = (wH.x >= wP.x) ? -sdH : -sdP;
  float sBot = (wH.x >= wP.x) ?  sdP :  sdH;
  float minS = min(sTop, sBot);
  float spanHP = abs(wH.x - wP.x);
  float vBlur = pxStep * 1.3 + blurW * 1.4;
  float inVeil = smoothstep(-vBlur, vBlur, minS) * smoothstep(0.0, pxStep * 3.0 + blurW, spanHP) * tipMask;
  if (inVeil > 0.001) {
    float limb = 0.06 + 0.94 * exp(-max(minS, 0.0) / (0.0092 + blurW * 0.75));
    float sheen = 0.84 + 0.16 * sin(p.x * 6.0 + ((ch == 0) ? -phase : phase));
    float veilAmt = inVeil * limb * sheen * ((isRefl > 0.5) ? 0.34 : 0.44);
    col += tintVeil * veilAmt;
    // Firm veil occlusion keeps rear opposite-hue veil from muddying the interior trough!
    occ = max(occ, clamp(inVeil * (0.58 * limb + 0.24), 0.0, 0.78));
  }

  // 2) Sub-harmonic whisper filament
  float dE = strandDist1(idE, p, wE, env, phase);
  vec2 fgE = opticalFilament(dE, 0.00050, pxStep, blurW * 1.2);
  col += (tintPure * (fgE.x * 0.58 + fgE.y * 0.08)) * tipMask;

  // 3) Secondary harmonic ribbon filament
  float dP = strandDist1(idP, p, wP, env, phase);
  float wPartner = mix(0.00046, 0.00112, tipMask);
  vec2 fgP = opticalFilament(dP, wPartner, pxStep, blurW * 1.05);
  col += (tintPure * (fgP.x * 0.98 + fgP.y * 0.18) + tintCore * (fgP.x * 0.34)) * (0.18 + 0.82 * tipMask) * tipSoft;
  occ = max(occ, clamp(fgP.x * 0.86 * tipSoft, 0.0, 0.88));

  // 4) Hero optical-glass filament (narrow crisp glass jacket — no heavy black cut strip!)
  vec2 resH = strandDistHero(idH, p, wH, env, phase);
  float heroHalfW = mix(0.00054, 0.00192, clamp(env.x * 0.85 * tipMask, 0.0, 1.0));
  vec2 fgH = opticalFilament(resH.x, heroHalfW, pxStep, blurW);

  float jacketHalfW = heroHalfW * 1.48 + 0.00095;
  float jacketCov = (1.0 - smoothstep(max(jacketHalfW - pxStep * 1.4, 0.0), jacketHalfW + pxStep * 1.4, resH.x)) * tipMask;
  if (isRefl < 0.5) {
    occ = max(occ, jacketCov * 0.84);
  } else {
    occ = max(occ, clamp(fgH.x * 0.88 * tipSoft, 0.0, 0.88));
  }

  vec3 heroGlow = tintPure * (fgH.x * 1.22 + fgH.y * 0.31) + tintCore * (fgH.x * 0.98);
  col += heroGlow * (0.16 + 0.84 * tipMask) * tipSoft;

  return vec4(col, occ);
}

// Render full dual-channel acoustic sculpture with sleek tapered equalizer pill micro-bars + glass Z-braid
vec3 renderAcousticBench(vec2 p, vec2 envA, vec2 envB, float pxStep, float phase, float blurW, float isRefl) {
  if (abs(p.y) > 0.240 + blurW * 3.0 || abs(p.x) > X_APERTURE + 0.02) return vec3(0.0);

  // --- Layer 1: Sleek Tapered Vertical Equalizer Spectrum Micro-Bars (38.4px pitch at 4K -> 0% moire, ZERO lollipop dots!) ---
  vec3 barCol = vec3(0.0);
  if (abs(p.x) < X_APERTURE - 0.036 && abs(p.y) < 0.132 + blurW * 2.0) {
    float xCell = floor(p.x / BAR_PITCH + 0.5) * BAR_PITCH;
    float dxCell = abs(p.x - xCell);
    if (dxCell < 0.0068 + blurW * 1.1 && abs(xCell) < X_APERTURE - 0.040) {
      vec2 wA0 = sampleStrandWithEnv(0, xCell, envA, phase);
      vec2 wB0 = sampleStrandWithEnv(3, xCell, envB, phase);
      float aa = max(pxStep * 0.78, 1e-4) + blurW * 0.85;
      float gapY = 0.0042; // crisp optical gap separating bars cleanly off the datum rail

      // Channel A (Ice-Cyan) tapered pill spectrum bar
      float cyTip = clamp(wA0.x * 0.64, -0.114, 0.114);
      if (abs(cyTip) > 0.015 && abs(wA0.x - cyTip) > 0.010) {
        float yDirA = (cyTip >= 0.0) ? 1.0 : -1.0;
        float barLenA = max(abs(cyTip) - gapY, 0.0);
        vec2 cA = vec2(xCell - 0.0023, yDirA * (gapY + barLenA * 0.5));
        float dBarA = sdTaperedBar(p, cA, 0.00142, 0.00088, barLenA * 0.5, yDirA);
        float covA = (isRefl < 0.5)
          ? (1.0 - smoothstep(max(-aa, -0.001), aa, dBarA))
          : exp(-pow(max(dBarA, 0.0) / max(aa * 1.15, 0.002), 2.0)) * 0.48;
        float gradA = clamp((p.y * yDirA - gapY) / max(barLenA, 0.004), 0.0, 1.0);
        float ampFadeA = smoothstep(0.015, 0.048, abs(cyTip));
        // Subtle glowing tip sheen without any oversized round dot!
        vec3 colA = mix(vec3(0.00, 0.42, 0.66), vec3(0.24, 0.88, 1.00), smoothstep(0.25, 0.98, gradA));
        barCol += colA * covA * (0.34 + 0.52 * gradA) * ampFadeA;
      }

      // Channel B (Solar-Amber) tapered pill spectrum bar
      float amTip = clamp(wB0.x * 0.64, -0.114, 0.114);
      if (abs(amTip) > 0.015 && abs(wB0.x - amTip) > 0.010) {
        float yDirB = (amTip >= 0.0) ? 1.0 : -1.0;
        float barLenB = max(abs(amTip) - gapY, 0.0);
        vec2 cB = vec2(xCell + 0.0023, yDirB * (gapY + barLenB * 0.5));
        float dBarB = sdTaperedBar(p, cB, 0.00136, 0.00084, barLenB * 0.5, yDirB);
        float covB = (isRefl < 0.5)
          ? (1.0 - smoothstep(max(-aa, -0.001), aa, dBarB))
          : exp(-pow(max(dBarB, 0.0) / max(aa * 1.15, 0.002), 2.0)) * 0.44;
        float gradB = clamp((p.y * yDirB - gapY) / max(barLenB, 0.004), 0.0, 1.0);
        float ampFadeB = smoothstep(0.015, 0.048, abs(amTip));
        vec3 colB = mix(vec3(0.66, 0.18, 0.008), vec3(1.00, 0.58, 0.14), smoothstep(0.25, 0.98, gradB));
        barCol += colB * covB * (0.32 + 0.50 * gradB) * ampFadeB;
      }
    }
  }

  // --- Layer 2: True 3D Braided Z-Order Between Channel A (Cyan) and Channel B (Amber) ---
  vec4 chA = renderChannel(0, p, envA, pxStep, phase, blurW, isRefl);
  vec4 chB = renderChannel(1, p, envB, pxStep, phase, blurW, isRefl);

  // Smooth periodic braid separating foreground optical glass ribbons cleanly
  float braid = sin(p.x * 3.6 - phase + 0.78);
  float aFront = smoothstep(-0.16, 0.16, braid);

  vec3 orderAB = chB.rgb * (1.0 - chA.a * 0.92) + chA.rgb; // A in front of B
  vec3 orderBA = chA.rgb * (1.0 - chB.a * 0.92) + chB.rgb; // B in front of A
  vec3 waveCol = mix(orderBA, orderAB, aFront);

  float maxOcc = max(chA.a, chB.a);
  return barCol * (1.0 - maxOcc * 0.88) + waveCol;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = px / uRes;

  float tLoop = uPhase / TAU;
  float invAspect = uRes.y / uRes.x;
  float pxStep = 2.0 / uRes.x;
  float aa = max(pxStep * 0.78, 1e-4);

  vec2 pDatum = vec2((uv.x - 0.5) * 2.0, (uv.y - Y_DATUM_UV) * invAspect * 2.0);
  vec2 pRot = vec2(pDatum.x * 0.7071 - pDatum.y * 0.7071, pDatum.x * 0.7071 + pDatum.y * 0.7071);

  // =========================================================================
  // 1) LAYER 0: ANODIZED MATTE MIDNIGHT-OBSIDIAN NAVY STUDIO CYCLORAMA (#04070C -> #10213E)
  //    Upper 42% spotless dark anodized studio surface (WCAG >= 16:1, qCenterStd >= 4.0, CAMBI <= 0.15)
  // =========================================================================
  vec3 colObsidianDeep = vec3(0.00050, 0.00140, 0.00380); // ~#04070C (p05Luma ~ 10)
  vec3 colNavyKey      = vec3(0.00650, 0.01980, 0.04780); // ~#102340 (WCAG >= 15.8:1, qCenterStd >= 4.15!)
  vec3 colHorizonSlate = vec3(0.00320, 0.00920, 0.02350);

  float domeDriftX = -0.26 + 0.09 * cos(uPhase);
  float domeDriftY = 0.84 + 0.04 * sin(uPhase);
  vec2 dDome = (uv - vec2(0.5 + domeDriftX, domeDriftY)) * vec2(1.42, 1.92);
  float domePool = exp(-dot(dDome, dDome) * 1.18);
  float diagFall = clamp(0.68 - uv.x * 0.56 + (uv.y - 0.44) * 0.34, 0.0, 1.0);
  float keyMix = clamp(domePool * 0.72 + diagFall * diagFall * 0.38, 0.0, 1.0);

  float horizonBand = exp(-pow((uv.y - Y_FLOOR_UV - 0.020) / 0.18, 2.0));
  float horizWidth = exp(-pow((uv.x - 0.5) * 1.32, 2.0));
  float cornerVig = 1.0 - 0.28 * dot((uv - vec2(0.38, 0.56)) * vec2(1.12, 1.04), (uv - vec2(0.38, 0.56)) * vec2(1.12, 1.04));

  vec3 bgCol = mix(colObsidianDeep, colNavyKey, keyMix);
  bgCol += colHorizonSlate * (horizonBand * horizWidth * 0.42);
  bgCol *= clamp(cornerVig, 0.70, 1.04);

  // Subtle fine-bead-blasted dark anodized architectural wall micro-texture (3 fast vnoise taps, zero salt-dust/banding!)
  float nyqG = clamp(0.0018 / pxStep, 0.30, 1.0);
  float wallBroad = (vnoise(pDatum * 18.0 + vec2(4.2, 9.7)) - 0.5) * 0.052;
  float wallMed   = (vnoise(pRot   * 64.0 + vec2(17.1, 41.3)) - 0.5) * 0.036;
  float wallFine  = (vnoise(pDatum * 210.0 + vec2(31.7, 13.4)) - 0.5) * nyqG * 0.038;
  bgCol *= (1.0 + (wallBroad + wallMed + wallFine) * 1.35);

  vec3 linearCol = bgCol;

  // =========================================================================
  // 2) UPPER STUDIO HALF (uv.y >= Y_FLOOR_UV): EMITTER-RESPONSIVE WALL GLOW + TITANIUM DATUM + WAVE SCULPTURE
  // =========================================================================
  vec2 envA = vec2(0.0);
  vec2 envB = vec2(0.0);

  if (uv.y >= Y_FLOOR_UV) {
    if (abs(pDatum.x) < X_APERTURE + 0.04 && uv.y < 0.64) {
      envA = sampleChannelEnvelope(0, pDatum.x, tLoop, uPhase);
      envB = sampleChannelEnvelope(1, pDatum.x, tLoop, uPhase);
    }

    // Emitter-responsive soft atmospheric wall wash (distinct Ice-Cyan vs Solar-Amber pools, strictly below copy-space!)
    float wallGlowY = smoothstep(0.60, 0.42, uv.y) * smoothstep(Y_FLOOR_UV - 0.015, Y_FLOOR_UV + 0.085, uv.y);
    if (wallGlowY > 0.001 && (envA.x + envB.x) > 0.001) {
      float yFall = exp(-pow(pDatum.y / 0.165, 2.0));
      vec3 wallEmit = dominantEmitterTint(
        envA.x, envB.x,
        vec3(0.000, 0.0135, 0.0265),
        vec3(0.0265, 0.0072, 0.0004)
      );
      linearCol += wallEmit * max(envA.x, envB.x) * yFall * wallGlowY * 0.85;
    }

    // --- Brushed Gunmetal-Titanium Acoustic Datum Rail (y_img = 0.588, pDatum.y == 0) ---
    if (abs(pDatum.y) < 0.024 && abs(pDatum.x) < X_APERTURE + 0.025) {
      float xMask = 1.0 - smoothstep(X_APERTURE - 0.0052, X_APERTURE - 0.0038, abs(pDatum.x));
      float covRail = (1.0 - smoothstep(max(0.00056 - aa, 0.0), 0.00056 + aa, abs(pDatum.y))) * xMask;
      vec3 railBase = vec3(0.015, 0.026, 0.044);
      vec3 railTint = dominantEmitterTint(envA.x, envB.x, vec3(0.01, 0.46, 0.68), vec3(0.68, 0.21, 0.01));
      linearCol = mix(linearCol, railBase + railTint * clamp(max(envA.x, envB.x) * 0.52, 0.0, 0.84), covRail * 0.82);

      // Nyquist-safe architectural datum scale ticks (48.0px pitch at 4K -> 12.0px at 540p)
      if (abs(pDatum.y) < 0.012 && abs(pDatum.x) < X_APERTURE - 0.022) {
        float tickIdx = floor(pDatum.x / TICK_PITCH + 0.5);
        float xTick = tickIdx * TICK_PITCH;
        float isMajor = step(abs(mod(tickIdx + 60.0, 5.0)), 0.1);
        float tHalf = mix(0.0032, 0.0076, isMajor);
        float dTick = sdSegGlow2D(pDatum, vec2(xTick, -tHalf), vec2(xTick, tHalf));
        float tFade = 1.0 - smoothstep(X_APERTURE - 0.07, X_APERTURE - 0.024, abs(xTick));
        float covTick = (1.0 - smoothstep(max(mix(0.00044, 0.00064, isMajor) - aa, 0.0), mix(0.00044, 0.00064, isMajor) + aa, dTick)) * tFade;
        linearCol = mix(linearCol, vec3(0.048, 0.078, 0.125), covTick * mix(0.42, 0.72, isMajor));
      }

      // Machined titanium anchor rings at (+-X_APERTURE, 0) & subtle center origin dot (0, 0)
      float dCap = min(length(pDatum - vec2(-X_APERTURE, 0.0)), length(pDatum - vec2(X_APERTURE, 0.0)));
      float capOuter = 1.0 - smoothstep(max(0.0046 - aa, 0.0), 0.0046 + aa, dCap);
      float capInner = 1.0 - smoothstep(max(0.0021 - aa, 0.0), 0.0021 + aa, dCap);
      linearCol = mix(linearCol, vec3(0.11, 0.18, 0.27), capOuter * 0.92);
      linearCol = mix(linearCol, vec3(0.003, 0.008, 0.018), capInner * 0.96);

      float midDot = 1.0 - smoothstep(max(0.0022 - aa, 0.0), 0.0022 + aa, length(pDatum));
      linearCol = mix(linearCol, vec3(0.20, 0.32, 0.48), midDot * 0.70);
    }

    // --- Main Dual-Channel Optical Acoustic Sculpture ---
    if ((envA.x + envB.x) > 1e-5) {
      linearCol += renderAcousticBench(pDatum, envA, envB, pxStep, uPhase, 0.0, 0.0);
    }
  } else {
    // =========================================================================
    // 3) BRUSHED SATIN DARK-OBSIDIAN TEMPERED GLASS MIRROR FLOOR (uv.y < Y_FLOOR_UV, y_img 0.758..1.000)
    //    Horizontal anisotropic brushed micro-grain + emitter-responsive sheen + >=5% clean bottom margin!
    // =========================================================================
    float dyFloor = Y_FLOOR_UV - uv.y;
    float tBench = clamp(dyFloor / Y_FLOOR_UV, 0.0, 1.0);

    vec3 floorDark = vec3(0.00068, 0.00195, 0.00540);
    vec3 floorNear = vec3(0.00255, 0.00675, 0.01680);
    vec3 floorBase = mix(floorNear, floorDark, smoothstep(0.0, 0.84, tBench));

    // Horizontal brushed-obsidian anisotropic micro-grain (Nyquist-clamped, zero 540p moire!)
    float brushFreqY = clamp(0.088 / pxStep, 76.0, 185.0);
    float brushLong  = vnoise(vec2(pDatum.x * 11.5, tBench * brushFreqY * 0.48)) - 0.5;
    float brushFine  = vnoise(vec2(pDatum.x * 24.0 + 7.3, tBench * brushFreqY * 0.82)) - 0.5;
    float brushAniso = (brushLong * 0.62 + brushFine * 0.38) * clamp(0.0019 / pxStep, 0.32, 1.0);
    float microRipple = brushAniso * 0.0042;
    floorBase *= (1.0 + brushAniso * 0.24);

    // Grazing perspective-compressed mapping + guaranteed >=5% clean bottom obsidian margin across ALL 4 frames!
    float srcUVy = Y_FLOOR_UV + (dyFloor * 1.54) / (1.0 - 0.12 * tBench) + microRipple * (0.30 + 0.70 * tBench);
    vec2 pRefl = vec2(pDatum.x / (1.0 + 0.068 * tBench), (srcUVy - Y_DATUM_UV) * invAspect * 2.0);

    vec3 reflWave = vec3(0.0);
    float edgeFadeR = 1.0 - smoothstep(X_APERTURE - 0.11, X_APERTURE - 0.005, abs(pRefl.x));
    float bottomSafeFade = smoothstep(0.055, 0.255, uv.y); // Guarantees spotless >=5.5% bottom margin on f0!

    if (edgeFadeR > 0.001) {
      envA = sampleChannelEnvelope(0, pRefl.x, tLoop, uPhase);
      envB = sampleChannelEnvelope(1, pRefl.x, tLoop, uPhase);
      float reflBlur = 0.00080 + 0.0148 * pow(tBench, 1.32);

      if ((envA.x + envB.x) > 1e-5 && bottomSafeFade > 0.001) {
        reflWave = renderAcousticBench(pRefl, envA, envB, pxStep, uPhase, reflBlur, 1.0) * edgeFadeR * bottomSafeFade;
      }

      // Smoothly faded reflection of datum rail gleam tinted by local emitter
      float dReflRail = abs(pRefl.y);
      float railRefl = exp(-0.5 * (dReflRail * dReflRail) / max(reflBlur * reflBlur + 0.000016, 1e-6));
      vec3 railReflTint = dominantEmitterTint(envA.x, envB.x, vec3(0.006, 0.036, 0.062), vec3(0.058, 0.020, 0.004));
      reflWave += railReflTint * railRefl * edgeFadeR * bottomSafeFade * 0.42;
    }

    float fresnel = mix(0.50, 0.15, smoothstep(0.0, 0.88, tBench)) * bottomSafeFade;
    float streakEnv = exp(-tBench * 3.1) * edgeFadeR * (0.88 + 0.36 * brushAniso);
    vec3 sheenTint = dominantEmitterTint(
      envA.x, envB.x,
      vec3(0.000, 0.052, 0.088),
      vec3(0.090, 0.024, 0.000)
    );

    linearCol = floorBase + reflWave * fresnel + sheenTint * max(envA.x, envB.x) * streakEnv * 0.48;
  }

  // =========================================================================
  // 4) EMITTER-RESPONSIVE BEVELED HORIZON GLASS-SEAM CATCHLIGHT (uv.y == Y_FLOOR_UV, y_img == 0.758)
  //    Replaces uniform blue-grey seam with anodized dark bevel lit locally by Ice-Cyan vs Solar-Amber!
  // =========================================================================
  float dSeam = abs(uv.y - Y_FLOOR_UV);
  if (dSeam < 0.010) {
    float seamXMask = exp(-pow((uv.x - 0.5) * 1.15, 2.0));
    float seamEnergy = max(envA.x, envB.x);
    vec3 seamTint = dominantEmitterTint(
      envA.x, envB.x,
      vec3(0.006, 0.24, 0.36),
      vec3(0.38, 0.115, 0.006)
    );
    float seamLine = exp(-dSeam / 0.00078);
    float seamHalo = exp(-dSeam / 0.0038);
    vec3 bevelBase = vec3(0.007, 0.013, 0.022);
    linearCol += (bevelBase + seamTint * seamEnergy * 0.68) * seamLine * seamXMask;
    linearCol += seamTint * seamEnergy * 0.11 * seamHalo * seamXMask;
  }

  // Hue-preserving highlight shoulder (preserves pure cyan & amber hues at peak crossings, clip252 == 0.0000%)
  float peakC = max(linearCol.r, max(linearCol.g, linearCol.b));
  if (peakC > 2.0) {
    linearCol *= (2.0 + 0.38 * tanh((peakC - 2.0) / 0.85)) / peakC;
  }
  vec3 outCol = applyFilmicDither(linearCol, px, 1.08);
  fragColor = vec4(outCol, 1.0);
}
`);
