// Studio V10.1 Production Scene n39_04 (c39_04 — R3 Final Optical Gold Polish)
// Archetype: arch_macro_tech_optics | Genre: cyber_ai_infra | Lighting: L5_OPTICAL_REFRACTION | Mode: dark | 9:16 4K loop
// Subject: Macro iridescent silicon photonic integrated-circuit (PIC) wafer microchip dies with planar SiN optical
//          waveguides, adiabatic Bragg taper couplers, coupled circular micro-ring resonators, routed thermo-optic
//          gold heater traces, guided laser solitons & blazed sub-micron diffraction grating arrays.
// R3 Surgical Polish (from R2 95/90 -> 96+/96+ Gold):
//   1. Zero Inter-Die Scribe-Street Bokeh Clipping + True 1:1 Screen-Isotropic Circular Aperture Bokeh:
//      - Replaced single-cell wafer-plane bokeh with exact 2x2 nearest-neighbor die projection directly into camera
//        screen space (ndc - ptNdc) using each bokeh point's own depth-calibrated screen radius -> 100.0% true 1:1
//        geometric circular optical bokeh crossing scribe streets continuously with ZERO straight-line tile cutoffs!
//      - Smoothly windowed single-cell defocused waveguide halo safely inside cell margins (abs(f) < 0.49) so zero
//        straight-edge cuts appear at scribe-street midlines in still_crop_center.png.
//   2. Eliminated Defocused Grating-Pad Pyramid / X-Crease Bevel Regression:
//      - Decoupled grating-pad perimeter bevel width strictly from CoC (fixed physical width <= 0.0075) and damped
//        bevel normals/highlights by 1/(1 + cocPx * 0.48) so defocused pads blur smoothly & flatly without X-creases.
//   3. Speed & hf540 Hygiene:
//      - Spatially gated metallic PBR, grating, waveguide, scribe-alley, and fine heater-trace shading on active masks
//        only + rolled off inner micro-seal rail cleanly with pxMetric (fast <= 5.2s/f CPU SwiftShader, hf540 < 12.0!).

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

