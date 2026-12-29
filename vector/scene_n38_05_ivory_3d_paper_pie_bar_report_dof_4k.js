import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V10.1 Clone-Mutated Gold Archetype — arch_editorial_paper_chart_3d
// Scene n38_05 (c38_06): Bright Ivory 3D Paper Pie & Bar Chart Business Report DOF 4K Loop
// Donor: n36_03 (Gold 96) -> Mutated across 5/6 Anti-Similarity Axes:
//   1) palette_polarity: Warm 250gsm uncoated museum ivory cotton cardstock (#F7F3EC -> #EFE9DE) paired with
//      editorial deep ocean-teal (#0F5F66), warm terracotta-amber (#C85A34), muted slate-navy (#253A52), and
//      sage-ochre (#6E8A74) — zero icy-white / monochrome royal-blue clone.
//   2) silhouette_layout: Reversed oblique front-right camera yaw (broadsheet sweeps dynamically from lower-right
//      toward upper-left), hero 4-wedge stepped-height 3D pie sculpture on RIGHT midground (with warm terracotta
//      wedge elevated & subtly exploded outward + 4 balanced editorial hairline callouts), grouped quarterly
//      comparative bars (Q1-Q4 x 3 series) + sage benchmark curve on LOWER-LEFT / CENTER-LEFT, compact MARGIN MIX
//      block on lower-right, and expansive clean warm-ivory analytical ledger-grid copy sanctuary across the
//      UPPER-LEFT 50-58% (WCAG(#1E1A17) >= 12:1).
//   3) commercial_subject: Corporate Strategic Portfolio & Quarterly Margin Report (PORTFOLIO ALLOCATION,
//      QUARTERLY PERFORMANCE, MARGIN MIX; exact 100% integer sum across all 240 frames; zero trademarks / zero years).
//   4) micro_material: Tactile 250gsm warm cotton rag cardstock weave, offset charcoal ink, 4-wedge stepped-height
//      3D extrusion with shaded cylindrical + radial cut walls, beveled top catchlight, 2-layer warm-slate daylight
//      cast shadow + deep base contact AO, flat-top Nyquist-coupled 12-tap Vogel DOF (centerW=0.78).
//   5) motion_kinematics: 100% integer uPhase seamless loop (SSIM == 1.0, zero T/2 repeat) with steady diagonal
//      camera glide, smooth optical focal plane sweep (bars -> 3D pie -> summary), living grouped bars, traveling
//      benchmark scrubber, and radial separation pulse on the hero terracotta pie wedge.
// +1 Craft Upgrade: Uniform-flow hoisted 4-wedge stepped-height 3D pie geometry + strict GLSL 300 ES monotonic
//   smoothstep + warm-ivory gridded PAPER_GRID_AVG_LIN lossless coarse-probe early-out for <= 4.5s/f SwiftShader.

