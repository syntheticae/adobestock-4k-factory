// Scene c47_02 (future n47_02 — V11 Seed R2 Polish: arch_wind_streamline_map_3d):
// Bright studio 3D wind streamline climate flow map vertical 4K
// 9:16 Vertical (2160x3840) | 240f @ 24fps (10.0s) | Light Mode | pbr_loop (SSIM == 1.0)
// Archetype: arch_wind_streamline_map_3d (cluster: global_data_networks)
// Genre: clean_energy_esg (Category 5) | Lighting Grammar: L12_CLEAN_STUDIO_INFOGRAPHIC

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'c47_02',
  conceptId: 'c47_02',
  title: 'Bright studio 3D wind streamline climate flow map vertical 4K',
  filename: 'Bright studio 3D wind streamline climate flow map vertical 4K.mp4',
  width: 2160,
  height: 3840,
  aspect: '9:16',
  fps: 24,
  frames: 240,
  stillFrame: 120,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'light',
  monochrome: false,
  loop: true,
  genre: 'clean_energy_esg',
  category: 5,
  archetype: 'arch_wind_streamline_map_3d',
  archetypeUsed: 'arch_wind_streamline_map_3d',
  lightingGrammar: 'L12_CLEAN_STUDIO_INFOGRAPHIC',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
const float FOCAL      = 2.95;
// Portrait-proportioned meteorological instrument tablet (~56-59% of 9:16 height, ~5% symmetric side margins)
const vec2  PLATE_HS   = vec2(1.48, 2.16);
const float PLATE_R    = 0.145;
const vec2  MAP_HS     = vec2(1.36, 2.02);
const float MAP_R      = 0.088;
const float SKIRT_H    = 0.022;
const float SLAB_H     = 0.142;

// Three elevated laminar airflow altitudes hovering inside the recessed wind-tunnel chart cavity
const float LAYER_Y0   = 0.050;
const float LAYER_Y1   = 0.092;
const float LAYER_Y2   = 0.136;

// Synoptic Rossby jetstream + NW Low cyclonic hub & SE High anticyclonic hub
const vec2  LOW_CTR    = vec2(-0.56, -0.60);
const vec2  HIGH_CTR   = vec2( 0.56,  0.60);
const float ROSS_COS   = 0.867819; // cos(-0.52) -> dramatic SW-to-NE S-wave jetstream
const float ROSS_SIN   = -0.496880;
const float VORTEX_AMP = 0.72;
const float VORTEX_SIG = 0.68;
const float WAVE_AMP   = 0.46;
const float WAVE_FREQ  = 1.48;
const float N_BANDS    = 2.95;
const float HUB_R      = 0.184;
const float HUB_H      = 0.050;

// ONE unified upper-left studio softbox key light + gentle right-front bounce fill
const vec3  L_KEY      = normalize(vec3(-0.52, 0.76, -0.39));
const vec3  L_FILL     = normalize(vec3( 0.48, 0.56,  0.67));
const vec2  SH_SLOPE   = vec2(0.68421, 0.51316); // -L_KEY.xz / L_KEY.y

float smoothDown(float lo, float hi, float x) {
  return 1.0 - smoothstep(lo, hi, x);
}

float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

float sdRoundBox2D(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + vec2(r);
  return length(max(q, vec2(0.0))) + min(max(q.x, q.y), 0.0) - r;
}

float sdCap2D(vec2 p, vec2 a, vec2 b, float ra, float rb) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
  return length(pa - ba * h) - mix(ra, rb, h);
}

float sdSeg2D(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
  return length(pa - ba * h);
}

float sdEllip2D(vec2 p, vec2 c, vec2 r) {
  vec2 q = (p - c) / r;
  return (length(q) - 1.0) * min(r.x, r.y);
}

// Color-preserving luminous studio daylight shoulder (clip252 == 0%, p98 ~ 242..247, CAMBI <= 0.1)
vec3 daylightShoulder(vec3 linCol, vec2 px, float gSeed) {
  vec3 srgb = pow(max(linCol, vec3(0.0)), vec3(1.0 / 2.2));
  float peak = max(srgb.r, max(srgb.g, srgb.b));
  if (peak > 0.942) {
    float comp = 0.942 + 0.032 * tanh((peak - 0.942) / 0.088);
    srgb *= comp / peak;
  }
  float g2 = hash12(px + vec2(79.13, 29.47));
  float dither = (gSeed - g2) * (1.20 / 255.0);
  return clamp(srgb + vec3(dither), vec3(0.0), vec3(0.976));
}

// Bright Architectural Alabaster Studio Cyclorama (#F2F5F9..#F7F9FC, WCAG #1E1A17 >= 12.5:1)
vec3 sampleAlabasterSweep(vec2 uv, vec2 px, float gSeed) {
  vec2 keyD = (uv - vec2(0.45, 0.44)) * vec2(1.06, 0.88);
  float r2 = dot(keyD, keyD) * 1.15;
  float softbox = 1.0 / (1.0 + r2 + 0.42 * r2 * r2);

  float diag = clamp((1.0 - uv.x) * 0.24 + (1.0 - uv.y) * 0.72, 0.0, 1.0);
  float topRoll = smoothstep(0.48, 1.00, uv.y);

  float lum = clamp(0.805 + 0.128 * softbox + 0.082 * diag - 0.098 * topRoll, 0.742, 0.962);
  vec3 coolAlb = vec3(0.918, 0.948, 0.988);
  vec3 keyAlb  = vec3(0.992, 0.995, 1.000);
  vec3 col = mix(coolAlb, keyAlb, clamp(softbox * 0.66 + (1.0 - topRoll) * 0.34, 0.0, 1.0)) * lum;

  vec2 gPx = px * (1080.0 / max(uRes.y, 1.0));
  float tooth = (vnoise(gPx * 0.16 + vec2(9.2, 17.4)) - 0.5) * 0.008;
  col *= 1.0 + tooth + (gSeed - 0.5) * 0.004;
  return col;
}

// Layered coastal shelf SDF (smooth NW bay & SW cusp, zero acute V-dart spike or micro-loop speck!)
float coastalLandSdf(vec2 p) {
  float ripple = 0.024 * sin(p.x * 4.6 + p.y * 3.2)
               + 0.010 * cos(p.x * 7.8 - p.y * 5.6);

  // NW mainland cape (broad graceful bay — zero acute V-hairpin fold or trapped lobe speck!)
  float dNW = sdCap2D(p, vec2(-1.46, -2.06), vec2(-0.88, -1.52), 0.36, 0.25);
  dNW = smin(dNW, sdCap2D(p, vec2(-1.46, -1.50), vec2(-1.14, -1.16), 0.26, 0.19), 0.28);
  dNW = smin(dNW, sdEllip2D(p, vec2(-0.98, -1.86), vec2(0.32, 0.23)), 0.18);

  // Eastern continental ridge & cove
  float dE = sdCap2D(p, vec2(1.44, -1.62), vec2(1.06, -0.78), 0.34, 0.21);
  dE = smin(dE, sdCap2D(p, vec2(1.12, -0.74), vec2(1.40, 0.04), 0.19, 0.27), 0.16);
  dE = smin(dE, sdEllip2D(p, vec2(1.40, -1.08), vec2(0.24, 0.44)), 0.14);

  // Southern archipelago ridge & headland (softened inner contour cusp!)
  float dS = sdCap2D(p, vec2(-1.42, 1.66), vec2(-0.74, 1.98), 0.27, 0.22);
  dS = smin(dS, sdCap2D(p, vec2(-0.68, 2.00), vec2(-0.14, 1.84), 0.20, 0.16), 0.24);

  // Far SE rocky headland
  float dSE = sdCap2D(p, vec2(0.96, 2.02), vec2(1.46, 1.52), 0.19, 0.25);

  return min(min(dNW, dE), min(dS, dSE)) + ripple;
}

