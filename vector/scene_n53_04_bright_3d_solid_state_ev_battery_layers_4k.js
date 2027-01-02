// Scene c53_07 (n53_04):
// Bright studio 3D solid state EV battery electrode layers macro 4K
// 16:9 Widescreen (3840x2160) | 240f @ 24fps (10.0s) | Light Mode | pbr_loop (SSIM == 1.0)
// Archetype: arch_solid_state_battery_macro_3d (Clone-Mutated >= 5/6 axes vs n46_08)
// Genre: clean_energy_esg (Category 5) | Lighting Grammar: L12_CLEAN_STUDIO_INFOGRAPHIC

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'c53_07',
  conceptId: 'c53_07',
  title: 'Bright studio 3D solid state EV battery electrode layers macro 4K',
  filename: 'n53_04_bright_3d_solid_state_ev_battery_layers_4k.mp4',
  width: 3840,
  height: 2160,
  aspect: '16:9',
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
const float FOCAL = 3.65;

// 6-Tier Stepped Horizontal Architectural EV Solid-State Cutaway (y=0 cleanroom bench)
const float Y_BASE_TOP = 0.175;  // Layer 0: Machined anodized dark-slate finned cooling baseplate
const float Y_CU_TOP   = 0.320;  // Layer 1a: Stepped brushed burnished rose-copper anode collector
const float Y_LI_TOP   = 0.388;  // Layer 1b: Satin champagne-platinum interfacial lithium foil
const float Y_EL_TOP   = 1.168;  // Layer 2 (HERO): Dual-wall cobalt-sapphire ceramic electrolyte core
const float Y_GK1_TOP  = 1.214;  // Lower dark-graphite elastomer compression gasket
const float Y_CALO_TOP = 1.384;  // Layer 3a: Exposed stepped lower emerald-teal cathode terrace
const float Y_CAHI_TOP = 1.584;  // Layer 3b: Upper emerald-teal laminated ceramic-foil cathode stack
const float Y_GK2_TOP  = 1.628;  // Upper dark-graphite elastomer compression gasket
const float Y_CR_TOP   = 1.792;  // Layer 4a: Machined satin silver-titanium top clamp lid
const float Y_PAD_TOP  = 1.842;  // Layer 4b: Low-profile central polarity relief boss (+)

// Upper-left-back cleanroom softbox key casts grounded lower-right shadow away from left copy-space
const vec3 L_KEY  = normalize(vec3(-0.36, 0.76, -0.54));
const vec3 L_FILL = normalize(vec3( 0.52, 0.64,  0.56));
const vec3 L_RIM  = normalize(vec3( 0.44, 0.70, -0.56));

const int MAT_NONE      = 0;
const int MAT_BASE      = 1;
const int MAT_CU        = 2;
const int MAT_BUSBAR_CU = 3;
const int MAT_LI        = 4;
const int MAT_EL        = 5;
const int MAT_GK        = 6;
const int MAT_CA_LO     = 7;
const int MAT_CA_HI     = 8;
const int MAT_CR        = 9;
const int MAT_PAD       = 10;
const int MAT_BUSBAR_TI = 11;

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

