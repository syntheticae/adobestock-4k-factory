import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// Tier-1 Batch 2 Video #1: Luxury Harmonic Audio & Data Spectrum Wave (Obsidian & Champagne Platinum)
// - Editorial Apple Voice / Bang & Olufsen / Financial Times aesthetic (zero neon cheese!)
// - 7 layered Fourier harmonic ribbon curves + 120 precision vertical architectural spectrum stems
//   capped with luminous warm champagne-gold peak nodes
// - Generous clean upper ~42% copy-space for AI/SaaS/fintech/podcast titles & logos
// - Pure #000000 outer edges -> dual utility (standalone dark luxury OR Screen-blend overlay!)
// - Mathematically exact 2*pi periodic infinite seamless loop (SSIM(f0, fN) = 1.000000)
const DRAW_SCRIPT = `
function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }

// Exact 2*pi periodic multi-harmonic telemetry wave envelope (zero jumps at u=0..1!)
function harmonicY(xNorm, phase, layerIdx) {
  // Bell envelope tapers cleanly to 0 at left/right margins (xNorm in 0..1)
  const env = Math.pow(Math.sin(Math.PI * xNorm), 1.35);
  const pShift = layerIdx * 0.58;
  const f1 = Math.sin(xNorm * Math.PI * 2.0 * 2.0 - phase + pShift) * 0.44;
  const f2 = Math.sin(xNorm * Math.PI * 2.0 * 3.0 + phase * 2.0 - pShift * 0.8) * 0.27;
  const f3 = Math.cos(xNorm * Math.PI * 2.0 * 5.0 - phase * 2.0 + pShift * 1.3) * 0.16;
  const f4 = Math.sin(xNorm * Math.PI * 2.0 * 7.0 + phase * 3.0 + pShift * 0.5) * 0.08;
  // Smooth breathing amplitude modulation (1 full harmonic swell per loop, peaks cleanly near u=0.5!)
  const breathe = 0.78 + 0.28 * Math.cos((phase - Math.PI) * 1.0);
  return (f1 + f2 + f3 + f4) * env * breathe;
}

function spectrumAmp(xNorm, phase) {
  const env = Math.pow(Math.sin(Math.PI * xNorm), 1.18);
  const b1 = Math.abs(Math.sin(xNorm * Math.PI * 6.0 - phase));
  const b2 = Math.abs(Math.cos(xNorm * Math.PI * 11.0 + phase * 2.0));
  const b3 = Math.abs(Math.sin(xNorm * Math.PI * 17.0 - phase * 2.0));
  const breathe = 0.76 + 0.28 * Math.cos(phase - Math.PI);
  return env * breathe * (0.48 * b1 + 0.32 * b2 + 0.20 * b3);
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const S = Math.min(W, H) / 2160;
  const u = (frameIdx % totalFrames) / totalFrames;
  const phase = u * Math.PI * 2.0;

  // 1) Pure #000000 outer edges with subtle deep obsidian studio center lift (Screen-blend safe!)
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  const baseY = H * (W >= H ? 0.56 : 0.57);
  const cx = W * 0.5;

  // Offscreen-free exact anti-banding obsidian glow (smooth 6-stop curve + pure #000000 outer edges!)
  const ambR = (W >= H ? 1440 : 1280) * S;
  const amb = ctx.createRadialGradient(cx, baseY, 40 * S, cx, baseY, ambR);
  amb.addColorStop(0.0, 'rgba(24, 29, 42, 1.0)');
  amb.addColorStop(0.24, 'rgba(17, 21, 31, 1.0)');
  amb.addColorStop(0.48, 'rgba(10, 12, 19, 1.0)');
  amb.addColorStop(0.72, 'rgba(4, 5, 8, 1.0)');
  amb.addColorStop(0.90, 'rgba(1, 1, 2, 1.0)');
  amb.addColorStop(1.0, 'rgba(0, 0, 0, 1.0)');
  ctx.fillStyle = amb;
  ctx.fillRect(0, 0, W, H);

  // Subtle champagne-platinum ambient glow tucked under the wave core
  const warmGlow = ctx.createRadialGradient(cx, baseY, 20 * S, cx, baseY, (W >= H ? 880 : 780) * S);
  warmGlow.addColorStop(0.0, 'rgba(238, 210, 156, 0.115)');
  warmGlow.addColorStop(0.45, 'rgba(196, 208, 232, 0.045)');
  warmGlow.addColorStop(0.80, 'rgba(120, 138, 170, 0.012)');
  warmGlow.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = warmGlow;
  ctx.fillRect(0, 0, W, H);

  // Lightweight 512x512 radially-feathered anti-banding dither (4x faster than full-4K blit + pure #000000 outer borders!)
  if (!window._specDitherSmall) {
    const sz = 512;
    const dc = document.createElement('canvas');
    dc.width = sz; dc.height = sz;
    const dg = dc.getContext('2d');
    const did = dg.createImageData(sz, sz);
    let sd = 13379;
    for (let i = 0; i < did.data.length; i += 4) {
      sd = (sd * 1664525 + 1013904223) >>> 0;
      const v = (sd >>> 24) > 128 ? 255 : 0;
      did.data[i] = v; did.data[i + 1] = v; did.data[i + 2] = v;
      did.data[i + 3] = 3;
    }
    dg.putImageData(did, 0, 0);
    dg.globalCompositeOperation = 'destination-in';
    const mask = dg.createRadialGradient(sz * 0.5, sz * 0.5, 8, sz * 0.5, sz * 0.5, sz * 0.5);
    mask.addColorStop(0.0, 'rgba(255, 255, 255, 0.72)');
    mask.addColorStop(0.55, 'rgba(255, 255, 255, 0.36)');
    mask.addColorStop(0.88, 'rgba(255, 255, 255, 0.04)');
    mask.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
    dg.fillStyle = mask;
    dg.fillRect(0, 0, sz, sz);
    window._specDitherSmall = dc;
  }
  const dRad = ambR * 0.94;
  ctx.drawImage(window._specDitherSmall, cx - dRad, baseY - dRad, dRad * 2, dRad * 2);

  const marginX = W * (W >= H ? 0.085 : 0.08);
  const spanW = W - marginX * 2;
  const waveAmp = (W >= H ? 430 : 490) * S;

  // 2) Architectural Calibration Frame & Subtle Drafting Baseline (zero English text -> global sales!)
  ctx.save();
  // Quiet horizontal reference axis with gradient fade at ends
  const axisGrad = ctx.createLinearGradient(marginX, baseY, W - marginX, baseY);
  axisGrad.addColorStop(0.0, 'rgba(255, 255, 255, 0)');
  axisGrad.addColorStop(0.10, 'rgba(218, 226, 238, 0.24)');
  axisGrad.addColorStop(0.50, 'rgba(236, 224, 198, 0.34)');
  axisGrad.addColorStop(0.90, 'rgba(218, 226, 238, 0.24)');
  axisGrad.addColorStop(1.0, 'rgba(255, 255, 255, 0)');
  ctx.strokeStyle = axisGrad;
  ctx.lineWidth = 1.6 * S;
  ctx.beginPath();
  ctx.moveTo(marginX, baseY);
  ctx.lineTo(W - marginX, baseY);
  ctx.stroke();

  // Subtle upper/lower precision parallel drafting reference hairlines
  ctx.strokeStyle = 'rgba(200, 212, 232, 0.075)';
  ctx.lineWidth = 1.2 * S;
  ctx.setLineDash([4 * S, 16 * S]);
  for (const offset of [-300 * S, 300 * S]) {
    ctx.beginPath();
    ctx.moveTo(marginX + 60 * S, baseY + offset);
    ctx.lineTo(W - marginX - 60 * S, baseY + offset);
    ctx.stroke();
  }
  ctx.setLineDash([]);

  // Minimal corner L-registration marks (clean Swiss broadcast framing)
  const padX = Math.round(W * 0.065);
  const padY = Math.round(H * 0.082);
  const arm = 34 * S;
  ctx.strokeStyle = 'rgba(226, 214, 190, 0.30)';
  ctx.lineWidth = 2.0 * S;
  for (const [x, y, sx, sy] of [
    [padX, padY, 1, 1], [W - padX, padY, -1, 1],
    [padX, H - padY, 1, -1], [W - padX, H - padY, -1, -1],
  ]) {
    ctx.beginPath();
    ctx.moveTo(x, y + sy * arm);
    ctx.lineTo(x, y);
    ctx.lineTo(x + sx * arm, y);
    ctx.stroke();
  }
  ctx.restore();

  // 3) Precision Vertical Architectural Spectrum Stems + Champagne Peak Nodes (reused gradients -> 2x faster!)
  const numBars = W >= H ? 120 : 80;
  const maxBarH = (W >= H ? 315 : 350) * S;
  const gUpShared = ctx.createLinearGradient(0, baseY, 0, baseY - maxBarH);
  gUpShared.addColorStop(0.0, 'rgba(212, 220, 232, 0.08)');
  gUpShared.addColorStop(0.62, 'rgba(228, 234, 244, 0.40)');
  gUpShared.addColorStop(1.0, 'rgba(244, 218, 168, 0.88)');
  const gDnShared = ctx.createLinearGradient(0, baseY, 0, baseY + maxBarH * 0.38);
  gDnShared.addColorStop(0.0, 'rgba(180, 194, 216, 0.16)');
  gDnShared.addColorStop(1.0, 'rgba(180, 194, 216, 0.0)');

  ctx.save();
  for (let i = 0; i <= numBars; i++) {
    const xNorm = i / numBars;
    const x = marginX + xNorm * spanW;
    const amp = spectrumAmp(xNorm, phase);
    const barH = amp * maxBarH;
    const isMajor = (i % 10 === 0);

    // Subtle baseline graduation tick
    ctx.strokeStyle = isMajor ? 'rgba(232, 206, 158, 0.42)' : 'rgba(180, 192, 210, 0.16)';
    ctx.lineWidth = (isMajor ? 1.8 : 1.1) * S;
    ctx.beginPath();
    ctx.moveTo(x, baseY - (isMajor ? 10 : 5) * S);
    ctx.lineTo(x, baseY + (isMajor ? 10 : 5) * S);
    ctx.stroke();

    if (barH > 4 * S) {
      ctx.strokeStyle = gUpShared;
      ctx.lineWidth = (isMajor ? 2.6 : 1.8) * S;
      ctx.beginPath();
      ctx.moveTo(x, baseY);
      ctx.lineTo(x, baseY - barH);
      ctx.stroke();

      const refH = barH * 0.38;
      ctx.strokeStyle = gDnShared;
      ctx.lineWidth = 1.4 * S;
      ctx.beginPath();
      ctx.moveTo(x, baseY);
      ctx.lineTo(x, baseY + refH);
      ctx.stroke();

      // Precision champagne peak cap node floating crisply 7px above stem tip
      if (amp > 0.12) {
        ctx.fillStyle = 'rgba(244, 222, 178, ' + clamp(0.35 + amp * 0.65, 0, 1).toFixed(3) + ')';
        ctx.beginPath();
        ctx.arc(x, baseY - barH - 7 * S, (isMajor ? 3.4 : 2.3) * S, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  ctx.restore();

  // 4) 7 Layered Flowing Fourier Harmonic Ribbons (silky architectural volume, zero blur!)
  const pts = 320;
  // Soft translucent luminous fill beneath the hero primary ribbon
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(marginX, baseY);
  for (let i = 0; i <= pts; i++) {
    const xNorm = i / pts;
    const x = marginX + xNorm * spanW;
    const y = baseY - harmonicY(xNorm, phase, 0) * waveAmp;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(marginX + spanW, baseY);
  ctx.closePath();
  const fillG = ctx.createLinearGradient(0, baseY - waveAmp, 0, baseY + waveAmp * 0.5);
  fillG.addColorStop(0.0, 'rgba(238, 214, 168, 0.11)');
  fillG.addColorStop(0.5, 'rgba(216, 226, 242, 0.04)');
  fillG.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = fillG;
  ctx.fill();
  ctx.restore();

  // Draw secondary harmonic ribbons back-to-front, ending with razor-sharp Hero Champagne-Pearl Ribbon!
  const layers = [
    { idx: 6, ampScale: 0.56, lw: 1.3, col: ['rgba(164,180,204,0.14)', 'rgba(186,202,226,0.22)', 'rgba(164,180,204,0.14)'] },
    { idx: 5, ampScale: 0.66, lw: 1.5, col: ['rgba(176,190,214,0.18)', 'rgba(202,216,238,0.28)', 'rgba(176,190,214,0.18)'] },
    { idx: 4, ampScale: 0.76, lw: 1.8, col: ['rgba(196,208,226,0.22)', 'rgba(226,210,180,0.36)', 'rgba(196,208,226,0.22)'] },
    { idx: 3, ampScale: 0.84, lw: 2.1, col: ['rgba(210,220,234,0.28)', 'rgba(238,214,166,0.46)', 'rgba(210,220,234,0.28)'] },
    { idx: 2, ampScale: 0.92, lw: 2.6, col: ['rgba(226,232,242,0.38)', 'rgba(244,224,182,0.62)', 'rgba(226,232,242,0.38)'] },
    { idx: 1, ampScale: 0.96, lw: 3.1, col: ['rgba(238,242,248,0.52)', 'rgba(248,232,196,0.78)', 'rgba(238,242,248,0.52)'] },
    { idx: 0, ampScale: 1.00, lw: 4.4, col: ['rgba(245,247,252,0.72)', 'rgba(255,248,234,1.00)', 'rgba(232,202,148,0.88)'] },
  ];

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  for (const ly of layers) {
    const lg = ctx.createLinearGradient(marginX, baseY, W - marginX, baseY);
    lg.addColorStop(0.0, 'rgba(0,0,0,0)');
    lg.addColorStop(0.14, ly.col[0]);
    lg.addColorStop(0.50, ly.col[1]);
    lg.addColorStop(0.86, ly.col[2]);
    lg.addColorStop(1.0, 'rgba(0,0,0,0)');

    // Subtle luminous optical aura directly behind Hero Primary Ribbon (idx === 0) for thumbnail pop!
    if (ly.idx === 0) {
      ctx.save();
      ctx.strokeStyle = 'rgba(248, 224, 174, 0.14)';
      ctx.lineWidth = 13.0 * S;
      ctx.beginPath();
      for (let i = 0; i <= pts; i++) {
        const xNorm = i / pts;
        const x = marginX + xNorm * spanW;
        const y = baseY - harmonicY(xNorm, phase, 0) * waveAmp;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
    }

    ctx.strokeStyle = lg;
    ctx.lineWidth = ly.lw * S;
    ctx.beginPath();
    for (let i = 0; i <= pts; i++) {
      const xNorm = i / pts;
      const x = marginX + xNorm * spanW;
      const y = baseY - harmonicY(xNorm, phase, ly.idx) * waveAmp * ly.ampScale;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  // 5) 5 Precision Luminous Harmonic Nodes riding cleanly on the Hero Primary Ribbon
  const nodePositions = [0.22, 0.36, 0.50, 0.64, 0.78];
  for (const xNorm of nodePositions) {
    const x = marginX + xNorm * spanW;
    const y = baseY - harmonicY(xNorm, phase, 0) * waveAmp;

    const halo = ctx.createRadialGradient(x, y, 2 * S, x, y, 28 * S);
    halo.addColorStop(0.0, 'rgba(255, 240, 210, 0.65)');
    halo.addColorStop(0.45, 'rgba(232, 200, 142, 0.20)');
    halo.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(x, y, 28 * S, 0, Math.PI * 2);
    ctx.fill();

    // Precision architectural outer ring + solid pearl core
    ctx.strokeStyle = 'rgba(244, 222, 178, 0.85)';
    ctx.lineWidth = 1.8 * S;
    ctx.beginPath();
    ctx.arc(x, y, 9.5 * S, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#FFFDF8';
    ctx.beginPath();
    ctx.arc(x, y, 4.2 * S, 0, Math.PI * 2);
    ctx.fill();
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
    const outDir = path.join(STUDIO_DIR, 'tmp_batch2_proof');
    fs.mkdirSync(outDir, { recursive: true });
    const outPng = path.join(outDir, `spectrum_${isVertical ? '9x16' : '16x9'}_f${opts.stillFrame}.png`);
    const cropPng = path.join(outDir, `spectrum_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);

    await renderCanvas4k({ drawScript: DRAW_SCRIPT, outPath: outPng, width, height, fps: opts.fps, frames, stillFrame: opts.stillFrame });
    const cropX = Math.round(width * 0.5 - 480);
    const cropY = Math.round(height * 0.56 - 320);
    execFileSync('ffmpeg', ['-y', '-i', outPng, '-vf', `crop=960:540:${cropX}:${cropY}`, cropPng, '-loglevel', 'error']);
    console.log(`[STILL PASS] ${width}x${height} f=${opts.stillFrame} in ${((Date.now() - t0) / 1000).toFixed(2)}s -> ${outPng}`);
    return;
  }

  const filename = isVertical
    ? 'Minimalist luxury harmonic audio spectrum wave champagne vertical 4K.mp4'
    : 'Minimalist luxury harmonic audio spectrum wave champagne black 4K loop.mp4';
  const targetDir = opts.outDir ? path.resolve(opts.outDir) : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K'), 8);
  const outMp4 = path.join(targetDir, filename);

  console.log(`[Render Spectrum 4K] ${width}x${height} @ ${opts.fps}fps (${frames} frames) -> ${outMp4}`);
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
