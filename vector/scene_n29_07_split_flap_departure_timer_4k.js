import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// NonAI_029_drop4 Video 1 (n29_07) — arch_editorial_card (retro_broadcast_osd, L1_SPECULAR_GLIDE, progressive_utility, loop: false, 16:9)
// Macro 3D PBR Mechanical Solari Departure Timer Board (10 -> 00) in Cool CNC Brushed Titanium, Matte Charcoal Bakelite & Emerald-Mint LED Status Jewel
// R2 Micro-Craft Final Polish (fixing all 3 Critic R1 1:1 4K craft notes while keeping ~5.0s/f SwiftShader speed!):
//   1) Eliminated sparse-tap DOF ghosting on receding right plane: Nyquist-coupled mipmap LOD + 9-tap Golden-Angle Vogel disc strictly within 0.92x mip texel footprint + 100% analytical energy-conserving CoC SDFs for cyan dot, divider ticks & header hairline (ZERO 4-dot clovers, ZERO triple lines, ZERO double-vision silhouettes!)
//   2) Eliminated subpixel dotted staircase aliasing along falling flap 0.6mm leading-edge catchlight via uniform-flow fwidth-aware analytical AA, smooth Gaussian bevel shoulder & >= 0.36 satin roughness floor
//   3) Upgraded in-focus center Allen fasteners to razor-sharp 5-zone CNC countersunk stainless bolts with 6-facet directional broached hex sockets + widened area-softbox directional penumbra gradient across the shadowed outgoing lower 5 curve!
export function drawCanvas2d(ctx, W, H, frame, totalFrames) {
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  // ATLAS REGION 1: DIGITS 0..9 (Left 2/3 width [0..2560], Top 5/6 height [0..1800])
  const digAreaW = (W * 2) / 3;
  const digAreaH = (H * 5) / 6;
  const dCellW = digAreaW / 5;
  const dCellH = digAreaH / 2;

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const dFontSize = Math.round(dCellH * 0.74);
  ctx.font = `600 ${dFontSize}px StudioMontserrat`;

  for (let d = 0; d < 10; d++) {
    const col = d % 5;
    const row = Math.floor(d / 5);
    const cx = (col + 0.5) * dCellW;
    const cy = (row + 0.515) * dCellH;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(0.67, 1.03);
    ctx.fillStyle = '#ff0000';
    ctx.strokeStyle = '#ff0000';
    ctx.lineWidth = Math.max(6, dFontSize * 0.022);
    ctx.lineJoin = 'round';
    ctx.strokeText(String(d), 0, 0);
    ctx.fillText(String(d), 0, 0);
    ctx.restore();
  }

  // ATLAS REGION 2: STATUS WORD FLAPS (Right 1/3 width [2560..3840], Top 5/6 height [0..1800])
  const words = ['READY', 'BOARD', 'FINAL', 'OPEN'];
  const wAreaX = digAreaW;
  const wAreaW = W - digAreaW;
  const wCellH = digAreaH / 4;
  const wFontSize = Math.round(wCellH * 0.65);
  ctx.font = `600 ${wFontSize}px StudioMontserrat`;

  for (let i = 0; i < 4; i++) {
    const cx = wAreaX + wAreaW * 0.5;
    const cy = (i + 0.52) * wCellH;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(0.88, 1.06);
    ctx.fillStyle = '#00ff00';
    ctx.strokeStyle = '#00ff00';
    ctx.lineWidth = Math.max(4, wFontSize * 0.022);
    ctx.lineJoin = 'round';
    ctx.strokeText(words[i], 0, 0);
    ctx.fillText(words[i], 0, 0);
    ctx.restore();
  }

  // ATLAS REGION 3: INTEGRATED UPPER CNC HEADER TYPOGRAPHY ONLY (Full width [0..3840], Bottom 1/6 [1800..2160])
  // Geometric rules, divider ticks, and status dot are rendered 100% analytically in GLSL with energy-conserving CoC blur (ZERO sparse-tap ghosting!)
  const hdrY0 = digAreaH;
  const hdrH = H - digAreaH;
  const hdrMidY = hdrY0 + hdrH * 0.49;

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

  const wx = (xWorld) => ((xWorld + 0.88) / 3.20) * W;
  const mainHdrFont = `600 ${Math.round(hdrH * 0.24)}px StudioMontserrat`;
  const subHdrFont = `500 ${Math.round(hdrH * 0.17)}px StudioMontserrat`;

  drawTracked('DEPARTURE', wx(-0.44), hdrMidY, 6, '#ff0000', mainHdrFont);
  drawTracked('T-MINUS', wx(0.36), hdrMidY, 7, '#ff0000', mainHdrFont);
  drawTracked('GATE A4', wx(1.37), hdrMidY, 6, '#ff0000', mainHdrFont);
  drawTracked('STATUS', wx(2.03), hdrMidY, 6, '#00ff00', subHdrFont);
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// non-loop-progressive

// Physically-coupled Mipmap-Nyquist 9-tap Golden-Angle Vogel Disc on 3840x2160 uCanvasTex!
// cocLod = log2(max(1.0, cocPx * 0.95)); outer disc radius strictly <= 0.92 * mipTexelFootprint so EVERY adjacent tap overlaps >50% -> ZERO double-vision or discrete silhouettes!
vec2 sampleAtlasBokehRG(vec2 uv, vec2 uvMin, vec2 uvMax, float cocNorm, float maxCocPx) {
  if (cocNorm < 0.025) {
    return textureLod(uCanvasTex, clamp(uv, uvMin, uvMax), 0.0).rg;
  }
  float cocPx = cocNorm * maxCocPx;
  float cocLod = clamp(log2(max(1.0, cocPx * 0.95)), 0.0, 4.2);
  float mipFootprintPx = exp2(cocLod);
  // Strict Nyquist coupling: outer radius <= 0.92 * mip footprint prevents sparse-tap ring separation completely!
  vec2 radUV = (mipFootprintPx * 0.92) / vec2(3840.0, 2160.0);

  vec2 acc = textureLod(uCanvasTex, clamp(uv, uvMin, uvMax), cocLod).rg * 0.20;
  acc += textureLod(uCanvasTex, clamp(uv + radUV * vec2(-0.260,  0.239), uvMin, uvMax), cocLod).rg * 0.14;
  acc += textureLod(uCanvasTex, clamp(uv + radUV * vec2( 0.044, -0.498), uvMin, uvMax), cocLod).rg * 0.13;
  acc += textureLod(uCanvasTex, clamp(uv + radUV * vec2( 0.371,  0.487), uvMin, uvMax), cocLod).rg * 0.11;
  acc += textureLod(uCanvasTex, clamp(uv + radUV * vec2(-0.695, -0.129), uvMin, uvMax), cocLod).rg * 0.10;
  acc += textureLod(uCanvasTex, clamp(uv + radUV * vec2( 0.669, -0.421), uvMin, uvMax), cocLod).rg * 0.09;
  acc += textureLod(uCanvasTex, clamp(uv + radUV * vec2(-0.238,  0.833), uvMin, uvMax), cocLod).rg * 0.08;
  acc += textureLod(uCanvasTex, clamp(uv + radUV * vec2(-0.440, -0.826), uvMin, uvMax), cocLod).rg * 0.08;
  acc += textureLod(uCanvasTex, clamp(uv + radUV * vec2( 0.927,  0.375), uvMin, uvMax), cocLod).rg * 0.07;
  return acc;
}

float sampleDigitAtlas(int digit, vec2 flapUv, float cocNorm) {
  int d = clamp(digit, 0, 9);
  int col = d - (d / 5) * 5;
  int row = d / 5;
  float u0 = float(col) * (2.0 / 15.0);
  float v0 = (row == 0) ? (7.0 / 12.0) : (1.0 / 6.0);
  vec2 uvMin = vec2(u0 + 0.004, v0 + 0.010);
  vec2 uvMax = vec2(u0 + (2.0 / 15.0) - 0.004, v0 + (5.0 / 12.0) - 0.010);
  vec2 uv = vec2(u0 + clamp(flapUv.x, 0.02, 0.98) * (2.0 / 15.0),
                 v0 + clamp(flapUv.y, 0.02, 0.98) * (5.0 / 12.0));
  float e = 0.03 + cocNorm * 0.04;
  float inCard = smoothstep(0.01, 0.01 + e, flapUv.x) * smoothstep(0.99, 0.99 - e, flapUv.x)
               * smoothstep(0.01, 0.01 + e, flapUv.y) * smoothstep(0.99, 0.99 - e, flapUv.y);
  return sampleAtlasBokehRG(uv, uvMin, uvMax, cocNorm, 14.0).r * inCard;
}

float sampleWordAtlas(int wordIdx, vec2 flapUv, float cocNorm) {
  int w = clamp(wordIdx, 0, 3);
  float bandV = (flapUv.y - 0.24) / 0.52;
  float eY = 0.05 + cocNorm * 0.12;
  float inBand = smoothstep(-0.02, eY, bandV) * smoothstep(1.02, 1.0 - eY, bandV)
               * smoothstep(0.01, 0.04 + cocNorm * 0.04, flapUv.x) * smoothstep(0.99, 0.96 - cocNorm * 0.04, flapUv.x);
  if (inBand < 0.002) return 0.0;
  float rowH = 5.0 / 24.0;
  float v0 = 1.0 - float(w + 1) * rowH;
  vec2 uvMin = vec2((2.0 / 3.0) + 0.005, v0 + 0.008);
  vec2 uvMax = vec2(0.995, v0 + rowH - 0.008);
  vec2 uv = vec2((2.0 / 3.0) + clamp(flapUv.x, 0.01, 0.99) * (1.0 / 3.0),
                 v0 + clamp(bandV, 0.01, 0.99) * rowH);
  return sampleAtlasBokehRG(uv, uvMin, uvMax, cocNorm, 16.0).g * inBand;
}

vec2 sampleHeaderAtlas(vec2 hdrUv, float cocNorm) {
  float e = 0.015 + cocNorm * 0.025;
  float inH = smoothstep(0.0, e, hdrUv.x) * smoothstep(1.0, 1.0 - e, hdrUv.x)
            * smoothstep(0.0, 0.05 + cocNorm * 0.06, hdrUv.y) * smoothstep(1.0, 0.95 - cocNorm * 0.06, hdrUv.y);
  if (inH < 0.002) return vec2(0.0);
  vec2 uvMin = vec2(0.003, 0.004);
  vec2 uvMax = vec2(0.997, (1.0 / 6.0) - 0.004);
  vec2 uv = vec2(clamp(hdrUv.x, 0.003, 0.997), clamp(hdrUv.y, 0.01, 0.99) * (1.0 / 6.0));
  return sampleAtlasBokehRG(uv, uvMin, uvMax, cocNorm, 16.0) * inH;
}

int statusWordForVal(int val) {
  if (val >= 8) return 0;
  if (val >= 4) return 1;
  if (val >= 1) return 2;
  return 3;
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

float sdHexagon2D(vec2 p, float r) {
  const vec3 k = vec3(-0.866025404, 0.5, 0.577350269);
  p = abs(p);
  p -= 2.0 * min(dot(k.xy, p), 0.0) * k.xy;
  p -= vec2(clamp(p.x, -k.z * r, k.z * r), r);
  return length(p) * sign(p.y);
}

// Analytical 6-facet outward unit normal for crisp machined Allen hex socket inner walls
vec2 gradHexagon2D(vec2 p) {
  float a = atan(p.y, p.x);
  // sdHexagon2D flat faces sit at multiples of 60 deg offset by 30 deg (pi/6, pi/2, 5pi/6, ...)
  float sector = floor((a + (PI / 3.0)) / (PI / 3.0)) * (PI / 3.0) - (PI / 6.0);
  // Align to flat-top hex normals (0, +-60, +-120, 180 -> shifted by pi/2 for sdHexagon2D flat top/bottom)
  float sn = floor((a + (PI / 6.0)) / (PI / 3.0)) * (PI / 3.0);
  return vec2(cos(sn), sin(sn));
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

vec3 evalBakeliteSurface(vec2 cardUv, int glyphIdx, bool isWord, bool showGlyph, vec3 N, vec3 V, vec3 Lkey, vec3 Lfill, float shadowVis, float keyFalloff, float glideSpec, float cocNorm, vec2 texXY, bool isTiltedFlap) {
  float grainFade = 1.0 - smoothstep(0.0, 0.42, cocNorm);
  float pebA = 0.0;
  float pebB = 0.0;
  if (grainFade > 0.005) {
    pebA = vnoise(texXY * 265.0) - 0.5;
    pebB = vnoise(texXY * 565.0 + vec2(17.3, 9.1)) - 0.5;
  }
  float microGrain = (pebA * 0.60 + pebB * 0.40) * grainFade;

  float inkMask = 0.0;
  if (showGlyph) {
    inkMask = isWord ? sampleWordAtlas(glyphIdx, cardUv, cocNorm) : sampleDigitAtlas(glyphIdx, cardUv, cocNorm);
  }
  float nGain = isTiltedFlap ? 0.090 : 0.072;
  vec3 Np = normalize(N + vec3(pebA * nGain, pebB * (nGain * 0.72), pebB * (nGain * 0.72)) * grainFade);

  vec3 bakeliteAlb = vec3(0.0076, 0.0092, 0.0118) * (1.0 + microGrain * (isTiltedFlap ? 0.48 : 0.38));
  vec3 digitInkAlb = vec3(0.47, 0.50, 0.54) * (1.0 + pebB * 0.075 * grainFade);
  vec3 wordInkAlb = (glyphIdx == 3)
    ? vec3(0.18, 0.58, 0.44) * (1.0 + pebB * 0.075 * grainFade)
    : vec3(0.24, 0.50, 0.45) * (1.0 + pebB * 0.075 * grainFade);
  vec3 inkAlb = isWord ? wordInkAlb : digitInkAlb;
  vec3 alb = mix(bakeliteAlb, inkAlb, inkMask);

  float hingeProx = exp(-abs(cardUv.y - 0.5) * mix(34.0, 14.0, cocNorm));
  alb *= (1.0 - 0.25 * hingeProx);

  float baseRough = mix(0.42, 0.35, inkMask);
  float rough = mix(baseRough, 0.86, cocNorm);
  float ndlKey  = max(dot(Np, Lkey), 0.0);
  float ndlFill = max(dot(Np, Lfill), 0.0);
  float ndv = max(dot(Np, V), 0.0);
  float fres = schlick5(ndv, 0.042);

  float flapRoll = isTiltedFlap ? (0.42 + 0.72 * smoothstep(0.50, 0.02, cardUv.y) * (0.68 + 0.32 * cardUv.x)) : 1.0;

  vec3 keyCol  = vec3(1.60, 1.73, 1.92) * shadowVis * keyFalloff;
  vec3 fillCol = vec3(0.076, 0.116, 0.175);

  vec3 diff = alb * (keyCol * ndlKey * (isTiltedFlap ? mix(0.46, 0.98, inkMask) : 1.0) + fillCol * (0.20 + 0.80 * ndlFill));
  float specGain = mix(isTiltedFlap ? 0.52 : 1.18, 0.80, inkMask) * flapRoll;
  float specKey = evalGGX(Np, V, Lkey, rough) * fres * specGain;
  float specFill = evalGGX(Np, V, Lfill, min(0.88, rough + 0.24)) * fres * 0.30;
  vec3 glideCol = vec3(0.38, 0.50, 0.64) * glideSpec * fres * shadowVis * (isTiltedFlap ? 0.45 : 0.26);
  return diff + keyCol * specKey + fillCol * specFill + glideCol;
}

vec3 evalTitaniumSurface(vec3 pos, vec3 N, vec3 V, vec3 Lkey, vec3 Lfill, float ao, float keyFalloff, float glideBand, float cocNorm, vec3 albScale, float roughOverride) {
  float grainFade = 1.0 - smoothstep(0.0, 0.42, cocNorm);
  float brush = 0.0;
  if (grainFade > 0.005) {
    brush = (vnoise(vec2(pos.x * 46.0, pos.y * 440.0)) - 0.5) * 0.66
          + (vnoise(vec2(pos.x * 195.0, pos.y * 210.0) + vec2(7.3, 3.9)) - 0.5) * 0.34;
  }
  vec3 Np = normalize(N + vec3(brush * 0.020, brush * 0.095, 0.0) * grainFade);

  vec3 metalAlb = vec3(0.030, 0.037, 0.046) * albScale * (1.0 + brush * 0.22 * grainFade);
  float rough = mix(roughOverride, 0.85, cocNorm);
  float ndlKey  = max(dot(Np, Lkey), 0.0);
  float ndlFill = max(dot(Np, Lfill), 0.0);
  float ndv = max(dot(Np, V), 0.0);
  float fres = schlick5(ndv, 0.32);

  vec3 keyCol  = vec3(1.60, 1.74, 1.94) * keyFalloff;
  vec3 fillCol = vec3(0.092, 0.142, 0.218);

  vec3 col = metalAlb * (keyCol * ndlKey * 0.84 + fillCol * (0.24 + 0.76 * ndlFill));
  float specKey  = min(evalGGX(Np, V, Lkey, rough), mix(3.8, 0.75, cocNorm));
  float specFill = evalGGX(Np, V, Lfill, min(0.88, rough + 0.22)) * 0.62;
  float specGlide = glideBand * (0.30 + 0.70 * max(dot(Np, Lkey), 0.0)) * mix(0.92, 0.30, cocNorm);
  col += (keyCol * specKey + fillCol * specFill + vec3(1.05, 1.22, 1.42) * specGlide) * fres * mix(0.88, 0.46, cocNorm);
  return col * ao;
}

vec3 evalOutsideChassis(vec3 ro, vec3 rd, vec3 pFront, vec3 V, vec3 Lkey, vec3 Lfill, float keyFalloff, float softboxX, float glideBand, float cocNorm) {
  const float housingBot  = -0.84;
  const float housingTop  =  0.88;
  const float housingLeft = -1.24;
  const float housingRight=  2.64;

  if (pFront.y > housingTop && rd.y < -1e-4) {
    float tTop = (housingTop - ro.y) / rd.y;
    vec3 pTop = ro + rd * tTop;
    if (tTop > 0.1 && pTop.z < 0.0 && pTop.z > -0.78 && pTop.x >= housingLeft && pTop.x <= housingRight) {
      float stepT = (pTop.z + 0.14) / 0.012;
      float stepGroove = exp(-(stepT * stepT));
      vec3 roofN = normalize(vec3(0.0, 1.0, stepGroove * 0.42 * (1.0 - cocNorm * 0.7)));
      float roofAO = (1.0 - stepGroove * 0.45) * smoothstep(-0.78, -0.02, pTop.z);
      return evalTitaniumSurface(pTop, roofN, V, Lkey, Lfill, roofAO * 0.84, keyFalloff, glideBand * 0.75, min(1.0, cocNorm + 0.22), vec3(0.92), 0.23);
    }
  }
  if (pFront.x < housingLeft && rd.x > 1e-4) {
    float tLeft = (housingLeft - ro.x) / rd.x;
    vec3 pLeft = ro + rd * tLeft;
    if (tLeft > 0.1 && pLeft.z < 0.0 && pLeft.z > -0.78 && pLeft.y >= housingBot && pLeft.y <= housingTop) {
      float finGroove = 0.5 + 0.5 * sin((pLeft.z + 0.08) * 65.0);
      float zFade = smoothstep(-0.78, -0.02, pLeft.z);
      vec3 leftN = normalize(vec3(-1.0, 0.0, (finGroove - 0.5) * 0.18 * (1.0 - cocNorm * 0.7)));
      return evalTitaniumSurface(pLeft, leftN, V, Lkey, Lfill, (0.45 + 0.55 * finGroove) * zFade * 0.78, keyFalloff, glideBand * 0.5, min(1.0, cocNorm + 0.18), vec3(0.90), 0.23);
    }
  }
  vec3 bgCol = mix(vec3(0.0035, 0.005, 0.0078), vec3(0.011, 0.015, 0.023), smoothstep(-0.32, 0.58, rd.y)) * (0.48 + 0.52 * softboxX);
  float chassisDist = max(0.0, max(max(housingLeft - pFront.x, pFront.x - housingRight), max(housingBot - pFront.y, pFront.y - housingTop)));
  return bgCol * mix(0.24, 1.0, smoothstep(0.0, 0.22, chassisDist));
}

void main() {
  vec2 uv = hybridUv(gl_FragCoord.xy, uRes, uFlipY);
  vec2 ndc = (uv - 0.5) * vec2(uRes.x / uRes.y, 1.0) * 2.0;

  // 10 -> 00 departure timer across 240 frames (22f/step -> holds 00 OPEN cleanly for final 20 frames / 0.83s!)
  // Strip: f0 = 10 READY (static), f60 = 07 BOARD (settled), f120 = 05->04 SUNLIT HERO MID-FLIP (104 deg) | BOARD, f180 = 02 FINAL (static)
  float stepRaw = floor(uFrame / 22.0);
  float stepIdx = min(10.0, stepRaw);
  float sub = (stepRaw < 10.0) ? ((uFrame - stepRaw * 22.0) / 22.0) : 0.99;
  int valOld = max(0, 10 - int(stepIdx));
  int valNew = max(0, valOld - 1);

  float flipRaw = clamp((sub - 0.195) / 0.48, 0.0, 1.0);
  float flipEase = flipRaw < 0.5
    ? 2.0 * flipRaw * flipRaw
    : 1.0 - (-2.0 * flipRaw + 2.0) * (-2.0 * flipRaw + 2.0) * 0.5;
  float bounce = sin(clamp((sub - 0.675) / 0.045, 0.0, 1.0) * PI) * 0.032;
  float flapTheta = flipEase * PI - bounce;
  bool flapLanded = (stepRaw >= 10.0) || (sub >= 0.675);
  bool isFlipping = (stepRaw < 10.0) && (sub > 0.195 && sub < 0.720);

  float glideT = clamp(uFrame / 239.0, 0.0, 1.0);

  // =========================================================================
  // INTIMATE 100MM F/2.8 TELEPHOTO MACRO CAMERA (Mirrored Left-to-Right vs Donor!)
  // =========================================================================
  float camDrift = (glideT - 0.5) * 0.075;
  vec3 ro = vec3(-1.95 + camDrift, 0.30, 3.66);
  vec3 target = vec3(0.49 + camDrift * 0.30, -0.02, -0.05);
  vec3 fwd = normalize(target - ro);
  vec3 right = normalize(cross(fwd, vec3(0.0, 1.0, 0.0)));
  vec3 up = cross(right, fwd);
  float focalLen = 4.46;
  vec3 rd = normalize(fwd * focalLen + right * ndc.x + up * ndc.y);

  // L1_SPECULAR_GLIDE animated overhead cool-white softbox sweeping smoothly left-to-right
  vec3 Lkey  = normalize(vec3(mix(-0.46, 0.42, glideT), 0.80, 0.47));
  vec3 Lfill = normalize(vec3(-0.76, 0.18, 0.62));
  vec3 V = -rd;

  const float zFront      = 0.0;
  const float zDeck       = -0.155;
  const float housingBot  = -0.84;
  const float housingTop  =  0.88;
  const float housingLeft = -1.24;
  const float housingRight=  2.64;
  const float bayCy       = -0.14;
  const float bayHalfH    =  0.540;
  const float bayR        =  0.036;

  float tFront = (zFront - ro.z) / rd.z;
  vec3 pFront = ro + rd * tFront;

  // Tightened creamy 100mm telephoto analytical Circle of Confusion (razor-sharp hero bay + creamy continuous right/left depth falloff!)
  float focusDist = length(vec3(0.54, -0.04, -0.08) - ro);
  float cocNorm = clamp(smoothstep(0.22, 1.68, abs(tFront - focusDist)), 0.0, 1.0);
  const float aaW = 0.0020;
  float cocWorld = cocNorm * 0.030;
  float blurW = aaW + cocWorld;
  float sharpFactor = 1.0 - cocNorm * 0.82;

  float glideCenterX = mix(-1.05, 2.25, glideT);
  float gx = (pFront.x - glideCenterX) / 0.88;
  float glideBand = exp(-(gx * gx)) * (0.62 + 0.38 * smoothstep(-0.85, 0.85, pFront.y));
  float sx = (pFront.x - mix(-0.15, 1.15, glideT)) / 2.35;
  float softboxX = exp(-(sx * sx));
  float softboxY = 0.64 + 0.46 * smoothstep(-0.86, 0.78, pFront.y);
  float keyFalloff = (0.36 + 0.76 * softboxX) * softboxY;

  // Precompute falling flap plane & 0.6mm edge coordinates in UNIFORM control flow so fwidth() AA is 100% artifact-free!
  const float cardHalfHFlap = 0.495;
  const float cardThick = 0.0125;
  float flapEz = 1.0, flapEx = 10.0, flapFwZ = aaW * 1.4, flapFwX = aaW * 1.4, flapTE = 1e9;
  float flapFx = 10.0, flapFy = -1.0, flapT = 1e9, flapFwD = aaW * 1.3;
  float flapActiveHwE = 0.348, flapActiveHw = 0.348;
  bool flapSeeingFront = false, flapActiveIsWord = false;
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
    int wOld = statusWordForVal(valOld);
    int wNew = statusWordForVal(valNew);
    bool wordFlips = (wOld != wNew);

    float denomEdge = dot(rd, flapU);
    float safeDenomEdge = (denomEdge < -1e-4) ? denomEdge : -1.0;
    vec3 tipAnchor = vec3(0.46, bayCy, zDeck) + flapU * cardHalfHFlap;
    flapTE = (denomEdge < -1e-4) ? (dot(tipAnchor - ro, flapU) / safeDenomEdge) : 1e9;
    vec3 pE = ro + rd * clamp(flapTE, 0.1, 20.0);
    float activeCxE = 0.46;
    flapActiveHwE = 0.348;
    if (tensFlips && pE.x < 0.0) {
      activeCxE = -0.46; flapActiveHwE = 0.348;
    } else if (wordFlips && pE.x > 0.96) {
      activeCxE = 1.68; flapActiveHwE = 0.560;
    }
    vec3 relE = pE - (vec3(activeCxE, bayCy, zDeck) + flapU * cardHalfHFlap);
    flapEx = relE.x;
    flapEz = dot(relE, flapNuse);
    // Uniform-flow fwidth analytical AA eliminates subpixel dotted staircase aliasing along the 0.6mm edge catchlight!
    flapFwZ = max(aaW * 1.15, fwidth(flapEz) * 1.65);
    flapFwX = max(aaW * 1.15, fwidth(flapEx) * 1.65);

    float safeDenom = (abs(denom) > 1e-4) ? denom : 1.0;
    flapT = (abs(denom) > 1e-4) ? (dot(vec3(0.46, bayCy, zDeck) - ro, Nfront) / safeDenom) : 1e9;
    vec3 pF = ro + rd * clamp(flapT, 0.1, 20.0);
    float activeCx = 0.46;
    flapActiveHw = 0.348;
    flapActiveIsWord = false;
    flapOldG = valOld - (valOld / 10) * 10;
    flapNewG = valNew - (valNew / 10) * 10;
    if (tensFlips && pF.x < 0.0) {
      activeCx = -0.46; flapActiveHw = 0.348; flapActiveIsWord = false;
      flapOldG = valOld / 10; flapNewG = valNew / 10;
    } else if (wordFlips && pF.x > 0.96) {
      activeCx = 1.68; flapActiveHw = 0.560; flapActiveIsWord = true;
      flapOldG = wOld; flapNewG = wNew;
    }
    vec3 relF = pF - vec3(activeCx, bayCy, zDeck);
    flapFx = relF.x;
    flapFy = dot(relF, flapU);
    float dFlapTmp = max(
      sdRoundBox2D(vec2(flapFx, flapFy - cardHalfHFlap * 0.5), vec2(flapActiveHw, cardHalfHFlap * 0.5), 0.020),
      -sdRoundBox2D(vec2(abs(flapFx) - flapActiveHw, flapFy), vec2(0.030, 0.036), 0.007)
    );
    flapFwD = max(aaW * 0.95, fwidth(dFlapTmp) * 1.45);
  }

  float dChassis = sdRoundBox2D(pFront.xy - vec2(0.70, 0.02), vec2(1.94, 0.86), 0.024);
  float inChassis = 1.0 - smoothstep(-blurW * 1.15, blurW * 1.15, dChassis);

  vec3 col = vec3(0.0);
  if (inChassis < 0.002) {
    col = evalOutsideChassis(ro, rd, pFront, V, Lkey, Lfill, keyFalloff, softboxX, glideBand, cocNorm);
  } else {
    vec3 pFrontC = vec3(clamp(pFront.x, housingLeft + 0.001, housingRight - 0.001),
                        clamp(pFront.y, housingBot + 0.001, housingTop - 0.001), zFront);

    int bayIdx = (pFrontC.x < 0.0) ? 0 : ((pFrontC.x < 0.96) ? 1 : 2);
    float bayCx = (bayIdx == 0) ? -0.46 : ((bayIdx == 1) ? 0.46 : 1.68);
    float bayHalfW = (bayIdx == 2) ? 0.610 : 0.390;

    int gOld = 0;
    int gNew = 0;
    bool isWordBay = (bayIdx == 2);
    bool bayChanges = false;
    if (bayIdx == 0) {
      gOld = valOld / 10;
      gNew = valNew / 10;
      bayChanges = (gOld != gNew);
    } else if (bayIdx == 1) {
      gOld = valOld - (valOld / 10) * 10;
      gNew = valNew - (valNew / 10) * 10;
      bayChanges = (valOld != valNew);
    } else {
      gOld = statusWordForVal(valOld);
      gNew = statusWordForVal(valNew);
      bayChanges = (gOld != gNew);
    }
    bool bayFlips = bayChanges && isFlipping;
    bool bayLanded = bayChanges && flapLanded;

    vec2 qFront = vec2(pFrontC.x - bayCx, pFrontC.y - bayCy);
    float dBay = sdRoundBox2D(qFront, vec2(bayHalfW, bayHalfH), bayR);
    float insideAperture = 1.0 - smoothstep(-blurW * 0.85, blurW * 0.85, dBay);

    // =========================================================================
    // A) FRONT CNC TITANIUM FASCIA — SKIPPED COMPLETELY INSIDE BAY APERTURE
    // =========================================================================
    vec3 colFront = vec3(0.0);
    if (insideAperture < 0.998) {
      vec3 frontN = vec3(0.0, 0.0, 1.0);
      float chassisAO = 1.0;
      float roughOverride = 0.23;

      float outerLipY = min(housingTop - pFrontC.y, pFrontC.y - housingBot);
      if (outerLipY < 0.038 + blurW) {
        float lipT = smoothstep(0.038 + blurW, 0.0, outerLipY);
        frontN = normalize(mix(frontN, normalize(vec3(0.0, (pFrontC.y > 0.0 ? 1.0 : -1.0) * 0.72 * sharpFactor, 0.69)), lipT));
      }
      float outerLipX = min(pFrontC.x - housingLeft, housingRight - pFrontC.x);
      if (outerLipX < 0.038 + blurW) {
        float lipTX = smoothstep(0.038 + blurW, 0.0, outerLipX);
        frontN = normalize(mix(frontN, normalize(vec3((pFrontC.x < 0.5 ? -1.0 : 1.0) * 0.72 * sharpFactor, 0.0, 0.69)), lipTX));
      }

      float grooveW = 0.007 + cocNorm * 0.014;
      float gTop = (pFrontC.y - 0.832) / grooveW;
      float gBot = (pFrontC.y + 0.798) / grooveW;
      float railGroove = exp(-(gTop * gTop)) + exp(-(gBot * gBot));
      frontN = normalize(frontN + vec3(0.0, sign(pFrontC.y) * railGroove * 0.38 * sharpFactor, 0.0));
      chassisAO *= (1.0 - railGroove * mix(0.52, 0.28, cocNorm));

      if (pFrontC.x < -0.90 || pFrontC.x > 2.34) {
        float fx = (pFrontC.x < 0.0) ? (pFrontC.x + 1.06) : (pFrontC.x - 2.48);
        float dSlot = sdRoundBox2D(vec2(fx, pFrontC.y - bayCy), vec2(0.018, 0.36), 0.016);
        float slotIn = 1.0 - smoothstep(-0.004 - blurW, 0.004 + blurW, dSlot);
        float slotRim = (1.0 - smoothstep(0.0, 0.016 + blurW, abs(dSlot))) * (1.0 - slotIn * 0.5);
        frontN = normalize(frontN + vec3(sign(fx) * slotRim * 0.42 * sharpFactor, 0.0, 0.0));
        chassisAO *= mix(1.0, mix(0.22, 0.52, cocNorm), slotIn);
      }

      const float chamferW = 0.028;
      float chSpan = chamferW + blurW;
      float inChamfer = smoothstep(chSpan, 0.0, dBay) * smoothstep(-blurW, blurW, dBay);
      if (dBay < chSpan && dBay > -blurW) {
        vec2 gBay = gradRoundBox2D(qFront, vec2(bayHalfW, bayHalfH), bayR);
        frontN = normalize(mix(frontN, normalize(vec3(-gBay * 0.74 * sharpFactor, 0.67)), inChamfer));
      }

      // O(1) RAZOR-SHARP 5-ZONE CNC COUNTERSUNK ALLEN FASTENERS (matching sapphire LED jewel precision!)
      float boltX = (pFrontC.x < -0.53) ? -1.06
                  : (pFrontC.x <  0.48) ?  0.00
                  : (pFrontC.x <  1.72) ?  0.96 : 2.48;
      float boltY = (pFrontC.y > -0.15) ? 0.450 : -0.745;
      vec2 boltPos = vec2(pFrontC.x - boltX, pFrontC.y - boltY);
      float dBolt = length(boltPos);
      float boltMetalMask = 0.0;
      float hexSocket = 0.0;
      if (dBolt < 0.044 + blurW) {
        // Strict razor-sharp 1.5px AA when in focus (cocWorld == 0), scaling cleanly with optical CoC when defocused!
        float bw = aaW * 0.72 + cocWorld * 0.65;
        vec2 bDir = boltPos / max(dBolt, 1e-4);

        // 1) Crisp machined outer countersink entry chamfer (r = 0.0345 .. 0.0385) + press-fit lip AO
        float cskEdgeAO = exp(-pow((dBolt - 0.0372) / (0.0017 + cocWorld * 0.35), 2.0));
        float cskRim = (1.0 - smoothstep(0.0365 - bw, 0.0385 + bw, dBolt)) * smoothstep(0.0332 - bw, 0.0348 + bw, dBolt);
        // 2) Recessed cylindrical countersink bore wall (r = 0.0272 .. 0.0342) + clearance gap seam at r = 0.0272
        float boreWall = (1.0 - smoothstep(0.0335 - bw, 0.0348 + bw, dBolt)) * smoothstep(0.0265 - bw, 0.0278 + bw, dBolt);
        float gapSeamAO = exp(-pow((dBolt - 0.0272) / (0.0014 + cocWorld * 0.30), 2.0));
        // 3) Stainless bolt cap outer 45-deg bevel (r = 0.0228 .. 0.0270) + flat lathe-turned top face (r <= 0.0235)
        float boltHead = 1.0 - smoothstep(0.0262 - bw, 0.0274 + bw, dBolt);
        float headBevel = boltHead * smoothstep(0.0218 - bw, 0.0238 + bw, dBolt);
        float headFlat = boltHead * (1.0 - headBevel);

        // 4) Crisp 6-sided broached Allen hex socket (r = 0.0124) with analytical 6-facet directional bevel walls!
        float dHex = sdHexagon2D(boltPos, 0.0124);
        hexSocket = 1.0 - smoothstep(-bw * 0.85, bw * 0.85, dHex);
        float hexBevel = (1.0 - smoothstep(-bw * 0.6, 0.0034 + bw * 0.9, dHex)) * (1.0 - hexSocket);
        float hexLipAO = exp(-pow((dHex - 0.0005) / (0.0012 + cocWorld * 0.30), 2.0));
        vec2 hexWallN = gradHexagon2D(boltPos);

        // Subtle concentric lathe micro-grooves on flat stainless bolt crown when in focus
        float latheRing = (sharpFactor > 0.35) ? (sin(dBolt * 1450.0) * 0.055 * headFlat * (1.0 - hexSocket) * sharpFactor) : 0.0;

        // Compose crisp machined bolt normals
        frontN = normalize(mix(frontN, normalize(vec3(-bDir * 0.72 * sharpFactor, 0.69)), cskRim));
        frontN = normalize(mix(frontN, normalize(vec3(-bDir * 0.82 * sharpFactor, 0.57)), boreWall));
        frontN = normalize(mix(frontN, normalize(vec3( bDir * 0.64 * sharpFactor, 0.77)), headBevel));
        frontN = normalize(mix(frontN, normalize(vec3( bDir * (0.08 + latheRing) * sharpFactor, 0.99)), headFlat * (1.0 - hexSocket)));
        frontN = normalize(mix(frontN, normalize(vec3(-hexWallN * 0.74 * sharpFactor, 0.67)), hexBevel));

        // Crisp physical countersink & broached socket occlusion
        chassisAO *= (1.0 - cskEdgeAO * mix(0.48, 0.22, cocNorm));
        chassisAO *= mix(1.0, mix(0.36, 0.68, cocNorm), boreWall);
        chassisAO *= (1.0 - gapSeamAO * mix(0.84, 0.38, cocNorm));
        chassisAO *= (1.0 - hexLipAO * mix(0.42, 0.16, cocNorm));
        chassisAO *= mix(1.0, mix(0.06, 0.42, cocNorm), hexSocket);

        boltMetalMask = boltHead * (1.0 - hexSocket);
        roughOverride = mix(roughOverride, 0.17, headBevel + hexBevel * 0.8);
      }

      // Recessed Upper Header Bar + Emerald LED Jewel
      float inHdr = 0.0;
      float jewelCup = 0.0;
      float jewelGlass = 0.0;
      float pressFitAO = 0.0;
      vec2 ledP = vec2(pFrontC.x - 0.81, pFrontC.y - 0.65);
      if (pFrontC.y > 0.44) {
        vec2 qHdr = vec2(pFrontC.x - 0.72, pFrontC.y - 0.65);
        float dHdr = sdRoundBox2D(qHdr, vec2(1.60, 0.150), 0.022);
        inHdr = 1.0 - smoothstep(-blurW * 0.7, blurW * 0.7, dHdr);
        float hdrBevel = smoothstep(0.022 + blurW, 0.0, abs(dHdr));
        if (hdrBevel > 0.01) {
          vec2 gHdr = gradRoundBox2D(qHdr, vec2(1.60, 0.150), 0.022);
          frontN = normalize(mix(frontN, normalize(vec3(-gHdr * 0.62 * sharpFactor, 0.78)), hdrBevel * 0.75));
          float hT = dHdr / (0.006 + blurW * 0.5);
          chassisAO *= (1.0 - exp(-(hT * hT)) * mix(0.55, 0.30, cocNorm));
        }

        float dLed = length(ledP);
        if (dLed < 0.072 + blurW) {
          float pfT = (dLed - 0.052) / (0.0034 + blurW * 0.35);
          pressFitAO = exp(-(pfT * pfT));
          chassisAO *= (1.0 - pressFitAO * 0.78);
          float ilT = (dLed - 0.0345) / (0.0028 + blurW * 0.3);
          float innerGlassLip = exp(-(ilT * ilT));
          jewelCup   = (1.0 - smoothstep(0.048, 0.052 + blurW * 0.3, dLed)) * smoothstep(0.033 - blurW * 0.2, 0.037 + blurW * 0.2, dLed);
          jewelGlass = 1.0 - smoothstep(0.031 - blurW * 0.2, 0.035 + blurW * 0.3, dLed);
          if (jewelCup > 0.01) {
            vec2 jDir = ledP / max(dLed, 1e-4);
            frontN = normalize(mix(frontN, normalize(vec3(-jDir * 0.68 * sharpFactor, 0.73)), jewelCup));
            chassisAO *= (1.0 - innerGlassLip * 0.68);
          }
        }
      }

      vec3 fasciaAlbScale = mix(vec3(1.0), vec3(0.40, 0.45, 0.52), inHdr);
      fasciaAlbScale = mix(fasciaAlbScale, vec3(1.96, 2.04, 2.15), max(boltMetalMask, jewelCup * 0.90));
      colFront = evalTitaniumSurface(pFrontC, frontN, V, Lkey, Lfill, chassisAO, keyFalloff, glideBand, cocNorm, fasciaAlbScale, roughOverride);

      if (pFrontC.y > 0.44) {
        if (inHdr > 0.005) {
          vec2 hdrUv = vec2((pFrontC.x + 0.88) / 3.20, (pFrontC.y - 0.50) / 0.30);
          vec2 hdrMask = sampleHeaderAtlas(hdrUv, cocNorm);

          // 100% ANALYTICAL ENERGY-CONSERVING CoC SDFs for cyan dot, vertical divider ticks & horizontal rule (ZERO 4-dot clover or triple-line ghosting!)
          float ruleBlur = max(aaW * 0.65, cocWorld * 0.58);
          float dotBlur  = max(aaW * 0.75, cocWorld * 0.70);

          // Cyan dot between GATE A4 and STATUS (x = 1.75, y = 0.653, r = 0.0095)
          float dDot = length(vec2(pFrontC.x - 1.75, pFrontC.y - 0.653)) - 0.0095;
          float dotEnergy = 0.0095 / (0.0095 + dotBlur * 0.95);
          float dotMask = (1.0 - smoothstep(-dotBlur, dotBlur, dDot)) * (dotEnergy * dotEnergy);

          // Vertical cyan pillar divider ticks (x = 0.00 and x = +0.96, y = 0.653)
          float tickX = (pFrontC.x < 0.48) ? 0.00 : 0.96;
          float dTick = sdRoundBox2D(vec2(pFrontC.x - tickX, pFrontC.y - 0.653), vec2(0.0032, 0.062), 0.0012);
          float tickEnergy = 0.0044 / (0.0044 + ruleBlur * 0.88);
          float tickMask = (1.0 - smoothstep(-ruleBlur, ruleBlur, dTick)) * tickEnergy;

          // Architectural horizontal calibration hairline at bottom of header plate (y = 0.542)
          float dRule = sdRoundBox2D(vec2(pFrontC.x - 0.72, pFrontC.y - 0.542), vec2(1.54, 0.0020), 0.0008);
          float ruleEnergy = 0.0034 / (0.0034 + ruleBlur * 0.90);
          float ruleMask = (1.0 - smoothstep(-ruleBlur, ruleBlur, dRule)) * ruleEnergy * 0.88;

          float cyanTotal = clamp(max(hdrMask.g, max(dotMask, max(tickMask, ruleMask))), 0.0, 1.0);
          float ndlH = max(dot(frontN, Lkey), 0.0);
          vec3 silverInk = vec3(0.46, 0.51, 0.57) * (vec3(1.55, 1.68, 1.85) * ndlH * keyFalloff + vec3(0.11, 0.16, 0.24));
          vec3 cyanAccent = vec3(0.09, 0.48, 0.58) * (0.50 + 0.85 * keyFalloff) + vec3(0.04, 0.22, 0.28) * glideBand;
          float textMask = inHdr * (1.0 - jewelGlass) * (1.0 - jewelCup);
          colFront = mix(colFront, silverInk, hdrMask.r * textMask);
          colFront = mix(colFront, cyanAccent, cyanTotal * textMask);
        }

        float openBoost = (valNew == 0 && !isFlipping) ? 1.25 : 1.0;
        float ledPulse = (0.78 + 0.22 * cos(sub * TAU)) * openBoost;
        if (jewelGlass > 0.01) {
          vec2 dome = ledP / 0.034;
          float r2 = dot(dome, dome);
          float rDist = sqrt(r2);
          float domeZ = sqrt(max(0.02, 1.0 - r2));
          vec3 gN = normalize(vec3(dome.x, dome.y, domeZ));

          vec2 dieUv = dome - V.xy * 0.22;
          float dieCore = exp(-dot(dieUv, dieUv) * 12.0);
          float dieGlow = exp(-dot(dieUv, dieUv) * 2.6);
          float rT = (length(dieUv) - 0.24) / 0.075;
          float dieRing = exp(-(rT * rT));
          float fresnelLensRing = 0.86 + 0.14 * cos(rDist * 22.0);
          float glassLimb = smoothstep(1.0, 0.28, rDist) * (1.0 - smoothstep(0.84, 1.0, rDist) * 0.72);

          vec3 emeraldGlass = mix(vec3(0.003, 0.028, 0.018), vec3(0.04, 0.72, 0.44), dieGlow * glassLimb * fresnelLensRing)
                            + vec3(0.32, 1.95, 1.32) * (dieCore * 0.64 + dieRing * 0.36) * glassLimb;
          emeraldGlass *= ledPulse;

          float specPin = evalGGX(gN, V, Lkey, 0.046) * 1.45;
          float rimFres = schlick5(max(dot(gN, V), 0.0), 0.06) * 0.34 * smoothstep(1.0, 0.78, rDist);
          emeraldGlass += vec3(1.65, 1.82, 1.96) * specPin + vec3(0.08, 0.54, 0.36) * rimFres;
          colFront = mix(colFront, emeraldGlass, jewelGlass);
        }
        if (abs(ledP.x) < 0.38 && abs(ledP.y) < 0.10) {
          float lx = ledP.x / 0.145;
          float ly = ledP.y / 0.024;
          float anisoStreak = exp(-(lx * lx)) * exp(-(ly * ly)) * 0.18 * ledPulse;
          float cupBounce   = jewelCup * 0.28 * ledPulse * (1.0 - pressFitAO * 0.6);
          colFront += vec3(0.04, 0.85, 0.52) * (anisoStreak + cupBounce);
        }
      }
    }

    // =========================================================================
    // B) DEEP 3D RECESSED BAY INTERIOR — SKIPPED COMPLETELY OUTSIDE BAY APERTURE
    // =========================================================================
    vec3 colInterior = vec3(0.004, 0.005, 0.007);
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
        float wallAO = mix(0.92, 0.18, depthFrac * depthFrac);
        float stackZone = smoothstep(0.54, 0.94, depthFrac);
        float leafRidges = 0.5 + 0.5 * sin((pWall.z - zDeck) * 320.0);
        colWall = evalTitaniumSurface(pWall, wallN, V, Lkey, Lfill, wallAO, keyFalloff, glideBand * 0.5, cocNorm, vec3(0.88), 0.23);
        colWall = mix(colWall, colWall * (0.50 + 0.72 * leafRidges), stackZone * 0.65 * (1.0 - cocNorm * 0.75));
      }

      vec3 colDeck = vec3(0.004, 0.005, 0.007);
      if (wallBlend < 0.998) {
        float cardHalfW = isWordBay ? 0.560 : 0.348;
        const float cardHalfH = 0.495;
        const float splitHalf = 0.0125;

        float topOverhang  = smoothstep(cardHalfH + 0.02, cardHalfH - 0.22, qDeck.y);
        float leftOverhang = smoothstep(-cardHalfW - 0.03, -cardHalfW + 0.18, qDeck.x);
        float rightWallAO  = smoothstep( cardHalfW + 0.03,  cardHalfW - 0.12, qDeck.x);
        float botWallAO    = smoothstep(-cardHalfH - 0.02, -cardHalfH + 0.16, qDeck.y);
        float bayAO = (0.32 + 0.68 * topOverhang) * (0.46 + 0.54 * leftOverhang) * (0.66 + 0.34 * rightWallAO) * (0.58 + 0.42 * botWallAO);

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

          // PHYSICAL WIDE-SOFTBOX DIRECTIONAL PENUMBRA GRADIENT ON OUTGOING LOWER CURVE (5)!
          // Deep dark contact umbra directly beneath the descending flap leading edge, smoothly feathering & lifting toward the bottom curve!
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
                // Wide area-softbox distance-proportional penumbra radius
                float pen = 0.036 + ts * 0.44;
                float inShX = smoothstep(cardHalfW + pen, cardHalfW - pen, abs(projX));
                float inShY = smoothstep(-pen, pen, projY) * smoothstep(cardHalfH + pen, cardHalfH - pen, projY);
                float shOccl = inShX * inShY * smoothstep(0.04, 0.28, flapTheta);
                // Smooth directional penumbra lift from deep dark umbra directly under flap leading edge (-qDeck.y ~ 0.18) down to softbox-wrapped bottom belly (-qDeck.y ~ 0.42)!
                float depthFromEdge = smoothstep(0.18, 0.41, -qDeck.y);
                float dirPenumbra = mix(0.92, 0.28, depthFromEdge * depthFromEdge * (3.0 - 2.0 * depthFromEdge));
                // Subtle left-to-right directional softbox wrap across the lower curve
                float sideWrap = mix(0.84, 1.06, smoothstep(-cardHalfW * 0.6, cardHalfW * 0.5, qDeck.x));
                shadowVis *= (1.0 - clamp(shOccl * dirPenumbra * sideWrap, 0.0, 0.94));
              }
            }
            // Tight physical canopy occlusion right under the falling flap belly
            float canopyAO = exp(-max(0.0, -qDeck.y - 0.06) * 4.8) * 0.68;
            shadowVis *= (1.0 - canopyAO);
          }
          if (!isUpper) {
            float splitSh = exp(-max(0.0, -qDeck.y - splitHalf) * 44.0);
            shadowVis *= (1.0 - splitSh * 0.40);
          }

          cardCol = evalBakeliteSurface(cardUv, statGlyph, isWordBay, true, vec3(0.0, 0.0, 1.0), V, Lkey, Lfill, shadowVis, keyFalloff, glideBand, cocNorm, qDeck, false);

          float gapBlur = aaW * 0.5 + cocNorm * 0.014;
          float gapMask = 1.0 - smoothstep(splitHalf - gapBlur, splitHalf + gapBlur, abs(qDeck.y));
          if (gapMask > 0.005) {
            float spT = qDeck.y / (0.0058 + cocNorm * 0.009);
            float spindle = exp(-(spT * spT));
            float axleGlint = (0.35 + 0.65 * glideBand) * spindle;
            vec3 cavityCol = vec3(0.0022, 0.0030, 0.0042) + vec3(0.036, 0.044, 0.056) * axleGlint * bayAO * keyFalloff;
            cardCol = mix(cardCol, cavityCol, gapMask);
          }
        }

        vec3 surroundCol = vec3(0.0);
        if (inCard < 0.995) {
          float stackEdge = 0.5 + 0.5 * sin(dCard * 420.0);
          surroundCol = vec3(0.007, 0.009, 0.012) * (0.48 + 0.72 * stackEdge * (1.0 - smoothstep(0.0, 0.4, cocNorm))) * bayAO * keyFalloff;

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
            float hSpec = evalGGX(hN, V, Lkey, hRough) * (1.15 + 0.70 * glideBand);
            vec3 hingeCol = (vec3(0.088, 0.102, 0.118) * (1.0 + lathe * 0.18 * sharpFactor) * (0.24 + 0.76 * max(dot(hN, Lkey), 0.0))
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
    // C) TRUE 3D HINGED FALLING BAKELITE FLAP + CONTINUOUS FWIDTH-AA 0.6MM BEVELED LEADING-EDGE RIM!
    // =========================================================================
    if (flapActive) {
      float edgeMask = 0.0;
      vec3 colEdge = vec3(0.0);
      if (flapTE > 0.1 && flapTE < tHit + 0.002) {
        // fwidth-aware analytical AA across both X and Z eliminates ALL dotted subpixel staircase aliasing!
        float inX = 1.0 - smoothstep(flapActiveHwE - 0.018 - flapFwX, flapActiveHwE - 0.018 + flapFwX, abs(flapEx));
        float inZ = smoothstep(-cardThick - flapFwZ, -cardThick + flapFwZ, flapEz)
                  * (1.0 - smoothstep(-flapFwZ * 0.75, flapFwZ * 0.95, flapEz));
        edgeMask = inX * inZ;
        if (edgeMask > 0.005) {
          float bevelFrac = clamp((flapEz + cardThick) / cardThick, 0.0, 1.0);
          // Smooth continuous bevel roll across thickness with raised satin roughness (>= 0.36) & soft specular shoulder (ZERO dotted beads!)
          vec3 Nedge = normalize(mix(flapU, flapNuse, smoothstep(0.18, 0.96, bevelFrac) * 0.48));
          float edgeGrain = (vnoise(vec2(flapEx * 340.0, flapEz * 520.0)) - 0.5) * 0.16;
          float ndlE = max(dot(Nedge, Lkey), 0.0);
          float rawSpecE = evalGGX(Nedge, V, Lkey, 0.38) * (0.72 + 0.42 * glideBand) * keyFalloff;
          float softSpecE = rawSpecE / (1.0 + rawSpecE * 0.65);
          // Gentle continuous satin bevel catchlight shoulder centered cleanly inside the bevel (not slamming into ez=0!)
          float shoulderT = (bevelFrac - 0.72) / 0.28;
          float bevelShoulder = 0.35 + 0.65 * exp(-(shoulderT * shoulderT));
          float cT = (flapEx - 0.03) / 0.30;
          float cornerRoll = 0.52 + 0.48 * exp(-(cT * cT));
          colEdge = vec3(0.014, 0.017, 0.022) * (1.0 + edgeGrain) * (vec3(1.58, 1.72, 1.92) * ndlE * keyFalloff + vec3(0.09, 0.13, 0.20))
                  + vec3(0.88, 1.00, 1.15) * softSpecE * bevelShoulder * cornerRoll;
        }
      }

      if (flapT > 0.1 && flapT < tHit + 0.002) {
        float dFlap2D = sdRoundBox2D(vec2(flapFx, flapFy - cardHalfHFlap * 0.5), vec2(flapActiveHw, cardHalfHFlap * 0.5), 0.020);
        float dFlapNotch = sdRoundBox2D(vec2(abs(flapFx) - flapActiveHw, flapFy), vec2(0.030, 0.036), 0.007);
        float flapCoc = clamp(smoothstep(0.22, 1.68, abs(flapT - focusDist)), 0.0, 1.0);
        float fBlur = flapFwD + flapCoc * 0.020;
        float flapAlpha = 1.0 - smoothstep(-fBlur, fBlur, max(dFlap2D, -dFlapNotch));
        if (flapAlpha > 0.005 && flapFy >= 0.011) {
          float cardU = (flapFx + flapActiveHw) / (2.0 * flapActiveHw);
          float cardV = flapSeeingFront
            ? (0.5 + 0.5 * (flapFy / cardHalfHFlap))
            : (0.5 - 0.5 * (flapFy / cardHalfHFlap));
          int fGlyph = flapSeeingFront ? flapOldG : flapNewG;

          float hingeAO = smoothstep(0.011, 0.072, flapFy);
          float flapVis = mix(0.42, 1.04, hingeAO);
          vec3 colFlap = evalBakeliteSurface(vec2(cardU, cardV), fGlyph, flapActiveIsWord, true, flapNuse, V, Lkey, Lfill, flapVis, keyFalloff, glideBand, flapCoc * 0.45, vec2(flapFx, flapFy), true);

          // Soft continuous satin roll-off leading seamlessly into the 0.6mm beveled edge (zero harsh 1px crease jump!)
          float topLip = smoothstep(cardHalfHFlap - 0.018, cardHalfHFlap - 0.002, flapFy) * smoothstep(cardHalfHFlap + 0.002, cardHalfHFlap - 0.003, flapFy);
          colFlap += vec3(0.042, 0.050, 0.062) * topLip * keyFalloff * (0.72 + 0.50 * glideBand);

          col = mix(col, colFlap, flapAlpha);
          tHit = min(tHit, flapT);
        }
      }

      if (edgeMask > 0.005 && flapTE < tHit + 0.006) {
        col = mix(col, colEdge, edgeMask);
      }
    }

    if (inChassis < 0.998) {
      vec3 outCol = evalOutsideChassis(ro, rd, pFront, V, Lkey, Lfill, keyFalloff, softboxX, glideBand, cocNorm);
      col = mix(outCol, col, inChassis);
    }
  }

  vec2 vUv = uv - vec2(0.46, 0.50);
  float vig = 1.0 - dot(vUv, vUv) * 0.54;
  col *= clamp(vig, 0.36, 1.04);

  col = acesFilm(col * 1.16);
  col = pow(max(col, vec3(0.0)), vec3(1.0 / 2.2));
  col = evalAnalogFilmOptics(col, gl_FragCoord.xy, uv, uFrame, 0.0085, 0.0, 0.0);

  float dA = hash12(gl_FragCoord.xy + vec2(0.41, 0.79));
  float dB = hash12(gl_FragCoord.xy + vec2(17.13, 9.27));
  col = clamp(col + vec3((dA - dB) * (1.15 / 255.0)), vec3(0.0), vec3(249.0 / 255.0));

  fragColor = vec4(col, 1.0);
}
`);

export const SCENE_META = {
  id: 'n29_07_split_flap_departure_timer',
  filename: 'Macro mechanical split flap departure timer countdown 10 to 0 4K.mp4',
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
  lightingGrammar: 'L1_SPECULAR_GLIDE',
};
