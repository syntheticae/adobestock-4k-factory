import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { validateGlslWithGlslang } from './glsl-validator.js';
import { measureCambi } from './cambi-gate.js';
import { diffImages } from './pixel-diff.js';

function decodeRgb(pngPath, scale = null) {
  const vf = scale ? ['-vf', `scale=${scale}:flags=lanczos`] : [];
  const meta = JSON.parse(
    execFileSync(
      'ffprobe',
      ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'json', pngPath],
      { encoding: 'utf8' },
    ),
  );
  let { width, height } = meta.streams[0];
  if (scale) {
    const [sw, sh] = scale.split(':').map(Number);
    width = sw;
    height = sh;
  }
  const buf = execFileSync(
    'ffmpeg',
    ['-v', 'error', '-i', pngPath, ...vf, '-f', 'rawvideo', '-pix_fmt', 'rgb24', 'pipe:1'],
    { maxBuffer: width * height * 3 + 2 * 1024 * 1024 },
  );
  return { width, height, buf };
}

function srgbToLin(v) {
  const c = v / 255;
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}
function relLum(r, g, b) {
  return 0.2126 * srgbToLin(r) + 0.7152 * srgbToLin(g) + 0.0722 * srgbToLin(b);
}
function wcagContrast(L1, L2) {
  const hi = Math.max(L1, L2);
  const lo = Math.min(L1, L2);
  return (hi + 0.05) / (lo + 0.05);
}

const SAFE_EVAL_PRIMITIVES = new Set([
  'evalPureSunShaft', 'evalSpecularGlideBand', 'evalSplitMetalGlint',
  'evalRotatingButterflyAniso', 'evalRotatingRimGlint', 'evalFacetShimmerWave',
  'evalGrazingDomeArc', 'evalBeerLambert', 'evalFilamentGlow',
  'evalOpticalHalation', 'evalAnalogFilmOptics',
]);

export function boxDownscaleRgb({ width, height, buf }, factor = 2) {
  const ow = Math.max(1, Math.floor(width / factor));
  const oh = Math.max(1, Math.floor(height / factor));
  const out = Buffer.allocUnsafe(ow * oh * 3);
  const area = factor * factor;
  for (let y = 0; y < oh; y++) {
    const sy0 = y * factor;
    for (let x = 0; x < ow; x++) {
      const sx0 = x * factor;
      let r = 0, g = 0, b = 0;
      for (let dy = 0; dy < factor; dy++) {
        let row = ((sy0 + dy) * width + sx0) * 3;
        for (let dx = 0; dx < factor; dx++) {
          r += buf[row];
          g += buf[row + 1];
          b += buf[row + 2];
          row += 3;
        }
      }
      const oi = (y * ow + x) * 3;
      out[oi] = Math.round(r / area);
      out[oi + 1] = Math.round(g / area);
      out[oi + 2] = Math.round(b / area);
    }
  }
  return { width: ow, height: oh, buf: out };
}

export function quadrantPairLumaDiff({ width, height, buf }, qA, qB) {
  const cw = Math.floor(width / 2);
  const ch = Math.floor(height / 2);
  const oxA = (qA % 2) * cw, oyA = Math.floor(qA / 2) * ch;
  const oxB = (qB % 2) * cw, oyB = Math.floor(qB / 2) * ch;
  const diffs = [];
  let sum = 0;
  for (let y = 52; y < ch - 4; y += 2) {
    for (let x = 4; x < cw - 4; x += 2) {
      const iA = ((oyA + y) * width + (oxA + x)) * 3;
      const iB = ((oyB + y) * width + (oxB + x)) * 3;
      const lA = 0.299 * buf[iA] + 0.587 * buf[iA + 1] + 0.114 * buf[iA + 2];
      const lB = 0.299 * buf[iB] + 0.587 * buf[iB + 1] + 0.114 * buf[iB + 2];
      const d = Math.abs(lA - lB);
      diffs.push(d);
      sum += d;
    }
  }
  diffs.sort((a, b) => a - b);
  const mean = diffs.length ? sum / diffs.length : 0;
  const p98 = diffs.length ? diffs[Math.floor(diffs.length * 0.98)] : 0;
  return { mean: Number(mean.toFixed(3)), p98: Number(p98.toFixed(3)) };
}

