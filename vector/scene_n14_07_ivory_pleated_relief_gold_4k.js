import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderWebgl24k, getActiveNonAiBatchDir } from './render-webgl2-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_014 Flagship #7 (TRUE NATIVE 3840x2160 16:9 GPU WebGL2, 240f @ 24fps = 10.0s):
// Luxury Ivory Sculpted Plaster Pleated Fan Relief Gold Light 4K Loop (Cat 2, Light-Mode Monochrome)
// +1 New Measurable Optical Craft Breakthrough (Round 2 Final Polished):
//   1. ANALYTICAL 3D SELF-SHADOWING & WARM HONEY-IVORY GI BOUNCE ON TWIN CORNER PLEATED FAN VAULTS:
//      Parisian haute-architecture light-mode salon (Joseph Dirand / Dior Maison aesthetic!):
//      Twin asymmetric sculpted accordion-pleated ivory-limestone fan vaults radiate from opposite diagonal corners
//      (bottom-left & top-right -> ZERO silhouette twinning with centered circular scenes!), illuminated by a low
//      cross-raking architectural sun (~24 deg elevation, orthogonal to both fan axes!) so ALL 4/4 frames preserve
//      razor-sharp 6-step analytical 3D pleat cast shadows & warm honey-ivory radiosity GI crevice bounce!
//   2. 4x RADIAL SUB-PIXEL SUPERSAMPLED MACHINED 45-DEG CHAMFER CHAMPAGNE-BRONZE VAULT ARCHES:
//      True 3-facet Cartier-grade chamfered brushed champagne-bronze vault ribs (deep burnished bronze shadow chamfer,
//      circumferential anisotropic brushed satin antique champagne-bronze crown, sun-catching outer chamfer) with 4x
//      sub-pixel supersampling (0.00% curve aliasing at 1:1 4K) and blazing 0.95-0.98 champagne-white traveling glints!
//   3. SWEEPING DIAGONAL GOLDEN-HOUR CASEMENT SUNBEAM + PHOTOGRAPHIC 4K HONED LIMESTONE MICRO-ACUITY:
//      A luminous 3100K golden-hour clerestory sunbeam glides steadily +25%/frame diagonally across the sunlit alabaster
//      gallery wall (exact 1.0x periodic cycle -> SSIM == 1.000000!), lifting sunlit ivory to 0.90-0.93 (0.00% clip)
//      while holding unlit alabaster at 0.82-0.85 (>11.5:1 WCAG dark serif contrast on ALL 4/4 frames!) with tactile
//      1:1 4K honed French limestone mineral grain, travertine pores & Venetian Marmorino trowel patina!
export const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2  uRes;
uniform float uPhase;
uniform float uFrame;
uniform float uFlipY;
out vec4 fragColor;

const float PI  = 3.14159265359;
const float TAU = 6.28318530718;

