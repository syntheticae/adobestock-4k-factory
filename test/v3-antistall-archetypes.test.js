import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { lintGlslSource, auditBenchSpeed, quadrantPairLumaDiff, boxDownscaleRgb } from '../src/forensic-gate.js';
import { validateGlslWithGlslang, resolveGlslangBin } from '../src/glsl-validator.js';
import { composeOpticsFragmentShader } from '../vector/lib/optics-kit.glsl.js';
import { runWebgl2Shard } from '../vector/render-webgl2-shard.js';

const ROOT = path.resolve(import.meta.dirname, '..');

test('V3 lintGlslSource rejects full-frame 44-step gyroid SDF raymarcher', () => {
  const badShader = `#version 300 es
precision highp float;
uniform vec2 uRes; uniform float uPhase; uniform float uFlipY;
out vec4 fragColor;
float gyVal(vec3 p) { return sin(p.x)*cos(p.y) + sin(p.y)*cos(p.z) + sin(p.z)*cos(p.x); }
float sdWBC(vec3 p) { return length(p) - 0.8 + 0.1 * gyVal(p * 6.0); }
void main() {
  float t = 0.0;
  for (int i = 0; i < 44; i++) {
    float d = sdWBC(vec3(0.0, 0.0, t));
    t += max(d, 0.001);
  }
  fragColor = vec4(vec3(sin(uPhase) * 0.5 + 0.5), 1.0);
}`;
  const res = lintGlslSource(badShader);
  assert.equal(res.ok, false);
  assert.match(res.errors.join(' '), /gyroid raymarching/i);
});

test('V3 lintGlslSource rejects disallowed multi-pass sampler2D', () => {
  const badPass = `#version 300 es
precision highp float;
uniform vec2 uRes; uniform float uPhase; uniform float uFlipY;
uniform sampler2D uPrevPass;
out vec4 fragColor;
void main() { fragColor = texture(uPrevPass, gl_FragCoord.xy / uRes); }`;
  const res = lintGlslSource(badPass);
  assert.equal(res.ok, false);
  assert.match(res.errors.join(' '), /sampler2D/i);
});

test('V3 lintGlslSource passes real n19_01 and n19_02 winner scenes cleanly', async () => {
  const n19_01 = await import('../vector/scene_n19_01_biotech_lipid_nanoparticle_spheres_fluid_4k.js');
  const n19_02 = await import('../vector/scene_n19_02_biotech_glowing_dna_double_helix_vertical_4k.js');
  const r1 = lintGlslSource(n19_01.FRAGMENT_SHADER);
  const r2 = lintGlslSource(n19_02.FRAGMENT_SHADER);
  assert.equal(r1.ok, true, `n19_01 failed: ${r1.errors.join('; ')}`);
  assert.equal(r2.ok, true, `n19_02 failed: ${r2.errors.join('; ')}`);
});

test('V3 lintGlslSource warns on even-only uPhase harmonics (T/2 repeat risk)', () => {
  const evenShader = `#version 300 es
precision highp float;
uniform vec2 uRes; uniform float uPhase; uniform float uFlipY;
out vec4 fragColor;
void main() {
  float w = 0.5 + 0.5 * sin(uPhase * 2.0);
  fragColor = vec4(vec3(w), 1.0);
}`;
  const res = lintGlslSource(evenShader);
  assert.equal(res.ok, true);
  assert.ok(res.warnings.some((w) => /T\/2/i.test(w)));
});

test('V3 auditBenchSpeed enforces 7.5s/f hard cap and skips draft-scale proofs', () => {
  assert.equal(auditBenchSpeed({ secPerFrameEst: 11.2, draftScale: 1 }).ok, false);
  const warn = auditBenchSpeed({ secPerFrameEst: 5.8, draftScale: 1 });
  assert.equal(warn.ok, true);
  assert.equal(warn.warnings.length, 1);
  assert.equal(auditBenchSpeed({ secPerFrameEst: 3.4, draftScale: 1 }).ok, true);
  assert.equal(auditBenchSpeed({ secPerFrameEst: 12.0, draftScale: 0.25 }).skipped, true);
});

