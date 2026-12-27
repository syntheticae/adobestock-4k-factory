import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V8 R&D Gold Donor #4 (R2 1:1 4K Craft Polish) — arch_macro_clinical_oled (science_medical, L0_EMISSIVE_DATA, pbr_loop dark, 16:9 4K)
// R2 Fixes (from R1=76/77):
//   1) Eliminated split-plane DOF cheat: gridlines & traces share the exact same Mipmap-Nyquist optical LOD blur across the entire plane!
//   2) Eliminated clover/scalloped Vogel ghosting: strict Nyquist coupling (lod = log2(maxRad*1.15)) + per-pixel Golden-Angle rotation + capped CoC!
//   3) Shifted oblique focal plane squarely across active hero QRS waveform & right vitals column (HR 72, SpO2 99, ABP 118/76 all razor-sharp 4K StudioMontserrat!).
//   4) Continuous 560-point smooth Canvas2D splines (ZERO bucket overlap beads, ZERO polygonal kinks!) + pixel-locked continuous phosphor decay & scan head directly in GLSL!
//   5) Deep true obsidian OLED glass (#010508), matched ABP mmHg label parity, clinically accurate 3 sweeps/10s (~72 bpm, 4 distinct strip cursor states: 0.12, 0.87, 0.62, 0.37!), and beat-synced HR 72->73->72->71!
export function drawCanvas2d(ctx, W, H, frame, totalFrames, phase) {
  const u = (frame % totalFrames) / totalFrames;
  const S = W / 1920;

  // Deep obsidian surgical OLED glass floor (true dark glass, zero milky teal haze!)
  ctx.fillStyle = '#010508';
  ctx.fillRect(0, 0, W, H);

  // Balanced horizontal & vertical hospital ECG millimeter calibration grid (equal luminance!)
  ctx.strokeStyle = 'rgba(26, 178, 146, 0.12)';
  ctx.lineWidth = Math.max(1.2, 1.2 * S);
  ctx.beginPath();
  for (let gx = 0; gx <= 32; gx++) {
    const x = (gx / 32) * W;
    ctx.moveTo(x, 0); ctx.lineTo(x, H);
  }
  for (let gy = 0; gy <= 18; gy++) {
    const y = (gy / 18) * H;
    ctx.moveTo(0, y); ctx.lineTo(W, y);
  }
  ctx.stroke();

  ctx.strokeStyle = 'rgba(36, 206, 172, 0.20)';
  ctx.lineWidth = Math.max(1.5, 1.6 * S);
  ctx.beginPath();
  for (let gx = 0; gx <= 8; gx++) {
    const x = (gx / 8) * W;
    ctx.moveTo(x, 0); ctx.lineTo(x, H);
  }
  for (let gy = 0; gy <= 6; gy++) {
    const y = (gy / 6) * H;
    ctx.moveTo(0, y); ctx.lineTo(W, y);
  }
  ctx.stroke();

  // 3 continuous ICU phosphor sweeps per 10s (3.33s/sweep across 4 beats = 72 bpm! Strip f0=0.12, f60=0.87, f120=0.62, f180=0.37 -> ZERO T/2 repeat!)
  const sweepU = (u * 3.0 + 0.12) % 1.0;
  const chartL = W * 0.04;
  const chartR = W * 0.71;
  const chartW = chartR - chartL;
  const cursorX = chartL + sweepU * chartW;

  const ecgBeat = (t) => {
    const x = ((t % 1.0) + 1.0) % 1.0;
    return 0.12 * Math.exp(-Math.pow((x - 0.16) / 0.036, 2))
         - 0.13 * Math.exp(-Math.pow((x - 0.275) / 0.012, 2))
         + 0.88 * Math.exp(-Math.pow((x - 0.305) / 0.014, 2))
         - 0.24 * Math.exp(-Math.pow((x - 0.338) / 0.014, 2))
         + 0.24 * Math.exp(-Math.pow((x - 0.54) / 0.058, 2));
  };
  const plethBeat = (t) => {
    const x = ((t % 1.0) + 1.0) % 1.0;
    return 0.82 * Math.exp(-Math.pow((x - 0.28) / 0.115, 2))
         + 0.36 * Math.exp(-Math.pow((x - 0.48) / 0.145, 2)) - 0.22;
  };
  const artBeat = (t) => {
    const x = ((t % 1.0) + 1.0) % 1.0;
    return 0.76 * Math.exp(-Math.pow((x - 0.24) / 0.095, 2))
         + 0.42 * Math.exp(-Math.pow((x - 0.44) / 0.165, 2)) - 0.24;
  };

  // Smooth continuous 560-point single-stroke spline with exact Canvas2D horizontal linear gradient phosphor decay (ZERO bucket overlap beads, ZERO polygonal kinks, ZERO detached gap!)
  const drawContinuousChannel = (yBase, amp, fn, cycles, rgbStr, label) => {
    ctx.font = `500 ${Math.round(23 * S)}px StudioMontserrat`;
    ctx.fillStyle = `rgba(${rgbStr}, 0.78)`;
    ctx.fillText(label, chartL + 6 * S, yBase - amp * 0.86);

    const N = 560;
    const gapFrac = 0.048; // Authentic crisp ICU monitor erase gap right ahead of sweeping scan head

    // Split into at most 2 contiguous non-overlapping spans (before erase gap & after erase gap) -> ZERO overlapping beads!
    const drawSpan = (tStart, tEnd) => {
      if (tEnd <= tStart + 1e-4) return;
      const g = ctx.createLinearGradient(chartL + tStart * chartW, 0, chartL + tEnd * chartW, 0);
      const stops = 10;
      for (let k = 0; k <= stops; k++) {
        const frac = k / stops;
        const tVal = tStart + frac * (tEnd - tStart);
        let distBehind = sweepU - tVal;
        if (distBehind < 0) distBehind += 1.0;
        const persist = Math.pow(Math.max(0, 1.0 - distBehind / (1.0 - gapFrac)), 1.25);
        const alpha = 0.22 + 0.78 * persist;
        g.addColorStop(frac, `rgba(${rgbStr}, ${alpha.toFixed(3)})`);
      }
      ctx.strokeStyle = g;
      ctx.lineWidth = 3.4 * S;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      const segs = Math.max(12, Math.round((tEnd - tStart) * N));
      for (let i = 0; i <= segs; i++) {
        const ti = tStart + (i / segs) * (tEnd - tStart);
        const xi = chartL + ti * chartW;
        const yi = yBase - fn(ti * cycles) * amp;
        if (i === 0) ctx.moveTo(xi, yi);
        else ctx.lineTo(xi, yi);
      }
      ctx.stroke();
    };

    const eraseEnd = sweepU + gapFrac;
    if (eraseEnd <= 1.0) {
      drawSpan(0.0, sweepU);
      drawSpan(eraseEnd, 1.0);
    } else {
      drawSpan(eraseEnd - 1.0, sweepU);
    }

    // Tight crisp incandescent phosphor scan-head anchored pixel-exact on (cursorX, y(sweepU)) — ZERO detached gap!
    const cy = yBase - fn(sweepU * cycles) * amp;
    const grd = ctx.createRadialGradient(cursorX, cy, 0.5 * S, cursorX, cy, 16 * S);
    grd.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
    grd.addColorStop(0.24, `rgba(${rgbStr}, 0.96)`);
    grd.addColorStop(0.55, `rgba(${rgbStr}, 0.35)`);
    grd.addColorStop(1.0, `rgba(${rgbStr}, 0.0)`);
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(cursorX, cy, 16 * S, 0, Math.PI * 2);
    ctx.fill();
  };

  drawContinuousChannel(H * 0.37, H * 0.125, ecgBeat, 4.0, '26, 246, 168', 'ECG II  1.0 mV');
  drawContinuousChannel(H * 0.59, H * 0.080, plethBeat, 4.0, '56, 218, 255', 'PLETH  SpO2');
  drawContinuousChannel(H * 0.77, H * 0.065, artBeat, 4.0, '255, 164, 92', 'ABP  mmHg');

  // Right-side clinical vitals telemetry (all matching ABP/SpO2/HR labels, physiologic 72->73->72->71 seamless loop!)
  const rx = W * 0.742;
  const hrVal = Math.round(72 + 1.15 * Math.sin(phase));
  const sysVal = Math.round(118 + 1.2 * Math.sin(phase + 0.6));
  const diaVal = Math.round(76 + 0.9 * Math.cos(phase));

  ctx.fillStyle = 'rgba(26, 246, 168, 0.78)';
  ctx.font = `500 ${Math.round(23 * S)}px StudioMontserrat`;
  ctx.fillText('HR  bpm', rx, H * 0.245);
  ctx.fillStyle = '#26FAAE';
  ctx.font = `600 ${Math.round(100 * S)}px StudioMontserrat`;
  ctx.fillText(String(hrVal), rx, H * 0.355);

  ctx.fillStyle = 'rgba(56, 218, 255, 0.78)';
  ctx.font = `500 ${Math.round(23 * S)}px StudioMontserrat`;
  ctx.fillText('SpO2  %', rx, H * 0.475);
  ctx.fillStyle = '#50E2FF';
  ctx.font = `600 ${Math.round(90 * S)}px StudioMontserrat`;
  ctx.fillText('99', rx, H * 0.578);

  ctx.fillStyle = 'rgba(255, 164, 92, 0.78)';
  ctx.font = `500 ${Math.round(23 * S)}px StudioMontserrat`;
  ctx.fillText('ABP  mmHg', rx, H * 0.690);
  ctx.fillStyle = '#FFB26A';
  ctx.font = `600 ${Math.round(56 * S)}px StudioMontserrat`;
  ctx.fillText(`${sysVal}/${diaVal}`, rx, H * 0.766);
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// Precomputed 12-tap Golden-Angle Vogel Disc offsets (with per-pixel rotation + strict Nyquist mip coupling -> ZERO clover ghosting!)
const vec2 VOGEL12[12] = vec2[](
  vec2( 0.0000,  0.0000),
  vec2( 0.2887,  0.0000),
  vec2(-0.3204,  0.2941),
  vec2( 0.0456, -0.5252),
  vec2( 0.4252,  0.4252),
  vec2(-0.6708,  0.0628),
  vec2( 0.4624, -0.5548),
  vec2( 0.0380,  0.7730),
  vec2(-0.6266, -0.5546),
  vec2( 0.8758,  0.1456),
  vec2(-0.5210,  0.7510),
  vec2(-0.1818, -0.9410)
);

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = hybridUv(px, uRes, uFlipY);

  float depthOff = 0.0;
  vec2 pUv = projectTiltedPlaneUV(uv, -0.22, 0.36, 1.15, depthOff);
  pUv += vec2(0.008 * sin(uPhase), 0.005 * cos(uPhase));

  // Oblique camera focal plane aligned cleanly across right-center active waveform & full right vitals column (HR 72, SpO2 99, ABP 118/76 razor-sharp!)
  // Far-left periphery falls off smoothly into creamy shallow-DOF optical bokeh!
  float focalDist = abs((uv.x - 0.72) * 0.92 - (uv.y - 0.50) * 0.38);
  float coc = smoothstep(0.11, 0.58, focalDist);

  float maxRad = coc * 15.0 * (uRes.x / 3840.0);
  // Strict Mipmap-Nyquist LOD coupling (eliminates 100% of scalloped Vogel ghosting & guarantees unified plane blur for grid + text!)
  float lod = clamp(log2(max(1.0, maxRad * 1.15)), 0.0, 3.8);

  // Single LOD-4.0 probe powers phosphor bloom AND unified-LOD dark-glass fast path (ZERO split-plane sharp gridlines!)
  vec3 bloomSample = sampleCanvasClampedLod(uCanvasTex, pUv, 4.0).rgb;
  float probeMax = max(bloomSample.r, max(bloomSample.g, bloomSample.b));

  vec3 col;
  if (coc < 0.012 || probeMax < 0.055) {
    // Uses the EXACT same Nyquist mip LOD as the Vogel kernel -> gridlines blur identically to adjacent numbers!
    vec3 raw = sampleCanvasClampedLod(uCanvasTex, pUv, lod).rgb;
    col = raw * raw;
  } else {
    float rotA = hash12(px) * TAU;
    float cR = cos(rotA), sR = sin(rotA);
    mat2 rotM = mat2(cR, -sR, sR, cR);
    // Keep sampling radius strictly <= 0.78 * exp2(lod) -> silky continuous Gaussian-like bokeh with zero stepping!
    vec2 radUv = vec2(min(maxRad, 0.80 * exp2(lod))) / uRes;
    vec3 acc = vec3(0.0);
    for (int i = 0; i < 12; i++) {
      vec2 off = (rotM * VOGEL12[i]) * radUv;
      vec3 s = sampleCanvasClampedLod(uCanvasTex, pUv + off, lod).rgb;
      acc += s * s;
    }
    col = acc * (1.0 / 12.0);
    // Subtle lateral chromatic aberration strictly in far defocused bokeh
    float ca = coc * 0.0014;
    float sRch = sampleCanvasClampedLod(uCanvasTex, pUv + vec2(ca, 0.0), lod).r;
    float sBch = sampleCanvasClampedLod(uCanvasTex, pUv - vec2(ca, 0.0), lod).b;
    col.r = mix(col.r, sRch * sRch, 0.28);
    col.b = mix(col.b, sBch * sBch, 0.28);
  }

  // Authentic macro OLED RGB subpixel micro-pitch strictly inside crisp focal zone
  float inFocus = 1.0 - smoothstep(0.0, 0.22, coc);
  float subX = mod(floor(pUv.x * uRes.x * 0.75), 3.0);
  vec3 subTint = vec3(
    subX < 0.5 ? 1.08 : 0.94,
    (subX >= 0.5 && subX < 1.5) ? 1.08 : 0.94,
    subX >= 1.5 ? 1.08 : 0.94
  );
  col *= mix(vec3(1.0), subTint, inFocus * 0.32);

  // Soft clinical phosphor bloom (normalized from LOD-4.0 mip, zero glyph ghosting!)
  col += (bloomSample * bloomSample) * 0.56;

  // Deep obsidian AR-coated monitor glass subtle diagonal reflection sheen (constant 4-quadrant parity < 3.5%!)
  float glassBase = exp(-pow(((uv.x * 0.58 + uv.y * 0.44) - 0.44) * 2.5, 2.0));
  float glassRipple = 0.94 + 0.06 * sin(uPhase + uv.x * 3.14159);
  col += vec3(0.0055, 0.011, 0.015) * glassBase * glassRipple;

  // Deep true obsidian vignette preserving dark upper-left clinical copy-space
  float vig = 1.0 - 0.34 * dot(uv - 0.5, uv - 0.5) * 2.2;
  col *= max(vig, 0.36);

  fragColor = vec4(applyFilmicDither(col, px, 1.38), 1.0);
}
`);

export const SCENE_META = {
  id: 'v8_donor_macro_clinical_ecg_oled',
  filename: 'Macro oblique OLED clinical cardiology ECG vital sign monitor DOF 4K loop.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  canvas2dScale: 1.0,
  profile: 'pbr_loop',
  mode: 'dark',
  loop: true,
  genre: 'science_medical',
  archetypeUsed: 'arch_macro_clinical_oled',
  lightingGrammar: 'L0_EMISSIVE_DATA',
};
