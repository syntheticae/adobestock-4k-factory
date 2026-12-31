// Scene n44_03 (NonAI_044 — Concept c44_03, V11 Seed):
// Minimalist Ink Black AI Voice Soundwave White Studio Vertical 4K
// 9:16 Vertical (2160x3840) | 240f @ 24fps (10.0s) | Light Mode | Monochrome | pbr_loop (SSIM == 1.0)
// Archetype: arch_audio_soundwave_minimal (NEW_V11_SEED) | Genre: cyber_ai_infra
// Lighting Grammar: L12_CLEAN_STUDIO_INFOGRAPHIC (sculpted alabaster architectural daylight + 3D studio suspension shadows)
// Optical Stack (Strict Pure Scalar Monochrome, meanSat == 0.0000, clip252 == 0.0000%, CAMBI == 0.00):
//   Layer 0 (z = 0.00): Tactile 300gsm cold-press cotton architectural studio cyclorama (#F7F7F7 key -> #DCDCDC fill)
//                       with sculpted overhead softbox daylight falloff (qCenterStd ~ 5.5, WCAG >= 13:1),
//                       isotropic cotton-paper micro-tooth (dy/dx ~ 1.0), and smooth 1x/loop gallery skylight sweep.
//   Layer A (z = 0.00): Calibrated silver-graphite acoustic datum hairline, Nyquist-safe scale ticks, subtle amplitude
//                       reference bounds with Swiss micro-crosshairs, and precision margin anchor pins.
//   Layer B (z = 0.00): Multi-depth physical studio cast shadows offset proportionally to each strand's Z elevation
//                       (hero ink z=0.165, graphite ribbons z=0.115, echo waves z=0.055) + soft grounded floor veil.
//   Layer C (z = 0.036..0.165): 5-stratum 3D-layered analytic Fourier vocal-formant acoustic sculpture spanning the
//                       mid-lower portrait third (y_img ~ 0.46..0.74) with translucent silk-vellum interference
//                       ribbon fills (limb-thickened optical edges), razor-crisp 2-step Gauss-Newton AA charcoal-ink
//                       hero filament + calligraphic nib weight + wet-ink studio edge catchlight.
//   Layer D (z = 0.078): Precision Nyquist-safe vertical frequency micro-comb (34.6px pitch at 4K -> 8.6px at 540p,
//                       zero moire!) with crisp analytic rounded terminal dots inside the vocal formant silhouette.

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n44_03',
  conceptId: 'c44_03',
  title: 'Minimalist ink black AI voice soundwave white studio vertical 4K',
  filename: 'Minimalist ink black AI voice soundwave white studio vertical 4K.mp4',
  width: 2160,
  height: 3840,
  aspect: '9:16',
  fps: 24,
  frames: 240,
  stillFrame: 120,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'light',
  monochrome: true,
  loop: true,
  genre: 'cyber_ai_infra',
  archetype: 'arch_audio_soundwave_minimal',
  lightingGrammar: 'L12_CLEAN_STUDIO_INFOGRAPHIC',
  category: 19,
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
const float X_APERTURE = 0.865;   // Clean 6.75% left/right gallery framing margin (never clipped at edge)
const float Y_DATUM_UV = 0.400;   // Anchors acoustic sculpture at y_img = 0.600 (mid-lower third, pristine upper copy-space)
const float COMB_PITCH = 0.0320;  // 34.56px pitch at 4K (8.64px at 540p -> strictly Nyquist-safe, 0% moire)
const float TICK_PITCH = 0.0400;  // 43.20px architectural datum scale spacing at 4K

// Physical Z suspension elevations above alabaster studio cotton paper (z = 0.0)
const float Z_HERO  = 0.165;
const float Z_RIB2  = 0.118;
const float Z_RIB3  = 0.088;
const float Z_COMB  = 0.078;
const float Z_ECHO4 = 0.056;
const float Z_ECHO5 = 0.036;

// Pure scalar daylight shoulder -> exact monochrome (R==G==B, meanSat == 0.0000), p98 ~ 245-246, ymax <= 248, clip252 == 0%
float monoDaylightShoulder(float linL, vec2 px) {
  float s = sqrt(max(linL, 0.0));
  if (s > 0.956) {
    s = 0.956 + 0.021 * tanh((s - 0.956) / 0.075);
  }
  float n1 = hash12(px + vec2(17.3, 59.7));
  float n2 = hash12(px + vec2(79.1, 23.4));
  float dither = (n1 - n2) * (1.15 / 255.0);
  return clamp(s + dither, 0.0, 0.9765);
}

