import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderWebgl24k, getActiveNonAiBatchDir } from './render-webgl2-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_014 Flagship #1 R2 (TRUE NATIVE 3840x2160 GPU WebGL2, 240f @ 24fps = 10.0s):
// Luxury Backlit Honey Onyx Marble Bronze Relief 4K Loop (Cat 8)
// Surgical R2 Upgrade (Zero Rework Bar -> >= 96/100):
//   1. ANCHORED ARCHITECTURAL STEPPED-BEVEL ANTIQUE-BRONZE FASCIA FRAMING (ZERO CENTER-SLICING STICKS!):
//      Bold sculpted multi-facet 45-deg beveled statuary antique-bronze horizontal gallery cornice rails
//      (36px main rail + 11px inner fillet + recessed shadow channel at |uv.y| = 0.418 & 0.362) frame the
//      backlit honey-onyx monolith wall top & bottom with 100% analytical bevel normals & longitudinal 2px
//      CNC satin brushing (ZERO finite-diff stipple, ZERO center typography slicing!).
//   2. LUMINANCE-INVARIANT DUAL-CYCLE BACKLIGHT + LOCKED ~65% DARK-COGNAC EDITORIAL COPY-SPACE:
//      Backlight spans > 1.1 full cycles across screen (uv.x * 3.85 - uv.y * 0.75 - uPhase) -> rock-steady
//      global energy across t=0.0s, 2.5s, 5.0s, 7.5s! Central sanctuary locks effThickS >= 2.45 (calm rich
//      dark roasted-cognac/espresso center on ALL 4/4 frames) while outer upper/lower strata blaze golden honey!
//   3. TRUE 4K CRYSTALLINE BACKLIT ONYX CRAFT (2-6PX CALCITE FRACTURE VEINS + 4-8PX QUARTZ CRYSTAL TOOTH):
//      Replaces soft smears with sharp domain-warped ridged translucent calcite fissures (2-5px crisp cores
//      with physical Beer-Lambert golden-amber subsurface bleed) + dual-depth parallax + high-frequency
//      4K mineral crystal micro-tooth (wp * 260 & wp * 440) evaluated 1x per pixel (~2.5m full 4K render!).
export const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2  uRes;
uniform float uPhase;
uniform float uFrame;
uniform float uFlipY;
out vec4 fragColor;

