import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_005 Concept 1: Luxury AI Microchip & Golden Architectural Circuit Board Data Pathways
// - Swiss Horology x Silicon Wafer aesthetic (Midnight Obsidian + Brushed Champagne Gold + Emerald-Cyan)
// - Batch 4 Audit Rule #1 & #3: ENTIRE static PCB trace architecture, processor die, & via pads pre-baked
//   once onto bgCanvas; zero createLinearGradient() inside inner loops -> blazing ~80-95s local 4K!
// - Batch 3 Upgrade #1: 2-channel 256x256 dark matte obsidian grain @ alpha 7/255 (zero vertical banding!)
// - Zero English text/letters -> 100% global commercial usability; exact SSIM(f0, fN) = 1.000000 loop!
const DRAW_SCRIPT = `
function hash01(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function makePulseSprite(sz, rgbCore, rgbMid) {
  const c = document.createElement('canvas');
  c.width = sz; c.height = sz;
  const x = c.getContext('2d');
  const m = sz * 0.5;
  const g = x.createRadialGradient(m, m, 1, m, m, m);
  g.addColorStop(0.0, 'rgba(255, 252, 238, 1.0)');
  g.addColorStop(0.20, 'rgba(' + rgbCore + ', 0.90)');
  g.addColorStop(0.52, 'rgba(' + rgbMid + ', 0.26)');
  g.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  x.fillStyle = g;
  x.beginPath(); x.arc(m, m, m, 0, Math.PI * 2); x.fill();
  return c;
}

function polylineLength(pts) {
  let tot = 0;
  for (let i = 1; i < pts.length; i++) {
    tot += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
  }
  return tot;
}

function samplePolyline(pts, totalLen, frac) {
  const target = Math.max(0, Math.min(1, frac)) * totalLen;
  let acc = 0;
  for (let i = 1; i < pts.length; i++) {
    const dx = pts[i].x - pts[i - 1].x;
    const dy = pts[i].y - pts[i - 1].y;
    const seg = Math.hypot(dx, dy);
    if (acc + seg >= target && seg > 1e-5) {
      const t = (target - acc) / seg;
      return { x: pts[i - 1].x + dx * t, y: pts[i - 1].y + dy * t };
    }
    acc += seg;
  }
  return pts[pts.length - 1];
}

function initCircuitAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._circuitCache && window._circuitCache.key === key) return window._circuitCache;
  const isPortrait = H > W;
  const cx = W * 0.50;
  const cy = H * (isPortrait ? 0.52 : 0.52);

  // Build crisp 45-degree chamfered PCB bus traces radiating cleanly from all 4 sides of the central processor die!
  const dieHalf = (isPortrait ? 255 : 275) * S;
  const traces = [];
  const pinsPerSide = isPortrait ? 11 : 13;
  const pinSpan = dieHalf * 1.48;

  // Sides: 0=Right, 1=Left, 2=Bottom, 3=Top
  const dirs = [
    { dx: 1, dy: 0, px: 0, py: 1 },
    { dx: -1, dy: 0, px: 0, py: 1 },
    { dx: 0, dy: 1, px: 1, py: 0 },
    { dx: 0, dy: -1, px: 1, py: 0 },
  ];

  let tid = 0;
  for (let side = 0; side < 4; side++) {
    const d = dirs[side];
    for (let p = 0; p < pinsPerSide; p++) {
      tid++;
      const frac = (p / (pinsPerSide - 1)) - 0.5; // -0.5..0.5
      const offset = frac * pinSpan;
      const sx = cx + d.dx * (dieHalf + 26 * S) + d.px * offset;
      const sy = cy + d.dy * (dieHalf + 26 * S) + d.py * offset;

      // Determine how far this bus reaches cleanly toward canvas edge (longer along primary axis!)
      const maxReach = (side < 2 ? (W * 0.50 - dieHalf) : (H * 0.50 - dieHalf));
      const absF = Math.abs(frac);
      const seg1 = (75 + (0.55 - absF) * 180 + 55 * hash01(tid * 13.3)) * S;
      const diagSign = frac >= 0 ? 1 : -1;
      // Fan outward at exact 45 degrees so parallel traces stay razor-clean without ugly tangles!
      const diagLen = (90 + absF * (isPortrait && side >= 2 ? 420 : 540) + 45 * hash01(tid * 17.7)) * S;
      const seg2 = Math.max(120 * S, maxReach * (0.48 + 0.44 * hash01(tid * 23.1)) - seg1 - diagLen * 0.7);

      const p0 = { x: sx, y: sy };
      const p1 = { x: sx + d.dx * seg1, y: sy + d.dy * seg1 };
      const p2 = {
        x: p1.x + (d.dx + d.px * diagSign * 0.92) * diagLen * 0.72,
        y: p1.y + (d.dy + d.py * diagSign * 0.92) * diagLen * 0.72,
      };
      const p3 = {
        x: p2.x + d.dx * seg2,
        y: p2.y + d.dy * seg2,
      };

      // Optional secondary 45-degree precision jog near far terminal
      const pts = [p0, p1, p2, p3];
      if (hash01(tid * 31.1) > 0.48) {
        const jog = (58 + 75 * hash01(tid * 37.9)) * S;
        const p4 = {
          x: p3.x + (d.dx + d.px * diagSign * 0.92) * jog * 0.72,
          y: p3.y + (d.dy + d.py * diagSign * 0.92) * jog * 0.72,
        };
        const p5 = { x: p4.x + d.dx * (110 + 130 * hash01(tid * 41.3)) * S, y: p4.y + d.dy * (110 + 130 * hash01(tid * 41.3)) * S };
        pts.push(p4, p5);
      }

      const len = polylineLength(pts);
      const isHero = (p % 3 === 1);
      const isCyan = !isHero && (p % 4 === 0);
      traces.push({
        pts,
        len,
        isHero,
        isCyan,
        inward: (p % 2 === 1),
        phaseOff: hash01(tid * 53.7),
        speedMult: isHero ? 2 : 1,
        hasPulse: isHero || isCyan || (p % 2 === 0),
      });
    }
  }

  // 1) Pre-bake entire static PCB wafer, grid, traces, via pads & brushed processor die ONCE!
  const bgCanvas = document.createElement('canvas');
  bgCanvas.width = W; bgCanvas.height = H;
  const bx = bgCanvas.getContext('2d');

  // Deep midnight carbon-obsidian radial studio lighting
  const bg = bx.createRadialGradient(cx, cy, 40 * S, cx, cy, Math.hypot(W, H) * 0.66);
  bg.addColorStop(0.0, '#141D2E');
  bg.addColorStop(0.36, '#0B101B');
  bg.addColorStop(0.74, '#060A11');
  bg.addColorStop(1.0, '#030509');
  bx.fillStyle = bg;
  bx.fillRect(0, 0, W, H);

  // Subtle golden architectural core glow behind central quantum die
  const cg = bx.createRadialGradient(cx, cy, dieHalf * 0.2, cx, cy, dieHalf * 3.2);
  cg.addColorStop(0.0, 'rgba(226, 182, 92, 0.16)');
  cg.addColorStop(0.45, 'rgba(52, 186, 168, 0.055)');
  cg.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  bx.fillStyle = cg;
  bx.fillRect(0, 0, W, H);

  // Quiet silicon wafer micro-grid
  const gStep = Math.round(120 * S);
  bx.strokeStyle = 'rgba(132, 160, 198, 0.045)';
  bx.lineWidth = 1.1 * S;
  bx.beginPath();
  for (let gx = (W % gStep) * 0.5; gx < W; gx += gStep) { bx.moveTo(gx, 0); bx.lineTo(gx, H); }
  for (let gy = (H % gStep) * 0.5; gy < H; gy += gStep) { bx.moveTo(0, gy); bx.lineTo(W, gy); }
  bx.stroke();

  // Pre-bake all 45-degree chamfered PCB bus traces & via contact pads onto bgCanvas!
  bx.lineCap = 'round';
  bx.lineJoin = 'round';
  for (const tr of traces) {
    bx.strokeStyle = tr.isHero
      ? 'rgba(214, 174, 92, 0.44)'
      : tr.isCyan
        ? 'rgba(72, 196, 178, 0.34)'
        : 'rgba(128, 154, 192, 0.24)';
    bx.lineWidth = (tr.isHero ? 3.2 : 2.1) * S;
    bx.beginPath();
    bx.moveTo(tr.pts[0].x, tr.pts[0].y);
    for (let k = 1; k < tr.pts.length; k++) bx.lineTo(tr.pts[k].x, tr.pts[k].y);
    bx.stroke();

    // Crisp metallic circular via contact pad at start & end of each trace
    const endPt = tr.pts[tr.pts.length - 1];
    const startPt = tr.pts[0];
    for (const pt of [startPt, endPt]) {
      bx.fillStyle = '#090E18';
      bx.strokeStyle = tr.isHero ? 'rgba(232, 194, 114, 0.72)' : tr.isCyan ? 'rgba(92, 220, 198, 0.62)' : 'rgba(148, 174, 212, 0.44)';
      bx.lineWidth = 2.0 * S;
      bx.beginPath(); bx.arc(pt.x, pt.y, (tr.isHero ? 8.5 : 6.2) * S, 0, Math.PI * 2); bx.fill(); bx.stroke();
    }
  }

  // Pre-bake luxury Swiss-precision Central Quantum Processor Die (chamfered octagonal silicon housing!)
  function chamferRectPath(g, x, y, half, ch) {
    g.beginPath();
    g.moveTo(x - half + ch, y - half);
    g.lineTo(x + half - ch, y - half);
    g.lineTo(x + half, y - half + ch);
    g.lineTo(x + half, y + half - ch);
    g.lineTo(x + half - ch, y + half);
    g.lineTo(x - half + ch, y + half);
    g.lineTo(x - half, y + half - ch);
    g.lineTo(x - half, y - half + ch);
    g.closePath();
  }

  // Outer titanium housing
  const dieGrad = bx.createLinearGradient(cx - dieHalf, cy - dieHalf, cx + dieHalf, cy + dieHalf);
  dieGrad.addColorStop(0.0, '#1D273B');
  dieGrad.addColorStop(0.5, '#0F1624');
  dieGrad.addColorStop(1.0, '#080C15');
  chamferRectPath(bx, cx, cy, dieHalf, 38 * S);
  bx.fillStyle = dieGrad;
  bx.fill();
  bx.strokeStyle = 'rgba(226, 186, 106, 0.78)';
  bx.lineWidth = 3.2 * S;
  bx.stroke();

  // Secondary recessed brushed gold inner frame
  chamferRectPath(bx, cx, cy, dieHalf * 0.80, 26 * S);
  bx.fillStyle = '#0A101B';
  bx.fill();
  bx.strokeStyle = 'rgba(162, 186, 222, 0.34)';
  bx.lineWidth = 1.8 * S;
  bx.stroke();

  // Inner neural silicon matrix grid inside the processor core (zero text!)
  const matHalf = dieHalf * 0.56;
  const cells = 7;
  const cellStep = (matHalf * 2) / cells;
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      const mx = cx - matHalf + (c + 0.5) * cellStep;
      const my = cy - matHalf + (r + 0.5) * cellStep;
      const isCenter = Math.abs(r - 3) <= 1 && Math.abs(c - 3) <= 1;
      bx.fillStyle = isCenter ? 'rgba(224, 182, 98, 0.24)' : 'rgba(116, 146, 188, 0.12)';
      bx.strokeStyle = isCenter ? 'rgba(240, 206, 130, 0.62)' : 'rgba(136, 166, 208, 0.24)';
      bx.lineWidth = 1.4 * S;
      const bsz = cellStep * 0.68;
      bx.fillRect(mx - bsz * 0.5, my - bsz * 0.5, bsz, bsz);
      bx.strokeRect(mx - bsz * 0.5, my - bsz * 0.5, bsz, bsz);
    }
  }

  // Subtle architectural corner brackets
  const pad = (isPortrait ? 76 : 86) * S;
  const brk = 32 * S;
  bx.strokeStyle = 'rgba(222, 186, 114, 0.28)';
  bx.lineWidth = 1.8 * S;
  bx.beginPath();
  bx.moveTo(pad, pad + brk); bx.lineTo(pad, pad); bx.lineTo(pad + brk, pad);
  bx.moveTo(W - pad - brk, pad); bx.lineTo(W - pad, pad); bx.lineTo(W - pad, pad + brk);
  bx.moveTo(pad, H - pad - brk); bx.lineTo(pad, H - pad); bx.lineTo(pad + brk, H - pad);
  bx.moveTo(W - pad - brk, H - pad); bx.lineTo(W - pad, H - pad); bx.lineTo(W - pad, H - pad - brk);
  bx.stroke();

  // 2) Batch 3 Audit Upgrade #1: 2-channel 256x256 dark matte obsidian grain @ alpha 7/255!
  const gc = document.createElement('canvas');
  gc.width = 256; gc.height = 256;
  const gx = gc.getContext('2d');
  const gid = gx.createImageData(256, 256);
  let sd = 66109;
  for (let i = 0; i < gid.data.length; i += 4) {
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const v1 = (sd >>> 24) > 128 ? 255 : 0;
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const v2 = (sd >>> 24) > 128 ? 255 : 0;
    gid.data[i] = v1; gid.data[i + 1] = Math.round((v1 + v2) * 0.5); gid.data[i + 2] = v2;
    gid.data[i + 3] = 7;
  }
  gx.putImageData(gid, 0, 0);

  window._circuitCache = {
    key,
    bgCanvas,
    grainCanvas: gc,
    cx, cy, dieHalf, traces,
    pulseGold: makePulseSprite(Math.round(58 * S), '252, 224, 150', '224, 174, 76'),
    pulseCyan: makePulseSprite(Math.round(52 * S), '128, 246, 218', '52, 206, 178'),
    coreHalo: makePulseSprite(Math.round(420 * S), '248, 218, 142', '214, 166, 72'),
  };
  return window._circuitCache;
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const S = Math.min(W, H) / 2160;
  const u = (frameIdx % totalFrames) / totalFrames;
  const phase = u * Math.PI * 2.0;
  const cache = initCircuitAssets(W, H, S);

  // 1) Blit pre-baked silicon wafer + PCB traces + central processor die (instant!)
  ctx.drawImage(cache.bgCanvas, 0, 0);

  // 2) Breathing golden neural energy core halo & expanding quantum telemetry ring
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const corePulse = 0.65 + 0.35 * Math.cos(phase * 2.0);
  ctx.globalAlpha = 0.24 + 0.16 * corePulse;
  const hSz = cache.coreHalo.width * (0.94 + 0.12 * corePulse);
  ctx.drawImage(cache.coreHalo, cache.cx - hSz * 0.5, cache.cy - hSz * 0.5, hSz, hSz);

  // Crisp glowing inner core reticle pulse
  ctx.globalAlpha = 1.0;
  ctx.strokeStyle = 'rgba(252, 224, 152, ' + (0.40 + 0.42 * corePulse).toFixed(3) + ')';
  ctx.lineWidth = 3.0 * S;
  const cBox = cache.dieHalf * 0.24;
  ctx.strokeRect(cache.cx - cBox, cache.cy - cBox, cBox * 2, cBox * 2);

  // 3) Luminous data pulses racing along 45-degree PCB traces (NO createLinearGradient in loop!)
  ctx.lineCap = 'round';
  const trailSegs = 6;
  const trailLen = 0.14;
  for (let i = 0; i < cache.traces.length; i++) {
    const tr = cache.traces[i];
    if (!tr.hasPulse) continue;
    let tHead = (u * tr.speedMult + tr.phaseOff) % 1.0;
    if (tr.inward) tHead = 1.0 - tHead;
    const endFade = Math.sin(tHead * Math.PI);
    if (endFade < 0.04) continue;

    const dirSign = tr.inward ? 1 : -1;
    for (let s = 0; s < trailSegs; s++) {
      const f0 = Math.max(0, Math.min(1, tHead + dirSign * (trailLen * (s + 1)) / trailSegs));
      const f1 = Math.max(0, Math.min(1, tHead + dirSign * (trailLen * s) / trailSegs));
      if (Math.abs(f1 - f0) < 1e-4) continue;
      const p0 = samplePolyline(tr.pts, tr.len, f0);
      const p1 = samplePolyline(tr.pts, tr.len, f1);
      const wFrac = 1 - s / trailSegs;
      ctx.strokeStyle = tr.isCyan
        ? 'rgba(116, 246, 214, ' + (0.86 * wFrac * wFrac * endFade).toFixed(3) + ')'
        : 'rgba(252, 222, 146, ' + (0.92 * wFrac * wFrac * endFade).toFixed(3) + ')';
      ctx.lineWidth = (2.2 + 3.4 * wFrac) * S;
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.stroke();
    }

    const head = samplePolyline(tr.pts, tr.len, tHead);
    const sp = tr.isCyan ? cache.pulseCyan : cache.pulseGold;
    const sz = sp.width * (0.78 + 0.30 * endFade);
    ctx.globalAlpha = Math.min(1, endFade * 1.25);
    ctx.drawImage(sp, head.x - sz * 0.5, head.y - sz * 0.5, sz, sz);
  }
  ctx.restore();

  // 4) Native 1:1 256x256 2-channel matte obsidian grain @ alpha 7/255 (zero vertical banding!)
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
    ? path.join(STUDIO_DIR, 'renders', 'circuit_proof')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `circuit_${isVertical ? '9x16' : '16x9'}_f${args.still}.png`
    : isVertical
      ? 'Minimalist luxury AI microchip gold circuit board vertical 4K.mp4'
      : 'Minimalist luxury AI microchip gold circuit board dark 4K loop.mp4';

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
    const cropPath = path.join(outDir, `circuit_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);
    const cw = Math.round(width * 0.25);
    const ch = Math.round(height * 0.25);
    const cx = Math.round((width - cw) * 0.50);
    const cy = Math.round((height - ch) * 0.52);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

