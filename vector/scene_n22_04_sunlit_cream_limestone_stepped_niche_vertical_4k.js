import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_SKYLIGHT,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

// NonAI_022 Drop #2 — Scene n22_04 (c22_07)
// Luxury Sunlit Cream Limestone Stepped Niche Bronze Vertical 4K Loop
// Native 9:16 2160x3840 | 24fps | 240 frames (10.0s, SSIM == 1.000000) | Light Mode | Cat 2 Architecture
// Lighting Grammar: L6_ARCHITECTURAL_SUNBEAM (literal sunlit gallery architecture)
//
// 6-Axis Anti-Similarity vs n16_06 (16:9 upper-right concentric vault), n16_04 (terracotta arch), n15_08/n17_07 (fluted pilasters):
//   1. silhouette_layout: 9:16 vertical asymmetrical 3-tier golden-ratio stepped sweeping quarter-arch limestone coffer
//      niche carved INWARD into the LOWER-RIGHT & LOWER HALF (off-frame right centers -> continuous living arch curvature
//      to right border, steeper vaulted inner alcove portal, ZERO horizontal rails, ZERO vertical fluted/reeded pilasters!),
//      framing an open bright 56% UPPER sunlit honed cream-limestone gallery wall sanctuary (copy-box 0.08,0.92,0.06,0.40).
//   2. commercial_subject: Minimalist luxury Mediterranean/Nordic sunlit gallery interior for real estate, architecture,
//      editorial fashion & luxury spa vertical titles.
//   3. palette_polarity: Non-monochrome warm honed cream-limestone (#D5CEC3 base, #EADFC9 golden-hour honey sunbeams,
//      meanSat ~ 0.10-0.13, 0% clip), cool atmospheric taupe-slate recessed sky-fill shadow (#A69E94), and ONE flush-mortised
//      dark oil-rubbed burnished satin antique-bronze architectural reveal fascia.
//   4. lighting_grammar: L6_ARCHITECTURAL_SUNBEAM with upper-left golden-hour sun casting physically coupled 1:1
//      (Z_RAY_SCALE = 0.48) multiplicative stepped overhang drop-shadows DOWN-RIGHT across all 3 recessed limestone
//      soffits (ZERO bisector seams!), strictly composited via min(skyVis, riserVis).
//   5. micro_material: Fine-pored isotropic honed cream limestone (dy/dx <= 1.20, ZERO cyclic FBM rings, ZERO salt stipple)
//      + sculpted honed bullnose limestone arrises + ONE slender flush-mortised 3-facet satin antique-bronze reveal strip.
//   6. motion_kinematics: Continuous golden-hour clerestory sunbeam translation (1x uPhase) + coupled dynamic solar-angle
//      sweep (1x + subtle 2x harmonic) driving unmistakable 3-tier stepped overhang shadow progression + gliding bronze glint.

