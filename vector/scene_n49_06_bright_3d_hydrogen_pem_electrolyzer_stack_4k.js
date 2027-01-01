// Scene n49_06 (NonAI_049 — Concept c49_04, NEW_V11_SEED R2 Gold Master):
// Bright studio 3D hydrogen PEM electrolyzer fuel cell stack 4K
// 16:9 Widescreen (3840x2160) | 240f @ 24fps (10.0s) | Light Mode | pbr_loop (SSIM == 1.0)
// Archetype: arch_pem_electrolyzer_stack_3d (NEW_V11_SEED)
// Genre: clean_energy_esg (Category 5) | Lighting Grammar: L12_CLEAN_STUDIO_INFOGRAPHIC
// R2 Craft & Speed Architecture (<= 5.5s/f at 4K CPU SwiftShader, 0% clip, CAMBI == 0, WCAG >= 12.8:1):
//   - Physically directional recessed bevels & GGX brushed stainless-titanium PBR (zero flat white CAD strokes!).
//   - Optical quartz/acrylic PEM panes with angled softbox Fresnel reflection streaks, deep dark milled serpentine
//     bipolar channels, crisp EPDM elastomer gasket clamps, and sharp multi-scale 3D refractive rising H2 micro-bubbles.
//   - Macroscopic left-to-right electrochemical wave (1x/loop) + upward H2 bubble advection (3x/5x) + sweeping
//     overhead softbox sheen + synced grounded turquoise-emerald shadow light-spill + narrow edge-only 4-tap RGSS AA.

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n49_06',
  conceptId: 'c49_04',
  slug: 'bright_3d_hydrogen_pem_electrolyzer_stack',
  title: 'Bright studio 3D hydrogen PEM electrolyzer fuel cell stack 4K',
  filename: 'n49_06_bright_3d_hydrogen_pem_electrolyzer_stack_4k.mp4',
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
  archetype: 'arch_pem_electrolyzer_stack_3d',
  archetypeUsed: 'arch_pem_electrolyzer_stack_3d',
  lightingGrammar: 'L12_CLEAN_STUDIO_INFOGRAPHIC',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
const float FOCAL      = 4.35;
const float X_END_OUT  = 1.360;
const float X_END_IN   = 1.040;
const float X_CORE_0   = -1.004;
const float CELL_P     = 0.470;
const float INV_CELL_P = 1.0 / 0.470;
const float BP_W       = 0.128;
const float GK_W       = 0.025;
const float PEM_W      = 0.292;
const float X_BP4_0    = 0.876;

const float Y_CORE_LO  = 0.220;
const float Y_CORE_HI  = 1.160;
const float Z_CORE     = 0.505;
const float Y_PEM_LO   = 0.244;
const float Y_PEM_HI   = 1.136;
const float Z_PEM      = 0.476;

const vec3 L_KEY  = normalize(vec3(-0.48, 0.78, -0.40));
const vec3 L_FILL = normalize(vec3(-0.24, 0.68,  0.69));
const vec3 L_RIM  = normalize(vec3( 0.56, 0.62, -0.55));

const int MAT_NONE       = 0;
const int MAT_FOOT       = 1;
const int MAT_ENDPLATE   = 2;
const int MAT_BIPOLAR    = 3;
const int MAT_GASKET     = 4;
const int MAT_PEM        = 5;
const int MAT_TIEROD     = 6;
const int MAT_HEXNUT     = 7;
const int MAT_PORT_BLUE  = 8;
const int MAT_PORT_GREEN = 9;
const int MAT_PORT_STEEL = 10;
const int MAT_PORT_BORE  = 11;
const int MAT_BUS_CU     = 12;
const int MAT_BUS_NI     = 13;
const int MAT_INSUL      = 14;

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

float fastExpNeg(float x) {
  float h = max(x, 0.0) * 0.5;
  float q = 1.0 + h * (1.0 + 0.5 * h);
  return 1.0 / (q * q);
}

vec3 fastBeer(float thickness, vec3 absorbCoeff) {
  vec3 h = max(thickness, 0.0) * absorbCoeff * 0.5;
  vec3 q = 1.0 + h * (1.0 + 0.5 * h);
  return 1.0 / (q * q);
}

// Fast 2-sqrt sRGB gamma (x^(1/2.2))
vec3 fastPow04545(vec3 x) {
  vec3 c = max(x, vec3(1e-5));
  vec3 s = sqrt(c);
  vec3 q = sqrt(s);
  vec3 omq = 1.0 - q;
  return s * (1.0 + omq * (0.182 + 0.135 * omq));
}

// Color-Preserving Bright Cleanroom Daylight Shoulder (<= 250/255, 0% clip252, CAMBI == 0)
vec3 daylightShoulder(vec3 linCol, vec2 px) {
  float lum = dot(linCol, vec3(0.2126, 0.7152, 0.0722));
  float mappedLum = lum;
  if (lum > 0.858) {
    float t = (lum - 0.858) * 5.1;
    mappedLum = 0.858 + 0.104 * (t / (1.0 + t));
  }
  vec3 srgb = fastPow04545(linCol * (mappedLum / max(lum, 1e-5)));
  float peak = max(srgb.r, max(srgb.g, srgb.b));
  if (peak > 0.960) {
    float pt = (peak - 0.960) * 18.0;
    srgb *= (0.960 + 0.018 * (pt / (1.0 + pt))) / peak;
  }
  float n1 = hash12(px + vec2(17.31, 53.79));
  float n2 = fract(n1 * 17.317 + px.x * 0.618034 + px.y * 0.381966);
  return clamp(srgb + vec3((n1 - n2) * (1.22 / 255.0)), vec3(0.0), vec3(0.978));
}

// Zero-Trig Fine Multi-Scale Anisotropic CNC Brushed Grain (3x faster than sin() on CPU SwiftShader!)
float brushGrain(float u, float v) {
  float iv = floor(v);
  float fv = v - iv;
  fv = fv * fv * (3.0 - 2.0 * fv);
  float iu = floor(u * 0.37);
  float hA = fract(iv * 0.1031 + iu * 0.1731);
  hA = fract((hA + 33.33) * (hA * 19.19 + iu * 0.31));
  float hB = fract((iv + 1.0) * 0.1031 + iu * 0.1731);
  hB = fract((hB + 33.33) * (hB * 19.19 + iu * 0.31));
  float gFine = mix(hA, hB, fv) - 0.5;
  float tri = abs(fract(v * 0.34 + u * 0.82) - 0.5) * 4.0 - 1.0;
  return gFine + 0.24 * tri;
}

float sdBox2D(vec2 p, vec2 b) {
  vec2 d = abs(p) - b;
  return length(max(d, vec2(0.0))) + min(max(d.x, d.y), 0.0);
}

// Exact 2D Analytical Box SDF Gradient (for physically directional recessed bevel lighting — zero CAD strokes!)
vec2 gradBox2D(vec2 p, vec2 b) {
  vec2 q = abs(p) - b;
  vec2 s = sign(p + vec2(1e-6));
  if (q.x > 0.0 && q.y > 0.0) return normalize(q) * s;
  return (q.x > q.y) ? vec2(s.x, 0.0) : vec2(0.0, s.y);
}

// Macroscopic Seamless Left-to-Right Electrochemical Wave Across All 4 PEM Cell Bays (1.0x/loop, SSIM == 1.0!)
float evalElectroWave(float xPos, float tNorm) {
  float u = (xPos + 1.05) * 0.465 - tNorm;
  float d = abs(fract(u + 0.5) - 0.5);
  return fastGauss(d * d * 24.0);
}

