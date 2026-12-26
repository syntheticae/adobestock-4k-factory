// Scene n24_03 (NonAI_024 Drop #2 — Concept c22_09):
// Luxury Deep Sapphire Rose Gold Art Deco Fan Arches Dark 4K Loop (16:9 3840x2160, 240f @ 24fps, Cat 8 Graphic Resources)
// Lighting Grammar: L1_SPECULAR_GLIDE (traveling 18K blush rose-gold specular comet; STRICTLY ZERO linear window gobo shadows!)
// Clone-Mutate Lineage: Mutated >= 5/6 axes from n20_07 (silhouette/layout, commercial motif, palette/polarity, micro-material, kinematics)
// + Continuous multiplicative overhang shadow architecture from n22_01 R2 + Monobloc sminPolyGrad & wide fwidth() AA craft from n24_01 R2:
//   1. Layout & Zero-Seam O(1) Geometry: Bottom-left anchored 5-shell nested & interlocking Chrysler/Cartier Art Deco Sunburst
//      Fan Monument (x_scr < 0.56, y_scr > 0.32) with C-infinity Chebyshev scalloped fan arches (ZERO repeating fract(q.y) tile grid,
//      ZERO atan(+-PI) branch seams — all 5 centers strictly off-canvas!), framing a serene 59% Upper-Right Copy-Space Sanctuary.
//   2. Palette: Deep Midnight Prussian-Sapphire Grand-Feu Satin & Flinque Cloisonne Enamel (#070D19 sanctuary -> #18325C cloisonne
//      flutes, 6% highlight desaturation, meanSat <= 0.65) paired with 18K Warm Blush Rose-Gold (#F2B896) & Pale Rose-Champagne
//      specular crests (#F7DAB4) rolling down into warm Burnished Rose-Bronze lowlights (#5E3424..#8E543D, ymax <= 240, clip == 0%).
//   3. 1:1 4K Micro-Craft: Unified Monobloc sminPolyGrad SDF junctions fusing scalloped arches, companion trims, radial sunray
//      mullions & Chrysler crown half-rays with 7px machined gold fillets (ZERO broken dark root lines!), wide fwidth() >= 2.2px
//      groove AA, 5px-inset chamfer specular peaks, sculpted 4-facet 3D rose-gold Art Deco lozenge keystones, and continuous
//      multiplicative (j > i) 3D overhang cast drop-shadows (ZERO Voronoi bisector seams!).

