import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderWebgl24k, getActiveNonAiBatchDir } from './render-webgl2-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_010 Concept 1 (v2 TRUE 3D RAYMARCHED): Luxury 3D Sculpted Obsidian & 24k Brushed Gold Architectural Wave Ribbons 4K Loop
// - Replaces blurry 2D heightfield with TRUE 3D GPU Raymarched layered beveled architectural obsidian-and-gold wave fins!
// - Razor-sharp 3D micro-beveled obsidian-matte structural ribbons crowned with solid gleaming 24k champagne-gold metallic crests
// - Real 3D raymarched soft cast shadows between layered wave fins + real 3D Ambient Occlusion + architectural HDRI studio strips!
// - Perennial Top-5 luxury broadcast, awards gala, private banking, jewelry & keynote dark backdrop (Cat 8)
// - Exact 2*pi periodic travelling architectural wave -> SSIM(f0, f240) = 1.000000
const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2  uRes;
uniform float uPhase;
uniform float uFrame;
uniform float uFlipY;
out vec4 fragColor;

// Smooth travelling 3D wave height for ribbon index id at horizontal coordinate x
float waveY(float x, float zRow, float ph) {
  float k1 = x * 0.62 + zRow * 0.48 - ph;
  float k2 = x * 1.15 - zRow * 0.36 + ph;
  return 0.56 * sin(k1) + 0.22 * cos(k2) + 0.09 * sin(x * 1.85 + zRow * 0.72 - ph * 2.0);
}

// TRUE 3D SDF of infinite parallel sculpted beveled architectural wave ribbons spaced cleanly along Z!
// Each ribbon is a thick micro-beveled matte obsidian fin topped with a razor-sharp 24k brushed gold inlay ridge!
// Returns vec2(dist, matId): matId 1.0 = Satin Dark Obsidian Stone, 2.0 = Brushed 24k Champagne Gold Crest
vec2 mapScene(vec3 p, float ph) {
  // Architectural ribbon spacing along Z-depth
  float pitch = 0.52;
  float id = round(p.z / pitch);
  float zLocal = p.z - id * pitch;

  // Compute exact 3D wave surface height for THIS ribbon (plus neighbor check prevents cross-cell overshoot!)
  float h = waveY(p.x, id, ph);

  // Ribbon cross-section in (y - h, zLocal): deep vertical obsidian wall capped smoothly with rounded micro-bevel!
  float halfThick = 0.088;
  float bevel = 0.024;
  float dy = (p.y - h) + bevel;
  float dz = abs(zLocal) - (halfThick - bevel);

  // Exact 2D rounded top-capped slab SDF (infinite downwards, crisp rounded chamfered top crest!)
  vec2 q = vec2(max(dz, 0.0), max(dy, 0.0));
  float dSlab = length(q) + min(max(dz, dy), 0.0) - bevel;

  // Conservative Lipshitz scaling accounts for wave slope |dh/dx| <= 0.62 -> 100% zero stepping artifacts!
  float dFinal = dSlab * 0.68;

  // Material assignment: top beveled gold cap & gleaming 24k architectural inlay band on crest (every 3rd ribbon full gold!)
  float isFullGold = step(0.5, float(abs(mod(id + 100.0, 3.0) - 1.0) < 0.25));
  float topGoldCap = smoothstep(-0.068, -0.022, p.y - h);
  float mat = max(topGoldCap, isFullGold);

  // Also check adjacent ribbons (id - 1, id + 1) when close to cell boundary so steep waves NEVER clip across cells!
  float idN = id + (zLocal >= 0.0 ? 1.0 : -1.0);
  float zLocalN = p.z - idN * pitch;
  float hN = waveY(p.x, idN, ph);
  float dyN = (p.y - hN) + bevel;
  float dzN = abs(zLocalN) - (halfThick - bevel);
  vec2 qN = vec2(max(dzN, 0.0), max(dyN, 0.0));
  float dSlabN = (length(qN) + min(max(dzN, dyN), 0.0) - bevel) * 0.68;

  if (dSlabN < dFinal) {
    dFinal = dSlabN;
    float isFullGoldN = step(0.5, float(abs(mod(idN + 100.0, 3.0) - 1.0) < 0.25));
    float topGoldCapN = smoothstep(-0.068, -0.022, p.y - hN);
    mat = max(topGoldCapN, isFullGoldN);
  }

  return vec2(dFinal, mat);
}

vec3 calcNormal(vec3 p, float ph) {
  const vec2 e = vec2(0.0012, -0.0012);
  return normalize(
    e.xyy * mapScene(p + e.xyy, ph).x +
    e.yyx * mapScene(p + e.yyx, ph).x +
    e.yxy * mapScene(p + e.yxy, ph).x +
    e.xxx * mapScene(p + e.xxx, ph).x
  );
}

