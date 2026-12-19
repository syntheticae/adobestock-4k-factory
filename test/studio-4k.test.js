import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { validateMetadataRow, ADOBE_CATEGORIES } from '../../tools/src/category-map.js';
import { tokenizeTitle, jaccardSimilarity, loadExistingTitles } from '../../tools/src/prompt-audit.js';
import { loadCatalog, renderBatch, exportNonAiMetadata } from '../src/render-batch.js';

test('all 10 Non-AI 4K catalog items have valid 43 unique non-AI keywords, <=70 char title, and zero duplicates vs Firefly', () => {
  const catalog = loadCatalog();
  assert.equal(catalog.length, 10);

  const fireflyBackup = path.resolve('..', 'tools', 'data', 'sheet_backup_2026-12-18.csv');
  const existingTitles = loadExistingTitles(fireflyBackup).map((t) => ({ t, tok: tokenizeTitle(t) }));

  const seenNew = [];
  for (const item of catalog) {
    assert.ok(ADOBE_CATEGORIES[item.category], `Invalid category for #${item.No}`);
    const check = validateMetadataRow(item, 43);
    assert.equal(check.ok, true, `#${item.No} metadata errors: ${check.errors.join('; ')}`);
    assert.doesNotMatch(
      `${item.Title} ${item.Metadata}`,
      /\b(ai generated|generative ai|firefly|midjourney)\b/i,
      `#${item.No} must not contain AI tags`,
    );

    const tok = tokenizeTitle(item.Title);
    for (const ex of existingTitles) {
      const sim = jaccardSimilarity(tok, ex.tok);
      assert.ok(sim < 0.65, `#${item.No} too similar (${sim}) to existing Firefly "${ex.t}"`);
    }
    for (const prev of seenNew) {
      const sim = jaccardSimilarity(tok, prev.tok);
      assert.ok(sim < 0.65, `#${item.No} too similar (${sim}) to #${prev.no}`);
    }
    seenNew.push({ no: item.No, tok });
  }
});

test('WebGL2 preview render + 4K QC loop seam check + Non-AI CSV export pass end-to-end', async () => {
  const tmpExport = fs.mkdtempSync(path.join(os.tmpdir(), 'nonai-test-'));
  try {
    const { results, meta } = await renderBatch({
      ids: [1],
      preview: true,
      exportDir: tmpExport,
    });
    assert.equal(results.length, 1);
    assert.equal(results[0].qc.pass, true, results[0].qc.errors.join('; '));
    assert.ok(results[0].qc.loop.ssim >= 0.90, `Loop seam SSIM too low: ${results[0].qc.loop.ssim}`);
    assert.equal(meta.exportedCount, 1);
    assert.ok(fs.existsSync(meta.csvPath));
    assert.ok(fs.existsSync(meta.sheetTsvPath));
  } finally {
    fs.rmSync(tmpExport, { recursive: true, force: true });
  }
});
