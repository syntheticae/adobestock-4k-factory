import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  resolveChromeExecutable,
  resolveDefaultFontsDir,
  buildChromeArgs,
} from '../src/chrome-env.js';

test('resolveDefaultFontsDir points to bundled Montserrat OTF fonts inside studio-4k', () => {
  const fontsDir = resolveDefaultFontsDir();
  assert.ok(fs.existsSync(fontsDir), `Fonts dir missing: ${fontsDir}`);
  for (const weight of ['Light', 'Regular', 'Medium', 'SemiBold']) {
    assert.ok(
      fs.existsSync(path.join(fontsDir, `Montserrat-${weight}.otf`)),
      `Missing bundled font Montserrat-${weight}.otf`,
    );
  }
});

test('buildChromeArgs includes Linux sandbox and SwiftShader WebGL2 flags on linux', () => {
  const args = buildChromeArgs({ url: 'http://127.0.0.1:9999/', platform: 'linux', webgl: true });
  assert.ok(args.includes('--headless=new'));
  assert.ok(args.includes('--no-sandbox'));
  assert.ok(args.includes('--disable-dev-shm-usage'));
  assert.ok(args.includes('--use-gl=angle'));
  assert.ok(args.includes('--use-angle=swiftshader-webgl'));
  assert.ok(args.includes('--enable-webgl'));
  assert.ok(args.includes('--ignore-gpu-blocklist'));
  assert.equal(args[args.length - 1], 'http://127.0.0.1:9999/');
});

test('buildChromeArgs keeps clean GPU flags on win32 without forcing SwiftShader', () => {
  const args = buildChromeArgs({ url: 'http://127.0.0.1:8888/', platform: 'win32', webgl: true, env: {} });
  assert.ok(args.includes('--headless=new'));
  assert.ok(!args.includes('--use-angle=swiftshader-webgl'));
  assert.equal(args[args.length - 1], 'http://127.0.0.1:8888/');
});

test('buildChromeArgs enables SwiftShader WebGL2 on win32 when FORCE_SWIFTSHADER=1 or forceSwiftShader=true', () => {
  const byEnv = buildChromeArgs({
    url: 'http://127.0.0.1:8888/',
    platform: 'win32',
    webgl: true,
    env: { FORCE_SWIFTSHADER: '1' },
  });
  assert.ok(byEnv.includes('--use-gl=angle'));
  assert.ok(byEnv.includes('--use-angle=swiftshader-webgl'));
  assert.ok(byEnv.includes('--enable-webgl'));
  assert.ok(byEnv.includes('--ignore-gpu-blocklist'));
  assert.ok(!byEnv.includes('--no-sandbox'));

  const byFlag = buildChromeArgs({
    url: 'http://127.0.0.1:8888/',
    platform: 'win32',
    webgl: true,
    forceSwiftShader: true,
    env: {},
  });
  assert.ok(byFlag.includes('--use-angle=swiftshader-webgl'));
});

test('resolveChromeExecutable returns existing executable on current Windows host and honors CHROME_EXE', () => {
  const exe = resolveChromeExecutable();
  assert.ok(fs.existsSync(exe), `Resolved Chrome not found: ${exe}`);
  const override = resolveChromeExecutable('linux', { CHROME_EXE: '/custom/chrome' });
  assert.equal(override, '/custom/chrome');
});
