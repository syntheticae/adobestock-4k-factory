// Scene n50_03 (NonAI_050_drop2 — Concept c50_03, BRAND-NEW V11 Seed — Draft 2 Seed Calibration):
// Bright Clinical 3D Laboratory Centrifuge Rotor Assay Tubes 4K
// 16:9 Widescreen (3840x2160) | 240f @ 24fps (10.0s) | Light Mode | pbr_loop (SSIM == 1.0)
// Archetype: arch_centrifuge_rotor_assay_3d (NEW_V11_SEED)
// Genre: science_medical (Category 16) | Lighting Grammar: L11_EDITORIAL_DAYLIGHT
// Pure O(1) Zero-Trig Analytic 3D Precision CNC Brushed Silver-Titanium Fixed-Angle Rotor +
//   Dark Anodized-Graphite Fluted Locking Dome & Recessed Brushed-Steel Hex Socket +
//   6 Tilted 32-deg Recessed Bore Cavities + 6 Thick-Walled Borosilicate Assay Tubes
//   with Stratified Beer-Lambert Fluid Layers (Crystal Serum Supernatant + Frosted Quartz
//   Separator Barrier + 3-Channel Jewel Separated Sample Bands [Sapphire-Cobalt,
//   Emerald-Jade, Warm Amber-Coral]) + Concave Quartic Capillary Meniscus + Grounded
//   Directional Bench Shadow & Transmitted Refractive Caustics.
// Exact Z2 180-deg Unidirectional Kinematics: rotAngle = uPhase * 0.5 ->
//   f0=0deg, f60=45deg, f120=90deg (30deg offset from every f0 slot!), f180=135deg, f240=180deg (BIT-EXACT SSIM==1.0!).

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n50_03',
  conceptId: 'c50_03',
  slug: 'bright_clinical_3d_centrifuge_rotor_assay',
  title: 'Bright clinical 3D laboratory centrifuge rotor assay tubes 4K',
  filename: 'n50_03_bright_clinical_3d_centrifuge_rotor_assay_4k.mp4',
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
  genre: 'science_medical',
  category: 16,
  archetype: 'arch_centrifuge_rotor_assay_3d',
  archetypeUsed: 'arch_centrifuge_rotor_assay_3d',
  lightingGrammar: 'L11_EDITORIAL_DAYLIGHT',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
const vec2 RGSS4[4] = vec2[](
  vec2(-0.375, -0.125),
  vec2( 0.125, -0.375),
  vec2( 0.375,  0.125),
  vec2(-0.125,  0.375)
);

// 100mm Macro Pharmaceutical Studio Camera & Exact Precision CNC Rotor Geometry (Y up, bench y = 0)
const float FOCAL        = 4.28;

// Fixed-Angle CNC Rotor Body Dimensions
const float Y_FOOT_TOP   = 0.065;  // Lower chamfered foot undercut (crisp bench shadow reveal)
const float Y_BEVEL_BOT  = 0.560;  // Bottom of 45-deg upper perimeter specular chamfer
const float Y_DECK       = 0.680;  // Main CNC brushed silver-titanium upper rotor deck
const float R_FOOT       = 1.485;
const float R_SKIRT_BOT  = 1.600;
const float R_SKIRT_TOP  = 1.500;
const float R_DECK_OUT   = 1.380;  // Exact 45-deg chamfer from (1.500, 0.560) to (1.380, 0.680)

// Central Dark Anodized-Graphite Locking Dome & Recessed Brushed-Steel Hex Socket
const float R_HUB_SEAT   = 0.440;  // Silver machined deck seating flange
const float R_HUB_COLLAR = 0.365;  // Fluted dark anodized-graphite grip collar (18 flutes)
const float R_HUB_TOP    = 0.305;  // Top of 45-deg anodized cap bevel
const float Y_HUB_SEAT   = 0.704;
const float Y_HUB_BEV0   = 0.822;
const float Y_HUB_TOP    = 0.882;
const float HEX_APOTHEM  = 0.114;  // Precision recessed 6-sided hex socket apothem
const float Y_HEX_BOT    = 0.775;

// 6 Symmetric 32-deg Tilted Recessed Bores & Protruding Thick-Walled Borosilicate Assay Tubes
const float SIN_TILT     = 0.52991926; // sin(32 deg)
const float COS_TILT     = 0.84804810; // cos(32 deg)
const float R_BORE_RING  = 0.995;      // Radial center of 6 bores on Y_DECK
const float R_BORE       = 0.180;      // Precision machined cylindrical bore radius
const float R_TUBE_OUT   = 0.156;      // Borosilicate glass outer radius (0.024 bore clearance gap!)
const float R_TUBE_IN    = 0.132;      // Borosilicate glass inner radius (0.024 thick optical glass wall!)
const float S_GLASS_TOP  = 0.738;      // Exposed borosilicate glass neck height along tube axis above deck
const float S_CAP_TOP    = 0.906;      // Top of precision brushed-titanium & O-ring diagnostic cap
const float R_CAP        = 0.168;      // Knurled diagnostic cap outer radius
const float R_CAP_CROWN  = 0.138;      // Chamfered top crown radius

// Gravity-Horizontal Stratified Assay Fluid Levels (world Y — identical across all 6 tubes!)
const float Y_SERUM      = 1.138;      // Calm flat center of crystal serum supernatant
const float MEN_CLIMB    = 0.025;      // Quartic concave capillary meniscus climb along inner borosilicate wall
const float Y_SEP_HI     = 0.968;      // Top of thin translucent quartz separator barrier gel
const float Y_SEP_LO     = 0.946;      // Bottom of separator barrier -> rich jewel separated sample layer below!

// Clean Clinical Studio Daylight Rig (L11_EDITORIAL_DAYLIGHT — upper-left-rear softbox, ZERO gobo shadows!)
const vec3 L_KEY  = normalize(vec3(-0.56, 0.72, -0.41));
const vec3 L_FILL = normalize(vec3( 0.52, 0.74,  0.42));
const vec3 L_RIM  = normalize(vec3( 0.18, 0.56, -0.81));

// Material IDs for Opaque Rotor Trace
const int MAT_NONE       = 0;
const int MAT_ROTOR_DECK = 1;
const int MAT_ROTOR_BEV  = 2;
const int MAT_ROTOR_SKRT = 3;
const int MAT_ROTOR_FOOT = 4;
const int MAT_HUB_SEAT   = 5;
const int MAT_HUB_GRIP   = 6;
const int MAT_HUB_BEV    = 7;
const int MAT_HUB_TOP    = 8;
const int MAT_HEX_WALL   = 9;
const int MAT_HEX_BOT    = 10;
const int MAT_BORE_WALL  = 11;

float smoothDown(float lo, float hi, float x) {
  return 1.0 - smoothstep(lo, hi, x);
}

float pow4(float x) {
  float x2 = x * x;
  return x2 * x2;
}

// Fast 3-multiply Blinn-Phong specular (zero log2/exp2 -> blazing AVX2 on CPU SwiftShader)
float fastSpec(float ndh, float k) {
  float s = max(1.0 - (1.0 - ndh) * (k * 0.125), 0.0);
  s *= s; s *= s; return s * s;
}

// Fast Exact-Curve Studio Daylight Soft Shoulder (0% clip252, spotless #F4F7FA white, CAMBI == 0)
vec3 fastPow04545(vec3 x) {
  vec3 c = max(x, vec3(1e-5));
  vec3 s = sqrt(c);
  vec3 q = sqrt(s);
  vec3 omq = 1.0 - q;
  return s * (1.0 + omq * (0.182 + 0.135 * omq));
}

vec3 daylightShoulder(vec3 linCol, vec2 px) {
  float lum = dot(linCol, vec3(0.2126, 0.7152, 0.0722));
  float mappedLum = lum;
  if (lum > 0.86) {
    float t = (lum - 0.86) / 0.20;
    float e2 = exp(-2.0 * t);
    mappedLum = 0.86 + 0.106 * ((1.0 - e2) / (1.0 + e2));
  }
  vec3 mapped = linCol * (mappedLum / max(lum, 1e-5));
  vec3 srgb = fastPow04545(mapped);
  float peak = max(srgb.r, max(srgb.g, srgb.b));
  if (peak > 0.958) {
    float t = (peak - 0.958) / 0.058;
    float e2 = exp(-2.0 * t);
    srgb *= (0.958 + 0.020 * ((1.0 - e2) / (1.0 + e2))) / peak;
  }
  float n1 = hash12(px + vec2(19.37, 61.43));
  float n2 = hash12(px + vec2(83.11, 27.91));
  return clamp(srgb + vec3((n1 - n2) * (1.22 / 255.0)), vec3(0.0), vec3(0.978));
}

// High-Contrast Octane / Leica Product-Macro Studio IBL (Sharp Softbox Diffuser Strips + Crisp Negative-Fill Flags!)
// Delivers unmistakable dark-to-chrome surgical titanium metallic roll & razor-sharp longitudinal borosilicate reflection ribs!
vec3 sampleStudioEnv(vec3 d, bool isGlass) {
  float yUp = clamp(d.y * 0.72 + 0.30, 0.0, 1.0);
  vec3 env = mix(vec3(0.56, 0.63, 0.72), vec3(0.92, 0.96, 1.00), yUp);

  // High-contrast surgical-steel studio horizon dark-band -> unmistakable CNC machined titanium roll!
  float h1 = (d.y - 0.06) * 5.2;
  float horBand = 1.0 / (1.0 + h1 * h1 * (1.0 + 0.65 * h1 * h1));
  env = mix(env, vec3(0.065, 0.095, 0.145), horBand * (isGlass ? 0.78 : 0.86));

  // Secondary oblique upper-right negative-fill studio baffle -> carves high-contrast metallic reflection bands across deck/bevel!
  float b1x = (d.x - 0.36) * 3.4;
  float b1y = (d.y - 0.38) * 4.2;
  float b1z = (d.z + 0.30) * 2.4;
  float upperNeg = 1.0 / (1.0 + b1x * b1x + b1y * b1y + b1z * b1z);
  env = mix(env, vec3(0.11, 0.15, 0.21), upperNeg * (isGlass ? 0.56 : 0.66));

  // Twin studio black negative-fill flags (left & right studio walls) -> crisp cylindrical metal & dark TIR glass walls!
  float nl = (d.x + 0.82) * 3.6;
  float nr = (d.x - 0.84) * 4.0;
  float ny = (d.y - 0.04) * 2.0;
  float negL = 1.0 / (1.0 + nl * nl + ny * ny);
  float negR = 1.0 / (1.0 + nr * nr + ny * ny);
  float negStr = isGlass ? 0.88 : 0.78;
  env *= (1.0 - negStr * negL - (negStr * 0.84) * negR);

  // Overhead primary clinical softbox dome (clean crisp studio falloff)
  float bx = (d.x + 0.26) * 2.9;
  float bz = (d.z + 0.18) * 2.9;
  float mainBox = smoothstep(0.48, 0.82, d.y) / (1.0 + (bx * bx + bz * bz) * 2.2);

  // Razor-sharp left-front vertical strip softbox -> crisp narrow Octane specular rib down glass tubes & titanium skirt!
  float s1x = (d.x + 0.56) * (isGlass ? 16.5 : 7.8);
  float s1z = (d.z + 0.34) * (isGlass ?  6.5 : 3.6);
  float stripL = smoothstep(-0.08, 0.26, d.y) * smoothDown(0.76, 0.92, d.y) / (1.0 + s1x * s1x + s1z * s1z);

  // Crisp right-rear counter rim diffuser strip -> gleams along rear titanium bevels & counter-edge of glass tubes!
  float s2x = (d.x - 0.60) * (isGlass ? 15.0 : 7.2);
  float s2z = (d.z - 0.24) * (isGlass ?  6.0 : 3.4);
  float stripR = smoothstep(-0.06, 0.30, d.y) * smoothDown(0.78, 0.94, d.y) / (1.0 + s2x * s2x + s2z * s2z);

  env += vec3(2.15, 2.22, 2.30) * mainBox
       + vec3(2.75, 2.82, 2.90) * stripL
       + vec3(1.92, 1.98, 2.06) * stripR;
  return max(env, vec3(0.02));
}

// 3-Fold Optical Pharmaceutical Reagent Palette (deep rich Beer-Lambert clinical hues, ZERO neon washout!)
// class 0 (slots 0, 3): Deep Pharmaceutical Sapphire-Cobalt
// class 1 (slots 1, 4): Deep Clinical Bio-Emerald / Surgical Jade
// class 2 (slots 2, 5): Deep Clinical Amber-Ruby / Warm Carnelian
vec3 getChannelSigma(int cls) {
  if (cls == 0) return vec3(19.8, 6.20, 0.42);  // Deep Clinical Sapphire-Cobalt
  if (cls == 1) return vec3(19.2, 1.95, 7.20);  // Deep Surgical Bio-Emerald (zero neon lime!)
  return               vec3(0.55, 7.80, 21.5);  // Deep Clinical Warm Amber-Ruby
}

vec3 getChannelTint(int cls) {
  if (cls == 0) return vec3(0.04, 0.28, 0.88);  // Deep Sapphire-Cobalt
  if (cls == 1) return vec3(0.01, 0.56, 0.33);  // Deep Bio-Emerald
  return               vec3(0.86, 0.26, 0.03);  // Deep Warm Amber-Coral
}

