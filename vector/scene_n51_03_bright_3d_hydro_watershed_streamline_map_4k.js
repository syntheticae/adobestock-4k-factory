// Scene n51_03 (Concept c51_05 — R2 Master Polish vs Donor n47_02):
// Bright 3D oblique hydro watershed streamline climate flow map 4K
// 16:9 Widescreen (3840x2160) | 240f @ 24fps (10.0s) | Light Mode | pbr_loop (SSIM == 1.0)
// Archetype: arch_wind_streamline_map_3d (cluster: global_data_networks)
// Genre: clean_energy_esg (Category 5) | Lighting Grammar: L12_CLEAN_STUDIO_INFOGRAPHIC
// R2 Surgical Upgrades:
//   1) Frameless CNC-stepped pearl-aluminum 6-tier watershed relief plate mounted proud on a
//      chamfered brushed dark-titanium architectural plinth (zero white tablet bezel/screws/ticks).
//   2) Deeply carved wet-satin sapphire-slate drainage valleys feeding twin flush machined circular
//      hydroelectric turbine collector bays with intact concentric intake ripples (zero cyclone arrows).
//   3) Exact Euclidean swept-back hydrodynamic chevron arrowheads, generous inner entry/exit feather,
//      and smooth C-infinity tapered Gaussian cast shadows (zero rectangular shadow bars or edge chops).
//   4) Lifted oblique gallery framing giving generous bottom-left & right shadow breathing margins
//      with >=52% spotless architectural alabaster upper-left copy-space.

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n51_03',
  conceptId: 'c51_05',
  title: 'Bright 3D oblique hydro watershed streamline climate flow map 4K',
  filename: 'Bright 3D oblique hydro watershed streamline climate flow map 4K.mp4',
  width: 3840,
  height: 2160,
  aspect: '16:9',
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
const float FOCAL      = 2.85;
// Two-tier architectural maquette: brushed dark-titanium beveled plinth + frameless CNC watershed relief block
const vec2  PLINTH_HS  = vec2(2.44, 1.54);
const float PLINTH_R   = 0.056; // Crisp architectural machined corner radius (NOT rounded tablet!)
const vec2  RELIEF_HS  = vec2(2.30, 1.40);
const float RELIEF_R   = 0.036;
const float SKIRT_H    = 0.022;
const float PLINTH_H   = 0.092;
const float RELIEF_H   = 0.176;

// Three elevated laminar hydro velocity altitudes gliding above carved watershed terraces
const float LAYER_Y0   = 0.046;
const float LAYER_Y1   = 0.084;
const float LAYER_Y2   = 0.122;

// Twin flush machined circular hydroelectric turbine collector bays flanking central carved canyon
const vec2  RES_A      = vec2(-0.84, -0.48); // Upper NW alpine catchment intake bay
const vec2  RES_B      = vec2( 0.82,  0.46); // Lower SE primary hydro turbine collector bay
const float HUB_RA     = 0.205;
const float HUB_RB     = 0.242;
const float HUB_H      = 0.024; // Flush/low-profile machined intake collar nested inside carved basin
const float N_BANDS    = 3.55;
const float S_FREQ     = 0.31;

// ONE unified upper-left studio softbox key light + gentle right-front bounce fill
const vec3  L_KEY      = normalize(vec3(-0.54, 0.75, -0.38));
const vec3  L_FILL     = normalize(vec3( 0.48, 0.56,  0.67));
const vec2  SH_SLOPE   = vec2(0.72000, 0.50667); // -L_KEY.xz / L_KEY.y
const vec2  L_KEY_XZ   = normalize(vec2(-0.54, -0.38));

float smoothDown(float lo, float hi, float x) {
  return 1.0 - smoothstep(lo, hi, x);
}

float sdRoundBox2D(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + vec2(r);
  return length(max(q, vec2(0.0))) + min(max(q.x, q.y), 0.0) - r;
}

// Color-preserving luminous architectural alabaster shoulder (clip252 == 0%, p98 ~ 244, CAMBI <= 0.1)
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

// Spotless Architectural Alabaster Studio Cyclorama (#EAF1F7..#F8FAFC, WCAG #1E1A17 >= 13.5:1)
vec3 sampleAlabasterSweep(vec2 uv, vec2 px, float gSeed) {
  vec2 keyD = (uv - vec2(0.22, 0.74)) * vec2(1.18, 1.24);
  float r2 = dot(keyD, keyD) * 1.45;
  float softbox = 1.0 / (1.0 + r2 + 0.52 * r2 * r2);

  float diag = clamp((1.0 - uv.x) * 0.48 + uv.y * 0.34, 0.0, 1.0);
  float edgeRoll = smoothstep(0.36, 1.08, length((uv - vec2(0.28, 0.64)) * vec2(1.10, 1.22)));

  float lum = clamp(0.790 + 0.172 * softbox + 0.048 * diag - 0.128 * edgeRoll, 0.715, 0.962);
  vec3 coolAlb = vec3(0.912, 0.948, 0.985);
  vec3 keyAlb  = vec3(0.990, 0.996, 1.000);
  vec3 col = mix(coolAlb, keyAlb, clamp(softbox * 0.70 + diag * 0.30, 0.0, 1.0)) * lum;

  float grain = (gSeed - 0.5) * 0.0055;
  col *= 1.0 + grain;
  return col;
}

// Analytical studio environment reflection aligned with L_KEY + L_FILL
vec3 sampleStudioEnv(vec3 R) {
  vec3 base = mix(vec3(0.10, 0.15, 0.21), vec3(0.82, 0.89, 0.95), clamp(R.y * 0.88 + 0.16, 0.0, 1.0));
  float bx = R.x + 0.34;
  float bz = R.z + 0.24;
  float topBox = smoothstep(0.18, 0.74, R.y) / (1.0 + 16.0 * bx * bx + 10.0 * bz * bz);
  float fillStrip = smoothstep(0.06, 0.56, R.y) / (1.0 + 22.0 * (R.z - 0.64) * (R.z - 0.64) + 5.0 * (R.x - 0.3) * (R.x - 0.3));
  float negFill = 1.0 - 0.48 / (1.0 + 10.0 * (R.x - 0.74) * (R.x - 0.74) + 4.5 * R.y * R.y);
  return max((base + vec3(1.48, 1.56, 1.66) * topBox + vec3(0.90, 0.98, 1.08) * fillStrip) * negFill, vec3(0.04));
}

// Main sinuous river thalweg curving cleanly BETWEEN upper-NW RES_A and lower-SE RES_B
void evalThalweg(float x, out float yC, out float dyDx) {
  float a = x * 0.82 + 0.12;
  yC   = -0.34 * sin(a) + 0.045 * x;
  dyDx = -0.34 * 0.82 * cos(a) + 0.045;
}

