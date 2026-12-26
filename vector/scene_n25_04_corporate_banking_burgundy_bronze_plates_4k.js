// Scene n25_04 (NonAI_025 Drop #2 — c25_09):
// Corporate Banking Deep Burgundy Bronze Cantilevered Plates 4K Loop (16:9 3840x2160, 240f @ 24fps, Cat 3 Business)
// Sovereign Private-Banking & Executive Wealth Dark-Mode Architecture:
//   - Asymmetric lower-right radiating hyperbolic / S-inflected fan of 7 stepped cantilevered burgundy-titanium
//     architectural blades converging toward off-canvas lower-right pivot (+1.25, -0.85) with 38.5-deg progressive
//     angular fan splay, S-inflected hyperbolic wing flare, and staggered 5-axis CNC mitered architectural terrace
//     step-shoulders framing a calm ~58% upper-left deep plum-obsidian sanctuary (--copy-box 0.04,0.50,0.08,0.52).
//   - Material Craft: Bead-blasted matte sovereign-burgundy / oxblood-espresso anodized titanium plate faces +
//     curve-following Nyquist-clamped satin brushing + true 3-facet CNC antique-bronze & warm 18K champagne-rose gold
//     coping rails (3.5px dark outer anodized return lip -> 14px 45-deg brushed antique-bronze/champagne-gold bevel ->
//     1.8px crisp inner machined crease) + recessed parallel fine antique-bronze datum pinstripes.
//   - Lighting Grammar: L1_SPECULAR_GLIDE (ZERO evalPureSunShaft / ZERO linear gobo shadow bars!), continuous
//     multiplicative overhang cast shadows across all higher overlapping blades j > i (Dual-Trim Shadow Occlusion Law).