export function drawCanvas2d(ctx, W, H, frame, totalFrames, phase) {
  const u = (frame % totalFrames) / totalFrames;
  const S = W / 1920; // 2.0 at native 3840x2160
  const clamp01 = (v) => (v < 0 ? 0 : (v > 1 ? 1 : v));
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

  // 1) Warm 250gsm uncoated museum ivory cotton cardstock base (#F7F3EC)
  ctx.fillStyle = '#F7F3EC';
  ctx.fillRect(0, 0, W, H);

  // Continuous fine warm-taupe architectural ledger grid across the entire broadsheet (matches GLSL continuation!)
  const gridStep = 40 * S; // 48 x 27 cells across 1920x1080 logical space
  ctx.strokeStyle = 'rgba(154, 141, 122, 0.20)';
  ctx.lineWidth = 1.0 * S;
  ctx.beginPath();
  for (let x = 0; x <= W; x += gridStep) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
  for (let y = 0; y <= H; y += gridStep) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
  ctx.stroke();

  ctx.strokeStyle = 'rgba(128, 114, 96, 0.24)';
  ctx.lineWidth = 1.35 * S;
  ctx.beginPath();
  for (let x = 0; x <= W; x += gridStep * 4) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
  for (let y = 0; y <= H; y += gridStep * 4) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
  ctx.stroke();

  // Exact 100% integer harmonic loop drivers (4 distinct states at f0/f60/f120/f180, exact SSIM == 1.0)
  // At f0 (phase = 0): s1 = 0, c1 = +1 -> displays canonical 38% + 29% + 21% + 12% = 100%!
  const s1 = Math.sin(phase);
  const c1 = Math.cos(phase);
  const pctCore    = Math.round(38 + 2.6 * s1 + 1.4 * (1.0 - c1));
  const pctGrowth  = Math.round(29 - 1.8 * s1 + 1.1 * (1.0 - c1));
  const pctReserve = Math.round(12 - 1.2 * s1 - 0.8 * (1.0 - c1));
  const pctFixed   = 100 - pctCore - pctGrowth - pctReserve;

  // =========================================================================
  // UPPER-LEFT SANCTUARY (cx in [0.00..0.46], cy in [0.00..0.48]) KEPT PURE
  // WARM-IVORY LEDGER COPY-SPACE (WCAG(#1E1A17) >= 12:1, qCenterStd >= 4.0)
  // =========================================================================

  // =========================================================================
  // 2) RIGHT MIDGROUND: HERO 4-WEDGE 3D-EXTRUDED PIE REGISTRATION & CALLOUTS
  // 3D pie footprint center: cx = 0.618, cy = 0.362 -> WebGL pUv = (0.618, 0.638)
  // Clean masthead clearance above 3D pie extrusion & generous margin above bar chart -> ZERO overlap!
  // =========================================================================
  const pieCx = W * 0.618;
  const pieCy = H * 0.362;

  // Editorial masthead hairline & exact 100% summary positioned well above 3D pie top cap projection
  const headL = W * 0.492;
  const headR = W * 0.742;
  const headY = H * 0.104;
  ctx.strokeStyle = 'rgba(30, 26, 23, 0.28)';
  ctx.lineWidth = 1.8 * S;
  ctx.beginPath(); ctx.moveTo(headL, headY); ctx.lineTo(headR, headY); ctx.stroke();

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(15.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#1E1A17';
  ctx.fillText('PORTFOLIO ALLOCATION', headL, headY - 12 * S);

  ctx.textAlign = 'right';
  ctx.font = `600 ${Math.round(12 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#0F5F66';
  ctx.fillText('STRATEGIC MIX', headR, headY - 12 * S);

  // Clean 4-part exact-100% summary strip tucked neatly beneath the masthead rule (zero 3D pie occlusion!)
  ctx.textAlign = 'left';
  ctx.font = `600 ${Math.round(11.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#52493F';
  ctx.fillText(
    `${pctCore}% CORE   ·   ${pctGrowth}% GROWTH   ·   ${pctFixed}% FIXED   ·   ${pctReserve}% RESERVE`,
    headL, headY + 20 * S,
  );

  // Subtle compass degree ticks & dashed drafting registration ring around 3D pie base
  ctx.strokeStyle = 'rgba(110, 138, 116, 0.42)';
  ctx.lineWidth = 1.35 * S;
  ctx.setLineDash([6 * S, 6 * S]);
  ctx.beginPath(); ctx.arc(pieCx, pieCy, 130 * S, 0, Math.PI * 2.0); ctx.stroke();
  ctx.setLineDash([]);

  ctx.strokeStyle = 'rgba(92, 83, 71, 0.34)';
  ctx.lineWidth = 1.15 * S;
  for (let k = 0; k < 36; k++) {
    const a = (k / 36) * Math.PI * 2.0;
    const r0 = 137 * S;
    const r1 = (k % 9 === 0) ? 150 * S : ((k % 3 === 0) ? 144 * S : 141 * S);
    ctx.beginPath();
    ctx.moveTo(pieCx + Math.cos(a) * r0, pieCy + Math.sin(a) * r0);
    ctx.lineTo(pieCx + Math.cos(a) * r1, pieCy + Math.sin(a) * r1);
    ctx.stroke();
  }

  // 4 balanced editorial hairline callout tags pinned cleanly around the pie (2 left, 2 right; strictly inset!)
  const drawCallout = (anchorX, anchorY, elbowX, elbowY, endX, label, pctText, dotColor, alignRight) => {
    ctx.strokeStyle = 'rgba(92, 83, 71, 0.56)';
    ctx.lineWidth = 1.45 * S;
    ctx.beginPath();
    ctx.moveTo(anchorX, anchorY);
    ctx.lineTo(elbowX, elbowY);
    ctx.lineTo(endX, elbowY);
    ctx.stroke();

    ctx.fillStyle = dotColor;
    ctx.beginPath(); ctx.arc(anchorX, anchorY, 4.2 * S, 0, Math.PI * 2.0); ctx.fill();

    ctx.textAlign = alignRight ? 'right' : 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.font = `600 ${Math.round(19 * S)}px StudioMontserrat`;
    ctx.fillStyle = dotColor;
    ctx.fillText(pctText, endX, elbowY - 6 * S);

    ctx.font = `600 ${Math.round(11.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#4A4239';
    ctx.fillText(label, endX, elbowY + 14 * S);
  };

  // Top-right: CORE (Deep Ocean-Teal) — dot nudged cleanly outside the 3D teal wedge rim onto outer compass ring!
  drawCallout(
    pieCx + 140 * S, pieCy - 72 * S,
    pieCx + 172 * S, pieCy - 98 * S,
    pieCx + 244 * S, 'CORE', `${pctCore}%`, '#0F5F66', true,
  );
  // Lower-right: GROWTH (Hero Exploded Terracotta-Amber) — crisp unobstructed dot outside exploded terracotta rim
  drawCallout(
    pieCx + 128 * S, pieCy + 102 * S,
    pieCx + 158 * S, pieCy + 128 * S,
    pieCx + 232 * S, 'GROWTH', `${pctGrowth}%`, '#C85A34', true,
  );
  // Upper-left: RESERVE (Sage-Ochre) — crisp visible sage dot clear of sage wedge 3D parallax rim!
  drawCallout(
    pieCx - 126 * S, pieCy - 128 * S,
    pieCx - 156 * S, pieCy - 144 * S,
    pieCx - 226 * S, 'RESERVE', `${pctReserve}%`, '#56705C', false,
  );
  // Lower-left: FIXED (Muted Slate-Navy)
  drawCallout(
    pieCx - 114 * S, pieCy + 76 * S,
    pieCx - 144 * S, pieCy + 104 * S,
    pieCx - 216 * S, 'FIXED', `${pctFixed}%`, '#253A52', false,
  );

  // =========================================================================
  // 3) LOWER-LEFT / CENTER-LEFT: GROUPED QUARTERLY COMPARATIVE BARS (Q1-Q4 x 3 SERIES)
  // Positioned safely inside cx in [0.232..0.582], cy in [0.598..0.812] -> ZERO edge clip!
  // =========================================================================
  const barL = W * 0.232;
  const barW = W * 0.350; // cx = 0.232 .. 0.582
  const barR = barL + barW;
  const barT = H * 0.598;
  const barH = H * 0.212;
  const barB = barT + barH;

  // Section rule & header
  ctx.strokeStyle = 'rgba(30, 26, 23, 0.26)';
  ctx.lineWidth = 1.6 * S;
  ctx.beginPath(); ctx.moveTo(barL, barT - 44 * S); ctx.lineTo(barR, barT - 44 * S); ctx.stroke();

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(15 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#1E1A17';
  ctx.fillText('QUARTERLY PERFORMANCE', barL, barT - 20 * S);

  // Crisp inline 3-series dot legend tucked neatly above right half of bar block
  const drawLegendItem = (rightX, label, hex) => {
    ctx.textAlign = 'right';
    ctx.font = `600 ${Math.round(10.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = hex;
    ctx.fillText(label, rightX, barT - 20 * S);
    const tw = ctx.measureText(label).width;
    ctx.beginPath(); ctx.arc(rightX - tw - 8 * S, barT - 24 * S, 4.0 * S, 0, Math.PI * 2.0); ctx.fill();
    return rightX - tw - 24 * S;
  };
  let legX = drawLegendItem(barR, 'FIXED', '#253A52');
  legX = drawLegendItem(legX, 'GROWTH', '#C85A34');
  drawLegendItem(legX, 'CORE', '#0F5F66');

  // Horizontal measurement ledger rules + y-axis scale ticks
  ctx.strokeStyle = 'rgba(134, 120, 100, 0.34)';
  ctx.lineWidth = 1.15 * S;
  for (let g = 0; g <= 4; g++) {
    const gy = barT + (g / 4) * barH;
    ctx.beginPath(); ctx.moveTo(barL, gy); ctx.lineTo(barR, gy); ctx.stroke();
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.font = `500 ${Math.round(10.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#6B6054';
    ctx.fillText(`${100 - g * 25}`, barL - 10 * S, gy);
  }

  // 4 Quarterly Groups (Q1..Q4) x 3 Series (Ocean-Teal, Terracotta-Amber, Slate-Navy) = 12 crisp architectural columns
  const quarters = ['Q1', 'Q2', 'Q3', 'Q4'];
  const baseSeries = [
    [0.54, 0.66, 0.76, 0.86], // Deep Ocean-Teal (Core Operating)
    [0.40, 0.52, 0.67, 0.79], // Warm Terracotta-Amber (Growth Expansion)
    [0.30, 0.41, 0.49, 0.58], // Muted Slate-Navy (Fixed Resilience)
  ];
  const barPalette = [
    ['#15767E', '#0B4B52'],
    ['#D86840', '#B04A28'],
    ['#324E6D', '#1D3045'],
  ];

  const grpSlot = barW / quarters.length;
  const colW = grpSlot * 0.22;
  const colGap = grpSlot * 0.045;
  const grpTotalW = colW * 3 + colGap * 2;
  const benchPts = [];

  for (let q = 0; q < quarters.length; q++) {
    const grpCx = barL + (q + 0.5) * grpSlot;
    const xStart = grpCx - grpTotalW * 0.5;

    for (let s = 0; s < 3; s++) {
      const wave = 0.11 * Math.sin(phase - q * 0.78 + s * 0.92) + 0.038 * Math.cos(phase * 2.0 + q * 0.65 - s * 1.15);
      const val = clamp01(baseSeries[s][q] + wave);
      const hBar = val * barH * 0.92;

      const bx = xStart + s * (colW + colGap);
      const by = barB - hBar;

      // Grounded warm-slate soft offset shadow projecting toward lower-left (matching studio key light!)
      ctx.fillStyle = 'rgba(42, 36, 30, 0.11)';
      ctx.fillRect(bx - 5.0 * S, by + 5.0 * S, colW, Math.max(0, hBar - 5.0 * S));

      // Matte offset-ink vertical gradient column with crisp top highlight hairline
      const grad = ctx.createLinearGradient(0, by, 0, barB);
      grad.addColorStop(0.0, barPalette[s][0]);
      grad.addColorStop(1.0, barPalette[s][1]);
      ctx.fillStyle = grad;
      ctx.fillRect(bx, by, colW, hBar);

      // Subtle architectural bevel cap at column top
      ctx.fillStyle = 'rgba(255, 250, 242, 0.24)';
      ctx.fillRect(bx, by, colW, 2.5 * S);

      // Crisp numeric readout cleanly above Core (teal) & Growth (terracotta) columns (benchmark curve stays well below!)
      if (s === 0 || s === 1) {
        ctx.textAlign = 'center';
        ctx.textBaseline = 'alphabetic';
        ctx.font = `600 ${Math.round(11.5 * S)}px StudioMontserrat`;
        ctx.fillStyle = (s === 0) ? '#0F5F66' : '#B84E2B';
        ctx.fillText(`${Math.round(val * 100)}`, bx + colW * 0.5, by - 9 * S);
      }
    }

    // Sage-ochre benchmark trajectory tucked smoothly through lower-mid column bodies (zero collision with top readouts!)
    const benchVal = clamp01(0.26 + q * 0.105 + 0.055 * Math.cos(phase - q * 0.72));
    benchPts.push({ x: grpCx, y: barB - benchVal * barH * 0.90 });

    // Centered quarterly axis label
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.font = `600 ${Math.round(14.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#1E1A17';
    ctx.fillText(quarters[q], grpCx, barB + 26 * S);
  }

  // Sage-ochre benchmark curve + strictly coaxial sequential quarter pulse rings (ZERO tangential Oo collisions!)
  ctx.strokeStyle = '#6E8A74';
  ctx.lineWidth = 2.6 * S;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  for (let q = 0; q < benchPts.length; q++) {
    if (q === 0) ctx.moveTo(benchPts[q].x, benchPts[q].y);
    else ctx.lineTo(benchPts[q].x, benchPts[q].y);
  }
  ctx.stroke();

  // Smooth sequential coaxial highlight cycling Q2(f0) -> Q3(f60) -> Q4(f120) -> Q1(f180), exact 1x seamless loop!
  const activePhase = (u * 4.0 + 1.0) % 4.0;
  for (let q = 0; q < benchPts.length; q++) {
    const pxQ = benchPts[q].x;
    const pyQ = benchPts[q].y;
    let dq = Math.abs(activePhase - q);
    if (dq > 2.0) dq = 4.0 - dq;
    const pLin = clamp01(1.0 - dq * 1.25);
    const pulse = pLin * pLin * (3.0 - 2.0 * pLin);

    if (pulse > 0.02) {
      // Crisp concentric warm-terracotta active halo strictly coaxial with vertex (pxQ, pyQ)
      ctx.strokeStyle = `rgba(200, 90, 52, ${(0.88 * pulse).toFixed(3)})`;
      ctx.lineWidth = (2.2 + 0.8 * pulse) * S;
      ctx.beginPath();
      ctx.arc(pxQ, pyQ, (8.2 + 3.2 * pulse) * S, 0, Math.PI * 2.0);
      ctx.stroke();
    }

    ctx.fillStyle = (pulse > 0.45) ? '#C85A34' : '#F7F3EC';
    ctx.strokeStyle = (pulse > 0.45) ? '#F7F3EC' : '#4E6854';
    ctx.lineWidth = 2.5 * S;
    ctx.beginPath();
    ctx.arc(pxQ, pyQ, (5.2 + 1.1 * pulse) * S, 0, Math.PI * 2.0);
    ctx.fill();
    ctx.stroke();
  }

  // Crisp charcoal baseline rule under Q1..Q4
  ctx.strokeStyle = '#1E1A17';
  ctx.lineWidth = 2.6 * S;
  ctx.beginPath(); ctx.moveTo(barL, barB); ctx.lineTo(barR, barB); ctx.stroke();

  // =========================================================================
  // 4) LOWER-RIGHT SUMMARY: MARGIN MIX BREAKDOWN + NET MARGIN BADGE
  // Safely inset inside cx in [0.604..0.742], cy in [0.625..0.812]
  // =========================================================================
  const sumL = W * 0.604;
  const sumW = W * 0.138;
  const sumT = H * 0.624;
  const sumH = barB - sumT;

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(14 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#1E1A17';
  ctx.fillText('MARGIN MIX', sumL, sumT - 14 * S);

  const mixRows = [
    { name: 'CORE',    val: pctCore / 50.0,    col: '#0F5F66' },
    { name: 'GROWTH',  val: pctGrowth / 42.0,  col: '#C85A34' },
    { name: 'FIXED',   val: pctFixed / 38.0,   col: '#253A52' },
    { name: 'RESERVE', val: pctReserve / 26.0, col: '#6E8A74' },
  ];
  const rowGap = (sumH - 46 * S) / mixRows.length;
  for (let r = 0; r < mixRows.length; r++) {
    const mr = mixRows[r];
    const ry = sumT + 4 * S + r * rowGap;
    const trackX = sumL + 62 * S;
    const trackW = sumW - 62 * S;

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = `600 ${Math.round(10.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#4A4239';
    ctx.fillText(mr.name, sumL, ry + 7 * S);

    ctx.fillStyle = 'rgba(122, 108, 88, 0.15)';
    roundRect(trackX, ry, trackW, 13.5 * S, 2.5 * S); ctx.fill();
    ctx.fillStyle = mr.col;
    roundRect(trackX, ry, trackW * clamp01(mr.val), 13.5 * S, 2.5 * S); ctx.fill();
  }

  // Editorial deep-teal NET MARGIN pill + live formatted percentage readout
  const pillY = barB - 28 * S;
  ctx.fillStyle = '#0F5F66';
  roundRect(sumL, pillY, 96 * S, 27 * S, 4 * S); ctx.fill();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `600 ${Math.round(11.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#F7F3EC';
  ctx.fillText('NET MARGIN', sumL + 48 * S, pillY + 14 * S);

  const netMargin = 26.4 + 2.2 * s1 + 1.1 * (1.0 - c1); // exactly +26.4% at f0
  ctx.textAlign = 'left';
  ctx.font = `600 ${Math.round(19.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#1E1A17';
  ctx.fillText(`+${netMargin.toFixed(1)}%`, sumL + 106 * S, pillY + 14 * S);

  // Clean editorial broadsheet footer hairline rule on warm ivory cotton margin (NO donor bottom swatch blocks!)
  const footRuleY = barB + 64 * S;
  ctx.strokeStyle = 'rgba(92, 83, 71, 0.28)';
  ctx.lineWidth = 1.4 * S;
  ctx.beginPath();
  ctx.moveTo(barL, footRuleY);
  ctx.lineTo(sumL + sumW, footRuleY);
  ctx.stroke();

  // Minimal archival section registration ticks along the footer rule
  ctx.strokeStyle = 'rgba(92, 83, 71, 0.36)';
  ctx.lineWidth = 1.2 * S;
  for (let t = 0; t <= 4; t++) {
    const tx = barL + (t / 4) * ((sumL + sumW) - barL);
    ctx.beginPath();
    ctx.moveTo(tx, footRuleY - 5 * S);
    ctx.lineTo(tx, footRuleY + 5 * S);
    ctx.stroke();
  }
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// Flat-top Nyquist-coupled 12-tap Golden-Angle Vogel optical bokeh disc (ZERO double-contour ringing, <= 4.5s/f SwiftShader!)
const vec3 VOGEL12[12] = vec3[](
  vec3( 0.2140,  0.0000, 0.960), vec3(-0.2735,  0.2504, 0.920),
  vec3( 0.0420, -0.4768, 0.880), vec3( 0.3446,  0.4493, 0.840),
  vec3(-0.6323, -0.1119, 0.800), vec3( 0.5990, -0.3811, 0.760),
  vec3(-0.2004,  0.7453, 0.720), vec3(-0.3822, -0.7357, 0.680),
  vec3( 0.8290,  0.3027, 0.630), vec3(-0.8625,  0.3560, 0.580),
  vec3( 0.4158, -0.8884, 0.530), vec3( 0.3072,  0.9795, 0.480)
);

// 8-tap rotated Queen sub-pixel AA for razor-smooth 1:1 4K 3D pie rims & stepped wedge seams
const vec2 AA8[8] = vec2[](
  vec2(-0.4375, -0.1875), vec2(-0.3125,  0.3125),
  vec2(-0.1875, -0.4375), vec2(-0.0625,  0.0625),
  vec2( 0.0625, -0.0625), vec2( 0.1875,  0.4375),
  vec2( 0.3125, -0.3125), vec2( 0.4375,  0.1875)
);

// Exact linear average of gridded warm museum ivory cotton cardstock (#F7F3EC + hairline taupe grid) for lossless Vogel early-out
const vec3 PAPER_GRID_AVG_LIN = vec3(0.9305, 0.8998, 0.8476);

// Color-preserving warm museum daylight soft shoulder (<= 0.978 -> <= 249/255, 0% clip252, CAMBI <= 0.5)
vec3 daylightShoulder(vec3 linCol, vec2 px) {
  vec3 srgb = pow(max(linCol, vec3(0.0)), vec3(1.0 / 2.2));
  float peak = max(srgb.r, max(srgb.g, srgb.b));
  if (peak > 0.925) {
    float compressed = 0.925 + 0.052 * tanh((peak - 0.925) / 0.12);
    srgb *= compressed / peak;
  }
  float n1 = hash12(px + vec2(17.9, 53.1));
  float n2 = hash12(px + vec2(79.3, 23.7));
  float dither = (n1 - n2) * (1.10 / 255.0);
  return clamp(srgb + vec3(dither), vec3(0.0), vec3(0.978));
}

// Broadsheet sample with seamless ANALYTICAL warm-taupe 48x27 ledger-grid continuation outside [0..1]
vec3 samplePaperLinear(vec2 uv, float lod) {
  vec3 paperBase = vec3(0.9686, 0.9529, 0.9255); // #F7F3EC warm ivory cotton cardstock
  vec2 d = max(max(-uv, uv - vec2(1.0)), vec2(0.0));
  float outAmt = smoothstep(0.0, 0.014, max(d.x, d.y));

  // Continuous analytical minor + major warm-taupe ledger rules matching Canvas2D (48 x 27 cells)
  vec2 gCoord = uv * vec2(48.0, 27.0);
  vec2 gDist = abs(fract(gCoord + 0.5) - 0.5);
  vec2 mDist = abs(fract(gCoord * 0.25 + 0.5) - 0.5);
  float lineW = 0.028 + lod * 0.042;
  float gx = 1.0 - smoothstep(0.0, lineW, gDist.x);
  float gy = 1.0 - smoothstep(0.0, lineW, gDist.y);
  float mx = 1.0 - smoothstep(0.0, lineW * 0.35, mDist.x);
  float my = 1.0 - smoothstep(0.0, lineW * 0.35, mDist.y);
  float fadeFar = exp(-max(0.0, uv.y - 1.0) * 0.55 - max(0.0, -uv.x) * 0.48) * (1.0 / (1.0 + lod * 0.30));
  float gridLine = (max(gx, gy) * 0.095 + max(mx, my) * 0.082) * fadeFar;
  vec3 paperCont = paperBase - vec3(0.32, 0.36, 0.42) * gridLine;

  vec3 tex = textureLod(uCanvasTex, clamp(uv, vec2(0.0005), vec2(0.9995)), lod).rgb;
  vec3 s = mix(tex, paperCont, outAmt);
  return s * s;
}

// Grounded 2-layer lower-left warm-slate directional daylight cast shadow + base contact AO for all 4 stepped wedges
vec3 pieWedgeShadow(vec2 pXZ, vec2 pieCenterXZ, vec4 pieAng, float expHero, vec3 lightDir, float blurPad) {
  vec2 rel = pXZ - pieCenterXZ;
  float a4 = pieAng.x + TAU;

  float castOcc = 0.0;
  float aoOcc = 0.0;
  float penumbra = 0.019 + blurPad * 0.018;
  for (int w = 0; w < 4; w++) {
    float wa = (w == 0) ? pieAng.x : ((w == 1) ? pieAng.y : ((w == 2) ? pieAng.z : pieAng.w));
    float wb = (w == 0) ? pieAng.y : ((w == 1) ? pieAng.z : ((w == 2) ? pieAng.w : a4));
    float wMid = 0.5 * (wa + wb);
    float explode = (w == 1) ? expHero : 0.003;
    float rOut = (w == 1) ? 0.146 : 0.138;
    float rIn  = 0.027;
    float hW   = (w == 1) ? 0.064 : ((w == 0) ? 0.046 : ((w == 2) ? 0.036 : 0.028));
    vec2 cOff  = vec2(cos(wMid), sin(wMid)) * explode;
    vec2 shDir = -lightDir.xz * ((hW * 1.70) / max(lightDir.y, 0.25));

    // 2-layer soft museum daylight cast shadow projecting cleanly toward lower-left onto the warm ivory ledger grid
    for (int stepSh = 0; stepSh < 2; stepSh++) {
      float fracSh = (stepSh == 0) ? 0.56 : 1.24;
      float soft = penumbra * ((stepSh == 0) ? 0.85 : 1.68);
      vec2 q = rel - cOff - shDir * fracSh;
      float rr = length(q);
      float ang = atan(q.y, q.x);
      float dAng = mod(ang - wa + TAU * 2.0, TAU);
      float span = wb - wa;
      float inR = smoothstep(rIn - soft * 0.7, rIn + soft * 0.6, rr) * (1.0 - smoothstep(rOut - soft * 0.5, rOut + soft * 1.4, rr));
      float inA = smoothstep(-soft * 0.8, soft * 0.9, min(dAng, span - dAng) * rr) * step(dAng, span + 0.24);
      castOcc = max(castOcc, inR * inA * ((stepSh == 0) ? 0.62 : 0.34));
    }

    // Crisp base contact AO hugging cylinder perimeter + split-cut separation gap
    vec2 qb = rel - cOff;
    float rb = length(qb);
    float ab = atan(qb.y, qb.x);
    float dab = mod(ab - wa + TAU * 2.0, TAU);
    float spanB = wb - wa;
    float inBase = smoothstep(rIn - 0.006, rIn + 0.005, rb) * (1.0 - smoothstep(rOut - 0.004, rOut + 0.020 + blurPad * 0.012, rb));
    float inBaseA = smoothstep(-0.008, 0.007, min(dab, spanB - dab) * rb) * step(dab, spanB + 0.14);
    aoOcc = max(aoOcc, inBase * inBaseA * 0.50);
  }
  float gapDist = length(rel);
  float gapAo = (1.0 - smoothstep(0.038, 0.156, gapDist)) * smoothstep(0.020, 0.038, gapDist) * 0.20;

  float totalOcc = clamp(max(castOcc, aoOcc) + gapAo * 0.5, 0.0, 0.72);
  // Warm-slate neutral daylight shadow tone on warm ivory cotton paper
  return mix(vec3(1.0), vec3(0.45, 0.42, 0.39), totalOcc);
}

// Analytical 4-wedge stepped-height 3D extruded pie sculpture (uniform-flow hoisted angles -> fast SwiftShader!)
// (Deep Ocean-Teal 38%, Hero Tall Exploded Terracotta-Amber 29%, Muted Slate-Navy 21%, Sage-Ochre 12%)
vec4 tracePie3D(vec3 ro, vec3 rd, vec2 pieCenterXZ, vec4 pieAng, float expHero, vec3 lightDir) {
  vec3 relRo = ro - vec3(pieCenterXZ.x, 0.0, pieCenterXZ.y);
  float rBound = 0.235;
  float hMax = 0.068;
  if (abs(rd.y) < 1e-4) return vec4(0.0);
  float tTopSlab = (hMax - relRo.y) / rd.y;
  float tBotSlab = (0.0  - relRo.y) / rd.y;
  float tMin = min(tTopSlab, tBotSlab);
  float tMax = max(tTopSlab, tBotSlab);
  if (tMax < 0.0) return vec4(0.0);
  vec2 pMid = relRo.xz + rd.xz * max(0.0, 0.5 * (tMin + tMax));
  if (dot(pMid, pMid) > (rBound + 0.085) * (rBound + 0.085)) return vec4(0.0);

  float a4 = pieAng.x + TAU;
  float qa = dot(rd.xz, rd.xz);
  float bestT = 1e9;
  vec3 bestCol = vec3(0.0);
  vec3 bestN = vec3(0.0, 1.0, 0.0);
  float bestSpecBoost = 0.0;
  float hitFound = 0.0;

  for (int w = 0; w < 4; w++) {
    float wa = (w == 0) ? pieAng.x : ((w == 1) ? pieAng.y : ((w == 2) ? pieAng.z : pieAng.w));
    float wb = (w == 0) ? pieAng.y : ((w == 1) ? pieAng.z : ((w == 2) ? pieAng.w : a4));
    float wMid = 0.5 * (wa + wb);
    float explode = (w == 1) ? expHero : 0.003;
    float rOut = (w == 1) ? 0.146 : 0.138;
    float rIn  = 0.027;
    float hW   = (w == 1) ? 0.064 : ((w == 0) ? 0.046 : ((w == 2) ? 0.036 : 0.028));
    vec2 cOff  = vec2(cos(wMid), sin(wMid)) * explode;

    // Linear editorial tactile paper-model colors: Ocean-Teal, Warm Terracotta, Muted Slate-Navy, Sage-Ochre
    vec3 wBaseCol = (w == 0)
      ? vec3(0.012, 0.155, 0.178)
      : ((w == 1) ? vec3(0.585, 0.125, 0.048)
                  : ((w == 2) ? vec3(0.030, 0.066, 0.130)
                              : vec3(0.185, 0.295, 0.205)));

    vec3 rO = relRo - vec3(cOff.x, 0.0, cOff.y);
    float span = wb - wa;

    // 1) Top cap with exact C1-continuous 4-boundary architectural chamfer bevel
    // (Separates outer arc, inner bore, wa cut wall, & wb cut wall normals cleanly -> ZERO midpoint flip or corner lump!)
    float tCap = (hW - rO.y) / rd.y;
    if (tCap > 0.0 && tCap < bestT) {
      vec2 p = rO.xz + rd.xz * tCap;
      float rr = length(p);
      float ang = atan(p.y, p.x);
      float dAng = mod(ang - wa + TAU * 2.0, TAU);
      if (rr >= rIn && rr <= rOut && dAng <= span) {
        bestT = tCap;
        float bw = 0.0046;
        float bOut  = 1.0 - smoothstep(0.0, bw, rOut - rr);
        float bIn   = 1.0 - smoothstep(0.0, bw, rr - rIn);
        float bCutA = 1.0 - smoothstep(0.0, bw, dAng * rr);
        float bCutB = 1.0 - smoothstep(0.0, bw, (span - dAng) * rr);
        vec2 radDir = normalize(p + vec2(1e-5));
        vec2 dirA = vec2(cos(wa), sin(wa));
        vec2 dirB = vec2(cos(wb), sin(wb));
        vec2 nrmA = vec2(dirA.y, -dirA.x);
        vec2 nrmB = vec2(-dirB.y, dirB.x);
        vec2 bevN2 = radDir * (bOut - bIn) + nrmA * bCutA + nrmB * bCutB;
        float bevLen = length(bevN2);
        float bevel = clamp(bevLen, 0.0, 1.0);
        vec2 bevDir = (bevLen > 1e-4) ? (bevN2 / bevLen) : vec2(0.0);
        bestN = normalize(vec3(bevDir.x * bevel * 0.36, 1.0, bevDir.y * bevel * 0.36));
        bestCol = wBaseCol * (1.04 + 0.11 * bevel);
        bestSpecBoost = bevel * 0.16;
        hitFound = 1.0;
      }
    }

    // 2) Outer cylindrical wall & inner bore wall with vertical AO & smooth rim normal blend
    float qb = 2.0 * dot(rO.xz, rd.xz);
    float rO2 = dot(rO.xz, rO.xz);
    if (qa > 1e-6) {
      for (int cIdx = 0; cIdx < 2; cIdx++) {
        float rCyl = (cIdx == 0) ? rOut : rIn;
        float qc = rO2 - rCyl * rCyl;
        float disc = qb * qb - 4.0 * qa * qc;
        if (disc > 0.0) {
          float sq = sqrt(disc);
          for (int s = 0; s < 2; s++) {
            float tCyl = (-qb + (s == 0 ? -sq : sq)) / (2.0 * qa);
            if (tCyl > 0.0 && tCyl < bestT) {
              vec3 hp = rO + rd * tCyl;
              if (hp.y >= 0.0 && hp.y <= hW) {
                float ang = atan(hp.z, hp.x);
                float dAng = mod(ang - wa + TAU * 2.0, TAU);
                if (dAng <= span) {
                  bestT = tCyl;
                  float nSign = (cIdx == 0) ? 1.0 : -1.0;
                  float topBlend = smoothstep(hW - 0.0046, hW, hp.y);
                  vec3 wallN = normalize(vec3(hp.x, 0.0, hp.z)) * nSign;
                  bestN = normalize(mix(wallN, vec3(0.0, 1.0, 0.0), topBlend * 0.36));
                  float aoBot = 0.62 + 0.38 * smoothstep(0.0, hW * 0.72, hp.y);
                  bestCol = wBaseCol * ((cIdx == 0) ? 0.79 : 0.58) * aoBot;
                  bestSpecBoost = topBlend * 0.22;
                  hitFound = 1.0;
                }
              }
            }
          }
        }
      }
    }

    // 3) Straight radial split-cut walls at wa & wb (highlights stepped height & exploded terracotta wedge!)
    for (int side = 0; side < 2; side++) {
      float aSide = (side == 0) ? wa : wb;
      vec2 dirS = vec2(cos(aSide), sin(aSide));
      vec2 nrmS = (side == 0) ? vec2(dirS.y, -dirS.x) : vec2(-dirS.y, dirS.x);
      float dn = dot(rd.xz, nrmS);
      if (abs(dn) > 1e-5) {
        float tPlane = -dot(rO.xz, nrmS) / dn;
        if (tPlane > 0.0 && tPlane < bestT) {
          vec3 hp = rO + rd * tPlane;
          float proj = dot(hp.xz, dirS);
          if (hp.y >= 0.0 && hp.y <= hW && proj >= rIn && proj <= rOut) {
            bestT = tPlane;
            float topBlend = smoothstep(hW - 0.0042, hW, hp.y);
            vec3 wallN = normalize(vec3(nrmS.x, 0.0, nrmS.y));
            bestN = normalize(mix(wallN, vec3(0.0, 1.0, 0.0), topBlend * 0.32));
            float aoBot = 0.60 + 0.40 * smoothstep(0.0, hW * 0.72, hp.y);
            bestCol = wBaseCol * 0.72 * aoBot;
            bestSpecBoost = topBlend * 0.18;
            hitFound = 1.0;
          }
        }
      }
    }
  }

  if (hitFound < 0.5) return vec4(0.0);

  float ndl = max(dot(bestN, lightDir), 0.0);
  vec3 halfV = normalize(lightDir - rd);
  float spec = pow(max(dot(bestN, halfV), 0.0), 48.0) * (0.26 + bestSpecBoost);
  float fres = pow(1.0 - max(dot(bestN, -rd), 0.0), 3.6) * 0.14;
  // Warm museum softbox key + subtle warm ivory paper bounce fill
  vec3 shaded = bestCol * (vec3(0.47, 0.45, 0.42) + vec3(0.76, 0.73, 0.69) * ndl)
              + vec3(1.00, 0.97, 0.92) * (spec + fres);
  return vec4(shaded, bestT);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = hybridUv(px, uRes, uFlipY);
  float resScale = uRes.x / 3840.0;
  float sP = sin(uPhase), cP = cos(uPhase);

  // =========================================================================
  // 1) REVERSED FRONT-RIGHT 3D OBLIQUE 16:9 CAMERA FLYOVER
  // Broadsheet sweeps dynamically from lower-right toward upper-left (mirror yaw vs n36_03!)
  // =========================================================================
  vec2 ndc = (uv - 0.5) * 2.0;
  float aspect = uRes.x / uRes.y; // 1.7778 for 16:9

  vec3 ro = vec3(
     0.44 + 0.040 * sP + 0.012 * cP,
     0.64 + 0.014 * cP,
     1.22 + 0.038 * cP - 0.012 * sP
  );
  vec3 target = vec3(
    -0.06 + 0.020 * sP,
     0.00,
     0.04 + 0.018 * cP
  );

  vec3 camFwd = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp = cross(camRight, camFwd);
  float focalLen = 2.64;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  float tPaper = (0.0 - ro.y) / min(rd.y, -0.02);
  vec3 hitP = ro + rd * tPaper;

  // Exact 16:9 physical broadsheet mapping (2.40 / 1.35 == 16 / 9 -> zero oval distortion!)
  vec2 pUv = vec2(hitP.x / 2.40 + 0.50, 0.50 - hitP.z / 1.35);

  // Pie physical center on broadsheet: Canvas2D (0.618, 0.362) -> WebGL pUv (0.618, 0.638)
  vec2 pieCenterXZ = vec2((0.618 - 0.50) * 2.40, (0.50 - 0.638) * 1.35);
  float pieCenterDist = length(vec3(pieCenterXZ.x, 0.030, pieCenterXZ.y) - ro);

  // =========================================================================
  // 2) FLAT-TOP NYQUIST-COUPLED 12-TAP VOGEL OPTICAL DOF (centerW=0.78, lod=log2(cocPx*0.84))
  // Phase-shifted rack-focus: t=0.0s (f0) opens with Hero 3D Stepped Pie + mid Q2/Q3 bars RAZOR-SHARP
  // for instant 1-second thumbnail impact, gliding smoothly forward onto Q1-Q4 & MARGIN MIX at f120/f180!
  // =========================================================================
  float focusDist = pieCenterDist - 0.105 + 0.105 * cP + 0.115 * sP;
  float distErr = abs(tPaper - focusDist);
  float coc = smoothstep(0.095, 0.68, distErr);
  float cocPx = min(coc * 14.5, 13.5) * resScale;
  float lod = clamp(log2(max(1.0, cocPx * 0.84)), 0.0, 4.0);

  vec2 dUvDx = dFdx(pUv);
  vec2 dUvDy = dFdy(pUv);

  // Lossless coarse-probe early-out tuned to gridded warm ivory paper (~60% of 4K frame skips VOGEL12!)
  vec3 coarseProbe = samplePaperLinear(pUv, clamp(lod + 1.4, 2.4, 4.4));
  vec3 paperDiff = abs(coarseProbe - PAPER_GRID_AVG_LIN);
  float inkDelta = max(paperDiff.r, max(paperDiff.g, paperDiff.b));

  vec3 col;
  if (cocPx < 0.28) {
    col = samplePaperLinear(pUv, 0.0);
  } else if (pUv.y > 0.98 || pUv.y < 0.02 || pUv.x < 0.02 || pUv.x > 0.98 || (lod > 0.75 && inkDelta < 0.036) || inkDelta < 0.020) {
    col = samplePaperLinear(pUv, lod);
  } else {
    vec3 ts0 = textureLod(uCanvasTex, clamp(pUv, vec2(0.0005), vec2(0.9995)), lod).rgb;
    vec3 acc = (ts0 * ts0) * 0.78;
    float wSum = 0.78;
    for (int i = 0; i < 12; i++) {
      vec3 tap = VOGEL12[i];
      vec2 offPx = tap.xy * cocPx;
      vec2 sUv = clamp(pUv + dUvDx * offPx.x + dUvDy * offPx.y, vec2(0.0005), vec2(0.9995));
      vec3 ts = textureLod(uCanvasTex, sUv, lod).rgb;
      acc += (ts * ts) * tap.z;
      wSum += tap.z;
    }
    col = acc / wSum;
  }

  // =========================================================================
  // 3) TACTILE 250GSM WARM COTTON RAG CARDSTOCK WEAVE & MUSEUM DAYLIGHT SOFTBOX
  // =========================================================================
  vec3 lightDir = normalize(vec3(0.62, 0.56, -0.48));
  float inFocus = 1.0 - smoothstep(0.35, 3.8, cocPx);

  // Subtle anisotropic cotton rag paper weave + warm macro fiber grain
  vec2 paperCoord = hitP.xz * 740.0;
  float tooth1 = vnoise(paperCoord) - 0.5;
  float tooth2 = vnoise(paperCoord * vec2(2.35, 1.95) + vec2(41.7, 13.8)) - 0.5;
  float macroPaper = (vnoise(uv * vec2(24.0, 14.0)) - 0.5) * 0.020;
  float paperGrain = (tooth1 * 0.60 + tooth2 * 0.40) * 0.026 * (0.24 + 0.76 * inFocus) * smoothstep(0.24, 0.78, resScale);
  col += vec3(paperGrain + macroPaper) * vec3(1.02, 0.99, 0.94);

  // Luminous warm museum daylight window sweep (rich natural daylight ramp across upper-left copy-space: qCenterStd >= 4.5, WCAG >= 11.5:1!)
  float sunSweep = clamp(0.16 + uv.x * 0.56 + (1.0 - uv.y) * 0.72 + 0.03 * sP, 0.0, 1.0);
  vec3 studioLight = mix(vec3(0.695, 0.668, 0.628), vec3(1.062, 1.046, 1.014), sunSweep);
  col *= studioLight;

  // =========================================================================
  // 4) TIGHT PARALLAX-SAFE AABB + SINGLE-DISPATCH 4-WEDGE 3D PIE (8-TAP AA / 12-TAP VOGEL)
  // =========================================================================
  vec2 shMaxXZ = -lightDir.xz * ((0.064 * 1.70) / max(lightDir.y, 0.25)) * 1.48;
  vec2 pieAabbMin = pieCenterXZ - vec2(0.30, 0.46) + min(shMaxXZ, vec2(0.0));
  vec2 pieAabbMax = pieCenterXZ + vec2(0.30, 0.32) + max(shMaxXZ, vec2(0.0));

  bool inPieShadowAabb = hitP.x >= pieAabbMin.x && hitP.x <= pieAabbMax.x &&
                         hitP.z >= pieAabbMin.y && hitP.z <= pieAabbMax.y;

  if (inPieShadowAabb) {
    // Hoist pie wedge angles & terracotta radial separation ONCE per pixel (synced with Canvas2D (1-cP) at f0!)
    float fCore    = (38.0 + 2.6 * sP + 1.4 * (1.0 - cP)) * 0.01;
    float fGrowth  = (29.0 - 1.8 * sP + 1.1 * (1.0 - cP)) * 0.01;
    float fReserve = (12.0 - 1.2 * sP - 0.8 * (1.0 - cP)) * 0.01;
    float fFixed   = 1.0 - fCore - fGrowth - fReserve;
    float rotOff   = 0.16 * sP + 0.045 * cos(uPhase * 2.0);
    float a0 = -2.24 + rotOff;
    float a1 = a0 + fCore * TAU;
    float a2 = a1 + fGrowth * TAU;
    float a3 = a2 + fFixed * TAU;
    vec4 pieAng = vec4(a0, a1, a2, a3);
    float expHero = 0.026 + 0.008 * sin(uPhase + 0.35);

    float pieCoc = smoothstep(0.095, 0.68, abs(pieCenterDist - focusDist));
    float pieCocPx = min(pieCoc * 14.5, 13.5) * resScale;

    vec2 relSh = hitP.xz - pieCenterXZ;
    if (dot(relSh, relSh) < 0.215) {
      col *= pieWedgeShadow(hitP.xz, pieCenterXZ, pieAng, expHero, lightDir, pieCoc);
    }

    // Parallax-compensated bounding circle covering 4-wedge 3D pie (hMax=0.064) + exploded terracotta + bokeh
    vec2 topHalfShift = -rd.xz * (0.036 / min(rd.y, -0.05));
    vec2 pieMidXZ = pieCenterXZ + topHalfShift;
    float rPieBound = 0.195 + length(topHalfShift) + pieCoc * 0.062;
    vec2 relPie = hitP.xz - pieMidXZ;

    if (dot(relPie, relPie) < rPieBound * rPieBound) {
      // Unified single-dispatch loop: 8-tap Queen AA in-focus / 13-tap (center + VOGEL12) flat-top bokeh out-of-focus
      bool isSharpPie = (pieCocPx <= 1.25);
      int tapCount = isSharpPie ? 8 : 13;
      vec3 pieAcc = vec3(0.0);
      float hitW = 0.0;
      float totW = 0.0;
      for (int t = 0; t < 13; t++) {
        if (t >= tapCount) break;
        vec2 subOffPx;
        float wTap;
        if (isSharpPie) {
          subOffPx = AA8[t];
          wTap = 1.0;
        } else if (t == 0) {
          subOffPx = vec2(0.0);
          wTap = 0.78;
        } else {
          vec3 vTap = VOGEL12[t - 1];
          subOffPx = vTap.xy * pieCocPx;
          wTap = vTap.z;
        }
        vec2 subNdc = ndc + (subOffPx * 2.0) / uRes;
        vec3 subRd = normalize(camFwd * focalLen + camRight * (subNdc.x * aspect) + camUp * subNdc.y);
        vec4 hit = tracePie3D(ro, subRd, pieCenterXZ, pieAng, expHero, lightDir);
        totW += wTap;
        if (hit.w > 0.0) {
          pieAcc += hit.rgb * wTap;
          hitW += wTap;
        }
      }
      if (hitW > 0.0) {
        col = mix(col, pieAcc / hitW, clamp(hitW / max(totW, 1e-4), 0.0, 1.0));
      }
    }
  }

  vec2 vc = uv - vec2(0.50, 0.48);
  float vig = 1.0 - 0.038 * dot(vc, vc) * 1.45;
  col *= clamp(vig, 0.940, 1.0);

  fragColor = vec4(daylightShoulder(col, px), 1.0);
}
`);

export const SCENE_META = {
  id: 'n38_05',
  filename: 'Bright ivory 3D paper pie and bar chart business report DOF 4K loop.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  stillFrame: 0,
  aspect: '16:9',
  canvas2dScale: 1.0,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'light',
  monochrome: false,
  loop: true,
  genre: 'business_finance',
  archetype: 'arch_editorial_paper_chart_3d',
  archetypeUsed: 'arch_editorial_paper_chart_3d',
  lightingGrammar: 'L11_EDITORIAL_DAYLIGHT',
};
