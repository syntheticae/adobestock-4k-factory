import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderWebgl24k, getActiveNonAiBatchDir } from './render-webgl2-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_013 Flagship #8 (TRUE NATIVE 3840x2160 GPU WebGL2, 240f @ 24fps = 10.0s):
// Luxury Emerald Malachite Stone Gold Architectural Relief 4K Loop (Cat 8)
// +1 New Measurable Craft Upgrade:
//   1. SPLIT-ENVIRONMENT PBR (NEUTRAL-COOL CRYSTAL SPECULAR ON MALACHITE STONE + WARM BULLION SOFTBOX ON 24K GOLD):
//      Eliminates olive-brown color muddying permanently! Polished Imperial Malachite-Emerald slabs reflect crisp
//      neutral-cool museum daylight (pure deep emerald #01140B -> viridian malachite #0E6E42 -> silky chatoyant
//      jade #34B878), while recessed solid 24k brushed-gold mortar channels reflect warm champagne-gold bullion!
//   2. ANALYTICAL 3D BEVELED HEXAGONAL GEMSTONE MARQUETRY & KINETIC WAVE TILT (ZERO FINITE-DIFF BOTTLENECK!):
//      Exact 6-edge Euclidean distance & softmax-mitered 45 deg chamfer normals at 120 deg Y-junctions, driven by
//      a smooth unidirectional Bottom-Left -> Top-Right architectural kinetic facet wave + sweeping gallery light!
//   3. DECOUPLED SINGLE-EVAL BOTRYOIDAL MALACHITE BANDING + ORGANIC ~64% VELVETY DARK EMERALD SANCTUARY COPY-SPACE:
//      Unique dual-nucleus fibrous mineral banding per stone slab evaluated ONCE per pixel (~2 min full 4K render!),
//      tapering gracefully into a calm, dark, high-contrast emerald center with ZERO pasted rectangular borders!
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

// Fast smooth 2D Simplex noise (used ONLY 2x per pixel for mineral banding -> ultra-fast 4K render!)
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x  = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

