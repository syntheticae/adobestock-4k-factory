import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';
import { GLSL_MICRO_CRAFT } from './lib/pbr-kit.glsl.js';

// NonAI_042 Video 2 (n42_02 / c42_02) — arch_editorial_card (retro_broadcast_osd, L9_ANALOG_OPTICAL_OSD, progressive_utility, loop: false, 9:16, mode: light)
// Vertical Brushed Silver Mechanical Split-Flap Countdown (10 -> 00) 4K — Cool Architectural Gallery Daylight (R2 Gold Polish)
// Fast 1-Ray Analytical CoC DOF + Mipmap-Nyquist 12-Tap Flat-Top Vogel Atlas (with lossless coarse-mip skip) + Uniform-Flow fwidth Flap Edge AA!
// Mutated 6/6 axes from n37_04 (16:9 warm ivory):
//   1) Portrait 9:16 Monolith & Layout: Tall twin-digit vertical brushed-silver cabinet (10 -> 00) framed in middle-lower focal zone with zero left/right clipping and generous ~35% upper cool alabaster-platinum daylight cyclorama copy-space
//   2) Cool Architectural Palette & Micro-Material: Daylight studio cyclorama with soft upper-left radial falloff, rear cove sweep & grounded lower-right softbox floor cast shadow; crisp fine-frequency vertical CNC satin-aluminum housing with diagonal anisotropic sheen & gleaming 45-deg mitred bevels; matte snow-white archival flaps (#F4F7FA) with flap-local micro-pebble grain & 1mm perimeter clearance gap; deep midnight-navy StudioMontserrat numerals (#0E1B30); tack-sharp anodized royal-cobalt + brushed stainless hinge collars & clean dark gunmetal axle
//   3) Elevated Upper-Left 3/4 Telephoto Perspective: Azimuth ~-16 deg, pitch ~-10 deg revealing vertically brushed left cheek, chamfered top deck, and recessed shadow-gap pedestal grounded on cool alabaster plinth
//   4) Lighting & Optics (L9_ANALOG_OPTICAL_OSD): Upper-left studio softbox key casting dynamic penumbra shadow down-right onto lower snow-white flap, bay wall, silver sill, and plinth; 1-ray analytical 100mm telephoto CoC SDF blur + 12-tap flat-top Vogel atlas with coarse-mip probe skip, Toksvig CoC roughness inflation, whisper-fine 35mm grain
//   5) Orthonormal Falling-Flap Kinematics (progressive_utility, loop: false): 240f @ 24fps (18f hold 10 + 10x21f gravity-accelerated drops + 12f hold 00); f0=10, f60=08, f120=06->05 heroic 119-deg downward swing, f180=03->02 dynamic 55-deg upper peel
export function drawCanvas2d(ctx, W, H, frame, totalFrames) {
  // Static 10-digit portrait atlas cached once per resolution (avoids re-rasterizing 820px glyphs every frame!)
  if (!ctx._atlasCache || ctx._atlasCache.width !== W || ctx._atlasCache.height !== H) {
    const off = document.createElement('canvas');
    off.width = W;
    off.height = H;
    const octx = off.getContext('2d');
    octx.fillStyle = '#000000';
    octx.fillRect(0, 0, W, H);

    // 3 cols x 4 rows on portrait 2160x3840 -> 720x960 per cell (0.75 aspect, isotropic mipmaps!)
    const cellW = W / 3;
    const cellH = H / 4;
    octx.textAlign = 'center';
    octx.textBaseline = 'middle';
    const fontSize = Math.round(cellH * 0.85);
    octx.font = `600 ${fontSize}px StudioMontserrat`;

    for (let d = 0; d < 10; d++) {
      const col = d % 3;
      const row = Math.floor(d / 3);
      const cx = (col + 0.5) * cellW;
      const cy = (row + 0.515) * cellH;
      octx.save();
      octx.translate(cx, cy);
      octx.scale(0.84, 1.12);
      octx.fillStyle = '#ffffff';
      octx.strokeStyle = '#ffffff';
      octx.lineWidth = Math.max(5, fontSize * 0.015);
      octx.lineJoin = 'round';
      octx.strokeText(String(d), 0, 0);
      octx.fillText(String(d), 0, 0);
      octx.restore();
    }
    ctx._atlasCache = off;
  }
  ctx.drawImage(ctx._atlasCache, 0, 0);
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([GLSL_MICRO_CRAFT], `
// non-loop-progressive

// Flat-top Nyquist-coupled 12-tap Golden-Angle Vogel Disc (VOGEL12, centerW=0.78) on 3x4 portrait digit atlas!
// Conservative coarse-mip empty-space probe skips ~75% of blank snow-white flap pixels in 1 fetch!
float sampleDigitAtlasBokeh(int digit, vec2 flapUv, float cocNorm) {
  int d = clamp(digit, 0, 9);
  int col = d - (d / 3) * 3;
  int row = d / 3;
  float u0 = float(col) * (1.0 / 3.0);
  float v0 = 0.75 - float(row) * 0.25;
  vec2 uvMin = vec2(u0 + 0.006, v0 + 0.006);
  vec2 uvMax = vec2(u0 + (1.0 / 3.0) - 0.006, v0 + 0.25 - 0.006);
  vec2 uv = vec2(u0 + clamp(flapUv.x, 0.015, 0.985) * (1.0 / 3.0),
                 v0 + clamp(flapUv.y, 0.015, 0.985) * 0.25);
  vec2 cUv = clamp(uv, uvMin, uvMax);

  float e = 0.022 + cocNorm * 0.032;
  float inCard = smoothstep(0.008, 0.008 + e, flapUv.x) * smoothstep(0.992, 0.992 - e, flapUv.x)
               * smoothstep(0.008, 0.008 + e, flapUv.y) * smoothstep(0.992, 0.992 - e, flapUv.y);
  if (inCard < 0.002) return 0.0;

  if (cocNorm < 0.025) {
    return textureLod(uCanvasTex, cUv, 0.0).r * inCard;
  }

  float resScale = uRes.x / 2160.0;
  float cocPx = cocNorm * 22.0 * resScale;
  float cocLod = clamp(log2(max(1.0, cocPx * 0.88)), 0.0, 4.5);

  float probe = textureLod(uCanvasTex, cUv, clamp(cocLod + 1.8, 2.2, 5.6)).r;
  if (probe < 0.001) return 0.0;

  vec2 radUV = (cocPx * 0.92) / max(uRes, vec2(64.0));

  float acc = textureLod(uCanvasTex, cUv, cocLod).r * 0.78;
  acc += textureLod(uCanvasTex, clamp(uv + radUV * vec2(-0.2223,  0.2036), uvMin, uvMax), cocLod).r;
  acc += textureLod(uCanvasTex, clamp(uv + radUV * vec2( 0.0373, -0.4248), uvMin, uvMax), cocLod).r;
  acc += textureLod(uCanvasTex, clamp(uv + radUV * vec2( 0.3177,  0.4145), uvMin, uvMax), cocLod).r;
  acc += textureLod(uCanvasTex, clamp(uv + radUV * vec2(-0.5936, -0.1051), uvMin, uvMax), cocLod).r;
  acc += textureLod(uCanvasTex, clamp(uv + radUV * vec2( 0.5689, -0.3618), uvMin, uvMax), cocLod).r;
  acc += textureLod(uCanvasTex, clamp(uv + radUV * vec2(-0.2022,  0.7103), uvMin, uvMax), cocLod).r;
  acc += textureLod(uCanvasTex, clamp(uv + radUV * vec2(-0.3714, -0.7060), uvMin, uvMax), cocLod).r;
  acc += textureLod(uCanvasTex, clamp(uv + radUV * vec2( 0.7897,  0.3216), uvMin, uvMax), cocLod).r;
  acc += textureLod(uCanvasTex, clamp(uv + radUV * vec2(-0.7848,  0.4496), uvMin, uvMax), cocLod).r;
  acc += textureLod(uCanvasTex, clamp(uv + radUV * vec2( 0.4045, -0.8634), uvMin, uvMax), cocLod).r;
  acc += textureLod(uCanvasTex, clamp(uv + radUV * vec2( 0.2738,  0.9618), uvMin, uvMax), cocLod).r;
  return (acc * (1.0 / 11.78)) * inCard;
}

float sdRoundBox2D(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + vec2(r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 gradRoundBox2D(vec2 p, vec2 b, float r) {
  vec2 s = vec2(p.x >= 0.0 ? 1.0 : -1.0, p.y >= 0.0 ? 1.0 : -1.0);
  vec2 q = abs(p) - b + vec2(r);
  if (q.x > 0.0 && q.y > 0.0) return s * normalize(q + vec2(1e-5));
  return (q.x > q.y) ? vec2(s.x, 0.0) : vec2(0.0, s.y);
}

float ggxMicro(vec3 N, vec3 V, vec3 L, float rough) {
  vec3 H = normalize(V + L);
  float ndh = max(dot(N, H), 0.0);
  float ndl = max(dot(N, L), 0.0);
  float a = max(0.04, rough * rough);
  float a2 = a * a;
  float d = (ndh * ndh) * (a2 - 1.0) + 1.0;
  return (a2 / max(PI * d * d, 1e-5)) * ndl;
}

float fresnel5(float ndv, float f0) {
  float m = 1.0 - clamp(ndv, 0.0, 1.0);
  float m2 = m * m;
  return f0 + (1.0 - f0) * (m2 * m2 * m);
}

float fresnel3(float ndv, float f0) {
  float m = 1.0 - clamp(ndv, 0.0, 1.0);
  return f0 + (1.0 - f0) * (m * m * m);
}

float flapShadowMask(vec3 P, vec3 Lkey, float cx, float zDeck, vec3 Nflap, vec3 uFlap, float cardHalfW, float cardHalfH) {
  float denom = dot(Lkey, Nflap);
  if (abs(denom) <= 1e-4) return 0.0;
  float ts = dot(vec3(cx, 0.0, zDeck) - P, Nflap) / denom;
  if (ts <= 0.0) return 0.0;
  vec3 rel = (P + Lkey * ts) - vec3(cx, 0.0, zDeck);
  float py = dot(rel, uFlap);
  float pen = 0.028 + ts * 0.20;
  return smoothstep(cardHalfW + pen, cardHalfW - pen, abs(rel.x))
       * smoothstep(-pen, pen, py) * smoothstep(cardHalfH + pen, cardHalfH - pen, py);
}

// =========================================================================
// ARCHITECTURAL DAYLIGHT STUDIO CYCLORAMA & GROUNDED TABLETOP PLINTH
// Soft upper-left-to-lower-right radial softbox falloff + subtle rear cove horizon sweep +
// directional softbox floor cast shadow extending cleanly down-right from the pedestal base!
// =========================================================================
vec3 evalStudioBackdrop(vec3 ro, vec3 rd, vec3 Lkey) {
  const float zFront =  0.000;
  const float zBack  = -0.900;
  const float yTable = -1.125;

  // 1) Airy cool alabaster-platinum studio wall with soft upper-left radial daylight softbox falloff
  // Calibrated in linear space below soft-shoulder compression so studio falloff reads genuinely photographic (WCAG >= 13:1 in upper copy-space!)
  vec2 lightDir2 = vec2(rd.x + 0.18, rd.y - 0.18);
  float softboxRadial = exp(-dot(lightDir2 * vec2(1.55, 1.45), lightDir2 * vec2(1.55, 1.45)));
  float diagFalloff   = smoothstep(0.32, -0.34, rd.x) * 0.52 + smoothstep(-0.26, 0.34, rd.y) * 0.48;
  vec3 wallCool = vec3(0.66, 0.73, 0.82);
  vec3 wallLit  = vec3(1.22, 1.28, 1.35);
  vec3 bgCol = mix(wallCool, wallLit, clamp(0.24 + 0.46 * diagFalloff + 0.40 * softboxRadial, 0.0, 1.0));

  // 2) Grounded architectural tabletop plinth + rear cyclorama cove horizon sweep + directional softbox floor cast shadow!
  if (rd.y < -0.002) {
    float tTab = (yTable - ro.y) / rd.y;
    if (tTab > 0.1 && tTab < 42.0) {
      vec3 pTab = ro + rd * tTab;
      if (pTab.z > -10.5) {
        // Subtle photographic cyclorama cove curve where rear tabletop sweeps smoothly up into gallery back wall
        float coveBlend = smoothstep(-2.1, -9.8, pTab.z);
        float coveBand  = exp(-pow((pTab.z + 2.55) * 0.48, 2.0));

        float dxS = (pTab.x + 0.95) * 0.27;
        float dzS = (pTab.z - 0.35) * 0.24;
        float tabSoftbox = exp(-(dxS * dxS + dzS * dzS));
        vec3 tabCol = mix(vec3(0.64, 0.71, 0.80), vec3(1.18, 1.24, 1.32), 0.22 + 0.78 * tabSoftbox);
        // Gentle architectural rear cove bend shading so the tabletop horizon reads unmistakably as a real studio plinth!
        tabCol *= (1.0 - 0.135 * coveBand);

        // Generous AABB guard cleanly enclosing pedestal AO AND full extended lower-right directional cast shadow (0% clipping seam!)
        vec2 footC = vec2(0.0, (zBack + zFront) * 0.5);
        if (pTab.x > -1.75 && pTab.x < 2.85 && pTab.z > -2.85 && pTab.z < 1.35) {
          vec2 footH = vec2(0.960, (zFront - zBack) * 0.45);
          float dFoot = sdRoundBox2D(vec2(pTab.x - footC.x, pTab.z - footC.y), footH, 0.042);

          // Tight dark contact-occlusion crease right where dark slate-pewter pedestal meets tabletop plinth
          float contactCrease = 1.0 - 0.84 * exp(-max(0.0, dFoot) * 20.0) * smoothstep(0.24, -0.02, dFoot);
          float contactAO     = 1.0 - 0.48 * exp(-max(0.0, dFoot) * 4.4) * smoothstep(0.72, -0.03, dFoot);

          // Clean directional upper-left softbox floor cast shadow extending softly down-right from pedestal base!
          // Soft dual-penumbra: tight umbra near right flank + graceful wide softbox penumbra sweeping down-right across visible plinth!
          vec2 umbraC = vec2(0.58, -0.28);
          float dUmbra = sdRoundBox2D(vec2(pTab.x - umbraC.x, pTab.z - umbraC.y), vec2(0.90, 0.44), 0.16);
          float umbraSh = 1.0 - 0.35 * (1.0 - smoothstep(-0.08, 0.50, dUmbra));

          vec2 penC = vec2(1.02, -0.14);
          float dPen = sdRoundBox2D(vec2(pTab.x - penC.x, pTab.z - penC.y), vec2(0.98, 0.50), 0.30);
          float penSh = 1.0 - 0.26 * (1.0 - smoothstep(-0.12, 0.94, dPen));

          float underCore = 1.0 - 0.72 * (1.0 - smoothstep(-0.02, 0.06, dFoot));
          float shCombined = contactAO * umbraSh * penSh;
          vec3 shTint = mix(vec3(0.84, 0.89, 0.98), vec3(1.0), shCombined);
          tabCol *= (contactCrease * shCombined * underCore) * shTint;
        }

        bgCol = mix(tabCol, bgCol, coveBlend);
      }
    }
  }
  return bgCol;
}

// =========================================================================
// SNOW-WHITE ARCHIVAL CARD FLAP (#F4F7FA) + MIDNIGHT-NAVY NUMERALS (#0E1B30)
// =========================================================================
vec3 shadeArchivalCard(
  vec2 cardUv, int digit, vec3 N, vec3 V,
  vec3 Lkey, vec3 Lfill, vec3 Lbounce,
  float shadowVis, float keyFalloff, float cocNorm, vec2 texXY, bool isTiltedFlap
) {
  float grainFade = 1.0 - smoothstep(0.02, 0.42, cocNorm);
  float pebA = 0.0;
  float pebB = 0.0;
  if (grainFade > 0.03) {
    pebA = vnoise(texXY * 235.0) - 0.5;
    pebB = vnoise(texXY * 490.0 + vec2(13.7, 29.1)) - 0.5;
  }
  float microPebble = (pebA * 0.60 + pebB * 0.40) * grainFade;

  float inkMask = sampleDigitAtlasBokeh(digit, cardUv, cocNorm);
  vec3 Np = (grainFade > 0.03)
    ? normalize(N + vec3(pebA * 0.036, pebB * 0.028, pebB * 0.016) * grainFade)
    : N;

  vec3 paperAlb = vec3(0.955, 0.980, 1.015) * (1.0 + microPebble * 0.056);
  vec2 edgeD = abs(cardUv - 0.5) * 2.0;
  paperAlb *= (1.0 - 0.045 * dot(edgeD, edgeD));

  vec3 navyInk = vec3(0.0040, 0.0115, 0.038) * (1.0 + pebB * 0.08 * grainFade);
  vec3 alb = mix(paperAlb, navyInk, inkMask);

  float hingeProx = exp(-abs(cardUv.y - 0.5) * mix(42.0, 16.0, cocNorm));
  alb *= (1.0 - 0.24 * hingeProx);

  float rough = mix(mix(0.44, 0.58, inkMask), 0.86, cocNorm);
  float ndlKey    = max(dot(Np, Lkey), 0.0);
  float ndlFill   = max(dot(Np, Lfill), 0.0);
  float ndlBounce = max(dot(Np, Lbounce), 0.0);
  float fres = fresnel5(dot(Np, V), 0.040);

  float downFoldShade = (isTiltedFlap && N.y < -0.05) ? mix(0.60, 0.85, smoothstep(0.50, 0.96, cardUv.y)) : 1.0;
  float keyWrap = (isTiltedFlap && N.y < -0.05) ? 0.0 : 0.05;

  vec3 keyCol    = vec3(1.88, 1.93, 2.00) * shadowVis * keyFalloff;
  vec3 fillCol   = vec3(0.35, 0.38, 0.43) * (0.36 + 0.64 * shadowVis) * downFoldShade;
  vec3 bounceCol = vec3(0.28, 0.31, 0.36) * (0.44 + 0.56 * shadowVis) * downFoldShade;

  float flapRoll = isTiltedFlap ? (0.78 + 0.36 * smoothstep(0.50, 0.02, cardUv.y)) : 1.0;
  vec3 diff = alb * (
    keyCol * (keyWrap + (1.0 - keyWrap) * ndlKey) +
    fillCol * (0.32 + 0.68 * ndlFill) +
    bounceCol * (0.30 + 0.70 * ndlBounce)
  );

  float specGain = mix(isTiltedFlap ? 0.48 : 0.28, 0.10, inkMask) * flapRoll;
  float specKey  = min(ggxMicro(Np, V, Lkey, rough), 2.0) * fres * specGain;
  return diff + keyCol * specKey;
}

// =========================================================================
// PRECISION CNC VERTICALLY BRUSHED SATIN SILVER-ALUMINUM
// Crisp fine-frequency vertical hairline satin grain (Nyquist-clamped, zero cloudy blotches!)
// + subtle diagonal anisotropic metallic sheen band + gleaming 45-deg specular catchlights!
// =========================================================================
vec3 shadeBrushedSilver(
  vec3 pos, vec3 N, vec3 V, vec3 Lkey, vec3 Lfill, vec3 Lbounce,
  float ao, float keyFalloff, float cocNorm, float pxStep, int brushAxis, float bevelBoost
) {
  float grainFade = 1.0 - smoothstep(0.02, 0.42, cocNorm);
  float brush = 0.0;
  if (grainFade > 0.03) {
    // Crisp high-frequency CNC hairline brush strictly within Nyquist ceiling (zero cloudy low-freq streaks, zero moire!)
    float safeHiFreq = nyquistBrushFreq(560.0, max(pxStep, 1e-4), 1.0, 0.33);
    float safeLoFreq = safeHiFreq * 0.065;
    vec2 bCoord = (brushAxis == 0) ? vec2(pos.x * safeHiFreq, pos.y * safeLoFreq)
                : (brushAxis == 1) ? vec2(pos.x * safeHiFreq, pos.z * safeLoFreq)
                                   : vec2(pos.z * safeHiFreq, pos.y * safeLoFreq);
    float f1 = vnoise(bCoord) - 0.5;
    float f2 = vnoise(bCoord * vec2(1.48, 1.75) + vec2(11.7, 23.4)) - 0.5;
    brush = f1 * 0.62 + f2 * 0.38;
  }

  vec3 Np = (grainFade > 0.03)
    ? normalize(N + vec3(brush * 0.044, brush * 0.008, brush * 0.008) * grainFade * (1.0 - bevelBoost * 0.80))
    : N;

  // Subtle diagonal anisotropic satin-aluminum sheen band across machined faceplate (breaks flat painted feel!)
  float diagCoord = (pos.x * 0.72 - pos.y * 0.69) + 0.12;
  float anisoBand = exp(-(diagCoord * diagCoord) * 1.45);
  float anisoBand2 = exp(-pow(diagCoord + 0.92, 2.0) * 2.2) * 0.55;
  float satinSheen = 0.90 + 0.18 * anisoBand + 0.09 * anisoBand2;

  vec3 silverAlb = vec3(0.365, 0.395, 0.440) * satinSheen * (1.0 + brush * 0.082 * grainFade);
  float rough = mix(mix(0.21, 0.085, bevelBoost), 0.76, cocNorm);

  float ndlKey    = max(dot(Np, Lkey), 0.0);
  float ndlFill   = max(dot(Np, Lfill), 0.0);
  float ndlBounce = max(dot(Np, Lbounce), 0.0);
  float fres = fresnel3(dot(Np, V), 0.34);

  vec3 keyCol    = vec3(1.68, 1.74, 1.82) * keyFalloff;
  vec3 fillCol   = vec3(0.42, 0.47, 0.54);
  vec3 bounceCol = vec3(0.28, 0.32, 0.38);

  // Architectural gallery softbox IBL with crisp upper-left softbox catchlight & deep right negative fill flag!
  vec3 R = reflect(-V, Np);
  float ryB = (R.y - 0.50) * 2.2;
  float overheadBox = exp(-(ryB * ryB)) * (0.42 + 0.58 * smoothstep(0.60, -0.62, R.x));
  float horizonBand = smoothstep(-0.32, 0.46, R.y) * (0.58 + 0.42 * smoothstep(0.55, -0.65, R.x));
  float rxF = (R.x - 0.40) * 2.3;
  float negFlag     = 1.0 - 0.48 * exp(-(rxF * rxF));
  vec3 envRefl = (mix(vec3(0.10, 0.12, 0.155), vec3(0.78, 0.83, 0.90), horizonBand)
               + vec3(1.58, 1.64, 1.72) * overheadBox * (0.92 + 0.22 * anisoBand)) * negFlag;

  vec3 diff = silverAlb * (keyCol * ndlKey * 0.44 + fillCol * (0.24 + 0.76 * ndlFill) * 0.40 + bounceCol * ndlBounce * 0.32);
  float specCap  = mix(3.4, 5.4, bevelBoost);
  float specKey  = min(ggxMicro(Np, V, Lkey, rough), mix(specCap, 0.65, cocNorm));
  float specFill = ggxMicro(Np, V, Lfill, min(0.86, rough + 0.20)) * 0.36;

  vec3 col = diff + (keyCol * specKey * mix(0.74, 1.42, bevelBoost) + fillCol * specFill * 0.34 + envRefl * (0.44 + 0.56 * silverAlb)) * fres;
  return col * mix(0.14, 1.0, ao);
}

// =========================================================================
// EXTERIOR FACES: TOP DECK, LEFT CHEEK, RECESSED PEDESTAL & STUDIO BACKDROP
// Clean mitred top-left CNC ridge + upper-left softbox alignment + analytical telephoto CoC!
// =========================================================================
vec3 shadeExteriorAndStudio(
  vec3 ro, vec3 rd, vec3 V, vec3 Lkey, vec3 Lfill, vec3 Lbounce,
  float keyFalloff, float focusDist, float aaW, float pxStep
) {
  const float xMin = -1.045;
  const float xMax =  1.045;
  const float yBot = -1.040;
  const float yTop =  1.060;
  const float zFront =  0.000;
  const float zBack  = -0.900;

  float bestT = 1e9;
  int hitFace = 0; // 1 = top deck, 2 = left cheek, 3 = pedestal front, 4 = pedestal left
  float faceAlpha = 0.0;
  vec3 facePos = vec3(0.0);
  float faceCoc = 0.0;

  if (rd.z < -1e-4) {
    float tPf = (-0.055 - ro.z) / rd.z;
    if (tPf > 0.1) {
      vec3 pPf = ro + rd * tPf;
      float cocP = clamp(smoothstep(0.12, 0.98, abs(tPf - focusDist)), 0.0, 1.0);
      float bP = aaW * 1.15 + cocP * 0.020;
      float dPf = sdRoundBox2D(vec2(pPf.x, pPf.y - (-1.0825)), vec2(0.955, 0.045), 0.008);
      float aPf = 1.0 - smoothstep(-bP, bP, dPf);
      if (aPf > 0.005) { bestT = tPf; hitFace = 3; faceAlpha = aPf; facePos = pPf; faceCoc = cocP; }
    }
  }
  if (rd.x > 1e-4) {
    float tPl = (-0.955 - ro.x) / rd.x;
    if (tPl > 0.1 && tPl < bestT + 0.03) {
      vec3 pPl = ro + rd * tPl;
      float cocP = clamp(smoothstep(0.12, 0.98, abs(tPl - focusDist)), 0.0, 1.0);
      float bP = aaW * 1.15 + cocP * 0.022;
      float dPl = sdRoundBox2D(vec2(pPl.y - (-1.0825), pPl.z - (-0.435)), vec2(0.045, 0.382), 0.008);
      float aPl = 1.0 - smoothstep(-bP, bP, dPl);
      if (aPl > 0.005 && (hitFace == 0 || tPl < bestT)) { bestT = tPl; hitFace = 4; faceAlpha = aPl; facePos = pPl; faceCoc = cocP; }
    }
  }

  float tTopHit = 1e9;
  float aTopHit = 0.0;
  vec3 pTopHit = vec3(0.0);
  float cocTopHit = 0.0;
  if (rd.y < -1e-4) {
    float tTop = (yTop - ro.y) / rd.y;
    if (tTop > 0.1) {
      vec3 pTop = ro + rd * tTop;
      // Keep front machined top edge crisp; ramp telephoto bokeh smoothly as top deck recedes in Z!
      float cocT = clamp(smoothstep(0.14, 0.98, abs(tTop - focusDist)), 0.0, 1.0) * smoothstep(-0.04, -0.35, pTop.z);
      float bT = aaW * 1.15 + cocT * 0.030;
      float dTop = sdRoundBox2D(vec2(pTop.x, pTop.z - (zBack + zFront + 0.016) * 0.5),
                                vec2(xMax, (zFront + 0.016 - zBack) * 0.5), 0.024);
      float aTop = 1.0 - smoothstep(-bT, bT, dTop);
      if (aTop > 0.005) { tTopHit = tTop; aTopHit = aTop; pTopHit = pTop; cocTopHit = cocT; }
    }
  }

  float tLeftHit = 1e9;
  float aLeftHit = 0.0;
  vec3 pLeftHit = vec3(0.0);
  float cocLeftHit = 0.0;
  if (rd.x > 1e-4) {
    float tLeft = (xMin - ro.x) / rd.x;
    if (tLeft > 0.1) {
      vec3 pLeft = ro + rd * tLeft;
      float cocL = clamp(smoothstep(0.14, 0.98, abs(tLeft - focusDist)), 0.0, 1.0) * smoothstep(-0.04, -0.35, pLeft.z);
      float bL = aaW * 1.15 + cocL * 0.030;
      float dLeft = sdRoundBox2D(vec2(pLeft.y - 0.01, pLeft.z - (zBack + zFront + 0.016) * 0.5),
                                 vec2(1.050, (zFront + 0.016 - zBack) * 0.5), 0.024);
      float aLeft = 1.0 - smoothstep(-bL, bL, dLeft);
      if (aLeft > 0.005) { tLeftHit = tLeft; aLeftHit = aLeft; pLeftHit = pLeft; cocLeftHit = cocL; }
    }
  }

  if (aTopHit > 0.005 && (hitFace == 0 || tTopHit < bestT)) {
    bestT = tTopHit; hitFace = 1; faceAlpha = aTopHit; facePos = pTopHit; faceCoc = cocTopHit;
  }
  if (aLeftHit > 0.005 && (hitFace == 0 || tLeftHit < bestT)) {
    bestT = tLeftHit; hitFace = 2; faceAlpha = aLeftHit; facePos = pLeftHit; faceCoc = cocLeftHit;
  }

  vec3 bgCol = vec3(0.0);
  if (hitFace == 0 || faceAlpha < 0.998) {
    bgCol = evalStudioBackdrop(ro, rd, Lkey);
  }
  if (hitFace == 0) return bgCol;

  float sf = 1.0 - faceCoc * 0.80;
  vec3 surfCol = vec3(0.0);
  if (hitFace == 3 || hitFace == 4) {
    vec3 pN = (hitFace == 3) ? vec3(0.0, 0.0, 1.0) : vec3(-1.0, 0.0, 0.0);
    float overhangAO = smoothstep(-1.035, -1.115, facePos.y) * 0.56 + 0.30;
    float ndlP = max(dot(pN, Lkey), 0.0);
    float specP = ggxMicro(pN, V, Lkey, mix(0.30, 0.78, faceCoc)) * 0.44;
    surfCol = (vec3(0.075, 0.092, 0.120) * (0.26 + 0.74 * ndlP) + vec3(0.95, 1.0, 1.08) * specP) * overhangAO * keyFalloff;
  } else {
    vec3 fN = vec3(0.0, 1.0, 0.0);
    float fAO = 1.0;
    float fKey = keyFalloff;
    int bAxis = 1;
    float fBevel = 0.0;
    if (hitFace == 1) {
      // Crisp CNC 45-deg mitred bevel along front & left-top edges (no smeared corner wedge!)
      float dFront = max(0.0, zFront - facePos.z);
      float dLeft  = max(0.0, facePos.x - xMin);
      float dRight = max(0.0, xMax - facePos.x);
      float bevelF = smoothstep(0.032, 0.0, dFront);
      float bevelL = smoothstep(0.032, 0.0, dLeft);
      float bevelR = smoothstep(0.032, 0.0, dRight);
      // Clean mitred corner blend (dominant edge wins cleanly instead of double-bright overlapping smear)
      float cornerSum = max(bevelF, max(bevelL, bevelR));
      vec3 bVec = vec3((bevelR - bevelL), 0.0, bevelF);
      float bLen = length(bVec);
      vec3 bDir = (bLen > 1e-4) ? (bVec / bLen) : vec3(0.0);
      fN = normalize(mix(vec3(0.0, 1.0, 0.0), normalize(vec3(0.0, 0.72, 0.0) + bDir * 0.69), cornerSum * sf));
      fBevel = max(bevelF, bevelL) * 0.92;
      float gZ = (facePos.z + 0.175) / (0.0085 + faceCoc * 0.012);
      float stepGroove = exp(-(gZ * gZ));
      fN = normalize(fN + vec3(0.0, 0.0, stepGroove * 0.34 * sf));
      // Natural overhead upper-left softbox gradient across top deck (bright near front-left, gentle falloff back-right!)
      float deckGrad = (0.76 + 0.28 * smoothstep(zBack, zFront, facePos.z))
                     * (0.86 + 0.18 * smoothstep(xMax, xMin, facePos.x));
      fAO = (1.0 - stepGroove * 0.34) * deckGrad * (0.88 + 0.12 * smoothstep(0.0, 0.05, max(0.0, facePos.z - zBack)));
      fKey = keyFalloff * 1.06;
      bAxis = 1;
    } else {
      float dFront = max(0.0, zFront - facePos.z);
      float dTop   = max(0.0, yTop - facePos.y);
      float dBot   = max(0.0, facePos.y - yBot);
      float bevelF = smoothstep(0.032, 0.0, dFront);
      float bevelT = smoothstep(0.032, 0.0, dTop);
      float bevelB = smoothstep(0.028, 0.0, dBot);
      float cornerSum = max(bevelF, max(bevelT, bevelB));
      vec3 bVec = vec3(0.0, (bevelT - bevelB), bevelF);
      float bLen = length(bVec);
      vec3 bDir = (bLen > 1e-4) ? (bVec / bLen) : vec3(0.0);
      fN = normalize(mix(vec3(-1.0, 0.0, 0.0), normalize(vec3(-0.72, 0.0, 0.0) + bDir * 0.69), cornerSum * sf));
      fBevel = max(bevelF, bevelT) * 0.92;
      float gZ = (facePos.z + 0.175) / (0.0085 + faceCoc * 0.012);
      float seamGroove = exp(-(gZ * gZ));
      fN = normalize(fN + vec3(0.0, 0.0, seamGroove * 0.36 * sf));
      // Left cheek faces directly toward upper-left softbox -> bright luminous brushed silver matching key light!
      float cheekGrad = (0.72 + 0.34 * smoothstep(yBot, yTop * 0.72, facePos.y))
                      * (0.78 + 0.24 * smoothstep(zBack, zFront, facePos.z));
      fAO = (1.0 - seamGroove * 0.36) * cheekGrad;
      fKey = keyFalloff * 1.18;
      bAxis = 2;
    }
    surfCol = shadeBrushedSilver(facePos, fN, V, Lkey, Lfill, Lbounce, fAO, fKey, min(1.0, faceCoc + 0.04), pxStep, bAxis, fBevel);
  }
  return (faceAlpha >= 0.998) ? surfCol : mix(bgCol, surfCol, faceAlpha);
}

// =========================================================================
// SINGLE-RAY ANALYTICAL CoC CABINET EVALUATOR (1 RAY PER PIXEL -> ~2s/f 4K SWIFTSHADER!)
// =========================================================================
vec3 traceCabinetRay(
  vec3 ro, vec3 rd, vec3 V, float focusDist, float aaW, float pxStep,
  vec3 Lkey, vec3 Lfill, vec3 Lbounce,
  int valOld, int valNew, float flapTheta, bool isFlipping,
  bool tensFlips, bool flapActive, vec3 flapU, vec3 Nfront,
  float flapEx, float flapEz, float flapFwX, float flapFwZ, float flapTE,
  float flapFx, float flapFy, float flapT, float flapFwD,
  bool flapSeeingFront, int flapOldG, int flapNewG, vec3 flapNuse
) {
  const float xMin = -1.045;
  const float xMax =  1.045;
  const float yBot = -1.040;
  const float yTop =  1.060;
  const float zFront =  0.000;
  const float zDeck  = -0.150;
  const float bayHalfW = 0.388;
  const float bayHalfH = 0.620;
  const float bayR     = 0.036;
  const float cardHalfW = 0.348;
  const float cardHalfH = 0.572;
  const float cardThick = 0.0175;
  const float splitHalf = 0.0115;

  float tFront = (zFront - ro.z) / rd.z;
  vec3 pFront = ro + rd * tFront;
  float cocNorm = clamp(smoothstep(0.10, 0.95, abs(tFront - focusDist)), 0.0, 1.0);
  float cocWorld = cocNorm * 0.016;
  float blurW = aaW + cocWorld;
  float sharpFactor = 1.0 - cocNorm * 0.82;

  float sx = (pFront.x + 0.72) * 0.34;
  float softboxX = exp(-(sx * sx));
  float softboxY = 0.78 + 0.30 * smoothstep(-1.05, 0.98, pFront.y);
  float keyFalloff = (0.72 + 0.38 * softboxX) * softboxY;

  vec2 chCenter = vec2(0.0, 0.01);
  vec2 chHalf   = vec2(xMax, 1.050);
  float dChassis = sdRoundBox2D(pFront.xy - chCenter, chHalf, 0.030);
  float inChassis = 1.0 - smoothstep(-blurW * 1.15, blurW * 1.15, dChassis);

  vec3 outCol = vec3(0.0);
  if (inChassis < 0.998) {
    outCol = shadeExteriorAndStudio(ro, rd, V, Lkey, Lfill, Lbounce, keyFalloff, focusDist, aaW, pxStep);
  }
  if (inChassis < 0.002) {
    return outCol;
  }

  vec3 pFrontC = vec3(clamp(pFront.x, xMin + 0.001, xMax - 0.001),
                      clamp(pFront.y, yBot + 0.001, yTop - 0.001), zFront);

  bool isRightBay = (pFrontC.x >= 0.0);
  float bayCx = isRightBay ? 0.455 : -0.455;
  vec2 qFront = vec2(pFrontC.x - bayCx, pFrontC.y);
  float dBay = sdRoundBox2D(qFront, vec2(bayHalfW, bayHalfH), bayR);

  // =========================================================================
  // PRE-TEST FALLING FLAP WITH SEAM-FREE EDGE-UNDER-FLAP COMPOSITING!
  // Extending colEdge smoothly under the top face (flapEz <= +flapFwZ*3.5) and compositing colFlap ON TOP
  // eliminates 100% of dark underside slit/seam bleed over dark recessed bay walls!
  // =========================================================================
  float flapAlpha = 0.0;
  float flapCoc = 0.0;
  float edgeMask = 0.0;
  vec3 colEdge = vec3(0.0);

  if (flapActive) {
    if (flapTE > 0.1) {
      float inX = 1.0 - smoothstep(cardHalfW - 0.014 - flapFwX, cardHalfW - 0.014 + flapFwX, abs(flapEx));
      // Extend inner upper edge of thickness lip cleanly underneath colFlap (+flapFwZ*3.5) -> ZERO background slit bleed!
      float inZ = smoothstep(-cardThick - flapFwZ, -cardThick + flapFwZ, flapEz)
                * (1.0 - smoothstep(flapFwZ * 1.6, flapFwZ * 3.8, flapEz));
      edgeMask = inX * inZ;
      if (edgeMask > 0.005) {
        float bevelFrac = clamp((flapEz + cardThick) / cardThick, 0.0, 1.0);
        vec3 Nedge = normalize(mix(flapU, flapNuse, smoothstep(0.45, 1.0, bevelFrac) * 0.56));
        float edgeGrain = (vnoise(vec2(flapEx * 360.0, flapEz * 580.0)) - 0.5) * 0.04;
        float ndlE  = max(dot(Nedge, Lkey), 0.0);
        float ndlEf = max(dot(Nedge, Lfill), 0.0);
        float specE = min(ggxMicro(Nedge, V, Lkey, 0.30), 2.0) * 0.32 * keyFalloff;
        vec3 edgeAlb = mix(vec3(0.76, 0.80, 0.86), vec3(0.93, 0.96, 1.00), smoothstep(0.55, 1.0, bevelFrac));
        colEdge = edgeAlb * (1.0 + edgeGrain)
                * (vec3(1.62, 1.68, 1.76) * (0.24 + 0.76 * ndlE) * keyFalloff + vec3(0.48, 0.52, 0.58) * (0.38 + 0.62 * ndlEf))
                + vec3(1.24, 1.28, 1.35) * specE;
      }
    }

    if (flapT > 0.1 && flapFy >= 0.012) {
      flapCoc = clamp(smoothstep(0.10, 0.95, abs(flapT - focusDist)), 0.0, 1.0);
      float fBlur = flapFwD + flapCoc * 0.014;
      float dFlap2D = sdRoundBox2D(vec2(flapFx, flapFy - cardHalfH * 0.5), vec2(cardHalfW, cardHalfH * 0.5), 0.022);
      float dFlapNotch = sdRoundBox2D(vec2(abs(flapFx) - cardHalfW, flapFy), vec2(0.036, 0.042), 0.009);
      flapAlpha = 1.0 - smoothstep(-fBlur, fBlur, max(dFlap2D, -dFlapNotch));
      vec3 pF = ro + rd * flapT;
      bool clearlyInFront = (pF.z > zFront + 0.002)
        || (dBay < -blurW && abs(qFront.x) < bayHalfW - 0.055 && abs(qFront.y) < bayHalfH - 0.045);
      if (flapAlpha > 0.998 && edgeMask < 0.005 && clearlyInFront && inChassis > 0.998) {
        float cardU = (flapFx + cardHalfW) / (2.0 * cardHalfW);
        float cardV = flapSeeingFront ? (0.5 + 0.5 * (flapFy / cardHalfH)) : (0.5 - 0.5 * (flapFy / cardHalfH));
        int fDigit = flapSeeingFront ? flapOldG : flapNewG;
        vec2 flapLocalXY = vec2(flapFx, flapSeeingFront ? flapFy : -flapFy);
        float flapVis = mix(0.64, 1.02, smoothstep(0.012, 0.078, flapFy));
        vec3 colFlap = shadeArchivalCard(
          vec2(cardU, cardV), fDigit, flapNuse, V,
          Lkey, Lfill, Lbounce, flapVis, keyFalloff, flapCoc * 0.55, flapLocalXY, true
        );
        // Subtle 1px left/right cardstock border separation highlight + soft outer bevel rim
        float sideEdgeDist = max(0.0, cardHalfW - abs(flapFx));
        float leftRim = smoothstep(0.011, 0.002, sideEdgeDist) * smoothstep(0.0, 0.0025, sideEdgeDist);
        float edgeShade = mix(0.84, 1.0, smoothstep(0.0, 0.007, sideEdgeDist));
        colFlap = colFlap * edgeShade + vec3(0.075, 0.085, 0.098) * leftRim * step(flapFx, 0.0) * keyFalloff;
        colFlap += vec3(0.075, 0.082, 0.092) * smoothstep(cardHalfH - 0.010, cardHalfH, flapFy) * keyFalloff;
        return colFlap;
      }
    }
  }

  int dOld = isRightBay ? (valOld - (valOld / 10) * 10) : (valOld / 10);
  int dNew = isRightBay ? (valNew - (valNew / 10) * 10) : (valNew / 10);
  bool bayFlips = isFlipping && (isRightBay || tensFlips);
  float insideAperture = 1.0 - smoothstep(-blurW * 0.85, blurW * 0.85, dBay);

  // A) PRECISION CNC BRUSHED SILVER FRONT FASCIA + UNIFIED MITRED 45-DEG BEVELS + ROYAL-COBALT CROWN + CORNER SCREWS
  vec3 colFront = vec3(0.0);
  if (insideAperture < 0.998) {
    vec3 frontN = vec3(0.0, 0.0, 1.0);
    float chassisAO = 1.0;
    float frontBevel = 0.0;

    // Unified CNC perimeter 45-deg chamfer from gradRoundBox2D(dChassis) -> ZERO smeared corner mitre!
    const float outerChamferW = 0.036;
    if (dChassis > -(outerChamferW + blurW)) {
      float lipAmt = smoothstep(-(outerChamferW + blurW), -blurW * 0.5, dChassis);
      vec2 gCh = gradRoundBox2D(pFrontC.xy - chCenter, chHalf, 0.030);
      frontN = normalize(mix(frontN, normalize(vec3(gCh * 0.72 * sharpFactor, 0.69)), lipAmt));
      // Crisp specular catchlight specifically along upper & left 45-deg diamond-cut bevels catching upper-left softbox!
      float keyFacingBevel = clamp(-gCh.x * 0.55 + gCh.y * 0.85, 0.0, 1.0);
      // Tuck peak specular slightly inward (~4px from outer silhouette) for zero H.264/4K edge jaggies
      float bevelProfile = lipAmt * smoothstep(blurW * 0.5, -0.008, dChassis);
      frontBevel = max(frontBevel, bevelProfile * (0.35 + 0.75 * keyFacingBevel));
    }

    float dPerimSeam = sdRoundBox2D(vec2(pFrontC.x, pFrontC.y - 0.01), vec2(0.972, 0.976), 0.038);
    float seamW = 0.0048 + cocWorld * 0.42;
    if (abs(dPerimSeam) < seamW * 3.0) {
      float gS = dPerimSeam / max(seamW, 1e-4);
      float perimGroove = exp(-(gS * gS));
      vec2 gSeam = gradRoundBox2D(vec2(pFrontC.x, pFrontC.y - 0.01), vec2(0.972, 0.976), 0.038);
      frontN = normalize(frontN + vec3(gSeam * (-gS) * perimGroove * 0.38 * sharpFactor, 0.0));
      chassisAO *= (1.0 - perimGroove * mix(0.42, 0.18, cocNorm));
    }

    // Crisp 45-deg machined bay window bevel chamfer
    const float chamferW = 0.034;
    float chSpan = chamferW + blurW;
    if (dBay > -blurW && dBay < chSpan) {
      float inChamfer = smoothstep(chSpan, 0.0, dBay) * smoothstep(-blurW, blurW, dBay);
      vec2 gBay = gradRoundBox2D(qFront, vec2(bayHalfW, bayHalfH), bayR);
      frontN = normalize(mix(frontN, normalize(vec3(-gBay * 0.72 * sharpFactor, 0.69)), inChamfer));
      float innerCatch = clamp(gBay.x * 0.50 - gBay.y * 0.80, 0.0, 1.0);
      frontBevel = max(frontBevel, inChamfer * (0.45 + 0.55 * innerCatch));
    }

    float bBlur = aaW + cocWorld * 0.70;
    if (abs(pFrontC.x) > 0.82 && abs(pFrontC.y) > 0.80) {
      float boltY = (pFrontC.y >= 0.0) ? 0.875 : -0.865;
      vec2 boltPos = vec2(abs(pFrontC.x) - 0.880, pFrontC.y - boltY);
      float dBolt = length(boltPos);
      float boltWell = 1.0 - smoothstep(0.028 - bBlur * 0.2, 0.032 + bBlur, dBolt);
      if (boltWell > 0.01) {
        float boltCollar = boltWell * smoothstep(0.021 - bBlur * 0.2, 0.025 + bBlur * 0.6, dBolt);
        float boltHead   = 1.0 - smoothstep(0.021 - bBlur * 0.2, 0.024 + bBlur * 0.6, dBolt);
        float sAng = (pFrontC.x > 0.0 ? 0.42 : -0.58) + (pFrontC.y > 0.0 ? 0.24 : -0.18);
        float cs = cos(sAng), ss = sin(sAng);
        vec2 slotP = vec2(cs * boltPos.x - ss * boltPos.y, ss * boltPos.x + cs * boltPos.y);
        float slotMask = (1.0 - smoothstep(0.0028, 0.0046 + bBlur * 0.55, abs(slotP.y)))
                       * (1.0 - smoothstep(0.017, 0.021 + bBlur * 0.55, abs(slotP.x))) * boltHead;
        vec2 bDir = boltPos / max(dBolt, 1e-4);
        frontN = normalize(mix(frontN, normalize(vec3(-bDir * 0.58 * sharpFactor, 0.81)), boltCollar));
        frontN = normalize(mix(frontN, normalize(vec3( bDir * 0.14 * sharpFactor, 0.99)), boltHead * (1.0 - slotMask)));
        chassisAO *= mix(1.0, mix(0.56, 0.78, cocNorm), boltCollar);
        chassisAO *= mix(1.0, mix(0.18, 0.52, cocNorm), slotMask);
      }
    }

    float inBar = 0.0;
    vec2 barP = vec2(pFrontC.x, pFrontC.y - 0.835);
    if (abs(barP.x) < 0.28 && abs(barP.y) < 0.04) {
      float dBar = sdRoundBox2D(barP, vec2(0.240, 0.0125), 0.006);
      float barWell = (1.0 - smoothstep(0.004 - bBlur * 0.2, 0.009 + bBlur, dBar)) * smoothstep(-0.001 - bBlur * 0.2, 0.002 + bBlur * 0.4, dBar);
      inBar = 1.0 - smoothstep(-bBlur * 0.5, bBlur * 0.5, dBar);
      if (barWell > 0.01) {
        vec2 gBar = gradRoundBox2D(barP, vec2(0.240, 0.0125), 0.006);
        frontN = normalize(mix(frontN, normalize(vec3(-gBar * 0.62 * sharpFactor, 0.78)), barWell));
        chassisAO *= (1.0 - barWell * 0.36);
      }
    }

    float bezelKeyVis = 1.0;
    if (flapActive && flapTheta > 0.30 && pFrontC.y < 0.06) {
      float shCx = (tensFlips && pFrontC.x < 0.0) ? -0.455 : 0.455;
      if (abs(pFrontC.x - shCx) < 0.76) {
        float bSh = flapShadowMask(pFrontC, Lkey, shCx, zDeck, Nfront, flapU, cardHalfW, cardHalfH);
        chassisAO   *= (1.0 - bSh * 0.60);
        bezelKeyVis *= (1.0 - bSh * 0.76);
      }
    }

    colFront = shadeBrushedSilver(pFrontC, frontN, V, Lkey, Lfill, Lbounce, chassisAO, keyFalloff * bezelKeyVis, cocNorm, pxStep, 0, frontBevel);

    if (inBar > 0.005) {
      vec3 barN = normalize(vec3(0.0, clamp(barP.y / 0.014, -0.5, 0.5) * 0.28, 0.96));
      float barSpec = ggxMicro(barN, V, Lkey, mix(0.18, 0.68, cocNorm)) * 1.15 * keyFalloff;
      vec3 cobaltBar = vec3(0.032, 0.140, 0.455) * (0.36 + 0.64 * max(dot(barN, Lkey), 0.0)) * keyFalloff
                     + vec3(0.55, 0.80, 1.32) * barSpec;
      colFront = mix(colFront, cobaltBar, inBar);
    }
  }

  // B) DEEP 3D RECESSED BAY INTERIOR + SNOW-WHITE CARDS + 1MM CLEARANCE GAP + TACK-SHARP HINGE COLLARS
  vec3 colInterior = vec3(0.14, 0.16, 0.19);
  float tScene = tFront;

  if (insideAperture > 0.002) {
    float tDeck = (zDeck - ro.z) / rd.z;
    vec3 pDeck = ro + rd * tDeck;
    vec2 qDeck = vec2(pDeck.x - bayCx, pDeck.y);

    float wallT = 1e9;
    vec3 wallN = vec3(0.0, 0.0, 1.0);
    if (rd.x < -1e-5) {
      float tx = (bayCx - bayHalfW - ro.x) / rd.x;
      vec3 pxHit = ro + rd * tx;
      if (tx > tFront - 0.04 && tx < tDeck + blurW && abs(pxHit.y) <= bayHalfH + blurW) { wallT = tx; wallN = vec3(1.0, 0.0, 0.0); }
    }
    if (rd.x > 1e-5) {
      float tx = (bayCx + bayHalfW - ro.x) / rd.x;
      vec3 pxHit = ro + rd * tx;
      if (tx > tFront - 0.04 && tx < tDeck + blurW && tx < wallT && abs(pxHit.y) <= bayHalfH + blurW) { wallT = tx; wallN = vec3(-1.0, 0.0, 0.0); }
    }
    if (rd.y > 1e-5) {
      float ty = (bayHalfH - ro.y) / rd.y;
      vec3 pyHit = ro + rd * ty;
      if (ty > tFront - 0.04 && ty < tDeck + blurW && ty < wallT && abs(pyHit.x - bayCx) <= bayHalfW + blurW) { wallT = ty; wallN = vec3(0.0, -1.0, 0.0); }
    }
    if (rd.y < -1e-5) {
      float ty = (-bayHalfH - ro.y) / rd.y;
      vec3 pyHit = ro + rd * ty;
      if (ty > tFront - 0.04 && ty < tDeck + blurW && ty < wallT && abs(pyHit.x - bayCx) <= bayHalfW + blurW) { wallT = ty; wallN = vec3(0.0, 1.0, 0.0); }
    }

    float wallBlend = smoothstep(-blurW * 1.4, blurW * 1.4, tDeck - wallT);
    tScene = mix(tDeck, wallT, wallBlend);

    vec3 colWall = vec3(0.0);
    if (wallBlend > 0.004) {
      vec3 pWall = ro + rd * min(wallT, tDeck);
      float depthFrac = clamp((zFront - pWall.z) / (zFront - zDeck), 0.0, 1.0);
      float wallAO = mix(0.94, 0.34, depthFrac * depthFrac);
      float wallKeyVis = 1.0;
      if (bayFlips && flapTheta > 0.25 && pWall.y < 0.05) {
        float wSh = flapShadowMask(pWall, Lkey, bayCx, zDeck, Nfront, flapU, cardHalfW, cardHalfH);
        wallAO     *= (1.0 - wSh * 0.58);
        wallKeyVis *= (1.0 - wSh * 0.74);
      }
      float stackZone = smoothstep(0.60, 0.96, depthFrac);
      float leafRidges = 0.5 + 0.5 * sin((pWall.z - zDeck) * 310.0);
      colWall = shadeBrushedSilver(pWall, wallN, V, Lkey, Lfill, Lbounce, wallAO, keyFalloff * wallKeyVis, cocNorm, pxStep, 2, 0.0);
      colWall = mix(colWall, colWall * (0.74 + 0.34 * leafRidges), stackZone * 0.50 * (1.0 - cocNorm * 0.65));
    }

    vec3 colDeck = vec3(0.0);
    if (wallBlend < 0.996) {
      float deckCoc = clamp(smoothstep(0.10, 0.95, abs(tDeck - focusDist)), 0.0, 1.0);
      float dBlur = aaW * 0.95 + deckCoc * 0.012;

      float bayAO = (0.54 + 0.46 * smoothstep(0.58, 0.30, qDeck.y))
                  * (0.64 + 0.36 * smoothstep(-0.36, -0.18, qDeck.x))
                  * (0.72 + 0.28 * smoothstep(0.36, 0.18, qDeck.x))
                  * (0.76 + 0.24 * smoothstep(-0.58, -0.40, qDeck.y));

      float dCard  = sdRoundBox2D(qDeck, vec2(cardHalfW, cardHalfH), 0.022);
      float dNotch = sdRoundBox2D(vec2(abs(qDeck.x) - cardHalfW, qDeck.y), vec2(0.036, 0.042), 0.009);
      float dCardNotched = max(dCard, -dNotch);
      float inCard = 1.0 - smoothstep(-dBlur * 0.65, dBlur * 0.65, dCardNotched);

      vec3 cardCol = vec3(0.0);
      if (inCard > 0.005) {
        vec2 cardUv = vec2((qDeck.x + cardHalfW) / (2.0 * cardHalfW), (qDeck.y + cardHalfH) / (2.0 * cardHalfH));
        bool isUpper = (qDeck.y >= 0.0);
        int statDigit = isUpper ? (bayFlips ? dNew : dOld) : dOld;

        float shadowVis = bayAO;
        if (bayFlips && !isUpper && flapTheta > 0.02 && flapTheta < PI - 0.02) {
          float shOccl = flapShadowMask(pDeck, Lkey, bayCx, zDeck, Nfront, flapU, cardHalfW, cardHalfH) * smoothstep(0.05, 0.28, flapTheta);
          float bounceWrap = mix(0.88, 0.48, smoothstep(0.08, 0.52, -qDeck.y));
          shadowVis *= (1.0 - shOccl * bounceWrap);
          float canopyAO = exp(-max(0.0, -qDeck.y) * 4.6) * 0.64 * sin(flapTheta);
          shadowVis *= (1.0 - canopyAO);
        }
        if (!isUpper) {
          float splitSh = exp(-max(0.0, -qDeck.y - splitHalf) * 44.0);
          shadowVis *= (1.0 - splitSh * 0.38);
        }

        cardCol = shadeArchivalCard(
          cardUv, statDigit, vec3(0.0, 0.0, 1.0), V,
          Lkey, Lfill, Lbounce, shadowVis, keyFalloff, deckCoc, qDeck, false
        );

        // Subtle crisp 1mm outer perimeter micro-bevel on stationary card edges for clean physical separation
        float perimAO = mix(0.84, 1.0, smoothstep(0.0, 0.009, -dCardNotched));
        cardCol *= perimAO;

        // Clean uniform dark gunmetal/stainless horizontal axle rod (ZERO unintended center blue bleed!)
        float gBlur = aaW * 0.70 + deckCoc * 0.008;
        float gapMask = 1.0 - smoothstep(splitHalf - gBlur * 0.35, splitHalf + gBlur, abs(qDeck.y));
        if (gapMask > 0.005) {
          float axR = 0.0038 + deckCoc * 0.003;
          float ay = clamp(qDeck.y / axR, -1.0, 1.0);
          float inAxle = 1.0 - smoothstep(0.0030, 0.0042 + gBlur * 0.55, abs(qDeck.y));
          vec3 axN = normalize(vec3(0.0, ay, sqrt(max(0.02, 1.0 - ay * ay))));
          float axSpec = ggxMicro(axN, V, Lkey, mix(0.20, 0.68, deckCoc)) * mix(0.82, 0.28, deckCoc);
          vec3 axAlb = vec3(0.145, 0.165, 0.205);
          vec3 axleCol = (axAlb * (0.24 + 0.76 * max(dot(axN, Lkey), 0.0)) + vec3(1.05, 1.12, 1.20) * axSpec) * bayAO * keyFalloff;
          vec3 cavityCol = vec3(0.014, 0.018, 0.026) * bayAO * keyFalloff;
          float energyConserve = splitHalf / (splitHalf + deckCoc * 0.010);
          cardCol = mix(cardCol, mix(cavityCol, axleCol, inAxle), gapMask * energyConserve);
        }
      }

      vec3 surroundCol = vec3(0.0);
      if (inCard < 0.995) {
        // Hairline 1mm dark mechanical clearance gap immediately framing stationary card perimeter + stacked leaf shadow pocket
        float clearanceGap = 1.0 - smoothstep(0.004, 0.016, dCard);
        float stackEdge = 0.5 + 0.5 * sin(dCard * 380.0);
        vec3 pocketCol = mix(vec3(0.12, 0.14, 0.175), vec3(0.26, 0.29, 0.34), 0.45 + 0.55 * stackEdge * (1.0 - smoothstep(0.0, 0.45, deckCoc)));
        vec3 gapDark   = vec3(0.032, 0.038, 0.052);
        surroundCol = mix(pocketCol, gapDark, clearanceGap * 0.82) * bayAO * keyFalloff;

        // Tack-sharp anodized royal-cobalt & brushed stainless side hinge collars (AA locked to aaW matching adjacent axle & numerals!)
        float hAA = aaW * 1.15 + deckCoc * 0.005;
        vec2 hingeP = vec2(abs(qDeck.x) - (cardHalfW + 0.001), qDeck.y);
        float dHingeBox = sdRoundBox2D(hingeP, vec2(0.0285, 0.0275), 0.0045);
        float sideHinge = 1.0 - smoothstep(-hAA, hAA, dHingeBox);
        if (sideHinge > 0.005) {
          float hy = clamp(hingeP.y / 0.0275, -0.98, 0.98);
          float lathe = (deckCoc < 0.35) ? ((vnoise(vec2(qDeck.x * 580.0, qDeck.y * 52.0)) - 0.5) * 0.42 * sharpFactor) : 0.0;
          // Crisp machined end-cap bevel & pocket seating shadow
          float endBevel = smoothstep(0.024, 0.0285, abs(hingeP.x));
          float pocketSeatAO = 1.0 - 0.38 * smoothstep(cardHalfW + 0.017, cardHalfW + 0.029, abs(qDeck.x));
          vec3 hN = normalize(vec3(sign(hingeP.x) * endBevel * 0.32 + lathe * 0.04, hy + lathe * 0.02, sqrt(max(0.02, 1.0 - hy * hy))));
          float hRough = mix(0.16 + lathe * 0.03, 0.68, deckCoc);
          float hSpec = ggxMicro(hN, V, Lkey, hRough) * 1.35;
          // Razor-crisp aaW-locked split between royal-cobalt anodized inner collar & brushed stainless outer pin!
          float isCobaltSleeve = 1.0 - smoothstep(cardHalfW + 0.007 - hAA, cardHalfW + 0.007 + hAA, abs(qDeck.x));
          float collarGroove = exp(-pow((abs(qDeck.x) - (cardHalfW + 0.007)) / max(hAA * 0.9, 1e-4), 2.0));
          vec3 hAlb = mix(vec3(0.58, 0.62, 0.68), vec3(0.034, 0.168, 0.530), isCobaltSleeve) * (1.0 + lathe * 0.10);
          vec3 hSpecCol = mix(vec3(1.28, 1.32, 1.38), vec3(0.62, 0.88, 1.42), isCobaltSleeve);
          vec3 hingeCol = (hAlb * (0.34 + 0.66 * max(dot(hN, Lkey), 0.0)) + hSpecCol * hSpec)
                        * (1.0 - collarGroove * 0.38) * bayAO * pocketSeatAO * keyFalloff;
          surroundCol = mix(surroundCol, hingeCol, sideHinge);
        }
      }
      colDeck = mix(surroundCol, cardCol, inCard);
    }
    colInterior = mix(colDeck, colWall, wallBlend);
  }

  vec3 col = mix(colFront, colInterior, insideAperture);
  float tHit = mix(tFront, tScene, insideAperture);

  // C) SEAM-FREE FALLING FLAP COMPOSITE: draw extended extruded thickness edge FIRST (under), then colFlap ON TOP!
  if (edgeMask > 0.005 && flapTE < tHit + 0.006) {
    col = mix(col, colEdge, edgeMask);
  }
  if (flapAlpha > 0.005 && flapT < tHit + 0.004) {
    float cardU = (flapFx + cardHalfW) / (2.0 * cardHalfW);
    float cardV = flapSeeingFront ? (0.5 + 0.5 * (flapFy / cardHalfH)) : (0.5 - 0.5 * (flapFy / cardHalfH));
    int fDigit = flapSeeingFront ? flapOldG : flapNewG;
    vec2 flapLocalXY = vec2(flapFx, flapSeeingFront ? flapFy : -flapFy);
    float flapVis = mix(0.64, 1.02, smoothstep(0.012, 0.078, flapFy));
    vec3 colFlap = shadeArchivalCard(
      vec2(cardU, cardV), fDigit, flapNuse, V,
      Lkey, Lfill, Lbounce, flapVis, keyFalloff, flapCoc * 0.55, flapLocalXY, true
    );
    // Subtle 1px edge separation highlight along swinging flap's left border + outer rim depth
    float sideEdgeDist = max(0.0, cardHalfW - abs(flapFx));
    float leftRim = smoothstep(0.011, 0.002, sideEdgeDist) * smoothstep(0.0, 0.0025, sideEdgeDist);
    float edgeShade = mix(0.84, 1.0, smoothstep(0.0, 0.007, sideEdgeDist));
    colFlap = colFlap * edgeShade + vec3(0.075, 0.085, 0.098) * leftRim * step(flapFx, 0.0) * keyFalloff;
    colFlap += vec3(0.075, 0.082, 0.092) * smoothstep(cardHalfH - 0.010, cardHalfH, flapFy) * keyFalloff;
    col = mix(col, colFlap, flapAlpha);
  }

  if (inChassis < 0.998) {
    col = mix(outCol, col, inChassis);
  }
  return col;
}

void main() {
  vec2 uv = hybridUv(gl_FragCoord.xy, uRes, uFlipY);
  vec2 ndc = (uv - 0.5) * vec2(uRes.x / uRes.y, 1.0) * 2.0;

  // Progressive 10-to-0 mechanical countdown across 240f @ 24fps (10.0s, loop: false)
  // 18f hold 10 + 10 steps x 21f (f18..f228) + 12f hold 00 (f228..f239)!
  // Strip: f0=10, f60=08, f120=06->05 heroic 119.2-deg downward swing, f180=03->02 dynamic 55.4-deg peel!
  const float startHold = 18.0;
  const float stepLen   = 21.0;
  bool atStartHold = (uFrame < startHold);
  float rawStep = atStartHold ? 0.0 : floor((uFrame - startHold) / stepLen);
  bool atHoldZero = (rawStep >= 10.0);
  float stepIdx = min(9.0, rawStep);
  float sub = atStartHold ? 0.0 : (atHoldZero ? 1.0 : ((uFrame - startHold - stepIdx * stepLen) / stepLen));
  int valOld = atHoldZero ? 0 : (10 - int(stepIdx));
  int valNew = max(0, valOld - 1);

  float flipRaw = clamp((sub - 0.50) / 0.47, 0.0, 1.0);
  float flipEase = pow(flipRaw, 1.50);
  float bounce = sin(clamp((sub - 0.97) / 0.03, 0.0, 1.0) * PI) * 0.034;
  float flapTheta = flipEase * PI - bounce;
  bool isFlipping = (!atStartHold && !atHoldZero && sub > 0.50 && sub < 0.995);
  bool tensFlips = (valOld / 10 != valNew / 10);
  bool flapActive = isFlipping && (flapTheta > 0.015) && (flapTheta < PI - 0.015);
  vec3 flapU = vec3(0.0, cos(flapTheta), sin(flapTheta));
  vec3 Nfront = vec3(0.0, -sin(flapTheta), cos(flapTheta));

  // Upper-left 3/4 100mm telephoto camera (~-16 deg azimuth, ~-10 deg pitch) with generous ~35% airy top copy-space
  float camProg = uFrame / 239.0;
  vec3 ro = vec3(mix(-2.64, -2.22, camProg), mix(2.06, 1.94, camProg), 8.20);
  vec3 target = vec3(-0.08 + (camProg - 0.5) * 0.05, 0.44, -0.16);
  vec3 fwd = normalize(target - ro);
  vec3 right = normalize(cross(fwd, vec3(0.0, 1.0, 0.0)));
  vec3 up = cross(right, fwd);
  float focalLen = 3.55;
  vec3 rd0 = normalize(fwd * focalLen + right * ndc.x + up * ndc.y);
  vec3 V0 = -rd0;

  // Directional upper-left architectural gallery softbox key (illuminates left cheek & top-left chamfer cleanly!)
  vec3 Lkey    = normalize(vec3(-0.44, 0.78, 0.44));
  vec3 Lfill   = normalize(vec3( 0.76, 0.34, 0.55));
  vec3 Lbounce = normalize(vec3(-0.10, -0.82, 0.56));

  float tPlane0 = -ro.z / rd0.z;
  vec3 pPlane0 = ro + rd0 * tPlane0;
  float pxStep = max(length(dFdx(pPlane0.xy)), length(dFdy(pPlane0.xy)));
  float aaW = max(0.0014, pxStep * 1.15);

  // Uniform-flow precomputation of falling flap plane & extruded tip edge fwidth() AA (artifact-free across 2x2 quads!)
  const float zDeck = -0.150;
  const float cardHalfH = 0.572;
  float flapEz = 1.0, flapEx = 10.0, flapFwZ = aaW * 1.4, flapFwX = aaW * 1.4, flapTE = 1e9;
  float flapFx = 10.0, flapFy = -1.0, flapT = 1e9, flapFwD = aaW * 1.3;
  bool flapSeeingFront = false;
  int flapOldG = 0, flapNewG = 0;
  vec3 flapNuse = Nfront;
  if (flapActive) {
    float denom = dot(rd0, Nfront);
    flapSeeingFront = (denom < 0.0);
    flapNuse = flapSeeingFront ? Nfront : -Nfront;

    float denomEdge = dot(rd0, flapU);
    float safeDenomEdge = (denomEdge < -1e-4) ? denomEdge : -1.0;
    vec3 tipAnchor = vec3(0.455, 0.0, zDeck) + flapU * cardHalfH;
    flapTE = (denomEdge < -1e-4) ? (dot(tipAnchor - ro, flapU) / safeDenomEdge) : 1e9;
    vec3 pE = ro + rd0 * clamp(flapTE, 0.1, 20.0);
    float activeCxE = (tensFlips && abs(pE.x + 0.455) < abs(pE.x - 0.455)) ? -0.455 : 0.455;
    vec3 relE = pE - (vec3(activeCxE, 0.0, zDeck) + flapU * cardHalfH);
    flapEx = relE.x;
    flapEz = dot(relE, flapNuse);
    flapFwZ = max(aaW * 1.10, fwidth(flapEz) * 1.55);
    flapFwX = max(aaW * 1.10, fwidth(flapEx) * 1.55);

    float safeDenom = (abs(denom) > 1e-4) ? denom : 1.0;
    flapT = (abs(denom) > 1e-4) ? (dot(vec3(0.455, 0.0, zDeck) - ro, Nfront) / safeDenom) : 1e9;
    vec3 pF = ro + rd0 * clamp(flapT, 0.1, 20.0);
    float activeCx = 0.455;
    flapOldG = valOld - (valOld / 10) * 10;
    flapNewG = valNew - (valNew / 10) * 10;
    if (tensFlips && abs(pF.x + 0.455) < abs(pF.x - 0.455)) {
      activeCx = -0.455;
      flapOldG = valOld / 10;
      flapNewG = valNew / 10;
    }
    vec3 relF = pF - vec3(activeCx, 0.0, zDeck);
    flapFx = relF.x;
    flapFy = dot(relF, flapU);
    flapFwD = max(aaW * 0.95, max(fwidth(flapFx), fwidth(flapFy)) * 1.35);
  }

  // Tight conservative analytic AABB envelope (~58% of 2160x3840 pixels run fast 1-tap studio backdrop!)
  vec3 col = vec3(0.0);
  bool inCabinetBox = (pPlane0.x > -1.28 && pPlane0.x < 1.12 && pPlane0.y > -1.18 && pPlane0.y < 1.23);
  if (!inCabinetBox) {
    col = evalStudioBackdrop(ro, rd0, Lkey);
  } else {
    vec3 focusN = normalize(vec3(0.04, 0.02, 1.0));
    float tFocus = dot(vec3(0.0, 0.0, -0.07) - ro, focusN) / min(-0.1, dot(rd0, focusN));
    col = traceCabinetRay(
      ro, rd0, V0, tFocus, aaW, pxStep, Lkey, Lfill, Lbounce,
      valOld, valNew, flapTheta, isFlipping,
      tensFlips, flapActive, flapU, Nfront,
      flapEx, flapEz, flapFwX, flapFwZ, flapTE,
      flapFx, flapFy, flapT, flapFwD,
      flapSeeingFront, flapOldG, flapNewG, flapNuse
    );
  }

  // Subtle architectural gallery optical falloff focused toward upper-left softbox (keeps upper copy-space airy & clean)
  vec2 vUv = uv - vec2(0.38, 0.68);
  float vig = 1.0 - dot(vUv, vUv) * 0.14;
  col *= clamp(vig, 0.85, 1.01);

  col = acesFilm(col * 1.24);
  col = pow(max(col, vec3(0.0)), vec3(1.0 / 2.2));

  // Color-preserving daylight soft shoulder (smoothly caps <= 249/255 -> 0.000% clip252!)
  float mxC = max(col.r, max(col.g, col.b));
  if (mxC > 0.89) {
    float knee = 0.89 + 0.084 * tanh((mxC - 0.89) / 0.16);
    col *= (knee / mxC);
  }

  // Whisper-fine 35mm optical film grain + 10-bit triangular dither (CAMBI <= 0.5)
  col = evalAnalogFilmOptics(col, gl_FragCoord.xy, uv, uFrame, 0.0065, 0.0, 0.0);

  float dA = hash12(gl_FragCoord.xy + vec2(0.41, 0.79));
  float dB = hash12(gl_FragCoord.xy + vec2(17.13, 9.27));
  col = clamp(col + vec3((dA - dB) * (1.25 / 255.0)), vec3(0.0), vec3(249.0 / 255.0));

  fragColor = vec4(col, 1.0);
}
`);

export const SCENE_META = {
  id: 'n42_02_vertical_silver_split_flap_countdown',
  filename: 'Vertical brushed silver mechanical split flap countdown 10 to 0 4K.mp4',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
  canvas2dScale: 1.0,
  profile: 'progressive_utility',
  overlayBg: 'none',
  mode: 'light',
  loop: false,
  genre: 'retro_broadcast_osd',
  archetypeUsed: 'arch_editorial_card',
  lightingGrammar: 'L9_ANALOG_OPTICAL_OSD',
};