// Fast analytical divergence-free Rossby wave stream function (ZERO atan/log, ZERO saddle blobs!)
void evalWindField(vec2 p, out float psi, out float phi, out vec2 gradPsi, out float speed, out float isobarPsi) {
  float u =  ROSS_COS * p.x + ROSS_SIN * p.y;
  float v = -ROSS_SIN * p.x + ROSS_COS * p.y;

  vec2 dL = p - LOW_CTR;
  vec2 dH = p - HIGH_CTR;
  float rL2 = dot(dL, dL);
  float rH2 = dot(dH, dH);

  float invS = 1.0 / VORTEX_SIG;
  float eL = exp(-rL2 * invS);
  float eH = exp(-rH2 * invS);

  float eW = exp(-v * v * 0.16);
  float arg = u * WAVE_FREQ + 0.12;
  float sU = sin(arg);
  float cU = cos(arg);

  psi = v + WAVE_AMP * sU * eW - VORTEX_AMP * eL + VORTEX_AMP * eH;
  isobarPsi = psi - 0.42 * eL + 0.42 * eH;

  float dpsiDu = WAVE_AMP * WAVE_FREQ * cU * eW;
  float dpsiDv = 1.0 - WAVE_AMP * 0.32 * v * sU * eW;
  vec2 gWave = vec2(
    dpsiDu * ROSS_COS - dpsiDv * ROSS_SIN,
    dpsiDu * ROSS_SIN + dpsiDv * ROSS_COS
  );
  vec2 gVort = (2.0 * VORTEX_AMP * invS) * (eL * dL - eH * dH);
  gradPsi = gWave + gVort;
  speed = length(gradPsi);

  phi = u + 0.24 * cU * eW;
}

// Rich continuous diverging meteorological ramp (ZERO pale vanishing gap, ZERO olive-brown mud!)
// #0369A1 (deep ocean cobalt) -> #0284C7 (cobalt-sky) -> #0D9488 (crisp rich teal)
// -> chroma-lifted sun-gold -> #F59E0B (rich warm amber) -> #EA580C (vivid coral-orange)
vec3 windSpeedColor(float sp) {
  float v = smoothstep(0.46, 2.34, sp);
  vec3 cDeep  = vec3(0.002, 0.142, 0.358); // #0369A1
  vec3 cSky   = vec3(0.001, 0.231, 0.576); // #0284C7
  vec3 cTeal  = vec3(0.004, 0.305, 0.254); // #0D9488
  vec3 cAmber = vec3(0.916, 0.340, 0.002); // #F59E0B
  vec3 cCoral = vec3(0.824, 0.098, 0.002); // #EA580C

  vec3 c = mix(cDeep, cSky, smoothstep(0.00, 0.26, v));
  c = mix(c, cTeal, smoothstep(0.24, 0.45, v));
  float tGold = smoothstep(0.47, 0.53, v);
  c = mix(c, cAmber, tGold);
  float mid = sin(tGold * PI);
  c = vec3(c.r + 0.10 * mid, c.g + 0.08 * mid, c.b * (1.0 - 0.55 * mid));
  c = mix(c, cCoral, smoothstep(0.72, 1.00, v));
  return clamp(c, vec3(0.0), vec3(1.0));
}

// Analytical studio environment reflection matching L_KEY + L_FILL
vec3 sampleStudioEnv(vec3 R) {
  vec3 base = mix(vec3(0.10, 0.13, 0.17), vec3(0.80, 0.86, 0.93), clamp(R.y * 0.90 + 0.14, 0.0, 1.0));
  float bx = R.x + 0.32;
  float bz = R.z + 0.26;
  float topBox = smoothstep(0.18, 0.72, R.y) / (1.0 + 16.0 * bx * bx + 10.0 * bz * bz);
  float fillStrip = smoothstep(0.06, 0.54, R.y) / (1.0 + 22.0 * (R.z - 0.64) * (R.z - 0.64) + 5.0 * (R.x - 0.3) * (R.x - 0.3));
  float negFill = 1.0 - 0.52 / (1.0 + 10.0 * (R.x - 0.72) * (R.x - 0.72) + 4.5 * R.y * R.y);
  return max((base + vec3(1.50, 1.56, 1.66) * topBox + vec3(0.92, 0.98, 1.08) * fillStrip) * negFill, vec3(0.03));
}

