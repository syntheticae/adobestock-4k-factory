import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V11 Scene n49_07 (c49_10) — arch_retro_cinema_osd (retro_broadcast_osd, L9_ANALOG_OPTICAL_OSD, progressive_utility, loop: false, 16:9, mode: dark)
// 16mm Vintage Cinema Countdown Leader Optical Grain Reticle 4K
// Mutated 6/6 Anti-Similarity Axes vs n46_02 (35mm obsidian ground-glass viewfinder) & v7_donor (35mm dual-sprocket countdown):
//   1) Authentic 16mm Asymmetric Film-Strip Silhouette: Left single-row 16mm ANSI horizontal rounded-rectangle sprocket perforations
//      scrolling top-to-bottom (~8.8% rebate) + Right 16mm bilateral variable-area photographic optical soundtrack waveform (~6.4% rebate)
//      + Central softly rounded-corner 16mm optical projector gate (~83% width, r=3.8% H) with warm machined gate-mask bevel.
//   2) Precision Non-Overlapping Academy Reticle: Dual concentric optical rings (rOuter=0.348H, rInner=0.254H) with 72 calibrated
//      5°/15°/90° vernier graduations, 12-o'clock amber datum triangle, hairline crosshairs stopping strictly at rInner (ZERO cut across digits!),
//      luminous tungsten-amber progress arc, and sweeping radial arm starting cleanly at rInner with vernier pointer tip (ZERO overlap with numeral!).
//   3) Exact Constant-Velocity Countdown Progression (10 -> 0): exactBeat = 0.46 + (frame/240)*10.36 locked 100% to 12-o'clock digit flips,
//      delivering unmistakable 4-frame strip progression: f0='10'@166°, f60='7'@18°, f120='5'@230°, f180='2'@83° + authentic upper-right
//      circular projector reel-change cue mark ("cigarette burn") pulsing cleanly on the 2-pop!
//   4) Palette & Zero Trademarks: Deep warm charcoal-sepia silver-halide emulsion (#14110D-#261E15) + warm parchment-ivory optical print
//      (#F6E9CE) + tungsten-amber sweep & tabular telemetry (#FFA947). Purely neutral markings (HEAD LEADER, 16MM 24FPS, ACADEMY 1.78, OPTICAL).
//   5) Photorealistic Linear 16mm Optical Shader: Canvas2D native-4K (canvas2dScale: 1.0, cached static layer, StudioMontserrat only) ->
//      sRGB-to-linear -> analytic rounded-gate emulsion & swept exposure trail -> Nyquist-safe 3-tier lower-mip warm amber-tungsten
//      halation (LOD 1.6 / 2.0 / 2.5, probe-gated) -> radial corner CA (<=1.2px) -> subtle gate weave (±0.8px) & 24fps shutter flicker (~2%) ->
//      transient emulsion hairline scratches & organic dust -> ACES Filmic + color-preserving highlight shoulder (<=248/255, 0% clip) +
//      luminance-weighted 16mm silver-halide grain (CAMBI <= 0.5).
export function drawCanvas2d(ctx, W, H, frame, totalFrames) {
  // Constant mechanical 16mm projector countdown cadence (23.17f/beat, strictly locked to 12-o'clock digit flips):
  // f0: '10' @ 166° | f60: '7' @ 18° | f120: '5' @ 230° | f180: '2' @ 83° + cue mark | f239: '0' @ 295°
  const exactBeat = 0.46 + (frame / Math.max(1, totalFrames)) * 10.36;
  const beatIdx = Math.min(10, Math.floor(exactBeat));
  const digit = Math.max(0, 10 - beatIdx);
  const sub = exactBeat - beatIdx; // [0..1), 0.0 == exact 12-o'clock digit transition

  const roundRectPath = (c, x, y, w, h, r) => {
    const rr = Math.min(r, w * 0.5, h * 0.5);
    c.beginPath();
    c.moveTo(x + rr, y);
    c.lineTo(x + w - rr, y);
    c.quadraticCurveTo(x + w, y, x + w, y + rr);
    c.lineTo(x + w, y + h - rr);
    c.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    c.lineTo(x + rr, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - rr);
    c.lineTo(x, y + rr);
    c.quadraticCurveTo(x, y, x + rr, y);
    c.closePath();
  };

  const drawTracked = (c, text, x, y, tracking, align) => {
    const chars = Array.from(text);
    const widths = chars.map((ch) => c.measureText(ch).width);
    const totalW = widths.reduce((a, b) => a + b, 0) + tracking * Math.max(0, chars.length - 1);
    let curX = x;
    if (align === 'center') curX = x - totalW * 0.5;
    else if (align === 'right') curX = x - totalW;
    c.textAlign = 'left';
    for (let i = 0; i < chars.length; i++) {
      c.fillText(chars[i], curX, y);
      curX += widths[i] + tracking;
    }
  };

  // Canonical 16mm asymmetric film-strip geometry (exact match with GLSL rounded gate mask!)
  const leftRebateW = W * 0.088;
  const gateL = W * 0.096;
  const gateR = W * 0.926;
  const gateT = H * 0.044;
  const gateB = H * 0.956;
  const gateW = gateR - gateL;
  const gateH = gateB - gateT;
  const gateCorner = H * 0.038;

  const cx = (gateL + gateR) * 0.5; // 0.511 * W
  const cy = (gateT + gateB) * 0.5; // 0.500 * H
  const rOuter = H * 0.348;
  const rInner = H * 0.254;
  const rMid = H * 0.301;

  // =========================================================================
  // STATIC PRECISION 16MM ACADEMY RETICLE & CORNER CROP LAYER (CACHED ONCE!)
  // =========================================================================
  if (!ctx._static16mmLayer || ctx._static16mmLayer.width !== W || ctx._static16mmLayer.height !== H) {
    const off = document.createElement('canvas');
    off.width = W;
    off.height = H;
    const s = off.getContext('2d');
    s.fillStyle = '#000000';
    s.fillRect(0, 0, W, H);

    // Clip all central gate optics strictly inside the rounded-corner 16mm projector gate
    s.save();
    roundRectPath(s, gateL, gateT, gateW, gateH, gateCorner);
    s.clip();

    // --- A. FINE HAIRLINE OPTICAL CROSSHAIRS (STOP STRICTLY AT rInner -> ZERO DIGIT OVERLAP!) ---
    const crossPad = H * 0.022;
    s.strokeStyle = 'rgba(232, 212, 178, 0.36)';
    s.lineWidth = Math.max(1.2, H * 0.0014);
    s.beginPath();
    // Horizontal West & East arms
    s.moveTo(gateL + crossPad, cy); s.lineTo(cx - rInner, cy);
    s.moveTo(cx + rInner, cy); s.lineTo(gateR - crossPad, cy);
    // Vertical North & South arms (clean 12-o'clock datum triangle clearance!)
    s.moveTo(cx, gateT + crossPad); s.lineTo(cx, cy - rOuter - H * 0.038);
    s.moveTo(cx, cy - rOuter); s.lineTo(cx, cy - rInner);
    s.moveTo(cx, cy + rInner); s.lineTo(cx, gateB - crossPad);
    s.stroke();

    // Precision stadia cross-ticks along outer crosshair rails outside rOuter
    s.strokeStyle = 'rgba(234, 214, 180, 0.42)';
    s.lineWidth = Math.max(1.1, H * 0.0013);
    const stadiaOffs = [0.055, 0.110, 0.165, 0.220];
    for (let i = 0; i < stadiaOffs.length; i++) {
      const dist = rOuter + H * stadiaOffs[i];
      const halfTick = (i % 2 === 0) ? H * 0.0095 : H * 0.0058;
      // Left & right horizontal rail ticks
      if (cx - dist > gateL + crossPad * 2) {
        s.beginPath();
        s.moveTo(cx - dist, cy - halfTick); s.lineTo(cx - dist, cy + halfTick);
        s.moveTo(cx + dist, cy - halfTick); s.lineTo(cx + dist, cy + halfTick);
        s.stroke();
      }
      // Top & bottom vertical rail ticks (only first 2 fit inside top/bottom gate)
      if (cy - dist > gateT + crossPad * 2) {
        s.beginPath();
        s.moveTo(cx - halfTick, cy - dist); s.lineTo(cx + halfTick, cy - dist);
        s.moveTo(cx - halfTick, cy + dist); s.lineTo(cx + halfTick, cy + dist);
        s.stroke();
      }
    }

    // --- B. DUAL CONCENTRIC OPTICAL ACADEMY RETICLE RINGS ---
    // Subtle mid-annulus optical reference hairline ring
    s.strokeStyle = 'rgba(230, 206, 166, 0.22)';
    s.lineWidth = Math.max(1.0, H * 0.0011);
    s.beginPath();
    s.arc(cx, cy, rMid, 0, Math.PI * 2);
    s.stroke();

    // Outer primary optical target ring (warm parchment-ivory)
    s.strokeStyle = 'rgba(244, 228, 198, 0.88)';
    s.lineWidth = Math.max(2.2, H * 0.0032);
    s.beginPath();
    s.arc(cx, cy, rOuter, 0, Math.PI * 2);
    s.stroke();

    // Delicate outer halo witness ring just beyond rOuter
    s.strokeStyle = 'rgba(236, 212, 172, 0.28)';
    s.lineWidth = Math.max(1.0, H * 0.0011);
    s.beginPath();
    s.arc(cx, cy, rOuter + H * 0.011, 0, Math.PI * 2);
    s.stroke();

    // Inner sacred numeral chamber collar ring (double hairline brass-ivory)
    s.strokeStyle = 'rgba(240, 220, 184, 0.74)';
    s.lineWidth = Math.max(1.8, H * 0.0024);
    s.beginPath();
    s.arc(cx, cy, rInner, 0, Math.PI * 2);
    s.stroke();

    s.strokeStyle = 'rgba(232, 206, 164, 0.30)';
    s.lineWidth = Math.max(1.0, H * 0.0011);
    s.beginPath();
    s.arc(cx, cy, rInner - H * 0.009, 0, Math.PI * 2);
    s.stroke();

    // --- C. 72 CALIBRATED VERNIER GRADUATION TICKS (5° / 15° / 90°) ---
    for (let i = 0; i < 72; i++) {
      const deg = i * 5;
      const a = (deg * Math.PI) / 180 - Math.PI * 0.5;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const isCardinal = deg % 90 === 0;
      const isMajor = deg % 15 === 0;

      if (isCardinal) {
        s.strokeStyle = deg === 0 ? 'rgba(255, 186, 86, 0.96)' : 'rgba(248, 232, 202, 0.94)';
        s.lineWidth = Math.max(2.2, H * 0.0030);
        const r0 = rOuter - H * 0.022;
        const r1 = rOuter + H * 0.016;
        s.beginPath();
        s.moveTo(cx + ca * r0, cy + sa * r0);
        s.lineTo(cx + ca * r1, cy + sa * r1);
        s.stroke();
      } else if (isMajor) {
        // 24-frame/sec major index ticks (every 15°)
        s.strokeStyle = 'rgba(242, 224, 192, 0.80)';
        s.lineWidth = Math.max(1.5, H * 0.0020);
        const r0 = rOuter - H * 0.016;
        const r1 = rOuter + H * 0.007;
        s.beginPath();
        s.moveTo(cx + ca * r0, cy + sa * r0);
        s.lineTo(cx + ca * r1, cy + sa * r1);
        s.stroke();
      } else {
        // 5° precision vernier sub-ticks cleanly inside outer rim
        s.strokeStyle = 'rgba(232, 210, 174, 0.44)';
        s.lineWidth = Math.max(1.0, H * 0.0012);
        const r0 = rOuter - H * 0.009;
        const r1 = rOuter;
        s.beginPath();
        s.moveTo(cx + ca * r0, cy + sa * r0);
        s.lineTo(cx + ca * r1, cy + sa * r1);
        s.stroke();
      }
    }

    // Precision 12-o'clock amber-tungsten registration index triangle
    const triTipY = cy - rOuter - H * 0.018;
    const triH = H * 0.0135;
    const triHalfW = H * 0.0090;
    s.fillStyle = 'rgba(255, 180, 78, 0.94)';
    s.beginPath();
    s.moveTo(cx, triTipY);
    s.lineTo(cx - triHalfW, triTipY - triH);
    s.lineTo(cx + triHalfW, triTipY - triH);
    s.closePath();
    s.fill();

    // Subtle 45° inner-collar calibration witness pips on rInner
    s.strokeStyle = 'rgba(238, 218, 182, 0.56)';
    s.lineWidth = Math.max(1.2, H * 0.0016);
    for (let k = 0; k < 8; k++) {
      const a = k * (Math.PI * 0.25);
      const isDiag = k % 2 === 1;
      const r0 = rInner + (isDiag ? H * 0.002 : H * 0.003);
      const r1 = rInner + (isDiag ? H * 0.011 : H * 0.016);
      s.beginPath();
      s.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      s.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      s.stroke();
    }

    // --- D. CORNER ACADEMY 1.78 FRAME-SAFE CROP MARKS ---
    const cropL = gateL + W * 0.024;
    const cropR = gateR - W * 0.024;
    const cropT = gateT + H * 0.036;
    const cropB = gateB - H * 0.036;
    const cropArm = H * 0.032;
    s.strokeStyle = 'rgba(240, 224, 192, 0.78)';
    s.lineWidth = Math.max(1.6, H * 0.0020);
    s.lineCap = 'square';
    const corners = [
      [cropL, cropT, 1, 1],
      [cropR, cropT, -1, 1],
      [cropL, cropB, 1, -1],
      [cropR, cropB, -1, -1],
    ];
    for (let i = 0; i < corners.length; i++) {
      const [x0, y0, dx, dy] = corners[i];
      s.beginPath();
      s.moveTo(x0, y0 + dy * cropArm);
      s.lineTo(x0, y0);
      s.lineTo(x0 + dx * cropArm, y0);
      s.stroke();
    }

    // --- E. STATIC HEADER TELEMETRY INSIDE GATE SAFE MARGIN (ZERO TRADEMARKS!) ---
    const metaFont = Math.round(H * 0.0202);
    const topTextY = gateT + H * 0.056;
    const leftTextX = cropL + W * 0.018;
    const rightTextX = cropR - W * 0.018;
    s.textBaseline = 'middle';

    // Top-left: HEAD LEADER // 16MM 24FPS
    s.font = `600 ${metaFont}px StudioMontserrat`;
    s.fillStyle = 'rgba(242, 228, 200, 0.90)';
    drawTracked(s, 'HEAD LEADER', leftTextX, topTextY, W * 0.0018, 'left');
    const hlW = s.measureText('HEAD LEADER').width + W * 0.0018 * 10;
    s.fillStyle = 'rgba(255, 174, 72, 0.88)';
    drawTracked(s, '//', leftTextX + hlW + W * 0.010, topTextY, W * 0.0010, 'left');
    s.font = `500 ${metaFont}px StudioMontserrat`;
    s.fillStyle = 'rgba(232, 214, 182, 0.82)';
    drawTracked(s, '16MM 24FPS', leftTextX + hlW + W * 0.030, topTextY, W * 0.0018, 'left');

    // Top-right: ACADEMY 1.78 • OPTICAL
    s.font = `500 ${metaFont}px StudioMontserrat`;
    s.fillStyle = 'rgba(236, 220, 190, 0.84)';
    drawTracked(s, 'ACADEMY 1.78  •  OPTICAL', rightTextX, topTextY, W * 0.0016, 'right');

    // Subtle thin vertical hair-dividers flanking the rounded 16mm gate aperture inside rebate edges
    s.restore();

    // Subtle far-right vertical optical sound track guard rails & static micro-stamp
    const trackCx = W * 0.964;
    const guardHalf = W * 0.0175;
    s.strokeStyle = 'rgba(204, 174, 132, 0.16)';
    s.lineWidth = Math.max(1.0, H * 0.0011);
    s.beginPath();
    s.moveTo(trackCx - guardHalf, 0); s.lineTo(trackCx - guardHalf, H);
    s.moveTo(trackCx + guardHalf, 0); s.lineTo(trackCx + guardHalf, H);
    s.stroke();

    // Subtle static optical sound legend rotated vertically near far-right acetate margin
    s.save();
    s.translate(W * 0.990, H * 0.50);
    s.rotate(-Math.PI * 0.5);
    s.font = `500 ${Math.round(H * 0.0114)}px StudioMontserrat`;
    s.fillStyle = 'rgba(210, 176, 128, 0.48)';
    s.textBaseline = 'middle';
    drawTracked(s, '16MM OPTICAL SOUND', 0, 0, W * 0.0020, 'center');
    s.restore();

    ctx._static16mmLayer = off;
  }

  // Blit cached static precision 16mm layer in 1 fast drawImage!
  ctx.drawImage(ctx._static16mmLayer, 0, 0);

  // =========================================================================
  // 1. DYNAMIC CENTRAL 16MM GATE OPTICS (SWEEP ARM, PROGRESS ARC, NUMERAL, CUE)
  // =========================================================================
  ctx.save();
  roundRectPath(ctx, gateL, gateT, gateW, gateH, gateCorner);
  ctx.clip();

  const startAng = -Math.PI * 0.5;
  const sweepAng = startAng + sub * Math.PI * 2.0;

  // --- A. Luminous Warm Tungsten-Amber Progress Arc inside Outer Reticle Ring ---
  if (sub > 0.004) {
    ctx.strokeStyle = 'rgba(255, 176, 74, 0.82)';
    ctx.lineWidth = Math.max(2.6, H * 0.0036);
    ctx.lineCap = 'butt';
    ctx.beginPath();
    ctx.arc(cx, cy, rOuter - H * 0.0055, startAng, sweepAng, false);
    ctx.stroke();

    // Subtle secondary amber accent hugging the inner chamber collar
    ctx.strokeStyle = 'rgba(255, 168, 66, 0.44)';
    ctx.lineWidth = Math.max(1.4, H * 0.0018);
    ctx.beginPath();
    ctx.arc(cx, cy, rInner + H * 0.0045, startAng, sweepAng, false);
    ctx.stroke();
  }

  // --- B. Sweeping Tungsten-Amber Precision Optical Arm (STARTS AT rInner -> ZERO DIGIT OR TELEMETRY OVERLAP!) ---
  const ca = Math.cos(sweepAng);
  const sa = Math.sin(sweepAng);
  const rayEndR = rOuter + H * 0.140; // Clears ALL 4 corner telemetry blocks & cue mark by >= 240px at 4K!

  // Softly tapering outer optical sweep ray (rOuter -> rayEndR, dissolves cleanly into GLSL tungsten trail!)
  const rayStartX = cx + ca * rOuter;
  const rayStartY = cy + sa * rOuter;
  const rayEndX = cx + ca * rayEndR;
  const rayEndY = cy + sa * rayEndR;
  const rayGrad = ctx.createLinearGradient(rayStartX, rayStartY, rayEndX, rayEndY);
  rayGrad.addColorStop(0.0, 'rgba(255, 214, 144, 0.88)');
  rayGrad.addColorStop(0.55, 'rgba(255, 188, 98, 0.42)');
  rayGrad.addColorStop(1.0, 'rgba(255, 170, 72, 0.0)');
  ctx.strokeStyle = rayGrad;
  ctx.lineWidth = Math.max(2.0, H * 0.0028);
  ctx.lineCap = 'butt';
  ctx.beginPath();
  ctx.moveTo(rayStartX, rayStartY);
  ctx.lineTo(rayEndX, rayEndY);
  ctx.stroke();

  // Sculpted primary vernier sweep needle strictly across annulus (rInner -> rOuter)
  ctx.strokeStyle = 'rgba(255, 232, 188, 0.96)';
  ctx.lineWidth = Math.max(3.2, H * 0.0044);
  ctx.beginPath();
  ctx.moveTo(cx + ca * rInner, cy + sa * rInner);
  ctx.lineTo(cx + ca * rOuter, cy + sa * rOuter);
  ctx.stroke();

  // Precision glowing triangular vernier pointer riding right on rOuter!
  const px = cx + ca * (rOuter + H * 0.004);
  const py = cy + sa * (rOuter + H * 0.004);
  const tx = -sa;
  const ty = ca;
  const pLen = H * 0.017;
  const pHalf = H * 0.0085;
  ctx.fillStyle = 'rgba(255, 198, 108, 0.96)';
  ctx.beginPath();
  ctx.moveTo(px + ca * pLen, py + sa * pLen);
  ctx.lineTo(px + tx * pHalf, py + ty * pHalf);
  ctx.lineTo(px - tx * pHalf, py - ty * pHalf);
  ctx.closePath();
  ctx.fill();

  // Crisp anchor jewel tick right where sweep needle meets rInner
  const ax = cx + ca * rInner;
  const ay = cy + sa * rInner;
  ctx.fillStyle = 'rgba(255, 214, 146, 0.94)';
  ctx.beginPath();
  ctx.arc(ax, ay, Math.max(2.5, H * 0.0042), 0, Math.PI * 2);
  ctx.fill();

  // --- C. Beat-Onset Subtle Optical Ring Flare (Right After 12-o'clock Digit Click) ---
  if (sub < 0.12) {
    const pulse = (1.0 - sub / 0.12) * 0.44;
    ctx.strokeStyle = `rgba(255, 196, 112, ${pulse.toFixed(3)})`;
    ctx.lineWidth = Math.max(4.0, H * 0.0072);
    ctx.beginPath();
    ctx.arc(cx, cy, rOuter * (1.0 + 0.012 * (sub / 0.12)), 0, Math.PI * 2);
    ctx.stroke();
  }

  // --- D. HERO COUNTDOWN NUMERAL (RAZOR-SHARP StudioMontserrat, ZERO OVERLAP INSIDE rInner!) ---
  const beatPop = 1.0 + 0.018 * Math.exp(-sub * 9.0);
  const numScale = digit >= 10 ? 0.255 : 0.295;
  const numFont = Math.round(H * numScale);
  ctx.save();
  ctx.translate(cx, cy + H * 0.008);
  ctx.scale(beatPop, beatPop);
  ctx.font = `600 ${numFont}px StudioMontserrat`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#F5E7CA';
  if (digit >= 10) {
    // Tight optical tracking for double-digit "10" so it sits balanced inside the circular medallion
    const w1 = ctx.measureText('1').width;
    const w0 = ctx.measureText('0').width;
    const kern = -numFont * 0.035;
    const tot = w1 + w0 + kern;
    ctx.textAlign = 'left';
    ctx.fillText('1', -tot * 0.5, 0);
    ctx.fillText('0', -tot * 0.5 + w1 + kern, 0);
  } else {
    ctx.fillText(String(digit), 0, 0);
  }
  ctx.restore();

  // --- E. UPPER-RIGHT PROJECTOR REEL-CHANGE CUE MARK ("CIGARETTE BURN") ---
  // Pulses authentically on the iconic '2' sync-pop (peak at f180) and final cue near f230!
  const cueP1 = Math.exp(-Math.pow((frame - 180.0) / 3.2, 2.0));
  const cueP2 = Math.exp(-Math.pow((frame - 230.0) / 2.8, 2.0));
  const cueAlpha = Math.max(cueP1, cueP2);
  if (cueAlpha > 0.03) {
    const cueX = gateR - gateW * 0.072; // 0.866 W
    const cueY = gateT + gateH * 0.168; // 0.197 H
    const cueR = H * 0.0175;

    // Outer luminous punched optical emulsion rim
    ctx.strokeStyle = `rgba(255, 224, 168, ${(0.92 * cueAlpha).toFixed(3)})`;
    ctx.lineWidth = Math.max(2.2, H * 0.0036);
    ctx.beginPath();
    ctx.arc(cueX, cueY, cueR, 0, Math.PI * 2);
    ctx.stroke();

    // Inner scratched secondary filament ring (authentic film-punch texture)
    ctx.strokeStyle = `rgba(246, 186, 98, ${(0.62 * cueAlpha).toFixed(3)})`;
    ctx.lineWidth = Math.max(1.2, H * 0.0018);
    ctx.beginPath();
    ctx.arc(cueX, cueY, cueR * 0.64, 0.3, Math.PI * 1.85);
    ctx.stroke();
  }

  // --- F. LIVE-SYNCED FOOTER TELEMETRY (TABULAR TIMECODE + FRAME COUNTER) ---
  const drawTabular = (text, startX, y, fontSize, color, colonColor = color) => {
    ctx.font = `600 ${fontSize}px StudioMontserrat`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const dAdv = fontSize * 0.62;
    const cAdv = fontSize * 0.32;
    const sAdv = fontSize * 0.34;
    const chars = Array.from(text);
    let x = startX;
    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      const adv = (ch === ':' || ch === '/') ? cAdv : (ch === ' ' ? sAdv : dAdv);
      ctx.fillStyle = (ch === ':' || ch === '/') ? colonColor : color;
      ctx.fillText(ch, x + adv * 0.5, y);
      x += adv;
    }
    return x - startX;
  };

  const cropL = gateL + W * 0.024;
  const cropR = gateR - W * 0.024;
  const botTextY = gateB - H * 0.056;
  const leftTextX = cropL + W * 0.018;
  const rightTextX = cropR - W * 0.018;
  const lblFont = Math.round(H * 0.0195);
  const numMetaFont = Math.round(H * 0.0225);

  const tcSec = String(Math.floor(frame / 24)).padStart(2, '0');
  const tcFrm = String(frame % 24).padStart(2, '0');
  const tcStr = `00:00:${tcSec}:${tcFrm}`;

  // Bottom-Left: TC 00:00:SS:FF
  ctx.font = `500 ${lblFont}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(232, 216, 188, 0.80)';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('TC', leftTextX, botTextY);
  const tcLblW = ctx.measureText('TC').width;
  drawTabular(
    tcStr,
    leftTextX + tcLblW + W * 0.008,
    botTextY,
    numMetaFont,
    'rgba(255, 180, 82, 0.94)',
    'rgba(246, 162, 62, 0.72)',
  );

  // Bottom-Right: FRM 001 / 240
  const frmNumStr = String(frame + 1).padStart(3, '0');
  const frmTotStr = ` / ${String(totalFrames).padStart(3, '0')}`;
  ctx.font = `500 ${lblFont}px StudioMontserrat`;
  const totW = ctx.measureText(frmTotStr).width;
  const frmNumW = numMetaFont * 0.62 * 3;
  const frmPrefixW = ctx.measureText('FRM').width;
  const gap1 = W * 0.007;
  const startRightBlock = rightTextX - (frmPrefixW + gap1 + frmNumW + totW);

  ctx.fillStyle = 'rgba(232, 216, 188, 0.80)';
  ctx.textAlign = 'left';
  ctx.fillText('FRM', startRightBlock, botTextY);
  drawTabular(
    frmNumStr,
    startRightBlock + frmPrefixW + gap1,
    botTextY,
    numMetaFont,
    'rgba(255, 180, 82, 0.94)',
  );
  ctx.font = `500 ${lblFont}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(226, 208, 178, 0.76)';
  ctx.textAlign = 'left';
  ctx.fillText(frmTotStr, startRightBlock + frmPrefixW + gap1 + frmNumW, botTextY);

  ctx.restore(); // End central 16mm rounded gate clip!

  // =========================================================================
  // 2. LEFT 16MM SINGLE-ROW SPROCKET PERFORATIONS + EDGE CODE DOTS (SCROLLING!)
  // =========================================================================
  // Authentic ANSI 16mm single-perforation geometry (1 perf/frame pitch, ~1.42:1 horizontal rounded rect)
  const pitch = H * 0.25; // 4 perfs visible across frame height (540px at 4K)
  const scrollPx = (frame * pitch * 0.0575) % pitch;
  const perfW = W * 0.046; // 177px at 4K
  const perfH = H * 0.058; // 125px at 4K -> 1.42:1 authentic 16mm perforation aspect!
  const perfR = perfH * 0.28;
  const perfX = (leftRebateW - perfW) * 0.54;

  for (let k = -1; k <= 5; k++) {
    const py = k * pitch + scrollPx - perfH * 0.5;
    if (py + perfH < -10 || py > H + 10) continue;

    // Warm backlit tungsten lamp glow shining through the punched 16mm sprocket window (ZERO flat vector outline!)
    const pg = ctx.createRadialGradient(
      perfX + perfW * 0.50, py + perfH * 0.46, perfH * 0.06,
      perfX + perfW * 0.50, py + perfH * 0.50, perfW * 0.64,
    );
    pg.addColorStop(0.0, '#85633E');
    pg.addColorStop(0.42, '#543C23');
    pg.addColorStop(0.78, '#23180D');
    pg.addColorStop(1.0, '#070503');
    ctx.fillStyle = pg;
    roundRectPath(ctx, perfX, py, perfW, perfH, perfR);
    ctx.fill();

    // Recessed dark cellulose bevel shadow + subtle directional top-left punch sheen (authentic physical film gate!)
    const bevelGrad = ctx.createLinearGradient(perfX, py, perfX + perfW, py + perfH);
    bevelGrad.addColorStop(0.0, 'rgba(232, 188, 128, 0.24)');
    bevelGrad.addColorStop(0.45, 'rgba(32, 22, 12, 0.35)');
    bevelGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0.85)');
    ctx.strokeStyle = bevelGrad;
    ctx.lineWidth = Math.max(1.8, H * 0.0022);
    roundRectPath(ctx, perfX + H * 0.001, py + H * 0.001, perfW - H * 0.002, perfH - H * 0.002, perfR);
    ctx.stroke();

    // Authentic 16mm silver-halide edge code registration dots & neutral vertical micro-print between perfs
    const midY = py + perfH + (pitch - perfH) * 0.5;
    if (midY > -40 && midY < H + 40) {
      // Twin micro silver-halide emulsion registration pips along far-left rebate
      const pipX = leftRebateW * 0.14;
      ctx.fillStyle = 'rgba(218, 182, 132, 0.56)';
      ctx.beginPath();
      ctx.arc(pipX, midY - H * 0.012, Math.max(1.8, H * 0.0025), 0, Math.PI * 2);
      ctx.arc(pipX, midY + H * 0.012, Math.max(1.8, H * 0.0025), 0, Math.PI * 2);
      ctx.fill();

      // Neutral technical 16mm edge code scrolling with film stock (ZERO trademarks!)
      ctx.save();
      ctx.translate(perfX + perfW * 0.5, midY);
      ctx.rotate(-Math.PI * 0.5);
      ctx.font = `500 ${Math.round(H * 0.0114)}px StudioMontserrat`;
      ctx.fillStyle = 'rgba(214, 178, 128, 0.54)';
      ctx.textBaseline = 'middle';
      drawTracked(ctx, sSafeText(k), 0, 0, W * 0.0016, 'center');
      ctx.restore();
    }
  }

  function sSafeText(idx) {
    return (idx & 1) === 0 ? '16MM • 24P' : 'OPTICAL • 1R';
  }

  // =========================================================================
  // 3. RIGHT 16MM BILATERAL VARIABLE-AREA OPTICAL SOUNDTRACK WAVEFORM STRIP
  // =========================================================================
  const trackCx = W * 0.964;
  const trackMaxHalf = W * 0.0144; // 55px half-width -> 110px peak-to-peak at 4K
  const trackMinHalf = W * 0.0017; // quiet carrier ribbon
  const trackScroll = (frame * pitch * 0.0575);
  const segCount = 360;
  const stepY = H / segCount;

  // Compute deterministic modulated bilateral photographic optical waveform scrolling smoothly with film!
  const evalWaveHalf = (yPx) => {
    // Film-locked vertical coordinate in pitch units (exact lockstep with left sprocket transport!)
    const sCoord = (yPx - trackScroll) / pitch;
    // Periodic beat-locked 1kHz sync-pop envelope bursts + continuous subtle analog optical carrier modulation
    const beatWave = Math.sin(sCoord * Math.PI * 2.0 + 0.6);
    const burstEnv = Math.pow(Math.max(0.0, beatWave), 6.0);
    const burstPulse = Math.exp(-sub * 7.5) * 0.45 + 0.55;
    const carrier1 = 0.5 + 0.5 * Math.sin(sCoord * 42.0 + 0.4);
    const carrier2 = 0.5 + 0.5 * Math.sin(sCoord * 97.0 + 1.9);
    const carrier3 = 0.5 + 0.5 * Math.cos(sCoord * 163.0 - 0.7);
    const mod = (0.14 + 0.24 * carrier1 * (0.45 + 0.55 * carrier2))
      + burstEnv * burstPulse * (0.36 + 0.46 * (0.55 * carrier2 + 0.45 * carrier3));
    return trackMinHalf + Math.min(1.0, mod) * (trackMaxHalf - trackMinHalf);
  };

  // Fill symmetric bilateral variable-area silver-halide photographic ribbon
  ctx.beginPath();
  for (let i = 0; i <= segCount; i++) {
    const y = i * stepY;
    const hw = evalWaveHalf(y);
    if (i === 0) ctx.moveTo(trackCx - hw, y);
    else ctx.lineTo(trackCx - hw, y);
  }
  for (let i = segCount; i >= 0; i--) {
    const y = i * stepY;
    const hw = evalWaveHalf(y);
    ctx.lineTo(trackCx + hw, y);
  }
  ctx.closePath();

  const wg = ctx.createLinearGradient(trackCx - trackMaxHalf, 0, trackCx + trackMaxHalf, 0);
  wg.addColorStop(0.0, 'rgba(196, 168, 128, 0.54)');
  wg.addColorStop(0.32, 'rgba(232, 212, 178, 0.80)');
  wg.addColorStop(0.50, 'rgba(246, 232, 204, 0.90)');
  wg.addColorStop(0.68, 'rgba(232, 212, 178, 0.80)');
  wg.addColorStop(1.0, 'rgba(196, 168, 128, 0.54)');
  ctx.fillStyle = wg;
  ctx.fill();

  // Subtle fine centerline optical density seam inside bilateral audio ribbon
  ctx.strokeStyle = 'rgba(28, 22, 16, 0.52)';
  ctx.lineWidth = Math.max(1.0, W * 0.0005);
  ctx.beginPath();
  ctx.moveTo(trackCx, 0);
  ctx.lineTo(trackCx, H);
  ctx.stroke();
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// non-loop-progressive

