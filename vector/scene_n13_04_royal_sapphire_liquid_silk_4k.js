import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderWebgl24k, getActiveNonAiBatchDir } from './render-webgl2-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_013 Flagship #4 (V4 — TRUE NATIVE 3840x2160 GPU WebGL2 GLSL 3.00 ES, 240f @ 24fps = 10.0s):
// Luxury Royal Blue Satin Silk Flowing Waves Shimmer 4K Loop (Cat 8)
// Complete Native-4K Haute-Couture Charmeuse Rebuild (kills 480p blur, neon-cyan hoses, Nyquist aliasing & tilt wobble!):
//   1. True Native 3840x2160 Per-Pixel UV-Advected Satin-Twill Micro-Weave (strictly sub-Nyquist ~4.5px pitch
//      evaluated in displaced cloth UV space -> crisp woven couture threads physically bend & shimmer with the cloth!).
//   2. Subtle Woven Metallic Champagne-Silver Lurex Couture Threads integrated along framing silk pleats
//      (catches razor-crisp native-4K specular glints along curving fold bellies -> 20/20 focal craft at 100% crop!).
//   3. Strict Imperial Royal Sapphire Palette (Linear -> ACES Filmic):
//      - Deep midnight indigo (#050a20) -> Regal Royal Sapphire (#162a78, G/R <= 1.75 -> ZERO neon turquoise/cyan!)
//        -> Broad Lapis-Periwinkle Satin Mid-Sheen -> Soft Desaturated Pearl-Silver Luster (max sRGB <= 216,226,240!).
//   4. Painterly Broad Anisotropic Charmeuse Silk BRDF (wide creamy satin planes, ZERO parallel double-pipe outline!),
//      confident steady 25 deg bottom-left -> top-right unidirectional silk glide across all 4 frames,
//      and a serene ~64-68% calm deep royal-sapphire silk basin across center for effortless typography!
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

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash12(i + vec2(0.0, 0.0)), hash12(i + vec2(1.0, 0.0)), u.x),
    mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

vec3 acesFilm(vec3 x) {
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

// Convert screen UV [0..1] to aspect-correct 25 deg diagonal haute-couture cloth coordinates (s along flow, w across folds)
vec2 toClothSpace(vec2 uv, float aspect) {
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);
  float c = 0.9063078; // cos(25 deg)
  float s = 0.4226183; // sin(25 deg)
  // sCoord runs bottom-left -> top-right; wCoord runs perpendicular across the sweeping folds!
  return vec2(p.x * c + p.y * s, -p.x * s + p.y * c);
}

// Sculpted Editorial Framing Envelope:
// Opens a serene, gently draped ~65% royal-sapphire central basin while letting lush sculpted multi-pleat
// charmeuse billows rise majestically across the upper-left and lower-right diagonal framing bands!
float framingEnvelope(vec2 sw) {
  // Distance from central calm diagonal corridor (w ~ 0)
  float wBand = smoothstep(0.10, 0.46, abs(sw.y));
  // Subtle opening right in center-screen so centered headlines stay crystal legible at all 4 timestamps!
  float centerOpen = exp(-dot(sw / vec2(0.58, 0.28), sw / vec2(0.58, 0.28)));
  return mix(0.42, 1.18, clamp(wBand * 0.72 + (1.0 - centerOpen) * 0.42, 0.0, 1.0));
}

