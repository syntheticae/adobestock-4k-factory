import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderWebgl24k } from './render-webgl2-4k.js';

function parseCli(argv) {
  const args = {
    scene: '',
    out: '',
    width: 0,
    height: 0,
    fps: 0,
    frames: 0,
    startFrame: 0,
    endFrame: -1,
    shardMode: 'crf10',
    firstFramePng: '',
    loopCheckPng: '',
    proofOnly: false,
    still: -1,
    stripOut: '',
    stripFrames: '',
    cropOut: '',
    crops: '',
    previewOut: '',
    benchOut: '',
    jobId: '',
    draftScale: 1,
    maxSecPerFrame: 0,
  };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    if (k === '--scene') args.scene = argv[++i];
    else if (k === '--out') args.out = argv[++i];
    else if (k === '--width') args.width = Number(argv[++i]);
    else if (k === '--height') args.height = Number(argv[++i]);
    else if (k === '--fps') args.fps = Number(argv[++i]);
    else if (k === '--frames') args.frames = Number(argv[++i]);
    else if (k === '--start-frame') args.startFrame = Number(argv[++i]);
    else if (k === '--end-frame') args.endFrame = Number(argv[++i]);
    else if (k === '--shard-mode') args.shardMode = argv[++i];
    else if (k === '--first-frame-png') args.firstFramePng = argv[++i];
    else if (k === '--loop-check-png') args.loopCheckPng = argv[++i];
    else if (k === '--proof-only') args.proofOnly = true;
    else if (k === '--still') args.still = Number(argv[++i]);
    else if (k === '--strip-out') args.stripOut = argv[++i];
    else if (k === '--strip-frames') args.stripFrames = argv[++i];
    else if (k === '--crop-out') args.cropOut = argv[++i];
    else if (k === '--crops') args.crops = argv[++i];
    else if (k === '--preview-out') args.previewOut = argv[++i];
    else if (k === '--bench-out') args.benchOut = argv[++i];
    else if (k === '--job-id') args.jobId = argv[++i];
    else if (k === '--draft-scale') args.draftScale = Number(argv[++i]);
    else if (k === '--max-sec-per-frame') args.maxSecPerFrame = Number(argv[++i]);
  }
  return args;
}

export function resolveProofStripFrames(frames = 240, meta = {}, cliStripFrames = '') {
  const maxIdx = Math.max(0, Number(frames) - 1);
  if (cliStripFrames && String(cliStripFrames).trim()) {
    const parsed = String(cliStripFrames).split(',').map((s) => Number(s.trim()));
    if (parsed.length === 4 && parsed.every((n) => Number.isInteger(n) && n >= 0 && n <= maxIdx)) {
      return parsed;
    }
    throw new Error(`Invalid --strip-frames "${cliStripFrames}" (expected 4 integers in 0..${maxIdx})`);
  }
  if (Array.isArray(meta?.stripFrames) && meta.stripFrames.length === 4
      && meta.stripFrames.every((n) => Number.isInteger(n) && n >= 0 && n <= maxIdx)) {
    return [...meta.stripFrames];
  }
  return [0, Math.round(frames * 0.25), Math.round(frames * 0.5), Math.round(frames * 0.75)];
}

