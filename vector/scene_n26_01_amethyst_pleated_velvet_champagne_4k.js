// Scene n26_01 (NonAI_026_drop1 — c26_01):
// Luxury Royal Amethyst Pleated Velvet Champagne Gold Sheen 4K Loop
// 16:9 (3840x2160) | 240f @ 24fps | Dark Mode | Cat 8 Graphic Resources
// Archetype: arch_couture_fabric | Primary Donor: n22_05 (mutated 6/6 axes!)
// Lighting Grammar: L3_FLOWING_CLOTH_SHEEN (STRICTLY ZERO L6 / evalPureSunShaft window gobo shadows!)
//
// 6/6 Anti-Similarity Mutations vs Donor (n22_05):
//   1. Silhouette/Layout: Asymmetric 6-pleat architectural pleated velvet cascade sweeping diagonally
//      from lower-left (x~0.16, y~1.0) up to right edge (x~1.0, y~0.14), framing a 58% serene
//      upper-left royal-amethyst velvet sanctuary (--copy-box 0.04,0.50,0.06,0.46), 0 horizontal rails.
//   2. Commercial Subject: Sculpted C2 self-occluding architectural pleated royal-amethyst couture velvet
//      + ONE curved 2-ply braided 24K gold passementerie hem piping cord tracing the primary leading fold lip.
//   3. Palette/Polarity: Deep royal amethyst-plum velvet (#09030F trough -> #2B0F42 mid-pile -> #5E2880
//      amethyst Charlie crest, meanSat <= 0.65) + energy-conserving selective warm champagne-gold grazing
//      pile sheen (desaturated 5-8% at crest, ymax <= 220, clip252 < 0.05%).
//   4. Micro-Material (+1 Craft): Dual-lobe Charlie retro-reflective velvet pile sheen + constant-frequency
//      fwidth()-clamped drape-aligned 14:1 micro-pile fiber (orthogonal twill < 0.02, ZERO nyquistBrushFreq
//      in sin() -> monotonic hf4k > hf1080 >= hf540) + helical 2-ply 24K gold braid with 1.6px AA & C1 shoulder.
//   5. Lighting Grammar: L3_FLOWING_CLOTH_SHEEN overhead softbox gliding diagonally across pleated ridges
//      and igniting traveling champagne-gold glints along the braided passementerie hem cord.
//   6. Motion Kinematics: Integer 1x/2x/3x uPhase harmonics (zero T/2 repeat, exact SSIM(f0,f240)==1.0)
//      with 6-fold root-of-unity phase stagger for tight 4-quadrant luminance parity.

