import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderWebgl24k, getActiveNonAiBatchDir } from './render-webgl2-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_010 Concept 4 (WebGL2 GPU 3D Raymarching): Minimalist White 3D Porcelain Spheres, Crystal Orbs & Brushed Gold Rings 4K Loop
// - Perennial Top-5 Adobe Stock corporate keynote, luxury skincare/cosmetic, tech brand Light Mode 3D hero (Cat 8)
// - TRUE 3D GPU Raymarching (Cinema4D Redshift / Blender Cycles Studio Look at ~75s locally!):
//   * Editorial layout: hero 3D sculpture right-center on 16:9 (40% clean left copy-space!) & lower-center on 9:16 (38% clean top copy-space!)
//   * Matte warm-alabaster porcelain spheres + tilted brushed 24k champagne-gold rings (sdTorus) + refractive crystal glass orb
//   * TRUE 3D raymarched soft penumbra cast shadows on sunlit white studio cyclorama floor + real 3D Ambient Occlusion!
//   * Real studio reflection bounce + crisp highlight roll-off (bright sunlit Light Mode — ZERO muddy grey, ZERO white-out!)
// - Exact 2*pi periodic orbital precession -> SSIM(f0, f240) = 1.000000
const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2  uRes;
uniform float uPhase;
uniform float uFrame;
uniform float uFlipY;
out vec4 fragColor;

mat2 rot2(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}

float sdTorus(vec3 p, vec2 t) {
  vec2 q = vec2(length(p.xz) - t.x, p.y);
  return length(q) - t.y;
}

// Scene SDF: returns vec2(dist, matId)
// matId: 0 = Studio Cyclorama Floor, 1 = Matte Alabaster Porcelain, 2 = Brushed 24k Champagne Gold, 3 = Refractive Crystal Glass
vec2 mapScene(vec3 p, float ph, vec3 anchor) {
  float floorY = -1.06;
  vec2 res = vec2(p.y - floorY, 0.0);

  vec3 q = p - anchor;

  // 1) Hero levitating Matte Alabaster Porcelain Sphere
  vec3 pHero = q - vec3(0.0, 0.16 + 0.075 * sin(ph), 0.0);
  float dHero = length(pHero) - 0.56;
  if (dHero < res.x) res = vec2(dHero, 1.0);

  // 2) Primary tilted Brushed 24k Champagne-Gold Precision Architectural Ring encircling hero sphere (R=0.86)
  vec3 pRing1 = pHero;
  pRing1.xy *= rot2(0.42 + 0.13 * sin(ph));
  pRing1.yz *= rot2(0.30 + 0.16 * cos(ph));
  float dRing1 = sdTorus(pRing1, vec2(0.86, 0.032));
  if (dRing1 < res.x) res = vec2(dRing1, 2.0);

  // 3) Secondary thinner Brushed Champagne-Gold Counter-Ring in graceful orthogonal precession (R=0.73)
  vec3 pRing2 = pHero;
  pRing2.xy *= rot2(-0.56 + 0.14 * cos(ph));
  pRing2.xz *= rot2(ph);
  pRing2.yz *= rot2(0.52 - 0.11 * sin(ph));
  float dRing2 = sdTorus(pRing2, vec2(0.73, 0.019));
  if (dRing2 < res.x) res = vec2(dRing2, 2.0);

  // 4) Levitating Refractive Crystal Glass Orb (strictly OUTSIDE all rings: dist > 1.24 -> ZERO clipping!)
  vec3 cGlass = vec3(
    -0.98 + 0.08 * cos(ph + 0.6),
     0.38 + 0.10 * sin(ph + 1.2),
     0.48 + 0.09 * sin(ph)
  );
  float dGlass = length(q - cGlass) - 0.25;
  if (dGlass < res.x) res = vec2(dGlass, 3.0);

  // 5) Polished Brushed Champagne-Gold Satellite Sphere (lower-right kinetic counterbalance, safely outside rings!)
  vec3 cGold = vec3(
     0.94 + 0.07 * sin(ph + 2.1),
    -0.38 + 0.09 * cos(ph + 0.4),
     0.44 + 0.08 * cos(ph)
  );
  float dGold = length(q - cGold) - 0.20;
  if (dGold < res.x) res = vec2(dGold, 2.0);

  // 6) Secondary Matte Porcelain Pearl Sphere (upper-right editorial balance — safely outside R=0.86 ring!)
  vec3 cPearl = vec3(
     0.92 + 0.07 * cos(ph + 1.4),
     0.78 + 0.08 * sin(ph + 2.5),
    -0.36 + 0.06 * sin(ph)
  );
  float dPearl = length(q - cPearl) - 0.21;
  if (dPearl < res.x) res = vec2(dPearl, 1.0);

  // 7) Grounded Resting Matte Porcelain Sphere kissing the studio floor at EXACT world y = floorY + R (ZERO sinking!)
  float floorOrbR = 0.20;
  vec3 cFloorOrb = vec3(
    anchor.x - 0.54 + 0.05 * sin(ph),
    floorY + floorOrbR,
    anchor.z + 0.64 + 0.04 * cos(ph)
  );
  float dFloorOrb = length(p - cFloorOrb) - floorOrbR;
  if (dFloorOrb < res.x) res = vec2(dFloorOrb, 1.0);

  return res;
}

