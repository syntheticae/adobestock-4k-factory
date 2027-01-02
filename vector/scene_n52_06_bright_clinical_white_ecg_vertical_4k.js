// Scene n52_06 (NonAI_052 Drop #3 — Concept c45_15):
// Bright clinical white vertical cardiac ECG heartbeat monitor 4K
// 9:16 Vertical Portrait (2160x3840) | 240f @ 24fps (10.0s) | Light Mode | pbr_loop (SSIM == 1.0)
// Archetype: arch_clinical_ecg_white | Genre: science_medical | Category: 16
// Lighting Grammar: L11_EDITORIAL_DAYLIGHT (sculpted overhead clinical daylight softbox + subtle telephoto DOF)
// Donor: scene_n43_06_bright_clinical_white_ecg_heartbeat_pulse_4k.js (5/6 axes mutated)
// Upper Portrait Copy Sanctuary: --copy-box 0.08,0.92,0.06,0.31 (WCAG #1E1A17 >= 11:1, qCenterStd >= 4.5, CAMBI == 0.0)
// Craft Stack:
//   Layer 1 (z = 0.00): Seamless full-bleed 250gsm sterile daylight cotton medical chart paper (#F4F7FA-#F7FAFD)
//                       with Nyquist-safe micro-grain + structured middle diagnostic band (10x8 major 5mm grid,
//                       rose-slate 1mm/5mm ruling, calibrated left/right flank vernier micro-ticks, clean upper &
//                       lower vertical copy-space sanctuaries with subtle telephoto shallow-DOF edge softening).
//   Layer 2 (z = 0.00): Low-profile physically grounded cast contact shadows + ruby/teal write-head paper bounce
//                       + whisper-fine vertical synchronization scan filament linking both channels in lockstep.
//   Layer 3 (z = +0.20 / +0.28): Synchronized dual-channel physiological waveforms:
//                       - Channel 1: Arterial ruby-crimson (#C81632) Lead II PQRST with Beer-Lambert ink persistence.
//                       - Channel 2: Deep clinical-teal (#0B7A82) SpO2 arterial plethysmograph (pulse-transit delayed)
//                         with translucent Beer-Lambert systolic under-curve pulse wash.
//                       Real-time asynchronous sweep kinematics: 5 sweeps/10s (25mm/s) x 13 beats/10s (78 BPM,
//                       2.6 beats/sweep) + 2x respiratory sinus amplitude modulation -> bit-exact SSIM == 1.0 loop
//                       with 4 unmistakably distinct write-head positions AND PQRST phases across f0/f60/f120/f180!

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n52_06',
  conceptId: 'c45_15',
  title: 'Bright clinical white vertical cardiac ECG heartbeat monitor 4K',
  filename: 'Bright clinical white vertical cardiac ECG heartbeat monitor 4K.mp4',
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
  genre: 'science_medical',
  category: 16,
  archetype: 'arch_clinical_ecg_white',
  archetypeUsed: 'arch_clinical_ecg_white',
  lightingGrammar: 'L11_EDITORIAL_DAYLIGHT',
  donorScene: 'scene_n43_06_bright_clinical_white_ecg_heartbeat_pulse_4k.js',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// Physical paper units: 1.0 unit == 5.0 mm (1 major hospital ECG square = 5x5 minor 1mm squares)
const float X_GRID_MIN   = -5.00;
const float X_GRID_MAX   =  5.00;
const float Y_GRID_TOP   =  3.00;  // Clean 8-square-tall (40mm) central clinical chart band
const float Y_GRID_DIV   = -1.50;  // Crisp 5mm-aligned separator between Lead II & SpO2 channels
const float Y_GRID_BOT   = -5.00;

const float X_TRACE_MIN  = -4.88;
const float X_TRACE_MAX  =  4.88;
const float X_TRACE_SPAN =  9.76;  // ~48.8 mm active dual-channel sweep span

const float Y_BASE_ECG   = -0.15;  // Channel 1 Lead II 0mV baseline (R-spikes rise to +2.30, S-dip to -0.82)
const float Y_BASE_SPO2  = -4.15;  // Channel 2 SpO2 arterial pleth baseline (systolic crest rises to -2.35)

// Tight, intimate instrument-optics suspension heights above z=0 cotton medical paper
const float H_ECG   = 0.36;        // ~1.8mm physical optical trace lift
const float H_SPO2  = 0.26;        // ~1.3mm physical optical trace lift

// Asynchronous real-time hospital kinematics (bit-exact SSIM == 1.0 over 10.0s loop!)
// 5 sweeps/10s (2.0s/sweep ~= 25mm/s) x 13 heartbeats/10s (78 BPM -> 2.6 beats/sweep; +0.25 beat/quadrant!)
const float SWEEPS_PER_LOOP =  5.0;
const float BEATS_PER_SWEEP =  2.6;  // 5.0 * 2.6 == 13.0 exact integer beats per 2pi loop!
const float SWEEP_U0        =  0.09; // f0=0.09, f60=0.34, f120=0.59, f180=0.84 (chronological L->R)
const float BEAT_PHI0       =  0.950;// 4 distinct write-head cardiac phases (P, S, T, baseline) & zero edge clips!
const float ERASE_GAP_U     =  0.072;// Clean 7.2% clinical erase gap ahead of optical write-heads

// Fixed world-space polyline sampling steps (ZERO p.x-dependent apex scalloping at 1:1 4K!)
const float ECG_WORLD_STEP  = 0.016;
const float SOFT_WORLD_STEP = 0.032;

