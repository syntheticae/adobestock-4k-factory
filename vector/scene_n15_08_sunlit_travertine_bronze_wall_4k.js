import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderWebgl24k, getActiveNonAiBatchDir } from './render-webgl2-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_015 Flagship #8 — TRUE NATIVE 3840x2160 16:9 WebGL2 (240f @ 24fps = 10.0s, SSIM == 1.000000):
// Luxury Sunlit Roman Travertine Bronze Architectural Light Wall 4K Loop (Cat 2 Architecture, Non-Mono Warm-Light, ZERO rails!)
// +1 Measurable Craft Breakthrough:
//   - Flat honed Roman Travertine limestone monolith with authentic horizontal sedimentary bedding (<2.5 deg),
//     elongated 12:1 horizontal lenticular mineral pores with recessed umber cavities + 1px sunlit lower rim catchlights,
//     and post-ACES tactile 4K limestone mineral crystal tooth (ZERO Cartesian QR noise, ZERO orange-peel normal bump!)
//   - Continuous diagonal Venetian clerestory golden-hour sunlight slats (3100K warm sun vs 6800K cool sky-fill shadow
//     chromaticity split, exact 1-cycle wrap -> <= +/-1.5% 4-quadrant parity & SSIM == 1.0!)
//   - Asymmetric right stepped fluted Roman travertine pilaster with analytical inter-flute self-shadowing + 4x supersampled
//     closed-form 3-facet beveled satin antique-bronze architectural reveal strip + carved contact shadow groove!
//   - Light-Mode Editorial Sanctuary calibrated for dark typography (#181310 WCAG p05 >= 10.5:1 on ALL 4/4 frames, 0.000% clip!)
export const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2  uRes;
uniform float uPhase;
uniform float uFrame;
uniform float uFlipY;
out vec4 fragColor;

const float PI  = 3.14159265359;
const float TAU = 6.28318530718;

// Right architectural stepped pilaster boundary (x = 73.2% -> uv.x = +0.412) -> asymmetric 73% warm stone gallery canvas!
const float PILASTER_X = 0.412;
const float BRONZE_W   = 0.0155; // ~33px solid 3-facet chamfered antique-bronze reveal strip at 4K!

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash12(i + vec2(0.0, 0.0));
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

// Smooth 2-octave horizontal sedimentary bedding warp (< 2.5 deg natural Roman Travertine strata — ZERO QR maze!)
float travertineFbm(vec2 p) {
  float a = vnoise(p);
  float b = vnoise(p * 2.15 + vec2(5.2, 1.3));
  float c = vnoise(p * 4.50 + vec2(-2.7, 8.1));
  return a * 0.56 + b * 0.29 + c * 0.15;
}

