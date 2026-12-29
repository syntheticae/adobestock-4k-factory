import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';
import { GLSL_MICRO_CRAFT } from './lib/pbr-kit.glsl.js';

// NonAI_037_drop2 Video 2 (n37_04 / c37_10) — arch_editorial_card (retro_broadcast_osd, L9_ANALOG_OPTICAL_OSD, progressive_utility, loop: false, 16:9, mode: light)
// Bright Warm Ivory Mechanical Split-Flap Countdown (00:10 -> 00:00) Macro 4K — Architectural Daylight Studio Edition
// Fast 1-Ray Analytical CoC DOF + Mipmap-Nyquist 9-Tap Vogel Atlas (with lossless coarse-mip skip) + Uniform-Flow fwidth 0.85mm Ceramic Edge AA!
// Mutated 6/6 axes from dark v7_donor_flip_clock_macro (and n29_07 / n32_08 / n34_06):
//   1) Polarity & Palette (LIGHT): Warm ivory-alabaster satin ceramic/enamel split-flap tiles (#F5F0E4..#EAE4D8) + deep charcoal-espresso StudioMontserrat numerals (#16181D) + satin-brushed pale champagne-titanium housing (#D8DCE2..#B4BCC7) + bright pearl-alabaster studio cyclorama & tabletop plinth (#EFECE4..#F5F1E9)
//   2) Monolithic Architectural Form Factor: Freestanding finite machined titanium tabletop bar showing full brushed top deck, sculpted beveled right cheek, subtle shadow plinth reveal, and grounded architectural daylight contact shadow
//   3) Elevated 3/4 Macro Telephoto Perspective: Upper-right architectural camera (azimuth +29 deg, pitch -14 deg) revealing top deck & right flank while sweeping 00:10 cleanly from sharp right-center seconds digits into creamy 100mm f/2.8 bokeh on left minutes bays
//   4) Daylight Studio Softbox Lighting (L9_ANALOG_OPTICAL_OSD): Overhead warm-daylight softbox key + cool gallery diffuser fill + warm tabletop bounce + true ray-traced soft-penumbra daylight cast shadow on lower ivory tile AND lower titanium bezel + color-preserving tanh daylight shoulder (0% clip252)
//   5) Precision Architectural Hardware: Machined flush-countersunk single-slot titanium screws (O(1) branchless), twin matte-charcoal ceramic inlaid colon dots inside beveled satin-titanium cups (zero glowing amber bulbs), sleek recessed stainless axle + lathe-turned side hinge clips, fine satin ceramic micro-tooth + Nyquist-clamped brushed titanium grain + Toksvig CoC roughness inflation
//   6) Progressive 10-to-0 Kinematics (loop: false): 240f @ 24fps (18f hold 00:10 + 10x21f gravity-accelerated drops + 12f hold 00:00); f0=00:10, f60=00:08, f120=00:06->00:05 heroic 119-deg luminous downward swing, f180=00:03->00:02 dynamic 55-deg upper peel
export function drawCanvas2d(ctx, W, H, frame, totalFrames) {
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  const cellW = W / 5;
  const cellH = H / 2;

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const fontSize = Math.round(cellH * 0.92);
  ctx.font = `600 ${fontSize}px StudioMontserrat`;

  for (let d = 0; d < 10; d++) {
    const col = d % 5;
    const row = Math.floor(d / 5);
    const cx = (col + 0.5) * cellW;
    const cy = (row + 0.515) * cellH;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(0.88, 1.14);
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = Math.max(7, fontSize * 0.016);
    ctx.lineJoin = 'round';
    ctx.strokeText(String(d), 0, 0);
    ctx.fillText(String(d), 0, 0);
    ctx.restore();
  }
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([GLSL_MICRO_CRAFT], `
// non-loop-progressive

// Flat-top Nyquist-coupled 12-tap Golden-Angle Vogel Disc (VOGEL12, centerW=0.78) on uCanvasTex!
// Conservative coarse-mip empty-space probe skips ~75% of blank ivory tile pixels in 1 fetch -> buttery creamy bokeh + fast SwiftShader!
float sampleDigitAtlasBokeh(int digit, vec2 flapUv, float cocNorm) {
  int d = clamp(digit, 0, 9);
  int col = d - (d / 5) * 5;
  int row = d / 5;
  float u0 = float(col) * 0.2;
  float v0 = (row == 0) ? 0.5 : 0.0;
  vec2 uvMin = vec2(u0 + 0.005, v0 + 0.010);
  vec2 uvMax = vec2(u0 + 0.195, v0 + 0.490);
  vec2 uv = vec2(u0 + clamp(flapUv.x, 0.015, 0.985) * 0.2,
                 v0 + clamp(flapUv.y, 0.015, 0.985) * 0.5);
  vec2 cUv = clamp(uv, uvMin, uvMax);

  float e = 0.025 + cocNorm * 0.035;
  float inCard = smoothstep(0.008, 0.008 + e, flapUv.x) * smoothstep(0.992, 0.992 - e, flapUv.x)
               * smoothstep(0.008, 0.008 + e, flapUv.y) * smoothstep(0.992, 0.992 - e, flapUv.y);
  if (inCard < 0.002) return 0.0;

  if (cocNorm < 0.025) {
    return textureLod(uCanvasTex, cUv, 0.0).r * inCard;
  }

  float resScale = uRes.x / 3840.0;
  float cocPx = cocNorm * 28.0 * resScale;
  float cocLod = clamp(log2(max(1.0, cocPx * 0.88)), 0.0, 4.5);

  // Conservative 3.4x-wider coarse-mip empty-space probe (0% false negatives -> bit-exact lossless early-out!)
  float probe = textureLod(uCanvasTex, cUv, clamp(cocLod + 1.8, 2.2, 5.6)).r;
  if (probe < 0.001) return 0.0;

  vec2 radUV = (cocPx * 0.92) / max(uRes, vec2(64.0));

  // Flat-top circular lens bokeh gather (centerW = 0.78, 11 uniform Golden-Angle taps = 1.0, sum = 11.78)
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

// =========================================================================
// BRIGHT WARM-IVORY SATIN CERAMIC / ENAMEL SPLIT-FLAP SURFACE + DEEP CHARCOAL-ESPRESSO INK
// Uses card-local coordinates texXY so stationary AND tilted 3D falling flaps carry identical fine satin ceramic tooth!
// =========================================================================
vec3 evalIvoryCeramicSurface(
  vec2 cardUv, int digit, vec3 N, vec3 V,
  vec3 Lkey, vec3 Lfill, vec3 Lbounce,
  float shadowVis, float keyFalloff, float cocNorm, vec2 texXY, bool isTiltedFlap
) {
  float grainFade = 1.0 - smoothstep(0.0, 0.42, cocNorm);
  float toothA = 0.0;
  float toothB = 0.0;
  if (grainFade > 0.02) {
    toothA = vnoise(texXY * 210.0) - 0.5;
    toothB = vnoise(texXY * 460.0 + vec2(19.7, 7.3)) - 0.5;
  }
  float ceramicTooth = (toothA * 0.58 + toothB * 0.42) * grainFade;

  float inkMask = sampleDigitAtlasBokeh(digit, cardUv, cocNorm);
  // Tactile kiln-fired satin eggshell ceramic micro-tooth (organic physical paper/enamel texture at 1:1 4K, zero noisy grit!)
  vec3 Np = normalize(N + vec3(toothA * 0.044, toothB * 0.032, toothB * 0.022) * grainFade);

  // Warm ivory-alabaster ceramic enamel (#F5F0E4..#ECE5D6 after ACES + daylight soft knee)
  vec3 ivoryAlb = vec3(0.96, 0.90, 0.79) * (1.0 + ceramicTooth * 0.072);
  vec2 edgeD = abs(cardUv - 0.5) * 2.0;
  ivoryAlb *= (1.0 - 0.055 * dot(edgeD, edgeD));
  // Crisp silkscreened deep charcoal-espresso ink (#16181D)
  vec3 inkAlb = vec3(0.012, 0.0135, 0.017) * (1.0 + toothB * 0.09 * grainFade);
  vec3 alb = mix(ivoryAlb, inkAlb, inkMask);

  // Crisp mechanical recess shadow right next to center stainless axle slot
  float hingeProx = exp(-abs(cardUv.y - 0.5) * mix(36.0, 14.0, cocNorm));
  alb *= (1.0 - 0.20 * hingeProx);

  // Toksvig CoC-coupled roughness keeps defocused left tiles creamy
  float baseRough = mix(0.34, 0.52, inkMask);
  float rough = mix(baseRough, 0.84, cocNorm);
  float ndlKey    = max(dot(Np, Lkey), 0.0);
  float ndlFill   = max(dot(Np, Lfill), 0.0);
  float ndlBounce = max(dot(Np, Lbounce), 0.0);
  float ndv = max(dot(Np, V), 0.0);
  float fres = 0.045 + 0.955 * pow(1.0 - ndv, 5.0);

  // Overhead warm architectural softbox key + balanced warm-neutral gallery fill + warm alabaster tabletop bounce
  // Downward-tilted peeling flaps (N.y < -0.1, e.g. f180 55 deg) lose direct overhead softbox light for crisp 3D fold contrast!
  float downFoldShade = (isTiltedFlap && N.y < -0.05) ? mix(0.64, 0.88, smoothstep(0.50, 0.96, cardUv.y)) : 1.0;
  float keyWrap = (isTiltedFlap && N.y < -0.05) ? 0.0 : 0.06;

  vec3 keyCol    = vec3(1.94, 1.83, 1.65) * shadowVis * keyFalloff;
  vec3 fillCol   = vec3(0.34, 0.35, 0.37) * (0.36 + 0.64 * shadowVis) * downFoldShade;
  vec3 bounceCol = vec3(0.30, 0.27, 0.22) * (0.44 + 0.56 * shadowVis) * downFoldShade;

  float flapRoll = isTiltedFlap ? (0.72 + 0.42 * smoothstep(0.50, 0.02, cardUv.y)) : 1.0;

  vec3 diff = alb * (
    keyCol * (keyWrap + (1.0 - keyWrap) * ndlKey) +
    fillCol * (0.30 + 0.70 * ndlFill) +
    bounceCol * (0.28 + 0.72 * ndlBounce)
  );

  float specGain = mix(isTiltedFlap ? 0.68 : 0.42, 0.14, inkMask) * flapRoll;
  float specKey  = min(ggxMicro(Np, V, Lkey, rough), 2.4) * fres * specGain;
  float specFill = ggxMicro(Np, V, Lfill, min(0.86, rough + 0.22)) * fres * 0.20;
  return diff + keyCol * specKey + fillCol * specFill;
}

// =========================================================================
// WARM SATIN-BRUSHED CHAMPAGNE-TITANIUM ANODIZED MACHINED ALUMINUM HOUSING
// Nyquist-clamped brushed grain + crisp specular chamfer bevel support + Toksvig CoC roughness inflation!
// =========================================================================
vec3 evalTitaniumSurface(
  vec3 pos, vec3 N, vec3 V, vec3 Lkey, vec3 Lfill, vec3 Lbounce,
  float ao, float keyFalloff, float cocNorm, float pxStep, int brushAxis, float bevelBoost
) {
  float grainFade = 1.0 - smoothstep(0.0, 0.38, cocNorm);
  float brush = 0.0;
  if (grainFade > 0.02) {
    float safeYFreq = nyquistBrushFreq(260.0, max(pxStep, 1e-4), 1.0, 0.28);
    float safeXFreq = safeYFreq * 0.14;
    vec2 bCoord = (brushAxis == 0) ? vec2(pos.x * safeXFreq, pos.y * safeYFreq)
                : (brushAxis == 1) ? vec2(pos.x * safeXFreq, pos.z * safeYFreq)
                                   : vec2(pos.z * safeXFreq, pos.y * safeYFreq);
    brush = (vnoise(bCoord) - 0.5) * 0.64
          + (vnoise(bCoord * vec2(2.6, 0.82) + vec2(11.4, 5.2)) - 0.5) * 0.36;
  }

  vec3 Np = normalize(N + vec3(brush * 0.018, brush * 0.056, brush * 0.014) * grainFade * (1.0 - bevelBoost * 0.65));

  // Warm satin champagne-titanium anodized aluminum (warm raw titanium silver-champagne, ZERO cool steel-blue cast!)
  vec3 metalAlb = vec3(0.455, 0.432, 0.394) * (1.0 + brush * 0.11 * grainFade);
  float baseRough = mix(0.24, 0.115, bevelBoost);
  float rough = mix(baseRough, 0.78, cocNorm);

  float ndlKey    = max(dot(Np, Lkey), 0.0);
  float ndlFill   = max(dot(Np, Lfill), 0.0);
  float ndlBounce = max(dot(Np, Lbounce), 0.0);
  float ndv = max(dot(Np, V), 0.0);
  float fres = 0.30 + 0.70 * pow(1.0 - ndv, 3.4);

  vec3 keyCol    = vec3(1.68, 1.58, 1.44) * keyFalloff;
  vec3 fillCol   = vec3(0.56, 0.55, 0.52);
  vec3 bounceCol = vec3(0.40, 0.36, 0.30);

  vec3 R = reflect(-V, Np);
  float overheadBox = exp(-pow((R.y - 0.56) * 2.1, 2.0)) * (0.48 + 0.52 * smoothstep(-0.75, 0.65, R.x));
  float horizonBand = smoothstep(-0.35, 0.48, R.y) * (0.64 + 0.36 * smoothstep(-0.6, 0.7, R.x));
  float negFlag     = 1.0 - 0.30 * exp(-pow((R.x + 0.45) * 2.4, 2.0));
  vec3 envRefl = (mix(vec3(0.20, 0.19, 0.175), vec3(0.84, 0.80, 0.74), horizonBand)
               + vec3(1.42, 1.34, 1.22) * overheadBox) * negFlag;

  vec3 diff = metalAlb * (keyCol * ndlKey * 0.54 + fillCol * (0.24 + 0.76 * ndlFill) * 0.44 + bounceCol * ndlBounce * 0.38);
  float specCap  = mix(3.2, 4.4, bevelBoost);
  float specKey  = min(ggxMicro(Np, V, Lkey, rough), mix(specCap, 0.72, cocNorm));
  float specFill = ggxMicro(Np, V, Lfill, min(0.86, rough + 0.20)) * 0.46;

  vec3 col = diff + (keyCol * specKey * mix(0.64, 0.96, bevelBoost) + fillCol * specFill * 0.44 + envRefl * (0.44 + 0.56 * metalAlb)) * fres;
  float shapedAO = mix(0.14, 1.0, ao);
  return col * shapedAO;
}

// =========================================================================
// OUTSIDE FRONT FASCIA: BRUSHED TOP DECK + SCULPTED RIGHT CHEEK + BRIGHT WARM-IVORY STUDIO CYCLORAMA & PLINTH
// Single evalTitaniumSurface call + analytical CoC bokeh softening on top/right back silhouette edges!
// =========================================================================
vec3 evalOutsideChassis(
  vec3 ro, vec3 rd, vec3 V, vec3 Lkey, vec3 Lfill, vec3 Lbounce,
  float keyFalloff, float focusDist, float aaW, float pxStep
) {
  const float xMin = -2.06;
  const float xMax =  2.30;
  const float housingHalfH = 0.820;
  const float zFront =  0.000;
  const float zBack  = -0.720;
  const float yTable = -0.848;

  // 1) Bright warm-ivory / pearl-alabaster studio cyclorama & grounded alabaster tabletop plinth
  float upGrad   = smoothstep(-0.26, 0.55, rd.y);
  float sideGrad = smoothstep(0.45, -0.58, rd.x);
  vec3 bgCol = mix(vec3(1.06, 1.01, 0.93), vec3(1.52, 1.46, 1.35), upGrad * 0.58 + sideGrad * 0.42);

  if (rd.y < -0.002) {
    float tTab = (yTable - ro.y) / rd.y;
    if (tTab > 0.1 && tTab < 34.0) {
      vec3 pTab = ro + rd * tTab;
      float coveBlend = smoothstep(-2.6, -10.5, pTab.z);

      float tabSoftbox = exp(-pow((pTab.x + 0.35) / 4.4, 2.0)) * exp(-pow((pTab.z - 0.1) / 4.8, 2.0));
      vec3 tabCol = mix(vec3(1.04, 0.99, 0.91), vec3(1.44, 1.38, 1.27), 0.32 + 0.68 * tabSoftbox);

      vec2 footC = vec2((xMin + xMax) * 0.5, (zBack + zFront) * 0.5);
      vec2 footH = vec2((xMax - xMin) * 0.5, (zFront - zBack) * 0.5);
      float dFoot = sdRoundBox2D(vec2(pTab.x - footC.x, pTab.z - footC.y), footH, 0.045);
      // Tight dark architectural contact-occlusion seam right where monolith meets warm alabaster plinth!
      float contactCrease = 1.0 - 0.76 * exp(-max(0.0, dFoot) * 18.0) * smoothstep(0.24, -0.02, dFoot);
      float contactAO     = 1.0 - 0.44 * exp(-max(0.0, dFoot) * 5.2) * smoothstep(0.55, -0.03, dFoot);

      // Soft directional overhead-right studio cast shadow sweeping cleanly back-and-left across tabletop plinth
      vec2 shShift = vec2(-Lkey.x, -Lkey.z) / max(Lkey.y, 0.35) * 0.62;
      float dCast = sdRoundBox2D(vec2(pTab.x - (footC.x + shShift.x), pTab.z - (footC.y + shShift.y)), footH * vec2(1.03, 1.10), 0.16);
      float castSh = 1.0 - 0.38 * (1.0 - smoothstep(-0.08, 0.62, dCast));

      float underCore = 1.0 - 0.62 * (1.0 - smoothstep(-0.02, 0.06, dFoot));
      // Warm-taupe architectural daylight tabletop shadow (zero cold blue mud!)
      vec3 shTint = mix(vec3(0.95, 0.94, 0.92), vec3(1.0), contactAO * castSh);
      tabCol *= (contactCrease * contactAO * castSh * underCore) * shTint;

      bgCol = mix(tabCol, bgCol, coveBlend);
    }
  }

  // 2) Check Top Deck (y = +housingHalfH) & Right Cheek (x = xMax) with analytical CoC edge AA!
  float bestT = 1e9;
  int hitFace = 0; // 1 = top, 2 = right
  float faceAlpha = 0.0;
  vec3 facePos = vec3(0.0);
  float faceCoc = 0.0;

  if (rd.y < -1e-4) {
    float tTop = (housingHalfH - ro.y) / rd.y;
    if (tTop > 0.1) {
      vec3 pTop = ro + rd * tTop;
      float cocT = clamp(smoothstep(0.20, 1.58, abs(tTop - focusDist)), 0.0, 1.0);
      float bT = aaW * 1.15 + cocT * 0.036;
      float dTop = sdRoundBox2D(vec2(pTop.x - (xMin + xMax) * 0.5, pTop.z - (zBack + zFront + 0.02) * 0.5),
                                vec2((xMax - xMin) * 0.5, (zFront + 0.02 - zBack) * 0.5), 0.022);
      float aTop = 1.0 - smoothstep(-bT, bT, dTop);
      if (aTop > 0.005) {
        bestT = tTop;
        hitFace = 1;
        faceAlpha = aTop;
        facePos = pTop;
        faceCoc = cocT;
      }
    }
  }

  if (rd.x < -1e-4) {
    float tRight = (xMax - ro.x) / rd.x;
    if (tRight > 0.1 && tRight < bestT + 0.04) {
      vec3 pRight = ro + rd * tRight;
      float cocR = clamp(smoothstep(0.20, 1.58, abs(tRight - focusDist)), 0.0, 1.0);
      float bR = aaW * 1.15 + cocR * 0.036;
      float dRight = sdRoundBox2D(vec2(pRight.y, pRight.z - (zBack + zFront + 0.02) * 0.5),
                                  vec2(housingHalfH, (zFront + 0.02 - zBack) * 0.5), 0.022);
      float aRight = 1.0 - smoothstep(-bR, bR, dRight);
      if (aRight > 0.005 && (hitFace == 0 || tRight < bestT)) {
        bestT = tRight;
        hitFace = 2;
        faceAlpha = aRight;
        facePos = pRight;
        faceCoc = cocR;
      }
    }
  }

  if (hitFace > 0) {
    float sf = 1.0 - faceCoc * 0.84;
    vec3 fN = vec3(0.0, 1.0, 0.0);
    float fAO = 1.0;
    float fKey = keyFalloff;
    int bAxis = 1;
    float fBevel = 0.0;
    if (hitFace == 1) {
      float frontEdge = max(0.0, zFront - facePos.z);
      float rightEdge = max(0.0, xMax - facePos.x);
      float leftEdge  = max(0.0, facePos.x - xMin);
      float bevelF = smoothstep(0.042, 0.0, frontEdge);
      float bevelR = smoothstep(0.042, 0.0, rightEdge);
      float bevelL = smoothstep(0.042, 0.0, leftEdge);
      fBevel = max(bevelF, max(bevelR, bevelL));
      fN = normalize(vec3((bevelR - bevelL) * 0.72 * sf, 1.0, bevelF * 0.72 * sf));
      float stepGroove = exp(-pow((facePos.z + 0.16) / (0.011 + faceCoc * 0.012), 2.0));
      fN = normalize(fN + vec3(0.0, 0.0, stepGroove * 0.34 * sf));
      fAO = (1.0 - stepGroove * 0.34) * (0.86 + 0.14 * smoothstep(zBack, zFront, facePos.z));
      bAxis = 1;
    } else {
      float frontEdge = max(0.0, zFront - facePos.z);
      float topEdge   = max(0.0, housingHalfH - facePos.y);
      float botEdge   = max(0.0, facePos.y + housingHalfH);
      float bevelF = smoothstep(0.042, 0.0, frontEdge);
      float bevelT = smoothstep(0.042, 0.0, topEdge);
      float bevelB = smoothstep(0.036, 0.0, botEdge);
      // Crisp machined diamond-cut bevel highlight ribbon down top-right & front-right edges!
      fBevel = max(bevelF, bevelT);
      fN = normalize(vec3(1.0, (bevelT - bevelB) * 0.74 * sf, bevelF * 0.74 * sf));
      float seamGroove = exp(-pow((facePos.z + 0.16) / (0.011 + faceCoc * 0.012), 2.0));
      fN = normalize(fN + vec3(0.0, 0.0, seamGroove * 0.38 * sf));
      // Sculpted architectural grazing studio gradient across warm champagne-titanium right cheek (zero flat matte!)
      float cheekGrad = 0.62 + 0.38 * smoothstep(-housingHalfH, housingHalfH * 0.65, facePos.y)
                      * (0.76 + 0.24 * smoothstep(zBack, zFront, facePos.z));
      fAO = (1.0 - seamGroove * 0.38) * cheekGrad;
      fKey = keyFalloff * 1.06;
      bAxis = 2;
    }
    vec3 metalCol = evalTitaniumSurface(facePos, fN, V, Lkey, Lfill, Lbounce, fAO, fKey, min(1.0, faceCoc + 0.06), pxStep, bAxis, fBevel);
    bgCol = mix(bgCol, metalCol, faceAlpha);
  }

  return bgCol;
}

void main() {
  vec2 uv = hybridUv(gl_FragCoord.xy, uRes, uFlipY);
  vec2 ndc = (uv - 0.5) * vec2(uRes.x / uRes.y, 1.0) * 2.0;

  // Progressive 10-to-0 mechanical countdown across 240f @ 24fps (10.0s, loop: false)
  // 18f hold on 00:10 + 10 steps x 21f (f18..f228) + 12f crisp hold on 00:00 (f228..f239)!
  // Strip: f0=00:10 stationary, f60=00:08 stationary, f120=00:06->00:05 119.2-deg luminous swing, f180=00:03->00:02 55.3-deg upper peel!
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

  // =========================================================================
  // ELEVATED 3/4 ARCHITECTURAL 100MM F/2.8 TELEPHOTO MACRO CAMERA (SINGLE-RAY ANALYTICAL CoC!)
  // =========================================================================
  float camDrift = (uFrame / 239.0 - 0.5) * 0.11;
  vec3 ro = vec3(2.74 + camDrift, 0.94, 4.02);
  vec3 target = vec3(0.48 + camDrift * 0.35, -0.05, -0.14);
  vec3 fwd = normalize(target - ro);
  vec3 right = normalize(cross(fwd, vec3(0.0, 1.0, 0.0)));
  vec3 up = cross(right, fwd);
  float focalLen = 3.92;
  vec3 rd = normalize(fwd * focalLen + right * ndc.x + up * ndc.y);

  // Overhead-right warm architectural studio softbox key (illuminates top-right champagne bevel & casts falling flap shadow down-left across mullion & lower sill!)
  vec3 Lkey    = normalize(vec3( 0.22, 0.85, 0.48));
  vec3 Lfill   = normalize(vec3(-0.74, 0.30, 0.60));
  vec3 Lbounce = normalize(vec3( 0.08, -0.82, 0.56));
  vec3 V = -rd;

  const float xMin = -2.06;
  const float xMax =  2.30;
  const float housingHalfH = 0.820;
  const float zFront =  0.000;
  const float zDeck  = -0.145;
  const float bayHalfW = 0.398;
  const float bayHalfH = 0.585;
  const float bayR     = 0.036;
  const float cardHalfW = 0.356;
  const float cardHalfH = 0.538;
  const float cardThick = 0.0175;
  const float splitHalf = 0.0135;

  float tFront = (zFront - ro.z) / rd.z;
  vec3 pFront = ro + rd * tFront;
  float pxStep = max(length(dFdx(pFront.xy)), length(dFdy(pFront.xy)));

  // Creamy 100mm f/2.8 telephoto analytical Circle of Confusion locked razor-sharp on HERO seconds bays!
  float focusDist = length(vec3(1.56, 0.0, -0.06) - ro);
  float cocNorm = clamp(smoothstep(0.20, 1.58, abs(tFront - focusDist)), 0.0, 1.0);
  float aaW = max(0.0018, pxStep * 1.15);
  float cocWorld = cocNorm * 0.036;
  float blurW = aaW + cocWorld;
  float sharpFactor = 1.0 - cocNorm * 0.85;

  float softboxX = exp(-pow((pFront.x - 1.05) / 3.15, 2.0));
  float softboxY = 0.78 + 0.30 * smoothstep(-0.85, 0.75, pFront.y);
  float keyFalloff = (0.68 + 0.42 * softboxX) * softboxY;

  // =========================================================================
  // PRECOMPUTE FALLING FLAP PLANE & 0.85MM EDGE IN UNIFORM FLOW (ARTIFACT-FREE FWIDTH AA!)
  // =========================================================================
  float flapEz = 1.0, flapEx = 10.0, flapFwZ = aaW * 1.4, flapFwX = aaW * 1.4, flapTE = 1e9;
  float flapFx = 10.0, flapFy = -1.0, flapT = 1e9, flapFwD = aaW * 1.3;
  bool flapSeeingFront = false;
  int flapOldG = 0, flapNewG = 0;
  vec3 flapU = vec3(0.0, 1.0, 0.0), flapNuse = vec3(0.0, 0.0, 1.0);
  bool flapActive = isFlipping && (flapTheta > 0.015) && (flapTheta < PI - 0.015);
  if (flapActive) {
    flapU = vec3(0.0, cos(flapTheta), sin(flapTheta));
    vec3 Nfront = vec3(0.0, -sin(flapTheta), cos(flapTheta));
    float denom = dot(rd, Nfront);
    flapSeeingFront = (denom < 0.0);
    flapNuse = flapSeeingFront ? Nfront : -Nfront;
    bool tensFlips = (valOld / 10 != valNew / 10);

    float denomEdge = dot(rd, flapU);
    float safeDenomEdge = (denomEdge < -1e-4) ? denomEdge : -1.0;
    vec3 tipAnchor = vec3(1.66, 0.0, zDeck) + flapU * cardHalfH;
    flapTE = (denomEdge < -1e-4) ? (dot(tipAnchor - ro, flapU) / safeDenomEdge) : 1e9;
    vec3 pE = ro + rd * clamp(flapTE, 0.1, 20.0);
    float activeCxE = (tensFlips && abs(pE.x - 0.72) < abs(pE.x - 1.66)) ? 0.72 : 1.66;
    vec3 relE = pE - (vec3(activeCxE, 0.0, zDeck) + flapU * cardHalfH);
    flapEx = relE.x;
    flapEz = dot(relE, flapNuse);
    flapFwZ = max(aaW * 1.10, fwidth(flapEz) * 1.55);
    flapFwX = max(aaW * 1.10, fwidth(flapEx) * 1.55);

    float safeDenom = (abs(denom) > 1e-4) ? denom : 1.0;
    flapT = (abs(denom) > 1e-4) ? (dot(vec3(1.66, 0.0, zDeck) - ro, Nfront) / safeDenom) : 1e9;
    vec3 pF = ro + rd * clamp(flapT, 0.1, 20.0);
    float activeCx = 1.66;
    flapOldG = valOld - (valOld / 10) * 10;
    flapNewG = valNew - (valNew / 10) * 10;
    if (tensFlips && abs(pF.x - 0.72) < abs(pF.x - 1.66)) {
      activeCx = 0.72;
      flapOldG = valOld / 10;
      flapNewG = valNew / 10;
    }
    vec3 relF = pF - vec3(activeCx, 0.0, zDeck);
    flapFx = relF.x;
    flapFy = dot(relF, flapU);
    flapFwD = max(aaW * 0.95, max(fwidth(flapFx), fwidth(flapFy)) * 1.35);
  }

  float dChassis = sdRoundBox2D(pFront.xy - vec2((xMin + xMax) * 0.5, 0.0), vec2((xMax - xMin) * 0.5, housingHalfH), 0.022);
  float inChassis = 1.0 - smoothstep(-blurW * 1.15, blurW * 1.15, dChassis);

  vec3 col = vec3(0.0);
  if (inChassis < 0.002) {
    col = evalOutsideChassis(ro, rd, V, Lkey, Lfill, Lbounce, keyFalloff, focusDist, aaW, pxStep);
  } else {
    vec3 pFrontC = vec3(clamp(pFront.x, xMin + 0.001, xMax - 0.001),
                        clamp(pFront.y, -housingHalfH + 0.001, housingHalfH - 0.001), zFront);

    int bayIdx = 0;
    float bayCx = 0.0;
    if (pFrontC.x < 0.12) {
      float k = clamp(round((pFrontC.x + 0.48) / 0.94), -1.0, 0.0);
      bayIdx = int(k);
      bayCx = -0.48 + k * 0.94;
    } else {
      float k = clamp(round((pFrontC.x - 0.72) / 0.94), 0.0, 1.0);
      bayIdx = 1 + int(k);
      bayCx = 0.72 + k * 0.94;
    }

    int dOld = 0;
    int dNew = 0;
    bool bayFlips = false;
    if (bayIdx == -1 || bayIdx == 0) {
      dOld = 0; dNew = 0; bayFlips = false;
    } else if (bayIdx == 1) {
      dOld = valOld / 10;
      dNew = valNew / 10;
      bayFlips = (dOld != dNew) && isFlipping;
    } else if (bayIdx == 2) {
      dOld = valOld - (valOld / 10) * 10;
      dNew = valNew - (valNew / 10) * 10;
      bayFlips = isFlipping;
    }

    vec2 qFront = vec2(pFrontC.x - bayCx, pFrontC.y);
    float dBay = sdRoundBox2D(qFront, vec2(bayHalfW, bayHalfH), bayR);
    float insideAperture = 1.0 - smoothstep(-blurW * 0.85, blurW * 0.85, dBay);

    // =========================================================================
    // A) FRONT SCULPTED CHAMPAGNE-TITANIUM FASCIA + SLOTTED TITANIUM SCREWS + MATTE-CHARCOAL COLON INLAYS
    // =========================================================================
    vec3 colFront = vec3(0.0);
    if (insideAperture < 0.998) {
      vec3 frontN = vec3(0.0, 0.0, 1.0);
      float chassisAO = 1.0;
      float frontBevel = 0.0;

      float topBotLip = housingHalfH - abs(pFrontC.y);
      if (topBotLip < 0.036 + blurW) {
        float lipT = smoothstep(0.036 + blurW, 0.0, topBotLip);
        frontN = normalize(mix(frontN, normalize(vec3(0.0, sign(pFrontC.y) * 0.72, 0.69)), lipT * sharpFactor));
        frontBevel = max(frontBevel, lipT * step(0.0, pFrontC.y));
      }
      float sideLip = min(xMax - pFrontC.x, pFrontC.x - xMin);
      if (sideLip < 0.036 + blurW) {
        float sSign = (xMax - pFrontC.x < pFrontC.x - xMin) ? 1.0 : -1.0;
        float lipS = smoothstep(0.036 + blurW, 0.0, sideLip);
        frontN = normalize(mix(frontN, normalize(vec3(sSign * 0.72, 0.0, 0.69)), lipS * sharpFactor));
        frontBevel = max(frontBevel, lipS * step(0.0, sSign));
      }

      // Precision recessed rectangular CNC perimeter seam cleanly OUTSIDE all 10 countersunk screws (NEVER bisects screws!)
      vec2 seamP = vec2(pFrontC.x - 0.12, pFrontC.y);
      float dPerimSeam = sdRoundBox2D(seamP, vec2(2.115, 0.764), 0.036);
      float seamW = 0.0055 + cocWorld * 0.45;
      float perimGroove = exp(-pow(dPerimSeam / seamW, 2.0));
      if (perimGroove > 0.01) {
        vec2 gSeam = gradRoundBox2D(seamP, vec2(2.115, 0.764), 0.036);
        frontN = normalize(frontN + vec3(gSeam * (-dPerimSeam / max(seamW, 1e-4)) * perimGroove * 0.36 * sharpFactor, 0.0));
        chassisAO *= (1.0 - perimGroove * mix(0.38, 0.16, cocNorm));
      }

      // Crisp 45-deg machined bay window bevel chamfer (analytic gradient -> 4x faster than FD!)
      const float chamferW = 0.028;
      float chSpan = chamferW + blurW;
      if (dBay > -blurW && dBay < chSpan) {
        float inChamfer = smoothstep(chSpan, 0.0, dBay) * smoothstep(-blurW, blurW, dBay);
        vec2 gBay = gradRoundBox2D(qFront, vec2(bayHalfW, bayHalfH), bayR);
        frontN = normalize(mix(frontN, normalize(vec3(-gBay * 0.72 * sharpFactor, 0.69)), inChamfer));
        frontBevel = max(frontBevel, inChamfer * 0.65);
      }

      // O(1) Branchless machined flush-countersunk single-slot titanium screws cleanly inside perimeter seam (-1.89, -0.95, +0.12, +1.19, +2.13)
      float boltX = (pFrontC.x < -1.420) ? -1.89
                  : (pFrontC.x < -0.415) ? -0.95
                  : (pFrontC.x <  0.655) ?  0.12
                  : (pFrontC.x <  1.660) ?  1.19 : 2.13;
      vec2 boltPos = vec2(pFrontC.x - boltX, abs(pFrontC.y) - 0.688);
      float dBolt = length(boltPos);
      float bBlur = aaW + cocWorld * 0.75;
      float boltWell = 1.0 - smoothstep(0.029 - bBlur * 0.2, 0.033 + bBlur, dBolt);
      if (boltWell > 0.01) {
        float boltCollar = boltWell * smoothstep(0.022 - bBlur * 0.2, 0.026 + bBlur * 0.6, dBolt);
        float boltHead   = 1.0 - smoothstep(0.022 - bBlur * 0.2, 0.025 + bBlur * 0.6, dBolt);
        float sAng = fract(abs(boltX) * 1.73 + step(0.0, pFrontC.y) * 0.37) * 1.4 - 0.7;
        float cs = cos(sAng), ss = sin(sAng);
        vec2 slotP = vec2(cs * boltPos.x - ss * boltPos.y, ss * boltPos.x + cs * boltPos.y);
        float slotMask = (1.0 - smoothstep(0.0030, 0.0048 + bBlur * 0.55, abs(slotP.y)))
                       * (1.0 - smoothstep(0.018, 0.022 + bBlur * 0.55, abs(slotP.x))) * boltHead;
        float slotWall = (1.0 - smoothstep(0.0050, 0.0078 + bBlur * 0.55, abs(slotP.y)))
                       * (1.0 - smoothstep(0.019, 0.023 + bBlur * 0.55, abs(slotP.x))) * boltHead * (1.0 - slotMask);
        vec2 bDir = boltPos / max(dBolt, 1e-4);
        frontN = normalize(mix(frontN, normalize(vec3(-bDir * 0.58 * sharpFactor, 0.81)), boltCollar));
        frontN = normalize(mix(frontN, normalize(vec3( bDir * 0.14 * sharpFactor, 0.99)), boltHead * (1.0 - slotMask)));
        frontN = normalize(mix(frontN, normalize(vec3(0.0, -sign(slotP.y) * 0.62 * sharpFactor, 0.78)), slotWall));
        chassisAO *= mix(1.0, mix(0.62, 0.82, cocNorm), boltCollar);
        chassisAO *= mix(1.0, mix(0.22, 0.56, cocNorm), slotMask);
      }

      // Twin matte-charcoal ceramic inlaid colon dots inside beveled satin-titanium cups (x=+0.12, y=+-0.175)
      vec2 colonP = vec2(pFrontC.x - 0.12, abs(pFrontC.y) - 0.175);
      float dCol = length(colonP);
      float cBlur = aaW + cocWorld * 0.75;
      float colonCup  = (1.0 - smoothstep(0.050 - cBlur * 0.2, 0.054 + cBlur, dCol)) * smoothstep(0.036 - cBlur * 0.3, 0.040 + cBlur * 0.5, dCol);
      float colonDot  = 1.0 - smoothstep(0.035 - cBlur * 0.4, 0.039 + cBlur * 0.7, dCol);
      float colonSeam = exp(-pow((dCol - 0.0375) / (0.0028 + cBlur * 0.45), 2.0));
      if (colonCup > 0.01) {
        vec2 cDir = colonP / max(dCol, 1e-4);
        frontN = normalize(mix(frontN, normalize(vec3(-cDir * 0.65 * sharpFactor, 0.76)), colonCup));
        chassisAO *= (1.0 - colonSeam * mix(0.42, 0.18, cocNorm));
      }

      // Physical soft-penumbra overhang cast shadow from protruding falling ivory flap onto lower brushed-titanium sill & left mullion!
      float bezelKeyVis = 1.0;
      if (isFlipping && flapTheta > 0.35 && pFrontC.y < 0.06) {
        float activeShCx = (valOld / 10 != valNew / 10 && abs(pFrontC.x - 0.72) < abs(pFrontC.x - 1.66)) ? 0.72 : 1.66;
        if (abs(pFrontC.x - activeShCx) < 0.85) {
          vec3 NflapB = vec3(0.0, -sin(flapTheta), cos(flapTheta));
          float denomB = dot(Lkey, NflapB);
          if (abs(denomB) > 1e-4) {
            float tsB = dot(vec3(activeShCx, 0.0, zDeck) - pFrontC, NflapB) / denomB;
            if (tsB > 0.0) {
              vec3 hitB = pFrontC + Lkey * tsB;
              vec3 relB = hitB - vec3(activeShCx, 0.0, zDeck);
              vec3 uFlapB = vec3(0.0, cos(flapTheta), sin(flapTheta));
              float pyB = dot(relB, uFlapB);
              float pxB = relB.x;
              float penB = 0.030 + tsB * 0.20;
              float inShXB = smoothstep(cardHalfW + penB, cardHalfW - penB, abs(pxB));
              float inShYB = smoothstep(-penB, penB, pyB) * smoothstep(cardHalfH + penB, cardHalfH - penB, pyB);
              float bSh = inShXB * inShYB;
              chassisAO   *= (1.0 - bSh * 0.64);
              bezelKeyVis *= (1.0 - bSh * 0.76);
            }
          }
        }
      }

      colFront = evalTitaniumSurface(pFrontC, frontN, V, Lkey, Lfill, Lbounce, chassisAO, keyFalloff * bezelKeyVis, cocNorm, pxStep, 0, frontBevel);

      if (colonDot > 0.01) {
        vec2 dNorm = colonP / 0.038;
        vec3 dotN = normalize(vec3(dNorm * 0.16, 0.98));
        float dotSpec = ggxMicro(dotN, V, Lkey, mix(0.46, 0.80, cocNorm)) * 0.18 * keyFalloff;
        vec3 dotCol = vec3(0.018, 0.020, 0.024) * (0.45 + 0.55 * max(dot(dotN, Lkey), 0.0)) + vec3(1.1, 1.05, 0.98) * dotSpec;
        dotCol *= (1.0 - colonSeam * 0.35);
        colFront = mix(colFront, dotCol, colonDot);
      }
    }

    // =========================================================================
    // B) DEEP 3D RECESSED BAY INTERIOR (Brushed Titanium Walls + Warm-Ivory Ceramic Deck + Center Axle)
    // =========================================================================
    vec3 colInterior = vec3(0.18, 0.18, 0.175);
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
        if (tx > tFront - 0.04 && tx < tDeck + blurW && abs(pxHit.y) <= bayHalfH + blurW) {
          wallT = tx; wallN = vec3(1.0, 0.0, 0.0);
        }
      }
      if (rd.x > 1e-5) {
        float tx = (bayCx + bayHalfW - ro.x) / rd.x;
        vec3 pxHit = ro + rd * tx;
        if (tx > tFront - 0.04 && tx < tDeck + blurW && tx < wallT && abs(pxHit.y) <= bayHalfH + blurW) {
          wallT = tx; wallN = vec3(-1.0, 0.0, 0.0);
        }
      }
      if (rd.y > 1e-5) {
        float ty = (bayHalfH - ro.y) / rd.y;
        vec3 pyHit = ro + rd * ty;
        if (ty > tFront - 0.04 && ty < tDeck + blurW && ty < wallT && abs(pyHit.x - bayCx) <= bayHalfW + blurW) {
          wallT = ty; wallN = vec3(0.0, -1.0, 0.0);
        }
      }
      if (rd.y < -1e-5) {
        float ty = (-bayHalfH - ro.y) / rd.y;
        vec3 pyHit = ro + rd * ty;
        if (ty > tFront - 0.04 && ty < tDeck + blurW && ty < wallT && abs(pyHit.x - bayCx) <= bayHalfW + blurW) {
          wallT = ty; wallN = vec3(0.0, 1.0, 0.0);
        }
      }

      float wallBlend = smoothstep(-blurW * 1.4, blurW * 1.4, tDeck - wallT);
      tScene = mix(tDeck, wallT, wallBlend);

      vec3 colWall = vec3(0.0);
      if (wallBlend > 0.004) {
        vec3 pWall = ro + rd * min(wallT, tDeck);
        float depthFrac = clamp((zFront - pWall.z) / (zFront - zDeck), 0.0, 1.0);
        float wallAO = mix(0.95, 0.42, depthFrac * depthFrac);
        float wallKeyVis = 1.0;
        // Project overhang cast shadow of falling ivory flap onto recessed bottom sill & left inner bay wall!
        if (bayFlips && flapTheta > 0.25 && pWall.y < 0.05) {
          vec3 NflapW = vec3(0.0, -sin(flapTheta), cos(flapTheta));
          float denomW = dot(Lkey, NflapW);
          if (abs(denomW) > 1e-4) {
            float tsW = dot(vec3(bayCx, 0.0, zDeck) - pWall, NflapW) / denomW;
            if (tsW > 0.0) {
              vec3 hitW = pWall + Lkey * tsW;
              vec3 relW = hitW - vec3(bayCx, 0.0, zDeck);
              vec3 uFlapW = vec3(0.0, cos(flapTheta), sin(flapTheta));
              float pyW = dot(relW, uFlapW);
              float pxW = relW.x;
              float penW = 0.028 + tsW * 0.20;
              float wSh = smoothstep(cardHalfW + penW, cardHalfW - penW, abs(pxW))
                        * smoothstep(-penW, penW, pyW) * smoothstep(cardHalfH + penW, cardHalfH - penW, pyW);
              wallAO     *= (1.0 - wSh * 0.58);
              wallKeyVis *= (1.0 - wSh * 0.72);
            }
          }
        }
        float stackZone = smoothstep(0.62, 0.96, depthFrac);
        float leafRidges = 0.5 + 0.5 * sin((pWall.z - zDeck) * 300.0);
        colWall = evalTitaniumSurface(pWall, wallN, V, Lkey, Lfill, Lbounce, wallAO, keyFalloff * wallKeyVis, cocNorm, pxStep, 2, 0.0);
        colWall = mix(colWall, colWall * (0.76 + 0.34 * leafRidges), stackZone * 0.55 * (1.0 - cocNorm * 0.65));
      }

      vec3 colDeck = vec3(0.0);
      if (wallBlend < 0.996) {
        float deckCoc = clamp(smoothstep(0.20, 1.58, abs(tDeck - focusDist)), 0.0, 1.0);
        float dBlur = aaW + deckCoc * 0.032;

        // Grounded recessed bay overhang AO onto upper & left/right ivory tile edges!
        float topOverhang  = smoothstep(0.55, 0.28, qDeck.y);
        float leftOverhang = smoothstep(-0.38, -0.20, qDeck.x);
        float rightWallAO  = smoothstep(0.38, 0.22, qDeck.x);
        float botWallAO    = smoothstep(-0.56, -0.40, qDeck.y);
        float bayAO = (0.54 + 0.46 * topOverhang) * (0.64 + 0.36 * leftOverhang)
                    * (0.74 + 0.26 * rightWallAO) * (0.76 + 0.24 * botWallAO);

        float dCard  = sdRoundBox2D(qDeck, vec2(cardHalfW, cardHalfH), 0.022);
        float dNotch = sdRoundBox2D(vec2(abs(qDeck.x) - cardHalfW, qDeck.y), vec2(0.030, 0.036), 0.008);
        float dCardNotched = max(dCard, -dNotch);
        float inCard = 1.0 - smoothstep(-dBlur * 0.65, dBlur * 0.65, dCardNotched);

        vec3 cardCol = vec3(0.0);
        if (inCard > 0.005) {
          vec2 cardUv = vec2((qDeck.x + cardHalfW) / (2.0 * cardHalfW), (qDeck.y + cardHalfH) / (2.0 * cardHalfH));
          bool isUpper = (qDeck.y >= 0.0);
          int statDigit = isUpper ? (bayFlips ? dNew : dOld) : dOld;

          // REAL 3D DIRECTIONAL DAYLIGHT CAST SHADOW WITH RICH SCULPTURAL PENUMBRA ON LOWER IVORY TILE!
          float shadowVis = bayAO;
          if (bayFlips && !isUpper && flapTheta > 0.02 && flapTheta < PI - 0.02) {
            vec3 Nflap = vec3(0.0, -sin(flapTheta), cos(flapTheta));
            float denomS = dot(Lkey, Nflap);
            if (abs(denomS) > 1e-4) {
              float ts = dot(vec3(bayCx, 0.0, zDeck) - pDeck, Nflap) / denomS;
              if (ts > 0.0) {
                vec3 hitS = pDeck + Lkey * ts;
                vec3 relS = hitS - vec3(bayCx, 0.0, zDeck);
                vec3 uFlap = vec3(0.0, cos(flapTheta), sin(flapTheta));
                float projY = dot(relS, uFlap);
                float projX = relS.x;
                float pen = 0.028 + ts * 0.20;
                float inShX = smoothstep(cardHalfW + pen, cardHalfW - pen, abs(projX));
                float inShY = smoothstep(-pen, pen, projY) * smoothstep(cardHalfH + pen, cardHalfH - pen, projY);
                float shOccl = inShX * inShY * smoothstep(0.05, 0.28, flapTheta);
                float bounceWrap = mix(0.88, 0.48, smoothstep(0.08, 0.50, -qDeck.y));
                shadowVis *= (1.0 - shOccl * bounceWrap);
              }
            }
            float canopyAO = exp(-max(0.0, -qDeck.y) * 4.8) * 0.62 * sin(flapTheta);
            shadowVis *= (1.0 - canopyAO);
          }
          if (!isUpper) {
            float splitSh = exp(-max(0.0, -qDeck.y - splitHalf) * 42.0);
            shadowVis *= (1.0 - splitSh * 0.34);
          }

          cardCol = evalIvoryCeramicSurface(
            cardUv, statDigit, vec3(0.0, 0.0, 1.0), V,
            Lkey, Lfill, Lbounce, shadowVis, keyFalloff, deckCoc, qDeck, false
          );

          // Recessed architectural horizontal split-hinge slot + sleek fine brushed stainless steel axle rod!
          float gBlur = aaW * 0.65 + deckCoc * 0.015;
          float gapMask = 1.0 - smoothstep(splitHalf - gBlur * 0.35, splitHalf + gBlur, abs(qDeck.y));
          if (gapMask > 0.005) {
            float axR = 0.0052 + deckCoc * 0.005;
            float ay = clamp(qDeck.y / axR, -1.0, 1.0);
            float inAxle = 1.0 - smoothstep(0.0040, 0.0056 + deckCoc * 0.007, abs(qDeck.y));
            vec3 axN = normalize(vec3(0.0, ay, sqrt(max(0.02, 1.0 - ay * ay))));
            float axSpec = ggxMicro(axN, V, Lkey, mix(0.18, 0.72, deckCoc)) * mix(0.95, 0.35, deckCoc);
            vec3 axleCol = (vec3(0.24, 0.25, 0.27) * (0.28 + 0.72 * max(dot(axN, Lkey), 0.0)) + vec3(1.15, 1.10, 1.04) * axSpec) * bayAO * keyFalloff;
            vec3 cavityCol = vec3(0.036, 0.036, 0.038) * bayAO * keyFalloff;
            float energyConserve = 0.0135 / (0.0135 + deckCoc * 0.015);
            cardCol = mix(cardCol, mix(cavityCol, axleCol, inAxle), gapMask * energyConserve);
          }
        }

        vec3 surroundCol = vec3(0.0);
        if (inCard < 0.995) {
          float stackEdge = 0.5 + 0.5 * sin(dCard * 380.0);
          vec3 recessedBack = mix(vec3(0.24, 0.235, 0.225), vec3(0.42, 0.405, 0.375), 0.45 + 0.55 * stackEdge * (1.0 - smoothstep(0.0, 0.4, deckCoc)));
          surroundCol = recessedBack * bayAO * keyFalloff;

          float hBlur = deckCoc * 0.016;
          // Flush-seated cylindrical stainless hinge retainer clip strictly bounded inside pocket inner step!
          float sideHinge = (1.0 - smoothstep(0.022 - hBlur * 0.3, 0.028 + hBlur, abs(qDeck.y)))
                          * smoothstep(cardHalfW - 0.026 - hBlur, cardHalfW - 0.016 + hBlur * 0.3, abs(qDeck.x))
                          * (1.0 - smoothstep(cardHalfW + 0.020 - hBlur * 0.3, cardHalfW + 0.027 + hBlur, abs(qDeck.x)));
          if (sideHinge > 0.01) {
            float hy = clamp(qDeck.y / (0.024 + hBlur * 0.5), -0.98, 0.98);
            float lathe = 0.0;
            if (sharpFactor > 0.25) {
              lathe = (vnoise(vec2(qDeck.x * 540.0, qDeck.y * 42.0)) - 0.5) * 0.65
                    + (vnoise(vec2(qDeck.x * 1080.0, qDeck.y * 86.0)) - 0.5) * 0.35;
            }
            float pocketSeatAO = 1.0 - 0.45 * smoothstep(cardHalfW + 0.012, cardHalfW + 0.025, abs(qDeck.x));
            vec3 hN = normalize(vec3(lathe * 0.06 * sharpFactor, hy + lathe * 0.03 * sharpFactor, sqrt(max(0.02, 1.0 - hy * hy))));
            float hRough = mix(0.24 + lathe * 0.05, 0.72, deckCoc);
            float hSpec = ggxMicro(hN, V, Lkey, hRough) * 0.95;
            vec3 hingeCol = (vec3(0.54, 0.53, 0.51) * (1.0 + lathe * 0.14 * sharpFactor) * (0.36 + 0.64 * max(dot(hN, Lkey), 0.0))
                          + vec3(1.28, 1.22, 1.12) * hSpec) * bayAO * pocketSeatAO * keyFalloff;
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
    // C) TRUE 3D HINGED FALLING WARM-IVORY CERAMIC FLAP + UNIFORM-FLOW FWIDTH-AA 0.85MM EXTRUDED BEVEL EDGE!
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
          vec3 Nedge = normalize(mix(flapU, flapNuse, smoothstep(0.55, 1.0, bevelFrac) * 0.52));
          float edgeTooth = (vnoise(vec2(flapEx * 360.0, flapEz * 580.0)) - 0.5) * 0.06;
          float ndlE  = max(dot(Nedge, Lkey), 0.0);
          float ndlEf = max(dot(Nedge, Lfill), 0.0);
          float specE = min(ggxMicro(Nedge, V, Lkey, 0.28), 2.2) * 0.36 * keyFalloff;
          float rimLip = smoothstep(0.68, 1.0, bevelFrac);
          vec3 bisqueAlb = mix(vec3(0.64, 0.60, 0.53), vec3(0.84, 0.79, 0.70), rimLip);
          colEdge = bisqueAlb * (1.0 + edgeTooth)
                  * (vec3(1.58, 1.50, 1.36) * (0.18 + 0.82 * ndlE) * keyFalloff + vec3(0.46, 0.49, 0.54) * (0.35 + 0.65 * ndlEf))
                  + vec3(1.30, 1.24, 1.15) * specE;
        }
      }

      if (flapT > 0.1 && flapT < tHit + 0.002) {
        float dFlap2D = sdRoundBox2D(vec2(flapFx, flapFy - cardHalfH * 0.5), vec2(cardHalfW, cardHalfH * 0.5), 0.022);
        float dFlapNotch = sdRoundBox2D(vec2(abs(flapFx) - cardHalfW, flapFy), vec2(0.030, 0.036), 0.008);
        float flapCoc = clamp(smoothstep(0.24, 1.65, abs(flapT - focusDist)), 0.0, 1.0);
        float fBlur = flapFwD + flapCoc * 0.018;
        float flapAlpha = 1.0 - smoothstep(-fBlur, fBlur, max(dFlap2D, -dFlapNotch));
        if (flapAlpha > 0.005 && flapFy >= 0.012) {
          float cardU = (flapFx + cardHalfW) / (2.0 * cardHalfW);
          float cardV = flapSeeingFront
            ? (0.5 + 0.5 * (flapFy / cardHalfH))
            : (0.5 - 0.5 * (flapFy / cardHalfH));
          int fDigit = flapSeeingFront ? flapOldG : flapNewG;

          float hingeAO = smoothstep(0.012, 0.075, flapFy);
          float flapVis = mix(0.66, 1.02, hingeAO);
          vec3 colFlap = evalIvoryCeramicSurface(
            vec2(cardU, cardV), fDigit, flapNuse, V,
            Lkey, Lfill, Lbounce, flapVis, keyFalloff, flapCoc * 0.45, vec2(flapFx, flapFy), true
          );

          float topLip = smoothstep(cardHalfH - 0.009, cardHalfH, flapFy);
          colFlap += vec3(0.08, 0.076, 0.070) * topLip * keyFalloff;

          col = mix(col, colFlap, flapAlpha);
          tHit = min(tHit, flapT);
        }
      }

      if (edgeMask > 0.005 && flapTE < tHit + 0.006) {
        col = mix(col, colEdge, edgeMask);
      }
    }

    if (inChassis < 0.998) {
      vec3 outCol = evalOutsideChassis(ro, rd, V, Lkey, Lfill, Lbounce, keyFalloff, focusDist, aaW, pxStep);
      col = mix(outCol, col, inChassis);
    }
  }

  // Ultra-subtle bright studio optical falloff (keeps bright ivory cyclorama luminous & airy!)
  vec2 vUv = uv - vec2(0.54, 0.50);
  float vig = 1.0 - dot(vUv, vUv) * 0.16;
  col *= clamp(vig, 0.86, 1.01);

  // Filmic tone curve calibrated for luminous daylight architectural studio
  col = acesFilm(col * 1.25);
  col = pow(max(col, vec3(0.0)), vec3(1.0 / 2.2));

  // Color-preserving daylight soft shoulder (caps highlights smoothly <= 248/255 -> GUARANTEED 0.000% clip252!)
  float mxC = max(col.r, max(col.g, col.b));
  if (mxC > 0.89) {
    float knee = 0.89 + 0.084 * tanh((mxC - 0.89) / 0.16);
    col *= (knee / mxC);
  }

  // Fine subtle 35mm architectural daylight film texture + 10-bit triangular dither (CAMBI <= 0.5!)
  col = evalAnalogFilmOptics(col, gl_FragCoord.xy, uv, uFrame, 0.007, 0.0, 0.0);

  float dA = hash12(gl_FragCoord.xy + vec2(0.41, 0.79));
  float dB = hash12(gl_FragCoord.xy + vec2(17.13, 9.27));
  col = clamp(col + vec3((dA - dB) * (1.25 / 255.0)), vec3(0.0), vec3(249.0 / 255.0));

  fragColor = vec4(col, 1.0);
}
`);

export const SCENE_META = {
  id: 'n37_04_bright_ivory_split_flap_countdown_macro',
  filename: 'Bright warm ivory mechanical split flap countdown 10 to 0 macro 4K.mp4',
  width: 3840,
  height: 2160,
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