// Cleanroom bright white soft-shoulder (ymax <= 249, clip252Pct == 0%, triangular dither -> CAMBI == 0)
vec3 daylightShoulder(vec3 linCol, vec2 px, float g1) {
  float lum = dot(linCol, vec3(0.2126, 0.7152, 0.0722));
  float mappedLum = (lum > 0.850) ? (0.850 + 0.102 * fastTanh((lum - 0.850) * 5.0)) : lum;
  vec3 mapped = linCol * (mappedLum / max(lum, 1e-5));
  vec3 srgb = fastToSrgb(mapped);
  float peak = max(srgb.r, max(srgb.g, srgb.b));
  if (peak > 0.955) {
    srgb *= (0.955 + 0.017 * fastTanh((peak - 0.955) * 18.0)) / peak;
  }
  float g2 = hash12(px + vec2(79.13, 29.47));
  return clamp(srgb + vec3((g1 - g2) * (1.24 / 255.0)), vec3(0.0), vec3(0.974));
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

// Tight quadratic diamond CNC chamfer (bRaw^2 keeps corners razor-sharp with zero pillow blur)
vec3 applyBoxChamfer(vec3 p, vec3 n, vec3 bMin, vec3 bMax, float bevelW, float strength, out float edgeMask) {
  vec3 dLo = p - bMin;
  vec3 dHi = bMax - p;
  vec3 dEdge = min(dLo, dHi);
  vec3 outSign = mix(vec3(-1.0), vec3(1.0), step(dHi, dLo));
  vec3 maskOther = vec3(1.0) - abs(n);
  vec3 bRaw = vec3(
    smoothDown(0.0, bevelW, dEdge.x),
    smoothDown(0.0, bevelW, dEdge.y),
    smoothDown(0.0, bevelW, dEdge.z)
  ) * maskOther;
  vec3 bAmt = bRaw * bRaw;
  edgeMask = max(bAmt.x, max(bAmt.y, bAmt.z));
  return normalize(n + outSign * bAmt * strength);
}

// Cleanroom Architectural Studio Softboxes + Deep Black Negative-Fill Flags
vec3 sampleCleanroomEnv(vec3 d, float sweepX, float sweepZ) {
  vec3 env = mix(vec3(0.050, 0.072, 0.112), vec3(0.80, 0.86, 0.94), clamp(d.y * 0.90 + 0.16, 0.0, 1.0));
  float bx = d.x - sweepX * 0.54;
  float bz = d.z - sweepZ * 0.36;
  float topStrip = smoothstep(0.22, 0.68, d.y) / (1.0 + 20.0 * bx * bx + 11.0 * bz * bz);
  float sx = d.x + 0.48 - sweepX * 0.28;
  float sideBar = smoothstep(0.04, 0.56, d.y) / (1.0 + 28.0 * sx * sx + 5.0 * (d.z - 0.12) * (d.z - 0.12));
  float rz = d.z + 0.64;
  float rimBar = smoothstep(0.14, 0.64, d.y) / (1.0 + 22.0 * rz * rz + 5.4 * d.x * d.x);

  env += vec3(2.10, 2.16, 2.26) * topStrip
       + vec3(1.34, 1.42, 1.54) * sideBar
       + vec3(1.66, 1.74, 1.88) * rimBar;

  float nl = (d.x + 0.72) * (d.x + 0.72) * 11.5 + (d.y - 0.14) * (d.y - 0.14) * 3.8;
  float nr = (d.x - 0.70) * (d.x - 0.70) * 11.5 + (d.y - 0.10) * (d.y - 0.10) * 3.8;
  float nf = (d.z - 0.78) * (d.z - 0.78) * 12.0 + (d.y - 0.08) * (d.y - 0.08) * 4.2;
  float darkBand = 1.0 / (1.0 + (d.y - 0.07) * (d.y - 0.07) * 20.0 + (d.x - 0.04) * (d.x - 0.04) * 2.8);
  return max(env * (1.0 - 0.86 / (1.0 + nl) - 0.76 / (1.0 + nr) - 0.62 / (1.0 + nf) - 0.48 * darkBand), vec3(0.010));
}

// Bright Cleanroom Architectural Alabaster Studio Backdrop (#EBF0F7..#F7F9FC, WCAG>=13:1, qCenterStd~5.2, CAMBI==0)
vec3 sampleAlabasterBackdrop(vec2 uv, vec2 px, float gSeed) {
  vec2 keyD = (uv - vec2(0.46, 0.34)) * vec2(0.92, 0.96);
  float d2 = dot(keyD, keyD) * 1.15;
  float softbox = 1.0 / (1.0 + d2 + 0.5 * d2 * d2);

  float diagSweep = clamp(uv.x * 0.48 + (1.0 - uv.y) * 0.78, 0.0, 1.24);
  float vertTop   = smoothstep(0.14, 0.98, uv.y);

  float lum = clamp(0.758 + 0.132 * softbox + 0.128 * diagSweep - 0.124 * vertTop, 0.705, 0.962);
  vec3 coolClean = vec3(0.920, 0.950, 0.988);
  vec3 warmSoft  = vec3(0.992, 0.995, 1.000);
  vec3 col = mix(coolClean, warmSoft, clamp(softbox * 0.60 + (1.0 - vertTop) * 0.40, 0.0, 1.0)) * lum;

  vec2 gPx = px * (1080.0 / max(uRes.y, 1.0));
  float tooth = (vnoise(gPx * 0.15 + vec2(11.7, 23.1)) - 0.5) * 0.010;
  col *= 1.0 + tooth + (gSeed - 0.5) * 0.005;
  return col;
}

// Grounded Lower-Right Bench Cast Shadow + Focused Sapphire-Cyan Caustics Nested Strictly Inside Shadow Cone
vec3 shadeAlabasterBench(vec3 baseCol, vec2 pXZ, float phase) {
  vec2 baseCtr = vec2(-0.08, 0.0);
  vec2 baseH   = vec2(1.64, 0.90);
  float dOuter = sdBox2D(pXZ - baseCtr, baseH);
  float dBus1  = sdBox2D(pXZ - vec2(-1.81,  0.39), vec2(0.25, 0.17));
  float dBus2  = sdBox2D(pXZ - vec2(-1.81, -0.39), vec2(0.25, 0.17));
  float dBus   = min(dBus1, dBus2);
  if (min(dOuter, dBus) > 1.40) return baseCol;

  vec2 shDir = -L_KEY.xz / max(L_KEY.y, 0.40);
  float dSh1    = sdBox2D(pXZ - baseCtr - shDir * 0.40, baseH * 0.98);
  float dSh2    = sdBox2D(pXZ - baseCtr - shDir * 0.18, baseH * 0.97);
  float dShBase = sdBox2D(pXZ - baseCtr - shDir * 0.04, baseH - vec2(0.02));
  float dShBus  = min(
    sdBox2D(pXZ - vec2(-1.81,  0.39) - shDir * 0.14, vec2(0.24, 0.16)),
    sdBox2D(pXZ - vec2(-1.81, -0.39) - shDir * 0.14, vec2(0.24, 0.16))
  );

  float shSoft  = smoothDown(-0.06, 0.34, dSh1);
  float shMid   = smoothDown(-0.03, 0.15, dSh2);
  float shTight = smoothDown(-0.015, 0.060, dShBase);
  float shBus   = smoothDown(-0.02, 0.14, dShBus) * 0.38;
  float aoEdge  = exp(-max(dOuter, 0.0) / 0.050);
  float aoWide  = exp(-max(dOuter, 0.0) / 0.22);

  float shAmt = clamp(shSoft * 0.32 + shMid * 0.35 + shTight * 0.46 + shBus + aoEdge * 0.78 + aoWide * 0.18, 0.0, 0.89);
  vec3 col = baseCol * mix(vec3(0.28, 0.36, 0.48), vec3(1.0), 1.0 - shAmt);

  // Focused Sapphire-Cyan Refractive Caustics STRICTLY inside the lower-right cast shadow cone (zero halo spill!)
  vec2 elCtr = vec2(0.22, 0.0);
  vec2 elH   = vec2(1.16, 0.74);
  vec2 cOrigin = elCtr + shDir * 0.36;
  float dCaust = sdBox2D(pXZ - cOrigin, elH * 0.82);
  float strictShadowGate = smoothstep(0.10, 0.28, shSoft + shMid * 0.55);
  float strictCone = smoothstep(-0.01, 0.06, dOuter) * smoothDown(0.01, 0.16, dCaust) * smoothDown(0.20, 0.35, dOuter) * strictShadowGate;
  float frontRightMask = smoothstep(-0.75, -0.15, pXZ.x) * smoothstep(0.20, 0.74, pXZ.y + pXZ.x * 0.20);
  float cMask = strictCone * frontRightMask;
  if (cMask > 0.004) {
    float proj = dot(pXZ - cOrigin, vec2(0.58, 0.81));
    float a1 = sin(proj * 11.5 - phase) * 2.2;
    float a2 = sin(proj * 18.0 - phase * 3.0 + 0.9) * 2.6;
    float arc1 = fastGauss(a1 * a1);
    float arc2 = fastGauss(a2 * a2);
    vec3 cFocus = vec3(0.02, 0.34, 0.78) * arc1 * 0.44 + vec3(0.04, 0.62, 0.84) * arc2 * 0.34;
    float chIdx = (pXZ.x + 0.86) / 0.330;
    float chNear = abs(fract(chIdx + 0.5) - 0.5);
    float beadRay = fastGauss(chNear * chNear * 24.0);
    cFocus += vec3(0.05, 0.52, 0.86) * beadRay * (0.16 + 0.16 * sin(phase * 3.0 - chIdx * 1.05));
    col += cFocus * cMask;
  }

  return col;
}

// Fast O(1) Analytic 6-Tier Stepped EV Solid-State Battery Cutaway Tracer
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
  vec2 bb = iBoxSlab(ro, invD, vec3(-2.08, 0.0, -0.92), vec3(2.04, Y_PAD_TOP + 0.01, 0.92), nTmp, nExTmp);
  if (bb.x > bb.y) return MAT_NONE;

  vec2 h;
  vec3 mn, mx;

  // Layer 4b: Central machined polarity relief boss (+)
  mn = vec3(0.34, Y_CR_TOP - 0.002, -0.32); mx = vec3(1.08, Y_PAD_TOP, 0.32);
  h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
  if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_PAD; }

  // Layer 4a: Machined satin silver-titanium top clamp lid
  mn = vec3(-0.06, Y_GK2_TOP, -0.81); mx = vec3(1.48, Y_CR_TOP, 0.81);
  h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
  if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_CR; }

  // Upper dark-graphite elastomer gasket
  mn = vec3(-0.02, Y_CAHI_TOP, -0.77); mx = vec3(1.42, Y_GK2_TOP, 0.77);
  h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
  if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_GK; }

  // Layer 3b: Upper emerald-teal laminated cathode stack
  mn = vec3(0.00, Y_CALO_TOP, -0.76); mx = vec3(1.40, Y_CAHI_TOP, 0.76);
  h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
  if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_CA_HI; }

  // Layer 3a: Stepped lower emerald-teal cathode cutaway terrace
  mn = vec3(-0.34, Y_GK1_TOP, -0.76); mx = vec3(1.40, Y_CALO_TOP, 0.76);
  h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
  if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_CA_LO; }

  // Dual Parallel Satin Silver-Titanium Cathode Busbars (+X, clearly stepped out below clamp lid)
  mn = vec3(1.39, 1.245,  0.22); mx = vec3(2.00, 1.355,  0.55);
  h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
  if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_BUSBAR_TI; }

  mn = vec3(1.39, 1.245, -0.55); mx = vec3(2.00, 1.355, -0.22);
  h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
  if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_BUSBAR_TI; }

  // Lower dark-graphite elastomer compression gasket
  mn = vec3(-0.36, Y_EL_TOP, -0.77); mx = vec3(1.42, Y_GK1_TOP, 0.77);
  h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
  if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_GK; }

  // Layer 2 (HERO): Elongated translucent cobalt-sapphire ceramic-glass solid electrolyte core
  mn = vec3(-0.96, Y_LI_TOP, -0.75); mx = vec3(1.40, Y_EL_TOP, 0.75);
  h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
  if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_EL; }

  // Layer 1b: Satin champagne-platinum interfacial lithium foil step
  mn = vec3(-1.18, Y_CU_TOP, -0.78); mx = vec3(1.44, Y_LI_TOP, 0.78);
  h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
  if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_LI; }

  // Layer 1a: Stepped brushed burnished rose-copper anode collector deck
  mn = vec3(-1.56, Y_BASE_TOP, -0.82); mx = vec3(1.48, Y_CU_TOP, 0.82);
  h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
  if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_CU; }

  // Dual Parallel Burnished Rose-Copper Anode Terminal Busbars (-X)
  mn = vec3(-2.06, 0.195,  0.22); mx = vec3(-1.55, 0.305,  0.56);
  h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
  if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_BUSBAR_CU; }

  mn = vec3(-2.06, 0.195, -0.56); mx = vec3(-1.55, 0.305, -0.22);
  h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
  if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_BUSBAR_CU; }

  // Layer 0: Machined anodized dark-slate cooling baseplate
  mn = vec3(-1.72, 0.0, -0.90); mx = vec3(1.56, Y_BASE_TOP, 0.90);
  h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
  if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_BASE; }

  return mat;
}

