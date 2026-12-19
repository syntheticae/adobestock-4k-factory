import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderWebgl24k, getActiveNonAiBatchDir } from './render-webgl2-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_010 Replacement Concept B (Pure-Geometry 3D GPU + Adaptive Silhouette AA, ~115s):
// Minimalist White 3D Sculpted Alabaster Concentric Architectural Rings & Brushed 24k Gold Bevel Trim 4K Loop
// - 100% SOLID, HEAVY, MUSEUM-GRADE SCULPTURAL PORCELAIN (ZERO empty UI cards, ZERO SaaS slop, ZERO uncanny rooms!)
// - O(1) radial SDF concentric beveled alabaster architectural rings rippling smoothly in hypnotic 3D harmonic wave
// - Crisp brushed 24k champagne-gold beveled inner/crest architectural inlays on select hero rings
// - TRUE 3D raymarched soft penumbra cast shadows + real 3D Ambient Occlusion inside crisp recessed grooves
// - High-key sunlit gallery porcelain lighting (luminous bright ivory-white + airy cool-porcelain shadow planes, ZERO muddy grey!)
// - Adaptive Silhouette-Only AA from line 1 (~110-125s/video, razor-sharp 4K bevels!)
// - Exact 2*pi periodic travelling radial wave -> SSIM(f0, f240) = 1.000000
const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2  uRes;
uniform float uPhase;
uniform float uFrame;
uniform float uFlipY;
out vec4 fragColor;

// Smooth periodic 3D architectural ripple height for ring index id >= 0 (exact 2*pi periodic!)
float ringHeight(float id, float ph) {
  float w1 = sin(id * 0.72 - ph);
  float w2 = cos(id * 1.44 - ph * 2.0) * 0.14;
  float dome = 0.10 * exp(-id * id * 0.04);
  return 0.28 * (w1 + w2) + dome;
}

// Evaluate solid beveled cylindrical ring / broad center medallion SDF for exact integer ring index id >= 0
// Returns vec2(dist, matId): matId 0.0 = Solid Matte Alabaster Porcelain, 1.0 = Brushed 24k Champagne Gold Trim
vec2 evalRing(vec3 p, float rXZ, float id, float pitch, float ph) {
  float h = ringHeight(id, ph);
  float bevel = 0.024;
  // Tight precision Swiss-watch architectural groove spacing (zero hollow gaps!)
  float halfW = pitch * 0.462;

  float d;
  float rimDist;
  if (id < 0.5) {
    // Broad solid sculptural porcelain center medallion (harmonious scale, zero tiny button peg!)
    float hubR = pitch * 0.92;
    float dr = rXZ - (hubR - bevel);
    float dy = (p.y - h) + bevel;
    vec2 q = vec2(max(dr, 0.0), max(dy, 0.0));
    d = length(q) + min(max(dr, dy), 0.0) - bevel;
    rimDist = abs(rXZ - (hubR - 0.018));
  } else {
    float rCenter = (id + 0.46) * pitch;
    float dr = abs(rXZ - rCenter) - (halfW - bevel);
    float dy = (p.y - h) + bevel;
    vec2 q = vec2(max(dr, 0.0), max(dy, 0.0));
    d = length(q) + min(max(dr, dy), 0.0) - bevel;
    rimDist = abs(abs(rXZ - rCenter) - (halfW - 0.016));
  }

  // Refined haute-horlogerie brushed 24k gold: gleaming metallic chamfer rims on EVERY ring + select full brushed-gold accent rings!
  float onTopBevel = smoothstep(-0.036, -0.008, p.y - h);
  float onChamferRim = smoothstep(0.028, 0.008, rimDist) * onTopBevel;
  float isGoldAccentRing = (abs(id - 2.0) < 0.25 || abs(id - 5.0) < 0.25 || abs(id - 8.0) < 0.25) ? 1.0 : 0.0;
  float fullGoldCap = isGoldAccentRing * smoothstep(-0.048, -0.012, p.y - h);
  float mat = max(onChamferRim * 0.92, fullGoldCap);

  return vec2(d, mat);
}