function laplacianHF({ width, height, buf }) {
  let sum = 0;
  let cnt = 0;
  for (let y = 1; y < height - 1; y += 2) {
    for (let x = 1; x < width - 1; x += 2) {
      const idx = (y * width + x) * 3;
      const c = 0.299 * buf[idx] + 0.587 * buf[idx + 1] + 0.114 * buf[idx + 2];
      const l = 0.299 * buf[idx - 3] + 0.587 * buf[idx - 2] + 0.114 * buf[idx - 1];
      const r = 0.299 * buf[idx + 3] + 0.587 * buf[idx + 4] + 0.114 * buf[idx + 5];
      const u = 0.299 * buf[idx - width * 3] + 0.587 * buf[idx - width * 3 + 1] + 0.114 * buf[idx - width * 3 + 2];
      const d = 0.299 * buf[idx + width * 3] + 0.587 * buf[idx + width * 3 + 1] + 0.114 * buf[idx + width * 3 + 2];
      sum += Math.abs(4 * c - l - r - u - d);
      cnt++;
    }
  }
  return sum / Math.max(1, cnt);
}

export function lintGlslSource(glsl, { profile = 'pbr_loop' } = {}) {
  const errors = [];
  const warnings = [];
  const src = String(glsl || '');
  const isProgressive = profile === 'progressive_utility' || /\/\/\s*non-loop-progressive\b/i.test(src);

  if (!src.includes('#version 300 es')) errors.push('Missing #version 300 es header');
  if (!/\buFlipY\b/.test(src)) errors.push('Missing uFlipY uniform (prevents upside-down MP4 output)');

  // Detect non-integer phase multipliers inside sin/cos/fract (breaks SSIM == 1.0 seamless loop!)
  const lines = src.split(/\r?\n/);
  if (!isProgressive) {
    lines.forEach((rawLine, i) => {
      const line = rawLine.replace(/\/\/.*$/, '');
      if (/cyclic-symmetry/i.test(rawLine)) return;
      const mulMatch = line.match(/\b(?:uPhase|phase)\s*\*\s*([0-9]*\.[0-9]+)\b/)
        || line.match(/\b([0-9]*\.[0-9]+)\s*\*\s*(?:uPhase|phase)\b/);
      if (mulMatch) {
        const num = Number(mulMatch[1]);
        if (Number.isFinite(num) && Math.abs(num - Math.round(num)) > 1e-4) {
          errors.push(`Line ${i + 1}: Non-integer phase multiplier (${num}) breaks exact 2pi loop SSIM==1.0`);
        }
      }
      const divMatch = line.match(/\b(?:uPhase|phase)\s*\/\s*([0-9]+(?:\.[0-9]+)?)\b/);
      if (divMatch && !/\/\s*TAU\b/.test(line)) {
        warnings.push(`Line ${i + 1}: Division on uPhase (/${divMatch[1]}) — ensure exact rotational symmetry & add // cyclic-symmetry`);
      }
    });
  }

  // Detect duplicate heavy shade*() (>=3x) or custom eval*() (>=4x) calls inside main() (ANGLE/SwiftShader LLVM inline spill!)
  const mainIdx = src.indexOf('void main()');
  if (mainIdx >= 0) {
    const mainBody = src.slice(mainIdx);
    const callCounts = {};
    for (const m of mainBody.matchAll(/\b((?:shade|eval)[A-Za-z0-9_]*)\s*\(/g)) {
      const fn = m[1];
      if (SAFE_EVAL_PRIMITIVES.has(fn)) continue;
      callCounts[fn] = (callCounts[fn] || 0) + 1;
    }
    for (const [fn, count] of Object.entries(callCounts)) {
      const isShade = fn.startsWith('shade');
      if ((isShade && count >= 3) || (!isShade && count >= 4)) {
        warnings.push(`LLVM spill risk: ${fn}() is called ${count}x inside main() — refactor to single-dispatch (<= ${isShade ? '1-2x' : '2-3x'})`);
      }
    }
  }

  // Detect 3x3 Worley nested loops
  if (/for\s*\([^;]*-1\s*;[^)]*<=\s*1[^)]*\)[\s\S]{0,120}for\s*\([^;]*-1\s*;[^)]*<=\s*1[^)]*\)/.test(src)) {
    warnings.push('Nested 3x3 cellular loop detected — prefer 1x1 clamped cell cavity for 9x SwiftShader speedup');
  }

  // V3 Anti-Stall: strip comments before structural shader checks
  const stripped = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');

  // Hard error: full-frame high-frequency gyroid/domain-warp raymarching loop (>= 28 steps)
  const hasLongLoop = /for\s*\(\s*int\s+\w+\s*=\s*0\s*;\s*\w+\s*<\s*(?:2[89]|[3-9]\d|\d{3,})\b/.test(stripped);
  const hasGyroidFn = /\b(?:gyroid\w*|gyVal)\s*\(/i.test(stripped)
    || /sin\s*\([^)]+\)\s*\*\s*cos\s*\([^)]+\)\s*\+\s*sin\s*\(/.test(stripped);
  const hasGyroidInSdf = /\b(?:sd[A-Z]\w*|map\w*)\s*\([\s\S]{0,1400}(?:\b(?:gyroid\w*|gyVal)\s*\(|sin\s*\([^)]+\)\s*\*\s*cos\s*\([^)]+\)\s*\+\s*sin\s*\()/.test(stripped)
    || /\bt(?:Ray)?\s*\+=\s*max\s*\(/.test(stripped);
  if (hasLongLoop && hasGyroidFn && hasGyroidInSdf && !/\/\/\s*bounded-corridor-sdf\b/i.test(src)) {
    errors.push('Full-frame high-frequency gyroid raymarching loop (>=28 steps) is banned on CPU SwiftShader (Lipschitz>1 / stall risk). Use O(1) analytical geometry or narrow-corridor smooth tubes with // bounded-corridor-sdf.');
  }

  // Hard error: multi-pass / backbuffer sampler2D
  if (/\buniform\s+sampler2D\s+\w+/.test(stripped) && !/\/\/\s*allow-texture\b/i.test(src)) {
    errors.push('Multi-pass / backbuffer sampler2D is disallowed in single-pass 4K WebGL2 factory (add // allow-texture only for approved static LUTs).');
  }

  // Warning: all trigonometric uPhase/phase references use even multipliers (>=2x) -> risk of T/2 repetition
  const trigPhaseMatches = isProgressive ? [] : [...stripped.matchAll(/(?:sin|cos|fract)\s*\(([^;\n)]*\b(?:uPhase|phase)\b[^;\n)]*)\)/g)];
  if (trigPhaseMatches.length > 0) {
    const hasEven = trigPhaseMatches.some((m) => /\b(?:uPhase|phase)\s*\*\s*(?:[2468]|\d*[02468])(?:\.0+)?\b|\b(?:[2468]|\d*[02468])(?:\.0+)?\s*\*\s*(?:uPhase|phase)\b/.test(m[1]));
    const hasOddOrUnit = trigPhaseMatches.some((m) => {
      const cleaned = m[1]
        .replace(/\b(?:uPhase|phase)\s*\*\s*(?:[2468]|\d*[02468])(?:\.0+)?\b/g, '')
        .replace(/\b(?:[2468]|\d*[02468])(?:\.0+)?\s*\*\s*(?:uPhase|phase)\b/g, '');
      return /\b(?:uPhase|phase)\b/.test(cleaned);
    });
    if (hasEven && !hasOddOrUnit) {
      warnings.push('All trigonometric uPhase/phase references use even harmonics (>=2x) — risk of visible T/2 loop repetition.');
    }
  }

  return { ok: errors.length === 0, errors, warnings };
}