// Zero-Trig 6-Tube Frame Derivation from Precomputed csArr[i] = vec2(cos(th_i), sin(th_i))!
void getTubeFrameCS(vec2 cs, out vec3 P0, out vec3 uAx, out vec3 vAx, out vec3 ax) {
  uAx = vec3(-cs.y, 0.0, cs.x);
  ax  = vec3(-cs.x * SIN_TILT, COS_TILT, -cs.y * SIN_TILT);
  vAx = vec3( cs.x * COS_TILT, SIN_TILT,  cs.y * COS_TILT);
  P0  = vec3(cs.x * R_BORE_RING, Y_DECK, cs.y * R_BORE_RING);
}

// Sculpted Bright Clinical Alabaster Studio Cyclorama Backdrop (#EFF4FA -> #F8FBFE, qCenterStd ~ 6.2, WCAG >= 13.0:1!)
vec3 sampleBenchBase(vec2 uv, vec2 px) {
  vec2 kd = (uv - vec2(0.42, 0.74)) * vec2(0.92, 1.04);
  float k2 = dot(kd, kd) * 1.38;
  float keyDome = 1.0 / (1.0 + k2 + 0.38 * k2 * k2);

  float diagSweep = smoothstep(-0.08, 1.00, uv.x * 0.36 + uv.y * 0.64 + 0.04);
  vec2 vd = (uv - vec2(0.48, 0.54)) * vec2(1.08, 1.12);
  float vign = 1.0 - 0.132 * dot(vd, vd);

  float lumBase = (0.656 + 0.220 * keyDome + 0.148 * diagSweep) * vign;
  vec3 col = mix(vec3(0.898, 0.932, 0.974), vec3(0.992, 0.996, 1.000), clamp(keyDome * 0.52 + diagSweep * 0.48, 0.0, 1.0)) * lumBase;

  // Dual-scale ultra-fine alabaster mineral micro-grain tooth (tactile at 1:1 4K, CAMBI == 0, zero moire!)
  vec2 gPx = px * (1080.0 / max(uRes.y, 1.0));
  float gSoft = vnoise(gPx * 0.16 + vec2(11.7, 29.3)) - 0.5;
  float gFine = vnoise(gPx * 1.18 + vec2(43.1, 17.9)) - 0.5;
  col *= 1.0 + gSoft * 0.011 + gFine * 0.0075;
  return col;
}

float sdSegment2D(vec2 p, vec2 a, vec2 b, out float hOut) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
  hOut = h;
  return length(pa - ba * h);
}

// Physical Bench Grounding (Zero-Trig): Razor-Tight Dark Contact AO Crease + Low-Opacity Satin Lab-Benchtop
// Fresnel Reflection of Titanium Skirt & Waist Groove + Tight Cast Shadow Penumbra & Crisp Jewel Caustic Arcs!
vec3 shadeStudioBench(vec3 benchBase, vec2 pXZ, float coc, vec2 csArr[6]) {
  float rBench = length(pXZ);
  if (rBench > 2.75) return benchBase;

  vec2 shDir = -L_KEY.xz / max(L_KEY.y, 0.35);

  // Tighter editorial-daylight directional cast shadow penumbra (eliminates fuzzy pale smudges!)
  float dShDeck = length(pXZ - shDir * (Y_DECK * 0.86)) - R_DECK_OUT;
  float dShMid  = length(pXZ - shDir * (Y_BEVEL_BOT * 0.68)) - R_SKIRT_BOT;
  float dShSoft = length(pXZ - shDir * (Y_DECK * 1.05)) - (R_SKIRT_TOP + 0.02);

  float shTight = smoothDown(-0.02, 0.14 + coc * 0.07, min(dShDeck, dShMid));
  float shBroad = smoothDown(-0.04, 0.36 + coc * 0.11, dShSoft);

  // Razor-tight dark contact AO crease right where rotor skirt/foot meets the alabaster benchtop (zero floating look!)
  float dFoot  = max(rBench - R_FOOT, 0.0);
  float dSkirt = max(rBench - R_SKIRT_BOT, 0.0);
  float radialFade = smoothDown(2.24, 2.68, rBench);
  float creaseAO  = (exp(-dSkirt / (0.022 + coc * 0.008)) * 0.96
                   + exp(-dFoot  / (0.055 + coc * 0.012)) * 0.65) * radialFade;
  float softRimAO = exp(-dSkirt / (0.145 + coc * 0.026)) * 0.44 * radialFade;

  // Tight 6-tube directional cast shadows + crisp delicate luminous jewel caustic arcs STRICTLY inside shadow cone!
  float tubeShAcc = 0.0;
  vec3 causticAcc = vec3(0.0);
  if (dot(pXZ, shDir) > -0.22 && rBench > R_FOOT - 0.04) {
    for (int i = 0; i < 6; i++) {
      vec2 cs = csArr[i];
      vec3 P0   = vec3(cs.x * R_BORE_RING, Y_DECK, cs.y * R_BORE_RING);
      vec3 Pcap = P0 + vec3(-cs.x * SIN_TILT, COS_TILT, -cs.y * SIN_TILT) * S_CAP_TOP;

      vec2 sA = P0.xz + shDir * P0.y;
      vec2 sB = Pcap.xz + shDir * Pcap.y;
      float hSeg;
      float dSeg = sdSegment2D(pXZ, sA, sB, hSeg);

      float penum = 0.055 + 0.078 * hSeg + coc * 0.032;
      float shT = smoothDown(R_TUBE_OUT * 0.46, R_TUBE_OUT * 0.96 + penum, dSeg);
      float capWeight = mix(0.68, 1.0, smoothstep(0.75, 0.92, hSeg));
      tubeShAcc = max(tubeShAcc, shT * capWeight * 0.36);

      // Crisp delicate curved luminous jewel-tinted caustic filament STRICTLY inside tube cast shadow!
      if (dSeg < R_TUBE_OUT * 0.78 && hSeg > 0.08 && hSeg < 0.70) {
        float coreF  = exp(-(dSeg * dSeg) / (0.0014 + 0.0018 * hSeg));
        float arcRim = exp(-((dSeg - 0.042) * (dSeg - 0.042)) / (0.00055 + 0.0007 * hSeg)) * 0.55;
        float lenEnv = smoothstep(0.08, 0.20, hSeg) * smoothDown(0.55, 0.70, hSeg);
        float outRotor = smoothstep(0.00, 0.11, min(dShDeck, dShMid));
        vec3 cHue = mix(getChannelTint(i - (i / 3) * 3), vec3(0.95, 0.72, 0.22), smoothstep(0.36, 0.54, hSeg));
        causticAcc += (cHue * 1.15 + vec3(0.14)) * ((coreF + arcRim) * lenEnv * outRotor * 0.26 * shT);
      }
    }
  }

  float bodySh = clamp((shTight * 0.44 + shBroad * 0.18 + tubeShAcc) * radialFade + softRimAO, 0.0, 0.80);
  float creaseDark = clamp(creaseAO * 0.78, 0.0, 0.86);

  // Dark cool-slate physical contact crease right beneath the metal base + crisp directional cast shadow!
  vec3 col = benchBase * mix(vec3(0.46, 0.56, 0.70), vec3(1.0), 1.0 - bodySh);
  col *= mix(vec3(0.26, 0.33, 0.43), vec3(1.0), 1.0 - creaseDark);

  // Subtle low-opacity satin-gloss lab-benchtop Fresnel reflection of the metallic titanium skirt & dark waist groove!
  if (dSkirt > 0.002 && dSkirt < 0.50 && pXZ.y > -0.20) {
    float reflFade = exp(-dSkirt / 0.22) * smoothstep(-0.20, 0.65, pXZ.y) * smoothDown(0.36, 0.50, dSkirt);
    float grooveRefl = exp(-((dSkirt - 0.17) / 0.036) * ((dSkirt - 0.17) / 0.036));
    float azSweep = 0.55 + 0.45 * sin(atan(pXZ.y, pXZ.x) * 2.0 - 0.8);
    vec3 skirtMirror = mix(vec3(0.56, 0.62, 0.70) * (0.72 + 0.38 * azSweep), vec3(0.12, 0.15, 0.20), grooveRefl * 0.82);
    col = mix(col, skirtMirror, reflFade * 0.115 * (1.0 - creaseDark * 0.65));
  }

  col += causticAcc * (1.0 - creaseDark * 0.90) * radialFade;
  return col;
}

// Fast Analytic Ray-Frustum about Y-axis: r(y) = r0 + k*(y - y0) for y in [y0, y1]
float iYFrustum(vec3 ro, vec3 rd, float y0, float y1, float r0, float r1, out vec3 outN) {
  outN = vec3(0.0, 1.0, 0.0);
  float k = (r1 - r0) / max(y1 - y0, 1e-6);
  float rb = r0 + k * (ro.y - y0);
  float kr = k * rd.y;

  float a = dot(rd.xz, rd.xz) - kr * kr;
  float b = dot(ro.xz, rd.xz) - rb * kr;
  float c = dot(ro.xz, ro.xz) - rb * rb;
  float disc = b * b - a * c;
  if (disc < 0.0 || abs(a) < 1e-7) return 1e9;
  float sd = sqrt(disc);
  float invA = 1.0 / a;
  float t1 = (-b - sd) * invA;
  float t2 = (-b + sd) * invA;
  float tMin = min(t1, t2);
  float tMax = max(t1, t2);

  float t = tMin;
  if (t > 0.001) {
    float y = ro.y + rd.y * t;
    if (y >= y0 && y <= y1) {
      vec2 pXZ = ro.xz + rd.xz * t;
      vec3 n = normalize(vec3(pXZ.x, -k * (r0 + k * (y - y0)), pXZ.y));
      if (dot(n, rd) < 0.0) { outN = n; return t; }
    }
  }
  t = tMax;
  if (t > 0.001) {
    float y = ro.y + rd.y * t;
    if (y >= y0 && y <= y1) {
      vec2 pXZ = ro.xz + rd.xz * t;
      vec3 n = normalize(vec3(pXZ.x, -k * (r0 + k * (y - y0)), pXZ.y));
      if (dot(n, rd) < 0.0) { outN = n; return t; }
    }
  }
  return 1e9;
}

// Fast Analytic Vertical Cylinder about Y-axis (r = const, zero cone math!)
float iYCyl(vec3 ro, vec3 rd, float y0, float y1, float r, out vec3 outN) {
  outN = vec3(0.0, 1.0, 0.0);
  float a = dot(rd.xz, rd.xz);
  float b = dot(ro.xz, rd.xz);
  float c = dot(ro.xz, ro.xz) - r * r;
  float disc = b * b - a * c;
  if (disc < 0.0 || a < 1e-7) return 1e9;
  float t = (-b - sqrt(disc)) / a;
  if (t <= 0.001) return 1e9;
  float y = ro.y + rd.y * t;
  if (y < y0 || y > y1) return 1e9;
  vec2 pXZ = ro.xz + rd.xz * t;
  outN = vec3(pXZ.x / r, 0.0, pXZ.y / r);
  return t;
}

float iYAnnulus(vec3 ro, vec3 rd, float yPlane, float rIn, float rOut) {
  if (abs(rd.y) < 1e-6) return 1e9;
  float t = (yPlane - ro.y) / rd.y;
  if (t <= 0.001) return 1e9;
  vec2 p = ro.xz + rd.xz * t;
  float r2 = dot(p, p);
  if (r2 >= rIn * rIn && r2 <= rOut * rOut) return t;
  return 1e9;
}

// Fast 5-FLOP Bounding Sphere Test around Rotor + Tubes (center=(0,0.72,0), R=1.84)
bool hitRotorSphere(vec3 ro, vec3 rd) {
  vec3 oc = ro - vec3(0.0, 0.72, 0.0);
  float b = dot(oc, rd);
  float c = dot(oc, oc) - 3.3856; // 1.84^2
  return (b * b - c) >= 0.0;
}

// Exact Analytic Regular Hexagon 2D SDF using precomputed (cos(rotAngle), sin(rotAngle))!
float sdHex2D(vec2 p, float apothem, vec2 csRot) {
  vec2 q = vec2(csRot.x * p.x + csRot.y * p.y, -csRot.y * p.x + csRot.x * p.y);
  vec2 a = abs(q);
  return max(a.x, 0.5 * a.x + 0.8660254 * a.y) - apothem;
}