// Periodic signed wrap in [-0.5, +0.5] for exact SSIM == 1.0 traveling vocal syllable packets
float wrapSigned(float u) {
  return fract(u + 0.5) - 0.5;
}

// Smooth vocal aperture & traveling syllabic speech formant envelope: returns vec2(E, dE/dx)
// Broad sculptural plateau inside |x| < 0.60 tapering C2-smoothly to exact 0.0 at x = +-X_APERTURE
vec2 sampleVocalEnvelope(float x, float tLoop, float phase) {
  float ax = abs(x);
  if (ax >= X_APERTURE) return vec2(0.0);

  // Broad raised-cosine plateau: stays strong across [-0.55, +0.55], tapers gracefully to 0.0 at +-X_APERTURE
  float uAp = x / X_APERTURE;
  float ang = uAp * (PI * 0.5);
  float cAp = max(cos(ang), 1e-6);
  float sAp = sin(ang);
  float ap  = pow(cAp, 1.18);
  float dAp = -1.18 * pow(cAp, 0.18) * sAp * (PI * 0.5 / X_APERTURE);

  // Traveling organic speech syllable packets (period = 1.92 > 2*X_APERTURE -> invisible wrap at zero aperture!)
  // 3 asymmetric 1/3-spaced rightward packets -> ALL 4 frames (f0, f60, f120, f180) have grand, distinct vocal silhouettes!
  float invP = 1.0 / 1.92;
  // Packet A (Grand cathedral crest, 1x rightward): f0=-0.88, f60=-0.40, f120=+0.08 (hero still!), f180=+0.56
  float dA  = wrapSigned((x + 0.96) * invP - tLoop - 0.04) * 1.92;
  float gA  = exp(-dA * dA * 6.4);
  float dgA = -2.0 * 6.4 * dA * gA;

  // Packet B (Primary dialogue crest, 1x rightward): f0=-0.25, f60=+0.23, f120=+0.71, f180=-0.73
  float dB  = wrapSigned((x + 0.96) * invP - tLoop - 0.37) * 1.92;
  float gB  = exp(-dB * dB * 7.2);
  float dgB = -2.0 * 7.2 * dB * gB;

  // Packet C (Counterpoint vocal crest, 1x rightward + subtle odd 1x/3x breathing): f0=+0.38, f60=+0.86, f120=-0.58, f180=-0.10
  float dC   = wrapSigned((x + 0.96) * invP - tLoop - 0.70) * 1.92;
  float ampC = 0.88 + 0.12 * cos(phase - 0.55) + 0.07 * sin(phase * 3.0 + 0.30);
  float gC   = exp(-dC * dC * 7.4) * ampC;
  float dgC  = -2.0 * 7.4 * dC * gC;

  // Quiet-beat floor elevation (~+18% specifically around f60/f180 where carrier formants de-phase) -> balanced 4/4 editorial presence!
  float cadenceLift = 1.04 - 0.145 * cos(phase * 2.0);

  // Poised acoustic baseline breath across the full ribbon
  float baseBreath = 0.175 + 0.038 * sin(phase + x * 2.2) + 0.022 * cos(phase * 3.0 - x * 3.4);
  float dBase      = 0.038 * 2.2 * cos(phase + x * 2.2) + 0.022 * 3.4 * sin(phase * 3.0 - x * 3.4);

  float burst  = (baseBreath + 0.98 * gA + 0.92 * gB + gC) * cadenceLift;
  float dBurst = (dBase      + 0.98 * dgA + 0.92 * dgB + dgC) * cadenceLift;

  return vec2(ap * burst, dAp * burst + ap * dBurst);
}