export function auditBenchSpeed(bench, { maxSecPerFrame = 7.5, warnSecPerFrame = 5.0 } = {}) {
  if (!bench || typeof bench !== 'object') {
    return { ok: true, skipped: true, errors: [], warnings: [] };
  }
  const draftScale = Number(bench.draftScale ?? 1);
  if (Number.isFinite(draftScale) && draftScale > 0 && draftScale < 0.99) {
    return { ok: true, skipped: true, reason: 'draft-scale', draftScale, errors: [], warnings: [] };
  }
  const sec = Number(bench.secPerFrameEst ?? bench.secPerFrame);
  if (!Number.isFinite(sec) || sec <= 0) {
    return { ok: true, skipped: true, reason: 'missing-sec', errors: [], warnings: [] };
  }
  const errors = [];
  const warnings = [];
  if (sec > maxSecPerFrame) {
    errors.push(`Render speed ${sec}s/frame exceeds hard cap ${maxSecPerFrame}s/frame (target <= ${warnSecPerFrame}s/frame)`);
  } else if (sec > warnSecPerFrame) {
    warnings.push(`Render speed ${sec}s/frame exceeds target ${warnSecPerFrame}s/frame`);
  }
  return { ok: errors.length === 0, skipped: false, secPerFrame: sec, maxSecPerFrame, errors, warnings };
}

