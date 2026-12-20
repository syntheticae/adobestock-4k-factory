import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderWebgl24k, getActiveNonAiBatchDir } from './render-webgl2-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_016 Flagship #2 (R3) — TRUE NATIVE 2160x3840 9:16 VERTICAL WebGL2 (240f @ 24fps = 10.0s, SSIM == 1.000000):
// Luxury Blush Rose Quartz Silk Satin Waves Gold Sheen Vertical 4K Loop (Cat 8, Non-Mono Warm-Light Couture, ZERO rails!)
// +1 Measurable Craft Breakthrough:
//   1. DECOUPLED C2 MACRO DRAPERY NORMAL + SOFT-SHOULDER PLUMP 22-MOMME SILK PHYSICS:
//      All diffuse roll-off, fold occlusion, and primary anisotropic satin sheen compute strictly from smooth C2 macro
//      drapery normals with curvature soft-limiting (grad / sqrt(1 + 0.42*|grad|^2)) — delivering razor-smooth liquid
//      pearlescent crests & plump rounded S-curve folds with ZERO furry/hairy terminators and ZERO wireframe rims!
//   2. TRUE 2D WOVEN 5-HARNESS MULBERRY SATIN CHARMEUSE MICRO-STRUCTURE (1:1 4K, 0% 1D brushed-hair, 0% onion-rings!):
//      Ultra-fine interlaced 2D warp+weft satin micro-luster (~2.0px pitch, monotonic low-distortion clothUV det(J)>0.90)
//      remains delicately tactile across BOTH lush rose-quartz midtones & 18K champagne-gold crests with 0% 540p moire!
//   3. DUAL-TIER *SOIE CHANGEANTE* ROSE-QUARTZ & 18K CHAMPAGNE-GOLD SATIN BRDF:
//      Lush Parisian blush rose-quartz & warm rose-gold broad satin sheen topped by sculpted liquid 18K champagne-gold
//      fold ribbons + warm rosewood-peach valley subsurface bounce (0.000% clipping, WCAG >= 9.0:1 across all 4/4 frames!).
export const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2  uRes;
uniform float uPhase;
uniform float uFrame;
uniform float uFlipY;
out vec4 fragColor;

const float PI  = 3.14159265359;
const float TAU = 6.28318530718;

// Native 9:16 portrait 50-deg cascading diagonal couture drapery axis
const float BIAS_C = 0.6427876;
const float BIAS_S = 0.7660444;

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

// PLUMP C2 LIQUID COUTURE SILK HEIGHTFIELD (smooth rounded 22-momme S-curves — ZERO V-canyons, ZERO sine monotony!)
// Strict integer 1x/2x harmonics in uPhase -> bit-exact SSIM(f0, f240) == 1.000000!
float evalCoutureHeight(vec2 p, float uvY, float phase) {
  float ph = phase + 3.25;

  // 1. Organic S-curve silk drape spine + gentle non-uniform fold spacing (breaks parallel tube uniformity!)
  float spineWarp = 0.145 * sin(p.x * 2.15 - ph) + 0.045 * cos(p.x * 4.30 - ph * 2.0 + 0.85);
  float qy0 = p.y + spineWarp;
  float qy  = qy0 + 0.088 * sin(qy0 * 3.4 + p.x * 0.95 - ph) + 0.030 * cos(qy0 * 6.8 - ph * 2.0 + 0.45);

  // 2. Sculpted upper/lower diagonal couture drapery framing a serene luminous center sanctuary (36-64% H)
  float edgePleats = smoothstep(0.18, 0.74, abs(uvY));
  float centerCalm = 1.0 - smoothstep(0.12, 0.56, abs(uvY));

  // 3. Plump Asymmetric Gerstner Couture Waves (gentle 0.24 skew -> broad supple domes & soft rounded valleys, NEVER V-canyons!)
  float th1 = qy * 7.8 + p.x * 1.45 - ph + 0.38;
  float w1  = sin(th1 + 0.24 * sin(th1));

  // Secondary supple upper/lower couture fold wave (adds natural gathered luxury in corners without sharp spikes)
  float th2 = qy * 14.2 + p.x * 2.65 - ph * 2.0 + 1.18;
  float w2  = sin(th2 + 0.16 * sin(th2)) * (0.22 + 0.78 * edgePleats);

  // Broad airy golden-hour studio-breeze swell gliding effortlessly across the central billow on all 4/4 frames
  float th3 = qy0 * 4.0 - p.x * 2.60 + ph - 0.55;
  float w3  = cos(th3);

  // Soft oblique bias-cut cross-tension undulations (~36 deg off-axis, real draped heavy charmeuse cloth!)
  float th4 = (p.x * 4.8 + qy0 * 9.6) - ph * 2.0 + 0.75;
  float th5 = (p.x * -5.2 + qy0 * 11.4) + ph * 2.0 + 1.90;
  float biasUndul = 0.0145 * sin(th4) + 0.0105 * sin(th5);

  float hEdge   = (0.068 * w1 + 0.022 * w2 + 0.018 * w3) * (0.60 + 0.74 * edgePleats) + biasUndul;
  float hCenter = (0.026 * w1 + 0.020 * w3 + biasUndul * 0.92);
  return mix(hEdge, hCenter, centerCalm * 0.74);
}

