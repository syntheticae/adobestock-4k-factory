import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import pixelmatch from './pixelmatch.js';

function probeDimensions(absPath) {
  const raw = execFileSync(
    'ffprobe',
    ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'json', absPath],
    { encoding: 'utf8' },
  );
  const meta = JSON.parse(raw);
  const stream = meta?.streams?.[0];
  const width = Number(stream?.width || 0);
  const height = Number(stream?.height || 0);
  if (!Number.isInteger(width) || !Number.isInteger(height) || width <= 0 || height <= 0) {
    throw new Error(`Invalid image stream dimensions in ${absPath}`);
  }
  return { width, height };
}

function decodeRgba(absPath, width, height) {
  const expected = width * height * 4;
  const buf = execFileSync(
    'ffmpeg',
    ['-v', 'error', '-i', absPath, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgba', 'pipe:1'],
    { maxBuffer: expected + 2 * 1024 * 1024 },
  );
  if (buf.byteLength !== expected) {
    throw new Error(`Decoded RGBA byte length mismatch (${buf.byteLength} !== ${expected}) for ${absPath}`);
  }
  return new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength);
}

function encodeRgbaPng(rgba, width, height, outPath) {
  const absOut = path.resolve(outPath);
  fs.mkdirSync(path.dirname(absOut), { recursive: true });
  execFileSync(
    'ffmpeg',
    ['-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${width}x${height}`, '-i', 'pipe:0', '-frames:v', '1', absOut],
    { input: Buffer.from(rgba.buffer, rgba.byteOffset, rgba.byteLength) },
  );
}

function assertReadableFile(absPath, label) {
  if (!fs.existsSync(absPath)) return `${label} not found: ${absPath}`;
  if (!fs.statSync(absPath).isFile()) return `${label} is not a file: ${absPath}`;
  return null;
}

export function diffImages(imgAPath, imgBPath, { threshold = 0.12, maxDiffPct = 1.5, outDiffPath = '', includeAA = false } = {}) {
  const absA = path.resolve(imgAPath);
  const absB = path.resolve(imgBPath);
  const errA = assertReadableFile(absA, 'Image A');
  if (errA) return { ok: false, error: errA };
  const errB = assertReadableFile(absB, 'Image B');
  if (errB) return { ok: false, error: errB };

  try {
    const dimA = probeDimensions(absA);
    const dimB = probeDimensions(absB);
    if (dimA.width !== dimB.width || dimA.height !== dimB.height) {
      return {
        ok: false,
        width: dimA.width,
        height: dimA.height,
        diffPixels: -1,
        totalPixels: dimA.width * dimA.height,
        diffPct: 100,
        maxDiffPct,
        error: `Dimension mismatch: ${dimA.width}x${dimA.height} vs ${dimB.width}x${dimB.height}`,
      };
    }

    const dataA = decodeRgba(absA, dimA.width, dimA.height);
    const dataB = decodeRgba(absB, dimB.width, dimB.height);
    const outBuf = outDiffPath ? new Uint8Array(dimA.width * dimA.height * 4) : null;
    const diffPixels = pixelmatch(dataA, dataB, outBuf, dimA.width, dimA.height, { threshold, includeAA });
    const totalPixels = dimA.width * dimA.height;
    const diffPct = Number(((diffPixels / Math.max(1, totalPixels)) * 100).toFixed(4));

    if (outDiffPath && outBuf) {
      encodeRgbaPng(outBuf, dimA.width, dimA.height, outDiffPath);
    }

    return {
      ok: diffPct <= maxDiffPct,
      width: dimA.width,
      height: dimA.height,
      diffPixels,
      totalPixels,
      diffPct,
      maxDiffPct,
      ...(outDiffPath ? { outDiffPath: path.resolve(outDiffPath) } : {}),
    };
  } catch (err) {
    return {
      ok: false,
      error: err?.message || String(err),
    };
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const argv = process.argv.slice(2);
  const pos = [];
  let outDiffPath = '';
  let threshold = 0.12;
  let maxDiffPct = 1.5;
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    if (k === '--out') outDiffPath = argv[++i];
    else if (k === '--threshold') threshold = Number(argv[++i]);
    else if (k === '--max-diff-pct') maxDiffPct = Number(argv[++i]);
    else pos.push(k);
  }
  if (pos.length < 2) {
    console.error('Usage: node pixel-diff.js <imgA.png> <imgB.png> [--out diff.png] [--threshold 0.12] [--max-diff-pct 1.5]');
    process.exit(1);
  }
  const res = diffImages(pos[0], pos[1], { threshold, maxDiffPct, outDiffPath });
  console.log(JSON.stringify(res, null, 2));
  if (!res.ok) process.exit(1);
}
