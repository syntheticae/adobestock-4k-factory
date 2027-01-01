import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const VALID_ENGINES = new Set(['canvas2d', 'webgl2', 'three3d', 'blender-cycles']);
const SAFE_ID_RE = /^[A-Za-z0-9_-]+$/;
const ENGINE_ENTRY_PREFIX = {
  canvas2d: 'vector/',
  webgl2: 'vector/',
  three3d: 'three/',
  'blender-cycles': 'blender/',
};

export function loadAndValidateManifest(manifestPath) {
  const raw = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const errors = [];

  if (!raw || typeof raw !== 'object') errors.push('Manifest root must be a JSON object');
  if (!raw.batchId || typeof raw.batchId !== 'string' || !SAFE_ID_RE.test(raw.batchId)) {
    errors.push(`Invalid batchId "${raw?.batchId}" (must match ${SAFE_ID_RE})`);
  }
  if (!Array.isArray(raw.jobs) || raw.jobs.length === 0) errors.push('Manifest jobs must be a non-empty array');

  const seenIds = new Set();
  const seenOutputs = new Set();

  for (const [idx, job] of (raw.jobs || []).entries()) {
    const label = `job[${idx}](${job?.id || 'unnamed'})`;
    if (!job.id || typeof job.id !== 'string' || !SAFE_ID_RE.test(job.id)) {
      errors.push(`${label}: invalid id "${job?.id}" (must match ${SAFE_ID_RE})`);
    } else if (seenIds.has(job.id)) {
      errors.push(`${label}: duplicate job id "${job.id}"`);
    } else {
      seenIds.add(job.id);
    }

    if (!VALID_ENGINES.has(job.engine)) errors.push(`${label}: invalid engine "${job.engine}"`);

    const normEntry = String(job.entry || '').replace(/\\/g, '/');
    const reqPrefix = ENGINE_ENTRY_PREFIX[job.engine];
    if (!normEntry || normEntry.includes('..') || normEntry.startsWith('/') || (reqPrefix && !normEntry.startsWith(reqPrefix))) {
      errors.push(`${label}: invalid entry "${job.entry}" (must be relative under ${reqPrefix || 'engine dir'} without ..)`);
    }

    const outName = String(job.outputFilename || '');
    if (!outName || !outName.toLowerCase().endsWith('.mp4') || /[\\/]|\.\.|\0/.test(outName)) {
      errors.push(`${label}: outputFilename "${outName}" must be a safe basename ending with .mp4`);
    } else if (/^n\d+_\d+_/i.test(outName) || /^[a-z0-9]+_[a-z0-9_]+\.mp4$/i.test(outName)) {
      errors.push(`${label}: outputFilename "${outName}" must be a clean Title filename ("<Title>.mp4"), never an internal snake_case slug`);
    } else if (seenOutputs.has(outName.toLowerCase())) {
      errors.push(`${label}: duplicate outputFilename "${outName}"`);
    } else {
      seenOutputs.add(outName.toLowerCase());
    }

    if (!Number.isInteger(job.width) || job.width < 320 || job.width % 2 !== 0) errors.push(`${label}: invalid even width`);
    if (!Number.isInteger(job.height) || job.height < 320 || job.height % 2 !== 0) errors.push(`${label}: invalid even height`);
    if (!Number.isInteger(job.fps) || job.fps < 12) errors.push(`${label}: invalid fps`);
    const minFrames = Math.ceil((Number.isInteger(job.fps) && job.fps >= 12 ? job.fps : 24) * 7.0);
    if (!Number.isInteger(job.frames) || job.frames < minFrames) {
      errors.push(`${label}: frames must be >= ${minFrames} (min 7.0s @ ${job.fps || 24}fps)`);
    }
    const defaultShards = job.engine === 'webgl2' ? 10 : 1;
    const shards = job.shards ?? defaultShards;
    if (!Number.isInteger(shards) || shards < 1 || shards > job.frames) {
      errors.push(`${label}: invalid shards (${shards})`);
    }
    const wave = job.wave ?? (job.engine === 'blender-cycles' ? 2 : 1);
    if (wave !== 1 && wave !== 2) errors.push(`${label}: wave must be 1 or 2`);
    if (job.loop !== undefined && typeof job.loop !== 'boolean') {
      errors.push(`${label}: loop must be boolean when provided`);
    }
  }

  if (errors.length > 0) {
    throw new Error(`Invalid manifest (${manifestPath}): ${errors.join('; ')}`);
  }

  return {
    batchId: raw.batchId,
    jobs: raw.jobs.map((j) => ({
      ...j,
      loop: j.loop !== false,
      shards: j.shards ?? (j.engine === 'webgl2' ? 10 : 1),
      wave: j.wave ?? (j.engine === 'blender-cycles' ? 2 : 1),
    })),
  };
}