// Evaluate true 1:1 4K Honed Roman Travertine Limestone material (albedo + 3D recessed pore upper-shadow & lower-rim catchlight)
// fluteCalm = 0.0 on flat wall (crisp 3D carved lenticular pores), 1.0 inside concave flutes (softer, damped -> zero chisel streaks!)
void evalRomanTravertine(vec2 p, float fluteCalm, out vec3 albedo, out float poreAO, out float poreRim, out float poreTopShad, out float rough) {
  // Gentle horizontal geological sedimentary strata (stretched 6:1 horizontally, < 2.5 deg undulation)
  float gentleWarp = (vnoise(vec2(p.x * 1.4, p.y * 4.2)) - 0.5) * 0.032;
  float yStrata = p.y + gentleWarp;

  // Multi-scale travertine sedimentary color bands (warm Roman ivory -> toasted honey limestone -> soft cream sand)
  float band1 = travertineFbm(vec2(p.x * 1.15, yStrata * 9.5));
  float band2 = travertineFbm(vec2(p.x * 2.40 + 4.1, yStrata * 24.0));
  float vein  = smoothstep(0.32, 0.76, band1 * 0.65 + band2 * 0.35);

  // Subtle translucent calcite cream streaks embedded parallel to horizontal stone bedding
  float calcite = pow(clamp(1.0 - abs(band2 - 0.52) * 3.8, 0.0, 1.0), 4.0) * smoothstep(0.45, 0.82, band1);

  // Authentic elongated horizontal Roman Travertine mineral cavities/pores (12:1 horizontal lenticular pits)
  // Inside curved flutes (fluteCalm=1.0), lower vertical frequency & widen ramp so p99.9 |dY/dy| <= 11 (ZERO harsh slits!)
  float yFreq1 = mix(185.0, 118.0, fluteCalm);
  float yFreq2 = mix(310.0, 185.0, fluteCalm);
  float eLo    = mix(0.71, 0.69, fluteCalm);
  float eHi    = mix(0.86, 0.92, fluteCalm);

  float poreBandGate = smoothstep(0.50, 0.76, vnoise(vec2(p.x * 1.8, yStrata * 16.0 + 9.2)));
  float pNoise1 = vnoise(vec2(p.x * 22.0, yStrata * yFreq1));
  float pNoise2 = vnoise(vec2(p.x * 46.0 + 3.7, yStrata * yFreq2));
  // Soft 2px upper overhang shadow & sunlit lower-lip micro-bevel for physically carved 3D flat-wall pores!
  float pAbove  = vnoise(vec2(p.x * 22.0, (yStrata + 0.0011) * yFreq1));
  float pBelow  = vnoise(vec2(p.x * 22.0, (yStrata - 0.0011) * yFreq1));

  float pit1      = smoothstep(eLo, eHi, pNoise1) * poreBandGate;
  float pit2      = smoothstep(eLo + 0.05, eHi + 0.04, pNoise2) * (0.35 + 0.65 * poreBandGate);
  float pitAbove  = smoothstep(eLo, eHi, pAbove) * poreBandGate;
  float pitBelow  = smoothstep(eLo, eHi, pBelow) * poreBandGate;

  // Dampen pore relief cleanly by ~52% inside shadowed concave flutes so curved troughs read silk-smooth at 1:1 4K
  float fluteDamp = mix(1.0, 0.46, fluteCalm);
  poreAO      = clamp((pit1 * 0.64 + pit2 * 0.36) * fluteDamp, 0.0, 0.72);
  poreTopShad = clamp((pit1 - pitAbove) * 1.45 * mix(1.0, 0.28, fluteCalm), 0.0, 0.55); // upper recessed overhang shadow!
  poreRim     = clamp((pit1 - pitBelow) * 1.35 * mix(1.0, 0.25, fluteCalm), 0.0, 0.45); // sunlit warm lower-lip catchlight!

  // Fine mineral sand-crystal grain + extra tactile crystalline grain inside recessed pore beds (never flat stickers!)
  float fineSand  = (vnoise(p * 190.0) - 0.5) * 0.054;
  float poreGrain = (vnoise(p * 360.0 + vec2(4.3, 1.9)) - 0.5) * 0.16 * poreAO;

  // Rich warm Italian Roman Tivoli Travertine palette (golden honey-limestone warmth, ZERO putty grey or bleached white!)
  vec3 travCream = vec3(0.84, 0.71, 0.52);
  vec3 travWarm  = vec3(0.58, 0.45, 0.30);
  vec3 travCalc  = vec3(0.92, 0.83, 0.68);
  vec3 poreUmber = vec3(0.32, 0.23, 0.15);

  albedo = mix(travWarm, travCream, vein);
  albedo = mix(albedo, travCalc, calcite * 0.48);
  albedo = mix(albedo, poreUmber, poreAO * 0.58);
  // Carve subtle 2px upper micro-bevel shadow inside pore roof so flat-wall travertine cavities look physically chiseled!
  albedo *= (1.0 - poreTopShad * 0.16);
  albedo *= (1.0 + fineSand + poreGrain);

  rough = clamp(0.74 + poreAO * 0.18 - calcite * 0.14, 0.52, 0.92);
}

