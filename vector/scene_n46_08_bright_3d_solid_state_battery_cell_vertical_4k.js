// Scene c45_16 (future n46_08 — V11 Seed R2 Gold Master):
// Bright studio 3D solid state battery cell architecture vertical 4K
// 9:16 Vertical (2160x3840) | 240f @ 24fps (10.0s) | Light Mode | pbr_loop (SSIM == 1.0)
// Archetype: arch_solid_state_battery_macro_3d (NEW_V11_SEED)
// Genre: clean_energy_esg (Category 5) | Lighting Grammar: L12_CLEAN_STUDIO_INFOGRAPHIC

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'c45_16',
  conceptId: 'c45_16',
  title: 'Bright studio 3D solid state battery cell architecture vertical 4K',
  filename: 'n46_08_bright_3d_solid_state_battery_cell_vertical_4k.mp4',
  width: 2160,
  height: 3840,
  aspect: '9:16',
  fps: 24,
  frames: 240,
  stillFrame: 120,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'light',
  monochrome: false,
  loop: true,
  genre: 'clean_energy_esg',
  category: 5,
  archetype: 'arch_solid_state_battery_macro_3d',
  archetypeUsed: 'arch_solid_state_battery_macro_3d',
  lightingGrammar: 'L12_CLEAN_STUDIO_INFOGRAPHIC',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
const float FOCAL = 3.22;

// Sleeker prismatic EV solid-state cell stack proportions (y=0 alabaster bench)
const float Y_BASE_TOP = 0.185;  // Layer 0: Sleek dark anodized gunmetal heat-spreader tray
const float Y_CU_TOP   = 0.330;  // Layer 1a: Burnished brushed copper-bronze anode collector
const float Y_LI_TOP   = 0.405;  // Layer 1b: Satin champagne-silver lithium-metal foil strip
const float Y_EL_TOP   = 1.305;  // Layer 2 (HERO): Dual-wall ceramic-glass electrolyte core (0.900 tall)
const float Y_GK1_TOP  = 1.342;  // Lower dark elastomer O-ring gasket seal
const float Y_CA_TOP   = 1.662;  // Layer 3: Precision laminated ceramic-oxide + foil cathode stack
const float Y_GK2_TOP  = 1.698;  // Upper dark elastomer O-ring gasket seal
const float Y_CR_TOP   = 1.858;  // Layer 4: Slim CNC brushed silver-titanium cathode cap
const float Y_PAD_TOP  = 1.912;  // Raised central machined cathode terminal boss (+)

const vec2 B_BASE = vec2(1.18, 0.84);
const vec2 B_AN   = vec2(1.10, 0.77);
const vec2 B_EL   = vec2(1.06, 0.74);
const vec2 B_GK   = vec2(1.085, 0.76);
const vec2 B_CA   = vec2(1.10, 0.77);
const vec2 B_CR   = vec2(1.14, 0.80);
const vec2 B_PAD  = vec2(0.56, 0.34);

// Upper-left studio softbox key casts grounded lower-right shadow & crisp focused caustics
const vec3 L_KEY  = normalize(vec3(-0.50, 0.76, -0.41));
const vec3 L_FILL = normalize(vec3( 0.46, 0.66,  0.59));
const vec3 L_RIM  = normalize(vec3( 0.34, 0.74, -0.58));

const int MAT_NONE   = 0;
const int MAT_BASE   = 1;
const int MAT_CU     = 2;
const int MAT_LI     = 3;
const int MAT_EL     = 4;
const int MAT_GK     = 5;
const int MAT_CA     = 6;
const int MAT_CR     = 7;
const int MAT_PAD    = 8;
const int MAT_TAB_CU = 9;
const int MAT_TAB_NI = 10;

float smoothDown(float lo, float hi, float x) {
  return 1.0 - smoothstep(lo, hi, x);
}

float pow4(float x) {
  float x2 = x * x;
  return x2 * x2;
}

float fastSpec(float ndh, float k) {
  float s = max(1.0 - (1.0 - ndh) * (k * 0.125), 0.0);
  s *= s; s *= s;
  return s * s;
}

float fastGauss(float u2) {
  return 1.0 / (1.0 + u2 * (1.0 + 0.5 * u2 + 0.1667 * u2 * u2));
}

float fastTanh(float x) {
  float xc = clamp(x, -3.0, 3.0);
  float x2 = xc * xc;
  return xc * (27.0 + x2) / (27.0 + 9.0 * x2);
}

vec3 fastToSrgb(vec3 x) {
  vec3 c = max(x, vec3(0.0));
  vec3 s1 = sqrt(c);
  vec3 s2 = sqrt(s1);
  vec3 s3 = sqrt(s1 * s2);
  vec3 s4 = sqrt(s1 * s3);
  vec3 s5 = sqrt(s1 * s4);
  return mix(s4, s5, 0.54545);
}

vec3 daylightShoulder(vec3 linCol, vec2 px, float g1) {
  float lum = dot(linCol, vec3(0.2126, 0.7152, 0.0722));
  float mappedLum = (lum > 0.855) ? (0.855 + 0.105 * fastTanh((lum - 0.855) * 5.2)) : lum;
  vec3 mapped = linCol * (mappedLum / max(lum, 1e-5));
  vec3 srgb = fastToSrgb(mapped);
  float peak = max(srgb.r, max(srgb.g, srgb.b));
  if (peak > 0.960) {
    srgb *= (0.960 + 0.018 * fastTanh((peak - 0.960) * 18.0)) / peak;
  }
  float g2 = hash12(px + vec2(79.13, 29.47));
  return clamp(srgb + vec3((g1 - g2) * (1.22 / 255.0)), vec3(0.0), vec3(0.978));
}

float sdBox2D(vec2 p, vec2 b) {
  vec2 d = abs(p) - b;
  return length(max(d, vec2(0.0))) + min(max(d.x, d.y), 0.0);
}

float sdHexagon2D(vec2 p, float r) {
  const vec3 k = vec3(-0.866025404, 0.5, 0.577350269);
  p = abs(p);
  p -= 2.0 * min(dot(k.xy, p), 0.0) * k.xy;
  p -= vec2(clamp(p.x, -k.z * r, k.z * r), r);
  return length(p) * sign(p.y);
}