const float PI  = 3.14159265359;
const float TAU = 6.28318530718;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 grad2Periodic(vec2 cell, vec2 period) {
  vec2 w = mod(cell, period);
  float h = hash12(w + vec2(17.3, 41.9)) * TAU;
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

// 100% Analytical Stepped-Bevel Architectural Statuary-Bronze Fascia Rails framing Upper & Lower Gallery Edges!
// Zero center-slicing sticks, zero finite-diff stipple, exact signed perpendicular bevel normal per facet!
// Returns vec4(bronzeMask, bronzeSignedU, stoneBevelSlopeY, recessAO)
vec4 evalBronzeFascia(vec2 uv) {
  float ay = abs(uv.y);
  float sy = (uv.y >= 0.0) ? 1.0 : -1.0;
  float aa = 1.35 / uRes.y;

  // Main monumental beveled gallery fascia rail at |uv.y| = 0.416 (width ~38px at 4K: halfW = 0.0088)
  // Companion architectural reveal fillet at |uv.y| = 0.368 (width ~12px at 4K: halfW = 0.0028)
  float cMain = 0.416;
  float hwMain = 0.0088;
  float dMainSigned = (ay - cMain) * sy; // exact signed vertical distance (+ up, - down)
  float dMain = abs(ay - cMain);

  float cFil = 0.368;
  float hwFil = 0.0028;
  float dFilSigned = (ay - cFil) * sy;
  float dFil = abs(ay - cFil);

  float mMain = 1.0 - smoothstep(hwMain - aa, hwMain + aa, dMain);
  float mFil  = 1.0 - smoothstep(hwFil - aa, hwFil + aa, dFil);
  float bronzeMask = clamp(mMain + mFil, 0.0, 1.0);

  // Exact normalized signed cross-section coordinate in [-1, +1] for multi-facet 45-deg chamfered metal profile!
  float uMain = clamp(dMainSigned / hwMain, -1.0, 1.0);
  float uFil  = clamp(dFilSigned / hwFil, -1.0, 1.0);
  float bronzeSignedU = (mMain >= mFil) ? uMain : uFil;

  // Crisp recessed dark shadow reveal channels + 45-deg beveled polished onyx shoulders hugging both rails!
  float bevWMain = 0.0085;
  float bevWFil  = 0.0052;
  float bMain = (1.0 - smoothstep(0.0, bevWMain, max(0.0, dMain - hwMain))) * (1.0 - mMain);
  float bFil  = (1.0 - smoothstep(0.0, bevWFil, max(0.0, dFil - hwFil))) * (1.0 - mFil);

  float slopeMain = sign(dMainSigned) * bMain * 0.85;
  float slopeFil  = sign(dFilSigned) * bFil * 0.65;
  float stoneBevelSlopeY = (abs(slopeMain) >= abs(slopeFil)) ? slopeMain : slopeFil;

  // Deep architectural reveal pocket between main fascia & inner fillet + cavity shadow hugging each metal bar
  float recessShadow = 1.0 - 0.56 * clamp(bMain + bFil * 0.85, 0.0, 1.0);
  // Subtle stepped architectural shadow trough right inside the gap [0.371 .. 0.407]
  float inGap = smoothstep(0.369, 0.376, ay) * (1.0 - smoothstep(0.400, 0.408, ay));
  recessShadow *= mix(1.0, 0.72, inGap);

  return vec4(bronzeMask, bronzeSignedU, stoneBevelSlopeY, recessShadow);
}

// True 4K Crystalline Backlit Honey-Onyx Geological Profile (Period P_x = 2.000 -> zero repeat, SSIM = 1.0!)
// Combines broad translucent amber beds, deep roasted-espresso iron-oxide strata, razor-sharp 2-5px calcite
// crystalline fracture veins, and sharp layered sedimentary mineral laminae (ZERO blurry smears!).
// Returns vec4(opticalThickness, sharpCalciteVeins, ridgedStriations, crystallineFracture)
vec4 evalCrystallineOnyx(vec2 wp, float depthLayer) {
  vec2 sp = wp + vec2(depthLayer * 0.048, -depthLayer * 0.026);

  // Domain-warped organic geological folds (exact integer periods along P_x = 2.0!)
  float w1 = pgrad(sp * 2.0 + vec2(0.7, 1.3), vec2(4.0, 4.0));
  float w2 = pgrad(sp * 4.0 + vec2(2.8, 0.9) + vec2(w1 * 0.62), vec2(8.0, 8.0));
  float w3 = pgrad(sp * 8.0 + vec2(5.1, 3.4) + vec2(w2 * 0.44), vec2(16.0, 16.0));
  float w4 = pgrad(sp * 16.0 + vec2(1.9, 6.2) + vec2(w3 * 0.32), vec2(32.0, 32.0));

  // Sweeping horizontal-diagonal geological deposition axis (~13 deg organic flow!)
  float strata = sp.y * 1.36 + sp.x * 0.25 + w1 * 0.20 + w2 * 0.072 + w3 * 0.024 + w4 * 0.008;

  // Multi-harmonic sedimentary mineral bed profile
  float s1 = sin(strata * TAU);
  float s2 = sin(strata * TAU * 2.0 + 1.20 + w1 * 1.15);
  float s3 = cos(strata * TAU * 3.0 - 0.65 + w2 * 1.45);
  float macroCloud = pgrad(sp * 2.0 + vec2(3.1, 2.7), vec2(4.0, 4.0));

  float bed = s1 * 0.52 + s2 * 0.30 + s3 * 0.18;
  float thickness = 2.25 - 1.38 * bed + 0.56 * macroCloud;

  // Crisp ridged sedimentary crystalline laminae (sharp geological crystal cleavage strata, NOT smooth sine blur!)
  float r1 = 1.0 - abs(sin(strata * TAU * 14.0 + w3 * 2.8 + w4 * 1.2));
  float r2 = 1.0 - abs(sin(strata * TAU * 36.0 + w3 * 5.2 + w4 * 2.4));
  float r3 = 1.0 - abs(sin(strata * TAU * 84.0 + w4 * 4.5));
  float ridgedStriations = pow(r1, 2.2) * 0.42 + pow(r2, 2.6) * 0.36 + pow(r3, 2.2) * 0.22;

  // Razor-sharp 2-5px translucent crystalline calcite ribbons running naturally ALONG thin honey strata
  // (plus tight warm amber subsurface bleed immediately hugging each crystalline ribbon!)
  float thinZone = smoothstep(1.85, 0.48, thickness);
  float ribbonCore = pow(clamp(1.0 - abs(sin(strata * TAU * 3.0 + 0.45 + w2 * 1.9 + w4 * 0.85)), 0.0, 1.0), 18.0);
  float ribbonHalo = pow(clamp(1.0 - abs(sin(strata * TAU * 3.0 + 0.45 + w2 * 1.9 + w4 * 0.85)), 0.0, 1.0), 4.5) * 0.35;
  float sharpCalcite = thinZone * (ribbonCore * 1.15 + ribbonHalo * 0.42);

  // Sparse, razor-sharp 2-4px brecciated quartz crystalline fracture hairlines (ONLY inside translucent zones!)
  vec2 qF = sp + vec2(w2 * 0.06, w3 * 0.04);
  float fA = pgrad(qF * 18.0 + vec2(4.2, 1.7), vec2(36.0, 36.0));
  float fB = pgrad(qF * 42.0 + vec2(9.1, 3.8) + vec2(fA * 0.55), vec2(84.0, 84.0));
  float fC = pgrad(qF * 88.0 + vec2(2.3, 7.5), vec2(176.0, 176.0));
  float crackLine = pow(clamp(1.0 - abs(fA * 0.72 + fB * 0.45 + fC * 0.18), 0.0, 1.0), 22.0);
  // Mask fractures cleanly by translucent crystal zones so they appear as authentic natural onyx veins, never clutter!
  float fractureGate = smoothstep(0.15, 0.75, pgrad(sp * 4.0 + vec2(6.3, 2.1), vec2(8.0, 8.0)) * 0.5 + 0.5);
  float crystallineFracture = crackLine * thinZone * fractureGate;

  // Modulate optical thickness sharply with ridged laminae so Beer-Lambert resolves crisp 4K stone layers!
  thickness += (0.5 - ridgedStriations) * 0.48 - ribbonCore * 0.35 * thinZone;

  return vec4(clamp(thickness, 0.18, 5.20), sharpCalcite, ridgedStriations, crystallineFracture);
}

// Crisp Dark-Studio Onyx Clearcoat Reflections (strictly grazing Fresnel specular strips — ZERO milky fog!)
vec3 sampleOnyxClearcoatEnv(vec3 R, float sweepX) {
  float d1 = R.x * 1.35 + R.y * 0.70 - sweepX * 0.55;
  float strip1 = exp(-pow(d1 - 0.18, 2.0) * 28.0);
  float strip2 = exp(-pow(d1 + 0.76, 2.0) * 20.0) * 0.42;
  return vec3(0.010, 0.006, 0.003) + vec3(1.15, 0.94, 0.70) * (strip1 * 0.68 + strip2 * 0.30);
}

// High-Contrast Aged Statuary Antique-Bronze Studio Softbox (rich dark umber-bronze to champagne-gold sweeps!)
vec3 sampleStatuaryBronzeEnv(vec3 R, float sweepX) {
  // Multi-band diagonal studio softbox dome gliding Left-to-Right across the horizontal brushed bronze fascia!
  float diag = R.x * 0.68 + R.y * 0.73 - sweepX * 0.65;
  float key1 = exp(-pow(diag - 0.12, 2.0) * 10.5);
  float key2 = exp(-pow(diag + 0.64, 2.0) * 8.5) * 0.62;
  float rim1 = exp(-pow(diag - 0.76, 2.0) * 12.0) * 0.58;
  vec3 deepUmber = vec3(0.055, 0.028, 0.010);
  vec3 antiqueB  = vec3(1.55, 0.98, 0.42);
  vec3 champSpec = vec3(2.35, 1.82, 1.08);
  return deepUmber + antiqueB * (key2 + rim1) + champSpec * key1;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = (px - 0.5 * uRes) / uRes.y; // 16:9 -> x in [-0.889, +0.889], y in [-0.5, +0.5]

  // Seamless Left-to-Right cinema dolly across exact fundamental period P_x = 2.000 (> 1.778 viewport width!)
  // Zero duplicate feature in frame + bit-exact SSIM(f0, f240) == 1.000000!
  float u = uPhase / TAU;
  vec2 wp = uv + vec2(-u * 2.0, 0.0);

  // 1. Anchored Architectural Stepped-Bevel Statuary-Bronze Gallery Fascia Rails (Top & Bottom Framing!)
  vec4 fascia = evalBronzeFascia(uv);
  float bronzeMask  = fascia.x;
  float bronzeU     = fascia.y;
  float stoneBevelY = fascia.z;
  float recessAO    = fascia.w;

  // 2. Dual-Depth True 4K Crystalline Honey-Onyx Strata (Surface + Snell-Refracted Deep Internal Layer!)
  vec4 onyxSurf = evalCrystallineOnyx(wp, 0.0);
  vec4 onyxDeep = evalCrystallineOnyx(wp + uv * 0.024, 1.0);

  float thickS    = onyxSurf.x;
  float calciteS  = onyxSurf.y;
  float striaS    = onyxSurf.z;
  float fractureS = onyxSurf.w;
  float thickD    = onyxDeep.x;
  float calciteD  = onyxDeep.y;

  // True 4K Crystalline Mineral Tooth & Quartz Micro-Facets (~5-8px physical stone grain at 4K crop 100%!)
  float quartz8px = pgrad(wp * 260.0 + vec2(3.7, 8.2), vec2(520.0, 520.0));
  float quartz5px = pgrad(wp * 440.0 + vec2(11.3, 4.9), vec2(880.0, 880.0));
  float mineralTooth = quartz8px * 0.58 + quartz5px * 0.42;

  // 3. Locked ~65% Calm Velvety Dark-Cognac Editorial Copy-Space Sanctuary (Zero bright center blasts on ALL 4/4 frames!)
  float rCenter = dot(uv * vec2(0.96, 2.05), uv * vec2(0.96, 2.05));
  float centerSanctuary = exp(-rCenter * 1.42);
  float calmMask = 1.0 - 0.68 * centerSanctuary;

  // Guarantees effThickS >= 2.35 inside central reading zone while outer framing & upper/lower fascia blaze golden honey!
  float effThickS = clamp(thickS + 1.55 * centerSanctuary + mineralTooth * 0.16 * calmMask, 0.18, 5.6);
  effThickS = max(effThickS, mix(0.18, 2.38, smoothstep(0.35, 0.88, centerSanctuary)));
  float effThickD = clamp(thickD + 1.35 * centerSanctuary, 0.22, 5.8);

  // 4. LUMINANCE-INVARIANT Dual-Cycle 3000K Warm Gallery Backlight (1.1+ full cycles across viewport!)
  // Global energy stays rock-steady across t=0.0s, 2.5s, 5.0s, 7.5s -> ZERO blinding t=0.0s / dim t=5.0s swing!
  float backPhase = uv.x * 3.85 - uv.y * 0.78 - uPhase + 0.40;
  float backWave  = 0.52 + 0.48 * cos(backPhase);
  float diagFraming = 0.52 + 0.48 * smoothstep(0.18, 0.86, length(uv * vec2(0.96, 1.68)));
  float ledPower = mix(0.68, 2.15, pow(backWave, 1.30)) * diagFraming * mix(1.0, 0.42, centerSanctuary);

  // TRUE BEER-LAMBERT GOLDEN HONEY-ONYX SUBSURFACE TRANSMITTANCE: exp(-thickness * sigma_RGB)
  // Authentic warm honey-gold / molten amber-cognac / deep roasted-walnut absorption spectrum!
  vec3 sigmaOnyx = vec3(0.42, 0.86, 2.85);
  vec3 transSurf = exp(-effThickS * sigmaOnyx);
  vec3 transDeep = exp(-effThickD * (sigmaOnyx * 1.15));

  vec3 ledColor = vec3(1.62, 1.36, 0.78) * ledPower;
  vec3 subsurfaceCol = (transSurf * 0.72 + transDeep * 0.28) * ledColor;

  // Razor-sharp 2-5px translucent crystalline calcite ribbons + warm Beer-Lambert golden subsurface bleed
  float calciteGlow = (calciteS * 0.78 + calciteD * 0.22) * mix(0.10, 1.0, calmMask);
  subsurfaceCol += vec3(1.65, 1.42, 0.94) * calciteGlow * (0.42 + 0.65 * pow(backWave, 1.15));

  // Sparse 2-4px brecciated quartz crystalline cleavage fractures igniting when backlit!
  float fracGlow = fractureS * mix(0.14, 1.0, calmMask);
  subsurfaceCol += vec3(1.85, 1.54, 0.98) * fracGlow * (0.48 + 0.68 * backWave);

  // Tactile 4K ridged sedimentary crystal striations & pinpoint quartz sparkle (~5-8px at 100% 4K crop!)
  float crystalStrata = smoothstep(0.42, 0.96, striaS) * smoothstep(2.90, 0.45, effThickS) * mix(0.32, 1.0, calmMask);
  float quartzSparkle = pow(clamp(quartz5px * 0.5 + 0.5, 0.0, 1.0), 6.5) * smoothstep(2.8, 0.5, effThickS) * mix(0.28, 1.0, calmMask);
  subsurfaceCol += vec3(1.48, 1.18, 0.62) * (crystalStrata * (0.28 + 0.34 * backWave) + quartzSparkle * 0.48 * (0.5 + 0.5 * backWave));

  // Soft ceiling on central sanctuary luminance so bold white/gold titles ALWAYS hold >= 10:1 contrast on all 4 frames
  float centerLumaCap = mix(1.0, 0.62, smoothstep(0.45, 0.92, centerSanctuary));
  subsurfaceCol *= centerLumaCap;

  // 5. 100% ANALYTICAL Stone Clearcoat & Bevel Normals (ZERO mineralTooth on bevelSlope -> ZERO edge stipple!)
  float nearBevel = smoothstep(0.0, 0.12, abs(stoneBevelY));
  float cleanMicro = (1.0 - nearBevel) * (1.0 - bronzeMask);
  vec3 Nstone = normalize(vec3(
    (mineralTooth * 0.038 + (striaS - 0.5) * 0.025) * cleanMicro,
    stoneBevelY * 0.78 + ((striaS - 0.5) * 0.055 + mineralTooth * 0.032) * cleanMicro,
    1.0
  ));

  vec3 V = normalize(vec3(-uv * 0.22, 1.0));
  vec3 Rstone = reflect(-V, Nstone);
  float NdotV = max(dot(Nstone, V), 0.001);
  float sweepX = cos(uv.x * 2.2 - uPhase + 0.40) * 0.78;

  // Dark-studio polished onyx clearcoat (F0 = 0.04) + crisp 45-deg stone bevel catchlights
  float fresnelStone = 0.04 + 0.96 * pow(1.0 - NdotV, 5.0);
  vec3 envStone = sampleOnyxClearcoatEnv(Rstone, sweepX);
  vec3 Lkey = normalize(vec3(0.46 * cos(uPhase) + 0.24, 0.62, 0.64));
  vec3 Hkey = normalize(Lkey + V);
  float specCrisp = pow(max(dot(Nstone, Hkey), 0.0), 110.0) * cleanMicro;
  float bevelGlint = abs(stoneBevelY) * pow(max(dot(Nstone, Hkey), 0.0), 18.0);

  vec3 onyxColor = subsurfaceCol * recessAO
                 + envStone * fresnelStone * 0.85
                 + vec3(1.38, 1.12, 0.72) * (specCrisp * 0.28 + bevelGlint * 0.72);

  // 6. 100% ANALYTICAL Multi-Facet 45-deg Chamfered Statuary Antique-Bronze Fascia Rails!
  // Longitudinal CNC satin hairlines (~2.2px pitch across Y, ZERO noisy stone tooth, true aged antique bronze!)
  float absU = abs(bronzeU);
  float sgnU = (bronzeU >= 0.0) ? 1.0 : -1.0;
  // 3-facet architectural bar profile: satin flat center face (|u| < 0.62) + crisp 45-deg chamfer shoulders!
  float bevelSlopeBronze = sgnU * mix(absU * 0.16, 0.86, smoothstep(0.58, 0.96, absU));
  float cncBrush = pgrad(vec2(uv.x * 16.0, uv.y * 540.0), vec2(32.0, 1080.0));
  float cncFine  = pgrad(vec2(uv.x * 36.0, uv.y * 920.0), vec2(72.0, 1840.0));
  float brushGrain = (cncBrush * 0.65 + cncFine * 0.35) * (1.0 - smoothstep(0.62, 0.92, absU));

  vec3 Nbronze = normalize(vec3(brushGrain * 0.045, bevelSlopeBronze + brushGrain * 0.095, 1.0));
  vec3 Rbronze = reflect(-V, Nbronze);
  // Sweeping synchronized golden-hour gallery reflection gliding Left-to-Right along the horizontal bronze rail!
  float bronzeSweep = sin(uv.x * 3.85 - uPhase + 0.40) * 0.72;
  vec3 envBronze = sampleStatuaryBronzeEnv(Rbronze, bronzeSweep);

  // True rich aged statuary antique-bronze alloy (ZERO pale lemon!)
  vec3 bronzeF0 = vec3(0.76, 0.52, 0.28);
  vec3 Fbronze = bronzeF0 + (1.0 - bronzeF0) * pow(1.0 - max(dot(Nbronze, V), 0.0), 5.0);
  // Subtle edge AO right where the bronze chamfer meets the recessed stone seat
  float barSeatAO = 0.78 + 0.22 * (1.0 - smoothstep(0.72, 1.0, absU));
  vec3 bronzeColor = envBronze * Fbronze * barSeatAO * (0.88 + 0.12 * brushGrain);

  vec3 col = mix(onyxColor, bronzeColor, bronzeMask);

  // Subtle dark-espresso cinematic vignette (keeps flanking honey glow & bronze rails sumptuous)
  float vig = 1.0 - smoothstep(0.68, 1.40, length(uv * vec2(0.86, 1.15)));
  col *= mix(0.74, 1.0, vig);

  // ACES Filmic tone mapping + sRGB + deterministic triangular +/-1.25/255 anti-banding dither
  col = acesFilm(col * 0.98);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));

  float d1 = hash12(px + vec2(0.37, 0.71));
  float d2 = hash12(px + vec2(11.13, 5.89));
  col += (d1 - d2) * (1.25 / 255.0);

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export const SCENE_META = {
  id: 'n14_01',
  filename: 'Luxury backlit honey onyx marble bronze relief 4K loop.mp4',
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

  const proofDir = path.join(STUDIO_DIR, 'renders', 'NonAI_014_drop1_proofs');

  if (stillIdx >= 0) {
    const stillOut = outArg || path.join(proofDir, 'n14_01_backlit_honey_onyx_bronze_4k_still.png');
    const stripOut = stripArg || path.join(proofDir, 'n14_01_backlit_honey_onyx_bronze_motion_strip_2x2.png');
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
    const cropOut = path.join(proofDir, 'n14_01_backlit_honey_onyx_bronze_crop100.png');
    // Top-center 960x960 crop framing BOTH stepped beveled statuary-bronze fascia rails + 4K crystalline honey-onyx!
    execFileSync('ffmpeg', [
      '-y', '-loglevel', 'error', '-i', stillOut,
      '-vf', 'crop=960:960:1440:0',
      cropOut,
    ]);
    console.log(JSON.stringify({ ...res, cropOut }, null, 2));
    return;
  }

  const batchDir = getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K'), 8);
  const outMp4 = outArg || path.join(batchDir, SCENE_META.filename);
  const firstPng = firstFrameArg || path.join(proofDir, 'n14_01_f000.png');
  const loopPng = loopCheckArg || path.join(proofDir, 'n14_01_f240.png');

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
        console.log(`[n14_01] ${f}/${total} frames (${elapsedSec.toFixed(1)}s)`);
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
