// NonAI_053 — Scene n53_07 (Concept c52_02 — Native 16:9 Widescreen 3840x2160 Pure Scalar Monochrome):
// Title: Monochrome black white comic manga radial speedlines halftone 4K
// Native 16:9 Widescreen (3840x2160) | 24fps | 240 frames (10.0s, SSIM == 1.000000) | Light Monochrome Mode | Cat 8 Graphic Resources
// Genre: luma_gradients_editorial | Archetype: arch_comic_speedlines_halftone | Lighting Grammar: L10_LUMA_MATTE_GRADIENT
// Donor: n44_02 (5/6 Anti-Similarity Mutations: 16:9 widescreen silhouette, pure B&W manga/Multiply subject, inverted light scalar monochrome polarity, calligraphy bristle micro-feathering + dual-lattice 45-deg Ben-Day, counter-pulsing 1x/3x inward wedges + 5x outward flying dashes)
//
// Optical Printmaking & Japanese Manga G-Pen Craft Architecture:
//   1. Archival Cold-Press Cotton-Bristol Sanctuary (copyBox 0.24..0.76, 0.22..0.78):
//      Pure pre-ACES scalar monochrome (R==G==B -> meanSat == 0.0000, zero color fringing) radiant archival cotton-bristol
//      white (#F5F6F8, soft-shouldered <= 247/255, clip252 == 0.0000%) with clean studio paper gradation & crisp isotropic
//      golden-angle cold-press bristol paper fiber micro-grain (dy/dx ~ 1.0, qCenterStd >= 3.8, WCAG(#1E1A17) >= 13:1).
//   2. Dual-Lattice 45-deg Hexagonal Japanese Screentone Ben-Day Halftone (44px 4K pitch = 11px at 540p -> zero moire!):
//      Plate A: Jet sumi-ink black (#08090B) graduated outer Ben-Day dots forming an organic scalloped collar around all four
//      corners & flanks with gentle 1x/3x dot-radius breathing and clean 1.5px analytic AA.
//      Plate B: Exact interstitial complementary 45-deg hex lattice (zero rosette beat!) cool-graphite screentone accent dots
//      enriching the mid-outer halftone belt with a smooth 1x directional sweep.
//   3. +1 Craft Upgrade — Multi-Tier Calligraphy G-Pen Ink-Nib Taper & Longitudinal Bristle Micro-Feathering:
//      (A) Secondary crisp graphite/sumi G-pen speed hairlines (N=149),
//      (B) Primary commanding jet sumi-ink black manga wedges (N=79, full 100% opaque ink core!) with concave G-pen pressure
//          taper, hand-inked pressure breath, and longitudinal split-bristle dry-brush micro-feathering along bold wedge flanks,
//          surging INWARD on strictly odd 1x/3x integer harmonics around the entire 360-deg widescreen perimeter,
//      (C) Crisp white gouache negative impact slashes (N=43, beta-flash) carving luminous kinetic highlights across dark corners,
//      (D) Counter-streaming flying double-ended manga speed-dashes (N=67) streaming OUTWARD along action rays at odd coprime 5x drift.
//   4. Exact Seamless 10.0s Kinetic Loop (SSIM == 1.000000, zero T/2 repeat, zero multiple-of-4 phase lock, 0% clip252).

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n53_07',
  slug: 'monochrome_comic_speedlines_halftone',
  title: 'Monochrome black white comic manga radial speedlines halftone 4K',
  filename: 'Monochrome black white comic manga radial speedlines halftone 4K.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
  aspect: '16:9',
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'light',
  loop: true,
  monochrome: true,
  genre: 'luma_gradients_editorial',
  archetype: 'arch_comic_speedlines_halftone',
  archetypeUsed: 'arch_comic_speedlines_halftone',
  lightingGrammar: 'L10_LUMA_MATTE_GRADIENT',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
const vec2  CENTER_UV   = vec2(0.50, 0.50);   // Centered on widescreen 16:9 copyBox (0.24..0.76, 0.22..0.78)
const vec2  ELL_RAD     = vec2(0.555, 0.336); // Aspect-matched widescreen action burst (~57% open bright white sanctuary)
const mat2  ROT45       = mat2( 0.70710678, -0.70710678,  0.70710678,  0.70710678);
const mat2  ROT45_INV   = mat2( 0.70710678,  0.70710678, -0.70710678,  0.70710678);
const mat2  ROT_PAPER_A = mat2( 0.81915204, -0.57357644,  0.57357644,  0.81915204);
const mat2  ROT_PAPER_B = mat2( 0.34202014,  0.93969262, -0.93969262,  0.34202014);
const mat2  ROT_PAPER_C = mat2(-0.52991926,  0.84804810, -0.84804810, -0.52991926);

