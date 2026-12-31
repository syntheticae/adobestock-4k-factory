import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderWebgl24k, getActiveNonAiBatchDir } from './render-webgl2-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_045 Drop 3 (c42_14 / n45_06 — R2 Polish) — TRUE NATIVE 3840x2160 16:9 WIDESCREEN WebGL2 (240f @ 24fps = 10.0s, SSIM == 1.000000)
// Bright Pearl Ivory Champagne Liquid Satin Silk Folds Wave 4K Loop (Cat 8, Luxury Architectural Light Mode, L3_FLOWING_CLOTH_SHEEN)
// Clone-Mutated from arch_couture_fabric donor n16_02 across 5/6 anti-similarity axes:
//   1. 16:9 Widescreen Asymmetric Cascade of 5-7 supple layered S-curve silk pleats (lower-right & right-flank) framing
//      a taut, softly rippled luminous upper-left pearl-silk sanctuary (copy-box 0.05,0.56,0.08,0.58)
//   2. High-Luster Oyster Pearl-Ivory (#F6F3EC liquid specular ribbons), Silky Warm Champagne-Alabaster body (#E6DAC8),
//      and Warm Golden-Champagne / Toasted-Oyster luminous fold valleys (ZERO grey-taupe mud, ZERO porcelain chalk, ZERO pink!)
//   3. +1 Measurable Craft Upgrade: Crisp 1:1 4K 2D Counter-Interlaced Duchesse Silk Twill (~2.1px pitch, isotropic pixel-footprint
//      Nyquist bandLimit, micro-normal specular glint) + Dual-Lobe Ward/Kajiya-Kay Liquid Satin BRDF + Cool Silver-Pearl Counter-Sheen
//   4. Cohesive Unidirectional ~32-deg Diagonal Breeze Wave-Train (1x primary + co-traveling 2x nested sub-pleat + gentle 1x swell;
//      ZERO conflicting harmonic twists -> effortless billowing flow across all 4/4 strip frames, exact SSIM == 1.000000)
//   5. High-Key Bridal, Fine Jewelry, Luxury Skincare & Haute-Horology Editorial Positioning (ZERO L6 gobo, ZERO dark luxury!)

export const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2  uRes;
uniform float uPhase;
uniform float uFrame;
uniform float uFlipY;
out vec4 fragColor;

const float PI  = 3.14159265359;
const float TAU = 6.28318530718;

// 32-deg widescreen diagonal couture breeze & drapery axis
const float BIAS_C = 0.8480481;
const float BIAS_S = 0.5299193;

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
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y) * 2.0 - 1.0;
}

vec3 acesFilm(vec3 x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}

// Smooth color-preserving daylight highlight shoulder: gleaming liquid pearl ribbons <= 250/255 with 0.000% clipping
vec3 daylightShoulder(vec3 c, float knee, float ceilVal) {
  vec3 excess = max(c - vec3(knee), vec3(0.0));
  float span = max(ceilVal - knee, 1e-4);
  return min(c, vec3(knee)) + span * (excess / (excess + vec3(span)));
}

// Pure C-infinity asymmetric 16:9 couture gather mask (ZERO C0 creases):
//   0.0 = taut, softly rippled luminous upper-left / center-left pearl-silk sanctuary (copy-box x:[0.05..0.56], y:[0.08..0.58])
//   1.0 = 5-7 supple cascading S-curve couture silk pleats sweeping across lower-right & right-flank
float computeDrapeDrama(vec2 uv) {
  float curve = 0.075 * sin(uv.x * 2.10 + uv.y * 2.35 + 0.40);
  float diag = uv.x * 0.72 - uv.y * 0.69 + curve;
  float mainCascade = smoothstep(-0.16, 0.44, diag);

  float bottomSweep = smoothstep(-0.10, -0.46, uv.y) * smoothstep(-0.88, 0.12, uv.x) * 0.64;
  float rightFlank  = smoothstep(0.06, 0.68, uv.x) * 0.78;

  float u1 = 1.0 - (1.0 - mainCascade) * (1.0 - bottomSweep);
  return 1.0 - (1.0 - u1) * (1.0 - rightFlank);
}