// Evaluates hovering spiraling cyclone/anticyclone ring arcs orbiting cleanly outside L & H hubs
vec4 evalVortexSpiralArc(vec2 p, vec2 ctr, bool isHigh, int layerIdx, float tLoop, float aaWorld, out vec3 outCol, out vec2 outGrad, out float outHead) {
  outCol = vec3(0.0);
  outGrad = vec2(1.0, 0.0);
  outHead = 0.0;
  vec2 d = p - ctr;
  float r = length(d);
  // Strict outer clearance: sits cleanly in annulus [HUB_R + 0.095 .. HUB_R + 0.245]
  if (r < HUB_R + 0.07 || r > HUB_R + 0.27) return vec4(0.0);

  // Assign inner spiral to layer 0, outer spiral to layer 1 (zero z-fight!)
  float r0 = (layerIdx == 0) ? (HUB_R + 0.112) : ((layerIdx == 1) ? (HUB_R + 0.188) : -1.0);
  if (r0 < 0.0) return vec4(0.0);

  // Gentle inward/outward logarithmic spiral pitch (~9 deg)
  float ang = atan(d.y, d.x);
  float sDir = isHigh ? 1.0 : -1.0; // On chart (+x East, +y South): +ang is CW (High), -ang is CCW (Low)!
  float rSpiral = r0 + 0.006 * sin(ang * 2.0 - sDir * uPhase * 3.0);
  float dr = r - rSpiral;
  float absDr = abs(dr);

  // 2 sleek arcs per ring rotating strictly at odd non-mod-4 harmonic (3x loop!), leading chevron always forward!
  float phaseCoord = fract((sDir * ang) * (2.0 / TAU) - 3.0 * tLoop + (isHigh ? 0.35 : 0.08));
  // Leading tip at phaseCoord = 0.84, trailing backwards
  float sBack = fract(0.84 - phaseCoord);
  float tailLen = 0.56;

  float aaR = max(aaWorld * 1.55, 0.0026);
  // Subtle continuous hairline orbital guide ring
  float guide = smoothDown(0.0030, 0.0030 + aaR, absDr) * 0.20;
  float comet = 0.0;
  float sNorm = 0.0;
  float headGlow = 0.0;

  if (sBack < tailLen) {
    float uTail = sBack / tailLen;
    // Crisp angular geometric vector chevron arrowhead matching main wind darts
    float spineW = 0.0145 * (0.28 + 0.78 * pow(max(1.0 - uTail, 0.0), 0.88));
    float tChev = clamp(uTail / 0.056, 0.0, 1.0);
    float dartW = 0.0145 * 2.15 * tChev;
    float barbCut = smoothstep(0.048, 0.068, uTail);
    float hw = (uTail < 0.068) ? mix(dartW, spineW, barbCut) : spineW;
    float bodyMask = smoothDown(max(hw, 0.0018) - aaR, max(hw, 0.0018) + aaR, absDr);
    float fade = smoothstep(1.0, 0.62, uTail) * smoothstep(0.0, 0.007, uTail);
    comet = bodyMask * fade;
    sNorm = clamp(dr / max(hw, 0.003), -1.0, 1.0);
    headGlow = smoothDown(0.0, 0.16, uTail) * smoothstep(0.0, 0.012, uTail);
    outHead = headGlow;
  }

  float alpha = max(guide, comet);
  if (alpha <= 0.003) return vec4(0.0);

  outGrad = d / max(r, 1e-4);
  vec3 cArc = isHigh
    ? ((layerIdx == 0) ? vec3(0.916, 0.340, 0.002) : vec3(0.004, 0.376, 0.371))
    : ((layerIdx == 0) ? vec3(0.001, 0.231, 0.576) : vec3(0.004, 0.376, 0.371));
  outCol = mix(cArc * 0.72, cArc, clamp(comet / max(alpha, 1e-4), 0.0, 1.0));
  return vec4(alpha, comet, sNorm, isHigh ? 0.78 : 0.32);
}

// Evaluates hovering laminar streamline ribbons, directional chevrons & orbiting hub spirals
vec4 evalWindLayer(vec2 p, int layerIdx, float tLoop, float aaWorld, out vec3 outRibCol, out vec2 outGrad, out float outCometHead) {
  outRibCol = vec3(0.0);
  outGrad = vec2(1.0, 0.0);
  outCometHead = 0.0;

  // Clip strictly inside inner recessed chart cavity
  float dMap = sdRoundBox2D(p, MAP_HS - vec2(0.112), MAP_R * 0.72);
  if (dMap > 0.01) return vec4(0.0);
  float edgeMask = smoothDown(-0.155, -0.004, dMap);

  float dLow  = length(p - LOW_CTR);
  float dHigh = length(p - HIGH_CTR);
  float minHubD = min(dLow, dHigh);

  // Orbiting cyclonic CCW / anticyclonic CW spiral ribbons hugging outside both hubs (layers 0 & 1)
  if (layerIdx < 2 && minHubD < HUB_R + 0.27) {
    vec3 arcCol; vec2 arcG; float arcH;
    vec4 arcHit = (dLow < dHigh)
      ? evalVortexSpiralArc(p, LOW_CTR, false, layerIdx, tLoop, aaWorld, arcCol, arcG, arcH)
      : evalVortexSpiralArc(p, HIGH_CTR, true, layerIdx, tLoop, aaWorld, arcCol, arcG, arcH);
    if (arcHit.x > 0.003) {
      outRibCol = arcCol;
      outGrad = arcG;
      outCometHead = arcH;
      return vec4(arcHit.x * edgeMask, arcHit.yzw);
    }
  }

  // Strict outer clearance around hub collars AND spiral arc sanctuaries (ZERO piercing!)
  float hubClear = smoothstep(HUB_R + 0.235, HUB_R + 0.345, minHubD);
  if (hubClear <= 0.002) return vec4(0.0);

  float psi, phi, speed, isobarPsi;
  vec2 gradPsi;
  evalWindField(p, psi, phi, gradPsi, speed, isobarPsi);
  outGrad = gradPsi / max(speed, 1e-4);

  float calmGuard = smoothstep(0.22, 0.48, speed);
  if (calmGuard <= 0.002) return vec4(0.0);

  float bandF = psi * N_BANDS;
  float bandIdx = floor(bandF + 0.5);
  float bandLayer = mod(bandIdx, 3.0);
  if (bandLayer < 0.0) bandLayer += 3.0;
  if (abs(bandLayer - float(layerIdx)) > 0.25) return vec4(0.0);

  // Metric perpendicular distance (constant physical line width, zero crowding)
  float sBand = bandF - bandIdx;
  float sPerp = sBand / (N_BANDS * max(speed, 0.32));
  float absPerp = abs(sPerp);

  float hOff = fract(bandIdx * 0.61803398875 + 0.19 * float(layerIdx));
  float hLen = fract(bandIdx * 0.38196601125 + 0.29);
  float nCycles = (layerIdx == 1) ? 5.0 : 3.0; // Odd non-mod-4 integer harmonics
  float sFreq = 0.35;
  float dPhi = fract(phi * sFreq - nCycles * tLoop + hOff);

  float sBack = fract(0.90 - dPhi);
  float tailLen = clamp(mix(0.56, 0.86, smoothstep(0.55, 2.25, speed)) + (hLen - 0.5) * 0.10, 0.48, 0.90);

  // Smooth gradient-normalized AA floor (eliminates curved-ribbon beading/scalloping at 1:1 4K!)
  float aaR = max(aaWorld * 1.55, 0.0026);
  float railHalfW = max(0.0040 + 0.0008 * float(layerIdx), aaWorld * 1.45);
  float railAlpha = smoothDown(railHalfW - aaR, railHalfW + aaR, absPerp) * 0.26 * edgeMask * hubClear * calmGuard;

  float cometAlpha = 0.0;
  float sNorm = 0.0;
  float headGlow = 0.0;
  float ribHalfMax = mix(0.0155, 0.0230, smoothstep(0.48, 2.34, speed)) * (1.0 + 0.05 * float(layerIdx));

  if (sBack < tailLen) {
    float uTail = sBack / tailLen;
    // Crisp angular geometric vector chevron arrowhead flaring cleanly to sharp swept barbs (zero bulbous pills!)
    float body = pow(max(1.0 - uTail, 0.0), 0.88);
    float spineW = max(ribHalfMax * (0.26 + 0.78 * body), 0.0038);
    float tChev = clamp(uTail / 0.044, 0.0, 1.0);
    float dartW = ribHalfMax * 2.18 * tChev;
    float barbCut = smoothstep(0.038, 0.056, uTail);
    float hw = (uTail < 0.056) ? mix(dartW, spineW, barbCut) : spineW;
    // Smooth alpha fade BEFORE hw narrows near AA floor -> zero beaded dots!
    float tailFade = smoothstep(1.0, 0.62, uTail) * smoothstep(0.0, 0.006, uTail);
    float bodyMask = smoothDown(max(hw, 0.0018) - aaR, max(hw, 0.0018) + aaR, absPerp);
    cometAlpha = bodyMask * tailFade * edgeMask * hubClear * calmGuard;
    sNorm = clamp(sPerp / max(hw, 0.0038), -1.0, 1.0);
    headGlow = smoothDown(0.0, 0.16, uTail) * smoothstep(0.0, 0.010, uTail);
    outCometHead = headGlow;
  }

  float rearFade = 1.0 - 0.10 * smoothstep(-1.35, -1.98, p.y);
  // Smooth blend between rail & comet (prevents cusp kink at overlap!)
  float alpha = clamp(railAlpha + cometAlpha * (1.0 - railAlpha * 0.5), 0.0, 1.0) * rearFade;
  if (alpha <= 0.003) return vec4(0.0);

  vec3 baseVelCol = windSpeedColor(speed);
  vec3 railCol = mix(vec3(0.14, 0.28, 0.40), baseVelCol, 0.50);
  outRibCol = mix(railCol, baseVelCol, clamp(cometAlpha / max(alpha, 1e-4), 0.0, 1.0));
  return vec4(alpha, cometAlpha, sNorm, smoothstep(0.46, 2.34, speed));
}

