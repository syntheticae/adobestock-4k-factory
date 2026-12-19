import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { getActiveNonAiBatchDir } from './render-canvas-4k.js';

export { getActiveNonAiBatchDir };

function buildWebgl2HarnessHtml({ fragmentShader, width, height, fps, frames, stillFrame = -1 }) {
  return `<!doctype html>
<html>
<head><meta charset="utf-8" /><style>body{margin:0;background:#000;overflow:hidden;}</style></head>
<body>
<canvas id="c" width="${width}" height="${height}"></canvas>
<script>
const W = ${width}, H = ${height}, FPS = ${fps}, FRAMES = ${frames}, STILL_FRAME = ${stillFrame};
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

  const locRes   = gl.getUniformLocation(prog, 'uRes');
  const locPhase = gl.getUniformLocation(prog, 'uPhase');
  const locFrame = gl.getUniformLocation(prog, 'uFrame');
  const locFlipY = gl.getUniformLocation(prog, 'uFlipY');

  const drawOne = (frameIdx, flipY) => {
    const u = (frameIdx % FRAMES) / FRAMES;
    const phase = u * Math.PI * 2.0;
    gl.uniform2f(locRes, W, H);
    gl.uniform1f(locPhase, phase);
    gl.uniform1f(locFrame, frameIdx % FRAMES);
    gl.uniform1f(locFlipY, flipY);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.finish();
  };

  if (STILL_FRAME >= 0) {
    const t0 = performance.now();
    drawOne(STILL_FRAME, 0.0);
    const gpuMs = (performance.now() - t0).toFixed(1);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
    const res = await fetch('/still?gpuMs=' + gpuMs, { method: 'POST', body: blob });
    if (!res.ok) throw new Error('Still upload failed');
    await fetch('/done');
    return;
  }

  const pixelBuf = new Uint8Array(W * H * 4);
  for (let f = 0; f < FRAMES; f++) {
    drawOne(f, 1.0);
    gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, pixelBuf);
    const res = await fetch('/frame?i=' + f, { method: 'POST', body: pixelBuf });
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

export async function renderWebgl24k({
  fragmentShader,
  outPath,
  chromeExe = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  width = 3840,
  height = 2160,
  fps = 24,
  frames = 240,
  stillFrame = -1,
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

  const html = buildWebgl2HarnessHtml({ fragmentShader, width, height, fps, frames, stillFrame });
  const expectedBytes = width * height * 4;
  let receivedFrames = 0;
  let stillGpuMs = null;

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
      if (url.pathname === '/still' && req.method === 'POST') {
        stillGpuMs = url.searchParams.get('gpuMs');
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
          resolve({ outPath, frames: isStill ? 1 : receivedFrames, width, height, fps, stillGpuMs });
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
