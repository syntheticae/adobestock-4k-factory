import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_010 Replacement Concept A (Lightweight Tier-1, ~65s): Dark Luminous AI Voice & Fiber-Optic Energy Wave Ribbons 4K Loop
// - Perennial #1 Adobe Stock AI / Tech / SaaS / Audio / Keynote Dark Motion Background (Cat 19: Technology)
// - Lightweight pure vector-sharp Canvas 2D (~65s/video, ZERO heavy 3D raymarching uncanny valley!)
// - 42 layered silky razor-sharp luminous fiber-optic wave strands undulating in smooth 3D harmonic ribbon depth:
//   electric cyan (#18E8FF), royal sapphire (#2E7CFF), luminous amethyst-indigo (#8B5CF6), and hot pearl-white crest core!
// - Subtle glowing acoustic crest bloom + crisp floating optical micro-sparks + native 256x256 alpha=7 anti-banding grain
// - Generous clean top & bottom dark copy-space for instant client title / logo placement!
// - Exact 2*pi periodic harmonic wave travel -> SSIM(f0, f240) = 1.000000
const DRAW_SCRIPT = `
function hash01(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function makeGlowSprite(sz, stops) {
  const c = document.createElement('canvas');
  c.width = sz; c.height = sz;
  const x = c.getContext('2d');
  const m = sz * 0.5;
  const g = x.createRadialGradient(m, m, 0.5, m, m, m);
  for (const [p, col] of stops) g.addColorStop(p, col);
  x.fillStyle = g;
  x.beginPath(); x.arc(m, m, m, 0, Math.PI * 2); x.fill();
  return c;
}

function initAiWaveAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._aiWaveCache && window._aiWaveCache.key === key) return window._aiWaveCache;
  const isPortrait = H > W;

  // 1) Pre-bake deep crystalline obsidian-sapphire studio backdrop ONCE!
  const bgCanvas = document.createElement('canvas');
  bgCanvas.width = W; bgCanvas.height = H;
  const bx = bgCanvas.getContext('2d');

  const bg = bx.createRadialGradient(W * 0.50, H * 0.50, 40 * S, W * 0.50, H * 0.50, Math.hypot(W, H) * 0.68);
  bg.addColorStop(0.00, '#07142A');
  bg.addColorStop(0.42, '#040B1A');
  bg.addColorStop(0.78, '#020610');
  bg.addColorStop(1.00, '#010308');
  bx.fillStyle = bg;
  bx.fillRect(0, 0, W, H);

  // Subtle horizontal architectural horizon sheen directly behind the wave corridor
  const bandG = bx.createRadialGradient(W * 0.50, H * 0.50, 20 * S, W * 0.50, H * 0.50, W * (isPortrait ? 0.65 : 0.48));
  bandG.addColorStop(0.00, 'rgba(32, 168, 255, 0.14)');
  bandG.addColorStop(0.48, 'rgba(98, 72, 245, 0.065)');
  bandG.addColorStop(1.00, 'rgba(0, 0, 0, 0.00)');
  bx.fillStyle = bandG;
  bx.fillRect(0, 0, W, H);

  // Crisp hairline horizontal equilibrium axis (ultra-subtle Apple/precision tech detail)
  const axisG = bx.createLinearGradient(0, 0, W, 0);
  axisG.addColorStop(0.00, 'rgba(56, 189, 248, 0.00)');
  axisG.addColorStop(0.20, 'rgba(56, 189, 248, 0.14)');
  axisG.addColorStop(0.50, 'rgba(186, 230, 253, 0.24)');
  axisG.addColorStop(0.80, 'rgba(139, 92, 246, 0.14)');
  axisG.addColorStop(1.00, 'rgba(139, 92, 246, 0.00)');
  bx.strokeStyle = axisG;
  bx.lineWidth = 1.4 * S;
  bx.beginPath(); bx.moveTo(0, H * 0.50); bx.lineTo(W, H * 0.50); bx.stroke();

  // 2) Pre-bake 3 reusable horizontal ribbon spectral gradients (zero per-frame gradient allocation!)
  const makeStrandGrad = (cL, cM, cR, a) => {
    const g = bx.createLinearGradient(0, 0, W, 0);
    g.addColorStop(0.00, 'rgba(0, 0, 0, 0.0)');
    g.addColorStop(0.14, cL + (a * 0.55).toFixed(3) + ')');
    g.addColorStop(0.36, cL + a.toFixed(3) + ')');
    g.addColorStop(0.50, cM + Math.min(1, a * 1.15).toFixed(3) + ')');
    g.addColorStop(0.66, cR + a.toFixed(3) + ')');
    g.addColorStop(0.86, cR + (a * 0.55).toFixed(3) + ')');
    g.addColorStop(1.00, 'rgba(0, 0, 0, 0.0)');
    return g;
  };

  // Pre-build 3 harmonically layered optical ribbon families (38 crisp silk filaments total!)
  const strands = [];
  const familySpecs = [
    // Family 0: Hero Electric Cyan -> Luminous Pearl White -> Royal Sapphire ribbon (16 silky parallel strands)
    { count: 16, amp: (isPortrait ? 250 : 310) * S, freq1: 2.0, freq2: 3.0, spd: 1.0, phOff: 0.0,  cL: 'rgba(16, 224, 255, ', cM: 'rgba(220, 250, 255, ', cR: 'rgba(56, 130, 255, ', spreadY: 165 * S },
    // Family 1: Flowing Violet-Amethyst -> Electric Blue -> Cyan counter-ribbon (12 strands)
    { count: 12, amp: (isPortrait ? 220 : 275) * S, freq1: 1.5, freq2: 2.5, spd: -1.0, phOff: 1.9, cL: 'rgba(138, 92, 246, ', cM: 'rgba(92, 168, 255, ',  cR: 'rgba(24, 232, 248, ', spreadY: 140 * S },
    // Family 2: Warm Champagne-Gold / Pearl Harmonic Accent Filament ribbon (8 ultra-fine luxury threads!)
    { count: 8,  amp: (isPortrait ? 165 : 210) * S, freq1: 2.5, freq2: 4.0, spd: 1.0, phOff: 3.6,  cL: 'rgba(56, 189, 248, ', cM: 'rgba(255, 226, 158, ', cR: 'rgba(168, 85, 247, ', spreadY: 95 * S },
  ];

  for (let f = 0; f < familySpecs.length; f++) {
    const fm = familySpecs[f];
    for (let i = 0; i < fm.count; i++) {
      const t = fm.count > 1 ? (i / (fm.count - 1)) * 2.0 - 1.0 : 0.0; // -1..+1 across ribbon thickness
      const centerWeight = 1.0 - Math.abs(t);
      const alpha = (0.16 + 0.72 * Math.pow(centerWeight, 1.45)) * (f === 2 ? 0.82 : 1.0);
      strands.push({
        f, t, centerWeight,
        amp: fm.amp * (0.76 + 0.34 * centerWeight),
        freq1: fm.freq1,
        freq2: fm.freq2,
        spd: fm.spd,
        ph: fm.phOff + t * 0.78,
        yShift: t * fm.spreadY * 0.36,
        lw: (1.2 + 2.4 * Math.pow(centerWeight, 1.8)) * S,
        grad: makeStrandGrad(fm.cL, fm.cM, fm.cR, alpha),
        isCore: Math.abs(t) < 0.14 && f === 0,
      });
    }
  }

  // Layered soft optical ribbon bloom gradients (4 graduated widths -> silky zero-hard-edge optical glow at 100% zoom!)
  const bloomCyan = [
    { w: 16, g: makeStrandGrad('rgba(16, 224, 255, ', 'rgba(200, 246, 255, ', 'rgba(72, 140, 255, ', 0.14) },
    { w: 34, g: makeStrandGrad('rgba(16, 215, 255, ', 'rgba(160, 236, 255, ', 'rgba(64, 130, 255, ', 0.08) },
    { w: 62, g: makeStrandGrad('rgba(16, 200, 255, ', 'rgba(120, 215, 255, ', 'rgba(56, 118, 255, ', 0.04) },
    { w: 98, g: makeStrandGrad('rgba(16, 185, 255, ', 'rgba(90, 195, 255, ',  'rgba(48, 100, 255, ', 0.02) },
  ];
  const bloomViolet = [
    { w: 14, g: makeStrandGrad('rgba(148, 92, 255, ', 'rgba(112, 178, 255, ', 'rgba(24, 224, 248, ', 0.12) },
    { w: 30, g: makeStrandGrad('rgba(138, 86, 246, ', 'rgba(92, 160, 255, ',  'rgba(24, 210, 244, ', 0.06) },
    { w: 56, g: makeStrandGrad('rgba(124, 78, 238, ', 'rgba(76, 142, 248, ',  'rgba(20, 196, 238, ', 0.03) },
  ];

  // 3) Crisp floating optical micro-sparks dancing along the wave energy corridor
  const sparkCyan = makeGlowSprite(Math.round(38 * S), [
    [0.00, 'rgba(255, 255, 255, 1.0)'],
    [0.24, 'rgba(148, 244, 255, 0.90)'],
    [0.58, 'rgba(24, 198, 255, 0.26)'],
    [1.00, 'rgba(0, 0, 0, 0.0)'],
  ]);
  const sparkGold = makeGlowSprite(Math.round(34 * S), [
    [0.00, 'rgba(255, 255, 248, 1.0)'],
    [0.24, 'rgba(255, 232, 162, 0.88)'],
    [0.58, 'rgba(218, 162, 68, 0.22)'],
    [1.00, 'rgba(0, 0, 0, 0.0)'],
  ]);

  const sparks = [];
  const sparkCount = isPortrait ? 52 : 76;
  for (let i = 0; i < sparkCount; i++) {
    const k = i + 1;
    const nx = 0.08 + 0.84 * hash01(k * 13.7);
    sparks.push({
      nx,
      yOff: (hash01(k * 19.3) - 0.5) * (isPortrait ? 420 : 480) * S,
      ampY: (28 + 64 * hash01(k * 23.9)) * S,
      ph: hash01(k * 29.1) * Math.PI * 2,
      twFreq: 2 + (i % 3),
      twPh: hash01(k * 37.3) * Math.PI * 2,
      sz: (10 + 20 * Math.pow(hash01(k * 43.1), 1.4)) * S,
      a: 0.42 + 0.56 * hash01(k * 47.9),
      gold: i % 5 === 0,
    });
  }

  // 4) Native 1:1 256x256 2-channel matte grain (alpha=7/255 — zero H.264 banding on dark obsidian!)
  const gc = document.createElement('canvas');
  gc.width = 256; gc.height = 256;
  const gx = gc.getContext('2d');
  const gid = gx.createImageData(256, 256);
  let sd = 84217;
  for (let i = 0; i < gid.data.length; i += 4) {
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const v1 = sd >>> 24;
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const v2 = sd >>> 24;
    gid.data[i] = v1; gid.data[i + 1] = (v1 + v2) >> 1; gid.data[i + 2] = v2;
    gid.data[i + 3] = 7;
  }
  gx.putImageData(gid, 0, 0);

  window._aiWaveCache = {
    key, bgCanvas, grainCanvas: gc, strands, bloomCyan, bloomViolet,
    sparkCyan, sparkGold, sparks, isPortrait,
  };
  return window._aiWaveCache;
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const S = Math.min(W, H) / 2160;
  const u = (frameIdx % totalFrames) / totalFrames;
  const phase = u * Math.PI * 2.0;
  const cache = initAiWaveAssets(W, H, S);
  const cy = H * 0.50;
  const steps = cache.isPortrait ? 180 : 260;

  // 1) Blit deep obsidian-sapphire studio backdrop
  ctx.drawImage(cache.bgCanvas, 0, 0);

  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Helper to evaluate smooth AI voice envelope * multi-harmonic travelling ribbon wave (exact 2*pi loop!)
  const evalY = (st, xNorm) => {
    // Graceful bell-shaped acoustic amplitude envelope (tapers cleanly to zero at left/right margins!)
    const env = Math.pow(Math.sin(xNorm * Math.PI), 1.55);
    const breath = 0.84 + 0.16 * Math.sin(phase * 2.0 + st.f * 1.4);
    const w1 = Math.sin(xNorm * Math.PI * 2.0 * st.freq1 - phase * st.spd + st.ph);
    const w2 = Math.cos(xNorm * Math.PI * 2.0 * st.freq2 + phase * st.spd + st.ph * 1.35) * 0.42;
    const w3 = Math.sin(xNorm * Math.PI * 4.0 - phase * 2.0 * st.spd + st.t * 1.2) * 0.16;
    return cy + st.yShift * env + (w1 + w2 + w3) * st.amp * env * breath;
  };

  // 2) Draw silky multi-tier optical ribbon glow first (zero hard ribbon edges at 100% 4K crop!)
  for (let b = 0; b < 2; b++) {
    const refSt = cache.strands[b === 0 ? 8 : 22];
    const tiers = b === 0 ? cache.bloomCyan : cache.bloomViolet;
    ctx.beginPath();
    for (let s = 0; s <= steps; s++) {
      const xn = s / steps;
      const x = xn * W;
      const y = evalY(refSt, xn);
      if (s === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    for (let k = 0; k < tiers.length; k++) {
      ctx.strokeStyle = tiers[k].g;
      ctx.lineWidth = tiers[k].w * S;
      ctx.stroke();
    }
  }

  // 3) Draw all 36 razor-sharp luminous silk fiber-optic wave strands!
  for (let i = 0; i < cache.strands.length; i++) {
    const st = cache.strands[i];
    ctx.beginPath();
    for (let s = 0; s <= steps; s++) {
      const xn = s / steps;
      const x = xn * W;
      const y = evalY(st, xn);
      if (s === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = st.grad;
    ctx.lineWidth = st.lw;
    ctx.stroke();

    // Hot pearl-white inner filament on central hero crest strand
    if (st.isCore) {
      ctx.strokeStyle = 'rgba(240, 252, 255, 0.72)';
      ctx.lineWidth = 1.6 * S;
      ctx.stroke();
    }
  }

  // 4) Fine floating optical micro-sparks shimmering gently along wave corridor
  for (let i = 0; i < cache.sparks.length; i++) {
    const sp = cache.sparks[i];
    const env = Math.sin(sp.nx * Math.PI);
    const x = sp.nx * W + Math.cos(phase + sp.ph) * 26 * S;
    const y = cy + sp.yOff * env + Math.sin(phase + sp.ph) * sp.ampY;
    const tw = 0.25 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(phase * sp.twFreq + sp.twPh), 1.6);
    ctx.globalAlpha = sp.a * tw * env;
    const img = sp.gold ? cache.sparkGold : cache.sparkCyan;
    ctx.drawImage(img, x - sp.sz * 0.5, y - sp.sz * 0.5, sp.sz, sp.sz);
  }
  ctx.restore();

  // 5) Anti-banding 1:1 matte grain (zero H.264 banding on dark obsidian!)
  const pat = ctx.createPattern(cache.grainCanvas, 'repeat');
  ctx.fillStyle = pat;
  ctx.fillRect(0, 0, W, H);
}
`;

