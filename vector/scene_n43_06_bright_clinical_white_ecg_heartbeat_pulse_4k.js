// Scene n43_06 (NonAI_043 — Concept c43_21, V11 Seed — R2 Polish):
// Bright Clinical White ECG Heartbeat Pulse Oscilloscope Grid 4K Loop
// 16:9 Widescreen (3840x2160) | 240f @ 24fps (10.0s) | Light Mode | pbr_loop (SSIM == 1.0)
// Archetype: arch_clinical_ecg_white (NEW_V11_SEED) | Genre: science_medical
// Lighting Grammar: L11_EDITORIAL_DAYLIGHT (sculpted studio softbox daylight + unidirectional cover-glass sheen)
// Optical Stack (Locked Tripod Shallow-Angle 3D Macro + Scheimpflug Tilt-Shift Focus):
//   Layer 1 (z = 0.00): Uncoated 250gsm sterile cotton-white clinical paper (#F7FAFD) + calibrated 1mm/5mm
//                       medical millimeter ruling + 5mm '+' crosshairs + crisp printed graphite-slate 1.0mV
//                       calibration reference pulse cleanly separated in far-left margin; Scheimpflug tilt-shift
//                       O(1) analytical DOF keeps all 4 ECG beats crisp while rolling upper-bg & lower-fg into bokeh.
//   Layer 2 (z = 0.00): Unified dual-depth physical 3D offset contact shadows (crimson ECG z=+0.64 & teal SpO2
//                       z=+0.42 cast lower-right onto z=0 paper with smooth circular tip caps) + write-head bounce.
//   Layer 3 (z = +0.64 / +0.42): Pure Beer-Lambert arterial-ruby Lead-II PQRST waveform (zero muddy brown/taupe
//                       fade across persistence trail; fixed world-lattice polyline SDF for zero apex scalloping;
//                       strict linear 1.0 sweep/10s left-to-right across 4 beats: f0=0.14, f60=0.39, f120=0.64, f180=0.89)
//                       + Beer-Lambert clinical teal-cyan SpO2 plethysmograph wave (pulse-transit delayed).
//   Layer 4 (z = +1.20): Slow unidirectional diagonal overhead studio softbox specular sheen gliding smoothly
//                       left-to-right across the floating optical cover glass (1x seamless loop, zero milky wash).

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n43_06',
  conceptId: 'c43_21',
  title: 'Bright clinical white ECG heartbeat pulse oscilloscope grid 4K loop',
  filename: 'Bright clinical white ECG heartbeat pulse oscilloscope grid 4K loop.mp4',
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

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// Physical paper units: 1.0 unit == 5.0 mm (1 large hospital ECG square = 5x5 small 1mm squares)
const float X_TRACE_MIN  = -8.30;  // Cleanly separated right of far-left 1.0mV printed calibration pulse!
const float X_TRACE_MAX  = 10.50;
const float X_TRACE_SPAN = 18.80;
const float BEAT_PERIOD  =  4.45;  // Calm resting clinical sinus rhythm (~67 BPM diagnostic macro spread)
const float BEAT_X0      = -7.38;  // Places 4 crisp R-spikes at x = -5.80, -1.35, +3.10, +7.55
const float Y_BASE_ECG   = -2.52;  // Strictly keeps all 4 R-spike apexes cleanly below upper 44% copy-box!
const float Y_BASE_SPO2  = -4.82;  // Lower foreground clinical SpO2 plethysmograph channel

const float H_ECG   = 0.64;        // ~3.2mm physical optical suspension above paper plane z=0
const float H_SPO2  = 0.42;        // ~2.1mm physical optical suspension for secondary pleth channel
const float H_GLASS = 1.20;        // ~6.0mm clear optical instrument cover glass top plane

// Fixed world-space polyline sampling steps (ZERO p.x-dependent apex scalloping at 1:1 4K!)
const float ECG_WORLD_STEP  = 0.018;
const float SOFT_WORLD_STEP = 0.036;

// Color-preserving luminous daylight shoulder (p98Luma ~ 244-247, ymax <= 249.6/255 -> clip252Pct == 0.000%, CAMBI == 0.00)
vec3 daylightShoulder(vec3 linCol, vec2 px) {
  vec3 srgb = sqrt(max(linCol, vec3(0.0)));
  float peak = max(srgb.r, max(srgb.g, srgb.b));
  if (peak > 0.948) {
    float compressed = 0.948 + 0.030 * tanh((peak - 0.948) / 0.09);
    srgb *= compressed / peak;
  }
  float n1 = hash12(px + vec2(17.3, 59.7));
  float n2 = hash12(px + vec2(79.1, 23.4));
  float dither = (n1 - n2) * (1.15 / 255.0);
  return clamp(srgb + vec3(dither), vec3(0.0), vec3(0.979));
}