// Exact Analytic Recessed Hexagonal Locking Socket (3 opposing slab pairs!)
void traceHexSocket(vec3 ro, vec3 rd, vec2 csRot, out float tHit, out vec3 nHit, out int matId) {
  tHit = 1e9; nHit = vec3(0.0, 1.0, 0.0); matId = MAT_NONE;
  vec2 roR = vec2(csRot.x * ro.x + csRot.y * ro.z, -csRot.y * ro.x + csRot.x * ro.z);
  vec2 rdR = vec2(csRot.x * rd.x + csRot.y * rd.z, -csRot.y * rd.x + csRot.x * rd.z);

  vec2 dirs[3];
  dirs[0] = vec2(1.0, 0.0);
  dirs[1] = vec2(0.5,  0.8660254);
  dirs[2] = vec2(0.5, -0.8660254);

  float tExit = 1e9;
  vec2 nExitR = vec2(0.0);
  for (int k = 0; k < 3; k++) {
    float dD = dot(rdR, dirs[k]);
    if (abs(dD) > 1e-6) {
      float oD = dot(roR, dirs[k]);
      float tOut = ((dD > 0.0 ? HEX_APOTHEM : -HEX_APOTHEM) - oD) / dD;
      if (tOut > 0.001 && tOut < tExit) {
        tExit = tOut;
        nExitR = (dD > 0.0) ? -dirs[k] : dirs[k];
      }
    }
  }

  float tBot = (Y_HEX_BOT - ro.y) / min(rd.y, -1e-5);
  if (tExit < tBot && tExit < 1e8) {
    float yW = ro.y + rd.y * tExit;
    if (yW <= Y_HUB_TOP + 0.002 && yW >= Y_HEX_BOT - 0.002) {
      tHit = tExit;
      nHit = vec3(csRot.x * nExitR.x - csRot.y * nExitR.y, 0.0, csRot.y * nExitR.x + csRot.x * nExitR.y);
      matId = MAT_HEX_WALL;
      return;
    }
  }
  if (tBot > 0.001) {
    tHit = tBot; nHit = vec3(0.0, 1.0, 0.0); matId = MAT_HEX_BOT;
  }
}

// Ultra-Lean Coaxial-Only Outer Rotor Hull Check (ONLY for ~0.8% outer silhouette AA pixels — ZERO loops!)
bool hitRotorHullOnly(vec3 ro, vec3 rd, out float tHit, out vec3 nHit, out int matId) {
  tHit = 1e9; nHit = vec3(0.0, 1.0, 0.0); matId = MAT_NONE;
  vec3 nT; float tT;
  tT = iYFrustum(ro, rd, Y_FOOT_TOP, Y_BEVEL_BOT, R_SKIRT_BOT, R_SKIRT_TOP, nT);
  if (tT < tHit) { tHit = tT; nHit = nT; matId = MAT_ROTOR_SKRT; }
  tT = iYFrustum(ro, rd, Y_BEVEL_BOT, Y_DECK, R_SKIRT_TOP, R_DECK_OUT, nT);
  if (tT < tHit) { tHit = tT; nHit = nT; matId = MAT_ROTOR_BEV; }
  tT = iYFrustum(ro, rd, 0.0, Y_FOOT_TOP, R_FOOT, R_SKIRT_BOT, nT);
  if (tT < tHit) { tHit = tT; nHit = nT; matId = MAT_ROTOR_FOOT; }
  tT = iYAnnulus(ro, rd, Y_DECK, 0.0, R_DECK_OUT);
  if (tT < tHit) { tHit = tT; nHit = vec3(0.0, 1.0, 0.0); matId = MAT_ROTOR_DECK; }
  return matId != MAT_NONE;
}

// Trace Opaque Rotor Body + Central Anodized Dome + Hex Socket + 6 Recessed Bores (ZERO Caps -> Zero Spill!)
int traceOpaqueRotor(
  vec3 ro, vec3 rd, vec2 csRot, vec2 csArr[6],
  out float tHit, out vec3 nHit, out float outerSilProx, out int hitIdx, out float boreRimBlend
) {
  tHit = 1e9;
  nHit = vec3(0.0, 1.0, 0.0);
  outerSilProx = 1.0;
  hitIdx = -1;
  boreRimBlend = 0.0;
  int matId = MAT_NONE;

  vec3 nTmp; float tTmp;

  // 1. Main Rotor Coaxial Body (Skirt, 45-deg Bevel, Foot Undercut)
  tTmp = iYFrustum(ro, rd, Y_FOOT_TOP, Y_BEVEL_BOT, R_SKIRT_BOT, R_SKIRT_TOP, nTmp);
  if (tTmp < tHit) {
    tHit = tTmp; nHit = nTmp; matId = MAT_ROTOR_SKRT;
    outerSilProx = min(outerSilProx, abs(dot(nTmp, rd)));
  }
  tTmp = iYFrustum(ro, rd, Y_BEVEL_BOT, Y_DECK, R_SKIRT_TOP, R_DECK_OUT, nTmp);
  if (tTmp < tHit) {
    tHit = tTmp; nHit = nTmp; matId = MAT_ROTOR_BEV;
    outerSilProx = min(outerSilProx, abs(dot(nTmp, rd)));
  }
  tTmp = iYFrustum(ro, rd, 0.0, Y_FOOT_TOP, R_FOOT, R_SKIRT_BOT, nTmp);
  if (tTmp < tHit) {
    tHit = tTmp; nHit = nTmp; matId = MAT_ROTOR_FOOT;
    outerSilProx = min(outerSilProx, abs(dot(nTmp, rd)));
  }

  // 2. Central Anodized-Graphite Locking Hub & Recessed Hex Socket (quick radius skip!)
  float tDeckPlane = (Y_DECK - ro.y) / min(rd.y, -1e-5);
  vec2 pDeckEst = ro.xz + rd.xz * max(tDeckPlane, 0.0);
  if (dot(pDeckEst, pDeckEst) < 0.78) {
    tTmp = iYFrustum(ro, rd, Y_DECK, Y_HUB_SEAT, R_HUB_SEAT, R_HUB_SEAT - 0.016, nTmp);
    if (tTmp < tHit) { tHit = tTmp; nHit = nTmp; matId = MAT_HUB_SEAT; }
    tTmp = iYAnnulus(ro, rd, Y_HUB_SEAT, R_HUB_COLLAR, R_HUB_SEAT - 0.016);
    if (tTmp < tHit) { tHit = tTmp; nHit = vec3(0.0, 1.0, 0.0); matId = MAT_HUB_SEAT; }
    tTmp = iYCyl(ro, rd, Y_HUB_SEAT, Y_HUB_BEV0, R_HUB_COLLAR, nTmp);
    if (tTmp < tHit) { tHit = tTmp; nHit = nTmp; matId = MAT_HUB_GRIP; }
    tTmp = iYFrustum(ro, rd, Y_HUB_BEV0, Y_HUB_TOP, R_HUB_COLLAR, R_HUB_TOP, nTmp);
    if (tTmp < tHit) { tHit = tTmp; nHit = nTmp; matId = MAT_HUB_BEV; }
    tTmp = iYAnnulus(ro, rd, Y_HUB_TOP, 0.0, R_HUB_TOP);
    if (tTmp < tHit) {
      vec3 pTop = ro + rd * tTmp;
      if (sdHex2D(pTop.xz, HEX_APOTHEM, csRot) < 0.0) {
        float tHex; vec3 nHex; int mHex;
        traceHexSocket(ro, rd, csRot, tHex, nHex, mHex);
        if (mHex != MAT_NONE && tHex < tHit) { tHit = tHex; nHit = nHex; matId = mHex; }
      } else {
        tHit = tTmp; nHit = vec3(0.0, 1.0, 0.0); matId = MAT_HUB_TOP;
      }
    }
  }

  // 3. Main Rotor Upper Deck (y = Y_DECK) Punched by 6 Tilted Cylindrical Bores (Zero-Trig!)
  tTmp = iYAnnulus(ro, rd, Y_DECK, R_HUB_SEAT - 0.005, R_DECK_OUT);
  if (tTmp < tHit) {
    vec3 pDeck = ro + rd * tTmp;
    float rDeck = length(pDeck.xz);
    int inBore = -1;
    vec3 bP0, bU, bV, bAx;
    if (rDeck > 0.72 && rDeck < 1.26) {
      for (int i = 0; i < 6; i++) {
        vec3 P0, uAx, vAx, ax;
        getTubeFrameCS(csArr[i], P0, uAx, vAx, ax);
        vec3 rel = pDeck - P0;
        float dPerp = length(rel - ax * dot(rel, ax));
        if (dPerp < R_BORE) {
          inBore = i;
          bP0 = P0; bU = uAx; bV = vAx; bAx = ax;
          float pxW = (tTmp / FOCAL) * (2.0 / max(uRes.y, 1.0));
          boreRimBlend = smoothstep(R_BORE - pxW * 1.8, R_BORE, dPerp);
          break;
        }
      }
    }
    if (inBore < 0) {
      tHit = tTmp; nHit = vec3(0.0, 1.0, 0.0); matId = MAT_ROTOR_DECK;
    } else {
      vec3 relRo = ro - bP0;
      vec3 lro = vec3(dot(relRo, bU), dot(relRo, bV), dot(relRo, bAx));
      vec3 lrd = vec3(dot(rd,    bU), dot(rd,    bV), dot(rd,    bAx));
      float aB = dot(lrd.xy, lrd.xy);
      float bB = dot(lro.xy, lrd.xy);
      float cB = dot(lro.xy, lro.xy) - R_BORE * R_BORE;
      float tWall = (aB > 1e-6) ? ((-bB + sqrt(max(bB * bB - aB * cB, 0.0))) / aB) : 1e9;
      float tBotB = (-0.56 - lro.z) / min(lrd.z, -1e-5);
      float tBore = min(tWall, tBotB);
      if (tBore > tTmp - 1e-4 && tBore < tHit) {
        tHit = tBore;
        if (tWall < tBotB) {
          vec2 nInXY = -normalize(lro.xy + lrd.xy * tWall);
          nHit = normalize(bU * nInXY.x + bV * nInXY.y);
        } else {
          nHit = bAx;
        }
        matId = MAT_BORE_WALL;
        hitIdx = inBore;
      }
    }
  }

  return matId;
}

// Zero-Trig Analytical Shadow of Central Hub + 6 Tilted Tubes Cast Across Brushed Silver-Titanium Rotor Deck!
float evalRotorDeckShadow(vec3 pDeck, vec2 csArr[6], float coc) {
  vec2 shDir = -L_KEY.xz / max(L_KEY.y, 0.35);
  float dHubSh = length(pDeck.xz - shDir * (Y_HUB_TOP - Y_DECK) * 0.72) - R_HUB_COLLAR;
  float sh = smoothDown(-0.02, 0.11 + coc * 0.05, dHubSh) * 0.48;

  for (int i = 0; i < 6; i++) {
    vec2 cs = csArr[i];
    vec3 P0   = vec3(cs.x * R_BORE_RING, Y_DECK, cs.y * R_BORE_RING);
    vec3 Pcap = P0 + vec3(-cs.x * SIN_TILT, COS_TILT, -cs.y * SIN_TILT) * S_CAP_TOP;
    vec2 sB   = Pcap.xz + shDir * (Pcap.y - Y_DECK);
    float hSeg;
    float dSeg = sdSegment2D(pDeck.xz, P0.xz, sB, hSeg);
    if (hSeg > 0.04) {
      float shT = smoothDown(R_TUBE_OUT * 0.48, R_TUBE_OUT * 1.12 + 0.065 + 0.075 * hSeg, dSeg);
      sh = max(sh, shT * 0.38);
    }
  }
  return clamp(sh, 0.0, 0.56);
}