function measureWallAnisotropy({ width, height, buf }, roiNorm) {
  const x0 = Math.max(1, Math.round(width * roiNorm[0]));
  const x1 = Math.min(width - 2, Math.round(width * roiNorm[1]));
  const y0 = Math.max(1, Math.round(height * roiNorm[2]));
  const y1 = Math.min(height - 2, Math.round(height * roiNorm[3]));
  let sumDx = 0, sumDy = 0, cnt = 0;
  const rowMeans = [];
  for (let y = y0; y <= y1; y++) {
    let rowSum = 0, rowCnt = 0;
    for (let x = x0; x <= x1; x++) {
      const i = (y * width + x) * 3;
      const lum = 0.299 * buf[i] + 0.587 * buf[i + 1] + 0.114 * buf[i + 2];
      const ir = i + 3;
      const id = i + width * 3;
      const lumR = 0.299 * buf[ir] + 0.587 * buf[ir + 1] + 0.114 * buf[ir + 2];
      const lumD = 0.299 * buf[id] + 0.587 * buf[id + 1] + 0.114 * buf[id + 2];
      sumDx += Math.abs(lumR - lum);
      sumDy += Math.abs(lumD - lum);
      rowSum += lum;
      rowCnt++;
      cnt++;
    }
    rowMeans.push(rowSum / Math.max(1, rowCnt));
  }
  const meanDx = sumDx / Math.max(1, cnt);
  const meanDy = sumDy / Math.max(1, cnt);
  let maxDev = 0;
  for (let r = 8; r < rowMeans.length - 8; r++) {
    let localAvg = 0;
    for (let k = -8; k <= 8; k++) localAvg += rowMeans[r + k];
    localAvg /= 17;
    maxDev = Math.max(maxDev, Math.abs(rowMeans[r] - localAvg));
  }
  return {
    meanDx: Number(meanDx.toFixed(3)),
    meanDy: Number(meanDy.toFixed(3)),
    dyOverDx: Number((meanDy / Math.max(1e-4, meanDx)).toFixed(2)),
    detrendedRowRange: Number((maxDev * 2).toFixed(2)),
  };
}

function measureMetalRange({ width, height, buf }, roiNorm) {
  const x0 = Math.max(0, Math.round(width * roiNorm[0]));
  const x1 = Math.min(width - 1, Math.round(width * roiNorm[1]));
  const y0 = Math.max(0, Math.round(height * roiNorm[2]));
  const y1 = Math.min(height - 1, Math.round(height * roiNorm[3]));
  const rowPeaks = [];
  for (let y = y0; y <= y1; y += 2) {
    let peak = 0;
    for (let x = x0; x <= x1; x++) {
      const i = (y * width + x) * 3;
      const lum = 0.299 * buf[i] + 0.587 * buf[i + 1] + 0.114 * buf[i + 2];
      if (lum > peak) peak = lum;
    }
    rowPeaks.push(peak);
  }
  rowPeaks.sort((a, b) => a - b);
  const p05 = rowPeaks[Math.floor(rowPeaks.length * 0.05)] || 0;
  const p95 = rowPeaks[Math.floor(rowPeaks.length * 0.95)] || 0;
  return {
    minP05: Number(p05.toFixed(1)),
    maxP95: Number(p95.toFixed(1)),
    ratio: Number((p95 / Math.max(1, p05)).toFixed(2)),
  };
}