// Physiologically authentic Lead-II PQRST sinus rhythm waveform (y in 5mm square units)
// respGain/respBase hoisted per-pixel outside polyline loops to save ~34 trigs/px on CPU SwiftShader!
float ecgLeadII(float x, float respGain, float respBase) {
  float b = fract((x - BEAT_X0) / BEAT_PERIOD);

  // P wave: smooth upright atrial depolarization
  float dp = (b - 0.155) / 0.041;
  float pW = 0.33 * exp(-dp * dp);

  // QRS complex (gated to ventricular window for SwiftShader CPU speed!)
  float qrs = 0.0;
  if (b > 0.25 && b < 0.48) {
    float dq = (b - 0.314) / 0.0108;
    float drRaw = b - 0.355;
    float dr = drRaw / (drRaw < 0.0 ? 0.0154 : 0.0128); // Asymmetric clinical R-spike apex
    float ds = (b - 0.394) / 0.0144;
    qrs = -0.27 * exp(-dq * dq) + 2.48 * exp(-dr * dr) - 0.68 * exp(-ds * ds);
  }

  // Asymmetric physiological T wave (slower upslope, steeper downslope) + delicate U wave
  float dtRaw = b - 0.655;
  float dt = dtRaw / (dtRaw < 0.0 ? 0.084 : 0.056);
  float tW = 0.62 * exp(-dt * dt);

  float du = (b - 0.805) / 0.046;
  float uW = 0.050 * exp(-du * du);

  // Subtle realistic ST elevation ramp bridging S-trough into T-wave
  float st = 0.028 * smoothstep(0.42, 0.50, b) * (1.0 - smoothstep(0.56, 0.65, b));

  return Y_BASE_ECG + respBase + (pW + qrs + st + tW + uW) * respGain;
}

// Physiologically authentic arterial SpO2 photoplethysmograph wave (pulse-transit delayed)
float spo2Pleth(float x, float resp) {
  float bs = fract((x - BEAT_X0) / BEAT_PERIOD - 0.24);

  // Steep systolic upstroke + rounded peak
  float dsRaw = bs - 0.24;
  float ds = dsRaw / (dsRaw < 0.0 ? 0.072 : 0.148);
  float sys = 0.92 * exp(-ds * ds);

  // Classic dicrotic notch + diastolic secondary rebound
  float dn = (bs - 0.435) / 0.048;
  float dd = (bs - 0.545) / 0.120;
  float notch = -0.125 * exp(-dn * dn) + 0.36 * exp(-dd * dd);

  return Y_BASE_SPO2 + (sys + notch) * resp;
}

// Fixed world-space local Euclidean polyline distance to Hero ECG curve -> returns vec2(minDist, closestX)
vec2 ecgPolyDist(vec2 p, float ph) {
  float respGain = 1.0 + 0.040 * sin(ph + p.x * 0.24);
  float respBase = 0.032 * cos(ph - p.x * 0.19);
  float bCenter  = fract((p.x - BEAT_X0) / BEAT_PERIOD);
  int halfSpan   = (bCenter > 0.22 && bCenter < 0.50) ? 8 : 4;
  float baseX    = floor(p.x / ECG_WORLD_STEP + 0.5) * ECG_WORLD_STEP;

  float minD = 1e6;
  float bestX = p.x;
  float x0 = baseX - float(halfSpan) * ECG_WORLD_STEP;
  vec2 prevPt = vec2(x0, ecgLeadII(x0, respGain, respBase));
  for (int i = -7; i <= 8; i++) {
    if (i < -halfSpan + 1 || i > halfSpan) continue;
    float xi = baseX + float(i) * ECG_WORLD_STEP;
    vec2 curPt = vec2(xi, ecgLeadII(xi, respGain, respBase));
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

// Fixed world-space Euclidean distance for soft contact shadow of ECG (clamped outside erase gap for round tip!)
vec2 ecgShadowDist(vec2 p, float ph, float sweepU) {
  float respGain = 1.0 + 0.040 * sin(ph + p.x * 0.24);
  float respBase = 0.032 * cos(ph - p.x * 0.19);
  float baseX    = floor(p.x / SOFT_WORLD_STEP + 0.5) * SOFT_WORLD_STEP;

  float minD = 1e6;
  float bestX = p.x;
  float x0 = baseX - 5.0 * SOFT_WORLD_STEP;
  vec2 prevPt = vec2(x0, ecgLeadII(x0, respGain, respBase));
  for (int i = -4; i <= 5; i++) {
    float xi = baseX + float(i) * SOFT_WORLD_STEP;
    vec2 curPt = vec2(xi, ecgLeadII(xi, respGain, respBase));
    float uMid = clamp((0.5 * (prevPt.x + curPt.x) - X_TRACE_MIN) / X_TRACE_SPAN, 0.0, 1.0);
    float ageMid = fract(sweepU - uMid);
    if (ageMid < 0.944) {
      vec2 pa = p - prevPt;
      vec2 ba = curPt - prevPt;
      float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-7), 0.0, 1.0);
      float d = length(pa - ba * h);
      if (d < minD) {
        minD = d;
        bestX = mix(prevPt.x, curPt.x, h);
      }
    }
    prevPt = curPt;
  }
  return vec2(minD, bestX);
}

