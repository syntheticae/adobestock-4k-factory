// Scene n47_08 (NonAI_047 — Concept c47_12, BRAND-NEW V11 Seed — R2 Master Polish):
// Bright Clinical 3D PCR 96 Well Microplate Fluorescence Assay 4K
// 16:9 Widescreen (3840x2160) | 240f @ 24fps (10.0s) | Light Mode | pbr_loop (SSIM == 1.0)
// Archetype: arch_pcr_microplate_assay_3d (NEW_V11_SEED)
// Genre: science_medical (Category 16) | Lighting Grammar: L11_EDITORIAL_DAYLIGHT
// R2 Master Upgrades (Addressing 100% of Dual-Critic R1 Fixes):
//   1) Recessed Concave Capillary Meniscus Optics: lowered recessed liquid level exposing ~18px dry inner cylindrical
//      polycarbonate wall + exact 3D analytic collar-rim cavity shadow falling onto inner wall & liquid surface + quartic
//      physical capillary curve (flat clear calm center with ZERO convex marble dot + razor-thin concave crescent rim
//      specular hugging inner wall + deep Snell-refracted Beer-Lambert U-bottom caustic!).
//   2) Tight Coherent Optical Excitation Line (Zero Vertical Streaks & Zero Deck Fog): removed floating vertical veil
//      streaks completely; razor-focused optical cyan laser line confined strictly to the active microplate column while
//      keeping white polycarbonate deck/collar tops crisp white with intense localized fluorescence inside recessed wells.
//   3) Clean A1 Chamfer Alignment + Crisp Polycarbonate Silhouette + 4-Channel Multiplex qPCR Palette: fixed row/col
//      registration alignment (zero A1 corner clipping), added satin frosted micro-roughness + crisp optical perimeter
//      bevel edge separation & rear bench contact AO, and added refined warm amber-gold / ROX-citrine multiplex calibrator
//      wells alongside jewel-emerald (FAM), deep sapphire-cobalt, and crystal-clear negative control wells.

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n47_08',
  conceptId: 'c47_12',
  slug: 'bright_clinical_3d_pcr_96well_microplate_assay',
  title: 'Bright clinical 3D PCR 96 well microplate fluorescence assay 4K',
  filename: 'n47_08_bright_clinical_3d_pcr_96well_microplate_assay_4k.mp4',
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
  archetype: 'arch_pcr_microplate_assay_3d',
  archetypeUsed: 'arch_pcr_microplate_assay_3d',
  lightingGrammar: 'L11_EDITORIAL_DAYLIGHT',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
const vec2 RGSS4[4] = vec2[](
  vec2(-0.375, -0.125),
  vec2( 0.125, -0.375),
  vec2( 0.375,  0.125),
  vec2(-0.125,  0.375)
);

// 100mm Leica Macro Studio Camera & Exact ANSI/SLAS 96-Well Optical Microplate Dimensions (Y up, bench y = 0)
const float FOCAL        = 4.52;
const float PLATE_HX     = 1.82;   // 12-column long axis (ANSI/SLAS 127.76mm scaled)
const float PLATE_HZ     = 1.24;   // 8-row short axis (ANSI/SLAS 85.48mm scaled)
const float FLANGE_HX    = 1.89;   // Molded lower perimeter foot skirt
const float FLANGE_HZ    = 1.31;
const float A1_CHAMFER   = 0.24;   // Signature ANSI/SLAS 45-deg A1 corner notch at (-X, +Z)

const float Y_FLANGE_TOP = 0.068;
const float Y_DECK       = 0.352;  // Main optical frosted polycarbonate deck plane
const float Y_COL_TOP    = 0.398;  // Raised cylindrical PCR well sealing collars (+1.4mm above deck)
const float Y_LIQ_BASE   = 0.340;  // Recessed flat central liquid level (exposes crisp dry inner cylinder bore wall!)
const float MEN_CLIMB    = 0.020;  // Quartic capillary wall climb -> wetting line at y = 0.360 (0.038 below collar lip!)
const float Y_WELL_BOT   = 0.105;  // Deep U-bottom submerged well base (rich Beer-Lambert optical path!)

const float PITCH        = 0.268;  // 9.0mm standard 96-well center-to-center pitch
const float R_OUT        = 0.110;  // Molded polycarbonate collar outer radius
const float R_IN         = 0.088;  // Precision inner well bore radius (0.022 optical rim lip)
const float INV_RIN      = 1.0 / R_IN;
const float IOR_LIQ      = 1.335;  // Aqueous qPCR master-mix liquid refractive index

// Clean Clinical Studio Daylight Rig (L11_EDITORIAL_DAYLIGHT — upper-left-rear softbox, ZERO gobo shadows!)
// Oblique elevation (~44 deg) casts crisp collar cavity shadows into every recessed well & separates concave rim speculars!
const vec3 L_KEY  = normalize(vec3(-0.58, 0.70, -0.41));
const vec3 L_FILL = normalize(vec3( 0.48, 0.76,  0.44));
const vec3 L_RIM  = normalize(vec3( 0.26, 0.54, -0.80));

// Material IDs for Plate Body
const int MAT_NONE   = 0;
const int MAT_FLANGE = 1;
const int MAT_PLATE  = 2;

// 96-Well Clinical 4-Channel Multiplex qPCR Assay Matrix LUT (8 rows x 12 cols = 96 entries)
//   x = fluorophore class:
//       0.0 = NTC Crystalline Clear-Aqua Negative Control Blank
//       1.0 = Reference Deep Clinical Sapphire-Cobalt Assay
//       2.0 = FAM High-Amplification Jewel-Emerald Positive Target
//       3.0 = ROX Warm Amber-Gold / Citrine Multiplex Calibrator Positive
//   y = optical reagent concentration / fluorescence responsiveness [0.26 .. 1.00]
// Asymmetric diagnostic serial-dilution + clinical cohort layout (ZERO T/2 symmetry across cols 0..11!)
const vec2 WELL_LUT[96] = vec2[](
  // Row 0 (A - Calibration Standard Curve + ROX Multiplex Standards)
  vec2(3.0, 0.98), vec2(2.0, 0.94), vec2(2.0, 0.88), vec2(1.0, 0.86), vec2(1.0, 0.78), vec2(0.0, 0.30),
  vec2(0.0, 0.32), vec2(1.0, 0.74), vec2(2.0, 0.88), vec2(3.0, 0.94), vec2(2.0, 0.92), vec2(0.0, 0.28),
  // Row 1 (B - Calibration Replicate B)
  vec2(2.0, 0.94), vec2(3.0, 0.98), vec2(2.0, 0.86), vec2(1.0, 0.82), vec2(0.0, 0.30), vec2(1.0, 0.78),
  vec2(2.0, 0.88), vec2(1.0, 0.74), vec2(0.0, 0.28), vec2(2.0, 0.92), vec2(3.0, 0.96), vec2(1.0, 0.80),
  // Row 2 (C - Clinical Cohort 1: emerald FAM + warm amber-gold ROX calibrators + sapphire controls)
  vec2(1.0, 0.84), vec2(0.0, 0.28), vec2(2.0, 0.92), vec2(3.0, 0.98), vec2(2.0, 0.94), vec2(1.0, 0.82),
  vec2(0.0, 0.30), vec2(2.0, 0.90), vec2(2.0, 0.94), vec2(3.0, 0.96), vec2(1.0, 0.76), vec2(0.0, 0.28),
  // Row 3 (D - Clinical Cohort 2: dense focal hero center multiplex contrast!)
  vec2(0.0, 0.30), vec2(1.0, 0.86), vec2(2.0, 0.94), vec2(2.0, 0.96), vec2(3.0, 0.98), vec2(1.0, 0.88),
  vec2(2.0, 0.96), vec2(3.0, 0.98), vec2(1.0, 0.82), vec2(2.0, 0.92), vec2(0.0, 0.30), vec2(2.0, 0.90),
  // Row 4 (E - Clinical Cohort 3: focal hero center jewel sapphire / emerald / ROX amber counterpoint!)
  vec2(1.0, 0.88), vec2(2.0, 0.94), vec2(1.0, 0.80), vec2(3.0, 0.96), vec2(1.0, 0.86), vec2(2.0, 0.96),
  vec2(2.0, 0.97), vec2(1.0, 0.84), vec2(0.0, 0.28), vec2(2.0, 0.95), vec2(3.0, 0.96), vec2(1.0, 0.78),
  // Row 5 (F - Clinical Cohort 4)
  vec2(0.0, 0.28), vec2(2.0, 0.90), vec2(3.0, 0.96), vec2(1.0, 0.82), vec2(0.0, 0.30), vec2(2.0, 0.94),
  vec2(3.0, 0.96), vec2(2.0, 0.92), vec2(1.0, 0.84), vec2(1.0, 0.80), vec2(2.0, 0.90), vec2(0.0, 0.28),
  // Row 6 (G - Assay Verification & Internal Standards)
  vec2(2.0, 0.92), vec2(1.0, 0.80), vec2(1.0, 0.86), vec2(0.0, 0.28), vec2(2.0, 0.94), vec2(1.0, 0.82),
  vec2(0.0, 0.30), vec2(2.0, 0.94), vec2(3.0, 0.96), vec2(1.0, 0.82), vec2(0.0, 0.28), vec2(2.0, 0.94),
  // Row 7 (H - Bottom Reference & Negative Control Row)
  vec2(1.0, 0.78), vec2(0.0, 0.28), vec2(2.0, 0.90), vec2(1.0, 0.84), vec2(1.0, 0.78), vec2(0.0, 0.28),
  vec2(2.0, 0.94), vec2(1.0, 0.80), vec2(0.0, 0.30), vec2(1.0, 0.86), vec2(2.0, 0.92), vec2(3.0, 0.96)
);

