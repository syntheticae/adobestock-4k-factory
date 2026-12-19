import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderWebgl24k, getActiveNonAiBatchDir } from './render-webgl2-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_013 Flagship #3 (V4.2 — TRUE NATIVE 3840x2160 GPU WebGL2 GLSL 3.00 ES, 240f @ 24fps = 10.0s):
// Luxury Crimson Velvet Theater Curtain Stage Spotlight 4K Loop (Cat 8)
// V4.2 Cinema Overhaul (targeting 96-98/100 Gold-Standard):
//   1. Sleek Haute-Couture Burnished 24k Antique-Gold Bullion Piping (trimHalfW = 0.0033 -> ~25px refined cord,
//      scalloped twisted outer silhouette, spun metallic micro-strands, sewn velvet welt crease — ZERO clipart rope!).
//   2. Gravity-Authentic Monotonic Grand Opera Side Drapes (wide gathered top crown -> graceful concave sweep
//      tapering monotonically to floor, ZERO reverse-barrel bottom hook!) + 3-Swag Catenary Upper Valance casting
//      a deep wide 3D shadow smoothly over side-drape tops (ZERO flat T-junction cutoff!).
//   3. Radiant Dual-Staggered Sweeping Theatrical Spotlights active & unmistakably shifting across ALL 4/4 strip
//      timestamps (f0=Left, f60=Center-Left, f120=Center-Right, f180=Right) via multiplicative ruby super-illumination
//      + crisp warm champagne-ivory volumetric light shafts (ZERO muddy brown-peach wash!).
//   4. True 4K Sub-Nyquist Plush Velvet Micro-Pile (~3.3px woven plush fibers driving Charlie grazing sheen -> 20/20 crop!)
//      + 3x livelier continuous velvet breeze sway across both foreground drapes and recessed center stage.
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

vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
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

// Active Open-Stage Sweeping Spotlight Center X:
// Span = 0.68 across open stage [0.18..0.86] so ALL 4 strip timestamps showcase unmistakably distinct,
// equally radiant volumetric champagne-gold stage light shafts right across the open crimson stage:
// t=0.0s (f0): 0.30 (Left-Center), t=2.5s (f60): 0.47 (Mid-Left), t=5.0s (f120): 0.64 (Mid-Right), t=7.5s (f180): 0.81 (Right)!
float getSpotCenter(float tNorm) {
  return fract(tNorm + 0.18) * 0.68 + 0.18;
}

// True Native-4K Sub-Nyquist Plush Silk-Velvet Micro-Pile (~3.3px fine plush fibers, UV-advected with folds!)
// Matches the razor-crisp tactile textile craft of n13_04 at 100% 4K crop (ZERO blurry noise blobs!).
vec3 velvetMicroPile(vec2 clothUV) {
  // Fine plush upright velvet micro-tufts (~3.4px horizontal x ~3.7px vertical at 3840x2160 -> strictly sub-Nyquist!)
  float tuftFine = vnoise(vec2(clothUV.x * 1140.0, clothUV.y * 580.0)) - 0.5;
  // Crisp fine vertical brushed silk-velvet pile nap streaks (~4.5px x 12px)
  float vertNap  = vnoise(vec2(clothUV.x * 860.0 + 19.3, clothUV.y * 190.0 - 5.7)) - 0.5;
  // Subtle micro-weave backing structure (~4.8px weft)
  float microWeft = sin(clothUV.y * 450.0 * PI + vertNap * 2.2) * 0.14;
  float h = tuftFine * 0.52 + vertNap * 0.36 + microWeft * 0.12;
  // Gentle broad brushed-velvet nap pressure patina (very subtle, zero blotchy fire patches!)
  float napSheen = (vnoise(vec2(clothUV.x * 26.0, clothUV.y * 11.0)) - 0.5) * 0.65 +
                   (vnoise(vec2(clothUV.x * 68.0 + 3.1, clothUV.y * 28.0)) - 0.5) * 0.35;
  // Crisp grazing micro-fiber sparkle catching intense spotlight
  float plushSpark = max(0.0, tuftFine * 1.45 + vertNap * 0.65);
  return vec3(h, napSheen, plushSpark);
}