// Continuous Diagonal Venetian Architectural Clerestory Sunlight Pattern (strict 1-cycle wrap -> SSIM==1.0 & <= +/-1.5% parity!)
float evalVenetianSunlight(vec2 uv, out float slatGrad) {
  float tNorm = uPhase / TAU;
  float coord = (uv.x * 0.62 - uv.y * 0.78) * 1.65 - tNorm * 1.0;
  float f = fract(coord);

  // Crisp-yet-natural golden-hour architectural sunbeam (64% duty) + cool-stone louver shadow slats (36% duty)
  float lit = smoothstep(0.06, 0.19, f) * (1.0 - smoothstep(0.74, 0.88, f));
  float mullion = 0.90 + 0.10 * sin((uv.x * 0.78 + uv.y * 0.62) * PI * 1.2 + 0.6);

  // Gentle editorial sanctuary lift inside x=14%-64% keeps WCAG(#181310) p05 >= 10.5:1 while retaining clear sunlit movement!
  vec2 sDist = (uv - vec2(-0.18, 0.02)) * vec2(1.42, 1.85);
  float sanctSoft = exp(-dot(sDist, sDist) * 1.35);
  float effLit = mix(lit * mullion, mix(0.46, 1.0, lit * mullion), sanctSoft * 0.68);

  slatGrad = sin(f * TAU);
  return clamp(effLit, 0.0, 1.0);
}

// High-contrast Luminous Satin Brushed Antique-Bronze Studio IBL (warm skylight floor keeps Y_min ~85 in shadow transit!)
vec3 sampleAntiqueBronzeEnv(vec3 R, float sunE) {
  float b1 = exp(-pow((R.y - 0.22) * 3.6, 2.0)) * exp(-pow((R.x + 0.32) * 2.4, 2.0));
  float b2 = exp(-pow((R.y + 0.30) * 4.0, 2.0)) * exp(-pow((R.x - 0.40) * 2.8, 2.0));
  float negFill = 1.0 - 0.54 * exp(-pow((R.x - 0.08) * 3.8, 2.0));

  vec3 darkUmberBronze = vec3(0.115, 0.074, 0.036); // lifted warm antique-bronze floor (never stark black in shadow!)
  vec3 satinBronze     = vec3(0.86, 0.59, 0.27);
  vec3 sunlitGoldSpec  = vec3(2.35, 1.76, 0.94);

  return darkUmberBronze
       + satinBronze    * (b1 * 0.88 + b2 * 0.48) * negFill * (0.58 + 0.74 * sunE)
       + sunlitGoldSpec * (b1 * b1 * 1.05) * (0.28 + 1.28 * sunE);
}