// Fixed world-space Euclidean distance for secondary SpO2 pleth wave (optional erase-gap clamp for clean shadow tip)
vec2 spo2PolyDist(vec2 p, float ph, float sweepU, bool clipGap) {
  float resp  = 1.0 + 0.038 * cos(ph + p.x * 0.21);
  float baseX = floor(p.x / SOFT_WORLD_STEP + 0.5) * SOFT_WORLD_STEP;

  float minD = 1e6;
  float bestX = p.x;
  float x0 = baseX - 4.0 * SOFT_WORLD_STEP;
  vec2 prevPt = vec2(x0, spo2Pleth(x0, resp));
  for (int i = -3; i <= 4; i++) {
    float xi = baseX + float(i) * SOFT_WORLD_STEP;
    vec2 curPt = vec2(xi, spo2Pleth(xi, resp));
    bool ok = true;
    if (clipGap) {
      float uMid = clamp((0.5 * (prevPt.x + curPt.x) - X_TRACE_MIN) / X_TRACE_SPAN, 0.0, 1.0);
      ok = (fract(sweepU - uMid) < 0.944);
    }
    if (ok) {
      vec2 pa = p - prevPt;
      vec2 ba = curPt - prevPt;
      float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-7), 0.0, 1.0);
      float d = length(pa - ba * h);
      if (d < minD) {
        minD = d;
        bestX = mix(prevPt.x, curPt.x, h);
      }
    }
    prevPt = curPt;
  }
  return vec2(minD, bestX);
}

// Clinical sweeping persistence envelope & crisp ~5.2% erase gap right ahead of write-head
// Returns vec2(visibilityAlpha, freshBoost)
vec2 traceSweepMask(float xPos, float sweepU) {
  float uPos = clamp((xPos - X_TRACE_MIN) / X_TRACE_SPAN, 0.0, 1.0);
  // age == 0.0 right at write-head, grows behind cursor up to 0.946; (0.946..1.0) is clean clinical erase gap!
  float age = fract(sweepU - uPos);
  // Sharp cutoff strictly ahead of cursor (zero bleed ahead of bright ruby write-head!)
  float headCut = 1.0 - smoothstep(0.9965, 0.9995, age);
  // Smooth clinical fade into erase gap at tail end
  float gapFade = 1.0 - smoothstep(0.916, 0.948, age);
  // Smooth luminous persistence decay behind write-head (1.0 -> 0.26)
  float persist = mix(0.26, 1.0, exp(-age * 1.85));
  float vis = persist * gapFade * headCut;
  // Clean taper at live trace origin (cleanly separated from printed 1.0mV bracket) & right margin feather
  float edgeX = smoothstep(X_TRACE_MIN - 0.04, X_TRACE_MIN + 0.22, xPos)
              * (1.0 - smoothstep(X_TRACE_MAX - 0.34, X_TRACE_MAX + 0.08, xPos));
  float fresh = exp(-age * 4.8) * gapFade * headCut * edgeX;
  return vec2(vis * edgeX, fresh);
}

