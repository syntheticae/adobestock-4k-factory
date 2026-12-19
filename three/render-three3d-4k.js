import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { resolveChromeExecutable, buildChromeArgs } from '../src/chrome-env.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_ROOT = path.resolve(__dirname, '..');
const THREE_ROOT = path.join(STUDIO_ROOT, 'node_modules', 'three');
const HELPERS_FILE = path.join(__dirname, 'pbr-studio-helpers.js');

function buildThreeHarnessHtml({ width, height, fps, frames, startFrame, endFrame, stillFrame, captureLoopCheck, config }) {
  return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>body{margin:0;background:#000;overflow:hidden;}</style>
<script type="importmap">
{
  "imports": {
    "three": "/three/build/three.module.js",
    "three/addons/": "/three/examples/jsm/"
  }
}
</script>
</head>
<body>
<canvas id="c" width="${width}" height="${height}"></canvas>
<script type="module">
import * as THREE from 'three';
import * as helpers from '/helpers.js';
import * as sceneMod from '/scene.js';

const W = ${width}, H = ${height}, FPS = ${fps}, FRAMES = ${frames};
const START_FRAME = ${startFrame}, END_FRAME = ${endFrame}, STILL_FRAME = ${stillFrame};
const CAPTURE_LOOP_CHECK = ${captureLoopCheck ? 'true' : 'false'};
const CONFIG = ${JSON.stringify(config)};

async function run() {
  const canvas = document.getElementById('c');
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    preserveDrawingBuffer: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(1);
  renderer.setSize(W, H, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const gl = renderer.getContext();
  if (!gl) throw new Error('WebGL2 unavailable for Three.js renderer');

  const built = await sceneMod.createScene(THREE, {
    renderer,
    width: W,
    height: H,
    fps: FPS,
    frames: FRAMES,
    config: CONFIG,
    helpers,
  });
  const { scene, camera, update } = built;

  const renderAt = (frameIdx) => {
    const modFrame = ((frameIdx % FRAMES) + FRAMES) % FRAMES;
    const u = modFrame / FRAMES;
    update(u, modFrame);
    renderer.render(scene, camera);
    gl.finish();
  };

  if (STILL_FRAME >= 0) {
    const t0 = performance.now();
    renderAt(STILL_FRAME);
    const ms = (performance.now() - t0).toFixed(1);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
    const res = await fetch('/still?ms=' + ms, { method: 'POST', body: blob });
    if (!res.ok) throw new Error('Still upload failed');
    await fetch('/done');
    return;
  }

  const pixelBuf = new Uint8Array(W * H * 4);
  for (let f = START_FRAME; f <= END_FRAME; f++) {
    renderAt(f);
    gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, pixelBuf);
    const res = await fetch('/frame?i=' + f, { method: 'POST', body: pixelBuf });
    if (!res.ok) throw new Error('Frame upload failed at ' + f);
  }

  if (CAPTURE_LOOP_CHECK) {
    renderAt(FRAMES);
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

export async function renderThree3d4k({
  sceneModulePath,
  outPath,
  chromeExe = resolveChromeExecutable(),
  width = 3840,
  height = 2160,
  fps = 24,
  frames = 240,
  startFrame = 0,
  endFrame,
  stillFrame = -1,
  losslessShard = false,
  loopCheckPngPath = '',
  config = {},
  onProgress = () => {},
}) {
  const absScene = path.resolve(sceneModulePath);
  if (!fs.existsSync(absScene)) throw new Error(`Three.js scene not found: ${absScene}`);
  if (!fs.existsSync(THREE_ROOT)) throw new Error(`Missing local Three.js install: ${THREE_ROOT}`);

  const actualEnd = endFrame ?? (frames - 1);
  const shardFrames = actualEnd - startFrame + 1;
  const isStill = stillFrame >= 0;
  fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });

  let ff = null;
  let ffErr = '';
  let ffDone = Promise.resolve();

  if (!isStill) {
    const gop = Math.max(12, Math.round(fps / 2));
    // gl.readPixels returns bottom-up rows; vflip guarantees 100% orientation match with canvas.toBlob stills
    const ffArgs = losslessShard
      ? [
          '-y', '-v', 'error',
          '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${width}x${height}`, '-r', String(fps), '-i', 'pipe:0',
          '-vf', 'vflip',
          '-c:v', 'libx264rgb', '-crf', '0', '-preset', 'ultrafast', '-pix_fmt', 'rgb24',
          '-an', outPath,
        ]
      : [
          '-y', '-v', 'error',
          '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${width}x${height}`, '-r', String(fps), '-i', 'pipe:0',
          '-vf', 'vflip,scale=out_color_matrix=bt709:out_range=tv',
          '-c:v', 'libx264', '-profile:v', 'high', '-level:v', '5.1', '-pix_fmt', 'yuv420p',
          '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
          '-g', String(gop), '-bf', '0',
          '-b:v', '40M', '-minrate', '40M', '-maxrate', '40M', '-bufsize', '40M',
          '-x264-params', 'nal-hrd=cbr:filler=1:colorprim=bt709:transfer=bt709:colormatrix=bt709',
          '-preset', 'faster', '-threads', '4', '-movflags', '+faststart',
          '-an', outPath,
        ];
    ff = spawn('ffmpeg', ffArgs, { stdio: ['pipe', 'ignore', 'pipe'] });
    ff.stderr.on('data', (d) => { ffErr += d.toString(); });
    ff.stdin.on('error', (e) => { ffErr += `\nstdin error: ${e.message}`; });
    ffDone = new Promise((resolve, reject) => {
      ff.on('error', reject);
      ff.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg exited ${code}: ${ffErr}`))));
    });
  }

  const html = buildThreeHarnessHtml({
    width, height, fps, frames,
    startFrame, endFrame: actualEnd,
    stillFrame,
    captureLoopCheck: Boolean(loopCheckPngPath && !isStill),
    config,
  });
  const expectedBytes = width * height * 4;
  let receivedFrames = 0;
  let stillMs = null;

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
      if (url.pathname === '/helpers.js') {
        res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8' });
        fs.createReadStream(HELPERS_FILE).pipe(res);
        return;
      }
      if (url.pathname === '/scene.js') {
        res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8' });
        fs.createReadStream(absScene).pipe(res);
        return;
      }
      if (url.pathname.startsWith('/three/')) {
        const rel = url.pathname.slice('/three/'.length);
        const safePath = path.resolve(THREE_ROOT, rel);
        if (!safePath.startsWith(THREE_ROOT) || !fs.existsSync(safePath) || !fs.statSync(safePath).isFile()) {
          res.writeHead(404);
          res.end('not found');
          return;
        }
        res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8', 'Cache-Control': 'public, max-age=3600' });
        fs.createReadStream(safePath).pipe(res);
        return;
      }
      if (url.pathname === '/still' && req.method === 'POST') {
        stillMs = url.searchParams.get('ms');
        const chunks = [];
        req.on('data', (c) => chunks.push(c));
        req.on('end', () => {
          fs.writeFileSync(outPath, Buffer.concat(chunks));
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
          cleanup(new Error(`Three.js 4K incomplete shard: received ${receivedFrames}/${shardFrames} frames`));
          return;
        }
        if (ff) ff.stdin.end();
        ffDone.then(() => {
          if (settled) return;
          settled = true;
          try { if (chrome && !chrome.killed) chrome.kill(); } catch {}
          try { server.close(); } catch {}
          resolve({ outPath, frames: isStill ? 1 : receivedFrames, width, height, fps, stillMs });
        }).catch(cleanup);
        return;
      }
      if (url.pathname === '/fail') {
        res.writeHead(200);
        res.end('noted');
        cleanup(new Error(`Three.js 4K render error: ${url.searchParams.get('msg')}`));
        return;
      }
      res.writeHead(404);
      res.end();
    });

    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      chrome = spawn(
        chromeExe,
        buildChromeArgs({ url: `http://127.0.0.1:${port}/`, webgl: true }),
        { stdio: 'ignore' },
      );
      chrome.on('error', cleanup);
      chrome.on('exit', (code, sig) => {
        if (!settled) cleanup(new Error(`Headless Chrome exited prematurely (code=${code}, sig=${sig})`));
      });
    });
  });
}