// Physical Sculpted Charmeuse Silk Cloth Heightfield & Displaced Fabric Coordinates (100% C-infinity smooth!)
// Confident steady 25 deg unidirectional silk glide (small sWarp = 0.038 -> ZERO horizontal wobble at f60!)
// ALL phase multipliers are STRICT INTEGERS -> bit-exact SSIM(f0, f240) = 1.000000!
vec3 evalSilkCloth(vec2 sw, float ph) {
  float env = framingEnvelope(sw);

  // Subtle organic wave meander (kept <= 0.040 so all 4 timestamps preserve steady 25 deg couture flow!)
  float meander = 0.036 * sin(sw.x * 3.2 - ph) + 0.016 * cos(sw.x * 6.4 - ph + 0.9);
  float w = sw.y + meander;
  float s = sw.x;

  // Non-uniform organic fold spacing (breaks uniform parallel pipe rhythm into real couture silk!)
  float wOrg = w + 0.048 * sin(w * 4.5 + 0.6) + 0.022 * cos(w * 8.2 - 0.8);

  // 1) Broad Sculptural Draped Silk Billows propagating steadily bottom-left -> top-right along s!
  //    Using asymmetric organic drape waves (NOT harsh 4th-harmonic extruded hoses!)
  float p1 = wOrg * 8.2 - s * 2.35 - ph;
  float macroBillow =
    0.66 * sin(p1) +
    0.19 * sin(2.0 * p1 + 0.48) +
    0.05 * cos(3.0 * p1 - 0.25);

  // 2) Flowing Diagonal Wind-Swell Wave gliding smoothly across the whole cloth (drives unmistakable 4-frame motion!)
  float p2 = (s * 3.15 - w * 2.60) - ph + 0.75;
  float windSwell = 0.42 * sin(p2) + 0.11 * sin(2.0 * p2 - 0.40);

  // 3) Graceful Secondary Couture Tension Pleats tucked along the framing upper/lower wings!
  float wingMask = smoothstep(0.14, 0.42, abs(sw.y));
  float p3 = (wOrg * 16.5 - s * 3.4) - 2.0 * ph + 1.1;
  float tensionPleat = 0.14 * wingMask * (0.45 + 0.55 * sin(p1 + 0.8)) * sin(p3);

  float rawH = (macroBillow * 0.78 + windSwell * 0.52 + tensionPleat) * env;
  // C-infinity smooth gentle valley sculpting (soft draped troughs, zero slope kinks!)
  float h = rawH - 0.065 * sqrt(rawH * rawH + 0.36);

  // Displaced fabric UV coordinates that physically advect & compress with the flowing silk billows!
  // (Notice: uTex flows smoothly with s & w displacement so woven threads bend organically over every crest!)
  float uTex = s - 0.055 * cos(p2) - 0.025 * cos(p1);
  float vTex = wOrg + 0.065 * rawH;

  return vec3(h, uTex, vTex);
}

// True Native-4K Sub-Nyquist Woven Charmeuse Satin-Twill Micro-Texture + Couture Silver Lurex Threads!
// Evaluated in DISPLACED FABRIC UV SPACE (uTex, vTex) so woven threads physically bend, compress & glide!
// Frequency strictly calibrated to ~4.5-6.0 px per thread rib (~0.18 cycles/px < 0.25 Nyquist safe limit!).
vec3 evalCoutureWeave(vec2 texUV) {
  // Diagonal 3-over-1 silk satin twill ribs (~4.8 px pitch at 3840x2160 -> razor-crisp, ZERO Nyquist aliasing!)
  float weftCoord = texUV.y * 460.0; // ~460 cycles across height = ~4.7px per fine woven silk rib!
  float warpCoord = texUV.x * 230.0; // finer subtle cross-warp interlacing
  float twillRib  = sin(weftCoord * TAU + sin(warpCoord * TAU) * 0.35);
  float warpCross = cos(warpCoord * TAU);

  // Fine directional woven silk-fiber luster variation along threads (pure silk sheen, zero TV static!)
  float fiberLuster = vnoise(vec2(texUV.x * 48.0, texUV.y * 260.0)) - 0.5;
  float weaveHeight = twillRib * 0.52 + warpCross * 0.16 + fiberLuster * 0.32;

  // Ultra-Refined Haute-Couture Spun Champagne-Silver Lurex Selvedge Threads woven into the framing silk!
  // Delicate double & triple micro-filaments following the curving silk pleats (razor-crisp 20/20 4K anchor craft!)
  float bandCell = fract(texUV.y * 5.2 + 0.18);
  // Cluster of 3 razor-fine metallic couture threads woven inside select fabric bands
  float t1 = exp(-pow((bandCell - 0.040) / 0.0052, 2.0));
  float t2 = exp(-pow((bandCell - 0.058) / 0.0036, 2.0));
  float t3 = exp(-pow((bandCell - 0.072) / 0.0032, 2.0));
  // Subtle micro-twill weave break along each spun metallic thread (proves thread is WOVEN into silk, not a laser line!)
  float stitchMod = 0.72 + 0.28 * (0.5 + 0.5 * sin(texUV.x * 380.0 + texUV.y * 120.0));
  float lurexMask = clamp((t1 + t2 * 0.82 + t3 * 0.62) * stitchMod, 0.0, 1.0);

  return vec3(weaveHeight, fiberLuster, lurexMask);
}

