import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// Pure Vector 4K Swiss Chronograph Minimalist 10-Second Countdown Timer
// Designed for maximum commercial utility (standalone dark luxury OR Screen-blend overlay):
// - Zero English text labels (universal global buyer usability)
// - Pure black #000000 edges (seamless Screen blend compositing without box borders)
// - Dual-concentric precision 60-tick Swiss horology dial + overall 10s champagne ring
// - Tabular Montserrat Light hero numerals + live centiseconds sub-dial
// - Restrained mechanical ease-out settle + concentric pulse ripple on every second beat
const DRAW_SCRIPT = `
function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
function easeOutQuint(t) { return 1 - Math.pow(1 - t, 5); }
function smoothstep(t) { return t * t * (3 - 2 * t); }

function drawTabularDigits(ctx, text, cx, cy, charAdvance) {
  const n = text.length;
  const startX = cx - ((n - 1) * charAdvance) / 2;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 0; i < n; i++) {
    ctx.fillText(text[i], startX + i * charAdvance, cy);
  }
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const S = Math.min(W, H) / 2160; // 1.0 at 3840x2160 AND 2160x3840!
  const cx = W * 0.5;
  const cy = H * 0.5;
  const tSec = frameIdx / fps; // 0.0 .. 11.0s
  const startVal = cfg.startVal || 10;

  // Determine active second state:
  // t = 0.0..10.0 -> counting 10, 09, ..., 01 (each lasts exactly 1.0s)
  // t = 10.0..11.0 -> final 00 celebration lock (1.0s clean handle)
  const isFinal = tSec >= startVal;
  const elapsedInt = Math.min(startVal, Math.floor(tSec));
  const currentNum = Math.max(0, startVal - elapsedInt);
  const frac = isFinal ? clamp(tSec - startVal, 0, 1) : (tSec - elapsedInt);
  const overallRemaining = clamp((startVal - tSec) / startVal, 0, 1);

  // 1) Deep Obsidian Studio Canvas (fades cleanly to pure #000000 before edges -> perfect Screen overlay!)
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  const bgGrad = ctx.createRadialGradient(cx, cy, 40 * S, cx, cy, 1180 * S);
  bgGrad.addColorStop(0.0, 'rgba(20, 24, 33, 1.0)');
  bgGrad.addColorStop(0.42, 'rgba(10, 12, 17, 1.0)');
  bgGrad.addColorStop(0.78, 'rgba(3, 4, 6, 1.0)');
  bgGrad.addColorStop(1.0, 'rgba(0, 0, 0, 1.0)');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Ultra-subtle champagne ambient breath behind dial (restrained, zero mud)
  const beatGlowAlpha = isFinal
    ? 0.085 * (1 - easeOutCubic(frac) * 0.55)
    : 0.055 * (1 - easeOutCubic(clamp(frac / 0.55, 0, 1))) + 0.025;
  const haloGrad = ctx.createRadialGradient(cx, cy, 120 * S, cx, cy, 780 * S);
  haloGrad.addColorStop(0.0, 'rgba(232, 206, 158, ' + beatGlowAlpha.toFixed(4) + ')');
  haloGrad.addColorStop(0.65, 'rgba(180, 195, 220, ' + (beatGlowAlpha * 0.25).toFixed(4) + ')');
  haloGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = haloGrad;
  ctx.fillRect(0, 0, W, H);

  // 2) Broadcast Architectural Corner Registration Brackets & Micro-Crosshairs (restrained precision)
  const padX = Math.round(W * 0.068);
  const padY = Math.round(H * 0.085);
  const arm = 34 * S;
  ctx.save();
  ctx.strokeStyle = 'rgba(216, 222, 232, 0.22)';
  ctx.lineWidth = 2.0 * S;
  const corners = [
    [padX, padY, 1, 1],
    [W - padX, padY, -1, 1],
    [padX, H - padY, 1, -1],
    [W - padX, H - padY, -1, -1],
  ];
  for (const [x, y, sx, sy] of corners) {
    ctx.beginPath();
    ctx.moveTo(x, y + sy * arm);
    ctx.lineTo(x, y);
    ctx.lineTo(x + sx * arm, y);
    ctx.stroke();
  }
  // Subtle flanking axis micro-ticks (horizontal in landscape, vertical in portrait editorial balance)
  ctx.strokeStyle = 'rgba(216, 222, 232, 0.16)';
  ctx.lineWidth = 1.6 * S;
  if (W > H) {
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(cx + side * 865 * S, cy);
      ctx.lineTo(cx + side * 985 * S, cy);
      ctx.stroke();
      ctx.fillStyle = 'rgba(232, 206, 158, 0.48)';
      ctx.beginPath();
      ctx.arc(cx + side * 845 * S, cy, 3.2 * S, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(cx, cy + side * 880 * S);
      ctx.lineTo(cx, cy + side * 1060 * S);
      ctx.stroke();
      ctx.fillStyle = 'rgba(232, 206, 158, 0.48)';
      ctx.beginPath();
      ctx.arc(cx, cy + side * 855 * S, 3.2 * S, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  // Dial Geometry Radii
  const R_OVERALL = 772 * S;
  const R_TICKS_OUT = 720 * S;
  const R_SWEEP = 640 * S;
  const R_INNER = 562 * S;
  const START_ANG = -Math.PI * 0.5;

  // 3) Concentric Precision Pulse Ripple on each second beat
  const pulseT = clamp(frac / 0.58, 0, 1);
  if (pulseT < 1) {
    const pe = easeOutCubic(pulseT);
    const pulseR = R_SWEEP + pe * (isFinal ? 210 : 145) * S;
    const pulseAlpha = (1 - pe) * (isFinal ? 0.50 : 0.28);
    ctx.save();
    ctx.strokeStyle = isFinal
      ? 'rgba(238, 212, 162, ' + pulseAlpha.toFixed(4) + ')'
      : 'rgba(224, 230, 240, ' + pulseAlpha.toFixed(4) + ')';
    ctx.lineWidth = (2.6 - 1.6 * pe) * S;
    ctx.beginPath();
    ctx.arc(cx, cy, pulseR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // 4) Overall 10-Second Outer Champagne Progress Hairline Ring (R = 772)
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.065)';
  ctx.lineWidth = 2.5 * S;
  ctx.beginPath();
  ctx.arc(cx, cy, R_OVERALL, 0, Math.PI * 2);
  ctx.stroke();

  if (overallRemaining > 0.001) {
    ctx.strokeStyle = 'rgba(228, 198, 146, 0.62)';
    ctx.lineWidth = 3.2 * S;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(cx, cy, R_OVERALL, START_ANG, START_ANG + Math.PI * 2 * overallRemaining, false);
    ctx.stroke();
  } else if (isFinal) {
    const lockAlpha = 0.72 * (1 - 0.35 * easeOutCubic(frac));
    ctx.strokeStyle = 'rgba(238, 210, 158, ' + lockAlpha.toFixed(4) + ')';
    ctx.lineWidth = 3.5 * S;
    ctx.beginPath();
    ctx.arc(cx, cy, R_OVERALL, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  // 5) Outer 60-Tick Precision Swiss Horology Dial (with dynamic sweep illumination!)
  // Mechanical-fluid 1-second sweep curve
  const sweepProg = isFinal ? 1.0 : (0.80 * frac + 0.20 * smoothstep(frac));
  const sweepAngle = START_ANG + Math.PI * 2 * sweepProg;

  ctx.save();
  for (let i = 0; i < 60; i++) {
    const u = i / 60;
    const ang = START_ANG + u * Math.PI * 2;
    const isCardinal = (i % 15 === 0);
    const isMajor = (i % 5 === 0);

    const len = (isCardinal ? 38 : (isMajor ? 24 : 13)) * S;
    const lw = (isCardinal ? 4.2 : (isMajor ? 2.6 : 1.6)) * S;
    const r0 = R_TICKS_OUT - len;
    const r1 = R_TICKS_OUT;

    // Trail highlight right behind the sweeping chronograph hand
    let dist = sweepProg - u;
    if (dist < 0) dist += 1;
    const trail = isFinal ? (0.45 * (1 - 0.5 * frac)) : (u <= sweepProg ? Math.max(0, 1 - dist / 0.16) : 0);

    let color;
    if (trail > 0.05) {
      const a = (isCardinal ? 0.96 : (isMajor ? 0.86 : 0.72)) * (0.45 + 0.55 * trail);
      color = 'rgba(240, 214, 164, ' + a.toFixed(3) + ')';
    } else if (isCardinal) {
      color = 'rgba(238, 241, 247, 0.82)';
    } else if (isMajor) {
      color = 'rgba(164, 174, 190, 0.52)';
    } else {
      color = 'rgba(110, 120, 138, 0.30)';
    }

    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    ctx.lineCap = 'butt';
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
    ctx.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
    ctx.stroke();
  }
  ctx.restore();

  // 6) Primary Precision 1-Second Sweeping Chronograph Arc (R = 640)
  ctx.save();
  // Recessed dark platinum track
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.085)';
  ctx.lineWidth = 6.0 * S;
  ctx.beginPath();
  ctx.arc(cx, cy, R_SWEEP, 0, Math.PI * 2);
  ctx.stroke();

  // Sweeping metallic champagne-to-pearl gradient arc
  const arcGrad = ctx.createLinearGradient(cx - R_SWEEP, cy - R_SWEEP, cx + R_SWEEP, cy + R_SWEEP);
  arcGrad.addColorStop(0.0, '#F5F7FA');
  arcGrad.addColorStop(0.5, '#EED6AA');
  arcGrad.addColorStop(1.0, '#CFA96E');

  ctx.strokeStyle = arcGrad;
  ctx.lineWidth = 7.5 * S;
  ctx.lineCap = 'round';
  ctx.beginPath();
  if (isFinal) {
    ctx.arc(cx, cy, R_SWEEP, 0, Math.PI * 2);
  } else if (sweepProg > 0.002) {
    ctx.arc(cx, cy, R_SWEEP, START_ANG, sweepAngle, false);
  }
  ctx.stroke();

  // Crisp luminous champagne head indicator dot + restrained optical glow
  if (!isFinal) {
    const hx = cx + Math.cos(sweepAngle) * R_SWEEP;
    const hy = cy + Math.sin(sweepAngle) * R_SWEEP;

    const dotGlow = ctx.createRadialGradient(hx, hy, 2 * S, hx, hy, 36 * S);
    dotGlow.addColorStop(0.0, 'rgba(255, 240, 210, 0.72)');
    dotGlow.addColorStop(0.45, 'rgba(232, 198, 138, 0.24)');
    dotGlow.addColorStop(1.0, 'rgba(232, 198, 138, 0)');
    ctx.fillStyle = dotGlow;
    ctx.beginPath();
    ctx.arc(hx, hy, 36 * S, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FFFDF8';
    ctx.beginPath();
    ctx.arc(hx, hy, 8.5 * S, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // 7) Inner Orbital Framing Hairline Ring + 4 Cardinal Micro-Diamonds (R = 562)
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.13)';
  ctx.lineWidth = 1.6 * S;
  ctx.beginPath();
  ctx.arc(cx, cy, R_INNER, 0, Math.PI * 2);
  ctx.stroke();

  // Delicate secondary dashed orbital arc (quiet horological precision)
  ctx.strokeStyle = 'rgba(228, 204, 158, 0.18)';
  ctx.lineWidth = 1.4 * S;
  ctx.setLineDash([4 * S, 14 * S]);
  ctx.beginPath();
  ctx.arc(cx, cy, R_INNER - 18 * S, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // 4 cardinal micro-diamonds
  ctx.fillStyle = 'rgba(235, 210, 165, 0.78)';
  for (let k = 0; k < 4; k++) {
    const a = START_ANG + k * Math.PI * 0.5;
    const dx = cx + Math.cos(a) * R_INNER;
    const dy = cy + Math.sin(a) * R_INNER;
    ctx.save();
    ctx.translate(dx, dy);
    ctx.rotate(Math.PI * 0.25);
    const sz = 6.5 * S;
    ctx.fillRect(-sz * 0.5, -sz * 0.5, sz, sz);
    ctx.restore();
  }
  ctx.restore();

  // 8) Hero Tabular Numeral with Swiss Mechanical Settle Choreography
  const numStr = String(currentNum).padStart(2, '0');
  let numScale = 1.0;
  let numAlpha = 1.0;
  if (isFinal) {
    const e = easeOutQuint(clamp(frac / 0.26, 0, 1));
    numScale = 1.06 - 0.06 * e;
    numAlpha = 0.65 + 0.35 * e;
  } else if (frac < 0.16) {
    const e = easeOutQuint(frac / 0.16);
    numScale = 1.055 - 0.055 * e;
    numAlpha = 0.48 + 0.52 * e;
  } else if (frac > 0.89) {
    const u = (frac - 0.89) / 0.11;
    numScale = 1.0 - 0.032 * smoothstep(u);
    numAlpha = 1.0 - 0.45 * smoothstep(u);
  }

  ctx.save();
  ctx.translate(cx, cy - 34 * S);
  ctx.scale(numScale, numScale);
  ctx.globalAlpha = numAlpha;

  const numFontPx = Math.round(410 * S);
  ctx.font = '300 ' + numFontPx + 'px StudioMontserrat, sans-serif';

  // Subtle luminous pearl-to-silver vertical metallic gradient on digits
  const numGrad = ctx.createLinearGradient(0, -180 * S, 0, 180 * S);
  if (isFinal) {
    numGrad.addColorStop(0.0, '#FFFDF7');
    numGrad.addColorStop(0.55, '#F3DFBA');
    numGrad.addColorStop(1.0, '#D4B074');
  } else {
    numGrad.addColorStop(0.0, '#FFFFFF');
    numGrad.addColorStop(0.62, '#ECEFF5');
    numGrad.addColorStop(1.0, '#BFC7D4');
  }
  ctx.fillStyle = numGrad;
  drawTabularDigits(ctx, numStr, 0, 0, 260 * S);
  ctx.restore();

  // 9) Restrained Champagne Horizontal Hairline Divider + Live Tabular Centiseconds Sub-Dial
  const divY = cy + 178 * S;
  const divHalfW = 112 * S;
  ctx.save();
  const divGrad = ctx.createLinearGradient(cx - divHalfW, divY, cx + divHalfW, divY);
  divGrad.addColorStop(0.0, 'rgba(230, 200, 148, 0)');
  divGrad.addColorStop(0.25, 'rgba(230, 200, 148, 0.65)');
  divGrad.addColorStop(0.75, 'rgba(230, 200, 148, 0.65)');
  divGrad.addColorStop(1.0, 'rgba(230, 200, 148, 0)');
  ctx.strokeStyle = divGrad;
  ctx.lineWidth = 2.0 * S;
  ctx.beginPath();
  ctx.moveTo(cx - divHalfW, divY);
  ctx.lineTo(cx + divHalfW, divY);
  ctx.stroke();

  // Live remaining centiseconds (.99 -> .00) strictly tabular digits with optical period kerning
  const remMs = isFinal ? 0 : Math.floor((1 - frac) * 100) % 100;
  const d1 = String(Math.floor(remMs / 10));
  const d2 = String(remMs % 10);
  ctx.font = '500 ' + Math.round(58 * S) + 'px StudioMontserrat, sans-serif';
  ctx.fillStyle = isFinal ? 'rgba(238, 210, 158, 0.94)' : 'rgba(218, 198, 162, 0.84)';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const msY = cy + 252 * S;
  ctx.fillText('.', cx - 44 * S, msY - 2 * S);
  ctx.fillText(d1, cx - 12 * S, msY);
  ctx.fillText(d2, cx + 28 * S, msY);
  ctx.restore();

  // 10) Precision 10-Dot Progress Pip Row below sub-dial (subtle luxury chronograph detail)
  ctx.save();
  const pipY = cy + 340 * S;
  const pipGap = 24 * S;
  const pipStartX = cx - ((startVal - 1) * pipGap) / 2;
  for (let p = 0; p < startVal; p++) {
    const active = !isFinal && p < currentNum;
    const isCurrent = !isFinal && p === (currentNum - 1);
    const r = (isCurrent ? 4.2 : 3.0) * S;
    ctx.fillStyle = isCurrent
      ? '#F2D6A2'
      : (active ? 'rgba(226, 232, 242, 0.58)' : 'rgba(255, 255, 255, 0.12)');
    ctx.beginPath();
    ctx.arc(pipStartX + p * pipGap, pipY, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
`;

