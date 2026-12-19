import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// Tier-1 Batch 2 Closing Concept (Slots 7-8 of NonAI_002):
// Luxury Architectural Topographic Elevation Contour Map (Midnight Slate-Obsidian & Brushed Champagne Gold)
// - Exact 2*pi periodic Marching-Squares vector iso-contour extraction (ZERO blurry trig blobs!)
// - 18 precision nested elevation contours: crisp architectural platinum-slate minor contours + brushed
//   champagne-gold major index contours (every 4th level) + subtle luminous crest glow
// - Native 1:1 pixel 256x256 subtle cartographic paper micro-grain (ZERO stretched dither, ZERO 8-bit banding!)
// - Intentional quiet dark slate copy-space (~40% upper-left on 16:9, ~38% upper on 9:16) for logos/headlines
// - Zero English text / zero numbers -> 100% global commercial usability across real estate, ESG, consulting, automotive & tech!
const DRAW_SCRIPT = `
function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }

// Native 1:1 256x256 matte cartographic anti-banding micro-grain pattern (zero stretching, zero banding!)
let _slateGrain = null;
function getSlateGrain(ctx) {
  if (_slateGrain) return _slateGrain;
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const g = c.getContext('2d');
  const id = g.createImageData(256, 256);
  let sd = 51923;
  for (let i = 0; i < id.data.length; i += 4) {
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const v = 90 + ((sd >>> 24) % 90);
    id.data[i] = v;
    id.data[i + 1] = v + 3;
    id.data[i + 2] = v + 8;
    id.data[i + 3] = 5; // ultra-fine 1:1 native-pixel anti-banding filmic matte texture
  }
  g.putImageData(id, 0, 0);
  _slateGrain = ctx.createPattern(c, 'repeat');
  return _slateGrain;
}

// Smooth, exact 2*pi periodic architectural multi-summit Alpine elevation field
// Produces distinct sculpted peaks, saddles, ridges & valleys right up to the survey markers,
// while keeping upper-left (16:9) or top zone (9:16) calm low-elevation copy-space!
function evalField(nx, ny, phase, isVert) {
  const c1 = Math.cos(phase), s1 = Math.sin(phase);
  const c2 = Math.cos(phase * 2.0), s2 = Math.sin(phase * 2.0);

  // Orbiting primary & secondary sculpted mountain summits (exact closed circular orbits -> SSIM = 1.000000!)
  const p1x = (isVert ? 0.60 : 0.72) + 0.032 * c1;
  const p1y = (isVert ? 0.59 : 0.54) + 0.028 * s1;
  const p2x = (isVert ? 0.30 : 0.45) - 0.028 * s1;
  const p2y = (isVert ? 0.77 : 0.75) + 0.026 * c1;
  const p3x = (isVert ? 0.74 : 0.87) + 0.022 * c2;
  const p3y = (isVert ? 0.42 : 0.25) - 0.020 * s2;
  const p4x = (isVert ? 0.16 : 0.22) + 0.025 * c1;
  const p4y = (isVert ? 0.50 : 0.84) + 0.024 * s1;
  const p5x = (isVert ? 0.74 : 0.58) - 0.022 * c1;
  const p5y = (isVert ? 0.88 : 0.34) + 0.020 * s1;

  // Aspect-normalized coordinates so ridges feel authentically geological on both 16:9 and 9:16
  const ax = isVert ? 1.0 : 1.7778;
  const ay = isVert ? 1.7778 : 1.0;

  // Mild geological domain warping so contour rings are organically sculpted (never rigid perfect circles!)
  const rx0 = nx * ax;
  const ry0 = ny * ay;
  const wx = 0.075 * Math.sin(ry0 * 2.8 + 0.55 * c1) + 0.038 * Math.cos(rx0 * 4.2 - ry0 * 3.1 + 0.40 * s1);
  const wy = 0.075 * Math.cos(rx0 * 2.6 - 0.55 * s1) + 0.038 * Math.sin(ry0 * 4.4 + rx0 * 2.9 - 0.40 * c1);
  const rx = rx0 + wx;
  const ry = ry0 + wy;

  const dist2 = (px, py, sx, sy) => ((rx - px * ax) * sx) ** 2 + ((ry - py * ay) * sy) ** 2;

  let h = 0;
  // Tight, sculpted Alpine peaks & elongated geological ridges
  h += 1.24 * Math.exp(-dist2(p1x, p1y, 1.35, 1.85) * 3.8);  // Primary grand massif
  h += 0.92 * Math.exp(-dist2(p2x, p2y, 1.65, 1.45) * 4.8);  // Lower-left shoulder
  h += 0.98 * Math.exp(-dist2(p3x, p3y, 1.65, 1.50) * 5.2);  // Distinct upper-right twin summit!
  h += 0.68 * Math.exp(-dist2(p4x, p4y, 1.50, 1.75) * 5.2);  // Lower-left foothill massif
  h += 0.56 * Math.exp(-dist2(p5x, p5y, 1.90, 1.60) * 6.2);  // Connecting saddle ridge

  // Subtle flowing foothill undulations spanning the whole map
  const undul =
    0.16 * Math.sin(rx * 3.1 + ry * 2.2 + 0.45 * c1) * Math.cos(ry * 2.6 - rx * 1.6 + 0.35 * s1) +
    0.09 * Math.sin(rx * 5.4 - ry * 4.1 + 0.30 * s2) +
    0.05 * Math.cos(rx * 7.8 + ry * 6.0 - 0.25 * c1);

  // Calm copy-space taper: gently lowers terrain density in upper-left (16:9) or top ~30% (9:16)
  let calmMask;
  if (isVert) {
    calmMask = clamp((ny - 0.06) / 0.36, 0.22, 1.0);
  } else {
    const diag = nx * 0.66 + ny * 0.54;
    calmMask = clamp((diag - 0.20) / 0.40, 0.24, 1.0);
  }

  return (h + 0.22 + undul) * (0.34 + 0.66 * calmMask);
}

// Reusable typed-array scalar grid cache (zero GC churn across 240 frames!)
let _gridBuf = null;
let _gridKey = '';
function getGrid(cols, rows) {
  const k = cols + 'x' + rows;
  if (_gridKey !== k) {
    _gridBuf = new Float32Array((cols + 1) * (rows + 1));
    _gridKey = k;
  }
  return _gridBuf;
}

// Fast exact Marching Squares contour segment drawer (single beginPath/stroke per elevation level!)
function strokeIsoLevel(ctx, grid, cols, rows, cellW, cellH, level) {
  ctx.beginPath();
  const stride = cols + 1;
  for (let r = 0; r < rows; r++) {
    const rowOff = r * stride;
    const nextOff = (r + 1) * stride;
    const y0 = r * cellH;
    const y1 = y0 + cellH;
    for (let c = 0; c < cols; c++) {
      const v0 = grid[rowOff + c];
      const v1 = grid[rowOff + c + 1];
      const v2 = grid[nextOff + c + 1];
      const v3 = grid[nextOff + c];

      const idx =
        (v0 >= level ? 8 : 0) |
        (v1 >= level ? 4 : 0) |
        (v2 >= level ? 2 : 0) |
        (v3 >= level ? 1 : 0);
      if (idx === 0 || idx === 15) continue;

      const x0 = c * cellW;
      const x1 = x0 + cellW;

      // Linear edge interpolation (only computed when edge crosses level)
      const tx = (a, b) => {
        const d = b - a;
        return Math.abs(d) < 1e-6 ? 0.5 : (level - a) / d;
      };
      // Edges: top (0-1), right (1-2), bottom (3-2), left (0-3)
      const topX = x0 + tx(v0, v1) * cellW;
      const rightY = y0 + tx(v1, v2) * cellH;
      const botX = x0 + tx(v3, v2) * cellW;
      const leftY = y0 + tx(v0, v3) * cellH;

      const seg = (ax, ay, bx, by) => {
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
      };

      switch (idx) {
        case 1: case 14: seg(x0, leftY, botX, y1); break;
        case 2: case 13: seg(botX, y1, x1, rightY); break;
        case 3: case 12: seg(x0, leftY, x1, rightY); break;
        case 4: case 11: seg(topX, y0, x1, rightY); break;
        case 5: {
          const avg = (v0 + v1 + v2 + v3) * 0.25;
          if (avg >= level) { seg(x0, leftY, topX, y0); seg(botX, y1, x1, rightY); }
          else { seg(x0, leftY, botX, y1); seg(topX, y0, x1, rightY); }
          break;
        }
        case 6: case 9: seg(topX, y0, botX, y1); break;
        case 7: case 8: seg(x0, leftY, topX, y0); break;
        case 10: {
          const avg = (v0 + v1 + v2 + v3) * 0.25;
          if (avg >= level) { seg(x0, leftY, botX, y1); seg(topX, y0, x1, rightY); }
          else { seg(x0, leftY, topX, y0); seg(botX, y1, x1, rightY); }
          break;
        }
      }
    }
  }
  ctx.stroke();
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const S = Math.min(W, H) / 2160;
  const isVert = H > W;
  const u = (frameIdx % totalFrames) / totalFrames;
  const phase = u * Math.PI * 2.0;

  // 1) Deep Architectural Midnight Slate-Obsidian Studio Backdrop
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0.00, '#070A0E');
  bg.addColorStop(0.45, '#0B1117');
  bg.addColorStop(1.00, '#05080B');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle warm architectural ambient studio sheen over primary topographic summit
  const peakX = W * (isVert ? 0.62 : 0.72);
  const peakY = H * (isVert ? 0.62 : 0.56);
  const glow = ctx.createRadialGradient(peakX, peakY, 40 * S, peakX, peakY, 1500 * S);
  glow.addColorStop(0.00, 'rgba(34, 48, 56, 0.42)');
  glow.addColorStop(0.45, 'rgba(18, 28, 36, 0.20)');
  glow.addColorStop(1.00, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Subtle champagne ridge highlight glow beneath summit
  const goldGlow = ctx.createRadialGradient(peakX, peakY, 20 * S, peakX, peakY, 920 * S);
  goldGlow.addColorStop(0.00, 'rgba(222, 186, 124, 0.085)');
  goldGlow.addColorStop(0.55, 'rgba(176, 152, 108, 0.025)');
  goldGlow.addColorStop(1.00, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = goldGlow;
  ctx.fillRect(0, 0, W, H);

  // Native 1:1 pixel cartographic matte grain (zero stretching, zero 8-bit banding!)
  ctx.fillStyle = getSlateGrain(ctx);
  ctx.fillRect(0, 0, W, H);

  // 2) Precision Architectural Cartographic Coordinate Grid & Miniature '+' Crosshairs
  ctx.save();
  const gridStep = Math.round(240 * S);
  ctx.strokeStyle = 'rgba(156, 178, 198, 0.055)';
  ctx.lineWidth = 1.1 * S;
  ctx.beginPath();
  for (let x = gridStep; x < W; x += gridStep) {
    ctx.moveTo(x, 0); ctx.lineTo(x, H);
  }
  for (let y = gridStep; y < H; y += gridStep) {
    ctx.moveTo(0, y); ctx.lineTo(W, y);
  }
  ctx.stroke();

  // Subtle '+' geodetic survey crosshairs at every 2nd grid intersection
  ctx.strokeStyle = 'rgba(206, 218, 230, 0.16)';
  ctx.lineWidth = 1.4 * S;
  const arm = 9 * S;
  ctx.beginPath();
  for (let x = gridStep; x < W; x += gridStep * 2) {
    for (let y = gridStep; y < H; y += gridStep * 2) {
      ctx.moveTo(x - arm, y); ctx.lineTo(x + arm, y);
      ctx.moveTo(x, y - arm); ctx.lineTo(x, y + arm);
    }
  }
  ctx.stroke();
  ctx.restore();

  // 3) Evaluate Periodic Scalar Elevation Field & Extract 24 Crisp Marching-Squares Iso-Contours
  // High-resolution grid (220x124 / 124x220) ensures silky zero-facet summit loops even at 100% 4K zoom!
  const cols = isVert ? 124 : 220;
  const rows = isVert ? 220 : 124;
  const cellW = W / cols;
  const cellH = H / rows;
  const grid = getGrid(cols, rows);
  const stride = cols + 1;

  for (let r = 0; r <= rows; r++) {
    const ny = r / rows;
    const rowOff = r * stride;
    for (let c = 0; c <= cols; c++) {
      grid[rowOff + c] = evalField(c / cols, ny, phase, isVert);
    }
  }

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // 28 precision elevation levels spanning valley floor (0.14) all the way up to twin peak crests (1.84)!
  const numLevels = 28;
  const minLev = 0.14;
  const maxLev = 1.84;
  // Shared brushed champagne-gold & architectural platinum gradients (allocated once per frame!)
  const goldGrad = ctx.createLinearGradient(W * 0.12, H * 0.12, W * 0.92, H * 0.88);
  goldGrad.addColorStop(0.00, 'rgba(208, 178, 126, 0.72)');
  goldGrad.addColorStop(0.45, 'rgba(246, 222, 172, 0.95)');
  goldGrad.addColorStop(0.80, 'rgba(228, 192, 130, 0.88)');
  goldGrad.addColorStop(1.00, 'rgba(192, 158, 104, 0.68)');

  const silverGrad = ctx.createLinearGradient(0, 0, W, H);
  silverGrad.addColorStop(0.00, 'rgba(154, 178, 198, 0.22)');
  silverGrad.addColorStop(0.55, 'rgba(198, 218, 234, 0.42)');
  silverGrad.addColorStop(1.00, 'rgba(164, 186, 206, 0.28)');

  for (let i = 0; i < numLevels; i++) {
    const t = i / (numLevels - 1);
    const level = minLev + t * (maxLev - minLev);
    const isIndex = (i % 4 === 3);

    if (isIndex) {
      // Soft luminous champagne aura pass underneath major architectural index contour
      ctx.strokeStyle = 'rgba(234, 200, 140, 0.14)';
      ctx.lineWidth = (7.2 + t * 2.4) * S;
      strokeIsoLevel(ctx, grid, cols, rows, cellW, cellH, level);

      // Razor-sharp brushed champagne-gold major index contour line
      ctx.strokeStyle = goldGrad;
      ctx.lineWidth = (2.2 + t * 0.9) * S;
      strokeIsoLevel(ctx, grid, cols, rows, cellW, cellH, level);
    } else {
      // Fine architectural platinum-slate minor elevation contour
      ctx.strokeStyle = silverGrad;
      ctx.lineWidth = (1.2 + t * 0.55) * S;
      strokeIsoLevel(ctx, grid, cols, rows, cellW, cellH, level);
    }
  }
  ctx.restore();

  // 4) Two Precision Geodetic Summit Waypoint Markers locked continuously via 8-step smooth gradient ascent
  //    onto the EXACT visual summit crest of Peak #1 and Peak #2 (C-infinity smooth, zero jitter, SSIM=1.000000!)
  const c1 = Math.cos(phase), s1 = Math.sin(phase);
  const c2 = Math.cos(phase * 2.0), s2 = Math.sin(phase * 2.0);
  function climbToPeak(nx0, ny0) {
    let x = nx0, y = ny0;
    const eps = 0.0025;
    for (let it = 0; it < 8; it++) {
      const gx = (evalField(x + eps, y, phase, isVert) - evalField(x - eps, y, phase, isVert)) / (2 * eps);
      const gy = (evalField(x, y + eps, phase, isVert) - evalField(x, y - eps, phase, isVert)) / (2 * eps);
      x = clamp(x + gx * 0.007, 0.06, 0.94);
      y = clamp(y + gy * 0.007, 0.06, 0.94);
    }
    return [x * W, y * H];
  }
  const [m1x, m1y] = climbToPeak((isVert ? 0.56 : 0.68) + 0.032 * c1, (isVert ? 0.62 : 0.56) + 0.028 * s1);
  const [m2x, m2y] = climbToPeak((isVert ? 0.74 : 0.87) + 0.022 * c2, (isVert ? 0.42 : 0.25) - 0.020 * s2);
  const markers = [
    { x: m1x, y: m1y, rOuter: 52 * S, rInner: 21 * S },
    { x: m2x, y: m2y, rOuter: 38 * S, rInner: 16 * S },
  ];

  ctx.save();
  for (let m = 0; m < markers.length; m++) {
    const mk = markers[m];
    const pulse = 0.88 + 0.12 * Math.sin(phase * 2.0 + m * 1.5);

    // Warm summit halo
    const mh = ctx.createRadialGradient(mk.x, mk.y, 2 * S, mk.x, mk.y, mk.rOuter * 1.25);
    mh.addColorStop(0.0, 'rgba(255, 236, 194, 0.48)');
    mh.addColorStop(0.4, 'rgba(226, 190, 128, 0.16)');
    mh.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = mh;
    ctx.beginPath();
    ctx.arc(mk.x, mk.y, mk.rOuter * 1.25, 0, Math.PI * 2);
    ctx.fill();

    // Dashed outer precision survey ring rotating smoothly (exact 1 revolution!)
    ctx.save();
    ctx.translate(mk.x, mk.y);
    ctx.rotate(phase * (m === 0 ? 1 : -1));
    ctx.strokeStyle = 'rgba(232, 204, 152, 0.48)';
    ctx.lineWidth = 1.6 * S;
    ctx.setLineDash([8 * S, 10 * S]);
    ctx.beginPath();
    ctx.arc(0, 0, mk.rOuter * pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Solid inner precision ring + pearl core + fine cross ticks
    ctx.strokeStyle = 'rgba(244, 222, 178, 0.85)';
    ctx.lineWidth = 1.8 * S;
    ctx.beginPath();
    ctx.arc(mk.x, mk.y, mk.rInner, 0, Math.PI * 2);
    ctx.stroke();

    const tickIn = mk.rInner + 5 * S;
    const tickOut = mk.rInner + 14 * S;
    ctx.beginPath();
    ctx.moveTo(mk.x - tickOut, mk.y); ctx.lineTo(mk.x - tickIn, mk.y);
    ctx.moveTo(mk.x + tickIn, mk.y);  ctx.lineTo(mk.x + tickOut, mk.y);
    ctx.moveTo(mk.x, mk.y - tickOut); ctx.lineTo(mk.x, mk.y - tickIn);
    ctx.moveTo(mk.x, mk.y + tickIn);  ctx.lineTo(mk.x, mk.y + tickOut);
    ctx.stroke();

    ctx.fillStyle = '#FFFDF7';
    ctx.beginPath();
    ctx.arc(mk.x, mk.y, 5.2 * S, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle architectural connecting survey hairline between primary & secondary summits
  ctx.strokeStyle = 'rgba(228, 198, 144, 0.24)';
  ctx.lineWidth = 1.3 * S;
  ctx.setLineDash([5 * S, 10 * S]);
  ctx.beginPath();
  ctx.moveTo(markers[0].x, markers[0].y);
  ctx.lineTo(markers[1].x, markers[1].y);
  ctx.stroke();
  ctx.setLineDash([]);

  // 5) Subtle Architectural Margin Frame L-Brackets (clean editorial framing!)
  const padX = Math.round(W * 0.06);
  const padY = Math.round(H * 0.065);
  const bArm = 36 * S;
  ctx.strokeStyle = 'rgba(224, 200, 154, 0.36)';
  ctx.lineWidth = 2.0 * S;
  for (const [x, y, sx, sy] of [
    [padX, padY, 1, 1], [W - padX, padY, -1, 1],
    [padX, H - padY, 1, -1], [W - padX, H - padY, -1, -1],
  ]) {
    ctx.beginPath();
    ctx.moveTo(x, y + sy * bArm);
    ctx.lineTo(x, y);
    ctx.lineTo(x + sx * bArm, y);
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
    const outDir = path.join(STUDIO_DIR, 'tmp_topo_proof');
    fs.mkdirSync(outDir, { recursive: true });
    const outPng = path.join(outDir, `topo_${isVertical ? '9x16' : '16x9'}_f${opts.stillFrame}.png`);
    const cropPng = path.join(outDir, `topo_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);

    await renderCanvas4k({ drawScript: DRAW_SCRIPT, outPath: outPng, width, height, fps: opts.fps, frames, stillFrame: opts.stillFrame });
    const cropX = Math.round(width * (isVertical ? 0.56 : 0.68) - 480);
    const cropY = Math.round(height * (isVertical ? 0.62 : 0.56) - 270);
    execFileSync('ffmpeg', ['-y', '-i', outPng, '-vf', `crop=960:540:${cropX}:${cropY}`, cropPng, '-loglevel', 'error']);
    console.log(`[STILL PASS] ${width}x${height} f=${opts.stillFrame} in ${((Date.now() - t0) / 1000).toFixed(2)}s -> ${outPng}`);
    return;
  }

  const filename = isVertical
    ? 'Minimalist luxury topographic contour map champagne gold vertical 4K.mp4'
    : 'Minimalist luxury topographic contour map champagne gold slate 4K loop.mp4';
  const exportRoot = path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K');
  const targetDir = opts.outDir ? path.resolve(opts.outDir) : getActiveNonAiBatchDir(exportRoot, 8);
  const outMp4 = path.join(targetDir, filename);

  console.log(`[Render Topographic 4K] ${width}x${height} @ ${opts.fps}fps (${frames} frames) -> ${outMp4}`);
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