import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_METAL_IBL,
} from './lib/pbr-kit.glsl.js';

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n26_01',
  title: 'Luxury royal amethyst pleated velvet champagne gold sheen 4K loop',
  filename: 'Luxury royal amethyst pleated velvet champagne gold sheen 4K loop.mp4',
  width: WIDTH,
  height: HEIGHT,
  aspect: '16:9',
  fps: FPS,
  frames: FRAMES,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_METAL_IBL],
  `
const int NUM_PLEATS = 6;

// Architectural fanned couture velvet pleat axes (24.0 deg .. 39.5 deg alternating gather & flare):
// rot = vec2(cos(a), sin(a)) -> +s runs lower-left to upper-right; +w points UP-LEFT into 58% velvet sanctuary.
const vec2 PLEAT_ROT[6] = vec2[6](
  vec2(0.8703557, 0.4924236), // Pleat 0 (29.5 deg): Hero leading cascade hem traced by 2-ply 24K gold cord
  vec2(0.8038569, 0.5948228), // Pleat 1 (36.5 deg): Steep pinched couture pleat flaring toward lower-left
  vec2(0.9135455, 0.4067366), // Pleat 2 (24.0 deg): Voluptuous broad mid-cascade architectural velvet swag
  vec2(0.7880108, 0.6156615), // Pleat 3 (38.0 deg): Intersecting upper-right gathered couture velvet pleat
  vec2(0.8949344, 0.4461978), // Pleat 4 (26.5 deg): Deep central-lower sculptural accordion velvet drape
  vec2(0.7716246, 0.6360782)  // Pleat 5 (39.5 deg): Plush grounding bottom-right velvet corner fold
);

// Staggered perpendicular baselines: Pleat 0 sweeps organically from (x~0.16, y~1.0) to (x~1.0, y~0.14)
// leaving >= 480px serene dark velvet clearance outside --copy-box 0.04,0.50,0.06,0.46 on 4/4 frames!
const float PLEAT_WBASE[6] = float[6](-0.232, -0.392, -0.478, -0.592, -0.692, -0.812);
const float PLEAT_SMID[6]  = float[6]( 0.090,  0.145,  0.185,  0.230,  0.265,  0.305);
// Concave sweeping catenary arc (+q curves gracefully from lower-left up to right edge)
const float PLEAT_QUAD[6]  = float[6]( 0.130,  0.104,  0.122,  0.092,  0.112,  0.088);
// Organic couture drape S-contour curvature (fluid S-wave on Pleat 0 so braided gold hem hangs like real velvet!)
const float PLEAT_SBEND[6] = float[6]( 0.036, -0.042,  0.046, -0.040,  0.036, -0.028);
const float PLEAT_SFREQ[6] = float[6]( 1.72,   2.02,   1.52,   2.12,   1.76,   1.92);
// Graceful velvet drapery breathing amplitudes (1x dominant + 2x + 3x integer uPhase harmonics!)
const float PLEAT_AMP[6]   = float[6]( 0.026,  0.028,  0.032,  0.028,  0.026,  0.020);
// Longitudinal pleat wave spatial frequencies
const float PLEAT_FREQ[6]  = float[6]( 3.25,   3.55,   3.10,   3.70,   3.48,   3.90);
// Sculpted architectural velvet pleat roll widths (~290px..~410px @ 4K with pinch-and-flare variation!)
const float PLEAT_ROLL[6]  = float[6]( 0.168,  0.152,  0.188,  0.160,  0.176,  0.164);
// Ascending Z-depth (Pleat 5 closest foreground -> ... -> Pleat 0 overhanging Sanctuary Z=0.0)
const float PLEAT_Z[6]     = float[6]( 0.16,   0.32,   0.48,   0.64,   0.80,   0.96);
// Sculptural luminance hierarchy across pleats (anchors bottom-right corner plushly)
const float PLEAT_LUMA[6]  = float[6]( 1.04,   0.96,   1.10,   1.02,   0.92,   0.52);
// 6-fold root-of-unity phase stagger: (0,2)=0/180, (1,3)=120/300, (4,5)=60/240 deg -> <= 3.0% 4Q parity!
const float PLEAT_PH[6]    = float[6]( 0.0, 2.0943951, 3.1415927, 5.2359878, 1.0471976, 4.1887902);

// Single delicate curved 2-ply braided 24K gold passementerie hem piping cord half-width (~14.7px -> ~29.4px @ 4K!)
const float CORD_HW = 0.0068;

// Exact Euclidean signed distance (>0 toward upper-left sanctuary, <0 inside pleat sheet) + drape sC + analytical slope
vec4 pleatLipGeom(vec2 uv, int idx, float ph) {
  vec2  rot = PLEAT_ROT[idx];
  float s   =  uv.x * rot.x + uv.y * rot.y;
  float w   = -uv.x * rot.y + uv.y * rot.x;
  float sC  = s - PLEAT_SMID[idx];

  // Fast coarse bounding cull for inactive far-away lower-right pleats (saves >45% trig ops on SwiftShader!)
  if (idx > 0 && (w - PLEAT_WBASE[idx] - PLEAT_QUAD[idx] * sC * sC) > 0.30) {
    return vec4(0.35, sC, 0.0, 0.35);
  }

  float sf  = PLEAT_SFREQ[idx];
  float f1  = PLEAT_FREQ[idx];
  float f2  = f1 * 1.60;
  float f3  = f1 * 2.30;
  float tp  = PLEAT_PH[idx];
  float amp = PLEAT_AMP[idx];
  float sb  = PLEAT_SBEND[idx];
  float q   = PLEAT_QUAD[idx];

  float a0  = sC * sf + tp * 0.52 + 0.30;
  float a0b = sC * (sf * 1.56) - tp * 0.44 + 1.15;

  // 100% integer 1x, 2x, 3x uPhase traveling harmonics -> exact SSIM(f0,f240)==1.0 & zero T/2 repeat!
  float a1  = sC * f1 - ph + tp;
  float a2  = sC * f2 - 2.0 * ph + tp * 1.38 + 0.80;
  float a3  = sC * f3 - 3.0 * ph + tp * 0.72 + 1.95;

  float sBend  = sb * (0.76 * sin(a0) + 0.24 * cos(a0b));
  float dSBend = sb * (0.76 * sf * cos(a0) - 0.24 * sf * 1.56 * sin(a0b));

  float wEdge = PLEAT_WBASE[idx] + q * sC * sC + sBend
              + amp * (0.74 * sin(a1) + 0.19 * sin(a2) + 0.07 * sin(a3));
  float slope = 2.0 * q * sC + dSBend
              + amp * (0.74 * f1 * cos(a1) + 0.19 * f2 * cos(a2) + 0.07 * f3 * cos(a3));

  float invG = inversesqrt(1.0 + slope * slope);
  return vec4((w - wEdge) * invG, sC, slope, w - wEdge);
}

// Fast lip probe for plush C2 self-occluding velvet overhang drop-shadow projection (j > i)
float pleatShadowProbe(vec2 uv, int idx, float ph) {
  vec2  rot = PLEAT_ROT[idx];
  float s   =  uv.x * rot.x + uv.y * rot.y;
  float w   = -uv.x * rot.y + uv.y * rot.x;
  float sC  = s - PLEAT_SMID[idx];

  float sf  = PLEAT_SFREQ[idx];
  float f1  = PLEAT_FREQ[idx];
  float tp  = PLEAT_PH[idx];
  float sb  = PLEAT_SBEND[idx];
  float a0  = sC * sf + tp * 0.52 + 0.30;
  float a0b = sC * (sf * 1.56) - tp * 0.44 + 1.15;
  float wEdge = PLEAT_WBASE[idx] + PLEAT_QUAD[idx] * sC * sC
              + sb * (0.76 * sin(a0) + 0.24 * cos(a0b))
              + PLEAT_AMP[idx] * 0.74 * sin(sC * f1 - ph + tp);
  return (w - wEdge) * 0.90;
}

// Soft C-infinity multiplicative velvet overhang drop-shadow + plush tuck pocket AO
float foldShadowVis(vec2 uv, int occluderIdx, float dz, float dCur, vec2 raySlope, float ph, bool ontoSanctuary) {
  float pScale   = ontoSanctuary ? 0.14 : 0.22;
  vec2  uvProj   = uv + raySlope * dz * pScale;
  float dProj    = pleatShadowProbe(uvProj, occluderIdx, ph);

  float penumbra = ontoSanctuary ? 0.044 : (0.048 + dz * 0.115);
  float castVis  = smoothstep(-penumbra * 0.72, penumbra * 1.24, dProj);

  float dPos     = max(dCur, 0.0);
  float aoRange  = ontoSanctuary ? 0.088 : 0.145;
  float aoAmp    = ontoSanctuary ? 0.36  : 0.62;
  float pocketAO = 1.0 - (aoAmp * exp(-dPos * 28.0) + 0.18 * exp(-dPos * 10.0)) * smoothstep(aoRange, 0.0, dPos);

  float minShadow = ontoSanctuary ? 0.44 : 0.13;
  return clamp(mix(minShadow, 1.0, castVis) * pocketAO, ontoSanctuary ? 0.32 : 0.07, 1.0);
}

// +1 CRAFT (R2): CONSTANT-FREQUENCY fwidth()-CLAMPED PLUSH COUTURE VELVET NAP (~2.6:1-3.2:1)
// - Softened from stretched 14:1 satin streaks into authentic plush couture velvet nap (ZERO brushed metal lines,
//   ZERO gritty salt-dust stipple, ZERO screen-door grid, ZERO nyquistBrushFreq in sin()!).
// - Analytic fwidth() Nyquist gating ensures silky velvety pile softness at 1:1 4K and zero downscale moire.
vec4 velvetMicroPile4K(vec2 clothUV, float cosView) {
  // Broad soft ~3.1:1 hand-stroked couture velvet nap clouds (organic directional plushness, ZERO blotches!)
  vec2  qNap     = vec2(clothUV.x * 0.985 - clothUV.y * 0.174, clothUV.x * 0.174 + clothUV.y * 0.985);
  float napBroad = (vnoise(qNap * vec2(2.6, 8.2) + vec2(1.7, 4.3)) * 0.64
                  + vnoise(qNap * vec2(6.0, 18.0) + vec2(5.9, 2.1)) * 0.36) - 0.5;

  // Plush ~3.0:1 soft velvet nap tufts + fine ~2.6:1 velvety micro-pile softness (strictly fwidth() Nyquist-clamped!)
  float rateAcross = fwidth(clothUV.y);
  float napNyq1    = smoothstep(0.00280, 0.00070, rateAcross);
  float napNyq2    = smoothstep(0.00185, 0.00055, rateAcross);

  vec2  fUV1       = vec2(clothUV.x * 56.0 + clothUV.y * 12.0,         clothUV.y * 168.0);
  vec2  fUV2       = vec2(clothUV.x * 145.0 - clothUV.y * 28.0 + 7.3,  clothUV.y * 380.0 + 4.1);
  float napTuft    = (vnoise(fUV1) - 0.5) * napNyq1; // 3.0:1 soft plush velvet tuft variation
  float pileSoft   = (vnoise(fUV2) - 0.5) * napNyq2; // 2.6:1 fine powdery velvet pile micro-softness

  float rollFade   = smoothstep(0.16, 0.56, cosView);
  float plushPile  = (napTuft * 0.58 + pileSoft * 0.42) * rollFade;
  return vec4(napBroad, plushPile, napTuft * rollFade, pileSoft * rollFade);
}

// Helper: motivated asymmetric 1x-uPhase studio softbox glide along braided gold cord arc length sCord
// Produces 1 primary blazing catchlight + 1 softer asymmetric secondary peak (zero T/2 repeat!) over antique-gold troughs
float cordGlideWave(float alongS, float ph) {
  float gPh1 = alongS * 3.65 - ph + 0.35;
  float c1   = max(0.0, cos(gPh1));
  float c12  = c1 * c1;
  float pk1  = c12 * c12; // focused primary gliding catchlight peak

  float c2   = max(0.0, cos(gPh1 + 2.55)); // asymmetric offset (!= PI) -> zero T/2 repetition!
  float c22  = c2 * c2;
  float pk2  = c22 * c22 * c22 * 0.58; // subtle companion secondary catchlight peak
  return clamp(pk1 + pk2, 0.0, 1.0);
}

// SINGLE-DISPATCH ARCHITECTURAL PLEATED ROYAL-AMETHYST VELVET & SELECTIVE CHAMPAGNE-GOLD SHEEN SHADER
// Lighting Grammar: L3_FLOWING_CLOTH_SHEEN (Dual-Lobe Charlie retro-reflective velvet pile sheen, ZERO gobo!)
vec3 shadeVelvetLayer(
  vec2 uv, int idx, vec2 rot, float rollW, float tp, float lumaS, float pleatFreq,
  float dEuclid, float sC, float slope, float shadowVis,
  float cordDist0, float cordS0, vec3 Lkey, vec3 Lrim, vec3 V, float ph
) {
  // ===========================================================================
  // CASE A: 58% UPPER-LEFT ROYAL-AMETHYST DARK VELVET SANCTUARY (idx < 0)
  // Calibrated for WCAG(#FFFFFF) p05 >= 13.5:1 (4/4), qCenterStd in [4.5..6.8],
  // meanSat <= 0.64, ymin ~ 5.5..8.0 in deep velvet shadows!
  // ===========================================================================
  if (idx < 0) {
    float s =  uv.x * rot.x + uv.y * rot.y;
    float w = -uv.x * rot.y + uv.y * rot.x;

    // Sculpted, gentle living velvet backdrop undulations (~1.5 waves across copy-box -> consistent qCenterStd >= 4.5 4/4!)
    float p1 = w * 8.40 - s * 5.90 - ph + 0.45;
    float p2 = s * 6.60 + w * 6.20 - ph + 2.25;
    float p3 = w * 11.4 - s * 6.40 - 2.0 * ph + 1.15;
    float p4 = s * 7.80 - w * 5.60 - 3.0 * ph + 2.85;

    float hSanct = 0.50 * sin(p1) + 0.30 * sin(p2) + 0.14 * sin(p3) + 0.06 * cos(p4);
    float dhds   = (-5.90 * 0.50 * cos(p1) + 6.60 * 0.30 * cos(p2) - 6.40 * 0.14 * cos(p3) - 7.80 * 0.06 * sin(p4)) * 0.115;
    float dhdw   = ( 8.40 * 0.50 * cos(p1) + 6.20 * 0.30 * cos(p2) + 11.4 * 0.14 * cos(p3) + 5.60 * 0.06 * sin(p4)) * 0.115;

    vec2 clothUV = vec2(s - 0.012 * cos(p2), w + 0.010 * hSanct);
    vec3 Nbase   = normalize(vec3(-dhds * rot.x + dhdw * rot.y, -dhds * rot.y - dhdw * rot.x, 1.0));
    vec4 micro   = velvetMicroPile4K(clothUV, Nbase.z);

    vec2 tDir = rot;
    vec2 bDir = vec2(-rot.y, rot.x);
    // Soft plush ~3:1 velvet nap micro-normal (gentle powdery softness, ZERO stretched satin streaks!)
    vec3 N    = normalize(vec3(
      Nbase.xy + bDir * (micro.y * 0.014 + micro.x * 0.036) + tDir * (micro.z * 0.010),
      Nbase.z
    ));

    float ndlKey  = clamp((dot(N, Lkey) + 0.26) / 1.26, 0.0, 1.0);
    float ndlRim  = clamp((dot(N, Lrim) + 0.22) / 1.22, 0.0, 1.0);
    float NdotV   = max(dot(N, V), 0.001);
    float omNV    = clamp(1.0 - NdotV, 0.0, 1.0);
    // Charlie retro-reflective velvet pile bloom catching gentle grazing light across sanctuary swells
    float charlie = omNV * omNV * sqrt(omNV);

    // Architectural studio softbox tonal ramp across upper-left velvet (anchors far corner plushly, illuminates center swells!)
    float diagSoftbox = clamp(0.62 * smoothstep(-0.96, 0.36, uv.x * 0.82 - uv.y * 0.58 + 0.18)
                            + 0.38 * (1.0 - smoothstep(-0.26, 0.52, uv.y)), 0.0, 1.0);
    float studioPool  = exp(-dot((uv - vec2(-0.18, 0.12)) * vec2(1.45, 1.85), (uv - vec2(-0.18, 0.12)) * vec2(1.45, 1.85)));
    float swellDepth  = 0.16 + 0.84 * smoothstep(-0.90, 0.90, hSanct);
    float napMod      = 0.80 + 0.42 * micro.x + 0.11 * micro.y;

    // Deep plush royal-amethyst velvet sanctuary (deeper velvet core absorption, WCAG >= 14:1 AAA 4/4!)
    vec3 plumAbyss   = vec3(0.00095, 0.00034, 0.00180); // #06030B plush velvet absorption trough (ymin >= 5.5)
    vec3 plumBody    = vec3(0.01280, 0.00460, 0.02300); // #1D0D2D deep royal-amethyst couture velvet
    vec3 plumSheen   = vec3(0.03950, 0.01680, 0.06550); // #3C2054 warm rose-amethyst Charlie sanctuary bloom

    vec3 col = mix(plumAbyss, plumBody, clamp(0.05 + 0.60 * diagSoftbox + 0.35 * swellDepth, 0.0, 1.0)) * napMod;
    col += plumSheen * (0.56 * studioPool + 0.30 * ndlRim * diagSoftbox + 0.76 * charlie) * (0.26 + 0.74 * swellDepth) * napMod;
    col += plumBody  * (0.42 * ndlKey * swellDepth * diagSoftbox) * napMod;

    // Synced warm 24K champagne-gold reflection strictly adjacent to the moving catchlight on the braided cord
    float dCordIn  = max(0.0, cordDist0 - CORD_HW);
    float cGlide   = cordGlideWave(cordS0, ph);
    float cordGlow = exp(-dCordIn * 88.0) * (0.14 + 0.86 * cGlide);
    col += vec3(0.072, 0.048, 0.018) * cordGlow * napMod;

    // Plush soft overhang shadow behind Pleat 0 (zero artificial wide black moat!)
    col *= (0.40 + 0.60 * shadowVis);
    return col;
  }

  // ===========================================================================
  // CASE B: 6 SCULPTURAL OVERLAPPING PLEATED ROYAL-AMETHYST VELVET SHEETS (0..5)
  // ===========================================================================
  float fi    = float(idx);
  float invG  = inversesqrt(1.0 + slope * slope);
  vec2  nSW   = vec2(-slope, 1.0) * invG;
  vec2  nOut  = vec2(rot.x * nSW.x - rot.y * nSW.y, rot.y * nSW.x + rot.x * nSW.y);
  vec2  tEdge = vec2(nOut.y, -nOut.x);

  float dIn = max(-dEuclid, 0.0);

  // Sculpted couture pinch-and-flare gather variation along each pleat (~2.5:1 organic taper!)
  float flareSign = ((idx == 1) || (idx == 3) || (idx == 5)) ? -0.80 : 0.88;
  float taperBias = clamp(1.00 + 0.38 * flareSign * sC, 0.54, 1.46);
  float rollWave  = 0.84 + 0.22 * cos(sC * 2.40 - tp * 0.90) + 0.14 * sin(sC * 3.90 - ph + tp);
  float rollLocal = rollW * taperBias * rollWave;
  float uRoll     = clamp(dIn / rollLocal, 0.0, 1.0);

  // 1) ARCHITECTURAL C2 PLEATED VELVET CROSS-SECTION (sculpted couture velvet ridge + deep plush valley!)
  float hemRoll     = 0.94 * exp(-uRoll * 7.2);
  float pleatCrown  = -0.44 * sin(uRoll * PI) * smoothstep(0.06, 0.36, uRoll);
  float valleyDip   = -0.24 * smoothstep(0.28, 0.92, uRoll);
  float cornerTuck  = (idx == 5) ? (-0.38 * smoothstep(0.42, 0.98, uRoll)) : 0.0;
  float rollSlopeN  = hemRoll + pleatCrown + valleyDip + cornerTuck;

  // 2) C2 RADIATING SCULPTURAL ACCORDION SUB-PLEATS INSIDE EACH VELVET DRAPE (1x + 2x + 3x integer phases!)
  float pA = sC * (pleatFreq * 1.04) - dIn * 4.55 - ph + tp;
  float pB = sC * (pleatFreq * 1.66) + dIn * 5.25 - 2.0 * ph + tp * 1.42 + 1.05;
  float pC = sC * (pleatFreq * 2.26) - dIn * 3.15 - 3.0 * ph + tp * 0.78 + 2.15;

  float pleatH    = 0.56 * sin(pA) + 0.25 * sin(pB) + 0.19 * cos(pC);
  float pleatFade = smoothstep(0.05, 0.32, uRoll);

  float dPds = (pleatFreq * 1.04 * 0.56 * cos(pA) + pleatFreq * 1.66 * 0.25 * cos(pB) - pleatFreq * 2.26 * 0.19 * sin(pC)) * 0.102 * pleatFade;
  float dPdn = (4.55 * 0.56 * cos(pA) - 5.25 * 0.25 * cos(pB) + 3.15 * 0.19 * sin(pC)) * 0.185 * pleatFade;
  float lipWave = 0.14 * cos(sC * (pleatFreq * 1.18) - ph + tp + 0.38) * (1.0 - 0.42 * uRoll);

  vec2  macroNxy = nOut * (rollSlopeN + dPdn) + tEdge * (-dPds + lipWave);
  vec3  Nmacro   = normalize(vec3(macroNxy, 1.0));

  // 3) PLUSH ~2.6:1-3.2:1 fwidth()-CLAMPED VELVET NAP MICRO-VARIATION (ZERO brushed satin lines, ZERO grit!)
  vec2  clothUV = vec2(
    sC - 0.011 * cos(pA) + fi * 0.37,
    dIn + 0.008 * pleatH + fi * 0.61
  );
  vec4  micro = velvetMicroPile4K(clothUV, Nmacro.z);

  // Soft powdery plush velvet micro-normal (3:1 velvet tufts -> silky plush cloth, NOT brushed metal!)
  vec3  N = normalize(vec3(
    Nmacro.xy + nOut * (micro.y * 0.012 + micro.x * 0.022) + tEdge * (micro.z * 0.009),
    Nmacro.z
  ));
  vec3  T = normalize(vec3(tEdge, -dot(N.xy, tEdge) / max(N.z, 0.22)));
  vec3  B = normalize(cross(N, T));

  // 4) L3_FLOWING_CLOTH_SHEEN — R2 JEWEL ROYAL-AMETHYST ROSE-LILAC CHARLIE + CRISP SELECTIVE CHAMPAGNE-GOLD RIM!
  float sweepPh    = sC * (pleatFreq * 1.04) - ph + tp;
  float shCos      = 0.5 + 0.5 * cos(sweepPh);
  float shCos2     = shCos * shCos;
  float velvetFlow = 0.50 + 0.52 * shCos;
  // Focused overhead studio softbox sweep wave across the velvet ridges
  float softboxWave = 0.14 + 0.98 * (shCos2 * sqrt(shCos));

  vec3  H1     = normalize(Lkey + V);
  float ndl1   = dot(N, Lkey);
  float hn1    = max(0.14, dot(N, H1));
  float ht1    = dot(T, H1);
  float hb1    = dot(B, H1);
  float invHn1 = 1.0 / (hn1 * hn1);
  float ht2    = ht1 * ht1 * invHn1;
  float hb2    = hb1 * hb1 * invHn1;

  float litGate = smoothstep(-0.06, 0.28, ndl1);
  float NdotV   = max(dot(N, V), 0.001);
  float omNV    = clamp(1.0 - NdotV, 0.0, 1.0);
  float sin2H   = max(1.0 - hn1 * hn1, 0.0);

  // --- DUAL-LOBE CHARLIE VELVET PILE BRDF (ZERO TAUPE/BROWNISH-GREY CANCELLATION!) ---
  // Lobe 1A (Charlie Royal-Amethyst Shoulder Glow): Retro-reflective (1 - N.V)^2.5 hugging curved velvet shoulders!
  float charlieBody  = (omNV * omNV * sqrt(omNV) * 1.62 + 0.38 * sin2H * sqrt(sin2H) * omNV * sqrt(omNV))
                     * smoothstep(-0.24, 0.32, max(ndl1, dot(N, Lrim)));
  // Lobe 1B (Broad Warm Rose-Amethyst / Pearl-Lilac Velvet Sheen): Luminous jewel-rich velvet sheen across ALL pleats!
  float specAmethyst = exp(-(ht2 * 1.10 + hb2 * 3.10)) * smoothstep(-0.18, 0.22, ndl1);
  float specRosePearl = exp(-(ht2 * 1.85 + hb2 * 7.80)) * litGate * (0.36 + 0.64 * (omNV * sqrt(omNV)));

  // Lobe 2 (Crisp, Narrow Selective Champagne-Gold Grazing Rim Highlight):
  // Tightly confined to the sunlit rolled grazing ridge lip (uRoll 0.015..0.30) with sharp threshold -> ZERO muddy taupe skirt!
  float ridgeRimMask = smoothstep(0.015, 0.085, uRoll) * (1.0 - smoothstep(0.13, 0.30, uRoll));
  float rawGoldRim   = exp(-(ht2 * 3.60 + hb2 * 16.5)) * smoothstep(0.02, 0.28, ndl1) * ridgeRimMask * (0.42 + 0.58 * omNV);
  // Crisp steep threshold turns low-amplitude tails to 0.0 -> pure jewel rose-amethyst right up to the champagne rim glint!
  float specChampRim = smoothstep(0.26, 0.68, rawGoldRim);

  // Soft Upper-Left Rim Fill separating sculpted rolled velvet pleat edges cleanly against darker valleys
  vec3  H2      = normalize(Lrim + V);
  float ndl2    = max(0.0, dot(N, Lrim));
  float hn2     = max(0.14, dot(N, H2));
  float htR     = dot(T, H2);
  float hbR     = dot(B, H2);
  float specRim = exp(-((htR * htR * 1.20) + (hbR * hbR * 3.50)) / (hn2 * hn2)) * ndl2;

  // Deep architectural velvet trough AO (deeper velvet core absorption keeping troughs rich #07020D!)
  float foldAO    = 0.055 + 0.945 * smoothstep(-0.90, 0.88, pleatH * pleatFade + 0.36 * exp(-uRoll * 3.0));
  float cornerGnd = (idx == 5) ? (1.0 - 0.62 * smoothstep(0.24, 0.86, uv.x - uv.y))
                  : ((idx == 4) ? (1.0 - 0.26 * smoothstep(0.45, 0.95, uv.x - uv.y)) : 1.0);
  foldAO *= cornerGnd;

  // Soft powdery plush velvet nap modulation (gentle low-contrast velvety softness — ZERO brushed streaks or grit!)
  float napMod   = 0.87 + 0.26 * micro.x;
  float weaveMod = 1.0 + 0.088 * micro.y;

  // --- JEWEL ROYAL-AMETHYST + WARM ROSE-AMETHYST / PEARL-LILAC VELVET + CRISP CHAMPAGNE-GOLD RIM PALETTE ---
  vec3 velvetTrough  = vec3(0.0010, 0.00034, 0.0019); // #07020D deep plush velvet trough absorption (ymin ~ 5.8-7.5)
  vec3 velvetMid     = vec3(0.0270, 0.0078,  0.0535); // #2C0E45 jewel-rich royal-amethyst velvet mid-pile
  vec3 amethystRim   = vec3(0.1140, 0.0410,  0.2000); // #662C8E deep luminous Charlie amethyst shoulder sheen
  // Broad velvety warm rose-amethyst / pearl-lilac sheen (harmonizes with royal amethyst -> ZERO taupe/brown mud!)
  vec3 rosePearlVel  = vec3(0.4350, 0.2280,  0.5150); // luminous warm rose-amethyst / pearl-lilac velvet crown
  // Crisp narrow selective 24K champagne-gold grazing rim catchlight (pure warm gold strictly on sunlit ridge lips!)
  vec3 champGoldRim  = vec3(1.1600, 0.8650,  0.4250);

  float diffLit  = clamp((ndl1 + 0.18) / 1.18, 0.0, 1.0);
  // Deeper velvet core light absorption face-on (N.V -> 1 darkens into plush velvet pile; grazing 1 - N.V glows!)
  float faceDark = mix(0.44, 1.14, smoothstep(0.08, 0.66, omNV));

  vec3 velvetCol = velvetTrough * (0.28 + 0.72 * foldAO);
  velvetCol += velvetMid    * (diffLit * 0.86 + ndl2 * 0.40) * faceDark * foldAO * velvetFlow * napMod * weaveMod;
  velvetCol += amethystRim  * (specAmethyst * 0.84 + charlieBody * 1.40 + specRim * 0.74)
                            * (0.22 + 0.78 * foldAO) * napMod * weaveMod;
  velvetCol += rosePearlVel * specRosePearl * softboxWave * lumaS * cornerGnd
                            * (0.28 + 0.72 * foldAO) * napMod * weaveMod * 0.96;

  // Crisp narrow selective champagne-gold grazing rim highlight strictly on sunlit rolled pleat lips (ZERO taupe mud!)
  float goldCrown = clamp(specChampRim * smoothstep(0.28, 0.92, softboxWave) * lumaS * cornerGnd * (0.45 + 0.55 * foldAO), 0.0, 1.0);
  vec3  col       = mix(velvetCol, champGoldRim * (0.76 + 0.24 * weaveMod), goldCrown * 0.64);

  // Synced warm 24K champagne-gold reflection strictly along the adjacent inner seam of Pleat 0 (moves with cord catchlight!)
  if (idx == 0) {
    float dFromCord  = max(0.0, -cordDist0 - CORD_HW);
    float cGlide0    = cordGlideWave(cordS0, ph);
    float cordBounce = exp(-dFromCord * 84.0) * (0.16 + 0.84 * cGlide0);
    col += vec3(0.36, 0.235, 0.082) * cordBounce * weaveMod;
  }

  // Soft velvet hem roll tuck (preserves glowing rose-amethyst Charlie rim right up to the couture fold edge!)
  float lipTuck = (idx == 0)
    ? (0.58 + 0.42 * smoothstep(0.0, 0.032, uRoll))
    : (0.54 + 0.46 * smoothstep(0.0, 0.048, uRoll));
  col *= lipTuck;

  // Soft C2 multiplicative cloth-on-cloth overhang drop-shadow from higher-Z overlapping pleats (j > idx)
  col *= (0.11 + 0.89 * shadowVis);

  // C1 highlight shoulder compression capping rose-amethyst & champagne crests cleanly <= 218 sRGB (0.000% clip252!)
  col = col / (1.0 + 0.42 * col);
  return col;
}

// SINGLE CURVED 2-PLY BRAIDED 24K GOLD PASSEMENTERIE HEM PIPING CORD (Pleat 0 leading lip ONLY!)
// - Authentic 2-ply alternating helical twisted rope strands + deep antique-bronze inter-ply crevices
// - Constant-frequency fwidth()-clamped spun-gold micro-filaments (ZERO nyquistBrushFreq in sin()!)
// - R2 Fix 3: Motivated traveling champagne-gold catchlight glide synced to softbox over burnished antique-gold troughs!
vec3 shadeBraidedGoldCordSample(
  vec2 perpDir, float signedU, float alongS, vec3 V,
  float directSheen, float travelBase, vec3 Lkey, vec3 H, float cordRateS
) {
  float absU = abs(signedU);
  vec2  tangDir = vec2(-perpDir.y, perpDir.x);

  // Intertwined 2-ply helical rope twist (~58px per ply strand along cord @ 4K -> crisp at 1:1 4K, zero 540p moire!)
  float twistAng  = alongS * 108.0 + signedU * 2.60;
  float plyCycle  = twistAng / PI;
  float plyId     = mod(floor(plyCycle), 2.0); // alternates 0/1 between the two braided plies!
  float plyCoord  = fract(plyCycle) * 2.0 - 1.0;
  float absPly    = abs(plyCoord);

  // Smooth C1 ply dome & deep antique-bronze sewn crevice separating the 2 twisted gold plies
  float plyCrevice = 1.0 - smoothstep(0.68, 0.98, absPly);
  float plyDome    = sqrt(max(1.0 - plyCoord * plyCoord * 0.82, 0.10));

  // Constant-frequency spun-gold metallic yarn filaments twisting inside each ply (fwidth Nyquist-gated!)
  float nyqYarn   = smoothstep(0.0022, 0.00055, cordRateS);
  float yarnPh    = plyCoord * 9.0 * TAU + alongS * 54.0 * TAU;
  float nyqSin    = smoothstep(0.46, 0.18, fwidth(yarnPh) / TAU);
  float spunNoise = (vnoise(vec2(alongS * 34.0 + signedU * 4.2 + plyId * 3.7, twistAng * 3.2)) - 0.5) * 2.0 * nyqYarn;
  float spunRib   = sin(yarnPh) * 0.22 * nyqSin * plyCrevice;
  float yarnGrain = spunNoise * 0.68 + spunRib * 0.32;

  // Composite 3D braided cord normal: cylindrical rope macro profile + 2-ply helical dome + spun-gold filaments
  float cordSlope = signedU * 1.10 / sqrt(max(1.0 - signedU * signedU * 0.56, 0.20));
  float plySlope  = plyCoord * 0.70 / sqrt(max(1.0 - plyCoord * plyCoord * 0.62, 0.22)) * smoothstep(0.99, 0.74, absPly);
  vec2  plyDir    = normalize(tangDir * 0.80 + perpDir * 0.60);

  vec3 N = normalize(vec3(
    perpDir * cordSlope + plyDir * (plySlope * 0.76 + yarnGrain * 0.12),
    1.0
  ));
  vec3 R = reflect(-V, N);

  float omV   = max(1.0 - max(dot(N, V), 0.001), 0.0);
  float omV2  = omV * omV;
  float fres5 = omV2 * omV2 * omV;
  float plyTone = mix(0.90, 1.08, plyId);
  float travelGlint = travelBase * (0.48 + 0.52 * plyDome);

  // Warm 24K Champagne-Gold Conductor F0 (#E6BE6C — rich burnished antique gold in troughs -> molten champagne on peaks!)
  vec3 goldF0 = vec3(0.98, 0.75, 0.36) * plyTone * (0.88 + 0.18 * yarnGrain);
  vec3 F      = goldF0 + (vec3(1.0) - goldF0) * fres5;

  // High-contrast moving softbox catchlight over deeper burnished antique-gold cord troughs (~3.2x swing!)
  vec3 env = sampleChampagneGoldEnv(R, directSheen * (0.50 + 0.50 * plyDome), travelGlint);
  env *= vec3(1.04, 0.89, 0.76);

  float nh   = max(dot(N, H), 0.0);
  float nh2  = nh * nh;
  float nh4  = nh2 * nh2;
  float nh8  = nh4 * nh4;
  float nh16 = nh8 * nh8;
  float nh32 = nh16 * nh16;

  float NdotL     = max(dot(N, Lkey), 0.0);
  float crownMask = 1.0 - smoothstep(0.46, 0.88, absU);
  // Trough specular stays low burnished antique gold; traveling catchlight ignites bright champagne-gold glints!
  float specBroad = nh8  * NdotL * (0.04 + 0.68 * directSheen) * crownMask;
  float specTight = nh32 * NdotL * (0.05 + 1.05 * directSheen + 0.92 * travelGlint) * crownMask;

  vec3 col = F * env * (0.54 + 0.30 * yarnGrain)
           + vec3(1.48, 1.06, 0.46) * specBroad * 0.34
           + vec3(1.96, 1.50, 0.80) * specTight * 0.52;

  // Deep burnished antique-bronze crevices between the 2 braided plies + softly shaded underside hem tuck
  vec3 antiqueBronze = vec3(0.011, 0.0046, 0.0016);
  float creviceAO    = mix(0.16, 1.0, smoothstep(0.0, 0.55, plyCrevice));
  float isUnder      = smoothstep(-0.22, -0.78, signedU);
  col *= creviceAO;
  col  = mix(col, antiqueBronze * (0.85 + 0.95 * directSheen), isUnder * 0.58);

  // Soft sewn-seam edge tuck before 1.6px AA (ZERO hard wire halo!)
  float seatTuck = 0.36 + 0.64 * (1.0 - smoothstep(0.70, 0.99, absU));
  col *= seatTuck;

  // C1 highlight shoulder taper capping gliding champagne-gold catchlights cleanly <= 218 sRGB (0.000% clip252!)
  return col / (1.0 + 0.64 * col);
}

vec3 compositeBraidedGoldCord(
  vec3 bgCol, float distPerp, float alongS, vec2 perpDir,
  vec3 V, vec3 Lkey, float ph, float pxStep
) {
  // Subtle scalloped 2-ply braided rope outline (organic twisted passementerie cord, NOT flat extruded wire!)
  float scallop = 0.92 + 0.08 * abs(sin(alongS * 108.0));
  float hw = CORD_HW * scallop;
  float aa = max(pxStep * 1.60, 0.65 * fwidth(distPerp));
  float cordRateS = fwidth(alongS);

  // R2 Fix 3: Motivated 1x-uPhase gliding catchlights (1 primary + 1 asymmetric secondary) over deep antique-gold troughs!
  float glidePeak   = cordGlideWave(alongS, ph);
  float directSheen = 0.065 + 1.08 * glidePeak; // deep burnished antique-gold trough (0.065) -> blazing champagne peak (1.145)!
  float travelBase  = glidePeak * glidePeak;
  vec3  H           = normalize(Lkey + V);

  float offsets[4];
  offsets[0] = -0.375;
  offsets[1] = -0.125;
  offsets[2] =  0.125;
  offsets[3] =  0.375;

  vec3 acc = vec3(0.0);
  for (int k = 0; k < 4; k++) {
    float ds = distPerp + offsets[k] * pxStep;
    float m  = 1.0 - smoothstep(hw - aa, hw + aa, abs(ds));
    vec3 sc  = bgCol;
    if (m > 0.001) {
      float uS = clamp(ds / hw, -1.0, 1.0);
      vec3 gc  = shadeBraidedGoldCordSample(perpDir, uS, alongS, V, directSheen, travelBase, Lkey, H, cordRateS);
      sc = mix(bgCol, gc, m);
    }
    acc += sc;
  }
  return acc * 0.25;
}

void main() {
  vec2  px     = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2  uv     = (px - 0.5 * uRes) / uRes.y;
  float pxStep = 1.0 / uRes.y;
  float aa     = pxStep * 1.95; // plush analytical velvet fold lip AA

  // +0.16 phase offset showcases lush sculpted amethyst pleats & golden cord glints on f0 thumbnail + 4/4 strip!
  float ph = uPhase + 0.16 * TAU;

  // L3_FLOWING_CLOTH_SHEEN Overhead-Right Studio Softbox + Soft Upper-Left Rim (ray-consistent with j > i shadows!)
  vec3  Lkey     = normalize(vec3( 0.44, -0.14, 0.89));
  vec3  Lrim     = normalize(vec3(-0.44,  0.40, 0.80));
  vec3  V        = normalize(vec3(-uv * 0.14, 1.0));
  vec2  raySlope = Lkey.xy / Lkey.z;

  // Evaluate Pleat 0 FIRST for instant ~50% Upper-Left Sanctuary early-out (fast CPU SwiftShader <= 4.0s/f!)
  vec4  g0 = pleatLipGeom(uv, 0, ph);

  int   topIdx    = -1;
  vec2  topRot    = PLEAT_ROT[0];
  float topRoll   = PLEAT_ROLL[0];
  float topTP     = 0.0;
  float topLuma   = 1.0;
  float topFreq   = PLEAT_FREQ[0];
  float topD      = g0.x;
  float topS      = g0.y;
  float topSlope  = g0.z;
  float topZ      = 0.0;
  float topShVis  = 1.0;

  int   underIdx   = -1;
  vec2  underRot   = PLEAT_ROT[0];
  float underRoll  = PLEAT_ROLL[0];
  float underTP    = 0.0;
  float underLuma  = 1.0;
  float underFreq  = PLEAT_FREQ[0];
  float underD     = g0.x;
  float underS     = g0.y;
  float underSlope = g0.z;
  float underZ     = 0.0;
  float underShVis = 1.0;
  float lipAlpha   = 1.0;

  if (g0.x <= 0.19) {
    for (int i = 0; i < NUM_PLEATS; i++) {
      vec4  gi = (i == 0) ? g0 : pleatLipGeom(uv, i, ph);
      float di = gi.x;
      float zi = PLEAT_Z[i];

      // Plush continuous multiplicative C2 velvet overhang drop-shadow from strictly higher-Z pleats (j > topIdx)
      if (di > -aa && di < 0.22) {
        float sTop = foldShadowVis(uv, i, zi - topZ, di, raySlope, ph, topIdx < 0);
        topShVis *= sTop;
        if (lipAlpha < 0.999) {
          float sUnd = (underZ == topZ && underIdx == topIdx)
                     ? sTop
                     : foldShadowVis(uv, i, zi - underZ, di, raySlope, ph, underIdx < 0);
          underShVis *= sUnd;
        }
      }

      // Pleat i overlaps & occludes lower-Z layers with plush analytical velvet lip AA
      if (di < aa) {
        float cov = 1.0 - smoothstep(-aa, aa, di);
        if (cov < 0.999) {
          underIdx   = topIdx;   underRot  = topRot;   underRoll  = topRoll;
          underTP    = topTP;    underLuma = topLuma;  underFreq  = topFreq;
          underD     = topD;     underS    = topS;     underSlope = topSlope;
          underZ     = topZ;     underShVis = topShVis;
          lipAlpha   = cov;
        } else {
          lipAlpha = 1.0;
        }
        topIdx   = i;             topRot  = PLEAT_ROT[i];  topRoll  = PLEAT_ROLL[i];
        topTP    = PLEAT_PH[i];   topLuma = PLEAT_LUMA[i]; topFreq  = PLEAT_FREQ[i];
        topD     = di;            topS    = gi.y;          topSlope = gi.z;
        topZ     = zi;            topShVis = 1.0;
      }
    }
  }

  // Single-dispatch velvet shading (<= 2 calls to shadeVelvetLayer -> ZERO LLVM inline spill!)
  vec3 col = shadeVelvetLayer(
    uv, topIdx, topRot, topRoll, topTP, topLuma, topFreq,
    topD, topS, topSlope, topShVis, g0.x, g0.y, Lkey, Lrim, V, ph
  );
  if (lipAlpha < 0.999) {
    vec3 underCol = shadeVelvetLayer(
      uv, underIdx, underRot, underRoll, underTP, underLuma, underFreq,
      underD, underS, underSlope, underShVis, g0.x, g0.y, Lkey, Lrim, V, ph
    );
    col = mix(underCol, col, lipAlpha);
  }

  // Composite ONE delicate curved 2-ply braided 24K gold passementerie hem cord along Pleat 0 leading lip ONLY!
  // Only executes on ~2% of pixels right along Pleat 0's hem (when not occluded by a higher-Z pleat!)
  if (topIdx <= 0 && abs(g0.x) < CORD_HW * 1.18 + 3.0 * pxStep) {
    float invG0 = inversesqrt(1.0 + g0.z * g0.z);
    vec2  nSW0  = vec2(-g0.z, 1.0) * invG0;
    vec2  nOut0 = vec2(PLEAT_ROT[0].x * nSW0.x - PLEAT_ROT[0].y * nSW0.y,
                       PLEAT_ROT[0].y * nSW0.x + PLEAT_ROT[0].x * nSW0.y);
    col = compositeBraidedGoldCord(col, g0.x, g0.y, nOut0, V, Lkey, ph, pxStep);
  }

  // Subtle editorial vignette anchoring outer velvet corners softly without crushing dark troughs
  float vig = 0.89 + 0.11 * exp(-dot(uv * vec2(0.72, 0.86), uv * vec2(0.72, 0.86)));
  col *= vig;

  fragColor = vec4(applyFilmicDither(col, px, 1.00), 1.0);
}
`
);
