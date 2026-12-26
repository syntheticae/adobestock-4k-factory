import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { getActiveNonAiBatchDir } from './render-canvas-4k.js';
import { resolveChromeExecutable, resolveDefaultFontsDir, buildChromeArgs } from '../src/chrome-env.js';
import { HYBRID_FONT_CSS } from './lib/hybrid-canvas-kit.js';

export { getActiveNonAiBatchDir };

function buildWebgl2HarnessHtml({
  fragmentShader,
  width,
  height,
  fps,
  frames,
  startFrame = 0,
  endFrame = frames - 1,
  stillFrame = -1,
  motionStripFrames = [],
  hasFirstFramePng = false,
  hasLoopCheckPng = false,
  drawCanvas2dSource = '',
  canvas2dWidth = 0,
  canvas2dHeight = 0,
  loop = true,
}) {
  const hasCanvas2d = Boolean(drawCanvas2dSource);
  return `<!doctype html>
<html>
<head><meta charset="utf-8" /><style>${hasCanvas2d ? HYBRID_FONT_CSS : ''}body{margin:0;background:#000;overflow:hidden;}</style></head>
<body>
<canvas id="c" width="${width}" height="${height}"></canvas>
<script>
const W = ${width}, H = ${height}, FPS = ${fps}, FRAMES = ${frames}, STILL_FRAME = ${stillFrame};
const START_FRAME = ${startFrame}, END_FRAME = ${endFrame};
const STRIP_FRAMES = ${JSON.stringify(motionStripFrames)};
const HAS_FIRST_PNG = ${Boolean(hasFirstFramePng)};
const HAS_LOOP_PNG = ${Boolean(hasLoopCheckPng)};
const IS_LOOP = ${Boolean(loop)};
const HAS_C2D = ${hasCanvas2d};
const C2D_W = ${canvas2dWidth || width}, C2D_H = ${canvas2dHeight || height};
const DRAW_C2D = ${hasCanvas2d ? `(${drawCanvas2dSource})` : 'null'};
const FS_SRC = ${JSON.stringify(fragmentShader)};
const VS_SRC = \`#version 300 es
void main() {
  vec2 p[3] = vec2[](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
  gl_Position = vec4(p[gl_VertexID], 0.0, 1.0);
}\`;

async function run() {
  const canvas = document.getElementById('c');
  const gl = canvas.getContext('webgl2', {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    preserveDrawingBuffer: true,
    powerPreference: 'high-performance',
  });
  if (!gl) throw new Error('WebGL2 unavailable in headless Chrome');

  const compile = (type, src) => {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      throw new Error((type === gl.VERTEX_SHADER ? 'VS' : 'FS') + ' compile error: ' + gl.getShaderInfoLog(sh));
    }
    return sh;
  };

  const vs = compile(gl.VERTEX_SHADER, VS_SRC);
  const fs = compile(gl.FRAGMENT_SHADER, FS_SRC);
  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    throw new Error('Link error: ' + gl.getProgramInfoLog(prog));
  }
  gl.useProgram(prog);
  gl.viewport(0, 0, W, H);

  const locRes    = gl.getUniformLocation(prog, 'uRes');
  const locPhase  = gl.getUniformLocation(prog, 'uPhase');
  const locFrame  = gl.getUniformLocation(prog, 'uFrame');
  const locFrames = gl.getUniformLocation(prog, 'uFrames');
  const locFlipY  = gl.getUniformLocation(prog, 'uFlipY');
  const locTex    = gl.getUniformLocation(prog, 'uCanvasTex');

  let c2d = null, ctx2d = null, tex2d = null;
  if (HAS_C2D) {
    await document.fonts.ready;
    await Promise.all([
      document.fonts.load('300 120px StudioMontserrat'),
      document.fonts.load('400 120px StudioMontserrat'),
      document.fonts.load('500 120px StudioMontserrat'),
      document.fonts.load('600 120px StudioMontserrat'),
    ]);
    c2d = document.createElement('canvas');
    c2d.width = C2D_W;
    c2d.height = C2D_H;
    ctx2d = c2d.getContext('2d', { alpha: true, willReadFrequently: false });
    ctx2d.imageSmoothingEnabled = true;
    ctx2d.imageSmoothingQuality = 'high';
    tex2d = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex2d);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    if (locTex !== null) gl.uniform1i(locTex, 0);
  }

  const drawOne = (frameIdx, flipY) => {
    const fEffective = IS_LOOP ? (frameIdx % FRAMES) : Math.max(0, Math.min(FRAMES - 1, frameIdx));
    const u = IS_LOOP ? (fEffective / FRAMES) : (fEffective / Math.max(1, FRAMES - 1));
    const phase = u * Math.PI * 2.0;
    if (HAS_C2D && DRAW_C2D) {
      ctx2d.save();
      ctx2d.setTransform(1, 0, 0, 1, 0, 0);
      ctx2d.clearRect(0, 0, C2D_W, C2D_H);
      DRAW_C2D(ctx2d, C2D_W, C2D_H, fEffective, FRAMES, phase);
      ctx2d.restore();
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex2d);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c2d);
      gl.generateMipmap(gl.TEXTURE_2D);
    }
    gl.uniform2f(locRes, W, H);
    gl.uniform1f(locPhase, phase);
    gl.uniform1f(locFrame, fEffective);
    if (locFrames !== null) gl.uniform1f(locFrames, FRAMES);
    gl.uniform1f(locFlipY, flipY);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.finish();
  };

  if (STILL_FRAME >= 0) {
    const syncPx = new Uint8Array(4);
    const t0 = performance.now();
    drawOne(STILL_FRAME, 0.0);
    // Force synchronous SwiftShader rasterization completion before measuring stillGpuMs
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, syncPx);
    const gpuMs = (performance.now() - t0).toFixed(1);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
    const res = await fetch('/still?gpuMs=' + gpuMs, { method: 'POST', body: blob });
    if (!res.ok) throw new Error('Still upload failed');

    if (STRIP_FRAMES.length > 0) {
      const cols = 2;
      const rows = Math.ceil(STRIP_FRAMES.length / cols);
      const cellW = W >= H ? 960 : 540;
      const cellH = Math.round(cellW * (H / W));
      const strip = document.createElement('canvas');
      strip.width = cellW * cols;
      strip.height = cellH * rows;
      const sctx = strip.getContext('2d');
      sctx.fillStyle = '#08080a';
      sctx.fillRect(0, 0, strip.width, strip.height);
      const stampCell = (idx, fIdx) => {
        const cx = (idx % cols) * cellW;
        const cy = Math.floor(idx / cols) * cellH;
        sctx.drawImage(canvas, 0, 0, W, H, cx, cy, cellW, cellH);
        const sec = (fIdx / FPS).toFixed(1);
        const label = 't=' + sec + 's (f' + fIdx + ')';
        sctx.fillStyle = 'rgba(0,0,0,0.68)';
        sctx.fillRect(cx + 12, cy + 12, 178, 34);
        sctx.fillStyle = '#ffffff';
        sctx.font = '600 20px monospace';
        sctx.fillText(label, cx + 22, cy + 36);
      };
      // Reuse STILL_FRAME already in framebuffer (avoids redundant 5th 4K draw -> 20% faster proof!)
      for (let idx = 0; idx < STRIP_FRAMES.length; idx++) {
        if (STRIP_FRAMES[idx] === STILL_FRAME) stampCell(idx, STILL_FRAME);
      }
      for (let idx = 0; idx < STRIP_FRAMES.length; idx++) {
        const fIdx = STRIP_FRAMES[idx];
        if (fIdx === STILL_FRAME) continue;
        drawOne(fIdx, 0.0);
        stampCell(idx, fIdx);
      }
      sctx.strokeStyle = 'rgba(255,255,255,0.22)';
      sctx.lineWidth = 2;
      sctx.beginPath();
      sctx.moveTo(cellW, 0); sctx.lineTo(cellW, strip.height);
      sctx.moveTo(0, cellH); sctx.lineTo(strip.width, cellH);
      sctx.stroke();
      const sBlob = await new Promise((resolve) => strip.toBlob(resolve, 'image/png'));
      const sRes = await fetch('/strip', { method: 'POST', body: sBlob });
      if (!sRes.ok) throw new Error('Strip upload failed');
    }

    await fetch('/done');
    return;
  }

  if (HAS_FIRST_PNG) {
    drawOne(0, 0.0);
    const f0Blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
    const f0Res = await fetch('/first', { method: 'POST', body: f0Blob });
    if (!f0Res.ok) throw new Error('First frame PNG upload failed');
  }

  const pixelBuf = new Uint8Array(W * H * 4);
  for (let f = START_FRAME; f <= END_FRAME; f++) {
    drawOne(f, 1.0);
    gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, pixelBuf);
    const res = await fetch('/frame?i=' + f, { method: 'POST', body: pixelBuf });
    if (!res.ok) throw new Error('Frame upload failed at ' + f);
  }

  if (HAS_LOOP_PNG) {
    drawOne(FRAMES, 0.0);
    const fnBlob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
    const fnRes = await fetch('/loop', { method: 'POST', body: fnBlob });
    if (!fnRes.ok) throw new Error('Loop check PNG upload failed');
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

export async function renderWebgl24k({
  fragmentShader,
  outPath,
  chromeExe = resolveChromeExecutable(),
  fontsDir = resolveDefaultFontsDir(),
  width = 3840,
  height = 2160,
  fps = 24,
  frames = 240,
  startFrame = 0,
  endFrame = frames - 1,
  shardMode = '',
  stillFrame = -1,
  motionStripFrames = [],
  motionStripOutPath = '',
  firstFramePngPath = '',
  loopCheckPngPath = '',
  maxSecPerFrame = 0,
  drawCanvas2d = null,
  canvas2dScale = 0.5,
  loop = true,
  onProgress = () => {},
}) {
  fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });
  if (motionStripOutPath) fs.mkdirSync(path.dirname(path.resolve(motionStripOutPath)), { recursive: true });
  if (firstFramePngPath) fs.mkdirSync(path.dirname(path.resolve(firstFramePngPath)), { recursive: true });
  if (loopCheckPngPath) fs.mkdirSync(path.dirname(path.resolve(loopCheckPngPath)), { recursive: true });
  const isStill = stillFrame >= 0;
  const clampedStart = Math.max(0, Math.min(frames - 1, startFrame));
  const clampedEnd = Math.max(clampedStart, Math.min(frames - 1, endFrame));
  const rangeFrames = clampedEnd - clampedStart + 1;
  const tStartMs = Date.now();

  let ff = null;
  let ffErr = '';
  let ffDone = Promise.resolve();

  if (!isStill) {
    const gop = Math.max(12, Math.round(fps / 2));
    const isCrf10Shard = shardMode === 'crf10';
    const ffArgs = isCrf10Shard
      ? [
          '-y',
          '-v', 'error',
          '-f', 'rawvideo',
          '-pix_fmt', 'rgba',
          '-s', `${width}x${height}`,
          '-r', String(fps),
          '-i', 'pipe:0',
          '-vf', 'scale=out_color_matrix=bt709:out_range=tv',
          '-c:v', 'libx264',
          '-crf', '10',
          '-preset', 'fast',
          '-pix_fmt', 'yuv444p',
          '-colorspace', 'bt709',
          '-color_primaries', 'bt709',
          '-color_trc', 'bt709',
          '-g', String(gop),
          '-bf', '0',
          '-x264-params', 'colorprim=bt709:transfer=bt709:colormatrix=bt709',
          '-threads', '4',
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

  const drawCanvas2dSource = typeof drawCanvas2d === 'function'
    ? drawCanvas2d.toString()
    : (typeof drawCanvas2d === 'string' ? drawCanvas2d.trim() : '');
  const c2dScale = Math.max(0.25, Math.min(1.0, Number(canvas2dScale) || 0.5));
  const canvas2dWidth = drawCanvas2dSource ? Math.max(64, Math.round((width * c2dScale) / 2) * 2) : 0;
  const canvas2dHeight = drawCanvas2dSource ? Math.max(64, Math.round((height * c2dScale) / 2) * 2) : 0;

  const html = buildWebgl2HarnessHtml({
    fragmentShader,
    width,
    height,
    fps,
    frames,
    startFrame: clampedStart,
    endFrame: clampedEnd,
    stillFrame,
    motionStripFrames: isStill && motionStripOutPath ? motionStripFrames : [],
    hasFirstFramePng: !isStill && Boolean(firstFramePngPath),
    hasLoopCheckPng: !isStill && Boolean(loopCheckPngPath) && loop !== false,
    drawCanvas2dSource,
    canvas2dWidth,
    canvas2dHeight,
    loop: loop !== false,
  });
  const expectedBytes = width * height * 4;
  let receivedFrames = 0;
  let stillGpuMs = null;

  return new Promise((resolve, reject) => {
    let chrome = null;
    let settled = false;
    let watchdog = null;
    const killChromeTree = () => {
      if (!chrome || chrome.killed || !chrome.pid) return;
      if (process.platform !== 'win32') {
        const pid = chrome.pid;
        try { process.kill(-pid, 'SIGTERM'); } catch {
          try { chrome.kill('SIGTERM'); } catch {}
        }
        const tk = setTimeout(() => {
          try { process.kill(-pid, 'SIGKILL'); } catch {}
        }, 1500);
        if (tk.unref) tk.unref();
      } else {
        try { chrome.kill(); } catch {}
      }
    };
    const onSig = () => cleanup(new Error('Render interrupted by signal'));
    const detachSignals = () => {
      process.removeListener('SIGINT', onSig);
      process.removeListener('SIGTERM', onSig);
    };
    process.once('SIGINT', onSig);
    process.once('SIGTERM', onSig);

    const cleanup = (err) => {
      if (settled) return;
      settled = true;
      detachSignals();
      if (watchdog) { clearTimeout(watchdog); watchdog = null; }
      killChromeTree();
      try { server.close(); } catch {}
      if (err) {
        try { if (ff) ff.stdin.destroy(); } catch {}
        reject(err);
      }
    };
    if (isStill && maxSecPerFrame > 0) {
      const stripCount = motionStripOutPath ? motionStripFrames.length : 0;
      const proofWatchdogMs = Math.max(45000, Math.round(maxSecPerFrame * 1000 * (stripCount + 2) + 25000));
      watchdog = setTimeout(() => {
        cleanup(new Error(`[RENDER_BUDGET_EXCEEDED] Proof render exceeded watchdog ${proofWatchdogMs}ms`));
      }, proofWatchdogMs);
    }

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
          const ext = path.extname(fname).toLowerCase();
          const mime = ext === '.ttf' ? 'font/ttf' : ext === '.woff2' ? 'font/woff2' : 'font/otf';
          res.writeHead(200, { 'Content-Type': mime, 'Cache-Control': 'public, max-age=3600' });
          fs.createReadStream(fpath).pipe(res);
        } else {
          res.writeHead(404);
          res.end('font not found');
        }
        return;
      }
      if (url.pathname === '/still' && req.method === 'POST') {
        stillGpuMs = url.searchParams.get('gpuMs');
        const chunks = [];
        req.on('data', (c) => chunks.push(c));
        req.on('end', () => {
          fs.writeFileSync(outPath, Buffer.concat(chunks));
          const firstFrameSec = Number(stillGpuMs) / 1000;
          if (maxSecPerFrame > 0 && Number.isFinite(firstFrameSec) && firstFrameSec > maxSecPerFrame) {
            res.writeHead(500);
            res.end('budget exceeded');
            cleanup(new Error(`[RENDER_BUDGET_EXCEEDED] First frame took ${firstFrameSec.toFixed(2)}s > ${maxSecPerFrame}s budget`));
            return;
          }
          res.writeHead(200);
          res.end('ok');
        });
        return;
      }
      if (url.pathname === '/strip' && req.method === 'POST') {
        const chunks = [];
        req.on('data', (c) => chunks.push(c));
        req.on('end', () => {
          if (motionStripOutPath) fs.writeFileSync(motionStripOutPath, Buffer.concat(chunks));
          res.writeHead(200);
          res.end('ok');
        });
        return;
      }
      if (url.pathname === '/first' && req.method === 'POST') {
        const chunks = [];
        req.on('data', (c) => chunks.push(c));
        req.on('end', () => {
          if (firstFramePngPath) fs.writeFileSync(firstFramePngPath, Buffer.concat(chunks));
          res.writeHead(200);
          res.end('ok');
        });
        return;
      }
      if (url.pathname === '/loop' && req.method === 'POST') {
        const chunks = [];
        req.on('data', (c) => chunks.push(c));
        req.on('end', () => {
          if (loopCheckPngPath) fs.writeFileSync(loopCheckPngPath, Buffer.concat(chunks));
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
          onProgress(receivedFrames, rangeFrames);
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
          detachSignals();
          if (watchdog) { clearTimeout(watchdog); watchdog = null; }
          killChromeTree();
          try { server.close(); } catch {}
          const elapsedSec = Number(((Date.now() - tStartMs) / 1000).toFixed(2));
          const renderedCount = isStill ? 1 : receivedFrames;
          resolve({
            outPath,
            frames: renderedCount,
            totalFrames: frames,
            startFrame: clampedStart,
            endFrame: clampedEnd,
            width,
            height,
            fps,
            stillGpuMs,
            elapsedSec,
            secPerFrame: Number((elapsedSec / Math.max(1, renderedCount)).toFixed(3)),
          });
        }).catch(cleanup);
        return;
      }
      if (url.pathname === '/fail') {
        res.writeHead(200);
        res.end('noted');
        cleanup(new Error(`WebGL2 4K render error: ${url.searchParams.get('msg')}`));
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
        { stdio: 'ignore', detached: process.platform !== 'win32' },
      );
      chrome.on('error', cleanup);
    });
  });
}
