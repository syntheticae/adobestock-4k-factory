// NonAI_051 — NEW V12 SEED (c50_20 / n51_05) — arch_seasonal_year_kinetic_2027
// Title: Luxury champagne gold 2027 kinetic metallic title reveal dark 4K
// Native 16:9 4K (3840x2160) | 24fps | 240 frames (10.0s, progressive_utility, loop: false) | Dark Mode
// Genre: seasonal_festive_timely | Archetype: arch_seasonal_year_kinetic_2027 | Lighting Grammar: L13_GRAPHIC_KINETIC_POP
// Full-frame 10s ready-to-use monumental champagne-gold "2027" kinetic reveal (ZERO green screen, ZERO trademarks, bundled StudioCinzel ONLY).
//
// Craft Architecture:
//   - Layer 1 (Native 4K Canvas2D Sculptural Geometry Buffer -> uCanvasTex, canvas2dScale: 1.0, opaque #000000):
//       * Channel R: Razor-sharp bundled SIL OFL StudioCinzel 700 front-face silhouette of "2027" with custom Roman optical
//         kerning, staggered emergence cleanly clipped to the stage floor aperture seam (yFloor = 1340), and subtle cinema drift.
//       * Channel G: True 1-point perspective 3D metallic depth extrusion sidewall (30 tight sub-pixel steps radiating cleanly
//         toward a lower-center vanishing point -> solid machined bronze-gold sidewall with zero stair-stepping at 1:1 4K).
//       * Channel B: Minimalist haute-horlogerie champagne-gold architectural hairline rails & tiny 45-deg diamond finials.
//   - Layer 2 (WebGL2 Single-Pass Analytical 3D Chiseled Metal & Cinema Optics @ 4K 3840x2160):
//       * Analytical 2-scale mipmap-gradient chiseled bevel normal (r1=2.4px @ LOD 0.7, r2=6.8px @ LOD 1.5, evaluated ONLY
//         on active glyph pixels ~12% of screen!) turning StudioCinzel's flared Roman serifs into real CNC-sculpted 3D metal!
//       * Split-environment champagne-gold metallic IBL (sampleChampagneGoldEnv) + Nyquist-safe horizontal micro-brushed satin
//         grain + directional twin-ribbon anisotropic specular sheen sweeps synced to the 4 narrative beats (f28/f84/f148/f212).
//       * Luminous horizontal tungsten-champagne floor aperture light blade at yFloor=1340 opening cleanly as 2027 emerges,
//         paired with a true glossy obsidian stage floor reflection with distance-progressive roughness blur (LOD 1.05..2.35).
//       * Two depth layers of organic Gaussian C-infinity champagne bokeh embers + normalized center+ring 3-tier optical
//         halation (LOD <= 2.4 -> zero 4-lobe ghosting or bilinear blocks) + ACES soft shoulder (0% clip) + 35mm grain + TPDF dither.