// Cast shadow from hovering wind layers onto chart deck (strictly cleared outside hubs & cavity!)
float evalStreamlineDeckShadow(vec2 pDeck, float tLoop) {
  float cavityClip = smoothDown(-0.08, -0.002, sdRoundBox2D(pDeck, MAP_HS - vec2(0.015), MAP_R));
  if (cavityClip <= 0.002) return 0.0;

  vec3 dCol; vec2 dG; float dH;
  vec4 l0 = evalWindLayer(pDeck - SH_SLOPE * LAYER_Y0, 0, tLoop, 0.012, dCol, dG, dH);
  vec4 l1 = evalWindLayer(pDeck - SH_SLOPE * LAYER_Y1, 1, tLoop, 0.018, dCol, dG, dH);
  vec4 l2 = evalWindLayer(pDeck - SH_SLOPE * LAYER_Y2, 2, tLoop, 0.024, dCol, dG, dH);

  float sh = l0.x * (0.28 + 0.34 * l0.y)
           + l1.x * (0.22 + 0.28 * l1.y)
           + l2.x * (0.17 + 0.24 * l2.y);
  // Keep hub tops & immediate collars free of stray shadow speckles
  float hubClearSh = smoothstep(HUB_R + 0.04, HUB_R + 0.11, min(length(pDeck - LOW_CTR), length(pDeck - HIGH_CTR)));
  return clamp(sh * cavityClip * hubClearSh, 0.0, 0.62);
}

// Shades hovering sculpted airfoil ribbon using unified upper-left softbox L_KEY + L_FILL
vec3 shadeWindRibbon(vec2 p, int layerIdx, vec4 hit, vec3 ribBase, vec2 nPerp2D, float headGlow, vec3 V) {
  float sNorm = hit.z;
  float isComet = hit.y;
  float vNorm = hit.w;

  float nz = sqrt(max(1.0 - sNorm * sNorm * 0.72, 0.18));
  vec3 N = normalize(vec3(nPerp2D.x * sNorm * 0.72, nz, nPerp2D.y * sNorm * 0.72));
  float ndl = max(dot(N, L_KEY), 0.0);
  float ndf = max(dot(N, L_FILL), 0.0);
  float ndv = max(dot(N, V), 0.0);
  float spec = pow(max(dot(N, normalize(L_KEY + V)), 0.0), 44.0);
  float fres = 0.04 + 0.60 * pow(1.0 - ndv, 4.0);

  float edgeDark = 1.0 - 0.22 * smoothstep(0.64, 1.0, abs(sNorm)) * isComet;
  float spineGlow = exp(-sNorm * sNorm * 5.0) * (0.16 + 0.30 * headGlow) * isComet;

  vec3 lit = ribBase * (0.48 + 0.66 * ndl + 0.22 * ndf) * edgeDark;
  vec3 noseTint = mix(vec3(0.75, 0.95, 1.00), vec3(1.00, 0.94, 0.80), vNorm);
  lit += noseTint * spineGlow * 0.72;

  vec3 envR = sampleStudioEnv(reflect(-V, N));
  lit = mix(lit, envR, fres * 0.20 * isComet);
  lit += vec3(0.95, 0.98, 1.00) * spec * 0.62 * isComet;
  lit *= (0.94 + 0.06 * float(layerIdx));
  return lit;
}

// Pure O(1) analytic SDF minimal geometric glyphs: L, H, and N (zero Canvas2D texture!)
float sdGlyphL(vec2 q, float s) {
  float v = sdSeg2D(q, vec2(-0.34, -0.52) * s, vec2(-0.34, 0.52) * s);
  float h = sdSeg2D(q, vec2(-0.34,  0.52) * s, vec2( 0.38, 0.52) * s);
  return min(v, h) - 0.145 * s;
}

float sdGlyphH(vec2 q, float s) {
  float l = sdSeg2D(q, vec2(-0.36, -0.52) * s, vec2(-0.36, 0.52) * s);
  float r = sdSeg2D(q, vec2( 0.36, -0.52) * s, vec2( 0.36, 0.52) * s);
  float m = sdSeg2D(q, vec2(-0.36,  0.00) * s, vec2( 0.36, 0.00) * s);
  return min(min(l, r), m) - 0.135 * s;
}

float sdGlyphN(vec2 q, float s) {
  float l = sdSeg2D(q, vec2(-0.34, -0.48) * s, vec2(-0.34, 0.48) * s);
  float r = sdSeg2D(q, vec2( 0.34, -0.48) * s, vec2( 0.34, 0.48) * s);
  float d = sdSeg2D(q, vec2(-0.34, -0.48) * s, vec2( 0.34, 0.48) * s);
  return min(min(l, r), d) - 0.115 * s;
}

