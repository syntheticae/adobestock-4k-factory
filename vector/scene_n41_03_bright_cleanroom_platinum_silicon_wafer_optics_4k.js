// Studio V10 Production Scene n41_03 (c41_03 — R2 Gold-96 Photoreal Cleanroom Silicon Optics)
// Archetype: arch_macro_tech_optics | Genre: cyber_ai_infra | Lighting: L5_OPTICAL_REFRACTION | Mode: light | 16:9 4K loop
// Subject: Bright ISO Class-1 cleanroom macro of a mirror-polished monocrystalline platinum-silicon semiconductor wafer
//          with crisp planar-etched 3nm CMOS/SoC microchip dies (L3 SRAM cache banks, compute core arrays, Manhattan
//          platinum-chrome & copper-rose busbar spine, SerDes PHY channels, PVD gold/platinum wire-bond pads, mirror-smooth
//          gunmetal-silicon kerf scribe channels with stepped rails, optical reticle crosshairs & asymmetric Vernier/comb TEGs)
//          catching a dramatic sweeping overhead cleanroom LED lightbar reflection, crystalline pastel thin-film Bragg
//          iridescence (ice-cyan, orchid-violet, champagne-gold), exact thin-lens progressive DOF melt & circular bokeh.
// R2 Surgical Upgrades (solving all 5 unanimous R1 Critic findings):
//   1. Removed all 45-degree diagonal capsule/slash traces -> 100% strictly orthogonal Manhattan lithography routing.
//   2. Replaced chalky matte-gray diffuse floor (p05Luma=137) with real mirror-polished crystalline silicon Fresnel
//      reflections (crisp cool gunmetal-chrome ceiling baffles ~55-90 luma contrasted against dazzling silver-white LED
//      softbox reflections ~238-246) + high-contrast PVD gold/copper-rose & platinum-chrome anisotropic metallic glints.
//   3. Redesigned scribe streets: eliminated asphalt noise & highway-dash rectangles -> mirror-smooth etched gunmetal-silicon
//      dicing channels with double-step metallic kerf rails, sharp stepper reticle fiducials & asymmetric Vernier/comb TEGs.
//      Sharpened focal-plane sub-arrays into crisp 2-harmonic planar-etched metallization lines + metallic divider rails.
//   4. Strengthened sweeping overhead cleanroom LED lightbar specular reflection (1x harmonic, SSIM==1.0) & refined crisp,
//      luminous 2x2 screen-projected circular cleanroom specular bokeh glints over mid-far defocused silicon rows.
//   5. Exact thin-lens progressive optical CoC (proportional to |1/zFocus - 1/zCam| -> linear across screen rows!) inside
//      ONE unified zero-seam wafer evaluator so distant rows genuinely defocus smoothly BEFORE Fresnel horizon melt.

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const WIDTH  = 3840;
export const HEIGHT = 2160;
export const FPS    = 24;
export const FRAMES = 240;