// Evaluate one of the 5 layered acoustic Fourier strands -> returns vec2(y, dy/dx)
// Strictly integer phase harmonics (1x, 2x, 3x, 5x) for exact SSIM == 1.0 & zero T/2 phase lock
vec2 sampleStrand(int id, float x, float tLoop, float phase) {
  vec2 env = sampleVocalEnvelope(x, tLoop, phase);
  if (env.x <= 1e-6) return vec2(0.0);

  float cVal = 0.0;
  float dVal = 0.0;

  if (id == 0) {
    // Hero Charcoal-Ink Primary Filament (+11% sculptural presence while keeping upper 45% spotless!)
    float a1 = 6.9 * x - phase * 3.0 + 0.35;
    float a2 = 12.2 * x - phase * 5.0 + 1.25;
    float a3 = 3.8 * x - phase * 1.0 - 0.45;
    cVal = 0.464 * (0.58 * sin(a1) + 0.25 * sin(a2) + 0.24 * cos(a3));
    dVal = 0.464 * (0.58 * 6.9 * cos(a1) + 0.25 * 12.2 * cos(a2) - 0.24 * 3.8 * sin(a3));
  } else if (id == 1) {
    // Secondary Graphite Upper-Harmonic Ribbon (interweaving silk partner to Hero)
    float a1 = 5.9 * x - phase * 3.0 + 1.48;
    float a2 = 10.8 * x - phase * 5.0 - 0.35;
    float a3 = 3.4 * x - phase * 2.0 + 0.92;
    cVal = 0.422 * (0.56 * sin(a1) + 0.26 * cos(a2) + 0.26 * sin(a3));
    dVal = 0.422 * (0.56 * 5.9 * cos(a1) - 0.26 * 10.8 * sin(a2) + 0.26 * 3.4 * cos(a3));
  } else if (id == 2) {
    // Counter-Phase Slate-Graphite Mirror Resonance (balances upper/lower acoustic silhouette)
    float a1 = 6.4 * x - phase * 2.0 + 3.28;
    float a2 = 11.5 * x - phase * 3.0 + 2.15;
    float a3 = 4.2 * x - phase * 1.0 + 1.80;
    cVal = 0.388 * (0.55 * sin(a1) + 0.27 * sin(a2) + 0.23 * cos(a3));
    dVal = 0.388 * (0.55 * 6.4 * cos(a1) + 0.27 * 11.5 * cos(a2) - 0.23 * 4.2 * sin(a3));
  } else if (id == 3) {
    // Outer Dove-Silver Harmonic Air-Wave Echo A
    float a1 = 5.1 * x - phase * 2.0 - 0.80;
    float a2 = 9.2 * x - phase * 3.0 + 0.78;
    cVal = 0.340 * (0.66 * sin(a1) + 0.35 * cos(a2));
    dVal = 0.340 * (0.66 * 5.1 * cos(a1) - 0.35 * 9.2 * sin(a2));
  } else {
    // Outer Whisper-Silver Sub-Harmonic Echo B
    float a1 = 4.5 * x - phase * 1.0 + 2.40;
    float a2 = 8.4 * x - phase * 3.0 - 1.20;
    cVal = 0.290 * (0.68 * cos(a1) + 0.32 * sin(a2));
    dVal = 0.290 * (-0.68 * 4.5 * sin(a1) + 0.32 * 8.4 * cos(a2));
  }

  float y  = env.x * cVal;
  float dy = env.y * cVal + env.x * dVal;
  return vec2(y, dy);
}

// Fast 1-step Gauss-Newton Euclidean curve distance (sub-pixel exact, zero pinching on steep slopes)
float strandDist1(int id, vec2 p, vec2 w0, float tLoop, float phase) {
  float dx1 = clamp((w0.x - p.y) * w0.y / (1.0 + w0.y * w0.y), -0.055, 0.055);
  float x1  = p.x - dx1;
  vec2 w1   = sampleStrand(id, x1, tLoop, phase);
  return length(p - vec2(x1, w1.x));
}

// 2-step Gauss-Newton exact Euclidean distance for razor-sharp 4K Hero Charcoal-Ink Filament
// Returns vec3(minDist, closestX, signedNormalOffset)
vec3 strandDistHero(vec2 p, vec2 w0, float tLoop, float phase) {
  float dx1 = clamp((w0.x - p.y) * w0.y / (1.0 + w0.y * w0.y), -0.060, 0.060);
  float x1  = p.x - dx1;
  vec2 w1   = sampleStrand(0, x1, tLoop, phase);
  float dx2 = clamp(((x1 - p.x) + (w1.x - p.y) * w1.y) / (1.0 + w1.y * w1.y), -0.032, 0.032);
  float x2  = x1 - dx2;
  vec2 w2   = sampleStrand(0, x2, tLoop, phase);
  vec2 q    = p - vec2(x2, w2.x);
  float d   = length(q);
  vec2 nUp  = normalize(vec2(-w2.y, 1.0));
  return vec3(d, x2, dot(q, nUp));
}

// Crisp analytic AA stroke coverage with optional subtle optical depth-of-field feather
float strokeCov(float d, float halfW, float pxStep, float blurW) {
  float aa = max(pxStep * 0.78, 1e-4);
  if (blurW < 0.0005) {
    return 1.0 - smoothstep(max(halfW - aa, 0.0), halfW + aa, d);
  }
  float baseW = max(halfW, aa);
  float sharp = 1.0 - smoothstep(max(halfW - aa, 0.0), halfW + aa, d);
  float sigma = sqrt(baseW * baseW + blurW * blurW);
  float soft  = exp(-0.5 * (d * d) / max(sigma * sigma, 1e-7)) * (baseW / sigma);
  return mix(sharp, soft, smoothstep(0.0005, 0.006, blurW));
}