export async function runWebgl2Shard(opts) {
  const sceneAbs = path.resolve(opts.scene);
  const mod = await import(pathToFileURL(sceneAbs).href);
  const fragmentShader = mod.FRAGMENT_SHADER;
  const meta = mod.SCENE_META || {};
  if (typeof fragmentShader !== 'string' || !fragmentShader.includes('#version 300 es')) {
    throw new Error(`Scene module ${opts.scene} does not export valid GLSL 300 es FRAGMENT_SHADER`);
  }

  const width = opts.width || meta.width || 3840;
  const height = opts.height || meta.height || 2160;
  const fps = opts.fps || meta.fps || 24;
  const frames = opts.frames || meta.frames || 240;
  const drawCanvas2d = typeof mod.drawCanvas2d === 'function' ? mod.drawCanvas2d : null;
  const canvas2dScale = Number.isFinite(Number(meta.canvas2dScale)) ? Number(meta.canvas2dScale) : 0.5;
  const isLoop = meta.loop !== false;

  if (opts.proofOnly) {
    const rawScale = Number(opts.draftScale ?? 1);
    const scale = Number.isFinite(rawScale) && rawScale > 0 && rawScale < 1
      ? Math.max(0.15, Math.min(1, rawScale))
      : 1;
    const proofW = scale < 1 ? Math.max(64, Math.round((width * scale) / 2) * 2) : width;
    const proofH = scale < 1 ? Math.max(64, Math.round((height * scale) / 2) * 2) : height;
    const stillFrame = opts.still >= 0
      ? opts.still
      : (Number.isInteger(meta.stillFrame) && meta.stillFrame >= 0 && meta.stillFrame < frames
        ? meta.stillFrame
        : Math.round(frames / 2));
    const stripFrames = resolveProofStripFrames(frames, meta, opts.stripFrames || '');
    const res = await renderWebgl24k({
      fragmentShader,
      outPath: opts.out,
      width: proofW,
      height: proofH,
      fps,
      frames,
      stillFrame,
      motionStripFrames: opts.stripOut ? stripFrames : [],
      motionStripOutPath: opts.stripOut || '',
      maxSecPerFrame: Number(opts.maxSecPerFrame || 0),
      drawCanvas2d,
      canvas2dScale,
      loop: isLoop,
    });
    if (opts.cropOut) {
      fs.mkdirSync(path.dirname(path.resolve(opts.cropOut)), { recursive: true });
      const cw = Math.min(960, Math.max(16, Math.round(proofW * 0.35)));
      const ch = Math.min(960, Math.max(16, Math.round(proofH * 0.35)));
      const cx = Math.max(0, Math.round((proofW - cw) * 0.5));
      const cy = Math.max(0, Math.round((proofH - ch) * 0.5));
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', opts.out, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, opts.cropOut]);
    }
    const cropPaths = {};
    if (opts.crops) {
      const stillAbs = path.resolve(opts.out);
      const dir = path.dirname(stillAbs);
      const stem = path.basename(stillAbs, path.extname(stillAbs)).replace(/_still$/i, '');
      for (const spec of String(opts.crops).split(';').map((s) => s.trim()).filter(Boolean)) {
        const [name, coords] = spec.split(':');
        let [cx, cy, cw, ch] = (coords || '').split(',').map(Number);
        if (!name || ![cx, cy, cw, ch].every(Number.isFinite)) {
          throw new Error(`Invalid --crops entry "${spec}" (expected name:x,y,w,h)`);
        }
        if (scale < 1) {
          cx = Math.max(0, Math.min(proofW - 16, Math.round(cx * scale)));
          cy = Math.max(0, Math.min(proofH - 16, Math.round(cy * scale)));
          cw = Math.max(16, Math.min(proofW - cx, Math.round(cw * scale)));
          ch = Math.max(16, Math.min(proofH - cy, Math.round(ch * scale)));
        }
        const outCrop = path.join(dir, `${stem}_crop_${name}.png`);
        execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', stillAbs, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, outCrop]);
        cropPaths[name] = outCrop;
      }
    }
    const uniqueFramesRendered = opts.stripOut
      ? new Set([stillFrame, ...stripFrames]).size
      : 1;
    let previewPath = '';
    if (scale >= 0.99 || opts.previewOut) {
      const stillAbs = path.resolve(opts.out);
      const dir = path.dirname(stillAbs);
      const stem = path.basename(stillAbs, path.extname(stillAbs)).replace(/_still$/i, '');
      previewPath = opts.previewOut ? path.resolve(opts.previewOut) : path.join(dir, `${stem}_preview_1080p.jpg`);
      fs.mkdirSync(path.dirname(previewPath), { recursive: true });
      const targetScale = proofW >= proofH ? '1920:1080' : '1080:1920';
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', stillAbs, '-vf', `scale=${targetScale}:flags=lanczos`, '-q:v', '4', previewPath]);
    }
    const bench = {
      jobId: opts.jobId || meta.id || path.basename(sceneAbs, '.js'),
      mode: 'proof',
      platform: process.platform,
      width: proofW,
      height: proofH,
      draftScale: Number(scale.toFixed(3)),
      framesRendered: uniqueFramesRendered,
      stillGpuMs: res.stillGpuMs ? Number(res.stillGpuMs) : null,
      elapsedSec: res.elapsedSec,
      secPerFrameEst: Number((res.elapsedSec / Math.max(1, uniqueFramesRendered)).toFixed(3)),
    };
    if (opts.benchOut) {
      fs.mkdirSync(path.dirname(path.resolve(opts.benchOut)), { recursive: true });
      fs.writeFileSync(opts.benchOut, JSON.stringify(bench, null, 2));
    }
    return { ...res, bench, ...(previewPath ? { previewPath } : {}), ...(Object.keys(cropPaths).length ? { cropPaths } : {}) };
  }

  const endFrame = opts.endFrame >= 0 ? opts.endFrame : frames - 1;
  const t0 = Date.now();
  const res = await renderWebgl24k({
    fragmentShader,
    outPath: opts.out,
    width,
    height,
    fps,
    frames,
    startFrame: opts.startFrame,
    endFrame,
    shardMode: opts.shardMode,
    firstFramePngPath: isLoop ? (opts.firstFramePng || '') : '',
    loopCheckPngPath: isLoop ? (opts.loopCheckPng || '') : '',
    drawCanvas2d,
    canvas2dScale,
    loop: isLoop,
    onProgress: (done, total) => {
      if (done === 1 || done % 6 === 0 || done === total) {
        const sec = ((Date.now() - t0) / 1000).toFixed(1);
        console.log(`[webgl2-shard ${opts.jobId || meta.id || 'job'} ${opts.startFrame}..${endFrame}] ${done}/${total} (${sec}s)`);
      }
    },
  });

  const outBytes = fs.existsSync(opts.out) ? fs.statSync(opts.out).size : 0;
  const bench = {
    jobId: opts.jobId || meta.id || path.basename(sceneAbs, '.js'),
    mode: 'full',
    platform: process.platform,
    width,
    height,
    startFrame: opts.startFrame,
    endFrame,
    framesRendered: res.frames,
    shardMode: opts.shardMode,
    shardBytes: outBytes,
    shardMB: Number((outBytes / 1048576).toFixed(2)),
    elapsedSec: res.elapsedSec,
    secPerFrame: res.secPerFrame,
  };
  if (opts.benchOut) {
    fs.mkdirSync(path.dirname(path.resolve(opts.benchOut)), { recursive: true });
    fs.writeFileSync(opts.benchOut, JSON.stringify(bench, null, 2));
  }
  return { ...res, bench };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const a = parseCli(process.argv.slice(2));
  if (!a.scene || !a.out) {
    console.error('Usage: node render-webgl2-shard.js --scene <vector/scene_*.js> --out <path> [--start-frame 0 --end-frame 23 --shard-mode crf10] [--proof-only --still 120 --strip-out <png> --crop-out <png>]');
    process.exit(1);
  }
  runWebgl2Shard(a)
    .then((res) => console.log(JSON.stringify(res, null, 2)))
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}
