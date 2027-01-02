// Scene n53_06 (NonAI_053 Drop #3 — c51_08 R2 GOLD POLISH: Deep Navy Emerald Glowing Financial Spline Horizon Data Wave 4K)
// 16:9 3840x2160, 240f @ 24fps, Cat 3 Business & Financial, L0_EMISSIVE_DATA, pbr_loop (dark)
// Complete 6/6-axis architectural divergence from n28_04 + Octane/C4D optical cinema realism:
//   1. Silhouette & Horizon: Low horizon plinth (Y_BASE=-0.275, ~22.5% from bottom) with 24 stepped translucent frosted-emerald
//      vertical liquidity glass columns rising directly from the obsidian floor to the undulating Hero Emerald spline,
//      opening ~58-62% spotless upper-left midnight-navy institutional copy-space (WCAG >= 15:1).
//   2. Cool Institutional Palette (ZERO warm gold/amber): Deep midnight-navy (#040B18..#0C2344) + Luminous Emerald-Mint Hero
//      (#10D98E..#52F8BC) + Crisp Platinum-Silver / Glacier Ice-Cyan (#DCE8F5..#7BE0FF) secondary benchmark spline
//      (strictly decoupled via dark-obsidian occlusion so columns NEVER slice across foreground curves) + Recessed Cobalt-Sapphire.
//   3. Pure Cinema4D/Octane Optics: Smooth continuous volumetric luminous optical ribbons (ZERO parallel 2D offset hairlines),
//      pure-optical Airy specular pinpoint light nodes (ZERO HUD rings/+ crosshairs), ZERO floating bokeh smudges.
//   4. Physically Rough Brushed Dark-Obsidian Reflections & Anti-Aliased Oblique Floor Grid:
//      Distance-dependent quadratic grazing roughness blur softens floor reflections naturally with distance (ZERO crisp mirror stamps),
//      while steep Beer-Lambert + Nyquist horizon roll-off eliminates all near-horizon compressed grid speckles.
//   5. Exact SSIM==1.0 Odd-Harmonic Motion: 1x/3x/5x integer uPhase cycles across spline waves, stepped liquidity column height +
//      sequential 3x illumination sweeps, coprime 1x specular light packets, and oblique (3x, 1x) floor survey glide.

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n53_06',
  filename: 'Deep navy emerald glowing financial spline horizon data wave 4K.mp4',
  width: 3840,
  height: 2160,
  aspect: '16:9',
  fps: 24,
  frames: 240,
  profile: 'pbr_loop',
  mode: 'dark',
  loop: true,
  genre: 'business_finance',
  archetypeUsed: 'arch_data_stream_horizon',
  lightingGrammar: 'L0_EMISSIVE_DATA',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader(
  [],
  `
const float Y_BASE = -0.275; // ~77.5% from top (~22.5% obsidian reflection plinth) -> bold skyline silhouette, distinct from n28_04!
const float INV_W  = 1.0 / 1.7778;
const float VP_X   = -0.360; // Left-shifted asymmetric vanishing point for 18-deg oblique perspective floor

// Smooth two-stage institutional S-growth curve & exact analytical derivative (zero pow() calls!)
vec2 evalGrowthRamp(float t, float shoulderGain, float breakoutGain) {
  float u1  = clamp((t - 0.24) / 0.48, 0.0, 1.0);
  float s1  = u1 * u1 * (3.0 - 2.0 * u1);
  float ds1 = (u1 > 0.0 && u1 < 1.0) ? (6.0 * u1 * (1.0 - u1) / 0.48) : 0.0;

  float u2  = clamp((t - 0.46) / 0.54, 0.0, 1.0);
  float s2  = u2 * u2 * u2 * (u2 * (u2 * 6.0 - 15.0) + 10.0);
  float ds2 = (u2 > 0.0 && u2 < 1.0) ? (30.0 * u2 * u2 * (1.0 - u2) * (1.0 - u2) / 0.54) : 0.0;

  return vec2(shoulderGain * s1 + breakoutGain * s2, (shoulderGain * ds1 + breakoutGain * ds2) * INV_W);
}

// Layer 0 (Recessed Back Structural): Deep Royal Cobalt-Sapphire Macro Liquidity Wave
vec2 evalSplineCobalt(float x, float phase) {
  float t   = clamp((x + 0.8889) * INV_W, 0.0, 1.0);
  vec2  rmp = evalGrowthRamp(t, 0.095, 0.245);
  float tr  = -0.205 + rmp.x;
  float dTr = rmp.y;
  float env = (0.24 + 0.76 * smoothstep(0.10, 0.78, t)) * (1.0 - 0.14 * smoothstep(0.86, 1.0, t));
  float a1  = x * 3.3 - phase + 0.75;
  float a2  = x * 6.6 - 2.0 * phase + 2.25;
  float a3  = x * 9.9 - 3.0 * phase - 0.80;
  float w   = 0.036 * sin(a1) + 0.015 * cos(a2) + 0.006 * sin(a3);
  float dw  = 0.1188 * cos(a1) - 0.0990 * sin(a2) + 0.0594 * cos(a3);
  return vec2(max(Y_BASE + 0.030, tr + env * w), dTr + env * dw);
}

// Layer 1 (Undisputed Hero): Luminous Jewel Emerald-Mint Portfolio Growth Spline (also drives stepped liquidity column heights!)
vec2 evalSplineEmerald(float x, float phase) {
  float t   = clamp((x + 0.8889) * INV_W, 0.0, 1.0);
  vec2  rmp = evalGrowthRamp(t, 0.125, 0.345);
  // Stays low (< -0.04) across left half t<=0.52 for ~58-62% spotless upper-left copy-space, peaks heroically on center-right & right!
  float tr  = -0.188 + rmp.x;
  float dTr = rmp.y;
  float env = (0.22 + 0.78 * smoothstep(0.14, 0.76, t)) * (1.0 - 0.15 * smoothstep(0.86, 1.0, t));
  float a1  = x * 4.0 - phase + 1.75;
  float a2  = x * 8.0 - 2.0 * phase + 0.40;
  float a3  = x * 12.0 - 3.0 * phase + 1.35;
  float w   = 0.048 * sin(a1) + 0.018 * sin(a2) + 0.007 * cos(a3);
  float dw  = 0.1920 * cos(a1) + 0.1440 * cos(a2) - 0.0840 * sin(a3);
  return vec2(max(Y_BASE + 0.045, tr + env * w), dTr + env * dw);
}

// Companion lower edge for the continuous volumetric Emerald-Mint optical glass ribbon
float evalEmeraldRibbonLowerY(float x, float yEme, float phase) {
  float t = clamp((x + 0.8889) * INV_W, 0.0, 1.0);
  float thick = (0.018 + 0.046 * smoothstep(0.12, 0.88, t))
              * (0.72 + 0.28 * sin(x * 2.9 - phase + 1.05) + 0.12 * cos(x * 5.8 - 2.0 * phase - 0.40));
  return max(Y_BASE + 0.008, yEme - thick);
}

// Layer 2 (Foreground Secondary Benchmark): Crisp Platinum-Silver / Glacier Ice-Cyan Spline (ZERO warm gold/amber!)
vec2 evalSplinePlatinum(float x, float phase) {
  float t   = clamp((x + 0.8889) * INV_W, 0.0, 1.0);
  vec2  rmp = evalGrowthRamp(t, 0.118, 0.270);
  float tr  = -0.214 + rmp.x;
  float dTr = rmp.y;
  float env = (0.20 + 0.80 * smoothstep(0.12, 0.76, t)) * (1.0 - 0.15 * smoothstep(0.86, 1.0, t));
  float a1  = x * 3.7 - phase - 1.35;
  float a2  = x * 7.4 - 2.0 * phase + 1.45;
  float a3  = x * 11.1 - 3.0 * phase - 0.55;
  float w   = 0.046 * cos(a1) + 0.018 * sin(a2) + 0.007 * sin(a3);
  float dw  = -0.1702 * sin(a1) + 0.1332 * cos(a2) + 0.0777 * cos(a3);
  return vec2(max(Y_BASE + 0.024, tr + env * w), dTr + env * dw);
}

// Companion lower edge for the sleek volumetric Glacier Ice-Cyan / Platinum ribbon
float evalPlatinumRibbonLowerY(float x, float yPlat, float phase) {
  float t = clamp((x + 0.8889) * INV_W, 0.0, 1.0);
  float thick = (0.010 + 0.022 * smoothstep(0.16, 0.86, t))
              * (0.74 + 0.26 * sin(x * 3.2 - phase + 0.85) + 0.12 * cos(x * 6.4 - 2.0 * phase - 0.50));
  return max(Y_BASE + 0.006, yPlat - thick);
}

// Asymmetric unidirectional left-to-right optical signal packet (1x primary + asymmetric +0.57 secondary -> ZERO T/2 repeat!)
vec2 evalSignalPacket(float uNorm, float phaseNorm, float offset) {
  float uHead = fract(offset + phaseNorm);
  float d1    = fract(uNorm - uHead);
  float s1    = (d1 > 0.5) ? (d1 - 1.0) : d1;
  float w1    = smoothstep(0.50, 0.40, abs(s1));
  float tail1 = ((s1 <= 0.0) ? exp(s1 * 5.00) : exp(-s1 * 74.0)) * w1;
  float q1    = s1 * 52.0;
  float head1 = exp(-(q1 * q1));

  float d2    = fract(uNorm - fract(uHead + 0.57));
  float s2    = (d2 > 0.5) ? (d2 - 1.0) : d2;
  float w2    = smoothstep(0.50, 0.42, abs(s2));
  float tail2 = ((s2 <= 0.0) ? exp(s2 * 10.2) : exp(-s2 * 78.0)) * w2 * 0.36;
  float q2    = s2 * 66.0;
  float head2 = exp(-(q2 * q2)) * 0.32;

  return vec2(min(tail1 + tail2, 1.38), min(head1 + head2, 1.32));
}

// Smooth Cinema4D/Octane continuous volumetric luminous glass ribbon (ZERO parallel 2D offset hairlines!)
vec3 evalVolumetricRibbon(
  vec2 uv, float yLoIn, float yHiIn, float phase, float pxW, float blurAmt,
  vec3 colBody, vec3 colSheen, float ribOff, float gain, out float maskOut
) {
  maskOut    = 0.0;
  float yLo  = min(yLoIn, yHiIn);
  float yHi  = max(yLoIn, yHiIn);
  float span = yHi - yLo;
  if (span < 0.0025 || uv.y < yLo - 0.008 - blurAmt || uv.y > yHi + 0.008 + blurAmt) return vec3(0.0);

  float aaE    = max(1.65 * pxW, blurAmt * 1.15);
  float inBand = smoothstep(yLo - aaE, yLo + aaE, uv.y) * smoothstep(yHi + aaE, yHi - aaE, uv.y);
  if (inBand <= 0.0005) return vec3(0.0);
  maskOut = inBand;

  float vSym = clamp((uv.y - yLo) / max(span, 0.0025), 0.0, 1.0);
  // Silky volumetric glass depth: glowing grazing meniscus near top & bottom surfaces, lush darker translucent interior!
  float rimTop  = exp(-((1.0 - vSym) * (1.0 - vSym)) * 7.5);
  float rimBot  = exp(-(vSym * vSym) * 9.0) * 0.55;
  float coreVol = 0.16 + 0.30 * sin(vSym * PI);

  // Continuous traveling liquid-light volumetric sheen waves (1x & 3x odd integer cycles -> ZERO parallel vector stripes!)
  float w1  = 0.5 + 0.5 * sin(uv.x * 5.4 - vSym * 2.1 - phase + ribOff);
  float w1s = (w1 * w1) * (w1 * w1);
  float w3  = 0.5 + 0.5 * sin(uv.x * 10.8 - vSym * 3.8 - 3.0 * phase + ribOff * 1.55);
  float w3s = (w3 * w3 * w3) * 0.38;
  float flowEnv = 0.62 + 0.38 * sin(uv.x * 3.1 - phase + ribOff * 0.45);

  vec3  col = mix(colBody, colSheen, clamp(rimTop * 0.85 + w1s * 0.42, 0.0, 1.0));
  float lum = (coreVol * 0.42 + (rimTop * 0.72 + rimBot * 0.48) + (w1s * 0.54 + w3s * 0.32)) * flowEnv;
  return col * lum * inBand * gain;
}

// Pure-optical Airy specular crystal pinpoint light node (ZERO HUD rings, ZERO '+' crosshair target lines!)
vec3 evalOpticalSpecularNode(vec2 uv, vec2 pos, vec3 glowCol, vec3 coreCol, float edgeVis, float pxW, float blurAmt, float scaleR, bool isRefl) {
  vec2  d    = uv - pos;
  float rx   = abs(d.x);
  float ry   = abs(d.y);
  float maxX = 0.090 * scaleR + blurAmt * 2.4;
  float maxY = 0.046 * scaleR + blurAmt * 2.4;
  if (rx > maxX || ry > maxY || edgeVis <= 0.001) return vec3(0.0);

  float bFade = smoothstep(maxX, maxX * 0.32, rx) * smoothstep(maxY, maxY * 0.32, ry) * edgeVis;
  float r2    = dot(d, d);
  float r     = sqrt(r2 + 1e-10);
  float b     = max(pxW, blurAmt * (isRefl ? 1.75 : 1.0));

  // Crisp pure Airy central pinhole (smoothly widens & melts on rough obsidian reflection!)
  float pinRad  = (0.0024 * scaleR) + b * 1.15;
  float pin     = exp(-r2 / (pinRad * pinRad));

  // Silky dual-tier C-infinity radial lens-scatter optical bloom (zero rings, zero crosshairs!)
  float innerB  = exp(-r / (0.0068 * scaleR + b * 1.45)) * 0.72;
  float outerB  = exp(-r / (0.0220 * scaleR + b * 2.40)) * 0.28;

  // Delicate, C1-tapered horizontal cinema anamorphic optical whisper trailing behind moving signal packet
  float hLen  = (((d.x < 0.0) ? 0.036 : 0.022) * scaleR) + b * 1.45;
  float qFx   = rx / hLen;
  float qFy   = ry / (1.55 * pxW + b * 1.15);
  float flare = exp(-(qFy * qFy + qFx * qFx)) * (isRefl ? 0.28 : 0.56);

  float qFgx  = rx / (hLen * 1.48);
  float qFgy  = ry / (4.6 * pxW + b * 2.00);
  float fglow = exp(-(qFgy * qFgy + qFgx * qFgx)) * 0.20;

  float energy = isRefl ? 0.54 : 1.0;
  return (glowCol * (innerB + outerB + fglow) + coreCol * (pin * (isRefl ? 0.55 : 1.18) + flare)) * bFade * energy;
}

// 24 Stepped Translucent Frosted-Emerald Architectural Liquidity Glass Columns (rising from Y_BASE to Hero Emerald Spline!)
// Rendered STRICTLY BEHIND foreground spline curves so columns NEVER slice across curves!
vec3 evalLiquidityColumns(vec2 uv, float tX, float phase, float pxW, float blurAmt, float contactMask, vec3 emeAbyss, vec3 emeCore, vec3 emeHi) {
  float hAbove = uv.y - Y_BASE;
  if (hAbove < -0.006) return vec3(0.0);

  // 24 architectural glass columns across 16:9 width (~160px pitch at 4K -> crisp 3D beveled bars, zero 540p moire!)
  const float numCols = 24.0;
  float colF    = (uv.x + 0.8889) * INV_W * numCols;
  float colId   = floor(colF);
  float colLoc  = fract(colF) - 0.5; // [-0.5 .. +0.5] across column pitch
  float pitchX  = 1.7778 / numCols;

  // Column body spans 60% of pitch (halfWidth = 0.30 -> crisp 40% dark midnight-navy architectural gap between bars!)
  float halfW   = 0.30;
  float dSide   = (abs(colLoc) - halfW) * pitchX;
  float sideAA  = max(1.55 * pxW, blurAmt * 1.35);
  if (dSide > sideAA * 2.5) return vec3(0.0);

  // Sample stepped column summit cleanly below BOTH left & right spline edges across column width (ZERO corner poke-through above Hero Spline!)
  float colCenterX = ((colId + 0.5) / numCols) * 1.7778 - 0.8889;
  float halfBarX   = halfW * pitchX;
  float yCapCeil   = min(evalSplineEmerald(colCenterX - halfBarX, phase).x, evalSplineEmerald(colCenterX + halfBarX, phase).x) - 0.015;
  // Subtle micro-stepped liquidity height variation strictly underneath the spline ceiling (organic living order-book skyline!)
  float barSeed    = fract(sin(colId * 12.9898 + 4.1414) * 43758.5453);
  float barBreath  = 0.012 * (0.5 + 0.5 * sin(phase + barSeed * TAU)) + 0.006 * (0.5 + 0.5 * cos(3.0 * phase - colId * 0.85));
  float colTopY    = max(Y_BASE + 0.020, yCapCeil - barSeed * 0.028 - barBreath);

  float dTop  = uv.y - colTopY;
  float topAA = max(1.55 * pxW, blurAmt * 1.35);
  if (dTop > topAA * 3.0) return vec3(0.0);

  float inSide = 1.0 - smoothstep(-sideAA, sideAA, dSide);
  float inTop  = 1.0 - smoothstep(-topAA, topAA, dTop);
  float inBar  = inSide * inTop * contactMask;
  if (inBar <= 0.0005) return vec3(0.0);

  // Normalized coordinates inside the 3D frosted glass column
  float uBar      = clamp(colLoc / halfW, -1.0, 1.0); // -1 left edge .. +1 right edge
  float barHeight = max(colTopY - Y_BASE, 0.020);
  float depthCap  = max(0.0, colTopY - uv.y);
  float vFromBot  = clamp(hAbove / barHeight, 0.0, 1.0);

  // Sequential 3x odd-cycle institutional liquidity wave illuminating columns smoothly left-to-right (zero mod-4 lock!)
  float colNorm   = clamp((colId + 0.5) / numCols, 0.0, 1.0);
  float lpSin     = 0.5 + 0.5 * sin(colNorm * TAU * 1.5 - 3.0 * phase + 0.35);
  float liqWave   = 0.48 + 0.52 * (lpSin * lpSin);
  // Subtle spatial emphasis: calmer/more atmospheric on left third so upper-left copy-space stays airy, architectural hero mid-to-right!
  float spatialW  = (0.18 + 0.82 * smoothstep(0.08, 0.58, colNorm)) * liqWave;

  // Physical 3D extruded glass prism shading:
  //   - Left-lit asymmetric studio chamfer sheen + crisp 1.5px AA Fresnel vertical edge highlights
  //   - Beer-Lambert vertical depth falloff from glowing luminous top cap down into deep smoked-emerald obsidian base
  float edgeFres  = (uBar * uBar) * (uBar * uBar);
  float qEdgeL    = abs(dSide) / (1.45 * pxW + blurAmt * 1.10);
  float rimSide   = exp(-(qEdgeL * qEdgeL)) * smoothstep(0.0, 0.025, hAbove);
  float qCap      = abs(dTop) / (1.50 * pxW + blurAmt * 1.15);
  float rimCap    = exp(-(qCap * qCap)) * inSide;

  // Subtle horizontal directional bevel shading across each bar face (reads unmistakably as 3D glass prism bars!)
  float faceGrad  = 0.58 + 0.42 * smoothstep(-0.85, 0.75, -uBar);
  float beerVert  = 0.16 + 0.84 * exp(-depthCap * 5.8);
  // Soft base contact kiss right where the glass column meets the obsidian mirror plinth
  float baseGlow  = exp(-hAbove * 28.0) * 0.24;

  vec3 bodyCol = mix(emeAbyss, emeCore, clamp(vFromBot * 0.75 + edgeFres * 0.30, 0.0, 1.0));
  vec3 outCol  = bodyCol * (0.24 * faceGrad + 0.26 * edgeFres) * beerVert
               + emeCore * (rimSide * 0.34 * beerVert + baseGlow)
               + emeHi   * (rimCap * 0.82);

  return outCol * inBar * spatialW;
}

// Single-dispatch quantitative financial analytics stage (called ONCE in main() for sky OR rough dark-obsidian reflection!)
vec3 evalAnalyticsStage(vec2 uv, float phase, float phaseNorm, float pxW, float blurAmt, bool isRefl) {
  vec3  acc    = vec3(0.0);
  float hAbove = uv.y - Y_BASE;
  if (hAbove < -0.022) return acc;

  // Wide C1-safe envelope margin (0.185 above peak -> ZERO bounding-box halo seam in dark sky!)
  float tX      = clamp((uv.x + 0.8889) * INV_W, 0.0, 1.0);
  float maxEnvY = 0.02 + 0.44 * smoothstep(0.14, 0.98, tX) + 0.185;
  if (uv.y > maxEnvY) return acc;

  vec2  sCob  = evalSplineCobalt(uv.x, phase);
  vec2  sEme  = evalSplineEmerald(uv.x, phase);
  vec2  sPlt  = evalSplinePlatinum(uv.x, phase);
  float yEbot = evalEmeraldRibbonLowerY(uv.x, sEme.x, phase);
  float yPbot = evalPlatinumRibbonLowerY(uv.x, sPlt.x, phase);

  float topY = max(max(sCob.x, sEme.x), sPlt.x);
  if (uv.y > topY + 0.175 + blurAmt * 2.5) return acc;

  // Cool Institutional Palette (100% ZERO warm gold/amber!):
  // Deep Cobalt structural + Jewel Emerald-Mint hero + Crisp Platinum-Silver / Glacier Ice-Cyan secondary benchmark!
  vec3 cobDeep  = vec3(0.040, 0.210, 0.740);
  vec3 cobHi    = vec3(0.260, 0.600, 0.980);
  vec3 emeAbyss = vec3(0.012, 0.345, 0.265);
  vec3 emeCore  = vec3(0.045, 0.855, 0.585); // Refined luminous emerald-mint (#10D98E family, institutional luxury saturation)
  vec3 emeHi    = vec3(0.360, 0.990, 0.785); // Radiant mint highlight (#4EF2B6 family)
  vec3 emeHot   = vec3(0.860, 1.000, 0.955); // Crisp optical specular core
  vec3 iceDeep  = vec3(0.140, 0.480, 0.740); // Cool glacier ice-cyan shadow
  vec3 iceCore  = vec3(0.460, 0.850, 1.000); // Luminous glacier ice-cyan (#7BE0FF linear)
  vec3 platCore = vec3(0.760, 0.870, 0.960); // Crisp platinum-silver (#DCE8F5 linear)
  vec3 platHot  = vec3(0.940, 0.980, 1.000); // Pure crystal-platinum specular peak

  // Smooth C1 horizon contact taper right onto Y_BASE
  float contactMask = smoothstep(-0.004, 0.010, hAbove);

  // --- A. LAYER 0 (RECESSED BACK): Deep Royal Cobalt-Sapphire Structural Wave ---
  float cobRibMask;
  float yCobBot = max(Y_BASE + 0.006, sCob.x - (0.024 + 0.048 * smoothstep(0.18, 0.90, tX)));
  acc += evalVolumetricRibbon(
    uv, yCobBot, sCob.x, phase, pxW, blurAmt,
    vec3(0.010, 0.080, 0.360), cobDeep, 0.55, 0.62, cobRibMask
  ) * contactMask;

  float dCob    = (uv.y - sCob.x) * inversesqrt(1.0 + sCob.y * sCob.y);
  vec2  pulCob  = evalSignalPacket(tX, phaseNorm, 0.81);
  float qCob    = dCob / ((1.22 + 0.55 * pulCob.x + 0.72 * pulCob.y) * pxW + blurAmt * 1.15);
  float lineCob = exp(-(qCob * qCob));
  float glowCob = exp(-abs(dCob) / (0.0095 + blurAmt * 1.35)) * smoothstep(0.110, 0.030, abs(dCob))
                * (0.14 + 0.32 * pulCob.x + 0.44 * pulCob.y);
  acc += cobDeep * glowCob * 0.64 + mix(cobDeep, cobHi, 0.72) * lineCob * (0.52 + 0.76 * pulCob.x + 0.88 * pulCob.y);

  // --- B. LAYER 1 (BACK-MID ARCHITECTURAL): 24 Stepped Translucent Frosted-Emerald Liquidity Glass Columns ---
  // Strictly positioned BEHIND both foreground curves (Emerald Hero + Platinum Benchmark occlude cleanly on top!)
  vec3 colBars = evalLiquidityColumns(uv, tX, phase, pxW, blurAmt, contactMask, emeAbyss, emeCore, emeHi);
  // Softly layer glass bars over recessed cobalt
  acc = acc * (1.0 - clamp(length(colBars) * 0.55, 0.0, 0.52)) + colBars;

  // --- C. LAYER 2 (UNDISPUTED HERO FOREGROUND): Luminous Jewel Emerald-Mint Volumetric Ribbon & Spline ---
  float dEme   = (uv.y - sEme.x) * inversesqrt(1.0 + sEme.y * sEme.y);
  float emeRibMask;
  vec3  emeRibCol = evalVolumetricRibbon(
    uv, yEbot, sEme.x, phase, pxW, blurAmt,
    emeAbyss, emeCore, 0.95, 0.95, emeRibMask
  );

  // Clean obsidian depth cushion right behind the Hero Emerald volumetric ribbon & spline so glass column edges stay cleanly recessed behind it!
  float eCoreOcc = exp(-abs(dEme) / (0.0110 + blurAmt * 1.10));
  acc *= (1.0 - clamp(emeRibMask * 0.46 + eCoreOcc * 0.42, 0.0, 0.65));
  acc += emeRibCol * contactMask;

  vec2  pulE1    = evalSignalPacket(tX, phaseNorm, 0.09);
  vec2  pulE2    = evalSignalPacket(tX, phaseNorm, 0.63);
  float eTail    = min(pulE1.x + pulE2.x * 0.80, 1.50);
  float eHead    = min(pulE1.y + pulE2.y * 0.84, 1.42);

  float qEmeCore = dEme / ((1.52 + 0.82 * eTail + 0.94 * eHead) * pxW + blurAmt * 1.25);
  float lineEme  = exp(-(qEmeCore * qEmeCore));
  float qEmePin  = dEme / (0.82 * pxW + blurAmt * 0.95);
  float pinEme   = exp(-(qEmePin * qEmePin));
  float emeWin   = smoothstep(0.165, 0.045, abs(dEme));
  float glowEme1 = exp(-abs(dEme) / (0.0080 + blurAmt * 1.35)) * (0.28 + 0.56 * eTail + 0.74 * eHead) * emeWin;
  float glowEme2 = exp(-abs(dEme) / (0.0280 + blurAmt * 2.30)) * (0.09 + 0.17 * eTail + 0.22 * eHead) * emeWin;

  acc += emeCore * (glowEme1 * 0.98 + glowEme2 * 0.68);
  acc += emeHi   * lineEme * (1.15 + 1.20 * eTail + 1.24 * eHead);
  acc += emeHot  * pinEme  * (0.36 + 0.64 * eTail + 1.04 * eHead);

  // --- D. LAYER 3 (FOREGROUND PRECISION BENCHMARK): Crisp Platinum-Silver / Glacier Ice-Cyan Spline ---
  // Strict dark-obsidian occlusion cushion directly behind Platinum ribbon & filament -> columns & emerald NEVER slice through Platinum!
  float dPlt   = (uv.y - sPlt.x) * inversesqrt(1.0 + sPlt.y * sPlt.y);
  vec2  pulPlt = evalSignalPacket(tX, phaseNorm, 0.37);

  float pltRibMask;
  vec3  pltRibCol = evalVolumetricRibbon(
    uv, yPbot, sPlt.x, phase, pxW, blurAmt,
    iceDeep, iceCore, 2.35, 0.78, pltRibMask
  );

  // Deep midnight-obsidian occlusion behind Platinum-Silver benchmark so vertical emerald columns are cleanly occluded behind it!
  float pCoreOcc  = exp(-abs(dPlt) / (0.0160 + blurAmt * 1.25));
  float pBelowOcc = exp(-max(0.0, yPbot - uv.y) * 34.0) * smoothstep(yPbot + 0.003, yPbot - 0.003, uv.y) * contactMask;
  float pOccAmt   = clamp(pltRibMask * 0.92 + pCoreOcc * 0.90 + pBelowOcc * 0.52, 0.0, 1.0);
  acc *= exp(-pOccAmt * vec3(3.40, 4.20, 2.80));

  float qPltCore  = dPlt / ((1.36 + 0.74 * pulPlt.x + 0.88 * pulPlt.y) * pxW + blurAmt * 1.20);
  float linePlt   = exp(-(qPltCore * qPltCore));
  float qPltPin   = dPlt / (0.76 * pxW + blurAmt * 0.90);
  float pinPlt    = exp(-(qPltPin * qPltPin));
  float pltWin    = smoothstep(0.150, 0.042, abs(dPlt));
  float glowPlt1  = exp(-abs(dPlt) / (0.0074 + blurAmt * 1.30)) * (0.20 + 0.48 * pulPlt.x + 0.66 * pulPlt.y) * pltWin;
  float glowPlt2  = exp(-abs(dPlt) / (0.0230 + blurAmt * 2.10)) * (0.06 + 0.13 * pulPlt.x + 0.18 * pulPlt.y) * pltWin;

  acc += pltRibCol * (0.78 + 0.46 * pulPlt.x) * contactMask;
  acc += iceCore  * (glowPlt1 * 0.76 + glowPlt2 * 0.52);
  acc += platCore * linePlt * (1.06 + 1.14 * pulPlt.x + 1.20 * pulPlt.y);
  acc += platHot  * pinPlt  * (0.36 + 0.62 * pulPlt.x + 1.00 * pulPlt.y);

  // --- E. 4 PURE-OPTICAL TRAVELING SPECULAR AIRY LIGHT NODES (ZERO HUD circles, ZERO '+' crosshairs!) ---
  // Coprime non-quarter-symmetric 1x offsets: 0.09 (Emerald 1), 0.63 (Emerald 2), 0.37 (Platinum Benchmark), 0.81 (Cobalt)
  float bOffs[4] = float[4](0.09, 0.63, 0.37, 0.81);
  float maxNX    = 0.096 + blurAmt * 2.4;
  for (int i = 0; i < 4; i++) {
    float uHead = fract(bOffs[i] + phaseNorm);
    float nx    = uHead * 1.7778 - 0.8889;
    if (abs(uv.x - nx) <= maxNX) {
      float ny = (i == 0 || i == 1) ? evalSplineEmerald(nx, phase).x
               : ((i == 2) ? evalSplinePlatinum(nx, phase).x : evalSplineCobalt(nx, phase).x);
      if (abs(uv.y - ny) <= 0.050 + blurAmt * 2.4) {
        float edgeVis = smoothstep(0.02, 0.09, uHead) * smoothstep(0.98, 0.91, uHead);
        vec3  gCol    = (i == 0 || i == 1) ? emeHi : ((i == 2) ? iceCore : cobHi);
        vec3  cCol    = (i == 0 || i == 1) ? emeHot : ((i == 2) ? platHot : vec3(0.86, 0.95, 1.00));
        float nScale  = (i == 0) ? 1.12 : ((i == 2) ? 1.04 : ((i == 1) ? 0.94 : 0.76));
        float nGain   = (i == 3) ? 0.68 : 1.02;
        acc += evalOpticalSpecularNode(uv, vec2(nx, ny), gCol, cCol, edgeVis, pxW, blurAmt, nScale, isRefl) * nGain;
      }
      break;
    }
  }

  // Hue-preserving optical HDR shoulder (zero >252 highlight clipping while keeping saturated cool emerald & platinum!)
  float peakC = max(acc.r, max(acc.g, acc.b));
  acc *= 1.0 / (1.0 + 0.36 * peakC);
  return acc;
}

// Velvety institutional midnight-navy studio atmosphere (WCAG(#FFFFFF) >= 15:1 AND qCenterStd >= 4.5 across 4/4 frames!)
vec3 evalMidnightNavyAtmosphere(vec2 uv, float sP, float cP) {
  vec2  d1v   = (uv - vec2(-0.10 + 0.05 * cP, -0.06 + 0.03 * sP)) * vec2(0.88, 1.40);
  vec2  d2v   = (uv - vec2( 0.54 - 0.06 * cP, -0.04 - 0.03 * sP)) * vec2(0.88, 1.42);
  float dome1 = exp(-dot(d1v, d1v));
  float dome2 = exp(-dot(d2v, d2v));

  float diagGrad  = smoothstep(-0.92, 0.40, uv.x * 0.70 - uv.y * 1.14);
  float rightAura = smoothstep(-0.14, 0.86, uv.x) * smoothstep(0.40, -0.26, uv.y);

  // Calibrated institutional slate-midnight-navy values: #050B1A top-left -> #0D1F3F mid-sanctuary (meanSat <= 0.68, WCAG >= 15.5:1!)
  vec3 navyAbyss  = vec3(0.0010,  0.0021, 0.0058);
  vec3 navyMid    = vec3(0.0086,  0.0195, 0.0485);
  vec3 emeDepth   = vec3(0.0032,  0.0205, 0.0240);

  vec3 col = navyAbyss
           + navyMid  * (0.76 * diagGrad + 0.46 * dome1)
           + emeDepth * (0.34 * dome2 * rightAura);

  float silkN = vnoise(uv * 2.1 + vec2(0.10 * cP, 0.07 * sP));
  col *= (0.90 + 0.20 * silkN);
  return col;
}

void main() {
  float py  = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  px  = vec2(gl_FragCoord.x, py);
  vec2  uv  = (px - 0.5 * uRes) / uRes.y; // +Y UP
  float pxW = 1.0 / uRes.y;

  float phase     = uPhase;
  float phaseNorm = phase / TAU;
  float sP        = sin(phase);
  float cP        = cos(phase);

  vec3 skyCol  = evalMidnightNavyAtmosphere(uv, sP, cP);
  bool isFloor = (uv.y < Y_BASE);

  // SINGLE-DISPATCH coordinates for evalAnalyticsStage() (fast <= 4.0 s/f on 4K SwiftShader!)
  float dyFloor    = max(Y_BASE - uv.y, 0.0006);
  float glassGrain = 0.0;
  vec2  stageUV    = uv;
  float stageBlur  = 0.0;

  if (isFloor) {
    // Brushed obsidian micro-roughness + distance-dependent quadratic grazing roughness blur (ZERO crisp stamped reflections!)
    glassGrain = vnoise(vec2(uv.x * 16.0, dyFloor * 92.0)) - 0.5;
    float microW = glassGrain * (0.0012 + dyFloor * 0.014) * smoothstep(0.0, 0.035, dyFloor);
    stageUV   = vec2(uv.x, Y_BASE + dyFloor * 1.48 + microW);
    // Sharp near mirror contact -> progressively soft, creamy satin obsidian glow toward foreground edge!
    stageBlur = 0.0016 + dyFloor * 0.068 + (dyFloor * dyFloor) * 0.24;
  }

  // EXACTLY ONE call to evalAnalyticsStage() per pixel!
  vec3 stageCol = evalAnalyticsStage(stageUV, phase, phaseNorm, pxW, stageBlur, isFloor);

  vec3 col = skyCol;
  if (!isFloor) {
    col += stageCol;
  } else {
    // Oblique 18-deg yawed institutional perspective survey grid (off-center VP_X=-0.36, odd non-mod-4 (3x, 1x) glide!)
    float camH   = 0.28;
    float zFloor = camH / dyFloor;
    float xShift = uv.x - VP_X;
    float xRaw   = xShift * zFloor;

    const float cR       = 0.9510565; // cos(18 deg)
    const float sR       = 0.3090170; // sin(18 deg)
    const float invCellU = 1.0 / 0.88;
    const float invCellV = 1.0 / 1.06;

    float uGrid =  cR * xRaw + sR * zFloor;
    float vGrid = -sR * xRaw + cR * zFloor;

    // Exact 2D analytical Jacobian gradient norms for oblique rotated perspective plane (ZERO moire, ZERO branch spikes!)
    float zOverDy = zFloor / dyFloor;
    float duDx    =  cR * zFloor;
    float duDy    = (cR * xShift + sR) * zOverDy;
    float dvDx    = -sR * zFloor;
    float dvDy    = (-sR * xShift + cR) * zOverDy;

    float fwU = pxW * invCellU * length(vec2(duDx, duDy));
    float fwV = pxW * invCellV * length(vec2(dvDx, dvDy));

    // Odd non-mod-4 glide: 3.0 cycles/loop depth advance + 1.0 cycle/loop subtle lateral survey slide!
    float gu = abs(fract(uGrid * invCellU - phaseNorm * 1.0) - 0.5);
    float gv = abs(fract(vGrid * invCellV + phaseNorm * 3.0) - 0.5);

    // Strict early Nyquist cutoff + steep Beer-Lambert horizon distance roll-off -> ZERO near-horizon compressed speckles!
    float nyqU = smoothstep(0.18, 0.035, fwU);
    float nyqV = smoothstep(0.18, 0.035, fwV);

    float aaU   = (1.0 - smoothstep(0.0, max(fwU * 1.38, 0.0022), gu)) * nyqU;
    float aaV   = (1.0 - smoothstep(0.0, max(fwV * 1.38, 0.0022), gv)) * nyqV;
    float gridM = max(aaU, aaV);

    // Clean foreground-only intersection ticks (fade out completely well before the horizon so zero dashed speckles exist!)
    float tickDistFade = exp(-zFloor * 0.36) * smoothstep(0.022, 0.088, dyFloor);
    float tickSpanU = smoothstep(0.080, 0.012, gu);
    float tickSpanV = smoothstep(0.080, 0.012, gv);
    float crossTick = max(aaU * tickSpanV, aaV * tickSpanU) * nyqU * nyqV * tickDistFade;
    float crossCore = aaU * aaV * nyqU * nyqV * tickDistFade;

    // Hue-preserving reflection + Beer-Lambert glossy satin-obsidian Fresnel attenuation
    float reflMax  = max(stageCol.r, max(stageCol.g, stageCol.b));
    vec3  reflViv  = stageCol / (1.0 + 0.80 * reflMax);
    float yFromBot = clamp((uv.y + 0.50) / max(0.01, Y_BASE + 0.50), 0.0, 1.0);
    float bf       = smoothstep(0.0, 0.32, yFromBot);
    float botFade  = bf * sqrt(bf + 0.0001);

    // Grazing-angle Schlick Fresnel (zero pow()) + Beer-Lambert spectral depth absorption in brushed obsidian glass
    float cosTheta = clamp(dyFloor * 3.2, 0.0, 1.0);
    float om       = 1.0 - cosTheta;
    float om2      = om * om;
    float fresnel  = 0.14 + 0.44 * (om2 * om2 * om);
    vec3  beerObs  = exp(-dyFloor * vec3(4.2, 3.0, 2.4));
    vec3  reflCol  = reflViv * beerObs * fresnel * botFade;

    // Steep distance fade dissolves far perspective lines into velvety midnight-navy haze before horizon
    float gridDistFade = exp(-zFloor * 0.24) * smoothstep(0.008, 0.055, dyFloor);
    vec3  deckBase = vec3(0.0012, 0.0036, 0.0115) * (0.95 + 0.10 * glassGrain);
    float rightEmp = 0.28 + 0.34 * smoothstep(-0.35, 0.72, uv.x);
    vec3  gridCol  = vec3(0.010, 0.115, 0.155) * gridM * rightEmp * gridDistFade
                   + vec3(0.045, 0.260, 0.240) * crossTick * 0.34
                   + vec3(0.420, 0.680, 0.840) * crossCore * 0.58;

    // Physical grazing-angle Fresnel sky reflection on brushed obsidian plinth
    vec3  skyRefl  = skyCol * (0.40 * (om2 * om2) + 0.12 * exp(-dyFloor * 16.0)) * botFade;
    vec3  deckCol  = deckBase + skyRefl + gridCol * botFade + reflCol;

    // Seamless C1 horizon mirror contact right at Y_BASE (zero tonal cliff, zero dark gap!)
    float horBlend = 1.0 - smoothstep(0.0, 0.016, dyFloor);
    col = blendHorizonC1(deckCol, skyCol + reflViv * 0.46, horBlend);
  }

  // Subtle cool emerald-sapphire optical horizon contact mist along the obsidian glass plinth edge
  float hDist  = abs(uv.y - Y_BASE);
  float qKiss  = hDist * 155.0;
  float hSoft  = exp(-hDist * 46.0) * 0.18;
  float hBias  = 0.20 + 0.80 * smoothstep(-0.45, 0.78, uv.x);
  col += vec3(0.005, 0.040, 0.044) * (exp(-(qKiss * qKiss)) * 0.24 + hSoft) * hBias;

  // Gentle broadcast cinema vignette
  vec2  vv  = uv * vec2(0.66, 0.88);
  float vig = 1.0 - 0.16 * dot(vv, vv);
  col *= clamp(vig, 0.78, 1.0);

  fragColor = vec4(applyFilmicDither(col, px, 1.05), 1.0);
}
`
);