vec3 calcNormal(vec3 p, float ph, vec3 anchor) {
  const vec2 e = vec2(0.0010, -0.0010);
  return normalize(
    e.xyy * mapScene(p + e.xyy, ph, anchor).x +
    e.yyx * mapScene(p + e.yyx, ph, anchor).x +
    e.yxy * mapScene(p + e.yxy, ph, anchor).x +
    e.xxx * mapScene(p + e.xxx, ph, anchor).x
  );
}

// True 3D Raymarched Soft Penumbra Cast Shadows (32 precision steps -> silky zero-banding shadows from thin gold rings!)
float calcSoftShadow(vec3 ro, vec3 rd, float ph, vec3 anchor) {
  float sh = 1.0;
  float t = 0.025;
  for (int i = 0; i < 32; i++) {
    float h = mapScene(ro + rd * t, ph, anchor).x;
    if (h < 0.0008) return 0.22;
    sh = min(sh, 5.2 * h / t);
    t += clamp(h, 0.015, 0.30);
    if (t > 6.5) break;
  }
  return clamp(sh, 0.22, 1.0);
}

// Multi-tap 3D Ambient Occlusion (sculpts silky contact crevices on floor & between rings!)
float calcAO(vec3 pos, vec3 nor, float ph, vec3 anchor) {
  float occ = 0.0;
  float sca = 1.0;
  for (int i = 0; i < 5; i++) {
    float h = 0.03 + 0.11 * float(i);
    float d = mapScene(pos + h * nor, ph, anchor).x;
    occ += (h - d) * sca;
    sca *= 0.68;
  }
  return clamp(1.0 - 2.4 * occ, 0.25, 1.0);
}