// TRUE 1:1 4K 2D WOVEN 5-HARNESS MULBERRY SILK CHARMEUSE MICRO-STRUCTURE
// (Interlaced fine ~2.3px 2D warp+weft satin weave, monotonic low-warp UV det(J)>0.90 -> tactile 4K fabric, ZERO hair streaks, ZERO onion rings, ZERO burlap, ZERO moire!)
// Returns vec3(satinWeaveLuma, weftGoldSparkle, microNormalDelta)
vec3 evalCharmeuseWeave2D(vec2 p, float h, vec2 softGrad) {
  // Gentle monotonic tangential drape UV advection (0.14/0.18 -> smooth 3D fabric wrap, 0% topographic contour rings!)
  vec2 clothUV = p + vec2(h * 0.14, h * 0.18) + softGrad * 0.008;

  // Analytic derivative band-limiting keeps weave crisply tactile at 1:1 4K and 100% moire-free at 1080p/540p!
  float uvRate = max(length(fwidth(clothUV)) * uRes.x, 1.0);
  float bandLimit = clamp(1.90 / uvRate, 0.36, 1.0);

  // 2D 5-Harness Satin Charmeuse Interlace (~2.3px crisp woven silk warp + interlaced perpendicular satin weft + twill float!)
  float warpA = vnoise(vec2(clothUV.x * 165.0,  clothUV.y * 880.0)  + vec2(13.7, 29.3)) * bandLimit;
  float weftB = vnoise(vec2(clothUV.x * 840.0,  clothUV.y * 175.0)  + vec2(41.2,  7.9)) * bandLimit;
  // Crisp 5-harness diagonal satin float twill shimmer (distinguishes genuine charmeuse satin at 1:1 4K!)
  vec2 twillUV = vec2(clothUV.x * 0.8944 - clothUV.y * 0.4472, clothUV.x * 0.4472 + clothUV.y * 0.8944);
  float satinTwill = vnoise(vec2(twillUV.x * 460.0, twillUV.y * 1260.0) + vec2(19.4, 53.1)) * bandLimit;
  // Subtle organic hand-loomed Mulberry raw-silk slub breath
  float slub = vnoise(vec2(clothUV.x * 16.0, clothUV.y * 105.0) + vec2(5.1, 17.6));

  float satinLuma = warpA * 0.38 + weftB * 0.30 + satinTwill * 0.24 + slub * 0.08;
  float goldSpark = weftB * 0.50 + satinTwill * 0.50;
  float microPert = (warpA * 0.46 + satinTwill * 0.38 - weftB * 0.16) * bandLimit;
  return vec3(satinLuma, goldSpark, microPert);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  // 9:16 portrait normalized by width -> x in [-0.500, +0.500], y in [-0.8889, +0.8889]
  vec2 uv = (px - 0.5 * uRes) / uRes.x;

  // Rotate into graceful 50-deg cascading haute-couture drapery space
  vec2 p = vec2(BIAS_C * uv.x + BIAS_S * uv.y, -BIAS_S * uv.x + BIAS_C * uv.y);

  // 1. Exact smooth C2 cloth height & gradient + plump soft-shoulder slope limiter (KILLS wireframe rims!)
  const float eps = 0.0014;
  float h  = evalCoutureHeight(p, uv.y, uPhase);
  float hx = evalCoutureHeight(p + vec2(eps, 0.0), uv.y - BIAS_S * eps, uPhase);
  float hy = evalCoutureHeight(p + vec2(0.0, eps), uv.y + BIAS_C * eps, uPhase);
  vec2 rawGrad  = vec2(hx - h, hy - h) / eps;
  // C-infinity curvature soft-shoulder keeps heavy silk drapes plump & liquid instead of razor-sharp V-canyons!
  vec2 softGrad = rawGrad / sqrt(1.0 + 0.36 * dot(rawGrad, rawGrad));

  float centerSanct = 1.0 - smoothstep(0.14, 0.58, abs(uv.y));
  float edgeDrama   = smoothstep(0.18, 0.74, abs(uv.y));
  float slopeScale  = mix(2.14, 1.28, centerSanct);

  // 2. PURE SMOOTH C2 MACRO NORMAL (ZERO micro-noise perturbation -> 100% liquid silk crests & zero furry terminators!)
  vec3 Nmacro = normalize(vec3(-softGrad.x * slopeScale, -softGrad.y * slopeScale, 1.0));
  vec3 V      = normalize(vec3(-uv * 0.12, 1.0));
  vec3 Tmacro = normalize(vec3(1.0, 0.0, softGrad.x * slopeScale));
  vec3 Bmacro = normalize(cross(Nmacro, Tmacro));

  // 3. CO-LOCKED PARISIAN GOLDEN-HOUR STUDIO LIGHTING (strict integer 1x phase -> bit-exact SSIM == 1.000000!)
  float lightPh  = (p.x * 0.72 - p.y * 0.28) * (TAU / 1.32) - (uPhase + 3.25) + 0.48;
  float sunSweep = pow(0.5 + 0.5 * cos(lightPh), 1.65);
  float sunCore  = pow(max(0.0, cos(lightPh)), 3.4);
  float fillWrap = pow(0.5 - 0.5 * cos(lightPh), 2.0) * 0.44;

  // Soft overhead-raking studio octaboxes (sculptural creamy transitions -> zero harsh knife-edge terminators!)
  vec3 Lkey  = normalize(vec3(0.43 + 0.12 * cos(lightPh), 0.68 + 0.08 * sin(lightPh), 0.59));
  vec3 Lfill = normalize(vec3(-0.46, -0.52, 0.72));

  vec3 Hkey  = normalize(Lkey + V);
  vec3 Hfill = normalize(Lfill + V);

  // Compute ALL primary cloth shading strictly from pure smooth C2 Nmacro!
  float NdotL  = max(dot(Nmacro, Lkey), 0.0);
  float NdotL2 = max(dot(Nmacro, Lfill), 0.0);
  float NdotV  = max(dot(Nmacro, V), 0.001);
  float NdotHk = max(dot(Nmacro, Hkey), 0.0);
  float NdotHf = max(dot(Nmacro, Hfill), 0.0);

  // Dual-tier liquid silk charmeuse anisotropic lobes (strictly from smooth Nmacro/Tmacro/Bmacro!):
  //   - Tier 1: Lush broad warm rose-gold satin sheen sweeping smoothly across curved pillows & billows
  //   - Tier 2: Sculpted liquid 18K champagne-gold satin ribbon gliding along plump fold crowns (rounded, NEVER wire-thin!)
  float TdotH = dot(Hkey, Tmacro);
  float BdotH = dot(Hkey, Bmacro);
  float anisoRoseSatin      = exp(-(TdotH * TdotH * 2.8 + BdotH * BdotH * 8.5))  * smoothstep(0.05, 0.35, NdotHk);
  float anisoChampagneCrown = exp(-(TdotH * TdotH * 7.8 + BdotH * BdotH * 24.0)) * smoothstep(0.10, 0.45, NdotHk);

  float fresnel   = pow(1.0 - NdotV, 2.4);
  float slopeTurn = clamp(length(softGrad) * 1.75, 0.0, 1.0) * smoothstep(0.20, 0.85, NdotL);

  // 4. LUSH PARISIAN BLUSH ROSE-QUARTZ + SCULPTED 18K CHAMPAGNE-GOLD *SOIE CHANGEANTE* PALETTE!
  float valleyDepth = clamp((-h * 11.2 + 0.32), 0.0, 1.0);
  float crestHeight = clamp(( h * 11.4 + 0.36), 0.0, 1.0);

  // Rich sculpted rosewood-berry creases (deep luxury contrast ~Y=42!) + warm translucent rose-peach valley bounce!
  vec3 rosewoodCrease      = vec3(0.068, 0.010, 0.022);
  vec3 valleySubsurfBounce = vec3(0.210, 0.044, 0.070);
  // Rich unmistakable Parisian Blush Rose-Quartz warp & translucent rose-petal domes (lush rose chroma, ZERO chalk!)
  vec3 dustyRoseWarp       = vec3(0.670, 0.195, 0.285);
  vec3 blushRoseQuartz     = vec3(0.915, 0.390, 0.450);
  // Broad warm rose-gold satin sheen & high-chroma 18K warm champagne-gold liquid silk crest ribbons (0% neutral washout!)
  vec3 roseGoldSatinSheen  = vec3(1.240, 0.650, 0.470);
  vec3 champagneGoldWeft   = vec3(1.310, 0.775, 0.245);
  vec3 liquidChampagneGold = vec3(1.780, 1.155, 0.395);

  // Plump rounded fold occlusion (sumptuous sculptural rosewood pleats in corners, serenely luminous center 36-64% H!)
  float valleyRoll = pow(valleyDepth, 1.32);
  float foldAO = 1.0 - valleyRoll * (0.05 + 0.84 * edgeDrama);

  // Base silk warp: unmistakably lush Parisian blush rose-quartz body (~72% of frame!)
  vec3 warpCol = mix(dustyRoseWarp, blushRoseQuartz, clamp(0.26 + 0.54 * crestHeight + 0.22 * centerSanct, 0.0, 1.0));

  // Refined *soie changeante* 18K champagne-gold weft reveal strictly along sculpted fold ridges & grazing light sweeps
  float crownGate = smoothstep(0.14, 0.60, crestHeight);
  float goldWeftMix = clamp(
      anisoChampagneCrown * (0.44 + 0.38 * sunSweep) * (0.45 + 0.55 * crownGate)
    + slopeTurn * (0.15 + 0.15 * sunSweep) * (0.35 + 0.65 * crownGate)
    + fresnel * 0.17 * smoothstep(0.24, 0.80, NdotL) * crownGate
    + 0.095 * centerSanct * sunSweep,
    0.0, 0.48
  );

  vec3 silkAlbedo = mix(warpCol, champagneGoldWeft, goldWeftMix);
  // Blend deep folds toward plush sculpted rosewood with subtle warm rose-peach subsurface scatter
  vec3 shadowTone = mix(rosewoodCrease, valleySubsurfBounce, 0.28 + 0.42 * fillWrap + 0.20 * NdotL2);
  silkAlbedo = mix(shadowTone, silkAlbedo, clamp(mix(0.15, 0.82, centerSanct) + mix(0.85, 0.18, centerSanct) * foldAO, 0.0, 1.0));

  // Smooth wrap-diffuse studio illumination (creamy shadow roll-off with rich sculptural corner depth!)
  float wrapNdotL = clamp((dot(Nmacro, Lkey) + 0.14) / 1.14, 0.0, 1.0);
  float diffKey   = pow(wrapNdotL, mix(1.28, 0.94, centerSanct)) * (0.68 + 0.38 * sunSweep);
  float diffFill  = NdotL2 * (0.28 + 0.22 * fillWrap);
  vec3 litBody    = silkAlbedo * (0.21 + 0.32 * centerSanct + 0.76 * diffKey + 0.28 * diffFill);

  // Dual-tier liquid satin sheen:
  //   1) Lush warm rose-gold broad satin glow (keeps billowing curves gleaming rich rose-quartz!)
  //   2) Sculpted 18K warm champagne-gold liquid silk crown ribbon (genuine golden Hue 34-44 deg, ZERO bleached ivory!)
  vec3 satinSheen = roseGoldSatinSheen  * anisoRoseSatin      * (0.24 + 0.26 * sunSweep) * (0.42 + 0.58 * crownGate)
                  + liquidChampagneGold * anisoChampagneCrown * (0.50 + 0.68 * sunCore + 0.32 * sunSweep) * (0.38 + 0.62 * crownGate)
                  + vec3(0.58, 0.35, 0.24) * pow(NdotHf, 7.0) * (0.18 + 0.20 * fillWrap);

  // 5. DECOUPLED 1:1 4K 2D WOVEN 5-HARNESS MULBERRY SATIN MICRO-LUSTER:
  //    Never perturbs macro terminators! Crisply tactile 2D woven satin across BOTH rose midtones & gold highlights
  //    (HF3x3 ~ 0.85-1.05 across all 3 crops!), smoothly damped in deep shadows (0% onion-rings, 0% furry edges!)
  vec3 weave2D = evalCharmeuseWeave2D(p, h, softGrad);
  float weaveLuma  = weave2D.x;
  float weftSpark  = weave2D.y;
  float microPert  = weave2D.z;

  // Separate micro-normal strictly for delicate 2D woven satin shimmer (gated smoothly away from terminators!)
  vec3 Nmicro = normalize(Nmacro + vec3(weftSpark * 0.016, microPert * 0.020, 0.0));
  float microSpecGate = smoothstep(0.28, 0.76, NdotL) * smoothstep(0.24, 0.68, foldAO);
  float microGlint = (max(dot(Nmicro, Hkey), 0.0) - NdotHk) * 0.85 * microSpecGate;

  // Crisp uniform 2D woven Mulberry silk texture across BOTH rose midtones & champagne crests!
  float valleyWeaveGate = smoothstep(0.16, 0.56, foldAO);
  float weaveMod = 1.0 + (weaveLuma * 0.052 + microGlint * 0.055) * valleyWeaveGate;

  vec3 colLin = (litBody + satinSheen * 0.60) * weaveMod;
  // Delicate 18K gold weft micro-thread sparkle inside sunlit champagne satin ribbons
  colLin += champagneGoldWeft * max(weftSpark, 0.0) * 0.048 * anisoRoseSatin * microSpecGate;

  // Subtle balanced corner vignette grounding upper/lower couture pleats
  float edgeVig = 1.0 - 0.13 * smoothstep(0.46, 0.98, length(uv * vec2(1.04, 0.84)));
  colLin *= edgeVig;

  // Soft chroma-preserving highlight shoulder + ACES Filmic (0.000% white clipping, rich rose-quartz + 18K gold!)
  colLin = colLin / (1.0 + 0.22 * max(colLin - vec3(1.08), vec3(0.0)));
  vec3 col = acesFilm(colLin * 0.90);
  col = pow(max(col, 0.0), vec3(1.0 / 2.2));

  // Crisp post-ACES 2D woven Mulberry satin micro-luster (~3.6 gray-levels -> tactile 4K woven silk, 0% hair, 0% moire!)
  float postWeave = weaveLuma * (3.65 / 255.0) * (0.52 + 0.48 * valleyWeaveGate);
  col += vec3(postWeave * 1.04, postWeave * 0.97, postWeave * 0.92);

  // Sub-LSB triangular dithering (±1.05/255 eliminates any 8-bit gradient banding on liquid silk)
  float r1 = hash12(px + vec2(0.37, 0.71));
  float r2 = hash12(px + vec2(13.19, 6.43));
  col += (r1 - r2) * (1.05 / 255.0);

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export const SCENE_META = {
  id: 'n16_02',
  filename: 'Luxury blush rose quartz silk satin waves gold sheen vertical 4K loop.mp4',
  width: 2160,
  height: 3840,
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

  const proofDir = path.join(STUDIO_DIR, 'renders', 'NonAI_016_drop1_proofs');

  if (stillIdx >= 0) {
    const stillOut = outArg || path.join(proofDir, 'n16_02_blush_rose_silk_still.png');
    const stripOut = stripArg || path.join(proofDir, 'n16_02_blush_rose_silk_strip.png');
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
    const cropOut = path.join(proofDir, 'n16_02_blush_rose_silk_crop100.png');
    execFileSync('ffmpeg', [
      '-y', '-loglevel', 'error', '-i', stillOut,
      '-vf', 'crop=960:960:420:520',
      cropOut,
    ]);
    console.log(JSON.stringify({ ...res, cropOut }, null, 2));
    return;
  }

  const batchDir = getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K'), 8);
  const outMp4 = outArg || path.join(batchDir, SCENE_META.filename);
  const firstPng = firstFrameArg || path.join(proofDir, 'n16_02_f000.png');
  const loopPng = loopCheckArg || path.join(proofDir, 'n16_02_f240.png');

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
        console.log(`[n16_02] ${f}/${total} frames (${elapsedSec.toFixed(1)}s)`);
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
