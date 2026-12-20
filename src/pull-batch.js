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

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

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
  const name = String(artifactName);
  // Matches both legacy bundled `*-wave[12]-mp4s` and v2.1 per-video `*-wave[12]-mp4-<jobId>`
  return /-wave[12]-(?:mp4s|mp4-[A-Za-z0-9_-]+)$/.test(name) ? outDir : proofDir;
}

export function buildByteChunks(totalBytes, chunkBytes = 2 * 1024 * 1024) {
  if (!Number.isInteger(totalBytes) || totalBytes <= 0) return [];
  const chunks = [];
  for (let start = 0, idx = 0; start < totalBytes; start += chunkBytes, idx++) {
    const end = Math.min(totalBytes - 1, start + chunkBytes - 1);
    chunks.push({ index: idx, start, end, size: end - start + 1 });
  }
  return chunks;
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

async function execGhWithRetry(args, { maxAttempts = 6, baseDelayMs = 4000 } = {}) {
  let lastErr = null;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return execFileSync('gh', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    } catch (err) {
      lastErr = err;
      const msg = String(err?.stderr || err?.message || err);
      const retryable = /\b(500|502|503|504|429)\b|timeout|timed out|ECONNRESET|ETIMEDOUT|EOF|socket/i.test(msg);
      if (!retryable || attempt === maxAttempts) throw err;
      const waitMs = Math.min(30_000, baseDelayMs * attempt);
      console.warn(`[PULL] Transient gh API error (attempt ${attempt}/${maxAttempts}), retrying in ${(waitMs / 1000).toFixed(0)}s: ${msg.trim().slice(0, 140)}`);
      await sleep(waitMs);
    }
  }
  throw lastErr;
}

function getGhAuthToken() {
  if (process.env.GH_TOKEN && process.env.GH_TOKEN.trim()) return process.env.GH_TOKEN.trim();
  if (process.env.GITHUB_TOKEN && process.env.GITHUB_TOKEN.trim()) return process.env.GITHUB_TOKEN.trim();
  return execFileSync('gh', ['auth', 'token'], { encoding: 'utf8' }).trim();
}

async function listMatchingArtifacts(repo, runId, targetPrefix) {
  const raw = await execGhWithRetry([
    'api', '--paginate', `repos/${repo}/actions/runs/${runId}/artifacts?per_page=100`,
    '--jq', '.artifacts[] | @json',
  ]);
  return raw
    .split(/\r?\n/)
    .filter((l) => l.trim())
    .map((l) => JSON.parse(l))
    .filter((a) => !a.expired && a.size_in_bytes > 0 && a.name.startsWith(targetPrefix));
}

async function resolveArtifactBlobUrl(repo, artifactId, token) {
  const apiUrl = `https://api.github.com/repos/${repo}/actions/artifacts/${artifactId}/zip`;
  let lastErr = null;
  for (let attempt = 1; attempt <= 6; attempt++) {
    try {
      const res = await fetch(apiUrl, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/vnd.github+json',
          'User-Agent': 'adobestock-4k-factory-pull/2.1',
        },
        redirect: 'manual',
        signal: AbortSignal.timeout(30_000),
      });
      if (res.status >= 300 && res.status < 400) {
        const loc = res.headers.get('location');
        if (loc) return loc;
      }
      if (res.status === 200) return apiUrl;
      throw new Error(`Artifact SAS redirect failed with HTTP ${res.status}`);
    } catch (err) {
      lastErr = err;
      if (attempt === 6) throw err;
      await sleep(Math.min(20_000, 3000 * attempt));
    }
  }
  throw lastErr;
}

async function probeBlobMeta(url) {
  const head = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(30_000) });
  if (head.ok) {
    const len = Number(head.headers.get('content-length') || 0);
    const acceptRanges = String(head.headers.get('accept-ranges') || '').toLowerCase();
    return { totalBytes: len, supportsRanges: acceptRanges.includes('bytes') };
  }
  // Some SAS tokens only sign GET; fallback to 1-byte Range probe
  const rangeRes = await fetch(url, {
    headers: { Range: 'bytes=0-0' },
    signal: AbortSignal.timeout(30_000),
  });
  if (rangeRes.status === 206) {
    const cr = String(rangeRes.headers.get('content-range') || '');
    const m = cr.match(/\/(\d+)$/);
    return { totalBytes: m ? Number(m[1]) : 0, supportsRanges: true };
  }
  if (rangeRes.ok) {
    const len = Number(rangeRes.headers.get('content-length') || 0);
    return { totalBytes: len, supportsRanges: false };
  }
  throw new Error(`Blob metadata probe failed: HEAD=${head.status}, GET-Range=${rangeRes.status}`);
}