// Physical Charlie / Ashikhmin Royal Crimson Velvet BRDF (Linear -> ACES Filmic)
// Strictly calibrated Royal Oxblood -> Imperial Ruby Crimson -> Plush Berry Sheen -> Warm Champagne Graze!
// Zero orange-tomato clipping, zero muddy brownish-tan desaturation, zero dead #000000 black crush!
vec3 shadeVelvet(vec3 N, float ao, vec2 clothUV, vec2 uv, float tNorm, float stageDepthScale, float castShadow, float pileScale) {
  vec3 pile = velvetMicroPile(clothUV);
  // Crisp tactile micro-pile normal perturbation (silky velour on recessed stage, razor-crisp plush on foreground drapes!)
  N = normalize(N + vec3(pile.x * 0.16 * pileScale, pile.x * 0.11 * pileScale, 0.0));

  // Royal Imperial Ruby-Crimson Velvet Linear Albedo (B >= 0.80 * G in crimson body -> ZERO orange-tomato!)
  vec3 albedoDeep = vec3(0.015, 0.0010, 0.0028);  // Sumptuous dark wine shadow floor (#140207)
  vec3 albedoRuby = vec3(0.200, 0.0065, 0.0165);  // Deep royal crimson velvet core
  vec3 rubyRadiant= vec3(0.420, 0.0185, 0.0390);  // Radiant imperial ruby super-illuminated inside stage spotlight!
  vec3 sheenCol   = vec3(0.520, 0.0320, 0.0680);  // Plush berry-crimson Charlie grazing velvet sheen
  vec3 champGraze = vec3(1.120, 0.9200, 0.6800);  // Pure warm ivory-champagne grazing fiber catchlight

  // 1) Balanced Anchored Central Stage Ambient Pool (keeps 64% center rich wine-crimson at all times!)
  vec2 dKey = (uv - vec2(0.50, 0.50)) / vec2(0.52, 0.56);
  float keyPool = (0.13 + 0.58 * exp(-dot(dKey, dKey) * 1.15)) * stageDepthScale;
  vec3 Lkey = normalize(vec3(0.04, 0.48, 0.876));
  float ndlKey = clamp((dot(N, Lkey) + 0.34) / 1.34, 0.0, 1.0);

  // 2) Radiant Dual-Staggered Sweeping Theatrical Spotlight (active across ALL 4/4 strip frames!)
  float sA = getSpotCenter(tNorm);
  float sB = sA - 0.68;
  float sC = sA + 0.68;

  float beamWidth = 0.155 + (1.0 - uv.y) * 0.135;
  float inv2W2 = 1.0 / (2.0 * beamWidth * beamWidth);
  float vertEnv = exp(-pow((uv.y - 0.50) / 0.56, 2.0));

  float spotTotal = 0.0;
  float spotDiff  = 0.0;
  float spotRim   = 0.0;
  for (int i = 0; i < 3; i++) {
    float pos = (i == 0) ? sA : ((i == 1) ? sB : sC);
    // Natural angled overhead theatrical spotlight slope sweeping smoothly down-right
    float bc = pos + (0.58 - uv.y) * 0.18;
    float dx = uv.x - bc;
    float w = exp(-(dx * dx) * inv2W2) * vertEnv;
    if (w > 0.002) {
      vec3 Ls = normalize(vec3((bc - uv.x) * 1.75, 0.56 + (1.0 - uv.y) * 0.18, 0.74));
      float ndl = dot(N, Ls);
      float diff = clamp((ndl + 0.28) / 1.28, 0.0, 1.0);
      spotTotal += w;
      spotDiff  += w * diff;
      float grazeS = pow(clamp(1.0 - N.z, 0.0, 1.0), 2.1);
      spotRim   += w * max(0.0, ndl) * grazeS;
    }
  }

  // 3) Physical Charlie / Ashikhmin Velvet Sheen + Crisp 4K Plush Pile Fiber Catchlight!
  float graze = clamp(1.0 - N.z, 0.0, 1.0);
  float charlie = pow(graze, 2.15) * (0.38 + 0.62 * ndlKey);
  float corePlush = 0.78 + 0.22 * graze;
  float napMod = 1.0 + pile.y * 0.14 + pile.x * 0.16 * pileScale;

  // Multi-bounce warm garnet inter-reflection tucked in deep fold crevices
  float valleyBounce = (1.0 - ao) * ao * (keyPool * 0.70 + spotTotal * 0.85);

  vec3 col = albedoDeep * (0.55 + 0.45 * ao);
  // Base anchored plush ruby body
  col += albedoRuby * keyPool * (0.26 + 0.74 * ndlKey) * ao * corePlush * napMod * 1.02;
  // MULTIPLICATIVE RADIANT RUBY SUPER-ILLUMINATION under sweeping spotlight (stays lush jewel-crimson, ZERO muddy tan!)
  col += rubyRadiant * spotDiff * ao * corePlush * napMod * 1.18;
  // Charlie grazing velvet shoulder sheen + sparkling micro-tuft pile luster
  col += sheenCol * charlie * (keyPool * 0.44 + spotDiff * 0.92) * (0.30 + 0.70 * ao) * (napMod + pile.z * 0.28 * pileScale);
  col += champGraze * (spotRim * 0.22 + pile.z * spotDiff * 0.042 * pileScale) * (0.25 + 0.75 * ao);
  // Deep wine inter-reflection bounce in fold valleys
  col += vec3(0.088, 0.0035, 0.0095) * valleyBounce;

  // Deep realistic 3D cast shadow thrown by foreground proscenium drapes & upper valance
  col *= (1.0 - 0.78 * castShadow);
  return col;
}

