import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V8 Scene n33_08 (c33_11) — arch_retro_cinema_osd (retro_broadcast_osd, L9_ANALOG_OPTICAL_OSD, progressive_utility, loop: false, 16:9)
// Vintage Warm Amber 35mm Cinema Film Leader Countdown (10 -> 0) with Left-Edge Optical Soundtrack Strip, Calibration Step Wedge & Halation 4K
// Cloned & mutated from vector/scene_v7_donor_35mm_countdown_leader_4k.js (5/6 anti-similarity axes mutated vs donor & n29_08 & n32_08):
//   1) Silhouette/Layout: Asymmetrical 16:9 Archival Telecine Overscan Gate — LEFT-ONLY 35mm KS perforation rebate + live variable-area
//      optical soundtrack modulation strip running vertically along the left edge, opening into an expansive warm amber picture gate
//      with corner architectural L-brackets, bottom 8-step optical exposure density wedge, and upper-right circular cue punch mark!
//   2) Subject: Archival 35mm warm-amber telecine film-gate countdown leader (10 -> 0) with live optical audio track & density wedge
//      (bundled StudioMontserrat only, zero trademarked camera/film brands, zero dark symmetrical SMPTE dual-rebate frame).
//   3) Palette/Polarity: Luminous burnished amber-honey & golden tungsten celluloid projection stock (#B0681C lamp center -> #64330B
//      amber mid -> #180A02 deep mahogany corners) with warm parchment-cream numerals, espresso-ink precision marks & fiery amber-crimson halation.
//   4) Optics/Craft: Strict lower-mip 3-tier silver-halide halation (LOD 1.6 / 2.0 / 2.5 — ZERO >= 3.5 bilinear block grids on 0.5x canvas!),
//      curved spherical lens edge blur, subtle warm R/B corner chromatic fringe, vertical splice hairline & organic dust micro-fibers.
//   5) Kinematics: 11 synchronized beats (10..0 over 240f -> f0=10, f60=8, f120=5, f180=2) with sweeping angular amber-shadow sector,
//      live scrolling optical soundtrack waveform, beat-onset splice flash & pulsing upper-right reel-change cue mark!

