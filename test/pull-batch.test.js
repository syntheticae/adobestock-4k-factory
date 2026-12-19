import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { classifyArtifactDest, validateCsvParity } from '../src/pull-batch.js';

test('classifyArtifactDest routes proof bundles to proofDir even when batchId contains -mp4s', () => {
  assert.equal(classifyArtifactDest('batch-demo-mp4s-wave1-proofs', '/out', '/proofs'), '/proofs');
  assert.equal(classifyArtifactDest('batch-demo-mp4s-blender-proof-hero1', '/out', '/proofs'), '/proofs');
  assert.equal(classifyArtifactDest('batch-demo-mp4s-wave1-mp4s', '/out', '/proofs'), '/out');
  assert.equal(classifyArtifactDest('batch-demo-mp4s-wave2-mp4s', '/out', '/proofs'), '/out');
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
