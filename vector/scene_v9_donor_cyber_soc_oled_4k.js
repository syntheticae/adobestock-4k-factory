import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V9 R&D Gold Donor #1 — arch_cyber_soc_oled (cyber_ai_infra, L0_EMISSIVE_DATA, pbr_loop dark, 16:9 4K)
// Left-tilted macro cinema perspective (tiltX=+0.15, tiltY=-0.29): crisp 4K focal plane across left SOC Zero-Trust
// firewall packet lattice & lower-right ingress anomaly waves, leaving spotless ~54% UPPER-RIGHT obsidian-navy copy space.
export function drawCanvas2d(ctx, W, H, frame, totalFrames, phase) {
  const u = (frame % totalFrames) / totalFrames;
  const S = W / 1920;
  const clamp01 = (v) => (v < 0 ? 0 : (v > 1 ? 1 : v));
  const smoothstep = (e0, e1, x) => {
    const t = clamp01((x - e0) / (e1 - e0));
    return t * t * (3.0 - 2.0 * t);
  };
  const roundRect = (x, y, w, h, r) => {
    const rad = Math.min(r, w * 0.5, h * 0.5);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  };

  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  // =========================================================================
  // 1) LEFT CYBERSECURITY SOC DIAGNOSTIC BAY (Zero-Trust Firewall + 6x5 Node Lattice)
  // =========================================================================
  const lx = W * 0.128;
  const lw = W * 0.246;

  // Vertical crisp hairline divider between left SOC bay and right telemetry bay
  const divGrad = ctx.createLinearGradient(0, H * 0.14, 0, H * 0.89);
  divGrad.addColorStop(0.0, 'rgba(64, 178, 255, 0.0)');
  divGrad.addColorStop(0.14, 'rgba(64, 178, 255, 0.30)');
  divGrad.addColorStop(0.86, 'rgba(64, 178, 255, 0.30)');
  divGrad.addColorStop(1.0, 'rgba(64, 178, 255, 0.0)');
  ctx.strokeStyle = divGrad;
  ctx.lineWidth = 1.4 * S;
  ctx.beginPath();
  ctx.moveTo(lx + lw + 18 * S, H * 0.14);
  ctx.lineTo(lx + lw + 18 * S, H * 0.89);
  ctx.stroke();

  // Header & active zero-trust status pill
  const sweepTotal = u * 3.0 + 0.15;
  const sweepIdx = Math.floor(sweepTotal);
  const sweepU = sweepTotal - sweepIdx;
  const currEpoch = ((sweepIdx % 3) + 3) % 3;
  const prevEpoch = (((sweepIdx - 1) % 3) + 3) % 3;

  const ppsVal = 248.4 + 6.8 * Math.sin(phase + 0.4) + 2.1 * Math.cos(phase * 2.0);
  const blkVal = Math.round(1428 + 14.0 * Math.sin(phase - 0.3));
  const alertPulse = 0.5 + 0.5 * Math.sin(phase * 2.0 - 0.6);

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(15 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(128, 210, 255, 0.80)';
  ctx.fillText('SOC FIREWALL  //  ZERO-TRUST', lx, H * 0.165);

  const pillW = 114 * S;
  const pillH = 26 * S;
  const pillX = lx + lw - pillW;
  const pillY = H * 0.146;
  const isMitigating = alertPulse > 0.72;
  const pillRgb = isMitigating ? '255, 170, 59' : '36, 238, 160';
  ctx.fillStyle = `rgba(${pillRgb}, 0.13)`;
  ctx.strokeStyle = `rgba(${pillRgb}, 0.86)`;
  ctx.lineWidth = 1.5 * S;
  roundRect(pillX, pillY, pillW, pillH, 5 * S);
  ctx.fill();
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.font = `600 ${Math.round(13 * S)}px StudioMontserrat`;
  ctx.fillStyle = isMitigating ? '#FFBA5A' : '#2AF4AA';
  ctx.fillText(isMitigating ? 'MITIGATE' : 'VERIFIED', pillX + pillW * 0.5, pillY + 18 * S);

  // Primary KPI digits
  ctx.textAlign = 'left';
  ctx.font = `500 ${Math.round(13.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(154, 204, 238, 0.74)';
  ctx.fillText('INSPECTED PKT/S', lx, H * 0.222);
  ctx.fillText('MITIGATED', lx + lw * 0.60, H * 0.222);

  ctx.font = `600 ${Math.round(54 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#E8F7FF';
  const ppsStr = ppsVal.toFixed(1);
  ctx.fillText(ppsStr, lx, H * 0.290);
  const ppsW = ctx.measureText(ppsStr).width;
  ctx.font = `500 ${Math.round(21 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(104, 224, 255, 0.84)';
  ctx.fillText('K', lx + ppsW + 4 * S, H * 0.290);

  ctx.font = `600 ${Math.round(46 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#FFAA3B';
  ctx.fillText(String(blkVal), lx + lw * 0.60, H * 0.289);

  // Horizontal throughput cipher load bar
  const barY = H * 0.320;
  ctx.fillStyle = 'rgba(54, 122, 188, 0.20)';
  roundRect(lx, barY, lw, 7 * S, 3.5 * S);
  ctx.fill();
  const barGrad = ctx.createLinearGradient(lx, 0, lx + lw, 0);
  barGrad.addColorStop(0.0, '#2AE8FF');
  barGrad.addColorStop(0.65, '#24EEA0');
  barGrad.addColorStop(1.0, '#FFAA3B');
  ctx.fillStyle = barGrad;
  roundRect(lx, barY, lw * clamp01(0.56 + 0.28 * (0.5 + 0.5 * Math.sin(phase))), 7 * S, 3.5 * S);
  ctx.fill();

  // =========================================================================
  // 2) HERO CYBERSECURITY ELEMENT — 6x5 ENCRYPTED NODE FIREWALL MATRIX (N01..N30)
  // =========================================================================
  const matT = H * 0.376;
  ctx.textAlign = 'left';
  ctx.font = `600 ${Math.round(14.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(128, 210, 255, 0.84)';
  ctx.fillText('PACKET NODE LATTICE   N01-N30', lx, matT);
  ctx.textAlign = 'right';
  ctx.font = `500 ${Math.round(13.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(36, 238, 160, 0.86)';
  ctx.fillText('TLS 1.3', lx + lw, matT);

  const boxY = matT + 14 * S;
  const boxH = H * 0.276;
  ctx.fillStyle = 'rgba(6, 16, 34, 0.56)';
  ctx.strokeStyle = 'rgba(72, 166, 238, 0.30)';
  ctx.lineWidth = 1.4 * S;
  roundRect(lx, boxY, lw, boxH, 10 * S);
  ctx.fill();
  ctx.stroke();

  // 0=clean cyan, 1=verified emerald, 2=blocked amber anomaly, -1=idle standby
  const nodeMap = [
    [0, 1, 0, 0, 1, 0],
    [1, 0, 2, 0, 1, 1],
    [0, 1, 0, 1, 0, 2],
    [0, 0, 1, 0, 1, 0],
    [1, 2, 0, 1, 0, 1],
  ];
  const rowIds = ['R1', 'R2', 'R3', 'R4', 'R5'];
  const scanRowPos = ((u * 5.0 + 0.14) % 1.0) * 5.0;
  const padL = 36 * S, padR = 16 * S, padT = 18 * S, padB = 16 * S;
  const cellW = (lw - padL - padR) / 6.0;
  const cellH = (boxH - padT - padB) / 5.0;
  const tileW = cellW * 0.72, tileH = cellH * 0.66;

  for (let row = 0; row < 5; row++) {
    const cy = boxY + padT + (row + 0.5) * cellH;
    ctx.textAlign = 'center';
    ctx.font = `600 ${Math.round(12 * S)}px StudioMontserrat`;
    ctx.fillStyle = 'rgba(132, 186, 224, 0.72)';
    ctx.fillText(rowIds[row], lx + 18 * S, cy + 4 * S);

    let dRow = Math.abs(scanRowPos - (row + 0.5));
    dRow = Math.min(dRow, 5.0 - dRow);
    const rowScan = Math.exp(-dRow * dRow * 4.2);
    if (rowScan > 0.08) {
      ctx.fillStyle = `rgba(42, 232, 255, ${(0.09 * rowScan).toFixed(3)})`;
      ctx.fillRect(lx + 30 * S, cy - cellH * 0.44, lw - 40 * S, cellH * 0.88);
    }

    for (let col = 0; col < 6; col++) {
      const cx = lx + padL + (col + 0.5) * cellW;
      const nType = nodeMap[row][col];
      const rgb = nType === 2 ? '255, 170, 59' : (nType === 1 ? '36, 238, 160' : '42, 232, 255');
      const pulse = clamp01(0.42 + 0.32 * Math.sin(phase + row * 1.3 + col * 0.85) + 0.42 * rowScan);

      ctx.fillStyle = `rgba(${rgb}, ${(0.12 + 0.24 * pulse).toFixed(3)})`;
      ctx.strokeStyle = `rgba(${rgb}, ${(0.45 + 0.50 * pulse).toFixed(3)})`;
      ctx.lineWidth = 1.35 * S;
      roundRect(cx - tileW * 0.5, cy - tileH * 0.5, tileW, tileH, 4 * S);
      ctx.fill();
      ctx.stroke();

      // Inner cryptographic status core indicator
      ctx.fillStyle = `rgba(235, 250, 255, ${(0.45 + 0.50 * pulse).toFixed(3)})`;
      roundRect(cx - tileW * 0.24, cy - 2.2 * S, tileW * 0.48, 4.4 * S, 2 * S);
      ctx.fill();
    }
  }
