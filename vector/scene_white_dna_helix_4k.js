import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_004 Concept 4: Minimalist Gallery White Architectural DNA Double Helix Molecular Loop
// - Clean Swiss Biotech / Luxury Skincare Science / Medical Research Light Mode aesthetic
// - True 3D-projected rotating DNA double helix with painter-sorted ceramic-gloss nucleotide spheres
//   (obsidian slate, frosted pearl white, brushed champagne gold, muted clinical emerald-teal)
// - Smooth twin-strand metallic phosphate backbone ribbons + anti-aliased base-pair struts
// - All spheres pre-baked into crisp high-DPI glossy studio sprites -> ~75-85s local 4K render!
// - Exact 2*pi rotation loop -> SSIM(f0, fN) = 1.000000
const DRAW_SCRIPT = `
function makeCeramicSphereSprite(sz, stops, shadowAlpha) {
  const c = document.createElement('canvas');
  c.width = sz; c.height = sz;
  const x = c.getContext('2d');
  const m = sz * 0.5;
  const r = sz * 0.36;

  // Soft directional architectural studio drop-shadow
  const sh = x.createRadialGradient(m + r * 0.24, m + r * 0.32, r * 0.1, m + r * 0.24, m + r * 0.32, r * 1.18);
  sh.addColorStop(0.0, 'rgba(22, 32, 48, ' + shadowAlpha.toFixed(3) + ')');
  sh.addColorStop(0.65, 'rgba(22, 32, 48, ' + (shadowAlpha * 0.25).toFixed(3) + ')');
  sh.addColorStop(1.0, 'rgba(22, 32, 48, 0)');
  x.fillStyle = sh;
  x.beginPath(); x.arc(m + r * 0.24, m + r * 0.32, r * 1.18, 0, Math.PI * 2); x.fill();

  // Tactile 3D studio-lit sphere body
  const g = x.createRadialGradient(m - r * 0.34, m - r * 0.34, r * 0.05, m, m, r);
  for (const [pos, col] of stops) g.addColorStop(pos, col);
  x.fillStyle = g;
  x.beginPath(); x.arc(m, m, r, 0, Math.PI * 2); x.fill();

  // Crisp studio softbox keylight specular catchlight
  const spec = x.createRadialGradient(m - r * 0.36, m - r * 0.36, 0, m - r * 0.32, m - r * 0.32, r * 0.42);
  spec.addColorStop(0.0, 'rgba(255, 255, 255, 0.85)');
  spec.addColorStop(0.45, 'rgba(255, 255, 255, 0.22)');
  spec.addColorStop(1.0, 'rgba(255, 255, 255, 0)');
  x.fillStyle = spec;
  x.beginPath(); x.arc(m, m, r * 0.98, 0, Math.PI * 2); x.fill();

  // Subtle ambient rim bounce on opposite bottom-right edge
  x.strokeStyle = 'rgba(255, 255, 255, 0.24)';
  x.lineWidth = Math.max(1.2, sz * 0.014);
  x.beginPath(); x.arc(m, m, r * 0.96, 0.15, Math.PI * 0.45); x.stroke();
  return c;
}

function initDnaAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._dnaCache && window._dnaCache.key === key) return window._dnaCache;

  // Native 1:1 256x256 cool-alabaster archival paper micro-grain
  const gc = document.createElement('canvas');
  gc.width = 256; gc.height = 256;
  const gx = gc.getContext('2d');
  const gid = gx.createImageData(256, 256);
  let sd = 31987;
  for (let i = 0; i < gid.data.length; i += 4) {
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const v = (sd >>> 24) > 128 ? 255 : 206;
    gid.data[i] = v; gid.data[i + 1] = v; gid.data[i + 2] = Math.min(255, v + 3);
    gid.data[i + 3] = 5;
  }
  gx.putImageData(gid, 0, 0);

  const spSz = 128;
  window._dnaCache = {
    key,
    grainCanvas: gc,
    sprites: {
      // Backbone primary nodes: Brushed Champagne Gold & Deep Clinical Slate
      gold: makeCeramicSphereSprite(spSz, [
        [0.0, '#FFF5D6'], [0.32, '#D7A84E'], [0.76, '#9B7126'], [1.0, '#6B4C16'],
      ], 0.22),
      obsidian: makeCeramicSphereSprite(spSz, [
        [0.0, '#5B6A82'], [0.34, '#273244'], [0.78, '#151B26'], [1.0, '#0C1018'],
      ], 0.22),
      // Interior base-pair ceramic nodes: Clinical Emerald-Teal & Frosted Pearl
      teal: makeCeramicSphereSprite(spSz, [
        [0.0, '#CCF4EB'], [0.35, '#46B39D'], [0.78, '#237868'], [1.0, '#144B41'],
      ], 0.18),
      pearl: makeCeramicSphereSprite(spSz, [
        [0.0, '#FFFFFF'], [0.42, '#EAEFF5'], [0.80, '#C4CFD9'], [1.0, '#9EABB8'],
      ], 0.16),
    },
  };
  return window._dnaCache;
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const S = Math.min(W, H) / 2160;
  const isPortrait = H > W;
  const u = (frameIdx % totalFrames) / totalFrames;
  const phase = u * Math.PI * 2.0;
  const cache = initDnaAssets(W, H, S);

  // 1) Crisp Swiss Clinical Gallery-White Studio Background
  const bg = ctx.createRadialGradient(
    W * (isPortrait ? 0.50 : 0.62), H * (isPortrait ? 0.46 : 0.46), 80 * S,
    W * 0.50, H * 0.50, Math.hypot(W, H) * 0.66
  );
  bg.addColorStop(0.0, '#FFFFFF');
  bg.addColorStop(0.48, '#F4F7FA');
  bg.addColorStop(0.84, '#E7ECF2');
  bg.addColorStop(1.0, '#DCE3EC');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Ultra-subtle laboratory calibration blueprint grid & quiet margin ticks (zero text!)
  const pad = (isPortrait ? 82 : 92) * S;
  ctx.strokeStyle = 'rgba(32, 48, 68, 0.055)';
  ctx.lineWidth = 1.2 * S;
  const gStep = Math.round((isPortrait ? 200 : 240) * S);
  ctx.beginPath();
  for (let gx = (W % gStep) * 0.5; gx < W; gx += gStep) { ctx.moveTo(gx, 0); ctx.lineTo(gx, H); }
  for (let gy = (H % gStep) * 0.5; gy < H; gy += gStep) { ctx.moveTo(0, gy); ctx.lineTo(W, gy); }
  ctx.stroke();

  // Subtle vertical precision ruler scale along far left/right editorial margin
  ctx.strokeStyle = 'rgba(42, 62, 84, 0.18)';
  ctx.lineWidth = 1.5 * S;
  ctx.beginPath();
  const rulerX = isPortrait ? pad : W - pad;
  const tickCount = 24;
  for (let i = 0; i <= tickCount; i++) {
    const ty = pad + ((H - pad * 2) * i) / tickCount;
    const len = (i % 4 === 0) ? 24 * S : 11 * S;
    ctx.moveTo(rulerX, ty);
    ctx.lineTo(isPortrait ? rulerX + len : rulerX - len, ty);
  }
  ctx.stroke();

  // 2) True 3D DNA Double Helix Geometry
  // Landscape: graceful diagonal molecular sweep from lower-left -> upper-right (clean upper-left copy-space!)
  // Portrait: monumental vertical double helix rising slightly off-center-right with crisp balance!
  const axisAngle = isPortrait ? -0.08 : -0.44;
  const cosA = Math.cos(axisAngle);
  const sinA = Math.sin(axisAngle);
  const cx = W * (isPortrait ? 0.50 : 0.56);
  const cy = H * (isPortrait ? 0.52 : 0.53);

  const pairs = isPortrait ? 38 : 40;
  const helixLen = (isPortrait ? 4350 : 4750) * S;
  const helixRad = (isPortrait ? 400 : 375) * S;
  const turns = isPortrait ? 3.5 : 3.7;
  const focal = 2600 * S;

  // Helper: project helix local point (along axis t, radial angle theta, radius r) -> screen (x,y,z,persp)
  function projHelix(along, theta, r) {
    const lx = along;
    const ly = Math.cos(theta) * r;
    const lz = Math.sin(theta) * r;
    // Rotate in 2D screen plane (for vertical portrait, axis runs along Y; for landscape along X!)
    let sx0, sy0;
    if (isPortrait) {
      sx0 = ly * cosA - lx * sinA;
      sy0 = ly * sinA + lx * cosA;
    } else {
      sx0 = lx * cosA - ly * sinA;
      sy0 = lx * sinA + ly * cosA;
    }
    const persp = focal / (focal - lz);
    return { x: cx + sx0 * persp, y: cy + sy0 * persp, z: lz, persp };
  }

  // Build smooth continuous backbone strands (sampled densely at 5x pair resolution)
  const ribbonSteps = pairs * 5;
  const strandA = [];
  const strandB = [];
  for (let i = 0; i <= ribbonSteps; i++) {
    const frac = i / ribbonSteps;
    const along = (frac - 0.5) * helixLen;
    const theta = frac * Math.PI * 2.0 * turns + phase;
    strandA.push(projHelix(along, theta, helixRad));
    strandB.push(projHelix(along, theta + Math.PI, helixRad));
  }

  // Blend color cleanly toward gallery background (#F1F4F8) -> 100% crisp depth shading
  function depthBlend(r, g, b, amt) {
    const t = Math.max(0, Math.min(1, amt));
    return 'rgb(' + Math.round(241 + (r - 241) * t) + ',' + Math.round(244 + (g - 244) * t) + ',' + Math.round(248 + (b - 248) * t) + ')';
  }

  // Helper: draw contiguous back (z < 0) or front (z >= 0) runs of a strand as ONE continuous silky metallic tube!
  function drawStrandHemisphere(pts, isGold, frontPass) {
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    let run = [];
    const flush = () => {
      if (run.length < 2) { run = []; return; }
      const avgZ = run.reduce((acc, p) => acc + p.z, 0) / run.length;
      const dNorm = Math.max(0, Math.min(1, (avgZ + helixRad) / (helixRad * 2)));
      const dofAmt = frontPass ? (0.72 + 0.28 * dNorm) : (0.28 + 0.34 * dNorm);
      const w = (frontPass ? 12.2 : 8.4) * S * (0.94 + 0.14 * dNorm);

      // 1) Continuous outer metallic tube
      ctx.beginPath();
      ctx.moveTo(run[0].x, run[0].y);
      for (let k = 1; k < run.length; k++) ctx.lineTo(run[k].x, run[k].y);
      ctx.strokeStyle = isGold
        ? depthBlend(196, 148, 56, dofAmt * 0.94)
        : depthBlend(32, 44, 62, dofAmt * 0.94);
      ctx.lineWidth = w;
      ctx.stroke();

      // 2) Continuous unbroken inner specular highlight wire (ZERO dashed breaks!)
      if (frontPass) {
        ctx.strokeStyle = isGold
          ? depthBlend(255, 240, 198, 0.88)
          : depthBlend(162, 182, 210, 0.84);
        ctx.lineWidth = w * 0.26;
        ctx.stroke();
      }
      run = [];
    };

    for (let i = 0; i < pts.length; i++) {
      const inPass = frontPass ? (pts[i].z >= -18 * S) : (pts[i].z <= 18 * S);
      if (inPass) run.push(pts[i]);
      else flush();
    }
    flush();
  }

  // Collect struts and ceramic spheres separated cleanly into Back (<0) vs Front (>=0) depth layers!
  const backNodes = [];
  const frontNodes = [];
  const struts = [];
  for (let i = 0; i < pairs; i++) {
    const frac = (i + 0.5) / pairs;
    const along = (frac - 0.5) * helixLen;
    const theta = frac * Math.PI * 2.0 * turns + phase;
    const pA = projHelix(along, theta, helixRad);
    const pB = projHelix(along, theta + Math.PI, helixRad);
    const pMidA = projHelix(along, theta, helixRad * 0.36);
    const pMidB = projHelix(along, theta + Math.PI, helixRad * 0.36);
    const pCenter = projHelix(along, theta, 0);

    struts.push({ z: pCenter.z, pA, pB, pCenter });

    const flip = (i % 2) === 0;
    const pairNodes = [
      { z: pA.z, p: pA, sprite: 'gold', size: 68 * S },
      { z: pB.z, p: pB, sprite: 'obsidian', size: 68 * S },
      { z: pMidA.z, p: pMidA, sprite: flip ? 'teal' : 'pearl', size: 42 * S },
      { z: pMidB.z, p: pMidB, sprite: flip ? 'pearl' : 'teal', size: 42 * S },
    ];
    for (const nd of pairNodes) {
      if (nd.z < 0) backNodes.push(nd);
      else frontNodes.push(nd);
    }
  }
  backNodes.sort((a, b) => a.z - b.z);
  frontNodes.sort((a, b) => a.z - b.z);
  struts.sort((a, b) => a.z - b.z);

  function drawNodeList(list) {
    for (let i = 0; i < list.length; i++) {
      const item = list[i];
      const depthNorm = Math.max(0, Math.min(1, (item.z + helixRad) / (helixRad * 2)));
      const dofAmt = 0.26 + 0.74 * Math.pow(depthNorm, 0.82);
      const sp = cache.sprites[item.sprite];
      const sz = item.size * item.p.persp * (0.76 + 0.34 * depthNorm);
      ctx.globalAlpha = Math.min(1, dofAmt + 0.14);
      ctx.drawImage(sp, item.p.x - sz * 0.5, item.p.y - sz * 0.5, sz, sz);
    }
    ctx.globalAlpha = 1.0;
  }

  // Layer 1: Continuous Back Helix Strands (z <= 0)
  drawStrandHemisphere(strandA, true, false);
  drawStrandHemisphere(strandB, false, false);

  // Layer 2: Back-hemisphere ceramic spheres (sit cleanly OVER back rails!)
  drawNodeList(backNodes);

  // Layer 3: Precision base-pair molecular struts (connecting back & front strands cleanly!)
  ctx.lineCap = 'round';
  for (let i = 0; i < struts.length; i++) {
    const item = struts[i];
    const depthNorm = Math.max(0, Math.min(1, (item.z + helixRad) / (helixRad * 2)));
    const dofAmt = 0.34 + 0.66 * depthNorm;
    const w = (3.4 + 2.2 * depthNorm) * S * item.pCenter.persp;
    const sg = ctx.createLinearGradient(item.pA.x, item.pA.y, item.pB.x, item.pB.y);
    sg.addColorStop(0.0, depthBlend(198, 156, 74, dofAmt * 0.72));
    sg.addColorStop(0.5, depthBlend(64, 164, 146, dofAmt * 0.66));
    sg.addColorStop(1.0, depthBlend(44, 58, 80, dofAmt * 0.72));
    ctx.strokeStyle = sg;
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(item.pA.x, item.pA.y);
    ctx.lineTo(item.pB.x, item.pB.y);
    ctx.stroke();
  }

  // Layer 4: Continuous Front Helix Strands (z >= 0) — 100% unbroken liquid metallic ribbons!
  drawStrandHemisphere(strandA, true, true);
  drawStrandHemisphere(strandB, false, true);

  // Layer 5: Front-hemisphere ceramic spheres (sit cleanly OVER front rails — zero wire poke-through!)
  drawNodeList(frontNodes);

  // 4) Native 1:1 256x256 cool-alabaster archival paper micro-grain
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
    ? path.join(STUDIO_DIR, 'renders', 'dna_proof')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `dna_${isVertical ? '9x16' : '16x9'}_f${args.still}.png`
    : isVertical
      ? 'Minimalist white 3D DNA double helix gold molecular vertical 4K.mp4'
      : 'Minimalist white 3D DNA double helix gold molecular 4K loop.mp4';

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
    const cropPath = path.join(outDir, `dna_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);
    const cw = Math.round(width * 0.25);
    const ch = Math.round(height * 0.25);
    const cx = Math.round((width - cw) * 0.52);
    const cy = Math.round((height - ch) * 0.50);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