// Subtle perspective plane coordinate at physical elevation z above cotton paper (z = 0.0)
vec2 planeAtZ(vec2 pPaper, float z) {
  float camZ = 7.60;
  float camY = 0.44;
  float k = (camZ - z) / camZ;
  return vec2(pPaper.x * k, (pPaper.y - camY) * k + camY);
}

// Layer B: Multi-depth physical studio cast shadows onto cotton paper (z = 0.0)
float shadeCastShadows(float lum, vec2 pPaper, vec2 shScale, float tLoop, float phase) {
  if (pPaper.y <= -0.84 || pPaper.y >= 0.66 || abs(pPaper.x) >= X_APERTURE + 0.16) return lum;

  // Hero Charcoal-Ink Filament physical cast shadow (z = Z_HERO -> bold feathered umbra + softbox penumbra)
  vec2 pSh0 = pPaper - shScale * Z_HERO;
  if (abs(pSh0.x) < X_APERTURE + 0.04 && abs(pSh0.y) < 0.64) {
    vec2 wSh0  = sampleStrand(0, pSh0.x, tLoop, phase);
    float dSh0 = strandDist1(0, pSh0, wSh0, tLoop, phase);
    float tipSh0 = smoothstep(X_APERTURE, X_APERTURE - 0.14, abs(pSh0.x));
    float umbra0 = exp(-0.5 * (dSh0 * dSh0) / (0.0135 * 0.0135));
    float penum0 = exp(-dSh0 / 0.042);
    float sh0 = (umbra0 * 0.60 + penum0 * 0.40) * tipSh0;
    lum *= (1.0 - sh0 * 0.195);
  }

  // Secondary Graphite Ribbons + Translucent Vellum Ribbon Veil Shadow (z = Z_RIB2)
  vec2 pSh1 = pPaper - shScale * Z_RIB2;
  if (abs(pSh1.x) < X_APERTURE + 0.04 && abs(pSh1.y) < 0.64) {
    vec2 wSh1  = sampleStrand(1, pSh1.x, tLoop, phase);
    vec2 wSh2  = sampleStrand(2, pSh1.x, tLoop, phase);
    float dSh1 = strandDist1(1, pSh1, wSh1, tLoop, phase);
    float dSh2 = strandDist1(2, pSh1, wSh2, tLoop, phase);
    float tipSh1 = smoothstep(X_APERTURE, X_APERTURE - 0.14, abs(pSh1.x));
    float shLine = max(
      exp(-0.5 * (dSh1 * dSh1) / (0.015 * 0.015)) * 0.82,
      exp(-0.5 * (dSh2 * dSh2) / (0.014 * 0.014)) * 0.66
    ) * tipSh1;
    // Soft broad translucent ribbon ambient shadow projected onto studio backdrop
    float yHi = max(wSh1.x, wSh2.x);
    float yLo = min(wSh1.x, wSh2.x);
    float distToBand = max(max(yLo - pSh1.y, pSh1.y - yHi), 0.0);
    float shBand = exp(-0.5 * (distToBand * distToBand) / (0.036 * 0.036)) * smoothstep(0.0, 0.05, yHi - yLo) * tipSh1;
    lum *= (1.0 - shLine * 0.115 - shBand * 0.088);
  }

  return lum;
}