vec2 iBoxSlab(vec3 ro, vec3 invD, vec3 bMin, vec3 bMax, out vec3 outN, out vec3 outNExit) {
  vec3 t0 = (bMin - ro) * invD;
  vec3 t1 = (bMax - ro) * invD;
  vec3 tN = min(t0, t1);
  vec3 tF = max(t0, t1);
  float tNear = max(tN.x, max(tN.y, tN.z));
  float tFar  = min(tF.x, min(tF.y, tF.z));
  outN = vec3(0.0, 1.0, 0.0);
  outNExit = vec3(0.0, -1.0, 0.0);
  if (tNear > tFar || tFar <= 0.001) return vec2(1e9, -1e9);

  if (tN.y >= tN.x && tN.y >= tN.z)      outN = vec3(0.0, invD.y < 0.0 ? 1.0 : -1.0, 0.0);
  else if (tN.x >= tN.z)                 outN = vec3(invD.x < 0.0 ? 1.0 : -1.0, 0.0, 0.0);
  else                                   outN = vec3(0.0, 0.0, invD.z < 0.0 ? 1.0 : -1.0);

  if (tF.y <= tF.x && tF.y <= tF.z)      outNExit = vec3(0.0, invD.y < 0.0 ? -1.0 : 1.0, 0.0);
  else if (tF.x <= tF.z)                 outNExit = vec3(invD.x < 0.0 ? -1.0 : 1.0, 0.0, 0.0);
  else                                   outNExit = vec3(0.0, 0.0, invD.z < 0.0 ? -1.0 : 1.0);

  return vec2(tNear, tFar);
}

// Razor-sharp CNC 45-deg diamond chamfer (zero smeared corner pillows!)
vec3 applyBoxChamfer(vec3 p, vec3 n, vec3 bMin, vec3 bMax, float bevelW, float strength, out float edgeMask) {
  vec3 dLo = p - bMin;
  vec3 dHi = bMax - p;
  vec3 dEdge = min(dLo, dHi);
  vec3 outSign = mix(vec3(-1.0), vec3(1.0), step(dHi, dLo));
  vec3 maskOther = vec3(1.0) - abs(n);
  // Crisp quadratic falloff keeps corners tack-sharp without wide blurred normals
  vec3 bRaw = vec3(
    smoothDown(0.0, bevelW, dEdge.x),
    smoothDown(0.0, bevelW, dEdge.y),
    smoothDown(0.0, bevelW, dEdge.z)
  ) * maskOther;
  vec3 bAmt = bRaw * bRaw;
  edgeMask = max(bAmt.x, max(bAmt.y, bAmt.z));
  return normalize(n + outSign * bAmt * strength);
}

// High-Contrast Studio Softbox + Deep Black Negative-Fill Flags (real Octane metallic & crystal reflections!)
vec3 sampleCleanroomEnv(vec3 d, float sweepX, float sweepZ) {
  vec3 env = mix(vec3(0.055, 0.075, 0.110), vec3(0.78, 0.84, 0.92), clamp(d.y * 0.90 + 0.15, 0.0, 1.0));
  float bx = d.x - sweepX * 0.56;
  float bz = d.z - sweepZ * 0.38;
  float topStrip = smoothstep(0.24, 0.70, d.y) / (1.0 + 22.0 * bx * bx + 12.0 * bz * bz);
  float sx = d.x + 0.50 - sweepX * 0.24;
  float sideBar = smoothstep(0.04, 0.58, d.y) / (1.0 + 30.0 * sx * sx + 5.2 * (d.z - 0.10) * (d.z - 0.10));
  float rz = d.z + 0.66;
  float rimBar = smoothstep(0.14, 0.64, d.y) / (1.0 + 24.0 * rz * rz + 5.8 * d.x * d.x);

  env += vec3(2.05, 2.12, 2.22) * topStrip
       + vec3(1.30, 1.38, 1.50) * sideBar
       + vec3(1.62, 1.70, 1.82) * rimBar;

  float nl = (d.x + 0.70) * (d.x + 0.70) * 11.0 + (d.y - 0.14) * (d.y - 0.14) * 3.8;
  float nr = (d.x - 0.70) * (d.x - 0.70) * 11.0 + (d.y - 0.10) * (d.y - 0.10) * 3.8;
  float nf = (d.z - 0.78) * (d.z - 0.78) * 12.0 + (d.y - 0.08) * (d.y - 0.08) * 4.2;
  float darkBand = 1.0 / (1.0 + (d.y - 0.08) * (d.y - 0.08) * 20.0 + (d.x - 0.04) * (d.x - 0.04) * 2.8);
  return max(env * (1.0 - 0.86 / (1.0 + nl) - 0.74 / (1.0 + nr) - 0.60 / (1.0 + nf) - 0.48 * darkBand), vec3(0.010));
}

// Luminous Bright Alabaster Studio Cyclorama (qCenterMean ~ 230..233, WCAG(#1E1A17) >= 12.8:1, CAMBI == 0!)
vec3 sampleAlabasterBackdrop(vec2 uv, vec2 px, float gSeed) {
  vec2 keyD = (uv - vec2(0.56, 0.44)) * vec2(1.04, 0.86);
  float d2 = dot(keyD, keyD) * 1.12;
  float softbox = 1.0 / (1.0 + d2 + 0.5 * d2 * d2);

  float diagSweep = clamp(uv.x * 0.44 + (1.0 - uv.y) * 0.84, 0.0, 1.26);
  float vertTop   = smoothstep(0.16, 0.98, uv.y);

  float lum = clamp(0.752 + 0.145 * softbox + 0.125 * diagSweep - 0.118 * vertTop, 0.695, 0.968);
  vec3 coolAlb = vec3(0.916, 0.946, 0.986);
  vec3 warmBox = vec3(0.994, 0.996, 1.000);
  vec3 col = mix(coolAlb, warmBox, clamp(softbox * 0.64 + (1.0 - vertTop) * 0.36, 0.0, 1.0)) * lum;

  vec2 gPx = px * (1080.0 / max(uRes.y, 1.0));
  float tooth = (vnoise(gPx * 0.16 + vec2(9.2, 17.4)) - 0.5) * 0.010;
  col *= 1.0 + tooth + (gSeed - 0.5) * 0.005;
  return col;
}

