import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { auditProofPixels } from '../src/forensic-gate.js';
import { resolveProofStripFrames } from '../vector/render-webgl2-shard.js';

function makeGradientPng(outPath, w, h, rgbLow, rgbHigh) {
  const raw = Buffer.alloc(w * h * 3);
  for (let y = 0; y < h; y++) {
    const t = y / Math.max(1, h - 1);
    const r = Math.round(rgbLow[0] + (rgbHigh[0] - rgbLow[0]) * t);
    const g = Math.round(rgbLow[1] + (rgbHigh[1] - rgbLow[1]) * t);
    const b = Math.round(rgbLow[2] + (rgbHigh[2] - rgbLow[2]) * t);
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 3;
      raw[i] = r; raw[i + 1] = g; raw[i + 2] = b;
    }
  }
  execFileSync('ffmpeg', [
    '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', `${w}x${h}`, '-i', 'pipe:0', outPath,
  ], { input: raw });
}

function make4QuadLightStrip(outPath, cw, ch, baseRgb) {
  const w = cw * 2, h = ch * 2;
  const raw = Buffer.alloc(w * h * 3);
  const shifts = [0, 6, 12, 3];
  for (let q = 0; q < 4; q++) {
    const ox = (q % 2) * cw;
    const oy = Math.floor(q / 2) * ch;
    const s = shifts[q];
    for (let y = 0; y < ch; y++) {
      const wave = Math.round(Math.sin((y + s * 3) * 0.25) * 6);
      for (let x = 0; x < cw; x++) {
        const i = ((oy + y) * w + (ox + x)) * 3;
        raw[i] = Math.max(0, Math.min(251, baseRgb[0] + wave + (q === 2 ? 4 : 0)));
        raw[i + 1] = Math.max(0, Math.min(251, baseRgb[1] + wave + (q === 1 ? 5 : 0)));
        raw[i + 2] = Math.max(0, Math.min(251, baseRgb[2] + wave + (q === 3 ? 5 : 0)));
      }
    }
  }
  execFileSync('ffmpeg', [
    '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', `${w}x${h}`, '-i', 'pipe:0', outPath,
  ], { input: raw });
}

test('V8 --highkey anti-kusam gate rejects dull gray porcelain still while passing luminous white caustics', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'v8-highkey-'));
  try {
    const strip = path.join(tmpDir, 'strip.png');
    make4QuadLightStrip(strip, 120, 120, [225, 232, 238]);

    // 1. Dull dead-gray porcelain (matches NonAI_030: YMAX=223, YAVG=196, SATAVG=0) -> FAILS under highkey: true
    const dullStill = path.join(tmpDir, 'dull.png');
    makeGradientPng(dullStill, 160, 120, [170, 170, 170], [223, 223, 223]);
    const dullRes = auditProofPixels({ stillPath: dullStill, stripPath: strip, profile: 'pbr_loop', mode: 'light', highkey: true });
    assert.equal(dullRes.ok, false);
    assert.ok(dullRes.errors.some((e) => /p98Luma/i.test(e)), `Expected p98Luma error, got: ${dullRes.errors.join('; ')}`);
    assert.ok(dullRes.errors.some((e) => /meanY/i.test(e)), `Expected meanY error, got: ${dullRes.errors.join('; ')}`);
    assert.ok(dullRes.errors.some((e) => /meanSat/i.test(e)), `Expected meanSat error, got: ${dullRes.errors.join('; ')}`);

    // 2. Luminous sunlit airy white caustics (sky-pearl tint, peak 248, zero clip252) -> PASSES under highkey: true
    const brightStill = path.join(tmpDir, 'bright.png');
    makeGradientPng(brightStill, 160, 120, [215, 228, 238], [246, 249, 251]);
    const brightRes = auditProofPixels({ stillPath: brightStill, stripPath: strip, profile: 'pbr_loop', mode: 'light', highkey: true });
    assert.equal(brightRes.ok, true, brightRes.errors.join('; '));

    // 3. Bright monochrome high-key -> PASSES only when monochrome: true
    const monoBrightStill = path.join(tmpDir, 'mono_bright.png');
    makeGradientPng(monoBrightStill, 160, 120, [224, 224, 224], [248, 248, 248]);
    const monoFail = auditProofPixels({ stillPath: monoBrightStill, stripPath: strip, profile: 'pbr_loop', mode: 'light', highkey: true, monochrome: false });
    assert.equal(monoFail.ok, false);
    const monoPass = auditProofPixels({ stillPath: monoBrightStill, stripPath: strip, profile: 'pbr_loop', mode: 'light', highkey: true, monochrome: true });
    assert.equal(monoPass.ok, true, monoPass.errors.join('; '));

    // 4. Warm luxury_architectural --mode light (highkey: false, p98=229, meanY=205) -> MUST NOT false-fail!
    const luxWarmStill = path.join(tmpDir, 'lux_warm.png');
    makeGradientPng(luxWarmStill, 160, 120, [188, 178, 166], [230, 222, 212]);
    const luxWarmStrip = path.join(tmpDir, 'lux_strip.png');
    make4QuadLightStrip(luxWarmStrip, 120, 120, [212, 204, 194]);
    const luxPass = auditProofPixels({ stillPath: luxWarmStill, stripPath: luxWarmStrip, profile: 'pbr_loop', mode: 'light', highkey: false });
    assert.equal(luxPass.ok, true, luxPass.errors.join('; '));
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('V8 resolveProofStripFrames honors SCENE_META.stripFrames and CLI --strip-frames override', () => {
  assert.deepEqual(resolveProofStripFrames(240, { stripFrames: [28, 88, 146, 208] }, ''), [28, 88, 146, 208]);
  assert.deepEqual(resolveProofStripFrames(240, { stripFrames: [28, 88, 146, 208] }, '10,70,130,190'), [10, 70, 130, 190]);
  assert.deepEqual(resolveProofStripFrames(240, {}, ''), [0, 60, 120, 180]);
});