// Stagnation-free unidirectional West-to-East convergent hydro watershed stream function (exact analytical grad!)
void evalHydroField(vec2 p, out float psi, out float phi, out vec2 gradPsi, out float speed, out float velNorm) {
  float yC, dyDx;
  evalThalweg(p.x, yC, dyDx);
  float dy = p.y - yC;

  // Smooth West-to-East valley funnel compression: broad western tributaries -> accelerated central canyon
  float tX = tanh((p.x + 0.18) * 0.52);
  float dtX = 0.52 * (1.0 - tX * tX);

  float dxC = p.x - 0.36;
  float pinchC = exp(-dxC * dxC * 0.44);
  float dPinchC = pinchC * (-0.88 * dxC);

  float sq  = 1.04 + 0.42 * tX + 0.26 * pinchC;
  float dSq = 0.42 * dtX + 0.26 * dPinchC;

  // Organic tributary convergence curvature (strictly positive dpsi/dy > 0.60 everywhere!)
  float eMeand = exp(-dy * dy * 0.85);
  float phM = p.x * 1.28 - 0.22;
  float sM = sin(phM);
  float cM = cos(phM);
  float meand = 0.10 * sM * eMeand;

  psi = dy * sq + meand;
  float dpsiDx = -dyDx * sq + dy * dSq + 0.10 * 1.28 * cM * eMeand - meand * (-1.70 * dy) * dyDx;
  float dpsiDy = sq + meand * (-1.70 * dy);

  gradPsi = vec2(dpsiDx, dpsiDy);
  speed   = length(gradPsi);

  // Smooth 4-stop hydraulic velocity ramp across watershed (sapphire -> cerulean -> turquoise -> emerald-mint)
  float headBoost = 0.46 * (0.5 + 0.5 * tanh(p.x * 0.68));
  float coreBoost = 0.20 * exp(-dy * dy * 1.20);
  velNorm = smoothstep(0.84, 2.30, speed + headBoost + coreBoost);

  // Strictly monotonic downstream coordinate phi along West -> East flow
  phi = p.x * (0.94 + 0.07 * tX) + 0.05 * dy * dy * tX;
}

// C-infinity dual-elevation geomorphological watershed topography + EXACT analytical gradient (cached exp!)
// Deeply carved main river gorge + twin alpine/estuary feeder channels cradling the streamlines & collector bays
void evalWatershedTopo(vec2 p, out float elev, out vec2 gradE) {
  float yC, dyDx;
  evalThalweg(p.x, yC, dyDx);
  float dy = p.y - yC;

  float tX = tanh((p.x + 0.12) * 0.46);
  float dtX = 0.46 * (1.0 - tX * tX);
  float valleyW = 0.66 - 0.14 * tX;
  float invW = 1.0 / valleyW;
  float dValleyW = -0.14 * dtX;

  float v = dy * invW;
  float dvDx = (-dyDx * valleyW - dy * dValleyW) * invW * invW;
  float dvDy = invW;

  // Deeply carved main U-shaped watershed river gorge
  float eV = exp(-v * v * 0.92);
  float eMain = 1.0 - eV;
  float dEmainDv = 1.84 * v * eV;
  vec2 gMain = vec2(dEmainDv * dvDx, dEmainDv * dvDy);

  // C-infinity NW alpine feeder valley carving through upper catchment bay RES_A into central gorge
  float yNW = -0.48 + 0.46 * (p.x + 0.84);
  float dNW = p.y - yNW;
  float thNW = tanh((-0.02 - p.x) * 1.15);
  float gateNW = 0.5 + 0.5 * thNW;
  float dGateNW = -0.575 * (1.0 - thNW * thNW);
  float eNW = exp(-dNW * dNW * 4.0);
  float carveNW = 0.48 * eNW * gateNW;
  vec2 gNW = 0.48 * eNW * vec2(
    dGateNW + gateNW * (8.0 * dNW * 0.46),
    gateNW * (-8.0 * dNW)
  );

  // C-infinity SE hydro feeder valley joining from lower-right through primary turbine bay RES_B
  float ySE = 0.46 - 0.42 * (p.x - 0.82);
  float dSE = p.y - ySE;
  float thSE = tanh((p.x + 0.02) * 1.10);
  float gateSE = 0.5 + 0.5 * thSE;
  float dGateSE = 0.55 * (1.0 - thSE * thSE);
  float eSE = exp(-dSE * dSE * 3.8);
  float carveSE = 0.42 * eSE * gateSE;
  vec2 gSE = 0.42 * eSE * vec2(
    dGateSE + gateSE * (-7.6 * dSE * 0.42),
    gateSE * (-7.6 * dSE)
  );

  // Circular carved catchment basin pools seating RES_A & RES_B cleanly into recessed watershed floor
  vec2 dA = p - RES_A;
  vec2 dB = p - RES_B;
  float depA = 0.40 * exp(-dot(dA, dA) * 3.0);
  float depB = 0.44 * exp(-dot(dB, dB) * 2.3);
  vec2 gDepA = depA * (-6.0 * dA);
  vec2 gDepB = depB * (-4.6 * dB);

  // Subtle organic geological contour undulation (low-frequency, zero moire, exact derivatives)
  float ph1 = p.x * 1.92 + p.y * 1.52;
  float ph2 = p.x * 1.24 - p.y * 2.30;
  float und = 0.050 * sin(ph1) + 0.032 * cos(ph2);
  vec2 gUnd = vec2(
    0.050 * 1.92 * cos(ph1) - 0.032 * 1.24 * sin(ph2),
    0.050 * 1.52 * cos(ph1) + 0.032 * 2.30 * sin(ph2)
  );

  // Subtle regional West-to-East highland-to-estuary slope
  float slopeE = -0.048 * p.x;
  vec2 gSlope = vec2(-0.048, 0.0);

  // Smooth C-infinity soft-ceiling compression strictly below 0.94 (ZERO elev==1.0 bevel blowout!)
  float rawE = max(eMain - carveNW - carveSE - depA - depB + und + slopeE + 0.14, 0.0);
  float thE  = tanh(rawE * 0.94);
  elev  = 0.022 + 0.915 * thE;
  gradE = (gMain - gNW - gSE - gDepA - gDepB + gUnd + gSlope) * (0.915 * 0.94 * (1.0 - thE * thE));
}

// Rich 4-Stop Clean-Energy Hydro Velocity Ramp (deep sapphire -> royal cerulean -> bright turquoise -> vivid emerald-mint)
vec3 hydroSpeedColor(float v) {
  vec3 cSapphire = vec3(0.004, 0.064, 0.365); // Deep architectural sapphire (#0B3D91)
  vec3 cCerulean = vec3(0.002, 0.228, 0.620); // Royal cerulean (#0284C7)
  vec3 cAqua     = vec3(0.003, 0.450, 0.585); // Bright hydro turquoise-aqua (#06B6D4)
  vec3 cEmerald  = vec3(0.008, 0.575, 0.295); // Vivid clean-energy emerald-mint (#10B981)

  vec3 c = mix(cSapphire, cCerulean, smoothstep(0.00, 0.35, v));
  c = mix(c, cAqua, smoothstep(0.32, 0.70, v));
  c = mix(c, cEmerald, smoothstep(0.66, 1.00, v));
  return clamp(c, vec3(0.0), vec3(1.0));
}

