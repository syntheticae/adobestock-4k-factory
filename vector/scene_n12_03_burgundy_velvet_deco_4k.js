import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_012 Concept 3 (Round 2 Critic Upgrade — Canvas 2D 16:9 Native 4K, 240f @ 24fps = 10.0s):
// Luxury Deep Burgundy Velvet & Rose-Gold Stepped Cathedral Deco Arch Sweep 4K Loop (Cat 8)
// - Critic fixes applied:
//   1. Eliminated ghosted overlapping double-strokes (clean tiled cell bounds + opaque inner velvet fills),
//      removed blurry glint dots, bumped min stroke width >= 2.2px with dual-pass bevel relief to kill moire.
//   2. Added tactile directional burgundy velvet weave micro-texture across canvas.
//   3. Carved out an architectural central deep-burgundy velvet stepped Deco cartouche framed in rose-bronze
//      for true unobstructed buyer copy space + balanced diagonal metallic sheen (zero corner hotspot).
const DRAW_SCRIPT = `
function initBurgundyDecoAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._burgV2 && window._burgV2.key === key) return window._burgV2;

  // 1) Rich theatrical oxblood-burgundy directional velvet backdrop
  const bgCanvas = document.createElement('canvas');
  bgCanvas.width = W; bgCanvas.height = H;
  const bx = bgCanvas.getContext('2d');
  const bg = bx.createRadialGradient(W * 0.50, H * 0.48, 80 * S, W * 0.50, H * 0.50, Math.hypot(W, H) * 0.66);
  bg.addColorStop(0.00, '#440E1C');
  bg.addColorStop(0.48, '#2B0812');
  bg.addColorStop(0.84, '#18040A');
  bg.addColorStop(1.00, '#0D0205');
  bx.fillStyle = bg;
  bx.fillRect(0, 0, W, H);

  // 2) Seamless non-overlapping Chrysler-Deco stepped diamond-ogive tile (strictly clipped per diamond!)
  const tileW = Math.round(420 * S);
  const tileH = Math.round(540 * S);

  const makeDecoTile = (isBright) => {
    const c = document.createElement('canvas');
    c.width = tileW; c.height = tileH;
    const x = c.getContext('2d');

    const gRose = x.createLinearGradient(0, 0, tileW, tileH);
    if (isBright) {
      gRose.addColorStop(0.00, '#F0B69C');
      gRose.addColorStop(0.32, '#FFE6D8');
      gRose.addColorStop(0.50, '#FFFFFF');
      gRose.addColorStop(0.70, '#F6C2A6');
      gRose.addColorStop(1.00, '#D48A6C');
    } else {
      gRose.addColorStop(0.00, '#8A4F40');
      gRose.addColorStop(0.28, '#CE8872');
      gRose.addColorStop(0.52, '#EAB098');
      gRose.addColorStop(0.78, '#B46F5B');
      gRose.addColorStop(1.00, '#7E4538');
    }

    const strokeEmbossed = (drawPath, lw) => {
      if (!isBright) {
        x.save();
        x.translate(1.8 * S, 2.2 * S);
        drawPath();
        x.strokeStyle = 'rgba(10, 1, 4, 0.85)';
        x.lineWidth = lw + 1.4 * S;
        x.stroke();
        x.restore();
      }
      drawPath();
      x.strokeStyle = gRose;
      x.lineWidth = lw;
      x.stroke();
    };

    const centers = [
      [tileW * 0.5, tileH * 0.5],
      [0, 0], [tileW, 0], [0, tileH], [tileW, tileH],
    ];

    for (const [cx, cy] of centers) {
      const hw = tileW * 0.50;
      const hh = tileH * 0.50;

      // Exact diamond clip guarantees ZERO stroke bleed into neighboring diamonds!
      x.save();
      x.beginPath();
      x.moveTo(cx, cy - hh);
      x.lineTo(cx + hw, cy);
      x.lineTo(cx, cy + hh);
      x.lineTo(cx - hw, cy);
      x.closePath();
      x.clip();

      if (!isBright) {
        const fg = x.createLinearGradient(cx - hw, cy - hh, cx + hw, cy + hh);
        fg.addColorStop(0.00, '#3C0C18');
        fg.addColorStop(0.50, '#26060F');
        fg.addColorStop(1.00, '#160308');
        x.fillStyle = fg;
        x.fillRect(cx - hw, cy - hh, hw * 2, hh * 2);
      }

      // 4 crisp nested stepped Deco cathedral polygons (min stroke >= 2.2px at 4K -> ZERO diagonal moire!)
      const scales = [0.96, 0.76, 0.56, 0.34];
      x.lineJoin = 'miter';
      for (let i = 0; i < scales.length; i++) {
        const sc = scales[i];
        const w = hw * sc;
        const h = hh * sc;
        const sw = w * 0.24;
        const sh = h * 0.76;
        const drawStep = () => {
          x.beginPath();
          x.moveTo(cx, cy - h);
          x.lineTo(cx + sw, cy - sh);
          x.lineTo(cx + sw * 1.42, cy - sh);
          x.lineTo(cx + w, cy);
          x.lineTo(cx + sw * 1.42, cy + sh);
          x.lineTo(cx + sw, cy + sh);
          x.lineTo(cx, cy + h);
          x.lineTo(cx - sw, cy + sh);
          x.lineTo(cx - sw * 1.42, cy + sh);
          x.lineTo(cx - w, cy);
          x.lineTo(cx - sw * 1.42, cy - sh);
          x.lineTo(cx - sw, cy - sh);
          x.closePath();
        };
        strokeEmbossed(drawStep, (i === 0 ? 4.2 : i === 1 ? 3.0 : 2.3) * S);
      }

      // Clean axial crossbars strictly clipped within the outer diamond
      strokeEmbossed(() => {
        x.beginPath();
        x.moveTo(cx, cy - hh * 0.96); x.lineTo(cx, cy + hh * 0.96);
        x.moveTo(cx - hw * 0.96, cy); x.lineTo(cx + hw * 0.96, cy);
      }, 2.2 * S);

      // Faceted 3D-shaded rose-gold center Deco lozenge jewel
      const jw = hw * 0.14;
      const jh = hh * 0.14;
      if (!isBright) {
        x.fillStyle = '#E8AE94';
        x.beginPath(); x.moveTo(cx, cy - jh); x.lineTo(cx, cy); x.lineTo(cx - jw, cy); x.closePath(); x.fill();
        x.fillStyle = '#F6C9B4';
        x.beginPath(); x.moveTo(cx, cy - jh); x.lineTo(cx + jw, cy); x.lineTo(cx, cy); x.closePath(); x.fill();
        x.fillStyle = '#B8725C';
        x.beginPath(); x.moveTo(cx + jw, cy); x.lineTo(cx, cy + jh); x.lineTo(cx, cy); x.closePath(); x.fill();
        x.fillStyle = '#8B4D3E';
        x.beginPath(); x.moveTo(cx - jw, cy); x.lineTo(cx, cy); x.lineTo(cx, cy + jh); x.closePath(); x.fill();
      } else {
        x.fillStyle = '#FFF4EC';
        x.beginPath();
        x.moveTo(cx, cy - jh); x.lineTo(cx + jw, cy); x.lineTo(cx, cy + jh); x.lineTo(cx - jw, cy);
        x.closePath(); x.fill();
      }
      x.restore();
    }
    return c;
  };

  const baseTile = makeDecoTile(false);
  const brightTile = makeDecoTile(true);

  const bakeLayer = (tile) => {
    const c = document.createElement('canvas');
    c.width = W + tileW;
    c.height = H + tileH;
    const x = c.getContext('2d');
    x.fillStyle = x.createPattern(tile, 'repeat');
    x.fillRect(0, 0, c.width, c.height);
    return c;
  };

  const baseLayer = bakeLayer(baseTile);
  const brightLayer = bakeLayer(brightTile);
  const specCanvas = document.createElement('canvas');
  specCanvas.width = W; specCanvas.height = H;

  // Authentic directional tactile burgundy velvet pile weave texture
  const grainCanvas = document.createElement('canvas');
  grainCanvas.width = 256; grainCanvas.height = 256;
  const gx = grainCanvas.getContext('2d');
  const gImg = gx.createImageData(256, 256);
  let seed = 71213;
  for (let y = 0; y < 256; y++) {
    let pile = 0;
    for (let x = 0; x < 256; x++) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      pile = pile * 0.78 + (((seed >>> 24) % 36) - 18) * 0.22;
      const v = Math.max(0, Math.min(255, Math.round(126 + pile)));
      const idx = (y * 256 + x) * 4;
      gImg.data[idx] = Math.min(255, v + 18); gImg.data[idx + 1] = Math.max(0, v - 6); gImg.data[idx + 2] = v;
      gImg.data[idx + 3] = 14;
    }
  }
  gx.putImageData(gImg, 0, 0);

  window._burgV2 = { key, bgCanvas, baseLayer, brightLayer, specCanvas, tileW, tileH, grainCanvas };
  return window._burgV2;
}

function traceSteppedCartouche(ctx, x, y, w, h, st) {
  ctx.beginPath();
  ctx.moveTo(x + st * 2, y);
  ctx.lineTo(x + w - st * 2, y);
  ctx.lineTo(x + w - st * 2, y + st);
  ctx.lineTo(x + w - st, y + st);
  ctx.lineTo(x + w - st, y + st * 2);
  ctx.lineTo(x + w, y + st * 2);
  ctx.lineTo(x + w, y + h - st * 2);
  ctx.lineTo(x + w - st, y + h - st * 2);
  ctx.lineTo(x + w - st, y + h - st);
  ctx.lineTo(x + w - st * 2, y + h - st);
  ctx.lineTo(x + w - st * 2, y + h);
  ctx.lineTo(x + st * 2, y + h);
  ctx.lineTo(x + st * 2, y + h - st);
  ctx.lineTo(x + st, y + h - st);
  ctx.lineTo(x + st, y + h - st * 2);
  ctx.lineTo(x, y + h - st * 2);
  ctx.lineTo(x, y + st * 2);
  ctx.lineTo(x + st, y + st * 2);
  ctx.lineTo(x + st, y + st);
  ctx.lineTo(x + st * 2, y + st);
  ctx.closePath();
}

function drawFrame(ctx, W, H, frame, totalFrames) {
  const S = W / 3840;
  const u = frame / totalFrames;
  const phase = u * Math.PI * 2.0;
  const cache = initBurgundyDecoAssets(W, H, S);

  const yScroll = -u * cache.tileH;
  const pad = Math.round(94 * S);
  const innerPad = pad + Math.round(26 * S);

  ctx.drawImage(cache.bgCanvas, 0, 0);

  ctx.save();
  ctx.beginPath();
  ctx.rect(innerPad, innerPad, W - innerPad * 2, H - innerPad * 2);
  ctx.clip();

  ctx.drawImage(cache.baseLayer, 0, yScroll);

  // Smooth balanced dual diagonal rose-bronze foil sweeps across full frame (zero corner hotspot!)
  const sx = cache.specCanvas.getContext('2d');
  sx.clearRect(0, 0, W, H);
  sx.globalCompositeOperation = 'source-over';
  sx.drawImage(cache.brightLayer, 0, yScroll);
  sx.globalCompositeOperation = 'destination-in';
  const drawBeam = (offset, widthPx, alphaPeak) => {
    sx.save();
    sx.translate(offset, 0);
    sx.rotate(-Math.PI * 0.19);
    const bg = sx.createLinearGradient(-widthPx, 0, widthPx, 0);
    bg.addColorStop(0.00, 'rgba(255,255,255,0.0)');
    bg.addColorStop(0.32, 'rgba(255,255,255,' + (alphaPeak * 0.36).toFixed(3) + ')');
    bg.addColorStop(0.50, 'rgba(255,255,255,' + alphaPeak.toFixed(3) + ')');
    bg.addColorStop(0.68, 'rgba(255,255,255,' + (alphaPeak * 0.36).toFixed(3) + ')');
    bg.addColorStop(1.00, 'rgba(255,255,255,0.0)');
    sx.fillStyle = bg;
    sx.fillRect(-widthPx, -H * 2, widthPx * 2, H * 5);
    sx.restore();
  };
  drawBeam(-560 * S + u * (W + 1600 * S), 540 * S, 0.78);
  drawBeam(-560 * S + ((u + 0.50) % 1.0) * (W + 1600 * S), 420 * S, 0.44);

  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.drawImage(cache.specCanvas, 0, 0);
  ctx.restore();

  ctx.strokeStyle = 'rgba(10, 1, 4, 0.78)';
  ctx.lineWidth = 14 * S;
  ctx.strokeRect(innerPad, innerPad, W - innerPad * 2, H - innerPad * 2);
  ctx.restore();

  // Architectural Central Burgundy Velvet Stepped Deco Reserve Cartouche (clean 46% copy-space!)
  const cw = W * 0.48;
  const ch = H * 0.44;
  const cx0 = (W - cw) * 0.5;
  const cy0 = (H - ch) * 0.5;
  const st = 28 * S;

  ctx.save();
  ctx.shadowColor = 'rgba(8, 1, 3, 0.80)';
  ctx.shadowBlur = 46 * S;
  ctx.shadowOffsetY = 12 * S;
  traceSteppedCartouche(ctx, cx0, cy0, cw, ch, st);
  const pg = ctx.createRadialGradient(W * 0.5, H * 0.48, 40 * S, W * 0.5, H * 0.5, cw * 0.65);
  pg.addColorStop(0.00, '#360A16');
  pg.addColorStop(0.60, '#23060E');
  pg.addColorStop(1.00, '#160308');
  ctx.fillStyle = pg;
  ctx.fill();
  ctx.restore();

  const sh = 0.5 + 0.5 * Math.cos(phase);
  const fg = ctx.createLinearGradient(0, 0, W, H);
  fg.addColorStop(0.00, '#965645');
  fg.addColorStop(0.26 + sh * 0.22, '#FDE0CE');
  fg.addColorStop(0.55, '#DC987E');
  fg.addColorStop(1.00, '#85493A');

  traceSteppedCartouche(ctx, cx0, cy0, cw, ch, st);
  ctx.strokeStyle = fg;
  ctx.lineWidth = 4.4 * S;
  ctx.stroke();

  traceSteppedCartouche(ctx, cx0 + 18 * S, cy0 + 18 * S, cw - 36 * S, ch - 36 * S, st * 0.75);
  ctx.strokeStyle = 'rgba(244, 198, 174, 0.50)';
  ctx.lineWidth = 1.8 * S;
  ctx.stroke();

  // Twin rose-gold outer architectural frame & corner brackets
  ctx.strokeStyle = fg;
  ctx.lineWidth = 3.8 * S;
  ctx.strokeRect(pad, pad, W - pad * 2, H - pad * 2);
  ctx.lineWidth = 1.8 * S;
  ctx.strokeRect(innerPad, innerPad, W - innerPad * 2, H - innerPad * 2);

  const cLen = 64 * S;
  const corners = [
    [pad, pad, 1, 1],
    [W - pad, pad, -1, 1],
    [pad, H - pad, 1, -1],
    [W - pad, H - pad, -1, -1],
  ];
  ctx.lineWidth = 4.6 * S;
  for (const [cx, cy, dx, dy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx + dx * cLen, cy);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx, cy + dy * cLen);
    ctx.stroke();
  }

  // Directional tactile burgundy velvet pile weave overlay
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
    ? path.join(STUDIO_DIR, 'renders', 'NonAI_012_pre_critic_proofs')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `n12_03_burgundy_velvet_deco_f${args.still}.png`
    : 'Luxury deep burgundy velvet rose gold geometric arch sweep 4K loop.mp4';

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
    const cropPath = path.join(outDir, 'n12_03_burgundy_velvet_deco_crop100.png');
    const cw = Math.min(960, Math.round(width * 0.25));
    const ch = Math.min(540, Math.round(height * 0.25));
    const cx = Math.round(width * 0.22 - cw * 0.5);
    const cy = Math.round(height * 0.32 - ch * 0.5);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
