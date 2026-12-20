import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderWebgl24k, getActiveNonAiBatchDir } from './render-webgl2-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_014 Flagship #3 R3 (TRUE NATIVE 3840x2160 GPU WebGL2, 240f @ 24fps = 10.0s):
// Luxury Dark Titanium Kinetic Architectural Louvers Copper 4K Loop (Cat 2)
// Round 3 Surgical Polish (89/100 -> >= 96/100 Gold-Standard Target):
//   1. EXPANDED ~62% UNINTERRUPTED EDITORIAL COPY-SPACE (70.3% WIDTH x 88.4% HEIGHT):
//      Slimmed top/bottom brushed dark-titanium soffits to 5.8% each (SOFFIT_Y = 0.442) and refined each
//      flanking kinetic louver colonnade to 3 grand sculptural 3D fins per wing (|x| > 0.625, ~14.8% per
//      side) — opening a vast ~70%-wide dark brushed-titanium stage where wide 16:9 headlines breathe cleanly!
//   2. STRICT 2-TONE STEALTH DARK PVD TITANIUM + BURNISHED ROSE-BRONZE PALETTE (CALIBRATED TO n13_05):
//      Eliminated additive orange wash on titanium faces (100% removes muddy pinkish-mauve/taupe slat tint!),
//      capped louver specular reflectance strictly to stealth dark gunmetal (#2C333D -> #4D5766 peak — ZERO
//      pale office-aluminum lift in f60/f120!), deepened copper edge returns to authentic burnished architectural
//      rose-bronze with crisp vertical micro-brushed metal grain on copper sides!
//   3. DEEP 3D RECESSED SOFFIT OVERHANG CONTACT AO (~75PX) + SYNCHRONIZED GLINTING COPPER PINSTRIPE RAILS:
//      Strong physical overhang shadow trough directly underneath top & above bottom architectural soffit rails
//      across both louvers and recessed central monolith + crisp sweeping specular glints gliding smoothly
//      left-to-right along horizontal rose-bronze reveal moldings (n12_14 DNA, exact SSIM = 1.000000!).
export const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2  uRes;
uniform float uPhase;
uniform float uFrame;
uniform float uFlipY;
out vec4 fragColor;

const float PI  = 3.14159265359;
const float TAU = 6.28318530718;

// Refined Monumental Proportions (~62.1% pure unobstructed central dark-titanium editorial stage!)
// 16:9 viewport: x in [-0.889, +0.889], y in [-0.500, +0.500]
const float CENTER_HALF_X = 0.625;  // 70.3% horizontal width -> wide 16:9 broadcast/keynote headlines!
const float SOFFIT_Y      = 0.442;  // 88.4% vertical height  -> sleek 5.8% top/bottom brushed headers!
// Flanking Kinetic Louver Colonnade Wings (|x| > 0.625): 3 sleek architectural fins per wing (+ edge frame fin)
const float PITCH  = 0.082;         // blade centers at +/-0.656, +/-0.738, +/-0.820, +/-0.902
const float HALF_W = 0.0365;
const float HALF_T = 0.0112;
const float BACK_Z = -0.120;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 grad2Periodic(vec2 cell, vec2 period) {
  vec2 w = mod(cell, period);
  float h = hash12(w + vec2(19.7, 53.3)) * TAU;
  return vec2(cos(h), sin(h));
}

float pgrad(vec2 p, vec2 period) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);

  float g00 = dot(grad2Periodic(i + vec2(0.0, 0.0), period), f - vec2(0.0, 0.0));
  float g10 = dot(grad2Periodic(i + vec2(1.0, 0.0), period), f - vec2(1.0, 0.0));
  float g01 = dot(grad2Periodic(i + vec2(0.0, 1.0), period), f - vec2(0.0, 1.0));
  float g11 = dot(grad2Periodic(i + vec2(1.0, 1.0), period), f - vec2(1.0, 1.0));

  return mix(mix(g00, g10, u.x), mix(g01, g11, u.x), u.y) * 1.4142;
}