test('V3 optics-kit.glsl.js compiles cleanly via glslangValidator', (t) => {
  if (!resolveGlslangBin()) {
    t.skip('glslangValidator not installed on this host');
    return;
  }
  const src = composeOpticsFragmentShader([], `
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec3 p = vec3(uv * 3.0, sin(uPhase));
  float g = gyroid3(p);
  vec3 gr = gyroid3Grad(p);
  vec3 N = normalize(vec3(gr.xy * 0.2, 1.0));
  vec3 V = vec3(0.0, 0.0, 1.0);
  float arc = evalGrazingDomeArc(reflect(-V, N), N, V, vec3(0.6, 0.7, 0.4));
  vec3 bl = evalBeerLambert(0.4 + g * 0.1, vec3(0.3, 0.6, 1.1));
  float glow = evalFilamentGlow(sdSegGlow2D(uv, vec2(0.1, 0.2), vec2(0.9, 0.8)), 0.004, 0.02);
  vec3 col = blendHorizonC1(bl * 0.4 + vec3(arc * 0.3 + glow * 0.2), vec3(0.02, 0.04, 0.08), uv.y);
  fragColor = vec4(applyFilmicDither(col, gl_FragCoord.xy, 1.0), 1.0);
}`);
  const lint = lintGlslSource(src);
  assert.equal(lint.ok, true, lint.errors.join('; '));
  const check = validateGlslWithGlslang(src);
  assert.equal(check.ok, true, check.errors.join('; '));
});

test('V12 vector/archetypes/index.json has valid schema, V12 seeds, existing donor files, and cooldown policy', () => {
  const idxPath = path.join(ROOT, 'vector', 'archetypes', 'index.json');
  const data = JSON.parse(fs.readFileSync(idxPath, 'utf8'));
  assert.ok(data.schemaVersion >= 7, `expected schemaVersion >= 7, got ${data.schemaVersion}`);
  assert.equal(data.antiSimilarityPolicy.minAxesChanged, 4);
  assert.equal(data.antiSimilarityPolicy.totalAxes, 6);
  assert.equal(data.archetypes.length >= 70, true, `expected >= 70 archetypes, got ${data.archetypes.length}`);
  assert.equal(data.cooldownPolicy?.frozenArchetypes?.arch_highkey_corporate?.untilBatch, 'NonAI_099');
  assert.equal(data.cooldownPolicy?.frozenArchetypes?.arch_geodesic_globe_white?.untilBatch, 'NonAI_099');
  assert.equal(data.cooldownPolicy?.frozenArchetypes?.arch_orbital_sphere?.untilBatch, 'NonAI_099');
  const ids = new Set(data.archetypes.map((a) => a.id));
  for (const v12Id of [
    'arch_comic_popart_burst',
    'arch_ecommerce_flash_sale_kinetic',
    'arch_ecommerce_price_tag_drop_3d',
    'arch_macro_ui_button_click',
    'arch_macro_social_counter_dof',
    'arch_macro_notification_toast_dof',
    'arch_macro_search_bar_typing_dof',
    'arch_ramadhan_lantern_editorial',
    'arch_ramadhan_crescent_calligraphy_frame',
    'arch_seasonal_year_kinetic_2027',
  ]) {
    assert.ok(ids.has(v12Id), `Missing V12 archetype: ${v12Id}`);
  }
  for (const arch of data.archetypes) {
    assert.ok(arch.seedRequired || (Array.isArray(arch.donors) && arch.donors.length >= 1), `${arch.id} missing donors (and not seedRequired)`);
    for (const d of arch.donors || []) {
      const p = typeof d === 'string' ? d : d.path;
      const resolved = p.includes('/') ? path.join(ROOT, p) : path.join(ROOT, 'vector', p);
      assert.ok(fs.existsSync(resolved), `Missing donor file: ${p}`);
    }
  }
});