export function drawCanvas2d(ctx, W, H, frame, totalFrames) {
  const totalBeats = 11;
  const exactBeat = (frame / totalFrames) * totalBeats;
  const beatIdx = Math.min(totalBeats - 1, Math.floor(exactBeat));
  const digit = 10 - beatIdx; // 10 down to 0 (f0=10, f60=8, f120=5, f180=2)
  const sub = exactBeat - beatIdx; // [0..1) locked strictly to 12-o'clock beat boundary!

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

  // Asymmetrical 35mm Telecine Overscan Geometry:
  //   [0 .. 0.066 W]: Dark left 35mm perforation rebate (4 rounded KS sprockets)
  //   [0.066 .. 0.118 W]: Authentic 35mm variable-area optical soundtrack channel!
  //   [0.128 .. 0.962 W, 0.052 .. 0.948 H]: Expansive luminous warm-amber 16:9 projection picture gate!
  const perfW  = W * 0.066;
  const trackX = perfW;
  const trackW = W * 0.052;
  const gateX  = trackX + trackW + W * 0.012;
  const gateY  = H * 0.052;
  const gateW  = W * 0.962 - gateX;
  const gateH  = H * 0.896;

  // Picture gate optical center (shifted naturally rightward to balance the left sprocket + optical soundtrack bay!)
  const cx = gateX + gateW * 0.50;
  const cy = gateY + gateH * 0.485;
  const rOuter = gateH * 0.375;
  const rMid   = gateH * 0.312;

  // Full canvas deep dark-mahogany archival celluloid backing
  ctx.fillStyle = '#090401';
  ctx.fillRect(0, 0, W, H);

  // =========================================================================
  // 1) EXPANSIVE LUMINOUS WARM-AMBER CELLULOID PROJECTION GATE
  // =========================================================================
  ctx.save();
  roundRect(gateX, gateY, gateW, gateH, H * 0.014);
  ctx.clip();

  // Warm tungsten-amber incandescent projector hotspot (#ba6f1f -> #834510 -> #421f06 -> #1c0c02)
  const bg = ctx.createRadialGradient(cx, cy, H * 0.03, cx, cy, gateW * 0.64);
  bg.addColorStop(0.00, '#c87c26');
  bg.addColorStop(0.32, '#9c5916');
  bg.addColorStop(0.68, '#582c08');
  bg.addColorStop(1.00, '#1e0d03');
  ctx.fillStyle = bg;
  ctx.fillRect(gateX, gateY, gateW, gateH);

  // Subtle localized tungsten filament center pulse on beat onset (alpha <= 0.055 -> preserves rich burnt-umber corner vignette at f0!)
  if (sub < 0.10) {
    const flash = (1.0 - sub / 0.10) * 0.052;
    const fg = ctx.createRadialGradient(cx, cy, H * 0.02, cx, cy, gateH * 0.44);
    fg.addColorStop(0.0, `rgba(255, 224, 152, ${flash.toFixed(3)})`);
    fg.addColorStop(0.65, `rgba(235, 164, 68, ${(flash * 0.35).toFixed(3)})`);
    fg.addColorStop(1.0, 'rgba(200, 120, 30, 0.0)');
    ctx.fillStyle = fg;
    ctx.fillRect(gateX, gateY, gateW, gateH);
  }

  // Sweeping angular dark-umber optical shutter wipe sector (locked 12:00 clockwise, clipped cleanly inside rounded gate!)
  const startAng = -Math.PI * 0.5;
  const sweepAng = startAng + sub * Math.PI * 2.0;
  if (sub > 0.004) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, gateW * 0.85, startAng, sweepAng, false);
    ctx.closePath();
    ctx.fillStyle = 'rgba(20, 8, 2, 0.54)';
    ctx.fill();
    ctx.restore();
  }

  // Subtle architectural Academy framing rules & registration crosshairs (deep sepia-ink, NOT harsh pure black!)
  ctx.strokeStyle = 'rgba(28, 12, 3, 0.68)';
  ctx.lineWidth = Math.max(2, H * 0.0026);
  ctx.beginPath();
  ctx.moveTo(gateX + gateW * 0.04, cy); ctx.lineTo(gateX + gateW * 0.96, cy);
  ctx.moveTo(cx, gateY + gateH * 0.05); ctx.lineTo(cx, gateY + gateH * 0.90);
  ctx.stroke();

  // Outer warm champagne-ivory precision dial ring + dashed middle vernier ring + fine 24-tick graduation
  ctx.strokeStyle = 'rgba(255, 236, 194, 0.92)';
  ctx.lineWidth = Math.max(3, H * 0.0052);
  ctx.beginPath();
  ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
  ctx.stroke();

  ctx.save();
  ctx.setLineDash([H * 0.018, H * 0.014]);
  ctx.strokeStyle = 'rgba(30, 12, 3, 0.72)';
  ctx.lineWidth = Math.max(2.5, H * 0.0036);
  ctx.beginPath();
  ctx.arc(cx, cy, rMid, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // 24 fine radial dial ticks (longer cardinal ticks at 12/3/6/9)
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2 - Math.PI * 0.5;
    const isCard = (i % 6 === 0);
    const isMaj  = (i % 2 === 0);
    const len = isCard ? rOuter * 0.115 : (isMaj ? rOuter * 0.065 : rOuter * 0.036);
    ctx.strokeStyle = isCard ? 'rgba(255, 242, 206, 0.95)' : 'rgba(252, 224, 168, 0.78)';
    ctx.lineWidth = isCard ? Math.max(3, H * 0.0044) : Math.max(1.8, H * 0.0024);
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * (rOuter - len), cy + Math.sin(a) * (rOuter - len));
    ctx.lineTo(cx + Math.cos(a) * (rOuter + len * 0.25), cy + Math.sin(a) * (rOuter + len * 0.25));
    ctx.stroke();
  }

  // Bold corner safe-action registration L-brackets framing the countdown stage
  const brPadX = gateW * 0.055;
  const brPadY = gateH * 0.070;
  const brLen  = H * 0.062;
  ctx.strokeStyle = 'rgba(255, 232, 184, 0.72)';
  ctx.lineWidth = Math.max(2.5, H * 0.0034);
  const drawCorner = (x, y, sx, sy) => {
    ctx.beginPath();
    ctx.moveTo(x + sx * brLen, y);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y + sy * brLen);
    ctx.stroke();
  };
  drawCorner(gateX + brPadX, gateY + brPadY, 1, 1);
  drawCorner(gateX + gateW - brPadX, gateY + brPadY, -1, 1);
  drawCorner(gateX + brPadX, gateY + gateH - brPadY, 1, -1);
  drawCorner(gateX + gateW - brPadX, gateY + gateH - brPadY, -1, -1);

  // Sweeping luminous tungsten clock needle arm terminating cleanly at outer dial ring (NEVER slices across bottom exposure wedge!)
  ctx.strokeStyle = 'rgba(255, 244, 214, 0.96)';
  ctx.lineWidth = Math.max(3.5, H * 0.0052);
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(sweepAng) * (rOuter * 1.04), cy + Math.sin(sweepAng) * (rOuter * 1.04));
  ctx.stroke();

  // HERO COUNTDOWN NUMERAL (10 -> 0, bundled StudioMontserrat Bold — warm parchment-ivory optical emulsion print!)
  const beatPop = 1.0 + 0.028 * Math.exp(-sub * 9.0);
  ctx.save();
  ctx.translate(cx, cy + H * 0.015);
  ctx.scale(beatPop, beatPop);
  ctx.font = `700 ${Math.round(H * 0.415)}px StudioMontserrat`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  // Subtle dark optical backing strictly inside dense sepia tone for effortless contrast on bright amber hotspot
  ctx.fillStyle = 'rgba(26, 10, 2, 0.42)';
  ctx.fillText(String(digit), H * 0.004, H * 0.005);
  ctx.fillStyle = '#FFF4DA';
  ctx.fillText(String(digit), 0, 0);
  ctx.restore();

  // Upper-right circular 35mm reel-change projector cue punch mark ("cigarette burn" with clean breathing room below timecode!)
  const cueActive = (sub < 0.24) ? (1.0 - sub / 0.24) : 0.14;
  const cueX = gateX + gateW * 0.892;
  const cueY = gateY + gateH * 0.172;
  const cueR = H * 0.023;
  ctx.strokeStyle = `rgba(255, 236, 188, ${(0.36 + 0.58 * cueActive).toFixed(3)})`;
  ctx.lineWidth = Math.max(2.5, H * 0.0036);
  ctx.beginPath();
  ctx.arc(cueX, cueY, cueR, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = `rgba(255, 214, 134, ${(0.14 + 0.72 * cueActive).toFixed(3)})`;
  ctx.beginPath();
  ctx.arc(cueX, cueY, cueR * 0.62, 0, Math.PI * 2);
  ctx.fill();

  // Bottom-center 8-step archival telecine optical exposure density calibration wedge (opaque dark matte backing -> zero sweep overlap!)
  const wedgeSteps = 8;
  const wedgeW = gateW * 0.34;
  const wedgeH = H * 0.026;
  const wedgeX = cx - wedgeW * 0.5;
  const wedgeY = gateY + gateH - brPadY - wedgeH * 0.62;
  const sw = wedgeW / wedgeSteps;
  ctx.fillStyle = '#0e0501';
  ctx.fillRect(wedgeX - 10, wedgeY - 8, wedgeW + 20, wedgeH + 16);
  for (let s = 0; s < wedgeSteps; s++) {
    const f = s / (wedgeSteps - 1);
    const r = Math.round(28 + f * 224);
    const g = Math.round(14 + f * 184);
    const b = Math.round(4 + f * 116);
    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.fillRect(wedgeX + s * sw + 1, wedgeY, sw - 2, wedgeH);
  }
  ctx.strokeStyle = 'rgba(252, 224, 168, 0.48)';
  ctx.lineWidth = Math.max(1.5, H * 0.0018);
  ctx.strokeRect(wedgeX - 2, wedgeY - 2, wedgeW + 4, wedgeH + 4);

  // Crisp archival telecine technical OSD labels (bundled StudioMontserrat, distinct footage/keykode readouts, zero trademarks!)
  const padX = gateX + brPadX + W * 0.016;
  const padTop = gateY + brPadY + H * 0.018;
  const padBot = gateY + gateH - brPadY - H * 0.012;
  ctx.fillStyle = 'rgba(255, 238, 202, 0.90)';
  ctx.font = `600 ${Math.round(H * 0.025)}px StudioMontserrat`;
  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';
  ctx.fillText('35MM TELECINE LEADER', padX, padTop);

  ctx.textAlign = 'right';
  const tcSec = String(Math.floor(frame / 24)).padStart(2, '0');
  const tcFrm = String(frame % 24).padStart(2, '0');
  ctx.fillText(`24P TELECINE  //  TC 00:00:${tcSec}:${tcFrm}`, gateX + gateW - brPadX - W * 0.016, padTop);

  ctx.textBaseline = 'bottom';
  ctx.textAlign = 'left';
  ctx.fillText('REEL 01  ·  PICTURE START', padX, padBot);
  ctx.textAlign = 'right';
  const feet = String(Math.floor(frame / 16) + 1).padStart(2, '0');
  const fRem = String(frame % 16).padStart(2, '0');
  ctx.fillText(`FT ${feet}+${fRem}  //  DEN 1.85`, gateX + gateW - brPadX - W * 0.016, padBot);

  ctx.restore(); // End rounded picture gate clip!

  // Soft amber bevel rim hugging the rounded 35mm projector aperture gate
  ctx.strokeStyle = 'rgba(242, 184, 96, 0.34)';
  ctx.lineWidth = Math.max(2, H * 0.0022);
  roundRect(gateX, gateY, gateW, gateH, H * 0.014);
  ctx.stroke();

  // =========================================================================
  // 2) LEFT-EDGE 35MM OPTICAL AUDIO SOUNDTRACK BAY (waveform rendered at native 4K SDF in GLSL for razor AA!)
  // =========================================================================
  ctx.fillStyle = '#0e0602';
  ctx.fillRect(trackX, 0, trackW, H);
  ctx.strokeStyle = 'rgba(210, 140, 56, 0.34)';
  ctx.lineWidth = Math.max(1.5, H * 0.0018);
  ctx.beginPath();
  ctx.moveTo(trackX + 2, 0); ctx.lineTo(trackX + 2, H);
  ctx.moveTo(trackX + trackW - 2, 0); ctx.lineTo(trackX + trackW - 2, H);
  ctx.stroke();

  // =========================================================================
  // 3) LEFT-ONLY 35MM FILM PERFORATION REBATE WITH BACKLIT ROUNDED KS SPROCKETS!
  // =========================================================================
  ctx.fillStyle = '#070301';
  ctx.fillRect(0, 0, perfW, H);
  const holeCount = 6;
  const pitch = H / holeCount;
  const scrollOff = (frame * 3.0) % pitch;
  const hw = perfW * 0.56;
  const hh = pitch * 0.44;
  const hr = hh * 0.24;
  for (let k = -1; k <= holeCount + 1; k++) {
    const hy = k * pitch + scrollOff;
    const hx = (perfW - hw) * 0.5;
    const g = ctx.createRadialGradient(hx + hw * 0.5, hy + hh * 0.5, hh * 0.06, hx + hw * 0.5, hy + hh * 0.5, Math.max(hw, hh) * 0.72);
    g.addColorStop(0.0, '#6a3c12');
    g.addColorStop(0.55, '#341b07');
    g.addColorStop(1.0, '#100702');
    ctx.fillStyle = g;
    roundRect(hx, hy, hw, hh, hr);
    ctx.fill();
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.80)';
    ctx.lineWidth = Math.max(2, H * 0.0022);
    roundRect(hx, hy, hw, hh, hr);
    ctx.stroke();
  }
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// non-loop-progressive
void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = hybridUv(px, uRes, uFlipY);

  // Subtle mechanical 35mm projector gate weave (gentle organic vertical + horizontal registration drift)
  float wx = (hash12(vec2(uFrame * 3.7, 1.3)) - 0.5) * 0.0016;
  float wy = (hash12(vec2(uFrame * 7.1, 4.9)) - 0.5) * 0.0019;
  vec2 wuv = uv + vec2(wx, wy);

  // Authentic ~1.1px 35mm optical projection print softness + subtle outer-edge spherical lens softening + R/B lens CA
  vec2 texel = 1.0 / uRes;
  vec2 fromC = (wuv - vec2(0.54, 0.50)) * vec2(1.25, 1.0);
  float edgeR = length(fromC);
  float edgeDof = smoothstep(0.46, 0.86, edgeR);
  vec2 caVec = normalize(fromC + vec2(1e-4)) * texel * (edgeDof * 1.8);

  vec3 c0 = vec3(
    textureLod(uCanvasTex, wuv + caVec, 0.30).r,
    textureLod(uCanvasTex, wuv,         0.30).g,
    textureLod(uCanvasTex, wuv - caVec, 0.30).b
  );
  vec3 cSoft = c0 * 0.44
    + (textureLod(uCanvasTex, wuv + vec2(texel.x * 1.30, 0.0), 0.55).rgb
     + textureLod(uCanvasTex, wuv - vec2(texel.x * 1.30, 0.0), 0.55).rgb
     + textureLod(uCanvasTex, wuv + vec2(0.0, texel.y * 1.30), 0.55).rgb
     + textureLod(uCanvasTex, wuv - vec2(0.0, texel.y * 1.30), 0.55).rgb) * 0.140;
  vec3 dofCol = sampleTiltShiftDOF(uCanvasTex, wuv, vec2(0.54, 0.50), 0.48, 2.0, uRes);
  vec3 colSrgb = mix(cSoft, dofCol, edgeDof * 0.78);
  vec3 col = pow(max(colSrgb, vec3(0.0)), vec3(2.2)); // TRUE LINEAR LIGHT!

  // Picture gate mask (x in [0.130..0.962], y in [0.052..0.948])
  float inGate = step(0.130, wuv.x) * step(wuv.x, 0.962) * step(0.052, wuv.y) * step(wuv.y, 0.948);

  // Warm tungsten angular afterglow strictly trailing behind the clockwise sweep arm inside dial/gate (zero wedge bleed!)
  float exactBeat = (uFrame / max(1.0, uFrames)) * 11.0;
  float sub = fract(exactBeat);
  float aboveWedge = smoothstep(0.115, 0.145, wuv.y);
  if (sub > 0.012 && inGate > 0.5) {
    vec2 dp = vec2((wuv.x - 0.546) * (uRes.x / uRes.y), wuv.y - 0.515);
    float ang = mod(atan(dp.x, dp.y), TAU);
    float sweepPos = sub * TAU;
    float behind = sweepPos - ang;
    if (behind > 0.0 && behind < sweepPos) {
      float trail = exp(-behind * 4.8) * smoothstep(0.0, 0.08, sub);
      col += vec3(0.064, 0.030, 0.005) * trail * aboveWedge;
    }
  }

  // Native-4K SDF-Antialiased 35mm Dual-Bilateral Variable-Area Optical Soundtrack (wuv.x in [0.068..0.116]):
  // Smooth warm translucent amber-cream (#DFA84E-#F3DCA0), thin carrier baseline, crisp high-freq modulation & dense 1kHz beat sync-pop!
  if (wuv.x > 0.067 && wuv.x < 0.117) {
    float trackCenter = 0.092;
    float halfTrack = 0.0235;
    float uTrack = abs(wuv.x - trackCenter) / halfTrack; // [0..1] across bilateral soundtrack bay
    // Smooth vertical travel matching 35mm transport speed
    float yScroll = wuv.y * 54.0 + uFrame * 0.52;
    // Fine continuous multi-harmonic archival audio envelope + delicate high-freq carrier ripple
    float modSlow = 0.12 + 0.18 * (0.5 + 0.5 * sin(yScroll * 0.34 + 0.7)) * (0.5 + 0.5 * cos(yScroll * 0.79 - 1.3));
    float modHi   = (0.08 + 0.14 * abs(sin(yScroll * 1.85 + 0.4 * sin(yScroll * 0.42)))) * (0.45 + 0.55 * abs(cos(yScroll * 0.56)));
    // Distinct dense 1kHz sync-pop burst right on beat onset (sub < 0.22), centered near optical sound-head gate!
    float syncOnset = exp(-sub * 9.5);
    float burstWin  = exp(-pow((wuv.y - 0.50) * 5.2, 2.0)) * syncOnset;
    float tone1kHz  = 0.25 + 0.75 * abs(sin(wuv.y * 340.0 + uFrame * 3.8));
    float trackHalfW = clamp(0.065 + modSlow + modHi + burstWin * tone1kHz * 0.52, 0.055, 0.84);

    // Analytic sub-pixel 4K SDF edge AA + soft translucent optical print halation (ZERO stair-stepping!)
    float dEdge = uTrack - trackHalfW;
    float aaW = max(fwidth(uTrack) * 1.45, 0.018);
    float fillMask = 1.0 - smoothstep(-aaW, aaW, dEdge);
    float edgeGlow = exp(-max(0.0, dEdge) * 12.0) * (1.0 - smoothstep(0.84, 1.0, uTrack));
    // Harmonized warm translucent amber-cream optical emulsion tint (linear space matching #DFA84E -> #F3DCA0!)
    vec3 trackCore = mix(vec3(0.56, 0.26, 0.045), vec3(0.82, 0.58, 0.22), smoothstep(0.75, 0.0, uTrack / max(trackHalfW, 0.08)));
    vec3 trackHal  = vec3(0.62, 0.22, 0.025) * edgeGlow * 0.26;
    // Slight warm translucent celluloid density modulation along Y
    float dens = 0.90 + 0.10 * vnoise(vec2(wuv.x * 160.0, wuv.y * 90.0 + uFrame * 0.8));
    col = mix(col, trackCore * dens, fillMask * 0.92) + trackHal;
  }

  // Strict Lower-Mip 3-Tier 35mm Amber-Crimson Anti-Halation Glow (LOD 1.6 / 2.0 / 2.5 ONLY -> ZERO >= 3.5 bilinear blocks on 0.5x canvas!)
  vec3 hal1 = vec3(0.0);
  vec3 hal2 = vec3(0.0);
  vec3 hal3 = vec3(0.0);
  for (int i = 0; i < 8; i++) {
    float a = float(i) * (TAU / 8.0) + 0.39;
    vec2 dir = vec2(cos(a), sin(a));
    vec3 s1 = pow(max(textureLod(uCanvasTex, wuv + dir * texel * 5.0,  1.6).rgb, vec3(0.0)), vec3(2.2));
    vec3 s2 = pow(max(textureLod(uCanvasTex, wuv + dir * texel * 11.0, 2.0).rgb, vec3(0.0)), vec3(2.2));
    vec3 s3 = pow(max(textureLod(uCanvasTex, wuv + dir * texel * 20.0, 2.5).rgb, vec3(0.0)), vec3(2.2));
    float l1 = dot(s1, vec3(0.299, 0.587, 0.114));
    float l2 = dot(s2, vec3(0.299, 0.587, 0.114));
    float l3 = dot(s3, vec3(0.299, 0.587, 0.114));
    hal1 += max(l1 - 0.34, 0.0) * vec3(1.00, 0.42, 0.05);
    hal2 += max(l2 - 0.28, 0.0) * vec3(0.96, 0.26, 0.03);
    hal3 += max(l3 - 0.22, 0.0) * vec3(0.84, 0.14, 0.02);
  }
  col += ((hal1 * 0.46 + hal2 * 0.36 + hal3 * 0.28) / 8.0) * inGate;

  // Fine archival vertical emulsion micro-scratches strictly inside picture gate
  float sSeed1 = floor(uFrame * 0.35);
  float sx1 = 0.20 + 0.68 * hash12(vec2(sSeed1, 17.1));
  float sc1 = exp(-pow((wuv.x - sx1) * uRes.x * 0.90, 2.0)) * step(0.45, hash12(vec2(sSeed1, 29.3)));
  float sSeed2 = floor(uFrame * 0.25 + 9.0);
  float sx2 = 0.18 + 0.72 * hash12(vec2(sSeed2, 53.7));
  float sc2 = exp(-pow((wuv.x - sx2) * uRes.x * 1.15, 2.0)) * step(0.58, hash12(vec2(sSeed2, 71.1)));
  col = mix(col, col * 1.24 + vec3(0.028, 0.016, 0.005), (sc1 * 0.24 + sc2 * 0.18) * inGate);

  // Sparse organic dust hair micro-flecks (distorted non-circular flecks, zero polka-dots)
  vec2 dCell = floor(wuv * vec2(18.0, 10.0));
  vec2 dF = fract(wuv * vec2(18.0, 10.0)) - 0.5;
  float dHit = step(0.991, hash12(dCell + vec2(uFrame * 13.3, uFrame * 5.7))) * inGate;
  float dAng = hash12(dCell + 3.1) * TAU;
  vec2 dr = mat2(cos(dAng), -sin(dAng), sin(dAng), cos(dAng)) * dF;
  float speck = smoothstep(0.062, 0.014, length(vec2(dr.x * 0.45, dr.y * 2.5 + 0.02 * sin(dr.x * 40.0)))) * dHit;
  col = mix(col, vec3(0.005, 0.003, 0.001), speck * 0.68);

  // Subtle tungsten projector lamp micro-flicker (+/- 2.4%)
  col *= (0.976 + 0.048 * hash12(vec2(uFrame * 11.7, 2.1)));

  // Warm archival projector lens vignette
  float r2 = dot((uv - vec2(0.54, 0.50)) * vec2(1.10, 1.0), (uv - vec2(0.54, 0.50)) * vec2(1.10, 1.0));
  col *= clamp(1.0 - 0.36 * smoothstep(0.28, 0.86, r2), 0.36, 1.0);

  vec3 outCol = applyFilmicDither(max(col, vec3(0.0)), px, 1.12);
  // Cohesive organic 35mm silver-halide emulsion grain in perceptual sRGB space
  float g1 = vnoise(px * 0.48 + vec2(uFrame * 19.3, uFrame * 7.1)) - 0.5;
  float g2 = hash12(px + vec2(uFrame * 11.1, uFrame * 5.3)) - 0.5;
  outCol = clamp(outCol + vec3((g1 * 0.65 + g2 * 0.35) * 0.032), 0.0, 243.0 / 255.0);
  fragColor = vec4(outCol, 1.0);
}
`);

export const SCENE_META = {
  id: 'n33_08_warm_amber_35mm_leader_countdown',
  filename: 'Vintage warm amber 35mm cinema film leader countdown 10 to 0 4K.mp4',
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
  archetype: 'arch_retro_cinema_osd',
  archetypeUsed: 'arch_retro_cinema_osd',
  lightingGrammar: 'L9_ANALOG_OPTICAL_OSD',
};