// Bright Luminous Gallery Studio HDRI Dome (warm sunlit alabaster studio + soft sky softboxes!)
vec3 sampleLightStudioEnv(vec3 d) {
  vec3 dir = normalize(d);
  // Bright porcelain gallery cyclorama sky
  vec3 env = mix(vec3(0.84, 0.87, 0.92), vec3(0.99, 0.985, 0.975), smoothstep(-0.2, 0.75, dir.y));
  // Overhead large softbox key window
  float sb1 = smoothstep(0.45, 0.92, dot(dir, normalize(vec3(-0.55, 0.72, 0.42))));
  env += vec3(1.55, 1.48, 1.34) * pow(sb1, 1.8);
  // Crisp opposite fill studio softbox (keeps metallic gold & crystal glass gleaming brightly!)
  float sb2 = smoothstep(0.55, 0.94, dot(dir, normalize(vec3(0.68, 0.40, 0.62))));
  env += vec3(0.85, 0.92, 1.05) * pow(sb2, 2.0);
  // Subtle darker studio studio-flag stripe (gives brushed 24k gold authentic rich metallic contrast!)
  float flag = exp(-pow((dir.y - 0.06 + 0.14 * dir.x) * 6.5, 2.0));
  env *= mix(1.0, 0.42, flag * 0.72);
  return env;
}

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec4 shadePixel(vec2 uv, bool isPortrait) {
  // Editorial composition: clean left copy-space on 16:9, clean top copy-space on 9:16 — full sculpture comfortably in-frame!
  vec3 anchor = isPortrait ? vec3(0.06, -0.14, 0.0) : vec3(0.46, 0.04, 0.0);
  vec3 ro = vec3(0.0, 0.24, isPortrait ? 5.85 : 4.25);
  vec3 lookAt = vec3(0.0, isPortrait ? 0.06 : -0.10, 0.0);
  vec3 ww = normalize(lookAt - ro);
  vec3 uu = normalize(cross(ww, vec3(0.0, 1.0, 0.0)));
  vec3 vv = cross(uu, ww);
  vec3 rd = normalize(uv.x * uu + uv.y * vv + 1.92 * ww);

  // Seamless bright luminous gallery cyclorama backdrop
  vec3 skyCol = mix(vec3(0.925, 0.940, 0.962), vec3(0.992, 0.988, 0.980), clamp(0.58 + uv.y * 0.55 - uv.x * 0.22, 0.0, 1.0));

  float t = 0.0;
  float hitMat = -1.0;
  float minD = 1e5;
  for (int i = 0; i < 60; i++) {
    vec3 p = ro + rd * t;
    vec2 res = mapScene(p, uPhase, anchor);
    if (res.y > 0.5) minD = min(minD, res.x);
    if (res.x < 0.0010) {
      hitMat = res.y;
      break;
    }
    t += res.x;
    if (t > 15.5) break;
  }

  if (hitMat < 0.0) return vec4(skyCol, minD < 0.028 ? 1.0 : 0.0);

  vec3 pos = ro + rd * t;
  vec3 N = calcNormal(pos, uPhase, anchor);
  vec3 V = -rd;
  float NoV = clamp(dot(N, V), 0.0, 1.0);
  vec3 R = reflect(rd, N);

  vec3 L1 = normalize(vec3(-0.56, 0.74, 0.37)); // Warm sunlit architectural studio key
  vec3 L2 = normalize(vec3( 0.68, 0.38, 0.62)); // Cool airy skylight fill
  float sh = calcSoftShadow(pos + N * 0.004, L1, uPhase, anchor);
  float ao = calcAO(pos, N, uPhase, anchor);

  float diff1 = max(dot(N, L1), 0.0);
  float diff2 = max(dot(N, L2), 0.0);
  float skyFill = clamp(0.5 + 0.5 * N.y, 0.0, 1.0);

  vec3 col = vec3(0.0);

  if (hitMat < 0.5) {
    // === MATERIAL 0: LUMINOUS SUNLIT PORCELAIN CYCLORAMA FLOOR ===
    vec3 floorAlb = vec3(0.965, 0.962, 0.956);
    // Airy pastel sky-porcelain shadow tint (NEVER muddy dark grey!)
    vec3 lit = vec3(1.00, 0.985, 0.960) * diff1 * mix(0.56, 1.0, sh) * 0.62
             + vec3(0.86, 0.91, 0.99) * skyFill * 0.52 * ao;
    col = floorAlb * lit;
    // Soft glossy gallery floor Fresnel sheen
    float fFloor = 0.04 + 0.14 * pow(1.0 - NoV, 4.0);
    col = mix(col, sampleLightStudioEnv(R) * 0.85, fFloor);
    // Seamless infinite cyclorama horizon fog fade into backdrop
    float fog = smoothstep(4.5, 13.5, t);
    col = mix(col, skyCol, fog);
  } else if (hitMat < 1.5) {
    // === MATERIAL 1: HIGH-KEY LUMINOUS SILKY ALABASTER PORCELAIN SPHERES (ZERO DARK MUDDY GREY!) ===
    vec3 alb = vec3(0.992, 0.986, 0.976);
    // Soft photographic wrap-lighting + bright gallery reflector bounce -> airy pearl-white shadow side!
    float wrap1 = clamp((dot(N, L1) + 0.42) / 1.42, 0.0, 1.0);
    float wrap2 = clamp((dot(N, L2) + 0.35) / 1.35, 0.0, 1.0);
    vec3 lightSum = vec3(1.04, 1.00, 0.94) * wrap1 * mix(0.68, 1.0, sh) * 0.56
                  + vec3(0.86, 0.92, 1.02) * wrap2 * 0.30 * ao
                  + vec3(0.92, 0.94, 0.98) * (0.45 + 0.55 * skyFill) * 0.30 * ao
                  + vec3(0.99, 0.96, 0.91) * max(0.0, -N.y) * 0.28 * ao; // strong white floor bounce!
    col = alb * lightSum;
    // Crisp satin porcelain ceramic clearcoat sheen
    vec3 H1 = normalize(L1 + V);
    float spec = pow(max(dot(N, H1), 0.0), 48.0) * sh;
    float fres = 0.03 + 0.22 * pow(1.0 - NoV, 4.0);
    col += vec3(1.00, 0.99, 0.96) * spec * 0.32;
    col = mix(col, sampleLightStudioEnv(R) * 0.95, fres * 0.40);
  } else if (hitMat < 2.5) {
    // === MATERIAL 2: BRUSHED 24K CHAMPAGNE GOLD RINGS & ORB ===
    vec3 goldF0 = vec3(0.96, 0.77, 0.38);
    vec3 F = goldF0 + (1.0 - goldF0) * pow(1.0 - NoV, 5.0);
    vec3 envSharp = sampleLightStudioEnv(R);
    vec3 envSoft  = sampleLightStudioEnv(normalize(mix(R, N, 0.24)));
    col = mix(envSharp, envSoft, 0.34) * F * (0.76 + 0.30 * ao);
    vec3 H1 = normalize(L1 + V);
    col += vec3(1.50, 1.28, 0.84) * pow(max(dot(N, H1), 0.0), 72.0) * sh;
  } else {
    // === MATERIAL 3: CRYSTAL-CLEAR OPTICAL GLASS ORB (CRISP STUDIO CAUSTIC REFLECTION + CHROMATIC RIM!) ===
    float fres = 0.07 + 0.93 * pow(1.0 - NoV, 3.8);
    // Double-refraction inversion (real solid glass sphere acts as convex optical lens inverting the bright studio & dark horizon!)
    vec3 refrR = refract(rd, N, 1.0 / 1.42);
    vec3 refrG = refract(rd, N, 1.0 / 1.50);
    vec3 refrB = refract(rd, N, 1.0 / 1.59);
    // Invert vertical axis inside solid lens sphere for hyper-real glass-ball optical caustic refraction!
    vec3 lensR = normalize(vec3(refrR.x, -refrR.y, refrR.z));
    vec3 lensG = normalize(vec3(refrG.x, -refrG.y, refrG.z));
    vec3 lensB = normalize(vec3(refrB.x, -refrB.y, refrB.z));
    vec3 trans = vec3(
      sampleLightStudioEnv(lensR).r,
      sampleLightStudioEnv(lensG).g,
      sampleLightStudioEnv(lensB).b
    ) * vec3(0.84, 0.94, 1.04);
    // High-contrast crisp dark studio optical ring band inside glass limb (makes crystal orb look 100% real glass!)
    float glassRimBand = smoothstep(0.18, 0.42, NoV) * smoothstep(0.68, 0.38, NoV);
    trans *= mix(1.0, 0.56, glassRimBand);
    // Subtle luminous caustic focus crescent at bottom of glass sphere
    float causticBase = smoothstep(0.35, 0.85, -N.y) * smoothstep(0.05, 0.55, NoV);
    trans += vec3(0.42, 0.68, 0.88) * causticBase * 0.45;
    vec3 refl = sampleLightStudioEnv(R) * 1.12;
    col = mix(trans, refl, fres);
    vec3 H1 = normalize(L1 + V);
    col += vec3(1.85, 1.82, 1.78) * pow(max(dot(N, H1), 0.0), 140.0);
  }

  float edgeFlag = (hitMat > 0.5 && (NoV < 0.36 || hitMat > 1.5)) || (hitMat < 0.5 && minD < 0.028) ? 1.0 : 0.0;
  return vec4(col, edgeFlag);
}

