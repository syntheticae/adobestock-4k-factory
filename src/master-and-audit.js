import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { measureCambi } from './cambi-gate.js';

function probeVideo(mp4Path) {
  const raw = execFileSync(
    'ffprobe',
    [
      '-v', 'error',
      '-count_frames',
      '-select_streams', 'v:0',
      '-show_entries', 'stream=width,height,codec_name,pix_fmt,r_frame_rate,color_space,color_primaries,color_transfer,nb_read_frames:format=duration,size,bit_rate',
      '-of', 'json',
      mp4Path,
    ],
    { encoding: 'utf8' },
  );
  const parsed = JSON.parse(raw);
  const s = (parsed.streams || [])[0] || {};
  const f = parsed.format || {};
  const [fpsNum, fpsDen] = String(s.r_frame_rate || '0/1').split('/').map(Number);
  return {
    width: Number(s.width || 0),
    height: Number(s.height || 0),
    codec: String(s.codec_name || ''),
    pixFmt: String(s.pix_fmt || ''),
    fps: fpsDen ? fpsNum / fpsDen : 0,
    colorSpace: String(s.color_space || ''),
    colorPrimaries: String(s.color_primaries || ''),
    colorTransfer: String(s.color_transfer || ''),
    frameCount: Number(s.nb_read_frames || 0),
    durationSec: Number(f.duration || 0),
    sizeBytes: Number(f.size || 0),
    bitrateMbps: Number(f.bit_rate || 0) / 1_000_000,
  };
}

function measureSsimPng(imgA, imgB) {
  const res = spawnSync('ffmpeg', ['-i', imgA, '-i', imgB, '-lavfi', 'ssim', '-f', 'null', '-'], {
    encoding: 'utf8',
  });
  const text = `${res.stdout || ''}\n${res.stderr || ''}`;
  const m = text.match(/All:([0-9.]+)/);
  if (!m) throw new Error(`Unable to parse SSIM: ${text}`);
  return Number(m[1]);
}

