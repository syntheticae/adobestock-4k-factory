import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const MAX_PUBLIC_FILE_BYTES = 5 * 1024 * 1024; // 5 MB hard cap per tracked file

const FORBIDDEN_PATTERNS = [
  /(^|\/)\.env(\.|$)/i,
  /\.(mp4|mov|mkv|avi|csv|tsv|blend|blend1|enc|zip|pem|key|p12)$/i,
  /(^|\/)node_modules(\/|$)/i,
  /(^|\/)__pycache__(\/|$)/i,
];

const SECRET_REGEXES = [
  { name: 'Google API key', re: /\bAIza[0-9A-Za-z_-]{20,}\b/ },
  { name: 'Gemini AQ key', re: /\bAQ\.[0-9A-Za-z_-]{20,}\b/ },
  { name: 'GitHub token', re: /\bgh[opsu]_[0-9A-Za-z]{20,}\b/ },
  { name: 'Private key block', re: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/ },
  { name: 'Inline artifact passphrase', re: /ARTIFACT_PASSPHRASE\s*=\s*['"]?[0-9a-fA-F]{16,}/ },
];

const TEXT_EXTENSIONS = new Set(['.js', '.mjs', '.cjs', '.py', '.json', '.yml', '.yaml', '.md', '.txt', '.glsl', '.sh']);

function getRepoFiles(repoDir) {
  const runGit = (args) => {
    try {
      const out = execFileSync('git', args, { cwd: repoDir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
      return out.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
    } catch {
      return [];
    }
  };
  const files = new Set([
    ...runGit(['ls-files']),
    ...runGit(['diff', '--cached', '--name-only', '--diff-filter=ACMR']),
  ]);
  return [...files].sort();
}

export function checkPublicRepoSafety(repoDir = process.cwd()) {
  const absRoot = path.resolve(repoDir);
  const files = getRepoFiles(absRoot);
  const violations = [];
  let totalBytes = 0;

  for (const rel of files) {
    const norm = rel.replace(/\\/g, '/');
    for (const pat of FORBIDDEN_PATTERNS) {
      if (pat.test(norm)) {
        violations.push(`Forbidden path/extension in public repo: ${norm}`);
        break;
      }
    }

    const fullPath = path.join(absRoot, rel);
    if (!fs.existsSync(fullPath)) continue;
    const stat = fs.statSync(fullPath);
    if (!stat.isFile()) continue;
    totalBytes += stat.size;

    if (stat.size > MAX_PUBLIC_FILE_BYTES) {
      violations.push(`File exceeds 5 MB public repo size limit (${(stat.size / 1048576).toFixed(2)} MB): ${norm}`);
    }

    const ext = path.extname(norm).toLowerCase();
    if (TEXT_EXTENSIONS.has(ext) && stat.size <= MAX_PUBLIC_FILE_BYTES) {
      const content = fs.readFileSync(fullPath, 'utf8');
      for (const { name, re } of SECRET_REGEXES) {
        if (re.test(content)) {
          violations.push(`Potential secret/token (${name}) detected in: ${norm}`);
        }
      }
    }
  }

  return {
    ok: violations.length === 0,
    violations,
    trackedCount: files.length,
    totalBytes,
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const target = process.argv[2] ? path.resolve(process.argv[2]) : path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const res = checkPublicRepoSafety(target);
  if (!res.ok) {
    console.error(`[PREFLIGHT_FAIL] ${res.violations.length} violation(s):`);
    for (const v of res.violations) console.error('  -', v);
    process.exit(1);
  }
  console.log(`[PREFLIGHT_OK] tracked=${res.trackedCount} totalMB=${(res.totalBytes / 1048576).toFixed(2)}`);
}
