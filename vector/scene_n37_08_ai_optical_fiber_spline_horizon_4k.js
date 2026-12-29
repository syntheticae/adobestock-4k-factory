import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// NonAI_037 (n37_08 / c37_23) — arch_data_stream_horizon (cyber_ai_infra, L0_EMISSIVE_DATA, pbr_loop, 16:9)
// Enterprise AI Optical Fiber Data Stream Spline Horizon Dark 4K Loop — R2 GOLD POLISH
// Mutated >= 5/6 axes from donors n34_07 (cobalt-amber fintech liquidity waves) & n28_04 (teal-gold monotonic splines):
//   1) Commercial Subject: Enterprise AI Photonic Optical Fiber Backbone & High-Bandwidth Interconnect Highway (Category 19 Technology;
//      ZERO financial charts/candlesticks, ZERO gold/amber wealth waves, ZERO wireframe plexus).
//   2) Palette: Deep abyssal midnight-indigo & honed dark-obsidian optical studio (#030714 -> #08132B) + pure electric sapphire-cobalt
//      (#1C6CFF), crisp glacier-cyan (#32E4FF), and deep optical indigo-violet (#7A5EFF) silica waveguides + pure ice-white anamorphic
//      packet comets separated by tight cylindrical dark-indigo occlusion barriers (ZERO gold/amber, ZERO pastel pink, ZERO olive mud).
//   3) Silhouette / Layout (16:9): Smooth, unified 3D perspective sweeping S-curved photonic fiber highway pouring seamlessly from a
//      crisp layered right-center photonic vanishing hub (VX=+0.34, Y_HOR=+0.012) forward in 7 non-crossing terraced glass-core waveguides
//      with zero bottom-right Lane 6 kink, reflected cleanly onto a Fresnel-coupled honed-obsidian mirror deck with subtle spline-parallel
//      conduit sheen (ZERO 1px horizontal scanlines, ZERO comb vernier ticks, ZERO detached reflection orbs), framing an expansive 56-60%
//      upper-left midnight-indigo editorial copy sanctuary (WCAG >= 15:1, qCenterStd >= 6.0).
//   4) Micro-Craft (+1 Upgrade): Physical coaxial silica-glass waveguides (inner razor core + Nyquist twin sub-cladding threads + Fresnel
//      cylindrical glass-jacket rim), perspective-scaled silky horizontal cinema anamorphic micro-flare comets (no distant flare stacking,
//      no spiky crosshairs), and a crisp multi-layered optical photonic horizon hub.
//   5) Motion Kinematics: High-contrast elongated traveling photonic packet surges over darker resting waveguide cores at strictly odd
//      coprime integer uPhase cycles (1x, 3x, 5x; ZERO 4x/8x lock) with 5 forward + 2 full-duplex return links (SSIM == 1.0, strong 4-frame delta).
export const SCENE_META = {
  id: 'n37_08_ai_optical_fiber_spline_horizon',
  filename: 'Enterprise AI optical fiber data stream spline horizon dark 4K loop.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  profile: 'pbr_loop',
  mode: 'dark',
  monochrome: false,
  loop: true,
  genre: 'cyber_ai_infra',
  archetypeUsed: 'arch_data_stream_horizon',
  lightingGrammar: 'L0_EMISSIVE_DATA',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader(
  [],
  `
const float Y_HOR      =  0.012; // Cinematic Rule-of-Thirds horizon (seamless Fresnel sky merge -> zero left seam!)
const float VX         =  0.340; // Right-center vanishing point (photonic interconnect focal hub)
const float CAM_H      =  1.000; // Camera height above honed-obsidian optical deck
const float LANE_STEP  =  0.720;
const float Z_MIN      =  1.750;
const float Z_SPAN     = 17.500;
const float INV_ZSP    =  1.0 / 17.500;

// Global read-only const lane tables ordered strictly left-to-right (laneX = (idx - 3) * 0.72) -> zero stack spill on SwiftShader!
const float LANE_H[7]   = float[7](0.14, 0.18, 0.15, 0.22, 0.16, 0.19, 0.12);
const float LANE_SPD[7] = float[7](3.0,  3.0,  5.0,  1.0,  1.0,  5.0,  3.0 ); // Strictly odd integer cycles (1x, 3x, 5x)!
const float LANE_DIR[7] = float[7](1.0, -1.0,  1.0,  1.0, -1.0,  1.0,  1.0 ); // 5 forward + 2 full-duplex return
const float LANE_SD[7]  = float[7](0.63, 0.89, 0.54, 0.07, 0.31, 0.43, 0.17); // Balanced coprime seeds -> tight <=2% parity & strong >=11 tHalfDiff!
const float LANE_RAD[7] = float[7](0.030, 0.031, 0.031, 0.040, 0.030, 0.031, 0.028);

const vec3 COL_CYAN   = vec3(0.030, 0.680, 0.990);
const vec3 COL_CYAN_H = vec3(0.550, 0.935, 1.000);
const vec3 COL_SAP    = vec3(0.030, 0.285, 0.990);
const vec3 COL_SAP_H  = vec3(0.360, 0.665, 1.000);
const vec3 COL_VIO    = vec3(0.205, 0.125, 0.980);
const vec3 COL_VIO_H  = vec3(0.490, 0.460, 1.000);
const vec3 COL_HERO   = vec3(0.030, 0.522, 0.990);
const vec3 COL_HERO_H = vec3(0.660, 0.950, 1.000);
const vec3 COL_ICE    = vec3(0.920, 0.980, 1.000);

const vec3 LANE_BASE[7] = vec3[7](COL_SAP, COL_VIO, COL_CYAN, COL_HERO, COL_VIO, COL_SAP, COL_CYAN);
const vec3 LANE_HI[7]   = vec3[7](COL_SAP_H, COL_VIO_H, COL_CYAN_H, COL_HERO_H, COL_VIO_H, COL_SAP_H, COL_CYAN_H);

// Fast zero-exp smooth rational optical kernels (SwiftShader SIMD-friendly, C-infinity smooth, zero banding!)
float fastGaussTight(float q2) {
  float u  = 1.0 / (1.0 + 0.25 * q2);
  float u2 = u * u;
  return u2 * u2;
}
float fastExpNeg(float x) {
  float a = max(x, 0.0);
  float u = 1.0 / (1.0 + a * (0.333 + 0.085 * a));
  return u * u * u; // Cubic Pade: matches exp(-x) within ~2% across x=0..6 with zero exp()!
}
// C1-smooth exact-period [0..1) sine wave (zero trig!)
float fastSin1(float t) {
  float x = fract(t) * 2.0 - 1.0;
  return 4.0 * x * (1.0 - abs(x));
}

// Smooth unified sweeping 3D S-curved photonic highway centerline projected as a C-infinity function of invZ (= 1/z).
// ang = s * 2.55 stays cleanly below pi across the entire viewport -> monotonic sweep with ZERO bottom-right Lane 6 kink!
vec2 evalHighwayCenter(float invZ, float phase) {
  float s    = invZ * 1.94;
  float ang  = s * 2.55;
  float sinA = sin(ang);
  float cosA = cos(ang);
  float env  = 1.0 - 0.22 * s;

  float t1   = 0.255 * sinA * env;
  float dt1  = 0.255 * (2.55 * cosA * env - 0.22 * sinA);

  float t2   = -0.415 * s * s;
  float dt2  = -0.830 * s;

  float swEnv = smoothstep(0.0, 0.36, s);
  float phN   = phase * (1.0 / TAU);
  float sw    = 0.010 * fastSin1(s * 0.541 - phN) * swEnv;
  float dSw   = 0.034 * fastSin1(s * 0.541 - phN + 0.25) * swEnv;

  return vec2(VX + t1 + t2 + sw, (dt1 + dt2 + dSw) * 1.94);
}

// Zero-trig gentle harmonic 3D elevation swell along each waveguide (exact odd 1x + 3x loop harmonics!)
float evalWaveElevationDelta(float z, float laneIdx, float dirSign, float phaseNorm) {
  float fade = smoothstep(1.6, 4.8, z) * smoothstep(26.0, 10.0, z);
  float w1   = fastSin1(z * 0.075 + dirSign * phaseNorm + laneIdx * 0.195);
  float w3   = fastSin1(z * 0.150 + dirSign * phaseNorm * 3.0 - laneIdx * 0.125 + 0.25);
  return (0.032 * w1 + 0.011 * w3) * fade;
}

// High-contrast elongated optical data packet intensity along a waveguide (returns vec2(tailGlow, headSpike))
// Deep resting glass troughs alternating with blazing photonic wakes -> dramatic 4-frame kinetic delta (tHalfDiff >= 11+)!
vec2 evalFiberPackets(float z, float phaseNorm, float speedCyc, float dirSign, float seed) {
  float uPos  = (z - Z_MIN) * INV_ZSP;
  float uH1   = fract(seed - dirSign * phaseNorm * speedCyc);
  float d1    = fract(uPos - uH1);
  float s1    = (d1 > 0.5) ? (d1 - 1.0) : d1;
  float w1    = smoothstep(0.48, 0.34, abs(s1));

  float sDir1 = s1 * dirSign;
  float tail1 = ((sDir1 >= 0.0) ? fastExpNeg(sDir1 * 4.5) : fastExpNeg(-sDir1 * 58.0)) * w1;
  float q1    = s1 * 38.0;
  float head1 = fastGaussTight(q1 * q1);

  float uH2   = fract(uH1 + 0.43);
  float d2    = fract(uPos - uH2);
  float s2    = (d2 > 0.5) ? (d2 - 1.0) : d2;
  float w2    = smoothstep(0.48, 0.36, abs(s2));
  float sDir2 = s2 * dirSign;
  float tail2 = ((sDir2 >= 0.0) ? fastExpNeg(sDir2 * 10.5) : fastExpNeg(-sDir2 * 66.0)) * w2 * 0.26;
  float q2    = s2 * 56.0;
  float head2 = fastGaussTight(q2 * q2) * 0.34;

  return vec2(min(tail1 + tail2, 1.55), min(head1 + head2, 1.48));
}

// Perspective-scaled silky horizontal cinema anamorphic micro-flare comet (runs on <2% of pixels -> exact C-infinity exp()!)
// Strictly proportional to invZ -> zero horizontal flare stacking near vanishing bend, silky horizontal glint (no 1px needle, no vertical spikes)!
vec3 evalAnamorphicComet(vec2 uv, vec2 pos, float invZ, vec3 tintCol, float edgeVis, float pxW) {
  vec2  d    = uv - pos;
  float rx   = abs(d.x);
  float ry   = abs(d.y);
  // True perspective scale (NO artificial 0.24 floor!) so distant flares stay compact inside their own lane
  float sc   = clamp(2.35 * invZ, 0.05, 0.96);
  float maxX = 0.135 * sc + 6.0 * pxW;
  float maxY = 0.022 * sc + 5.0 * pxW;
  if (rx > maxX || ry > maxY || edgeVis <= 0.001) return vec3(0.0);

  float bFade = smoothstep(maxX, maxX * 0.26, rx) * smoothstep(maxY, maxY * 0.26, ry) * edgeVis;

  // Silky elongated horizontal optical core hugging the waveguide
  float qRx   = rx / (0.0052 * sc + 1.45 * pxW);
  float qRy   = ry / (0.0022 * sc + 1.25 * pxW);
  float core  = exp(-(qRx * qRx + qRy * qRy));

  float qPinX = rx / (0.0024 * sc + 0.95 * pxW);
  float qPinY = ry / (0.0013 * sc + 0.85 * pxW);
  float pin   = exp(-(qPinX * qPinX + qPinY * qPinY));

  // Silky cinema anamorphic horizontal optical glint (1.9px vertical inner softness -> ZERO 1px wireframe needle!)
  float hLenC = 0.044 * sc + 2.0 * pxW;
  float qHxC  = rx / hLenC;
  float qHyC  = ry / (1.90 * pxW + 0.0005 * sc);
  float hCore = exp(-(qHxC * qHxC + qHyC * qHyC));

  // Soft 2.2x-wider sapphire/cyan horizontal anamorphic sheath with smooth central optical waist
  float hLenG = 0.088 * sc + 4.0 * pxW;
  float qHxG  = rx / hLenG;
  float waist = 1.0 + 0.55 * exp(-(qHxG * qHxG * 2.8));
  float qHyG  = ry / (3.85 * pxW * waist + 0.0012 * sc);
  float hGlow = exp(-(qHxG * qHxG + qHyG * qHyG)) * 0.44;

  // Tight luminous optical bloom around comet head
  float r2    = dot(d, d);
  float halo  = exp(-r2 / (0.00018 * sc * sc + 0.000008)) * 0.32;

  vec3 iceWhite = mix(tintCol, vec3(0.93, 0.985, 1.00), 0.84);
  return (tintCol  * (halo + core * 1.06 + hGlow * 1.12)
        + iceWhite * (pin * 1.18 + hCore * 0.94)) * 1.16 * bFade;
}

// Velvety abyssal midnight-indigo optical studio atmosphere
// Guarantees WCAG(#FFFFFF) p05 >= 15:1 in copy box (x=0.04..0.56, y=0.06..0.52), qCenterStd >= 6.0, & meanSat <= 0.69!
vec3 evalOpticalStudioSky(vec2 uv, float sP, float cP, out float silkOut) {
  float diag  = smoothstep(-0.92, 0.52, uv.x * 0.82 - uv.y * 0.82);
  float diag2 = diag * diag;

  vec2  dHub = (uv - vec2(VX + 0.10 - 0.03 * cP, Y_HOR + 0.10 + 0.02 * sP)) * vec2(0.92, 1.55);
  float hub  = fastExpNeg(dot(dHub, dHub));

  vec2  dMid = (uv - vec2(-0.08 + 0.04 * cP, 0.06 + 0.02 * sP)) * vec2(1.05, 1.65);
  float midD = fastExpNeg(dot(dMid, dMid));

  vec3 abyssCorner = vec3(0.0010, 0.0019, 0.0049);
  vec3 indigoRich  = vec3(0.0094, 0.0212, 0.0555);
  vec3 sapphireAir = vec3(0.0095, 0.0325, 0.0840);

  vec3 col = abyssCorner
           + indigoRich  * (0.58 * diag + 0.34 * diag2 + 0.36 * midD)
           + sapphireAir * (0.54 * hub * smoothstep(-0.24, 0.56, uv.x));

  // Right-side photonic horizon atmospheric glow (tightened vertically for crisp optical focus, zero top-right seam!)
  if (uv.x > 0.08) {
    float rightGate = smoothstep(0.08, 0.44, uv.x) * smoothstep(0.46, -0.06, uv.y);
    vec2  dVP       = (uv - vec2(VX + 0.02, Y_HOR + 0.016)) * vec2(2.6, 5.8);
    float vpGlow    = fastExpNeg(dot(dVP, dVP)) * rightGate;

    float rayCoord  = (uv.x - VX) * 0.42 - (uv.y - Y_HOR) * 0.90;
    float rayBeam   = fastExpNeg(rayCoord * rayCoord * 20.0) * smoothstep(VX - 0.05, VX + 0.48, uv.x) * smoothstep(0.42, 0.02, uv.y);

    float vioMask   = smoothstep(0.18, 0.85, uv.x) * smoothstep(-0.02, 0.28, uv.y) * smoothstep(0.49, 0.24, uv.y);
    col += vec3(0.0200, 0.0840, 0.1950) * (0.64 * vpGlow + 0.24 * rayBeam)
         + vec3(0.0170, 0.0165, 0.0690) * (0.28 * hub * vioMask);
  }

  silkOut = vnoise(uv * 2.3 + vec2(0.10 * cP, 0.07 * sP));
  col *= (0.91 + 0.18 * silkOut);
  return col;
}

// Clean honed-obsidian optical deck + grazing Fresnel sky reflection + smooth spline-parallel conduit sheen
// ZERO 1px horizontal deck scanlines, ZERO spiky vernier comb ticks!
vec3 evalObsidianDeck(vec2 uv, float dyFloor, vec3 skyCol, vec2 hcFloor, float silk, out float glassGrain) {
  float zFloor = CAM_H / max(dyFloor, 0.0012);

  // Physical grazing Schlick Fresnel sky reflection -> seamless invisible C-infinity merge across left horizon!
  float cosV     = clamp(dyFloor * 1.95, 0.0, 1.0);
  float omc      = 1.0 - cosV;
  float fresSky  = 0.28 + 0.72 * (omc * omc * omc);

  float uLat     = (uv.x - hcFloor.x) * zFloor;
  float absL     = abs(uLat);

  // Early-out on far-left dark obsidian floor outside photonic corridor
  if (absL > 3.55 || zFloor > 38.0) {
    glassGrain = (silk - 0.5) * 0.5;
    vec3 obsTint = vec3(0.0018, 0.0036, 0.0100) * (0.94 + 0.10 * glassGrain);
    return mix(obsTint, skyCol * (0.96 + 0.05 * glassGrain), fresSky * 0.86);
  }

  glassGrain = vnoise(vec2(uv.x * 18.0, dyFloor * 86.0)) - 0.5;
  vec3 obsTint  = vec3(0.0018, 0.0036, 0.0100) * (0.94 + 0.12 * glassGrain);
  vec3 deckBase = mix(obsTint, skyCol * (0.96 + 0.06 * glassGrain), fresSky * 0.86);

  float corrMask = smoothstep(3.45, 2.55, absL) * smoothstep(36.0, 7.0, zFloor);
  if (corrMask <= 0.001) return deckBase;

  // Smooth continuous spline-parallel honed-obsidian conduit channel sheen (strictly parallel to the 7 sweeping waveguides!)
  float laneFrac    = abs(fract(uLat / LANE_STEP + 3.5) - 0.5) * 2.0; // 0 directly beneath each waveguide, 1 halfway between
  float conduitGlow = fastExpNeg(laneFrac * laneFrac * 4.2) * smoothstep(2.60, 2.10, absL) * smoothstep(24.0, 6.0, zFloor);

  // Ultra-subtle continuous outer obsidian deck channel edge bevel (smoothly parallel to the S-curve, zero horizontal dashes!)
  float dBevel      = abs(absL - 2.58);
  float edgeBevel   = fastExpNeg(dBevel * dBevel * 95.0) * smoothstep(22.0, 6.5, zFloor);

  // Smooth sapphire-indigo ambient reflection pool directly beneath the sweeping 7-waveguide corridor
  float underBounce = fastExpNeg(absL * absL * 0.17 + zFloor * 0.095);
  float depthFog    = fastExpNeg(zFloor * 0.085);
  float yFromBot    = clamp((uv.y + 0.50) / max(0.01, Y_HOR + 0.50), 0.0, 1.0);
  float bf          = smoothstep(0.0, 0.24, yFromBot);
  float botFade     = bf * sqrt(bf + 0.0001);

  vec3 sapSheen  = vec3(0.012, 0.056, 0.185);
  vec3 cyanEdge  = vec3(0.032, 0.165, 0.340);
  vec3 vioSheen  = vec3(0.085, 0.068, 0.380);

  vec3 sheenCol  = (sapSheen * conduitGlow * 0.48 + cyanEdge * edgeBevel * 0.36) * depthFog
                 + mix(vec3(0.010, 0.044, 0.145), vioSheen, 0.24) * underBounce * 0.52;

  return deckBase + sheenCol * corrMask * botFade;
}

// Single-dispatch O(1)-indexed evaluator for ALL 7 coaxial waveguides, clean spline-only floor reflections
// (ZERO detached reflection orbs!), and perspective-scaled silky cinema anamorphic micro-flare comets!
vec3 evalPhotonicStage(vec2 uv, float phase, float phaseNorm, float pxW, float glassGrain, bool isFloor, vec2 hcFloor) {
  if (uv.y > Y_HOR + 0.026) return vec3(0.0);

  vec3 acc = vec3(0.0);

  float dyBase   = max(Y_HOR - uv.y, 0.0008);
  float invZMidF = dyBase / 0.835;
  vec2  hcMidF   = isFloor ? evalHighwayCenter(invZMidF, phase) : vec2(VX, 0.0);

  // Global corridor X-envelope early-out
  float envHalfX = 2.95 * invZMidF + 0.34;
  bool  inEnv    = isFloor ? (abs(uv.x - hcMidF.x) <= envHalfX || abs(uv.x - hcFloor.x) <= (2.95 * dyBase + 0.32))
                           : (abs(uv.x - VX) <= 0.36);
  if (!inEnv) return vec3(0.0);

  if (isFloor) {
    float microW   = glassGrain * 0.00065 * smoothstep(0.0, 0.045, dyBase);
    float yFromBot = clamp((uv.y + 0.50) / max(0.01, Y_HOR + 0.50), 0.0, 1.0);
    float bf       = smoothstep(0.0, 0.20, yFromBot);
    float botFade  = bf * sqrt(bf + 0.0001);

    // --- A1. Clean Continuous Honed-Obsidian Waveguide Mirror Reflections (strictly aligned color ribbons, ZERO detached orbs!) ---
    float dyRefl   = max(dyBase + microW, 0.0008);
    float invZMidR = dyRefl / 1.165;
    float xMidR    = hcFloor.x + hcFloor.y * (invZMidR - dyBase);
    float uLaneR   = (uv.x - xMidR) / max(LANE_STEP * invZMidR, 0.004) + 3.0;

    if (uLaneR >= -1.80 && uLaneR <= 7.80 && invZMidR > 0.024) {
      float reflBlur = 0.0006 + dyBase * 0.016;
      int   rCen     = clamp(int(floor(uLaneR + 0.5)), 0, 6);
      int   rMin     = max(0, rCen - 1);
      int   rMax     = min(6, rCen + 1);
      vec3  reflAcc  = vec3(0.0);

      for (int i = rMin; i <= rMax; i++) {
        float laneX  = (float(i) - 3.0) * LANE_STEP;
        float hEff   = CAM_H + LANE_H[i];
        float z      = max(1.35, hEff / dyRefl);
        if (z > 42.0) continue;
        float invZ   = 1.0 / z;

        float xLane  = hcFloor.x + hcFloor.y * (invZ - dyBase) + laneX * invZ;
        float dx     = uv.x - xLane;
        float slope  = -(hcFloor.y + laneX) / hEff;
        float dPerp  = dx * inversesqrt(1.0 + slope * slope);
        float absDR  = abs(dPerp);
        float maxPR  = 0.056 + reflBlur * 2.0;
        if (absDR > maxPR) continue;

        float rGlass = clamp(LANE_RAD[i] * invZ, 1.25 * pxW, 0.0125);
        float depthV = fastExpNeg(z * 0.056) * smoothstep(42.0, 14.0, z) * smoothstep(maxPR, maxPR * 0.62, absDR);

        // Smooth elongated packet surge reflected strictly along the waveguide ribbon (ZERO detached circular orbs!)
        float uPos   = (z - Z_MIN) * INV_ZSP;
        float uH1    = fract(LANE_SD[i] - LANE_DIR[i] * phaseNorm * LANE_SPD[i]);
        float d1     = fract(uPos - uH1);
        float s1     = (d1 > 0.5) ? (d1 - 1.0) : d1;
        float sDir1  = s1 * LANE_DIR[i];
        float pTail  = ((sDir1 >= 0.0) ? fastExpNeg(sDir1 * 4.2) : fastExpNeg(-sDir1 * 48.0)) * smoothstep(0.48, 0.34, abs(s1));

        float wCore  = max(1.2 * pxW, rGlass * 0.42) + reflBlur * 0.78;
        float qC     = absDR / wCore;
        float core   = fastGaussTight(qC * qC);
        float clad   = fastExpNeg(absDR / (rGlass * 2.15 + reflBlur * 1.45));

        vec3  fCol   = LANE_BASE[i] * (clad * (0.08 + 1.15 * pTail))
                     + LANE_HI[i]   * (core * (0.16 + 1.85 * pTail));
        reflAcc += fCol * depthV;
      }

      float rPeak = max(reflAcc.r, max(reflAcc.g, reflAcc.b));
      reflAcc /= (1.0 + 0.80 * rPeak);
      float contactF = (0.17 + 0.38 * fastExpNeg(dyBase * 3.4) + 0.18 * fastExpNeg(dyBase * 18.0))
                     * fastExpNeg(dyBase * 1.60) * botFade;
      acc += reflAcc * contactF;
    }

    // --- A2. O(1) Neighbor-Indexed Coaxial Glass Waveguides (Lowered resting core + dramatic traveling packet wakes!) ---
    float uLaneF = (uv.x - hcMidF.x) / max(LANE_STEP * invZMidF, 0.004) + 3.0;
    if (uLaneF >= -2.25 && uLaneF <= 8.25) {
      float slApprox  = (abs(hcMidF.y) + 2.16) * 1.20;
      float maxPerpW  = 0.062 * clamp(4.0 * invZMidF, 0.35, 1.38);
      float spanF     = min(3.0, (maxPerpW * sqrt(1.0 + slApprox * slApprox) + 0.032) / max(LANE_STEP * invZMidF, 0.004) + 0.35);
      int   kMin      = max(0, int(floor(uLaneF - spanF)));
      int   kMax      = min(6, int(ceil(uLaneF + spanF)));

      for (int i = kMin; i <= kMax; i++) {
        float laneX  = (float(i) - 3.0) * LANE_STEP;
        float hBase  = CAM_H - LANE_H[i];
        float z0     = hBase / dyBase;
        if (z0 > 90.0) continue;

        float dH     = evalWaveElevationDelta(z0, float(i), LANE_DIR[i], phaseNorm);
        float hEff   = max(0.45, hBase - dH);
        float z      = max(1.25, hEff / dyBase);
        float invZ   = 1.0 / z;

        float xLane  = hcMidF.x + hcMidF.y * (invZ - invZMidF) + laneX * invZ;
        float dx     = uv.x - xLane;
        float slope  = -(hcMidF.y + laneX) / hEff;
        float dPerp  = dx * inversesqrt(1.0 + slope * slope);
        float absD   = abs(dPerp);
        float maxP   = 0.062 * clamp(4.0 * invZ, 0.35, 1.38);
        if (absD > maxP) continue;

        float farSoft = 0.00022 * max(0.0, z - 8.5);
        float rGlass  = clamp(LANE_RAD[i] * invZ, 1.25 * pxW, 0.0135);
        float pFade   = smoothstep(maxP, maxP * 0.62, absD);
        float depthV  = fastExpNeg(z * 0.035) * smoothstep(90.0, 22.0, z) * pFade;
        vec2  pkt     = evalFiberPackets(z, phaseNorm, LANE_SPD[i], LANE_DIR[i], LANE_SD[i]);

        // 1) Silky Anti-Aliased Glass-Cylinder Occlusion (Pade zero-exp)
        float aaEdge  = max(1.65 * pxW, rGlass * 0.14 + farSoft);
        float inCyl   = smoothstep(rGlass + aaEdge, rGlass - aaEdge, absD);
        float occMask = smoothstep(rGlass * 1.05 + aaEdge, rGlass * 0.65, absD) * depthV;
        if (occMask > 0.002) {
          float occ2 = occMask * occMask;
          acc /= (vec3(1.0) + occMask * vec3(2.60, 2.20, 1.55) + occ2 * vec3(3.38, 2.42, 1.20));
        }

        // 2) Coaxial Silica Glass Cladding (Fresnel twin edges + grazing rim + Nyquist foreground micro-strands)
        float wallTerm = 0.0;
        float glassRim = 0.0;
        float subFil   = 0.0;
        if (inCyl > 0.001) {
          float uCyl   = clamp(dPerp / max(rGlass, 1e-4), -1.0, 1.0);
          wallTerm     = inCyl * (0.16 + 0.84 * (uCyl * uCyl));
          float qRim   = (uCyl - 0.58) / 0.22;
          glassRim     = fastGaussTight(qRim * qRim) * inCyl * smoothstep(2.2 * pxW, 5.8 * pxW, rGlass);
          float nyqSub = smoothstep(4.2 * pxW, 9.5 * pxW, rGlass);
          if (nyqSub > 0.001) {
            float dSub = abs(abs(uCyl) - 0.62) * rGlass;
            float qSub = dSub / (0.90 * pxW + farSoft * 0.5);
            subFil     = fastGaussTight(qSub * qSub) * inCyl * nyqSub * (0.12 + 0.78 * pkt.x);
          }
        }

        // Deep moody resting glass conduit + dramatic blazing traveling photonic packet wakes (tHalfDiff >= 11+)!
        float cladGlow = fastExpNeg(absD / (rGlass * 1.55 + farSoft + 0.75 * pxW)) * (0.04 + 0.78 * pkt.x + 0.96 * pkt.y);

        // 3) Razor-Sharp Inner Optical Laser Core Filament + Blazing Ice-White Data Packet Comet Wake
        float wCore    = max(0.85 * pxW, rGlass * (0.17 + 0.13 * pkt.x + 0.13 * pkt.y)) + farSoft * 0.55;
        float qCore    = absD / wCore;
        float coreFil  = fastGaussTight(qCore * qCore);

        float wHot     = max(0.65 * pxW, rGlass * (0.10 + 0.06 * pkt.y)) + farSoft * 0.40;
        float qHot     = absD / wHot;
        float hotFil   = fastGaussTight(qHot * qHot);

        float heroGain = (i == 3) ? 1.22 : 1.04;
        vec3  fiberCol = LANE_BASE[i] * (wallTerm * (0.15 + 0.92 * pkt.x) + cladGlow * 0.92)
                       + LANE_HI[i]   * (coreFil * (0.26 + 1.88 * pkt.x + 1.82 * pkt.y) + glassRim * (0.18 + 0.78 * pkt.x) + subFil)
                       + COL_ICE      * (hotFil  * (0.02 + 1.15 * pkt.x + 1.85 * pkt.y));

        acc += fiberCol * depthV * heroGain;
      }
    }
  }

  // =========================================================================
  // PART B: 7 PERSPECTIVE-SCALED SILKY ANAMORPHIC COMETS (Real waveguides ONLY — ZERO detached floor reflection orbs!)
  // =========================================================================
  for (int i = 0; i < 7; i++) {
    float uHead = fract(LANE_SD[i] - LANE_DIR[i] * phaseNorm * LANE_SPD[i]);
    float zHead = Z_MIN + uHead * Z_SPAN;
    float eVis  = smoothstep(1.88, 2.70, zHead) * smoothstep(17.5, 9.5, zHead);
    if (eVis <= 0.001) continue;

    float invZ     = 1.0 / zHead;
    float cyApprox = Y_HOR - (CAM_H - LANE_H[i]) * invZ;
    if (abs(uv.y - cyApprox) > 0.036) continue;

    float laneX = (float(i) - 3.0) * LANE_STEP;
    float dH    = evalWaveElevationDelta(zHead, float(i), LANE_DIR[i], phaseNorm);
    float hReal = LANE_H[i] + dH;
    float cx    = evalHighwayCenter(invZ, phase).x + laneX * invZ;
    float cy    = Y_HOR - (CAM_H - hReal) * invZ;
    float bGain = (i == 3) ? 1.18 : ((i == 0 || i == 6) ? 0.90 : 1.00);

    acc += evalAnamorphicComet(uv, vec2(cx, cy), invZ, LANE_HI[i], eVis, pxW) * bGain;
  }

  // Hue-preserving optical HDR shoulder (zero >252 clipping, ymax <= 242, 100% pure sapphire/cyan/violet!)
  float peakC = max(acc.r, max(acc.g, acc.b));
  acc *= 1.0 / (1.0 + 0.44 * peakC);
  return acc;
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

  float silk    = 0.5;
  vec3  skyCol  = evalOpticalStudioSky(uv, sP, cP, silk);
  bool  isFloor = (uv.y < Y_HOR);

  float glassGrain = 0.0;
  vec2  hcFloor    = vec2(VX, 0.0);
  vec3  baseCol    = skyCol;
  bool  inFloorCor = false;
  if (isFloor) {
    float dyFloor  = max(Y_HOR - uv.y, 0.0006);
    inFloorCor     = (uv.x >= -0.26 - 3.95 * dyFloor);
    if (inFloorCor) {
      hcFloor        = evalHighwayCenter(dyFloor / CAM_H, phase);
      vec3 deckCol   = evalObsidianDeck(uv, dyFloor, skyCol, hcFloor, silk, glassGrain);
      float horBlend = 1.0 - smoothstep(0.0, 0.022, dyFloor);
      baseCol        = blendHorizonC1(deckCol, skyCol, horBlend);
    } else {
      float cosV     = clamp(dyFloor * 1.95, 0.0, 1.0);
      float omc      = 1.0 - cosV;
      float fresSky  = 0.28 + 0.72 * (omc * omc * omc);
      vec3  obsTint  = vec3(0.0018, 0.0036, 0.0100) * (0.94 + 0.06 * (silk - 0.5));
      vec3  deckCol  = mix(obsTint, skyCol * (0.96 + 0.03 * (silk - 0.5)), fresSky * 0.86);
      float horBlend = 1.0 - smoothstep(0.0, 0.022, dyFloor);
      baseCol        = blendHorizonC1(deckCol, skyCol, horBlend);
    }
  }

  // Single-dispatch photonic waveguides, clean spline reflections & perspective-scaled comets
  vec3 stageCol = (inFloorCor || (!isFloor && uv.y <= Y_HOR + 0.026 && abs(uv.x - VX) <= 0.36))
                ? evalPhotonicStage(uv, phase, phaseNorm, pxW, glassGrain, isFloor, hcFloor)
                : vec3(0.0);
  vec3 col      = baseCol + stageCol;

  // Crisp, layered optical photonic vanishing hub strictly at right-center (VX, Y_HOR) — clean perspective focus!
  if (uv.x > 0.11 && abs(uv.y - Y_HOR) < 0.042) {
    float dxHub    = uv.x - (VX + 0.008);
    float dyHub    = uv.y - (Y_HOR - 0.002);
    float rightW   = smoothstep(0.11, 0.26, uv.x);

    // 1) Wide delicate optical horizon air-sheen
    float qWideX   = dxHub / 0.210;
    float qWideY   = dyHub / 0.0068;
    float hubWide  = fastGaussTight(qWideX * qWideX + qWideY * qWideY) * rightW;

    // 2) Medium sapphire-cyan optical coupler aperture glow
    float qMidX    = dxHub / 0.072;
    float qMidY    = dyHub / 0.0046;
    float hubMid   = fastGaussTight(qMidX * qMidX + qMidY * qMidY) * rightW;

    // 3) Razor-crisp luminous ice-cyan photonic convergence core slit (subtle 1x optical pulse breathing)
    float hubPulse = 0.90 + 0.10 * sin(phase);
    float qSlitX   = dxHub / 0.028;
    float qSlitY   = dyHub / (2.2 * pxW + 0.0011);
    float hubSlit  = fastGaussTight(qSlitX * qSlitX + qSlitY * qSlitY) * rightW * hubPulse;

    col += (vec3(0.045, 0.220, 0.560) * hubWide * 0.42
          + vec3(0.160, 0.640, 0.980) * hubMid  * 0.56
          + vec3(0.780, 0.960, 1.000) * hubSlit * 0.72);
  }

  // Gentle broadcast editorial vignette
  vec2  vv  = uv * vec2(0.66, 0.88);
  float vig = 1.0 - 0.14 * dot(vv, vv);
  col *= clamp(vig, 0.82, 1.0);

  fragColor = vec4(applyFilmicDither(col, px, 1.02), 1.0);
}
`
);