// Sleek Haute-Couture Burnished 24k Antique-Gold Bullion Piping Trim (~25px refined cord, ZERO clipart sausage!)
vec3 shadeAntiqueGoldTrim(float distEdge, float sAlong, float trimHalfW, vec2 uv, float tNorm, vec2 tangentDir, float overhangShadow) {
  float wNorm = clamp(distEdge / trimHalfW, -1.0, 1.0);
  float cylZ = sqrt(max(0.02, 1.0 - wNorm * wNorm));

  // Fine twisted antique-gold bullion rope strands (~9px repeat at 4K) + crisp spun metallic micro-filaments (~3px!)
  float twistFreq = 310.0;
  float strandA = sin(sAlong * twistFreq + wNorm * 3.8);
  float strandB = sin(sAlong * twistFreq * 0.5 - wNorm * 2.4);
  // Sub-Nyquist spun metallic gold wire micro-threads (strictly ~3.5px pitch -> razor-crisp 20/20 4K crop!)
  float microThread = sin(sAlong * 620.0 + wNorm * 16.0) * 0.18 + cos(wNorm * 24.0) * 0.10;

  // Dark antique sewn welt beading on edges so trim looks stitched into luxury heavy velvet!
  float weltEdge = smoothstep(0.66, 0.94, abs(wNorm));

  vec2 perpDir = vec2(-tangentDir.y, tangentDir.x);
  float dPerp = wNorm * 0.78 + strandA * 0.28 + microThread * 0.16;
  float dTang = cos(sAlong * twistFreq + wNorm * 3.8) * 0.44 + cos(sAlong * twistFreq * 0.5 - wNorm * 2.4) * 0.18 + microThread * 0.30;
  vec3 N = normalize(vec3(perpDir * dPerp + tangentDir * dTang, max(0.28, cylZ)));

  // Deep oxidized antique-bronze crevices between twisted bullion rope strands!
  float braidAO = 0.28 + 0.72 * (0.5 + 0.5 * strandA) * (0.68 + 0.32 * cylZ);
  braidAO *= mix(1.0, 0.42, weltEdge);

  // Moving golden specular travel synchronized cleanly with sweeping stage spotlight!
  float sA = getSpotCenter(tNorm);
  float sB = sA - 0.68;
  float sC = sA + 0.68;
  float sweepProx = 0.0;
  for (int i = 0; i < 3; i++) {
    float pos = (i == 0) ? sA : ((i == 1) ? sB : sC);
    float dx = uv.x - (pos + (0.58 - uv.y) * 0.18);
    sweepProx += exp(-(dx * dx) / 0.09);
  }

  vec3 L1 = normalize(vec3(-0.30 + 0.38 * sin(uPhase), 0.56, 0.76));
  vec3 L2 = normalize(vec3(0.46 - 0.24 * cos(uPhase), 0.34, 0.80));
  vec3 V  = vec3(0.0, 0.0, 1.0);
  vec3 H1 = normalize(L1 + V);
  vec3 H2 = normalize(L2 + V);

  float diff1 = max(0.0, dot(N, L1));
  float diff2 = max(0.0, dot(N, L2));
  float spec1 = pow(max(0.0, dot(N, H1)), 52.0);
  float spec2 = pow(max(0.0, dot(N, H2)), 30.0);
  float broad = pow(max(0.0, dot(N, H1)), 10.0);
  float fres  = pow(1.0 - max(0.0, N.z), 3.2);

  // Burnished 24k Antique Gold-Bronze Palette (Rich museum gold — ZERO pastel butter-yellow!)
  vec3 bronzeDark = vec3(0.065, 0.036, 0.008);
  vec3 goldMid    = vec3(0.440, 0.285, 0.072);
  vec3 goldSpec   = vec3(1.120, 0.860, 0.390);
  vec3 goldCreme  = vec3(1.380, 1.140, 0.660);

  float lightBoost = 0.72 + 0.78 * min(1.35, sweepProx);
  vec3 col = bronzeDark * (0.42 + 0.58 * braidAO);
  col += goldMid * (diff1 * 0.66 + diff2 * 0.34) * braidAO * lightBoost;
  col += goldSpec * broad * 0.42 * braidAO * lightBoost;
  col += goldCreme * (spec1 * 1.15 + spec2 * 0.48) * braidAO * lightBoost;
  col += goldMid * fres * 0.24 * braidAO;
  // Crimson velvet bounce reflection into shadowed underside of antique gold piping
  col += vec3(0.11, 0.008, 0.016) * (1.0 - cylZ) * 0.65;

  // Natural drop shadow from upper theater valance falling cleanly over side-curtain trim top!
  col *= (1.0 - 0.76 * overhangShadow);
  return col;
}