async function downloadArtifactZipResumable({
  repo, runId, artifact, zipOutPath,
  chunkBytes = 2 * 1024 * 1024,
  concurrency = 4,
  chunkTimeoutMs = 180_000,
}) {
  const token = getGhAuthToken();
  let blobUrl = await resolveArtifactBlobUrl(repo, artifact.id, token);
  const meta = await probeBlobMeta(blobUrl);
  const totalBytes = meta.totalBytes || Number(artifact.size_in_bytes || 0);

  if (!meta.supportsRanges || totalBytes <= chunkBytes) {
    const res = await fetch(blobUrl, { signal: AbortSignal.timeout(chunkTimeoutMs) });
    if (!res.ok) throw new Error(`Direct artifact fetch failed: HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(zipOutPath, buf);
    return buf.length;
  }

  const cacheDir = path.join(os.tmpdir(), 'asf2-dl-cache', `${runId}-${artifact.id}`);
  fs.mkdirSync(cacheDir, { recursive: true });
  const chunks = buildByteChunks(totalBytes, chunkBytes);
  const startedAt = Date.now();
  let completedBytes = 0;
  for (const c of chunks) {
    const p = path.join(cacheDir, `chunk_${String(c.index).padStart(5, '0')}.part`);
    if (fs.existsSync(p) && fs.statSync(p).size === c.size) completedBytes += c.size;
  }

  let cursor = 0;
  let sasRefreshPromise = null;
  const refreshSas = async () => {
    if (!sasRefreshPromise) {
      sasRefreshPromise = resolveArtifactBlobUrl(repo, artifact.id, token)
        .then((u) => { blobUrl = u; return u; })
        .finally(() => { sasRefreshPromise = null; });
    }
    return sasRefreshPromise;
  };

  async function worker() {
    while (true) {
      const idx = cursor++;
      if (idx >= chunks.length) return;
      const c = chunks[idx];
      const partPath = path.join(cacheDir, `chunk_${String(c.index).padStart(5, '0')}.part`);
      if (fs.existsSync(partPath) && fs.statSync(partPath).size === c.size) continue;

      let ok = false;
      let lastErr = null;
      for (let attempt = 1; attempt <= 6; attempt++) {
        try {
          const res = await fetch(blobUrl, {
            headers: { Range: `bytes=${c.start}-${c.end}` },
            signal: AbortSignal.timeout(chunkTimeoutMs),
          });
          if (res.status === 401 || res.status === 403) {
            await refreshSas();
            throw new Error(`SAS expired (HTTP ${res.status}), refreshed`);
          }
          if (res.status !== 206 && res.status !== 200) {
            throw new Error(`Range chunk ${c.index} HTTP ${res.status}`);
          }
          const buf = Buffer.from(await res.arrayBuffer());
          if (buf.length !== c.size) {
            throw new Error(`Range chunk ${c.index} size mismatch: got ${buf.length}, expected ${c.size}`);
          }
          fs.writeFileSync(partPath, buf);
          completedBytes += c.size;
          if ((c.index + 1) % 8 === 0 || completedBytes >= totalBytes) {
            const elapsedSec = Math.max(0.1, (Date.now() - startedAt) / 1000);
            const kbps = (completedBytes / 1024 / elapsedSec).toFixed(0);
            console.log(`[PULL]   ${artifact.name}: ${(completedBytes / 1048576).toFixed(1)}/${(totalBytes / 1048576).toFixed(1)} MB (${kbps} KB/s)`);
          }
          ok = true;
          break;
        } catch (err) {
          lastErr = err;
          if (attempt < 6) await sleep(Math.min(15_000, 2000 * attempt));
        }
      }
      if (!ok) throw lastErr;
    }
  }

  await Promise.all(Array.from({ length: Math.min(concurrency, chunks.length) }, () => worker()));

  // Stitch verified chunks in exact order into zipOutPath
  const fd = fs.openSync(zipOutPath, 'w');
  try {
    for (const c of chunks) {
      const partPath = path.join(cacheDir, `chunk_${String(c.index).padStart(5, '0')}.part`);
      fs.writeSync(fd, fs.readFileSync(partPath));
    }
  } finally {
    fs.closeSync(fd);
  }
  fs.rmSync(cacheDir, { recursive: true, force: true });
  return totalBytes;
}

function extractZipFile(zipPath, destDir) {
  fs.mkdirSync(destDir, { recursive: true });
  try {
    execFileSync('tar', ['-xf', zipPath, '-C', destDir], { stdio: 'pipe' });
  } catch {
    if (process.platform === 'win32') {
      execFileSync('powershell', [
        '-NoProfile', '-Command',
        `Expand-Archive -LiteralPath '${zipPath.replace(/'/g, "''")}' -DestinationPath '${destDir.replace(/'/g, "''")}' -Force`,
      ], { stdio: 'pipe' });
    } else {
      execFileSync('unzip', ['-qo', zipPath, '-d', destDir], { stdio: 'pipe' });
    }
  }
}

function parseCli(argv) {
  const args = {
    batch: '', runId: '', repo: DEFAULT_REPO, mode: 'full',
    outDir: '', proofDir: '', skipCsv: false, watch: true, keepCloud: false,
    proofOnly: false, pollSec: 25, concurrency: 4,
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
    else if (k === '--proof-only') args.proofOnly = true;
    else if (k === '--poll-sec') args.pollSec = Math.max(5, Number(argv[++i]) || 25);
    else if (k === '--concurrency') args.concurrency = Math.max(1, Math.min(8, Number(argv[++i]) || 4));
  }
  return args;
}

export async function pullBatch(opts) {
  const {
    batch, runId, repo = DEFAULT_REPO, mode = 'full',
    skipCsv = false, watch = true, keepCloud = false,
    proofOnly = false, pollSec = 25, concurrency = 4,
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

  const targetPrefix = `batch-${batch}-`;
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'asf2-pull-'));
  const processedIds = new Set();
  const pulledMp4s = [];
  const pulledProofs = [];
  const deletedArtifactIds = [];

  async function processAvailableArtifacts() {
    const matching = await listMatchingArtifacts(repo, runId, targetPrefix);
    for (const art of matching) {
      if (processedIds.has(art.id)) continue;
      const dest = classifyArtifactDest(art.name, outDir, proofDir);
      if (proofOnly && dest === outDir) continue;
      const dlDir = path.join(tmpDir, `${art.name}_${art.id}`);
      const zipPath = path.join(tmpDir, `${art.id}.zip`);
      fs.mkdirSync(dlDir, { recursive: true });
      console.log(`[PULL] Downloading ${art.name} (${(art.size_in_bytes / 1048576).toFixed(2)} MB, ${concurrency}x Range)...`);
      await downloadArtifactZipResumable({
        repo, runId, artifact: art, zipOutPath: zipPath, concurrency,
      });
      extractZipFile(zipPath, dlDir);
      fs.rmSync(zipPath, { force: true });

      const encFiles = fs.readdirSync(dlDir).filter((f) => f.endsWith('.enc'));
      if (encFiles.length === 0) {
        throw new Error(`Downloaded artifact "${art.name}" contains 0 encrypted .enc files — refusing to delete cloud artifact`);
      }
      const isMp4Bundle = dest === outDir;
      fs.mkdirSync(dest, { recursive: true });
      for (const ef of encFiles) {
        const unpacked = await decryptAndUnpackDir(path.join(dlDir, ef), dest, passphrase);
        if (isMp4Bundle) pulledMp4s.push(...unpacked.map((f) => path.join(dest, f)));
        else pulledProofs.push(...unpacked.map((f) => path.join(dest, f)));
      }
      processedIds.add(art.id);

      if (!keepCloud) {
        await execGhWithRetry(['api', '-X', 'DELETE', `repos/${repo}/actions/artifacts/${art.id}`]);
        deletedArtifactIds.push(art.id);
      }
    }
  }

  try {
    if (mode !== 'proof') fs.mkdirSync(outDir, { recursive: true });
    fs.mkdirSync(proofDir, { recursive: true });

    if (watch) {
      console.log(`[PULL] Resilient streaming watch on run ${runId} (${repo}, poll ${pollSec}s)...`);
      while (true) {
        const viewRaw = await execGhWithRetry([
          'run', 'view', String(runId), '--repo', repo, '--json', 'status,conclusion',
        ]);
        const state = JSON.parse(viewRaw);
        // Stream completed Wave-1 artifacts immediately while Wave-2 Blender renders!
        await processAvailableArtifacts();
        if (state.status === 'completed') {
          if (state.conclusion !== 'success') {
            throw new Error(`GitHub Actions run ${runId} finished with conclusion="${state.conclusion}"`);
          }
          break;
        }
        await sleep(pollSec * 1000);
      }
    }

    // Final sweep once run completes (or immediately when --no-watch)
    await processAvailableArtifacts();

    if (processedIds.size === 0) {
      throw new Error(`No encrypted artifacts starting with "${targetPrefix}" found in run ${runId}`);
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