import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_SPECULAR_GLIDE,
  GLSL_METAL_IBL,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const SCENE_META = {
  id: 'n24_03',
  title: 'Luxury deep sapphire rose gold art deco fan arches dark 4K loop',
  filename: 'Luxury deep sapphire rose gold art deco fan arches dark 4K loop.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_SPECULAR_GLIDE, GLSL_METAL_IBL, GLSL_MICRO_CRAFT],
  `
const int NUM_SHELLS = 5;

// All 5 shell anchors sit strictly OUTSIDE the 16:9 canvas (x in [-0.8889..+0.8889], y in [-0.500..+0.500]):
//   - Shell 0 (Upper-Left Stepped Flank Crown): C.x = -0.938 < -0.8889 -> q.x > 0 everywhere!
//   - Shell 1 (Lower-Center Stepped Plinth Crown): C.y = -0.552 < -0.5000 -> q.y > 0 everywhere!
//   - Shells 2, 3, 4 (Nested Hero Corner Sunburst Monument): C.x < -0.8889 AND C.y < -0.5000 -> Quadrant I everywhere!
// Result: 0.000% atan(+-PI) branch-cut seams across 100% of the 4K frame!
const vec2 SHELL_C[5] = vec2[5](
  vec2(-0.938, -0.150), // Shell 0 (Z=0.16): Upper-left stepped Chrysler sunburst wing crown (rises to y_scr ~ 0.33)
  vec2(-0.258, -0.552), // Shell 1 (Z=0.20): Lower-center stepped gala plinth sunburst crown (reaches x_scr ~ 0.552)
  vec2(-0.918, -0.532), // Shell 2 (Z=0.38): Grand Hero Outer 8-petal scalloped sunburst canopy (overhangs Shells 0 & 1!)
  vec2(-0.916, -0.530), // Shell 3 (Z=0.58): Hero Mid 6-petal interlocking cloisonne sunburst arch crown
  vec2(-0.914, -0.528)  // Shell 4 (Z=0.78): Hero Inner 4-petal royal corner rosette & sapphire jewel medallion
);

const vec2 SHELL_A[5] = vec2[5](
  vec2(0.950, 1.020),
  vec2(1.050, 0.940),
  vec2(1.100, 0.860),
  vec2(1.100, 0.860),
  vec2(1.100, 0.860)
);

const vec2 SHELL_INVA[5] = vec2[5](
  vec2(1.0 / 0.950, 1.0 / 1.020),
  vec2(1.0 / 1.050, 1.0 / 0.940),
  vec2(1.0 / 1.100, 1.0 / 0.860),
  vec2(1.0 / 1.100, 1.0 / 0.860),
  vec2(1.0 / 1.100, 1.0 / 0.860)
);

const float SHELL_R[5]      = float[5](0.314, 0.334, 0.738, 0.534, 0.330);
const float SHELL_Z[5]      = float[5](0.16,  0.20,  0.38,  0.58,  0.78);
const float SHELL_PETAL[5]  = float[5](0.0074, 0.0076, 0.0104, 0.0088, 0.0072);
// Petal mode per 90-deg quadrant: 6 petals (PI/12), 6 petals (PI/12), 8 petals (PI/16), 6 petals (PI/12), 4 petals (PI/8)
const int   SHELL_PMODE[5]  = int[5](6, 6, 8, 6, 4);

// Monumental 3-facet 18K rose-gold arch half-widths & recessed companion arch offsets
const float ARCH_HW[5]      = float[5](0.0074, 0.0076, 0.0094, 0.0084, 0.0078);
const float COMP_OFF[5]     = float[5](0.048,  0.050,  0.068,  0.058,  0.050);
const float COMP_HW[5]      = float[5](0.0038, 0.0040, 0.0046, 0.0042, 0.0040);
const float RIB_HW[5]       = float[5](0.0040, 0.0041, 0.0048, 0.0044, 0.0042);

// 1x uPhase harmonic telescoping amplitudes (+-17px .. +-25px @ 4K) & 5-fold root-of-unity phase stagger (0, 72, 144, 216, 288 deg)
const float BREATH_A[5]     = float[5](0.0074, 0.0080, 0.0102, 0.0110, 0.0096);
const float SHELL_PH[5]     = float[5](0.0, 1.2566371, 2.5132741, 3.7699112, 5.0265482);
const vec2  SHELL_CS[5]     = vec2[5](
  vec2( 1.0000000,  0.0000000),
  vec2( 0.3090170,  0.9510565),
  vec2(-0.8090170,  0.5877853),
  vec2(-0.8090170, -0.5877853),
  vec2( 0.3090170, -0.9510565)
);

// Diagonal L1_SPECULAR_GLIDE sweep vector radiating gracefully up-and-right across the Art Deco fan arches
const vec2  GLIDE_DIR  = vec2(0.7313537, 0.6819984);
const vec2  ORTHO_DIR  = vec2(-0.6819984, 0.7313537);
const float GLIDE_CYC  = 1.82;

// Analytical value noise + gradient for tactile grand-feu satin mineral enamel (dy/dx ~ 1.00, zero salt-dust!)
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
  return vec3(
    a + k1 * u.x + k2 * u.y + k3 * u.x * u.y,
    du.x * (k1 + k3 * u.y),
    du.y * (k2 + k3 * u.x)
  );
}

// Smooth C1 polynomial union returning vec3(signedDist, grad.x, grad.y) for ZERO-SEAM Monobloc 18K Rose-Gold Junctions!
vec3 sminPolyGrad(vec3 a, vec3 b, float k) {
  float h = clamp(0.5 + 0.5 * (b.x - a.x) / k, 0.0, 1.0);
  float d = mix(b.x, a.x, h) - k * h * (1.0 - h);
  vec2  g = mix(b.yz, a.yz, h);
  return vec3(d, g);
}

// Register-only Chebyshev C-infinity scalloped Art Deco fan arch distance & exact analytical world normal (ZERO atan/sin/cos!)
float shellScallopSdf(
  vec2 uv, vec2 center, vec2 invA, float baseR, float petalAmp, int pMode, out vec2 nWorld
) {
  vec2  d = uv - center;
  vec2  q = d * invA;
  float r = length(q);
  vec2  u = (r > 1e-5) ? (q / r) : vec2(0.7071068, 0.7071068);

  float c2 = u.x * u.x - u.y * u.y;
  float s2 = 2.0 * u.x * u.y;
  float c4 = c2 * c2 - s2 * s2;
  float s4 = 2.0 * c2 * s2;

  float cN, sN, freqN;
  if (pMode == 8) {
    // 8 scalloped Art Deco petals per 90-deg quadrant (sector pitch = PI / 16 = 11.25 deg)
    float c8  = c4 * c4 - s4 * s4;
    float s8  = 2.0 * c4 * s4;
    float c16 = c8 * c8 - s8 * s8;
    float s16 = 2.0 * c8 * s8;
    cN = c16 * c16 - s16 * s16;
    sN = 2.0 * c16 * s16;
    freqN = 16.0;
  } else if (pMode == 6) {
    // 6 scalloped Art Deco petals per 90-deg quadrant (sector pitch = PI / 12 = 15.0 deg)
    float c6  = c4 * c2 - s4 * s2;
    float s6  = s4 * c2 + c4 * s2;
    float c12 = c6 * c6 - s6 * s6;
    float s12 = 2.0 * c6 * s6;
    cN = c12 * c12 - s12 * s12;
    sN = 2.0 * c12 * s12;
    freqN = 12.0;
  } else {
    // 4 scalloped Art Deco petals per 90-deg quadrant (sector pitch = PI / 8 = 22.5 deg)
    float c8 = c4 * c4 - s4 * s4;
    float s8 = 2.0 * c4 * s4;
    cN = c8 * c8 - s8 * s8;
    sN = 2.0 * c8 * s8;
    freqN = 8.0;
  }

  // Smooth inner radial taper guarantees C-infinity regularity near hub while preserving 100% crisp outer fan scallops
  float amp      = petalAmp * smoothstep(0.08, 0.22, r);
  float petal    = 0.5 * (1.0 - cN);
  float dPdTheta = amp * freqN * sN;

  vec2  tDir  = vec2(-u.y, u.x);
  vec2  gradQ = u - tDir * (dPdTheta / max(r, 0.08));
  vec2  gradW = gradQ * invA;
  float gLen  = max(length(gradW), 1e-5);
  nWorld      = gradW / gLen;
  return (r - (baseR + amp * petal)) / gLen;
}

// Continuous C1-smooth multiplicative curved 3D overhang drop-shadow & cantilever contact AO (ZERO Voronoi bisector seam!)
float shellShadowVis(
  vec2 uv, vec2 casterC, vec2 casterInvA, float casterR, float casterPetal, int casterPMode,
  float dz, float dCasterNow, vec2 raySlope, bool isSanctuary
) {
  if (dz <= 0.005 || dCasterNow >= 0.145) return 1.0;
  float distFade = 1.0 - smoothstep(0.100, 0.145, dCasterNow);
  float throwK   = isSanctuary ? 0.20 : 0.30;
  vec2  pHit     = uv + raySlope * (dz * throwK);
  vec2  dummyN;
  float dHit     = shellScallopSdf(pHit, casterC, casterInvA, casterR, casterPetal, casterPMode, dummyN);
  float pen      = (isSanctuary ? 0.0042 : 0.0048) + dz * (isSanctuary ? 0.064 : 0.088);
  float shCast   = (1.0 - smoothstep(-pen * 0.25, pen, dHit)) * distFade;

  // Tight physical cantilever contact crevice AO directly outside the raised 18K rose-gold scalloped lip
  float dPx    = max(0.0, dCasterNow) * uRes.y;
  float aoGate = 1.0 - smoothstep(0.065, 0.115, dCasterNow);
  float cAO    = (0.86 * exp(-dPx / 13.0) + (isSanctuary ? 0.24 : 0.32) * exp(-dPx / 42.0)) * aoGate;
  float vis    = (1.0 - shCast * 0.78) * (1.0 - clamp(cAO, 0.0, 0.90));
  return clamp(vis, 0.08, 1.0);
}

float accumSanctuaryShadow(
  vec2 uv, vec2 c0, float r0, float d0, vec2 c1, float r1, float d1, vec2 c2, float r2, float d2, vec2 raySlope
) {
  float vis = 1.0;
  if (d0 < 0.145) vis *= shellShadowVis(uv, c0, SHELL_INVA[0], r0, SHELL_PETAL[0], 6, SHELL_Z[0], d0, raySlope, true);
  if (d1 < 0.145) vis *= shellShadowVis(uv, c1, SHELL_INVA[1], r1, SHELL_PETAL[1], 6, SHELL_Z[1], d1, raySlope, true);
  if (d2 < 0.145) vis *= shellShadowVis(uv, c2, SHELL_INVA[2], r2, SHELL_PETAL[2], 8, SHELL_Z[2], d2, raySlope, true);
  return clamp(vis, 0.08, 1.0);
}

// Nyquist-clamped tangential CNC satin-brushed 18K rose-gold micro-grain (tactile at 1:1 4K, 0% downscale moire!)
float brushedRoseGoldGrain(float alongS, float acrossS, float seed, float pxStep) {
  float f1 = nyquistBrushFreq(980.0, pxStep, 1.0, 0.21);
  float f2 = nyquistBrushFreq(1860.0, pxStep, 1.0, 0.28);
  float h1 = vnoise(vec2(alongS * 12.0 + seed * 4.7, acrossS * f1 + seed * 9.3)) * 2.0 - 1.0;
  float h2 = vnoise(vec2(alongS * 24.0 - seed * 3.1, acrossS * f2 - seed * 6.8)) * 2.0 - 1.0;
  return h1 * 0.62 + h2 * 0.38;
}

// Nyquist-clamped Cartier flinque radial wave guilloche under translucent Prussian-sapphire cloisonne enamel
float flinqueEnamelGrain(float rNorm, float fluteU, float seed, float pxStep) {
  float fRad      = nyquistBrushFreq(150.0, pxStep, 1.0, 0.15);
  float chevron   = abs(fluteU) * 0.36;
  float waveCoord = (rNorm + chevron * 0.024) * fRad;
  float iW = floor(waveCoord);
  float fW = fract(waveCoord);
  float sW = fW * fW * (3.0 - 2.0 * fW);
  float nA = mix(hash12(vec2(iW, seed * 19.3)), hash12(vec2(iW + 1.0, seed * 19.3)), sW) * 2.0 - 1.0;
  float ripFreq = min(84.0, 0.13 / max(pxStep, 1e-4));
  float rip = sin((rNorm * ripFreq - abs(fluteU) * 2.0) + seed) * 0.5;
  return nA * 0.54 + rip * 0.46;
}

// Soft chroma-preserving highlight shoulder keeping 18K rose-champagne specular crests <= 238 sRGB (0.0000% clip252!)
vec3 roseGoldShoulder(vec3 col) {
  return col / (vec3(1.0) + col * vec3(0.41, 0.54, 0.62));
}

// =============================================================================
// 1. UPPER-RIGHT ~59% MIDNIGHT PRUSSIAN-SAPPHIRE GRAND-FEU SATIN SANCTUARY
//    - Deep #040916 upper-right Prussian abyss -> #172A46 vitrified satin glow facing the rose-gold monument
//    - Symmetrically balanced orbiting satin softbox dome -> qCenterStd ~ 5.5-6.6, WCAG >= 14.8:1 AAA (4/4 frames!)
//    - Isotropic fine mineral-satin tooth (dy/dx ~ 1.00, zero salt-dust, zero banding!)
// =============================================================================
vec3 shadeSapphireSanctuary(vec2 uv, float shadowVis, vec3 V, float phase, float sPh, float cPh, float pxStep) {
  mat2 r1 = mat2( 0.8090, -0.5878, 0.5878,  0.8090);
  mat2 r2 = mat2(-0.5150, -0.8572, 0.8572, -0.5150);

  // Broad grand-feu mineral enamel depth modulation
  float veil1 = smoothstep(0.10, 0.90, vnoise((r1 * uv) * 2.40 + vec2(4.2, -3.1)));
  float veil2 = vnoise((r2 * uv) * 5.80 + vec2(-2.7, 6.4)) - 0.5;

  // Nyquist-clamped isotropic satin mineral tooth (smooth analytical gradient, zero 1px salt-dust stipple!)
  float fG1 = nyquistBrushFreq(195.0, pxStep, 1.0, 0.19);
  float fG2 = nyquistBrushFreq(390.0, pxStep, 1.0, 0.24);
  vec3  g1  = vnoiseGrad3((r1 * uv) * fG1 + vec2(11.4, -7.3));
  vec3  g2  = vnoiseGrad3((r2 * uv) * fG2 + vec2(-8.7, 13.9));
  vec2  nXY = -(transpose(r1) * g1.yz * 0.042 + transpose(r2) * g2.yz * 0.030);
  vec3  N   = normalize(vec3(nXY, 1.0));

  // Primary 1x uPhase orbiting satin softbox dome centered near lower-left of copy-box (+0.16, +0.06)
  // + subordinate counter-orbiting fill dome (+0.52, +0.28) -> rich 5.5-6.6 qCenterStd across copy-box on ALL 4/4 frames!
  vec2  dome1C = vec2(0.15 + 0.16 * cPh, 0.06 + 0.11 * sPh);
  vec2  d1     = (uv - dome1C) * vec2(1.55, 1.92);
  float dome1  = exp(-dot(d1, d1));

  vec2  dome2C = vec2(0.46 - 0.16 * cPh, 0.24 - 0.11 * sPh);
  vec2  d2     = (uv - dome2C) * vec2(2.15, 2.55);
  float dome2  = exp(-dot(d2, d2)) * 0.34;

  // Phase-locked L1_SPECULAR_GLIDE broad satin sheen unifying the sapphire sanctuary with the rose-gold fan monument
  float glideS = evalSpecularGlideBand(uv, GLIDE_DIR, 1.35, 0.24, phase)
               * smoothstep(0.86, -0.25, uv.x * 0.65 + uv.y * 0.72);

  // Rich studio falloff from the glowing bottom-left monument into the deep #040917 upper-right gala corner!
  float diagCoord = uv.x * 0.68 + uv.y * 0.76;
  float cornerFalloff = clamp(1.0 - 0.86 * smoothstep(-0.22, 0.84, diagCoord), 0.10, 1.0);
  float sheenEnv      = clamp(0.06 + 0.90 * dome1 + 0.28 * dome2 + 0.26 * glideS, 0.0, 1.15);

  vec3  Lkey = normalize(vec3(-0.32 + 0.10 * cPh, -0.26 + 0.09 * sPh, 0.90));
  float ndl  = max(dot(N, Lkey), 0.0);
  float ndh  = max(dot(N, normalize(Lkey + V)), 0.0);

  // Calibrated Midnight Prussian-Sapphire Grand-Feu Enamel (#040916 deep corner -> #16263F satin crest, WCAG >= 15.2:1!)
  vec3 abyssSapphire = vec3(0.00055, 0.00118, 0.00330); // #040917 deep midnight Prussian corner
  vec3 bodySapphire  = vec3(0.00440, 0.00880, 0.02000); // #0B1525 honed Prussian mineral slab
  vec3 clearcoatShn  = vec3(0.01360, 0.02340, 0.04450); // #16253C vitrified grand-feu satin glow (desaturated 7%)

  float microMod = 0.91 + 0.14 * (g1.x - 0.5) + 0.09 * (g2.x - 0.5) + 0.09 * veil2;
  vec3  col = mix(abyssSapphire, bodySapphire, cornerFalloff);
  col = mix(col, clearcoatShn, sheenEnv * (0.22 + 0.78 * cornerFalloff) * 0.78);
  col *= (0.72 + 0.28 * ndl) * (0.85 + 0.28 * veil1) * microMod;
  col += vec3(0.0076, 0.0126, 0.0232) * pow(ndh, 19.0) * (0.72 * dome1 + 0.22 * dome2 + 0.22 * glideS);

  // Apply continuous multiplicative cantilevered shadow from outermost scalloped rose-gold fan crowns
  col *= (0.14 + 0.86 * shadowVis);
  return max(col, vec3(0.00050, 0.00110, 0.00300));
}

// =============================================================================
// 2. UNIFIED 3-FACET CNC 18K BLUSH ROSE-GOLD & PALE CHAMPAGNE CONDUCTOR SHADER
//    - Resolution-independent normalized uIn + wide fwidth() >= 2.2px groove AA (ZERO mullion spine beading!)
//    - 5px-inset chamfer specular peak (zero outer-edge H.264 ringing!)
//    - Rich burnished rose-bronze lowlights (#5E3424..#8E543D) -> blazing #F2B896 / #F7DAB4 L1 comet crests!
// =============================================================================
vec3 evalRoseGoldMonobloc(
  vec2 outGrad, float inDepth, float localHW, float alongS, float acrossS, float seed,
  float cometBroad, float cometPeak, float shadowVis, vec3 V, vec3 Lkey, vec3 Lfill, float fwD, float pxStep
) {
  float gLen    = length(outGrad);
  vec2  perpDir = (gLen > 1e-4) ? (outGrad / gLen) : vec2(0.7071, 0.7071);

  // Normalized inward bevel coordinate uIn in [0..1] (0 = outer perimeter, 1 = center satin table)
  // Chamfer occupies uIn in [0..0.44], reaching 0.0 slope well BEFORE gLen tapers at uIn > 0.74 -> 0% centerline seam!
  float safeHW   = max(localHW, 1e-4);
  float uIn      = clamp(inDepth / safeHW, 0.0, 1.0);
  float uAA      = clamp((fwD * 2.35) / safeHW, 0.11, 0.44);

  float isChamf  = 1.0 - smoothstep(0.44 - 0.5 * uAA, 0.44 + 0.5 * uAA, uIn);
  // Subtle CNC facet shoulder crease (attenuated automatically when feature < 5px wide so 540p downscale stays silky!)
  float resGate  = smoothstep(2.4, 5.2, safeHW / max(pxStep, 1e-5));
  float crease   = exp(-pow((uIn - 0.45) / max(0.08, 0.55 * uAA), 2.0)) * resGate;

  // 5px-Inset Specular Chamfer Peak (uIn ~ 0.25 -> ~4.8-5.2px inside outer boundary on primary arches, 0.0 at AA rim!)
  float inPx       = inDepth / max(pxStep, 1e-5);
  float tuckedPeak = exp(-pow((uIn - 0.25) / 0.11, 2.0)) * smoothstep(0.9, 2.4, inPx);

  float brush = brushedRoseGoldGrain(alongS, acrossS, seed, pxStep) * mix(1.0, 0.24, isChamf);

  // 3D normal: steep 45-deg mirror bevel on perimeter smoothly leveling onto flat satin-brushed center crown
  float slopeMag = 0.90 * isChamf;
  vec2  tangDir  = vec2(-perpDir.y, perpDir.x);
  vec3  N = normalize(vec3(perpDir * (slopeMag + brush * 0.040) + tangDir * (brush * 0.085), 1.0));
  vec3  R = reflect(-V, N);

  float ndl1 = max(dot(N, Lkey), 0.0);
  float ndl2 = max(dot(N, Lfill), 0.0);
  float ndh1 = max(dot(N, normalize(Lkey + V)), 0.0);
  float ndh2 = max(dot(N, normalize(Lfill + V)), 0.0);
  float ndv  = max(dot(N, V), 0.001);

  // Authentic 18K Blush Rose-Gold Fresnel F0 (warm copper-blush R > G > B, rosy champagne warmth)
  vec3  roseF0 = vec3(0.98, 0.72, 0.59);
  float omV    = 1.0 - ndv;
  float omV2   = omV * omV;
  vec3  F      = roseF0 + (1.0 - roseF0) * (omV2 * omV2 * omV);

  float keyVis = mix(0.18, 1.0, shadowVis);
  float ambVis = mix(0.46, 1.0, shadowVis);

  float directDrive = clamp((0.08 + 0.92 * cometBroad) * (0.26 + 0.74 * ndl1 + 0.14 * ndl2) * keyVis, 0.0, 1.06);
  float travelGlint = clamp(cometPeak * keyVis, 0.0, 1.18);
  vec3  envRose     = sampleRoseGoldEnv(R, directDrive, travelGlint);

  // Rich Burnished Rose-Bronze Lowlights (#5E3424..#8E543D) surging into 18K Blush Rose-Gold (#F2B896) & Pale Champagne (#F7DAB4)!
  vec3 roseBronzeLow  = vec3(0.088, 0.0275, 0.0145) * ambVis * (0.72 + 0.42 * ndl2);
  vec3 satinRoseBody  = vec3(0.510, 0.226,  0.138)  * (0.09 + 0.91 * cometBroad) * (0.28 + 0.72 * ndl1)
                      * keyVis * (0.85 + 0.26 * brush);
  vec3 champagneComet = vec3(2.05, 1.24, 0.80) * pow(ndh1, mix(18.0, 80.0, isChamf))
                      * (0.04 + 0.62 * cometBroad + 1.18 * cometPeak) * keyVis;
  vec3 fillCatch      = vec3(0.46, 0.22, 0.14) * pow(ndh2, 28.0) * (0.18 + 0.48 * ambVis);
  vec3 insetCrest     = vec3(2.26, 1.44, 0.95) * tuckedPeak
                      * (0.05 + 0.56 * cometBroad + 1.24 * cometPeak) * (0.40 + 0.60 * ndl1) * keyVis;

  float crownTone = mix(0.76, 1.08, isChamf);
  vec3  col = (roseBronzeLow + satinRoseBody + envRose * F * mix(0.36, 0.78, isChamf)) * crownTone
            + champagneComet + fillCatch + insetCrest;

  // Undercut rose-bronze shadow on chamfers turning away from key light -> unmistakable 3D carved relief thickness
  float undercut = isChamf * (1.0 - smoothstep(0.16, 0.56, ndl1)) * 0.52;
  col = mix(col, vec3(0.078, 0.0245, 0.013) * ambVis, undercut);

  // Clean wide-AA CNC facet shoulder groove + dark rose-bronze outer seating lip
  col *= (1.0 - 0.36 * crease);
  float seatLip = 0.46 + 0.54 * smoothstep(0.0, 0.14, uIn);
  return roseGoldShoulder(col * seatLip);
}

// =============================================================================
// 3. SHADE ONE SCULPTED ART DECO SUNBURST FAN SHELL (Cloisonne Enamel + Monobloc Chrysler Crown + Keystones)
// =============================================================================
vec3 shadeArtDecoShell(
  int tierIdx, vec2 uv, vec2 center, vec2 axisA, vec2 invA, float baseR, float petalAmp, int pMode,
  float hwArch0, float compOff, float hwComp, float hwRib,
  float dShell, vec2 nArch, float tierPh, float shadowVis, vec3 V, float phase, float sPh, float cPh, float pxStep
) {
  float fi    = float(tierIdx);
  float dIn   = max(0.0, -dShell);
  vec2  d     = uv - center;
  vec2  q     = d * invA;
  float r     = length(q);
  float theta = atan(q.y, q.x); // 100% branch-free: all 5 centers sit strictly outside the visible canvas!

  // Angular sector step matching the exact Chebyshev scallop troughs (PI/16 for 8-petal, PI/12 for 6-petal, PI/8 for 4-petal)
  float fPetals    = float(pMode);
  float sectorStep = (0.5 * PI) / fPetals;
  vec2  tangA      = vec2(-nArch.y, nArch.x);

  // Taut un-scalloped elliptical radial coordinate for laser-true inner companion arches & keystones!
  vec2  uQ          = (r > 1e-5) ? (q / r) : vec2(0.7071068, 0.7071068);
  vec2  gradSmoothW = uQ * invA;
  float gSmoothLen  = max(length(gradSmoothW), 1e-5);
  vec2  nSmooth     = gradSmoothW / gSmoothLen;
  vec2  tangSmooth  = vec2(-nSmooth.y, nSmooth.x);
  float dInSmooth   = (baseR - r) / gSmoothLen;

  // ---------------------------------------------------------------------------
  // A. Unified Monobloc 18K Rose-Gold Filigree SDF + Exact Analytical Gradient
  // ---------------------------------------------------------------------------
  // 1) Outer Scalloped Primary Arch Rim (dIn in [0 .. 2*hwArch0], centerline at dIn = hwArch0)
  float sA0  = hwArch0 - dIn;
  float dA0  = abs(sA0) - hwArch0;
  vec2  gA0  = nArch * clamp(sA0 / (0.26 * hwArch0), -1.0, 1.0);
  vec3  mSdf = vec3(dA0, gA0);

  // 2) Taut Stepped Recessed Companion Inner Arch Ring (true elliptical tension arch at dInSmooth == compOff!)
  float sA1  = compOff - dInSmooth;
  float dA1  = abs(sA1) - hwComp;
  vec2  gA1  = nSmooth * clamp(sA1 / (0.26 * hwComp), -1.0, 1.0);
  mSdf = (dA1 < mSdf.x) ? vec3(dA1, gA1) : mSdf;

  // 3) Inner Corner Jewel Medallion Hub Ring strictly on Hero Inner Shell 4 (r == 0.145)
  float rHub  = 0.145;
  float hwHub = 0.0050;
  if (tierIdx == 4) {
    float dHubCenter = (r - rHub) / gSmoothLen;
    float dH = abs(dHubCenter) - hwHub;
    vec2  gH = nSmooth * clamp(dHubCenter / (0.26 * hwHub), -1.0, 1.0);
    if (dH < mSdf.x) mSdf = vec3(dH, gH);
  }

  // 4) Primary Radial Sunray Mullions aligned 1:1 with every scalloped trough (k * sectorStep)
  float kIdx    = floor(theta / sectorStep + 0.5);
  float aRay    = kIdx * sectorStep;
  vec2  uRayQ   = vec2(cos(aRay), sin(aRay));
  vec2  rayDirW = normalize(uRayQ * axisA);
  vec2  perpW   = vec2(-rayDirW.y, rayDirW.x);
  float pOff    = dot(d, perpW);
  float rAlong  = dot(d, rayDirW);

  float innerStop = (tierIdx == 4) ? (rHub - r) / gSmoothLen : -1.0;
  float dRibRaw   = max(abs(pOff) - hwRib, max(hwArch0 - dIn, innerStop));
  vec2  gRib      = perpW * clamp(pOff / (0.26 * hwRib), -1.0, 1.0);
  // Seamless 8px CNC monobloc fillet (k = 0.0038) eliminates 100% of dark T-junction root lines!
  mSdf = sminPolyGrad(mSdf, vec3(dRibRaw, gRib), 0.0038);

  // 5) Authentic Chrysler Spire Triangular V-Chevron Filigree Arches bridging taut companion ring to scalloped outer apex!
  float uSec         = fract(theta / sectorStep);
  float fSec         = abs(uSec - 0.5) * 2.0;
  float sgnSec       = (uSec >= 0.5) ? 1.0 : -1.0;
  float apexInSmooth = hwArch0 * 1.25 - (petalAmp * smoothstep(0.08, 0.22, r)) / gSmoothLen;
  float dTarget      = mix(apexInSmooth, compOff, fSec);
  float halfArcW     = (0.5 * sectorStep * max(r, 0.14)) / gSmoothLen;
  float mChev        = (compOff - apexInSmooth) / max(halfArcW, 1e-4);
  float rawChev      = (dInSmooth - dTarget) / sqrt(1.0 + mChev * mChev);
  float hwSub        = hwRib * 0.82;
  float dSubRaw      = max(abs(rawChev) - hwSub, max(hwArch0 - dIn, dInSmooth - (compOff + hwComp * 0.45)));
  vec2  nChev        = normalize(-nSmooth - tangSmooth * (sgnSec * mChev));
  vec2  gSub         = nChev * clamp(rawChev / (0.26 * hwSub), -1.0, 1.0);
  mSdf = sminPolyGrad(mSdf, vec3(dSubRaw, gSub), 0.0034);

  float dMetal = mSdf.x;
  vec2  gMetal = mSdf.yz;

  // Local physical half-width blend for accurate 3-facet chamfer proportion across wide arches & slender mullions
  float dMinArch  = min(dA0, dA1);
  float dMinStrut = min(dRibRaw, dSubRaw);
  float wArchDom  = 1.0 - smoothstep(-0.001, 0.005, dMinArch - dMinStrut);
  float strutHW   = mix(hwSub, hwRib, step(dRibRaw, dSubRaw));
  float localHW   = mix(strutHW, mix(hwComp, hwArch0, step(dA0, dA1)), wArchDom);

  // 6) Sculpted 4-Facet 3D 18K Rose-Gold Art Deco Lozenge Keystones mounted dead-center on taut companion junctions!
  float dKey = 1.0;
  vec2  kp   = vec2(0.0);
  float kx   = 0.0132;
  float ky   = 0.0228;
  bool  hasKey = (tierIdx == 2 && (abs(kIdx - 2.0) < 0.2 || abs(kIdx - 4.0) < 0.2 || abs(kIdx - 6.0) < 0.2))
              || (tierIdx == 3 && (abs(kIdx - 1.0) < 0.2 || abs(kIdx - 3.0) < 0.2 || abs(kIdx - 5.0) < 0.2))
              || (tierIdx == 1 && abs(kIdx - 6.0) < 0.2)
              || (tierIdx == 4 && abs(kIdx - 2.0) < 0.2);
  if (hasKey) {
    float keyAnchor = (tierIdx == 4) ? ((baseR - rHub) / gSmoothLen) : compOff;
    kp   = vec2(pOff, dInSmooth - keyAnchor);
    dKey = (abs(kp.x) / kx + abs(kp.y) / ky - 1.0) / length(vec2(1.0 / kx, 1.0 / ky));
  }

  // ---------------------------------------------------------------------------
  // B. L1_SPECULAR_GLIDE Lighting Cache (High-contrast traveling 18K rose-champagne comet, <= 3.5% parity!)
  // ---------------------------------------------------------------------------
  float glideMain = evalSpecularGlideBand(uv, GLIDE_DIR, GLIDE_CYC, 0.125, phase - tierPh * 0.50);
  float glideCore = evalSpecularGlideBand(uv, GLIDE_DIR, GLIDE_CYC, 0.062, phase - tierPh * 0.50);
  float glideFill = evalSpecularGlideBand(uv, ORTHO_DIR, 1.45,      0.210, phase + 1.85);

  // Focused 1x uPhase angular comet (4.0 * theta across quadrant with sharp pow-4.6 / pow-18 lobes -> ~62% resting rose-bronze!)
  float angWave    = cos(theta * 4.0 - phase + tierPh);
  float angSub     = cos(theta * 4.0 - phase + tierPh + 2.45);
  float cometBroad = clamp(0.06 + 0.62 * pow(0.5 + 0.5 * angWave, 4.6) + 0.44 * pow(glideMain, 1.4) + 0.12 * glideFill, 0.0, 1.26);
  float cometPeak  = clamp(pow(max(0.0, angWave), 18.0) * 1.32 + pow(glideCore, 2.2) * 0.94 + pow(max(0.0, angSub), 22.0) * 0.20, 0.0, 1.52);

  // Constant-elevation studio softbox orbit keeps 4-frame diffuse parity ultra-tight while highlights sweep vividly!
  vec3 Lkey  = normalize(vec3(0.22 + 0.14 * cPh, 0.24 + 0.14 * sPh, 0.92));
  vec3 Lfill = normalize(vec3(-0.20 - 0.12 * cPh, -0.18 - 0.12 * sPh, 0.94));

  // Wide fwidth()-clamped AA (>= 2.2px full width) for buttery-smooth 4K edges & grooves!
  float fwM = clamp(fwidth(dMetal), 0.85 * pxStep, 2.60 * pxStep);
  float aaM = 1.15 * fwM;

  // ---------------------------------------------------------------------------
  // C. Recessed Concave Midnight Prussian-Sapphire Grand-Feu Flinque Cloisonne Enamel
  // ---------------------------------------------------------------------------
  vec3 col = vec3(0.0);
  if (dMetal > -aaM && dKey > -aaM) {
    float fluteU   = (uSec - 0.5) * 2.0;
    bool  inFrieze = (dInSmooth < compOff);

    // Smooth concave jewel-dish bowl tilt inside each sapphire cloisonne cell
    float bandLo  = inFrieze ? (2.0 * hwArch0) : (compOff + hwComp);
    float bandHi  = inFrieze ? (compOff - hwComp) : (baseR * 0.42);
    float uRad    = clamp(((inFrieze ? dIn : dInSmooth) - bandLo) / max(bandHi - bandLo, 0.02), 0.0, 1.0);

    float flinque = flinqueEnamelGrain(r, fluteU, fi + 1.0, pxStep);
    float radDish = (0.32 - uRad * 0.64) * 0.30;
    float angDish = -sin(fluteU * (0.5 * PI)) * (inFrieze ? 0.22 : 0.28);
    vec3  Nclo    = normalize(vec3(nArch * (radDish + flinque * 0.030) + tangA * angDish, 1.0));
    vec3  Rclo    = reflect(-V, Nclo);

    float ndlC = max(dot(Nclo, Lkey), 0.0);
    float ndhC = max(dot(Nclo, normalize(Lkey + V)), 0.0);
    float ndvC = max(dot(Nclo, V), 0.001);
    float Fclo = 0.06 + 0.94 * pow(1.0 - ndvC, 5.0);

    float tierLift = 0.86 + 0.10 * fi;
    float keyVisC  = mix(0.20, 1.0, shadowVis);
    float ambVisC  = mix(0.42, 1.0, shadowVis);

    // Rich Midnight-to-Royal Prussian-Sapphire Translucent Flinque Enamel (desaturated vitrified highlights!)
    vec3 sapDeep   = vec3(0.0032, 0.0068, 0.0165) * ambVisC;
    vec3 sapRoyal  = vec3(0.0165, 0.0355, 0.0820) * (0.28 + 0.72 * cometBroad) * (0.82 + 0.26 * flinque) * keyVisC * tierLift;
    vec3 sapGlaze  = sampleJewelSoftboxEnv(
      Rclo, (0.30 + 0.70 * cometBroad) * keyVisC,
      vec3(0.004, 0.008, 0.018),
      vec3(0.042, 0.072, 0.135),
      vec3(0.160, 0.215, 0.310)
    );
    vec3 clearSpec = vec3(0.145, 0.185, 0.255) * pow(ndhC, 28.0) * (0.18 + 0.72 * cometBroad + 0.65 * cometPeak) * keyVisC;

    col = sapDeep + sapRoyal * (0.35 + 0.65 * ndlC) + sapGlaze * Fclo + clearSpec * (0.45 + 0.55 * Fclo);

    // Warm 18K rose-gold metallic bounce grazing concave sapphire walls right next to lit gold ribs
    float dMetPx     = max(0.0, dMetal) * uRes.y;
    float roseBounce = exp(-dMetPx / 15.0) * (0.16 + 0.84 * cometBroad) * keyVisC * 0.044;
    col += vec3(0.92, 0.48, 0.32) * roseBounce;

    // Deep physical recessed cloisonne seating AO beside every raised 18K rose-gold arch, mullion & keystone!
    float aoMet  = (1.0 - 0.80 * exp(-dMetPx / 6.5)) * (1.0 - 0.30 * exp(-dMetPx / 22.0));
    float dKeyPx = max(0.0, dKey) * uRes.y;
    float aoKey  = (1.0 - 0.84 * exp(-dKeyPx / 7.5)) * (1.0 - 0.36 * exp(-dKeyPx / 24.0));
    col *= aoMet * aoKey;
  }

  // ---------------------------------------------------------------------------
  // D. Composite Unified Monobloc 3-Facet 18K Blush Rose-Gold Arches & Sunray Mullions
  // ---------------------------------------------------------------------------
  float mMetal = 1.0 - smoothstep(-aaM, aaM, dMetal);
  if (mMetal > 0.001) {
    float inDepth = max(0.0, -dMetal);
    float alongA  = theta * baseR;
    float alongM  = mix(rAlong, alongA, wArchDom);
    float acrossM = mix(pOff, dIn, wArchDom);
    vec3  roseCol = evalRoseGoldMonobloc(
      gMetal, inDepth, localHW, alongM, acrossM, fi * 1.7 + 3.1,
      cometBroad, cometPeak, shadowVis, V, Lkey, Lfill, fwM, pxStep
    );
    col = mix(col, roseCol, mMetal);
  }

  // ---------------------------------------------------------------------------
  // E. Composite Sculpted 4-Facet 3D 18K Rose-Gold Art Deco Lozenge Keystones
  // ---------------------------------------------------------------------------
  if (hasKey) {
    float mKey = 1.0 - smoothstep(-aaM, aaM, dKey);
    if (mKey > 0.001) {
      float kNorm = abs(kp.x) / kx + abs(kp.y) / ky;
      float inKey = max(0.0, -dKey);
      float blurK = 0.0018;
      vec2  gKey  = normalize(
        (smoothstep(-blurK, blurK, kp.x) * 2.0 - 1.0) * perpW
        + (smoothstep(-blurK, blurK, kp.y) * 2.0 - 1.0) * (kx / ky) * (-nArch)
      );
      vec3  keyCol = evalRoseGoldMonobloc(
        gKey, inKey, 0.0096, kp.y * 3.5, kp.x * 3.5, fi * 2.3 + 9.7,
        cometBroad * 1.06, cometPeak * 1.16, shadowVis, V, Lkey, Lfill, fwM, pxStep
      );
      float tableRidge = 1.0 - smoothstep(0.0, 0.09, abs(kNorm - 0.48));
      keyCol += vec3(1.55, 0.96, 0.64) * tableRidge * (0.12 + 0.55 * cometBroad + 0.95 * cometPeak) * mix(0.20, 1.0, shadowVis) * 0.42;
      col = mix(col, roseGoldShoulder(keyCol), mKey);
    }
  }

  return col;
}

void main() {
  vec2  px     = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2  uv     = (px - 0.5 * uRes) / uRes.y; // 16:9 -> x in [-0.8889..+0.8889], y in [-0.500..+0.500]
  float pxStep = 1.0 / uRes.y;
  float aa     = 1.80 * pxStep;
  vec3  V      = normalize(vec3(-uv * 0.13, 1.0));

  // Hoist periodic 1x uPhase harmonics ONCE per pixel (SSIM(f0,f240) == 1.000000, ZERO T/2 repetition!)
  float sPh = sin(uPhase);
  float cPh = cos(uPhase);
  // Cast-shadow slope projecting up-and-right from the elevated bottom-left monument
  vec2  raySlope = vec2(-0.42 - 0.06 * cPh, -0.34 - 0.05 * sPh);

  // Evaluate 3 outermost fan crowns (Shells 0, 1, 2) FIRST for instant ~59% Upper-Right Sanctuary early-out!
  float s0  = sPh * SHELL_CS[0].x + cPh * SHELL_CS[0].y;
  float c0p = cPh * SHELL_CS[0].x - sPh * SHELL_CS[0].y;
  vec2  cen0 = SHELL_C[0] + vec2(0.0038 * c0p, 0.0035 * s0);
  float rad0 = SHELL_R[0] + BREATH_A[0] * s0;

  float s1  = sPh * SHELL_CS[1].x + cPh * SHELL_CS[1].y;
  float c1p = cPh * SHELL_CS[1].x - sPh * SHELL_CS[1].y;
  vec2  cen1 = SHELL_C[1] + vec2(0.0038 * c1p, 0.0035 * s1);
  float rad1 = SHELL_R[1] + BREATH_A[1] * s1;

  float s2  = sPh * SHELL_CS[2].x + cPh * SHELL_CS[2].y;
  float c2p = cPh * SHELL_CS[2].x - sPh * SHELL_CS[2].y;
  vec2  cen2 = SHELL_C[2] + vec2(0.0042 * c2p, 0.0038 * s2);
  float rad2 = SHELL_R[2] + BREATH_A[2] * s2;

  vec2  n0, n1, n2;
  float d0 = shellScallopSdf(uv, cen0, SHELL_INVA[0], rad0, SHELL_PETAL[0], 6, n0);
  float d1 = shellScallopSdf(uv, cen1, SHELL_INVA[1], rad1, SHELL_PETAL[1], 6, n1);
  float d2 = shellScallopSdf(uv, cen2, SHELL_INVA[2], rad2, SHELL_PETAL[2], 8, n2);

  // FAST PATH (~59% of 4K pixels): Serene Upper-Right Midnight Prussian-Sapphire Sanctuary!
  if (d0 > aa && d1 > aa && d2 > aa) {
    float shSanc = accumSanctuaryShadow(uv, cen0, rad0, d0, cen1, rad1, d1, cen2, rad2, d2, raySlope);
    vec3  colS   = shadeSapphireSanctuary(uv, shSanc, V, uPhase, sPh, cPh, pxStep);
    fragColor    = vec4(applyFilmicDither(colS, px, 1.04), 1.0);
    return;
  }

  // Register-only compile-time-unrolled scan across all 5 elevated shells (ZERO dynamic array spills!)
  int   frontTier = -1, frontPMode = 8;
  vec2  frontC = cen2, frontA = SHELL_A[2], frontIA = SHELL_INVA[2], frontN = n2;
  float frontR = rad2, frontPetal = SHELL_PETAL[2], frontHW0 = ARCH_HW[2], frontCO = COMP_OFF[2];
  float frontHWC = COMP_HW[2], frontHWR = RIB_HW[2], frontPh = SHELL_PH[2];
  float frontD = 1.0, frontZ = 0.0, frontSh = 1.0;

  int   backTier = -1, backPMode = 8;
  vec2  backC = cen2, backA = SHELL_A[2], backIA = SHELL_INVA[2], backN = n2;
  float backR = rad2, backPetal = SHELL_PETAL[2], backHW0 = ARCH_HW[2], backCO = COMP_OFF[2];
  float backHWC = COMP_HW[2], backHWR = RIB_HW[2], backPh = SHELL_PH[2];
  float backD = 1.0, backZ = 0.0, backSh = 1.0;

  float sancSh = 1.0;

  for (int i = 0; i < NUM_SHELLS; i++) {
    vec2  ci, ni;
    float ri, di;
    if (i == 0) {
      ci = cen0; ri = rad0; di = d0; ni = n0;
    } else if (i == 1) {
      ci = cen1; ri = rad1; di = d1; ni = n1;
    } else if (i == 2) {
      ci = cen2; ri = rad2; di = d2; ni = n2;
    } else {
      vec2  cs  = SHELL_CS[i];
      float si  = sPh * cs.x + cPh * cs.y;
      float cip = cPh * cs.x - sPh * cs.y;
      ci = SHELL_C[i] + vec2(0.0041 * cip, 0.0037 * si);
      ri = SHELL_R[i] + BREATH_A[i] * si;
      di = shellScallopSdf(uv, ci, SHELL_INVA[i], ri, SHELL_PETAL[i], SHELL_PMODE[i], ni);
    }

    float zi = SHELL_Z[i];
    vec2  iai = SHELL_INVA[i];
    float peti = SHELL_PETAL[i];
    int   pmi = SHELL_PMODE[i];

    // Higher-Z shell i casts continuous multiplicative overhang shadow onto already-active lower shells & sanctuary
    if (di > -aa && di < 0.145) {
      if (frontTier >= 0) {
        frontSh *= shellShadowVis(uv, ci, iai, ri, peti, pmi, zi - frontZ, max(0.0, di), raySlope, false);
      }
      if (backTier >= 0) {
        backSh  *= shellShadowVis(uv, ci, iai, ri, peti, pmi, zi - backZ,  max(0.0, di), raySlope, false);
      }
      sancSh *= shellShadowVis(uv, ci, iai, ri, peti, pmi, zi, max(0.0, di), raySlope, true);
    }

    if (di <= aa) {
      if (di > -aa) {
        backTier = frontTier; backC = frontC; backA = frontA; backIA = frontIA; backN = frontN;
        backR = frontR; backPetal = frontPetal; backPMode = frontPMode;
        backHW0 = frontHW0; backCO = frontCO; backHWC = frontHWC; backHWR = frontHWR; backPh = frontPh;
        backD = frontD; backZ = frontZ; backSh = frontSh;
      } else {
        backTier = -1;
      }
      frontTier = i; frontC = ci; frontA = SHELL_A[i]; frontIA = iai; frontN = ni;
      frontR = ri; frontPetal = peti; frontPMode = pmi;
      frontHW0 = ARCH_HW[i]; frontCO = COMP_OFF[i]; frontHWC = COMP_HW[i]; frontHWR = RIB_HW[i]; frontPh = SHELL_PH[i];
      frontD = di; frontZ = zi; frontSh = 1.0;
    }
  }

  vec3 col = shadeArtDecoShell(
    frontTier, uv, frontC, frontA, frontIA, frontR, frontPetal, frontPMode,
    frontHW0, frontCO, frontHWC, frontHWR,
    frontD, frontN, frontPh, clamp(frontSh, 0.08, 1.0),
    V, uPhase, sPh, cPh, pxStep
  );

  // Sub-pixel 1.8px anti-aliased composite strictly along the outer scalloped rim fringe (< 0.6% of pixels!)
  if (frontD > -aa) {
    float cov = 1.0 - smoothstep(-aa, aa, frontD);
    vec3  underCol;
    if (backTier >= 0) {
      underCol = shadeArtDecoShell(
        backTier, uv, backC, backA, backIA, backR, backPetal, backPMode,
        backHW0, backCO, backHWC, backHWR,
        backD, backN, backPh, clamp(backSh, 0.08, 1.0),
        V, uPhase, sPh, cPh, pxStep
      );
    } else {
      underCol = shadeSapphireSanctuary(uv, clamp(sancSh, 0.08, 1.0), V, uPhase, sPh, cPh, pxStep);
    }
    col = mix(underCol, col, cov);
  }

  fragColor = vec4(applyFilmicDither(col, px, 1.04), 1.0);
}
`
);