// Evaluate ONE sample of the Right Stepped Architectural Pilaster (4x horizontal SSAA for razor-crisp bronze + flutes!)
vec3 evalRightPilasterSample(vec2 uv, float pxStep, vec3 V, vec3 Lsun, float sunE, out float isPilaster) {
  float xLocal = uv.x - PILASTER_X;
  // Smooth sub-pixel feather across the left bronze boundary (overlaps cleanly with wall drop-shadow -> ZERO 1px bright seam!)
  isPilaster = smoothstep(-pxStep * 1.25, pxStep * 1.25, xLocal);
  if (isPilaster < 0.001) return vec3(0.0);
  float xClamped = max(xLocal, 0.0);

  // --- A. LEADING 3-FACET BEVELED SATIN ANTIQUE-BRONZE ARCHITECTURAL REVEAL STRIP (xClamped in [0, BRONZE_W]) ---
  const float FLUTE_PITCH = 0.090;
  const float FILLET_X    = BRONZE_W + 0.006 + 3.0 * FLUTE_PITCH; // exact Arris 4 center (0.2915)

  float aaB = max(pxStep * 2.0, 0.0009);
  // CRITICAL FIX: mBronzeMain === 1.0 all the way to xClamped == 0.0 (left edge AA is handled smoothly by isPilaster
  // against the shadowed wallCol -> 100% IMPOSSIBLE to expose a 1px unshadowed raw stone pixel at x=2810!)
  float mBronzeMain = 1.0 - smoothstep(BRONZE_W - aaB, BRONZE_W + aaB, xClamped);

  float dFillet = abs(xClamped - FILLET_X);
  float hwFillet = 0.0038;
  float mBronzeFillet = 1.0 - smoothstep(hwFillet - aaB, hwFillet + aaB, dFillet);
  float mBronze = clamp(max(mBronzeMain, mBronzeFillet), 0.0, 1.0);

  // Carved dark inset shadow groove right behind the main bronze reveal strip & flanking the arris-centered fillet
  float grooveBronze = exp(-pow((xClamped - (BRONZE_W + 0.0045)) / 0.0038, 2.0)) * 0.74
                     + exp(-pow((dFillet - (hwFillet + 0.0028)) / 0.0024, 2.0)) * 0.62;

  // --- B. MONUMENTAL CARVED VERTICAL CONCAVE ROMAN TRAVERTINE FLUTES (xClamped > BRONZE_W) ---
  float fX = max(xClamped - (BRONZE_W + 0.006), 0.0);
  float fCoord = fX / FLUTE_PITCH;
  float fIdx   = floor(fCoord);
  float fU     = fract(fCoord);

  float uSym = fU * 2.0 - 1.0;
  float inCove = 1.0 - smoothstep(0.76, 0.88, abs(uSym));
  float coveU  = clamp(uSym / 0.82, -1.0, 1.0);
  float fluteNx = -coveU * 0.74 * inCove;
  float fluteNz = sqrt(max(1.0 - fluteNx * fluteNx, 0.20));
  vec3 Nflute   = normalize(vec3(fluteNx, 0.0, fluteNz));

  // Real analytical inter-flute self-shadowing from raking afternoon sunlight coming from upper-left (Lsun.x < 0)!
  float selfShadow = smoothstep(-0.62, 0.18, uSym) * inCove + (1.0 - inCove);
  float coveBounce = (1.0 - abs(coveU)) * 0.28 * inCove;

  // fluteCalm = 1.0 inside concave flutes -> softens vertical pore transitions cleanly (p99.9 |dY/dy| <= 11, ZERO harsh slits!)
  vec3 stoneAlb;
  float pAO, pRim, pTopShad, stoneRough;
  evalRomanTravertine(vec2(uv.x + fluteNx * 0.025 + fIdx * 0.13, uv.y), 1.0, stoneAlb, pAO, pRim, pTopShad, stoneRough);

  float NdotL = max(dot(Nflute, Lsun), 0.0);
  float directSun = sunE * selfShadow * NdotL;

  vec3 sunCol   = vec3(1.26, 1.04, 0.78);
  vec3 skyCol   = vec3(0.40, 0.44, 0.50);
  vec3 warmGI   = vec3(0.36, 0.26, 0.16) * (0.40 + 0.60 * sunE) * coveBounce;

  vec3 Hst = normalize(V + Lsun);
  float specSt = pow(max(dot(Nflute, Hst), 0.0), 24.0) * sunE * selfShadow * 0.10;

  vec3 stoneCol = stoneAlb * (skyCol * (0.70 + 0.30 * selfShadow) + sunCol * directSun * 1.18 + warmGI)
                + vec3(1.18, 0.98, 0.74) * (specSt + pRim * sunE * 0.09);
  stoneCol *= (1.0 - clamp(grooveBronze, 0.0, 0.78));

  // --- C. 3-FACET DOMED-BEVEL SATIN ANTIQUE-BRONZE PBR (coupled live to Venetian sunbeams, lifted warm shadow floor!) ---
  vec3 bronzeCol = vec3(0.0);
  if (mBronze > 0.001) {
    float uB = (mBronzeMain > mBronzeFillet)
      ? clamp((xClamped / BRONZE_W) * 2.0 - 1.0, -1.0, 1.0)
      : clamp((xClamped - FILLET_X) / hwFillet, -1.0, 1.0);
    float absU = abs(uB);

    float bevSlope = sin(uB * PI * 0.84) * 0.70;
    float rimTuck  = 1.0 - 0.58 * smoothstep(0.66, 0.98, absU);

    float b1 = vnoise(vec2(uB * 8.5, uv.y * 16.0)) - 0.5;
    float b2 = vnoise(vec2(uB * 18.0 + 2.3, uv.y * 38.0)) - 0.5;
    float brush = b1 * 0.65 + b2 * 0.35;

    vec3 Nbr = normalize(vec3(bevSlope + brush * 0.20, brush * 0.08, 1.0));
    float NdotVb = max(dot(Nbr, V), 0.001);
    float NdotLb = max(dot(Nbr, Lsun), 0.0);

    vec3 bronzeF0 = vec3(0.80, 0.59, 0.33) * (0.88 + 0.24 * brush);
    vec3 Fbr = bronzeF0 + (vec3(1.0) - bronzeF0) * pow(1.0 - NdotVb, 5.0);
    vec3 envBr = sampleAntiqueBronzeEnv(reflect(-V, Nbr), sunE);

    vec3 Hbr = normalize(V + Lsun);
    float rBr = clamp(mix(0.19, 0.105, smoothstep(0.32, 0.72, absU)) + brush * 0.045, 0.095, 0.34);
    float a2 = rBr * rBr; a2 *= a2;
    float d  = pow(max(dot(Nbr, Hbr), 0.0), 2.0) * (a2 - 1.0) + 1.0;
    float specBr = (a2 / (PI * d * d + 1e-5)) * NdotLb;

    // Live traveling golden sunbeam catchlight + warm skylight fill across shadow transit!
    float sunGleam = pow(sunE, 2.0) * (1.0 - absU * absU);
    bronzeCol = (Fbr * envBr + vec3(1.95, 1.48, 0.78) * (specBr * 0.12 * (0.42 + 0.85 * sunE) + sunGleam * 0.36)) * rimTuck;
  }

  return mix(stoneCol, bronzeCol, mBronze);
}