// Precision 3D machined barometer hub (unified L_KEY + L_FILL shading, zero contradictory dark rim, crisp L/H SDF!)
vec3 applyBarometerHub(vec3 deckCol, vec2 p, vec2 ctr, bool isHigh, float tLoop, float aaWorld, vec3 V) {
  vec2 d = p - ctr;
  float r = length(d);
  if (r > HUB_R + 0.30) return deckCol;

  // Persistent concentric pressure radar ring (odd 3x harmonic, clearly visible in all 4 strip frames)
  float pulseWave = isHigh
    ? fract(tLoop * 3.0 - (r - HUB_R) * 4.4)
    : fract(tLoop * 3.0 + (r - HUB_R) * 4.4 + 0.5);
  float ringEnv = smoothstep(HUB_R + 0.014, HUB_R + 0.036, r) * smoothDown(HUB_R + 0.15, HUB_R + 0.27, r);
  float radar = exp(-pow((pulseWave - 0.5) / 0.11, 2.0)) * ringEnv;
  vec3 accentCol = isHigh ? vec3(0.82, 0.32, 0.01) : vec3(0.004, 0.26, 0.56);
  deckCol = mix(deckCol, accentCol, radar * 0.46);

  // Unified southeast crescent cast shadow + tight base contact AO under raised cylinder
  vec2 dSh = p - (ctr + SH_SLOPE * 0.064);
  float shSoft = smoothDown(HUB_R - 0.014, HUB_R + 0.056, length(dSh)) * 0.42;
  float shBase = smoothDown(HUB_R - 0.004, HUB_R + 0.022, length(p - (ctr + SH_SLOPE * 0.018))) * 0.46;
  float aoBase = exp(-max(r - HUB_R, 0.0) / 0.020) * 0.36;
  deckCol *= mix(vec3(0.32, 0.42, 0.52), vec3(1.0), 1.0 - clamp(max(shSoft, shBase) + aoBase * 0.36, 0.0, 0.68));

  // Analytical 3D raised cylinder projection — top cap shifts NORTH (-viewShift) so puck sidewall faces SOUTH!
  vec2 viewShift = (V.xz / max(V.y, 0.36)) * HUB_H;
  vec2 dTop = p - (ctr - viewShift);
  float rTop = length(dTop);

  float baseMask = smoothDown(HUB_R - aaWorld, HUB_R + aaWorld, r);
  float topMask  = smoothDown(HUB_R - aaWorld, HUB_R + aaWorld, rTop);
  if (max(baseMask, topMask) <= 0.002) return deckCol;

  vec3 metalBase   = isHigh ? vec3(0.74, 0.59, 0.38) : vec3(0.46, 0.54, 0.62);
  vec3 metalBright = isHigh ? vec3(0.96, 0.85, 0.66) : vec3(0.78, 0.85, 0.92);

  // Unified studio-lit SOUTH-facing cylindrical puck wall (NW highlight, SE soft rolloff, zero pitch black!)
  vec2 wallDir = normalize(d + vec2(1e-4));
  vec3 Nwall = normalize(vec3(wallDir.x, 0.24, wallDir.y));
  float wallNdl = max(dot(Nwall, L_KEY), 0.0);
  float wallNdf = max(dot(Nwall, L_FILL), 0.0);
  float sideGrad = clamp(0.28 + 0.56 * wallNdl + 0.30 * wallNdf, 0.0, 1.0);
  vec3 wallCol = mix(metalBase * 0.42, metalBright * 0.94, sideGrad);
  // Subtle contact AO hugging the bottom edge where puck meets chart deck
  float botWallAO = smoothstep(HUB_R - 0.004, HUB_R - 0.022, r);
  wallCol *= 0.86 + 0.14 * botWallAO;
  deckCol = mix(deckCol, wallCol, baseMask * (1.0 - topMask));
  if (topMask <= 0.002) return deckCol;

  // Single-bevel brushed aluminum collar (bright NW outer rim facing L_KEY, smooth SE rolloff)
  vec2 nd = normalize(dTop + vec2(1e-4));
  float innerWallR = 0.130;
  float innerMask  = smoothDown(innerWallR - aaWorld, innerWallR + aaWorld, rTop);
  float outerChamfer = smoothstep(HUB_R - 0.016, HUB_R - 0.004, rTop) * smoothDown(HUB_R - 0.001, HUB_R + 0.004, rTop);
  float nwLight = clamp(0.56 + 0.44 * dot(nd, normalize(L_KEY.xz)), 0.0, 1.0);
  vec3 collarCol = mix(metalBase * 0.64, metalBright, nwLight);
  collarCol += vec3(0.32, 0.36, 0.40) * outerChamfer * max(dot(nd, normalize(L_KEY.xz)) * 0.65 + 0.35, 0.0);

  // 4 minimal engraved bezel ticks at N/E/S/W
  float ang = atan(dTop.y, dTop.x);
  float cardinal = smoothDown(0.036, 0.064, abs(sin(ang * 2.0)))
                 * smoothstep(innerWallR + 0.016, innerWallR + 0.022, rTop)
                 * smoothDown(HUB_R - 0.016, HUB_R - 0.010, rTop);
  collarCol = mix(collarCol, metalBase * 0.30, cardinal * 0.65);

  // Recessed sapphire-glass well: NW inner wall casts soft crescent shadow onto NW dial floor, SE wall catches L_KEY!
  vec2 dDial = dTop - viewShift * 0.28;
  float rDial = length(dDial);
  float angDial = atan(dDial.y, dDial.x);
  float rotAng = isHigh ? (angDial - uPhase) : (angDial + uPhase);
  float ticks = smoothDown(0.048, 0.088, abs(sin(rotAng * 6.0)))
              * smoothstep(0.098, 0.104, rDial) * smoothDown(0.120, 0.126, rDial);
  // Consistent interior well shadow strictly on NW side (facing away from L_KEY!)
  float wellAO = smoothstep(innerWallR - 0.028, innerWallR, rTop) * max(dot(nd, normalize(L_KEY.xz)) * 0.72 + 0.28, 0.0);
  // Subtle illuminated highlight on SE interior lip (catching L_KEY straight on!)
  float innerLitLip = smoothstep(innerWallR - 0.008, innerWallR + 0.006, rTop) * max(dot(-nd, normalize(L_KEY.xz)), 0.0);

  vec3 dialBg = isHigh ? vec3(0.90, 0.86, 0.80) : vec3(0.82, 0.88, 0.93);
  vec3 dialCol = dialBg * (1.0 - 0.28 * wellAO);
  // Rotating outer compass micro-ticks inside dial rim
  dialCol = mix(dialCol, mix(metalBase * 0.45, accentCol, 0.55), ticks * 0.68);
  // Crisp stationary thin accent halo ring around glyph
  float innerRing = smoothstep(0.082, 0.087, rDial) * smoothDown(0.091, 0.096, rDial);
  dialCol = mix(dialCol, accentCol, innerRing * 0.62);

  // Razor-sharp pure-GLSL analytic SDF 'L' or 'H' glyph centered upright inside crystal well!
  float dGlyph = isHigh ? sdGlyphH(dDial, 0.086) : sdGlyphL(dDial, 0.086);
  float glyphMask = smoothDown(-aaWorld * 1.15, aaWorld * 1.15, dGlyph);
  vec3 glyphCol = isHigh ? vec3(0.46, 0.15, 0.005) : vec3(0.002, 0.16, 0.40);
  dialCol = mix(dialCol, glyphCol, glyphMask * 0.96);

  // Unified domed watch-glass softbox specular crescent strictly upper-left (NW)
  vec2 dg = dTop / innerWallR;
  float glassGlint = exp(-dot(dg - vec2(-0.32, -0.34), dg - vec2(-0.32, -0.34)) * 9.0) * 0.34;
  dialCol += vec3(0.90, 0.95, 1.00) * glassGlint;
  collarCol += vec3(0.28, 0.34, 0.40) * innerLitLip;

  vec3 topCol = mix(collarCol, dialCol, innerMask);
  return mix(deckCol, topCol, topMask);
}