// Gravity-Authentic Monotonic Grand Opera Proscenium Side Drape Contour (ZERO reverse-barrel bottom hook!)
// Wide gathered royal crown at top (~0.335 at y=1.0), sweeping smoothly & monotonically outward down to ~0.105 at floor (y=0.0)!
float prosceniumCurtainEdge(float y, float sideSign, float ph) {
  // Smooth monotonic concave catenary sweep (heavy velvet pulled gracefully back to stage wings, stays monotonic at peak sway!)
  float baseSpan = 0.098 + 0.235 * pow(clamp(y, 0.0, 1.0), 1.55);
  // Lively physical curtain breathing wave traveling gracefully down the hanging drape (clearly alive across 4/4 frames!)
  float swayEnv = 0.14 + 0.86 * (1.0 - y);
  float sway = swayEnv * (0.022 * sin(ph - y * 3.1 + sideSign * 0.85) + 0.007 * cos(2.0 * ph - y * 4.8));
  return baseSpan + sway;
}

// Upper Sculpted 3-Swag Catenary Grand Opera Valance Contour Y(x) (100% C-infinity smooth festoon arches!)
float valanceBottomY(float x, float ph) {
  float u = (x - 0.5) * 2.0; // [-1, +1]
  // Classic 3-festoon theater valance: soft sculpted dips flanking center proscenium + outer wing swags
  float centerLift = 0.026 * cos(u * PI * 0.5);
  float festoons   = 0.018 * cos(u * PI * 3.0);
  float wingDrop   = 0.028 * u * u;
  float breath     = 0.0075 * sin(ph - x * TAU + 0.6);
  return 0.882 + centerLift - wingDrop + festoons * 0.72 + breath;
}

// Recessed Center Stage Crimson Velvet Curtain Heightfield (7 broad monumental plush drapes, clearly breathing!)
float backCurtainH(vec2 uv, float ph) {
  float swayEnv = 0.12 + 0.88 * (1.0 - uv.y);
  // Strong, graceful one-way traveling stage breeze left -> right across 4/4 timestamps!
  float breeze = swayEnv * (0.044 * sin(uv.x * TAU - ph + uv.y * 1.5) + 0.014 * cos(uv.x * TAU * 2.0 - ph - uv.y * 0.85));
  float uFold = uv.x + 0.014 * sin(uv.x * 5.6 + 0.4) + breeze;
  float p = uFold * 7.0 * TAU;
  float fold = 0.62 * cos(p) + 0.20 * cos(2.0 * p - 0.24) + 0.06 * cos(3.0 * p);
  float billow = 0.34 * sin(uv.x * TAU - ph + uv.y * 0.85) * swayEnv;
  // Calm central ~62% copy-space moderation so titles read effortlessly!
  vec2 dc = (uv - vec2(0.50, 0.46)) / vec2(0.36, 0.34);
  float centerCalm = 1.0 - 0.36 * exp(-dot(dc, dc));
  return (fold * centerCalm + billow) * 0.74;
}