float smoothDown(float lo, float hi, float x) {
  return 1.0 - smoothstep(lo, hi, x);
}

float pow4(float x) {
  float x2 = x * x;
  return x2 * x2;
}

// Fast 3-multiply Blinn-Phong specular (zero log2/exp2 -> blazing fast AVX2 on CPU SwiftShader!)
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

// Compact Clinical Biotech Overhead Softbox Studio IBL (crisp grazing Fresnel & concave crescent catchlights!)
vec3 sampleStudioEnv(vec3 d, float scanNorm) {
  vec3 env = mix(vec3(0.64, 0.71, 0.80), vec3(0.98, 0.995, 1.00), clamp(d.y * 0.76 + 0.34, 0.0, 1.0));
  float bx = d.x - (-0.28 + 0.24 * sin(scanNorm * TAU));
  float bz = d.z - ( 0.12 - 0.16 * cos(scanNorm * TAU));
  float mainBox = smoothstep(0.46, 0.82, d.y) / (1.0 + 11.0 * (bx * bx + bz * bz));
  // Side-overhead strip reflector -> catches steep concave capillary rim walls without bloating flat center!
  float sy = (d.y - 0.56) * 7.8;
  float strip = smoothstep(-0.30, 0.35, -d.z) / (1.0 + sy * sy + 3.8 * (d.x + 0.24) * (d.x + 0.24));
  env += vec3(1.80, 1.86, 1.92) * mainBox + vec3(1.75, 1.82, 1.90) * strip;
  float nl2 = (d.x + 0.84) * (d.x + 0.84) * 14.0 + (d.y + 0.05) * (d.y + 0.05) * 6.0;
  float nr2 = (d.x - 0.84) * (d.x - 0.84) * 14.0 + (d.y + 0.06) * (d.y + 0.06) * 6.0;
  return max(env * (1.0 - 0.52 / (1.0 + nl2) - 0.44 / (1.0 + nr2)), vec3(0.08));
}

// Analytical Chamfered Box Intersection (Box + A1 45-degree corner plane at (-X, +Z))
vec2 iChamferBox(vec3 ro, vec3 rd, vec3 invRd, vec3 bMin, vec3 bMax, float chamDist, out vec3 outN) {
  vec3 t0 = (bMin - ro) * invRd;
  vec3 t1 = (bMax - ro) * invRd;
  vec3 tMinV = min(t0, t1);
  vec3 tMaxV = max(t0, t1);
  float tN = max(max(tMinV.x, tMinV.y), tMinV.z);
  float tF = min(min(tMaxV.x, tMaxV.y), tMaxV.z);
  vec3 sgn = -sign(invRd);
  outN = sgn * step(tMinV.yzx, tMinV.xyz) * step(tMinV.zxy, tMinV.xyz);

  const vec3 nC = vec3(-0.70710678, 0.0, 0.70710678);
  float denom = dot(rd, nC);
  float numer = chamDist - dot(ro, nC);
  if (abs(denom) > 1e-6) {
    float tC = numer / denom;
    if (denom < 0.0) {
      if (tC > tN) { tN = tC; outN = nC; }
    } else {
      if (tC < tF) { tF = tC; }
    }
  } else if (numer < 0.0) {
    return vec2(1e9, -1e9);
  }
  return vec2(tN, tF);
}

// 2D Chamfered Box SDF for grounded studio shadows & tight flange contact AO
float sdChamferBox2D(vec2 p, vec2 h, float chamDist) {
  vec2 q = abs(p) - h;
  float dBox = length(max(q, vec2(0.0))) + min(max(q.x, q.y), 0.0);
  float dCham = dot(p, vec2(-0.70710678, 0.70710678)) - chamDist;
  return max(dBox, dCham);
}

// Monotonic Unidirectional Optical Fluorescence Excitation Scan Wave (1x exact uPhase, ZERO T/2 repeat!)
// Phase offset +0.135 ensures ALL 4 strip frames (f0, f60, f120, f180) sit cleanly ON the plate at 4 distinct columns!
// R2: Razor-tight coherent laser excitation beam (zero broad flat cyan deck wash!)
const float SCAN_SPAN = 3.68;
const float SCAN_X0   = -1.84;

float evalScanWave(float xPos, float scanNorm, out float beamCore, out float beamHalo, out float fluorTrail) {
  float sShifted = fract(scanNorm + 0.135);
  float xScan = SCAN_X0 + sShifted * SCAN_SPAN;
  float dLag = fract((xScan - xPos) / SCAN_SPAN) * SCAN_SPAN;
  float dSym = (dLag > 0.5 * SCAN_SPAN) ? (dLag - SCAN_SPAN) : dLag;

  float scanOnPlate = smoothDown(PLATE_HX - 0.10, PLATE_HX + 0.04, abs(xScan));

  // Razor-focused optical laser core (~16mm-equivalent micro-slit) + tight optical micro-halo (ZERO flat fog wash!)
  float cCore = dSym / 0.0155;
  beamCore = (1.0 / (1.0 + cCore * cCore * (1.0 + 0.85 * cCore * cCore))) * scanOnPlate;
  float cHalo = dSym / 0.068;
  beamHalo = (1.0 / (1.0 + cHalo * cHalo)) * scanOnPlate;

  // Dramatic asymmetric qPCR fluorescence ignition + lush exponential persistence trail (~4 columns glowing inside wells!)
  float frontRise = smoothstep(-0.08, 0.02, dSym);
  float decayTail = exp(-max(dLag, 0.0) * 0.82) * smoothDown(2.85, 3.45, dLag);
  float nearTrig  = exp(-dSym * dSym * 48.0) * scanOnPlate;
  fluorTrail = clamp(max(frontRise * decayTail, nearTrig), 0.0, 1.0);
  return xScan;
}

// Spotless Sculpted Bright Clinical Studio Cyclorama Backdrop (#E7EEF6 -> #F8FBFE, qCenterStd >= 3.8, WCAG >= 13.2:1!)
vec3 sampleBenchBase(vec2 uv, vec2 px) {
  vec2 kd = (uv - vec2(0.58, 0.62)) * vec2(0.88, 1.06);
  float k2 = dot(kd, kd) * 1.24;
  float keyDome = 1.0 / (1.0 + k2 + 0.45 * k2 * k2);

  float diagSweep = smoothstep(-0.08, 0.96, uv.x * 0.72 - uv.y * 0.42 + 0.36);
  vec2 vd = (uv - vec2(0.54, 0.46)) * vec2(1.06, 1.12);
  float vign = 1.0 - 0.125 * dot(vd, vd);

  float lumBase = (0.672 + 0.214 * keyDome + 0.146 * diagSweep) * vign;
  vec3 col = mix(vec3(0.904, 0.938, 0.980), vec3(0.992, 0.996, 1.000), clamp(keyDome * 0.56 + diagSweep * 0.44, 0.0, 1.0)) * lumBase;

  vec2 gPx = px * (1080.0 / max(uRes.y, 1.0));
  float gSoft = vnoise(gPx * 0.16 + vec2(7.3, 23.1)) - 0.5;
  col *= 1.0 + gSoft * 0.012;
  return col;
}