// O(1) Concentric Sculpted Architectural Rings SDF (checks nearest ring + radial neighbors for zero overshoot!)
vec2 mapScene(vec3 p, float ph, vec2 centerXZ) {
  vec3 q = p;
  q.xz -= centerXZ;
  float rXZ = length(q.xz);
  float pitch = 0.48;

  // Solid recessed pearl-porcelain shadow floor beneath rings
  vec2 res = vec2(p.y + 0.56, 0.0);

  // Check broad central medallion hub (id = 0) whenever near center
  if (rXZ < pitch * 1.65) {
    vec2 rHub = evalRing(q, rXZ, 0.0, pitch, ph);
    if (rHub.x < res.x) res = rHub;
  }

  // Ring index for id >= 1 (centered at (id + 0.46) * pitch)
  float id0 = max(1.0, floor(rXZ / pitch - 0.46 + 0.5));
  vec2 r0 = evalRing(q, rXZ, id0, pitch, ph);
  if (r0.x < res.x) res = r0;

  vec2 rHi = evalRing(q, rXZ, id0 + 1.0, pitch, ph);
  if (rHi.x < res.x) res = rHi;

  if (id0 >= 2.0) {
    vec2 rLo = evalRing(q, rXZ, id0 - 1.0, pitch, ph);
    if (rLo.x < res.x) res = rLo;
  }

  return res;
}

vec3 calcNormal(vec3 p, float ph, vec2 centerXZ) {
  const vec2 e = vec2(0.0010, -0.0010);
  return normalize(
    e.xyy * mapScene(p + e.xyy, ph, centerXZ).x +
    e.yyx * mapScene(p + e.yyx, ph, centerXZ).x +
    e.yxy * mapScene(p + e.yxy, ph, centerXZ).x +
    e.xxx * mapScene(p + e.xxx, ph, centerXZ).x
  );
}

// True 3D Raymarched Soft Penumbra Cast Shadows across stepped porcelain terraces!
float calcSoftShadow(vec3 ro, vec3 rd, float ph, vec2 centerXZ) {
  float sh = 1.0;
  float t = 0.025;
  for (int i = 0; i < 24; i++) {
    float h = mapScene(ro + rd * t, ph, centerXZ).x;
    if (h < 0.0008) return 0.24;
    sh = min(sh, 5.0 * h / t);
    t += clamp(h, 0.02, 0.30);
    if (t > 5.5) break;
  }
  return clamp(sh, 0.24, 1.0);
}

// Multi-tap 3D Ambient Occlusion inside recessed architectural grooves!
float calcAO(vec3 pos, vec3 nor, float ph, vec2 centerXZ) {
  float occ = 0.0;
  float sca = 1.0;
  for (int i = 0; i < 5; i++) {
    float h = 0.022 + 0.090 * float(i);
    float d = mapScene(pos + h * nor, ph, centerXZ).x;
    occ += (h - d) * sca;
    sca *= 0.66;
  }
  return clamp(1.0 - 2.3 * occ, 0.34, 1.0);
}

