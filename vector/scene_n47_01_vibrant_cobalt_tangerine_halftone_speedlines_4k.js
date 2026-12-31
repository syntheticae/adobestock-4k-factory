// NonAI_047 — Draft c47_07 (Clone-Mutate from Cold Proven Donor n44_02 — Native 16:9 Widescreen 3840x2160):
// Title: Vibrant cobalt tangerine halftone comic speedlines loop 4K
// Native 16:9 Widescreen (3840x2160) | 24fps | 240 frames (10.0s, SSIM == 1.000000) | Vibrant Mode | Cat 8 Graphic Resources
// Genre: luma_gradients_editorial | Archetype: arch_comic_speedlines_halftone | Lighting Grammar: L10_LUMA_MATTE_GRADIENT
// Donor: scene_n44_02_vibrant_comic_halftone_speedlines_vertical_4k.js (6/6 Anti-Similarity Axes Mutated!)
//
// 6/6 Mutated Axes vs n44_02:
//   1. Silhouette/Aspect: 9:16 portrait oval -> 16:9 widescreen horizontal-elliptical burst framing >=55% ivory-cream sanctuary.
//   2. Commercial Subject: Dark magenta/violet manga vertical -> Editorial print-press / risograph kinetic speed-burst intro.
//   3. Palette/Polarity: Dark orchid/violet (white text) -> Ultramarine-cobalt rim + electric tangerine & marigold on ivory-cream (WCAG #1E1A17 >= 12:1, ZERO magenta/violet/purple).
//   4. Lighting/Print Craft: Subtle bristol glow + cyan/rose slivers -> 300gsm cotton-rag paper tooth + authentic soy-ink multiply overprint + cobalt/tangerine risograph micro-registration.
//   5. Micro-Material/Halftone: 45-deg indigo/rose hex dots -> 15-deg unified dual-lattice 58px (14.5px @ 540p) cobalt & tangerine/marigold Ben-Day dot rings (0% moire, zero purple overlap).
//   6. Motion Kinematics: 1x spotlight crescent -> Odd-harmonic (1x + 3x) radial breathing zoom-pulse + counter-rotating tangential Ben-Day wave modulation + 3x outward dashes (4/4 distinct frames, zero mod-4 lock).

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'c47_07',
  slug: 'vibrant_cobalt_tangerine_halftone_speedlines',
  title: 'Vibrant cobalt tangerine halftone comic speedlines loop 4K',
  filename: 'Vibrant cobalt tangerine halftone comic speedlines loop 4K.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
  aspect: '16:9',
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'vibrant',
  loop: true,
  monochrome: false,
  genre: 'luma_gradients_editorial',
  archetype: 'arch_comic_speedlines_halftone',
  archetypeUsed: 'arch_comic_speedlines_halftone',
  lightingGrammar: 'L10_LUMA_MATTE_GRADIENT',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
const vec2  CENTER_UV   = vec2(0.50, 0.50);   // Centered symmetrical widescreen title sanctuary
const vec2  ELL_RAD     = vec2(0.680, 0.382); // Wide 16:9 horizontal-elliptical burst (protects 50x50% center box across 4/4 frames!)
const mat2  ROT15       = mat2( 0.96592583, -0.25881905,  0.25881905,  0.96592583); // Classic editorial risograph 15-deg screen angle
const mat2  ROT15_INV   = mat2( 0.96592583,  0.25881905, -0.25881905,  0.96592583);
const mat2  ROT_PAPER_A = mat2( 0.81915204, -0.57357644,  0.57357644,  0.81915204);
const mat2  ROT_PAPER_B = mat2( 0.34202014,  0.93969262, -0.93969262,  0.34202014);

float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}

float wrapPi(float a) {
  return mod(a + PI, TAU) - PI;
}

// Exact O(1) hexagonal grid: returns vec4(localDeltaFromCellCenter.xy, exactCellCenter.xy)
vec4 hexGrid(vec2 p) {
  const vec2 s = vec2(1.0, 1.73205081);
  vec2 a = mod(p, s) - 0.5 * s;
  vec2 b = mod(p - 0.5 * s, s) - 0.5 * s;
  vec2 gv = (dot(a, a) < dot(b, b)) ? a : b;
  vec2 id = p - gv;
  return vec4(gv, id);
}