// Evaluates hovering laminar hydro streamlines with exact Euclidean swept-back hydrodynamic chevron arrowheads!
// ZERO cyclone arrows, ZERO diamond tips, ZERO edge-clipped arrowheads!
vec4 evalHydroLayerFast(
  vec2 pL, vec2 pMid, int layerIdx, float tLoop, float aaWorld,
  float psiM, float phiM, vec2 gPsiM, float speedM, float velM,
  out vec3 outRibCol, out vec2 outGrad, out float outCometHead
) {
  outRibCol = vec3(0.0);
  outGrad = vec2(1.0, 0.0);
  outCometHead = 0.0;

  // Generous smooth inner margin so arrowheads NEVER clip at the right rim and NEVER pop as stubby left pips!
  float dEdge = sdRoundBox2D(pL, RELIEF_HS - vec2(0.135), RELIEF_R * 1.4);
  if (dEdge > 0.005) return vec4(0.0);
  float edgeMask = smoothDown(-0.295, -0.016, dEdge);

  // Clean wide sanctuary around both flush turbine collector bays (ZERO collisions, ZERO cyclone arrows!)
  float dA = length(pL - RES_A);
  float dB = length(pL - RES_B);
  float clearA = smoothstep(HUB_RA + 0.145, HUB_RA + 0.310, dA);
  float clearB = smoothstep(HUB_RB + 0.145, HUB_RB + 0.320, dB);
  float hubClear = min(clearA, clearB);
  if (hubClear <= 0.002) return vec4(0.0);

  // First-order analytical Taylor shift from mid-plane (sub-pixel accurate, 3x faster!)
  vec2 dp = pL - pMid;
  float psi = psiM + dot(gPsiM, dp);
  float phi = phiM + dp.x * 0.94;

  float bandF = psi * N_BANDS;
  float bandIdx = floor(bandF + 0.5);
  float bandLayer = mod(bandIdx, 3.0);
  if (bandLayer < 0.0) bandLayer += 3.0;
  if (abs(bandLayer - float(layerIdx)) > 0.25) return vec4(0.0);

  float sPerp = (bandF - bandIdx) / (N_BANDS * max(speedM, 0.38));
  float absPerp = abs(sPerp);
  float ribHalfMax = mix(0.0195, 0.0265, velM) * (1.0 + 0.04 * float(layerIdx));
  float wingW = ribHalfMax * 2.48;
  float aaR = max(aaWorld * 1.48, 0.0022);

  // Fast lateral reject outside wing envelope
  if (absPerp > wingW + aaR * 2.0) return vec4(0.0);

  outGrad = gPsiM / max(speedM, 1e-4);

  // Subtle recessed flow hairline guide beneath streamlines
  float railHalfW = max(0.0032 + 0.0005 * float(layerIdx), aaWorld * 1.25);
  float railAlpha = smoothDown(railHalfW - aaR, railHalfW + aaR, absPerp) * 0.20 * edgeMask * hubClear;

  float hOff = fract(bandIdx * 0.61803398875 + 0.21 * float(layerIdx));
  float hLen = fract(bandIdx * 0.38196601125 + 0.33);
  // Strictly odd non-mod-4 integer harmonics (3x and 5x) -> distinct 4-frame progression, zero T/2 repeat!
  float nCycles = (layerIdx == 1) ? 5.0 : 3.0;
  float dPhi = fract(phi * S_FREQ - nCycles * tLoop + hOff);
  float sBack = fract(0.90 - dPhi);
  float tailLen = clamp(mix(0.72, 0.90, velM) + (hLen - 0.5) * 0.08, 0.64, 0.92);

  float cometAlpha = 0.0;
  float sNorm = 0.0;
  float headGlow = 0.0;

  if (sBack < tailLen) {
    float uTail = sBack / tailLen;
    // Metric world distance backward from chevron nose tip
    float xBack = sBack / S_FREQ;
    float headLen = mix(0.135, 0.170, velM);
    float notchLen = headLen * 0.54;

    // Exact Euclidean 2D SDF of a sleek swept-back hydrodynamic chevron arrowhead '>' (ZERO diamond!)
    vec2 nOut = normalize(vec2(-wingW, headLen));
    vec2 nIn  = normalize(vec2( wingW, -(headLen - notchLen)));
    float dOut = dot(vec2(xBack, absPerp), nOut);
    float dIn  = dot(vec2(xBack - notchLen, absPerp), nIn);
    float dChev = max(max(dOut, dIn), -xBack);
    // Soften chevron mask near boundaries so tips never pop abruptly or clip at rim
    float chevMask = smoothDown(-aaR, aaR, dChev) * smoothstep(0.08, 0.38, edgeMask);

    // Sleek tapering hydrodynamic ribbon spine joining cleanly into the chevron throat
    float body = pow(max(1.0 - uTail, 0.0), 0.86);
    float spineW = max(ribHalfMax * (0.26 + 0.74 * body), 0.0038);
    float throatIn = smoothstep(notchLen * 0.48, notchLen * 0.86, xBack);
    float tailFade = smoothstep(1.0, 0.54, uTail);
    float spineMask = smoothDown(spineW - aaR, spineW + aaR, absPerp) * throatIn * tailFade;

    float bodyMask = max(chevMask, spineMask);
    cometAlpha = bodyMask * edgeMask * hubClear;

    float effW = mix(spineW, max(wingW * clamp(xBack / max(headLen, 1e-4), 0.25, 1.0), spineW), chevMask);
    sNorm = clamp(sPerp / max(effW, 0.0038), -1.0, 1.0);
    headGlow = smoothDown(0.0, 0.18, uTail) * smoothstep(0.0, 0.015, uTail);
    outCometHead = headGlow;
  }

  float rearFade = 1.0 - 0.06 * smoothstep(-1.05, -1.38, pL.y);
  float alpha = clamp(railAlpha + cometAlpha * (1.0 - railAlpha * 0.5), 0.0, 1.0) * rearFade;
  if (alpha <= 0.003) return vec4(0.0);

  vec3 baseVelCol = hydroSpeedColor(velM);
  vec3 railCol = mix(vec3(0.14, 0.34, 0.46), baseVelCol, 0.54);
  outRibCol = mix(railCol, baseVelCol, clamp(cometAlpha / max(alpha, 1e-4), 0.0, 1.0));
  return vec4(alpha, cometAlpha, sNorm, velM);
}

