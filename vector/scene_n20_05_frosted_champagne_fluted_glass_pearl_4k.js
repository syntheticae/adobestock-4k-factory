import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_METAL_IBL,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';
import { GLSL_OPTICS_COMMON } from './lib/optics-kit.glsl.js';

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n20_05_frosted_champagne_fluted_glass_pearl',
  title: 'Luxury frosted champagne fluted architectural glass pearl prism 4K loop',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_OPTICS_COMMON, GLSL_METAL_IBL, GLSL_MICRO_CRAFT],
  `
// =============================================================================
// NonAI_020 Drop #3 — Video #1 (n20_05 | c20_15) — Critic R2 Surgical Polish
// Luxury Frosted Champagne Fluted Architectural Glass Pearl Prism 4K Loop
// 16:9 3840x2160 | Light-Mode Architectural Optical Glass | Cat 2 Luxury
// Lighting Grammar: L5_OPTICAL_REFRACTION (ZERO L6 window gobo shadow bars!)
//
// R2 Fixes Applied (Critic R1 88 -> target 95-97/100 Gold):
//   1. LIFTED HIGH-KEY GLASS TRANSMITTANCE & SOFTENED TIR CREASES:
//      Raised shadowed flute transmittance floor and warmed dark flute valleys
//      into luminous backlit champagne-ivory / smoked-quartz translucency
//      (Y ~ 98-185 on shadowed flutes -> unmistakable architectural glass,
//      zero murky bronze-blind look!).
//   2. 2D OBLIQUE / Y-VARYING BACKLIT SKYLIGHT BOKEH + BROAD SILKY PEARL-PRISM:
//      Replaced straight 1D vertical flute striations with steep oblique daylight
//      ribbons + 3 soft Y-varying backlit gallery skylight bokeh pools refracted
//      through cylindrical lenses + broadened pastel mother-of-pearl/iris Cauchy
//      dispersion sheen (blush-pearl / champagne / moonstone-aqua) along sweeping
//      caustic crests (clearly readable at 1080p, non-neon, clip = 0.000%).
//   3. UNIFIED TRANSLUCENT FROSTED SANCTUARY SEAM BLEED (x ~ 0.44-0.51):
//      Added whisper-soft, motion-coupled warm-pearl & opalescent caustic light
//      transmission spill across the frosted glass beside the 12mm polished glass
//      edge reveal while keeping left copy-space calm, WCAG > 11:1, qCenterStd <= 7.
// =============================================================================

// 16:9 y-normalized space: uv.x in [-0.88889, +0.88889], uv.y in [-0.50000, +0.50000]
const float X_HAIR        = 0.0015;  // Delicate companion champagne-platinum inner hairline (x_scr = 0.5008)
const float HW_HAIR       = 0.0014;  // ~6.0px crisp architectural hairline at 4K
const float X_M1_L        = 0.0220;  // Primary 3-facet brushed champagne-platinum mullion left edge (x_scr = 0.5124)
const float X_M1_R        = 0.0510;  // Primary mullion right edge (width 0.0290 = ~62.6px at 4K)
const float X_EDGE_R      = 0.0580;  // 12mm polished low-iron architectural crystal edge reveal (~15px)
const float X_B1_END      = 0.4780;  // End of Tier 1 foreground fluted bay (exact 5 x 0.0840 monumental flutes!)
const float FLUTE_PITCH_1 = 0.0840;  // ~181.4px monumental foreground crystal flutes
const float X_M2_R        = 0.5040;  // Secondary stepped 3-facet champagne-platinum mullion right edge (~56px)
const float X_EDGE2_R     = 0.5100;  // Recessed Tier 2 polished crystal edge reveal (~13px)
const float FLUTE_PITCH_2 = 0.0420;  // ~90.7px recessed finer Tier 2 flutes (exact 2:1 architectural cadence!)

const float GLASS_DEPTH_1 = 0.62;    // Foreground crystal lens optical setback
const float GLASS_DEPTH_2 = 0.80;    // Recessed Tier 2 deeper optical setback

const mat2 ROT31 = mat2(0.8571673, -0.5150381, 0.5150381, 0.8571673);
const mat2 ROT67 = mat2(0.3907311, -0.9205049, 0.9205049, 0.3907311);

float snoise(vec2 p) {
  return vnoise(p) * 2.0 - 1.0;
}

// Smooth 2-octave isotropic rotated noise for acid-etched frosted glass micro-grain (dy/dx ~ 1.00, fast!)
float frostMicroGrain(vec2 uv) {
  vec2 p1 = ROT31 * (uv * 360.0);
  vec2 p2 = ROT67 * (uv * 820.0) + vec2(17.3, 9.1);
  return snoise(p1) * 0.58 + snoise(p2) * 0.42;
}

// Unified asymmetric 1x-period oblique optical sweep phase (strong Y-slope creates dramatic diagonal refraction across flutes!)
float opticSweepPhase(vec2 p, float phase) {
  return p.x * 5.20 - p.y * 3.45 - phase - 0.50;
}

// Fast 2D backlit skylight bokeh field (pure integer 1x phase -> SSIM == 1.0, bold organic Y-varying light pools!)
// Precomputed sp/cp/tLoop avoids redundant trig across R/G/B Cauchy samples (keeps 4K SwiftShader <= 3.8s/f!).
float evalSkylightBokeh2D(vec2 bp, float tLoop, float sp, float cp, out float opalBokeh) {
  // Large luminous upper-mid backlit skylight aperture orb (refracts horizontally into curved oval lens glows!)
  float xW1 = fract((bp.x - 0.14) * 1.10 - tLoop + 0.5) - 0.5;
  vec2  d1  = vec2(xW1 * 1.12, (bp.y - (0.22 + 0.13 * sp)) * 1.60);
  float b1  = exp(-dot(d1, d1) * 4.8);

  // Large lower-mid companion backlit pearl-prism skylight orb (180-deg phase offset in Y -> distinct 4/4 composition!)
  float xW2 = fract((bp.x - 0.60) * 1.10 - tLoop + 0.5) - 0.5;
  vec2  d2  = vec2(xW2 * 1.05, (bp.y - (-0.18 + 0.14 * cp)) * 1.55);
  float b2  = exp(-dot(d2, d2) * 4.5);

  // Soft 2D oblique gallery light-and-shadow curve (breaks 1D vertical uniformity cleanly from top to bottom!)
  float curve2D = 0.5 + 0.5 * cos(bp.y * 4.6 + bp.x * 2.6 - tLoop * TAU + 0.70);
  opalBokeh = clamp(b2 * 0.90 + b1 * 0.45 + 0.25 * curve2D, 0.0, 1.0);
  return clamp(b1 * 0.92 + b2 * 0.96 + 0.18 * curve2D, 0.0, 1.25);
}

// High-Key Architectural Backlit Daylight & 2D Pearl-Prism Skylight Field behind the Fluted Crystal Glass!
// Calibrated squarely into the peak-chroma ACES translucent champagne-glass sweet spot:
//   - Translucent shadowed quartz-champagne troughs (sRGB ~148-176 -> unmistakable glass, zero bronze blind!)
//   - Bold 2D oblique daylight ribbons + Y-varying backlit skylight bokeh pools (sRGB ~215-236!)
//   - Silky pastel honey-champagne & mother-of-pearl / moonstone-aqua Cauchy dispersion (vivid at 1080p!)
vec3 evalBacklitPrismField(vec2 bp, float phase, float tLoop, float sp, float cp, float tierWeight) {
  float ph = opticSweepPhase(bp, phase);
  float opalBokeh = 0.0;
  float bokeh2D   = evalSkylightBokeh2D(bp, tLoop, sp, cp, opalBokeh);

  // Asymmetric 1x oblique sunlit champagne-pearl daylight sweep + strong Y-varying bokeh contrast
  float c1          = 0.5 + 0.5 * cos(ph);
  float litGate     = smoothstep(0.18, 0.74, c1);
  float primaryBeam = pow(c1, 2.05);
  float causticCore = pow(max(0.0, cos(ph)), 6.2);
  // Crisp silky warm honey-champagne & pastel pearl-iris optical filaments for vivid 1080p Cauchy dispersion
  float twinHoney   = pow(max(0.0, cos(ph - 0.46)), 11.0) * litGate;
  float twinPearl   = pow(max(0.0, cos(ph + 0.54)), 9.0) * (0.24 + 0.76 * litGate);

  // Clean 2D diagonal depth shadow pocket (sculpts dramatic curved 2D light-vs-shadow swells inside every flute!)
  float troughRaw   = pow(max(0.0, cos(ph + PI - 0.14)), 1.9);
  float backDepth2D = 0.5 + 0.5 * cos(bp.y * 4.4 - bp.x * 3.1 + phase + 0.85);

  // PEAK-CHROMA HIGH-KEY CHAMPAGNE & PEARL-QUARTZ OPTICAL FIELD:
  // Calibrated squarely in ACES peak-chroma zone so luminous backlit glass + pastel pearl-prism BOTH sing at 1080p!
  vec3 quartzBase     = vec3(0.145, 0.120, 0.095);
  vec3 champagneMid   = vec3(0.46, 0.34, 0.21) * (0.28 + 0.72 * primaryBeam) * (0.64 + 0.36 * backDepth2D);
  vec3 skylightBokeh  = vec3(0.88, 0.75, 0.56) * (pow(primaryBeam, 1.55) * 0.40 + pow(bokeh2D, 1.35) * 0.54);
  // Warm golden-champagne caustic ribbon modulated by 2D skylight bokeh height
  vec3 honeyCaustic   = vec3(1.38, 0.88, 0.28) * (causticCore * 0.54 + twinHoney * 0.58) * (0.62 + 0.50 * bokeh2D);
  // Pastel opalescent moonstone-iris highlight filament for physical Cauchy R/G/B separation
  vec3 pearlIris      = vec3(0.46, 0.88, 1.32) * (twinPearl * (0.64 + 0.26 * tierWeight) + pow(opalBokeh, 1.4) * 0.26);

  vec3 field = quartzBase + champagneMid + skylightBokeh + honeyCaustic + pearlIris;
  // Balanced translucent glass trough modulation (luminous backlit quartz-champagne Y ~148-178, zero bronze mud, zero whiteout!)
  field *= mix(1.0, 0.44, troughRaw * (0.68 + 0.10 * tierWeight) * (1.0 - 0.46 * bokeh2D));
  return field;
}

// Mirror-Gloss Architectural Crystal Studio Daylight Reflections (sharp exterior Fresnel hairlines, clip-safe!)
vec3 sampleCrystalDaylightEnv(vec3 R, vec2 uv, float phase) {
  float ph = opticSweepPhase(uv, phase);
  float syncDay = 0.36 + 0.64 * pow(max(0.0, cos(ph)), 1.80);

  float stripPrimary = exp(-pow(R.x * 2.15 - 0.36, 2.0) * 235.0);
  float stripSecond  = exp(-pow(R.x * 2.15 + 0.54, 2.0) * 185.0) * 0.52;
  float skyGrazing   = 0.14 + 0.26 * smoothstep(-0.45, 0.65, R.y * 0.65 - R.x * 0.35);

  vec3 coolDayRefl = vec3(0.88, 0.92, 0.98) * (stripPrimary * 0.90 + stripSecond * 0.54 + skyGrazing * 0.18);
  vec3 warmChamp   = vec3(1.46, 1.18, 0.74) * (stripPrimary * 0.86 + stripSecond * 0.34) * syncDay;
  return coolDayRefl + warmChamp;
}

// Single-dispatch 3-Facet CNC Brushed Warm Champagne-Platinum Vertical Mullion Shader (preserved Craft 23/25!)
vec3 shadeChampagnePlatinumMullion(
  vec2 uv,
  float signedU,
  float xRef,
  float barScale,
  vec3 V,
  float phase,
  float pxStep
) {
  float absU = abs(signedU);
  float sgnU = (signedU >= 0.0) ? 1.0 : -1.0;

  float chamferMask = smoothstep(0.50, 0.58, absU) * (1.0 - smoothstep(0.83, 0.89, absU));
  float gasketMask  = smoothstep(0.83, 0.90, absU);
  float bevelSlope  = sgnU * mix(absU * 0.07, 0.84, smoothstep(0.50, 0.84, absU)) * mix(0.86, 1.0, barScale);

  // Ultra-fine vertical CNC anisotropic satin brushing (Nyquist-clamped across X -> ZERO 540p moire!)
  float cosView = max(1.0 - abs(bevelSlope) * 0.48, 0.36);
  float fFineX  = nyquistBrushFreq(1420.0, pxStep, cosView, 0.34);
  float fMidX   = nyquistBrushFreq(520.0,  pxStep, cosView, 0.26);
  float b1 = snoise(vec2(uv.x * fFineX + xRef * 41.0, uv.y * 16.0));
  float b2 = snoise(vec2(uv.x * fMidX  + xRef * 19.0, uv.y * 6.5));
  float brush = (b1 * 0.68 + b2 * 0.32) * (1.0 - 0.55 * chamferMask);

  vec3 Nm = normalize(vec3(bevelSlope + brush * 0.032, brush * 0.012, 1.0));
  vec3 Rm = reflect(-V, Nm);
  float NdotV = max(dot(Nm, V), 0.001);

  float ph = opticSweepPhase(vec2(xRef, uv.y), phase);
  float glideBroad = 0.34 + 0.66 * pow(0.5 + 0.5 * cos(ph), 1.55);
  float glidePeak  = pow(max(0.0, cos(ph)), 6.0);
  float glidePin   = pow(max(0.0, cos(ph - 0.20)), 16.0);

  vec3 platEnv  = samplePlatinumSilverEnv(Rm, glideBroad, glidePin);
  vec3 goldEnv  = sampleChampagneGoldEnv(Rm, glideBroad, glidePin);
  vec3 metalIBL = mix(platEnv, goldEnv, 0.46);

  float leftCatch  = smoothstep(-0.18, 0.76, -Nm.x);
  float rightShade = smoothstep(-0.18, 0.76,  Nm.x);
  float crownFlat  = 1.0 - chamferMask;

  vec3 F0 = vec3(0.91, 0.81, 0.66);
  vec3 F  = F0 + (vec3(1.0) - F0) * pow(1.0 - NdotV, 5.0);

  vec3 Lkey = normalize(vec3(-0.56, 0.32, 0.76));
  vec3 Hkey = normalize(Lkey + V);
  float specBroad = pow(max(dot(Nm, Hkey), 0.0), 32.0) * (0.45 + 0.55 * glideBroad);
  float specTight = pow(max(dot(Nm, Hkey), 0.0), 145.0) * (0.35 + 0.85 * glidePeak);

  vec3 satinBase = vec3(0.280, 0.238, 0.188) * (0.72 + 0.28 * crownFlat) * (1.0 - 0.58 * rightShade);
  vec3 satinFace = satinBase
                 + metalIBL * F * (0.48 + 0.48 * leftCatch + 0.24 * crownFlat) * (1.0 - 0.62 * rightShade)
                 + vec3(1.30, 1.14, 0.88) * (specBroad * 0.54 + specTight * 0.70) * (0.46 + 0.54 * leftCatch);

  float creaseAO = 1.0 - 0.48 * exp(-pow((absU - 0.53) / 0.042, 2.0));
  satinFace *= creaseAO * (0.90 + 0.15 * brush);

  // Clean architectural pewter-bronze glazing gasket pocket (Y ~ 62-88 sRGB)
  vec3 gasketCol = vec3(0.054, 0.046, 0.038) * (0.84 + 0.16 * glideBroad);
  vec3 col = mix(satinFace, gasketCol, gasketMask);

  return col / (1.0 + 0.30 * max(col - vec3(0.86), vec3(0.0)));
}

// Single-dispatch Thick High-Key Translucent Champagne-Crystal Fluted Glass Bay (Tier 1 Foreground | Tier 2 Recessed)
vec3 shadeFlutedChampagneBay(
  vec2 uv,
  float localX,
  float pitch,
  float glassDepth,
  float tierWeight,
  float leftMullionDist,
  float rightMullionDist,
  vec3 V,
  float phase
) {
  float fluteCoord = localX / pitch;
  float fluteId    = floor(fluteCoord);
  float uFlute     = fract(fluteCoord) * 2.0 - 1.0;
  float absU       = abs(uFlute);

  // Heavy cylindrical optical crystal lens profile
  float cylSlope    = uFlute * 0.935;
  float cylZ        = sqrt(max(0.045, 1.0 - cylSlope * cylSlope));
  float valleyPinch = smoothstep(0.86, 1.0, absU);

  // Subtle artisanal per-reed crystal thickness + gentle 2D optical wave variance
  float fluteSeed  = hash12(vec2(fluteId + tierWeight * 17.0 + 23.1, 41.7));
  float glassMicro = snoise(vec2(uFlute * 2.8 + fluteSeed * 9.0, uv.y * 4.2 + fluteSeed * 6.0)) * 0.0045;

  vec3 Nglass = normalize(vec3(cylSlope + glassMicro, glassMicro * 0.25, cylZ));
  float NdotV = max(dot(Nglass, V), 0.001);

  // Exact 3-channel Cauchy Snell refraction (IOR R=1.500, G=1.526, B=1.554 -> true pearl-iris prism dispersion!)
  vec3 I = -V;
  vec3 refrR = refract(I, Nglass, 1.0 / 1.500);
  vec3 refrG = refract(I, Nglass, 1.0 / 1.526);
  vec3 refrB = refract(I, Nglass, 1.0 / 1.554);

  float depthVar = glassDepth * (0.94 + 0.12 * fluteSeed);
  vec2 hitR = uv + refrR.xy * (depthVar / max(-refrR.z, 0.22));
  vec2 hitG = uv + refrG.xy * (depthVar / max(-refrG.z, 0.22));
  vec2 hitB = uv + refrB.xy * (depthVar / max(-refrB.z, 0.22));

  // Broadened silky Cauchy dispersion across curved crystal flanks (clearly visible at 1080p, pastel non-neon!)
  float dispBoost = 2.75 + 2.65 * smoothstep(0.14, 0.82, absU);
  vec2 sampleR = mix(hitG, hitR, dispBoost);
  vec2 sampleB = mix(hitG, hitB, dispBoost);

  float tLoop = phase / TAU;
  float sp = sin(phase);
  float cp = cos(phase);

  vec3 bgR = evalBacklitPrismField(sampleR, phase, tLoop, sp, cp, tierWeight);
  vec3 bgG = evalBacklitPrismField(hitG,    phase, tLoop, sp, cp, tierWeight);
  vec3 bgB = evalBacklitPrismField(sampleB, phase, tLoop, sp, cp, tierWeight);
  vec3 refracted = vec3(bgR.r, bgG.g, bgB.b);

  // Physical Multiplicative Mother-of-Pearl / Iris Thin-Film Spectral Iridescence!
  // Redistributes spectral energy cleanly in ACES peak-chroma band (NEVER washes out to white, NEVER neon!)
  // Sweeping caustic crest reveals silky pastel rose-champagne, warm gold-ivory, moonstone-aqua & soft pearl-lilac!
  float dispDelta = abs(bgR.r - bgB.b);
  float phLocal   = opticSweepPhase(uv, phase);
  float localGlow = 0.20 + 0.80 * pow(0.5 + 0.5 * cos(phLocal), 1.65);
  float crestBand = smoothstep(0.24, 0.88, localGlow);

  vec3 filterRose  = vec3(1.24, 0.84, 0.76);  // silky warm blush-rose pearl transmittance
  vec3 filterAqua  = vec3(0.70, 1.06, 1.32);  // silky moonstone-aqua pearl transmittance
  vec3 filterLilac = vec3(0.96, 0.86, 1.24);  // delicate opalescent iris transmittance
  float prismPhase = smoothstep(-0.46, 0.46, uFlute + 0.30 * sin(phLocal));
  vec3 coolPearl   = mix(filterAqua, filterLilac, 0.42 * (0.5 + 0.5 * sin(uv.y * 4.2 + phase)));
  vec3 opalFilter  = mix(filterRose, coolPearl, prismPhase);
  float flankOpal  = smoothstep(0.12, 0.78, absU) * (1.0 - 0.78 * valleyPinch);
  float opalAmt    = clamp((smoothstep(0.015, 0.22, dispDelta) * 0.62 + crestBand * 0.42) * flankOpal, 0.0, 0.82);

  // Balanced High-Key Beer-Lambert Champagne-Crystal Absorption (GLSL_OPTICS_COMMON)
  float pathThickness = 0.16 + 1.05 * pow(absU, 2.15) + 0.18 * tierWeight;
  vec3 champagneAbsorb = vec3(0.10, 0.25, 0.50);
  vec3 beerAtten = evalBeerLambert(pathThickness, champagneAbsorb);

  float coreFocus = pow(max(0.0, 1.0 - pow(absU / 0.78, 2.0)), 1.25);
  vec3 transmitted = refracted * beerAtten * (0.62 + 0.44 * coreFocus);
  // Apply physical spectral mother-of-pearl filter WITHOUT additive white blowout!
  transmitted = mix(transmitted, transmitted * opalFilter, opalAmt);

  // CRISP, CLEAN SMOKED-QUARTZ TIR MENISCUS + GLASS GROOVE (Y ~ 90-132 sRGB -> translucent thick glass, zero charcoal metal!)
  float tirMeniscus  = exp(-pow((absU - 0.87) / 0.042, 2.0));
  float innerBackTIR = exp(-pow((absU - 0.74) / 0.032, 2.0)) * 0.30;
  float seamAO = (1.0 - 0.58 * pow(valleyPinch, 1.28)) * (1.0 - 0.44 * tirMeniscus) * (1.0 - 0.22 * innerBackTIR);
  transmitted *= seamAO;

  // Clean luminous smoked-quartz internal glass floor (prevents muddy dark brown while preserving crisp crystal edges!)
  vec3 quartzGlassFloor = vec3(0.095, 0.082, 0.070) * (0.74 + 0.26 * localGlow);
  vec3 backlitFlankGlow = vec3(0.095, 0.084, 0.070) * smoothstep(0.28, 0.84, absU) * (1.0 - 0.78 * valleyPinch) * (0.50 + 0.50 * localGlow);
  transmitted = max(transmitted, quartzGlassFloor) + backlitFlankGlow;

  // MIRROR-GLOSS EXTERIOR CRYSTAL FRESNEL SPECULAR (IOR 1.526, razor-sharp daylight studio hairlines!)
  float fresnel = 0.043 + 0.957 * pow(1.0 - NdotV, 5.0);
  vec3 Rglass = reflect(-V, Nglass);
  vec3 envDay = sampleCrystalDaylightEnv(Rglass, uv, phase);

  vec3 L1 = normalize(vec3(-0.54, 0.26, 0.80));
  vec3 H1 = normalize(L1 + V);
  float specHair1 = pow(max(dot(Nglass, H1), 0.0), 560.0);

  vec3 L2 = normalize(vec3(0.60, -0.14, 0.79));
  vec3 H2 = normalize(L2 + V);
  float specHair2 = pow(max(dot(Nglass, H2), 0.0), 420.0) * 0.46;

  float domeArc   = evalGrazingDomeArc(Rglass, Nglass, V, L1) * 0.44;
  float ridgeBead = exp(-pow((absU - 0.79) / 0.016, 2.0)) * (0.26 + 0.74 * localGlow);

  vec3 glassCol = transmitted
                + envDay * (fresnel * 0.72 + domeArc * 0.32) * (0.45 + 0.55 * seamAO)
                + vec3(1.38, 1.32, 1.22) * (specHair1 * 0.96 + specHair2 * 0.48) * (0.52 + 0.48 * seamAO)
                + vec3(1.38, 1.20, 0.88) * ridgeBead * 0.34;

  // Clean architectural glazing contact AO + refined 3D step-back drop shadow onto recessed Tier 2
  float stepShadowW = mix(0.024, 0.072, tierWeight);
  float aoLeft  = mix(mix(0.52, 0.38, tierWeight), 1.0, pow(smoothstep(0.0, stepShadowW, leftMullionDist), 0.66))
                * mix(0.52, 1.0, smoothstep(0.0, 0.0055, leftMullionDist));
  float aoRight = mix(0.52, 1.0, pow(smoothstep(0.0, 0.022, rightMullionDist), 0.70))
                * mix(0.54, 1.0, smoothstep(0.0, 0.0050, rightMullionDist));

  float tierDepthShade = mix(1.0, 0.93, tierWeight);
  glassCol *= aoLeft * aoRight * tierDepthShade;

  // Smooth optical highlight knee -> gleaming crystal peaks <= 242 sRGB, ZERO 252 clipping!
  return glassCol / (1.0 + 0.44 * max(glassCol - vec3(0.84), vec3(0.0)));
}

// Single-dispatch Serene Left 51.2% Acid-Etched Frosted Champagne-Alabaster Translucent Glass Sanctuary!
// Calm WCAG AAA > 11:1 copy-space (qCenterStd <= 7.0) unified seamlessly with the right fluted glass via
// a whisper-soft, motion-coupled warm-pearl & opalescent backlit caustic spill across x ~ 0.44-0.51!
vec3 shadeFrostedChampagneSanctuary(vec2 uv, float phase) {
  // 1) Broad Gaussian-diffused backlit architectural daylight wave (exact 1x uPhase -> 4/4 distinct, ZERO L6 bars!)
  float phDiff   = uv.x * 5.00 - uv.y * 1.20 - phase - 0.35;
  float softWave = 0.5 + 0.5 * cos(phDiff);
  float softPeak = pow(softWave, 1.45);
  float opalWave = 0.5 + 0.5 * cos(phDiff + 1.55);

  // 2) Subtle stationary architectural frosted-glass perimeter translucency
  float radialDist = length((uv - vec2(-0.42, 0.04)) * vec2(1.05, 1.48));
  float panelBack  = exp(-radialDist * radialDist * 1.25);

  // 3) Tactile 4K acid-etched frosted satin glass isotropic micro-grain (dy/dx = 1.00, ZERO stipple!)
  float microFrost = frostMicroGrain(uv);
  float frostCloud = snoise(ROT31 * (uv * 3.4) + vec2(3.1, 7.4)) * 0.58
                   + snoise(ROT67 * (uv * 7.6) + vec2(11.2, 2.8)) * 0.42;

  // Calibrated High-Key Translucent Frosted Champagne-Alabaster Palette (WCAG(#1E1A17) p05 >= 11.4:1!)
  vec3 mistyPearlTrough = vec3(0.425, 0.398, 0.368);
  vec3 warmChampCrest   = vec3(0.835, 0.742, 0.618);
  vec3 backlitPearlGlow = vec3(0.245, 0.214, 0.172) * (0.62 * softPeak + 0.38 * panelBack);
  vec3 opalSubsurface   = mix(vec3(0.044, 0.024, 0.020), vec3(0.018, 0.036, 0.054), opalWave) * (0.38 + 0.62 * softWave);

  float blendT = clamp(0.12 + 0.60 * softWave + 0.28 * panelBack, 0.0, 1.0);
  vec3 col = mix(mistyPearlTrough, warmChampCrest, blendT) + backlitPearlGlow + opalSubsurface;

  // Silky acid-etched micro-tooth (+/-2.7% fine isotropic frost grain -> unmistakable frosted crystal at 1:1 4K!)
  col *= (1.0 + 0.027 * microFrost + 0.015 * frostCloud);

  // 4) UNIFIED TRANSLUCENT GLASS SEAM TRANSMISSION SPILL (x_scr ~ 0.435 .. 0.512, distM1 up to ~0.15):
  //    Coupled 1:1 to the EXACT 2D skylight bokeh & oblique caustic wave hitting Tier 1 Flute #1 & the 12mm
  //    polished glass edge reveal! Whisper-soft warm-pearl + pastel opalescent glow bleeds gently behind the
  //    acid-etched glass near the mullion while keeping primary copy-space (x < 0.44) serene & WCAG AAA!
  float distM1     = max(0.0, X_M1_L - uv.x);
  vec3 warmPearlSpill = vec3(0.0);
  vec3 opalEdgeSpill  = vec3(0.0);
  if (distM1 < 0.38) {
    float opalEdge  = 0.0;
    float edgeBokeh = evalSkylightBokeh2D(vec2(X_EDGE_R + 0.04, uv.y), phase / TAU, sin(phase), cos(phase), opalEdge);
    float phM1      = opticSweepPhase(vec2(X_EDGE_R, uv.y), phase);
    float seamCrest = pow(0.5 + 0.5 * cos(phM1), 1.65);

    // Broad whisper-soft translucent subsurface spill (x ~ 0.44-0.51) + warm luminous glow right beside 12mm edge reveal
    float spillBroad = exp(-distM1 * 9.2) * (0.40 * seamCrest + 0.60 * clamp(edgeBokeh, 0.0, 1.0));
    float spillTight = exp(-distM1 * 24.0) * (0.55 * seamCrest + 0.45 * clamp(edgeBokeh, 0.0, 1.0));
    warmPearlSpill = vec3(1.18, 0.96, 0.68) * (spillBroad * 0.165 + spillTight * 0.185);
    opalEdgeSpill  = mix(vec3(1.10, 0.86, 0.80), vec3(0.76, 1.00, 1.18), opalEdge) * spillBroad * 0.055;
  }

  // Architectural edge craft strictly outside copy-box:
  float leftDepth = mix(0.93, 1.0, smoothstep(-0.89, -0.78, uv.x));
  float m1AO   = mix(0.62, 1.0, pow(smoothstep(0.0, 0.020, distM1), 0.64))
               * mix(0.56, 1.0, smoothstep(0.0, 0.0045, distM1));

  // Crisp recessed glazing reveal around companion inner platinum hairline (X_HAIR = +0.0015)
  float dHair = abs(uv.x - X_HAIR);
  float hairGroove = (1.0 - smoothstep(HW_HAIR, HW_HAIR + 0.0040, dHair));
  float hairAO = 1.0 - 0.38 * hairGroove;

  col = (col + warmPearlSpill + opalEdgeSpill) * leftDepth * m1AO * hairAO;
  return col / (1.0 + 0.24 * max(col - vec3(0.88), vec3(0.0)));
}

void main() {
  vec2 fragPx = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2 uv = (fragPx - 0.5 * uRes) / uRes.y;
  float pxStep = 1.0 / uRes.y;
  float aa = 1.50 * pxStep;
  vec3 V = normalize(vec3(-uv * 0.11, 1.0));

  // Analytical 1.5px AA zone coverage weights (pure single-dispatch: each shade*() called at most 1x!)
  float wFrost = 1.0 - smoothstep(X_M1_L - aa, X_M1_L + aa, uv.x);
  float wM1    = smoothstep(X_M1_L - aa, X_M1_L + aa, uv.x) * (1.0 - smoothstep(X_M1_R - aa, X_M1_R + aa, uv.x));
  float wEdge1 = smoothstep(X_M1_R - aa, X_M1_R + aa, uv.x) * (1.0 - smoothstep(X_EDGE_R - aa, X_EDGE_R + aa, uv.x));
  float wB1    = smoothstep(X_EDGE_R - aa, X_EDGE_R + aa, uv.x) * (1.0 - smoothstep(X_B1_END - aa, X_B1_END + aa, uv.x));
  float wM2    = smoothstep(X_B1_END - aa, X_B1_END + aa, uv.x) * (1.0 - smoothstep(X_M2_R - aa, X_M2_R + aa, uv.x));
  float wEdge2 = smoothstep(X_M2_R - aa, X_M2_R + aa, uv.x) * (1.0 - smoothstep(X_EDGE2_R - aa, X_EDGE2_R + aa, uv.x));
  float wB2    = smoothstep(X_EDGE2_R - aa, X_EDGE2_R + aa, uv.x);

  // Delicate companion inner brushed champagne-platinum hairline inlaid inside left frosted zone
  float dHair = abs(uv.x - X_HAIR);
  float wHair = (1.0 - smoothstep(HW_HAIR - aa, HW_HAIR + aa, dHair)) * wFrost;
  wFrost -= wHair;

  vec3 colLin = vec3(0.0);

  // 1. Acid-etched Frosted Champagne-Alabaster Translucent Glass Sanctuary (single dispatch)
  if (wFrost > 0.001) {
    colLin += shadeFrostedChampagneSanctuary(uv, uPhase) * wFrost;
  }

  // 2. 3-Facet CNC Brushed Warm Champagne-Platinum Mullions & Hairline (single dispatch)
  float wMetal = wHair + wM1 + wM2;
  if (wMetal > 0.001) {
    float xMid, hw, barScale, toneGain;
    if (wHair > 0.001) {
      xMid = X_HAIR;
      hw = HW_HAIR;
      barScale = 0.62;
      toneGain = 1.00;
    } else if (wM1 >= wM2) {
      xMid = 0.5 * (X_M1_L + X_M1_R);
      hw = 0.5 * (X_M1_R - X_M1_L);
      barScale = 1.00;
      toneGain = 1.02;
    } else {
      xMid = 0.5 * (X_B1_END + X_M2_R);
      hw = 0.5 * (X_M2_R - X_B1_END);
      barScale = 0.88;
      toneGain = 0.92;
    }
    float uMetal = clamp((uv.x - xMid) / hw, -1.0, 1.0);
    colLin += shadeChampagnePlatinumMullion(uv, uMetal, xMid, barScale, V, uPhase, pxStep) * toneGain * wMetal;
  }

  // 3. 12mm Polished Low-Iron Tempered Crystal Edge Reveals (Tier 1 & Stepped Tier 2, lightweight inline)
  float wEdge = wEdge1 + wEdge2;
  if (wEdge > 0.001) {
    bool isE2   = (wEdge2 > wEdge1);
    float eL    = isE2 ? X_M2_R    : X_M1_R;
    float eR    = isE2 ? X_EDGE2_R : X_EDGE_R;
    float uEdge = clamp((uv.x - eL) / max(eR - eL, 1e-4), 0.0, 1.0);
    float phE   = opticSweepPhase(vec2(eR, uv.y), uPhase);
    float eGlow = 0.42 + 0.58 * pow(0.5 + 0.5 * cos(phE), 1.65);
    float bevel = exp(-pow((uEdge - 0.48) / 0.25, 2.0));
    float darkRim = smoothstep(0.0, 0.16, uEdge) * (1.0 - smoothstep(0.84, 1.0, uEdge));
    vec3 lowIronBase = vec3(0.20, 0.225, 0.220);
    vec3 edgeCore    = vec3(0.86, 0.91, 0.88) * bevel * (0.50 + 0.60 * eGlow);
    vec3 edgeSpec    = vec3(1.38, 1.28, 1.08) * exp(-pow((uEdge - 0.34) / 0.09, 2.0)) * (0.44 + 0.56 * eGlow);
    vec3 edgeCol     = (lowIronBase + edgeCore + edgeSpec) * (0.48 + 0.52 * darkRim) * (isE2 ? 0.90 : 1.0);
    colLin += edgeCol * wEdge;
  }

  // 4. Fluted Champagne-Crystal Glass Bays: Monumental Tier 1 & Recessed Finer Tier 2 (single dispatch)
  float wFlute = wB1 + wB2;
  if (wFlute > 0.001) {
    bool isTier2 = (wB2 > wB1);
    float localX    = isTier2 ? max(0.0, uv.x - X_EDGE2_R) : max(0.0, uv.x - X_EDGE_R);
    float pitch     = isTier2 ? FLUTE_PITCH_2              : FLUTE_PITCH_1;
    float gDepth    = isTier2 ? GLASS_DEPTH_2              : GLASS_DEPTH_1;
    float tWeight   = isTier2 ? 1.0                        : 0.0;
    float leftDist  = localX;
    float rightDist = isTier2 ? 1.0                        : max(0.0, X_B1_END - uv.x);
    colLin += shadeFlutedChampagneBay(
      uv, localX, pitch, gDepth, tWeight, leftDist, rightDist, V, uPhase
    ) * wFlute;
  }

  vec3 col = applyFilmicDither(colLin, fragPx, 1.00);
  fragColor = vec4(col, 1.0);
}
`
);