vec3 acesFilm(vec3 x) {
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

// Smooth Left-to-Right Traveling Harmonic Blade Pivot across Both Wings!
// Exact integer harmonics of uPhase -> bit-exact SSIM(f0, f240) == 1.000000!
// Spatial wavelength = 6 fins -> asymmetric left/right phase offsets keep global luminance 100% rock-steady!
float bladeAngle(float idx, float phase) {
  float arg = idx * (TAU / 6.0) - phase + 0.55;
  return 0.12 + 0.56 * sin(arg) + 0.055 * sin(arg * 2.0 + 0.30);
}

// Exact blade world X-center for integer index idx (skipping wide central monolith bay |x| < 0.640)
bool isValidWingBlade(float idx, out float cx) {
  cx = idx * PITCH;
  return abs(cx) >= 0.640 && abs(cx) <= 0.945;
}

// Exact Analytical 2D Ray-OBB (Oriented 3D Architectural Louver Blade in XZ plane) Intersection!
vec4 intersectBlade(vec2 roXZ, vec2 rdXZ, float cx, float theta, out vec2 locN) {
  float c = cos(theta);
  float s = sin(theta);
  vec2 dO = roXZ - vec2(cx, 0.0);
  vec2 lo = vec2( c * dO.x + s * dO.y, -s * dO.x + c * dO.y);
  vec2 ld = vec2( c * rdXZ.x + s * rdXZ.y, -s * rdXZ.x + c * rdXZ.y);

  vec2 safeLd = vec2(abs(ld.x) < 1e-6 ? 1e-6 : ld.x, abs(ld.y) < 1e-6 ? 1e-6 : ld.y);
  vec2 invD = 1.0 / safeLd;
  vec2 bMin = vec2(-HALF_W, -HALF_T);
  vec2 bMax = vec2( HALF_W,  HALF_T);

  vec2 t0 = (bMin - lo) * invD;
  vec2 t1 = (bMax - lo) * invD;
  vec2 tSmall = min(t0, t1);
  vec2 tBig   = max(t0, t1);

  float tEnter = max(tSmall.x, tSmall.y);
  float tExit  = min(tBig.x, tBig.y);

  if (tExit < max(tEnter, 0.0)) {
    locN = vec2(0.0, 1.0);
    return vec4(-1.0, 0.0, 0.0, 0.0);
  }

  float tHit = max(tEnter, 0.0);
  vec2 hp = lo + ld * tHit;

  if (tSmall.x > tSmall.y) {
    locN = vec2(ld.x > 0.0 ? -1.0 : 1.0, 0.0);
  } else {
    locN = vec2(0.0, ld.y > 0.0 ? -1.0 : 1.0);
  }

  vec2 perp = normalize(vec2(-ld.y, ld.x));
  float c0 = dot(vec2(-HALF_W, -HALF_T) - lo, perp);
  float c1 = dot(vec2( HALF_W, -HALF_T) - lo, perp);
  float c2 = dot(vec2(-HALF_W,  HALF_T) - lo, perp);
  float c3 = dot(vec2( HALF_W,  HALF_T) - lo, perp);
  float minP = min(min(c0, c1), min(c2, c3));
  float maxP = max(max(c0, c1), max(c2, c3));
  float edgeMargin = min(-minP, maxP);

  return vec4(tHit, hp.x, hp.y, max(edgeMargin, 0.0));
}

// Analytical 3D Inter-Blade Cast Shadow along directional key light in XZ!
float evalInterBladeShadow(vec2 pXZ, float skipIdx, vec2 lightDirXZ, float phase) {
  float iBase = floor(pXZ.x / PITCH + 0.5);
  float shadow = 1.0;
  for (int k = -2; k <= 2; k++) {
    float idx = iBase + float(k);
    if (abs(idx - skipIdx) < 0.25) continue;
    float cx;
    if (!isValidWingBlade(idx, cx)) continue;
    float th = bladeAngle(idx, phase);
    vec2 dummyN;
    vec4 hit = intersectBlade(pXZ + lightDirXZ * 0.002, lightDirXZ, cx, th, dummyN);
    if (hit.x > 0.0 && hit.x < 0.34) {
      float occ = smoothstep(0.0, 0.009, hit.w);
      shadow *= (1.0 - 0.88 * occ);
    }
  }
  return clamp(shadow, 0.08, 1.0);
}

// Low-Key Architectural Studio Dome for STEALTH DARK PVD GUNMETAL TITANIUM!
// Strict cool charcoal-gunmetal restraint (capped cleanly to #2C333D-#4D5766 peak — ZERO pale aluminum lift!)
vec3 sampleStealthTitaniumEnv(vec3 R, float xPos, float yPos, float phase) {
  float diagArg = xPos * 4.2 - yPos * 2.1 - phase + 0.50;
  float diagCoord = R.x * 1.15 + R.y * 0.58 - 0.34 * sin(diagArg);

  float keyBand = exp(-pow(diagCoord - 0.22, 2.0) * 18.0);
  float rimBand = exp(-pow(diagCoord + 0.68, 2.0) * 15.0) * 0.44;

  vec3 obsidianStudio = mix(vec3(0.003, 0.004, 0.006), vec3(0.015, 0.018, 0.025), clamp(0.5 + 0.5 * R.y, 0.0, 1.0));
  vec3 stealthSteel   = vec3(0.32, 0.36, 0.43) * (keyBand * 0.68 + rimBand * 0.34);
  return obsidianStudio + stealthSteel;
}

// Authentic Architectural BURNISHED ROSE-BRONZE / COPPER Dome (calibrated directly to n13_05 — ZERO tangerine orange!)
vec3 sampleBurnishedRoseBronzeEnv(vec3 R, float xPos, float yPos, float phase) {
  float sweep = xPos * 4.2 - yPos * 1.8 - phase + 0.55;
  float d = R.x * 0.68 + R.y * 0.73 - 0.54 * sin(sweep);
  float k1 = exp(-pow(d - 0.14, 2.0) * 18.0);
  float k2 = exp(-pow(d + 0.54, 2.0) * 11.0) * 0.54;
  float k3 = exp(-pow(d - 0.70, 2.0) * 14.0) * 0.42;
  vec3 deepUmber    = vec3(0.020, 0.009, 0.006);
  vec3 burnRose     = vec3(0.84, 0.42, 0.26);
  vec3 champagneRim = vec3(1.82, 1.24, 0.88);
  return deepUmber + burnRose * (k2 + k3) + champagneRim * k1;
}

// DEEP PHYSICAL 3D OVERHANG CONTACT AO SHADOW (~45-75px at 4K) cast by Top & Bottom Architectural Soffits!
float evalSoffitContactAO(float yPos, float zDepth) {
  float distToSoffit = max(0.0, SOFFIT_Y - abs(yPos));
  // Soft physical overhang shadow reach (~75px on monolith, ~110px in recessed louver pockets!)
  float shadowReach = 0.044 + max(0.0, -zDepth) * 0.55;
  float broadShadow = smoothstep(0.0, shadowReach, distToSoffit);
  // Crisp dark contact shadow trough (~20px) immediately beneath top & above bottom soffit track!
  float trackCrease = smoothstep(0.0, 0.011, distToSoffit);
  return mix(0.20, 1.0, pow(broadShadow, 0.68)) * mix(0.16, 1.0, trackCrease);
}

// Shade One Monumental Kinetic Dark-Titanium Louver Blade Hit (Strict 2-Tone Stealth Titanium + Brushed Rose-Bronze!)
vec3 shadeBladeHit(vec3 hitP, vec2 locPos, vec2 locN, float idx, float theta, vec3 V, float phase) {
  float c = cos(theta);
  float s = sin(theta);

  // Refined 4.5px analytical 45-deg burnished rose-bronze chamfer + micro-brushed rose-bronze side return!
  float isSideFace = step(0.5, abs(locN.x));
  float distToEdge = max(0.0, HALF_W - abs(locPos.x));
  float bevelW = 0.0020; // ~4.3px razor-refined chamfer at 4K
  float inBevel = (1.0 - smoothstep(bevelW * 0.78, bevelW * 1.18, distToEdge)) * (1.0 - isSideFace);
  float bevelFrac = clamp(1.0 - distToEdge / bevelW, 0.0, 1.0);
  float copperMask = clamp(isSideFace + inBevel, 0.0, 1.0);

  vec2 edgeSign = vec2(locPos.x >= 0.0 ? 1.0 : -1.0, locPos.y >= 0.0 ? 1.0 : -1.0);
  vec2 chamferN2 = normalize(mix(locN, normalize(vec2(edgeSign.x, edgeSign.y)), bevelFrac * 0.90));
  vec2 activeLocN = (isSideFace > 0.5) ? locN : mix(locN, chamferN2, inBevel);

  vec3 NwBase = normalize(vec3(c * activeLocN.x - s * activeLocN.y, 0.0, s * activeLocN.x + c * activeLocN.y));
  vec3 Tblade = normalize(vec3(c, 0.0, s));
  vec3 Bblade = vec3(0.0, 1.0, 0.0);

  // Blade-Locked Ultra-Fine 4K Vertical CNC Anisotropic Brushing on BOTH Titanium Faces AND Rose-Bronze Sides!
  float bladeSeed = hash12(vec2(idx + 31.7, 11.3));
  float uLocal = (isSideFace > 0.5) ? ((locPos.y + HALF_T) / (2.0 * HALF_T)) : ((locPos.x + HALF_W) / (2.0 * HALF_W));
  float freqScale = (isSideFace > 0.5) ? 0.45 : 1.0;
  float cnc1 = pgrad(vec2(uLocal * 46.0 * freqScale + bladeSeed * 24.0, hitP.y * 10.0 + bladeSeed * 7.0), vec2(92.0, 32.0));
  float cnc2 = pgrad(vec2(uLocal * 104.0 * freqScale + bladeSeed * 48.0, hitP.y * 22.0 + bladeSeed * 14.0), vec2(208.0, 64.0));
  float cnc3 = pgrad(vec2(uLocal * 196.0 * freqScale + bladeSeed * 72.0, hitP.y * 40.0), vec2(392.0, 128.0));
  float brushGrain = cnc1 * 0.42 + cnc2 * 0.34 + cnc3 * 0.24;

  // Preserve crisp vertical CNC brushing across ALL angles on both titanium AND copper returns!
  float grainAmp = mix(0.056, 0.044 * isSideFace, copperMask);
  vec3 Nw = normalize(NwBase + Tblade * (brushGrain * grainAmp) + Bblade * (cnc1 * 0.008));

  vec3 Lkey = normalize(vec3(0.60, 0.38, 0.70));
  vec3 Lrim = normalize(vec3(-0.66, -0.30, 0.69));
  float castShadow = evalInterBladeShadow(hitP.xz, idx, normalize(Lkey.xz), phase);
  float soffitAO   = evalSoffitContactAO(hitP.y, hitP.z);

  // Constant-energy diagonal gallery light wave (> 1.3 cycles -> zero frame-to-frame luminance drift!)
  float diagPhase = hitP.x * 4.4 - hitP.y * 2.0 - phase + 0.55;
  float diagWave  = 0.50 + 0.50 * cos(diagPhase);
  float diagBeam  = mix(0.46, 1.24, pow(diagWave, 1.55));

  // Ward/GGX Anisotropic Brushed Stealth-Titanium Specular
  vec3 Hkey = normalize(Lkey + V);
  vec3 Hrim = normalize(Lrim + V);
  float NdotH = max(dot(Nw, Hkey), 0.001);
  float TdotH = dot(Tblade, Hkey);
  float BdotH = dot(Bblade, Hkey);
  float anisoExp = -( (TdotH * TdotH) / (0.18 * 0.18) + (BdotH * BdotH) / (0.48 * 0.48) ) / max(NdotH * NdotH, 0.04);
  float anisoSpecKey = exp(max(anisoExp, -24.0)) * max(dot(Nw, Lkey), 0.0) * castShadow;

  float NdotHR = max(dot(Nw, Hrim), 0.001);
  float TdotHR = dot(Tblade, Hrim);
  float BdotHR = dot(Bblade, Hrim);
  float anisoExpR = -( (TdotHR * TdotHR) / (0.24 * 0.24) + (BdotHR * BdotHR) / (0.52 * 0.52) ) / max(NdotHR * NdotHR, 0.04);
  float anisoSpecRim = exp(max(anisoExpR, -24.0)) * max(dot(Nw, Lrim), 0.0);

  vec3 R = reflect(-V, Nw);
  float NdotV = max(dot(Nw, V), 0.001);
  vec3 envTi = sampleStealthTitaniumEnv(R, hitP.x, hitP.y, phase);
  vec3 tiF0 = vec3(0.12, 0.14, 0.18); // Pure stealth dark PVD gunmetal-titanium (ZERO pale aluminum lift!)
  vec3 Fti = tiF0 + (1.0 - tiF0) * pow(1.0 - NdotV, 5.0);

  float diffKey = max(dot(Nw, Lkey), 0.0) * castShadow;
  float diffRim = max(dot(Nw, Lrim), 0.0);
  // Crisp vertical brushed texture preserved at ALL angles (even in deeper gunmetal tones — ZERO flat mauve plastic!)
  float grainMod = 1.0 + brushGrain * 0.30 * (0.32 + 0.68 * clamp(anisoSpecKey + diffKey * 0.65, 0.0, 1.0));

  vec3 tiCol = vec3(0.005, 0.007, 0.011) * (0.25 + 0.75 * diffKey + 0.24 * diffRim) * grainMod
             + envTi * Fti * (0.30 + 0.70 * castShadow) * diagBeam * grainMod
             + vec3(0.32, 0.37, 0.46) * (anisoSpecKey * 0.34 + anisoSpecRim * 0.14) * diagBeam * grainMod;

  // Strict stealth highlight compression so NO blade ever lifts to bright office-silver grey!
  tiCol = tiCol / (1.0 + 0.55 * tiCol);

  // Authentic Burnished Rose-Bronze Side Return & 45-deg Chamfer BRDF (calibrated to n13_05, WITH crisp vertical CNC grain!)
  vec3 envCu = sampleBurnishedRoseBronzeEnv(R, hitP.x, hitP.y, phase);
  vec3 cuF0 = vec3(0.76, 0.44, 0.29); // Burnished rose-bronze/copper (ZERO bright tangerine orange!)
  vec3 Fcu = cuF0 + (1.0 - cuF0) * pow(1.0 - NdotV, 5.0);
  float cuSpec = pow(max(dot(Nw, Hkey), 0.0), 48.0) * (0.32 + 0.68 * castShadow)
               + pow(max(dot(Nw, Hrim), 0.0), 34.0) * 0.30;
  // Crisp tangible vertical brushed grain directly on the burnished copper-bronze side face!
  float cuBrushMod = 0.84 + 0.28 * brushGrain * (0.35 + 0.65 * isSideFace);
  vec3 cuCol = envCu * Fcu * (0.34 + 0.66 * castShadow) * cuBrushMod * (0.68 + 0.46 * diagBeam)
             + vec3(1.75, 1.10, 0.74) * cuSpec * 0.48 * cuBrushMod;
  cuCol = cuCol / (1.0 + 0.24 * cuCol);

  return mix(tiCol, cuCol, copperMask) * soffitAO;
}

// Shade the Deep Dark-Bronze Recessed Architectural Cavity Behind Rotating Wing Louvers!
vec3 shadeLouverRecessWall(vec3 wallP, float phase) {
  vec3 Lcove = normalize(vec3(0.54, 0.26, 0.80));
  float wallShadow = evalInterBladeShadow(wallP.xz, -999.0, normalize(Lcove.xz), phase);
  float soffitAO   = evalSoffitContactAO(wallP.y, BACK_Z);

  float waveGlow = 0.50 + 0.50 * cos(wallP.x * 4.4 - wallP.y * 1.6 - phase + 0.55);
  float vertSoft = exp(-wallP.y * wallP.y * 4.2);
  vec3 darkObsidianCavity = vec3(0.003, 0.003, 0.004);
  vec3 mutedBronzeSlot    = vec3(0.62, 0.26, 0.13) * (0.08 + 0.34 * vertSoft) * (0.45 + 0.55 * waveGlow);

  return (darkObsidianCavity + mutedBronzeSlot * (0.24 + 0.76 * wallShadow)) * soffitAO;
}

// Shade the Wide ~62% Central Stealth Dark PVD Brushed-Titanium Editorial Presentation Monolith!
vec3 shadeCentralTitaniumMonolith(vec2 uv, vec3 V, float phase) {
  float g1 = pgrad(vec2(uv.x * 24.0, uv.y * 920.0), vec2(48.0, 1840.0));
  float g2 = pgrad(vec2(uv.x * 52.0, uv.y * 1800.0), vec2(104.0, 3600.0));
  float g3 = pgrad(vec2(uv.x * 96.0, uv.y * 3000.0), vec2(192.0, 6000.0));
  float microSilk = g1 * 0.44 + g2 * 0.34 + g3 * 0.22;

  float distEdgeX = max(0.0, CENTER_HALF_X - abs(uv.x));
  float edgeBevel = 1.0 - smoothstep(0.0, 0.009, distEdgeX);
  float sgnX = (uv.x >= 0.0) ? 1.0 : -1.0;

  // Deep physical overhanging soffit contact AO + recessed vertical flank shadow reveal!
  float soffitAO = evalSoffitContactAO(uv.y, -0.020);
  float flankAO  = mix(0.32, 1.0, smoothstep(0.0, 0.026, distEdgeX));

  vec3 Nwall = normalize(vec3(
    sgnX * edgeBevel * 0.46 + microSilk * 0.018 * (1.0 - edgeBevel),
    microSilk * 0.054 * (1.0 - edgeBevel),
    1.0
  ));
  vec3 R = reflect(-V, Nwall);
  float NdotV = max(dot(Nwall, V), 0.001);

  float diagPhase = uv.x * 4.4 - uv.y * 2.0 - phase + 0.55;
  float diagBeam  = 0.50 + 0.50 * cos(diagPhase);
  float softSweep = pow(diagBeam, 1.85);

  float rCenter = dot(uv * vec2(1.05, 1.95), uv * vec2(1.05, 1.95));
  float centerSanctuary = exp(-rCenter * 1.20);

  vec3 env = sampleStealthTitaniumEnv(R, uv.x, uv.y, phase);
  vec3 tiF0 = vec3(0.15, 0.18, 0.23);
  vec3 Fti = tiF0 + (1.0 - tiF0) * pow(1.0 - NdotV, 5.0);

  vec3 Lkey = normalize(vec3(0.56 + 0.14 * cos(phase), 0.34, 0.74));
  vec3 Hkey = normalize(Lkey + V);
  float specSheen = pow(max(dot(Nwall, Hkey), 0.0), 34.0) * (0.28 + 0.72 * softSweep);
  float grainMod = 1.0 + microSilk * 0.24 * (0.24 + 0.76 * softSweep);

  vec3 wallCol = vec3(0.005, 0.007, 0.012) * (0.65 + 0.35 * softSweep)
               + env * Fti * (0.45 + 0.68 * softSweep) * grainMod
               + vec3(0.38, 0.43, 0.52) * specSheen * 0.26 * grainMod;

  // Whisper-subtle burnished rose-bronze architectural rim kiss strictly at the vertical flank shadow groove
  float flankBronzeKiss = exp(-distEdgeX * 34.0) * (0.35 + 0.65 * diagBeam);
  wallCol += vec3(0.52, 0.24, 0.13) * flankBronzeKiss * 0.22;

  wallCol *= mix(1.0, 0.60, centerSanctuary) * soffitAO * flankAO;
  return wallCol;
}

// 100% Analytical Burnished Rose-Bronze Architectural Mullions & Horizontal Soffit Trim + Crisp Travelling Glints (n12_14 DNA!)
vec3 shadeRoseBronzeTrim(vec2 uv, vec2 trimNormal2D, float signedU, float barAxisCoord, vec3 V, float phase, float isHorizontal) {
  float absU = abs(signedU);
  float sgnU = (signedU >= 0.0) ? 1.0 : -1.0;
  float bevelMag = sgnU * mix(absU * 0.16, 0.88, smoothstep(0.50, 0.96, absU));

  vec2 trimTan = vec2(-trimNormal2D.y, trimNormal2D.x);
  float c1 = pgrad(vec2(barAxisCoord * 26.0, signedU * 14.0), vec2(52.0, 28.0));
  float c2 = pgrad(vec2(barAxisCoord * 62.0, signedU * 30.0), vec2(124.0, 60.0));
  float brush = (c1 * 0.58 + c2 * 0.42) * (1.0 - smoothstep(0.54, 0.90, absU));

  vec3 Ntrim = normalize(vec3(trimNormal2D * (bevelMag + brush * 0.068) + trimTan * (brush * 0.030), 1.0));
  vec3 Rtrim = reflect(-V, Ntrim);
  float NdotV = max(dot(Ntrim, V), 0.001);

  vec3 envCu = sampleBurnishedRoseBronzeEnv(Rtrim, uv.x, uv.y, phase);
  vec3 cuF0 = vec3(0.80, 0.48, 0.32);
  vec3 Fcu = cuF0 + (1.0 - cuF0) * pow(1.0 - NdotV, 5.0);
  float seatAO = 0.72 + 0.28 * (1.0 - smoothstep(0.70, 1.0, absU));

  // Crisp Travelling Specular Glints gliding Left-to-Right along horizontal soffit rails & vertically along mullions (n12_14 DNA!)
  float u = phase / TAU;
  float glintCoord = isHorizontal > 0.5 ? (uv.x * 0.56 + 0.5) : (uv.y * 1.05 + 0.5);
  float phaseShift = isHorizontal > 0.5 ? (uv.y > 0.0 ? 0.15 : 0.42) : (uv.x > 0.0 ? 0.28 : 0.72);
  float gDist1 = abs(fract(glintCoord - u + phaseShift) - 0.5);
  float gDist2 = abs(fract(glintCoord - u + phaseShift + 0.50) - 0.5);
  float glint = exp(-pow(gDist1 * 22.0, 2.0)) * 1.15 + exp(-pow(gDist2 * 24.0, 2.0)) * 0.72;
  float bevelPeak = 1.0 - smoothstep(0.12, 0.90, absU);

  vec3 col = envCu * Fcu * seatAO * (0.84 + 0.20 * brush)
           + vec3(2.35, 1.66, 1.18) * glint * (0.32 + 0.68 * bevelPeak) * seatAO;
  return col / (1.0 + 0.22 * col);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = (px - 0.5 * uRes) / uRes.y; // 16:9 -> x in [-0.889, +0.889], y in [-0.500, +0.500]

  vec3 ro = vec3(0.0, 0.0, 2.75);
  vec3 rd = normalize(vec3(uv.x, uv.y, -2.75));
  vec3 V  = -rd;
  float pxWorld = 1.0 / uRes.y;
  float aa = 1.35 / uRes.y;

  // 1. Evaluate Sleek Flanking Kinetic 3D Louver Colonnade Wings (3 sculptural fins per flank, |uv.x| > 0.625)
  vec3 wingCol = vec3(0.0);
  if (abs(uv.x) > CENTER_HALF_X - 0.016) {
    float iCenter = floor(uv.x / PITCH + 0.5);
    float t1 = 1e9, t2 = 1e9;
    vec2 locPos1 = vec2(0.0), locPos2 = vec2(0.0);
    vec2 locN1 = vec2(0.0, 1.0), locN2 = vec2(0.0, 1.0);
    float idx1 = 0.0, idx2 = 0.0;
    float th1 = 0.0, th2 = 0.0;
    float margin1 = 0.0, margin2 = 0.0;

    for (int k = -2; k <= 2; k++) {
      float idx = iCenter + float(k);
      float cx;
      if (!isValidWingBlade(idx, cx)) continue;
      float th = bladeAngle(idx, uPhase);
      vec2 ln;
      vec4 hit = intersectBlade(ro.xz, rd.xz, cx, th, ln);
      if (hit.x > 0.0) {
        if (hit.x < t1) {
          t2 = t1; locPos2 = locPos1; locN2 = locN1; idx2 = idx1; th2 = th1; margin2 = margin1;
          t1 = hit.x; locPos1 = hit.yz; locN1 = ln; idx1 = idx; th1 = th; margin1 = hit.w;
        } else if (hit.x < t2) {
          t2 = hit.x; locPos2 = hit.yz; locN2 = ln; idx2 = idx; th2 = th; margin2 = hit.w;
        }
      }
    }

    float tBack = (BACK_Z - ro.z) / rd.z;
    vec3 backP = ro + rd * tBack;
    wingCol = shadeLouverRecessWall(backP, uPhase);

    if (t2 < 1e8) {
      vec3 p2 = ro + rd * t2;
      vec3 c2 = shadeBladeHit(p2, locPos2, locN2, idx2, th2, V, uPhase);
      float cov2 = smoothstep(0.0, pxWorld * 1.45, margin2);
      wingCol = mix(wingCol, c2, cov2);
    }
    if (t1 < 1e8) {
      vec3 p1 = ro + rd * t1;
      vec3 c1 = shadeBladeHit(p1, locPos1, locN1, idx1, th1, V, uPhase);
      float cov1 = smoothstep(0.0, pxWorld * 1.45, margin1);
      wingCol = mix(wingCol, c1, cov1);
    }

    float wingEdgeDist = max(0.0, abs(uv.x) - CENTER_HALF_X);
    float wingRevealAO = mix(0.14, 1.0, smoothstep(0.0, 0.024, wingEdgeDist));
    wingCol *= wingRevealAO;
  }

  // 2. Composite Wide ~62% Central Stealth Dark Brushed-Titanium Presentation Monolith!
  float inCenterMask = 1.0 - smoothstep(CENTER_HALF_X - aa, CENTER_HALF_X + aa, abs(uv.x));
  vec3 col = wingCol;
  if (inCenterMask > 0.001) {
    vec3 centerCol = shadeCentralTitaniumMonolith(uv, V, uPhase);
    col = mix(col, centerCol, inCenterMask);
  }

  // 3. 100% Analytical Vertical Burnished Rose-Bronze Divider Mullions (|uv.x| = CENTER_HALF_X) + Companion Fillet!
  float ax = abs(uv.x);
  float sx = (uv.x >= 0.0) ? 1.0 : -1.0;
  float hwMull = 0.0024; // ~10.4px vertical rose-bronze mullion
  float dMull = abs(ax - CENTER_HALF_X);
  float mMull = (1.0 - smoothstep(hwMull - aa, hwMull + aa, dMull)) * (1.0 - smoothstep(SOFFIT_Y - aa, SOFFIT_Y + aa, abs(uv.y)));

  float cFilX = CENTER_HALF_X - 0.017;
  float hwFilX = 0.0009; // ~3.9px inner architectural rose-bronze reveal pinstripe
  float dFilX = abs(ax - cFilX);
  float mFilX = (1.0 - smoothstep(hwFilX - aa, hwFilX + aa, dFilX)) * (1.0 - smoothstep(SOFFIT_Y - aa, SOFFIT_Y + aa, abs(uv.y)));

  float gMull = (1.0 - smoothstep(hwMull, hwMull + 0.007, dMull)) * (1.0 - mMull);
  float gFilX = (1.0 - smoothstep(hwFilX, hwFilX + 0.004, dFilX)) * (1.0 - mFilX);
  col *= (1.0 - 0.60 * clamp(gMull + gFilX * 0.75, 0.0, 1.0));

  if (mMull > 0.001) {
    float uM = clamp(((ax - CENTER_HALF_X) * sx) / hwMull, -1.0, 1.0);
    vec3 mullCol = shadeRoseBronzeTrim(uv, vec2(1.0, 0.0), uM, uv.y, V, uPhase, 0.0) * evalSoffitContactAO(uv.y, 0.0);
    col = mix(col, mullCol, mMull);
  }
  if (mFilX > 0.001) {
    float uF = clamp(((ax - cFilX) * sx) / hwFilX, -1.0, 1.0);
    vec3 filCol = shadeRoseBronzeTrim(uv, vec2(1.0, 0.0), uF, uv.y, V, uPhase + 0.9, 0.0) * evalSoffitContactAO(uv.y, 0.0);
    col = mix(col, filCol, mFilX);
  }

  // 4. Sleek Overhanging Top & Bottom Dark PVD Titanium Soffits (5.8% each) + Ultra-Fine 4K Horizontal CNC Grain!
  float ay = abs(uv.y);
  float sy = (uv.y >= 0.0) ? 1.0 : -1.0;
  float beamMask = smoothstep(SOFFIT_Y - aa, SOFFIT_Y + aa, ay);
  float trimHalfW = 0.0022; // ~9.5px crisp 45-deg burnished rose-bronze horizontal reveal rail
  float dTrim = abs(ay - SOFFIT_Y);
  float trimMask = 1.0 - smoothstep(trimHalfW - aa, trimHalfW + aa, dTrim);

  if (beamMask > 0.001) {
    float hb1 = pgrad(vec2(uv.x * 26.0, uv.y * 1360.0), vec2(52.0, 2720.0));
    float hb2 = pgrad(vec2(uv.x * 60.0, uv.y * 2500.0), vec2(120.0, 5000.0));
    float hb3 = pgrad(vec2(uv.x * 116.0, uv.y * 3900.0), vec2(232.0, 7800.0));
    float hBrush = hb1 * 0.44 + hb2 * 0.34 + hb3 * 0.22;

    float lipDist = max(0.0, ay - SOFFIT_Y);
    float lipSlope = (1.0 - smoothstep(0.0, 0.0080, lipDist)) * (-sy) * 0.42;

    vec3 Nbeam = normalize(vec3(hBrush * 0.022, lipSlope + hBrush * 0.068, 1.0));
    vec3 Rbeam = reflect(-V, Nbeam);
    vec3 envBeam = sampleStealthTitaniumEnv(Rbeam, uv.x, uv.y, uPhase);
    vec3 tiF0 = vec3(0.18, 0.21, 0.26);
    vec3 Fbeam = tiF0 + (1.0 - tiF0) * pow(1.0 - max(dot(Nbeam, V), 0.0), 5.0);
    float diagSweep = 0.50 + 0.50 * cos(uv.x * 4.4 - uv.y * 2.0 - uPhase + 0.55);
    vec3 beamCol = (vec3(0.005, 0.006, 0.010) + envBeam * Fbeam * (0.48 + 0.72 * pow(diagSweep, 1.5)))
                 * (0.84 + 0.20 * hBrush);
    col = mix(col, beamCol, beamMask);
  }

  if (trimMask > 0.001) {
    float trimU = clamp(((ay - SOFFIT_Y) * sy) / trimHalfW, -1.0, 1.0);
    vec3 trimCol = shadeRoseBronzeTrim(uv, vec2(0.0, 1.0), trimU, uv.x, V, uPhase, 1.0);
    col = mix(col, trimCol, trimMask);
  }

  // Subtle dark architectural vignette
  float vig = 1.0 - smoothstep(0.76, 1.48, length(uv * vec2(0.84, 1.10)));
  col *= mix(0.78, 1.0, vig);

  // ACES Filmic tone mapping + sRGB + deterministic triangular +/-1.25/255 anti-banding dither
  col = acesFilm(col * 1.02);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));

  float d1 = hash12(px + vec2(0.37, 0.71));
  float d2 = hash12(px + vec2(11.13, 5.89));
  col += (d1 - d2) * (1.25 / 255.0);

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export const SCENE_META = {
  id: 'n14_03',
  filename: 'Luxury dark titanium kinetic architectural louvers copper 4K loop.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

async function main() {
  const args = process.argv.slice(2);
  const stillIdx = args.includes('--still') ? parseInt(args[args.indexOf('--still') + 1] || '120', 10) : -1;
  const outArg = args.includes('--out') ? args[args.indexOf('--out') + 1] : null;
  const stripArg = args.includes('--strip-out') ? args[args.indexOf('--strip-out') + 1] : null;
  const firstFrameArg = args.includes('--first-frame-png') ? args[args.indexOf('--first-frame-png') + 1] : null;
  const loopCheckArg = args.includes('--loop-check-png') ? args[args.indexOf('--loop-check-png') + 1] : null;

  const proofDir = path.join(STUDIO_DIR, 'renders', 'NonAI_014_drop2_proofs');

  if (stillIdx >= 0) {
    const stillOut = outArg || path.join(proofDir, 'n14_03_dark_titanium_kinetic_louvers_4k_still.png');
    const stripOut = stripArg || path.join(proofDir, 'n14_03_dark_titanium_kinetic_louvers_motion_strip_2x2.png');
    const res = await renderWebgl24k({
      fragmentShader: FRAGMENT_SHADER,
      width: SCENE_META.width,
      height: SCENE_META.height,
      fps: SCENE_META.fps,
      frames: SCENE_META.frames,
      stillFrame: stillIdx,
      outPath: stillOut,
      motionStripFrames: [0, 60, 120, 180],
      motionStripOutPath: stripOut,
    });
    const cropOut = path.join(proofDir, 'n14_03_dark_titanium_kinetic_louvers_crop100.png');
    // Top-right architectural junction framing soffit overhang AO + rose-bronze mullion + wide dark titanium stage + 3D kinetic louvers!
    execFileSync('ffmpeg', [
      '-y', '-loglevel', 'error', '-i', stillOut,
      '-vf', 'crop=960:960:2880:0',
      cropOut,
    ]);
    console.log(JSON.stringify({ ...res, cropOut }, null, 2));
    return;
  }

  const batchDir = getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K'), 8);
  const outMp4 = outArg || path.join(batchDir, SCENE_META.filename);
  const firstPng = firstFrameArg || path.join(proofDir, 'n14_03_f000.png');
  const loopPng = loopCheckArg || path.join(proofDir, 'n14_03_f240.png');

  const t0 = Date.now();
  const res = await renderWebgl24k({
    fragmentShader: FRAGMENT_SHADER,
    width: SCENE_META.width,
    height: SCENE_META.height,
    fps: SCENE_META.fps,
    frames: SCENE_META.frames,
    outPath: outMp4,
    firstFramePngPath: firstPng,
    loopCheckPngPath: loopPng,
    onProgress: (f, total) => {
      if (f % 48 === 0 || f === total) {
        const elapsedSec = (Date.now() - t0) / 1000;
        console.log(`[n14_03] ${f}/${total} frames (${elapsedSec.toFixed(1)}s)`);
      }
    },
  });
  console.log(JSON.stringify(res, null, 2));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
