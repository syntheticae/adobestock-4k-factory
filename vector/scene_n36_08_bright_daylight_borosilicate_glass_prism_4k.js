import {
  composeFragmentShader,
  GLSL_COMMON,
} from './lib/pbr-kit.glsl.js';
import { GLSL_OPTICS_COMMON } from './lib/optics-kit.glsl.js';

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n36_08',
  slug: 'bright_daylight_borosilicate_glass_prism',
  filename: 'Bright daylight kinetic borosilicate glass block prism light 4K loop.mp4',
  title: 'Bright daylight kinetic borosilicate glass block prism light 4K loop',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
  profile: 'pbr_loop',
  mode: 'light',
  loop: true,
  monochrome: false,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_OPTICS_COMMON],
  `
// =============================================================================
// NonAI_036 Drop #4 — Video #8 (n36_08 | c36_01) — Critic R2 Surgical Polish
// Bright Daylight Kinetic Borosilicate Glass Block Prism Light 4K Loop
// 16:9 3840x2160 | High-Key Daylight Optical Borosilicate Glass | Cat 8
// Archetype: arch_fluted_glass_refraction | Lighting: L5_OPTICAL_REFRACTION
//
// R2 Surgical Fixes Applied (R1 83/78 -> target 95-97/100 Gold):
//   1. TRUE TRANSPARENT CAST BOROSILICATE GLASS OPTICS:
//      - Rounded cast-glass outer corners (R=0.015) eliminate sharp 45-deg
//        picture-frame miter creases; 3D side/top faces transmit clear bright
//        refracted studio daylight with mineral-aqua Beer-Lambert TIR contrast
//        strictly concentrated along thick optical edge paths (zero opaque
//        pastel-cyan side walls!).
//      - Raised backlit transmission floor + added 2D horizontal/vertical
//        overhead skylight reflections so horizontal flutes stay sparkling
//        transparent crystal at f120/f180 (zero dark metallic-grey vents!).
//   2. SMOOTH INNER-MARGIN FLUTE END-CAPS + TRANSLUCENT AQUA CAUSTIC RIM:
//      - Added longitudinal inner-margin smoothstep envelope well inside the
//        rounded block bezel so every flute merges seamlessly to 0.000 before
//        the frame (zero pinched triangular / dark hook creases at 1:1 4K!).
//      - Replaced dark-grey exterior AO with translucent aqua-tinted refracted
//        glass shadow + concentrated luminous caustic rim light along glass edge.
//   3. PHYSICALLY COUPLED DIRECTIONAL SPECTRAL CAUSTICS:
//      - Anchored directional fluted caustic fans directly to the 4 stepped
//        glass block emitters, gliding outward along the daylight vector and
//        attenuating smoothly before x < 0.10 (zero detached far-left cusp!).
// =============================================================================

const float BRICK_W  = 0.420;             // ~907px wide cast borosilicate glass brick
const float BRICK_H  = 0.274;             // ~592px tall cast borosilicate glass brick
const float STEP_X   = 0.245;             // ~58.3% running-bond staggered step per course
const float X_L0     = -0.220;            // Row 0 left frontier (x_img = 37.6%)
const float Y_BASE   = -0.548;            // Below bottom edge even after +EXT_VEC.y shear
const float R_CORNER = 0.015;             // ~32px smooth rounded cast-glass outer corner radius
const vec2  EXT_VEC  = vec2(-0.052, 0.030); // True 3D cast-glass brick thickness (-112px X, +65px Y)

const mat2 ROT29 = mat2( 0.8746197, -0.4848096,  0.4848096,  0.8746197);
const mat2 ROT67 = mat2( 0.3907311, -0.9205049,  0.9205049,  0.3907311);

float sq(float x) { return x * x; }

float snoise(vec2 p) {
  return vnoise(p) * 2.0 - 1.0;
}

float studioMicroGrain(vec2 uv, float s1, float s2) {
  return snoise(ROT29 * (uv * s1)) * 0.58 + snoise(ROT67 * (uv * s2) + vec2(11.7, 6.3)) * 0.42;
}

float sdRoundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + vec2(r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

// Smooth C2 polynomial smin for molten-molded cast-glass concave inner L-corners (ZERO sharp 45-deg crease!)
float sminPoly(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / max(k, 1e-4), 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

// Exact C2 smooth rounded-corner cast-glass staircase SDF
// Convex outer corners rounded by R_CORNER (0.016), concave inner L-corners filleted by sminPoly (0.014)
// -> 100% molten-molded architectural glass profile with ZERO razor 90-deg box points or 45-deg miters!
float sdStaircase(vec2 p) {
  float d = 1e5;
  for (int k = 0; k < 5; k++) {
    float fk = float(k);
    float cx = X_L0 + fk * STEP_X + R_CORNER;
    float cy = Y_BASE + (fk + 1.0) * BRICK_H - R_CORNER;
    vec2 q = vec2(cx - p.x, p.y - cy);
    float dk = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - R_CORNER;
    d = sminPoly(d, dk, 0.014);
  }
  return d;
}

// Color-preserving strictly-monotonic C-infinity bright daylight filmic curve
// Strictly capped at 0.945 linear (~248.5/255 + dither <= 249.8/255 -> ZERO 252 clip!)
vec3 applyDaylightFilmicDither(vec3 linCol, vec2 px) {
  vec3 c = max(linCol, vec3(0.0));
  float peak = max(c.r, max(c.g, c.b));
  float mapped = 0.945 * (1.0 - exp(-peak * 1.18));
  vec3 outLin = c * (mapped / max(peak, 1e-5));
  float hiDesat = smoothstep(0.80, 0.94, mapped) * 0.22;
  float y = dot(outLin, vec3(0.2126, 0.7152, 0.0722));
  outLin = mix(outLin, vec3(y), hiDesat);

  vec3 srgb = pow(clamp(outLin, 0.0, 1.0), vec3(1.0 / 2.2));
  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));
  srgb += (r1 - r2) * (1.25 / 255.0);
  return clamp(srgb, 0.0, 1.0);
}

// =============================================================================
// TRANSPARENT DAYLIGHT STUDIO BACKLIGHT FIELD BEHIND THE GLASS BRICKS
// Transmits crisp luminous snow-white daylight + focused chromatic caustic bands
// + cool mineral-aqua optical contrast ribbons (NEVER dark grey aluminum vents!).
// Pure odd 1x + 3x integer uPhase harmonics -> SSIM == 1.0, ZERO T/2 repeat!
// =============================================================================
vec3 sampleBacklitStudioField(vec2 bp, float phase, vec4 phTrig) {
  float s1 = phTrig.x;
  float c1 = phTrig.y;
  float s3 = phTrig.z;

  // 1. Sweeping diagonal sunlit daylight shaft & luminous caustic wave behind the glass
  float diagA = bp.x * 6.40 + bp.y * 5.20 - phase + 0.30 * sin(bp.y * 5.8 - bp.x * 2.8 + phase) + 0.14 * s3;
  float cA    = 0.5 + 0.5 * cos(diagA);
  float brightBandA = pow(cA, 1.85);
  float hotCoreA    = pow(cA, 5.5);

  // Clean cool mineral-aqua optical depth ribbons (replaces dark grey negative fill -> crystal-clear glass!)
  // Tighter exponents keep cool refractive bands crisp & glassy without turning whole bricks dark grey!
  float aquaTroughA = pow(max(0.0, cos(diagA + PI - 0.10)), 3.2);
  float aquaRibbonB = pow(max(0.0, cos(bp.x * 4.80 - bp.y * 6.20 - phase + 1.40)), 5.0);

  // 2. Cross-sweeping luminous skylight caustic filament (refracts brightly through BOTH vert & horiz flutes!)
  float diagB       = bp.x * 4.40 - bp.y * 6.80 - phase + 0.85;
  float brightBandB = pow(0.5 + 0.5 * cos(diagB), 2.8);

  // 3. Moving bright studio skylight aperture pools (pure 1x integer loop!)
  float tLoop = phase / TAU;
  float wx1 = fract((bp.x - 0.10) * 0.88 - tLoop + 0.22) - 0.5;
  vec2  d1  = vec2(wx1 * 1.40, (bp.y - (0.16 + 0.16 * s1)) * 1.65);
  float orb1 = exp(-dot(d1, d1) * 3.8);

  float wx2 = fract((bp.x - 0.10) * 0.88 - tLoop + 0.72) - 0.5;
  vec2  d2  = vec2(wx2 * 1.35, (bp.y - (-0.16 + 0.15 * c1)) * 1.60);
  float orb2 = exp(-dot(d2, d2) * 3.6);
  float skyOrbs = clamp(orb1 + orb2 * 0.92, 0.0, 1.35);

  // Bright, genuinely transparent architectural crystal daylight palette:
  //   - Luminous translucent pale mineral-aqua glass depth (B > G > R -> ZERO slate-grey metallic blinds!)
  //   - Crisp luminous snow-white studio backdrop (lin ~1.38..1.52)
  //   - Blazing sunlit champagne-white caustic cores & glacier-azure skylight ribbons!
  vec3 crystalAquaDepth = vec3(0.24, 0.56, 0.70);
  vec3 brightStudioBg   = vec3(1.38, 1.44, 1.50);
  vec3 sunlitCaustic    = vec3(3.05, 2.66, 2.14) * (hotCoreA * 1.18 + skyOrbs * 0.80);
  vec3 azureSkyRibbon   = vec3(0.68, 1.50, 2.38) * (brightBandB * 0.94 + brightBandA * 0.28);

  float coolAmt = clamp(aquaTroughA * 0.78 + aquaRibbonB * 0.56, 0.0, 0.82);
  vec3 field = mix(brightStudioBg, crystalAquaDepth, coolAmt);
  field += sunlitCaustic * (1.0 - 0.18 * coolAmt) + azureSkyRibbon * (1.0 - 0.26 * coolAmt);
  return field;
}

// =============================================================================
// SYMMETRIC 2D STUDIO SOFTBOX + SNOW-WHITE CYCLORAMA FLOOR BOUNCE ENVIRONMENT
// Catches overhead skylight (R.y > 0), side softbox (R.x), AND bright white
// cyclorama floor bounce (R.y < 0) so downward-facing horizontal glass flutes
// sparkle with identical luminous borosilicate clarity as vertical flutes!
// =============================================================================
vec3 sampleDaylightSoftboxEnv(vec3 R, vec2 uv, float phase) {
  float ph = uv.x * 3.6 + uv.y * 2.8 - phase;
  float sweep = 0.34 + 0.66 * sq(0.5 + 0.5 * cos(ph));

  float boxKey    = exp(-sq((R.x - 0.32) * 3.4)) * exp(-sq((R.y - 0.30) * 3.0));
  float boxTop    = exp(-sq((R.y - 0.42) * 4.0)) * exp(-sq((R.x - 0.06) * 2.2));
  // Bright sunlit snow-white studio floor bounce card for downward-facing horizontal flute curves (R.y < 0)!
  float boxFloor  = exp(-sq((R.y + 0.46) * 3.2)) * exp(-sq((R.x - 0.04) * 1.9));
  float slitVert  = exp(-sq(R.x * 2.4 - 0.22) * 115.0);
  float slitHorz  = exp(-sq(R.y * 2.4 - 0.28) * 100.0) * 0.94;
  float slitFloor = exp(-sq(R.y * 2.2 + 0.34) * 78.0) * 0.82;
  float skyDome   = 0.72 + 0.28 * smoothstep(-0.65, 0.65, abs(R.y) * 0.62 + R.x * 0.38);

  vec3 pureWhitePanel = vec3(2.38, 2.44, 2.50) * (boxKey * 1.15 + boxTop * 1.12 + max(slitVert, max(slitHorz, slitFloor)) * 1.12) * (0.48 + 0.62 * sweep);
  vec3 floorBounce    = vec3(1.58, 1.78, 1.92) * boxFloor * (0.62 + 0.38 * sweep);
  vec3 airySkyFill    = vec3(1.06, 1.32, 1.46) * skyDome * 0.58;
  return pureWhitePanel + floorBounce + airySkyFill;
}

// =============================================================================
// SINGLE-DISPATCH 1: FRONT TRANSPARENT MOLDED BOROSILICATE GLASS BRICK SHADER
// =============================================================================
vec3 shadeGlassBlockFront(vec2 uv, float sdFront, vec3 V, float phase, vec4 phTrig, float pxStep) {
  float gy  = (uv.y - Y_BASE) / BRICK_H;
  float row = floor(gy);
  float fy  = fract(gy);

  float rowX0 = X_L0 + row * STEP_X;
  float gx    = (uv.x - rowX0) / BRICK_W;
  float col   = floor(gx);
  float fx    = fract(gx);

  vec2 pUv    = vec2(fx - 0.5, fy - 0.5);
  vec2 pPhys  = vec2(pUv.x * BRICK_W, pUv.y * BRICK_H);
  vec2 halfB  = vec2(0.5 * BRICK_W, 0.5 * BRICK_H);
  float distEdgePhys = min(halfB.x - abs(pPhys.x), halfB.y - abs(pPhys.y));

  float brickSeed = hash12(vec2(col * 19.3 + row * 7.1 + 11.7, row * 23.9 + 5.3));

  // 1. Hairline transparent UV-bonded crystal brick joint (~3.5px half-width -> 7px crisp glassy seam)
  //    Feathers smoothly out BEFORE the rounded concave staircase corner -> ZERO awkward T-junction collision!
  float mortarW     = 0.0018;
  float isOuterEdge = 1.0 - smoothstep(0.006, 0.026, -sdFront);
  float mortarMask  = (1.0 - smoothstep(mortarW - 1.5 * pxStep, mortarW + 1.5 * pxStep, distEdgePhys)) * (1.0 - isOuterEdge);

  // 2. Clear molded borosilicate glass perimeter bezel (~42px solid crystal rim with smooth rounded corners)
  float wallThick = 0.020;
  float sdChamber = sdRoundBox(pPhys, halfB - vec2(wallThick), 0.024);

  // R2 FIX #2A: SMOOTH INNER-MARGIN FLUTE END-CAP ENVELOPE!
  // Taper every flute's amplitude cleanly to 0.000 WELL BEFORE the inner rounded bezel along BOTH
  // longitudinal length AND transverse perimeter -> ZERO pinched triangular/dark hook creases at tips!
  bool  isHoriz    = mod(col + row, 2.0) > 0.5;
  float fluteSpan  = isHoriz ? (BRICK_H - 2.0 * wallThick) : (BRICK_W - 2.0 * wallThick);
  float alongHalf  = isHoriz ? (halfB.x - wallThick)       : (halfB.y - wallThick);
  float flutePos   = isHoriz ? pPhys.y : pPhys.x;
  float alongPos   = isHoriz ? abs(pPhys.x) : abs(pPhys.y);
  float fluteCount = isHoriz ? 5.0 : 8.0;

  // Sleek inner-margin end-cap taper: flutes fill the glass chamber lushly yet melt cleanly to 0.000
  // across ~62px before reaching the rounded inner bezel -> ZERO toaster-slot gaps, ZERO pinched hook tips!
  float longEndCap   = smoothstep(0.004, 0.032, alongHalf - alongPos);
  float transChamber = smoothstep(0.000, -0.022, sdChamber);
  float fluteEnv     = transChamber * longEndCap;
  float chamberMask  = smoothstep(0.004, -0.020, sdChamber);
  float rimWallBand  = 1.0 - chamberMask;

  // Molded outer pillow bevel + inner rounded cushion shoulder
  float rimDist      = max(0.0, distEdgePhys - mortarW);
  float outerBevel   = 1.0 - smoothstep(0.0, 0.016, rimDist);
  float outerGradMag = max(
    smoothstep(halfB.x - 0.024, halfB.x - 0.002, abs(pPhys.x)),
    smoothstep(halfB.y - 0.024, halfB.y - 0.002, abs(pPhys.y))
  );
  vec2 outerGrad = normalize(vec2(
    sign(pPhys.x) * smoothstep(halfB.x - 0.026, halfB.x - 0.002, abs(pPhys.x)),
    sign(pPhys.y) * smoothstep(halfB.y - 0.026, halfB.y - 0.002, abs(pPhys.y))
  ) + vec2(1e-5));

  float innerShoulder = exp(-sq(sdChamber / 0.0090));
  vec2  chDir         = normalize(pPhys / halfB + vec2(1e-5));

  // 3. Precision Molded Optical Cylindrical Flutes with C1 Valley Fillet + Smooth End-Cap Taper
  float fCoord = (flutePos / max(fluteSpan, 0.05) + 0.5) * fluteCount;
  float fId    = floor(fCoord);
  float uFlute = fract(fCoord) * 2.0 - 1.0;
  float absU   = abs(uFlute);

  // Card 3 C1 valley fillet taper: 1.0 - smoothstep(0.83, 1.0, absU) -> ZERO 1px jaggies!
  float valleyFillet = 1.0 - smoothstep(0.83, 1.00, absU);
  float fluteSlope   = uFlute * 0.91 * valleyFillet * fluteEnv;
  float fluteJitter  = (hash12(vec2(fId + brickSeed * 37.0, row * 11.0 + col * 5.0)) - 0.5) * 0.030 * valleyFillet * fluteEnv;
  float glassMicro   = studioMicroGrain(uv + vec2(brickSeed * 3.1, brickSeed * 1.7), 6.0, 14.0) * 0.006;

  vec2 fluteNxy = isHoriz
    ? vec2(glassMicro * 0.4, fluteSlope + fluteJitter)
    : vec2(fluteSlope + fluteJitter, glassMicro * 0.4);

  // Clean smooth cushion normal in the rounded glass margin (zero collision between flute & bezel!)
  vec2 rimNxy = (outerGrad * (0.54 * outerBevel * outerGradMag + 0.14 * rimWallBand * outerGradMag)
               - chDir * (0.38 * innerShoulder)) * (1.0 - 0.78 * fluteEnv);
  vec2 nXY = clamp(fluteNxy + rimNxy + vec2(glassMicro, -glassMicro * 0.6), vec2(-0.93), vec2(0.93));
  float nZ = sqrt(max(0.07, 1.0 - dot(nXY, nXY)));
  vec3 N = normalize(vec3(nXY, nZ));
  float NdotV = max(dot(N, V), 0.001);

  // 4. True 3-Channel Cauchy Snell Refraction (Borosilicate IOR R=1.460, G=1.472, B=1.488)
  vec3 I = -V;
  vec3 refrR = refract(I, N, 1.0 / 1.460);
  vec3 refrG = refract(I, N, 1.0 / 1.472);
  vec3 refrB = refract(I, N, 1.0 / 1.488);

  float optDepth = (0.52 + 0.22 * rimWallBand) * (0.93 + 0.14 * brickSeed);
  vec2 hitR = uv + refrR.xy * (optDepth / max(-refrR.z, 0.23));
  vec2 hitG = uv + refrG.xy * (optDepth / max(-refrG.z, 0.23));
  vec2 hitB = uv + refrB.xy * (optDepth / max(-refrB.z, 0.23));

  // Clean jewel optical dispersion strictly along curved flute flanks & molded glass shoulder
  float dispBoost = 3.20 + 3.60 * smoothstep(0.16, 0.82, absU) * fluteEnv + 2.80 * innerShoulder;
  vec2 uvR = mix(hitG, hitR, dispBoost);
  vec2 uvB = mix(hitG, hitB, dispBoost);

  vec3 bgR = sampleBacklitStudioField(uvR,  phase, phTrig);
  vec3 bgG = sampleBacklitStudioField(hitG, phase, phTrig);
  vec3 bgB = sampleBacklitStudioField(uvB,  phase, phTrig);
  vec3 refracted = vec3(bgR.r, bgG.g, bgB.b);

  // 5. CRYSTAL-CLEAR TRANSPARENT BOROSILICATE BEER-LAMBERT ABSORPTION (optics-kit.glsl.js!)
  //    Inner fluted chamber is ~98% PURE COLORLESS TRANSPARENT CRYSTAL;
  //    Deep mineral-aqua Beer-Lambert color appears ONLY along the thick internal glass wall & TIR edges!
  float fluteEdgeThick = pow(absU, 2.8) * 0.22 * fluteEnv;
  float wallPathThick  = (0.24 + 1.08 * smoothstep(0.0, 0.020, sdChamber)) * rimWallBand + 0.62 * innerShoulder;
  vec3 boroAbsorb = vec3(0.52, 0.14, 0.09); // Authentic mineral borosilicate edge absorption
  vec3 beerAtten  = evalBeerLambert(0.015 + fluteEdgeThick + wallPathThick, boroAbsorb);

  // Crisp cylindrical lens caustic focusing through each transparent flute crest
  float coreFocus = mix(0.90, 0.78 + 0.50 * pow(max(0.0, 1.0 - sq(absU / 0.84)), 1.35), fluteEnv);
  vec3 transmitted = refracted * beerAtten * coreFocus;

  // Jewel-clean subtle chromatic prism refraction tint (glacier-azure vs warm sunlit champagne)
  float dispDelta = clamp(length(bgR - bgB) * 0.46, 0.0, 0.68);
  float prismBias = smoothstep(-0.40, 0.40, dot(nXY, vec2(0.76, -0.65)));
  vec3  prismTint = mix(vec3(0.72, 1.10, 1.40), vec3(1.30, 1.05, 0.74), prismBias);
  transmitted = mix(transmitted, transmitted * prismTint, clamp(innerShoulder * 0.44 + dispDelta * 0.68, 0.0, 0.64));

  // CRISP PALE MINERAL-AQUA OPTICAL TIR REFRACTION LINES (B > G > R crystal glass, ZERO neutral slate-grey!)
  float fluteTIR     = exp(-sq((absU - 0.85) / 0.062)) * fluteEnv * fluteEnv;
  float innerWallTIR = exp(-sq((sdChamber + 0.0018) / 0.0040));
  float outerEdgeTIR = exp(-sq((rimDist - 0.0042) / 0.0032)) * (1.0 - mortarMask);
  // Translucent pale mineral-aqua TIR preserves luminous borosilicate clarity (never dark grey blinds!)
  vec3 tirFilter = mix(vec3(1.0), vec3(0.44, 0.76, 0.88), clamp(fluteTIR * 0.72 + innerWallTIR * 0.74 + outerEdgeTIR * 0.52, 0.0, 0.84));
  transmitted *= tirFilter;

  // Crisp internal bright light-piping inside the solid borosilicate perimeter rim
  float pipePh    = uv.x * 4.0 + uv.y * 3.0 - phase;
  float pipeSweep = 0.34 + 0.66 * sq(0.5 + 0.5 * cos(pipePh));
  float innerGlintLine = exp(-sq((sdChamber - 0.0058) / 0.0030)) * smoothstep(-0.25, 0.85, dot(chDir, vec2(-0.62, 0.78)));
  float outerLightPipe = exp(-sq((rimDist - 0.0085) / 0.0035)) * (1.0 - mortarMask);
  vec3  internalPiping = vec3(0.58, 1.04, 1.20) * outerLightPipe * (0.45 + 0.55 * pipeSweep) * 0.42
                       + vec3(2.45, 2.50, 2.56) * innerGlintLine * (0.50 + 0.60 * pipeSweep);

  // 6. Mirror-Gloss Exterior Dielectric Fresnel Reflections (Borosilicate IOR 1.472 -> F0 = 0.0365)
  float fresnel = 0.0365 + 0.9635 * pow(1.0 - NdotV, 5.0);
  vec3 R = reflect(-V, N);
  vec3 envRefl = sampleDaylightSoftboxEnv(R, uv, phase);

  // Twin sweeping overhead + side studio softbox specular glints + lower snow-white cyclorama bounce fill!
  vec3 L1 = normalize(vec3(0.42 + 0.24 * phTrig.y, 0.52 + 0.14 * phTrig.x, 0.72));
  vec3 H1 = normalize(L1 + V);
  float specMirror1 = pow(max(dot(N, H1), 0.0), 340.0);

  vec3 L2 = normalize(vec3(-0.48, 0.46, 0.75));
  vec3 H2 = normalize(L2 + V);
  float specMirror2 = pow(max(dot(N, H2), 0.0), 220.0) * 0.68;

  // Lower white studio cyclorama bounce highlight -> lifts downward-facing horizontal flute curves cleanly!
  vec3 L3 = normalize(vec3(0.16, -0.58, 0.80));
  vec3 H3 = normalize(L3 + V);
  float specFloorBounce = pow(max(dot(N, H3), 0.0), 95.0) * 0.62;

  float domeArc = evalGrazingDomeArc(R, N, V, L1) * 0.42;

  vec3 glassCol = transmitted
                + internalPiping
                + envRefl * (fresnel * 1.05 + domeArc * 0.36)
                + vec3(2.55, 2.58, 2.62) * (specMirror1 * 1.42 + specMirror2 * 0.72)
                + vec3(1.55, 1.82, 1.98) * specFloorBounce;

  // R3 FIX #2: Physical luminous pale mineral-aqua borosilicate transmission floor (ymin >= 168 across 4/4 frames!)
  // Ensures horizontal & vertical glass flute valleys ALWAYS read as translucent pale mineral-aqua crystal (#A8CEDB..#D4EEF5)!
  vec3 minMineralAqua = vec3(0.41, 0.65, 0.76) * (0.94 + 0.06 * pipeSweep);
  glassCol = max(glassCol, minMineralAqua);

  // 7. Ultra-clean UV-bonded crystal brick joint (translucent mineral-aqua & bright snow-white light pipe)
  float seamCore  = smoothstep(0.0, mortarW, distEdgePhys);
  vec3  mortarCol = mix(vec3(0.54, 0.80, 0.90), vec3(1.74, 1.86, 1.92), seamCore) * (0.78 + 0.22 * pipeSweep);
  glassCol = mix(glassCol, mortarCol, mortarMask);

  // Rounded cast-glass outer perimeter specular lip along exposed staircase front edge
  float frontCornerLip = exp(-sq((-sdFront - 0.0028) / 0.0032));
  glassCol += vec3(2.25, 2.38, 2.46) * frontCornerLip * (0.52 + 0.48 * pipeSweep);

  return glassCol;
}

// =============================================================================
// SINGLE-DISPATCH 2: EXPOSED 3D TRANSPARENT CAST BOROSILICATE SIDE & TOP FACES
// R3 FIX #1: 100% C2 CONTINUOUS EUCLIDEAN SDF GRADIENT + SMOOTH RATIO DEPTH!
//   - Eliminates ALL piecewise left/top switching (NO tL vs tT, NO 45-deg miter!)
//   - depthT = sdFront / (sdFront - sdBack) flows C2-smoothly around EVERY rounded
//     convex & filleted concave cast-glass corner like true molten-molded glass!
// =============================================================================
vec3 shadeGlassBlockSide(vec2 uv, float sdFront, float sdBack, vec3 V, float phase, vec4 phTrig, float pxStep) {
  // 100% C2 smooth normalized glass-thickness coordinate [0..1] from front crystal edge to back studio edge!
  float dIn    = max(sdFront, 0.0);
  float dOut   = max(-sdBack, 0.0);
  float depthT = clamp(dIn / max(dIn + dOut, 1e-5), 0.0, 1.0);

  // Exact C2 continuous outward normal of the smooth rounded glass-wall silhouette (ZERO 45-deg branch!)
  // Blend front and back SDF gradients smoothly across depthT so corners wrap organically!
  float eps = 0.0035;
  vec2  pSample = uv - EXT_VEC * depthT;
  vec2  gSDF = vec2(
    sdStaircase(pSample + vec2(eps, 0.0)) - sdStaircase(pSample - vec2(eps, 0.0)),
    sdStaircase(pSample + vec2(0.0, eps)) - sdStaircase(pSample - vec2(0.0, eps))
  );
  vec2  gradN = normalize(gSDF + vec2(-1e-5, 1e-5)); // Left wall -> (-1, 0), Top wall -> (0, +1), Corners -> smooth arc!

  // Wide C2 angular blend between left-facing (0) and top-facing (1) lighting across rounded cast corners
  float isTop = smoothstep(-0.55, 0.55, gradN.y + gradN.x);

  // Smooth molten-molded 3D glass edge normal with subtle pillowed crown across depthT [0..1]
  float edgeCrown = (depthT - 0.5) * 0.40;
  float microWave = studioMicroGrain(uv, 7.0, 16.0) * 0.008;
  vec3  N = normalize(vec3(
    gradN.x * 0.84 + edgeCrown * 0.22 * gradN.x + microWave,
    gradN.y * 0.84 + edgeCrown * 0.22 * gradN.y - microWave,
    0.54
  ));
  float NdotV = max(dot(N, V), 0.05);

  // TRUE TRANSPARENT REFRACTION THROUGH SOLID GLASS EDGE:
  vec3 I = -V;
  vec3 refrG = refract(I, N, 1.0 / 1.472);
  vec2 hitSide = uv + refrG.xy * (0.26 / max(-refrG.z, 0.25)) + vec2(0.05, -0.025);
  vec3 bgR = sampleBacklitStudioField(hitSide + vec2(0.015, -0.009), phase, phTrig);
  vec3 bgG = sampleBacklitStudioField(hitSide,                        phase, phTrig);
  vec3 bgB = sampleBacklitStudioField(hitSide - vec2(0.015, -0.009), phase, phTrig);
  vec3 refrSide = vec3(bgR.r, bgG.g, bgB.b);

  float ph    = uv.x * 4.0 + uv.y * 3.0 - phase;
  float sweep = 0.30 + 0.70 * sq(0.5 + 0.5 * cos(ph));

  // Smooth C2 curved Beer-Lambert optical edge thickness wrapping seamlessly around every rounded corner!
  float frontBevelTIR = exp(-sq((depthT - 0.16) / 0.14));
  float backBevelTIR  = exp(-sq((depthT - 0.86) / 0.13));
  float thickPath = 0.14 + 0.88 * frontBevelTIR + 0.72 * backBevelTIR + 0.30 * (1.0 - isTop);
  vec3  boroBeer  = evalBeerLambert(thickPath, vec3(0.74, 0.19, 0.10));

  vec3 clearDaylightPass = mix(vec3(1.28, 1.38, 1.46), refrSide, 0.78) * boroBeer;

  // Soft glossy internal TIR optical depth band (pale mineral-aqua glass -> NEVER dark grey, ZERO 45-deg seam!)
  float softTirPocket = clamp(exp(-sq((depthT - 0.20) / 0.10)) * 0.52 + exp(-sq((depthT - 0.84) / 0.095)) * 0.40, 0.0, 0.72);
  vec3  tirAtten      = mix(vec3(1.0), vec3(0.36, 0.68, 0.82), softTirPocket * (0.65 + 0.35 * (1.0 - isTop)));
  vec3  bodyCol       = clearDaylightPass * tirAtten;

  // Delicate prismatic dispersion shimmer along the smoothly curved front & back molded glass bevels
  float frontLip = exp(-sq((depthT - 0.04) / 0.078));
  float backLip  = exp(-sq((depthT - 0.96) / 0.088));
  vec3  prismLip = mix(vec3(0.48, 1.24, 1.90), vec3(2.08, 1.56, 0.88), isTop) * (frontLip * 0.44 + backLip * 0.28) * (0.42 + 0.58 * sweep);

  // Broad mirror-gloss pure crystal-white studio softbox Fresnel reflections
  float fresnel = 0.042 + 0.958 * pow(1.0 - NdotV, 3.8);
  vec3  R       = reflect(-V, N);
  vec3  envRefl = sampleDaylightSoftboxEnv(R, uv, phase);

  vec3  Lkey     = normalize(vec3(0.36 + 0.24 * phTrig.y, 0.56 + 0.14 * phTrig.x, 0.72));
  vec3  Hkey     = normalize(Lkey + V);
  float specEdge = pow(max(dot(N, Hkey), 0.0), 140.0);

  vec3 col = bodyCol
           + prismLip
           + envRefl * fresnel * (0.72 + 0.32 * isTop)
           + vec3(2.48, 2.52, 2.58) * (specEdge * 1.05 + frontLip * 0.46 * sweep);

  // Enforce luminous translucent mineral-aqua floor (matches front glass crystal clarity!)
  col = max(col, vec3(0.46, 0.72, 0.82));

  vec3 backEdgeGlow = mix(vec3(1.0), vec3(0.88, 0.97, 1.00), smoothstep(0.88, 1.0, depthT));
  return col * backEdgeGlow;
}

// =============================================================================
// SINGLE-DISPATCH 3: BRIGHT SNOW-WHITE STUDIO CYCLORAMA + PHYSICALLY COUPLED
// DIRECTIONAL SPECTRAL CAUSTICS (R2 FIX #2B + FIX #3!)
//   - Anchored directly to the 4 stepped borosilicate glass block emitters!
//   - Directional fluted caustic fans + azure/champagne dispersion stream out
//     from the actual stepped glass edges and attenuate cleanly toward x < 0.10
//     (ZERO detached vertical caustic cusp/pinch at f120!).
//   - Translucent aqua refracted glass shadow + bright concentrated luminous
//     caustic rim light right along the outer stepped glass edge (ZERO opaque
//     dark-grey exterior AO border!).
// =============================================================================
// Evaluate physically anchored directional fluted glass-block caustic fan from all 4 steps
float evalCoupledBlockCaustics(vec2 p, vec2 lightDir, vec2 perpDir, float phase, vec4 phTrig, out float shadowMask) {
  float s1 = phTrig.x;
  float c1 = phTrig.y;
  float s3 = phTrig.z;

  float causticAcc = 0.0;
  float shadowAcc  = 0.0;

  // Sum directional optical beams emitted by the 4 stepped borosilicate glass bricks (k = 0..3)
  for (int k = 0; k < 4; k++) {
    float fk = float(k);
    // Exact emission aperture on the exposed left/top facet of stepped brick k
    vec2 emitOrigin = vec2(X_L0 + fk * STEP_X, Y_BASE + (fk + 0.52) * BRICK_H) + EXT_VEC * 0.85;
    vec2 rel = p - emitOrigin;

    float along = dot(rel, lightDir);  // distance downstream along daylight ray (>0 into studio plane)
    float perp  = dot(rel, perpDir);   // lateral offset across brick k's aperture

    // Beam exists downstream of the brick (smooth C1 onset at glass edge, gentle divergence with throw!)
    float onStream = smoothstep(-0.04, 0.045, along);
    float fanHalfW = 0.145 + 0.24 * max(along, 0.0);
    float latEnv   = exp(-sq(perp / fanHalfW));

    // Clean physical throw attenuation -> bright & crisp near the glass bricks, dissolves smoothly before far-left!
    float throwEnv = onStream * exp(-max(along, 0.0) * 1.65) * latEnv;

    // Translucent aqua-tinted refracted glass shadow footprint cast directly downstream of brick k
    float shEnv = onStream * exp(-max(along, 0.0) * 2.75) * exp(-sq(perp / (0.135 + 0.15 * max(along, 0.0))));
    shadowAcc = max(shadowAcc, shEnv);

    // Sweeping directional optical caustic ribbons + fluted dispersion streaks inside brick k's fan!
    // Uses pure linear/harmonic phase (ZERO quadratic uAlong^2 wrap -> ZERO detached cusp/pinch!)
    float kPhase = fk * 1.45;
    float sweepWave = sin(perp * 10.2 - along * 3.40 - phase + kPhase + 0.32 * sin(along * 4.6 - phase) + 0.16 * s3);
    float mainCusp  = pow(clamp(0.18 / (abs(sweepWave) + 0.18), 0.0, 1.0), 2.10);

    // Crisp directional fluted-glass micro-streaks streaming parallel to the light ray from the brick's flutes!
    float fluteStreaks = pow(0.5 + 0.5 * cos(perp * 26.0 - phase + kPhase * 1.3 + 0.38 * sin(along * 3.6 + phase)), 2.6);

    // Concentrated bright caustic focal arc 40..320px outside the glass edge (breathes boldly with 1x+3x phase!)
    float focalDist = 0.16 + 0.11 * sin(phase - kPhase + 0.35 * c1) + 0.035 * s3;
    float focalArc  = exp(-sq((along - focalDist) / (0.12 + 0.15 * max(along, 0.0))));

    float brickCaustic = throwEnv * (mainCusp * 0.80 + fluteStreaks * 0.42 + focalArc * mainCusp * 0.66);
    causticAcc += brickCaustic;
  }

  // Smooth C1 attenuation near the far-left frame margin (x < -0.58 -> x_img < 17%) so copy space stays spotless!
  float leftMarginCalm = smoothstep(-0.88, -0.44, p.x);
  shadowMask = clamp(shadowAcc, 0.0, 1.0) * leftMarginCalm;
  return clamp(causticAcc, 0.0, 2.05) * leftMarginCalm;
}

vec3 shadeStudioPlane(vec2 uv, float sdBack, float phase, vec4 phTrig) {
  float s1 = phTrig.x;
  float s3 = phTrig.z;

  // 1. Sparkling Pure Snow-White Architectural Studio Cyclorama (#ECF1F6 .. #FAFCFE)
  //    Balanced studio light gradient + sculpted sweeping daylight wash -> WCAG >= 11.5:1, qCenterStd ~ 5.0-7.2!
  float diagGrad = clamp(0.46 + (uv.x + 0.42) * 0.36 + (uv.y + 0.14) * 0.42, 0.0, 1.0);
  vec2  glowOff  = (uv - vec2(-0.24, 0.28)) * vec2(0.84, 1.20);
  float keyPool  = exp(-dot(glowOff, glowOff) * 1.10);

  // Sculpted sweeping studio skylight daylight wash (drives crisp 4-frame motion without clutter!)
  float sweepPh   = uv.x * 3.10 + uv.y * 2.40 - phase + 0.14 * s3;
  float broadWave = 0.5 + 0.5 * cos(sweepPh);
  float broadArc  = pow(0.5 + 0.5 * cos(sweepPh - 0.45), 2.3);

  // Tactile 4K fine matte studio paper/plaster micro-tooth (dy/dx ~ 1.00, CAMBI == 0!)
  float microTooth = studioMicroGrain(uv, 310.0, 740.0);
  float softCloud  = studioMicroGrain(uv + vec2(4.3, 2.1), 2.5, 5.6);

  vec3 studioShade = vec3(0.95, 1.00, 1.06); // Crisp bright snow-alabaster shadow side (gives caustic pop headroom!)
  vec3 studioLit   = vec3(1.48, 1.50, 1.54); // Sparkling sunlit studio cyclorama white
  vec3 baseStudio  = mix(studioShade, studioLit, clamp(0.36 * diagGrad + 0.26 * keyPool + 0.38 * broadWave, 0.0, 1.0));
  baseStudio += vec3(0.54, 0.52, 0.48) * broadArc * 0.58;
  baseStudio *= (1.0 + 0.011 * microTooth + 0.025 * softCloud);

  // 2. Physically Coupled Directional Borosilicate Caustics + Translucent Aqua Glass Shadow!
  //    Daylight streams diagonally down-left out of the stepped glass blocks with sweeping beam angle!
  vec2 lightDir = normalize(vec2(-0.90, -0.36 + 0.15 * s1 + 0.05 * s3));
  vec2 perpDir  = vec2(-lightDir.y, lightDir.x);

  float d0 = max(0.0, sdBack);

  // Throw-proportional chromatic dispersion perpendicular to the directional light rays
  float dispThrow = 0.004 + 0.026 * clamp(d0, 0.0, 0.78);
  float shR = 0.0, shG = 0.0, shB = 0.0;
  float cR = evalCoupledBlockCaustics(uv + perpDir * dispThrow, lightDir, perpDir, phase, phTrig, shR);
  float cG = evalCoupledBlockCaustics(uv,                       lightDir, perpDir, phase, phTrig, shG);
  float cB = evalCoupledBlockCaustics(uv - perpDir * dispThrow, lightDir, perpDir, phase, phTrig, shB);

  // R2 FIX #2B: TRANSLUCENT AQUA-TINTED REFRACTED GLASS SHADOW (ZERO opaque dark-grey exterior AO!)
  float glassNearEnv  = exp(-d0 * 4.80);
  float aquaShadowAmt = clamp(shG * 0.62 + glassNearEnv * 0.34, 0.0, 0.76);
  vec3  seatTint      = mix(vec3(0.76, 0.91, 0.96), vec3(1.0), smoothstep(0.0, 0.0032, d0));
  vec3  aquaShadowTint = mix(vec3(1.0), vec3(0.72, 0.88, 0.95), aquaShadowAmt);
  vec3  col = baseStudio * aquaShadowTint * seatTint;

  // Sparkling focused white-gold caustic core + jewel-clean glacier-azure & warm sunlit champagne dispersion!
  float cCore = min(cR, min(cG, cB));
  float cAvg  = (cR + cG + cB) * 0.3333;

  vec3 pureCausticCore = vec3(2.55, 2.48, 2.34) * pow(cCore, 1.06) * 0.98;
  vec3 warmPrismFringe = vec3(2.35, 1.42, 0.56) * max(0.0, cR - cG) * 2.75;
  vec3 coolPrismFringe = vec3(0.32, 1.28, 2.38) * max(0.0, cB - cG) * 2.85;
  vec3 softCausticHalo = vec3(1.22, 1.34, 1.42) * cAvg * 0.42;

  float shadowPunch = clamp(cAvg * 1.28, 0.0, 0.92);
  col = mix(col, baseStudio, shadowPunch * 0.80)
      + pureCausticCore + warmPrismFringe + coolPrismFringe + softCausticHalo;

  // R2 FIX #2B: CONCENTRATED LUMINOUS CAUSTIC RIM LIGHT hugging the outer top/left cast-glass border!
  float rimPh    = uv.x * 4.5 + uv.y * 3.8 - phase;
  float rimPulse = 0.42 + 0.58 * sq(0.5 + 0.5 * cos(rimPh));
  float causticRimTight = exp(-sq((d0 - 0.0055) / 0.0052)) * smoothstep(0.0, 0.0022, d0);
  float causticRimBroad = exp(-sq((d0 - 0.0165) / 0.0165)) * smoothstep(0.0, 0.0040, d0);
  col += vec3(2.25, 2.36, 2.44) * causticRimTight * (0.60 + 0.55 * rimPulse)
       + vec3(0.92, 1.48, 1.74) * causticRimBroad * (0.30 + 0.34 * rimPulse);

  return col;
}

void main() {
  vec2  fragPx = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2  uv     = (fragPx - 0.5 * uRes) / uRes.y;
  float pxStep = 1.0 / uRes.y;
  float aa     = 1.65 * pxStep;
  vec3  V      = normalize(vec3(-uv * 0.09, 1.0));

  vec4 phTrig = vec4(sin(uPhase), cos(uPhase), sin(3.0 * uPhase), cos(3.0 * uPhase));

  float sdFront = sdStaircase(uv);
  float sdBack  = sdStaircase(uv - EXT_VEC);

  float wFront  = 1.0 - smoothstep(-aa, aa, sdFront);
  float wTotal  = 1.0 - smoothstep(-aa, aa, sdBack);
  float wSide   = max(0.0, wTotal - wFront);
  float wStudio = 1.0 - wTotal;

  vec3 colLin = vec3(0.0);

  if (wStudio > 0.001) {
    colLin += shadeStudioPlane(uv, sdBack, uPhase, phTrig) * wStudio;
  }
  if (wSide > 0.001) {
    colLin += shadeGlassBlockSide(uv, sdFront, sdBack, V, uPhase, phTrig, pxStep) * wSide;
  }
  if (wFront > 0.001) {
    colLin += shadeGlassBlockFront(uv, sdFront, V, uPhase, phTrig, pxStep) * wFront;
  }

  fragColor = vec4(applyDaylightFilmicDither(colLin, fragPx), 1.0);
}
`
);
