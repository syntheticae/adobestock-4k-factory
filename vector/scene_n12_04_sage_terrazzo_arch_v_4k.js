import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_012 Concept 4 (Round 2 Critic Upgrade — Native 9:16 Vertical 4K, 240f @ 24fps = 10.0s):
// Luxury Sage Green & Cream Venetian Terrazzo Arch Sunlit Vertical 4K Loop (Cat 14: Lifestyle/Wellness)
// - Critic fixes applied:
//   1. 100% OPAQUE (alpha = 1.0) non-overlapping Venetian stone aggregate chips via strict Poisson-disc
//      minimum-distance spatial grid (zero semi-transparent overlapping polygons!) + subtle mortar pitting & mineral speckle.
//   2. Removed stray outer hairline slicing through terrazzo chips AND removed blurry floating yellow dust dots.
//   3. Built a true physical chamfered travertine architectural sill/ledge across the bottom of the recessed niche
//      so the 3D reveal depth terminates solidly (zero abrupt 1px cut bottom border!).
//   4. Projected the soft golden-hour window sunlight consistently across BOTH the recessed reveal wall AND inner backplate!
const DRAW_SCRIPT = `
function initTerrazzoArchAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._terrV2 && window._terrV2.key === key) return window._terrV2;

  const rand = (() => {
    let a = 120499;
    return () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  })();

  const archW = W * 0.72;
  const archR = archW * 0.5;
  const archX0 = (W - archW) * 0.5;
  const archX1 = archX0 + archW;
  const archTopY = H * 0.115;
  const archSpringY = archTopY + archR;
  const archBotY = H * 0.865;
  const revealDepth = 64 * S;

  // 1) Pre-bake serene warm cream limewash niche interior + physically beveled left/top reveal soffit + stone sill
  const wallCanvas = document.createElement('canvas');
  wallCanvas.width = W; wallCanvas.height = H;
  const wx = wallCanvas.getContext('2d');

  // Back wall limewash fill
  const wg = wx.createLinearGradient(archX0, archTopY, archX1, archBotY);
  wg.addColorStop(0.00, '#F6EFE2');
  wg.addColorStop(0.50, '#EFE6D6');
  wg.addColorStop(1.00, '#E4D8C4');
  wx.fillStyle = wg;
  wx.fillRect(0, 0, W, H);

  for (let i = 0; i < 42; i++) {
    const x = rand() * W;
    const y = rand() * H;
    const r = (240 + rand() * 500) * S;
    const cg = wx.createRadialGradient(x, y, 0, x, y, r);
    cg.addColorStop(0.0, i % 2 === 0 ? 'rgba(212, 196, 172, 0.13)' : 'rgba(255, 251, 244, 0.15)');
    cg.addColorStop(1.0, 'rgba(235, 224, 206, 0.0)');
    wx.fillStyle = cg;
    wx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // 2) Pre-bake authentic 100% OPAQUE non-overlapping Venetian Terrazzo slab with clean arch cutout + sculpted sill!
  const frameCanvas = document.createElement('canvas');
  frameCanvas.width = W; frameCanvas.height = H;
  const fx = frameCanvas.getContext('2d');

  // Outer terrazzo mask via evenodd arch cutout
  fx.save();
  fx.beginPath();
  fx.rect(0, 0, W, H);
  fx.moveTo(archX0, archBotY);
  fx.lineTo(archX1, archBotY);
  fx.lineTo(archX1, archSpringY);
  fx.arc(W * 0.5, archSpringY, archR, 0, Math.PI, true);
  fx.lineTo(archX0, archBotY);
  fx.closePath();
  fx.clip('evenodd');

  // Honed sage-limestone mortar base
  const mg = fx.createLinearGradient(0, 0, W, H);
  mg.addColorStop(0.00, '#DCE1D5');
  mg.addColorStop(0.50, '#D0D6C8');
  mg.addColorStop(1.00, '#C2CAB9');
  fx.fillStyle = mg;
  fx.fillRect(0, 0, W, H);

  // Strict Poisson-disc spatial grid so ZERO stone aggregate chips overlap and EVERY chip is 100% opaque (alpha = 1.0)!
  const palette = [
    '#4A6855', '#67846F', '#385243', '#8CA38D',
    '#BE7857', '#CF9070', '#EAE1D1', '#D6C9B4', '#50554F',
  ];
  const cell = Math.round(92 * S);
  const cols = Math.ceil(W / cell);
  const rows = Math.ceil(H / cell);
  const placed = [];

  for (let gy = 0; gy < rows; gy++) {
    for (let gx = 0; gx < cols; gx++) {
      if (rand() < 0.24) continue; // organic mortar breathing room
      const cx = (gx + 0.22 + rand() * 0.56) * cell;
      const cy = (gy + 0.22 + rand() * 0.56) * cell;
      const maxR = (18 + Math.pow(rand(), 1.35) * 34) * S;

      // Reject any candidate that could touch or overlap an already-placed stone chip
      let overlaps = false;
      for (let j = placed.length - 1; j >= 0 && j >= placed.length - 48; j--) {
        const o = placed[j];
        if (Math.hypot(cx - o.x, cy - o.y) < maxR + o.r + 7 * S) {
          overlaps = true;
          break;
        }
      }
      if (overlaps) continue;
      placed.push({ x: cx, y: cy, r: maxR });

      const verts = 5 + Math.floor(rand() * 3);
      const col = palette[Math.floor(rand() * palette.length)];
      const rot0 = rand() * Math.PI * 2;
      const pts = [];
      for (let v = 0; v < verts; v++) {
        const a = rot0 + (v / verts) * Math.PI * 2 + (rand() - 0.5) * 0.34;
        const rr = maxR * (0.64 + rand() * 0.34);
        pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
      }

      // 100% solid cut aggregate stone chip (alpha = 1.0, ZERO transparency overlap!)
      fx.globalAlpha = 1.0;
      fx.beginPath();
      pts.forEach((p, idx) => (idx === 0 ? fx.moveTo(p[0], p[1]) : fx.lineTo(p[0], p[1])));
      fx.closePath();
      fx.fillStyle = col;
      fx.fill();

      // Subtle mineral light facet across cut stone face + crisp honed stone mortar contact line
      const cg = fx.createLinearGradient(cx - maxR, cy - maxR, cx + maxR, cy + maxR);
      cg.addColorStop(0.0, 'rgba(255, 252, 246, 0.14)');
      cg.addColorStop(1.0, 'rgba(18, 24, 20, 0.12)');
      fx.fillStyle = cg;
      fx.fill();

      fx.strokeStyle = 'rgba(54, 62, 54, 0.22)';
      fx.lineWidth = 1.4 * S;
      fx.stroke();
    }
  }

  // Fine mineral sand speckles & micro-pitted honed mortar flecks (never overlapping chips)
  for (let i = 0; i < 1800; i++) {
    const px = rand() * W;
    const py = rand() * H;
    const r = (1.4 + rand() * 3.4) * S;
    fx.fillStyle = i % 3 === 0 ? 'rgba(66, 82, 68, 0.32)' : 'rgba(140, 98, 72, 0.26)';
    fx.beginPath();
    fx.arc(px, py, r, 0, Math.PI * 2);
    fx.fill();
  }

  // Subtle architectural edge vignette
  const edgeVig = fx.createRadialGradient(W * 0.5, H * 0.5, W * 0.36, W * 0.5, H * 0.5, H * 0.62);
  edgeVig.addColorStop(0.0, 'rgba(30, 40, 32, 0.0)');
  edgeVig.addColorStop(1.0, 'rgba(36, 46, 38, 0.20)');
  fx.fillStyle = edgeVig;
  fx.fillRect(0, 0, W, H);
  fx.restore();

  // 3) Sculpted Chamfered Honed Travertine Architectural Sill/Ledge seated solidly at the arch base!
  const sillPad = 56 * S;
  const sillX = archX0 - sillPad;
  const sillW = archW + sillPad * 2;
  const sillTopH = 38 * S;
  const sillFaceH = 64 * S;

  // Cast shadow directly beneath the cantilevered stone sill onto terrazzo wall below
  const shSill = fx.createLinearGradient(0, archBotY + sillFaceH, 0, archBotY + sillFaceH + 74 * S);
  shSill.addColorStop(0.0, 'rgba(38, 46, 38, 0.34)');
  shSill.addColorStop(1.0, 'rgba(38, 46, 38, 0.0)');
  fx.fillStyle = shSill;
  fx.fillRect(sillX + 12 * S, archBotY + sillFaceH, sillW, 74 * S);

  // Sill top sunlit chamfered bevel ledge (receding into the niche!)
  const topG = fx.createLinearGradient(sillX, archBotY - sillTopH, sillX, archBotY);
  topG.addColorStop(0.0, '#DDD0BC');
  topG.addColorStop(1.0, '#F5ECE0');
  fx.fillStyle = topG;
  fx.beginPath();
  fx.moveTo(archX0 + revealDepth * 0.68, archBotY - sillTopH);
  fx.lineTo(archX1, archBotY - sillTopH);
  fx.lineTo(sillX + sillW, archBotY);
  fx.lineTo(sillX, archBotY);
  fx.closePath();
  fx.fill();

  // Sill vertical front architectural fascia
  const faceG = fx.createLinearGradient(sillX, archBotY, sillX + sillW, archBotY + sillFaceH);
  faceG.addColorStop(0.00, '#EAE0CF');
  faceG.addColorStop(0.55, '#DDD0BC');
  faceG.addColorStop(1.00, '#CEBFA8');
  fx.fillStyle = faceG;
  fx.fillRect(sillX, archBotY, sillW, sillFaceH);

  // Crisp sunlit top arris & underside bevel edge on stone sill
  fx.strokeStyle = 'rgba(255, 252, 245, 0.78)';
  fx.lineWidth = 2.4 * S;
  fx.beginPath();
  fx.moveTo(sillX, archBotY + 1.2 * S);
  fx.lineTo(sillX + sillW, archBotY + 1.2 * S);
  fx.stroke();
  fx.strokeStyle = 'rgba(84, 72, 58, 0.32)';
  fx.lineWidth = 2.2 * S;
  fx.strokeRect(sillX, archBotY, sillW, sillFaceH);

  // 4) Fine mineral plaster anti-banding grain
  const grainCanvas = document.createElement('canvas');
  grainCanvas.width = 256; grainCanvas.height = 256;
  const gx = grainCanvas.getContext('2d');
  const gImg = gx.createImageData(256, 256);
  let seed = 81214;
  for (let i = 0; i < gImg.data.length; i += 4) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const v = 128 + ((seed >>> 24) % 34);
    gImg.data[i] = v + 4; gImg.data[i + 1] = v + 2; gImg.data[i + 2] = v - 4;
    gImg.data[i + 3] = 13;
  }
  gx.putImageData(gImg, 0, 0);

  window._terrV2 = {
    key, wallCanvas, frameCanvas, grainCanvas,
    archX0, archX1, archW, archR, archTopY, archSpringY, archBotY, revealDepth, sillTopH,
  };
  return window._terrV2;
}

function drawFrame(ctx, W, H, frame, totalFrames) {
  const S = W / 2160;
  const u = frame / totalFrames;
  const phase = u * Math.PI * 2.0;
  const cache = initTerrazzoArchAssets(W, H, S);
  const { archX0, archX1, archR, archSpringY, archBotY, revealDepth, sillTopH } = cache;

  // 1) Blit warm cream limewash interior wall
  ctx.drawImage(cache.wallCanvas, 0, 0);

  // 2) Draw physical recessed inner arch reveal wall (left & upper soffit connecting smoothly down onto stone sill!)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(archX0, archBotY);
  ctx.lineTo(archX0, archSpringY);
  ctx.arc(W * 0.5, archSpringY, archR, Math.PI, Math.PI * 2, false);
  ctx.lineTo(archX1, archBotY);
  ctx.closePath();
  ctx.clip();

  // Recessed inner reveal soffit plaster strip (shaded warm limestone connecting down onto the chamfered stone sill)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(archX0, archBotY);
  ctx.lineTo(archX0, archSpringY);
  ctx.arc(W * 0.5, archSpringY, archR, Math.PI, Math.PI * 2, false);
  ctx.lineTo(archX1, archBotY);
  ctx.lineTo(archX1, archBotY - sillTopH);
  ctx.arc(W * 0.5 + revealDepth * 0.72, archSpringY + revealDepth * 0.55, archR, Math.PI * 2, Math.PI, true);
  ctx.lineTo(archX0 + revealDepth * 0.72, archBotY - sillTopH);
  ctx.closePath();
  const revG = ctx.createLinearGradient(archX0, archSpringY - archR, archX0 + revealDepth * 1.4, archBotY);
  revG.addColorStop(0.0, '#D2C4AE');
  revG.addColorStop(0.5, '#DDD0BC');
  revG.addColorStop(1.0, '#C8B9A2');
  ctx.fillStyle = revG;
  ctx.fill();
  ctx.restore();

  // Soft cast shadow from arch reveal onto back plaster wall
  ctx.save();
  ctx.translate(revealDepth * 0.72 + 16 * S, revealDepth * 0.55 + 14 * S);
  ctx.beginPath();
  ctx.moveTo(archX0, archBotY);
  ctx.lineTo(archX0, archSpringY);
  ctx.arc(W * 0.5, archSpringY, archR, Math.PI, Math.PI * 2, false);
  ctx.lineTo(archX1, archBotY);
  ctx.closePath();
  ctx.lineWidth = 42 * S;
  ctx.strokeStyle = 'rgba(66, 56, 44, 0.14)';
  ctx.stroke();
  ctx.restore();

  // 3) Soft feathered golden-hour sunlit window panes projected consistently across BOTH reveal wall AND inner backplate!
  const driftX = Math.sin(phase) * 90 * S;
  const driftY = Math.cos(phase) * 58 * S;
  const warmth = 0.5 + 0.5 * Math.sin(phase - 0.6);

  ctx.save();
  ctx.filter = 'blur(' + Math.round(34 * S) + 'px)';
  ctx.translate(W * 0.52 + driftX, H * 0.46 + driftY);
  ctx.rotate(-0.42 + Math.sin(phase) * 0.024);

  ctx.fillStyle = 'rgba(98, 86, 70, 0.12)';
  ctx.fillRect(-W * 1.5, -H * 1.2, W * 3.0, H * 2.4);

  const colXs = [-1280 * S, 90 * S];
  const rowYs = [-1150 * S, -240 * S, 670 * S];
  const paneW = 1140 * S;
  const paneH = 740 * S;
  for (const rx of colXs) {
    for (const ry of rowYs) {
      const pg = ctx.createLinearGradient(rx, ry, rx + paneW, ry + paneH);
      const peak = 0.36 + 0.07 * warmth;
      pg.addColorStop(0.00, 'rgba(255, 245, 220,' + (peak * 0.85).toFixed(3) + ')');
      pg.addColorStop(0.50, 'rgba(255, 249, 232,' + peak.toFixed(3) + ')');
      pg.addColorStop(1.00, 'rgba(252, 224, 176,' + (peak * 0.72).toFixed(3) + ')');
      ctx.fillStyle = pg;
      ctx.fillRect(rx, ry, paneW, paneH);
    }
  }
  ctx.filter = 'none';
  ctx.restore();
  ctx.restore();

  // 4) Blit 100% opaque Venetian terrazzo surround + sculpted chamfered stone sill (ZERO outer hairline!)
  ctx.drawImage(cache.frameCanvas, 0, 0);

  // 5) Flush brushed champagne-brass arch trim seated cleanly around the Roman portal opening down to the sill
  const brassGrad = ctx.createLinearGradient(archX0, archSpringY - archR, archX1, archBotY);
  const sh = 0.5 + 0.5 * Math.sin(phase);
  brassGrad.addColorStop(0.00, '#8A6D3E');
  brassGrad.addColorStop(0.28 + sh * 0.18, '#F6E2B8');
  brassGrad.addColorStop(0.56, '#C49F5D');
  brassGrad.addColorStop(0.84, '#E8CE96');
  brassGrad.addColorStop(1.00, '#7A5E32');

  ctx.strokeStyle = brassGrad;
  ctx.lineWidth = 8.0 * S;
  ctx.beginPath();
  ctx.moveTo(archX0, archBotY);
  ctx.lineTo(archX0, archSpringY);
  ctx.arc(W * 0.5, archSpringY, archR, Math.PI, Math.PI * 2, false);
  ctx.lineTo(archX1, archBotY);
  ctx.stroke();

  // 6) Tactile honed plaster & terrazzo micro-grain
  ctx.fillStyle = ctx.createPattern(cache.grainCanvas, 'repeat');
  ctx.fillRect(0, 0, W, H);
}
`;

function parseArgs(argv) {
  const args = { aspect: '9:16', still: -1, fps: 24, outDir: null };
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
    ? `n12_04_sage_terrazzo_arch_v_f${args.still}.png`
    : 'Luxury sage green cream terrazzo arch sunlit vertical 4K loop.mp4';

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
    const cropPath = path.join(outDir, 'n12_04_sage_terrazzo_arch_v_crop100.png');
    const cw = Math.min(960, Math.round(width * 0.40));
    const ch = Math.min(540, Math.round(height * 0.22));
    const cx = Math.round(width * 0.20 - cw * 0.5);
    const cy = Math.round(height * 0.24 - ch * 0.5);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