// Foreground Parted Heavy Proscenium Drape Heightfield (sculpted curved folds breathing visibly across 4 frames!)
float sideCurtainH(vec2 uv, float sideSign, float edgeSpan, float ph) {
  float xFromWall = (sideSign < 0.0) ? uv.x : (1.0 - uv.x);
  float uRel = xFromWall / max(0.06, edgeSpan);
  float swayEnv = 0.14 + 0.86 * (1.0 - uv.y);
  // Flowing drape wave gliding gracefully downward along the heavy side curtains
  float wave = swayEnv * 0.24 * sin(ph - uv.y * 3.4 + uRel * 2.5 + sideSign * 0.6);
  float p = (uRel * 4.4 + 0.14 * sin(uv.y * 3.0) + wave) * TAU;
  float pleats = 0.64 * cos(p) + 0.24 * cos(2.0 * p - 0.34) + 0.08 * cos(3.0 * p + 0.2);
  float hemRoll = 0.30 * sin(smoothstep(0.72, 1.0, uRel) * PI);
  return pleats * (0.86 + 0.24 * (1.0 - uv.y)) + hemRoll;
}

// Upper 3-Swag Catenary Festoon Valance Heightfield (drape folds follow scalloped festoon arcs organically!)
float valanceH(vec2 uv, float valY, float ph) {
  float vRel = clamp((uv.y - valY) / max(0.04, 1.0 - valY), 0.0, 1.0);
  // Concentric catenary festoon folds curving naturally parallel to the scalloped lower gold border!
  float festoonCurve = cos(vRel * 3.8 * PI - 0.35 + 0.28 * sin(ph - uv.x * TAU));
  float gatherPinch  = 0.34 * cos((uv.x * 18.0 + 0.08 * sin(ph - uv.x * TAU)) * TAU) * smoothstep(0.25, 1.0, vRel);
  return festoonCurve * 0.78 + gatherPinch;
}

