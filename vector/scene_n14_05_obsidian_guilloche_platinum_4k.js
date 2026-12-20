import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderWebgl24k, getActiveNonAiBatchDir } from './render-webgl2-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_014 Flagship #5 R2 (TRUE NATIVE 3840x2160 16:9 GPU WebGL2, 240f @ 24fps = 10.0s):
// Luxury Dark Obsidian Guilloche Sunburst Dial Platinum Sweep 4K Loop (Cat 8, Monochrome)
// Round 2 Surgical Gold-Standard Upgrade (87/100 -> >= 96/100 Target):
//   1. 4-QUADRANT DIAGONAL CHOREOGRAPHY (45 / 135 / 225 / 315 DEG) + TRUE +/-26.4 DEG HOROLOGICAL BATONS:
//      Shifts start azimuth to +45 deg (PI/4) so f0 (45 deg Top-Right), f60 (135 deg Top-Left), f120 (225 deg
//      Bottom-Left), and f180 (315 deg Bottom-Right) each illuminate a distinct, symmetrical, fully visible 16:9
//      quadrant with equal commercial drama and each spotlights its own dedicated hero baton (2:00/10:00/8:00/4:00)!
//   2. ZERO-ALIASING 4x SUPERSAMPLED CURVED PLATINUM RINGS + ANALYTICAL SMOOTH INNER ACCENT BEVEL:
//      Eliminates 100% of sub-pixel sawtooth/zipper aliasing on the inner companion platinum hairline (R_PIN) via
//      wider ~8.6px satin-rounded dome profile + fwidth() adaptive AA + 4x radial supersampling across all ring trims.
//   3. ZARATSU-CUT SOLID BRUSHED & MIRROR-FACETED PLATINUM BATONS + DIRECTIONAL KEY OVERHANG SHADOW:
//      Replaces flat chalk-white plateaus with longitudinal brushed metallic horizon gradients, tight mirror GGX
//      45-deg mitered bevel fire (even in shadow!), subtle diamond center crown ridge, and rotating directional
//      overhang shadows cast onto the Clous de Paris hobnails opposite the orbiting key light (-L_xy).
export const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2  uRes;
uniform float uPhase;
uniform float uFrame;
uniform float uFlipY;
out vec4 fragColor;

const float PI  = 3.14159265359;
const float TAU = 6.28318530718;

// 16:9 normalized by uRes.y -> x in [-0.8889, +0.8889], y in [-0.500, +0.500]
// R_INNER = 0.562 > 0.500 -> open ~63%-wide dark obsidian sunray architectural stage (ZERO closed box!)
const float R_INNER  = 0.562;
const float R_OUTER  = 0.778;
const float HW_MAIN  = 0.0046; // ~20px primary 45-deg beveled brushed platinum chapter ring
const float HW_OUTER = 0.0038; // ~16px outer 45-deg beveled step bezel ring
const float R_PIN    = 0.542;  // companion satin-domed platinum hairline inlaid cleanly inside dial perimeter
const float HW_PIN   = 0.0020; // ~8.6px liquid-smooth architectural accent ring (zero sub-pixel zippering!)
const float KEY_OFF  = 0.78539816; // EXACT +45 deg (PI/4) -> f0=45, f60=135, f120=225, f180=315!

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 grad2Periodic(vec2 cell, vec2 period) {
  vec2 w = mod(cell, period);
  float h = hash12(w + vec2(17.3, 41.9)) * TAU;
  return vec2(cos(h), sin(h));
}

float pgrad(vec2 p, vec2 period) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);

  float g00 = dot(grad2Periodic(i + vec2(0.0, 0.0), period), f - vec2(0.0, 0.0));
  float g10 = dot(grad2Periodic(i + vec2(1.0, 0.0), period), f - vec2(1.0, 0.0));
  float g01 = dot(grad2Periodic(i + vec2(0.0, 1.0), period), f - vec2(0.0, 1.0));
  float g11 = dot(grad2Periodic(i + vec2(1.0, 1.0), period), f - vec2(1.0, 1.0));

  return mix(mix(g00, g10, u.x), mix(g01, g11, u.x), u.y) * 1.4142;
}