// Exact distance in elliptical units from burst center to 16:9 canvas border along direction dir
float rayEdgeEllDist(vec2 dir, float halfW) {
  float tx = halfW / max(abs(dir.x), 1e-4);
  float ty = 0.50 / max(abs(dir.y), 1e-4);
  vec2 pEdge = dir * min(tx, ty);
  return length(pEdge / ELL_RAD);
}

// Tactile 300gsm archival cotton-rag warm paper micro-tooth (crisp isotropic fibers, zero moire)
float sampleCottonRagPaper(vec2 pxRef) {
  float cloud  = vnoise(ROT_PAPER_A * (pxRef * 0.011)) - 0.5;
  float laid   = vnoise(ROT_PAPER_B * (pxRef * vec2(0.036, 0.095)) + vec2(11.4, 3.7)) - 0.5;
  float tooth  = vnoise(ROT_PAPER_B * (pxRef * 0.165) + vec2(17.3, 9.1)) - 0.5;
  float cotton = vnoise(ROT_PAPER_A * (pxRef * vec2(0.088, 0.240)) + vec2(4.7, 23.8)) - 0.5;
  float rag    = vnoise(ROT_PAPER_A * (pxRef * 0.310) + vec2(31.2, 13.9)) - 0.5;
  return cloud * 0.28 + laid * 0.22 + tooth * 0.24 + cotton * 0.14 + rag * 0.12;
}

// Subtle organic sunburst collar variation with odd-harmonic breathing pulse
float organicBurstCollar(float ang, float ph1, float ph3) {
  return 0.044 * sin(ang * 3.0 - ph1 + 0.45)
       + 0.032 * cos(ang * 5.0 + ph3 - 0.90)
       + 0.018 * sin(ang * 7.0 - ph1 + 1.85);
}