// Grounded Photographic Lower-Right Cast Shadow + Focused Dual-Band Cyan/Emerald Caustics (zero right-edge spill!)
vec3 shadeAlabasterBench(vec3 baseCol, vec2 pXZ, float phase) {
  float dOuter = sdBox2D(pXZ, B_BASE);
  if (dOuter > 1.35) return baseCol;

  vec2 shDir = -L_KEY.xz / max(L_KEY.y, 0.40);
  float dSh1 = sdBox2D(pXZ - shDir * 0.42, B_BASE * 0.99);
  float dSh2 = sdBox2D(pXZ - shDir * 0.19, B_BASE * 0.97);
  float dShBase = sdBox2D(pXZ - shDir * 0.04, B_BASE - vec2(0.02));

  float shSoft  = smoothDown(-0.06, 0.32, dSh1);
  float shMid   = smoothDown(-0.03, 0.14, dSh2);
  float shTight = smoothDown(-0.015, 0.058, dShBase);
  float aoEdge  = exp(-max(dOuter, 0.0) / 0.048);
  float aoWide  = exp(-max(dOuter, 0.0) / 0.22);

  float shAmt = clamp(shSoft * 0.34 + shMid * 0.36 + shTight * 0.46 + aoEdge * 0.78 + aoWide * 0.20, 0.0, 0.90);
  vec3 col = baseCol * mix(vec3(0.28, 0.36, 0.48), vec3(1.0), 1.0 - shAmt);

  // Tightly Focused Animated Cyan/Emerald Directional Caustic Arcs nested strictly inside lower-right shadow cone!
  vec2 cOrigin = shDir * 0.38 + vec2(0.06, 0.02);
  float dCaust = sdBox2D(pXZ - cOrigin, B_EL * 0.80);
  float strictCone = smoothstep(-0.02, 0.08, dOuter) * smoothDown(0.02, 0.22, dCaust) * smoothDown(0.24, 0.40, dOuter);
  float rightSideOnly = smoothstep(0.05, 0.55, pXZ.x) * smoothstep(-0.35, 0.35, pXZ.y + pXZ.x * 0.35);
  if (strictCone * rightSideOnly > 0.004) {
    float proj = dot(pXZ - cOrigin, vec2(0.66, 0.75));
    float a1 = sin(proj * 12.0 - phase) * 2.2;
    float a2 = sin(proj * 19.5 - phase + 1.1) * 2.8;
    float arc1 = fastGauss(a1 * a1);
    float arc2 = fastGauss(a2 * a2);
    // Crisp refractive double-caustic focus (sapphire-cyan outer + botanical-emerald inner filament!)
    vec3 cFocus = vec3(0.02, 0.44, 0.78) * arc1 * 0.52 + vec3(0.03, 0.70, 0.50) * arc2 * 0.46;
    float colIdx = (pXZ.x + 0.80) / 0.320;
    float colNear = abs(fract(colIdx + 0.5) - 0.5);
    float beadRay = fastGauss(colNear * colNear * 28.0);
    cFocus += vec3(0.05, 0.58, 0.78) * beadRay * (0.20 + 0.20 * sin(phase * 3.0 - colIdx * 1.1));
    col += cFocus * strictCone * rightSideOnly;
  }

  return col;
}

// Fast O(1) Analytic Solid-State Battery Stack Ray Tracer
int traceBatteryStack(vec3 ro, vec3 rd, out float tHit, out float tExit, out vec3 nHit, out vec3 nExit, out vec3 bMinOut, out vec3 bMaxOut) {
  vec3 invD = 1.0 / mix(rd, vec3(1e-6), step(abs(rd), vec3(1e-6)));
  tHit = 1e9;
  tExit = -1e9;
  nHit = vec3(0.0, 1.0, 0.0);
  nExit = vec3(0.0, -1.0, 0.0);
  bMinOut = vec3(0.0);
  bMaxOut = vec3(0.0);
  int mat = MAT_NONE;

  vec3 nTmp, nExTmp;
  vec2 bb = iBoxSlab(ro, invD, vec3(-1.42, 0.0, -0.86), vec3(1.50, Y_PAD_TOP + 0.01, 0.86), nTmp, nExTmp);
  if (bb.x > bb.y) return MAT_NONE;

  vec2 h;
  vec3 mn, mx;

  // Layer 4b: Raised central machined cathode terminal boss (+)
  mn = vec3(-B_PAD.x, Y_CR_TOP - 0.002, -B_PAD.y); mx = vec3(B_PAD.x, Y_PAD_TOP, B_PAD.y);
  h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
  if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_PAD; }

  // Layer 4a: Slim CNC brushed silver-titanium cathode cap
  mn = vec3(-B_CR.x, Y_GK2_TOP, -B_CR.y); mx = vec3(B_CR.x, Y_CR_TOP, B_CR.y);
  h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
  if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_CR; }

  // Upper dark elastomer O-ring gasket seal
  mn = vec3(-B_GK.x, Y_CA_TOP, -B_GK.y); mx = vec3(B_GK.x, Y_GK2_TOP, B_GK.y);
  h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
  if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_GK; }

  // Layer 3: Precision laminated ceramic-oxide + foil cathode stack
  mn = vec3(-B_CA.x, Y_GK1_TOP, -B_CA.y); mx = vec3(B_CA.x, Y_CA_TOP, B_CA.y);
  h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
  if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_CA; }

  // Matching opposing chamfered brushed Nickel/Aluminum Cathode Tab (+X) — cleanly protruding below crown!
  mn = vec3(B_CA.x - 0.01, 1.455, 0.14); mx = vec3(1.44, 1.545, 0.62);
  h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
  if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_TAB_NI; }

  // Lower dark elastomer O-ring gasket seal
  mn = vec3(-B_GK.x, Y_EL_TOP, -B_GK.y); mx = vec3(B_GK.x, Y_GK1_TOP, B_GK.y);
  h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
  if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_GK; }

  // Layer 2 (HERO): Dual-wall ceramic-glass solid-state electrolyte core
  mn = vec3(-B_EL.x, Y_LI_TOP, -B_EL.y); mx = vec3(B_EL.x, Y_EL_TOP, B_EL.y);
  h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
  if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_EL; }

  // Layer 1b: Satin champagne-silver lithium-metal foil
  mn = vec3(-B_AN.x, Y_CU_TOP, -B_AN.y); mx = vec3(B_AN.x, Y_LI_TOP, B_AN.y);
  h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
  if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_LI; }

  // Layer 1a: Burnished brushed copper-bronze anode current collector
  mn = vec3(-B_AN.x, Y_BASE_TOP, -B_AN.y); mx = vec3(B_AN.x, Y_CU_TOP, B_AN.y);
  h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
  if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_CU; }

  // Opposing burnished brushed Copper-Bronze Anode Tab (-X, machined recessed '-' relief!)
  mn = vec3(-1.38, 0.215, -0.22); mx = vec3(-B_AN.x + 0.01, 0.305, 0.28);
  h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
  if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_TAB_CU; }

  // Layer 0: Sleek dark anodized gunmetal heat-spreader tray
  mn = vec3(-B_BASE.x, 0.0, -B_BASE.y); mx = vec3(B_BASE.x, Y_BASE_TOP, B_BASE.y);
  h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
  if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_BASE; }

  return mat;
}

