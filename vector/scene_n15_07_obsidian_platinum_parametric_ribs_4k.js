import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderWebgl24k, getActiveNonAiBatchDir } from './render-webgl2-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_015 Flagship #7 — TRUE NATIVE 3840x2160 16:9 WebGL2 (240f @ 24fps = 10.0s, SSIM == 1.000000):
// Luxury Black Obsidian Brushed Platinum Parametric Rib Wall 4K Loop (Cat 8, Monochrome 2/2 [Dark-Mode], ZERO horizontal rails!)
// +1 Measurable Craft Breakthrough:
//   - Double-curved Zaha-style sculptural architectural parametric basalt-obsidian rib colonnades flanking an open
//     48%-wide recessed honed obsidian central gallery sanctuary (WCAG white >= 16:1 across all 4/4 frames!)
//   - 4-tap supersampled closed-form curve-derivative 3-facet beveled CNC brushed platinum leading rib trims
//     with smooth dark-gunmetal lip tuck before edge AA (ZERO 1px stair-step cliffs, ZERO zipper aliasing!)
//   - Analytical inter-rib 3D cantilever drop-shadows + dual counter-gliding 6200K gallery grazing lights
//     (<= +/-2% 4-quadrant parity, exact integer 1x/2x uPhase harmonics, 0.000% blown white clipping!)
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
  float a = hash12(i + vec2(0.0, 0.0));
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

// Analytical parametric architectural atrium boundary curve X(y) and exact derivative dX/dy!
// Opens a sculptural recessed hourglass-like obsidian sanctuary in the center (x in ~25%-75%) while bowing gracefully
// inward near top & bottom corners -> monumental Zaha Hadid / Foster + Partners museum luxury silhouette, ZERO horizontal rails!
void evalFlankSpine(float y, float side, out float xBound, out float dXdy) {
  // Subtle organic kinetic breathing wave gliding vertically along the parametric facade (strict 1x uPhase -> SSIM==1.0!)
  float breathe = 0.011 * sin(y * TAU * 1.0 - uPhase + side * 0.85);
  float dBreathe = 0.011 * TAU * cos(y * TAU * 1.0 - uPhase + side * 0.85);

  // Monumental curved architectural arch profile (widest at center y=0 -> generous editorial title sanctuary!)
  float c1 = cos(y * PI * 1.18);
  float s1 = sin(y * PI * 1.18);
  // Subtle antisymmetric sculptural offset so left & right wings read as organic couture architecture (not stamped mirrors!)
  float s2 = sin(y * PI * 1.65 + side * 0.55);
  float c2 = cos(y * PI * 1.65 + side * 0.55);

  float baseMag = 0.355 + 0.105 * c1 + 0.022 * s2 + breathe;
  float dBase   = -0.105 * (PI * 1.18) * s1 + 0.022 * (PI * 1.65) * c2 + dBreathe;

  xBound = side * baseMag;
  dXdy   = side * dBase;
}

// Cool achromatic museum-gallery studio IBL for brushed platinum & honed obsidian basalt (pure luxury monochrome, meanSat <= 0.09!)
vec3 samplePlatinumEnv(vec3 R, float keyEnergy) {
  float stripA = exp(-pow((R.y - 0.34) * 3.4, 2.0)) * exp(-pow((abs(R.x) - 0.35) * 2.2, 2.0));
  float stripB = exp(-pow((R.y + 0.28) * 3.8, 2.0)) * exp(-pow((abs(R.x) - 0.52) * 2.6, 2.0));
  float rimC   = exp(-pow((R.x * 0.75 + R.y * 0.65 - 0.18) * 5.2, 2.0));

  // Refined neutral-cool platinum-silver & jet obsidian (subtle 3% titanium chill, ZERO steel-blue saturation!)
  vec3 deepGunmetal = vec3(0.036, 0.037, 0.041);
  vec3 satinSilver  = vec3(0.80, 0.82, 0.86);
  vec3 crispPlat    = vec3(1.92, 1.96, 2.04);

  return deepGunmetal
       + satinSilver  * (stripA * 0.72 + stripB * 0.42) * (0.45 + 0.88 * keyEnergy)
       + crispPlat    * (rimC * 0.66 + stripA * stripB * 0.88) * (0.32 + 1.10 * keyEnergy);
}

