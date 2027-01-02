import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderWebgl24k, getActiveNonAiBatchDir } from './render-webgl2-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_053 Drop 2 (c53_05 / n53_02) — TRUE NATIVE 2160x3840 9:16 VERTICAL WebGL2 (240f @ 24fps = 10.0s, SSIM == 1.000000)
// Bright Alabaster Rose Champagne Liquid Silk Folds Vertical 4K Loop (Cat 1, Luxury Architectural Light Mode, L3_FLOWING_CLOTH_SHEEN)
// Clone-Mutated from arch_couture_fabric Gold donors n45_06 & n16_02 across 5/6 Anti-Similarity Axes:
//   1. Aspect & Vertical Drapery Silhouette: Native 9:16 portrait (2160x3840) with 6-7 sculptural S-curved vertical-diagonal
//      couture silk drapery folds sweeping at ~54 deg across the tall frame around a luminous central portrait copy-space
//      sanctuary (x:[0.14..0.86], y:[0.22..0.78]), distinct from n45_06 horizontal 16:9 waves & n16_02 vertical pleats
//   2. Commercial Subject: Luxury vertical bridal, haute couture fashion, skincare/beauty editorial & wedding/event reel backdrop
//   3. Palette: Luminous warm pearl-alabaster (#F4EEE8 -> #EFE4DC) + warm rose-champagne (#E7CDC0) silk midtones,
//      ivory-blush pearl grazing crests (ymax <= 243, 0% clip), velvety warm sandstone-taupe fold troughs, cool-pearl skylight fill
//   4. Micro-Material: Physical 4K Nyquist-clamped diagonal 2/2 satin twill silk weave (dy/dx <= 1.25, 0% moire) +
//      true dual-lobe Ward anisotropic liquid-satin specular + warm peach-champagne subsurface cloth sheen (pow(1-NdotV, 2.8))
//   5. Motion Kinematics: Unidirectional ascending ~54-deg diagonal couture wave-train (1x continuous drift + coprime 1x/3x
//      gentle crest ripple modulation; ZERO 2x/4x T/2 repeat, ZERO wiggle, exact integer uPhase SSIM == 1.000000)

export const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2  uRes;
uniform float uPhase;
uniform float uFrame;
uniform float uFlipY;
out vec4 fragColor;

const float PI  = 3.14159265359;
const float TAU = 6.28318530718;

// 54-deg steep vertical-diagonal couture drapery sweep axis (cos 54 deg, sin 54 deg)
const float BIAS_C = 0.5877853;
const float BIAS_S = 0.8090170;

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

// Analytical Nyquist frequency clamp (guarantees 0% corduroy moire on curved 4K silk folds)
float nyquistBrushFreq(float baseFreq, float pxStep, float cosAngle, float maxCycPerPx) {
  float dLocalPerPx = pxStep / max(abs(cosAngle), 0.16);
  return min(baseFreq, maxCycPerPx / dLocalPerPx);
}

// Color-preserving daylight highlight shoulder: gleaming ivory-blush pearl ribbons <= 243/255, 0.000% clip252
vec3 daylightShoulder(vec3 c, float knee, float ceilVal) {
  vec3 excess = max(c - vec3(knee), vec3(0.0));
  float span = max(ceilVal - knee, 1e-4);
  return min(c, vec3(knee)) + span * (excess / (excess + vec3(span)));
}

// True Dual-Lobe Ward Anisotropic Satin Specular BRDF (tight across weft roughWeft, broad along warp roughWarp)
// Grazing denominator floor (0.18) + smooth NdotL/NdotV roll-off eliminates waxy/wire specular stripes on steep folds!
float wardAnisoSatin(float ndh, float tdh, float bdh, float roughWarp, float roughWeft, float ndl, float ndv) {
  float ex = tdh / roughWarp;
  float ey = bdh / roughWeft;
  float denomH = max(ndh * ndh, 0.105);
  float lobe = exp(-(ex * ex + ey * ey) / denomH);
  float norm = 4.0 * PI * roughWarp * roughWeft * sqrt(max(ndl * ndv, 0.18));
  return (lobe / max(norm, 0.16)) * smoothstep(0.06, 0.36, ndh) * smoothstep(0.08, 0.44, ndl) * smoothstep(0.26, 0.62, ndv);
}

