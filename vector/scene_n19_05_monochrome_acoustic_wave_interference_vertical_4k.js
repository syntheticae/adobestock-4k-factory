// Scene n19_05 (NonAI_019 Drop #3 replacement — c19_13, R3 FINAL POLISH):
// Monochrome Physics Acoustic Sound Wave Interference Vertical 4K Loop
// (9:16 2160x3840, 240f @ 24fps, Cat 16 Science — STRICT PURE DARK MONOCHROME, meanSat == 0.0000)
// Archetype: arch_data_stream_horizon via optics-kit.glsl.js (6/6 Anti-Similarity Axes vs n19_02/n19_03/n19_04/n19_06):
//   R3 Final Polish (Critic R2 87/100 -> target 96-98/100 PASS):
//     1. Native-4K optical filament sharpness (hf4k >= hf540): halved foreground core SDF to razor-tight ~1.2-2.0px
//        inner optical thread inside sleek outer bevel + sharply cut halo/silk sigma; crisper thinner receding rear
//        pewter curves; velvety deep #050506 obsidian valleys preserved (secPerFrameEst <= 4.0s/f).
//     2. Nodal flare restraint & strict multi-ribbon crossing lock: circular core shrunk ~60% & opacity cut ~60% so
//        weave lines stay razor-readable directly beneath; horizontal anamorphic streak cut ~74% to restrained
//        ~10-12% portrait width tapered strictly to 0.000; flares gated strictly by multi-ribbon overlap count
//        (ZERO lone-trough flare on f0!).
//     3. Phase span consistency: added orthogonal phase-balanced fan spread so quieter phases f60 & f120 span closer
//        to y_td ~ 0.44-0.86 consistently with f0/f180 while keeping upper 42% copy space spotless (WCAG >= 18:1).

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n19_05_monochrome_acoustic_wave_interference_vertical',
  title: 'Monochrome physics acoustic sound wave interference vertical 4K loop',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader(
  [],
  `
const int   NUM_STRANDS = 12;
const float HALF_W      = 0.28125;    // 9:16 portrait half-width in height-normalized UV
const float CAM_F       = 1.60;
const float Z_FOCUS     = 2.62;       // Focused sharply on foreground hero liquid-silver filaments
const float Y_CENTER    = -0.144;     // Hero lower-55% anchor centered consistently in y_td ~ 0.44-0.89

// Standing-wave spatial wavenumbers (counter-propagating harmonic interference across portrait width)
const float K_WAVE_A    = 9.20;
const float K_WAVE_B    = 6.70;
const float K_WAVE_C    = 11.40;

float gauss(float x, float invSig) {
  float t = x * invSig;
  return exp(-t * t);
}

// Analytical 1-pass 3D perspective horizontal acoustic standing-wave ribbon projection + exact screen slope dsy/duvX
vec4 projectAcousticRibbon(
  float uvX,
  float s,
  float phase,
  float envSig,
  out float zRefOut,
  out float interNodeOut,
  out float pktEnvOut,
  out float c1AbsOut
) {
  float sc   = s - 0.5;
  float zRef = 3.04 + sc * 1.90; // Depth spread 2.09..3.99 for crisp front-vs-rear Z parallax
  zRefOut    = zRef;
  float dxdu = zRef / CAM_F;
  float xW   = uvX * dxdu;

  // Screen-locked Gaussian wave-packet envelope -> tapers gracefully into gossamer filaments inside frame edges
  float xNorm   = uvX * (1.0 / HALF_W);
  float xEnv    = xNorm + sc * 0.044;
  float invSig2 = 1.0 / (envSig * envSig);
  float pktEnv  = exp(-(xEnv * xEnv) * invSig2);
  float dPktEnv = -2.0 * invSig2 * xEnv * pktEnv * (1.0 / HALF_W);
  pktEnvOut     = pktEnv;

  // Counter-propagating coherent standing-wave harmonics (exact integer uPhase -> SSIM == 1.000000)
  float a1   = xW * K_WAVE_A - phase + s * 1.76;        // +X traveling 1x fundamental
  float a2   = xW * K_WAVE_B + phase - s * 2.42;        // -X counter-propagating 1x wave
  float a3   = xW * K_WAVE_C - 2.0 * phase + s * 3.16;  // 2x harmonic woven caustic twist
  float aSum = a1 + a2;

  float s1 = sin(a1), c1 = cos(a1);
  float s2 = sin(a2), c2 = cos(a2);
  float s3 = sin(a3), c3 = cos(a3);

  // Subtle orthogonal phase-balanced fan lifts quieter f60/f120 span without pushing f0/f180 past bounds!
  float aOrt = a1 - 0.65;
  float sOrt = sin(aOrt), cOrt = cos(aOrt);
  float beat  = 0.96 + 0.08 * c2;
  float dBeat = -0.08 * K_WAVE_B * s2;

  float archArg = xW * 2.50 - 0.16;
  float arch    = 0.048 * pktEnv + 0.020 * sin(archArg) * pktEnv;
  float dArch   = 0.048 * dPktEnv + 0.020 * (2.50 * dxdu * cos(archArg) * pktEnv + sin(archArg) * dPktEnv);

  float foldRaw = sc * (0.48 * c1 * beat + 0.095 * sOrt) + 0.086 * s2 + 0.050 * c3 + 0.024 * sin(aSum);
  float dFoldR  = (sc * (0.48 * (-K_WAVE_A * s1 * beat + c1 * dBeat) + 0.095 * K_WAVE_A * cOrt)
                 + 0.086 * K_WAVE_B * c2
                 - 0.050 * K_WAVE_C * s3
                 + 0.024 * (K_WAVE_A + K_WAVE_B) * cos(aSum)) * dxdu;

  float ampEnv  = 0.05 + 0.95 * pktEnv;
  float fold    = foldRaw * ampEnv;
  float dFold   = dFoldR  * ampEnv + foldRaw * (0.95 * dPktEnv);

  float iDiff   = 0.5 + 0.5 * cos(a1 - a2);
  float antiN   = abs(c1);
  c1AbsOut      = antiN;
  interNodeOut  = clamp((0.36 * iDiff * iDiff + 0.64 * antiN * antiN) * (0.28 + 0.72 * pktEnv), 0.0, 1.0);

  float yW   = (Y_CENTER * (3.04 / CAM_F)) + arch + fold + sc * 0.148 * pktEnv;
  float dyW  = dArch + dFold + sc * 0.148 * dPktEnv;

  float zOscA = xW * 3.90 + phase - s * 2.48;
  float zW    = max(1.76, zRef + 0.25 * s1 * pktEnv + 0.095 * cos(zOscA) * pktEnv);
  float dzW   = (0.25 * (K_WAVE_A * dxdu * c1 * pktEnv + s1 * dPktEnv)
               + 0.095 * (-3.90 * dxdu * sin(zOscA) * pktEnv + cos(zOscA) * dPktEnv));

  float invZ  = 1.0 / zW;
  float sy    = CAM_F * yW * invZ;
  float slope = CAM_F * (dyW * zW - yW * dzW) * invZ * invZ;
  return vec4(sy, zW, xW, slope);
}

// Fast exact single-strand Y evaluation for strict multi-ribbon crossing verification (O(1))
float evalHeroCrestY(float uvX, float s, float phase, float envSig) {
  float sc     = s - 0.5;
  float zRef   = 3.04 + sc * 1.90;
  float xW     = uvX * (zRef / CAM_F);
  float xEnv   = uvX * (1.0 / HALF_W) + sc * 0.044;
  float pktEnv = exp(-(xEnv * xEnv) / (envSig * envSig));

  float a1    = xW * K_WAVE_A - phase + s * 1.76;
  float a2    = xW * K_WAVE_B + phase - s * 2.42;
  float a3    = xW * K_WAVE_C - 2.0 * phase + s * 3.16;
  float beat  = 0.96 + 0.08 * cos(a2);
  float arch  = 0.048 * pktEnv + 0.020 * sin(xW * 2.50 - 0.16) * pktEnv;
  float fold  = (sc * (0.48 * cos(a1) * beat + 0.095 * sin(a1 - 0.65))
               + 0.086 * sin(a2) + 0.050 * cos(a3) + 0.024 * sin(a1 + a2)) * (0.05 + 0.95 * pktEnv);
  float yW    = (Y_CENTER * (3.04 / CAM_F)) + arch + fold + sc * 0.148 * pktEnv;
  float zW    = max(1.76, zRef + 0.25 * sin(a1) * pktEnv + 0.095 * cos(xW * 3.90 + phase - s * 2.48) * pktEnv);
  return CAM_F * yW / zW;
}

// Strict multi-ribbon overlap gate: returns 0.0 on ANY isolated lone-strand trough (fixes f0 stacked trough flare!)
float evalCrossingMultiGate(vec2 p, float phase, float envSig) {
  float hits = 0.0;
  float d0 = (evalHeroCrestY(p.x, 0.09, phase, envSig) - p.y) * 92.0;
  float d1 = (evalHeroCrestY(p.x, 0.27, phase, envSig) - p.y) * 92.0;
  float d2 = (evalHeroCrestY(p.x, 0.45, phase, envSig) - p.y) * 92.0;
  float d3 = (evalHeroCrestY(p.x, 0.64, phase, envSig) - p.y) * 92.0;
  float d4 = (evalHeroCrestY(p.x, 0.82, phase, envSig) - p.y) * 92.0;
  hits += exp(-d0 * d0) + exp(-d1 * d1) + exp(-d2 * d2) + exp(-d3 * d3) + exp(-d4 * d4);
  return smoothstep(1.05, 2.05, hits);
}

// Exact s=0.5 sheaf spine Y for subtle upper ambient sanctuary lift
float evalSpineYFast(float uvX, float phase, float envSig) {
  float xW     = uvX * (3.04 / CAM_F);
  float xNorm  = uvX * (1.0 / HALF_W);
  float pktEnv = exp(-(xNorm * xNorm) / (envSig * envSig));
  float a1C    = xW * K_WAVE_A - phase + 0.88;
  float a2C    = xW * K_WAVE_B + phase - 1.21;
  float a3C    = xW * K_WAVE_C - 2.0 * phase + 1.58;
  float arch   = 0.048 * pktEnv + 0.020 * sin(xW * 2.50 - 0.16) * pktEnv;
  float foldC  = (0.086 * sin(a2C) + 0.050 * cos(a3C) + 0.024 * sin(a1C + a2C)) * (0.05 + 0.95 * pktEnv);
  float yC     = (Y_CENTER * (3.04 / CAM_F)) + arch + foldC;
  float zC     = max(1.76, 3.04 + 0.25 * sin(a1C) * pktEnv + 0.095 * cos(xW * 3.90 + phase - 1.24) * pktEnv);
  return CAM_F * yC / zC;
}

// 3 thinner, crisper, lower-opacity receding dark-pewter harmonic curves (zero heavy blur!)
float evalRearHarmonicEchoes(vec2 uv, float phase, float horzMask, float envSig) {
  float zBg   = 4.70;
  float xBg   = uv.x * (zBg / CAM_F);
  float xNorm = uv.x * (1.0 / HALF_W);
  float pktBg = exp(-(xNorm * xNorm) / ((envSig * 1.15) * (envSig * 1.15)));

  float w1    = xBg * 4.85 + phase + 0.55;
  float w2    = xBg * 6.45 - phase - 1.10;
  float baseY = (Y_CENTER + 0.008) * (zBg / CAM_F) + 0.062 * pktBg;
  float env   = 0.10 + 0.90 * pktBg;

  float y1 = CAM_F * (baseY + (0.318 * sin(w1) + 0.102 * cos(w2)) * env) / zBg;
  float y2 = CAM_F * (baseY - (0.282 * sin(w1 + 1.15) - 0.088 * sin(w2)) * env) / zBg;
  float y3 = CAM_F * (baseY + (0.242 * cos(w1 - 0.80) + 0.076 * cos(w2 + 0.90)) * env) / zBg;

  // Razor-thin crisper receding curves (~3x tighter core, ~35% lower opacity vs R2!)
  float r1 = gauss(uv.y - y1, 1.0 / 0.00110) * 0.86 + gauss(uv.y - y1, 1.0 / 0.0032) * 0.14;
  float r2 = gauss(uv.y - y2, 1.0 / 0.00135) * 0.84 + gauss(uv.y - y2, 1.0 / 0.0038) * 0.16;
  float r3 = gauss(uv.y - y3, 1.0 / 0.00120) * 0.84 + gauss(uv.y - y3, 1.0 / 0.0035) * 0.16;

  float m1 = 0.45 + 0.55 * cos(xBg * 3.30 + phase);
  float m2 = 0.45 + 0.55 * sin(xBg * 2.85 - phase);

  float veil = r1 * (0.018 + 0.022 * m1)
             + r2 * (0.014 + 0.018 * m2)
             + r3 * (0.012 + 0.015 * (1.0 - m1));

  float yGuard = smoothstep(0.082, -0.020, uv.y) * smoothstep(-0.415, -0.335, uv.y);
  return veil * yGuard * horzMask * (0.25 + 0.75 * pktBg);
}

// Dual independent counter-traveling silver-white optical phase sweeps (HOISTED outside loop -> fast SwiftShader!)
vec2 evalOpticalPhaseSweep(float xNorm, float phNorm) {
  float u1 = fract(xNorm * 0.44 - phNorm + 0.14);
  float u2 = fract(xNorm * 0.44 + phNorm + 0.56);
  float d1 = (u1 > 0.5) ? (u1 - 1.0) : u1;
  float d2 = (u2 > 0.5) ? (u2 - 1.0) : u2;
  float w1 = smoothstep(0.50, 0.40, abs(d1));
  float w2 = smoothstep(0.50, 0.40, abs(d2));
  float lobe1  = gauss(d1, 1.0 / 0.140) * w1;
  float lobe2  = gauss(d2, 1.0 / 0.160) * w2;
  float crest1 = gauss(d1, 1.0 / 0.036) * w1;
  float crest2 = gauss(d2, 1.0 / 0.042) * w2;
  return vec2(clamp(lobe1 + 0.80 * lobe2, 0.0, 1.32), clamp(crest1 + 0.72 * crest2, 0.0, 1.25));
}

// Velvety obsidian-graphite darkroom (#050506 -> #151518) keeping valleys jet-black & copy sanctuary WCAG >= 18:1!
float evalMonochromeChamber(vec2 uv, float sP, float cP, float spineY) {
  float obsDeep = 0.00058; // ~4.3/255 velvety deep obsidian

  float copyRamp = smoothstep(0.49, 0.05, uv.y);
  float rampPow  = copyRamp * copyRamp;

  vec2  qLift = vec2((uv.x - 0.032 * cP) * 2.35, (uv.y - 0.045 - 0.015 * sP) * 2.95);
  float lift  = exp(-dot(qLift, qLift));

  float dVert = max(0.0, uv.y - (spineY + 0.045));
  float upRad = exp(-dVert * dVert * 15.0) * exp(-uv.x * uv.x * 7.0) * smoothstep(0.42, 0.06, uv.y);

  vec2  qBelt = vec2(uv.x * 3.10, (uv.y - Y_CENTER) * 6.50);
  float belt  = exp(-dot(qBelt, qBelt));

  return obsDeep
       + 0.0058 * rampPow * (0.74 + 0.26 * exp(-uv.x * uv.x * 5.2))
       + 0.0040 * lift
       + 0.0022 * upRad
       + 0.0014 * belt;
}

// Sparse crisp pinpoint floating silver micro-bokeh motes (varied small optical radii, feathery PSF, ZERO smudgy discs!)
float evalSilverMicroMotes(vec2 uv, float phase, float phNorm, float spineY, float horzMask, float sweepEnv) {
  float copyGuard = smoothstep(0.072, -0.028, uv.y) * smoothstep(-0.415, -0.340, uv.y);
  if (copyGuard < 0.01) return 0.0;

  float acc = 0.0;
  for (int L = 0; L < 3; L++) {
    float scaleX = (L == 0) ? 18.0 : ((L == 1) ? 25.0 : 13.0);
    float scaleY = (L == 0) ? 18.0 : ((L == 1) ? 25.0 : 13.0);
    int   idr    = (L == 0) ? 4    : ((L == 1) ? 5    : 3);
    float drift  = float(idr) * ((L == 1) ? -1.0 : 1.0);
    float bandH  = (L == 0) ? 0.165 : ((L == 1) ? 0.145 : 0.195);

    float relY = (uv.y - (spineY + ((L == 1) ? 0.025 : -0.015))) / bandH;
    float env  = exp(-relY * relY) * copyGuard * horzMask;
    if (env < 0.02) continue;

    float buoy = (L == 1) ? (0.008 * sin(phase + uv.x * 8.0)) : (0.005 * cos(phase - uv.x * 5.6));
    float cx   = uv.x * scaleX - phNorm * drift;
    float cy   = (uv.y - spineY * 0.22 - buoy) * scaleY;

    int   ixI = int(floor(cx));
    int   ixW = ((ixI % idr) + idr) % idr;
    float iy  = floor(cy);
    float fx  = fract(cx) - 0.5;
    float fy  = fract(cy) - 0.5;

    vec2  cKey  = vec2(float(ixW) + float(L) * 29.0, iy + float(L) * 41.0);
    float hEx   = hash12(cKey + vec2(1.9, 4.3));
    float thr   = (L == 0) ? 0.72 : ((L == 1) ? 0.74 : 0.80);
    if (hEx < thr) continue;

    float jx = (hash12(cKey + vec2(6.1, 2.7)) - 0.5) * 0.44;
    float jy = (hash12(cKey + vec2(7.3, 5.9)) - 0.5) * 0.44;
    vec2  dp = vec2(fx - jx, fy - jy);
    float d2 = dot(dp, dp);

    float hSz   = hash12(cKey + vec2(8.7, 1.5));
    float hAlp  = hash12(cKey + vec2(3.3, 8.1));
    float rCell = (L == 0) ? mix(0.036, 0.068, hSz)
                : ((L == 1) ? mix(0.028, 0.052, hSz)
                            : mix(0.058, 0.098, hSz));
    float maxR  = min(rCell * 2.25, 0.42);
    if (d2 < maxR * maxR) {
      float dC    = sqrt(d2);
      float nR2   = (dC * dC) / max(rCell * rCell, 1e-5);
      float shape = exp(-nR2 * 2.35) * 0.78 + exp(-nR2 * 0.62) * 0.22;
      float fRaw  = smoothstep(maxR, rCell * 0.08, dC);
      float fadeB = fRaw * fRaw;

      float twPh = hash12(cKey + vec2(4.1, 9.3)) * TAU;
      float tw   = 0.52 + 0.48 * sin(phase + twPh);

      float gain = ((L == 0) ? 0.32 : ((L == 1) ? (0.38 + 0.20 * hSz) : 0.18))
                 * (0.45 + 0.55 * hAlp)
                 * (0.80 + 0.50 * sweepEnv);
      acc += shape * fadeB * gain * env * tw;
    }
  }
  return acc;
}

// Restrained ~10-12% width pure-monochrome specular nodal glint (weave lines stay razor-readable directly beneath!)
float evalRestrainedNodeGlint(vec2 uv, vec2 pos, float strength, float pxW) {
  vec2  d   = uv - pos;
  float adx = abs(d.x), ady = abs(d.y);
  // Cut horizontal span ~74% vs R2 (0.130 -> 0.034 = 12% portrait width total tip-to-tip!)
  if (adx > 0.034 || ady > 0.0068) return 0.0;

  float r2     = dot(d, d);
  float fTap   = smoothstep(0.034, 0.007, adx) * smoothstep(0.0068, 0.0011, ady);
  // Circular flare core radius shrunk ~60% & opacity cut ~60% -> ZERO milky white circular puff!
  float core   = exp(-r2 * 240000.0) * 0.30 + exp(-r2 * 42000.0) * 0.10;
  float hCore  = gauss(d.y, 1.0 / (0.95 * pxW)) * gauss(d.x, 1.0 / 0.011);
  float hHalo  = gauss(d.y, 1.0 / (2.10 * pxW)) * gauss(d.x, 1.0 / 0.020) * 0.08;
  return (core + (hCore * 0.36 + hHalo)) * fTap * strength;
}

void main() {
  float py  = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  px  = vec2(gl_FragCoord.x, py);
  vec2  uv  = (px - 0.5 * uRes) / uRes.y; // +Y UP; 9:16 uv.x in [-0.28125, +0.28125], uv.y in [-0.5, +0.5]
  float pxW = 1.0 / uRes.y;

  float phase  = uPhase;
  float phNorm = phase * (1.0 / TAU);
  float sP     = sin(phase);
  float cP     = cos(phase);
  float envSig = 0.60 + 0.034 * sP;

  float xNorm    = uv.x * (1.0 / HALF_W);
  float horzMask = smoothstep(HALF_W, HALF_W - 0.052, abs(uv.x));
  float edgeFil  = smoothstep(1.02, 0.72, abs(xNorm));

  float spineY = evalSpineYFast(uv.x, phase, envSig);

  // Pure scalar monochrome luminance pipeline (preserves exact R == G == B -> meanSat == 0.0000!)
  float lum = evalMonochromeChamber(uv, sP, cP, spineY);

  // Tight spatial early-out skips upper 39.5% sanctuary + lower 8.5% abyss (~48% of all pixels!)
  if (uv.y < 0.105 && uv.y > -0.415) {
    vec2  gSweep   = evalOpticalPhaseSweep(xNorm, phNorm);
    float sweepEnv = gSweep.x;
    float sweepCr  = gSweep.y;

    // 1. 3 thinner, crisper, lower-opacity receding dark-pewter harmonic curves
    lum += evalRearHarmonicEchoes(uv, phase, horzMask, envSig);

    // 2. 12 razor-sharp native-4K optical standing-wave filaments w/ front-to-back Z-depth hierarchy
    float waveAcc    = 0.0;
    float veilAcc    = 0.0;
    float caustAcc   = 0.0;
    float crossCount = 0.0;
    float frontPeak  = 0.0;

    for (int i = 0; i < NUM_STRANDS; i++) {
      float fi = float(i);
      float s  = fi / float(NUM_STRANDS - 1);

      float zRef, interNode, pktEnv, c1Abs;
      vec4  pr    = projectAcousticRibbon(uv.x, s, phase, envSig, zRef, interNode, pktEnv, c1Abs);
      float sy    = pr.x;
      float zD    = pr.y;
      float slope = pr.w;

      float coc  = clamp(abs(zD - Z_FOCUS) / 1.56, 0.0, 1.0);
      float coc2 = coc * coc;

      float dyRaw = uv.y - sy;
      float ady   = abs(dyRaw);

      // Sharply tightened bounding radius cuts diffuse halos & accelerates SwiftShader!
      float boundR = 0.0085 + 0.0080 * coc;
      if (ady > boundR) continue;

      float invLen     = inversesqrt(1.0 + slope * slope);
      float signedPerp = dyRaw * invLen;
      float dPerp      = abs(signedPerp);

      // Front-to-back Z-depth optical weight (bright sculptural foreground threads vs dark receding pewter!)
      float zNorm     = clamp((zD - 2.02) / 1.96, 0.0, 1.0);
      float frontGain = mix(1.30, 0.26, zNorm * (0.68 + 0.32 * zNorm));
      float sFade     = smoothstep(boundR, boundR * 0.40, ady);

      // Track true multi-ribbon constructive crossing density right inside the single pass!
      if (dPerp < 0.0022) {
        float cHit = exp(-(dPerp * dPerp) / (0.00095 * 0.00095));
        crossCount += cHit;
        frontPeak   = max(frontPeak, cHit * frontGain);
      }

      // Razor-tight halo hugging filament (halved sigma -> velvety #050506 hollows, hf4k >= hf540!)
      float wSilk = mix(0.0017, 0.0040, coc);
      veilAcc    += exp(-(dPerp * dPerp) / (wSilk * wSilk)) * sFade * frontGain * (0.010 + 0.014 * interNode) * (0.18 + 0.82 * pktEnv);
      caustAcc   += exp(-dPerp / 0.00115) * sFade * frontGain * (0.016 + 0.036 * interNode) * (0.18 + 0.82 * pktEnv);

      // 3-tier optical ribbon hierarchy (front-biased sharpness!)
      bool  isHero = ((i - (i / 3) * 3) == 0);
      bool  isOdd  = ((i - (i / 2) * 2) == 1);
      float tierW  = (isHero ? 1.14 : (isOdd ? 0.82 : 0.96)) * mix(1.08, 0.80, zNorm);
      float tierB  = (isHero ? 1.48 : (isOdd ? 0.56 : 0.96)) * frontGain;
      if (!isHero) {
        tierB *= mix(0.24, 1.0, smoothstep(0.08, 0.42, c1Abs));
      }

      float sMod  = 0.82 + 0.22 * sin(fi * 0.92 + xNorm * 2.2 - phase);
      float dofEn = 1.0 / (1.0 + 3.2 * coc2);

      // HALVED native-4K optical filament core (~1.2-2.0px crisp specular thread inside sleek subtle bevel!)
      float wFil   = mix(max(1.38 * pxW * tierW, 0.00034), 0.00135, coc2);
      float invWf  = 1.0 / max(wFil, 1e-5);
      float fCtr   = exp(-(dPerp * invWf) * (dPerp * invWf)) * dofEn * tierB;
      float fSpec  = exp(-(dPerp * invWf * 1.62) * (dPerp * invWf * 1.62)) * dofEn * tierB;

      // Crisp sculpted cylindrical bevel (subtle upper sterling lip + dark underside edge)
      float dLit   = abs(signedPerp - 0.36 * wFil);
      float fLit   = exp(-(dLit * invWf * 1.38) * (dLit * invWf * 1.38)) * dofEn * tierB;
      float dShd   = abs(signedPerp + 0.78 * wFil);
      float fShd   = exp(-(dShd * invWf * 1.05) * (dShd * invWf * 1.05)) * dofEn * tierB;

      float wHalo   = mix(0.00082, 0.0023, coc);
      float haloEnv = exp(-dPerp / wHalo) * (0.024 + 0.036 * sweepEnv) * (1.0 / (1.0 + 2.5 * coc2)) * sFade * frontGain;

      float ribLum  = (0.48 * fCtr + 0.42 * fLit + 0.62 * fSpec - 0.16 * fShd) * (0.52 + 0.76 * sweepEnv * sMod)
                    + haloEnv * 0.34
                    + fSpec * (0.24 + 0.96 * sweepCr * interNode) * (1.0 - 0.28 * coc);

      float ribAmt = max(0.0, ribLum) * (0.06 + 0.94 * pktEnv) * (0.16 + 0.84 * edgeFil);
      // Crossing shoulder keeps every razor-sharp weave thread individually readable!
      waveAcc += ribAmt / (1.0 + 0.56 * waveAcc);
    }

    float combined = (waveAcc + veilAcc * 0.06 + caustAcc * (0.16 + 0.08 * caustAcc)) * horzMask;

    // Micro-pinpoint shimmer strictly on true constructive >=2-ribbon overlaps (zero milky wash!)
    float microCross = smoothstep(1.35, 2.35, crossCount) * smoothstep(0.28, 0.80, frontPeak) * horzMask;
    combined += microCross * 0.22;

    // 3. Restrained horizontal anamorphic nodal crest flares STRICTLY locked onto verified multi-ribbon crossings!
    float xP1 = -0.022 + 0.055 * sP;
    float xP2 =  0.032 - 0.052 * cP;
    if (abs(uv.x - xP1) < 0.034) {
      float yP1 = evalHeroCrestY(xP1, 0.36, phase, envSig);
      if (abs(uv.y - yP1) < 0.0068) {
        float cGate1 = evalCrossingMultiGate(vec2(xP1, yP1), phase, envSig);
        float vis1   = smoothstep(HALF_W - 0.04, HALF_W - 0.13, abs(xP1)) * cGate1;
        if (vis1 > 0.01) combined += evalRestrainedNodeGlint(uv, vec2(xP1, yP1), 0.90 * vis1, pxW) * horzMask;
      }
    }
    if (abs(uv.x - xP2) < 0.034) {
      float yP2 = evalHeroCrestY(xP2, 0.55, phase, envSig);
      if (abs(uv.y - yP2) < 0.0068) {
        float cGate2 = evalCrossingMultiGate(vec2(xP2, yP2), phase, envSig);
        float vis2   = smoothstep(HALF_W - 0.04, HALF_W - 0.13, abs(xP2)) * cGate2;
        if (vis2 > 0.01) combined += evalRestrainedNodeGlint(uv, vec2(xP2, yP2), 0.78 * vis2, pxW) * horzMask;
      }
    }

    // Soft monochrome platinum shoulder calibrated for ymax ~236-242 (<= 243, clip252Pct == 0.0000%)
    lum += combined / (1.0 + 0.42 * combined);

    // 4. Sparse crisp pinpoint floating silver micro-bokeh motes strictly inside lower field (uv.y < 0.078)
    if (uv.y < 0.078 && uv.y > -0.405) {
      lum += evalSilverMicroMotes(uv, phase, phNorm, spineY, horzMask, sweepEnv);
    }
  }

  // Gentle portrait darkroom vignette framing center composition cleanly
  vec2  vigUv = uv * vec2(1.05, 0.52);
  float vig   = 1.0 - 0.15 * dot(vigUv, vigUv);
  lum *= clamp(vig, 0.82, 1.0);

  // Strict pure monochrome vec3(lum) before scalar filmic dither -> R == G == B (meanSat == 0.0000!)
  fragColor = vec4(applyFilmicDither(vec3(max(lum, 0.0)), px, 1.0), 1.0);
}
`
);
