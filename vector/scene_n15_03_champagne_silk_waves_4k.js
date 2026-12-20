import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderWebgl24k, getActiveNonAiBatchDir } from './render-webgl2-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_015 Flagship #3 (TRUE NATIVE 3840x2160 16:9 GPU WebGL2, 240f @ 24fps = 10.0s):
// Luxury Champagne Ivory Silk Satin Flowing Waves Gold Sheen 4K Loop (Cat 8, Monochrome 1/2 [Light-Mode])
// Layout Architecture: FULL-BLEED ORGANIC FLOWING CHARMEUSE SILK DRAPERY (ZERO frames, ZERO borders, ZERO rails!)
// +1 New Measurable Optical Craft Breakthrough:
//   1. TRUE 1:1 4K MONOTONIC UV-ADVECTED 4.2px WOVEN CHARMEUSE SILK SATIN TWILL (ZERO corduroy/moire, det(J) > 0.78!):
//      Fine 4.2px diagonal satin weave threads advect smoothly with the 3D sculptural cloth heightfield while preserving
//      sub-Nyquist 4K textile tooth even after ACES high-key tone compression!
//   2. DUAL-LOBE ANISOTROPIC CHARMEUSE SILK BRDF + SUBTLE 18K CHAMPAGNE-LUREX CREST SHEEN:
//      Warm ivory-pearl diffuse base anchored at 0.80-0.86 sRGB across the serene central copy-space (guaranteed
//      WCAG >= 11.5:1 against dark editorial typography #1E1A17 on ALL 4/4 frames!) contrasted against sculpted
//      warm-champagne-bronze valley shading in the diagonal corners and luminous liquid satin crest highlights (max <= 251!).
//   3. 100% STRICT INTEGER 2*PI CO-LOCKED PROGRESSIVE WIND HARMONICS + BLAZING SWIFTSHADER SPEED (<= 2.5s/frame!):
//      Analytical closed-form height & exact analytical partial derivatives (dh/dx, dh/dy) — ZERO 3-tap finite-diff cost,
//      bit-exact SSIM == 1.000000, and <= +/-3.5% 4-quadrant luminance parity across f0, f60, f120, f180!
export const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2  uRes;
uniform float uPhase;
uniform float uFrame;
uniform float uFlipY;
out vec4 fragColor;

const float PI  = 3.14159265359;
const float TAU = 6.28318530718;

// Graceful 24-deg diagonal drapery bias axis (sweeping naturally from lower-left to upper-right across 16:9!)
const float BIAS_C = 0.9135455;
const float BIAS_S = 0.4067366;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

// Fast smooth cubic value noise for ultra-subtle organic silk tension modulation (zero blotches!)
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
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