// Single-Dispatch High-Definition Anisotropic Brushed Metal Shader (Nyquist-clamped 4K micro-grain)
vec3 evalBrushedMetal(vec3 p, vec3 N, vec3 V, vec3 rd, vec3 tintDark, vec3 tintMid, vec3 tintHi, float pxWorld, float sweepX, float sweepZ, float brushScale, float anisoDir, float envMix, float grainAmp) {
  float coordU = (abs(N.y) > 0.5) ? p.x : (abs(N.z) > 0.5 ? p.x : p.z);
  float coordV = (abs(N.y) > 0.5) ? p.z : p.y;
  float freqV = min(brushScale, 0.43 / max(pxWorld, 1e-4));
  float g1 = (vnoise(vec2(coordU * 9.5, coordV * freqV)) - 0.5) * grainAmp;
  float g2 = (vnoise(vec2(coordU * 23.0 + 4.3, coordV * min(freqV * 1.45, 0.46 / max(pxWorld, 1e-4)))) - 0.5) * (grainAmp * 0.65);
  float micro = g1 + g2;

  float ndlK = max(dot(N, L_KEY), 0.0);
  float ndlF = max(dot(N, L_FILL), 0.0);
  float ndlR = max(dot(N, L_RIM), 0.0);
  float ndv  = clamp(dot(N, V), 0.0, 1.0);

  float sweepCoord = coordU * 0.68 + coordV * 0.26 * anisoDir - sweepX * 1.04;
  float sheenBand  = fastGauss(sweepCoord * sweepCoord * 3.1);
  float darkBand   = fastGauss((sweepCoord + 0.72) * (sweepCoord + 0.72) * 2.8);

  vec3 base = mix(tintDark, tintMid, clamp(0.18 + 0.52 * ndlK + 0.20 * ndlF + 0.16 * ndlR + micro, 0.0, 1.0));
  base *= clamp(1.0 + micro * 0.85, 0.68, 1.32);
  base *= (1.0 - 0.36 * darkBand);
  base = mix(base, tintHi * 0.62, sheenBand * 0.46);

  vec3 R = reflect(rd, N);
  vec3 env = sampleCleanroomEnv(R, sweepX, sweepZ);
  float fres = 0.10 + 0.86 * pow4(1.0 - ndv);

  float specK = fastSpec(max(dot(N, normalize(L_KEY + V)), 0.0), 86.0);
  float specF = fastSpec(max(dot(N, normalize(L_FILL + V)), 0.0), 54.0);
  float specR = fastSpec(max(dot(N, normalize(L_RIM + V)), 0.0), 76.0);

  return mix(base, env * mix(tintHi, vec3(1.0), 0.34), clamp(fres * envMix + envMix * 0.28, 0.10, 0.70))
       + tintHi * (specK * 0.56 + specF * 0.24 + specR * 0.36) * (0.86 + micro * 0.95);
}