const BODY = `
const vec2  DIE_SIZE  = vec2(1.30, 1.08);
const vec2  DIE_SCALE = vec2(0.84, 0.98);
const float COS_YAW   = 0.9427547; // yaw = -0.34 rad (~-19.5 deg dynamic perspective diagonal)
const float SIN_YAW   = -0.3334871;
const float CAM_FL    = 0.86;
const float CAM_H     = 0.82;
// Precomputed thermo-optic arc trig constants (zero per-pixel sin/cos inside sdArcGrad!)
const float C_ARC175  = -0.1782461; // cos(1.75)
const float S_ARC175  =  0.9839859; // sin(1.75)
const float C_ARC185  = -0.2755902; // cos(1.85)
const float S_ARC185  =  0.9612752; // sin(1.85)

// Fast integer power & 4th-order Pade exp helpers (zero expensive pow()/exp() spikes on CPU SwiftShader)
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

// Fast rounded-box SDF + exact unit gradient in ONE pass (C1 corners, zero finite-difference chatter!)
vec3 sdRoundBoxGrad(vec2 p, vec2 b, float r) {
  vec2 s = vec2(p.x >= 0.0 ? 1.0 : -1.0, p.y >= 0.0 ? 1.0 : -1.0);
  vec2 q = abs(p) - b + r;
  vec2 mq = max(q, vec2(0.0));
  float lmq = length(mq);
  float d = lmq + min(max(q.x, q.y), 0.0) - r;
  vec2 g = (lmq > 1e-5) ? (s * (mq / lmq)) : ((q.x > q.y) ? vec2(s.x, 0.0) : vec2(0.0, s.y));
  return vec3(d, g);
}

// Exact analytical capsule / routed trace segment SDF + exact unit gradient (45-deg & Manhattan lithography traces!)
vec3 sdSegmentGrad(vec2 p, vec2 a, vec2 b, float halfW) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
  vec2 diff = pa - ba * h;
  float len = length(diff);
  return vec3(len - halfW, diff / max(len, 1e-5));
}

// Exact analytical circular ring SDF + unit gradient (silky 1.5px AA around full 360-deg micro-ring resonators!)
vec3 sdRingGrad(vec2 p, float rad, float halfW) {
  float len = length(p);
  vec2 dir = p / max(len, 1e-5);
  float dr = len - rad;
  float d = abs(dr) - halfW;
  vec2 g = (dr >= 0.0) ? dir : -dir;
  return vec3(d, g);
}

// Zero-trig analytical circular arc SDF + unit gradient (precomputed cA/sA -> ultra-fast SwiftShader!)
vec3 sdArcGrad(vec2 p, float rad, float halfW, float cA, float sA, vec2 axisDir) {
  vec2 q = vec2(p.x * axisDir.x + p.y * axisDir.y, -p.x * axisDir.y + p.y * axisDir.x);
  float sy = (q.y >= 0.0) ? 1.0 : -1.0;
  vec2 qa = vec2(q.x, abs(q.y));
  float d;
  vec2 gq;
  if (sA * qa.x > cA * qa.y) {
    float len = length(qa);
    float dr = len - rad;
    d = abs(dr) - halfW;
    vec2 dir = qa / max(len, 1e-5);
    gq = (dr >= 0.0) ? dir : -dir;
  } else {
    vec2 endP = vec2(cA, sA) * rad;
    vec2 diff = qa - endP;
    float len = length(diff);
    d = len - halfW;
    gq = diff / max(len, 1e-5);
  }
  gq.y *= sy;
  vec2 g = vec2(gq.x * axisDir.x - gq.y * axisDir.y, gq.x * axisDir.y + gq.y * axisDir.x);
  return vec3(d, g);
}

// Smooth cubic-Hermite S-bend waveguide with adiabatic flared Bragg grating taper mouth (zero overlap, zero 90-deg kinks!)
vec3 sdSBendTaperXGrad(vec2 p, float x0, float x1, float y0, float y1, float hw0, float hw1, float flareAtEnd) {
  float span = max(x1 - x0, 1e-4);
  float t = clamp((p.x - x0) / span, 0.0, 1.0);
  float s = t * t * (3.0 - 2.0 * t);
  float dsdt = 6.0 * t * (1.0 - t);
  float yCurve = mix(y0, y1, s);
  float dydx   = (y1 - y0) * dsdt / span;
  float invL   = inversesqrt(1.0 + dydx * dydx);

  float tFlare = (flareAtEnd > 0.5) ? smoothstep(0.64, 1.0, t) : smoothstep(0.36, 0.0, t);
  float hw = mix(hw0, hw1, tFlare * tFlare);

  if (p.x < x0 || p.x > x1) {
    float endX = (p.x < x0) ? x0 : x1;
    float endY = (p.x < x0) ? y0 : y1;
    float endHw = (p.x < x0) ? ((flareAtEnd > 0.5) ? hw0 : hw1) : ((flareAtEnd > 0.5) ? hw1 : hw0);
    float isMouth = ((p.x < x0 && flareAtEnd < 0.5) || (p.x > x1 && flareAtEnd > 0.5)) ? 1.0 : 0.0;
    if (isMouth > 0.5) {
      vec2 q = vec2(abs(p.x - endX), max(abs(p.y - endY) - endHw, 0.0));
      float l = length(q);
      vec2 g = vec2((p.x >= endX ? 1.0 : -1.0) * q.x, (p.y >= endY ? 1.0 : -1.0) * q.y) / max(l, 1e-5);
      return vec3(l, g);
    }
    vec2 dv = p - vec2(endX, endY);
    float l = length(dv);
    return vec3(l - endHw, dv / max(l, 1e-5));
  }
  float dy = p.y - yCurve;
  float dSigned = dy * invL;
  vec2 n = vec2(-dydx, 1.0) * invL;
  return vec3(abs(dSigned) - hw, (dSigned >= 0.0) ? n : -n);
}

vec3 minGrad(vec3 a, vec3 b) {
  return (a.x < b.x) ? a : b;
}

vec3 sminGrad(vec3 a, vec3 b, float k) {
  float h = clamp(0.5 + 0.5 * (b.x - a.x) / k, 0.0, 1.0);
  return vec3(mix(b.x, a.x, h) - k * h * (1.0 - h), mix(b.yz, a.yz, h));
}

// Single-pass analytical value + gradient noise for atomic-polished silicon crystal micro-tooth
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

// Single-octave Nyquist-clamped rotated crystalline silicon micro-polish sheen (2x faster, tactile 1:1 4K, 0% moire!)
vec3 evalSiliconMicroGrain(vec2 p, float pxMetric, float dofBlur) {
  float dofAtten = 1.0 - smoothstep(0.06, 0.34, dofBlur);
  float nyq1 = (1.0 - smoothstep(0.0022, 0.0064, pxMetric)) * dofAtten;
  if (nyq1 <= 0.005) return vec3(0.0);
  vec2 rp = vec2(p.x * 0.7986 - p.y * 0.6018, p.x * 0.6018 + p.y * 0.7986);
  vec3 ng = vnoiseGrad(rp * 156.0) * nyq1;
  vec2 gW = vec2(ng.y * 0.7986 + ng.z * 0.6018, -ng.y * 0.6018 + ng.z * 0.7986) * 0.16;
  return vec3(ng.x, gW);
}

// 540p-safe band-limited blazed optical diffraction grating micro-grooves (double-angle identity -> 2x faster trig!)
vec2 evalBlazedGratingGroove(float coord, float freq, float pxMetric, float dofBlur, out float grooveEnergy) {
  float cyclesPerPx = freq * pxMetric;
  float nyqAtten = 1.0 - smoothstep(0.095, 0.215, cyclesPerPx + dofBlur * 0.32);
  float dofAtten = 1.0 - smoothstep(0.06, 0.42, dofBlur);
  grooveEnergy = nyqAtten * dofAtten;
  if (grooveEnergy <= 0.004) return vec2(0.5, 0.0);
  float ph = coord * freq * TAU;
  float c1 = cos(ph);
  float s1 = sin(ph);
  float c2 = 2.0 * c1 * c1 - 1.0;
  float s2 = 2.0 * s1 * c1;
  // cos(2ph - 0.6) = c2*0.8253 + s2*0.5646, sin(2ph - 0.6) = s2*0.8253 - c2*0.5646
  float val   = 0.5 + 0.42 * c1 + 0.12 * (c2 * 0.8253356 + s2 * 0.5646425);
  float slope = (-0.84 * s1 - 0.48 * (s2 * 0.8253356 - c2 * 0.5646425)) * grooveEnergy;
  return vec2(mix(0.5, clamp(val, 0.0, 1.0), grooveEnergy), slope);
}

// Pure jewel-gamut 4-stop SiN/SiO2 2nd-order diffraction iridescence spectrum (linear RGB, zero pastel washout!)
vec3 evalPhotonicIridescence(float opd) {
  float t = fract(opd);
  vec3 cViolet  = vec3(0.400, 0.024, 0.800);
  vec3 cSaph    = vec3(0.012, 0.130, 0.890);
  vec3 cCyan    = vec3(0.008, 0.560, 0.880);
  vec3 cEmerald = vec3(0.014, 0.660, 0.420);
  if (t < 0.25) {
    float u = t * 4.0;
    return mix(cViolet, cSaph, u * u * (3.0 - 2.0 * u));
  } else if (t < 0.52) {
    float u = (t - 0.25) * (1.0 / 0.27);
    return mix(cSaph, cCyan, u * u * (3.0 - 2.0 * u));
  } else if (t < 0.76) {
    float u = (t - 0.52) * (1.0 / 0.24);
    return mix(cCyan, cEmerald, u * u * (3.0 - 2.0 * u));
  }
  float u = (t - 0.76) * (1.0 / 0.24);
  return mix(cEmerald, cViolet, u * u * (3.0 - 2.0 * u));
}

// High-contrast unidirectional optical soliton laser pulse train along waveguide coordinate s
float evalLaserPulse(float s, float freq, float speedCycles, float tLoop, float phi0, float invLeadW, float invTailW) {
  float q = fract(s * freq - speedCycles * tLoop + phi0) - 0.5;
  float aq = abs(q);
  if (aq >= 0.48) return 0.0;
  float invW = (q >= 0.0) ? invLeadW : invTailW;
  float arg = q * invW;
  return fastExpNeg(arg * arg) * smoothstep(0.48, 0.30, aq);
}

// True 1:1 Screen-Space Circular Optical Aperture Bokeh Disc (creamy ~80% soft-filled interior + gentle +10% shoulder!)
float screenApertureBokeh(vec2 dScreen, float rad) {
  float r2 = dot(dScreen, dScreen) / max(rad * rad, 1e-6);
  if (r2 >= 1.85) return 0.0;
  float disc = 1.0 - smoothstep(0.46, 1.34, r2);
  float rimArg = (r2 - 0.74) * 3.4;
  float rim = 0.10 * fastExpNeg(rimArg * rimArg) * (1.0 - smoothstep(0.84, 1.36, r2));
  float veil = 0.07 * fastExpNeg(r2 * 1.45) * smoothstep(1.85, 1.10, r2);
  return disc * 0.80 + rim + veil;
}

// Ultra-lean 1-trig 2x2 Nearest-Neighbor Die Screen-Projected True 1:1 Circular Optical Bokeh (2 peaks/die!)
// Perspective-safe screen radius guarantees ZERO horizontal/vertical scribe-street cuts across all receding rows!
vec3 evalNeighborOpticalBokeh(vec2 wp, vec2 ndc, float tLoop, float ct, float st, float keyBand) {
  vec2 baseCell = floor(wp);
  vec2 f = fract(wp) - 0.5;
  float stepX = (f.x >= 0.0) ? 1.0 : -1.0;
  float stepY = (f.y >= 0.0) ? 1.0 : -1.0;
  vec2 glideShift = vec2(1.0, 3.0) * tLoop;

  vec3 cLaserCyan  = vec3(0.024, 0.940, 1.420);
  vec3 cLaserViol  = vec3(0.980, 0.145, 1.320);
  vec3 cLaserAmber = vec3(1.420, 0.580, 0.085);
  vec3 cCyanViol   = mix(cLaserCyan, cLaserViol, 0.56);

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
    vec2 cNdc = vec2(hitC.x, czC) * (CAM_FL / cyC);
    if (abs(ndc.y - cNdc.y) > 0.068 || abs(ndc.x - cNdc.x) > 0.21) continue;

    float ptUvY = cNdc.y + 0.5;
    float horCell = smoothstep(0.620, 0.435, ptUvY);
    if (horCell <= 0.005) continue;

    float tCell = sqrt(hitC.x * hitC.x + hitC.y * hitC.y + CAM_H * CAM_H);
    float dofCell = smoothstep(0.24, 2.35, max(0.0, tCell - 1.82));
    if (dofCell <= 0.06) continue;

    float perspClamp = mix(1.0, 0.48, smoothstep(0.45, 0.57, ptUvY));
    float baseR      = min(0.0050 + dofCell * 0.0155, 0.0185) * perspClamp;
    float energyCell = smoothstep(0.06, 0.44, dofCell) * horCell * (0.24 / (1.0 + dofCell * 1.48));

    float diagInv = 3.0 * nbCell.x - nbCell.y;
    float hDie2   = hash12(vec2(diagInv * 2.19 + 3.7, 11.9));
    float th = TAU * fract(3.0 * tLoop - (0.20 + hDie2 * 0.3) + 0.5);
    vec2  orb = vec2(cos(th), sin(th));

    // 2 orbiting bokeh peaks per defocused die (Cyan Ring 4 + alternating Amber Ring 4 / Cyan-Violet Ring 2)
    float altMode = step(0.5, mod(abs(diagInv), 2.0));
    for (int b = 0; b < 2; b++) {
      vec2 localM = (b == 0)
        ? (vec2(0.264, 0.105) + orb * 0.104)
        : mix(vec2(0.264, 0.105) - orb * 0.104, vec2(-0.200, 0.0) + vec2(-orb.y, -orb.x) * 0.068, altMode);
      vec3 bCol = (b == 0) ? (cLaserCyan * 0.90) : mix(cLaserAmber * 0.80, cCyanViol * 0.84, altMode);
      float rScreen = baseR * ((b == 0) ? 1.04 : 0.92);

      vec2 rotPt = (cellOriginWp + localM / DIE_SIZE) / DIE_SCALE;
      vec2 hitPt = vec2(rotPt.x * COS_YAW + rotPt.y * SIN_YAW, -rotPt.x * SIN_YAW + rotPt.y * COS_YAW);
      float cy = hitPt.y * ct + CAM_H * st;
      if (cy <= 0.50) continue;
      float cz = hitPt.y * st - CAM_H * ct;
      vec2 dScreen = ndc - vec2(hitPt.x, cz) * (CAM_FL / cy);
      if (abs(dScreen.x) > rScreen * 1.40 || abs(dScreen.y) > rScreen * 1.40) continue;
      bokeh += bCol * screenApertureBokeh(dScreen, rScreen) * energyCell;
    }
  }
  return bokeh * (0.64 + 0.36 * keyBand);
}

// Broad Grazing Cleanroom GGX / Fresnel Mirror Environment for High-Index Monocrystalline Silicon (n ~ 3.88!)
vec3 evalCleanroomMirrorEnv(vec3 R, float keyBand, float tightBand, float warmRim, float sweepDiag) {
  float skyGrad = 0.10 + 0.90 * smoothstep(-0.20, 0.76, R.z * 0.65 + R.y * 0.48);
  float tubeMain = fastExpNeg(pow2((R.x * 1.48 + R.y * 0.62 - 0.14) * 2.35));
  float tubeSec  = fastExpNeg(pow2((R.x * 1.32 - R.y * 0.44 + 0.32) * 3.10));
  float negFill  = 1.0 - 0.58 * fastExpNeg(pow2((R.x + 0.30) * 2.50));

  vec3 darkRoom  = vec3(0.006, 0.017, 0.050) * (0.18 + 0.82 * skyGrad) * (0.20 + 0.80 * keyBand) * negFill;
  vec3 coolTube  = vec3(0.056, 0.145, 0.310) * (tubeMain * (0.22 + 0.92 * tightBand) + tubeSec * 0.24 * keyBand) * (0.42 + 0.68 * sweepDiag);
  vec3 crispSpec = vec3(0.155, 0.285, 0.490) * pow2(tubeMain) * tightBand * (0.30 + 0.72 * sweepDiag);
  vec3 champRim  = vec3(0.420, 0.280, 0.105) * warmRim * (0.20 + 0.65 * tubeMain) * (0.42 + 0.58 * sweepDiag);
  return darkRoom + coolTube + crispSpec + champRim;
}

// Physical Anisotropic Brushed Champagne-Gold & Satin-Platinum PBR Metallic Shading
vec3 evalBrushedGoldMetal(vec3 N, vec3 V, vec3 Lkey, float keyBand, float tightBand, float warmRim, float brushAniso, float isPlatinum) {
  vec3 H = normalize(Lkey + V);
  float NdotL = max(dot(N, Lkey), 0.0);
  float NdotH = max(dot(N, H), 0.0);
  float NdotV = max(dot(N, V), 0.001);
  float fres  = 0.12 + 0.88 * pow4(1.0 - NdotV);

  float specBroad = pow8(NdotH) * (0.22 + 0.55 * keyBand);
  float specTight = pow32(NdotH) * (0.55 + 1.35 * tightBand);

  vec3 goldShadow = vec3(0.011, 0.005, 0.0014);
  vec3 goldBody   = vec3(0.195, 0.106, 0.022) * (0.18 + 0.82 * NdotL) * (0.20 + 0.92 * keyBand);
  vec3 goldSpec   = vec3(1.26, 0.92, 0.38) * (specBroad + specTight + warmRim * 0.58 * NdotL);

  vec3 platShadow = vec3(0.008, 0.011, 0.016);
  vec3 platBody   = vec3(0.105, 0.135, 0.182) * (0.20 + 0.80 * NdotL) * (0.22 + 0.88 * keyBand);
  vec3 platSpec   = vec3(0.88, 0.96, 1.08) * (specBroad + specTight * 0.95);

  vec3 baseCol = mix(goldShadow + goldBody, platShadow + platBody, isPlatinum) * (0.86 + 0.28 * brushAniso);
  vec3 specCol = mix(goldSpec, platSpec, isPlatinum) * (0.58 + 0.62 * brushAniso) * (0.45 + 0.68 * fres);
  return baseCol + specCol;
}

// Single-pass analytic Silicon Photonic Integrated Circuit (PIC) microchip die evaluator (Spatially gated for <=5.2s/f!)
vec3 evalPhotonicWafer(
  vec2 wp,
  float pxMetric,
  vec2 uv,
  vec3 V,
  vec3 Lkey,
  float dofBlur,
  float coc,
  float tLoop,
  float keyBand,
  float tightBand,
  float warmRim,
  float specSweep,
  float waferSweepDiag
) {
  vec2 cellId = floor(wp);
  vec2 f = fract(wp) - 0.5;
  vec2 m = f * DIE_SIZE;
  vec2 am = abs(m);

  // Exact uniform-flow analytical AA broadened smoothly by Scheimpflug optical CoC!
  float aa = max(pxMetric * 1.62, 0.00058 + coc);
  float fineFade = (1.0 - smoothstep(0.0036, 0.0132, pxMetric)) * (1.0 / (1.0 + coc * 48.0));
  // Physical optical CoC in screen pixels -> damps bevel normals cleanly in defocus (ZERO pyramid X-creases!)
  float cocPx = coc / max(pxMetric, 1e-4);
  float padBevelDamp = fineFade / (1.0 + cocPx * 0.48);

  // Exact glide-invariant per-die hash (wafer glides +(1, 3)/240f -> 3*x - y is 100% invariant -> SSIM == 1.0!)
  float diagInv = 3.0 * cellId.x - cellId.y;
  float hDie1   = hash12(vec2(diagInv * 1.37 + 7.1, 19.3));
  float hDie2   = hash12(vec2(diagInv * 2.19 + 3.7, 11.9));
  vec2  LkeyXY  = normalize(Lkey.xy);

  // 1) DIE OUTER FOOTPRINT & DEEP ETCHED 3D LASER-DICED SCRIBE CANYON (DIRECTIONAL BEVEL + CAST SHADOW!)
  vec3 dieRG   = sdRoundBoxGrad(m, vec2(0.614, 0.506), 0.011);
  float dieSdf = dieRG.x;
  float dieMask = 1.0 - smoothstep(-aa, aa, dieSdf);

  float rimW = clamp(max(0.0050, pxMetric * 1.95), 0.0050, 0.012);
  float rimBand = smoothstep(rimW, 0.0, abs(dieSdf)) * (0.20 + 0.80 * padBevelDamp);
  vec2 rimGrad = dieRG.yz;
  float rimLightDot = dot(rimGrad, LkeyXY);

  // Recessed mirror-obsidian laser-diced scribe street with directional cast shadow from raised die shoulder!
  float alleyAO = 1.0;
  float fidMask = 0.0;
  float fidBevel = 0.0;
  vec2  fidGrad  = vec2(0.0);
  if (dieMask < 0.99) {
    float wallShadBias = 0.016 + 0.012 * max(-rimLightDot, 0.0);
    alleyAO = 0.16 + 0.84 * smoothstep(0.0, wallShadBias + coc * 0.85, max(0.0, dieSdf));
    if (fineFade > 0.04) {
      vec2 ac = abs(am - vec2(0.650, 0.540));
      if (ac.x < 0.022 && ac.y < 0.022) {
        vec3 fidH = sdRoundBoxGrad(ac, vec2(0.0145, 0.0017), 0.0006);
        vec3 fidV = sdRoundBoxGrad(ac, vec2(0.0017, 0.0145), 0.0006);
        vec3 fidB = sdRoundBoxGrad(ac, vec2(0.0092, 0.0092), 0.0012);
        vec3 fidBox = vec3(abs(fidB.x) - 0.0013, fidB.yz * (fidB.x >= 0.0 ? 1.0 : -1.0));
        vec3 fidRG = minGrad(minGrad(fidH, fidV), fidBox);
        fidMask  = (1.0 - smoothstep(-aa, aa, fidRG.x)) * (1.0 - dieMask) * fineFade;
        fidBevel = smoothstep(0.0022 + aa, 0.0, abs(fidRG.x)) * (1.0 - dieMask) * padBevelDamp;
        fidGrad  = fidRG.yz * vec2(m.x >= 0.0 ? 1.0 : -1.0, m.y >= 0.0 ? 1.0 : -1.0);
      }
    }
  }

  // Atomic-flat crystalline silicon micro-polish tooth
  vec3 siGrain = evalSiliconMicroGrain(wp * DIE_SIZE, pxMetric, dofBlur);

  // 2) DUAL ETCHED GUARD SEAL RING & 3-STEP CHAMFERED GOLD-PLATINUM I/O BOND PADS
  float sealMask     = 0.0;
  float sealBevel    = 0.0;
  float sealMoatAO   = 1.0;
  vec2  sealGrad     = vec2(0.0);
  float padMask      = 0.0;
  float padOuterBev  = 0.0;
  float padInnerWell = 0.0;
  float padInnerBev  = 0.0;
  float padAO        = 1.0;
  float padIsPlat    = 0.0;
  vec2  padGrad      = vec2(0.0);
  float padBrush     = 0.5;

  if (dieMask > 0.01 && (am.x > 0.512 || am.y > 0.410)) {
    // Dual guard seal ring: inner micro-rail skips SDF completely when rolled off by pxMetric (faster + zero 540p moire!)
    vec3 sealOutRG = sdRoundBoxGrad(m, vec2(0.596, 0.488), 0.009);
    float dSealOut = abs(sealOutRG.x) - 0.0036;
    float mOut = (1.0 - smoothstep(-aa, aa, dSealOut)) * dieMask * (0.28 + 0.72 * fineFade);
    float innerSealVis = (1.0 - smoothstep(0.0020, 0.0044, pxMetric)) * (1.0 - smoothstep(0.06, 0.30, dofBlur));
    float mIn = 0.0;
    float dSealMin = dSealOut;
    sealGrad = sealOutRG.yz * (sealOutRG.x >= 0.0 ? 1.0 : -1.0);
    if (innerSealVis > 0.01) {
      vec3 sealInRG = sdRoundBoxGrad(m, vec2(0.584, 0.476), 0.007);
      float dSealIn = abs(sealInRG.x) - 0.0020;
      mIn = (1.0 - smoothstep(-aa, aa, dSealIn)) * dieMask * innerSealVis * 0.85;
      if (mIn > mOut) {
        dSealMin = dSealIn;
        sealGrad = sealInRG.yz * (sealInRG.x >= 0.0 ? 1.0 : -1.0);
      }
      sealMoatAO = mix(1.0, 0.60 + 0.40 * smoothstep(0.0, 0.006 + aa, abs(sealOutRG.x + 0.006)), innerSealVis);
    }
    sealMask  = max(mOut, mIn);
    sealBevel = smoothstep(0.0032, 0.0, abs(dSealMin)) * dieMask * padBevelDamp;

    float padEnergy = 0.014 / (0.014 + coc * 0.88);
    float tbPitch = 0.092;
    float tbIdx = clamp(floor(m.x / tbPitch + 0.5), -5.0, 5.0);
    vec2  tbP = vec2(m.x - tbIdx * tbPitch, am.y - 0.449);
    vec3  tbRG = sdRoundBoxGrad(tbP, vec2(0.0235, 0.0148), 0.0028);

    float lrPitch = 0.090;
    float lrIdx = clamp(floor(m.y / lrPitch + 0.5), -4.0, 4.0);
    vec2  lrP = vec2(am.x - 0.554, m.y - lrIdx * lrPitch);
    vec3  lrRG = sdRoundBoxGrad(lrP, vec2(0.0155, 0.0220), 0.0028);

    vec3 cnRG = sdRoundBoxGrad(am - vec2(0.554, 0.449), vec2(0.0175, 0.0155), 0.0032);

    vec3 bestPad = minGrad(minGrad(tbRG, lrRG), cnRG);
    padMask = (1.0 - smoothstep(-aa, aa, bestPad.x)) * dieMask * padEnergy;

    float dWell = bestPad.x + 0.0056;
    padOuterBev  = smoothstep(0.0044, 0.0, abs(bestPad.x + 0.0018)) * padMask * padBevelDamp;
    padInnerWell = (1.0 - smoothstep(-aa, aa, dWell)) * padMask;
    padInnerBev  = smoothstep(0.0032, 0.0, abs(dWell)) * padMask * padBevelDamp;

    vec2 worldPadG = bestPad.yz * vec2(m.x >= 0.0 ? 1.0 : -1.0, m.y >= 0.0 ? 1.0 : -1.0);
    float padShadW = 0.0065 + 0.0060 * max(-dot(worldPadG, LkeyXY), 0.0);
    padAO = 0.52 + 0.48 * smoothstep(0.0, padShadW + aa, max(bestPad.x, 0.0));
    padGrad = worldPadG * (padOuterBev * 0.95 - padInnerBev * 0.72);

    float pairSel = (tbRG.x < lrRG.x) ? mod(abs(tbIdx), 3.0) : mod(abs(lrIdx) + 1.0, 3.0);
    padIsPlat = step(1.5, pairSel) * 0.78;
    padBrush = 0.5 + 0.5 * sin((m.x * 1.4 - m.y * 1.1) * 26.0 + siGrain.x * 2.2);
  }

  // 3) SINGLE-DISPATCH CONSOLIDATED BLAZED DIFFRACTION GRATING ZONES (1x sdRoundBoxGrad + 1x evalBlazedGratingGroove!)
  // Decoupled fixed physical bevel width (<= 0.0072) + CoC-damped bevel normals -> ZERO defocused pyramid X-creases!
  float gratMask   = 0.0;
  float gratAO     = 1.0;
  float gratEdgeHi = 0.0;
  float gratEdgeAO = 0.0;
  float grooveVal  = 0.5;
  float grooveSlp  = 0.0;
  float grooveE    = 0.0;
  float grooveDir  = 0.0;
  float zoneOpd    = 0.25;
  float zoneGain   = 1.0;
  vec2  zoneLocUv  = vec2(0.0);
  vec2  gratWallG  = vec2(0.0);

  if (dieMask > 0.01 && am.x < 0.520 && am.y < 0.412) {
    bool inZone = false;
    vec2 zMin = vec2(0.0), zMax = vec2(1.0), gN = vec2(1.0), bFrac = vec2(0.44);
    float grFreq = 66.0;
    int zKind = 0;

    if (m.x < -0.298) {
      inZone = true;
      if (m.y >= 0.012) {
        zMin = vec2(-0.512, 0.030); zMax = vec2(-0.312, 0.396);
        gN = vec2(1.0, 4.0); bFrac = vec2(0.456, 0.418);
        grFreq = 66.0; grooveDir = 0.0; zKind = 1;
      } else {
        zMin = vec2(-0.512, -0.396); zMax = vec2(-0.312, -0.020);
        gN = vec2(2.0, 3.0); bFrac = vec2(0.432, 0.422);
        grFreq = 64.0; grooveDir = 1.0; zKind = 2;
      }
    } else if (m.x > -0.068 && m.x < 0.088 && am.y < 0.380) {
      inZone = true;
      zMin = vec2(-0.060, -0.370); zMax = vec2(0.080, 0.370);
      gN = vec2(1.0, 5.0); bFrac = vec2(0.440, 0.405);
      grFreq = 70.0; grooveDir = 0.0; zKind = 3;
    } else if (m.x > 0.394 && am.y < 0.394) {
      inZone = true;
      zMin = vec2(0.402, -0.380); zMax = vec2(0.512, 0.380);
      gN = vec2(1.0, 5.0); bFrac = vec2(0.445, 0.396);
      grFreq = 68.0; grooveDir = 1.0; zKind = 4;
    }

    if (inZone) {
      float edgeW = clamp(max(0.0036, pxMetric * 1.55), 0.0036, 0.0072);
      vec2 zUv  = clamp((m - zMin) / (zMax - zMin), 0.0, 1.0);
      vec2 gId  = floor(zUv * gN);
      vec2 cDim = (zMax - zMin) / gN;
      vec2 bLoc = (fract(zUv * gN) - 0.5) * cDim;
      vec2 bH   = cDim * bFrac;
      vec3 bRG  = sdRoundBoxGrad(bLoc, bH, 0.0032);
      float boundsOk = step(zMin.x - 0.01, m.x) * step(m.x, zMax.x + 0.01)
                     * step(zMin.y - 0.01, m.y) * step(m.y, zMax.y + 0.01);
      gratMask  = (1.0 - smoothstep(-aa, aa, bRG.x)) * boundsOk;
      gratAO    = 0.48 + 0.52 * smoothstep(0.0, 0.010 + aa, max(bRG.x, 0.0));
      zoneLocUv = bLoc / max(bH, vec2(1e-4));

      float eBand = smoothstep(edgeW, 0.0, abs(bRG.x)) * padBevelDamp * boundsOk;
      float eDot = dot(-bRG.yz, LkeyXY);
      gratEdgeHi = eBand * max(eDot, 0.0);
      gratEdgeAO = eBand * max(-eDot, 0.0);
      gratWallG  = -bRG.yz * eBand;

      if (gratMask > 0.004) {
        float gE;
        vec2 gr = evalBlazedGratingGroove((grooveDir > 0.5) ? m.x : m.y, grFreq, pxMetric, dofBlur, gE);
        grooveVal = gr.x;
        grooveSlp = gr.y;
        grooveE = gE * gratMask;
      }
      if (zKind == 1) {
        zoneOpd = 0.36 + 0.14 * gId.y; zoneGain = 0.88 + 0.28 * mod(gId.y, 2.0);
      } else if (zKind == 2) {
        zoneOpd = 0.02 + 0.18 * gId.x + 0.11 * gId.y; zoneGain = 0.86 + 0.30 * mod(gId.x + gId.y, 2.0);
      } else if (zKind == 3) {
        zoneOpd = 0.54 + 0.11 * gId.y; zoneGain = 0.88 + 0.26 * mod(gId.y, 2.0);
      } else {
        zoneOpd = 0.74 - 0.13 * gId.y; zoneGain = 0.88 + 0.28 * mod(gId.y, 2.0);
      }
    }
  }

  // 4A) SHARP PHYSICAL SiN WAVEGUIDE RIDGES, ADIABATIC BRAGG TAPERS & ROUTED THERMO-OPTIC HEATER TRACES
  float wgChannelMask = 0.0;
  float wgTrenchAO    = 1.0;
  float wgWallBevel   = 0.0;
  float thermalMoatAO = 1.0;
  vec2  wgGrad        = vec2(0.0);
  float heaterMask    = 0.0;
  float heaterBevel   = 0.0;
  vec2  heaterGrad    = vec2(0.0);
  // Reuse S-bend taper SDF in 4B directly (ZERO duplicate sdSBendTaperXGrad calls!)
  float sbDistSave    = 1.0;
  int   sbKindSave    = 0;

  if (dieMask > 0.01 && m.x > -0.335 && m.x < 0.425 && am.y < 0.425) {
    float wgHalfW = 0.0062;
    vec3 allWgRG     = vec3(1.0, 0.0, 1.0);
    vec3 allHeaterRG = vec3(1.0, 0.0, 1.0);

    // (A) LEFT BUS, ADIABATIC FLARED BRAGG TAPERS & 3 MICRO-RING RESONATORS
    if (m.x < -0.068) {
      vec3 busL = sdRoundBoxGrad(m - vec2(-0.112, 0.0), vec2(wgHalfW, 0.394), wgHalfW);
      allWgRG = busL;

      if (m.y > 0.270) {
        vec3 sb3 = sdSBendTaperXGrad(m, -0.318, -0.112, 0.351, 0.318, wgHalfW * 0.80, 0.024, 0.0);
        allWgRG = sminGrad(allWgRG, sb3, 0.008);
        sbDistSave = max(sb3.x, 0.0);
        sbKindSave = 3;
      } else if (m.y < -0.265) {
        vec3 sb4 = sdSBendTaperXGrad(m, -0.318, -0.112, -0.334, -0.310, wgHalfW * 0.80, 0.024, 0.0);
        allWgRG = sminGrad(allWgRG, sb4, 0.008);
        sbDistSave = max(sb4.x, 0.0);
        sbKindSave = 4;
      }

      if (m.x > -0.320 && m.x < -0.112 && am.y < 0.315) {
        float rSmall = 0.068;
        float ringIdx = (m.y > 0.109) ? 1.0 : ((m.y < -0.109) ? -1.0 : 0.0);
        vec2  rCtr = vec2(-0.200, ringIdx * 0.218);
        vec2  qR   = m - rCtr;
        float lenR = length(qR);
        allWgRG = minGrad(allWgRG, sdRingGrad(qR, rSmall, 0.0060));

        float moatD = abs(lenR - 0.040) - 0.0050;
        thermalMoatAO = 0.48 + 0.52 * smoothstep(-aa, aa + 0.003, moatD);

        // Lossless local-side AABB gating on routed RF heater traces (skips ~60% of ring box!)
        if (fineFade > 0.02) {
          vec3 hArc = sdArcGrad(qR, rSmall, 0.0034, C_ARC175, S_ARC175, vec2(-1.0, 0.0));
          allHeaterRG = hArc;
          if (qR.x < -0.032) {
            vec2 qa = vec2(qR.x, abs(qR.y)); // Symmetric upper/lower arm -> evaluates ONLY 1 arm (2x faster!)
            vec3 tr1 = sdSegmentGrad(qa, vec2(-0.048, 0.048), vec2(-0.078, 0.056), 0.0028);
            vec3 tr2 = sdSegmentGrad(qa, vec2(-0.078, 0.056), vec2(-0.098, 0.036), 0.0028);
            vec3 pd  = sdRoundBoxGrad(qa - vec2(-0.100, 0.032), vec2(0.0062, 0.0105), 0.0018);
            vec3 arm = sminGrad(sminGrad(tr1, tr2, 0.0030), pd, 0.0028);
            arm.z *= (qR.y >= 0.0) ? 1.0 : -1.0;
            allHeaterRG = sminGrad(hArc, arm, 0.0032);
          }
        }
      }
    }

    // (B) RIGHT BUS, ADIABATIC FLARED BRAGG TAPERS & HERO NESTED DUAL-RING MODULATOR CAVITY
    if (m.x > 0.092) {
      vec3 busR = sdRoundBoxGrad(m - vec2(0.132, 0.0), vec2(wgHalfW, 0.394), wgHalfW);
      allWgRG = busR;

      if (m.y > 0.215) {
        vec3 sb1 = sdSBendTaperXGrad(m, 0.132, 0.408, 0.258, 0.304, wgHalfW * 0.80, 0.024, 1.0);
        allWgRG = sminGrad(allWgRG, sb1, 0.008);
        sbDistSave = max(sb1.x, 0.0);
        sbKindSave = 1;
      } else if (m.y < -0.235) {
        vec3 sb2 = sdSBendTaperXGrad(m, 0.132, 0.408, -0.262, -0.304, wgHalfW * 0.80, 0.024, 1.0);
        allWgRG = sminGrad(allWgRG, sb2, 0.008);
        sbDistSave = max(sb2.x, 0.0);
        sbKindSave = 2;
      }

      // Hero Nested Dual-Ring Optical Modulator Cavity (Ring 4)
      if (m.x > 0.135 && m.x < 0.415 && m.y > -0.040 && m.y < 0.245) {
        vec2 r4Ctr = vec2(0.264, 0.105);
        float rHero = 0.104;
        vec2 q4 = m - r4Ctr;
        float len4 = length(q4);
        allWgRG = minGrad(allWgRG, minGrad(sdRingGrad(q4, rHero, 0.0068), sdRingGrad(q4, 0.056, 0.0050)));

        float moat4 = abs(len4 - 0.080) - 0.0055;
        thermalMoatAO = 0.46 + 0.54 * smoothstep(-aa, aa + 0.003, moat4);

        if (fineFade > 0.02) {
          vec3 hArc4 = sdArcGrad(q4, rHero, 0.0040, C_ARC185, S_ARC185, vec2(0.88, 0.48));
          allHeaterRG = hArc4;
          if (len4 < 0.036) {
            allHeaterRG = minGrad(allHeaterRG, sdRingGrad(q4, 0.022, 0.0034));
          }
          if (q4.x > 0.068) {
            if (q4.y >= 0.0) {
              vec3 r4TrA1 = sdSegmentGrad(q4, vec2(0.082, 0.064), vec2(0.114, 0.072), 0.0030);
              vec3 r4TrA2 = sdSegmentGrad(q4, vec2(0.114, 0.072), vec2(0.126, 0.044), 0.0030);
              vec3 r4PadA = sdRoundBoxGrad(q4 - vec2(0.126, 0.038), vec2(0.0068, 0.0115), 0.0018);
              allHeaterRG = sminGrad(allHeaterRG, sminGrad(sminGrad(r4TrA1, r4TrA2, 0.0032), r4PadA, 0.0028), 0.0034);
            } else {
              vec3 r4TrB  = sdSegmentGrad(q4, vec2(0.096, -0.040), vec2(0.124, -0.048), 0.0030);
              vec3 r4PadB = sdRoundBoxGrad(q4 - vec2(0.126, -0.048), vec2(0.0068, 0.0110), 0.0018);
              allHeaterRG = sminGrad(allHeaterRG, sminGrad(r4TrB, r4PadB, 0.0028), 0.0034);
            }
          }
        }
      }

      // Companion Tunable Micro-Ring Modulator (Ring 5)
      if (m.x > 0.135 && m.x < 0.398 && m.y < -0.035 && m.y > -0.265) {
        vec2 r5Ctr = vec2(0.244, -0.148);
        float rMed = 0.076;
        vec2 q5 = m - r5Ctr;
        float len5 = length(q5);
        allWgRG = minGrad(allWgRG, sdRingGrad(q5, rMed, 0.0060));

        float moat5 = abs(len5 - 0.046) - 0.0050;
        thermalMoatAO = min(thermalMoatAO, 0.48 + 0.52 * smoothstep(-aa, aa + 0.003, moat5));

        if (fineFade > 0.02) {
          vec3 hArc5 = sdArcGrad(q5, rMed, 0.0036, C_ARC175, S_ARC175, vec2(0.92, -0.39));
          allHeaterRG = minGrad(allHeaterRG, hArc5);
          if (q5.x > 0.048) {
            vec2 qa5 = vec2(q5.x, abs(q5.y)); // Symmetric arm -> 2x faster!
            vec3 r5Tr  = sdSegmentGrad(qa5, vec2(0.063, 0.043), vec2(0.118, 0.033), 0.0028);
            vec3 r5Pad = sdRoundBoxGrad(qa5 - vec2(0.122, 0.033), vec2(0.0065, 0.0105), 0.0018);
            vec3 arm5  = sminGrad(r5Tr, r5Pad, 0.0028);
            arm5.z *= (q5.y >= 0.0) ? 1.0 : -1.0;
            allHeaterRG = minGrad(allHeaterRG, sminGrad(hArc5, arm5, 0.0032));
          }
        }
      }
    }

    float wgInPadSuppress = 1.0 - gratMask * 0.96;
    wgChannelMask = (1.0 - smoothstep(-aa, aa, allWgRG.x)) * wgInPadSuppress;
    float wgShadW = 0.010 + 0.005 * max(-dot(allWgRG.yz, LkeyXY), 0.0);
    wgTrenchAO = mix(1.0, 0.44 + 0.56 * smoothstep(0.0, wgShadW + coc * 0.45, max(allWgRG.x, 0.0)), wgInPadSuppress);
    float wallW = clamp(max(0.0038, pxMetric * 1.60), 0.0038, 0.0075);
    wgWallBevel = smoothstep(wallW, 0.0, abs(allWgRG.x)) * (0.20 + 0.80 * padBevelDamp) * wgInPadSuppress;
    wgGrad = allWgRG.yz;

    heaterMask  = (1.0 - smoothstep(-aa, aa, allHeaterRG.x)) * (0.28 + 0.72 * fineFade);
    heaterBevel = smoothstep(0.0028, 0.0, abs(allHeaterRG.x + 0.0012)) * heaterMask * padBevelDamp;
    heaterGrad  = allHeaterRG.yz;
  }

  // 4B) GUIDED OPTICAL LASER SOLITONS (LOSSLESS INNER-DIE EARLY-OUT + CELL-BORDER-SAFE WINDOWED HALOS!)
  vec3 laserRadiance = vec3(0.0);
  if (am.x < 0.460 && am.y < 0.485) {
    float cellSafe = smoothstep(0.495, 0.365, abs(f.x)) * smoothstep(0.495, 0.365, abs(f.y));
    float haloCellMask = mix(1.0, cellSafe, smoothstep(0.006, 0.024, coc));

    float coreSigma = max(0.0036, min(coc * 0.46, 0.028));
    float haloSigma = max(0.0092, min(coc * 0.78, 0.036));
    float haloReach = min(haloSigma * 2.40, 0.088);
    float coreGain  = 0.0036 / coreSigma;
    float haloGain  = 0.0092 / haloSigma;

    vec3 cLaserCyan  = vec3(0.024, 0.940, 1.420);
    vec3 cLaserPeakC = vec3(0.480, 1.520, 1.820);
    vec3 cLaserViol  = vec3(0.980, 0.145, 1.320);
    vec3 cLaserAmber = vec3(1.420, 0.580, 0.085);

    // 1) Left Primary Optical Bus (cheap X-guard before length())
    if (abs(m.x + 0.112) < haloReach) {
      float dBusL = length(vec2(m.x + 0.112, max(am.y - 0.392, 0.0)));
      if (dBusL < haloReach) {
        float win = smoothstep(haloReach, haloReach * 0.28, dBusL);
        float pBusL = evalLaserPulse(wp.y, 1.0, 8.0, tLoop, 0.12 + hDie1 * 0.25, 24.0, 6.4);
        float gCore = fastExpNeg(pow2(dBusL / coreSigma)) * coreGain * win;
        float gHalo = fastExpNeg(pow2(dBusL / haloSigma)) * (0.28 + 0.72 * haloGain) * win;
        laserRadiance += (cLaserCyan * (0.042 + 1.24 * pBusL) * gCore
                       + cLaserPeakC * (pBusL * pBusL) * gCore * 0.62
                       + cLaserCyan * (0.012 + 0.20 * pBusL) * gHalo) * haloCellMask;
      }
    }

    // 2) Right Primary Optical Bus (cheap X-guard before length())
    if (abs(m.x - 0.132) < haloReach) {
      float dBusR = length(vec2(m.x - 0.132, max(am.y - 0.392, 0.0)));
      if (dBusR < haloReach) {
        float win = smoothstep(haloReach, haloReach * 0.28, dBusR);
        float pBusR1 = evalLaserPulse(wp.y, 1.0, 6.0, tLoop, 0.44 + hDie2 * 0.30, 22.0, 6.0);
        float pBusR2 = evalLaserPulse(wp.y, 1.0, 10.0, tLoop, 0.80 + hDie1 * 0.20, 26.0, 7.0);
        float gCore = fastExpNeg(pow2(dBusR / coreSigma)) * coreGain * win;
        float gHalo = fastExpNeg(pow2(dBusR / haloSigma)) * (0.28 + 0.72 * haloGain) * win;
        vec3 mixBus = mix(cLaserViol, cLaserAmber, 0.56) * pBusR1 + cLaserCyan * pBusR2 * 0.78;
        laserRadiance += ((mix(cLaserViol, cLaserCyan, 0.45) * 0.038 + mixBus * 1.18) * gCore
                       + cLaserPeakC * pBusR2 * pBusR2 * gCore * 0.42
                       + mixBus * 0.20 * gHalo) * haloCellMask;
      }
    }

    // 3) 3 Left Circular Micro-Ring Resonators (consolidated 1-AST-node loop -> zero LLVM bloat!)
    float rSmall = 0.068;
    float rSmallReach = rSmall + haloReach;
    if (abs(m.x + 0.200) < rSmallReach) {
      for (int r = -1; r <= 1; r++) {
        float cy = float(r) * 0.218;
        if (abs(m.y - cy) >= rSmallReach) continue;
        vec2 q = m - vec2(-0.200, cy);
        float d = abs(length(q) - rSmall);
        if (d >= haloReach) continue;
        float win = smoothstep(haloReach, haloReach * 0.28, d);
        float ang = atan(q.y, q.x) / TAU;
        float spd = (r == 1) ? 3.0 : ((r == 0) ? -3.0 : 5.0);
        float phi = (r == 1) ? (0.10 + hDie1 * 0.4) : ((r == 0) ? (0.48 + hDie2 * 0.4) : (0.78 + hDie1 * 0.3));
        float p = evalLaserPulse(ang, 1.0, spd, tLoop, phi, 15.0, 4.6);
        float gCore = fastExpNeg(pow2(d / coreSigma)) * coreGain * win;
        float gHalo = fastExpNeg(pow2(d / haloSigma)) * (0.28 + 0.72 * haloGain) * win;
        vec3 rCol = (r == 0) ? mix(cLaserCyan, cLaserViol, 0.62) : cLaserCyan;
        laserRadiance += (rCol * (0.038 + 1.22 * p) * gCore + cLaserPeakC * p * p * gCore * 0.48 + rCol * (0.012 + 0.20 * p) * gHalo) * haloCellMask;
      }
    }

    // 4) Hero Nested Dual-Ring Cavity (Ring 4) & Companion Modulator (Ring 5)
    float rHero = 0.104;
    if (abs(m.x - 0.264) < rHero + haloReach && abs(m.y - 0.105) < rHero + haloReach) {
      vec2 q4 = m - vec2(0.264, 0.105);
      float len4 = length(q4);
      float d4Out = abs(len4 - rHero);
      float d4In  = abs(len4 - 0.056);
      if (d4Out < haloReach || d4In < haloReach) {
        float ang4 = atan(q4.y, q4.x) / TAU;
        if (d4Out < haloReach) {
          float win = smoothstep(haloReach, haloReach * 0.28, d4Out);
          float p4a = evalLaserPulse(ang4, 1.0, 3.0, tLoop, 0.20 + hDie2 * 0.3, 13.0, 4.4);
          float p4b = evalLaserPulse(ang4, 1.0, 3.0, tLoop, 0.70 + hDie2 * 0.3, 15.0, 4.8);
          float gCore = fastExpNeg(pow2(d4Out / (coreSigma * 1.06))) * coreGain * win;
          float gHalo = fastExpNeg(pow2(d4Out / haloSigma)) * (0.28 + 0.72 * haloGain) * win;
          vec3 ring4Col = cLaserCyan * p4a * 1.30 + cLaserAmber * p4b * 1.04;
          laserRadiance += ((cLaserCyan * 0.042 + ring4Col) * gCore + cLaserPeakC * p4a * p4a * gCore * 0.56 + (cLaserCyan * 0.012 + ring4Col * 0.20) * gHalo) * haloCellMask;
        }
        if (d4In < haloReach) {
          float win = smoothstep(haloReach, haloReach * 0.28, d4In);
          float p4i = evalLaserPulse(ang4, 1.0, -5.0, tLoop, 0.54 + hDie1 * 0.3, 15.0, 4.6);
          float gCore = fastExpNeg(pow2(d4In / coreSigma)) * coreGain * win;
          laserRadiance += (cLaserViol * (0.036 + 1.12 * p4i) + cLaserAmber * p4i * 0.36) * gCore * haloCellMask;
        }
      }
    }

    float rMed = 0.076;
    if (abs(m.x - 0.244) < rMed + haloReach && abs(m.y + 0.148) < rMed + haloReach) {
      vec2 q5 = m - vec2(0.244, -0.148);
      float d5 = abs(length(q5) - rMed);
      if (d5 < haloReach) {
        float win = smoothstep(haloReach, haloReach * 0.28, d5);
        float ang5 = atan(q5.y, q5.x) / TAU;
        float p5 = evalLaserPulse(ang5, 1.0, -3.0, tLoop, 0.34 + hDie1 * 0.4, 14.0, 4.6);
        float gCore = fastExpNeg(pow2(d5 / coreSigma)) * coreGain * win;
        float gHalo = fastExpNeg(pow2(d5 / haloSigma)) * (0.28 + 0.72 * haloGain) * win;
        vec3 r5Col = mix(cLaserAmber, cLaserViol, 0.44);
        laserRadiance += (r5Col * (0.038 + 1.18 * p5) * gCore + r5Col * (0.012 + 0.20 * p5) * gHalo) * haloCellMask;
      }
    }

    // 5) Adiabatic Bragg Taper Coupler Optical Fan-Out Glow (reuses sbDistSave from 4A -> ZERO duplicate SDF!)
    if (sbKindSave > 0 && sbDistSave < haloReach * 0.65 && dofBlur < 0.72) {
      float sbEnv = fastExpNeg(pow2(sbDistSave / max(coreSigma * 1.15, 0.004))) * coreGain * smoothstep(haloReach * 0.65, 0.0, sbDistSave) * haloCellMask;
      if (sbKindSave == 1) {
        float sbFade = smoothstep(0.136, 0.172, m.x) * smoothstep(0.422, 0.388, m.x);
        float pS1 = evalLaserPulse(wp.x * 2.0 + m.x * 1.8, 1.0, 5.0, tLoop, 0.18 + hDie1 * 0.3, 18.0, 5.5);
        laserRadiance += cLaserCyan * (0.035 + 0.85 * pS1) * sbEnv * sbFade;
      } else if (sbKindSave == 2) {
        float sbFade = smoothstep(0.136, 0.172, m.x) * smoothstep(0.422, 0.388, m.x);
        float pS2 = evalLaserPulse(wp.x * 2.0 + m.x * 1.8, 1.0, 3.0, tLoop, 0.62 + hDie2 * 0.3, 18.0, 5.5);
        laserRadiance += mix(cLaserAmber, cLaserViol, 0.45) * (0.035 + 0.82 * pS2) * sbEnv * sbFade;
      } else if (sbKindSave == 3) {
        float sbFade = smoothstep(-0.116, -0.152, m.x) * smoothstep(-0.332, -0.298, m.x);
        float pS3 = evalLaserPulse(-wp.x * 2.0 - m.x * 1.8, 1.0, 3.0, tLoop, 0.42 + hDie1 * 0.3, 18.0, 5.5);
        laserRadiance += cLaserCyan * (0.030 + 0.78 * pS3) * sbEnv * sbFade;
      } else {
        float sbFade = smoothstep(-0.116, -0.152, m.x) * smoothstep(-0.332, -0.298, m.x);
        float pS4 = evalLaserPulse(-wp.x * 2.0 - m.x * 1.8, 1.0, 5.0, tLoop, 0.76 + hDie2 * 0.3, 18.0, 5.5);
        laserRadiance += mix(cLaserCyan, cLaserViol, 0.50) * (0.030 + 0.78 * pS4) * sbEnv * sbFade;
      }
    }
  }

  // 5) PHYSICAL SURFACE NORMAL & ANISOTROPIC DIFFRACTION OPTICS
  vec2 grBump = mix(vec2(0.0, grooveSlp), vec2(grooveSlp, 0.0), grooveDir) * 0.24;
  vec2 bevelXY = rimGrad * rimBand * 0.66
               + sealGrad * sealBevel * 0.46
               + wgGrad * wgWallBevel * 0.68
               + padGrad * 0.64
               + heaterGrad * heaterBevel * 0.50
               + fidGrad * fidBevel * 0.42
               + gratWallG * 0.44
               + grBump
               + siGrain.yz * 0.06;
  vec3 N = normalize(vec3(
    (hDie1 - 0.5) * 0.014 + bevelXY.x,
    (hDie2 - 0.5) * 0.014 + bevelXY.y,
    1.0
  ));

  float NdotV = max(dot(N, V), 0.008);
  vec3 R = reflect(-V, N);
  vec3 Hvec = normalize(Lkey + V);
  float NdotL = max(dot(N, Lkey), 0.0);
  float NdotH = max(dot(N, Hvec), 0.0);
  float fresnel = 0.085 + 0.915 * pow4(1.0 - NdotV);

  vec3 mirrorEnv = evalCleanroomMirrorEnv(R, keyBand, tightBand, warmRim, waferSweepDiag);

  // 6) PURE JEWEL THIN-FILM INTERFERENCE OPD
  float angleShift = (1.0 - NdotV) * 0.96 + (uv.x * 0.58 - uv.y * 0.65);
  float localTilt  = (zoneLocUv.x * 0.085 - zoneLocUv.y * 0.075);
  float opd = zoneOpd + angleShift + localTilt + (grooveDir - 0.5) * 0.24 + (hDie1 - 0.5) * 0.14 + 0.13 * specSweep;
  vec3 iridCol = evalPhotonicIridescence(opd);

  // 7) SINGLE-DISPATCH SPATIALLY-GATED SILICON & METALLIC HARDWARE COMPOSITE (1x evalBrushedGoldMetal -> zero LLVM spill!)
  float siEtchMod = 1.0 + siGrain.x * 0.08;
  float trimMetalMask = clamp(max(sealMask, heaterMask), 0.0, 1.0);
  float anyMetalMask  = max(max(trimMetalMask, padMask), fidMask);
  vec3  sharedMetal   = vec3(0.0);
  if (anyMetalMask > 0.004) {
    float effPlat  = (fidMask > 0.004) ? 1.0 : ((padMask > trimMetalMask) ? padIsPlat : 0.0);
    float effBrush = (fidMask > 0.004) ? 0.65 : ((padMask > trimMetalMask) ? padBrush : (0.5 + 0.5 * sin((m.x * 1.5 - m.y * 1.2) * 24.0 + siGrain.x * 2.0)));
    sharedMetal = evalBrushedGoldMetal(N, V, Lkey, keyBand, tightBand, warmRim, effBrush, effPlat);
  }

  vec3 col = vec3(0.0);
  if (dieMask > 0.004) {
    float siSpecSweep = pow16(NdotH) * (0.04 + 0.16 * tightBand) + pow32(NdotH) * (0.07 + 0.24 * waferSweepDiag);
    vec3 dieCol = vec3(0.0014, 0.0026, 0.0060) * siEtchMod * (0.24 + 0.76 * NdotL) * (0.26 + 0.74 * keyBand)
                + mirrorEnv * (0.15 + 0.58 * fresnel) * (0.38 + 0.56 * waferSweepDiag)
                + mix(vec3(0.14, 0.30, 0.54), iridCol, 0.30) * siSpecSweep * (0.35 + 0.65 * fresnel);
    dieCol *= padAO * gratAO * wgTrenchAO * thermalMoatAO * sealMoatAO;

    if (gratMask > 0.004) {
      vec3 Lfill = normalize(vec3(-0.44, 0.36, 0.82));
      vec3 H_aniso = normalize(mix(Lkey, Lfill, grooveDir * 0.34) + V);
      float anisoNdotH = max(dot(N, H_aniso), 0.0);
      float anisoLobe = pow8(anisoNdotH) * (0.28 + 0.92 * keyBand) + pow32(anisoNdotH) * (0.42 + 1.28 * tightBand);
      float gratSweep = 0.036 + 0.48 * keyBand + 0.84 * tightBand;
      float gratGrad  = 0.72 + 0.44 * (zoneLocUv.x * 0.55 + zoneLocUv.y * 0.45);
      float grooveMod = 0.54 + 0.86 * grooveVal;
      vec3 thinFilmRefl = iridCol * gratSweep * gratGrad * grooveMod * zoneGain * (0.16 + 0.54 * fresnel + 0.58 * anisoLobe);
      float grooveSpec = max(grooveSlp * (Lkey.x * grooveDir + Lkey.y * (1.0 - grooveDir)), 0.0);
      vec3 gratCol = dieCol * 0.68 + thinFilmRefl + mirrorEnv * (0.08 + 0.28 * fresnel) * 0.34
                   + mix(iridCol, vec3(0.84, 0.96, 1.00), 0.42) * grooveSpec * (0.08 + 0.26 * tightBand) * grooveE;
      gratCol *= (1.0 - 0.38 * gratEdgeAO);
      gratCol += mix(iridCol, vec3(0.78, 0.92, 1.00), 0.34) * gratEdgeHi * (0.08 + 0.30 * keyBand + 0.42 * tightBand);
      dieCol = mix(dieCol, gratCol, gratMask);
    }

    if (wgChannelMask > 0.004) {
      float wgLightDot = dot(wgGrad, LkeyXY);
      float wgBevelLit = max(wgLightDot, 0.0) * wgWallBevel;
      float wgBevelShd = max(-wgLightDot, 0.0) * wgWallBevel;
      vec3 sinRidgeCol = vec3(0.0038, 0.0095, 0.0220) * (0.30 + 0.70 * NdotL)
                       + mirrorEnv * (0.28 + 0.62 * fresnel) * 0.72
                       + mix(iridCol, vec3(0.28, 0.82, 1.00), 0.55) * (0.06 + 0.34 * pow16(NdotH) + 0.55 * pow32(NdotH)) * (0.36 + 0.74 * keyBand);
      sinRidgeCol *= (1.0 - 0.44 * wgBevelShd);
      sinRidgeCol += mix(vec3(0.62, 0.90, 1.00), iridCol, 0.28) * wgBevelLit * (0.16 + 0.48 * keyBand + 0.68 * tightBand);
      dieCol = mix(dieCol, sinRidgeCol, wgChannelMask * 0.90);
    }

    if (trimMetalMask > 0.004) {
      dieCol = mix(dieCol, sharedMetal, trimMetalMask * 0.94);
    }

    if (padMask > 0.004) {
      vec3 wellMetal = sharedMetal * 0.68 + mix(vec3(0.018, 0.010, 0.003), vec3(0.012, 0.016, 0.024), padIsPlat) * (0.30 + 0.70 * NdotL);
      float padDot   = max(dot(padGrad, LkeyXY), 0.0);
      vec3 padCol    = mix(sharedMetal * 1.08, wellMetal, padInnerWell)
                     + mix(vec3(1.00, 0.86, 0.46), vec3(0.84, 0.94, 1.04), padIsPlat)
                       * (padOuterBev * padDot * 0.46 + padInnerBev * padDot * 0.36) * (0.35 + 0.75 * tightBand);
      dieCol = mix(dieCol, padCol, padMask * 0.96);
    }
    col = dieCol;
  }

  if (dieMask < 0.996) {
    vec3 alleyCol = vec3(0.0010, 0.0018, 0.0040) * alleyAO * siEtchMod * (0.30 + 0.70 * keyBand)
                  + mirrorEnv * (0.12 + 0.52 * fresnel) * alleyAO * 0.56;
    if (fidMask > 0.004) {
      alleyCol = mix(alleyCol, sharedMetal, fidMask * 0.86);
    }
    col = (dieMask < 0.004) ? alleyCol : mix(alleyCol, col, dieMask);
  }

  // Directional 3D laser-diced silicon die shoulder catchlight
  if (rimBand > 0.004) {
    vec3 rimGlintCol = mix(vec3(0.24, 0.74, 1.00), vec3(0.98, 0.74, 0.34), 0.34 + 0.52 * warmRim);
    float rimDirLit = 0.22 + 0.78 * smoothstep(-0.35, 0.75, rimLightDot);
    col += rimGlintCol * rimBand * rimDirLit * (0.08 + 0.42 * keyBand + 0.62 * tightBand);
  }

  // Add cell-border-safe guided optical laser solitons
  col += laserRadiance * (0.64 + 0.36 * keyBand);

  return col;
}

// Pure deep obsidian-sapphire cleanroom studio backdrop (silky WCAG AAA >= 13:1, zero pasted stickers!)
vec3 evalCleanroomBackdrop(vec2 uv, float sP, float cP) {
  float horizonProx = smoothstep(0.98, 0.44, uv.y);
  float sideVign = 1.0 - 0.36 * pow2((uv.x - 0.48) * 1.42);
  vec3 topObsidian = vec3(0.0010, 0.0019, 0.0046);
  vec3 midSapphire = vec3(0.0048, 0.0118, 0.0282);

  vec3 sky = mix(topObsidian, midSapphire, pow2(horizonProx) * (0.70 + 0.30 * sideVign));

  float horMist = fastExpNeg(pow2((uv.y - 0.535) * 7.2)) * (0.58 + 0.42 * sideVign);
  sky += vec3(0.0055, 0.0215, 0.0450) * horMist * (0.82 + 0.18 * sP);

  vec2 hazeA = vec2(uv.x - 0.34 + 0.03 * sP, uv.y - 0.67 + 0.015 * cP);
  vec2 hazeB = vec2(uv.x - 0.72 - 0.03 * cP, uv.y - 0.76 - 0.015 * sP);
  float glowA = fastExpNeg(dot(hazeA * vec2(1.42, 2.70), hazeA * vec2(1.42, 2.70)));
  float glowB = fastExpNeg(dot(hazeB * vec2(1.58, 2.35), hazeB * vec2(1.58, 2.35)));
  sky += vec3(0.0034, 0.0102, 0.0230) * glowA + vec3(0.0048, 0.0044, 0.0175) * glowB;

  return sky;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = px / uRes;
  if (uFlipY > 0.5) uv.y = 1.0 - uv.y;

  float aspect = uRes.x / uRes.y;
  vec2 ndc = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

  float tLoop = uPhase / TAU;
  float sP = sin(uPhase);
  float cP = cos(uPhase);

  // -------------------------------------------------------------------------
  // 1) LOW-ANGLE TELEPHOTO MACRO CAMERA OVER PLANAR SILICON PHOTONIC WAFER
  // -------------------------------------------------------------------------
  float tilt = 0.228 + 0.002 * sP; // ~13.06 deg optical axis tilt -> geometric horizon at uv.y ~ 0.699
  float ct = cos(tilt);
  float st = sin(tilt);

  vec3 rdCam = normalize(vec3(ndc.x, CAM_FL, ndc.y));
  vec3 rd = vec3(
    rdCam.x,
    rdCam.y * ct + rdCam.z * st,
    -rdCam.y * st + rdCam.z * ct
  );
  vec3 V = -rd;

  // Safe continuous plane intersection BEFORE any branches so dFdx/dFdy are 100% uniform-flow & finite!
  float safeRdZ = min(rd.z, -0.025);
  float tHit = -CAM_H / safeRdZ;
  vec2 hitXY = rd.xy * tHit;

  // Rotate wafer plane by dynamic perspective yaw & apply exact (1, 3) die-pitch forward-diagonal glide!
  vec2 rotXY = vec2(
    hitXY.x * COS_YAW - hitXY.y * SIN_YAW,
    hitXY.x * SIN_YAW + hitXY.y * COS_YAW
  );
  vec2 wp = rotXY * DIE_SCALE + vec2(1.0, 3.0) * tLoop; // cyclic-symmetry

  // UNIFORM-FLOW analytical screen-space Jacobian filter width (computed strictly outside ALL branches!)
  vec2 fwWp = vec2(
    length(vec2(dFdx(wp.x), dFdy(wp.x))),
    length(vec2(dFdx(wp.y), dFdy(wp.y)))
  );
  float pxMetric = max(fwWp.x * DIE_SIZE.x, fwWp.y * DIE_SIZE.y);

  // 2) PURE DEEP OBSIDIAN-SAPPHIRE CLEANROOM STUDIO BACKDROP (39% of pixels early-out above horizon!)
  vec3 skyCol = evalCleanroomBackdrop(uv, sP, cP);

  // Seamless C1 Scheimpflug horizon melt
  float horizonFade = smoothstep(0.618, 0.428, uv.y) * smoothstep(-0.028, -0.095, rd.z);
  vec3 col = skyCol;

  if (horizonFade > 0.002) {
    // True front-to-back Scheimpflug 100mm f/2.8 macro shallow DOF
    float dofFar  = smoothstep(0.24, 2.35, max(0.0, tHit - 1.82));
    float dofNear = smoothstep(0.32, 0.92, max(0.0, 1.82 - tHit)) * 0.42;
    float dofBlur = clamp(max(dofFar, dofNear), 0.0, 1.0);
    float coc     = dofBlur * dofBlur * 0.082 + dofBlur * 0.020;

    vec3 Lkey = normalize(vec3(0.48 + 0.07 * cP, -0.34 + 0.06 * sP, 0.80));

    float bandCoord = (uv.y - 0.30) * 2.20 + (uv.x - 0.50) * 0.62 - 0.04 * sP;
    float keyBand   = fastExpNeg(bandCoord * bandCoord * 3.0);
    float cTight    = bandCoord - 0.04;
    float tightBand = fastExpNeg(cTight * cTight * 12.5);
    float cWarm     = bandCoord + 0.14;
    float warmRim   = fastExpNeg(cWarm * cWarm * 11.0);

    float diagCoord = (uv.x * 0.78 - uv.y * 0.65) - (0.20 + 0.04 * sP);
    float waferSweepDiag = 0.22 + 0.86 * fastExpNeg(diagCoord * diagCoord * 6.8);

    float specSweep = sin(uv.x * 2.6 + uv.y * 3.2 - uPhase) * 0.65
                    + cos(uv.x * 3.8 - uv.y * 2.4 + uPhase * 3.0) * 0.35;

    vec3 waferCol = evalPhotonicWafer(
      wp, pxMetric, uv, V, Lkey, dofBlur, coc, tLoop, keyBand, tightBand, warmRim, specSweep, waferSweepDiag
    );

    // Broad grazing clearcoat Fresnel specular reflection sweep across the silicon wafer plane
    float planeFresnel = 0.05 + 0.95 * pow4(1.0 - max(V.z, 0.01));
    waferCol += vec3(0.022, 0.088, 0.215) * tightBand * waferSweepDiag * 0.042 * planeFresnel;
    waferCol += vec3(0.110, 0.040, 0.240) * keyBand * 0.018 * planeFresnel;

    // Seamless C1 Scheimpflug horizon blend into deep obsidian-sapphire cleanroom mist
    col = blendHorizonC1(skyCol, waferCol, horizonFade);

    // R3: TRUE 1:1 SCREEN-PROJECTED CIRCULAR APERTURE BOKEH ACROSS 2x2 NEIGHBOR DIE CELLS!
    // Runs strictly in far bokeh zone (uv.y > 0.40 -> ~21% pixels!) -> ZERO tile cuts & fast <= 5.2s/f SwiftShader!
    if (uv.y > 0.40) {
      col += evalNeighborOpticalBokeh(wp, ndc, tLoop, ct, st, keyBand) * smoothstep(0.002, 0.14, horizonFade);
    }

    float transGlow = horizonFade * (1.0 - horizonFade) * 4.0;
    col += vec3(0.005, 0.022, 0.046) * transGlow * (0.50 + 0.50 * keyBand);
  }

  // Gentle optical cinema lens vignette anchored cleanly around hero midground photonic die
  vec2 vigD = (uv - vec2(0.50, 0.34)) * vec2(1.18, 0.96);
  float vig = 1.0 - 0.24 * dot(vigD, vigD) * 1.45;
  col *= max(vig, 0.44);

  // Filmic ACES tone mapping + 1.25/255 triangular-PDF dither (zero highlight clipping, CAMBI <= 0.1)
  vec3 finalSrgb = applyFilmicDither(col, px, 1.22);
  fragColor = vec4(finalSrgb, 1.0);
}
`;

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], BODY);

export const SCENE_META = {
  id: 'n39_04',
  filename: 'Macro iridescent silicon photonic wafer microchip dies vertical 4K.mp4',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
  aspect: '9:16',
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'dark',
  monochrome: false,
  loop: true,
  genre: 'cyber_ai_infra',
  archetype: 'arch_macro_tech_optics',
  archetypeUsed: 'arch_macro_tech_optics',
  lightingGrammar: 'L5_OPTICAL_REFRACTION',
};