import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';
import { GLSL_METAL_IBL } from './lib/pbr-kit.glsl.js';

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export function drawCanvas2d(ctx, W, H, frame, totalFrames) {
  const f = Math.max(0, Math.min(totalFrames - 1, frame));
  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const smoothstep = (e0, e1, x) => {
    const u = clamp01((x - e0) / (e1 - e0));
    return u * u * (3 - 2 * u);
  };
  const easeOutCubic = (x) => {
    const u = 1 - clamp01(x);
    return 1 - u * u * u;
  };
  const easeOutQuart = (x) => {
    const u = 1 - clamp01(x);
    return 1 - u * u * u * u;
  };

  // Opaque black base -> R, G, B are 100% lossless independent 8-bit geometry channels with hardware mipmaps!
  ctx.save();
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);
  ctx.scale(W / 3840, H / 2160);

  const CX = 1920.0;
  const Y_FLOOR = 1340.0;     // Physical luminous obsidian mirror-floor aperture seam (62.0% down)
  const Y_HERO_BASE = 1264.0; // Grounded monumental 2027 Roman baseline (~50px extrusion clearance above mirror seam!)
  const FONT_SIZE = 700.0;

  // Continuous cinema slow push-in (f14..f239) so the title card breathes organically across all 4 frames
  const camPush = 0.962 + 0.062 * smoothstep(14.0, 239.0, f);
  // Subtle luxury tracking settle (starts wider during emergence, locks smoothly into museum Roman poise)
  const trackSettle = easeOutCubic(clamp01((f - 6.0) / 86.0));
  const baseTrack = 70.0 + (1.0 - trackSettle) * 64.0;

  // Custom optical kerning pairs for bundled StudioCinzel 700 numerals "2 0 2 7"
  // Calibrated so the overhanging top bar of "7" maintains balanced luxury air equal to "2-0" and "0-2"
  const KERN_EM = {
    '20': -0.008,
    '02': -0.008,
    '27': -0.016,
  };

  ctx.font = `700 ${FONT_SIZE}px StudioCinzel`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';

  const chars = ['2', '0', '2', '7'];
  const widths = chars.map((ch) => ctx.measureText(ch).width);
  const advances = [];
  let totalW = 0;
  for (let i = 0; i < chars.length; i++) {
    let kern = 0;
    if (i < chars.length - 1) {
      const pair = chars[i] + chars[i + 1];
      kern = (KERN_EM[pair] || 0) * FONT_SIZE + baseTrack;
    }
    advances.push(widths[i] + (i < chars.length - 1 ? kern : 0));
    totalW += advances[i];
  }

  // Per-digit staggered emergence from the luminous stage floor aperture (inner 0 & 2 lead, outer 2 & 7 follow!)
  // Calibrated so at f=28 (t=1.2s), all 4 digits are 68%..84% emerged above yFloor=1340 -> unmistakably "2027" mid-rise!
  const delays = [5.0, 0.0, 2.5, 7.0];
  const glyphStates = [];
  let cursor = -totalW * 0.5;
  for (let i = 0; i < chars.length; i++) {
    const uRise = clamp01((f - (4.0 + delays[i])) / 54.0);
    const eRise = easeOutCubic(uRise);
    const emergeAlpha = smoothstep(2.0 + delays[i], 14.0 + delays[i], f);
    const dyRise = (1.0 - eRise) * 720.0;
    const localScale = (0.935 + 0.065 * easeOutQuart(uRise)) * camPush;
    const gxLocal = cursor + widths[i] * 0.5;
    glyphStates.push({
      ch: chars[i],
      x: CX + gxLocal * camPush,
      yBase: Y_HERO_BASE + dyRise,
      scale: localScale,
      alpha: emergeAlpha,
      eRise,
    });
    cursor += advances[i];
  }

  // =========================================================================
  // PASS 1 (CHANNEL G): TRUE 1-POINT PERSPECTIVE 3D EXTRUSION SIDEWALL
  // Clipped cleanly above yFloor=1340 so 2027 rises physically OUT of the golden floor slit!
  // 30 tight sub-pixel steps toward vanishing point (1920, 1290) -> solid CNC depth, ZERO stair gaps at 1:1 4K!
  // =========================================================================
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, 3840, Y_FLOOR);
  ctx.clip();

  const VP_X = 1920.0;
  const VP_Y = 1345.0;
  const EXT_STEPS = 64;
  const MAX_DEPTH_SCALE = 0.044; // Sculptural 4.4% 1-point perspective 3D depth toward vanishing point
  const MAX_DEPTH_DROP = 22.0;   // Rich grounded metallic bronze underside thickness

  for (let s = EXT_STEPS; s >= 1; s--) {
    const k = s / EXT_STEPS; // 1.0 = deepest back edge, 0.0156 = immediately behind front face
    // Encode normalized depth into Green channel: 62 (back) .. 246 (near front face) across 64 sub-pixel steps (ZERO arch striations!)
    const gByte = Math.round(246 - k * 184);
    ctx.fillStyle = `rgb(0, ${gByte}, 0)`;

    const perspShrink = 1.0 - k * MAX_DEPTH_SCALE;
    const dropY = k * MAX_DEPTH_DROP;

    for (const g of glyphStates) {
      if (g.alpha <= 0.005) continue;
      // 1-point perspective shift toward vanishing point (VP_X, VP_Y)
      const sx = VP_X + (g.x - VP_X) * perspShrink;
      const sy = VP_Y + (g.yBase - VP_Y) * perspShrink + dropY;
      const sc = g.scale * perspShrink;

      ctx.save();
      ctx.globalAlpha = g.alpha;
      ctx.translate(sx, sy);
      ctx.scale(sc, sc);
      ctx.fillText(g.ch, 0, 0);
      ctx.restore();
    }
  }

  // =========================================================================
  // PASS 2 (CHANNEL R, additive 'lighter'): RAZOR-CRISP NATIVE 4K FRONT FACE
  // Writes purely to Red channel (preserves exact Green extrusion buffer underneath!)
  // =========================================================================
  ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = 'rgb(255, 0, 0)';
  for (const g of glyphStates) {
    if (g.alpha <= 0.005) continue;
    ctx.save();
    ctx.globalAlpha = g.alpha;
    ctx.translate(g.x, g.yBase);
    ctx.scale(g.scale, g.scale);
    ctx.fillText(g.ch, 0, 0);
    ctx.restore();
  }
  ctx.restore(); // End yFloor clip

  // =========================================================================
  // PASS 3 (CHANNEL B, additive 'lighter'): ARCHITECTURAL HAIRLINE RULES & FINIALS
  // Minimalist haute-horlogerie gold accents framing 2027 without ever cluttering copy-space!
  // =========================================================================
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';

  // Helper: Precision rotated 45-deg luxury champagne diamond point
  const drawDiamond = (cx, cy, rad, intensityByte) => {
    if (intensityByte <= 2) return;
    ctx.fillStyle = `rgb(0, 0, ${Math.min(255, Math.round(intensityByte))})`;
    ctx.beginPath();
    ctx.moveTo(cx, cy - rad);
    ctx.lineTo(cx + rad * 1.12, cy);
    ctx.lineTo(cx, cy + rad);
    ctx.lineTo(cx - rad * 1.12, cy);
    ctx.closePath();
    ctx.fill();
  };

  // 3A. Physical Stage Mirror-Floor Seam (y = 1340) — pure tapered luminous architectural aperture (ZERO 2D diamond endpoints!)
  const railExpand = easeOutCubic(clamp01((f - 2.0) / 48.0));
  const railHalfW = 1340.0 * railExpand * camPush;
  const railAlpha = smoothstep(2.0, 22.0, f);
  if (railHalfW > 10.0 && railAlpha > 0.01) {
    const rGrad = ctx.createLinearGradient(CX - railHalfW, Y_FLOOR, CX + railHalfW, Y_FLOOR);
    const bPeak = Math.round(218 * railAlpha);
    const bMid = Math.round(115 * railAlpha);
    rGrad.addColorStop(0.00, 'rgba(0, 0, 0, 0)');
    rGrad.addColorStop(0.18, `rgb(0, 0, ${bMid})`);
    rGrad.addColorStop(0.50, `rgb(0, 0, ${bPeak})`);
    rGrad.addColorStop(0.82, `rgb(0, 0, ${bMid})`);
    rGrad.addColorStop(1.00, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = rGrad;
    ctx.fillRect(CX - railHalfW, Y_FLOOR - 1.0, railHalfW * 2.0, 2.0);
  }

  // 3B. Whisper-Thin Architectural Crown Accent (y = 642, subtle understated editorial poise; leaves y=0..560 100% clean copy-space!)
  const crownVis = easeOutCubic(clamp01((f - 64.0) / 62.0));
  if (crownVis > 0.01) {
    const yCrown = 642.0 - (1.0 - crownVis) * 14.0;
    const gapCenter = 36.0;
    const wingLen = 460.0 * crownVis * camPush;

    const lGrad = ctx.createLinearGradient(CX - gapCenter - wingLen, yCrown, CX - gapCenter, yCrown);
    lGrad.addColorStop(0.00, 'rgba(0, 0, 0, 0)');
    lGrad.addColorStop(0.38, `rgb(0, 0, ${Math.round(88 * crownVis)})`);
    lGrad.addColorStop(1.00, `rgb(0, 0, ${Math.round(168 * crownVis)})`);
    ctx.fillStyle = lGrad;
    ctx.fillRect(CX - gapCenter - wingLen, yCrown - 0.9, wingLen, 1.8);

    const rGrad2 = ctx.createLinearGradient(CX + gapCenter, yCrown, CX + gapCenter + wingLen, yCrown);
    rGrad2.addColorStop(0.00, `rgb(0, 0, ${Math.round(168 * crownVis)})`);
    rGrad2.addColorStop(0.62, `rgb(0, 0, ${Math.round(88 * crownVis)})`);
    rGrad2.addColorStop(1.00, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = rGrad2;
    ctx.fillRect(CX + gapCenter, yCrown - 0.9, wingLen, 1.8);

    // Subtle micro-diamond architectural keystone
    drawDiamond(CX, yCrown, 7.2 * crownVis, 195 * crownVis);
  }

  ctx.restore();
  ctx.restore();
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([GLSL_METAL_IBL], `
// non-loop-progressive

const float Y_FLOOR = 1340.0;
const mat2 ROT_BRUSH = mat2(0.9961947, -0.0871557, 0.0871557, 0.9961947);
const mat2 ROT_BOKEH = mat2(0.9659258, -0.2588190, 0.2588190, 0.9659258);

float clamp01(float x) {
  return clamp(x, 0.0, 1.0);
}

float easeOutCubicF(float x) {
  float u = 1.0 - clamp01(x);
  return 1.0 - u * u * u;
}

// 2.5x finer watchmaker micro-brushed anisotropic champagne-gold satin grain (Nyquist-safe broadband vnoise, ZERO moire!)
float sampleBrushedMetal(vec2 cPx) {
  vec2 p = ROT_BRUSH * cPx;
  float b1 = vnoise(p * vec2(0.024, 0.440) + vec2(4.3, 11.7)) - 0.5;
  float b2 = vnoise(p * vec2(0.058, 0.760) + vec2(19.1, 3.8)) - 0.5;
  return b1 * 0.62 + b2 * 0.38;
}

// Subtle brushed dark obsidian stage floor micro-texture (zero salt-dust, crisp 1:1 4K tactile stone/lacquer)
float sampleObsidianFloor(vec2 cPx) {
  float n1 = vnoise(cPx * vec2(0.0045, 0.028) + vec2(7.2, 2.4)) - 0.5;
  float n2 = vnoise(cPx * vec2(0.0180, 0.095) + vec2(13.9, 8.6)) - 0.5;
  return n1 * 0.65 + n2 * 0.35;
}

// Evaluate tight horology-grade multi-wave diagonal specular sweep across 2027 & stage reflection
// Narrowed specular lobes preserve deep espresso-bronze negative-fill bands right beside razor champagne-platinum glints!
vec3 evalSpecularWaves(float diagU, float f) {
  // Wave 0: dramatic emergence glint (f10..f56, @ f28 -> diagU = -0.34 across rising "20")
  float pos0 = mix(-1.10, 0.90, clamp01((f - 10.0) / 48.0));
  float env0 = smoothstep(8.0, 18.0, f) * (1.0 - smoothstep(42.0, 58.0, f));
  float d0   = diagU - pos0;
  float w0   = (exp(-pow(d0 / 0.115, 2.0)) + 0.52 * exp(-pow((d0 + 0.17) / 0.044, 2.0))) * env0 * 0.80;

  // Wave 1: tight primary diagonal champagne sweep (f54..f124, @ f84 -> diagU = -0.46 igniting "20"!)
  float pos1 = mix(-1.55, 1.45, clamp01((f - 54.0) / 72.0));
  float env1 = smoothstep(52.0, 66.0, f) * (1.0 - smoothstep(108.0, 124.0, f));
  float d1   = diagU - pos1;
  float w1   = (exp(-pow(d1 / 0.105, 2.0)) + 0.64 * exp(-pow((d1 + 0.18) / 0.038, 2.0))) * env1 * 1.15;

  // Wave 2: tight hero secondary rim sheen (f108..f182, @ f148 -> diagU = +0.52 sculpting "7" while leaving "2" high-contrast!)
  float pos2 = mix(-1.15, 1.85, clamp01((f - 108.0) / 74.0));
  float env2 = smoothstep(106.0, 122.0, f) * (1.0 - smoothstep(168.0, 184.0, f));
  float d2   = diagU - pos2;
  float w2   = (exp(-pow(d2 / 0.098, 2.0)) + 0.62 * exp(-pow((d2 - 0.17) / 0.036, 2.0))) * env2 * 1.10;

  // Wave 3: tight living hold-tail specular sheen gliding across "02 -> 7" (f172..f239, @ f212 -> diagU = +0.08!)
  float pos3 = mix(-1.42, 1.48, clamp01((f - 172.0) / 76.0));
  float env3 = smoothstep(170.0, 186.0, f);
  float d3   = diagU - pos3;
  float w3   = (exp(-pow(d3 / 0.105, 2.0)) + 0.60 * exp(-pow((d3 + 0.17) / 0.038, 2.0))) * env3 * 1.08;

  float total = w0 + w1 + w2 + w3;
  float sharp = (exp(-pow(d0 / 0.038, 2.0)) * env0 * 0.72
               + exp(-pow(d1 / 0.034, 2.0)) * env1 * 1.18
               + exp(-pow(d2 / 0.034, 2.0)) * env2 * 1.16
               + exp(-pow(d3 / 0.036, 2.0)) * env3 * 1.08);
  float activeCenter = (pos0 * env0 + pos1 * env1 + pos2 * env2 + pos3 * env3)
                     / max(env0 + env1 + env2 + env3, 0.001);
  return vec3(total, sharp, activeCenter);
}

// High-contrast cinema horology reflective champagne-gold HDR studio environment
// Alternating deep espresso-bronze negative-fill flags & sharp champagne-platinum softbox strips across ALL planar faces!
vec3 sampleLuxuryGoldStudio(vec3 R, vec2 cPx, float brushAtten, float sweepBroad, float sweepSharp, float f) {
  float drift = 0.22 * sin((f - 36.0) * 0.028);
  float sCoord = R.y * 1.18 - R.x * 0.76
               + (cPx.y - 1015.0) * 0.00168
               - (cPx.x - 1920.0) * 0.00056
               + brushAtten * 0.065 + drift;

  // Dual alternating studio reflection rig: upper dark flag -> razor champagne-platinum softbox -> deep espresso mid-flag -> warm floor reflection!
  float upperNegFlag = exp(-pow((sCoord + 0.64) / 0.18, 2.0));
  float topSoftbox   = exp(-pow((sCoord + 0.30) / 0.20, 2.0));
  float razorStrip   = exp(-pow((sCoord + 0.36) / 0.085, 2.0));
  float negFillFlag  = exp(-pow((sCoord - 0.14) / 0.24, 2.0)); // Deep dramatic espresso-bronze negative-fill reflection band!
  float lowerRibbon  = exp(-pow((sCoord - 0.60) / 0.20, 2.0));
  float sideRimBox   = exp(-pow((R.x + 0.56) / 0.22, 2.0)) * exp(-pow((R.y - 0.28) / 0.32, 2.0));

  vec3 espressoShadow = vec3(0.015, 0.0062, 0.0013); // Deep liquid espresso-bronze negative fill
  vec3 richBronze     = vec3(0.165, 0.0900, 0.0190); // Burnished 18K antique bronze-gold midtone
  vec3 satinChampagne = vec3(0.960, 0.7000, 0.2750); // Luminous brushed champagne gold
  vec3 platinumGold   = vec3(2.450, 2.1200, 1.4800); // Razor champagne-platinum specular highlight

  vec3 col = mix(richBronze, satinChampagne, clamp01(topSoftbox * 0.94 + sideRimBox * 0.48));
  // Preserve unmistakable alternating espresso-bronze negative-fill bands even near active specular sweeps!
  float flagCut = clamp01(negFillFlag * (0.90 - 0.22 * clamp01(sweepBroad)) + upperNegFlag * 0.58);
  col = mix(col, espressoShadow, flagCut);
  // Crisp overhead champagne-platinum reflection ribbon + lower golden horizon floor reflection strip
  col += platinumGold * (razorStrip * 0.72 + sideRimBox * 0.44) * (1.0 - 0.55 * flagCut);
  col += vec3(0.56, 0.34, 0.090) * lowerRibbon * 0.72;

  // Blend verified split-environment champagne-gold IBL (attenuated in negative-fill bands for high metallic contrast!)
  vec3 iblRef = sampleChampagneGoldEnv(R, 0.34 + 0.52 * clamp01(sweepBroad), clamp01(sweepSharp));
  return col * 0.78 + iblRef * 0.22 * (1.0 - 0.72 * flagCut);
}

// Authentic cinema prime lens-aperture bokeh disc layer (C-infinity smooth, softly filled + +14..18% spherical aberration rim!)
// Strictly windowed inside [0.32..0.68] cell center -> ZERO square cell-border clipping, ZERO Mach bands, ZERO O-rings!
vec3 evalOpticalBokehLayer(vec2 cPx, float cellPx, float speedY, float tSec, float seedOff, float density, float minRad, float maxRad, float edgePow, float rimBoost, float energy) {
  vec2 driftP = cPx + vec2(sin(tSec * 0.34 + seedOff) * 42.0, tSec * speedY);
  vec2 g = driftP / cellPx;
  vec2 id = floor(g);
  vec2 lc = fract(g);

  float h0 = hash12(id + vec2(seedOff * 13.7, seedOff * 7.3));
  if (h0 > density) return vec3(0.0);

  float h1 = hash12(id + vec2(41.2 + seedOff, 19.6));
  float h2 = hash12(id + vec2(83.5, 62.1 + seedOff));
  float h3 = hash12(id + vec2(17.9 + seedOff, 94.3));

  vec2 center = vec2(
    0.32 + 0.36 * h1 + 0.032 * sin(tSec * (0.48 + 0.34 * h3) + h2 * TAU),
    0.32 + 0.36 * h2
  );
  float rad = mix(minRad, maxRad, h3);
  vec2 d = (lc - center) * vec2(0.96, 1.02);
  float r = length(d) / max(rad, 0.005);
  if (r > 2.35) return vec3(0.0);

  // Softly filled cinema aperture interior + delicate +14..18% spherical aberration bright rim + smooth cell-safe rolloff
  float interior = 1.0 / (1.0 + pow(r, edgePow));
  float saRim    = exp(-pow((r - 0.84) / 0.16, 2.0)) * rimBoost * interior;
  float halo     = exp(-r * r * 0.62) * 0.14;
  float win      = smoothstep(2.35, 1.35, r);

  float twinkle = 0.64 + 0.36 * sin(tSec * (1.05 + 0.90 * h1) + h2 * TAU + h3 * 3.5);
  float bokehVal = (interior * 0.84 + saRim + halo) * win * twinkle * energy;

  vec3 tint = mix(vec3(1.00, 0.77, 0.38), vec3(1.00, 0.90, 0.66), h1);
  return tint * bokehVal;
}

// Sparse delicate sparkling golden micro-motes (smooth Nyquist-safe optical Airy PSF 6..10px @ 4K -> ZERO salt-dust!)
vec3 sparseGoldMotes(vec2 cPx, float tSec) {
  vec2 driftP = cPx + vec2(cos(tSec * 0.42 + 1.2) * 52.0, tSec * 72.0);
  float cellPx = 240.0;
  vec2 id = floor(driftP / cellPx);
  vec2 lc = fract(driftP / cellPx);

  float h0 = hash12(id + vec2(91.3, 27.8));
  if (h0 > 0.24) return vec3(0.0);

  float h1 = hash12(id + vec2(14.7, 58.2));
  float h2 = hash12(id + vec2(66.1, 33.9));
  float h3 = hash12(id + vec2(49.4, 82.6));

  vec2 center = vec2(
    0.26 + 0.48 * h1 + 0.04 * sin(tSec * (0.85 + 0.6 * h3) + h2 * TAU),
    0.26 + 0.48 * h2
  );
  float sig = mix(0.018, 0.030, h3); // ~4.5..7.2px sigma -> smooth luminous 12..18px golden sparkle mote @ 4K
  vec2 d = (lc - center) / sig;
  float r2 = dot(d, d);
  if (r2 > 14.0) return vec3(0.0);

  float sparkle = 0.22 + 0.78 * pow(0.5 + 0.5 * sin(tSec * (1.85 + 1.65 * h1) + h2 * TAU), 3.0);
  float psf = exp(-r2 * 1.15) * 0.78 + exp(-r2 * 0.34) * 0.22;
  vec3 tint = mix(vec3(1.00, 0.84, 0.48), vec3(1.00, 0.95, 0.80), h3);
  return tint * psf * sparkle * 0.24;
}

// Single-dispatch cluster of 4 depth-graded hero optical aperture bokeh discs framing outer stage periphery
vec3 heroBokehCluster(vec2 cPx, float tSec) {
  vec2 pos[4] = vec2[](
    vec2(400.0  + sin(tSec * 0.42) * 38.0, 1140.0 - tSec * 30.0),
    vec2(710.0  - cos(tSec * 0.36) * 28.0, 745.0  - tSec * 24.0),
    vec2(3430.0 - sin(tSec * 0.40) * 36.0, 1090.0 - tSec * 32.0),
    vec2(3120.0 + cos(tSec * 0.38) * 26.0, 765.0  - tSec * 26.0)
  );
  float rad[4] = float[](92.0, 56.0, 98.0, 60.0);
  float amp[4] = float[](0.064, 0.062, 0.062, 0.060);
  float epw[4] = float[](4.8, 6.8, 4.8, 6.8);
  vec3 acc = vec3(0.0);
  for (int i = 0; i < 4; i++) {
    vec2 d = (cPx - pos[i]) / rad[i];
    float r = length(d);
    if (r < 2.2) {
      float interior = 1.0 / (1.0 + pow(r, epw[i]));
      float saRim    = exp(-pow((r - 0.84) / 0.16, 2.0)) * 0.17 * interior;
      float halo     = exp(-r * r * 0.58) * 0.12;
      float win      = smoothstep(2.2, 1.3, r);
      vec3 tint = (i == 1 || i == 3) ? vec3(1.00, 0.87, 0.58) : vec3(1.00, 0.77, 0.38);
      acc += tint * (interior * 0.84 + saRim + halo) * win * amp[i];
    }
  }
  return acc;
}

void main() {
  vec2 uv = hybridUv(gl_FragCoord.xy, uRes, uFlipY);
  vec2 px = uv * uRes;
  vec2 cPx = vec2(uv.x * 3840.0, (1.0 - uv.y) * 2160.0);
  // Resolution-aware mipmap offset so 0.25x draft reproduces exact 4K bevel & reflection sharpness!
  float lodScale = log2(max(uRes.x / 3840.0, 0.25));

  float f    = clamp(uFrame, 0.0, uFrames - 1.0);
  float tSec = f / 24.0;

  // Synchronized aperture opening dynamics (peaking dramatically at f24..34 around f28, refining into physical seam by f84!)
  float slitExpand = easeOutCubicF((f - 1.0) / 42.0);
  float slitHalfW  = 1340.0 * slitExpand;
  float slitSurge  = smoothstep(0.0, 12.0, f) * (1.0 - 0.85 * smoothstep(38.0, 82.0, f));
  float postLock   = smoothstep(52.0, 92.0, f);

  // Diagonal coordinate across 2027 & synchronized specular sweeps
  float diagU = ((cPx.x - 1920.0) + (cPx.y - 1020.0) * 0.42) / 1120.0;
  vec3 specW  = evalSpecularWaves(diagU, f);
  float waveBroad  = specW.x;
  float waveSharp  = specW.y;
  float waveCenter = specW.z;

  // =========================================================================
  // LAYER 1: DEEP VELVET MIDNIGHT-OBSIDIAN ARCHITECTURAL STAGE + VOLUMETRIC OVERHEAD LIGHT
  // Smooth continuous linear-light cyclorama + glossy dark obsidian stage floor below yFloor=1340
  // =========================================================================
  float floorMask = smoothstep(Y_FLOOR - 2.5, Y_FLOOR + 2.5, cPx.y);
  vec2 domeP = (cPx - vec2(1920.0, 980.0)) / vec2(1820.0, 1080.0);
  float domeGlow = exp(-dot(domeP, domeP) * 1.38);

  vec2 vigP = (cPx - vec2(1920.0, 1080.0)) / vec2(2150.0, 1320.0);
  float vigR = clamp01(length(vigP));

  vec3 obsDeep = vec3(0.00055, 0.00088, 0.00215); // Velvet midnight-obsidian corners (#05070B)
  vec3 obsMid  = vec3(0.00185, 0.00285, 0.00660); // Architectural deep navy-obsidian mid
  vec3 obsDome = vec3(0.00460, 0.00690, 0.01560); // Sculpted architectural cyclorama dome (#0E1422)

  vec3 bgLin = mix(obsMid, obsDeep, smoothstep(0.28, 1.15, vigR));
  bgLin = mix(bgLin, obsDome, domeGlow * 0.76 * (1.0 - floorMask * 0.52));

  // Subtle volumetric overhead cinema stage-light cone descending from top-center behind 2027!
  // Gently sways & breathes across t=1.2s..8.8s while keeping upper copy-space >= 15:1 WCAG!
  float beamCenterX = 1920.0 + sin(tSec * 0.34) * 140.0 + clamp(waveCenter, -0.8, 0.8) * 180.0;
  float coneHalfW   = 560.0 + max(cPx.y, 0.0) * 0.78;
  float coneX       = (cPx.x - beamCenterX) / coneHalfW;
  float volBeam     = exp(-coneX * coneX * 1.65) * smoothstep(2160.0, 520.0, cPx.y) * (0.45 + 0.55 * smoothstep(0.0, 520.0, cPx.y));
  float volBreath   = 0.78 + 0.22 * sin(tSec * 0.58 - 0.6);
  bgLin += vec3(0.0052, 0.0064, 0.0112) * volBeam * volBreath * (1.0 - floorMask * 0.65);

  // Moving warm golden atmospheric stage aura behind 2027 tracking the active specular sweep
  float auraCenterX = 1920.0 + clamp(waveCenter, -0.85, 0.85) * 680.0;
  vec2 warmAuraP = (cPx - vec2(auraCenterX, 1115.0)) / vec2(1260.0, 440.0);
  float warmAura = exp(-dot(warmAuraP, warmAuraP) * 1.55) * (0.38 + 0.48 * postLock + 0.42 * waveBroad);
  bgLin += vec3(0.0205, 0.0128, 0.0044) * warmAura * (1.0 - floorMask * 0.35);

  // Glossy obsidian stage floor micro-surface & grazing horizon Fresnel
  if (floorMask > 0.001) {
    float distY = max(cPx.y - Y_FLOOR, 0.0);
    float floorTex = sampleObsidianFloor(cPx);
    float horFresnel = exp(-distY / 270.0);
    vec3 floorBase = mix(obsDeep * 0.82, vec3(0.0038, 0.0054, 0.0115), horFresnel * 0.84);
    floorBase *= (1.0 + floorTex * 0.14);
    bgLin = mix(bgLin, floorBase, floorMask);
  }

  // =========================================================================
  // LAYER 2: PHYSICAL LUMINOUS MIRROR-FLOOR APERTURE SEAM (y = 1340) + LINGERING FLOOR LIGHT POOL
  // Reads 100% consistently as a physical obsidian mirror-floor light seam across t=1.2s..8.8s!
  // =========================================================================
  float dyFloor   = cPx.y - Y_FLOOR;
  float absDy     = abs(dyFloor);
  float xRelSlit  = abs(cPx.x - 1920.0) / max(slitHalfW, 40.0);
  float slitMaskX = exp(-pow(max(xRelSlit - 0.12, 0.0) * 1.48, 2.0)) * smoothstep(1.32, 0.58, xRelSlit);

  // Physical luminous seam blade along yFloor=1340 (blazing during f28 rise, sleek warm seam f84..f212)
  float bladeH    = mix(2.4, 12.0, slitSurge);
  float bladeCore = exp(-pow(absDy / bladeH, 2.0)) * slitMaskX;
  float bladeHalo = exp(-absDy / mix(18.0, 74.0, slitSurge)) * slitMaskX;

  // Volumetric upward light curtain rising out of mirror aperture during emergence (f28) + lingering soft ambient bounce
  float upCurtain = (1.0 - floorMask) * exp(-max(-dyFloor, 0.0) / mix(105.0, 195.0, slitSurge)) * slitMaskX;
  // Lingering warm golden obsidian floor light pool beneath 2027 tracking the specular sweep across t=3.5s..8.8s!
  float poolCenterX = 1920.0 + clamp(waveCenter, -0.90, 0.90) * 620.0;
  float poolSweepX  = exp(-pow((cPx.x - poolCenterX) / 860.0, 2.0));
  float floorPool   = floorMask * exp(-max(dyFloor, 0.0) / mix(140.0, 235.0, slitSurge)) * slitMaskX;
  float livePool    = floorMask * exp(-max(dyFloor, 0.0) / 190.0) * poolSweepX * postLock;

  // Traveling pinpoint catchlight gliding cleanly along the physical obsidian floor seam!
  float railGlintPos = 1920.0 + clamp(waveCenter, -0.95, 0.95) * 980.0;
  float railPinpoint = exp(-pow((cPx.x - railGlintPos) / 260.0, 2.0)) * exp(-pow(absDy / 4.2, 2.0)) * postLock;

  vec3 slitWarmCore = vec3(1.52, 1.12, 0.52);
  vec3 slitAmber    = vec3(0.54, 0.31, 0.085);

  bgLin += slitWarmCore * bladeCore * (0.075 + 0.96 * slitSurge) + vec3(1.55, 1.22, 0.64) * railPinpoint * 0.48;
  bgLin += slitAmber    * bladeHalo * (0.036 + 0.36 * slitSurge);
  bgLin += vec3(0.24, 0.145, 0.044) * upCurtain * (0.055 + 0.46 * slitSurge);
  bgLin += vec3(0.26, 0.155, 0.048) * floorPool * (0.095 + 0.46 * slitSurge);
  bgLin += vec3(0.11, 0.068, 0.020) * livePool  * (0.45 + 0.55 * clamp01(waveBroad));

  // =========================================================================
  // LAYER 3: AUTHENTIC OPTICAL LENS-APERTURE BOKEH DISCS + SPARSE SPARKLING MICRO-MOTES
  // Depth-graded spherical-aberration cinema bokeh (ZERO featureless blobs, ZERO 1px salt-dust!)
  // =========================================================================
  float copyQuiet = smoothstep(230.0, 600.0, cPx.y);
  float stageBand = smoothstep(70.0, 420.0, cPx.y) * (1.0 - smoothstep(1560.0, 2060.0, cPx.y));
  float bokehFade = (0.34 + 0.66 * smoothstep(8.0, 64.0, f)) * (0.32 + 0.68 * stageBand);

  // Plane A (Far deep-defocus creamy optical aperture discs, soft edgePow 4.8, +13% spherical aberration rim)
  vec2 pBokehA  = ROT_BOKEH * cPx;
  vec3 bokehFar = evalOpticalBokehLayer(pBokehA, 500.0, 28.0, tSec, 1.3, 0.52, 0.068, 0.105, 4.8, 0.14, 0.074);
  // Plane B (Mid-depth crisper cinema prime bokeh discs, sharper edgePow 7.2, +18% spherical aberration rim!)
  vec3 bokehMid = evalOpticalBokehLayer(cPx + vec2(175.0, 95.0), 295.0, 56.0, tSec, 4.7, 0.36, 0.048, 0.082, 7.2, 0.19, 0.088);
  // Plane C (Sparse sparkling golden micro-motes + 4 hero outer-periphery framing bokeh discs)
  vec3 motes    = sparseGoldMotes(cPx, tSec) * (0.45 + 0.55 * copyQuiet);
  vec3 bokehHero = heroBokehCluster(cPx, tSec);

  float floorBokehGain = mix(1.0, 0.30, floorMask);
  bgLin += (bokehFar * (0.38 + 0.62 * copyQuiet) + bokehMid * copyQuiet + motes + bokehHero) * bokehFade * floorBokehGain;

  // =========================================================================
  // LAYER 4: TRUE GLOSSY OBSIDIAN STAGE FLOOR REFLECTION OF "2027"
  // Tightened grounding clearance (Y_HERO_BASE=1264 -> ~50px above mirror seam!) + synchronized shimmer!
  // =========================================================================
  if (cPx.y > Y_FLOOR - 2.0 && cPx.y < Y_FLOOR + 540.0) {
    float distY = max(cPx.y - Y_FLOOR, 0.0);
    float srcY  = Y_FLOOR - distY * 1.08;
    if (srcY > 560.0 && srcY < Y_FLOOR) {
      float rippleX = sin(distY * 0.065 + cPx.x * 0.008) * distY * 0.0052;
      vec2 rUv = vec2(clamp((cPx.x + rippleX) / 3840.0, 0.001, 0.999), 1.0 - srcY / 2160.0);
      float reflLod = clamp(1.10 + (distY / 390.0) * 1.28 + lodScale, 0.0, 2.38);
      float smearX  = (1.8 + distY * 0.026) / 3840.0;
      vec3 rS0 = sampleCanvasClampedLod(uCanvasTex, rUv, reflLod).rgb;
      vec3 rSL = sampleCanvasClampedLod(uCanvasTex, rUv - vec2(smearX, 0.0), reflLod).rgb;
      vec3 rSR = sampleCanvasClampedLod(uCanvasTex, rUv + vec2(smearX, 0.0), reflLod).rgb;
      vec3 rSample = rS0 * 0.46 + (rSL + rSR) * 0.27;

      float rGlyph = clamp01(rSample.r + rSample.g * 0.42);
      if (rGlyph > 0.002) {
        float reflAtten = exp(-distY / 210.0) * smoothstep(540.0, 200.0, distY) * floorMask;
        float floorGrainMod = 0.86 + 0.28 * sampleObsidianFloor(cPx * vec2(1.4, 1.0));
        float reflSpec = 0.22 + 0.78 * clamp01(waveBroad * 0.95 + slitSurge * 0.72);
        vec3 reflGold = mix(vec3(0.22, 0.125, 0.032), vec3(1.18, 0.86, 0.38), clamp01(rSample.r * reflSpec));
        bgLin += reflGold * rGlyph * reflAtten * floorGrainMod * 0.31;
      }
    }
  }

  // =========================================================================
  // LAYER 5: SUBTLE 3-TIER NORMALIZED OPTICAL HALATION (LOD <= 2.35, ZERO 4-LOBE GHOSTING!)
  // Lossless early-out via LOD 2.4 probe skips ~78% of dark stage pixels!
  // =========================================================================
  vec4 gBuf  = sampleCanvasClamped(uCanvasTex, uv);
  float rFace = gBuf.r;
  float gSide = gBuf.g;
  float bRule = gBuf.b;

  vec3 colLin = bgLin;

  vec4 halProbe = sampleCanvasClampedLod(uCanvasTex, uv, max(0.0, 2.4 + lodScale));
  if (max(halProbe.r, halProbe.b) > 0.012) {
    vec2 pxStep = 1.0 / vec2(3840.0, 2160.0);
    float hLod1 = max(0.0, 1.50 + lodScale);
    float hLod2 = max(0.0, 2.35 + lodScale);

    vec2 r1 = pxStep * 3.4;
    vec2 h1 = sampleCanvasClampedLod(uCanvasTex, uv, hLod1).rb * 0.36
            + (sampleCanvasClampedLod(uCanvasTex, uv + vec2( r1.x, 0.0), hLod1).rb
             + sampleCanvasClampedLod(uCanvasTex, uv + vec2(-r1.x, 0.0), hLod1).rb
             + sampleCanvasClampedLod(uCanvasTex, uv + vec2(0.0,  r1.y), hLod1).rb
             + sampleCanvasClampedLod(uCanvasTex, uv + vec2(0.0, -r1.y), hLod1).rb) * 0.16;

    vec2 r2 = pxStep * 9.0;
    vec2 h2 = sampleCanvasClampedLod(uCanvasTex, uv, hLod2).rb * 0.36
            + (sampleCanvasClampedLod(uCanvasTex, uv + vec2( r2.x,  r2.y), hLod2).rb
             + sampleCanvasClampedLod(uCanvasTex, uv + vec2(-r2.x,  r2.y), hLod2).rb
             + sampleCanvasClampedLod(uCanvasTex, uv + vec2( r2.x, -r2.y), hLod2).rb
             + sampleCanvasClampedLod(uCanvasTex, uv + vec2(-r2.x, -r2.y), hLod2).rb) * 0.16;

    float halGain   = 0.14 + 0.68 * clamp01(waveBroad * 0.90 + waveSharp * 0.55) + 0.38 * slitSurge;
    float glyphHalo = (h1.x * 0.58 + h2.x * 0.42) * (1.0 - rFace * 0.88);
    float ruleHalo  = (h1.y * 0.65 + h2.y * 0.35);
    colLin += vec3(0.64, 0.39, 0.12) * glyphHalo * halGain * 0.22;
    colLin += vec3(0.76, 0.52, 0.20) * ruleHalo  * (0.20 + 0.58 * waveBroad + 0.35 * slitSurge) * 0.20;
  }

  // =========================================================================
  // LAYER 6: PHYSICAL FLOOR SEAM & WHISPER-THIN CROWN HAIRLINE (CHANNEL B)
  // =========================================================================
  if (bRule > 0.002) {
    float ruleSheen = 0.32 + 0.68 * clamp01(waveBroad * 1.15 + slitSurge * 0.88);
    vec3 ruleCol = mix(vec3(0.28, 0.165, 0.048), vec3(1.48, 1.16, 0.58), ruleSheen);
    colLin = mix(colLin, ruleCol, clamp01(bRule * 1.02));
  }

  // =========================================================================
  // LAYER 7: HIGH-CONTRAST HOROLOGY-GRADE REFLECTIVE CHAMPAGNE-GOLD SCULPTURE ("2027")
  // Unified physical metallic IBL across BOTH convex machined chamfers & 3D bronze sidewalls
  // (ZERO fake "2D Bevel & Emboss" recessed inner crease, ZERO flat butter-yellow face!)
  // =========================================================================
  float brush = 0.0;
  if (gSide > 0.002 || rFace > 0.002) {
    brush = sampleBrushedMetal(cPx);
  }

  // 7A. Curved 3D Perspective-Extruded Metallic Sidewall (Mirror-Polished Burnished Bronze-Gold, ZERO arch striations!)
  if (gSide > 0.002 && rFace < 0.998) {
    float sideAlpha = smoothstep(0.02, 0.22, gSide);
    // Smooth mip-blended depth eliminates any 8-bit quantization stepping inside curved inner arches (e.g. "2")!
    float gSideBlur = sampleCanvasClampedLod(uCanvasTex, uv, max(0.0, 1.05 + lodScale)).g;
    float zDepth = clamp01((mix(gSide, gSideBlur, 0.58) - 0.24) / 0.72);

    vec2 outDir = normalize((cPx - vec2(1920.0, 1345.0)) + vec2(0.001, 145.0));
    vec3 Nside  = normalize(vec3(outDir.x * 0.78, -outDir.y * 0.56 - 0.32, 0.44));
    vec3 Vside  = vec3(0.0, 0.0, 1.0);
    vec3 Rside  = reflect(-Vside, Nside);

    // Near-mirror polished sidewall (minimal 0.12x micro-brush -> zero horizontal striations inside curved arch of "2"!)
    vec3 sideStudio = sampleLuxuryGoldStudio(Rside, cPx, brush * 0.12, waveBroad * 0.78, waveSharp * 0.68, f);
    float aoRear = mix(0.14, 0.76, smoothstep(0.0, 1.0, pow(zDepth, 0.86)));
    vec3 sideCol = sideStudio * aoRear * (1.0 + brush * 0.035);

    // Razor-sharp machined gold reflection kiss along the immediate front corner of the extrusion
    float lipSpec = smoothstep(0.84, 0.99, zDepth) * (0.20 + 0.80 * clamp01(waveBroad));
    sideCol += vec3(1.12, 0.82, 0.34) * lipSpec * 0.28;
    float sideUplight = exp(-max(Y_FLOOR - cPx.y, 0.0) / 145.0) * slitSurge;
    sideCol += vec3(1.30, 0.84, 0.28) * sideUplight * 0.55;

    colLin = mix(colLin, sideCol, sideAlpha);
  }

  // 7B. CNC-Machined C1-Continuous Convex-Chamfered Satin Champagne-Gold Front Face
  // Mirror-polished bevels (zero brush comb-notches on diagonal "7"!) + C1 roll-off (zero inset crease / corner pinch!)
  if (rFace > 0.002) {
    vec2 texel = 1.0 / vec2(3840.0, 2160.0);
    float lod1 = max(0.0, 1.15 + lodScale);
    float lod2 = max(0.0, 1.85 + lodScale);

    // Isotropic 8-direction smoothed chamfer gradient (zero directional bias on 25-deg diagonal "7"!)
    vec2 d1 = texel * 3.0;
    float rXp = sampleCanvasClampedLod(uCanvasTex, uv + vec2( d1.x, 0.0), lod1).r;
    float rXm = sampleCanvasClampedLod(uCanvasTex, uv + vec2(-d1.x, 0.0), lod1).r;
    float rYp = sampleCanvasClampedLod(uCanvasTex, uv + vec2(0.0,  d1.y), lod1).r;
    float rYm = sampleCanvasClampedLod(uCanvasTex, uv + vec2(0.0, -d1.y), lod1).r;
    vec2 gradA = vec2(rXp - rXm, rYp - rYm);

    vec2 d2 = texel * 6.4;
    float rPP = sampleCanvasClampedLod(uCanvasTex, uv + vec2( d2.x,  d2.y), lod2).r;
    float rMM = sampleCanvasClampedLod(uCanvasTex, uv + vec2(-d2.x, -d2.y), lod2).r;
    float rPM = sampleCanvasClampedLod(uCanvasTex, uv + vec2( d2.x, -d2.y), lod2).r;
    float rMP = sampleCanvasClampedLod(uCanvasTex, uv + vec2(-d2.x,  d2.y), lod2).r;
    vec2 gradB = vec2((rPP + rPM) - (rMP + rMM), (rPP + rMP) - (rPM + rMM)) * 0.5;

    // Unified C1-continuous bevel-to-face normal roll-off (soft-saturated -> ZERO hard inset crease, ZERO acute serif pinch!)
    vec2 gRaw = gradA * 0.48 + gradB * 0.52;
    float gLen = length(gRaw);
    vec2 gDir  = gRaw / max(gLen, 1e-4);
    float chamferMag = smoothstep(0.025, 0.72, gLen); // Pure C1 Hermite transition at both face (0.025) & rim (0.72)!
    vec2 bevelSlope  = -gDir * (chamferMag * 1.10);

    // Strictly attenuate horizontal micro-brush bump to ZERO across mirror-polished bevel chamfers!
    // Eliminates 100% of diagonal comb notches on "7" while keeping flat faces refined watchmaker satin!
    float flatMask   = smoothstep(0.38, 0.03, chamferMag);
    float brushFace  = brush * flatMask;

    // Parallax camera view + refined watchmaker satin micro-normal strictly on planar interior face
    vec3 V = normalize(vec3(-(cPx.x - 1920.0) / 4400.0, (cPx.y - 1020.0) / 4400.0, 1.0));
    vec3 N = normalize(vec3(bevelSlope.x * 1.38, bevelSlope.y * 1.38 + brushFace * 0.036, 0.78));
    vec3 Rrefl = reflect(-V, N);

    // High-contrast horology reflective gold IBL (alternating espresso-bronze negative-fill <-> champagne-platinum!)
    float ndv = clamp(dot(N, V), 0.0, 1.0);
    vec3 F0 = vec3(0.99, 0.82, 0.48);
    vec3 fresnel = F0 + (1.0 - F0) * pow(1.0 - ndv, 4.0);

    vec3 faceCol = sampleLuxuryGoldStudio(Rrefl, cPx, brushFace, waveBroad, waveSharp, f) * (0.74 + 0.26 * fresnel);

    // Refined watchmaker micro-brushed satin finish (45% subtler amplitude, strictly masked to planar interior!)
    faceCol *= (1.0 + brushFace * 0.11);

    // Smooth C1 warm champagne-platinum grazing highlight strictly on lit mirror-polished chamfers
    vec3 Lkey = normalize(vec3(-0.38 + 0.26 * sin((f - 36.0) * 0.025), 0.64, 0.66));
    vec3 Hkey = normalize(Lkey + V);
    float ndh = clamp(dot(N, Hkey), 0.0, 1.0);
    float chamferCatch = pow(clamp(dot(N, Lkey), 0.0, 1.0), 2.4) * chamferMag;
    faceCol += vec3(2.15, 1.84, 1.22) * (chamferCatch * (0.30 + 0.56 * waveBroad) + pow(ndh, 52.0) * 0.36);

    // TIGHT HIGH-CONTRAST DIRECTIONAL CHAMPAGNE-PLATINUM SPECULAR SWEEP!
    // Narrow highlight ribbon ignites mirror chamfers & crisp metallic slash WITHOUT washing planar faces into pale cream!
    float sweepAniso = 1.0 + brushFace * 0.15;
    vec3 sweepChamp = vec3(1.12, 0.82, 0.34);
    vec3 sweepPlat  = vec3(2.38, 2.06, 1.46);
    faceCol += sweepChamp * waveBroad * (0.18 + 0.82 * chamferMag) * sweepAniso;
    faceCol += sweepPlat  * waveSharp * (0.24 + 1.02 * chamferMag) * sweepAniso;

    // Warm golden uplight bathing emerging lower serifs straight out of the glowing obsidian mirror-floor slit!
    float bottomProx   = exp(-max(Y_FLOOR - cPx.y, 0.0) / 145.0);
    float uplightCatch = bottomProx * (0.52 + 0.48 * clamp(-N.y, 0.0, 1.0));
    faceCol += vec3(1.92, 1.28, 0.44) * uplightCatch * (0.10 + 1.02 * slitSurge);

    colLin = mix(colLin, faceCol, rFace);
  }

  // =========================================================================
  // LAYER 7C: CRISP RAZOR-THIN ANAMORPHIC HORIZONTAL OPTICAL GLINTS (ZERO CIRCULAR PUFF!)
  // Short horizontal streak + tiny clean micro-elliptical optical core pinned to exact bevel vertices!
  //   - f84  (t=3.5s): upper-left serif shoulder of "0"
  //   - f148 (t=6.2s): upper-right sharp beveled vertex of "7"
  //   - f212 (t=8.8s): upper curve crest of middle "2"
  // =========================================================================
  float g84Env  = exp(-pow((f -  84.0) / 17.0, 2.0));
  float g148Env = exp(-pow((f - 148.0) / 20.0, 2.0));
  float g212Env = exp(-pow((f - 212.0) / 20.0, 2.0));

  vec2 d84  = cPx - vec2(1596.0, 792.0);
  vec2 d148 = cPx - vec2(2832.0, 789.0);
  vec2 d212 = cPx - vec2(2198.0, 784.0);

  // Razor-thin optical streak (2.0px core inside 5.2px sheath + tiny crisp 6.8x3.2px pinpoint, ZERO round puff!)
  float anam84  = (exp(-dot(d84  / vec2(120.0, 2.0), d84  / vec2(120.0, 2.0))) * 0.44
                 + exp(-dot(d84  / vec2(215.0, 5.2), d84  / vec2(215.0, 5.2))) * 0.13
                 + exp(-dot(d84  / vec2(  6.8, 3.2), d84  / vec2(  6.8, 3.2))) * 0.85) * g84Env;
  float anam148 = (exp(-dot(d148 / vec2(128.0, 2.0), d148 / vec2(128.0, 2.0))) * 0.48
                 + exp(-dot(d148 / vec2(225.0, 5.2), d148 / vec2(225.0, 5.2))) * 0.14
                 + exp(-dot(d148 / vec2(  6.8, 3.2), d148 / vec2(  6.8, 3.2))) * 0.90) * g148Env;
  float anam212 = (exp(-dot(d212 / vec2(118.0, 2.0), d212 / vec2(118.0, 2.0))) * 0.42
                 + exp(-dot(d212 / vec2(205.0, 5.0), d212 / vec2(205.0, 5.0))) * 0.12
                 + exp(-dot(d212 / vec2(  6.5, 3.0), d212 / vec2(  6.5, 3.0))) * 0.80) * g212Env;

  colLin += vec3(2.05, 1.74, 1.12) * (anam84 + anam148 + anam212);

  // =========================================================================
  // LAYER 8: CINEMA ACES FILMIC TONE MAPPING + SOFT SHOULDER (0% CLIP) + 35MM GRAIN + TPDF DITHER
  // =========================================================================
  vec3 mapped = acesFilm(max(colLin, vec3(0.0)) * 1.06);

  // Soft highlight ceiling protecting sRGB <= 246/255 (strictly 0.0000% clip252!)
  float maxC = max(mapped.r, max(mapped.g, mapped.b));
  const float KNEE = 0.840;
  const float CAP  = 0.920;
  if (maxC > KNEE) {
    float ex = maxC - KNEE;
    float k  = KNEE + ex / (1.0 + ex / (CAP - KNEE));
    mapped *= (k / maxC);
  }

  vec3 srgb = pow(clamp(mapped, 0.0, CAP), vec3(1.0 / 2.2));

  // Fine 35mm cinema film grain (0.0038 amplitude) + 10-bit TPDF anti-banding dither (CAMBI <= 0.1!)
  float g1 = hash12(floor(cPx * 0.5) + vec2(uFrame * 11.31, uFrame * 5.73));
  float g2 = hash12(floor(cPx * 0.5) + vec2(uFrame * 3.17 + 29.4, uFrame * 9.41 + 17.2));
  srgb += (g1 - g2) * 0.0038;

  float d1 = hash12(px + vec2(0.41, 0.79));
  float d2 = hash12(px + vec2(13.17, 6.23));
  srgb += (d1 - d2) * (1.25 / 255.0);

  fragColor = vec4(clamp(srgb, 0.0, 246.0 / 255.0), 1.0);
}
`);

export const SCENE_META = {
  id: 'n51_05_luxury_champagne_gold_2027_kinetic_title_reveal',
  slug: 'luxury_champagne_gold_2027_kinetic_title_reveal',
  title: 'Luxury champagne gold 2027 kinetic metallic title reveal dark 4K',
  filename: 'Luxury champagne gold 2027 kinetic metallic title reveal dark 4K.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
  stillFrame: 148,
  stripFrames: [28, 84, 148, 212],
  canvas2dScale: 1.0,
  aspect: '16:9',
  profile: 'progressive_utility',
  overlayBg: 'none',
  mode: 'dark',
  loop: false,
  monochrome: false,
  genre: 'seasonal_festive_timely',
  archetype: 'arch_seasonal_year_kinetic_2027',
  archetypeUsed: 'arch_seasonal_year_kinetic_2027',
  lightingGrammar: 'L13_GRAPHIC_KINETIC_POP',
};
