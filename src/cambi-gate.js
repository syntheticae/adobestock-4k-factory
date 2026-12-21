import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

let cachedHasLibvmaf = null;

export function escapeFilterPath(filePath) {
  return String(filePath)
    .replace(/\\/g, '/')
    .replace(/:/g, '\\:')
    .replace(/'/g, "'\\\\\\''");
}

export function parseCambiLog(rawText) {
  let parsed;
  try {
    parsed = JSON.parse(String(rawText || ''));
  } catch (err) {
    return { ok: false, cambiMean: null, cambiMax: null, error: `Invalid libvmaf JSON: ${err.message}` };
  }
  const cambi = parsed?.pooled_metrics?.cambi;
  if (!cambi || !Number.isFinite(cambi.mean) || !Number.isFinite(cambi.max)) {
    return { ok: false, cambiMean: null, cambiMax: null, error: 'Missing numeric pooled_metrics.cambi in libvmaf log' };
  }
  return {
    ok: true,
    cambiMean: Number(cambi.mean.toFixed(4)),
    cambiMax: Number(cambi.max.toFixed(4)),
  };
}

export function hasFfmpegLibvmaf() {
  if (cachedHasLibvmaf !== null) return cachedHasLibvmaf;
  const r = spawnSync('ffmpeg', ['-hide_banner', '-filters'], { encoding: 'utf8', timeout: 10000 });
  const text = `${r.stdout || ''}\n${r.stderr || ''}`;
  cachedHasLibvmaf = r.status === 0 && /\blibvmaf\b/.test(text);
  return cachedHasLibvmaf;
}

export function measureCambi(mediaPath, { maxCambi = 5.0, sampleStride = 30, forceNoLibvmaf = false } = {}) {
  if (forceNoLibvmaf || !hasFfmpegLibvmaf()) {
    return {
      available: false,
      skipped: true,
      ok: true,
      cambiMean: null,
      cambiMax: null,
      maxCambi,
      reason: 'FFmpeg build does not include libvmaf filter',
    };
  }

  const absMedia = path.resolve(mediaPath);
  if (!fs.existsSync(absMedia)) {
    return {
      available: true,
      skipped: false,
      ok: false,
      cambiMean: null,
      cambiMax: null,
      maxCambi,
      error: `Media file not found: ${absMedia}`,
    };
  }

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'cambi-'));
  const logPath = path.join(tmpDir, 'cambi.json');
  const escLog = escapeFilterPath(logPath);
  const isImage = /\.(png|jpg|jpeg|webp|bmp)$/i.test(absMedia);
  const preFilter = isImage
    ? 'format=yuv420p'
    : `select='not(mod(n\\,${Math.max(1, Math.round(sampleStride))}))',setpts=N/FRAME_RATE/TB,format=yuv420p`;
  const lavfi = `[0:v]${preFilter},split[ref][dist];[dist][ref]libvmaf=feature=name=cambi:n_threads=4:log_fmt=json:log_path='${escLog}'`;

  const t0 = Date.now();
  try {
    const r = spawnSync(
      'ffmpeg',
      ['-v', 'error', '-i', absMedia, '-lavfi', lavfi, '-f', 'null', '-'],
      { encoding: 'utf8', timeout: 60000 },
    );
    if (r.status !== 0 || !fs.existsSync(logPath)) {
      return {
        available: true,
        skipped: false,
        ok: false,
        cambiMean: null,
        cambiMax: null,
        maxCambi,
        error: (r.stderr || r.stdout || `ffmpeg libvmaf exited ${r.status}`).trim(),
      };
    }
    const parsedRes = parseCambiLog(fs.readFileSync(logPath, 'utf8'));
    if (!parsedRes.ok) {
      return {
        available: true,
        skipped: false,
        ok: false,
        cambiMean: null,
        cambiMax: null,
        maxCambi,
        error: parsedRes.error,
      };
    }
    return {
      available: true,
      skipped: false,
      ok: parsedRes.cambiMax <= maxCambi,
      cambiMean: parsedRes.cambiMean,
      cambiMax: parsedRes.cambiMax,
      maxCambi,
      elapsedMs: Date.now() - t0,
    };
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const argv = process.argv.slice(2);
  const media = argv.find((a) => !a.startsWith('--'));
  const maxIdx = argv.indexOf('--max-cambi');
  const maxCambi = maxIdx >= 0 ? Number(argv[maxIdx + 1]) : 5.0;
  if (!media) {
    console.error('Usage: node cambi-gate.js <video_or_png> [--max-cambi 5.0]');
    process.exit(1);
  }
  const res = measureCambi(media, { maxCambi });
  console.log(JSON.stringify(res, null, 2));
  if (!res.ok) process.exit(1);
}
