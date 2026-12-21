import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { resolveGlslangBin, validateGlslWithGlslang } from '../src/glsl-validator.js';
import { escapeFilterPath, hasFfmpegLibvmaf, measureCambi, parseCambiLog } from '../src/cambi-gate.js';
import { diffImages } from '../src/pixel-diff.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WORKSPACE_ROOT = path.resolve(__dirname, '..', '..');

test('validateGlslWithGlslang gracefully skips when binary is missing', () => {
  const res = validateGlslWithGlslang('#version 300 es\nvoid main(){}', { binPath: '__nonexistent_glslang__' });
  assert.equal(res.available, false);
  assert.equal(res.skipped, true);
  assert.equal(res.ok, true);
});

test('validateGlslWithGlslang passes valid GLSL 300 es and catches undeclared identifiers / syntax errors when binary installed', (t) => {
  const bin = resolveGlslangBin();
  if (!bin) {
    t.skip('glslangValidator not installed in this environment');
    return;
  }
  const good = validateGlslWithGlslang(
    '#version 300 es\nprecision highp float;\nout vec4 fragColor;\nvoid main(){ fragColor = vec4(1.0); }\n',
  );
  assert.equal(good.available, true);
  assert.equal(good.skipped, false);
  assert.equal(good.ok, true);
  assert.equal(good.errors.length, 0);

  const bad = validateGlslWithGlslang(
    '#version 300 es\nprecision highp float;\nout vec4 fragColor;\nvoid main(){ fragColor = vec4(undeclaredVar); }\n',
  );
  assert.equal(bad.available, true);
  assert.equal(bad.ok, false);
  assert.ok(bad.errors.length > 0);
});

test('escapeFilterPath escapes Windows drive colons, backslashes, spaces, and single quotes for FFmpeg libvmaf', () => {
  assert.equal(escapeFilterPath('C:\\Temp\\cambi_log.json'), 'C\\:/Temp/cambi_log.json');
  assert.equal(escapeFilterPath('/tmp/cambi_log.json'), '/tmp/cambi_log.json');
  assert.equal(
    escapeFilterPath("C:\\Users\\O'Brien\\My Temp\\cambi.json"),
    "C\\:/Users/O'\\\\\\''Brien/My Temp/cambi.json",
  );
});

test('parseCambiLog rejects malformed JSON or missing numeric pooled_metrics.cambi without false-negative 0 masking', () => {
  const emptyObj = parseCambiLog('{}');
  assert.equal(emptyObj.ok, false);
  assert.match(emptyObj.error, /Missing numeric pooled_metrics\.cambi/i);

  const badJson = parseCambiLog('{truncated');
  assert.equal(badJson.ok, false);
  assert.match(badJson.error, /Invalid libvmaf JSON/i);

  const valid = parseCambiLog(JSON.stringify({ pooled_metrics: { cambi: { mean: 0.15, max: 0.25 } } }));
  assert.equal(valid.ok, true);
  assert.equal(valid.cambiMean, 0.15);
  assert.equal(valid.cambiMax, 0.25);
});

