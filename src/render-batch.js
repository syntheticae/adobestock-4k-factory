import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { renderGlslToMp4 } from '../webgl/renderer.js';
import { runQc4k, extract4kPreviewStrip } from './qc-4k.js';
import { buildAdobeStockCsv, stringifyCsv } from '../../tools/src/csv.js';
import { sanitizeFilename } from '../../tools/src/sheet-sync.js';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const STUDIO_DIR = path.resolve(__dirname, '..');
export const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');
export const EXPORT_NONAI_DIR = path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K');
export const BLENDER_EXE = 'C:\\Program Files\\Blender Foundation\\Blender 5.3\\blender.exe';
export const CHROME_EXE = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

export function loadCatalog() {
  return JSON.parse(fs.readFileSync(path.join(STUDIO_DIR, 'catalog.json'), 'utf8'));
}

export async function renderBlenderItem(item, outMp4, opts = {}) {
  const tmpFrames = fs.mkdtempSync(path.join(os.tmpdir(), `blender4k-${item.No}-`));
  try {
    const scriptPath = path.join(STUDIO_DIR, 'blender', item.script);
    const blArgs = [
      '--background',
      '--python', scriptPath,
      '--',
      '--out-dir', tmpFrames,
      '--preset', item.preset || 'default',
      '--width', String(opts.width || 3840),
      '--height', String(opts.height || 2160),
      '--fps', String(opts.fps || 30),
      '--frames', String(opts.frames || 300),
      '--samples', String(opts.samples || 24),
    ];
    if (opts.preview) blArgs.push('--preview');

    await execFileAsync(BLENDER_EXE, blArgs, { maxBuffer: 16 * 1024 * 1024 });

    fs.mkdirSync(path.dirname(outMp4), { recursive: true });
    await execFileAsync(
      'ffmpeg',
      [
        '-y', '-v', 'error',
        '-framerate', String(opts.fps || 30),
        '-i', path.join(tmpFrames, 'frame_%04d.png'),
        '-vf', 'noise=alls=2:allf=t',
        '-c:v', 'libx264',
        '-profile:v', 'high',
        '-level:v', '5.1',
        '-pix_fmt', 'yuv420p',
        '-crf', '16',
        '-preset', 'fast',
        '-rc-lookahead', '16',
        '-bf', '2',
        '-threads', '4',
        '-movflags', '+faststart',
        '-an',
        outMp4,
      ],
      { maxBuffer: 8 * 1024 * 1024 },
    );
    return outMp4;
  } finally {
    fs.rmSync(tmpFrames, { recursive: true, force: true });
  }
}

export function exportNonAiMetadata(exportDir = EXPORT_NONAI_DIR) {
  const catalog = loadCatalog();
  fs.mkdirSync(exportDir, { recursive: true });
  const mp4s = fs.readdirSync(exportDir).filter((f) => f.toLowerCase().endsWith('.mp4')).sort();
  const byFile = new Map(catalog.map((c) => [sanitizeFilename(c.Title).toLowerCase(), c]));

  const rows = [];
  for (const file of mp4s) {
    const item = byFile.get(file.toLowerCase());
    if (!item) continue;
    rows.push({
      filename: file,
      title: item.Title,
      keywords: item.Metadata,
      category: item.category,
      releases: '',
    });
  }

  const csvPath = path.join(exportDir, 'adobe_stock_metadata_nonai.csv');
  if (rows.length > 0) {
    fs.writeFileSync(csvPath, buildAdobeStockCsv(rows), 'utf8');
  }

  // Also export Google Sheet "Non-AI" tab ready CSV & TSV (columns: No, Konsep, Title, Metadata, Tools)
  const dataDir = path.join(STUDIO_DIR, 'data');
  fs.mkdirSync(dataDir, { recursive: true });
  const sheetRows = catalog.map((c) => [String(c.No), c.Konsep, c.Title, c.Metadata, c.Tools]);
  const sheetCsvPath = path.join(dataDir, 'nonai_sheet_rows.csv');
  const sheetTsvPath = path.join(dataDir, 'nonai_sheet_rows.tsv');
  fs.writeFileSync(sheetCsvPath, stringifyCsv(sheetRows), 'utf8');
  fs.writeFileSync(
    sheetTsvPath,
    sheetRows.map((r) => r.map((x) => x.replace(/[\t\r\n]+/g, ' ')).join('\t')).join('\r\n'),
    'utf8',
  );

  return {
    csvPath,
    exportedCount: rows.length,
    sheetCsvPath,
    sheetTsvPath,
    reminder: 'PENTING: Ini video NON-AI (Blender/WebGL 4K). JANGAN centang "Created using generative AI tools" saat submit di Adobe Stock!',
  };
}

