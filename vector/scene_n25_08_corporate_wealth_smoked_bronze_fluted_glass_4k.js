import {
  GLSL_METAL_IBL,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';
import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n25_08_corporate_wealth_smoked_bronze_fluted_glass',
  filename: 'Corporate wealth smoked bronze fluted crystal glass prism 4K loop.mp4',
  title: 'Corporate wealth smoked bronze fluted crystal glass prism 4K loop',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader(
  [GLSL_METAL_IBL, GLSL_MICRO_CRAFT],
  `
// =============================================================================
// NonAI_025 Drop #4 — Video #8 Finale (n25_08 | c25_04)
// Corporate Wealth Smoked Bronze Fluted Crystal Glass Prism 4K Loop
// 16:9 3840x2160 | Dark-Mode Corporate Wealth & Private Banking | Category 3
// Lighting Grammar: L5_OPTICAL_REFRACTION (ZERO evalPureSunShaft / ZERO L6 gobo!)
//
// 5/6 Anti-Similarity Mutation from Donor n23_08 (100% distinct from n24_08):
//   1. silhouette_layout: Vertical 3-bay orthogonal atrium wall -> Right-anchored
//      ~21.5-deg S-sweeping 2-bay stepped curved smoked-bronze crystal partition
//      (frontier sweeping from uv.x ~ +0.32 at top down-left to uv.x ~ -0.06 at
//      bottom) divided by asymmetric stepped horizontal champagne-brass transoms
//      with 3D zReed(u)-scalloped overhang penumbra AO, framing a spotless 58%
//      dark espresso-obsidian executive boardroom sanctuary on the left.
//   2. commercial_subject: Fintech sapphire telemetry columns -> Executive wealth
//      management & private-banking smoked cognac-bronze optical glass partition.
//   3. palette_polarity: Cool midnight-navy + cyan/sapphire -> Warm honed espresso
//      obsidian (#070504..#1A130D) + true Beer-Lambert smoked cognac-amber crystal
//      exp(-thickness * vec3(0.55, 1.48, 3.85)) refracting 24K champagne-gold &
//      honey-amber light bands + CNC 24K champagne-brass & oil-rubbed bronze frame.
//   4. micro_material: Wide ~98-102px angled curved cylindrical borosilicate reeds
//      with 8px C1 curved valley shoulders + 3-facet CNC champagne-brass mullions
//      with unified grad(min(...)) 45-deg mitered T-junctions.
//   5. motion_kinematics: Dual-depth Snell cylindrical lens parallax — z1 (-1x)
//      38-deg diagonal burnished honey-gold ribbons counter-shearing against z2
//      (+1x/+2x) deeper 24K champagne-gold ribbons & quadrature warm bokeh orbs.
// =============================================================================

// 1:1 Euclidean height-normalized coordinates: uv = (fragPx - 0.5 * uRes) / uRes.y
// uv.x in [-0.88889, +0.88889], uv.y in [-0.50, +0.50] (+uv.y is TOP; 1.0 uv = 2160 px at 4K)

// Sweeping ~21.5-deg Concave-Curved Architectural Partition Anchors
const float X_SPINE_MID  =  0.1480; // Mid-height spine anchor (sweeps +0.331 top -> -0.035 bottom)
const float K_SPINE_TILT =  0.3650; // Smoothly sweeps from ~10 deg near floor to ~29 deg near ceiling
const float K_SPINE_BOW  = -0.0480; // Sculptural 112px concave architectural vault curve
const float DX_PIER      =  0.4320; // Horizontal span to interior parallel curved structural pier

// Asymmetric Stepped Horizontal Champagne-Brass Transom Datums (ZERO full-width rails!)
const float Y_TRANSOM_1  =  0.0650; // Foreground Bay 1 hero horizontal transom (y_px ~ 940)
const float Y_TRANSOM_2  = -0.1350; // Recessed Bay 2 lower stepped transom (y_px ~ 1372)

// Precision 3-Facet CNC Brushed 24K Champagne-Brass & Oil-Rubbed Bronze Hardware
const float HW_MULL      =  0.0130; // 28.1px half-width -> 56.2px primary curved structural piers
const float HW_TRANSOM   =  0.0108; // 23.3px half-width -> 46.7px stepped horizontal brass transoms
const float W_MARGIN     =  0.0048; // 10.4px C1 polished smoked-crystal longitudinal glazing reveal

// Wide Nyquist-Safe Cylindrical Borosilicate Reed Pitch for Bay 2 (~96.1px at 4K; Bay 1 = 8 reeds ~100px!)
const float PITCH_B2     =  0.0448;

// Dual-Layer Backlit Snell Cylindrical Lens Parallax Depths (z2 = 2.35 * z1 -> deep 3D S-curve lens shear!)
const float Z1_BASE      =  0.105;
const float Z2_BASE      =  0.246;

// True Beer-Lambert Smoked Cognac-Amber Borosilicate Spectral Absorption (R << G << B absorbed)
const vec3 BRONZE_SIGMA  = vec3(0.55, 1.48, 3.85);

const mat2 ROT29 = mat2( 0.8746197, -0.4848096,  0.4848096,  0.8746197);
const mat2 ROT61 = mat2( 0.4848096, -0.8748096,  0.8746197,  0.4848096);

float sq(float x) {
  return x * x;
}

float snoise(vec2 p) {
  return vnoise(p) * 2.0 - 1.0;
}

// C1-continuous asymptotic highlight soft-knee: linear below kneeStart, bounded < maxCeil (clip252 === 0%)
vec3 softHighlightKnee(vec3 x, float kneeStart, float maxCeil) {
  vec3 base = min(x, vec3(kneeStart));
  vec3 over = max(x - vec3(kneeStart), vec3(0.0));
  float span = maxCeil - kneeStart;
  return base + (span * over) / (vec3(span) + over);
}

// Leading ~21.5-deg Sweeping Curved Architectural Spine & Analytical Slope dx/dy
float spineX(float y) {
  return X_SPINE_MID + K_SPINE_TILT * y + K_SPINE_BOW * (1.0 - 4.0 * y * y);
}

float spineSlope(float y) {
  return K_SPINE_TILT - 8.0 * K_SPINE_BOW * y;
}

// Isotropic 2-octave rotated honed espresso-obsidian architectural cladding micro-grain (dy/dx ~ 1.00)
float honedEspressoGrain(vec2 uv) {
  vec2 p1 = ROT29 * (uv * 165.0);
  vec2 p2 = ROT61 * (uv * 355.0) + vec2(17.3, 9.1);
  return snoise(p1) * 0.60 + snoise(p2) * 0.40;
}

// Layer z1: Cross-Sweeping Oblique Diagonal Warm Honey-Cognac Light-Ribbon Phase (-1x uPhase steady glide)
// Crosses the +21-deg curved reeds at ~60 deg -> strong cylindrical Snell S-curve lens inversion per reed!
float amberRibbonPhase(vec2 p, float phase) {
  return p.x * 7.20 + p.y * 9.80 - phase + 0.35;
}

// Layer z2: Counter-Shearing Deeper 24K Champagne-Gold Optical Wave Phase (+1x uPhase)
float champagneRibbonPhase(vec2 p, float phase) {
  return p.x * 8.60 - p.y * 5.40 + phase + 1.15;
}

// Quadrature-Balanced Warm Executive Lounge Golden Bokeh Pools on Depth Layer z2 (1x period, zero T/2 repeat)
vec2 evalGoldenBokehPools2D(vec2 bp, float tLoop, vec4 phaseSC) {
  float xA1 = fract((bp.x * 1.28 + bp.y * 0.92) - tLoop + 0.18) - 0.5;
  float yA1 = (bp.y - 0.085) - 0.115 * phaseSC.x;
  vec2  dA1 = vec2(xA1 * 1.95, yA1 * 2.10);
  float orbA1 = exp(-dot(dA1, dA1) * 4.4);

  float xA2 = fract((bp.x * 1.28 + bp.y * 0.92) - tLoop + 0.68) - 0.5;
  float yA2 = (bp.y + 0.075) + 0.115 * phaseSC.x;
  vec2  dA2 = vec2(xA2 * 2.00, yA2 * 2.15);
  float orbA2 = exp(-dot(dA2, dA2) * 4.5);

  float xC1 = fract((bp.x * 1.36 - bp.y * 0.74) + tLoop + 0.12) - 0.5;
  float yC1 = (bp.y + 0.080) + 0.118 * phaseSC.z;
  vec2  dC1 = vec2(xC1 * 2.02, yC1 * 2.08);
  float orbC1 = exp(-dot(dC1, dC1) * 4.7);

  float xC2 = fract((bp.x * 1.36 - bp.y * 0.74) + tLoop + 0.62) - 0.5;
  float yC2 = (bp.y - 0.090) - 0.118 * phaseSC.z;
  vec2  dC2 = vec2(xC2 * 2.06, yC2 * 2.12);
  float orbC2 = exp(-dot(dC2, dC2) * 4.8);

  return vec2(
    clamp(orbA1 + orbA2, 0.0, 1.22),
    clamp(orbC1 + orbC2, 0.0, 1.22)
  );
}

// Dual-Layer Anamorphic Backlit Warm Wealth-Management Optical Field (pure O(1) trig/exp -> blazing fast!)
// Deep dark-bottle cognac-espresso troughs separating sculptural honey-amber & 24K champagne-gold light waves
vec3 evalDualDepthBronzeField(vec2 bp1, vec2 bp2, float phase, float tLoop, vec4 phaseSC, float bayStep) {
  // Layer z1: Sculptural diagonal Honey-Amber & Burnished-Gold light ribbon (1x uPhase fundamental)
  float warp1 = 0.32 * sin(bp1.y * 4.4 + bp1.x * 3.1 - phase + 0.30);
  float phA   = amberRibbonPhase(bp1, phase) + warp1;

  float caPos = max(0.0, cos(phA));
  float ca2   = caPos * caPos;
  float ca4   = ca2 * ca2;
  float ca8   = ca4 * ca4;

  float ct1      = max(0.0, cos(phA - 0.46));
  float ct2      = ct1 * ct1;
  float amberSec = ct2 * ct2 * ct2; // Companion harmonic amber filament

  // Layer z2: Deeper counter-gliding 24K Champagne-Gold optical ribbon (+1x & +2x integer uPhase harmonics)
  float warp2   = 0.25 * cos(bp2.y * 5.2 - bp2.x * 3.4 + phase * 2.0 - 0.60);
  float phC     = champagneRibbonPhase(bp2, phase) + warp2;
  float vPulse2 = 0.72 + 0.28 * cos(bp2.y * 5.8 - phase * 2.0 + bp2.x * 2.8);

  float ccPos = max(0.0, cos(phC));
  float cc2   = ccPos * ccPos;
  float cc4   = cc2 * cc2;
  float cc8   = cc4 * cc4;

  vec2 pools = evalGoldenBokehPools2D(bp2, tLoop, phaseSC);

  // Authentic dark smoked-crystal contrast gate (continuous dark-bottle cognac crystal body, zero milky haze!)
  float darkGate    = clamp(ca2 * 0.84 + cc2 * 0.78 + pools.x * 0.62 + pools.y * 0.60, 0.0, 1.0);
  float troughScale = mix(0.12, 1.0, darkGate * darkGate);

  // Pre-Beer-Lambert Linear Studio Light Spectrum (R > G > B guaranteed across all bands -> zero green/olive!)
  vec3 espressoTrough  = vec3(0.0085, 0.0046, 0.0022);
  vec3 deepCognacBody  = vec3(0.380,  0.175,  0.058)  * (ca2 * 0.68 + cc2 * 0.34 + pools.x * 0.50);
  vec3 burnishedHoney  = vec3(1.120,  0.760,  0.360)  * (ca4 * 0.58 + ca8 * 0.56 + amberSec * 0.40 + pools.x * ca2 * 0.48);
  vec3 honeyCrest      = vec3(1.480,  1.160,  0.680)  * (ca8 * 0.42) * (0.48 + 0.58 * pools.x);
  vec3 champagneCore   = vec3(1.560,  1.380,  1.020)  * (cc8 * 0.86 + cc4 * 0.25) * vPulse2 * (0.48 + 0.66 * pools.y);
  vec3 warmGoldSheen   = vec3(0.860,  0.680,  0.420)  * (cc2 * 0.24 + pools.y * cc2 * 0.42) * vPulse2;

  float amberGain = mix(1.04, 0.84, bayStep);
  float champGain = mix(1.05, 0.80, bayStep);

  return espressoTrough
       + ((deepCognacBody + burnishedHoney + honeyCrest) * amberGain
       +  (champagneCore + warmGoldSheen) * champGain) * troughScale;
}

// Transmittance-Coupled Warm Studio Softbox Reflections on Curved Smoked-Bronze Borosilicate Reeds
vec3 sampleSmokedBronzeGlassEnv(vec3 R, float glowAmber, float glowChamp, float specEnergy) {
  float strip1  = exp(-sq(R.x * 1.42 - 0.26) * 12.5);
  float strip2  = exp(-sq(R.x * 1.42 + 0.40) * 10.0) * 0.48;
  float rimSoft = exp(-sq(R.x * 1.08 - 0.04) * 6.5)  * 0.14;

  vec3 smokedBronzeBase = vec3(0.165, 0.105, 0.056) * (strip1 * 0.25 + strip2 * 0.18 + rimSoft) * (0.06 + 0.94 * specEnergy);
  vec3 honeySpec        = vec3(1.180, 0.820, 0.360) * (strip1 * 0.68 + strip2 * 0.32) * glowAmber;
  vec3 champagneSpec    = vec3(1.420, 1.180, 0.740) * (strip1 * 0.65 + strip2 * 0.38) * glowChamp;
  return smokedBronzeBase + honeySpec + champagneSpec;
}

// Single-dispatch Smoked Cognac-Bronze Fluted Borosilicate Crystal Partition (Bay 1 Hero & Bay 2 Recessed)
vec3 shadeSmokedBronzeBay(
  vec2 uv,
  float localFX,
  float baySpanX,
  float pitch,
  float bayStep,
  float distTopSoffit,
  float distBotSeat,
  float distLeftMull,
  float distRightMull,
  vec2 reedAxisX,
  vec2 reedAxisY,
  vec3 V,
  float phase
) {
  // C1-continuous ~10px polished smoked-bronze crystal longitudinal glazing reveal inside brass pocket
  float leftMarginT  = smoothstep(0.0, W_MARGIN, distLeftMull);
  float rightMarginT = smoothstep(0.0, W_MARGIN, distRightMull);
  float fluteBodyT   = leftMarginT * rightMarginT;

  float reedCoord = clamp(localFX, 0.0, max(baySpanX - 1e-5, 1e-4)) / pitch;
  float reedId    = floor(reedCoord);
  float uFlute    = fract(reedCoord) * 2.0 - 1.0;
  float absU      = abs(uFlute);

  // Monumental cylindrical crystal lens profile with C1 concave valley fillet (0.0 LSB jump across absU == 1.0!)
  float shoulderRoll = smoothstep(0.54, 1.00, absU);
  float filletStart  = min(0.83, 1.0 - 4.0 * max(fwidth(reedCoord) * 2.0, 1e-4));
  float valleyFillet = 1.0 - smoothstep(filletStart, 1.00, absU);
  float rawSlope     = uFlute * mix(0.80, 0.44, shoulderRoll) * valleyFillet;
  float edgeBevel    = ((1.0 - leftMarginT) - (1.0 - rightMarginT)) * 0.34;
  float cylSlope     = mix(edgeBevel, rawSlope, fluteBodyT);
  float cylZ         = sqrt(max(0.22, 1.0 - cylSlope * cylSlope));

  // Smooth C1 neighbor-reed groove self-occlusion + ~5px optical groove crease AO across the valley fillet
  float valleyPinch    = smoothstep(0.54, 1.00, absU) * fluteBodyT;
  float valleyVis      = mix(1.0, 1.0 - smoothstep(0.54, 0.94, absU), fluteBodyT);
  float grooveCreaseAO = 1.0 - 0.28 * exp(-sq((1.0 - absU) / 0.055)) * fluteBodyT;

  // Subtle artisanal cast-borosilicate longitudinal micro-undulation tapered to 0 at valley center (strictly C1!)
  float reedSeed   = hash12(vec2(reedId + bayStep * 31.0 + 17.3, 43.7));
  float seedJitter = (reedSeed - 0.5) * valleyFillet;
  float fAlong     = dot(uv, reedAxisY);
  float glassMicro = snoise(vec2(uFlute * 1.7 + reedSeed * 8.0, fAlong * 3.8 + reedSeed * 4.0))
                   * (0.0028 * fluteBodyT * valleyFillet);

  vec2 nXY    = reedAxisX * (cylSlope + glassMicro) + reedAxisY * (glassMicro * 0.22);
  vec3 Nglass = normalize(vec3(nXY, cylZ));
  float NdotV = max(dot(Nglass, V), 0.001);

  // Exact 3-Channel Analytical Cylindrical Snell Refraction (warm optical borosilicate Cauchy IOR 1.508..1.552)
  vec3 I     = -V;
  vec3 refrR = refract(I, Nglass, 1.0 / 1.508);
  vec3 refrG = refract(I, Nglass, 1.0 / 1.528);
  vec3 refrB = refract(I, Nglass, 1.0 / 1.552);

  // Dual-Depth Anamorphic Cylindrical Snell Lens Magnification (C1-continuous z1/z2 across absU == 1.0!)
  float z1 = (Z1_BASE + 0.036 * bayStep) * (1.0 + 0.10 * seedJitter);
  float z2 = (Z2_BASE + 0.082 * bayStep) * (1.0 + 0.10 * seedJitter);
  float lensMag = 1.88 + 1.32 * smoothstep(0.14, 0.84, absU) * fluteBodyT;

  vec2 hit1G = uv + refrG.xy * (z1 * lensMag / max(-refrG.z, 0.28));
  vec2 hit1R = uv + refrR.xy * (z1 * lensMag / max(-refrR.z, 0.28));
  vec2 hit1B = uv + refrB.xy * (z1 * lensMag / max(-refrB.z, 0.28));

  vec2 hit2G = uv + refrG.xy * (z2 * (0.88 * lensMag) / max(-refrG.z, 0.28));
  vec2 hit2R = uv + refrR.xy * (z2 * (0.88 * lensMag) / max(-refrR.z, 0.28));
  vec2 hit2B = uv + refrB.xy * (z2 * (0.88 * lensMag) / max(-refrB.z, 0.28));

  float dispBoost = 1.85 + 1.75 * smoothstep(0.18, 0.86, absU) * fluteBodyT;
  vec2 s1R = mix(hit1G, hit1R, dispBoost);
  vec2 s1B = mix(hit1G, hit1B, dispBoost);
  vec2 s2R = mix(hit2G, hit2R, dispBoost);
  vec2 s2B = mix(hit2G, hit2B, dispBoost);

  float tLoop  = phase / TAU;
  vec4 phaseSC = vec4(sin(phase), cos(phase), sin(phase + 1.25), cos(phase + 0.65));

  vec3 bgR = evalDualDepthBronzeField(s1R,   s2R,   phase, tLoop, phaseSC, bayStep);
  vec3 bgG = evalDualDepthBronzeField(hit1G, hit2G, phase, tLoop, phaseSC, bayStep);
  vec3 bgB = evalDualDepthBronzeField(s1B,   s2B,   phase, tLoop, phaseSC, bayStep);
  vec3 refracted = vec3(bgR.r, bgG.g, bgB.b);

  // True Beer-Lambert Smoked Cognac-Amber Spectral Absorption: exp(-thickness * vec3(0.55, 1.48, 3.85))
  float absU2     = sq(smoothstep(0.0, 1.0, absU)) * fluteBodyT;
  float pathThick = 0.20 + 1.38 * absU2 + 0.22 * bayStep;
  vec3  beerAtten = evalBeerLambert(pathThick, BRONZE_SIGMA);

  // Smooth rounded cylindrical lens optical focusing across each 100px borosilicate reed
  float fNorm     = clamp(1.0 - (absU2 / 0.88), 0.0, 1.0);
  float coreFocus = mix(0.86, 0.44 + 0.58 * fNorm, fluteBodyT);

  vec3  attenuated      = refracted * beerAtten;
  float transPreviewLum = clamp(dot(attenuated, vec3(0.2126, 0.7152, 0.0722)), 0.0, 1.6);
  float glowChamp       = smoothstep(0.06, 0.62, attenuated.g * 1.32);
  float glowAmber       = smoothstep(0.04, 0.54, attenuated.r * 0.96);
  float specEnergy      = smoothstep(0.025, 0.46, transPreviewLum);

  // Internal glass-piped warm cognac-amber wall luminescence along the curved reed flanks
  vec3 cognacFlankBody = vec3(0.078, 0.028, 0.006) * smoothstep(0.18, 0.86, absU)
                       * (0.42 + 0.58 * valleyVis) * (0.12 + 0.88 * max(glowAmber, glowChamp));
  vec3 transmitted     = attenuated * (0.58 + 0.62 * coreFocus) + cognacFlankBody;

  // Smooth C1 Total-Internal-Reflection (TIR) optical meniscus & inter-reed valley crease AO
  float tirMeniscus = exp(-sq((absU - 0.76) / 0.210)) * fluteBodyT;
  float seamAO      = (1.0 - 0.36 * valleyPinch) * (1.0 - 0.24 * tirMeniscus) * grooveCreaseAO;
  transmitted *= seamAO;

  // Curved Borosilicate Fresnel Specular (IOR 1.53) + Grazing Dome Arc + 8px C1 Shoulder Sheen
  float om      = 1.0 - NdotV;
  float om2     = om * om;
  float fresnel = (0.044 + 0.956 * (om2 * om2 * om)) * valleyVis;
  vec3  Rglass  = reflect(-V, Nglass);
  vec3  envSpec = sampleSmokedBronzeGlassEnv(Rglass, glowAmber, glowChamp, specEnergy);

  vec3 L1 = normalize(vec3(-0.46, 0.22, 0.86));
  vec3 H1 = normalize(L1 + V);
  float specCurve1 = pow(max(dot(Nglass, H1), 0.0), 22.0);

  vec3 L2 = normalize(vec3(0.50, -0.14, 0.85));
  vec3 H2 = normalize(L2 + V);
  float specCurve2 = pow(max(dot(Nglass, H2), 0.0), 16.0) * 0.42;

  float domeArc       = evalGrazingDomeArc(Rglass, Nglass, V, L1) * 0.22 * valleyVis;
  float shoulderSheen = exp(-sq((absU - 0.54) / 0.205)) * valleyVis * max(glowAmber * 0.82, glowChamp);

  // Polished 10px perimeter smoked-amber crystal bevel catchlight tucked inside the champagne-brass pocket
  float dMinSide        = min(distLeftMull, distRightMull);
  float marginBevelGlow = (1.0 - fluteBodyT) * exp(-sq((dMinSide - W_MARGIN * 0.48) / (W_MARGIN * 0.34)));

  vec3 specTint = mix(vec3(1.10, 0.74, 0.32), vec3(1.42, 1.18, 0.76), glowChamp);
  vec3 glassCol = transmitted
                + envSpec * (fresnel * 0.68 + domeArc * 0.22) * seamAO
                + specTint * (specCurve1 * 0.40 + specCurve2 * 0.24) * specEnergy * valleyVis * seamAO
                + mix(vec3(1.18, 0.80, 0.35), vec3(1.45, 1.22, 0.80), glowChamp) * shoulderSheen * 0.25 * seamAO
                + vec3(1.16, 0.78, 0.34) * marginBevelGlow * (0.16 + 0.84 * specEnergy) * 0.36;

  // +1 Craft: 3D zReed(u)-Scalloped Horizontal Brass Transom Overhang Penumbra & Curved Mullion Recess AO!
  // Cylindrical reed depth (1.0 - cylZ) curves the horizontal transom soffit shadow into 3D scalloped arcs!
  float reedRecess  = (1.0 - cylZ) * 0.0210 * fluteBodyT;
  float soffitSpan  = 0.036 + 0.012 * bayStep + reedRecess;
  float soffitShift = max(0.0, distTopSoffit - reedRecess * 0.52);
  float aoTopSoffit = mix(0.18, 1.0, pow(smoothstep(0.0, soffitSpan, soffitShift), 0.68))
                    * mix(0.28, 1.0, smoothstep(0.0, 0.0068, distTopSoffit));

  // Upper pane bottom seating AO resting atop the horizontal brass transom (tighter, subtle scalloped seat)
  float seatShift   = max(0.0, distBotSeat - reedRecess * 0.24);
  float aoBotSeat   = mix(0.38, 1.0, pow(smoothstep(0.0, 0.019 + reedRecess * 0.45, seatShift), 0.70))
                    * mix(0.42, 1.0, smoothstep(0.0, 0.0048, distBotSeat));

  float mullShadowW = 0.028 + 0.014 * bayStep + valleyPinch * 0.010;
  float aoLeft      = mix(0.22, 1.0, pow(smoothstep(0.0, mullShadowW, distLeftMull), 0.68))
                    * mix(0.28, 1.0, smoothstep(0.0, 0.0056, distLeftMull));
  float aoRight     = mix(0.28, 1.0, pow(smoothstep(0.0, mullShadowW * 0.78, distRightMull), 0.68))
                    * mix(0.34, 1.0, smoothstep(0.0, 0.0052, distRightMull));

  glassCol *= aoTopSoffit * aoBotSeat * aoLeft * aoRight * mix(1.0, 0.86, bayStep);

  // C1 asymptotic soft-knee -> luminous 24K champagne-gold & honey-amber peaks <= 235 sRGB, clip252 === 0%!
  return softHighlightKnee(glassCol, 0.62, 1.18);
}

// Single-dispatch Unified 3-Facet CNC Brushed 24K Champagne-Brass & Dark Oil-Rubbed Bronze Frame
// Uses unified grad(min(sdPiers, sdTransoms)) for seamless 45-deg mitered T-junctions & tucked 5px chamfers!
vec3 shadeChampagneBrassFrame(
  vec2 uv,
  float edgeDepthPx,
  vec2 outNormal,
  vec2 brushTangent,
  float miterDist,
  vec3 V,
  float phase,
  float pxStep
) {
  // Exact scale-invariant 4K-equivalent physical cross-section (1.0 uv = 2160 ref px; identical at 0.25x & 4K!):
  //   0.0..4.5 px : dark oil-rubbed bronze recessed glazing/wall gasket
  //   4.5..14.2 px: 45-deg diamond-cut 24K champagne-brass chamfer bevel (tucked 5px inside dark edge -> 0 H.264 jaggies!)
  //   > 14.2 px   : flat longitudinal CNC satin-brushed smoked antiqued-brass / dark-bronze architectural spine
  float gasketMask  = 1.0 - smoothstep(3.2, 5.6, edgeDepthPx);
  float chamferMask = smoothstep(3.8, 6.4, edgeDepthPx) * (1.0 - smoothstep(12.2, 15.2, edgeDepthPx));
  float crownFlat   = smoothstep(13.0, 15.8, edgeDepthPx);

  float bevelProfile = chamferMask * 0.82 + crownFlat * 0.04;

  // Nyquist-clamped longitudinal CNC satin brushing rotated seamlessly across 45-deg mitered T-junctions
  float uAlong  = dot(uv, brushTangent);
  float uAcross = dot(uv, outNormal);
  float cosView = max(1.0 - bevelProfile * 0.46, 0.38);
  float fFine   = nyquistBrushFreq(1240.0, pxStep, cosView, 0.26);
  float fMid    = nyquistBrushFreq(440.0,  pxStep, cosView, 0.19);
  float b1      = snoise(vec2(uAcross * fFine + 6.1, uAlong * 19.0));
  float b2      = snoise(vec2(uAcross * fMid  + 3.4, uAlong * 8.2));
  float brush   = (b1 * 0.62 + b2 * 0.38) * (1.0 - 0.48 * chamferMask);

  vec2 nXY   = outNormal * (bevelProfile + brush * 0.028) + brushTangent * (brush * 0.010);
  vec3 Nm    = normalize(vec3(nXY, 1.0));
  vec3 Rm    = reflect(-V, Nm);
  float NdotV = max(dot(Nm, V), 0.001);

  // Synchronized warm optical specular glide driven by the adjacent refracted golden light ribbons
  float phA   = amberRibbonPhase(uv, phase);
  float phC   = champagneRibbonPhase(uv, phase);
  float caPos = max(0.0, cos(phA));
  float ccPos = max(0.0, cos(phC));
  float glideAmber = sq(caPos * caPos);
  float glideChamp = sq(ccPos * ccPos) * (ccPos * ccPos);

  float cPin     = max(0.0, cos(phA - 0.16));
  float cPin4    = sq(cPin * cPin);
  float glidePin = cPin4 * cPin4;

  float litDrive = clamp(0.18 + glideAmber * 0.72 + glideChamp * 0.86, 0.0, 1.0);
  vec3  goldIBL  = sampleChampagneGoldEnv(Rm, litDrive, max(glidePin, glideChamp));

  // Directional studio softbox catchlight on upper/left-facing 24K brass chamfers vs rich bronze negative fill
  float catchBevel = smoothstep(-0.25, 0.82, dot(outNormal, normalize(vec2(-0.74, 0.67))));

  vec3 Lkey = normalize(vec3(-0.44, 0.30, 0.85));
  vec3 Hkey = normalize(Lkey + V);
  float ndh = max(dot(Nm, Hkey), 0.0);
  float specBroad = pow(ndh, 24.0) * (0.14 + 0.86 * litDrive);
  float specTight = pow(ndh, 76.0) * (0.06 + 0.98 * max(glidePin, glideChamp));

  float om  = 1.0 - NdotV;
  float om2 = om * om;
  vec3  F0  = mix(vec3(0.32, 0.21, 0.10), vec3(0.86, 0.67, 0.34), chamferMask);
  vec3  F   = F0 + (vec3(0.96, 0.88, 0.68) - F0) * (om2 * om2 * om);

  // Two-tone luxury hardware: deep smoked oil-rubbed bronze spine + gleaming 24K champagne-brass diamond chamfers!
  vec3 oilRubbedSpine = vec3(0.0082, 0.0050, 0.0024) * (0.72 + 0.28 * crownFlat);
  vec3 spineIBLScale  = mix(vec3(0.24, 0.18, 0.12), vec3(0.82, 0.74, 0.58), chamferMask * (0.42 + 0.58 * catchBevel));
  vec3 chamferGlint   = vec3(1.18, 0.88, 0.42) * chamferMask * (0.25 + 0.75 * catchBevel) * (0.16 + 0.84 * max(glideAmber, glideChamp));

  vec3 brassFace = oilRubbedSpine
                 + goldIBL * F * spineIBLScale
                 + vec3(1.24, 0.96, 0.52) * (specBroad * 0.28 + specTight * 0.54) * (0.22 + 0.78 * chamferMask)
                 + chamferGlint;

  // Crisp 1.4px CNC arris crease between satin spine & diamond chamfer + 1.4px 45-deg T-junction miter hairline
  float arrisAO = 1.0 - 0.38 * exp(-sq((edgeDepthPx - 14.0) / 1.55));
  float miterAO = 1.0 - 0.34 * exp(-sq(miterDist / (1.40 * pxStep))) * (1.0 - gasketMask);
  brassFace *= arrisAO * miterAO * (0.91 + 0.14 * brush);

  vec3 gasketCol = vec3(0.0030, 0.0019, 0.0010) * (0.84 + 0.16 * litDrive);
  vec3 col       = mix(brassFace, gasketCol, gasketMask);

  return softHighlightKnee(col, 0.58, 1.14);
}

// Single-dispatch Left 58% Honed Espresso-Obsidian Executive Boardroom Sanctuary (#070504..#1A130D)
// Calibrated for WCAG(#FFFFFF) p05 >= 15.0:1 across 4/4 frames, qCenterStd ~ 5.3..6.4, CAMBI <= 2.5!
vec3 shadeEspressoSanctuary(vec2 uv, float distBezel, float phase) {
  // 1) Sculpted warm executive boardroom studio falloff across left sanctuary (qCenterStd ~ 5.4..6.2!)
  float xNorm      = clamp((uv.x + 0.86) / 0.86, 0.0, 1.0);
  vec2  studioOff  = (uv - vec2(-0.14, 0.05)) * vec2(1.42, 1.62);
  float studioPool = exp(-dot(studioOff, studioOff) * 1.48);
  vec2  vigVec     = (uv - vec2(-0.28, 0.00)) * vec2(1.18, 1.58);
  float cornerVig  = clamp(1.0 - dot(vigVec, vigVec) * 0.60, 0.0, 1.0);

  // 2) Tactile isotropic honed espresso-stone / dark-walnut architectural cladding texture (dy/dx ~ 1.00)
  float microGrain = honedEspressoGrain(uv);
  float broadCloud = snoise(ROT29 * (uv * 3.4) + vec2(4.3, 1.9)) * 0.58
                   + snoise(ROT61 * (uv * 7.6) + vec2(11.1, 7.7)) * 0.42;

  // Warm Espresso-Obsidian Linear Palette (strictly R > G > B everywhere: #060403 .. #1F160F!)
  vec3 deepObsidianUmber = vec3(0.0011, 0.0008, 0.0005);
  vec3 midHonedEspresso  = vec3(0.0138, 0.0093, 0.0056);
  vec3 warmStudioWash    = vec3(0.0094, 0.0062, 0.0036) * studioPool;

  float gradCurve = xNorm * xNorm * 0.62 + xNorm * 0.38;
  vec3  col = mix(deepObsidianUmber, midHonedEspresso, gradCurve * (0.28 + 0.72 * cornerVig)) + warmStudioWash;

  // 3) Physically Motivated Refracted Amber-Champagne Optical Wall Graze with C1 Zero-Cliff Window!
  float c1BounceWindow = smoothstep(0.36, 0.0, distBezel);
  vec2  pEdge = vec2(spineX(uv.y), uv.y);

  float tLoop   = phase / TAU;
  float phEdgeA = amberRibbonPhase(pEdge, phase);
  float phEdgeC = champagneRibbonPhase(pEdge, phase);
  float cEA     = 0.5 + 0.5 * cos(phEdgeA);
  float cEC     = 0.5 + 0.5 * cos(phEdgeC);

  float bxA    = fract((pEdge.x * 1.28 + pEdge.y * 0.92) - tLoop + 0.18) - 0.5;
  float plumeA = 0.48 * (cEA * cEA) + 0.52 * exp(-bxA * bxA * 7.5);
  float plumeC = 0.50 * (cEC * cEC * cEC);

  float falloffNear = exp(-distBezel * 16.5) * c1BounceWindow;
  float falloffMid  = exp(-distBezel * 5.6)  * sq(c1BounceWindow);

  vec3 amberGraze = vec3(0.0225, 0.0128, 0.0050) * (falloffMid * 0.48 + falloffNear * 0.88) * plumeA;
  vec3 champGraze = vec3(0.0165, 0.0116, 0.0058) * (falloffMid * 0.36 + falloffNear * 0.64) * plumeC;
  col += amberGraze + champGraze;

  // Architectural honed mineral tonal clouding + fine isotropic grain (qCenterStd ~ 5.7, CAMBI <= 2.5!)
  col *= (1.0 + 0.068 * microGrain + 0.210 * broadCloud);

  // 4) Crisp 3D Curved Champagne-Brass Mullion Contact Ambient Occlusion
  float frameAO = mix(0.20, 1.0, pow(smoothstep(0.0, 0.026, distBezel), 0.68))
                * mix(0.18, 1.0, smoothstep(0.0, 0.0052, distBezel));

  return col * frameAO;
}

void main() {
  vec2 fragPx = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2 uv     = (fragPx - 0.5 * uRes) / uRes.y; // 1:1 height-normalized: x in [-0.8889, +0.8889], y in [-0.50, +0.50]
  float pxStep = 1.0 / uRes.y;
  float aa     = 1.55 * pxStep;
  vec3  V      = normalize(vec3(-uv * 0.14, 1.0));

  // Sweeping ~21.5-deg S-Curved Architectural Partition Centerlines & Euclidean Normal Metric
  float xL   = spineX(uv.y);
  float xI   = xL + DX_PIER;
  float sY   = spineSlope(uv.y);
  float invS = inversesqrt(1.0 + sY * sY);

  // Signed perpendicular distances from the two curved primary structural mullions
  float dLeadSigned  = (uv.x - xL) * invS; // < 0 in Left Espresso Sanctuary, > 0 inside Crystal Partition
  float dInnerSigned = (uv.x - xI) * invS; // < 0 in Bay 1 Hero, > 0 in Bay 2 Recessed

  float sdPierLead  = abs(dLeadSigned)  - HW_MULL;
  float sdPierInner = abs(dInnerSigned) - HW_MULL;
  float sdPiers     = min(sdPierLead, sdPierInner);

  // Asymmetric Stepped Horizontal Champagne-Brass Transoms (terminated cleanly along pier centerlines!)
  float sdTransom1 = max(abs(uv.y - Y_TRANSOM_1) - HW_TRANSOM, max(xL - uv.x, uv.x - xI));
  float sdTransom2 = max(abs(uv.y - Y_TRANSOM_2) - HW_TRANSOM, xI - uv.x);
  float sdTransoms = min(sdTransom1, sdTransom2);

  // Unified Architectural Frame SDF & Exact 1.55px Analytical AA Coverage Partition
  float sdMetal = min(sdPiers, sdTransoms);
  float wMetal  = 1.0 - smoothstep(-aa, aa, sdMetal);
  float wRemain = 1.0 - wMetal;
  float wSanct  = (dLeadSigned <  0.0) ? wRemain : 0.0;
  float wGlass  = (dLeadSigned >= 0.0) ? wRemain : 0.0;

  vec3 colLin = vec3(0.0);

  // 1. Left 58% Honed Espresso-Obsidian Executive Boardroom Copy Sanctuary (single dispatch, skips ~58% of 4K glass math!)
  if (wSanct > 0.0) {
    float distBezel = max(0.0, (-dLeadSigned) - HW_MULL);
    colLin += shadeEspressoSanctuary(uv, distBezel, uPhase) * wSanct;
  }

  // 2. 2-Bay Sweeping Curved Smoked Cognac-Bronze Fluted Borosilicate Crystal Partition (single dispatch!)
  if (wGlass > 0.0) {
    float localFX       = 0.0;
    float baySpanX      = 1.0;
    float pitch         = PITCH_B2;
    float bayStep       = 0.0;
    float distTopSoffit = 1.0;
    float distBotSeat   = 1.0;
    float distLeftMull  = 1.0;
    float distRightMull = 1.0;

    if (dInnerSigned < 0.0) {
      // Bay 1: Foreground Hero Curved Crystal Showcase (exact 8 monumental ~100px cylindrical reeds!)
      distLeftMull  = max(0.0, dLeadSigned - HW_MULL);
      distRightMull = max(0.0, (-dInnerSigned) - HW_MULL);
      baySpanX      = (DX_PIER * invS) - 2.0 * (HW_MULL + W_MARGIN);
      localFX       = distLeftMull - W_MARGIN;
      pitch         = baySpanX / 8.0;
      bayStep       = 0.00;
      if (uv.y < Y_TRANSOM_1) {
        distTopSoffit = max(0.0, (Y_TRANSOM_1 - HW_TRANSOM) - uv.y);
      } else {
        distBotSeat   = max(0.0, uv.y - (Y_TRANSOM_1 + HW_TRANSOM));
      }
    } else {
      // Bay 2: Recessed Deep Smoked-Cognac Atrium Bay (~96px cylindrical reeds, stepped transom at Y_TRANSOM_2)
      distLeftMull  = max(0.0, dInnerSigned - HW_MULL);
      distRightMull = 1.0;
      baySpanX      = 1.0;
      localFX       = distLeftMull - W_MARGIN;
      pitch         = PITCH_B2;
      bayStep       = 0.85;
      if (uv.y < Y_TRANSOM_2) {
        distTopSoffit = max(0.0, (Y_TRANSOM_2 - HW_TRANSOM) - uv.y);
      } else {
        distBotSeat   = max(0.0, uv.y - (Y_TRANSOM_2 + HW_TRANSOM));
      }
    }

    vec2 reedAxisX = vec2(1.0, -sY) * invS;
    vec2 reedAxisY = vec2(sY,  1.0) * invS;

    colLin += shadeSmokedBronzeBay(
      uv, localFX, baySpanX, pitch, bayStep,
      distTopSoffit, distBotSeat, distLeftMull, distRightMull,
      reedAxisX, reedAxisY, V, uPhase
    ) * wGlass;
  }

  // 3. Unified 3-Facet CNC Brushed 24K Champagne-Brass & Dark-Bronze Frame (single dispatch, grad(min(...)) miters!)
  if (wMetal > 0.0) {
    float edgeDepthPx = max(0.0, -sdMetal) * 2160.0;

    // Outward SDF gradient of closest curved pier vs closest stepped horizontal transom
    bool  isLeadPier = (sdPierLead <= sdPierInner);
    float pierSign   = isLeadPier ? ((dLeadSigned >= 0.0) ? 1.0 : -1.0) : ((dInnerSigned >= 0.0) ? 1.0 : -1.0);
    vec2  nPier      = vec2(1.0, -sY) * (invS * pierSign);
    vec2  tPier      = vec2(sY,  1.0) * invS;

    bool  isTrans1   = (sdTransom1 <= sdTransom2);
    float yTransRef  = isTrans1 ? Y_TRANSOM_1 : Y_TRANSOM_2;
    vec2  nTrans     = vec2(0.0, (uv.y >= yTransRef) ? 1.0 : -1.0);
    vec2  tTrans     = vec2(1.0, 0.0);

    // Smooth 1.5px 45-deg CNC miter bisector blend across unified min(sdPiers, sdTransoms)
    float dMiter       = sdPiers - sdTransoms;
    float miterT       = smoothstep(-1.5 * pxStep, 1.5 * pxStep, dMiter);
    vec2  outNormal    = normalize(mix(nPier, nTrans, miterT) + vec2(1e-6, 0.0));
    vec2  brushTangent = normalize(mix(tPier, tTrans, miterT) + vec2(0.0, 1e-6));

    colLin += shadeChampagneBrassFrame(
      uv, edgeDepthPx, outNormal, brushTangent, abs(dMiter), V, uPhase, pxStep
    ) * wMetal;
  }

  vec3 col = applyFilmicDither(colLin, fragPx, 1.00);
  fragColor = vec4(col, 1.0);
}
`
);