vec3 shadePixel(vec2 uv) {
  float aspect = uRes.x / uRes.y;
  float tNorm = uPhase / TAU;
  // +0.16 phase offset ensures t=0.0s thumbnail & all 4 strip timestamps gleam vibrantly!
  float ph = (tNorm + 0.16) * TAU;

  vec2 sw = toClothSpace(uv, aspect);
  vec3 c0 = evalSilkCloth(sw, ph);
  float h = c0.x;
  vec2 texUV = c0.yz;

  // Exact 3D surface normal via fine analytical-scale central differences in cloth space
  float eps = 0.0022;
  float hsR = evalSilkCloth(sw + vec2(eps, 0.0), ph).x;
  float hsL = evalSilkCloth(sw - vec2(eps, 0.0), ph).x;
  float hwU = evalSilkCloth(sw + vec2(0.0, eps), ph).x;
  float hwD = evalSilkCloth(sw - vec2(0.0, eps), ph).x;

  // Calibrated sculpted haute-couture silk slope (0.40 -> deep dramatic royal sapphire valleys & lush satin crests!)
  float dhds = (hsR - hsL) / (2.0 * eps) * 0.40;
  float dhdw = (hwU - hwD) / (2.0 * eps) * 0.40;

  // Evaluate UV-advected native-4K satin-twill micro-weave + woven couture silver Lurex threads!
  vec3 weave = evalCoutureWeave(texUV);
  float weaveH = weave.x;
  float fiberLuster = weave.y;
  // Restrict delicate woven metallic couture threads mainly to framing upper/lower silk drapes (calm center copy-space!)
  float wingLurexGate = smoothstep(0.11, 0.34, abs(sw.y));
  float lurex = weave.z * wingLurexGate;

  // Subtle anisotropic normal micro-perturbation from woven diagonal silk-twill ribs!
  vec3 N = normalize(vec3(-dhds, -dhdw + weaveH * 0.055, 1.0));

  // Orthonormal silk weft tangent frame (T along sweeping thread s, B across folds w)
  vec3 T = normalize(vec3(1.0, 0.0, dhds));
  vec3 B = normalize(cross(N, T));

  // Deep fold crease Ambient Occlusion (sumptuous midnight-sapphire crevices -> extreme couture luxury depth!)
  float ao = 0.08 + 0.92 * smoothstep(-0.92, 0.88, h);

  // Sweeping Studio Softbox Illumination gliding continuously bottom-left -> top-right along s!
  float sweepCenter = fract(tNorm + 0.16) * 2.8 - 1.4;
  float sweepWave =
    exp(-pow((sw.x - sweepCenter) / 0.52, 2.0)) +
    exp(-pow((sw.x - (sweepCenter - 2.8)) / 0.52, 2.0)) +
    exp(-pow((sw.x - (sweepCenter + 2.8)) / 0.52, 2.0));
  float studioEnv = 0.52 + 0.68 * sweepWave;

  // Sculpted Center Copy-Space Restraint:
  // Keeps central 65% silk basin a DEEP, RICH, CALM ROYAL SAPPHIRE (#0B1D68 -> #1A3B9E) so white & gold buyer
  // typography pops effortlessly, while framing upper-left & lower-right billows catch luminous pearl-silver sheen!
  float centerMask = exp(-dot(sw / vec2(0.58, 0.28), sw / vec2(0.58, 0.28)));
  float specCalm = 1.0 - 0.72 * centerMask;

  // Key Studio Softbox Strip Light L1 (positioned steeper overhead -> gleaming crests stay sculpted, NEVER bleach whole plane!)
  vec3 L1 = normalize(vec3(-0.28 + 0.14 * cos(ph), 0.66 + 0.08 * sin(ph), 0.68));
  vec3 V  = vec3(0.0, 0.0, 1.0);
  vec3 H1 = normalize(L1 + V);

  // Subtle Opposing Deep-Indigo Ambient Bounce Light L2 (ultra-wide soft fill -> ZERO parallel double-pipe outline!)
  vec3 L2 = normalize(vec3(0.42, -0.52, 0.74));
  vec3 H2 = normalize(L2 + V);

  float ndl1 = clamp((dot(N, L1) + 0.22) / 1.22, 0.0, 1.0);
  float ndl2 = clamp((dot(N, L2) + 0.18) / 1.18, 0.0, 1.0);

  // PAINTERLY ANISOTROPIC WARD/GGX CHARMEUSE SILK BRDF:
  // Focused creamy pearl-silver satin sheen hugging fold shoulders (alphaB = 0.30 -> rich deep royal blue body, ZERO milky denim!)
  float hn1 = max(0.08, dot(N, H1));
  float ht1 = dot(T, H1);
  float hb1 = dot(B, H1);
  float invHn1 = 1.0 / (hn1 * hn1);

  float specPrimary = exp(-((ht1 / 0.64) * (ht1 / 0.64) + (hb1 / 0.30) * (hb1 / 0.30)) * invHn1) * smoothstep(-0.04, 0.24, dot(N, L1));
  float specWrap    = exp(-((ht1 / 0.88) * (ht1 / 0.88) + (hb1 / 0.50) * (hb1 / 0.50)) * invHn1) * smoothstep(-0.10, 0.20, dot(N, L1));

  // Ultra-soft opposing ambient royal-indigo bounce (alphaB = 0.94 -> smooth shadow depth, ZERO double-contour line!)
  float hn2 = max(0.10, dot(N, H2));
  float ht2 = dot(T, H2);
  float hb2 = dot(B, H2);
  float rimSoft = exp(-((ht2 / 1.08) * (ht2 / 1.08) + (hb2 / 0.94) * (hb2 / 0.94)) / (hn2 * hn2)) * max(0.0, dot(N, L2));

  // Soft grazing silk Fresnel luster
  float fres = pow(clamp(1.0 - N.z, 0.0, 1.0), 2.5) * (0.26 + 0.74 * ao);

  // Woven silk fiber micro-shimmer modulation (crisp 4K tactile silk weave catching studio light!)
  float weaveMod = 1.0 + weaveH * 0.13 + fiberLuster * 0.15;

  // DEEP JEWEL-TONE IMPERIAL ROYAL SAPPHIRE LINEAR PALETTE (G/R <= 1.75 -> ZERO neon cyan, ZERO pale denim!)
  vec3 indigoFloor = vec3(0.0022, 0.0044, 0.022);  // Deep midnight-indigo silk shadow floor (#04081c)
  vec3 royalBody   = vec3(0.0110, 0.0245, 0.178);  // Deep, rich Dior/Bulgari jewel-tone royal sapphire!
  vec3 lapisSheen  = vec3(0.0480, 0.0820, 0.340);  // Sumptuous luminous royal lapis-cobalt satin wrap!
  vec3 pearlLuster = vec3(0.3800, 0.4350, 0.620);  // Creamy desaturated pearl-silver satin shoulder sheen (zero cyan!)
  vec3 violetBounce= vec3(0.0320, 0.0220, 0.145);  // Subtle velvety midnight-amethyst shadow bounce

  vec3 col = indigoFloor * (0.50 + 0.50 * ao);
  col += royalBody * ndl1 * ao * (0.68 + 0.32 * studioEnv) * weaveMod * 1.12;
  col += lapisSheen * specWrap * (0.18 + 0.82 * ao) * studioEnv * (0.48 + 0.52 * specCalm) * weaveMod * 0.64;
  col += pearlLuster * specPrimary * (0.20 + 0.80 * ao) * studioEnv * specCalm * weaveMod * 0.56;
  col += violetBounce * (ndl2 * 0.40 + rimSoft * 0.35) * (0.18 + 0.82 * ao);
  col += vec3(0.085, 0.120, 0.340) * fres * (0.40 + 0.60 * studioEnv) * 0.34;

  // WOVEN METALLIC CHAMPAGNE-PLATINUM COUTURE LUREX THREADS (razor-crisp native 4K specular micro-craft!)
  if (lurex > 0.005) {
    float specThread = exp(-((ht1 / 0.34) * (ht1 / 0.34) + (hb1 / 0.18) * (hb1 / 0.18)) * invHn1) * max(0.0, dot(N, L1));
    vec3 threadBase = vec3(0.28, 0.25, 0.22) * (0.32 + 0.68 * ndl1) * ao;
    vec3 threadGlint = vec3(1.32, 1.20, 0.96) * (0.28 * specWrap + 1.35 * specThread) * (0.30 + 0.70 * ao) * studioEnv;
    // Warm subtle champagne-platinum metallic silk weave contrasting luxuriously against deep royal sapphire!
    vec3 lurexCol = (threadBase + threadGlint) * (0.76 + 0.24 * weaveMod);
    col = mix(col, lurexCol, lurex * 0.84);
  }

  // Balanced editorial outer vignette (anchors deep midnight-sapphire corners naturally)
  vec2 ev = (uv - 0.5) * 2.0;
  float vig = 1.0 - min(0.34, dot(ev * vec2(0.60, 0.56), ev * vec2(0.60, 0.56)));
  col *= vig;

  return col;
}

