import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import {
  encryptFile,
  decryptFile,
  packAndEncryptDir,
  decryptAndUnpackDir,
} from '../src/artifact-crypto.js';

test('encryptFile and decryptFile round-trip binary payload byte-for-byte', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'crypto-file-'));
  try {
    const src = path.join(tmp, 'sample.bin');
    const enc = path.join(tmp, 'sample.bin.enc');
    const dec = path.join(tmp, 'sample.dec.bin');
    const payload = crypto.randomBytes(256 * 1024 + 17);
    fs.writeFileSync(src, payload);

    await encryptFile(src, enc, 'super-secret-passphrase-123');
    assert.ok(fs.existsSync(enc));
    assert.notDeepEqual(fs.readFileSync(enc).subarray(0, 64), payload.subarray(0, 64));

    await decryptFile(enc, dec, 'super-secret-passphrase-123');
    assert.deepEqual(fs.readFileSync(dec), payload);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('decryptFile rejects wrong passphrase and leaves zero partial output file', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'crypto-wrong-'));
  try {
    const src = path.join(tmp, 'a.txt');
    const enc = path.join(tmp, 'a.enc');
    const dec = path.join(tmp, 'a.dec');
    fs.writeFileSync(src, 'classified-4k-payload');
    await encryptFile(src, enc, 'correct-pass');

    await assert.rejects(() => decryptFile(enc, dec, 'wrong-pass'), /auth|decrypt|tag/i);
    assert.equal(fs.existsSync(dec), false, 'Partial decrypted file must be deleted on auth failure');
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('decryptFile rejects tampered ciphertext byte and fails closed on empty passphrase', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'crypto-tamper-'));
  try {
    const src = path.join(tmp, 'b.bin');
    const enc = path.join(tmp, 'b.enc');
    const dec = path.join(tmp, 'b.dec');
    fs.writeFileSync(src, Buffer.from('exact-broadcast-bytes'));

    await assert.rejects(() => encryptFile(src, enc, ''), /passphrase/i);
    await encryptFile(src, enc, 'pass-999');

    const raw = fs.readFileSync(enc);
    raw[raw.length - 10] ^= 0xff;
    fs.writeFileSync(enc, raw);

    await assert.rejects(() => decryptFile(enc, dec, 'pass-999'));
    assert.equal(fs.existsSync(dec), false);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('packAndEncryptDir and decryptAndUnpackDir preserve nested files', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'crypto-dir-'));
  try {
    const inDir = path.join(tmp, 'in');
    const outDir = path.join(tmp, 'out');
    const enc = path.join(tmp, 'bundle.tar.enc');
    fs.mkdirSync(path.join(inDir, 'sub'), { recursive: true });
    fs.writeFileSync(path.join(inDir, 'audit.json'), JSON.stringify({ ok: true }));
    fs.writeFileSync(path.join(inDir, 'sub', 'clip.bin'), Buffer.from([1, 2, 3, 4, 5]));

    const packed = await packAndEncryptDir(inDir, enc, 'bundle-secret-key');
    assert.ok(packed.bytes > 40);

    const extracted = await decryptAndUnpackDir(enc, outDir, 'bundle-secret-key');
    assert.ok(extracted.length >= 2);
    assert.deepEqual(JSON.parse(fs.readFileSync(path.join(outDir, 'audit.json'), 'utf8')), { ok: true });
    assert.deepEqual(fs.readFileSync(path.join(outDir, 'sub', 'clip.bin')), Buffer.from([1, 2, 3, 4, 5]));
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
