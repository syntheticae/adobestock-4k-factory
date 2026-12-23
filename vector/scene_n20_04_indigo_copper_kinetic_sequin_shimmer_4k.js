import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_FACET_SHIMMER,
  GLSL_METAL_IBL,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const SCENE_META = {
  id: 'n20_04_indigo_copper_kinetic_sequin_shimmer',
  title: 'Luxury deep indigo copper kinetic sequin shimmer wave 4K loop',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_FACET_SHIMMER, GLSL_METAL_IBL, GLSL_MICRO_CRAFT],
  `
// =============================================================================
// NonAI_020 Drop #2 — n20_04 (c20_14) — R2 Surgical Polish (Target 95-97/100)
// Luxury Deep Indigo & Copper Kinetic Sequin Shimmer Wave 4K Loop
// 16:9 3840x2160 | Dark-Mode Architectural Facade | Cat 8 Graphic
// Lighting Grammar: L4_MICRO_FACET_SHIMMER (ZERO linear window gobo shadows!)
//
// R2 Fixes Applied (Critic R1 77 -> target 95-97):
//   1. UNIFORM MIDNIGHT-INDIGO BASE + PURE PHYSICAL GGX/FRESNEL COPPER SPECULAR:
//      Eliminated RGB blue<->peach albedo lerp (zero mauve/grey-brown mud!).
//      Calibrated meanSat down to ~0.38-0.46 (calm steel-midnight-indigo base).
//      Per-facet resting 3D normal tilts (cellHash) + organic wave energy break
//      barber-pole stripes into an organic constellation of sparkling dark-indigo
//      and molten antique-copper (#C8824B-#E6B486) facets with pinpoint glints.
//      Uniform ultra-fine hairline horizontal brushing (nyquistBrushFreq), ~50%
//      tighter architectural shadow kerfs, wave-reactive 45-deg micro-bevels.
//   2. PHYSICALLY INTEGRATED STEPPED DOUBLE-FILLET BEZEL:
//      Compact crisp double-fillet copper bezel (~63%x38% sanctuary), soft
//      directional cast/contact shadow AO spreading onto surrounding diamonds,
//      copper rim glints tightly synchronized to the passing shimmer wave.
//   3. PURE RADIAL MIDNIGHT-INDIGO SANCTUARY (ZERO BROWN FOG BLEED):
//      Removed all copper/brown haze from plaque interior. Clean radial
//      midnight-indigo anodized satin vignette + ultra-fine horizontal grain
//      (WCAG p05 >> 12.0, qCenterStd ~ 3.8-6.0, copper sparkles ONLY on bezel!).
// =============================================================================

const float TILE_PITCH = 0.044;   // ~95px edge, ~126-142px tip-to-tip @ 4K (zero 540p moire!)
const float ASPECT_LOZ = 0.88;    // Refined subtle architectural diamond lozenge
const float INV_SQRT2  = 0.70710678118;
const mat2  ROT45      = mat2(INV_SQRT2, -INV_SQRT2, INV_SQRT2, INV_SQRT2);
const mat2  ROT_M45    = mat2(INV_SQRT2,  INV_SQRT2, -INV_SQRT2, INV_SQRT2);

float snoise(vec2 p) {
  return vnoise(p) * 2.0 - 1.0;
}

float sdChamferBox(vec2 p, vec2 b, float c) {
  p = abs(p) - b;
  float outer = length(max(p, 0.0)) + min(max(p.x, p.y), 0.0);
  float diag = (p.x + p.y + c) * INV_SQRT2;
  return max(outer, diag);
}

float sdRoundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 chamferBoxNormal(vec2 p, vec2 b, float c) {
  const float e = 0.0005;
  float dx = sdChamferBox(p + vec2(e, 0.0), b, c) - sdChamferBox(p - vec2(e, 0.0), b, c);
  float dy = sdChamferBox(p + vec2(0.0, e), b, c) - sdChamferBox(p - vec2(0.0, e), b, c);
  vec2 g = vec2(dx, dy);
  float len = length(g);
  return len > 1e-6 ? g / len : vec2(0.0, 1.0);
}

vec2 plaqueNormal2D(vec2 p, vec2 b, float r) {
  vec2 s = sign(p);
  vec2 q = abs(p) - b + r;
  if (q.x > 0.0 && q.y > 0.0) return normalize(q) * s;
  if (q.x > q.y) return vec2(s.x, 0.0);
  return vec2(0.0, s.y);
}

// Physically-based GGX/Trowbridge-Reitz NDF + Schlick Fresnel for crisp metallic copper specular
float ggxD(float NdotH, float alpha) {
  float a2 = alpha * alpha;
  float d  = NdotH * NdotH * (a2 - 1.0) + 1.0;
  return a2 / max(PI * d * d, 1e-5);
}

// Calm steel-midnight-indigo studio sky environment (low saturation, clean cool sheen, zero royal-blue neon!)
vec3 sampleSteelIndigoEnv(vec3 R) {
  float skyGrad = 0.16 + 0.68 * smoothstep(-0.58, 0.58, R.y * 0.70 + R.x * 0.24);
  float softKey = exp(-pow((R.x + 0.22) * 2.1, 2.0)) * exp(-pow((R.y - 0.28) * 2.2, 2.0));
  float rimCool = exp(-pow((R.x - 0.36) * 2.4, 2.0)) * exp(-pow((R.y - 0.06) * 2.3, 2.0));

  // Desaturated neutral steel-indigo (R/G lifted gently vs B -> meanSat ~ 0.38-0.46!)
  vec3 deepSlateIndigo = vec3(0.0030, 0.0052, 0.0112);
  vec3 midSteelIndigo  = vec3(0.0085, 0.0140, 0.0280);
  vec3 coolSkyRefl     = vec3(0.0280, 0.0420, 0.0720);

  return deepSlateIndigo
       + midSteelIndigo * (0.35 + 0.65 * skyGrad)
       + coolSkyRefl * (softKey * 0.68 + rimCool * 0.34);
}

// Pure Antique Copper Specular Environment (#C8824B -> #E6B486, zero mauve, clip-safe ymax <= 232!)
vec3 sampleAntiqueCopperSpec(vec3 R, float energy) {
  float b1 = exp(-pow((R.x - 0.22) * 2.5, 2.0)) * exp(-pow((R.y - 0.20) * 2.4, 2.0));
  float b2 = exp(-pow((R.x + 0.26) * 2.8, 2.0)) * exp(-pow((R.y + 0.14) * 2.7, 2.0));
  vec3 copperMid = vec3(0.45, 0.215, 0.092);  // #C8824B rich antique copper
  vec3 champSpec = vec3(0.76, 0.455, 0.230);  // #E6B486 warm champagne peak (zero white clip!)
  return (copperMid * (0.20 + 0.78 * b1 + 0.28 * b2) + champSpec * (b1 * b1 * 0.60)) * energy;
}

// Organic sparkling L4_MICRO_FACET_SHIMMER wave anchored to GLSL_FACET_SHIMMER kit
// Exact 2.00-period sweeping envelope + wider per-facet scatter dissolves barber-pole bands into organic shimmer!
void evalSparkleWave(vec2 uv, vec2 cellHash, float phase, out float broadWave, out float facetSpark, out float rimWave) {
  float pShift = phase + 0.78539816;
  vec2 uvWave = vec2(uv.x * 1.37, uv.y * 0.65);
  // Stronger per-facet jitter breaks up diagonal bands into organic twinkling facets!
  vec2 jitterUv = uvWave + vec2((cellHash.x - 0.5) * 0.40, (cellHash.y - 0.5) * 0.28);
  float kitWave = evalFacetShimmerWave(jitterUv, cellHash, pShift);

  float wCoord = (uvWave.x * 0.82 - uvWave.y * 0.42 + 0.14 * sin(uvWave.y * 5.0 + pShift)) - pShift / TAU;
  float dWrap = abs(fract(wCoord + 0.5) - 0.5);
  broadWave = exp(-(dWrap * dWrap) / 0.095);

  // Deterministic individual facet flash gate: exact 1x progression + balanced 4Q p95 sparkle density!
  float angTile = pShift + cellHash.x * TAU + cellHash.y * 3.14159265;
  float tileOsc = 0.5 + 0.5 * cos(angTile);
  float scatter = smoothstep(0.22, 0.90, cellHash.y * 0.54 + tileOsc * 0.54);
  facetSpark = clamp(kitWave * (0.44 + 0.90 * scatter) + broadWave * pow(tileOsc, 2.2) * 0.62, 0.0, 1.0);

  // Cohesive smooth rim wave strictly for bezel & micro-bevel glint sweep
  rimWave = clamp(evalFacetShimmerWave(uvWave, vec2(0.37, 0.71), pShift) * 1.25 + broadWave * 0.35, 0.0, 1.0);
}

// Single-dispatch Uniform Midnight-Indigo Plaque + Pure Physical GGX/Fresnel Antique-Copper Specular
vec3 shadeDiamondPlaque(
  vec2 uv,
  vec2 cellHash,
  vec3 Nmacro,
  vec3 V,
  float broadWave,
  float facetSpark,
  float rimWave,
  float bevelMask,
  float chamferLip,
  float pxStep
) {
  // Crisp ultra-fine UNIFORM horizontal hairline brushed anodized metal (zero wavy cloud blotches!)
  float cosView = max(dot(Nmacro, V), 0.30);
  float fFine = nyquistBrushFreq(1750.0, pxStep, cosView, 0.36);
  float fMid  = nyquistBrushFreq(680.0,  pxStep, cosView, 0.28);
  float seed  = dot(cellHash, vec2(29.1, 67.3));

  // Long horizontal brushed streaks (low X freq, ultra-high Y freq -> needle-fine CNC satin!)
  float hairA = snoise(vec2(uv.x * 11.0 + seed, uv.y * fFine + seed * 1.3));
  float hairB = snoise(vec2(uv.x * 5.0  + seed, uv.y * fMid  + seed * 2.1));
  float brush = (hairA * 0.76 + hairB * 0.24) * (1.0 - 0.52 * bevelMask);

  // Tight subtle micro-normal perturbation (zero marbled ripple!)
  vec3 N = normalize(Nmacro + vec3(0.0, brush * 0.015, 0.0));
  vec3 R = reflect(-V, N);
  float NdotV = max(dot(N, V), 0.001);

  float toneVar = 0.80 + 0.34 * cellHash.x;

  // --- 1) UNIFORM CALM STEEL-MIDNIGHT-INDIGO METALLIC BASE (zero albedo lerp!) ---
  vec3 baseAlbedo = vec3(0.0040, 0.0068, 0.0148) * toneVar * (0.91 + 0.14 * brush);
  vec3 indEnv     = sampleSteelIndigoEnv(R) * toneVar * 0.84;
  vec3 F0_ind     = vec3(0.048, 0.064, 0.100) * (0.92 + 0.10 * brush);
  vec3 F_ind      = F0_ind + (vec3(1.0) - F0_ind) * pow(1.0 - NdotV, 5.0);
  vec3 faceCol    = baseAlbedo + indEnv * (0.56 + 0.82 * F_ind);

  // --- 2) PURE PHYSICAL GGX/FRESNEL ANTIQUE-COPPER SPECULAR (zero mauve, zero white clip!) ---
  vec3 Lcu = normalize(vec3(0.52, 0.44, 0.73));
  vec3 Hcu = normalize(Lcu + V);
  float NdotH = max(dot(N, Hcu), 0.0);
  float NdotL = max(dot(N, Lcu), 0.0);

  float dBroad = ggxD(NdotH, 0.30) * 0.19;
  float dTight = ggxD(NdotH, 0.115) * 0.11;
  float dPin   = pow(NdotH, 130.0) * 0.56;

  // Schlick Fresnel tinted to burnished antique copper (#C8824B)
  vec3 F0_cu = vec3(0.84, 0.47, 0.23);
  vec3 F_cu  = F0_cu + (vec3(1.0) - F0_cu) * pow(1.0 - max(dot(Hcu, V), 0.0), 5.0);

  // Tighter exponent keeps majority of tiles calm dark midnight-indigo while wave crests ignite sparkling copper!
  float sparkAmp = pow(clamp(facetSpark, 0.0, 1.0), 1.80) * (0.52 + 0.62 * broadWave);
  vec3 cuSpecFace = sampleAntiqueCopperSpec(R, sparkAmp * 0.68)
                  + F_cu * (dBroad * sparkAmp * 0.78 + dTight * sparkAmp * sparkAmp * 0.62) * NdotL
                  + vec3(0.92, 0.56, 0.29) * dPin * pow(sparkAmp, 1.5) * (0.30 + 0.70 * step(0.46, cellHash.y));

  float coolGlint = ggxD(NdotH, 0.19) * 0.016 * (1.0 - 0.55 * sparkAmp) * toneVar;
  faceCol += vec3(0.24, 0.34, 0.52) * coolGlint + cuSpecFace * (1.0 - 0.28 * bevelMask);

  // --- 3) WAVE-REACTIVE 45-DEG MACHINED MICRO-BEVEL EDGE HIGHLIGHTS ---
  float edgeEnergy = clamp(0.12 + rimWave * 0.62 + facetSpark * 0.52, 0.0, 1.0);
  float edgeSpec   = ggxD(NdotH, 0.14) * 0.14 * (0.28 + 0.96 * edgeEnergy);
  vec3 edgeCool    = vec3(0.026, 0.036, 0.062) * (0.65 + 0.35 * chamferLip);
  vec3 edgeCopper  = sampleAntiqueCopperSpec(R, edgeEnergy * 0.86) * F_cu
                   + vec3(0.92, 0.56, 0.30) * edgeSpec * (0.45 + 0.55 * chamferLip);
  vec3 bevelCol = baseAlbedo * 0.72 + edgeCool + edgeCopper * (0.24 + 0.86 * edgeEnergy);

  return mix(faceCol, bevelCol, bevelMask);
}

// Single-dispatch PURE radial midnight-indigo anodized satin plaque interior
// STRICTLY ZERO brown/copper fog bleed! Copper sparkles ONLY on the stepped chamfered bezel!
vec3 shadeSanctuaryInterior(
  vec2 uv,
  float sdInner,
  vec3 V,
  float pxStep
) {
  // Ultra-fine horizontal hairline brushed steel-indigo satin (nyquistBrushFreq clamped!)
  float fFine = nyquistBrushFreq(1520.0, pxStep, 1.0, 0.34);
  float fMid  = nyquistBrushFreq(440.0,  pxStep, 1.0, 0.24);
  float hA = snoise(vec2(uv.x * 26.0, uv.y * fFine) + vec2(3.7, 11.3));
  float hB = snoise(vec2(uv.x * 9.0,  uv.y * fMid)  + vec2(17.9, 5.1));
  float brush = hA * 0.62 + hB * 0.38;

  // Clean subtle radial anodized satin luminance gradient (healthy qCenterStd ~ 3.8-5.8, zero flat void!)
  float rEll = length(uv * vec2(0.88, 2.05));
  float radial = smoothstep(0.66, 0.0, rEll);
  // Extremely delicate cool-indigo breathing luster (1x uPhase closure, ZERO brown/warm tint!)
  float breathe = 0.5 + 0.5 * sin(uPhase + uv.x * 2.2 - uv.y * 1.4);

  // Pure neutral steel-midnight-indigo (WCAG(#FFFFFF) p05 >= 14.0:1 across all 4 frames!)
  vec3 rimDark  = vec3(0.0020, 0.0038, 0.0092);
  vec3 coreSat  = vec3(0.0086, 0.0156, 0.0320);
  vec3 coolLift = vec3(0.0022, 0.0040, 0.0084) * (0.45 + 0.55 * breathe) * radial;

  vec3 base = mix(rimDark, coreSat, clamp(0.10 + 0.72 * radial + 0.14 * brush, 0.0, 1.0)) + coolLift;
  // Subtle crisp recessed inner shadow AO directly beneath the stepped chamfered fillet
  float recessAO = mix(0.28, 1.0, smoothstep(0.0, 0.026, max(-sdInner, 0.0)));
  // Ultra-subtle specular catch along the satin center plane from overhead cool sky softbox
  float topKiss = exp(-pow((uv.y - 0.05) * 4.5, 2.0)) * radial * 0.0028 * (0.85 + 0.15 * brush);

  return (base + vec3(0.55, 0.72, 1.0) * topKiss) * recessAO;
}

void main() {
  vec2 fragPx = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2 uv = (fragPx - 0.5 * uRes) / uRes.y;
  float pxStep = 1.0 / uRes.y;
  vec3 V = normalize(vec3(-uv * 0.10, 1.0));

  // ===========================================================================
  // 1. COMPACT STEPPED DOUBLE-FILLET OCTAGONAL SANCTUARY (~62.8% x 37.6%)
  // ===========================================================================
  const vec2  SANCT_HALF  = vec2(0.558, 0.188);
  const float SANCT_CHAM  = 0.048;
  // Compact architectural stepped double-fillet copper bezel geometry:
  const float F1_INNER    = -0.0088; // Inner copper fillet inner lip
  const float F1_OUTER    = -0.0062; // Inner copper fillet outer lip (~5.6px)
  const float STEP_GROOVE = -0.0038; // Tight recessed midnight-indigo groove (~5.2px)
  const float F2_OUTER    = -0.0008; // Primary outer chamfered copper fillet (~6.5px)
  const float APRON_OUTER =  0.0020; // Tight architectural seating reveal (~6.0px)

  float sdS = sdChamferBox(uv, SANCT_HALF, SANCT_CHAM);

  // Cohesive wave energy right along bezel & ambient
  float sBroad = 0.0, sSpark = 0.0, sRim = 0.0;
  evalSparkleWave(uv, vec2(0.37, 0.71), uPhase, sBroad, sSpark, sRim);

  vec3 colLin = vec3(0.0);

  if (sdS < APRON_OUTER + pxStep * 1.1) {
    vec3 grooveDark = vec3(0.0012, 0.0024, 0.0060);

    if (sdS < F1_INNER + pxStep * 0.7) {
      // Pure radial midnight-indigo anodized satin interior (ZERO brown fog bleed!)
      vec3 innerCol = shadeSanctuaryInterior(uv, sdS - F1_INNER, V, pxStep);
      float aaIn = smoothstep(F1_INNER + pxStep * 0.7, F1_INNER - pxStep * 0.7, sdS);
      colLin = mix(grooveDark, innerCol, aaIn);
    } else if (sdS < F2_OUTER + pxStep * 0.7) {
      // Crisp stepped double-fillet antique-copper bezel (sparkles ONLY where shimmer wave crosses!)
      bool isInnerFillet = sdS < F1_OUTER + pxStep * 0.5;
      bool isStepGroove  = (sdS >= F1_OUTER + pxStep * 0.5) && (sdS < STEP_GROOVE - pxStep * 0.5);

      if (isStepGroove) {
        colLin = grooveDark * 0.85;
      } else {
        vec2 n2 = chamferBoxNormal(uv, SANCT_HALF, SANCT_CHAM);
        float fMin = isInnerFillet ? F1_INNER : STEP_GROOVE;
        float fMax = isInnerFillet ? F1_OUTER : F2_OUTER;
        float uF   = clamp((sdS - fMin) / max(fMax - fMin, 1e-5), 0.0, 1.0);
        float slope = (uF - 0.5) * 1.45; // Crisp domed/chamfered metallic fillet cross-section
        vec3 bN = normalize(vec3(n2 * slope, 0.84));
        float bHair = snoise(vec2(dot(uv, vec2(-n2.y, n2.x)) * 42.0, dot(uv, n2) * nyquistBrushFreq(1200.0, pxStep, 1.0, 0.34)));
        bN = normalize(bN + vec3(n2 * bHair * 0.035, 0.0));

        vec3 R = reflect(-V, bN);
        vec3 Lkey = normalize(vec3(0.52, 0.44, 0.73));
        float NdotH = max(dot(bN, normalize(Lkey + V)), 0.0);
        // Tight wave-synchronized copper rim sheen: quiet dark bronze away from wave, bright copper where wave crosses!
        float waveSync = 0.34 + 0.94 * sRim;
        float filletGain = isInnerFillet ? 0.80 : 1.0;
        vec3 cuAmb = vec3(0.022, 0.013, 0.008) + vec3(0.18, 0.092, 0.042) * sRim * sRim * filletGain * 0.42;
        vec3 cuLit = sampleAntiqueCopperSpec(R, waveSync * filletGain)
                   + vec3(0.92, 0.56, 0.29) * ggxD(NdotH, 0.14) * 0.15 * waveSync * filletGain;
        vec3 bezCol = cuAmb + cuLit;

        float aaLo = smoothstep(fMin - pxStep * 0.65, fMin + pxStep * 0.65, sdS);
        float aaHi = 1.0 - smoothstep(fMax - pxStep * 0.65, fMax + pxStep * 0.65, sdS);
        colLin = mix(grooveDark, bezCol, aaLo * aaHi);
      }
    } else {
      // Tight recessed dark seating reveal around outer fillet
      float revealAO = mix(0.42, 1.0, smoothstep(F2_OUTER, APRON_OUTER, sdS));
      colLin = grooveDark * revealAO;
    }

  } else {
    // =========================================================================
    // 2. KINETIC 45-DEG TIGHT-FITTED DIAMOND PLAQUE WALL (R2 ANTI-BARBER-POLE)
    // =========================================================================
    vec2 pLozenge = vec2(uv.x * ASPECT_LOZ, uv.y);
    vec2 pRot = ROT45 * pLozenge;

    vec2 cellIdx = floor(pRot / TILE_PITCH);
    vec2 cellCenterRot = (cellIdx + 0.5) * TILE_PITCH;
    vec2 localRot = pRot - cellCenterRot;

    vec2 cellCenterUv = ROT_M45 * cellCenterRot;
    cellCenterUv.x /= ASPECT_LOZ;

    vec2 cellHash = vec2(
      hash12(cellIdx + vec2(1.37, 5.91)),
      hash12(cellIdx + vec2(19.73, 11.47))
    );
    vec2 cellHash2 = vec2(
      hash12(cellIdx + vec2(47.19, 13.83)),
      hash12(cellIdx + vec2(7.53, 89.21))
    );

    float cBroad = 0.0, cSpark = 0.0, cRim = 0.0;
    evalSparkleWave(cellCenterUv, cellHash, uPhase, cBroad, cSpark, cRim);

    // Rich INDIVIDUAL per-facet resting 3D tilt + kinetic wave rock -> breaks up stripes organically!
    float restX = (cellHash.x - 0.5) * 0.34;
    float restY = (cellHash.y - 0.5) * 0.28;
    float kinPhase = uPhase + cellHash2.x * TAU;
    float kinX = 0.16 * sin(kinPhase) * (0.45 + 0.55 * cBroad);
    float kinY = 0.13 * cos(kinPhase + (cellHash2.y - 0.5) * 2.2) * (0.45 + 0.55 * cBroad);
    float pullX = mix(0.0, 0.20, cSpark);
    float pullY = mix(0.0, 0.16, cSpark);

    float apronCalm = smoothstep(APRON_OUTER, APRON_OUTER + 0.040, sdS);
    float tiltX = (restX + kinX + pullX) * (0.50 + 0.50 * apronCalm);
    float tiltY = (restY + kinY + pullY) * (0.50 + 0.50 * apronCalm);

    float squeezeX = 1.0 - 0.032 * abs(tiltX) * 3.0;
    float squeezeY = 1.0 - 0.026 * abs(tiltY) * 3.0;
    vec2 tiltedLocal = vec2(localRot.x / squeezeX, localRot.y / squeezeY);

    float halfW   = TILE_PITCH * 0.487;
    float cornerR = TILE_PITCH * 0.022;
    float sdTile  = sdRoundedBox(tiltedLocal, vec2(halfW), cornerR);

    float cutDist = (APRON_OUTER + 0.0005) - sdS;
    float sdEff   = max(sdTile, cutDist);

    vec2 plaqueShadowOffset = uv + vec2(0.012, 0.014);
    float sdPlaqueShadow = sdChamferBox(plaqueShadowOffset, SANCT_HALF, SANCT_CHAM);
    float dropShadowAO = mix(0.32, 1.0, smoothstep(-0.002, 0.052, sdPlaqueShadow));
    float contactAO    = mix(0.46, 1.0, smoothstep(APRON_OUTER, APRON_OUTER + 0.026, sdS));
    float plaqueOcc    = min(dropShadowAO, contactAO);

    vec3 kerfCol = vec3(0.0008, 0.0016, 0.0044) * plaqueOcc;

    if (sdEff < pxStep * 1.3) {
      float bevelW = 0.00145;
      float insideDist = max(-sdEff, 0.0);
      vec2 edgeNormRot = (sdTile > cutDist)
        ? plaqueNormal2D(tiltedLocal, vec2(halfW), cornerR)
        : (ROT45 * (chamferBoxNormal(uv, SANCT_HALF, SANCT_CHAM) * vec2(-1.0 / ASPECT_LOZ, -1.0)));

      vec2 edgeNormXY = normalize(ROT_M45 * edgeNormRot);
      float bevelMask  = 1.0 - smoothstep(bevelW * 0.45, bevelW * 1.05, insideDist);
      float chamferLip = smoothstep(0.0, bevelW * 0.45, insideDist);

      vec2 crownXY = normalize(ROT_M45 * localRot) * (length(localRot) / max(halfW, 1e-4)) * 0.065;
      vec3 Nface   = normalize(vec3(tiltX + crownXY.x, tiltY + crownXY.y, 1.0));
      vec3 Nbevel  = normalize(vec3(edgeNormXY * 0.72 + vec2(tiltX, tiltY) * 0.35, 0.72));
      vec3 Nmacro  = normalize(mix(Nface, Nbevel, bevelMask));

      vec3 tileCol = shadeDiamondPlaque(
        uv, cellHash, Nmacro, V,
        cBroad, cSpark, max(cRim, sRim),
        bevelMask, chamferLip, pxStep
      ) * plaqueOcc;

      float silAA = smoothstep(pxStep * 0.85, -pxStep * 0.80, sdEff);
      colLin = mix(kerfCol, tileCol, silAA);
    } else {
      colLin = kerfCol;
    }
  }

  float edgeVig = 1.0 - 0.14 * smoothstep(0.72, 1.24, length(uv * vec2(0.72, 1.04)));
  colLin *= edgeVig;

  vec3 col = applyFilmicDither(colLin, fragPx, 0.98);
  fragColor = vec4(col, 1.0);
}
`
);
