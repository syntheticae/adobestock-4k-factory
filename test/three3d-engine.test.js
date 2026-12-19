import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { renderThree3d4k } from '../three/render-three3d-4k.js';

function getSsimAll(imgA, imgB) {
  const res = spawnSync('ffmpeg', ['-i', imgA, '-i', imgB, '-lavfi', 'ssim', '-f', 'null', '-'], {
    encoding: 'utf8',
  });
  const text = `${res.stdout || ''}\n${res.stderr || ''}`;
  const m = text.match(/All:([0-9.]+)/);
  if (!m) throw new Error(`Could not parse SSIM from ffmpeg output: ${text}`);
  return Number(m[1]);
}

test('renderThree3d4k renders offline local Three.js PBR stills with bit-exact loop SSIM(f0, f240) == 1.0', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'three3d-test-'));
  try {
    const f0 = path.join(tmp, 'f0.png');
    const f120 = path.join(tmp, 'f120.png');
    const f240 = path.join(tmp, 'f240.png');
    const scenePath = path.resolve('three', 'scene_smoke_porcelain_brass_4k.js');

    await renderThree3d4k({ sceneModulePath: scenePath, outPath: f0, width: 640, height: 360, fps: 24, frames: 240, stillFrame: 0 });
    await renderThree3d4k({ sceneModulePath: scenePath, outPath: f120, width: 640, height: 360, fps: 24, frames: 240, stillFrame: 120 });
    await renderThree3d4k({ sceneModulePath: scenePath, outPath: f240, width: 640, height: 360, fps: 24, frames: 240, stillFrame: 240 });

    assert.ok(fs.statSync(f0).size > 5000, 'f0 PNG should be non-trivial rendered image');
    assert.ok(fs.statSync(f120).size > 5000, 'f120 PNG should be non-trivial rendered image');
    const loopSsim = getSsimAll(f0, f240);
    const midSsim = getSsimAll(f0, f120);
    assert.equal(loopSsim, 1.0, `Expected exact seamless loop SSIM=1.0, got ${loopSsim}`);
    assert.ok(midSsim < 0.999, `Expected actual animation motion between f0 and f120, got SSIM=${midSsim}`);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