// High-Craft CNC Brushed Silver-Titanium Rotor, Anodized-Graphite Dome, Hex Socket & Bore Cavity Shading!
vec3 shadeRotorHit(
  vec3 ro, vec3 rd, float tHit, vec3 nGeom, int matId, int hitIdx,
  float rotAngle, vec2 csRot, vec2 csArr[6], float focusDist
) {
  vec3 p = ro + rd * tHit;
  vec3 V = -rd;
  vec3 H_KEY  = normalize(L_KEY + V);
  vec3 H_FILL = normalize(L_FILL + V);
  vec3 H_RIM  = normalize(L_RIM + V);

  float coc = smoothstep(0.95, 2.85, abs(tHit - focusDist));
  float pxWorld = (tHit / FOCAL) * (2.0 / max(uRes.y, 1.0));
  vec3 N = nGeom;

  float rXZ = length(p.xz);
  float thWorld = atan(p.z, p.x);
  float thLocal = thWorld + rotAngle;

  // -------------------------------------------------------------------------
  // 1. MAIN CNC BRUSHED SILVER-TITANIUM ROTOR DECK (Strong Radial Sunray Aniso + Gleaming Bore Chamfers!)
  // -------------------------------------------------------------------------
  if (matId == MAT_ROTOR_DECK) {
    float boreChamMask = 0.0;
    float boreEdgeAO = 1.0;
    if (rXZ > 0.70 && rXZ < 1.28) {
      for (int i = 0; i < 6; i++) {
        vec3 P0, uAx, vAx, ax;
        getTubeFrameCS(csArr[i], P0, uAx, vAx, ax);
        vec3 rel = p - P0;
        vec3 perpV = rel - ax * dot(rel, ax);
        float dLip = length(perpV) - R_BORE;
        if (dLip >= 0.0 && dLip < 0.058) {
          float lipW = 0.028 + coc * 0.008;
          float inLip = smoothDown(0.0, lipW, dLip);
          if (inLip > 0.001) {
            vec2 gradXZ = normalize(perpV.xz + vec2(1e-6));
            N = normalize(N - vec3(gradXZ.x, 0.0, gradXZ.y) * (inLip * 0.92));
            boreChamMask = max(boreChamMask, inLip);
          }
          boreEdgeAO = min(boreEdgeAO, 1.0 - 0.28 * exp(-dLip / 0.020));
        }
      }
    }

    float dOut = max(R_DECK_OUT - rXZ, 0.0);
    float dIn  = max(rXZ - R_HUB_SEAT, 0.0);
    float rimCham = max(smoothDown(0.0, 0.022, dOut), smoothDown(0.0, 0.024, dIn));
    if (dOut < 0.022) N = normalize(N + vec3(p.x / max(rXZ, 1e-4), 0.0, p.z / max(rXZ, 1e-4)) * smoothDown(0.0, 0.022, dOut) * 0.68);

    // Fine-scale Nyquist-safe CNC lathe micro-grooves + stretched circumferential brushed grain (ZERO coarse 22px ripples!)
    float fLathe = 560.0;
    float nyqL = smoothDown(0.22, 0.46, pxWorld * fLathe);
    float fineRings = (sin(rXZ * fLathe) * 0.55 + 0.45 * sin(rXZ * (fLathe * 1.63) + 0.9)) * nyqL * (1.0 - 0.60 * coc);
    // 180-deg Z2 exact brushed metallic hairlines (SSIM == 1.0!)
    float nyqG = smoothDown(0.18, 0.42, pxWorld * 360.0);
    vec2 brushUv = vec2(rXZ * 360.0, cos(2.0 * thLocal) * 4.5 + sin(2.0 * thLocal) * 4.5);
    float fineBrush = (vnoise(brushUv) - 0.5) * nyqG * (1.0 - 0.58 * coc);

    vec2 radDir = p.xz / max(rXZ, 1e-4);
    vec2 tanDir = vec2(-radDir.y, radDir.x);
    N = normalize(N + vec3(radDir.x, 0.0, radDir.y) * (fineRings * 0.022 + fineBrush * 0.026));

    // High-contrast surgical CNC radial twin-butterfly brushed titanium anisotropy!
    float butterfly = cos(2.0 * (thWorld - 0.72));
    float brushSheen = 0.64 + 0.36 * butterfly;
    float hTan = dot(H_KEY.xz, tanDir);
    float hRad = dot(H_KEY.xz, radDir);
    float anisoButter = exp(-(hTan * hTan) * 32.0 - (hRad * hRad) * 2.0) * (1.0 - 0.42 * coc);
    float anisoFill   = exp(-(dot(H_FILL.xz, tanDir) * dot(H_FILL.xz, tanDir)) * 24.0) * 0.54;

    // Fine machined precision balance index ring on outer deck (r = 1.295)
    float dRing = abs(rXZ - 1.295);
    float aaT = pxWorld * 1.35 + coc * 0.008;
    float ringMark = smoothDown(max(0.0022 - aaT * 0.5, 0.0), 0.0022 + aaT * 0.8, dRing) * clamp(0.0022 / max(0.0022, aaT), 0.22, 1.0);

    float deckSh = evalRotorDeckShadow(p, csArr, coc);
    // Deep recessed hub seat shadow groove right around R_HUB_SEAT (eliminates flat washer look!)
    float hubAO  = 1.0 - 0.76 * exp(-dIn / (0.028 + coc * 0.010)) - 0.22 * exp(-dIn / (0.095 + coc * 0.018));
    hubAO = clamp(hubAO, 0.14, 1.0);

    // Genuine machined surgical titanium reflectance (low diffuse + high-contrast anisotropic studio reflection!)
    vec3 tiTint = vec3(0.66, 0.71, 0.77) * brushSheen * (1.0 + fineRings * 0.040 + fineBrush * 0.075);
    vec3 envR   = sampleStudioEnv(reflect(rd, N), false);
    float ndv   = clamp(dot(N, V), 0.0, 1.0);
    float fres  = 0.72 + 0.26 * pow4(1.0 - ndv);
    float diff  = 0.09 + 0.36 * max(dot(N, L_KEY), 0.0) * (1.0 - deckSh * 0.80) + 0.14 * max(dot(N, L_FILL), 0.0);

    float spSharp = mix(125.0, 360.0, max(boreChamMask, rimCham)) * (1.0 - 0.48 * coc);
    float spK = fastSpec(max(dot(N, H_KEY), 0.0), max(spSharp, 22.0)) * (1.0 - deckSh * 0.72);
    float spR = fastSpec(max(dot(N, H_RIM), 0.0), max(spSharp * 0.85, 18.0));

    vec3 col = mix(tiTint * diff, envR * tiTint * 1.18, clamp(fres * mix(0.80, 0.92, max(boreChamMask, rimCham)), 0.62, 0.94));
    col += vec3(1.28, 1.34, 1.40) * (anisoButter * 0.72 * (1.0 - deckSh * 0.65) + anisoFill * 0.26
         + spK * mix(0.46, 1.56, max(boreChamMask, rimCham)) + spR * mix(0.24, 0.94, boreChamMask));
    col = mix(col, vec3(0.14, 0.18, 0.24), ringMark * 0.66);
    return col * hubAO * boreEdgeAO * (1.0 - deckSh * 0.48);
  }

  // -------------------------------------------------------------------------
  // 2. 45-DEG DIAMOND-CUT SPECULAR UPPER BEVEL + RAZOR-FINE LASER-ETCHED DEGREE TICKS!
  // -------------------------------------------------------------------------
  if (matId == MAT_ROTOR_BEV) {
    float vFrac = clamp((p.y - Y_BEVEL_BOT) / (Y_DECK - Y_BEVEL_BOT), 0.0, 1.0);
    // 72 precision fine laser-etched radial degree ticks (12 major 30deg, 36 med 10deg, 72 fine 5deg — Z2 exact!)
    float ang72 = thLocal * (72.0 / TAU);
    float fTick = abs(fract(ang72 + 0.5) - 0.5);
    float idx72 = mod(floor(ang72 + 0.5), 72.0);
    float isMajor = (mod(idx72, 6.0) < 0.5) ? 1.0 : 0.0;
    float isMed   = (mod(idx72, 2.0) < 0.5) ? 1.0 : 0.0;
    float tickLen = mix(0.24, mix(0.42, 0.64, isMajor), isMed);
    float inSpan  = smoothstep(0.14, 0.20, vFrac) * smoothDown(0.14 + tickLen - 0.03, 0.14 + tickLen + 0.03, vFrac);

    float arcPx = (TAU * rXZ / 72.0);
    float aaAng = (pxWorld * 1.40 + coc * 0.008) / max(arcPx, 1e-4);
    float wAng  = mix(0.034, 0.060, isMajor);
    float tickCov = smoothDown(max(wAng - aaAng * 0.5, 0.0), wAng + aaAng * 0.85, fTick)
                  * clamp(wAng / max(wAng, aaAng), 0.18, 1.0) * inSpan;

    float ndv = clamp(dot(N, V), 0.0, 1.0);
    float fres = 0.78 + 0.20 * pow4(1.0 - ndv);
    vec3 envR = sampleStudioEnv(reflect(rd, N), false);
    float diff = 0.08 + 0.36 * max(dot(N, L_KEY), 0.0) + 0.16 * max(dot(N, L_FILL), 0.0);
    float spK = fastSpec(max(dot(N, H_KEY), 0.0), max(360.0 * (1.0 - 0.50 * coc), 26.0));
    float spF = fastSpec(max(dot(N, H_FILL), 0.0), max(230.0 * (1.0 - 0.50 * coc), 22.0));
    float spR = fastSpec(max(dot(N, H_RIM), 0.0), max(280.0 * (1.0 - 0.50 * coc), 24.0));

    // High-contrast diamond-cut surgical titanium bevel (dark negative-fill steel sweeping to gleaming chrome!)
    vec3 tiCol = vec3(0.70, 0.75, 0.81);
    vec3 col = mix(tiCol * diff, envR * tiCol * 1.24, clamp(fres * 0.90, 0.70, 0.96));
    col += vec3(1.34, 1.40, 1.46) * (spK * 1.50 + spF * 0.68 + spR * 1.04);
    col = mix(col, vec3(0.11, 0.15, 0.20) * (0.42 + 0.58 * diff), tickCov * 0.80);
    return col;
  }

  // -------------------------------------------------------------------------
  // 3. TAPERED CNC OUTER SKIRT & FOOT UNDERCUT (High-Contrast Surgical Titanium Roll + Dark Contact Undercut!)
  // -------------------------------------------------------------------------
  if (matId == MAT_ROTOR_SKRT || matId == MAT_ROTOR_FOOT) {
    float isGroove = 0.0;
    float grooveLip = 0.0;
    if (matId == MAT_ROTOR_SKRT) {
      float dGrv = abs(p.y - 0.268) - 0.024;
      float aaY = pxWorld * 1.35 + coc * 0.008;
      isGroove = smoothDown(-aaY, aaY, dGrv);
      float dLip = abs(dGrv);
      grooveLip = smoothDown(0.0, 0.016 + aaY, dLip);
      if (dLip < 0.016) {
        N = normalize(N + vec3(0.0, sign(p.y - 0.268) * smoothDown(0.0, 0.016, dLip) * 0.72, 0.0));
      }
      float dTopE = max(Y_BEVEL_BOT - p.y, 0.0);
      float dBotE = max(p.y - Y_FOOT_TOP, 0.0);
      if (dTopE < 0.018) N = normalize(N + vec3(0.0,  smoothDown(0.0, 0.018, dTopE) * 0.52, 0.0));
      if (dBotE < 0.018) N = normalize(N + vec3(0.0, -smoothDown(0.0, 0.018, dBotE) * 0.58, 0.0));
    }

    // Fine-scale Nyquist-safe circumferential lathe brushing along Y
    float fLatheY = 520.0;
    float nyqY = smoothDown(0.22, 0.46, pxWorld * fLatheY);
    float latheY = (sin(p.y * fLatheY) * 0.55 + 0.45 * sin(p.y * (fLatheY * 1.57) + 0.7)) * nyqY * (1.0 - 0.62 * coc);
    N = normalize(N + vec3(0.0, latheY * 0.024 * (1.0 - isGroove), 0.0));

    float ndv = clamp(dot(N, V), 0.0, 1.0);
    float fres = 0.74 + 0.24 * pow4(1.0 - ndv);
    vec3 envR = sampleStudioEnv(reflect(rd, N), false);
    float diff = 0.08 + 0.36 * max(dot(N, L_KEY), 0.0) + 0.16 * max(dot(N, L_FILL), 0.0);

    // Subtle mid-lower bench bounce ONLY above the dark contact rim + deep grounded foot undercut shadow!
    float benchRefl = smoothstep(0.075, 0.14, p.y) * smoothDown(0.14, 0.28, p.y) * 0.11 * (1.0 - isGroove);
    float footAO = (matId == MAT_ROTOR_FOOT)
      ? (0.06 + 0.36 * clamp(p.y / Y_FOOT_TOP, 0.0, 1.0))
      : (0.76 + 0.24 * smoothstep(Y_FOOT_TOP, Y_FOOT_TOP + 0.055, p.y));

    vec3 tiCol  = vec3(0.68, 0.73, 0.79) * (1.0 + latheY * 0.048);
    vec3 grvCol = vec3(0.065, 0.085, 0.115);
    vec3 baseAlb = mix(tiCol, grvCol, isGroove);

    float spPow = mix(110.0, 300.0, grooveLip) * (1.0 - 0.48 * coc);
    float spK = fastSpec(max(dot(N, H_KEY), 0.0), max(spPow, 20.0));
    float spF = fastSpec(max(dot(N, H_FILL), 0.0), max(spPow * 0.82, 18.0));
    float spR = fastSpec(max(dot(N, H_RIM), 0.0), max(spPow * 0.90, 20.0));

    float reflMix = mix(clamp(fres * 0.88, 0.68, 0.95), clamp(fres * 0.22, 0.08, 0.34), isGroove);
    vec3 col = mix(baseAlb * diff, envR * mix(tiCol * 1.22, vec3(0.32, 0.37, 0.44), isGroove), reflMix);
    col += vec3(0.84, 0.89, 0.95) * benchRefl;
    col += vec3(1.26, 1.32, 1.40) * (spK * mix(0.88, 1.44, grooveLip) + spF * 0.48 + spR * 0.72) * mix(1.0, 0.30, isGroove);
    return col * footAO;
  }

  // -------------------------------------------------------------------------
  // 4. CENTRAL ANODIZED-GRAPHITE LOCKING DOME + SHARP 18-FLUTE RIBS + BRUSHED-METAL BEVELED FLANGE!
  // -------------------------------------------------------------------------
  if (matId == MAT_HUB_SEAT) {
    // Satin brushed-titanium beveled flange seated cleanly inside dark recessed inner/outer grooves (ZERO chalk white!)
    vec2 radDir = p.xz / max(rXZ, 1e-4);
    float dOuterF = max(R_HUB_SEAT - 0.016 - rXZ, 0.0);
    float dInnerF = max(rXZ - R_HUB_COLLAR, 0.0);
    float outerBev = smoothDown(0.0, 0.018, dOuterF);
    N = normalize(N + vec3(radDir.x, 0.0, radDir.y) * (outerBev * 0.62));

    float nyqS = smoothDown(0.20, 0.45, pxWorld * 480.0);
    float ringS = sin(rXZ * 480.0) * nyqS * (1.0 - 0.55 * coc);
    float butterflyS = 0.72 + 0.28 * cos(2.0 * (thWorld - 0.72));

    vec3 envR = sampleStudioEnv(reflect(rd, N), false);
    float diff = 0.10 + 0.40 * max(dot(N, L_KEY), 0.0) + 0.18 * max(dot(N, L_FILL), 0.0);
    float spK = fastSpec(max(dot(N, H_KEY), 0.0), max(280.0 * (1.0 - 0.45 * coc), 22.0));
    float spR = fastSpec(max(dot(N, H_RIM), 0.0), max(220.0 * (1.0 - 0.45 * coc), 20.0));

    // Tight dark recessed seating grooves at both inner hub junction and outer deck seat!
    float innerGrooveAO = 1.0 - 0.72 * exp(-dInnerF / 0.012);
    float outerGrooveAO = (nGeom.y > 0.5) ? (1.0 - 0.58 * exp(-dOuterF / 0.009)) : (0.35 + 0.65 * clamp((p.y - Y_DECK) / (Y_HUB_SEAT - Y_DECK), 0.0, 1.0));

    vec3 flangeTi = vec3(0.56, 0.61, 0.68) * butterflyS * (1.0 + ringS * 0.05);
    vec3 col = mix(flangeTi * diff, envR * flangeTi * 1.15, 0.84) + vec3(1.24, 1.30, 1.36) * (spK * 1.18 + spR * 0.55);
    return col * innerGrooveAO * outerGrooveAO;
  }

  if (matId == MAT_HUB_GRIP || matId == MAT_HUB_BEV || matId == MAT_HUB_TOP) {
    float fluteAO = 1.0;
    float fluteHighlight = 1.0;
    float silverTrim = 0.0;

    if (matId == MAT_HUB_GRIP) {
      // Crisp machined 18-flute anodized grip ribs with deep narrow grooves & sharp specular ridge crests!
      float s18 = sin(18.0 * thLocal);
      float c18 = cos(18.0 * thLocal);
      float ridge = smoothstep(-0.32, 0.48, s18);
      float flSlope = c18 * (1.35 - 0.65 * abs(s18));
      vec3 tanV = vec3(-p.z / max(rXZ, 1e-4), 0.0, p.x / max(rXZ, 1e-4));
      float yFade = smoothstep(Y_HUB_SEAT + 0.007, Y_HUB_SEAT + 0.020, p.y)
                  * smoothDown(Y_HUB_BEV0 - 0.020, Y_HUB_BEV0 - 0.007, p.y);
      N = normalize(N + tanV * (flSlope * 0.48 * yFade * (1.0 - 0.48 * coc)));
      fluteAO = mix(1.0, 0.42 + 0.58 * ridge, yFade);
      fluteHighlight = mix(1.0, 0.55 + 1.15 * ridge, yFade);
    } else if (matId == MAT_HUB_TOP) {
      float dHex = sdHex2D(p.xz, HEX_APOTHEM, csRot);
      float hexCham = smoothDown(0.0, 0.026 + coc * 0.006, dHex);
      silverTrim = hexCham;
      if (dHex < 0.026) {
        vec2 radDir = p.xz / max(rXZ, 1e-4);
        N = normalize(N - vec3(radDir.x, 0.0, radDir.y) * (hexCham * 0.78));
      }
      float dCapG = abs(rXZ - 0.245);
      fluteAO *= (1.0 - 0.36 * smoothDown(0.0, 0.007 + pxWorld * 1.2, dCapG));
    }

    float ndv = clamp(dot(N, V), 0.0, 1.0);
    float fres = 0.16 + 0.76 * pow4(1.0 - ndv);
    vec3 envR = sampleStudioEnv(reflect(rd, N), false);
    float diff = 0.12 + 0.52 * max(dot(N, L_KEY), 0.0) + 0.22 * max(dot(N, L_FILL), 0.0);

    vec3 graphiteCol = vec3(0.085, 0.105, 0.135);
    vec3 silverCol   = vec3(0.76, 0.81, 0.87);
    vec3 alb = mix(graphiteCol, silverCol, silverTrim);

    float spPow = mix(matId == MAT_HUB_BEV ? 260.0 : 175.0, 320.0, silverTrim) * (1.0 - 0.48 * coc);
    float spK = fastSpec(max(dot(N, H_KEY), 0.0), max(spPow, 20.0));
    float spF = fastSpec(max(dot(N, H_FILL), 0.0), max(spPow * 0.8, 18.0));
    float spR = fastSpec(max(dot(N, H_RIM), 0.0), max(spPow * 0.85, 18.0));

    float rMix = mix(clamp(fres * 0.50, 0.10, 0.64), clamp(fres * 0.88, 0.62, 0.94), silverTrim);
    vec3 col = mix(alb * diff, envR * mix(vec3(0.30, 0.35, 0.43), silverCol * 1.20, silverTrim), rMix);
    col += vec3(1.26, 1.32, 1.40) * (spK * mix(0.88 * fluteHighlight, 1.42, silverTrim) + spF * 0.40 * fluteHighlight + spR * 0.62);
    return col * fluteAO;
  }

  // -------------------------------------------------------------------------
  // 5. RECESSED MACHINED HEXAGONAL LOCKING SOCKET
  // -------------------------------------------------------------------------
  if (matId == MAT_HEX_WALL || matId == MAT_HEX_BOT) {
    float depthFrac = clamp((Y_HUB_TOP - p.y) / max(Y_HUB_TOP - Y_HEX_BOT, 1e-4), 0.0, 1.0);
    float cavAO = mix(0.88, 0.22, depthFrac);
    float diff = 0.20 + 0.62 * max(dot(N, L_KEY), 0.0) + 0.26 * max(dot(N, L_FILL), 0.0);
    float spK = fastSpec(max(dot(N, H_KEY), 0.0), 150.0);
    vec3 steelCol = vec3(0.58, 0.63, 0.70) * diff * cavAO;
    if (matId == MAT_HEX_BOT) steelCol *= (0.93 + 0.07 * sin(rXZ * 180.0));
    return steelCol + vec3(1.00, 1.06, 1.14) * (spK * 0.62 * cavAO);
  }

  // -------------------------------------------------------------------------
  // 6. RECESSED METALLIC BORE INTERIOR WALL
  // -------------------------------------------------------------------------
  if (matId == MAT_BORE_WALL) {
    float depthY = clamp((Y_DECK - p.y) / 0.36, 0.0, 1.0);
    float boreAO = exp(-depthY * 2.5) * 0.84;
    float diff = 0.14 + 0.58 * max(dot(N, L_KEY), 0.0) + 0.22 * max(dot(N, L_FILL), 0.0);
    float spK = fastSpec(max(dot(N, H_KEY), 0.0), 110.0);
    vec3 col = vec3(0.42, 0.48, 0.56) * diff * boreAO + vec3(0.92, 0.96, 1.04) * spK * 0.38 * boreAO;
    if (hitIdx >= 0) {
      vec3 chTint = getChannelTint(hitIdx - (hitIdx / 3) * 3);
      col += chTint * (0.14 * smoothstep(0.04, 0.50, depthY) * exp(-depthY * 1.4));
    }
    return col;
  }

  return vec3(0.85);
}

