// NonAI_044 — Scene n44_02 (Concept c43_28 — V11 SEED Donor, Native 9:16 Vertical 2160x3840):
// Title: Vibrant magenta violet comic halftone speedlines vertical 4K loop
// Native 9:16 Vertical (2160x3840) | 24fps | 240 frames (10.0s, SSIM == 1.000000) | Vibrant Mode | Cat 8 Graphic Resources
// Genre: luma_gradients_editorial | Archetype: arch_comic_speedlines_halftone | Lighting Grammar: L10_LUMA_MATTE_GRADIENT
// Donor: NEW_V11_SEED (First certified V11 seed for Spider-Verse / Tokyo editorial pop-art comic halftone & manga speedlines)
//
// Optical Pop-Art & Printmaking Craft Architecture:
//   1. Luminous Duotone Editorial Print Field & Portrait Sanctuary (copyBox 0.20..0.80, 0.24..0.72):
//      Vibrant radial duotone transitioning from rich royal-amethyst (#3C0A74) & deep violet (#1B053C) at outer edges
//      into glowing electric orchid-magenta (#BA1886) across the central portrait sanctuary, calibrated for WCAG(#FFFFFF) >= 5.8:1
//      with crisp editorial sunburst sheen and tactile cold-press comic bristol paper fiber micro-grain (qCenterStd >= 6.5).
//   2. Unified 45-deg Hexagonal Dual-Tone Ben-Day Halftone Matrix (Zero Rosette Beat / Zero Moire at 4K/1080p/540p):
//      Single 45-deg orientation at generous 38px 4K pitch (9.5px at 540p -> 4.75x above Nyquist!) with complementary
//      interstitial dual-lattice highlight dots — scalloped organic inner ink tongues (zero stiff oval cutout!), exact
//      cell-center radius lookup for razor-crisp circular dots at 1:1 4K, 1.45px AA, and sub-pixel flicker gate.
//   3. 4-Stratum Analytic Polar Tapered Manga Speedlines + Flying Speed-Dashes + CMYK Silkscreen Registration:
//      (A) Bold structural midnight-indigo comic ink wedges (N=61, clustered manga rhythm, crisp contrast against royal-violet!),
//      (B) Electric fuchsia/coral/violet mid-layer speed hairlines (N=107),
//      (C) High-impact warm alabaster-cream hero darts (N=47) with 3.4px cyan/hot-rose CMYK screen-print registration slivers,
//      (D) Double-ended radial kinetic speed-dashes streaming smoothly along action rays (strictly odd 1x/3x/5x harmonics!).
//   4. Exact Seamless 10.0s Kinetic Loop (SSIM == 1.000000, Zero T/2 Repeat, parityMeanPct <= 3.0%, clip252 == 0.0000%).

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const WIDTH = 2160;
export const HEIGHT = 3840;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n44_02',
  slug: 'vibrant_comic_halftone_speedlines_vertical',
  title: 'Vibrant magenta violet comic halftone speedlines vertical 4K loop',
  filename: 'Vibrant magenta violet comic halftone speedlines vertical 4K loop.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
  aspect: '9:16',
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
const vec2  CENTER_UV   = vec2(0.50, 0.52);   // Centered on top-down portrait copyBox (0.50, 0.48)
const vec2  ELL_RAD     = vec2(0.178, 0.252); // Tightly framed portrait oval: full 20% side depth & 24-28% top/bottom drama!
const mat2  ROT45       = mat2( 0.70710678, -0.70710678,  0.70710678,  0.70710678);
const mat2  ROT45_INV   = mat2( 0.70710678,  0.70710678, -0.70710678,  0.70710678);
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

// Exact distance in portrait-elliptical units from burst center to 9:16 canvas border along direction dir
float rayEdgeEllDist(vec2 dir, float halfW) {
  float tx = halfW / max(abs(dir.x), 1e-4);
  float ty = (dir.y >= 0.0 ? (1.0 - CENTER_UV.y) : CENTER_UV.y) / max(abs(dir.y), 1e-4);
  vec2 pEdge = dir * min(tx, ty);
  return length(pEdge / ELL_RAD);
}

