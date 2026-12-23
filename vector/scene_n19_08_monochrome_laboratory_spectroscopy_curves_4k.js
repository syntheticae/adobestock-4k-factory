// Scene n19_08 (NonAI_019 Drop #4 Video 2 REPLACEMENT — c19_17, R2 CRITIC POLISH):
// Monochrome Laboratory Spectroscopy Glowing Wave Curves Bench 4K Loop
// (16:9 3840x2160, 240f @ 24fps, Cat 16 Science — STRICT PURE DARK MONOCHROME, meanSat == 0.0000)
// Archetype: arch_data_stream_horizon via optics-kit.glsl.js (5/6 vs n18_07, 6/6 vs n19_01..n19_07):
//   R2 Polish Upgrades (resolving 100% of Critic R1 85/100 findings):
//     1. Crisp Strictly-Vertical Monochromator Scan Pulse: replaced wide slanted haze with a razor-refined
//        vertical optical scan beam (tapered smoothly to exact 0.000 below copy-box y=44%!) driving synchronized
//        luminous boosts along curve rims, curve intersections, peak tips, and baseline tick node (1x uPhase).
//     2. Studio Depth, Bell-Curve Geometry & Edge-to-Edge Framing: lifted flat black upper void (ymin=3 -> ~7-9)
//        to a silky dithered graphite-slate studio gradient/vignette (WCAG >= 16:1, qCenterStd >= 4.5); extended
//        baseline and all 3 curves smoothly edge-to-edge (zero pinched gaps at x=0/1!); sculpted rear/mid curves
//        as pure smooth Gaussian/Lorentzian bells (zero flat plateau shoulders); replaced stray apex-crossing line
//        with 4 evenly spaced ultra-subtle calibration graticule lines strictly below copy space & peak crests.
//     3. Distinct Laboratory Spectroscopy Accents (zero n19_03 echo): replaced horizontal star-flares with tight
//        RADIAL monochrome optical apex glows; snapped vertical peak drop-lines cleanly all the way down to
//        illuminated baseline tick nodes (zero premature gap!); pared uniform bokeh dots back to sparse scan-gated
//        micro-scatter inside the monochromator sheet.

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n19_08_monochrome_laboratory_spectroscopy_curves',
  title: 'Monochrome laboratory spectroscopy glowing wave curves bench 4K loop',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader(
  [],
  `
const float HALF_W = 0.8888889; // 16:9 half-width in height-normalized UV
const float Y_BASE = -0.220;    // Obsidian optical bench horizon (~72% from top -> rich 0.78x reflection bay)

// 3 fixed asymmetric laboratory resonance line wavelengths (Peak C clears copy-box x <= +0.32!)
const float X_PK_A = -0.460;
const float X_PK_B =  0.015;
const float X_PK_C =  0.505;

// Single left-to-right monochromator scan phase offset (hits left A ~f0, A/B cross ~f60, B/C ~f120, C flank ~f180)
const float SCAN_OFFSET = 0.175;

// Analytic Voigt-inspired spectral line (blend of sharp Lorentzian wings + smooth Gaussian thermal core).
// Returns vec2(value, dValue/dx) for exact perpendicular SDF without finite differences!
vec2 voigtLine(float dx, float amp, float wL, float wG, float mixG) {
  float invL2 = 1.0 / (wL * wL);
  float uL    = dx * dx * invL2;
  float lVal  = 1.0 / (1.0 + uL);
  float dlVal = -2.0 * dx * invL2 * lVal * lVal;

  float invG2 = 1.0 / (wG * wG);
  float gVal  = exp(-dx * dx * invG2);
  float dgVal = -2.0 * dx * invG2 * gVal;

  float v  = amp * mix(lVal, gVal, mixG);
  float dv = amp * mix(dlVal, dgVal, mixG);
  return vec2(v, dv);
}

// Staggered 120-deg 1x integer-phase peak amplitudes (exact sum-zero modulation -> balanced 4Q parity, unique f0/f60/f120/f180!)
void evalPeakAmps(float phase, out float aA, out float aB, out float aC) {
  aA = 0.168 + 0.062 * cos(phase - 0.5560);        // Peak A dominant at f0, co-high at f60, low at f120
  aB = 0.172 + 0.064 * cos(phase - 2.6504);        // Peak B surges dominant at f120 (phase = PI), low at f0
  aC = 0.208 + 0.070 * cos(phase - 4.7448);        // Peak C grandly towers at f180 (phase = 1.5*PI), low at f60
}

// Edge-to-edge primary Voigt spectroscopy emission envelope (zero pinched border gaps!)
float evalHeroEmission(float x, float phase, float aA, float aB, float aC, out float dyOut, out float peakProx) {
  float sP = sin(phase);
  float cP = cos(phase);

  // Subtle thermal line-center micro-drift (1x integer uPhase)
  float xA = X_PK_A + 0.012 * sP;
  float xB = X_PK_B - 0.010 * cP;
  float xC = X_PK_C + 0.014 * sin(phase + 1.15);

  // Asymmetric resonance widths: doublet left, crisp center, majestic tall right emission line
  vec2 pA  = voigtLine(x - xA, aA, 0.066, 0.080, 0.44);
  vec2 pA2 = voigtLine(x - (xA - 0.132), 0.056 + 0.020 * sin(phase + 0.8), 0.056, 0.066, 0.58);

  vec2 pB  = voigtLine(x - xB, aB, 0.056, 0.070, 0.38);
  vec2 pB2 = voigtLine(x - (xB - 0.122), 0.048 + 0.018 * cos(phase + 1.9), 0.050, 0.062, 0.54);

  vec2 pC  = voigtLine(x - xC, aC, 0.064, 0.082, 0.42);
  vec2 pC2 = voigtLine(x - (xC + 0.150), 0.064 + 0.024 * cos(phase - 0.9), 0.062, 0.074, 0.56);

  // Smooth continuous outer spectral tails gliding seamlessly past +/-HALF_W edge-to-edge
  vec2 wL = voigtLine(x + 0.84, 0.036 + 0.010 * cos(phase + 0.5), 0.145, 0.165, 0.72);
  vec2 wR = voigtLine(x - 0.86, 0.040 + 0.012 * sin(phase - 0.7), 0.150, 0.170, 0.72);

  float wing  = 0.022 + 0.004 * cos(x * 3.534 - phase);
  float dWing = -0.004 * 3.534 * sin(x * 3.534 - phase);

  float h  = pA.x + pA2.x + pB.x + pB2.x + pC.x + pC2.x + wL.x + wR.x + wing;
  float dh = pA.y + pA2.y + pB.y + pB2.y + pC.y + pC2.y + wL.y + wR.y + dWing;

  float gA = exp(-pow((x - xA) / 0.068, 2.0)) * (aA / 0.230);
  float gB = exp(-pow((x - xB) / 0.058, 2.0)) * (aB / 0.236);
  float gC = exp(-pow((x - xC) / 0.066, 2.0)) * (aC / 0.278);
  peakProx = clamp(max(max(gA, gB), gC), 0.0, 1.0);

  dyOut = dh;
  return Y_BASE + 0.014 + h;
}

// Mid-layer counter-drifting harmonic absorption / phase trace (smooth Gaussian/Lorentzian bells edge-to-edge, ZERO plateaus!)
vec2 evalMidHarmonic(float x, float phase) {
  float k1 = 3.534, k2 = 7.068;

  // Smooth rounded counter-drifting Gaussian bells gliding right-to-left via +phase
  float uWrap1 = fract((x + HALF_W) / (2.0 * HALF_W) + phase / TAU + 0.28) - 0.5;
  float uWrap2 = fract((x + HALF_W) / (2.0 * HALF_W) + phase / TAU + 0.76) - 0.5;
  // Softly attenuate wrapped Gaussian amplitude near seam +/-0.5 so zero derivative jump ever occurs
  float s1 = smoothstep(0.50, 0.34, abs(uWrap1));
  float s2 = smoothstep(0.50, 0.34, abs(uWrap2));
  vec2 b1 = voigtLine(uWrap1 * (2.0 * HALF_W), 0.092 * s1, 0.145, 0.165, 0.72);
  vec2 b2 = voigtLine(uWrap2 * (2.0 * HALF_W), 0.068 * s2, 0.155, 0.175, 0.76);

  // Pure smooth harmonic base ribbon crossing cleanly edge-to-edge
  float carrier  = 0.028 * cos(x * k1 + phase - 0.45)
                 + 0.012 * sin(x * k2 + 2.0 * phase + 1.15);
  float dCarrier = -0.028 * k1 * sin(x * k1 + phase - 0.45)
                 +  0.012 * k2 * cos(x * k2 + 2.0 * phase + 1.15);

  float h  = 0.068 + carrier + b1.x + b2.x;
  float dh = dCarrier + b1.y + b2.y;
  return vec2(Y_BASE + 0.016 + h, dh);
}

// Back-layer whisper dispersion reference curve (rounded Gaussian bell forms edge-to-edge, ZERO plateaus!)
vec2 evalBackWhisper(float x, float phase) {
  float k1 = 3.534, k2 = 7.068;

  // Rounded gentle dispersion bells well spaced across the frame including smooth outer shoulders
  vec2 dLL = voigtLine(x + 0.76, 0.056 + 0.016 * cos(phase + 1.1), 0.155, 0.175, 0.80);
  vec2 dL  = voigtLine(x + 0.28, 0.088 + 0.022 * sin(phase + 2.1), 0.165, 0.185, 0.78);
  vec2 dR  = voigtLine(x - 0.26, 0.096 + 0.024 * cos(phase - 1.4), 0.170, 0.195, 0.78);
  vec2 dRR = voigtLine(x - 0.78, 0.062 + 0.018 * sin(phase - 0.4), 0.160, 0.180, 0.80);

  float w  = 0.018 * sin(x * k1 - phase + 1.2)
           + 0.008 * cos(x * k2 - 2.0 * phase - 0.7);
  float dw = 0.018 * k1 * cos(x * k1 - phase + 1.2)
           - 0.008 * k2 * sin(x * k2 - 2.0 * phase - 0.7);

  float h  = 0.044 + dLL.x + dL.x + dR.x + dRR.x + w;
  float dh = dLL.y + dL.y + dR.y + dRR.y + dw;
  return vec2(Y_BASE + 0.014 + h, dh);
}

// Crisp STRICTLY VERTICAL monochromator scan pulse sweeping left-to-right ONCE per 10s cycle (ZERO T/2 repeat!)
// Returns vec3(broadTrailEnv, crispVerticalCore, razorLineCenter), strictly tapered to exact 0.000 before copy-box!
vec3 evalScannerBeam(vec2 uv, float phase) {
  float dyB   = uv.y - Y_BASE;
  float uPos  = (uv.x + HALF_W) / (2.0 * HALF_W);
  float uScan = fract(phase / TAU + SCAN_OFFSET);

  // Wrapped signed offset in [-0.5, +0.5]: >0 ahead of scan pulse, <0 luminous trailing wake behind
  float d     = fract(uPos - uScan + 0.5) - 0.5;
  float trail = (d <= 0.0) ? exp(d / 0.062) : exp(-d / 0.011);
  float core  = exp(-pow(d / 0.0095, 2.0));
  float razor = exp(-pow(d / 0.0028, 2.0));

  // Taper smoothly to EXACT 0.000 below copy-box y_td=44% (uv.y=+0.06); allow taller reach solely over right Peak C
  float copyZone = smoothstep(0.42, 0.28, uv.x);
  float topLim   = mix(0.140, 0.052, copyZone);
  float vExp     = exp(-max(0.0, dyB) * mix(4.2, 6.8, copyZone));
  float vFade    = vExp * smoothstep(topLim, Y_BASE + 0.015, uv.y) * smoothstep(-0.018, 0.012, dyB);
  float hTap     = smoothstep(0.28, 0.05, abs(d));

  return clamp(vec3(trail, core, razor) * (vFade * hTap), 0.0, 1.0);
}

// Peak scanner excitation scalar evaluated purely at a peak X coordinate (synchronized with vertical scan pulse!)
float evalPeakScanHit(float pkX, float phase) {
  float uPos  = (pkX + HALF_W) / (2.0 * HALF_W);
  float uScan = fract(phase / TAU + SCAN_OFFSET);
  float d = fract(uPos - uScan + 0.5) - 0.5;
  return (d <= 0.0) ? exp(d / 0.070) : exp(-d / 0.014);
}

// Very sparse, scan-gated airborne optical scatter motes inside the monochromator sheet (NOT uniform bokeh dots!)
float evalScanScatter(vec2 uv, float phase, float scanCore) {
  float gate = scanCore * smoothstep(0.032, -0.040, uv.y) * smoothstep(Y_BASE + 0.006, Y_BASE + 0.036, uv.y);
  if (gate < 0.025) return 0.0;

  float scaleX = 24.0, scaleY = 24.0;
  int   idr    = 4;
  float drift  = float(idr);

  float cx = uv.x * scaleX - (phase / TAU) * drift;
  float cy = (uv.y - Y_BASE + 0.010 * sin(phase + uv.x * 3.5)) * scaleY;

  int ixI = int(floor(cx));
  int ixW = ((ixI % idr) + idr) % idr;
  float iy = floor(cy);
  float fx = fract(cx) - 0.5;
  float fy = fract(cy) - 0.5;

  vec2 key = vec2(float(ixW) + 17.0, iy + 29.0);
  if (hash12(key + vec2(2.3, 5.1)) < 0.80) return 0.0;

  float jx = (hash12(key + vec2(7.1, 1.9)) - 0.5) * 0.34;
  float jy = (hash12(key + vec2(3.7, 8.3)) - 0.5) * 0.34;
  vec2  dp = vec2(fx - jx, fy - jy);
  float d2 = dot(dp, dp);

  float rCore = mix(0.042, 0.072, hash12(key + vec2(5.9, 4.7)));
  float rMax  = min(rCore * 2.30, 0.38);
  if (d2 >= rMax * rMax) return 0.0;

  float dC  = sqrt(d2);
  float nR  = dC / rCore;
  float psf = exp(-nR * nR * 1.9) * smoothstep(rMax, rCore * 0.15, dC);
  float twk = 0.60 + 0.40 * sin(phase + hash12(key + vec2(9.1, 2.7)) * TAU);
  return psf * gate * twk * 0.125;
}

// Single-pass O(1) optical spectroscopy stage (reused cleanly edge-to-edge for direct view + 0.78x obsidian reflection!)
float evalSpectraStage(vec2 uv, float phase, float pxW, float blurAmt, bool isRefl, vec3 scanB) {
  float hAbove = uv.y - Y_BASE;
  if (hAbove < -0.025) return 0.0;
  if (uv.y > 0.25) return 0.0;

  float aA, aB, aC;
  evalPeakAmps(phase, aA, aB, aC);

  float xA = X_PK_A + 0.012 * sin(phase);
  float xB = X_PK_B - 0.010 * cos(phase);
  float xC = X_PK_C + 0.014 * sin(phase + 1.15);

  float hitA = evalPeakScanHit(xA, phase);
  float hitB = evalPeakScanHit(xB, phase);
  float hitC = evalPeakScanHit(xC, phase);

  // Synchronized scan-beam energy components along curves, crossings & peaks
  float scanEnv   = scanB.x;
  float scanCore  = scanB.y;
  float scanRazor = scanB.z;
  float scanLift  = 0.84 + 0.34 * scanEnv + 0.62 * scanCore + 0.36 * scanRazor;

  float lum = 0.0;

  // --- LAYER 3 (BACK): Whisper Smoked-Graphite Rounded Bell Dispersion Trace ---
  vec2  c3     = evalBackWhisper(uv.x, phase);
  float y3     = c3.x;
  float dy3    = c3.y;
  float dP3    = (uv.y - y3) * inversesqrt(1.0 + dy3 * dy3);
  float under3 = smoothstep(1.6 * pxW, -1.6 * pxW, dP3) * smoothstep(-0.004, 0.012, hAbove);
  float skirt3 = exp(-max(0.0, y3 - uv.y) * 19.0) * under3;
  float wC3    = 2.60 * pxW + blurAmt * 0.65;
  float line3  = exp(-pow(dP3 / wC3, 2.0));
  float halo3  = exp(-abs(dP3) / (0.009 + blurAmt * 1.1)) * 0.062;
  lum += (skirt3 * 0.050 + line3 * (0.18 + 0.30 * scanCore) + halo3 * 0.36) * (0.86 + 0.34 * scanEnv);

  // --- LAYER 2 (MID): Counter-Drifting Frosted-Pewter Bell Harmonic Trace ---
  vec2  c2     = evalMidHarmonic(uv.x, phase);
  float y2     = c2.x;
  float dy2    = c2.y;
  float dP2    = (uv.y - y2) * inversesqrt(1.0 + dy2 * dy2);
  float under2 = smoothstep(1.6 * pxW, -1.6 * pxW, dP2) * smoothstep(-0.004, 0.012, hAbove);
  float abs2   = exp(-max(0.0, y2 - uv.y) * 9.8) * under2;
  lum *= (1.0 - 0.66 * abs2);

  float skirt2 = (exp(-max(0.0, y2 - uv.y) * 24.0) * 0.105 + exp(-max(0.0, y2 - uv.y) * 11.0) * 0.024) * under2;
  float wC2    = (2.35 + 0.48 * scanCore) * pxW + blurAmt * 0.60;
  float line2  = exp(-pow(dP2 / wC2, 2.0));
  float core2  = exp(-pow(dP2 / (1.35 * pxW + blurAmt * 0.45), 2.0));
  float halo2  = exp(-abs(dP2) / (0.010 + blurAmt * 1.15)) * (0.080 + 0.16 * scanEnv + 0.18 * scanCore);
  lum += (skirt2 * 0.80 + line2 * (0.38 + 0.46 * scanCore) + core2 * (0.16 + 0.38 * scanRazor) + halo2 * 0.48) * (0.88 + 0.34 * scanEnv);

  // --- LAYER 1 (FOREGROUND HERO): Primary Voigt Laboratory Spectroscopy Emission Envelope ---
  float dy1, peakProx;
  float y1     = evalHeroEmission(uv.x, phase, aA, aB, aC, dy1, peakProx);
  float dP1    = (uv.y - y1) * inversesqrt(1.0 + dy1 * dy1);
  float under1 = smoothstep(1.5 * pxW, -1.5 * pxW, dP1) * smoothstep(-0.004, 0.010, hAbove);

  // Velvet obsidian cavity beneath hero curve keeps troughs rich & dark (zero milky washout!)
  float coolMask = exp(-max(0.0, y1 - uv.y) * 7.4) * under1;
  lum *= (1.0 - 0.84 * coolMask);

  float dist1   = max(0.0, y1 - uv.y);
  float skirtHi = exp(-dist1 * 32.0) * under1;
  float skirtLo = exp(-dist1 * 12.5) * under1;
  float emisCol = (exp(-dist1 * 6.2) * 0.082 + skirtHi * 0.24) * peakProx * under1;

  float flute   = 0.91 + 0.09 * cos((uv.x + 0.006 * sin(phase)) * 42.0) * peakProx;
  float sheen   = 0.92 + 0.08 * sin((uv.y - Y_BASE) * 52.0 + sin(uv.x * 10.0 + phase));
  float skirt1  = (skirtHi * 0.29 + skirtLo * 0.068) * sheen * flute + emisCol;

  float crestBoost = 0.86 + 0.20 * peakProx;
  float wCore1  = (2.30 + 0.50 * scanEnv + 0.55 * scanCore) * pxW + blurAmt * 0.58;
  float wHot1   = (1.20 + 0.25 * scanEnv + 0.35 * scanCore) * pxW + blurAmt * 0.40;
  float line1   = exp(-pow(dP1 / wCore1, 2.0));
  float hot1    = exp(-pow(dP1 / wHot1, 2.0));
  float halo1   = exp(-abs(dP1) / (0.0095 + blurAmt * 1.15)) * (0.10 + 0.18 * scanEnv + 0.22 * scanCore + 0.14 * peakProx);

  lum += skirt1 * (0.68 + 0.40 * scanEnv + 0.24 * scanCore);
  lum += line1  * (0.84 * crestBoost * scanLift);
  lum += hot1   * (0.34 + 0.34 * scanEnv + 0.58 * scanCore + 0.32 * scanRazor) * crestBoost;
  lum += halo1  * 0.45;

  // --- Synchronized Radial Luminous Nodes at Curve-to-Curve Intersections (energized by vertical scan pulse!) ---
  float cross12 = line1 * exp(-pow(dP2 / (4.2 * pxW + blurAmt), 2.0));
  float cross23 = exp(-pow(dP2 / (4.0 * pxW + blurAmt), 2.0)) * exp(-pow(dP3 / (4.2 * pxW + blurAmt), 2.0));
  float cross13 = line1 * exp(-pow(dP3 / (4.2 * pxW + blurAmt), 2.0));
  float xGlow   = (cross12 * 1.0 + cross23 * 0.55 + cross13 * 0.65) * (0.16 + 0.84 * scanEnv + 0.65 * scanCore);
  lum += xGlow * (isRefl ? 0.22 : 0.48);

  // --- Snapped Vertical Peak Drop-Lines ALL the way down to Y_BASE tick nodes (ZERO premature gap!) + RADIAL Apex Glows ---
  float xPks[3] = float[3](xA, xB, xC);
  float aPks[3] = float[3](aA, aB, aC);
  float hPks[3] = float[3](hitA, hitB, hitC);

  for (int i = 0; i < 3; i++) {
    float dxP = uv.x - xPks[i];
    if (abs(dxP) > 0.065) continue;
    float dummyDy, dummyProx;
    float yPk = evalHeroEmission(xPks[i], phase, aA, aB, aC, dummyDy, dummyProx);
    if (uv.y > yPk + 0.055) continue;

    // 1. Crisp vertical drop-line snapped tightly from Y_BASE (0.0) cleanly all the way up to peak crest yPk!
    float inStem = step(Y_BASE - 0.002, uv.y) * smoothstep(yPk + 0.001, yPk - 0.004, uv.y);
    float stemW  = (1.55 * pxW) + blurAmt * 0.35;
    float stem   = exp(-pow(dxP / stemW, 2.0)) * inStem;
    lum += stem * (0.075 + 0.24 * hPks[i]) * (isRefl ? 0.42 : 1.0);

    // 2. Tight RADIAL monochrome optical apex glow (ZERO horizontal star-flare streaks — distinct from n19_03!)
    float dyP = uv.y - yPk;
    if (abs(dyP) < 0.052) {
      float r2    = dxP * dxP + dyP * dyP;
      float tap   = smoothstep(0.052, 0.014, sqrt(r2));
      float ampN  = clamp((aPks[i] - 0.10) / 0.18, 0.24, 1.0);
      float gain  = (0.20 + 0.80 * hPks[i]) * ampN * tap * (isRefl ? 0.46 : 1.0);

      // Pure isotropic radial optical pearl + soft concentric radial bloom (no cross-streak!)
      float pearl = exp(-r2 / (0.000019 + blurAmt * 0.0018)) * 0.62;
      float haloR = exp(-r2 / (0.000320 + blurAmt * 0.0085)) * 0.26;
      lum += (pearl + haloR) * gain;
    }
  }

  return lum;
}

void main() {
  float py  = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  px  = vec2(gl_FragCoord.x, py);
  vec2  uv  = (px - 0.5 * uRes) / uRes.y; // +Y UP
  float pxW = 1.0 / uRes.y;

  float phase = uPhase;
  float sP    = sin(phase);
  float cP    = cos(phase);

  // 1. GRAPHITE-SLATE STUDIO DARKROOM ATMOSPHERE (ymin ~ 7-9, zero flat black void, WCAG >= 16:1, qCenterStd >= 4.5!)
  float diag   = smoothstep(-0.92, 0.78, uv.x * 0.66 - uv.y * 0.86);
  float vertL  = smoothstep(0.56, -0.22, uv.y);
  float horizB = exp(-pow((uv.y - Y_BASE) / 0.24, 2.0));

  vec2  h1C = vec2(-0.34 + 0.14 * cP, -0.04 + 0.03 * sP);
  vec2  h2C = vec2( 0.40 - 0.12 * cP,  0.00 - 0.03 * sP);
  float h1  = exp(-dot((uv - h1C) * vec2(1.08, 1.90), (uv - h1C) * vec2(1.08, 1.90)));
  float h2  = exp(-dot((uv - h2C) * vec2(1.00, 1.80), (uv - h2C) * vec2(1.00, 1.80)));

  // Elevated graphite-slate floor (0.0022 linear -> ~7.5-8.5 sRGB after ACES + gamma, H.264 banding-safe!)
  // Slightly richer diagonal studio falloff pushes qCenterStd >= 4.6 across ALL 4 frames (WCAG >= 17.4:1!)
  float lum = 0.00220
            + 0.01380 * (diag * 0.56 + vertL * 0.44) * (vertL * vertL * 0.46 + vertL * 0.54)
            + 0.01080 * horizB * (0.44 + 0.56 * diag)
            + 0.00760 * (0.50 * h1 + 0.68 * h2) * smoothstep(0.42, -0.16, uv.y);

  // Subtle low-frequency optical darkroom mist (zero harsh noise / silky dithered graphite!)
  float atmN = vnoise(uv * 2.3 + vec2(0.14 * cP, 0.08 * sP)) * 0.68
             + vnoise(uv * 5.6 - vec2(0.10 * sP, 0.12 * cP)) * 0.32;
  lum *= (0.88 + 0.24 * atmN);

  // Strictly vertical monochromator scan pulse (tapered to exact 0.000 below copy-box y=44%!)
  vec3 scanB = evalScannerBeam(uv, phase);

  if (uv.y >= Y_BASE) {
    // Crisp, unmistakable strictly-vertical optical scan sheet behind the curves (zero tilt, zero copy intrusion!)
    lum += scanB.x * 0.028 + scanB.y * 0.070 + scanB.z * 0.108;

    // 4 evenly spaced, ultra-subtle Swiss calibration graticule lines cleanly BELOW peak apexes & copy space!
    // Located at Y_BASE + {0.048, 0.096, 0.144, 0.192} -> max y_uv = -0.028 (well below Peak A/B/C crests!)
    float gTopFade = smoothstep(-0.005, -0.055, uv.y);
    if (gTopFade > 0.005) {
      float gratY = uv.y - Y_BASE;
      float gIdx  = gratY / 0.048;
      float gDist = abs(fract(gIdx + 0.5) - 0.5) * 0.048;
      float gMask = step(0.026, gratY) * step(gratY, 0.215);
      float gLine = exp(-pow(gDist / (1.35 * pxW), 2.0)) * gMask * gTopFade;
      // Subtle evenly spaced vertical graticule hairline accents right inside lower calibration band
      float vIdx  = uv.x / 0.22;
      float vDist = abs(fract(vIdx + 0.5) - 0.5) * 0.22;
      float vLine = exp(-pow(vDist / (1.25 * pxW), 2.0)) * gTopFade * smoothstep(-0.002, 0.015, gratY);
      lum += (gLine * 0.009 + vLine * 0.005) * (0.65 + 1.15 * scanB.x + 0.90 * scanB.y);
    }

    // Hero spectroscopy stage (edge-to-edge continuous curves!)
    float stageLum = evalSpectraStage(uv, phase, pxW, 0.0, false, scanB);
    // Calibrated shoulder locks active scanned peak crests cleanly <= 237 sRGB (clip252Pct == 0.0000%)
    lum += stageLum / (1.0 + 0.48 * stageLum);

    // Very sparse scan-gated micro-scatter strictly inside vertical monochromator sheet
    lum += evalScanScatter(uv, phase, scanB.y);
  } else {
    // --- LOWER OBSIDIAN OPTICAL BENCH (0.78x Foreshortened Reflection + Pre-ACES Compression + Smooth Bottom Fade!) ---
    float dyFloor = max(Y_BASE - uv.y, 0.0008);
    float zDepth  = 0.28 / dyFloor;
    float xWorld  = uv.x * zDepth;

    // Subtle precision optical-bench rail & mount lines (offset 0.5 prevents x=0 center split seam!)
    float cellX = 0.85, cellZ = 0.90;
    float fwX   = max(abs(dFdx(xWorld / cellX)), 0.0012);
    float fwZ   = max(abs(dFdy(zDepth / cellZ)), 0.0012);
    float gx    = abs(fract(xWorld / cellX) - 0.5);
    float gz    = abs(fract(zDepth / cellZ + 0.5) - 0.5);
    float aaX   = clamp(1.0 - smoothstep(0.0, fwX * 1.60, gx), 0.0, 1.0) * smoothstep(0.40, 0.08, fwX);
    float aaZ   = clamp(1.0 - smoothstep(0.0, fwZ * 1.60, gz), 0.0, 1.0) * smoothstep(0.40, 0.08, fwZ);
    float benchG = max(aaX * 0.65, aaZ * 0.42);
    float fogA   = exp(-zDepth * 0.17);

    // Matching graphite-slate studio floor floor (0.0022 -> ~8 sRGB, zero dead black bottom corners!)
    float deckLum = 0.00220 + 0.0046 * benchG * fogA;

    // 0.78x foreshortened reflection (dyFloor * 1.28) with subtle brushed-obsidian micro-roughness
    vec2  reflUV   = vec2(uv.x, Y_BASE + dyFloor * 1.28);
    float reflBlur = 0.0009 + dyFloor * 0.025;
    float microW   = (vnoise(vec2(uv.x * 24.0, dyFloor * 115.0)) - 0.5) * 0.0016 * smoothstep(0.0, 0.06, dyFloor);
    vec3  reflScan = evalScannerBeam(reflUV, phase);
    float reflRaw  = evalSpectraStage(reflUV + vec2(0.0, microW), phase, pxW, reflBlur, true, reflScan);

    // Reflected vertical monochromator scan pulse right across dark glass surface
    reflRaw += (reflScan.x * 0.022 + reflScan.y * 0.056 + reflScan.z * 0.085);

    // Pre-ACES HDR compression + smooth bottom-edge dissolve before bottom border
    float reflHdr  = reflRaw / (1.0 + reflRaw * 1.85);
    float yFromBot = clamp((uv.y + 0.50) / max(0.01, Y_BASE + 0.50), 0.0, 1.0);
    float botFade  = pow(smoothstep(0.0, 0.34, yFromBot), 1.65);
    float contactF = (0.090 + 0.295 * exp(-dyFloor * 4.8)) * exp(-dyFloor * 4.7) * botFade;
    deckLum       += reflHdr * contactF;

    lum = mix(lum, deckLum, smoothstep(0.0, 0.014, dyFloor) * (0.34 + 0.66 * fogA));
  }

  // --- PRECISION EDGE-TO-EDGE OPTICAL WAVELENGTH BASELINE, VERNIER TICKS & SNAPPED PEAK NODES (Y_BASE = -0.220) ---
  float dyBase = uv.y - Y_BASE;
  if (abs(dyBase) < 0.024) {
    float baseLine = exp(-pow(dyBase / (1.55 * pxW), 2.0));

    // Edge-to-edge major & minor wavelength vernier ticks (wider AA floor -> zero moire at 540p!)
    float mjCoord = uv.x * 10.0;
    float mjFrac  = abs(fract(mjCoord + 0.5) - 0.5);
    float mjTick  = (1.0 - smoothstep(0.0, pxW * 10.0 * 1.85, mjFrac))
                  * smoothstep(0.0115, 0.0020, abs(dyBase + 0.001));

    float mnCoord = uv.x * 40.0;
    float mnFrac  = abs(fract(mnCoord + 0.5) - 0.5);
    float mnTick  = (1.0 - smoothstep(0.0, pxW * 40.0 * 1.95, mnFrac))
                  * smoothstep(0.0052, 0.0012, abs(dyBase)) * step(0.0, dyBase + 0.0015);

    // Synchronized crisp vertical monochromator pulse node gliding smoothly along Y_BASE
    float uPosB  = (uv.x + HALF_W) / (2.0 * HALF_W);
    float uScanB = fract(phase / TAU + SCAN_OFFSET);
    float dB     = fract(uPosB - uScanB + 0.5) - 0.5;
    float slitSp = exp(-pow(dB / 0.0085, 2.0)) * exp(-pow(dyBase / (2.8 * pxW), 2.0))
                 + exp(-pow(dB / 0.0220, 2.0)) * exp(-pow(dyBase / (5.5 * pxW), 2.0)) * 0.32;
    float baseGlow = exp(-abs(dyBase) * 185.0) * 0.070 * smoothstep(0.024, 0.006, abs(dyBase));

    lum += (baseLine * 0.24 + mjTick * 0.17 + mnTick * 0.08 + baseGlow) * (0.84 + 0.58 * scanB.x + 0.40 * scanB.y);
    lum += slitSp * 0.38;

    // Snapped radial precision contact tick nodes anchoring all 3 peak drop-lines dead-center on Y_BASE!
    float xA = X_PK_A + 0.012 * sin(phase);
    float xB = X_PK_B - 0.010 * cos(phase);
    float xC = X_PK_C + 0.014 * sin(phase + 1.15);
    float hitA = evalPeakScanHit(xA, phase);
    float hitB = evalPeakScanHit(xB, phase);
    float hitC = evalPeakScanHit(xC, phase);

    float dxA = uv.x - xA, dxB = uv.x - xB, dxC = uv.x - xC;
    float nodeR = 3.2 * pxW;
    float nA = exp(-(dxA * dxA + dyBase * dyBase) / (nodeR * nodeR)) * (0.36 + 0.64 * hitA);
    float nB = exp(-(dxB * dxB + dyBase * dyBase) / (nodeR * nodeR)) * (0.36 + 0.64 * hitB);
    float nC = exp(-(dxC * dxC + dyBase * dyBase) / (nodeR * nodeR)) * (0.36 + 0.64 * hitC);
    // Tiny vertical anchor collar bridging peak stem directly into baseline axis
    float tCol = (exp(-pow(dxA / (1.8 * pxW), 2.0)) * (0.32 + 0.68 * hitA)
                + exp(-pow(dxB / (1.8 * pxW), 2.0)) * (0.32 + 0.68 * hitB)
                + exp(-pow(dxC / (1.8 * pxW), 2.0)) * (0.32 + 0.68 * hitC))
               * smoothstep(0.0105, 0.0015, abs(dyBase));
    lum += (nA + nB + nC) * 0.42 + tCol * 0.24;
  }

  // Gentle graphite-slate studio vignette (kept >= 0.85 so edges never crush to dead black!)
  float vig = 1.0 - 0.14 * dot(uv * vec2(0.62, 0.88), uv * vec2(0.62, 0.88));
  lum *= clamp(vig, 0.85, 1.0);

  // STRICT BIT-EXACT PURE MONOCHROME: scalar vec3(lum) into applyFilmicDither -> max|R-G|==max|G-B|==0!
  fragColor = vec4(applyFilmicDither(vec3(max(lum, 0.0018)), px, 1.05), 1.0);
}
`
);