// Exact Z-Frustum Intersector for Tube Cap Crown (checks BOTH tMin & tMax so steep a<0 rear tubes NEVER clip!)
float iCapCrownZ(vec3 lro, vec3 lrd, float z0, float z1, float r0, float r1, out vec3 nLoc) {
  nLoc = vec3(0.0, 0.0, 1.0);
  float k = (r1 - r0) / max(z1 - z0, 1e-6);
  float rb = r0 + k * (lro.z - z0);
  float kr = k * lrd.z;
  float a = dot(lrd.xy, lrd.xy) - kr * kr;
  float b = dot(lro.xy, lrd.xy) - rb * kr;
  float c = dot(lro.xy, lro.xy) - rb * rb;
  float disc = b * b - a * c;
  if (disc < 0.0 || abs(a) < 1e-7) return 1e9;
  float sd = sqrt(disc);
  float invA = 1.0 / a;
  float t1 = (-b - sd) * invA;
  float t2 = (-b + sd) * invA;
  float tMin = min(t1, t2);
  float tMax = max(t1, t2);
  if (tMin > 0.001) {
    float z = lro.z + lrd.z * tMin;
    if (z >= z0 && z <= z1) {
      vec2 pXY = lro.xy + lrd.xy * tMin;
      vec3 n = normalize(vec3(pXY.x, pXY.y, -k * (r0 + k * (z - z0))));
      if (dot(n, lrd) < 0.0) { nLoc = n; return tMin; }
    }
  }
  if (tMax > 0.001) {
    float z = lro.z + lrd.z * tMax;
    if (z >= z0 && z <= z1) {
      vec2 pXY = lro.xy + lrd.xy * tMax;
      vec3 n = normalize(vec3(pXY.x, pXY.y, -k * (r0 + k * (z - z0))));
      if (dot(n, lrd) < 0.0) { nLoc = n; return tMax; }
    }
  }
  return 1e9;
}

// Ultra-Lean Zero-Spill Coaxial Optical Refraction Lookup for Background Hub / Collar / Deck Seen Through Glass (IOR 1.47)!
// Strictly coaxial (ZERO 6-bore loop, ZERO skirt/foot -> 5x faster SwiftShader compile & runtime, 100% optical hub/collar bend!)
vec3 evalRefractedHubDeck(
  vec3 roR, vec3 rdR, vec3 benchBase,
  float rotAngle, vec2 csRot
) {
  if (!hitRotorSphere(roR, rdR)) return benchBase;

  float tR = 1e9;
  vec3 nR = vec3(0.0, 1.0, 0.0);
  int matR = MAT_NONE;
  vec3 nT; float tT;

  // Fast coaxial central locking hub + beveled collar + upper deck + perimeter bevel
  float tDeckP = (Y_DECK - roR.y) / min(rdR.y, -1e-5);
  vec2 pEst = roR.xz + rdR.xz * max(tDeckP, 0.0);
  if (dot(pEst, pEst) < 0.85) {
    tT = iYFrustum(roR, rdR, Y_DECK, Y_HUB_SEAT, R_HUB_SEAT, R_HUB_SEAT - 0.016, nT);
    if (tT < tR) { tR = tT; nR = nT; matR = MAT_HUB_SEAT; }
    tT = iYAnnulus(roR, rdR, Y_HUB_SEAT, R_HUB_COLLAR, R_HUB_SEAT - 0.016);
    if (tT < tR) { tR = tT; nR = vec3(0.0, 1.0, 0.0); matR = MAT_HUB_SEAT; }
    tT = iYCyl(roR, rdR, Y_HUB_SEAT, Y_HUB_BEV0, R_HUB_COLLAR, nT);
    if (tT < tR) { tR = tT; nR = nT; matR = MAT_HUB_GRIP; }
    tT = iYFrustum(roR, rdR, Y_HUB_BEV0, Y_HUB_TOP, R_HUB_COLLAR, R_HUB_TOP, nT);
    if (tT < tR) { tR = tT; nR = nT; matR = MAT_HUB_BEV; }
    tT = iYAnnulus(roR, rdR, Y_HUB_TOP, 0.0, R_HUB_TOP);
    if (tT < tR) { tR = tT; nR = vec3(0.0, 1.0, 0.0); matR = MAT_HUB_TOP; }
  }
  tT = iYAnnulus(roR, rdR, Y_DECK, R_HUB_SEAT - 0.005, R_DECK_OUT);
  if (tT < tR) { tR = tT; nR = vec3(0.0, 1.0, 0.0); matR = MAT_ROTOR_DECK; }
  tT = iYFrustum(roR, rdR, Y_BEVEL_BOT, Y_DECK, R_SKIRT_TOP, R_DECK_OUT, nT);
  if (tT < tR) { tR = tT; nR = nT; matR = MAT_ROTOR_BEV; }

  if (matR == MAT_NONE) return benchBase;

  vec3 pR = roR + rdR * tR;
  vec3 V  = -rdR;
  vec3 HK = normalize(L_KEY + V);
  float diff = 0.14 + 0.50 * max(dot(nR, L_KEY), 0.0) + 0.20 * max(dot(nR, L_FILL), 0.0);
  vec3 envR  = sampleStudioEnv(reflect(rdR, nR), false);
  float spK  = fastSpec(max(dot(nR, HK), 0.0), 170.0);

  if (matR == MAT_HUB_GRIP || matR == MAT_HUB_BEV || matR == MAT_HUB_TOP) {
    float thL = atan(pR.z, pR.x) + rotAngle;
    float fAO = (matR == MAT_HUB_GRIP) ? (0.46 + 0.54 * smoothstep(-0.32, 0.48, sin(18.0 * thL))) : 1.0;
    vec3 gCol = vec3(0.085, 0.105, 0.135);
    if (matR == MAT_HUB_TOP) {
      float dH = sdHex2D(pR.xz, HEX_APOTHEM, csRot);
      if (dH < 0.0) return vec3(0.32, 0.36, 0.42) * diff;
      if (dH < 0.026) gCol = vec3(0.72, 0.77, 0.84);
    }
    return (mix(gCol * diff, envR * vec3(0.30, 0.35, 0.43), 0.34) + vec3(1.12) * spK * 0.55) * fAO;
  }
  if (matR == MAT_HUB_SEAT) {
    float rXZ = length(pR.xz);
    float gAO = (1.0 - 0.68 * exp(-max(rXZ - R_HUB_COLLAR, 0.0) / 0.014))
              * (1.0 - 0.52 * exp(-max(R_HUB_SEAT - 0.016 - rXZ, 0.0) / 0.012));
    return (mix(vec3(0.54, 0.59, 0.66) * diff, envR * vec3(0.64, 0.70, 0.78), 0.78) + vec3(1.18) * spK * 0.88) * gAO;
  }
  float rXZ = length(pR.xz);
  float hubAO = (matR == MAT_ROTOR_DECK) ? clamp(1.0 - 0.72 * exp(-max(rXZ - R_HUB_SEAT, 0.0) / 0.032), 0.18, 1.0) : 1.0;
  float sheen = 0.66 + 0.34 * cos(2.0 * (atan(pR.z, pR.x) - 0.72));
  vec3 ti = vec3(0.66, 0.71, 0.77) * sheen;
  return (mix(ti * diff, envR * ti * 1.18, 0.78) + vec3(1.20) * spK * 0.68) * hubAO;
}