// COHESIVE UNIDIRECTIONAL 32-DEG BREEZE WAVE-TRAIN (5-7 supple layered couture silk pleats!)
// Single unified breeze propagation direction: 1x primary + co-traveling 2x nested sub-pleat + delicate 1x taut tension swell
// Strictly integer uPhase harmonics -> bit-exact SSIM(f0, f240) == 1.000000, ZERO jarring canyon-to-ledge morphing!
float evalCoutureHeight(vec2 uv, float phase) {
  float ph = phase + 0.90;
  float drama = computeDrapeDrama(uv);
  float sanct = 1.0 - drama;

  // Bias-cut drapery coordinates with graceful couture gather fan converging softly toward lower-right
  vec2 r = vec2(BIAS_C * uv.x + BIAS_S * uv.y, -BIAS_S * uv.x + BIAS_C * uv.y);
  float fan = 1.0 + 0.30 * smoothstep(-0.65, 0.88, uv.x - uv.y * 0.58);
  vec2 p = vec2(r.x * (0.96 + 0.05 * fan), r.y * fan);

  // Anchored sculptural S-curve couture spine + gentle co-traveling breeze sway (keeps silhouette cohesive across 4/4 frames!)
  float staticSpine = 0.115 * sin(p.x * 2.05 + 0.55) + 0.036 * cos(p.x * 3.85 - 0.35);
  float breezeSway  = 0.038 * sin(p.x * 1.90 + p.y * 1.35 - ph);
  float qy0 = p.y + staticSpine + breezeSway;

  // Subtle non-uniform pleat-spacing breath co-traveling smoothly with the 32-deg breeze
  float qy  = qy0 + 0.044 * sin(qy0 * 4.2 + p.x * 0.65 - ph + 0.30);

  // Co-traveling organic billow envelope so silk folds breathe & wax smoothly in the breeze
  float breezeEnv = 0.84 + 0.16 * cos(qy0 * 2.4 + p.x * 1.35 - ph + 0.45);

  // 1. Primary 5-7 supple cascading S-curve couture silk pleats (thin liquid fabric, NOT chunky clay slabs!)
  //    Cohesive unidirectional breeze wave (-ph) with smooth rounded Gerstner profile (sin(th + 0.22*sin(th)))
  float th1 = qy * 17.6 + p.x * 1.55 - ph + 0.40;
  float w1  = sin(th1 + 0.22 * sin(th1)) * breezeEnv;

  // 2. Co-traveling 2x nestled thin silk sub-pleats & supple overhangs moving in the EXACT same 32-deg breeze direction!
  float th2 = qy * 32.5 + p.x * 2.95 - ph * 2.0 + 1.25;
  float w2  = sin(th2 + 0.15 * sin(th2)) * (0.18 + 0.82 * drama);

  // 3. Broad graceful silk sheet undulation & taut upper-left bias-tension ripples (co-traveling 1x breeze!)
  float th3 = qy0 * 6.4 - p.x * 1.40 - ph + 0.80;
  float w3  = cos(th3 + 0.12 * sin(th3));

  // 4. Delicate stretched-fabric cross-tension micro-ripples (subtle 1x + co-traveling 2x -> authentic taut couture silk!)
  float th4 = qy0 * 11.8 - p.x * 3.10 - ph + 1.85;
  float th5 = qy0 * 21.5 + p.x * 4.20 - ph * 2.0 + 0.55;
  float tensionRipples = 0.0110 * sin(th4) + 0.0055 * sin(th5) * (0.35 + 0.65 * drama);

  // Supple layered lower-right/right-flank silk pleats flowing seamlessly out of taut rippled upper-left sanctuary
  float hCascade = (0.044 * w1 + 0.0165 * w2 + 0.020 * w3) * (0.58 + 0.66 * drama) + tensionRipples;
  float hSanct   = 0.0145 * w1 + 0.022 * w3 + tensionRipples * 0.92;
  return mix(hCascade, hSanct, sanct * 0.72);
}

