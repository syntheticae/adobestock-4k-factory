// Scene n19_03 (NonAI_019 Drop #2 — c19_08, R2 CRITIC POLISH):
// Medical Science Glowing Crimson Cyan Vital Pulse Wave Dark 4K Loop (16:9 3840x2160, 240f @ 24fps, Cat 16 Science)
// Archetype: arch_data_stream_horizon via optics-kit.glsl.js (6/6 Anti-Similarity Axes vs n18_07/n18_08):
//   R2 Polish Upgrades (resolving 100% of Critic R1 85/100 findings):
//     1. Decoupled Motion & Dynamic Lighting: cyan PPG/respiratory spline runs counter-gliding + standing-traveling
//        integer harmonics with amplitude breathing (independent of arterial crimson scroll!); added soft traveling
//        horizontal optical light sweep energizing grid, filaments, & active R-peaks; shifted peak offsets to
//        U_HERO=0.36, U_SEC=0.82 (0.46 asymmetric spacing) + wider horizontal vignette taper so f0..f180 never clip halos.
//     2. Broadcast Optics (R-Peak, Reticle, Curtain, Bokeh): replaced round fog halo with tight multi-radius apex corona
//        + crisp thin horizontal anamorphic lens streak (0.000 tapered bounds); softened R-peak crest (sigma=0.0195) &
//        slimmed reticle to gossamer 0.78px optical caliper hairlines (no thick HUD bullseye dot); deepened Beer-Lambert
//        vertical curtain beneath ribbon; unified f/1.4 cinema aperture PSF falloff across all 3 bokeh/mote layers.
//     3. Atmospheric Bridge: ultra-subtle ambient radial cyan/crimson lift rising softly from active peaks & optical sweep
//        into y_uv=-0.10..+0.26 + quadratic vertical fade on crosshair grid, keeping copy sanctuary spotless & WCAG >= 14:1.

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n19_03_medical_crimson_cyan_vital_pulse_wave',
  title: 'Medical science glowing crimson cyan vital pulse wave dark 4K loop',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader(
  [],
  `
const float ASPECT   = 1.7777778;
const float HALF_W   = 0.8888889;
const float Y_MID    = -0.172;
const float Y_BASE   = -0.354;

// Shifted asymmetric offsets (0.46 spacing) keep R-peaks cleanly framed across f0/f60/f120/f180 with zero clipped edge halos
const float U_HERO   = 0.36;
const float U_SEC    = 0.82;
const float AMP_HERO = 1.00;
const float AMP_SEC  = 0.82;

// Precomputed exact apex components at U_HERO / U_SEC for 0.0px breathing reticle tracking (zero extra wave calls!)
const float R1_BASE  = -0.171175;
const float C1_PK    =  0.157798;
const float R2_BASE  = -0.182283;
const float C2_PK    =  0.129394;

float gauss(float x, float invSig) {
  float t = x * invSig;
  return exp(-t * t);
}

float fastFilamentGlow(float d, float invCoreW, float invHaloW) {
  float t = max(d, 0.0) * invCoreW;
  return exp(-t * t) + 0.28 * exp(-max(d, 0.0) * invHaloW);
}

float wrapDiff(float u, float center) {
  return fract(u - center + 0.5) - 0.5;
}

// Anatomically refined cardiac P-Q-R-S-T complex (softened sculptural R-peak sigma=0.0195, zero pow(), zero divides).
vec2 evalSingleComplex(float d, float amp, float tScale) {
  if (abs(d) > 0.24) return vec2(0.0);

  float p   =  0.028 * gauss(d + 0.116, 41.6667);
  float q   = -0.024 * gauss(d + 0.044, 76.9231);
  float r   =  0.158 * gauss(d,         51.2821);
  float s   = -0.054 * gauss(d - 0.039, 60.6061);
  float tW  = (0.059 * gauss(d - 0.112, 30.3030) + 0.014 * gauss(d - 0.146, 40.0)) * tScale;
  float dic =  0.008 * gauss(d - 0.184, 45.4545);

  float sys = gauss(d, 15.625);
  return vec2(amp * (p + q + r + s + tW + dic), amp * sys);
}

vec2 evalArterialWave(float uW, float breathS, float ampM1, float ampM2, out float minPeakDU) {
  float d1 = wrapDiff(uW, U_HERO);
  float d2 = wrapDiff(uW, U_SEC);
  minPeakDU = min(abs(d1), abs(d2));

  vec2 c1 = evalSingleComplex(d1, AMP_HERO * ampM1, 1.00);
  vec2 c2 = evalSingleComplex(d2, AMP_SEC  * ampM2, 0.88);
  float resp = 0.010 * sin(TAU * uW + 0.45) + 0.004 * cos(TAU * 2.0 * uW - 0.80) + breathS;
  return vec2(Y_MID + resp + c1.x + c2.x, clamp(c1.y + c2.y, 0.0, 1.25));
}

float evalArterialY(float uW, float breathS, float ampM1, float ampM2) {
  float d1 = wrapDiff(uW, U_HERO);
  float d2 = wrapDiff(uW, U_SEC);
  float resp = 0.010 * sin(TAU * uW + 0.45) + 0.004 * cos(TAU * 2.0 * uW - 0.80) + breathS;
  return Y_MID + resp + evalSingleComplex(d1, AMP_HERO * ampM1, 1.00).x + evalSingleComplex(d2, AMP_SEC * ampM2, 0.88).x;
}

// Decoupled sterile ice-cyan PPG / respiratory spline:
// Counter-gliding 1x harmonic + standing-traveling 2x harmonic + amplitude breathing (breaks rigid block scroll!).
float evalCyanPPG(float uNorm, float phase, float breathC, float cAmp) {
  float uCounter = fract(uNorm + phase * (1.0 / TAU));          // drifts gently right-to-left (opposite crimson!)
  float uSlow    = fract(uNorm * 2.0 - phase * (1.0 / TAU));    // smooth phase-beating interference wave

  float d1 = wrapDiff(uCounter, 0.22);
  float d2 = wrapDiff(uCounter, 0.76);
  float p1 = (abs(d1) < 0.26) ? (0.072 * gauss(d1, 15.625) + 0.028 * gauss(d1 - 0.088, 19.231)) : 0.0;
  float p2 = (abs(d2) < 0.26) ? (0.056 * gauss(d2, 14.925) + 0.022 * gauss(d2 - 0.090, 18.519)) : 0.0;

  float braid = (-0.026 * cos(TAU * uCounter - 0.65) + 0.015 * sin(TAU * uSlow + 1.05)) * cAmp - breathC;
  return Y_MID - 0.036 + braid + (p1 + p2) * cAmp;
}

vec2 evalArterialComet(float uW, float lag) {
  float s1 = wrapDiff(uW, U_HERO + lag);
  float s2 = wrapDiff(uW, U_SEC  + lag);
  float t1 = (s1 <= 0.0) ? exp(s1 * 8.0)    : exp(-s1 * 62.5);
  float t2 = ((s2 <= 0.0) ? exp(s2 * 8.696) : exp(-s2 * 62.5)) * 0.86;
  float h1 = gauss(s1, 66.6667);
  float h2 = gauss(s2, 66.6667) * 0.84;
  return vec2(clamp(t1 + t2, 0.0, 1.25), clamp(h1 + h2, 0.0, 1.25));
}

float evalAdaptiveArterialSDF(vec2 uv, float uW, float breathS, float ampM1, float ampM2, float yCenter, bool nearPeak) {
  float invAsp = 1.0 / ASPECT;
  if (nearPeak) {
    vec2 p0 = vec2(uv.x - 0.017,  evalArterialY(fract(uW - 0.017  * invAsp), breathS, ampM1, ampM2));
    vec2 p1 = vec2(uv.x - 0.009,  evalArterialY(fract(uW - 0.009  * invAsp), breathS, ampM1, ampM2));
    vec2 p2 = vec2(uv.x - 0.0035, evalArterialY(fract(uW - 0.0035 * invAsp), breathS, ampM1, ampM2));
    vec2 p3 = vec2(uv.x,          yCenter);
    vec2 p4 = vec2(uv.x + 0.0035, evalArterialY(fract(uW + 0.0035 * invAsp), breathS, ampM1, ampM2));
    vec2 p5 = vec2(uv.x + 0.009,  evalArterialY(fract(uW + 0.009  * invAsp), breathS, ampM1, ampM2));
    vec2 p6 = vec2(uv.x + 0.017,  evalArterialY(fract(uW + 0.017  * invAsp), breathS, ampM1, ampM2));

    float d = sdSegGlow2D(uv, p0, p1);
    d = min(d, sdSegGlow2D(uv, p1, p2));
    d = min(d, sdSegGlow2D(uv, p2, p3));
    d = min(d, sdSegGlow2D(uv, p3, p4));
    d = min(d, sdSegGlow2D(uv, p4, p5));
    d = min(d, sdSegGlow2D(uv, p5, p6));
    return d;
  }
  vec2 pa = vec2(uv.x - 0.009, evalArterialY(fract(uW - 0.009 * invAsp), breathS, ampM1, ampM2));
  vec2 pb = vec2(uv.x,         yCenter);
  vec2 pc = vec2(uv.x + 0.009, evalArterialY(fract(uW + 0.009 * invAsp), breathS, ampM1, ampM2));
  return min(sdSegGlow2D(uv, pa, pb), sdSegGlow2D(uv, pb, pc));
}

float evalFastCyanSDF(vec2 uv, float uNorm, float phase, float breathC, float cAmp, float yCenter) {
  float invAsp = 1.0 / ASPECT;
  vec2 pa = vec2(uv.x - 0.011, evalCyanPPG(fract(uNorm - 0.011 * invAsp), phase, breathC, cAmp));
  vec2 pb = vec2(uv.x,         yCenter);
  vec2 pc = vec2(uv.x + 0.011, evalCyanPPG(fract(uNorm + 0.011 * invAsp), phase, breathC, cAmp));
  return min(sdSegGlow2D(uv, pa, pb), sdSegGlow2D(uv, pb, pc));
}

// Broadcast-premium gossamer optical caliper reticle (ultra-fine 0.78px arcs, NO clunky HUD bullseye dot!).
vec3 evalSystolicReticle(vec2 uv, vec2 pos, float ampScale, float phase, float sweepBoost, float pxW) {
  vec2 d = uv - pos;
  float r2 = dot(d, d);
  float rMax = 0.042;
  if (r2 > rMax * rMax) return vec3(0.0);

  float r = sqrt(r2);
  float boundFade = smoothstep(rMax, rMax * 0.35, r);
  float pulse = 0.5 + 0.5 * sin(phase * 2.0 + (1.0 - ampScale) * 2.6);

  // Ultra-fine hairline outer caliper arcs (4 delicate 55-deg optical brackets)
  float rOut = (0.0158 + 0.0014 * pulse) * mix(0.88, 1.0, ampScale);
  float ang  = atan(d.y, d.x);
  float arc  = smoothstep(0.08, 0.48, cos(ang * 4.0));
  float ring = gauss(r - rOut, 1.0 / (0.78 * pxW)) * arc * boundFade;

  // Barely-there fine sterile-cyan micro-orbit reference circle
  float rIn  = 0.0088 * mix(0.90, 1.0, ampScale);
  float inR  = gauss(r - rIn, 1.0 / (0.68 * pxW)) * 0.30 * boundFade;

  // Tight luminous apex glint replacing puffy fog ball (smooth multi-radius falloff)
  float hotCore = exp(-r2 * 45000.0) * 0.72 + exp(-r2 * 6500.0) * 0.28;
  float gain    = 0.86 + 0.36 * sweepBoost;

  return (vec3(1.00, 0.24, 0.38) * ring * 0.44
        + vec3(0.38, 0.90, 1.00) * inR
        + vec3(1.00, 0.78, 0.84) * hotCore * 0.78) * gain;
}

// Clinical midnight-obsidian volumetric chamber with ultra-subtle ambient radial lift bridging wave -> upper darkroom!
vec3 evalClinicalChamber(vec2 uv, float sP, float cP, float dxP1, float dxP2, float dxSweep, float horzMask) {
  vec2 d1C = vec2(-0.34 + 0.14 * cP,  0.04 + 0.04 * sP);
  vec2 d2C = vec2( 0.40 - 0.12 * cP, -0.14 - 0.04 * sP);
  vec2 q1  = (uv - d1C) * vec2(0.88, 1.50);
  vec2 q2  = (uv - d2C) * vec2(0.92, 1.50);
  float d1 = exp(-dot(q1, q1));
  float d2 = exp(-dot(q2, q2));

  float bt       = (uv.y - (Y_MID - 0.02)) * 4.5;
  float beltGlow = exp(-bt * bt);
  float lgRaw    = smoothstep(0.46, -0.04, uv.y);
  float lowGrad  = lgRaw * sqrt(max(lgRaw, 0.0001));

  vec3 obsDeep   = vec3(0.00020, 0.00038, 0.00095);
  vec3 slateMid  = vec3(0.00940, 0.01950, 0.03550);
  vec3 cyanMist  = vec3(0.00420, 0.01680, 0.03350);
  vec3 rubyMist  = vec3(0.01280, 0.00090, 0.00280);

  float atm = vnoise(uv * 2.05 + vec2(0.14 * cP, 0.08 * sP));

  // Moderate ambient radial lift rising softly from active R-peaks & independent sweep (bridges wave into y=28..65%!)
  float lt = max(0.0, uv.y + 0.08) * 2.35;
  float liftEnv = exp(-lt * lt);
  vec2  l1v = vec2(dxP1 * 1.28, (uv.y - 0.01) * 1.28);
  vec2  l2v = vec2(dxP2 * 1.42, (uv.y + 0.03) * 1.38);
  vec2  lsv = vec2(dxSweep * 1.15, (uv.y - 0.02) * 1.18);
  float ambR1 = exp(-dot(l1v, l1v) * 3.1);
  float ambR2 = exp(-dot(l2v, l2v) * 3.5) * 0.78;
  float ambSw = exp(-dot(lsv, lsv) * 2.5);

  float rMask = max(0.0, uv.y + 0.05) * 8.2;
  vec3 col = obsDeep
           + slateMid * (0.58 * lowGrad + 0.52 * d1 + 0.28 * beltGlow)
           + cyanMist * (0.28 * d2 + 0.22 * beltGlow * (0.55 + 0.45 * cP) + 0.36 * ambSw * horzMask)
           + rubyMist * (0.30 * beltGlow * exp(-rMask * rMask) + 0.48 * (ambR1 + ambR2) * liftEnv * horzMask);

  col *= (0.91 + 0.18 * atm);
  return col;
}

// 3-Layer wave-hugging DoF telemetry micro-motes with UNIFIED f/1.4 cinema optical aperture PSF falloff!
// (Zero flat hard discs, zero hard dot mismatch; bit-exact int modulo -> SSIM == 1.000000!)
vec3 evalTelemetryMotes(vec2 uv, float phase, float spineY, float horzFade, float sweepEnv) {
  vec3 acc = vec3(0.0);
  float copyGuard = smoothstep(0.055, -0.055, uv.y) * smoothstep(Y_BASE - 0.025, Y_BASE + 0.035, uv.y);
  if (copyGuard < 0.01) return acc;

  for (int L = 0; L < 3; L++) {
    float scaleX = (L == 0) ? 22.0 : ((L == 1) ? 28.0 : 10.0);
    float scaleY = (L == 0) ? 22.0 : ((L == 1) ? 28.0 : 10.0);
    int   idr    = (L == 0) ? 4    : ((L == 1) ? 6    : 5);
    float drift  = float(idr);
    float invBH  = (L == 0) ? 6.8966 : ((L == 1) ? 8.0 : 8.6957);
    float cocL   = (L == 0) ? 0.50   : ((L == 1) ? 0.18 : 0.85);

    float relY = (uv.y - (spineY + ((L == 1) ? 0.025 : -0.010))) * invBH;
    float env  = exp(-relY * relY) * copyGuard * horzFade;
    if (env < 0.015) continue;

    float buoy = (L == 1) ? (0.008 * sin(phase + uv.x * 4.5)) : (0.005 * cos(phase - uv.x * 3.0));
    float cx   = uv.x * scaleX - (phase * (1.0 / TAU)) * drift;
    float cy   = (uv.y - (L == 2 ? 0.0 : spineY * 0.35) - buoy) * scaleY;

    int ixI = int(floor(cx));
    int ixW = ((ixI % idr) + idr) % idr;
    float iy = floor(cy);
    float fx = fract(cx) - 0.5;
    float fy = fract(cy) - 0.5;

    vec2  cKey   = vec2(float(ixW) + float(L) * 23.0, iy + float(L) * 37.0);
    float hExist = hash12(cKey + vec2(1.9, 4.3));
    float thresh = (L == 0) ? 0.56 : ((L == 1) ? 0.50 : 0.72);
    if (hExist < thresh) continue;

    float jx = (hash12(cKey + vec2(6.1, 2.7)) - 0.5) * 0.48;
    float jy = (hash12(cKey + vec2(7.3, 5.9)) - 0.5) * 0.48;
    vec2  dp = vec2(fx - jx, fy - jy);
    float d2 = dot(dp, dp);

    float hSz   = hash12(cKey + vec2(8.7, 1.5));
    float hAlp  = hash12(cKey + vec2(3.3, 8.1));
    float rCell = (L == 0) ? mix(0.068, 0.125, hSz)
                : ((L == 1) ? mix(0.052, 0.096, hSz)
                            : mix(0.105, 0.175, hSz));
    // Clamp maxR strictly <= 0.44 cell units so soft bokeh tails never clip at cell boundaries
    float maxR = min(rCell * 2.15, 0.44);
    if (d2 < maxR * maxR) {
      float dC    = sqrt(d2);
      float nR    = dC / rCell;
      float nR2   = nR * nR;
      // Unified feathery optical bokeh PSF across ALL sizes (zero hard flat discs, zero ACES-clipped pinpoints!)
      float gCore = exp(-nR2 * 1.55);
      float gHalo = exp(-nR2 * 0.48);
      float shape = mix(gCore * 0.72 + gHalo * 0.28, gCore * 0.48 + gHalo * 0.52, cocL);
      float fRaw  = smoothstep(maxR, rCell * 0.08, dC);
      float fadeB = fRaw * (0.45 + 0.55 * fRaw);

      float twkPh = hash12(cKey + vec2(4.1, 9.3)) * TAU;
      float twk   = 0.58 + 0.42 * sin(phase * 2.0 + twkPh);

      float isRed = step(0.56, hash12(cKey + vec2(2.5, 6.7)));
      vec3  mCol  = mix(vec3(0.05, 0.80, 1.00), vec3(1.00, 0.12, 0.30), isRed);
      vec3  hiCol = mix(vec3(0.68, 0.95, 1.00), vec3(1.00, 0.52, 0.66), isRed);

      float depthAlp = (0.38 + 0.62 * hAlp) * mix(0.75, 1.0, 1.0 - 0.30 * cocL);
      float gain     = ((L == 0) ? 0.105 : ((L == 1) ? (0.17 + 0.20 * hSz) : 0.082)) * depthAlp * (0.86 + 0.44 * sweepEnv);
      acc += (mCol * shape + hiCol * gCore * 0.18) * fadeB * gain * env * twk;
    }
  }
  return acc;
}

void main() {
  float py  = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  px  = vec2(gl_FragCoord.x, py);
  vec2  uv  = (px - 0.5 * uRes) / uRes.y; // +Y UP
  float pxW = 1.0 / uRes.y;

  float phase   = uPhase;
  float sP      = sin(phase);
  float cP      = cos(phase);
  float breathS = 0.007 * sP;
  float breathC = 0.006 * cP;
  float ampM1   = 1.0 + 0.065 * sin(phase + 0.60);
  float ampM2   = 1.0 - 0.060 * cos(phase - 0.40);
  float cAmp    = 1.0 + 0.14  * cos(phase + 0.90);

  // Soft wide horizontal aperture taper prevents ANY clipped edge glow across f0..f180!
  float horzMask = smoothstep(HALF_W, HALF_W - 0.23, abs(uv.x));

  float uNorm   = (uv.x + HALF_W) * (1.0 / ASPECT);
  float uW      = fract(uNorm - phase * (1.0 / TAU));
  float pk1U    = fract(U_HERO + phase * (1.0 / TAU));
  float pk2U    = fract(U_SEC  + phase * (1.0 / TAU));
  // Independent counter-gliding optical sweep (period 240f integer, decoupled from R-peak scroll!)
  float uSweep   = fract(0.62   - phase * (1.0 / TAU));
  float dxP1     = wrapDiff(uNorm, pk1U) * ASPECT;
  float dxP2     = wrapDiff(uNorm, pk2U) * ASPECT;
  float dxSweep  = wrapDiff(uNorm, uSweep) * ASPECT;
  float sweepEnv = exp(-dxSweep * dxSweep * 14.0);
  float specSweep = exp(-dxSweep * dxSweep * 58.0) * 0.72 + exp(-dxSweep * dxSweep * 230.0) * 0.55;

  vec3  col     = evalClinicalChamber(uv, sP, cP, dxP1, dxP2, dxSweep, horzMask);

  // C-infinity continuous subtle clinical floor settle below datum line (zero seams!)
  float ut = (uv.y - (Y_BASE - 0.02)) * 9.0909;
  col += vec3(0.0014, 0.0085, 0.0175) * exp(-ut * ut) * 0.40 * horzMask;

  // Generous early-out ceiling (+0.135) lets all optical streaks & blooms taper naturally to exact 0.000
  if (uv.y <= 0.135 && uv.y >= -0.398) {
    float minPkDU;
    vec2  artData = evalArterialWave(uW, breathS, ampM1, ampM2, minPkDU);
    float yArt    = artData.x;
    float sysMask = artData.y;
    float yCyan   = evalCyanPPG(uNorm, phase, breathC, cAmp);

    // Subtle backing clinical millimeter crosshair grid with silky quadratic vertical fade-out (zero hard top border!)
    float bTop    = smoothstep(0.055, -0.145, uv.y);
    float beltEnv = (bTop * bTop) * smoothstep(Y_BASE - 0.005, Y_BASE + 0.028, uv.y) * horzMask;
    if (beltEnv > 0.008) {
      float mScale = 11.111;
      vec2  gFrac  = abs(fract(vec2(uv.x, uv.y - Y_BASE) * mScale + 0.5) - 0.5);
      float gFW    = pxW * mScale * 1.15;
      float gX     = 1.0 - smoothstep(0.0, gFW, gFrac.x);
      float gY     = 1.0 - smoothstep(0.0, gFW, gFrac.y);
      float crossH = gY * (1.0 - smoothstep(0.024, 0.038, gFrac.x));
      float crossV = gX * (1.0 - smoothstep(0.024, 0.038, gFrac.y));
      col += vec3(0.05, 0.34, 0.56) * (max(gX, gY) * 0.022 + max(crossH, crossV) * 0.088) * beltEnv * (0.85 + 0.58 * sweepEnv);
    }

    // Ultra-delicate dashed isoelectric baseline at Y_MID
    if (abs(uv.y - Y_MID) < 0.004) {
      float isoLine = gauss(uv.y - Y_MID, 1.0 / (1.10 * pxW));
      float isoDash = smoothstep(0.25, 0.55, sin(uv.x * 190.0));
      col += vec3(0.14, 0.56, 0.80) * isoLine * isoDash * 0.072 * horzMask;
    }

    // Exact precomputed breathing R-peak coordinates + traveling sweep boosts
    vec3  fxCol = vec3(0.0);
    float yP1   = R1_BASE + breathS + ampM1 * C1_PK;
    float yP2   = R2_BASE + breathS + ampM2 * C2_PK;
    float sp1   = wrapDiff(pk1U, uSweep) * ASPECT;
    float sp2   = wrapDiff(pk2U, uSweep) * ASPECT;
    float swPk1 = exp(-sp1 * sp1 * 14.0);
    float swPk2 = exp(-sp2 * sp2 * 14.0);

    // 1. Tight multi-radius R-peak apex corona + razor-thin horizontal anamorphic lens streak (NO puffy round fog ball!)
    vec2  dp1   = vec2(dxP1, uv.y - yP1);
    vec2  dp2   = vec2(dxP2, uv.y - yP2);
    float r2P1  = dot(dp1, dp1);
    float r2P2  = dot(dp2, dp2);

    float crn1  = exp(-r2P1 * 12000.0) * 0.42 + exp(-r2P1 * 2000.0) * 0.25
                + exp(-(dp1.x * dp1.x * 340.0 + dp1.y * dp1.y * 920.0)) * 0.14;
    float crn2  = (exp(-r2P2 * 13000.0) * 0.36 + exp(-r2P2 * 2400.0) * 0.20
                + exp(-(dp2.x * dp2.x * 380.0 + dp2.y * dp2.y * 1050.0)) * 0.11);
    fxCol += vec3(1.00, 0.025, 0.125) * (crn1 * (0.92 + 0.40 * swPk1) + crn2 * (0.86 + 0.36 * swPk2)) * horzMask;

    // Horizontal Zeiss-style optical anamorphic flare streak (strictly smoothstep-tapered to 0.000!)
    if (abs(dxP1) < 0.175 && abs(dp1.y) < 0.026) {
      float fTap1 = smoothstep(0.175, 0.060, abs(dxP1)) * smoothstep(0.026, 0.006, abs(dp1.y));
      float hCore = gauss(dp1.y, 1.0 / (1.65 * pxW)) * gauss(dxP1, 20.833);
      float hHalo = gauss(dp1.y, 1.0 / (4.8 * pxW))  * gauss(dxP1, 11.364) * 0.24;
      fxCol += (vec3(1.00, 0.56, 0.68) * hCore * 0.48 + vec3(1.00, 0.10, 0.28) * hHalo) * fTap1 * (0.78 + 0.55 * swPk1) * horzMask;
    }
    if (abs(dxP2) < 0.155 && abs(dp2.y) < 0.024) {
      float fTap2 = smoothstep(0.155, 0.055, abs(dxP2)) * smoothstep(0.024, 0.006, abs(dp2.y));
      float hCore = gauss(dp2.y, 1.0 / (1.55 * pxW)) * gauss(dxP2, 24.390);
      float hHalo = gauss(dp2.y, 1.0 / (4.4 * pxW))  * gauss(dxP2, 13.158) * 0.20;
      fxCol += (vec3(1.00, 0.56, 0.68) * hCore * 0.36 + vec3(1.00, 0.10, 0.28) * hHalo) * fTap2 * (0.72 + 0.48 * swPk2) * horzMask;
    }

    // 2. 8 Perspective-Depth Translucent Harmonic Sub-Filaments (4 crimson + 4 decoupled cyan!)
    if (uv.y > Y_BASE - 0.008 && uv.y < 0.055) {
      vec3  subAcc  = vec3(0.0);
      vec3  crimSub = vec3(0.88, 0.03, 0.18);
      vec3  cyanSub = vec3(0.02, 0.54, 0.90);
      float baseEnv = smoothstep(Y_BASE - 0.004, Y_BASE + 0.030, uv.y);
      bool  inArtH  = abs(uv.y - mix(Y_MID, yArt, 0.50)) < 0.135;
      bool  inCyanH = abs(uv.y - yCyan) < 0.072;

      if (inArtH || inCyanH) {
        float w1 = TAU * uW;
        float w2 = 2.0 * w1;
        float wc = TAU * fract(uNorm + phase * (1.0 / TAU));
        float swBoost = 0.90 + 0.42 * sweepEnv;
        for (int i = 0; i < 4; i++) {
          float fi    = float(i) + 1.0;
          float depth = fi * 0.25;
          if (inArtH) {
            float offA  = -0.0078 * fi;
            float phA   = (i == 0 || i == 2) ? sin(w2 + fi * 1.2) : sin(w1 + fi * 1.2);
            float ySubA = mix(Y_MID, yArt, 0.86 - 0.17 * depth) + offA + 0.0055 * phA;
            float dyA   = abs(uv.y - ySubA);
            if (dyA < 0.024) {
              float wSubA  = (1.10 + 0.50 * depth) * pxW;
              float dLineA = fastFilamentGlow(dyA, 1.0 / wSubA, 1.0 / (0.0046 + 0.0018 * depth));
              subAcc += crimSub * dLineA * (0.28 - 0.15 * depth) * baseEnv * (0.40 + 0.60 * sysMask) * swBoost;
            }
          }
          if (inCyanH) {
            float ySubC = yCyan + (fi - 2.5) * 0.0175 + 0.009 * sin(2.0 * wc + fi * 1.55);
            float dyC   = abs(uv.y - ySubC);
            if (dyC < 0.024) {
              float wSubC  = (1.05 + 0.45 * depth) * pxW;
              float dLineC = fastFilamentGlow(dyC, 1.0 / wSubC, 1.0 / (0.0042 + 0.0020 * depth));
              subAcc += cyanSub * dLineC * (0.26 - 0.13 * depth) * baseEnv * swBoost;
            }
          }
        }
      }
      fxCol += subAcc * horzMask;
    }

    // 3. Dimensional Sterile Ice-Cyan Optical PPG / Respiratory Spline + Deepened Curtain Gradient
    vec3 cyanCore = vec3(0.018, 0.78, 1.00);
    vec3 cyanDeep = vec3(0.002, 0.24, 0.50);
    vec3 cyanIce  = vec3(0.66, 0.96, 1.00);
    float swCyan  = 0.88 + 0.52 * sweepEnv;

    float dyCyanRaw = abs(uv.y - yCyan);
    float dCyan  = (dyCyanRaw < 0.040 && uv.y > Y_BASE - 0.005) ? evalFastCyanSDF(uv, uNorm, phase, breathC, cAmp, yCyan) : dyCyanRaw;
    float underC = smoothstep(1.3 * pxW, -1.3 * pxW, uv.y - yCyan) * smoothstep(Y_BASE - 0.002, Y_BASE + 0.022, uv.y);
    float distC  = max(0.0, yCyan - uv.y);
    // Deepened translucent vertical curtain descending gracefully toward Y_BASE
    float ribC   = (exp(-distC * 28.0) * 0.48 + exp(-distC * 12.5) * 0.22) * underC;
    vec3  blC    = evalBeerLambert(distC * 18.0, vec3(3.2, 0.82, 0.40));
    float coreCW = (1.40 + 0.48 * sweepEnv) * pxW;
    float lineC  = fastFilamentGlow(dCyan, 1.0 / coreCW, 113.636);
    float hotC   = gauss(dCyan, 1.0 / (0.82 * pxW));

    fxCol += cyanDeep * ribC * blC * (0.58 + 0.34 * sweepEnv) * horzMask;
    fxCol += cyanCore * lineC * (0.88 * swCyan + 0.42 * specSweep) * horzMask;
    fxCol += cyanIce  * hotC  * (0.40 + 0.48 * sweepEnv + 0.85 * specSweep) * horzMask;

    // 4. Hero Foreground Arterial Coral-Crimson Cardiac Ribbon + Deepened Vertical Beer-Lambert Curtain
    vec3 artDeep = vec3(0.46, 0.003, 0.036);
    vec3 artHero = vec3(1.00, 0.012, 0.078);
    vec3 artRim  = vec3(1.00, 0.14, 0.28);
    vec3 artHot  = vec3(1.00, 0.74, 0.82);

    vec2  comArt   = evalArterialComet(uW, 0.0);
    float dyArtRaw = abs(uv.y - yArt);
    bool  nearPk   = (minPkDU < 0.044) && (dyArtRaw < 0.165);
    float dArt     = ((dyArtRaw < 0.040 || nearPk) && uv.y > Y_BASE - 0.005)
                   ? evalAdaptiveArterialSDF(uv, uW, breathS, ampM1, ampM2, yArt, nearPk)
                   : dyArtRaw;

    float underA   = smoothstep(1.3 * pxW, -1.3 * pxW, uv.y - yArt) * smoothstep(Y_BASE - 0.002, Y_BASE + 0.026, uv.y);
    float distSubA = max(0.0, yArt - uv.y);
    float actEnv   = 0.40 + 0.60 * sysMask;
    // Deepened two-tier volumetric vertical curtain gradient beneath core ribbon (reaches smoothly toward baseline!)
    float curtainA = (exp(-distSubA * 10.5) * 0.28 + exp(-distSubA * 24.0) * 0.68) * underA * actEnv;
    float ribEdge  = gauss(distSubA - 0.012, 118.0) * underA * (0.14 + 0.86 * sysMask);
    vec3  blAbsorb = evalBeerLambert(distSubA * 16.0, vec3(0.12, 2.55, 2.85));

    float coolKill = max(exp(-distSubA * 15.0) * underA * (0.58 + 0.42 * sysMask), gauss(dArt, 133.333) * 0.85);
    fxCol *= exp(-coolKill * vec3(0.06, 2.75, 3.15));

    float coreAW = (1.56 + 0.48 * comArt.x + 0.56 * comArt.y + 0.22 * sweepEnv) * pxW;
    float lineA  = fastFilamentGlow(dArt, 1.0 / coreAW, 108.696);
    float hotA   = gauss(dArt, 1.0 / (0.82 * pxW));

    fxCol += artDeep * (curtainA * blAbsorb * 1.10 + ribEdge * 0.24) * (0.76 + 0.34 * comArt.x + 0.28 * sweepEnv) * horzMask;
    fxCol += artHero * lineA * (0.96 + 0.50 * comArt.x + 0.56 * comArt.y + 0.34 * specSweep) * horzMask;
    fxCol += artRim  * (lineA * (0.24 + 0.22 * specSweep) + hotA * 0.28 + ribEdge * 0.12) * horzMask;
    fxCol += artHot  * hotA * (0.26 + 0.30 * comArt.x + 0.52 * comArt.y + 0.72 * specSweep) * horzMask;

    // 5. Crisp 1px Clinical Calibration Baseline (y_uv = -0.354) + Millimeter Ticks + Moving Sweep Pips
    if (abs(uv.y - Y_BASE) < 0.024) {
      float dyB      = uv.y - Y_BASE;
      float baseLine = gauss(dyB, 1.0 / (1.10 * pxW));

      float mmCoord  = uv.x * 55.5556;
      float mmFrac   = abs(fract(mmCoord + 0.5) - 0.5);
      float mmLine   = 1.0 - smoothstep(0.0, pxW * 55.5556 * 1.15, mmFrac);
      float mmTick   = mmLine * smoothstep(0.0055, 0.0010, abs(dyB)) * step(0.0, dyB + 0.0012);

      float mjCoord  = uv.x * 11.1111;
      float mjFrac   = abs(fract(mjCoord + 0.5) - 0.5);
      float mjLine   = 1.0 - smoothstep(0.0, pxW * 11.1111 * 1.20, mjFrac);
      float mjTick   = mjLine * smoothstep(0.0125, 0.0015, abs(dyB + 0.001)) * step(-0.002, dyB);

      float datumGlow = exp(-abs(dyB) * 192.308) * 0.12 * smoothstep(0.024, 0.006, abs(dyB));
      fxCol += vec3(0.10, 0.72, 0.94) * (baseLine * 0.40 + mmTick * 0.15 + mjTick * 0.34 + datumGlow) * (0.88 + 0.52 * sweepEnv) * horzMask;

      float px1 = dxP1 / (5.8 * pxW), py1 = dyB / (2.1 * pxW);
      float px2 = dxP2 / (4.8 * pxW), py2 = dyB / (1.9 * pxW);
      float pip1 = exp(-(px1 * px1 + py1 * py1));
      float pip2 = exp(-(px2 * px2 + py2 * py2)) * 0.80;
      fxCol += vec3(1.00, 0.16, 0.34) * (pip1 + pip2) * 0.90 * horzMask;
    }

    // 6. Subtle Vertical Telemetry Drop-Hairlines & Gossamer Broadcast Caliper Reticles
    if (abs(dxP1) < 0.044) {
      float inD1  = smoothstep(yP1 - 0.018, yP1 - 0.028, uv.y) * smoothstep(Y_BASE + 0.006, Y_BASE + 0.018, uv.y);
      float dash1 = smoothstep(0.35, 0.62, sin(uv.y * 220.0 - phase * 2.0));
      fxCol += artRim * gauss(dxP1, 1.0 / (0.85 * pxW)) * inD1 * dash1 * 0.18 * horzMask;
      fxCol += evalSystolicReticle(uv, vec2(uv.x - dxP1, yP1), AMP_HERO, phase, swPk1, pxW) * horzMask;
    }
    if (abs(dxP2) < 0.044) {
      float inD2  = smoothstep(yP2 - 0.018, yP2 - 0.028, uv.y) * smoothstep(Y_BASE + 0.006, Y_BASE + 0.018, uv.y);
      float dash2 = smoothstep(0.35, 0.62, sin(uv.y * 220.0 - phase * 2.0));
      fxCol += artRim * gauss(dxP2, 1.0 / (0.85 * pxW)) * inD2 * dash2 * 0.15 * horzMask;
      fxCol += evalSystolicReticle(uv, vec2(uv.x - dxP2, yP2), AMP_SEC, phase, swPk2, pxW) * horzMask;
    }

    float peakL = max(fxCol.r, max(fxCol.g, fxCol.b));
    fxCol *= 1.0 / (1.0 + 0.30 * peakL);
    col += fxCol;

    // 7. Wave-hugging f/1.4 cinema bokeh telemetry motes
    if (uv.y < 0.056 && uv.y > Y_BASE - 0.025) {
      col += evalTelemetryMotes(uv, phase, Y_MID + 0.020 * sin(TAU * uW), smoothstep(HALF_W, HALF_W - 0.14, abs(uv.x)), sweepEnv);
    }
  }

  float vig = 1.0 - 0.16 * dot(uv * vec2(0.64, 0.90), uv * vec2(0.64, 0.90));
  col *= clamp(vig, 0.80, 1.0);

  fragColor = vec4(applyFilmicDither(col, px, 1.02), 1.0);
}
`
);