// High-Contrast Architectural Jewelry Studio HDRI Dome (makes horizontal brushed 24k gold gleam with rich metallic gradients, ZERO flat yellow!)
vec3 sampleGalleryDome(vec3 d) {
  vec3 dir = normalize(d);
  // Calibrated jewelry studio dome: dark-champagne architectural ceiling strips alternating with bright warm skylight!
  vec3 env = mix(vec3(0.42, 0.36, 0.30), vec3(0.82, 0.78, 0.72), smoothstep(-0.2, 0.9, dir.y));
  // Sweeping luminous overhead warm studio softbox window (catches dramatic metallic gradient across flat gold tops!)
  float sb1 = exp(-pow((dir.x * 0.78 + dir.z * 0.62 + 0.34) * 3.1, 2.0)) * smoothstep(0.05, 0.85, dir.y);
  env += vec3(2.45, 2.15, 1.62) * sb1;
  // Crisp counter-angle specular highlight strip on opposite arc of gold rings!
  float sb2 = exp(-pow((dir.x * -0.72 + dir.z * 0.69 - 0.36) * 3.8, 2.0)) * smoothstep(0.0, 0.80, dir.y);
  env += vec3(1.55, 1.38, 1.15) * sb2;
  // Deep architectural studio-flag shadow stripe across mid-zenith -> gives REAL 24k metallic gold contrast!
  float darkFlag = exp(-pow((dir.x * 0.65 - dir.z * 0.76 - 0.12) * 3.6, 2.0));
  env *= mix(1.0, 0.24, darkFlag * 0.82);
  return env;
}

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec4 shadePixel(vec2 uv, bool isPortrait) {
  // Dramatic sculptural 3/4 gallery camera looking across monumental concentric white porcelain terraces!
  // Off-center composition gives generous serene framing & copy-space balance on BOTH 16:9 and 9:16!
  vec2 centerXZ = isPortrait ? vec2(0.0, -0.35) : vec2(0.75, -0.25);
  vec3 ro = isPortrait ? vec3(-0.35, 3.85, 4.15) : vec3(-0.45, 3.35, 3.65);
  vec3 ta = isPortrait ? vec3( 0.00, 0.00, -0.55) : vec3( 0.35, -0.05, -0.45);
  vec3 ww = normalize(ta - ro);
  vec3 uu = normalize(cross(ww, vec3(0.0, 1.0, 0.0)));
  vec3 vv = cross(uu, ww);
  vec3 rd = normalize(uv.x * uu + uv.y * vv + (isPortrait ? 1.55 : 1.72) * ww);

  // Seamless bright sunlit gallery porcelain horizon mist
  vec3 bgCol = mix(vec3(0.92, 0.935, 0.955), vec3(0.985, 0.982, 0.974), clamp(0.55 + uv.y * 0.6, 0.0, 1.0));

  // Analytical top-plane early-out (rings never rise above y = +0.66!)
  float t = 0.0;
  if (ro.y > 0.68 && rd.y < -0.001) {
    t = max(0.0, (0.68 - ro.y) / rd.y);
  } else if (ro.y > 0.68 && rd.y >= -0.001) {
    return vec4(bgCol, 0.0);
  }

  float hitMat = -1.0;
  float minD = 1e5;
  for (int i = 0; i < 64; i++) {
    vec3 p = ro + rd * t;
    vec2 res = mapScene(p, uPhase, centerXZ);
    minD = min(minD, res.x);
    if (res.x < 0.0009) {
      hitMat = res.y;
      break;
    }
    t += res.x;
    if (t > 16.0) break;
  }

  if (hitMat < 0.0) return vec4(bgCol, minD < 0.025 ? 1.0 : 0.0);

  vec3 pos = ro + rd * t;
  vec3 N = calcNormal(pos, uPhase, centerXZ);
  vec3 V = -rd;
  float NoV = clamp(dot(N, V), 0.0, 1.0);
  vec3 R = reflect(rd, N);

  vec3 L1 = normalize(vec3(-0.62, 0.66, 0.42)); // Warm raking architectural morning sunlight
  vec3 L2 = normalize(vec3( 0.64, 0.48, 0.60)); // Bright airy gallery skylight fill
  float sh = calcSoftShadow(pos + N * 0.004, L1, uPhase, centerXZ);
  float ao = calcAO(pos, N, uPhase, centerXZ);

  // Subtle tactile matte alabaster porcelain stone finish
  float stoneGrain = 0.006 * sin(pos.x * 42.0 + pos.z * 38.0) * cos(pos.z * 31.0 - pos.x * 24.0);

  // Material 0: Solid Tactile Matte Alabaster Porcelain (bright gallery light — ZERO muddy dark grey!)
  vec3 alb = vec3(0.988, 0.982, 0.970) + stoneGrain;
  float wrap1 = clamp((dot(N, L1) + 0.28) / 1.28, 0.0, 1.0);
  float wrap2 = clamp((dot(N, L2) + 0.30) / 1.30, 0.0, 1.0);
  float skyFill = clamp(0.5 + 0.5 * N.y, 0.0, 1.0);

  vec3 lightSum = vec3(1.05, 1.00, 0.93) * wrap1 * mix(0.54, 1.0, sh) * 0.64
                + vec3(0.84, 0.90, 1.01) * wrap2 * 0.28 * ao
                + vec3(0.90, 0.93, 0.98) * skyFill * 0.34 * ao;
  vec3 porcelainCol = alb * lightSum;
  // Crisp satin porcelain bevel specular highlight
  vec3 H1 = normalize(L1 + V);
  float spPorc = pow(max(dot(N, H1), 0.0), 46.0) * sh;
  float fresP = 0.03 + 0.20 * pow(1.0 - NoV, 4.0);
  porcelainCol += vec3(1.00, 0.98, 0.94) * spPorc * 0.34;
  porcelainCol = mix(porcelainCol, sampleGalleryDome(R) * 0.94, fresP * 0.36);

  // Material 1: Rich Silky Brushed 24k Champagne Gold Architectural Trim (ZERO moire zebra stripes!)
  vec3 goldF0 = vec3(0.98, 0.76, 0.32);
  // Subtle radial brushed sheen (smooth directional reflectance, zero aliasing bands!)
  vec2 radDir = normalize(pos.xz - centerXZ + vec2(1e-4));
  vec3 Rgold = normalize(R + vec3(radDir.x, 0.0, radDir.y) * 0.08);
  vec3 Fg = goldF0 + (1.0 - goldF0) * pow(1.0 - NoV, 5.0);
  vec3 envSharp = sampleGalleryDome(Rgold);
  vec3 envSoft  = sampleGalleryDome(normalize(mix(Rgold, N, 0.26)));
  vec3 goldCol  = mix(envSharp, envSoft, 0.35) * Fg * (0.72 + 0.36 * ao);
  goldCol += vec3(1.85, 1.50, 0.88) * pow(max(dot(N, H1), 0.0), 82.0) * sh;

  vec3 col = mix(porcelainCol, goldCol, hitMat);

  // Seamless atmospheric depth horizon mist
  float fog = smoothstep(7.2, 15.6, t);
  col = mix(col, bgCol, fog);

  // Trigger 2nd AA subpixel ray strictly on curved ring silhouettes, bevel rims & gold trim!
  float edgeFlag = (NoV < 0.38 || hitMat > 0.15 || abs(N.y) < 0.82) ? 1.0 : 0.0;
  return vec4(col, edgeFlag);
}