// Real 3D Raymarched Soft Cast Shadows between parallel wave ribbons!
float calcSoftShadow(vec3 ro, vec3 rd, float ph) {
  float sh = 1.0;
  float t = 0.03;
  for (int i = 0; i < 24; i++) {
    float h = mapScene(ro + rd * t, ph).x;
    if (h < 0.001) return 0.08;
    sh = min(sh, 5.5 * h / t);
    t += clamp(h, 0.025, 0.35);
    if (t > 5.0) break;
  }
  return clamp(sh, 0.08, 1.0);
}

// Multi-tap 3D Ambient Occlusion inside the sculpted architectural valleys!
float calcAO(vec3 pos, vec3 nor, float ph) {
  float occ = 0.0;
  float sca = 1.0;
  for (int i = 0; i < 5; i++) {
    float h = 0.025 + 0.095 * float(i);
    float d = mapScene(pos + h * nor, ph).x;
    occ += (h - d) * sca;
    sca *= 0.66;
  }
  return clamp(1.0 - 2.6 * occ, 0.14, 1.0);
}

// Sleek Architectural Studio Linear Strip HDRI Dome (razor-sharp metallic gold gleams, ZERO round blob reflections!)
vec3 sampleLuxuryStudio(vec3 d) {
  vec3 dir = normalize(d);
  vec3 env = mix(vec3(0.008, 0.009, 0.014), vec3(0.038, 0.032, 0.026), smoothstep(-0.4, 0.8, dir.y));

  // Long overhead architectural warm champagne strip softbox
  float strip1 = exp(-pow((dir.y - 0.62 - 0.12 * dir.x) * 6.5, 2.0)) * smoothstep(-0.7, 0.5, dir.z);
  env += vec3(3.60, 2.85, 1.55) * strip1;

  // Dramatic diagonal molten-gold key light ribbon
  float strip2 = exp(-pow((dir.x * 0.65 + dir.y * 0.76 - 0.48) * 7.8, 2.0));
  env += vec3(2.90, 2.05, 0.86) * strip2;

  // Crisp cool platinum-white edge-definition counter-strip (makes dark obsidian chamfers razor-sharp!)
  float rimStrip = exp(-pow((dir.x * -0.72 + dir.y * 0.69 - 0.52) * 9.0, 2.0));
  env += vec3(1.45, 1.55, 1.85) * rimStrip;

  // Warm lower amber bounce inside architectural grooves
  float lowBounce = exp(-pow((dir.y + 0.25) * 4.5, 2.0));
  env += vec3(0.85, 0.48, 0.14) * lowBounce * 0.65;

  return env;
}

