import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_011 Concept 2 (Wave 1 Canvas 2D — 16:9 Native 4K, 240f @ 24fps):
// Luxury Dark Emerald Green & 24k Gold Art Deco Architectural Fan Pattern Sweep 4K Loop (Cat 8)
// - Revised v2 (Adversarial Critic Fixes):
//   1. Extended every concentric fan arc & radial rib cleanly past the horizontal equator (+0.62*tileR straight vertical
//      skirts tucked behind the overlapping velvet-emerald fan row below) -> ZERO dangling open line tips at 100% 4K zoom!
//   2. Pattern strictly clipped inside a rich velvet-emerald architectural mat border + twin gilded Art Deco corner frame
//      -> ZERO rectangular border lines slicing across curved scallops!
//   3. Elevated central dark-emerald copy-space breather so white/gold luxury gala titles read instantaneously!
// - Exact integer vertical repeat glide -> bit-exact SSIM(f0, f240) = 1.000000
const DRAW_SCRIPT = `
function initArtDecoAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._decoCache && window._decoCache.key === key) return window._decoCache;

  // 1) Pre-bake deep velvet emerald architectural backdrop
  const bgCanvas = document.createElement('canvas');
  bgCanvas.width = W; bgCanvas.height = H;
  const bx = bgCanvas.getContext('2d');

  const bg = bx.createRadialGradient(W * 0.50, H * 0.48, 60 * S, W * 0.50, H * 0.50, Math.hypot(W, H) * 0.64);
  bg.addColorStop(0.00, '#083226');
  bg.addColorStop(0.45, '#052119');
  bg.addColorStop(0.80, '#03130F');
  bg.addColorStop(1.00, '#010907');
  bx.fillStyle = bg;
  bx.fillRect(0, 0, W, H);

  // 2) Pre-render one razor-sharp high-resolution Art Deco Fan Tile sprite (both base gold & bright specular gold)
  const tileR = Math.round(230 * S);
  const skirtH = Math.round(tileR * 0.92); // Deep skirt guarantees EVERY arc tucks behind row below!

  const makeFanTile = (isBright) => {
    const c = document.createElement('canvas');
    c.width = tileR * 2;
    c.height = tileR + skirtH;
    const x = c.getContext('2d');
    const cx = tileR;
    const cy = tileR;

    // Deep velvet emerald scallop fill with soft embossed drop shadow along outer arch rim
    const fillG = x.createRadialGradient(cx, cy + tileR * 0.12, tileR * 0.08, cx, cy, tileR);
    fillG.addColorStop(0.00, '#072D22');
    fillG.addColorStop(0.74, '#041A13');
    fillG.addColorStop(1.00, '#020E0A');
    x.fillStyle = fillG;
    x.beginPath();
    x.arc(cx, cy, tileR, Math.PI, Math.PI * 2, false);
    x.lineTo(cx + tileR, cy + skirtH);
    x.lineTo(cx - tileR, cy + skirtH);
    x.closePath();
    x.fill();

    // Subtle embossed dark shadow tucked immediately under the outer arch crest
    if (!isBright) {
      x.save();
      x.strokeStyle = 'rgba(0, 5, 3, 0.52)';
      x.lineWidth = 10 * S;
      x.beginPath();
      x.arc(cx, cy, tileR - 4 * S, Math.PI, Math.PI * 2, false);
      x.stroke();
      x.restore();
    }

    // Metallic 24k champagne-gold gradient stroke
    const gGold = x.createLinearGradient(cx - tileR, cy - tileR, cx + tileR, cy + tileR * 0.2);
    if (isBright) {
      gGold.addColorStop(0.00, '#E8C478');
      gGold.addColorStop(0.32, '#FFF1C6');
      gGold.addColorStop(0.50, '#FFFFFF');
      gGold.addColorStop(0.68, '#F6D78E');
      gGold.addColorStop(1.00, '#C89B48');
    } else {
      gGold.addColorStop(0.00, '#725624');
      gGold.addColorStop(0.28, '#B48D44');
      gGold.addColorStop(0.52, '#DCBA6A');
      gGold.addColorStop(0.78, '#967230');
      gGold.addColorStop(1.00, '#664B1C');
    }

    // Concentric Art Deco fluted fan arches WITH full architectural vertical legs extending cleanly down the skirt!
    // Result: ZERO open dangling arc tips anywhere at 100% 4K zoom — every single stroke tucks cleanly behind the lower row!
    const arcRadii = [1.0, 0.88, 0.76, 0.62, 0.46, 0.28];
    x.strokeStyle = gGold;
    x.lineCap = 'butt';
    for (let i = 0; i < arcRadii.length; i++) {
      const r = tileR * arcRadii[i];
      x.beginPath();
      x.moveTo(cx - r, cy + skirtH);
      x.lineTo(cx - r, cy);
      x.arc(cx, cy, r, Math.PI, Math.PI * 2, false);
      x.lineTo(cx + r, cy + skirtH);
      x.lineWidth = (i === 0 ? 4.2 : i === 2 ? 2.6 : 1.7) * S;
      x.stroke();
    }

    // Precision sunburst ribs radiating strictly between closed inner & outer concentric arch bands (zero floating tips!)
    const rayCount = 12;
    x.beginPath();
    for (let r = 1; r < rayCount; r++) {
      const a = Math.PI + (r / rayCount) * Math.PI;
      const r0 = tileR * (r % 2 === 0 ? 0.28 : 0.46);
      const r1 = tileR * 0.995;
      x.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      x.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    }
    x.lineWidth = (isBright ? 2.2 : 1.7) * S;
    x.stroke();

    // Small vertical Art Deco architectural stem beneath the inner dome + diamond keystone jewel
    x.beginPath();
    x.moveTo(cx, cy - tileR * 0.28);
    x.lineTo(cx, cy + skirtH);
    x.lineWidth = 1.6 * S;
    x.stroke();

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

  // 3) Pre-bake FULL tiled Art Deco mosaic onto a tall seamless offscreen buffer (exact 2-row periodic unit!)
  const colStep = tileR * 2;
  const rowStep = Math.round(tileR * 0.88);
  const patternH = rowStep * 2;

  const makePatternLayer = (sprite) => {
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H + patternH;
    const x = c.getContext('2d');
    const rows = Math.ceil((H + patternH) / rowStep) + 3;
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

  // 5) Anti-banding rich velvet cardstock matte grain (256x256, alpha=7)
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

  const specCanvas = document.createElement('canvas');
  specCanvas.width = W; specCanvas.height = H;

  window._decoCache = {
    key, bgCanvas, baseLayer, brightLayer, specCanvas,
    patternH, glintC, grainCanvas: gc,
  };
  return window._decoCache;
}

function drawFrame(ctx, W, H, frameIdx, totalFrames) {
  const S = Math.min(W, H) / 2160;
  const u = ((frameIdx % totalFrames) + totalFrames) % totalFrames / totalFrames;
  const phase = u * Math.PI * 2.0;
  const cache = initArtDecoAssets(W, H, S);

  // Exact integer vertical glide across 1 periodic pattern repeat -> SSIM = 1.000000
  const yScroll = -u * cache.patternH;
  const pad = Math.round(96 * S);
  const innerPad = pad + Math.round(22 * S);

  // 1) Blit deep velvet emerald outer mat backdrop
  ctx.drawImage(cache.bgCanvas, 0, 0);

  // 2) Clip the Art Deco fan pattern strictly INSIDE the architectural mat window (ZERO border-scallop collisions!)
  ctx.save();
  ctx.beginPath();
  ctx.rect(innerPad, innerPad, W - innerPad * 2, H - innerPad * 2);
  ctx.clip();

  ctx.globalAlpha = 0.88;
  ctx.drawImage(cache.baseLayer, 0, yScroll);
  ctx.globalAlpha = 1.0;

  // Sweeping gilded specular light band illuminating ONLY the 24k brass linework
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
  drawBeam(-520 * S + u * (W + 1540 * S), 440 * S, 0.88);

  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.drawImage(cache.specCanvas, 0, 0);
  ctx.restore();

  // Calibrated central velvet-emerald copy-space breather (lets white/gold luxury titles read effortlessly!)
  const centerCalm = ctx.createRadialGradient(W * 0.50, H * 0.50, 120 * S, W * 0.50, H * 0.50, W * 0.44);
  centerCalm.addColorStop(0.00, 'rgba(2, 18, 13, 0.82)');
  centerCalm.addColorStop(0.38, 'rgba(2, 18, 13, 0.56)');
  centerCalm.addColorStop(0.72, 'rgba(2, 14, 11, 0.14)');
  centerCalm.addColorStop(1.00, 'rgba(1, 8, 6, 0.40)');
  ctx.fillStyle = centerCalm;
  ctx.fillRect(innerPad, innerPad, W - innerPad * 2, H - innerPad * 2);

  // Subtle recessed inner mat bevel shadow
  ctx.strokeStyle = 'rgba(0, 6, 4, 0.65)';
  ctx.lineWidth = 10 * S;
  ctx.strokeRect(innerPad, innerPad, W - innerPad * 2, H - innerPad * 2);
  ctx.restore();

  // 3) Crisp twin architectural gilded Art Deco border seated cleanly on the velvet emerald mat (zero pattern collision!)
  const gBorder = ctx.createLinearGradient(0, 0, W, H);
  const pulse = 0.5 + 0.5 * Math.sin(phase);
  gBorder.addColorStop(0.00, 'rgba(182, 140, 62, 0.58)');
  gBorder.addColorStop(0.35 + pulse * 0.15, 'rgba(255, 234, 172, 0.90)');
  gBorder.addColorStop(0.75, 'rgba(196, 152, 70, 0.60)');
  gBorder.addColorStop(1.00, 'rgba(148, 110, 44, 0.52)');
  ctx.strokeStyle = gBorder;
  ctx.lineWidth = 2.8 * S;
  ctx.strokeRect(pad, pad, W - pad * 2, H - pad * 2);

  ctx.strokeStyle = 'rgba(222, 184, 102, 0.46)';
  ctx.lineWidth = 1.6 * S;
  ctx.strokeRect(innerPad, innerPad, W - innerPad * 2, H - innerPad * 2);

  // Crisp Art Deco stepped corner ornaments cleanly framed inside the velvet mat corners
  const step = 46 * S;
  ctx.strokeStyle = gBorder;
  ctx.lineWidth = 2.6 * S;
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

  // 4) Restrained floating 24k gold dust glints along perimeter framing
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 16; i++) {
    const ang = (i / 16) * Math.PI * 2 + 0.20;
    const radX = W * (0.34 + 0.08 * ((i * 7) % 3) * 0.5);
    const radY = H * (0.32 + 0.09 * ((i * 5) % 3) * 0.5);
    const gx = W * 0.5 + Math.cos(ang) * radX;
    const gy = H * 0.5 + Math.sin(ang) * radY;
    const tw = Math.pow(0.5 + 0.5 * Math.sin(phase * 2.0 + i * 1.7), 3.4);
    const sz = (16 + 24 * tw) * S;
    ctx.globalAlpha = 0.16 + 0.72 * tw;
    ctx.drawImage(cache.glintC, gx - sz * 0.5, gy - sz * 0.5, sz, sz);
  }
  ctx.restore();

  // 5) Anti-banding matte grain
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