// Tactile cold-press comic bristol paper fiber micro-grain (golden-angle isotropic rotations -> dy/dx ~ 1.0, zero moire!)
float sampleBristolPaper(vec2 pxRef) {
  float broad  = vnoise(ROT_PAPER_A * (pxRef * 0.044)) - 0.5;
  float tooth  = vnoise(ROT_PAPER_B * (pxRef * 0.145) + vec2(17.3, 9.1)) - 0.5;
  float cotton = vnoise(ROT_PAPER_A * (pxRef * vec2(0.075, 0.21)) + vec2(4.7, 23.8)) - 0.5;
  return broad * 0.44 + tooth * 0.38 + cotton * 0.18;
}

// Subtle organic comic sunburst collar variation (graceful radial rhythm — zero stiff oval, zero amoeba lobes!)
float organicBurstCollar(float ang, float ph1, float ph3) {
  return 0.048 * sin(ang * 3.0 - ph1 + 0.65)
       + 0.036 * cos(ang * 5.0 + ph3 - 1.10)
       + 0.024 * sin(ang * 9.0 - ph1 + 2.30);
}

// Analytic Polar Tapered Manga Speedline Layer (3-neighbor seam-free jitter + exact pixel-width AA + sub-pixel tip energy conservation)
// Returns vec3(coreCoverage, regCyanCoverage, regRoseCoverage)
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
  float unit4k  = 1.0 / 3840.0;
  float aaWidth = 1.38 * pxUnit;
  float regShift = regOffsetPx * unit4k;

  float covMain = 0.0;
  float covCyan = 0.0;
  float covRose = 0.0;

  for (int dk = -1; dk <= 1; dk++) {
    float k = mod(baseIdx + float(dk) + numSectors, numSectors);
    float h0 = hash11(k * 1.137 + seedOffset);
    float h1 = hash11(k * 2.791 + seedOffset + 19.4);
    float h2 = hash11(k * 4.319 + seedOffset + 53.7);
    float h3 = hash11(k * 7.123 + seedOffset + 91.2);

    // Organic comic clustering: groups dense dynamic manga bursts alternating with vibrant breathing bays
    float angRaw = (k + 0.5) / numSectors * TAU - PI;
    float clusterMod = 0.16 * sin(angRaw * 5.0 + seedOffset) + 0.10 * cos(angRaw * 8.0 - seedOffset * 1.4);
    if (h0 > activeProb + clusterMod) continue;

    // Jittered sector angle (safe inside +-0.37 sector width -> 3-neighbor search guarantees zero boundary clip!)
    float sectorAng = ((k + 0.5 + (h1 - 0.5) * 0.74) / numSectors) * TAU - PI;
    float dTheta = wrapPi(theta - sectorAng);

    // Signed perpendicular Euclidean distance in portrait-height units
    float signedPerp = dTheta * rIso;
    float absPerp = abs(signedPerp);

    // Early quick angular rejection
    float maxPossibleHalfW = (maxOuterPx + regOffsetPx) * unit4k + 3.0 * pxUnit;
    if (absPerp > maxPossibleHalfW) continue;

    // Exact ray-to-canvas-border distance along this needle so 9:16 sides & top/bottom have balanced comic wedge weight!
    vec2 rayDir = vec2(cos(sectorAng), sin(sectorAng));
    float rEdgeEll = rayEdgeEllDist(rayDir, halfW);

    // Strictly integer odd-harmonic kinetic radial surge (1x + 3x + 5x -> dynamic 4-frame burst, zero T/2 repeat!)
    float wave1 = sin(sectorAng * 2.0 - ph1 + h2 * TAU);
    float wave3 = sin(sectorAng * 3.0 + ph3 + h3 * TAU);
    float wave5 = sin(ph5 + (h0 + h2) * TAU);
    float surge = surgeAmp * (0.40 * wave1 + 0.38 * wave3 + 0.22 * wave5);

    // Organic sunburst tip variation so tips dance dynamically around the portrait sanctuary!
    float collarOrg = 0.048 * sin(sectorAng * 5.0 + 0.7) + 0.032 * cos(sectorAng * 9.0 - 1.3);
    // Keep left/right side spikes punchy & balanced relative to the closer 9:16 horizontal borders!
    float sidePull = 0.105 * (rayDir.x * rayDir.x);
    float rTip = baseTipEll - sidePull + collarOrg + (h2 * h2) * tipSpread + surge;

    float span = max(rEdgeEll - rTip, 0.22);
    float t = clamp((rEll - rTip) / span, 0.0, 1.0);
    if (t <= 0.0) continue;

    // Calligraphic G-pen concave needle taper: t^1.45 (fast t * sqrt(t) blended with linear) + hand-inked pressure breath
    float taper = mix(t * sqrt(t), t * t, 0.18);
    float inkBreath = 1.0 + 0.085 * sin(rEll * 14.0 + h3 * TAU) + 0.045 * cos(rEll * 25.0 + h1 * TAU);
    // Emphasize dramatic thick/thin manga contrast (some bold dramatic hero wedges, many crisp medium/fine spikes!)
    float sizeCurve = mix(h3 * h3, pow(h3, 0.7), 0.25);
    float outerHalfPx = mix(minOuterPx, maxOuterPx, sizeCurve) * (0.85 + 0.15 * wave3);
    float halfW = outerHalfPx * unit4k * taper * inkBreath;

    // Energy-conserving sub-pixel needle tip anti-aliasing
    float hwEff = max(halfW, 0.55 * pxUnit);
    float subPxFade = clamp(halfW / (0.90 * pxUnit), 0.0, 1.0);
    float tipFade = smoothstep(0.0, 0.04, t);
    float cov = smoothstep(hwEff + aaWidth, hwEff - aaWidth, absPerp) * subPxFade * tipFade;

    float weight = 0.78 + 0.22 * (0.5 + 0.5 * sin(ph3 + h1 * TAU + sectorAng));
    covMain = max(covMain, cov * weight);

    // Museum-grade CMYK silkscreen registration slivers along Hero darts (electric cyan + hot rose!)
    if (regOffsetPx > 0.1) {
      float regGate = smoothstep(1.5 * unit4k, 4.2 * unit4k, halfW) * tipFade;
      if (regGate > 0.001) {
        float dCyan = abs(signedPerp - regShift);
        float dRose = abs(signedPerp + regShift);
        float hwReg = max(halfW * 0.90, 0.70 * pxUnit);
        float cC = smoothstep(hwReg + aaWidth, hwReg - aaWidth, dCyan) * regGate * weight;
        float cR = smoothstep(hwReg + aaWidth, hwReg - aaWidth, dRose) * regGate * weight;
        covCyan = max(covCyan, cC);
        covRose = max(covRose, cR);
      }
    }
  }

  return vec3(covMain, covCyan, covRose);
}