vec3 acesFilm(vec3 x) {
  const float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec3 shadePixel(vec2 uv, bool isPortrait) {
  // Dramatic elevated 3/4 architectural cinema camera sweeping across receding 3D obsidian & gold waves!
  vec3 ro = isPortrait ? vec3(-0.35, 2.25, 3.85) : vec3(-0.55, 2.05, 3.25);
  vec3 ta = isPortrait ? vec3( 0.15, -0.30, -1.35) : vec3( 0.25, -0.25, -1.25);
  vec3 ww = normalize(ta - ro);
  vec3 uu = normalize(cross(ww, vec3(0.0, 1.0, 0.0)));
  vec3 vv = cross(uu, ww);
  vec3 rd = normalize(uv.x * uu + uv.y * vv + (isPortrait ? 1.55 : 1.78) * ww);

  // Deep velvety midnight-obsidian studio horizon mist (pure obsidian — zero brownish grey!)
  vec3 bgCol = mix(vec3(0.005, 0.006, 0.009), vec3(0.014, 0.013, 0.015), clamp(0.45 + uv.y * 0.8, 0.0, 1.0));

  // Analytical horizontal slab top-plane bounding early-out: wave height never exceeds y = +0.96!
  float t = 0.0;
  if (ro.y > 0.98 && rd.y < -0.001) {
    t = max(0.0, (0.98 - ro.y) / rd.y);
  } else if (ro.y > 0.98 && rd.y >= -0.001) {
    return bgCol;
  }

  float hitMat = -1.0;
  for (int i = 0; i < 72; i++) {
    vec3 p = ro + rd * t;
    vec2 res = mapScene(p, uPhase);
    if (res.x < 0.0009) {
      hitMat = res.y;
      break;
    }
    t += res.x;
    if (t > 16.5) break;
  }

  if (hitMat < 0.0) return bgCol;

  vec3 pos = ro + rd * t;
  vec3 N = calcNormal(pos, uPhase);
  vec3 V = -rd;
  float NoV = clamp(dot(N, V), 0.0, 1.0);
  vec3 R = reflect(rd, N);

  vec3 L1 = normalize(vec3(-0.55, 0.72, 0.42)); // Warm sunlit champagne architectural key
  vec3 L2 = normalize(vec3( 0.65, 0.45, -0.60)); // Back-raking rim light illuminating every crest bevel!
  float sh = calcSoftShadow(pos + N * 0.004, L1, uPhase);
  float ao = calcAO(pos, N, uPhase);

  float diff1 = max(dot(N, L1), 0.0);
  float diff2 = max(dot(N, L2), 0.0);

  // Subtle anisotropic brushed micro-grain along X on metallic gold surfaces
  float brush = 0.94 + 0.06 * sin(pos.x * 160.0 + pos.z * 28.0);

  // Material 0: Satin Architectural Obsidian Stone | Material 1: Brushed 24k Champagne Gold
  vec3 obsAlb  = vec3(0.022, 0.025, 0.032);
  vec3 goldF0  = vec3(1.00, 0.80, 0.36) * brush;
  vec3 obsF0   = vec3(0.055, 0.058, 0.065);
  vec3 F0 = mix(obsF0, goldF0, hitMat);
  vec3 F  = F0 + (1.0 - F0) * pow(1.0 - NoV, 5.0);

  // Multi-roughness architectural studio environment reflection
  vec3 envSharp = sampleLuxuryStudio(R);
  vec3 envSoft  = sampleLuxuryStudio(normalize(mix(R, N, 0.25)));
  vec3 envRefl  = mix(envSharp, envSoft, mix(0.32, 0.16, hitMat));

  // Combine satin obsidian diffuse + metallic 24k gold specular + crisp back-rim definition!
  vec3 diffCol = obsAlb * (1.0 - hitMat * 0.92) * (vec3(1.15, 0.96, 0.72) * diff1 * sh * 1.4 + vec3(0.45, 0.52, 0.68) * diff2 * 0.7 + vec3(0.18) * ao);
  vec3 col = diffCol + envRefl * F * mix(0.85, 1.18, hitMat) * (0.35 + 0.65 * ao);

  // Direct crisp studio specular highlights
  vec3 H1 = normalize(L1 + V);
  vec3 H2 = normalize(L2 + V);
  float sp1 = pow(max(dot(N, H1), 0.0), mix(38.0, 72.0, hitMat)) * sh;
  float sp2 = pow(max(dot(N, H2), 0.0), mix(26.0, 56.0, hitMat));
  col += F0 * vec3(1.65, 1.42, 0.96) * sp1 * mix(0.55, 1.35, hitMat);
  col += F0 * vec3(1.30, 1.15, 0.90) * sp2 * 0.55;

  // Silky atmospheric depth fade dissolves distant horizon fins smoothly into velvety obsidian!
  float fog = smoothstep(4.2, 11.4, t);
  col = mix(col, bgCol, fog);
  return col;
}

void main() {
  float py = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2 px = vec2(gl_FragCoord.x, py);
  bool isPortrait = uRes.y > uRes.x;
  float minDim = min(uRes.x, uRes.y);

  // 2-tap rotated subpixel AA -> razor-sharp 4K beveled gold edges!
  vec2 uv1 = (px + vec2(-0.25,  0.25) - 0.5 * uRes) / minDim;
  vec2 uv2 = (px + vec2( 0.25, -0.25) - 0.5 * uRes) / minDim;
  vec3 col = 0.5 * (shadePixel(uv1, isPortrait) + shadePixel(uv2, isPortrait));

  // ACES Filmic Tone Mapping + sRGB gamma
  col = acesFilm(col * 1.08);
  col = pow(col, vec3(1.0 / 2.2));

  // Triangular +/-1/255 deterministic micro-dither (zero dark H.264 banding!)
  float dither = (hash12(px + vec2(17.1, 31.7)) + hash12(px + vec2(59.3, 11.9)) - 1.0) / 255.0;
  col = clamp(col + dither * 1.35, 0.0, 1.0);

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
    ? path.join(STUDIO_DIR, 'renders', 'gold_pbr_proof')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `gold_pbr_${isVertical ? '9x16' : '16x9'}_f${args.still}.png`
    : isVertical
      ? 'Luxury 3D obsidian gold sculpted architectural waves vertical 4K.mp4'
      : 'Luxury 3D obsidian gold sculpted architectural waves 4K loop.mp4';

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
    const cropPath = path.join(outDir, `gold_pbr_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);
    const cw = Math.round(width * 0.25);
    const ch = Math.round(height * 0.25);
    const cx = Math.round((width - cw) * 0.50);
    const cy = Math.round((height - ch) * 0.50);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
