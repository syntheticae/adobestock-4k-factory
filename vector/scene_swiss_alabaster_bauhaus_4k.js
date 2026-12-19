import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// Tier-1 Batch 2 Video #2: Warm Alabaster Swiss Bauhaus Architectural Kinetic Loop (Light Mode!)
// - Inspired by Dieter Rams, Kinfolk, Swiss International Architecture & Luxury Presentation Decks
// - Fills the high-demand bright/light-mode corporate gap in our portfolio
// - Tactile warm alabaster paper canvas (#F4F1EA) + full-canvas subtle cotton grain (zero clip edges!)
// - Precision golden-ratio architectural drafting grid + sculpted solid geometric monoliths with soft
//   physical contact shadows (warm sand half-arch, matte charcoal pillar anchor, concentric Swiss compass
//   ring with orbiting brushed champagne-brass arc, stepped porcelain slabs)
// - Generous ~45% clean tranquil upper-left copy-space for dark headlines/logos
// - Mathematically exact 2*pi periodic infinite seamless loop (SSIM(f0, fN) = 1.000000)
const DRAW_SCRIPT = `
function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }

// Full-canvas seamless cotton-paper / honed-plaster micro-grain tile (zero hard borders!)
let _paperGrain = null;
function getPaperGrain(ctx) {
  if (_paperGrain) return _paperGrain;
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const g = c.getContext('2d');
  const id = g.createImageData(256, 256);
  let seed = 42019;
  for (let i = 0; i < id.data.length; i += 4) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const v = 110 + ((seed >>> 24) % 90);
    id.data[i] = v;
    id.data[i + 1] = v - 2;
    id.data[i + 2] = v - 6;
    id.data[i + 3] = 8; // ~3% warm cotton tactile grain -> authentic print/gallery feel!
  }
  g.putImageData(id, 0, 0);
  _paperGrain = ctx.createPattern(c, 'repeat');
  return _paperGrain;
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

function getBauhausSprites(S, scScale) {
  const key = S.toFixed(4) + '_' + scScale.toFixed(4);
  if (window._bauSprites && window._bauSprites.key === key) return window._bauSprites;
  const K = S * scScale;
  const makeSprite = (w, h, pad, drawFn) => {
    const c = document.createElement('canvas');
    c.width = Math.ceil(w + pad * 2);
    c.height = Math.ceil(h + pad * 2);
    const g = c.getContext('2d');
    g.translate(pad, pad);
    drawFn(g);
    return { canvas: c, pad };
  };

  // 1) Monumental Sculpted Matte Warm-Limestone Arch Sprite (pre-baked shadowBlur!)
  const archR = 685 * K;
  const archTail = 275 * K;
  const archSprite = makeSprite(archTail + archR, archR * 2, Math.ceil(110 * K), (g) => {
    const cx = archTail, cy = archR;
    g.shadowColor = 'rgba(40, 35, 28, 0.115)';
    g.shadowBlur = 74 * K;
    g.shadowOffsetX = 22 * K;
    g.shadowOffsetY = 34 * K;
    const sandGrad = g.createLinearGradient(cx - archR, cy - archR, cx + archR, cy + archR);
    sandGrad.addColorStop(0.0, '#EDE6D9');
    sandGrad.addColorStop(0.52, '#DFD5C3');
    sandGrad.addColorStop(1.0, '#CCC0AA');
    g.fillStyle = sandGrad;
    g.beginPath();
    g.arc(cx, cy, archR, -Math.PI * 0.5, Math.PI * 0.5, false);
    g.lineTo(0, cy + archR);
    g.lineTo(0, cy - archR);
    g.closePath();
    g.fill();
    g.shadowColor = 'transparent';
    g.strokeStyle = 'rgba(255, 254, 250, 0.78)';
    g.lineWidth = 2.4 * K;
    g.stroke();
    g.strokeStyle = 'rgba(148, 136, 118, 0.30)';
    g.lineWidth = 1.6 * K;
    g.beginPath();
    g.arc(cx, cy, archR - 46 * K, -Math.PI * 0.48, Math.PI * 0.48, false);
    g.stroke();
  });

  // 2) 3 Pre-baked Porcelain Plinth / Lintel Sprites
  const slabSpecs = [
    { ox: 120, oy: -540, w: 620, h: 155, ampX: 48, ph: 2.1, colTop: '#F9F6F0', colBot: '#E8E1D5', groove: true },
    { ox: -475, oy: 295, w: 860, h: 195, ampX: 58, ph: 0.0, colTop: '#FDFCF9', colBot: '#EFEAE0', groove: true },
    { ox: -135, oy: 455, w: 820, h: 148, ampX: -54, ph: 1.05, colTop: '#F6F2EB', colBot: '#E5DED1', groove: false },
  ];
  const slabSprites = slabSpecs.map((sl) => ({
    ...sl,
    sprite: makeSprite(sl.w * K, sl.h * K, Math.ceil(90 * K), (g) => {
      g.shadowColor = 'rgba(38, 33, 26, 0.095)';
      g.shadowBlur = 52 * K;
      g.shadowOffsetX = 16 * K;
      g.shadowOffsetY = 26 * K;
      const sg = g.createLinearGradient(0, 0, 0, sl.h * K);
      sg.addColorStop(0.0, sl.colTop);
      sg.addColorStop(1.0, sl.colBot);
      g.fillStyle = sg;
      drawRoundedRect(g, 0, 0, sl.w * K, sl.h * K, 4 * K);
      g.fill();
      g.shadowColor = 'transparent';
      g.strokeStyle = 'rgba(255, 255, 255, 0.84)';
      g.lineWidth = 2.0 * K;
      g.stroke();
      if (sl.groove) {
        g.strokeStyle = 'rgba(154, 144, 128, 0.22)';
        g.lineWidth = 1.4 * K;
        g.beginPath();
        g.moveTo(28 * K, 24 * K);
        g.lineTo(sl.w * K - 28 * K, 24 * K);
        g.stroke();
      }
    }),
  }));

  // 3) Matte Charcoal Monolith Pillar Sprite
  const pilW = 216 * K, pilH = 950 * K;
  const pillarSprite = makeSprite(pilW, pilH, Math.ceil(100 * K), (g) => {
    g.shadowColor = 'rgba(20, 22, 26, 0.20)';
    g.shadowBlur = 62 * K;
    g.shadowOffsetX = 20 * K;
    g.shadowOffsetY = 32 * K;
    const chGrad = g.createLinearGradient(0, 0, pilW, pilH);
    chGrad.addColorStop(0.0, '#2C2F35');
    chGrad.addColorStop(0.55, '#1E2025');
    chGrad.addColorStop(1.0, '#14161A');
    g.fillStyle = chGrad;
    drawRoundedRect(g, 0, 0, pilW, pilH, 4 * K);
    g.fill();
    g.shadowColor = 'transparent';
    g.strokeStyle = 'rgba(222, 192, 138, 0.62)';
    g.lineWidth = 2.2 * K;
    g.beginPath();
    g.moveTo(32 * K, 58 * K);
    g.lineTo(32 * K, pilH - 58 * K);
    g.stroke();
    g.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    g.lineWidth = 1.6 * K;
    g.beginPath();
    g.moveTo(4 * K, 2 * K);
    g.lineTo(pilW - 4 * K, 2 * K);
    g.stroke();
  });

  // 4) Brushed Champagne-Brass Orbiting Sphere Sprite
  const orbR = 46 * K;
  const sphereSprite = makeSprite(orbR * 2, orbR * 2, Math.ceil(50 * K), (g) => {
    g.shadowColor = 'rgba(85, 62, 24, 0.24)';
    g.shadowBlur = 28 * K;
    g.shadowOffsetX = 8 * K;
    g.shadowOffsetY = 14 * K;
    const discG = g.createRadialGradient(orbR - 16 * K, orbR - 16 * K, 4 * K, orbR, orbR, 58 * K);
    discG.addColorStop(0.0, '#F1DDB2');
    discG.addColorStop(0.52, '#C9A35E');
    discG.addColorStop(1.0, '#9B7537');
    g.fillStyle = discG;
    g.beginPath();
    g.arc(orbR, orbR, orbR, 0, Math.PI * 2);
    g.fill();
  });

  window._bauSprites = { key, K, archR, archTail, archSprite, slabSprites, pilW, pilH, pillarSprite, orbR, sphereSprite };
  return window._bauSprites;
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const S = Math.min(W, H) / 2160;
  const isVert = H > W;
  const scScale = isVert ? 0.90 : 1.0;
  const u = (frameIdx % totalFrames) / totalFrames;
  const phase = u * Math.PI * 2.0;

  // 1) Warm Museum Alabaster Studio Daylight Canvas (luminous copy space!)
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0.0, '#FBF9F5');
  bgGrad.addColorStop(0.48, '#F3EFE8');
  bgGrad.addColorStop(1.0, '#E7E1D7');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Subtle sunlit gallery skylight highlight over upper copy space
  const sunX = isVert ? W * 0.45 : W * 0.22;
  const sunY = isVert ? H * 0.16 : H * 0.22;
  const sunGlow = ctx.createRadialGradient(sunX, sunY, 40 * S, sunX, sunY, 1650 * S);
  sunGlow.addColorStop(0.0, 'rgba(255, 254, 250, 0.65)');
  sunGlow.addColorStop(1.0, 'rgba(255, 254, 250, 0)');
  ctx.fillStyle = sunGlow;
  ctx.fillRect(0, 0, W, H);

  // Full-canvas tactile cotton-paper grain (zero clip edges!)
  ctx.fillStyle = getPaperGrain(ctx);
  ctx.fillRect(0, 0, W, H);

  // 2) Swiss International Architectural Drafting Grid (tailored for 16:9 vs 9:16!)
  ctx.save();
  ctx.strokeStyle = 'rgba(130, 122, 110, 0.16)';
  ctx.lineWidth = 1.4 * S;
  const vLines = isVert ? [0.08, 0.36, 0.64, 0.92] : [0.08, 0.34, 0.52, 0.68, 0.92];
  const hLines = isVert ? [0.07, 0.24, 0.44, 0.70, 0.92] : [0.10, 0.34, 0.62, 0.88];
  for (const vx of vLines) {
    ctx.beginPath(); ctx.moveTo(W * vx, 0); ctx.lineTo(W * vx, H); ctx.stroke();
  }
  for (const hy of hLines) {
    ctx.beginPath(); ctx.moveTo(0, H * hy); ctx.lineTo(W, H * hy); ctx.stroke();
  }

  // Precision miniature '+' drafting crosshairs at key architectural intersections
  ctx.strokeStyle = 'rgba(42, 44, 48, 0.38)';
  ctx.lineWidth = 1.8 * S;
  const crossArm = 12 * S;
  const crosses = isVert
    ? [[0.08, 0.07], [0.92, 0.07], [0.08, 0.44], [0.92, 0.44], [0.08, 0.92], [0.92, 0.92]]
    : [[0.08, 0.10], [0.52, 0.10], [0.08, 0.88], [0.52, 0.62], [0.92, 0.10], [0.92, 0.88]];
  for (const [vx, hy] of crosses) {
    const x = W * vx, y = H * hy;
    ctx.beginPath();
    ctx.moveTo(x - crossArm, y); ctx.lineTo(x + crossArm, y);
    ctx.moveTo(x, y - crossArm); ctx.lineTo(x, y + crossArm);
    ctx.stroke();
  }
  ctx.restore();

  // Quiet architectural relief band framing the copy-space edge
  ctx.save();
  const blGrad = ctx.createLinearGradient(0, H * 0.78, W * (isVert ? 0.50 : 0.34), H);
  blGrad.addColorStop(0.0, 'rgba(232, 225, 212, 0.44)');
  blGrad.addColorStop(1.0, 'rgba(222, 214, 199, 0.58)');
  ctx.fillStyle = blGrad;
  const bandY = isVert ? H * 0.92 : H * 0.88;
  const bandW = isVert ? W * 0.50 : W * 0.34;
  ctx.fillRect(0, bandY, bandW, H - bandY);

  // Whisper-thin architectural quarter-arc framing the far upper-left corner gently
  ctx.strokeStyle = 'rgba(130, 122, 110, 0.14)';
  ctx.lineWidth = 1.6 * S;
  ctx.beginPath();
  ctx.arc(W * 0.08, H * (isVert ? 0.07 : 0.10), 210 * S, 0, Math.PI * 0.5);
  ctx.stroke();
  ctx.restore();

  // Anchor coordinates: right-anchored on 16:9 (~44% left copy-space), lower-center anchored on 9:16 (~42% upper copy-space!)
  const scX = W * (isVert ? 0.51 : 0.685);
  const scY = H * (isVert ? 0.645 : 0.515);
  const sp = getBauhausSprites(S, scScale);
  const K = sp.K;

  // 3) Monumental Warm-Limestone Arch (pre-baked sprite -> 2x faster!)
  const archX = scX + Math.sin(phase) * 52 * K;
  const archY = scY + Math.cos(phase) * 26 * K;
  ctx.drawImage(sp.archSprite.canvas, archX - sp.archTail - sp.archSprite.pad, archY - sp.archR - sp.archSprite.pad);

  // 4) Differentiated Architectural Monolith Blocks & Stepped Porcelain Plinths (pre-baked sprites!)
  for (const sl of sp.slabSprites) {
    const sx = scX + sl.ox * K + Math.sin(phase + sl.ph) * sl.ampX * K;
    const sy = scY + sl.oy * K + Math.cos(phase + sl.ph) * 16 * K;
    ctx.drawImage(sl.sprite.canvas, sx - sl.sprite.pad, sy - sl.sprite.pad);
  }

  // 5) Monumental Matte Charcoal-Slate Anchor Pillar (pre-baked sprite!)
  const pilX = scX - 315 * K + Math.cos(phase + 0.4) * 32 * K;
  const pilY = scY - 475 * K + Math.sin(phase) * 36 * K;
  ctx.drawImage(sp.pillarSprite.canvas, pilX - sp.pillarSprite.pad, pilY - sp.pillarSprite.pad);

  // 6) Monumental Swiss Architectural Compass Ring + Orbiting Brushed Champagne-Brass Arc & Sphere
  const ringCx = scX + 55 * K;
  const ringCy = scY - 28 * K;
  const R1 = 565 * K;
  const R2 = 435 * K;

  ctx.save();
  ctx.strokeStyle = 'rgba(38, 40, 45, 0.36)';
  ctx.lineWidth = 2.2 * K;
  ctx.beginPath();
  ctx.arc(ringCx, ringCy, R1, 0, Math.PI * 2);
  ctx.stroke();

  // Precision 24-tick compass dial segments along inner orbital ring (exact periodic!)
  ctx.strokeStyle = 'rgba(65, 62, 56, 0.32)';
  ctx.lineWidth = 1.8 * K;
  const tickRot = (Math.PI * 2 / 24) * u * 2.0;
  for (let i = 0; i < 24; i++) {
    const a = tickRot + (i / 24) * Math.PI * 2;
    const isMaj = (i % 6 === 0);
    const len = (isMaj ? 30 : 14) * K;
    ctx.beginPath();
    ctx.moveTo(ringCx + Math.cos(a) * (R2 - len), ringCy + Math.sin(a) * (R2 - len));
    ctx.lineTo(ringCx + Math.cos(a) * R2, ringCy + Math.sin(a) * R2);
    ctx.stroke();
  }

  const brassGrad = ctx.createLinearGradient(ringCx - R1, ringCy - R1, ringCx + R1, ringCy + R1);
  brassGrad.addColorStop(0.0, '#DEC084');
  brassGrad.addColorStop(0.5, '#C29B57');
  brassGrad.addColorStop(1.0, '#A47D3B');

  const arcStart = -Math.PI * 0.65 + phase;
  const arcLen = Math.PI * 0.72 + Math.sin(phase) * 0.22;
  ctx.strokeStyle = brassGrad;
  ctx.lineWidth = 6.5 * K;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(ringCx, ringCy, R1, arcStart, arcStart + arcLen, false);
  ctx.stroke();

  // Solid brushed champagne-brass precision sphere (pre-baked sprite!)
  const orbAng = -Math.PI * 0.25 - phase;
  const ox = ringCx + Math.cos(orbAng) * R2;
  const oy = ringCy + Math.sin(orbAng) * R2;
  ctx.drawImage(sp.sphereSprite.canvas, ox - sp.orbR - sp.sphereSprite.pad, oy - sp.orbR - sp.sphereSprite.pad);
  ctx.restore();

  // 7) Brushed Champagne-Brass Architectural Accent Rules
  ctx.save();
  ctx.strokeStyle = 'rgba(188, 148, 82, 0.72)';
  ctx.lineWidth = 2.6 * S;
  const ruleShift = Math.sin(phase) * 76 * S;
  if (isVert) {
    // Crisp editorial champagne horizontal rule framing the upper-title / lower-sculpture divider at y=0.44
    ctx.beginPath();
    ctx.moveTo(W * 0.08, H * 0.44);
    ctx.lineTo(W * 0.42 + ruleShift * 0.6, H * 0.44);
    ctx.stroke();
    // Bottom-left architectural L-bracket
    ctx.beginPath();
    ctx.moveTo(W * 0.08, H * 0.86);
    ctx.lineTo(W * 0.08, H * 0.92);
    ctx.lineTo(W * 0.08 + (240 + 48 * Math.cos(phase)) * S, H * 0.92);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(W * 0.48 + ruleShift, H * 0.62);
    ctx.lineTo(W * 0.92, H * 0.62);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(W * 0.08, H * 0.76);
    ctx.lineTo(W * 0.08, H * 0.88);
    ctx.lineTo(W * 0.08 + (240 + 48 * Math.cos(phase)) * S, H * 0.88);
    ctx.stroke();
  }
  ctx.restore();
}
`;