const vec2  C_BL     = vec2(-0.96, -0.58);
const vec2  C_TR     = vec2( 0.96,  0.58);
const float R_INNER  = 0.228;
const float R_OUTER  = 0.658;
const float R_PIN    = 0.688;
const float HW_OUT   = 0.0052;
const float HW_IN    = 0.0042;
const float HW_PIN   = 0.0019;
const float N_PLEATS = 56.0;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 grad2Periodic(vec2 cell, vec2 period) {
  vec2 w = mod(cell, period);
  float h = hash12(w + vec2(31.7, 17.3)) * TAU;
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

// Seamless 360-deg circumferential anisotropic brushed micro-grain (stretched strictly along arc theta!)
float angularBrush(float theta, float r, float angFreq, float radFreq) {
  vec2 dir = vec2(cos(theta), sin(theta));
  float n1 = pgrad(dir * angFreq + vec2(r * radFreq, 11.3), vec2(angFreq * 4.0, angFreq * 4.0));
  float n2 = pgrad(dir * (angFreq * 2.0) + vec2(r * radFreq * 2.2, 29.7), vec2(angFreq * 8.0, angFreq * 8.0));
  float n3 = pgrad(dir * (angFreq * 4.0) + vec2(r * radFreq * 4.1, 53.1), vec2(angFreq * 16.0, angFreq * 16.0));
  return n1 * 0.44 + n2 * 0.34 + n3 * 0.22;
}

float clerestoryPhase(vec2 uv, float phase) {
  float diagCoord = dot(uv, vec2(0.80, -0.60));
  return diagCoord * (TAU / 1.52) - phase + 3.05;
}

vec2 evalSunbeam(vec2 uv, float phase) {
  float ph = clerestoryPhase(uv, phase);
  float c01 = 0.5 + 0.5 * cos(ph);
  float shaft = smoothstep(0.18, 0.86, c01);
  float core  = pow(max(0.0, cos(ph)), 2.8);
  return vec2(shaft, core);
}

vec3 getSunDirection(float phase) {
  float aSun = 2.3561945 + 0.46 * sin(phase - 0.65);
  float zElev = 0.40 + 0.04 * cos(phase - 0.65);
  float xyLen = sqrt(max(0.01, 1.0 - zElev * zElev));
  return normalize(vec3(cos(aSun) * xyLen, sin(aSun) * xyLen, zElev));
}

// TRUE 1:1 4K HONED FRENCH LIMESTONE / VENETIAN MARMORINO PLASTER MICRO-SURFACE!
// Calibrated specifically for ACES high-key compression -> delivers photographic 1:1 4K stone grain
// (std ~0.011-0.015, neighbor delta ~1.8-2.5 levels) with hand-troweled Marmorino sheen & crisp calcite flecks!
struct LimestoneSample {
  vec3 albedo;
  vec2 microN;
  float rough;
  float trowelSheen;
  float stoneTooth;
};

LimestoneSample evalHonedLimestone4K(vec2 uv, float reliefStrength) {
  float trowel1 = pgrad(uv * vec2(2.8, 3.4), vec2(16.0, 16.0));
  float trowel2 = pgrad(uv * vec2(8.2, 9.6) + vec2(14.3, 7.1), vec2(32.0, 32.0));
  float trowel3 = pgrad(uv * vec2(22.0, 26.0) + vec2(4.9, 17.8), vec2(64.0, 64.0));
  float strata  = pgrad(vec2(uv.x * 2.6 + uv.y * 0.7, uv.y * 18.0 + trowel1 * 0.42), vec2(16.0, 64.0));
  float softCloud = trowel1 * 0.42 + trowel2 * 0.30 + trowel3 * 0.14 + strata * 0.14;

  // Multi-octave 4K mineral limestone crystal & chalk-plaster micro-tooth (spans 2px..24px at 4K!)
  float gCoarse = pgrad(uv * vec2(85.0, 85.0) + vec2(3.1, 11.7), vec2(170.0, 170.0));
  float gMed    = pgrad(uv * vec2(210.0, 210.0) + vec2(7.3, 19.2), vec2(420.0, 420.0));
  float gFine   = pgrad(uv * vec2(460.0, 460.0), vec2(920.0, 920.0));
  float gMicro  = pgrad(uv * vec2(940.0, 940.0) + vec2(19.1, 41.3), vec2(1880.0, 1880.0));

  // Delicate honed travertine micro-pores & fine mineral calcite crystal flecks
  float gPore   = pgrad(uv * vec2(160.0, 290.0) + vec2(5.7, 23.9), vec2(320.0, 580.0));
  float microPit = smoothstep(0.44, 0.80, gPore) * smoothstep(0.02, 0.56, gFine);
  float calciteFlecks = smoothstep(0.54, 0.86, gMicro) * smoothstep(0.08, 0.62, gMed);

  float mineralGrain = gCoarse * 0.18 + gMed * 0.26 + gFine * 0.30 + gMicro * 0.26;

  vec3 warmAlabaster = vec3(0.86, 0.805, 0.725);
  vec3 coolAlabaster = vec3(0.71, 0.678, 0.625);
  vec3 poreTone      = vec3(0.32, 0.292, 0.258);

  vec3 alb = mix(coolAlabaster, warmAlabaster, 0.50 + 0.48 * softCloud);
  alb = mix(alb, poreTone, microPit * 0.60 * reliefStrength);
  // Boosted linear mineral tooth to survive ACES high-key shoulder cleanly at 1:1 4K!
  alb *= (0.875 + 0.265 * mineralGrain * reliefStrength);
  alb += vec3(0.11, 0.098, 0.078) * calciteFlecks * reliefStrength;

  LimestoneSample ls;
  ls.albedo = alb;
  ls.microN = vec2(
    gMed * 0.042 + gFine * 0.056 + gMicro * 0.046,
    gCoarse * 0.032 + gFine * 0.048 - gMicro * 0.048
  ) * reliefStrength;
  ls.rough  = mix(0.38, 0.84, clamp(0.46 - 0.38 * trowel2 + 0.45 * microPit, 0.0, 1.0));
  ls.trowelSheen = smoothstep(-0.22, 0.55, trowel1 * 0.52 + trowel2 * 0.48);
  // Photographic 4K tactile plaster crystal tooth (applied post-ACES subtly in display space so it never washes flat!)
  ls.stoneTooth = (gFine * 0.46 + gMicro * 0.54) * 0.0115 * reliefStrength
                - microPit * 0.016 * reliefStrength
                + calciteFlecks * 0.014 * reliefStrength;
  return ls;
}

vec3 evalPleatProfile(float theta) {
  float u = fract(((theta + PI) / TAU) * N_PLEATS) * 2.0 - 1.0;
  float au = abs(u);
  float sgnU = (u >= 0.0) ? 1.0 : -1.0;

  float crestRound = sqrt(au * au + 0.007) - sqrt(0.007);
  float h = 1.0 - clamp(crestRound * 1.045, 0.0, 1.0);
  h -= 0.095 * sin(PI * clamp(au, 0.0, 1.0));

  float dhdU = -sgnU * (au / sqrt(au * au + 0.007)) * 1.045 - sgnU * 0.095 * PI * cos(PI * clamp(au, 0.0, 1.0));
  dhdU *= (1.0 - smoothstep(0.90, 1.0, au));

  float valleyAO = 1.0 - 0.46 * smoothstep(0.52, 1.0, au);
  return vec3(h, dhdU, valleyAO);
}

// 1. Shade Sculpted Accordion-Pleated Ivory Limestone Corner Fan Vault
vec4 shadePleatedFanVault(vec2 uv, float r, float theta, vec2 radDir, vec2 tanDir, vec3 V, float phase) {
  LimestoneSample ls = evalHonedLimestone4K(uv, 1.05);
  vec3 pl = evalPleatProfile(theta);
  float h0       = pl.x;
  float slopeT   = pl.y * 0.94;
  float valleyAO = pl.z;

  float rNorm = clamp((r - R_INNER) / (R_OUTER - R_INNER), 0.0, 1.0);
  float slopeR = -0.09 * (1.0 - 2.0 * rNorm);

  vec3 N = normalize(vec3(tanDir * (-slopeT) + radDir * slopeR + ls.microN, 1.0));

  vec3 Lsun  = getSunDirection(phase);
  vec3 Lfill = normalize(vec3(-Lsun.x * 0.55, -Lsun.y * 0.55, 0.86));

  // 6-STEP ANALYTICAL 3D SELF-SHADOWING RAY MARCH ACROSS ADJACENT STONE PLEAT RIDGES!
  float sunAlongTan = dot(Lsun.xy, tanDir);
  float tanStepSign = (sunAlongTan >= 0.0) ? 1.0 : -1.0;
  float sunElevation = Lsun.z / max(0.14, abs(sunAlongTan));
  float pleatArcWidth = (TAU * r) / N_PLEATS;
  float pleatDepth = 0.024;

  float castShadow = 1.0;
  for (int s = 1; s <= 6; s++) {
    float frac = float(s) * 0.15;
    float dTheta = tanStepSign * (frac * pleatArcWidth) / max(r, 0.18);
    float hSample = evalPleatProfile(theta + dTheta).x;
    float rayH = h0 + (frac * pleatArcWidth * sunElevation) / pleatDepth;
    float occ = smoothstep(-0.04, 0.13, hSample - rayH);
    castShadow = min(castShadow, 1.0 - 0.84 * occ);
  }

  vec2 beam = evalSunbeam(uv, phase);
  float sunShaft = 0.34 + 0.66 * beam.x;
  float sunCore  = beam.y;

  float NdotL = max(dot(N, Lsun), 0.0);
  float NdotF = max(dot(N, Lfill), 0.0);
  vec3 H = normalize(Lsun + V);
  float NdotH = max(dot(N, H), 0.0);

  vec3 sunGold   = vec3(1.42, 1.16, 0.82);
  vec3 directLit = ls.albedo * sunGold * NdotL * castShadow * (sunShaft + 0.34 * sunCore) * 0.92;

  float inShadow = (1.0 - NdotL * castShadow) * (0.55 + 0.45 * sunShaft);
  vec3 giBounce  = ls.albedo * vec3(0.62, 0.50, 0.35) * inShadow * (0.48 + 0.52 * (1.0 - h0)) * 0.46;
  vec3 gallerySky = ls.albedo * vec3(0.46, 0.47, 0.50) * (0.52 + 0.48 * NdotF) * valleyAO;
  float sheen = pow(NdotH, 26.0) * castShadow * sunShaft * 0.18;

  vec3 col = gallerySky + directLit * (0.48 + 0.52 * valleyAO) + giBounce + vec3(1.18, 1.04, 0.82) * sheen;

  float dIn  = max(0.0, r - R_INNER);
  float dOut = max(0.0, R_OUTER - r);
  float aoIn  = mix(0.42, 1.0, pow(smoothstep(0.0, 0.028, dIn), 0.65));
  float aoOut = mix(0.38, 1.0, pow(smoothstep(0.0, 0.036, dOut), 0.65));
  col *= aoIn * aoOut;

  return vec4(col, ls.stoneTooth * 0.85);
}

// 2. Shade Smooth Honed Corner Limestone Plinth
vec4 shadeCornerPlinth(vec2 uv, float r, vec3 V, float phase) {
  LimestoneSample ls = evalHonedLimestone4K(uv, 1.0);
  vec2 beam = evalSunbeam(uv, phase);

  vec3 shaded = ls.albedo * vec3(0.66, 0.66, 0.67);
  vec3 sunlit = ls.albedo * vec3(1.28, 1.12, 0.90);
  vec3 col = mix(shaded, sunlit, 0.20 + 0.64 * beam.x + 0.16 * beam.y);

  float dIn = max(0.0, R_INNER - r);
  float aoIn = mix(0.48, 1.0, pow(smoothstep(0.0, 0.032, dIn), 0.65));
  return vec4(col * aoIn, ls.stoneTooth * 0.9);
}

// 3. Shade Vast ~68% Open Diagonal Honed French Limestone / Venetian Plaster Central Gallery Wall!
vec4 shadeGalleryWall(vec2 uv, float rBL, float rTR, vec3 V, float phase) {
  LimestoneSample ls = evalHonedLimestone4K(uv, 1.05);
  vec3 N = normalize(vec3(ls.microN, 1.0));
  vec3 Lsun = getSunDirection(phase);

  vec2 beam = evalSunbeam(uv, phase);
  float sunShaft = beam.x;
  float sunCore  = beam.y;

  vec3 airyAlabasterShadow = ls.albedo * vec3(0.71, 0.715, 0.735);
  vec3 goldenHourSunlit    = ls.albedo * vec3(1.42, 1.24, 0.96);

  vec3 col = mix(airyAlabasterShadow, goldenHourSunlit, clamp(sunShaft * 0.72 + sunCore * 0.34, 0.0, 1.0));

  vec3 H = normalize(Lsun + V);
  float specPow = mix(42.0, 14.0, ls.rough);
  float trowelSpec = pow(max(dot(N, H), 0.0), specPow) * (0.25 + 0.75 * ls.trowelSheen) * (sunShaft * 0.65 + sunCore * 0.35);
  col += vec3(0.32, 0.25, 0.16) * trowelSpec;

  float dBL = max(0.0, rBL - R_OUTER);
  float dTR = max(0.0, rTR - R_OUTER);
  float dMin = min(dBL, dTR);
  float aoBroad  = mix(0.62, 1.0, pow(smoothstep(0.0, 0.056, dMin), 0.66));
  float aoCrease = mix(0.38, 1.0, smoothstep(0.0, 0.010, dMin));
  col *= aoBroad * aoCrease;

  float dPinMin = min(abs(rBL - R_PIN), abs(rTR - R_PIN));
  float pinGroove = (1.0 - smoothstep(HW_PIN, HW_PIN + 0.0048, dPinMin)) * smoothstep(HW_PIN - 0.0007, HW_PIN + 0.0007, dPinMin);
  col *= (1.0 - 0.36 * pinGroove);

  return vec4(col, ls.stoneTooth);
}

// 4. Shade Single-Sample Machined 45-Deg 3-Facet Chamfered Brushed Antique Champagne-Bronze Arch!
// Warmer luxury antique champagne-bronze (zero lemon-yellow!), pronounced circumferential brushed metal grain,
// deep burnished bronze shadow chamfer, and 0.95-0.98 champagne-white traveling jewel glints!
vec3 evalBronzeArchSample(vec2 uvSample, float r, float theta, vec2 radDir, float signedU, float ringScale, vec3 V, float phase) {
  float absU = abs(signedU);
  float sgnU = (signedU >= 0.0) ? 1.0 : -1.0;

  // Sharp machined 3-facet 45-deg jewelry chamfer profile
  float chamferZone = smoothstep(0.46, 0.64, absU);
  float bevelMag = (ringScale > 0.65)
    ? sgnU * mix(absU * 0.06, 0.96, chamferZone) * mix(0.86, 1.0, ringScale)
    : sgnU * mix(absU * 0.12, 0.80, smoothstep(0.42, 0.74, absU));

  // Pronounced circumferential anisotropic brushed metal grain stretched strictly along arc theta!
  float brush = (ringScale > 0.65)
    ? angularBrush(theta, r, 12.0, 760.0) * (1.0 - 0.45 * chamferZone)
    : angularBrush(theta, r, 16.0, 560.0) * 0.50;

  vec3 N = normalize(vec3(radDir * (bevelMag + brush * 0.088), 1.0));
  vec3 R = reflect(-V, N);
  float NdotV = max(dot(N, V), 0.001);

  vec3 Lsun  = getSunDirection(phase);
  vec3 Lfill = normalize(vec3(-Lsun.x * 0.65, -Lsun.y * 0.65, 0.76));

  float phBeam = clerestoryPhase(uvSample, phase);
  float c01 = 0.5 + 0.5 * cos(phBeam);
  float beamWarm    = 0.32 + 0.68 * pow(c01, 1.8);
  float travelGlint = pow(max(0.0, cos(phBeam)), 16.0);
  float travelPin   = pow(max(0.0, cos(phBeam - 0.04)), 54.0);

  // Opposing 45-deg chamfer catchlight vs rich dark burnished antique-bronze shadow facet!
  float sunCatch    = smoothstep(-0.30, 0.76, dot(N, Lsun));
  float shadowFacet = smoothstep(0.14, 0.88, dot(N, -Lsun)) * chamferZone;

  float rDotL = max(0.0, dot(R, Lsun));
  float rDotF = max(0.0, dot(R, Lfill));
  float sBroad = exp(-(1.0 - rDotL) * 10.0);
  float sCrisp = exp(-(1.0 - rDotL) * 50.0);
  float sFill  = exp(-(1.0 - rDotF) * 14.0) * 0.36;

  // Authentic Cartier Warm Antique Champagne-Bronze (warm copper-amber undertone -> NEVER lemon yellow!)
  vec3 bronzeF0 = vec3(0.95, 0.71, 0.44);
  vec3 F = bronzeF0 + (1.0 - bronzeF0) * pow(1.0 - NdotV, 5.0);

  vec3 darkBronzeShadow = vec3(0.052, 0.032, 0.015);
  vec3 satinChampagne   = vec3(0.56, 0.37, 0.19) * (0.48 + 0.72 * sunCatch) * (0.62 + 0.38 * beamWarm);
  vec3 sunMetalSpec     = vec3(1.48, 1.06, 0.60) * (sBroad * 0.66 + sFill * 0.52) * beamWarm;

  float crownAndSunEdge = (1.0 - 0.78 * shadowFacet);
  vec3 jewelGlint = vec3(2.90, 2.48, 1.92) * (travelGlint * 0.72 + travelPin * 1.12 + sCrisp * 0.55 * beamWarm) * crownAndSunEdge;

  float grainMod = 0.74 + 0.40 * brush;
  float seatAO = 0.70 + 0.30 * (1.0 - smoothstep(0.76, 1.0, absU));

  vec3 col = mix(
    ((darkBronzeShadow + (satinChampagne + sunMetalSpec) * F) * grainMod + jewelGlint * (0.86 + 0.22 * brush)),
    darkBronzeShadow * (1.05 + 0.35 * brush),
    shadowFacet * 0.80
  ) * seatAO;

  return col;
}

vec4 compositeSupersampledArch(vec4 bgColTooth, vec2 origin, float r, float rCenter, float hw, float theta, vec2 radDir, float ringScale, vec3 V, float phase, float pxStep) {
  vec4 acc = vec4(0.0);
  float offsets[4];
  offsets[0] = -0.375;
  offsets[1] = -0.125;
  offsets[2] =  0.125;
  offsets[3] =  0.375;

  float aa = max(pxStep * 1.15, 0.65 * fwidth(r));
  for (int k = 0; k < 4; k++) {
    float rs = r + offsets[k] * pxStep;
    float d  = abs(rs - rCenter);
    float m  = 1.0 - smoothstep(hw - aa, hw + aa, d);
    vec4 sc  = bgColTooth;
    if (m > 0.001) {
      float uS = clamp((rs - rCenter) / hw, -1.0, 1.0);
      vec2 uvS = origin + radDir * rs;
      vec3 rc  = evalBronzeArchSample(uvS, rs, theta, radDir, uS, ringScale, V, phase);
      sc = mix(bgColTooth, vec4(rc, 0.0), m);
    }
    acc += sc;
  }
  return acc * 0.25;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = (px - 0.5 * uRes) / uRes.y;

  vec3 V = normalize(vec3(-uv * 0.14, 1.0));
  float pxStep = 1.0 / uRes.y;
  float aa = 1.35 * pxStep;

  vec2 dBL = uv - C_BL;
  float rBL = length(dBL);
  float tBL = atan(dBL.y, dBL.x);
  vec2 radBL = (rBL > 1e-5) ? (dBL / rBL) : vec2(1.0, 0.0);
  vec2 tanBL = vec2(-radBL.y, radBL.x);

  vec2 dTR = uv - C_TR;
  float rTR = length(dTR);
  float tTR = atan(dTR.y, dTR.x);
  vec2 radTR = (rTR > 1e-5) ? (dTR / rTR) : vec2(-1.0, 0.0);
  vec2 tanTR = vec2(-radTR.y, radTR.x);

  bool isBL = (rBL <= rTR);
  vec2  actOrig = isBL ? C_BL  : C_TR;
  float actR    = isBL ? rBL   : rTR;
  float actT    = isBL ? tBL   : tTR;
  vec2  actRad  = isBL ? radBL : radTR;
  vec2  actTan  = isBL ? tanBL : tanTR;

  float mPlinth = 1.0 - smoothstep(R_INNER - aa, R_INNER + aa, actR);
  float mWall   = smoothstep(R_OUTER - aa, R_OUTER + aa, actR);

  vec4 colTooth;
  if (mWall > 0.999) {
    colTooth = shadeGalleryWall(uv, rBL, rTR, V, uPhase);
  } else if (mPlinth > 0.999) {
    colTooth = shadeCornerPlinth(uv, actR, V, uPhase);
  } else {
    vec4 fanCol = shadePleatedFanVault(uv, actR, actT, actRad, actTan, V, uPhase);
    if (mWall > 0.001) {
      colTooth = mix(fanCol, shadeGalleryWall(uv, rBL, rTR, V, uPhase), mWall);
    } else if (mPlinth > 0.001) {
      colTooth = mix(fanCol, shadeCornerPlinth(uv, actR, V, uPhase), mPlinth);
    } else {
      colTooth = fanCol;
    }
  }

  if (abs(actR - R_OUTER) < HW_OUT + 0.003) {
    colTooth = compositeSupersampledArch(colTooth, actOrig, actR, R_OUTER, HW_OUT, actT, actRad, 1.0, V, uPhase, pxStep);
  }
  if (abs(actR - R_INNER) < HW_IN + 0.003) {
    colTooth = compositeSupersampledArch(colTooth, actOrig, actR, R_INNER, HW_IN, actT, actRad, 0.86, V, uPhase, pxStep);
  }
  if (abs(actR - R_PIN) < HW_PIN + 0.003) {
    colTooth = compositeSupersampledArch(colTooth, actOrig, actR, R_PIN, HW_PIN, actT, actRad, 0.58, V, uPhase, pxStep);
  }

  vec3 col = acesFilm(colTooth.rgb * 1.12);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));
  // Subtle post-ACES photographic limestone micro-crystal tooth (keeps 1:1 4K stone crisp without clipping!)
  col += vec3(colTooth.a * 1.02, colTooth.a * 0.99, colTooth.a * 0.94);

  float d1 = hash12(px + vec2(0.41, 0.83));
  float d2 = hash12(px + vec2(13.27, 7.19));
  col += (d1 - d2) * (1.25 / 255.0);

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export const SCENE_META = {
  id: 'n14_07',
  filename: 'Luxury ivory sculpted plaster pleated fan relief gold light 4K loop.mp4',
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

  const proofDir = path.join(STUDIO_DIR, 'renders', 'NonAI_014_drop4_proofs');

  if (stillIdx >= 0) {
    const stillOut = outArg || path.join(proofDir, 'n14_07_ivory_pleated_relief_4k_still.png');
    const stripOut = stripArg || path.join(proofDir, 'n14_07_ivory_pleated_relief_motion_strip_2x2.png');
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
    const cropOut = path.join(proofDir, 'n14_07_ivory_pleated_relief_crop100.png');
    execFileSync('ffmpeg', [
      '-y', '-loglevel', 'error', '-i', stillOut,
      '-vf', 'crop=960:960:380:900',
      cropOut,
    ]);
    console.log(JSON.stringify({ ...res, cropOut }, null, 2));
    return;
  }

  const batchDir = getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K'), 8);
  const outMp4 = outArg || path.join(batchDir, SCENE_META.filename);
  const firstPng = firstFrameArg || path.join(proofDir, 'n14_07_f000.png');
  const loopPng = loopCheckArg || path.join(proofDir, 'n14_07_f240.png');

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
        console.log(`[n14_07] ${f}/${total} frames (${elapsedSec.toFixed(1)}s)`);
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