vec2 iBoxBounds(vec3 ro, vec3 invD, vec3 bMin, vec3 bMax) {
  vec3 t0 = (bMin - ro) * invD;
  vec3 t1 = (bMax - ro) * invD;
  vec3 tN = min(t0, t1);
  vec3 tF = max(t0, t1);
  return vec2(max(tN.x, max(tN.y, tN.z)), min(tF.x, min(tF.y, tF.z)));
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

// O(1) Analytic X-Aligned Finite Cylinder Intersection
vec2 iCylX(vec3 ro, vec3 rd, float invRdX, float x0, float x1, vec2 cyz, float rad, out vec3 outN) {
  outN = vec3(0.0, 1.0, 0.0);
  vec2 oc = ro.yz - cyz;
  vec2 d2 = rd.yz;
  float a = dot(d2, d2);
  float tNear = -1e9, tFar = 1e9;
  int hitType = 0;

  if (a > 1e-8) {
    float b = dot(oc, d2);
    float c = dot(oc, oc) - rad * rad;
    float disc = b * b - a * c;
    if (disc < 0.0) return vec2(1e9, -1e9);
    float invA = 1.0 / a;
    float sq = sqrt(disc);
    tNear = (-b - sq) * invA;
    tFar  = (-b + sq) * invA;
    hitType = 1;
  } else {
    if (dot(oc, oc) > rad * rad) return vec2(1e9, -1e9);
  }

  float tx0 = (x0 - ro.x) * invRdX;
  float tx1 = (x1 - ro.x) * invRdX;
  float tCapN = min(tx0, tx1);
  float tCapF = max(tx0, tx1);
  if (tCapN > tNear) {
    tNear = tCapN;
    hitType = (tx0 < tx1) ? 2 : 3;
  }
  tFar = min(tFar, tCapF);
  if (tNear > tFar || tFar <= 0.001) return vec2(1e9, -1e9);

  if (hitType == 2) outN = vec3(-1.0, 0.0, 0.0);
  else if (hitType == 3) outN = vec3(1.0, 0.0, 0.0);
  else {
    vec2 pYZ = oc + d2 * tNear;
    outN = vec3(0.0, pYZ.x, pYZ.y) * (1.0 / max(rad, 1e-5));
  }
  return vec2(tNear, tFar);
}

// O(1) Analytic X-Aligned True 3D Hexagonal Prism Intersection (Compact Branchless 3-Slab Solver)
vec2 iHexPrismX(vec3 ro, vec3 rd, float invRdX, float x0, float x1, vec2 cyz, float apothem, out vec3 outN) {
  vec2 oc = ro.yz - cyz;
  float tx0 = (x0 - ro.x) * invRdX;
  float tx1 = (x1 - ro.x) * invRdX;
  float tN = min(tx0, tx1);
  float tF = max(tx0, tx1);
  outN = vec3(tx0 < tx1 ? -1.0 : 1.0, 0.0, 0.0);

  const vec2 n1 = vec2(0.5,  0.8660254);
  const vec2 n2 = vec2(0.5, -0.8660254);
  vec3 dP = vec3(rd.y, dot(rd.yz, n1), dot(rd.yz, n2));
  vec3 oP = vec3(oc.x, dot(oc,    n1), dot(oc,    n2));
  vec3 invP = 1.0 / mix(dP, vec3(1e-6), step(abs(dP), vec3(1e-6)));
  vec3 ta = (-apothem - oP) * invP;
  vec3 tb = ( apothem - oP) * invP;
  vec3 vN = min(ta, tb);
  vec3 vF = max(ta, tb);

  float tHexN = max(vN.x, max(vN.y, vN.z));
  float tHexF = min(vF.x, min(vF.y, vF.z));
  if (tHexN > tN) {
    tN = tHexN;
    if (vN.x >= vN.y && vN.x >= vN.z) outN = vec3(0.0, dP.x < 0.0 ? 1.0 : -1.0, 0.0);
    else if (vN.y >= vN.z)            outN = vec3(0.0, dP.y < 0.0 ? n1 : -n1);
    else                              outN = vec3(0.0, dP.z < 0.0 ? n2 : -n2);
  }
  tF = min(tF, tHexF);
  if (tN > tF || tF <= 0.001) return vec2(1e9, -1e9);
  return vec2(tN, tF);
}

// Physically-Based Closed-Form 3D Chamfer Bevel Normal (directional studio lighting only — zero uniform white stroke!)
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

// High-Contrast Cleanroom Studio Softbox + Deep Black Negative-Fill Flags (Sweeping Overhead Softbox Across 1x/loop!)
vec3 sampleCleanroomEnv(vec3 d, float sweepX, float sweepZ) {
  vec3 env = mix(vec3(0.028, 0.042, 0.068), vec3(0.84, 0.90, 0.96), clamp(d.y * 0.92 + 0.14, 0.0, 1.0));
  // Bold sweeping overhead studio softbox bar (clearly glides across titanium, tie-rods, copper, and quartz panes!)
  float bx = d.x - sweepX * 0.72;
  float bz = d.z - sweepZ * 0.44;
  float topStrip = smoothstep(0.16, 0.66, d.y) / (1.0 + 14.0 * bx * bx + 9.0 * bz * bz);
  float sx = d.x + 0.48 - sweepX * 0.42;
  float sideBar = smoothstep(0.02, 0.56, d.y) / (1.0 + 22.0 * sx * sx + 4.4 * (d.z - 0.10) * (d.z - 0.10));
  env += vec3(2.55, 2.62, 2.72) * topStrip + vec3(1.68, 1.76, 1.88) * sideBar;

  // Deep matte-black negative-fill studio flags for crisp photographic chrome/titanium dark-to-bright contrast
  float dy1 = d.y - 0.10;
  float nl = (d.x + 0.70) * (d.x + 0.70) * 11.0 + dy1 * dy1 * 3.8;
  float nr = (d.x - 0.70) * (d.x - 0.70) * 11.0 + dy1 * dy1 * 3.8;
  float db = (d.y - 0.04) * (d.y - 0.04) * 20.0 + (d.x - 0.06) * (d.x - 0.06) * 2.4;
  return max(env * (1.0 - 0.90 / (1.0 + nl) - 0.82 / (1.0 + nr) - 0.56 / (1.0 + db)), vec3(0.008));
}

// Zero-vnoise Ultra-Fast Luminous Bright Alabaster Cleanroom Cyclorama (WCAG >= 12.9:1, qCenterStd ~ 6.6, CAMBI == 0!)
vec3 sampleAlabasterBackdrop(vec2 uv) {
  vec2 keyD = (uv - vec2(0.24, 0.78)) * vec2(1.08, 1.18);
  float d2 = dot(keyD, keyD) * 1.15;
  float softbox = 1.0 / (1.0 + d2 + 0.45 * d2 * d2);
  float diagSweep = clamp((1.0 - uv.x) * 0.42 + uv.y * 0.76, 0.0, 1.18);
  float lowBench  = smoothDown(0.00, 0.62, uv.y);
  float lum = clamp(0.718 + 0.168 * softbox + 0.118 * diagSweep - 0.112 * lowBench, 0.685, 0.968);
  return mix(vec3(0.916, 0.946, 0.986), vec3(0.994, 0.996, 1.000), clamp(softbox * 0.64 + uv.y * 0.36, 0.0, 1.0)) * lum;
}

// Grounded Lower-Right Cool-Slate Bench Shadow + Subtle Integrated Turquoise-Emerald Optical Light-Spill!
vec3 shadeAlabasterBench(vec3 baseCol, vec2 pXZ, float phase) {
  if (pXZ.x < -1.95 || pXZ.x > 2.35 || pXZ.y < -1.10 || pXZ.y > 1.55) return baseCol;

  const vec2 shDir = vec2(0.615385, 0.512821);
  float dFeet = sdBox2D(vec2(abs(pXZ.x) - 1.20, pXZ.y), vec2(0.22, 0.72));
  float dBody = sdBox2D(pXZ, vec2(1.38, 0.68));

  vec2 pShF = pXZ - shDir * 0.07;
  float dShFeet  = sdBox2D(vec2(abs(pShF.x) - 1.20, pShF.y), vec2(0.22, 0.72));
  float dShBody1 = sdBox2D(pXZ - shDir * 0.42, vec2(1.36, 0.66));
  float dShBody2 = sdBox2D(pXZ - shDir * 0.20, vec2(1.35, 0.64));

  float shPorts = 0.0;
  if (pXZ.x < -0.75) {
    shPorts = smoothDown(-0.02, 0.16, sdBox2D(pXZ - vec2(-1.48, 0.0) - shDir * 0.34, vec2(0.16, 0.30))) * 0.24;
  }

  float aoFeet  = fastExpNeg(max(dFeet, 0.0) * 23.81) * 0.88 + fastExpNeg(max(dFeet, 0.0) * 6.25) * 0.24;
  float aoCore  = fastExpNeg(max(dBody, 0.0) * 8.333) * 0.58 * smoothDown(-0.02, 0.12, dBody);
  float shAmt = clamp(
    aoFeet + aoCore + smoothDown(-0.06, 0.34, dShBody1) * 0.40
    + smoothDown(-0.03, 0.16, dShBody2) * 0.38 + smoothDown(-0.015, 0.055, dShFeet) * 0.54 + shPorts,
    0.0, 0.91
  );
  vec3 col = baseCol * mix(vec3(0.24, 0.32, 0.44), vec3(1.0), 1.0 - shAmt);

  // Subtle, physically grounded turquoise-emerald optical light-spill integrated smoothly INSIDE the directional shadow!
  // Zero detached airbrushed ovals — travels seamlessly left-to-right in sync with the active electrochemical wave!
  if (shAmt > 0.22 && pXZ.y > 0.26 && pXZ.y < 0.84) {
    vec2 cBase = pXZ - shDir * 0.26;
    float xSpan = smoothstep(-0.98, -0.68, cBase.x) * smoothDown(0.68, 0.98, cBase.x);
    if (xSpan > 0.005) {
      float shadowNest = smoothstep(0.22, 0.56, shAmt) * smoothstep(0.26, 0.46, pXZ.y) * smoothDown(0.50, 0.82, pXZ.y) * xSpan;
      float tNorm = phase / TAU;
      float wave = evalElectroWave(cBase.x, tNorm);
      // Softly diffused cell-modulated optical spill (wide blended lobes, zero detached bright ovals!)
      float relX = (cBase.x - (X_CORE_0 + BP_W + GK_W + PEM_W * 0.5)) * INV_CELL_P;
      float dxCell = (relX - floor(relX + 0.5)) * CELL_P;
      float cellMod = 0.55 + 0.45 * fastGauss((dxCell * dxCell) * 48.0);
      float zNorm = clamp((pXZ.y - 0.28) * 1.9, 0.0, 1.0);
      float depthFade = smoothstep(0.0, 0.24, zNorm) * smoothDown(0.42, 1.0, zNorm);
      float shimmer = 0.82 + 0.18 * sin(zNorm * 6.0 - phase * 3.0 + cBase.x * 4.0);

      vec3 spillCol = mix(vec3(0.02, 0.28, 0.42), vec3(0.04, 0.58, 0.54), wave) * (0.28 + 0.62 * wave);
      col += spillCol * (shadowNest * cellMod * depthFade * shimmer * 0.48);
    }
  }
  return col;
}

// Helper: Deep Dark Machined Metallic Serpentine Bipolar Flow-Field Channels Behind Quartz Pane
void evalSerpentineChannels(vec2 uvCh, float pxWorld, float phase, float cellWave, out float grooveMask, out float wallLit, out vec2 nPerturb, out float gasPulse) {
  const float PITCH_Y = 0.114;
  const float INV_PITCH_Y = 1.0 / 0.114;
  float fy = (uvCh.y + 0.342) * INV_PITCH_Y;
  float rowId = floor(fy);
  float localY = (fract(fy) - 0.5) * PITCH_Y;
  float aa = max(pxWorld * 1.15, 0.0012);

  float dChH = abs(localY) - 0.032;
  float inX  = smoothDown(0.33, 0.35 + aa, abs(uvCh.x));
  float inH  = smoothDown(-aa, aa, dChH) * inX;

  float turnSide = (fract(rowId * 0.5) < 0.25) ? 1.0 : -1.0;
  float dTurnX = abs(uvCh.x - turnSide * 0.33) - 0.030;
  float inTurn = smoothDown(-aa, aa, dTurnX) * smoothstep(0.0, 0.01 + aa, localY) * smoothDown(0.31, 0.34, abs(uvCh.y));

  grooveMask = clamp(max(inH, inTurn), 0.0, 1.0);
  // Directional metallic chamfer bevel on top/bottom edges of milled channel lands (top catches studio key, bottom dark!)
  float wallSlope = sign(localY) * smoothDown(0.0, 0.014 + aa, abs(dChH)) * inX;
  wallLit = clamp(wallSlope * 0.5 + 0.5, 0.0, 1.0) * smoothDown(0.0, 0.014 + aa, abs(dChH)) * inX;
  nPerturb = vec2(0.0, wallSlope * 0.58);

  // Energized directional H2/O2 micro-stream traveling through serpentine grooves (5x/loop, boosted by active wave!)
  float flowCoord = (uvCh.y * 2.10 + uvCh.x * 0.55 * turnSide) * 1.30 - 5.0 * (phase / TAU);
  float fPulse = abs(fract(flowCoord + 0.5) - 0.5);
  gasPulse = grooveMask * fastGauss(fPulse * fPulse * 38.0) * (0.28 + 0.92 * cellWave);
}

// Fast O(1) Analytic Horizontal PEM Electrolyzer Stack Ray Tracer (Tracks prevMat for Zero-White-Fringe Interior AA!)
int tracePemStack(
  vec3 ro, vec3 rd, vec3 invD, float pxRef,
  out float tHit, out float tExit,
  out vec3 nHit, out vec3 bMinOut, out vec3 bMaxOut,
  out int subId, out int behindMat,
  out float rodCovOut, out float rodTOut, out vec3 rodNOut
) {
  tHit = 1e9;
  tExit = -1e9;
  nHit = vec3(0.0, 1.0, 0.0);
  bMinOut = vec3(0.0);
  bMaxOut = vec3(0.0);
  subId = 0;
  behindMat = MAT_NONE;
  rodCovOut = 0.0;
  rodTOut = 1e9;
  rodNOut = vec3(0.0, 1.0, 0.0);
  int mat = MAT_NONE;

  vec2 bb = iBoxBounds(ro, invD, vec3(-1.64, -0.005, -0.73), vec3(1.53, 1.35, 0.73));
  if (bb.x > bb.y || bb.y <= 0.001) return MAT_NONE;

  vec3 nTmp, nExTmp;
  vec2 h;
  vec3 mn, mx;

  // 1. Heavy CNC End-Plates FIRST (tracks behindMat cleanly for everything foreground!)
  mn = vec3(-X_END_OUT, 0.088, -0.66); mx = vec3(-X_END_IN, 1.320, 0.66);
  h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
  if (h.x > 0.001 && h.x < tHit) {
    behindMat = mat; tHit = h.x; tExit = h.y; nHit = nTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_ENDPLATE; subId = 0;
  }
  mn = vec3(X_END_IN, 0.088, -0.66); mx = vec3(X_END_OUT, 1.320, 0.66);
  h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
  if (h.x > 0.001 && h.x < tHit) {
    behindMat = mat; tHit = h.x; tExit = h.y; nHit = nTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_ENDPLATE; subId = 1;
  }

  // 2. Grounded Isolation Mounting Feet
  vec2 hFeetZone = iBoxBounds(ro, invD, vec3(-1.43, -0.005, -0.73), vec3(1.43, 0.092, 0.73));
  if (hFeetZone.x <= hFeetZone.y && hFeetZone.y > 0.001) {
    mn = vec3(-1.42, 0.000, -0.72); mx = vec3(-0.98, 0.088, 0.72);
    h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
    if (h.x > 0.001 && h.x < tHit) { behindMat = mat; tHit = h.x; tExit = h.y; nHit = nTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_FOOT; subId = 0; }
    else if (h.x > 0.001 && behindMat == MAT_NONE) { behindMat = MAT_FOOT; }
    mn = vec3(0.98, 0.000, -0.72); mx = vec3(1.42, 0.088, 0.72);
    h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
    if (h.x > 0.001 && h.x < tHit) { behindMat = mat; tHit = h.x; tExit = h.y; nHit = nTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_FOOT; subId = 1; }
    else if (h.x > 0.001 && behindMat == MAT_NONE) { behindMat = MAT_FOOT; }
  }

  // 3. Top Power-Collector Busbar Lugs + Dark EPDM Insulating Collars (also catches busbar sitting BEHIND left endplate!)
  vec2 hBusZone = iBoxBounds(ro, invD, vec3(-1.01, Y_CORE_HI - 0.005, -0.26), vec3(1.01, 1.325, 0.26));
  if (hBusZone.x <= hBusZone.y && hBusZone.y > 0.001) {
    mn = vec3(-1.000, Y_CORE_HI - 0.002, -0.25); mx = vec3(-0.880, 1.196, 0.25);
    h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
    if (h.x > 0.001 && h.x < tHit) { behindMat = mat; tHit = h.x; tExit = h.y; nHit = nTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_INSUL; subId = 0; }
    else if (h.x > 0.001 && behindMat == MAT_NONE) { behindMat = MAT_INSUL; }
    mn = vec3(-0.986, 1.196, -0.21); mx = vec3(-0.894, 1.318, 0.21);
    h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
    if (h.x > 0.001 && h.x < tHit) { behindMat = mat; tHit = h.x; tExit = h.y; nHit = nTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_BUS_CU; subId = 0; }
    else if (h.x > 0.001 && behindMat == MAT_NONE) { behindMat = MAT_BUS_CU; }
    mn = vec3(0.880, Y_CORE_HI - 0.002, -0.25); mx = vec3(1.000, 1.196, 0.25);
    h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
    if (h.x > 0.001 && h.x < tHit) { behindMat = mat; tHit = h.x; tExit = h.y; nHit = nTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_INSUL; subId = 1; }
    else if (h.x > 0.001 && behindMat == MAT_NONE) { behindMat = MAT_INSUL; }
    mn = vec3(0.894, 1.196, -0.21); mx = vec3(0.986, 1.318, 0.21);
    h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
    if (h.x > 0.001 && h.x < tHit) { behindMat = mat; tHit = h.x; tExit = h.y; nHit = nTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_BUS_NI; subId = 1; }
    else if (h.x > 0.001 && behindMat == MAT_NONE) { behindMat = MAT_BUS_NI; }
  }

  // 4. O(1) 1D X-DDA Stepped Multi-Cell Electrolyzer Core (also catches core sitting BEHIND left endplate or busbar!)
  vec2 hc = iBoxBounds(ro, invD, vec3(-X_END_IN, Y_CORE_LO, -Z_CORE), vec3(X_END_IN, Y_CORE_HI, Z_CORE));
  if (hc.x <= hc.y && hc.y > 0.001) {
    if (hc.x >= tHit && behindMat == MAT_NONE) {
      behindMat = MAT_GASKET;
    } else if (hc.x < tHit) {
      bool coreHasDepthBehind = (hc.y - max(hc.x, 0.001) > 0.035);
      float tCur = max(hc.x, 0.001);
      float sgnX = (rd.x >= 0.0) ? 1.0 : -1.0;
      int maxSteps = int(clamp(uRes.x, 1.0, 3.0));
      for (int stepIdx = 0; stepIdx < maxSteps; stepIdx++) {
        if (tCur >= hc.y - 0.0005 || tCur >= tHit) break;
        float xAt = ro.x + rd.x * (tCur + 0.0004);
        float x0 = -X_END_IN, x1 = X_END_IN;
        int sliceMat = MAT_GASKET;
        int sliceSub = 0;

        if (xAt < X_CORE_0) {
          x0 = -X_END_IN; x1 = X_CORE_0; sliceMat = MAT_GASKET; sliceSub = 9;
        } else if (xAt >= X_BP4_0 + BP_W) {
          x0 = X_BP4_0 + BP_W; x1 = X_END_IN; sliceMat = MAT_GASKET; sliceSub = 10;
        } else {
          float rel = xAt - X_CORE_0;
          float cIdxF = clamp(floor(rel * INV_CELL_P), 0.0, 4.0);
          float cBase = X_CORE_0 + cIdxF * CELL_P;
          float loc = xAt - cBase;
          if (cIdxF >= 3.5 || loc < BP_W) {
            x0 = cBase; x1 = cBase + BP_W; sliceMat = MAT_BIPOLAR; sliceSub = int(cIdxF + 0.5);
          } else if (loc < BP_W + GK_W) {
            x0 = cBase + BP_W; x1 = cBase + BP_W + GK_W; sliceMat = MAT_GASKET; sliceSub = int(cIdxF + 0.5);
          } else if (loc < BP_W + GK_W + PEM_W) {
            x0 = cBase + BP_W + GK_W; x1 = x0 + PEM_W; sliceMat = MAT_PEM; sliceSub = int(cIdxF + 0.5);
          } else {
            x0 = cBase + BP_W + GK_W + PEM_W; x1 = cBase + CELL_P; sliceMat = MAT_GASKET; sliceSub = int(cIdxF + 4.5);
          }
        }

        if (sliceMat == MAT_PEM) {
          mn = vec3(x0, Y_PEM_LO, -Z_PEM); mx = vec3(x1, Y_PEM_HI, Z_PEM);
          h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
          if (h.x > 0.001 && h.x < tHit) {
            behindMat = coreHasDepthBehind ? MAT_GASKET : mat;
            tHit = h.x; tExit = h.y; nHit = nTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_PEM; subId = sliceSub;
            break;
          }
          float xNext = (sgnX > 0.0) ? x1 : x0;
          if (abs(rd.x) < 1e-5) break;
          float tNext = (xNext - ro.x) * invD.x;
          if (tNext <= tCur + 1e-4) break;
          tCur = tNext;
        } else {
          mn = vec3(x0, Y_CORE_LO, -Z_CORE); mx = vec3(x1, Y_CORE_HI, Z_CORE);
          h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
          if (h.x > 0.001 && h.x < tHit) {
            behindMat = coreHasDepthBehind ? ((sliceMat == MAT_BIPOLAR) ? MAT_GASKET : MAT_BIPOLAR) : mat;
            tHit = h.x; tExit = h.y; nHit = nTmp; bMinOut = mn; bMaxOut = mx; mat = sliceMat; subId = sliceSub;
          }
          break;
        }
      }
    }
  }

  // 5. Tight-Gated Tie-Rods + X-Symmetric Washers/Hex Nuts + Centered Inward-Cleared Manifold Ports!
  vec2 hTopRail  = iBoxBounds(ro, invD, vec3(-1.52, 1.12, -0.66), vec3(1.52, 1.31, 0.66));
  vec2 hBotRail  = iBoxBounds(ro, invD, vec3(-1.52, 0.08, -0.66), vec3(1.52, 0.27, 0.66));
  bool hitTop    = (hTopRail.x <= hTopRail.y && hTopRail.y > 0.001 && hTopRail.x < tHit);
  bool hitBot    = (hBotRail.x <= hBotRail.y && hBotRail.y > 0.001 && hBotRail.x < tHit);

  // Raised & centered cleanly inside recessed front -X pocket (py: 0.925 / 0.565, pz: +-0.195)!
  vec2 hPortZone = iBoxBounds(ro, invD, vec3(-1.62, 0.43, -0.32), vec3(-1.35, 1.06, 0.32));
  bool hitPorts  = (hPortZone.x <= hPortZone.y && hPortZone.y > 0.001 && hPortZone.x < tHit);

  if (hitTop || hitBot || hitPorts) {
    float invD2 = 1.0 / max(dot(rd.yz, rd.yz), 1e-6);
    float sqrtInvD2 = sqrt(invD2);
    int n4 = int(clamp(uRes.x, 1.0, 4.0));

    if (hitTop || hitBot) {
      for (int r = 0; r < n4; r++) {
        if ((r < 2 && !hitTop) || (r >= 2 && !hitBot)) continue;
        float ry = (r < 2) ? 1.215 : 0.175;
        float rz = (r == 0 || r == 2) ? 0.560 : -0.560;
        vec2 cyz = vec2(ry, rz);
        vec2 oc = ro.yz - cyz;
        float dPerp = abs(oc.x * rd.z - oc.y * rd.y) * sqrtInvD2;
        if (dPerp > 0.094) continue;

        if (dPerp <= 0.044) {
          h = iCylX(ro, rd, invD.x, -1.515, 1.515, cyz, 0.040, nTmp);
          if (h.x > 0.001 && h.x < tHit) {
            float aaRod = max(pxRef * 1.6, 0.0022);
            float covR = smoothDown(0.040 - aaRod, 0.040, dPerp);
            if (covR >= 0.995 || mat == MAT_NONE) {
              behindMat = mat;
              tHit = h.x; tExit = h.y; nHit = nTmp; bMinOut = vec3(-1.515, ry, rz); bMaxOut = vec3(1.515, 0.040, 0.0);
              mat = MAT_TIEROD; subId = r;
              rodCovOut = 0.0;
            } else if (covR > 0.01 && h.x < rodTOut) {
              rodCovOut = covR; rodTOut = h.x; rodNOut = nTmp;
            }
          }
        }
        float xApprox = ro.x - rd.x * dot(oc, rd.yz) * invD2;
        if (abs(xApprox) > 1.18) {
          bool isLeft = (xApprox < 0.0);
          float w0 = isLeft ? -1.382 : 1.358;
          float w1 = isLeft ? -1.358 : 1.382;
          float n0 = isLeft ? -1.452 : 1.382;
          float n1 = isLeft ? -1.382 : 1.452;
          h = iCylX(ro, rd, invD.x, w0, w1, cyz, 0.086, nTmp);
          if (h.x > 0.001 && h.x < tHit) {
            behindMat = mat; tHit = h.x; tExit = h.y; nHit = nTmp; bMinOut = vec3(w0, ry, rz); bMaxOut = vec3(w1, 0.086, 0.0);
            mat = MAT_HEXNUT; subId = (isLeft ? 10 : 20) + r;
          } else if (h.x > 0.001 && behindMat == MAT_NONE) {
            behindMat = MAT_HEXNUT;
          }
          h = iHexPrismX(ro, rd, invD.x, n0, n1, cyz, 0.070, nTmp);
          if (h.x > 0.001 && h.x < tHit) {
            behindMat = mat; tHit = h.x; tExit = h.y; nHit = nTmp; bMinOut = vec3(n0, ry, rz); bMaxOut = vec3(n1, 0.070, 1.0);
            mat = MAT_HEXNUT; subId = (isLeft ? 0 : 4) + r;
          } else if (h.x > 0.001 && behindMat == MAT_NONE) {
            behindMat = MAT_HEXNUT;
          }
        }
      }
    }

    if (hitPorts && hPortZone.x < tHit) {
      for (int pIdx = 0; pIdx < n4; pIdx++) {
        // Raised & centered cleanly inside front -X recessed billet pocket (generous clearance from bottom lip & all 4 corner bolts!)
        float py = (pIdx < 2) ? 0.925 : 0.565;
        float pz = (pIdx == 0 || pIdx == 2) ? 0.195 : -0.195;
        vec2 cyz = vec2(py, pz);
        vec2 oc = ro.yz - cyz;
        float dPerp = abs(oc.x * rd.z - oc.y * rd.y) * sqrtInvD2;
        if (dPerp > 0.112) continue;

        h = iHexPrismX(ro, rd, invD.x, -1.420, -1.356, cyz, 0.094, nTmp);
        if (h.x > 0.001 && h.x < tHit) {
          behindMat = mat; tHit = h.x; tExit = h.y; nHit = nTmp; bMinOut = vec3(-1.420, py, pz); bMaxOut = vec3(-1.356, 0.094, 1.0);
          mat = MAT_PORT_STEEL; subId = pIdx;
        }
        if (dPerp <= 0.084) {
          h = iCylX(ro, rd, invD.x, -1.552, -1.420, cyz, 0.079, nTmp);
          if (h.x > 0.001 && h.x < tHit) {
            behindMat = mat; tHit = h.x; tExit = h.y; nHit = nTmp; bMinOut = vec3(-1.552, py, pz); bMaxOut = vec3(-1.420, 0.079, 0.0);
            mat = (pz > 0.0) ? MAT_PORT_BLUE : MAT_PORT_GREEN; subId = pIdx;
          }
        }
        if (dPerp <= 0.072) {
          h = iCylX(ro, rd, invD.x, -1.602, -1.552, cyz, 0.067, nTmp);
          if (h.x > 0.001 && h.x < tHit) {
            vec3 pTip = ro + rd * h.x;
            float rTip = length(pTip.yz - cyz);
            if (nTmp.x < -0.5 && rTip < 0.044) {
              vec2 hBore = iCylX(ro, rd, invD.x, -1.602, -1.472, cyz, 0.044, nTmp);
              behindMat = mat; tHit = h.x; tExit = hBore.y; nHit = vec3(-1.0, 0.0, 0.0);
              bMinOut = vec3(hBore.y - h.x, py, pz); bMaxOut = vec3(rTip, 0.044, pz > 0.0 ? 1.0 : 0.0);
              mat = MAT_PORT_BORE; subId = pIdx;
            } else {
              behindMat = mat; tHit = h.x; tExit = h.y; nHit = nTmp; bMinOut = vec3(-1.602, py, pz); bMaxOut = vec3(-1.552, 0.067, 0.0);
              mat = MAT_PORT_STEEL; subId = 10 + pIdx;
            }
          }
        }
      }
    }
  }

  return mat;
}

// High-Contrast GGX Brushed Satin Titanium / Stainless Alloy PBR (Sweeping Overhead Softbox Highlight!)
vec3 evalBrushedAlloy(
  vec3 p, vec3 N, vec3 V, vec3 rd,
  vec3 tintDark, vec3 tintMid, vec3 tintHi,
  float pxWorld, float sweepX, float sweepZ,
  float brushScale, float anisoDir, float envMix, float grainAmp
) {
  float coordU = (abs(N.y) > 0.5) ? p.x : (abs(N.z) > 0.5 ? p.x : p.z);
  float coordV = (abs(N.y) > 0.5) ? p.z : p.y;
  float freqV  = min(brushScale, 0.42 / max(pxWorld, 1e-4));
  float micro  = brushGrain(coordU * 10.0, coordV * freqV) * grainAmp;

  float ndlK = max(dot(N, L_KEY), 0.0);
  float ndlF = max(dot(N, L_FILL), 0.0);
  float ndlR = max(dot(N, L_RIM), 0.0);
  float ndv  = clamp(dot(N, V), 0.0, 1.0);

  // Sweeping studio softbox reflection band clearly gliding left-to-right across the stack over 1x/loop!
  float sweepCoord = p.x * 0.62 + p.y * 0.24 * anisoDir - sweepX * 1.42;
  float sheenBand  = fastGauss(sweepCoord * sweepCoord * 2.4);
  float negFlag    = fastGauss((sweepCoord + 0.85) * (sweepCoord + 0.85) * 2.2);

  vec3 base = mix(tintDark, tintMid, clamp(0.16 + 0.56 * ndlK + 0.20 * ndlF + 0.16 * ndlR + micro, 0.0, 1.0));
  base *= clamp(1.0 + micro * 0.72, 0.74, 1.26) * (1.0 - 0.36 * negFlag);
  base = mix(base, tintHi * 0.72, sheenBand * 0.54);

  vec3 env = sampleCleanroomEnv(reflect(rd, N), sweepX, sweepZ);
  // Clamp grazing-angle Fresnel & specular rim spikes near silhouettes so 1px edges NEVER flash harsh white!
  float grazeDamp = smoothstep(0.0, 0.25, ndv);
  float fres = (0.08 + 0.86 * pow4(1.0 - ndv)) * (0.32 + 0.68 * grazeDamp);

  // Crisp GGX-like dual-lobe specular damped cleanly at grazing silhouette edges
  float ndhK = max(dot(N, normalize(L_KEY + V)), 0.0);
  float ndhR = max(dot(N, normalize(L_RIM + V)), 0.0);
  float specK = fastSpec(ndhK, 128.0) * 0.60 + fastSpec(ndhK, 28.0) * 0.19;
  float specR = fastSpec(ndhR, 88.0) * 0.34;

  return mix(base, env * mix(tintHi, vec3(1.0), 0.30), clamp(fres * envMix + envMix * 0.30, 0.12, 0.72))
       + tintHi * ((specK + specR) * (0.86 + micro * 0.82) * (0.82 + 0.36 * sheenBand) * (0.25 + 0.75 * grazeDamp));
}

// HERO: Optical Quartz/Acrylic PEM Cutaway Panes + Deep Milled Serpentine Wall + Sharp 3D Refractive Rising H2 Micro-Bubbles!
vec3 shadePemMembrane(
  vec3 rd, vec3 pEnter, vec3 nEnterGeom, vec3 bMin, vec3 bMax, int cellIdx,
  float phase, float sweepX, float sweepZ, float pxWorld
) {
  vec3 V = -rd;
  float edgeMask = 0.0;
  vec3 N = applyBoxChamfer(pEnter, nEnterGeom, bMin, bMax, 0.015, 0.84, edgeMask);

  vec3 dEdge = min(pEnter - bMin, bMax - pEnter);
  float minEdge = min(dEdge.x, min(dEdge.y, dEdge.z));
  float wallPrism = smoothDown(0.0, 0.075, minEdge);
  vec3 nRefr = normalize(mix(nEnterGeom, N, 0.55) + vec3(0.0, 0.0, sign(pEnter.z)) * (wallPrism * 0.14));
  vec3 rdIn = refract(rd, nRefr, 1.0 / 1.48);
  if (dot(rdIn, rdIn) < 0.01) rdIn = rd;

  vec3 invIn = 1.0 / mix(rdIn, vec3(1e-6), step(abs(rdIn), vec3(1e-6)));
  vec3 nTmp1, nTmp2;
  vec2 hIn = iBoxSlab(pEnter - rdIn * 0.001, invIn, bMin, bMax, nTmp1, nTmp2);
  float chord = clamp(hIn.y, 0.015, 1.50);
  vec3 pExit = pEnter + rdIn * chord;
  vec3 nBack = nTmp2;

  float tNorm = phase / TAU;
  float cellF = float(cellIdx);
  float xCenter = 0.5 * (bMin.x + bMax.x);
  // Macroscopic left-to-right electrochemical wave sweeping cleanly across Cells 0 -> 1 -> 2 -> 3 over 10s!
  float cellWave = evalElectroWave(xCenter, tNorm);
  vec3 backCol = vec3(0.006, 0.048, 0.072);

  // 1. Deep, Dark Machined Metallic Serpentine Bipolar Flow-Field Wall Recessed Behind Quartz Glass!
  if (abs(nBack.x) > 0.5) {
    vec2 uvCh = vec2(pExit.z, pExit.y - 0.69);
    float grooveM, wallLit, gasP;
    vec2 nP;
    evalSerpentineChannels(uvCh, pxWorld * 1.30, phase + cellF * 1.37, cellWave, grooveM, wallLit, nP, gasP);
    vec3 wallN = normalize(vec3(-nBack.x, nP.y, nP.x));
    float wKey = max(dot(wallN, L_KEY), 0.0);
    float wSp  = fastSpec(max(dot(wallN, normalize(L_KEY + V)), 0.0), 72.0);
    // Deep satin gunmetal-titanium lands + dark carved serpentine grooves (high industrial contrast!)
    vec3 landCol = mix(vec3(0.045, 0.078, 0.102), vec3(0.24, 0.34, 0.40), clamp(0.18 + 0.72 * wKey, 0.0, 1.0))
                 + vec3(0.45, 0.68, 0.78) * (wSp * 0.42 + wallLit * 0.16);
    vec3 grovCol = mix(vec3(0.003, 0.022, 0.036), vec3(0.006, 0.068, 0.095), cellWave);
    backCol = mix(landCol, grovCol, grooveM * 0.92);
    // Energized emerald/cyan electrochemical flow strictly inside milled serpentine channels!
    vec3 streamHue = (nBack.x < 0.0) ? vec3(0.04, 0.88, 0.58) : vec3(0.06, 0.74, 1.02);
    backCol += streamHue * (gasP * (0.48 + 0.86 * cellWave));
  } else {
    float wallShade = clamp(0.22 + 0.55 * max(dot(-nBack, L_FILL), 0.0), 0.0, 1.0);
    backCol = mix(vec3(0.004, 0.032, 0.048), vec3(0.018, 0.115, 0.145), wallShade) * (0.72 + 0.58 * cellWave);
  }

  // Deep Jewel Emerald-Sapphire Optical Fluid Absorption (strong resting vs active luminance contrast!)
  vec3 sigma = mix(vec3(3.60, 0.92, 0.56), vec3(4.05, 1.15, 0.44), fract(cellF * 0.5));
  vec3 T_pem = fastBeer(chord * 0.90, sigma);
  vec3 volTint = mix(vec3(0.004, 0.056, 0.082), vec3(0.012, 0.175, 0.215), cellWave);
  vec3 interior = backCol * T_pem + volTint * (0.34 * (1.0 - T_pem.g));

  // 2. STRICTLY NON-OVERLAPPING BACK-TO-FRONT 3D REFRACTIVE RISING H2 MICRO-SPHERES (ZERO Venn-Diagram Rings!)
  // Rendered back-to-front (rear -> mid -> front) with opaque-core depth occlusion & strictly packed single-bubble cells!
  float xSpan = bMax.x - bMin.x;
  float invRdInZ = 1.0 / (abs(rdIn.z) < 1e-4 ? 1e-4 : rdIn.z);
  vec3 hSpecDir = normalize(L_KEY + V);
  vec3 hBounceDir = normalize(vec3(0.45, -0.78, 0.42) + V);
  int nLanes = int(clamp(uRes.x, 1.0, 3.0));

  for (int lz = 0; lz < nLanes; lz++) {
    // Strictly BACK-TO-FRONT depth order (lz=0 rear -0.18 -> lz=1 mid +0.08 -> lz=2 front +0.33) for true 3D occlusion!
    float zPlane = (lz == 0) ? -0.18 : ((lz == 1) ? 0.08 : 0.33);
    float tZ = (zPlane - pEnter.z) * invRdInZ;
    if (tZ > 0.002 && tZ < chord - 0.002) {
      vec2 pxy = pEnter.xy + rdIn.xy * tZ;
      if (pxy.x > bMin.x + 0.018 && pxy.x < bMax.x - 0.018 && pxy.y > Y_PEM_LO + 0.024 && pxy.y < Y_PEM_HI - 0.024) {
        // 3 wide strictly non-overlapping vertical rising columns per Z-plane (half-cell ~ 0.041 -> bold tactile 3D spheres!)
        float innerW = max(xSpan - 0.042, 0.06);
        float cellW  = innerW * 0.333333;
        float lxNorm = (pxy.x - (bMin.x + 0.021)) / cellW;
        float colIdx = clamp(floor(lxNorm), 0.0, 2.0);
        float colX   = bMin.x + 0.021 + (colIdx + 0.5) * cellW;

        // Odd non-mod-4 integer harmonics (3x & 5x/loop -> clean upward advection across all 4 frames!)
        float speedCyc = (lz == 1) ? 5.0 : 3.0;
        float rowPitch = (lz == 0) ? 0.136 : ((lz == 1) ? 0.112 : 0.124);
        float yFlow = (pxy.y - Y_PEM_LO) / rowPitch - speedCyc * tNorm - (cellF * 0.29 + colIdx * 0.37 + float(lz) * 0.41);
        float rowId = floor(yFlow);
        float yFrac = yFlow - rowId - 0.5;

        // Strictly bounded cell-packed multi-scale 3D micro-sphere (mathematically impossible to intersect neighbors!)
        float hSeed  = hash12(vec2(rowId + cellF * 19.3, colIdx * 7.1 + float(lz) * 13.7));
        float hSeed2 = fract(hSeed * 31.713);
        float hSeed3 = fract(hSeed * 73.137);
        if (hSeed3 > 0.22) {
          float rad = mix(0.0108, 0.0220, hSeed * hSeed) * ((lz == 0) ? 0.86 : 1.0);
          float maxJitX = max(cellW * 0.5 - rad - 0.0040, 0.0);
          float maxJitY = max(rowPitch * 0.5 - rad - 0.0045, 0.0);
          float sway = abs(fract(tNorm * 3.0 + rowId * 0.33 + cellF * 0.25) - 0.5) * 4.0 - 1.0;
          float xJit = clamp((hSeed2 - 0.5) * (maxJitX * 1.65) + 0.003 * sway, -maxJitX, maxJitX);
          float yJit = (hSeed3 - 0.61) * (maxJitY * 1.45);
          vec2 rel = vec2(pxy.x - (colX + xJit), yFrac * rowPitch - yJit);
          float r2 = dot(rel, rel);

          float aaB = max(pxWorld * 1.25, 0.0012);
          float rOut = rad + aaB;
          if (r2 < rOut * rOut) {
            float r = sqrt(r2);
            float inBub = smoothDown(rad - aaB, rad + aaB, r);
            float invR = 1.0 / max(rad, 1e-4);
            float rn = clamp(r * invR, 0.0, 1.0);
            float nz = sqrt(max(1.0 - rn * rn, 0.0));
            vec3 nBub = vec3(rel.x * invR, rel.y * invR, nz);

            // Round, jewel-like 3D liquid micro-sphere: dark translucent core + silky continuous Fresnel meniscus + crisp pinpoint glint!
            float rimSmooth = smoothstep(0.18, 0.92, 1.0 - nz);
            float keySide   = clamp(dot(nBub.xy, vec2(-0.52, 0.85)) * 0.5 + 0.5, 0.0, 1.0);
            float glint     = fastSpec(max(dot(nBub, hSpecDir), 0.0), 140.0);
            float lowCaust  = fastSpec(max(dot(nBub, hBounceDir), 0.0), 18.0) * smoothstep(0.25, 0.85, 1.0 - nz);
            float depthFade = fastExpNeg(tZ * 1.00);
            float yEnv = smoothstep(Y_PEM_LO + 0.02, Y_PEM_LO + 0.11, pxy.y) * smoothDown(Y_PEM_HI - 0.10, Y_PEM_HI - 0.02, pxy.y);

            vec3 coreDark = mix(vec3(0.004, 0.036, 0.056), vec3(0.010, 0.095, 0.120), cellWave) * (0.58 + 0.42 * nz);
            vec3 rimTint  = mix(vec3(0.20, 0.82, 0.94), vec3(0.44, 0.98, 0.90), cellWave);
            vec3 sphereCol = coreDark
                           + rimTint * (rimSmooth * (0.52 + 0.48 * keySide) * (0.78 + 0.56 * cellWave) + lowCaust * 0.28)
                           + vec3(0.98, 1.00, 1.00) * (glint * (1.28 + 0.56 * cellWave));

            // Depth-sorted opaque-core occlusion so front bubbles cleanly occlude rear bubbles (zero Venn-diagram rings!)
            float occAlpha = inBub * yEnv * mix(0.72, 0.95, depthFade);
            interior = mix(interior, sphereCol, clamp(occAlpha, 0.0, 0.95));
          }
        }
      }
    }
  }

  // Subtle translucent top-pane electrochemical wave glow visible through the top (+Y) quartz glass!
  if (nEnterGeom.y > 0.5) {
    float topWave = evalElectroWave(pEnter.x, tNorm);
    interior += vec3(0.05, 0.52, 0.58) * (topWave * 0.42);
  }

  // 3. Sharp Angled Studio Softbox Fresnel Glass Reflection Streaks Across Front (+Z) & Top (+Y) Quartz Cutaway Panes!
  vec3 R = reflect(rd, N);
  vec3 env = sampleCleanroomEnv(R, sweepX, sweepZ);
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float fres = 0.07 + 0.88 * pow4(1.0 - ndv);

  // Crisp slanted architectural glass reflection streak sweeping smoothly across all 4 cutaway panes (1x/loop!)
  float streakCoord = (abs(nEnterGeom.z) > 0.5)
    ? (pEnter.x * 0.56 + pEnter.y * 0.62 - sweepX * 0.95)
    : (pEnter.x * 0.60 + pEnter.z * 0.54 - sweepX * 0.95);
  float streak1 = smoothstep(0.095, 0.022, abs(streakCoord + 0.14)) * 0.62;
  float streak2 = smoothstep(0.042, 0.010, abs(streakCoord - 0.16)) * 0.44;
  float glassStreak = (streak1 + streak2) * (0.28 + 0.72 * fres);

  float specK = fastSpec(max(dot(N, hSpecDir), 0.0), 156.0);
  float specR = fastSpec(max(dot(N, normalize(L_RIM + V)), 0.0), 96.0);

  // Crisp thin dark EPDM elastomer gasket clamp contact AO tightly framing every quartz pane perimeter!
  float gasketClampAO = 1.0 - 0.72 * smoothDown(0.0, 0.020, minEdge);
  vec3 glassCol = mix(interior * gasketClampAO, env * vec3(0.90, 0.97, 1.00), clamp(fres * 0.64, 0.08, 0.74));
  // Directional studio catchlight on top/left glass chamfer ONLY (zero uniform outline!)
  float dirChamf = max(dot(N, L_KEY), 0.0) * edgeMask;
  glassCol += vec3(0.92, 0.98, 1.00) * (specK * 0.62 + specR * 0.28 + glassStreak * 0.58 + dirChamf * 0.26);
  // Crisp negative-fill Fresnel rim contrast against bright studio alabaster
  glassCol *= mix(1.0, 0.76, smoothstep(0.70, 0.96, 1.0 - ndv) * (1.0 - edgeMask));
  return glassCol;
}

// Single-Dispatch Physically-Based Hardware Surface Shading (ZERO flat uniform white CAD strokes!)
vec3 shadeHardware(
  vec3 rd, vec3 p, vec3 nHit, vec3 bMin, vec3 bMax, int mat, int subId,
  float sweepX, float sweepZ, float pxWorld
) {
  if (mat == MAT_PEM) {
    return shadePemMembrane(rd, p, nHit, bMin, bMax, subId, uPhase, sweepX, sweepZ, pxWorld);
  }

  if (mat == MAT_PORT_BORE) {
    float depth = clamp(bMin.x, 0.0, 0.25);
    float rNorm = clamp(bMax.x / max(bMax.y, 1e-4), 0.0, 1.0);
    vec3 tint = mix(vec3(0.02, 0.26, 0.18), vec3(0.03, 0.16, 0.36), bMax.z);
    float lip = smoothstep(0.76, 0.98, rNorm);
    vec2 outD = normalize(p.yz - bMin.yz + vec2(1e-5));
    float lipLit = max(dot(vec3(0.0, -outD.x, -outD.y), L_KEY), 0.0);
    return vec3(0.006, 0.009, 0.014) + tint * ((0.16 + 0.32 * lip * lipLit) * fastExpNeg(depth * 4.5))
         + vec3(0.42, 0.54, 0.66) * (lip * lipLit * 0.38);
  }

  vec3 V = -rd;
  vec3 N = nHit;
  float edgeMask = 0.0;
  vec3 tDark = vec3(0.04), tMid = vec3(0.28), tHi = vec3(1.18);
  float bScale = 540.0, anisoDir = 0.8, envMix = 0.58, grainAmp = 0.15;
  float aoMul = 1.0;
  vec3 emitAdd = vec3(0.0);

  if (mat == MAT_FOOT) {
    N = applyBoxChamfer(p, nHit, bMin, bMax, 0.014, 0.82, edgeMask);
    tDark = vec3(0.010, 0.014, 0.020); tMid = vec3(0.064, 0.078, 0.100); tHi = vec3(0.66, 0.74, 0.86);
    bScale = 480.0; anisoDir = 0.4; envMix = 0.46; grainAmp = 0.14;
    aoMul *= (1.0 - 0.68 * smoothDown(0.0, 0.024, p.y)) * (1.0 - 0.56 * smoothDown(0.0, 0.024, 0.088 - p.y));
  } else if (mat == MAT_ENDPLATE) {
    // True CNC Machined Brushed Satin Titanium-Stainless Billet Block (clean directional recessed bevels, zero CAD strokes!)
    N = applyBoxChamfer(p, nHit, bMin, bMax, 0.016, 0.88, edgeMask);
    tDark = vec3(0.042, 0.056, 0.076); tMid = vec3(0.295, 0.342, 0.408); tHi = vec3(1.24, 1.28, 1.34);
    bScale = 640.0; anisoDir = 1.0; envMix = 0.64; grainAmp = 0.14;
    aoMul *= (1.0 - 0.58 * smoothDown(0.0, 0.028, p.y - 0.088));

    if (nHit.x < -0.5) {
      // Clean monolithic recessed billet CNC pocket centered cleanly around the 4 raised Swagelok manifold ports!
      vec2 pFace = p.yz - vec2(0.720, 0.0);
      vec2 pktHalf = vec2(0.415, 0.405);
      float dPkt = sdBox2D(pFace, pktHalf);
      float bevW = 0.014 + pxWorld;
      float onBev = smoothDown(0.0, bevW, abs(dPkt));
      if (onBev > 0.01) {
        vec2 g2 = gradBox2D(pFace, pktHalf);
        N = normalize(N + vec3(0.0, -g2.x, -g2.y) * (onBev * 0.72));
      }
      float inPkt = smoothDown(0.0, 0.008 + pxWorld, dPkt);
      float topInnerSh = inPkt * smoothDown(0.0, 0.036, pktHalf.x - pFace.x);
      float backInnerSh = inPkt * smoothDown(0.0, 0.032, pktHalf.y + pFace.y);
      aoMul *= mix(1.0, 0.90, inPkt) * (1.0 - 0.34 * max(topInnerSh, backInnerSh));

      // Deep crevice AO + directional cast shadow under all 4 corner tie-rod washers & 4 centered port hex flanges!
      vec2 rFace = p.yz - vec2(0.695, 0.0);
      vec2 rSym = abs(rFace) - vec2(0.520, 0.560);
      aoMul *= (1.0 - 0.78 * fastExpNeg(max(length(rSym) - 0.084, 0.0) * 44.0));
      vec2 rSh = abs(rFace - vec2(-0.042, 0.024)) - vec2(0.520, 0.560);
      aoMul *= (1.0 - 0.34 * smoothDown(0.068, 0.115, length(rSh)));

      vec2 pPortFace = p.yz - vec2(0.745, 0.0);
      vec2 pSym = abs(pPortFace) - vec2(0.180, 0.195);
      aoMul *= (1.0 - 0.80 * fastExpNeg(max(length(pSym) - 0.092, 0.0) * 42.0));
      vec2 pSh = abs(pPortFace - vec2(-0.070, 0.040)) - vec2(0.180, 0.195);
      aoMul *= (1.0 - 0.42 * smoothDown(0.066, 0.135, length(pSh)));
    } else if (abs(nHit.z) > 0.5) {
      // Physically-lit recessed CNC weight-relief side pocket (real directional 3D bevel normal, ZERO uniform white outline!)
      vec2 pSide = vec2(p.x - (subId == 0 ? -1.20 : 1.20), p.y - 0.70);
      vec2 flHalf = vec2(0.066, 0.335);
      float dFlute = sdBox2D(pSide, flHalf);
      float bevW = 0.013 + pxWorld;
      float onBev = smoothDown(0.0, bevW, abs(dFlute));
      if (onBev > 0.01) {
        vec2 g2 = gradBox2D(pSide, flHalf);
        N = normalize(N + vec3(-g2.x, -g2.y, 0.0) * (onBev * 0.76));
      }
      float inFl = smoothDown(0.0, 0.008 + pxWorld, dFlute);
      float topSh = inFl * smoothDown(0.0, 0.030, flHalf.y - pSide.y);
      float leftSh = inFl * smoothDown(0.0, 0.022, flHalf.x + pSide.x);
      aoMul *= mix(1.0, 0.84, inFl) * (1.0 - 0.40 * max(topSh, leftSh));
    }
  } else if (mat == MAT_BIPOLAR) {
    // Precision CNC Brushed Titanium Bipolar Plate (directional recessed indicator slot & machined counterbore dowels!)
    N = applyBoxChamfer(p, nHit, bMin, bMax, 0.011, 0.88, edgeMask);
    tDark = vec3(0.040, 0.054, 0.074); tMid = vec3(0.280, 0.328, 0.392); tHi = vec3(1.20, 1.24, 1.30);
    bScale = 640.0; anisoDir = -0.5; envMix = 0.62; grainAmp = 0.14;
    aoMul *= (1.0 - 0.56 * smoothDown(0.0, 0.016, min(p.x - bMin.x, bMax.x - p.x)));

    if (nHit.z > 0.5) {
      float xMid = 0.5 * (bMin.x + bMax.x);
      float dx = p.x - xMid;
      float dy = p.y - 0.69;
      float aa = max(pxWorld * 1.1, 0.0011);

      // Clean physically beveled recessed sight-glass status channel (ZERO white CAD border!)
      vec2 slotHalf = vec2(0.020, 0.320);
      float dSlot = sdBox2D(vec2(dx, dy), slotHalf);
      float bevS = smoothDown(0.0, 0.008 + aa, abs(dSlot));
      if (bevS > 0.01) {
        vec2 gS = gradBox2D(vec2(dx, dy), slotHalf);
        N = normalize(N + vec3(-gS.x, -gS.y, 0.0) * (bevS * 0.78));
      }
      float inSlot = smoothDown(-0.001, 0.003 + aa, dSlot);
      float dBridges = min(abs(dy), abs(abs(dy) - 0.162));
      float isBridge = smoothDown(0.013, 0.017 + aa, dBridges) * inSlot;
      float openRecess = inSlot * (1.0 - isBridge);
      if (inSlot > 0.01) {
        float bBev = smoothDown(0.0, 0.006 + aa, abs(dBridges - 0.015));
        N = normalize(N + vec3(0.0, sign(dy) * bBev * 0.55, 0.0));
      }
      aoMul *= mix(1.0, 0.12, openRecess);

      // High-contrast synchronized electrochemical sight-glass indicator (tracks 1x wave + 3x upward flow!)
      float bpWave = evalElectroWave(xMid, uPhase / TAU);
      float flowWave = abs(fract((p.y * 1.75 + float(subId) * 0.27) - 3.0 * (uPhase / TAU) + 0.5) - 0.5);
      float sightGlow = openRecess * smoothDown(0.009, 0.015 + aa, abs(dx)) * (0.14 + 0.86 * fastGauss(flowWave * flowWave * 30.0)) * (0.28 + 1.05 * bpWave);
      emitAdd += mix(vec3(0.04, 0.72, 0.82), vec3(0.10, 0.96, 0.78), bpWave) * sightGlow;

      // Physically-lit recessed machined titanium dowel counterbores (directional bevel normal, ZERO white cartoon circle!)
      vec2 pPin = vec2(dx, abs(dy) - 0.395);
      float dPin = length(pPin);
      float rPin = 0.016;
      float pinBev = smoothDown(0.0, 0.006 + aa, abs(dPin - rPin));
      if (pinBev > 0.01) {
        vec2 gP = pPin / max(dPin, 1e-5);
        N = normalize(N + vec3(-gP.x, -gP.y * sign(dy), 0.0) * (pinBev * 0.80));
      }
      float inPin = smoothDown(rPin - aa, rPin + aa, dPin);
      // Realistic directional dark hole interior (darker upper-left wall, subtle bounce on lower-right inner bore!)
      float innerShade = mix(0.05, 0.22, clamp(dot(pPin / max(rPin, 1e-4), vec2(0.55, -0.75 * sign(dy))) * 0.5 + 0.5, 0.0, 1.0));
      aoMul *= mix(1.0, innerShade, inPin);
    } else if (nHit.y > 0.5) {
      float notchLine = smoothDown(0.002, 0.006 + pxWorld, abs(abs(p.z) - 0.12)) * smoothDown(0.01, 0.02, abs(p.x - 0.5 * (bMin.x + bMax.x)) - 0.026);
      aoMul *= mix(1.0, 0.34, notchLine);
    }
  } else if (mat == MAT_GASKET || mat == MAT_INSUL) {
    // Rich Matte-Satin Black EPDM Elastomer Seals & Busbar Insulator Collars (crisp architectural clamping contrast!)
    N = applyBoxChamfer(p, nHit, bMin, bMax, 0.007, 0.84, edgeMask);
    tDark = vec3(0.004, 0.006, 0.009); tMid = vec3(0.020, 0.025, 0.032); tHi = vec3(0.36, 0.42, 0.52);
    bScale = 380.0; anisoDir = 0.2; envMix = 0.26; grainAmp = 0.07;
  } else if (mat == MAT_TIEROD) {
    // Brushed Stainless-Steel Compression Tie-Rods (high-contrast cylindrical softbox sheen + fine threads!)
    tDark = vec3(0.032, 0.044, 0.062); tMid = vec3(0.28, 0.33, 0.40); tHi = vec3(1.28, 1.32, 1.38);
    bScale = 660.0; anisoDir = 0.0; envMix = 0.72; grainAmp = 0.14;
    float ax = abs(p.x);
    if (ax > 1.445 && abs(nHit.x) < 0.5) {
      float thWave = sin(p.x * (TAU / 0.016));
      float thFade = smoothstep(1.445, 1.458, ax) * smoothDown(1.505, 1.515, ax) * smoothDown(0.005, 0.013, pxWorld);
      N = normalize(nHit + vec3(thWave * 0.36 * thFade, 0.0, 0.0));
      aoMul *= mix(1.0, 0.58 + 0.42 * thWave, thFade * 0.72);
    }
    aoMul *= (1.0 - 0.64 * smoothDown(0.0, 0.028, abs(ax - X_END_IN))) * (1.0 - 0.70 * smoothDown(0.0, 0.022, abs(ax - 1.452)));
  } else if (mat == MAT_HEXNUT || mat == MAT_PORT_STEEL) {
    // Machined Stainless 3D Hex Flange Nuts, Washers & Port Collars (real directional 45-deg edge normal — ZERO white outline!)
    tDark = vec3(0.038, 0.050, 0.068); tMid = vec3(0.29, 0.34, 0.41); tHi = vec3(1.26, 1.30, 1.36);
    bScale = 600.0; anisoDir = 0.5; envMix = 0.68; grainAmp = 0.14;
    float dXLo = abs(p.x - bMin.x);
    float dXHi = abs(bMax.x - p.x);
    float dCap = min(dXLo, dXHi);
    float capBev = smoothDown(0.0, 0.011, dCap);
    if (capBev > 0.01) {
      vec2 radDir = normalize(p.yz - bMin.yz + vec2(1e-5));
      float xSgn = (dXLo < dXHi) ? -1.0 : 1.0;
      vec3 bevTarget = (abs(nHit.x) > 0.5) ? vec3(0.0, radDir.x, radDir.y) : vec3(xSgn, 0.0, 0.0);
      N = normalize(N + bevTarget * (capBev * 0.68));
    }
    // Deep crevice AO where nut meets washer & collar meets endplate
    aoMul *= (1.0 - 0.56 * smoothDown(0.0, 0.012, dXHi));
    if (mat == MAT_PORT_STEEL && subId >= 10 && nHit.x < -0.5) {
      vec2 relN = p.yz - bMin.yz;
      float rN = length(relN);
      float outerChamf = smoothstep(0.052, 0.067, rN);
      float innerChamf = smoothDown(0.044, 0.051, rN);
      vec2 rDir = relN / max(rN, 1e-5);
      N = normalize(N + vec3(0.0, rDir.x, rDir.y) * ((outerChamf - innerChamf) * 0.62));
    }
  } else if (mat == MAT_PORT_BLUE || mat == MAT_PORT_GREEN) {
    bool isBlue = (mat == MAT_PORT_BLUE);
    tDark = isBlue ? vec3(0.004, 0.026, 0.112) : vec3(0.003, 0.042, 0.028);
    tMid  = isBlue ? vec3(0.022, 0.148, 0.460) : vec3(0.014, 0.240, 0.168);
    tHi   = isBlue ? vec3(0.42, 0.84, 1.36)    : vec3(0.36, 1.14, 0.78);
    bScale = 560.0; anisoDir = 0.2; envMix = 0.60; grainAmp = 0.14;
    if (abs(nHit.x) < 0.5) {
      float gx1 = p.x + 1.462;
      float gx2 = p.x + 1.508;
      float gx  = (abs(gx1) < abs(gx2)) ? gx1 : gx2;
      float dGr = abs(gx);
      float inGr = smoothDown(0.004, 0.009 + pxWorld, dGr);
      float lipSlope = sign(gx) * smoothDown(0.0, 0.007 + pxWorld, abs(dGr - 0.008));
      N = normalize(N + vec3(lipSlope * 0.66, 0.0, 0.0));
      aoMul *= mix(1.0, 0.14, inGr);
    }
    aoMul *= (1.0 - 0.78 * smoothDown(0.0, 0.013, abs(p.x + 1.420)));
  } else if (mat == MAT_BUS_CU || mat == MAT_BUS_NI) {
    // Burnished Copper-Bronze Anode & Satin Platinum-Nickel Cathode Power Collector Busbars (directional bevels only!)
    bool isCu = (mat == MAT_BUS_CU);
    N = applyBoxChamfer(p, nHit, bMin, bMax, 0.011, 0.88, edgeMask);
    tDark = isCu ? vec3(0.032, 0.007, 0.001) : vec3(0.052, 0.064, 0.082);
    tMid  = isCu ? vec3(0.30, 0.104, 0.024)  : vec3(0.34, 0.39, 0.45);
    tHi   = isCu ? vec3(1.28, 0.76, 0.36)    : vec3(1.26, 1.30, 1.36);
    bScale = isCu ? 540.0 : 580.0; anisoDir = 0.6; envMix = isCu ? 0.64 : 0.66; grainAmp = 0.15;
    if (nHit.y > 0.5) {
      vec2 pHole = p.xz - vec2(isCu ? -0.940 : 0.940, 0.0);
      float dHole = length(pHole);
      float hBev = smoothDown(0.0, 0.006 + pxWorld, abs(dHole - 0.024));
      if (hBev > 0.01) {
        vec2 gH = pHole / max(dHole, 1e-5);
        N = normalize(N + vec3(-gH.x, 0.0, -gH.y) * (hBev * 0.78));
      }
      aoMul *= mix(1.0, 0.10, smoothDown(0.022, 0.025 + pxWorld, dHole));
    }
    aoMul *= (1.0 - 0.66 * smoothDown(0.0, 0.018, p.y - 1.196));
  }

  return evalBrushedAlloy(p, N, V, rd, tDark, tMid, tHi, pxWorld, sweepX, sweepZ, bScale, anisoDir, envMix, grainAmp) * aoMul + emitAdd;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = px / uRes;

  // Tight 6-Plane Convex Hull Early-Return (~65% bright copy-space returns in ~15 ALU ops; shifted ~3% left for extra right margin!)
  bool inHull = (
    uv.x > 0.255 && uv.x < 0.925 &&
    uv.y > 0.050 && uv.y < 0.800 &&
    uv.y < 0.555 + 0.365 * uv.x &&
    uv.y > 0.240 * uv.x - 0.125 &&
    uv.y > 0.565 - 1.480 * uv.x
  );
  if (!inHull) {
    fragColor = vec4(daylightShoulder(sampleAlabasterBackdrop(uv), px), 1.0);
    return;
  }

  // Smooth Closed-Loop +-1.20 deg Camera Micro-Parallax (Exact 1x uPhase loop, SSIM == 1.0!)
  // Shifted ~3% left (target.x = -0.49, CAM_D = 7.18) for extra right-side breathing margin & >=50% spotless upper-left copy-space!
  float yaw   = -0.506145 + 0.020944 * sin(uPhase);
  float pitch =  0.357792 + 0.006109 * cos(uPhase);
  const float CAM_D = 7.18;
  vec3 target = vec3(-0.49, 0.79, -0.14);
  vec3 ro     = target + CAM_D * vec3(sin(yaw) * cos(pitch), sin(pitch), cos(yaw) * cos(pitch));

  vec3 camFwd   = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp    = cross(camRight, camFwd);
  vec2 ndc = (uv - 0.5) * 2.0;
  vec3 rd = normalize(camFwd * FOCAL + camRight * (ndc.x * (uRes.x / uRes.y)) + camUp * ndc.y);
  vec3 invD = 1.0 / mix(rd, vec3(1e-6), step(abs(rd), vec3(1e-6)));

  float sweepX = -1.05 * cos(uPhase);
  float sweepZ =  0.54 * sin(uPhase);

  // Single-Dispatch Primary Ray + Exact Behind-Material O(1) Analytical Silhouette AA (ZERO 1px white fringe on hardware!)
  float pxRef = (CAM_D / FOCAL) * (2.0 / max(uRes.y, 1.0));
  float tHit, tExit, rodCov, rodT;
  vec3 nHit, bMin, bMax, rodN;
  int subId, behindMat;
  int mat = tracePemStack(ro, rd, invD, pxRef, tHit, tExit, nHit, bMin, bMax, subId, behindMat, rodCov, rodT, rodN);

  float tFloor = 1e9;
  bool hitFloor = false;
  if (rd.y < -0.004) {
    float tf = -ro.y / rd.y;
    if (tf > 0.0 && tf < 36.0) { tFloor = tf; hitFloor = true; }
  }

  vec3 col;
  if (mat == MAT_NONE || (hitFloor && tFloor < tHit)) {
    vec3 bgCol = sampleAlabasterBackdrop(uv);
    col = hitFloor ? shadeAlabasterBench(bgCol, (ro + rd * tFloor).xz, uPhase) : bgCol;
  } else {
    float pxWorld = (tHit / FOCAL) * (2.0 / max(uRes.y, 1.0));
    float cov = smoothstep(0.0, pxWorld * 2.5, tExit - tHit);
    vec3 hwCol = shadeHardware(rd, ro + rd * tHit, nHit, bMin, bMax, mat, subId, sweepX, sweepZ, pxWorld);
    if (cov < 0.995) {
      if (behindMat == MAT_NONE) {
        // Genuine outer silhouette against studio alabaster / bench shadow -> silky-smooth outer edge!
        vec3 bgCol = sampleAlabasterBackdrop(uv);
        vec3 stageCol = hitFloor ? shadeAlabasterBench(bgCol, (ro + rd * tFloor).xz, uPhase) : bgCol;
        col = mix(stageCol, hwCol, cov);
      } else {
        // Foreground hardware over metal/shadow/EPDM/PEM -> NEVER blend with white studio background!
        // Composite cleanly against the exact shadowed behind-material tone (zero 1px white fringe!)
        vec3 behindCol = vec3(0.055, 0.070, 0.092); // shadowed brushed titanium endplate / nut crevice
        if (behindMat == MAT_GASKET || behindMat == MAT_INSUL || behindMat == MAT_FOOT) {
          behindCol = vec3(0.012, 0.016, 0.022);    // deep dark EPDM elastomer / gunmetal foot
        } else if (behindMat == MAT_PEM) {
          behindCol = vec3(0.016, 0.095, 0.125);    // deep emerald-sapphire quartz chamber
        } else if (behindMat == MAT_BIPOLAR || behindMat == MAT_HEXNUT || behindMat == MAT_PORT_STEEL || behindMat == MAT_BUS_NI) {
          behindCol = vec3(0.115, 0.142, 0.178);    // satin brushed stainless / bipolar titanium / nickel busbar
        } else if (behindMat == MAT_BUS_CU) {
          behindCol = vec3(0.24, 0.088, 0.024);     // burnished copper-bronze anode busbar
        } else if (behindMat == MAT_PORT_BLUE) {
          behindCol = vec3(0.018, 0.105, 0.300);
        } else if (behindMat == MAT_PORT_GREEN) {
          behindCol = vec3(0.012, 0.155, 0.112);
        }
        col = mix(behindCol, hwCol, cov);
      }
    } else {
      col = hwCol;
    }
  }

  // O(1) Analytical 2-Layer Foreground Tie-Rod Rim Composite (4-op chrome edge — zero duplicate LLVM inlining!)
  if (rodCov > 0.01 && rodT < tHit) {
    float rNdL = max(dot(rodN, L_KEY), 0.0);
    float rSp  = fastSpec(max(dot(rodN, normalize(L_KEY - rd)), 0.0), 96.0);
    float rRim = max(dot(rodN, L_RIM), 0.0);
    vec3 rodCol = mix(vec3(0.06, 0.08, 0.11), vec3(0.56, 0.62, 0.70), clamp(0.24 + 0.62 * rNdL + 0.24 * rRim, 0.0, 1.0))
                + vec3(1.18, 1.22, 1.28) * (rSp * 0.68);
    col = mix(col, rodCol, rodCov);
  }

  fragColor = vec4(daylightShoulder(col, px), 1.0);
}
`);