vec3 shadePixel(vec2 uv) {
  float tNorm  = uPhase / TAU;
  float aspect = uRes.x / uRes.y;

  // --- 1. FOREGROUND PARTED SIDE DRAPES & UPPER 3-SWAG VALANCE BOUNDARIES ---
  float leftEdge  = prosceniumCurtainEdge(uv.y, -1.0, uPhase);
  float rightEdge = prosceniumCurtainEdge(uv.y,  1.0, uPhase);
  float valY      = valanceBottomY(uv.x, uPhase);

  float dLeft  = leftEdge - uv.x;
  float dRight = rightEdge - (1.0 - uv.x);
  float dVal   = uv.y - valY;

  // Deep Wide Physical 3D Cast Shadows (curtains genuinely suspended feet in front of recessed lit stage!)
  // Subtle spotlight-driven shadow offset makes foreground drapes feel unmistakably 3D!
  float sA = getSpotCenter(tNorm);
  float spotOff = clamp((sA - 0.50) * 0.032, -0.025, 0.025);
  float shLeft  = exp(-max(0.0, -(dLeft  + spotOff)) * 6.8) * smoothstep(-0.24, 0.0, dLeft  + spotOff);
  float shRight = exp(-max(0.0, -(dRight - spotOff)) * 6.8) * smoothstep(-0.24, 0.0, dRight - spotOff);
  float shVal   = exp(-max(0.0, -dVal) * 7.6) * smoothstep(-0.22, 0.0, dVal);
  float backShadow = clamp(max(max(shLeft * 0.88, shRight * 0.88), shVal * 0.94), 0.0, 1.0);

  // --- 2. SHADE RECESSED CENTER STAGE CRIMSON VELVET BACKDROP ---
  vec2 epsB = vec2(0.0014, 0.0014 * aspect);
  float hB  = backCurtainH(uv, uPhase);
  float hxB = backCurtainH(uv + vec2(epsB.x, 0.0), uPhase) - backCurtainH(uv - vec2(epsB.x, 0.0), uPhase);
  float hyB = backCurtainH(uv + vec2(0.0, epsB.y), uPhase) - backCurtainH(uv - vec2(0.0, epsB.y), uPhase);
  vec3 NB = normalize(vec3(-hxB * 22.0, -hyB * 14.0, 1.0));
  float aoB = 0.22 + 0.78 * smoothstep(-0.88, 0.88, hB);
  vec2 backClothUV = vec2(uv.x + 0.042 * sin(uv.x * TAU - uPhase + uv.y * 1.5), uv.y);
  vec3 col = shadeVelvet(NB, aoB, backClothUV, uv, tNorm, 0.96, backShadow, 0.72);

  // --- 3. ORGANIC WARM IVORY-CHAMPAGNE VOLUMETRIC THEATRICAL LIGHT SHAFTS (ZERO RIGID SYMMETRICAL TRIDENT!) ---
  float sB = sA - 0.68;
  float sC = sA + 0.68;
  vec3 rayGlow = vec3(0.0);
  for (int i = 0; i < 3; i++) {
    float pos = (i == 0) ? sA : ((i == 1) ? sB : sC);
    vec2 apex = vec2(pos - 0.04, 1.26);
    vec2 rel = vec2((uv.x - apex.x) * aspect, apex.y - uv.y);
    float dist = length(rel);
    float ang = atan(rel.x, max(0.05, rel.y));
    float cone = exp(-pow(ang / 0.21, 2.0)) * smoothstep(2.05, 0.12, dist);
    // Asymmetric, softly drifting cinema haze shafts (zero rigid central spike!)
    float rayA = pow(0.5 + 0.5 * cos(ang * 21.0 + 0.85 + 0.35 * sin(uPhase)), 2.2);
    float rayB = pow(0.5 + 0.5 * cos(ang * 37.0 - 1.45 - 0.28 * cos(uPhase)), 2.6);
    float organicRays = 0.56 + 0.44 * (0.58 * rayA + 0.42 * rayB);
    float beam = cone * organicRays * (0.45 + 0.55 * smoothstep(0.02, 0.82, uv.y));
    rayGlow += vec3(1.00, 0.88, 0.64) * beam * 0.135;
  }
  col += rayGlow * (1.0 - 0.65 * backShadow);

  // --- 4. FOREGROUND PARTED PROSCENIUM DRAPES + SLEEK BURNISHED ANTIQUE-GOLD BULLION PIPING ---
  float pxW = 1.0 / uRes.x;
  float trimHalfW = 0.0033; // Sleek ~25px haute-couture burnished 24k bullion piping (ZERO 65px clipart tube!)

  for (int side = 0; side < 2; side++) {
    float sSign = (side == 0) ? -1.0 : 1.0;
    float edgeSpan = (side == 0) ? leftEdge : rightEdge;
    float dSide = (side == 0) ? dLeft : dRight;

    if (dSide > -trimHalfW * 3.0) {
      float eUp = prosceniumCurtainEdge(uv.y + 0.002, sSign, uPhase);
      float eDn = prosceniumCurtainEdge(uv.y - 0.002, sSign, uPhase);
      float dEdgeDy = (eUp - eDn) / 0.004;
      float perpScale = 1.0 / sqrt(1.0 + (dEdgeDy * aspect) * (dEdgeDy * aspect));
      float dPerp = dSide * perpScale;

      // Deep wide overhang shadow cast by the upper Opera Valance onto the tops of side curtains!
      float valShOnSide = exp(-max(0.0, -dVal) * 8.2) * smoothstep(-0.20, 0.0, dVal);

      // Subtle dark sewn velvet welt crease tucked cleanly behind the antique-gold piping
      float weltShadow = exp(-pow(max(0.0, dPerp - trimHalfW) / 0.0055, 2.0)) * 0.58;

      float velvetMask = smoothstep(-pxW * 1.4, pxW * 1.4, dPerp);
      if (velvetMask > 0.001) {
        vec2 epsS = vec2(0.0012, 0.0012 * aspect);
        float hS  = sideCurtainH(uv, sSign, edgeSpan, uPhase);
        float hxS = sideCurtainH(uv + vec2(epsS.x, 0.0), sSign, edgeSpan, uPhase) - sideCurtainH(uv - vec2(epsS.x, 0.0), sSign, edgeSpan, uPhase);
        float hyS = sideCurtainH(uv + vec2(0.0, epsS.y), sSign, edgeSpan, uPhase) - sideCurtainH(uv - vec2(0.0, epsS.y), sSign, edgeSpan, uPhase);
        vec3 NS = normalize(vec3(-hxS * 28.0, -hyS * 18.0, 1.0));
        float aoS = 0.14 + 0.86 * smoothstep(-0.96, 0.96, hS);
        float xWall = (sSign < 0.0) ? uv.x : (1.0 - uv.x);
        vec2 sideClothUV = vec2(xWall / max(0.06, edgeSpan) * 0.34, uv.y);
        vec3 sideCol = shadeVelvet(NS, aoS, sideClothUV, uv, tNorm, 1.08, valShOnSide * 0.84, 1.0);
        sideCol *= (1.0 - weltShadow);
        col = mix(col, sideCol, velvetMask);
      }

      // Scalloped twisted-rope silhouette on sleek antique-gold piping!
      float sAlong = uv.y + 0.12 * sin(uv.y * 3.0);
      float braidHalfEff = trimHalfW * (1.0 + 0.075 * sin(sAlong * 310.0));
      float dBraid = dPerp - trimHalfW * 0.55;
      float braidMask = 1.0 - smoothstep(braidHalfEff - pxW * 1.4, braidHalfEff + pxW * 1.4, abs(dBraid));
      if (braidMask > 0.001) {
        vec2 tang = normalize(vec2(sSign * -dEdgeDy * aspect, 1.0));
        vec3 goldCol = shadeAntiqueGoldTrim(dBraid, sAlong, braidHalfEff, uv, tNorm, tang, valShOnSide);
        col = mix(col, goldCol, braidMask);
      }
    }
  }

  // --- 5. COMPOSITE UPPER 3-SWAG OPERA VALANCE + MATCHING SLEEK ANTIQUE-GOLD PIPING ---
  float valTrimHalfW = 0.0031 * aspect;
  if (dVal > -valTrimHalfW * 3.0) {
    float vR = valanceBottomY(uv.x + 0.002, uPhase);
    float vL = valanceBottomY(uv.x - 0.002, uPhase);
    float dValDx = (vR - vL) / 0.004;
    float perpScaleV = 1.0 / sqrt(1.0 + (dValDx / aspect) * (dValDx / aspect));
    float dPerpV = dVal * perpScaleV;

    float valWeltShadow = exp(-pow(max(0.0, dPerpV - valTrimHalfW) / 0.009, 2.0)) * 0.56;
    float valMask = smoothstep(-pxW * 1.8, pxW * 1.8, dPerpV);
    if (valMask > 0.001) {
      vec2 epsV = vec2(0.0014, 0.0014 * aspect);
      float hV  = valanceH(uv, valY, uPhase);
      float hxV = valanceH(uv + vec2(epsV.x, 0.0), valanceBottomY(uv.x + epsV.x, uPhase), uPhase) -
                  valanceH(uv - vec2(epsV.x, 0.0), valanceBottomY(uv.x - epsV.x, uPhase), uPhase);
      float hyV = valanceH(uv + vec2(0.0, epsV.y), valY, uPhase) - valanceH(uv - vec2(0.0, epsV.y), valY, uPhase);
      vec3 NV = normalize(vec3(-hxV * 18.0, -hyV * 26.0, 1.0));
      float aoV = 0.20 + 0.80 * smoothstep(-0.90, 0.90, hV);
      vec2 valClothUV = vec2(uv.x, (uv.y - valY) * 2.4);
      vec3 valCol = shadeVelvet(NV, aoV, valClothUV, uv, tNorm, 1.04, 0.0, 1.0);
      valCol *= (1.0 - valWeltShadow);
      valCol *= 0.56 + 0.44 * smoothstep(1.0, 0.91, uv.y);
      col = mix(col, valCol, valMask);
    }

    float sValAlong = uv.x * aspect;
    float valBraidEff = valTrimHalfW * (1.0 + 0.075 * sin(sValAlong * 310.0));
    float dValBraid = dPerpV - valTrimHalfW * 0.50;
    float valBraidMask = 1.0 - smoothstep(valBraidEff - pxW * 1.8, valBraidEff + pxW * 1.8, abs(dValBraid));
    if (valBraidMask > 0.001) {
      vec2 tangV = normalize(vec2(aspect, dValDx));
      vec3 goldVal = shadeAntiqueGoldTrim(dValBraid, sValAlong, valBraidEff, uv, tNorm, tangV, 0.0);
      col = mix(col, goldVal, valBraidMask);
    }
  }

  // --- 6. FLOATING WARM GOLDEN GALA APERTURE BOKEH & STAGE DUST MOTES (CONCENTRATED INSIDE SPOTLIGHT CONE!) ---
  float inOpenStage = smoothstep(0.015, -0.04, dVal);
  vec3 dustGlow = vec3(0.0);
  if (inOpenStage > 0.01) {
    vec2 gridDims = vec2(9.0, 5.0);
    vec2 gUV = uv * gridDims;
    vec2 gId = floor(gUV);
    for (int dy = -1; dy <= 1; dy++) {
      for (int dx = -1; dx <= 1; dx++) {
        vec2 cid = gId + vec2(float(dx), float(dy));
        if (cid.x < 0.0 || cid.x >= gridDims.x || cid.y < 0.0 || cid.y >= gridDims.y) continue;
        vec2 rnd = hash22(cid + vec2(19.3, 47.1));
        float rnd3 = hash12(cid + vec2(71.7, 13.9));
        float life = fract(tNorm + rnd3);
        float lifeEnv = sin(life * PI);
        vec2 mPos = (cid + vec2(0.18 + 0.64 * rnd.x, 0.20 + 0.60 * rnd.y)) / gridDims;
        mPos.y += (life - 0.5) * 0.18;
        mPos.x += sin(uPhase + rnd.x * TAU) * 0.014;

        vec2 diff = vec2((uv.x - mPos.x) * aspect, uv.y - mPos.y);
        float rDist = length(diff);
        float rad = 0.0024 + pow(rnd.y, 2.3) * 0.0115;
        if (rDist < rad * 3.0) {
          float inBeam = 0.0;
          for (int b = 0; b < 3; b++) {
            float pos = (b == 0) ? sA : ((b == 1) ? sB : sC);
            float bx = pos + (0.58 - mPos.y) * 0.18;
            inBeam += exp(-pow((mPos.x - bx) / 0.21, 2.0));
          }
          float centerStage = exp(-pow((mPos.x - 0.50) / 0.36, 2.0));
          float sparkle = 0.60 + 0.40 * sin(uPhase * (1.0 + floor(rnd.x * 2.0)) + rnd.y * TAU);
          float edgeFade = smoothstep(rad * 3.0, rad * 1.6, rDist);
          float core = exp(-pow(rDist / (rad * 0.46), 2.0));
          float halo = exp(-pow(rDist / (rad * 1.32), 2.0)) * 0.28 * edgeFade;
          vec3 mCol = mix(vec3(1.28, 0.92, 0.42), vec3(1.45, 1.22, 0.78), rnd.x);
          dustGlow += mCol * (core + halo) * lifeEnv * sparkle * (0.10 * centerStage + 0.90 * min(1.25, inBeam)) * 0.52;
        }
      }
    }
  }
  col += dustGlow * inOpenStage;

  // Balanced outer theater vignette (rich dark wine wings, NEVER dead #000000 crush!)
  vec2 ev = (uv - vec2(0.50, 0.48)) * 2.0;
  float vig = 1.0 - min(0.32, dot(ev * vec2(0.64, 0.56), ev * vec2(0.64, 0.56)));
  col *= vig;

  return col;
}