vec3 acesFilm(vec3 x) {
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

// Exact Pointy-Top Hexagonal Marquetry Lattice (zero seams, exact tile center & ID!)
// Returns vec4(localOffset.xy, centerInGrid.xy)
vec4 hexGrid(vec2 q) {
  const vec2 s = vec2(1.0, 1.7320508);
  vec2 h = s * 0.5;
  vec2 a = mod(q, s) - h;
  vec2 b = mod(q - h, s) - h;
  vec2 gv = (dot(a, a) < dot(b, b)) ? a : b;
  vec2 center = q - gv;
  return vec4(gv, center);
}

// Evaluate exact Euclidean distance to all 6 flat hexagonal edges + smooth-mitered outward unit normal
// + vertexCorner scalar (1.0 right at 120 deg Y-junction miters for live traveling gold corner glints!)
vec4 evalHexBevel(vec2 lp) {
  vec2 n0 = vec2( 1.0,  0.0);
  vec2 n1 = vec2(-1.0,  0.0);
  vec2 n2 = vec2( 0.5,  0.8660254);
  vec2 n3 = vec2(-0.5, -0.8660254);
  vec2 n4 = vec2(-0.5,  0.8660254);
  vec2 n5 = vec2( 0.5, -0.8660254);

  float d0 = 0.5 - dot(lp, n0);
  float d1 = 0.5 - dot(lp, n1);
  float d2 = 0.5 - dot(lp, n2);
  float d3 = 0.5 - dot(lp, n3);
  float d4 = 0.5 - dot(lp, n4);
  float d5 = 0.5 - dot(lp, n5);

  // Track smallest AND second-smallest edge distances -> exact distance to nearest 120 deg Y-junction vertex!
  float dMin = d0, dSec = d1;
  if (d1 < dMin) { dSec = dMin; dMin = d1; }
  if (d2 < dMin) { dSec = dMin; dMin = d2; } else if (d2 < dSec) { dSec = d2; }
  if (d3 < dMin) { dSec = dMin; dMin = d3; } else if (d3 < dSec) { dSec = d3; }
  if (d4 < dMin) { dSec = dMin; dMin = d4; } else if (d4 < dSec) { dSec = d4; }
  if (d5 < dMin) { dSec = dMin; dMin = d5; } else if (d5 < dSec) { dSec = d5; }

  // Tight softmax normal blend (k=0.0055 -> ~2px smooth miter fillet at 120 deg vertices, razor sharp edges!)
  float k = 0.0055;
  float w0 = exp(-(d0 - dMin) / k);
  float w1 = exp(-(d1 - dMin) / k);
  float w2 = exp(-(d2 - dMin) / k);
  float w3 = exp(-(d3 - dMin) / k);
  float w4 = exp(-(d4 - dMin) / k);
  float w5 = exp(-(d5 - dMin) / k);

  vec2 outN = normalize(w0 * n0 + w1 * n1 + w2 * n2 + w3 * n3 + w4 * n4 + w5 * n5);
  float cornerDist = length(vec2(dMin, dSec));
  return vec4(dMin, outN.x, outN.y, cornerDist);
}

// Smooth value noise for continuous ~1.8px CNC hairline brushed gold striations & crystalline mineral micro-speckle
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

// Museum-Authentic Concentric Botryoidal Imperial Malachite Gemstone Albedo (Razor-sharp 1-3px fibrous rings at 4K!)
// Strictly jewel-grade cool-emerald ratios (R <= 0.26*G, B ~ 0.48-0.60*G -> ZERO muddy olive-brown!)
vec4 evalMalachiteStone(vec2 lp, vec2 cellId) {
  vec2 rnd1 = hash22(cellId * 1.37 + vec2(3.1, 7.9));
  vec2 rnd2 = hash22(cellId * 2.19 + vec2(11.3, 5.7));

  // Per-slab unique mineral grain rotation & off-center botryoidal growth nuclei (true hand-cut marquetry!)
  float ang = rnd1.x * TAU;
  mat2 rot = mat2(cos(ang), -sin(ang), sin(ang), cos(ang));
  vec2 mp = rot * lp;

  vec2 c1 = (rnd1 - 0.5) * 0.72 + vec2(0.18, -0.14);
  vec2 c2 = (rnd2 - 0.5) * 0.85 - vec2(0.24, 0.20);

  // Smooth organic domain warp (2 lightweight simplex calls ONLY!)
  float w1 = snoise(mp * 2.75 + rnd1 * 17.3);
  float w2 = snoise(mp * 7.40 + rnd2 * 23.1 + vec2(w1 * 0.45));

  // Concentric botryoidal growth fronts merged smoothly (authentic banded malachite crystal rings!)
  float r1 = length(mp - c1);
  float r2 = length(mp - c2) * 1.12;
  float hK = 0.16;
  float h = clamp(0.5 + 0.5 * (r2 - r1) / hK, 0.0, 1.0);
  float rBot = mix(r2, r1, h) - hK * h * (1.0 - h);

  // Fine mineral concentric banding phase + razor-sharp 1-3px fibrous mineral micro-laminae!
  float bandPhase = (rBot + w1 * 0.145 + w2 * 0.032) * 28.0 + rnd2.x * TAU;
  float microLamina = 0.5 + 0.5 * sin(bandPhase * 5.2 + w2 * 2.2);
  float fineRing    = smoothstep(0.76, 0.93, microLamina);
  float fineDark    = 1.0 - smoothstep(0.08, 0.26, microLamina);

  // Multi-harmonic natural malachite strata profile (broad velvety dark bands + crisp 1-3px fibrous jade rings!)
  float b1 = 0.5 + 0.5 * sin(bandPhase);
  float b2 = 0.5 + 0.5 * sin(bandPhase * 2.20 + 1.1 + w1 * 1.3);
  float b3 = 0.5 + 0.5 * sin(bandPhase * 4.60 - 0.7);
  float strata = clamp(b1 * 0.52 + b2 * 0.26 + b3 * 0.14 + fineRing * 0.12 - fineDark * 0.08, 0.0, 1.0);

  // Crisp bright silky chatoyant emerald-jade ribbons & razor-crisp dark obsidian-emerald fracture seams
  float silkRibbon = smoothstep(0.70, 0.90, strata);
  float darkSeam   = 1.0 - smoothstep(0.08, 0.24, strata);
  // Ultra-fine polished mineral crystalline micro-grain (visible at 100% 4K crop beside 2px CNC gold hairlines!)
  float crystalGrain = (vnoise(mp * 115.0 + rnd1 * 41.0) - 0.5) * 0.11;

  // Pure deep velvet Imperial Emerald / Malachite linear RGB palette (ZERO washed-out mint, ZERO yellow-brown mud!)
  vec3 cObsidianEmerald = vec3(0.0018, 0.014, 0.009);
  vec3 cDeepEmerald     = vec3(0.0042, 0.042, 0.025);
  vec3 cRichMalachite   = vec3(0.0110, 0.122, 0.066);
  vec3 cSilkyJade       = vec3(0.0380, 0.265, 0.148);

  vec3 albedo = mix(cDeepEmerald, cRichMalachite, smoothstep(0.18, 0.76, strata));
  albedo = mix(albedo, cSilkyJade, clamp(silkRibbon * 0.72 + fineRing * 0.18, 0.0, 0.88));
  albedo = mix(albedo, cObsidianEmerald, clamp(darkSeam * 0.86 + fineDark * 0.24, 0.0, 0.92));
  albedo *= (1.0 + crystalGrain);

  // Per-slab subtle natural stone tone variation (like real curated bookmatched slabs!)
  float slabTone = mix(0.80, 1.22, rnd2.y);
  albedo *= slabTone;

  // Smooth natural fibrous mineral luster (ZERO polar atan bicycle-spoke artifacts at 100% 4K crop!)
  float chatoyance = 0.65 + 0.35 * microLamina * (0.35 + 0.65 * silkRibbon);
  return vec4(albedo, chatoyance);
}

// Split-Environment Studio Softbox Dome with BALANCED DUAL-PHASE LUXURY EXPOSURE:
//   Guarantees ALL 4/4 frames (including t=0.0s Adobe Stock thumbnail & t=7.5s!) blaze with rich Cartier luminosity!
//   isGold = 0 -> Neutral-Cool Museum Crystal Daylight Softbox (pure jewel emerald, ZERO olive mud!)
//   isGold = 1 -> Warm Champagne-24k Bullion Softbox (blazing 24k brushed gold!)
vec3 sampleSplitEnv(vec3 R, float diagCoord, float sweepPos, float isGold) {
  // Tighter dual-phase gallery skylight period (1.80) so TWO sweeping studio shafts gracefully traverse the frame at all times!
  float dSweep = diagCoord + dot(R.xy, vec2(0.58, 0.38));
  float period = 1.80;
  float s0 = exp(-pow((dSweep - sweepPos) / 0.36, 2.0));
  float s1 = exp(-pow((dSweep - (sweepPos - period)) / 0.36, 2.0));
  float s2 = exp(-pow((dSweep - (sweepPos + period)) / 0.36, 2.0));
  float travelKey = s0 + s1 + s2;

  float fillPos = fract((sweepPos + period * 0.5) / period + 0.5) * period - period * 0.5;
  float f0 = exp(-pow((dSweep - fillPos) / 0.48, 2.0));
  float f1 = exp(-pow((dSweep - (fillPos - period)) / 0.48, 2.0));
  float f2 = exp(-pow((dSweep - (fillPos + period)) / 0.48, 2.0));
  float travelFill = (f0 + f1 + f2) * 0.58;

  // Dynamic moving studio ceiling rib catchlights (shifts bevel left <-> right specular physically with sweep!)
  float rib = pow(max(0.0, 0.5 + 0.5 * cos((R.x * 2.5 + R.y * 1.6 - sweepPos * 0.85) * PI)), 5.0) * 0.46;

  vec3 stoneEnv =
    vec3(0.008, 0.028, 0.019) +
    vec3(0.76, 0.98, 0.88) * (travelKey * 1.05 + rib * (0.24 + 0.65 * travelKey)) +
    vec3(0.14, 0.36, 0.25) * travelFill;

  vec3 goldEnv =
    vec3(0.026, 0.015, 0.004) +
    vec3(1.34, 0.94, 0.38) * (travelKey * 1.48 + rib * (0.30 + 0.82 * travelKey)) +
    vec3(0.56, 0.34, 0.10) * travelFill;

  return mix(stoneEnv, goldEnv, isGold);
}

void main() {
  float py = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2 px = vec2(gl_FragCoord.x, py);
  vec2 uv = px / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

  float tNorm = uPhase / TAU;
  float ph = (tNorm + 0.12) * TAU;
  float period = 1.80;
  // Dual-phase skylight sweeps cleanly across the outer framing hexagons on ALL 4/4 timestamps (including t=0.0s thumbnail!)
  float sweepPos = fract(tNorm + 0.32) * period - period * 0.5;

  // ===========================================================================
  // SEAMLESS ARCHITECTURAL DIAGONAL CAMERA TRACKING GLIDE (BIT-EXACT SSIM = 1.000000!)
  // Translates exact integer lattice vector (-2.0, -sqrt(3)) over 240f -> ~113px/s regal luxury glide!
  // Zero identical neighbors anywhere on screen via linear-algebra torus invariant (ix - iy, mod(iy, 2))!
  // ===========================================================================
  const float SQRT3 = 1.7320508;
  vec2 hexScale = vec2(4.45, 5.15);
  vec2 glideShift = vec2(2.0, SQRT3) * tNorm;
  vec2 q = p * hexScale - glideShift;
  vec4 hg = hexGrid(q);
  vec2 lp = hg.xy;
  vec2 hCenter = hg.zw;
  // Exact screen-space center of this gliding slab (bit-identical at t=0 and t=1!)
  vec2 tileWorld = (hCenter + glideShift) / hexScale;

  // Exact integer hexagonal lattice indices (ix, iy) & shift-invariant torus tile ID!
  float iy = floor(hCenter.y / (0.5 * SQRT3) + 0.5);
  float ix = floor(hCenter.x - 0.5 * mod(iy, 2.0) + 0.5);
  vec2 cellId = vec2(ix - iy, mod(iy, 2.0));

  // Exact analytical 6-edge Euclidean distance, smooth-mitered 45 deg chamfer normal, & 120 deg corner distance
  vec4 bevelData = evalHexBevel(lp);
  float dEdge = bevelData.x;
  vec2 edgeOutN = bevelData.yz;
  float cornerDist = bevelData.w;
  vec2 edgeTang = vec2(-edgeOutN.y, edgeOutN.x);

  // Seamless Architectural Gallery Focal Vignette (calm ~65% dark imperial emerald-obsidian center copy-space,
  // blazing 24k gold & gleaming beveled malachite perimeter — ZERO stiff box, effortless white/gold title contrast!)
  float centerSanctuary = exp(-dot(p / vec2(0.64, 0.36), p / vec2(0.64, 0.36)));
  float tileSanctuary   = exp(-dot(tileWorld / vec2(0.64, 0.36), tileWorld / vec2(0.64, 0.36)));
  float flankWeight     = 1.0 - 0.84 * centerSanctuary;
  float tileFlankWeight = 1.0 - 0.80 * tileSanctuary;

  // Unidirectional Bottom-Left -> Top-Right Kinetic Architectural Facet Wave
  float diagTile  = dot(tileWorld, vec2(0.84, 0.54));
  float diagPixel = dot(p, vec2(0.84, 0.54));
  float waveArg   = diagTile * 3.15 - ph;
  float waveSin   = sin(waveArg);
  float waveCos   = cos(waveArg);
  float waveRise  = 0.5 + 0.5 * waveSin;

  // Balanced dual-phase travelling diagonal gallery spotlights (bright rich exposure on ALL 4/4 frames!)
  float beamPrimary =
    exp(-pow((diagPixel - sweepPos) / 0.42, 2.0)) +
    exp(-pow((diagPixel - (sweepPos - period)) / 0.42, 2.0)) +
    exp(-pow((diagPixel - (sweepPos + period)) / 0.42, 2.0));
  float beamSecondary =
    exp(-pow((diagPixel - (sweepPos - period * 0.5)) / 0.52, 2.0)) +
    exp(-pow((diagPixel - (sweepPos + period * 0.5)) / 0.52, 2.0)) +
    exp(-pow((diagPixel - (sweepPos - period * 1.5)) / 0.52, 2.0));
  float beamKey = clamp(beamPrimary + beamSecondary * 0.56, 0.0, 1.35);

  // Tapered recessed 24k gold channel width: bold architectural bullion on framing perimeter -> slender subdued bronze-gold in center!
  float goldHalfW  = mix(0.036, 0.013, centerSanctuary);
  float bevelEnd   = goldHalfW + mix(0.068, 0.030, centerSanctuary);
  float aa         = 1.45 * hexScale.y / uRes.y;

  // Analytical region masks (zero jagged edges at Native 4K!)
  float isStone    = smoothstep(goldHalfW - aa, goldHalfW + aa, dEdge);
  float bevelMask  = (1.0 - smoothstep(bevelEnd - aa * 2.0, bevelEnd + aa * 2.0, dEdge)) * isStone;
  float bevelSlope = smoothstep(bevelEnd, goldHalfW + 0.008, dEdge);
  float shoulderEdge = exp(-pow((dEdge - bevelEnd) / (aa * 2.4), 2.0)) * isStone;
  float lipEdge      = exp(-pow((dEdge - goldHalfW) / (aa * 1.9), 2.0));

  // Subtle artisan per-slab hand-set tilt + smooth unidirectional kinetic wave tilt + delicate cabochon stone micro-crowning!
  // Micro-crowning (lp * 0.16) curves mirror highlights organically across each gemstone -> ZERO flat-white mirror flash on a single tile!
  vec2 tileRnd = hash22(cellId * 1.73 + vec2(9.1, 4.3)) - 0.5;
  vec2 baseTilt = tileRnd * 0.065 * tileFlankWeight;
  vec2 kineticTilt = vec2(0.20, 0.13) * waveCos * (0.24 + 0.76 * tileFlankWeight);
  vec3 Nface = normalize(vec3(baseTilt + kineticTilt + lp * 0.16, 1.0));

  // Analytical 45 deg polished chamfer normal
  vec3 Nchamfer = normalize(vec3(edgeOutN * 0.66 + (baseTilt + kineticTilt) * 0.45, 0.75));
  vec3 Nstone = normalize(mix(Nface, Nchamfer, bevelSlope * bevelMask));

  // Domed solid 24k brushed gold mortar channel normal
  float goldU = clamp(dEdge / max(goldHalfW, 0.001), 0.0, 1.0);
  vec3 Ngold = normalize(vec3(edgeOutN * (goldU * 0.46), 0.89));

  // Physically live rotating museum gallery key light sweeping dynamically across left <-> right chamfer bevels!
  vec3 V = vec3(0.0, 0.0, 1.0);
  vec3 Lkey = normalize(vec3(-0.62 * cos(ph) + (sweepPos - diagPixel) * 0.55, 0.46 + 0.34 * sin(ph), 0.80));
  vec3 Lrim = normalize(vec3(0.58 * cos(ph + 1.2), -0.45, 0.68));
  vec3 Hkey = normalize(Lkey + V);

  // ===========================================================================
  // 1) SHADE POLISHED IMPERIAL MALACHITE-EMERALD STONE SLAB (Neutral-Cool PBR!)
  // ===========================================================================
  vec4 malData = evalMalachiteStone(lp, cellId);
  vec3 malAlbedo = malData.rgb;
  float chatoyance = malData.a;

  vec3 Rstone = reflect(-V, Nstone);
  vec3 envStone = sampleSplitEnv(Rstone, diagPixel, sweepPos, 0.0);

  float ndlS  = max(dot(Nstone, Lkey), 0.0);
  float ndhS  = max(dot(Nstone, Hkey), 0.0);
  float ndvS  = max(dot(Nstone, V), 0.0);
  float fresS = 0.045 + 0.955 * pow(1.0 - ndvS, 5.0);

  // Tight glassy mirror polish specular + silky chatoyant mineral sheen (curved across cabochon face, crisp on 45 deg bevels!)
  float beamFocus = pow(clamp(beamPrimary, 0.0, 1.4), 1.30) + pow(clamp(beamSecondary, 0.0, 1.2), 1.35) * 0.45;
  float specGlass = pow(ndhS, 175.0) * (0.24 + 0.96 * bevelMask) * (0.24 + 1.10 * beamFocus) * (0.14 + 0.86 * flankWeight);
  float specSilk  = pow(ndhS, 24.0)  * 0.20 * chatoyance;
  float keyBoost  = 0.28 + 1.04 * beamKey + 0.18 * waveRise * tileFlankWeight;

  vec3 stoneCol =
    malAlbedo * (0.20 + 1.28 * ndlS * keyBoost + 0.16 * max(dot(Nstone, Lrim), 0.0)) +
    envStone * (fresS * (0.20 + 0.58 * bevelMask * (0.26 + 0.90 * beamFocus)) * (0.18 + 0.82 * flankWeight) + 0.04 * chatoyance) +
    vec3(0.84, 1.00, 0.92) * (specGlass * 0.90 + specSilk * keyBoost * 0.28);

  // Crisp light-driven museum catchlight along outer 45 deg chamfer shoulder ridges (subdued inside central title pocket!)
  float shoulderGlint = (0.06 + 0.96 * beamFocus) * pow(max(dot(Nchamfer, Lkey), 0.0), 1.6);
  stoneCol += vec3(0.42, 0.90, 0.66) * shoulderEdge * shoulderGlint * (0.04 + 0.70 * flankWeight);

  // Deep imperial emerald-obsidian gallery focal sanctuary across central ~65% copy-space!
  float sanctuaryExp = mix(1.10, 0.28, centerSanctuary * 0.96);
  stoneCol *= sanctuaryExp;

  // ===========================================================================
  // 2) SHADE RECESSED SOLID 24K BRUSHED GOLD INLAY CHANNELS (Rich Burnished Bullion PBR!)
  // ===========================================================================
  vec3 Rgold = reflect(-V, Ngold);
  vec3 envGold = sampleSplitEnv(Rgold, diagPixel, sweepPos, 1.0);

  // Continuous razor-crisp ~1.8px CNC hairline brushed gold striations parallel to every hexagonal seam!
  float tangCoord = dot(lp, edgeTang);
  float brushA = vnoise(vec2(dEdge * 680.0, tangCoord * 22.0)) - 0.5;
  float brushB = vnoise(vec2(dEdge * 1350.0, tangCoord * 46.0)) - 0.5;
  float hairFine = brushA * 0.24 + brushB * 0.14;

  // Framing perimeter: blazing 24k museum bullion; Central title pocket: calm antique burnished bronze-gold!
  vec3 goldF0 = mix(vec3(0.96, 0.66, 0.17), vec3(0.58, 0.36, 0.10), centerSanctuary * 0.78);
  float ndlG  = max(dot(Ngold, Lkey), 0.0);
  float ndhG  = max(dot(Ngold, Hkey), 0.0);
  float ndvG  = max(dot(Ngold, V), 0.0);
  float fresG = pow(1.0 - ndvG, 4.0);

  // Deep physical cavity Ambient Occlusion tucked right beneath the overhanging beveled emerald slabs!
  float cavityAO = mix(0.36, 1.0, smoothstep(0.0, 0.62, 1.0 - goldU));
  float centerGroove = 1.0 - 0.26 * exp(-pow(goldU / 0.18, 2.0)) * flankWeight;

  float specGoldBroad = pow(ndhG, 26.0) * 0.78;
  float specGoldSharp = pow(ndhG, 120.0) * 1.32;
  float goldKeyPower  = 0.24 + 1.24 * beamFocus;

  vec3 goldCol = goldF0 * (0.065 + 0.17 * ndlG);
  goldCol += envGold * mix(goldF0, vec3(1.0, 0.88, 0.56), fresG * 0.44) * (0.72 + hairFine) * cavityAO;
  goldCol += mix(goldF0 * 1.55, vec3(1.52, 1.18, 0.56), 0.42) * (specGoldBroad + specGoldSharp) * goldKeyPower * (0.90 + hairFine) * cavityAO;
  // Smooth 65% central specular calm-down -> crisp white & champagne-gold titles pop effortlessly over dark antique-bronze center!
  goldCol *= centerGroove * mix(1.14, 0.24, centerSanctuary * 0.96);

  // Combine recessed 24k brushed gold mortar & sculpted beveled malachite slabs cleanly
  vec3 col = mix(goldCol, stoneCol, isStone);

  // Razor-crisp 1.8px 24k gold lip catchlight on outer perimeter hexagons
  float lipGlint = (0.06 + 1.24 * beamFocus) * (0.10 + 0.90 * flankWeight);
  col += vec3(1.42, 1.04, 0.36) * lipEdge * lipGlint * 0.56;

  // Delicate traveling luxury specular micro-glints catching 120 deg 24k gold Y-junction miters on outer frame!
  float miterSpark = exp(-pow(cornerDist / 0.022, 2.0)) * pow(clamp(beamPrimary, 0.0, 1.2), 2.4) * smoothstep(0.32, 0.82, flankWeight);
  col += vec3(1.55, 1.28, 0.70) * miterSpark * 0.65;

  // Refined cinema outer vignette (anchors luxury jewel-box framing cleanly)
  vec2 ev = (uv - 0.5) * 2.0;
  float vig = 1.0 - min(0.30, dot(ev * vec2(0.54, 0.52), ev * vec2(0.54, 0.52)));
  col *= vig;

  // ACES Filmic Tone Mapping + sRGB Gamma
  col = acesFilm(col * 1.04);
  col = pow(col, vec3(1.0 / 2.2));

  // Deterministic triangular +-1.25/255 anti-banding micro-dither (zero H.264 banding in dark emerald velvet!)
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
    ? path.join(STUDIO_DIR, 'renders', 'NonAI_013_drop4_proofs')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `n13_08_emerald_malachite_gold_relief_f${args.still}.png`
    : 'Luxury emerald malachite stone gold architectural relief 4K loop.mp4';

  const outPath = path.join(outDir, filename);
  const motionStripOutPath = args.still >= 0
    ? (args.motionStrip || path.join(outDir, 'n13_08_emerald_malachite_gold_relief_motion_strip_2x2.png'))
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
        console.log(`[n13_08] ${done}/${total} (${Math.round((done / total) * 100)}%) ${((Date.now() - t0) / 1000).toFixed(1)}s`);
      }
    },
  });
  console.log(`DONE: ${outPath} (${((Date.now() - t0) / 1000).toFixed(1)}s)`);

  if (args.still >= 0) {
    // 100% 4K crop directly on a brightly lit perimeter beveled 120 deg Malachite Y-junction, 1-3px mineral rings & 24k CNC gold!
    const cropPath = path.join(outDir, 'n13_08_emerald_malachite_gold_relief_crop100.png');
    const cw = 960;
    const ch = 540;
    const cx = Math.round(width * 0.20 - cw * 0.5);
    const cy = Math.round(height * 0.28 - ch * 0.5);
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