function partitionRange(startBase, totalFrames, shards) {
  const ranges = [];
  const baseCount = Math.floor(totalFrames / shards);
  const remainder = totalFrames % shards;
  let cursor = startBase;
  for (let i = 0; i < shards; i++) {
    const count = baseCount + (i < remainder ? 1 : 0);
    const startFrame = cursor;
    const endFrame = cursor + count - 1;
    ranges.push({ shardIndex: i, shardCount: shards, startFrame, endFrame });
    cursor = endFrame + 1;
  }
  return ranges;
}

export function expandMatrixJobs(manifest, { mode = 'full', waveFilter = 'all', jobFilter = '' } = {}) {
  const filterSet = jobFilter
    ? new Set(String(jobFilter).split(',').map((s) => s.trim()).filter(Boolean))
    : null;

  const selectedJobs = manifest.jobs.filter((job) => {
    if (filterSet && !filterSet.has(job.id)) return false;
    if (waveFilter === 'wave1' && job.wave !== 1) return false;
    if (waveFilter === 'wave2' && job.wave !== 2) return false;
    return true;
  });

  const webShards = [];
  const blenderShards = [];
  const videos = [];

  for (const job of selectedJobs) {
    const isBlender = job.engine === 'blender-cycles';
    const isWebgl2 = job.engine === 'webgl2';
    if (mode === 'proof') {
      if (isBlender) {
        const mid = Math.max(1, Math.round(job.frames / 2));
        blenderShards.push({
          batchId: manifest.batchId,
          jobId: job.id,
          engine: job.engine,
          entry: job.entry,
          outputFilename: job.outputFilename,
          width: job.width,
          height: job.height,
          fps: job.fps,
          totalFrames: job.frames,
          wave: job.wave,
          mode: 'proof',
          shardIndex: 0,
          shardCount: 1,
          startFrame: mid,
          endFrame: mid,
          includeFirstCheck: false,
          includeLoopCheck: false,
          blenderParams: job.blenderParams || {},
        });
      } else if (isWebgl2) {
        const mid = Math.max(0, Math.round(job.frames / 2));
        webShards.push({
          batchId: manifest.batchId,
          jobId: job.id,
          engine: job.engine,
          entry: job.entry,
          outputFilename: job.outputFilename,
          width: job.width,
          height: job.height,
          fps: job.fps,
          totalFrames: job.frames,
          wave: job.wave,
          mode: 'proof',
          shardIndex: 0,
          shardCount: 1,
          startFrame: mid,
          endFrame: mid,
          includeFirstCheck: false,
          includeLoopCheck: false,
          config: job.config || {},
        });
      }
      continue;
    }

    videos.push({
      batchId: manifest.batchId,
      jobId: job.id,
      engine: job.engine,
      outputFilename: job.outputFilename,
      width: job.width,
      height: job.height,
      fps: job.fps,
      totalFrames: job.frames,
      shards: job.shards,
      wave: job.wave,
    });

    const isLoop = job.loop !== false;
    const ranges = partitionRange(isBlender ? 1 : 0, job.frames, job.shards);
    for (const r of ranges) {
      const entry = {
        batchId: manifest.batchId,
        jobId: job.id,
        engine: job.engine,
        entry: job.entry,
        outputFilename: job.outputFilename,
        width: job.width,
        height: job.height,
        fps: job.fps,
        totalFrames: job.frames,
        wave: job.wave,
        mode: 'full',
        loop: isLoop,
        shardIndex: r.shardIndex,
        shardCount: r.shardCount,
        startFrame: r.startFrame,
        endFrame: r.endFrame,
        includeFirstCheck: isLoop && r.shardIndex === 0,
        includeLoopCheck: isLoop && r.shardIndex === r.shardCount - 1,
        config: job.config || {},
        blenderParams: job.blenderParams || {},
      };
      if (isBlender) blenderShards.push(entry);
      else webShards.push(entry);
    }
  }

  return { batchId: manifest.batchId, mode, webShards, blenderShards, videos };
}

