// Scene n45_08 (NonAI_045 — Concept c45_11, Clone-Mutate Cold Proven Gold arch_clinical_ecg_white, Donor n43_06):
// Bright Clinical White Dual Lead ECG and SpO2 Pulse Trace 4K Loop
// 16:9 Widescreen (3840x2160) | 240f @ 24fps (10.0s) | Light Mode | pbr_loop (SSIM == 1.0)
// Archetype: arch_clinical_ecg_white | Genre: science_medical | Category: 16
// Lighting Grammar: L11_EDITORIAL_DAYLIGHT (architectural laboratory softbox daylight + borosilicate glass
//                   refraction, 4.5mm chamfered optical slab bevel & under-glass dual-depth cast shadows; ZERO L6 gobo)
// 5/6 Anti-Similarity Mutations vs n43_06:
//   1. Camera & Silhouette: Steep 3D oblique macro (yaw -24 deg, pitch 42 deg) over elevated 4.5mm chamfered
//      borosilicate laboratory glass diagnostic slide sweeping diagonally lower-left to mid-right, exposing clean
//      bright upper-left alabaster copy-space (copy-box: 0.04,0.50,0.06,0.42).
//   2. Palette & Subject: ZERO red/crimson; Hero Channel 1 Royal-Cobalt Sapphire Lead-II PQRST (#0A4BC8) +
//      equal-authority Hero Channel 2 Botanical-Emerald arterial SpO2 photoplethysmograph (#08946E) + etched silver
//      millimeter glass reticle & 1.0mV calibration graduation ticks (zero text/trademarks).
//   3. Micro-Material Craft: Physical 4.5mm transparent borosilicate optical glass slab (IOR 1.474, dark negative-fill
//      bright-field Fresnel rim, pale-ice refraction bevel, watertight front/right/back edges) hovering at z=+0.55..1.45
//      over backlit clinical alabaster light-table (z=0.0) with tinted dual-depth parallax refractive micro-shadows.
//   4. Motion Kinematics: Continuous right-to-left live telemetry feed advancing exactly 3.0 beat periods/240f
//      (0.75 beat/strip frame, zero erase gap, SSIM==1.0) + vertical optical sensor readout gate with live riding
//      cobalt & emerald optical sensor beads & concentric diagnostic arrival rings.
//   5. Optical DOF & Specular: Diagonal Scheimpflug tilt-shift O(1) DOF + unidirectional diagonal studio softbox glass
//      sheen (1x seamless loop) + capillary specular ridge along both live waveforms.