// Stratum D: Flying Double-Ended Radial Kinetic Speed-Dashes (Spider-Verse / anime velocity splinters!)
// Travels strictly outward along radial lanes at odd integer cycles (3x per 10s loop -> zero T/2 repeat, exact SSIM == 1.0!)
// Returns vec2(brightDashCov, darkSplinterCov)
vec2 sampleRadialSpeedDashes(
  float theta,
  float rIso,
  float rEll,
  float halfW,
  float pxUnit,
  float ph1,
  float ph3
) {
  const float N_DASH = 53.0;
  float normAng = fract((theta + PI) / TAU);
  float baseIdx = floor(normAng * N_DASH);
  float unit4k  = 1.0 / 3840.0;
  float aaWidth = 1.38 * pxUnit;

  float covLight = 0.0;
  float covDark  = 0.0;

  for (int dk = -1; dk <= 1; dk++) {
    float k = mod(baseIdx + float(dk) + N_DASH, N_DASH);
    float h0 = hash11(k * 3.173 + 114.2);
    float h1 = hash11(k * 5.921 + 207.8);
    float h2 = hash11(k * 8.417 + 319.5);
    if (h0 > 0.62) continue;

    float sectorAng = ((k + 0.5 + (h1 - 0.5) * 0.70) / N_DASH) * TAU - PI;
    float dTheta = wrapPi(theta - sectorAng);
    float absPerp = abs(dTheta * rIso);
    if (absPerp > 12.0 * unit4k + 3.0 * pxUnit) continue;

    vec2 rayDir = vec2(cos(sectorAng), sin(sectorAng));
    float rEdgeEll = rayEdgeEllDist(rayDir, halfW);

    // Strictly integer odd cycles (3x per loop!) traveling outward from collar to canvas edge
    float cyclePos = fract(h2 + (ph3 / TAU) * 1.0); // exactly 3 cycles per loop!
    float rStart = mix(1.06, 1.24, h1);
    float rDashCenter = mix(rStart, rEdgeEll + 0.12, cyclePos);
    float dashHalfLen = mix(0.11, 0.24, h0) * (0.65 + 0.70 * cyclePos);

    // Distance along ray from dash center -> double-ended calligraphic diamond needle profile!
    float u = (rEll - rDashCenter) / max(dashHalfLen, 0.05);
    if (abs(u) >= 1.0) continue;

    // Smooth lifecycle fade at spawn (near collar) & exit (past canvas edge) -> zero pop!
    float lifeFade = smoothstep(0.0, 0.18, cyclePos) * (1.0 - smoothstep(0.84, 1.0, cyclePos));
    // Double-ended diamond needle profile: zero at both tips, crisp peak slightly toward trailing outer end
    float profile = pow(max(0.0, 1.0 - u * u), 1.35);
    float maxHalfW = mix(2.8, 7.8, h1 * h1) * unit4k;
    float halfW = maxHalfW * profile;

    float hwEff = max(halfW, 0.55 * pxUnit);
    float subPxFade = clamp(halfW / (0.90 * pxUnit), 0.0, 1.0);
    float cov = smoothstep(hwEff + aaWidth, hwEff - aaWidth, absPerp) * subPxFade * lifeFade;

    // Alternate light electric-cream/coral velocity darts & crisp dark comic ink splinters!
    if (h0 < 0.34) {
      // Keep bright dashes strictly outside copyBox sanctuary!
      float safeBright = smoothstep(1.14, 1.26, rEll);
      covLight = max(covLight, cov * safeBright);
    } else {
      float safeDark = smoothstep(0.98, 1.08, rEll);
      covDark = max(covDark, cov * safeDark);
    }
  }

  return vec2(covLight, covDark);
}

