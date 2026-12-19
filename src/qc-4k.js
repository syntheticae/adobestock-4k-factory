import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { pathToFileURL } from 'node:url';

const execFileAsync = promisify(execFile);

export async function probe4kVideo(filePath) {
  const { stdout } = await execFileAsync(
    'ffprobe',
    [
      '-v', 'error',
      '-show_entries', 'stream=codec_type,codec_name,width,height,r_frame_rate,pix_fmt,bit_rate,nb_frames:format=duration,size',
      '-of', 'json',
      filePath,
    ],
    { maxBuffer: 4 * 1024 * 1024 },
  );
  const parsed = JSON.parse(stdout);
  const v = (parsed.streams || []).find((s) => s.codec_type === 'video') || {};
  const audioCount = (parsed.streams || []).filter((s) => s.codec_type === 'audio').length;
  const fmt = parsed.format || {};
  const sizeBytes = Number(fmt.size || fs.statSync(filePath).size);
  const durationSec = Number(fmt.duration || 0);
  const [fn, fd] = String(v.r_frame_rate || '0/1').split('/').map(Number);
  const fps = fd ? Math.round((fn / fd) * 100) / 100 : 0;
  const bitrateMbps = durationSec > 0
    ? Math.round(((sizeBytes * 8) / durationSec / 1_000_000) * 100) / 100
    : 0;

  return {
    width: Number(v.width || 0),
    height: Number(v.height || 0),
    fps,
    codec: v.codec_name || 'unknown',
    pixFmt: v.pix_fmt || 'unknown',
    nbFrames: Number(v.nb_frames || 0),
    audioCount,
    durationSec: Math.round(durationSec * 100) / 100,
    sizeMB: Math.round((sizeBytes / (1024 * 1024)) * 100) / 100,
    bitrateMbps,
  };
}

export async function checkSeamlessLoop(filePath, nbFrames) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'loop-qc-'));
  try {
    const f0 = path.join(tmpDir, 'first.png');
    const fEnd = path.join(tmpDir, 'last.png');
    const lastIdx = Math.max(1, (nbFrames || 300) - 1);
    await execFileAsync('ffmpeg', ['-y', '-v', 'error', '-i', filePath, '-vf', "select='eq(n,0)'", '-frames:v', '1', f0]);
    await execFileAsync('ffmpeg', ['-y', '-v', 'error', '-i', filePath, '-vf', `select='eq(n,${lastIdx})'`, '-frames:v', '1', fEnd]);

    const { stderr } = await execFileAsync(
      'ffmpeg',
      ['-i', f0, '-i', fEnd, '-lavfi', 'ssim', '-f', 'null', '-'],
      { maxBuffer: 4 * 1024 * 1024 },
    );
    const m = stderr.match(/All:([0-9.]+)/);
    const ssim = m ? Number(m[1]) : 0;
    return { ssim: Math.round(ssim * 10000) / 10000, seamless: ssim >= 0.90 };
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

export async function extract4kPreviewStrip(filePath, outJpgPath, nbFrames = 300) {
  const f1 = Math.min(5, Math.max(0, nbFrames - 1));
  const f2 = Math.floor((nbFrames || 300) * 0.5);
  const f3 = Math.max(0, (nbFrames || 300) - 5);
  await execFileAsync(
    'ffmpeg',
    [
      '-y', '-v', 'error',
      '-i', filePath,
      '-vf', `select='eq(n,${f1})+eq(n,${f2})+eq(n,${f3})',scale=640:-1,tile=3x1`,
      '-frames:v', '1',
      '-q:v', '3',
      outJpgPath,
    ],
    { maxBuffer: 8 * 1024 * 1024 },
  );
  return outJpgPath;
}

export async function runQc4k(filePath, opts = {}) {
  const isPreview = Boolean(opts.preview);
  const minW = isPreview ? 1280 : 3840;
  const minH = isPreview ? 720 : 2160;
  const minDur = isPreview ? 0.5 : 9.8;

  const probe = await probe4kVideo(filePath);
  const loop = await checkSeamlessLoop(filePath, probe.nbFrames);
  const errors = [];

  if (probe.width < minW || probe.height < minH) {
    errors.push(`Resolution ${probe.width}x${probe.height} below required ${minW}x${minH}`);
  }
  if (probe.durationSec < minDur) {
    errors.push(`Duration ${probe.durationSec}s < ${minDur}s`);
  }
  if (probe.codec !== 'h264' || probe.pixFmt !== 'yuv420p') {
    errors.push(`Codec/pixFmt must be h264/yuv420p, got ${probe.codec}/${probe.pixFmt}`);
  }
  if (probe.audioCount > 0) {
    errors.push(`Unexpected audio stream (${probe.audioCount}) — should be clean silent video`);
  }
  if (!loop.seamless) {
    errors.push(`Loop seam mismatch: SSIM(first, last) = ${loop.ssim} < 0.90`);
  }

  return { pass: errors.length === 0, errors, probe, loop };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const target = process.argv[2];
  if (!target) {
    console.error('Usage: node src/qc-4k.js <video.mp4> [--preview]');
    process.exit(1);
  }
  runQc4k(path.resolve(target), { preview: process.argv.includes('--preview') })
    .then((r) => {
      console.log(JSON.stringify(r, null, 2));
      if (!r.pass) process.exit(1);
    })
    .catch((e) => { console.error(e); process.exit(1); });
}
