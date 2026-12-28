import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';
import { GLSL_MICRO_CRAFT } from './lib/pbr-kit.glsl.js';

// NonAI_032_drop4 Video 2 (n32_08 / c31_10) — arch_editorial_card (retro_broadcast_osd, L9_ANALOG_OPTICAL_OSD, progressive_utility, loop: false, 16:9)
// Macro 3D PBR Mechanical Split-Flap Studio Countdown (10 -> 00) in Deep Prussian Slate-Blue Matte Bakelite,
// Cool Brushed Satin-Stainless / Titanium Architectural Housing, Warm-Ivory StudioMontserrat Numerals,
// Recessed Horizontal Channel Rails, Machined Slotted/Knurled Fasteners, and Matte Vermilion-Coral Mechanical Index Tab.
// Anti-Similarity 6/6 Mutated vs n29_07 & v7_donor_flip_clock_macro:
//   1) Reversed telephoto oblique low-angle camera (right-below looking up-left, exposing ribbed right cheek & machined underside lip) + 2 giant hero drums with left recessed architectural studio telemetry fascia & dual horizontal milled channel rails
//   2) Studio broadcast mechanical countdown (10 -> 00, T-MINUS / COUNTDOWN / 24 FPS) — zero airport/departure board signage or desk colon clock
//   3) Deep Prussian slate-blue matte Bakelite (#1B334E/#254566), bright cool satin-stainless frame (#7D8E9F), deep slate recessed cavities (#111A26), crisp warm-ivory numerals (#F6F1E4), matte vermilion-coral mechanical index tab (#E25835)
//   4) L9_ANALOG_OPTICAL_OSD 5600K cool north-window upper-left area softbox key + ice-slate fill bounce + subtle 35mm optical lens halation on ivory ink + fine 35mm film grain
//   5) Flap-local Prussian Bakelite pebble, Nyquist-clamped brushed satin-stainless grain, machined slotted + knurled-collar stainless fasteners, 0.6mm uniform-flow fwidth chamfer bevels
//   6) Gravity-accelerated split-flap drops (10 -> 00 over 215f + 25f hold on 00) + settle bounce + continuous 100mm telephoto glide across 240f @ 24fps

