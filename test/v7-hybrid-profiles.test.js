import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { lintGlslSource, auditProofPixels } from '../src/forensic-gate.js';
import { validateGlslWithGlslang, resolveGlslangBin } from '../src/glsl-validator.js';
import { loadAndValidateManifest, expandMatrixJobs } from '../src/batch-manifest.js';
import { composeHybridFragmentShader } from '../vector/lib/hybrid-canvas-kit.js';
import { renderWebgl24k } from '../vector/render-webgl2-4k.js';

function meanTopBottomLuma(imgPath) {
  const meta = JSON.parse(execFileSync(
    'ffprobe',
    ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'json', imgPath],
    { encoding: 'utf8' },
  ));
  const { width, height } = meta.streams[0];
  const buf = execFileSync(
    'ffmpeg',
    ['-v', 'error', '-i', imgPath, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', 'pipe:1'],
    { maxBuffer: width * height * 3 + 1024 * 1024 },
  );
  let topSum = 0, topCnt = 0, botSum = 0, botCnt = 0;
  const topEnd = Math.floor(height * 0.22);
  const botStart = Math.floor(height * 0.78);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 3;
      const lum = 0.299 * buf[i] + 0.587 * buf[i + 1] + 0.114 * buf[i + 2];
      if (y < topEnd) { topSum += lum; topCnt++; }
      else if (y >= botStart) { botSum += lum; botCnt++; }
    }
  }
  return { topMean: topSum / Math.max(1, topCnt), botMean: botSum / Math.max(1, botCnt) };
}

function makeSolidPng(outPath, w, h, rgb) {
  const [r, g, b] = rgb;
  const raw = Buffer.alloc(w * h * 3);
  for (let i = 0; i < raw.length; i += 3) {
    raw[i] = r; raw[i + 1] = g; raw[i + 2] = b;
  }
  execFileSync('ffmpeg', [
    '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', `${w}x${h}`, '-i', 'pipe:0', outPath,
  ], { input: raw });
}

function make4QuadStripPng(outPath, cw, ch, quadRgbs) {
  const w = cw * 2, h = ch * 2;
  const raw = Buffer.alloc(w * h * 3);
  for (let q = 0; q < 4; q++) {
    const ox = (q % 2) * cw;
    const oy = Math.floor(q / 2) * ch;
    const [r, g, b] = quadRgbs[q];
    for (let y = 0; y < ch; y++) {
      for (let x = 0; x < cw; x++) {
        const i = ((oy + y) * w + (ox + x)) * 3;
        raw[i] = r; raw[i + 1] = g; raw[i + 2] = b;
      }
    }
  }
  execFileSync('ffmpeg', [
    '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', `${w}x${h}`, '-i', 'pipe:0', outPath,
  ], { input: raw });
}

test('V7 hybrid-canvas-kit composes valid GLSL 300 es passing lint and glslangValidator', (t) => {
  const src = composeHybridFragmentShader([], `
void main() {
  vec2 uv = hybridUv(gl_FragCoord.xy, uRes, uFlipY);
  float depthOff = 0.0;
  vec2 puv = projectTiltedPlaneUV(uv, 0.22, -0.18, 1.0, depthOff);
  vec3 col = sampleTiltShiftDOF(uCanvasTex, puv, vec2(0.5, 0.5), 0.25, 8.0, uRes);
  col += evalOpticalHalation(uCanvasTex, puv, uRes, 0.65, vec3(0.95, 0.55, 0.25)) * 0.4;
  col = evalAnalogFilmOptics(col, gl_FragCoord.xy, uv, uFrame, 0.02, 0.15, 0.10);
  fragColor = vec4(applyFilmicDither(col, gl_FragCoord.xy, 1.0), 1.0);
}`);
  const lint = lintGlslSource(src, { profile: 'progressive_utility' });
  assert.equal(lint.ok, true, lint.errors.join('; '));
  if (!resolveGlslangBin()) {
    t.skip('glslangValidator not installed');
    return;
  }
  const check = validateGlslWithGlslang(src);
  assert.equal(check.ok, true, check.errors.join('; '));
});