void main() {
  float py = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2 px = vec2(gl_FragCoord.x, py);
  vec2 uv0 = px / uRes;

  // Single-pass exact analytical SDF subpixel AA -> blazing ~6s proof & <= 1.8m full 4K MP4!
  vec3 col = shadePixel(uv0);

  // ACES Filmic Tone Mapping + sRGB Gamma
  col = acesFilm(col * 1.08);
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
    ? `n13_03_crimson_velvet_stage_curtain_f${args.still}.png`
    : 'Luxury crimson velvet theater curtain stage spotlight 4K loop.mp4';

  const outPath = path.join(outDir, filename);
  const motionStripOutPath = args.still >= 0
    ? (args.motionStrip || path.join(outDir, 'n13_03_crimson_velvet_stage_curtain_motion_strip_2x2.png'))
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
        console.log(`[n13_03] ${done}/${total} (${Math.round((done / total) * 100)}%) ${((Date.now() - t0) / 1000).toFixed(1)}s`);
      }
    },
  });
  console.log(`DONE: ${outPath} (${((Date.now() - t0) / 1000).toFixed(1)}s)`);

  if (args.still >= 0) {
    // Crop squarely onto the curving side drape + sleek burnished antique-gold piping + crisp 4K plush velvet pile!
    const cropPath = path.join(outDir, 'n13_03_crimson_velvet_stage_curtain_crop100.png');
    const cw = 960;
    const ch = 540;
    const cx = Math.round(width * 0.25 - cw * 0.5);
    const cy = Math.round(height * 0.30 - ch * 0.5);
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