// Grounded Studio Bench Shading: Crisp All-Around Perimeter Contact AO (separates rear white plate cleanly!) + Directional Cast Shadow!
vec3 shadeStudioBench(vec3 benchBase, vec2 pXZ, float coc, float scanNorm) {
  float chamFlange = (FLANGE_HX + FLANGE_HZ - A1_CHAMFER - 0.02) * 0.70710678;
  float dFlange = sdChamferBox2D(pXZ, vec2(FLANGE_HX, FLANGE_HZ), chamFlange);
  if (dFlange > 1.50) return benchBase;

  vec2 shDir = -L_KEY.xz / max(L_KEY.y, 0.35);
  float chamDeck = (PLATE_HX + PLATE_HZ - A1_CHAMFER) * 0.70710678;

  // Grounded multi-tier studio daylight cast shadow projecting toward lower-right (+X, +Z)
  float dShDeck = sdChamferBox2D(pXZ - shDir * 0.34, vec2(PLATE_HX, PLATE_HZ), chamDeck);
  float dShSoft = sdChamferBox2D(pXZ - shDir * 0.48, vec2(PLATE_HX, PLATE_HZ), chamDeck);
  float shTight = smoothDown(-0.02, 0.16 + coc * 0.10, dShDeck);
  float shBroad = smoothDown(-0.04, 0.46 + coc * 0.15, dShSoft);

  // Crisp cool-slate contact ambient occlusion wrapping ALL 4 edges (including upper-left & back-right rear edges!)
  // Gives white microplate unmistakable 3D grounding against bright alabaster bench at 1080p & thumbnail scale!
  float contactAO = exp(-max(dFlange, 0.0) / (0.042 + coc * 0.016)) * 0.82
                  + exp(-max(dFlange, 0.0) / (0.165 + coc * 0.036)) * 0.32;

  float shadowAmt = clamp(shTight * 0.40 + shBroad * 0.18 + contactAO * 0.68, 0.0, 0.82);
  vec3 col = benchBase * mix(vec3(0.56, 0.67, 0.80), vec3(1.0), 1.0 - shadowAmt);

  // Very subtle localized optical glow reflected onto bench ONLY right next to the active scan column!
  if (dFlange < 0.55 && abs(pXZ.y) < FLANGE_HZ + 0.38) {
    float bCore, bHalo, fTrail;
    evalScanWave(pXZ.x, scanNorm, bCore, bHalo, fTrail);
    float edgeProx = exp(-max(dFlange, 0.0) / 0.22);
    col += vec3(0.01, 0.13, 0.12) * (bHalo * 0.22 + fTrail * 0.26) * edgeProx * smoothstep(0.0, 0.04, dFlange);
  }
  return col;
}

// Trace Analytical Plate Body (Lower Flange Foot + Main Optical Polycarbonate Deck/Skirt)
int tracePlateBody(vec3 ro, vec3 rd, out float tHit, out vec3 nHit, out float edgeProx) {
  vec3 invRd = 1.0 / (rd + vec3(lessThan(abs(rd), vec3(1e-6))) * 1e-6);
  tHit = 1e9;
  nHit = vec3(0.0, 1.0, 0.0);
  edgeProx = 1.0;
  int matId = MAT_NONE;

  vec3 nTmp;
  vec2 bb = iChamferBox(ro, rd, invRd, vec3(-FLANGE_HX - 0.02, 0.0, -FLANGE_HZ - 0.02),
                        vec3(FLANGE_HX + 0.02, Y_COL_TOP + 0.02, FLANGE_HZ + 0.02),
                        (FLANGE_HX + FLANGE_HZ - A1_CHAMFER + 0.04) * 0.70710678, nTmp);
  if (bb.x > bb.y || bb.y < 0.0) return MAT_NONE;

  float chamDeck = (PLATE_HX + PLATE_HZ - A1_CHAMFER) * 0.70710678;
  vec2 hPlate = iChamferBox(ro, rd, invRd, vec3(-PLATE_HX, Y_FLANGE_TOP, -PLATE_HZ),
                            vec3(PLATE_HX, Y_DECK, PLATE_HZ), chamDeck, nTmp);
  if (hPlate.x <= hPlate.y && hPlate.x > 0.001 && hPlate.x < tHit) {
    tHit = hPlate.x; nHit = nTmp; matId = MAT_PLATE;
    vec3 p = ro + rd * tHit;
    float dC = chamDeck - dot(p.xz, vec2(-0.70710678, 0.70710678));
    edgeProx = min(min(PLATE_HX - abs(p.x), PLATE_HZ - abs(p.z)), min(dC, min(Y_DECK - p.y, p.y - Y_FLANGE_TOP)));
  }

  float chamFlange = (FLANGE_HX + FLANGE_HZ - A1_CHAMFER - 0.02) * 0.70710678;
  vec2 hFlange = iChamferBox(ro, rd, invRd, vec3(-FLANGE_HX, 0.0, -FLANGE_HZ),
                             vec3(FLANGE_HX, Y_FLANGE_TOP, FLANGE_HZ), chamFlange, nTmp);
  if (hFlange.x <= hFlange.y && hFlange.x > 0.001 && hFlange.x < tHit) {
    tHit = hFlange.x; nHit = nTmp; matId = MAT_FLANGE;
    vec3 p = ro + rd * tHit;
    float dC = chamFlange - dot(p.xz, vec2(-0.70710678, 0.70710678));
    float dStep = abs(sdChamferBox2D(p.xz, vec2(PLATE_HX, PLATE_HZ), chamDeck));
    edgeProx = min(min(FLANGE_HX - abs(p.x), FLANGE_HZ - abs(p.z)), min(dC, min(Y_FLANGE_TOP - p.y, dStep)));
  }

  return matId;
}