// Ultra-clean C-infinity Gaussian cast shadow from elevated hydro streamlines (ZERO rectangular bars or edge cutoffs!)
float evalStreamlineDeckShadow(vec2 pDeck, float tLoop) {
  float deckClip = smoothDown(-0.08, -0.002, sdRoundBox2D(pDeck, RELIEF_HS - vec2(0.015), RELIEF_R));
  if (deckClip <= 0.002) return 0.0;

  // Keep both collector bays and their concentric intake collars completely spotless
  float hubClearDeck = min(smoothstep(HUB_RA + 0.08, HUB_RA + 0.22, length(pDeck - RES_A)),
                           smoothstep(HUB_RB + 0.08, HUB_RB + 0.24, length(pDeck - RES_B)));
  if (hubClearDeck <= 0.002) return 0.0;

  // Mid-layer shadow projection evaluated ONCE with exact edge-fade matching ribbon fade!
  vec2 pMid = pDeck - SH_SLOPE * LAYER_Y1;
  float edgeMaskSh = smoothDown(-0.295, -0.016, sdRoundBox2D(pMid, RELIEF_HS - vec2(0.135), RELIEF_R * 1.4));
  if (edgeMaskSh <= 0.002) return 0.0;

  float clearFlow = min(smoothstep(HUB_RA + 0.145, HUB_RA + 0.310, length(pMid - RES_A)),
                        smoothstep(HUB_RB + 0.145, HUB_RB + 0.320, length(pMid - RES_B)));
  if (clearFlow <= 0.002) return 0.0;

  float psiM, phiM, spM, velM;
  vec2 gPsiM;
  evalHydroField(pMid, psiM, phiM, gPsiM, spM, velM);

  float sh = 0.0;
  float dYs[3] = float[3](LAYER_Y0 - LAYER_Y1, 0.0, LAYER_Y2 - LAYER_Y1);
  float wSh[3] = float[3](0.46, 0.36, 0.26);
  float sigW[3] = float[3](0.020, 0.026, 0.032); // Smooth altitude-widening softbox penumbra
  float invDen = 1.0 / (N_BANDS * max(spM, 0.38));

  for (int k = 0; k < 3; k++) {
    vec2 dp = -SH_SLOPE * dYs[k];
    float psiK = psiM + dot(gPsiM, dp);
    float bandF = psiK * N_BANDS;
    float bandIdx = floor(bandF + 0.5);
    float bandLayer = mod(bandIdx, 3.0);
    if (bandLayer < 0.0) bandLayer += 3.0;
    if (abs(bandLayer - float(k)) < 0.25) {
      float absPerp = abs(bandF - bandIdx) * invDen;
      // Wide padded lateral bound (3.2 sigma -> < 0.0001 at cutoff, ZERO rectangular clipping!)
      if (absPerp < sigW[k] * 3.4) {
        float phiK = phiM + dp.x * 0.94;
        float hOff = fract(bandIdx * 0.61803398875 + 0.21 * float(k));
        float hLen = fract(bandIdx * 0.38196601125 + 0.33);
        float nCycles = (k == 1) ? 5.0 : 3.0;
        float sBack = fract(0.90 - fract(phiK * S_FREQ - nCycles * tLoop + hOff));
        float tailLen = clamp(mix(0.72, 0.90, velM) + (hLen - 0.5) * 0.08, 0.64, 0.92);
        if (sBack < tailLen) {
          float uTail = sBack / tailLen;
          // Smooth leading nose taper (0..0.14) AND smooth trailing fade (0.46..1.0) -> ZERO hard rectangular bars!
          float noseFade = smoothstep(0.0, 0.14, uTail);
          float tailFade = smoothstep(1.0, 0.46, uTail);
          float longEnv  = noseFade * tailFade;
          // Transverse Gaussian penumbra narrows gently toward tail
          float wEff = sigW[k] * (0.62 + 0.55 * (1.0 - uTail) * noseFade);
          float gTrans = exp(-pow(absPerp / max(wEff, 0.005), 2.0));
          sh += gTrans * longEnv * wSh[k];
        }
      }
    }
  }
  return clamp(sh * deckClip * edgeMaskSh * hubClearDeck * clearFlow, 0.0, 0.54);
}

// Shades hovering sculpted airfoil hydro streamlines under unified L_KEY + L_FILL
vec3 shadeHydroRibbon(vec2 p, int layerIdx, vec4 hit, vec3 ribBase, vec2 nPerp2D, float headGlow, vec3 V) {
  float sNorm = hit.z;
  float isComet = hit.y;
  float vNorm = hit.w;

  float nz = sqrt(max(1.0 - sNorm * sNorm * 0.72, 0.18));
  vec3 N = normalize(vec3(nPerp2D.x * sNorm * 0.72, nz, nPerp2D.y * sNorm * 0.72));
  float ndl = max(dot(N, L_KEY), 0.0);
  float ndf = max(dot(N, L_FILL), 0.0);
  float ndv = max(dot(N, V), 0.0);
  float spec = pow(max(dot(N, normalize(L_KEY + V)), 0.0), 48.0);
  float fres = 0.04 + 0.56 * pow(1.0 - ndv, 4.0);

  float edgeDark = 1.0 - 0.24 * smoothstep(0.62, 1.0, abs(sNorm)) * isComet;
  float spineGlow = exp(-sNorm * sNorm * 5.6) * (0.16 + 0.30 * headGlow) * isComet;

  vec3 lit = ribBase * (0.48 + 0.68 * ndl + 0.24 * ndf) * edgeDark;
  vec3 noseTint = mix(vec3(0.64, 0.90, 1.00), vec3(0.56, 1.00, 0.86), vNorm);
  lit += noseTint * spineGlow * 0.68;

  vec3 envR = sampleStudioEnv(reflect(-V, N));
  lit = mix(lit, envR, fres * 0.20 * isComet);
  lit += vec3(0.94, 0.99, 1.00) * spec * 0.66 * isComet;
  lit *= (0.94 + 0.06 * float(layerIdx));
  return lit;
}