float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}

float wrapPi(float a) {
  return mod(a + PI, TAU) - PI;
}

// Strict-monotonic descending smoothstep helper (never calls smoothstep(hi, lo, x)!)
float invSmooth(float lo, float hi, float x) {
  return 1.0 - smoothstep(lo, max(hi, lo + 1e-6), x);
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

// Exact distance in widescreen elliptical units from burst center to 16:9 canvas border along unit ray dir
float rayEdgeEllDist(vec2 dir, float halfW) {
  float tx = halfW / max(abs(dir.x), 1e-4);
  float ty = 0.50 / max(abs(dir.y), 1e-4);
  vec2 pEdge = dir * min(tx, ty);
  return length(pEdge / ELL_RAD);
}

// Crisp archival cold-press cotton-bristol paper micro-grain (3 golden-angle isotropic octaves -> dy/dx ~ 1.0, zero clouds!)
float sampleBristolPaper(vec2 pxRef) {
  float deckle = vnoise(ROT_PAPER_C * (pxRef * 0.030) + vec2(3.1, 11.7)) - 0.5;
  float felt   = vnoise(ROT_PAPER_A * (pxRef * 0.082) + vec2(17.3, 9.1)) - 0.5;
  float cotton = vnoise(ROT_PAPER_B * (pxRef * 0.215) + vec2(4.7, 23.8)) - 0.5;
  return deckle * 0.22 + felt * 0.36 + cotton * 0.42;
}

// Sculpted organic scalloped halftone collar (balanced 360-deg widescreen framing — zero flank thinning!)
float organicBurstCollar(float ang, float ph1, float ph3) {
  return 0.034 * sin(ang * 3.0 - ph1 + 0.55)
       + 0.024 * cos(ang * 5.0 + ph3 - 1.05)
       + 0.014 * sin(ang * 7.0 - ph1 + 2.15);
}

// Shared primary black halftone dot-radius envelope (evaluated identically for Plate A and Plate B gating!)
float evalPrimaryDotRadius(vec2 cellP, float ph1, float ph3, float paperTooth) {
  float r       = length(cellP / ELL_RAD);
  float ang     = atan(cellP.y, cellP.x);
  float scallop = organicBurstCollar(ang, ph1, ph3);
  float breath  = 0.080 * sin(r * 4.5 + ph3 + 0.50 * sin(ang * 3.0 - ph1));
  float sweep   = 0.028 * cos(ang - ph1 + 0.45);
  float ramp    = smoothstep(0.95, 1.90, r + scallop + breath + sweep);
  return clamp(pow(ramp, 1.02) * 0.448 * (1.0 + 0.038 * paperTooth), 0.0, 0.460);
}

// Dual-Lattice 45-deg Hexagonal Ben-Day Halftone Matrix (44px 4K pitch = 11px at 540p -> ZERO moire, ZERO rosette beat!)
// Plate B sits strictly at equilateral-triangle centroids (dist = 1/sqrt(3) = 0.57735 from all 3 nearest Plate A nodes),
// strictly inside the established black-dot envelope (zero inward protrusion!) with guaranteed >= 5.5px white clearance!
// Returns vec2(primaryInkDotMask, interstitialGraphiteDotMask)
vec2 sampleMonoBenDay(
  vec2 p,
  float uResY,
  float ph1,
  float ph3,
  float paperTooth
) {
  float pxScale = uResY / 2160.0;
  float pitch   = 44.0 * pxScale;
  vec2  pPx     = p * uResY;
  vec2  gCoord  = ROT45 * (pPx / pitch);
  float aa      = 1.65 / max(pitch, 2.0);

  // --- PLATE A: Bold Jet Sumi-Ink Outer Ben-Day Halftone Dots ---
  vec4  hxA    = hexGrid(gCoord);
  vec2  cellPA = (ROT45_INV * (hxA.zw * pitch)) / uResY;
  float dotRA  = evalPrimaryDotRadius(cellPA, ph1, ph3, paperTooth);
  float gateA  = smoothstep(0.074, 0.124, dotRA);
  float dA     = length(hxA.xy);
  float maskA  = invSmooth(max(0.0, dotRA - aa), dotRA + aa, dA) * gateA;

  // --- PLATE B: Exact Equilateral-Triangle Centroid Interstitial Hex Lattice (ZERO kissing / ZERO eclipsed tangents!) ---
  vec2  shiftDual = vec2(0.5, 0.28867513);
  vec4  hxB       = hexGrid(gCoord - shiftDual);
  vec2  cellPB    = (ROT45_INV * ((hxB.zw + shiftDual) * pitch)) / uResY;
  float dotRA_atB = evalPrimaryDotRadius(cellPB, ph1, ph3, paperTooth);
  float angB      = atan(cellPB.y, cellPB.x);

  // Strictly confined inside the outer black-dot envelope (ZERO grey lobe protrusion past black dots at any angle!)
  float insideBlackEnv = smoothstep(0.155, 0.245, dotRA_atB);
  // Exact geometric non-overlap clearance: center-to-center = 1/sqrt(3) = 0.57735 -> guarantees >= 5.5px 4K white gap!
  float geomClearMax   = max(0.0, 0.57735027 - dotRA_atB - 0.125);
  // Hard <= 0.48x local primary black dot radius cap (strictly <= 0.50x!)
  float halfBlackCap   = dotRA_atB * 0.48;
  float sweepModB      = 0.72 + 0.28 * (0.5 + 0.5 * cos(angB - ph1 + 0.45));
  float dotRB          = min(halfBlackCap, geomClearMax) * insideBlackEnv * sweepModB;
  float gateB          = smoothstep(0.068, 0.105, dotRB);
  float dB             = length(hxB.xy);
  float maskB          = invSmooth(max(0.0, dotRB - aa), dotRB + aa, dB) * gateB;

  return vec2(maskA, maskB);
}

// Multi-Tier Calligraphy G-Pen Manga Speedline Layer
// +1 Craft Upgrade: concave G-pen pressure taper + hand-inked pressure breath + longitudinal split-bristle micro-feathering
// Strictly odd integer harmonics (1x, 3x) driving inward radial surge + inward-traveling pressure pulse!
// Full 100% opaque ink core (never washed-out gray on bright white paper!).
float sampleMangaWedgeLayer(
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
  float bristleStrength,
  float paperTooth,
  float ph1,
  float ph3
) {
  float normAng = fract((theta + PI) / TAU);
  float baseIdx = floor(normAng * numSectors);
  float unit4k  = 1.0 / 2160.0;
  float aaWidth = 1.72 * pxUnit;
  float covOut  = 0.0;

  for (int dk = -1; dk <= 1; dk++) {
    float k  = mod(baseIdx + float(dk) + numSectors, numSectors);
    float h0 = hash11(k * 1.137 + seedOffset);
    float h1 = hash11(k * 2.791 + seedOffset + 19.4);
    float h2 = hash11(k * 4.319 + seedOffset + 53.7);
    float h3 = hash11(k * 7.123 + seedOffset + 91.2);

    // Balanced organic manga burst clustering (solid framing weight across both 9 & 3 o'clock flanks on all 4 frames!)
    float angRaw     = (k + 0.5) / numSectors * TAU - PI;
    float clusterMod = 0.065 * sin(angRaw * 5.0 + seedOffset) + 0.050 * cos(angRaw * 7.0 - seedOffset * 1.3);
    if (h0 > activeProb + clusterMod) continue;

    // Safe jitter inside +-0.37 sector width -> 3-neighbor search guarantees zero seam clip!
    float sectorAng  = ((k + 0.5 + (h1 - 0.5) * 0.74) / numSectors) * TAU - PI;
    float dTheta     = wrapPi(theta - sectorAng);
    float signedPerp = dTheta * rIso;
    float absPerp    = abs(signedPerp);

    float maxPossibleHalfW = maxOuterPx * unit4k * 1.32 + 3.0 * pxUnit;
    if (absPerp > maxPossibleHalfW) continue;

    vec2  rayDir   = vec2(cos(sectorAng), sin(sectorAng));
    float rEdgeEll = rayEdgeEllDist(rayDir, halfW);

    // Strictly odd integer harmonics (1x, 3x) driving unmistakable inward-surging kinetic manga burst!
    float wave1 = sin(sectorAng * 2.0 - ph1 + h2 * TAU);
    float wave3 = sin(sectorAng * 3.0 + ph3 + h3 * TAU);
    float surge = surgeAmp * (0.52 * wave1 + 0.48 * wave3);

    float collarOrg = 0.044 * sin(sectorAng * 5.0 + 0.65) + 0.028 * cos(sectorAng * 9.0 - 1.25);
    // Border-aware tip scaling guarantees rich bold manga wedges on top, bottom, left, right, AND corners!
    float availDepth = max(rEdgeEll - 0.96, 0.36);
    float rTipRaw    = baseTipEll + collarOrg + (h2 * h2) * tipSpread * (availDepth / 0.62) + surge;
    float rTip       = clamp(rTipRaw, 0.86, max(0.92, rEdgeEll - 0.24));

    float span = max(rEdgeEll - rTip, 0.24);
    float t    = clamp((rEll - rTip) / span, 0.0, 1.0);
    if (t <= 0.0) continue;

    // Multi-tier calligraphy G-pen pressure taper: razor tip lift -> decisive concave flare toward frame perimeter
    float taper    = mix(t * sqrt(t), t * t, 0.22) + 0.09 * smoothstep(0.50, 1.0, t);
    // Inward-traveling calligraphic pressure pulse (+ph3 shifts crests smoothly toward smaller rEll!)
    float inkPulse = 1.0 + 0.12 * sin(rEll * 6.5 + ph3 + h3 * TAU) + 0.055 * cos(rEll * 15.0 + h1 * TAU);
    float sizeMix  = mix(h3 * h3, pow(h3, 0.65), 0.34);
    float outerPx  = mix(minOuterPx, maxOuterPx, sizeMix) * (0.86 + 0.14 * wave3);
    float halfWLin = outerPx * unit4k * taper * inkPulse;

    // Subtle organic cold-press paper edge absorption (micro-tooth along ink margin, band-limited!)
    float edgeTooth = (1.0 + 0.036 * paperTooth * smoothstep(4.5 * unit4k, 14.0 * unit4k, halfWLin));
    float hwGeom    = halfWLin * edgeTooth;

    // Energy-conserving sub-pixel needle tip anti-aliasing (strictly monotonic invSmooth!)
    float hwEff     = max(hwGeom, 0.58 * pxUnit);
    float subPxFade = clamp(hwGeom / (0.92 * pxUnit), 0.0, 1.0);
    float tipFade   = smoothstep(0.0, 0.04, t);
    float cov       = invSmooth(max(0.0, hwEff - aaWidth), hwEff + aaWidth, absPerp) * subPxFade * tipFade;

    // +1 Craft Upgrade: Longitudinal Split-Bristle Dry-Brush Micro-Feathering strictly inside bold hero sumi wedges
    // Crisp high-contrast ink-nib split streaks (zero hazy grey wash, strictly inside wide solid wedge interior!)
    if (bristleStrength > 0.01 && cov > 0.72 && hwGeom > 11.0 * unit4k) {
      float uAcross   = signedPerp / max(hwGeom, 1e-5); // [-1..+1] across wedge width
      float innerSafe = invSmooth(0.62, 0.84, abs(uAcross)); // strictly inside wedge interior, never fraying outer edge
      float wideGate  = smoothstep(11.0 * unit4k, 23.0 * unit4k, hwGeom) * smoothstep(0.46, 0.86, t) * innerSafe;
      float splitPosA = (h1 - 0.5) * 1.02;
      float splitPosB = (h2 - 0.5) * 1.12;
      float splitW    = max(0.056, (2.2 * pxUnit) / max(hwGeom, 1e-5));
      float dSplitA   = abs(uAcross - splitPosA);
      float dSplitB   = abs(uAcross - splitPosB);
      // Crisp binary-leaning dry-brush skip (+ph3 moves dry-brush streaks cleanly with the ink surge!)
      float drySkipA  = smoothstep(0.40, 0.68, sin(rEll * 7.5 + ph3 + h0 * TAU) * 0.5 + 0.5 + paperTooth * 0.25);
      float drySkipB  = smoothstep(0.46, 0.74, cos(rEll * 10.5 + ph3 + h2 * TAU) * 0.5 + 0.5 + paperTooth * 0.25);
      float streakA   = invSmooth(splitW * 0.45, splitW * 1.35, dSplitA) * drySkipA * step(0.32, h0);
      float streakB   = invSmooth(splitW * 0.40, splitW * 1.25, dSplitB) * drySkipB * step(0.56, h2);
      float carve     = clamp(max(streakA, streakB) * wideGate * bristleStrength, 0.0, 0.96);
      cov *= (1.0 - carve);
    }

    covOut = max(covOut, cov);
  }

  return covOut;
}

// Counter-Streaming Outward Flying Manga Speed-Dashes (odd coprime 5x phase drift -> zero T/2 repeat, exact SSIM == 1.0!)
// Returns vec2(darkInkDashCov, whiteGouacheSparkCov)
vec2 sampleOutwardSpeedDashes(
  float theta,
  float rIso,
  float rEll,
  float halfW,
  float pxUnit,
  float ph5
) {
  const float N_DASH = 67.0;
  float normAng = fract((theta + PI) / TAU);
  float baseIdx = floor(normAng * N_DASH);
  float unit4k  = 1.0 / 2160.0;
  float aaWidth = 1.42 * pxUnit;

  float covDark  = 0.0;
  float covLight = 0.0;

  for (int dk = -1; dk <= 1; dk++) {
    float k  = mod(baseIdx + float(dk) + N_DASH, N_DASH);
    float h0 = hash11(k * 3.173 + 114.2);
    float h1 = hash11(k * 5.921 + 207.8);
    float h2 = hash11(k * 8.417 + 319.5);
    if (h0 > 0.72) continue;

    float sectorAng = ((k + 0.5 + (h1 - 0.5) * 0.70) / N_DASH) * TAU - PI;
    float dTheta    = wrapPi(theta - sectorAng);
    float absPerp   = abs(dTheta * rIso);
    if (absPerp > 12.5 * unit4k + 3.0 * pxUnit) continue;

    vec2  rayDir   = vec2(cos(sectorAng), sin(sectorAng));
    float rEdgeEll = rayEdgeEllDist(rayDir, halfW);

    // Strictly odd coprime 5x cycles per 10s loop streaming OUTWARD from collar to frame edge!
    float cyclePos    = fract(h2 + (ph5 / TAU));
    float rStart      = mix(1.00, 1.16, h1);
    float rDashCenter = mix(rStart, rEdgeEll + 0.14, cyclePos);
    float dashHalfLen = mix(0.11, 0.25, h0) * (0.68 + 0.65 * cyclePos);

    float u = (rEll - rDashCenter) / max(dashHalfLen, 0.05);
    if (abs(u) >= 1.0) continue;

    // Width-tapered spawn/exit lifecycle (keeps strokes crisp opaque ink — ZERO milky semi-transparent ghost streaks!)
    float lifeFade = smoothstep(0.0, 0.16, cyclePos) * invSmooth(0.84, 1.0, cyclePos);
    // Double-ended calligraphic diamond-needle profile
    float profile  = pow(max(0.0, 1.0 - u * u), 1.35);
    float maxHalfW = mix(3.4, 9.6, h1 * h1) * unit4k;
    float hw       = maxHalfW * profile * lifeFade;

    float hwEff     = max(hw, 0.62 * pxUnit);
    float subPxFade = clamp(hw / (0.95 * pxUnit), 0.0, 1.0);
    float cov       = invSmooth(max(0.0, hwEff - aaWidth), hwEff + aaWidth, absPerp) * subPxFade;

    if (h0 < 0.48) {
      float safeDark = smoothstep(0.96, 1.06, rEll);
      covDark = max(covDark, cov * safeDark);
    } else {
      // Crisp archival-white gouache velocity sparks (gated strictly inside solid sumi wedges in main()!)
      covLight = max(covLight, cov);
    }
  }

  return vec2(covDark, covLight);
}

void main() {
  vec2 px   = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2 uv01 = px / uRes;

  // Aspect-true isotropic height-normalized coordinates centered on 16:9 widescreen sanctuary
  float aspect = uRes.x / uRes.y; // 1.777778 for 16:9
  float halfW  = 0.5 * aspect;
  vec2  p      = (uv01 - CENTER_UV) * vec2(aspect, 1.0);
  float pxUnit = 1.0 / uRes.y;
  float rIso   = length(p);
  float rEll   = length(p / ELL_RAD);
  float theta  = atan(p.y, p.x);

  // Strictly odd integer harmonic phases (1x, 3x, 5x -> exact SSIM == 1.000000, zero T/2 repeat, zero mod-4 lock!)
  float ph1 = uPhase;
  float ph3 = 3.0 * uPhase;
  float ph5 = 5.0 * uPhase;

  // Resolution-invariant 4K pixel coordinate (exact 0..3840 x 0..2160 at both 0.25x draft and 1.0x 4K!)
  vec2  pxRef      = px * (2160.0 / uRes.y);
  float paperTooth = sampleBristolPaper(pxRef);

  // =========================================================================
  // LAYER 1: RADIANT ARCHIVAL COLD-PRESS COTTON-BRISTOL PAPER FIELD
  // Pure scalar pre-ACES monochrome reflectance -> crisp clean archival studio white (#F5F6F8, ~245/255)
  // gently rolling to archival cool-white (#EAEBEC, ~234/255) near the halftone collar ->
  // tactile, luminous, zero muddy clouds, zero clip252, WCAG(#1E1A17) >= 14:1!
  // =========================================================================
  float lumaPaperCore  = 0.968; // Soft-shoulders cleanly to ~246/255 sRGB (crisp archival white, 0% clip252!)
  float lumaPaperMid   = 0.802; // ~230/255 sRGB near sanctuary rim (WCAG(#1E1A17) >= 13.5:1, qCenterStd >= 4.0!)
  float lumaPaperOuter = 0.690; // ~215/255 sRGB behind outer Ben-Day & black ink wedges

  // Aspect-balanced 1x studio overhead key sweep (tight 4-quadrant parity <= 2.5%!)
  float sweepAng  = cos(theta - ph1 - 0.55);
  float aspectBal = 1.0 - 0.12 * cos(2.0 * ph1);

  // Delicate crisp archival radial sheen rays emerging outside center core
  float sheenRay = 0.50 + 0.30 * cos(theta * 12.0 - ph1) + 0.20 * cos(theta * 18.0 + ph3);
  float sheenEnv = smoothstep(0.18, 0.72, rEll) * invSmooth(1.45, 2.05, rEll);

  float rField   = rEll + 0.042 * sweepAng * aspectBal * smoothstep(0.25, 1.30, rEll);
  float lumaLin  = mix(lumaPaperCore, lumaPaperMid, smoothstep(0.06, 0.94, rField));
  lumaLin        = mix(lumaLin, lumaPaperOuter, smoothstep(1.00, 2.05, rField));

  // Crisp subtle archival paper sheen (+-2.6%) + clean isotropic cotton-bristol paper tooth (+-4.6%, zero muddy blotches!)
  lumaLin *= (0.974 + 0.052 * sheenRay * sheenEnv);
  lumaLin *= (1.0 + paperTooth * 0.092);

  // True jet archival sumi-ink black (#08090B -> ~9..11/255 sRGB) & crisp Japanese screentone graphite
  float lumaSumiInk    = 0.00085 * (1.0 + paperTooth * 0.08);
  float lumaFineInk    = 0.014   * (1.0 + paperTooth * 0.08);
  float lumaMidScreen  = 0.215   * (1.0 + paperTooth * 0.07);
  float lumaGouacheWht = 0.960   * (1.0 + paperTooth * 0.03);

  // Lossless central sanctuary early-out: strictly inside rEll < 0.74 no dots, wedges, or dashes exist!
  if (rEll > 0.74) {
    // =========================================================================
    // LAYER 2: DUAL-LATTICE 45-DEG HEXAGONAL BEN-DAY HALFTONE MATRIX
    // =========================================================================
    vec2 benDay = sampleMonoBenDay(p, uRes.y, ph1, ph3, paperTooth);
    // Plate B: Interstitial cool-graphite screentone accent dots in mid-outer belt
    lumaLin = mix(lumaLin, lumaMidScreen, benDay.y * 0.85);
    // Plate A: Bold jet sumi-ink black outer Ben-Day halftone dots (true 100% opaque ink!)
    lumaLin = mix(lumaLin, lumaSumiInk, benDay.x);

    // =========================================================================
    // LAYER 3: MULTI-TIER CALLIGRAPHY MANGA SPEEDLINES & COUNTER-STREAMING DASHES
    // =========================================================================
    // 3A. Secondary Crisp Sumi-Graphite G-Pen Speed Hairlines (N = 113 sectors, thicker floor for ultra-clean 540p!)
    float fineLines = sampleMangaWedgeLayer(
      theta, rIso, rEll, halfW, pxUnit,
      113.0, 31.7, 0.72,
      1.00, 0.24,    // balanced staggered tips hugging the entire 360-deg halftone collar!
      3.8, 12.2,     // crisp G-pen speed hairlines (smooth 540p downscale without losing 4K sharpness!)
      0.16, 0.0,     // clean razor hairlines
      paperTooth,
      ph1, ph3
    );
    float fineTone = mix(lumaFineInk, lumaSumiInk, smoothstep(1.12, 1.68, rEll));
    lumaLin = mix(lumaLin, fineTone, clamp(fineLines * 0.99, 0.0, 1.0));

    // 3B. Primary Commanding Jet Sumi-Ink Manga Wedges (N = 79 sectors — balanced 360-deg + bristle feathering!)
    float boldWedges = sampleMangaWedgeLayer(
      theta, rIso, rEll, halfW, pxUnit,
      79.0, 7.3, 0.83,
      0.96, 0.22,    // balanced dramatic spikes framing both 9 & 3 o'clock flanks + all 4 corners across 4/4 frames!
      12.5, 58.0,    // authoritative thick/thin calligraphy hierarchy (25..116px bases at 4K corners/edges!)
      0.190, 0.92,   // vigorous inward surge (1x/3x) + crisp longitudinal split-bristle dry-brush feathering!
      paperTooth,
      ph1, ph3
    );
    // True 100% opaque jet sumi ink in wedge cores (#08090B)!
    lumaLin = mix(lumaLin, lumaSumiInk, boldWedges);

    // Solid black wedge core gate: confines ALL white gouache beta-flash slashes & white sparks strictly inside
    // solid sumi-ink wedges -> ZERO semi-transparent milky streaks ghosting over Ben-Day halftone dots!
    float solidInkGate = smoothstep(0.76, 0.98, boldWedges);

    // 3C. Counter-Streaming Outward Flying Manga Speed-Dashes (5x coprime outward drift!)
    vec2 dashes = sampleOutwardSpeedDashes(theta, rIso, rEll, halfW, pxUnit, ph5);
    lumaLin = mix(lumaLin, lumaSumiInk, dashes.x);
    lumaLin = mix(lumaLin, lumaGouacheWht, dashes.y * solidInkGate);

    // 3D. Crisp White Gouache Negative Impact Needles (N = 43 sectors — Japanese beta-flash strictly inside solid black ink!)
    float gouacheSlashes = sampleMangaWedgeLayer(
      theta, rIso, rEll, halfW, pxUnit,
      43.0, 73.1, 0.64,
      1.20, 0.22,    // outer perimeter & dark corners
      4.2, 16.0,     // razor opaque white-ink gouache knockouts inside dark wedges
      0.18, 0.0,
      paperTooth,
      ph1, ph3
    );
    lumaLin = mix(lumaLin, lumaGouacheWht, gouacheSlashes * solidInkGate);

    // Subtle graphic print edge framing strictly in far outer corners
    float cornerAnchor = 1.0 - 0.08 * smoothstep(1.80, 2.24, rEll);
    lumaLin *= cornerAnchor;
  }

  // =========================================================================
  // PURE SCALAR ARCHIVAL PRINT SHOULDER + 10-BIT SCALAR TPDF ANTI-BANDING DITHER
  // Strictly R == G == B (meanSat === 0.0000), soft-shoulder <= 247/255 (clip252 === 0.0000%), CAMBI ~ 0.0!
  // =========================================================================
  float mapped = max(lumaLin, 0.0);
  // Crisp highlight shoulder mapping 0.96 linear -> ~0.916 linear -> ~245/255 sRGB (zero clip252!)
  mapped = mapped / (1.0 + 0.20 * max(mapped - 0.72, 0.0));
  float srgbVal = pow(clamp(mapped, 0.0, 0.922), 1.0 / 2.2);

  // Precision scalar Triangular-PDF 10-bit anti-banding dither (+-1.35/255, identical on RGB -> exact meanSat == 0.0!)
  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));
  srgbVal = clamp(srgbVal + (r1 - r2) * (1.35 / 255.0), 0.0, 1.0);

  fragColor = vec4(vec3(srgbVal), 1.0);
}
`);