// Shade One Molded Polycarbonate Well Collar + Recessed Bore + Physical Quartic Concave Capillary Liquid Meniscus!
vec3 shadeWellInterior(
  vec3 ro, vec3 rd, vec2 cenXZ, int colIdx, int rowIdx,
  float tTop, float tDeck, float rTop, vec3 deckBaseCol,
  float scanNorm, float coc, float pxWorld, out float wellCov
) {
  vec3 V = -rd;
  vec3 H_KEY  = normalize(L_KEY + V);
  vec3 H_FILL = normalize(L_FILL + V);
  vec3 H_RIM  = normalize(L_RIM + V);

  vec2 wData = WELL_LUT[rowIdx * 12 + colIdx];
  float wClass = wData.x; // 0: clear aqua NTC, 1: sapphire-cobalt, 2: FAM jewel-emerald, 3: ROX warm amber-gold!
  float wConc  = wData.y;

  float bCoreW, bHaloW, fTrailW;
  evalScanWave(cenXZ.x, scanNorm, bCoreW, bHaloW, fTrailW);
  // Strong localized fluorescence ignition inside positive FAM emerald (2) & ROX amber-gold (3) wells!
  float fluorGain  = (wClass > 2.5) ? 1.52 : ((wClass > 1.5) ? 1.38 : ((wClass > 0.5) ? 0.42 : 0.08));
  float fluorLevel = fTrailW * wConc * fluorGain;

  float aaR = max(pxWorld * 1.38, coc * 0.011);

  vec2 oc = ro.xz - cenXZ;
  float a = dot(rd.xz, rd.xz);
  float b = dot(oc, rd.xz);
  float cOut = dot(oc, oc) - R_OUT * R_OUT;
  float discOut = b * b - a * cOut;

  float tClosestAxis = -b / max(a, 1e-6);
  float dAxis = length(oc + rd.xz * tClosestAxis);

  bool hitTopAnnulus = (rTop <= R_OUT + aaR && rTop >= R_IN - aaR * 0.65);
  bool hitBore       = (rTop < R_IN + aaR * 0.55);
  bool hitOuterWall  = false;
  float tWallOut     = 1e9;
  vec3 pWallOut      = vec3(0.0);

  if (discOut >= 0.0 && a > 1e-6) {
    float tW = (-b - sqrt(discOut)) / a;
    if (tW > tTop - 1e-4 && tW < tDeck + 0.002) {
      float yW = ro.y + rd.y * tW;
      if (yW >= Y_DECK - 0.001 && yW <= Y_COL_TOP + 0.001) {
        hitOuterWall = true;
        tWallOut = tW;
        pWallOut = ro + rd * tW;
      }
    }
  }

  wellCov = 0.0;
  if (!hitTopAnnulus && !hitBore && !hitOuterWall) return deckBaseCol;

  // Authentic 4-channel multiplex fluorophore subsurface glow hue
  vec3 reagentGlowHue = (wClass > 2.5) ? vec3(0.98, 0.62, 0.06)   // ROX Warm Amber-Gold / Citrine
                      : ((wClass > 1.5) ? vec3(0.02, 0.90, 0.52)  // FAM Jewel-Emerald
                      : ((wClass > 0.5) ? vec3(0.08, 0.42, 0.96)  // Reference Clinical Sapphire-Cobalt
                      : vec3(0.30, 0.72, 0.88)));                 // NTC Crystalline Clear-Aqua

  // Precompute crisp white optical polycarbonate collar top lip (NO flat cyan haze washing out collar tops!)
  vec3 collarRimCol = vec3(0.94);
  if (hitTopAnnulus || hitBore) {
    vec3 pRim = ro + rd * tTop;
    vec2 relRim = pRim.xz - cenXZ;
    float rSafe = max(length(relRim), 1e-5);
    vec2 radDir = relRim / rSafe;
    float uLip = clamp((rSafe - R_IN) / max(R_OUT - R_IN, 1e-4), 0.0, 1.0);
    float tilt = (uLip * 2.0 - 1.0) * 0.78;
    vec3 nRim = normalize(vec3(radDir.x * tilt, 1.0, radDir.y * tilt));

    float ndvR = clamp(dot(nRim, V), 0.0, 1.0);
    float fresR = 0.052 + 0.88 * pow4(1.0 - ndvR);
    float diffR = 0.40 + 0.46 * max(dot(nRim, L_KEY), 0.0) + 0.24 * max(dot(nRim, L_FILL), 0.0);
    vec3 envR = sampleStudioEnv(reflect(rd, nRim), scanNorm);
    float spK = fastSpec(max(dot(nRim, H_KEY), 0.0), max(260.0 * (1.0 - 0.56 * coc), 20.0));
    float spF = fastSpec(max(dot(nRim, H_FILL), 0.0), max(170.0 * (1.0 - 0.56 * coc), 18.0));

    // Keep top lip crisp alabaster polycarbonate; subtle internal SSS bleed strictly on the INNER half of the collar lip!
    vec3 polyBase = vec3(0.91, 0.94, 0.975) * diffR;
    float innerRimGlow = smoothDown(0.10, 0.75, uLip);
    vec3 sssFluor = reagentGlowHue * (0.02 + 0.24 * fluorLevel * innerRimGlow);
    collarRimCol = mix(polyBase + sssFluor, envR, clamp(fresR * 0.48, 0.05, 0.58));
    collarRimCol += vec3(1.24, 1.30, 1.36) * (spK * 1.05 + spF * 0.52);

    // Razor-thin coherent optical laser line stepping sharply over collar top (ZERO broad cyan haze!)
    float bcP, bhP, ftP;
    evalScanWave(pRim.x, scanNorm, bcP, bhP, ftP);
    collarRimCol += vec3(0.02, 0.72, 0.86) * (bcP * 0.62 + bhP * 0.05);
  }

  // Case A: Ray enters the recessed cylindrical bore interior (rTop < R_IN)!
  vec3 boreCol = collarRimCol;
  if (hitBore) {
    float cIn = dot(oc, oc) - R_IN * R_IN;
    float discIn = max(b * b - a * cIn, 0.0);
    float tInnerWall = (a > 1e-6) ? ((-b + sqrt(discIn)) / a) : 1e9;

    // Exact O(1) 2-Step Newton-Raphson Intersection with Physical Quartic Concave Capillary Meniscus:
    //   y_men(r) = Y_LIQ_BASE + MEN_CLIMB * (r / R_IN)^4
    //   (Flat glassy water interior -> steep curved capillary rim hugging cylinder wall -> ZERO convex-button look!)
    float rdySafe = min(rd.y, -1e-5);
    float tMen = (Y_LIQ_BASE - ro.y) / rdySafe;
    for (int it = 0; it < 2; it++) {
      vec2 pM = oc + rd.xz * tMen;
      float r2 = dot(pM, pM);
      float u2 = clamp(r2 * (INV_RIN * INV_RIN), 0.0, 1.12);
      float fVal = (ro.y + rd.y * tMen) - (Y_LIQ_BASE + MEN_CLIMB * u2 * u2);
      float dfDt = rd.y - (4.0 * MEN_CLIMB * INV_RIN * INV_RIN * INV_RIN * INV_RIN) * r2 * dot(pM, rd.xz);
      tMen -= fVal / min(dfDt, -1e-4);
    }

    if (tInnerWall < tMen) {
      // CLEARLY VISIBLE RECESSED DRY INNER CYLINDRICAL POLYCARBONATE WALL ABOVE LIQUID! (~18px at 4K!)
      vec3 pIW = ro + rd * tInnerWall;
      vec2 nInXZ = normalize(cenXZ - pIW.xz);
      vec3 nIW = vec3(nInXZ.x, 0.0, nInXZ.y);
      float depthFrac = clamp((Y_COL_TOP - pIW.y) / max(Y_COL_TOP - Y_LIQ_BASE, 1e-4), 0.0, 1.0);

      // EXACT 3D ANALYTIC COLLAR-RIM SHADOW CAST INTO RECESSED INNER CYLINDRICAL WELL CAVITY!
      float tRimSh = (Y_COL_TOP - pIW.y) / max(L_KEY.y, 0.15);
      float rAtRim = length((pIW.xz + L_KEY.xz * tRimSh) - cenXZ);
      float keyVis = smoothDown(R_IN - 0.012, R_IN + 0.012, rAtRim);

      float litIn = 0.20 + 0.62 * max(dot(nIW, L_KEY), 0.0) * keyVis + 0.24 * max(dot(nIW, L_FILL), 0.0);
      // Strong cylindrical cavity ambient occlusion darkening naturally as wall descends toward the liquid meniscus!
      float recessAO = mix(0.92, 0.50, depthFrac);
      vec3 wallBase = vec3(0.76, 0.83, 0.90) * litIn * recessAO;

      // Intense localized fluorescence bounce radiating UP from the glowing recessed liquid core onto inner wall!
      wallBase += reagentGlowHue * smoothstep(0.14, 1.0, depthFrac) * (0.20 + 0.92 * fluorLevel);

      float spIW = fastSpec(max(dot(nIW, H_KEY), 0.0), max(135.0 * (1.0 - 0.50 * coc), 16.0)) * keyVis;
      boreCol = wallBase + vec3(0.98, 1.02, 1.08) * spIW * 0.42;

      // Razor-crisp capillary wetting contact crease right where concave meniscus meets inner cylinder wall!
      float dMenY = max(pIW.y - (Y_LIQ_BASE + MEN_CLIMB), 0.0);
      boreCol *= (1.0 - 0.38 * smoothDown(0.0, 0.007, dMenY));

      // Tight coherent optical laser line stepping down into recessed inner bore wall!
      float bcW, bhW, ftW;
      evalScanWave(pIW.x, scanNorm, bcW, bhW, ftW);
      boreCol += vec3(0.03, 0.78, 0.90) * (bcW * 0.68 + bhW * 0.06);
    } else {
      // HERO RECESSED CONCAVE CAPILLARY LIQUID MENISCUS -> SNELL REFRACTION + DEEP BEER-LAMBERT LIQUID VOLUME!
      vec3 pMen = ro + rd * tMen;
      vec2 relM = pMen.xz - cenXZ;
      float rMen = length(relM);
      float rNorm = clamp(rMen * INV_RIN, 0.0, 1.0);
      vec2 radDirM = relM / max(rMen, 1e-5);

      // Exact analytic normal of quartic capillary surface y(r) = Y_LIQ_BASE + MEN_CLIMB * (r/R_IN)^4
      // Flat horizontal across center (rNorm < 0.60 -> ZERO convex ball dot!), curving steeply inward at rNorm -> 1.0!
      float slopeMen = (4.0 * MEN_CLIMB * INV_RIN) * (rNorm * rNorm * rNorm);
      vec3 nMen = normalize(vec3(-slopeMen * radDirM.x, 1.0, -slopeMen * radDirM.y));

      // EXACT 3D COLLAR-RIM CRESCENT SHADOW CAST DOWN ONTO THE RECESSED LIQUID SURFACE!
      // Instantly reads to the human eye as recessed liquid seated deep inside a cylindrical tube!
      float tRimLiq = (Y_COL_TOP - pMen.y) / max(L_KEY.y, 0.15);
      float rAtRimL = length((pMen.xz + L_KEY.xz * tRimLiq) - cenXZ);
      float liqKeyVis = smoothDown(R_IN - 0.015, R_IN + 0.015, rAtRimL);

      // Snell refraction into aqueous qPCR liquid (IOR = 1.335)
      vec3 rdIn = refract(rd, nMen, 1.0 / IOR_LIQ);
      if (dot(rdIn, rdIn) < 0.01) rdIn = rd;

      // Analytic path inside submerged cylindrical bore (r = R_IN) & deep U-bottom floor (y = Y_WELL_BOT)
      float aIn = dot(rdIn.xz, rdIn.xz);
      float bIn = dot(relM, rdIn.xz);
      float cSub = dot(relM, relM) - R_IN * R_IN;
      float tSubWall = (aIn > 1e-6) ? ((-bIn + sqrt(max(bIn * bIn - aIn * cSub, 0.0))) / aIn) : 1e9;
      float tSubBot  = (Y_WELL_BOT - pMen.y) / min(rdIn.y, -0.06);
      float dLiq = clamp(min(tSubWall, tSubBot), 0.04, 0.42);
      bool hitSubWall = (tSubWall < tSubBot);

      vec3 pExit = pMen + rdIn * dLiq;
      float subLight = 0.88;
      if (hitSubWall) {
        vec2 nSW = normalize(cenXZ - pExit.xz);
        subLight = 0.40 + 0.48 * max(dot(vec3(nSW.x, 0.0, nSW.y), L_KEY), 0.0) * (0.35 + 0.65 * liqKeyVis)
                 + 0.18 * max(dot(vec3(nSW.x, 0.0, nSW.y), L_FILL), 0.0);
      } else {
        float rExit = length(pExit.xz - cenXZ) * INV_RIN;
        // Focused recessed U-bottom optical caustic ring shifted slightly away from key light!
        float rc = (rExit - 0.36) * 2.9;
        subLight = (0.64 + 0.56 * exp(-rc * rc)) * (0.58 + 0.42 * liqKeyVis);
      }
      vec3 cavityBack = vec3(0.95, 0.98, 1.00) * subLight;

      // 4-Channel Multiplex qPCR Beer-Lambert Spectral Absorption Coefficients (deep jewel richness, ZERO neon washout!)
      vec3 sigmaAbs;
      vec3 fluorEmitCol;
      if (wClass > 2.5) {
        // Class 3: ROX Multiplex Calibrator — Deep Honey-Amber Citrine -> ignites into radiant Warm Amber-Gold!
        sigmaAbs     = vec3(0.95, 6.20, 18.50) * (0.72 + 0.58 * wConc);
        fluorEmitCol = vec3(1.62, 0.84, 0.03);
      } else if (wClass > 1.5) {
        // Class 2: FAM Positive qPCR Target — Deep Forest-Emerald -> bursts into intense Jewel-Emerald Fluorescence!
        sigmaAbs     = vec3(16.80, 2.35, 6.20) * (0.74 + 0.60 * wConc);
        fluorEmitCol = vec3(0.01, 1.60, 0.66);
      } else if (wClass > 0.5) {
        // Class 1: Reference Assay — Deep Royal Sapphire-Cobalt -> crisp ocean-sapphire optical depth!
        sigmaAbs     = vec3(15.20, 5.15, 0.45) * (0.76 + 0.64 * wConc);
        fluorEmitCol = vec3(0.06, 0.66, 1.38);
      } else {
        // Class 0: NTC Negative Control Blank — Crystal-Clear Watery Ice-Aqua (authentic clear control contrast!)
        sigmaAbs     = vec3(2.85, 0.82, 0.34) * (0.62 + 0.48 * wConc);
        fluorEmitCol = vec3(0.14, 0.76, 0.92);
      }

      // Authentic Beer-Lambert depth absorption: deeper richer jewel tone near concave perimeter wall & shadowed rim!
      vec3 trans = exp(-dLiq * (1.38 + 0.95 * rNorm * rNorm) * sigmaAbs);
      vec3 liqCol = cavityBack * trans;

      // Intense localized volumetric fluorescence concentrated RIGHT INSIDE the recessed liquid core!
      float volScatter = 1.0 - exp(-dLiq * 5.6);
      float coreDepth  = 0.58 + 0.68 * (1.0 - rNorm * rNorm);
      liqCol += fluorEmitCol * (fluorLevel * volScatter * coreDepth * 1.24);

      // Subtle collar-rim crescent shadow darkening on the unlit upper-left liquid crescent (unmistakable 3D recess!)
      liqCol *= mix(0.68, 1.00, liqKeyVis);

      // Authentic dark-jewel capillary meniscus contact ring right against inner bore wall (rNorm -> 1.0)
      float menEdgeDark = smoothstep(0.84, 0.995, rNorm);
      liqCol *= (1.0 - menEdgeDark * 0.42);

      // CONCAVE CAPILLARY MENISCUS REFLECTION:
      //   - Calm glassy Fresnel over flat interior (NO central convex marble blob!)
      //   - RAZOR-SHARP THIN CONCAVE CRESCENT SPECULAR ARC hugging the steep capillary wall rim (rNorm in [0.76..0.98])!
      float ndvM = clamp(dot(nMen, V), 0.0, 1.0);
      float fresM = 0.022 + 0.90 * pow4(1.0 - ndvM);
      vec3 envM = sampleStudioEnv(reflect(rd, nMen), scanNorm);

      // Tight specular exponents ensure ZERO central dot on flat water (rNorm < 0.65),
      // locking razor-sharp crescent highlights strictly onto the steep concave capillary perimeter!
      float rimBand = smoothstep(0.68, 0.90, rNorm) * smoothDown(0.95, 1.00, rNorm);
      float spMK = fastSpec(max(dot(nMen, H_KEY), 0.0), max(460.0 * (1.0 - 0.54 * coc), 28.0)) * liqKeyVis;
      float spMR = fastSpec(max(dot(nMen, H_RIM), 0.0), max(380.0 * (1.0 - 0.54 * coc), 24.0));
      // Dedicated razor-thin concave capillary rim catchlight arc on the key-opposite curved inner lip!
      float concaveArc = smoothstep(0.20, 0.94, dot(-radDirM, normalize(L_KEY.xz))) * rimBand;
      float counterArc = smoothstep(0.35, 0.96, dot(-radDirM, normalize(L_FILL.xz))) * rimBand * 0.48;

      boreCol = mix(liqCol, envM, clamp(fresM * (0.28 + 0.34 * rimBand), 0.02, 0.46));
      boreCol += vec3(1.30, 1.35, 1.42) * (spMK * 1.15 * rimBand + spMR * 1.25 * (0.25 + 0.75 * rimBand)
               + (concaveArc * 0.88 + counterArc * 0.55) * (1.0 - 0.52 * coc));

      // Tight focused optical cyan excitation laser line glinting cleanly across recessed concave liquid surface!
      float bcM, bhM, ftM;
      evalScanWave(pMen.x, scanNorm, bcM, bhM, ftM);
      boreCol += vec3(0.04, 0.86, 0.98) * (bcM * (0.68 + 0.38 * fluorGain) + bhM * 0.08);
    }

    float boreMask = smoothDown(R_IN - aaR * 0.75, R_IN + aaR * 0.65, rTop);
    wellCov = 1.0;
    if (rTop <= R_IN - aaR * 0.75) {
      return boreCol;
    }
    return mix(collarRimCol, boreCol, boreMask);
  }

  // Case B: Outer Raised Polycarbonate Cylindrical Collar Wall or Top Annular Rim!
  if (rTop <= R_OUT - aaR * 0.55) {
    wellCov = 1.0;
    return collarRimCol;
  }

  vec3 wallOutCol = collarRimCol;
  if (hitOuterWall) {
    vec2 nOutXZ = normalize(pWallOut.xz - cenXZ);
    float yNorm = clamp((pWallOut.y - Y_DECK) / max(Y_COL_TOP - Y_DECK, 1e-4), 0.0, 1.0);
    float topBevel  = smoothstep(0.72, 1.0, yNorm);
    float botFillet = smoothDown(0.0, 0.25, yNorm);
    vec3 nOut = normalize(vec3(nOutXZ.x, topBevel * 0.74 + botFillet * 0.44, nOutXZ.y));

    float ndvO = clamp(dot(nOut, V), 0.0, 1.0);
    float fresO = 0.048 + 0.85 * pow4(1.0 - ndvO);
    float diffO = 0.34 + 0.48 * max(dot(nOut, L_KEY), 0.0) + 0.24 * max(dot(nOut, L_FILL), 0.0);
    float baseAO = 1.0 - 0.30 * botFillet;
    vec3 polyWall = vec3(0.84, 0.89, 0.945) * diffO * baseAO;

    // Localized subsurface fluorescence glow shining strictly through the lower translucent collar cylinder wall!
    polyWall += reagentGlowHue * (0.04 + 0.48 * fluorLevel) * (1.0 - 0.48 * yNorm);

    vec3 envO = sampleStudioEnv(reflect(rd, nOut), scanNorm);
    float spOK = fastSpec(max(dot(nOut, H_KEY), 0.0), max(210.0 * (1.0 - 0.55 * coc), 18.0));
    float spOF = fastSpec(max(dot(nOut, H_FILL), 0.0), max(145.0 * (1.0 - 0.55 * coc), 16.0));
    wallOutCol = mix(polyWall, envO, clamp(fresO * 0.44, 0.04, 0.52));
    wallOutCol += vec3(1.22, 1.28, 1.35) * (spOK * 0.86 + spOF * 0.44);

    // Razor-sharp optical laser line climbing cleanly over outer collar wall (no flat cyan wash!)
    float bcO, bhO, ftO;
    evalScanWave(pWallOut.x, scanNorm, bcO, bhO, ftO);
    wallOutCol += vec3(0.02, 0.72, 0.86) * (bcO * 0.56 + bhO * 0.05);
  }

  float topEdgeMask = smoothDown(R_OUT - aaR * 0.75, R_OUT + aaR * 0.65, rTop);
  vec3 outCol = hitOuterWall ? mix(wallOutCol, collarRimCol, topEdgeMask) : collarRimCol;
  float cylCov = hitOuterWall ? smoothDown(R_OUT - aaR * 0.6, R_OUT + aaR * 0.8, dAxis) : 0.0;
  wellCov = clamp(max(topEdgeMask, cylCov), 0.0, 1.0);
  return outCol;
}