export async function renderBatch(opts = {}) {
  const catalog = loadCatalog();
  const ids = opts.ids ? new Set(opts.ids.map(Number)) : null;
  const targets = catalog.filter((item) => {
    if (ids && !ids.has(Number(item.No))) return false;
    if (opts.engine && item.engine !== opts.engine) return false;
    return true;
  });

  const exportDir = opts.exportDir || EXPORT_NONAI_DIR;
  const previewsDir = path.join(STUDIO_DIR, 'data', 'previews');
  fs.mkdirSync(exportDir, { recursive: true });
  fs.mkdirSync(previewsDir, { recursive: true });

  const results = [];
  for (const item of targets) {
    const filename = sanitizeFilename(item.Title);
    const outMp4 = path.join(exportDir, filename);
    const t0 = Date.now();
    console.log(`\n[Render #${item.No}] (${item.engine}) ${filename}`);

    if (item.engine === 'webgl') {
      await renderGlslToMp4({
        shaderPath: path.join(STUDIO_DIR, 'webgl', 'shaders', item.shader),
        outMp4,
        chromeExe: CHROME_EXE,
        width: opts.preview ? 1280 : (opts.width || 3840),
        height: opts.preview ? 720 : (opts.height || 2160),
        fps: opts.fps || 30,
        frames: opts.preview ? 30 : (opts.frames || 300),
        presetId: item.presetId || 0,
        onProgress: (cur, tot) => {
          if (cur === 1 || cur === tot || cur % 60 === 0) {
            process.stdout.write(`  frame ${cur}/${tot}\r`);
          }
        },
      });
    } else {
      await renderBlenderItem(item, outMp4, opts);
    }

    const qc = await runQc4k(outMp4, { preview: opts.preview });
    const stripPath = path.join(previewsDir, `nonai_${item.No}_strip.jpg`);
    await extract4kPreviewStrip(outMp4, stripPath, qc.probe.nbFrames);
    const sec = Math.round((Date.now() - t0) / 100) / 10;

    console.log(
      `  [${qc.pass ? 'PASS' : 'FAIL'}] ${qc.probe.width}x${qc.probe.height} @ ${qc.probe.fps}fps | ${qc.probe.durationSec}s | ${qc.probe.sizeMB} MB (${qc.probe.bitrateMbps} Mbps) | Loop SSIM=${qc.loop.ssim} | ${sec}s`,
    );
    if (!qc.pass) console.log(`  ERRORS: ${qc.errors.join(' | ')}`);
    results.push({ no: item.No, filename, outMp4, stripPath, sec, qc });
  }

  const meta = exportNonAiMetadata(exportDir);
  return { results, meta };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  const preview = args.includes('--preview');
  const engineArg = args.find((a) => a.startsWith('--engine='))?.split('=')[1];
  const idsArg = args.find((a) => a.startsWith('--ids='))?.split('=')[1];
  const framesArg = args.find((a) => a.startsWith('--frames='))?.split('=')[1];
  const samplesArg = args.find((a) => a.startsWith('--samples='))?.split('=')[1];

  renderBatch({
    preview,
    engine: engineArg,
    ids: idsArg ? idsArg.split(',') : null,
    frames: framesArg ? Number(framesArg) : undefined,
    samples: samplesArg ? Number(samplesArg) : undefined,
  })
    .then((r) => {
      console.log('\n' + JSON.stringify(r.meta, null, 2));
      if (r.results.some((x) => !x.qc.pass)) process.exit(1);
    })
    .catch((e) => { console.error(e); process.exit(1); });
}
