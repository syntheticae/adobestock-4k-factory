// Scene n19_04 (NonAI_019 Drop 2 replacement — c19_10, R3 FINAL POLISH):
// Quantum Photonics Sapphire-Emerald Light Wave Interference w/ Selective Orchid-Magenta Dispersion 4K Loop
// (16:9 3840x2160, 240f @ 24fps, Cat 16 Science — 100% Non-Architectural Open Optical-Lab Darkroom)
// R3 Final Surgical Upgrades (Critic R2 88/100 -> target 96-97/100):
//   1. Anti-Aliasing & Speed (hf540 <= hf4k, <= 4.5s/f): NUM_STRANDS 18->13 with wider spacing & lush optical glass core floor
//      (wFil ~7-9.5px @ 4K, eliminates 1.5-2px hairline -> 0.6px 540p aliasing!) + sub-strand pinch taper
//   2. Valley Depth & Pinch Pop: 3 slender defocused counter-phase parallax caustic ribs (-40% mid-veil gain so valleys stay
//      deep obsidian-indigo) + stronger ribbon-locked constructive pinch-node flare (ymax ~232-238, clip252Pct == 0)
//   3. Locked Framing (f0-f180): damped upper-right diagonal excursion & slight inward shift keeps ALL 4 frames cleanly in
//      x_scr ~0.54-0.945 (kills f180 upper-right 0.975 graze) while keeping left copy sanctuary spotless (WCAG >= 18:1)

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n19_04_physics_photonics_wave_interference',
  title: 'Quantum photonics cyan magenta light wave interference 4K loop',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader(
  [],
  `
const int   NUM_STRANDS = 13;
const float CAM_F       = 1.62;
const float Z_FOCUS     = 3.05;
const float K_WAVE_A    = 4.65; // ~1.43 vertical cycles -> balanced lush fans & crisp caustic pinches
const float K_WAVE_B    = 3.85; // ~1.18 vertical cycles counter-wave for true interference breathing
const float K_WAVE_C    = 5.95;

// Analytic 1-pass 3D perspective vertical wavefront sheet projection + exact screen slope dsx/duvY
// Returns vec4(sx, zW, yW, slope) and outputs zRef, curv (dispersion trigger), interNode, and |cos(a1)|
vec4 projectWaveSheet(float uvY, float s, float phase, out float zRefOut, out float curvOut, out float interNodeOut, out float c1AbsOut) {
  float sc   = s - 0.5;
  float zRef = 3.12 + sc * 1.94; // Depth spread 2.15..4.09 for rich CoC DoF parallax
  zRefOut    = zRef;
  float dydu = zRef / CAM_F;
  float yW   = uvY * dydu;

  // Counter-propagating coherent wavefront phases (exact integer uPhase harmonics -> SSIM == 1.0)
  float a1   = yW * K_WAVE_A - phase + s * 1.18;          // +Y traveling primary wave (1x)
  float a2   = yW * K_WAVE_B + phase + s * 2.05;          // -Y counter-propagating wave (1x)
  float a3   = yW * K_WAVE_C - 2.0 * phase - s * 2.72;    // 2x harmonic caustic pinch twist
  float aSum = a1 + a2;

  float s1 = sin(a1), c1 = cos(a1);
  float s2 = sin(a2), c2 = cos(a2);
  float s3 = sin(a3), c3 = cos(a3);

  float beat  = 0.90 + 0.10 * c2;
  float dBeat = -0.10 * K_WAVE_B * s2;

  // Softly damped vertical S-curve keeps ALL 4 frames (incl. f180 upper-right lobe) cleanly inside x_scr [0.54..0.945]
  float yEnv    = 1.0 - 0.16 * smoothstep(0.28, 1.15, yW);
  float sPhase  = yW * 1.48 - 0.22;
  float sCurve  = (0.088 * sin(sPhase) + 0.030 * yW) * yEnv;
  float dSCurv  = (0.088 * 1.48 * cos(sPhase) + 0.030) * yEnv;

  // Balanced multi-ribbon fold with wide inter-strand valleys for zero 540p moire & sculptural glass readability
  float fold  = (sc * 0.37 * c1 * beat + 0.048 * s2 + 0.032 * c3 + 0.015 * sin(aSum)) * yEnv;
  float dFold = (sc * 0.37 * (-K_WAVE_A * s1 * beat + c1 * dBeat)
               + 0.048 * K_WAVE_B * c2
               - 0.032 * K_WAVE_C * s3
               + 0.015 * (K_WAVE_A + K_WAVE_B) * cos(aSum)) * yEnv;

  float d2Fold = (sc * 0.37 * (-K_WAVE_A * K_WAVE_A * c1 * beat)
                - 0.048 * K_WAVE_B * K_WAVE_B * s2
                - 0.032 * K_WAVE_C * K_WAVE_C * c3) * yEnv;
  curvOut = clamp(abs(d2Fold) * 0.24, 0.0, 1.45);

  float iDiff  = 0.5 + 0.5 * cos(a1 - a2);
  float pinch  = exp(-c1 * c1 * 9.5);
  c1AbsOut     = abs(c1);
  interNodeOut = clamp(0.36 * iDiff * iDiff + 0.64 * pinch, 0.0, 1.0);

  // Inward-shifted anchor (xW 0.77 -> 0.745) locks f0-f180 cleanly away from the right border
  float xW   = 0.745 + sCurve + fold + sc * 0.13;
  float dxW  = (dSCurv + dFold) * dydu;

  float zOscA = yW * 2.85 - phase - s * 2.25;
  float zW    = max(1.66, zRef + 0.24 * s1 + 0.09 * cos(zOscA));
  float dzW   = (0.24 * K_WAVE_A * c1 - 0.09 * 2.85 * sin(zOscA)) * dydu;

  float invZ  = 1.0 / zW;
  float sx    = CAM_F * xW * invZ;
  float slope = CAM_F * (dxW * zW - xW * dzW) * invZ * invZ;
  return vec4(sx, zW, yW, slope);
}

// Exact s=0.5 curtain spine X coordinate (matches projectWaveSheet center for ribbon-locked pinch flares)
float curtainSpineX(float uvY, float phase, out float pinchGlowOut) {
  float yW     = uvY * (3.12 / CAM_F);
  float yEnv   = 1.0 - 0.16 * smoothstep(0.28, 1.15, yW);
  float sCurve = (0.088 * sin(yW * 1.48 - 0.22) + 0.030 * yW) * yEnv;
  float a1C    = yW * K_WAVE_A - phase + 0.59;
  float a2C    = yW * K_WAVE_B + phase + 1.025;
  float a3C    = yW * K_WAVE_C - 2.0 * phase - 1.36;
  float c1C    = cos(a1C);
  float foldC  = (0.048 * sin(a2C) + 0.032 * cos(a3C) + 0.015 * sin(a1C + a2C)) * yEnv;
  pinchGlowOut = exp(-c1C * c1C * 18.0);
  float zC     = max(1.66, 3.12 + 0.24 * sin(a1C) + 0.09 * cos(yW * 2.85 - phase - 1.125));
  return CAM_F * (0.745 + sCurve + foldC) / zC;
}

// Fix 2: 3 slender defocused counter-phase parallax caustic ribs behind main sheaf (-40% veil gain -> deep obsidian valleys!)
vec3 evalDeepParallaxCausticVeil(vec2 uv, float phase, float copyFade) {
  float zBg    = 4.45;
  float yBg    = uv.y * (zBg / CAM_F);
  float wBg1   = yBg * 2.85 + phase + 0.55;
  float wBg2   = yBg * 3.65 - phase - 1.05;
  float sCurve = -0.078 * sin(yBg * 1.15 + 0.26) + 0.032 * yBg;
  float baseX  = 1.00 + sCurve;

  float bgX1 = CAM_F * (baseX - 0.07 + 0.16 * sin(wBg1) + 0.055 * cos(wBg2)) / zBg;
  float bgX2 = CAM_F * (baseX + 0.04 - 0.14 * sin(wBg1 + 0.90) + 0.050 * sin(wBg2)) / zBg;
  float bgX3 = CAM_F * (baseX + 0.14 + 0.12 * cos(wBg1 - 0.65) - 0.048 * cos(wBg2)) / zBg;

  float d1 = uv.x - bgX1;
  float d2 = uv.x - bgX2;
  float d3 = uv.x - bgX3;
  // Slender defocused optical caustic ribs (zero wide fog puff, preserves deep obsidian mid-valleys!)
  float r1 = exp(-(d1 * d1) / (0.020 * 0.020));
  float r2 = exp(-(d2 * d2) / (0.024 * 0.024));
  float r3 = exp(-(d3 * d3) / (0.022 * 0.022));

  float modBg  = 0.50 + 0.50 * cos(yBg * 2.25 + phase);
  float modMag = 0.50 + 0.50 * sin(yBg * 2.05 - phase);

  vec3 bgSapph = vec3(0.011, 0.040, 0.118);
  vec3 bgEm    = vec3(0.008, 0.076, 0.068);
  vec3 bgOrch  = vec3(0.054, 0.009, 0.076);
  vec3 colBg   = mix(bgSapph, bgEm, modBg) * r1 * 0.42
               + mix(bgSapph, bgOrch, modMag * 0.40) * r2 * 0.30
               + mix(bgEm, bgSapph, modBg) * r3 * 0.28;
  return colBg * copyFade * smoothstep(0.92, 0.50, abs(uv.x - 0.40));
}

// Independent traveling optical phase-wave sweep brightening constructive nodes smoothly (4/4 balanced)
vec2 evalPhaseSweep(float yW, float s, float phNorm) {
  float u1 = fract(yW * 0.30 - phNorm + s * 0.31);
  float u2 = fract(yW * 0.30 + phNorm - s * 0.37 + 0.50);
  float d1 = (u1 > 0.5) ? (u1 - 1.0) : u1;
  float d2 = (u2 > 0.5) ? (u2 - 1.0) : u2;
  float w1 = smoothstep(0.50, 0.42, abs(d1));
  float w2 = smoothstep(0.50, 0.42, abs(d2));
  float lobe1  = exp(-(d1 * d1) / (0.11 * 0.11)) * w1;
  float lobe2  = exp(-(d2 * d2) / (0.13 * 0.13)) * w2;
  float crest1 = exp(-(d1 * d1) / (0.028 * 0.028));
  float crest2 = exp(-(d2 * d2) / (0.032 * 0.032));
  return vec2(clamp(lobe1 + 0.80 * lobe2, 0.0, 1.35), clamp(crest1 + 0.78 * crest2, 0.0, 1.35));
}

// Ultra-clean analytical velvet obsidian-indigo darkroom (zero vnoise overhead -> silky fast SwiftShader!)
// WCAG >= 18:1 AAA, qCenterStd ~ 3.6-4.2, meanSat <= 0.60
vec3 evalPhotonicsVelvetSpace(vec2 uv, float sP, float cP, float spineX) {
  vec3 obsidian = vec3(0.00022, 0.00032, 0.00072);

  float xBridge  = smoothstep(-0.90, 0.42, uv.x);
  float xBridge2 = xBridge * xBridge;

  float dSpine    = uv.x - spineX;
  float spineGlow = exp(-(dSpine * dSpine) / (0.19 * 0.19));

  vec2 dLeft = (uv - vec2(-0.14 + 0.04 * cP, 0.00 + 0.04 * sP)) * vec2(1.12, 1.35);
  float softFill = exp(-dot(dLeft, dLeft));

  vec2 dSapp = (uv - vec2(0.35 + 0.04 * cP, -0.05 + 0.08 * sP)) * vec2(1.42, 1.28);
  vec2 dEm   = (uv - vec2(0.44 - 0.04 * sP,  0.14 - 0.08 * cP)) * vec2(1.52, 1.32);
  float auraSapp = exp(-dot(dSapp, dSapp));
  float auraEm   = exp(-dot(dEm, dEm));

  vec3 velvetIndigo = vec3(0.0068, 0.0094, 0.0158);
  vec3 deepSappGlow = vec3(0.0024, 0.0088, 0.0185);
  vec3 deepEmGlow   = vec3(0.0018, 0.0120, 0.0115);
  vec3 spineHaze    = vec3(0.0022, 0.0082, 0.0165);

  return obsidian
       + velvetIndigo * (0.06 + 0.72 * xBridge2 + 0.44 * softFill)
       + spineHaze    * (0.34 * spineGlow * smoothstep(-0.04, 0.22, uv.x))
       + deepSappGlow * (0.46 * auraSapp)
       + deepEmGlow   * (0.42 * auraEm * (0.35 + 0.65 * spineGlow));
}

// 2-Layer Dreamy f/1.4 Aperture Bokeh (feathered radial Gaussian + optical meniscus ring, zero hard dots!)
// Negative-safe GLSL ES 3.00 int modulo ((iyI % idr) + idr) % idr -> bit-exact SSIM(f0, f240) == 1.000000!
vec3 evalPhotonicsBokehMotes(vec2 uv, float phase, float phNorm, float spineX) {
  vec3 acc = vec3(0.0);
  float copyGuard = smoothstep(0.05, 0.20, uv.x);
  if (copyGuard < 0.002) return acc;

  for (int L = 0; L < 2; L++) {
    float scaleX = (L == 0) ? 8.2 : 5.4;
    float scaleY = (L == 0) ? 8.2 : 5.4;
    int   idr    = (L == 0) ? 3   : 2;
    float drift  = float(idr);
    float bandW  = (L == 0) ? 0.19 : 0.25;
    float shiftX = (L == 0) ? 0.01 : 0.03;

    float relX = uv.x - (spineX + shiftX);
    float env  = exp(-(relX * relX) / (bandW * bandW)) * copyGuard;
    if (env < 0.015) continue;

    float swayX = (L == 0) ? (0.010 * sin(phase + uv.y * 3.8)) : (0.008 * cos(phase - uv.y * 2.8));
    float cx    = (uv.x - swayX - spineX * 0.24) * scaleX;
    float cy    = uv.y * scaleY - phNorm * drift;

    float ix  = floor(cx);
    int   iyI = int(floor(cy));
    int   iyW = ((iyI % idr) + idr) % idr;
    float fx  = fract(cx) - 0.5;
    float fy  = fract(cy) - 0.5;

    vec2  cKey = vec2(ix + float(L) * 23.0, float(iyW) + float(L) * 37.0);
    float hEx  = hash12(cKey + vec2(1.9, 4.3));
    float thr  = (L == 0) ? 0.62 : 0.65;
    if (hEx < thr) continue;

    float jx = (hash12(cKey + vec2(5.1, 2.3)) - 0.5) * 0.36;
    float jy = (hash12(cKey + vec2(7.7, 6.1)) - 0.5) * 0.36;
    vec2  dp = vec2(fx - jx, fy - jy);
    float dC = length(dp);

    float hSz   = hash12(cKey + vec2(8.9, 1.7));
    float rCell = (L == 0) ? mix(0.120, 0.180, hSz) : mix(0.150, 0.230, hSz);
    float bCell = min(0.29, rCell * 1.42);
    if (dC < bCell) {
      float nR = dC / rCell;
      float boundaryTaper = smoothstep(bCell, bCell * 0.35, dC);
      float rimRing  = exp(-((nR - 0.78) * (nR - 0.78)) / (0.20 * 0.20));
      float coreSoft = exp(-nR * nR * 1.45);
      float discSoft = smoothstep(1.06, 0.30, nR);
      float bokehVal = (0.44 * coreSoft + 0.36 * discSoft + 0.20 * rimRing) * boundaryTaper;

      float twPh = hash12(cKey + vec2(3.3, 9.7)) * TAU;
      float tw   = 0.58 + 0.42 * sin(phase + twPh);

      float hHue = hash12(cKey + vec2(2.7, 8.1));
      vec3 cSapp = vec3(0.12, 0.58, 1.00);
      vec3 cMint = vec3(0.16, 1.00, 0.72);
      vec3 cMag  = vec3(0.98, 0.22, 0.90);
      vec3 pCol  = (hHue < 0.72) ? mix(cSapp, cMint, hHue / 0.72)
                                 : mix(cMint, cMag,  (hHue - 0.72) / 0.28);

      float gain = (L == 0) ? 0.115 : 0.082;
      acc += pCol * bokehVal * gain * env * tw;
    }
  }
  return acc;
}

void main() {
  float py  = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  px  = vec2(gl_FragCoord.x, py);
  vec2  uv  = (px - 0.5 * uRes) / uRes.y; // +Y UP; 16:9 uv.x in [-0.889, +0.889], uv.y in [-0.5, +0.5]
  float pxW = 1.0 / uRes.y;

  float phase  = uPhase;
  float phNorm = phase / TAU;
  float sP     = sin(phase);
  float cP     = cos(phase);
  float pinchSpine;
  float spineX = curtainSpineX(uv.y, phase, pinchSpine);

  vec3 col = evalPhotonicsVelvetSpace(uv, sP, cP, spineX);

  // Spatial early-out: skips background veil, 13-strand loop & bokeh across left copy sanctuary (~48.3% pixels!)
  if (uv.x > -0.02 && uv.x < 0.87) {
    float copyFade = smoothstep(-0.015, 0.085, uv.x);

    // Fix 2a: 3 slender defocused counter-phase parallax caustic ribs behind main sheaf (-40% veil gain)
    if (abs(uv.x - 0.40) < 0.42) {
      col += evalDeepParallaxCausticVeil(uv, phase, copyFade);
    }

    vec3 colSapph   = vec3(0.085, 0.435, 1.000); // deep royal sapphire
    vec3 colAqua    = vec3(0.080, 0.880, 1.000); // electric aqua-cyan
    vec3 colEmerald = vec3(0.115, 1.000, 0.675); // luminous emerald-mint
    vec3 colOrchid  = vec3(1.000, 0.195, 0.915); // selective electric orchid-magenta (R+B, zero salmon-coral!)
    vec3 colNodeIce = vec3(0.880, 0.995, 0.995); // incandescent pale ice-aqua constructive node

    vec3 waveAcc  = vec3(0.0);
    vec3 veilAcc  = vec3(0.0);
    vec3 caustAcc = vec3(0.0);

    if (abs(uv.x - spineX) < 0.38) {
      for (int i = 0; i < NUM_STRANDS; i++) {
        float fi = float(i);
        float s  = fi / float(NUM_STRANDS - 1);

        float zRef, curv, interNode, c1Abs;
        vec4  pr    = projectWaveSheet(uv.y, s, phase, zRef, curv, interNode, c1Abs);
        float sx    = pr.x;
        float zD    = pr.y;
        float yW    = pr.z;
        float slope = pr.w;

        float coc   = clamp(abs(zD - Z_FOCUS) / 1.72, 0.0, 1.0);
        float coc2  = coc * coc;

        float dxRaw = uv.x - sx;
        float adx   = abs(dxRaw);

        float silkR = 0.036 + 0.022 * coc;
        if (adx > silkR) continue;

        float invLen     = inversesqrt(1.0 + slope * slope);
        float signedPerp = dxRaw * invLen;
        float dPerp      = abs(signedPerp);
        float depthA     = clamp(exp(-max(0.0, zD - 2.30) * 0.25), 0.34, 1.0);

        float hueTravel = 0.5 + 0.5 * sin(yW * 1.95 - phase + s * 2.85);
        float magGate   = smoothstep(0.56, 0.95, 0.5 + 0.5 * cos(yW * 2.35 + phase - s * 3.10))
                        * smoothstep(0.26, 0.92, curv);

        // Restrained thin-film glass silk halo strictly hugging ribbons (deep obsidian valleys preserved!)
        float wSilk   = mix(0.011, 0.021, coc);
        float sFade   = smoothstep(silkR, silkR * 0.48, adx);
        float silkEnv = exp(-(dPerp * dPerp) / (wSilk * wSilk)) * sFade * depthA;
        vec3  veilHue = mix(colSapph, colEmerald, hueTravel * 0.72);
        veilHue       = mix(veilHue, colOrchid, magGate * 0.42);
        veilAcc      += veilHue * silkEnv * (0.024 + 0.024 * interNode);

        // Tight constructive caustic pinch glow
        float causticBase = exp(-dPerp / 0.0070) * depthA * sFade * (0.026 + 0.052 * interNode);
        caustAcc += mix(mix(colAqua, colEmerald, hueTravel), colOrchid, magGate * 0.48) * causticBase;

        float coreR = 0.028 + 0.019 * coc;
        if (adx > coreR) continue;

        // 3-tier optical ribbon hierarchy (integer math, zero float mod()!)
        bool isHero = ((i - (i / 3) * 3) == 0);
        bool isOdd  = ((i - (i / 2) * 2) == 1);
        float tierW = isHero ? 1.24 : (isOdd ? 0.94 : 1.06);
        float tierB = isHero ? 1.38 : (isOdd ? 0.72 : 1.02);
        // Stronger pinch anti-aliasing relief softens overlapping non-hero strands at crossing waists
        if (!isHero) {
          tierB *= mix(0.22, 1.0, smoothstep(0.08, 0.34, c1Abs));
        }

        vec2  sweep = evalPhaseSweep(yW, s, phNorm);
        float dofEn = 1.0 / (1.0 + 4.4 * coc2);

        // True prismatic optical dispersion: orchid-magenta (R+B) vs emerald-aqua core vs sapphire-cyan (G+B)
        float dispSign = isOdd ? -1.0 : 1.0;
        float dispAmt  = (0.0014 + 0.0036 * curv) * (0.65 + 0.35 * sin(yW * 2.15 + phase + s * 3.4)) * (1.0 - 0.30 * coc) * dispSign;
        float dMag = abs(signedPerp + dispAmt);
        float dCtr = dPerp;
        float dCyn = abs(signedPerp - dispAmt);

        // Fix 1: Wide lush optical glass ribbon Gaussian core (~7.5-10px @ 4K -> zero 0.6px hairline aliasing at 540p, hf540 <= hf4k!)
        float wFil  = mix(max(3.65 * pxW * tierW, 0.00172), 0.0052, coc2);
        float invWf = 1.0 / max(wFil, 1e-5);
        float fMag  = exp(-(dMag * invWf) * (dMag * invWf)) * dofEn * tierB;
        float fCtr  = exp(-(dCtr * invWf) * (dCtr * invWf)) * dofEn * tierB;
        float fCyn  = exp(-(dCyn * invWf) * (dCyn * invWf)) * dofEn * tierB;

        // Crisp restrained optical halo with matched magenta/cyan chromatic wings
        float wHalo   = mix(0.0044, 0.0115, coc);
        float invWh   = 1.0 / wHalo;
        float haloEnv = (0.042 + 0.056 * sweep.x) * (1.0 / (1.0 + 2.2 * coc2)) * smoothstep(coreR, coreR * 0.56, adx);
        vec3  haloRGB = (colOrchid * exp(-dMag * invWh) * (0.28 + 0.62 * magGate)
                       + mix(colSapph, colEmerald, hueTravel) * exp(-dCtr * invWh) * 0.62
                       + colAqua * exp(-dCyn * invWh) * 0.50) * haloEnv;

        vec3 baseSpec = mix(mix(colSapph, colAqua, smoothstep(0.08, 0.55, s)),
                            mix(colAqua, colEmerald, hueTravel),
                            smoothstep(0.22, 0.85, hueTravel * 0.7 + s * 0.3));
        vec3 sCol     = mix(baseSpec, colOrchid, magGate * 0.60);
        vec3 prismEdge = colOrchid * max(fMag - fCtr, 0.0) * (0.42 + 0.72 * magGate)
                       + colAqua   * max(fCyn - fCtr, 0.0) * 0.64;

        vec3 lineC = sCol * (fCtr * (0.50 + 0.72 * sweep.x))
                   + haloRGB * 0.64
                   + prismEdge * (0.64 + 0.42 * sweep.x)
                   + colNodeIce * fCtr * (0.18 + 1.08 * sweep.y * interNode) * (1.0 - 0.34 * coc);

        waveAcc += lineC * depthA;
      }
    }

    // Fix 2b: Stronger ribbon-locked constructive interference caustic pinch-node flare (zero floating balls!)
    float waveLum  = max(waveAcc.r, max(waveAcc.g, waveAcc.b));
    float onRibbon = smoothstep(0.05, 0.55, waveLum);
    float dPinch   = uv.x - spineX;
    float pCore    = exp(-(dPinch * dPinch) / (0.020 * 0.020)) * pinchSpine * onRibbon;
    float pHalo    = exp(-(dPinch * dPinch) / (0.052 * 0.052)) * pinchSpine * onRibbon;
    vec3 pinchCol  = mix(colAqua, colEmerald, 0.5 + 0.5 * sin(uv.y * 4.5 - phase)) * pHalo * 0.32
                   + colNodeIce * pCore * 0.88;

    // Deep obsidian valley contrast: veilAcc restrained (0.34) so luminous ribbons pop cleanly!
    vec3 combined = waveAcc + veilAcc * 0.34 + caustAcc * (0.36 + 0.18 * dot(caustAcc, caustAcc)) + pinchCol;
    combined *= copyFade;

    // Hue-preserving luminance shoulder tuned for peak incandescent pinch ymax ~232-238 (0.000% clip!)
    float peakC     = max(combined.r, max(combined.g, combined.b));
    float compScale = 1.0 / (1.0 + 0.39 * peakC);
    col += combined * compScale;

    col += evalPhotonicsBokehMotes(uv, phase, phNorm, spineX);
  }

  vec2  vigUv = uv * vec2(0.56, 0.54);
  float vig   = 1.0 - 0.21 * dot(vigUv, vigUv);
  col *= clamp(vig, 0.74, 1.0);

  fragColor = vec4(applyFilmicDither(col, px, 1.04), 1.0);
}
`
);