// Color-preserving luminous clinical daylight shoulder (p98Luma ~ 245-248, clip252Pct == 0.000%, CAMBI == 0.00)
vec3 daylightShoulder(vec3 linCol, vec2 px) {
  vec3 srgb = sqrt(max(linCol, vec3(0.0)));
  float peak = max(srgb.r, max(srgb.g, srgb.b));
  if (peak > 0.946) {
    float compressed = 0.946 + 0.031 * tanh((peak - 0.946) / 0.088);
    srgb *= compressed / peak;
  }
  float n1 = hash12(px + vec2(29.7, 63.1));
  float n2 = hash12(px + vec2(83.3, 19.9));
  float dither = (n1 - n2) * (1.20 / 255.0);
  return clamp(srgb + vec3(dither), vec3(0.0), vec3(0.978));
}

// Compute continuous sweep-pass time (passIdx + u) and physiological respiratory modulation for a given pass
void evalRespForPass(float passTime, out float respGain, out float respBase, out float spo2Resp) {
  // 2.0 respiratory cycles per 5 sweeps (12 breaths/min) -> exact integer 2.0 * TAU over full 10s loop!
  float rAng = TAU * (passTime * 0.4);
  respGain = 1.0 + 0.048 * sin(rAng);
  respBase = 0.030 * cos(rAng - 0.75);
  spo2Resp = 1.0 + 0.052 * sin(rAng - 0.55);
}

// Physiologically authentic Lead II PQRST sinus rhythm waveform for a specific sweep pass
float ecgLeadIIPass(float x, float passIdx, float respGain, float respBase) {
  float u = (x - X_TRACE_MIN) / X_TRACE_SPAN;
  float b = fract(BEATS_PER_SWEEP * (passIdx + u) + BEAT_PHI0);

  // P wave: smooth upright atrial depolarization
  float dp = (b - 0.155) / 0.042;
  float pW = 0.34 * exp(-dp * dp);

  // QRS complex (gated to ventricular depolarization window for CPU SwiftShader speed)
  float qrs = 0.0;
  if (b > 0.24 && b < 0.48) {
    float dq = (b - 0.312) / 0.0112;
    float drRaw = b - 0.355;
    float dr = drRaw / (drRaw < 0.0 ? 0.0158 : 0.0130); // Asymmetric razor-crisp clinical R-spike
    float ds = (b - 0.396) / 0.0148;
    qrs = -0.28 * exp(-dq * dq) + 2.42 * exp(-dr * dr) - 0.68 * exp(-ds * ds);
  }

  // Asymmetric physiological T wave + subtle ST segment + delicate U wave
  float dtRaw = b - 0.650;
  float dt = dtRaw / (dtRaw < 0.0 ? 0.082 : 0.055);
  float tW = 0.64 * exp(-dt * dt);

  float du = (b - 0.805) / 0.046;
  float uW = 0.055 * exp(-du * du);

  float st = 0.032 * smoothstep(0.42, 0.50, b) * (1.0 - smoothstep(0.56, 0.64, b));

  return Y_BASE_ECG + respBase + (pW + qrs + st + tW + uW) * respGain;
}

// Physiologically authentic arterial SpO2 photoplethysmograph (pulse-transit delayed ~220ms behind Lead II R-spike)
float spo2PlethPass(float x, float passIdx, float spo2Resp) {
  float u = (x - X_TRACE_MIN) / X_TRACE_SPAN;
  float bs = fract(BEATS_PER_SWEEP * (passIdx + u) + BEAT_PHI0 - 0.23);

  // Crisp steep systolic upstroke + rounded arterial crest
  float dsRaw = bs - 0.235;
  float ds = dsRaw / (dsRaw < 0.0 ? 0.068 : 0.145);
  float sys = 1.48 * exp(-ds * ds);

  // Classic dicrotic notch + diastolic secondary arterial rebound
  float dn = (bs - 0.435) / 0.046;
  float dd = (bs - 0.555) / 0.122;
  float notch = -0.22 * exp(-dn * dn) + 0.58 * exp(-dd * dd);

  return Y_BASE_SPO2 + (sys + notch) * spo2Resp;
}

// Select the active sweep pass and valid X-clamp interval for any world coordinate x (ZERO cross-pass glitch!)
void selectPassWindow(float x, float sweepPos, float sweepU, float sweepX,
                      out float passIdx, out float xMinLim, out float xMaxLim) {
  float passCur  = floor(sweepPos);
  float splitX   = sweepX + (ERASE_GAP_U * 0.50) * X_TRACE_SPAN;
  if (x <= splitX) {
    passIdx = passCur;
    xMinLim = X_TRACE_MIN;
    xMaxLim = sweepX;
  } else {
    passIdx = passCur - 1.0;
    xMinLim = min(X_TRACE_MAX, splitX + 0.04);
    xMaxLim = X_TRACE_MAX;
  }
}

