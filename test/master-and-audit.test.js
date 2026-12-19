import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { masterAndAuditVideo } from '../src/master-and-audit.js';

function makeSyntheticMkvShard(outPath, width, height, fps, frames, startSec = 0) {
  execFileSync('ffmpeg', [
    '-y', '-v', 'error',
    '-f', 'lavfi', '-i', `color=c=#203048:s=${width}x${height}:r=${fps}:d=${frames / fps}`,
    '-vf', `drawbox=x=100:y=80:w=200:h=120:color=#e0b860@1:t=fill`,
    '-frames:v', String(frames),
    '-c:v', 'libx264rgb', '-crf', '0', '-preset', 'ultrafast', '-pix_fmt', 'rgb24',
    '-an', outPath,
  ]);
}

function makeSyntheticPng(outPath, width, height, hexColor) {
  execFileSync('ffmpeg', [
    '-y', '-v', 'error',
    '-f', 'lavfi', '-i', `color=c=${hexColor}:s=${width}x${height}:d=0.05`,
    '-vf', `drawbox=x=100:y=80:w=200:h=120:color=#e0b860@1:t=fill`,
    '-frames:v', '1', outPath,
  ]);
}

test('stitches 2 lossless mkv shards into 40M CBR BT.709 MP4, verifies SSIM, and extracts decoded proof + crop', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'master-ok-'));
  try {
    const s0 = path.join(tmp, 'shard_00.mkv');
    const s1 = path.join(tmp, 'shard_01.mkv');
    const loopPng = path.join(tmp, 'loop_check.png');
    const outMp4 = path.join(tmp, 'final.mp4');
    const proofDir = path.join(tmp, 'proofs');

    makeSyntheticMkvShard(s0, 640, 360, 24, 60);
    makeSyntheticMkvShard(s1, 640, 360, 24, 60);
    makeSyntheticPng(loopPng, 640, 360, '#203048');

    const audit = masterAndAuditVideo({
      inputType: 'mkv-shards',
      inputPaths: [s0, s1],
      outMp4Path: outMp4,
      proofDir,
      expectedWidth: 640,
      expectedHeight: 360,
      expectedFps: 24,
      expectedFrames: 120,
      loopCheckPngPath: loopPng,
      minBitrateMbps: 38.0,
      minSsim: 0.99,
    });

    assert.equal(audit.pass, true, `Expected audit pass, got errors: ${audit.errors.join('; ')}`);
    assert.equal(audit.frameCount, 120);
    assert.equal(audit.colorSpace, 'bt709');
    assert.equal(audit.colorPrimaries, 'bt709');
    assert.equal(audit.colorTransfer, 'bt709');
    assert.ok(audit.bitrateMbps >= 38.0, `Bitrate too low: ${audit.bitrateMbps}`);
    assert.equal(audit.ssim, 1.0, `Expected bit-exact lossless RGB SSIM=1.0, got ${audit.ssim}`);
    assert.ok(fs.existsSync(audit.decodedMidPng), 'Missing decoded mid PNG');
    assert.ok(fs.existsSync(audit.decodedCropPng), 'Missing decoded crop PNG');
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('fails audit when shard frame count misses expected frames', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'master-short-'));
  try {
    const s0 = path.join(tmp, 'shard_00.mkv');
    makeSyntheticMkvShard(s0, 640, 360, 24, 48);
    const audit = masterAndAuditVideo({
      inputType: 'mkv-shards',
      inputPaths: [s0],
      outMp4Path: path.join(tmp, 'short.mp4'),
      proofDir: path.join(tmp, 'proofs'),
      expectedWidth: 640,
      expectedHeight: 360,
      expectedFps: 24,
      expectedFrames: 120,
      minBitrateMbps: 38.0,
    });
    assert.equal(audit.pass, false);
    assert.ok(audit.errors.some((e) => /frame/i.test(e)));
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('fails audit when loopCheckPngPath mismatches frame 0 (broken seamless loop)', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'master-loopfail-'));
  try {
    const s0 = path.join(tmp, 'shard_00.mkv');
    const badLoop = path.join(tmp, 'bad_loop.png');
    makeSyntheticMkvShard(s0, 640, 360, 24, 120);
    makeSyntheticPng(badLoop, 640, 360, '#ff1122');

    const audit = masterAndAuditVideo({
      inputType: 'mkv-shards',
      inputPaths: [s0],
      outMp4Path: path.join(tmp, 'bad.mp4'),
      proofDir: path.join(tmp, 'proofs'),
      expectedWidth: 640,
      expectedHeight: 360,
      expectedFps: 24,
      expectedFrames: 120,
      loopCheckPngPath: badLoop,
      minBitrateMbps: 38.0,
      minSsim: 0.99,
    });
    assert.equal(audit.pass, false);
    assert.ok(audit.errors.some((e) => /ssim|loop/i.test(e)));
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