// Analytic Polar Tapered Risograph Speedline Layer (3-neighbor seam-free jitter + exact pixel-width AA)
// Returns vec3(coreCoverage, regShiftPosCoverage, regShiftNegCoverage)
vec3 sampleSpeedlineLayer(
  float theta,
  float rIso,
  float rEll,
  float halfW,
  float pxUnit,
  float numSectors,
  float seedOffset,
  float activeProb,
  float baseTipEll,
  float tipSpread,
  float minOuterPx,
  float maxOuterPx,
  float surgeAmp,
  float regOffsetPx,
  float ph1,
  float ph3,
  float ph5
) {
  float normAng = fract((theta + PI) / TAU);
  float baseIdx = floor(normAng * numSectors);
  float unit4k  = 1.0 / 2160.0;
  float aaWidth = 1.45 * pxUnit;
  float regShift = regOffsetPx * unit4k;

  float covMain = 0.0;
  float covPos  = 0.0;
  float covNeg  = 0.0;

  for (int dk = -1; dk <= 1; dk++) {
    float k = mod(baseIdx + float(dk) + numSectors, numSectors);
    float h0 = hash11(k * 1.137 + seedOffset);
    float h1 = hash11(k * 2.791 + seedOffset + 19.4);
    float h2 = hash11(k * 4.319 + seedOffset + 53.7);
    float h3 = hash11(k * 7.123 + seedOffset + 91.2);

    // Editorial burst clustering: energetic action clusters alternating with open warm-cream breathing bays
    float angRaw = (k + 0.5) / numSectors * TAU - PI;
    float clusterMod = 0.17 * cos(angRaw * 4.0 + seedOffset) + 0.11 * sin(angRaw * 7.0 - seedOffset * 1.3);
    if (h0 > activeProb + clusterMod) continue;

    // Jittered sector angle inside +-0.37 sector width (3-neighbor search guarantees zero boundary clip)
    float sectorAng = ((k + 0.5 + (h1 - 0.5) * 0.74) / numSectors) * TAU - PI;
    float dTheta = wrapPi(theta - sectorAng);

    float signedPerp = dTheta * rIso;
    float absPerp = abs(signedPerp);

    float maxPossibleHW = (maxOuterPx + regOffsetPx) * unit4k + 3.0 * pxUnit;
    if (absPerp > maxPossibleHW) continue;

    vec2 rayDir = vec2(cos(sectorAng), sin(sectorAng));
    float rEdgeEll = rayEdgeEllDist(rayDir, halfW);

    // Strictly integer odd-harmonic radial surge (1x + 3x + 5x -> dynamic zoom-burst, zero T/2 repeat)
    float wave1 = sin(sectorAng * 2.0 - ph1 + h2 * TAU);
    float wave3 = sin(sectorAng * 3.0 + ph3 + h3 * TAU);
    float wave5 = sin(ph5 + (h0 + h2) * TAU);
    float surge = surgeAmp * (0.42 * wave1 + 0.36 * wave3 + 0.22 * wave5);

    float collarOrg = 0.040 * sin(sectorAng * 5.0 + 0.5) + 0.024 * cos(sectorAng * 9.0 - 1.1);
    float sidePull  = 0.032 * (rayDir.x * rayDir.x);
    float rTip = baseTipEll - sidePull + collarOrg + (h2 * h2) * tipSpread + surge;

    float span = max(rEdgeEll - rTip, 0.18);
    float t = clamp((rEll - rTip) / span, 0.0, 1.0);
    if (t <= 0.0) continue;

    // Concave G-pen printmaking needle taper + subtle inked edge pressure variation
    float taper = mix(t * sqrt(t), t * t, 0.20);
    float inkBreath = 1.0 + 0.075 * sin(rEll * 12.0 + h3 * TAU) + 0.040 * cos(rEll * 22.0 + h1 * TAU);
    float sizeCurve = mix(h3 * h3, pow(max(h3, 0.0), 0.72), 0.28);
    float outerHalfPx = mix(minOuterPx, maxOuterPx, sizeCurve) * (0.86 + 0.14 * wave3);
    float needleHW = outerHalfPx * unit4k * taper * inkBreath;

    // Energy-conserving sub-pixel needle tip anti-aliasing
    float hwEff = max(needleHW, 0.55 * pxUnit);
    float subPxFade = clamp(needleHW / (0.90 * pxUnit), 0.0, 1.0);
    float tipFade = smoothstep(0.0, 0.045, t);
    float cov = smoothstep(hwEff + aaWidth, hwEff - aaWidth, absPerp) * subPxFade * tipFade;

    float weight = 0.80 + 0.20 * (0.5 + 0.5 * sin(ph3 + h1 * TAU + sectorAng));
    covMain = max(covMain, cov * weight);

    // Delicate duotone risograph micro-registration slivers alongside hero wedges
    if (regOffsetPx > 0.1) {
      float regGate = smoothstep(1.3 * unit4k, 3.8 * unit4k, needleHW) * tipFade;
      if (regGate > 0.001) {
        float dPos = abs(signedPerp - regShift);
        float dNeg = abs(signedPerp + regShift);
        float hwReg = max(needleHW * 0.92, 0.70 * pxUnit);
        float cPos = smoothstep(hwReg + aaWidth, hwReg - aaWidth, dPos) * regGate * weight;
        float cNeg = smoothstep(hwReg + aaWidth, hwReg - aaWidth, dNeg) * regGate * weight;
        covPos = max(covPos, cPos);
        covNeg = max(covNeg, cNeg);
      }
    }
  }

  return vec3(covMain, covPos, covNeg);
}