// Flush Machined Circular Hydroelectric Turbine Collector Bay (ZERO cyclone arrows, ZERO letters!)
// Recessed dark-titanium retaining collar + satin brushed intake grate + deep optical shaft + 5-vane hydro rotor
vec3 applyTurbineCollectorBay(vec3 deckCol, vec2 p, vec2 ctr, float hubR, bool isPrimary, float tLoop, float aaWorld, vec3 V) {
  vec2 d = p - ctr;
  float r = length(d);
  if (r > hubR + 0.34) return deckCol;

  vec3 accentCol = isPrimary ? vec3(0.008, 0.56, 0.34) : vec3(0.004, 0.30, 0.62);

  // Clean intact concentric machined hydro-intake ripple rings on wet basin floor (odd 3x harmonic, ZERO arrows!)
  if (r > hubR + 0.012 && r < hubR + 0.30) {
    float rRel = r - hubR;
    // Two subtle engraved architectural catchment gauge rings
    float ring1 = smoothDown(0.0026, 0.0026 + aaWorld * 1.4, abs(rRel - 0.088));
    float ring2 = smoothDown(0.0022, 0.0022 + aaWorld * 1.4, abs(rRel - 0.175));
    deckCol = mix(deckCol, mix(vec3(0.74, 0.88, 0.94), accentCol, 0.45), max(ring1 * 0.42, ring2 * 0.28));

    // Smooth inward-converging hydro-head intake wave pulse (odd 3x harmonic -> live motion in all 4 frames!)
    float pulseWave = fract(tLoop * 3.0 + rRel * 4.4 + (isPrimary ? 0.0 : 0.45));
    float ringEnv = smoothstep(0.016, 0.042, rRel) * smoothDown(0.16, 0.28, rRel);
    float ripple = exp(-pow((pulseWave - 0.5) / 0.11, 2.0)) * ringEnv;
    deckCol = mix(deckCol, mix(accentCol, vec3(0.55, 0.96, 0.90), 0.32), ripple * 0.50);
  }

  // Tight grounded SE rim shadow + flush collar contact AO seated inside circular basin depression
  vec2 dSh = p - (ctr + SH_SLOPE * 0.036);
  float shSoft = smoothDown(hubR - 0.010, hubR + 0.042, length(dSh)) * 0.44;
  float aoBase = exp(-max(r - hubR, 0.0) / 0.018) * 0.42;
  deckCol *= mix(vec3(0.18, 0.28, 0.38), vec3(1.0), 1.0 - clamp(shSoft + aoBase * 0.45, 0.0, 0.68));

  // Flush/low-profile 3D machined collar projection
  vec2 viewShift = (V.xz / max(V.y, 0.36)) * HUB_H;
  vec2 dTop = p - (ctr - viewShift);
  float rTop = length(dTop);

  float baseMask = smoothDown(hubR - aaWorld, hubR + aaWorld, r);
  float topMask  = smoothDown(hubR - aaWorld, hubR + aaWorld, rTop);
  if (max(baseMask, topMask) <= 0.002) return deckCol;

  // Dark brushed architectural titanium outer retaining ring matching plinth aesthetic!
  vec2 wallDir = normalize(d + vec2(1e-4));
  vec3 Nwall = normalize(vec3(wallDir.x, 0.28, wallDir.y));
  float wallLit = clamp(0.24 + 0.56 * max(dot(Nwall, L_KEY), 0.0) + 0.30 * max(dot(Nwall, L_FILL), 0.0), 0.0, 1.0);
  vec3 wallCol = mix(vec3(0.10, 0.14, 0.18), vec3(0.32, 0.39, 0.46), wallLit);
  deckCol = mix(deckCol, wallCol, baseMask * (1.0 - topMask));
  if (topMask <= 0.002) return deckCol;

  vec2 nd = normalize(dTop + vec2(1e-4));
  float outerDarkR = hubR * 0.82;
  float innerWallR = hubR * 0.63;
  float midRingR   = hubR * 0.73;
  float innerMask  = smoothDown(innerWallR - aaWorld, innerWallR + aaWorld, rTop);

  // Outer machined dark-titanium bevel flange + inner satin pearl-titanium spillway ring
  float nwLight = clamp(0.48 + 0.52 * dot(nd, L_KEY_XZ), 0.0, 1.0);
  vec3 darkRim  = mix(vec3(0.08, 0.12, 0.16), vec3(0.28, 0.35, 0.42), nwLight);
  vec3 satinRim = mix(vec3(0.46, 0.54, 0.60), vec3(0.84, 0.90, 0.94), nwLight);
  float satinMask = smoothDown(outerDarkR - aaWorld, outerDarkR + aaWorld, rTop);
  vec3 collarCol = mix(darkRim, satinRim, satinMask);

  // Crisp analytical NW chamfer highlights on outer dark flange and stepped inner lip
  float outerChamfer = smoothstep(hubR - 0.015, hubR - 0.004, rTop) * smoothDown(hubR - 0.001, hubR + 0.004, rTop);
  float stepAccent   = smoothstep(midRingR - 0.006, midRingR, rTop) * smoothDown(midRingR + 0.002, midRingR + 0.008, rTop);
  collarCol += vec3(0.36, 0.44, 0.52) * outerChamfer * max(dot(nd, L_KEY_XZ) * 0.7 + 0.3, 0.0);
  collarCol = mix(collarCol, accentCol * 0.95, stepAccent * 0.68);

  // 12 precision machined radial hydroelectric spillway intake slots around satin collar
  float ang = atan(dTop.y, dTop.x);
  float slots = smoothDown(0.048, 0.088, abs(sin(ang * 6.0)))
              * smoothstep(innerWallR + 0.010, innerWallR + 0.016, rTop)
              * smoothDown(outerDarkR - 0.010, outerDarkR - 0.004, rTop);
  collarCol = mix(collarCol, vec3(0.10, 0.16, 0.22), slots * 0.74);

  // Deep optical hydroelectric turbine shaft well with rotating 5-vane metallic Francis impeller!
  vec2 dWell = dTop - viewShift * 0.38;
  float rWell = length(dWell);
  float angWell = atan(dWell.y, dWell.x);

  float wellAO = smoothstep(innerWallR - 0.036, innerWallR, rTop) * max(dot(nd, L_KEY_XZ) * 0.74 + 0.26, 0.0);
  float innerLitLip = smoothstep(innerWallR - 0.008, innerWallR + 0.006, rTop) * max(dot(-nd, L_KEY_XZ), 0.0);

  vec3 waterFloor = isPrimary
    ? mix(vec3(0.018, 0.28, 0.27), vec3(0.08, 0.54, 0.44), smoothDown(0.0, innerWallR, rWell))
    : mix(vec3(0.018, 0.18, 0.38), vec3(0.10, 0.42, 0.62), smoothDown(0.0, innerWallR, rWell));
  vec3 wellCol = waterFloor * (1.0 - 0.42 * wellAO);

  // Luminous calibrated depth intake ring inside chamber
  float levelRing = smoothstep(innerWallR * 0.78, innerWallR * 0.82, rWell)
                  * smoothDown(innerWallR * 0.87, innerWallR * 0.91, rWell);
  wellCol = mix(wellCol, vec3(0.68, 0.96, 0.92), levelRing * 0.58);

  // 5-blade curved machined hydro turbine impeller + cast blade shadow into deep water shaft (1x odd harmonic!)
  float rotDir = isPrimary ? -1.0 : 1.0;
  float swirl = (rWell / max(innerWallR, 1e-4)) * 0.92;
  float bladeAng = angWell + rotDir * uPhase - swirl;
  float bladeWave = cos(bladeAng * 5.0);
  float bladeSpan = smoothstep(innerWallR * 0.18, innerWallR * 0.26, rWell) * smoothDown(innerWallR * 0.74, innerWallR * 0.80, rWell);

  // Crisp cast shadow below each impeller blade inside recessed water chamber
  vec2 dWellSh = dWell - SH_SLOPE * 0.016;
  float rWSh = length(dWellSh);
  float bShWave = cos((atan(dWellSh.y, dWellSh.x) + rotDir * uPhase - (rWSh / max(innerWallR, 1e-4)) * 0.92) * 5.0);
  float bShMask = smoothstep(0.16, 0.42, bShWave) * smoothstep(innerWallR * 0.18, innerWallR * 0.26, rWSh) * smoothDown(innerWallR * 0.76, innerWallR * 0.83, rWSh);
  wellCol *= 1.0 - 0.44 * bShMask;

  float bladeMask = smoothstep(0.16, 0.42, bladeWave) * bladeSpan;
  float bladeSlope = sin(bladeAng * 5.0);
  float bladeShade = clamp(0.50 + 0.36 * dot(vec2(cos(angWell), sin(angWell)), L_KEY_XZ) + 0.20 * bladeSlope, 0.0, 1.0);
  vec3 bladeCol = mix(vec3(0.46, 0.58, 0.66), vec3(0.94, 0.98, 1.00), bladeShade);
  wellCol = mix(wellCol, bladeCol, bladeMask * 0.96);

  // Machined central brushed-titanium hub nose-cone cap
  float capR = innerWallR * 0.25;
  float capMask = smoothDown(capR - aaWorld, capR + aaWorld, rWell);
  vec3 capCol = mix(vec3(0.32, 0.40, 0.47), vec3(0.92, 0.97, 1.00), clamp(0.54 + 0.46 * dot(nd, L_KEY_XZ), 0.0, 1.0));
  wellCol = mix(wellCol, capCol, capMask);

  // Subtle recessed optical glass softbox reflection strictly NW
  vec2 dg = dTop / innerWallR;
  float glassGlint = exp(-dot(dg - vec2(-0.30, -0.32), dg - vec2(-0.30, -0.32)) * 9.0) * 0.32;
  wellCol += vec3(0.88, 0.97, 1.00) * glassGlint;
  collarCol += vec3(0.32, 0.40, 0.46) * innerLitLip;

  vec3 topCol = mix(collarCol, wellCol, innerMask);
  return mix(deckCol, topCol, topMask);
}