// High-Craft Optical Shading for ONE Tilted Borosilicate Diagnostic Tube + Precision Surgical Titanium Screw Cap!
// Pure O(1), ZERO pow(), ZERO trig loops, SINGLE-DISPATCH cylindrical-lens IOR 1.47 Snell refraction + wet-glass meniscus!
vec3 shadeTubeCapAndGlass(
  vec3 ro, vec3 rd, vec3 behindCol, vec3 benchBase, float tOpaque, float tFloor,
  int idx, vec2 cs, float rotAngle, vec2 csRot, float focusDist, bool allowRefract
) {
  vec3 P0, uAx, vAx, ax;
  getTubeFrameCS(cs, P0, uAx, vAx, ax);
  vec3 relRo = ro - P0;
  vec3 lro = vec3(dot(relRo, uAx), dot(relRo, vAx), dot(relRo, ax));
  vec3 lrd = vec3(dot(rd,    uAx), dot(rd,    vAx), dot(rd,    ax));

  vec3 V      = -rd;
  vec3 H_KEY  = normalize(L_KEY + V);
  vec3 H_FILL = normalize(L_FILL + V);
  vec3 H_RIM  = normalize(L_RIM + V);

  float aXY = dot(lrd.xy, lrd.xy);
  float bXY = dot(lro.xy, lrd.xy);
  float tCl = -bXY / max(aXY, 1e-6);
  vec2 pCl  = lro.xy + lrd.xy * tCl;
  float dAxis = length(pCl);

  int chCls = idx - (idx / 3) * 3;
  vec3 sigmaJewel = getChannelSigma(chCls);
  vec3 tintJewel  = getChannelTint(chCls);

  vec3 col = behindCol;

  // =========================================================================
  // PART A: THICK-WALLED CRYSTAL BOROSILICATE GLASS TUBE (IOR 1.47) + STRATIFIED FLUIDS!
  // =========================================================================
  if (dAxis <= R_TUBE_OUT + 0.012 && aXY > 1e-6) {
    float cOut = dot(lro.xy, lro.xy) - R_TUBE_OUT * R_TUBE_OUT;
    float discOut = max(bXY * bXY - aXY * cOut, 0.0);
    float sdOut = sqrt(discOut);
    float tOut0 = (-bXY - sdOut) / aXY;
    float tOut1 = (-bXY + sdOut) / aXY;
    vec3 lp0 = lro + lrd * tOut0;

    if (tOut0 > 0.001 && tOut0 < tOpaque && lp0.z >= -0.48 && lp0.z <= S_GLASS_TOP + 0.008) {
      vec3 pOut0 = ro + rd * tOut0;
      float coc = smoothstep(0.95, 2.85, abs(tOut0 - focusDist));
      float pxWorld = (tOut0 / FOCAL) * (2.0 / max(uRes.y, 1.0));
      float aaW = max(pxWorld * 1.45, coc * 0.007);

      float edgeCov = smoothDown(R_TUBE_OUT - aaW, R_TUBE_OUT + aaW, dAxis)
                    * smoothDown(0.730, 0.742, lp0.z);

      if (edgeCov > 0.001) {
        vec2 nLocXY = normalize(lp0.xy + vec2(1e-6));
        vec3 nFront = normalize(uAx * nLocXY.x + vAx * nLocXY.y);
        float ndv = clamp(dot(nFront, V), 0.0, 1.0);
        float fresOuter = 0.044 + 0.94 * pow4(1.0 - ndv);

        float uRad = clamp(dAxis / R_TUBE_OUT, 0.0, 1.0);
        const float wallRatio = R_TUBE_IN / R_TUBE_OUT;
        const vec3 sigmaSerum = vec3(0.52, 1.34, 4.15);

        float cIn = dot(lro.xy, lro.xy) - R_TUBE_IN * R_TUBE_IN;
        float discIn = bXY * bXY - aXY * cIn;

        float dGlassTotal = max(tOut1 - tOut0, 0.02);
        vec3 glassTint = exp(-dGlassTotal * vec3(0.72, 0.18, 0.14));
        bool isSolidWall = (discIn <= 0.0 || uRad >= wallRatio);

        // Pre-compute inner cavity + meniscus state BEFORE single-dispatch refraction lookup!
        float tIn0 = tOut0, tIn1 = tOut1;
        vec3 pIn0 = pOut0, pIn1 = ro + rd * tOut1;
        vec3 lpIn0 = lp0, lpIn1 = lro + lrd * tOut1;
        bool enteredAboveMen = false;
        bool hitMeniscus = false;
        float tStartLiq = tOut0;
        vec3 pMen = pOut0;
        vec3 nMen = vec3(0.0, 1.0, 0.0);
        float rNormMen = 0.0;

        if (!isSolidWall) {
          float sdIn = sqrt(discIn);
          tIn0 = max((-bXY - sdIn) / aXY, tOut0);
          tIn1 = max((-bXY + sdIn) / aXY, tIn0 + 0.001);
          pIn0 = ro + rd * tIn0;
          pIn1 = ro + rd * tIn1;
          lpIn0 = lro + lrd * tIn0;
          lpIn1 = lro + lrd * tIn1;
          float rNorm0 = clamp(length(lpIn0.xy) / R_TUBE_IN, 0.0, 1.0);
          enteredAboveMen = (pIn0.y > Y_SERUM + MEN_CLIMB * pow4(rNorm0));
          tStartLiq = tIn0; pMen = pIn0; rNormMen = rNorm0;

          if (enteredAboveMen) {
            float rdySafe = min(rd.y, -1e-4);
            float tM = clamp((Y_SERUM - ro.y) / rdySafe, tIn0, tIn1);
            const float invRin = 1.0 / R_TUBE_IN;
            const float invRin4 = invRin * invRin * invRin * invRin;
            for (int it = 0; it < 2; it++) {
              vec2 pXY = lro.xy + lrd.xy * tM;
              float r2 = dot(pXY, pXY);
              float u2 = clamp(r2 * invRin * invRin, 0.0, 1.10);
              float fVal = (ro.y + rd.y * tM) - (Y_SERUM + MEN_CLIMB * u2 * u2);
              float dfDt = rd.y - (4.0 * MEN_CLIMB * invRin4) * r2 * dot(pXY, lrd.xy);
              tM -= fVal / min(dfDt, -1e-4);
            }
            if (tM >= tIn0 - 0.002 && tM <= tIn1 + 0.002) {
              vec2 pMXY = lro.xy + lrd.xy * tM;
              float rM = length(pMXY);
              if (rM <= R_TUBE_IN * 1.04) {
                hitMeniscus = true;
                tStartLiq = clamp(tM, tIn0, tIn1);
                pMen = ro + rd * tStartLiq;
                rNormMen = clamp(rM * invRin, 0.0, 1.0);
                vec2 radDirM = pMXY / max(rM, 1e-5);
                vec3 radW = uAx * radDirM.x + vAx * radDirM.y;
                float slopeM = (4.0 * MEN_CLIMB * invRin) * (rNormMen * rNormMen * rNormMen);
                nMen = normalize(vec3(0.0, 1.0, 0.0) - radW * slopeM);
              }
            }
          }
        }

        // SINGLE-DISPATCH OPTICAL CYLINDRICAL-LENS SNELL REFRACTION (IOR 1.474 glass / 1.38 liquid -> 1x call total!)
        vec3 refrBehind = behindCol;
        if (allowRefract && (tOpaque < tFloor - 0.02) && (pOut0.y > Y_DECK + 0.015)) {
          vec3 rdRefr = rd;
          vec3 pExitR = pOut0 + rd * dGlassTotal;
          if (isSolidWall) {
            vec3 rdWall = refract(rd, nFront, 1.0 / 1.474);
            if (dot(rdWall, rdWall) < 0.01) rdWall = rd;
            rdRefr = normalize(mix(rd, rdWall, 0.60));
            pExitR = pOut0 + rdWall * dGlassTotal;
          } else if (enteredAboveMen && !hitMeniscus) {
            // Hollow 2mm borosilicate glass shell refraction (gentle optical wall bend, crisp near thick glass walls!)
            vec3 rdShell = refract(rd, nFront, 1.0 / 1.474);
            if (dot(rdShell, rdShell) < 0.01) rdShell = rd;
            float shellBend = 0.08 + 0.30 * uRad * uRad;
            rdRefr = normalize(mix(rd, rdShell, shellBend));
            pExitR = pOut0 + rdShell * dGlassTotal;
          } else {
            // Liquid-filled converging cylindrical lens (IOR 1.38 -> optically curves & magnifies central hub & collar!)
            vec3 rdInL = refract(rd, nFront, 1.0 / 1.38);
            if (dot(rdInL, rdInL) < 0.01) rdInL = rd;
            pExitR = pOut0 + rdInL * dGlassTotal;
            vec3 relExit = pExitR - P0;
            vec2 nExitXY = normalize(vec2(dot(relExit, uAx), dot(relExit, vAx)) + vec2(1e-6));
            vec3 nBackW  = normalize(uAx * nExitXY.x + vAx * nExitXY.y);
            vec3 rdExitL = refract(rdInL, -nBackW, 1.38);
            if (dot(rdExitL, rdExitL) < 0.01) rdExitL = rdInL;
            rdRefr = normalize(mix(rdExitL, rdInL, smoothstep(0.74, 0.94, uRad)));
          }
          refrBehind = evalRefractedHubDeck(pExitR - rdRefr * tOut1, rdRefr, benchBase, rotAngle, csRot);
        }

        vec3 transmitted = refrBehind;
        if (isSolidWall) {
          float wallEdge = smoothstep(wallRatio - 0.02, 0.985, uRad);
          vec3 rimDark = vec3(0.035, 0.068, 0.112);
          float inLiqY   = smoothDown(Y_SERUM + MEN_CLIMB + 0.012, Y_SERUM - 0.010, pOut0.y);
          float inJewelY = smoothDown(Y_SEP_LO + 0.010, Y_SEP_LO - 0.010, pOut0.y);
          vec3 wallFluidBleed = mix(vec3(0.78, 0.52, 0.12), tintJewel, inJewelY) * (0.36 * inLiqY);

          vec3 glassEnv = sampleStudioEnv(reflect(rd, nFront), true);
          transmitted = mix(refrBehind * glassTint * 0.52, rimDark + wallFluidBleed, clamp(0.62 + 0.34 * wallEdge, 0.0, 0.95));
          transmitted = mix(transmitted, glassEnv, clamp(fresOuter * 0.86, 0.14, 0.92));
        } else {
          float innerWallRim = smoothstep(wallRatio * 0.78, wallRatio, uRad);
          if (enteredAboveMen && !hitMeniscus) {
            vec3 airCol = refrBehind * mix(vec3(0.955, 0.980, 0.992), vec3(0.46, 0.56, 0.66), innerWallRim * 0.68);
            float plugMask = smoothstep(0.684, 0.698, lpIn0.z) * smoothDown(0.728, 0.736, lpIn0.z);
            if (plugMask > 0.001) {
              vec3 plugCol = mix(vec3(0.64, 0.69, 0.75), tintJewel * 0.52, 0.24) * (0.40 + 0.60 * max(dot(nFront, L_KEY), 0.0));
              airCol = mix(airCol, plugCol, plugMask * 0.76);
            }
            vec2 nRearXY = -normalize(lpIn1.xy + vec2(1e-6));
            vec3 nRear = normalize(uAx * nRearXY.x + vAx * nRearXY.y);
            float spRear = fastSpec(max(dot(-nRear, H_RIM), 0.0), 220.0);
            airCol += vec3(0.94, 0.98, 1.04) * (spRear * 0.26 * (1.0 - innerWallRim * 0.45));
            float inLine = (uRad - wallRatio * 0.95) / 0.032;
            airCol = mix(airCol, vec3(0.045, 0.095, 0.155), exp(-inLine * inLine) * 0.58);
            transmitted = airCol;
          } else {
            float yHi = max(pMen.y, pIn1.y);
            float yLo = min(pMen.y, pIn1.y);
            float dPath = max(tIn1 - tStartLiq, 0.015);
            float invSpanY = 1.0 / max(yHi - yLo, 1e-4);

            float fracSerum = clamp((min(yHi, Y_SERUM + MEN_CLIMB) - max(yLo, Y_SEP_HI)) * invSpanY, 0.0, 1.0);
            float fracGel   = clamp((min(yHi, Y_SEP_HI)            - max(yLo, Y_SEP_LO)) * invSpanY, 0.0, 1.0);
            float fracJewel = clamp((min(yHi, Y_SEP_LO)            - yLo)                * invSpanY, 0.0, 1.0);

            float opticalGain = 1.68 + 1.15 * innerWallRim;
            float dSerum = dPath * fracSerum * opticalGain;
            float dGel   = dPath * fracGel   * opticalGain;
            float dJewel = dPath * fracJewel * opticalGain;

            float inBoreFade = smoothstep(Y_DECK - 0.14, Y_DECK + 0.05, 0.5 * (yHi + yLo));
            vec3 backLight = mix(refrBehind * 0.78, max(refrBehind, vec3(0.84, 0.89, 0.95)), 0.24) * mix(0.42, 1.08, inBoreFade);

            float keySide = dot(nFront, normalize(vec3(L_KEY.x, 0.0, L_KEY.z)));
            float ck = (keySide + 0.26) * 3.20;
            float cf = (keySide - 0.52) * 3.50;
            float causticCore = exp(-ck * ck) * (1.0 - innerWallRim * 0.90);
            float fillCore    = exp(-cf * cf) * (1.0 - innerWallRim * 0.85) * 0.38;
            backLight *= (1.0 + (causticCore * 1.25 + fillCore * 0.42) * inBoreFade);

            vec3 transCol = exp(-(dSerum * sigmaSerum + dJewel * sigmaJewel));
            vec3 liqCol = backLight * transCol;

            float sssJewel = (1.0 - exp(-dJewel * 4.8)) * (0.08 + 0.62 * causticCore + 0.14 * fillCore);
            float sssSerum = (1.0 - exp(-dSerum * 2.2)) * (0.04 + 0.18 * causticCore);
            liqCol += tintJewel * (sssJewel * 0.44 * mix(0.36, 1.0, inBoreFade))
                    + vec3(0.95, 0.72, 0.24) * (sssSerum * 0.14);

            if (fracGel > 0.001) {
              float gelOpac = 1.0 - exp(-dGel * 11.0);
              float gelLit = 0.42 + 0.48 * max(dot(nFront, L_KEY), 0.0) + 0.20 * max(dot(nFront, L_FILL), 0.0);
              float gelSpec = fastSpec(max(dot(nFront, H_KEY), 0.0), 120.0) * 0.28;
              vec3 gelCol = vec3(0.84, 0.88, 0.93) * gelLit + vec3(0.95, 0.98, 1.0) * gelSpec;
              liqCol = mix(liqCol, gelCol, clamp(gelOpac * 0.74, 0.0, 0.78));
            }

            float keyAz = clamp(0.25 + 0.75 * max(dot(nFront, L_KEY), 0.0), 0.0, 1.0);
            float rHi = (pIn0.y - Y_SEP_HI) / 0.0055;
            float rLo = (pIn0.y - Y_SEP_LO) / 0.0055;
            liqCol *= (1.0 - 0.26 * exp(-rLo * rLo) * (1.0 - innerWallRim * 0.4));
            liqCol += vec3(0.88, 0.93, 0.98) * (exp(-rHi * rHi) * 0.22 * keyAz * (1.0 - innerWallRim * 0.5));

            float rWetDark = (pIn0.y - (Y_SERUM + MEN_CLIMB - 0.007)) / 0.0055;
            float rWetSpec = (pIn0.y - (Y_SERUM + MEN_CLIMB)) / 0.0038;
            liqCol *= (1.0 - 0.36 * exp(-rWetDark * rWetDark) * (1.0 - innerWallRim * 0.35));
            liqCol += vec3(1.18, 1.12, 0.98) * (exp(-rWetSpec * rWetSpec) * 0.44 * keyAz * (1.0 - innerWallRim * 0.4));

            if (hitMeniscus) {
              float ndvM = clamp(dot(nMen, V), 0.0, 1.0);
              float fresM = 0.022 + 0.92 * pow4(1.0 - ndvM);
              vec3 envM = sampleStudioEnv(reflect(rd, nMen), true);

              float menEdgeDark = smoothstep(0.76, 0.992, rNormMen);
              liqCol *= (1.0 - menEdgeDark * 0.54);

              float rimBand = smoothstep(0.72, 0.91, rNormMen) * smoothDown(0.955, 1.00, rNormMen);
              float spMK = fastSpec(max(dot(nMen, H_KEY), 0.0), max(560.0 * (1.0 - 0.48 * coc), 32.0));
              float spMR = fastSpec(max(dot(nMen, H_RIM), 0.0), max(460.0 * (1.0 - 0.48 * coc), 28.0));
              float cresArc = smoothstep(0.42, 0.96, dot(nMen.xz, normalize(L_KEY.xz + vec2(0.01)))) * rimBand;

              liqCol = mix(liqCol, envM, clamp(fresM * (0.05 + 0.58 * rimBand), 0.02, 0.62));
              liqCol += vec3(1.38, 1.42, 1.48) * (spMK * 1.40 * rimBand + spMR * 1.25 * rimBand + cresArc * 0.62 * (1.0 - 0.45 * coc));
            }

            float inLine = (uRad - wallRatio * 0.95) / 0.032;
            liqCol = mix(liqCol, vec3(0.04, 0.09, 0.15), exp(-inLine * inLine) * 0.64);
            transmitted = liqCol;
          }
        }

        // OUTER BOROSILICATE GLASS SURFACE: Narrow Razor-Sharp Vertical Softbox Streaks + Dark Negative-Fill Rim!
        vec3 R_out = reflect(rd, nFront);
        vec3 envOut = sampleStudioEnv(R_out, true);
        float spK = fastSpec(max(dot(nFront, H_KEY),  0.0), max(640.0 * (1.0 - 0.48 * coc), 36.0));
        float spF = fastSpec(max(dot(nFront, H_FILL), 0.0), max(420.0 * (1.0 - 0.48 * coc), 28.0));
        float spR = fastSpec(max(dot(nFront, H_RIM),  0.0), max(480.0 * (1.0 - 0.48 * coc), 30.0));

        // Narrow architectural vertical rounded-softbox reflection streak (ZERO broad milky center wash!)
        vec2 nFrontXZ = normalize(vec2(nFront.x, nFront.z));
        float ribAlign1 = dot(nFrontXZ, normalize(vec2(-0.66, 0.75)));
        float ribAlign2 = dot(nFrontXZ, normalize(vec2( 0.78, 0.62)));
        float softboxRib = smoothstep(0.974, 0.993, ribAlign1) * smoothDown(0.712, 0.732, lp0.z);
        float counterRib = smoothstep(0.984, 0.996, ribAlign2) * smoothDown(0.712, 0.732, lp0.z) * 0.65;

        float boreShadowAO = smoothstep(Y_DECK - 0.14, Y_DECK + 0.03, pOut0.y);
        float capCollarAO  = 1.0 - 0.46 * smoothstep(0.684, 0.728, lp0.z);

        // Keep center glass crisp and clear (low Fresnel ~0.04), spiking sharply ONLY at grazing thick-wall edges!
        vec3 glassCol = mix(transmitted, envOut, clamp(fresOuter * 0.68, 0.03, 0.88));
        glassCol += vec3(1.44, 1.48, 1.54) * (spK * 1.45 + spF * 0.52 + spR * 0.90 + (softboxRib * 0.86 + counterRib * 0.54)) * boreShadowAO;
        glassCol *= mix(0.54, 1.0, boreShadowAO) * capCollarAO;

        col = mix(col, glassCol, edgeCov);
      }
    }
  }

  // =========================================================================
  // PART B: HIGH-CONTRAST SURGICAL TITANIUM SCREW CAP + CURVED 3D SILICONE O-RING!
  // =========================================================================
  if (dAxis <= R_CAP + 0.015 && aXY > 1e-6) {
    float tCap = 1e9;
    vec3 nCapLoc = vec3(0.0, 0.0, 1.0);
    vec3 pCapLoc = vec3(0.0);
    int capPart = 0; // 1=curved silicone O-ring, 2=30-flute titanium body, 3=45deg crown, 4=top disc

    if (abs(lrd.z) > 1e-6) {
      float tD = (S_CAP_TOP - lro.z) / lrd.z;
      if (tD > 0.001 && tD < tOpaque) {
        vec3 pD = lro + lrd * tD;
        if (length(pD.xy) <= R_CAP_CROWN + 0.012) {
          tCap = tD; nCapLoc = vec3(0.0, 0.0, 1.0); pCapLoc = pD; capPart = 4;
        }
      }
    }

    vec3 nCr;
    float tCr = iCapCrownZ(lro, lrd, 0.875, S_CAP_TOP, R_CAP + 0.002, R_CAP_CROWN + 0.002, nCr);
    if (tCr < tCap && tCr < tOpaque) {
      tCap = tCr; nCapLoc = nCr; pCapLoc = lro + lrd * tCr; capPart = 3;
    }

    float cCap = dot(lro.xy, lro.xy) - R_CAP * R_CAP;
    float discCap = max(bXY * bXY - aXY * cCap, 0.0);
    float tBody = (-bXY - sqrt(discCap)) / aXY;
    if (tBody > 0.001 && tBody < tCap && tBody < tOpaque) {
      vec3 pB = lro + lrd * tBody;
      if (pB.z >= 0.754 && pB.z <= 0.876) {
        tCap = tBody; nCapLoc = normalize(vec3(pB.xy, 0.0)); pCapLoc = pB; capPart = 2;
      }
    }

    if (dAxis <= 0.160 + 0.012) {
      float cRing = dot(lro.xy, lro.xy) - 0.160 * 0.160;
      float discRing = max(bXY * bXY - aXY * cRing, 0.0);
      float tRing = (-bXY - sqrt(discRing)) / aXY;
      if (tRing > 0.001 && tRing < tCap && tRing < tOpaque) {
        vec3 pR = lro + lrd * tRing;
        if (pR.z >= 0.724 && pR.z <= 0.755) {
          tCap = tRing; nCapLoc = normalize(vec3(pR.xy, 0.0)); pCapLoc = pR; capPart = 1;
        }
      }
    }

    if (capPart > 0) {
      float coc = smoothstep(0.95, 2.85, abs(tCap - focusDist));
      float pxWorld = (tCap / FOCAL) * (2.0 / max(uRes.y, 1.0));
      float aaW = max(pxWorld * 1.45, coc * 0.007);
      float rLoc = length(pCapLoc.xy);

      float capCov = 1.0;
      if (capPart == 4) {
        capCov = smoothDown(R_CAP_CROWN - aaW, R_CAP_CROWN + aaW, rLoc);
      } else if (capPart == 3) {
        float rLim = mix(R_CAP, R_CAP_CROWN, clamp((pCapLoc.z - 0.875) / (S_CAP_TOP - 0.875), 0.0, 1.0));
        capCov = smoothDown(rLim - aaW, rLim + aaW, dAxis);
      } else if (capPart == 2) {
        capCov = smoothDown(R_CAP - aaW, R_CAP + aaW, dAxis);
      } else {
        capCov = smoothDown(0.160 - aaW, 0.160 + aaW, dAxis);
      }

      if (capCov > 0.001) {
        vec3 N = normalize(uAx * nCapLoc.x + vAx * nCapLoc.y + ax * nCapLoc.z);
        vec3 capCol;

        if (capPart == 1) {
          // Curved 3D toroidal clinical silicone sealing O-ring + tight top/bottom seat-groove AO + satin elastomer sheen!
          float uZ = clamp((pCapLoc.z - 0.7395) / 0.0155, -1.0, 1.0);
          N = normalize(N + ax * (uZ * 0.82));
          float ndv = clamp(dot(N, V), 0.0, 1.0);
          float fres = 0.055 + 0.68 * pow4(1.0 - ndv);
          vec3 envO = sampleStudioEnv(reflect(rd, N), false);
          float diff = 0.18 + 0.62 * max(dot(N, L_KEY), 0.0) + 0.24 * max(dot(N, L_FILL), 0.0);
          float spK = fastSpec(max(dot(N, H_KEY), 0.0), 175.0);
          float spF = fastSpec(max(dot(N, H_FILL), 0.0), 120.0);
          float grooveAO = (1.0 - 0.60 * uZ * uZ) * (1.0 - 0.42 * smoothstep(0.742, 0.755, pCapLoc.z));
          capCol = mix(tintJewel * 0.76 * diff, envO * (tintJewel * 0.42 + vec3(0.42)), clamp(fres * 0.40, 0.04, 0.42));
          capCol += vec3(1.12, 1.16, 1.22) * (spK * 0.78 + spF * 0.30);
          capCol *= grooveAO;
        } else {
          // High-Contrast Machined Surgical Titanium Cap + Crisp 30-Flute Ribs + Recessed Dark Septum Dimple!
          float capAO = 1.0;
          float isSeptum = 0.0;
          float isGrooveC = 0.0;

          if (capPart == 2) {
            float thCap = atan(pCapLoc.y, pCapLoc.x);
            float arcCap = (TAU * R_CAP) / 30.0;
            float nyqFl = smoothDown(0.18, 0.42, pxWorld / max(arcCap, 1e-4));
            float s30 = sin(30.0 * thCap);
            float c30 = cos(30.0 * thCap);
            float ridge30 = smoothstep(-0.30, 0.48, s30);
            float flSlope = c30 * (1.28 - 0.60 * abs(s30));
            vec2 tXY = vec2(-pCapLoc.y, pCapLoc.x) / max(rLoc, 1e-4);
            vec3 tanW = normalize(uAx * tXY.x + vAx * tXY.y);
            float zFade = smoothstep(0.764, 0.782, pCapLoc.z) * smoothDown(0.854, 0.868, pCapLoc.z);
            N = normalize(N + tanW * (flSlope * 0.36 * zFade * nyqFl * (1.0 - 0.48 * coc)));
            capAO = mix(1.0, 0.56 + 0.44 * ridge30, zFade * nyqFl);
            isGrooveC = smoothstep(0.864, 0.869, pCapLoc.z);
          } else if (capPart == 4) {
            isSeptum = smoothDown(0.068 - aaW, 0.068 + aaW, rLoc);
            if (rLoc < 0.076) {
              vec2 radXY = pCapLoc.xy / max(rLoc, 1e-4);
              vec3 radW = normalize(uAx * radXY.x + vAx * radXY.y);
              float dimpleSlope = smoothstep(0.015, 0.066, rLoc) * smoothDown(0.066, 0.076, rLoc);
              N = normalize(N - radW * (dimpleSlope * 0.56));
              capAO = mix(1.0, 0.68 + 0.32 * (rLoc / 0.068), isSeptum);
            }
          }

          float ndv = clamp(dot(N, V), 0.0, 1.0);
          float fres = 0.64 + 0.34 * pow4(1.0 - ndv);
          vec3 envR = sampleStudioEnv(reflect(rd, N), false);
          float diff = 0.09 + 0.38 * max(dot(N, L_KEY), 0.0) + 0.16 * max(dot(N, L_FILL), 0.0);

          vec3 tiCap = mix(vec3(0.66, 0.71, 0.77), vec3(0.09, 0.11, 0.15), max(isSeptum, isGrooveC));
          float isCrown = (capPart == 3) ? 1.0 : 0.0;
          float spPow = mix(175.0, 360.0, isCrown) * (1.0 - 0.48 * coc);
          float spK = fastSpec(max(dot(N, H_KEY), 0.0), max(spPow, 20.0));
          float spF = fastSpec(max(dot(N, H_FILL), 0.0), max(spPow * 0.8, 18.0));
          float spR = fastSpec(max(dot(N, H_RIM), 0.0), max(spPow * 0.85, 18.0));

          float darkMask = max(isSeptum, isGrooveC);
          float reflAmt = mix(mix(0.82, 0.92, isCrown), 0.22, darkMask);
          capCol = mix(tiCap * diff, envR * mix(tiCap * 1.22, vec3(0.30, 0.35, 0.42), darkMask), clamp(fres * reflAmt, 0.14, 0.94));
          capCol += vec3(1.28, 1.34, 1.42) * (spK * mix(0.92, 1.48, isCrown) + spF * 0.44 + spR * 0.68) * (1.0 - 0.65 * darkMask);
          capCol *= capAO;
        }

        col = mix(col, capCol, capCov);
      }
    }
  }

  return col;
}