test('V3 fast draft-scale 0.25 renders 540x960 proof for 9:16 scene quickly', async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'v3-draft-'));
  try {
    const outPng = path.join(tmpDir, 'draft_still.png');
    const benchJson = path.join(tmpDir, 'draft_bench.json');
    const res = await runWebgl2Shard({
      scene: path.join(ROOT, 'vector', 'scene_n16_02_blush_rose_quartz_silk_v4k.js'),
      out: outPng,
      proofOnly: true,
      still: 120,
      draftScale: 0.25,
      benchOut: benchJson,
    });
    assert.equal(res.bench.draftScale, 0.25);
    assert.equal(res.bench.width, 540);
    assert.equal(res.bench.height, 960);
    const probe = JSON.parse(execFileSync('ffprobe', [
      '-v', 'error', '-select_streams', 'v:0',
      '-show_entries', 'stream=width,height', '-of', 'json', outPng,
    ], { encoding: 'utf8' }));
    assert.equal(probe.streams[0].width, 540);
    assert.equal(probe.streams[0].height, 960);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('V6 lintGlslSource warns on >=4x custom eval* inline spill but ignores kit primitives', () => {
  const customSpill = `#version 300 es
precision highp float;
uniform vec2 uRes; uniform float uPhase; uniform float uFlipY;
out vec4 fragColor;
float evalHeavyBezel(vec2 p) { return p.x + p.y; }
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float v = evalHeavyBezel(uv) + evalHeavyBezel(uv * 2.0) + evalHeavyBezel(uv * 3.0) + evalHeavyBezel(uv * 4.0);
  fragColor = vec4(vec3(v), 1.0);
}`;
  const resBad = lintGlslSource(customSpill);
  assert.ok(resBad.warnings.some((w) => /evalHeavyBezel/.test(w)));

  const safePrims = `#version 300 es
precision highp float;
uniform vec2 uRes; uniform float uPhase; uniform float uFlipY;
out vec4 fragColor;
float evalSpecularGlideBand(vec2 uv, vec2 d, float c, float w, float p) { return 0.5; }
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float v = evalSpecularGlideBand(uv, vec2(1,0), 1.0, 0.1, uPhase)
          + evalSpecularGlideBand(uv, vec2(0,1), 1.0, 0.1, uPhase)
          + evalSpecularGlideBand(uv, vec2(1,1), 1.0, 0.1, uPhase)
          + evalSpecularGlideBand(uv, vec2(1,-1), 1.0, 0.1, uPhase);
  fragColor = vec4(vec3(v), 1.0);
}`;
  const resSafe = lintGlslSource(safePrims);
  assert.equal(resSafe.warnings.some((w) => /evalSpecularGlideBand/.test(w)), false);
});

test('V6 quadrantPairLumaDiff catches T/2 repeat and boxDownscaleRgb halves dims cleanly', () => {
  const w = 160, h = 160;
  const buf = Buffer.alloc(w * h * 3);
  const paintQuad = (q, val) => {
    const ox = (q % 2) * (w / 2), oy = Math.floor(q / 2) * (h / 2);
    for (let y = 0; y < h / 2; y++) {
      for (let x = 0; x < w / 2; x++) {
        const i = ((oy + y) * w + (ox + x)) * 3;
        buf[i] = val; buf[i + 1] = val; buf[i + 2] = val;
      }
    }
  };
  paintQuad(0, 40); paintQuad(2, 40); // identical T/2
  paintQuad(1, 30); paintQuad(3, 180); // distinct
  assert.equal(quadrantPairLumaDiff({ width: w, height: h, buf }, 0, 2).mean, 0);
  assert.ok(quadrantPairLumaDiff({ width: w, height: h, buf }, 1, 3).mean > 100);
  const half = boxDownscaleRgb({ width: w, height: h, buf }, 2);
  assert.equal(half.width, 80);
  assert.equal(half.height, 80);
});