// Fixed world-space Euclidean polyline distance to Hero Lead II ECG curve -> vec2(minDist, closestX)
vec2 ecgPolyDist(vec2 p, float passIdx, float xMinLim, float xMaxLim) {
  float uC = clamp((p.x - X_TRACE_MIN) / X_TRACE_SPAN, 0.0, 1.0);
  float respGain, respBase, dummySpo2;
  evalRespForPass(passIdx + uC, respGain, respBase, dummySpo2);

  float bCenter = fract(BEATS_PER_SWEEP * (passIdx + uC) + BEAT_PHI0);
  int halfSpan  = (bCenter > 0.22 && bCenter < 0.50) ? 7 : 4;
  float baseX   = floor(p.x / ECG_WORLD_STEP + 0.5) * ECG_WORLD_STEP;

  float minD  = 1e6;
  float bestX = clamp(p.x, xMinLim, xMaxLim);
  float x0    = clamp(baseX - float(halfSpan) * ECG_WORLD_STEP, xMinLim, xMaxLim);
  vec2 prevPt = vec2(x0, ecgLeadIIPass(x0, passIdx, respGain, respBase));

  for (int i = -6; i <= 7; i++) {
    if (i < -halfSpan + 1 || i > halfSpan) continue;
    float xi = clamp(baseX + float(i) * ECG_WORLD_STEP, xMinLim, xMaxLim);
    vec2 curPt = vec2(xi, ecgLeadIIPass(xi, passIdx, respGain, respBase));
    vec2 pa = p - prevPt;
    vec2 ba = curPt - prevPt;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-7), 0.0, 1.0);
    float d = length(pa - ba * h);
    if (d < minD) {
      minD  = d;
      bestX = mix(prevPt.x, curPt.x, h);
    }
    prevPt = curPt;
  }
  return vec2(minD, bestX);
}

// Fixed world-space Euclidean polyline distance to soft ECG contact shadow
vec2 ecgShadowDist(vec2 p, float passIdx, float xMinLim, float xMaxLim) {
  float uC = clamp((p.x - X_TRACE_MIN) / X_TRACE_SPAN, 0.0, 1.0);
  float respGain, respBase, dummySpo2;
  evalRespForPass(passIdx + uC, respGain, respBase, dummySpo2);

  float baseX = floor(p.x / SOFT_WORLD_STEP + 0.5) * SOFT_WORLD_STEP;
  float minD  = 1e6;
  float bestX = clamp(p.x, xMinLim, xMaxLim);
  float x0    = clamp(baseX - 4.0 * SOFT_WORLD_STEP, xMinLim, xMaxLim);
  vec2 prevPt = vec2(x0, ecgLeadIIPass(x0, passIdx, respGain, respBase));

  for (int i = -3; i <= 4; i++) {
    float xi = clamp(baseX + float(i) * SOFT_WORLD_STEP, xMinLim, xMaxLim);
    vec2 curPt = vec2(xi, ecgLeadIIPass(xi, passIdx, respGain, respBase));
    vec2 pa = p - prevPt;
    vec2 ba = curPt - prevPt;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-7), 0.0, 1.0);
    float d = length(pa - ba * h);
    if (d < minD) {
      minD  = d;
      bestX = mix(prevPt.x, curPt.x, h);
    }
    prevPt = curPt;
  }
  return vec2(minD, bestX);
}

// Fixed world-space Euclidean polyline distance to co-hero SpO2 arterial pleth wave
vec2 spo2PolyDist(vec2 p, float passIdx, float xMinLim, float xMaxLim) {
  float uC = clamp((p.x - X_TRACE_MIN) / X_TRACE_SPAN, 0.0, 1.0);
  float dummyG, dummyB, spo2Resp;
  evalRespForPass(passIdx + uC, dummyG, dummyB, spo2Resp);

  float baseX = floor(p.x / SOFT_WORLD_STEP + 0.5) * SOFT_WORLD_STEP;
  float minD  = 1e6;
  float bestX = clamp(p.x, xMinLim, xMaxLim);
  float x0    = clamp(baseX - 4.0 * SOFT_WORLD_STEP, xMinLim, xMaxLim);
  vec2 prevPt = vec2(x0, spo2PlethPass(x0, passIdx, spo2Resp));

  for (int i = -3; i <= 4; i++) {
    float xi = clamp(baseX + float(i) * SOFT_WORLD_STEP, xMinLim, xMaxLim);
    vec2 curPt = vec2(xi, spo2PlethPass(xi, passIdx, spo2Resp));
    vec2 pa = p - prevPt;
    vec2 ba = curPt - prevPt;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-7), 0.0, 1.0);
    float d = length(pa - ba * h);
    if (d < minD) {
      minD  = d;
      bestX = mix(prevPt.x, curPt.x, h);
    }
    prevPt = curPt;
  }
  return vec2(minD, bestX);
}

// Clinical sweeping persistence envelope & crisp 8.2% erase gap ahead of optical write-heads
// Returns vec2(visibilityAlpha, freshBoost)
vec2 traceSweepMask(float xPos, float sweepU) {
  float uPos = clamp((xPos - X_TRACE_MIN) / X_TRACE_SPAN, 0.0, 1.0);
  float age  = fract(sweepU - uPos);
  // Crisp clinical fade into erase gap ahead of write-head (age in [0.928..1.000] is clean paper!)
  float gapFade = 1.0 - smoothstep(0.878, 0.926, age);
  float headCut = 1.0 - smoothstep(0.997, 0.9998, age);
  // Beer-Lambert arterial ink persistence decay behind fresh write-head (1.0 -> 0.25)
  float persist = mix(0.25, 1.0, exp(-age * 1.90));
  float vis     = persist * gapFade * headCut;
  float edgeX   = smoothstep(X_TRACE_MIN - 0.02, X_TRACE_MIN + 0.14, xPos)
                * (1.0 - smoothstep(X_TRACE_MAX - 0.18, X_TRACE_MAX + 0.02, xPos));
  float fresh   = exp(-age * 4.5) * gapFade * headCut * edgeX;
  return vec2(vis * edgeX, fresh);
}

