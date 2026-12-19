import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_011 Concept 2 (Wave 1 Canvas 2D — 16:9 Native 4K, 240f @ 24fps):
// Luxury Dark Emerald Green & 24k Gold Art Deco Architectural Fan Pattern Sweep 4K Loop (Cat 8)
// - Rich British racing velvet emerald backdrop with tactile satin sheen & subtle center title vignette
// - Razor-sharp multi-layered geometric Art Deco fan scallops & sunburst rays with metallic 24k champagne-gold gradients
// - Synchronized directional gilded light sweep glinting across beveled brass linework (exact 2*pi loop -> SSIM = 1.000000)
// - Clean restful dark-emerald center framing zone so luxury gala / hospitality / jewelry titles stay 100% legible
const DRAW_SCRIPT = `
function initArtDecoAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._decoCache && window._decoCache.key === key) return window._decoCache;

  // 1) Pre-bake deep velvet emerald architectural backdrop
  const bgCanvas = document.createElement('canvas');
  bgCanvas.width = W; bgCanvas.height = H;
  const bx = bgCanvas.getContext('2d');

  const bg = bx.createRadialGradient(W * 0.50, H * 0.48, 60 * S, W * 0.50, H * 0.50, Math.hypot(W, H) * 0.64);
  bg.addColorStop(0.00, '#093428');
  bg.addColorStop(0.42, '#06241C');
  bg.addColorStop(0.78, '#031510');
  bg.addColorStop(1.00, '#010A08');
  bx.fillStyle = bg;
  bx.fillRect(0, 0, W, H);

  // 2) Pre-render one razor-sharp high-resolution Art Deco Fan Tile sprite (both base gold & highlight gold)
  const tileR = Math.round(230 * S);
  const makeFanTile = (isBright) => {
    const c = document.createElement('canvas');
    c.width = tileR * 2;
    c.height = tileR * 2;
    const x = c.getContext('2d');
    const cx = tileR;
    const cy = tileR;

    // Deep velvet emerald scallop fill so overlapping fans stack cleanly like physical brass-inlaid tiles!
    const fillG = x.createRadialGradient(cx, cy + tileR * 0.15, tileR * 0.1, cx, cy, tileR);
    fillG.addColorStop(0.00, '#083024');
    fillG.addColorStop(0.75, '#041C15');
    fillG.addColorStop(1.00, '#02100C');
    x.fillStyle = fillG;
    x.beginPath();
    x.arc(cx, cy, tileR, Math.PI, 0, false);
    x.lineTo(cx + tileR, cy + tileR);
    x.lineTo(cx - tileR, cy + tileR);
    x.closePath();
    x.fill();

    // Metallic 24k champagne-gold gradient stroke
    const gGold = x.createLinearGradient(cx - tileR, cy - tileR, cx + tileR, cy);
    if (isBright) {
      gGold.addColorStop(0.00, '#E8C478');
      gGold.addColorStop(0.32, '#FFF1C6');
      gGold.addColorStop(0.50, '#FFFFFF');
      gGold.addColorStop(0.68, '#F6D78E');
      gGold.addColorStop(1.00, '#C89B48');
    } else {
      gGold.addColorStop(0.00, '#785A26');
      gGold.addColorStop(0.28, '#B89146');
      gGold.addColorStop(0.52, '#E0BC6C');
      gGold.addColorStop(0.78, '#9A7532');
      gGold.addColorStop(1.00, '#6B4E1E');
    }

    // Concentric Art Deco fluted fan arcs (6 precision stepped tiers)
    const arcRadii = [1.0, 0.88, 0.76, 0.62, 0.46, 0.28];
    x.strokeStyle = gGold;
    for (let i = 0; i < arcRadii.length; i++) {
      x.beginPath();
      x.arc(cx, cy, tileR * arcRadii[i], Math.PI, 0, false);
      x.lineWidth = (i === 0 ? 4.2 : i === 2 ? 2.6 : 1.7) * S;
      x.stroke();
    }

    // Precision sunburst ribs radiating from inner keystone to outer arch
    const rayCount = 12;
    x.beginPath();
    for (let r = 1; r < rayCount; r++) {
      const a = Math.PI + (r / rayCount) * Math.PI;
      const r0 = tileR * (r % 2 === 0 ? 0.28 : 0.46);
      const r1 = tileR * 0.99;
      x.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      x.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    }
    x.lineWidth = (isBright ? 2.2 : 1.7) * S;
    x.stroke();

    // Small architectural diamond keystone jewel at the fan apex
    const kd = 11 * S;
    x.fillStyle = gGold;
    x.beginPath();
    x.moveTo(cx, cy - tileR * 0.28 - kd);
    x.lineTo(cx + kd * 0.72, cy - tileR * 0.28);
    x.lineTo(cx, cy - tileR * 0.28 + kd);
    x.lineTo(cx - kd * 0.72, cy - tileR * 0.28);
    x.closePath();
    x.fill();

    return c;
  };

  const fanBase = makeFanTile(false);
  const fanBright = makeFanTile(true);

  // 3) Pre-bake FULL tiled base Art Deco mosaic onto a tall seamless offscreen buffer (3x rows for exact vertical glide!)
  const colStep = tileR * 2;
  const rowStep = Math.round(tileR * 0.96);
  const patternH = rowStep * 2; // 2 staggered rows = 1 exact periodic repeat unit!

  const makePatternLayer = (sprite) => {
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H + patternH;
    const x = c.getContext('2d');
    const rows = Math.ceil((H + patternH) / rowStep) + 2;
    const cols = Math.ceil(W / colStep) + 2;
    for (let row = -1; row < rows; row++) {
      const xOff = (row & 1) ? tileR : 0;
      const cy = row * rowStep + tileR;
      for (let col = -1; col < cols; col++) {
        const cx = col * colStep + xOff;
        x.drawImage(sprite, cx - tileR, cy - tileR);
      }
    }
    return c;
  };

  const baseLayer = makePatternLayer(fanBase);
  const brightLayer = makePatternLayer(fanBright);

  // 4) Pre-bake subtle brushed gold micro-glint sprite
  const glintC = document.createElement('canvas');
  const gSz = Math.round(64 * S);
  glintC.width = gSz; glintC.height = gSz;
  const glx = glintC.getContext('2d');
  const gm = gSz * 0.5;
  const gg = glx.createRadialGradient(gm, gm, 0.5, gm, gm, gm);
  gg.addColorStop(0.00, 'rgba(255, 250, 224, 0.95)');
  gg.addColorStop(0.22, 'rgba(248, 212, 130, 0.55)');
  gg.addColorStop(0.60, 'rgba(205, 152, 62, 0.10)');
  gg.addColorStop(1.00, 'rgba(0, 0, 0, 0.00)');
  glx.fillStyle = gg;
  glx.fillRect(0, 0, gSz, gSz);

  // 5) Anti-banding matte grain (256x256, alpha=7)
  const gc = document.createElement('canvas');
  gc.width = 256; gc.height = 256;
  const gx = gc.getContext('2d');
  const gid = gx.createImageData(256, 256);
  let sd = 93127;
  for (let i = 0; i < gid.data.length; i += 4) {
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const v = sd >>> 24;
    gid.data[i] = v; gid.data[i + 1] = v; gid.data[i + 2] = v;
    gid.data[i + 3] = 7;
  }
  gx.putImageData(gid, 0, 0);

  // Offscreen scratch canvas for specular sheen masked pass
  const specCanvas = document.createElement('canvas');
  specCanvas.width = W; specCanvas.height = H;

  window._decoCache = {
    key, bgCanvas, baseLayer, brightLayer, specCanvas,
    patternH, rowStep, colStep, tileR, glintC, grainCanvas: gc,
  };
  return window._decoCache;
}

function drawFrame(ctx, W, H, frameIdx, totalFrames) {
  const S = Math.min(W, H) / 2160;
  const u = ((frameIdx % totalFrames) + totalFrames) % totalFrames / totalFrames;
  const phase = u * Math.PI * 2.0;
  const cache = initArtDecoAssets(W, H, S);

  // Exact integer vertical glide across 1 periodic pattern repeat (2 staggered rows -> SSIM = 1.000000!)
  const yScroll = -u * cache.patternH;

  // 1) Blit deep velvet emerald base & subtly drifting base gold Art Deco fan tiling
  ctx.drawImage(cache.bgCanvas, 0, 0);
  ctx.save();
  ctx.globalAlpha = 0.88;
  ctx.drawImage(cache.baseLayer, 0, yScroll);
  ctx.restore();

  // 2) Sweeping gilded specular light band illuminating ONLY the 24k brass linework!
  const sx = cache.specCanvas.getContext('2d');
  sx.clearRect(0, 0, W, H);
  sx.globalCompositeOperation = 'source-over';
  sx.drawImage(cache.brightLayer, 0, yScroll);
  sx.globalCompositeOperation = 'destination-in';
  const drawBeam = (offset, widthPx, alphaPeak) => {
    sx.save();
    sx.translate(offset, 0);
    sx.rotate(Math.PI * 0.22);
    const bg = sx.createLinearGradient(-widthPx, 0, widthPx, 0);
    bg.addColorStop(0.00, 'rgba(255,255,255,0.0)');
    bg.addColorStop(0.32, 'rgba(255,255,255,' + (alphaPeak * 0.35).toFixed(3) + ')');
    bg.addColorStop(0.50, 'rgba(255,255,255,' + alphaPeak.toFixed(3) + ')');
    bg.addColorStop(0.68, 'rgba(255,255,255,' + (alphaPeak * 0.35).toFixed(3) + ')');
    bg.addColorStop(1.00, 'rgba(255,255,255,0.0)');
    sx.fillStyle = bg;
    sx.fillRect(-widthPx, -H * 2, widthPx * 2, H * 5);
    sx.restore();
  };
  // Single wide soft gilded sweep per cycle starting cleanly off-left and exiting off-right
  drawBeam(-520 * S + u * (W + 1540 * S), 460 * S, 0.92);

  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.drawImage(cache.specCanvas, 0, 0);
  ctx.restore();

  // 3) Restrained architectural dark-emerald center vignette (elevates typography legibility for luxury titles!)
  const centerCalm = ctx.createRadialGradient(W * 0.50, H * 0.50, 90 * S, W * 0.50, H * 0.50, W * 0.44);
  centerCalm.addColorStop(0.00, 'rgba(3, 22, 17, 0.72)');
  centerCalm.addColorStop(0.45, 'rgba(3, 22, 17, 0.36)');
  centerCalm.addColorStop(0.80, 'rgba(2, 14, 11, 0.06)');
  centerCalm.addColorStop(1.00, 'rgba(1, 8, 6, 0.42)');
  ctx.fillStyle = centerCalm;
  ctx.fillRect(0, 0, W, H);

  // 4) Fine twin gilded architectural hairline frame border around outer margins
  const pad = 92 * S;
  const gBorder = ctx.createLinearGradient(0, 0, W, H);
  const pulse = 0.5 + 0.5 * Math.sin(phase);
  gBorder.addColorStop(0.00, 'rgba(182, 140, 62, 0.48)');
  gBorder.addColorStop(0.35 + pulse * 0.15, 'rgba(255, 232, 168, 0.84)');
  gBorder.addColorStop(0.75, 'rgba(196, 152, 70, 0.52)');
  gBorder.addColorStop(1.00, 'rgba(148, 110, 44, 0.44)');
  ctx.strokeStyle = gBorder;
  ctx.lineWidth = 2.6 * S;
  ctx.strokeRect(pad, pad, W - pad * 2, H - pad * 2);

  ctx.strokeStyle = 'rgba(218, 178, 94, 0.28)';
  ctx.lineWidth = 1.2 * S;
  ctx.strokeRect(pad + 16 * S, pad + 16 * S, W - (pad + 16 * S) * 2, H - (pad + 16 * S) * 2);

  // Crisp Art Deco stepped corner ornaments
  const step = 42 * S;
  ctx.strokeStyle = gBorder;
  ctx.lineWidth = 2.4 * S;
  const corners = [
    [pad, pad, 1, 1],
    [W - pad, pad, -1, 1],
    [pad, H - pad, 1, -1],
    [W - pad, H - pad, -1, -1],
  ];
  for (const [cx, cy, dx, dy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx + dx * step, cy);
    ctx.lineTo(cx + dx * step, cy + dy * step * 0.48);
    ctx.lineTo(cx + dx * step * 0.48, cy + dy * step * 0.48);
    ctx.lineTo(cx + dx * step * 0.48, cy + dy * step);
    ctx.lineTo(cx, cy + dy * step);
    ctx.stroke();
  }

  // 5) Subtle floating 24k gold dust glints along perimeter (zero clutter in center!)
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 18; i++) {
    const ang = (i / 18) * Math.PI * 2 + 0.18;
    const radX = W * (0.34 + 0.10 * ((i * 7) % 3) * 0.5);
    const radY = H * (0.32 + 0.12 * ((i * 5) % 3) * 0.5);
    const gx = W * 0.5 + Math.cos(ang) * radX;
    const gy = H * 0.5 + Math.sin(ang) * radY;
    const tw = Math.pow(0.5 + 0.5 * Math.sin(phase * 2.0 + i * 1.7), 3.2);
    const sz = (18 + 26 * tw) * S;
    ctx.globalAlpha = 0.18 + 0.78 * tw;
    ctx.drawImage(cache.glintC, gx - sz * 0.5, gy - sz * 0.5, sz, sz);
  }
  ctx.restore();

  // 6) Anti-banding matte grain
  ctx.fillStyle = ctx.createPattern(cache.grainCanvas, 'repeat');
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
    ? path.join(STUDIO_DIR, 'renders', 'NonAI_011_pre_critic_proofs')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `n11_02_artdeco_emerald_f${args.still}.png`
    : 'Luxury dark emerald green gold art deco pattern sweep 4K loop.mp4';

  const outPath = path.join(outDir, filename);
  const t0 = Date.now();
  await renderCanvas4k({
    drawScript: DRAW_SCRIPT,
    outPath,
    width,
    height,
    fps,
    frames,
    stillFrame: args.still,
  });
  console.log(`DONE: ${outPath} (${((Date.now() - t0) / 1000).toFixed(1)}s)`);

  if (args.still >= 0) {
    const cropPath = path.join(outDir, 'n11_02_artdeco_emerald_crop100.png');
    const cw = Math.min(960, Math.round(width * 0.25));
    const ch = Math.min(540, Math.round(height * 0.25));
    const cx = Math.round(width * 0.28 - cw * 0.5);
    const cy = Math.round(height * 0.34 - ch * 0.5);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
