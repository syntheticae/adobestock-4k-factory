import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// NonAI_034_drop3 Video 2 (n34_06 / c34_10) — arch_editorial_card (retro_broadcast_osd, L9_ANALOG_OPTICAL_OSD, progressive_utility, loop: false, 16:9)
// Macro Mechanical Split-Flap Bronze Obsidian Countdown (10 -> 00) 4K
// Mutated >= 5/6 axes from v7_donor_flip_clock_macro (right-camera 00:10 gunmetal aluminum) & n29_07 (4-bay cool titanium departure board):
//   1) Silhouette/Layout: Sweeping LOWER-LEFT 105mm telephoto hero camera looking right-and-slightly-up at a monumental 2-bay studio timer (10 -> 00)
//      in left-center hero focus, flanked on the right by a recessed brushed antique-bronze chronometer plate (T-MINUS / SEC scale + warm tungsten ruby-amber pilot jewel)
//      receding into rich espresso-bronze telephoto bokeh.
//   2) Palette/Material: Warm Espresso-Obsidian molded Bakelite flaps + warm parchment-ivory StudioMontserrat numerals + brushed antique-bronze housing
//      & chamfered bronze hinge barrels (ZERO cool gunmetal/silver titanium, ZERO emerald LED).
//   3) Lighting: Upper-right warm studio softbox key raking across falling flap pebble grain & bronze bay chamfers + subtle cool-indigo left rim fill.
//   4) Micro-Craft: Mipmap-Nyquist-coupled 9-tap Golden-Angle Vogel Disc on uCanvasTex (zero clover/double-vision ghosting), analytical CoC-conserving SDF ticks,
//      uniform-flow fwidth leading-edge AA on 0.6mm Bakelite edge, Toksvig CoC roughness inflation, and 6-facet broached bronze Allen fasteners.
//   5) Kinematics: Crisp 10 -> 00 countdown (f0=10 stationary, f60=08 stationary, f120=06->05 67-deg heroic mid-flip, f180=03 stationary, f236..239=00) + smooth 105mm track glide.
export function drawCanvas2d(ctx, W, H, frame, totalFrames) {
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  // ATLAS REGION 1: DIGITS 0..9 (Left 2/3 [0..2560], Top 5/6 [0..1800], RED channel)
  const digAreaW = (W * 2) / 3;
  const digAreaH = (H * 5) / 6;
  const dCellW = digAreaW / 5;
  const dCellH = digAreaH / 2;

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const dFontSize = Math.round(dCellH * 0.73);
  ctx.font = `600 ${dFontSize}px StudioMontserrat`;

  for (let d = 0; d < 10; d++) {
    const col = d % 5;
    const row = Math.floor(d / 5);
    const cx = (col + 0.5) * dCellW;
    const cy = (row + 0.515) * dCellH;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(0.76, 1.04);
    ctx.fillStyle = '#ff0000';
    ctx.strokeStyle = '#ff0000';
    ctx.lineWidth = Math.max(7, dFontSize * 0.024);
    ctx.lineJoin = 'round';
    ctx.strokeText(String(d), 0, 0);
    ctx.fillText(String(d), 0, 0);
    ctx.restore();
  }

  // ATLAS REGION 2: RIGHT BRONZE CHRONOMETER PLATE LABELS (Right 1/3 [2560..3840], Top 5/6 [0..1800], GREEN channel)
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

  const pX = digAreaW + (W - digAreaW) * 0.5;
  drawTracked('SECONDS', pX, digAreaH * 0.24, 8, '#00ff00', `600 ${Math.round(digAreaH * 0.076)}px StudioMontserrat`);
  drawTracked('SYNC', pX, digAreaH * 0.77, 13, '#00ff00', `500 ${Math.round(digAreaH * 0.066)}px StudioMontserrat`);

  // ATLAS REGION 3: UPPER ENGRAVED HOUSING HEADER (Full width [0..3840], Bottom 1/6 [1800..2160], RED + GREEN channels)
  const hdrY0 = digAreaH;
  const hdrH = H - digAreaH;
  const hdrMidY = hdrY0 + hdrH * 0.50;
  // World x in [-1.65..+2.15] (span 3.80) mapped linearly to [0..W]
  const wx = (xWorld) => ((xWorld + 1.65) / 3.80) * W;
  const hdrMain = `600 ${Math.round(hdrH * 0.25)}px StudioMontserrat`;
  const hdrSub  = `500 ${Math.round(hdrH * 0.19)}px StudioMontserrat`;

  drawTracked('COUNTDOWN', wx(-0.08), hdrMidY, 10, '#ff0000', hdrMain);
  drawTracked('T-MINUS', wx(1.22), hdrMidY, 9, '#00ff00', hdrSub);
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// non-loop-progressive

// Mipmap-Nyquist-coupled 9-tap Golden-Angle Vogel Disc (radius <= 0.92 * exp2(cocLod) -> ZERO clover/double-vision ghosting!)
vec2 sampleAtlasBokehRG(vec2 uv, vec2 uvMin, vec2 uvMax, float cocNorm, float maxCocPx) {
  if (cocNorm < 0.025) {
    return textureLod(uCanvasTex, clamp(uv, uvMin, uvMax), 0.0).rg;
  }
  float cocPx = cocNorm * maxCocPx;
  float cocLod = clamp(log2(max(1.0, cocPx * 0.95)), 0.0, 4.2);
  float mipFootprintPx = exp2(cocLod);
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

float samplePlateAtlas(vec2 plateUv, float cocNorm) {
  float e = 0.03 + cocNorm * 0.06;
  float inP = smoothstep(0.0, e, plateUv.x) * smoothstep(1.0, 1.0 - e, plateUv.x)
            * smoothstep(0.0, e, plateUv.y) * smoothstep(1.0, 1.0 - e, plateUv.y);
  if (inP < 0.002) return 0.0;
  vec2 uvMin = vec2((2.0 / 3.0) + 0.006, (1.0 / 6.0) + 0.008);
  vec2 uvMax = vec2(0.994, 0.992);
  vec2 uv = vec2((2.0 / 3.0) + clamp(plateUv.x, 0.01, 0.99) * (1.0 / 3.0),
                 (1.0 / 6.0) + clamp(plateUv.y, 0.01, 0.99) * (5.0 / 6.0));
  return sampleAtlasBokehRG(uv, uvMin, uvMax, cocNorm, 16.0).g * inP;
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

vec2 gradHexagon2D(vec2 p) {
  float a = atan(p.y, p.x);
  float sn = floor((a + (PI / 6.0)) / (PI / 3.0)) * (PI / 3.0);
  return vec2(cos(sn), sin(sn));
}

float evalGGX(vec3 N, vec3 V, vec3 L, float rough) {
  vec3 H = normalize(V + L);
  float ndh = max(dot(N, H), 0.0);
  float ndl = max(dot(N, L), 0.0);
  float a = max(0.038, rough * rough);
  float a2 = a * a;
  float d = (ndh * ndh) * (a2 - 1.0) + 1.0;
  return (a2 / max(PI * d * d, 1e-5)) * ndl;
}

float schlick5(float ndv, float f0) {
  float m = clamp(1.0 - ndv, 0.0, 1.0);
  float m2 = m * m;
  return f0 + (1.0 - f0) * (m2 * m2 * m);
}

// Warm Espresso-Obsidian Molded Bakelite + Warm Parchment-Ivory Silkscreen Ink BRDF
vec3 evalBakeliteSurface(vec2 cardUv, int digit, bool showGlyph, vec3 N, vec3 V, vec3 Lkey, vec3 Lfill, float shadowVis, float keyFalloff, float cocNorm, vec2 texXY, bool isTiltedFlap) {
  float grainFade = 1.0 - smoothstep(0.0, 0.44, cocNorm);
  float pebA = 0.0;
  float pebB = 0.0;
  if (grainFade > 0.005) {
    pebA = vnoise(texXY * 260.0) - 0.5;
    pebB = vnoise(texXY * 555.0 + vec2(17.3, 9.1)) - 0.5;
  }
  float microGrain = (pebA * 0.60 + pebB * 0.40) * grainFade;

  float inkMask = showGlyph ? sampleDigitAtlas(digit, cardUv, cocNorm) : 0.0;
  float nGain = isTiltedFlap ? 0.088 : 0.070;
  vec3 Np = normalize(N + vec3(pebA * nGain, pebB * (nGain * 0.72), pebB * (nGain * 0.72)) * grainFade);

  // Rich warm espresso-obsidian Bakelite (stays deeply dark under key -> ZERO muddy flat taupe!)
  vec3 bakeliteAlb = vec3(0.0115, 0.0092, 0.0080) * (1.0 + microGrain * (isTiltedFlap ? 0.46 : 0.36));
  vec3 ivoryInkAlb = vec3(0.50, 0.45, 0.37) * (1.0 + pebB * 0.075 * grainFade);
  vec3 alb = mix(bakeliteAlb, ivoryInkAlb, inkMask);

  float hingeProx = exp(-abs(cardUv.y - 0.5) * mix(34.0, 14.0, cocNorm));
  alb *= (1.0 - 0.25 * hingeProx);

  float baseRough = mix(0.43, 0.36, inkMask);
  float rough = mix(baseRough, 0.86, cocNorm);
  float ndlKey  = max(dot(Np, Lkey), 0.0);
  float ndlFill = max(dot(Np, Lfill), 0.0);
  float ndv = max(dot(Np, V), 0.0);
  float fres = schlick5(ndv, 0.042);

  float flapRoll = isTiltedFlap ? (0.46 + 0.66 * smoothstep(0.50, 0.02, cardUv.y) * (0.70 + 0.30 * (1.0 - cardUv.x))) : 1.0;

  vec3 keyCol  = vec3(1.92, 1.62, 1.24) * shadowVis * keyFalloff;
  vec3 fillCol = vec3(0.088, 0.118, 0.175);
  vec3 deskBounce = vec3(0.24, 0.19, 0.13) * max(-Np.y, 0.0) * (isTiltedFlap ? 1.0 : 0.0) * keyFalloff;

  vec3 diff = alb * (keyCol * ndlKey * (isTiltedFlap ? mix(0.72, 0.98, inkMask) : 1.0) + fillCol * (0.24 + 0.76 * ndlFill) + deskBounce);
  float specGain = mix(isTiltedFlap ? 0.56 : 1.20, 0.82, inkMask) * flapRoll;
  float specKey  = evalGGX(Np, V, Lkey, rough) * fres * specGain;
  float specFill = evalGGX(Np, V, Lfill, min(0.88, rough + 0.24)) * fres * 0.34;
  return diff + keyCol * specKey + fillCol * specFill;
}

// Brushed Antique Espresso-Bronze Anodized Housing with Toksvig CoC Roughness Inflation
vec3 evalBronzeHousing(vec3 pos, vec3 N, vec3 V, vec3 Lkey, vec3 Lfill, float ao, float keyFalloff, float cocNorm, float plateTint) {
  float grainFade = 1.0 - smoothstep(0.0, 0.42, cocNorm);
  float brush = 0.0;
  if (grainFade > 0.005) {
    brush = (vnoise(vec2(pos.x * 54.0, pos.y * 420.0)) - 0.5) * 0.64
          + (vnoise(vec2(pos.x * 205.0, pos.y * 205.0) + vec2(8.3, 5.1)) - 0.5) * 0.36;
  }
  vec3 Np = normalize(N + vec3(brush * 0.020, brush * 0.078, 0.0) * grainFade);

  // Dark smoked espresso-bronze chassis vs satin brushed antique-bronze inlay plate
  vec3 chassisAlb = vec3(0.042, 0.031, 0.024);
  vec3 inlayAlb   = vec3(0.078, 0.056, 0.036);
  vec3 metalAlb   = mix(chassisAlb, inlayAlb, plateTint) * (1.0 + brush * 0.22 * grainFade);

  float rough = mix(mix(0.30, 0.25, plateTint), 0.84, cocNorm);
  float ndlKey  = max(dot(Np, Lkey), 0.0);
  float ndlFill = max(dot(Np, Lfill), 0.0);
  float ndv = max(dot(Np, V), 0.0);
  float fres = schlick5(ndv, mix(0.28, 0.46, plateTint));

  vec3 keyCol  = vec3(1.90, 1.58, 1.20) * keyFalloff;
  vec3 fillCol = vec3(0.095, 0.135, 0.220);

  vec3 col = metalAlb * (keyCol * ndlKey * 0.86 + fillCol * (0.22 + 0.78 * ndlFill));
  float specCap  = mix(3.6, 0.78, cocNorm);
  float specKey  = min(evalGGX(Np, V, Lkey, rough), specCap);
  float specFill = evalGGX(Np, V, Lfill, min(0.88, rough + 0.22)) * 0.62;
  vec3 specTint  = mix(vec3(1.18, 0.96, 0.74), vec3(1.38, 1.06, 0.68), plateTint);
  col += (keyCol * specKey * specTint + fillCol * specFill) * fres * mix(0.84, 0.48, cocNorm);
  return col * ao;
}

vec3 traceSplitFlapScene(vec3 ro, vec3 rd, int valOld, int valNew, float sub, float flapTheta, bool isFlipping, float cocNorm, float edgeFw) {
  vec3 Lkey  = normalize(vec3( 0.36, 0.68, 0.64));
  vec3 Lfill = normalize(vec3(-0.76, 0.14, 0.63));
  vec3 V = -rd;

  const float bayHalfW = 0.410;
  const float bayHalfH = 0.555;
  const float bayCy    = -0.045;
  const float bayR     = 0.036;
  const float zFront   = 0.0;
  const float zDeck    = -0.155;
  const float housingBot = -0.785;
  const float housingTop =  0.885;

  float tFront = (zFront - ro.z) / rd.z;
  vec3 pFront = ro + rd * tFront;

  // Soft studio softbox falloff centered over the two hero bays & antique-bronze chronometer plate
  float softboxX = exp(-pow((pFront.x - 0.18) / 2.35, 2.0));
  float softboxY = 0.64 + 0.46 * smoothstep(-0.82, 0.72, pFront.y);
  float keyFalloff = (0.36 + 0.76 * softboxX) * softboxY;

  if (pFront.y > housingTop || pFront.y < housingBot) {
    if (pFront.y > housingTop && rd.y < -1e-4) {
      float tTop = (housingTop - ro.y) / rd.y;
      vec3 pTop = ro + rd * tTop;
      if (tTop > 0.1 && pTop.z < 0.0 && pTop.z > -0.76) {
        float stepGroove = exp(-pow((pTop.z + 0.14) / 0.012, 2.0));
        vec3 roofN = normalize(vec3(0.0, 1.0, stepGroove * 0.42));
        float roofAO = (1.0 - stepGroove * 0.44) * smoothstep(-0.76, -0.02, pTop.z);
        return evalBronzeHousing(pTop, roofN, V, Lkey, Lfill, roofAO * 0.84, keyFalloff, min(1.0, cocNorm + 0.25), 0.15);
      }
    }
    if (pFront.y < housingBot && rd.y > 1e-4) {
      float tBot = (housingBot - ro.y) / rd.y;
      vec3 pBot = ro + rd * tBot;
      if (tBot > 0.1 && pBot.z < 0.0 && pBot.z > -0.68) {
        vec3 botN = vec3(0.0, -1.0, 0.0);
        float botAO = 0.42 * smoothstep(-0.68, -0.02, pBot.z);
        return evalBronzeHousing(pBot, botN, V, Lkey, Lfill, botAO, keyFalloff, min(1.0, cocNorm + 0.30), 0.10);
      }
    }
    vec3 bgCol = mix(vec3(0.006, 0.005, 0.0045), vec3(0.018, 0.014, 0.012), smoothstep(-0.35, 0.55, rd.y)) * (0.48 + 0.52 * softboxX);
    if (pFront.y < housingBot) {
      float deskAO = smoothstep(housingBot, housingBot - 0.18, pFront.y);
      bgCol = mix(vec3(0.0035, 0.003, 0.0028), bgCol * 0.72, deskAO);
    }
    return bgCol;
  }

  // Bay assignment: bay 0 (tens) at x=-0.58, bay 1 (ones) at x=+0.38; off-board dummy bays beyond left/right
  int bayIdx = (pFront.x < -0.10) ? 0 : 1;
  float bayCx = (bayIdx == 0) ? -0.58 : 0.38;
  bool inDigitRange = (pFront.x > -1.06 && pFront.x < 0.86);

  int dOld = (bayIdx == 0) ? (valOld / 10) : (valOld - (valOld / 10) * 10);
  int dNew = (bayIdx == 0) ? (valNew / 10) : (valNew - (valNew / 10) * 10);
  bool bayFlips = (dOld != dNew) && isFlipping;

  vec2 qFront = vec2(pFront.x - bayCx, pFront.y - bayCy);
  float dBay = inDigitRange ? sdRoundBox2D(qFront, vec2(bayHalfW, bayHalfH), bayR) : 1.0;

  const float aaW = 0.0022;
  float sharpFactor = 1.0 - clamp(cocNorm * 0.85, 0.0, 0.88);

  // =========================================================================
  // A) BRUSHED ANTIQUE-BRONZE HOUSING + UPPER HEADER + RIGHT CHRONOMETER PLATE + BROACHED HEX BOLTS
  // =========================================================================
  vec3 frontN = vec3(0.0, 0.0, 1.0);
  float chassisAO = 1.0;
  float plateTint = 0.0;

  // Top & bottom beveled housing lips
  float topLip = housingTop - pFront.y;
  if (topLip < 0.036) {
    frontN = normalize(mix(frontN, normalize(vec3(0.0, 0.72, 0.69)), smoothstep(0.036, 0.0, topLip)));
  }
  float botLip = pFront.y - housingBot;
  if (botLip < 0.036) {
    frontN = normalize(mix(frontN, normalize(vec3(0.0, -0.72, 0.69)), smoothstep(0.036, 0.0, botLip)));
  }

  // Analytical CoC-conserving horizontal machined grooves separating header bar (y=0.615) & bottom rail (y=-0.695)
  float grooveBlur = 0.0065 + cocNorm * 0.016;
  float gEnergy = 0.0065 / grooveBlur;
  float hdrGroove = exp(-pow((pFront.y - 0.615) / grooveBlur, 2.0)) * gEnergy;
  float botGroove = exp(-pow((pFront.y + 0.695) / grooveBlur, 2.0)) * gEnergy;
  frontN = normalize(frontN + vec3(0.0, (hdrGroove - botGroove) * 0.42 * sharpFactor, 0.0));
  chassisAO *= (1.0 - (hdrGroove + botGroove) * 0.52);

  // Recessed satin antique-bronze header strip (y in [0.62..0.85])
  if (pFront.y > 0.625 && pFront.y < 0.855) {
    plateTint = max(plateTint, 0.35 * smoothstep(0.625, 0.640, pFront.y) * smoothstep(0.855, 0.840, pFront.y));
  }

  // Chamfered aperture surround around the 2 digit bays
  const float chamferW = 0.030;
  float inChamfer = smoothstep(chamferW + aaW, 0.0, dBay) * smoothstep(-aaW, aaW, dBay);
  if (dBay > -aaW && dBay < chamferW + aaW) {
    vec2 gBay = gradRoundBox2D(qFront, vec2(bayHalfW, bayHalfH), bayR);
    frontN = normalize(mix(frontN, normalize(vec3(-gBay * 0.72 * sharpFactor, 0.69)), inChamfer));
    plateTint = mix(plateTint, 0.78, inChamfer);
  }

  // Right Recessed Brushed Antique-Bronze Chronometer Plate (center x=1.24, y=-0.045, half-size 0.33 x 0.545)
  vec2 qPlate = vec2(pFront.x - 1.24, pFront.y - bayCy);
  float dPlate = sdRoundBox2D(qPlate, vec2(0.325, 0.540), 0.034);
  float plateEdgeW = 0.024;
  float inPlateBevel = smoothstep(plateEdgeW + aaW, 0.0, abs(dPlate));
  float inPlateFace  = 1.0 - smoothstep(-aaW, aaW, dPlate);
  if (dPlate < plateEdgeW + aaW) {
    if (abs(dPlate) < plateEdgeW + aaW) {
      vec2 gP = gradRoundBox2D(qPlate, vec2(0.325, 0.540), 0.034);
      float sgnP = (dPlate >= 0.0) ? -1.0 : 1.0;
      frontN = normalize(mix(frontN, normalize(vec3(gP * sgnP * 0.55 * sharpFactor, 0.83)), inPlateBevel * 0.72));
      chassisAO *= (1.0 - exp(-pow(dPlate / (0.004 + cocNorm * 0.010), 2.0)) * 0.68);
    }
    plateTint = mix(plateTint, 0.96, inPlateFace);
  }

  // 6-Facet Broached CNC Bronze Allen Hex Fasteners (4 lower rail + 3 upper rail outside header text)
  float boltX = (pFront.x < -0.62) ? -1.14
              : (pFront.x <  0.38) ? -0.10
              : (pFront.x <  1.28) ?  0.85 : 1.66;
  bool isUpperBolt = (pFront.y > 0.0) && (abs(boltX + 0.10) > 0.2);
  float boltY = isUpperBolt ? 0.745 : -0.695;
  vec2 boltPos = vec2(pFront.x - boltX, pFront.y - boltY);
  float dBolt = length(boltPos);
  float boltWell   = 1.0 - smoothstep(0.036, 0.041, dBolt);
  float boltCollar = boltWell * smoothstep(0.028, 0.033, dBolt);
  float boltHead   = 1.0 - smoothstep(0.027, 0.031, dBolt);
  float dHex       = sdHexagon2D(boltPos, 0.014);
  float hexSocket  = 1.0 - smoothstep(-0.0014, 0.0014, dHex);
  float hexWall    = (1.0 - smoothstep(-0.0042, 0.0018, dHex)) * (1.0 - hexSocket);
  if (boltWell > 0.01) {
    vec2 bDir = boltPos / max(dBolt, 1e-4);
    vec2 hDir = gradHexagon2D(boltPos);
    frontN = normalize(mix(frontN, normalize(vec3(-bDir * 0.64 * sharpFactor, 0.77)), boltCollar));
    frontN = normalize(mix(frontN, normalize(vec3( bDir * 0.20 * sharpFactor, 0.98)), boltHead * (1.0 - hexSocket)));
    frontN = normalize(mix(frontN, normalize(vec3(-hDir * 0.72 * sharpFactor, 0.69)), hexWall));
    chassisAO *= mix(1.0, 0.52, boltCollar);
    chassisAO *= mix(1.0, 0.08, hexSocket);
    plateTint = mix(plateTint, 0.88, boltHead);
  }

  // Analytical CoC-conserving engraved vernier scale ticks + bezel circle on the right bronze chronometer plate
  float vernierMask = 0.0;
  float jewelCup = 0.0;
  float jewelGlass = 0.0;
  float pressFitAO = 0.0;
  float innerGlassLip = 0.0;
  float dJewel = length(qPlate);
  if (inPlateFace > 0.01) {
    // 12 radial engraved vernier tick marks at r in [0.135..0.185] around center jewel
    float angJ = atan(qPlate.y, qPlate.x);
    float sector = mod(angJ + PI / 12.0, PI / 6.0) - PI / 12.0;
    float arcDist = abs(sector) * max(dJewel, 0.08);
    float tickBlur = 0.0032 + cocNorm * 0.012;
    float tickLine = exp(-pow(arcDist / tickBlur, 2.0)) * (0.0032 / tickBlur)
                   * smoothstep(0.125, 0.138, dJewel) * smoothstep(0.195, 0.182, dJewel);
    // Fine engraved hairlines framing SECONDS & SYNC labels
    float hLineTop = exp(-pow((qPlate.y - 0.255) / tickBlur, 2.0)) * (0.0032 / tickBlur) * smoothstep(0.24, 0.20, abs(qPlate.x));
    float hLineBot = exp(-pow((qPlate.y + 0.255) / tickBlur, 2.0)) * (0.0032 / tickBlur) * smoothstep(0.24, 0.20, abs(qPlate.x));
    vernierMask = clamp(tickLine + hLineTop + hLineBot, 0.0, 1.0) * inPlateFace;

    // Domed warm tungsten ruby-amber glass pilot jewel seated in lathe-turned champagne-brass collar
    pressFitAO    = exp(-pow((dJewel - 0.104) / (0.0045 + cocNorm * 0.008), 2.0));
    innerGlassLip = exp(-pow((dJewel - 0.068) / (0.0038 + cocNorm * 0.006), 2.0));
    jewelCup   = (1.0 - smoothstep(0.098, 0.103, dJewel)) * smoothstep(0.066, 0.071, dJewel);
    jewelGlass = 1.0 - smoothstep(0.064, 0.069, dJewel);
    chassisAO *= (1.0 - pressFitAO * 0.78);
    if (jewelCup > 0.01) {
      vec2 jDir = qPlate / max(dJewel, 1e-4);
      frontN = normalize(mix(frontN, normalize(vec3(-jDir * 0.66 * sharpFactor, 0.75)), jewelCup));
      chassisAO *= (1.0 - innerGlassLip * 0.66);
      plateTint = mix(plateTint, 1.0, jewelCup);
    }
  }

  vec3 colFront = evalBronzeHousing(pFront, frontN, V, Lkey, Lfill, chassisAO, keyFalloff, cocNorm, plateTint);

  // Apply crisp engraved warm champagne-ivory typography on upper header & right chronometer plate
  if (pFront.y > 0.625 && pFront.y < 0.875) {
    vec2 hdrUv = vec2((pFront.x + 1.65) / 3.80, (pFront.y - 0.625) / 0.250);
    vec2 hSample = sampleHeaderAtlas(hdrUv, cocNorm);
    vec3 engraveMain = vec3(0.46, 0.39, 0.29) * keyFalloff;
    vec3 engraveSub  = vec3(0.56, 0.42, 0.24) * keyFalloff;
    colFront = mix(colFront, engraveMain, clamp(hSample.r * 0.88, 0.0, 1.0));
    colFront = mix(colFront, engraveSub,  clamp(hSample.g * 0.88, 0.0, 1.0));
  }
  if (inPlateFace > 0.01) {
    vec2 pUv = vec2((qPlate.x + 0.325) / 0.650, (qPlate.y + 0.540) / 1.080);
    float pTxt = samplePlateAtlas(pUv, cocNorm) * inPlateFace;
    colFront = mix(colFront, vec3(0.52, 0.43, 0.30) * keyFalloff, clamp((pTxt * 0.86 + vernierMask * 0.58), 0.0, 1.0));
  }

  // Translucent vintage domed ruby-amber glass pilot jewel + pulsing warm tungsten filament
  float jewelPulse = 0.78 + 0.22 * cos(sub * TAU);
  if (jewelGlass > 0.01) {
    vec2 dome = qPlate / 0.067;
    float r2 = dot(dome, dome);
    float rDist = sqrt(r2);
    float domeZ = sqrt(max(0.02, 1.0 - r2));
    vec3 gN = normalize(vec3(dome.x, dome.y, domeZ));

    vec2 filUv = dome - V.xy * 0.22;
    float filArc  = exp(-pow((length(filUv - vec2(0.0, -0.05)) - 0.20) / 0.08, 2.0)) * smoothstep(-0.20, 0.10, filUv.y);
    float filCore = exp(-dot(filUv, filUv) * 10.5);
    float filGlow = exp(-dot(filUv, filUv) * 2.4);
    float lensRing = 0.86 + 0.14 * cos(rDist * 20.0);
    float glassLimb = smoothstep(1.0, 0.28, rDist) * (1.0 - smoothstep(0.84, 1.0, rDist) * 0.74);

    vec3 rubyGlass = mix(vec3(0.042, 0.006, 0.002), vec3(0.95, 0.18, 0.018), filGlow * glassLimb * lensRing)
                   + vec3(2.35, 1.24, 0.30) * (filCore * 0.66 + filArc * 0.42) * glassLimb;
    rubyGlass *= jewelPulse;
    float specPin = evalGGX(gN, V, Lkey, mix(0.052, 0.34, cocNorm)) * mix(1.55, 0.55, cocNorm);
    float rimFres = pow(1.0 - max(dot(gN, V), 0.0), 4.0) * 0.30 * smoothstep(1.0, 0.78, rDist);
    rubyGlass += vec3(1.92, 1.72, 1.44) * specPin + vec3(0.70, 0.22, 0.04) * rimFres;
    colFront = mix(colFront, rubyGlass, jewelGlass);
  }
  float jewelBounce = (exp(-pow(dJewel / 0.135, 2.0)) * 0.18 + jewelCup * 0.28) * jewelPulse * inPlateFace * (1.0 - pressFitAO * 0.5);
  colFront += vec3(1.18, 0.34, 0.04) * jewelBounce;

  // =========================================================================
  // B) DEEP 3D RECESSED BAY INTERIOR (Walls + Stacked Card Deck + Recessed Split Gap + Outgoing Lower Digit)
  // =========================================================================
  vec3 colInterior = vec3(0.005, 0.004, 0.0038);
  float tScene = tFront;

  if (dBay < aaW * 1.5) {
    float tDeck = (zDeck - ro.z) / rd.z;
    vec3 pDeck = ro + rd * tDeck;
    vec2 qDeck = vec2(pDeck.x - bayCx, pDeck.y - bayCy);

    float wallT = 1e9;
    vec3 wallN = vec3(0.0, 0.0, 1.0);
    if (rd.x < -1e-5) {
      float tx = (bayCx - bayHalfW - ro.x) / rd.x;
      vec3 pxHit = ro + rd * tx;
      if (tx > tFront && tx < tDeck && abs(pxHit.y - bayCy) <= bayHalfH) {
        wallT = tx; wallN = vec3(1.0, 0.0, 0.0);
      }
    }
    if (rd.x > 1e-5) {
      float tx = (bayCx + bayHalfW - ro.x) / rd.x;
      vec3 pxHit = ro + rd * tx;
      if (tx > tFront && tx < tDeck && tx < wallT && abs(pxHit.y - bayCy) <= bayHalfH) {
        wallT = tx; wallN = vec3(-1.0, 0.0, 0.0);
      }
    }
    if (rd.y > 1e-5) {
      float ty = (bayCy + bayHalfH - ro.y) / rd.y;
      vec3 pyHit = ro + rd * ty;
      if (ty > tFront && ty < tDeck && ty < wallT && abs(pyHit.x - bayCx) <= bayHalfW) {
        wallT = ty; wallN = vec3(0.0, -1.0, 0.0);
      }
    }
    if (rd.y < -1e-5) {
      float ty = (bayCy - bayHalfH - ro.y) / rd.y;
      vec3 pyHit = ro + rd * ty;
      if (ty > tFront && ty < tDeck && ty < wallT && abs(pyHit.x - bayCx) <= bayHalfW) {
        wallT = ty; wallN = vec3(0.0, 1.0, 0.0);
      }
    }

    bool hitRecessWall = (wallT < tDeck);
    tScene = hitRecessWall ? wallT : tDeck;

    if (hitRecessWall) {
      vec3 pWall = ro + rd * wallT;
      float depthFrac = clamp((zFront - pWall.z) / (zFront - zDeck), 0.0, 1.0);
      float wallAO = mix(0.92, 0.18, depthFrac * depthFrac);
      float stackZone = smoothstep(0.54, 0.94, depthFrac);
      float leafRidges = 0.5 + 0.5 * sin((pWall.z - zDeck) * 320.0);
      colInterior = evalBronzeHousing(pWall, wallN, V, Lkey, Lfill, wallAO, keyFalloff, cocNorm, 0.25);
      colInterior = mix(colInterior, colInterior * (0.50 + 0.72 * leafRidges), stackZone * 0.65);
    } else {
      const float cardHalfW = 0.365;
      const float cardHalfH = 0.510;
      const float splitHalf = 0.0130;

      float topOverhang  = smoothstep(0.54, 0.28, qDeck.y);
      float rightOverhang = smoothstep(0.39, 0.20, qDeck.x);
      float leftWallAO   = smoothstep(-0.39, -0.26, qDeck.x);
      float botWallAO    = smoothstep(-0.54, -0.38, qDeck.y);
      float bayAO = (0.32 + 0.68 * topOverhang) * (0.44 + 0.56 * rightOverhang) * (0.68 + 0.32 * leftWallAO) * (0.58 + 0.42 * botWallAO);

      float dCard  = sdRoundBox2D(qDeck, vec2(cardHalfW, cardHalfH), 0.022);
      float dNotch = sdRoundBox2D(vec2(abs(qDeck.x) - cardHalfW, qDeck.y), vec2(0.032, 0.036), 0.008);
      float dCardNotched = max(dCard, -dNotch);
      float inCard = 1.0 - smoothstep(-aaW * 0.5, aaW * 0.5, dCardNotched);

      if (inCard > 0.005) {
        vec2 cardUv = vec2((qDeck.x + cardHalfW) / (2.0 * cardHalfW), (qDeck.y + cardHalfH) / (2.0 * cardHalfH));
        bool isUpper = (qDeck.y >= 0.0);
        int statDigit = isUpper ? (bayFlips ? dNew : dOld) : dOld;

        float shadowVis = bayAO;
        if (bayFlips && !isUpper && flapTheta > 0.02 && flapTheta < PI - 0.02) {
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
              float pen = 0.032 + ts * 0.28;
              float inShX = smoothstep(cardHalfW + pen, cardHalfW - pen, abs(projX));
              float inShY = smoothstep(-pen, pen, projY) * smoothstep(cardHalfH + pen, cardHalfH - pen, projY);
              float shOccl = inShX * inShY * smoothstep(0.04, 0.28, flapTheta);
              float bounceWrap = mix(0.86, 0.42, smoothstep(0.08, 0.48, -qDeck.y));
              shadowVis *= (1.0 - shOccl * bounceWrap);
            }
          }
          float canopyAO = exp(-max(0.0, -qDeck.y) * 5.0) * 0.60;
          shadowVis *= (1.0 - canopyAO);
        }
        if (!isUpper) {
          float splitSh = exp(-max(0.0, -qDeck.y - splitHalf) * 40.0);
          shadowVis *= (1.0 - splitSh * 0.40);
        }

        colInterior = evalBakeliteSurface(cardUv, statDigit, true, vec3(0.0, 0.0, 1.0), V, Lkey, Lfill, shadowVis, keyFalloff, cocNorm, qDeck, false);

        float gapMask = 1.0 - smoothstep(splitHalf - aaW * 0.5, splitHalf + aaW * 0.5, abs(qDeck.y));
        if (gapMask > 0.005) {
          float spindle = exp(-pow(qDeck.y / 0.006, 2.0));
          vec3 cavityCol = vec3(0.003, 0.0025, 0.0022) + vec3(0.032, 0.023, 0.015) * spindle * bayAO * keyFalloff;
          colInterior = mix(colInterior, cavityCol, gapMask);
        }
      } else {
        float stackEdge = 0.5 + 0.5 * sin(dCard * 420.0);
        colInterior = vec3(0.010, 0.0085, 0.0075) * (0.48 + 0.72 * stackEdge * (1.0 - cocNorm)) * bayAO * keyFalloff;

        // Circumferentially lathe-turned antique-bronze side hinge barrels
        float sideHinge = (1.0 - smoothstep(0.024, 0.030, abs(qDeck.y))) * smoothstep(cardHalfW - 0.030, cardHalfW - 0.018, abs(qDeck.x));
        if (sideHinge > 0.01) {
          float hy = clamp(qDeck.y / 0.026, -0.98, 0.98);
          float lathe = (vnoise(vec2(qDeck.x * 580.0, qDeck.y * 42.0)) - 0.5) * 0.65
                      + (vnoise(vec2(qDeck.x * 1150.0, qDeck.y * 90.0)) - 0.5) * 0.35;
          vec3 hN = normalize(vec3(lathe * 0.08 * sharpFactor, hy + lathe * 0.04 * sharpFactor, sqrt(max(0.02, 1.0 - hy * hy))));
          float hRough = mix(0.28 + lathe * 0.06, 0.76, cocNorm);
          float hSpec = evalGGX(hN, V, Lkey, hRough) * 1.15;
          vec3 hingeCol = (vec3(0.118, 0.082, 0.048) * (1.0 + lathe * 0.18 * sharpFactor) * (0.26 + 0.74 * max(dot(hN, Lkey), 0.0))
                        + vec3(1.38, 1.08, 0.72) * hSpec) * bayAO * keyFalloff;
          colInterior = mix(colInterior, hingeCol, sideHinge);
        }
      }
    }
  }

  float insideAperture = 1.0 - smoothstep(-aaW * 0.6, aaW * 0.6, dBay);
  vec3 col = mix(colFront, colInterior, insideAperture);
  float tHit = mix(tFront, tScene, insideAperture);

  // =========================================================================
  // C) TRUE 3D HINGED FALLING BAKELITE FLAP + 0.6MM EXTRUDED BEVELED LEADING EDGE (UNIFORM-FLOW FWIDTH AA!)
  // =========================================================================
  if (isFlipping && flapTheta > 0.015 && flapTheta < PI - 0.015) {
    const float cardHalfW = 0.365;
    const float cardHalfH = 0.510;
    const float cardThick = 0.0125;
    vec3 uFlap  = vec3(0.0,  cos(flapTheta), sin(flapTheta));
    vec3 Nfront = vec3(0.0, -sin(flapTheta), cos(flapTheta));
    float denom = dot(rd, Nfront);
    bool seeingFront = (denom < 0.0);
    vec3 Nuse = seeingFront ? Nfront : -Nfront;
    float edgeAA = max(aaW * 0.90, edgeFw * 1.45);

    // 1) Extruded 0.6mm leading-edge end-cap plane at tip fy == cardHalfH
    float denomEdge = dot(rd, uFlap);
    float tEdgeHit = 1e9;
    float edgeMask = 0.0;
    vec3 colEdge = vec3(0.0);
    if (denomEdge < -1e-4) {
      vec3 tipCenter = vec3(0.38, bayCy, zDeck) + uFlap * cardHalfH;
      float tE = dot(tipCenter - ro, uFlap) / denomEdge;
      vec3 pE = ro + rd * tE;
      float activeCxE = 0.38;
      if (valOld / 10 != valNew / 10 && abs(pE.x + 0.58) < abs(pE.x - 0.38)) activeCxE = -0.58;
      if (tE > 0.1 && tE < tHit + 0.002) {
        vec3 relE = pE - (vec3(activeCxE, bayCy, zDeck) + uFlap * cardHalfH);
        float ex = relE.x;
        float ez = dot(relE, Nuse);
        float inX = 1.0 - smoothstep(cardHalfW - 0.018 - edgeAA, cardHalfW - 0.018 + edgeAA, abs(ex));
        float inZ = smoothstep(-cardThick - edgeAA, -cardThick + edgeAA, ez) * (1.0 - smoothstep(-edgeAA, edgeAA, ez));
        edgeMask = inX * inZ;
        if (edgeMask > 0.005) {
          tEdgeHit = tE;
          float bevelFrac = clamp((ez + cardThick) / cardThick, 0.0, 1.0);
          vec3 Nedge = normalize(mix(uFlap, Nuse, smoothstep(0.45, 1.0, bevelFrac) * 0.48));
          float edgeGrain = (vnoise(vec2(ex * 360.0, ez * 580.0)) - 0.5) * 0.20;
          float ndlE = max(dot(Nedge, Lkey), 0.0);
          float specE = evalGGX(Nedge, V, Lkey, max(0.38, 0.38 + cocNorm * 0.30)) * 0.68 * keyFalloff;
          float cornerRoll = 0.48 + 0.52 * exp(-pow((ex + 0.04) / 0.28, 2.0));
          colEdge = vec3(0.018, 0.0145, 0.0125) * (1.0 + edgeGrain) * (vec3(1.85, 1.56, 1.22) * ndlE * keyFalloff + vec3(0.08, 0.11, 0.18))
                  + vec3(1.10, 0.94, 0.76) * specE * cornerRoll;
        }
      }
    }

    // 2) Main tilted Bakelite flap plane
    if (abs(denom) > 1e-4) {
      float tFlap = dot(vec3(0.38, bayCy, zDeck) - ro, Nfront) / denom;
      vec3 pF = ro + rd * tFlap;
      float activeCx = 0.38;
      int fOld = valOld - (valOld / 10) * 10;
      int fNew = valNew - (valNew / 10) * 10;
      if (valOld / 10 != valNew / 10 && abs(pF.x + 0.58) < abs(pF.x - 0.38)) {
        activeCx = -0.58;
        fOld = valOld / 10;
        fNew = valNew / 10;
      }
      if (tFlap > 0.1 && tFlap < tHit + 0.002) {
        vec3 rel = pF - vec3(activeCx, bayCy, zDeck);
        float fx = rel.x;
        float fy = dot(rel, uFlap);
        float dFlap2D = sdRoundBox2D(vec2(fx, fy - cardHalfH * 0.5), vec2(cardHalfW, cardHalfH * 0.5), 0.022);
        float dFlapNotch = sdRoundBox2D(vec2(abs(fx) - cardHalfW, fy), vec2(0.032, 0.036), 0.008);
        float flapAlpha = 1.0 - smoothstep(-edgeAA, edgeAA, max(dFlap2D, -dFlapNotch));
        if (flapAlpha > 0.005 && fy >= 0.012) {
          float cardU = (fx + cardHalfW) / (2.0 * cardHalfW);
          float cardV = seeingFront
            ? (0.5 + 0.5 * (fy / cardHalfH))
            : (0.5 - 0.5 * (fy / cardHalfH));
          int fDigit = seeingFront ? fOld : fNew;

          float hingeAO = smoothstep(0.012, 0.075, fy);
          float flapVis = mix(0.42, 1.02, hingeAO);
          vec3 colFlap = evalBakeliteSurface(vec2(cardU, cardV), fDigit, true, Nuse, V, Lkey, Lfill, flapVis, keyFalloff, cocNorm * 0.45, vec2(fx, fy), true);

          float topLip = smoothstep(cardHalfH - 0.012, cardHalfH, fy);
          colFlap += vec3(0.045, 0.038, 0.030) * topLip * keyFalloff;

          col = mix(col, colFlap, flapAlpha);
          tHit = min(tHit, tFlap);
        }
      }
    }

    if (edgeMask > 0.005 && tEdgeHit < tHit + 0.004) {
      col = mix(col, colEdge, edgeMask);
    }
  }

  return col;
}

void main() {
  vec2 uv = hybridUv(gl_FragCoord.xy, uRes, uFlipY);
  vec2 ndc = (uv - 0.5) * vec2(uRes.x / uRes.y, 1.0) * 2.0;

  // Precision 10 -> 00 countdown timing: f0=10 upright, f60=08 upright, f120=06->05 67-deg hero mid-flip, f180=03 upright, f236..239=00 upright
  const float startF = 16.0;
  const float stepF  = 22.0;
  int valOld = 10;
  int valNew = 10;
  float sub = 0.0;
  float flapTheta = 0.0;
  bool isFlipping = false;

  if (uFrame < startF) {
    valOld = 10; valNew = 10;
    sub = uFrame / startF;
  } else {
    float tCount = (uFrame - startF) / stepF;
    if (tCount >= 10.0) {
      valOld = 0; valNew = 0;
      sub = 0.0;
    } else {
      float stepIdx = floor(tCount);
      sub = fract(tCount);
      valOld = 10 - int(stepIdx);
      valNew = max(0, valOld - 1);
      float flipRaw = clamp((sub - 0.60) / 0.32, 0.0, 1.0);
      float flipEase = flipRaw < 0.5
        ? 2.0 * flipRaw * flipRaw
        : 1.0 - pow(-2.0 * flipRaw + 2.0, 2.0) * 0.5;
      float bounce = sin(clamp((sub - 0.92) / 0.07, 0.0, 1.0) * PI) * 0.038;
      flapTheta = flipEase * PI - bounce;
      isFlipping = (sub > 0.58 && sub < 0.99);
    }
  }

  // Sweeping lower-left 105mm telephoto macro camera gliding smoothly right across 10s
  float camDrift = (uFrame / 239.0 - 0.5) * 0.14;
  vec3 ro = vec3(-1.58 + camDrift, -0.14, 3.68);
  vec3 target = vec3(0.10 + camDrift * 0.35, 0.03, -0.05);
  vec3 fwd = normalize(target - ro);
  vec3 right = normalize(cross(fwd, vec3(0.0, 1.0, 0.0)));
  vec3 up = cross(right, fwd);
  float focalLen = 4.20;
  vec3 rdCenter = normalize(fwd * focalLen + right * ndc.x + up * ndc.y);

  // Uniform-flow plane intersection & CoC calculation
  float tPlaneEst = (-0.08 - ro.z) / rdCenter.z;
  vec3 pEst = ro + rdCenter * tPlaneEst;
  float edgeFw = length(fwidth(pEst.xy));
  float focusDist = length(vec3(0.28, -0.04, -0.08) - ro);
  float cocNorm = clamp(smoothstep(0.22, 1.52, abs(tPlaneEst - focusDist)), 0.0, 1.0);
  if (pEst.y > 0.885 || pEst.y < -0.785) cocNorm = max(cocNorm, 0.42);

  vec3 focusPt = ro + rdCenter * focusDist;
  float apertureR = cocNorm * 0.060;
  int tapCount = (cocNorm < 0.04) ? 1 : ((cocNorm < 0.38) ? 5 : 9);

  vec2 bayer = mod(floor(gl_FragCoord.xy), 2.0);
  float ang = (bayer.x * 0.25 + bayer.y * 0.5 + bayer.x * bayer.y * 0.125) * TAU;
  float ca = cos(ang), sa = sin(ang);
  mat2 rotA = mat2(ca, -sa, sa, ca);

  const vec2 disc[9] = vec2[](
    vec2( 0.000,  0.000),
    vec2( 0.520,  0.160),
    vec2(-0.520, -0.160),
    vec2(-0.160,  0.520),
    vec2( 0.160, -0.520),
    vec2( 0.866,  0.500),
    vec2(-0.866, -0.500),
    vec2(-0.500,  0.866),
    vec2( 0.500, -0.866)
  );

  vec3 col = vec3(0.0);
  for (int s = 0; s < 9; s++) {
    if (s >= tapCount) break;
    vec2 off = (s == 0) ? vec2(0.0) : ((rotA * disc[s]) * apertureR);
    vec3 roS = ro + right * off.x + up * off.y;
    vec3 rdS = (s == 0) ? rdCenter : normalize(focusPt - roS);
    col += traceSplitFlapScene(roS, rdS, valOld, valNew, sub, flapTheta, isFlipping, cocNorm, edgeFw);
  }
  col /= float(tapCount);

  vec2 vUv = uv - vec2(0.46, 0.50);
  float vig = 1.0 - dot(vUv, vUv) * 0.56;
  col *= clamp(vig, 0.36, 1.04);

  col = acesFilm(col * 1.15);
  col = pow(max(col, vec3(0.0)), vec3(1.0 / 2.2));
  col = evalAnalogFilmOptics(col, gl_FragCoord.xy, uv, uFrame, 0.010, 0.0, 0.0);

  float dA = hash12(gl_FragCoord.xy + vec2(0.41, 0.79));
  float dB = hash12(gl_FragCoord.xy + vec2(17.13, 9.27));
  col = clamp(col + vec3((dA - dB) * (1.15 / 255.0)), vec3(0.0), vec3(249.0 / 255.0));

  fragColor = vec4(col, 1.0);
}
`);

export const SCENE_META = {
  id: 'n34_06_macro_split_flap_bronze_obsidian_countdown',
  filename: 'Macro mechanical split flap bronze obsidian countdown 10 to 0 4K.mp4',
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