function parseCli(argv) {
  const opts = { mode: 'video', aspect: '16:9', stillFrame: 120, fps: 24, durationSec: 10, outDir: null };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--still') {
      opts.mode = 'still';
      if (argv[i + 1] && !argv[i + 1].startsWith('--')) opts.stillFrame = Number(argv[++i]);
    } else if (argv[i] === '--aspect') opts.aspect = argv[++i];
    else if (argv[i] === '--fps') opts.fps = Number(argv[++i]);
    else if (argv[i] === '--out-dir') opts.outDir = argv[++i];
  }
  return opts;
}

async function main() {
  const opts = parseCli(process.argv.slice(2));
  const isVertical = opts.aspect === '9:16';
  const width = isVertical ? 2160 : 3840;
  const height = isVertical ? 3840 : 2160;
  const frames = opts.durationSec * opts.fps;
  const t0 = Date.now();

  if (opts.mode === 'still') {
    const outDir = path.join(STUDIO_DIR, 'tmp_batch2_proof');
    fs.mkdirSync(outDir, { recursive: true });
    const outPng = path.join(outDir, `bauhaus_${isVertical ? '9x16' : '16x9'}_f${opts.stillFrame}.png`);
    const cropPng = path.join(outDir, `bauhaus_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);

    await renderCanvas4k({ drawScript: DRAW_SCRIPT, outPath: outPng, width, height, fps: opts.fps, frames, stillFrame: opts.stillFrame });
    const cropX = Math.round(width * (isVertical ? 0.51 : 0.685) - 420);
    const cropY = Math.round(height * (isVertical ? 0.645 : 0.515) - 270);
    execFileSync('ffmpeg', ['-y', '-i', outPng, '-vf', `crop=960:540:${cropX}:${cropY}`, cropPng, '-loglevel', 'error']);
    console.log(`[STILL PASS] ${width}x${height} f=${opts.stillFrame} in ${((Date.now() - t0) / 1000).toFixed(2)}s -> ${outPng}`);
    return;
  }

  const filename = isVertical
    ? 'Minimalist warm alabaster architectural geometric kinetic vertical 4K.mp4'
    : 'Minimalist warm alabaster architectural geometric kinetic loop 4K.mp4';
  const targetDir = opts.outDir ? path.resolve(opts.outDir) : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K'), 8);
  const outMp4 = path.join(targetDir, filename);

  console.log(`[Render Swiss Bauhaus 4K] ${width}x${height} @ ${opts.fps}fps (${frames} frames) -> ${outMp4}`);
  await renderCanvas4k({
    drawScript: DRAW_SCRIPT,
    outPath: outMp4,
    width,
    height,
    fps: opts.fps,
    frames,
    onProgress: (done, total) => {
      if (done === 1 || done % 30 === 0 || done === total) {
        console.log(`  frame ${done}/${total} (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
      }
    },
  });

  const probe = execFileSync('ffprobe', [
    '-v', 'error', '-select_streams', 'v:0',
    '-show_entries', 'stream=width,height,r_frame_rate,codec_name,pix_fmt,bit_rate:format=duration,size',
    '-of', 'default=nw=1', outMp4,
  ], { encoding: 'utf8' });
  console.log(`\n[DONE in ${((Date.now() - t0) / 1000).toFixed(1)}s]\n${probe}`);
}

main().catch((err) => { console.error(err); process.exit(1); });
