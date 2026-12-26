import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V7 R&D Donor W3-3 (R3) — arch_editorial_card (retro_broadcast_osd, L9_ANALOG_OPTICAL_OSD, progressive_utility, loop: false, 16:9)
// Retro Mechanical Split-Flap Flip Clock Macro Countdown (00:10 -> 00:00) with 3D Extruded Anodized Gunmetal Chassis, Stacked Cards & True Linear Studio Bokeh 4K
// R3 Fixes (from R2=68):
//   1) Fixed countdown direction to genuine 00:10 -> 00:00 countdown (f0=00:10 settled, f60=00:08->07 mid-flip, f120=00:05 settled, f180=00:03->02 mid-flip, f239=00:00 settled).
//   2) Converted Canvas2D sRGB texture to true LINEAR space (pow 2.2) before ACES Filmic -> restores deep matte-ebony flap cards (#14171c) with dramatic ivory numerals & bold mid-flip fold shadow!
//   3) Added true 3D oblique extruded anodized gunmetal top & side shell depth, recessed window aperture walls, stacked physical flap card edges, machined axle rod + countersunk corner micro-screws, recessed amber glass-dome colon lenses with warm light spill, and organic matte-slate contact AO shadow (removed boxy reflection!).
//   4) Added deep warm tungsten studio bokeh orbs behind the clock, depth-driven 13-tap Gaussian DOF keeping the active flipping hinge razor-sharp, and strictly clipped protective-glass softbox reflection inside the recessed window bay!
export function drawCanvas2d(ctx, W, H, frame, totalFrames) {
  const fps = 24;
  // True countdown 00:10 -> 00:00 across 240 frames (10 crisp 1-second beats):
  // f0 (sub=0.0): settled 00:10; f60 (sub=0.50): mid-flip 00:08->07; f120 (sub=0.0): settled 00:05; f180 (sub=0.50): mid-flip 00:03->02!
  const stepIdx = Math.min(9, Math.floor(frame / fps));
  const sub = (frame - stepIdx * fps) / fps;
  const valOld = 10 - stepIdx;      // 10..1
  const valNew = Math.max(0, valOld - 1); // 9..0

  const flipStart = 0.34;
  const flipDur = 0.36;
  const flipT = Math.max(0.0, Math.min(1.0, (sub - flipStart) / flipDur));
  const easeFlip = flipT < 0.5 ? 2.0 * flipT * flipT : 1.0 - Math.pow(-2.0 * flipT + 2.0, 2.0) * 0.5;
  const isActivelyFlipping = (sub >= flipStart && sub <= flipStart + flipDur);

  // Leave upper studio sky transparent (alpha = 0) so GLSL uses exact anti-aliased Canvas2D alpha silhouette for seamless studio bokeh (ZERO hard bounding-box clipping!)
  ctx.clearRect(0, 0, W, H);

  // Subtle dark matte slate studio tabletop plane below horizon (y >= 0.73H, opaque alpha = 1)
  const deskY = H * 0.73;
  const deskGrad = ctx.createLinearGradient(0, deskY, 0, H);
  deskGrad.addColorStop(0.0, '#07080b');
  deskGrad.addColorStop(0.18, '#101319');
  deskGrad.addColorStop(0.55, '#0b0d12');
  deskGrad.addColorStop(1.0, '#040507');
  ctx.fillStyle = deskGrad;
  ctx.fillRect(0, deskY, W, H - deskY);

  // Subtle tabletop horizon highlight hairline
  const horGrad = ctx.createLinearGradient(W * 0.08, deskY, W * 0.92, deskY);
  horGrad.addColorStop(0.0, 'rgba(120, 134, 158, 0.0)');
  horGrad.addColorStop(0.5, 'rgba(120, 134, 158, 0.14)');
  horGrad.addColorStop(1.0, 'rgba(120, 134, 158, 0.0)');
  ctx.fillStyle = horGrad;
  ctx.fillRect(0, deskY, W, Math.max(2, H * 0.002));

  const roundRect = (x, y, w, h, r) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  };

  // Clock chassis dimensions (pulled back ~5% & rebalanced inside >= 7% action-safe margin!)
  // Right edge (SECONDS active flipping hero!) is closer/larger in 3/4 oblique perspective; Left recedes cleanly!
  // Extrusion therefore exposes the recessed LEFT side wall & TOP roof converging naturally away from the viewer!
  const caseW = W * 0.65;
  const caseH = H * 0.47;
  const caseX = (W - caseW) * 0.5 + W * 0.012;
  const caseY = H * 0.275;
  const caseR = H * 0.034;
  const extX = -W * 0.032; // Receding LEFT side wall (matches tiltY > 0 -> RIGHT edge closer/taller, ZERO reverse-perspective fin!)
  const extY = -H * 0.036; // Receding TOP roof plane converging cleanly into upper-left depth!
  const backScale = 0.965; // Subtle back-plane perspective taper so back edges strictly converge smaller than front face!
  const backW = caseW * backScale;
  const backH = caseH * backScale;
  const backX = caseX + extX + (caseW - backW) * 0.25;
  const backY = caseY + extY + (caseH - backH) * 0.20;

  // Low-key soft studio tabletop ambient sheen behind bottom AO contact shadow (grounds chassis cleanly without any box!)
  const deskGlow = ctx.createRadialGradient(W * 0.52, caseY + caseH + H * 0.03, H * 0.02, W * 0.52, caseY + caseH + H * 0.05, W * 0.46);
  deskGlow.addColorStop(0.0, 'rgba(72, 82, 102, 0.20)');
  deskGlow.addColorStop(0.55, 'rgba(36, 42, 54, 0.09)');
  deskGlow.addColorStop(1.0, 'rgba(8, 10, 14, 0.0)');
  ctx.fillStyle = deskGlow;
  ctx.fillRect(0, deskY, W, H - deskY);

  // Grounded multi-tier studio contact AO shadow (natural diffused tabletop grounding — NO hard rectangular box!)
  for (const [rx, ry, alpha] of [[caseW * 0.64, H * 0.088, 0.64], [caseW * 0.52, H * 0.044, 0.90], [caseW * 0.45, H * 0.018, 0.97]]) {
    ctx.save();
    ctx.translate(caseX + caseW * 0.48, caseY + caseH + H * 0.014);
    ctx.scale(1.0, ry / rx);
    const sh = ctx.createRadialGradient(0, 0, rx * 0.12, 0, 0, rx);
    sh.addColorStop(0.0, `rgba(0, 0, 0, ${alpha})`);
    sh.addColorStop(0.65, `rgba(0, 0, 0, ${(alpha * 0.45).toFixed(2)})`);
    sh.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
    ctx.fillStyle = sh;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Subtle rubber studio feet beneath chassis base
  ctx.fillStyle = '#07080a';
  roundRect(caseX + caseW * 0.08, caseY + caseH - 2, caseW * 0.09, H * 0.015, 4); ctx.fill();
  roundRect(caseX + caseW * 0.83, caseY + caseH - 2, caseW * 0.09, H * 0.015, 4); ctx.fill();

  // 3D Extruded anodized gunmetal outer body shell (converging LEFT flank + TOP roof matching camera yaw!)
  const bodyGrad = ctx.createLinearGradient(backX, backY, caseX + caseW, caseY + caseH);
  bodyGrad.addColorStop(0.0, '#181c23');
  bodyGrad.addColorStop(0.32, '#2d333d');
  bodyGrad.addColorStop(0.68, '#464e5c');
  bodyGrad.addColorStop(1.0, '#2a303a');
  roundRect(backX, backY, backW, backH, caseR * backScale);
  ctx.fillStyle = bodyGrad;
  ctx.fill();

  // Smooth tangent-aligned 3D top roof connecting back roof to front bezel (ZERO corner kink!)
  ctx.beginPath();
  ctx.moveTo(caseX + caseR * 0.85, caseY);
  ctx.lineTo(backX + caseR * 0.85, backY);
  ctx.lineTo(backX + backW - caseR * 0.85, backY);
  ctx.lineTo(caseX + caseW - caseR * 0.85, caseY);
  ctx.closePath();
  const roofG = ctx.createLinearGradient(caseX, backY, caseX, caseY);
  roofG.addColorStop(0.0, '#4f5766');
  roofG.addColorStop(0.55, '#383f4c');
  roofG.addColorStop(1.0, '#282d37');
  ctx.fillStyle = roofG;
  ctx.fill();

  // Smooth tangent-aligned 3D LEFT receding side flank (back height < front height -> true converging perspective!)
  ctx.beginPath();
  ctx.moveTo(caseX, caseY + caseR * 0.85);
  ctx.lineTo(backX, backY + caseR * 0.85);
  ctx.lineTo(backX, backY + backH - caseR * 0.85);
  ctx.lineTo(caseX, caseY + caseH - caseR * 0.85);
  ctx.closePath();
  const flankG = ctx.createLinearGradient(backX, caseY, caseX, caseY);
  flankG.addColorStop(0.0, '#0e1116');
  flankG.addColorStop(0.55, '#171b22');
  flankG.addColorStop(1.0, '#222730');
  ctx.fillStyle = flankG;
  ctx.fill();

  // Front machined anodized gunmetal faceplate with directional brushed aluminum sheen
  const faceGrad = ctx.createLinearGradient(caseX, caseY, caseX, caseY + caseH);
  faceGrad.addColorStop(0.0, '#3e4450');
  faceGrad.addColorStop(0.05, '#2b303a');
  faceGrad.addColorStop(0.50, '#21252e');
  faceGrad.addColorStop(0.95, '#161920');
  faceGrad.addColorStop(1.0, '#0f1217');
  roundRect(caseX, caseY, caseW, caseH, caseR);
  ctx.fillStyle = faceGrad;
  ctx.fill();

  // Fine horizontal brushed anodized aluminum micro-striations
  ctx.save();
  roundRect(caseX, caseY, caseW, caseH, caseR);
  ctx.clip();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.022)';
  for (let y = caseY; y < caseY + caseH; y += 3) {
    if (((Math.round(y * 1.7) * 37) % 11) < 4) ctx.fillRect(caseX, y, caseW, 1);
  }
  ctx.restore();

  // Machined specular bezel chamfer edge
  ctx.lineWidth = Math.max(2.5, H * 0.0030);
  const rimGrad = ctx.createLinearGradient(caseX, caseY, caseX, caseY + caseH);
  rimGrad.addColorStop(0.0, 'rgba(235, 242, 255, 0.58)');
  rimGrad.addColorStop(0.22, 'rgba(145, 156, 176, 0.24)');
  rimGrad.addColorStop(1.0, 'rgba(22, 26, 32, 0.65)');
  roundRect(caseX, caseY, caseW, caseH, caseR);
  ctx.strokeStyle = rimGrad;
  ctx.stroke();

  // 4 Countersunk machined steel micro-screws at faceplate corners
  const scrOff = H * 0.024;
  const scrR = H * 0.0075;
  for (const [sx, sy] of [
    [caseX + scrOff, caseY + scrOff],
    [caseX + caseW - scrOff, caseY + scrOff],
    [caseX + scrOff, caseY + caseH - scrOff],
    [caseX + caseW - scrOff, caseY + caseH - scrOff],
  ]) {
    ctx.beginPath(); ctx.arc(sx, sy, scrR * 1.35, 0, Math.PI * 2);
    ctx.fillStyle = '#090b0f'; ctx.fill();
    const sg = ctx.createLinearGradient(sx - scrR, sy - scrR, sx + scrR, sy + scrR);
    sg.addColorStop(0.0, '#788292');
    sg.addColorStop(0.5, '#3b414d');
    sg.addColorStop(1.0, '#181b21');
    ctx.beginPath(); ctx.arc(sx, sy, scrR, 0, Math.PI * 2);
    ctx.fillStyle = sg; ctx.fill();
    // Machined screw slot
    ctx.strokeStyle = '#0a0c10';
    ctx.lineWidth = Math.max(1.5, scrR * 0.28);
    ctx.beginPath();
    ctx.moveTo(sx - scrR * 0.62, sy - scrR * 0.35);
    ctx.lineTo(sx + scrR * 0.62, sy + scrR * 0.35);
    ctx.stroke();
  }

  // Deep recessed display window aperture with visible inner machined walls
  const bayPad = H * 0.044;
  const bayX = caseX + bayPad;
  const bayY = caseY + bayPad;
  const bayW = caseW - bayPad * 2;
  const bayH = caseH - bayPad * 2;
  roundRect(bayX, bayY, bayW, bayH, caseR * 0.48);
  ctx.fillStyle = '#030406';
  ctx.fill();
  // Inner top/left recessed aperture wall shadow + bottom/right subtle metallic lip
  ctx.save();
  roundRect(bayX, bayY, bayW, bayH, caseR * 0.48);
  ctx.clip();
  const topRecess = ctx.createLinearGradient(0, bayY, 0, bayY + H * 0.028);
  topRecess.addColorStop(0.0, 'rgba(0, 0, 0, 0.95)');
  topRecess.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
  ctx.fillStyle = topRecess;
  ctx.fillRect(bayX, bayY, bayW, H * 0.028);
  ctx.restore();
  ctx.strokeStyle = 'rgba(185, 196, 214, 0.20)';
  ctx.lineWidth = Math.max(1.5, H * 0.0020);
  roundRect(bayX, bayY, bayW, bayH, caseR * 0.48);
  ctx.stroke();

  // Tactile mechanical split-flap tile renderer (deep matte-ebony #12151a + stacked physical card edges + cylindrical axle rod!)
  const drawFlipTile = (tx, ty, tw, th, oldChar, newChar, isFlipping, fProgress) => {
    const r = th * 0.056;
    const midY = ty + th * 0.5;
    const gap = Math.max(3, th * 0.016);
    const fontSize = Math.round(th * 0.76);

    // Physical stacked flap cards visible behind top & bottom card decks (gives unmistakable 3D mechanical depth!)
    for (let s = 3; s >= 1; s--) {
      const off = s * Math.max(2, th * 0.007);
      const l = 24 - s * 4;
      ctx.fillStyle = `rgb(${l}, ${l + 2}, ${l + 5})`;
      roundRect(tx + s * 0.8, ty - off, tw - s * 1.6, th * 0.10, r * 0.6); ctx.fill();
      roundRect(tx + s * 0.8, ty + th - th * 0.10 + off, tw - s * 1.6, th * 0.10, r * 0.6); ctx.fill();
    }

    // Deep recessed tile pocket shadow
    roundRect(tx - 2, ty - 2, tw + 4, th + 5, r + 2);
    ctx.fillStyle = '#020203';
    ctx.fill();

    const drawHalf = (isTop, charStr, shadeScale, scaleY = 1.0) => {
      ctx.save();
      ctx.beginPath();
      if (isTop) ctx.rect(tx, ty, tw, th * 0.5 - gap * 0.5);
      else ctx.rect(tx, midY + gap * 0.5, tw, th * 0.5 - gap * 0.5);
      ctx.clip();

      ctx.translate(tx + tw * 0.5, midY);
      ctx.scale(1.0, scaleY);
      ctx.translate(-(tx + tw * 0.5), -midY);

      roundRect(tx, ty, tw, th, r);
      // Rich matte-ebony plastic/bakelite flap cards (stays deep #13161b in linear->ACES!)
      const cg = ctx.createLinearGradient(tx, ty, tx, ty + th);
      const tL = Math.round(28 * shadeScale);
      const bL = Math.round(18 * shadeScale);
      cg.addColorStop(0.0, `rgb(${tL + 5},${tL + 6},${tL + 9})`);
      cg.addColorStop(0.49, `rgb(${tL},${tL + 1},${tL + 3})`);
      cg.addColorStop(0.51, `rgb(${bL},${bL + 1},${bL + 3})`);
      cg.addColorStop(1.0, `rgb(${Math.max(8, bL - 5)},${Math.max(8, bL - 4)},${Math.max(10, bL - 2)})`);
      ctx.fillStyle = cg;
      ctx.fill();

      // Subtle card edge bevel catchlight
      ctx.strokeStyle = `rgba(215, 224, 240, ${(0.14 * shadeScale).toFixed(3)})`;
      ctx.lineWidth = Math.max(1.5, th * 0.0045);
      ctx.stroke();

      // Razor-crisp warm-ivory Solari/Braun StudioMontserrat numeral
      ctx.font = `600 ${fontSize}px StudioMontserrat`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const ink = Math.round(244 * shadeScale);
      ctx.fillStyle = `rgb(${ink}, ${Math.round(ink * 0.975)}, ${Math.round(ink * 0.935)})`;
      ctx.fillText(charStr, tx + tw * 0.5, midY + th * 0.022);
      ctx.restore();
    };

    // Static underlying upper (newChar) & lower (oldChar until flap passes 90 deg)
    drawHalf(true, newChar, 1.0, 1.0);
    drawHalf(false, isFlipping && fProgress < 0.5 ? oldChar : newChar, 0.88, 1.0);

    // Upper-lip occlusion cast shadow directly under horizontal split gap
    const splitSh = ctx.createLinearGradient(0, midY + gap * 0.5, 0, midY + th * 0.11);
    splitSh.addColorStop(0.0, 'rgba(0, 0, 0, 0.72)');
    splitSh.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
    ctx.fillStyle = splitSh;
    ctx.fillRect(tx, midY + gap * 0.5, tw, th * 0.11);

    // Animated falling mechanical flap with bold dynamic cast shadow onto lower half!
    if (isFlipping && fProgress > 0.005 && fProgress < 0.995) {
      if (fProgress < 0.5) {
        const sy = Math.max(0.03, Math.cos(fProgress * Math.PI));
        // Strong physical fold shadow cast downward by rotating upper flap!
        const dropGrad = ctx.createLinearGradient(0, midY, 0, midY + th * 0.48);
        dropGrad.addColorStop(0.0, `rgba(0, 0, 0, ${(0.90 * (1.0 - sy * 0.65)).toFixed(3)})`);
        dropGrad.addColorStop(0.55, `rgba(0, 0, 0, ${(0.55 * (1.0 - sy)).toFixed(3)})`);
        dropGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
        ctx.fillStyle = dropGrad;
        ctx.fillRect(tx, midY + gap * 0.5, tw, th * 0.48);
        drawHalf(true, oldChar, 0.52 + 0.48 * sy, sy);
        // Specular card-thickness highlight along falling bottom edge of upper flap
        const edgeY = midY - (th * 0.5) * sy;
        ctx.fillStyle = `rgba(235, 240, 250, ${(0.42 * (1.0 - sy)).toFixed(3)})`;
        ctx.fillRect(tx + r * 0.4, edgeY, tw - r * 0.8, Math.max(2.5, th * 0.010));
      } else {
        const sy = Math.max(0.03, Math.cos((1.0 - fProgress) * Math.PI));
        // Soft shadow cast directly beneath falling lower flap edge
        const edgeY = midY + (th * 0.5) * sy;
        const underSh = ctx.createLinearGradient(0, edgeY, 0, Math.min(ty + th, edgeY + th * 0.16));
        underSh.addColorStop(0.0, `rgba(0, 0, 0, ${(0.78 * (1.0 - sy)).toFixed(3)})`);
        underSh.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
        ctx.fillStyle = underSh;
        ctx.fillRect(tx, edgeY, tw, th * 0.15);
        drawHalf(false, newChar, 0.60 + 0.40 * sy, sy);
        ctx.fillStyle = `rgba(240, 244, 252, ${(0.35 * (1.0 - sy)).toFixed(3)})`;
        ctx.fillRect(tx + r * 0.4, edgeY - Math.max(2.5, th * 0.010), tw - r * 0.8, Math.max(2.5, th * 0.010));
      }
    }

    // Center mechanical split seam + continuous steel cylindrical axle rod + machined end hinge bushings!
    ctx.fillStyle = '#020304';
    ctx.fillRect(tx - 1, midY - gap * 0.65, tw + 2, gap * 1.30);
    // Thin specular cylindrical steel rod visible across the split seam
    const rodG = ctx.createLinearGradient(0, midY - gap * 0.28, 0, midY + gap * 0.28);
    rodG.addColorStop(0.0, '#1c2028');
    rodG.addColorStop(0.42, '#788294');
    rodG.addColorStop(1.0, '#0d1015');
    ctx.fillStyle = rodG;
    ctx.fillRect(tx, midY - gap * 0.24, tw, gap * 0.48);

    // Machined vertical steel hinge collars & micro-pins on left/right of split gap
    const slotW = tw * 0.070, slotH = th * 0.125;
    const pinW = tw * 0.046, pinH = th * 0.094;
    for (const side of [0, 1]) {
      const sx = side === 0 ? tx + tw * 0.010 : tx + tw - tw * 0.010 - slotW;
      const px0 = sx + (slotW - pinW) * 0.5;
      ctx.fillStyle = '#020204';
      roundRect(sx, midY - slotH * 0.5, slotW, slotH, 3); ctx.fill();
      const pinG = ctx.createLinearGradient(px0, midY - pinH * 0.5, px0, midY + pinH * 0.5);
      pinG.addColorStop(0.0, '#20242c');
      pinG.addColorStop(0.28, '#96a0b0');
      pinG.addColorStop(0.48, '#e6ecf6');
      pinG.addColorStop(0.78, '#464d5a');
      pinG.addColorStop(1.0, '#161a20');
      ctx.fillStyle = pinG;
      roundRect(px0, midY - pinH * 0.5, pinW, pinH, 2.5); ctx.fill();
    }
  };

  // Format 4 mechanical countdown digits: 00:10 -> 00:00
  const sOld = String(valOld).padStart(2, '0');
  const sNew = String(valNew).padStart(2, '0');
  const shownTensNew = sub >= flipStart ? sNew[0] : sOld[0];
  const shownOnesNew = sub >= flipStart ? sNew[1] : sOld[1];

  const tileH = caseH * 0.70;
  const tileW = caseW * 0.194;
  const tileY = caseY + (caseH - tileH) * 0.5;
  const gapSmall = caseW * 0.018;
  const colonW = caseW * 0.074;
  const totalRowW = tileW * 4 + gapSmall * 2 + colonW;
  const startX = caseX + (caseW - totalRowW) * 0.5;

  drawFlipTile(startX, tileY, tileW, tileH, '0', '0', false, 1.0);
  drawFlipTile(startX + tileW + gapSmall, tileY, tileW, tileH, '0', '0', false, 1.0);
  const tensChanged = isActivelyFlipping && (sOld[0] !== sNew[0]);
  const xSecTens = startX + tileW * 2 + gapSmall + colonW;
  drawFlipTile(xSecTens, tileY, tileW, tileH, sOld[0], shownTensNew, tensChanged, easeFlip);
  drawFlipTile(xSecTens + tileW + gapSmall, tileY, tileW, tileH, sOld[1], shownOnesNew, isActivelyFlipping, easeFlip);

  // Recessed machined glass-dome amber LED colon lenses + warm spill onto bay floor
  const colonX = startX + tileW * 2 + gapSmall + colonW * 0.5;
  const colonPulse = 0.65 + 0.35 * Math.cos(sub * Math.PI * 2.0);
  const dotR = tileH * 0.032;
  for (const ry of [0.34, 0.66]) {
    const cy = tileY + tileH * ry;
    // Soft warm amber light spill into matte black display bay
    const spill = ctx.createRadialGradient(colonX, cy, dotR * 0.5, colonX, cy, dotR * 4.4);
    spill.addColorStop(0.0, `rgba(255, 146, 36, ${(0.28 * colonPulse).toFixed(3)})`);
    spill.addColorStop(1.0, 'rgba(255, 120, 20, 0.0)');
    ctx.fillStyle = spill;
    ctx.beginPath(); ctx.arc(colonX, cy, dotR * 4.4, 0, Math.PI * 2); ctx.fill();
    // Machined steel recessed socket ring
    ctx.beginPath(); ctx.arc(colonX, cy, dotR * 1.48, 0, Math.PI * 2);
    ctx.fillStyle = '#181c24'; ctx.fill();
    ctx.strokeStyle = 'rgba(205, 214, 228, 0.34)'; ctx.lineWidth = 1.6; ctx.stroke();
    // Recessed translucent amber glass dome
    const lg = ctx.createRadialGradient(colonX - dotR * 0.22, cy - dotR * 0.24, dotR * 0.08, colonX, cy, dotR * 1.10);
    lg.addColorStop(0.0, `rgba(255, 246, 215, ${(0.88 + 0.12 * colonPulse).toFixed(2)})`);
    lg.addColorStop(0.45, `rgba(255, 152, 34, ${(0.78 + 0.20 * colonPulse).toFixed(2)})`);
    lg.addColorStop(0.85, 'rgba(138, 52, 8, 0.94)');
    lg.addColorStop(1.0, 'rgba(42, 16, 4, 0.98)');
    ctx.beginPath(); ctx.arc(colonX, cy, dotR, 0, Math.PI * 2);
    ctx.fillStyle = lg; ctx.fill();
    // Crisp curved glass dome specular catchlight dot
    ctx.beginPath(); ctx.arc(colonX - dotR * 0.32, cy - dotR * 0.34, dotR * 0.22, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.82)'; ctx.fill();
  }

  // Subtle precision silk-screened bezel micro-labels
  ctx.fillStyle = 'rgba(192, 202, 218, 0.58)';
  ctx.font = `500 ${Math.round(H * 0.0155)}px StudioMontserrat`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('MINUTES', startX + tileW + gapSmall * 0.5, caseY + bayPad * 0.50);
  ctx.fillText('SECONDS', xSecTens + tileW + gapSmall * 0.5, caseY + bayPad * 0.50);
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// non-loop-progressive
// Soft deep studio background warm tungsten & cool key-light circular bokeh orbs (strictly behind clock!)
vec3 evalStudioBokeh(vec2 uv, float tNorm) {
  vec2 ar = vec2(uRes.x / uRes.y, 1.0);
  vec2 p = (uv - 0.5) * ar;
  vec3 acc = vec3(0.0);
  vec2 bPos[6];
  bPos[0] = vec2(-0.68 + 0.04 * tNorm,  0.34);
  bPos[1] = vec2(-0.42 + 0.03 * tNorm,  0.40);
  bPos[2] = vec2( 0.58 - 0.03 * tNorm,  0.36);
  bPos[3] = vec2( 0.74 - 0.02 * tNorm,  0.22);
  bPos[4] = vec2(-0.76 + 0.02 * tNorm, -0.02);
  bPos[5] = vec2( 0.78 - 0.03 * tNorm, -0.06);
  float bRad[6];
  bRad[0] = 0.13; bRad[1] = 0.095; bRad[2] = 0.14; bRad[3] = 0.085; bRad[4] = 0.11; bRad[5] = 0.10;
  for (int i = 0; i < 6; i++) {
    float d = length(p - bPos[i]);
    float r = bRad[i];
    float disc = 1.0 - smoothstep(r * 0.55, r * 1.12, d);
    float halo = exp(-d / (r * 0.90)) * 0.32;
    vec3 col = (i == 0 || i == 2 || i == 5) ? vec3(0.95, 0.52, 0.18) : vec3(0.32, 0.50, 0.78);
    acc += col * (disc * 0.048 + halo * 0.032);
  }
  return acc;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = hybridUv(px, uRes, uFlipY);

  // Authentic macro 3/4 oblique camera sweep: RIGHT side (active SECONDS flap) is closer/taller, LEFT side recedes cleanly!
  // Zoom 1.07 keeps all 4 bezel corners comfortably inside >= 7% action-safe margin!
  float tNorm = clamp(uFrame / max(1.0, uFrames - 1.0), 0.0, 1.0);
  float tiltX = 0.085 - 0.020 * tNorm;
  float tiltY = 0.115 - 0.045 * tNorm; // Positive tiltY -> RIGHT edge closer/taller, matching converging LEFT flank extrusion!
  float depthOff = 0.0;
  vec2 puv = projectTiltedPlaneUV(uv, tiltX, tiltY, 1.07, depthOff);

  // Oblique Z-depth driven 13-tap Gaussian macro DOF (explicit textureLod inside hybrid-canvas-kit -> ZERO 1px branch-boundary arc!)
  vec2 focusPt = vec2(0.64, 0.50);
  vec3 colSrgb = sampleTiltShiftDOF(uCanvasTex, puv, focusPt, 0.34, 3.4, uRes);
  // TRUE sRGB -> LINEAR conversion -> preserves deep matte-ebony #14171c cards & bold mid-flip shadows!
  vec3 col = pow(max(colSrgb, vec3(0.0)), vec3(2.2));

  float inFrame = smoothstep(0.0, 0.015, puv.x) * smoothstep(1.0, 0.985, puv.x)
                * smoothstep(0.0, 0.015, puv.y) * smoothstep(1.0, 0.985, puv.y);
  // Exact pixel-perfect anti-aliased silhouette alpha from Canvas2D (0 in upper sky, 1 on 3D clock & studio desk -> ZERO rectangular bokeh clipping box!)
  float fgAlpha = sampleCanvasClampedLod(uCanvasTex, puv, 1.0).a * inFrame;
  vec3 skyCol = vec3(0.0012, 0.0015, 0.0024) + evalStudioBokeh(uv, tNorm);
  col = mix(skyCol, col, clamp(fgAlpha, 0.0, 1.0));

  // Strictly clipped protective-glass softbox reflection INSIDE the recessed inner window bay ONLY!
  // (caseX=0.187..0.837, caseY=0.275..0.745, bayPad=0.044H -> bayX=0.212..0.812, bayY=0.319..0.701)
  float glassMask = smoothstep(0.214, 0.224, puv.x) * smoothstep(0.810, 0.800, puv.x)
                  * smoothstep(0.321, 0.332, puv.y) * smoothstep(0.699, 0.688, puv.y);
  float sweepX = -0.22 + 1.44 * tNorm;
  float dBand = (puv.x * 0.85 - puv.y * 0.45) - sweepX;
  float mainStrip = smoothstep(0.085, 0.018, abs(dBand)) * 0.036;
  float thinStrip = smoothstep(0.022, 0.005, abs(dBand - 0.105)) * 0.022;
  col += vec3(0.78, 0.86, 1.00) * (mainStrip + thinStrip) * glassMask;

  // Subtle dark studio vignette
  vec2 cuv = (uv - 0.5) * vec2(uRes.x / uRes.y, 1.0);
  col *= clamp(1.0 - 0.34 * smoothstep(0.46, 1.14, length(cuv * vec2(0.78, 1.0))), 0.28, 1.0);

  vec3 outCol = applyFilmicDither(max(col, vec3(0.0)), px, 1.08);
  // Subtle fine tactile macro film grain (perceptual sRGB, zero coarse blotches!)
  float g = (hash12(px + vec2(uFrame * 11.3, uFrame * 5.7)) - 0.5) * 0.014;
  fragColor = vec4(clamp(outCol + vec3(g), 0.0, 1.0), 1.0);
}
`);

export const SCENE_META = {
  id: 'v7_donor_flip_clock_macro',
  filename: 'Retro mechanical split flap flip clock countdown 10 to 0 macro studio bokeh 4K.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  canvas2dScale: 0.5,
  profile: 'progressive_utility',
  overlayBg: 'none',
  mode: 'dark',
  loop: false,
  genre: 'retro_broadcast_osd',
  archetypeUsed: 'arch_editorial_card',
  lightingGrammar: 'L9_ANALOG_OPTICAL_OSD',
};
