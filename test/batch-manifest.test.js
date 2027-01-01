import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { loadAndValidateManifest, expandMatrixJobs, computeWeightedShards } from '../src/batch-manifest.js';

function writeTempManifest(obj) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'manifest-test-'));
  const file = path.join(dir, 'manifest.json');
  fs.writeFileSync(file, JSON.stringify(obj, null, 2));
  return { dir, file };
}

test('rejects duplicate outputFilename, invalid engine, and frames < 168 (min 7.0s @ 24fps)', () => {
  const { dir, file } = writeTempManifest({
    batchId: 'NonAI_012',
    jobs: [
      { id: 'a', engine: 'canvas2d', entry: 'vector/a.js', outputFilename: 'dup.mp4', width: 3840, height: 2160, fps: 24, frames: 240, shards: 1, wave: 1 },
      { id: 'b', engine: 'invalid_engine', entry: 'vector/b.js', outputFilename: 'dup.mp4', width: 3840, height: 2160, fps: 24, frames: 120, shards: 1, wave: 1 },
    ],
  });
  try {
    assert.throws(() => loadAndValidateManifest(file), /duplicate|engine|frames|7\.0s/i);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('explicitly rejects 5.0s (120f @ 24fps) Blender job under >= 7.0s duration rule', () => {
  const { dir, file } = writeTempManifest({
    batchId: 'NonAI_012',
    jobs: [
      { id: 'short5s', engine: 'blender-cycles', entry: 'blender/x.py', outputFilename: 'Too Short 4K.mp4', width: 3840, height: 2160, fps: 24, frames: 120, shards: 10, wave: 2 },
    ],
  });
  try {
    assert.throws(() => loadAndValidateManifest(file), /168|7\.0s/i);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('expands 240f 6-shard three3d job contiguously 0..239 with zero gaps or overlaps', () => {
  const { dir, file } = writeTempManifest({
    batchId: 'NonAI_012',
    jobs: [
      { id: 'hero3d', engine: 'three3d', entry: 'three/scene_x.js', outputFilename: 'Hero 3D 4K loop.mp4', width: 3840, height: 2160, fps: 24, frames: 240, shards: 6, wave: 1 },
    ],
  });
  try {
    const m = loadAndValidateManifest(file);
    const out = expandMatrixJobs(m, { mode: 'full', waveFilter: 'all' });
    assert.equal(out.webShards.length, 6);
    assert.deepEqual(
      out.webShards.map((s) => [s.startFrame, s.endFrame]),
      [[0, 39], [40, 79], [80, 119], [120, 159], [160, 199], [200, 239]],
    );
    assert.equal(out.webShards[5].includeLoopCheck, true);
    assert.equal(out.webShards[0].includeLoopCheck, false);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('expands 180f (7.5s) 12-shard blender-cycles job 1..180 with includeLoopCheck on final shard only', () => {
  const { dir, file } = writeTempManifest({
    batchId: 'NonAI_012',
    jobs: [
      { id: 'cycles1', engine: 'blender-cycles', entry: 'blender/scene_x.py', outputFilename: 'Cycles Hero 4K loop.mp4', width: 3840, height: 2160, fps: 24, frames: 180, shards: 12, wave: 2, blenderParams: { samples: 16 } },
    ],
  });
  try {
    const m = loadAndValidateManifest(file);
    const out = expandMatrixJobs(m, { mode: 'full', waveFilter: 'all' });
    assert.equal(out.blenderShards.length, 12);
    assert.equal(out.blenderShards[0].startFrame, 1);
    assert.equal(out.blenderShards[0].endFrame, 15);
    assert.equal(out.blenderShards[11].startFrame, 166);
    assert.equal(out.blenderShards[11].endFrame, 180);
    assert.equal(out.blenderShards[11].includeLoopCheck, true);
    assert.equal(out.blenderShards.filter((s) => s.includeLoopCheck).length, 1);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('supports proof mode (1-frame Blender proofs only at mid-frame) and waveFilter=wave1', () => {
  const { dir, file } = writeTempManifest({
    batchId: 'NonAI_012',
    jobs: [
      { id: 'c1', engine: 'canvas2d', entry: 'vector/a.js', outputFilename: 'A 4K loop.mp4', width: 3840, height: 2160, fps: 24, frames: 240, shards: 1, wave: 1 },
      { id: 'b1', engine: 'blender-cycles', entry: 'blender/b.py', outputFilename: 'B 4K loop.mp4', width: 3840, height: 2160, fps: 24, frames: 180, shards: 10, wave: 2 },
    ],
  });
  try {
    const m = loadAndValidateManifest(file);
    const proof = expandMatrixJobs(m, { mode: 'proof', waveFilter: 'all' });
    assert.equal(proof.webShards.length, 0);
    assert.equal(proof.blenderShards.length, 1);
    assert.equal(proof.blenderShards[0].startFrame, 90);
    assert.equal(proof.blenderShards[0].endFrame, 90);

    const w1 = expandMatrixJobs(m, { mode: 'full', waveFilter: 'wave1' });
    assert.equal(w1.webShards.length, 1);
    assert.equal(w1.blenderShards.length, 0);
    assert.equal(w1.videos.length, 1);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('computeWeightedShards splits 20 runners proportionally to proof render times in 1 wave', () => {
  const alloc = computeWeightedShards({ hero_heavy: 330.5, hero_fast: 200.0 }, 20, 4);
  assert.equal(alloc.hero_heavy + alloc.hero_fast, 20);
  assert.ok(alloc.hero_heavy > alloc.hero_fast);
  assert.deepEqual(alloc, { hero_heavy: 12, hero_fast: 8 });
});

test('rejects unsafe batchId, job id, path-traversal outputFilename, and disallowed entry dir', () => {
  const { dir, file } = writeTempManifest({
    batchId: 'bad$(id)',
    jobs: [
      { id: 'ok/bad', engine: 'canvas2d', entry: '../tools/.env', outputFilename: '../escape.mp4', width: 3840, height: 2160, fps: 24, frames: 240, shards: 1, wave: 1 },
    ],
  });
  try {
    assert.throws(() => loadAndValidateManifest(file), /batchId|id|outputFilename|entry/i);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('expands webgl2 240f job into default 10 shards (24f each = 2 GOPs) with first+loop checks and proof mode', () => {
  const { dir, file } = writeTempManifest({
    batchId: 'NonAI_014',
    jobs: [
      { id: 'onyx', engine: 'webgl2', entry: 'vector/scene_n14_01_backlit_honey_onyx_bronze_4k.js', outputFilename: 'Onyx 4K loop.mp4', width: 3840, height: 2160, fps: 24, frames: 240 },
    ],
  });
  try {
    const m = loadAndValidateManifest(file);
    assert.equal(m.jobs[0].shards, 10);
    assert.equal(m.jobs[0].wave, 1);

    const full = expandMatrixJobs(m, { mode: 'full', waveFilter: 'all' });
    assert.equal(full.webShards.length, 10);
    assert.equal(full.webShards[0].startFrame, 0);
    assert.equal(full.webShards[0].endFrame, 23);
    assert.equal(full.webShards[0].includeFirstCheck, true);
    assert.equal(full.webShards[0].includeLoopCheck, false);
    assert.equal(full.webShards[9].startFrame, 216);
    assert.equal(full.webShards[9].endFrame, 239);
    assert.equal(full.webShards[9].includeFirstCheck, false);
    assert.equal(full.webShards[9].includeLoopCheck, true);

    const proof = expandMatrixJobs(m, { mode: 'proof', waveFilter: 'all' });
    assert.equal(proof.webShards.length, 1);
    assert.equal(proof.webShards[0].mode, 'proof');
    assert.equal(proof.webShards[0].startFrame, 120);
    assert.equal(proof.videos.length, 0);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('rejects internal snake_case or nXX_YY_ slug outputFilename (must be clean Title filename)', () => {
  const { dir, file } = writeTempManifest({
    batchId: 'NonAI_049_drop1',
    jobs: [
      { id: 'n49_01_demo', engine: 'webgl2', entry: 'vector/scene_n49_01_demo_4k.js', outputFilename: 'n49_01_bright_demo_4k.mp4', width: 3840, height: 2160, fps: 24, frames: 240, shards: 10, wave: 1 },
    ],
  });
  try {
    assert.throws(() => loadAndValidateManifest(file), /clean Title filename|snake_case/i);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