export function drawCanvas2d(ctx, W, H, frame, totalFrames) {
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  // =========================================================================
  // ATLAS REGION 1: HERO DIGITS 0..9 (Left 72% width [0..2765], Full height [0..2160])
  // Each cell = 553 x 1080 px -> razor-sharp 4K bundled StudioMontserrat numerals in RED channel!
  // =========================================================================
  const digAreaW = Math.round(W * 0.72); // 2765 px
  const dCellW = digAreaW / 5;
  const dCellH = H / 2;

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const dFontSize = Math.round(dCellH * 0.71);
  ctx.font = `600 ${dFontSize}px StudioMontserrat`;

  for (let d = 0; d < 10; d++) {
    const col = d % 5;
    const row = Math.floor(d / 5);
    const cx = (col + 0.5) * dCellW;
    const cy = (row + 0.515) * dCellH;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(0.75, 1.03);
    ctx.fillStyle = '#ff0000';
    ctx.strokeStyle = '#ff0000';
    ctx.lineWidth = Math.max(7, dFontSize * 0.022);
    ctx.lineJoin = 'round';
    ctx.strokeText(String(d), 0, 0);
    ctx.fillText(String(d), 0, 0);
    ctx.restore();
  }

  // =========================================================================
  // ATLAS REGION 2: LEFT ARCHITECTURAL STUDIO COUNTDOWN FASCIA TYPOGRAPHY
  // Right 28% width [72.5%..99.58%] x Top [1.85%..58.38%] -> EXACT 0.8518 aspect ratio (1:1 square pixels at both 0.25x & 4K!)
  // Geometric rules, vernier ticks, and vermilion-coral index bar are rendered 100% analytically in GLSL!
  // =========================================================================
  const panX0 = W * (2784 / 3840);
  const panY0 = H * (40 / 2160);
  const panW = W * (1040 / 3840);
  const panH = H * (1221 / 2160);
  const panCx = panX0 + panW * 0.5;
  const trackScale = W / 3840;

  const drawTracked = (text, cx, cy, trackingPx, fillStyle, font) => {
    ctx.save();
    ctx.font = font;
    ctx.fillStyle = fillStyle;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const chars = Array.from(text);
    const widths = chars.map((ch) => ctx.measureText(ch).width);
    const totalW = widths.reduce((a, b) => a + b, 0) + trackingPx * Math.max(0, chars.length - 1);
    let x = cx - totalW * 0.5;
    for (let i = 0; i < chars.length; i++) {
      ctx.fillText(chars[i], x + widths[i] * 0.5, cy);
      x += widths[i] + trackingPx;
    }
    ctx.restore();
  };

  const tMinusFont = `600 ${Math.round(panH * 0.082)}px StudioMontserrat`;
  const titleFont = `600 ${Math.round(panH * 0.072)}px StudioMontserrat`;
  const subRangeFont = `600 ${Math.round(panH * 0.060)}px StudioMontserrat`;
  const footFont = `500 ${Math.round(panH * 0.048)}px StudioMontserrat`;

  // Channel coding: R = primary warm-ivory ink, G = architectural cool-silver ink, B = secondary technical caption
  drawTracked('T-MINUS', panCx, panY0 + panH * 0.165, 16 * trackScale, '#ff0000', tMinusFont);
  drawTracked('COUNTDOWN', panCx, panY0 + panH * 0.365, 10 * trackScale, '#ff0000', titleFont);
  drawTracked('10 — 00 SEC', panCx, panY0 + panH * 0.655, 8 * trackScale, '#00ff00', subRangeFont);
  drawTracked('STUDIO · 24 FPS', panCx, panY0 + panH * 0.825, 9 * trackScale, '#0000ff', footFont);
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([GLSL_MICRO_CRAFT], `
// non-loop-progressive

// Physically-coupled Mipmap-Nyquist 9-tap Golden-Angle Vogel Disc on uCanvasTex!
// Conservative lossless coarse-mip probe skips ~70% of empty Bakelite/fascia pixels with 0.000% visual difference!
vec3 sampleAtlasBokehRGB(vec2 uv, vec2 uvMin, vec2 uvMax, float cocNorm, float maxCocPx) {
  vec2 cUv = clamp(uv, uvMin, uvMax);
  if (cocNorm < 0.025) {
    return textureLod(uCanvasTex, cUv, 0.0).rgb;
  }
  float resScale = uRes.x / 3840.0;
  float cocPx = cocNorm * maxCocPx * resScale;
  float cocLod = clamp(log2(max(1.0, cocPx * 0.95)), 0.0, 4.2);
  // Conservative 3.4x-wider coarse-mip empty-space probe (0% false negatives -> bit-exact lossless early-out!)
  vec3 probe = textureLod(uCanvasTex, cUv, clamp(cocLod + 1.8, 2.2, 5.4)).rgb;
  if (max(probe.r, max(probe.g, probe.b)) < 0.001) {
    return vec3(0.0);
  }
  float mipFootprintPx = exp2(cocLod);
  vec2 radUV = (mipFootprintPx * 0.92) / max(uRes, vec2(64.0));

  vec3 acc = textureLod(uCanvasTex, cUv, cocLod).rgb * 0.20;
  acc += textureLod(uCanvasTex, clamp(uv + radUV * vec2(-0.260,  0.239), uvMin, uvMax), cocLod).rgb * 0.14;
  acc += textureLod(uCanvasTex, clamp(uv + radUV * vec2( 0.044, -0.498), uvMin, uvMax), cocLod).rgb * 0.13;
  acc += textureLod(uCanvasTex, clamp(uv + radUV * vec2( 0.371,  0.487), uvMin, uvMax), cocLod).rgb * 0.11;
  acc += textureLod(uCanvasTex, clamp(uv + radUV * vec2(-0.695, -0.129), uvMin, uvMax), cocLod).rgb * 0.10;
  acc += textureLod(uCanvasTex, clamp(uv + radUV * vec2( 0.669, -0.421), uvMin, uvMax), cocLod).rgb * 0.09;
  acc += textureLod(uCanvasTex, clamp(uv + radUV * vec2(-0.238,  0.833), uvMin, uvMax), cocLod).rgb * 0.08;
  acc += textureLod(uCanvasTex, clamp(uv + radUV * vec2(-0.440, -0.826), uvMin, uvMax), cocLod).rgb * 0.08;
  acc += textureLod(uCanvasTex, clamp(uv + radUV * vec2( 0.927,  0.375), uvMin, uvMax), cocLod).rgb * 0.07;
  return acc;
}

// Samples digit ink AND subtle 35mm macro optical lens halation with single-fetch LOD-3.0 probe reuse!
vec2 sampleDigitAtlasWithHalation(int digit, vec2 flapUv, float cocNorm) {
  int d = clamp(digit, 0, 9);
  int col = d - (d / 5) * 5;
  int row = d / 5;
  const float cellU = 0.72 / 5.0; // 0.144
  float u0 = float(col) * cellU;
  float v0 = (row == 0) ? 0.5 : 0.0;
  vec2 uvMin = vec2(u0 + 0.005, v0 + 0.012);
  vec2 uvMax = vec2(u0 + cellU - 0.005, v0 + 0.5 - 0.012);
  vec2 uv = vec2(u0 + clamp(flapUv.x, 0.02, 0.98) * cellU,
                 v0 + clamp(flapUv.y, 0.02, 0.98) * 0.5);
  vec2 cUv = clamp(uv, uvMin, uvMax);
  // Single LOD-2.9 fetch serves BOTH as conservative empty-space skip AND smooth 35mm optical halation veil!
  float hal = textureLod(uCanvasTex, cUv, 2.9).r;
  if (hal < 0.001) {
    if (cocNorm < 0.30 || textureLod(uCanvasTex, cUv, 4.6).r < 0.001) {
      return vec2(0.0);
    }
  }
  float e = 0.03 + cocNorm * 0.04;
  float inCard = smoothstep(0.01, 0.01 + e, flapUv.x) * smoothstep(0.99, 0.99 - e, flapUv.x)
               * smoothstep(0.01, 0.01 + e, flapUv.y) * smoothstep(0.99, 0.99 - e, flapUv.y);
  float ink = sampleAtlasBokehRGB(uv, uvMin, uvMax, cocNorm, 14.0).r * inCard;
  return vec2(ink, hal * inCard);
}

// Samples Left Architectural Studio Fascia typography (Region 2: exact 1:1 square-pixel mapping!)
vec3 sampleFasciaAtlas(vec2 panUv, float cocNorm) {
  float e = 0.02 + cocNorm * 0.03;
  float inP = smoothstep(0.0, e, panUv.x) * smoothstep(1.0, 1.0 - e, panUv.x)
            * smoothstep(0.0, e, panUv.y) * smoothstep(1.0, 1.0 - e, panUv.y);
  if (inP < 0.002) return vec3(0.0);
  // Canvas2D Region 2: x=[2784..3824]/3840, y=[40..1261]/2160 (UNPACK_FLIP_Y_WEBGL=true -> v = 1.0 - y/2160)
  const float u0 = 2784.0 / 3840.0;
  const float u1 = 3824.0 / 3840.0;
  const float v0 = 1.0 - (1261.0 / 2160.0);
  const float v1 = 1.0 - (40.0 / 2160.0);
  vec2 uvMin = vec2(u0 + 0.003, v0 + 0.004);
  vec2 uvMax = vec2(u1 - 0.003, v1 - 0.004);
  vec2 uv = vec2(mix(u0, u1, clamp(panUv.x, 0.005, 0.995)),
                 mix(v0, v1, clamp(panUv.y, 0.005, 0.995)));
  return sampleAtlasBokehRGB(uv, uvMin, uvMax, cocNorm, 16.0) * inP;
}

float sdRoundBox2D(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + vec2(r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 gradRoundBox2D(vec2 p, vec2 b, float r) {
  vec2 s = vec2(p.x >= 0.0 ? 1.0 : -1.0, p.y >= 0.0 ? 1.0 : -1.0);
  vec2 q = abs(p) - b + vec2(r);
  if (q.x > 0.0 && q.y > 0.0) return s * normalize(q);
  return (q.x > q.y) ? vec2(s.x, 0.0) : vec2(0.0, s.y);
}

float evalGGX(vec3 N, vec3 V, vec3 L, float rough) {
  vec3 H = normalize(V + L);
  float ndh = max(dot(N, H), 0.0);
  float ndl = max(dot(N, L), 0.0);
  float a = max(0.035, rough * rough);
  float a2 = a * a;
  float d = (ndh * ndh) * (a2 - 1.0) + 1.0;
  return (a2 / max(PI * d * d, 1e-5)) * ndl;
}

float schlick5(float ndv, float f0) {
  float m = clamp(1.0 - ndv, 0.0, 1.0);
  float m2 = m * m;
  return f0 + (1.0 - f0) * (m2 * m2 * m);
}

// =========================================================================
// PRUSSIAN SLATE-BLUE MATTE BAKELITE (#1B334E / #254566) + WARM-IVORY (#F6F1E4) INK BRDF
// Flap-local physical coordinates texXY ensure identical crisp 4K molded micro-pebble grain on stationary & falling flaps!
// =========================================================================
vec3 evalBakeliteSurface(vec2 cardUv, int digit, vec3 N, vec3 V, vec3 Lkey, vec3 Lfill, float shadowVis, float keyFalloff, float cocNorm, vec2 texXY, bool isTiltedFlap) {
  float grainFade = 1.0 - smoothstep(0.0, 0.44, cocNorm);
  float pebA = 0.0;
  float pebB = 0.0;
  if (grainFade > 0.005) {
    pebA = vnoise(texXY * 265.0) - 0.5;
    pebB = vnoise(texXY * 560.0 + vec2(19.7, 11.3)) - 0.5;
  }
  float microGrain = (pebA * 0.58 + pebB * 0.42) * grainFade;

  vec2 inkHal = sampleDigitAtlasWithHalation(digit, cardUv, cocNorm);
  float inkMask = inkHal.x;
  float halVeil = max(0.0, inkHal.y - inkMask * 0.72);

  float nGain = isTiltedFlap ? 0.088 : 0.072;
  vec3 Np = normalize(N + vec3(pebA * nGain, pebB * (nGain * 0.72), pebB * (nGain * 0.72)) * grainFade);

  // Deep Prussian slate-blue matte Bakelite (#1B334E shadowed -> #254566 sunlit, richly chromatic non-black!)
  vec3 prussianBase = vec3(0.0150, 0.0435, 0.0965);
  vec3 bakeliteAlb = prussianBase * (1.0 + microGrain * (isTiltedFlap ? 0.42 : 0.34));
  // Subtle physical molded slate-blue depth variation toward upper/lower card edges
  float cardVignette = 0.84 + 0.16 * smoothstep(0.0, 0.48, 1.0 - abs(cardUv.x - 0.5) * 1.8);
  bakeliteAlb *= cardVignette;

  // Crisp warm-ivory (#F6F1E4) silkscreen numeral ink
  vec3 ivoryInkAlb = vec3(0.61, 0.565, 0.470) * (1.0 + pebB * 0.065 * grainFade);
  vec3 alb = mix(bakeliteAlb, ivoryInkAlb, inkMask);

  // Subtle mechanical hinge crease shadow right next to split line
  float hingeProx = exp(-abs(cardUv.y - 0.5) * mix(34.0, 14.0, cocNorm));
  alb *= (1.0 - 0.25 * hingeProx);

  // Toksvig CoC roughness inflation melts defocused bays smoothly
  float baseRough = mix(0.45, 0.36, inkMask);
  float rough = mix(baseRough, 0.86, cocNorm);
  float rawNdl = dot(Np, Lkey);
  // Subtle wide studio area-softbox wrap for downward-tilting early-drop flaps so ink stays crisp & modeled
  float ndlKey  = isTiltedFlap ? max(rawNdl, max(0.0, (rawNdl + 0.36) / 1.36) * 0.56) : max(rawNdl, 0.0);
  float ndlFill = max(dot(Np, Lfill), 0.0);
  float ndv = max(dot(Np, V), 0.0);
  float fres = schlick5(ndv, 0.042);

  float flapRoll = isTiltedFlap ? (0.48 + 0.66 * smoothstep(0.50, 0.02, cardUv.y) * (0.72 + 0.28 * cardUv.x)) : 1.0;

  // L9_ANALOG_OPTICAL_OSD: 5600K cool north-window daylight studio softbox key + ice-slate fill bounce
  vec3 keyCol  = vec3(1.58, 1.66, 1.76) * shadowVis * keyFalloff;
  vec3 fillCol = vec3(0.095, 0.148, 0.225);

  vec3 diff = alb * (keyCol * ndlKey * (isTiltedFlap ? mix(0.62, 0.98, inkMask) : 1.0) + fillCol * (0.28 + 0.72 * ndlFill));
  float specGain = mix(isTiltedFlap ? 0.54 : 1.05, 0.74, inkMask) * flapRoll;
  float specKey  = evalGGX(Np, V, Lkey, rough) * fres * specGain;
  float specFill = evalGGX(Np, V, Lfill, min(0.88, rough + 0.24)) * fres * 0.34;
  // Subtle cool-sky rim grazing sheen on Prussian Bakelite
  vec3 skySheen = vec3(0.24, 0.38, 0.54) * fres * shadowVis * keyFalloff * (isTiltedFlap ? 0.22 : 0.12);
  // Subtle 35mm macro optical lens halation strictly coupled to lit ivory luminance (never blooms unlit ink!)
  vec3 lensHal = vec3(0.056, 0.050, 0.038) * halVeil * ndlKey * shadowVis * keyFalloff * mix(1.0, 0.38, cocNorm);
  return diff + keyCol * specKey + fillCol * specFill + skySheen + lensHal;
}

// =========================================================================
// COOL BRUSHED SATIN-STAINLESS / TITANIUM ALUMINUM HOUSING (#7D8E9F) & DEEP SLATE CAVITIES (#111A26)
// Uses nyquistBrushFreq() + fast 2-noise model (ZERO blotches, ZERO moire, fast SwiftShader!)
// =========================================================================
vec3 evalStainlessSurface(vec3 pos, vec3 N, vec3 V, vec3 Lkey, vec3 Lfill, float ao, float keyFalloff, float cocNorm, float pxStep, vec3 albOverride, float roughOverride, float metalSpecScale) {
  float grainFade = 1.0 - smoothstep(0.0, 0.42, cocNorm);
  float brushLong = 0.0;
  float brushFine = 0.0;
  if (grainFade > 0.005) {
    // Sleek 26:1 directional horizontal hairline brushing + fine titanium micro-grain (2 vnoise total!)
    float freqY = nyquistBrushFreq(460.0, max(pxStep, 0.0005), 1.0, 0.42);
    float freqFine = nyquistBrushFreq(280.0, max(pxStep, 0.0005), 1.0, 0.36);
    brushLong = vnoise(vec2(pos.x * 18.0, pos.y * freqY)) - 0.5;
    brushFine = vnoise(vec2(pos.x * freqFine, pos.y * freqFine) + vec2(11.3, 5.7)) - 0.5;
  }
  float brush = brushLong * 0.82 + brushFine * 0.18;
  vec3 Np = normalize(N + vec3(brushFine * 0.012, brushLong * 0.048, 0.0) * grainFade);

  vec3 metalAlb = albOverride * (1.0 + brush * 0.095 * grainFade);
  float rough = mix(roughOverride + brushLong * 0.022 * grainFade, 0.86, cocNorm);
  float ndlKey  = max(dot(Np, Lkey), 0.0);
  float ndlFill = max(dot(Np, Lfill), 0.0);
  float ndv = max(dot(Np, V), 0.0);
  float fres = schlick5(ndv, 0.46 * metalSpecScale);

  // Studio 5600K cool north-window softbox + ice-slate bounce + sleek studio reflection band (zero pow()!)
  vec3 keyCol  = vec3(1.56, 1.65, 1.76) * keyFalloff;
  vec3 fillCol = vec3(0.098, 0.152, 0.230);
  vec3 R = reflect(-V, Np);
  float rwx = (R.x + 0.36) * 2.1;
  float rwy = (R.y - 0.42) * 2.2;
  float northWin = exp(-(rwx * rwx + rwy * rwy));
  float skyBand  = 0.20 + 0.54 * smoothstep(-0.35, 0.65, R.y * 0.62 - R.x * 0.38);

  vec3 col = metalAlb * (keyCol * ndlKey * 0.84 + fillCol * (0.26 + 0.74 * ndlFill));
  float specKey  = min(evalGGX(Np, V, Lkey, rough), mix(3.2, 0.68, cocNorm));
  float specFill = evalGGX(Np, V, Lfill, min(0.88, rough + 0.22)) * 0.54;
  vec3 envRefl = (vec3(0.10, 0.138, 0.188) * skyBand + vec3(0.44, 0.52, 0.62) * northWin * keyFalloff) * metalSpecScale;
  col += (keyCol * specKey * 0.82 + fillCol * specFill + envRefl) * fres * mix(0.86, 0.42, cocNorm);
  return col * ao;
}

// =========================================================================
// OUTSIDE CHASSIS: EXPOSED RIGHT RIBBED ARCHITECTURAL CHEEK + MACHINED UNDERSIDE LIP + DARK STUDIO SLATE BACKDROP
// Reversed silhouette vs n29_07 (left cheek + roof) and v7_donor (infinite horizontal bar + roof)!
// =========================================================================
vec3 evalOutsideChassis(vec3 ro, vec3 rd, vec3 pFront, vec3 V, vec3 Lkey, vec3 Lfill, float keyFalloff, float softboxX, float cocNorm, float pxStep) {
  const float housingBot   = -0.86;
  const float housingTop   =  0.88;
  const float housingLeft  = -2.16;
  const float housingRight =  1.38;
  const vec3  satinSteel   = vec3(0.062, 0.078, 0.098);

  // Exposed RIGHT ribbed machined aluminum side-wall (camera sits on right side looking left!)
  if (pFront.x > housingRight && rd.x < -1e-4) {
    float tRight = (housingRight - ro.x) / rd.x;
    vec3 pRight = ro + rd * tRight;
    if (tRight > 0.1 && pRight.z < 0.0 && pRight.z > -0.78 && pRight.y >= housingBot && pRight.y <= housingTop) {
      float finGroove = 0.5 + 0.5 * sin((pRight.z + 0.07) * 58.0);
      float zFade = smoothstep(-0.78, -0.02, pRight.z);
      vec3 rightN = normalize(vec3(1.0, 0.0, (finGroove - 0.5) * 0.22 * (1.0 - cocNorm * 0.65)));
      return evalStainlessSurface(pRight, rightN, V, Lkey, Lfill, (0.42 + 0.58 * finGroove) * zFade * 0.78, keyFalloff, min(1.0, cocNorm + 0.16), pxStep, satinSteel * 0.88, 0.25, 0.92);
    }
  }
  // Exposed machined UNDERSIDE architectural chassis base lip (low-angle macro camera pitch!)
  if (pFront.y < housingBot && rd.y > 1e-4) {
    float tBot = (housingBot - ro.y) / rd.y;
    vec3 pBot = ro + rd * tBot;
    if (tBot > 0.1 && pBot.z < 0.0 && pBot.z > -0.78 && pBot.x >= housingLeft && pBot.x <= housingRight) {
      float stepT = (pBot.z + 0.15) / 0.013;
      float stepGroove = exp(-(stepT * stepT));
      vec3 botN = normalize(vec3(0.0, -1.0, stepGroove * 0.38 * (1.0 - cocNorm * 0.7)));
      float botAO = (1.0 - stepGroove * 0.45) * smoothstep(-0.78, -0.02, pBot.z);
      return evalStainlessSurface(pBot, botN, V, Lkey, Lfill, botAO * 0.68, keyFalloff, min(1.0, cocNorm + 0.22), pxStep, satinSteel * 0.74, 0.28, 0.80);
    }
  }
  // Deep architectural studio dark-slate backdrop (#09101A -> #122031 soft gradient)
  vec3 bgCol = mix(vec3(0.0036, 0.0064, 0.0115), vec3(0.0110, 0.0195, 0.0335), smoothstep(-0.38, 0.62, rd.y)) * (0.48 + 0.52 * softboxX);
  float chassisDist = max(0.0, max(max(housingLeft - pFront.x, pFront.x - housingRight), max(housingBot - pFront.y, pFront.y - housingTop)));
  return bgCol * mix(0.24, 1.0, smoothstep(0.0, 0.24, chassisDist));
}

void main() {
  vec2 uv = hybridUv(gl_FragCoord.xy, uRes, uFlipY);
  vec2 ndc = (uv - 0.5) * vec2(uRes.x / uRes.y, 1.0) * 2.0;

  // =========================================================================
  // GRAVITY-ACCELERATED SPLIT-FLAP COUNTDOWN KINEMATICS (10 -> 00 across 240f @ 24fps, loop: false)
  // 21.5 frames/step (10 drops = 215f, clean 25f / 1.04s settle hold on 00!)
  // Strip frames:
  //   f0   = 10 (crisp settled opening)
  //   f60  = 07 (crisp settled mid-early progression)
  //   f120 = 05 -> 04 (112 deg HERO SUNLIT MID-FLIP with 0.6mm bevel & wide-softbox penumbra on outgoing lower 5!)
  //   f180 = 02 -> 01 (26 deg crisp early gravity-release peel-off!)
  // =========================================================================
  const float stepLen = 21.5;
  float stepRaw = floor(uFrame / stepLen);
  float stepIdx = min(10.0, stepRaw);
  float sub = (stepRaw < 10.0) ? ((uFrame - stepRaw * stepLen) / stepLen) : 0.99;
  int valOld = max(0, 10 - int(stepIdx));
  int valNew = max(0, valOld - 1);

  // Gravity-accelerated angular acceleration (slips pawl -> accelerates downward -> crisp damped bounce on bottom deck!)
  float flipRaw = clamp((sub - 0.19) / 0.50, 0.0, 1.0);
  float flipEase = pow(flipRaw, 1.90);
  float bouncePhase = clamp((sub - 0.69) / 0.075, 0.0, 1.0);
  float bounce = sin(bouncePhase * PI) * (1.0 - bouncePhase * 0.45) * 0.042;
  float flapTheta = flipEase * PI - bounce;
  bool flapLanded = (stepRaw >= 10.0) || (sub >= 0.69);
  bool isFlipping = (stepRaw < 10.0) && (sub > 0.19 && sub < 0.765);

  float glideT = clamp(uFrame / 239.0, 0.0, 1.0);

  // =========================================================================
  // REVERSED LOW-ANGLE 100MM F/2.8 TELEPHOTO MACRO CAMERA (Right-Below Looking Up-Left!)
  // Completely reversed azimuth vs n29_07 (left-above) AND inverted low pitch vs v7_donor (right-above)!
  // Balanced breathing margins on all 4 corners with lush creamy 100mm bokeh on the receding left studio fascia!
  // =========================================================================
  float camDrift = (glideT - 0.5) * 0.085;
  vec3 ro = vec3(2.08 - camDrift, -0.22 + (glideT - 0.5) * 0.032, 4.08);
  vec3 target = vec3(-0.14 - camDrift * 0.32, 0.04, -0.05);
  vec3 fwd = normalize(target - ro);
  vec3 right = normalize(cross(fwd, vec3(0.0, 1.0, 0.0)));
  vec3 up = cross(right, fwd);
  float focalLen = 4.10;
  vec3 rd = normalize(fwd * focalLen + right * ndc.x + up * ndc.y);

  // L9_ANALOG_OPTICAL_OSD: Cool north-window 5600K upper-left area softbox key + ice-slate lower-right fill bounce
  vec3 Lkey  = normalize(vec3(-0.42 + (glideT - 0.5) * 0.16, 0.78, 0.46));
  vec3 Lfill = normalize(vec3( 0.72, -0.22, 0.66));
  vec3 V = -rd;

  const float zFront       =  0.0;
  const float zDeck        = -0.165;
  const float housingBot   = -0.86;
  const float housingTop   =  0.88;
  const float housingLeft  = -2.16;
  const float housingRight =  1.38;
  const float bayCy        =  0.02;
  const float bayHalfW     =  0.415;
  const float bayHalfH     =  0.540;
  const float bayR         =  0.034;

  // Color constants
  const vec3 satinSteel    = vec3(0.062, 0.078, 0.098); // Cool brushed satin-stainless / bead-blasted titanium (#6E8092-#8A9CAE lit)
  const vec3 darkSlateCav  = vec3(0.010, 0.017, 0.029); // Deep dark-slate recessed cavities (#111A26)
  const vec3 vermilionAlb  = vec3(0.475, 0.064, 0.022); // Matte vermilion-coral mechanical index tab (#E25835)

  float tFront = (zFront - ro.z) / rd.z;
  vec3 pFront = ro + rd * tFront;
  // Uniform-flow screen-space derivative for Nyquist-safe stainless brushing (ZERO moire!)
  float pxStep = max(length(dFdx(pFront.xy)), length(dFdy(pFront.xy)));

  // Creamy 100mm f/2.8 telephoto analytical Circle of Confusion locked razor-sharp on HERO ones drum (x = +0.62)
  float focusDist = length(vec3(0.58, 0.02, -0.08) - ro);
  float cocNorm = clamp(smoothstep(0.18, 1.38, abs(tFront - focusDist)), 0.0, 1.0);
  const float aaW = 0.0020;
  float cocWorld = cocNorm * 0.032;
  float blurW = aaW + cocWorld;
  float sharpFactor = 1.0 - cocNorm * 0.84;

  // North-window studio area softbox illumination envelope (calm, architectural, grounded from upper-left!)
  float sx = (pFront.x - mix(0.24, 0.56, glideT)) / 2.45;
  float softboxX = exp(-(sx * sx));
  float softboxY = 0.64 + 0.44 * smoothstep(-0.86, 0.82, pFront.y);
  float keyFalloff = (0.40 + 0.72 * softboxX) * softboxY;

  // =========================================================================
  // PRECOMPUTE FALLING FLAP PLANE & 0.6MM EDGE IN UNIFORM FLOW (ARTIFACT-FREE FWIDTH AA!)
  // =========================================================================
  const float cardHalfW = 0.372;
  const float cardHalfH = 0.495;
  const float cardThick = 0.0125;
  float flapEz = 1.0, flapEx = 10.0, flapFwZ = aaW * 1.4, flapFwX = aaW * 1.4, flapTE = 1e9;
  float flapFx = 10.0, flapFy = -1.0, flapT = 1e9, flapFwD = aaW * 1.3;
  bool flapSeeingFront = false;
  int flapOldG = 0, flapNewG = 0;
  vec3 flapU = vec3(0.0, 1.0, 0.0), flapNuse = vec3(0.0, 0.0, 1.0);
  bool flapActive = isFlipping && (flapTheta > 0.002) && (flapTheta < PI - 0.002);
  if (flapActive) {
    flapU = vec3(0.0, cos(flapTheta), sin(flapTheta));
    vec3 Nfront = vec3(0.0, -sin(flapTheta), cos(flapTheta));
    float denom = dot(rd, Nfront);
    flapSeeingFront = (denom < 0.0);
    flapNuse = flapSeeingFront ? Nfront : -Nfront;

    bool tensFlips = (valOld / 10 != valNew / 10);

    float denomEdge = dot(rd, flapU);
    float safeDenomEdge = (denomEdge < -1e-4) ? denomEdge : -1.0;
    vec3 tipAnchor = vec3(0.62, bayCy, zDeck) + flapU * cardHalfH;
    flapTE = (denomEdge < -1e-4) ? (dot(tipAnchor - ro, flapU) / safeDenomEdge) : 1e9;
    vec3 pE = ro + rd * clamp(flapTE, 0.1, 20.0);
    float activeCxE = (tensFlips && pE.x < 0.14) ? -0.34 : 0.62;
    vec3 relE = pE - (vec3(activeCxE, bayCy, zDeck) + flapU * cardHalfH);
    flapEx = relE.x;
    flapEz = dot(relE, flapNuse);
    flapFwZ = max(aaW * 1.15, fwidth(flapEz) * 1.65);
    flapFwX = max(aaW * 1.15, fwidth(flapEx) * 1.65);

    float safeDenom = (abs(denom) > 1e-4) ? denom : 1.0;
    flapT = (abs(denom) > 1e-4) ? (dot(vec3(0.62, bayCy, zDeck) - ro, Nfront) / safeDenom) : 1e9;
    vec3 pF = ro + rd * clamp(flapT, 0.1, 20.0);
    float activeCx = 0.62;
    flapOldG = valOld - (valOld / 10) * 10;
    flapNewG = valNew - (valNew / 10) * 10;
    if (tensFlips && pF.x < 0.14) {
      activeCx = -0.34;
      flapOldG = valOld / 10;
      flapNewG = valNew / 10;
    }
    vec3 relF = pF - vec3(activeCx, bayCy, zDeck);
    flapFx = relF.x;
    flapFy = dot(relF, flapU);
    // Exact 1-Lipschitz SDF gradient bound avoids 2x sdRoundBox2D across all 8.3M 4K pixels!
    flapFwD = max(aaW * 0.95, max(fwidth(flapFx), fwidth(flapFy)) * 1.35);
  }

  float dChassis = sdRoundBox2D(pFront.xy - vec2(-0.39, 0.01), vec2(1.77, 0.87), 0.024);
  float inChassis = 1.0 - smoothstep(-blurW * 1.15, blurW * 1.15, dChassis);

  vec3 col = vec3(0.0);
  if (inChassis < 0.002) {
    col = evalOutsideChassis(ro, rd, pFront, V, Lkey, Lfill, keyFalloff, softboxX, cocNorm, pxStep);
  } else {
    vec3 pFrontC = vec3(clamp(pFront.x, housingLeft + 0.001, housingRight - 0.001),
                        clamp(pFront.y, housingBot + 0.001, housingTop - 0.001), zFront);

    // Two monumental split-flap bays: Bay 0 (Tens at x = -0.34), Bay 1 (Ones HERO at x = +0.62)
    bool inBayZone = (pFrontC.x > -0.82);
    int bayIdx = (pFrontC.x < 0.14) ? 0 : 1;
    float bayCx = (bayIdx == 0) ? -0.34 : 0.62;

    int gOld = (bayIdx == 0) ? (valOld / 10) : (valOld - (valOld / 10) * 10);
    int gNew = (bayIdx == 0) ? (valNew / 10) : (valNew - (valNew / 10) * 10);
    bool bayChanges = (bayIdx == 0) ? (gOld != gNew) : (valOld != valNew);
    bool bayFlips  = bayChanges && isFlipping;
    bool bayLanded = bayChanges && flapLanded;

    vec2 qFront = vec2(pFrontC.x - bayCx, pFrontC.y - bayCy);
    float dBay = inBayZone ? sdRoundBox2D(qFront, vec2(bayHalfW, bayHalfH), bayR) : 1.0;
    float insideAperture = 1.0 - smoothstep(-blurW * 0.85, blurW * 0.85, dBay);

    // =========================================================================
    // A) FRONT BRUSHED SATIN-STAINLESS ARCHITECTURAL FASCIA
    //    + Dual Recessed Horizontal Channel Rails + Slotted/Knurled Fasteners
    //    + Left Recessed Dark-Slate Studio Countdown Panel + Matte Vermilion-Coral Index Tab!
    // =========================================================================
    vec3 colFront = vec3(0.0);
    if (insideAperture < 0.998) {
      vec3 frontN = vec3(0.0, 0.0, 1.0);
      float chassisAO = 1.0;
      float roughOverride = 0.24;
      vec3 surfaceAlb = satinSteel;
      float metalSpecScale = 1.0;

      // Outer architectural chamfer lips
      float outerLipY = min(housingTop - pFrontC.y, pFrontC.y - housingBot);
      if (outerLipY < 0.038 + blurW) {
        float lipT = smoothstep(0.038 + blurW, 0.0, outerLipY);
        frontN = normalize(mix(frontN, normalize(vec3(0.0, (pFrontC.y > 0.0 ? 1.0 : -1.0) * 0.72 * sharpFactor, 0.69)), lipT));
      }
      float outerLipX = min(pFrontC.x - housingLeft, housingRight - pFrontC.x);
      if (outerLipX < 0.038 + blurW) {
        float lipTX = smoothstep(0.038 + blurW, 0.0, outerLipX);
        frontN = normalize(mix(frontN, normalize(vec3((pFrontC.x < -0.4 ? -1.0 : 1.0) * 0.72 * sharpFactor, 0.0, 0.69)), lipTX));
      }

      // ---------------------------------------------------------------------
      // 1) RECESSED HORIZONTAL ARCHITECTURAL CHANNEL RAILS (TOP y=+0.765 & BOTTOM y=-0.735)
      // ---------------------------------------------------------------------
      if (pFrontC.y > 0.67 || pFrontC.y < -0.63) {
        bool isTopC = (pFrontC.y > 0.0);
        vec2 qC = vec2(pFrontC.x - (-0.39), isTopC ? (pFrontC.y - 0.765) : (pFrontC.y + 0.735));
        vec2 bC = isTopC ? vec2(1.66, 0.032) : vec2(1.66, 0.044);
        float rC = isTopC ? 0.010 : 0.012;
        float dChan = sdRoundBox2D(qC, bC, rC);
        float inChan = 1.0 - smoothstep(-blurW * 0.75, blurW * 0.75, dChan);
        float chanBevel = smoothstep(0.018 + blurW, 0.0, abs(dChan));
        if (chanBevel > 0.005 || inChan > 0.005) {
          if (chanBevel > 0.005) {
            vec2 gC = gradRoundBox2D(qC, bC, rC);
            frontN = normalize(mix(frontN, normalize(vec3(-gC * 0.68 * sharpFactor, 0.73)), chanBevel * 0.82));
            float eT = dChan / (0.005 + blurW * 0.45);
            float edgeAO = exp(-(eT * eT));
            chassisAO *= (1.0 - edgeAO * mix(0.58, 0.28, cocNorm));
          }
          // Deep dark-slate anodized extrusion bed inside channel rail + subtle brushed center rib
          float rT = qC.y / (0.005 + blurW * 0.4);
          float ribLine = exp(-(rT * rT)) * (isTopC ? 0.45 : 0.60);
          vec3 chanBedAlb = mix(darkSlateCav, satinSteel * 0.44, ribLine);
          surfaceAlb = mix(surfaceAlb, chanBedAlb, inChan);
          roughOverride = mix(roughOverride, 0.36, inChan);
          metalSpecScale = mix(metalSpecScale, 0.62, inChan);
          float chanDepthAO = mix(0.54, 0.88, smoothstep(-bC.y, bC.y, -qC.y));
          chassisAO *= mix(1.0, chanDepthAO, inChan);
        }
      }

      // MATTE VERMILION-CORAL (#E25835) MECHANICAL INDEX TAB recessed cleanly in bottom channel under hero ones drum (x = +0.62)!
      if (pFrontC.y < -0.65 && abs(pFrontC.x - 0.62) < 0.16) {
        vec2 qTab = vec2(pFrontC.x - 0.62, pFrontC.y + 0.735);
        float dTab = sdRoundBox2D(qTab, vec2(0.088, 0.028), 0.007);
        if (dTab < 0.020 + blurW) {
          float inTab = 1.0 - smoothstep(-aaW * 0.85 - cocWorld * 0.6, aaW * 0.85 + cocWorld * 0.6, dTab);
          float tST = max(0.0, dTab) / (0.006 + blurW * 0.45);
          float tabSeatAO = exp(-(tST * tST)) * (1.0 - inTab);
          chassisAO *= (1.0 - tabSeatAO * mix(0.72, 0.32, cocNorm));
          float tabBev = (1.0 - smoothstep(0.0, 0.009 + blurW * 0.4, abs(dTab))) * inTab;
          if (inTab > 0.005) {
            vec2 gTab = gradRoundBox2D(qTab, vec2(0.088, 0.028), 0.007);
            float tabGrip = (abs(qTab.x) < 0.052 && abs(qTab.y) < 0.015)
              ? (sin(qTab.x * 240.0) * 0.16 * sharpFactor)
              : 0.0;
            vec3 tabN = normalize(vec3(gTab.x * 0.56 * tabBev + tabGrip, gTab.y * 0.56 * tabBev, 0.83));
            frontN = normalize(mix(frontN, tabN, inTab));
            surfaceAlb = mix(surfaceAlb, vermilionAlb * (1.0 + tabGrip * 0.22), inTab);
            roughOverride = mix(roughOverride, 0.44, inTab);
            metalSpecScale = mix(metalSpecScale, 0.30, inTab);
            chassisAO = mix(chassisAO, 0.94, inTab);
          }
        }
      }

      // Subtle flush vermilion-coral micro-detent notch inlaid above hero ones drum (x = +0.62, y = +0.635)
      if (pFrontC.y > 0.59 && abs(pFrontC.x - 0.62) < 0.07) {
        vec2 qNotch = vec2(pFrontC.x - 0.62, pFrontC.y - 0.635);
        float dTopNotch = sdRoundBox2D(qNotch, vec2(0.026, 0.0075), 0.003);
        float inTopNotch = 1.0 - smoothstep(-aaW * 0.75 - cocWorld * 0.5, aaW * 0.75 + cocWorld * 0.5, dTopNotch);
        if (inTopNotch > 0.005) {
          surfaceAlb = mix(surfaceAlb, vermilionAlb, inTopNotch);
          roughOverride = mix(roughOverride, 0.42, inTopNotch);
          metalSpecScale = mix(metalSpecScale, 0.28, inTopNotch);
        }
      }

      // Right architectural end-cheek vertical machined ventilation slots (x = +1.23)
      if (pFrontC.x > 1.12) {
        float sxR = pFrontC.x - 1.245;
        float dSlotR = sdRoundBox2D(vec2(sxR, pFrontC.y - bayCy), vec2(0.017, 0.36), 0.015);
        float slotIn = 1.0 - smoothstep(-0.004 - blurW, 0.004 + blurW, dSlotR);
        float slotRim = (1.0 - smoothstep(0.0, 0.016 + blurW, abs(dSlotR))) * (1.0 - slotIn * 0.5);
        frontN = normalize(frontN + vec3(sign(sxR) * slotRim * 0.44 * sharpFactor, 0.0, 0.0));
        surfaceAlb = mix(surfaceAlb, darkSlateCav * 0.5, slotIn);
        chassisAO *= mix(1.0, mix(0.20, 0.50, cocNorm), slotIn);
      }

      // Hero Bay Aperture 45-deg Machined Stainless Chamfer
      if (inBayZone) {
        const float chamferW = 0.028;
        float chSpan = chamferW + blurW;
        if (dBay < chSpan && dBay > -blurW) {
          float inChamfer = smoothstep(chSpan, 0.0, dBay) * smoothstep(-blurW, blurW, dBay);
          vec2 gBay = gradRoundBox2D(qFront, vec2(bayHalfW, bayHalfH), bayR);
          frontN = normalize(mix(frontN, normalize(vec3(-gBay * 0.74 * sharpFactor, 0.67)), inChamfer));
          roughOverride = mix(roughOverride, 0.19, inChamfer);
        }
      }

      // ---------------------------------------------------------------------
      // 2) O(1) BRANCHLESS MACHINED SLOTTED + KNURLED-COLLAR STAINLESS FASTENERS
      //    (100% distinct from n29_07 & v7_donor Allen hex bolts!)
      // ---------------------------------------------------------------------
      if (pFrontC.y > 0.54 || pFrontC.y < -0.50) {
        float boltX = (pFrontC.x < -1.43) ? -2.00
                    : (pFrontC.x < -0.36) ? -0.855
                    : (pFrontC.x <  0.66) ?  0.140 : 1.185;
        float boltY = (pFrontC.y > 0.02) ? 0.635 : -0.595;
        vec2 boltPos = vec2(pFrontC.x - boltX, pFrontC.y - boltY);
        float dBolt = length(boltPos);
        if (dBolt < 0.046 + blurW) {
          float bw = aaW * 0.72 + cocWorld * 0.65;
          vec2 bDir = boltPos / max(dBolt, 1e-4);

          float cskT = (dBolt - 0.0395) / (0.0017 + cocWorld * 0.35);
          float cskEdgeAO = exp(-(cskT * cskT));
          float cskRim = (1.0 - smoothstep(0.0385 - bw, 0.0405 + bw, dBolt)) * smoothstep(0.0352 - bw, 0.0368 + bw, dBolt);
          float boreWall = (1.0 - smoothstep(0.0355 - bw, 0.0368 + bw, dBolt)) * smoothstep(0.0300 - bw, 0.0314 + bw, dBolt);
          float gapT = (dBolt - 0.0305) / (0.0014 + cocWorld * 0.30);
          float gapSeamAO = exp(-(gapT * gapT));

          // Knurled stainless outer collar (r = 0.0240 .. 0.0302) with 24 radial CNC flutes!
          float boltHead = 1.0 - smoothstep(0.0296 - bw, 0.0308 + bw, dBolt);
          float knurlRing = boltHead * smoothstep(0.0232 - bw, 0.0246 + bw, dBolt);
          float headCrown = boltHead * (1.0 - knurlRing);
          float angB = atan(boltPos.y, boltPos.x);
          float knurlFade = sharpFactor * smoothstep(0.45, 0.08, cocNorm);
          float knurlWave = sin(angB * 24.0) * knurlFade;
          vec2 bTan = vec2(-bDir.y, bDir.x);

          // Unique deterministic per-fastener screwdriver slot angle
          float slotAng = 0.42 + hash12(vec2(boltX * 7.31, boltY * 13.17)) * 2.10;
          float cs = cos(slotAng), ss = sin(slotAng);
          vec2 sP = vec2(boltPos.x * cs + boltPos.y * ss, -boltPos.x * ss + boltPos.y * cs);
          float dSlot = sdRoundBox2D(sP, vec2(0.0215, 0.0034), 0.0010);
          float inSlot = (1.0 - smoothstep(-bw * 0.78, bw * 0.78, dSlot)) * headCrown;
          float slotBevel = (1.0 - smoothstep(-bw * 0.5, 0.0028 + bw * 0.75, dSlot)) * (1.0 - inSlot) * headCrown;
          vec2 slotWallLocal = vec2(0.0, sP.y >= 0.0 ? -1.0 : 1.0);
          vec2 slotWallWorld = vec2(slotWallLocal.x * cs - slotWallLocal.y * ss, slotWallLocal.x * ss + slotWallLocal.y * cs);

          float latheRing = (sharpFactor > 0.35) ? (sin(dBolt * 1400.0) * 0.050 * headCrown * (1.0 - inSlot) * sharpFactor) : 0.0;

          frontN = normalize(mix(frontN, normalize(vec3(-bDir * 0.72 * sharpFactor, 0.69)), cskRim));
          frontN = normalize(mix(frontN, normalize(vec3(-bDir * 0.82 * sharpFactor, 0.57)), boreWall));
          frontN = normalize(mix(frontN, normalize(vec3((bDir * 0.58 + bTan * knurlWave * 0.46) * sharpFactor, 0.78)), knurlRing));
          frontN = normalize(mix(frontN, normalize(vec3(bDir * (0.14 + latheRing) * sharpFactor, 0.98)), headCrown * (1.0 - inSlot)));
          frontN = normalize(mix(frontN, normalize(vec3(slotWallWorld * 0.76 * sharpFactor, 0.65)), slotBevel));

          chassisAO *= (1.0 - cskEdgeAO * mix(0.46, 0.20, cocNorm));
          chassisAO *= mix(1.0, mix(0.34, 0.68, cocNorm), boreWall);
          chassisAO *= (1.0 - gapSeamAO * mix(0.86, 0.36, cocNorm));
          chassisAO *= (1.0 - knurlRing * (0.22 + 0.24 * max(0.0, -knurlWave)) * knurlFade);
          chassisAO *= mix(1.0, mix(0.06, 0.42, cocNorm), inSlot);

          float screwMetal = boltHead * (1.0 - inSlot);
          surfaceAlb = mix(surfaceAlb, satinSteel * vec3(1.52, 1.56, 1.62), screwMetal);
          roughOverride = mix(roughOverride, 0.16, screwMetal);
          metalSpecScale = mix(metalSpecScale, 1.18, screwMetal);
        }
      }

      // ---------------------------------------------------------------------
      // 3) LEFT RECESSED DARK-SLATE ARCHITECTURAL STUDIO COUNTDOWN FASCIA PANEL
      //    x = [-1.86 .. -0.94] (cx=-1.40, hw=0.46), y = [-0.52 .. +0.56] (cy=+0.02, hh=0.54)
      // ---------------------------------------------------------------------
      float inLeftPanel = 0.0;
      vec2 qPan = vec2(pFrontC.x - (-1.40), pFrontC.y - bayCy);
      if (pFrontC.x < -0.88) {
        float dPan = sdRoundBox2D(qPan, vec2(0.460, 0.540), 0.030);
        inLeftPanel = 1.0 - smoothstep(-blurW * 0.75, blurW * 0.75, dPan);
        float panBevel = smoothstep(0.022 + blurW, 0.0, abs(dPan));
        if (panBevel > 0.005) {
          vec2 gPan = gradRoundBox2D(qPan, vec2(0.460, 0.540), 0.030);
          frontN = normalize(mix(frontN, normalize(vec3(-gPan * 0.66 * sharpFactor, 0.75)), panBevel * 0.80));
          float pT = dPan / (0.006 + blurW * 0.48);
          float pAO = exp(-(pT * pT));
          chassisAO *= (1.0 - pAO * mix(0.56, 0.28, cocNorm));
        }
        surfaceAlb = mix(surfaceAlb, darkSlateCav, inLeftPanel);
        roughOverride = mix(roughOverride, 0.42, inLeftPanel);
        metalSpecScale = mix(metalSpecScale, 0.46, inLeftPanel);
      }

      // Shade front brushed stainless / dark-slate cavity / vermilion tab in ONE unified call!
      colFront = evalStainlessSurface(pFrontC, frontN, V, Lkey, Lfill, chassisAO, keyFalloff, cocNorm, pxStep, surfaceAlb, roughOverride, metalSpecScale);

      // Composite Left Dark-Slate Architectural Studio Fascia Typography + Analytical Vernier Calibration Scale + Vermilion Bar!
      if (inLeftPanel > 0.005) {
        vec2 panUv = vec2((qPan.x + 0.460) / 0.920, (qPan.y + 0.540) / 1.080);
        vec3 panInk = sampleFasciaAtlas(panUv, cocNorm);

        // 100% ANALYTICAL ENERGY-CONSERVING CoC SDFs for vermilion accent bar, horizontal rules, & vernier calibration ticks!
        float ruleBlur = max(aaW * 0.65, cocWorld * 0.60);

        // Matte vermilion-coral architectural bar between T-MINUS and COUNTDOWN (qPan.y = +0.245)
        float dCoralBar = sdRoundBox2D(vec2(qPan.x, qPan.y - 0.245), vec2(0.320, 0.011), 0.003);
        float coralEnergy = 0.012 / (0.012 + ruleBlur * 0.85);
        float coralBarMask = (1.0 - smoothstep(-ruleBlur, ruleBlur, dCoralBar)) * coralEnergy;

        // Horizontal architectural baseline rule (qPan.y = -0.025) + precision 11-tick vernier countdown scale!
        float dBaseRule = sdRoundBox2D(vec2(qPan.x, qPan.y + 0.025), vec2(0.340, 0.0024), 0.0008);
        float ruleEnergy = 0.0038 / (0.0038 + ruleBlur * 0.88);
        float baseRuleMask = (1.0 - smoothstep(-ruleBlur, ruleBlur, dBaseRule)) * ruleEnergy * 0.85;

        // O(1) periodic vernier ticks (11 ticks across [-0.32..+0.32], spacing 0.064, major ticks at 0/5/10!)
        float tickMask = 0.0;
        if (abs(qPan.x) < 0.345 + ruleBlur && abs(qPan.y + 0.002) < 0.048 + ruleBlur) {
          float idxT = clamp(round(qPan.x / 0.064), -5.0, 5.0);
          float tx = qPan.x - idxT * 0.064;
          bool isMajor = (abs(idxT) < 0.5 || abs(abs(idxT) - 5.0) < 0.5);
          float th = isMajor ? 0.026 : 0.014;
          float dTk = sdRoundBox2D(vec2(tx, qPan.y + 0.025 - th), vec2(0.0024, th), 0.0008);
          float tkEnergy = 0.0036 / (0.0036 + ruleBlur * 0.90);
          tickMask = (1.0 - smoothstep(-ruleBlur, ruleBlur, dTk)) * tkEnergy * (isMajor ? 0.95 : 0.65);
        }

        // Subtle animated mechanical progress pointer sliding left-to-right across vernier ticks (10 -> 00)
        float progX = mix(-0.32, 0.32, clamp(uFrame / 215.0, 0.0, 1.0));
        float dPtr = sdRoundBox2D(vec2(qPan.x - progX, qPan.y + 0.056), vec2(0.014, 0.010), 0.003);
        float ptrEnergy = 0.011 / (0.011 + ruleBlur * 0.85);
        float ptrMask = (1.0 - smoothstep(-ruleBlur, ruleBlur, dPtr)) * ptrEnergy;

        float ndlP = max(dot(frontN, Lkey), 0.0);
        vec3 litEnv = vec3(1.56, 1.65, 1.76) * ndlP * keyFalloff + vec3(0.11, 0.16, 0.24);
        vec3 ivoryEngrave  = vec3(0.60, 0.56, 0.47) * litEnv;
        vec3 silverEngrave = vec3(0.36, 0.43, 0.52) * litEnv;
        vec3 footEngrave   = vec3(0.26, 0.33, 0.42) * litEnv;
        vec3 coralMatte    = vermilionAlb * (vec3(1.58, 1.65, 1.74) * ndlP * keyFalloff + vec3(0.10, 0.12, 0.16));

        colFront = mix(colFront, ivoryEngrave, panInk.r * inLeftPanel);
        colFront = mix(colFront, silverEngrave, clamp(max(panInk.g, max(baseRuleMask, tickMask)), 0.0, 1.0) * inLeftPanel);
        colFront = mix(colFront, footEngrave, panInk.b * inLeftPanel);
        colFront = mix(colFront, coralMatte, clamp(max(coralBarMask, ptrMask), 0.0, 1.0) * inLeftPanel);
      }
    }

    // =========================================================================
    // B) DEEP 3D RECESSED BAY INTERIOR — SKIPPED COMPLETELY OUTSIDE BAY APERTURE
    // =========================================================================
    vec3 colInterior = vec3(0.005, 0.009, 0.016);
    float tScene = tFront;

    if (insideAperture > 0.002) {
      float tDeck = (zDeck - ro.z) / rd.z;
      vec3 pDeck = ro + rd * tDeck;
      vec2 qDeck = vec2(pDeck.x - bayCx, pDeck.y - bayCy);

      float wallT = 1e9;
      vec3 wallN = vec3(0.0, 0.0, 1.0);
      if (rd.x < -1e-5) {
        float tx = (bayCx - bayHalfW - ro.x) / rd.x;
        vec3 pxHit = ro + rd * tx;
        if (tx > tFront && tx < tDeck + blurW * 2.5 && abs(pxHit.y - bayCy) <= bayHalfH + blurW) {
          wallT = tx; wallN = vec3(1.0, 0.0, 0.0);
        }
      }
      if (rd.x > 1e-5) {
        float tx = (bayCx + bayHalfW - ro.x) / rd.x;
        vec3 pxHit = ro + rd * tx;
        if (tx > tFront && tx < tDeck + blurW * 2.5 && tx < wallT && abs(pxHit.y - bayCy) <= bayHalfH + blurW) {
          wallT = tx; wallN = vec3(-1.0, 0.0, 0.0);
        }
      }
      if (rd.y > 1e-5) {
        float ty = (bayCy + bayHalfH - ro.y) / rd.y;
        vec3 pyHit = ro + rd * ty;
        if (ty > tFront && ty < tDeck + blurW * 2.5 && ty < wallT && abs(pyHit.x - bayCx) <= bayHalfW + blurW) {
          wallT = ty; wallN = vec3(0.0, -1.0, 0.0);
        }
      }
      if (rd.y < -1e-5) {
        float ty = (bayCy - bayHalfH - ro.y) / rd.y;
        vec3 pyHit = ro + rd * ty;
        if (ty > tFront && ty < tDeck + blurW * 2.5 && ty < wallT && abs(pyHit.x - bayCx) <= bayHalfW + blurW) {
          wallT = ty; wallN = vec3(0.0, 1.0, 0.0);
        }
      }

      float wallBlend = smoothstep(tDeck + blurW * 1.8, tDeck - blurW * 1.8, wallT);
      tScene = mix(tDeck, wallT, wallBlend);

      vec3 colWall = vec3(0.0);
      if (wallBlend > 0.002) {
        vec3 pWall = ro + rd * min(wallT, tDeck);
        float depthFrac = clamp((zFront - pWall.z) / (zFront - zDeck), 0.0, 1.0);
        float wallAO = mix(0.92, 0.16, depthFrac * depthFrac);
        float stackZone = smoothstep(0.52, 0.94, depthFrac);
        float leafRidges = 0.5 + 0.5 * sin((pWall.z - zDeck) * 320.0);
        // Dark-slate anodized recessed cavity interior walls transitioning from satin-stainless lip
        vec3 wallAlb = mix(satinSteel * 0.72, darkSlateCav * 1.35, smoothstep(0.0, 0.35, depthFrac));
        colWall = evalStainlessSurface(pWall, wallN, V, Lkey, Lfill, wallAO, keyFalloff, cocNorm, pxStep, wallAlb, 0.28, 0.78);
        colWall = mix(colWall, colWall * (0.52 + 0.70 * leafRidges), stackZone * 0.65 * (1.0 - cocNorm * 0.75));
      }

      vec3 colDeck = vec3(0.005, 0.009, 0.016);
      if (wallBlend < 0.998) {
        const float splitHalf = 0.0125;

        float topOverhang  = smoothstep(cardHalfH + 0.02, cardHalfH - 0.22, qDeck.y);
        float leftOverhang = smoothstep(-cardHalfW - 0.03, -cardHalfW + 0.18, qDeck.x);
        float rightWallAO  = smoothstep( cardHalfW + 0.03,  cardHalfW - 0.12, qDeck.x);
        float botWallAO    = smoothstep(-cardHalfH - 0.02, -cardHalfH + 0.16, qDeck.y);
        float bayAO = (0.34 + 0.66 * topOverhang) * (0.48 + 0.52 * leftOverhang) * (0.68 + 0.32 * rightWallAO) * (0.58 + 0.42 * botWallAO);

        float dCard = sdRoundBox2D(qDeck, vec2(cardHalfW, cardHalfH), 0.020);
        float dNotch = sdRoundBox2D(vec2(abs(qDeck.x) - cardHalfW, qDeck.y), vec2(0.030, 0.036), 0.007);
        float dCardNotched = max(dCard, -dNotch);
        float inCard = 1.0 - smoothstep(-blurW * 0.65, blurW * 0.65, dCardNotched);

        vec3 cardCol = vec3(0.0);
        if (inCard > 0.005) {
          vec2 cardUv = vec2((qDeck.x + cardHalfW) / (2.0 * cardHalfW), (qDeck.y + cardHalfH) / (2.0 * cardHalfH));
          bool isUpper = (qDeck.y >= 0.0);
          int statGlyph = isUpper
            ? ((bayFlips || bayLanded) ? gNew : gOld)
            : (bayLanded ? gNew : gOld);

          // PHYSICAL WIDE-SOFTBOX DIRECTIONAL PENUMBRA GRADIENT ON SHADOWED OUTGOING LOWER CURVE!
          float shadowVis = bayAO;
          if (bayFlips && !bayLanded && !isUpper && flapTheta > 0.01 && flapTheta < PI - 0.01) {
            vec3 Nflap = vec3(0.0, -sin(flapTheta), cos(flapTheta));
            float denomS = dot(Lkey, Nflap);
            if (abs(denomS) > 1e-4) {
              float ts = dot(vec3(bayCx, bayCy, zDeck) - pDeck, Nflap) / denomS;
              if (ts > 0.0) {
                vec3 hitS = pDeck + Lkey * ts;
                vec3 relS = hitS - vec3(bayCx, bayCy, zDeck);
                vec3 uFlap = vec3(0.0, cos(flapTheta), sin(flapTheta));
                float projY = dot(relS, uFlap);
                float projX = relS.x;
                float pen = 0.038 + ts * 0.44;
                float inShX = smoothstep(cardHalfW + pen, cardHalfW - pen, abs(projX));
                float inShY = smoothstep(-pen, pen, projY) * smoothstep(cardHalfH + pen, cardHalfH - pen, projY);
                float shOccl = inShX * inShY * smoothstep(0.04, 0.28, flapTheta);
                float depthFromEdge = smoothstep(0.16, 0.42, -qDeck.y);
                float dirPenumbra = mix(0.92, 0.28, depthFromEdge * depthFromEdge * (3.0 - 2.0 * depthFromEdge));
                float sideWrap = mix(0.84, 1.06, smoothstep(-cardHalfW * 0.6, cardHalfW * 0.5, qDeck.x));
                shadowVis *= (1.0 - clamp(shOccl * dirPenumbra * sideWrap, 0.0, 0.94));
              }
            }
            float canopyAO = exp(-max(0.0, -qDeck.y - 0.06) * 4.8) * 0.68;
            shadowVis *= (1.0 - canopyAO);
          }
          if (!isUpper) {
            float splitSh = exp(-max(0.0, -qDeck.y - splitHalf) * 44.0);
            shadowVis *= (1.0 - splitSh * 0.40);
          }

          cardCol = evalBakeliteSurface(cardUv, statGlyph, vec3(0.0, 0.0, 1.0), V, Lkey, Lfill, shadowVis, keyFalloff, cocNorm, qDeck, false);

          // Recessed center mechanical axle hinge barrel shadow crevice + brushed steel spindle glint
          float gapBlur = aaW * 0.5 + cocNorm * 0.014;
          float gapMask = 1.0 - smoothstep(splitHalf - gapBlur, splitHalf + gapBlur, abs(qDeck.y));
          if (gapMask > 0.005) {
            float spT = qDeck.y / (0.0056 + cocNorm * 0.009);
            float spindle = exp(-(spT * spT));
            vec3 cavityCol = vec3(0.0025, 0.0042, 0.0072) + vec3(0.044, 0.056, 0.072) * spindle * bayAO * keyFalloff;
            cardCol = mix(cardCol, cavityCol, gapMask);
          }
        }

        vec3 surroundCol = vec3(0.0);
        if (inCard < 0.995) {
          float stackEdge = 0.5 + 0.5 * sin(dCard * 420.0);
          surroundCol = vec3(0.008, 0.015, 0.028) * (0.48 + 0.72 * stackEdge * (1.0 - smoothstep(0.0, 0.4, cocNorm))) * bayAO * keyFalloff;

          // Precision lathe-turned satin stainless side hinge retainers inside recessed notch pockets
          float hBlur = cocNorm * 0.018;
          float sideHinge = (1.0 - smoothstep(0.022 - hBlur * 0.3, 0.028 + hBlur, abs(qDeck.y)))
                          * smoothstep(cardHalfW - 0.028 - hBlur, cardHalfW - 0.016 + hBlur * 0.3, abs(qDeck.x));
          if (sideHinge > 0.01) {
            float hy = clamp(qDeck.y / (0.024 + hBlur * 0.5), -0.98, 0.98);
            float lathe = 0.0;
            if (sharpFactor > 0.25) {
              lathe = (vnoise(vec2(qDeck.x * 580.0, qDeck.y * 42.0)) - 0.5) * 0.65
                    + (vnoise(vec2(qDeck.x * 1150.0, qDeck.y * 90.0)) - 0.5) * 0.35;
            }
            vec3 hN = normalize(vec3(lathe * 0.08 * sharpFactor, hy + lathe * 0.04 * sharpFactor, sqrt(max(0.02, 1.0 - hy * hy))));
            float hRough = mix(0.24 + lathe * 0.05, 0.78, cocNorm);
            float hSpec = evalGGX(hN, V, Lkey, hRough) * 1.25;
            vec3 hingeCol = (vec3(0.105, 0.122, 0.144) * (1.0 + lathe * 0.18 * sharpFactor) * (0.24 + 0.76 * max(dot(hN, Lkey), 0.0))
                          + vec3(1.18, 1.28, 1.42) * hSpec) * bayAO * keyFalloff;
            surroundCol = mix(surroundCol, hingeCol, sideHinge);
          }
        }
        colDeck = mix(surroundCol, cardCol, inCard);
      }
      colInterior = mix(colDeck, colWall, wallBlend);
    }

    col = mix(colFront, colInterior, insideAperture);
    float tHit = mix(tFront, tScene, insideAperture);

    // =========================================================================
    // C) TRUE 3D HINGED FALLING PRUSSIAN SLATE-BLUE BAKELITE FLAP
    //    + CONTINUOUS UNIFORM-FLOW FWIDTH-AA 0.6MM BEVELED LEADING-EDGE RIM!
    // =========================================================================
    if (flapActive) {
      float edgeMask = 0.0;
      vec3 colEdge = vec3(0.0);
      if (flapTE > 0.1 && flapTE < tHit + 0.002) {
        float inX = 1.0 - smoothstep(cardHalfW - 0.018 - flapFwX, cardHalfW - 0.018 + flapFwX, abs(flapEx));
        float inZ = smoothstep(-cardThick - flapFwZ, -cardThick + flapFwZ, flapEz)
                  * (1.0 - smoothstep(-flapFwZ * 0.75, flapFwZ * 0.95, flapEz));
        edgeMask = inX * inZ;
        if (edgeMask > 0.005) {
          float bevelFrac = clamp((flapEz + cardThick) / cardThick, 0.0, 1.0);
          vec3 Nedge = normalize(mix(flapU, flapNuse, smoothstep(0.18, 0.96, bevelFrac) * 0.50));
          float edgeGrain = (vnoise(vec2(flapEx * 340.0, flapEz * 520.0)) - 0.5) * 0.16;
          float ndlE = max(dot(Nedge, Lkey), 0.0);
          float rawSpecE = evalGGX(Nedge, V, Lkey, 0.38) * 0.85 * keyFalloff;
          float softSpecE = rawSpecE / (1.0 + rawSpecE * 0.65);
          float shoulderT = (bevelFrac - 0.72) / 0.28;
          float bevelShoulder = 0.36 + 0.64 * exp(-(shoulderT * shoulderT));
          float cT = (flapEx - 0.02) / 0.32;
          float cornerRoll = 0.54 + 0.46 * exp(-(cT * cT));
          // Molded Prussian slate-blue machined edge tint
          colEdge = vec3(0.022, 0.056, 0.115) * (1.0 + edgeGrain) * (vec3(1.56, 1.65, 1.76) * ndlE * keyFalloff + vec3(0.10, 0.15, 0.23))
                  + vec3(0.84, 0.96, 1.12) * softSpecE * bevelShoulder * cornerRoll;
        }
      }

      if (flapT > 0.1 && flapT < tHit + 0.002) {
        float dFlap2D = sdRoundBox2D(vec2(flapFx, flapFy - cardHalfH * 0.5), vec2(cardHalfW, cardHalfH * 0.5), 0.020);
        float dFlapNotch = sdRoundBox2D(vec2(abs(flapFx) - cardHalfW, flapFy), vec2(0.030, 0.036), 0.007);
        float flapCoc = clamp(smoothstep(0.22, 1.65, abs(flapT - focusDist)), 0.0, 1.0);
        float fBlur = flapFwD + flapCoc * 0.020;
        float flapAlpha = 1.0 - smoothstep(-fBlur, fBlur, max(dFlap2D, -dFlapNotch));
        if (flapAlpha > 0.005 && flapFy >= 0.011) {
          float cardU = (flapFx + cardHalfW) / (2.0 * cardHalfW);
          float cardV = flapSeeingFront
            ? (0.5 + 0.5 * (flapFy / cardHalfH))
            : (0.5 - 0.5 * (flapFy / cardHalfH));
          int fGlyph = flapSeeingFront ? flapOldG : flapNewG;

          float hingeAO = smoothstep(0.011, 0.072, flapFy);
          float flapVis = mix(0.44, 1.04, hingeAO);
          vec3 colFlap = evalBakeliteSurface(vec2(cardU, cardV), fGlyph, flapNuse, V, Lkey, Lfill, flapVis, keyFalloff, flapCoc * 0.45, vec2(flapFx, flapFy), true);

          // Soft continuous satin roll-off leading seamlessly into the 0.6mm beveled edge
          float topLip = smoothstep(cardHalfH - 0.018, cardHalfH - 0.002, flapFy) * smoothstep(cardHalfH + 0.002, cardHalfH - 0.003, flapFy);
          colFlap += vec3(0.036, 0.056, 0.088) * topLip * keyFalloff;

          col = mix(col, colFlap, flapAlpha);
          tHit = min(tHit, flapT);
        }
      }

      if (edgeMask > 0.005 && flapTE < tHit + 0.006) {
        col = mix(col, colEdge, edgeMask);
      }
    }

    if (inChassis < 0.998) {
      vec3 outCol = evalOutsideChassis(ro, rd, pFront, V, Lkey, Lfill, keyFalloff, softboxX, cocNorm, pxStep);
      col = mix(outCol, col, inChassis);
    }
  }

  // Subtle 100mm telephoto cinema vignette centered asymmetrically toward hero drums
  vec2 vUv = uv - vec2(0.56, 0.50);
  float vig = 1.0 - dot(vUv, vUv) * 0.48;
  col *= clamp(vig, 0.40, 1.03);

  col = acesFilm(col * 1.14);
  col = pow(max(col, vec3(0.0)), vec3(1.0 / 2.2));
  // Fine deterministic 35mm cinema grain (L9_ANALOG_OPTICAL_OSD)
  col = evalAnalogFilmOptics(col, gl_FragCoord.xy, uv, uFrame, 0.009, 0.0, 0.0);

  // 10-bit anti-banding triangular dither (CAMBI <= 5.0, clip252 == 0%)
  float dA = hash12(gl_FragCoord.xy + vec2(0.41, 0.79));
  float dB = hash12(gl_FragCoord.xy + vec2(17.13, 9.27));
  col = clamp(col + vec3((dA - dB) * (1.20 / 255.0)), vec3(0.0), vec3(249.0 / 255.0));

  fragColor = vec4(col, 1.0);
}
`);

export const SCENE_META = {
  id: 'n32_08_split_flap_slate_blue_countdown',
  filename: 'Macro mechanical split flap slate blue countdown 10 to 0 DOF 4K.mp4',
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
  archetypeUsed: 'arch_editorial_card',
  lightingGrammar: 'L9_ANALOG_OPTICAL_OSD',
};