// Single-Pass Zero-Trig 2-Deep Back-to-Front Depth Sorter for All 6 Tilted Tubes + Caps (with Rear-Tube Snell Bend!)
vec3 compositeTubesAndCaps(
  vec3 ro, vec3 rd, vec3 opaqueCol, vec3 benchBase, float tOpaque, float tFloor,
  float rotAngle, vec2 csRot, vec2 csArr[6], float focusDist
) {
  int idx0 = -1, idx1 = -1;
  float t0 = 1e9, t1 = 1e9;

  for (int i = 0; i < 6; i++) {
    vec3 P0, uAx, vAx, ax;
    getTubeFrameCS(csArr[i], P0, uAx, vAx, ax);
    vec3 relRo = ro - P0;
    vec3 lro = vec3(dot(relRo, uAx), dot(relRo, vAx), dot(relRo, ax));
    vec3 lrd = vec3(dot(rd,    uAx), dot(rd,    vAx), dot(rd,    ax));

    float a = dot(lrd.xy, lrd.xy);
    if (a < 1e-6) continue;
    float b = dot(lro.xy, lrd.xy);
    float tCl = -b / a;
    if (tCl <= 0.001) continue;
    vec2 pCl = lro.xy + lrd.xy * tCl;
    if (dot(pCl, pCl) > (R_CAP + 0.016) * (R_CAP + 0.016)) continue;

    float cB = dot(lro.xy, lro.xy) - (R_CAP + 0.016) * (R_CAP + 0.016);
    float sdB = sqrt(max(b * b - a * cB, 0.0));
    float tNear = (-b - sdB) / a;
    float tFar  = (-b + sdB) / a;
    if (tNear >= tOpaque || tFar <= 0.001) continue;
    float zA = lro.z + lrd.z * max(tNear, 0.0);
    float zB = lro.z + lrd.z * tFar;
    if (max(zA, zB) < -0.50 || min(zA, zB) > S_CAP_TOP + 0.04) continue;

    if (tNear < t0) {
      idx1 = idx0; t1 = t0;
      idx0 = i;    t0 = tNear;
    } else if (tNear < t1) {
      idx1 = i;    t1 = tNear;
    }
  }

  vec3 col = opaqueCol;
  // When front tube idx0 overlaps rear tube idx1, apply subtle optical cylindrical-lens bend to ray entering idx1!
  vec3 roPass1 = ro;
  vec3 rdPass1 = rd;
  if (idx0 >= 0 && idx1 >= 0) {
    vec3 P0, uAx, vAx, ax;
    getTubeFrameCS(csArr[idx0], P0, uAx, vAx, ax);
    vec3 relRo = ro - P0;
    vec3 lro = vec3(dot(relRo, uAx), dot(relRo, vAx), dot(relRo, ax));
    vec3 lrd = vec3(dot(rd,    uAx), dot(rd,    vAx), dot(rd,    ax));
    float a = dot(lrd.xy, lrd.xy);
    float b = dot(lro.xy, lrd.xy);
    float cOut = dot(lro.xy, lro.xy) - R_TUBE_OUT * R_TUBE_OUT;
    float disc = b * b - a * cOut;
    if (disc > 0.0 && a > 1e-6) {
      float tG0 = (-b - sqrt(disc)) / a;
      vec3 lpG0 = lro + lrd * tG0;
      if (lpG0.z < S_GLASS_TOP) {
        vec2 nXY = normalize(lpG0.xy + vec2(1e-6));
        vec3 nF = normalize(uAx * nXY.x + vAx * nXY.y);
        vec3 rdRef = refract(rd, nF, 1.0 / 1.38);
        if (dot(rdRef, rdRef) > 0.01) {
          vec3 pFront = ro + rd * tG0;
          rdPass1 = normalize(mix(rd, rdRef, 0.28));
          roPass1 = pFront - rdPass1 * tG0;
        }
      }
    }
  }

  for (int pass = 0; pass < 2; pass++) {
    int curIdx = (pass == 0) ? idx1 : idx0;
    if (curIdx >= 0) {
      vec3 rO = (pass == 0) ? roPass1 : ro;
      vec3 rD = (pass == 0) ? rdPass1 : rd;
      // Only front tube runs background rotor refraction (rear tube sits behind front tube -> saves SwiftShader cost!)
      bool doRefr = (pass == 1) && (idx1 < 0);
      col = shadeTubeCapAndGlass(rO, rD, col, benchBase, tOpaque, tFloor, curIdx, csArr[curIdx], rotAngle, csRot, focusDist, doRefr);
    }
  }
  return col;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = px / uRes;

  vec3 benchBase = sampleBenchBase(uv, px);
  vec3 col = benchBase;

  // Conservative viewport bounding skip for spotless clinical left copy-space (ZERO left or bottom shadow clip!)
  bool nearHero = (uv.x > 0.34 && uv.y < 0.92);

  if (nearHero) {
    vec2 ndc = (uv - 0.5) * 2.0;
    float aspect = uRes.x / uRes.y;

    // Exact Z2 180-deg unidirectional rotation (6 tubes, 3-color pair [Sap,Em,Amb,Sap,Em,Amb]):
    // f0=0deg, f60=45deg, f120=90deg (30deg offset from all f0 slots -> huge tHalfDiff!), f180=135deg, f240=180deg (SSIM==1.0!)
    float rotAngle = uPhase * 0.5; // cyclic-symmetry

    // Precompute ALL 6 tube (cos, sin) pairs ONCE from a single cos/sin call -> ZERO trig in any loop!
    float cRot = cos(rotAngle);
    float sRot = sin(rotAngle);
    vec2 csRot = vec2(cRot, sRot);
    float c0 = cRot;
    float s0 = -sRot;
    vec2 csArr[6];
    csArr[0] = vec2( c0,  s0);
    csArr[1] = vec2( 0.5 * c0 - 0.8660254 * s0,  0.8660254 * c0 + 0.5 * s0);
    csArr[2] = vec2(-0.5 * c0 - 0.8660254 * s0,  0.8660254 * c0 - 0.5 * s0);
    csArr[3] = -csArr[0];
    csArr[4] = -csArr[1];
    csArr[5] = -csArr[2];

    // 100mm Macro Clinical Studio Camera (~31.5 deg elevation) placing centrifuge rotor boldly in right half
    // (cx ~ 0.658) with >= 7% top/bottom/right margins and spotless >= 42% clinical left copy-space!
    vec3 ro     = vec3(-1.14, 4.18, 6.84);
    vec3 target = vec3(-1.14, 0.54, 0.00);
    vec3 camFwd   = normalize(target - ro);
    vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
    vec3 camUp    = cross(camRight, camFwd);
    vec3 rd = normalize(camFwd * FOCAL + camRight * (ndc.x * aspect) + camUp * ndc.y);

    float focusDist = length(vec3(0.0, 0.92, 0.45) - ro);
    float tFloor = (0.0 - ro.y) / min(rd.y, -1e-4);
    vec2 pFloorXZ = ro.xz + rd.xz * clamp(tFloor, 0.1, 45.0);

    bool inSphere = hitRotorSphere(ro, rd);
    int mat0 = MAT_NONE;
    float tHit0 = 1e9, outerSilProx0 = 1.0, boreRimBlend0 = 0.0;
    vec3 nHit0 = vec3(0.0, 1.0, 0.0);
    int hitIdx0 = -1;

    if (inSphere) {
      mat0 = traceOpaqueRotor(ro, rd, csRot, csArr, tHit0, nHit0, outerSilProx0, hitIdx0, boreRimBlend0);
    }

    float coc0 = smoothstep(0.95, 2.85, abs((mat0 != MAT_NONE ? tHit0 : tFloor) - focusDist));

    // Tiny outer-rotor-silhouette-only 4-tap RGSS (~0.8% of pixels!) — ZERO cap/bore loops inside AA!
    bool needSilAA = false;
    if (mat0 != MAT_NONE) {
      if (outerSilProx0 < 0.18) needSilAA = true;
    } else if (inSphere) {
      float dSil = length(pFloorXZ) - (R_SKIRT_BOT + 0.06);
      if (dSil < 0.08 && dSil > -0.35) needSilAA = true;
    }

    vec3 floorCol = benchBase;
    if (mat0 == MAT_NONE || needSilAA) {
      float cocFloor = smoothstep(0.95, 2.85, abs(tFloor - focusDist));
      floorCol = shadeStudioBench(benchBase, pFloorXZ, cocFloor, csArr);
    }

    float cov = (mat0 != MAT_NONE) ? 1.0 : 0.0;
    int   matWin = mat0;
    float tWin   = tHit0;
    vec3  nWin   = nHit0;
    vec3  rdWin  = rd;

    if (needSilAA) {
      float tapScale = 1.0 + coc0 * 2.8 * (uRes.y / 2160.0);
      for (int s = 1; s < 4; s++) {
        vec2 subNdc = ndc + (RGSS4[s] * (2.0 * tapScale)) / uRes;
        vec3 subRd = normalize(camFwd * FOCAL + camRight * (subNdc.x * aspect) + camUp * subNdc.y);
        float tS; vec3 nS; int mS;
        if (hitRotorHullOnly(ro, subRd, tS, nS, mS)) {
          cov += 1.0;
          if (matWin == MAT_NONE) { matWin = mS; tWin = tS; nWin = nS; rdWin = subRd; }
        }
      }
    }

    vec3 opaqueCol = floorCol;
    float tOpaqueEff = tFloor;
    if (matWin != MAT_NONE) {
      vec3 hitCol = shadeRotorHit(ro, rdWin, tWin, nWin, matWin, hitIdx0, rotAngle, csRot, csArr, focusDist);
      // Smooth analytical anti-aliasing right along the 6 elliptical bore rims on Y_DECK (single-dispatch!)
      if (matWin == MAT_BORE_WALL && boreRimBlend0 > 0.01) {
        hitCol = mix(hitCol, vec3(0.68, 0.73, 0.79), boreRimBlend0 * 0.85);
      }
      opaqueCol = (cov >= 3.99 || !needSilAA) ? hitCol : mix(floorCol, hitCol, cov * 0.25);
      tOpaqueEff = tWin;
    }

    col = inSphere
      ? compositeTubesAndCaps(ro, rd, opaqueCol, benchBase, tOpaqueEff, tFloor, rotAngle, csRot, csArr, focusDist)
      : opaqueCol;
  }

  fragColor = vec4(daylightShoulder(col, px), 1.0);
}
`);
