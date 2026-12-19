import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import {
  readBatchCsv,
  upsertBatchCsv,
  validateNonAiMetadataRow,
  auditLocalMp4,
} from '../src/batch-csv-appender.js';
import { renderCanvas4k } from '../vector/render-canvas-4k.js';

function make43Keywords(prefix = 'kw') {
  return Array.from({ length: 43 }, (_, i) => `${prefix} term ${i + 1}`).join(', ');
}

function makeValidRow(idx, extra = {}) {
  return {
    Filename: `Luxury editorial geometric gold foil sweep sample ${idx} 4K loop.mp4`,
    Title: `Luxury editorial geometric gold foil sweep sample ${idx} 4K loop`,
    Keywords: make43Keywords(`lux${idx}`),
    Category: 8,
    Releases: '',
    ...extra,
  };
}

test('upsertBatchCsv accumulates incrementally 0 -> 2 -> 4 rows idempotently with MP4 parity', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'batch-csv-test-'));
  try {
    const batchDir = path.join(tmp, '02_Export_NonAI_4K', 'NonAI_099');
    const uploadedDir = path.join(tmp, '03_Uploaded', 'NonAI_001');
    fs.mkdirSync(batchDir, { recursive: true });
    fs.mkdirSync(uploadedDir, { recursive: true });
    const csvPath = path.join(batchDir, 'adobe_stock_metadata_NonAI_099.csv');

    const r1 = makeValidRow(1);
    const r2 = makeValidRow(2);
    fs.writeFileSync(path.join(batchDir, r1.Filename), 'stub1');
    fs.writeFileSync(path.join(batchDir, r2.Filename), 'stub2');

    const drop1 = upsertBatchCsv({
      csvPath,
      rows: [r1, r2],
      portfolioRoots: [path.join(tmp, '03_Uploaded'), path.join(tmp, '02_Export_NonAI_4K')],
      requireMp4Parity: true,
    });
    assert.equal(drop1.ok, true, drop1.errors.join('; '));
    assert.equal(drop1.totalRows, 2);
    assert.equal(drop1.added, 2);
    assert.equal(drop1.updated, 0);
    assert.equal(drop1.parity.ok, true);

    // Second drop (2 -> 4) + idempotent update of row 2
    const r3 = makeValidRow(3);
    const r4 = makeValidRow(4);
    fs.writeFileSync(path.join(batchDir, r3.Filename), 'stub3');
    fs.writeFileSync(path.join(batchDir, r4.Filename), 'stub4');

    const drop2 = upsertBatchCsv({
      csvPath,
      rows: [r2, r3, r4],
      portfolioRoots: [path.join(tmp, '03_Uploaded'), path.join(tmp, '02_Export_NonAI_4K')],
      requireMp4Parity: true,
    });
    assert.equal(drop2.ok, true, drop2.errors.join('; '));
    assert.equal(drop2.totalRows, 4);
    assert.equal(drop2.added, 2);
    assert.equal(drop2.updated, 1);

    const parsed = readBatchCsv(csvPath);
    assert.equal(parsed.length, 4);
    assert.equal(parsed[0].Filename, r1.Filename);
    assert.equal(parsed[3].Filename, r4.Filename);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('upsertBatchCsv rejects invalid keyword counts, NLE/social trademarks, boilerplate, long titles, and portfolio duplicates', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'batch-csv-reject-'));
  try {
    const batchDir = path.join(tmp, '02_Export_NonAI_4K', 'NonAI_099');
    const uploadedDir = path.join(tmp, '03_Uploaded', 'NonAI_001');
    fs.mkdirSync(batchDir, { recursive: true });
    fs.mkdirSync(uploadedDir, { recursive: true });
    const csvPath = path.join(batchDir, 'adobe_stock_metadata_NonAI_099.csv');

    // < 43 keywords
    const shortKw = validateNonAiMetadataRow(makeValidRow(1, { Keywords: 'one, two, three' }));
    assert.equal(shortKw.ok, false);

    // Banned trademark ("reels" / "premiere pro")
    const badTm = validateNonAiMetadataRow(
      makeValidRow(2, { Keywords: `${make43Keywords('tm').split(', ').slice(0, 41).join(', ')}, reels, premiere pro` }),
    );
    assert.equal(badTm.ok, false);
    assert.ok(badTm.errors.some((e) => /reels/i.test(e)));
    assert.ok(badTm.errors.some((e) => /premiere pro/i.test(e)));

    // Banned boilerplate ("copy space")
    const badBp = validateNonAiMetadataRow(
      makeValidRow(3, { Keywords: `${make43Keywords('bp').split(', ').slice(0, 42).join(', ')}, copy space` }),
    );
    assert.equal(badBp.ok, false);
    assert.ok(badBp.errors.some((e) => /copy space/i.test(e)));

    // Title > 70 chars
    const longTitle = validateNonAiMetadataRow(makeValidRow(4, { Title: 'A'.repeat(71) }));
    assert.equal(longTitle.ok, false);

    // Duplicate filename already in 03_Uploaded/
    const dupRow = makeValidRow(5);
    fs.writeFileSync(path.join(uploadedDir, dupRow.Filename), 'already-uploaded');
    const res = upsertBatchCsv({
      csvPath,
      rows: [dupRow],
      portfolioRoots: [path.join(tmp, '03_Uploaded'), path.join(tmp, '02_Export_NonAI_4K')],
      requireMp4Parity: false,
    });
    assert.equal(res.ok, false);
    assert.ok(res.errors.some((e) => /Duplicate filename already exists in portfolio/i.test(e)));
    assert.equal(fs.existsSync(csvPath), false, 'Rejected upsert must not create corrupt CSV');
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('renderCanvas4k motionStripFrames produces valid 2x2 contact sheet + still in 1 boot, and auditLocalMp4 verifies broadcast MP4', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'motion-strip-test-'));
  try {
    const drawScript = `
      function drawFrame(ctx, W, H, frame, totalFrames) {
        const p = (frame % totalFrames) / totalFrames;
        const grad = ctx.createLinearGradient(0, 0, W, H);
        grad.addColorStop(0, '#072219');
        grad.addColorStop(1, '#123d2e');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);
        const x = Math.round(p * W);
        ctx.strokeStyle = '#e6c37a';
        ctx.lineWidth = Math.max(4, W * 0.01);
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo((x + W * 0.35) % W, H);
        ctx.stroke();
      }
    `;

    const stillPath = path.join(tmp, 'still.png');
    const stripPath = path.join(tmp, 'motion_strip.png');
    const res = await renderCanvas4k({
      drawScript,
      outPath: stillPath,
      motionStripFrames: [0, 60, 120, 180],
      motionStripOutPath: stripPath,
      width: 640,
      height: 360,
      fps: 24,
      frames: 240,
      stillFrame: 120,
    });

    assert.equal(res.motionStripOutPath, stripPath);
    assert.ok(fs.existsSync(stillPath) && fs.statSync(stillPath).size > 500);
    assert.ok(fs.existsSync(stripPath) && fs.statSync(stripPath).size > 500);

    // Check PNG signature & dimensions of 2x2 contact sheet via ffprobe
    const stripProbe = JSON.parse(
      execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'stream=width,height', '-of', 'json', stripPath], { encoding: 'utf8' }),
    );
    assert.equal(stripProbe.streams[0].width, 640);
    assert.equal(stripProbe.streams[0].height, 360);

    // Also render a tiny 24-frame local MP4 with firstFramePngPath + loopCheckPngPath to verify auditLocalMp4
    const mp4Path = path.join(tmp, 'smoke_loop.mp4');
    const f0Png = path.join(tmp, 'f0.png');
    const fNPng = path.join(tmp, 'fN.png');
    await renderCanvas4k({
      drawScript,
      outPath: mp4Path,
      firstFramePngPath: f0Png,
      loopCheckPngPath: fNPng,
      width: 320,
      height: 180,
      fps: 24,
      frames: 24,
    });
    const audit = auditLocalMp4({
      mp4Path,
      proofDir: path.join(tmp, 'proofs'),
      expectedWidth: 320,
      expectedHeight: 180,
      expectedFps: 24,
      expectedFrames: 24,
      minDurationSec: 0.9,
      minBitrateMbps: 1.0,
      firstFramePngPath: f0Png,
      loopCheckPngPath: fNPng,
      minSsim: 0.9999,
    });
    assert.equal(audit.pass, true, audit.errors.join('; '));
    assert.equal(audit.ssim, 1);
    assert.ok(fs.existsSync(audit.decodedMidPng));
    assert.ok(fs.existsSync(audit.decodedCropPng));
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