function parseCli(argv) {
  const opts = {
    mode: 'video', // 'still' | 'video'
    aspect: '16:9', // '16:9' | '9:16'
    stillFrame: 70, // t = 2.33s (shows "08" mid-sweep with active champagne arc & ticks!)
    fps: 30,
    durationSec: 11,
  };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--still') {
      opts.mode = 'still';
      if (argv[i + 1] && !argv[i + 1].startsWith('--')) opts.stillFrame = Number(argv[++i]);
    } else if (argv[i] === '--aspect') {
      opts.aspect = argv[++i];
    } else if (argv[i] === '--fps') {
      opts.fps = Number(argv[++i]);
    }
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
    const outDir = path.join(STUDIO_DIR, 'tmp_tier1_proof');
    fs.mkdirSync(outDir, { recursive: true });
    const outPng = path.join(outDir, `countdown_${isVertical ? '9x16' : '16x9'}_f${opts.stillFrame}.png`);
    const cropPng = path.join(outDir, `countdown_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);

    await renderCanvas4k({
      drawScript: DRAW_SCRIPT,
      outPath: outPng,
      width,
      height,
      fps: opts.fps,
      frames,
      stillFrame: opts.stillFrame,
      config: { startVal: 10 },
    });

    // Extract 100% native 4K pixel crop centered on upper-right numeral edge + sweeping champagne head + 60-tick dial!
    const cropX = Math.round(width * 0.5 - 120);
    const cropY = Math.round(height * 0.5 - 780);
    execFileSync('ffmpeg', [
      '-y', '-i', outPng,
      '-vf', `crop=960:540:${cropX}:${cropY}`,
      cropPng, '-loglevel', 'error',
    ]);
    console.log(`[STILL PASS] ${width}x${height} rendered in ${((Date.now() - t0) / 1000).toFixed(2)}s`);
    console.log(`  Full: ${outPng}`);
    console.log(`  Crop: ${cropPng}`);
    return;
  }

  const filename = isVertical
    ? 'Minimalist luxury 10 second countdown timer obsidian gold vertical 4K.mp4'
    : 'Minimalist luxury 10 second countdown timer obsidian gold dial 4K.mp4';
  const outMp4 = path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K', filename);

  console.log(`[Render Tier-1 4K] ${width}x${height} @ ${opts.fps}fps (${frames} frames) -> ${outMp4}`);
  await renderCanvas4k({
    drawScript: DRAW_SCRIPT,
    outPath: outMp4,
    width,
    height,
    fps: opts.fps,
    frames,
    crf: 14,
    config: { startVal: 10 },
    onProgress: (done, total) => {
      if (done === 1 || done % 30 === 0 || done === total) {
        const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
        console.log(`  frame ${done}/${total} (${elapsed}s)`);
      }
    },
  });

  const probe = execFileSync('ffprobe', [
    '-v', 'error',
    '-select_streams', 'v:0',
    '-show_entries', 'stream=width,height,r_frame_rate,codec_name,pix_fmt,bit_rate:format=duration,size',
    '-of', 'default=nw=1',
    outMp4,
  ], { encoding: 'utf8' });
  console.log(`\n[DONE in ${((Date.now() - t0) / 1000).toFixed(1)}s]\n${probe}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
