import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { spawn } from 'node:child_process';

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

function buildCanvasHarnessHtml({ drawScript, width, height, fps, frames, stillFrame = -1, config = {} }) {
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
const W = ${width}, H = ${height}, FPS = ${fps}, FRAMES = ${frames}, STILL_FRAME = ${stillFrame};
const CONFIG = ${JSON.stringify(config)};
${drawScript}
async function run() {
  await document.fonts.ready;
  // Pre-warm all installed Montserrat weights so Canvas 2D renders crisp OTF glyphs from frame 0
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
    drawFrame(ctx, W, H, STILL_FRAME, FRAMES, FPS, CONFIG);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
    const res = await fetch('/still', { method: 'POST', body: blob });
    if (!res.ok) throw new Error('Still upload failed');
    await fetch('/done');
    return;
  }

  for (let f = 0; f < FRAMES; f++) {
    drawFrame(ctx, W, H, f, FRAMES, FPS, CONFIG);
    const img = ctx.getImageData(0, 0, W, H);
    const res = await fetch('/frame?i=' + f, { method: 'POST', body: img.data });
    if (!res.ok) throw new Error('Frame upload failed at ' + f);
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
  chromeExe = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  fontsDir = 'C:\\Windows\\Fonts',
  width = 3840,
  height = 2160,
  fps = 30,
  frames = 330,
  stillFrame = -1,
  crf = 14,
  config = {},
  onProgress = () => {},
}) {
  fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });
  const isStill = stillFrame >= 0;

  let ff = null;
  let ffErr = '';
  let ffDone = Promise.resolve();

  if (!isStill) {
    const gop = Math.max(12, Math.round(fps / 2));
    const ffArgs = [
      '-y',
      '-v', 'error',
      '-f', 'rawvideo',
      '-pix_fmt', 'rgba',
      '-s', `${width}x${height}`,
      '-r', String(fps),
      '-i', 'pipe:0',
      '-c:v', 'libx264',
      '-profile:v', 'high',
      '-level:v', '5.1',
      '-pix_fmt', 'yuv420p',
      '-g', String(gop),
      '-bf', '0',
      '-b:v', '40M',
      '-minrate', '40M',
      '-maxrate', '40M',
      '-bufsize', '40M',
      '-x264-params', 'nal-hrd=cbr:filler=1',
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

  const html = buildCanvasHarnessHtml({ drawScript, width, height, fps, frames, stillFrame, config });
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
          onProgress(receivedFrames, frames);
          res.writeHead(200, { Connection: 'keep-alive' });
          res.end('ok');
        });
        return;
      }
      if (url.pathname === '/done') {
        res.writeHead(200);
        res.end('bye');
        if (ff) ff.stdin.end();
        ffDone.then(() => {
          if (settled) return;
          settled = true;
          try { if (chrome && !chrome.killed) chrome.kill(); } catch {}
          try { server.close(); } catch {}
          resolve({ outPath, frames: isStill ? 1 : receivedFrames, width, height, fps });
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
        [
          '--headless=new',
          '--disable-background-timer-throttling',
          '--no-first-run',
          '--no-default-browser-check',
          '--window-size=128,128',
          `http://127.0.0.1:${port}/`,
        ],
        { stdio: 'ignore' },
      );
      chrome.on('error', cleanup);
    });
  });
}