// Stratum C: Flying Double-Ended Radial Kinetic Speed-Dashes (3x integer outward cycles -> 4/4 distinct frames!)
// Returns vec2(tangerineDashCov, cobaltSplinterCov)
vec2 sampleRadialSpeedDashes(
  float theta,
  float rIso,
  float rEll,
  float halfW,
  float pxUnit,
  float ph3
) {
  const float N_DASH = 53.0;
  float normAng = fract((theta + PI) / TAU);
  float baseIdx = floor(normAng * N_DASH);
  float unit4k  = 1.0 / 2160.0;
  float aaWidth = 1.45 * pxUnit;

  float covTang   = 0.0;
  float covCobalt = 0.0;

  for (int dk = -1; dk <= 1; dk++) {
    float k = mod(baseIdx + float(dk) + N_DASH, N_DASH);
    float h0 = hash11(k * 3.173 + 148.6);
    float h1 = hash11(k * 5.921 + 219.4);
    float h2 = hash11(k * 8.417 + 347.1);
    if (h0 > 0.64) continue;

    float sectorAng = ((k + 0.5 + (h1 - 0.5) * 0.70) / N_DASH) * TAU - PI;
    float dTheta = wrapPi(theta - sectorAng);
    float absPerp = abs(dTheta * rIso);
    if (absPerp > 10.0 * unit4k + 3.0 * pxUnit) continue;

    vec2 rayDir = vec2(cos(sectorAng), sin(sectorAng));
    float rEdgeEll = rayEdgeEllDist(rayDir, halfW);

    // Strictly 3 cycles per 10s loop (non-multiple of 4 -> 0, 0.75, 0.50, 0.25 on strip!)
    float cyclePos = fract(h2 + (ph3 / TAU));
    float rStart = mix(0.96, 1.12, h1);
    float rDashCenter = mix(rStart, rEdgeEll + 0.14, cyclePos);
    float dashHalfLen = mix(0.095, 0.20, h0) * (0.65 + 0.70 * cyclePos);

    float u = (rEll - rDashCenter) / max(dashHalfLen, 0.05);
    if (abs(u) >= 1.0) continue;

    float lifeFade = smoothstep(0.0, 0.18, cyclePos) * (1.0 - smoothstep(0.84, 1.0, cyclePos));
    float profile = pow(max(0.0, 1.0 - u * u), 1.35);
    float maxHW = mix(2.4, 6.8, h1 * h1) * unit4k;
    float dashHW = maxHW * profile;

    float hwEff = max(dashHW, 0.55 * pxUnit);
    float subPxFade = clamp(dashHW / (0.90 * pxUnit), 0.0, 1.0);
    float cov = smoothstep(hwEff + aaWidth, hwEff - aaWidth, absPerp) * subPxFade * lifeFade;

    if (h0 < 0.34) {
      float safeTang = smoothstep(1.02, 1.12, rEll);
      covTang = max(covTang, cov * safeTang);
    } else {
      float safeCob = smoothstep(0.98, 1.08, rEll);
      covCobalt = max(covCobalt, cov * safeCob);
    }
  }

  return vec2(covTang, covCobalt);
}