function parseCli(argv) {
  const args = {
    scene: '', out: '', width: 3840, height: 2160, fps: 24, frames: 240,
    startFrame: 0, endFrame: undefined, still: -1, losslessShard: false,
    loopCheckPng: '', cropOut: '', configJson: '{}',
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
    else if (k === '--still') args.still = Number(argv[++i]);
    else if (k === '--lossless-shard') args.losslessShard = true;
    else if (k === '--loop-check-png') args.loopCheckPng = argv[++i];
    else if (k === '--crop-out') args.cropOut = argv[++i];
    else if (k === '--config') args.configJson = argv[++i];
  }
  return args;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const a = parseCli(process.argv.slice(2));
  if (!a.scene || !a.out) {
    console.error('Usage: node render-three3d-4k.js --scene <file.js> --out <out.mp4|mkv|png> [options]');
    process.exit(1);
  }
  const t0 = Date.now();
  let lastLog = 0;
  const res = await renderThree3d4k({
    sceneModulePath: a.scene,
    outPath: a.out,
    width: a.width,
    height: a.height,
    fps: a.fps,
    frames: a.frames,
    startFrame: a.startFrame,
    endFrame: a.endFrame,
    stillFrame: a.still,
    losslessShard: a.losslessShard,
    loopCheckPngPath: a.loopCheckPng,
    config: JSON.parse(a.configJson || '{}'),
    onProgress: (cur, tot) => {
      if (cur === 1 || cur === tot || cur - lastLog >= 20) {
        lastLog = cur;
        console.log(`Progress: ${cur}/${tot} (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
      }
    },
  });
  const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
  console.log(`DONE: ${res.outPath} frames=${res.frames} (${elapsed}s)`);
  if (a.still >= 0 && a.cropOut) {
    const cw = Math.round(a.width * 0.25);
    const ch = Math.round(a.height * 0.25);
    const cx = Math.round((a.width - cw) * 0.5);
    const cy = Math.round((a.height - ch) * 0.5);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', res.outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, a.cropOut]);
    console.log(`CROP: ${a.cropOut}`);
  }
}