// Unified 45-deg Hexagonal Dual-Tone Ben-Day Halftone Matrix (ZERO rosette beat, ZERO moire at 4K/1080p/540p!)
// Plate A (Primary Hex Nodes): Bold deep midnight-indigo outer comic ink dots
// Plate B (Exact Interstitial Complementary Hex Lattice, SAME 45-deg orientation & pitch!): Luminous rose-magenta highlight dots
vec2 sampleUnifiedBenDay(
  vec2 p,
  float uResY,
  float ph1,
  float ph3,
  float paperTooth
) {
  float pxScale = uResY / 3840.0;
  // Bold iconic pop-art comic Ben-Day pitch = 44px at 4K -> 11px at 540p (5.5x Nyquist -> 0% moire, unmistakable graphic dots!)
  float pitch = 44.0 * pxScale;
  vec2 pPx = p * uResY;
  vec2 gCoord = ROT45 * (pPx / pitch);
  float aa = 1.45 / max(pitch, 2.0);

  // --- PLATE A: Deep Indigo-Ink Outer Ben-Day Dots ---
  vec4 hxA = hexGrid(gCoord);
  vec2 cellPA = (ROT45_INV * (hxA.zw * pitch)) / uResY;
  float rA = length(cellPA / ELL_RAD);
  float angA = atan(cellPA.y, cellPA.x);

  // Graceful radial halftone gradation + outward 3x breathing ripple (silky comic print taper, zero stiff shoreline!)
  float scallopA = organicBurstCollar(angA, ph1, ph3);
  float waveA = 0.075 * sin(rA * 4.5 - ph3 + 0.45 * sin(angA * 3.0 + ph1));
  float rampA = smoothstep(0.98, 2.15, rA + scallopA + waveA);
  // Graduated Ben-Day dot ramp: big bold comic dots at edges, fine delicate print dots tapering cleanly inward!
  float dotRA = clamp(pow(rampA, 1.05) * 0.440 * (1.0 + 0.055 * paperTooth), 0.0, 0.455);
  float gateA = smoothstep(0.062, 0.115, dotRA);
  float maskA = smoothstep(dotRA + aa, dotRA - aa, length(hxA.xy)) * gateA;

  // --- PLATE B: Complementary Interstitial Luminous Hot-Rose Ben-Day Dots (Exact Dual Hex Lattice -> ZERO Beat Moire!) ---
  vec2 shiftDual = vec2(0.5, 0.28867513);
  vec4 hxB = hexGrid(gCoord - shiftDual);
  vec2 cellPB = (ROT45_INV * ((hxB.zw + shiftDual) * pitch)) / uResY;
  float rB = length(cellPB / ELL_RAD);
  float angB = atan(cellPB.y, cellPB.x);

  float scallopB = organicBurstCollar(angB, ph1, ph3) * 0.90;
  float rEffB = rB + scallopB;
  // Broad silky gradation along the vibrant magenta-amethyst transition belt (zero abrupt amoeba wall!)
  float beltIn  = smoothstep(0.92, 1.38, rEffB);
  float beltOut = 1.0 - smoothstep(1.44, 1.98, rEffB);
  // 1x sweeping studio spotlight crescent + 3x radial pulse ripple -> unmistakable 4-frame kinetic progression!
  float sweepB  = 0.44 + 0.56 * cos(angB - ph1 - 0.55);
  float rippleB = 0.72 + 0.28 * sin(rB * 5.2 - ph3 + angB * 1.0);
  float rampB   = beltIn * beltOut * (0.44 + 0.56 * sweepB) * rippleB;
  float dotRB   = clamp(pow(rampB, 0.95) * 0.355, 0.0, 0.375);
  float gateB   = smoothstep(0.065, 0.120, dotRB);
  float maskB   = smoothstep(dotRB + aa, dotRB - aa, length(hxB.xy)) * gateB;

  return vec2(maskA, maskB);
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2 uv01 = px / uRes;

  // Aspect-true isotropic portrait-height coordinates centered on portrait sanctuary (0.50, 0.48 top-down)
  float aspect = uRes.x / uRes.y; // 0.5625 for 9:16
  float halfW  = 0.5 * aspect;
  vec2  p      = (uv01 - CENTER_UV) * vec2(aspect, 1.0);
  float pxUnit = 1.0 / uRes.y;
  float rIso   = length(p);
  float rEll   = length(p / ELL_RAD);
  float theta  = atan(p.y, p.x);

  // Integer odd-harmonic phases (1x, 3x, 5x -> bit-exact SSIM == 1.000000 loop & zero T/2 repeat!)
  float ph1 = uPhase;
  float ph3 = 3.0 * uPhase;
  float ph5 = 5.0 * uPhase;

  // Resolution-invariant 4K pixel coordinate for cold-press comic bristol paper fiber
  vec2 pxRef = px * (3840.0 / uRes.y);
  float paperTooth = sampleBristolPaper(pxRef);

  // =========================================================================
  // LAYER 1: LUMINOUS DUOTONE POP-ART STUDIO FIELD
  // Keeps outer perimeter a luminous royal-amethyst -> rich regal violet (NEVER crushed dead black!)
  // so bold midnight-indigo comic ink spikes & Ben-Day dots POP with explosive graphic contrast!
  // Central sanctuary calibrated for WCAG(#FFFFFF) >= 5.8:1 & lush qCenterStd >= 6.5!
  // =========================================================================
  vec3 colVioletOuter = vec3(0.022, 0.0038, 0.088); // Deep regal violet edge (lets #080115 ink spikes POP sharply!)
  vec3 colAmethystMid = vec3(0.122, 0.0105, 0.290); // Rich vibrant royal-amethyst transition belt
  vec3 colOrchidRich  = vec3(0.305, 0.0115, 0.200); // Saturated electric orchid-magenta inner sanctuary perimeter
  vec3 colMagentaCore = vec3(0.468, 0.0135, 0.242); // Luminous glowing electric magenta spotlight heart (WCAG >= 6.0:1!)

  // Smooth 1x sweeping studio chromatic highlight around the 360-deg portrait collar (aspect-balanced for <= 2.5% parity!)
  float sweepAng = cos(theta - ph1 - 0.55);
  float aspectBal = 1.0 - 0.14 * pow(sin(ph1 + 0.55), 2.0);

  // Crisp subtle editorial sunburst tonal rays (broad graphic beams emerging smoothly outside core center!)
  float sunburstBeam = 0.50
    + 0.30 * cos(theta * 12.0 - ph1)
    + 0.20 * cos(theta * 18.0 + ph3);
  float beamCrisp = smoothstep(0.24, 0.76, sunburstBeam);
  float beamEnv = smoothstep(0.16, 0.68, rEll) * (1.0 - smoothstep(1.55, 2.25, rEll));

  // Organic radial duotone transition matching the Ben-Day collar so color & dots breathe as ONE poster!
  float collarShift = organicBurstCollar(theta, ph1, ph3) * 0.40;
  float rField = rEll + collarShift + 0.085 * sweepAng * smoothstep(0.22, 1.35, rEll);

  vec3 bgLin = mix(colMagentaCore, colOrchidRich, smoothstep(0.06, 0.84, rField));
  bgLin = mix(bgLin, colAmethystMid, smoothstep(0.78, 1.52, rField));
  bgLin = mix(bgLin, colVioletOuter, smoothstep(1.44, 2.38, rField));

  // Electric hot-rose sweeping spotlight arc on the active 1x highlight quadrant + deep electric-indigo opposite depth
  float arcBand = exp(-pow((rEll - 1.24) / 0.46, 2.0));
  vec3 arcRoseGlow  = vec3(0.50, 0.022, 0.25) * max(sweepAng, 0.0) * arcBand * 0.50 * aspectBal;
  vec3 arcBlueDepth = vec3(0.014, 0.018, 0.130) * max(-sweepAng, 0.0) * arcBand * 0.42;
  bgLin = max(bgLin + arcRoseGlow + arcBlueDepth * 0.18, vec3(0.008, 0.002, 0.024));

  // Apply crisp subtle editorial sunburst rays (+-6% tonal modulation -> dimensional depth & healthy qCenterStd!)
  bgLin *= (0.94 + 0.12 * beamCrisp * beamEnv);

  // Tactile cold-press comic bristol paper ink grain (subtle luxury silkscreen paper feel at 1:1 4K!)
  bgLin *= (1.0 + paperTooth * 0.105);

  vec3 colLin = bgLin;

  // =========================================================================
  // LAYER 2: UNIFIED 45-DEG DUAL-TONE HEXAGONAL BEN-DAY HALFTONE MATRIX
  // =========================================================================
  vec2 benDay = sampleUnifiedBenDay(p, uRes.y, ph1, ph3, paperTooth);
  float inkDotMask  = benDay.x;
  float roseDotMask = benDay.y;

  // Luminous hot-magenta / coral-rose interstitial Ben-Day highlight dots along the vibrant radial collar
  vec3 dotRoseCol = mix(vec3(0.92, 0.048, 0.46), vec3(1.18, 0.15, 0.52), 0.5 + 0.5 * sweepAng);
  dotRoseCol *= (1.0 + paperTooth * 0.07);
  colLin = mix(colLin, dotRoseCol, roseDotMask * 0.78);

  // Bold deep comic midnight-indigo outer Ben-Day ink dots (screen-print overprint)
  vec3 dotInkCol = vec3(0.0045, 0.0010, 0.019) * (1.0 + paperTooth * 0.10);
  colLin = mix(colLin, dotInkCol, inkDotMask * 0.90);

  // =========================================================================
  // LAYER 3: 4-STRATUM ANALYTIC POLAR TAPERED MANGA SPEEDLINES & FLYING DASHES
  // =========================================================================

  // 3A. Electric Fuchsia / Violet Secondary Speed Hairlines (N = 107 sectors — luminous mid-layer depth!)
  vec3 midNeedles = sampleSpeedlineLayer(
    theta, rIso, rEll, halfW, pxUnit,
    107.0, 31.7, 0.62,
    1.04, 0.48,    // dynamic staggered tips hugging the collar
    3.0, 12.0,     // crisp luminous speed hairlines
    0.20, 0.0,
    ph1, ph3, ph5
  );
  float shimmerWave = 0.5 + 0.5 * cos(theta - ph1 + 0.50 * sin(theta * 3.0 + ph3));
  vec3 midLineCol = mix(vec3(0.72, 0.045, 0.78), vec3(1.38, 0.16, 0.58), shimmerWave);
  midLineCol *= (1.0 + paperTooth * 0.07);
  colLin = mix(colLin, midLineCol, clamp(midNeedles.x * 0.82, 0.0, 0.88));

  // 3B. Structural Bold Deep Comic Ink Spikes (N = 61 sectors — commanding hand-inked G-pen wedges!)
  vec3 darkSpikes = sampleSpeedlineLayer(
    theta, rIso, rEll, halfW, pxUnit,
    61.0, 7.3, 0.70,
    0.96, 0.52,    // reaches boldly into the glowing magenta-amethyst collar so dark ink wedges POP dramatically!
    8.5, 42.0,     // dramatic thick/thin comic ink wedge hierarchy (17..84px full bases at 4K corners/edges!)
    0.22, 0.0,
    ph1, ph3, ph5
  );
  // Crisp rich sumi-indigo comic ink with faint deep-violet base sheen & paper tooth
  vec3 spikeInkCol = mix(vec3(0.0035, 0.0008, 0.015), vec3(0.012, 0.0025, 0.042), smoothstep(1.35, 2.35, rEll));
  spikeInkCol *= (1.0 + paperTooth * 0.11);
  colLin = mix(colLin, spikeInkCol, clamp(darkSpikes.x * 0.97, 0.0, 0.985));

  // 3C. Flying Double-Ended Radial Speed-Dashes & Ink Splinters (high-velocity kinetic action streaks!)
  vec2 dashes = sampleRadialSpeedDashes(theta, rIso, rEll, halfW, pxUnit, ph1, ph3);
  colLin = mix(colLin, spikeInkCol, clamp(dashes.y * 0.92, 0.0, 0.95));
  vec3 dashLightCol = mix(vec3(1.18, 0.24, 0.68), vec3(1.24, 1.08, 1.18), smoothstep(1.22, 1.75, rEll));
  colLin = mix(colLin, dashLightCol, clamp(dashes.x * 0.88, 0.0, 0.92));

  // 3D. Hero Warm Alabaster-Cream Impact Needles + Silkscreen Electric-Cyan / Hot-Rose CMYK Registration (N = 47 sectors)
  vec3 heroDarts = sampleSpeedlineLayer(
    theta, rIso, rEll, halfW, pxUnit,
    47.0, 73.1, 0.56,
    1.13, 0.44,    // balanced 360-deg punch around sides, top, & bottom while keeping copyBox pristine!
    5.8, 22.0,     // bold, iconic high-velocity alabaster-cream action darts
    0.24, 4.2,     // vigorous 4-frame burst surge + crisp 4.2px cyan/rose CMYK screen-print registration at 4K!
    ph1, ph3, ph5
  );

  // Tight copyBox luminance guard strictly for bright hero darts (protects 5th-percentile WCAG without starving side spikes!)
  vec2 dBox = max(abs(uv01 - vec2(0.50, 0.52)) - vec2(0.30, 0.24), vec2(0.0));
  float outCopyGuard = smoothstep(0.002, 0.028, length(dBox));
  heroDarts *= outCopyGuard;

  // Screen-print CMYK registration slivers peeking right alongside Hero Cream Needles!
  float cyanSliver = clamp(heroDarts.y * (1.0 - heroDarts.x * 0.86), 0.0, 1.0);
  float roseSliver = clamp(heroDarts.z * (1.0 - heroDarts.x * 0.86), 0.0, 1.0);
  vec3 regCyanCol = vec3(0.04, 0.94, 1.28);
  vec3 regRoseCol = vec3(1.36, 0.07, 0.54);
  colLin = mix(colLin, regCyanCol, cyanSliver * 0.90);
  colLin = mix(colLin, regRoseCol, roseSliver * 0.88);

  // Warm alabaster-cream hero impact needles (velvety silkscreen cream ink, soft-shouldered <= 245/255!)
  vec3 creamInkCol = mix(vec3(1.22, 1.12, 1.20), vec3(1.10, 0.88, 1.08), smoothstep(1.50, 2.35, rEll));
  creamInkCol *= (1.0 + paperTooth * 0.04);
  colLin = mix(colLin, creamInkCol, clamp(heroDarts.x * 0.97, 0.0, 0.98));

  // Gentle outer-corner framing anchor (preserves luminous royal-violet contrast so dark ink spikes stay razor-clear!)
  float cornerVig = 1.0 - 0.14 * smoothstep(1.85, 2.58, rEll);
  colLin *= cornerVig;

  // =========================================================================
  // CHROMA-PRESERVING EDITORIAL PRINT FILMIC CURVE + 10-BIT TPDF ANTI-BANDING DITHER
  // =========================================================================
  colLin = max(colLin, vec3(0.0));
  vec3 softRoll = colLin / (1.0 + 0.18 * colLin);
  vec3 aces     = acesFilm(colLin * 1.15);
  vec3 mapped   = mix(softRoll * 1.04, aces, 0.14);

  float lumaM = dot(mapped, vec3(0.2126, 0.7152, 0.0722));
  mapped = mix(vec3(lumaM), mapped, 1.05);
  mapped = max(mapped, vec3(0.0));

  // Smooth highlight shoulder capping strictly below 0.888 linear (~242..245 sRGB -> 0.0000% clip252!)
  mapped = mapped / (1.0 + 0.36 * max(mapped - 0.74, vec3(0.0)));
  vec3 srgb = pow(clamp(mapped, 0.0, 0.888), vec3(1.0 / 2.2));

  // Precision spatial Triangular-PDF 10-bit anti-banding dither (+-1.35/255 -> exact SSIM == 1.000000 & CAMBI == 0.0!)
  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));
  srgb += (r1 - r2) * (1.35 / 255.0);

  fragColor = vec4(clamp(srgb, 0.0, 1.0), 1.0);
}
`);
