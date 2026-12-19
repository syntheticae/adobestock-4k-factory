import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { exportNonAiMetadata, STUDIO_DIR } from './render-batch.js';

const meta = exportNonAiMetadata();
const tsvPath = meta.sheetTsvPath;
if (!fs.existsSync(tsvPath)) {
  console.error('TSV not generated:', tsvPath);
  process.exit(1);
}

execFileSync('powershell.exe', [
  '-NoProfile',
  '-Command',
  `Get-Content -Raw -Encoding UTF8 '${tsvPath.replace(/'/g, "''")}' | Set-Clipboard`,
]);
console.log(`Copied 10 Non-AI 4K rows to Windows Clipboard from ${tsvPath}`);
console.log('In Google Sheets: open tab "Non-AI", click cell A2, and press Ctrl+V.');