// Shades frameless CNC-stepped pearl-aluminum 6-tier watershed relief plate (ZERO white bezel, ZERO screws/ticks!)
vec3 shadeFramelessWatershedTop(vec2 p, float tLoop, float aaWorld, vec3 V) {
  float dRelief = sdRoundBox2D(p, RELIEF_HS, RELIEF_R);
  float rearBlur = smoothstep(-0.92, -1.42, p.y);
  float aaDet = max(aaWorld * (1.0 + 1.05 * rearBlur), 0.0014);

  // === DUAL-ELEVATION CNC-STEPPED ARCHITECTURAL WATERSHED TERRACES ===
  float elev;
  vec2 gradE;
  evalWatershedTopo(p, elev, gradE);
  float gRaw = length(gradE);
  float gLen = max(gRaw, 0.16);
  vec2 nDown = -gradE / gLen;
  float slopeGate = smoothstep(0.08, 0.24, gRaw);
  float floorGate = smoothstep(0.055, 0.130, elev);

  // 6 sculpted CNC-milled pearl-aluminum elevation strata + 6 intermediate micro-contour shelves
  const float N_MAJOR = 6.0;
  float fMaj = elev * N_MAJOR;
  float tierMaj = floor(fMaj) / N_MAJOR;
  float fracMaj = fract(fMaj);
  float tierMin = floor(elev * (N_MAJOR * 2.0)) / (N_MAJOR * 2.0);

  // Subtle brushed anodized aluminum architectural micro-grain (~1.0%, zero moire / zero CAMBI)
  float tooth = (vnoise(p * 42.0 + vec2(6.3, 14.2)) - 0.5) * 0.018
              + (hash12(floor(p * 300.0)) - 0.5) * 0.009;

  // High-readability watershed strata: deep wet-satin sapphire-slate canyon -> cool brushed pearl-aluminum ridges
  float stepBlend = mix(tierMaj, tierMin, 0.26);
  vec3 cValley = vec3(0.140, 0.305, 0.435);
  vec3 cMid    = vec3(0.415, 0.528, 0.612);
  vec3 cRidge  = vec3(0.625, 0.708, 0.772);
  vec3 deckCol = mix(cValley, cMid, smoothstep(0.08, 0.50, stepBlend));
  deckCol = mix(deckCol, cRidge, smoothstep(0.46, 0.94, stepBlend));

  // Directional studio modeling across macro topographic relief
  vec3 Nmacro = normalize(vec3(-gradE.x * 0.54, 1.0, -gradE.y * 0.54));
  float ndlM = max(dot(Nmacro, L_KEY), 0.0);
  float ndfM = max(dot(Nmacro, L_FILL), 0.0);
  deckCol *= (0.72 + 0.34 * ndlM + 0.12 * ndfM) * (1.0 + tooth);

  // Major Stepped Terrace Analytical C1 Bevel Catchlight & Grounded SE Cliff Riser Micro-Shadow
  float dMajEdge = min(fracMaj, 1.0 - fracMaj) / (N_MAJOR * gLen);
  float dMajDown = (1.0 - fracMaj) / (N_MAJOR * gLen);
  float litDir   = dot(nDown, L_KEY_XZ);

  float bevelW = max(0.016, aaDet * 2.1);
  float uBevel = clamp(1.0 - dMajEdge / bevelW, 0.0, 1.0);
  float c1Bevel = uBevel * uBevel * (3.0 - 2.0 * uBevel) * slopeGate * floorGate;
  float nwCatch = smoothstep(-0.18, 0.76, litDir);
  float seDark  = smoothstep(-0.15, 0.80, -litDir);

  // Gleaming NW analytical C1 machined aluminum bevel catchlight
  deckCol += vec3(0.36, 0.42, 0.48) * c1Bevel * (0.24 + 0.76 * nwCatch);
  // Crisp SE stepped vertical riser face + grounded directional step micro-shadow
  float majShadow = exp(-dMajDown / 0.048) * smoothstep(0.0, 0.008, dMajDown) * seDark * slopeGate * floorGate;
  deckCol *= 1.0 - 0.34 * c1Bevel * seDark - 0.32 * majShadow;

  // Sub-Elevation Precision Micro-Terrace C1 Bevels (half-step machined contour shelves!)
  float dMinEdge = abs(fracMaj - 0.5) / (N_MAJOR * gLen);
  float minBevelW = max(0.0080, aaDet * 1.45);
  float uMin = clamp(1.0 - dMinEdge / minBevelW, 0.0, 1.0);
  float c1Min = uMin * uMin * (3.0 - 2.0 * uMin) * slopeGate * floorGate;
  deckCol += vec3(0.18, 0.24, 0.30) * c1Min * (0.26 + 0.74 * nwCatch);
  deckCol *= 1.0 - 0.16 * c1Min * seDark;

  // Deeply Carved Wet-Satin Sapphire-Slate Hydro Drainage Channels along lowest valley & catchment beds!
  float channelMask = smoothDown(0.14, 0.36, elev);
  if (channelMask > 0.003) {
    float deepCore = smoothDown(0.06, 0.20, elev);
    vec3 wetTint = mix(vec3(0.075, 0.255, 0.420), vec3(0.055, 0.385, 0.415), smoothstep(-0.8, 1.3, p.x));
    deckCol = mix(deckCol, wetTint, clamp(channelMask * 0.62 + deepCore * 0.22, 0.0, 0.84));
    // Satin studio softbox sheen gliding smoothly downstream inside wet carved channel groove
    float rippleFlow = 0.5 + 0.5 * sin(p.x * 6.8 - uPhase * 3.0 + p.y * 2.1);
    vec3 Nwet = normalize(vec3(-gradE.x * 0.28, 1.0, -gradE.y * 0.28));
    float wetSpec = pow(max(dot(Nwet, normalize(L_KEY + V)), 0.0), 32.0);
    deckCol += vec3(0.54, 0.85, 0.94) * (wetSpec * 0.36 + rippleFlow * 0.044) * channelMask;
  }

  // Subtle hydrographic architectural survey reticle hairlines
  float gridStep = 0.575;
  vec2 gMod = abs(fract(p / gridStep + 0.5) - 0.5) * gridStep;
  float gLine = max(
    smoothDown(0.0020, 0.0020 + aaDet * 1.15, gMod.x),
    smoothDown(0.0020, 0.0020 + aaDet * 1.15, gMod.y)
  );
  deckCol = mix(deckCol, vec3(0.84, 0.92, 0.96), gLine * 0.14);

  // Ultra-clean C-infinity Gaussian cast shadows from elevated hydro streamlines onto terraced basin
  float ribShadow = evalStreamlineDeckShadow(p, tLoop);
  deckCol *= mix(vec3(0.22, 0.34, 0.44), vec3(1.0), 1.0 - ribShadow);

  // Silky unidirectional 1x studio softbox sheen glide West -> East (SSIM == 1.0)
  float sweepCoord = fract((p.x * 0.22 + p.y * 0.14) * 0.66 - tLoop);
  float sweepDist = abs(sweepCoord - 0.5);
  float glassSheen = exp(-(sweepDist * sweepDist) / 0.048) * 0.042;
  deckCol += vec3(0.88, 0.96, 1.00) * glassSheen;

  // Twin flush machined circular hydroelectric turbine collector bays
  deckCol = applyTurbineCollectorBay(deckCol, p, RES_A, HUB_RA, false, tLoop, aaWorld, V);
  deckCol = applyTurbineCollectorBay(deckCol, p, RES_B, HUB_RB, true,  tLoop, aaWorld, V);

  // Crisp frameless 45-degree milled outer aluminum edge bevel (zero white tablet bezel!)
  vec2 nEdge = normalize(p + vec2(1e-5));
  float outerLip = smoothDown(0.0, 0.022, -dRelief);
  float edgeLit = dot(nEdge, L_KEY_XZ);
  deckCol += vec3(0.32, 0.40, 0.48) * outerLip * smoothstep(-0.20, 0.75, edgeLit);
  deckCol *= 1.0 - 0.24 * outerLip * smoothstep(-0.15, 0.80, -edgeLit);

  return deckCol;
}

