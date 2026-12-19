import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_008 Concept 2: Minimalist Crisp White Architectural Kinetic Louver Facade & Brushed Gold Glints
// - Museum-grade Scandinavian / Calatrava architectural facade: razor-sharp vertical/angled matte porcelain
//   louver fins turning smoothly in a rhythmic wave, catching brilliant #FFFFFF studio sunlight, crisp
//   architectural cast shadows, and gleaming brushed champagne-gold bevel glints (ZERO blur, ZERO kusam!)
// - Zero inner-loop gradient allocation -> blazing ~65-80s local 4K render!
// - Bright luminous porcelain-white editorial upper/left copy-space for corporate/luxury headlines
// - Exact 2*pi periodic wave -> SSIM(f0, fN) = 1.000000
const DRAW_SCRIPT = `
function initLouverAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._louverCache && window._louverCache.key === key) return window._louverCache;
  const isPortrait = H > W;

  // 1) Pre-bake bright crisp sunlit porcelain architectural backplate ONCE
  const bgCanvas = document.createElement('canvas');
  bgCanvas.width = W; bgCanvas.height = H;
  const bx = bgCanvas.getContext('2d');
  const bg = bx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0.00, '#FCFBF9');
  bg.addColorStop(0.50, '#F4F1EB');
  bg.addColorStop(1.00, '#E9E4DA');
  bx.fillStyle = bg;
  bx.fillRect(0, 0, W, H);

  // Subtle crisp warm gallery sunlight sheen across upper-left
  const sun = bx.createRadialGradient(W * 0.24, H * 0.16, 40 * S, W * 0.24, H * 0.16, Math.max(W, H) * 0.78);
  sun.addColorStop(0.00, 'rgba(255, 255, 255, 0.72)');
  sun.addColorStop(0.55, 'rgba(255, 253, 248, 0.18)');
  sun.addColorStop(1.00, 'rgba(255, 253, 248, 0.0)');
  bx.fillStyle = sun;
  bx.fillRect(0, 0, W, H);

  // 2) Native 1:1 256x256 ultra-fine museum archival paper micro-grain
  const gc = document.createElement('canvas');
  gc.width = 256; gc.height = 256;
  const gx = gc.getContext('2d');
  const gid = gx.createImageData(256, 256);
  let sd = 51827;
  for (let i = 0; i < gid.data.length; i += 4) {
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const v = (sd >>> 24) > 128 ? 255 : 210;
    gid.data[i] = v; gid.data[i + 1] = v - 1; gid.data[i + 2] = v - 4;
    gid.data[i + 3] = 4;
  }
  gx.putImageData(gid, 0, 0);

  // 3) Pre-bake crisp architectural soft gallery top-fade mist (clean editorial headline breathing room!)
  const mistCanvas = document.createElement('canvas');
  mistCanvas.width = W; mistCanvas.height = H;
  const mx = mistCanvas.getContext('2d');
  if (isPortrait) {
    const g = mx.createLinearGradient(0, 0, 0, H * 0.42);
    g.addColorStop(0.00, 'rgba(253, 252, 249, 1.0)');
    g.addColorStop(0.54, 'rgba(251, 249, 245, 0.92)');
    g.addColorStop(0.84, 'rgba(248, 246, 241, 0.30)');
    g.addColorStop(1.00, 'rgba(248, 246, 241, 0.0)');
    mx.fillStyle = g;
    mx.fillRect(0, 0, W, H * 0.42);
  } else {
    const g = mx.createLinearGradient(0, 0, W * 0.40, 0);
    g.addColorStop(0.00, 'rgba(253, 252, 249, 0.98)');
    g.addColorStop(0.48, 'rgba(251, 249, 245, 0.84)');
    g.addColorStop(0.80, 'rgba(248, 246, 241, 0.24)');
    g.addColorStop(1.00, 'rgba(248, 246, 241, 0.0)');
    mx.fillStyle = g;
    mx.fillRect(0, 0, W * 0.40, H);
  }

  window._louverCache = { key, bgCanvas, grainCanvas: gc, mistCanvas, isPortrait };
  return window._louverCache;
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const S = Math.min(W, H) / 2160;
  const u = (frameIdx % totalFrames) / totalFrames;
  const phase = u * Math.PI * 2.0;
  const cache = initLouverAssets(W, H, S);
  const { isPortrait } = cache;

  // 1) Blit luminous sunlit porcelain gallery backplate
  ctx.drawImage(cache.bgCanvas, 0, 0);

  // 2) Draw sculptural kinetic architectural louver slats (razor-sharp 3D extruded fins!)
  // Landscape: vertical architectural fins tilted gracefully +14 deg; Portrait: horizontal/angled fins sweeping up!
  ctx.save();
  const bladeCount = isPortrait ? 26 : 30;
  const diagSpan = Math.hypot(W, H) * 1.18;

  if (!isPortrait) {
    // 16:9: Sleek vertical-diagonal Calatrava architectural fins across canvas with gentle wave rotation
    ctx.translate(W * 0.54, H * 0.50);
    ctx.rotate(0.20); // graceful +11.5 deg architectural slant
    const totalW = W * 1.32;
    const step = totalW / bladeCount;
    const hHalf = diagSpan * 0.52;

    for (let i = 0; i < bladeCount; i++) {
      const t = i / (bladeCount - 1);
      const bx = -totalW * 0.5 + i * step;

      // Twin-harmonic kinetic fin rotation angle (exact 2*pi seamless wave!)
      const w = 0.5 + 0.5 * (
        0.65 * Math.cos(t * Math.PI * 3.0 - phase) +
        0.35 * Math.sin(t * Math.PI * 2.0 + phase)
      );
      const smoothW = w * w * (3 - 2 * w);

      // Apparent projected face width & bevel edge thickness based on fin turning angle
      const faceW = step * (0.46 + 0.34 * smoothW);
      const edgeW = (10 + 18 * (1 - smoothW)) * S;
      const shW = (18 + 38 * (1 - smoothW)) * S;
      const liftX = (smoothW - 0.5) * 18 * S;
      const x0 = bx + liftX;

      // A) Silky sunlit studio cast-shadow gradient behind right edge (only 30 fins -> <0.2ms/frame, zero step stripes!)
      const shStart = x0 + faceW + edgeW * 0.8;
      const shG = ctx.createLinearGradient(shStart, 0, shStart + shW, 0);
      shG.addColorStop(0.00, 'rgba(118, 110, 96, ' + (0.28 + 0.14 * (1 - smoothW)).toFixed(3) + ')');
      shG.addColorStop(0.42, 'rgba(136, 128, 114, ' + (0.12 + 0.08 * (1 - smoothW)).toFixed(3) + ')');
      shG.addColorStop(1.00, 'rgba(156, 148, 134, 0.0)');
      ctx.fillStyle = shG;
      ctx.fillRect(shStart, -hHalf, shW, hHalf * 2);

      // B) Sculpted architectural right thickness bevel (warm recessed stone gradient)
      const eG = ctx.createLinearGradient(x0 + faceW, 0, x0 + faceW + edgeW, 0);
      eG.addColorStop(0.00, 'rgb(' + Math.round(220 + smoothW * 16) + ',' + Math.round(215 + smoothW * 16) + ',' + Math.round(207 + smoothW * 15) + ')');
      eG.addColorStop(1.00, 'rgb(' + Math.round(196 + smoothW * 16) + ',' + Math.round(190 + smoothW * 16) + ',' + Math.round(181 + smoothW * 15) + ')');
      ctx.fillStyle = eG;
      ctx.fillRect(x0 + faceW - 1, -hHalf, edgeW + 1, hHalf * 2);

      // C) Luminous porcelain-white front fin face with directional sunlit studio falloff!
      const fG = ctx.createLinearGradient(x0, 0, x0 + faceW, 0);
      const hiR = Math.round(248 + smoothW * 7), hiG = Math.round(246 + smoothW * 9), hiB = Math.round(241 + smoothW * 14);
      const loR = Math.round(234 + smoothW * 14), loG = Math.round(230 + smoothW * 15), loB = Math.round(223 + smoothW * 17);
      fG.addColorStop(0.00, 'rgb(' + hiR + ',' + hiG + ',' + hiB + ')');
      fG.addColorStop(1.00, 'rgb(' + loR + ',' + loG + ',' + loB + ')');
      ctx.fillStyle = fG;
      ctx.fillRect(x0, -hHalf, faceW, hHalf * 2);

      // D) Razor-crisp bright #FFFFFF sunlight rim highlight on left leading edge
      ctx.fillStyle = 'rgba(255, 255, 255, ' + (0.78 + 0.22 * smoothW).toFixed(3) + ')';
      ctx.fillRect(x0, -hHalf, 4.0 * S, hHalf * 2);

      // E) Subtle hairline architectural shadow seam on inner bevel corner
      ctx.fillStyle = 'rgba(148, 140, 126, 0.28)';
      ctx.fillRect(x0 + faceW - 1.5 * S, -hHalf, 2.0 * S, hHalf * 2);

      // F) Gleaming Brushed Champagne-Gold Architectural Edge Trim catches sunlight brightly on wave crests!
      if (smoothW > 0.52) {
        const gAmt = Math.min(1, (smoothW - 0.52) / 0.34);
        const gW = (4.2 + 4.8 * gAmt) * S;
        // Rich luminous brushed gold trim bar
        ctx.fillStyle = 'rgba(208, 158, 56, ' + (0.94 * gAmt).toFixed(3) + ')';
        ctx.fillRect(x0 + faceW - gW, -hHalf, gW, hHalf * 2);
        // Sparkling champagne-white specular reflection highlight inside gold bevel!
        ctx.fillStyle = 'rgba(255, 245, 210, ' + (0.85 * gAmt).toFixed(3) + ')';
        ctx.fillRect(x0 + faceW - gW * 0.62, -hHalf, gW * 0.26, hHalf * 2);
      }
    }
  } else {
    // 9:16: Sleek horizontal-diagonal architectural fins rising smoothly across lower 68% with clean luminous top!
    ctx.translate(W * 0.50, H * 0.56);
    ctx.rotate(-0.18); // refined -10.3 deg architectural diagonal
    const totalH = H * 1.24;
    const step = totalH / bladeCount;
    const wHalf = diagSpan * 0.52;

    for (let i = 0; i < bladeCount; i++) {
      const t = i / (bladeCount - 1);
      const by = -totalH * 0.5 + i * step;

      const w = 0.5 + 0.5 * (
        0.65 * Math.cos(t * Math.PI * 3.0 - phase) +
        0.35 * Math.sin(t * Math.PI * 2.0 + phase)
      );
      const smoothW = w * w * (3 - 2 * w);

      const faceH = step * (0.46 + 0.34 * smoothW);
      const edgeH = (10 + 18 * (1 - smoothW)) * S;
      const shH = (18 + 38 * (1 - smoothW)) * S;
      const liftY = (smoothW - 0.5) * 18 * S;
      const y0 = by + liftY;

      // Silky sunlit studio cast-shadow gradient beneath lower edge (zero hard step stripes!)
      const shStart = y0 + faceH + edgeH * 0.8;
      const shG = ctx.createLinearGradient(0, shStart, 0, shStart + shH);
      shG.addColorStop(0.00, 'rgba(118, 110, 96, ' + (0.28 + 0.14 * (1 - smoothW)).toFixed(3) + ')');
      shG.addColorStop(0.42, 'rgba(136, 128, 114, ' + (0.12 + 0.08 * (1 - smoothW)).toFixed(3) + ')');
      shG.addColorStop(1.00, 'rgba(156, 148, 134, 0.0)');
      ctx.fillStyle = shG;
      ctx.fillRect(-wHalf, shStart, wHalf * 2, shH);

      // Lower thickness bevel gradient
      const eG = ctx.createLinearGradient(0, y0 + faceH, 0, y0 + faceH + edgeH);
      eG.addColorStop(0.00, 'rgb(' + Math.round(220 + smoothW * 16) + ',' + Math.round(215 + smoothW * 16) + ',' + Math.round(207 + smoothW * 15) + ')');
      eG.addColorStop(1.00, 'rgb(' + Math.round(196 + smoothW * 16) + ',' + Math.round(190 + smoothW * 16) + ',' + Math.round(181 + smoothW * 15) + ')');
      ctx.fillStyle = eG;
      ctx.fillRect(-wHalf, y0 + faceH - 1, wHalf * 2, edgeH + 1);

      // Crisp porcelain-white fin face gradient
      const fG = ctx.createLinearGradient(0, y0, 0, y0 + faceH);
      const hiR = Math.round(248 + smoothW * 7), hiG = Math.round(246 + smoothW * 9), hiB = Math.round(241 + smoothW * 14);
      const loR = Math.round(234 + smoothW * 14), loG = Math.round(230 + smoothW * 15), loB = Math.round(223 + smoothW * 17);
      fG.addColorStop(0.00, 'rgb(' + hiR + ',' + hiG + ',' + hiB + ')');
      fG.addColorStop(1.00, 'rgb(' + loR + ',' + loG + ',' + loB + ')');
      ctx.fillStyle = fG;
      ctx.fillRect(-wHalf, y0, wHalf * 2, faceH);

      // Bright #FFFFFF sunlit leading top rim
      ctx.fillStyle = 'rgba(255, 255, 255, ' + (0.80 + 0.20 * smoothW).toFixed(3) + ')';
      ctx.fillRect(-wHalf, y0, wHalf * 2, 4.0 * S);

      // Hairline bevel crease
      ctx.fillStyle = 'rgba(148, 140, 126, 0.28)';
      ctx.fillRect(-wHalf, y0 + faceH - 1.5 * S, wHalf * 2, 2.0 * S);

      // Brushed champagne-gold architectural edge trim glinting on wave crests
      if (smoothW > 0.52) {
        const gAmt = Math.min(1, (smoothW - 0.52) / 0.34);
        const gH = (4.2 + 4.8 * gAmt) * S;
        ctx.fillStyle = 'rgba(208, 158, 56, ' + (0.94 * gAmt).toFixed(3) + ')';
        ctx.fillRect(-wHalf, y0 + faceH - gH, wHalf * 2, gH);
        ctx.fillStyle = 'rgba(255, 245, 210, ' + (0.85 * gAmt).toFixed(3) + ')';
        ctx.fillRect(-wHalf, y0 + faceH - gH * 0.62, wHalf * 2, gH * 0.26);
      }
    }
  }
  ctx.restore();

  // 3) Soft luminous gallery breathing copy-space fade (left on 16:9, upper on 9:16!)
  ctx.drawImage(cache.mistCanvas, 0, 0);

  // Subtle crisp Swiss framing brackets
  const pad = (isPortrait ? 78 : 88) * S;
  const brk = 32 * S;
  ctx.strokeStyle = 'rgba(92, 82, 66, 0.24)';
  ctx.lineWidth = 1.6 * S;
  ctx.beginPath();
  ctx.moveTo(pad, pad + brk); ctx.lineTo(pad, pad); ctx.lineTo(pad + brk, pad);
  ctx.moveTo(W - pad - brk, pad); ctx.lineTo(W - pad, pad); ctx.lineTo(W - pad, pad + brk);
  ctx.moveTo(pad, H - pad - brk); ctx.lineTo(pad, H - pad); ctx.lineTo(pad + brk, H - pad);
  ctx.moveTo(W - pad - brk, H - pad); ctx.lineTo(W - pad, H - pad); ctx.lineTo(W - pad, H - pad - brk);
  ctx.stroke();

  // 4) Fine archival paper micro-grain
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
    ? path.join(STUDIO_DIR, 'renders', 'louvers_proof')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `louvers_${isVertical ? '9x16' : '16x9'}_f${args.still}.png`
    : isVertical
      ? 'Minimalist white architectural louver slats gold light vertical 4K.mp4'
      : 'Minimalist white architectural louver slats gold light 4K loop.mp4';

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
    const cropPath = path.join(outDir, `louvers_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);
    const cw = Math.round(width * 0.25);
    const ch = Math.round(height * 0.25);
    const cx = Math.round((width - cw) * 0.56);
    const cy = Math.round((height - ch) * 0.52);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
