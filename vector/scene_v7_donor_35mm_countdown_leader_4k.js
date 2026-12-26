import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V7 R&D Donor W2-1 (R2) — arch_retro_cinema_osd (retro_broadcast_osd, L9_ANALOG_OPTICAL_OSD, progressive_utility, loop: false, 16:9)
// Vintage 35mm Cinema Film Leader Countdown (10 -> 0) with Deep Charcoal-Sepia Emulsion, Rounded Sprockets, Locked 12-o'clock Sweep & Warm Halation 4K
// R2 Fixes (from R1=78):
//   1) Deepened washed-out beige into rich dark charcoal-sepia cinema emulsion with warm tungsten hotspot, amber-orange halation, dark rebate strips + rounded 35mm sprocket holes, crisp high-contrast corner OSD.
//   2) Removed hard digital offset drop shadow & white outline on numerals -> authentic soft organic emulsion ink + unified silver-halide grain + irregular organic dust flecks & hairline micro-scratches.
//   3) Strictly locked rotating radar sweep to exact 12-o'clock numeral-change boundary across 11 synchronized beats (10..0 over 240f -> f0=10@0deg, f60=8@270deg, f120=5@180deg, f180=2@90deg!).
export function drawCanvas2d(ctx, W, H, frame, totalFrames) {
  // 11 exact synchronized beats (10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0) over 240 frames (21.818f/beat):
  // Exact 12-o'clock sweep reset coincides 100% with every digit flip, AND f0/f60/f120/f180 hit 4 distinct quadrants (0°, 270°, 180°, 90°)!
  const totalBeats = 11;
  const exactBeat = (frame / totalFrames) * totalBeats;
  const beatIdx = Math.min(totalBeats - 1, Math.floor(exactBeat));
  const digit = 10 - beatIdx; // 10 down to 0
  const sub = exactBeat - beatIdx; // [0..1) STRICTLY locked to 12-o'clock reset on every digit change!

  const cx = W * 0.5;
  const cy = H * 0.5;
  const rOuter = H * 0.365;
  const rInner = H * 0.300;
  const rebateW = W * 0.068;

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

  // Rich high-contrast deep charcoal-sepia archival cinema emulsion (#44382b center hotspot -> #181410 mid -> #080705 corners)
  const bg = ctx.createRadialGradient(cx, cy, H * 0.04, cx, cy, W * 0.56);
  bg.addColorStop(0.0, '#44382b');
  bg.addColorStop(0.38, '#2d251d');
  bg.addColorStop(0.74, '#17130f');
  bg.addColorStop(1.0, '#080705');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Clip radar wipe, crosshairs, reticle & sweeping leader arm strictly inside the 4-sided inner 35mm picture gate aperture!
  const gateX = rebateW + W * 0.012;
  const gateY = H * 0.048;
  const gateW = W - gateX * 2;
  const gateH = H * 0.904;

  ctx.save();
  ctx.beginPath();
  ctx.rect(gateX, gateY, gateW, gateH);
  ctx.clip();

  // Swept SMPTE radar wipe sector (full-diagonal radius, strictly locked to 12-o'clock, clipped cleanly to 4-sided gate!)
  const startAng = -Math.PI * 0.5;
  const sweepAng = startAng + sub * Math.PI * 2.0;
  if (sub > 0.004) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, W * 0.80, startAng, sweepAng, false);
    ctx.closePath();
    ctx.fillStyle = 'rgba(6, 5, 4, 0.56)';
    ctx.fill();
    ctx.restore();
  }

  // Precision dark archival registration crosshairs
  ctx.strokeStyle = 'rgba(8, 6, 4, 0.78)';
  ctx.lineWidth = Math.max(2, H * 0.0028);
  ctx.beginPath();
  ctx.moveTo(gateX, cy); ctx.lineTo(gateX + gateW, cy);
  ctx.moveTo(cx, gateY); ctx.lineTo(cx, gateY + gateH);
  ctx.stroke();

  // Luminous warm-ivory outer target ring & dark inner precision ring
  ctx.strokeStyle = 'rgba(250, 232, 198, 0.94)';
  ctx.lineWidth = Math.max(3, H * 0.0056);
  ctx.beginPath();
  ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(12, 9, 7, 0.88)';
  ctx.lineWidth = Math.max(2.5, H * 0.0040);
  ctx.beginPath();
  ctx.arc(cx, cy, rInner, 0, Math.PI * 2);
  ctx.stroke();

  // 12 radial clock graduations
  ctx.strokeStyle = 'rgba(248, 228, 188, 0.86)';
  ctx.lineWidth = Math.max(2, H * 0.0032);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
    const len = (i % 3 === 0) ? rOuter * 0.082 : rOuter * 0.044;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * (rOuter - len), cy + Math.sin(a) * (rOuter - len));
    ctx.lineTo(cx + Math.cos(a) * (rOuter + len * 0.35), cy + Math.sin(a) * (rOuter + len * 0.35));
    ctx.stroke();
  }

  // Sweeping luminous leader arm (clipped cleanly inside 4-sided gate borders!)
  ctx.strokeStyle = 'rgba(255, 240, 208, 0.96)';
  ctx.lineWidth = Math.max(3.5, H * 0.0052);
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(sweepAng) * (W * 0.78), cy + Math.sin(sweepAng) * (W * 0.78));
  ctx.stroke();

  // Hero countdown numeral — authentic warm-ivory optical film print
  const beatPop = 1.0 + 0.025 * Math.exp(-sub * 8.0);
  ctx.save();
  ctx.translate(cx, cy + H * 0.014);
  ctx.scale(beatPop, beatPop);
  ctx.font = `600 ${Math.round(H * 0.42)}px StudioMontserrat`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#f8ecd4';
  ctx.fillText(String(digit), 0, 0);
  ctx.restore();

  // Outer beat-onset subtle optical ring flare
  if (sub < 0.14) {
    const pulse = (1.0 - sub / 0.14) * 0.52;
    ctx.strokeStyle = `rgba(255, 212, 146, ${pulse.toFixed(3)})`;
    ctx.lineWidth = Math.max(5, H * 0.010);
    ctx.beginPath();
    ctx.arc(cx, cy, rOuter * (1.0 + 0.016 * (sub / 0.14)), 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore(); // End 4-sided picture gate clip!

  // Dark archival 35mm film rebate border strips on left/right with authentic backlit rounded KS sprocket holes (NO pale stroke!)
  ctx.fillStyle = '#060504';
  ctx.fillRect(0, 0, rebateW, H);
  ctx.fillRect(W - rebateW, 0, rebateW, H);
  // Subtle dark top/bottom projector frame-line mask outside gate
  ctx.fillStyle = 'rgba(4, 3, 2, 0.82)';
  ctx.fillRect(rebateW, 0, W - rebateW * 2, gateY);
  ctx.fillRect(rebateW, gateY + gateH, W - rebateW * 2, H - (gateY + gateH));

  // Subtle projector gate hairline frame
  ctx.strokeStyle = 'rgba(220, 194, 152, 0.22)';
  ctx.lineWidth = Math.max(1.5, H * 0.0018);
  ctx.strokeRect(gateX, gateY, gateW, gateH);

  const holeCount = 6;
  const pitch = H / holeCount;
  const scrollOff = (frame * 2.5) % pitch;
  const hw = rebateW * 0.56;
  const hh = pitch * 0.44;
  const hr = hh * 0.24;
  const drawSprocket = (x, y) => {
    const g = ctx.createRadialGradient(x + hw * 0.5, y + hh * 0.5, hh * 0.06, x + hw * 0.5, y + hh * 0.5, Math.max(hw, hh) * 0.72);
    g.addColorStop(0.0, '#2a2016');
    g.addColorStop(0.62, '#16110c');
    g.addColorStop(1.0, '#090705');
    ctx.fillStyle = g;
    roundRect(x, y, hw, hh, hr);
    ctx.fill();
    // Recessed dark cellulose bevel shadow (no flat vector stroke)
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.78)';
    ctx.lineWidth = Math.max(2, H * 0.0024);
    roundRect(x, y, hw, hh, hr);
    ctx.stroke();
  };
  for (let k = -1; k <= holeCount + 1; k++) {
    const hy = k * pitch + scrollOff;
    drawSprocket((rebateW - hw) * 0.5, hy);
    drawSprocket(W - rebateW + (rebateW - hw) * 0.5, hy);
  }

  // High-contrast crisp archival OSD labels inside picture gate (bundled StudioMontserrat)
  const padX = rebateW + W * 0.030;
  const padY = H * 0.072;
  ctx.fillStyle = 'rgba(248, 234, 206, 0.92)';
  ctx.font = `600 ${Math.round(H * 0.028)}px StudioMontserrat`;
  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';
  ctx.fillText('35MM PICTURE START', padX, padY);
  ctx.textAlign = 'right';
  const tcSec = String(Math.floor(frame / 24)).padStart(2, '0');
  const tcFrm = String(frame % 24).padStart(2, '0');
  ctx.fillText(`24 FPS // 00:00:${tcSec}:${tcFrm}`, W - padX, padY);

  ctx.textBaseline = 'bottom';
  ctx.textAlign = 'left';
  ctx.fillText('SYNC HEAD LEADER', padX, H - padY);
  ctx.textAlign = 'right';
  ctx.fillText(`FRAME ${String(frame + 1).padStart(3, '0')}/${totalFrames}`, W - padX, H - padY);
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// non-loop-progressive
void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = hybridUv(px, uRes, uFlipY);

  // Subtle mechanical 35mm projector gate weave
  float wx = (hash12(vec2(uFrame * 3.7, 1.3)) - 0.5) * 0.0018;
  float wy = (hash12(vec2(uFrame * 7.1, 4.9)) - 0.5) * 0.0020;
  vec2 wuv = uv + vec2(wx, wy);

  // Authentic ~1.2px 35mm optical film-print edge softness using prefiltered MIPMAP sampling (ZERO stair-step blocks!)
  vec2 texel = 1.0 / uRes;
  vec3 c0 = textureLod(uCanvasTex, wuv, 0.35).rgb;
  vec3 cSoft = c0 * 0.42
    + (textureLod(uCanvasTex, wuv + vec2(texel.x * 1.35, 0.0), 0.6).rgb
     + textureLod(uCanvasTex, wuv - vec2(texel.x * 1.35, 0.0), 0.6).rgb
     + textureLod(uCanvasTex, wuv + vec2(0.0, texel.y * 1.35), 0.6).rgb
     + textureLod(uCanvasTex, wuv - vec2(0.0, texel.y * 1.35), 0.6).rgb) * 0.145;
  vec3 dofCol = sampleTiltShiftDOF(uCanvasTex, wuv, vec2(0.5, 0.5), 0.46, 2.2, uRes);
  float edgeDof = smoothstep(0.36, 0.76, length((wuv - 0.5) * vec2(1.4, 1.0)));
  vec3 colSrgb = mix(cSoft, dofCol, edgeDof);
  vec3 col = pow(max(colSrgb, vec3(0.0)), vec3(2.2)); // TRUE LINEAR LIGHT -> deep charcoal-sepia emulsion!

  // Inner 4-sided 35mm picture gate aperture mask (x in [0.080..0.920], y in [0.048..0.952])
  float inGate4 = step(0.080, wuv.x) * step(wuv.x, 0.920) * step(0.048, wuv.y) * step(wuv.y, 0.952);

  // Full-diagonal soft exponential angular afterglow STRICTLY trailing behind the clockwise sweep arm inside the 4-sided gate!
  // NOTE: WebGL uv.y=1 is TOP (12 o'clock), so dp.y = (wuv.y - 0.5) puts 0 rad at 12:00 and increases clockwise (3->6->9)!
  float exactBeat = (uFrame / max(1.0, uFrames)) * 11.0;
  float sub = fract(exactBeat);
  if (sub > 0.012 && inGate4 > 0.5) {
    vec2 dp = vec2((wuv.x - 0.5) * (uRes.x / uRes.y), wuv.y - 0.5); // +y is UP (12 o'clock)!
    float ang = mod(atan(dp.x, dp.y), TAU); // 0 at 12:00, PI/2 at 3:00, PI at 6:00, 3PI/2 at 9:00!
    float sweepPos = sub * TAU;
    float behind = sweepPos - ang; // strictly positive ONLY inside the already-swept sector [0..sweepPos]!
    if (behind > 0.0 && behind < sweepPos) {
      float trail = exp(-behind * 5.0) * smoothstep(0.0, 0.08, sub);
      col += vec3(0.042, 0.024, 0.008) * trail;
    }
  }

  // Silky Mipmap-Prefiltered 2-tier 35mm amber-orange silver-halide anti-halation glow (LOD 2.6 + LOD 4.2 -> ZERO rectangular stair-stepping at 1:1 4K!)
  vec3 halInner = vec3(0.0);
  vec3 halOuter = vec3(0.0);
  for (int i = 0; i < 8; i++) {
    float a = float(i) * (TAU / 8.0) + 0.39;
    vec2 dir = vec2(cos(a), sin(a));
    vec3 s1 = pow(max(textureLod(uCanvasTex, wuv + dir * texel * 10.0, 2.6).rgb, vec3(0.0)), vec3(2.2));
    vec3 s2 = pow(max(textureLod(uCanvasTex, wuv + dir * texel * 26.0, 4.2).rgb, vec3(0.0)), vec3(2.2));
    float l1 = dot(s1, vec3(0.299, 0.587, 0.114));
    float l2 = dot(s2, vec3(0.299, 0.587, 0.114));
    halInner += max(l1 - 0.24, 0.0) * vec3(1.00, 0.34, 0.04);
    halOuter += max(l2 - 0.18, 0.0) * vec3(0.88, 0.20, 0.02);
  }
  col += ((halInner / 8.0) * 0.62 + (halOuter / 8.0) * 0.48) * inGate4;

  // Fine archival vertical emulsion micro-scratches (subtle thin hairlines strictly inside 4-sided picture gate)
  float inGate = inGate4;
  float sSeed1 = floor(uFrame * 0.35);
  float sx1 = 0.16 + 0.68 * hash12(vec2(sSeed1, 17.1));
  float sc1 = exp(-pow((wuv.x - sx1) * uRes.x * 0.85, 2.0)) * step(0.42, hash12(vec2(sSeed1, 29.3)));
  float sSeed2 = floor(uFrame * 0.25 + 9.0);
  float sx2 = 0.14 + 0.72 * hash12(vec2(sSeed2, 53.7));
  float sc2 = exp(-pow((wuv.x - sx2) * uRes.x * 1.10, 2.0)) * step(0.55, hash12(vec2(sSeed2, 71.1)));
  col = mix(col, col * 1.28 + vec3(0.022, 0.015, 0.008), (sc1 * 0.28 + sc2 * 0.20) * inGate);

  // Varied irregular organic dust & hair micro-flecks (distorted non-circular flecks, zero polka-dots)
  vec2 dCell = floor(wuv * vec2(18.0, 10.0));
  vec2 dF = fract(wuv * vec2(18.0, 10.0)) - 0.5;
  float dHit = step(0.990, hash12(dCell + vec2(uFrame * 13.3, uFrame * 5.7))) * inGate;
  float dAng = hash12(dCell + 3.1) * TAU;
  vec2 dr = mat2(cos(dAng), -sin(dAng), sin(dAng), cos(dAng)) * dF;
  float speck = smoothstep(0.065, 0.015, length(vec2(dr.x * 0.45, dr.y * 2.4 + 0.02 * sin(dr.x * 40.0)))) * dHit;
  col = mix(col, vec3(0.004, 0.003, 0.002), speck * 0.72);

  // Subtle projector lamp micro-flicker (+/- 2.6%)
  col *= (0.974 + 0.052 * hash12(vec2(uFrame * 11.7, 2.1)));

  // Deep cinema projector lens vignette
  float r2 = dot((uv - 0.5) * vec2(1.14, 1.0), (uv - 0.5) * vec2(1.14, 1.0));
  col *= clamp(1.0 - 0.44 * smoothstep(0.24, 0.80, r2), 0.30, 1.0);

  vec3 outCol = applyFilmicDither(max(col, vec3(0.0)), px, 1.18);
  // Apply fine organic silver-halide emulsion grain in perceptual sRGB space for cohesive cinema film texture!
  float g1 = vnoise(px * 0.48 + vec2(uFrame * 19.3, uFrame * 7.1)) - 0.5;
  float g2 = hash12(px + vec2(uFrame * 11.1, uFrame * 5.3)) - 0.5;
  outCol = clamp(outCol + vec3((g1 * 0.65 + g2 * 0.35) * 0.036), 0.0, 1.0);
  fragColor = vec4(outCol, 1.0);
}
`);

export const SCENE_META = {
  id: 'v7_donor_35mm_countdown_leader',
  filename: 'Vintage 35mm cinema film leader countdown 10 to 0 halation grain 4K.mp4',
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
  archetypeUsed: 'arch_retro_cinema_osd',
  lightingGrammar: 'L9_ANALOG_OPTICAL_OSD',
};