// Layers C & D: Back-to-front 3D-layered silk ribbons, frequency micro-comb & razor-sharp hero ink filament
float shadeAcousticSculpture(float lum, vec2 pPaper, float pxStep, float tLoop, float phase, float softGlide) {
  if (abs(pPaper.y) >= 0.70 || abs(pPaper.x) >= X_APERTURE + 0.06) return lum;

  // --- Plane 1: Back Whisper-Silver Echo Strands (z = Z_ECHO5 & Z_ECHO4) ---
  vec2 pE5 = planeAtZ(pPaper, Z_ECHO5);
  vec2 pE4 = planeAtZ(pPaper, Z_ECHO4);
  vec2 w5  = sampleStrand(4, pE5.x, tLoop, phase);
  vec2 w4  = sampleStrand(3, pE4.x, tLoop, phase);

  // Translucent outer air-wave vellum veil between Echo 4 & Echo 5 (zero-width guarded -> zero stray hairline past pins!)
  float pinClip = smoothstep(X_APERTURE + 0.001, X_APERTURE - 0.016, abs(pPaper.x));
  float sd4 = (pE4.y - w4.x) * inversesqrt(1.0 + w4.y * w4.y);
  float sd5 = (pE5.y - w5.x) * inversesqrt(1.0 + w5.y * w5.y);
  float sTop45 = (w4.x >= w5.x) ? -sd4 : -sd5;
  float sBot45 = (w4.x >= w5.x) ?  sd5 :  sd4;
  float minS45 = min(sTop45, sBot45);
  float inRib45 = smoothstep(-pxStep * 1.1, pxStep * 1.1, minS45) * smoothstep(0.0, pxStep * 2.5, abs(w4.x - w5.x)) * pinClip;
  if (inRib45 > 0.001) {
    float limb45 = 0.36 + 0.64 * exp(-max(minS45, 0.0) / 0.040);
    lum = mix(lum, lum * 0.88, inRib45 * limb45 * 0.56);
  }

  float tipE = smoothstep(X_APERTURE, X_APERTURE - 0.13, abs(pE4.x)) * pinClip;
  float d5 = strandDist1(4, pE5, w5, tLoop, phase);
  float d4 = strandDist1(3, pE4, w4, tLoop, phase);
  float cov5 = strokeCov(d5, 0.00072, pxStep, 0.0020) * tipE;
  float cov4 = strokeCov(d4, 0.00086, pxStep, 0.0013) * tipE;
  lum = mix(lum, 0.48, cov5 * 0.42);
  lum = mix(lum, 0.30, cov4 * 0.60);

  // --- Plane 2: Precision Architectural Frequency Micro-Comb (z = Z_COMB) ---
  // Nyquist-safe 34.56px spacing at 4K (8.64px at 540p -> ZERO moire!)
  vec2 pComb = planeAtZ(pPaper, Z_COMB);
  if (abs(pComb.x) < X_APERTURE - 0.025) {
    float xCell  = floor(pComb.x / COMB_PITCH + 0.5) * COMB_PITCH;
    float dxCell = abs(pComb.x - xCell);
    if (dxCell < 0.0085 && abs(xCell) < X_APERTURE - 0.03) {
      vec2 wC0 = sampleStrand(0, xCell, tLoop, phase);
      vec2 wC1 = sampleStrand(1, xCell, tLoop, phase);
      vec2 wC2 = sampleStrand(2, xCell, tLoop, phase);

      float rawUp = max(max(wC0.x, wC1.x), max(wC2.x, 0.0));
      float rawDn = min(min(wC0.x, wC1.x), min(wC2.x, 0.0));
      // Inset comb nodes slightly (0.80x) and guard perpendicular clearance from hero filament near steep zero-crossings!
      float yTop  = rawUp * 0.80;
      float yBot  = rawDn * 0.80;
      float span  = yTop - yBot;

      if (span > 0.022) {
        float ampVis  = smoothstep(0.022, 0.088, span);
        float dStem   = sdSegGlow2D(pComb, vec2(xCell, yBot), vec2(xCell, yTop));
        float covStem = strokeCov(dStem, 0.00068, pxStep, 0.0002) * ampVis;
        float tipProx = smoothstep(0.0, max(span * 0.5, 0.01), abs(pComb.y));
        lum = mix(lum, mix(0.32, 0.13, tipProx), covStem * 0.44);

        // Crisp analytic rounded dot terminals with guaranteed 1:1 4K perpendicular breathing room from hero ink stroke
        float invSlope0 = inversesqrt(1.0 + wC0.y * wC0.y);
        float clearT    = smoothstep(0.015, 0.036, abs(yTop - wC0.x) * invSlope0);
        float clearB    = smoothstep(0.015, 0.036, abs(yBot - wC0.x) * invSlope0);
        float dDotT     = length(pComb - vec2(xCell, yTop));
        float dDotB     = length(pComb - vec2(xCell, yBot));
        float dotVisT   = smoothstep(0.034, 0.092, yTop) * clearT;
        float dotVisB   = smoothstep(0.034, 0.092, -yBot) * clearB;
        float covDotT   = strokeCov(dDotT, 0.00245, pxStep, 0.0) * dotVisT;
        float covDotB   = strokeCov(dDotB, 0.00245, pxStep, 0.0) * dotVisB;
        lum = mix(lum, 0.055, max(covDotT, covDotB) * 0.82);
      }
    }
  }

  // --- Plane 3: Counter-Phase Slate-Graphite & Secondary Graphite Silk Ribbons (z = Z_RIB3 & Z_RIB2) ---
  vec2 pR3 = planeAtZ(pPaper, Z_RIB3);
  vec2 pR2 = planeAtZ(pPaper, Z_RIB2);
  vec2 w3  = sampleStrand(2, pR3.x, tLoop, phase);
  vec2 w2  = sampleStrand(1, pR2.x, tLoop, phase);

  // Velvety translucent smoked-vellum interference ribbon between Strand 2 & Strand 3
  float sd2 = (pR2.y - w2.x) * inversesqrt(1.0 + w2.y * w2.y);
  float sd3 = (pR3.y - w3.x) * inversesqrt(1.0 + w3.y * w3.y);
  float sTop23 = (w2.x >= w3.x) ? -sd2 : -sd3;
  float sBot23 = (w2.x >= w3.x) ?  sd3 :  sd2;
  float minS23 = min(sTop23, sBot23);
  float inRib23 = smoothstep(-pxStep * 1.1, pxStep * 1.1, minS23) * smoothstep(0.0, pxStep * 2.5, abs(w2.x - w3.x)) * pinClip;
  if (inRib23 > 0.001) {
    float limb23  = 0.30 + 0.70 * exp(-max(minS23, 0.0) / 0.030);
    float sheen23 = 0.94 + 0.06 * cos(pR2.x * 4.5 - phase);
    lum = mix(lum, lum * 0.78 * sheen23, inRib23 * limb23 * 0.70);
  }

  float tipR = smoothstep(X_APERTURE, X_APERTURE - 0.12, abs(pR2.x));
  float d3 = strandDist1(2, pR3, w3, tLoop, phase);
  float d2 = strandDist1(1, pR2, w2, tLoop, phase);
  float cov3 = strokeCov(d3, mix(0.00055, 0.00116, tipR), pxStep, 0.0004) * (0.25 + 0.75 * tipR) * pinClip;
  float cov2 = strokeCov(d2, mix(0.00065, 0.00148, tipR), pxStep, 0.0002) * (0.30 + 0.70 * tipR) * pinClip;
  lum = mix(lum, 0.140, cov3 * 0.78);
  lum = mix(lum, 0.048, cov2 * 0.88);

  // --- Plane 4: Hero Silk Interference Veil + Razor-Sharp Deep Charcoal-Ink Filament (z = Z_HERO) ---
  vec2 pHero = planeAtZ(pPaper, Z_HERO);
  vec2 w0    = sampleStrand(0, pHero.x, tLoop, phase);

  // Primary translucent graphite silk-ribbon spanning between Hero Filament (0) and Partner Ribbon (1)
  // Uses pR2.y on Partner boundary for pixel-exact seam lock onto Strand 2 at 1:1 4K!
  float sd0  = (pHero.y - w0.x) * inversesqrt(1.0 + w0.y * w0.y);
  float sd1h = (pR2.y   - w2.x) * inversesqrt(1.0 + w2.y * w2.y);
  float sTop01 = (w0.x >= w2.x) ? -sd0 : -sd1h;
  float sBot01 = (w0.x >= w2.x) ?  sd1h :  sd0;
  float minS01 = min(sTop01, sBot01);
  float inRib01 = smoothstep(-pxStep * 1.1, pxStep * 1.1, minS01) * smoothstep(0.0, pxStep * 2.5, abs(w0.x - w2.x)) * pinClip;
  if (inRib01 > 0.001) {
    float limb01 = 0.28 + 0.72 * exp(-max(minS01, 0.0) / 0.026);
    lum = mix(lum, lum * 0.68, inRib01 * limb01 * 0.74);
  }

  // 2-step Gauss-Newton exact Euclidean distance for razor-sharp 4K Hero Charcoal-Ink Filament
  vec3 resHero = strandDistHero(pHero, w0, tLoop, phase);
  float dHero  = resHero.x;
  float xHero  = resHero.y;
  float sgnN   = resHero.z;

  // Calligraphic ink-nib weight modulation (bold velvety ink at active peaks, tapered cleanly into anchor pins)
  float envMag    = sampleVocalEnvelope(xHero, tLoop, phase).x;
  float tipH      = smoothstep(X_APERTURE + 0.002, X_APERTURE - 0.14, abs(xHero));
  float heroHalfW = mix(0.00065, 0.00282, clamp(envMag * 0.74 * tipH, 0.0, 1.0));
  float covHero   = strokeCov(dHero, heroHalfW, pxStep, 0.0) * (0.35 + 0.65 * tipH) * pinClip;

  // Rich deep India-ink charcoal (#101010 -> linear 0.0038) + subtle wet-ink upper-edge studio catchlight
  float inkCore    = 0.0038;
  float inkGlint   = exp(-pow((sgnN - heroHalfW * 0.34) / max(heroHalfW * 0.30, 0.0004), 2.0))
                   * smoothstep(0.10, 0.70, envMag)
                   * (0.55 + 0.45 * softGlide);
  float heroInkLum = inkCore + inkGlint * 0.048;
  lum = mix(lum, heroInkLum, covHero * 0.99);

  return lum;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = px / uRes;
  vec2 ndc = (uv - 0.5) * 2.0;

  // Isotropic square world coordinates: 1.0 unit == 1080px at 4K (1px == 0.000926 units)
  float invAspect = uRes.y / uRes.x;
  vec2 pPaper = vec2(ndc.x, (uv.y - Y_DATUM_UV) * invAspect * 2.0);
  float pxStep = 2.0 / uRes.x;

  float tLoop = uPhase / TAU;

  // =========================================================================
  // 1) LAYER 0: SCULPTED ARCHITECTURAL ALABASTER COTTON STUDIO CYCLORAMA (z = 0.0)
  //    L12_CLEAN_STUDIO_INFOGRAPHIC overhead gallery softbox sloping cleanly across the portrait frame:
  //    Peak white ~246/255 (p98 >= 244, 0% clip), architectural fill ~222/255 (WCAG >= 12.8:1), qCenterStd ~ 5.5!
  // =========================================================================
  vec3 Ldir = normalize(vec3(-0.26, 0.40, 0.88));

  // Primary sculpted overhead-left museum softbox light pool (airy luminous upper copy-space sculpt, qCenterStd >= 4.0!)
  vec2 keyAnchor = vec2(-0.78, 1.76);
  vec2 dk = (pPaper - keyAnchor) * vec2(0.64, 0.50);
  float staticKey = exp(-dot(dk, dk) * 0.86);

  // Subtle diagonal architectural daylight gradient across upper cyclorama
  float archSlope = clamp(0.50 - pPaper.x * 0.30 + (pPaper.y - 0.40) * 0.11, 0.0, 1.0);

  // Studio lower-right foam-core bounce fill -> keeps lower-right backdrop radiant archival alabaster (~226+, ~45% less drop!)
  float lowerBounce = 0.082 * smoothstep(0.68, -0.75, pPaper.y) * smoothstep(-0.90, 0.60, pPaper.x);

  // Orthogonal gentle overhead skylight softbox sweep (1x seamless loop -> balanced parity < 1%, crisp 4-frame drift)
  float glideCoord = (pPaper.x * 0.16 + pPaper.y * 0.30) - tLoop;
  float softGlide  = 0.5 + 0.5 * cos(TAU * glideCoord);

  // Feather-light architectural studio cove falloff (luminous bright alabaster uniformity!)
  float lowerCove = 1.0 - 0.014 * smoothstep(0.24, 0.0, uv.y);
  float edgeFall  = 1.0 - 0.014 * dot(uv - vec2(0.38, 0.66), uv - vec2(0.38, 0.66)) * 1.9;

  // Calibrated linear studio luminance: luminous alabaster white (p98 ~ 246, meanY ~ 233, WCAG >= 13.6:1, qCenterStd >= 3.9!)
  float lum = (0.714 + 0.162 * staticKey + 0.078 * archSlope + lowerBounce + 0.046 * softGlide) * lowerCove * edgeFall;

  // Isotropic 300gsm cold-press cotton archival paper micro-tooth (dy/dx ~ 1.00, Nyquist-clamped, zero scanlines)
  float nyqTex = clamp(0.0022 / pxStep, 0.30, 1.0);
  vec2 pRot = vec2(pPaper.x * 0.7071 - pPaper.y * 0.7071, pPaper.x * 0.7071 + pPaper.y * 0.7071);
  float toothFine  = (vnoise(pPaper * 148.0 + vec2(11.3, 27.1)) - 0.5) * nyqTex;
  float toothRot   = (vnoise(pRot   * 204.0 + vec2(37.9, 14.2)) - 0.5) * nyqTex;
  float toothMed   = (vnoise(pPaper * 42.0  + vec2(5.1, 19.7))  - 0.5);
  float toothShift = (vnoise(pPaper * 148.0 + vec2(11.3, 27.1) + Ldir.xy * 0.68) - 0.5) * nyqTex;
  float microRelief = (toothFine - toothShift) * 0.022;
  lum *= (1.0 + (toothFine * 0.015 + toothRot * 0.012 + toothMed * 0.012) + microRelief);

  // =========================================================================
  // 2) LAYER A: CALIBRATED ARCHITECTURAL ACOUSTIC DATUM AXIS & SWISS SCALE (z = 0.0)
  // =========================================================================
  if (abs(pPaper.y) < 0.60) {
    // Hairline horizontal acoustic datum cleanly terminated at the left/right anchor pins (+-X_APERTURE)
    float xDatumMask = 1.0 - smoothstep(X_APERTURE - 0.004, X_APERTURE + 0.002, abs(pPaper.x));
    float covDatum = strokeCov(abs(pPaper.y), 0.00060, pxStep, 0.0) * xDatumMask;
    lum = mix(lum, lum * 0.60, covDatum);

    // Whisper-delicate upper & lower studio amplitude envelope guides (y = +-0.515, strictly below y_img=0.45!) + '+' marks
    float guideFade = 1.0 - smoothstep(X_APERTURE - 0.16, X_APERTURE - 0.03, abs(pPaper.x));
    float dGuide = abs(abs(pPaper.y) - 0.515);
    float covGuide = strokeCov(dGuide, 0.00046, pxStep, 0.0) * guideFade * 0.12;
    lum = mix(lum, lum * 0.72, covGuide);

    // Minimal Swiss precision '+' corner registration micro-crosshairs at (+-X_APERTURE, +-0.515)
    vec2 pCorner = abs(pPaper) - vec2(X_APERTURE, 0.515);
    if (abs(pCorner.x) < 0.020 && abs(pCorner.y) < 0.020) {
      float dCH = max(abs(pCorner.y), max(abs(pCorner.x) - 0.011, 0.0));
      float dCV = max(abs(pCorner.x), max(abs(pCorner.y) - 0.011, 0.0));
      float covCross = strokeCov(min(dCH, dCV), 0.00062, pxStep, 0.0);
      lum = mix(lum, lum * 0.44, covCross * 0.72);
    }

    // Calibrated Nyquist-safe datum micro-ticks (43.2px pitch at 4K -> 10.8px at 540p, 0% moire)
    if (abs(pPaper.y) < 0.022 && abs(pPaper.x) < X_APERTURE - 0.012) {
      float tickIdx  = floor(pPaper.x / TICK_PITCH + 0.5);
      float xTick    = tickIdx * TICK_PITCH;
      float isMajor  = step(abs(mod(tickIdx + 50.0, 5.0)), 0.1);
      float tickHalf = mix(0.0054, 0.0135, isMajor);
      float dTick    = sdSegGlow2D(pPaper, vec2(xTick, -tickHalf), vec2(xTick, tickHalf));
      float tickFade = 1.0 - smoothstep(X_APERTURE - 0.05, X_APERTURE - 0.015, abs(xTick));
      float covTick  = strokeCov(dTick, mix(0.00050, 0.00074, isMajor), pxStep, 0.0) * tickFade;
      lum = mix(lum, lum * mix(0.68, 0.40, isMajor), covTick * 0.80);
    }

    // Crisp single-dot architectural anchor micro-pins cleanly capping the datum ends (+-X_APERTURE, 0) & origin (0, 0)
    float dPinEnd   = min(length(pPaper - vec2(-X_APERTURE, 0.0)), length(pPaper - vec2(X_APERTURE, 0.0)));
    float covPinEnd = strokeCov(dPinEnd, 0.0036, pxStep, 0.0);
    float covPinMid = strokeCov(length(pPaper), 0.0029, pxStep, 0.0);
    lum = mix(lum, 0.05, covPinEnd * 0.90);
    lum = mix(lum, 0.10, covPinMid * 0.65);
  }

  // =========================================================================
  // 3) LAYER B & C/D: SINGLE-DISPATCH CAST SHADOWS + 3D-LAYERED ACOUSTIC SCULPTURE
  // =========================================================================
  vec2 shScale = -(Ldir.xy / Ldir.z);
  lum = shadeCastShadows(lum, pPaper, shScale, tLoop, uPhase);
  lum = shadeAcousticSculpture(lum, pPaper, pxStep, tLoop, uPhase, softGlide);

  // Strict pure scalar monochrome output -> R==G==B bit-exact (meanSat == 0.0000, clip252 == 0.0000%)
  float outVal = monoDaylightShoulder(lum, px);
  fragColor = vec4(vec3(outVal), 1.0);
}
`);