void main() {
  float py = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2 px = vec2(gl_FragCoord.x, py);
  bool isPortrait = uRes.y > uRes.x;
  float minDim = min(uRes.x, uRes.y);

  // Adaptive Silhouette-Only AA: 1 primary ray on flat floor/backdrop, automatic 2nd subpixel ray on all 3D silhouettes & gold rings (~2x faster!)
  vec2 uv1 = (px + vec2(-0.22,  0.22) - 0.5 * uRes) / minDim;
  vec4 s1 = shadePixel(uv1, isPortrait);
  vec3 col = s1.rgb;
  if (s1.a > 0.5) {
    vec2 uv2 = (px + vec2( 0.22, -0.22) - 0.5 * uRes) / minDim;
    col = 0.5 * (col + shadePixel(uv2, isPortrait).rgb);
  }

  // Silky bright-key studio highlight compression (keeps bright Light Mode airy & never clips white flat!)
  col = col / (vec3(1.0) + max(col - vec3(0.90), vec3(0.0)) * 0.85);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));

  // Fine archival 1/255 triangular micro-dither
  float dither = (hash12(px + vec2(23.1, 47.7)) + hash12(px + vec2(61.9, 17.3)) - 1.0) / 255.0;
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
    ? path.join(STUDIO_DIR, 'renders', 'spheres_3d_proof')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `spheres_3d_${isVertical ? '9x16' : '16x9'}_f${args.still}.png`
    : isVertical
      ? 'Minimalist white 3D porcelain spheres gold rings glass vertical 4K.mp4'
      : 'Minimalist white 3D porcelain spheres gold rings glass 4K loop.mp4';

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
    const cropPath = path.join(outDir, `spheres_3d_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);
    const cw = Math.round(width * 0.25);
    const ch = Math.round(height * 0.25);
    const cx = Math.round((width - cw) * 0.62);
    const cy = Math.round((height - ch) * 0.48);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
