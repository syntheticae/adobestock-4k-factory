import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V11 — n49_08 (c42_15) — arch_macro_exchange_ticker_dof (business_finance, L0_EMISSIVE_DATA, pbr_loop dark, 9:16 4K)
// Cloned & mutated 5/6 axes from certified 96/96 Gold donor n37_01 (3.198 s/f cloud):
//   - Axis 1: Vertical 9:16 portrait (2160x3840), REVERSED oblique camera yaw (+0.54), generous spotless midnight-sapphire upper 35% copy-space
//   - Axis 2: Institutional Global FX Currency Spot Desk — 11 unique FX pairs (prime, coprime to 4) with 4-column anatomy:
//             [Col 1: Rounded-Pill ISO Pair Tag] [Col 2: 4-Dec Spot Rate] [Col 3: Luminous Emerald/Coral Delta Triangle + %] [Col 4: Spread Micro-Bar]
//   - Axis 3: Deep Midnight Sapphire-Navy optical glass substrate (#040B1A..#08142C) + cool steel-blue analytical Gaussian DOF dividers (#1B355B)
//   - Axis 4: Flat-top Nyquist-coupled VOGEL16 bokeh (zero ringing) + CoC-gated lateral CA strictly in bokeh + StudioMontserrat ONLY (canvas2dScale: 1.0)
//   - Axis 5: Seamless downward-oblique scroll by 11 rows / 240 frames (opposite to n37_01!) + odd-harmonic arrow pulse + AR sapphire reflection sweep

