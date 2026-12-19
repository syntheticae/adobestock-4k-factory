import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { spawn } from 'node:child_process';
import {
  resolveChromeExecutable,
  resolveDefaultFontsDir,
  buildChromeArgs,
} from '../src/chrome-env.js';

export function getActiveNonAiBatchDir(exportRoot, maxPerBatch = 8) {
  fs.mkdirSync(exportRoot, { recursive: true });
  const dirs = fs
    .readdirSync(exportRoot, { withFileTypes: true })
    .filter((d) => d.isDirectory() && /^NonAI_\d{3}$/.test(d.name))
    .map((d) => d.name)
    .sort();
  for (const name of dirs) {
    const full = path.join(exportRoot, name);
    const mp4Count = fs.readdirSync(full).filter((f) => f.toLowerCase().endsWith('.mp4')).length;
    if (mp4Count < maxPerBatch) return full;
  }
  const nextNum = dirs.length ? Number(dirs[dirs.length - 1].slice(6)) + 1 : 1;
  const nextDir = path.join(exportRoot, `NonAI_${String(nextNum).padStart(3, '0')}`);
  fs.mkdirSync(nextDir, { recursive: true });
  return nextDir;
}

function buildCanvasHarnessHtml({
  drawScript,
  width,
  height,
  fps,
  frames,
  startFrame,
  endFrame,
  stillFrame = -1,
  motionStripFrames = [],
  captureFirstFrame = false,
  captureLoopCheck = false,
  config = {},
}) {
  return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  @font-face {
    font-family: 'StudioMontserrat';
    src: url('/font/Montserrat-Light.otf') format('opentype');
    font-weight: 300;
    font-style: normal;
  }
  @font-face {
    font-family: 'StudioMontserrat';
    src: url('/font/Montserrat-Regular.otf') format('opentype');
    font-weight: 400;
    font-style: normal;
  }
  @font-face {
    font-family: 'StudioMontserrat';
    src: url('/font/Montserrat-Medium.otf') format('opentype');
    font-weight: 500;
    font-style: normal;
  }
  @font-face {
    font-family: 'StudioMontserrat';
    src: url('/font/Montserrat-SemiBold.otf') format('opentype');
    font-weight: 600;
    font-style: normal;
  }
  body { margin: 0; background: #000; overflow: hidden; }
</style>
</head>
<body>
<canvas id="c" width="${width}" height="${height}"></canvas>
<script>
const W = ${width}, H = ${height}, FPS = ${fps}, FRAMES = ${frames};
const START_FRAME = ${startFrame}, END_FRAME = ${endFrame}, STILL_FRAME = ${stillFrame};
const MOTION_STRIP_FRAMES = ${JSON.stringify(motionStripFrames)};
const CAPTURE_FIRST_FRAME = ${captureFirstFrame ? 'true' : 'false'};
const CAPTURE_LOOP_CHECK = ${captureLoopCheck ? 'true' : 'false'};
const CONFIG = ${JSON.stringify(config)};
${drawScript}
async function run() {
  await document.fonts.ready;
  await Promise.all([
    document.fonts.load('300 400px StudioMontserrat'),
    document.fonts.load('400 200px StudioMontserrat'),
    document.fonts.load('500 80px StudioMontserrat'),
    document.fonts.load('600 80px StudioMontserrat'),
  ]);
  const canvas = document.getElementById('c');
  const ctx = canvas.getContext('2d', { alpha: false, willReadFrequently: true });
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  if (STILL_FRAME >= 0) {
    if (MOTION_STRIP_FRAMES.length > 0) {
      const cols = 2;
      const rows = Math.ceil(MOTION_STRIP_FRAMES.length / cols);
      const scale = Math.max(W, H) >= 1920 ? 0.25 : 0.5;
      const pw = Math.round(W * scale);
      const ph = Math.round(H * scale);
      const strip = document.createElement('canvas');
      strip.width = pw * cols;
      strip.height = ph * rows;
      const sctx = strip.getContext('2d', { alpha: false });
      sctx.fillStyle = '#09090b';
      sctx.fillRect(0, 0, strip.width, strip.height);
      sctx.imageSmoothingEnabled = true;
      sctx.imageSmoothingQuality = 'high';
      const fontPx = Math.max(12, Math.round(Math.min(pw, ph) * 0.042));
      for (let idx = 0; idx < MOTION_STRIP_FRAMES.length; idx++) {
        const mf = MOTION_STRIP_FRAMES[idx];
        drawFrame(ctx, W, H, mf, FRAMES, FPS, CONFIG);
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const ox = col * pw;
        const oy = row * ph;
        sctx.drawImage(canvas, 0, 0, W, H, ox, oy, pw, ph);
        sctx.strokeStyle = 'rgba(255,255,255,0.28)';
        sctx.lineWidth = 2;
        sctx.strokeRect(ox + 1, oy + 1, pw - 2, ph - 2);
        const label = 't=' + (mf / FPS).toFixed(1) + 's (f' + mf + ')';
        sctx.font = '600 ' + fontPx + 'px monospace';
        const tw = sctx.measureText(label).width;
        const padX = Math.round(fontPx * 0.55);
        const padY = Math.round(fontPx * 0.35);
        const bx = ox + Math.round(fontPx * 0.6);
        const by = oy + Math.round(fontPx * 0.6);
        sctx.fillStyle = 'rgba(0,0,0,0.72)';
        sctx.fillRect(bx, by, tw + padX * 2, fontPx + padY * 2);
        sctx.fillStyle = '#f8fafc';
        sctx.textBaseline = 'top';
        sctx.fillText(label, bx + padX, by + padY);
      }
      const stripBlob = await new Promise((resolve) => strip.toBlob(resolve, 'image/png'));
      const sres = await fetch('/motion-strip', { method: 'POST', body: stripBlob });
      if (!sres.ok) throw new Error('Motion strip upload failed');
    }
    drawFrame(ctx, W, H, STILL_FRAME, FRAMES, FPS, CONFIG);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
    const res = await fetch('/still', { method: 'POST', body: blob });
    if (!res.ok) throw new Error('Still upload failed');
    await fetch('/done');
    return;
  }

  for (let f = START_FRAME; f <= END_FRAME; f++) {
    drawFrame(ctx, W, H, f, FRAMES, FPS, CONFIG);
    if (CAPTURE_FIRST_FRAME && f === START_FRAME) {
      const f0Blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
      const f0Res = await fetch('/first-frame', { method: 'POST', body: f0Blob });
      if (!f0Res.ok) throw new Error('First frame upload failed');
    }
    const img = ctx.getImageData(0, 0, W, H);
    const res = await fetch('/frame?i=' + f, { method: 'POST', body: img.data });
    if (!res.ok) throw new Error('Frame upload failed at ' + f);
  }
  if (CAPTURE_LOOP_CHECK) {
    drawFrame(ctx, W, H, FRAMES, FRAMES, FPS, CONFIG);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
    const res = await fetch('/loop-check', { method: 'POST', body: blob });
    if (!res.ok) throw new Error('Loop check upload failed');
  }
  await fetch('/done');
}
run().catch(async (e) => {
  await fetch('/fail?msg=' + encodeURIComponent(String((e && e.stack) || e)));
});
</script>
</body>
</html>`;
}

export async function renderCanvas4k({
  drawScript,
  outPath,
  chromeExe = resolveChromeExecutable(),
  fontsDir = resolveDefaultFontsDir(),
  width = 3840,
  height = 2160,
  fps = 30,
  frames = 330,
  startFrame,
  endFrame,
  stillFrame = -1,
  motionStripFrames = [],
  motionStripOutPath = '',
  losslessShard = false,
  firstFramePngPath = '',
  loopCheckPngPath = '',
  config = {},
  onProgress = () => {},
}) {
  // Transparent Cloud Matrix env overrides so existing scene_*.js work sharded without edits
  if (process.env.CLOUD_OUT_PATH) outPath = process.env.CLOUD_OUT_PATH;
  if (process.env.CLOUD_WIDTH) width = Number(process.env.CLOUD_WIDTH);
  if (process.env.CLOUD_HEIGHT) height = Number(process.env.CLOUD_HEIGHT);
  if (process.env.CLOUD_FPS) fps = Number(process.env.CLOUD_FPS);
  if (process.env.CLOUD_FRAMES) frames = Number(process.env.CLOUD_FRAMES);
  if (process.env.CLOUD_START_FRAME !== undefined && process.env.CLOUD_START_FRAME !== '') {
    startFrame = Number(process.env.CLOUD_START_FRAME);
  }
  if (process.env.CLOUD_END_FRAME !== undefined && process.env.CLOUD_END_FRAME !== '') {
    endFrame = Number(process.env.CLOUD_END_FRAME);
  }
  if (process.env.CLOUD_LOSSLESS_SHARD === '1') losslessShard = true;
  if (process.env.CLOUD_LOOP_CHECK_PNG) loopCheckPngPath = process.env.CLOUD_LOOP_CHECK_PNG;
  if (process.env.CLOUD_CONFIG) {
    try { config = { ...config, ...JSON.parse(process.env.CLOUD_CONFIG) }; } catch {}
  }

  const actualStart = startFrame ?? 0;
  const actualEnd = endFrame ?? (frames - 1);
  const shardFrames = actualEnd - actualStart + 1;

  fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });
  const isStill = stillFrame >= 0;

  let ff = null;
  let ffErr = '';
  let ffDone = Promise.resolve();

  if (!isStill) {
    const gop = Math.max(12, Math.round(fps / 2));
    const ffArgs = losslessShard
      ? [
          '-y',
          '-v', 'error',
          '-f', 'rawvideo',
          '-pix_fmt', 'rgba',
          '-s', `${width}x${height}`,
          '-r', String(fps),
          '-i', 'pipe:0',
          '-c:v', 'libx264rgb',
          '-crf', '0',
          '-preset', 'ultrafast',
          '-pix_fmt', 'rgb24',
          '-an',
          outPath,
        ]
      : [
          '-y',
          '-v', 'error',
          '-f', 'rawvideo',
          '-pix_fmt', 'rgba',
          '-s', `${width}x${height}`,
          '-r', String(fps),
          '-i', 'pipe:0',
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
          '-preset', 'faster',
          '-threads', '4',
          '-movflags', '+faststart',
          '-an',
          outPath,
        ];
    ff = spawn('ffmpeg', ffArgs, { stdio: ['pipe', 'ignore', 'pipe'] });
    ff.stderr.on('data', (d) => { ffErr += d.toString(); });
    ff.stdin.on('error', (e) => { ffErr += `\nstdin error: ${e.message}`; });
    ffDone = new Promise((resolve, reject) => {
      ff.on('error', reject);
      ff.on('close', (code) => {
        if (code === 0) resolve();
        else reject(new Error(`ffmpeg exited ${code}: ${ffErr}`));
      });
    });
  }

  const effectiveStripFrames =
    isStill && motionStripOutPath
      ? (motionStripFrames.length > 0
          ? motionStripFrames
          : [0, Math.round(frames * 0.25), Math.round(frames * 0.5), Math.round(frames * 0.75)])
      : [];

  const html = buildCanvasHarnessHtml({
    drawScript,
    width,
    height,
    fps,
    frames,
    startFrame: actualStart,
    endFrame: actualEnd,
    stillFrame,
    motionStripFrames: effectiveStripFrames,
    captureFirstFrame: Boolean(firstFramePngPath && !isStill),
    captureLoopCheck: Boolean(loopCheckPngPath && !isStill),
    config,
  });
  const expectedBytes = width * height * 4;
  let receivedFrames = 0;

  return new Promise((resolve, reject) => {
    let chrome = null;
    let settled = false;
    const cleanup = (err) => {
      if (settled) return;
      settled = true;
      try { if (chrome && !chrome.killed) chrome.kill(); } catch {}
      try { server.close(); } catch {}
      if (err) {
        try { if (ff) ff.stdin.destroy(); } catch {}
        reject(err);
      }
    };
    ffDone.catch(cleanup);

    const server = http.createServer((req, res) => {
      const url = new URL(req.url, 'http://127.0.0.1');
      if (url.pathname === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(html);
        return;
      }
      if (url.pathname.startsWith('/font/')) {
        const fname = path.basename(url.pathname);
        const fpath = path.join(fontsDir, fname);
        if (fs.existsSync(fpath)) {
          res.writeHead(200, { 'Content-Type': 'font/otf', 'Cache-Control': 'public, max-age=3600' });
          fs.createReadStream(fpath).pipe(res);
        } else {
          res.writeHead(404);
          res.end('font not found');
        }
        return;
      }
      if (url.pathname === '/motion-strip' && req.method === 'POST') {
        const chunks = [];
        req.on('data', (c) => chunks.push(c));
        req.on('end', () => {
          fs.mkdirSync(path.dirname(path.resolve(motionStripOutPath)), { recursive: true });
          fs.writeFileSync(motionStripOutPath, Buffer.concat(chunks));
          res.writeHead(200);
          res.end('ok');
        });
        return;
      }
      if (url.pathname === '/still' && req.method === 'POST') {
        const chunks = [];
        req.on('data', (c) => chunks.push(c));
        req.on('end', () => {
          fs.writeFileSync(outPath, Buffer.concat(chunks));
          res.writeHead(200);
          res.end('ok');
        });
        return;
      }
      if (url.pathname === '/first-frame' && req.method === 'POST') {
        const chunks = [];
        req.on('data', (c) => chunks.push(c));
        req.on('end', () => {
          fs.mkdirSync(path.dirname(path.resolve(firstFramePngPath)), { recursive: true });
          fs.writeFileSync(firstFramePngPath, Buffer.concat(chunks));
          res.writeHead(200);
          res.end('ok');
        });
        return;
      }
      if (url.pathname === '/loop-check' && req.method === 'POST') {
        const chunks = [];
        req.on('data', (c) => chunks.push(c));
        req.on('end', () => {
          fs.mkdirSync(path.dirname(path.resolve(loopCheckPngPath)), { recursive: true });
          fs.writeFileSync(loopCheckPngPath, Buffer.concat(chunks));
          res.writeHead(200);
          res.end('ok');
        });
        return;
      }
      if (url.pathname === '/frame' && req.method === 'POST') {
        let frameBytes = 0;
        req.on('data', (chunk) => {
          frameBytes += chunk.length;
          if (!ff || !ff.stdin.writable) return;
          if (!ff.stdin.write(chunk)) {
            req.pause();
            ff.stdin.once('drain', () => req.resume());
          }
        });
        req.on('end', () => {
          if (frameBytes !== expectedBytes) {
            res.writeHead(400);
            res.end('bad size');
            cleanup(new Error(`Expected ${expectedBytes} bytes, got ${frameBytes}. FFmpeg: ${ffErr}`));
            return;
          }
          receivedFrames++;
          onProgress(receivedFrames, shardFrames);
          res.writeHead(200, { Connection: 'keep-alive' });
          res.end('ok');
        });
        return;
      }
      if (url.pathname === '/done') {
        res.writeHead(200);
        res.end('bye');
        if (!isStill && receivedFrames !== shardFrames) {
          cleanup(new Error(`Canvas 4K incomplete shard: received ${receivedFrames}/${shardFrames} frames`));
          return;
        }
        if (ff) ff.stdin.end();
        ffDone.then(() => {
          if (settled) return;
          settled = true;
          try { if (chrome && !chrome.killed) chrome.kill(); } catch {}
          try { server.close(); } catch {}
          resolve({
            outPath,
            motionStripOutPath: effectiveStripFrames.length ? motionStripOutPath : '',
            frames: isStill ? 1 : receivedFrames,
            width,
            height,
            fps,
          });
        }).catch(cleanup);
        return;
      }
      if (url.pathname === '/fail') {
        res.writeHead(200);
        res.end('noted');
        cleanup(new Error(`Canvas 4K render error: ${url.searchParams.get('msg')}`));
        return;
      }
      res.writeHead(404);
      res.end();
    });

    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      chrome = spawn(
        chromeExe,
        buildChromeArgs({ url: `http://127.0.0.1:${port}/`, webgl: false }),
        { stdio: 'ignore' },
      );
      chrome.on('error', cleanup);
      chrome.on('exit', (code, sig) => {
        if (!settled) cleanup(new Error(`Headless Chrome exited prematurely (code=${code}, sig=${sig})`));
      });
    });
  });
}