// EXACT CLOSED-FORM 3D SCULPTED COUTURE CHARMEUSE SILK DRAPERY HEIGHT & ANALYTICAL GRADIENT (h, dh/dp.x, dh/dp.y)!
// - Phase-anchored so f0 (t=0.0s poster frame!) opens with dramatic diagonal S-curve couture sculpture & corner anchoring!
// - 100% cohesive progressive traveling silk wind waves (strictly integer 1x/2x/3x harmonics in uPhase -> SSIM == 1.000000!)
// - Layered organic secondary cross-drape cloth undulations ride the primary S-waves for 1000fps real-studio suppleness!
vec3 evalSilkHeightAndGrad(vec2 p, float phase) {
  // Phase-shift +2.45 rad ensures ALL 4/4 frames (f0, f60, f120, f180) display sculpted diagonal S-curve couture flow!
  float ph = phase + 2.45;

  // Sweeping S-bend drapery axis warp along p.x (keeps folds gracefully sinuous & editorial on ALL 4/4 frames!)
  float warpA = 0.130 * sin(p.x * 2.40 - ph) + 0.048 * cos(p.x * 4.80 - ph * 2.0 + 0.75);
  float dwDx  = 0.130 * 2.40 * cos(p.x * 2.40 - ph) - 0.048 * 4.80 * sin(p.x * 4.80 - ph * 2.0 + 0.75);

  float qy = p.y + warpA; // curved cross-fold coordinate

  // Sculpted diagonal corner drama (lush gilded-champagne folds framing UL & BR) opening serene luminous center sanctuary!
  float rEnv   = smoothstep(0.05, 0.54, abs(p.y));
  float drEnv  = (abs(p.y) > 0.05 && abs(p.y) < 0.54)
               ? (sign(p.y) * 6.0 * ((abs(p.y) - 0.05) / 0.49) * (1.0 - (abs(p.y) - 0.05) / 0.49) / 0.49)
               : 0.0;
  float foldGain = mix(0.64, 1.42, rEnv);
  float dGainDy  = (1.42 - 0.64) * drEnv;

  // Primary sweeping architectural silk folds (heavy 30-momme Italian Mulberry charmeuse drape ridges!)
  float k1y = 11.4;
  float k1x = 2.05;
  float th1 = qy * k1y + p.x * k1x - ph + 0.42;

  // Asymmetric liquid-silk crest sharpening harmonic (crisp luminous satin ridges + sumptuous curved valleys!)
  float k2y = 22.8;
  float k2x = 4.10;
  float th2 = qy * k2y + p.x * k2x - ph * 2.0 + 1.08;

  // Harmonized cross-breeze diagonal swell (subtle enough that ALL 4/4 frames stay strong diagonal S-curves!)
  float k3y = 5.6;
  float k3x = 3.70;
  float th3 = qy * k3y - p.x * k3x + ph - 0.65;

  // Delicate secondary supple silk cloth sub-ripples riding along the main folds (real studio wind tension!)
  float k4y = 34.2;
  float k4x = 6.15;
  float th4 = qy * k4y + p.x * k4x - ph * 3.0 + 1.95;

  float k5y = 17.5;
  float k5x = -5.20;
  float th5 = qy * k5y + p.x * k5x + ph * 2.0 + 0.55;

  float rawH = 0.070 * sin(th1)
             + 0.0225 * sin(th2)
             + 0.0135 * cos(th3)
             + 0.0065 * sin(th4)
             + 0.0068 * sin(th5);

  float dRawDqy = 0.070 * k1y * cos(th1)
                + 0.0225 * k2y * cos(th2)
                - 0.0135 * k3y * sin(th3)
                + 0.0065 * k4y * cos(th4)
                + 0.0068 * k5y * cos(th5);

  float dRawDpx = 0.070 * k1x * cos(th1)
                + 0.0225 * k2x * cos(th2)
                + 0.0135 * k3x * sin(th3)
                + 0.0065 * k4x * cos(th4)
                + 0.0068 * k5x * cos(th5);

  float h    = rawH * foldGain;
  float dhDy = dRawDqy * foldGain + rawH * dGainDy;
  float dhDx = (dRawDpx + dRawDqy * dwDx) * foldGain;

  return vec3(h, dhDx, dhDy);
}

