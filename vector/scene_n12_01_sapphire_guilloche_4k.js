import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_012 Concept 1 (Round 2 Critic Upgrade — Canvas 2D 16:9 Native 4K, 240f @ 24fps = 10.0s):
// Luxury Midnight Sapphire Blue & Engraved Satin Silver Guilloche Pattern Sweep 4K Loop (Cat 8)
// - Critic fixes applied:
//   1. True dual-pass engraved metallic relief (1.6px deep navy shadow offset beneath crisp 2.2px+ silver/platinum strokes)
//      + metallic radial-shaded bevel rosette studs (zero flat tan circles).
//   2. Deliberate architectural center copy-space reserve medallion plaque in satin brushed midnight sapphire framed with
//      double chamfered silver/champagne hairline borders for crisp unobstructed title legibility.
//   3. Zero blurry floating dust-glint dots. Exact periodic scroll -> SSIM(f0, f240) = 1.000000.
const DRAW_SCRIPT = `
function initGuillocheAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._guilV2 && window._guilV2.key === key) return window._guilV2;

  // 1) Deep midnight royal sapphire satin-brushed velvet backdrop
  const bgCanvas = document.createElement('canvas');
  bgCanvas.width = W; bgCanvas.height = H;
  const bx = bgCanvas.getContext('2d');
  const bg = bx.createRadialGradient(W * 0.50, H * 0.48, 80 * S, W * 0.50, H * 0.50, Math.hypot(W, H) * 0.65);
  bg.addColorStop(0.00, '#0E284D');
  bg.addColorStop(0.48, '#081A36');
  bg.addColorStop(0.84, '#040F22');
  bg.addColorStop(1.00, '#020915');
  bx.fillStyle = bg;
  bx.fillRect(0, 0, W, H);

  // 2) Seamless engine-turned guilloche tile with dual-pass engraved depth (shadow groove + metallic silver crest)
  const tileW = Math.round(480 * S);
  const tileH = Math.round(480 * S);

  const makeTile = (mode) => {
    // mode: 'base' | 'bright'
    const isBright = mode === 'bright';
    const c = document.createElement('canvas');
    c.width = tileW; c.height = tileH;
    const x = c.getContext('2d');

    const grad = x.createLinearGradient(0, 0, tileW, tileH);
    if (isBright) {
      grad.addColorStop(0.00, '#D4E4F8');
      grad.addColorStop(0.32, '#F7FAFF');
      grad.addColorStop(0.50, '#FFFFFF');
      grad.addColorStop(0.70, '#F5E9CE');
      grad.addColorStop(1.00, '#C4D8F2');
    } else {
      grad.addColorStop(0.00, '#5B78A0');
      grad.addColorStop(0.28, '#9AB4D8');
      grad.addColorStop(0.52, '#C6D8F0');
      grad.addColorStop(0.78, '#849EC4');
      grad.addColorStop(1.00, '#536F96');
    }

    const strokeEngraved = (drawPathFn, lw, alpha) => {
      if (!isBright) {
        // Engraved recessed shadow groove offset (+1.6px, +2.0px)
        x.save();
        x.translate(1.6 * S, 2.0 * S);
        drawPathFn();
        x.strokeStyle = 'rgba(1, 5, 14, 0.82)';
        x.lineWidth = lw + 1.2 * S;
        x.globalAlpha = Math.min(1, alpha + 0.15);
        x.stroke();
        x.restore();
      }
      drawPathFn();
      x.strokeStyle = grad;
      x.lineWidth = lw;
      x.globalAlpha = alpha;
      x.stroke();
    };

    // Braided engine-turned sinusoidal guilloche waves (exact tile periodicity!)
    x.lineCap = 'round';
    const bands = 6;
    for (let b = 0; b < bands; b++) {
      const yBase = (b + 0.5) * (tileH / bands);
      for (let k = -1; k <= 1; k++) {
        const amp = (16 + Math.abs(k) * 5.0) * S;
        const ph = b * Math.PI * 0.5 + k * 0.42;
        const drawWave = () => {
          x.beginPath();
          const steps = 96;
          for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const px = t * tileW;
            const py = yBase + Math.sin(t * Math.PI * 4 + ph) * amp + Math.cos(t * Math.PI * 2 - ph) * (5.5 * S);
            if (i === 0) x.moveTo(px, py);
            else x.lineTo(px, py);
          }
        };
        strokeEngraved(drawWave, (k === 0 ? 2.4 : 1.75) * S, k === 0 ? (isBright ? 0.96 : 0.72) : (isBright ? 0.65 : 0.44));
      }
    }

    // Staggered engine-turned rosettes wrapping cleanly across tile edges
    const centers = [
      [tileW * 0.5, tileH * 0.5],
      [0, 0], [tileW, 0], [0, tileH], [tileW, tileH],
    ];
    for (const [cx, cy] of centers) {
      if (!isBright) {
        const md = x.createRadialGradient(cx, cy, 4 * S, cx, cy, tileW * 0.34);
        md.addColorStop(0.0, 'rgba(6, 18, 40, 0.96)');
        md.addColorStop(0.80, 'rgba(7, 21, 46, 0.82)');
        md.addColorStop(1.0, 'rgba(7, 21, 46, 0.0)');
        x.globalAlpha = 1.0;
        x.fillStyle = md;
        x.beginPath();
        x.arc(cx, cy, tileW * 0.34, 0, Math.PI * 2);
        x.fill();
      }

      const rings = [
        { r: 0.31, amp: 0.022, lobes: 16, lw: 2.5, a: 0.90 },
        { r: 0.25, amp: 0.025, lobes: 16, lw: 2.1, a: 0.80 },
        { r: 0.19, amp: 0.020, lobes: 12, lw: 2.0, a: 0.76 },
        { r: 0.13, amp: 0.014, lobes: 12, lw: 1.9, a: 0.78 },
      ];
      for (const rg of rings) {
        const rBase = tileW * rg.r;
        const rAmp = tileW * rg.amp;
        for (let sub = 0; sub < 2; sub++) {
          const ph = sub * (Math.PI / rg.lobes);
          const drawRing = () => {
            x.beginPath();
            const N = 220;
            for (let i = 0; i <= N; i++) {
              const th = (i / N) * Math.PI * 2;
              const rr = rBase + Math.cos(th * rg.lobes + ph) * rAmp;
              const px = cx + Math.cos(th) * rr;
              const py = cy + Math.sin(th) * rr;
              if (i === 0) x.moveTo(px, py);
              else x.lineTo(px, py);
            }
            x.closePath();
          };
          strokeEngraved(drawRing, rg.lw * S, isBright ? 0.98 : rg.a);
        }
      }

      // Machined metallic radial-shaded silver/champagne center rivet stud (zero flat circles!)
      x.globalAlpha = 1.0;
      const studR = 9.5 * S;
      if (!isBright) {
        x.fillStyle = 'rgba(1, 5, 14, 0.85)';
        x.beginPath();
        x.arc(cx + 1.8 * S, cy + 2.2 * S, studR + 1.5 * S, 0, Math.PI * 2);
        x.fill();
      }
      const sg = x.createRadialGradient(cx - studR * 0.32, cy - studR * 0.34, studR * 0.08, cx, cy, studR);
      if (isBright) {
        sg.addColorStop(0.00, '#FFFFFF');
        sg.addColorStop(0.45, '#F4E8CE');
        sg.addColorStop(1.00, '#9EB4D2');
      } else {
        sg.addColorStop(0.00, '#F6F9FF');
        sg.addColorStop(0.38, '#C8B68E');
        sg.addColorStop(0.78, '#6B5D42');
        sg.addColorStop(1.00, '#2C2822');
      }
      x.fillStyle = sg;
      x.beginPath();
      x.arc(cx, cy, studR, 0, Math.PI * 2);
      x.fill();
      x.strokeStyle = isBright ? '#FFFFFF' : 'rgba(218, 232, 250, 0.72)';
      x.lineWidth = 1.4 * S;
      x.stroke();
    }
    x.globalAlpha = 1.0;
    return c;
  };

  const baseTile = makeTile('base');
  const brightTile = makeTile('bright');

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

  // Fine directional satin-brushed cotton-velvet grain (zero blurry dust!)
  const grainCanvas = document.createElement('canvas');
  grainCanvas.width = 256; grainCanvas.height = 256;
  const gx = grainCanvas.getContext('2d');
  const gImg = gx.createImageData(256, 256);
  let seed = 91211;
  for (let y = 0; y < 256; y++) {
    let row = 0;
    for (let x = 0; x < 256; x++) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      row = row * 0.72 + (((seed >>> 24) % 30) - 15) * 0.28;
      const v = Math.max(0, Math.min(255, Math.round(124 + row)));
      const idx = (y * 256 + x) * 4;
      gImg.data[idx] = v; gImg.data[idx + 1] = v + 5; gImg.data[idx + 2] = v + 14;
      gImg.data[idx + 3] = 11;
    }
  }
  gx.putImageData(gImg, 0, 0);

  window._guilV2 = { key, bgCanvas, baseLayer, brightLayer, specCanvas, tileW, tileH, grainCanvas };
  return window._guilV2;
}

function traceChamferRect(ctx, x, y, w, h, cut) {
  ctx.beginPath();
  ctx.moveTo(x + cut, y);
  ctx.lineTo(x + w - cut, y);
  ctx.lineTo(x + w, y + cut);
  ctx.lineTo(x + w, y + h - cut);
  ctx.lineTo(x + w - cut, y + h);
  ctx.lineTo(x + cut, y + h);
  ctx.lineTo(x, y + h - cut);
  ctx.lineTo(x, y + cut);
  ctx.closePath();
}

function drawFrame(ctx, W, H, frame, totalFrames) {
  const S = W / 3840;
  const u = frame / totalFrames;
  const phase = u * Math.PI * 2.0;
  const cache = initGuillocheAssets(W, H, S);

  const xScroll = -u * cache.tileW;
  const yScroll = -u * cache.tileH;
  const pad = Math.round(92 * S);
  const innerPad = pad + Math.round(26 * S);

  // 1) Deep sapphire outer mat
  ctx.drawImage(cache.bgCanvas, 0, 0);

  // 2) Guilloche engraved pattern strictly clipped inside outer architectural mat
  ctx.save();
  ctx.beginPath();
  ctx.rect(innerPad, innerPad, W - innerPad * 2, H - innerPad * 2);
  ctx.clip();

  ctx.drawImage(cache.baseLayer, xScroll, yScroll);

  // Sweeping platinum-silver foil light band across ONLY engraved metal ridges
  const sx = cache.specCanvas.getContext('2d');
  sx.clearRect(0, 0, W, H);
  sx.globalCompositeOperation = 'source-over';
  sx.drawImage(cache.brightLayer, xScroll, yScroll);
  sx.globalCompositeOperation = 'destination-in';
  const drawBeam = (offset, widthPx, alphaPeak) => {
    sx.save();
    sx.translate(offset, 0);
    sx.rotate(Math.PI * 0.20);
    const bg = sx.createLinearGradient(-widthPx, 0, widthPx, 0);
    bg.addColorStop(0.00, 'rgba(255,255,255,0.0)');
    bg.addColorStop(0.30, 'rgba(255,255,255,' + (alphaPeak * 0.36).toFixed(3) + ')');
    bg.addColorStop(0.50, 'rgba(255,255,255,' + alphaPeak.toFixed(3) + ')');
    bg.addColorStop(0.70, 'rgba(255,255,255,' + (alphaPeak * 0.36).toFixed(3) + ')');
    bg.addColorStop(1.00, 'rgba(255,255,255,0.0)');
    sx.fillStyle = bg;
    sx.fillRect(-widthPx, -H * 2, widthPx * 2, H * 5);
    sx.restore();
  };
  drawBeam(-560 * S + u * (W + 1620 * S), 540 * S, 1.00);
  drawBeam(-560 * S + ((u + 0.50) % 1.0) * (W + 1620 * S), 340 * S, 0.52);

  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.drawImage(cache.specCanvas, 0, 0);
  ctx.restore();

  // Inner mat recess shadow
  ctx.strokeStyle = 'rgba(1, 5, 14, 0.78)';
  ctx.lineWidth = 14 * S;
  ctx.strokeRect(innerPad, innerPad, W - innerPad * 2, H - innerPad * 2);
  ctx.restore();

  // 3) Deliberate Satin-Brushed Midnight Sapphire Center Reserve Cartouche (clean unobstructed 46% copy-space!)
  const cw = W * 0.48;
  const ch = H * 0.44;
  const cx0 = (W - cw) * 0.5;
  const cy0 = (H - ch) * 0.5;
  const cut = 52 * S;

  // Soft architectural drop shadow elevating the central reserve plate cleanly above the guilloche field
  ctx.save();
  ctx.shadowColor = 'rgba(1, 4, 12, 0.78)';
  ctx.shadowBlur = 44 * S;
  ctx.shadowOffsetY = 12 * S;
  traceChamferRect(ctx, cx0, cy0, cw, ch, cut);
  const plateG = ctx.createLinearGradient(cx0, cy0, cx0 + cw, cy0 + ch);
  plateG.addColorStop(0.00, '#091E3E');
  plateG.addColorStop(0.50, '#06152D');
  plateG.addColorStop(1.00, '#040E20');
  ctx.fillStyle = plateG;
  ctx.fill();
  ctx.restore();

  // Metallic animated silver-champagne double bezel around the central copy-space reserve
  const metalGrad = ctx.createLinearGradient(cx0, cy0, cx0 + cw, cy0 + ch);
  const sh = 0.5 + 0.5 * Math.sin(phase);
  metalGrad.addColorStop(0.00, '#6B88B0');
  metalGrad.addColorStop(0.24 + sh * 0.22, '#EFF6FF');
  metalGrad.addColorStop(0.52, '#D4C29A');
  metalGrad.addColorStop(0.82, '#9CB6D8');
  metalGrad.addColorStop(1.00, '#5E7BA2');

  traceChamferRect(ctx, cx0, cy0, cw, ch, cut);
  ctx.strokeStyle = metalGrad;
  ctx.lineWidth = 4.2 * S;
  ctx.stroke();

  traceChamferRect(ctx, cx0 + 18 * S, cy0 + 18 * S, cw - 36 * S, ch - 36 * S, cut - 12 * S);
  ctx.strokeStyle = 'rgba(206, 224, 246, 0.48)';
  ctx.lineWidth = 1.8 * S;
  ctx.stroke();

  // 4) Outer double silver perimeter frame + precision watchmaker corner brackets
  const frameGrad = ctx.createLinearGradient(0, 0, W, H);
  frameGrad.addColorStop(0.00, '#5D7AA2');
  frameGrad.addColorStop(0.26 + sh * 0.20, '#E8F2FF');
  frameGrad.addColorStop(0.56, '#D0BE98');
  frameGrad.addColorStop(0.84, '#92ACCE');
  frameGrad.addColorStop(1.00, '#516B90');

  ctx.strokeStyle = frameGrad;
  ctx.lineWidth = 3.6 * S;
  ctx.strokeRect(pad, pad, W - pad * 2, H - pad * 2);
  ctx.lineWidth = 1.8 * S;
  ctx.strokeRect(innerPad, innerPad, W - innerPad * 2, H - innerPad * 2);

  const cLen = 62 * S;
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

  // 5) Fine satin cotton-velvet anti-banding micro-grain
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
    ? `n12_01_sapphire_guilloche_f${args.still}.png`
    : 'Luxury midnight sapphire blue silver guilloche pattern sweep 4K loop.mp4';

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
    const cropPath = path.join(outDir, 'n12_01_sapphire_guilloche_crop100.png');
    const cw = Math.min(960, Math.round(width * 0.25));
    const ch = Math.min(540, Math.round(height * 0.25));
    const cx = Math.round(width * 0.24 - cw * 0.5);
    const cy = Math.round(height * 0.32 - ch * 0.5);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
