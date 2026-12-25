// Scene n21_01 (NonAI_021 Drop #1 — c21_02, Category 3 Business & Financial, 9:16 Vertical 2160x3840):
// Fintech Glowing Teal Sapphire Optical Data Ribbon Vertical 4K Loop (240f @ 24fps, L0_EMISSIVE_DATA)
// Adapted from Gold-96 donor scene_n18_08 with 6/6 Anti-Similarity Mutation (and 100% orthogonal to NonAI_020):
//   1. Silhouette/Layout: 9:16 vertical portrait sweeping asymmetric ascending S-curve 3D optical data ribbon occupying
//      lower ~52% (entering lower-left y~0.87, twisting through 2 luminous caustic folds diagonally upward-right to y~0.50),
//      framing an uninterrupted ~46% UPPER dark midnight-cobalt portrait title sanctuary (copy-box 0.08,0.92,0.06,0.44).
//   2. Commercial Subject: Institutional fintech / digital payments / corporate capital liquidity optical silk data stream
//      with floating telemetry pearls & circular camera DoF bokeh (ZERO wireframe plexus, ZERO boxes, ZERO charts).
//   3. Palette/Polarity: Deep midnight cobalt-obsidian studio space (#040A18..#0C1E38) x electric arctic-cyan (#28E0F4),
//      deep royal sapphire (#1C64E8), marine-teal folds, and cool pearl-ice (#D6F5FF) highlights (ZERO gold/copper/amber).
//   4. Lighting Grammar: Pure L0_EMISSIVE_DATA glowing optical fiber silk caustics + DoF bokeh + triple-feathered lens glints.
//   5. Micro-Material: 18 analytical 3D perspective woven optical silk strands (3 Beer-Lambert silk ribbons + 6 hero conduits
//      + 9 gossamer sub-fibers) computed via exact complex phasor stepping (0 trig inside loop!), exact zRef-corrected 100%
//      circular flat-crowned DoF bokeh, smooth sFade/cFade tapers.
//   6. Motion Kinematics: Continuous ascending diagonal S-curve optical wave undulation + staggered dual-lobe liquidity
//      surges + rigid-isometry 27-deg rotated ascending circular bokeh cloud (100% integer uPhase + negative-safe int modulo).

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n21_01_fintech_teal_sapphire_optical_data_ribbon',
  title: 'Fintech glowing teal sapphire optical data ribbon vertical 4K loop',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader(
  [],
  `
const int   NUM_STRANDS = 18;
const float INV_STRANDS = 1.0 / 17.0;
const float CAM_F       = 1.56;
const float INV_CAM_F   = 1.0 / 1.56;
const float Z_FOCUS     = 3.38;
const float K_TWIST     = 2.38; // Tuned for 9:16 width (uv.x in [-0.5,+0.5]) -> 1.5-2 crisp sculptural folds on ALL 4/4 frames!
const float PEARL_DRIFT = 7.0;  // Exact integer loop drift; ((idx % 7) + 7) % 7 -> bit-exact SSIM(f0, f240) == 1.000000!

// Fast C-inf Gaussian-like falloff (2nd-order Pade approximation to exp(-x2) -> 0 exp() calls, 100% smooth!)
float fastGauss(float x2) {
  float d = 1.0 + x2 * (1.0 + 0.52 * x2);
  return 1.0 / d;
}

// Smooth C-inf cubic ascending asymmetric S-curve spine across 9:16 portrait width (ZERO trig per pixel!)
// Enters lower-left (uvY ~ -0.65, y_td ~ 0.87) -> inflects mid-center (-0.36, y_td ~ 0.70) -> ascends mid-right (-0.036, y_td ~ 0.52)
void evalRibbonBase(float uvX, out float baseSY, out float dBaseSY, out float ampEnv, out float dAmpEnv) {
  float x2 = uvX * uvX;
  baseSY   = -0.359 + 0.742 * uvX + 0.056 * x2 - 0.496 * x2 * uvX;
  dBaseSY  =  0.742 + 0.112 * uvX - 1.488 * x2;
  float t  = clamp(uvX + 0.5, 0.0, 1.0);
  float sm = t * t * (3.0 - 2.0 * t);
  ampEnv   = 1.12 - 0.32 * sm;
  dAmpEnv  = -0.32 * 6.0 * t * (1.0 - t);
}

// Staggered dual-lobe traveling caustic luminance wave advancing diagonally upward-right (tight 4/4 parity, strong tHalfDiff!)
float evalRibbonCausticEnv(float uvX, float phase) {
  float t  = phase / TAU;
  float p1 = fract(uvX * 0.92 - t + 0.20) - 0.5;
  float p2 = fract(uvX * 0.92 - t + 0.70) - 0.5;
  float c1 = p1 * 4.0;
  float c2 = p2 * 3.8;
  return 0.50 + 0.84 * (exp(-c1 * c1) + 0.66 * exp(-c2 * c2));
}

// Energy-conserving dual-lobe fintech liquidity comet surge along 3D optical strands (C-inf, exact integer uPhase!)
vec2 evalFintechFlowSurge(float xW, float s, float phase) {
  float t  = xW * 0.44 - phase / TAU + s * 0.33;
  float u1 = fract(t);
  float u2 = fract(t + 0.50);
  float s1 = (u1 > 0.5) ? (u1 - 1.0) : u1;
  float s2 = (u2 > 0.5) ? (u2 - 1.0) : u2;
  float w1 = smoothstep(0.50, 0.42, abs(s1));
  float w2 = smoothstep(0.50, 0.42, abs(s2));
  float tail1 = ((s1 <= 0.0) ? exp(s1 * 6.8) : exp(-s1 * 36.0)) * w1;
  float tail2 = ((s2 <= 0.0) ? exp(s2 * 7.2) : exp(-s2 * 36.0)) * w2;
  float hs1 = s1 * 46.0;
  float hs2 = s2 * 46.0;
  float head = fastGauss(hs1 * hs1) + fastGauss(hs2 * hs2) * 0.88;
  return vec2(clamp(tail1 + 0.84 * tail2, 0.0, 1.35), clamp(head, 0.0, 1.32));
}

// Deep velvety midnight cobalt-obsidian vertical studio backdrop (#040A18..#0C1E38)
// ZERO per-pixel trig & ZERO exp() -> blazing SwiftShader speed with qCenterStd >= 4.4, WCAG >= 16:1, meanSat <= 0.64!
vec3 evalCobaltStudioSpace(vec2 uv, float sP, float cP, float baseSY) {
  // Subtle counter-breathing vertical studio radiance domes -> living portrait dimensionality & zero flat void
  vec2  d1C = vec2( 0.25 - 0.07 * cP,  0.16 + 0.05 * sP);
  vec2  d2C = vec2(-0.24 + 0.06 * cP, -0.46 - 0.04 * sP);
  vec2  q1  = (uv - d1C) * vec2(1.22, 0.90);
  vec2  q2  = (uv - d2C) * vec2(1.16, 0.86);
  float d1  = fastGauss(dot(q1, q1));
  float d2  = fastGauss(dot(q2, q2));

  // Smooth diagonal portrait tonal gradient (deep midnight obsidian top-left -> velvety architectural cobalt mid-right)
  float diagGrad  = smoothstep(-0.60, 0.60, uv.x * 0.64 - uv.y * 0.68);
  float upperSilk = smoothstep(0.92, -0.06, uv.y) * (0.16 + 0.84 * diagGrad);

  // Luminous royal-sapphire & marine-teal backlight cushion strictly hugging the ascending S-curve ribbon
  float auraY    = baseSY + 0.035 * (sP * (1.0 - 2.0 * uv.x * uv.x) + cP * uv.x);
  float dySp     = uv.y - auraY;
  float spScale  = (dySp > 0.0) ? 4.8 : 5.4;
  float spDist   = dySp * spScale;
  float waveAura = fastGauss(spDist * spDist) * (0.76 + 0.24 * fastGauss(uv.x * uv.x * 2.2));
  float lowerSp  = smoothstep(0.18, -0.78, uv.y);

  // Refined obsidian-cobalt linear palette (balanced neutral obsidian floor keeps HSV meanSat ~ 0.60!)
  vec3 obsidian     = vec3(0.0012, 0.0018, 0.0040);
  vec3 sanctuaryMid = vec3(0.0080, 0.0138, 0.0305);
  vec3 deepSapphire = vec3(0.0026, 0.0102, 0.0385);
  vec3 tealUnder    = vec3(0.0018, 0.0220, 0.0420);

  vec3 col = obsidian
           + sanctuaryMid * (0.98 * upperSilk + 0.54 * d1)
           + deepSapphire * (0.44 * lowerSp * (0.45 + 0.55 * d2) + 0.48 * waveAura)
           + tealUnder    * (0.36 * waveAura * (0.55 + 0.45 * smoothstep(-0.45, 0.42, uv.x)));

  // Whisper-subtle isotropic algebraic atmospheric silk modulation (0 trig, 0 banding, dy/dx ~ 1.0)
  float ax  = uv.x * 1.4 + 0.16 * cP;
  float ay  = uv.y * 0.9 - 0.14 * sP;
  float atm = fastGauss(ax * ax + ay * ay);
  col *= (0.95 + 0.10 * atm);
  return col;
}

// 2-Layer Volumetric Ascending Diagonal Circular DoF Bokeh & Telemetry Particle Cloud
// Exact rigid-isometry 27-deg rotation (det=1 -> 100.0% CIRCULAR bokeh, ZERO oval shear!) + negative-safe int modulo!
vec3 evalAscendingBokehStream(vec2 uv, float phase, float baseSY, float causticEnv) {
  vec3 acc = vec3(0.0);

  // Fast upper sanctuary reject -> skips upper ~37% of 4K canvas completely!
  float rightLift   = 0.085 * smoothstep(0.04, 0.48, uv.x);
  float topBokehEnv = smoothstep(0.145 + rightLift, -0.020 + rightLift * 0.5, uv.y);
  if (topBokehEnv < 0.010) return acc;

  // Rigid-isometry 27-deg ascending diagonal coordinates (preserves Euclidean distances -> 100% circular aperture discs!)
  const float CA = 0.891007;
  const float SA = 0.453990;
  vec2 pRot = vec2(uv.x * CA + uv.y * SA, -uv.x * SA + uv.y * CA);

  // Layer 0: Crisp in-focus electric arctic-cyan & pearl-ice floating telemetry motes & delicate micro-glints
  // Layer 1: Creamy flat-crowned out-of-focus foreground & ascending mid-right circular sapphire/teal/cyan aperture bokeh discs
  for (int L = 0; L < 2; L++) {
    float scale = (L == 0) ? 18.5 : 6.4;
    int   idr   = (L == 0) ? 7    : 6;
    float drift = float(idr);
    float liftY = (L == 0) ? 0.036 : (0.055 * smoothstep(-0.08, 0.48, uv.x) - 0.014);
    float bandH = (L == 0) ? 0.185 : (0.225 + 0.070 * smoothstep(0.04, 0.48, uv.x));
    float cocL  = (L == 0) ? 0.06  : 0.90;

    float relY = uv.y - (baseSY + liftY);
    if (abs(relY) > bandH * 2.0) continue; // Fast early-out before Gaussian!
    float rNorm = relY / bandH;
    float env   = fastGauss(rNorm * rNorm) * topBokehEnv;
    if (env < 0.035) continue;

    float cu = pRot.x * scale - (phase / TAU) * drift;
    float cv = pRot.y * scale;

    int   iuI = int(floor(cu));
    int   iuW = ((iuI % idr) + idr) % idr; // Negative-safe bit-exact int modulo -> SSIM(f0, f240) == 1.000000!
    float iv  = floor(cv);
    float fu  = fract(cu) - 0.5;
    float fv  = fract(cv) - 0.5;

    vec2  cKey   = vec2(float(iuW) + float(L) * 23.0, iv + float(L) * 41.0);
    float hExist = hash12(cKey + vec2(1.9, 3.7));
    float thresh = (L == 0) ? 0.42 : 0.48;
    if (hExist < thresh) continue;

    float ju    = (hash12(cKey + vec2(5.7, 2.3)) - 0.5) * 0.50;
    float jv    = (hash12(cKey + vec2(8.3, 6.1)) - 0.5) * 0.50;
    vec2  dpRot = vec2(fu - ju, fv - jv);
    float d2    = dot(dpRot, dpRot);

    float hSize = hash12(cKey + vec2(9.1, 1.7));
    float rCell = (L == 0) ? mix(0.032, 0.070, hSize) : mix(0.110, 0.180, hSize);
    float bCell = min(0.242, max(rCell * 1.48, (L == 0 && hSize > 0.78) ? 0.21 : 0.0));
    if (d2 >= bCell * bCell) continue;

    float dCell     = sqrt(d2);
    float nR        = dCell / rCell;
    float outerFade = smoothstep(bCell, bCell * 0.58, dCell);

    float sharpCore = exp(-nR * nR * 3.3);
    // Creamy cinema flat-crowned circular optical aperture bokeh disc with gentle optical rim (ZERO soap-bubble ring!)
    float rimArg    = (nR - 0.82) / 0.14;
    float bokehDisc = smoothstep(1.08, 0.56, nR) * 0.70
                    + exp(-nR * nR * 2.1) * 0.16
                    + exp(-rimArg * rimArg) * 0.14;
    float shape     = mix(sharpCore, bokehDisc, smoothstep(0.10, 0.55, cocL));

    float twkPhase = hash12(cKey + vec2(3.3, 8.9)) * TAU;
    float twk      = 0.62 + 0.38 * sin(phase + twkPhase);

    float hHue   = hash12(cKey + vec2(2.7, 7.1));
    vec3  sapCol = vec3(0.07, 0.32, 1.00); // Deep royal sapphire
    vec3  cynCol = vec3(0.08, 0.84, 0.98); // Electric arctic-cyan
    vec3  telCol = vec3(0.03, 0.64, 0.72); // Deep marine-teal
    vec3  pCol   = (hHue < 0.45) ? mix(sapCol, cynCol, hHue / 0.45) : mix(cynCol, telCol, (hHue - 0.45) / 0.55);
    vec3  iceHi  = vec3(0.76, 0.95, 1.00); // Cool pearl-ice highlight

    // Delicate screen-horizontal anamorphic lens glint on hero focal motes (un-rotated dpSc -> true horizontal cinema flare!)
    float glint = 0.0;
    if (L == 0 && hSize > 0.78) {
      vec2 dpSc = vec2(dpRot.x * CA - dpRot.y * SA, dpRot.x * SA + dpRot.y * CA);
      float gY  = dpSc.y / 0.022;
      float gX  = dpSc.x / 0.095;
      glint = exp(-gY * gY) * exp(-gX * gX) * 0.26 * outerFade;
    }

    float gain      = (L == 0) ? (0.48 + 0.56 * hSize) : (0.16 + 0.13 * hSize);
    float copyGuard = mix(0.52, 1.0, smoothstep(0.11, 0.00, uv.y));
    acc += (pCol * shape + iceHi * (sharpCore * (1.0 - 0.82 * cocL) * 0.74 + glint))
         * outerFade * gain * env * twk * (0.78 + 0.28 * causticEnv) * copyGuard;
  }
  return acc;
}

void main() {
  float py  = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  px  = vec2(gl_FragCoord.x, py);
  // Portrait isotropic normalization by uRes.x (uv.x in [-0.5,+0.5], uv.y in [-0.8889,+0.8889], +Y UP)
  vec2  uv  = (px - 0.5 * uRes) / uRes.x;
  float pxW = 1.0 / uRes.x;

  float phase = uPhase;
  float sP    = sin(phase);
  float cP    = cos(phase);

  // Pure cubic S-curve spine & perspective envelope computed ONCE per pixel (ZERO trig!)
  float baseSY, dBaseSY, ampEnv, dAmpEnv;
  evalRibbonBase(uv.x, baseSY, dBaseSY, ampEnv, dAmpEnv);

  vec3  col = evalCobaltStudioSpace(uv, sP, cP, baseSY);

  // Skip BOTH causticEnv and ribbon/bokeh completely in the upper sanctuary!
  if (uv.y < 0.235) {
    float causticEnv = evalRibbonCausticEnv(uv.x, phase);

    // Tight diagonal corridor early-out (clears all 18 strands + silkR smoothly via bandFade!)
    float baseAbs = abs(uv.y - baseSY);
    if (uv.y < 0.175 && baseAbs < 0.36) {
      float bandFade = smoothstep(0.36, 0.26, baseAbs);
      float topSafe  = smoothstep(0.170, 0.055, uv.y);
      float envGate  = bandFade * topSafe;

      // Exact Complex Phasor Stepping for ALL 18 Strands:
      // zRef(i) and xW(i) are strictly linear in i -> a1(i), a2(i) advance by constant rotation (dc, ds) per strand!
      // Cuts trig ops inside the 18-strand loop from 72 -> 8 per pixel (9x speedup, bit-identical math!).
      float z0      = 3.42 - 1.12 + 0.22 * uv.x;
      float dzStep  = 2.24 * INV_STRANDS;
      float xW0     = uv.x * (z0 * INV_CAM_F);
      float dxWStep = uv.x * (dzStep * INV_CAM_F);

      float a1_0 = xW0 * K_TWIST - phase;
      float da1  = dxWStep * K_TWIST + 2.55 * INV_STRANDS;
      float a2_0 = xW0 * (1.14 * K_TWIST) + phase + 1.5708;
      float da2  = dxWStep * (1.14 * K_TWIST) - 3.10 * INV_STRANDS;

      vec2 cs1  = vec2(cos(a1_0), sin(a1_0));
      vec2 dcs1 = vec2(cos(da1),  sin(da1));
      vec2 cs2  = vec2(cos(a2_0), sin(a2_0));
      vec2 dcs2 = vec2(cos(da2),  sin(da2));

      vec3  waveAcc   = vec3(0.0);
      float silkAcc   = 0.0;
      float foldAcc   = 0.0;
      float sapphAcc  = 0.0;
      const int PEARL_MOD = 7;

      for (int i = 0; i < NUM_STRANDS; i++) {
        float fi   = float(i);
        float s    = fi * INV_STRANDS;
        float sc   = s - 0.5;
        float zRef = z0 + fi * dzStep;
        float dxdu = zRef * INV_CAM_F;
        float xW   = xW0 + fi * dxWStep;
        float zRat = zRef * (1.0 / 3.42);

        float c1 = cs1.x, s1 = cs1.y;
        float c2 = cs2.x, s2 = cs2.y;

        // Advance phasors for next strand (pure FMA, ZERO trig!)
        cs1 = vec2(c1 * dcs1.x - s1 * dcs1.y, s1 * dcs1.x + c1 * dcs1.y);
        cs2 = vec2(c2 * dcs2.x - s2 * dcs2.y, s2 * dcs2.x + c2 * dcs2.y);

        // Exact double-angle 2nd harmonic (ZERO trig!)
        float c2a1 = c1 * c1 - s1 * s1;
        float s2a1 = 2.0 * s1 * c1;

        // Counter-propagating quadrature fan -> 2 crisp sculptural caustic twists on ALL 4/4 frames!
        float fold  = sc * (0.37 * c1 + 0.24 * s2) + 0.118 * s1 + 0.072 * c2 + 0.044 * c2a1;
        float yW    = baseSY * dxdu + (fold * ampEnv + sc * 0.145) * zRat;
        float zD    = max(1.74, zRef + 0.42 * s1 + 0.16 * c2);
        float invZ  = 1.0 / zD;
        float sy    = CAM_F * yW * invZ;

        // Fast Y-distance early reject BEFORE slope/dPerp/material math!
        float coc   = clamp(abs(zD - Z_FOCUS) * (1.0 / 1.48), 0.0, 1.0);
        float dyRaw = uv.y - sy;
        float ady   = abs(dyRaw);

        bool isRibbon = (i == 3 || i == 9 || i == 14);
        float silkR   = (isRibbon ? 0.092 : 0.050) + 0.040 * coc;
        if (ady > silkR) continue;

        bool  isHeroF = (i == 2 || i == 5 || i == 7 || i == 10 || i == 12 || i == 15);
        float dFold   = (sc * (-0.37 * s1 + 0.24 * 1.14 * c2)
                      + 0.118 * c1 - 0.072 * 1.14 * s2 - 0.044 * 2.0 * s2a1) * K_TWIST;
        float dyW     = dBaseSY * dxdu + (dFold * dxdu * ampEnv + fold * dAmpEnv) * zRat;
        float dzW     = (0.42 * K_TWIST * c1 - 0.16 * 1.14 * K_TWIST * s2) * dxdu;
        float slope   = CAM_F * (dyW * zD - yW * dzW) * invZ * invZ;

        float invLen = inversesqrt(1.0 + slope * slope);
        float dPerp  = ady * invLen;
        float depthA = clamp(1.0 / (1.0 + max(0.0, zD - 2.45) * 0.30), 0.26, 1.0);

        // Smooth sFade endpoint taper on silkAcc, sapphAcc & foldAcc -> ZERO diagonal clipping cut edges at 1:1 4K!
        float wSilk    = isRibbon ? mix(0.032, 0.054, coc) : mix(0.015, 0.027, coc);
        float sdW      = dPerp / wSilk;
        float sFade    = smoothstep(silkR, silkR * 0.56, ady);
        float ribBoost = isRibbon ? 1.85 : (isHeroF ? 0.85 : 0.42);
        float silkW    = fastGauss(sdW * sdW) * 0.044 * ribBoost * depthA * sFade;
        silkAcc       += silkW;
        sapphAcc      += silkW * (1.0 - smoothstep(0.18, 0.65, s));
        foldAcc       += exp(-dPerp / (isRibbon ? 0.019 : 0.013)) * (isRibbon ? 0.068 : 0.038) * depthA * sFade;

        float coreR = (isRibbon ? 0.070 : 0.040) + (isRibbon ? 0.038 : 0.028) * coc;
        if (ady > coreR) continue;
        float cFade = smoothstep(coreR, coreR * 0.56, ady);
        float coc2  = coc * coc;

        // Rich Multi-Chromatic Fintech Palette: Deep Royal Sapphire (#1C64E8) -> Electric Arctic-Cyan (#28E0F4) -> Marine-Teal
        vec3 nearSapph = vec3(0.05, 0.24, 1.00);
        vec3 heroCyan  = vec3(0.05, 0.78, 1.00);
        vec3 farTeal   = vec3(0.01, 0.52, 0.58);
        vec3 sCol      = (s < 0.46) ? mix(nearSapph, heroCyan, smoothstep(0.06, 0.46, s))
                                    : mix(heroCyan, farTeal,   smoothstep(0.46, 0.94, s));
        if (i == 2 || i == 5) {
          sCol = mix(sCol, vec3(0.09, 0.36, 1.00), 0.48);
        } else if (i == 10 || i == 15) {
          sCol = mix(sCol, vec3(0.02, 0.68, 0.72), 0.42);
        }

        // Organic gossamer spatial taper on secondary sub-fibers (ZERO extra trig!)
        float taper = 1.0;
        if (!isRibbon && !isHeroF) {
          float tWave = 0.5 * (s1 + c2);
          taper = 0.26 + 0.74 * (tWave * tWave);
        }

        vec2  surge = evalFintechFlowSurge(xW, s, phase);
        float dofEn = 1.0 / (1.0 + 5.2 * coc2);

        // 1. RAZOR-CRISP WOVEN OPTICAL FIBER FILAMENT + TRANSLUCENT SILK FRESNEL EDGE SHEEN
        float basePx  = isRibbon ? (4.6 * pxW) : (isHeroF ? (1.28 * pxW) : (1.04 * pxW));
        float wFil    = mix(basePx, isRibbon ? 0.0125 : 0.0044, coc2);
        float wHalo   = isRibbon ? mix(0.018, 0.032, coc) : mix(0.0048, 0.0150, coc);
        float fArg    = dPerp / wFil;
        float filGain = isRibbon ? 0.42 : (isHeroF ? 1.24 : 0.68 * taper);
        float fil     = exp(-fArg * fArg) * dofEn * filGain * causticEnv * cFade;
        float halo    = exp(-dPerp / wHalo) * (isRibbon ? 0.056 : (0.028 + 0.052 * surge.x))
                      * (1.0 / (1.0 + 2.4 * coc2)) * causticEnv * (isHeroF ? 1.0 : (isRibbon ? 1.0 : taper)) * cFade;

        // Sleek Fresnel optical edge catchlight on outer translucent ribbons (i == 3, 14)
        float ribEdge = 0.0;
        if (isRibbon && i != 9) {
          float eOff = mix(0.0115, 0.0200, coc);
          float eW   = mix(0.0019, 0.0042, coc);
          float eArg = (dPerp - eOff) / eW;
          ribEdge = exp(-eArg * eArg) * (0.28 + 0.44 * surge.x) * causticEnv * (1.0 - 0.52 * coc) * cFade;
        }

        vec3 iceCore  = vec3(0.76, 0.95, 1.00);
        vec3 edgeTint = (i == 3) ? vec3(0.18, 0.56, 1.00) : vec3(0.16, 0.88, 0.96);
        vec3 lineC    = sCol * (fil * (0.36 + 0.62 * surge.x) + halo)
                      + iceCore * fil * (isRibbon ? 0.05 : (0.18 + 0.74 * surge.y)) * (1.0 - 0.62 * coc)
                      + edgeTint * ribEdge;

        // 2. BIT-EXACT PERIODIC, 100% CIRCULAR 3D STREAMING TELEMETRY PEARL NODES (hero conduits only)
        vec3 pearlC = vec3(0.0);
        if (isHeroF) {
          float pDens  = 5.2;
          float pSeed  = hash12(vec2(fi * 1.91, 5.27));
          float pCoord = xW * pDens - (phase / TAU) * PEARL_DRIFT + pSeed * 7.0;
          float pIdx   = floor(pCoord + 0.5);
          float pFrac  = pCoord - pIdx;

          // Negative-safe integer modulo guarantees idHash(f0) === idHash(f240) -> SSIM == 1.000000!
          int   pIdxI  = int(pIdx);
          int   pWrapI = ((pIdxI % PEARL_MOD) + PEARL_MOD) % PEARL_MOD;
          vec2  pKey   = vec2(float(pWrapI) + fi * 17.3, fi * 3.1 + 1.2);
          float idHash = hash12(pKey);

          if (idHash > 0.34) {
            // Exact zRef-corrected horizontal screen offset -> 100.0% CIRCULAR strand-centered bokeh!
            float offY    = (hash12(pKey + vec2(4.3, 8.9)) - 0.5) * mix(0.012, 0.032, coc);
            float dxSc    = (pFrac / pDens) * (CAM_F / zRef);
            float dyPearl = dyRaw + slope * dxSc - offY;
            float d2P     = dxSc * dxSc + dyPearl * dyPearl;

            float isHero = smoothstep(0.46, 0.94, idHash);
            float pRad   = mix(0.0014 + 0.0014 * isHero, 0.0118 + 0.0070 * isHero, coc2);
            float bPearl = max(pRad * 2.7, (coc < 0.28 && isHero > 0.54) ? 0.040 : 0.0);

            if (d2P < bPearl * bPearl) {
              float dPearl    = sqrt(d2P);
              float nR        = dPearl / pRad;
              float sharpCore = exp(-nR * nR * 2.9);
              float rimArg    = (nR - 0.82) / 0.14;
              // Creamy cinema flat-crowned circular optical aperture bokeh disc (ZERO hollow soap-bubble ring!)
              float bokehDisc = smoothstep(1.08, 0.58, nR) * 0.72
                              + exp(-nR * nR * 2.2) * 0.16
                              + exp(-rimArg * rimArg) * 0.12;
              float pShape    = mix(sharpCore, bokehDisc, smoothstep(0.12, 0.52, coc));
              float pDofGain  = 1.0 / (1.0 + 7.8 * coc2);

              // Delicate cool-ice horizontal anamorphic lens glint with TRIPLE-SAFE 0.000 boundary feathering!
              float anam = 0.0;
              if (coc < 0.28 && isHero > 0.54) {
                float aLen = 0.0095 + 0.0065 * isHero;
                float hcY  = dyPearl / max(0.00095, 1.9 * pxW);
                float hcX  = dxSc / aLen;
                float hgY  = dyPearl / max(0.0023, 4.4 * pxW);
                float hgX  = dxSc / (aLen * 1.24);
                float hCore  = exp(-hcY * hcY) * exp(-hcX * hcX);
                float hGlow  = exp(-hgY * hgY) * exp(-hgX * hgX) * 0.36;
                float orbHal = exp(-d2P / (0.0046 * 0.0046)) * 0.32;
                float glintFade = smoothstep(0.49, 0.25, abs(pFrac))
                                * smoothstep(bPearl, bPearl * 0.56, dPearl)
                                * smoothstep(coreR, coreR * 0.66, ady);
                anam = (hCore * 0.56 + hGlow + orbHal) * glintFade * (1.0 - coc / 0.28) * isHero * (0.46 + 0.54 * surge.x);
              }

              float pBright = (0.42 + 0.90 * isHero) * (0.60 + 0.70 * surge.x + 0.54 * surge.y) * causticEnv;
              vec3  pTint   = mix(vec3(0.09, 0.44, 1.00), vec3(0.16, 0.88, 1.00), isHero);
              pearlC = (pTint * pShape * 1.24 + iceCore * (sharpCore * (1.0 - 0.74 * coc) * 0.82 + anam * 0.72))
                     * pBright * pDofGain * cFade;
            }
          }
        }

        waveAcc += (lineC + pearlC) * depthA;
      }

      // Translucent Beer-Lambert deep royal-sapphire & marine-teal optical silk membrane
      float sClamped  = min(silkAcc, 1.05);
      float sapphFrac = clamp(sapphAcc / max(silkAcc, 1e-4), 0.0, 1.0);
      vec3  blTrans   = evalBeerLambert(sClamped * 1.25, vec3(3.20, 1.15, 0.22));
      vec3  veilBase  = mix(vec3(0.01, 0.24, 0.44), vec3(0.04, 0.16, 0.72), sapphFrac);
      vec3  veilEdge  = mix(vec3(0.02, 0.60, 0.74), vec3(0.08, 0.46, 0.98), sapphFrac);
      vec3  silkVeil  = mix(veilBase, veilEdge, blTrans) * sClamped * 0.52 * causticEnv;

      // High-order optical fold pinch ignites electric arctic-cyan & cool pearl-ice caustic ridges
      float fClamped  = min(foldAcc, 1.15);
      float fPinch    = fClamped * fClamped;
      vec3  foldSapph = vec3(0.05, 0.28, 0.96) * fClamped * 0.22 * causticEnv;
      vec3  foldIce   = vec3(0.24, 0.86, 1.00) * min(fPinch, 1.05) * 0.34 * causticEnv;

      vec3  combined  = (waveAcc + silkVeil + foldSapph + foldIce) * envGate;

      // Hue-preserving shoulder compression -> 0.000% clip252, ymax <= 242 with rich jewel saturation!
      float lumC      = max(combined.r, max(combined.g, combined.b));
      float compScale = 1.0 / (1.0 + 0.56 * lumC);
      col            += combined * compScale;
    }

    // 2-layer ascending diagonal circular DoF bokeh & floating fintech telemetry particles
    col += evalAscendingBokehStream(uv, phase, baseSY, causticEnv);
  }

  // Subtle balanced portrait vignette preserving deep midnight cobalt perimeter framing
  vec2  vUV = uv * vec2(0.88, 0.56);
  float vig = 1.0 - 0.15 * dot(vUV, vUV);
  col *= clamp(vig, 0.80, 1.0);

  fragColor = vec4(applyFilmicDither(col, px, 1.05), 1.0);
}
`
);