test('measureCambi detects low banding on dithered gradient and higher banding on quantized staircase gradient', () => {
  if (!hasFfmpegLibvmaf()) {
    const skipped = measureCambi('dummy.png', { forceNoLibvmaf: true });
    assert.equal(skipped.skipped, true);
    assert.equal(skipped.ok, true);
    return;
  }
  const skipped = measureCambi('dummy.png', { forceNoLibvmaf: true });
  assert.equal(skipped.available, false);
  assert.equal(skipped.skipped, true);
  assert.equal(skipped.ok, true);

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cambi-test-'));
  try {
    const cleanPng = path.join(tmp, 'clean.png');
    const bandedPng = path.join(tmp, 'banded.png');
    // Smooth 1280x720 dark gradient with dither noise vs true 1-LSB 8-bit staircase banding
    execFileSync('ffmpeg', [
      '-y', '-v', 'error', '-f', 'lavfi',
      '-i', "nullsrc=s=1280x720:d=0.04,geq=r='40+floor(X/48)+mod(X*37+Y*17,3)-1':g='40+floor(X/48)+mod(X*37+Y*17,3)-1':b='40+floor(X/48)+mod(X*37+Y*17,3)-1'",
      '-frames:v', '1', cleanPng,
    ]);
    execFileSync('ffmpeg', [
      '-y', '-v', 'error', '-f', 'lavfi',
      '-i', "nullsrc=s=1280x720:d=0.04,geq=r='40+floor(X/48)':g='40+floor(X/48)':b='40+floor(X/48)'",
      '-frames:v', '1', bandedPng,
    ]);
    const cleanRes = measureCambi(cleanPng, { maxCambi: 5.0 });
    const bandedRes = measureCambi(bandedPng, { maxCambi: 5.0 });
    assert.equal(cleanRes.available, true);
    assert.equal(cleanRes.skipped, false);
    assert.equal(cleanRes.ok, true);
    assert.equal(bandedRes.ok, false);
    assert.ok(bandedRes.cambiMax > 5.0 && bandedRes.cambiMax > cleanRes.cambiMax, `Expected banded (${bandedRes.cambiMax}) > 5.0 and > clean (${cleanRes.cambiMax})`);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('diffImages returns 0% diff for identical PNGs, detects altered regions, handles dimension mismatch, and guards corrupt/directory inputs', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pixel-diff-test-'));
  try {
    const imgA = path.join(tmp, 'a.png');
    const imgB = path.join(tmp, 'b.png');
    const imgWide = path.join(tmp, 'wide.png');
    const emptyPng = path.join(tmp, 'empty.png');
    const diffOut = path.join(tmp, 'diff.png');

    execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'lavfi', '-i', 'color=c=#102030:s=128x128:d=0.04', '-frames:v', '1', imgA]);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'lavfi', '-i', 'color=c=#102030:s=128x128:d=0.04,drawbox=x=16:y=16:w=64:h=64:color=#f0c060:t=fill', '-frames:v', '1', imgB]);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'lavfi', '-i', 'color=c=#102030:s=256x128:d=0.04', '-frames:v', '1', imgWide]);
    fs.writeFileSync(emptyPng, '');

    const same = diffImages(imgA, imgA, { maxDiffPct: 1.5 });
    assert.equal(same.ok, true);
    assert.equal(same.diffPixels, 0);
    assert.equal(same.diffPct, 0);

    const changed = diffImages(imgA, imgB, { maxDiffPct: 1.5, outDiffPath: diffOut });
    assert.equal(changed.ok, false);
    assert.ok(changed.diffPct > 20, `Expected diffPct > 20%, got ${changed.diffPct}`);
    assert.equal(fs.existsSync(diffOut), true);

    const mismatch = diffImages(imgA, imgWide);
    assert.equal(mismatch.ok, false);
    assert.match(mismatch.error || '', /Dimension mismatch/i);

    const dirErr = diffImages(tmp, imgA);
    assert.equal(dirErr.ok, false);
    assert.match(dirErr.error || '', /not a file/i);

    const corruptErr = diffImages(emptyPng, imgA);
    assert.equal(corruptErr.ok, false);
    assert.ok(corruptErr.error && corruptErr.error.length > 0);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('install-glslang.js passes archive paths via env without PowerShell string interpolation', (t) => {
  const installerPath = path.join(WORKSPACE_ROOT, 'studio-brain', 'scripts', 'install-glslang.js');
  if (!fs.existsSync(installerPath)) {
    t.skip('studio-brain not present alongside studio-4k');
    return;
  }
  const src = fs.readFileSync(installerPath, 'utf8');
  assert.doesNotMatch(src, /Expand-Archive[^\n]*\$\{/);
});