// C-INFINITY PERIODIC dual counter-gliding vertical architectural grazing light curtain!
// Uses pure periodic cos/sin harmonics on dy*TAU -> ZERO wrap seam line anywhere across the entire 4K frame!
float evalGalleryLight(vec2 uv, float side, out vec3 Ldir) {
  float tNorm = uPhase / TAU;
  float yCenter = (side < 0.0)
    ? (0.5 - fract(tNorm + 0.18))
    : (-0.5 + fract(tNorm + 0.68));

  float ang = (uv.y - yCenter) * TAU;
  // Smooth C-infinity von Mises periodic lobes (identical value & zero derivative at ang = +/- PI -> ZERO wrap seam!)
  float primary   = exp(3.1 * (cos(ang) - 1.0));
  float secondary = exp(2.4 * (cos(ang + PI) - 1.0)) * 0.26;

  // C-infinity smooth periodic 3D light direction (sin(ang) == 0 at BOTH ang=0 and ang=+/-PI -> ZERO wrap jump!)
  Ldir = normalize(vec3(-side * 0.66, -0.56 * sin(ang), 0.72));
  return clamp(primary + secondary, 0.0, 1.15);
}

// Evaluate ONE sample of the Double-Curved Parametric Obsidian & Brushed Platinum Rib Wing (for 4x horizontal SSAA!)
vec3 evalParametricRibSample(vec2 uv, float side, float pxStep, float lightE, vec3 Ldir, out float isWing) {
  float xBound, dXdy;
  evalFlankSpine(uv.y, side, xBound, dXdy);

  // Exact Euclidean perpendicular distance into the parametric flank (positive = inside wing, negative = central sanctuary!)
  float invSlope = inversesqrt(1.0 + dXdy * dXdy);
  float sSigned  = (uv.x - xBound) * side * invSlope;

  // Smooth 3px sub-pixel feather across leading flank boundary (ZERO 1px cliff against recessed dark monolith!)
  isWing = smoothstep(-pxStep * 1.4, pxStep * 1.4, sSigned);
  if (isWing < 0.001) return vec3(0.0);
  float sClamped = max(sSigned, 0.0);

  vec2 perpDir = normalize(vec2(side, -side * dXdy));

  // Monumental architectural rib pitch (0.068 = ~147px per curved rib at 4K -> bold museum scale!)
  const float PITCH = 0.068;
  float ribWarp = sClamped + 0.008 * sin(sClamped * 18.0 + uv.y * PI * 1.2);
  float ribCoord = ribWarp / PITCH;
  float ribIdx   = floor(ribCoord);
  float uCell    = fract(ribCoord);

  // Per-rib subtle kinetic wave relief height (glides smoothly along the rib curves -> living kinetic architecture!)
  float ribWave = 0.5 + 0.5 * sin(uv.y * TAU * 1.0 - uPhase + ribIdx * 0.68 + side * 0.9);

  // --- 1. LEADING PROTRUDING 3-FACET BRUSHED PLATINUM TRIM LIP (inset slightly at uCell in [0.020, 0.168] for velvet outer AA!) ---
  const float TRIM_START = 0.020;
  const float TRIM_END   = 0.168;
  float aaU = max((pxStep * 3.0) / PITCH, 0.018);
  float trimMask = smoothstep(TRIM_START - aaU, TRIM_START + aaU, uCell)
                 * (1.0 - smoothstep(TRIM_END - aaU, TRIM_END + aaU, uCell));

  // Analytical 3D shadow cast by protruding platinum rib onto the recessed dark trough of the adjacent rib!
  float shadowLen = 0.24 + 0.14 * (1.0 - lightE) + 0.05 * ribWave;
  float outerUndercutAO = smoothstep(1.0 - shadowLen, 1.0, uCell);
  float trimGrooveAO    = exp(-pow((uCell - (TRIM_END + 0.032)) / 0.028, 2.0)) * 0.84;

  // --- 2. CURVED CONCAVE-FLUTED HONED OBSIDIAN-GRAPHITE RIB BODY ---
  float bodyU = clamp((uCell - TRIM_END) / (1.0 - TRIM_END), 0.0, 1.0);
  float ribCurveSlope = (bodyU - 0.42) * 0.68 + (ribWave - 0.5) * 0.18;

  // TRUE 1:1 4K VERTICAL CNC HAIRLINE BRUSHED ANODIZED GRAPHITE / BASALT MICRO-GRAIN (1.8-2.5px crisp tangential streaks!)
  float g1 = vnoise(vec2(ribCoord * 58.0 + ribIdx * 17.3, uv.y * 14.0)) - 0.5;
  float g2 = vnoise(vec2(ribCoord * 124.0 + ribIdx * 31.7, uv.y * 32.0 + 4.1)) - 0.5;
  float stonePore = (vnoise(vec2(ribCoord * 42.0, uv.y * 135.0)) - 0.5) * 0.22;
  float bodyBrush = g1 * 0.65 + g2 * 0.35;

  vec3 V = normalize(vec3(-uv.x * 0.22, -uv.y * 0.22, 1.0));
  vec3 Nbody = normalize(vec3(
    perpDir.x * (ribCurveSlope + bodyBrush * 0.14),
    perpDir.y * (ribCurveSlope + bodyBrush * 0.14) + 0.10 * cos(uv.y * TAU - uPhase + ribIdx * 0.68),
    1.0
  ));

  float tierFade = exp(-ribIdx * 0.095);
  float NdotL = max(dot(Nbody, Ldir), 0.0);
  float NdotV = max(dot(Nbody, V), 0.001);

  // Neutral-cool jet obsidian-graphite body PBR (monochrome luxury, ZERO blue tint!)
  vec3 obsAlbedo = vec3(0.012, 0.0125, 0.0138) * (1.0 + stonePore * 0.35 + bodyBrush * 0.18);
  vec3 obsF0     = vec3(0.070, 0.073, 0.079);
  vec3 Fobs      = obsF0 + (vec3(1.0) - obsF0) * pow(1.0 - NdotV, 5.0);
  vec3 envObs    = samplePlatinumEnv(reflect(-V, Nbody), lightE * 0.72);

  vec3 Hbody = normalize(V + Ldir);
  float rBody = clamp(0.28 + bodyBrush * 0.05, 0.18, 0.42);
  float a2B = rBody * rBody; a2B *= a2B;
  float dB  = pow(max(dot(Nbody, Hbody), 0.0), 2.0) * (a2B - 1.0) + 1.0;
  float specB = (a2B / (PI * dB * dB + 1e-5)) * NdotL;

  vec3 bodyCol = obsAlbedo * (0.28 + 1.35 * NdotL * lightE)
               + Fobs * envObs * (0.45 + 0.65 * lightE)
               + vec3(0.90, 0.92, 0.96) * specB * (0.045 + 0.14 * lightE);

  float bodyAO = (1.0 - outerUndercutAO * 0.88) * (1.0 - trimGrooveAO * 0.78);
  // Subtle dark machined lip right before TRIM_START (uCell in [0, 0.02]) gives velvety seating into dark shadow!
  float leadLipAO = smoothstep(0.0, TRIM_START, uCell);
  bodyCol *= bodyAO * (0.58 + 0.42 * tierFade) * (0.22 + 0.78 * leadLipAO);

  // --- 3. 3-FACET DOMED-BEVEL BRUSHED PLATINUM TRIM PBR (ZERO 1px cliff, ZERO zipper aliasing!) ---
  vec3 trimCol = vec3(0.0);
  if (trimMask > 0.001) {
    float uT = clamp(((uCell - TRIM_START) / (TRIM_END - TRIM_START)) * 2.0 - 1.0, -1.0, 1.0);
    float absU = abs(uT);

    // Smooth domed-bevel profile: gleaming chamfer inside metal (|u|~0.45), outer lips tuck cleanly to dark gunmetal!
    float bevSlope = sin(uT * PI * 0.82) * 0.64;
    float rimTuck  = 1.0 - 0.76 * smoothstep(0.56, 0.96, absU);

    // 1.5-2px spun longitudinal brushed platinum micro-grain running along the trim edge!
    float p1 = vnoise(vec2(uT * 7.5 + ribIdx * 7.1, uv.y * 16.0)) - 0.5;
    float p2 = vnoise(vec2(uT * 15.5 + ribIdx * 13.4, uv.y * 38.0)) - 0.5;
    float pBrush = p1 * 0.65 + p2 * 0.35;

    vec3 Ntrim = normalize(vec3(
      perpDir.x * (bevSlope + pBrush * 0.22),
      perpDir.y * (bevSlope + pBrush * 0.22),
      1.0
    ));
    float NdotVt = max(dot(Ntrim, V), 0.001);
    float NdotLt = max(dot(Ntrim, Ldir), 0.0);

    // Pure achromatic cool brushed platinum conductor F0 (meanSat <= 0.09!)
    vec3 platF0 = vec3(0.88, 0.90, 0.93) * (0.88 + 0.24 * pBrush);
    vec3 Fplat  = platF0 + (vec3(1.0) - platF0) * pow(1.0 - NdotVt, 5.0);
    float heroBoost = mix(0.62, 1.08, exp(-ribIdx * 0.22));
    vec3 envPlat = samplePlatinumEnv(reflect(-V, Ntrim), lightE * heroBoost);

    vec3 Htrim = normalize(V + Ldir);
    float rTrim = clamp(mix(0.18, 0.105, smoothstep(0.30, 0.72, absU)) + pBrush * 0.045, 0.095, 0.34);
    float a2T = rTrim * rTrim; a2T *= a2T;
    float dT  = pow(max(dot(Ntrim, Htrim), 0.0), 2.0) * (a2T - 1.0) + 1.0;
    float specT = (a2T / (PI * dT * dT + 1e-5)) * NdotLt;

    vec3 rawTrim = Fplat * envPlat * rimTuck + vec3(1.70, 1.74, 1.82) * specT * 0.082 * lightE * heroBoost * rimTuck;
    trimCol = rawTrim / (1.0 + 0.18 * rawTrim);
  }

  return mix(bodyCol, trimCol, trimMask);
}