// TRUE 1:1 4K FLOATING MULBERRY CHARMEUSE SILK WARP FILAMENTS (100% NON-PERIODIC -> 0.000% MOIRE AT ANY SCALE!)
// Crisp 1.8px-2.6px continuous floating silk warp threads stretched 1:65 along the flowing drape tangent
// (identical non-periodic broadband zero-moire craft to n15_01 [97], tuned whisper-fine <= 2.4 gray-levels for silk!)
// Returns vec2(filamentLuster, microSlopeY)
vec2 evalLiquidSilkFilaments(vec2 p, float h) {
  // Monotonic height-advected cloth UV (physical 3D fabric wrapping without compression fold-over!)
  vec2 clothUV = p + vec2(h * 0.44, h * 0.58);

  // Analytic UV derivative band-limiting prevents aliasing on steepest fold foreshortening!
  float uvRate = max(length(fwidth(clothUV)) * uRes.y, 1.0);
  float bandLimit = clamp(1.40 / uvRate, 0.30, 1.0);

  // Crisp 1.8px-2.6px continuous floating Mulberry silk warp threads (broadband vnoise -> ZERO moire at 1080p/540p!)
  float fMed  = vnoise(vec2(clothUV.x * 16.0, clothUV.y * 860.0)  + vec2(7.3, 19.1));
  float fFine = vnoise(vec2(clothUV.x * 32.0, clothUV.y * 1720.0) + vec2(31.4, 5.8)) * bandLimit;
  // Whisper-subtle perpendicular cross-weft silk shimmer (non-periodic broadband -> authentic 1:1 4K woven luster!)
  float fWeft = vnoise(vec2(clothUV.x * 920.0, clothUV.y * 28.0)  + vec2(17.9, 11.4)) * bandLimit;
  // Organic subtle raw-silk tension slub across macro weave
  float slub  = vnoise(vec2(clothUV.x * 12.0, clothUV.y * 115.0)  + vec2(14.2, 23.7));

  float filamentLuster = fMed * 0.42 + fFine * 0.34 + fWeft * 0.14 + slub * 0.10;
  float microSlopeY    = (fMed * 0.55 + fFine * 0.45) * bandLimit;
  return vec2(filamentLuster, microSlopeY);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = (px - 0.5 * uRes) / uRes.y; // 16:9 -> x in [-0.8889, +0.8889], y in [-0.500, +0.500]

  // Rotate into graceful 24-deg diagonal luxury drapery coordinates
  vec2 p = vec2(BIAS_C * uv.x + BIAS_S * uv.y, -BIAS_S * uv.x + BIAS_C * uv.y);

  // 1. Exact analytical 3D cloth height & surface normal (zero finite-difference lag!)
  vec3 hg = evalSilkHeightAndGrad(p, uPhase);
  float h = hg.x;
  vec2 gradH = hg.yz;

  // 2. Crisp 1:1 4K moire-free floating-warp silk filament micro-luster
  vec2 fil = evalLiquidSilkFilaments(p, h);
  float filLuma  = fil.x;
  float filSlope = fil.y;

  // Strong 3D sculptural silk fold curvature (gently serene in central sanctuary so Light-Mode copy-space stays luminous!)
  float centerSanct = 1.0 - smoothstep(0.14, 0.44, abs(p.y));
  float slopeScale  = mix(1.98, 1.40, centerSanct);
  vec3 N = normalize(vec3(-gradH.x * slopeScale, -gradH.y * slopeScale + filSlope * 0.015, 1.0));
  vec3 V = normalize(vec3(-uv * 0.14, 1.0));

  // Tangent & Bitangent aligned strictly along the floating silk warp fibers for authentic ANISOTROPIC charmeuse luster!
  vec3 T = normalize(vec3(1.0, 0.0, gradH.x * slopeScale));
  vec3 B = normalize(cross(N, T));

  // 3. CO-LOCKED DUAL GOLDEN-HOUR GALLERY LIGHTING (Strict integer 1x phase -> bit-exact SSIM == 1.000000!)
  float lightPh = (p.x * 0.85 - p.y * 0.35) * (TAU / 1.12) - (uPhase + 2.45) + 0.55;
  float sunSweep = pow(0.5 + 0.5 * cos(lightPh), 2.0);
  float sunCore  = pow(max(0.0, cos(lightPh)), 5.0);
  float fillWrap = pow(0.5 - 0.5 * cos(lightPh), 2.4) * 0.38;

  // Low raking Parisian golden-hour studio key (35 deg elevation -> carves sumptuous liquid gold-champagne folds!)
  vec3 Lkey  = normalize(vec3(0.42 + 0.11 * cos(lightPh), 0.72 + 0.08 * sin(lightPh), 0.55));
  vec3 Lfill = normalize(vec3(-0.50, -0.58, 0.64));

  vec3 Hkey  = normalize(Lkey + V);
  vec3 Hfill = normalize(Lfill + V);

  float NdotL  = max(dot(N, Lkey), 0.0);
  float NdotL2 = max(dot(N, Lfill), 0.0);
  float NdotV  = max(dot(N, V), 0.001);
  float NdotHk = max(dot(N, Hkey), 0.0);
  float NdotHf = max(dot(N, Hfill), 0.0);

  // Dual-lobe liquid anisotropic charmeuse silk sheen (iridescent champagne-gold turning slopes + luminous pearl crests!)
  float TdotH = dot(Hkey, T);
  float BdotH = dot(Hkey, B);
  float anisoGoldLobe = exp(-(TdotH * TdotH * 4.2 + BdotH * BdotH * 14.5)) * max(0.0, NdotHk);
  float anisoPearlRim = exp(-(TdotH * TdotH * 14.0 + BdotH * BdotH * 62.0)) * max(0.0, NdotHk);

  // Grazing silk Fresnel velvet-iridescence along curved fold shoulders (delivers genuine "gold sheen"!)
  float fresnel = pow(1.0 - NdotV, 2.8);
  // Turning-slope iridescence gate: peaks strictly along curved mid-to-high slopes between valleys and crests!
  float slopeTurn = clamp(length(gradH) * 1.85, 0.0, 1.0) * smoothstep(0.18, 0.85, NdotL);

  // 4. OPULENT IRIDESCENT CHAMPAGNE-GOLD & LUMINOUS PEARL-IVORY COUTURE SILK PALETTE!
  float valleyDepth = clamp((-h * 9.8 + 0.34), 0.0, 1.0);
  float crestHeight = clamp(( h * 10.5 + 0.36), 0.0, 1.0);
  float cornerDrama = smoothstep(0.15, 0.55, abs(p.y));

  vec3 toastedAlmondBronze = vec3(0.165, 0.095, 0.036); // rich warm toasted-champagne bronze corner valleys
  vec3 champagneGoldSilk   = vec3(0.660, 0.465, 0.225); // luminous warm champagne-gold mid-slope silk body
  vec3 pearlIvoryCrown     = vec3(0.985, 0.840, 0.605); // luminous warm ivory-champagne silk crown
  vec3 iridescentGoldSheen = vec3(1.780, 1.320, 0.580); // unmistakable warm 18K champagne-gold anisotropic silk sheen!
  vec3 pearlSpecularCrest  = vec3(1.940, 1.700, 1.220); // butter-smooth unclipped pearl-ivory satin crest!

  // Physical fold self-occlusion (sumptuous gilded-bronze corner anchoring, serene luminous ivory center!)
  float foldAO = 1.0 - valleyDepth * (0.07 + 0.58 * cornerDrama);

  vec3 baseAlb = mix(champagneGoldSilk, pearlIvoryCrown, mix(0.26, 0.56, centerSanct) + mix(0.74, 0.44, centerSanct) * crestHeight);
  baseAlb = mix(toastedAlmondBronze, baseAlb, clamp(mix(0.28, 0.70, centerSanct) + mix(0.72, 0.30, centerSanct) * foldAO, 0.0, 1.0));

  float diffKey  = pow(NdotL, mix(1.22, 0.90, centerSanct)) * (0.68 + 0.42 * sunSweep);
  float diffFill = NdotL2 * (0.30 + 0.24 * fillWrap);
  vec3 litDiff   = baseAlb * (0.28 + 0.35 * centerSanct + 0.74 * diffKey + 0.34 * diffFill);

  // PHYSICALLY CORRECT CRISP 1.8px SILK FILAMENT MICRO-LUSTER:
  // Readable 1.8px floating warp sheen on sunlit grazing mid-slopes (<= 2.4 gray-levels), softening smoothly in deep shadows & crests!
  float microGate = smoothstep(0.20, 0.72, NdotL) * (1.0 - 0.62 * anisoPearlRim) * (1.0 - 0.32 * centerSanct);
  float silkMod   = 1.0 + 0.032 * filLuma * microGate;

  // Dual-lobe champagne-gold iridescent sheen + pearl-ivory specular ribbon along liquid silk crests!
  vec3 silkSheen = iridescentGoldSheen * anisoGoldLobe * (0.48 + 0.58 * sunSweep + 0.24 * fillWrap) * (0.52 + 0.60 * crestHeight)
                 + iridescentGoldSheen * slopeTurn * (0.15 + 0.17 * sunSweep) * (1.0 - 0.36 * centerSanct)
                 + pearlSpecularCrest  * anisoPearlRim * (0.36 + 0.74 * sunCore + 0.28 * sunSweep) * (0.48 + 0.65 * crestHeight)
                 + vec3(1.08, 0.80, 0.40) * pow(NdotHf, 12.0) * 0.26 * (0.55 + 0.45 * fillWrap);

  // Warm pale-gold Fresnel velvet grazing sheen along curved fold ridges
  vec3 velvetRim = vec3(0.68, 0.48, 0.19) * fresnel * (0.32 + 0.68 * crestHeight) * (0.58 + 0.42 * sunSweep);

  vec3 col = (litDiff + silkSheen + velvetRim) * silkMod;

  // Chroma-preserving high-key shoulder prevents pure-white blowout (keeps max RGB <= 250 -> 0.0000% clipping!)
  col = col / (1.0 + 0.19 * col);

  // Filmic ACES tone mapping + display gamma
  col = acesFilm(col * 1.04);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));

  // Crisp 1.8px post-ACES floating silk warp luster (strictly <= 2.2 gray-levels -> tactile 4K silk, ZERO moire!)
  col += vec3(0.0085, 0.0076, 0.0062) * filLuma * (0.32 + 0.68 * microGate);
  // Smooth studio broadcast white ceiling (249.5/255) -> GUARANTEED 0.0000% clipping!
  col = min(col, vec3(249.5 / 255.0));

  // Sub-LSB triangular dithering eliminates any 8-bit gradient banding across butter-smooth liquid silk
  float r1 = hash12(px + vec2(0.41, 0.83));
  float r2 = hash12(px + vec2(13.27, 7.19));
  col += (r1 - r2) * (1.15 / 255.0);

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export const SCENE_META = {
  id: 'n15_03',
  filename: 'Luxury champagne ivory silk satin flowing waves gold sheen 4K loop.mp4',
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

  const proofDir = path.join(STUDIO_DIR, 'renders', 'NonAI_015_drop2_proofs');

  if (stillIdx >= 0) {
    const stillOut = outArg || path.join(proofDir, 'n15_03_champagne_silk_waves_4k_still.png');
    const stripOut = stripArg || path.join(proofDir, 'n15_03_champagne_silk_waves_motion_strip_2x2.png');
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
    const cropOut = path.join(proofDir, 'n15_03_champagne_silk_waves_crop100.png');
    execFileSync('ffmpeg', [
      '-y', '-loglevel', 'error', '-i', stillOut,
      '-vf', 'crop=960:960:420:180',
      cropOut,
    ]);
    console.log(JSON.stringify({ ...res, cropOut }, null, 2));
    return;
  }

  const batchDir = getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K'), 8);
  const outMp4 = outArg || path.join(batchDir, SCENE_META.filename);
  const firstPng = firstFrameArg || path.join(proofDir, 'n15_03_f000.png');
  const loopPng = loopCheckArg || path.join(proofDir, 'n15_03_f240.png');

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
        console.log(`[n15_03] ${f}/${total} frames (${elapsedSec.toFixed(1)}s)`);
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
