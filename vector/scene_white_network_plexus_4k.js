import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_003 Concept 1: Minimalist Corporate White Network Nodes & Constellation Plexus (Light Mode)
// - Architectural warm alabaster & slate studio palette + brushed champagne-gold active pulses
// - 3D-projected orbital Lissajous constellation (exact 2*pi periodic loop, SSIM(f0, fN) = 1.000000)
// - Pre-baked offscreen node sprites (zero per-frame shadowBlur bottleneck) + native 1:1 256x256 paper grain
// - Intentional quiet upper-center copy-space pocket for corporate titles & logos
const DRAW_SCRIPT = `
function hash01(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function initPlexusAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._plexusCache && window._plexusCache.key === key) return window._plexusCache;
  const isPortrait = H > W;

  // 1) Native 1:1 256x256 archival alabaster paper grain (zero stretched blur, zero banding!)
  const gc = document.createElement('canvas');
  gc.width = 256; gc.height = 256;
  const gx = gc.getContext('2d');
  const gid = gx.createImageData(256, 256);
  let sd = 41893;
  for (let i = 0; i < gid.data.length; i += 4) {
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const v = (sd >>> 24);
    const bright = v > 128 ? 255 : 196;
    gid.data[i] = bright;
    gid.data[i + 1] = bright - 2;
    gid.data[i + 2] = bright - 6;
    gid.data[i + 3] = 5;
  }
  gx.putImageData(gid, 0, 0);

  // 2) Pre-baked crisp node sprites (zero runtime shadowBlur cost!)
  function makeNodeSprite(type) {
    const sz = Math.round(96 * S);
    const c = document.createElement('canvas');
    c.width = sz; c.height = sz;
    const x = c.getContext('2d');
    const mid = sz * 0.5;
    if (type === 'heroGold') {
      // Soft architectural cast micro-shadow
      const sh = x.createRadialGradient(mid + 4 * S, mid + 6 * S, 2 * S, mid + 4 * S, mid + 6 * S, 30 * S);
      sh.addColorStop(0, 'rgba(34, 40, 52, 0.14)');
      sh.addColorStop(0.6, 'rgba(34, 40, 52, 0.04)');
      sh.addColorStop(1, 'rgba(34, 40, 52, 0)');
      x.fillStyle = sh;
      x.beginPath(); x.arc(mid + 4 * S, mid + 6 * S, 30 * S, 0, Math.PI * 2); x.fill();
      // Subtle champagne halo
      const halo = x.createRadialGradient(mid, mid, 6 * S, mid, mid, 36 * S);
      halo.addColorStop(0, 'rgba(198, 154, 74, 0.24)');
      halo.addColorStop(0.55, 'rgba(198, 154, 74, 0.07)');
      halo.addColorStop(1, 'rgba(198, 154, 74, 0)');
      x.fillStyle = halo;
      x.beginPath(); x.arc(mid, mid, 36 * S, 0, Math.PI * 2); x.fill();
      // Outer Swiss telemetry bezel ring
      x.strokeStyle = 'rgba(182, 138, 60, 0.68)';
      x.lineWidth = 1.9 * S;
      x.beginPath(); x.arc(mid, mid, 20 * S, 0, Math.PI * 2); x.fillStyle = 'rgba(252, 250, 246, 0.94)'; x.fill(); x.stroke();
      // Inner brushed champagne-gold core
      const core = x.createRadialGradient(mid - 3 * S, mid - 3 * S, 1 * S, mid, mid, 9.5 * S);
      core.addColorStop(0, '#F4DFB0');
      core.addColorStop(0.45, '#C89B48');
      core.addColorStop(1, '#8F6A26');
      x.fillStyle = core;
      x.beginPath(); x.arc(mid, mid, 8.8 * S, 0, Math.PI * 2); x.fill();
    } else if (type === 'slatePrimary') {
      const sh = x.createRadialGradient(mid + 3 * S, mid + 5 * S, 1 * S, mid + 3 * S, mid + 5 * S, 22 * S);
      sh.addColorStop(0, 'rgba(28, 34, 46, 0.13)');
      sh.addColorStop(1, 'rgba(28, 34, 46, 0)');
      x.fillStyle = sh;
      x.beginPath(); x.arc(mid + 3 * S, mid + 5 * S, 22 * S, 0, Math.PI * 2); x.fill();
      x.fillStyle = 'rgba(250, 249, 246, 0.96)';
      x.strokeStyle = 'rgba(42, 52, 68, 0.66)';
      x.lineWidth = 1.8 * S;
      x.beginPath(); x.arc(mid, mid, 13.5 * S, 0, Math.PI * 2); x.fill(); x.stroke();
      x.fillStyle = '#242C3A';
      x.beginPath(); x.arc(mid, mid, 5.4 * S, 0, Math.PI * 2); x.fill();
    } else if (type === 'slateMinor') {
      x.fillStyle = 'rgba(46, 56, 72, 0.82)';
      x.beginPath(); x.arc(mid, mid, 5.2 * S, 0, Math.PI * 2); x.fill();
    } else {
      // Travelling golden data pulse bead
      const glow = x.createRadialGradient(mid, mid, 1 * S, mid, mid, 18 * S);
      glow.addColorStop(0, 'rgba(255, 244, 212, 1.0)');
      glow.addColorStop(0.28, 'rgba(208, 162, 76, 0.85)');
      glow.addColorStop(0.65, 'rgba(196, 148, 64, 0.20)');
      glow.addColorStop(1, 'rgba(196, 148, 64, 0)');
      x.fillStyle = glow;
      x.beginPath(); x.arc(mid, mid, 18 * S, 0, Math.PI * 2); x.fill();
    }
    return c;
  }

  // 3) Generate deterministic 3D architectural node field (cohesive sculptural sweep + clean upper-left pocket)
  const nodes = [];
  const cols = isPortrait ? 7 : 12;
  const rows = isPortrait ? 12 : 7;
  let idx = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      idx++;
      const nx = (c + 0.16 + 0.68 * hash01(idx * 3.1)) / cols;
      const ny = (r + 0.16 + 0.68 * hash01(idx * 7.3)) / rows;
      // Subtle editorial breathing pocket near upper-left/upper-center for corporate headline legibility
      const dxC = (nx - (isPortrait ? 0.50 : 0.30)) / (isPortrait ? 0.25 : 0.19);
      const dyC = (ny - (isPortrait ? 0.24 : 0.30)) / (isPortrait ? 0.10 : 0.15);
      if (dxC * dxC + dyC * dyC < 0.78 && hash01(idx * 11.7) > 0.30) continue;

      const zBase = -0.78 + 1.56 * hash01(idx * 13.9);
      // Elevate sculptural band along gentle diagonal (lower-left -> center -> upper-right)
      const diagDist = isPortrait
        ? Math.abs(nx - (0.5 + 0.22 * Math.sin(ny * Math.PI * 1.6)))
        : Math.abs((ny - 0.55) + (nx - 0.50) * 0.32);
      const onSpine = diagDist < (isPortrait ? 0.26 : 0.24);
      const isHero = (onSpine && zBase > 0.02 && hash01(idx * 19.1) > 0.42) || (zBase > 0.48 && hash01(idx * 19.1) > 0.55);
      const isPrimary = !isHero && ((onSpine && hash01(idx * 23.3) > 0.28) || (zBase > -0.18 && hash01(idx * 23.3) > 0.42));
      nodes.push({
        bx: (nx - 0.5) * W * (isPortrait ? 1.06 : 1.08),
        by: (ny - 0.5) * H * (isPortrait ? 1.04 : 1.06),
        bz: zBase,
        ax: (20 + 34 * hash01(idx * 29.7)) * S,
        ay: (16 + 30 * hash01(idx * 31.1)) * S,
        az: 0.12 + 0.16 * hash01(idx * 37.3),
        fx: hash01(idx * 41.9) > 0.5 ? 1 : 2,
        fy: hash01(idx * 43.1) > 0.5 ? 1 : 2,
        px: hash01(idx * 47.7) * Math.PI * 2,
        py: hash01(idx * 53.3) * Math.PI * 2,
        pz: hash01(idx * 59.9) * Math.PI * 2,
        tier: isHero ? 2 : isPrimary ? 1 : 0,
      });
    }
  }

  window._plexusCache = {
    key,
    grainCanvas: gc,
    sprites: {
      heroGold: makeNodeSprite('heroGold'),
      slatePrimary: makeNodeSprite('slatePrimary'),
      slateMinor: makeNodeSprite('slateMinor'),
      pulse: makeNodeSprite('pulse'),
    },
    nodes,
  };
  return window._plexusCache;
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const S = Math.min(W, H) / 2160;
  const isPortrait = H > W;
  const u = (frameIdx % totalFrames) / totalFrames;
  const phase = u * Math.PI * 2.0;
  const cache = initPlexusAssets(W, H, S);

  // 1) Warm Gallery Alabaster Background (subtle studio vignette + native 1:1 256x256 archival paper grain)
  const bg = ctx.createRadialGradient(
    W * 0.50, H * (isPortrait ? 0.38 : 0.42), 60 * S,
    W * 0.50, H * 0.50, Math.hypot(W, H) * 0.64
  );
  bg.addColorStop(0.0, '#FBF9F5');
  bg.addColorStop(0.45, '#F4F1EA');
  bg.addColorStop(0.82, '#E9E4DA');
  bg.addColorStop(1.0, '#DFD9CC');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle architectural drafting blueprint micro-grid (barely-there Swiss precision!)
  const gridStep = Math.round((isPortrait ? 180 : 240) * S);
  ctx.strokeStyle = 'rgba(42, 52, 68, 0.032)';
  ctx.lineWidth = 1.2 * S;
  ctx.beginPath();
  for (let gx = (W % gridStep) * 0.5; gx < W; gx += gridStep) {
    ctx.moveTo(gx, 0); ctx.lineTo(gx, H);
  }
  for (let gy = (H % gridStep) * 0.5; gy < H; gy += gridStep) {
    ctx.moveTo(0, gy); ctx.lineTo(W, gy);
  }
  ctx.stroke();

  // Subtle architectural crosshairs at alternating grid intersections
  ctx.strokeStyle = 'rgba(42, 52, 68, 0.09)';
  ctx.lineWidth = 1.4 * S;
  const cr = 7 * S;
  ctx.beginPath();
  for (let gx = (W % gridStep) * 0.5 + gridStep; gx < W - gridStep * 0.4; gx += gridStep * 2) {
    for (let gy = (H % gridStep) * 0.5 + gridStep; gy < H - gridStep * 0.4; gy += gridStep * 2) {
      ctx.moveTo(gx - cr, gy); ctx.lineTo(gx + cr, gy);
      ctx.moveTo(gx, gy - cr); ctx.lineTo(gx, gy + cr);
    }
  }
  ctx.stroke();

  // 2) Compute 3D projected positions for every node (exact 2*pi periodic orbital motion!)
  const cx = W * 0.5;
  const cy = H * 0.5;
  const focal = 2.6;
  const pts = new Array(cache.nodes.length);
  for (let i = 0; i < cache.nodes.length; i++) {
    const n = cache.nodes[i];
    const x3 = n.bx + Math.sin(phase * n.fx + n.px) * n.ax;
    const y3 = n.by + Math.cos(phase * n.fy + n.py) * n.ay;
    const z3 = n.bz + Math.sin(phase + n.pz) * n.az;
    const persp = focal / (focal - z3 * 0.48);
    pts[i] = {
      x: cx + x3 * persp,
      y: cy + y3 * persp,
      z: z3,
      persp,
      tier: n.tier,
      idx: i,
    };
  }

  // 3) Connect cohesive geodesic architectural constellation + faceted planes + champagne signal pulses
  const maxDist = (isPortrait ? 650 : 690) * S;
  const maxDistSq = maxDist * maxDist;
  const triDistSq = maxDistSq * 0.74;
  const goldEdges = [];

  // Subtle architectural glass triangle planes between tightest triads (rich 3D volume!)
  ctx.save();
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    for (let j = i + 1; j < pts.length; j++) {
      const b = pts[j];
      const dx1 = a.x - b.x, dy1 = a.y - b.y;
      const d1Sq = dx1 * dx1 + dy1 * dy1;
      if (d1Sq > triDistSq) continue;
      for (let k = j + 1; k < pts.length; k++) {
        const c = pts[k];
        if (a.tier === 0 && b.tier === 0 && c.tier === 0) continue;
        const dx2 = b.x - c.x, dy2 = b.y - c.y;
        const dx3 = c.x - a.x, dy3 = c.y - a.y;
        if (dx2 * dx2 + dy2 * dy2 < triDistSq && dx3 * dx3 + dy3 * dy3 < triDistSq) {
          const avgZ = (a.z + b.z + c.z) / 3;
          const fade = Math.max(0, 1 - Math.sqrt(d1Sq) / (maxDist * 0.86));
          const isWarm = (a.tier === 2 || b.tier === 2 || c.tier === 2);
          ctx.fillStyle = isWarm
            ? 'rgba(198, 152, 68, ' + (0.072 * fade * (0.65 + 0.35 * (avgZ + 1) * 0.5)).toFixed(4) + ')'
            : 'rgba(44, 56, 76, ' + (0.042 * fade).toFixed(4) + ')';
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.lineTo(c.x, c.y);
          ctx.closePath();
          ctx.fill();
        }
      }
    }
  }
  ctx.restore();

  // Crisp slate & brushed champagne-gold connecting arteries (readable even in small search thumbnails!)
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    for (let j = i + 1; j < pts.length; j++) {
      const b = pts[j];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dSq = dx * dx + dy * dy;
      if (dSq > maxDistSq) continue;
      const dist = Math.sqrt(dSq);
      const t = 1 - dist / maxDist;
      const smoothT = Math.pow(t, 0.72);
      const depthAlpha = 0.52 + 0.48 * Math.max(0, Math.min(1, ((a.z + b.z) * 0.5 + 0.85) / 1.7));
      const isHeroEdge = (a.tier === 2 && b.tier >= 1) || (b.tier === 2 && a.tier >= 1);

      if (isHeroEdge) {
        ctx.strokeStyle = 'rgba(182, 134, 48, ' + (smoothT * depthAlpha * 0.76).toFixed(4) + ')';
        ctx.lineWidth = (1.8 + 1.8 * smoothT) * S;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        if (((i + j) % 2) === 0 && smoothT > 0.22) {
          goldEdges.push({ a, b, seed: (i * 17 + j * 31) % 97, strength: smoothT * depthAlpha });
        }
      } else {
        ctx.strokeStyle = 'rgba(38, 48, 66, ' + (smoothT * depthAlpha * 0.46).toFixed(4) + ')';
        ctx.lineWidth = (1.2 + 1.3 * smoothT) * S;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
  }

  // 4) Travelling champagne-gold signal comets gliding smoothly along hero arteries (exact 2*pi loop!)
  const pulseSprite = cache.sprites.pulse;
  const pSize = 44 * S;
  for (let e = 0; e < goldEdges.length; e++) {
    const ed = goldEdges[e];
    const frac = (u + ed.seed / 97) % 1.0;
    const endFade = Math.sin(frac * Math.PI);
    const px = ed.a.x + (ed.b.x - ed.a.x) * frac;
    const py = ed.a.y + (ed.b.y - ed.a.y) * frac;
    const tailFrac = Math.max(0, frac - 0.14);
    const tx = ed.a.x + (ed.b.x - ed.a.x) * tailFrac;
    const ty = ed.a.y + (ed.b.y - ed.a.y) * tailFrac;
    const trGrad = ctx.createLinearGradient(tx, ty, px, py);
    trGrad.addColorStop(0.0, 'rgba(218, 172, 76, 0)');
    trGrad.addColorStop(1.0, 'rgba(226, 178, 80, ' + (0.88 * endFade * ed.strength).toFixed(4) + ')');
    ctx.strokeStyle = trGrad;
    ctx.lineWidth = 3.4 * S;
    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.lineTo(px, py);
    ctx.stroke();

    ctx.save();
    ctx.globalAlpha = Math.min(1, ed.strength * endFade * 1.45);
    ctx.drawImage(pulseSprite, px - pSize * 0.5, py - pSize * 0.5, pSize, pSize);
    ctx.restore();
  }

  // 5) Draw depth-sorted pre-baked architectural nodes (back-to-front)
  const sorted = pts.slice().sort((p1, p2) => p1.z - p2.z);
  for (let i = 0; i < sorted.length; i++) {
    const p = sorted[i];
    const sp = p.tier === 2
      ? cache.sprites.heroGold
      : p.tier === 1
        ? cache.sprites.slatePrimary
        : cache.sprites.slateMinor;
    const drawSz = sp.width * (0.72 + 0.34 * p.persp);
    const depthVis = Math.max(0.35, Math.min(1.0, (p.z + 1.15) / 1.75));
    ctx.save();
    ctx.globalAlpha = p.tier === 2 ? Math.min(1, depthVis + 0.15) : depthVis;
    ctx.drawImage(sp, p.x - drawSz * 0.5, p.y - drawSz * 0.5, drawSz, drawSz);
    ctx.restore();
  }

  // 6) Architectural perimeter hairline corner brackets (quiet Swiss editorial framing)
  const pad = (isPortrait ? 86 : 104) * S;
  const brk = 36 * S;
  ctx.strokeStyle = 'rgba(42, 52, 68, 0.24)';
  ctx.lineWidth = 1.8 * S;
  ctx.beginPath();
  // TL
  ctx.moveTo(pad, pad + brk); ctx.lineTo(pad, pad); ctx.lineTo(pad + brk, pad);
  // TR
  ctx.moveTo(W - pad - brk, pad); ctx.lineTo(W - pad, pad); ctx.lineTo(W - pad, pad + brk);
  // BL
  ctx.moveTo(pad, H - pad - brk); ctx.lineTo(pad, H - pad); ctx.lineTo(pad + brk, H - pad);
  // BR
  ctx.moveTo(W - pad - brk, H - pad); ctx.lineTo(W - pad, H - pad); ctx.lineTo(W - pad, H - pad - brk);
  ctx.stroke();

  // 7) Native 1:1 256x256 archival paper micro-grain across full frame (0 banding, crisp 4K texture!)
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
  const frames = fps * 10; // exact 10.0s seamless loop (240 frames @ 24fps)

  const outDir = args.outDir || (args.still >= 0
    ? path.join(STUDIO_DIR, 'renders', 'plexus_proof')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `plexus_${isVertical ? '9x16' : '16x9'}_f${args.still}.png`
    : isVertical
      ? 'Minimalist white corporate network plexus gold nodes vertical 4K.mp4'
      : 'Minimalist white corporate network plexus gold nodes 4K loop.mp4';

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
    const cropPath = path.join(outDir, `plexus_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);
    const cw = Math.round(width * 0.25);
    const ch = Math.round(height * 0.25);
    const cx = Math.round((width - cw) * 0.35);
    const cy = Math.round((height - ch) * 0.55);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