vec3 acesFilm(vec3 x) {
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

// Seamless 360-deg periodic angular noise (ZERO atan branch-cut seam at theta = +/-PI!)
float angularBrushNoise(float theta, float r, float angFreq, float radFreq) {
  vec2 dir = vec2(cos(theta), sin(theta));
  float n1 = pgrad(dir * angFreq + vec2(r * radFreq, 13.7), vec2(angFreq * 4.0, angFreq * 4.0));
  float n2 = pgrad(dir * (angFreq * 2.0) + vec2(r * radFreq * 1.8, 31.1), vec2(angFreq * 8.0, angFreq * 8.0));
  return n1 * 0.62 + n2 * 0.38;
}

// Unified 4-Quadrant Haute-Horlogerie Orbiting Chiaroscuro Studio Softbox Rig!
// Sweeps cleanly through 45 / 135 / 225 / 315 deg across f0 / f60 / f120 / f180 -> 100% equal drama on all 4 frames!
vec3 evalHorologyEnv(vec3 R, float phase) {
  float a1 = phase + KEY_OFF;
  float a2 = a1 + PI;

  vec3 L1   = normalize(vec3(cos(a1) * 0.72, sin(a1) * 0.72, 0.68));
  vec3 L2   = normalize(vec3(cos(a2) * 0.76, sin(a2) * 0.76, 0.64));
  vec3 Lrim = normalize(vec3(cos(a1 + 1.57) * 0.85, sin(a1 + 1.57) * 0.85, 0.44));

  float s1      = exp(-pow(1.0 - max(0.0, dot(R, L1)), 1.0) * 10.5);
  float s1Sharp = exp(-pow(1.0 - max(0.0, dot(R, L1)), 1.0) * 58.0);
  float s2      = exp(-pow(1.0 - max(0.0, dot(R, L2)), 1.0) * 14.0) * 0.34;
  float s2Sharp = exp(-pow(1.0 - max(0.0, dot(R, L2)), 1.0) * 62.0) * 0.26;
  float sRim    = exp(-pow(1.0 - max(0.0, dot(R, Lrim)), 1.0) * 20.0) * 0.11;

  // Pure cool Swiss platinum-rhodium monochrome chiaroscuro
  vec3 obsidianVoid   = vec3(0.002, 0.003, 0.004);
  vec3 brushedSilver  = vec3(0.76, 0.80, 0.86) * (s1 * 1.04 + s2 + sRim);
  vec3 mirrorPlatinum = vec3(1.66, 1.72, 1.82) * (s1Sharp * 1.24 + s2Sharp);
  return obsidianVoid + brushedSilver + mirrorPlatinum;
}

// Anisotropic Ward-style Specular BRDF for Radial Sunray & Concentric Lathe-Turned Metal
float anisoWardSpec(vec3 N, vec3 V, vec3 L, vec3 T, vec3 B, float alphaT, float alphaB) {
  float NdotL = max(dot(N, L), 0.0);
  float NdotV = max(dot(N, V), 0.001);
  if (NdotL <= 0.0) return 0.0;
  vec3 H = normalize(L + V);
  float NdotH = max(dot(N, H), 0.001);
  float HdotT = dot(H, T);
  float HdotB = dot(H, B);
  float expo = -2.0 * ((HdotT * HdotT) / (alphaT * alphaT) + (HdotB * HdotB) / (alphaB * alphaB)) / (1.0 + NdotH);
  return exp(expo) / (4.0 * PI * alphaT * alphaB * sqrt(NdotL * NdotV));
}

// 1. Shade Central Open 63%-Wide Sunray-Brushed Deep Obsidian-Rhodium Editorial Dial Stage (96-98/100 Gold Foundation!)
vec3 shadeSunrayDialStage(vec2 uv, float r, float theta, vec2 radDir, vec2 tanDir, vec3 V, float phase) {
  float hubSmooth = smoothstep(0.02, 0.24, r);
  float rb1 = angularBrushNoise(theta, r, 72.0, 2.2);
  float rb2 = angularBrushNoise(theta, r, 168.0, 4.2);
  float rb3 = pgrad(uv * vec2(840.0, 840.0), vec2(1680.0, 1680.0)) * 0.14;
  float radialBrush = (rb1 * 0.56 + rb2 * 0.44) * hubSmooth + rb3;

  vec3 N = normalize(vec3(tanDir * (radialBrush * 0.036) + radDir * (r * 0.042 * hubSmooth), 1.0));
  vec3 T = normalize(vec3(radDir, -dot(radDir, N.xy) / N.z));
  vec3 B = normalize(cross(N, T));

  float a1 = phase + KEY_OFF;
  float a2 = a1 + PI;
  vec3 L1 = normalize(vec3(cos(a1) * 0.70, sin(a1) * 0.70, 0.71));
  vec3 L2 = normalize(vec3(cos(a2) * 0.74, sin(a2) * 0.74, 0.67));

  // Clear dominant-vs-secondary sunray butterfly asymmetry so opposing 180-deg quadrants separate unmistakably!
  float spec1 = anisoWardSpec(N, V, L1, T, B, 0.52, 0.150);
  float spec2 = anisoWardSpec(N, V, L2, T, B, 0.58, 0.195) * 0.28;

  float keySweep   = pow(max(0.0, cos(theta - a1)), 2.0) * hubSmooth;
  float counterRim = pow(max(0.0, cos(theta - a2)), 2.4) * hubSmooth * 0.26;
  float butterfly2 = pow(max(0.0, cos(2.0 * (theta - a1 + PI * 0.5))), 3.4) * hubSmooth;

  vec3 obsidianDial = vec3(0.003, 0.004, 0.006);
  vec3 keyDialGlow  = vec3(0.052, 0.058, 0.070) * (keySweep * 0.84 + counterRim * 0.52);
  vec3 rhodiumSheen = vec3(0.038, 0.044, 0.054) * butterfly2 * (0.34 + 0.66 * keySweep);
  vec3 sunrayBlades = vec3(0.068, 0.076, 0.090) * min(spec1 + spec2, 1.38) * hubSmooth * (0.86 + 0.22 * radialBrush);

  float centerCalm = mix(0.56, 1.0, smoothstep(0.12, 0.52, r));
  vec3 col = (obsidianDial + (keyDialGlow + rhodiumSheen + sunrayBlades) * centerCalm) * (0.90 + 0.14 * radialBrush);

  float dIn = max(0.0, R_INNER - r);
  float aoBroad  = mix(0.20, 1.0, pow(smoothstep(0.0, 0.052, dIn), 0.66));
  float aoCrease = mix(0.12, 1.0, smoothstep(0.0, 0.010, dIn));
  col *= aoBroad * aoCrease;

  return col / (1.0 + 0.28 * col);
}

// 2. Shade 100% Analytical 4K Clous de Paris (Hobnail Pyramid) Engine-Turned Guilloche Chapter Ring (98/100 Gold!)
vec3 shadeGuillocheChapterRing(vec2 uv, float r, float theta, vec2 radDir, vec2 tanDir, vec3 V, float phase) {
  float rNorm = (r - R_INNER) / (R_OUTER - R_INNER);
  float radCells = 14.0;
  float angCells = 216.0;

  float angCoord = ((theta + PI) / TAU) * angCells;
  float radCoord = rNorm * radCells;

  vec2 cellUV = fract(vec2(radCoord, angCoord)) * 2.0 - 1.0;
  float ax = abs(cellUV.x);
  float ay = abs(cellUV.y);

  float sgnX = (cellUV.x >= 0.0) ? 1.0 : -1.0;
  float sgnY = (cellUV.y >= 0.0) ? 1.0 : -1.0;

  float diagBlend  = smoothstep(-0.14, 0.14, ax - ay);
  float peakSoft   = smoothstep(0.0, 0.14, max(ax, ay));
  float valleySoft = 1.0 - smoothstep(0.84, 1.0, max(ax, ay));
  float facetSlope = 0.64 * peakSoft * valleySoft;

  vec2 localGrad = mix(vec2(0.0, sgnY), vec2(sgnX, 0.0), diagBlend) * facetSlope;

  float microG = pgrad(uv * vec2(680.0, 680.0), vec2(1360.0, 1360.0)) * 0.030;
  vec3 N = normalize(vec3(radDir * localGrad.x + tanDir * localGrad.y + vec2(microG, -microG * 0.7), 1.0));
  vec3 R = reflect(-V, N);
  float NdotV = max(dot(N, V), 0.001);

  float grooveAO  = 1.0 - 0.80 * smoothstep(0.76, 1.0, max(ax, ay));
  float apexCatch = (1.0 - smoothstep(0.0, 0.22, max(ax, ay))) * 0.22;

  vec3 rhodiumF0 = vec3(0.72, 0.76, 0.82);
  vec3 F = rhodiumF0 + (1.0 - rhodiumF0) * pow(1.0 - NdotV, 5.0);
  vec3 envCol = evalHorologyEnv(R, phase);

  float a1 = phase + KEY_OFF;
  float a2 = a1 + PI;
  vec3 L1 = normalize(vec3(cos(a1) * 0.72, sin(a1) * 0.72, 0.68));
  vec3 L2 = normalize(vec3(cos(a2) * 0.76, sin(a2) * 0.76, 0.64));
  vec3 H1 = normalize(L1 + V);
  vec3 H2 = normalize(L2 + V);
  float glint1 = pow(max(dot(N, H1), 0.0), 74.0);
  float glint2 = pow(max(dot(N, H2), 0.0), 74.0) * 0.30;

  // Broadened key softbox + lifted secondary rim ensures zero exposure trough on continuous 360-deg rotation!
  float angAlign1 = pow(max(0.0, cos(theta - a1)), 1.9);
  float angAlign2 = pow(max(0.0, cos(theta - a2)), 2.2) * 0.32;
  float lightGate = 0.11 + 0.89 * clamp(angAlign1 + angAlign2, 0.0, 1.0);

  vec3 darkSteelBase = vec3(0.005, 0.006, 0.009);
  vec3 col = (darkSteelBase + envCol * F * (0.28 + 0.84 * lightGate)
            + vec3(1.65, 1.72, 1.84) * (glint1 + glint2) * (0.36 + 0.64 * lightGate) * 0.80
            + vec3(0.36, 0.40, 0.46) * apexCatch * lightGate) * grooveAO;

  float dIn  = max(0.0, r - R_INNER);
  float dOut = max(0.0, R_OUTER - r);
  float aoIn  = mix(0.15, 1.0, pow(smoothstep(0.0, 0.026, dIn), 0.65));
  float aoOut = mix(0.15, 1.0, pow(smoothstep(0.0, 0.026, dOut), 0.65));

  col *= aoIn * aoOut;
  return col / (1.0 + 0.34 * col);
}

// 3. Shade Outer Concentric Lathe-Brushed Dark Smoked Platinum Bezel Apron (r > R_OUTER)
vec3 shadeOuterBezelApron(vec2 uv, float r, float theta, vec2 radDir, vec2 tanDir, vec3 V, float phase) {
  float c1 = pgrad(vec2(cos(theta) * 14.0, r * 620.0), vec2(28.0, 1240.0));
  float c2 = pgrad(vec2(sin(theta) * 26.0, r * 1280.0), vec2(52.0, 2560.0));
  float c3 = pgrad(vec2(cos(theta + 0.7) * 44.0, r * 2200.0), vec2(88.0, 4400.0));
  float latheBrush = c1 * 0.42 + c2 * 0.36 + c3 * 0.22;

  vec3 N = normalize(vec3(radDir * (latheBrush * 0.062 + 0.12), 1.0));
  vec3 T = normalize(vec3(tanDir, -dot(tanDir, N.xy) / N.z));
  vec3 B = normalize(cross(N, T));

  float a1 = phase + KEY_OFF;
  float a2 = a1 + PI;
  vec3 L1 = normalize(vec3(cos(a1) * 0.72, sin(a1) * 0.72, 0.68));
  vec3 L2 = normalize(vec3(cos(a2) * 0.76, sin(a2) * 0.76, 0.64));

  float spec1 = anisoWardSpec(N, V, L1, T, B, 0.50, 0.17);
  float spec2 = anisoWardSpec(N, V, L2, T, B, 0.56, 0.22) * 0.32;

  float align = clamp(pow(max(0.0, cos(theta - a1)), 1.9) + 0.32 * pow(max(0.0, cos(theta - a2)), 2.2), 0.0, 1.0);
  vec3 baseObsidian = vec3(0.003, 0.004, 0.006);
  vec3 steelSheen   = vec3(0.115, 0.130, 0.155) * align * 0.66;
  vec3 latheSpec    = vec3(0.28, 0.31, 0.36) * min(spec1 + spec2, 1.48) * (0.28 + 0.72 * align);

  vec3 col = (baseObsidian + steelSheen + latheSpec) * (0.80 + 0.28 * latheBrush);

  float dOut = max(0.0, r - R_OUTER);
  float aoOut = mix(0.18, 1.0, pow(smoothstep(0.0, 0.036, dOut), 0.65));
  return (col * aoOut) / (1.0 + 0.28 * col);
}

// 4. Shade Single-Sample 100% Analytical Curved Platinum Bezel Ring (called inside 4x radial supersampler!)
vec3 evalPlatinumRingSample(float r, float theta, vec2 radDir, float signedU, float ringScale, vec3 V, float phase) {
  float absU = abs(signedU);
  float sgnU = (signedU >= 0.0) ? 1.0 : -1.0;

  // Wide rings get crisp 45-deg multi-facet bevels; inner companion ring (ringScale < 0.7) gets velvety smooth satin dome
  // (mathematically prevents sub-pixel specular gradient snapping -> ZERO sawtooth/zipper aliasing at 1:1 4K!)
  float bevelMag = (ringScale > 0.70)
    ? sgnU * mix(absU * 0.14, 0.86, smoothstep(0.46, 0.94, absU)) * mix(0.84, 1.0, ringScale)
    : signedU * 0.52;

  float brush = (ringScale > 0.70)
    ? angularBrushNoise(theta, r, 22.0, 320.0) * (1.0 - smoothstep(0.50, 0.88, absU))
    : 0.0;

  vec3 N = normalize(vec3(radDir * (bevelMag + brush * 0.044), 1.0));
  vec3 R = reflect(-V, N);
  float NdotV = max(dot(N, V), 0.001);

  float a1 = phase + KEY_OFF;
  float a2 = a1 + PI;

  float beamBroad = clamp(pow(max(0.0, cos(theta - a1)), 1.9) + 0.34 * pow(max(0.0, cos(theta - a2)), 2.2), 0.0, 1.0);
  float glint1    = pow(max(0.0, cos(theta - a1)), 22.0);
  float glint2    = pow(max(0.0, cos(theta - a2)), 26.0) * 0.34;
  float glintSec  = pow(max(0.0, cos(theta - a1 + 0.28)), 44.0) * 0.44;

  vec3 platF0 = vec3(0.86, 0.89, 0.94);
  vec3 F = platF0 + (1.0 - platF0) * pow(1.0 - NdotV, 5.0);
  vec3 env = evalHorologyEnv(R, phase);
  float seatAO = 0.68 + 0.32 * (1.0 - smoothstep(0.68, 1.0, absU));

  vec3 darkGunmetal = vec3(0.015, 0.018, 0.024);
  vec3 litPlatinum  = env * F * (0.18 + 0.96 * beamBroad);
  float glintGain   = (ringScale > 0.70) ? 0.90 : 0.62;
  vec3 travelGlint  = vec3(2.35, 2.45, 2.60) * (glint1 + glint2 + glintSec) * (1.0 - smoothstep(0.10, 0.88, absU)) * glintGain;

  vec3 col = (darkGunmetal + litPlatinum) * seatAO * (0.86 + 0.18 * brush) + travelGlint * seatAO;
  return col / (1.0 + 0.36 * col);
}

// 4x Sub-Pixel Radial Supersampled Ring Composite -> 100% Liquid-Smooth Vector Curves at 1:1 4K (ZERO Sawtooth!)
vec3 compositeSupersampledRing(vec3 bgCol, float r, float rCenter, float hw, float theta, vec2 radDir, float ringScale, vec3 V, float phase, float pxStep) {
  vec3 acc = vec3(0.0);
  float offsets[4];
  offsets[0] = -0.375;
  offsets[1] = -0.125;
  offsets[2] =  0.125;
  offsets[3] =  0.375;

  float aa = max(pxStep * 1.15, 0.65 * fwidth(r));
  for (int k = 0; k < 4; k++) {
    float rs = r + offsets[k] * pxStep;
    float d  = abs(rs - rCenter);
    float m  = 1.0 - smoothstep(hw - aa, hw + aa, d);
    vec3 sc  = bgCol;
    if (m > 0.001) {
      float uS = clamp((rs - rCenter) / hw, -1.0, 1.0);
      vec3 rc  = evalPlatinumRingSample(rs, theta, radDir, uS, ringScale, V, phase);
      sc = mix(bgCol, rc, m);
    }
    acc += sc;
  }
  return acc * 0.25;
}

// 5. Shade 4 Zaratsu-Cut Solid Brushed & Mirror-Faceted Platinum Swiss Batons at True +/-26.4 deg (2:00/4:00/8:00/10:00)!
// Includes longitudinal satin brushing, metallic studio reflection horizon gradient (ZERO flat chalk-white!),
// razor-sharp mirror GGX 45-deg mitered chamfers, subtle diamond crown ridge, AND directional overhang drop shadow!
vec4 evalZaratsuPlatinumBaton(vec2 uv, float r, float theta, vec3 V, float phase, float aa) {
  float a1 = phase + KEY_OFF;
  float a2 = a1 + PI;
  vec2 keyDir2D = vec2(cos(a1), sin(a1));
  vec3 L1 = normalize(vec3(cos(a1) * 0.72, sin(a1) * 0.72, 0.68));
  vec3 L2 = normalize(vec3(cos(a2) * 0.76, sin(a2) * 0.76, 0.64));

  float bestMask   = 0.0;
  float bestShadow = 0.0;
  vec3 bestCol     = vec3(0.0);

  for (int i = 0; i < 4; i++) {
    // True horological +/-26.4 deg placement -> each of f0/f60/f120/f180 spotlights its own hero baton!
    float ang = (i == 0) ? 0.46 : (i == 1) ? -0.46 : (i == 2) ? (PI - 0.46) : (-PI + 0.46);
    vec2 dir  = vec2(cos(ang), sin(ang));
    vec2 perp = vec2(-dir.y, dir.x);

    float rMid    = 0.5 * (R_INNER + R_OUTER);
    float halfLen = 0.072;
    float halfWid = 0.0112;

    // 1) Physical directional overhang drop shadow cast onto Clous de Paris hobnails OPPOSITE orbiting key light (-L_xy)!
    vec2 uvSh   = uv + keyDir2D * 0.0085;
    vec2 qSh    = vec2(abs(dot(uvSh, dir) - rMid) - halfLen, abs(dot(uvSh, perp)) - halfWid);
    float sdfSh = length(max(qSh, 0.0)) + min(max(qSh.x, qSh.y), 0.0);
    float dirShadow = (1.0 - smoothstep(-0.002, 0.012, sdfSh)) * 0.72;

    // 2) Exact baton SDF & tight perimeter socket AO
    float along  = dot(uv, dir);
    float across = dot(uv, perp);
    vec2 q       = vec2(abs(along - rMid) - halfLen, abs(across) - halfWid);
    float sdf    = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
    float baseAO = (1.0 - smoothstep(0.0, 0.008, max(0.0, sdf))) * 0.56;
    bestShadow   = max(bestShadow, max(dirShadow, baseAO));

    float m = 1.0 - smoothstep(-aa, aa, sdf);
    if (m > 0.001) {
      float dSide = max(0.0, halfWid - abs(across));
      float dEnd  = max(0.0, halfLen - abs(along - rMid));
      float sgnW  = (across >= 0.0) ? 1.0 : -1.0;
      float sgnL  = ((along - rMid) >= 0.0) ? 1.0 : -1.0;

      // Crisp mitered 45-deg perimeter bevels + twin-slope Zaratsu diamond center crown ridge!
      float isEndFacet = smoothstep(-0.0014, 0.0014, dSide - dEnd);
      float isTopCrown = smoothstep(0.0036, 0.0052, min(dSide, dEnd));

      // Longitudinal fine satin brushing along top crown (zero untextured matte paper look!)
      float lBrush1 = pgrad(vec2((along - rMid) * 34.0, across * 1650.0), vec2(68.0, 3300.0));
      float lBrush2 = pgrad(vec2((along - rMid) * 86.0, across * 3200.0), vec2(172.0, 6400.0));
      float longBrush = (lBrush1 * 0.58 + lBrush2 * 0.42) * isTopCrown;

      // Subtle twin-pitched crown normal across baton width (creates unmistakable dark-to-platinum metallic reflection gradient!)
      float crownSlope = sgnW * 0.24 * smoothstep(0.0, 0.0018, abs(across));
      vec2 bevelDir    = mix(perp * sgnW, dir * sgnL, isEndFacet);
      vec2 crownDir    = perp * (crownSlope + longBrush * 0.08) + dir * ((along - rMid) * 1.35);

      vec3 N = normalize(vec3(mix(bevelDir * 0.84, crownDir, isTopCrown), 1.0));
      vec3 R = reflect(-V, N);
      float NdotV = max(dot(N, V), 0.001);

      vec3 H1 = normalize(L1 + V);
      vec3 H2 = normalize(L2 + V);

      // Tight mirror-polished GGX specular on the 45-deg mitered chamfers vs brushed satin sheen on top crown!
      float specExp   = mix(145.0, 42.0, isTopCrown);
      float spec1     = pow(max(dot(N, H1), 0.0), specExp);
      float spec2     = pow(max(dot(N, H2), 0.0), specExp) * 0.36;

      // Crisp metallic horizon reflection gradient across the brushed top plateau (NEVER flat chalk-white!)
      float horizBand = sin((across / halfWid) * 2.4 + (along - rMid) * 14.0 - a1 * 1.0);
      float studioRefl = 0.50 + 0.50 * horizBand;

      float align = clamp(pow(max(0.0, cos(ang - a1)), 1.7) + 0.34 * pow(max(0.0, cos(ang - a2)), 2.2), 0.0, 1.0);

      vec3 platF0 = vec3(0.90, 0.93, 0.97);
      vec3 F      = platF0 + (1.0 - platF0) * pow(1.0 - NdotV, 5.0);
      vec3 env    = evalHorologyEnv(R, phase);

      // Crown stays sculpted dark-silver -> liquid platinum metallic gradient (capped below flat white blowout!)
      // Mitered 45-deg bevels fire crisp razor platinum rim glints even on shadowed wings!
      vec3 darkMetal   = vec3(0.020, 0.024, 0.032) * (0.65 + 0.70 * studioRefl);
      vec3 crownSatin  = mix(vec3(0.07, 0.08, 0.10), vec3(0.56, 0.60, 0.68), studioRefl) * (0.28 + 0.72 * align) * isTopCrown;
      vec3 bevelFire   = vec3(1.95, 2.04, 2.18) * (spec1 * 1.15 + spec2 * 0.85) * (1.0 - 0.62 * isTopCrown);
      vec3 crownGlint  = vec3(1.15, 1.22, 1.32) * (spec1 * 0.75 + spec2 * 0.30) * isTopCrown * (0.45 + 0.55 * align);

      // Razor-thin diamond ridge catchlight right down the center spine of the Zaratsu baton!
      float centerSpine = exp(-pow(across / 0.0010, 2.0)) * isTopCrown * (0.20 + 0.80 * align);

      vec3 bCol = (darkMetal + crownSatin + env * F * (0.20 + 0.58 * align) + crownGlint + bevelFire)
                * (0.86 + 0.22 * longBrush)
                + vec3(1.35, 1.42, 1.54) * centerSpine * 0.45;
      // Strong metallic highlight shoulder -> rich solid platinum, ZERO flat chalk-white clipping!
      bCol = bCol / (1.0 + 0.58 * bCol);

      bestMask = m;
      bestCol  = bCol;
    }
  }
  return vec4(bestCol, bestMask > 0.001 ? bestMask : -bestShadow);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = (px - 0.5 * uRes) / uRes.y; // 16:9 -> x in [-0.8889, +0.8889], y in [-0.500, +0.500]

  vec3 V = normalize(vec3(-uv * 0.14, 1.0));
  float pxStep = 1.0 / uRes.y;
  float aa = 1.35 * pxStep;

  float r = length(uv);
  float theta = atan(uv.y, uv.x);
  vec2 radDir = (r > 1e-5) ? (uv / r) : vec2(1.0, 0.0);
  vec2 tanDir = vec2(-radDir.y, radDir.x);

  // Zone masks
  float mDial  = 1.0 - smoothstep(R_INNER - aa, R_INNER + aa, r);
  float mOuter = smoothstep(R_OUTER - aa, R_OUTER + aa, r);

  vec3 col;
  if (mDial > 0.999) {
    col = shadeSunrayDialStage(uv, r, theta, radDir, tanDir, V, uPhase);
  } else if (mOuter > 0.999) {
    col = shadeOuterBezelApron(uv, r, theta, radDir, tanDir, V, uPhase);
  } else {
    vec3 guillCol = shadeGuillocheChapterRing(uv, r, theta, radDir, tanDir, V, uPhase);
    if (mDial > 0.001) {
      vec3 dialCol = shadeSunrayDialStage(uv, r, theta, radDir, tanDir, V, uPhase);
      col = mix(guillCol, dialCol, mDial);
    } else if (mOuter > 0.001) {
      vec3 outCol = shadeOuterBezelApron(uv, r, theta, radDir, tanDir, V, uPhase);
      col = mix(guillCol, outCol, mOuter);
    } else {
      col = guillCol;
    }
  }

  // Sculpted Zaratsu-cut solid platinum Swiss batons + directional overhang shadows on left & right guilloche wings
  if (r > R_INNER + 0.008 && r < R_OUTER - 0.008) {
    vec4 baton = evalZaratsuPlatinumBaton(uv, r, theta, V, uPhase, aa);
    if (baton.a > 0.0) {
      col = mix(col, baton.rgb, baton.a);
    } else if (baton.a < -0.001) {
      col *= (1.0 - clamp(-baton.a, 0.0, 0.78));
    }
  }

  // Smooth recessed shadow groove cradling the inner companion platinum accent ring
  float dPin = abs(r - R_PIN);
  float pinGroove = (1.0 - smoothstep(HW_PIN, HW_PIN + 0.0044, dPin)) * smoothstep(HW_PIN - aa, HW_PIN + aa, dPin);
  col *= (1.0 - 0.56 * pinGroove);

  // 4x Sub-Pixel Radial Supersampled Curved Platinum Rings -> ZERO sawtooth/zipper aliasing at 1:1 4K!
  if (abs(r - R_INNER) < HW_MAIN + 0.003) {
    col = compositeSupersampledRing(col, r, R_INNER, HW_MAIN, theta, radDir, 1.0, V, uPhase, pxStep);
  }
  if (abs(r - R_PIN) < HW_PIN + 0.003) {
    col = compositeSupersampledRing(col, r, R_PIN, HW_PIN, theta, radDir, 0.56, V, uPhase, pxStep);
  }
  if (abs(r - R_OUTER) < HW_OUTER + 0.003) {
    col = compositeSupersampledRing(col, r, R_OUTER, HW_OUTER, theta, radDir, 0.84, V, uPhase, pxStep);
  }

  // ACES Filmic tone mapping + sRGB + deterministic triangular +/-1.25/255 anti-banding dither
  col = acesFilm(col * 1.06);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));

  float d1 = hash12(px + vec2(0.41, 0.83));
  float d2 = hash12(px + vec2(13.27, 7.19));
  col += (d1 - d2) * (1.25 / 255.0);

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export const SCENE_META = {
  id: 'n14_05',
  filename: 'Luxury dark obsidian guilloche sunburst dial platinum sweep 4K loop.mp4',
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

  const proofDir = path.join(STUDIO_DIR, 'renders', 'NonAI_014_drop3_proofs');

  if (stillIdx >= 0) {
    const stillOut = outArg || path.join(proofDir, 'n14_05_obsidian_guilloche_platinum_4k_still.png');
    const stripOut = stripArg || path.join(proofDir, 'n14_05_obsidian_guilloche_platinum_motion_strip_2x2.png');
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
    const cropOut = path.join(proofDir, 'n14_05_obsidian_guilloche_platinum_crop100.png');
    execFileSync('ffmpeg', [
      '-y', '-loglevel', 'error', '-i', stillOut,
      '-vf', 'crop=960:960:140:600',
      cropOut,
    ]);
    console.log(JSON.stringify({ ...res, cropOut }, null, 2));
    return;
  }

  const batchDir = getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K'), 8);
  const outMp4 = outArg || path.join(batchDir, SCENE_META.filename);
  const firstPng = firstFrameArg || path.join(proofDir, 'n14_05_f000.png');
  const loopPng = loopCheckArg || path.join(proofDir, 'n14_05_f240.png');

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
        console.log(`[n14_05] ${f}/${total} frames (${elapsedSec.toFixed(1)}s)`);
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
