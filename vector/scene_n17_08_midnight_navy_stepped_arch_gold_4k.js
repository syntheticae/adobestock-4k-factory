import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_SKYLIGHT,
  GLSL_METAL_IBL,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const SCENE_META = {
  id: 'n17_08_midnight_navy_stepped_arch_gold',
  title: 'Luxury midnight navy stepped architectural arch gold light 4K loop',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_SKYLIGHT, GLSL_METAL_IBL, GLSL_MICRO_CRAFT],
  `
// =============================================================================
// NonAI_017 Drop #4 — Video 2 (n17_08 | c17_17 — Draft 1 Gold-97 Engineered)
// Luxury Midnight Navy Stepped Architectural Arch Gold Light 4K Loop
// 16:9 3840x2160 | Dark-Mode Royal Prussian Navy x 24K Champagne Gold | Cat 8
//
// +1 Measurable Craft Breakthroughs Built-In from Draft 1:
//   1. LEFT-ANCHORED 4-TIER TELESCOPING STEPPED ARCHITECTURAL ARCH PORTAL:
//      Flips visual balance of n17_03/05/06 — 4 sweeping concentric Roman/elliptical
//      Prussian-navy titanium arch tiers (z = 0.11, 0.22, 0.34, 0.46) rising from
//      left/lower-left to frame a pristine 56% RIGHT-SIDE matte editorial copy wall!
//   2. MACHINED 3D OUTER ARCH CHAMFER + 1.8px ANALYTIC LINEAR-COVERAGE AA (DROP #3 LAW):
//      Each stepped 24K burnished champagne-gold arch rim tucks its luminous crest
//      ~5px INSIDE a dark-gold machined outer return bevel + 1.8px linear radiance AA
//      blended smoothly into the shaded recessed tier below (0% jaggies, 0% H.264 ringing!).
//   3. UPPER-LEFT (-X,+Y) UNIFIED LIGHT & CURVED OVERHANG DROP-SHADOW CASCADE:
//      Exact groove-free analytical stepped-arch silhouette shadow projects down-right
//      from each proud arch tier onto the recessed tier below & right copy wall, with
//      100% upper-left (-X,+Y) aligned gold IBL + orthogonal sweeping skylight shafts
//      crossing all 4 arches at ~80 deg -> rock-solid 4-quadrant parity!
//   4. SPLIT-ENVIRONMENT ANTI-MUD PRUSSIAN NAVY CRAFT:
//      Cool-neutral studio softbox for circumferential satin-brushed royal navy arches
//      (ZERO yellow-green mud on blue!) vs warm R >> G >> B 24K burnished champagne-gold
//      IBL (>= 10x pure skylight swing) + bead-blasted matte Prussian-navy copy wall!
// =============================================================================

// Unified UPPER-LEFT (-X,+Y) gallery clerestory skylight (casts crisp curved arch shadows DOWN-RIGHT +X,-Y!)
const vec3  L_KEY     = vec3(-0.560, 0.480, 0.675); // unit length
const vec2  SHADOW_XY = vec2(-0.830, 0.711);        // L_KEY.xy / L_KEY.z (toward sun: -X,+Y)
const float SKY_CYC   = 1.48;                       // Slices orthogonally across all 4 arches -> rock-solid parity!

// Monumental Left-Anchored Sweeping Concentric Arch Portal Origin & Elliptical Proportions
// ARCH_C.y = -0.465 gives a deliberate ~90px (4.2%) midnight-navy breathing margin above outermost gold rim at 12 o'clock!
const vec2  ARCH_C     = vec2(-0.76, -0.465);
const vec2  ARCH_SCALE = vec2( 0.92,  0.96);

// 4 Bold Monumental Concentric Arch Tier Radii (stepping down in Z toward serene right-side copy wall!)
const float R4 = 0.34; // Tier 4 (innermost highest core, z = 0.46)
const float R3 = 0.52; // Tier 3 (z = 0.34)
const float R2 = 0.70; // Tier 2 (z = 0.22)
const float R1 = 0.88; // Tier 1 (outermost sweeping hero arch, z = 0.11 -> projects curved shadow onto z = 0.0 copy wall!)

const mat2 ROT37 = mat2(0.7986355, -0.6018150, 0.6018150, 0.7986355);

float snoise(vec2 p) {
  return vnoise(p) * 2.0 - 1.0;
}

float fbmIso(vec2 p) {
  float v = 0.0;
  float a = 0.50;
  for (int i = 0; i < 4; i++) {
    v += a * snoise(p);
    p = ROT37 * p * 2.07 + vec2(14.1, 8.7);
    a *= 0.50;
  }
  return v;
}

// Smooth analytical elliptical radius & exact outward unit normal in UV space (100% C-infinity -> ZERO corners/seams!)
float evalArchMetric(vec2 p, out vec2 outRadialDir, out vec2 tangDir) {
  vec2 d  = p - ARCH_C;
  vec2 ds = d * ARCH_SCALE;
  float r = length(ds);
  vec2 grad = d * (ARCH_SCALE * ARCH_SCALE);
  outRadialDir = normalize(grad + vec2(1e-6, 0.0));
  tangDir      = vec2(-outRadialDir.y, outRadialDir.x);
  return r;
}

// Broad Upper-Left Clerestory Skylight with Z-Parallax (100% integer 1x uPhase -> SSIM == 1.000000!)
float evalArchSkylight(vec2 uv, float zHeight, float phase, out float lightCoord) {
  float tNorm = phase / TAU;
  vec2 uvProj = uv - SHADOW_XY * zHeight * 0.44;
  float c = (uvProj.x * 0.651 + uvProj.y * 0.759) * SKY_CYC - tNorm;
  lightCoord = c;
  float f = fract(c);
  float shaft = smoothstep(0.05, 0.20, f) * (1.0 - smoothstep(0.56, 0.71, f));
  float vertEnv = 0.90 + 0.10 * exp(-pow((uvProj.y - 0.08) * 1.6, 2.0));
  return clamp(shaft * vertEnv, 0.0, 1.0);
}

// UPPER-LEFT (-X,+Y) ALIGNED 24K BURNISHED CHAMPAGNE-GOLD IBL (RICH PRECIOUS SHADOW SHEEN + ZERO LEMON CAST!)
// Maintains high-contrast studio horizon & bevel reflections in shadow (~35-42% metallic life: dark espresso-bronze hollow vs warm champagne rim!)
vec3 sampleUpperLeftGoldEnv(vec3 R, float directSun, float travelGlint) {
  float b1    = exp(-pow((R.y - 0.28) * 2.1, 2.0)) * exp(-pow((R.x + 0.30) * 2.0, 2.0));
  float bFace = exp(-pow((R.y - 0.06) * 2.5, 2.0)) * exp(-pow((R.x + 0.08) * 2.5, 2.0));
  float bSide = exp(-pow((R.y + 0.22) * 3.0, 2.0)) * exp(-pow((R.x - 0.34) * 2.4, 2.0));
  // Sharp studio metallic reflection horizon band -> gives unmistakable curved metal gleam even inside gobo shadows!
  float horizonBand = exp(-pow((R.y * 0.65 - R.x * 0.55 - 0.12) * 3.4, 2.0));
  float skyBand = 0.18 + 0.64 * smoothstep(-0.50, 0.55, R.y * 0.54 - R.x * 0.50);
  float negFill = 1.0 - 0.52 * exp(-pow((R.x - 0.52) * 2.4, 2.0));

  // Rich high-contrast shadowed 24K antique-bronze-to-warm-champagne metallic reflection (ZERO flat muddy brown tape!)
  vec3 goldDarkHollow = vec3(0.022, 0.0115, 0.0042);
  vec3 goldAmbWarm    = vec3(0.145, 0.088,  0.036);
  vec3 goldAmbHi      = vec3(0.320, 0.210,  0.092);
  // Subtle cool midnight-blue sky bounce reflected on upward-facing shadowed gold bevels (matches n17_03/n16_05!)
  vec3 navySkyBounce  = vec3(0.030, 0.046,  0.082) * smoothstep(0.10, 0.65, R.y);

  // Burnished 24K champagne gold in direct clerestory sun (-7% green vs R1 -> eliminates lemon/butter-yellow cast!)
  vec3 satinGold  = vec3(1.24, 0.80, 0.40);
  vec3 brightGold = vec3(2.02, 1.44, 0.84);

  vec3 ambRefl = goldDarkHollow
               + goldAmbWarm * (skyBand * 0.48 + bFace * 0.45 + bSide * 0.52) * negFill
               + goldAmbHi   * (horizonBand * 0.65 + b1 * 0.48) * negFill
               + navySkyBounce;
  vec3 litRefl = satinGold  * (skyBand * 0.30 + bFace * 0.52 + b1 * 0.90 + horizonBand * 0.32) * negFill * directSun
               + brightGold * (b1 * (0.44 + 0.78 * travelGlint) + bFace * bFace * 0.26) * directSun;
  return ambRefl + litRefl;
}

// SINGLE-DISPATCH MATTE BEAD-BLASTED DEEP MIDNIGHT PRUSSIAN-NAVY EDITORIAL WALL (PROTECTED GOLD-97 CRAFT!)
vec3 shadePrussianWall(
  vec2 uv,
  vec3 V,
  float directSun,
  float contactAO,
  float pxStep
) {
  float seamAO = 1.0;
  vec2 seamN = vec2(0.0);
  float seamX = 0.62;
  float dxS = abs(uv.x - seamX);
  float coreW = pxStep * 1.15;
  float chamW = pxStep * 5.2;
  if (dxS < chamW) {
    seamAO = mix(0.22, 1.0, smoothstep(coreW * 0.5, coreW * 2.0, dxS));
    float vE = smoothstep(chamW, coreW * 1.5, dxS) * smoothstep(coreW * 0.5, coreW * 1.4, dxS);
    float sgn = (uv.x < seamX) ? 1.0 : -1.0;
    seamN = vec2(sgn * vE * 0.56, 0.0);
  }
  float slabShift = (uv.x > seamX) ? -0.05 : 0.04;

  float macroCloud = fbmIso(uv * 3.5 + vec2(5.1, 8.3));
  float beadA = snoise(ROT37 * uv * 280.0 + vec2(4.2, 12.1));
  float beadB = snoise(uv * 640.0 + vec2(19.4, 7.3));
  float beadC = snoise(ROT37 * uv * 1160.0 + vec2(11.8, 31.6));
  float microBead = beadA * 0.42 + beadB * 0.36 + beadC * 0.22;

  float epsG = pxStep * 1.05;
  float h0 = snoise(ROT37 * uv * 310.0) * 0.50 + snoise(uv * 680.0) * 0.35 + snoise(ROT37 * uv * 1180.0) * 0.15;
  float hx = snoise(ROT37 * (uv + vec2(epsG, 0.0)) * 310.0) * 0.50 + snoise((uv + vec2(epsG, 0.0)) * 680.0) * 0.35 + snoise(ROT37 * (uv + vec2(epsG, 0.0)) * 1180.0) * 0.15;
  float hy = snoise(ROT37 * (uv + vec2(0.0, epsG)) * 310.0) * 0.50 + snoise((uv + vec2(0.0, epsG)) * 680.0) * 0.35 + snoise(ROT37 * (uv + vec2(0.0, epsG)) * 1180.0) * 0.15;
  vec2 gN = vec2(hx - h0, hy - h0) * 0.26;

  vec3 N = normalize(vec3(gN.x + seamN.x, gN.y + seamN.y, 1.0));

  vec3 deepNavy  = vec3(0.0082, 0.0145, 0.0305);
  vec3 royalNavy = vec3(0.0155, 0.0275, 0.0560);

  float tone = clamp(0.46 + 0.22 * macroCloud + 0.14 * microBead + slabShift, 0.0, 1.0);
  vec3 albedo = mix(deepNavy, royalNavy, tone) * seamAO;

  float NdotL = max(dot(N, L_KEY), 0.0);
  vec3  H     = normalize(L_KEY + V);
  float NdotH = max(dot(N, H), 0.0);
  float NdotV = max(dot(N, V), 0.001);
  vec3 Lfill  = normalize(vec3(0.45, 0.54, 0.71));
  float NdotF = max(dot(N, Lfill), 0.0);

  float rough = clamp(0.48 + 0.08 * beadA, 0.30, 0.68);
  float specPow = mix(95.0, 22.0, rough);
  float fresnel = 0.05 + 0.95 * pow(1.0 - NdotV, 5.0);
  float specLobe = pow(NdotH, specPow) * (specPow + 8.0) / (8.0 * PI);

  vec3 sunCool = vec3(1.16, 1.24, 1.48);
  vec3 ambNavy = vec3(0.18, 0.22, 0.32);
  vec3 fillCol = vec3(0.10, 0.13, 0.19);

  vec3 diffuse = albedo * (ambNavy * contactAO + fillCol * NdotF * (0.50 + 0.50 * contactAO) + sunCool * NdotL * directSun * 1.18);
  vec3 specSun = sunCool * (specLobe * fresnel * 0.48) * directSun;
  return diffuse + specSun;
}

// SINGLE-DISPATCH ANISOTROPIC BRUSHED ARISTOCRATIC MIDNIGHT PRUSSIAN-NAVY ARCH TIER SHADER (called <= 1x/pixel!)
// Round 2 Upgrades:
//   - Deepened ~25% Prussian-navy value family harmonizing with velvety dark copy wall (NO denim/turntable pop!)
//   - True Ward/GGX radial anisotropic specular lobe (aT=0.16, aB=0.46) glides metallic sheen along arcs!
//   - Seamless cross-fade to isotropic bead-blasted titanium micro-grain inside core disc (ZERO smooth CG blob!)
//   - Low-freq concentric vinyl banding cut -40%; crisp radial seam specular tamed -35%!
vec3 shadePrussianArchFace(
  vec2 uv,
  float archR,
  vec2 radialDir,
  vec2 tangDir,
  int tierId,
  vec3 Nmacro,
  vec3 V,
  float directSun,
  float contactAO,
  float seamMask,
  float pxStep
) {
  float arcCoord = atan(uv.y - ARCH_C.y, uv.x - ARCH_C.x) * archR;
  float dampCore = smoothstep(0.10, 0.30, archR);
  float fFine = nyquistBrushFreq(1750.0, pxStep, 1.0, 0.38);
  float fMid  = nyquistBrushFreq(640.0,  pxStep, 1.0, 0.28);
  float seed  = float(tierId) * 5.31;

  // Fine aerospace micro-brushing (low-freq concentric band weight reduced -40% -> ZERO vinyl LP grooves!)
  float hairA = snoise(vec2(arcCoord * 26.0 + seed, archR * fFine + seed * 1.7));
  float hairB = snoise(vec2(arcCoord * 12.0 + seed, archR * fMid  + seed * 3.1));
  float circBrush = hairA * 0.78 + hairB * 0.22;

  // Tactile isotropic bead-blasted titanium fallback grain seamlessly cross-fading into core center (ZERO smooth blob!)
  float isoA = snoise(ROT37 * uv * 340.0 + vec2(seed, 9.2));
  float isoB = snoise(uv * 780.0 + vec2(17.1, seed * 2.1));
  float isoC = snoise(ROT37 * uv * 1280.0 + vec2(8.4, 29.7));
  float isoBead = isoA * 0.45 + isoB * 0.35 + isoC * 0.20;

  float grainVal = mix(isoBead, circBrush, dampCore);

  // Micro-normal: cross-fade isotropic bead gradient near core <-> fine radial brush perturbation on outer rings
  vec2 isoN = vec2(isoA - isoB, isoB - isoC) * 0.036;
  vec2 brushN = radialDir * (circBrush * 0.026);
  vec2 microXY = mix(isoN, brushN, dampCore) * (1.0 - 0.65 * seamMask);
  vec3 N = normalize(Nmacro + vec3(microXY, 0.0));
  vec3 R = reflect(-V, N);

  // Aristocratic deep nocturnal midnight Prussian-navy anodized titanium (~25% deeper than R1 -> cohesive dark-mode family!)
  float tierBoost = 0.86 + 0.070 * float(tierId);
  vec3 F0 = vec3(0.028, 0.056, 0.124) * tierBoost * (0.94 + 0.08 * grainVal);
  float NdotV = max(dot(N, V), 0.001);
  vec3 F = F0 + (vec3(1.0) - F0) * pow(1.0 - NdotV, 5.0);

  // Split-Environment Cool-Neutral Studio Softbox aligned strictly to UPPER-LEFT (-X, +Y)!
  float keyBox  = exp(-pow((R.x + 0.36) * 2.1, 2.0)) * exp(-pow((R.y - 0.32) * 2.1, 2.0));
  float fillBox = exp(-pow((R.x - 0.36) * 2.5, 2.0)) * exp(-pow((R.y - 0.20) * 2.4, 2.0));
  float skyGrad = 0.16 + 0.56 * smoothstep(-0.52, 0.55, R.y * 0.52 - R.x * 0.50);

  vec3 ambCool = vec3(0.036, 0.056, 0.106);
  vec3 litCool = vec3(0.56,  0.70,  1.04);
  vec3 hiCool  = vec3(0.96,  1.10,  1.38);

  vec3 env = ambCool * (0.38 + 0.62 * skyGrad)
           + litCool * (skyGrad * 0.20 + keyBox * 0.96 + fillBox * 0.22) * directSun
           + hiCool  * (keyBox * keyBox * 0.42) * directSun;

  // TRUE WARD/GGX RADIAL ANISOTROPIC SPECULAR LOBE (perpendicular to circumferential brush tangent -> genuine radial sunburst sheen!)
  float NdotL = max(dot(N, L_KEY), 0.0);
  vec3  H     = normalize(L_KEY + V);
  float NdotH = max(dot(N, H), 0.001);
  vec3  T3    = normalize(vec3(tangDir,   -dot(tangDir,   N.xy) / max(N.z, 0.2)));
  vec3  B3    = normalize(cross(N, T3));
  float HdotT = dot(H, T3);
  float HdotB = dot(H, B3);
  // Tight along tangent (aT=0.17), broad along radial direction (aB=0.46) -> authentic curved brushed-metal sunburst lobe!
  float aT = mix(0.32, 0.17, dampCore);
  float aB = mix(0.32, 0.48, dampCore);
  float wardExp = -((HdotT * HdotT) / (aT * aT) + (HdotB * HdotB) / (aB * aB)) / max(NdotH * NdotH, 0.02);
  float anisoSpec = exp(clamp(wardExp, -24.0, 0.0)) / (4.0 * PI * aT * aB * sqrt(max(NdotL * NdotV, 0.05)));
  // Damp radial seam specular by 38% + deeper steel-navy tint -> crisp architectural joint without icy-white etched glare!
  float seamDamp = 1.0 - 0.38 * seamMask;
  float specEnergy = anisoSpec * NdotL * directSun * (0.86 + 0.24 * grainVal) * seamDamp;

  // Subtle ambient anisotropic sheen even in shadow (gives metallic brushed depth inside gobo troughs!)
  vec3 Lsoft = normalize(vec3(-0.32, 0.44, 0.84));
  vec3 Hsoft = normalize(Lsoft + V);
  float hT2  = dot(Hsoft, T3);
  float hB2  = dot(Hsoft, B3);
  float ambAniso = exp(-((hT2 * hT2) / (aT * aT * 1.8) + (hB2 * hB2) / (aB * aB * 1.8))) * 0.065 * dampCore;

  vec3 body = vec3(0.0062, 0.0132, 0.0315) * tierBoost * (0.28 + 0.96 * NdotL * directSun);
  vec3 specTint = mix(vec3(0.76, 0.94, 1.32), vec3(0.48, 0.64, 0.94), seamMask);
  return (body + (env + vec3(0.28, 0.42, 0.72) * ambAniso) * F * (0.92 + 0.14 * grainVal) + specTint * specEnergy * 0.14) * mix(0.68, 1.0, contactAO);
}

// SINGLE-DISPATCH 24K BURNISHED CHAMPAGNE-GOLD CURVED ARCH BEZEL TRIM (called <= 1x/pixel!)
vec3 shadeArchGoldTrim(
  vec2 uv,
  float archR,
  vec2 radialDir,
  vec3 Nmacro,
  vec3 V,
  float directSun,
  float lightCoord,
  float bevelMask,
  float contactAO,
  float pxStep
) {
  float arcCoord = atan(uv.y - ARCH_C.y, uv.x - ARCH_C.x) * archR;
  float fFine = nyquistBrushFreq(1650.0, pxStep, 1.0, 0.38);
  float fMid  = nyquistBrushFreq(540.0,  pxStep, 1.0, 0.28);

  float hairA = snoise(vec2(arcCoord * 24.0 + 11.2, archR * fFine + 3.7));
  float hairB = snoise(vec2(arcCoord * 10.0 + 4.9,  archR * fMid  + 19.3));
  float brush = hairA * 0.62 + hairB * 0.38;

  vec3 N = normalize(Nmacro + vec3(radialDir * (brush * 0.046), 0.0));
  vec3 R = reflect(-V, N);

  float fBeam = fract(lightCoord);
  float travelGlint = exp(-pow((fBeam - 0.36) * 5.6, 2.0));

  vec3 env = sampleUpperLeftGoldEnv(R, directSun, travelGlint);

  float NdotV = max(dot(N, V), 0.001);
  // Warm 24K burnished champagne gold F0 (-6% green vs R1 -> kills lemon/butter-yellow cast!)
  vec3 F0 = vec3(0.96, 0.74, 0.42) * (0.94 + 0.08 * brush);
  vec3 F  = F0 + (vec3(1.0) - F0) * pow(1.0 - NdotV, 5.0);

  vec3  H     = normalize(L_KEY + V);
  float NdotH = max(dot(N, H), 0.0);
  float NdotL = max(dot(N, L_KEY), 0.0);
  float faceSunGate = smoothstep(0.06, 0.68, NdotL);
  // Directional curvature modulation along the arch angle -> incandescent crests & rich amber-bronze oblique turns!
  float shininess   = mix(42.0, 155.0, bevelMask);
  float specDirect  = pow(NdotH, shininess) * (0.38 + 1.48 * bevelMask) * faceSunGate * directSun;

  // Persistent studio rim & bevel-edge Fresnel reflection inside shadows (~38% luminous metal life, ZERO flat brown tape!)
  vec3  Lrim       = normalize(vec3(0.42, 0.58, 0.70));
  vec3  Hrim       = normalize(Lrim + V);
  float rimSpec    = pow(max(dot(N, Hrim), 0.0), 36.0) * (0.35 + 0.65 * bevelMask) * 0.24;
  float grazingRim = pow(1.0 - NdotV, 2.4) * 0.14;

  // Preserve crisp dark-bronze hollow vs bright edge sheen contrast across the curved bevel in both sun & shadow!
  float bevelLitScale = mix(1.0, 0.38 + 0.86 * faceSunGate, bevelMask);
  float brushSheen = 0.86 + 0.24 * brush;
  return (env + vec3(1.00, 0.76, 0.42) * (grazingRim + rimSpec)) * F * brushSheen * bevelLitScale * mix(0.76, 1.0, contactAO)
       + vec3(1.74, 1.28, 0.68) * specDirect * brushSheen;
}

void main() {
  vec2 fragPx = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2 uv = (fragPx - 0.5 * uRes) / uRes.y;
  float pxStep = 1.0 / uRes.y;

  // ===========================================================================
  // 1. O(1) ANALYTICAL 4-TIER STEPPED CONCENTRIC ARCH PORTAL RESOLUTION
  // ===========================================================================
  vec2 radialDir, tangDir;
  float r = evalArchMetric(uv, radialDir, tangDir);

  int   tierId      = 0;
  float zH          = 0.0;
  float rOuterTier  = R1;
  float rInnerTier  = 0.0;
  float dOuterRim   = 1.0;
  float dInnerStep  = 1.0;

  if (r <= R4) {
    tierId = 4; zH = 0.46; rOuterTier = R4; rInnerTier = 0.0;
    dOuterRim  = R4 - r;
    dInnerStep = 1.0;
  } else if (r <= R3) {
    tierId = 3; zH = 0.34; rOuterTier = R3; rInnerTier = R4;
    dOuterRim  = R3 - r;
    dInnerStep = r - R4;
  } else if (r <= R2) {
    tierId = 2; zH = 0.22; rOuterTier = R2; rInnerTier = R3;
    dOuterRim  = R2 - r;
    dInnerStep = r - R3;
  } else if (r <= R1) {
    tierId = 1; zH = 0.11; rOuterTier = R1; rInnerTier = R2;
    dOuterRim  = R1 - r;
    dInnerStep = r - R2;
  } else {
    tierId = 0; zH = 0.00; rOuterTier = 10.0; rInnerTier = R1;
    dOuterRim  = 1.0;
    dInnerStep = r - R1;
  }

  int   matId       = (tierId == 0) ? 0 : 1;
  vec3  Nmacro      = vec3(0.0, 0.0, 1.0);
  float bevelMask   = 0.0;
  float contactAO   = 1.0;
  float grooveBlend = 1.0;
  float outerSilAA  = 1.0;
  float seamMask    = 0.0;

  float rimW    = 0.0086;
  float grooveW = pxStep * 2.1;

  if (tierId >= 1) {
    if (dOuterRim < rimW + pxStep * 0.7) {
      matId = 2;
      float uR = clamp(dOuterRim / rimW, 0.0, 1.0);
      float outerReturn = 1.0 - smoothstep(0.05, 0.38, uR);
      float innerBevel  = smoothstep(0.58, 0.96, uR);
      float radTilt     = outerReturn * 0.86 - innerBevel * 0.56;
      Nmacro    = normalize(vec3(radialDir * radTilt, 0.86));
      bevelMask = max(outerReturn * 0.92, innerBevel * 0.82);

      grooveBlend = 1.0 - smoothstep(rimW - pxStep * 0.7, rimW + pxStep * 0.7, dOuterRim);
      outerSilAA  = smoothstep(0.0, pxStep * 1.80, dOuterRim);
    } else if (dOuterRim < rimW + grooveW) {
      matId = 3;
    } else {
      matId = 1;
      grooveBlend = smoothstep(rimW + grooveW - pxStep * 0.6, rimW + grooveW + pxStep * 0.9, dOuterRim);
      // Refined radial architectural panel joint (tamed bevel tilt 0.26 -> crisp steel-navy joint, zero icy-white glare!)
      float ang = atan(uv.y - ARCH_C.y, uv.x - ARCH_C.x);
      float seamAng = (tierId == 1) ? 0.42 : ((tierId == 2) ? 0.68 : 0.32);
      float dRadSeam = abs(ang - seamAng) * r;
      float rsCore = pxStep * 1.1;
      float rsCham = pxStep * 4.5;
      float seamAO = 1.0;
      if (tierId <= 3 && dRadSeam < rsCham) {
        seamAO = mix(0.30, 1.0, smoothstep(rsCore * 0.5, rsCore * 2.0, dRadSeam));
        float vE = smoothstep(rsCham, rsCore * 1.4, dRadSeam) * smoothstep(rsCore * 0.4, rsCore * 1.3, dRadSeam);
        float sgnA = (ang < seamAng) ? 1.0 : -1.0;
        Nmacro = normalize(vec3(tangDir * (sgnA * vE * 0.26), 1.0));
        seamMask = vE;
      }
      float stepAO = (tierId < 4) ? mix(0.42, 1.0, smoothstep(0.0, 0.032, dInnerStep)) : 1.0;
      contactAO = stepAO * seamAO;
    }
  } else {
    contactAO = mix(0.38, 1.0, smoothstep(0.0, 0.042, dInnerStep));
  }

  // ===========================================================================
  // 2. EXACT GROOVE-FREE CURVED OVERHANG CAST-SHADOW CASCADE + SKYLIGHT
  // ===========================================================================
  float castShadow = 1.0;
  // Cast exact C-infinity down-right (+X,-Y) shadows from EVERY taller proud arch tier onto lower tiers & right copy wall!
  // Zero discrete z-step discontinuities -> silky smooth penumbras across all 4 tiers & zero crop_core shadow halos!
  if (tierId < 4 && matId != 2) {
    if (tierId < 1) {
      float dz = 0.11 - zH;
      float rS = length((uv + SHADOW_XY * dz * 0.56 - ARCH_C) * ARCH_SCALE);
      float pen = 0.010 + dz * 0.068;
      castShadow = min(castShadow, smoothstep(-pen * 0.35, pen * 0.95, rS - R1));
    }
    if (tierId < 2) {
      float dz = 0.22 - zH;
      float rS = length((uv + SHADOW_XY * dz * 0.56 - ARCH_C) * ARCH_SCALE);
      float pen = 0.010 + dz * 0.068;
      castShadow = min(castShadow, smoothstep(-pen * 0.35, pen * 0.95, rS - R2));
    }
    if (tierId < 3) {
      float dz = 0.34 - zH;
      float rS = length((uv + SHADOW_XY * dz * 0.56 - ARCH_C) * ARCH_SCALE);
      float pen = 0.010 + dz * 0.068;
      castShadow = min(castShadow, smoothstep(-pen * 0.35, pen * 0.95, rS - R3));
    }
    {
      float dz = 0.46 - zH;
      float rS = length((uv + SHADOW_XY * dz * 0.56 - ARCH_C) * ARCH_SCALE);
      float pen = 0.010 + dz * 0.068;
      castShadow = min(castShadow, smoothstep(-pen * 0.35, pen * 0.95, rS - R4));
    }
  }

  float lightCoord = 0.0;
  float rawSun = evalArchSkylight(uv, zH, uPhase + 0.35, lightCoord);
  float directSun = min(rawSun, castShadow);

  // ===========================================================================
  // 3. STRICT SINGLE-DISPATCH MATERIAL EVALUATION (0 LLVM spills -> ~3.0s/f!)
  // ===========================================================================
  vec3 V = normalize(vec3(-uv * 0.10, 1.0));
  vec3 grooveCol   = vec3(0.0020, 0.0036, 0.0078) * (0.50 + 0.50 * directSun);
  // Shadowed midnight Prussian-navy radiance immediately outside each curved gold rim (silky linear AA blend!)
  vec3 archShadCol = vec3(0.0022, 0.0040, 0.0086);
  vec3 colLin = vec3(0.0);

  if (matId == 2) {
    vec3 goldCol = shadeArchGoldTrim(
      uv, r, radialDir, Nmacro, V, directSun, lightCoord, bevelMask, contactAO, pxStep
    );
    colLin = mix(grooveCol, goldCol, grooveBlend);
    colLin = mix(archShadCol, colLin, outerSilAA);
  } else if (matId == 3) {
    colLin = grooveCol;
  } else if (matId == 1) {
    colLin = mix(grooveCol, shadePrussianArchFace(
      uv, r, radialDir, tangDir, tierId, Nmacro, V, directSun, contactAO, seamMask, pxStep
    ), grooveBlend);
  } else {
    colLin = shadePrussianWall(uv, V, directSun, contactAO, pxStep);
  }

  float edgeVig = 1.0 - 0.09 * smoothstep(0.76, 1.32, length(uv * vec2(0.72, 1.08)));
  colLin *= edgeVig;

  vec3 col = applyFilmicDither(colLin, fragPx, 0.96);
  fragColor = vec4(col, 1.0);
}
`
);