// Counterbored 6-Sided Micro-Hex Socket Titanium Fastener (sharp 1:1 4K lathe & hex bevel)
vec3 applyHexFastener(vec3 col, vec2 rel, vec3 V, float pxWorld, float sweepX, float scaleR) {
  float r = length(rel);
  float rOuter = 0.084 * scaleR;
  float rHead  = 0.063 * scaleR;
  float rHex   = 0.033 * scaleR;
  if (r > rOuter + 0.014) return col;

  float aa = max(pxWorld * 1.05, 0.0010);
  float wellAO = smoothDown(rHead - 0.004, rOuter, r);
  col *= mix(1.0, 0.14, smoothDown(0.0, 0.010 + aa, abs(r - rHead)) * 0.94);
  col *= mix(1.0, 0.38, wellAO * smoothstep(rHead, rOuter - 0.007, r));

  float collarLip = smoothstep(rOuter - 0.012, rOuter - 0.003, r) * smoothDown(rOuter - 0.002, rOuter + 0.005 + aa, r);
  if (collarLip > 0.01) {
    vec2 outD = rel / max(r, 1e-5);
    vec3 nLip = normalize(vec3(-outD.x * 0.65, 0.76, -outD.y * 0.65));
    float spLip = fastSpec(max(dot(nLip, normalize(L_KEY + V)), 0.0), 104.0);
    col = mix(col, vec3(0.40, 0.46, 0.54) + vec3(1.22) * spLip * 0.84, collarLip * 0.94);
  }

  if (r < rHead + aa) {
    float inHead = smoothDown(rHead - aa, rHead + aa, r);
    vec2 outD = rel / max(r, 1e-5);
    float rimBev = smoothstep(rHead - 0.015, rHead - 0.001, r);
    vec3 nBolt = normalize(vec3(outD.x * rimBev * 0.62, 1.0, outD.y * rimBev * 0.62));
    float bKey = max(dot(nBolt, L_KEY), 0.0);
    float bSp  = fastSpec(max(dot(nBolt, normalize(L_KEY + V)), 0.0), 96.0);
    float lathe = 0.84 + 0.16 * sin(r * 520.0);
    float sheen = 0.80 + 0.32 * fastGauss((rel.x * 6.5 - sweepX * 1.6) * (rel.x * 6.5 - sweepX * 1.6));
    vec3 boltCol = (mix(vec3(0.06, 0.08, 0.11), vec3(0.32, 0.37, 0.45), bKey * 0.86) * lathe * sheen)
                 + vec3(1.10, 1.15, 1.22) * bSp * 0.88;

    float dHex = sdHexagon2D(rel, rHex);
    float inHex = smoothDown(-aa, aa, dHex);
    float hexWall = smoothDown(-0.008 - aa, 0.002 + aa, dHex) * smoothstep(-0.015, -0.002, dHex);
    float dHexShift = sdHexagon2D(rel + L_KEY.xz * 0.015, rHex * 0.94);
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

// HERO LAYER 2: Dual-Wall Frosted Cobalt-Sapphire Ceramic Electrolyte, Internal Separator Baffles & Migrating Li+ Ions
vec3 shadeElectrolyteCore(
  vec3 rd, vec3 pEnter, vec3 nEnterGeom, vec3 bMin, vec3 bMax,
  float phase, float sweepX, float sweepZ, float pxWorld
) {
  vec3 V = -rd;
  float edgeMask = 0.0;
  vec3 N = applyBoxChamfer(pEnter, nEnterGeom, bMin, bMax, 0.022, 0.88, edgeMask);

  // Dual-wall borosilicate-ceramic optical corner prism refraction
  vec3 dEdge = min(pEnter - bMin, bMax - pEnter);
  float cornerDist = (abs(nEnterGeom.y) > 0.5) ? min(dEdge.x, dEdge.z)
                   : ((abs(nEnterGeom.z) > 0.5) ? dEdge.x : dEdge.z);
  float wallPrism = smoothDown(0.0, 0.13, cornerDist);
  vec3 prismTilt = vec3(sign(pEnter.x) * step(dEdge.x, dEdge.z), 0.0, sign(pEnter.z) * step(dEdge.z, dEdge.x)) * (wallPrism * 0.22);
  vec3 nRefr = normalize(mix(nEnterGeom, N, 0.55) + prismTilt * (1.0 - abs(nEnterGeom.y)));
  vec3 rdIn = refract(rd, nRefr, 1.0 / 1.54);
  if (dot(rdIn, rdIn) < 0.01) rdIn = rd;

  vec3 invIn = 1.0 / mix(rdIn, vec3(1e-6), step(abs(rdIn), vec3(1e-6)));
  vec3 nTmp1, nTmp2;
  vec2 hIn = iBoxSlab(pEnter - rdIn * 0.001, invIn, bMin, bMax, nTmp1, nTmp2);
  float chord = clamp(hIn.y, 0.02, 2.85);
  vec3 pExit = pEnter + rdIn * chord;
  vec3 nBack = nTmp2;

  const float PITCH_X = 0.330;
  const float PITCH_Z = 0.440;
  vec3 backCol = vec3(0.02, 0.14, 0.34);
  float nearFloor = smoothDown(0.0, 0.14, pExit.y - Y_LI_TOP);
  float nearCeil  = smoothDown(0.0, 0.15, Y_EL_TOP - pExit.y);

  if (nBack.y < -0.5) {
    // Refracted brushed burnished rose-copper anode collector floor with glowing emitter ring pads
    float fCu = min(220.0, 0.42 / max(pxWorld, 1e-4));
    float cuBrush = (vnoise(vec2(pExit.x * 16.0, pExit.z * fCu)) - 0.5) * 0.22;
    float cuSweep = fastGauss((pExit.x * 0.65 - sweepX * 0.90) * (pExit.x * 0.65 - sweepX * 0.90) * 2.8);
    float gx = abs(fract((pExit.x + 0.78) / PITCH_X + 0.5) - 0.5) * PITCH_X;
    float gz = abs(fract((pExit.z + 0.44) / PITCH_Z + 0.5) - 0.5) * PITCH_Z;
    float gLine = max(smoothDown(0.004, 0.011 + pxWorld, gx), smoothDown(0.004, 0.011 + pxWorld, gz));
    float nodeR = length(vec2(gx, gz));
    float padRing = smoothDown(0.004, 0.010 + pxWorld, abs(nodeR - 0.052)) * smoothstep(0.02, 0.04, nodeR);
    float padGlow = fastGauss(nodeR * nodeR / (0.046 * 0.046));
    float cuNdL = max(dot(vec3(0.0, 1.0, 0.0), normalize(L_KEY + V)), 0.0);

    vec3 cuBase = mix(vec3(0.16, 0.052, 0.028), vec3(0.50, 0.20, 0.115), clamp(0.42 + cuBrush + 0.45 * cuSweep, 0.0, 1.0));
    cuBase += vec3(0.98, 0.58, 0.38) * fastSpec(cuNdL, 48.0) * 0.36;
    backCol = mix(cuBase, vec3(0.05, 0.28, 0.52), gLine * 0.64);
    backCol += vec3(0.18, 0.74, 0.98) * (padRing * 0.56 + padGlow * 0.44);
  } else if (nBack.y > 0.5) {
    // Underside of emerald-teal cathode collector (x > -0.36) vs bright sky refracted out exposed top window
    if (pExit.x > -0.36) {
      float gx = abs(fract((pExit.x + 0.78) / PITCH_X + 0.5) - 0.5) * PITCH_X;
      float gz = abs(fract((pExit.z + 0.44) / PITCH_Z + 0.5) - 0.5) * PITCH_Z;
      float padGlow = fastGauss((gx * gx + gz * gz) / (0.052 * 0.052));
      backCol = mix(vec3(0.004, 0.12, 0.10), vec3(0.024, 0.34, 0.26), 0.5 + 0.5 * cos(pExit.x * 2.6))
              + vec3(0.10, 0.74, 0.62) * padGlow * 0.38;
    } else {
      backCol = vec3(0.58, 0.76, 0.92);
    }
  } else {
    // Frosted crystalline sintered ceramic back wall
    float crystH = 0.91 + 0.09 * sin(pExit.y * 64.0 + cos(pExit.x * 16.0 + pExit.z * 14.0));
    float crystV = 0.94 + 0.06 * sin(pExit.x * 40.0 + pExit.z * 40.0);
    backCol = mix(vec3(0.02, 0.16, 0.40), vec3(0.42, 0.66, 0.90), clamp(0.35 + 0.60 * max(dot(-nBack, L_FILL), 0.0), 0.0, 1.0)) * crystH * crystV;
    backCol = mix(backCol, vec3(0.46, 0.18, 0.08), nearFloor * 0.52);
    backCol = mix(backCol, vec3(0.014, 0.28, 0.22), nearCeil * 0.48 * smoothstep(-0.42, -0.22, pExit.x));
  }

  // Deep Cobalt-Sapphire Beer-Lambert Ceramic-Glass Absorption (lighter optical window looking down through top face!)
  vec3 sigma = vec3(4.05, 1.42, 0.34);
  float topEnterScale = (nEnterGeom.y > 0.5) ? 0.52 : 0.66;
  vec3 T_glass = evalBeerLambert(chord * topEnterScale, sigma);
  float latticeTex = 0.5 + 0.5 * sin(pEnter.y * 92.0 + pExit.x * 20.0);
  vec3 interior = backCol * T_glass + vec3(0.008, 0.088, 0.235) * (0.26 + 0.10 * latticeTex) * (1.0 - T_glass.g);

  // Synchronized 1x/loop unidirectional charge-front pulse sweeping anode (-X) -> cathode (+X)
  float tCycle1 = phase / TAU;
  float cyc3 = 3.0 * tCycle1; // 3x odd non-mod-4 ion cycles/loop -> zero T/2 repeat!
  float chamberH = Y_EL_TOP - Y_LI_TOP;

  // 3 Internal Vertical Translucent Ceramic Separator Partitions (O(1) plane intersections -> 4 solid-state channels!)
  vec3 sepAccum = vec3(0.0);
  if (abs(rdIn.x) > 1e-4) {
    for (int s = 0; s < 3; s++) {
      float xSep = -0.38 + float(s) * 0.58;
      float tX = (xSep - pEnter.x) / rdIn.x;
      if (tX > 0.003 && tX < chord - 0.003) {
        vec3 ps = pEnter + rdIn * tX;
        if (ps.y > Y_LI_TOP + 0.01 && ps.y < Y_EL_TOP - 0.01 && abs(ps.z) < 0.72) {
          float edgeZ = smoothDown(0.0, 0.065, 0.72 - abs(ps.z));
          float edgeY = smoothDown(0.0, 0.055, min(ps.y - Y_LI_TOP, Y_EL_TOP - ps.y));
          float rib = 0.78 + 0.22 * sin(ps.y * 74.0);
          float wDist = abs(fract(tCycle1 - (xSep + 0.96) * 0.42 + 0.5) - 0.5);
          float waveBoost = 0.40 + 1.35 * fastGauss(wDist * wDist * 28.0);
          vec3 sAtt = exp(-tX * (sigma * 0.34));
          sepAccum += vec3(0.18, 0.68, 1.00) * (0.068 * rib + 0.28 * max(edgeZ, edgeY)) * waveBoost * sAtt;
        }
      }
    }
  }
  interior += sepAccum;

  // Grid-Locked 3x7 Ion Migration Channels + Crisp Analytic 3D Spherical Sapphire-Cyan Li+ Cores!
  vec3 ionAccum = vec3(0.0);
  float zStart = (rdIn.z < 0.0) ? PITCH_Z : -PITCH_Z;
  float zStep  = (rdIn.z < 0.0) ? -PITCH_Z : PITCH_Z;

  for (int rz = 0; rz < 3; rz++) {
    float zPlane = zStart + float(rz) * zStep;
    float tZ = (zPlane - pEnter.z) / (abs(rdIn.z) < 1e-4 ? 1e-4 : rdIn.z);
    if (tZ > 0.002 && tZ < chord - 0.002) {
      vec3 pz = pEnter + rdIn * tZ;
      if (pz.x >= -0.90 && pz.x <= 1.32 && pz.y >= Y_LI_TOP && pz.y <= Y_EL_TOP) {
        float yNorm = clamp((pz.y - Y_LI_TOP) / chamberH, 0.0, 1.0);
        // Subtle diagonal drift toward stepped emerald cathode (+X) as ions ascend!
        float slantX = (yNorm - 0.5) * 0.14;
        float fx = (pz.x - slantX + 0.78) / PITCH_X;
        float colIdx = clamp(floor(fx + 0.5), 0.0, 6.0);
        float colXBase = -0.78 + colIdx * PITCH_X;
        float colX = colXBase + slantX;
        float dx = pz.x - colX;
        float rowIdx = floor((zPlane + PITCH_Z) / PITCH_Z + 0.5);
        float stag = colIdx * 0.17 + rowIdx * 0.31;

        // Distinct 1x/loop traveling charge-front surge sweeping channel-by-channel left->right!
        float wWave = abs(fract(tCycle1 - (colIdx * 0.145 + yNorm * 0.18) + 0.5) - 0.5);
        float surge = 0.44 + 1.18 * fastGauss(wWave * wWave * 24.0);

        float trackCore = fastGauss(dx * dx * 26000.0);
        float trackHalo = fastGauss(dx * dx * 3400.0);
        float microNode = 0.72 + 0.28 * sin((pz.y - Y_LI_TOP) * 88.0);
        vec3 rowCol = vec3(0.14, 0.72, 1.00) * (trackCore * 0.24 * microNode + trackHalo * 0.052) * surge;

        vec3 sphAccum = vec3(0.0);
        if (abs(dx) < 0.125) {
          for (int b = 0; b < 2; b++) {
            float bOff  = (b == 0) ? 0.0 : 0.48;
            float bRad  = (b == 0) ? 0.036 : 0.023;
            float bGain = (b == 0) ? 1.18 : 0.78;
            float uB = fract(cyc3 - stag + bOff);
            float sy = Y_LI_TOP + uB * chamberH;
            float sx = colXBase + (uB - 0.5) * 0.14;
            vec3 sCtr = vec3(sx, sy, zPlane);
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
                vec3 coreCol = mix(vec3(0.16, 0.88, 1.00), vec3(0.92, 0.99, 1.00), innerHot * 0.86);
                vec3 haloCol = mix(vec3(0.04, 0.58, 1.00), vec3(0.08, 0.94, 0.78), uB);
                vec3 dSpec = dVec - vec3(-bRad * 0.30, bRad * 0.32, bRad * 0.28);
                float spDot = fastGauss(dot(dSpec, dSpec) * (invR2 * 7.14));
                sphAccum += (coreCol * sphereCore * 1.32 + haloCol * (shellRim * 0.48 + halo * 0.30) + vec3(1.0) * spDot * 0.56) * (bGain * endFade * surge);
              }
            }
          }
        }

        vec3 depthAtt = exp(-max(tZ, 0.0) * (sigma * 0.30));
        ionAccum += (rowCol + sphAccum) * depthAtt;
      }
    }
  }
  interior += ionAccum;

  float botBounce = smoothDown(0.0, 0.09, pEnter.y - Y_LI_TOP);
  float topBounce = smoothDown(0.0, 0.09, Y_EL_TOP - pEnter.y) * smoothstep(-0.42, -0.24, pEnter.x);
  interior += vec3(0.32, 0.12, 0.04) * botBounce * 0.46;
  interior += vec3(0.01, 0.24, 0.19) * topBounce * 0.44;
  interior *= (1.0 - 0.62 * smoothDown(0.0, 0.026, pEnter.y - Y_LI_TOP));
  interior *= (1.0 - 0.56 * smoothDown(0.0, 0.026, Y_EL_TOP - pEnter.y) * smoothstep(-0.42, -0.24, pEnter.x));

  // Crisp contact shadow on exposed top glass window directly beside stepped lower gasket/cathode wall (x = -0.36)
  if (nEnterGeom.y > 0.5) {
    float stepDist = max(-0.36 - pEnter.x, 0.0);
    float stepAO = exp(-stepDist / 0.055);
    interior *= (1.0 - 0.42 * stepAO);
    // Subtle translucent ceramic-sapphire top window luminance lift so floor copper & ions read crystal-clear
    interior += vec3(0.035, 0.115, 0.220) * (1.0 - stepAO * 0.6);
  }

  // Dual-wall borosilicate-ceramic Fresnel negative-fill edges + thickness band + subtle frosted polish
  float negCorner = smoothDown(0.0, 0.11, cornerDist);
  float dualWallLine = smoothDown(0.0, 0.009 + pxWorld, abs(cornerDist - 0.056)) * (1.0 - abs(nEnterGeom.y));
  float negTopBot = smoothDown(0.0, 0.046, dEdge.y);
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float negFres = smoothstep(0.30, 0.90, 1.0 - ndv);
  vec3 deepCrystalRim = vec3(0.004, 0.028, 0.098);
  float rimAmt = (nEnterGeom.y > 0.5) ? clamp(negCorner * 0.44 + negFres * 0.36, 0.0, 0.64)
                                      : clamp(negCorner * 0.70 + negTopBot * 0.40 + negFres * 0.54, 0.0, 0.86);
  interior = mix(interior, deepCrystalRim, rimAmt);
  interior += vec3(0.42, 0.82, 1.00) * dualWallLine * 0.30;

  // Frosted micro-ceramic subtle sheen + sweeping studio softbox reflections
  float frostGrain = (vnoise(vec2(pEnter.x * 46.0 + pEnter.z * 38.0, pEnter.y * 46.0)) - 0.5) * 0.045;
  float fres = 0.052 + 0.90 * pow4(1.0 - ndv);
  vec3 R = reflect(rd, N);
  vec3 envR = sampleCleanroomEnv(R, sweepX, sweepZ);
  float gCoord = pEnter.x * 0.58 + pEnter.y * 0.46 + pEnter.z * 0.22 - sweepX * 1.05;
  float diagReflMain = smoothstep(-0.18, -0.09, gCoord) * smoothDown(0.11, 0.22, gCoord);
  float diagReflSlim = smoothstep(0.29, 0.34, gCoord) * smoothDown(0.38, 0.43, gCoord);

  vec3 specK = vec3(1.28, 1.40, 1.56) * fastSpec(max(dot(N, normalize(L_KEY + V)), 0.0), 230.0) * mix(0.45, 2.15, edgeMask);
  vec3 specR = vec3(1.08, 1.26, 1.46) * fastSpec(max(dot(N, normalize(L_RIM + V)), 0.0), 180.0) * mix(0.32, 1.75, edgeMask);

  vec3 outCol = mix(interior, envR * vec3(0.84, 0.95, 1.08), clamp(fres * mix(0.42, 0.78, edgeMask), 0.06, 0.68));
  outCol *= (1.0 + frostGrain);
  outCol += vec3(0.90, 0.96, 1.00) * (diagReflMain * 0.14 + diagReflSlim * 0.10);
  outCol += specK + specR;
  outCol += vec3(0.50, 0.86, 1.00) * edgeMask * (0.16 + 0.52 * max(dot(N, L_KEY), 0.0));
  return outCol;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = px / uRes;

  float gSeed = hash12(px + vec2(17.31, 53.79));
  vec3 bgCol = sampleAlabasterBackdrop(uv, px, gSeed);
  vec3 col = bgCol;

  // Spotless left editorial copy-space (~54%) skips ALL 3D raytracing -> 2x faster SwiftShader!
  if (uv.x > 0.355 && uv.x < 0.992 && uv.y > 0.020 && uv.y < 0.925) {
    vec2 ndc = (uv - 0.5) * 2.0;
    float aspect = uRes.x / uRes.y;

    // 100mm macro oblique angle with subtle +/-1.15 deg closed-loop orbital parallax (SSIM == 1.0)
    float yaw   = -0.45378561 + 0.0200713 * sin(uPhase);  // -26.0 deg +/- 1.15 deg
    float pitch =  0.41015237 + 0.0069813 * cos(uPhase);  // +23.5 deg +/- 0.40 deg
    const float CAM_D = 7.75;
    vec3 target = vec3(-1.32, 0.96, -0.58);
    vec3 camOff = CAM_D * vec3(sin(yaw) * cos(pitch), sin(pitch), cos(yaw) * cos(pitch));
    vec3 ro     = target + camOff;

    vec3 camFwd   = normalize(target - ro);
    vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
    vec3 camUp    = cross(camRight, camFwd);
    vec3 rd = normalize(camFwd * FOCAL + camRight * (ndc.x * aspect) + camUp * ndc.y);

    float sweepX = -1.10 * cos(uPhase);
    float sweepZ =  0.65 * sin(uPhase);

    float tHit, tExit;
    vec3 nHit, nExit, bMin, bMax;
    int mat = traceBatteryStack(ro, rd, tHit, tExit, nHit, nExit, bMin, bMax);

    float tFloor = 1e9;
    bool hitFloor = false;
    if (rd.y < -0.004) {
      float tf = -ro.y / rd.y;
      if (tf > 0.0 && tf < 45.0) { tFloor = tf; hitFloor = true; }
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
        float bScale = 480.0, anisoDir = 1.0, envMix = 0.50, grainAmp = 0.24;
        float aoMul = 1.0;
        vec3 bevelAdd = vec3(0.0);

        if (mat == MAT_BASE) {
          N = applyBoxChamfer(p, nHit, bMin, bMax, 0.015, 0.80, edgeMask);
          tDark = vec3(0.011, 0.016, 0.024); tMid = vec3(0.064, 0.082, 0.112); tHi = vec3(0.66, 0.74, 0.88);
          bScale = 490.0; anisoDir = 0.6; envMix = 0.46; grainAmp = 0.24;
          if (abs(nHit.y) < 0.5) {
            float dG = min(abs(p.y - 0.060), abs(p.y - 0.118));
            float inGroove = smoothDown(0.008, 0.013 + pxWorld, dG);
            float grooveLip = smoothDown(0.0, 0.005 + pxWorld, abs(dG - 0.013));
            aoMul *= mix(1.0, 0.10, inGroove);
            bevelAdd += vec3(0.42, 0.48, 0.60) * grooveLip * max(dot(nHit, L_KEY) * 0.5 + 0.5, 0.0) * 0.84;
            aoMul *= (1.0 - 0.64 * smoothDown(0.0, 0.024, p.y));
          } else if (nHit.y > 0.5) {
            // Contact shadow on exposed dark-slate cooling baseplate apron around copper plate & under busbars
            float dCu = sdBox2D(p.xz - vec2(-0.04, 0.0), vec2(1.52, 0.82));
            aoMul *= (1.0 - 0.62 * exp(-max(dCu, 0.0) / 0.042));
            float underBus = smoothDown(-0.02, 0.09, min(abs(p.z - 0.39), abs(p.z + 0.39)) - 0.17) * smoothDown(-1.56, -1.72, p.x);
            aoMul *= (1.0 - 0.42 * underBus);
          }
          aoMul *= (1.0 - 0.56 * smoothDown(0.0, 0.020, Y_BASE_TOP - p.y));
          bevelAdd += vec3(0.56, 0.66, 0.80) * edgeMask * 0.28;
        } else if (mat == MAT_CU || mat == MAT_BUSBAR_CU) {
          N = applyBoxChamfer(p, nHit, bMin, bMax, 0.014, 0.86, edgeMask);
          // Rich burnished rose-copper anode collector & dual parallel micro-busbars
          tDark = vec3(0.044, 0.010, 0.005); tMid = vec3(0.32, 0.105, 0.052); tHi = vec3(1.30, 0.72, 0.46);
          bScale = 560.0; anisoDir = -0.5; envMix = 0.64; grainAmp = 0.30;
          if (mat == MAT_CU && nHit.y > 0.5) {
            // Precision CNC-milled parallel micro-busbar channels on exposed rose-copper top terrace (AA-safe!)
            float ribZ = abs(fract((p.z + 0.77) / 0.22 + 0.5) - 0.5) * 0.22;
            float aaCh = max(pxWorld * 1.45, 0.0020);
            float inCh = smoothDown(0.006, 0.011 + aaCh, ribZ) * smoothstep(-1.51, -1.45, p.x) * smoothDown(-1.21, -1.17, p.x);
            aoMul *= mix(1.0, 0.26, inCh);
            bevelAdd += vec3(1.16, 0.66, 0.40) * smoothDown(0.0, 0.007 + aaCh, abs(ribZ - 0.012)) * smoothstep(-1.51, -1.45, p.x) * smoothDown(-1.21, -1.17, p.x) * 0.34;
            // Contact AO beside stepped lithium foil at x = -1.18
            float dStep = max(-1.18 - p.x, 0.0);
            aoMul *= (1.0 - 0.56 * exp(-dStep / 0.055));
          }
          if (mat == MAT_BUSBAR_CU && nHit.y > 0.5 && p.z > 0.0) {
            // Subtle recessed machined '-' polarity bar on front copper busbar tip
            float dMinus = sdBox2D(p.xz - vec2(-1.92, 0.39), vec2(0.018, 0.078));
            aoMul *= mix(1.0, 0.14, smoothDown(-0.002, 0.003 + pxWorld, dMinus));
            bevelAdd += vec3(1.12, 0.68, 0.42) * smoothDown(0.0, 0.005 + pxWorld, abs(dMinus - 0.004)) * 0.46;
          }
          aoMul *= (1.0 - 0.58 * smoothDown(0.0, 0.018, p.y - Y_BASE_TOP));
          aoMul *= (1.0 - 0.54 * smoothDown(0.0, 0.018, Y_CU_TOP - p.y));
          bevelAdd += vec3(1.16, 0.66, 0.40) * edgeMask * 0.34;
        } else if (mat == MAT_LI) {
          N = applyBoxChamfer(p, nHit, bMin, bMax, 0.012, 0.80, edgeMask);
          tDark = vec3(0.095, 0.112, 0.138); tMid = vec3(0.42, 0.46, 0.52); tHi = vec3(1.14, 1.12, 1.06);
          bScale = 520.0; anisoDir = 0.8; envMix = 0.60; grainAmp = 0.28;
          if (nHit.y > 0.5) {
            float dStep = max(-0.96 - p.x, 0.0);
            aoMul *= (1.0 - 0.58 * exp(-dStep / 0.048));
          }
          aoMul *= (1.0 - 0.58 * smoothDown(0.0, 0.015, p.y - Y_CU_TOP));
          aoMul *= (1.0 - 0.56 * smoothDown(0.0, 0.016, Y_LI_TOP - p.y));
          bevelAdd += vec3(0.96, 0.98, 1.04) * edgeMask * 0.30;
        } else if (mat == MAT_GK) {
          N = applyBoxChamfer(p, nHit, bMin, bMax, 0.012, 0.88, edgeMask);
          tDark = vec3(0.006, 0.008, 0.012); tMid = vec3(0.025, 0.032, 0.042); tHi = vec3(0.44, 0.50, 0.58);
          bScale = 380.0; anisoDir = 0.2; envMix = 0.32; grainAmp = 0.10;
          bevelAdd += vec3(0.46, 0.54, 0.66) * edgeMask * 0.30;
        } else if (mat == MAT_CA_LO || mat == MAT_CA_HI) {
          N = applyBoxChamfer(p, nHit, bMin, bMax, 0.014, 0.86, edgeMask);
          float yOrigin = (mat == MAT_CA_LO) ? Y_GK1_TOP : Y_CALO_TOP;
          float foilPos = abs(fract((p.y - yOrigin) / 0.056) - 0.5);
          float isFoil  = smoothDown(0.055, 0.090 + pxWorld * 2.5, foilPos) * (1.0 - abs(nHit.y));
          float grooveS = smoothDown(0.0, 0.018 + pxWorld * 2.0, abs(foilPos - 0.098)) * (1.0 - abs(nHit.y));
          tDark = mix(vec3(0.002, 0.028, 0.028), vec3(0.08, 0.12, 0.14), isFoil);
          tMid  = mix(vec3(0.009, 0.155, 0.132), vec3(0.45, 0.56, 0.58), isFoil);
          tHi   = mix(vec3(0.24, 0.90, 0.74), vec3(1.18, 1.24, 1.24), isFoil);
          bScale = 540.0; anisoDir = 0.6; envMix = mix(0.48, 0.68, isFoil); grainAmp = mix(0.24, 0.32, isFoil);
          aoMul *= (1.0 - 0.44 * grooveS);
          if (mat == MAT_CA_LO && nHit.y > 0.5) {
            // Exposed stepped emerald-teal cathode collector foil terrace with AA-safe milled grooves & step shadow
            float ribZ = abs(fract((p.z + 0.72) / 0.22 + 0.5) - 0.5) * 0.22;
            float aaCh = max(pxWorld * 1.45, 0.0020);
            aoMul *= mix(1.0, 0.28, smoothDown(0.005, 0.010 + aaCh, ribZ));
            float dStep = max(0.0 - p.x, 0.0);
            aoMul *= (1.0 - 0.60 * exp(-dStep / 0.052));
          }
          float yTopC = (mat == MAT_CA_LO) ? Y_CALO_TOP : Y_CAHI_TOP;
          aoMul *= (1.0 - 0.56 * smoothDown(0.0, 0.018, p.y - yOrigin));
          aoMul *= (1.0 - 0.48 * smoothDown(0.0, 0.016, yTopC - p.y));
          bevelAdd += mix(vec3(0.24, 0.86, 0.70), vec3(0.95, 1.00, 1.05), isFoil) * edgeMask * 0.34;
        } else if (mat == MAT_CR || mat == MAT_BUSBAR_TI) {
          N = applyBoxChamfer(p, nHit, bMin, bMax, 0.017, 0.88, edgeMask);
          // Machined satin silver-titanium top clamp lid & dual parallel cathode rails
          tDark = vec3(0.050, 0.066, 0.090); tMid = vec3(0.255, 0.302, 0.368); tHi = vec3(1.16, 1.20, 1.26);
          bScale = 590.0; anisoDir = 1.0; envMix = 0.62; grainAmp = 0.30;
          if (mat == MAT_CR && nHit.y > 0.5) {
            float dGr = sdBox2D(p.xz - vec2(0.71, 0.0), vec2(0.68, 0.72));
            aoMul *= mix(1.0, 0.24, smoothDown(0.004, 0.009 + pxWorld, abs(dGr)));
            bevelAdd += vec3(0.74, 0.80, 0.90) * smoothDown(0.0, 0.006 + pxWorld, abs(dGr - 0.010)) * 0.38;

            float dPad = sdBox2D(p.xz - vec2(0.71, 0.0), vec2(0.37, 0.32));
            float dPadSh = sdBox2D(p.xz - vec2(0.71, 0.0) - (-L_KEY.xz / L_KEY.y) * 0.044, vec2(0.37, 0.32));
            aoMul *= mix(1.0, 0.34, smoothDown(-0.01, 0.054, dPadSh) * 0.76 + exp(-max(dPad, 0.0) / 0.038) * 0.66);
          } else if (mat == MAT_CR) {
            aoMul *= (1.0 - 0.54 * smoothDown(0.0, 0.018, p.y - Y_GK2_TOP));
          }
          if (mat == MAT_BUSBAR_TI && nHit.y > 0.5 && p.z > 0.0) {
            float hBar = sdBox2D(p.xz - vec2(1.82, 0.385), vec2(0.016, 0.072));
            float vBar = sdBox2D(p.xz - vec2(1.82, 0.385), vec2(0.072, 0.016));
            float dPlus = min(hBar, vBar);
            aoMul *= mix(1.0, 0.14, smoothDown(-0.002, 0.003 + pxWorld, dPlus));
            bevelAdd += vec3(0.96, 1.00, 1.06) * smoothDown(0.0, 0.005 + pxWorld, abs(dPlus - 0.004)) * 0.44;
          }
          bevelAdd += vec3(1.00, 1.04, 1.10) * edgeMask * 0.34;
        } else if (mat == MAT_PAD) {
          N = applyBoxChamfer(p, nHit, bMin, bMax, 0.014, 0.88, edgeMask);
          tDark = vec3(0.060, 0.076, 0.100); tMid = vec3(0.285, 0.334, 0.402); tHi = vec3(1.18, 1.22, 1.28);
          bScale = 620.0; anisoDir = 0.4; envMix = 0.64; grainAmp = 0.32;
          if (nHit.y > 0.5) {
            vec2 pr = p.xz - vec2(0.71, 0.0);
            float dIn = sdBox2D(pr, vec2(0.305, 0.255));
            aoMul *= mix(1.0, 0.24, smoothDown(0.003, 0.008 + pxWorld, abs(dIn)));
            float hBar = sdBox2D(pr, vec2(0.095, 0.022));
            float vBar = sdBox2D(pr, vec2(0.022, 0.095));
            float dPlus = min(hBar, vBar);
            aoMul *= mix(1.0, 0.18, smoothDown(-0.002, 0.003 + pxWorld, dPlus));
            bevelAdd += vec3(0.96, 1.00, 1.08) * smoothDown(0.0, 0.006 + pxWorld, abs(dPlus - 0.005)) * 0.56;
            float gL = smoothDown(0.003, 0.007 + pxWorld, abs(pr.x + 0.215)) * smoothDown(0.14, 0.17, abs(pr.y));
            float gR = smoothDown(0.003, 0.007 + pxWorld, abs(pr.x - 0.215)) * smoothDown(0.14, 0.17, abs(pr.y));
            aoMul *= mix(1.0, 0.28, max(gL, gR));
          }
          bevelAdd += vec3(1.05, 1.08, 1.12) * edgeMask * 0.38;
        }

        col = evalBrushedMetal(p, N, V, rd, tDark, tMid, tHi, pxWorld, sweepX, sweepZ, bScale, anisoDir, envMix, grainAmp) * aoMul + bevelAdd;

        // 4 Counterbored Micro-Hex Titanium Clamp Fasteners on Top Lid
        if (mat == MAT_CR && nHit.y > 0.5) {
          vec2 boltCtr = vec2(p.x < 0.71 ? 0.14 : 1.28, p.z < 0.0 ? -0.58 : 0.58);
          col = applyHexFastener(col, p.xz - boltCtr, V, pxWorld, sweepX, 1.0);
        }
        // Dual Precision Counterbored Terminal Contact Bolts on Copper Anode & Titanium Cathode Busbars
        if (mat == MAT_BUSBAR_CU && nHit.y > 0.5) {
          vec2 busBolt = vec2(-1.72, p.z < 0.0 ? -0.39 : 0.39);
          col = applyHexFastener(col, p.xz - busBolt, V, pxWorld, sweepX, 0.74);
        }
        if (mat == MAT_BUSBAR_TI && nHit.y > 0.5) {
          vec2 tiBolt = vec2(1.62, p.z < 0.0 ? -0.385 : 0.385);
          col = applyHexFastener(col, p.xz - tiBolt, V, pxWorld, sweepX, 0.72);
        }
      }
    } else if (hitFloor) {
      col = shadeAlabasterBench(bgCol, (ro + rd * tFloor).xz, uPhase);
    }
  }

  fragColor = vec4(daylightShoulder(col, px, gSeed), 1.0);
}
`);