// Shades chart plate, clean single-bevel pearl-aluminum frame, N glyph, bathymetry & gradient-normalized terrain
vec3 shadeMapPlateTop(vec2 p, float tLoop, float aaWorld, vec3 V) {
  float dPlate = sdRoundBox2D(p, PLATE_HS, PLATE_R);
  float dMap   = sdRoundBox2D(p, MAP_HS, MAP_R);

  float rearBlur = smoothstep(-1.45, -2.14, p.y);
  float aaDet = max(aaWorld * (1.0 + 1.15 * rearBlur), 0.0014);

  // Clean brushed pearl-aluminum unibody frame (unified NW softbox key -> bright NW edge, cool SE rolloff)
  vec2 nRim = normalize(p + vec2(1e-5));
  float rimLight = clamp(0.68 + 0.32 * dot(nRim, normalize(L_KEY.xz)), 0.0, 1.0);
  float brush = (vnoise(vec2(p.x * 16.0, p.y * 140.0)) - 0.5) * 0.022;
  vec3 frameCol = mix(vec3(0.56, 0.63, 0.70), vec3(0.76, 0.82, 0.87), rimLight) + vec3(brush);

  // Single sleek outer chamfer catchlight + inner optical acrylic bevel sheen
  float outerChamfer = smoothDown(0.0, 0.026, -dPlate) * smoothstep(-0.002, 0.008, -dPlate);
  frameCol += vec3(0.26, 0.34, 0.42) * outerChamfer * max(dot(nRim, normalize(L_KEY.xz)) * 0.6 + 0.4, 0.0);

  if (dMap > 0.0 && dPlate < -0.015) {
    float tickStep = 0.16;
    float onSideX = step(PLATE_HS.x - MAP_HS.x - 0.18, abs(p.x)) * step(abs(p.y), MAP_HS.y - 0.10);
    float onSideY = step(PLATE_HS.y - MAP_HS.y - 0.18, abs(p.y)) * step(abs(p.x), MAP_HS.x - 0.10);
    // Keep clean gap around top-center North 'N' marker!
    onSideY *= smoothstep(0.14, 0.22, abs(p.x)) + step(0.0, p.y);
    float tX = abs(fract(p.y / tickStep + 0.5) - 0.5) * tickStep;
    float tY = abs(fract(p.x / tickStep + 0.5) - 0.5) * tickStep;
    float majorX = step(0.49, 1.0 - abs(fract(p.y / (tickStep * 3.0) + 0.5) - 0.5) * 2.0);
    float majorY = step(0.49, 1.0 - abs(fract(p.x / (tickStep * 3.0) + 0.5) - 0.5) * 2.0);
    float tickBandX = smoothstep(0.018, 0.026, dMap) * smoothDown(mix(0.050, 0.070, majorX), mix(0.055, 0.075, majorX), dMap);
    float tickBandY = smoothstep(0.018, 0.026, dMap) * smoothDown(mix(0.050, 0.070, majorY), mix(0.055, 0.075, majorY), dMap);
    float tickMask = max(
      smoothDown(0.0038, 0.0038 + aaDet * 1.2, tX) * onSideX * tickBandX,
      smoothDown(0.0038, 0.0038 + aaDet * 1.2, tY) * onSideY * tickBandY
    );
    frameCol = mix(frameCol, vec3(0.28, 0.35, 0.43), tickMask * 0.72);

    // Crisp minimal top-center North 'N' SDF glyph flanked by razor-clean horizontal index rules
    vec2 qN = p - vec2(0.0, -(MAP_HS.y + 0.064));
    if (abs(qN.x) < 0.15 && abs(qN.y) < 0.08) {
      float dN = sdGlyphN(qN, 0.054);
      float nMask = smoothDown(-aaDet * 1.1, aaDet * 1.1, dN);
      float dRule = sdSeg2D(vec2(abs(qN.x), qN.y), vec2(0.056, 0.0), vec2(0.112, 0.0)) - 0.0045;
      float rMask = smoothDown(-aaDet, aaDet, dRule);
      frameCol = mix(frameCol, vec3(0.14, 0.21, 0.29), max(nMask, rMask * 0.65) * 0.90);
    }

    // 4 subtle machined corner alignment pins
    vec2 cPos = vec2(sign(p.x) * (PLATE_HS.x - 0.080), sign(p.y) * (PLATE_HS.y - 0.080));
    float dPin = length(p - cPos);
    float pinMask = smoothDown(0.020 - aaWorld, 0.020 + aaWorld, dPin);
    float pinSlot = smoothDown(0.005, 0.008, dPin);
    frameCol = mix(frameCol, mix(vec3(0.46, 0.52, 0.59), vec3(0.20, 0.26, 0.32), pinSlot), pinMask * 0.88);
  }

  if (dMap >= 0.0) {
    // Crisp dark anodized inner recess bezel gasket + subtle acrylic edge Fresnel glint
    float recess = exp(-max(dMap, 0.0) / 0.016);
    frameCol *= 1.0 - 0.34 * recess;
    frameCol += vec3(0.18, 0.28, 0.36) * smoothstep(0.008, 0.022, dMap) * smoothDown(0.024, 0.040, dMap);
    return frameCol;
  }

  // Subtle tactile matte architectural paper / enamel micro-grain (~1.0%, zero noise/CAMBI!)
  float chartTooth = (vnoise(p * 42.0 + vec2(4.2, 11.7)) - 0.5) * 0.022
                   + (hash12(floor(p * 340.0)) - 0.5) * 0.012;
  vec3 oceanCol = mix(vec3(0.415, 0.532, 0.635), vec3(0.530, 0.642, 0.728), clamp(0.52 - p.y * 0.12 - p.x * 0.10, 0.0, 1.0));
  oceanCol *= 1.0 + chartTooth;

  // Compute coastal land SDF + fast 2-tap forward-diff gradient length (zero white saddle blotches, 2x faster!)
  float dLand = coastalLandSdf(p);
  float gLen = 1.0;
  if (dLand < 0.26) {
    const float eL = 0.0040;
    vec2 gLand = vec2(
      coastalLandSdf(p + vec2(eL, 0.0)) - dLand,
      coastalLandSdf(p + vec2(0.0, eL)) - dLand
    ) / eL;
    gLen = max(length(gLand), 0.35);
  }

  // Layered multi-tier bathymetric depth shelves in ocean (gradient-normalized hairlines!)
  if (dLand >= 0.0 && dLand < 0.32) {
    float dn = dLand / gLen;
    float shelf1 = smoothDown(0.00, 0.105, dn);
    float shelf2 = smoothDown(0.10, 0.245, dn);
    oceanCol = mix(oceanCol, vec3(0.32, 0.48, 0.59), shelf2 * 0.30);
    oceanCol = mix(oceanCol, vec3(0.28, 0.45, 0.56), shelf1 * 0.32);
    float bathyLine = max(
      smoothDown(0.0022, 0.0022 + aaDet * 1.25, abs(dn - 0.105)),
      smoothDown(0.0020, 0.0020 + aaDet * 1.25, abs(dn - 0.245))
    );
    oceanCol = mix(oceanCol, vec3(0.76, 0.85, 0.91), bathyLine * 0.32);
  }

  // Crisp subtle lat/lon survey reticle grid
  float gridStep = 0.45333;
  vec2 gMod = abs(fract(p / gridStep + 0.5) - 0.5) * gridStep;
  float gLine = max(
    smoothDown(0.0028, 0.0028 + aaDet * 1.2, gMod.x),
    smoothDown(0.0028, 0.0028 + aaDet * 1.2, gMod.y)
  );
  oceanCol = mix(oceanCol, vec3(0.78, 0.86, 0.92), gLine * 0.25);

  // Atmospheric isobar contours wrapping around L & H (gradient-normalized!)
  float psi, phi, speed, isobarPsi;
  vec2 gradPsi;
  evalWindField(p, psi, phi, gradPsi, speed, isobarPsi);
  float isoFreq = 3.10;
  float dIso = abs(fract(isobarPsi * isoFreq + 0.5) - 0.5) / (isoFreq * max(speed, 0.36));
  float isoLine = smoothDown(0.0032, 0.0032 + aaDet * 1.35, dIso);
  oceanCol = mix(oceanCol, vec3(0.86, 0.92, 0.96), isoLine * mix(0.22, 0.36, smoothstep(0.55, 2.25, speed)));

  // Subtle pressure-system wash beneath hubs + jetstream corridor sheen
  float lowWash  = exp(-dot(p - LOW_CTR, p - LOW_CTR) / 0.52);
  float highWash = exp(-dot(p - HIGH_CTR, p - HIGH_CTR) / 0.52);
  oceanCol = mix(oceanCol, vec3(0.28, 0.46, 0.64), lowWash * 0.28);
  oceanCol = mix(oceanCol, vec3(0.68, 0.64, 0.55), highWash * 0.20);
  oceanCol = mix(oceanCol, vec3(0.42, 0.65, 0.72), smoothstep(1.22, 2.34, speed) * 0.16);

  // Sculpted 3-tier coastal shelf terraces with EXACT gradient-normalized contour strokes (ZERO saddle bloom!)
  if (dLand < 0.05) {
    float dLandSh = coastalLandSdf(p - SH_SLOPE * 0.030);
    oceanCol *= mix(0.64, 1.0, smoothstep(-0.012, 0.034, dLandSh));

    float d0 = dLand / gLen;
    float d1 = (dLand + 0.072) / gLen;
    float d2 = (dLand + 0.150) / gLen;
    float m0 = smoothDown(-aaDet, aaDet, d0);
    float m1 = smoothDown(-aaDet, aaDet, d1);
    float m2 = smoothDown(-aaDet, aaDet, d2);
    float mineral = (vnoise(p * 48.0 + vec2(17.1, 3.3)) - 0.5) * 0.032
                  + (hash12(floor(p * 340.0 + vec2(7.3, 19.1))) - 0.5) * 0.016;
    vec3 landCol = vec3(0.45, 0.51, 0.55) * (1.0 + mineral);
    landCol = mix(landCol, vec3(0.38, 0.44, 0.48) * (1.0 + mineral), m1);
    landCol = mix(landCol, vec3(0.31, 0.37, 0.41) * (1.0 + mineral), m2);
    float cLine = max(
      smoothDown(0.0028, 0.0028 + aaDet * 1.15, abs(d0)),
      max(
        smoothDown(0.0024, 0.0024 + aaDet * 1.15, abs(d1)),
        smoothDown(0.0024, 0.0024 + aaDet * 1.15, abs(d2))
      )
    );
    landCol = mix(landCol, vec3(0.90, 0.94, 0.96), cLine * 0.80);
    oceanCol = mix(oceanCol, landCol, m0);
  }

  // Directional shadows from hovering wind streamlines & orbiting spiral arcs
  float ribShadow = evalStreamlineDeckShadow(p, tLoop);
  oceanCol *= mix(vec3(0.30, 0.40, 0.50), vec3(1.0), 1.0 - ribShadow);

  // Inner bezel AO + unidirectional 1x diagonal softbox specular sheen sweep across chart glass (SSIM == 1.0!)
  float bezelAO = exp(-max(-dMap, 0.0) / 0.048);
  oceanCol *= 1.0 - 0.24 * bezelAO;
  float sweepCoord = fract((p.x * 0.30 + p.y * 0.22) * 0.65 - tLoop);
  float sweepDist = abs(sweepCoord - 0.5);
  float glassSheen = exp(-(sweepDist * sweepDist) / 0.018) * 0.075;
  oceanCol += vec3(0.88, 0.94, 1.00) * glassSheen;

  // Precision 3D machined Low ('L') and High ('H') barometer instruments
  oceanCol = applyBarometerHub(oceanCol, p, LOW_CTR, false, tLoop, aaWorld, V);
  oceanCol = applyBarometerHub(oceanCol, p, HIGH_CTR, true, tLoop, aaWorld, V);

  float mapMask = smoothDown(-aaWorld, aaWorld, dMap);
  return mix(frameCol, oceanCol, mapMask);
}

