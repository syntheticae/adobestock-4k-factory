import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { decryptAndUnpackDir } from './artifact-crypto.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_ROOT = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_ROOT, '..');
const DEFAULT_REPO = 'syntheticae/adobestock-4k-factory';

function readPassphraseFromEnvOrDotEnv() {
  if (process.env.ARTIFACT_PASSPHRASE && process.env.ARTIFACT_PASSPHRASE.trim()) {
    return process.env.ARTIFACT_PASSPHRASE.trim();
  }
  const envPath = path.join(WORKSPACE_ROOT, 'tools', '.env');
  if (fs.existsSync(envPath)) {
    const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
    for (const line of lines) {
      const m = line.match(/^\s*ARTIFACT_PASSPHRASE\s*=\s*(.+?)\s*$/);
      if (m) return m[1].replace(/^['"]|['"]$/g, '');
    }
  }
  throw new Error('ARTIFACT_PASSPHRASE not found in environment or ../tools/.env');
}

export function classifyArtifactDest(artifactName, outDir, proofDir) {
  return String(artifactName).endsWith('-mp4s') ? outDir : proofDir;
}

function parseCsvFirstColumn(line) {
  if (line.startsWith('"')) {
    let val = '';
    for (let i = 1; i < line.length; i++) {
      if (line[i] === '"') {
        if (line[i + 1] === '"') {
          val += '"';
          i++;
        } else {
          break;
        }
      } else {
        val += line[i];
      }
    }
    return val.trim();
  }
  const comma = line.indexOf(',');
  return (comma === -1 ? line : line.slice(0, comma)).trim();
}

export function validateCsvParity(csvPath, outDir) {
  if (!fs.existsSync(csvPath)) {
    throw new Error(`Missing local validated CSV: ${csvPath}`);
  }
  const lines = fs.readFileSync(csvPath, 'utf8').split(/\r?\n/).filter((l) => l.trim());
  const expectedFiles = [];
  for (let i = 1; i < lines.length; i++) {
    const name = parseCsvFirstColumn(lines[i]);
    if (name) expectedFiles.push(name);
  }
  if (expectedFiles.length === 0) {
    throw new Error(`CSV is empty (0 data rows): ${csvPath}`);
  }
  const expectedSet = new Set(expectedFiles);
  const presentMp4s = fs.readdirSync(outDir).filter((f) => f.toLowerCase().endsWith('.mp4'));
  const presentSet = new Set(presentMp4s);

  const missing = expectedFiles.filter((f) => !presentSet.has(f));
  if (missing.length > 0) {
    throw new Error(`CSV parity failed — missing MP4s in ${outDir}: ${missing.join(', ')}`);
  }
  const extra = presentMp4s.filter((f) => !expectedSet.has(f));
  if (extra.length > 0) {
    throw new Error(`CSV parity failed — unexpected extra MP4s in ${outDir}: ${extra.join(', ')}`);
  }
  return { count: expectedFiles.length, files: expectedFiles };
}

function parseCli(argv) {
  const args = {
    batch: '', runId: '', repo: DEFAULT_REPO, mode: 'full',
    outDir: '', proofDir: '', skipCsv: false, watch: true, keepCloud: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    if (k === '--batch') args.batch = argv[++i];
    else if (k === '--run-id') args.runId = argv[++i];
    else if (k === '--repo') args.repo = argv[++i];
    else if (k === '--mode') args.mode = argv[++i];
    else if (k === '--out-dir') args.outDir = argv[++i];
    else if (k === '--proof-dir') args.proofDir = argv[++i];
    else if (k === '--skip-csv') args.skipCsv = true;
    else if (k === '--no-watch') args.watch = false;
    else if (k === '--keep-cloud') args.keepCloud = true;
  }
  return args;
}

export async function pullBatch(opts) {
  const {
    batch, runId, repo = DEFAULT_REPO, mode = 'full',
    skipCsv = false, watch = true, keepCloud = false,
  } = opts;
  if (!batch || !runId) throw new Error('pullBatch requires --batch <batchId> and --run-id <runId>');

  const passphrase = readPassphraseFromEnvOrDotEnv();
  const outDir = opts.outDir
    ? path.resolve(opts.outDir)
    : mode === 'proof'
      ? path.join(STUDIO_ROOT, 'renders', `${batch}_cloud_proofs`)
      : path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K', batch);
  const proofDir = opts.proofDir
    ? path.resolve(opts.proofDir)
    : path.join(STUDIO_ROOT, 'renders', `${batch}_decoded_proofs`);

  if (watch) {
    console.log(`[PULL] Watching GitHub Actions run ${runId} (${repo})...`);
    execFileSync('gh', ['run', 'watch', String(runId), '--repo', repo, '--exit-status'], { stdio: 'inherit' });
  }

  const artLines = execFileSync(
    'gh',
    ['api', '--paginate', `repos/${repo}/actions/runs/${runId}/artifacts?per_page=100`, '--jq', '.artifacts[] | @json'],
    { encoding: 'utf8' },
  ).split(/\r?\n/).filter((l) => l.trim());
  const artifacts = artLines.map((l) => JSON.parse(l)).filter((a) => !a.expired);
  const targetPrefix = `batch-${batch}-`;
  const matching = artifacts.filter((a) => a.name.startsWith(targetPrefix));
  if (matching.length === 0) {
    throw new Error(`No encrypted artifacts starting with "${targetPrefix}" found in run ${runId}`);
  }

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'asf2-pull-'));
  const pulledMp4s = [];
  const pulledProofs = [];
  const deletedArtifactIds = [];

  try {
    if (mode !== 'proof') fs.mkdirSync(outDir, { recursive: true });
    fs.mkdirSync(proofDir, { recursive: true });

    for (const art of matching) {
      const dlDir = path.join(tmpDir, art.name);
      fs.mkdirSync(dlDir, { recursive: true });
      console.log(`[PULL] Downloading ${art.name} (${(art.size_in_bytes / 1048576).toFixed(2)} MB)...`);
      execFileSync('gh', ['run', 'download', String(runId), '--repo', repo, '--name', art.name, '--dir', dlDir], {
        stdio: 'inherit',
      });

      const encFiles = fs.readdirSync(dlDir).filter((f) => f.endsWith('.enc'));
      if (encFiles.length === 0) {
        throw new Error(`Downloaded artifact "${art.name}" contains 0 encrypted .enc files — refusing to delete cloud artifact`);
      }
      const dest = classifyArtifactDest(art.name, outDir, proofDir);
      const isMp4Bundle = dest === outDir;
      fs.mkdirSync(dest, { recursive: true });
      for (const ef of encFiles) {
        const unpacked = await decryptAndUnpackDir(path.join(dlDir, ef), dest, passphrase);
        if (isMp4Bundle) pulledMp4s.push(...unpacked.map((f) => path.join(dest, f)));
        else pulledProofs.push(...unpacked.map((f) => path.join(dest, f)));
      }

      if (!keepCloud) {
        execFileSync('gh', ['api', '-X', 'DELETE', `repos/${repo}/actions/artifacts/${art.id}`], { stdio: 'ignore' });
        deletedArtifactIds.push(art.id);
      }
    }

    if (mode === 'full' && !skipCsv) {
      const csvPath = path.join(outDir, `adobe_stock_metadata_${batch}.csv`);
      const parity = validateCsvParity(csvPath, outDir);
      console.log(`[CSV_PARITY_OK] ${parity.count}/${parity.count} MP4s match ${path.basename(csvPath)}`);
    }

    const summary = {
      ok: true,
      batch,
      runId: String(runId),
      outDir,
      proofDir,
      pulledMp4s: pulledMp4s.sort(),
      pulledProofs: pulledProofs.sort(),
      deletedArtifactIds,
    };
    console.log(JSON.stringify(summary, null, 2));
    return summary;
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = parseCli(process.argv.slice(2));
  await pullBatch(args);
}