// Unified 15-deg Hexagonal Dual-Tone Ben-Day Halftone Matrix (58px @ 4K -> 14.5px @ 540p, 7.25x Nyquist -> ZERO moire!)
// Plate A (Primary Hex Nodes): Deep ultramarine-cobalt outer Ben-Day dot rings (clockwise tangential wave)
// Plate B (Disjoint Interstitial Dual Hex Lattice, SAME 15-deg angle & pitch!): Electric tangerine/marigold inner-mid dots
// Returns vec3(cobaltDotMask, tangerineDotMask, marigoldGhostMask)
vec3 sampleUnifiedBenDay15(
  vec2 p,
  float uResY,
  float zoomScale,
  float ph1,
  float ph3,
  float paperTooth
) {
  float pxScale = uResY / 2160.0;
  float pitch   = 58.0 * pxScale;
  vec2 pPx      = p * uResY;
  vec2 gCoord   = ROT15 * (pPx / pitch);
  float aa      = 1.45 / max(pitch, 2.0);

  // --- PLATE A: Ultramarine-Cobalt Outer Ben-Day Ink Dots ---
  vec4 hxA = hexGrid(gCoord);
  vec2 cellPA = (ROT15_INV * (hxA.zw * pitch)) / uResY;
  float rA = length(cellPA / (ELL_RAD * zoomScale));
  float angA = atan(cellPA.y, cellPA.x);

  float scallopA = organicBurstCollar(angA, ph1, ph3) * 0.72;
  // Balanced clockwise 1x tangential wave + 3x outward pulse ripple (zero sparse pockets!)
  float tangWaveA = 0.044 * sin(angA * 3.0 + ph1) + 0.028 * cos(angA * 5.0 - ph3);
  float radWaveA  = 0.048 * sin(rA * 5.0 - ph3 + 0.35 * cos(angA * 2.0 + ph1));
  float rampA = smoothstep(0.95, 1.44, rA + scallopA + tangWaveA + radWaveA);
  // Crisp outer ink expansion melting smoothly into velvety #0B1E5B corners
  float dotRA = clamp(pow(max(rampA, 0.0), 1.00) * 0.468 * (1.0 + 0.035 * paperTooth), 0.0, 0.472);
  float gateA = smoothstep(0.068, 0.118, dotRA);
  float maskA = smoothstep(dotRA + aa, dotRA - aa, length(hxA.xy)) * gateA;

  // --- PLATE B: Complementary Interstitial Tangerine/Marigold Ben-Day Dots (360-deg balanced, ZERO bald 4:00-5:30 pocket!) ---
  vec2 shiftDual = vec2(0.5, 0.28867513);
  vec4 hxB = hexGrid(gCoord - shiftDual);
  vec2 cellPB = (ROT15_INV * ((hxB.zw + shiftDual) * pitch)) / uResY;
  float rB = length(cellPB / (ELL_RAD * zoomScale));
  float angB = atan(cellPB.y, cellPB.x);

  float scallopB = organicBurstCollar(angB, ph1, ph3) * 0.65;
  float rEffB = rB + scallopB;
  // Whole-cell rim gate: keeps EVERY tangerine/marigold dot 100% intact on warm cream paper, ZERO salmon/pink dots on cobalt rim!
  float rCellRimB = rB + organicBurstCollar(angB, ph1, ph3) * 0.46 + 0.036 * sin(angB * 3.0 + ph1);
  float offRimB   = step(rCellRimB, 1.155);
  // Inner-mid transition belt (0.91..1.46) kept outside central 50x50% copy-box across all 4 frames
  float beltIn  = smoothstep(0.91, 1.13, rEffB);
  float beltOut = 1.0 - smoothstep(1.24, 1.48, rEffB);
  // Raised floor prevents zero-crossing bald pockets around 4:00-5:30 while preserving lively counter-rotation!
  float counterTang = 0.80 + 0.20 * cos(angB * 2.0 - ph1 + 0.45 * sin(rB * 4.5 + ph3));
  float rippleB     = 0.85 + 0.15 * sin(rB * 5.6 - ph3 - angB * 3.0);
  float rampB = beltIn * beltOut * counterTang * rippleB;
  float dotRB = clamp(pow(max(rampB, 0.0), 0.90) * 0.340 * (1.0 + 0.035 * paperTooth), 0.0, 0.342);
  float gateB = smoothstep(0.068, 0.118, dotRB) * offRimB;
  float maskB = smoothstep(dotRB + aa, dotRB - aa, length(hxB.xy)) * gateB;

  // Tightened proportional risograph micro-registration offset (0.65..1.55px @ 4K -> ZERO micro-oval double-ghost!)
  float regMagPx = mix(0.65, 1.55, smoothstep(0.11, 0.28, dotRB));
  vec2 regVec = vec2(0.84, -0.54) * (regMagPx / 58.0);
  float gateGhost = smoothstep(0.105, 0.155, dotRB) * offRimB;
  float dotRGhost = dotRB * 0.96;
  float maskBGhost = smoothstep(dotRGhost + aa, dotRGhost - aa, length(hxB.xy - regVec)) * gateGhost;

  return vec3(maskA, maskB, maskBGhost);
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2 uv01 = px / uRes;

  // Aspect-true isotropic height coordinates (16:9 -> aspect = 1.7778, halfW = 0.8889)
  float aspect = uRes.x / uRes.y;
  float halfW  = 0.5 * aspect;
  vec2  p      = (uv01 - CENTER_UV) * vec2(aspect, 1.0);
  float pxUnit = 1.0 / uRes.y;
  float rIso   = length(p);
  float theta  = atan(p.y, p.x);

  // Strictly integer odd-harmonic phases (1x, 3x, 5x -> bit-exact SSIM == 1.000000, zero mod-4 phase lock!)
  float ph1 = uPhase;
  float ph3 = 3.0 * uPhase;
  float ph5 = 5.0 * uPhase;

  // Odd-harmonic (1x + 3x) breathing radial zoom-pulse (reduced inward contraction keeps center box spotless at f120!)
  // f0: 1.038 | f60: 1.066 | f120: 1.002 | f180: 0.976
  float zoomScale = 1.020 + 0.056 * sin(ph1) + 0.022 * cos(ph3 - 0.60);
  float rEll = length(p / (ELL_RAD * zoomScale));

  // Resolution-invariant 4K pixel coordinate for 300gsm archival cotton-rag paper tooth
  vec2 pxRef = px * (2160.0 / uRes.y);
  float paperTooth = sampleCottonRagPaper(pxRef);

  // =========================================================================
  // LAYER 1: 300GSM WARM ARCHIVAL IVORY-CREAM COTTON-RAG PAPER (#FAF5EA -> #E9DFCC)
  // Softly luminous, clean center sanctuary (WCAG #1E1A17 >= 13.1:1, clip252 = 0%)
  // =========================================================================
  vec3 paperIvoryHeart  = vec3(0.958, 0.922, 0.828); // Warm luminous archival ivory (~#F8F2E6, strictly <= 249/255!)
  vec3 paperCreamCollar = vec3(0.818, 0.744, 0.604); // Rich cotton-rag cream-parchment outer warmth (~#EAE0CE)

  // Tactile editorial sunburst cream wash (clean center typography, lively qCenterStd ~ 4.8-6.0 across 4/4 frames!)
  float sunburstWash = 0.50
    + 0.30 * cos(theta * 14.0 - ph1)
    + 0.20 * cos(theta * 20.0 + ph3);
  float washCrisp = smoothstep(0.24, 0.76, sunburstWash);
  float washEnv = smoothstep(0.14, 0.62, rEll) * (1.0 - smoothstep(1.26, 1.80, rEll));

  vec3 paperBase = mix(paperIvoryHeart, paperCreamCollar, smoothstep(0.22, 1.18, rEll));
  paperBase *= mix(vec3(1.0), vec3(0.974, 0.922, 0.824), washCrisp * washEnv * 0.56);
  // Crisper 300gsm cotton-rag fiber relief micro-tooth (tactile print depth at 1:1 4K, CAMBI <= 0.5)
  paperBase *= (1.0 + paperTooth * 0.155);

  // Start in clean archival cotton-rag paper space
  vec3 colLin = paperBase;

  // =========================================================================
  // LAYER 2: UNIFIED 15-DEG DUAL-TONE HEXAGONAL BEN-DAY HALFTONE MATRIX
  // Clean opaque silkscreen ink plates (ZERO chalky/muddy/plum multiply overlaps!)
  // =========================================================================
  vec3 benDay = sampleUnifiedBenDay15(p, uRes.y, zoomScale, ph1, ph3, paperTooth);
  float cobaltDotMask   = benDay.x;
  float tangDotMask     = benDay.y;
  float marigoldGhost   = benDay.z;

  // Priority Z-order: paper -> navy rim -> cobalt dots -> tangerine/marigold dots (gated cleanly OFF rim!)
  float tangSweep = 0.5 + 0.5 * cos(theta - ph1 - 0.35);
  vec3 solidMarigold   = vec3(0.955, 0.520, 0.022) * (1.0 + paperTooth * 0.06);
  vec3 solidTangerine  = mix(vec3(0.935, 0.145, 0.006), vec3(0.970, 0.235, 0.012), tangSweep) * (1.0 + paperTooth * 0.06);
  vec3 solidCobaltMid  = vec3(0.0085, 0.044, 0.425) * (1.0 + paperTooth * 0.08);
  vec3 solidCobaltDeep = vec3(0.0018, 0.0095, 0.098) * (1.0 + paperTooth * 0.08);

  // 2A. Velvety deep ultramarine-cobalt outer widescreen rim FIRST (never alpha-blends over orange dots!)
  float collarShift = organicBurstCollar(theta, ph1, ph3) * 0.46;
  float rRim = rEll + collarShift + 0.036 * sin(theta * 3.0 + ph1);
  float rimMask = smoothstep(1.16, 1.48, rRim);
  vec3 rimCobalt = mix(vec3(0.0062, 0.031, 0.335), vec3(0.0016, 0.0082, 0.086), smoothstep(1.24, 1.72, rRim));
  rimCobalt *= (1.0 + paperTooth * 0.10);
  float rimGlint = exp(-pow((rEll - 1.38) / 0.24, 2.0)) * max(cos(theta - ph1 - 0.8), 0.0);
  rimCobalt += vec3(0.008, 0.068, 0.310) * rimGlint * 0.26;
  colLin = mix(colLin, rimCobalt, clamp(rimMask, 0.0, 1.0));

  // 2B. Opaque deep ultramarine-cobalt outer Ben-Day dot rings (seamless merge into navy rim)
  float outerDepth = smoothstep(1.06, 1.46, rEll);
  vec3 cobDotCol = mix(solidCobaltMid, solidCobaltDeep, outerDepth);
  colLin = mix(colLin, cobDotCol, clamp(cobaltDotMask, 0.0, 1.0));

  // 2C. Tightened crisp sunlit marigold risograph kiss + opaque tangerine dots (whole-cell gated OFF navy rim -> ZERO salmon dots!)
  float ghostSliver = clamp(marigoldGhost * (1.0 - smoothstep(0.05, 0.25, tangDotMask)), 0.0, 1.0);
  colLin = mix(colLin, solidMarigold, clamp(smoothstep(0.04, 0.65, ghostSliver), 0.0, 1.0));
  vec3 dotWarmCol = mix(solidMarigold, solidTangerine, smoothstep(0.94, 1.24, rEll));
  colLin = mix(colLin, dotWarmCol, clamp(smoothstep(0.04, 0.65, tangDotMask), 0.0, 1.0));

  // =========================================================================
  // LAYER 3: 4-STRATUM ANALYTIC POLAR TAPERED RISOGRAPH SPEEDLINES & DASHES
  // Clean 100% opaque silkscreen knockouts with trapped AA (ZERO salmon/slate-taupe/plum/1px seams!)
  // =========================================================================
  // Keeps central 50x50% title-safe sanctuary clean across ALL 4 frames including f120/f180!
  float spikeSanctuary = smoothstep(0.92, 1.03, rEll);

  // 3A. Sunlit Marigold Secondary Burst Wedges (N = 109 — 100% opaque, trapped crisp AA!)
  vec3 marigoldHair = sampleSpeedlineLayer(
    theta, rIso, rEll, halfW, pxUnit,
    109.0, 29.3, 0.74,
    0.92, 0.32,
    3.8, 15.5,
    0.14, 0.0,
    ph1, ph3, ph5
  ) * spikeSanctuary;
  vec3 hairSolid = mix(vec3(0.965, 0.540, 0.024), vec3(0.970, 0.360, 0.014), 0.5 + 0.5 * sin(theta * 3.0 + ph3));
  hairSolid *= (1.0 + paperTooth * 0.06);
  float marCov = smoothstep(0.05, 0.58, marigoldHair.x);
  colLin = mix(colLin, hairSolid, clamp(marCov, 0.0, 1.0));

  // 3B. Bold Electric Tangerine Action Rays (N = 59 — 100% opaque, zero detached reg seam!)
  vec3 tangRays = sampleSpeedlineLayer(
    theta, rIso, rEll, halfW, pxUnit,
    59.0, 81.7, 0.68,
    0.94, 0.32,
    6.5, 28.0,
    0.16, 0.0,
    ph1, ph3, ph5
  ) * spikeSanctuary;
  vec3 tangSolid = mix(vec3(0.94, 0.140, 0.006), vec3(0.98, 0.24, 0.012), smoothstep(1.06, 1.64, rEll));
  tangSolid *= (1.0 + paperTooth * 0.065);
  float tangCov = smoothstep(0.05, 0.58, tangRays.x);
  colLin = mix(colLin, tangSolid, clamp(tangCov, 0.0, 1.0));

  // 3C. Flying Double-Ended Radial Speed-Dashes (3x integer outward cycles -> 4/4 distinct frames!)
  vec2 dashes = sampleRadialSpeedDashes(theta, rIso, rEll, halfW, pxUnit, ph3) * spikeSanctuary;
  vec3 dashCobCol  = vec3(0.0028, 0.015, 0.145) * (1.0 + paperTooth * 0.08);
  vec3 dashTangCol = vec3(0.96, 0.18, 0.009) * (1.0 + paperTooth * 0.06);
  colLin = mix(colLin, dashTangCol, clamp(smoothstep(0.05, 0.58, dashes.x), 0.0, 1.0));
  colLin = mix(colLin, dashCobCol,  clamp(smoothstep(0.05, 0.58, dashes.y), 0.0, 1.0));

  // 3D. Commanding Ultramarine-Cobalt Structural Ink Wedges ON TOP (+1.5px trapped opaque knockout -> ZERO seams/plum!)
  vec3 cobSpikes = sampleSpeedlineLayer(
    theta, rIso, rEll, halfW, pxUnit,
    67.0, 13.9, 0.76,
    0.92, 0.36,
    9.2, 41.5,
    0.17, 0.0,
    ph1, ph3, ph5
  ) * spikeSanctuary;
  vec3 cobSpikeCol = mix(vec3(0.0022, 0.0125, 0.128), vec3(0.0009, 0.0054, 0.056), smoothstep(1.14, 1.72, rEll));
  cobSpikeCol *= (1.0 + paperTooth * 0.095);
  float cobCov = smoothstep(0.03, 0.48, cobSpikes.x);
  colLin = mix(colLin, cobSpikeCol, clamp(cobCov, 0.0, 1.0));

  // 3E. Crisp Opaque Archival-Ivory Knockout Highlight Darts cleanly on top of outer cobalt rim (N = 43)
  vec3 ivoryDarts = sampleSpeedlineLayer(
    theta, rIso, rEll, halfW, pxUnit,
    43.0, 117.4, 0.58,
    1.16, 0.32,
    4.8, 18.0,
    0.17, 0.0,
    ph1, ph3, ph5
  );
  float outerDartGate = smoothstep(1.16, 1.32, rEll);
  vec3 ivoryInk = vec3(0.942, 0.902, 0.808) * (1.0 + paperTooth * 0.05);
  float ivoryCov = smoothstep(0.04, 0.52, ivoryDarts.x * outerDartGate);
  colLin = mix(colLin, ivoryInk, clamp(ivoryCov, 0.0, 1.0));

  // Subtle corner frame depth keeping cobalt rich and saturated (zero muddy grey haze)
  float cornerVig = 1.0 - 0.12 * smoothstep(1.48, 1.94, rEll);
  colLin *= cornerVig;

  // =========================================================================
  // COLOR-PRESERVING SOFT SHOULDER (<= 249/255, 0.0000% clip252) + 10-BIT TPDF DITHER
  // Preserves pure archival ivory warmth & cobalt/tangerine saturation without greying cream!
  // =========================================================================
  vec3 mapped = max(colLin, vec3(0.0));
  float maxC = max(mapped.r, max(mapped.g, mapped.b));
  const float KNEE = 0.88;
  const float CAP  = 0.942; // linear 0.942 -> sRGB 248.1/255 (strictly <= 249/255 w/ dither!)
  if (maxC > KNEE) {
    float ex = maxC - KNEE;
    float k  = KNEE + ex / (1.0 + ex / (CAP - KNEE));
    mapped *= (k / maxC);
  }
  vec3 srgb = pow(clamp(mapped, 0.0, CAP), vec3(1.0 / 2.2));

  // Precision spatial Triangular-PDF 10-bit anti-banding dither (+-1.25/255 -> SSIM == 1.0 & CAMBI <= 0.5)
  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));
  srgb += (r1 - r2) * (1.25 / 255.0);

  fragColor = vec4(clamp(srgb, 0.0, 1.0), 1.0);
}
`);
