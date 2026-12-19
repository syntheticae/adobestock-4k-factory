import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { loadAndValidateManifest, expandMatrixJobs } from '../src/batch-manifest.js';

function writeTempManifest(obj) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'manifest-test-'));
  const file = path.join(dir, 'manifest.json');
  fs.writeFileSync(file, JSON.stringify(obj, null, 2));
  return { dir, file };
}

test('rejects duplicate outputFilename, invalid engine, and frames < 120', () => {
  const { dir, file } = writeTempManifest({
    batchId: 'NonAI_011',
    jobs: [
      { id: 'a', engine: 'canvas2d', entry: 'vector/a.js', outputFilename: 'dup.mp4', width: 3840, height: 2160, fps: 24, frames: 240, shards: 1, wave: 1 },
      { id: 'b', engine: 'invalid_engine', entry: 'vector/b.js', outputFilename: 'dup.mp4', width: 3840, height: 2160, fps: 24, frames: 60, shards: 1, wave: 1 },
    ],
  });
  try {
    assert.throws(() => loadAndValidateManifest(file), /duplicate|engine|frames/i);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('expands 240f 4-shard three3d job contiguously 0..239 with zero gaps or overlaps', () => {
  const { dir, file } = writeTempManifest({
    batchId: 'NonAI_011',
    jobs: [
      { id: 'hero3d', engine: 'three3d', entry: 'three/scene_x.js', outputFilename: 'Hero 3D 4K loop.mp4', width: 3840, height: 2160, fps: 24, frames: 240, shards: 4, wave: 1 },
    ],
  });
  try {
    const m = loadAndValidateManifest(file);
    const out = expandMatrixJobs(m, { mode: 'full', waveFilter: 'all' });
    assert.equal(out.webShards.length, 4);
    assert.deepEqual(
      out.webShards.map((s) => [s.startFrame, s.endFrame]),
      [[0, 59], [60, 119], [120, 179], [180, 239]],
    );
    assert.equal(out.webShards[3].includeLoopCheck, true);
    assert.equal(out.webShards[0].includeLoopCheck, false);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('expands 120f 10-shard blender-cycles job 1..120 with includeLoopCheck on final shard only', () => {
  const { dir, file } = writeTempManifest({
    batchId: 'NonAI_011',
    jobs: [
      { id: 'cycles1', engine: 'blender-cycles', entry: 'blender/scene_x.py', outputFilename: 'Cycles Hero 4K loop.mp4', width: 3840, height: 2160, fps: 24, frames: 120, shards: 10, wave: 2, blenderParams: { samples: 24 } },
    ],
  });
  try {
    const m = loadAndValidateManifest(file);
    const out = expandMatrixJobs(m, { mode: 'full', waveFilter: 'all' });
    assert.equal(out.blenderShards.length, 10);
    assert.equal(out.blenderShards[0].startFrame, 1);
    assert.equal(out.blenderShards[0].endFrame, 12);
    assert.equal(out.blenderShards[9].startFrame, 109);
    assert.equal(out.blenderShards[9].endFrame, 120);
    assert.equal(out.blenderShards[9].includeLoopCheck, true);
    assert.equal(out.blenderShards.filter((s) => s.includeLoopCheck).length, 1);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('supports proof mode (1-frame Blender proofs only) and waveFilter=wave1', () => {
  const { dir, file } = writeTempManifest({
    batchId: 'NonAI_011',
    jobs: [
      { id: 'c1', engine: 'canvas2d', entry: 'vector/a.js', outputFilename: 'A 4K loop.mp4', width: 3840, height: 2160, fps: 24, frames: 240, shards: 1, wave: 1 },
      { id: 'b1', engine: 'blender-cycles', entry: 'blender/b.py', outputFilename: 'B 4K loop.mp4', width: 3840, height: 2160, fps: 24, frames: 120, shards: 10, wave: 2 },
    ],
  });
  try {
    const m = loadAndValidateManifest(file);
    const proof = expandMatrixJobs(m, { mode: 'proof', waveFilter: 'all' });
    assert.equal(proof.webShards.length, 0);
    assert.equal(proof.blenderShards.length, 1);
    assert.equal(proof.blenderShards[0].startFrame, 60);
    assert.equal(proof.blenderShards[0].endFrame, 60);

    const w1 = expandMatrixJobs(m, { mode: 'full', waveFilter: 'wave1' });
    assert.equal(w1.webShards.length, 1);
    assert.equal(w1.blenderShards.length, 0);
    assert.equal(w1.videos.length, 1);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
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