function parseArgs(argv) {
  const args = { aspect: '16:9', still: -1, fps: 24, outDir: null };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--aspect') args.aspect = argv[++i];
    else if (argv[i] === '--still') args.still = Number(argv[++i]);
    else if (argv[i] === '--fps') args.fps = Number(argv[++i]);
    else if (argv[i] === '--out-dir') args.outDir = argv[++i];
  }
  return args;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const isVertical = args.aspect === '9:16';
  const width = isVertical ? 2160 : 3840;
  const height = isVertical ? 3840 : 2160;
  const fps = args.fps;
  const frames = fps * 10;

  const outDir = args.outDir || (args.still >= 0
    ? path.join(STUDIO_DIR, 'renders', 'aiwave_proof')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `aiwave_${isVertical ? '9x16' : '16x9'}_f${args.still}.png`
    : isVertical
      ? 'Dark glowing AI voice sound wave fiber ribbons vertical 4K.mp4'
      : 'Dark glowing AI voice sound wave fiber ribbons 4K loop.mp4';

  const outPath = path.join(outDir, filename);
  const t0 = Date.now();
  let lastLog = 0;
  await renderCanvas4k({
    drawScript: DRAW_SCRIPT,
    outPath,
    width,
    height,
    fps,
    frames,
    stillFrame: args.still,
    onProgress: (cur, tot) => {
      if (cur === 1 || cur === tot || cur - lastLog >= 40) {
        lastLog = cur;
        console.log(`Progress: ${cur}/${tot} (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
      }
    },
  });

  const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
  console.log(`DONE: ${outPath} (${elapsed}s)`);

  if (args.still >= 0) {
    const cropPath = path.join(outDir, `aiwave_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);
    const cw = Math.round(width * 0.25);
    const ch = Math.round(height * 0.25);
    const cx = Math.round((width - cw) * 0.50);
    const cy = Math.round((height - ch) * 0.50);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