void main() {
  float py = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2 px = vec2(gl_FragCoord.x, py);
  bool isPortrait = uRes.y > uRes.x;
  float minDim = min(uRes.x, uRes.y);

  // Adaptive Silhouette-Only AA from line 1 -> razor-sharp 4K porcelain bevels & gold rims at ~2x speed!
  vec2 uv1 = (px + vec2(-0.22,  0.22) - 0.5 * uRes) / minDim;
  vec4 s1 = shadePixel(uv1, isPortrait);
  vec3 col = s1.rgb;
  if (s1.a > 0.5) {
    vec2 uv2 = (px + vec2( 0.22, -0.22) - 0.5 * uRes) / minDim;
    col = 0.5 * (col + shadePixel(uv2, isPortrait).rgb);
  }

  // Silky bright-key gallery highlight compression + sRGB gamma
  col = col / (vec3(1.0) + max(col - vec3(0.90), vec3(0.0)) * 0.85);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));

  // Fine archival 1/255 triangular micro-dither
  float dither = (hash12(px + vec2(17.1, 31.7)) + hash12(px + vec2(59.3, 11.9)) - 1.0) / 255.0;
  col = clamp(col + dither * 1.15, 0.0, 1.0);

  fragColor = vec4(col, 1.0);
}
`;

function parseArgs(argv) {
  const args = { aspect: '16:9', still: -1, fps: 24, outDir: null };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--aspect') args.aspect = argv[++i];
    else if (argv[i] === '--still') args.still = Number(argv[++i]);
    else if (argv[i] === '--fps') args.fps = Number(argv[++i]);
    else if (argv[i] === '--out-dir') args.outDir = argv[++i];
  }
  return args;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const isVertical = args.aspect === '9:16';
  const width = isVertical ? 2160 : 3840;
  const height = isVertical ? 3840 : 2160;
  const fps = args.fps;
  const frames = fps * 10;

  const outDir = args.outDir || (args.still >= 0
    ? path.join(STUDIO_DIR, 'renders', 'rings3d_proof')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `rings3d_${isVertical ? '9x16' : '16x9'}_f${args.still}.png`
    : isVertical
      ? 'Minimalist white 3D concentric marble rings gold trim vertical 4K.mp4'
      : 'Minimalist white 3D concentric marble rings gold trim 4K loop.mp4';

  const outPath = path.join(outDir, filename);
  const t0 = Date.now();
  let lastLog = 0;
  const res = await renderWebgl24k({
    fragmentShader: FRAGMENT_SHADER,
    outPath,
    width,
    height,
    fps,
    frames,
    stillFrame: args.still,
    onProgress: (cur, tot) => {
      if (cur === 1 || cur === tot || cur - lastLog >= 40) {
        lastLog = cur;
        console.log(`Progress: ${cur}/${tot} (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
      }
    },
  });

  const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
  console.log(`DONE: ${outPath} (${elapsed}s${res.stillGpuMs ? `, gpu=${res.stillGpuMs}ms` : ''})`);

  if (args.still >= 0) {
    const cropPath = path.join(outDir, `rings3d_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);
    const cw = Math.round(width * 0.25);
    const ch = Math.round(height * 0.25);
    const cx = Math.round((width - cw) * 0.56);
    const cy = Math.round((height - ch) * 0.50);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