export function masterAndAuditVideo({
  inputType,
  inputPaths,
  outMp4Path,
  proofDir,
  expectedWidth,
  expectedHeight,
  expectedFps = 24,
  expectedFrames,
  firstFramePngPath = '',
  loopCheckPngPath = '',
  minBitrateMbps = 38.0,
  minSsim = 0.999,
}) {
  const absOut = path.resolve(outMp4Path);
  const absProofDir = path.resolve(proofDir);
  fs.mkdirSync(path.dirname(absOut), { recursive: true });
  fs.mkdirSync(absProofDir, { recursive: true });

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'asf2-master-'));
  const gop = Math.max(12, Math.round(expectedFps / 2));
  const encodeArgs = [
    '-vf', 'scale=out_color_matrix=bt709:out_range=tv',
    '-c:v', 'libx264',
    '-profile:v', 'high',
    '-level:v', '5.1',
    '-pix_fmt', 'yuv420p',
    '-colorspace', 'bt709',
    '-color_primaries', 'bt709',
    '-color_trc', 'bt709',
    '-g', String(gop),
    '-bf', '0',
    '-b:v', '40M',
    '-minrate', '40M',
    '-maxrate', '40M',
    '-bufsize', '40M',
    '-x264-params', 'nal-hrd=cbr:filler=1:colorprim=bt709:transfer=bt709:colormatrix=bt709',
    '-preset', 'fast',
    '-movflags', '+faststart',
    '-an',
    absOut,
  ];

  let firstFramePng = '';
  try {
    if (inputType === 'mkv-shards') {
      if (!Array.isArray(inputPaths) || inputPaths.length === 0) {
        throw new Error('mkv-shards requires at least one input path');
      }
      const listPath = path.join(tmpDir, 'concat.txt');
      const lines = inputPaths.map((p) => `file '${path.resolve(p).replace(/'/g, "'\\''")}'`);
      fs.writeFileSync(listPath, lines.join('\n') + '\n');

      // Use lossless RGB first_frame.png when provided (exact SSIM=1.0 even with CRF 10 shards),
      // otherwise extract frame 0 from first shard (backwards-compatible with FFV1 shards).
      if (loopCheckPngPath) {
        if (firstFramePngPath && fs.existsSync(firstFramePngPath)) {
          firstFramePng = path.resolve(firstFramePngPath);
        } else {
          firstFramePng = path.join(tmpDir, 'first_frame.png');
          execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', path.resolve(inputPaths[0]), '-frames:v', '1', firstFramePng]);
        }
      }

      execFileSync('ffmpeg', [
        '-y', '-v', 'error',
        '-f', 'concat', '-safe', '0', '-i', listPath,
        '-r', String(expectedFps),
        ...encodeArgs,
      ]);
    } else if (inputType === 'png-seq') {
      const seqDir = path.resolve(Array.isArray(inputPaths) ? inputPaths[0] : inputPaths);
      for (let i = 1; i <= expectedFrames; i++) {
        const fn = path.join(seqDir, `frame_${String(i).padStart(4, '0')}.png`);
        if (!fs.existsSync(fn)) {
          throw new Error(`Missing PNG sequence frame ${i}/${expectedFrames}: ${fn}`);
        }
      }
      firstFramePng = path.join(seqDir, 'frame_0001.png');
      execFileSync('ffmpeg', [
        '-y', '-v', 'error',
        '-framerate', String(expectedFps),
        '-start_number', '1',
        '-i', path.join(seqDir, 'frame_%04d.png'),
        '-frames:v', String(expectedFrames),
        ...encodeArgs,
      ]);
    } else {
      throw new Error(`Unsupported inputType: ${inputType}`);
    }

    const probe = probeVideo(absOut);
    const errors = [];
    if (probe.width !== expectedWidth || probe.height !== expectedHeight) {
      errors.push(`Resolution mismatch: got ${probe.width}x${probe.height}, expected ${expectedWidth}x${expectedHeight}`);
    }
    if (probe.codec !== 'h264') errors.push(`Codec mismatch: got ${probe.codec}, expected h264`);
    if (probe.pixFmt !== 'yuv420p') errors.push(`Pixel format mismatch: got ${probe.pixFmt}, expected yuv420p`);
    if (probe.colorSpace !== 'bt709') errors.push(`Color space mismatch: got ${probe.colorSpace}, expected bt709`);
    if (probe.colorPrimaries !== 'bt709') errors.push(`Color primaries mismatch: got ${probe.colorPrimaries}, expected bt709`);
    if (probe.colorTransfer !== 'bt709') errors.push(`Color transfer mismatch: got ${probe.colorTransfer}, expected bt709`);
    if (Math.abs(probe.fps - expectedFps) > 0.05) errors.push(`FPS mismatch: got ${probe.fps}, expected ${expectedFps}`);
    if (probe.frameCount !== expectedFrames) {
      errors.push(`Frame count mismatch: got ${probe.frameCount}, expected ${expectedFrames}`);
    }
    if (probe.bitrateMbps < minBitrateMbps) {
      errors.push(`Bitrate below broadcast gate: got ${probe.bitrateMbps.toFixed(2)} Mbps < ${minBitrateMbps} Mbps`);
    }

    let ssim = null;
    if (loopCheckPngPath) {
      if (!fs.existsSync(loopCheckPngPath)) {
        errors.push(`Missing loopCheckPngPath: ${loopCheckPngPath}`);
      } else {
        ssim = measureSsimPng(firstFramePng, loopCheckPngPath);
        if (ssim < minSsim) {
          errors.push(`Seamless loop SSIM failed: got ${ssim.toFixed(6)} < ${minSsim}`);
        }
      }
    }

    // Extract decoded mid-point frame + 100% detail crop directly from final encoded MP4
    const baseName = path.basename(absOut, '.mp4').replace(/[^a-zA-Z0-9_-]+/g, '_');
    const decodedMidPng = path.join(absProofDir, `${baseName}_decoded_mid.png`);
    const decodedCropPng = path.join(absProofDir, `${baseName}_decoded_crop100.png`);
    const actualMid = probe.durationSec > 0 ? probe.durationSec * 0.5 : 0;
    const midSec = Math.max(0, Math.min(actualMid, (expectedFrames / expectedFps) * 0.5)).toFixed(3);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-ss', midSec, '-i', absOut, '-frames:v', '1', decodedMidPng]);

    if (fs.existsSync(decodedMidPng)) {
      const cw = Math.min(960, Math.round(probe.width * 0.25));
      const ch = Math.min(540, Math.round(probe.height * 0.25));
      const cx = Math.round((probe.width - cw) * 0.5);
      const cy = Math.round((probe.height - ch) * 0.5);
      execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', decodedMidPng, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, decodedCropPng]);
    }

    const cambi = measureCambi(absOut, { maxCambi: 5.0, sampleStride: Math.max(1, Math.floor(expectedFrames / 8)) });
    if (!cambi.skipped && !cambi.ok) {
      errors.push(
        cambi.error
          ? `CAMBI banding audit error: ${cambi.error}`
          : `8-bit color banding detected: CAMBI max ${cambi.cambiMax} > ${cambi.maxCambi}`,
      );
    }

    const report = {
      pass: errors.length === 0,
      errors,
      outMp4Path: absOut,
      decodedMidPng,
      decodedCropPng,
      ssim,
      cambiMean: cambi.cambiMean,
      cambiMax: cambi.cambiMax,
      cambiSkipped: cambi.skipped,
      ...probe,
    };
    fs.writeFileSync(path.join(absProofDir, `${baseName}_audit.json`), JSON.stringify(report, null, 2));
    return report;
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

function parseCli(argv) {
  const args = {
    inputType: 'mkv-shards', inputs: [], out: '', proofDir: '',
    width: 3840, height: 2160, fps: 24, frames: 240,
    firstFramePng: '', loopCheckPng: '', minBitrate: 38.0, minSsim: 0.999,
  };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    if (k === '--input-type') args.inputType = argv[++i];
    else if (k === '--input') args.inputs.push(argv[++i]);
    else if (k === '--out') args.out = argv[++i];
    else if (k === '--proof-dir') args.proofDir = argv[++i];
    else if (k === '--width') args.width = Number(argv[++i]);
    else if (k === '--height') args.height = Number(argv[++i]);
    else if (k === '--fps') args.fps = Number(argv[++i]);
    else if (k === '--frames') args.frames = Number(argv[++i]);
    else if (k === '--first-frame-png') args.firstFramePng = argv[++i];
    else if (k === '--loop-check-png') args.loopCheckPng = argv[++i];
    else if (k === '--min-bitrate') args.minBitrate = Number(argv[++i]);
    else if (k === '--min-ssim') args.minSsim = Number(argv[++i]);
  }
  return args;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const a = parseCli(process.argv.slice(2));
  if (!a.out || !a.proofDir || a.inputs.length === 0) {
    console.error('Usage: node master-and-audit.js --input-type mkv-shards|png-seq --input <path> [--input ...] --out <mp4> --proof-dir <dir> --width W --height H --fps 24 --frames N [--loop-check-png <png>]');
    process.exit(1);
  }
  const res = masterAndAuditVideo({
    inputType: a.inputType,
    inputPaths: a.inputs,
    outMp4Path: a.out,
    proofDir: a.proofDir,
    expectedWidth: a.width,
    expectedHeight: a.height,
    expectedFps: a.fps,
    expectedFrames: a.frames,
    firstFramePngPath: a.firstFramePng,
    loopCheckPngPath: a.loopCheckPng,
    minBitrateMbps: a.minBitrate,
    minSsim: a.minSsim,
  });
  console.log(JSON.stringify(res, null, 2));
  if (!res.pass) process.exit(1);
}
