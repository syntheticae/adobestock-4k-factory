import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');
const DEFAULT_IN = path.join(STUDIO_DIR, 'colab', 'shards');
const DEFAULT_OUT_DIR = path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K');

function parseArgs(argv) {
  const args = { inDir: DEFAULT_IN, outDir: DEFAULT_OUT_DIR, name: '', fps: 24, expected: 120 };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    if (k === '--in') args.inDir = path.resolve(argv[++i]);
    else if (k === '--out-dir') args.outDir = path.resolve(argv[++i]);
    else if (k === '--name') args.name = argv[++i];
    else if (k === '--fps') args.fps = Number(argv[++i]);
    else if (k === '--expected') args.expected = Number(argv[++i]);
  }
  return args;
}

export function stitchShards({ inDir, outDir, name, fps = 24, expected = 120 }) {
  if (!fs.existsSync(inDir)) throw new Error(`Input folder tidak ditemukan: ${inDir}`);
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'colab-stitch-'));
  try {
    const entries = fs.readdirSync(inDir);
    const zips = entries.filter((f) => f.toLowerCase().endsWith('.zip')).sort();
    const loosePngs = entries.filter((f) => /^frame_\d{4}\.png$/i.test(f));

    for (const z of zips) {
      const zPath = path.join(inDir, z);
      console.log(`[Unzip] ${z}`);
      execFileSync(
        'powershell.exe',
        ['-NoProfile', '-Command', `Expand-Archive -LiteralPath '${zPath.replace(/'/g, "''")}' -DestinationPath '${tmpDir.replace(/'/g, "''")}' -Force`],
        { stdio: 'inherit' },
      );
    }
    for (const p of loosePngs) {
      fs.copyFileSync(path.join(inDir, p), path.join(tmpDir, p));
    }

    const missing = [];
    for (let i = 1; i <= expected; i++) {
      const fn = `frame_${String(i).padStart(4, '0')}.png`;
      if (!fs.existsSync(path.join(tmpDir, fn))) missing.push(i);
    }
    if (missing.length > 0) {
      throw new Error(`Masih kurang ${missing.length}/${expected} frame (contoh hilang: ${missing.slice(0, 10).join(', ')}). Pastikan semua shard ZIP sudah ada di ${inDir}`);
    }

    fs.mkdirSync(outDir, { recursive: true });
    const safeName = (name || `NonAI_4K_Stitched_${Date.now()}`).replace(/[<>:"/\\|?*]+/g, '').trim();
    const outMp4 = path.join(outDir, safeName.endsWith('.mp4') ? safeName : `${safeName}.mp4`);

    console.log(`[FFmpeg] Encoding ${expected} frames @ ${fps}fps -> ${outMp4}`);
    execFileSync(
      'ffmpeg',
      [
        '-y',
        '-framerate', String(fps),
        '-i', path.join(tmpDir, 'frame_%04d.png'),
        '-c:v', 'libx264',
        '-profile:v', 'high',
        '-level:v', '5.1',
        '-pix_fmt', 'yuv420p',
        '-g', '12',
        '-bf', '0',
        '-b:v', '40M',
        '-minrate', '40M',
        '-maxrate', '40M',
        '-bufsize', '40M',
        '-x264-params', 'nal-hrd=cbr:filler=1',
        '-preset', 'fast',
        '-movflags', '+faststart',
        '-an',
        outMp4,
      ],
      { stdio: 'inherit' },
    );

    const probe = execFileSync(
      'ffprobe',
      [
        '-v', 'error',
        '-select_streams', 'v:0',
        '-show_entries', 'stream=width,height,r_frame_rate,codec_name,pix_fmt:format=duration,size',
        '-of', 'default=nw=1',
        outMp4,
      ],
      { encoding: 'utf8' },
    );
    console.log('\n[PASS] Broadcast Non-AI MP4 siap upload (JANGAN centang Generative AI!):\n' + probe);
    return { outMp4, probe };
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = parseArgs(process.argv.slice(2));
  stitchShards(args);
}