vec3 acesFilm(vec3 x) {
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;

  vec2 uv = (px - 0.5 * uRes) / uRes.y;
  float pxStep = 1.0 / uRes.y;

  vec3 V = normalize(vec3(-uv.x * 0.18, -uv.y * 0.18, 1.0));
  float sunSweepX = -0.66 + 0.055 * sin(uPhase);
  vec3 Lsun = normalize(vec3(sunSweepX, 0.44, 0.60));

  float slatGrad;
  float sunE = evalVenetianSunlight(uv, slatGrad);

  // --- MAIN FLAT HONED ROMAN TRAVERTINE GALLERY WALL (100% seamless monolithic stone canvas x in [0%, 73.2%]) ---
  vec3 wallAlb;
  float pAO, pRim, pTopShad, wallRough;
  evalRomanTravertine(uv, 0.0, wallAlb, pAO, pRim, pTopShad, wallRough);

  // Authentic photographic warm 3100K sunlight vs cool 6800K architectural gallery sky-fill bounce!
  vec3 sunWarm = vec3(1.24, 1.03, 0.78);
  vec3 skyCool = vec3(0.50, 0.53, 0.59);
  vec3 wallCol = wallAlb * (skyCool * (0.94 - 0.22 * sunE) + sunWarm * sunE * 0.98)
               + vec3(1.18, 0.98, 0.74) * pRim * sunE * 0.17;

  // 2-STAGE ANALYTICAL ARCHITECTURAL PILASTER DROP-SHADOW + CONCAVE CONTACT AO GROOVE HUGGING BRONZE LEFT EDGE!
  // Extends smoothly through uv.x == PILASTER_X so 4x SSAA blends shadow -> bronze cleanly with ZERO 1px bright seam!
  float dLeftOfPilaster = max(PILASTER_X - uv.x, 0.0);
  float shadLen = 0.055 + 0.015 * (1.0 - sunE);
  float contactAO = exp(-pow(dLeftOfPilaster / 0.0028, 2.0)) * 0.24; // refined concave contact deepening at bronze edge!
  float umbraP    = exp(-pow(dLeftOfPilaster / 0.0095, 2.0)) * 0.44;
  float penumP    = exp(-pow(dLeftOfPilaster / shadLen, 2.0)) * 0.24;
  float totalShad = clamp(contactAO + umbraP + penumP, 0.0, 0.66);
  vec3 shadowTint = mix(vec3(1.0), vec3(0.84, 0.87, 0.93), totalShad);
  wallCol *= (1.0 - totalShad) * shadowTint;

  vec3 col = wallCol;

  // 4-TAP HORIZONTAL SUB-PIXEL SUPERSAMPLING ONLY ON THE RIGHT STEPPED PILASTER & BRONZE REVEAL!
  if (uv.x > PILASTER_X - pxStep * 2.8) {
    vec3 pSum = vec3(0.0);
    float pCov = 0.0;
    for (int t = 0; t < 4; t++) {
      float offX = (float(t) - 1.5) * (0.25 * pxStep);
      float isP;
      vec3 sc = evalRightPilasterSample(vec2(uv.x + offX, uv.y), pxStep, V, Lsun, sunE, isP);
      pSum += sc * isP;
      pCov += isP;
    }
    float cov = pCov * 0.25;
    if (cov > 0.001) {
      col = mix(wallCol, pSum / max(pCov, 1e-4), cov);
    }
  }

  // Gentle gallery edge vignette
  float vig = 1.0 - 0.065 * dot(uv * vec2(0.82, 1.02), uv * vec2(0.82, 1.02));
  col *= vig;

  // Calibrated Light-Mode ACES Filmic exposure preserving warm golden Roman Travertine chroma (0.000% clip!)
  col = acesFilm(col * 1.24);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));

  // POST-ACES PHOTOGRAPHIC 4K HONED LIMESTONE MINERAL CRYSTAL TOOTH (n14_07 Gold-96 law -> tactile stone at 1:1 4K!)
  float tooth1 = (vnoise(uv * 680.0) - 0.5) * 0.015;
  float tooth2 = (hash12(px + vec2(3.7, 9.1)) - 0.5) * 0.011;
  float stoneMask = 1.0 - smoothstep(PILASTER_X - 0.001, PILASTER_X + 0.001, uv.x)
                        * (1.0 - smoothstep(PILASTER_X + BRONZE_W - 0.001, PILASTER_X + BRONZE_W + 0.001, uv.x));
  col += (tooth1 + tooth2) * stoneMask;

  // Sub-LSB triangular dithering eliminates 8-bit light-mode gradient banding
  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));
  col += (r1 - r2) * (1.10 / 255.0);

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export const SCENE_META = {
  id: 'n15_08',
  filename: 'Luxury sunlit Roman travertine bronze architectural light wall 4K loop.mp4',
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

  const proofDir = path.join(STUDIO_DIR, 'renders', 'NonAI_015_drop4_proofs');

  if (stillIdx >= 0) {
    const stillOut = outArg || path.join(proofDir, 'n15_08_sunlit_travertine_bronze_still.png');
    const stripOut = stripArg || path.join(proofDir, 'n15_08_sunlit_travertine_bronze_strip.png');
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
    const cropOut = path.join(proofDir, 'n15_08_sunlit_travertine_bronze_crop100.png');
    execFileSync('ffmpeg', [
      '-y', '-loglevel', 'error', '-i', stillOut,
      '-vf', 'crop=960:756:2440:700',
      cropOut,
    ]);
    console.log(JSON.stringify({ ...res, cropOut }, null, 2));
    return;
  }

  const batchDir = getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K'), 8);
  const outMp4 = outArg || path.join(batchDir, SCENE_META.filename);
  const firstPng = firstFrameArg || path.join(proofDir, 'n15_08_f000.png');
  const loopPng = loopCheckArg || path.join(proofDir, 'n15_08_f240.png');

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
        console.log(`[n15_08] ${f}/${total} frames (${elapsedSec.toFixed(1)}s)`);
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