test('V7 Hybrid Canvas2D -> WebGL2 renders right-side-up Montserrat marker identically on still (uFlipY=0) and shard MP4 (uFlipY=1)', async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'v7-hybrid-orient-'));
  const frag = composeHybridFragmentShader([], `
void main() {
  vec2 uv = hybridUv(gl_FragCoord.xy, uRes, uFlipY);
  vec3 c = texture(uCanvasTex, uv).rgb;
  fragColor = vec4(c, 1.0);
}`);
  const drawCanvas2d = (ctx, W, H) => {
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, Math.round(H * 0.22));
    ctx.fillStyle = '#ffffff';
    ctx.font = '600 44px StudioMontserrat';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('TOP', W * 0.5, Math.round(H * 0.04));
  };
  try {
    const stillPng = path.join(tmpDir, 'still.png');
    const shardMkv = path.join(tmpDir, 'shard.mkv');
    await renderWebgl24k({
      fragmentShader: frag,
      outPath: stillPng,
      width: 320,
      height: 180,
      fps: 24,
      frames: 4,
      stillFrame: 0,
      drawCanvas2d,
      canvas2dScale: 1.0,
      loop: false,
    });
    await renderWebgl24k({
      fragmentShader: frag,
      outPath: shardMkv,
      width: 320,
      height: 180,
      fps: 24,
      frames: 4,
      startFrame: 0,
      endFrame: 1,
      shardMode: 'crf10',
      drawCanvas2d,
      canvas2dScale: 1.0,
      loop: false,
    });
    const stillStats = meanTopBottomLuma(stillPng);
    const shardStats = meanTopBottomLuma(shardMkv);
    assert.ok(stillStats.topMean > 200, `still topMean too low: ${stillStats.topMean}`);
    assert.ok(stillStats.botMean < 10, `still botMean too high: ${stillStats.botMean}`);
    assert.ok(shardStats.topMean > 200, `shard MP4 upside-down! topMean=${shardStats.topMean}, botMean=${shardStats.botMean}`);
    assert.ok(shardStats.botMean < 15, `shard MP4 upside-down! botMean=${shardStats.botMean}`);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('V7 forensic-gate 3 profiles: vibrant AA, vfx_overlay black floor, progressive_utility & luma_matte', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'v7-profiles-'));
  try {
    // 1. vfx_overlay: pure black floor + bright center energy PASSES; milky grey floor FAILS
    const blackStill = path.join(tmpDir, 'black_still.png');
    const w = 160, h = 120;
    const rawGood = Buffer.alloc(w * h * 3, 0);
    for (let y = 40; y < 80; y++) {
      for (let x = 50; x < 110; x++) {
        const i = (y * w + x) * 3;
        rawGood[i] = 220; rawGood[i + 1] = 230; rawGood[i + 2] = 240;
      }
    }
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', `${w}x${h}`, '-i', 'pipe:0', blackStill], { input: rawGood });
    const vfxStrip = path.join(tmpDir, 'vfx_strip.png');
    make4QuadStripPng(vfxStrip, 120, 120, [[10, 10, 10], [40, 40, 40], [80, 80, 80], [25, 25, 25]]);
    const vfxPass = auditProofPixels({ stillPath: blackStill, stripPath: vfxStrip, profile: 'vfx_overlay', overlayBg: 'black' });
    assert.equal(vfxPass.ok, true, vfxPass.errors.join('; '));

    const greyStill = path.join(tmpDir, 'grey_still.png');
    makeSolidPng(greyStill, w, h, [22, 22, 24]);
    const vfxFail = auditProofPixels({ stillPath: greyStill, stripPath: vfxStrip, profile: 'vfx_overlay', overlayBg: 'black' });
    assert.equal(vfxFail.ok, false);
    assert.ok(vfxFail.errors.some((e) => /black overlay floor/i.test(e)));

    // 2. progressive_utility: moving strip PASSES, frozen strip FAILS, luma_matte checks full 0..255 range
    const progStill = path.join(tmpDir, 'prog_still.png');
    makeSolidPng(progStill, w, h, [120, 90, 70]);
    const movingStrip = path.join(tmpDir, 'moving_strip.png');
    make4QuadStripPng(movingStrip, 120, 120, [[10, 10, 10], [85, 85, 85], [160, 160, 160], [235, 235, 235]]);
    const frozenStrip = path.join(tmpDir, 'frozen_strip.png');
    make4QuadStripPng(frozenStrip, 120, 120, [[90, 90, 90], [90, 90, 90], [90, 90, 90], [90, 90, 90]]);
    assert.equal(auditProofPixels({ stillPath: progStill, stripPath: movingStrip, profile: 'progressive_utility', loop: false }).ok, true);
    const frozenRes = auditProofPixels({ stillPath: progStill, stripPath: frozenStrip, profile: 'progressive_utility', loop: false });
    assert.equal(frozenRes.ok, false);
    assert.ok(frozenRes.errors.some((e) => /frozen/i.test(e)));

    const lumaStrip = path.join(tmpDir, 'luma_strip.png');
    make4QuadStripPng(lumaStrip, 120, 120, [[0, 0, 0], [90, 90, 90], [180, 180, 180], [255, 255, 255]]);
    const lumaStill = path.join(tmpDir, 'luma_still.png');
    makeSolidPng(lumaStill, w, h, [255, 255, 255]);
    assert.equal(auditProofPixels({ stillPath: lumaStill, stripPath: lumaStrip, profile: 'progressive_utility', overlayBg: 'luma_matte', loop: false }).ok, true);

    // 3. pbr_loop mode: vibrant enforces WCAG AA (>= 4.5:1 best polarity) instead of 10:1 dark
    const vibStill = path.join(tmpDir, 'vib_still.png');
    makeSolidPng(vibStill, w, h, [95, 50, 130]); // contrast vs white ~7.8:1 (fails 10:1 dark, passes 4.5:1 vibrant!)
    const vibStrip = path.join(tmpDir, 'vib_strip.png');
    make4QuadStripPng(vibStrip, 120, 120, [[90, 48, 125], [96, 52, 132], [100, 55, 136], [92, 50, 128]]);
    const darkStrict = auditProofPixels({ stillPath: vibStill, stripPath: vibStrip, profile: 'pbr_loop', mode: 'dark' });
    assert.equal(darkStrict.ok, false);
    const vibOk = auditProofPixels({ stillPath: vibStill, stripPath: vibStrip, profile: 'pbr_loop', mode: 'vibrant' });
    assert.equal(vibOk.ok, true, vibOk.errors.join('; '));
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('V7 batch-manifest loop:false disables includeFirstCheck and includeLoopCheck', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'v7-manifest-'));
  try {
    const mPath = path.join(tmpDir, 'manifest.json');
    fs.writeFileSync(mPath, JSON.stringify({
      batchId: 'NonAI_027_drop1',
      jobs: [
        { id: 'n27_01', engine: 'webgl2', entry: 'vector/scene_a.js', outputFilename: 'LoopA.mp4', width: 3840, height: 2160, fps: 24, frames: 240, shards: 4 },
        { id: 'n27_02', engine: 'webgl2', entry: 'vector/scene_b.js', outputFilename: 'CountdownB.mp4', width: 3840, height: 2160, fps: 24, frames: 240, shards: 4, loop: false },
      ],
    }));
    const m = loadAndValidateManifest(mPath);
    const exp = expandMatrixJobs(m, { mode: 'full' });
    const aShards = exp.webShards.filter((s) => s.jobId === 'n27_01');
    const bShards = exp.webShards.filter((s) => s.jobId === 'n27_02');
    assert.equal(aShards[0].includeFirstCheck, true);
    assert.equal(aShards[3].includeLoopCheck, true);
    assert.equal(bShards.every((s) => s.includeFirstCheck === false && s.includeLoopCheck === false), true);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
