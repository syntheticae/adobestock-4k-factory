import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_ROOT = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_ROOT, '..');

function isExecutableBinary(candidate) {
  if (!candidate) return false;
  if (fs.existsSync(candidate)) return true;
  if (path.isAbsolute(candidate) || candidate.includes(path.sep) || candidate.includes('/')) return false;
  const cmd = process.platform === 'win32' ? 'where' : 'which';
  const r = spawnSync(cmd, [candidate], { encoding: 'utf8' });
  return r.status === 0 && Boolean((r.stdout || '').trim());
}

export function resolveGlslangBin(env = process.env) {
  const exe = process.platform === 'win32' ? 'glslangValidator.exe' : 'glslangValidator';
  const altExe = process.platform === 'win32' ? 'glslang.exe' : 'glslang';
  const candidates = [
    env.GLSLANG_BIN && env.GLSLANG_BIN.trim(),
    path.join(WORKSPACE_ROOT, 'tools', 'bin', exe),
    path.join(WORKSPACE_ROOT, 'tools', 'bin', altExe),
    exe,
    altExe,
  ].filter(Boolean);

  for (const c of candidates) {
    if (isExecutableBinary(c)) return c;
  }
  return null;
}

export function validateGlslWithGlslang(glslSource, { binPath } = {}) {
  const bin = binPath !== undefined ? (isExecutableBinary(binPath) ? binPath : null) : resolveGlslangBin();
  if (!bin) {
    return {
      available: false,
      skipped: true,
      ok: true,
      errors: [],
      elapsedMs: 0,
      binPath: null,
      reason: 'glslangValidator not installed (run node studio-brain/scripts/install-glslang.js or apt-get install glslang-tools)',
    };
  }

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'glslang-'));
  const tmpFrag = path.join(tmpDir, 'shader.frag');
  const t0 = Date.now();
  try {
    fs.writeFileSync(tmpFrag, String(glslSource || ''), 'utf8');
    const r = spawnSync(bin, [tmpFrag], { encoding: 'utf8', timeout: 15000 });
    const elapsedMs = Date.now() - t0;
    const raw = `${r.stdout || ''}\n${r.stderr || ''}`;
    const errorLines = raw
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => /^ERROR:/i.test(l) || /compilation terminated/i.test(l));
    const ok = r.status === 0 && errorLines.length === 0;
    if (!ok && errorLines.length === 0) {
      errorLines.push(raw.trim() || `glslangValidator exited with status ${r.status}`);
    }
    return {
      available: true,
      skipped: false,
      ok,
      errors: errorLines,
      elapsedMs,
      binPath: bin,
    };
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}