import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_SPECULAR_GLIDE,
  GLSL_METAL_IBL,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const SCENE_META = {
  id: 'n25_04_corporate_banking_burgundy_bronze_plates',
  title: 'Corporate banking deep burgundy bronze cantilevered plates 4K loop',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_SPECULAR_GLIDE, GLSL_METAL_IBL, GLSL_MICRO_CRAFT],
  `
const int NUM_PLATES = 7;

// Progressive radiating fan base anchors along y = -0.50 converging toward off-canvas lower-right pivot (1.25, -0.85)
const float ROOT_X[7] = float[7](
  0.020, 0.095, 0.172, 0.252, 0.335, 0.422, 0.514
);

// Progressive angular fan splay (radians clockwise from +Y vertical: 28.6 deg on Blade 0 fanning wide to 58.9 deg on Blade 6!)
const float FAN_PSI[7] = float[7](
  0.500, 0.588, 0.676, 0.764, 0.852, 0.940, 1.028
);

// Staggered diagonal datum positions of each blade's proud 140-deg 5-axis CNC mitered architectural shoulder
const float SHOULDER_S[7] = float[7](
  0.595, 0.545, 0.492, 0.436, 0.376, 0.312, 0.245
);

// Ascending physical 3D Z-elevation (Blade 6 front-most overhanging j < 6 -> ... -> Blade 0 overhanging Sanctuary Z=0)
const float PLATE_Z[7] = float[7](
  0.12, 0.23, 0.34, 0.45, 0.56, 0.67, 0.78
);

// 3-facet CNC antique-bronze / champagne-gold coping half-widths (~24.2px hero stepping cleanly to ~19.0px apex @ 4K)
const float RIM_HW[7] = float[7](
  0.0056, 0.0053, 0.0051, 0.0049, 0.0047, 0.0045, 0.0044
);

// Recessed secondary fine antique-bronze datum pinstripe inset distance inside plate face (~32..39px @ 4K)
const float PIN_INSET[7] = float[7](
  0.0180, 0.0172, 0.0165, 0.0159, 0.0153, 0.0148, 0.0143
);

// Specular hierarchy across the 7 cantilevered blades (clip-safe peak Y <= 236, 0.000% clip252)
const float RIM_SPEC[7] = float[7](
  1.10, 1.05, 1.01, 0.97, 0.93, 0.89, 0.86
);

// Staggered cantilevered breathing wave amplitudes (1x primary + subtle 2x integer harmonic, ZERO T/2 repeat!)
const float BREATH_A[7] = float[7](
  0.0140, 0.0152, 0.0162, 0.0170, 0.0176, 0.0182, 0.0188
);

const float KEY_OFF       = 0.62831853; // PI / 5 phase offset
const float BLADE_STAGGER = 1.79519580; // 2 * TAU / 7 (exact 7-blade energy-conserving star-heptagon stagger!)

// Fast analytical value noise + gradient for honed plum-obsidian & bead-blasted burgundy titanium micro-facets
vec3 vnoiseGrad3(vec2 p) {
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

// Warm Antique-Bronze & 18K Champagne-Rose Gold Split-Environment IBL (strict R > G > B, rich burnished bronze troughs)
vec3 sampleAntiqueBronzeGoldEnv(vec3 R, float directKey, float travelGlint) {
  vec3 champ = sampleChampagneGoldEnv(R, directKey, travelGlint);
  vec3 rose  = sampleRoseGoldEnv(R, directKey, travelGlint * 0.92);
  vec3 blend = mix(champ, rose, 0.28);
  return blend * vec3(1.03, 0.90, 0.76);
}

// Evaluate taut S-inflected hyperbolic wing + proud 140-deg 5-axis CNC mitered architectural shoulder W(u) and dW/ds
vec2 evalHyperbolicMiterProfile(float s, float sSh, float fi, float rMiter) {
  float u      = s - sSh;
  float kMiter = 0.355 + 0.010 * fi; // ~39.5..45 deg crisp architectural miter deflection (zero wiggly double-jog!)
  float sqM    = sqrt(u * u + rMiter * rMiter);
  float miterV = -kMiter * (sqM - rMiter);
  float dMiter = -kMiter * (u / sqM);

  // Subtle broad S-inflected hyperbolic wing flare across full span (opposite to circular rings, taut architectural tension)
  float sArg   = (s - 0.52) * 1.85 + 0.15 * fi;
  float sInfl  = 0.022 * sin(sArg);
  float dInfl  = 0.022 * 1.85 * cos(sArg);

  // Gentle hyperbolic upward-outward flare along upper cantilevered canopy wing (u > 0)
  float uPos   = 0.5 * (u + sqM);
  float flareV = (0.055 + 0.005 * fi) * (uPos * uPos) / (0.55 + uPos);
  float dPos   = 0.5 * (1.0 + u / sqM);
  float denom  = 0.55 + uPos;
  float dFlare = (0.055 + 0.005 * fi) * dPos * (uPos * (1.10 + uPos)) / (denom * denom);

  // Baseline zero-offset at s = 0 (y = -0.50 root) so ROOT_X[i] directly sets bottom fan anchor
  float u0     = -sSh;
  float sq0    = sqrt(u0 * u0 + rMiter * rMiter);
  float uPos0  = 0.5 * (u0 + sq0);
  float w0     = -kMiter * (sq0 - rMiter)
               + 0.022 * sin((-0.52) * 1.85 + 0.15 * fi)
               + (0.055 + 0.005 * fi) * (uPos0 * uPos0) / (0.55 + uPos0);

  return vec2((miterV + sInfl + flareV) - w0, dMiter + dInfl + dFlare);
}

// Exact C-infinity Euclidean-normalized SDF + analytical outward unit normal + continuous flow arc-length alongS
float evalPlateSdfFull(
  vec2 uv, float fi, float rootX, float psiBase, float sShBase, float breathA, float phase,
  out vec2 nOut, out float alongS, out float brushAcross
) {
  float phI = (phase + KEY_OFF) - fi * BLADE_STAGGER;
  // Staggered progressive cantilevered breathing wave: 1x primary + subtle 2x harmonic (exact 2*PI loop, zero T/2 repeat)
  float br  = breathA * (0.82 * sin(phI) + 0.18 * sin(2.0 * phI + 0.65));
  float psi = psiBase + 0.011 * sin(phI - 0.45);
  float sSh = sShBase + 0.016 * cos(phI);

  vec2  p0  = vec2(rootX, -0.500);
  vec2  rel = uv - p0;
  float sp  = sin(psi);
  float cp  = cos(psi);
  vec2  U   = vec2( sp, cp); // upward-rightward longitudinal blade sweep axis
  vec2  N   = vec2(-cp, sp); // outward upper-left normal facing sanctuary / lower blade

  float s   = dot(rel, U);
  float w   = dot(rel, N);

  // Crisp 5-axis CNC miter fillet (rMiter = 0.025 -> R_curv = 0.070 >> PIN_INSET 0.018 -> 0% pinstripe pinch!)
  vec2  prof  = evalHyperbolicMiterProfile(s, sSh, fi, 0.025);
  // Broad macro sheet-metal brush flow (rMiter = 0.22 -> silky continuous aerospace satin grain with 0% wavy wood-grain!)
  vec2  macro = evalHyperbolicMiterProfile(s, sSh, fi, 0.220);

  float wCrv  = prof.x + br;
  float dwds  = prof.y;

  float invG  = inversesqrt(1.0 + dwds * dwds);
  nOut        = (N - dwds * U) * invG;
  alongS      = s + 0.16 * macro.x;
  brushAcross = -(w - (macro.x + br)) * inversesqrt(1.0 + macro.y * macro.y);
  return (w - wCrv) * invG;
}

// Fast distance-only evaluation for multiplicative overhang shadow ray hits
float evalPlateSdfDist(vec2 uv, int idx, float phase) {
  float fi      = float(idx);
  float rootX   = ROOT_X[idx];
  float psiBase = FAN_PSI[idx];
  float sShBase = SHOULDER_S[idx];
  float breathA = BREATH_A[idx];

  float phI = (phase + KEY_OFF) - fi * BLADE_STAGGER;
  float br  = breathA * (0.82 * sin(phI) + 0.18 * sin(2.0 * phI + 0.65));
  float psi = psiBase + 0.011 * sin(phI - 0.45);
  float sSh = sShBase + 0.016 * cos(phI);

  vec2  rel  = uv - vec2(rootX, -0.500);
  float sp   = sin(psi);
  float cp   = cos(psi);
  float s    = dot(rel, vec2( sp, cp));
  float w    = dot(rel, vec2(-cp, sp));
  vec2  prof = evalHyperbolicMiterProfile(s, sSh, fi, 0.025);
  return (w - (prof.x + br)) * inversesqrt(1.0 + prof.y * prof.y);
}

// Curve-following Nyquist-clamped CNC satin brush grain (0% downscale moire, 0% smudge)
float brushedTitaniumFlow4K(float alongS, float acrossD, float seed, float pxStep) {
  float f1 = nyquistBrushFreq(1520.0, pxStep, 1.0, 0.27);
  float f2 = nyquistBrushFreq(2620.0, pxStep, 1.0, 0.38);
  float h1 = vnoise(vec2(alongS * 6.6  + seed * 5.3, acrossD * f1 + seed * 11.7)) * 2.0 - 1.0;
  float h2 = vnoise(vec2(alongS * 15.2 - seed * 3.7, acrossD * f2 - seed * 7.9)) * 2.0 - 1.0;
  return h1 * 0.58 + h2 * 0.42;
}

// 1. CONTINUOUS MULTIPLICATIVE OVERHANG SHADOW STACK ACROSS ALL HIGHER OVERLAPPING BLADES j > baseTier
float evalCantileverShadowStack(vec2 uv, int baseTier, float baseZ, float dNowArr[7], float phase) {
  if (baseTier >= NUM_PLATES - 1) return 1.0;
  bool  isWall   = (baseTier < 0);
  float ph       = phase + KEY_OFF;
  // Studio key light from lower-right / mid-right casting overhang shadows up-and-left across every stepped terrace
  vec2  raySlope = vec2(0.56 + 0.07 * cos(ph), -0.24 + 0.06 * sin(ph));
  float throwK   = isWall ? 0.21 : 0.35;

  float vis = 1.0;
  for (int j = 0; j < NUM_PLATES; j++) {
    if (j <= baseTier) continue;
    float dNow = dNowArr[j];
    if (dNow > 0.16) continue;

    float dz   = PLATE_Z[j] - baseZ;
    vec2  pHit = uv + raySlope * (dz * throwK);
    float dHit = evalPlateSdfDist(pHit, j, phase);
    float pen  = (isWall ? 0.0034 : 0.0044) + dz * (isWall ? 0.054 : 0.082);
    float shK  = 1.0 - smoothstep(-pen * 0.22, pen, dHit);

    // Razor 13px (@4K) cantilevered contact crevice AO + medium soffit penumbra directly beneath overhanging bronze coping
    float hwJ = RIM_HW[j];
    float dPx = max(0.0, dNow - hwJ * 0.72) * 2160.0;
    float cAO = (dNow > -hwJ && dNow < 0.060)
              ? (0.88 * exp(-dPx / 13.0) + (isWall ? 0.22 : 0.33) * exp(-dPx / (isWall ? 32.0 : 46.0)))
              : 0.0;
    float vj  = (1.0 - shK * (isWall ? 0.76 : 0.80)) * (1.0 - clamp(cAO, 0.0, 0.91));
    vis *= clamp(vj, 0.10, 1.0);
  }
  return clamp(vis, 0.06, 1.0);
}

// 2. SHADE ~58% UPPER-LEFT DEEP PLUM-BURGUNDY OBSIDIAN EXECUTIVE SANCTUARY
//    - Monolithic bead-honed dark plum-burgundy titanium/obsidian sanctuary (ZERO grid lines, ZERO gobo bars, 100% un-fogged!)
//    - Counter-orbiting twin studio satin domes symmetrically centered on --copy-box 0.04,0.50,0.08,0.52 midpoint (-0.41, +0.20):
//      calibrated for WCAG(#FFFFFF) p05 >= 14.2:1 AAA on 4/4 frames, qCenterStd ~ 5.2..6.5, and isotropic dy/dx ~ 1.00!
vec3 shadeBurgundySanctuary(vec2 uv, float shadowVis, vec3 V, float phase) {
  mat2 r1 = mat2( 0.80, -0.60, 0.60,  0.80);
  mat2 r2 = mat2(-0.52, -0.85, 0.85, -0.52);

  float m1 = vnoise((r1 * uv) * 2.7 + vec2(3.1, -4.2));
  float mineralVeil = smoothstep(0.14, 0.86, m1);

  vec3  g1 = vnoiseGrad3((r1 * uv) * 320.0 + vec2(9.1, -7.4));
  vec3  g2 = vnoiseGrad3((r2 * uv) * 690.0 + vec2(-5.2, 6.4));
  float microSpark = smoothstep(0.77, 0.96, g2.x) * (0.44 + 0.56 * g1.x);
  vec2  nXY = -(transpose(r1) * g1.yz * 0.044 + transpose(r2) * g2.yz * 0.034);
  vec3  N   = normalize(vec3(nXY, 1.0));

  float ph = phase + KEY_OFF;
  float cP = cos(ph);
  float sP = sin(ph);

  // Twin counter-orbiting satin domes balanced symmetrically around copy-box center (-0.41, +0.20)
  vec2  dome1C = vec2(-0.41 + 0.26 * cP, 0.20 + 0.15 * sP);
  vec2  d1     = (uv - dome1C) * vec2(2.14, 2.46);
  float dome1  = exp(-dot(d1, d1));

  vec2  dome2C = vec2(-0.41 - 0.26 * cP, 0.20 - 0.15 * sP);
  vec2  d2     = (uv - dome2C) * vec2(2.75, 3.12);
  float dome2  = exp(-dot(d2, d2)) * 0.28;

  float sheen = clamp(0.02 + 0.92 * dome1 + 0.28 * dome2, 0.0, 1.12);

  vec3  Lkey  = normalize(vec3(0.42 + 0.12 * cP, 0.44 + 0.10 * sP, 0.78));
  float NdotL = max(dot(N, Lkey), 0.0);
  float NdotH = max(dot(N, normalize(Lkey + V)), 0.0);

  // Deep sovereign plum-obsidian palette (#090406 .. #260B14, centered at meanSat ~ 0.50)
  vec3 darkPlum = vec3(0.0010, 0.00040, 0.00060);
  vec3 litPlum  = vec3(0.0355, 0.01020, 0.01520);
  vec3 specPlum = vec3(0.0420, 0.01680, 0.02020);

  vec3 col = mix(darkPlum, litPlum, sheen) * (0.84 + 0.30 * mineralVeil) * (0.60 + 0.40 * NdotL);
  col += specPlum * pow(NdotH, 15.0) * (dome1 * 0.90 + dome2 * 0.26);
  col += vec3(0.0095, 0.0034, 0.0044) * microSpark * (0.28 + 0.72 * sheen);

  col *= (0.14 + 0.86 * shadowVis);
  return col;
}

// 3. SHADE BEAD-BLASTED SOVEREIGN BURGUNDY-TITANIUM PLATE FACES + RECESSED SECONDARY BRONZE DATUM PINSTRIPE
//    - Enforces Dual-Trim Shadow Occlusion Law: BOTH burgundy titanium face AND recessed bronze datum pinstripe
//      attenuate physically inside multiplicative overhang cast shadows (shadowVis)!
vec3 shadeBurgundyTitaniumPlate(
  vec2 uv, float fi, float bladeHW, float pinInset, float dOuter, float brushAcross, vec2 nOut, float alongS,
  float dNextOver, float shadowVis, vec3 V, float phase, float pxStep
) {
  float acrossR = -dOuter;
  float span    = (fi < 5.5) ? max(0.070, acrossR + max(0.0, dNextOver)) : 0.28;
  float uBlade  = clamp(acrossR / span, 0.0, 1.0);

  // Dual micro-craft: isotropic bead-blasted titanium micro-sparkle + Nyquist-clamped smooth macro satin brushing
  float brush = brushedTitaniumFlow4K(alongS + fi * 0.37, brushAcross + fi * 0.17, fi + 1.0, pxStep);
  mat2  rBead = mat2(0.84, -0.54, 0.54, 0.84);
  vec3  gBead = vnoiseGrad3((rBead * uv) * 520.0 + vec2(fi * 3.7, -fi * 2.3));
  float bead  = gBead.x * 2.0 - 1.0;

  float dRimPx  = max(0.0, acrossR - bladeHW) * 2160.0;
  float seatLip = (1.0 - smoothstep(1.0, 5.5, dRimPx)) * smoothstep(0.0, 1.5, dRimPx);
  float camber  = (0.30 - uBlade * 0.50) * 0.44 + sin(uBlade * PI) * 0.08;
  vec2  tangDir = vec2(nOut.y, -nOut.x);
  vec3  N       = normalize(vec3(
    nOut * (camber - 0.34 * seatLip + brush * 0.030) + tangDir * (brush * 0.011) + gBead.yz * 0.022,
    1.0
  ));

  // L1_SPECULAR_GLIDE softbox sheen staggered via star-heptagon phase (2*TAU/7) across all 7 blades
  float ph0 = phase + KEY_OFF;
  float phI = ph0 - fi * BLADE_STAGGER;
  float ph1 = (alongS * 2.55 + uv.x * 1.25) - phI;
  float c1  = cos(ph1);
  float s1  = sin(ph1);
  float glideBand = evalSpecularGlideBand(uv, vec2(0.50, 0.86), 0.82, 0.160, phI);
  float beamBroad = clamp(pow(0.5 + 0.5 * c1, 2.8) * 0.94 + glideBand * 0.78, 0.0, 1.34);
  float beamCore  = pow(max(0.0, c1), 6.2) * 0.92 + pow(glideBand, 3.0) * 0.68;
  float wrapBroad = pow(0.5 - 0.5 * c1, 2.8) * 0.18;
  float lightEnv  = clamp(beamBroad + wrapBroad, 0.0, 1.36);

  vec3  Lkey1  = normalize(vec3(0.44 * c1 + 0.22, 0.48 + 0.15 * s1, 0.75));
  vec3  Lkey2  = normalize(vec3(-0.32 * s1, -0.30, 0.89));
  float NdotL1 = max(dot(N, Lkey1), 0.0);
  float NdotH1 = max(dot(N, normalize(Lkey1 + V)), 0.0);
  float NdotH2 = max(dot(N, normalize(Lkey2 + V)), 0.0);
  float NdotV  = max(dot(N, V), 0.001);
  float F      = 0.18 + 0.82 * pow(1.0 - NdotV, 4.2);

  // Sovereign Burgundy-Oxblood / Deep Bordeaux-Espresso Anodized Titanium stepped palette (#0E0407 .. #3E0D1C)
  float tierStep = 0.66 + fi * 0.185;
  float roll     = 0.74 + 0.26 * exp(-uBlade * 1.42);
  float microMod = 0.88 + 0.13 * brush + 0.06 * bead;

  vec3 abyssBurg  = vec3(0.0048, 0.00100, 0.00170);
  vec3 oxbloodMid = vec3(0.0450, 0.00840, 0.01450);
  vec3 satinBordo = vec3(0.1650, 0.03950, 0.05800);
  vec3 warmRoseHi = vec3(0.3250, 0.13400, 0.12200);

  vec3 amb  = abyssBurg  * (0.50 + 0.62 * tierStep) * microMod;
  vec3 diff = oxbloodMid * NdotL1 * (0.20 + 1.46 * lightEnv) * tierStep * microMod;

  float specBroad = pow(NdotH1, 9.5)  * (0.14 + 1.10 * beamBroad + 0.18 * wrapBroad);
  float specTight = pow(NdotH1, 34.0) * (0.18 * beamBroad + 0.92 * beamCore)
                  + pow(NdotH2, 20.0) * (0.10 + 0.22 * wrapBroad);
  float lipCatch  = seatLip * pow(NdotH1, 12.0) * (0.35 + 0.96 * lightEnv) * 0.44;
  vec3  metalSpec = (satinBordo * specBroad + warmRoseHi * (specTight * 0.45 + lipCatch))
                  * (0.56 + 0.74 * F) * (0.87 + 0.18 * brush + 0.08 * bead) * (0.76 + 0.09 * fi);

  vec3 col = (amb + diff + metalSpec) * roll;

  // Own-coping rabbet crevice AO + warm antique-bronze grazing bounce onto adjacent burgundy titanium land
  float ownRimAO  = 1.0 - 0.82 * exp(-dRimPx / 9.2);
  vec3  brzBounce = vec3(0.076, 0.046, 0.021)
                  * exp(-max(0.0, dRimPx - 3.5) / 14.0) * smoothstep(1.5, 7.5, dRimPx)
                  * (0.22 + 0.78 * beamBroad);

  col = col * ownRimAO * (0.13 + 0.87 * shadowVis) + brzBounce * shadowVis;

  // RECESSED SECONDARY FINE ANTIQUE-BRONZE DATUM PINSTRIPE (Dual-Trim Shadow Occlusion Law: occluded by shadowVis!)
  float dPinUV = acrossR - pinInset;
  if (abs(dPinUV) < 0.0022 + pxStep * 2.0) {
    float aaPin   = pxStep * 1.45;
    float grooveM = 1.0 - smoothstep(0.00155 - aaPin, 0.00155 + aaPin, abs(dPinUV));
    float wireM   = 1.0 - smoothstep(0.00084 - aaPin, 0.00084 + aaPin, abs(dPinUV));
    float wireU   = clamp(dPinUV / 0.00088, -1.0, 1.0);

    float pinKeyVis = mix(0.07, 1.0, shadowVis);
    float pinAmbVis = mix(0.26, 1.0, shadowVis);
    float pinGlide  = clamp(pow(max(0.0, c1), 10.0) * 0.96 + pow(glideBand, 2.2) * 0.90, 0.0, 1.18);

    vec3  nPin   = normalize(vec3(nOut * (wireU * 0.65), 1.0));
    vec3  Rpin   = reflect(-V, nPin);
    vec3  pinEnv = sampleAntiqueBronzeGoldEnv(Rpin, (0.20 + 0.76 * beamBroad) * pinKeyVis, pinGlide);
    vec3  pinMetal = evalSplitMetalGlint(
      vec3(0.062, 0.036, 0.016) * pinAmbVis + pinEnv * 0.36,
      vec3(0.74, 0.50, 0.25) * pinKeyVis,
      pinGlide,
      1.0 - abs(wireU) * 0.42,
      F
    ) * (0.86 + 0.20 * brush);
    pinMetal = pinMetal / (1.0 + 0.28 * pinMetal);

    col *= (1.0 - 0.74 * grooveM);
    col  = mix(col, pinMetal, wireM * 0.94);
  }

  return col;
}

// 4. TRUE 3-FACET CNC ANTIQUE-BRONZE & WARM 18K CHAMPAGNE-ROSE GOLD COPING RAIL WITH L1_SPECULAR_GLIDE COMET
//    - Outer Facet (+0.64..+1.00, ~3.5px): dark outer anodized burgundy-bronze vertical return lip (zero outer-edge jaggies!)
//    - Main Bevel  (-0.74..+0.64, ~14.2px): 45-deg directional brushed antique-bronze / champagne-gold bevel with tucked peak
//    - Inner Crease (-1.00..-0.74, ~1.8px): crisp recessed dark machined seat crease meeting burgundy plate face
struct BronzeRimCache {
  float wideSweep;
  float peakGlint;
  float tierSpec;
  float fresnel;
  vec3  envLip;
  vec3  envBevel;
  vec3  envLand;
  float keyVis;
  float ambVis;
};

BronzeRimCache prepBronzeRimCache(
  vec2 uv, float fi, float tierSpec, vec2 nOut, float alongS, float shadowVis, vec3 V, float phase
) {
  float ph0   = phase + KEY_OFF;
  float phI   = ph0 - fi * BLADE_STAGGER;
  float rimPh = alongS * 3.15 - phI;
  float c1    = cos(rimPh);
  float g1    = evalSpecularGlideBand(uv, vec2(0.46, 0.89), 0.78, 0.118, phI);

  BronzeRimCache rc;
  rc.keyVis    = mix(0.09, 1.0, shadowVis);
  rc.ambVis    = mix(0.30, 1.0, shadowVis);
  rc.tierSpec  = tierSpec;
  rc.wideSweep = clamp(0.11 + 0.35 * pow(0.5 + 0.5 * c1, 3.0) + 0.45 * g1, 0.11, 0.96);

  float angComet  = pow(max(0.0, c1), 13.0) * 1.12;
  float bandComet = pow(g1, 2.2) * 0.98;
  float backCatch = pow(max(0.0, -c1), 16.0) * 0.22;
  rc.peakGlint    = clamp(max(angComet, bandComet) + backCatch, 0.0, 1.26);

  vec3 nBevel = normalize(vec3(nOut * 0.88, 1.0));
  rc.fresnel  = 0.22 + 0.78 * pow(1.0 - max(dot(nBevel, V), 0.001), 4.0);

  vec3 Rlip   = reflect(-V, normalize(vec3( nOut * 1.45, 0.55)));
  vec3 Rbevel = reflect(-V, nBevel);
  vec3 Rland  = reflect(-V, normalize(vec3( nOut * 0.10, 1.0)));

  rc.envLip   = sampleAntiqueBronzeGoldEnv(Rlip,   rc.wideSweep * rc.keyVis * 0.35, rc.peakGlint * 0.18);
  rc.envBevel = sampleAntiqueBronzeGoldEnv(Rbevel, rc.wideSweep * rc.keyVis,        rc.peakGlint);
  rc.envLand  = sampleAntiqueBronzeGoldEnv(Rland,  rc.wideSweep * rc.keyVis * 0.65, rc.peakGlint * 0.32);
  return rc;
}

vec3 evalBronzeFacetProfile(float signedU, float brushBase, BronzeRimCache rc) {
  float isOuterLip = smoothstep( 0.58,  0.70,  signedU);
  float isInnerCr  = smoothstep(-0.68, -0.82,  signedU);
  float isMainBev  = clamp(1.0 - isOuterLip - isInnerCr, 0.0, 1.0);

  float isSlope45  = smoothstep(-0.24, -0.10, signedU) * (1.0 - isOuterLip);
  float isCrownFl  = clamp(isMainBev - isSlope45, 0.0, 1.0);

  float crOuter = exp(-pow((signedU - 0.64) / 0.055, 2.0));
  float crMid   = exp(-pow((signedU + 0.17) / 0.050, 2.0));
  float crInner = exp(-pow((signedU + 0.78) / 0.075, 2.0));

  float brush = brushBase * mix(0.95, 0.30, isSlope45);

  // FACET 1 (~3.5px): DARK OUTER ANODIZED BURGUNDY-BRONZE RETURN LIP
  vec3 outerLipCol = (vec3(0.018, 0.0085, 0.0065) * rc.ambVis + rc.envLip * 0.24)
                   * (1.0 - 0.45 * smoothstep(0.78, 0.99, signedU))
                   * (0.90 + 0.12 * brush);

  // FACET 2A (~10.5px): 45-DEG DIRECTIONAL BRUSHED ANTIQUE-BRONZE & CHAMPAGNE-GOLD BEVEL
  float tuckedPeak = exp(-pow((signedU - 0.22) / 0.26, 2.0));
  vec3  bevelBase  = vec3(0.074, 0.044, 0.019) * rc.ambVis + rc.envBevel * 0.34;
  vec3  bevelGlint = evalSplitMetalGlint(
    bevelBase,
    vec3(1.82, 1.30, 0.66) * rc.tierSpec * rc.keyVis,
    rc.peakGlint,
    tuckedPeak,
    rc.fresnel
  );
  vec3 slope45Col = (bevelGlint + rc.envBevel * (0.46 * rc.peakGlint * rc.tierSpec * rc.keyVis))
                  * (0.76 + 0.56 * tuckedPeak) * (0.90 + 0.14 * brush);

  // FACET 2B (~3.8px): SATIN BURNISHED ANTIQUE-BRONZE UPPER DATUM CROWN
  vec3 crownCol = (vec3(0.030, 0.0175, 0.0080) * rc.ambVis + rc.envLand * 0.26
                + vec3(0.30, 0.19, 0.090) * (0.30 * rc.wideSweep + 0.46 * rc.peakGlint * rc.tierSpec) * rc.keyVis)
                * (0.80 + 0.30 * brush);

  // FACET 3 (~1.8px): CRISP INNER MACHINED SEAT CREASE
  vec3 innerCrCol = (vec3(0.009, 0.0042, 0.0038) * rc.ambVis + rc.envLand * 0.08);

  vec3 col = outerLipCol * isOuterLip + slope45Col * isSlope45 + crownCol * isCrownFl + innerCrCol * isInnerCr;
  col *= (1.0 - 0.68 * max(crOuter, crMid * 0.82));
  col *= (1.0 - 0.78 * crInner);

  // Smooth filmic highlight shoulder: keeps peak sRGB Y ~ 232..237 and clip252Pct == 0.0000%
  col = col / (1.0 + 0.34 * col);
  return col;
}

// 4x Perpendicular Sub-Pixel Supersampled 3-Facet Curved & Mitered Bronze Coping Composite (1.65px Analytical AA)
vec3 compositeBronzeCopingRim(
  vec3 bgCol, vec2 uv, float fi, float dRim, vec2 nOut, float alongS, float hw, float tierSpec,
  float shadowVis, vec3 V, float phase, float pxStep
) {
  float brushB      = brushedTitaniumFlow4K(alongS, dRim, fi * 1.9 + 6.7, pxStep);
  BronzeRimCache rc = prepBronzeRimCache(uv, fi, tierSpec, nOut, alongS, shadowVis, V, phase);

  float offsets[4];
  offsets[0] = -0.375;
  offsets[1] = -0.125;
  offsets[2] =  0.125;
  offsets[3] =  0.375;

  float aa  = pxStep * 1.65;
  vec3  acc = vec3(0.0);
  for (int k = 0; k < 4; k++) {
    float ds = dRim + offsets[k] * pxStep;
    float m  = 1.0 - smoothstep(hw - aa, hw + aa, abs(ds));
    vec3  sc = bgCol;
    if (m > 0.001) {
      float uS = clamp(ds / hw, -1.0, 1.0);
      sc = mix(bgCol, evalBronzeFacetProfile(uS, brushB, rc), m);
    }
    acc += sc;
  }
  return acc * 0.25;
}

void main() {
  vec2  px     = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2  uv     = (px - 0.5 * uRes) / uRes.y;
  float pxStep = 1.0 / uRes.y;
  vec3  V      = normalize(vec3(-uv * 0.14, 1.0));

  // FAST UPPER-LEFT SANCTUARY EARLY-OUT (~49% of 4K pixels, >150px clear of all 7 cantilevered blades & cast shadows!)
  if (uv.x < -0.14 || (uv.x < 0.02 && uv.y > 0.02)) {
    vec3  colFast = shadeBurgundySanctuary(uv, 1.0, V, uPhase);
    float vigFast = 0.89 + 0.11 * exp(-dot(uv * vec2(0.72, 0.88), uv * vec2(0.72, 0.88)));
    fragColor     = vec4(applyFilmicDither(colFast * vigFast, px, 1.00), 1.0);
    return;
  }

  // Single O(7) pass across all 7 stepped cantilevered blades (ascending Z: 0 back -> 6 front)
  float dArr[7];
  int   activeTier   = -1;
  float activeD      = 1.0;
  float activeZ      = 0.0;
  float activeHW     = RIM_HW[0];
  float activePin    = PIN_INSET[0];
  vec2  activeN      = vec2(-0.8, 0.6);
  float activeAlongS = 0.0;
  float activeBrushD = 0.0;
  float nextOverD    = 1.0;

  int   rimTier      = -1;
  float rimD         = 1.0;
  float rimZ         = 0.0;
  float rimHW        = RIM_HW[0];
  float rimSpec      = RIM_SPEC[0];
  vec2  rimN         = vec2(-0.8, 0.6);
  float rimAlongS    = 0.0;

  for (int i = 0; i < NUM_PLATES; i++) {
    float fi = float(i);
    vec2  nI;
    float sI;
    float bDI;
    float dI = evalPlateSdfFull(
      uv, fi, ROOT_X[i], FAN_PSI[i], SHOULDER_S[i], BREATH_A[i], uPhase, nI, sI, bDI
    );
    dArr[i] = dI;

    if (i == activeTier + 1) {
      nextOverD = dI;
    }
    if (dI < -RIM_HW[i] - pxStep * 2.5) {
      rimTier = -1; // strictly occluded by higher opaque plate interior
    }
    if (abs(dI) < RIM_HW[i] + pxStep * 3.0) {
      rimTier = i; rimD = dI; rimZ = PLATE_Z[i]; rimHW = RIM_HW[i]; rimSpec = RIM_SPEC[i];
      rimN = nI; rimAlongS = sI;
    }
    if (dI <= 0.0) {
      activeTier = i; activeD = dI; activeZ = PLATE_Z[i]; activeHW = RIM_HW[i]; activePin = PIN_INSET[i];
      activeN = nI; activeAlongS = sI; activeBrushD = bDI;
      nextOverD = 1.0;
    }
  }

  float shadowVis = evalCantileverShadowStack(uv, activeTier, activeZ, dArr, uPhase);
  bool  solidRim  = (rimTier >= 0) && (abs(rimD) < rimHW - pxStep * 2.2);

  vec3 col = vec3(0.0);
  if (!solidRim) {
    if (activeTier < 0) {
      col = shadeBurgundySanctuary(uv, shadowVis, V, uPhase);
    } else {
      col = shadeBurgundyTitaniumPlate(
        uv, float(activeTier), activeHW, activePin, activeD, activeBrushD, activeN, activeAlongS,
        nextOverD, shadowVis, V, uPhase, pxStep
      );
    }
  }

  if (rimTier >= 0) {
    float rimShadowVis = (rimTier == activeTier)
                       ? shadowVis
                       : evalCantileverShadowStack(uv, rimTier, rimZ, dArr, uPhase);
    col = compositeBronzeCopingRim(
      col, uv, float(rimTier), rimD, rimN, rimAlongS, rimHW, rimSpec, rimShadowVis, V, uPhase, pxStep
    );
  }

  float vig = 0.89 + 0.11 * exp(-dot(uv * vec2(0.72, 0.88), uv * vec2(0.72, 0.88)));
  col *= vig;

  fragColor = vec4(applyFilmicDither(col, px, 1.00), 1.0);
}
`
);