/**
 * Allocates `totalShards` (default 20 = GitHub Actions Free concurrency cap) proportionally
 * across Wave-2 Blender Heroes using measured proof `elapsedSec` so all shards finish in 1 wave.
 */
export function computeWeightedShards(benchSecondsById, totalShards = 20, minShardsPerJob = 4) {
  const entries = Object.entries(benchSecondsById || {});
  if (entries.length === 0) return {};
  if (entries.length === 1) return { [entries[0][0]]: totalShards };
  const floor = Math.min(minShardsPerJob, Math.floor(totalShards / entries.length));
  const weights = entries.map(([id, sec]) => ({ id, w: Math.max(1, Number(sec) || 1) }));
  const sumW = weights.reduce((a, b) => a + b.w, 0);

  // Exact proportional allocation across full totalShards, then enforce floor & exact sum
  const alloc = {};
  const fracs = weights.map((x) => {
    const exact = (totalShards * x.w) / sumW;
    const base = Math.max(floor, Math.floor(exact));
    alloc[x.id] = base;
    return { id: x.id, frac: exact - Math.floor(exact), w: x.w, exact };
  });

  let diff = totalShards - Object.values(alloc).reduce((a, b) => a + b, 0);
  if (diff > 0) {
    fracs.sort((a, b) => b.frac - a.frac || b.w - a.w);
    for (let i = 0; i < diff; i++) alloc[fracs[i % fracs.length].id] += 1;
  } else if (diff < 0) {
    // Reclaim excess from jobs above floor with largest over-allocation relative to exact
    for (let i = 0; i < -diff; i++) {
      const candidates = fracs
        .filter((x) => alloc[x.id] > floor)
        .sort((a, b) => (alloc[b.id] - b.exact) - (alloc[a.id] - a.exact));
      if (candidates.length === 0) break;
      alloc[candidates[0].id] -= 1;
    }
  }
  return alloc;
}

function parseCli(argv) {
  const args = { manifest: '', mode: 'full', wave: 'all', jobFilter: '', weightShards: '', totalShards: 20, minShards: 4 };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    if (k === '--manifest') args.manifest = argv[++i];
    else if (k === '--mode') args.mode = argv[++i];
    else if (k === '--wave') args.wave = argv[++i];
    else if (k === '--job-filter') args.jobFilter = argv[++i];
    else if (k === '--weight-shards') args.weightShards = argv[++i];
    else if (k === '--total-shards') args.totalShards = Number(argv[++i]);
    else if (k === '--min-shards') args.minShards = Number(argv[++i]);
  }
  return args;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = parseCli(process.argv.slice(2));
  if (args.weightShards) {
    const weights = {};
    for (const pair of args.weightShards.split(',').map((s) => s.trim()).filter(Boolean)) {
      const [id, sec] = pair.split(':');
      if (id && Number.isFinite(Number(sec))) weights[id.trim()] = Number(sec);
    }
    console.log(JSON.stringify(computeWeightedShards(weights, args.totalShards, args.minShards), null, 2));
    process.exit(0);
  }
  if (!args.manifest) {
    console.error('Usage: node batch-manifest.js --manifest <path> [--mode full|proof] [--wave all|wave1|wave2] [--job-filter id1,id2] | --weight-shards "id1:2.4,id2:3.5" [--total-shards 20]');
    process.exit(1);
  }
  const m = loadAndValidateManifest(path.resolve(args.manifest));
  const expanded = expandMatrixJobs(m, { mode: args.mode, waveFilter: args.wave, jobFilter: args.jobFilter });
  console.log(JSON.stringify(expanded));
}
