import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { checkPublicRepoSafety } from '../src/preflight-public-repo.js';

function initTempRepo() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'preflight-test-'));
  execFileSync('git', ['init', '-b', 'main'], { cwd: dir, stdio: 'ignore' });
  execFileSync('git', ['config', 'user.email', 'test@example.com'], { cwd: dir, stdio: 'ignore' });
  execFileSync('git', ['config', 'user.name', 'Test'], { cwd: dir, stdio: 'ignore' });
  return dir;
}

test('passes on clean public repo with js scripts and bundled otf fonts', () => {
  const dir = initTempRepo();
  try {
    fs.mkdirSync(path.join(dir, 'src'), { recursive: true });
    fs.mkdirSync(path.join(dir, 'assets', 'fonts'), { recursive: true });
    fs.mkdirSync(path.join(dir, '.github', 'workflows'), { recursive: true });
    fs.writeFileSync(path.join(dir, 'src', 'ok.js'), 'export const x = 42;\n');
    fs.writeFileSync(path.join(dir, 'assets', 'fonts', 'demo.otf'), Buffer.alloc(1024, 1));
    fs.writeFileSync(path.join(dir, '.github', 'workflows', 'ci.yml'), 'name: ci\n');
    execFileSync('git', ['add', '.'], { cwd: dir, stdio: 'ignore' });

    const res = checkPublicRepoSafety(dir);
    assert.equal(res.ok, true, `Expected clean repo to pass, got: ${res.violations.join('; ')}`);
    assert.equal(res.violations.length, 0);
    assert.equal(res.trackedCount, 3);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('fails when forbidden private extensions (.env, .mp4, .csv, .blend) are staged', () => {
  const dir = initTempRepo();
  try {
    fs.writeFileSync(path.join(dir, '.env'), 'SECRET=123\n');
    fs.writeFileSync(path.join(dir, 'video.mp4'), Buffer.alloc(128));
    fs.writeFileSync(path.join(dir, 'meta.csv'), 'Filename,Title\n');
    fs.writeFileSync(path.join(dir, 'scene.blend'), Buffer.alloc(128));
    execFileSync('git', ['add', '-f', '.'], { cwd: dir, stdio: 'ignore' });

    const res = checkPublicRepoSafety(dir);
    assert.equal(res.ok, false);
    assert.ok(res.violations.some((v) => v.includes('.env')));
    assert.ok(res.violations.some((v) => v.includes('video.mp4')));
    assert.ok(res.violations.some((v) => v.includes('meta.csv')));
    assert.ok(res.violations.some((v) => v.includes('scene.blend')));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('fails when a tracked script contains an API key or GitHub token', () => {
  const dir = initTempRepo();
  try {
    const fakeKey = 'AIza' + 'SyTest12345678901234567890123456';
    fs.writeFileSync(path.join(dir, 'leak.js'), `const key = "${fakeKey}";\n`);
    execFileSync('git', ['add', '.'], { cwd: dir, stdio: 'ignore' });

    const res = checkPublicRepoSafety(dir);
    assert.equal(res.ok, false);
    assert.ok(res.violations.some((v) => v.includes('leak.js') && /secret|token/i.test(v)));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('fails when a tracked file exceeds the 5 MB public repo size limit', () => {
  const dir = initTempRepo();
  try {
    fs.writeFileSync(path.join(dir, 'big.bin'), Buffer.alloc(5 * 1024 * 1024 + 10));
    execFileSync('git', ['add', '-f', '.'], { cwd: dir, stdio: 'ignore' });

    const res = checkPublicRepoSafety(dir);
    assert.equal(res.ok, false);
    assert.ok(res.violations.some((v) => v.includes('big.bin') && /5\s*MB|size/i.test(v)));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('fails closed on non-git directory and scans staged index blob even if working tree was edited clean', () => {
  const nonGit = fs.mkdtempSync(path.join(os.tmpdir(), 'preflight-nongit-'));
  try {
    const res = checkPublicRepoSafety(nonGit);
    assert.equal(res.ok, false);
    assert.ok(res.violations.some((v) => /git/i.test(v)));
  } finally {
    fs.rmSync(nonGit, { recursive: true, force: true });
  }

  const dir = initTempRepo();
  try {
    const pat = 'github_pat_' + '11ABCDEF1234567890abcdef1234567890';
    fs.writeFileSync(path.join(dir, 'staged_secret.js'), `const t = "${pat}";\n`);
    fs.writeFileSync(path.join(dir, 'secrets.env'), 'X=1\n');
    execFileSync('git', ['add', '-f', 'staged_secret.js', 'secrets.env'], { cwd: dir, stdio: 'ignore' });
    // Overwrite working tree clean WITHOUT re-staging — index still contains the secret!
    fs.writeFileSync(path.join(dir, 'staged_secret.js'), 'const t = "clean";\n');

    const res = checkPublicRepoSafety(dir);
    assert.equal(res.ok, false);
    assert.ok(res.violations.some((v) => v.includes('staged_secret.js') && /secret|token/i.test(v)));
    assert.ok(res.violations.some((v) => v.includes('secrets.env')));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
