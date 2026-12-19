import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_009 Concept 2 (v2 PRO): Minimalist Crisp White Sculpted Origami Geometric Facets & Gold Crest Wave 4K Loop
// - Perennial #1 Adobe Stock corporate keynote, clean-tech & architectural white low-poly relief bestseller (Cat 8)
// - True alternating origami pleat peaks + travelling 3D wave -> EVERY adjacent triangle tilts at a distinct physical angle!
// - Anti-Blowout Gallery Dual-Light Calibration: sunlit alabaster facets (#FCFBF8) vs sculpted architectural sky-porcelain
//   shadow planes (#CFD9E6) -> crisp readable 3D relief across 100% of frame (ZERO washed-out white blobs, ZERO muddy grey!)
// - Cohesive diagonal brushed champagne-gold architectural crest shimmer wave (replaces stray disconnected lines!)
// - Same-color seam-seal stroke eliminates 1px anti-aliasing canvas gaps -> 100% razor-sharp 4K vector geometry!
// - Exact 2*pi periodic travelling 3D wave -> SSIM(f0, f240) = 1.000000
const DRAW_SCRIPT = `
function hash01(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function initOrigamiAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._oriCache && window._oriCache.key === key) return window._oriCache;
  const isPortrait = H > W;

  const cols = isPortrait ? 9 : 15;
  const rows = isPortrait ? 15 : 9;
  const padX = (W / cols) * 1.18;
  const padY = (H / rows) * 1.18;
  const stepX = (W + padX * 2) / cols;
  const stepY = (H + padY * 2) / rows;

  const pts = [];
  for (let r = 0; r <= rows; r++) {
    for (let c = 0; c <= cols; c++) {
      const idx = r * (cols + 1) + c;
      const isEdge = r === 0 || r === rows || c === 0 || c === cols;
      const jx = isEdge ? 0 : (hash01(idx * 17.3 + 5.1) - 0.5) * stepX * 0.34;
      const jy = isEdge ? 0 : (hash01(idx * 29.7 + 11.9) - 0.5) * stepY * 0.34;
      const bx = -padX + c * stepX + jx;
      const by = -padY + r * stepY + jy;
      // Alternating physical origami pleat peak/valley base height ensures crisp faceted 3D tilt everywhere!
      const pleatSign = ((r + c) % 2 === 0 ? 1 : -1);
      pts.push({
        bx, by,
        nx: bx / W,
        ny: by / H,
        pleat: pleatSign * (0.68 + 0.36 * hash01(idx * 37.7)),
        ph1: hash01(idx * 41.1) * Math.PI * 2,
        ampScale: 0.80 + 0.38 * hash01(idx * 53.7),
      });
    }
  }

  // Alternating origami diamond-pleat triangles + unique edge list for clean cohesive bevel highlights
  const tris = [];
  const edgeMap = new Map();
  const edges = [];
  const addEdge = (a, b) => {
    const lo = a < b ? a : b, hi = a < b ? b : a;
    const k = lo * 1000 + hi;
    if (!edgeMap.has(k)) { edgeMap.set(k, true); edges.push([lo, hi]); }
  };

  const stride = cols + 1;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const i00 = r * stride + c;
      const i10 = i00 + 1;
      const i01 = i00 + stride;
      const i11 = i01 + 1;
      const pair = (r + c) % 2 === 0
        ? [[i00, i10, i11], [i00, i11, i01]]
        : [[i00, i10, i01], [i10, i11, i01]];
      for (const t of pair) {
        tris.push(t);
        addEdge(t[0], t[1]); addEdge(t[1], t[2]); addEdge(t[2], t[0]);
      }
    }
  }

  // Crisp light archival micro-grain (preserves subtle facet gradients under H.264 compression!)
  const gc = document.createElement('canvas');
  gc.width = 256; gc.height = 256;
  const gx = gc.getContext('2d');
  const gid = gx.createImageData(256, 256);
  let sd = 61427;
  for (let i = 0; i < gid.data.length; i += 4) {
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const v = (sd >>> 24) > 128 ? 255 : 220;
    gid.data[i] = v; gid.data[i + 1] = v; gid.data[i + 2] = v - 2;
    gid.data[i + 3] = 4;
  }
  gx.putImageData(gid, 0, 0);

  // Calibrated raking studio key light (angled ~38 deg from upper-left so origami planes cast crisp directional contrast!)
  const norm = (x, y, z) => { const m = Math.hypot(x, y, z); return [x / m, y / m, z / m]; };
  const L1 = norm(-0.68, -0.58, 0.45); // Raking warm architectural sunlight
  const L2 = norm( 0.72,  0.48, 0.50); // Crisp luminous cool gallery sky bounce
  const H1 = norm(L1[0], L1[1], L1[2] + 1.0);

  const vx = new Float32Array(pts.length);
  const vy = new Float32Array(pts.length);
  const vz = new Float32Array(pts.length);

  window._oriCache = { key, pts, tris, edges, vx, vy, vz, L1, L2, H1, grainCanvas: gc };
  return window._oriCache;
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const S = Math.min(W, H) / 2160;
  const u = (frameIdx % totalFrames) / totalFrames;
  const phase = u * Math.PI * 2.0;
  const cache = initOrigamiAssets(W, H, S);
  const { pts, tris, edges, vx, vy, vz, L1, L2, H1 } = cache;

  // 1) Evaluate 3D origami vertex heights: persistent folded pleats + travelling sculptural wave (exact 2*pi loop!)
  const pleatAmp = 82 * S;
  const waveAmp = 155 * S;
  const parallax = 0.16;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    // Smooth periodic diagonal wave + secondary cross-ripple + persistent architectural origami diamond pleat!
    const w1 = Math.sin(p.nx * 5.0 + p.ny * 3.6 - phase);
    const w2 = Math.cos(p.nx * 3.2 - p.ny * 4.4 + phase) * 0.45;
    const breathe = 0.84 + 0.24 * Math.sin(phase + p.ph1);
    const z = p.pleat * pleatAmp * breathe + (w1 + w2) * waveAmp * p.ampScale;
    vz[i] = z;
    vx[i] = p.bx + z * parallax * (p.nx - 0.5) * 0.35 + Math.cos(phase + p.ph1) * 7.5 * S;
    vy[i] = p.by + z * parallax * (p.ny - 0.5) * 0.35 + Math.sin(phase + p.ph1) * 6.0 * S;
  }

  ctx.fillStyle = '#EEF2F7';
  ctx.fillRect(0, 0, W, H);

  // 2) Shade & rasterize every 3D origami facet with razor-crisp sculptural plane separation (ZERO white-out blowout!)
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  for (let t = 0; t < tris.length; t++) {
    const [ia, ib, ic] = tris[t];
    const ax = vx[ia], ay = vy[ia], az = vz[ia];
    const bx = vx[ib], by = vy[ib], bz = vz[ib];
    const cx = vx[ic], cy = vy[ic], cz = vz[ic];

    // True 3D surface normal
    const e1x = bx - ax, e1y = by - ay, e1z = bz - az;
    const e2x = cx - ax, e2y = cy - ay, e2z = cz - az;
    let nx = e1y * e2z - e1z * e2y;
    let ny = e1z * e2x - e1x * e2z;
    let nz = e1x * e2y - e1y * e2x;
    if (nz < 0) { nx = -nx; ny = -ny; nz = -nz; }
    const inv = 1.0 / (Math.hypot(nx, ny, nz) || 1.0);
    nx *= inv; ny *= inv; nz *= inv;

    // Raking dual-light gallery shading: calibrated strictly inside [202..253] so EVERY facet stays crisp & visible!
    const d1 = Math.max(0, nx * L1[0] + ny * L1[1] + nz * L1[2]);
    const d2 = Math.max(0, nx * L2[0] + ny * L2[1] + nz * L2[2]);
    const ndh = Math.max(0, nx * H1[0] + ny * H1[1] + nz * H1[2]);
    const spec = Math.pow(ndh, 20);

    // Subtle elevation warmth lift on high peaks vs airy cool sky-porcelain tint in folded valleys
    const avgZ = (az + bz + cz) / (3 * (pleatAmp + waveAmp));
    const elev = Math.max(-1, Math.min(1, avgZ));

    // Warm ivory key + crisp sky-blue gallery shadow -> sculptural luxury museum alabaster!
    const r = Math.max(198, Math.min(254, Math.round(196 + d1 * 48 + d2 * 10 + spec * 18 + elev * 6)));
    const g = Math.max(204, Math.min(254, Math.round(203 + d1 * 42 + d2 * 12 + spec * 16 + elev * 5)));
    const b = Math.max(214, Math.min(254, Math.round(215 + d1 * 30 + d2 * 18 + spec * 10 + elev * 3)));
    const col = 'rgb(' + r + ',' + g + ',' + b + ')';

    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(bx, by);
    ctx.lineTo(cx, cy);
    ctx.closePath();
    ctx.fillStyle = col;
    ctx.fill();
    // Exact same-color 1.45px seam seal eliminates anti-aliasing subpixel hairline gaps!
    ctx.strokeStyle = col;
    ctx.lineWidth = 1.45 * S;
    ctx.stroke();
  }

  // 3) Crisp architectural fold-crease micro-bevels + cohesive flowing diagonal champagne-gold crest shimmer wave!
  // Every edge gets ultra-clean white/cool micro-bevel definition; edges gliding through the sinusoidal wave crest
  // illuminate smoothly in continuous brushed champagne-gold (ZERO stray disconnected lines!).
  for (let i = 0; i < edges.length; i++) {
    const [ia, ib] = edges[i];
    const x1 = vx[ia], y1 = vy[ia], z1 = vz[ia];
    const x2 = vx[ib], y2 = vy[ib], z2 = vz[ib];
    const mx = (x1 + x2) * 0.5 / W;
    const my = (y1 + y2) * 0.5 / H;
    const mz = (z1 + z2) * 0.5;

    // Subtle crisp architectural origami fold crease highlight/shadow
    if (mz > 12 * S) {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.62)';
      ctx.lineWidth = 1.55 * S;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    } else {
      ctx.strokeStyle = 'rgba(136, 154, 180, 0.16)';
      ctx.lineWidth = 1.15 * S;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    }

    // Cohesive travelling diagonal champagne-gold light-crest wave (exact 2*pi periodic!)
    const crestWave = Math.sin(mx * 5.0 + my * 3.6 - phase);
    if (crestWave > 0.62 && mz > 18 * S) {
      const t = Math.pow((crestWave - 0.62) / 0.38, 1.35);
      const a = Math.min(0.76, t * 0.80);
      // Warm champagne sheen halo + crisp hairline gold architectural inlay
      ctx.strokeStyle = 'rgba(218, 170, 68, ' + (a * 0.32).toFixed(3) + ')';
      ctx.lineWidth = 6.2 * S;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();

      ctx.strokeStyle = 'rgba(214, 162, 56, ' + a.toFixed(3) + ')';
      ctx.lineWidth = 2.1 * S;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    }
  }

  // 4) Fine luminous specular crest vertex glints on peak gold intersections (subtle architectural jewelry touch!)
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const cw = Math.sin(p.nx * 5.0 + p.ny * 3.6 - phase);
    if (cw > 0.78 && vz[i] > 42 * S) {
      const ga = Math.pow((cw - 0.78) / 0.22, 1.2) * 0.85;
      ctx.fillStyle = 'rgba(222, 172, 64, ' + (ga * 0.40).toFixed(3) + ')';
      ctx.beginPath(); ctx.arc(vx[i], vy[i], 8.5 * S, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255, 248, 224, ' + ga.toFixed(3) + ')';
      ctx.beginPath(); ctx.arc(vx[i], vy[i], 3.8 * S, 0, Math.PI * 2); ctx.fill();
    }
  }

  // 5) Crisp studio archival micro-grain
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
    ? path.join(STUDIO_DIR, 'renders', 'origami_proof')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `origami_${isVertical ? '9x16' : '16x9'}_f${args.still}.png`
    : isVertical
      ? 'Minimalist white geometric origami facets gold accent vertical 4K.mp4'
      : 'Minimalist white geometric origami facets gold accent 4K loop.mp4';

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
    const cropPath = path.join(outDir, `origami_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);
    const cw = Math.round(width * 0.25);
    const ch = Math.round(height * 0.25);
    const cx = Math.round((width - cw) * 0.42);
    const cy = Math.round((height - ch) * 0.45);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