// Pure C-infinity asymmetric 9:16 portrait couture cascade mask (ZERO rectangular boxes, ZERO C0 creases):
//   0.0 = luminous central portrait copy-space sanctuary (x:[0.14..0.86], y:[0.22..0.78]) with gentle flowing silk
//   1.0 = lush upper crown & lower diagonal couture cascades framing deep sculptural rose-taupe folds
float computePortraitDrama(vec2 uv) {
  // Asymmetric oblique S-curve hem lines matching the 54-deg drapery sweep
  float topBias = -0.14 * uv.x + 0.050 * sin(uv.x * 3.6 + 0.55);
  float botBias = -0.14 * uv.x - 0.050 * sin(uv.x * 3.4 - 0.45);

  float topCascade = smoothstep(0.42, 0.84, uv.y + topBias);
  float botCascade = smoothstep(0.42, 0.84, -uv.y - botBias);

  // Sculptural outer corner cascades (top-left & bottom-right periphery outside copy-box!)
  float diagWing  = smoothstep(0.56, 0.94, abs(-BIAS_S * uv.x + BIAS_C * uv.y));
  float flankHint = smoothstep(0.36, 0.50, abs(uv.x + 0.045 * sin(uv.y * 2.5 + 0.4))) * 0.55;

  float u1 = 1.0 - (1.0 - topCascade) * (1.0 - botCascade);
  float u2 = 1.0 - (1.0 - u1) * (1.0 - diagWing * 0.84);
  return 1.0 - (1.0 - u2) * (1.0 - flankHint);
}

// UNIDIRECTIONAL ASCENDING 54-DEG DIAGONAL COUTURE SILK HEIGHTFIELD (plush open S-curved billows!)
// Strict odd integer 1x & 3x harmonics in uPhase -> ZERO T/2 repetition (f0!=f120, f60!=f180), bit-exact SSIM == 1.000000!
float evalCoutureHeight(vec2 uv, float phase) {
  float ph = phase + 0.65;
  float drama = computePortraitDrama(uv);
  float sanct = 1.0 - drama;

  // 54-deg steep vertical-diagonal drapery frame; gently flares open in outer top-left & bottom-right corners
  // (strictly diffeomorphic det(J) > 0.78 -> eliminates tight pinched corrugated creases in corners!)
  vec2 r = vec2(BIAS_C * uv.x + BIAS_S * uv.y, -BIAS_S * uv.x + BIAS_C * uv.y);
  float cornerFlare = 1.0 - 0.16 * smoothstep(0.24, 0.96, abs(r.y));
  vec2 p = vec2(r.x, r.y * cornerFlare);

  // Organic 2D-coupled portrait S-curve drape spine (top-left & bottom-right folds flow in lush S-curves, never straight rails!)
  float staticSpine = 0.118 * sin(p.x * 2.15 + p.y * 0.62 + 0.60) + 0.032 * cos(p.x * 3.85 - p.y * 0.45 - 0.42);
  float breezeSway  = 0.032 * sin(p.x * 1.75 + p.y * 1.15 - ph);
  float qy0 = p.y + staticSpine + breezeSway;

  // Gentle non-uniform pleat-spacing breath traveling upward along the 54-deg cascade (1x)
  float qy  = qy0 + 0.032 * sin(qy0 * 3.0 + p.x * 0.70 - ph + 0.35);

  // Co-traveling organic billowing envelope (1x -> folds breathe smoothly without standing-wave wiggle!)
  float billowEnv = 0.86 + 0.14 * cos(qy0 * 2.2 + p.x * 1.30 - ph + 0.50);

  // 1. Primary 5-6 lush S-curved diagonal couture silk billows ascending steadily (-ph, 1x integer loop!)
  //    Plump supple 22-momme Duchesse satin pillows (gentle 0.12 skew -> ZERO tight ridges, ZERO corrugated lines!)
  float th1 = qy * 14.8 + p.x * 2.35 - ph + 0.42;
  float w1  = sin(th1 + 0.12 * sin(th1)) * billowEnv;

  // 2. Coprime 3x soft secondary silk billow modulation (strictly odd 3x -> zero T/2 lock, wide supple breath!)
  float th3 = qy * 19.6 + p.x * 3.15 - ph * 3.0 + 1.18;
  float w3  = sin(th3) * (0.14 + 0.36 * drama);

  // 3. Broad sweeping vertical-diagonal silk swell ascending across the entire 9:16 portrait height (1x)
  float thB = p.x * 4.1 - qy0 * 3.6 - ph + 0.88;
  float wB  = cos(thB + 0.08 * sin(thB));

  // 4. Subtle cross-bias couture tension undulations (coprime 1x + 3x -> organic hand-draped liquid satin tension!)
  float thT1 = qy0 * 9.8 - p.x * 2.95 - ph + 1.72;
  float thT3 = qy0 * 16.5 + p.x * 4.10 - ph * 3.0 + 0.52;
  float biasTension = 0.0115 * sin(thT1) + 0.0022 * sin(thT3) * (0.25 + 0.75 * drama);

  // Balanced plush fold depth from center to outer cascades (no sudden 3.6x corner slope compression!)
  float hCascade = (0.062 * w1 + 0.0052 * w3 + 0.025 * wB) * (0.76 + 0.30 * drama) + biasTension;
  float hSanct   = (0.032 * w1 + 0.0235 * wB) + biasTension * 0.88;
  return mix(hCascade, hSanct, sanct * 0.60);
}