export function auditProofPixels({
  stillPath,
  stripPath,
  mode = 'dark',
  profile = 'pbr_loop',
  overlayBg = 'none',
  loop = true,
  highkey = false,
  monochrome = false,
  copyBox = [0.22, 0.78, 0.14, 0.86],
  wallRoi = null,
  metalRoi = null,
}) {
  const still = decodeRgb(stillPath);
  const { width, height, buf } = still;
  let clip252 = 0, ymin = 255, ymax = 0, sumY = 0, sumSat = 0, activePx = 0;
  const totalPx = width * height;
  const lumaHist = new Uint32Array(256);
  for (let i = 0; i < buf.length; i += 3) {
    const r = buf[i], g = buf[i + 1], b = buf[i + 2];
    const y = 0.299 * r + 0.587 * g + 0.114 * b;
    const yi = Math.max(0, Math.min(255, Math.round(y)));
    lumaHist[yi]++;
    if (y >= 16) activePx++;
    if (r > 252 || g > 252 || b > 252) clip252++;
    if (y < ymin) ymin = y;
    if (y > ymax) ymax = y;
    sumY += y;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
    sumSat += mx > 0 ? (mx - mn) / mx : 0;
  }
  const histPercentile = (pct) => {
    const target = totalPx * pct;
    let acc = 0;
    for (let v = 0; v < 256; v++) {
      acc += lumaHist[v];
      if (acc >= target) return v;
    }
    return 255;
  };
  const p05Luma = histPercentile(0.05);
  const p95Luma = histPercentile(0.95);
  const p98Luma = histPercentile(0.98);
  const activePixelsPct = Number(((activePx / Math.max(1, totalPx)) * 100).toFixed(2));

  const isPortrait = height > width;
  const s1080 = (width >= 4 && height >= 4)
    ? boxDownscaleRgb(still, 2)
    : decodeRgb(stillPath, isPortrait ? '1080:1920' : '1920:1080');
  const s540 = (s1080.width >= 4 && s1080.height >= 4)
    ? boxDownscaleRgb(s1080, 2)
    : decodeRgb(stillPath, isPortrait ? '540:960' : '960:540');
  const hf4k = Number(laplacianHF(still).toFixed(2));
  const hf1080 = Number(laplacianHF(s1080).toFixed(2));
  const hf540 = Number(laplacianHF(s540).toFixed(2));

  const strip = decodeRgb(stripPath);
  const q02Diff = quadrantPairLumaDiff(strip, 0, 2);
  const q13Diff = quadrantPairLumaDiff(strip, 1, 3);
  const q01Diff = quadrantPairLumaDiff(strip, 0, 1);
  const q12Diff = quadrantPairLumaDiff(strip, 1, 2);
  const q23Diff = quadrantPairLumaDiff(strip, 2, 3);
  const cw = strip.width / 2;
  const ch = strip.height / 2;
  const whiteLum = relLum(255, 255, 255);
  const darkLum = relLum(0x1e, 0x1a, 0x17);
  const textLum = mode === 'light' ? darkLum : whiteLum;
  const qMeans = [], qP05s = [], qP95s = [], qWcagP05 = [], qCenterMean = [], qCenterStd = [];

  for (let q = 0; q < 4; q++) {
    const ox = (q % 2) * cw;
    const oy = Math.floor(q / 2) * ch;
    const ys = [], copyWcag = [], cYs = [];
    const x0 = Math.round(cw * copyBox[0]), x1 = Math.round(cw * copyBox[1]);
    const y0 = Math.round(ch * copyBox[2]), y1 = Math.round(ch * copyBox[3]);
    for (let y = 52; y < ch - 4; y++) {
      for (let x = 4; x < cw - 4; x++) {
        const idx = ((oy + y) * strip.width + (ox + x)) * 3;
        const r = strip.buf[idx], g = strip.buf[idx + 1], b = strip.buf[idx + 2];
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        ys.push(lum);
        if (x >= x0 && x <= x1 && y >= y0 && y <= y1) {
          cYs.push(lum);
          const rl = relLum(r, g, b);
          const cVal = mode === 'vibrant'
            ? Math.max(wcagContrast(rl, whiteLum), wcagContrast(rl, darkLum))
            : wcagContrast(rl, textLum);
          copyWcag.push(cVal);
        }
      }
    }
    ys.sort((a, b) => a - b);
    copyWcag.sort((a, b) => a - b);
    const mean = ys.reduce((a, b) => a + b, 0) / Math.max(1, ys.length);
    const cMean = cYs.reduce((a, b) => a + b, 0) / Math.max(1, cYs.length);
    const cVar = cYs.reduce((a, b) => a + (b - cMean) ** 2, 0) / Math.max(1, cYs.length);
    qMeans.push(Number(mean.toFixed(2)));
    qP05s.push(Number((ys[Math.floor(ys.length * 0.05)] || 0).toFixed(2)));
    qP95s.push(Number((ys[Math.floor(ys.length * 0.95)] || 0).toFixed(2)));
    qWcagP05.push(Number((copyWcag[Math.floor(copyWcag.length * 0.05)] || 0).toFixed(2)));
    qCenterMean.push(Number(cMean.toFixed(2)));
    qCenterStd.push(Number(Math.sqrt(cVar).toFixed(2)));
  }

  const mAvg = qMeans.reduce((a, b) => a + b, 0) / 4;
  const parityMeanPct = Number(((Math.max(...qMeans.map((v) => Math.abs(v - mAvg))) / Math.max(0.1, mAvg)) * 100).toFixed(2));
  const pAvg = qP95s.reduce((a, b) => a + b, 0) / 4;
  const parityP95Pct = Number(((Math.max(...qP95s.map((v) => Math.abs(v - pAvg))) / Math.max(0.1, pAvg)) * 100).toFixed(2));

  const wallAnisotropy = wallRoi ? measureWallAnisotropy(still, wallRoi) : null;
  const metalDynamicRange = metalRoi ? measureMetalRange(still, metalRoi) : null;

  const clip252Pct = Number(((clip252 / totalPx) * 100).toFixed(4));
  const errors = [];
  const warnings = [];
  const isVfx = profile === 'vfx_overlay';
  const isProgressive = profile === 'progressive_utility';
  const isLumaMatte = overlayBg === 'luma_matte';

  if (isLumaMatte) {
    const stripMinP05 = Math.min(...qP05s);
    const stripMaxP95 = Math.max(...qP95s);
    if (stripMinP05 > 5.0 || stripMaxP95 < 245.0) {
      errors.push(`Luma matte dynamic range incomplete across strip: minP05=${stripMinP05} (<=5), maxP95=${stripMaxP95} (>=245)`);
    }
  } else {
    const clipCap = isVfx ? 0.35 : 0.05;
    if (clip252Pct >= clipCap) errors.push(`Highlight clipping ${clip252Pct}% >= ${clipCap}%`);
  }

  if (isVfx) {
    if (overlayBg === 'black' && p05Luma > 3.0) {
      errors.push(`VFX black overlay floor too bright: p05Luma=${p05Luma} > 3.0 (must be pure #000000 for Screen blend)`);
    }
    if (p98Luma < 90 || activePixelsPct < 1.5) {
      errors.push(`VFX overlay energy too low: p98Luma=${p98Luma} (>=90), activePixels=${activePixelsPct}% (>=1.5%)`);
    }
    if (loop !== false && ((q02Diff.mean < 1.0 && q02Diff.p98 < 4.0) || (q13Diff.mean < 1.0 && q13Diff.p98 < 4.0))) {
      errors.push(`T/2 half-period loop repetition detected (Q0-Q2 mean=${q02Diff.mean}/p98=${q02Diff.p98}, Q1-Q3 mean=${q13Diff.mean}/p98=${q13Diff.p98})`);
    }
  } else if (isProgressive) {
    const adjMeans = [q01Diff.mean, q12Diff.mean, q23Diff.mean];
    const movingSteps = adjMeans.filter((m) => m >= 0.5).length;
    if (movingSteps < 2) {
      errors.push(`Progressive utility appears frozen across 4-frame strip: adjacent diffs=[${adjMeans.join(', ')}] (need >=2 steps >=0.5)`);
    }
  } else {
    const minWcag = mode === 'vibrant' ? 4.5 : (mode === 'light' ? 9.0 : 10.0);
    if (qWcagP05.some((v) => v < minWcag)) errors.push(`Copy-space WCAG p05 [${qWcagP05.join(', ')}] below ${minWcag}:1`);
    if (parityMeanPct > 7.5) errors.push(`4-quadrant mean parity ${parityMeanPct}% > 7.5%`);
    if (parityP95Pct > 11.0) warnings.push(`4-quadrant p95 parity ${parityP95Pct}% > 11.0%`);
    if (qCenterStd.some((v) => v < 3.5)) warnings.push(`Low copy-space texture variance qCenterStd=[${qCenterStd.join(', ')}] (risk of flat void)`);
    if ((q02Diff.mean < 1.0 && q02Diff.p98 < 4.0) || (q13Diff.mean < 1.0 && q13Diff.p98 < 4.0)) {
      errors.push(`T/2 half-period loop repetition detected (Q0-Q2 mean=${q02Diff.mean}/p98=${q02Diff.p98}, Q1-Q3 mean=${q13Diff.mean}/p98=${q13Diff.p98})`);
    }
    if (mode === 'light' && highkey) {
      const meanYVal = sumY / Math.max(1, totalPx);
      const meanSatVal = sumSat / Math.max(1, totalPx);
      if (p98Luma < 238) {
        errors.push(`High-key light scene too dull/dim: p98Luma=${p98Luma} < 238 (must reach crisp luminous white 238-251 without clipping)`);
      }
      if (meanYVal < 210) {
        errors.push(`High-key light scene gloomy/gray: meanY=${meanYVal.toFixed(2)} < 210`);
      }
      if (!monochrome && meanSatVal < 0.012) {
        errors.push(`High-key light scene lacks optical life/tint: dead grayscale meanSat=${meanSatVal.toFixed(4)} < 0.012`);
      }
    }
  }

  if (hf540 > hf4k * 3.0 && hf540 > 12.0) warnings.push(`Potential downscale moire: hf4k=${hf4k} -> hf540=${hf540}`);
  if (wallAnisotropy && (wallAnisotropy.dyOverDx > 1.45 || wallAnisotropy.detrendedRowRange > 5.5)) {
    errors.push(`Wall scanline/corduroy chatter: dy/dx=${wallAnisotropy.dyOverDx}, rowRange=${wallAnisotropy.detrendedRowRange}`);
  }
  if (metalDynamicRange && metalDynamicRange.ratio < 3.0) {
    errors.push(`Low metal tonal range ${metalDynamicRange.ratio}x < 3.0x (increase specular/aniso contrast or motivated key light)`);
  }

  return {
    ok: errors.length === 0,
    errors,
    warnings,
    metrics: {
      profile,
      overlayBg,
      mode,
      clip252Pct,
      ymin: Number(ymin.toFixed(2)),
      ymax: Number(ymax.toFixed(2)),
      p05Luma,
      p95Luma,
      p98Luma,
      activePixelsPct,
      meanY: Number((sumY / totalPx).toFixed(2)),
      meanSat: Number((sumSat / totalPx).toFixed(4)),
      qMeans,
      qP05s,
      qP95s,
      parityMeanPct,
      parityP95Pct,
      qWcagP05,
      qCenterMean,
      qCenterStd,
      hf4k,
      hf1080,
      hf540,
      tHalfDiffQ02: q02Diff.mean,
      tHalfDiffQ13: q13Diff.mean,
      tHalfP98Q02: q02Diff.p98,
      tHalfP98Q13: q13Diff.p98,
      adjacentQuadDiffs: [q01Diff.mean, q12Diff.mean, q23Diff.mean],
      ...(wallAnisotropy ? { wallAnisotropy } : {}),
      ...(metalDynamicRange ? { metalDynamicRange } : {}),
    },
  };
}