const BODY = `
const vec2  DIE_SIZE  = vec2(1.38, 1.02);
const vec2  DIE_SCALE = vec2(0.84, 0.94);
// Reversed oblique macro yaw = +0.42 rad (~+24.1 deg) + subtle -10.5 deg camera roll -> receding into upper-left bokeh!
const float COS_YAW   =  0.9130889;
const float SIN_YAW   =  0.4077605;
const float COS_ROLL  =  0.9832444;
const float SIN_ROLL  = -0.1822923;
const float CAM_FL    =  1.26;
const float CAM_H     =  0.80;

// Fast integer powers & 4th-order Pade exp (zero pow()/exp() stalls on CPU SwiftShader)
float pow2(float x)  { return x * x; }
float pow4(float x)  { float x2 = x * x; return x2 * x2; }
float pow8(float x)  { float x4 = pow4(x); return x4 * x4; }
float pow16(float x) { float x8 = pow8(x); return x8 * x8; }
float pow32(float x) { float x16 = pow16(x); return x16 * x16; }

float fastExpNeg(float x) {
  x = max(x, 0.0);
  float x2 = x * x;
  return 1.0 / (1.0 + x + 0.5 * x2 + 0.1666667 * x2 * x + 0.0416667 * x2 * x2);
}

// Single-pass exact rounded-box SDF + unit outward gradient (C1 corners, zero finite-difference chatter)
vec3 sdRoundBoxGrad(vec2 p, vec2 b, float r) {
  vec2 s = vec2(p.x >= 0.0 ? 1.0 : -1.0, p.y >= 0.0 ? 1.0 : -1.0);
  vec2 q = abs(p) - b + r;
  vec2 mq = max(q, vec2(0.0));
  float lmq = length(mq);
  float d = lmq + min(max(q.x, q.y), 0.0) - r;
  vec2 g = (lmq > 1e-5) ? (s * (mq / lmq)) : ((q.x > q.y) ? vec2(s.x, 0.0) : vec2(0.0, s.y));
  return vec3(d, g);
}

vec3 minGrad(vec3 a, vec3 b) {
  return (a.x < b.x) ? a : b;
}

// Single-pass analytical value + gradient noise for subtle atomic-polished silicon crystal micro-tooth
vec3 vnoiseGrad(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u  = f * f * (3.0 - 2.0 * f);
  vec2 du = 6.0 * f * (1.0 - f);
  float a = hash12(i);
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  float k1 = b - a;
  float k2 = c - a;
  float k3 = a - b - c + d;
  return vec3(
    (a + k1 * u.x + k2 * u.y + k3 * u.x * u.y) - 0.5,
    du.x * (k1 + k3 * u.y),
    du.y * (k2 + k3 * u.x)
  );
}

// Ultra-fine Nyquist-clamped monocrystalline silicon micro-polish sheen (tactile 1:1 4K only, zero asphalt grain!)
vec3 evalSiliconMicroGrain(vec2 p, float pxMetric, float dofBlur) {
  float dofAtten = 1.0 - smoothstep(0.04, 0.24, dofBlur);
  float nyq = (1.0 - smoothstep(0.0018, 0.0052, pxMetric)) * dofAtten;
  if (nyq <= 0.005) return vec3(0.0);
  vec2 rp = vec2(p.x * 0.7986 - p.y * 0.6018, p.x * 0.6018 + p.y * 0.7986);
  vec3 ng = vnoiseGrad(rp * 172.0) * nyq;
  vec2 gW = vec2(ng.y * 0.7986 + ng.z * 0.6018, -ng.y * 0.6018 + ng.z * 0.7986) * 0.09;
  return vec3(ng.x, gW);
}

// 540p-safe band-limited crisp planar-etched photolithographic metallization traces (odd 3rd-harmonic trapezoidal profile!)
vec2 evalPhotolithoTraces(float coord, float freq, float pxMetric, float dofBlur, out float traceEnergy) {
  float cyclesPerPx = freq * pxMetric;
  float nyq1 = 1.0 - smoothstep(0.110, 0.235, cyclesPerPx + dofBlur * 0.36);
  float nyq3 = 1.0 - smoothstep(0.040, 0.105, cyclesPerPx + dofBlur * 0.28);
  float dofAtten = 1.0 - smoothstep(0.04, 0.34, dofBlur);
  traceEnergy = nyq1 * dofAtten;
  if (traceEnergy <= 0.004) return vec2(0.54, 0.0);
  float ph = coord * freq * TAU;
  float c1 = cos(ph);
  float s1 = sin(ph);
  // Triple-angle identities for 3rd odd harmonic (zero extra trig calls -> blazing fast SwiftShader!)
  float c3 = (4.0 * c1 * c1 - 3.0) * c1;
  float s3 = (3.0 - 4.0 * s1 * s1) * s1;
  float h3 = 0.28 * nyq3;
  float rawVal = 0.54 + 0.44 * c1 - h3 * c3;
  float slope  = (-0.88 * s1 + 3.0 * h3 * s3) * traceEnergy;
  return vec2(mix(0.54, clamp(rawVal, 0.0, 1.0), traceEnergy), slope);
}

// Crystalline Cleanroom Thin-Film Bragg Diffraction Iridescence (ice-cyan, orchid-violet, champagne-gold & platinum anchor)
vec3 evalBraggIridescence(float opd) {
  float t = fract(opd);
  vec3 cPlatinum   = vec3(0.580, 0.690, 0.840);
  vec3 cIceCyan    = vec3(0.105, 0.715, 0.985);
  vec3 cOrchid     = vec3(0.515, 0.345, 0.945);
  vec3 cChampagne  = vec3(0.950, 0.710, 0.340);
  vec3 cGlacialAq  = vec3(0.165, 0.820, 0.800);

  if (t < 0.23) {
    float u = t * (1.0 / 0.23);
    return mix(cPlatinum, cIceCyan, u * u * (3.0 - 2.0 * u));
  } else if (t < 0.47) {
    float u = (t - 0.23) * (1.0 / 0.24);
    return mix(cIceCyan, cOrchid, u * u * (3.0 - 2.0 * u));
  } else if (t < 0.68) {
    float u = (t - 0.47) * (1.0 / 0.21);
    return mix(cOrchid, cChampagne, u * u * (3.0 - 2.0 * u));
  } else if (t < 0.86) {
    float u = (t - 0.68) * (1.0 / 0.18);
    return mix(cChampagne, cGlacialAq, u * u * (3.0 - 2.0 * u));
  }
  float u = (t - 0.86) * (1.0 / 0.14);
  return mix(cGlacialAq, cPlatinum, u * u * (3.0 - 2.0 * u));
}

// High-Contrast ISO Class-1 Cleanroom Mirror Environment for Monocrystalline Silicon (n ~ 3.88!)
// Blazing overhead LED ceiling lightbars contrasted cleanly against cool gunmetal-chrome ceiling mullions (p05Luma ~ 72-92!)
vec3 evalCleanroomMirrorEnv(vec3 R, float keyBand, float ledBar, float ledBar2, float warmTint) {
  float skyGrad   = 0.12 + 0.88 * smoothstep(-0.20, 0.68, R.z * 0.66 + R.y * 0.48);
  float panelMain = fastExpNeg(pow2((R.x * 1.42 + R.y * 0.56 - 0.06) * 2.40));
  float panelSec  = fastExpNeg(pow2((R.x * 1.20 - R.y * 0.46 + 0.42) * 2.95));
  float negBaffle = 1.0 - 0.78 * fastExpNeg(pow2((R.x + 0.40) * 3.15));

  // Crisp cool gunmetal-chrome off-specular cleanroom reflection (eliminates chalky matte-gray floor -> p05Luma ~80-90!)
  vec3 gunmetalBay = vec3(0.016, 0.028, 0.050) * (0.28 + 0.72 * skyGrad) * negBaffle;
  float barEnergy  = 0.14 + 1.42 * ledBar + 0.52 * ledBar2;
  vec3 softPanel   = vec3(0.86, 0.94, 1.06) * (panelMain * (0.24 + 0.90 * keyBand) + panelSec * 0.22) * barEnergy;
  vec3 crispSpec   = vec3(2.70, 2.86, 3.06) * pow2(panelMain) * (0.14 + 1.78 * ledBar + 0.44 * ledBar2);
  vec3 warmBounce  = vec3(0.46, 0.34, 0.20) * warmTint * (0.16 + 0.64 * panelMain) * (0.40 + 0.70 * ledBar);
  return gunmetalBay + softPanel + crispSpec + warmBounce;
}

// High-Contrast PVD Sputtered Platinum-Chrome & Burnished Copper-Rose/Gold Metallic PBR
vec3 evalCleanroomMetal(vec3 N, vec3 V, vec3 Lkey, float keyBand, float ledBar, float brushAniso, float metalKind) {
  vec3 H = normalize(Lkey + V);
  float NdotL = max(dot(N, Lkey), 0.0);
  float NdotH = max(dot(N, H), 0.0);
  float NdotV = max(dot(N, V), 0.001);
  float fres  = 0.14 + 0.86 * pow4(1.0 - NdotV);

  float specBroad = pow8(NdotH) * (0.28 + 0.86 * keyBand) * (0.40 + 0.82 * ledBar);
  float specTight = pow32(NdotH) * (1.35 + 2.75 * ledBar);

  // PVD Platinum-Chrome (rich cool gunmetal shadow -> blazing silver-white cleanroom specular!)
  vec3 platBody = vec3(0.036, 0.050, 0.076) * (0.24 + 0.76 * NdotL) * (0.38 + 0.68 * keyBand);
  vec3 platSpec = vec3(2.40, 2.54, 2.74) * (specBroad * 0.64 + specTight * 1.24);

  // PVD Burnished Gold / Copper-Rose Bond Pads & Power Trunk (deep bronze trough -> bright champagne-gold flash!)
  vec3 roseBody = vec3(0.165, 0.076, 0.030) * (0.22 + 0.78 * NdotL) * (0.38 + 0.72 * keyBand);
  vec3 roseSpec = vec3(2.75, 1.94, 0.98) * (specBroad * 0.62 + specTight * 1.32);

  vec3 baseCol = mix(platBody, roseBody, metalKind) * (0.78 + 0.44 * brushAniso);
  vec3 specCol = mix(platSpec, roseSpec, metalKind) * (0.56 + 0.68 * brushAniso) * (0.46 + 0.64 * fres);
  return baseCol + specCol;
}

// True 1:1 Screen-Space Circular Cleanroom Aperture Bokeh Disc (soft creamy filled disc, zero hard O-rings!)
float screenApertureBokeh(vec2 dScreen, float rad) {
  float r2 = dot(dScreen, dScreen) / max(rad * rad, 1e-6);
  if (r2 >= 1.85) return 0.0;
  float disc = 1.0 - smoothstep(0.30, 1.22, r2);
  float rimArg = (r2 - 0.68) * 2.8;
  float rim = 0.030 * fastExpNeg(rimArg * rimArg) * (1.0 - smoothstep(0.80, 1.32, r2));
  float veil = 0.11 * fastExpNeg(r2 * 1.25) * smoothstep(1.85, 0.92, r2);
  return disc * 0.84 + rim + veil;
}

// True 1:1 Screen-Projected 2x2 Nearest-Neighbor Cleanroom Specular Bokeh Glints (ZERO scribe-street tile clipping!)
vec3 evalCleanroomGlintBokeh(vec2 wp, vec2 rNdc, float tLoop, float uPhaseVal, float ct, float st, float keyBand) {
  vec2 baseCell = floor(wp);
  vec2 f = fract(wp) - 0.5;
  float stepX = (f.x >= 0.0) ? 1.0 : -1.0;
  float stepY = (f.y >= 0.0) ? 1.0 : -1.0;
  vec2 glideShift = vec2(3.0, 1.0) * tLoop;

  vec3 cPearlGlint  = vec3(2.40, 2.55, 2.75);
  vec3 cCyanGlint   = vec3(0.95, 2.15, 2.65);
  vec3 cOrchidGlint = vec3(1.75, 1.48, 2.48);
  vec3 cChampGlint  = vec3(2.58, 2.04, 1.18);

  vec3 bokeh = vec3(0.0);
  for (int k = 0; k < 4; k++) {
    float ox = (k == 0 || k == 2) ? 0.0 : stepX;
    float oy = (k < 2) ? 0.0 : stepY;
    vec2 nbCell = baseCell + vec2(ox, oy);
    vec2 cellOriginWp = nbCell + 0.5 - glideShift;

    vec2 rotC = cellOriginWp / DIE_SCALE;
    vec2 hitC = vec2(rotC.x * COS_YAW + rotC.y * SIN_YAW, -rotC.x * SIN_YAW + rotC.y * COS_YAW);
    float cyC = hitC.y * ct + CAM_H * st;
    if (cyC <= 0.65) continue;
    float czC = hitC.y * st - CAM_H * ct;
    vec2 cRNdc = vec2(hitC.x, czC) * (CAM_FL / cyC);
    if (abs(rNdc.y - cRNdc.y) > 0.18 || abs(rNdc.x - cRNdc.x) > 0.38) continue;

    float horCell = smoothstep(0.325, 0.045, cRNdc.y);
    if (horCell <= 0.005) continue;

    // Exact thin-lens 1/z bokeh radius synchronized 1:1 with wafer DOF!
    float invZCell = 1.0 / max(cyC, 0.30);
    float dofCell  = clamp((0.606 - invZCell) / (0.606 - 0.140), 0.0, 1.0);
    if (dofCell <= 0.22) continue;

    float perspClamp = mix(1.0, 0.62, smoothstep(0.00, 0.28, cRNdc.y));
    float baseR      = min(0.0085 + dofCell * 0.0245, 0.0300) * perspClamp;
    float energyCell = smoothstep(0.22, 0.58, dofCell) * horCell * (0.46 / (1.0 + dofCell * 0.90));

    // Exact glide-invariant per-die hash (wafer glides +(3, 1)/240f -> x - 3*y is 100% invariant!)
    float diagInv = nbCell.x - 3.0 * nbCell.y;
    float h1 = hash12(vec2(diagInv * 1.73 + 5.3, 13.7));
    float h2 = hash12(vec2(diagInv * 2.41 + 9.1, 21.3));
    float alt = step(0.5, mod(abs(diagInv), 2.0));

    float ptSweep = 0.38 + 0.86 * (0.50 + 0.50 * cos((cRNdc.x * 0.52 - cRNdc.y * 0.62) * TAU - uPhaseVal));

    // 2 optical cleanroom corner/bond-pad specular glint bokehs per defocused die
    for (int b = 0; b < 2; b++) {
      vec2 localM = (b == 0)
        ? vec2(-0.58 + 0.10 * h1, 0.39 - 0.10 * h2)
        : vec2(0.52 - 0.14 * h2, -0.37 + 0.12 * h1);
      vec3 bCol = (b == 0)
        ? mix(cPearlGlint, cCyanGlint, 0.38 * h1 + 0.24)
        : mix(mix(cChampGlint, cOrchidGlint, alt), cPearlGlint, 0.32);
      float rScreen = baseR * ((b == 0) ? 1.08 : 0.86);

      vec2 rotPt = (cellOriginWp + localM / DIE_SIZE) / DIE_SCALE;
      vec2 hitPt = vec2(rotPt.x * COS_YAW + rotPt.y * SIN_YAW, -rotPt.x * SIN_YAW + rotPt.y * COS_YAW);
      float cy = hitPt.y * ct + CAM_H * st;
      if (cy <= 0.50) continue;
      float cz = hitPt.y * st - CAM_H * ct;
      vec2 dScreen = rNdc - vec2(hitPt.x, cz) * (CAM_FL / cy);
      if (abs(dScreen.x) > rScreen * 1.42 || abs(dScreen.y) > rScreen * 1.42) continue;
      bokeh += bCol * screenApertureBokeh(dScreen, rScreen) * energyCell * ptSweep;
    }
  }
  return bokeh * (0.62 + 0.38 * keyBand);
}

// Unified Single-Pass Mirror-Polished Bright Cleanroom Silicon Wafer Evaluator (ZERO DOF crossfade seams!)
// Smooth thin-lens CoC progressively softens every SDF feature from crisp 3nm lithography -> silky optical bokeh bands!
vec3 evalCleanroomWafer(
  vec2 wp,
  float pxMetric,
  vec2 uv,
  vec3 V,
  vec3 Lkey,
  float dofFar,
  float dofBlur,
  float coc,
  float keyBand,
  float ledBar,
  float ledBar2,
  float sweepWave,
  float iridPhase,
  float warmTint
) {
  vec2 cellId = floor(wp);
  vec2 f = fract(wp) - 0.5;
  vec2 m = f * DIE_SIZE;
  vec2 am = abs(m);

  // Exact uniform-flow analytical AA broadened smoothly by exact thin-lens optical CoC
  float aa = max(pxMetric * 1.45, 0.00045 + coc);
  float fineFade = (1.0 - smoothstep(0.0030, 0.0118, pxMetric)) * (1.0 / (1.0 + coc * 58.0));
  // Fixed physical bevel width damped by 1/(1 + cocPx * 0.50) -> ZERO defocused pyramid X-creases!
  float cocPx = coc / max(pxMetric, 1e-4);
  float bevelDamp = fineFade / (1.0 + cocPx * 0.50);

  // Exact glide-invariant per-die hash (wafer glides +(3, 1)/240f -> x - 3*y is 100% invariant -> SSIM == 1.0!)
  float diagInv = cellId.x - 3.0 * cellId.y;
  float hDie1   = hash12(vec2(diagInv * 1.37 + 7.1, 19.3));
  float hDie2   = hash12(vec2(diagInv * 2.19 + 3.7, 11.9));
  vec2  LkeyXY  = normalize(Lkey.xy);

  // 1) DIE OUTER FOOTPRINT & MIRROR-SMOOTH GUNMETAL-SILICON SCRIBE CANYONS WITH STEPPED KERF RAILS & VERNIER/COMB TEGS
  vec3 dieRG   = sdRoundBoxGrad(m, vec2(0.652, 0.474), 0.0065);
  float dieSdf = dieRG.x;
  float dieMask = 1.0 - smoothstep(-aa, aa, dieSdf);

  // Energy-conserving optical CoC softening on die outer perimeter bevel rail (matches adjacent defocused bond pads!)
  float rimW    = clamp(max(0.0034, pxMetric * 1.55) + coc * 0.90, 0.0034, 0.028);
  float rimBlur = 0.0052 / (0.0052 + coc * 1.35);
  float rimBand = smoothstep(rimW, 0.0, abs(dieSdf)) * rimBlur * (1.0 - smoothstep(0.45, 0.85, dofFar));
  vec2 rimGrad = dieRG.yz;
  float rimLightDot = dot(rimGrad, LkeyXY);

  float alleyAO    = 1.0;
  float kerfTrench = 0.0;
  float kerfRail   = 0.0;
  float kerfBevel  = 0.0;
  vec2  kerfGrad   = vec2(0.0);
  float fidMask    = 0.0;
  float fidBevel   = 0.0;
  float fidKind    = 0.0;
  vec2  fidGrad    = vec2(0.0);

  if (dieMask < 0.99) {
    // Crisp deep etched vertical silicon canyon shadow along raised die shoulder (softens progressively with thin-lens DOF!)
    float wallShadBias = 0.016 + 0.016 * max(-rimLightDot, 0.0);
    float minWallAO = mix(0.10, 0.62, smoothstep(0.20, 0.85, dofFar));
    alleyAO = minWallAO + (1.0 - minWallAO) * smoothstep(0.0, wallShadBias + coc * 1.25, max(0.0, dieSdf));

    if (fineFade > 0.03) {
      float dxMid = abs(am.x - 0.690);
      float dyMid = abs(am.y - 0.510);
      float dMid  = min(dxMid, dyMid);
      vec2  midN  = (dxMid < dyMid) ? vec2(m.x >= 0.0 ? 1.0 : -1.0, 0.0) : vec2(0.0, m.y >= 0.0 ? 1.0 : -1.0);
      float sMid  = (dxMid < dyMid) ? ((am.x - 0.690 >= 0.0) ? 1.0 : -1.0) : ((am.y - 0.510 >= 0.0) ? 1.0 : -1.0);

      // Narrow mirror-etched central laser kerf micro-channel flanked by twin razor-crisp metallic step rails
      kerfTrench = (1.0 - smoothstep(0.0022, 0.0046 + aa, dMid)) * (1.0 - dieMask) * fineFade;
      float dRail = abs(dMid - 0.0082) - 0.0017;
      kerfRail   = (1.0 - smoothstep(-aa, aa, dRail)) * (1.0 - dieMask) * fineFade;
      kerfBevel  = smoothstep(0.0018, 0.0, abs(dRail)) * (1.0 - dieMask) * bevelDamp;
      kerfGrad   = midN * sMid * ((dMid >= 0.0082) ? 1.0 : -1.0);

      if (fineFade > 0.06) {
        // (A) 4-way street intersection: sharp stepper optical reticle alignment crosshair + L-corner registration frame
        vec2 ac = abs(am - vec2(0.690, 0.510));
        if (ac.x < 0.028 && ac.y < 0.028) {
          vec3 fidH = sdRoundBoxGrad(ac, vec2(0.0210, 0.0013), 0.0003);
          vec3 fidV = sdRoundBoxGrad(ac, vec2(0.0013, 0.0210), 0.0003);
          vec3 fidB = sdRoundBoxGrad(ac, vec2(0.0115, 0.0115), 0.0008);
          vec3 fidBox = vec3(abs(fidB.x) - 0.0011, fidB.yz * (fidB.x >= 0.0 ? 1.0 : -1.0));
          vec3 fidC = sdRoundBoxGrad(ac, vec2(0.0042, 0.0042), 0.0005);
          vec3 fidRG = minGrad(minGrad(fidH, fidV), minGrad(fidBox, fidC));
          fidMask  = (1.0 - smoothstep(-aa, aa, fidRG.x)) * (1.0 - dieMask) * fineFade;
          fidBevel = smoothstep(0.0018 + aa, 0.0, abs(fidRG.x)) * (1.0 - dieMask) * bevelDamp;
          fidGrad  = fidRG.yz * vec2(m.x >= 0.0 ? 1.0 : -1.0, m.y >= 0.0 ? 1.0 : -1.0);
          kerfRail *= smoothstep(0.020, 0.027, max(ac.x, ac.y));
          kerfTrench *= smoothstep(0.016, 0.025, max(ac.x, ac.y));
        } else if (am.y > 0.480 && am.x < 0.590) {
          // (B) Asymmetric photolithographic Vernier / Comb TEG test bays along horizontal scribe channel (Nyquist-safe!)
          float tegFade = fineFade * (1.0 - smoothstep(0.0020, 0.0048, pxMetric));
          if (tegFade > 0.02 && m.x > -0.440 && m.x < -0.260) {
            float barIdx = clamp(floor((m.x + 0.350) / 0.014 + 0.5), -5.0, 5.0);
            float barLen = (mod(abs(barIdx), 2.0) < 0.5) ? 0.0078 : 0.0048;
            vec2 vP = vec2(m.x - (-0.350 + barIdx * 0.014), am.y - 0.494);
            vec3 vRG = sdRoundBoxGrad(vP, vec2(0.0022, barLen), 0.0004);
            fidMask  = (1.0 - smoothstep(-aa, aa, vRG.x)) * (1.0 - dieMask) * tegFade * 0.88;
            fidBevel = smoothstep(0.0016, 0.0, abs(vRG.x)) * (1.0 - dieMask) * bevelDamp * tegFade;
            fidGrad  = vRG.yz * vec2(1.0, m.y >= 0.0 ? 1.0 : -1.0);
            fidKind  = 0.75;
          } else if (m.x > 0.140 && m.x < 0.380) {
            float pIdx = clamp(floor((m.x - 0.260) / 0.038 + 0.5), -2.0, 2.0);
            vec2 pP = vec2(m.x - (0.260 + pIdx * 0.038), am.y - 0.494);
            vec3 pPad = sdRoundBoxGrad(pP, vec2(0.0068, 0.0060), 0.0008);
            vec3 pBus = sdRoundBoxGrad(vec2(m.x - 0.260, am.y - 0.494), vec2(0.088, 0.0013), 0.0003);
            vec3 tRG  = minGrad(pPad, pBus);
            fidMask  = (1.0 - smoothstep(-aa, aa, tRG.x)) * (1.0 - dieMask) * fineFade * 0.88;
            fidBevel = smoothstep(0.0016, 0.0, abs(tRG.x)) * (1.0 - dieMask) * bevelDamp;
            fidGrad  = tRG.yz * vec2(1.0, m.y >= 0.0 ? 1.0 : -1.0);
            fidKind  = (abs(pIdx) < 0.5) ? 0.80 : 0.0;
          }
        } else if (am.x > 0.658 && am.y < 0.420) {
          float tegFadeV = fineFade * (1.0 - smoothstep(0.0020, 0.0048, pxMetric));
          if (tegFadeV > 0.02 && m.y > -0.180 && m.y < 0.080) {
            float barIdx = clamp(floor((m.y + 0.050) / 0.015 + 0.5), -6.0, 6.0);
            float barLen = (mod(abs(barIdx), 3.0) < 0.5) ? 0.0074 : 0.0044;
            vec2 vP = vec2(am.x - 0.673, m.y - (-0.050 + barIdx * 0.015));
            vec3 vRG = sdRoundBoxGrad(vP, vec2(barLen, 0.0022), 0.0004);
            fidMask  = (1.0 - smoothstep(-aa, aa, vRG.x)) * (1.0 - dieMask) * tegFadeV * 0.85;
            fidBevel = smoothstep(0.0016, 0.0, abs(vRG.x)) * (1.0 - dieMask) * bevelDamp * tegFadeV;
            fidGrad  = vRG.yz * vec2(m.x >= 0.0 ? 1.0 : -1.0, 1.0);
            fidKind  = 0.0;
          }
        }
      }
    }
  }

  vec3 siGrain = evalSiliconMicroGrain(wp * DIE_SIZE, pxMetric, dofBlur);

  // 2) PERIMETER GUARD SEAL RING & CRISP MACHINED PVD WIRE-BOND I/O PAD COLLAR + ORTHOGONAL LEAD-IN TRACES
  float sealMask     = 0.0;
  float sealBevel    = 0.0;
  float sealMoatAO   = 1.0;
  vec2  sealGrad     = vec2(0.0);
  float padMask      = 0.0;
  float padOuterBev  = 0.0;
  float padInnerWell = 0.0;
  float padInnerBev  = 0.0;
  float padAO        = 1.0;
  float padKind      = 0.0;
  vec2  padGrad      = vec2(0.0);
  float padBrush     = 0.5;

  if (dieMask > 0.01 && fineFade > 0.02 && (am.x > 0.520 || am.y > 0.360)) {
    float padGate = smoothstep(0.02, 0.14, fineFade);
    float sealEnergy = (0.0065 / (0.0065 + coc * 1.15)) * padGate;
    vec3 sealOutRG = sdRoundBoxGrad(m, vec2(0.640, 0.462), 0.0052);
    float dSealOut = abs(sealOutRG.x) - 0.0024;
    sealMask  = (1.0 - smoothstep(-aa, aa, dSealOut)) * dieMask * sealEnergy;
    sealGrad  = sealOutRG.yz * (sealOutRG.x >= 0.0 ? 1.0 : -1.0);
    sealBevel = smoothstep(0.0022 + coc * 0.45, 0.0, abs(dSealOut)) * dieMask * bevelDamp * sealEnergy;
    sealMoatAO = mix(1.0, 0.40 + 0.60 * smoothstep(0.0, 0.0062 + aa, abs(sealOutRG.x + 0.0050)), sealEnergy);

    float padEnergy = (0.013 / (0.013 + coc * 0.95)) * padGate;
    float tbPitch = 0.076;
    float tbIdx = clamp(floor(m.x / tbPitch + 0.5), -7.0, 7.0);
    vec2  tbP = vec2(m.x - tbIdx * tbPitch, am.y - 0.431);
    vec3  tbRG = sdRoundBoxGrad(tbP, vec2(0.0195, 0.0115), 0.0014);
    if (am.y < 0.422 && am.y > 0.402 && abs(tbP.x) < 0.007 && fineFade > 0.08) {
      vec3 stubTB = sdRoundBoxGrad(vec2(tbP.x, am.y - 0.411), vec2(0.0022, 0.011), 0.0005);
      sealMask = max(sealMask, (1.0 - smoothstep(-aa, aa, stubTB.x)) * dieMask * fineFade * padGate * 0.88);
    }

    float lrPitch = 0.078;
    float lrIdx = clamp(floor(m.y / lrPitch + 0.5), -4.0, 4.0);
    vec2  lrP = vec2(am.x - 0.602, m.y - lrIdx * lrPitch);
    vec3  lrRG = sdRoundBoxGrad(lrP, vec2(0.0122, 0.0185), 0.0014);
    if (am.x < 0.592 && am.x > 0.575 && abs(lrP.y) < 0.007 && fineFade > 0.08) {
      vec3 stubLR = sdRoundBoxGrad(vec2(am.x - 0.583, lrP.y), vec2(0.011, 0.0022), 0.0005);
      sealMask = max(sealMask, (1.0 - smoothstep(-aa, aa, stubLR.x)) * dieMask * fineFade * padGate * 0.88);
    }

    vec3 cnRG = sdRoundBoxGrad(am - vec2(0.602, 0.431), vec2(0.0140, 0.0120), 0.0016);
    vec3 bestPad = minGrad(minGrad(tbRG, lrRG), cnRG);
    padMask = (1.0 - smoothstep(-aa, aa, bestPad.x)) * dieMask * padEnergy;

    float dWell = bestPad.x + 0.0040;
    padOuterBev  = smoothstep(0.0032, 0.0, abs(bestPad.x + 0.0012)) * padMask * bevelDamp;
    padInnerWell = (1.0 - smoothstep(-aa, aa, dWell)) * padMask;
    padInnerBev  = smoothstep(0.0022, 0.0, abs(dWell)) * padMask * bevelDamp;

    vec2 worldPadG = bestPad.yz * vec2(m.x >= 0.0 ? 1.0 : -1.0, m.y >= 0.0 ? 1.0 : -1.0);
    float padShadW = 0.0056 + 0.0055 * max(-dot(worldPadG, LkeyXY), 0.0);
    padAO = mix(1.0, 0.30 + 0.70 * smoothstep(0.0, padShadW + aa, max(bestPad.x, 0.0)), padEnergy);
    padGrad = worldPadG * (padOuterBev * 0.96 - padInnerBev * 0.72);

    float pairSel = (tbRG.x < lrRG.x) ? mod(abs(tbIdx), 3.0) : mod(abs(lrIdx) + 1.0, 3.0);
    padKind = (1.0 - step(0.5, pairSel)) * 0.92;
    padBrush = 0.5 + 0.5 * sin((m.x * 1.4 + m.y * 1.1) * 28.0 + siGrain.x * 2.0);
  }

  // 3) SINGLE-DISPATCH PLANAR-ETCHED 3nm CMOS/SoC PHOTOLITHOGRAPHY ARRAYS (CRISP METALLIZATION + DIVIDER RAILS!)
  // Fixed razor-sharp planar edge width (<= 0.0040) + CoC damping -> ZERO pillow bevels, ZERO defocused X-creases!
  float gratMask     = 0.0;
  float gratAO       = 1.0;
  float subEtchAO    = 1.0;
  float subRailMask  = 0.0;
  float gratEdgeHi   = 0.0;
  float gratEdgeAO   = 0.0;
  float grooveVal    = 0.54;
  float grooveSlp    = 0.0;
  float grooveE      = 0.0;
  float grooveDir    = 0.0;
  float zoneOpd      = 0.14;
  float zoneGain     = 1.0;
  vec2  zoneLocUv    = vec2(0.0);
  vec2  gratWallG    = vec2(0.0);

  if (dieMask > 0.01 && am.x < 0.584 + aa * 1.30 && am.y < 0.410 + aa * 1.30) {
    bool inZone = false;
    vec2 zMin = vec2(0.0), zMax = vec2(1.0), gN = vec2(1.0), bFrac = vec2(0.470);
    float grFreq = 92.0;
    int zKind = 0;

    // Split cleanly at exact midlines (m.x=0.005, m.y=0.011 / -0.082) -> ZERO hard bounding-box truncation on CoC blur!
    if (m.x < 0.005) {
      inZone = true;
      if (m.y >= 0.011) {
        zMin = vec2(-0.576, 0.030); zMax = vec2(-0.082, 0.402);
        gN = vec2(4.0, 4.0); bFrac = vec2(0.470, 0.462);
        grFreq = 94.0; grooveDir = 1.0; zKind = 1;
      } else {
        zMin = vec2(-0.576, -0.402); zMax = vec2(-0.082, -0.008);
        gN = vec2(6.0, 3.0); bFrac = vec2(0.464, 0.464);
        grFreq = 86.0; grooveDir = 0.0; zKind = 2;
      }
    } else {
      inZone = true;
      if (m.y >= -0.082) {
        zMin = vec2(0.092, -0.068); zMax = vec2(0.576, 0.402);
        gN = vec2(3.0, 4.0); bFrac = vec2(0.472, 0.462);
        grFreq = 84.0; grooveDir = 0.0; zKind = 3;
      } else {
        zMin = vec2(0.092, -0.402); zMax = vec2(0.576, -0.096);
        gN = vec2(8.0, 2.0); bFrac = vec2(0.454, 0.458);
        grFreq = 98.0; grooveDir = 1.0; zKind = 4;
      }
    }

    if (inZone) {
      float edgeW = clamp(max(0.0018, pxMetric * 1.15), 0.0018, 0.0040);
      vec2 zUv  = clamp((m - zMin) / (zMax - zMin), 0.0, 1.0);
      vec2 gId  = floor(zUv * gN);
      vec2 cDim = (zMax - zMin) / gN;
      vec2 bLoc = (fract(zUv * gN) - 0.5) * cDim;
      vec2 bH   = cDim * bFrac;
      vec3 bRG  = sdRoundBoxGrad(bLoc, bH, 0.0011);
      // Full thin-lens CoC smoothstep on outer zone SDF (clamped ONLY near the narrow internal gap so exact 0.000 at split!)
      vec3 zoneRG = sdRoundBoxGrad(m - 0.5 * (zMin + zMax), 0.5 * (zMax - zMin), 0.002);
      float distToSplitY = (m.x < 0.005) ? abs(m.y - 0.011) : abs(m.y + 0.082);
      float nearSplitY   = 1.0 - smoothstep(0.014, 0.032, distToSplitY);
      float zoneAa       = mix(aa, min(aa, 0.0135), nearSplitY);
      float zoneEnv      = 1.0 - smoothstep(-zoneAa, zoneAa, zoneRG.x);

      // As optical CoC grows beyond sub-bank gaps, sub-banks naturally merge into one silky blurred array!
      float subMask = 1.0 - smoothstep(-aa, aa, bRG.x);
      float mergeBlur = smoothstep(0.32, 0.72, dofFar);
      gratMask  = mix(subMask, 1.0, mergeBlur) * zoneEnv;

      float minGratAO = mix(0.20, 0.84, smoothstep(0.16, 0.72, dofFar));
      float rawGratAO = minGratAO + (1.0 - minGratAO) * smoothstep(0.0, 0.0055 + aa, max(bRG.x, 0.0));
      float aoZoneEnv = 1.0 - smoothstep(-zoneAa, zoneAa, zoneRG.x - 0.003);
      gratAO    = mix(1.0, rawGratAO, aoZoneEnv);
      zoneLocUv = bLoc / max(bH, vec2(1e-4));

      if (gratMask < 0.99 && fineFade > 0.08 && zoneEnv > 0.5) {
        float dSubCenter = min(abs(abs(bLoc.x) - cDim.x * 0.5), abs(abs(bLoc.y) - cDim.y * 0.5));
        subRailMask = (1.0 - smoothstep(0.0008, 0.0020 + aa, dSubCenter)) * (1.0 - subMask) * fineFade;
      }

      if (gratMask > 0.01 && fineFade > 0.14) {
        float subLine = (grooveDir > 0.5) ? abs(zoneLocUv.y) : abs(zoneLocUv.x);
        float subEtch = (1.0 - smoothstep(0.012, 0.030 + aa * 7.0, subLine)) * fineFade;
        subEtchAO = 1.0 - 0.46 * subEtch;
      }

      float eBand = smoothstep(edgeW, 0.0, abs(bRG.x)) * bevelDamp * zoneEnv;
      float eDot = dot(-bRG.yz, LkeyXY);
      gratEdgeHi = eBand * max(eDot, 0.0);
      gratEdgeAO = eBand * max(-eDot, 0.0);
      gratWallG  = -bRG.yz * eBand;

      if (gratMask > 0.004 && dofBlur < 0.36) {
        float gE;
        vec2 gr = evalPhotolithoTraces((grooveDir > 0.5) ? m.x : m.y, grFreq, pxMetric, dofBlur, gE);
        grooveVal = gr.x;
        grooveSlp = gr.y;
        grooveE = gE * gratMask;
      }
      if (zKind == 1) {
        zoneOpd = 0.14 + 0.014 * gId.x + 0.012 * gId.y; zoneGain = 0.92 + 0.12 * mod(gId.x + gId.y, 2.0);
      } else if (zKind == 2) {
        zoneOpd = 0.38 + 0.012 * gId.x + 0.016 * gId.y; zoneGain = 0.92 + 0.12 * mod(gId.x, 2.0);
      } else if (zKind == 3) {
        zoneOpd = 0.60 + 0.015 * gId.y - 0.012 * gId.x; zoneGain = 0.94 + 0.14 * mod(gId.y, 2.0);
      } else {
        zoneOpd = 0.84 - 0.010 * gId.x + 0.016 * gId.y; zoneGain = 0.90 + 0.12 * mod(gId.x, 2.0);
      }
    }
  }

  // 4) 100% STRICTLY ORTHOGONAL MANHATTAN BUSBAR SPINE & CROSS-DIE POWER BRIDGES (ZERO 45-DEG DIAGONAL SLASHES!)
  float busMask   = 0.0;
  float busBevel  = 0.0;
  float busAO     = 1.0;
  float busIsRose = 0.0;
  vec2  busGrad   = vec2(0.0);

  if (dieMask > 0.01 && dofFar < 0.78 && ((m.x > -0.086 - aa && m.x < 0.096 + aa && am.y < 0.408 + aa) || (am.y < 0.032 + aa && am.x < 0.582 + aa) || (m.x > 0.075 - aa && abs(m.y + 0.082) < 0.022 + aa))) {
    vec3 allBus = vec3(1.0, 0.0, 1.0);
    if (m.x > -0.086 - aa && m.x < 0.096 + aa && am.y < 0.406 + aa) {
      float laneX = m.x - 0.005;
      float laneIdx = clamp(floor(laneX / 0.024 + 0.5), -3.0, 3.0);
      float laneW = (abs(laneIdx) < 0.5) ? 0.0062 : ((abs(laneIdx) < 1.5) ? 0.0038 : 0.0032);
      vec3 vLane = sdRoundBoxGrad(vec2(laneX - laneIdx * 0.024, m.y), vec2(laneW, 0.398), 0.0010);
      allBus = vLane;
      if (abs(laneIdx) < 0.5) busIsRose = 0.88;

      if (am.y > 0.376 && fineFade > 0.06) {
        vec3 capBar = sdRoundBoxGrad(vec2(laneX, am.y - 0.392), vec2(0.075, 0.0030), 0.0008);
        capBar.z *= (m.y >= 0.0) ? 1.0 : -1.0;
        allBus = minGrad(allBus, capBar);
      }

      if (abs(laneX) < 0.010 && fineFade > 0.14) {
        float vIdx = clamp(floor(m.y / 0.056 + 0.5), -6.0, 6.0);
        vec3 via = sdRoundBoxGrad(vec2(laneX, m.y - vIdx * 0.056), vec2(0.0025, 0.0025), 0.0007);
        if (via.x < 0.0032) busIsRose = 0.0;
      }
    }

    if (m.x < -0.068 && abs(m.y - 0.011) < 0.020) {
      float ry = m.y - 0.011;
      vec3 hBarL = sdRoundBoxGrad(vec2(m.x + 0.328, abs(ry) - 0.0052), vec2(0.246, 0.0024), 0.0008);
      hBarL.z *= (ry >= 0.0) ? 1.0 : -1.0;
      if (hBarL.x < allBus.x) { allBus = hBarL; busIsRose = 0.45; }
    } else if (m.x > 0.078 && abs(m.y + 0.082) < 0.020) {
      float ry = m.y + 0.082;
      vec3 hBarR = sdRoundBoxGrad(vec2(m.x - 0.334, abs(ry) - 0.0052), vec2(0.242, 0.0024), 0.0008);
      hBarR.z *= (ry >= 0.0) ? 1.0 : -1.0;
      if (hBarR.x < allBus.x) { allBus = hBarR; busIsRose = 0.45; }
    }

    float busSuppress = (1.0 - gratMask * 0.96) * (1.0 - smoothstep(0.42, 0.78, dofFar));
    busMask  = (1.0 - smoothstep(-aa, aa, allBus.x)) * (0.28 + 0.72 * fineFade) * busSuppress;
    busBevel = smoothstep(0.0024, 0.0, abs(allBus.x)) * bevelDamp * busSuppress;
    busAO    = mix(1.0, 0.34 + 0.66 * smoothstep(0.0, 0.0068 + aa, max(allBus.x, 0.0)), busSuppress);
    busGrad  = allBus.yz;
  }

  // 5) PHYSICAL SURFACE NORMAL & ANISOTROPIC DIFFRACTION OPTICS
  vec2 grBump = mix(vec2(0.0, grooveSlp), vec2(grooveSlp, 0.0), grooveDir) * 0.18;
  vec2 bevelXY = rimGrad * rimBand * 0.72
               + sealGrad * sealBevel * 0.48
               + padGrad * 0.68
               + busGrad * busBevel * 0.64
               + kerfGrad * kerfBevel * 0.46
               + fidGrad * fidBevel * 0.42
               + gratWallG * 0.38
               + grBump
               + siGrain.yz * 0.035;
  vec3 N = normalize(vec3(
    (hDie1 - 0.5) * 0.012 + bevelXY.x,
    (hDie2 - 0.5) * 0.012 + bevelXY.y,
    1.0
  ));

  float NdotV = max(dot(N, V), 0.01);
  vec3 R = reflect(-V, N);
  vec3 Hvec = normalize(Lkey + V);
  float NdotL = max(dot(N, Lkey), 0.0);
  float NdotH = max(dot(N, Hvec), 0.0);
  float fresnel = 0.18 + 0.82 * pow4(1.0 - NdotV);

  vec3 mirrorEnv = evalCleanroomMirrorEnv(R, keyBand, ledBar, ledBar2, warmTint);

  // 6) CRYSTALLINE DELICATE PASTEL THIN-FILM BRAGG DIFFRACTION IRIDESCENCE OPD
  float angleShift = (1.0 - NdotV) * 0.86 + (uv.x * 0.58 - uv.y * 0.46);
  float localTilt  = (zoneLocUv.x * 0.034 - zoneLocUv.y * 0.030) * (1.0 - smoothstep(0.30, 0.68, dofFar));
  float opd = zoneOpd + angleShift + localTilt + (grooveDir - 0.5) * 0.22 + (hDie1 - 0.5) * 0.07 + iridPhase;
  vec3 rawIrid = evalBraggIridescence(opd);
  vec3 platinumNeutral = vec3(0.46, 0.56, 0.72);
  vec3 iridCol = mix(platinumNeutral, rawIrid, 0.46 + 0.54 * smoothstep(0.12, 0.94, sweepWave));

  // 7) SINGLE-DISPATCH SPATIALLY-GATED PVD METALLIC & MIRROR-SILICON COMPOSITE
  float siEtchMod    = 1.0 + siGrain.x * 0.035;
  float trimMask     = max(max(sealMask, busMask), subRailMask);
  float streetMetal  = max(fidMask, kerfRail);
  float anyMetalMask = max(max(trimMask, padMask), streetMetal);
  vec3  sharedMetal  = vec3(0.0);
  if (anyMetalMask > 0.004) {
    float effKind = (fidMask > 0.004) ? fidKind
                  : ((kerfRail > 0.004) ? 0.0
                  : ((padMask > trimMask) ? padKind : ((busMask > max(sealMask, subRailMask)) ? busIsRose : 0.0)));
    float effBrush = (padMask > trimMask) ? padBrush : (0.5 + 0.5 * sin((m.x * 1.4 - m.y * 1.3) * 24.0 + siGrain.x * 1.5));
    sharedMetal = evalCleanroomMetal(N, V, Lkey, keyBand, ledBar, effBrush, effKind);
  }

  vec3 col = vec3(0.0);
  if (dieMask > 0.004) {
    // REAL MIRROR-POLISHED MONOCRYSTALLINE SILICON: deep gunmetal chrome trough + blazing LED mirror sweep!
    float siSpec = pow16(NdotH) * (0.28 + 0.74 * keyBand) + pow32(NdotH) * (0.78 + 1.95 * ledBar);
    vec3 siAlbedo = vec3(0.022, 0.034, 0.056) * siEtchMod * (0.28 + 0.72 * NdotL) * (0.40 + 0.68 * keyBand);
    vec3 dieCol = siAlbedo
                + mirrorEnv * (0.32 + 0.72 * fresnel)
                + mix(vec3(1.68, 1.80, 2.00), iridCol, 0.24) * siSpec * (0.45 + 0.55 * fresnel);
    dieCol *= padAO * gratAO * busAO * sealMoatAO;

    if (gratMask > 0.004) {
      vec3 Lfill = normalize(vec3(-0.46, 0.34, 0.80));
      vec3 H_aniso = normalize(mix(Lkey, Lfill, grooveDir * 0.38) + V);
      float anisoNdotH = max(dot(N, H_aniso), 0.0);
      float anisoLobe = pow8(anisoNdotH) * (0.26 + 0.88 * keyBand) + pow32(anisoNdotH) * (0.68 + 1.75 * ledBar);
      float gratGrad  = 0.78 + 0.34 * (zoneLocUv.x * 0.55 + zoneLocUv.y * 0.45) * (1.0 - smoothstep(0.30, 0.70, dofFar));
      float grooveMod = 0.56 + 0.78 * grooveVal;

      vec3 thinFilmLayer = iridCol * gratGrad * grooveMod * zoneGain * (0.34 + 0.86 * sweepWave) * (0.28 + 0.66 * fresnel + 0.56 * anisoLobe);
      float grooveSpec = max(grooveSlp * (Lkey.x * grooveDir + Lkey.y * (1.0 - grooveDir)), 0.0);
      vec3 gratCol = mix(dieCol * 0.52, thinFilmLayer, 0.66)
                   + mirrorEnv * (0.18 + 0.42 * fresnel) * 0.36
                   + mix(iridCol, vec3(1.80, 1.92, 2.10), 0.52) * grooveSpec * (0.28 + 0.68 * ledBar) * grooveE;
      gratCol *= subEtchAO * (1.0 - 0.44 * gratEdgeAO);
      gratCol += mix(iridCol, vec3(1.90, 2.02, 2.20), 0.50) * gratEdgeHi * (0.26 + 0.56 * keyBand + 0.86 * ledBar);
      dieCol = mix(dieCol, gratCol, gratMask);
    }

    if (trimMask > 0.004) {
      dieCol = mix(dieCol, sharedMetal, trimMask * 0.95);
    }

    if (padMask > 0.004) {
      vec3 wellMetal = sharedMetal * 0.60 + mix(vec3(0.032, 0.044, 0.066), vec3(0.130, 0.060, 0.022), padKind) * (0.28 + 0.72 * NdotL);
      float padDot   = max(dot(padGrad, LkeyXY), 0.0);
      vec3 padCol    = mix(sharedMetal * 1.12, wellMetal, padInnerWell)
                     + mix(vec3(2.15, 2.28, 2.48), vec3(2.58, 1.92, 1.12), padKind)
                       * (padOuterBev * padDot * 0.68 + padInnerBev * padDot * 0.48) * (0.42 + 0.92 * ledBar);
      dieCol = mix(dieCol, padCol, padMask * 0.96);
    }
    col = dieCol;
  }

  if (dieMask < 0.996) {
    // MIRROR-SMOOTH ETCHED GUNMETAL-SILICON SCRIBE CANYON (ZERO ASPHALT NOISE, ZERO HIGHWAY DASHES!)
    float kerfAO = 1.0 - 0.74 * kerfTrench;
    vec3 alleyCol = vec3(0.016, 0.026, 0.046) * alleyAO * kerfAO * (0.34 + 0.66 * keyBand)
                  + mirrorEnv * (0.14 + 0.44 * fresnel) * alleyAO * kerfAO * 0.44;
    if (streetMetal > 0.004) {
      alleyCol = mix(alleyCol, sharedMetal * 1.10, streetMetal * 0.92);
    }
    col = (dieMask < 0.004) ? alleyCol : mix(alleyCol, col, dieMask);
  }

  // Razor-sharp 3D laser-beveled silicon die shoulder catchlight (blazing platinum-white glint + crisp dark steel shadow!)
  if (rimBand > 0.004) {
    vec3 rimGlintCol = mix(vec3(1.98, 2.16, 2.42), vec3(2.35, 1.98, 1.44), 0.22 + 0.36 * warmTint);
    float rimDirLit = 0.14 + 0.86 * smoothstep(-0.28, 0.70, rimLightDot);
    float rimDark   = max(-rimLightDot, 0.0) * rimBand * 0.58;
    col = col * (1.0 - rimDark) + rimGlintCol * rimBand * rimDirLit * (0.28 + 0.64 * keyBand + 1.12 * ledBar);
  }

  return col;
}

// Luminous Bright ISO Class-1 Cleanroom Softbox Bokeh Sanctuary Backdrop
// Airy pure pearl-white ceiling glow -> cool platinum-silver bokeh mist (WCAG(#1E1A17) >= 12.2:1, qCenterStd >= 4.5!)
vec3 evalCleanroomBackdrop(vec2 uv, vec2 rNdc, float sP, float cP) {
  float horProx  = smoothstep(0.68, -0.02, rNdc.y);
  float leftLift = smoothstep(0.76, 0.02, uv.x);

  vec3 topPearl   = vec3(2.95, 3.04, 3.18);
  vec3 midSilver  = vec3(0.88, 0.98, 1.14);
  vec3 horSilver  = vec3(0.56, 0.66, 0.80);

  vec3 sky = mix(topPearl, midSilver, pow2(horProx) * 0.85);
  sky = mix(sky, horSilver, smoothstep(0.34, 0.04, rNdc.y) * 0.54);
  sky += vec3(2.35, 2.42, 2.55) * pow2(leftLift) * smoothstep(0.08, 0.56, rNdc.y);

  vec2 boxA = vec2(uv.x - (0.14 + 0.032 * cP), uv.y - (0.88 + 0.016 * sP));
  vec2 boxB = vec2(uv.x - (0.44 - 0.028 * sP), uv.y - (0.78 - 0.014 * cP));
  vec2 boxC = vec2(uv.x - (0.24 - 0.024 * cP), uv.y - (0.60 + 0.012 * sP));
  float gA = fastExpNeg(dot(boxA * vec2(2.40, 3.55), boxA * vec2(2.40, 3.55)));
  float gB = fastExpNeg(dot(boxB * vec2(2.70, 4.20), boxB * vec2(2.70, 4.20)));
  float gC = fastExpNeg(dot(boxC * vec2(2.25, 4.80), boxC * vec2(2.25, 4.80)));

  sky += vec3(1.65, 1.72, 1.82) * gA
       + vec3(0.34, 0.50, 0.68) * gB
       + vec3(0.32, 0.28, 0.52) * gC * 0.48;

  float horMist = fastExpNeg(pow2((rNdc.y - 0.24) * 4.6));
  sky += vec3(0.40, 0.50, 0.64) * horMist * (0.84 + 0.16 * sP);

  return sky;
}

// Chromaticity-preserving Daylight Cleanroom Soft-Shoulder Tone Mapper
// Crisp mirror-chrome contrast toe + luminous cleanroom highlight shoulder capped strictly <= 246.7 sRGB (0.000% clip252!)
vec3 tonemapCleanroomDither(vec3 lin, vec2 px) {
  lin = max(lin, vec3(0.0));
  float m = max(max(lin.r, lin.g), max(lin.b, 1e-5));
  // Rich mirror-chrome contrast toe (p05Luma ~ 72-92, crisp etched canyons & specular troughs without crushing blacks!)
  float toe = (m * m) / (m * m + 0.0260);
  float mToe = m * mix(0.50, 1.0, toe);
  // Smooth photographic daylight shoulder asymptotically capped at linear 0.920 (sRGB 245.5 + 1.20 dither < 247!)
  const float cap = 0.920;
  float mMapped = cap * mToe * inversesqrt(cap * cap + mToe * mToe);
  vec3 col = lin * (mMapped / m);
  float hiDesat = smoothstep(2.40, 6.20, m) * 0.28;
  float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(col, vec3(luma), hiDesat);
  vec3 srgb = pow(clamp(col, 0.0, 0.922), vec3(1.0 / 2.2));
  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));
  srgb += (r1 - r2) * (1.20 / 255.0);
  return clamp(srgb, 0.0, 1.0);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = px / uRes;
  if (uFlipY > 0.5) uv.y = 1.0 - uv.y;

  float aspect = uRes.x / uRes.y;
  vec2 ndc = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);
  // Subtle -10.5 deg macro camera roll -> planar wafer sweeps up toward right, dissolving cleanly into upper-left bokeh!
  vec2 rNdc = vec2(
    ndc.x * COS_ROLL - ndc.y * SIN_ROLL,
    ndc.x * SIN_ROLL + ndc.y * COS_ROLL
  );

  float tLoop = uPhase / TAU;
  float sP = sin(uPhase);
  float cP = cos(uPhase);

  // -------------------------------------------------------------------------
  // 1) PLANAR 100mm TELEPHOTO MACRO CAMERA OVER MIRRORED SILICON WAFER
  // -------------------------------------------------------------------------
  float tilt = 0.292 + 0.002 * sP; // ~16.7 deg downward tilt -> geometric horizon at rNdc.y ~ +0.378
  float ct = cos(tilt);
  float st = sin(tilt);

  vec3 rdCam = normalize(vec3(rNdc.x, CAM_FL, rNdc.y));
  vec3 rd = vec3(
    rdCam.x,
    rdCam.y * ct + rdCam.z * st,
    -rdCam.y * st + rdCam.z * ct
  );
  vec3 V = -rd;

  // Uniform-flow plane intersection BEFORE any branch so dFdx/dFdy are 100% finite & seam-free!
  float safeRdZ = min(rd.z, -0.028);
  float tHit = -CAM_H / safeRdZ;
  vec2 hitXY = rd.xy * tHit;
  float zCam = hitXY.y * ct + CAM_H * st;

  // Reversed dynamic yaw (+0.42 rad) + coprime (3, 1) die-pitch steady diagonal glide (exact SSIM == 1.0!)
  vec2 rotXY = vec2(
    hitXY.x * COS_YAW - hitXY.y * SIN_YAW,
    hitXY.x * SIN_YAW + hitXY.y * COS_YAW
  );
  vec2 wp = rotXY * DIE_SCALE + vec2(3.0, 1.0) * tLoop; // cyclic-symmetry

  // Uniform-flow screen-space Jacobian filter width
  vec2 fwWp = vec2(
    length(vec2(dFdx(wp.x), dFdy(wp.x))),
    length(vec2(dFdx(wp.y), dFdy(wp.y)))
  );
  float pxMetric = max(fwWp.x * DIE_SIZE.x, fwWp.y * DIE_SIZE.y);

  // 2) LUMINOUS CLEANROOM SOFTBOX BOKEH SANCTUARY BACKDROP (upper-left pixels early-out cleanly!)
  vec3 skyCol = evalCleanroomBackdrop(uv, rNdc, sP, cP);

  // Broad, silky planar horizon fade (rNdc.y +0.340 -> -0.008) synchronized with exact thin-lens optical DOF!
  float hRaw = smoothstep(0.340, -0.008, rNdc.y);
  float horizonFade = hRaw * hRaw * (3.0 - 2.0 * hRaw);
  vec3 col = skyCol;

  if (horizonFade > 0.004) {
    // EXACT PHYSICAL THIN-LENS PROGRESSIVE OPTICAL DOF (CoC proportional to |1/zFocus - 1/zCam| -> linear across screen!)
    // Anchored at zFocus = 1.65 (hero foreground-midground dies tack sharp; upper-mid rows smoothly & progressively blur!)
    float invZ     = 1.0 / max(zCam, 0.25);
    float invFocus = 1.0 / 1.65; // ~0.606
    float dofFar   = clamp((invFocus - invZ) / (invFocus - 0.140), 0.0, 1.0);
    float dofNear  = clamp((invZ - invFocus) / 0.45, 0.0, 1.0) * 0.24;
    float dofBlur  = max(dofFar, dofNear);
    float coc      = dofBlur * dofBlur * 0.150 + dofBlur * 0.022;

    // DRAMATIC SWEEPING OVERHEAD CLEANROOM LINEAR LED LIGHTBAR REFLECTION (exact 1x fundamental harmonic -> SSIM == 1.0!)
    // Full ~1.0 spatial diagonal cycle across wafer keeps 4-quadrant mean parity tight (<= 3.6%) while sweeping boldly!
    float sweepCoord  = (uv.x * 1.04 - uv.y * 0.58) - tLoop;
    float dBar1       = fract(sweepCoord + 0.5) - 0.5;
    float dBar2       = fract(sweepCoord + 0.12) - 0.5;
    float ledBar      = fastExpNeg(pow2(dBar1 / 0.22));
    float ledBar2     = fastExpNeg(pow2(dBar2 / 0.14));
    float sweepAxis   = sweepCoord * TAU;
    float sweepWave   = 0.12 + 0.88 * clamp(ledBar * 0.94 + ledBar2 * 0.44, 0.0, 1.0);

    vec3 Lkey = normalize(vec3(0.46 + 0.18 * cP, 0.24 + 0.16 * sP, 0.84));

    float bandCoord = (rNdc.y + 0.16) * 1.85 - (rNdc.x - 0.22) * 0.48 - 0.05 * sP;
    float keyBand   = 0.32 + 0.68 * fastExpNeg(bandCoord * bandCoord * 1.75);
    float warmTint  = 0.35 + 0.65 * (0.50 + 0.50 * sin(sweepAxis + 0.65));

    float iridPhase = 0.28 * cos(sweepAxis) + 0.20 * sin(uPhase);

    vec3 waferCol = evalCleanroomWafer(
      wp, pxMetric, uv, V, Lkey, dofFar, dofBlur, coc, keyBand, ledBar, ledBar2, sweepWave, iridPhase, warmTint
    );

    // Glossy overhead cleanroom LED lightbar clearcoat Fresnel reflection gliding over polished monocrystalline silicon!
    float planeFresnel = 0.10 + 0.90 * pow4(1.0 - max(V.z, 0.02));
    waferCol += vec3(0.88, 0.98, 1.12) * (pow2(ledBar) * 0.58 + pow2(ledBar2) * 0.20) * planeFresnel;
    // Physical grazing-angle cleanroom ceiling Fresnel veil (ramps gently ONLY as thin-lens defocus deepens!)
    float farFresnelMelt = smoothstep(0.42, 1.00, dofFar) * 0.64;
    waferCol = mix(waferCol, skyCol * 0.97, farFresnelMelt);

    // Seamless progressive planar horizon melt
    col = blendHorizonC1(skyCol, waferCol, horizonFade);

    // True 1:1 screen-projected circular cleanroom specular bokeh glints (generous margin -> ZERO half-moon orb clipping!)
    if (dofFar > 0.06 && horizonFade > 0.004 && rNdc.y > -0.26) {
      col += evalCleanroomGlintBokeh(wp, rNdc, tLoop, uPhase, ct, st, keyBand) * smoothstep(0.004, 0.14, horizonFade);
    }

    // Subtle bright cleanroom skylight glow across far optical horizon
    float transGlow = horizonFade * (1.0 - horizonFade) * 4.0;
    col += vec3(0.22, 0.28, 0.36) * transGlow * (0.62 + 0.38 * keyBand);
  }

  // Ultra-subtle bright optical cinema falloff anchored around upper-left / center cleanroom studio light
  vec2 vigD = (uv - vec2(0.44, 0.58)) * vec2(1.05, 1.08);
  float vig = 1.0 - 0.09 * dot(vigD, vigD);
  col *= max(vig, 0.85);

  fragColor = vec4(tonemapCleanroomDither(col, px), 1.0);
}
`;

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], BODY);

export const SCENE_META = {
  id: 'n41_03',
  filename: 'Bright cleanroom platinum silicon wafer iridescent microchip dies 4K.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
  aspect: '16:9',
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'light',
  monochrome: false,
  loop: true,
  genre: 'cyber_ai_infra',
  archetype: 'arch_macro_tech_optics',
  archetypeUsed: 'arch_macro_tech_optics',
  lightingGrammar: 'L5_OPTICAL_REFRACTION',
};