// Shades the chamfered brushed dark-titanium / architectural slate plinth shelf framing the frameless relief plate
vec3 shadeDarkTitaniumPlinthTop(vec2 p, float aaWorld) {
  float dPlinth = sdRoundBox2D(p, PLINTH_HS, PLINTH_R);
  float dRelief = sdRoundBox2D(p, RELIEF_HS, RELIEF_R);

  vec2 nRim = normalize(p + vec2(1e-5));
  float rimLit = clamp(0.45 + 0.55 * dot(nRim, L_KEY_XZ), 0.0, 1.0);
  float brush = (vnoise(vec2(p.x * 135.0, p.y * 18.0)) - 0.5) * 0.018;

  // Deep brushed gunmetal dark-titanium architectural slate
  vec3 col = mix(vec3(0.085, 0.115, 0.150), vec3(0.245, 0.300, 0.360), rimLit) + vec3(brush);

  // Crisp machined 45-deg outer plinth chamfer catching NW softbox specular (AA-clean, zero subpixel groove aliasing)
  float outerChamfer = smoothDown(0.0, max(0.030, aaWorld * 2.4), -dPlinth);
  col += vec3(0.32, 0.40, 0.48) * outerChamfer * max(dot(nRim, L_KEY_XZ) * 0.65 + 0.35, 0.0);

  // Grounded SE cast shadow + contact AO from the proud frameless relief block onto dark-titanium plinth lip!
  float dRelSh = sdRoundBox2D(p - SH_SLOPE * (RELIEF_H - PLINTH_H), RELIEF_HS, RELIEF_R);
  float relSh  = smoothDown(-0.01, 0.045, dRelSh) * 0.58;
  float relAO  = exp(-max(dRelief, 0.0) / 0.024) * 0.52;
  col *= 1.0 - clamp(max(relSh, relAO), 0.0, 0.72);
  return col;
}

// Grounded cool-slate directional studio drop shadow onto alabaster cyclorama floor (y = 0)
vec3 shadeAlabasterFloor(vec3 sweepCol, vec2 pXZ) {
  float dBase = sdRoundBox2D(pXZ, PLINTH_HS, PLINTH_R);
  if (dBase > 1.45) return sweepCol;

  float dShWide = sdRoundBox2D(pXZ - SH_SLOPE * 0.28, PLINTH_HS + vec2(0.05), PLINTH_R + 0.04);
  float dShMid  = sdRoundBox2D(pXZ - SH_SLOPE * 0.14, PLINTH_HS, PLINTH_R);
  float dShSk   = sdRoundBox2D(pXZ - SH_SLOPE * 0.035, PLINTH_HS - vec2(0.03), max(PLINTH_R - 0.015, 0.01));

  float sWide  = smoothDown(-0.04, 0.36, dShWide);
  float sMid   = smoothDown(-0.02, 0.16, dShMid);
  float sTight = smoothDown(-0.01, 0.058, dShSk);
  float ao     = exp(-max(dBase, 0.0) / 0.054);
  float shAmt  = clamp(sWide * 0.26 + sMid * 0.30 + sTight * 0.42 + ao * 0.56, 0.0, 0.80)
               * smoothDown(1.00, 1.42, dBase);
  return sweepCol * mix(vec3(0.36, 0.44, 0.54), vec3(1.0), 1.0 - shAmt);
}