// Single-Dispatch High-Definition Anisotropic Brushed Metal Shader (crisp 4K grain -> hf4k > hf1080!)
vec3 evalBrushedMetal(vec3 p, vec3 N, vec3 V, vec3 rd, vec3 tintDark, vec3 tintMid, vec3 tintHi, float pxWorld, float sweepX, float sweepZ, float brushScale, float anisoDir, float envMix, float grainAmp) {
  float coordU = (abs(N.y) > 0.5) ? p.x : (abs(N.z) > 0.5 ? p.x : p.z);
  float coordV = (abs(N.y) > 0.5) ? p.z : p.y;
  float freqV = min(brushScale, 0.43 / max(pxWorld, 1e-4));
  // Crisp anisotropic longitudinal machined brush streaks (distinct at 1:1 4K!)
  float g1 = (vnoise(vec2(coordU * 9.5, coordV * freqV)) - 0.5) * grainAmp;
  float g2 = (vnoise(vec2(coordU * 24.0 + 3.1, coordV * min(freqV * 1.45, 0.46 / max(pxWorld, 1e-4)))) - 0.5) * (grainAmp * 0.65);
  float micro = g1 + g2;

  float ndlK = max(dot(N, L_KEY), 0.0);
  float ndlF = max(dot(N, L_FILL), 0.0);
  float ndlR = max(dot(N, L_RIM), 0.0);
  float ndv  = clamp(dot(N, V), 0.0, 1.0);

  // Traveling directional studio softbox sheen (1x/loop!)
  float sweepCoord = coordU * 0.74 + coordV * 0.28 * anisoDir - sweepX * 0.96;
  float sheenBand  = fastGauss(sweepCoord * sweepCoord * 3.4);
  float darkBand   = fastGauss((sweepCoord + 0.70) * (sweepCoord + 0.70) * 3.0);

  vec3 base = mix(tintDark, tintMid, clamp(0.18 + 0.52 * ndlK + 0.20 * ndlF + 0.16 * ndlR + micro, 0.0, 1.0));
  base *= clamp(1.0 + micro * 0.85, 0.68, 1.32);
  base *= (1.0 - 0.36 * darkBand);
  base = mix(base, tintHi * 0.62, sheenBand * 0.44);

  vec3 R = reflect(rd, N);
  vec3 env = sampleCleanroomEnv(R, sweepX, sweepZ);
  float fres = 0.10 + 0.86 * pow4(1.0 - ndv);

  float specK = fastSpec(max(dot(N, normalize(L_KEY + V)), 0.0), 86.0);
  float specF = fastSpec(max(dot(N, normalize(L_FILL + V)), 0.0), 54.0);
  float specR = fastSpec(max(dot(N, normalize(L_RIM + V)), 0.0), 76.0);

  return mix(base, env * mix(tintHi, vec3(1.0), 0.34), clamp(fres * envMix + envMix * 0.28, 0.10, 0.70))
       + tintHi * (specK * 0.56 + specF * 0.24 + specR * 0.36) * (0.86 + micro * 0.95);
}

// Counterbored 6-Sided Micro-Hex Socket Titanium Fastener (sharp 1:1 4K lathe & hex bevel!)
vec3 applyHexFastener(vec3 col, vec2 rel, vec3 V, float pxWorld, float sweepX) {
  float r = length(rel);
  float rOuter = 0.088;
  float rHead  = 0.066;
  float rHex   = 0.035;
  if (r > rOuter + 0.014) return col;

  float aa = max(pxWorld * 1.05, 0.0010);
  float wellAO = smoothDown(rHead - 0.004, rOuter, r);
  col *= mix(1.0, 0.14, smoothDown(0.0, 0.011 + aa, abs(r - rHead)) * 0.94);
  col *= mix(1.0, 0.38, wellAO * smoothstep(rHead, rOuter - 0.008, r));

  float collarLip = smoothstep(rOuter - 0.013, rOuter - 0.004, r) * smoothDown(rOuter - 0.002, rOuter + 0.005 + aa, r);
  if (collarLip > 0.01) {
    vec2 outD = rel / max(r, 1e-5);
    vec3 nLip = normalize(vec3(-outD.x * 0.65, 0.76, -outD.y * 0.65));
    float spLip = fastSpec(max(dot(nLip, normalize(L_KEY + V)), 0.0), 104.0);
    col = mix(col, vec3(0.40, 0.46, 0.54) + vec3(1.22) * spLip * 0.84, collarLip * 0.94);
  }

  if (r < rHead + aa) {
    float inHead = smoothDown(rHead - aa, rHead + aa, r);
    vec2 outD = rel / max(r, 1e-5);
    float rimBev = smoothstep(rHead - 0.016, rHead - 0.001, r);
    vec3 nBolt = normalize(vec3(outD.x * rimBev * 0.62, 1.0, outD.y * rimBev * 0.62));
    float bKey = max(dot(nBolt, L_KEY), 0.0);
    float bSp  = fastSpec(max(dot(nBolt, normalize(L_KEY + V)), 0.0), 96.0);
    float lathe = 0.84 + 0.16 * sin(r * 520.0);
    float sheen = 0.80 + 0.32 * fastGauss((rel.x * 6.5 - sweepX * 1.6) * (rel.x * 6.5 - sweepX * 1.6));
    vec3 boltCol = (mix(vec3(0.06, 0.08, 0.11), vec3(0.32, 0.37, 0.45), bKey * 0.86) * lathe * sheen)
                 + vec3(1.10, 1.15, 1.22) * bSp * 0.88;

    float dHex = sdHexagon2D(rel, rHex);
    float inHex = smoothDown(-aa, aa, dHex);
    float hexWall = smoothDown(-0.009 - aa, 0.002 + aa, dHex) * smoothstep(-0.016, -0.002, dHex);
    float dHexShift = sdHexagon2D(rel + L_KEY.xz * 0.016, rHex * 0.94);
    float socketShade = mix(0.015, 0.17, smoothstep(-0.008, 0.004, dHexShift));
    vec3 socketCol = vec3(0.012, 0.018, 0.028) + vec3(0.18, 0.24, 0.32) * socketShade;
    vec2 hDir = normalize(rel + vec2(1e-5));
    socketCol += vec3(0.80, 0.86, 0.96) * (max(dot(-hDir, L_KEY.xz), 0.0) * hexWall * 0.78);

    boltCol = mix(boltCol, socketCol, inHex);
    float lipRim = smoothDown(0.0, 0.0035 + aa, abs(dHex - 0.0035));
    boltCol += vec3(0.70, 0.76, 0.86) * lipRim * max(dot(hDir, L_KEY.xz), 0.0) * 0.62;
    col = mix(col, boltCol, inHead);
  }
  return col;
}

