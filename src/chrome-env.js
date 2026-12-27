import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_ROOT = path.resolve(__dirname, '..');

export function resolveDefaultFontsDir() {
  const bundled = path.join(STUDIO_ROOT, 'assets', 'fonts');
  if (fs.existsSync(bundled)) return bundled;
  if (process.platform === 'win32') return 'C:\\Windows\\Fonts';
  return '/usr/share/fonts';
}

export function resolveChromeExecutable(platform = process.platform, env = process.env) {
  if (env.CHROME_EXE && env.CHROME_EXE.trim()) return env.CHROME_EXE.trim();
  const candidates =
    platform === 'win32'
      ? [
          'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
          'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
        ]
      : platform === 'darwin'
        ? ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome']
        : [
            '/usr/bin/google-chrome',
            '/usr/bin/google-chrome-stable',
            '/usr/bin/chromium-browser',
            '/usr/bin/chromium',
          ];
  for (const exe of candidates) {
    if (fs.existsSync(exe)) return exe;
  }
  return candidates[0];
}

export function buildChromeArgs({
  url,
  platform = process.platform,
  webgl = false,
  forceSwiftShader = false,
  env = process.env,
}) {
  const args = [
    '--headless=new',
    '--disable-background-timer-throttling',
    '--no-first-run',
    '--no-default-browser-check',
    '--window-size=128,128',
  ];
  if (platform === 'linux') {
    args.push('--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu-sandbox');
  }
  const useSwiftShader = webgl && (
    platform === 'linux'
    || Boolean(forceSwiftShader)
    || String(env?.FORCE_SWIFTSHADER || '').trim() === '1'
  );
  if (useSwiftShader) {
    args.push(
      '--use-gl=angle',
      '--use-angle=swiftshader-webgl',
      '--enable-webgl',
      '--ignore-gpu-blocklist',
    );
  }
  args.push(url);
  return args;
}