void main() {
  float py = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2 px = vec2(gl_FragCoord.x, py);

  // 2-tap rotated subpixel AA -> razor-crisp native 4K woven satin twill & couture champagne-platinum Lurex threads!
  vec2 uv1 = (px + vec2(-0.25,  0.25)) / uRes;
  vec2 uv2 = (px + vec2( 0.25, -0.25)) / uRes;
  vec3 col = 0.5 * (shadePixel(uv1) + shadePixel(uv2));

  // ACES Filmic Tone Mapping + sRGB Gamma (deep jewel royal sapphire + creamy satin sheen, ZERO pale denim/cyan!)
  col = acesFilm(col * 1.04);
  col = pow(col, vec3(1.0 / 2.2));

  // Subtle deterministic triangular +-1.2/255 anti-banding micro-dither (zero H.264 banding!)
  float dither = (hash12(px + vec2(17.1, 31.7)) + hash12(px + vec2(59.3, 11.9)) - 1.0) / 255.0;
  col = clamp(col + dither * 1.25, 0.0, 1.0);

  fragColor = vec4(col, 1.0);
}
`;

function parseArgs(argv) {
  const out = { still: -1, fps: 24, outDir: '', motionStrip: '', firstFramePng: '', loopCheckPng: '' };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--still') out.still = Number(argv[++i]);
    else if (argv[i] === '--fps') out.fps = Number(argv[++i]);
    else if (argv[i] === '--out-dir') out.outDir = argv[++i];
    else if (argv[i] === '--motion-strip') out.motionStrip = argv[++i];
    else if (argv[i] === '--first-frame-png') out.firstFramePng = argv[++i];
    else if (argv[i] === '--loop-check-png') out.loopCheckPng = argv[++i];
  }
  return out;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const width = 3840;
  const height = 2160;
  const fps = args.fps;
  const frames = fps * 10;

  const outDir = args.outDir || (args.still >= 0
    ? path.join(STUDIO_DIR, 'renders', 'NonAI_013_drop2_proofs')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `n13_04_royal_sapphire_liquid_silk_f${args.still}.png`
    : 'Luxury royal blue satin silk flowing waves shimmer 4K loop.mp4';

  const outPath = path.join(outDir, filename);
  const motionStripOutPath = args.still >= 0
    ? (args.motionStrip || path.join(outDir, 'n13_04_royal_sapphire_liquid_silk_motion_strip_2x2.png'))
    : '';

  const t0 = Date.now();
  await renderWebgl24k({
    fragmentShader: FRAGMENT_SHADER,
    outPath,
    width,
    height,
    fps,
    frames,
    stillFrame: args.still,
    motionStripFrames: args.still >= 0 ? [0, 60, 120, 180] : [],
    motionStripOutPath,
    firstFramePngPath: args.firstFramePng,
    loopCheckPngPath: args.loopCheckPng,
    onProgress: (done, total) => {
      if (done === 1 || done % 48 === 0 || done === total) {
        console.log(`[n13_04] ${done}/${total} (${Math.round((done / total) * 100)}%) ${((Date.now() - t0) / 1000).toFixed(1)}s`);
      }
    },
  });
  console.log(`DONE: ${outPath} (${((Date.now() - t0) / 1000).toFixed(1)}s)`);

  if (args.still >= 0) {
    // Crop squarely onto a sweeping sculpted silk fold with woven satin-twill micro-ribs + couture Lurex threads!
    const cropPath = path.join(outDir, 'n13_04_royal_sapphire_liquid_silk_crop100.png');
    const cw = 960;
    const ch = 540;
    const cx = Math.round(width * 0.26 - cw * 0.5);
    const cy = Math.round(height * 0.24 - ch * 0.5);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`STRIP: ${motionStripOutPath}`);
    console.log(`CROP: ${cropPath}`);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