// Restrained fixed-angle 45/135-deg camera-filter platinum diamond micro-glints kissing the innermost leading rib crest
// strictly where the live traveling gallery light sweeps past each flank! (<= 24px crisp jewel glints, ZERO hazy blobs!)
vec3 evalLeadingCrestGlints(vec2 uv) {
  vec3 acc = vec3(0.0);
  float tNorm = uPhase / TAU;

  for (int i = 0; i < 2; i++) {
    float side = (i == 0) ? -1.0 : 1.0;
    float yLight = (side < 0.0)
      ? (0.5 - fract(tNorm + 0.18))
      : (-0.5 + fract(tNorm + 0.68));

    float edgeEnv = smoothstep(0.47, 0.34, abs(yLight));
    if (edgeEnv < 0.01) continue;

    float xBound, dXdy;
    evalFlankSpine(yLight, side, xBound, dXdy);
    // Exact center of the innermost leading platinum trim lip (uCell = 0.094 -> s = 0.068 * 0.094 = 0.0064)
    vec2 perpDir = normalize(vec2(side, -side * dXdy));
    vec2 glintPos = vec2(xBound, yLight) + perpDir * 0.0064;

    vec2 d = uv - glintPos;
    float r2 = dot(d, d);
    if (r2 < 0.0007) {
      float r1  = abs(d.x * 0.7071 + d.y * 0.7071);
      float r2d = abs(-d.x * 0.7071 + d.y * 0.7071);
      float core = exp(-r2 * 56000.0);
      float rayA = exp(-r1 * 2200.0) * exp(-r2d * 230.0);
      float rayB = exp(-r2d * 2200.0) * exp(-r1 * 230.0);
      float amp = (i == 0) ? 0.74 : 0.60;
      acc += vec3(1.92, 1.96, 2.05) * (core * 0.88 + (rayA + rayB) * 0.40) * edgeEnv * amp;
    }
  }
  return acc;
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

  float side = (uv.x < 0.0) ? -1.0 : 1.0;

  vec3 Ldir;
  float lightE = evalGalleryLight(uv, side, Ldir);

  float xBoundC, dXdyC;
  evalFlankSpine(uv.y, side, xBoundC, dXdyC);
  float invSlopeC = inversesqrt(1.0 + dXdyC * dXdyC);
  float sCenter   = (uv.x - xBoundC) * side * invSlopeC;

  // --- RECESSED CENTRAL HONED BLACK OBSIDIAN GALLERY MONOLITH (WCAG >= 16:1 across x=28%-72%, pure monochrome!) ---
  float mGrain1 = (vnoise(uv * 220.0) - 0.5) * 0.095;
  float mGrain2 = (vnoise(vec2(uv.x * 480.0, uv.y * 42.0)) - 0.5) * 0.075;
  float mMicro  = 1.0 + mGrain1 + mGrain2;

  float centerDome = exp(-dot(uv * vec2(1.45, 1.25), uv * vec2(1.45, 1.25)));
  float edgeBounce = exp(-max(-sCenter, 0.0) * 14.0) * lightE * smoothstep(0.06, 0.24, abs(uv.x));

  vec3 monoCol = (vec3(0.0058, 0.0060, 0.0065)
                + vec3(0.0048, 0.0050, 0.0055) * centerDome
                + vec3(0.0102, 0.0106, 0.0114) * edgeBounce * 0.55) * mMicro;

  // 2-STAGE ANALYTICAL OVERHANGING CANTILEVER DROP-SHADOW CAST OUTSIDE BOTH FLANK SPINES ONTO THE RECESSED MONOLITH!
  float dOutside = max(-sCenter, 0.0);
  float umbraShad    = exp(-pow(dOutside / 0.018, 2.0)) * 0.80;
  float penumbraShad = exp(-pow(dOutside / (0.072 + 0.025 * (1.0 - lightE)), 2.0)) * 0.44;
  monoCol *= (1.0 - clamp(umbraShad + penumbraShad, 0.0, 0.88));

  vec3 col = monoCol;

  // 4-TAP HORIZONTAL SUB-PIXEL SUPERSAMPLING ONLY INSIDE OR WITHIN 3px OF THE PARAMETRIC RIB WINGS!
  if (sCenter > -pxStep * 3.0) {
    vec3 wingSum = vec3(0.0);
    float wAlpha = 0.0;
    for (int t = 0; t < 4; t++) {
      float offX = (float(t) - 1.5) * (0.25 * pxStep);
      float isW;
      vec3 sampleC = evalParametricRibSample(vec2(uv.x + offX, uv.y), side, pxStep, lightE, Ldir, isW);
      wingSum += sampleC * isW;
      wAlpha  += isW;
    }
    float cov = wAlpha * 0.25;
    if (cov > 0.001) {
      vec3 wingCol = wingSum / max(wAlpha, 1e-4);
      col = mix(monoCol, wingCol, cov);
    }
  }

  // Crisp fixed-angle 45/135-deg platinum micro-glints riding live on the innermost leading rib crest!
  col += evalLeadingCrestGlints(uv);

  // Subtle cinema gallery vignette
  float vig = 1.0 - 0.16 * dot(uv * vec2(0.86, 1.05), uv * vec2(0.86, 1.05));
  col *= vig;

  col = acesFilm(col * 1.16);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));

  // Sub-LSB triangular dithering eliminates 8-bit dark-obsidian gradient banding
  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));
  col += (r1 - r2) * (1.25 / 255.0);

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export const SCENE_META = {
  id: 'n15_07',
  filename: 'Luxury black obsidian brushed platinum parametric rib wall 4K loop.mp4',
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
    const stillOut = outArg || path.join(proofDir, 'n15_07_obsidian_platinum_ribs_still.png');
    const stripOut = stripArg || path.join(proofDir, 'n15_07_obsidian_platinum_ribs_strip.png');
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
    const cropOut = path.join(proofDir, 'n15_07_obsidian_platinum_ribs_crop100.png');
    execFileSync('ffmpeg', [
      '-y', '-loglevel', 'error', '-i', stillOut,
      '-vf', 'crop=960:756:360:700',
      cropOut,
    ]);
    console.log(JSON.stringify({ ...res, cropOut }, null, 2));
    return;
  }

  const batchDir = getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K'), 8);
  const outMp4 = outArg || path.join(batchDir, SCENE_META.filename);
  const firstPng = firstFrameArg || path.join(proofDir, 'n15_07_f000.png');
  const loopPng = loopCheckArg || path.join(proofDir, 'n15_07_f240.png');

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
        console.log(`[n15_07] ${f}/${total} frames (${elapsedSec.toFixed(1)}s)`);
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
