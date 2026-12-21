import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_SKYLIGHT,
  GLSL_METAL_IBL,
  GLSL_MICRO_CRAFT,
} from '../vector/lib/pbr-kit.glsl.js';
import { lintGlslSource } from '../src/forensic-gate.js';
import { computeWeightedShards } from '../src/batch-manifest.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_ROOT = path.resolve(__dirname, '..');

test('pbr-kit composeFragmentShader produces valid GLSL 300 es passing static linter', () => {
  const glsl = composeFragmentShader(
    [GLSL_COMMON, GLSL_SKYLIGHT, GLSL_METAL_IBL, GLSL_MICRO_CRAFT],
    `void main() {
      vec2 px = gl_FragCoord.xy;
      if (uFlipY > 0.5) px.y = uRes.y - px.y;
      vec2 uv = (px - 0.5 * uRes) / uRes.y;
      vec3 L = normalize(vec3(-0.55, 0.35, 0.75));
      float lc;
      float sun = evalPureSunShaft(uv, 0.02, L, 1.18, uPhase, lc);
      vec3 col = sampleChampagneGoldEnv(normalize(vec3(uv, 1.0)), sun, 0.5);
      fragColor = vec4(applyFilmicDither(col, px, 1.1), 1.0);
    }`,
  );
  const res = lintGlslSource(glsl);
  assert.equal(res.ok, true, `Unexpected lint errors: ${res.errors.join('; ')}`);
  assert.equal(res.warnings.length, 0);
});

test('forensic-gate static linter catches non-integer uPhase, missing uFlipY, and LLVM spill', () => {
  const badGlsl = `#version 300 es
  precision highp float;
  uniform float uPhase;
  vec3 shadeWall(vec2 uv) { return vec3(sin(uPhase * 0.5)); }
  void main() {
    vec3 a = shadeWall(vec2(0.0));
    vec3 b = shadeWall(vec2(0.1));
    vec3 c = shadeWall(vec2(0.2));
  }`;
  const res = lintGlslSource(badGlsl);
  assert.equal(res.ok, false);
  assert.ok(res.errors.some((e) => e.includes('uFlipY')));
  assert.ok(res.errors.some((e) => e.includes('Non-integer phase multiplier')));
  assert.ok(res.warnings.some((w) => w.includes('LLVM spill risk')));
});

test('batch-manifest CLI --weight-shards allocates 20 runners proportionally', () => {
  const out = execFileSync(
    'node',
    [path.join(STUDIO_ROOT, 'src', 'batch-manifest.js'), '--weight-shards', 'fast_job:2.0,heavy_job:4.0', '--total-shards', '20'],
    { encoding: 'utf8' },
  );
  const alloc = JSON.parse(out);
  assert.equal(alloc.fast_job + alloc.heavy_job, 20);
  assert.ok(alloc.heavy_job > alloc.fast_job);
  assert.deepEqual(alloc, computeWeightedShards({ fast_job: 2.0, heavy_job: 4.0 }, 20, 4));
});