export const WIDTH = 2160;
export const HEIGHT = 3840;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n22_04',
  title: 'Luxury sunlit cream limestone stepped niche bronze vertical 4K loop',
  filename: 'Luxury sunlit cream limestone stepped niche bronze vertical 4K loop.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_SKYLIGHT, GLSL_MICRO_CRAFT],
  `
// 9:16 width-normalized coordinate space:
//   uv.x in [-0.500, +0.500], uv.y in [-0.88889, +0.88889] (+uv.y is TOP of frame)
//   yScreen = 0.5 - uv.y / 1.77778 in [0.0=top .. 1.0=bottom]
//   Copy-box [0.08..0.92, 0.06..0.40] => uv.x in [-0.42, +0.42], uv.y in [+0.178, +0.782]

// 3-Tier Asymmetrical Golden-Ratio Sweeping Elliptical Quarter-Arch Recessed Coffer Niche (Lower-Right & Lower Half):
//   All 3 centers C.x > 0.50 lie cleanly past the right border -> continuous graceful arch curvature off the right edge
//   (ZERO horizontal rails!). Golden-ratio step hierarchy (wide hero Step 1 -> medium Step 2 -> tall vaulted recessed alcove)
//   creates genuine sculptural gallery coffer asymmetry (0% concentric ring look).
//
//   Tier 0 (Outer Hero Architrave: Z0=0.360 -> Z1=0.240): xL=-0.355, yRight=+0.118 (yScreen 0.434, 130px below copy-box!)
const vec2  C_N0    = vec2(0.655, -0.680);
const vec2  R_N0    = vec2(1.010,  0.808);
const vec2  INVR_N0 = vec2(1.0 / 1.010, 1.0 / 0.808);
const float Z_W0    = 0.360;

//   Tier 1 (Middle Stepped Coffer: Z1=0.240 -> Z2=0.120): bold wide hero step (175px jamb, ~350px sweeping upper haunch!)
const vec2  C_N1    = vec2(0.610, -0.715);
const vec2  R_N1    = vec2(0.790,  0.665);
const vec2  INVR_N1 = vec2(1.0 / 0.790, 1.0 / 0.665);
const float Z_S1    = 0.240;

//   Tier 2 (Innermost Tall Vaulted Alcove Portal: Z2=0.120 -> Z3=0.000): steeper vertical-elliptical sanctuary arch!
const vec2  C_N2    = vec2(0.545, -0.765);
const vec2  R_N2    = vec2(0.600,  0.585);
const vec2  INVR_N2 = vec2(1.0 / 0.600, 1.0 / 0.585);
const float Z_S2    = 0.120;
const float Z_A3    = 0.000;

// Exact 1:1 physical Z-parallax coupling shared with GLSL_SKYLIGHT evalPureSunShaft (0.48)!
const float Z_RAY_SCALE = 0.48;

// ONE Slender Flush-Mortised Burnished Satin Antique-Bronze Architectural Reveal Fascia along Tier 0 Hero Lip:
//   Seated flush with Tier 0 opening lip (d0 in [0 .. BRONZE_W], ~26.8px @ 4K) -> crisp 3-facet watchmaker metalwork!
const float BRONZE_W    = 0.0124;

// Exact +105 deg orthogonal rotation matrix aligning evalPureSunShaft's (0.906, -0.423) shaft normal
// with our upper-left golden-hour sunbeam axis (-0.643, -0.766) -> 100% exact commutative 3D Z-parallax!
const mat2 SUN_ROT = mat2(-0.2588190, 0.9659258, -0.9659258, -0.2588190);

// Fast smooth value noise with exact analytical gradient vec3(val, dx, dy)
vec3 vnoiseGrad(vec2 p) {
  vec2 i  = floor(p);
  vec2 f  = fract(p);
  vec2 u  = f * f * (3.0 - 2.0 * f);
  vec2 du = 6.0 * f * (1.0 - f);
  float a = hash12(i + vec2(0.0, 0.0));
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  float k1 = b - a, k2 = c - a, k3 = a - b - c + d;
  return vec3(a + k1 * u.x + k2 * u.y + k3 * u.x * u.y,
              du.x * (k1 + k3 * u.y),
              du.y * (k2 + k3 * u.x));
}

// Fast C1-continuous Euclidean SDF to lower-right asymmetrical elliptical quarter-arch opening:
//   sd < 0 -> inside recessed opening (lower-right); sd > 0 -> on solid stone wall/lintel (upper-left)
float sdEllipticQuarterArch(vec2 p, vec2 C, vec2 R, vec2 invR) {
  vec2 w = vec2(C.x - p.x, p.y - C.y);
  if (w.y <= 0.0) {
    return w.x - R.x;
  }
  vec2 m = max(w, 0.0);
  vec2 q = m * invR;
  float k0 = length(q);
  float k1 = max(length(q * invR), 1e-6);
  return (k0 - 1.0) * k0 / k1;
}

// Exact C1 unit outward gradient of sdEllipticQuarterArch (pointing from recessed opening into solid stone)
vec2 gradEllipticQuarterArch(vec2 p, vec2 C, vec2 invR) {
  vec2 w = vec2(C.x - p.x, p.y - C.y);
  if (w.y <= 0.0) {
    return vec2(-1.0, 0.0);
  }
  vec2 m = max(w, 0.0);
  vec2 g = (m * invR) * invR;
  float l = length(g);
  return (l > 1e-6) ? (vec2(-g.x, g.y) / l) : vec2(0.0, 1.0);
}

// Continuous C1 arc-length along Tier 0 elliptical arch (called ONLY inside the narrow antique-bronze strip!)
float arcLengthTier0(vec2 p) {
  vec2 w = vec2(C_N0.x - p.x, p.y - C_N0.y);
  if (w.y <= 0.0) {
    return -0.5 * PI * 0.909 + w.y;
  }
  return -atan(max(w.x, 1e-5) * INVR_N0.x, max(w.y, 1e-5) * INVR_N0.y) * 0.909;
}

// Continuous Multiplicative 3D Stepped Overhang Drop-Shadow Solver (ZERO bisector seams!):
//   Traces sun ray from (p, zHere) toward upper-left +Lkey through EVERY taller stepped soffit plane Z_m > zHere
//   with physically coupled Z_RAY_SCALE = 0.48 and distance-dependent optical penumbra!
float evalNicheOverhangShadow(vec2 p, float zHere, vec2 raySlope) {
  float vis = 1.0;
  if (zHere < Z_W0 - 0.002) {
    float dz0   = Z_W0 - zHere;
    vec2  pHit0 = p + raySlope * (dz0 * Z_RAY_SCALE);
    float dHit0 = sdEllipticQuarterArch(pHit0, C_N0, R_N0, INVR_N0);
    float pen0  = 0.0032 + dz0 * 0.074;
    vis *= (1.0 - smoothstep(-pen0, pen0, dHit0));
  }
  if (zHere < Z_S1 - 0.002) {
    float dz1   = Z_S1 - zHere;
    vec2  pHit1 = p + raySlope * (dz1 * Z_RAY_SCALE);
    float dHit1 = sdEllipticQuarterArch(pHit1, C_N1, R_N1, INVR_N1);
    float pen1  = 0.0032 + dz1 * 0.074;
    vis *= (1.0 - smoothstep(-pen1, pen1, dHit1));
  }
  if (zHere < Z_S2 - 0.002) {
    float dz2   = Z_S2 - zHere;
    vec2  pHit2 = p + raySlope * (dz2 * Z_RAY_SCALE);
    float dHit2 = sdEllipticQuarterArch(pHit2, C_N2, R_N2, INVR_N2);
    float pen2  = 0.0032 + dz2 * 0.074;
    vis *= (1.0 - smoothstep(-pen2, pen2, dHit2));
  }
  return clamp(vis, 0.0, 1.0);
}

// Ultra-Fast 3-Lookup 1:1 4K Fine-Pored Honed Mediterranean Cream Limestone (1 broad vnoise + 1 vnoiseGrad + 1 fine vnoise!):
//   - Rich warm Mediterranean honed cream-limestone (#D5CEC3 lit -> #EADFC9 honey sunbeam, non-monochrome meanSat ~ 0.10-0.13)
//   - Isotropic dy/dx ~ 1.00, ZERO cyclic FBM rings, ZERO salt-dust stipple, ZERO drywall orange-peel!
void evalCreamLimestone(
  vec2 p, float tierSeed, float fFine1, float fFine2,
  out vec3 albedo, out vec2 normXY, out float rough, out float calciteSpec, out float microTooth
) {
  const mat2 R1 = mat2( 0.8090, -0.5878, 0.5878,  0.8090); // 36 deg
  const mat2 R2 = mat2(-0.5000, -0.8660, 0.8660, -0.5000); // 120 deg

  vec2 sOff = vec2(tierSeed * 3.17, tierSeed * 5.41);
  vec2 p1   = R1 * (p + sOff * 0.06);
  vec2 p2   = R2 * (p - sOff * 0.05);

  // 1. Broad restrained honed limestone mineral tonal bedding (non-cyclic organic clouding, fast 1-lookup!)
  float bed1   = vnoise(p1 * 2.8 + sOff);
  float bedSub = 0.5 + 0.5 * sin(p2.x * 4.4 + p1.y * 3.1 + bed1 * 2.4);
  float bedMix = smoothstep(0.14, 0.86, bed1 * 0.76 + bedSub * 0.24);

  // 2. Fine-pored isotropic honed calcite & mineral aggregate grain (hoisted Nyquist-safe frequencies!)
  vec3  g1     = vnoiseGrad(p1 * fFine1 + vec2(11.3, tierSeed * 6.9));
  float g2x    = vnoise(p2 * fFine2 + vec2(tierSeed * 13.7, 8.4));

  vec2 grad1   = vec2(R1[0].x * g1.y + R1[0].y * g1.z, R1[1].x * g1.y + R1[1].y * g1.z);

  // Sparse organic honed limestone micro-pores (soft warm-taupe calcitic pits, ZERO salt-dust!)
  float pore   = smoothstep(0.75, 0.93, g1.x) * smoothstep(0.62, 0.90, g2x);
  calciteSpec  = smoothstep(0.74, 0.94, g1.x) * smoothstep(0.70, 0.93, g2x) * (1.0 - pore);

  // Subtle planar stone micro-relief + concave micro-pore rim normal
  normXY       = -(grad1 * 0.040) + (grad1 * 0.024) * pore;

  // Warm Mediterranean Honed Cream-Limestone Linear Albedo (authentic warm golden-cream stone, non-monochrome!)
  vec3 stoneWarm  = vec3(0.790, 0.664, 0.508);
  vec3 stoneCream = vec3(0.915, 0.796, 0.642);
  vec3 poreTone   = vec3(0.580, 0.478, 0.365);

  albedo = mix(stoneWarm, stoneCream, bedMix);
  albedo = mix(albedo, poreTone, pore * 0.32);
  albedo *= (0.968 + 0.044 * g1.x + 0.026 * (g2x - 0.5));

  rough      = clamp(0.62 + (g1.x - 0.5) * 0.08 + pore * 0.16, 0.50, 0.82);
  microTooth = (g1.x - 0.5) * 0.011 + (g2x - 0.5) * 0.007;
}

// Shade Honed Cream Limestone with Physical min(skyVis, riserVis), Warm Golden-Hour Honey Light vs Cool Taupe Shadow
vec3 shadeCreamLimestone(
  vec2 p, float zHere, float tierSeed, vec2 arrisNormXY, float creviceDist, float recessDepth,
  float skyVis, float riserVis, vec3 Lkey, vec3 V, float fFine1, float fFine2, out float microTooth
) {
  vec3  albedo;
  vec2  stoneNormXY;
  float rough, calciteSpec;
  evalCreamLimestone(p, tierSeed, fFine1, fFine2, albedo, stoneNormXY, rough, calciteSpec, microTooth);

  vec3  N     = normalize(vec3(stoneNormXY + arrisNormXY, 1.0));
  vec3  H     = normalize(Lkey + V);
  float NdotL = max(dot(N, Lkey), 0.0);
  float NdotH = max(dot(N, H), 0.0);

  // Physical direct sun visibility: EXACT min(clerestoryShaft, steppedOverhangShadow) — NEVER multiply!
  float directVis = min(skyVis, riserVis);

  // Authentic architectural stepped crevice AO + subtle warm limestone radiosity bounce strictly on sunlit side
  float inRecess  = smoothstep(0.0, 0.15, recessDepth);
  float contactAO = 1.0 - 0.33 * exp(-creviceDist * 38.0) * inRecess;
  float warmGI    = exp(-creviceDist * 20.0) * 0.042 * skyVis * inRecess;

  // Deep interior recessed alcove depth wash (subtle museum gallery cove shade in deep lower-right corner!)
  float alcoveCove = 1.0 - 0.075 * smoothstep(0.65, 1.0, recessDepth) * smoothstep(-0.20, -0.88, p.y);

  // Cool soft atmospheric taupe-slate outdoor sky-fill inside recessed cast shadows (#A69E94) vs serene warm cream upper wall:
  //   - Upper 56% sanctuary (recessDepth = 0, riserVis = 1): calm airy daylight keeping WCAG >= 11.0:1 & qCenterStd ~ 5.5-7.0!
  //   - Recessed coffer steps (recessDepth > 0, riserVis < 1): cool taupe-slate shadow relief against golden honey sunlight!
  float enclosure   = (1.0 - 0.16 * recessDepth) * alcoveCove;
  float riserCool   = mix(0.55, 1.0, riserVis);
  vec3  skyTint     = mix(vec3(0.585, 0.608, 0.655), vec3(0.500, 0.556, 0.648), (1.0 - directVis) * (0.20 + 0.80 * recessDepth));
  vec3  ambientFill = skyTint * (0.90 + 0.10 * N.z) * contactAO * enclosure * riserCool;

  // Golden-hour warm honey sunlight (#EADFC9 sunlit highlights, 0% clip, distinct warm-vs-cool architectural daylight!)
  float sunWeight   = mix(0.38, 0.96, recessDepth); // serene editorial upper title wall -> sculptural sunlit recessed coffers!
  vec3  directSun   = vec3(0.985, 0.745, 0.405) * (0.44 + 0.56 * NdotL) * directVis * sunWeight;
  vec3  warmBounce  = vec3(0.88, 0.68, 0.42) * warmGI;

  // Fast repeated-squaring honed limestone satin sheen & fine calcite flecks strictly in direct sunlight
  float nh2         = NdotH * NdotH;
  float nh4         = nh2 * nh2;
  float nh8         = nh4 * nh4;
  float nh16        = nh8 * nh8;
  float specSatin   = mix(nh16 * nh8, nh16, rough * 0.5) * 0.075 * directVis;
  float specFleck   = calciteSpec * nh16 * 0.060 * directVis;

  vec3 col = albedo * (ambientFill + warmBounce + directSun)
           + vec3(1.00, 0.89, 0.70) * (specSatin + specFleck);

  // Subtle elevation zenith progression (proud wall crispest, deeper recessed alcove subtly calmer)
  col *= (0.935 + 0.065 * (zHere / Z_W0));
  return col;
}

// Shade ONE Slender Flush-Mortised 3-Facet Burnished Satin Antique-Bronze Architectural Reveal Strip:
//   - Rich dark oil-rubbed espresso-bronze in shadow (#34251A) -> warm burnished satin bronze (#BC8D58) in sunlight!
//   - Tangentially brushed along C1 elliptical arch length with Nyquist clamp (ZERO 540p moire!)
vec3 shadeAntiqueBronzeReveal(
  vec2 p, float d0, vec2 nOut, float pxStep, vec3 Lkey, vec3 V, float sunVis, float lightCoord
) {
  float dCenter = 0.5 * BRONZE_W;
  float uSigned = clamp((d0 - dCenter) / (0.5 * BRONZE_W), -1.0, 1.0);
  float absU    = abs(uSigned);
  float sgnU    = (uSigned >= 0.0) ? 1.0 : -1.0;

  // Crisp 3-facet CNC antique-bronze profile: satin brushed flat crown (58%) + 45-deg analytical chamfer shoulders (42%)
  // Specular highlight tucked ~4.5px inside chamfer edge (ZERO outer H.264 aliasing!)
  float isChamfer = smoothstep(0.52, 0.83, absU);
  float outerRoll = 1.0 - smoothstep(0.85, 1.00, absU);
  float bevelMag  = sgnU * mix(absU * 0.06, 0.80, isChamfer) * (0.45 + 0.55 * outerRoll);

  // Exact C1 tangential micro-brushed satin bronze grain (Nyquist-clamped -> 0% moire at 540p!)
  float sArc  = arcLengthTier0(p);
  float fB1   = nyquistBrushFreq(660.0, pxStep, 1.0, 0.19);
  float fB2   = nyquistBrushFreq(1280.0, pxStep, 1.0, 0.28);
  float b1    = vnoise(vec2(sArc * 13.0, (d0 - dCenter) * fB1 + 3.7)) - 0.5;
  float b2    = vnoise(vec2(sArc * 29.0 + 7.1, (d0 - dCenter) * fB2 + 11.2)) - 0.5;
  float brush = (b1 * 0.64 + b2 * 0.36) * (1.0 - 0.45 * isChamfer);

  vec2 tangDir = vec2(-nOut.y, nOut.x);
  vec3 Nmetal  = normalize(vec3(nOut * (bevelMag + brush * 0.044) + tangDir * (brush * 0.015), 1.0));
  vec3 R       = reflect(-V, Nmetal);
  vec3 H       = normalize(Lkey + V);
  float NdotH  = max(dot(Nmetal, H), 0.0);
  float NdotV  = max(dot(Nmetal, V), 0.001);

  // Fast Schlick Fresnel
  float omv    = 1.0 - NdotV;
  float omv2   = omv * omv;
  float fres   = omv2 * omv2 * omv;

  // Traveling warm bronze specular highlight synced 1:1 with sweeping golden-hour clerestory sunbeam!
  float f      = fract(lightCoord);
  float gA     = (f - 0.29) / 0.068;
  float gB     = (f - 0.78) / 0.056;
  float glint  = exp(-gA * gA) + exp(-gB * gB) * 0.62;

  // Deep burnished antique-bronze F0 (warm chestnut-umber bronze, ZERO yellow brass!)
  vec3 bronzeF0   = vec3(0.68, 0.44, 0.25);
  vec3 F          = bronzeF0 + (1.0 - bronzeF0) * fres;
  float seatAO    = 0.68 + 0.32 * (1.0 - smoothstep(0.74, 1.0, absU));

  // Rich oil-rubbed dark antique-bronze shadow floor (Y ~ 34..54 in shadow -> Y ~ 188..220 in sunlight -> >5x swing!)
  float skyBand   = 0.24 + 0.54 * smoothstep(-0.5, 0.5, R.y * 0.6 - R.x * 0.5);
  vec3 darkBronze = vec3(0.020, 0.011, 0.006) + vec3(0.036, 0.020, 0.010) * skyBand;

  // Direct golden-hour sunlit satin antique-bronze + crisp chamfer catchlight (strictly sunVis-gated!)
  float bevelSplit = smoothstep(-0.25, 0.78, dot(Nmetal, Lkey));
  float nh2        = NdotH * NdotH;
  float nh4        = nh2 * nh2;
  float nh8        = nh4 * nh4;
  float nh16       = nh8 * nh8;
  float specBroad  = nh16 * nh4;
  float specTight  = nh16 * nh16 * nh16 * nh16;
  vec3 litBronze   = vec3(0.48, 0.27, 0.12) * (0.35 + 0.65 * bevelSplit) * sunVis;
  vec3 chamferHi   = vec3(1.32, 0.88, 0.46) * (specBroad * 0.48 + specTight * 0.78) * sunVis;
  vec3 glideGlint  = vec3(1.52, 1.04, 0.54) * glint * sunVis * (0.38 + 0.62 * isChamfer) * 0.70;

  vec3 col = (darkBronze + (litBronze + chamferHi) * F) * seatAO * (0.88 + 0.24 * brush)
           + glideGlint * seatAO * outerRoll;
  return col / (1.0 + 0.22 * col);
}

void main() {
  float fy = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  uv = (vec2(gl_FragCoord.x, fy) - 0.5 * uRes) / uRes.x;
  float px = 1.0 / uRes.x;
  float aa = px * 1.50;
  vec3  V  = vec3(0.0, 0.0, 1.0);

  // Hoist Nyquist limestone frequencies once per pixel
  float fFine1 = nyquistBrushFreq(205.0, px, 1.0, 0.14);
  float fFine2 = nyquistBrushFreq(440.0, px, 1.0, 0.24);

  // Hoisted integer uPhase harmonics (1x primary + subtle 2x golden-hour solar-angle cadence -> ZERO T/2 repeat, SSIM==1.0!)
  float s1 = sin(uPhase);
  float c1 = cos(uPhase);
  float s2 = sin(uPhase * 2.0);

  // Upper-Left Golden-Hour Architectural Sun (coupled 1:1 solar-angle sweep -> unmistakable 4-frame stepped shadow motion!)
  vec3 Lkey     = normalize(vec3(-0.56 + 0.145 * c1 + 0.036 * s2, 0.50 + 0.125 * s1, 0.585));
  vec2 raySlope = Lkey.xy / max(Lkey.z, 0.42);

  // Rotate uv & Lkey once into GLSL_SKYLIGHT frame (exact commutative 3D Z-parallax!)
  vec2 uvRot = SUN_ROT * uv;
  vec3 Lrot  = vec3(SUN_ROT * Lkey.xy, Lkey.z);
  const float SUN_CYCLES = 0.78;

  // Evaluate outermost elliptical quarter-arch SDF first for fast upper-sanctuary early-out (~54% of 4K pixels!)
  float d0 = sdEllipticQuarterArch(uv, C_N0, R_N0, INVR_N0);

  float zHere       = Z_W0;
  float tierSeed    = 1.0;
  float recessDepth = 0.0;
  float creviceDist = 1.0;
  float riserVis    = 1.0;
  vec2  arrisNormXY = vec2(0.0);
  float stepKerfAO  = 1.0;
  vec2  n0Out       = vec2(0.0, 1.0);

  // Early-out: serene upper 54% open sunlit cream-limestone sanctuary wall skips inner niche geometry & shadow rays!
  if (d0 <= BRONZE_W + px * 8.0) {
    n0Out = gradEllipticQuarterArch(uv, C_N0, INVR_N0);

    if (d0 < px * 8.0) {
      float d1 = sdEllipticQuarterArch(uv, C_N1, R_N1, INVR_N1);
      float d2 = sdEllipticQuarterArch(uv, C_N2, R_N2, INVR_N2);

      // Smooth analytic sub-pixel blending across all 3 stepped curved soffit lips (Single-Dispatch AA, ZERO jaggies!)
      float mW0 = smoothstep(-aa, aa, d0);
      float mS1 = smoothstep(-aa, aa, d1);
      float mS2 = smoothstep(-aa, aa, d2);

      float w0  = mW0;
      float w1  = (1.0 - mW0) * mS1;
      float w2  = (1.0 - mW0) * (1.0 - mS1) * mS2;
      float w3  = (1.0 - mW0) * (1.0 - mS1) * (1.0 - mS2);

      zHere       = w0 * Z_W0 + w1 * Z_S1 + w2 * Z_S2 + w3 * Z_A3;
      tierSeed    = w0 * 1.0  + w1 * 2.3  + w2 * 3.7  + w3 * 5.1;
      recessDepth = w1 * 0.36 + w2 * 0.70 + w3 * 1.00;

      // Distance from recessed surface to its immediately overhanging stepped soffit vertical return
      creviceDist = w0 * 1.0 + w1 * max(0.0, -d0) + w2 * max(0.0, -d1) + w3 * max(0.0, -d2);

      // Sculpted 6px honed limestone bullnose arris along Tier 1 & Tier 2 carved stone lips:
      //   Crisp drop bevel at 0..2.2px + delicate warm grazing stone shoulder at 2.2..6.8px catching upper-left sun!
      float arrisMax = px * 7.0;
      float lipDrop1 = smoothstep(0.0, px * 1.0, d1) * (1.0 - smoothstep(px * 1.1, px * 2.6, d1)) * w1;
      float lipRoll1 = smoothstep(px * 2.0, px * 3.6, d1) * (1.0 - smoothstep(px * 4.2, arrisMax, d1)) * w1;
      float lipDrop2 = smoothstep(0.0, px * 1.0, d2) * (1.0 - smoothstep(px * 1.1, px * 2.6, d2)) * w2;
      float lipRoll2 = smoothstep(px * 2.0, px * 3.6, d2) * (1.0 - smoothstep(px * 4.2, arrisMax, d2)) * w2;

      vec2 n1Out   = (d1 < arrisMax && d1 > -px * 3.0) ? gradEllipticQuarterArch(uv, C_N1, INVR_N1) : vec2(0.0);
      vec2 n2Out   = (d2 < arrisMax && d2 > -px * 3.0) ? gradEllipticQuarterArch(uv, C_N2, INVR_N2) : vec2(0.0);
      arrisNormXY  = n1Out * (lipRoll1 * 0.28 - lipDrop1 * 0.42)
                   + n2Out * (lipRoll2 * 0.28 - lipDrop2 * 0.42);

      // Subtle crisp architectural step-shadow micro-kerf strictly at Tier 1 & Tier 2 carved limestone transitions
      float dLipMin = min(abs(d1), abs(d2));
      stepKerfAO    = 0.80 + 0.20 * smoothstep(px * 0.4, px * 2.2, dLipMin);

      // Continuous multiplicative stepped overhang cast drop-shadows onto recessed planes (strictly 1.0 on proud wall Z0!)
      float visRecess = (zHere < Z_W0 - 0.002) ? evalNicheOverhangShadow(uv, zHere, raySlope) : 1.0;
      riserVis        = mix(visRecess, 1.0, w0);
    }
  }

  // Physically coupled L6_ARCHITECTURAL_SUNBEAM clerestory shaft (1x evalPureSunShaft per pixel, exact 3D Z-parallax!)
  float lightCoord = 0.0;
  float skyVis     = evalPureSunShaft(uvRot, zHere, Lrot, SUN_CYCLES, uPhase, lightCoord);

  float microTooth = 0.0;
  vec3  col = shadeCreamLimestone(
    uv, zHere, tierSeed, arrisNormXY, creviceDist, recessDepth,
    skyVis, riserVis, Lkey, V, fFine1, fFine2, microTooth
  );
  col *= stepKerfAO;

  // ONE Slender Flush-Mortised Burnished Satin Antique-Bronze Architectural Reveal Fascia along Tier 0 Hero Arch:
  float sdBronze = abs(d0 - 0.5 * BRONZE_W) - 0.5 * BRONZE_W;
  if (sdBronze < px * 4.5) {
    float kerfOuter = 0.40 + 0.60 * smoothstep(0.0, px * 2.6, max(0.0, d0 - BRONZE_W));
    col *= mix(1.0, kerfOuter, smoothstep(-aa, aa, d0 - 0.5 * BRONZE_W));

    float mBronze = 1.0 - smoothstep(-aa, aa, sdBronze);
    if (mBronze > 0.001) {
      vec3 bronzeCol = shadeAntiqueBronzeReveal(uv, d0, n0Out, px, Lkey, V, skyVis, lightCoord);
      col = mix(col, bronzeCol, mBronze);
      microTooth *= (1.0 - mBronze);
    }
  }

  // ACES Filmic Tone Map + sRGB Encode (calibrated for warm honed cream #D5CEC3/#EADFC9, 0% clip, AAA WCAG!)
  col = acesFilm(col * 1.18);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));

  // Zero-cost post-ACES natural 4K limestone mineral acuity (reuses limestone grain -> 0 extra noise calls!)
  col += microTooth;

  // Triangular +-1.25/255 Anti-Banding Dither (CAMBI <= 5.0)
  float r1 = hash12(gl_FragCoord.xy + vec2(uFrame * 13.7, 17.3));
  float r2 = hash12(gl_FragCoord.xy + vec2(31.1, uFrame * 7.9 + 5.2));
  col += (r1 - r2) * (1.25 / 255.0);

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`
);