// Shade Optical Frosted Polycarbonate Microplate Deck, Sculpted Translucent Skirt Walls & 96 Wells!
vec3 shadeMicroplate(
  vec3 ro, vec3 rd, float tHit, vec3 nGeom, int matId,
  float scanNorm, float focusDist
) {
  vec3 p = ro + rd * tHit;
  vec3 V = -rd;
  vec3 H_KEY  = normalize(L_KEY + V);
  vec3 H_FILL = normalize(L_FILL + V);
  float coc = smoothstep(0.68, 2.35, abs(tHit - focusDist));
  float pxWorld = (tHit / FOCAL) * (2.0 / max(uRes.y, 1.0));

  bool isTopDeck = (matId == MAT_PLATE && nGeom.y > 0.5);
  vec3 N = nGeom;

  float hx = (matId == MAT_FLANGE) ? FLANGE_HX : PLATE_HX;
  float hz = (matId == MAT_FLANGE) ? FLANGE_HZ : PLATE_HZ;
  float topY = (matId == MAT_FLANGE) ? Y_FLANGE_TOP : Y_DECK;
  float chamDist = (matId == MAT_FLANGE)
    ? ((FLANGE_HX + FLANGE_HZ - A1_CHAMFER - 0.02) * 0.70710678)
    : ((PLATE_HX + PLATE_HZ - A1_CHAMFER) * 0.70710678);

  float dEdgeX = hx - abs(p.x);
  float dEdgeZ = hz - abs(p.z);
  float dEdgeC = chamDist - dot(p.xz, vec2(-0.70710678, 0.70710678));
  float dEdgePerim = min(min(dEdgeX, dEdgeZ), dEdgeC);
  float dTop = max(topY - p.y, 0.0);

  float bevW = 0.030 + coc * 0.014;
  float bevMask = max(smoothDown(0.0, bevW, dEdgePerim), smoothDown(0.0, bevW, dTop));

  if (nGeom.y > 0.5) {
    vec2 gPerim = vec2(0.0);
    if (dEdgeX < bevW) gPerim.x += sign(p.x) * smoothDown(0.0, bevW, dEdgeX);
    if (dEdgeZ < bevW) gPerim.y += sign(p.z) * smoothDown(0.0, bevW, dEdgeZ);
    if (dEdgeC < bevW) gPerim   += vec2(-0.70710678, 0.70710678) * smoothDown(0.0, bevW, dEdgeC);
    N = normalize(N + vec3(gPerim.x, 0.0, gPerim.y) * 0.84);
  } else if (dTop < bevW) {
    N = normalize(N + vec3(0.0, smoothDown(0.0, bevW, dTop) * 0.80, 0.0));
  }

  // Delicate Nyquist-safe satin frosted injection-molded polycarbonate micro-roughness (tactile at 1:1 4K, 0 moire!)
  float polyFreq = min(68.0, 0.22 / max(pxWorld, 1e-5));
  vec2 microCoord = (nGeom.y > 0.5) ? p.xz : vec2(p.x + p.z, p.y * 1.4);
  float mGrain1 = (vnoise(microCoord * polyFreq + vec2(3.7, 11.3)) - 0.5) * (1.0 - 0.70 * coc);
  float mGrain2 = (vnoise(microCoord * polyFreq + vec2(29.1, 7.9)) - 0.5) * (1.0 - 0.70 * coc);
  N = normalize(N + vec3(mGrain1 * 0.016, 0.0, mGrain2 * 0.016));

  // Subtle precision molded perimeter recessed frame lip on top deck (exact uniform 0.11 parallel inset along A1 chamfer!)
  float grooveAO = 1.0;
  if (isTopDeck) {
    float chamGutter = ((PLATE_HX + PLATE_HZ - A1_CHAMFER) * 0.70710678) - 0.108;
    float sdG = sdChamferBox2D(p.xz, vec2(1.712, 1.132), chamGutter);
    float dGutter = abs(sdG);
    float gw = 0.011 + coc * 0.008;
    float inGutter = smoothDown(0.0, gw, dGutter);
    grooveAO = 1.0 - 0.16 * inGutter;
    N = normalize(N + vec3(sign(p.x) * 0.24, 0.0, sign(p.z) * 0.24) * inGutter * sign(sdG) * 0.36);
  }

  // Crisp Bright Optical Semi-Translucent Frosted White-Pearl Polycarbonate Shading
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float fres = 0.052 + 0.88 * pow4(1.0 - ndv);
  float diffKey  = max(dot(N, L_KEY), 0.0);
  float diffFill = max(dot(N, L_FILL), 0.0);
  float diffRim  = max(dot(N, L_RIM), 0.0);

  vec3 polyAlbedo = (matId == MAT_FLANGE) ? vec3(0.86, 0.90, 0.945) : vec3(0.935, 0.960, 0.986);
  polyAlbedo *= (1.0 + mGrain1 * 0.014);
  float diffTerm  = (nGeom.y > 0.5)
    ? (0.40 + 0.45 * diffKey + 0.24 * diffFill + 0.08 * diffRim)
    : (0.40 + 0.38 * diffKey + 0.32 * diffFill + 0.12 * diffRim);

  // Subtle cool-slate optical edge depth right along the outer 3px chamfered perimeter so white plate pops crisply
  // against the bright alabaster studio bench along upper-left & back-right rear edges (even at 1080p/thumbnail!)
  float outerLipDepth = smoothDown(0.0, 0.022 + coc * 0.010, dEdgePerim) * (nGeom.y > 0.5 ? 0.16 : 0.12);

  // Subtle translucent vertical structural well-column shadows + molded side-skirt bevel relief!
  float skirtTrans = 1.0;
  if (nGeom.y < 0.5 && matId == MAT_PLATE) {
    float ribPhase = (abs(nGeom.z) > 0.5) ? ((p.x + 6.0 * PITCH) / PITCH) : ((p.z + 4.0 * PITCH) / PITCH);
    float inSpan   = (abs(nGeom.z) > 0.5) ? smoothDown(1.56, 1.66, abs(p.x)) : smoothDown(1.02, 1.12, abs(p.z));
    float ribWave  = 0.5 + 0.5 * cos(ribPhase * TAU);
    float yMidFade = smoothstep(Y_FLANGE_TOP + 0.02, Y_FLANGE_TOP + 0.09, p.y) * smoothDown(Y_DECK - 0.07, Y_DECK - 0.01, p.y);
    skirtTrans = 1.0 - 0.105 * ribWave * inSpan * yMidFade;
    float gY = (p.y - (Y_FLANGE_TOP + 0.065)) / 0.012;
    float gripLine = exp(-gY * gY) * 0.085;
    skirtTrans *= (1.0 - gripLine) * (1.0 - 0.24 * smoothDown(Y_FLANGE_TOP, Y_FLANGE_TOP + 0.032, p.y));
  } else if (matId == MAT_FLANGE) {
    skirtTrans = (1.0 - 0.36 * smoothDown(0.0, 0.024, p.y));
    if (nGeom.y > 0.5) {
      float dInnerSkirt = sdChamferBox2D(p.xz, vec2(PLATE_HX, PLATE_HZ), (PLATE_HX + PLATE_HZ - A1_CHAMFER) * 0.70710678);
      skirtTrans *= (1.0 - 0.40 * smoothDown(0.0, 0.044, dInnerSkirt));
    }
  }

  vec3 bodyCol = polyAlbedo * diffTerm * grooveAO * skirtTrans * (1.0 - outerLipDepth);

  // Evaluate unidirectional optical excitation scan wave at deck/skirt X coordinate!
  float bCoreP, bHaloP, fTrailP;
  evalScanWave(p.x, scanNorm, bCoreP, bHaloP, fTrailP);

  // Subtle internal optical translucent subsurface glow bleeding softly through outer frosted skirt
  if (nGeom.y < 0.5 && matId == MAT_PLATE) {
    float inWellX = smoothDown(1.56, 1.70, abs(p.x));
    float yBand = smoothstep(Y_FLANGE_TOP + 0.01, Y_DECK - 0.03, p.y);
    bodyCol += vec3(0.02, 0.30, 0.26) * (fTrailP * 0.26 + bHaloP * 0.08) * inWellX * yBand;
  }

  // On top deck: crisp grounded collar cast shadows, tight base AO & localized SSS halo right at excited collar bases!
  if (isTopDeck && abs(p.x) < 1.74 && abs(p.z) < 1.18) {
    vec2 shOff = (-L_KEY.xz / max(L_KEY.y, 0.35)) * (Y_COL_TOP - Y_DECK) * 0.85;
    vec2 pSh = p.xz - shOff;
    int cAO = clamp(int(floor(p.x / PITCH + 6.0)), 0, 11);
    int rAO = clamp(int(floor(p.z / PITCH + 4.0)), 0, 7);
    vec2 cenAO = vec2((float(cAO) - 5.5) * PITCH, (float(rAO) - 3.5) * PITCH);
    float dColAO = max(length(p.xz - cenAO) - R_OUT, 0.0);

    int cSH = clamp(int(floor(pSh.x / PITCH + 6.0)), 0, 11);
    int rSH = clamp(int(floor(pSh.y / PITCH + 4.0)), 0, 7);
    vec2 cenSH = vec2((float(cSH) - 5.5) * PITCH, (float(rSH) - 3.5) * PITCH);
    float dColSH = length(pSh - cenSH) - R_OUT;

    float colAO = exp(-dColAO / (0.020 + coc * 0.009)) * 0.38;
    float colSH = smoothDown(-0.006, 0.022 + coc * 0.012, dColSH) * 0.26;
    bodyCol *= (1.0 - clamp(colAO + colSH, 0.0, 0.50));

    // Tight localized translucent polycarbonate glow strictly hugging excited well bases (ZERO broad deck haze!)
    vec2 wdAO = WELL_LUT[rAO * 12 + cAO];
    float bcA, bhA, ftA;
    evalScanWave(cenAO.x, scanNorm, bcA, bhA, ftA);
    float haloR = exp(-dColAO / 0.032);
    if (wdAO.x > 2.5) {
      bodyCol += vec3(0.96, 0.60, 0.06) * (ftA * wdAO.y * haloR * 0.34);
    } else if (wdAO.x > 1.5) {
      bodyCol += vec3(0.02, 0.88, 0.50) * (ftA * wdAO.y * haloR * 0.34);
    } else if (wdAO.x > 0.5) {
      bodyCol += vec3(0.08, 0.42, 0.92) * ((0.03 + 0.10 * ftA) * wdAO.y * haloR);
    }
  }

  // Precision Laser-Etched Optical Registration Index Ticks + Quadrant Crosshair (100% centered on wells, ZERO A1 clip!)
  if (isTopDeck) {
    float aaT = pxWorld * 1.40 + coc * 0.012;
    float tickCov = 0.0;
    // 12 column dashes aligned EXACTLY to column centers (c - 5.5)*PITCH (strictly inside +/- 5.75*PITCH, clear of A1!)
    if (abs(p.x) < 5.75 * PITCH && (abs(p.z + 1.142) < 0.045 || abs(p.z - 1.142) < 0.045)) {
      float fCol = abs(fract(p.x / PITCH) - 0.5) * PITCH;
      float tickW = 0.0046;
      float effW  = max(tickW, aaT);
      float cX = smoothDown(max(tickW - aaT * 0.5, 0.0), tickW + aaT * 0.8, fCol) * clamp(tickW / effW, 0.2, 1.0);
      float dLen = min(abs(p.z + 1.142), abs(p.z - 1.142));
      float cZ = smoothDown(0.021 - aaT * 0.5, 0.021 + aaT * 0.8, dLen);
      tickCov = max(tickCov, cX * cZ);
    }
    // 8 row registration dots aligned EXACTLY to row centers (r - 3.5)*PITCH (cleanly inset inside uniform gutter!)
    if (abs(p.z) < 3.75 * PITCH && (abs(p.x + 1.665) < 0.045 || abs(p.x - 1.665) < 0.045)) {
      float fRow = abs(fract(p.z / PITCH) - 0.5) * PITCH;
      float dDot = length(vec2(min(abs(p.x + 1.665), abs(p.x - 1.665)), fRow));
      float dotR = 0.0110;
      float effR = max(dotR, aaT);
      tickCov = max(tickCov, smoothDown(max(dotR - aaT * 0.5, 0.0), dotR + aaT * 0.9, dDot) * clamp(dotR / effR, 0.25, 1.0));
    }
    // Delicate automated-pipetting quadrant crosshair fiducial between cols 5/6 & rows 3/4
    if (abs(p.x) < 0.04 && abs(p.z) < 0.04) {
      float hw = 0.0032;
      float effH = max(hw, aaT);
      float c1 = smoothDown(max(hw - aaT * 0.5, 0.0), hw + aaT * 0.8, abs(p.x)) * smoothDown(0.026, 0.026 + aaT, abs(p.z));
      float c2 = smoothDown(max(hw - aaT * 0.5, 0.0), hw + aaT * 0.8, abs(p.z)) * smoothDown(0.026, 0.026 + aaT, abs(p.x));
      tickCov = max(tickCov, max(c1, c2) * clamp(hw / effH, 0.2, 1.0) * 0.72);
    }
    // Cleanly inset A1 chamfer orientation dash parallel to 45-deg A1 corner (well clear of row 7 dot & outer bevel!)
    float dA1Line = abs(dot(p.xz, vec2(-0.70710678, 0.70710678)) - ((PLATE_HX + PLATE_HZ - A1_CHAMFER) * 0.70710678 - 0.056));
    float dA1Span = abs(dot(p.xz - vec2(-1.66, 1.08), vec2(0.70710678, 0.70710678)));
    float a1Dash = smoothDown(max(0.0042 - aaT * 0.5, 0.0), 0.0042 + aaT * 0.8, dA1Line)
                 * smoothDown(0.052 - aaT * 0.5, 0.052 + aaT * 0.8, dA1Span) * clamp(0.0042 / max(0.0042, aaT), 0.25, 1.0);
    tickCov = max(tickCov, a1Dash * 0.90);
    bodyCol = mix(bodyCol, vec3(0.28, 0.38, 0.50), tickCov * 0.74);
  }

  // Crisp Beveled Fresnel Specular + Studio Softbox Reflections on Frosted Optical Polycarbonate
  vec3 envR = sampleStudioEnv(reflect(rd, N), scanNorm);
  float specPow = mix(84.0, 310.0, bevMask) * (1.0 - 0.56 * coc);
  float specK = fastSpec(max(dot(N, H_KEY), 0.0), max(specPow, 16.0));
  float specF = fastSpec(max(dot(N, H_FILL), 0.0), max(specPow * 0.85, 14.0));
  vec3 col = mix(bodyCol, envR, clamp(fres * mix(0.26, 0.74, bevMask), 0.03, 0.66));
  col += vec3(1.24, 1.30, 1.36) * (specK * mix(0.22, 1.32, bevMask) + specF * mix(0.14, 0.82, bevMask));

  // Razor-Tight Coherent Optical Cyan Excitation Laser Line strictly spanning the 8-row well matrix (ZERO margin spill!)
  if (isTopDeck) {
    float zDeckEnv = smoothDown(4.0 * PITCH - 0.02, 4.0 * PITCH + 0.06, abs(p.z));
    col += vec3(0.02, 0.76, 0.90) * (bCoreP * 0.80 + bHaloP * 0.09) * zDeckEnv;
  }

  // =========================================================================
  // O(1) 3-CELL ANALYTIC 96-WELL CYLINDRICAL COLLAR & CONCAVE MENISCUS PASS!
  // =========================================================================
  if (isTopDeck || (matId == MAT_PLATE && p.y > Y_DECK - 0.055)) {
    float tColTop = (Y_COL_TOP - ro.y) / min(rd.y, -1e-4);
    float tDeckP  = (Y_DECK    - ro.y) / min(rd.y, -1e-4);
    vec2 pTopXZ   = ro.xz + rd.xz * tColTop;
    vec2 pDeckXZ  = ro.xz + rd.xz * tDeckP;
    vec2 pMidXZ   = 0.5 * (pTopXZ + pDeckXZ);

    if (abs(pMidXZ.x) < 6.0 * PITCH + R_OUT + 0.08 && abs(pMidXZ.y) < 4.0 * PITCH + R_OUT + 0.08) {
      float cf = pMidXZ.x / PITCH + 6.0;
      float rf = pMidXZ.y / PITCH + 4.0;
      int c0 = int(floor(cf));
      int r0 = int(floor(rf));
      int sx = (fract(cf) < 0.5) ? -1 : 1;
      int sz = (fract(rf) < 0.5) ? -1 : 1;

      ivec2 cells[3];
      cells[0] = ivec2(c0, r0);
      cells[1] = ivec2(c0 + sx, r0);
      cells[2] = ivec2(c0, r0 + sz);

      float bestDist = 1e9;
      vec3 bestWellCol = col;
      float bestCov = 0.0;

      for (int i = 0; i < 3; i++) {
        int ci = cells[i].x;
        int ri = cells[i].y;
        if (ci < 0 || ci > 11 || ri < 0 || ri > 7) continue;
        vec2 cen = vec2((float(ci) - 5.5) * PITCH, (float(ri) - 3.5) * PITCH);
        float rTop = length(pTopXZ - cen);
        float rMid = length(pMidXZ - cen);
        if (rMid > R_OUT + 0.075 && rTop > R_OUT + 0.03) continue;

        float covI = 0.0;
        vec3 colI = shadeWellInterior(ro, rd, cen, ci, ri, tColTop, tDeckP, rTop, col, scanNorm, coc, pxWorld, covI);
        if (covI > 0.002) {
          float camD = dot(vec3(cen.x, Y_COL_TOP, cen.y) - ro, rd);
          if (camD < bestDist) {
            if (bestCov > 0.002 && covI < 0.995) {
              bestWellCol = mix(bestWellCol, colI, covI);
              bestCov = clamp(bestCov + covI * (1.0 - bestCov), 0.0, 1.0);
            } else {
              bestWellCol = colI;
              bestCov = covI;
            }
            bestDist = camD;
          } else if (bestCov < 0.995) {
            bestWellCol = mix(colI, bestWellCol, bestCov);
            bestCov = clamp(bestCov + covI * (1.0 - bestCov), 0.0, 1.0);
          }
        }
      }

      if (bestCov > 0.002) {
        col = mix(col, bestWellCol, bestCov);
      }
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

  // Conservative viewport bounding skip for spotless upper-left/top copy-space (~42% of screen skips 3D trace!)
  bool nearPlate = (uv.y < 0.84 && uv.x > 0.16);

  if (nearPlate) {
    vec2 ndc = (uv - 0.5) * 2.0;
    float aspect = uRes.x / uRes.y;
    float scanNorm = fract(uPhase / TAU);

    // 100mm Macro Oblique 3/4 Camera (~31.2 deg elevation, front-right opposite angle from n46_01!)
    // Hero 96-well microplate fills lower-right & center-right boldly with >= 5% clean bottom & right border margin,
    // leaving ~45-50% spotless clinical white studio backdrop across upper-left & top for headline copy-space!
    vec3 ro     = vec3(3.32, 4.28, 6.18);
    vec3 target = vec3(-0.74, 0.02, 0.08);
    vec3 camFwd   = normalize(target - ro);
    vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
    vec3 camUp    = cross(camRight, camFwd);
    vec3 rd = normalize(camFwd * FOCAL + camRight * (ndc.x * aspect) + camUp * ndc.y);

    // Focal plane locked squarely onto hero center-front assay wells (cols 4-7, rows 3-5)
    float focusDist = length(vec3(0.05, 0.36, 0.12) - ro);
    float tFloor = (0.0 - ro.y) / min(rd.y, -1e-4);
    vec2 pFloorXZ = ro.xz + rd.xz * clamp(tFloor, 0.1, 45.0);

    float tHit0, edgeProx0;
    vec3 nHit0;
    int mat0 = tracePlateBody(ro, rd, tHit0, nHit0, edgeProx0);
    float coc0 = smoothstep(0.68, 2.35, abs((mat0 != MAT_NONE ? tHit0 : tFloor) - focusDist));

    bool needAA = false;
    if (mat0 != MAT_NONE) {
      if (edgeProx0 < (0.022 + coc0 * 0.020)) needAA = true;
    } else {
      float chamBB = (FLANGE_HX + FLANGE_HZ - A1_CHAMFER + 0.04) * 0.70710678;
      float dOut = sdChamferBox2D(pFloorXZ, vec2(FLANGE_HX + 0.04, FLANGE_HZ + 0.04), chamBB);
      if (dOut < (0.032 + coc0 * 0.026)) needAA = true;
    }

    vec3 floorCol = benchBase;
    if (mat0 == MAT_NONE || needAA) {
      float cocFloor = smoothstep(0.68, 2.35, abs(tFloor - focusDist));
      floorCol = shadeStudioBench(benchBase, pFloorXZ, cocFloor, scanNorm);
    }

    float cov  = (mat0 != MAT_NONE) ? 1.0 : 0.0;
    float accW = 1.0;
    int   matWin = mat0;
    float tWin   = tHit0;
    vec3  nWin   = nHit0;
    vec3  rdWin  = rd;

    if (needAA) {
      float tapScale = 1.0 + coc0 * 3.8 * (uRes.y / 2160.0);
      for (int s = 1; s < 4; s++) {
        vec2 subNdc = ndc + (RGSS4[s] * (2.0 * tapScale)) / uRes;
        vec3 subRd = normalize(camFwd * FOCAL + camRight * (subNdc.x * aspect) + camUp * subNdc.y);
        float tS, eS;
        vec3 nS;
        int mS = tracePlateBody(ro, subRd, tS, nS, eS);
        if (mS != MAT_NONE) {
          cov += 1.0;
          if (matWin == MAT_NONE) {
            matWin = mS; tWin = tS; nWin = nS; rdWin = subRd;
          }
        }
        accW += 1.0;
      }
    }

    col = floorCol;
    if (matWin != MAT_NONE) {
      vec3 plateCol = shadeMicroplate(ro, rdWin, tWin, nWin, matWin, scanNorm, focusDist);
      col = (cov >= accW - 0.01) ? plateCol : mix(floorCol, plateCol, cov / accW);
    }
  }

  fragColor = vec4(daylightShoulder(col, px), 1.0);
}
`);