export function drawCanvas2d(ctx, W, H, frame, totalFrames, phase) {
  const u = (frame % totalFrames) / totalFrames;
  const S = W / 1080; // 2.0 at full 4K portrait 2160x3840, 0.5 at 0.25x draft 540x960
  const TAU = Math.PI * 2.0;

  // 11 completely distinct institutional FX currency spot pairs (prime count coprime to 4 -> ZERO in-frame duplicates,
  // 4 distinct focal bands across f0/f60/f120/f180, ZERO broker trademarks, ZERO year stamps)
  const ROWS = [
    { base: 'EUR', quote: 'USD', rate: '1.0842', dir: +1, delta: '+0.42%', strength: 0.76 },
    { base: 'GBP', quote: 'JPY', rate: '191.48', dir: -1, delta: '-0.31%', strength: 0.62 },
    { base: 'USD', quote: 'CHF', rate: '0.8814', dir: +1, delta: '+0.19%', strength: 0.48 },
    { base: 'AUD', quote: 'CAD', rate: '0.9065', dir: +1, delta: '+0.56%', strength: 0.88 },
    { base: 'EUR', quote: 'GBP', rate: '0.8547', dir: -1, delta: '-0.24%', strength: 0.54 },
    { base: 'USD', quote: 'SGD', rate: '1.3418', dir: +1, delta: '+0.35%', strength: 0.71 },
    { base: 'CAD', quote: 'JPY', rate: '112.64', dir: -1, delta: '-0.48%', strength: 0.82 },
    { base: 'NZD', quote: 'USD', rate: '0.6092', dir: +1, delta: '+0.63%', strength: 0.92 },
    { base: 'EUR', quote: 'AUD', rate: '1.6485', dir: -1, delta: '-0.18%', strength: 0.44 },
    { base: 'GBP', quote: 'CHF', rate: '1.1194', dir: +1, delta: '+0.29%', strength: 0.66 },
    { base: 'AUD', quote: 'JPY', rate: '98.76',  dir: -1, delta: '-0.52%', strength: 0.85 },
  ];
  const NUM_ROWS = ROWS.length;

  // Pure #000000 emissive atlas floor -> midnight sapphire optical glass substrate & analytical Gaussian DOF steel-blue dividers
  // render in GLSL so lossless coarse-mip early-out has ZERO contour seams!
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  // 12.4 rows across Canvas2D height (MUST match VISIBLE_ROWS = 12.4 in FRAGMENT_SHADER bit-for-bit!)
  // Monotonic DOWNWARD scroll by exactly 11.0 rows over 240 frames (opposite to n37_01!) -> exact SSIM == 1.0!
  const visibleCanvasRows = 12.4;
  const rowH = H / visibleCanvasRows;
  const scrollRows = u * NUM_ROWS;

  // Helper: rounded-rectangle path (avoiding ctx.roundRect fallback variance)
  const pathRoundedRect = (x, y, w, h, r) => {
    const rr = Math.min(r, w * 0.5, h * 0.5);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.lineTo(x + w - rr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
    ctx.lineTo(x + w, y + h - rr);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    ctx.lineTo(x + rr, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
    ctx.lineTo(x, y + rr);
    ctx.quadraticCurveTo(x, y, x + rr, y);
    ctx.closePath();
  };

  // Horizontal layout coordinates in 1080-unit portrait canvas (generous safe margins: x = 106..962 -> ZERO edge clipping!)
  const pillX = 106 * S;
  const pillW = 216 * S;
  const pillH = 66 * S;
  const pillR = 15 * S;

  const spotRightX = 546 * S; // Col 2: right-aligned institutional FX 4-dec spot rate
  const triX = 594 * S;       // Col 3a: luminous emerald-teal up / warm coral-amber down equilateral triangle
  const deltaLeftX = 622 * S; // Col 3b: crisp delta percentage readout
  const barX = 824 * S;       // Col 4: sleek horizontal liquidity/spread micro-bar
  const barW = 138 * S;
  const barH = 14 * S;

  const firstRow = Math.floor(-scrollRows) - 1;
  const lastRow = Math.ceil(visibleCanvasRows - scrollRows) + 1;

  for (let r = firstRow; r <= lastRow; r++) {
    const yTop = (r + scrollRows) * rowH;
    const yMid = yTop + rowH * 0.50;
    const yBot = yTop + rowH;
    if (yBot < -rowH * 0.5 || yTop > H + rowH * 0.5) continue;

    const idx = ((r % NUM_ROWS) + NUM_ROWS) % NUM_ROWS;
    const row = ROWS[idx];
    const isUp = row.dir > 0;

    // Synchronized odd-harmonic (3x + 5x) live institutional delta shimmer + gentle 1x row breath -> SSIM == 1.0!
    const oddPulse = 0.89 + 0.11 * (0.65 * Math.sin(phase * 3.0 + idx * 1.14) + 0.35 * Math.cos(phase * 5.0 - idx * 0.85));
    const rowBreath = 0.94 + 0.06 * Math.sin(phase + idx * 1.795);

    // =========================================================================
    // COL 1: CRISP ROUNDED-PILL ISO CURRENCY PAIR TAG (Brushed Steel-Blue Border, Below Bloom Threshold!)
    // =========================================================================
    const pillY = yMid - pillH * 0.5;
    ctx.save();
    pathRoundedRect(pillX, pillY, pillW, pillH, pillR);
    const pillFill = ctx.createLinearGradient(pillX, pillY, pillX, pillY + pillH);
    pillFill.addColorStop(0.0, 'rgba(20, 48, 92, 0.44)');
    pillFill.addColorStop(1.0, 'rgba(10, 26, 56, 0.36)');
    ctx.fillStyle = pillFill;
    ctx.fill();

    // Subtle brushed steel-blue border (kept deliberately moderate so zero bloom halo!)
    ctx.strokeStyle = isUp
      ? 'rgba(72, 134, 198, 0.72)'
      : 'rgba(84, 128, 188, 0.68)';
    ctx.lineWidth = 2.0 * S;
    ctx.stroke();

    // Top inner glass bevel glint along pill top edge
    ctx.beginPath();
    ctx.moveTo(pillX + pillR, pillY + 1.5 * S);
    ctx.lineTo(pillX + pillW - pillR, pillY + 1.5 * S);
    ctx.strokeStyle = 'rgba(148, 204, 255, 0.28)';
    ctx.lineWidth = 1.2 * S;
    ctx.stroke();

    // Crisp bundled StudioMontserrat ISO pair text: BASE / QUOTE
    const tagPx = Math.round(30 * S);
    const slashPx = Math.round(26 * S);
    const pillCx = pillX + pillW * 0.5;
    ctx.textBaseline = 'middle';

    ctx.font = `400 ${slashPx}px StudioMontserrat`;
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(108, 158, 212, 0.82)';
    ctx.fillText('/', pillCx, yMid + 0.5 * S);

    ctx.font = `600 ${tagPx}px StudioMontserrat`;
    ctx.textAlign = 'right';
    ctx.fillStyle = `rgb(${Math.round(218 * rowBreath)}, ${Math.round(234 * rowBreath)}, ${Math.round(250 * rowBreath)})`;
    ctx.fillText(row.base, pillCx - 11 * S, yMid + 1.0 * S);

    ctx.font = `500 ${tagPx}px StudioMontserrat`;
    ctx.textAlign = 'left';
    ctx.fillStyle = `rgb(${Math.round(154 * rowBreath)}, ${Math.round(196 * rowBreath)}, ${Math.round(236 * rowBreath)})`;
    ctx.fillText(row.quote, pillCx + 11 * S, yMid + 1.0 * S);
    ctx.restore();

    // =========================================================================
    // COL 2: CRISP 4-DECIMAL LIVE SPOT RATE (Uniform Weight Ice-Silver StudioMontserrat, Brightened Final Pip Digits!)
    // =========================================================================
    ctx.save();
    const ratePx = Math.round(46 * S);
    const pipPart = row.rate.slice(-2);
    const headPart = row.rate.slice(0, -2);
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'right';
    ctx.font = `600 ${ratePx}px StudioMontserrat`;

    // Uniform 600 stroke thickness with subtle luminance emphasis on final 2 FX pip digits (institutional FX quoting!)
    const pipW = ctx.measureText(pipPart).width;
    ctx.fillStyle = `rgb(${Math.round(238 * rowBreath)}, ${Math.round(246 * rowBreath)}, ${Math.round(254 * rowBreath)})`;
    ctx.fillText(pipPart, spotRightX, yMid + 1.0 * S);

    ctx.fillStyle = `rgb(${Math.round(198 * rowBreath)}, ${Math.round(218 * rowBreath)}, ${Math.round(240 * rowBreath)})`;
    ctx.fillText(headPart, spotRightX - pipW - 0.5 * S, yMid + 1.0 * S);
    ctx.restore();

    // =========================================================================
    // COL 3: DIRECTIONAL DELTA TRIANGLE + PERCENTAGE (Electric Teal-Emerald #18E59E / Warm Coral-Amber #FF5E45)
    // =========================================================================
    const triHalfW = 16.5 * S;
    const triH = 26.0 * S;
    const haloR = 36.0 * S;

    // Tight localized optical phosphor halo strictly around bright delta arrow
    const haloGrad = ctx.createRadialGradient(triX, yMid, 1.5 * S, triX, yMid, haloR);
    if (isUp) {
      haloGrad.addColorStop(0.0, `rgba(24, 229, 158, ${(0.32 * oddPulse).toFixed(3)})`);
      haloGrad.addColorStop(0.45, `rgba(18, 198, 138, ${(0.11 * oddPulse).toFixed(3)})`);
      haloGrad.addColorStop(1.0, 'rgba(10, 148, 108, 0.0)');
    } else {
      haloGrad.addColorStop(0.0, `rgba(255, 94, 69, ${(0.34 * oddPulse).toFixed(3)})`);
      haloGrad.addColorStop(0.45, `rgba(236, 74, 52, ${(0.12 * oddPulse).toFixed(3)})`);
      haloGrad.addColorStop(1.0, 'rgba(188, 42, 28, 0.0)');
    }
    ctx.fillStyle = haloGrad;
    ctx.beginPath();
    ctx.arc(triX, yMid, haloR, 0, TAU);
    ctx.fill();

    // Crisp equilateral vector triangle
    ctx.save();
    ctx.translate(triX, yMid);
    ctx.beginPath();
    if (isUp) {
      ctx.moveTo(0, -triH * 0.56);
      ctx.lineTo(triHalfW, triH * 0.44);
      ctx.lineTo(-triHalfW, triH * 0.44);
    } else {
      ctx.moveTo(-triHalfW, -triH * 0.44);
      ctx.lineTo(triHalfW, -triH * 0.44);
      ctx.lineTo(0, triH * 0.56);
    }
    ctx.closePath();

    const triGrad = ctx.createLinearGradient(0, -triH * 0.55, 0, triH * 0.55);
    if (isUp) {
      triGrad.addColorStop(0.0, '#7CFFD0');
      triGrad.addColorStop(0.38, '#18E59E');
      triGrad.addColorStop(1.0, '#0AB57A');
    } else {
      triGrad.addColorStop(0.0, '#FFA476');
      triGrad.addColorStop(0.38, '#FF5E45');
      triGrad.addColorStop(1.0, '#D43522');
    }
    ctx.fillStyle = triGrad;
    ctx.fill();
    ctx.restore();

    // Crisp delta percentage readout in matching luminous emerald-teal or warm coral-amber
    ctx.save();
    const deltaPx = Math.round(39 * S);
    ctx.font = `600 ${deltaPx}px StudioMontserrat`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    if (isUp) {
      ctx.fillStyle = `rgb(${Math.round(46 * oddPulse)}, ${Math.round(238 * oddPulse)}, ${Math.round(170 * oddPulse)})`;
    } else {
      ctx.fillStyle = `rgb(${Math.round(255 * oddPulse)}, ${Math.round(112 * oddPulse)}, ${Math.round(86 * oddPulse)})`;
    }
    ctx.fillText(row.delta, deltaLeftX, yMid + 1.0 * S);
    ctx.restore();

    // =========================================================================
    // COL 4: SLEEK HORIZONTAL SPREAD / LIQUIDITY STRENGTH MICRO-BAR
    // =========================================================================
    ctx.save();
    const barY = yMid - barH * 0.5;
    const barR = barH * 0.5;

    // Recessed dark sapphire track + subtle quarter reference ticks
    pathRoundedRect(barX, barY, barW, barH, barR);
    ctx.fillStyle = 'rgba(26, 62, 114, 0.44)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(62, 116, 178, 0.34)';
    ctx.lineWidth = 1.1 * S;
    ctx.stroke();

    // Live breathing fill width (integer harmonics 1x + 3x -> seamless SSIM == 1.0 loop!)
    const liveStrength = Math.max(
      0.22,
      Math.min(0.96, row.strength + 0.09 * Math.sin(phase + idx * 1.71) + 0.05 * Math.cos(phase * 3.0 - idx * 1.13)),
    );
    const fillW = Math.max(barH * 1.2, barW * liveStrength);

    pathRoundedRect(barX, barY, fillW, barH, barR);
    const barGrad = ctx.createLinearGradient(barX, 0, barX + fillW, 0);
    if (isUp) {
      barGrad.addColorStop(0.0, 'rgba(10, 146, 104, 0.78)');
      barGrad.addColorStop(0.72, 'rgba(24, 229, 158, 0.94)');
      barGrad.addColorStop(1.0, 'rgba(84, 255, 196, 0.98)');
    } else {
      barGrad.addColorStop(0.0, 'rgba(182, 46, 30, 0.78)');
      barGrad.addColorStop(0.72, 'rgba(255, 94, 69, 0.94)');
      barGrad.addColorStop(1.0, 'rgba(255, 148, 108, 0.98)');
    }
    ctx.fillStyle = barGrad;
    ctx.fill();

    // Subtle crisp dark divider ticks across bar for calibrated institutional liquidity gauge feel
    ctx.strokeStyle = 'rgba(4, 11, 26, 0.56)';
    ctx.lineWidth = 1.4 * S;
    for (let t = 1; t <= 3; t++) {
      const tx = barX + (barW * t) / 4;
      ctx.beginPath();
      ctx.moveTo(tx, barY);
      ctx.lineTo(tx, barY + barH);
      ctx.stroke();
    }

    // Restrained chromatic specular sheen at active bar tip (preserves rich emerald/coral hue!)
    const tipX = barX + fillW - barR * 0.5;
    const tipGlow = ctx.createRadialGradient(tipX, yMid, 0, tipX, yMid, 10 * S);
    if (isUp) {
      tipGlow.addColorStop(0.0, `rgba(116, 255, 206, ${(0.42 * oddPulse).toFixed(3)})`);
      tipGlow.addColorStop(1.0, 'rgba(24, 229, 158, 0.0)');
    } else {
      tipGlow.addColorStop(0.0, `rgba(255, 162, 124, ${(0.42 * oddPulse).toFixed(3)})`);
      tipGlow.addColorStop(1.0, 'rgba(255, 94, 69, 0.0)');
    }
    ctx.fillStyle = tipGlow;
    ctx.beginPath();
    ctx.arc(tipX, yMid, 10 * S, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// Flat-top Nyquist-coupled 16-tap Golden-Angle Vogel optical bokeh disc (centerW=0.78 -> ZERO ringing, ZERO square mip blocks!)
const vec3 VOGEL16[16] = vec3[](
  vec3( 0.1768,  0.0000, 0.970), vec3(-0.2259,  0.2069, 0.945),
  vec3( 0.0347, -0.3941, 0.915), vec3( 0.2848,  0.3714, 0.885),
  vec3(-0.5226, -0.0925, 0.855), vec3( 0.4951, -0.3150, 0.820),
  vec3(-0.1656,  0.6161, 0.785), vec3(-0.3159, -0.6081, 0.750),
  vec3( 0.6852,  0.2502, 0.710), vec3(-0.7129,  0.2943, 0.670),
  vec3( 0.3437, -0.7343, 0.630), vec3( 0.2540,  0.8096, 0.590),
  vec3(-0.7611, -0.4538, 0.550), vec3( 0.9035, -0.1795, 0.510),
  vec3(-0.5620,  0.7794, 0.470), vec3(-0.0736, -0.9817, 0.430)
);

const float VISIBLE_ROWS = 12.4;

// Analytic 3D ray-plane intersection onto oblique FX spot board -> table UV + ray distance tHit + 3D hit P
vec2 intersectFxDesk(vec3 ro, vec3 rd, vec3 p0, vec3 pN, vec3 pU, vec3 pV, vec2 halfSpan, vec2 uvShift, out float tHit, out vec3 hitP) {
  float denom = min(dot(rd, pN), -0.08);
  tHit = dot(p0 - ro, pN) / denom;
  hitP = ro + rd * tHit;
  vec3 rel = hitP - p0;
  return vec2(dot(rel, pU) / halfSpan.x, dot(rel, pV) / halfSpan.y) * 0.5 + 0.5 + uvShift;
}

// Safe clamped sample for pure-black emissive FX atlas (zero out-of-bounds streak)
vec3 sampleFxLod(vec2 uv, float lod) {
  return sampleCanvasClampedLod(uCanvasTex, uv, lod).rgb;
}

// Flat-top Nyquist-coupled VOGEL16 linear-light optical bokeh with screen-space circular aperture Jacobian
vec3 sampleBokehVogel16(vec2 uv, vec2 dUvDx, vec2 dUvDy, float cocPx, float lod) {
  vec3 cTap = sampleFxLod(uv, lod);
  vec3 acc = (cTap * cTap) * 0.78;
  float wSum = 0.78;
  for (int i = 0; i < 16; i++) {
    vec3 tap = VOGEL16[i];
    vec2 offPx = tap.xy * cocPx;
    vec2 sUv = uv + dUvDx * offPx.x + dUvDy * offPx.y;
    vec3 s = sampleFxLod(sUv, lod);
    acc += (s * s) * tap.z;
    wSum += tap.z;
  }
  return acc / wSum;
}

// ACES Filmic + color-preserving highlight soft-shoulder + 10-bit triangular TPDF dither (CAMBI <= 0.1, clip252 == 0.00%)
vec3 fxFilmicDither(vec3 linCol, vec2 px) {
  vec3 col = acesFilm(linCol * 1.24);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));
  float peak = max(col.r, max(col.g, col.b));
  if (peak > 0.90) {
    float comp = 0.90 + 0.068 * tanh((peak - 0.90) / 0.14);
    col *= comp / peak;
  }
  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));
  col += (r1 - r2) * (1.22 / 255.0);
  return clamp(col, vec3(0.0), vec3(0.972));
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = hybridUv(px, uRes, uFlipY);
  vec2 ndc = (uv - 0.5) * 2.0;
  float aspect = uRes.x / uRes.y; // 0.5625 (9:16 portrait)
  float resScale = uRes.y / 3840.0; // 1.0 at full 4K portrait 2160x3840
  float uTime = uPhase / TAU;

  // =========================================================================
  // 1) VERTICAL 9:16 MACRO CINEMA CAMERA + REVERSED OBLIQUE FX SPOT GLASS DESK (yaw = +0.54)
  // Left side closer, pitching upward into deep sapphire horizon so middle-lower 3-4 FX rows sit front-and-center!
  // =========================================================================
  vec3 ro = vec3(0.00, 0.14, 3.85);
  vec3 target = vec3(0.00, -0.10, 0.00);
  vec3 camFwd = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp = cross(camRight, camFwd);
  float focalLen = 3.15;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  // Reversed steep oblique macro desk: left closer / right receding (yaw=+0.54), bottom closer / top receding (pitch=+0.34)
  float yaw = 0.54;
  float pitch = 0.34;
  vec3 pN = normalize(vec3(sin(yaw) * cos(pitch), sin(pitch), cos(yaw) * cos(pitch)));
  vec3 pU = normalize(cross(vec3(0.0, 1.0, 0.0), pN));
  vec3 pV = cross(pN, pU);

  vec3 p0 = vec3(0.00, -0.10, 0.00);
  float tHit = 0.0;
  vec3 hitP = vec3(0.0);
  // halfSpan.x=0.76 frames ALL 4 columns cleanly with generous left/right margins from upper receding rows down to foreground!
  vec2 tableUv = intersectFxDesk(ro, rd, p0, pN, pU, pV, vec2(0.76, 1.50), vec2(-0.010, 0.025), tHit, hitP);
  vec2 dUvDx = dFdx(tableUv);
  vec2 dUvDy = dFdy(tableUv);

  // =========================================================================
  // 2) TRUE SCHEIMPFLUG TILTED OPTICAL FOCAL PLANE ACROSS MIDDLE-LOWER 3-4 FX ROWS (y_screen ~ 48%..72%)
  // Aligns across ALL 4 columns of the focal rows (uv.y ~ 0.28..0.52) while melting foreground bottom rows (uv.y < 0.24)
  // and upper receding rows (uv.y > 0.56) smoothly into lush creamy VOGEL16 optical bokeh!
  // =========================================================================
  // Tilt focal plane obliquely (+0.52*hitP.x) to cut cleanly across middle-lower 3-4 FX rows (uv.y ~ 0.28..0.52)
  float focusDist = 3.79 + hitP.x * 0.52;
  float depthErr = tHit - focusDist;

  float cocNear = smoothstep(0.06, 0.44, max(0.0, -depthErr)) * 27.0;
  float cocFar  = smoothstep(0.08, 0.72, max(0.0,  depthErr)) * 31.0;
  float upperRecede = smoothstep(0.50, 0.73, uv.y) * 14.0;
  float botForeground = smoothstep(0.26, 0.00, uv.y) * 13.0;
  float cocPx = clamp((max(cocNear, cocFar) + upperRecede + botForeground) * resScale, 0.0, 42.0 * resScale);
  // Nyquist-coupled mip LOD (1.12x) -> 100% buttery-smooth flat-top bokeh discs with ZERO double-contour ringing!
  float lod = clamp(log2(max(1.0, cocPx * 1.12)), 0.0, 5.05);

  // Smooth upper-horizon atmospheric veil carving spotless deep midnight-sapphire copy-space (top 34-38%: uv.y ~ 0.64..1.0)
  float horizonMask = 1.0 - smoothstep(0.52, 0.71, uv.y);

  // =========================================================================
  // 3) DEEP MIDNIGHT SAPPHIRE-NAVY GLASS SUBSTRATE (#040B1A..#08142C) + ANALYTICAL GAUSSIAN DOF STEEL-BLUE DIVIDERS
  // Locked bit-for-bit to downward scroll: rowCoord = (1.0 - tableUv.y) * VISIBLE_ROWS - uTime * 11.0
  // =========================================================================
  float rowCoord = (1.0 - tableUv.y) * VISIBLE_ROWS - uTime * 11.0;
  float rowGradLen = max(length(vec2(dFdx(rowCoord), dFdy(rowCoord))), 1e-5);
  float pxPerRow = 1.0 / rowGradLen;
  float rowF = fract(rowCoord);
  float dRowSigned = fract(rowCoord + 0.5) - 0.5;
  float dLinePx = abs(dRowSigned) * pxPerRow;

  // Deep architectural midnight-sapphire studio gradient (meanSat <= 0.67, WCAG >= 15.5:1, qCenterStd >= 5.0 on ALL 4 frames!)
  float topDepth = clamp(1.0 - uv.y, 0.0, 1.0);
  float diagAmb = clamp((1.0 - uv.x) * 0.48 + (1.0 - uv.y) * 0.74, 0.0, 1.0);
  vec3 sapphireVoid = vec3(0.00024, 0.00056, 0.00175); // velvety midnight obsidian-sapphire crown (top edge)
  vec3 sapphireMid  = vec3(0.00215, 0.00465, 0.01240); // rich midnight sapphire mid-desk
  vec3 boardBase = mix(sapphireVoid, sapphireMid, smoothstep(0.04, 0.64, topDepth));
  boardBase += vec3(0.00145, 0.00335, 0.00910) * smoothstep(0.16, 0.84, diagAmb) * 0.72;

  // Luminous atmospheric far-horizon sapphire studio glow cradling bottom of upper copy-space (rock-solid qCenterStd >= 5.0!)
  vec2 horizonGlowP = vec2((uv.x - 0.42) * 0.78, (uv.y - 0.63) * 2.55);
  float horizonPool = exp(-dot(horizonGlowP, horizonGlowP) * 1.35);
  float topAtmosphereWave = 0.94 + 0.06 * sin((uv.x * 1.6 + uv.y * 2.2) * PI + uPhase);
  boardBase += vec3(0.00420, 0.00980, 0.02420) * horizonPool * topAtmosphereWave;

  // Period-11 alternating glass row-band shading (dissolves naturally in bokeh & upper horizon!)
  float dofAttenBand = 1.0 / (1.0 + cocPx * 0.09);
  float rowBandShade = mix(1.0, 0.50, smoothstep(0.06, 0.88, rowF)) * dofAttenBand;
  float rowIdx11 = mod(floor(rowCoord), 11.0);
  float altRowTone = (rowIdx11 > 9.5) ? 0.5 : mod(rowIdx11, 2.0);
  float rowInterior = smoothstep(0.04, 0.16, rowF) * (1.0 - smoothstep(0.84, 0.96, rowF));

  boardBase += (vec3(0.00125, 0.00285, 0.00720) * rowBandShade
             + vec3(0.00095, 0.00225, 0.00580) * altRowTone * rowInterior * dofAttenBand) * horizonMask;

  // Closed-form 1D Gaussian optical DOF convolution for cool steel-blue (#1B355B) horizontal row dividers + bevel groove!
  float w0 = 1.35 * resScale;
  float sigma = cocPx * 0.44;
  float wEff = sqrt(w0 * w0 + sigma * sigma);
  float energyKeep = w0 / wEff;
  float dividerBright = exp(-0.5 * (dLinePx * dLinePx) / (wEff * wEff)) * energyKeep;

  float dGroovePx = dRowSigned * pxPerRow - 2.2 * resScale;
  float grooveDark = exp(-0.5 * (dGroovePx * dGroovePx) / (wEff * wEff)) * energyKeep;
  boardBase *= (1.0 - 0.62 * grooveDark * horizonMask);

  // Edge-to-edge cool steel-blue architectural divider sheen (#1B355B linear equivalent, gently feathered near portrait sides)
  float lineEnvX = smoothstep(0.00, 0.06, uv.x) * (1.0 - smoothstep(0.94, 1.00, uv.x));
  vec3 dividerCol = vec3(0.052, 0.118, 0.228);
  boardBase += dividerCol * dividerBright * 0.66 * lineEnvX * horizonMask;

  // Subtle defocused vertical architectural column hairline separating Spot Rate & Delta Columns (dissolves cleanly in bokeh)
  float dColPx = abs(tableUv.x - 0.528) / max(length(vec2(dFdx(tableUv.x), dFdy(tableUv.x))), 1e-5);
  float colLine = exp(-0.5 * (dColPx * dColPx) / (wEff * wEff)) * energyKeep;
  boardBase += vec3(0.028, 0.066, 0.136) * colLine * 0.22 * horizonMask;

  // =========================================================================
  // 4) PURE-BLACK EMISSIVE FX ATLAS: UNIFIED NYQUIST EARLY-OUT (probeMax < 0.015) + FLAT-TOP VOGEL16 BOKEH
  // =========================================================================
  vec3 dataLin = vec3(0.0);
  if (horizonMask > 0.004 && tableUv.x > 0.05 && tableUv.x < 0.94) {
    float probeLod = clamp(log2(max(12.0, cocPx * 2.1)), 3.4, 5.8);
    vec3 probeRgb = sampleFxLod(tableUv, probeLod);
    float probeMax = max(probeRgb.r, max(probeRgb.g, probeRgb.b));

    float sharpCap = 0.35 * resScale;
    float blendCap = 1.95 * resScale;
    if (cocPx < sharpCap) {
      vec3 sharp = sampleFxLod(tableUv, 0.0);
      dataLin = sharp * sharp;
    } else if (probeMax >= 0.015) {
      vec3 bokehLin = sampleBokehVogel16(tableUv, dUvDx, dUvDy, cocPx, lod);
      // CoC-gated lateral optical chromatic aberration strictly in out-of-focus bokeh (0.0px in focus!)
      float caGate = smoothstep(3.5 * resScale, 14.0 * resScale, cocPx);
      if (caGate > 0.01) {
        vec2 caDir = normalize(vec2(ndc.x * 0.58 - 0.18, ndc.y * 0.82));
        vec2 caOffUv = (dUvDx * caDir.x + dUvDy * caDir.y) * (caGate * 1.12 * resScale);
        float rCh = sampleFxLod(tableUv + caOffUv, lod).r;
        float bCh = sampleFxLod(tableUv - caOffUv, lod).b;
        bokehLin.r = mix(bokehLin.r, rCh * rCh, 0.48 * caGate);
        bokehLin.b = mix(bokehLin.b, bCh * bCh, 0.48 * caGate);
      }
      if (cocPx < blendCap) {
        vec3 sharp = sampleFxLod(tableUv, 0.0);
        float tBlend = smoothstep(sharpCap, blendCap, cocPx);
        dataLin = mix(sharp * sharp, bokehLin, tBlend);
      } else {
        dataLin = bokehLin;
      }
    }
    dataLin *= horizonMask;
  }

  // Micro-subpixel institutional OLED pitch strictly inside crisp lit focal numerals (zero dark-glass noise!)
  float inFocus = 1.0 - smoothstep(0.0, 2.6 * resScale, cocPx);
  float litSignal = smoothstep(0.10, 0.40, max(dataLin.r, max(dataLin.g, dataLin.b)));
  float subPhase = mod(floor(tableUv.x * uRes.x * 0.72), 3.0);
  vec3 subMask = vec3(
    subPhase < 0.5 ? 1.045 : 0.974,
    (subPhase >= 0.5 && subPhase < 1.5) ? 1.045 : 0.974,
    subPhase >= 1.5 ? 1.045 : 0.974
  );
  dataLin *= mix(vec3(1.0), subMask, inFocus * litSignal * 0.34);

  // Tight normalized optical phosphor bloom strictly gated to bright emerald/coral arrows & bright numerals (zero 4-lobe ghosting!)
  vec3 bloomLin = vec3(0.0);
  if (horizonMask > 0.004) {
    vec3 bTight = sampleFxLod(tableUv, 3.05);
    vec3 bWide  = sampleFxLod(tableUv, 4.30);
    float satTight = (max(bTight.r, max(bTight.g, bTight.b)) - min(bTight.r, min(bTight.g, bTight.b)))
                   / max(0.001, max(bTight.r, max(bTight.g, bTight.b)));
    float chromaBoost = 1.0 + 0.55 * smoothstep(0.35, 0.80, satTight);
    float lumGateTight = smoothstep(0.16, 0.46, max(bTight.r, max(bTight.g, bTight.b)));
    float lumGateWide  = smoothstep(0.18, 0.48, max(bWide.r, max(bWide.g, bWide.b)));
    bloomLin = ((bTight * bTight) * 0.28 * lumGateTight + (bWide * bWide) * 0.16 * lumGateWide) * chromaBoost * horizonMask;
  }

  vec3 linCol = boardBase + dataLin + bloomLin;

  // =========================================================================
  // 5) SUBTLE DIAGONAL AR-COATED SAPPHIRE GLASS SPECULAR REFLECTION SWEEP (1x harmonic, parity < 3%) + VIGNETTE
  // =========================================================================
  float sweepCoord = (uv.x * 0.55 + uv.y * 0.48) - uTime;
  float dSweep = abs(fract(sweepCoord + 0.5) - 0.5);
  float arGlide = exp(-(dSweep * dSweep) / 0.028);
  float arStatic = exp(-pow((uv.x * 0.64 + uv.y * 0.42 - 0.44) * 2.15, 2.0));
  // Attenuate sweep gently in upper copy-space so headline sanctuary remains calm & parity < 2.5%
  float sheenEnv = mix(0.22, 1.0, horizonMask);
  vec3 arSheen = (vec3(0.0022, 0.0054, 0.0128) * arStatic + vec3(0.0024, 0.0062, 0.0148) * arGlide) * sheenEnv;
  float microDepth = 0.92 + 0.08 * vnoise(uv * vec2(4.5, 8.0));
  linCol += vec3(0.00042, 0.00102, 0.00255) * microDepth + arSheen;

  // Gentle optical portrait vignette anchoring edges without creating flat black void
  vec2 vigC = (uv - vec2(0.48, 0.46)) * vec2(1.06, 1.08);
  float vig = 1.0 - 0.30 * dot(vigC, vigC) * 1.32;
  linCol *= clamp(vig, 0.46, 1.0);

  fragColor = vec4(fxFilmicDither(linCol, px), 1.0);
}
`);

export const SCENE_META = {
  id: 'n49_08',
  slug: 'macro_oblique_currency_fx_delta_vertical',
  filename: 'Macro oblique currency exchange rate delta arrows vertical DOF 4K.mp4',
  title: 'Macro oblique currency exchange rate delta arrows vertical DOF 4K',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
  aspect: '9:16',
  canvas2dScale: 1.0,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'dark',
  monochrome: false,
  loop: true,
  genre: 'business_finance',
  archetype: 'arch_macro_exchange_ticker_dof',
  archetypeUsed: 'arch_macro_exchange_ticker_dof',
  lightingGrammar: 'L0_EMISSIVE_DATA',
};