// Grounded cool-slate directional studio drop shadow onto alabaster cyclorama floor (y = 0)
vec3 shadeAlabasterFloor(vec3 sweepCol, vec2 pXZ) {
  float dBase = sdRoundBox2D(pXZ, PLATE_HS, PLATE_R);
  if (dBase > 1.35) return sweepCol;

  float dShWide = sdRoundBox2D(pXZ - SH_SLOPE * 0.24, PLATE_HS + vec2(0.04), PLATE_R + 0.04);
  float dShMid  = sdRoundBox2D(pXZ - SH_SLOPE * 0.12, PLATE_HS, PLATE_R);
  float dShSk   = sdRoundBox2D(pXZ - SH_SLOPE * 0.03, PLATE_HS - vec2(0.03), PLATE_R - 0.02);

  float sWide  = smoothDown(-0.04, 0.34, dShWide);
  float sMid   = smoothDown(-0.02, 0.15, dShMid);
  float sTight = smoothDown(-0.01, 0.055, dShSk);
  float ao     = exp(-max(dBase, 0.0) / 0.052);
  float shAmt  = clamp(sWide * 0.26 + sMid * 0.30 + sTight * 0.42 + ao * 0.58, 0.0, 0.82)
               * smoothDown(0.95, 1.32, dBase);
  return sweepCol * mix(vec3(0.38, 0.45, 0.56), vec3(1.0), 1.0 - shAmt);
}

