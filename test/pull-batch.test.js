import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { classifyArtifactDest, validateCsvParity, buildByteChunks } from '../src/pull-batch.js';

test('classifyArtifactDest routes legacy bundled and v2.1 per-video artifacts accurately even when batchId contains -mp4s', () => {
  assert.equal(classifyArtifactDest('batch-demo-mp4s-wave1-proofs', '/out', '/proofs'), '/proofs');
  assert.equal(classifyArtifactDest('batch-demo-mp4s-wave1-proof-n12_01_sapphire', '/out', '/proofs'), '/proofs');
  assert.equal(classifyArtifactDest('batch-demo-mp4s-wave2-proof-n12_07_ochre', '/out', '/proofs'), '/proofs');
  assert.equal(classifyArtifactDest('batch-demo-mp4s-blender-proof-hero1', '/out', '/proofs'), '/proofs');
  assert.equal(classifyArtifactDest('batch-demo-mp4s-wave1-mp4s', '/out', '/proofs'), '/out');
  assert.equal(classifyArtifactDest('batch-demo-mp4s-wave2-mp4s', '/out', '/proofs'), '/out');
  assert.equal(classifyArtifactDest('batch-demo-mp4s-wave1-mp4-n12_01_sapphire', '/out', '/proofs'), '/out');
  assert.equal(classifyArtifactDest('batch-demo-mp4s-wave2-mp4-n12_07_ochre', '/out', '/proofs'), '/out');
});

test('buildByteChunks partitions arbitrary byte sizes into exact contiguous inclusive HTTP Range slices', () => {
  const chunks = buildByteChunks(5_000_000, 2 * 1024 * 1024);
  assert.equal(chunks.length, 3);
  assert.deepEqual(chunks[0], { index: 0, start: 0, end: 2097151, size: 2097152 });
  assert.deepEqual(chunks[1], { index: 1, start: 2097152, end: 4194303, size: 2097152 });
  assert.deepEqual(chunks[2], { index: 2, start: 4194304, end: 4999999, size: 805696 });
  assert.equal(chunks.reduce((s, c) => s + c.size, 0), 5_000_000);
});

test('validateCsvParity rejects empty CSV and extra unreferenced MP4s', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pull-csv-'));
  try {
    const csv = path.join(tmp, 'meta.csv');
    fs.writeFileSync(csv, 'Filename,Title,Keywords,Category,Releases\n');
    assert.throws(() => validateCsvParity(csv, tmp), /empty/i);

    fs.writeFileSync(csv, 'Filename,Title,Keywords,Category,Releases\n"clip_a.mp4","Title A","k1",8,\n');
    fs.writeFileSync(path.join(tmp, 'clip_a.mp4'), 'a');
    fs.writeFileSync(path.join(tmp, 'extra_b.mp4'), 'b');
    assert.throws(() => validateCsvParity(csv, tmp), /extra|unexpected/i);

    fs.rmSync(path.join(tmp, 'extra_b.mp4'));
    const ok = validateCsvParity(csv, tmp);
    assert.equal(ok.count, 1);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