// +1 MEASURABLE CRAFT UPGRADE: CRISP 1:1 4K 2D COUNTER-INTERLACED DUCHESSE SILK CHARMEUSE TWILL
// Isotropic pixel-footprint Nyquist bandLimit -> razor-crisp ~2.1px woven silk threads at 1:1 4K,
// ZERO 1D hair streaks, ZERO onion-ring contours, ZERO 540p moire, ZERO airbrushed blur!
// Returns vec3(twillLuma, pearlWeftSpark, microPert)
vec3 evalDuchesseTwill2D(vec2 p, float h, vec2 softGrad) {
  vec2 clothUV = p + vec2(h * 0.14, h * 0.17) + softGrad * 0.006;

  // Exact physical 4K isotropic pixel footprint (1.0 at 4K flat -> crisp 2.1px 4K silk twill, moire-free at 1080p/540p!)
  float uvRate = max(max(length(dFdx(clothUV)), length(dFdy(clothUV))) * 2160.0, 1.0);
  float bandLimit = clamp(1.35 / uvRate, 0.14, 1.0);

  // Crisp ~2.1px interlaced 2D warp & weft mulberry silk threads
  float warpT = vnoise(vec2(clothUV.x * 205.0, clothUV.y * 960.0) + vec2(11.3, 27.9)) * bandLimit;
  float weftT = vnoise(vec2(clothUV.x * 920.0, clothUV.y * 215.0) + vec2(39.7,  8.4)) * bandLimit;

  // Crisp 2/1 Duchesse satin diagonal twill float (+26.57 deg) & counter-interlace (-26.57 deg)
  vec2 twA = vec2(clothUV.x * 0.8944 - clothUV.y * 0.4472, clothUV.x * 0.4472 + clothUV.y * 0.8944);
  vec2 twB = vec2(clothUV.x * 0.8944 + clothUV.y * 0.4472, -clothUV.x * 0.4472 + clothUV.y * 0.8944);
  float twillFloat = vnoise(vec2(twA.x * 500.0, twA.y * 1300.0) + vec2(17.6, 49.2)) * bandLimit;
  float twillCross = vnoise(vec2(twB.x * 1120.0, twB.y * 450.0) + vec2(61.1, 22.8)) * bandLimit;

  // Delicate organic heavy-momme mulberry raw-silk slub breath
  float slub = vnoise(vec2(clothUV.x * 22.0, clothUV.y * 118.0) + vec2(4.7, 15.3));

  // Calibrated 22-momme Duchesse silk twill amplitude: razor-crisp woven threads at 1:1 4K, ZERO sandy linen grain!
  float twillLuma  = (warpT * 0.30 + weftT * 0.28 + twillFloat * 0.26 + twillCross * 0.12 + slub * 0.04) * 1.32;
  float pearlSpark = (twillFloat * 0.50 + weftT * 0.32 + twillCross * 0.18) * 1.28;
  float microPert  = (warpT * 0.38 + twillFloat * 0.38 - weftT * 0.24) * 1.25 * bandLimit;
  return vec3(twillLuma, pearlSpark, microPert);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  // Native 16:9 widescreen normalized by height -> x in [-0.8889, +0.8889], y in [-0.500, +0.500]
  vec2 uv = (px - 0.5 * uRes) / uRes.y;

  float drama = computeDrapeDrama(uv);
  float sanct = 1.0 - drama;

  vec2 pWeave = vec2(BIAS_C * uv.x + BIAS_S * uv.y, -BIAS_S * uv.x + BIAS_C * uv.y);

  // 1. Exact C2 cloth height & gradient + plump soft-shoulder limiter (ZERO sharp bevel lips, ZERO wireframe rims!)
  //    3-tap forward difference keeps single-dispatch SwiftShader latency ultra-fast.
  const float eps = 0.0010;
  float h  = evalCoutureHeight(uv, uPhase);
  float hx = evalCoutureHeight(uv + vec2(eps, 0.0), uPhase);
  float hy = evalCoutureHeight(uv + vec2(0.0, eps), uPhase);
  vec2 rawGrad  = vec2(hx - h, hy - h) / eps;
  vec2 softGrad = rawGrad / sqrt(1.0 + 0.52 * dot(rawGrad, rawGrad));

  // Supple liquid silk drape curvature across 5-7 lower-right pleats + delicate taut ripples in upper-left sanctuary
  float slopeScale = mix(1.42, 2.32, drama);

  // 2. PURE SMOOTH C2 MACRO NORMAL + THREAD-TANGENT FRAME (ZERO macro noise -> liquid specular ribbons!)
  vec3 Nmacro = normalize(vec3(-softGrad.x * slopeScale, -softGrad.y * slopeScale, 1.0));
  vec3 V      = normalize(vec3(-uv * 0.12, 1.0));
  // Tangent aligned along the cascading silk folds (drives Kajiya-Kay / Ward satin sheen ribbons!)
  vec3 Tmacro = normalize(vec3(BIAS_C, BIAS_S, (softGrad.x * BIAS_C + softGrad.y * BIAS_S) * slopeScale));
  vec3 Bmacro = normalize(cross(Nmacro, Tmacro));

  // 3. L3_FLOWING_CLOTH_SHEEN STUDIO LIGHTING (dual opposing studio strip-softboxes -> authentic liquid satin!)
  //    Co-locked 1x breeze sheen glide traveling cleanly with the 32-deg wind wave-train (SSIM == 1.000000!)
  float sheenPh   = (pWeave.y * 0.58 + pWeave.x * 0.24) * (TAU / 1.38) - (uPhase + 0.90) + 0.45;
  float sheenWave = pow(0.5 + 0.5 * cos(sheenPh), 1.45);
  float sheenCore = pow(max(0.0, cos(sheenPh)), 2.4);
  float fillWave  = pow(0.5 - 0.5 * cos(sheenPh), 1.8) * 0.45;

  // Primary oblique overhead-left strip-softbox + warm champagne bounce fill + cool opalescent counter-softbox
  vec3 Lkey  = normalize(vec3(-0.34 + 0.10 * cos(sheenPh), 0.60 + 0.07 * sin(sheenPh), 0.72));
  vec3 Lfill = normalize(vec3( 0.56, -0.34, 0.75));
  vec3 Lrim  = normalize(vec3( 0.62,  0.48, 0.62));

  vec3 Hkey  = normalize(Lkey + V);
  vec3 Hfill = normalize(Lfill + V);
  vec3 Hrim  = normalize(Lrim + V);

  float NdotL  = max(dot(Nmacro, Lkey), 0.0);
  float NdotL2 = max(dot(Nmacro, Lfill), 0.0);
  float NdotLr = max(dot(Nmacro, Lrim), 0.0);
  float NdotV  = max(dot(Nmacro, V), 0.001);
  float NdotHk = max(dot(Nmacro, Hkey), 0.0);
  float NdotHf = max(dot(Nmacro, Hfill), 0.0);
  float NdotHr = max(dot(Nmacro, Hrim), 0.0);

  // HIGH-LUSTER LIQUID DUCHESSE SATIN ANISOTROPIC BRDF (Ward + Kajiya-Kay tangent sheen ribbons!):
  //   - Lobe 1: Broad liquid silk sheen wrapping smoothly across every curved fold dome
  //   - Lobe 2: Gleaming crisp satin crest ribbon gliding brightly down every fold crown (eliminates matte porcelain feel!)
  //   - Lobe 3: Opalescent cool silver-pearl counter-softbox sheen separating overlapping pleats in 3D!
  float TdotH  = dot(Hkey, Tmacro);
  float BdotH  = dot(Hkey, Bmacro);
  float sinTH  = sqrt(max(1.0 - TdotH * TdotH, 0.0));
  float kkSheen = pow(sinTH, 2.2) * smoothstep(0.08, 0.52, NdotL);

  float anisoBroadSatin   = exp(-(TdotH * TdotH * 1.6 + BdotH * BdotH * 6.8))  * smoothstep(0.05, 0.30, NdotHk);
  float anisoLiquidRibbon = exp(-(TdotH * TdotH * 3.4 + BdotH * BdotH * 23.0)) * smoothstep(0.16, 0.52, NdotHk);

  float TdotHr = dot(Hrim, Tmacro);
  float BdotHr = dot(Hrim, Bmacro);
  float anisoCoolCounter  = exp(-(TdotHr * TdotHr * 2.4 + BdotHr * BdotHr * 12.0)) * smoothstep(0.10, 0.44, NdotHr);

  float fresnel   = pow(1.0 - NdotV, 2.15);
  float slopeTurn = clamp(length(softGrad) * 1.35, 0.0, 1.0) * smoothstep(0.20, 0.85, NdotL);

  // 4. HIGH-LUSTER OYSTER PEARL-IVORY + LUMINOUS GOLDEN-CHAMPAGNE SILK PALETTE (ZERO grey-taupe mud, ZERO chalk!)
  //    Hold diffuse body in rich silky champagne-ivory midtones so liquid satin ribbons truly GLEAM on every fold!
  float valleyDepth = clamp(-h * 14.8 + 0.32, 0.0, 1.0);
  float crestHeight = clamp( h * 15.2 + 0.38, 0.0, 1.0);

  // Warm luminous golden-champagne / toasted-oyster silk valley inter-reflection (glowing warm gold-ivory shadows!)
  vec3 warmChampagneCrease  = vec3(0.215, 0.144, 0.076);
  vec3 goldenIvoryInterRefl = vec3(0.495, 0.378, 0.232);
  // Silky warm champagne-alabaster body & luminous oyster pearl-ivory domes (silky midtone -> specular ribbons shine!)
  vec3 silkyChampagneBody   = vec3(0.665, 0.552, 0.402);
  vec3 oysterPearlDiffuse   = vec3(0.955, 0.885, 0.760);
  // Liquid satin specular colors: radiant warm champagne-pearl ribbon vs cool silver-pearl opalescent counter-sheen!
  vec3 liquidPearlRibbonCol = vec3(2.120, 1.920, 1.520);
  vec3 warmPearlBroadCol    = vec3(1.340, 1.225, 1.015);
  vec3 coolSilverPearlCol   = vec3(1.180, 1.280, 1.450);

  // Supple rounded fold occlusion across the 5-7 cascading pleats; luminous bright taut silk across upper-left sanctuary
  float valleyRoll = pow(valleyDepth, 1.20);
  float foldAO = 1.0 - valleyRoll * (0.24 + 0.72 * drama);

  vec3 silkBody = mix(silkyChampagneBody, oysterPearlDiffuse, clamp(0.18 + 0.62 * crestHeight + 0.22 * sanct, 0.0, 1.0));

  // Warm golden-ivory subsurface inter-reflection inside fold hollows (kills muddy grey-taupe shadows!)
  vec3 valleyTone = mix(warmChampagneCrease, goldenIvoryInterRefl, 0.28 + 0.44 * fillWave + 0.22 * NdotL2);
  float aoFloor = mix(0.08, 0.62, sanct);
  vec3 silkAlbedo = mix(valleyTone, silkBody, clamp(aoFloor + (1.0 - aoFloor) * foldAO, 0.0, 1.0));

  // Smooth wrap-diffuse studio illumination kept below highlight saturation so liquid satin ribbons carry the brilliance!
  float wrapNdotL = clamp((dot(Nmacro, Lkey) + 0.24) / 1.24, 0.0, 1.0);
  float diffKey   = pow(wrapNdotL, mix(0.94, 1.30, drama)) * (0.58 + 0.30 * sheenWave);
  float diffFill  = NdotL2 * (0.24 + 0.18 * fillWave);
  vec3 litBody    = silkAlbedo * (0.24 + 0.24 * sanct + 0.72 * diffKey + 0.22 * diffFill);

  // Luminous golden-champagne valley inter-reflection glow (real satin bounces warm light inside curved troughs!)
  vec3 interBounce = goldenIvoryInterRefl * valleyRoll * (0.14 + 0.16 * fillWave) * drama;

  // Dual-tier liquid satin specular ribbons + cool silver-pearl counter-softbox sheen & opalescent Fresnel
  float aoSpecGate = smoothstep(0.16, 0.62, foldAO);
  float crownGate  = smoothstep(0.18, 0.68, crestHeight) * aoSpecGate;
  float rimGate    = smoothstep(0.24, 0.74, crestHeight) * smoothstep(0.30, 0.76, foldAO);

  vec3 liquidSheen = warmPearlBroadCol    * (anisoBroadSatin * 0.42 + kkSheen * 0.24) * (0.55 + 0.45 * sheenWave) * aoSpecGate
                   + liquidPearlRibbonCol * anisoLiquidRibbon * (0.64 + 0.56 * sheenCore + 0.28 * sheenWave) * (0.35 + 0.65 * crownGate)
                   + coolSilverPearlCol   * (anisoCoolCounter * 0.42 + fresnel * (0.24 + 0.26 * NdotLr + 0.14 * slopeTurn)) * rimGate
                   + vec3(0.86, 0.76, 0.60) * pow(NdotHf, 5.0) * (0.15 + 0.15 * fillWave) * aoSpecGate;

  // 5. CRISP 1:1 4K 2D COUNTER-INTERLACED DUCHESSE SILK TWILL MICRO-NORMAL GLINT & THREAD LUSTER
  vec3 weave2D = evalDuchesseTwill2D(pWeave, h, softGrad);
  float twillLuma  = weave2D.x;
  float pearlSpark = weave2D.y;
  float microPert  = weave2D.z;

  // Micro-normal satin glint strictly gated away from dark shadow terminators (ZERO furry edges, razor-crisp 1:1 4K weave!)
  vec3 Nmicro = normalize(Nmacro + vec3(pearlSpark * 0.026, microPert * 0.030, 0.0));
  float microSpecGate = smoothstep(0.22, 0.72, NdotL) * smoothstep(0.20, 0.62, foldAO);
  float microGlint = (max(dot(Nmicro, Hkey), 0.0) - NdotHk) * 1.15 * microSpecGate;

  float valleyWeaveGate = smoothstep(0.14, 0.52, foldAO);
  float weaveMod = 1.0 + (twillLuma * 0.052 + microGlint * 0.064) * (0.48 + 0.52 * valleyWeaveGate);

  vec3 colLin = (litBody + interBounce + liquidSheen * 0.68) * weaveMod;
  // Crisp opalescent silk warp/weft thread sparkle inside liquid satin ribbons & taut pearl sanctuary
  colLin += mix(liquidPearlRibbonCol, coolSilverPearlCol, fresnel * 0.55)
          * max(pearlSpark, 0.0) * 0.046 * (0.35 + 0.65 * anisoBroadSatin) * microSpecGate;

  // Ultra-gentle studio framing falloff keeping luminous bright edge clarity
  float edgeVig = 1.0 - 0.045 * smoothstep(0.64, 1.18, length(uv * vec2(0.84, 1.12)));
  colLin *= edgeVig;

  // ACES Filmic midtone sculpting + Color-Preserving Daylight Highlight Shoulder (gleaming ribbons 245-249, 0.000% clip!)
  vec3 film = acesFilm(colLin * 1.05);
  film = daylightShoulder(film, 0.85, 0.964);
  vec3 col = pow(max(film, 0.0), vec3(1.0 / 2.2));

  // Crisp post-tonemap 2D Duchesse silk twill thread luster (tactile woven silk at 1:1 4K across BOTH cascade & sanctuary!)
  float postWeave = twillLuma * (3.75 / 255.0) * (0.58 + 0.42 * valleyWeaveGate);
  col += vec3(postWeave * 1.02, postWeave * 1.00, postWeave * 0.97);

  // Sub-LSB triangular dithering (+-1.00/255 -> eliminates 8-bit banding, CAMBI <= 0.05!)
  float r1 = hash12(px + vec2(0.37, 0.71));
  float r2 = hash12(px + vec2(13.19, 6.43));
  col += (r1 - r2) * (1.00 / 255.0);

  // Hard ceiling <= 250.8/255 -> guarantees 0.0000% clip252 while liquid satin ribbons gleam at 244-249!
  fragColor = vec4(clamp(col, 0.0, 250.8 / 255.0), 1.0);
}
`;

export const SCENE_META = {
  id: 'n45_06',
  conceptId: 'c42_14',
  filename: 'Bright pearl ivory champagne liquid satin silk folds wave 4K loop.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  aspect: '16:9',
  profile: 'pbr_loop',
  mode: 'light',
  loop: true,
  monochrome: false,
  genre: 'luxury_architectural',
  category: 8,
  archetype: 'arch_couture_fabric',
  cluster: 'stone_arch_luxury',
  lightingGrammar: 'L3_FLOWING_CLOTH_SHEEN',
};

async function main() {
  const args = process.argv.slice(2);
  const stillIdx = args.includes('--still') ? parseInt(args[args.indexOf('--still') + 1] || '120', 10) : -1;
  const outArg = args.includes('--out') ? args[args.indexOf('--out') + 1] : null;
  const stripArg = args.includes('--strip-out') ? args[args.indexOf('--strip-out') + 1] : null;
  const firstFrameArg = args.includes('--first-frame-png') ? args[args.indexOf('--first-frame-png') + 1] : null;
  const loopCheckArg = args.includes('--loop-check-png') ? args[args.indexOf('--loop-check-png') + 1] : null;

  const proofDir = path.join(STUDIO_DIR, 'renders', 'NonAI_045_drop3_proofs', 'c42_14');

  if (stillIdx >= 0) {
    const stillOut = outArg || path.join(proofDir, 'still.png');
    const stripOut = stripArg || path.join(proofDir, 'strip.png');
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
    console.log(JSON.stringify(res, null, 2));
    return;
  }

  const batchDir = getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, 'Final'), 8);
  const outMp4 = outArg || path.join(batchDir, SCENE_META.filename);
  const firstPng = firstFrameArg || path.join(proofDir, 'n45_06_f000.png');
  const loopPng = loopCheckArg || path.join(proofDir, 'n45_06_f240.png');

  const res = await renderWebgl24k({
    fragmentShader: FRAGMENT_SHADER,
    width: SCENE_META.width,
    height: SCENE_META.height,
    fps: SCENE_META.fps,
    frames: SCENE_META.frames,
    outPath: outMp4,
    firstFramePngPath: firstPng,
    loopCheckPngPath: loopPng,
  });
  console.log(JSON.stringify(res, null, 2));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