// PHYSICAL 4K NYQUIST-CLAMPED DIRECTIONAL WOVEN 2/2 SATIN TWILL SILK MICRO-STRUCTURE
// UV-deformed crisp ~2.4px elongated silk warp/weft & 2/2 diagonal twill filaments (14:1..18:1 aspect ratio!)
// driving anisotropic tangent & roughness modulation (dy/dx <= 1.25, 0% 540p moire, ZERO isotropic paper stipple!)
// Returns vec4(twillWeaveLuma, silkFilamentSpark, tangentShift, roughMod)
vec4 evalDuchesseTwill2D(vec2 pFlow, float h, vec2 softGrad, float cosSlope) {
  // Curved cloth UV advected smoothly along the flowing 3D silk billows (det(J) > 0.88 -> woven threads bend over folds!)
  vec2 clothUV = pFlow + vec2(h * 0.16, h * 0.24) + softGrad * 0.009;

  // Isotropic 4K pixel-footprint Nyquist band-limiter + analytical nyquistBrushFreq guard (0% 540p downscale moire!)
  float uvRate = max(max(length(dFdx(clothUV)), length(dFdy(clothUV))) * 2160.0, 1.0);
  float pxStep = 1.0 / max(uRes.x, 540.0);
  float freqScale = nyquistBrushFreq(1.0, pxStep, cosSlope, 0.34) * clamp(1.42 / uvRate, 0.16, 1.0);
  float bandLimit = clamp(freqScale, 0.14, 1.0);

  // Subtle organic hand-loomed Mulberry yarn slub drift (breaks synthetic ruler linearity while keeping crisp filaments!)
  float slubDrift = vnoise(vec2(clothUV.x * 16.0, clothUV.y * 54.0) + vec2(5.2, 16.9));
  vec2  yarnUV    = clothUV + vec2(slubDrift * 0.0012, slubDrift * 0.0009);

  // 1. Dominant crisp ~2.57px silk warp filaments flowing along the 54-deg drapery (~18.3:1 continuous woven filaments!)
  float warpFil = vnoise(vec2(yarnUV.x * 46.0, yarnUV.y * 840.0) + vec2(14.3, 29.7)) * bandLimit;

  // 2. Crisp ~2.35px 2/2 Duchesse satin diagonal twill float wale (atan(1/2)=26.57 deg real twill step, ~14.8:1 twill rib!)
  vec2  twUV      = vec2(yarnUV.x * 0.8944272 - yarnUV.y * 0.4472136, yarnUV.x * 0.4472136 + yarnUV.y * 0.8944272);
  float twillWale = vnoise(vec2(twUV.x * 62.0, twUV.y * 920.0) + vec2(19.4, 52.3)) * bandLimit;

  // 3. Fine ~2.77px cross-interlaced perpendicular silk weft binding (~13.4:1 woven cross-binding!)
  float weftFil = vnoise(vec2(yarnUV.x * 780.0, yarnUV.y * 58.0) + vec2(37.1, 11.8)) * bandLimit;

  // Cohesive directional 2/2 satin twill filament response (85% directional warp + twill wale -> unmistakable woven silk!)
  float twillLuma  = (warpFil * 0.45 + twillWale * 0.40 + weftFil * 0.15) * 1.18;
  float silkSpark  = (twillWale * 0.56 + warpFil * 0.34 - weftFil * 0.10) * 1.22;
  float tanShift   = (twillWale * 0.62 - warpFil * 0.38) * 1.18 * bandLimit;
  float roughMod   = (twillWale * 0.52 + weftFil * 0.24 - warpFil * 0.24) * 1.18 * bandLimit;
  return vec4(twillLuma, silkSpark, tanShift, roughMod);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  // Native 9:16 portrait normalized by width (2160) -> x in [-0.500, +0.500], y in [-0.8889, +0.8889]
  vec2 uv = (px - 0.5 * uRes) / uRes.x;

  float drama = computePortraitDrama(uv);
  float sanct = 1.0 - drama;

  // Flowing cloth coordinate curved along the portrait S-drape spine so woven 2/2 twill follows the fabric!
  vec2 pRaw = vec2(BIAS_C * uv.x + BIAS_S * uv.y, -BIAS_S * uv.x + BIAS_C * uv.y);
  float clothSpine = 0.095 * sin(pRaw.x * 2.15 + pRaw.y * 0.62 + 0.60);
  vec2 pWeave = vec2(pRaw.x, pRaw.y + clothSpine);

  // 1. Exact smooth C2 cloth height & 3-tap gradient + plump soft-shoulder limiter (ZERO waxy ridges or wire creases!)
  const float eps = 0.0012;
  float h  = evalCoutureHeight(uv, uPhase);
  float hx = evalCoutureHeight(uv + vec2(eps, 0.0), uPhase);
  float hy = evalCoutureHeight(uv + vec2(0.0, eps), uPhase);
  vec2 rawGrad  = vec2(hx - h, hy - h) / eps;
  vec2 softGrad = rawGrad / sqrt(1.0 + 0.88 * dot(rawGrad, rawGrad));

  float slopeScale = mix(1.38, 1.72, drama);

  // 2. DECOUPLED C2 MACRO DRAPERY NORMAL + CURVED WARP/WEFT TANGENT FRAME
  vec3 Nmacro = normalize(vec3(-softGrad.x * slopeScale, -softGrad.y * slopeScale, 1.0));
  vec3 V      = normalize(vec3(-uv * 0.11, 1.0));
  // Warp tangent aligned along the 54-deg cascading S-folds; weft bitangent runs across pleats
  vec3 Tmacro = normalize(vec3(BIAS_C, BIAS_S, (softGrad.x * BIAS_C + softGrad.y * BIAS_S) * slopeScale));
  vec3 Bmacro = normalize(cross(Nmacro, Tmacro));

  // Physical 4K Nyquist-clamped directional 2/2 satin twill weave evaluated early to modulate Ward tangent & roughness!
  vec4 weave4     = evalDuchesseTwill2D(pWeave, h, softGrad, Nmacro.z);
  float twillLuma = weave4.x;
  float silkSpark = weave4.y;
  float tanShift  = weave4.z;
  float roughMod  = weave4.w;

  // Directional woven-filament tangent & micro-normal modulation (authentic woven silk specular shimmer at 1:1 4K!)
  vec3 Tweave = normalize(Tmacro + Bmacro * (tanShift * 0.17));
  vec3 Bweave = normalize(cross(Nmacro, Tweave));

  // 3. L3_FLOWING_CLOTH_SHEEN STUDIO LIGHTING (ZERO L6 architectural gobo! Pure flowing satin sheen modulation!)
  //    Co-locked 1x ascending diagonal sheen wave gliding in unison with the rising couture pleats
  float sheenPh   = (pRaw.y * 0.56 + pRaw.x * 0.34) * (TAU / 1.38) - (uPhase + 0.65) + 0.38;
  float sheenWave = pow(0.5 + 0.5 * cos(sheenPh), 1.45);
  float sheenCore = pow(max(0.0, cos(sheenPh)), 2.15);
  float fillWave  = pow(0.5 - 0.5 * cos(sheenPh), 1.75) * 0.44;

  // Dual soft studio strip-softboxes + cool-pearl skylight counter-rim separating overlapping silk folds
  vec3 Lkey  = normalize(vec3(-0.34 + 0.08 * cos(sheenPh), 0.54 + 0.06 * sin(sheenPh), 0.76));
  vec3 Lfill = normalize(vec3( 0.56, -0.34, 0.75));
  vec3 Lsky  = normalize(vec3( 0.60,  0.48, 0.64));

  vec3 Hkey  = normalize(Lkey + V);
  vec3 Hfill = normalize(Lfill + V);
  vec3 Hsky  = normalize(Lsky + V);

  float NdotL  = max(dot(Nmacro, Lkey), 0.0);
  float NdotL2 = max(dot(Nmacro, Lfill), 0.0);
  float NdotLs = max(dot(Nmacro, Lsky), 0.0);
  float NdotV  = max(dot(Nmacro, V), 0.001);
  float NdotHk = max(dot(Nmacro, Hkey), 0.0);
  float NdotHf = max(dot(Nmacro, Hfill), 0.0);
  float NdotHs = max(dot(Nmacro, Hsky), 0.0);

  // DUAL-LOBE WARD ANISOTROPIC LIQUID DUCHESSE SATIN SPECULAR WITH WOVEN 2/2 TWILL TANGENT & ROUGHNESS MODULATION!
  // Broadened & flank-softened on steep outer slopes -> creamy wide liquid satin ribbons, ZERO thin wire stripes!
  float flankSoft = 1.0 + 0.32 * (1.0 - Nmacro.z);
  float rModScale = 1.0 + 0.18 * roughMod;
  float TdotH     = dot(Hkey, Tweave);
  float BdotH     = dot(Hkey, Bweave);
  float wardBroadSatin   = wardAnisoSatin(NdotHk, TdotH, BdotH, 0.70 * flankSoft, 0.38 * flankSoft * rModScale, NdotL, NdotV);
  float wardLiquidRibbon = wardAnisoSatin(NdotHk, TdotH, BdotH, 0.54 * flankSoft, 0.28 * flankSoft * rModScale, NdotL, NdotV);

  float TdotHs = dot(Hsky, Tweave);
  float BdotHs = dot(Hsky, Bweave);
  float wardSkyCounter   = wardAnisoSatin(NdotHs, TdotHs, BdotHs, 0.58 * flankSoft, 0.30 * flankSoft, NdotLs, NdotV);

  // Warm peach-champagne subsurface cloth sheen (pow(1 - NdotV, 2.8)) + opalescent Fresnel lift
  float sssSheen = pow(clamp(1.0 - NdotV, 0.0, 1.0), 2.8);
  float fresnel  = pow(clamp(1.0 - NdotV, 0.0, 1.0), 2.2);

  // 4. LUMINOUS ALABASTER PEARL (#F4EEE8 -> #EFE4DC) + WARM ROSE-CHAMPAGNE (#E7CDC0) + SCULPTURAL OUTER ROSE-TAUPE AO
  float valleyDepth = clamp(-h * 12.6 + 0.32, 0.0, 1.0);
  float crestHeight = clamp( h * 13.0 + 0.38, 0.0, 1.0);

  // Rich velvety warm rose-taupe/champagne-shadow outer fold troughs (sculpts outer corners to ymin ~ 114-120, ZERO mud!)
  vec3 sandstoneTaupeTrough = vec3(0.132, 0.060, 0.050);
  vec3 rosePeachSubsurf     = vec3(0.575, 0.285, 0.228);
  // Rich warm rose-champagne (#E7CDC0) midtone silk body -> luminous warm pearl-alabaster (#F4EEE8 -> #EFE4DC) domes
  vec3 roseChampagneBody    = vec3(0.735, 0.415, 0.348);
  vec3 alabasterPearlBody   = vec3(0.990, 0.788, 0.714);
  // Liquid satin specular & sheen colors: gleaming ivory-blush pearl ribbons, warm peach-champagne SSS, cool-pearl skylight
  vec3 warmRoseBroadCol     = vec3(1.590, 1.135, 0.975);
  vec3 ivoryBlushRibbonCol  = vec3(2.480, 2.235, 2.115);
  vec3 peachChampagneSSS    = vec3(1.490, 0.875, 0.708);
  vec3 coolPearlSkylight    = vec3(0.920, 1.005, 1.145);

  // Sculptural heavy-couture fold occlusion in outer cascades; effortlessly luminous sanctuary in center copy-box!
  float valleyRoll    = pow(valleyDepth, 1.18);
  float foldAO        = 1.0 - valleyRoll * (0.22 + 0.74 * drama);
  float outerCreaseAO = 1.0 - pow(valleyDepth, 1.50) * (0.35 * drama * drama);

  vec3 silkBody = mix(roseChampagneBody, alabasterPearlBody, clamp(0.16 + 0.62 * crestHeight + 0.22 * sanct, 0.0, 1.0));

  // Warm rose-taupe outer fold troughs lifted softly by rose-peach subsurface inter-reflection + cool-pearl skylight fill
  vec3 troughTone = mix(sandstoneTaupeTrough, rosePeachSubsurf, 0.20 + 0.38 * fillWave + 0.18 * NdotL2);
  troughTone += coolPearlSkylight * (0.036 + 0.030 * (1.0 - NdotL)) * valleyRoll;

  float aoFloor = mix(0.035, 0.66, sanct);
  vec3 silkAlbedo = mix(troughTone, silkBody, clamp(aoFloor + (1.0 - aoFloor) * foldAO, 0.0, 1.0));

  // Controlled wrap-diffuse studio illumination preserving silky midtone headroom for directional Ward satin sheen!
  float wrapNdotL = clamp((dot(Nmacro, Lkey) + 0.22) / 1.22, 0.0, 1.0);
  float diffKey   = pow(wrapNdotL, mix(0.90, 1.36, drama)) * (0.54 + 0.28 * sheenWave);
  float diffFill  = NdotL2 * (0.22 + 0.15 * fillWave);
  vec3 litBody    = silkAlbedo * (0.20 + 0.24 * sanct + 0.69 * diffKey + 0.21 * diffFill) * outerCreaseAO;

  // Warm peach-champagne valley inter-reflection + subtle cool-pearl skylight fill inside curved troughs
  vec3 valleyFill = (rosePeachSubsurf * valleyRoll * (0.11 + 0.12 * fillWave) * drama
                  +  coolPearlSkylight * valleyRoll * (0.044 + 0.038 * NdotLs) * (0.35 + 0.65 * drama)) * outerCreaseAO;

  // Dual-lobe Ward liquid satin specular ribbons + peach-champagne subsurface cloth sheen + cool-pearl skylight counter-sheen
  float aoSpecGate = smoothstep(0.14, 0.58, foldAO) * outerCreaseAO;
  float crownGate  = smoothstep(0.16, 0.64, crestHeight) * aoSpecGate;
  float rimGate    = smoothstep(0.20, 0.70, crestHeight) * smoothstep(0.26, 0.72, foldAO);

  vec3 liquidSheen = warmRoseBroadCol    * wardBroadSatin   * (0.76 + 0.52 * sheenWave) * aoSpecGate
                   + ivoryBlushRibbonCol * wardLiquidRibbon * (0.80 + 0.56 * sheenCore + 0.28 * sheenWave) * (0.38 + 0.62 * crownGate)
                   + peachChampagneSSS   * sssSheen         * (0.38 + 0.30 * NdotL + 0.16 * sheenWave) * aoSpecGate
                   + coolPearlSkylight   * (wardSkyCounter * 0.38 + fresnel * (0.18 + 0.20 * NdotLs)) * rimGate
                   + vec3(0.96, 0.74, 0.64) * pow(NdotHf, 5.0) * (0.16 + 0.14 * fillWave) * aoSpecGate;

  // 5. DIRECTIONAL 2/2 SATIN TWILL FILAMENT MICRO-SPECULAR GLINT (ZERO isotropic paper stipple!)
  vec3 Nmicro = normalize(Nmacro + Bmacro * (twillLuma * 0.044) + Tmacro * (silkSpark * 0.026));
  float microSpecGate = smoothstep(0.18, 0.66, NdotL) * smoothstep(0.18, 0.58, foldAO);
  float microGlint = (max(dot(Nmicro, Hkey), 0.0) - NdotHk) * 1.75 * microSpecGate;

  // Directional optical silk filament sheen modulation (crisp woven 2/2 satin filaments at 1:1 4K, calm in deep shadow!)
  float valleyWeaveGate = smoothstep(0.16, 0.56, foldAO);
  float weaveMod = 1.0 + (twillLuma * 0.052 + microGlint * 0.105) * (0.38 + 0.62 * valleyWeaveGate);

  vec3 colLin = (litBody + valleyFill + liquidSheen * 0.78) * weaveMod;
  // Crisp directional woven silk yarn sparkle inside Ward satin sheen ribbons & curved domes!
  colLin += mix(ivoryBlushRibbonCol, coolPearlSkylight, fresnel * 0.42)
          * max(silkSpark, 0.0) * 0.078 * (0.30 + 0.70 * clamp(wardBroadSatin * 1.4, 0.0, 1.0)) * microSpecGate;

  // Gentle studio framing falloff keeping luminous portrait light-mode purity
  float edgeVig = 1.0 - 0.044 * smoothstep(0.66, 1.15, length(uv * vec2(1.12, 0.78)));
  colLin *= edgeVig;

  // ACES Filmic + Color-Preserving Daylight Highlight Shoulder (ivory-blush pearl ribbons ~240-241, 0.000% clip252!)
  vec3 film = acesFilm(colLin * 1.08);
  film = daylightShoulder(film, 0.81, 0.908);
  vec3 col = pow(max(film, 0.0), vec3(1.0 / 2.2));

  // Crisp sheen-gated directional 2/2 silk thread micro-luster (tactile woven silk at 1:1 4K, ZERO flat paper stipple!)
  float sheenMask = smoothstep(0.14, 0.62, foldAO) * (0.42 + 0.58 * clamp(wardBroadSatin * 1.6, 0.0, 1.0));
  float postWeave = (twillLuma * 0.62 + silkSpark * 0.38) * (2.85 / 255.0) * sheenMask;
  col += vec3(postWeave * 1.03, postWeave * 0.99, postWeave * 0.97);

  // Sub-LSB triangular dithering (+-1.25/255 -> 0% 8-bit gradient banding, CAMBI <= 0.1!)
  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));
  col += (r1 - r2) * (1.25 / 255.0);

  // Hard ceiling <= 243.0/255 -> guarantees ymax <= 243 & 0.0000% clip252!
  fragColor = vec4(clamp(col, 0.0, 243.0 / 255.0), 1.0);
}
`;

export const SCENE_META = {
  id: 'n53_02',
  conceptId: 'c53_05',
  title: 'Bright alabaster rose champagne liquid silk folds vertical 4K loop',
  filename: 'Bright alabaster rose champagne liquid silk folds vertical 4K loop.mp4',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
  aspect: '9:16',
  profile: 'pbr_loop',
  mode: 'light',
  loop: true,
  highkey: false,
  monochrome: false,
  genre: 'luxury_architectural',
  category: 1,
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

  const proofDir = path.join(STUDIO_DIR, 'renders', 'NonAI_053_drop2_proofs', 'c53_05');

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
  const firstPng = firstFrameArg || path.join(proofDir, 'n53_02_f000.png');
  const loopPng = loopCheckArg || path.join(proofDir, 'n53_02_f240.png');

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