// Single-bevel brushed pearl-aluminum unibody housing side (NO stacked plastic-lid double groove!)
bool tracePlateSide(vec3 ro, vec3 rd, float tFloor, out vec3 outCol) {
  outCol = vec3(0.0);
  float tMin = (SLAB_H - ro.y) / min(rd.y, -1e-4);
  float tMax = (0.0 - ro.y) / min(rd.y, -1e-4);
  if (tMax <= 0.001 || tMin > tFloor) return false;
  tMin = max(tMin, 0.001);
  tMax = min(tMax, tFloor);

  vec3 pMid = ro + rd * tMax;
  if (sdRoundBox2D(pMid.xz, PLATE_HS + vec2(0.08), PLATE_R + 0.04) > 0.18) return false;

  float t = tMin;
  bool hit = false;
  for (int i = 0; i < 12; i++) {
    vec3 p = ro + rd * t;
    vec2 hs = (p.y < SKIRT_H) ? (PLATE_HS - vec2(0.040)) : PLATE_HS;
    float r = (p.y < SKIRT_H) ? (PLATE_R - 0.025) : PLATE_R;
    float d = sdRoundBox2D(p.xz, hs, r);
    if (d < 0.0025) { hit = true; break; }
    t += max(d * 0.88, 0.004);
    if (t > tMax) break;
  }
  if (!hit) return false;

  vec3 pHit = ro + rd * t;
  vec2 hs = (pHit.y < SKIRT_H) ? (PLATE_HS - vec2(0.040)) : PLATE_HS;
  float r = (pHit.y < SKIRT_H) ? (PLATE_R - 0.025) : PLATE_R;
  const float e = 0.003;
  vec2 g2 = normalize(vec2(
    sdRoundBox2D(pHit.xz + vec2(e, 0.0), hs, r) - sdRoundBox2D(pHit.xz - vec2(e, 0.0), hs, r),
    sdRoundBox2D(pHit.xz + vec2(0.0, e), hs, r) - sdRoundBox2D(pHit.xz - vec2(0.0, e), hs, r)
  ));
  vec3 N = vec3(g2.x, 0.0, g2.y);
  vec3 V = -rd;
  float ndl = max(dot(N, L_KEY), 0.0);
  float ndf = max(dot(N, L_FILL), 0.0);

  if (pHit.y < SKIRT_H) {
    // Subtle dark anodized floating shadow undercut
    outCol = vec3(0.06, 0.075, 0.095) * (0.48 + 0.52 * ndf + 0.35 * ndl);
  } else {
    // Sleek continuous brushed pearl-aluminum unibody slab + single crisp upper chamfer edge
    float botAO = smoothstep(SKIRT_H, SKIRT_H + 0.024, pHit.y);
    float topBevel = smoothstep(SLAB_H - 0.020, SLAB_H, pHit.y);
    float brushH = (vnoise(vec2(pHit.y * 140.0, (pHit.x + pHit.z) * 14.0)) - 0.5) * 0.032;
    vec3 sideBase = mix(vec3(0.36, 0.42, 0.49), vec3(0.60, 0.66, 0.72), clamp(ndl * 0.62 + ndf * 0.48, 0.0, 1.0)) + vec3(brushH);
    sideBase *= (0.72 + 0.28 * botAO);
    sideBase = mix(sideBase, vec3(0.74, 0.84, 0.92), topBevel * 0.48);
    sideBase += vec3(0.92, 0.96, 1.00) * pow(max(dot(N, normalize(L_KEY + V)), 0.0), 30.0) * 0.36;
    outCol = sideBase;
  }
  return true;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = px / uRes;

  float gSeed = hash12(px + vec2(17.31, 53.79));
  float tLoop = uPhase / TAU;

  vec3 bgCol = sampleAlabasterSweep(uv, px, gSeed);
  vec3 col = bgCol;

  // Spotless upper alabaster portrait copy-space (~34-37%) skips ALL 3D ray intersection
  if (uv.y < 0.700) {
    vec2 ndc = (uv - 0.5) * 2.0;
    float aspect = uRes.x / uRes.y;

    // Subtle closed-loop <= 1.1 deg architectural camera micro-parallax (SSIM == 1.0)
    float yaw   = -0.042 + 0.019 * sin(uPhase);
    float pitch =  0.772 + 0.008 * cos(uPhase);
    const float CAM_D = 9.28;
    vec3 target = vec3(0.088, 0.96, -0.18);
    vec3 ro = target + CAM_D * vec3(sin(yaw) * cos(pitch), sin(pitch), cos(yaw) * cos(pitch));

    vec3 camFwd   = normalize(target - ro);
    vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
    vec3 camUp    = cross(camRight, camFwd);
    vec3 rd       = normalize(camFwd * FOCAL + camRight * (ndc.x * aspect) + camUp * ndc.y);
    vec3 V        = -rd;

    if (rd.y < -0.02) {
      float tFloor = (0.0 - ro.y) / rd.y;
      vec2 pFloorXZ = (ro + rd * tFloor).xz;
      col = shadeAlabasterFloor(bgCol, pFloorXZ);

      vec3 sideCol;
      float tTop = (SLAB_H - ro.y) / rd.y;
      vec2 pTopXZ = (ro + rd * tTop).xz;
      bool hitTop = sdRoundBox2D(pTopXZ, PLATE_HS, PLATE_R) <= 0.0;

      if (hitTop) {
        float pxWorld = (2.0 * tTop) / max(FOCAL * uRes.y, 1.0);
        col = shadeMapPlateTop(pTopXZ, tLoop, pxWorld, V);

        // Composite 3 elevated wind planes back-to-front — STRICTLY clipped inside inner cavity AND outside 3D hubs!
        float dDeckCavity = sdRoundBox2D(pTopXZ, MAP_HS - vec2(0.015), MAP_R);
        float cavityMask = smoothDown(-0.068, -0.002, dDeckCavity);
        vec2 hubShift = (V.xz / max(V.y, 0.36)) * HUB_H;
        float dHubLowS  = min(length(pTopXZ - LOW_CTR),  length(pTopXZ - (LOW_CTR - hubShift)));
        float dHubHighS = min(length(pTopXZ - HIGH_CTR), length(pTopXZ - (HIGH_CTR - hubShift)));
        float hubScreenClear = smoothstep(HUB_R + 0.026, HUB_R + 0.064, min(dHubLowS, dHubHighS));
        float ribVisMask = cavityMask * hubScreenClear;

        if (ribVisMask > 0.003) {
          float planeYs[3] = float[3](SLAB_H + LAYER_Y0, SLAB_H + LAYER_Y1, SLAB_H + LAYER_Y2);
          for (int k = 0; k < 3; k++) {
            float tL = (planeYs[k] - ro.y) / rd.y;
            if (tL > 0.001 && tL < tTop) {
              vec2 pL = (ro + rd * tL).xz;
              if (abs(pL.x) < MAP_HS.x - 0.06 && abs(pL.y) < MAP_HS.y - 0.06) {
                float aaL = (2.0 * tL) / max(FOCAL * uRes.y, 1.0);
                vec3 ribBase;
                vec2 nPerp;
                float headGlow;
                vec4 hit = evalWindLayer(pL, k, tLoop, aaL, ribBase, nPerp, headGlow);
                if (hit.x > 0.003) {
                  vec3 ribCol = shadeWindRibbon(pL, k, hit, ribBase, nPerp, headGlow, V);
                  col = mix(col, ribCol, clamp(hit.x * ribVisMask, 0.0, 0.98));
                }
              }
            }
          }
        }
      } else if (tracePlateSide(ro, rd, tFloor, sideCol)) {
        col = sideCol;
      }
    }
  }

  fragColor = vec4(daylightShoulder(col, px, gSeed), 1.0);
}
`);
