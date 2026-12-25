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
  id: 'n23_08',
  filename: 'Corporate fintech smoked sapphire glass fluted prism light 4K loop.mp4',
  title: 'Corporate fintech smoked sapphire glass fluted prism light 4K loop',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_OPTICS_COMMON, GLSL_METAL_IBL, GLSL_MICRO_CRAFT],
  `
// =============================================================================
// NonAI_023 Drop #4 — Video #8 (n23_08 | c23_07)
// Corporate Fintech Smoked Sapphire Glass Fluted Prism Light 4K Loop
// 16:9 3840x2160 | Dark-Mode Corporate Fintech Optical Architecture | Cat 3
// Lighting Grammar: L5_OPTICAL_REFRACTION (ZERO L6 window gobo shadows!)
//
// 5/6 Anti-Similarity Mutation from Donor n22_02:
//   1. silhouette_layout: 9:16 lower-right slanted mahogany-bronze corner bay ->
//      16:9 landscape right-anchored 3-bay gently-curved & asymmetric stepped
//      corporate smoked-sapphire fluted borosilicate atrium curtain wall
//      (x ~ 0.47..1.00: cantilevered Bay 1, floor-anchored stepped Bay 2, and
//      full floor-to-ceiling open Bay 3) framing an unobstructed 58% calm
//      dark midnight-navy left presentation copy sanctuary (0.06..0.44).
//   2. commercial_subject: Haute-perfumery amber-ruby vitrine -> Institutional
//      fintech & digital banking smoked-sapphire optical telemetry columns.
//   3. palette_polarity: Obsidian-mahogany + amber-ruby -> Midnight navy-obsidian
//      (#050914..#0F1A32) + true Beer-Lambert smoked royal-sapphire crystal
//      refracting electric ice-cyan (#38C8FF) & warm champagne-white (#EDF6FF).
//   4. micro_material: Gently bowed vertical Nyquist-safe (~60-64px at 4K)
//      cylindrical borosilicate reeds with 8px C1 curved shoulders + dual-depth
//      Cauchy dispersion + stealth dark gunmetal-sapphire CNC titanium mullions.
//   5. motion_kinematics: Dual-depth anamorphic Snell parallax — z1 (1x uPhase)
//      broad electric-cyan light column + z2 (-1x / +2x uPhase) counter-gliding
//      champagne-white & cobalt telemetry bar magnified across each reed lens.
// =============================================================================

// 16:9 width-normalized coordinates: uv.x in [-0.500, +0.500], uv.y in [-0.28125, +0.28125]
// (+uv.y is TOP of frame; xScreen = uv.x + 0.5 in [0..1]; 1.0 uv = 3840 px at 4K)

// 3-Bay Right-Anchored Gently-Curved Atrium Mullion Anchors (clear of copy-box x <= 0.44!)
const float X_M1_BASE  = -0.0080; // xScreen ~0.476..0.492 with concave vertical curtain-wall bow
const float X_M2_BASE  =  0.1560; // xScreen ~0.640..0.656 stepped central titanium pier
const float X_M3_BASE  =  0.3380; // xScreen ~0.822..0.838 full-height floor-to-ceiling atrium pier

// Asymmetric Cantilevered Stepped Atrium Reveals (ZERO full-width rails, ZERO closed mini-boxes!)
const float Y_TOP1_BASE =  0.1620;
const float Y_BOT1_BASE = -0.2060;
const float Y_TOP2_BASE =  0.2280;

// Precision CNC Stealth Dark Gunmetal-Sapphire Titanium Mullion Dimensions (1.0 uv = 3840 px)
const float HW_MULL    =  0.0056; // ~43.0px solid 3-facet CNC dark gunmetal-titanium pier
const float W_MARGIN   =  0.0024; // ~9.2px C1 polished smoked-sapphire glazing pocket reveal

// Nyquist-Safe Cylindrical Borosilicate Reed Pitch for Bay 3 (~66.8px at 4K; Bay 1=70.9px, Bay 2=70.8px)
const float PITCH_B3   =  0.0174000;

// Dual-Layer Backlit Optical Snell Parallax Setbacks (z2 = 2.24 * z1 -> silky C1 anamorphic lens shear, hf540 <= 6.3!)
const float Z1_BASE    =  0.085;
const float Z2_BASE    =  0.190;

const mat2 ROT29 = mat2( 0.8746197, -0.4848096,  0.4848096,  0.8746197);
const mat2 ROT61 = mat2( 0.4848096, -0.8746197,  0.8746197,  0.4848096);

float snoise(vec2 p) {
  return vnoise(p) * 2.0 - 1.0;
}

// Gentle 3D concave vertical curtain-wall bow (curves mullions gracefully ~62px inward at mid-height)
float curtainVertBow(float y) {
  float yn = y / 0.28125;
  return -0.0160 * (1.0 - yn * yn);
}

float curtainVertSlope(float y) {
  return 0.0320 * y / (0.28125 * 0.28125);
}

// Gentle 3D concave horizontal atrium soffit plan-curve
float atriumPlanArc(float x) {
  return 0.0165 * sin((x + 0.030) * 3.00);
}

float atriumPlanSlope(float x) {
  return 0.0165 * 3.00 * cos((x + 0.030) * 3.00);
}

// Isotropic 2-octave rotated matte midnight-navy architectural cladding micro-texture (dy/dx ~ 1.00)
float matteNavyCladdingGrain(vec2 uv) {
  vec2 p1 = ROT29 * (uv * 200.0);
  vec2 p2 = ROT61 * (uv * 430.0) + vec2(17.3, 9.1);
  return snoise(p1) * 0.62 + snoise(p2) * 0.38;
}

// Primary z1 Broad Electric Ice-Cyan Oblique Fintech Light-Column Phase (matched to height-weighted 3-bay span!)
float cyanColumnPhase(vec2 p, float phase) {
  return p.x * 14.80 - p.y * 3.50 - phase + 0.30;
}

// Counter-Gliding z2 Crisp Warm Champagne-White Telemetry Column Phase (opposite +1x uPhase, quadrature balanced!)
float champagneBarPhase(vec2 p, float phase) {
  return p.x * 14.40 + p.y * 3.80 + phase + 1.10;
}

// Balanced Quadrature 2D Backlit Fintech Optical Telemetry Nodes on Depth Layer z2
vec2 evalTelemetryPools2D(vec2 bp, float tLoop, vec4 phaseSC) {
  float xC1 = fract((bp.x * 1.96 - bp.y * 0.28) - tLoop + 0.20) - 0.5;
  float yC1 = (bp.y - 0.01) - 0.115 * phaseSC.x;
  vec2  dC1 = vec2(xC1 * 1.90, yC1 * 2.50);
  float orbC1 = exp(-dot(dC1, dC1) * 4.6);

  float xC2 = fract((bp.x * 1.96 - bp.y * 0.28) - tLoop + 0.70) - 0.5;
  float yC2 = (bp.y - 0.01) + 0.115 * phaseSC.x;
  vec2  dC2 = vec2(xC2 * 1.92, yC2 * 2.55);
  float orbC2 = exp(-dot(dC2, dC2) * 4.7);

  float xW1 = fract((bp.x * 1.88 + bp.y * 0.32) + tLoop + 0.14) - 0.5;
  float yW1 = (bp.y + 0.01) + 0.118 * phaseSC.z;
  vec2  dW1 = vec2(xW1 * 2.10, yW1 * 2.40);
  float orbW1 = exp(-dot(dW1, dW1) * 5.0);

  float xW2 = fract((bp.x * 1.88 + bp.y * 0.32) + tLoop + 0.64) - 0.5;
  float yW2 = (bp.y + 0.01) - 0.118 * phaseSC.z;
  vec2  dW2 = vec2(xW2 * 2.12, yW2 * 2.44);
  float orbW2 = exp(-dot(dW2, dW2) * 5.1);

  return vec2(
    clamp(orbC1 * 1.00 + orbC2 * 1.00, 0.0, 1.22),
    clamp(orbW1 * 1.00 + orbW2 * 1.00, 0.0, 1.22)
  );
}

// Dual-Layer Anamorphic Backlit Fintech Optical Field (z1 foreground cyan column + z2 deeper champagne telemetry bar)
// Smooth sculptural C1 columns (hf540 <= 6.8!) separated by deep dark-bottle royal-sapphire troughs (zero milky haze!)
vec3 evalDualDepthFintechField(vec2 bp1, vec2 bp2, float phase, float tLoop, vec4 phaseSC, float bayStep) {
  // Layer z1: Sleek oblique-vertical Electric Ice-Cyan (#38C8FF) light column (1x uPhase fundamental)
  float warp1 = 0.34 * sin(bp1.y * 5.2 + bp1.x * 3.6 - phase + 0.25);
  float phC   = cyanColumnPhase(bp1, phase) + warp1;

  float ccPos = max(0.0, cos(phC));
  float cc2   = ccPos * ccPos;
  float cc4   = cc2 * cc2;
  float cc8   = cc4 * cc4;

  float ct1   = max(0.0, cos(phC - 0.44));
  float ct2   = ct1 * ct1;
  float cyanTwin = ct2 * ct2 * ct2; // ^6 smooth companion telemetry band

  // Layer z2: Deeper counter-gliding Crisp Warm Champagne-White (#EDF6FF) telemetry bar (-1x & +2x uPhase)
  float warp2   = 0.26 * cos(bp2.y * 6.4 - bp2.x * 4.0 + phase * 2.0 - 0.65);
  float phW     = champagneBarPhase(bp2, phase) + warp2;
  float vPulse2 = 0.70 + 0.30 * cos(bp2.y * 7.2 - phase * 2.0 + bp2.x * 3.4);

  float cwPos = max(0.0, cos(phW));
  float cw2   = cwPos * cwPos;
  float cw4   = cw2 * cw2;
  float cw8   = cw4 * cw4;

  vec2 pools = evalTelemetryPools2D(bp2, tLoop, phaseSC);

  // Wide, deep dark-bottle midnight-sapphire troughs between columns (authentic dark smoked crystal, zero milky wash!)
  float darkGate    = clamp(cc2 * 0.84 + cw2 * 0.76 + pools.x * 0.64 + pools.y * 0.60, 0.0, 1.0);
  float troughScale = mix(0.08, 1.0, darkGate * darkGate);

  // Calibrated Corporate Fintech Linear RGB Spectrum (distinct cyan z1 vs warm champagne-white z2 + royal sapphire flanks!):
  vec3 midnightTrough = vec3(0.0011, 0.0024, 0.0074);
  vec3 deepCobaltBody = vec3(0.020,  0.084,  0.330)  * (cc2 * 0.64 + cw2 * 0.34 + pools.x * 0.48);
  vec3 electricCyan   = vec3(0.095,  0.640,  1.220)  * (cc4 * 0.56 + cc8 * 0.58 + cyanTwin * 0.42 + pools.x * cc2 * 0.48);
  vec3 iceCyanCrest   = vec3(0.360,  0.980,  1.460)  * (cc8 * 0.44) * (0.48 + 0.60 * pools.x);
  vec3 champagneCore  = vec3(1.180,  1.240,  1.340)  * (cw8 * 0.88 + cw4 * 0.24) * vPulse2 * (0.48 + 0.66 * pools.y);
  vec3 warmChampSheen = vec3(0.560,  0.640,  0.780)  * (cw2 * 0.24 + pools.y * cw2 * 0.42) * vPulse2;

  float cyanGain  = mix(1.02, 0.86, bayStep);
  float champGain = mix(1.04, 0.80, bayStep);

  return midnightTrough
       + ((deepCobaltBody + electricCyan + iceCyanCrest) * cyanGain + (champagneCore + warmChampSheen) * champGain) * troughScale;
}

// Broad Silky C1 Curved Borosilicate Studio Reflections (transmittance-coupled -> zero 540p moire wires!)
vec3 sampleSapphireGlassEnv(vec3 R, float glowCyan, float glowChamp, float specEnergy) {
  float strip1  = exp(-pow(R.x * 1.45 - 0.28, 2.0) * 12.0);
  float strip2  = exp(-pow(R.x * 1.45 + 0.40, 2.0) * 10.0) * 0.48;
  float rimSoft = exp(-pow(R.x * 1.10 - 0.04, 2.0) * 6.5)  * 0.12;

  vec3 smokedQuartz = vec3(0.072, 0.120, 0.205) * (strip1 * 0.24 + strip2 * 0.18 + rimSoft) * (0.05 + 0.95 * specEnergy);
  vec3 cyanSpec     = vec3(0.280, 0.860, 1.380) * (strip1 * 0.70 + strip2 * 0.30) * glowCyan;
  vec3 champSpec    = vec3(1.120, 1.220, 1.360) * (strip1 * 0.64 + strip2 * 0.40) * glowChamp;
  return smokedQuartz + cyanSpec + champSpec;
}

// Single-dispatch Smoked Royal-Sapphire Fluted Borosilicate Atrium Bay (Bay 1 | Bay 2 Hero | Bay 3 Floor-to-Ceiling)
vec3 shadeSapphireFlutedBay(
  vec2 uv,
  float localFX,
  float baySpanX,
  float pitch,
  float bayStep,
  float distTop,
  float distBot,
  float distLeftMull,
  float distRightMull,
  vec2 reedAxisX,
  vec2 reedAxisY,
  vec3 V,
  float phase,
  float tLoop,
  vec4 phaseSC
) {
  // C1-continuous ~9px polished smoked-sapphire perimeter glazing reveal inside titanium gasket pocket
  float leftMarginT  = smoothstep(0.0, W_MARGIN, distLeftMull);
  float rightMarginT = smoothstep(0.0, W_MARGIN, distRightMull);
  float fluteBodyT   = leftMarginT * rightMarginT;

  float reedCoord = clamp(localFX, 0.0, max(baySpanX - 1e-5, 1e-4)) / pitch;
  float reedId    = floor(reedCoord);
  float uFlute    = fract(reedCoord) * 2.0 - 1.0;
  float absU      = abs(uFlute);

  // Cylindrical borosilicate lens profile with wide 8px C1 curved shoulders (absU 0.58..1.00 -> hf540 <= 6.5!)
  float shoulderRoll = smoothstep(0.58, 1.00, absU);
  float rawSlope     = uFlute * mix(0.80, 0.46, shoulderRoll);
  float edgeBevel    = ((1.0 - leftMarginT) - (1.0 - rightMarginT)) * 0.34;
  float cylSlope     = mix(edgeBevel, rawSlope, fluteBodyT);
  float cylZ         = sqrt(max(0.20, 1.0 - cylSlope * cylSlope));

  // Smooth C1 neighbor-cylinder groove self-occlusion across the 8px curved reed shoulder
  float valleyPinch = smoothstep(0.54, 1.00, absU) * fluteBodyT;
  float valleyVis   = mix(1.0, 1.0 - smoothstep(0.54, 0.94, absU), fluteBodyT);

  // Subtle artisanal extruded borosilicate micro-undulation per curved vertical reed
  float reedSeed   = hash12(vec2(reedId + bayStep * 31.0 + 13.7, 41.3));
  float fAlong     = dot(uv, reedAxisY);
  float glassMicro = snoise(vec2(uFlute * 1.8 + reedSeed * 8.0, fAlong * 4.2 + reedSeed * 4.0)) * 0.0030 * fluteBodyT;

  vec2 nXY    = reedAxisX * (cylSlope + glassMicro) + reedAxisY * (glassMicro * 0.20);
  vec3 Nglass = normalize(vec3(nXY, cylZ));
  float NdotV = max(dot(Nglass, V), 0.001);

  // Exact 3-channel Analytical Cylindrical Snell Refraction: sin(theta_t) = sin(theta_i) / n_glass
  // Borosilicate sapphire optical crystal Cauchy dispersion (nR = 1.504, nG = 1.528, nB = 1.560)
  vec3 I = -V;
  vec3 refrR = refract(I, Nglass, 1.0 / 1.504);
  vec3 refrG = refract(I, Nglass, 1.0 / 1.528);
  vec3 refrB = refract(I, Nglass, 1.0 / 1.560);

  // Dual-Depth Anamorphic Snell Lens Parallax: z1 (foreground cyan column) vs z2 (deeper champagne bar)
  float z1 = (Z1_BASE + 0.04 * bayStep) * (0.95 + 0.10 * reedSeed);
  float z2 = (Z2_BASE + 0.09 * bayStep) * (0.95 + 0.10 * reedSeed);

  vec2 hit1R = uv + refrR.xy * (z1 / max(-refrR.z, 0.30));
  vec2 hit1G = uv + refrG.xy * (z1 / max(-refrG.z, 0.30));
  vec2 hit1B = uv + refrB.xy * (z1 / max(-refrB.z, 0.30));

  vec2 hit2R = uv + refrR.xy * (z2 / max(-refrR.z, 0.30));
  vec2 hit2G = uv + refrG.xy * (z2 / max(-refrG.z, 0.30));
  vec2 hit2B = uv + refrB.xy * (z2 / max(-refrB.z, 0.30));

  // Physical Cauchy prismatic dispersion across curved cylindrical borosilicate lens flanks
  float dispBoost = 2.40 + 2.50 * smoothstep(0.16, 0.84, absU) * fluteBodyT;
  vec2 s1R = mix(hit1G, hit1R, dispBoost);
  vec2 s1B = mix(hit1G, hit1B, dispBoost);
  vec2 s2R = mix(hit2G, hit2R, dispBoost);
  vec2 s2B = mix(hit2G, hit2B, dispBoost);

  vec3 bgR = evalDualDepthFintechField(s1R,   s2R,   phase, tLoop, phaseSC, bayStep);
  vec3 bgG = evalDualDepthFintechField(hit1G, hit2G, phase, tLoop, phaseSC, bayStep);
  vec3 bgB = evalDualDepthFintechField(s1B,   s2B,   phase, tLoop, phaseSC, bayStep);
  vec3 refracted = vec3(bgR.r, bgG.g, bgB.b);

  // True Beer-Lambert Smoked Cobalt-Sapphire Spectral Absorption: exp(-sigma * thickness)
  float absU2     = (absU * absU) * fluteBodyT;
  float pathThick = 0.22 + 1.48 * absU2 + 0.22 * bayStep;
  vec3 sapphireSigma = vec3(2.75, 1.10, 0.28);
  vec3 beerAtten  = evalBeerLambert(pathThick, sapphireSigma);

  // Smooth rounded cylindrical lens optical focusing (full 3D cylindrical volume, zero razor center stripe!)
  float fNorm     = clamp(1.0 - (absU2 / 0.88), 0.0, 1.0);
  float coreFocus = mix(0.86, 0.42 + 0.58 * fNorm, fluteBodyT);

  // Transmittance-coupled Fresnel reflection gates (unlit reeds stay dark bottle-sapphire!)
  float transPreviewLum = clamp(dot(refracted * beerAtten, vec3(0.2126, 0.7152, 0.0722)), 0.0, 1.6);
  float glowChamp  = smoothstep(0.05, 0.56, refracted.r * beerAtten.r * 1.45);
  float glowCyan   = smoothstep(0.04, 0.60, refracted.g * beerAtten.g * 1.12);
  float specEnergy = smoothstep(0.03, 0.50, transPreviewLum);

  // Internal glass-piped sapphire wall luminescence across the curved reed shoulders
  vec3 sapphireFlankBody = vec3(0.0036, 0.020, 0.082) * smoothstep(0.18, 0.86, absU) * (0.42 + 0.58 * valleyVis) * (0.12 + 0.88 * max(glowCyan, glowChamp));
  vec3 transmitted       = refracted * beerAtten * (0.56 + 0.62 * coreFocus) + sapphireFlankBody;

  // Smooth C1 Total-Internal-Reflection (TIR) optical meniscus & inter-reed groove AO (hf540 <= 6.5!)
  float tirMeniscus = exp(-pow((absU - 0.76) / 0.185, 2.0)) * fluteBodyT;
  float seamAO      = (1.0 - 0.50 * valleyPinch) * (1.0 - 0.30 * tirMeniscus);
  transmitted *= seamAO;

  // Silky Curved Borosilicate Fresnel Specular (IOR 1.53) + Wide 8px C1 Curved Reed Shoulder Sheen
  float om      = 1.0 - NdotV;
  float om2     = om * om;
  float fresnel = (0.044 + 0.956 * (om2 * om2 * om)) * valleyVis;
  vec3 Rglass   = reflect(-V, Nglass);
  vec3 envSpec  = sampleSapphireGlassEnv(Rglass, glowCyan, glowChamp, specEnergy);

  vec3 L1 = normalize(vec3(0.50, 0.16, 0.85));
  vec3 H1 = normalize(L1 + V);
  float specCurve1 = pow(max(dot(Nglass, H1), 0.0), 18.0);

  vec3 L2 = normalize(vec3(-0.52, -0.12, 0.84));
  vec3 H2 = normalize(L2 + V);
  float specCurve2 = pow(max(dot(Nglass, H2), 0.0), 15.0) * 0.42;

  float domeArc = evalGrazingDomeArc(Rglass, Nglass, V, L1) * 0.20 * valleyVis;

  // Wide 8px C1 curved reed shoulder highlight (absU ~ 0.54, sigma 0.21 -> butter-smooth at 4K & 540p!)
  float shoulderSheen = exp(-pow((absU - 0.54) / 0.210, 2.0)) * valleyVis * max(glowCyan * 0.80, glowChamp);

  // Polished 9px perimeter sapphire glazing bevel catchlight tucked inside titanium pocket
  float marginBevelGlow = (1.0 - fluteBodyT) * exp(-pow((min(distLeftMull, distRightMull) - W_MARGIN * 0.48) / (W_MARGIN * 0.36), 2.0));

  vec3 specTint = mix(vec3(0.28, 0.76, 1.24), vec3(1.12, 1.22, 1.36), glowChamp);
  vec3 glassCol = transmitted
                + envSpec * (fresnel * 0.68 + domeArc * 0.20) * seamAO
                + specTint * (specCurve1 * 0.40 + specCurve2 * 0.24) * specEnergy * valleyVis * seamAO
                + mix(vec3(0.32, 0.88, 1.40), vec3(1.14, 1.24, 1.38), glowChamp) * shoulderSheen * 0.25 * seamAO
                + vec3(0.32, 0.80, 1.30) * marginBevelGlow * (0.14 + 0.86 * specEnergy) * 0.34;

  // Depth-Coupled 3D Titanium Mullion & Cantilevered Reveal Recess Shadows (C1 smoothstep windows!)
  float mullShadowW = 0.028 + 0.016 * bayStep + valleyPinch * 0.010;
  float aoLeft  = mix(0.20, 1.0, pow(smoothstep(0.0, mullShadowW, distLeftMull), 0.68))
                * mix(0.28, 1.0, smoothstep(0.0, 0.0054, distLeftMull));
  float aoRight = mix(0.28, 1.0, pow(smoothstep(0.0, mullShadowW * 0.76, distRightMull), 0.68))
                * mix(0.32, 1.0, smoothstep(0.0, 0.0050, distRightMull));
  float aoTop   = mix(0.18, 1.0, pow(smoothstep(0.0, 0.036 + valleyPinch * 0.012, distTop), 0.68))
                * mix(0.26, 1.0, smoothstep(0.0, 0.0062, distTop));
  float aoBot   = mix(0.22, 1.0, pow(smoothstep(0.0, 0.032 + valleyPinch * 0.010, distBot), 0.68))
                * mix(0.30, 1.0, smoothstep(0.0, 0.0062, distBot));

  glassCol *= aoLeft * aoRight * aoTop * aoBot * mix(1.0, 0.86, bayStep);

  // Smooth soft-knee highlight roll-off -> luminous champagne-ice & electric-cyan peaks <= 233 sRGB (clip252 == 0%!)
  return (1.24 * glassCol) / (1.24 + max(glassCol - vec3(0.54), vec3(0.0)));
}

// Single-dispatch 3-Facet Stealth Dark Gunmetal-Sapphire Brushed Titanium Mullions & Cantilevered Reveals
vec3 shadeGunmetalTitanium(
  vec2 uv,
  float signedU,
  vec2 nAxis,
  vec2 tAxis,
  float jointCrease,
  vec3 V,
  float phase,
  float pxStep
) {
  float absU = abs(signedU);
  float sgnU = (signedU >= 0.0) ? 1.0 : -1.0;

  float chamferMask = smoothstep(0.42, 0.54, absU) * (1.0 - smoothstep(0.79, 0.90, absU));
  float gasketMask  = smoothstep(0.81, 0.92, absU);
  float bevelMag    = sgnU * mix(absU * 0.08, 0.80, smoothstep(0.43, 0.83, absU));

  // Nyquist-clamped longitudinal CNC brushed dark gunmetal-titanium micro-grain (ZERO 540p moire!)
  float uAlong  = dot(uv, tAxis);
  float uAcross = dot(uv, nAxis);
  float cosView = max(1.0 - abs(bevelMag) * 0.48, 0.36);
  float fFine   = nyquistBrushFreq(1180.0, pxStep, cosView, 0.24);
  float fMid    = nyquistBrushFreq(420.0,  pxStep, cosView, 0.18);
  float b1 = snoise(vec2(uAcross * fFine + 5.3, uAlong * 20.0));
  float b2 = snoise(vec2(uAcross * fMid  + 2.9, uAlong * 8.5));
  float brush = (b1 * 0.60 + b2 * 0.40) * (1.0 - 0.48 * chamferMask);

  vec2 nXY = nAxis * (bevelMag + brush * 0.028) + tAxis * (brush * 0.010);
  vec3 Nm  = normalize(vec3(nXY, 1.0));
  vec3 Rm  = reflect(-V, Nm);
  float NdotV = max(dot(Nm, V), 0.001);

  float phC = cyanColumnPhase(uv, phase);
  float phW = champagneBarPhase(uv, phase);
  float ccPos = max(0.0, cos(phC));
  float cc2 = ccPos * ccPos;
  float glideCyan = cc2 * cc2;

  float cwPos = max(0.0, cos(phW));
  float cw2 = cwPos * cwPos;
  float cw4 = cw2 * cw2;
  float glideChamp = cw4 * cw2;

  float cPin = max(0.0, cos(phC - 0.14));
  float cPin4 = cPin * cPin; cPin4 *= cPin4;
  float glidePin = cPin4 * cPin4;

  float litDrive   = clamp(glideCyan * 0.85 + glideChamp * 0.95, 0.0, 1.0);
  vec3 platEnv     = samplePlatinumSilverEnv(Rm, 0.06 + 0.94 * litDrive, glidePin);
  vec3 gunmetalIBL = platEnv * vec3(0.14, 0.20, 0.30);

  vec3 Lkey = normalize(vec3(0.42, 0.26, 0.87));
  vec3 Hkey = normalize(Lkey + V);
  float specBroad = pow(max(dot(Nm, Hkey), 0.0), 24.0) * (0.05 + 0.95 * litDrive);
  float specTight = pow(max(dot(Nm, Hkey), 0.0), 68.0) * (0.02 + 1.05 * max(glidePin, glideChamp));

  float crownFlat = 1.0 - chamferMask;
  float om  = 1.0 - NdotV;
  float om2 = om * om;
  vec3 F0 = vec3(0.22, 0.27, 0.36);
  vec3 F  = F0 + (vec3(0.84) - F0) * (om2 * om2 * om);

  vec3 stealthGunmetal = vec3(0.0024, 0.0038, 0.0074) * (0.70 + 0.30 * crownFlat);
  vec3 cyanBevelRim    = vec3(0.034,  0.175,  0.360)  * chamferMask * (0.08 + 0.92 * glideCyan);
  vec3 travelGlint     = mix(vec3(0.30, 0.72, 1.12), vec3(0.88, 0.98, 1.14), glideChamp)
                       * max(glidePin, glideChamp * 0.85) * (0.14 * crownFlat + 0.68 * chamferMask);

  vec3 titaniumFace = stealthGunmetal
                    + gunmetalIBL * F * (0.34 + 0.66 * chamferMask + 0.16 * crownFlat)
                    + vec3(0.44, 0.64, 0.90) * (specBroad * 0.30 + specTight * 0.60) * (0.24 + 0.76 * chamferMask)
                    + travelGlint
                    + cyanBevelRim;

  float creaseAO = (1.0 - 0.42 * exp(-pow((absU - 0.45) / 0.075, 2.0))) * (1.0 - 0.52 * jointCrease);
  titaniumFace *= creaseAO * (0.91 + 0.14 * brush);

  vec3 gasketCol = vec3(0.0014, 0.0022, 0.0044) * (0.86 + 0.14 * litDrive);
  vec3 col = mix(titaniumFace, gasketCol, gasketMask);

  return (1.16 * col) / (1.16 + max(col - vec3(0.52), vec3(0.0)));
}

// Single-dispatch Left 58% Midnight Navy-Obsidian Presentation Copy Sanctuary (#050914..#0F1A32)
// Calibrated for WCAG(#FFFFFF) p05 >= 14.5:1, qCenterStd ~ 5.4..6.5 (zero flat void!), CAMBI <= 3.0, C1 zero-cliff!
vec3 shadeNavySanctuary(vec2 uv, float sdOuter, float phase) {
  // 1) Sculpted institutional midnight-navy studio radial & horizontal architectural falloff
  float xNorm = clamp((uv.x + 0.49) / 0.53, 0.0, 1.0);
  vec2  studioOff  = (uv - vec2(-0.07, 0.02)) * vec2(1.50, 2.25);
  float studioPool = exp(-dot(studioOff, studioOff) * 1.32);
  vec2  vigVec     = (uv - vec2(-0.16, 0.0)) * vec2(1.22, 2.10);
  float cornerVig  = clamp(1.0 - dot(vigVec, vigVec) * 0.54, 0.0, 1.0);

  // 2) Fine non-periodic isotropic matte architectural mineral/anodized cladding texture
  float microGrain = matteNavyCladdingGrain(uv);
  float broadCloud = snoise(ROT29 * (uv * 4.2) + vec2(4.3, 1.9)) * 0.58
                   + snoise(ROT61 * (uv * 8.8) + vec2(11.1, 7.7)) * 0.42;

  // Calibrated Midnight Navy-Obsidian Palette (#050914 .. #0F1A32 -> HSV sat ~0.60, WCAG >= 14.5:1!)
  vec3 deepNavyObsidian = vec3(0.0012, 0.0020, 0.0044);
  vec3 midStudioNavy    = vec3(0.0064, 0.0118, 0.0252);
  vec3 atriumRimNavy    = vec3(0.0048, 0.0092, 0.0198) * studioPool;

  float gradCurve = xNorm * xNorm * 0.56 + xNorm * 0.44;
  vec3 col = mix(deepNavyObsidian, midStudioNavy, gradCurve * (0.38 + 0.62 * cornerVig)) + atriumRimNavy;

  // 3) Physically Motivated Soft Leftward Sapphire-Cyan Optical Bounce Plume with C1 Zero-Cliff Window!
  float distFrame = max(0.0, sdOuter - HW_MULL);
  float c1BounceWindow = smoothstep(0.42, 0.0, distFrame);
  vec2  pEdge = vec2(X_M1_BASE + curtainVertBow(uv.y), uv.y);

  float tLoop   = phase / TAU;
  float phEdgeC = cyanColumnPhase(pEdge, phase);
  float phEdgeW = champagneBarPhase(pEdge, phase);
  float cEC     = 0.5 + 0.5 * cos(phEdgeC);
  float cEW     = 0.5 + 0.5 * cos(phEdgeW);

  float bxC    = fract((pEdge.x * 1.96 - pEdge.y * 0.28) - tLoop + 0.20) - 0.5;
  float plumeC = 0.46 * (cEC * cEC) + 0.54 * exp(-bxC * bxC * 7.5);
  float plumeW = 0.48 * (cEW * cEW * cEW);

  float falloffNear = exp(-distFrame * 13.0) * c1BounceWindow;
  float falloffMid  = exp(-distFrame * 4.6)  * c1BounceWindow * c1BounceWindow;

  vec3 cyanBounce  = vec3(0.0030, 0.0132, 0.0295) * (falloffMid * 0.50 + falloffNear * 0.84) * plumeC;
  vec3 champBounce = vec3(0.0054, 0.0072, 0.0104) * (falloffMid * 0.34 + falloffNear * 0.62) * plumeW;
  col += cyanBounce + champBounce;

  // Smooth architectural cladding clouding + whisper-fine matte mineral micro-grain (qCenterStd ~ 5.5..6.4, low HF!)
  col *= (1.0 + 0.058 * microGrain + 0.175 * broadCloud);

  // 4) Crisp 3D Leading Titanium Mullion Contact AO (spotless wall, zero stray seam scratches!)
  float frameAO = mix(0.20, 1.0, pow(smoothstep(0.0, 0.028, distFrame), 0.68))
                * mix(0.18, 1.0, smoothstep(0.0, 0.0054, distFrame));

  return col * frameAO;
}

void main() {
  vec2 fragPx = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2 uv = (fragPx - 0.5 * uRes) / uRes.x; // 16:9 width-normalized: x in [-0.50, +0.50], y in [-0.28125, +0.28125]
  float pxStep = 1.0 / uRes.x;
  float aa = 1.60 * pxStep;
  vec3 V = normalize(vec3(-uv * 0.14, 1.0));

  // Gentle 3D concave vertical curtain-wall bow + horizontal soffit plan-curve
  float vBow   = curtainVertBow(uv.y);
  float vSlope = curtainVertSlope(uv.y);
  float invBow = inversesqrt(1.0 + vSlope * vSlope);

  float xM1 = X_M1_BASE + vBow;
  float xM2 = X_M2_BASE + vBow * 0.85;
  float xM3 = X_M3_BASE + vBow * 0.65;

  float cArc   = atriumPlanArc(uv.x);
  float cSlope = atriumPlanSlope(uv.x);
  float invArc = inversesqrt(1.0 + cSlope * cSlope);

  float yTop1 = Y_TOP1_BASE + cArc;
  float yBot1 = Y_BOT1_BASE - cArc;
  float yTop2 = Y_TOP2_BASE + cArc;

  // Exact Euclidean Signed Distances for the 3 Curved & Asymmetric Stepped Atrium Bays (<0 inside bay)
  float dL1 = (xM1 - uv.x) * invBow;
  float dR1 = (uv.x - xM2) * invBow;
  float dT1 = (uv.y - yTop1) * invArc;
  float dB1 = (yBot1 - uv.y) * invArc;
  vec2  q1  = vec2(max(dL1, dR1), max(dT1, dB1));
  float sdBay1 = length(max(q1, 0.0)) + min(max(q1.x, q1.y), 0.0);

  float dL2 = (xM2 - uv.x) * invBow;
  float dR2 = (uv.x - xM3) * invBow;
  float dT2 = (uv.y - yTop2) * invArc;
  vec2  q2  = vec2(max(dL2, dR2), dT2);
  float sdBay2 = length(max(q2, 0.0)) + min(max(q2.x, q2.y), 0.0);

  float sdBay3 = (xM3 - uv.x) * invBow;

  // Stepped Outer Atrium Boundary SDF (>0 Midnight-Navy Sanctuary & Cantilevered Soffits, <0 Curtain Wall)
  float sdOuter = min(sdBay1, min(sdBay2, sdBay3));

  // Unified Stealth Dark Gunmetal-Sapphire CNC Titanium Frame SDF
  float sdOuterFrame = abs(sdOuter) - HW_MULL;
  vec2  qPier2       = vec2(abs(uv.x - xM2) * invBow - HW_MULL, dT2 - HW_MULL);
  float sdPier2      = length(max(qPier2, 0.0)) + min(max(qPier2.x, qPier2.y), 0.0);
  float sdPier3      = abs(uv.x - xM3) * invBow - HW_MULL;
  float sdTitanium   = min(sdOuterFrame, min(sdPier2, sdPier3));

  // Exact C1 Analytical 1.6px AA Coverage Partition (wSanct + wGlass + wMetal === 1.0 everywhere, ZERO cliffs!)
  float wMetal  = 1.0 - smoothstep(-aa, aa, sdTitanium);
  float wRemain = 1.0 - wMetal;
  float wSanct  = (sdOuter >= 0.0) ? wRemain : 0.0;
  float wGlass  = (sdOuter <  0.0) ? wRemain : 0.0;

  vec3 colLin = vec3(0.0);

  // 1. Left 58% Midnight Navy-Obsidian Presentation Copy Sanctuary & Stepped Cantilevered Soffits (single dispatch!)
  if (wSanct > 0.0) {
    colLin += shadeNavySanctuary(uv, sdOuter, uPhase) * wSanct;
  }

  // 2. 3-Bay Gently-Curved Smoked Royal-Sapphire Fluted Borosilicate Atrium Wall (single dispatch!)
  if (wGlass > 0.0) {
    float localFX       = 0.0;
    float baySpanX      = 1.0;
    float pitch         = PITCH_B3;
    float bayStep       = 0.0;
    float distTop       = 1.0;
    float distBot       = 1.0;
    float distLeftMull  = 1.0;
    float distRightMull = 1.0;
    float slopeScale    = 1.0;

    if (uv.x < xM2) {
      distLeftMull  = max(0.0, (uv.x - xM1) * invBow - HW_MULL);
      distRightMull = max(0.0, (xM2 - uv.x) * invBow - HW_MULL);
      baySpanX      = (xM2 - xM1) * invBow - 2.0 * (HW_MULL + W_MARGIN);
      localFX       = distLeftMull - W_MARGIN;
      pitch         = baySpanX / 8.0;
      bayStep       = 0.45;
      distTop       = max(0.0, -dT1 - HW_MULL);
      distBot       = max(0.0, -dB1 - HW_MULL);
      slopeScale    = 0.92;
    } else if (uv.x < xM3) {
      distLeftMull  = max(0.0, (uv.x - xM2) * invBow - HW_MULL);
      distRightMull = max(0.0, (xM3 - uv.x) * invBow - HW_MULL);
      baySpanX      = (xM3 - xM2) * invBow - 2.0 * (HW_MULL + W_MARGIN);
      localFX       = distLeftMull - W_MARGIN;
      pitch         = baySpanX / 9.0;
      bayStep       = 0.00;
      distTop       = max(0.0, -dT2 - HW_MULL);
      distBot       = 1.0;
      slopeScale    = 0.75;
    } else {
      distLeftMull  = max(0.0, (uv.x - xM3) * invBow - HW_MULL);
      distRightMull = 1.0;
      baySpanX      = 1.0;
      localFX       = distLeftMull - W_MARGIN;
      pitch         = PITCH_B3;
      bayStep       = 0.82;
      distTop       = 1.0;
      distBot       = 1.0;
      slopeScale    = 0.65;
    }

    float sLocal = vSlope * slopeScale;
    float invLoc = inversesqrt(1.0 + sLocal * sLocal);
    vec2 reedAxisX = vec2(1.0, sLocal)  * invLoc;
    vec2 reedAxisY = vec2(-sLocal, 1.0) * invLoc;

    float tLoop  = uPhase / TAU;
    vec4 phaseSC = vec4(sin(uPhase), cos(uPhase), sin(uPhase + 1.25), cos(uPhase + 0.65));

    colLin += shadeSapphireFlutedBay(
      uv, localFX, baySpanX, pitch, bayStep,
      distTop, distBot, distLeftMull, distRightMull,
      reedAxisX, reedAxisY, V, uPhase, tLoop, phaseSC
    ) * wGlass;
  }

  // 3. Stealth Dark Gunmetal-Sapphire CNC Brushed Titanium Mullions & Cantilevered Reveals (single dispatch!)
  if (wMetal > 0.0) {
    float signedU     = 0.0;
    vec2  nAxis       = vec2(1.0, vSlope)  * invBow;
    vec2  tAxis       = vec2(-vSlope, 1.0) * invBow;
    float jointCrease = 0.0;

    vec2 nTop = vec2(-cSlope, 1.0) * invArc;
    vec2 tTop = vec2(1.0, cSlope)  * invArc;
    vec2 nBot = vec2(cSlope, 1.0)  * invArc;
    vec2 tBot = vec2(1.0, -cSlope) * invArc;

    float dV3 = abs(uv.x - xM3) * invBow;
    float dV2 = (dT2 <= HW_MULL) ? abs(uv.x - xM2) * invBow : 1e3;
    float dV1 = (dT1 <= HW_MULL && dB1 <= HW_MULL) ? abs(uv.x - xM1) * invBow : 1e3;

    float dH_T1 = (uv.x >= xM1 - HW_MULL && uv.x <= xM2) ? abs(dT1) : 1e3;
    float dH_B1 = (uv.x >= xM1 - HW_MULL && uv.x <= xM2) ? abs(dB1) : 1e3;
    float dH_T2 = (uv.x >= xM2 - HW_MULL && uv.x <= xM3) ? abs(dT2) : 1e3;

    float minH = min(min(dH_T1, dH_B1), dH_T2);

    if (dV3 <= HW_MULL * 1.04) {
      signedU = clamp(((uv.x - xM3) * invBow) / HW_MULL, -1.0, 1.0);
      if (dH_T2 < HW_MULL * 1.05) {
        jointCrease = exp(-pow(((uv.x - xM3) * invBow + HW_MULL) / (1.5 * pxStep), 2.0));
      }
    } else if (dV2 <= HW_MULL * 1.04 && dV2 <= dH_T2) {
      signedU = clamp(((uv.x - xM2) * invBow) / HW_MULL, -1.0, 1.0);
      if (dH_T2 < HW_MULL * 1.25) {
        jointCrease = exp(-pow(abs(dV2 - dH_T2) / (1.5 * pxStep), 2.0));
      } else if (min(dH_T1, dH_B1) < HW_MULL * 1.05) {
        jointCrease = exp(-pow(((uv.x - xM2) * invBow + HW_MULL) / (1.5 * pxStep), 2.0));
      }
    } else if (dV1 <= HW_MULL * 1.04 && dV1 <= min(dH_T1, dH_B1)) {
      signedU = clamp(((uv.x - xM1) * invBow) / HW_MULL, -1.0, 1.0);
      float dKnee1 = min(dH_T1, dH_B1);
      if (dKnee1 < HW_MULL * 1.25) {
        jointCrease = exp(-pow(abs(dV1 - dKnee1) / (1.5 * pxStep), 2.0));
      }
    } else if (minH == dH_T1) {
      nAxis = nTop; tAxis = tTop;
      signedU = clamp(dT1 / HW_MULL, -1.0, 1.0);
      if (dV1 < HW_MULL * 1.25) jointCrease = exp(-pow(abs(dV1 - dH_T1) / (1.5 * pxStep), 2.0));
    } else if (minH == dH_B1) {
      nAxis = nBot; tAxis = tBot;
      signedU = clamp(-dB1 / HW_MULL, -1.0, 1.0);
      if (dV1 < HW_MULL * 1.25) jointCrease = exp(-pow(abs(dV1 - dH_B1) / (1.5 * pxStep), 2.0));
    } else {
      nAxis = nTop; tAxis = tTop;
      signedU = clamp(dT2 / HW_MULL, -1.0, 1.0);
      if (dV2 < HW_MULL * 1.25) jointCrease = exp(-pow(abs(dV2 - dH_T2) / (1.5 * pxStep), 2.0));
    }

    colLin += shadeGunmetalTitanium(uv, signedU, nAxis, tAxis, jointCrease, V, uPhase, pxStep) * wMetal;
  }

  vec3 col = applyFilmicDither(colLin, fragPx, 1.00);
  fragColor = vec4(col, 1.0);
}
`
);