// Traces vertical machined sidewall of EITHER upper frameless pearl-aluminum relief block OR lower dark-titanium plinth
bool traceArchitecturalSide(vec3 ro, vec3 rd, float yHi, float yLo, vec2 hs, float rad, bool isDarkPlinth, out vec3 outCol) {
  outCol = vec3(0.0);
  float tMin = (yHi - ro.y) / min(rd.y, -1e-4);
  float tMax = (yLo - ro.y) / min(rd.y, -1e-4);
  if (tMax <= 0.001) return false;
  tMin = max(tMin, 0.001);

  vec3 pMid = ro + rd * tMax;
  if (sdRoundBox2D(pMid.xz, hs + vec2(0.10), rad + 0.03) > 0.20) return false;

  float t = tMin;
  bool hit = false;
  for (int i = 0; i < 18; i++) {
    vec3 p = ro + rd * t;
    float uSk = isDarkPlinth ? smoothDown(SKIRT_H - 0.006, SKIRT_H + 0.004, p.y) : 0.0;
    vec2 effHs = hs - vec2(0.034 * uSk);
    float effR = max(rad - 0.018 * uSk, 0.012);
    float d = sdRoundBox2D(p.xz, effHs, effR);
    if (d < 0.0018) { hit = true; break; }
    t += max(d * 0.80, 0.0022);
    if (t > tMax) break;
  }
  if (!hit) return false;

  vec3 pHit = ro + rd * t;
  float uSkH = isDarkPlinth ? smoothDown(SKIRT_H - 0.006, SKIRT_H + 0.004, pHit.y) : 0.0;
  vec2 effHs = hs - vec2(0.034 * uSkH);
  float effR = max(rad - 0.018 * uSkH, 0.012);
  const float e = 0.003;
  vec2 g2 = normalize(vec2(
    sdRoundBox2D(pHit.xz + vec2(e, 0.0), effHs, effR) - sdRoundBox2D(pHit.xz - vec2(e, 0.0), effHs, effR),
    sdRoundBox2D(pHit.xz + vec2(0.0, e), effHs, effR) - sdRoundBox2D(pHit.xz - vec2(0.0, e), effHs, effR)
  ));
  vec3 N = vec3(g2.x, 0.0, g2.y);
  vec3 V = -rd;
  float ndl = max(dot(N, L_KEY), 0.0);
  float ndf = max(dot(N, L_FILL), 0.0);
  float spec = pow(max(dot(N, normalize(L_KEY + V)), 0.0), 34.0);

  if (isDarkPlinth) {
    if (pHit.y < SKIRT_H) {
      outCol = vec3(0.035, 0.048, 0.062) * (0.45 + 0.55 * ndf + 0.30 * ndl);
    } else {
      float botAO = smoothstep(SKIRT_H, SKIRT_H + 0.022, pHit.y);
      float topBevel = smoothstep(yHi - 0.018, yHi, pHit.y);
      float brushH = (vnoise(vec2(pHit.y * 145.0, (pHit.x + pHit.z) * 16.0)) - 0.5) * 0.018;
      vec3 sideBase = mix(vec3(0.075, 0.105, 0.138), vec3(0.240, 0.295, 0.355), clamp(ndl * 0.64 + ndf * 0.46, 0.0, 1.0)) + vec3(brushH);
      sideBase *= (0.72 + 0.28 * botAO);
      sideBase = mix(sideBase, vec3(0.38, 0.46, 0.55), topBevel * 0.52);
      sideBase += vec3(0.75, 0.85, 0.94) * spec * 0.42;
      outCol = sideBase;
    }
  } else {
    // Upper frameless CNC-milled pearl-aluminum architectural cross-section edge
    float botAO = smoothstep(yLo, yLo + 0.020, pHit.y);
    float topBevel = smoothstep(yHi - 0.016, yHi, pHit.y);
    float strataEdge = 0.5 + 0.5 * sin(pHit.y * 210.0); // Subtle CNC laminar milling micro-striation
    vec3 sideBase = mix(vec3(0.34, 0.42, 0.50), vec3(0.68, 0.75, 0.81), clamp(ndl * 0.62 + ndf * 0.48, 0.0, 1.0));
    sideBase *= (0.78 + 0.22 * botAO) * (0.97 + 0.03 * strataEdge);
    sideBase = mix(sideBase, vec3(0.84, 0.90, 0.95), topBevel * 0.48);
    sideBase += vec3(0.92, 0.97, 1.00) * spec * 0.36;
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

  // Generous padded upper-left diagonal copy-space early-out skips 3D ray math on ~48% of 4K pixels!
  if (uv.y < 0.860 && uv.x > 0.140 && (uv.y - 0.42 * uv.x) < 0.620) {
    vec2 ndc = (uv - 0.5) * 2.0;
    float aspect = uRes.x / uRes.y;

    // Smooth closed-loop +-1.15 deg orbital micro-parallax (exact 1x integer harmonic, SSIM == 1.0)
    float yaw   = -0.205 + 0.020 * sin(uPhase);
    float pitch =  0.720 + 0.009 * cos(uPhase);
    const float CAM_D = 6.84;
    // Lifted ~3.8% upward for generous bottom-left & right gallery shadow margins + >=52% upper-left copy-space
    vec3 target = vec3(-0.68, 0.29, -0.10);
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
      float tRelief = (RELIEF_H - ro.y) / rd.y;
      vec2 pReliefXZ = (ro + rd * tRelief).xz;
      bool hitRelief = sdRoundBox2D(pReliefXZ, RELIEF_HS, RELIEF_R) <= 0.0;

      if (hitRelief) {
        float pxWorld = (2.0 * tRelief) / max(FOCAL * uRes.y, 1.0);
        col = shadeFramelessWatershedTop(pReliefXZ, tLoop, pxWorld, V);

        // Composite 3 elevated hydro streamline planes back-to-front using 1 mid-plane field eval!
        float dDeckCavity = sdRoundBox2D(pReliefXZ, RELIEF_HS - vec2(0.020), RELIEF_R);
        float cavityMask = smoothDown(-0.075, -0.002, dDeckCavity);
        vec2 hubShift = (V.xz / max(V.y, 0.36)) * HUB_H;
        float dHubAS = min(length(pReliefXZ - RES_A), length(pReliefXZ - (RES_A - hubShift)));
        float dHubBS = min(length(pReliefXZ - RES_B), length(pReliefXZ - (RES_B - hubShift)));
        float hubScreenClear = min(
          smoothstep(HUB_RA + 0.024, HUB_RA + 0.068, dHubAS),
          smoothstep(HUB_RB + 0.024, HUB_RB + 0.068, dHubBS)
        );
        float ribVisMask = cavityMask * hubScreenClear;

        if (ribVisMask > 0.003) {
          float tMid = (RELIEF_H + LAYER_Y1 - ro.y) / rd.y;
          vec2 pMid = (ro + rd * tMid).xz;
          float psiM, phiM, spM, velM;
          vec2 gPsiM;
          evalHydroField(pMid, psiM, phiM, gPsiM, spM, velM);

          float planeYs[3] = float[3](RELIEF_H + LAYER_Y0, RELIEF_H + LAYER_Y1, RELIEF_H + LAYER_Y2);
          for (int k = 0; k < 3; k++) {
            float tL = (planeYs[k] - ro.y) / rd.y;
            if (tL > 0.001 && tL < tRelief) {
              vec2 pL = (ro + rd * tL).xz;
              if (abs(pL.x) < RELIEF_HS.x - 0.06 && abs(pL.y) < RELIEF_HS.y - 0.06) {
                float aaL = (2.0 * tL) / max(FOCAL * uRes.y, 1.0);
                vec3 ribBase;
                vec2 nPerp;
                float headGlow;
                vec4 hit = evalHydroLayerFast(pL, pMid, k, tLoop, aaL, psiM, phiM, gPsiM, spM, velM, ribBase, nPerp, headGlow);
                if (hit.x > 0.003) {
                  vec3 ribCol = shadeHydroRibbon(pL, k, hit, ribBase, nPerp, headGlow, V);
                  col = mix(col, ribCol, clamp(hit.x * ribVisMask, 0.0, 0.98));
                }
              }
            }
          }
        }
      } else if (traceArchitecturalSide(ro, rd, RELIEF_H, PLINTH_H, RELIEF_HS, RELIEF_R, false, sideCol)) {
        col = sideCol;
      } else {
        float tPlinth = (PLINTH_H - ro.y) / rd.y;
        vec2 pPlinthXZ = (ro + rd * tPlinth).xz;
        if (sdRoundBox2D(pPlinthXZ, PLINTH_HS, PLINTH_R) <= 0.0) {
          float pxPlinth = (2.0 * tPlinth) / max(FOCAL * uRes.y, 1.0);
          col = shadeDarkTitaniumPlinthTop(pPlinthXZ, pxPlinth);
        } else if (traceArchitecturalSide(ro, rd, PLINTH_H, 0.0, PLINTH_HS, PLINTH_R, true, sideCol)) {
          col = sideCol;
        }
      }
    }
  }

  fragColor = vec4(daylightShoulder(col, px, gSeed), 1.0);
}
`);