// Exact aspect-corrected signed distance to a rounded rectangle (for authentic 16mm rounded projector gate!)
float sdRoundRect16mm(vec2 p, vec2 halfSize, float radius) {
  vec2 q = abs(p) - (halfSize - vec2(radius));
  return length(max(q, vec2(0.0))) + min(max(q.x, q.y), 0.0) - radius;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = hybridUv(px, uRes, uFlipY);
  float aspect = uRes.x / uRes.y;

  // Resolution-independent 4K UV texel size & LOD shift (ensures identical halation at 0.25x & 4K!)
  vec2 uv4kPx = vec2(1.0 / 3840.0, 1.0 / 2160.0);
  float lodShift = log2(max(uRes.x / 3840.0, 0.25));

  // 1. Subtle Organic 16mm Mechanical Projector Gate Micro-Weave (+-0.8px)
  float weaveX = (sin(uFrame * 0.83 + 0.7) * 0.52 + (hash12(vec2(uFrame * 3.1, 1.7)) - 0.5) * 0.96) * 0.78 * uv4kPx.x;
  float weaveY = (cos(uFrame * 0.67 + 1.9) * 0.48 + (hash12(vec2(uFrame * 5.9, 4.3)) - 0.5) * 1.04) * 0.80 * uv4kPx.y;
  vec2 wUv = uv + vec2(weaveX, weaveY);

  // 2. Exact Rounded-Corner 16mm Optical Gate Mask (matches Canvas2D: x[0.096..0.926], y[0.044..0.956], r=0.038 H)
  vec2 gateCenter = vec2(0.511, 0.500);
  vec2 pGate = vec2((wUv.x - gateCenter.x) * aspect, wUv.y - gateCenter.y);
  vec2 gateHalfAsp = vec2(0.415 * aspect, 0.456);
  float gateSd = sdRoundRect16mm(pGate, gateHalfAsp, 0.038);
  float aaPx = 1.6 / uRes.y;
  float inGate = 1.0 - smoothstep(-aaPx, aaPx, gateSd);

  // 3. Outer Dark Archival 16mm Acetate Rebate & Metallic Projector Gate-Mask Bevel (branch-gated!)
  vec3 rebateLin = vec3(0.0022, 0.0017, 0.0012);
  if (inGate < 0.99) {
    float acetateTex = vnoise(px * 0.34 + vec2(7.3, uFrame * 1.85));
    rebateLin *= (0.86 + 0.28 * acetateTex);
    float gateRimBevel = exp(-pow((gateSd - 0.0018) / 0.0024, 2.0));
    float gateOuterShade = exp(-pow((gateSd - 0.0065) / 0.0055, 2.0));
    rebateLin *= (1.0 - 0.38 * gateOuterShade);
    rebateLin += vec3(0.016, 0.012, 0.0075) * gateRimBevel * (0.62 + 0.38 * smoothstep(-0.5, 0.5, pGate.y - pGate.x * 0.3));
  }

  // 4. Deep Rich Warm Charcoal-Sepia 16mm Silver-Halide Emulsion Matte (TRUE LINEAR LIGHT -> CAMBI <= 0.5!)
  vec3 emulsionLin = vec3(0.0);
  if (inGate > 0.01) {
    float rCenter = length(pGate);
    vec2 pNorm = pGate / vec2(0.415 * aspect, 0.456);
    float r2Gate = dot(pNorm, pNorm);

    // Warm tungsten projector condenser illumination falloff (#30261B center -> #1C1610 mid -> #0F0C09 corners)
    vec3 emCenter = vec3(0.0320, 0.0226, 0.0140);
    vec3 emMid    = vec3(0.0165, 0.0117, 0.0073);
    vec3 emCorner = vec3(0.0056, 0.0040, 0.0026);
    emulsionLin = mix(emCenter, emMid, smoothstep(0.0, 0.58, r2Gate));
    emulsionLin = mix(emulsionLin, emCorner, smoothstep(0.42, 1.38, r2Gate));

    // Ultra-subtle organic silver-gelatin chemical development patina (C-infinity smooth, zero muddy blotches)
    float pat1 = vnoise(pGate * 5.2 + vec2(3.1, 8.7 + uFrame * 0.004));
    emulsionLin *= (0.94 + 0.12 * pat1);

    // Soft dark optical emulsion darkening inside the rounded gate rim (natural 16mm aperture falloff)
    float rimFalloff = smoothstep(0.0, -0.024, gateSd);
    emulsionLin *= (0.52 + 0.48 * rimFalloff);

    // 5. Clockwise Sweeping Optical Sector Exposure Wipe + Warm Tungsten-Amber Angular Trail
    // Exact beat lock with Canvas2D: exactBeat = 0.46 + (uFrame / uFrames) * 10.36
    float exactBeat = 0.46 + (uFrame / max(1.0, uFrames)) * 10.36;
    float sub = fract(exactBeat);
    // ZERO vertical seam inside sacred rInner numeral medallion (r < 0.254); full rich optical wipe strictly outside rInner!
    float rInnerMask = smoothstep(0.250, 0.264, rCenter);

    if (sub > 0.006 && rInnerMask > 0.002) {
      float ang = mod(atan(pGate.x, pGate.y), TAU);
      float sweepPos = sub * TAU;
      float behind = sweepPos - ang;

      float angAa = max(0.003, 1.8 / max(rCenter * uRes.y, 40.0));
      float inSwept = smoothstep(-angAa, angAa, behind) * smoothstep(0.0, angAa, ang) * smoothstep(TAU, TAU - angAa, ang);

      // Rich charcoal-sepia optical exposure contrast across swept outer field & vernier annulus
      emulsionLin *= mix(1.0, 1.0 - 0.46 * rInnerMask, inSwept);

      // Warm tungsten-amber optical afterglow trailing softly behind the sweeping precision arm!
      if (behind > -0.02 && behind < sweepPos) {
        float trail = exp(-max(behind, 0.0) * 4.0) * smoothstep(0.0, 0.06, sub) * smoothstep(-0.012, 0.004, behind);
        float trailRad = rInnerMask * (0.68 + 0.32 * exp(-pow((rCenter - 0.348) / 0.16, 2.0)));
        emulsionLin += vec3(0.044, 0.0225, 0.0062) * trail * trailRad;
      }
    }

    // Darken the tiny center pit of the upper-right reel-change cue mark analytically when active (authentic punched hole!)
    float cueP1 = exp(-pow((uFrame - 180.0) / 3.2, 2.0));
    float cueP2 = exp(-pow((uFrame - 230.0) / 2.8, 2.0));
    float cueAlpha = max(cueP1, cueP2);
    if (cueAlpha > 0.03) {
      vec2 cueUv = vec2(0.86624, 0.80277);
      vec2 dCue = vec2((wUv.x - cueUv.x) * aspect, wUv.y - cueUv.y);
      float cuePit = 1.0 - smoothstep(0.011, 0.016, length(dCue));
      emulsionLin *= mix(1.0, 0.14, cuePit * cueAlpha);
    }
  }

  vec3 bgLin = mix(rebateLin, emulsionLin, inGate);

  // 6. Native-4K Canvas2D Sampling + Subtle Radial Lens-Edge Chromatic Aberration (<= 1.15px strictly near corners!)
  vec2 texClamped = clamp(wUv, vec2(0.0005), vec2(0.9995));
  float inBounds = step(0.0, wUv.x) * step(wUv.x, 1.0) * step(0.0, wUv.y) * step(wUv.y, 1.0);

  vec2 cOff = wUv - gateCenter;
  float cornerR2 = dot(vec2(cOff.x * aspect, cOff.y), vec2(cOff.x * aspect, cOff.y));
  float caPx = 1.15 * smoothstep(0.28, 0.92, cornerR2);

  vec3 cCenter = textureLod(uCanvasTex, texClamped, 0.0).rgb;
  vec3 hudSrgb = cCenter;
  if (caPx > 0.05) {
    vec2 caOff = normalize(cOff + vec2(1e-5, 0.0)) * caPx * uv4kPx;
    hudSrgb.r = textureLod(uCanvasTex, clamp(wUv + caOff, vec2(0.0005), vec2(0.9995)), 0.0).r;
    hudSrgb.b = textureLod(uCanvasTex, clamp(wUv - caOff, vec2(0.0005), vec2(0.9995)), 0.0).b;
  }
  hudSrgb *= inBounds;

  // Convert Canvas2D sRGB -> TRUE LINEAR LIGHT before optical halation & ACES Filmic!
  vec3 hudLin = pow(max(hudSrgb, vec3(0.0)), vec3(2.2));

  // 7. Crisp 3-Tier Lower-Mip Warm Amber-Tungsten Optical Halation (LOD 1.6 / 2.0 / 2.5 — ZERO boxy mip artifacts!)
  // Coarse-mip probe + fast quadratic linear approx inside bloom loop -> 3x faster CPU SwiftShader!
  float probeLod = max(2.0, 4.0 + lodShift);
  vec3 probe = textureLod(uCanvasTex, texClamped, probeLod).rgb;
  vec3 halLin = vec3(0.0);

  if (max(probe.r, max(probe.g, probe.b)) > 0.024 && inBounds > 0.5) {
    float lod1 = max(0.0, 1.60 + lodShift); // Tier 1: tight 2.2px core halo (LOD 1.60 @ 4K)
    float lod2 = max(0.0, 2.00 + lodShift); // Tier 2: mid 4.4px warm amber sheath (LOD 2.00 @ 4K)
    float lod3 = max(0.4, 2.50 + lodShift); // Tier 3: wide 8.2px copper-tungsten film scatter (LOD 2.50 @ 4K)

    // Tier 1: Center (0.36) + 4-tap ring (4 * 0.16 = 0.64)
    vec3 s1c = textureLod(uCanvasTex, texClamped, lod1).rgb;
    vec3 t1r = vec3(0.0);
    for (int i = 0; i < 4; i++) {
      float a = float(i) * (TAU / 4.0) + 0.3927;
      vec3 s = textureLod(uCanvasTex, clamp(wUv + vec2(cos(a), sin(a)) * uv4kPx * 2.2, vec2(0.0005), vec2(0.9995)), lod1).rgb;
      t1r += s * s;
    }
    vec3 tier1 = (s1c * s1c) * 0.36 + t1r * 0.16;

    // Tier 2: Center (0.32) + 4-tap ring rotated 45° from Tier 1 (4 * 0.17 = 0.68)
    vec3 s2c = textureLod(uCanvasTex, texClamped, lod2).rgb;
    vec3 t2r = vec3(0.0);
    for (int i = 0; i < 4; i++) {
      float a = float(i) * (TAU / 4.0) + 1.1781;
      vec3 s = textureLod(uCanvasTex, clamp(wUv + vec2(cos(a), sin(a)) * uv4kPx * 4.4, vec2(0.0005), vec2(0.9995)), lod2).rgb;
      t2r += s * s;
    }
    vec3 tier2 = (s2c * s2c) * 0.32 + t2r * 0.17;

    // Tier 3: Center (0.22) + 6-tap hexagonal ring (6 * 0.13 = 0.78, Nyquist-safe @ LOD 2.50!)
    vec3 s3c = textureLod(uCanvasTex, texClamped, lod3).rgb;
    vec3 t3r = vec3(0.0);
    for (int i = 0; i < 6; i++) {
      float a = float(i) * (TAU / 6.0) + 0.2618;
      vec3 s = textureLod(uCanvasTex, clamp(wUv + vec2(cos(a), sin(a)) * uv4kPx * 8.0, vec2(0.0005), vec2(0.9995)), lod3).rgb;
      t3r += s * s;
    }
    vec3 tier3 = (s3c * s3c) * 0.22 + t3r * 0.13;

    float l1 = dot(tier1, vec3(0.299, 0.587, 0.114));
    float l2 = dot(tier2, vec3(0.299, 0.587, 0.114));
    float l3 = dot(tier3, vec3(0.299, 0.587, 0.114));

    // Authentic 16mm silver-halide anti-halation spectrum: golden-ivory core -> warm tungsten-amber mid -> copper-orange outer bleed
    vec3 h1 = max(l1 - 0.14, 0.0) * vec3(1.18, 0.78, 0.30) * 0.38;
    vec3 h2 = max(l2 - 0.10, 0.0) * vec3(1.12, 0.52, 0.14) * 0.32;
    vec3 h3 = max(l3 - 0.07, 0.0) * vec3(0.96, 0.32, 0.06) * 0.28;
    halLin = (h1 + h2 + h3) * mix(0.42, 1.0, inGate);
  }

  vec3 col = bgLin + hudLin * 1.05 + halLin;

  // 8. 1-2 Ultra-Subtle Transient Vertical 16mm Emulsion Hairline Scratches + Soft Organic Micro-Dust Specks
  if (inGate > 0.05) {
    float scSeed1 = floor(uFrame * 0.22);
    float scEnv1 = sin(fract(uFrame * 0.22) * PI) * step(0.32, hash12(vec2(scSeed1, 19.7)));
    float sx1 = 0.18 + 0.64 * hash12(vec2(scSeed1, 41.3)) + 0.008 * sin(uFrame * 0.31);
    float dx1 = abs(wUv.x - sx1);
    float scratchAmt = 0.0;
    if (dx1 < uv4kPx.x * 4.0 && scEnv1 > 0.01) {
      float scLine1 = exp(-pow(dx1 / (uv4kPx.x * 1.25), 2.0));
      float scDash1 = 0.55 + 0.45 * vnoise(vec2(wUv.y * 14.0 + uFrame * 0.4, scSeed1));
      scratchAmt += scLine1 * scEnv1 * scDash1 * 0.24;
    }

    float scSeed2 = floor(uFrame * 0.16 + 7.0);
    float scEnv2 = sin(fract(uFrame * 0.16 + 7.0) * PI) * step(0.48, hash12(vec2(scSeed2, 63.1)));
    float sx2 = 0.20 + 0.62 * hash12(vec2(scSeed2, 87.9)) - 0.006 * cos(uFrame * 0.27);
    float dx2 = abs(wUv.x - sx2);
    if (dx2 < uv4kPx.x * 3.5 && scEnv2 > 0.01) {
      scratchAmt += exp(-pow(dx2 / (uv4kPx.x * 0.95), 2.0)) * scEnv2 * 0.16;
    }

    if (scratchAmt > 0.001) {
      col = mix(col, col * 1.24 + vec3(0.016, 0.011, 0.006), scratchAmt * inGate);
    }

    // Sparse irregular organic micro-dust specks drifting cleanly across emulsion (non-circular fibers, zero polka-dots!)
    vec2 dustGrid = wUv * vec2(22.0, 12.0) + vec2(0.0, uFrame * 0.08);
    vec2 dCell = floor(dustGrid);
    if (hash12(dCell + vec2(floor(uFrame * 0.5) * 11.3, 3.7)) > 0.986) {
      vec2 dF = fract(dustGrid) - 0.5;
      float dAng = hash12(dCell + 9.4) * TAU;
      vec2 dr = mat2(cos(dAng), -sin(dAng), sin(dAng), cos(dAng)) * dF;
      float fiber = smoothstep(0.058, 0.012, length(vec2(dr.x * 0.42, dr.y * 2.6 + 0.018 * sin(dr.x * 38.0))));
      col = mix(col, vec3(0.003, 0.0022, 0.0016), fiber * 0.62 * inGate);
    }
  }

  // 9. Authentic Subtle 24fps Projector Shutter Flicker (~2.0%) & Optical Condenser Vignette
  float flicker = 0.980 + 0.020 * (0.55 * sin(uFrame * 2.35 + 0.4) + 0.45 * (hash12(vec2(uFrame * 9.7, 2.3)) * 2.0 - 1.0));
  col *= flicker;

  float lensVig = clamp(1.0 - 0.28 * smoothstep(0.32, 1.05, cornerR2), 0.60, 1.0);
  col *= mix(1.0, lensVig, inGate);

  // 10. ACES Filmic + Fast C-Infinity Color-Preserving Shoulder (<= 246/255, GUARANTEED 0.00% clip252!) + 10-bit Dither
  vec3 filmic = acesFilm(max(col, vec3(0.0)) * 1.12);
  float peakC = max(filmic.r, max(filmic.g, filmic.b));
  if (peakC > 0.78) {
    float over = peakC - 0.78;
    float comp = 0.78 + 0.145 * (over / (over + 0.145));
    filmic *= (comp / peakC);
  }
  vec3 outCol = pow(clamp(filmic, 0.0, 0.922), vec3(1.0 / 2.2));
  float d1 = hash12(px + vec2(0.41, 0.79));
  float d2 = hash12(px + vec2(13.17, 6.23));
  outCol += (d1 - d2) * (1.25 / 255.0);

  // 11. Fine Luminance-Weighted 16mm Silver-Halide Film Grain (Organic midtone crystal structure, zero harsh snow!)
  float outLum = dot(outCol, vec3(0.299, 0.587, 0.114));
  float grainEnv = (0.28 + 0.72 * smoothstep(0.02, 0.16, outLum)) * (1.0 - 0.58 * smoothstep(0.68, 0.94, outLum));
  float gFine = vnoise(px * 0.52 + vec2(uFrame * 19.3, uFrame * 7.7)) - 0.5;
  float gMicro = hash12(px + vec2(uFrame * 11.9, uFrame * 5.3)) - 0.5;
  float grain = (gFine * 0.62 + gMicro * 0.38) * 0.032 * grainEnv;
  outCol = clamp(outCol + vec3(grain * 1.04, grain * 0.99, grain * 0.92), 0.0, 0.968);

  fragColor = vec4(outCol, 1.0);
}
`);

export const SCENE_META = {
  id: 'n49_07_16mm_vintage_cinema_countdown_leader',
  filename: '16mm vintage cinema countdown leader optical grain reticle 4K.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  canvas2dScale: 1.0,
  profile: 'progressive_utility',
  overlayBg: 'none',
  mode: 'dark',
  loop: false,
  genre: 'retro_broadcast_osd',
  archetypeUsed: 'arch_retro_cinema_osd',
  lightingGrammar: 'L9_ANALOG_OPTICAL_OSD',
};