// Closed-form O(1) analytical optical DOF stroke coverage (razor-sharp ink in focus -> energy-conserving bokeh out of focus!)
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

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = px / uRes;
  vec2 ndc = (uv - 0.5) * 2.0;
  float aspect = uRes.x / uRes.y;

  // =========================================================================
  // 1) LOCKED-STEADY SHALLOW-ANGLE 3D MACRO CAMERA (~13.6 deg pitch, ~-7.1 deg yaw, focalLen 1.88)
  //    Zero horizontal sinusoidal camera sway! Pure tripod optical stability!
  // =========================================================================
  vec3 target = vec3(-0.04, -0.38, 0.00);
  vec3 ro     = vec3(-1.70, -3.58, 13.25);

  vec3 camFwd   = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp    = cross(camRight, camFwd);
  float focalLen = 1.88;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  // Exact ray intersections with the 4 physical optical planes
  float invRdZ = 1.0 / min(rd.z, -0.10);
  float tPaper = (0.0     - ro.z) * invRdZ;
  float tEcg   = (H_ECG   - ro.z) * invRdZ;
  float tSpo2  = (H_SPO2  - ro.z) * invRdZ;
  float tGlass = (H_GLASS - ro.z) * invRdZ;

  vec2 pPaper = ro.xy + rd.xy * tPaper;
  vec2 pEcg   = ro.xy + rd.xy * tEcg;
  vec2 pSpo2  = ro.xy + rd.xy * tSpo2;
  vec2 pGlass = ro.xy + rd.xy * tGlass;

  // Screen-space pixel derivative on paper & ECG plane (exact scale-invariant 4K AA!)
  float pxPaper = max(length(fwidth(pPaper)) * 0.7071, 0.0035);
  float pxEcg   = max(length(fwidth(pEcg))   * 0.7071, 0.0035);

  // =========================================================================
  // 2) SCHEIMPFLUG TILT-SHIFT MACRO OPTICAL DOF (Vertical/Perspective Z-Depth Emphasis!)
  //    Keeps ALL 4 Hero ECG beats (including Beat 4 on the right!) crisp & legible while rolling
  //    far-upper background & near-bottom foreground smoothly into lush macro lens bokeh!
  // =========================================================================
  float focusYPaper = -1.55 + pPaper.x * 0.032;
  float focusYEcg   = -1.55 + pEcg.x   * 0.028;
  float focusYSpo2  = -1.55 + pSpo2.x  * 0.030;

  float cocPaper = smoothstep(1.35, 7.20, abs(pPaper.y - focusYPaper) + max(abs(pPaper.x) - 9.6, 0.0) * 0.35);
  float cocEcg   = smoothstep(1.90, 6.20, abs(pEcg.y   - focusYEcg)   + max(abs(pEcg.x)   - 9.2, 0.0) * 0.42);
  float cocSpo2  = smoothstep(1.80, 6.00, abs(pSpo2.y  - focusYSpo2)  + max(abs(pSpo2.x)  - 9.2, 0.0) * 0.32);

  // =========================================================================
  // 3) LAYER 1: UNCOATED 250GSM CLINICAL PAPER + MILLIMETER GRID + PRINTED 1.0mV CALIBRATION MARK
  // =========================================================================
  // Sculpted directional L11_EDITORIAL_DAYLIGHT studio softbox (radiant upper-left-center key sloping smoothly
  // into crisp cool-alabaster daylight fill -> rich tangible depth, qCenterStd ~ 5.8-7.5, p98Luma >= 243, 0% clip!)
  vec3 Ldir = normalize(vec3(-0.34, 0.36, 0.87));
  vec2 keyDiff = (pPaper - vec2(-3.20, 1.85)) * vec2(0.068, 0.098);
  float keyPool = exp(-dot(keyDiff, keyDiff) * 0.42);
  float dirGrad = clamp(0.845 + 0.165 * keyPool - 0.028 * clamp((pPaper.x + 2.0) * 0.095, -0.5, 1.2), 0.78, 1.02);
  float cornerFall = 1.0 - 0.042 * dot(uv - vec2(0.42, 0.56), uv - vec2(0.42, 0.56)) * 2.1;
  float studioLight = dirGrad * cornerFall;

  // Sterile cool-white 250gsm clinical cotton paper (#F8FAFD under key, #E2E9F2 in cool daylight fill)
  vec3 paperTint = mix(vec3(0.928, 0.958, 0.992), vec3(0.976, 0.986, 0.998), keyPool);
  vec3 paperLin  = paperTint * studioLight;

  // Nyquist-clamped 250gsm uncoated cotton paper micro-tooth (~0.85% tactile isotropic fiber relief)
  float nyqPaper = clamp(0.015 / pxPaper, 0.25, 1.0);
  float fiberFine = (vnoise(pPaper * 38.0 + vec2(11.3, 27.1)) - 0.5) * nyqPaper;
  float fiberMed  = (vnoise(pPaper * 12.0 + vec2(3.7, 19.4)) - 0.5);
  float tooth = (fiberFine * 0.017 + fiberMed * 0.010) * (1.0 - 0.55 * cocPaper);
  paperLin *= (1.0 + tooth);

  // Calibrated Hospital Millimeter Grid (1.0 unit == 5mm major, 0.20 unit == 1mm minor)
  float blurPaper = cocPaper * 0.068;

  // 1mm minor grid (5 divisions per major square)
  vec2 minorC = pPaper * 5.0;
  vec2 dMinor = abs(fract(minorC + 0.5) - 0.5) * 0.20;
  float covMinX = dofLineCov(dMinor.x, 0.0062, pxPaper, blurPaper);
  float covMinY = dofLineCov(dMinor.y, 0.0062, pxPaper, blurPaper);
  float covMinor = max(covMinX, covMinY);

  // 5mm major grid (every 1.0 unit)
  vec2 dMajor = abs(fract(pPaper + 0.5) - 0.5);
  float covMajX = dofLineCov(dMajor.x, 0.0114, pxPaper, blurPaper);
  float covMajY = dofLineCov(dMajor.y, 0.0114, pxPaper, blurPaper);
  float covMajor = max(covMajX, covMajY);

  // Precision '+' optical registration crosshairs at every 5mm major intersection
  float crossArm = 0.105;
  float dCrossH = max(dMajor.y, max(dMajor.x - crossArm, 0.0));
  float dCrossV = max(dMajor.x, max(dMajor.y - crossArm, 0.0));
  float covCross = dofLineCov(min(dCrossH, dCrossV), 0.0148, pxPaper, blurPaper);

  // Subtle printed 0mV clinical baseline hairlines along Hero ECG & Secondary SpO2 channels
  float dBaseEcg  = abs(pPaper.y - Y_BASE_ECG);
  float dBaseSpo2 = abs(pPaper.y - Y_BASE_SPO2);
  float covBase = max(
    dofLineCov(dBaseEcg,  0.0090, pxPaper, blurPaper) * 0.65,
    dofLineCov(dBaseSpo2, 0.0078, pxPaper, blurPaper) * 0.50
  );

  // Crisp printed z=0 clinical 1.0mV calibration square reference pulse cleanly isolated in far-left margin!
  // Rendered in sharp clinical graphite-slate chart ink on paper (10mm = 2.00 large squares, zero awkward join seam!)
  float covCal = 0.0;
  if (pPaper.x > -10.60 && pPaper.x < -8.90 && pPaper.y > Y_BASE_ECG - 0.45 && pPaper.y < Y_BASE_ECG + 2.40) {
    float calL = -10.02;
    float calR = -9.36;
    float calB = Y_BASE_ECG;
    float calT = Y_BASE_ECG + 2.00;
    float dC1 = sdSegGlow2D(pPaper, vec2(calL - 0.22, calB), vec2(calL, calB));
    float dC2 = sdSegGlow2D(pPaper, vec2(calL, calB),        vec2(calL, calT));
    float dC3 = sdSegGlow2D(pPaper, vec2(calL, calT),        vec2(calR, calT));
    float dC4 = sdSegGlow2D(pPaper, vec2(calR, calT),        vec2(calR, calB));
    float dC5 = sdSegGlow2D(pPaper, vec2(calR, calB),        vec2(calR + 0.22, calB));
    float dCal = min(min(min(dC1, dC2), min(dC3, dC4)), dC5);
    covCal = dofLineCov(dCal, 0.0155, pxPaper, blurPaper);
  }

  // Authentic medical pale-slate (1mm) + whisper-rose-slate (5mm) + precision '+' crosshairs + graphite-slate 1mV mark
  vec3 colMinor = vec3(0.690, 0.748, 0.816); // Cool clinical pale-slate 1mm ruling
  vec3 colMajor = vec3(0.715, 0.610, 0.658); // Refined medical whisper-rose-slate 5mm ruling
  vec3 colCross = vec3(0.485, 0.548, 0.630); // Precision optical registration '+' crosshairs
  vec3 colCal   = vec3(0.240, 0.295, 0.375); // Crisp printed clinical graphite-slate 1.0mV calibration mark on z=0

  vec3 col = paperLin;
  col = mix(col, colMinor * studioLight, covMinor * 0.60);
  col = mix(col, colMajor * studioLight, covMajor * 0.72);
  col = mix(col, colCross * studioLight, covCross * 0.68);
  col = mix(col, colCross * studioLight, covBase  * 0.38);
  col = mix(col, colCal   * studioLight, covCal   * 0.80);

  // =========================================================================
  // 4) STRICT LINEAR 1.0 SWEEP / 10s LEFT-TO-RIGHT (f0=0.14 -> f60=0.39 -> f120=0.64 -> f180=0.89)
  // =========================================================================
  float tLoop  = uPhase / TAU;
  float sweepU = fract(tLoop + 0.14);
  float sweepX = X_TRACE_MIN + sweepU * X_TRACE_SPAN;
  float headRespGain = 1.0 + 0.040 * sin(uPhase + sweepX * 0.24);
  float headRespBase = 0.032 * cos(uPhase - sweepX * 0.19);
  float headSpo2Resp = 1.0 + 0.038 * cos(uPhase + sweepX * 0.21);
  vec2  headEcgPos  = vec2(sweepX, ecgLeadII(sweepX, headRespGain, headRespBase));
  vec2  headSpo2Pos = vec2(sweepX, spo2Pleth(sweepX, headSpo2Resp));

  // =========================================================================
  // 5) LAYER 2: UNIFIED 3D STACK CONTACT SHADOWS (ECG z=+0.64 & SpO2 z=+0.42 -> z=0) & BOUNCE
  // =========================================================================
  vec2 shOffEcg  = -(Ldir.xy / Ldir.z) * H_ECG;   // Physical lower-right cast shadow (+0.25, -0.27)
  vec2 shOffSpo2 = -(Ldir.xy / Ldir.z) * H_SPO2;  // Proportionally tighter SpO2 shadow (+0.16, -0.17)

  // Hero ECG dual-layer contact shadow (umbra + feathered studio softbox penumbra, round tip cap at sweepX)
  vec2 pShEcg = pPaper - shOffEcg;
  if (pShEcg.x > X_TRACE_MIN - 0.35 && pShEcg.x < X_TRACE_MAX + 0.35 && pShEcg.y > Y_BASE_ECG - 1.25 && pShEcg.y < Y_BASE_ECG + 3.00) {
    vec2 resSh   = ecgShadowDist(pShEcg, uPhase, sweepU);
    float dTipSh = length(pShEcg - headEcgPos);
    float dEffSh = min(resSh.x, dTipSh);
    float xEffSh = (dTipSh < resSh.x) ? sweepX : resSh.y;
    vec2 swSh    = traceSweepMask(xEffSh, sweepU);
    float penU   = 0.056 + cocPaper * 0.080;
    float penS   = 0.135 + cocPaper * 0.135;
    float shUmbra = exp(-0.5 * (dEffSh * dEffSh) / (penU * penU));
    float shPenum = exp(-dEffSh / penS);
    float visSh  = (dTipSh < resSh.x) ? 1.0 : swSh.x;
    float shAmt  = clamp((shUmbra * 0.68 + shPenum * 0.32) * visSh, 0.0, 1.0);
    // Cool clinical neutral shadow kissed with pure rose-crimson transmission near fresh trace (zero muddy brown!)
    vec3 shTint  = mix(vec3(0.64, 0.65, 0.72), vec3(0.78, 0.54, 0.61), swSh.y * 0.60);
    col = mix(col, col * shTint, shAmt * 0.56);
  }

  // Secondary SpO2 dual-layer directional parallax contact shadow (proportionally tighter & softer than ECG!)
  vec2 pShSpo2 = pPaper - shOffSpo2;
  if (pShSpo2.x > X_TRACE_MIN - 0.35 && pShSpo2.x < X_TRACE_MAX + 0.35 && pShSpo2.y > Y_BASE_SPO2 - 0.60 && pShSpo2.y < Y_BASE_SPO2 + 1.50) {
    vec2 resShS   = spo2PolyDist(pShSpo2, uPhase, sweepU, true);
    float dTipShS = length(pShSpo2 - headSpo2Pos);
    float dEffShS = min(resShS.x, dTipShS);
    float xEffShS = (dTipShS < resShS.x) ? sweepX : resShS.y;
    vec2 swShS    = traceSweepMask(xEffShS, sweepU);
    float penUS   = 0.048 + cocPaper * 0.075;
    float penSS   = 0.115 + cocPaper * 0.120;
    float shUmbS  = exp(-0.5 * (dEffShS * dEffShS) / (penUS * penUS));
    float shPenS  = exp(-dEffShS / penSS);
    float visShS  = (dTipShS < resShS.x) ? 1.0 : swShS.x;
    float shAmtS  = clamp((shUmbS * 0.66 + shPenS * 0.34) * visShS, 0.0, 1.0);
    vec3 shTintS  = mix(vec3(0.60, 0.70, 0.78), vec3(0.54, 0.72, 0.80), swShS.y * 0.55);
    col = mix(col, col * shTintS, shAmtS * 0.50);
  }

  // Physical crimson & cyan optical bounce pools illuminating the white paper directly beneath the write-heads
  float dBounceEcg = length(pPaper - (headEcgPos + shOffEcg * 0.24));
  float bounceEcg = exp(-dBounceEcg * 1.95) * 0.17 + exp(-dBounceEcg * 5.2) * 0.18;
  col = mix(col, col * vec3(1.04, 0.72, 0.78) + vec3(0.14, 0.008, 0.028), clamp(bounceEcg, 0.0, 0.42));

  float dBounceSpo2 = length(pPaper - (headSpo2Pos + shOffSpo2 * 0.24));
  float bounceSpo2 = exp(-dBounceSpo2 * 2.4) * 0.13;
  col = mix(col, col * vec3(0.82, 0.96, 1.00) + vec3(0.008, 0.055, 0.078), clamp(bounceSpo2, 0.0, 0.25));

  // Track trace mask so top cover-glass specular respects rich arterial trace contrast (zero milky wash!)
  float traceInkMask = 0.0;

  // =========================================================================
  // 6) LAYER 3A: SECONDARY CLINICAL TEAL-CYAN SpO2 PLETHYSMOGRAPH WAVE (z = H_SPO2)
  //    Beer-Lambert spectral transmission preserves pure glacial-teal hue across faded older trail!
  // =========================================================================
  if (pSpo2.x > X_TRACE_MIN - 0.35 && pSpo2.x < X_TRACE_MAX + 0.35 && pSpo2.y > Y_BASE_SPO2 - 0.60 && pSpo2.y < Y_BASE_SPO2 + 1.50) {
    vec2 resS   = spo2PolyDist(pSpo2, uPhase, sweepU, false);
    vec2 swS    = traceSweepMask(resS.y, sweepU);
    float blurS = cocSpo2 * 0.058;
    float geomS = dofLineCov(resS.x, 0.0250, pxEcg, blurS);
    float haloS = exp(-resS.x / (0.072 + blurS * 1.4)) * swS.y * 0.20;

    // Beer-Lambert teal optical absorption (absorbs Red strongly -> pure icy-cyan/teal fade at ALL alphas!)
    float optDepthS = geomS * (0.14 + 1.48 * swS.x);
    vec3 transS     = evalBeerLambert(optDepthS, vec3(3.25, 0.76, 0.38));
    vec3 tealCore   = vec3(0.012, 0.365, 0.565);
    vec3 colViaS    = mix(col * transS, tealCore, geomS * swS.x * 0.36);
    float alphaS    = geomS * clamp(0.18 + 0.82 * swS.x, 0.0, 1.0) * smoothstep(0.0, 0.12, swS.x);
    col = mix(col, colViaS, clamp(alphaS, 0.0, 0.92));
    col = mix(col, vec3(0.04, 0.48, 0.68), clamp(haloS, 0.0, 0.22));
    traceInkMask = max(traceInkMask, alphaS * 0.75);
  }

  // Smooth Gaussian optical cyan-teal pulse bead at SpO2 write-head
  float dHeadS = length(pSpo2 - headSpo2Pos);
  if (dHeadS < 0.75) {
    float bS = cocSpo2 * 0.055;
    float beadHalo = exp(-dHeadS / (0.145 + bS)) * 0.36;
    float beadGlow = exp(-pow(dHeadS / (0.074 + bS), 2.0)) * 0.88;
    float beadCore = exp(-pow(dHeadS / (0.031 + bS * 0.5), 2.0)) * 0.92;
    col = mix(col, vec3(0.04, 0.48, 0.68), beadHalo);
    col = mix(col, vec3(0.012, 0.38, 0.59), beadGlow);
    col = mix(col, vec3(0.84, 0.98, 1.00), beadCore);
    traceInkMask = max(traceInkMask, beadGlow);
  }

  // =========================================================================
  // 7) LAYER 3B: HERO ARTERIAL-RUBY LEAD-II PQRST WAVEFORM (z = H_ECG)
  //    Beer-Lambert spectral ruby transmission -> PURE saturated rose-ruby trail at EVERY alpha (ZERO brown/taupe!)
  // =========================================================================
  if (pEcg.x > X_TRACE_MIN - 0.35 && pEcg.x < X_TRACE_MAX + 0.35 && pEcg.y > Y_BASE_ECG - 1.20 && pEcg.y < Y_BASE_ECG + 2.95) {
    vec2 resE   = ecgPolyDist(pEcg, uPhase);
    vec2 swE    = traceSweepMask(resE.y, sweepU);
    float blurE = cocEcg * 0.042;

    // Bold, 100% uniform velvety stroke (~11.8px at 4K) across ALL 4 beats including razor-steep R/S spikes!
    float geomE     = dofLineCov(resE.x, 0.0365, pxEcg, blurE);
    float innerCore = dofLineCov(resE.x, 0.0145, pxEcg, blurE * 0.7) * (0.34 + 0.66 * swE.y);
    float haloE     = exp(-resE.x / (0.090 + blurE * 1.4)) * (0.05 + 0.28 * swE.y) * swE.x;

    // Pure Beer-Lambert arterial-ruby absorption (G absorbed 10x stronger than R, B < G absorption -> cool pure ruby!)
    // Smoothly transitions from blazing arterial ruby (fresh=1.0) to luminous translucent rose-ruby (tail=0.26, ZERO mud!)
    float optDepthE = geomE * (0.12 + 1.95 * swE.x);
    vec3 rubyTrans  = evalBeerLambert(optDepthE, vec3(0.38, 4.45, 2.95));
    vec3 rubyPure   = col * rubyTrans;
    vec3 rubyFresh  = vec3(0.580, 0.004, 0.032); // Pure cool arterial ruby body (B > G prevents warm rust/brown!)
    vec3 rubyCore   = vec3(0.950, 0.075, 0.165); // Luminous optical ruby filament centerline
    vec3 traceCol   = mix(rubyPure, rubyFresh, swE.y * 0.56);
    traceCol        = mix(traceCol, rubyCore, innerCore * swE.x * 0.64);

    // Pure cool-rose optical halation halo around fresh ruby beam
    float alphaE = geomE * clamp(0.24 + 0.76 * swE.x, 0.0, 1.0) * smoothstep(0.0, 0.10, swE.x);
    col = mix(col, vec3(0.90, 0.10, 0.24), clamp(haloE, 0.0, 0.34));
    col = mix(col, traceCol, clamp(alphaE, 0.0, 0.99));
    traceInkMask = max(traceInkMask, alphaE);
  }

  // Smooth Gaussian Incandescent Optical Ruby Write-Head pinned pixel-exact on (sweepX, ecgLeadII(sweepX))
  float dHeadE = length(pEcg - headEcgPos);
  if (dHeadE < 1.35) {
    float bE = cocEcg * 0.042;
    float outerBloom = exp(-dHeadE / (0.30 + bE * 1.5)) * 0.28;
    float midRuby    = exp(-pow(dHeadE / (0.112 + bE), 2.0)) * 0.88;
    float hotCore    = exp(-pow(dHeadE / (0.046 + bE * 0.55), 2.0)) * 0.96;

    // Subtle precision micro-anisotropic optical glint along chart axis
    vec2 dh = pEcg - headEcgPos;
    float flareH = exp(-abs(dh.x) * 3.0) * exp(-abs(dh.y) * 28.0) * 0.18;

    col = mix(col, vec3(0.92, 0.08, 0.22), clamp(outerBloom + flareH, 0.0, 0.45));
    col = mix(col, vec3(0.86, 0.015, 0.080), clamp(midRuby, 0.0, 0.96));
    col = mix(col, vec3(0.99, 0.90, 0.93), clamp(hotCore, 0.0, 0.96));
    traceInkMask = max(traceInkMask, midRuby);
  }

  // =========================================================================
  // 8) LAYER 4: UNIDIRECTIONAL DIAGONAL COVER-GLASS STUDIO SOFTBOX SHEEN (z = H_GLASS)
  //    Glides smoothly left-to-right (1x seamless loop) across floating optical cover glass!
  //    Periodic 1-wavelength span ensures < 1.5% 4-quadrant parity & readable glass depth at 1080p!
  // =========================================================================
  float gPhase   = (pGlass.x * 0.043 - pGlass.y * 0.030) - tLoop;
  float dMain    = abs(fract(gPhase + 0.5) - 0.5);
  float dSec     = abs(fract(gPhase + 0.34) - 0.5);
  // Broad silky overhead softbox reflection ribbon + delicate parallel secondary edge highlight
  float sheenMain = exp(-(dMain * dMain) / 0.0145);
  float sheenSec  = exp(-(dSec  * dSec)  / 0.0042) * 0.42;
  float sheenBand = clamp(sheenMain + sheenSec, 0.0, 1.15);
  // Subtle physical Fresnel glass grazing lift + gentle studio ceiling contrast alongside softbox ribbon
  float fresnel   = pow(1.0 - clamp(-rd.z, 0.0, 1.0), 2.4);
  float glassKeep = mix(1.0, 0.34, clamp(traceInkMask, 0.0, 1.0)); // Protects deep arterial ruby contrast (zero milky wash!)
  // Subtle cool optical glass negative-fill reflection outside softbox band (-2.2% only on paper)
  col *= mix(1.0, 0.976 + 0.024 * sheenMain, glassKeep);
  // Radiant cool-white diagonal studio softbox specular highlight gliding smoothly across the cover glass
  col += vec3(0.95, 0.98, 1.00) * sheenBand * (0.068 + 0.140 * fresnel) * glassKeep;

  fragColor = vec4(daylightShoulder(col, px), 1.0);
}
`);