function parseBox(raw) {
  if (!raw) return null;
  const nums = String(raw).split(',').map(Number);
  if (nums.length !== 4 || nums.some((n) => !Number.isFinite(n))) {
    throw new Error(`Invalid ROI box "${raw}" (expected x0,x1,y0,y1)`);
  }
  return nums;
}

function parseCli(argv) {
  const a = {
    scene: '', still: '', strip: '', mode: '', profile: '', overlayBg: '', highkey: false, monochrome: false,
    copyBox: [0.22, 0.78, 0.14, 0.86],
    wallRoi: null, metalRoi: null, lintOnly: false, benchPath: '', maxSecPerFrame: 7.5,
    diffA: '', diffB: '', diffOut: '', maxDiffPct: 1.5,
  };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    if (k === '--scene') a.scene = argv[++i];
    else if (k === '--still') a.still = argv[++i];
    else if (k === '--strip') a.strip = argv[++i];
    else if (k === '--mode') a.mode = argv[++i];
    else if (k === '--profile') a.profile = argv[++i];
    else if (k === '--overlay-bg') a.overlayBg = argv[++i];
    else if (k === '--highkey') a.highkey = true;
    else if (k === '--monochrome') a.monochrome = true;
    else if (k === '--copy-box') a.copyBox = parseBox(argv[++i]);
    else if (k === '--wall-roi') a.wallRoi = parseBox(argv[++i]);
    else if (k === '--metal-roi') a.metalRoi = parseBox(argv[++i]);
    else if (k === '--lint-only') a.lintOnly = true;
    else if (k === '--bench') a.benchPath = argv[++i];
    else if (k === '--max-sec-per-frame') a.maxSecPerFrame = Number(argv[++i]);
    else if (k === '--diff') { a.diffA = argv[++i]; a.diffB = argv[++i]; }
    else if (k === '--diff-out') a.diffOut = argv[++i];
    else if (k === '--max-diff-pct') a.maxDiffPct = Number(argv[++i]);
  }
  return a;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const a = parseCli(process.argv.slice(2));
  if (!a.scene && (!a.still || !a.strip) && (!a.diffA || !a.diffB) && !a.benchPath) {
    console.error('Usage: node forensic-gate.js [--scene <scene.js>] [--still <png> --strip <png>] [--bench <bench.json> --max-sec-per-frame 7.5] [--diff <imgA> <imgB> --diff-out <png>] [--profile pbr_loop|vfx_overlay|progressive_utility] [--overlay-bg black|luma_matte|none] [--mode dark|light|vibrant] [--copy-box x0,x1,y0,y1] [--wall-roi ...] [--metal-roi ...] [--lint-only]');
    process.exit(1);
  }
  (async () => {
    let staticLint = null;
    let glslang = null;
    let sceneMeta = {};
    if (a.scene) {
      const mod = await import(pathToFileURL(path.resolve(a.scene)).href);
      sceneMeta = mod.SCENE_META || {};
      const shaderSrc = mod.FRAGMENT_SHADER || '';
      const effProfile = a.profile || sceneMeta.profile || 'pbr_loop';
      staticLint = lintGlslSource(shaderSrc, { profile: effProfile });
      glslang = validateGlslWithGlslang(shaderSrc);
    }
    const effProfile = a.profile || sceneMeta.profile || 'pbr_loop';
    const effMode = a.mode || sceneMeta.mode || 'dark';
    const effOverlayBg = a.overlayBg || sceneMeta.overlayBg || (effProfile === 'vfx_overlay' ? 'black' : 'none');
    const effLoop = sceneMeta.loop !== false;
    const effHighkey = Boolean(a.highkey || sceneMeta.highkey);
    const effMonochrome = Boolean(a.monochrome || sceneMeta.monochrome);
    let pixels = null;
    let cambi = null;
    if (!a.lintOnly && a.still && a.strip) {
      pixels = auditProofPixels({
        stillPath: path.resolve(a.still),
        stripPath: path.resolve(a.strip),
        mode: effMode,
        profile: effProfile,
        overlayBg: effOverlayBg,
        loop: effLoop,
        highkey: effHighkey,
        monochrome: effMonochrome,
        copyBox: a.copyBox,
        wallRoi: a.wallRoi,
        metalRoi: a.metalRoi,
      });
      cambi = measureCambi(path.resolve(a.still), { maxCambi: 5.0 });
    }
    let bench = null;
    if (a.benchPath) {
      const benchData = JSON.parse(fs.readFileSync(path.resolve(a.benchPath), 'utf8'));
      bench = auditBenchSpeed(benchData, { maxSecPerFrame: a.maxSecPerFrame });
    }
    let pixelDiff = null;
    if (a.diffA && a.diffB) {
      pixelDiff = diffImages(a.diffA, a.diffB, { maxDiffPct: a.maxDiffPct, outDiffPath: a.diffOut });
    }
    const errors = [
      ...(staticLint?.errors || []),
      ...(glslang && !glslang.ok ? glslang.errors : []),
      ...(pixels?.errors || []),
      ...(cambi && !cambi.skipped && !cambi.ok ? [cambi.error || `CAMBI banding ${cambi.cambiMax} > ${cambi.maxCambi}`] : []),
      ...(bench && !bench.ok ? bench.errors : []),
      ...(pixelDiff && !pixelDiff.ok ? [pixelDiff.error || `Pixel diff ${pixelDiff.diffPct}% > ${pixelDiff.maxDiffPct}%`] : []),
    ];
    const warnings = [
      ...(staticLint?.warnings || []),
      ...(pixels?.warnings || []),
      ...(bench?.warnings || []),
      ...(cambi && !cambi.skipped && cambi.ok && cambi.cambiMax > 3.0 ? [`Elevated CAMBI banding ${cambi.cambiMax} (> 3.0)`] : []),
    ];
    const report = { pass: errors.length === 0, errors, warnings, staticLint, glslang, cambi, bench, pixelDiff, pixels: pixels?.metrics || null };
    console.log(JSON.stringify(report, null, 2));
    if (!report.pass) process.exit(1);
  })().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