// Closed-form O(1) analytical optical DOF stroke coverage (razor-sharp in focus -> energy-conserving bokeh out of focus)
float dofLineCov(float d, float halfW, float pxStep, float blurW) {
  float aa    = max(pxStep * 0.72, 1e-4);
  float baseW = max(halfW, aa);
  float sharp = 1.0 - smoothstep(max(halfW - aa, 0.0), halfW + aa, d);
  if (blurW < 0.0012) return sharp;
  float sigma = sqrt(baseW * baseW + blurW * blurW);
  float bokeh = exp(-0.5 * (d * d) / max(sigma * sigma, 1e-7)) * (baseW / sigma);
  float blend = smoothstep(0.0012, 0.024, blurW);
  return mix(sharp, bokeh, blend);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv  = px / uRes;
  vec2 ndc = (uv - 0.5) * 2.0;
  float aspect = uRes.x / uRes.y;

  // =========================================================================
  // 1) BALANCED PORTRAIT MACRO CAMERA (9:16 Vertical, subtle right-side vantage +3.9 deg yaw, ~10.8 deg pitch)
  //    Opposite azimuth vs donor n43_06; cleanly frames BOTH left & right flank micro-tick margins!
  // =========================================================================
  vec3 target = vec3( 0.14, -0.75,  0.00);
  vec3 ro     = vec3( 1.55, -4.75, 21.15);

  vec3 camFwd   = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp    = cross(camRight, camFwd);
  float focalLen = 2.15;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  // Exact ray intersections with z=0 cotton paper & low-profile optical telemetry planes
  float invRdZ = 1.0 / min(rd.z, -0.10);
  float tPaper = (0.0    - ro.z) * invRdZ;
  float tEcg   = (H_ECG  - ro.z) * invRdZ;
  float tSpo2  = (H_SPO2 - ro.z) * invRdZ;

  vec2 pPaper = ro.xy + rd.xy * tPaper;
  vec2 pEcg   = ro.xy + rd.xy * tEcg;
  vec2 pSpo2  = ro.xy + rd.xy * tSpo2;

  float pxPaper = max(length(fwidth(pPaper)) * 0.7071, 0.0035);
  float pxEcg   = max(length(fwidth(pEcg))   * 0.7071, 0.0035);

  // =========================================================================
  // 2) SUBTLE TELEPHOTO VERTICAL OPTICAL DEPTH-OF-FIELD
  //    Keeps the entire central clinical waveform band razor-crisp at 1:1 4K while gently
  //    softening the top/bottom chart edges & upper/lower paper sanctuaries into macro bokeh!
  // =========================================================================
  float focusY   = -1.05 - pPaper.x * 0.018;
  float cocPaper = smoothstep(2.15, 6.40, abs(pPaper.y - focusY));
  float cocEcg   = smoothstep(2.50, 6.20, abs(pEcg.y   - focusY));
  float cocSpo2  = smoothstep(2.50, 6.20, abs(pSpo2.y  - focusY));

  // =========================================================================
  // 3) LAYER 1: STERILE BRIGHT DAYLIGHT 250GSM COTTON MEDICAL PAPER (#F4F7FA-#F7FAFD)
  //    Sculpted L11_EDITORIAL_DAYLIGHT directional studio softbox (qCenterStd ~ 5.0-6.2,
  //    WCAG #1E1A17 >= 12.5:1, p98Luma ~ 246, 0% highlight clip, zero L6 window shadows!)
  // =========================================================================
  float tLoop = uPhase / TAU;
  // Sculpted upper-left clinical studio softbox key pool sloping cleanly into cool sterile daylight fill
  vec2 keyCenter = vec2(-2.95 + 0.45 * sin(uPhase), 4.25 + 0.35 * cos(uPhase));
  vec3 Ldir = normalize(vec3(0.26, 0.35, 0.90));

  vec2 keyDiff  = (pPaper - keyCenter) * vec2(0.115, 0.072);
  float keyPool = exp(-dot(keyDiff, keyDiff) * 0.62);

  // Sculpted directional studio falloff across the 9:16 cotton paper sheet (tactile 3D macro daylight!)
  float diagSlope  = clamp(0.50 - 0.088 * pPaper.x + 0.022 * pPaper.y, 0.0, 1.0);
  float cornerFall = 1.0 - 0.080 * dot(uv - vec2(0.32, 0.68), uv - vec2(0.32, 0.68)) * 2.05;
  float studioLight = clamp((0.720 + 0.212 * keyPool + 0.114 * diagSlope) * cornerFall, 0.708, 1.02);

  // Crisp sterile daylight medical cotton paper (#F7FAFD under key -> #DFE7F1 in cool alabaster daylight fill)
  vec3 paperTint = mix(vec3(0.905, 0.942, 0.986), vec3(0.976, 0.988, 0.999), clamp(keyPool * 0.65 + diagSlope * 0.35, 0.0, 1.0));
  vec3 paperLin  = paperTint * studioLight;

  // Nyquist-clamped 250gsm uncoated cotton medical-chart paper micro-grain (ZERO salt-dust, ZERO 540p moire!)
  float nyqPaper  = clamp(0.015 / pxPaper, 0.24, 1.0);
  float fiberFine = (vnoise(pPaper * 34.0 + vec2(13.7, 41.3)) - 0.5) * nyqPaper;
  float fiberMed  = (vnoise(pPaper * 11.0 + vec2(5.1, 17.9)) - 0.5);
  float fiberLow  = (vnoise(pPaper *  3.0 + vec2(2.3,  9.4)) - 0.5);
  float tooth = (fiberFine * 0.022 + fiberMed * 0.015 + fiberLow * 0.010) * (1.0 - 0.42 * cocPaper);
  paperLin *= (1.0 + tooth);

  // Faint clinical overhead luminaire sheen softly sweeping across cotton paper surface (1x seamless loop)
  float sheenCoord = (pPaper.y * 0.052 - pPaper.x * 0.036) - tLoop;
  float dSheen     = abs(fract(sheenCoord + 0.5) - 0.5);
  float softSheen  = exp(-(dSheen * dSheen) / 0.038) * 0.042;
  paperLin += vec3(0.96, 0.985, 1.00) * softSheen;

  vec3 col = paperLin;

  // =========================================================================
  // 4) CALIBRATED DUAL-SCALE ROSE-SLATE METRIC ECG GRID & VERTICAL FLANK MICRO-TICKS
  //    Strictly gated to the middle clinical chart band -> 63% of 9:16 pixels skip grid math cleanly!
  // =========================================================================
  if (pPaper.x > X_GRID_MIN - 0.65 && pPaper.x < X_GRID_MAX + 0.65 &&
      pPaper.y > Y_GRID_BOT - 0.45 && pPaper.y < Y_GRID_TOP + 0.45) {
    float blurPaper = cocPaper * 0.058;

    // Smooth sub-pixel boundary masks for the calibrated 10x8 major square metric chart band
    float inX = smoothstep(X_GRID_MIN - pxPaper, X_GRID_MIN + pxPaper, pPaper.x)
              * (1.0 - smoothstep(X_GRID_MAX - pxPaper, X_GRID_MAX + pxPaper, pPaper.x));
    float inY = smoothstep(Y_GRID_BOT - pxPaper, Y_GRID_BOT + pxPaper, pPaper.y)
              * (1.0 - smoothstep(Y_GRID_TOP - pxPaper, Y_GRID_TOP + pxPaper, pPaper.y));
    float inChart = inX * inY;

    // Delicate whisper-tinted diagnostic chart paper wash (0.8% cleaner clinical paper zone separation, zero box!)
    col = mix(col, col * vec3(0.996, 0.992, 0.995), inChart * 0.55);

    // 1mm hairline minor grid (5 divisions per major 5mm square)
    vec2 dMinor   = abs(fract(pPaper * 5.0 + 0.5) - 0.5) * 0.20;
    float covMin  = max(dofLineCov(dMinor.x, 0.0056, pxPaper, blurPaper),
                        dofLineCov(dMinor.y, 0.0056, pxPaper, blurPaper)) * inChart;

    // 5mm major metric grid (every 1.0 unit)
    vec2 dMajor   = abs(fract(pPaper + 0.5) - 0.5);
    float covMaj  = max(dofLineCov(dMajor.x, 0.0110, pxPaper, blurPaper),
                        dofLineCov(dMajor.y, 0.0110, pxPaper, blurPaper)) * inChart;

    // Crisp horizontal chart top/bottom hairlines & channel divider rule (all aligned to 5mm major ruling)
    float dRuleTop = max(abs(pPaper.y - Y_GRID_TOP), max(abs(pPaper.x) - X_GRID_MAX, 0.0));
    float dRuleBot = max(abs(pPaper.y - Y_GRID_BOT), max(abs(pPaper.x) - X_GRID_MAX, 0.0));
    float dRuleDiv = max(abs(pPaper.y - Y_GRID_DIV), max(abs(pPaper.x) - X_GRID_MAX, 0.0));
    float covRules = max(max(dofLineCov(dRuleTop, 0.0138, pxPaper, blurPaper),
                             dofLineCov(dRuleBot, 0.0138, pxPaper, blurPaper)),
                             dofLineCov(dRuleDiv, 0.0130, pxPaper, blurPaper));

    // Subtle 0mV clinical baseline guide hairlines for Lead II & SpO2 inside chart
    float covBase = max(
      dofLineCov(abs(pPaper.y - Y_BASE_ECG),  0.0080, pxPaper, blurPaper) * 0.55,
      dofLineCov(abs(pPaper.y - Y_BASE_SPO2), 0.0074, pxPaper, blurPaper) * 0.48
    ) * inChart;

    // Calibrated Left & Right Vertical Flank Micro-Tick Margin Rulers (1mm fine + 5mm major + 0mV index ticks!)
    float flankDist = abs(pPaper.x) - X_GRID_MAX;
    float covTicks  = 0.0;
    if (flankDist > -0.02 && flankDist < 0.52 && pPaper.y >= Y_GRID_BOT - 0.04 && pPaper.y <= Y_GRID_TOP + 0.04) {
      float inTick1 = smoothstep(0.0, 0.012, flankDist) * (1.0 - smoothstep(0.145, 0.165, flankDist));
      float inTick5 = smoothstep(0.0, 0.012, flankDist) * (1.0 - smoothstep(0.285, 0.305, flankDist));
      float inIdx   = smoothstep(0.0, 0.012, flankDist) * (1.0 - smoothstep(0.415, 0.435, flankDist));
      float t1 = dofLineCov(dMinor.y, 0.0068, pxPaper, blurPaper) * inTick1 * 0.72;
      float t5 = dofLineCov(dMajor.y, 0.0118, pxPaper, blurPaper) * inTick5 * 0.95;
      float dIdx = min(abs(pPaper.y - Y_BASE_ECG), abs(pPaper.y - Y_BASE_SPO2));
      float tI = dofLineCov(dIdx, 0.0155, pxPaper, blurPaper) * inIdx;
      covTicks = max(max(t1, t5), tI);
    }

    // Subtle top & bottom 5mm time-axis registration ticks along chart horizontal borders
    float tbDist = max(pPaper.y - Y_GRID_TOP, Y_GRID_BOT - pPaper.y);
    if (tbDist > -0.02 && tbDist < 0.24 && abs(pPaper.x) <= X_GRID_MAX + 0.04) {
      float inTB = smoothstep(0.0, 0.012, tbDist) * (1.0 - smoothstep(0.145, 0.165, tbDist));
      float tTB  = dofLineCov(dMajor.x, 0.0108, pxPaper, blurPaper) * inTB * 0.85;
      covTicks   = max(covTicks, tTB);
    }

    // Calibrated cardiology rose-slate metric chart ink palette (distinct from n43_06 blue-slate crosshairs!)
    vec3 colMinor = vec3(0.805, 0.735, 0.768); // Delicate pale rose-slate 1mm hairline
    vec3 colMajor = vec3(0.685, 0.562, 0.612); // Authoritative calibrated rose-slate 5mm major grid
    vec3 colRule  = vec3(0.545, 0.468, 0.522); // Crisp clinical slate-rose channel boundary & micro-ticks

    col = mix(col, colMinor * studioLight, covMin   * 0.58);
    col = mix(col, colMajor * studioLight, covMaj   * 0.70);
    col = mix(col, colRule  * studioLight, covBase  * 0.36);
    col = mix(col, colRule  * studioLight, covRules * 0.74);
    col = mix(col, colRule  * studioLight, covTicks * 0.82);
  }

  // =========================================================================
  // 5) REAL-TIME ASYNCHRONOUS DUAL-CHANNEL SWEEP KINEMATICS (5 SWEEPS x 13 BEATS / 10s)
  //    Bit-exact SSIM == 1.0 seamless loop; 4 distinct cursor X & R-spike phases on f0/f60/f120/f180!
  // =========================================================================
  float sweepPos = SWEEPS_PER_LOOP * tLoop + SWEEP_U0;
  float sweepU   = fract(sweepPos);
  float sweepX   = X_TRACE_MIN + sweepU * X_TRACE_SPAN;
  float passCur  = floor(sweepPos);

  float hRespG, hRespB, hSpo2R;
  evalRespForPass(passCur + sweepU, hRespG, hRespB, hSpo2R);
  vec2 headEcgPos  = vec2(sweepX, ecgLeadIIPass(sweepX, passCur, hRespG, hRespB));
  vec2 headSpo2Pos = vec2(sweepX, spo2PlethPass(sweepX, passCur, hSpo2R));

  // Whisper-fine vertical synchronization optical filament linking Lead II & SpO2 write-heads in lockstep
  if (abs(pPaper.x - sweepX) < 0.14 && pPaper.y > headSpo2Pos.y - 0.45 && pPaper.y < headEcgPos.y + 0.45) {
    float dScan = abs(pPaper.x - sweepX);
    float scanLine = exp(-0.5 * (dScan * dScan) / (0.012 * 0.012)) * 0.18
                   + exp(-dScan / 0.046) * 0.06;
    float scanYEnv = smoothstep(headSpo2Pos.y - 0.45, headSpo2Pos.y + 0.12, pPaper.y)
                   * (1.0 - smoothstep(headEcgPos.y - 0.12, headEcgPos.y + 0.45, pPaper.y));
    vec3 scanCol = mix(vec3(0.03, 0.46, 0.50), vec3(0.78, 0.10, 0.22), smoothstep(headSpo2Pos.y, headEcgPos.y, pPaper.y));
    col = mix(col, scanCol, clamp(scanLine * scanYEnv, 0.0, 0.22));
  }

  // =========================================================================
  // 6) LAYER 2: LOW-PROFILE PHYSICAL CONTACT SHADOWS & WRITE-HEAD OPTICAL BOUNCE
  // =========================================================================
  vec2 shOffEcg  = -(Ldir.xy / Ldir.z) * H_ECG;
  vec2 shOffSpo2 = -(Ldir.xy / Ldir.z) * H_SPO2;

  // Channel 1 Lead II crisp low-profile cast contact shadow
  vec2 pShEcg = pPaper - shOffEcg;
  if (pShEcg.x > X_TRACE_MIN - 0.28 && pShEcg.x < X_TRACE_MAX + 0.28 &&
      pShEcg.y > Y_BASE_ECG - 1.15 && pShEcg.y < Y_BASE_ECG + 2.75) {
    float pIdxS, xMinS, xMaxS;
    selectPassWindow(pShEcg.x, sweepPos, sweepU, sweepX, pIdxS, xMinS, xMaxS);
    vec2 resSh   = ecgShadowDist(pShEcg, pIdxS, xMinS, xMaxS);
    float dTipSh = length(pShEcg - headEcgPos);
    float dEffSh = min(resSh.x, dTipSh);
    float xEffSh = (dTipSh < resSh.x) ? sweepX : resSh.y;
    vec2 swSh    = traceSweepMask(xEffSh, sweepU);
    float penU   = 0.042 + cocPaper * 0.055;
    float penS   = 0.098 + cocPaper * 0.090;
    float shAmt  = clamp((exp(-0.5 * (dEffSh * dEffSh) / (penU * penU)) * 0.66
                        + exp(-dEffSh / penS) * 0.34) * ((dTipSh < resSh.x) ? 1.0 : swSh.x), 0.0, 1.0);
    vec3 shTint  = mix(vec3(0.66, 0.65, 0.72), vec3(0.80, 0.54, 0.62), swSh.y * 0.60);
    col = mix(col, col * shTint, shAmt * 0.52);
  }

  // Channel 2 SpO2 tight low-profile cast contact shadow
  vec2 pShSpo2 = pPaper - shOffSpo2;
  if (pShSpo2.x > X_TRACE_MIN - 0.28 && pShSpo2.x < X_TRACE_MAX + 0.28 &&
      pShSpo2.y > Y_BASE_SPO2 - 0.50 && pShSpo2.y < Y_BASE_SPO2 + 1.95) {
    float pIdxS2, xMinS2, xMaxS2;
    selectPassWindow(pShSpo2.x, sweepPos, sweepU, sweepX, pIdxS2, xMinS2, xMaxS2);
    vec2 resSh2   = spo2PolyDist(pShSpo2, pIdxS2, xMinS2, xMaxS2);
    float dTipSh2 = length(pShSpo2 - headSpo2Pos);
    float dEffSh2 = min(resSh2.x, dTipSh2);
    float xEffSh2 = (dTipSh2 < resSh2.x) ? sweepX : resSh2.y;
    vec2 swSh2    = traceSweepMask(xEffSh2, sweepU);
    float penU2   = 0.036 + cocPaper * 0.050;
    float penS2   = 0.085 + cocPaper * 0.080;
    float shAmt2  = clamp((exp(-0.5 * (dEffSh2 * dEffSh2) / (penU2 * penU2)) * 0.66
                         + exp(-dEffSh2 / penS2) * 0.34) * ((dTipSh2 < resSh2.x) ? 1.0 : swSh2.x), 0.0, 1.0);
    vec3 shTint2  = mix(vec3(0.62, 0.72, 0.76), vec3(0.50, 0.73, 0.78), swSh2.y * 0.58);
    col = mix(col, col * shTint2, shAmt2 * 0.46);
  }

  // Soft arterial ruby & clinical-teal optical bounce pools on matte cotton paper beneath live write-heads
  float dBounceE = length(pPaper - (headEcgPos + shOffEcg * 0.22));
  if (dBounceE < 1.25) {
    float bE = exp(-dBounceE * 2.4) * 0.15 + exp(-dBounceE * 6.0) * 0.16;
    col = mix(col, col * vec3(1.03, 0.74, 0.80) + vec3(0.11, 0.008, 0.025), clamp(bE, 0.0, 0.36));
  }
  float dBounceS = length(pPaper - (headSpo2Pos + shOffSpo2 * 0.22));
  if (dBounceS < 1.05) {
    float bS = exp(-dBounceS * 2.7) * 0.14 + exp(-dBounceS * 6.5) * 0.12;
    col = mix(col, col * vec3(0.80, 0.97, 0.99) + vec3(0.005, 0.065, 0.072), clamp(bS, 0.0, 0.28));
  }

  // =========================================================================
  // 7) LAYER 3A: CO-HERO DEEP CLINICAL-TEAL (#0B7A82) SpO2 PLETHYSMOGRAPH WAVE (z = H_SPO2)
  //    Translucent Beer-Lambert systolic pulse fill + crisp optical teal trace & synchronized write-head!
  // =========================================================================
  if (pSpo2.x > X_TRACE_MIN - 0.28 && pSpo2.x < X_TRACE_MAX + 0.28 &&
      pSpo2.y > Y_BASE_SPO2 - 0.45 && pSpo2.y < Y_BASE_SPO2 + 1.95) {
    float pIdx2, xMin2, xMax2;
    selectPassWindow(pSpo2.x, sweepPos, sweepU, sweepX, pIdx2, xMin2, xMax2);

    // Subtle translucent Beer-Lambert clinical-teal under-curve pulse fill ribbon (zero heavy plastic flat fill!)
    float xFill = clamp(pSpo2.x, xMin2, xMax2);
    if (pSpo2.x >= xMin2 && pSpo2.x <= xMax2) {
      float uF = clamp((xFill - X_TRACE_MIN) / X_TRACE_SPAN, 0.0, 1.0);
      float dg, db, fSpo2R;
      evalRespForPass(pIdx2 + uF, dg, db, fSpo2R);
      float yPleth = spo2PlethPass(xFill, pIdx2, fSpo2R);
      if (pSpo2.y >= Y_BASE_SPO2 - 0.02 && pSpo2.y <= yPleth + 0.03) {
        vec2 swF     = traceSweepMask(xFill, sweepU);
        float topCut = 1.0 - smoothstep(yPleth - 0.02, yPleth + 0.02, pSpo2.y);
        float botCut = smoothstep(Y_BASE_SPO2 - 0.015, Y_BASE_SPO2 + 0.06, pSpo2.y);
        float hNorm  = clamp((pSpo2.y - Y_BASE_SPO2) / max(yPleth - Y_BASE_SPO2, 0.12), 0.0, 1.0);
        float fillOp = topCut * botCut * (0.038 + 0.175 * pow(hNorm, 1.45)) * swF.x;
        vec3 tealWash = evalBeerLambert(fillOp * 2.5, vec3(3.85, 0.48, 0.42));
        col = mix(col, col * tealWash, clamp(fillOp * 2.6, 0.0, 0.32));
      }
    }

    vec2 resS   = spo2PolyDist(pSpo2, pIdx2, xMin2, xMax2);
    vec2 swS    = traceSweepMask(resS.y, sweepU);
    float blurS = cocSpo2 * 0.048;
    float geomS = dofLineCov(resS.x, 0.0315, pxEcg, blurS);
    float coreS = dofLineCov(resS.x, 0.0125, pxEcg, blurS * 0.7) * (0.30 + 0.70 * swS.y);
    float haloS = exp(-resS.x / (0.072 + blurS * 1.3)) * (0.05 + 0.24 * swS.y) * swS.x;

    // Pure Beer-Lambert deep clinical-teal (#0B7A82) spectral absorption -> crisp emerald-teal trail at ALL alphas!
    float optDepthS = geomS * (0.20 + 2.05 * swS.x);
    vec3 transS     = evalBeerLambert(optDepthS, vec3(3.95, 0.62, 0.54));
    vec3 tealFresh  = vec3(0.003, 0.195, 0.228); // Deep surgical clinical teal (#0B7A82 linear)
    vec3 tealCore   = vec3(0.055, 0.540, 0.595); // Luminous optical teal filament centerline
    vec3 colViaS    = mix(col * transS, tealFresh, swS.y * 0.58);
    colViaS         = mix(colViaS, tealCore, coreS * swS.x * 0.55);

    float alphaS = geomS * clamp(0.28 + 0.72 * swS.x, 0.0, 1.0) * smoothstep(0.0, 0.10, swS.x);
    col = mix(col, vec3(0.03, 0.46, 0.50), clamp(haloS, 0.0, 0.28));
    col = mix(col, colViaS, clamp(alphaS, 0.0, 0.97));
  }

  // Synchronized Gaussian optical clinical-teal write-head at (sweepX, headSpo2Pos.y)
  float dHeadS = length(pSpo2 - headSpo2Pos);
  if (dHeadS < 0.85) {
    float bS = cocSpo2 * 0.044;
    float beadHalo = exp(-dHeadS / (0.160 + bS)) * 0.36;
    float beadGlow = exp(-pow(dHeadS / (0.078 + bS), 2.0)) * 0.92;
    float beadCore = exp(-pow(dHeadS / (0.032 + bS * 0.5), 2.0)) * 0.96;
    col = mix(col, vec3(0.03, 0.48, 0.52), beadHalo);
    col = mix(col, vec3(0.004, 0.26, 0.29), beadGlow);
    col = mix(col, vec3(0.86, 0.99, 0.99), beadCore);
  }

  // =========================================================================
  // 8) LAYER 3B: HERO ARTERIAL RUBY-CRIMSON (#C81632) LEAD II PQRST WAVEFORM (z = H_ECG)
  //    Beer-Lambert arterial ruby persistence fade -> zero muddy brown/taupe at any persistence alpha!
  // =========================================================================
  if (pEcg.x > X_TRACE_MIN - 0.28 && pEcg.x < X_TRACE_MAX + 0.28 &&
      pEcg.y > Y_BASE_ECG - 1.15 && pEcg.y < Y_BASE_ECG + 2.75) {
    float pIdx1, xMin1, xMax1;
    selectPassWindow(pEcg.x, sweepPos, sweepU, sweepX, pIdx1, xMin1, xMax1);
    vec2 resE   = ecgPolyDist(pEcg, pIdx1, xMin1, xMax1);
    vec2 swE    = traceSweepMask(resE.y, sweepU);
    float blurE = cocEcg * 0.036;

    // Bold, 100% uniform velvety diagnostic stroke across razor-steep QRS spikes
    float geomE     = dofLineCov(resE.x, 0.0385, pxEcg, blurE);
    float innerCore = dofLineCov(resE.x, 0.0150, pxEcg, blurE * 0.7) * (0.36 + 0.64 * swE.y);
    float haloE     = exp(-resE.x / (0.088 + blurE * 1.3)) * (0.05 + 0.28 * swE.y) * swE.x;

    // Pure Beer-Lambert arterial ruby-crimson (#C81632) absorption (G absorbed strongly, B < G -> pure cool crimson!)
    float optDepthE = geomE * (0.16 + 2.15 * swE.x);
    vec3 rubyTrans  = evalBeerLambert(optDepthE, vec3(0.35, 4.65, 2.85));
    vec3 rubyPure   = col * rubyTrans;
    vec3 rubyFresh  = vec3(0.575, 0.005, 0.033); // Arterial ruby-crimson (#C81632 linear body)
    vec3 rubyCore   = vec3(0.950, 0.085, 0.180); // Crisp optical crimson filament centerline
    vec3 traceCol   = mix(rubyPure, rubyFresh, swE.y * 0.60);
    traceCol        = mix(traceCol, rubyCore, innerCore * swE.x * 0.62);

    float alphaE = geomE * clamp(0.28 + 0.72 * swE.x, 0.0, 1.0) * smoothstep(0.0, 0.10, swE.x);
    col = mix(col, vec3(0.88, 0.09, 0.22), clamp(haloE, 0.0, 0.34));
    col = mix(col, traceCol, clamp(alphaE, 0.0, 0.99));
  }

  // Crisp Incandescent Arterial Ruby Optical Write-Head pinned pixel-exact on (sweepX, headEcgPos.y)
  float dHeadE = length(pEcg - headEcgPos);
  if (dHeadE < 1.25) {
    float bE = cocEcg * 0.036;
    float outerBloom = exp(-dHeadE / (0.26 + bE * 1.4)) * 0.28;
    float midRuby    = exp(-pow(dHeadE / (0.102 + bE), 2.0)) * 0.92;
    float hotCore    = exp(-pow(dHeadE / (0.042 + bE * 0.55), 2.0)) * 0.97;

    // Delicate precision micro-anisotropic clinical optical cross-glint
    vec2 dh = pEcg - headEcgPos;
    float flareH = exp(-abs(dh.x) * 3.8) * exp(-abs(dh.y) * 32.0) * 0.16;

    col = mix(col, vec3(0.90, 0.08, 0.21), clamp(outerBloom + flareH, 0.0, 0.42));
    col = mix(col, vec3(0.82, 0.014, 0.075), clamp(midRuby, 0.0, 0.96));
    col = mix(col, vec3(0.99, 0.91, 0.94), clamp(hotCore, 0.0, 0.96));
  }

  fragColor = vec4(daylightShoulder(col, px), 1.0);
}
`);