import { GLSL_SPECULAR_GLIDE } from './lib/pbr-kit.glsl.js';
import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n45_08',
  conceptId: 'c45_11',
  title: 'Bright clinical white dual lead ECG and SpO2 pulse trace 4K loop',
  filename: 'Bright clinical white dual lead ECG and SpO2 pulse trace 4K loop.mp4',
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
  genre: 'science_medical',
  archetype: 'arch_clinical_ecg_white',
  lightingGrammar: 'L11_EDITORIAL_DAYLIGHT',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([GLSL_SPECULAR_GLIDE], `
// Physical clinical slide units: 1.0 unit == 5.0 mm (1 major diagnostic glass square = 5x5 1mm divisions)
const float Z_SLIDE_BOT  = 0.55;   // 2.75mm clear air suspension above alabaster light-table z=0.0
const float Z_SLIDE_TOP  = 1.45;   // +4.50mm borosilicate optical glass slab thickness!
const float SLIDE_THICK  = Z_SLIDE_TOP - Z_SLIDE_BOT;
const float SLIDE_IOR    = 1.474;  // Schott Borofloat 33 borosilicate optical glass IOR

// Elevated chamfered borosilicate glass diagnostic plate bounds (sweeps lower-left -> mid-right)
const vec2  SLIDE_CENTER = vec2(-3.80, -2.06);
const vec2  SLIDE_HALF   = vec2(12.10,  3.10); // x in [-15.90, +8.30], y in [-5.16, +1.04]
const float SLIDE_RAD    = 0.56;               // Smooth precision CNC-ground rounded glass corners
const float SLIDE_CHAMF  = 0.17;               // 0.85mm 45-deg diamond-polished chamfer bevel

// Etched silver diagnostic reticle window inset cleanly inside glass chamfer margin (generous breathing rim!)
const float X_GRID_MIN   = -14.80;
const float X_GRID_MAX   =   7.22;
const float Y_GRID_MIN   =  -4.60;
const float Y_GRID_MAX   =   0.50;

// Continuous right-to-left dual telemetry parameters (EXACT 3.0 beat periods per 240f -> 0.75 beat/strip frame!)
const float X_TRACE_MIN  = -14.70;
const float X_TRACE_MAX  =   6.18; // Stops cleanly left of inset right-margin 1.0mV calibration graduation bay
const float X_READOUT    =   3.94; // Anchored brushed-platinum dual-rail optical sensor readout gate
const float BEAT_PERIOD  =   4.56; // Calm diagnostic macro spacing (~66 BPM visual rhythm)
const float BEAT_X0      =  -0.125;// Places f120 tall R-spike just left of X_READOUT (b=0.391) with crisp expanding cobalt arrival rings!
const float Y_BASE_ECG   =  -1.98; // Upper channel: Royal-Cobalt Lead-II PQRST (R-apex ~ -0.02, 0.52u clear of Y_GRID_MAX!)
const float Y_BASE_SPO2  =  -4.20; // Lower channel: Botanical-Emerald arterial SpO2 (systolic ~ -2.74, crisp separation!)

// Fixed world-space polyline sampling steps (ZERO p.x-dependent apex scalloping at 1:1 4K!)
const float ECG_WORLD_STEP  = 0.020;
const float SOFT_WORLD_STEP = 0.042;

// Color-preserving luminous daylight shoulder (p98Luma ~ 244-247, ymax <= 249.6/255 -> clip252 == 0.000%, CAMBI == 0.00)
vec3 daylightShoulder(vec3 linCol, vec2 px) {
  vec3 srgb = sqrt(max(linCol, vec3(0.0)));
  float peak = max(srgb.r, max(srgb.g, srgb.b));
  if (peak > 0.948) {
    float compressed = 0.948 + 0.030 * tanh((peak - 0.948) / 0.09);
    srgb *= compressed / peak;
  }
  float n1 = hash12(px + vec2(19.7, 53.3));
  float n2 = hash12(px + vec2(83.1, 29.4));
  float dither = (n1 - n2) * (1.20 / 255.0);
  return clamp(srgb + vec3(dither), vec3(0.0), vec3(0.979));
}

// Exact 2D rounded-box SDF for borosilicate glass diagnostic plate
float sdGlassPlate(vec2 p) {
  vec2 q = abs(p - SLIDE_CENTER) - (SLIDE_HALF - vec2(SLIDE_RAD));
  return length(max(q, vec2(0.0))) + min(max(q.x, q.y), 0.0) - SLIDE_RAD;
}

// Exact analytical outward unit normal of 2D rounded-box SDF (zero finite-difference corner seams!)
vec2 gradGlassPlate(vec2 p) {
  vec2 d = p - SLIDE_CENTER;
  vec2 s = vec2(d.x >= 0.0 ? 1.0 : -1.0, d.y >= 0.0 ? 1.0 : -1.0);
  vec2 q = abs(d) - (SLIDE_HALF - vec2(SLIDE_RAD));
  if (q.x > 0.0 || q.y > 0.0) {
    vec2 m = max(q, vec2(0.0));
    float len = max(length(m), 1e-6);
    return (m / len) * s;
  }
  return (q.x > q.y) ? vec2(s.x, 0.0) : vec2(0.0, s.y);
}

// Physiologically authentic Lead-II PQRST sinus rhythm waveform scrolling continuously right-to-left
float ecgLeadII(float xScroll, float respGain, float respBase) {
  float b = fract((xScroll - BEAT_X0) / BEAT_PERIOD);

  // P wave: smooth upright atrial depolarization
  float dp = (b - 0.155) / 0.042;
  float pW = 0.29 * exp(-dp * dp);

  // QRS complex (gated to ventricular window for SwiftShader CPU speed!)
  float qrs = 0.0;
  if (b > 0.25 && b < 0.47) {
    float dq = (b - 0.314) / 0.0110;
    float drRaw = b - 0.355;
    float dr = drRaw / (drRaw < 0.0 ? 0.0156 : 0.0130);
    float ds = (b - 0.394) / 0.0145;
    qrs = -0.22 * exp(-dq * dq) + 1.88 * exp(-dr * dr) - 0.46 * exp(-ds * ds);
  }

  // Asymmetric physiological T wave + delicate U wave
  float dtRaw = b - 0.655;
  float dt = dtRaw / (dtRaw < 0.0 ? 0.084 : 0.058);
  float tW = 0.55 * exp(-dt * dt);

  float du = (b - 0.805) / 0.046;
  float uW = 0.042 * exp(-du * du);

  float st = 0.024 * smoothstep(0.42, 0.50, b) * (1.0 - smoothstep(0.56, 0.65, b));

  return Y_BASE_ECG + respBase + (pW + qrs + st + tW + uW) * respGain;
}

// Physiologically authentic arterial SpO2 photoplethysmograph wave (equal visual authority, clear dicrotic notch!)
float spo2Pleth(float xScroll, float resp) {
  float bs = fract((xScroll - BEAT_X0) / BEAT_PERIOD - 0.25);

  // Steep systolic upstroke + full rounded arterial peak
  float dsRaw = bs - 0.24;
  float ds = dsRaw / (dsRaw < 0.0 ? 0.068 : 0.140);
  float sys = 1.40 * exp(-ds * ds);

  // Distinct physiological dicrotic notch + crisp diastolic rebound crest
  float dn = (bs - 0.428) / 0.044;
  float dd = (bs - 0.555) / 0.118;
  float notch = -0.24 * exp(-dn * dn) + 0.54 * exp(-dd * dd);

  return Y_BASE_SPO2 + (sys + notch) * resp;
}

// Fixed world-space Euclidean polyline distance to Hero Royal-Cobalt ECG -> returns vec3(minDist, closestX, signedDy)
vec3 ecgPolyDist(vec2 p, float ph, float scrollShift) {
  float respGain = 1.0 + 0.036 * sin(ph + p.x * 0.23);
  float respBase = 0.024 * cos(ph - p.x * 0.18);
  float bCenter  = fract((p.x + scrollShift - BEAT_X0) / BEAT_PERIOD);
  int halfSpan   = (bCenter > 0.23 && bCenter < 0.48) ? 6 : 3;
  float baseX    = floor(p.x / ECG_WORLD_STEP + 0.5) * ECG_WORLD_STEP;

  float minD = 1e6;
  float bestX = p.x;
  float bestDy = 0.0;
  float x0 = baseX - float(halfSpan) * ECG_WORLD_STEP;
  vec2 prevPt = vec2(x0, ecgLeadII(x0 + scrollShift, respGain, respBase));
  for (int i = -5; i <= 6; i++) {
    if (i < -halfSpan + 1 || i > halfSpan) continue;
    float xi = baseX + float(i) * ECG_WORLD_STEP;
    vec2 curPt = vec2(xi, ecgLeadII(xi + scrollShift, respGain, respBase));
    vec2 pa = p - prevPt;
    vec2 ba = curPt - prevPt;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-7), 0.0, 1.0);
    vec2 diff = pa - ba * h;
    float d = length(diff);
    if (d < minD) {
      minD = d;
      bestX = mix(prevPt.x, curPt.x, h);
      bestDy = diff.y;
    }
    prevPt = curPt;
  }
  return vec3(minD, bestX, bestDy);
}

// Fast soft shadow Euclidean distance for ECG under-glass refractive shadow
vec2 ecgShadowDist(vec2 p, float ph, float scrollShift) {
  float respGain = 1.0 + 0.036 * sin(ph + p.x * 0.23);
  float respBase = 0.024 * cos(ph - p.x * 0.18);
  float baseX    = floor(p.x / SOFT_WORLD_STEP + 0.5) * SOFT_WORLD_STEP;

  float minD = 1e6;
  float bestX = p.x;
  float x0 = baseX - 3.0 * SOFT_WORLD_STEP;
  vec2 prevPt = vec2(x0, ecgLeadII(x0 + scrollShift, respGain, respBase));
  for (int i = -2; i <= 3; i++) {
    float xi = baseX + float(i) * SOFT_WORLD_STEP;
    vec2 curPt = vec2(xi, ecgLeadII(xi + scrollShift, respGain, respBase));
    vec2 pa = p - prevPt;
    vec2 ba = curPt - prevPt;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-7), 0.0, 1.0);
    float d = length(pa - ba * h);
    if (d < minD) {
      minD = d;
      bestX = mix(prevPt.x, curPt.x, h);
    }
    prevPt = curPt;
  }
  return vec2(minD, bestX);
}

// Fixed world-space Euclidean distance for Hero Botanical-Emerald SpO2 -> returns vec3(minDist, closestX, signedDy)
vec3 spo2PolyDist(vec2 p, float ph, float scrollShift, bool fastShadow) {
  float resp  = 1.0 + 0.034 * cos(ph + p.x * 0.21);
  float stepW = fastShadow ? SOFT_WORLD_STEP : 0.030;
  int hSpan   = fastShadow ? 3 : 4;
  float baseX = floor(p.x / stepW + 0.5) * stepW;

  float minD = 1e6;
  float bestX = p.x;
  float bestDy = 0.0;
  float x0 = baseX - float(hSpan) * stepW;
  vec2 prevPt = vec2(x0, spo2Pleth(x0 + scrollShift, resp));
  for (int i = -3; i <= 4; i++) {
    if (i < -hSpan + 1 || i > hSpan) continue;
    float xi = baseX + float(i) * stepW;
    vec2 curPt = vec2(xi, spo2Pleth(xi + scrollShift, resp));
    vec2 pa = p - prevPt;
    vec2 ba = curPt - prevPt;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-7), 0.0, 1.0);
    vec2 diff = pa - ba * h;
    float d = length(diff);
    if (d < minD) {
      minD = d;
      bestX = mix(prevPt.x, curPt.x, h);
      bestDy = diff.y;
    }
    prevPt = curPt;
  }
  return vec3(minD, bestX, bestDy);
}

// Closed-form O(1) analytical optical DOF stroke coverage (razor-sharp in focus -> energy-conserving bokeh out of focus!)
float dofLineCov(float d, float halfW, float pxStep, float blurW) {
  float aa = max(pxStep * 0.72, 1e-4);
  float baseW = max(halfW, aa);
  float sharp = 1.0 - smoothstep(max(halfW - aa, 0.0), halfW + aa, d);
  if (blurW < 0.0015) return sharp;
  float sigma = sqrt(baseW * baseW + blurW * blurW);
  float bokeh = exp(-0.5 * (d * d) / max(sigma * sigma, 1e-7)) * (baseW / sigma);
  float blend = smoothstep(0.0015, 0.025, blurW);
  return mix(sharp, bokeh, blend);
}

// Evaluate sterile bright clinical alabaster light-table surface + elevated borosilicate glass plate drop shadow (z = 0.0)
vec3 shadeAlabasterTable(vec2 pTbl, vec2 uv, float pxTbl, float cocTbl, vec3 Ldir) {
  // Sculpted L11_EDITORIAL_DAYLIGHT backlit alabaster studio softbox pool:
  // Radiant diagonal studio softbox key centered near the elevated glass slide (uv ~ 0.56, 0.48) sloping smoothly
  // into cool sterile architectural alabaster fill toward far upper-left corner (uv = 0.04, 0.94 -> sRGB ~224) ->
  // guarantees WCAG(#1E1A17) >= 13.5:1 AND rich editorial variance qCenterStd ~ 4.5-5.5 (zero flat void, 0% clip!)
  vec2 keyUv = (uv - vec2(0.56, 0.48)) * vec2(1.18, 1.38);
  float keyPool = exp(-dot(keyUv, keyUv) * 1.15);
  vec2 fillUv = (uv - vec2(0.86, 0.28)) * vec2(1.30, 1.55);
  float fillPool = exp(-dot(fillUv, fillUv) * 0.85);
  float ulCoord = clamp((1.0 - uv.x) * 0.62 + uv.y * 0.62 - 0.16, 0.0, 1.0);
  float studioLight = clamp(0.784 + 0.220 * keyPool + 0.062 * fillPool - 0.092 * ulCoord * ulCoord, 0.742, 1.015);

  // Sterile cool-alabaster frosted laboratory light-table surface (#F9FBFE key -> #DCE7F2 cool studio fill)
  vec3 alabasterTint = mix(vec3(0.912, 0.946, 0.986), vec3(0.984, 0.992, 1.000), clamp(keyPool * 0.88 + fillPool * 0.25, 0.0, 1.0));
  vec3 col = alabasterTint * studioLight;

  // Nyquist-clamped satin matte alabaster micro-grain (~0.70% tactile mineral tooth, zero salt-dust!)
  float nyqT = clamp(0.016 / max(pxTbl, 0.002), 0.18, 1.0);
  float gFine = (vnoise(pTbl * 32.0 + vec2(9.1, 21.7)) - 0.5) * nyqT;
  float gMed  = (vnoise(pTbl * 8.5  + vec2(4.3, 17.2)) - 0.5);
  col *= (1.0 + (gFine * 0.012 + gMed * 0.008) * (1.0 - 0.50 * cocTbl));

  // Physical directional drop shadow of elevated 4.5mm borosilicate glass slide cast onto z = 0.0 alabaster table!
  vec2 shOffPlateBot = -(Ldir.xy / Ldir.z) * (Z_SLIDE_BOT * 0.85); // Crisp tight hover drop shadow
  vec2 shOffPlateTop = -(Ldir.xy / Ldir.z) * (Z_SLIDE_TOP * 0.68);
  float dShBot = sdGlassPlate(pTbl - shOffPlateBot);
  float dShTop = sdGlassPlate(pTbl - shOffPlateTop);
  float dShUnion = min(dShBot, dShTop);

  // Soft crisp studio umbra directly under hovering glass plate + feathered directional penumbra lower-right
  float underPlateShadow = 1.0 - smoothstep(-0.28, 0.64 + cocTbl * 0.35, dShUnion);
  // Crisp concentrated rim shadow cast by the 4.5mm beveled glass wall thickness (classic bright-field optical cue!)
  float rimBand = exp(-pow((dShTop + 0.05) / (0.14 + cocTbl * 0.12), 2.0)) * 0.78
                + exp(-pow((dShBot + 0.03) / (0.10 + cocTbl * 0.10), 2.0)) * 0.60;
  // Subtle focused pale-ice caustic fringe immediately inside the sunlit shadow border (real glass refraction!)
  float causticRim = exp(-pow((dShTop + 0.34) / 0.20, 2.0)) * smoothstep(-0.90, -0.08, dShTop);

  vec3 glassShCol = vec3(0.718, 0.778, 0.844); // Cool architectural laboratory shadow (zero muddy brown!)
  col = mix(col, col * glassShCol, clamp(underPlateShadow * 0.26 + rimBand * 0.42, 0.0, 0.58));
  col += vec3(0.024, 0.052, 0.068) * causticRim * (1.0 - 0.45 * cocTbl);

  return col;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = px / uRes;
  vec2 ndc = (uv - 0.5) * 2.0;
  float aspect = uRes.x / uRes.y;

  // =========================================================================
  // 1) STEEP 3D OBLIQUE MACRO CAMERA (yaw ~ -24 deg, pitch ~ 42 deg, focalLen 2.15)
  //    Sweeps the elevated chamfered borosilicate diagnostic slide diagonally from
  //    lower-left across mid-right while keeping upper-left copy-space spotless!
  // =========================================================================
  vec3 target = vec3(-0.78, 0.18, 0.65);
  vec3 ro     = vec3(-5.37, -10.14, 10.82); // yaw = -24.0 deg, pitch = 42.0 deg below horizontal

  vec3 camFwd   = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 0.0, 1.0)));
  vec3 camUp    = cross(camRight, camFwd);
  float focalLen = 2.15;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  // Exact ray intersections with horizontal planes (z=0 light-table, z=Z_SLIDE_BOT, z=Z_SLIDE_TOP)
  float invRdZ = 1.0 / min(rd.z, -0.08);
  float tTable = (0.0         - ro.z) * invRdZ;
  float tBot   = (Z_SLIDE_BOT - ro.z) * invRdZ;
  float tTop   = (Z_SLIDE_TOP - ro.z) * invRdZ;

  vec2 pTable = ro.xy + rd.xy * tTable;
  vec2 pBot   = ro.xy + rd.xy * tBot;
  vec2 pTop   = ro.xy + rd.xy * tTop;

  // Uniform-flow screen-space pixel derivatives (NEVER call fwidth() inside branches!)
  float pxTable = max(length(fwidth(pTable)) * 0.7071, 0.0030);
  float pxTop   = max(length(fwidth(pTop))   * 0.7071, 0.0030);

  // =========================================================================
  // 2) SCHEIMPFLUG TILT-SHIFT SHALLOW OPTICAL DOF
  //    Keeps central diagonal beats, optical readout gate & front/right bevels razor-sharp at 1:1 4K,
  //    while smoothly rolling far upper-right corner & extreme bottom-left edge into silky studio bokeh!
  // =========================================================================
  float focusDistTop = abs((pTop.y + 1.85) - (pTop.x - 1.50) * 0.05) + max(abs(pTop.x - 1.20) - 7.80, 0.0) * 0.45;
  float cocTop       = smoothstep(2.40, 8.20, focusDistTop);
  float focusDistTbl = abs((pTable.y + 1.40) - (pTable.x - 1.00) * 0.05) + max(abs(pTable.x - 0.80) - 8.20, 0.0) * 0.42;
  float cocTable     = smoothstep(2.60, 8.80, focusDistTbl);

  // L11_EDITORIAL_DAYLIGHT directional laboratory softbox vector (upper-left key, ZERO L6 gobo!)
  vec3 Ldir = normalize(vec3(-0.32, 0.35, 0.880));

  // Continuous right-to-left scrolling shift: EXACT 3.0 beat periods per 240 frames (0.75 beat/strip frame, SSIM==1.0!)
  float tLoop = uPhase / TAU;
  float scrollShift = 3.0 * BEAT_PERIOD * tLoop;

  // Evaluate signed distances to the elevated borosilicate glass plate on top & bottom planes
  float dTop = sdGlassPlate(pTop);
  float dBot = sdGlassPlate(pBot);

  // =========================================================================
  // 3) PRECOMPUTE GLASS TOP BEVEL, SNELL REFRACTION & WATERTIGHT FRONT/CORNER WALL GEOMETRY
  //    Single-dispatch shadeAlabasterTable() EXACTLY ONCE per pixel (zero LLVM spill, ~2x SwiftShader speed!)
  // =========================================================================
  float topMask = 1.0 - smoothstep(-pxTop * 0.95, pxTop * 0.95, dTop);
  float wallMask = 0.0;
  vec3  pWall3 = vec3(0.0);
  vec3  nWall  = vec3(0.0, -1.0, 0.0);
  float zNormW = 0.0;

  vec2  gTop = vec2(0.0, 1.0);
  float bevelT = 0.0;
  float bevelCurve = 0.0;
  vec3  nTop = vec3(0.0, 0.0, 1.0);
  float dtGlass = SLIDE_THICK;
  float dBotRefr = -1.0;

  vec2 pTblEff = pTable;

  if (topMask > 0.001) {
    gTop = gradGlassPlate(pTop);
    bevelT = smoothstep(-SLIDE_CHAMF, -pxTop * 0.4, dTop);
    bevelCurve = bevelT * bevelT * (3.0 - 2.0 * bevelT);
    nTop = normalize(mix(vec3(0.0, 0.0, 1.0), normalize(vec3(gTop, 1.0)), bevelCurve));

    // Exact Snell refraction through top glass surface -> bottom plane z = Z_SLIDE_BOT -> alabaster z = 0.0
    vec3 rdRefr = refract(rd, nTop, 1.0 / SLIDE_IOR);
    dtGlass = -SLIDE_THICK / min(rdRefr.z, -0.10);
    vec2 pBotRefr = pTop + rdRefr.xy * dtGlass;
    dBotRefr = sdGlassPlate(pBotRefr);

    vec3 rdAir = refract(rdRefr, vec3(0.0, 0.0, -1.0), SLIDE_IOR);
    if (dot(rdAir, rdAir) < 0.01) rdAir = rd;
    float dtAir = -Z_SLIDE_BOT / min(rdAir.z, -0.10);
    vec2 pTblRefr = pBotRefr + rdAir.xy * dtAir;
    if (topMask > 0.5) pTblEff = pTblRefr;
  }

  // Watertight analytical front & front-right corner 4.5mm vertical glass wall intersection!
  // Scans [tTop, tBot] cleanly even for grazing rays around the rounded front-right glass corner (ZERO lip/gap!).
  if (dTop > -pxTop * 1.5 && min(dTop, dBot) < 0.45) {
    float minD = 1e6;
    float tBest = tTop;
    float tPrev = tTop;
    float fPrev = dTop;
    bool crossed = false;
    float tLo = tTop;
    float tHi = tBot;
    float fLo = dTop;
    float fHi = dBot;

    for (int s = 1; s <= 6; s++) {
      float frac = float(s) / 6.0;
      float tCur = mix(tTop, tBot, frac);
      float fCur = sdGlassPlate(ro.xy + rd.xy * tCur);
      if (fCur < minD) { minD = fCur; tBest = tCur; }
      if (!crossed && fPrev > 0.0 && fCur <= 0.0) {
        crossed = true;
        tLo = tPrev; fLo = fPrev;
        tHi = tCur;  fHi = fCur;
      }
      tPrev = tCur;
      fPrev = fCur;
    }

    if (crossed) {
      // Exact monotonic bisection (4 steps) + final exact linear root interpolation (ZERO FP endpoint jitter!)
      for (int k = 0; k < 4; k++) {
        float tMid = 0.5 * (tLo + tHi);
        float fMid = sdGlassPlate(ro.xy + rd.xy * tMid);
        if (fMid > 0.0) { tLo = tMid; fLo = fMid; }
        else            { tHi = tMid; fHi = fMid; }
      }
      float denom = max(fLo - fHi, 1e-6);
      float tWall = clamp(tLo + fLo * (tHi - tLo) / denom, tLo, tHi);
      pWall3 = ro + rd * tWall;
      zNormW = clamp((pWall3.z - Z_SLIDE_BOT) / SLIDE_THICK, 0.0, 1.0);
      wallMask = (1.0 - smoothstep(-pxTop * 0.9, pxTop * 0.9, minD))
               * smoothstep(-pxTop * 0.95, pxTop * 0.95, dTop);
    } else if (minD < pxTop * 1.1) {
      // Grazing silhouette pixel right on rounded front-right corner
      pWall3 = ro + rd * tBest;
      zNormW = clamp((pWall3.z - Z_SLIDE_BOT) / SLIDE_THICK, 0.0, 1.0);
      wallMask = (1.0 - smoothstep(-pxTop * 0.9, pxTop * 0.9, minD))
               * smoothstep(-pxTop * 0.95, pxTop * 0.95, dTop);
    }

    if (wallMask > 0.001) {
      vec2 gW = gradGlassPlate(pWall3.xy);
      float botChamf = 1.0 - smoothstep(0.0, 0.14, zNormW);
      float topChamf = smoothstep(0.86, 1.0, zNormW);
      nWall = normalize(vec3(gW, (topChamf - botChamf) * 0.55));
      // Bounded smooth optical refraction offset for clean alabaster sampling (ZERO grazing-ray noise aliasing!)
      if (topMask <= 0.5) {
        pTblEff = pTable - gW * (0.14 * (1.0 - zNormW) + 0.06);
      }
    }
  }

  // Single-dispatch alabaster light-table + elevated glass plate drop shadow
  vec3 tableSample = shadeAlabasterTable(pTblEff, uv, pxTable, cocTable, Ldir);
  vec3 col = tableSample;

  // =========================================================================
  // 4) COMPOSITE LAYER B: EXTERIOR 4.5MM FRONT & CORNER POLISHED BOROSILICATE GLASS WALL
  //    Razor-smooth silky pale-ice Borofloat optical slab with crisp dark negative-fill Fresnel rims!
  // =========================================================================
  if (wallMask > 0.001) {
    // Smooth optically polished pale-ice borosilicate slab body (zero noise/grain aliasing!)
    vec3 slabBase = mix(vec3(0.775, 0.895, 0.935), vec3(0.905, 0.962, 0.982), smoothstep(0.12, 0.84, zNormW));
    // Blend subtly with refracted alabaster table luminance so shadows & ambient light integrate seamlessly
    float tblLum = dot(tableSample, vec3(0.299, 0.587, 0.114));
    vec3 wallCol = slabBase * clamp(0.62 + 0.42 * tblLum, 0.58, 1.04);

    // Bright-field dark negative-fill Fresnel rims at bottom glass contact edge & upper chamfer inflection!
    float ndvW = clamp(dot(-rd, nWall), 0.0, 1.0);
    float fresW = 0.06 + 0.94 * pow(1.0 - ndvW, 3.2);
    float darkBotRim  = exp(-pow((zNormW - 0.07) / 0.072, 2.0)) * 0.64;
    float darkMidLine = exp(-pow((zNormW - 0.24) / 0.048, 2.0)) * 0.18; // Subtle internal optical reflection line
    float darkTopCrease = exp(-pow((zNormW - 0.95) / 0.055, 2.0)) * 0.48;
    vec3 negFillCol   = vec3(0.165, 0.265, 0.355); // Crisp architectural dark ice-slate bright-field rim!
    wallCol = mix(wallCol, negFillCol, clamp(darkBotRim + darkMidLine + darkTopCrease + fresW * 0.20, 0.0, 0.78));

    // Silky diamond-polished specular band gliding smoothly along the 4.5mm optical edge!
    float wallGlide = evalSpecularGlideBand(pWall3.xy * 0.046, vec2(0.84, -0.54), 1.0, 0.16, uPhase);
    float polishRib = exp(-pow((zNormW - 0.58) / 0.15, 2.0)) * 0.36
                    + exp(-pow((zNormW - 0.80) / 0.06, 2.0)) * 0.28;
    vec3 Hw = normalize(Ldir - rd);
    float specW = pow(max(dot(nWall, Hw), 0.0), 48.0) * 0.42;
    wallCol += vec3(0.92, 0.98, 1.00) * (polishRib * (0.28 + 0.42 * wallGlide) + specW * (0.45 + 0.55 * wallGlide));

    col = mix(col, wallCol, wallMask);
  }

  // =========================================================================
  // 5) COMPOSITE LAYER C: BOROSILICATE GLASS TOP SURFACE, 45-DEG CHAMFER BEVEL,
  //    INTERNAL REFRACTION EDGE, ETCHED SILVER RETICLE, DUAL LIVE TELEMETRY & SENSOR GATE
  // =========================================================================
  if (topMask > 0.001) {
    vec3 underCol = tableSample;

    // Ultra-clean crystal borosilicate optical transmission across flat glass center (keeps luminous bright white!)
    float pathLen = dtGlass * 0.65;
    vec3 glassCol = underCol * evalBeerLambert(pathLen, vec3(0.040, 0.013, 0.007));

    // =========================================================================
    // 5.0) TIGHTENED DUAL-DEPTH 4.5MM UNDER-GLASS TINTED REFRACTIVE MICRO-SHADOWS
    //      Parallax offset cut ~65% vs R1 to physically match the 4.5mm borosilicate glass slab thickness:
    //      BOTH cobalt ECG shadow & emerald SpO2 shadow sit tucked cleanly beneath their own waveforms,
    //      100% inside the glass slab footprint with zero cross-lane interference or bevel spillover!
    // =========================================================================
    float inSlabShadow = smoothstep(-SLIDE_CHAMF * 0.65, -SLIDE_CHAMF * 1.90, dTop);
    if (inSlabShadow > 0.002) {
      // Physical 4.5mm Snell-refracted lower-right shadow shift (+0.20 right, -0.44 down relative to top trace!)
      vec2 pShTrace = pTop + vec2(-0.20, 0.44);
      float shEdgeMask = smoothstep(X_TRACE_MIN - 0.06, X_TRACE_MIN + 0.20, pShTrace.x)
                       * (1.0 - smoothstep(X_TRACE_MAX - 0.24, X_TRACE_MAX + 0.06, pShTrace.x))
                       * inSlabShadow;

      // Channel 1: Royal-Cobalt ECG tinted refractive micro-shadow tucked cleanly under upper cobalt lane
      if (shEdgeMask > 0.002 && pShTrace.y > Y_BASE_ECG - 0.72 && pShTrace.y < Y_BASE_ECG + 2.22) {
        vec2 resShE = ecgShadowDist(pShTrace, uPhase, scrollShift);
        float penU  = 0.048 + cocTop * 0.062;
        float penS  = 0.125 + cocTop * 0.110;
        float shU   = exp(-0.5 * (resShE.x * resShE.x) / (penU * penU));
        float shP   = exp(-resShE.x / penS);
        float shAmt = clamp((shU * 0.70 + shP * 0.30) * shEdgeMask, 0.0, 1.0);
        vec3 cobaltShTint = vec3(0.46, 0.62, 0.92);
        glassCol = mix(glassCol, glassCol * cobaltShTint, shAmt * 0.50);
      }

      // Channel 2: Botanical-Emerald SpO2 tinted refractive micro-shadow tucked cleanly inside lower emerald lane!
      if (shEdgeMask > 0.002 && pShTrace.y > Y_BASE_SPO2 - 0.38 && pShTrace.y < Y_BASE_SPO2 + 1.78) {
        vec3 resShS = spo2PolyDist(pShTrace, uPhase, scrollShift, true);
        float penUS = 0.046 + cocTop * 0.060;
        float penSS = 0.120 + cocTop * 0.105;
        float shUS  = exp(-0.5 * (resShS.x * resShS.x) / (penUS * penUS));
        float shPS  = exp(-resShS.x / penSS);
        float shAmtS = clamp((shUS * 0.70 + shPS * 0.30) * shEdgeMask, 0.0, 1.0);
        vec3 emeraldShTint = vec3(0.38, 0.80, 0.66);
        glassCol = mix(glassCol, glassCol * emeraldShTint, shAmtS * 0.52);
      }

      // Matching subtle dual-rail optical readout gate micro-shadow tucked cleanly beneath the platinum rail
      float dGateSh = abs(pShTrace.x - X_READOUT);
      if (dGateSh < 0.38 && pShTrace.y > Y_GRID_MIN - 0.08 && pShTrace.y < Y_GRID_MAX + 0.08) {
        float gSh = exp(-0.5 * (dGateSh * dGateSh) / pow(0.065 + cocTop * 0.05, 2.0)) * inSlabShadow;
        glassCol = mix(glassCol, glassCol * vec3(0.72, 0.80, 0.88), gSh * 0.24);
      }
    }

    // RIGHT & BACK INTERNAL 4.5MM GLASS THICKNESS BAND (when refracted ray exits through internal side wall!)
    // Clearly displays the translucent pale-ice thickness & bright-field dark Fresnel rim along right & back edges!
    float intWallCov = smoothstep(-pxTop * 1.2, pxTop * 2.0, dBotRefr);
    if (intWallCov > 0.001) {
      float edgeDepth = clamp(dBotRefr / max(SLIDE_THICK * 0.85, 0.1), 0.0, 1.0);
      vec3 iceInt = underCol * evalBeerLambert(1.55 + 0.70 * edgeDepth, vec3(0.24, 0.072, 0.042));
      // Crisp bright-field dark negative-fill line right along the visible refracted bottom edge (dBotRefr ~ 0)
      float botRimLine = exp(-pow(dBotRefr / (0.042 + cocTop * 0.036), 2.0)) * 0.58;
      vec3 negFillInt  = vec3(0.18, 0.29, 0.39);
      vec3 intCol = mix(iceInt, negFillInt, botRimLine);
      intCol += vec3(0.036, 0.070, 0.088) * (1.0 - edgeDepth * 0.50);
      glassCol = mix(glassCol, intCol, intWallCov * 0.92);
    }

    // 45-DEG CHAMFER BEVEL SHADING (bright-field dark Fresnel inflection + diamond-polished specular rim!)
    if (bevelT > 0.001) {
      float ndvB = clamp(dot(-rd, nTop), 0.0, 1.0);
      float fresB = pow(1.0 - ndvB, 3.0);
      // Razor-crisp bright-field dark negative-fill inflection crease where flat top meets 45-deg chamfer
      float innerSeam = exp(-pow((dTop + SLIDE_CHAMF * 0.84) / (0.025 + pxTop * 1.1), 2.0));
      float outerRim  = exp(-pow((dTop + 0.016) / (0.022 + pxTop * 1.1), 2.0));
      vec3 bevelIce   = mix(glassCol * vec3(0.84, 0.94, 0.98), vec3(0.17, 0.28, 0.38), clamp(innerSeam * 0.52 + outerRim * 0.56 + fresB * 0.28, 0.0, 0.78));
      vec3 Hb = normalize(Ldir - rd);
      float specBevel = pow(max(dot(nTop, Hb), 0.0), 56.0);
      float bevelGlide = evalSpecularGlideBand(pTop * 0.048, vec2(0.82, -0.57), 1.0, 0.16, uPhase);
      bevelIce += vec3(0.95, 0.99, 1.00) * (specBevel * (0.55 + 0.45 * bevelGlide) + 0.18 * bevelGlide * bevelCurve);
      glassCol = mix(glassCol, bevelIce, bevelT);
    }

    // Cleaner, unmistakable architectural diagonal studio overhead softbox sheen across top glass (1x seamless loop!)
    float gPhase = (pTop.x * 0.044 - pTop.y * 0.036) - tLoop;
    float dMain  = abs(fract(gPhase + 0.5) - 0.5);
    float dSec   = abs(fract(gPhase + 0.33) - 0.5);
    // Broad crisp-shouldered studio softbox reflection ribbon + delicate companion diffuser edge strip
    float softBoxCore = 1.0 - smoothstep(0.065, 0.165, dMain);
    float softBoxGlow = exp(-(dMain * dMain) / 0.0220);
    float sheenMain   = clamp(softBoxCore * 0.72 + softBoxGlow * 0.55, 0.0, 1.12);
    float sheenSec    = (1.0 - smoothstep(0.016, 0.052, dSec)) * 0.42 + exp(-(dSec * dSec) / 0.0036) * 0.28;
    float sheenBand   = clamp(sheenMain + sheenSec, 0.0, 1.25);

    // =========================================================================
    // 5A) DELICATE BRUSHED-SILVER ENGRAVED MILLIMETER GLASS RETICLE & 1.0mV CALIBRATION TICKS
    //     Etched permanently into the borosilicate glass surface (stationary as waveforms scroll!)
    // =========================================================================
    float blurTop = cocTop * 0.056;
    float inGridX = smoothstep(X_GRID_MIN - 0.03, X_GRID_MIN + 0.03, pTop.x)
                  * (1.0 - smoothstep(X_GRID_MAX - 0.03, X_GRID_MAX + 0.03, pTop.x));
    float inGridY = smoothstep(Y_GRID_MIN - 0.03, Y_GRID_MIN + 0.03, pTop.y)
                  * (1.0 - smoothstep(Y_GRID_MAX - 0.03, Y_GRID_MAX + 0.03, pTop.y));
    float inGrid  = inGridX * inGridY;

    if (inGrid > 0.001) {
      // 1mm minor divisions (5 per 5mm major square) inside trace zone
      float inTraceZoneX = smoothstep(X_GRID_MIN - 0.02, X_GRID_MIN + 0.02, pTop.x)
                         * (1.0 - smoothstep(X_TRACE_MAX - 0.02, X_TRACE_MAX + 0.02, pTop.x));
      vec2 dMinor = abs(fract(pTop * 5.0 + 0.5) - 0.5) * 0.20;
      float covMinor = max(dofLineCov(dMinor.x, 0.0052, pxTop, blurTop), dofLineCov(dMinor.y, 0.0052, pxTop, blurTop)) * inTraceZoneX;

      // 5mm major etched diagnostic squares
      vec2 dMajor = abs(fract(pTop + 0.5) - 0.5);
      float covMajor = max(dofLineCov(dMajor.x, 0.0098, pxTop, blurTop), dofLineCov(dMajor.y, 0.0098, pxTop, blurTop)) * inTraceZoneX;

      // Precision '+' micro-registration crosshairs at every 5mm major intersection
      float arm = 0.095;
      float dCrH = max(dMajor.y, max(dMajor.x - arm, 0.0));
      float dCrV = max(dMajor.x, max(dMajor.y - arm, 0.0));
      float covCross = dofLineCov(min(dCrH, dCrV), 0.0135, pxTop, blurTop) * inTraceZoneX;

      // Etched 0mV reference baseline hairlines for ECG & SpO2 channels + subtle horizontal divider
      float covBase = max(
        dofLineCov(abs(pTop.y - Y_BASE_ECG),  0.0095, pxTop, blurTop) * 0.72,
        dofLineCov(abs(pTop.y - Y_BASE_SPO2), 0.0090, pxTop, blurTop) * 0.65
      ) * inTraceZoneX;
      float covDiv = dofLineCov(abs(pTop.y - (-2.60)), 0.0110, pxTop, blurTop) * 0.76 * inTraceZoneX;

      // Clean etched perimeter hairline framing the diagnostic reticle inside the glass bevel
      vec2 pPerim = abs(pTop - vec2(0.5 * (X_GRID_MIN + X_GRID_MAX), 0.5 * (Y_GRID_MIN + Y_GRID_MAX)))
                  - vec2(0.5 * (X_GRID_MAX - X_GRID_MIN), 0.5 * (Y_GRID_MAX - Y_GRID_MIN));
      float dFrame = abs(max(pPerim.x, pPerim.y));
      float covFrame = dofLineCov(dFrame, 0.0145, pxTop, blurTop);

      // Inset right-margin 1.0mV calibration graduation ruler + etched 1.0mV square pulse (generous breathing inset from bevel!)
      float covCal = 0.0;
      if (pTop.x > X_TRACE_MAX + 0.04 && pTop.x < X_GRID_MAX - 0.04) {
        float xAxis = X_TRACE_MAX + 0.16;
        float dAxis = abs(pTop.x - xAxis);
        float cAxis = dofLineCov(dAxis, 0.0135, pxTop, blurTop);

        // Fine 0.25mV & major 1.0mV horizontal calibration graduation ticks along ruler
        float yTick5 = abs(fract((pTop.y - Y_BASE_ECG) * 2.0 + 0.5) - 0.5) * 0.5;
        float yTick1 = abs(fract((pTop.y - Y_BASE_ECG) * 0.5 + 0.5) - 0.5) * 2.0;
        float dTkMin = max(yTick5, max(max(xAxis - pTop.x, pTop.x - (xAxis + 0.16)), 0.0));
        float dTkMaj = max(yTick1, max(max(xAxis - pTop.x, pTop.x - (xAxis + 0.28)), 0.0));
        float cTicks = max(dofLineCov(dTkMin, 0.0095, pxTop, blurTop) * 0.78, dofLineCov(dTkMaj, 0.0150, pxTop, blurTop));

        // Precision etched 1.0mV square reference calibration pulse cleanly inset away from inner glass bevel rim
        float calL = X_TRACE_MAX + 0.40;
        float calR = X_TRACE_MAX + 0.70;
        float calB = Y_BASE_ECG;
        float calT = Y_BASE_ECG + 1.56;
        float dC1 = sdSegGlow2D(pTop, vec2(calL - 0.10, calB), vec2(calL, calB));
        float dC2 = sdSegGlow2D(pTop, vec2(calL, calB),        vec2(calL, calT));
        float dC3 = sdSegGlow2D(pTop, vec2(calL, calT),        vec2(calR, calT));
        float dC4 = sdSegGlow2D(pTop, vec2(calR, calT),        vec2(calR, calB));
        float dC5 = sdSegGlow2D(pTop, vec2(calR, calB),        vec2(calR + 0.10, calB));
        float cPulse = dofLineCov(min(min(min(dC1, dC2), min(dC3, dC4)), dC5), 0.0170, pxTop, blurTop);

        covCal = max(max(cAxis, cTicks), cPulse);
      }

      // Brushed-silver engraved glass reticle shading (catches delicate metallic silver sheen as softbox glides!)
      vec3 silverBase  = vec3(0.545, 0.612, 0.688);
      vec3 silverDark  = vec3(0.320, 0.395, 0.480);
      vec3 silverGlint = vec3(0.925, 0.965, 0.995);
      vec3 etchFineCol = mix(silverBase, silverGlint, sheenBand * 0.38);
      vec3 etchBoldCol = mix(silverDark, silverGlint, sheenBand * 0.46);

      glassCol = mix(glassCol, etchFineCol, covMinor * 0.32 * inGrid);
      glassCol = mix(glassCol, etchFineCol, covMajor * 0.54 * inGrid);
      glassCol = mix(glassCol, etchBoldCol, covCross * 0.64 * inGrid);
      glassCol = mix(glassCol, etchBoldCol, max(covBase, covDiv) * 0.44 * inGrid);
      glassCol = mix(glassCol, etchBoldCol, covFrame * 0.56 * inGrid);
      glassCol = mix(glassCol, etchBoldCol, covCal   * 0.86 * inGrid);
    }

    // =========================================================================
    // 5B) ANCHORED BRUSHED-PLATINUM DUAL-HAIRLINE PRECISION OPTICAL SENSOR READOUT GATE (x = X_READOUT)
    //     Unmistakable at 1080p: frosted optical track + twin brushed-platinum rails + specular sheen +
    //     machined top & bottom index end-brackets (distinct from ordinary 1mm/5mm silver grid lines!)
    // =========================================================================
    if (pTop.y > Y_GRID_MIN - 0.18 && pTop.y < Y_GRID_MAX + 0.18) {
      float dxGate = pTop.x - X_READOUT;
      float dGate  = abs(dxGate);
      if (dGate < 0.44) {
        float inTrackY = smoothstep(Y_GRID_MIN - 0.02, Y_GRID_MIN + 0.02, pTop.y)
                       * (1.0 - smoothstep(Y_GRID_MAX - 0.02, Y_GRID_MAX + 0.02, pTop.y));

        // 1) Translucent frosted optical guide channel between the dual platinum rails
        float railHalf = 0.056;
        float covSlot  = (1.0 - smoothstep(railHalf - pxTop * 0.8, railHalf + pxTop * 0.8, dGate)) * inTrackY;
        // 2) Twin crisp brushed-platinum precision rail hairlines at X_READOUT +/- 0.056
        float dTwinRail = abs(dGate - railHalf);
        float covRails  = dofLineCov(dTwinRail, 0.0145, pxTop, blurTop) * inTrackY;
        // 3) Fine micro-vernier scale ticks outside the dual rails every 0.50 units (zero clash with waves!)
        float yVern = abs(fract((pTop.y - Y_BASE_ECG) * 2.0 + 0.5) - 0.5) * 0.5;
        float dVern = max(yVern, max(max(railHalf + 0.01 - dGate, dGate - (railHalf + 0.085)), 0.0));
        float covVern = dofLineCov(dVern, 0.0085, pxTop, blurTop) * inTrackY * 0.72;

        // 4) Machined brushed-platinum top & bottom index end-brackets clamped flush onto reticle border
        float dTopBar  = max(abs(pTop.y - (Y_GRID_MAX + 0.035)), max(dGate - 0.24, 0.0));
        float dBotBar  = max(abs(pTop.y - (Y_GRID_MIN - 0.035)), max(dGate - 0.24, 0.0));
        float dTopWing = max(abs(dGate - 0.24), max(max((Y_GRID_MAX - 0.095) - pTop.y, pTop.y - (Y_GRID_MAX + 0.055)), 0.0));
        float dBotWing = max(abs(dGate - 0.24), max(max((Y_GRID_MIN - 0.055) - pTop.y, pTop.y - (Y_GRID_MIN + 0.095)), 0.0));
        float dBracket = min(min(dTopBar, dBotBar), min(dTopWing, dBotWing));
        float covBracket = dofLineCov(dBracket, 0.0235, pxTop, blurTop);

        // Brushed-platinum metallic sheen modulated by overhead gliding studio softbox + subtle directional brush
        float brushPat = 0.5 + 0.5 * sin(pTop.y * 28.0);
        float metalSheen = clamp(0.28 + 0.58 * sheenBand + 0.14 * brushPat, 0.0, 1.0);
        vec3 platDark   = vec3(0.145, 0.215, 0.295); // Rich brushed dark-platinum anodized steel
        vec3 platMid    = vec3(0.420, 0.505, 0.595); // Machined satin platinum body
        vec3 platBright = vec3(0.935, 0.972, 1.000); // Razor metallic specular highlight
        vec3 railCol    = mix(mix(platDark, platMid, 0.45), platBright, metalSheen * 0.62);
        // Subtle bevel highlight on left edge of each platinum rail facing upper-left studio softbox
        float leftSpec  = smoothstep(0.015, -0.015, dxGate - railHalf) * 0.5 + smoothstep(0.015, -0.015, dxGate + railHalf) * 0.5;
        vec3 brackCol   = mix(platDark, platBright, clamp(metalSheen * 0.55 + leftSpec * 0.25, 0.0, 0.88));

        // Composite translucent optical slot, subtle soft glow, twin platinum rails & end-brackets
        float gateHalo = exp(-dGate / (0.115 + blurTop)) * 0.11 * inTrackY;
        glassCol = mix(glassCol, vec3(0.76, 0.85, 0.93), clamp(covSlot * (0.28 + 0.18 * sheenBand) + gateHalo, 0.0, 0.45));
        glassCol = mix(glassCol, railCol,  clamp(covRails * 0.92 + covVern * 0.68, 0.0, 0.95));
        glassCol = mix(glassCol, brackCol, clamp(covBracket * 0.94, 0.0, 0.96));
      }
    }

    // Track opaque trace mask so top glass specular never washes out royal-cobalt or botanical-emerald saturation!
    float traceInkMask = 0.0;
    float traceEdge = smoothstep(X_TRACE_MIN - 0.04, X_TRACE_MIN + 0.22, pTop.x)
                    * (1.0 - smoothstep(X_TRACE_MAX - 0.26, X_TRACE_MAX + 0.04, pTop.x));
    // Subtle luminous freshness pulse right around the optical sensor readout gate
    float gateProx = exp(-pow((pTop.x - X_READOUT) / 0.90, 2.0));

    // =========================================================================
    // 5C) HERO CHANNEL 2: BOTANICAL-EMERALD ARTERIAL SpO2 PHOTOPLETHYSMOGRAPH (#08946E)
    //     Equal visual authority to ECG, crisp dicrotic notch + Beer-Lambert core + capillary specular ridge!
    // =========================================================================
    if (traceEdge > 0.002 && pTop.y > Y_BASE_SPO2 - 0.48 && pTop.y < Y_BASE_SPO2 + 1.90) {
      vec3 resS   = spo2PolyDist(pTop, uPhase, scrollShift, false);
      float blurS = cocTop * 0.044;
      float geomS = dofLineCov(resS.x, 0.0385, pxTop, blurS);
      float coreS = dofLineCov(resS.x, 0.0165, pxTop, blurS * 0.72);
      // Glossy capillary specular ridge slightly offset toward upper-left key light (+y direction)
      float ridgeS = exp(-pow((resS.z - 0.014) / (0.0110 + blurS * 0.45), 2.0)) * geomS;
      float haloS  = exp(-resS.x / (0.105 + blurS * 1.4)) * (0.12 + 0.18 * gateProx) * traceEdge;

      // Pure Beer-Lambert botanical-emerald optical absorption (absorbs Red strongly, B moderately -> pure emerald!)
      vec3 emTrans = evalBeerLambert(geomS * 2.15, vec3(4.65, 0.42, 1.42));
      vec3 emBody  = vec3(0.002, 0.268, 0.140); // Deep rich botanical-emerald (#08946E linear!)
      vec3 emLume  = vec3(0.032, 0.545, 0.345); // Luminous emerald capillary centerline
      vec3 colS    = mix(glassCol * emTrans, emBody, 0.68);
      colS         = mix(colS, emLume, coreS * (0.50 + 0.28 * gateProx));
      colS        += vec3(0.45, 0.90, 0.74) * ridgeS * (0.38 + 0.24 * sheenBand);

      float alphaS = geomS * traceEdge;
      glassCol = mix(glassCol, vec3(0.04, 0.64, 0.44), clamp(haloS, 0.0, 0.28));
      glassCol = mix(glassCol, colS, clamp(alphaS, 0.0, 0.99));
      traceInkMask = max(traceInkMask, alphaS);
    }

    // =========================================================================
    // 5D) HERO CHANNEL 1: ROYAL-COBALT SAPPHIRE LEAD-II PQRST ECG WAVEFORM (#0A4BC8)
    //     ZERO red/crimson! Beer-Lambert sapphire core + glossy specular capillary ridge!
    // =========================================================================
    if (traceEdge > 0.002 && pTop.y > Y_BASE_ECG - 0.90 && pTop.y < Y_BASE_ECG + 2.40) {
      vec3 resE   = ecgPolyDist(pTop, uPhase, scrollShift);
      float blurE = cocTop * 0.040;
      float geomE = dofLineCov(resE.x, 0.0410, pxTop, blurE);
      float coreE = dofLineCov(resE.x, 0.0175, pxTop, blurE * 0.70);
      // Glossy capillary specular catchlight along upper ridge of optical sapphire channel
      float ridgeE = exp(-pow((resE.z - 0.015) / (0.0115 + blurE * 0.45), 2.0)) * geomE;
      float haloE  = exp(-resE.x / (0.112 + blurE * 1.4)) * (0.13 + 0.20 * gateProx) * traceEdge;

      // Pure Beer-Lambert clinical royal-cobalt absorption (absorbs R > G >> B -> pure deep sapphire, zero mud!)
      vec3 cobTrans = evalBeerLambert(geomE * 2.25, vec3(4.85, 2.05, 0.26));
      vec3 cobBody  = vec3(0.003, 0.064, 0.565); // Deep rich clinical royal-cobalt (#0A4BC8 linear!)
      vec3 cobLume  = vec3(0.044, 0.255, 0.925); // Luminous sapphire optical centerline
      vec3 colE     = mix(glassCol * cobTrans, cobBody, 0.70);
      colE          = mix(colE, cobLume, coreE * (0.50 + 0.30 * gateProx));
      colE         += vec3(0.56, 0.78, 1.00) * ridgeE * (0.42 + 0.26 * sheenBand);

      float alphaE = geomE * traceEdge;
      glassCol = mix(glassCol, vec3(0.07, 0.34, 0.92), clamp(haloE, 0.0, 0.32));
      glassCol = mix(glassCol, colE, clamp(alphaE, 0.0, 0.992));
      traceInkMask = max(traceInkMask, alphaE);
    }

    // =========================================================================
    // 5E) LIVE RIDING COBALT & EMERALD OPTICAL SENSOR BEADS + CONCENTRIC ARRIVAL RINGS
    //     Pinned pixel-exact at X_READOUT on passing ECG & SpO2 waves; expands rings on peak crossing!
    // =========================================================================
    if (abs(pTop.x - X_READOUT) < 1.95) {
      float gateRespG = 1.0 + 0.036 * sin(uPhase + X_READOUT * 0.23);
      float gateRespB = 0.024 * cos(uPhase - X_READOUT * 0.18);
      float gateSpo2R = 1.0 + 0.034 * cos(uPhase + X_READOUT * 0.21);
      vec2 beadEcgPos  = vec2(X_READOUT, ecgLeadII(X_READOUT + scrollShift, gateRespG, gateRespB));
      vec2 beadSpo2Pos = vec2(X_READOUT, spo2Pleth(X_READOUT + scrollShift, gateSpo2R));

      // Beat phase currently crossing the readout gate (exact 3.0 cycles/loop -> SSIM == 1.0!)
      float bGateE = fract((X_READOUT + scrollShift - BEAT_X0) / BEAT_PERIOD);
      float bGateS = fract((X_READOUT + scrollShift - BEAT_X0) / BEAT_PERIOD - 0.25);

      // Cobalt ECG optical sensor bead + crisp concentric diagnostic arrival rings on R-spike crossing (b ~ 0.355)
      float dBeadE = length(pTop - beadEcgPos);
      float bBlur  = cocTop * 0.040;
      if (dBeadE < 1.65) {
        float dtE = fract(bGateE - 0.335);
        float ringEnvE = smoothstep(0.0, 0.020, dtE) * (1.0 - smoothstep(0.06, 0.38, dtE));
        if (ringEnvE > 0.002) {
          float r1 = 0.16 + dtE * 2.80;
          float r2 = 0.08 + dtE * 1.55;
          float ring1 = dofLineCov(abs(dBeadE - r1), 0.020, pxTop, bBlur) * ringEnvE * 0.86;
          float ring2 = dofLineCov(abs(dBeadE - r2), 0.014, pxTop, bBlur) * ringEnvE * 0.56;
          glassCol = mix(glassCol, vec3(0.04, 0.30, 0.92), clamp(ring1 + ring2, 0.0, 0.88));
        }

        float ePulse = 1.0 + 0.32 * exp(-pow(min(dtE, 1.0 - dtE) / 0.060, 2.0));
        float haloBE = exp(-dBeadE / (0.29 * ePulse + bBlur * 1.4)) * 0.38;
        float bodyBE = exp(-pow(dBeadE / (0.128 * ePulse + bBlur), 2.0)) * 0.95;
        float coreBE = exp(-pow(dBeadE / (0.056 + bBlur * 0.5), 2.0)) * 0.97;
        glassCol = mix(glassCol, vec3(0.06, 0.36, 0.95), clamp(haloBE, 0.0, 0.48));
        glassCol = mix(glassCol, vec3(0.010, 0.13, 0.74), clamp(bodyBE, 0.0, 0.97));
        glassCol = mix(glassCol, vec3(0.92, 0.97, 1.00), clamp(coreBE, 0.0, 0.97));
        traceInkMask = max(traceInkMask, bodyBE);
      }

      // Botanical-Emerald SpO2 optical sensor bead + crisp concentric diagnostic arrival rings on systolic peak (bs ~ 0.24)
      float dBeadS = length(pTop - beadSpo2Pos);
      if (dBeadS < 1.55) {
        float dtS = fract(bGateS - 0.220);
        float ringEnvS = smoothstep(0.0, 0.025, dtS) * (1.0 - smoothstep(0.06, 0.38, dtS));
        if (ringEnvS > 0.002) {
          float rS1 = 0.15 + dtS * 2.50;
          float rS2 = 0.07 + dtS * 1.38;
          float ringS1 = dofLineCov(abs(dBeadS - rS1), 0.0185, pxTop, bBlur) * ringEnvS * 0.82;
          float ringS2 = dofLineCov(abs(dBeadS - rS2), 0.0130, pxTop, bBlur) * ringEnvS * 0.52;
          glassCol = mix(glassCol, vec3(0.02, 0.64, 0.44), clamp(ringS1 + ringS2, 0.0, 0.84));
        }

        float sPulse = 1.0 + 0.28 * exp(-pow(min(dtS, 1.0 - dtS) / 0.068, 2.0));
        float haloBS = exp(-dBeadS / (0.26 * sPulse + bBlur * 1.4)) * 0.35;
        float bodyBS = exp(-pow(dBeadS / (0.118 * sPulse + bBlur), 2.0)) * 0.94;
        float coreBS = exp(-pow(dBeadS / (0.052 + bBlur * 0.5), 2.0)) * 0.96;
        glassCol = mix(glassCol, vec3(0.04, 0.68, 0.48), clamp(haloBS, 0.0, 0.44));
        glassCol = mix(glassCol, vec3(0.005, 0.38, 0.23), clamp(bodyBS, 0.0, 0.96));
        glassCol = mix(glassCol, vec3(0.92, 1.00, 0.97), clamp(coreBS, 0.0, 0.96));
        traceInkMask = max(traceInkMask, bodyBS);
      }
    }

    // =========================================================================
    // 5F) TOP OPTICAL BOROSILICATE GLASS COATING & CLEAN DIAGONAL STUDIO SOFTBOX SHEEN
    //     Unmistakable silky studio softbox glass reflection gliding diagonally (0% clip, zero milky trace wash!)
    // =========================================================================
    float fresTop   = pow(1.0 - clamp(-rd.z, 0.0, 1.0), 2.4);
    float glassKeep = mix(1.0, 0.24, clamp(traceInkMask, 0.0, 1.0));
    // Crisp cool negative-fill glass contrast outside softbox band (-3.6% on glass only) + radiant softbox sheen
    glassCol *= mix(1.0, 0.962 + 0.038 * clamp(sheenMain, 0.0, 1.0), glassKeep);
    glassCol += vec3(0.95, 0.985, 1.00) * sheenBand * (0.110 + 0.185 * fresTop) * glassKeep;

    col = mix(col, glassCol, topMask);
  }

  fragColor = vec4(daylightShoulder(col, px), 1.0);
}
`);