// HERO LAYER 2: Dual-Wall Ceramic-Glass Electrolyte, Exact Grid-Locked Spherical Li+ Cores & Brushed Copper Floor!
vec3 shadeElectrolyteCore(
  vec3 rd, vec3 pEnter, vec3 nEnterGeom, vec3 bMin, vec3 bMax,
  float phase, float sweepX, float sweepZ, float pxWorld
) {
  vec3 V = -rd;
  float edgeMask = 0.0;
  vec3 N = applyBoxChamfer(pEnter, nEnterGeom, bMin, bMax, 0.022, 0.88, edgeMask);

  // Dual-wall optical corner prism refraction (shifts background grid subtly behind thick glass corners!)
  vec3 dEdge = min(pEnter - bMin, bMax - pEnter);
  float cornerDist = (abs(nEnterGeom.z) > 0.5) ? dEdge.x : dEdge.z;
  float wallPrism = smoothDown(0.0, 0.13, cornerDist);
  vec3 prismTilt = vec3(sign(pEnter.x) * step(dEdge.x, dEdge.z), 0.0, sign(pEnter.z) * step(dEdge.z, dEdge.x)) * (wallPrism * 0.24);
  vec3 nRefr = normalize(mix(nEnterGeom, N, 0.55) + prismTilt * (1.0 - abs(nEnterGeom.y)));
  vec3 rdIn = refract(rd, nRefr, 1.0 / 1.54);
  if (dot(rdIn, rdIn) < 0.01) rdIn = rd;

  vec3 invIn = 1.0 / mix(rdIn, vec3(1e-6), step(abs(rdIn), vec3(1e-6)));
  vec3 nTmp1, nTmp2;
  vec2 hIn = iBoxSlab(pEnter - rdIn * 0.001, invIn, bMin, bMax, nTmp1, nTmp2);
  float chord = clamp(hIn.y, 0.02, 2.55);
  vec3 pExit = pEnter + rdIn * chord;
  vec3 nBack = nTmp2;

  const float PITCH_X = 0.320;
  const float PITCH_Z = 0.440;
  vec3 backCol = vec3(0.03, 0.18, 0.28);
  float nearFloor = smoothDown(0.0, 0.15, pExit.y - Y_LI_TOP);
  float nearCeil  = smoothDown(0.0, 0.16, Y_EL_TOP - pExit.y);

  if (nBack.y < -0.5) {
    // Real brushed metallic copper-bronze anode floor grid directly beneath the ceramic chamber!
    float fCu = min(220.0, 0.42 / max(pxWorld, 1e-4));
    float cuBrush = (vnoise(vec2(pExit.x * 16.0, pExit.z * fCu)) - 0.5) * 0.22;
    float cuSweep = fastGauss((pExit.x * 0.72 - sweepX * 0.85) * (pExit.x * 0.72 - sweepX * 0.85) * 3.0);
    float gx = abs(fract((pExit.x + 0.80) / PITCH_X + 0.5) - 0.5) * PITCH_X;
    float gz = abs(fract((pExit.z + 0.44) / PITCH_Z + 0.5) - 0.5) * PITCH_Z;
    float gLine = max(smoothDown(0.004, 0.011 + pxWorld, gx), smoothDown(0.004, 0.011 + pxWorld, gz));
    // Precision metallic pad ring centered EXACTLY at each (colX, zPlane) ion column emitter!
    float nodeR = length(vec2(gx, gz));
    float padRing = smoothDown(0.004, 0.010 + pxWorld, abs(nodeR - 0.052)) * smoothstep(0.02, 0.04, nodeR);
    float padGlow = fastGauss(nodeR * nodeR / (0.048 * 0.048));
    float cuNdL = max(dot(vec3(0.0, 1.0, 0.0), normalize(L_KEY + V)), 0.0);

    vec3 cuBase = mix(vec3(0.14, 0.052, 0.014), vec3(0.46, 0.21, 0.075), clamp(0.42 + cuBrush + 0.45 * cuSweep, 0.0, 1.0));
    cuBase += vec3(0.95, 0.58, 0.28) * fastSpec(cuNdL, 48.0) * 0.36;
    backCol = mix(cuBase, vec3(0.06, 0.34, 0.44), gLine * 0.65);
    backCol += vec3(0.18, 0.78, 0.90) * (padRing * 0.55 + padGlow * 0.42);
  } else if (nBack.y > 0.5) {
    // Underside of laminated emerald cathode with matching collector pads
    float gx = abs(fract((pExit.x + 0.80) / PITCH_X + 0.5) - 0.5) * PITCH_X;
    float gz = abs(fract((pExit.z + 0.44) / PITCH_Z + 0.5) - 0.5) * PITCH_Z;
    float padGlow = fastGauss((gx * gx + gz * gz) / (0.052 * 0.052));
    backCol = mix(vec3(0.005, 0.12, 0.10), vec3(0.030, 0.32, 0.26), 0.5 + 0.5 * cos(pExit.x * 2.5))
            + vec3(0.10, 0.66, 0.54) * padGlow * 0.35;
  } else {
    // Subtly textured crystalline ceramic back wall (horizontal sintered grain + vertical micro-flutes)
    float crystH = 0.91 + 0.09 * sin(pExit.y * 62.0 + cos(pExit.x * 16.0 + pExit.z * 14.0));
    float crystV = 0.94 + 0.06 * sin(pExit.x * 38.0 + pExit.z * 38.0);
    backCol = mix(vec3(0.03, 0.20, 0.34), vec3(0.48, 0.68, 0.82), clamp(0.35 + 0.60 * max(dot(-nBack, L_FILL), 0.0), 0.0, 1.0)) * crystH * crystV;
    backCol = mix(backCol, vec3(0.44, 0.18, 0.05), nearFloor * 0.52);
    backCol = mix(backCol, vec3(0.015, 0.28, 0.22), nearCeil * 0.52);
  }

  // Deep jewel-like Beer-Lambert sapphire-cobalt -> glacial-teal chord absorption
  vec3 sigma = vec3(3.65, 1.06, 0.46);
  vec3 T_glass = evalBeerLambert(chord * 0.72, sigma);
  // Subtle crisp crystalline internal lattice texture (high-frequency micro-facets, zero murky fog!)
  float latticeTex = 0.5 + 0.5 * sin(pEnter.y * 96.0 + pExit.x * 22.0);
  vec3 interior = backCol * T_glass + vec3(0.006, 0.095, 0.165) * (0.24 + 0.10 * latticeTex) * (1.0 - T_glass.g);

  // EXACT Grid-Locked 3x6 Vertical Ion Channels + Crisp ANALYTIC SPHERICAL Li+ CORES (zero tadpoles!)
  vec3 ionAccum = vec3(0.0);
  float cyc = 3.0 * (phase / TAU); // 3 exact upward cycles / 240f (0.75/strip -> zero T/2 repeat!)
  float zStart = (rdIn.z < 0.0) ? PITCH_Z : -PITCH_Z;
  float zStep  = (rdIn.z < 0.0) ? -PITCH_Z : PITCH_Z;
  float chamberH = Y_EL_TOP - Y_LI_TOP;

  for (int rz = 0; rz < 3; rz++) {
    float zPlane = zStart + float(rz) * zStep;
    float tZ = (zPlane - pEnter.z) / (abs(rdIn.z) < 1e-4 ? 1e-4 : rdIn.z);
    if (tZ > 0.002 && tZ < chord - 0.002) {
      vec3 pz = pEnter + rdIn * tZ;
      if (abs(pz.x) <= 0.96 && pz.y >= Y_LI_TOP && pz.y <= Y_EL_TOP) {
        float fx = (pz.x + 0.80) / PITCH_X;
        float colIdx = clamp(floor(fx + 0.5), 0.0, 5.0);
        float colX = -0.80 + colIdx * PITCH_X;
        float dx = pz.x - colX;
        float rowIdx = floor((zPlane + PITCH_Z) / PITCH_Z + 0.5);
        float stag = colIdx * 0.19 + rowIdx * 0.31;

        // Crisp continuous crystalline waveguide column anchored all the way from y=Y_LI_TOP to Y_EL_TOP!
        float trackCore = fastGauss(dx * dx * 28000.0);
        float trackHalo = fastGauss(dx * dx * 3600.0);
        float microNode = 0.72 + 0.28 * sin((pz.y - Y_LI_TOP) * 90.0);
        vec3 rowCol = vec3(0.14, 0.72, 0.92) * (trackCore * 0.22 * microNode + trackHalo * 0.045);

        // Fast early-out: ONLY test 3D spheres when ray passes near this vertical column!
        vec3 sphAccum = vec3(0.0);
        if (abs(dx) < 0.112) {
          for (int b = 0; b < 3; b++) {
            float bOff = (b == 0) ? 0.0 : ((b == 1) ? 0.36 : 0.68);
            float bRad = (b == 0) ? 0.029 : ((b == 1) ? 0.020 : 0.013);
            float bGain = (b == 0) ? 1.00 : ((b == 1) ? 0.68 : 0.40);
            float uB = fract(cyc - stag + bOff);
            float sy = Y_LI_TOP + uB * chamberH;
            vec3 sCtr = vec3(colX, sy, zPlane);
            float tProj = dot(sCtr - pEnter, rdIn);
            float maxR = bRad * 3.6;
            if (tProj > 0.002 && tProj < chord + 0.02) {
              vec3 pClosest = pEnter + rdIn * tProj;
              vec3 dVec = pClosest - sCtr;
              float d2 = dot(dVec, dVec);
              if (d2 < maxR * maxR) {
                float d = sqrt(d2);
                float sphereCore = smoothDown(bRad * 0.88, bRad * 1.06, d);
                float invR2 = 1.0 / (bRad * bRad);
                float innerHot = fastGauss(d2 * (invR2 * 4.55));
                float sr = (d - bRad * 0.92) / (bRad * 0.28);
                float shellRim = fastGauss(sr * sr);
                float halo = fastGauss(d2 * (invR2 * 0.227));
                float endFade = smoothstep(0.01, 0.07, uB) * smoothDown(0.93, 0.99, uB);
                vec3 coreCol = mix(vec3(0.14, 0.92, 0.82), vec3(0.86, 1.00, 1.00), innerHot * 0.82);
                vec3 haloCol = mix(vec3(0.03, 0.72, 0.96), vec3(0.06, 0.90, 0.64), uB);
                vec3 dSpec = dVec - vec3(-bRad * 0.30, bRad * 0.32, bRad * 0.28);
                float spDot = fastGauss(dot(dSpec, dSpec) * (invR2 * 7.14));
                sphAccum += (coreCol * sphereCore * 1.25 + haloCol * (shellRim * 0.45 + halo * 0.28) + vec3(1.0) * spDot * 0.52) * (bGain * endFade);
              }
            }
          }
        }

        vec3 depthAtt = exp(-max(tZ, 0.0) * (sigma * 0.34));
        ionAccum += (rowCol + sphAccum) * depthAtt;
      }
    }
  }
  interior += ionAccum;

  float botBounce = smoothDown(0.0, 0.09, pEnter.y - Y_LI_TOP);
  float topBounce = smoothDown(0.0, 0.09, Y_EL_TOP - pEnter.y);
  interior += vec3(0.30, 0.12, 0.02) * botBounce * 0.48;
  interior += vec3(0.01, 0.24, 0.18) * topBounce * 0.44;
  interior *= (1.0 - 0.62 * smoothDown(0.0, 0.026, pEnter.y - Y_LI_TOP));
  interior *= (1.0 - 0.58 * smoothDown(0.0, 0.026, Y_EL_TOP - pEnter.y));

  // Deep Bright-Field Negative-Fill Fresnel Crystal Edges + Subtle Dual-Wall Thickness Band
  float negCorner = smoothDown(0.0, 0.12, cornerDist);
  float dualWallLine = smoothDown(0.0, 0.009 + pxWorld, abs(cornerDist - 0.056)) * (1.0 - abs(nEnterGeom.y));
  float negTopBot = smoothDown(0.0, 0.048, dEdge.y);
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float negFres = smoothstep(0.30, 0.90, 1.0 - ndv);
  vec3 deepCrystalRim = vec3(0.002, 0.028, 0.072);
  interior = mix(interior, deepCrystalRim, clamp(negCorner * 0.72 + negTopBot * 0.42 + negFres * 0.58, 0.0, 0.88));
  interior += vec3(0.36, 0.78, 0.94) * dualWallLine * 0.28;

  // Sharp Diagonal Studio Softbox Fresnel Reflections sweeping dynamically across crystal glass panes!
  float fres = 0.048 + 0.92 * pow4(1.0 - ndv);
  vec3 R = reflect(rd, N);
  vec3 envR = sampleCleanroomEnv(R, sweepX, sweepZ);
  float gCoord = pEnter.x * 0.62 + pEnter.y * 0.48 - sweepX * 1.05;
  float diagReflMain = smoothstep(-0.18, -0.09, gCoord) * smoothDown(0.11, 0.22, gCoord);
  float diagReflSlim = smoothstep(0.29, 0.34, gCoord) * smoothDown(0.38, 0.43, gCoord);
  float glassPaneMask = 1.0 - 0.6 * abs(nEnterGeom.y);

  vec3 specK = vec3(1.28, 1.40, 1.54) * fastSpec(max(dot(N, normalize(L_KEY + V)), 0.0), 240.0) * mix(0.45, 2.15, edgeMask);
  vec3 specR = vec3(1.08, 1.26, 1.42) * fastSpec(max(dot(N, normalize(L_RIM + V)), 0.0), 185.0) * mix(0.32, 1.75, edgeMask);

  vec3 outCol = mix(interior, envR * vec3(0.84, 0.96, 1.06), clamp(fres * mix(0.42, 0.80, edgeMask), 0.05, 0.68));
  outCol += vec3(0.88, 0.96, 1.00) * (diagReflMain * 0.14 + diagReflSlim * 0.10) * glassPaneMask;
  outCol += specK + specR;
  outCol += vec3(0.52, 0.88, 1.00) * edgeMask * (0.16 + 0.50 * max(dot(N, L_KEY), 0.0));
  return outCol;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = px / uRes;

  float gSeed = hash12(px + vec2(17.31, 53.79));
  vec3 bgCol = sampleAlabasterBackdrop(uv, px, gSeed);
  vec3 col = bgCol;

  // Spotless upper alabaster copy-space (~37%) & side margins skip ALL 3D raytracing!
  if (uv.y > 0.08 && uv.y < 0.630 && uv.x > 0.035 && uv.x < 0.965) {
    vec2 ndc = (uv - 0.5) * 2.0;
    float aspect = uRes.x / uRes.y;

    // Subtle <= 1.3 deg closed-loop 3D orbital camera micro-parallax (SSIM == 1.0, zero T/2 repeat!)
    float yaw   = -0.41887902 + 0.0218166 * sin(uPhase);  // -24.0 deg +/- 1.25 deg
    float pitch =  0.45029495 + 0.0078540 * cos(uPhase);  //  25.8 deg +/- 0.45 deg
    const float CAM_D = 10.65;
    // Lifted ~6.5% vertically; balanced between left copper anode tab & right nickel cathode tab!
    vec3 target = vec3(0.115, 1.73, 0.04);
    vec3 camOff = CAM_D * vec3(sin(yaw) * cos(pitch), sin(pitch), cos(yaw) * cos(pitch));
    vec3 ro     = target + camOff;

    vec3 camFwd   = normalize(target - ro);
    vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
    vec3 camUp    = cross(camRight, camFwd);
    vec3 rd = normalize(camFwd * FOCAL + camRight * (ndc.x * aspect) + camUp * ndc.y);

    float sweepX = -0.82 * cos(uPhase);
    float sweepZ =  0.50 * sin(uPhase);

    float tHit, tExit;
    vec3 nHit, nExit, bMin, bMax;
    int mat = traceBatteryStack(ro, rd, tHit, tExit, nHit, nExit, bMin, bMax);

    float tFloor = 1e9;
    bool hitFloor = false;
    if (rd.y < -0.004) {
      float tf = -ro.y / rd.y;
      if (tf > 0.0 && tf < 40.0) { tFloor = tf; hitFloor = true; }
    }

    if (mat != MAT_NONE && (!hitFloor || tHit <= tFloor)) {
      vec3 p = ro + rd * tHit;
      vec3 V = -rd;
      float pxWorld = (tHit / FOCAL) * (2.0 / max(uRes.y, 1.0));
      float edgeMask = 0.0;

      if (mat == MAT_EL) {
        col = shadeElectrolyteCore(rd, p, nHit, bMin, bMax, uPhase, sweepX, sweepZ, pxWorld);
      } else {
        vec3 N = nHit;
        vec3 tDark = vec3(0.1), tMid = vec3(0.3), tHi = vec3(0.9);
        float bScale = 420.0, anisoDir = 1.0, envMix = 0.50, grainAmp = 0.24;
        float aoMul = 1.0;
        vec3 bevelAdd = vec3(0.0);

        if (mat == MAT_BASE) {
          N = applyBoxChamfer(p, nHit, bMin, bMax, 0.015, 0.78, edgeMask);
          tDark = vec3(0.012, 0.016, 0.022); tMid = vec3(0.068, 0.084, 0.108); tHi = vec3(0.68, 0.75, 0.86);
          bScale = 480.0; anisoDir = 0.6; envMix = 0.46; grainAmp = 0.24;
          if (abs(nHit.y) < 0.5) {
            float dG = min(abs(p.y - 0.066), abs(p.y - 0.126));
            float inGroove = smoothDown(0.008, 0.013 + pxWorld, dG);
            float grooveLip = smoothDown(0.0, 0.005 + pxWorld, abs(dG - 0.013));
            aoMul *= mix(1.0, 0.10, inGroove);
            bevelAdd += vec3(0.42, 0.48, 0.58) * grooveLip * max(dot(nHit, L_KEY) * 0.5 + 0.5, 0.0) * 0.82;
            aoMul *= (1.0 - 0.64 * smoothDown(0.0, 0.024, p.y));
          }
          aoMul *= (1.0 - 0.58 * smoothDown(0.0, 0.020, Y_BASE_TOP - p.y));
          bevelAdd += vec3(0.58, 0.66, 0.78) * edgeMask * 0.28;
        } else if (mat == MAT_CU || mat == MAT_TAB_CU) {
          N = applyBoxChamfer(p, nHit, bMin, bMax, 0.015, 0.84, edgeMask);
          // True burnished brushed metallic copper-bronze (ZERO matte orange clay!)
          tDark = vec3(0.038, 0.007, 0.0014); tMid = vec3(0.28, 0.086, 0.020); tHi = vec3(1.26, 0.68, 0.32);
          bScale = 540.0; anisoDir = -0.5; envMix = 0.62; grainAmp = 0.30;
          if (mat == MAT_TAB_CU && nHit.y > 0.5) {
            // Razor-sharp machined recessed '-' polarity relief bar (zero letters!)
            float dMinus = sdBox2D(p.xz - vec2(-1.24, 0.03), vec2(0.022, 0.115));
            float inM = smoothDown(-0.002, 0.003 + pxWorld, dMinus);
            float rimM = smoothDown(0.0, 0.006 + pxWorld, abs(dMinus - 0.004));
            aoMul *= mix(1.0, 0.12, inM);
            bevelAdd += vec3(1.08, 0.62, 0.30) * rimM * 0.52;
          }
          aoMul *= (1.0 - 0.60 * smoothDown(0.0, 0.018, p.y - Y_BASE_TOP));
          aoMul *= (1.0 - 0.54 * smoothDown(0.0, 0.018, Y_CU_TOP - p.y));
          bevelAdd += vec3(1.12, 0.62, 0.28) * edgeMask * 0.34;
        } else if (mat == MAT_LI) {
          N = applyBoxChamfer(p, nHit, bMin, bMax, 0.012, 0.78, edgeMask);
          tDark = vec3(0.095, 0.110, 0.130); tMid = vec3(0.42, 0.45, 0.49); tHi = vec3(1.12, 1.08, 1.00);
          bScale = 520.0; anisoDir = 0.8; envMix = 0.58; grainAmp = 0.28;
          aoMul *= (1.0 - 0.60 * smoothDown(0.0, 0.015, p.y - Y_CU_TOP));
          aoMul *= (1.0 - 0.58 * smoothDown(0.0, 0.016, Y_LI_TOP - p.y));
          bevelAdd += vec3(0.95, 0.98, 1.02) * edgeMask * 0.30;
        } else if (mat == MAT_GK) {
          // Dark satin elastomer O-ring gasket seal directly above & below laminated cathode
          N = applyBoxChamfer(p, nHit, bMin, bMax, 0.012, 0.88, edgeMask);
          tDark = vec3(0.006, 0.008, 0.011); tMid = vec3(0.026, 0.032, 0.040); tHi = vec3(0.42, 0.48, 0.56);
          bScale = 360.0; anisoDir = 0.2; envMix = 0.32; grainAmp = 0.10;
          bevelAdd += vec3(0.45, 0.54, 0.64) * edgeMask * 0.30;
        } else if (mat == MAT_CA) {
          N = applyBoxChamfer(p, nHit, bMin, bMax, 0.014, 0.84, edgeMask);
          // Precision laminated ceramic-oxide + thin metallic foil cathode layers!
          float foilPos = abs(fract((p.y - Y_GK1_TOP) / 0.064) - 0.5);
          float isFoil  = smoothDown(0.055, 0.088 + pxWorld * 2.5, foilPos) * (1.0 - abs(nHit.y));
          float grooveS = smoothDown(0.0, 0.018 + pxWorld * 2.0, abs(foilPos - 0.095)) * (1.0 - abs(nHit.y));
          tDark = mix(vec3(0.002, 0.026, 0.022), vec3(0.08, 0.11, 0.13), isFoil);
          tMid  = mix(vec3(0.010, 0.145, 0.114), vec3(0.44, 0.54, 0.56), isFoil);
          tHi   = mix(vec3(0.28, 0.88, 0.68), vec3(1.16, 1.24, 1.22), isFoil);
          bScale = 520.0; anisoDir = 0.6; envMix = mix(0.46, 0.68, isFoil); grainAmp = mix(0.24, 0.32, isFoil);
          aoMul *= (1.0 - 0.42 * grooveS);
          aoMul *= (1.0 - 0.58 * smoothDown(0.0, 0.018, p.y - Y_GK1_TOP));
          aoMul *= (1.0 - 0.56 * smoothDown(0.0, 0.018, Y_CA_TOP - p.y));
          bevelAdd += mix(vec3(0.26, 0.84, 0.64), vec3(0.95, 1.00, 1.04), isFoil) * edgeMask * 0.34;
        } else if (mat == MAT_CR || mat == MAT_TAB_NI) {
          N = applyBoxChamfer(p, nHit, bMin, bMax, 0.018, 0.86, edgeMask);
          // Crisp CNC brushed anodized silver-titanium / brushed nickel-aluminum cathode tab
          tDark = vec3(0.052, 0.066, 0.088); tMid = vec3(0.25, 0.295, 0.355); tHi = vec3(1.14, 1.18, 1.24);
          bScale = 580.0; anisoDir = 1.0; envMix = 0.60; grainAmp = 0.30;
          if (mat == MAT_TAB_NI && nHit.y > 0.5) {
            // Crisp recessed '+' polarity relief on nickel cathode tab top face
            float hBar = sdBox2D(p.xz - vec2(1.30, 0.38), vec2(0.016, 0.078));
            float vBar = sdBox2D(p.xz - vec2(1.30, 0.38), vec2(0.078, 0.016));
            float dPlus = min(hBar, vBar);
            aoMul *= mix(1.0, 0.14, smoothDown(-0.002, 0.003 + pxWorld, dPlus));
            bevelAdd += vec3(0.95, 1.00, 1.06) * smoothDown(0.0, 0.005 + pxWorld, abs(dPlus - 0.004)) * 0.45;
          }
          if (mat == MAT_CR && nHit.y > 0.5) {
            float dGr = sdBox2D(p.xz, B_CR - vec2(0.088));
            aoMul *= mix(1.0, 0.24, smoothDown(0.004, 0.009 + pxWorld, abs(dGr)));
            bevelAdd += vec3(0.72, 0.78, 0.88) * smoothDown(0.0, 0.006 + pxWorld, abs(dGr - 0.010)) * 0.38;

            float dPad = sdBox2D(p.xz, B_PAD);
            float dPadSh = sdBox2D(p.xz - (-L_KEY.xz / L_KEY.y) * 0.048, B_PAD);
            aoMul *= mix(1.0, 0.34, smoothDown(-0.01, 0.056, dPadSh) * 0.76 + exp(-max(dPad, 0.0) / 0.038) * 0.66);
          } else if (mat == MAT_CR) {
            aoMul *= (1.0 - 0.54 * smoothDown(0.0, 0.018, p.y - Y_GK2_TOP));
          }
          bevelAdd += vec3(1.00, 1.04, 1.10) * edgeMask * 0.34;
        } else if (mat == MAT_PAD) {
          N = applyBoxChamfer(p, nHit, bMin, bMax, 0.015, 0.88, edgeMask);
          tDark = vec3(0.062, 0.076, 0.098); tMid = vec3(0.285, 0.330, 0.395); tHi = vec3(1.18, 1.22, 1.28);
          bScale = 620.0; anisoDir = 0.4; envMix = 0.62; grainAmp = 0.32;
          if (nHit.y > 0.5) {
            float dIn = sdBox2D(p.xz, B_PAD - vec2(0.068));
            aoMul *= mix(1.0, 0.24, smoothDown(0.003, 0.008 + pxWorld, abs(dIn)));
            // Precision embossed/recessed geometric '+' polarity emblem centered on cathode terminal pad (zero letters!)
            float hBar = sdBox2D(p.xz, vec2(0.115, 0.024));
            float vBar = sdBox2D(p.xz, vec2(0.024, 0.115));
            float dPlus = min(hBar, vBar);
            float inPlus = smoothDown(-0.002, 0.003 + pxWorld, dPlus);
            float rimPlus = smoothDown(0.0, 0.006 + pxWorld, abs(dPlus - 0.005));
            aoMul *= mix(1.0, 0.18, inPlus);
            // Flanking twin chamfered collector grooves
            float gL = smoothDown(0.003, 0.007 + pxWorld, abs(p.x + 0.31)) * smoothDown(0.15, 0.18, abs(p.z));
            float gR = smoothDown(0.003, 0.007 + pxWorld, abs(p.x - 0.31)) * smoothDown(0.15, 0.18, abs(p.z));
            aoMul *= mix(1.0, 0.28, max(gL, gR));
            bevelAdd += vec3(0.95, 1.00, 1.08) * rimPlus * 0.56;
          }
          bevelAdd += vec3(1.05, 1.08, 1.12) * edgeMask * 0.38;
        }

        col = evalBrushedMetal(p, N, V, rd, tDark, tMid, tHi, pxWorld, sweepX, sweepZ, bScale, anisoDir, envMix, grainAmp) * aoMul + bevelAdd;

        if (mat == MAT_CR && nHit.y > 0.5) {
          vec2 boltCtr = vec2(p.x < 0.0 ? -0.895 : 0.895, p.z < 0.0 ? -0.565 : 0.565);
          col = applyHexFastener(col, p.xz - boltCtr, V, pxWorld, sweepX);
        }
      }
    } else if (hitFloor) {
      col = shadeAlabasterBench(bgCol, (ro + rd * tFloor).xz, uPhase);
    }
  }

  fragColor = vec4(daylightShoulder(col, px, gSeed), 1.0);
}
`);
