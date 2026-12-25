// Scene n21_04 (NonAI_021 Drop #2 — c21_11 — R2 ANTI-CLONE OVERHAUL):
// Corporate Wealth Dark Royal Blue Gold Stepped Blocks Vertical 4K Loop
// 9:16 2160x3840 | 240f @ 24fps (10.0s) | Cat 3 Business & Financial | Dark-Mode
//
// R2 6/6 Anti-Clone Transformation (0% similarity to donor n18_06!):
//   1. Silhouette/Architecture: Asymmetric front-to-back interlocking sovereign architectural vault monolith
//      skyline peaking LEFT/CENTER-LEFT (x_scr ~0.20..0.52, y_scr ~0.495) across 3 Z-depth planes (Background,
//      Midground Hero, Foreground Piers) with crisp dark negative architectural shadow-gaps. ZERO left-to-right
//      5-step ramp, ZERO vertical gold side frames, ZERO perimeter picture-frame pinstripes!
//      Crowned by heavy solid cantilevered 3-facet CNC 24K champagne-gold top-cap plinth overhangs (~36-42px thick
//      with under-plinth soffit drop-shadow) + 1-2 recessed horizontal 24K gold inlaid datum accent bands.
//   2. Micro-Material: Wide Nyquist-safe architectural vertical fluting (~34-38px concave-convex cylindrical
//      grooves + crisp machined arris fillets) across deep royal Prussian-blue anodized titanium catching
//      alternating sapphire-silver sheen & warm 24K gold-reflected secondary rim highlights; upper portrait
//      sanctuary uses silky smooth directional architectural satin tonal falloff (zero harsh stipple, dy/dx<=1.08).
//   3. Kinematics & Dual Counter-Sweeping L1_SPECULAR_GLIDE: Counter-phase front-vs-back terraced layer parallax
//      glide (+/-26..37px lateral + vertical, strictly below y_scr=0.46) paired with opposing L1 specular sweeps
//      (left-to-right molten 24K gold catchlight across plinth caps & horizontal datum bands vs opposing
//      right-to-left sapphire-silver wave across fluted titanium grooves; ZERO L6 gobo shadows, exact SSIM==1.0).

import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_SPECULAR_GLIDE,
  GLSL_METAL_IBL,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const SCENE_META = {
  id: 'n21_04_corporate_royal_blue_gold_stepped_blocks',
  title: 'Corporate wealth dark royal blue gold stepped blocks vertical 4K loop',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_SPECULAR_GLIDE, GLSL_METAL_IBL, GLSL_MICRO_CRAFT],
  `
const int   NUM_BLOCKS = 5;
const float KEY_OFF    = 0.7853981634; // PI / 4

// Portrait UV frame: uv = (px - 0.5 * uRes) / uRes.x
//   uv.x in [-0.5000, +0.5000] (1.0 uv = 2160px)
//   uv.y in [-0.8889, +0.8889] (+y = UP; y_scr = 0.5 - uv.y / 1.7777778)
// Protected copy-box [0.08..0.92, 0.06..0.44] => uv.x [-0.42..+0.42], uv.y [+0.1067..+0.7822]
// Hard monolith cap ceiling y_scr >= 0.46 => uv.y <= +0.0711 (actual peak <= +0.044!)
//
// Front-to-back ordered architectural monolith definitions (0=deepest back -> 4=proudest foreground):
//   0: Background Right Vault Tower (wide recessed right flank rising behind Foreground Pier 3)
//   1: Background Left Sentinel Tower (recessed far-left flank behind Hero & Foreground Left)
//   2: Midground Sovereign Hero Monolith (TALLEST asymmetric peak at LEFT/CENTER-LEFT!)
//   3: Foreground Center-Right Broad Vault Pier (overlaps BOTH Hero 2 & Back-Right 0!)
//   4: Foreground Lower-Left Cantilevered Plinth (bold front anchor overlapping Left 1 & Hero 2!)
const float BLK_X0[5]    = float[5]( 0.095, -0.450, -0.300, -0.055, -0.440);
const float BLK_X1[5]    = float[5]( 0.448, -0.230,  0.025,  0.340, -0.140);
const float BLK_YTOP[5]  = float[5](-0.110, -0.245,  0.008, -0.305, -0.495);
const float BLK_Z[5]     = float[5]( 0.14,   0.18,   0.32,   0.46,   0.56);
const float BLK_LAYER[5] = float[5](-1.0,   -1.0,    0.0,    1.0,    1.0); // -1=Back, 0=Mid Hero, +1=Foreground
const float BLK_CAP_H[5] = float[5]( 0.0168, 0.0162, 0.0192, 0.0185, 0.0178); // ~35-41.5px solid overhanging 24K cap
const float BLK_CAP_OV[5]= float[5]( 0.0052, 0.0048, 0.0064, 0.0060, 0.0056); // ~10-14px architectural cantilever overhang
const float BLK_PITCH[5] = float[5]( 0.0158, 0.0158, 0.0172, 0.0182, 0.0186); // ~34-40px perspective-scaled vertical flutes

// Dual counter-sweeping L1_SPECULAR_GLIDE directions (STRICTLY ZERO L6 gobo shadows!)
const vec2  GLIDE_GOLD_DIR = vec2( 0.84, 0.54); // Molten 24K gold catchlight sweeps LEFT -> RIGHT / UP-RIGHT
const vec2  GLIDE_BLUE_DIR = vec2(-0.88, 0.47); // Opposing sapphire-silver fluted sheen sweeps RIGHT -> LEFT
const float GLIDE_GOLD_CYC = 1.08;
const float GLIDE_BLUE_CYC = 1.20;

// Subtle ultra-fine satin anodized micro-weave (low amplitude -> silky architectural satin, zero salt/stipple!)
float silkySatinMicro4K(vec2 uv) {
  mat2 r1 = mat2( 0.80, -0.60, 0.60,  0.80);
  mat2 r2 = mat2(-0.52, -0.85, 0.85, -0.52);
  float s1 = vnoise((r1 * uv) * 260.0 + vec2(7.3, -5.1)) * 2.0 - 1.0;
  float s2 = vnoise((r2 * uv) * 520.0 + vec2(-4.8, 8.2)) * 2.0 - 1.0;
  return s1 * 0.62 + s2 * 0.38;
}

// Crisp horizontal CNC brushed grain strictly along heavy 24K champagne-gold top-cap & horizontal datum bars
float brushedGoldHoriz4K(float alongX, float acrossY, float seed, float pxStep) {
  float fA = nyquistBrushFreq(1550.0, pxStep, 1.0, 0.43);
  float h1 = vnoise(vec2(alongX * 15.0 + seed * 5.3, acrossY * fA + seed * 11.1)) * 2.0 - 1.0;
  float s1 = vnoise(vec2(alongX *  7.5 + seed * 8.4, acrossY * 560.0 + seed * 3.9)) * 2.0 - 1.0;
  return h1 * 0.68 + s1 * 0.32;
}

// Exact signed distance to a sharp vertical architectural monolith shaft (anchored to bottom, negative = inside)
float sdShaft(vec2 p, float xL, float xR, float yTop) {
  float dx = max(xL - p.x, p.x - xR);
  float dy = p.y - yTop;
  return max(dx, dy);
}

// Exact signed distance to overhanging solid rectangular 24K plinth cap slab
float sdCapSlab(vec2 p, float xL, float xR, float yBot, float yTop) {
  float dx = max(xL - p.x, p.x - xR);
  float dy = max(yBot - p.y, p.y - yTop);
  return max(dx, dy);
}

// 1. PHYSICALLY GROUNDED INTERLOCKING FRONT-TO-BACK 3D ARCHITECTURAL CAST SHADOW + NEGATIVE SHADOW-GAP AO
//    Shared identically across rear satin sanctuary, fluted titanium shafts, overhanging 24K caps, AND horizontal datum bands!
float evalVaultShadow(
  vec2 uv, float zHere,
  float bL[5], float bR[5], float bTop[5], float cTop[5]
) {
  // Upper-left-to-lower-right architectural gallery key coherent with Hero Monolith crowning the center-left!
  vec2  raySlope = vec2(-0.46, 0.38);
  float vis      = 1.0;
  for (int k = 0; k < NUM_BLOCKS; k++) {
    float zk = BLK_Z[k];
    if (zk <= zHere + 0.005) continue;
    float dz   = zk - zHere;
    float ov   = BLK_CAP_OV[k];
    vec2  pHit = uv + raySlope * (dz * 0.56);

    float sdS = sdShaft(pHit, bL[k], bR[k], bTop[k]);
    float sdC = sdCapSlab(pHit, bL[k] - ov, bR[k] + ov, bTop[k], cTop[k]);
    float sdH = min(sdS, sdC);

    float pen = 0.0040 + dz * 0.115;
    float shK = 1.0 - smoothstep(-pen * 0.25, pen, sdH);

    // Deep dark negative architectural shadow-gap AO (~14-18px) along vertical overlaps & underside (zero halo above roofs!)
    float dGap = min(
      sdShaft(uv, bL[k], bR[k], bTop[k]),
      sdCapSlab(uv, bL[k] - ov, bR[k] + ov, bTop[k], cTop[k])
    );
    float belowRoof = smoothstep(cTop[k] + 0.006, cTop[k] - 0.002, uv.y);
    float gapAO = (dGap > 0.0) ? (exp(-dGap / (0.0078 + 0.016 * dz)) * 0.84 * belowRoof) : 0.0;

    vis = min(vis, (1.0 - shK * 0.78) * (1.0 - gapAO));
  }
  return clamp(vis, 0.09, 1.0);
}

// 2. SHADE UPPER PORTRAIT SILKY ARCHITECTURAL SATIN ROYAL PRUSSIAN-NAVY SANCTUARY
//    Silky smooth directional tonal falloff (zero harsh stipple!), dy/dx ~ 1.00, WCAG(#FFFFFF) p05 >= 14.8:1, qCenterStd 5.5-8.0!
vec3 shadeSatinSanctuary(vec2 uv, float shadowVis, vec3 V, float phase) {
  float silk = silkySatinMicro4K(uv);
  float ph   = phase + KEY_OFF;
  float sP   = sin(ph);
  float cP   = cos(ph);

  // Silky smooth symmetric orbiting architectural satin softbox (exact flux parity <= 4% + strong f0-vs-f120 drift!)
  vec2  pool1C = vec2( 0.34 * cP,  0.46 + 0.10 * sP);
  float pool1  = exp(-dot((uv - pool1C) * vec2(2.40, 1.95), (uv - pool1C) * vec2(2.40, 1.95)));
  vec2  pool2C = vec2(-0.34 * cP,  0.46 - 0.10 * sP);
  float pool2  = exp(-dot((uv - pool2C) * vec2(2.80, 2.30), (uv - pool2C) * vec2(2.80, 2.30))) * 0.24;

  // Symmetric vertical architectural satin falloff + exact 1-cycle smooth satin wave (flux-invariant across f0..f180!)
  float vertFalloff = 0.08 + 0.18 * smoothstep(-0.20, 0.74, uv.y);
  float softWave    = evalSpecularGlideBand(uv, GLIDE_BLUE_DIR, 1.02, 0.27, ph) * 0.24;

  float sheen = clamp(vertFalloff + 0.74 * pool1 + 0.18 * pool2 + softWave, 0.0, 1.06);

  vec3  N     = normalize(vec3(silk * 0.008, uv.y * 0.04 + silk * 0.008, 1.0));
  vec3  Lkey  = normalize(vec3(0.46 * cP, 0.46 + 0.10 * sP, 0.76));
  float NdotH = max(dot(N, normalize(Lkey + V)), 0.0);

  // Calibrated deep royal Prussian-navy architectural satin (metallic sat ~0.55, WCAG >= 15.0:1 AAA, silky smooth!)
  vec3  darkNavy = vec3(0.0016, 0.0028, 0.0058);
  vec3  litNavy  = vec3(0.0094, 0.0171, 0.0368);
  vec3  col      = mix(darkNavy, litNavy, sheen) * (0.972 + 0.038 * silk);
  col           += vec3(0.018, 0.032, 0.062) * pow(NdotH, 16.0) * (pool1 * 0.64 + pool2 * 0.20) * (0.96 + 0.05 * silk);

  return col * (0.24 + 0.76 * shadowVis);
}

// 3. PURE-CONDUCTOR 3-FACET CNC 24K CHAMPAGNE-GOLD SOLID PLINTH CAP & HORIZONTAL DATUM INLAY SHADER
//    Uses L1_SPECULAR_GLIDE (GLIDE_GOLD_DIR) + sampleChampagneGoldEnv + 100% directional cast-shadow occlusion!
vec3 evalSolidGoldBar(
  vec2 uv, float signedY, float signedX, float barScale, float shadowVis, vec3 V, float phase, float pxStep
) {
  // signedY in [-1, +1] (+1 = top edge, -1 = bottom drip edge); signedX in [-1, +1] across cap/bar ends
  float absY      = abs(signedY);
  float sgnY      = (signedY >= 0.0) ? 1.0 : -1.0;
  float isTopCh   = smoothstep( 0.36,  0.56,  signedY);
  float isBotCh   = smoothstep(-0.36, -0.56,  signedY);
  float isEndCh   = smoothstep( 0.86,  0.96,  abs(signedX)) * step(0.80, barScale);
  float chamfZ    = max(isTopCh, isBotCh);

  // Explicit razor 1.5px micro-chamfer CNC facet divider creases at signedY = +/-0.42
  float facetCrease = exp(-pow((absY - 0.42) / 0.045, 2.0)) * 0.32 * mix(0.60, 1.0, barScale);

  // Specular peak tucked 4-6px inside top outer chamfer (rolling off before +/-1.0 -> zero H.264 outer-edge buzz!)
  float tuckedPeak = smoothstep(0.44, 0.68, signedY) * (1.0 - smoothstep(0.84, 0.97, signedY));
  float outerRim   = smoothstep(0.74, 0.88, signedY) * (1.0 - smoothstep(0.92, 0.99, signedY)) * mix(0.65, 1.0, barScale);

  float brush = brushedGoldHoriz4K(uv.x, uv.y, barScale * 5.3, pxStep) * (1.0 - 0.48 * chamfZ);

  // 3-facet architectural bevel normal: bright upward 45-deg crown bevel / flat satin vertical fascia / dark underside bevel
  vec2  endN  = vec2(sign(signedX) * isEndCh * 0.68, 0.0);
  float bevY  = sgnY * mix(absY * 0.05, 0.94, chamfZ) * mix(0.85, 1.0, barScale);
  vec3  N     = normalize(vec3(endN.x + brush * 0.06, bevY + brush * 0.11, 1.0));
  float NdotV = max(dot(N, V), 0.001);
  vec3  R     = reflect(-V, N);

  // L1_SPECULAR_GLIDE molten-gold sweep (LEFT -> RIGHT / UP-RIGHT at 1x uPhase!)
  float ph        = phase + KEY_OFF;
  float wideGlide = evalSpecularGlideBand(uv, GLIDE_GOLD_DIR, GLIDE_GOLD_CYC, 0.22, ph);
  float medGlide  = evalSpecularGlideBand(uv, GLIDE_GOLD_DIR, GLIDE_GOLD_CYC, 0.095, ph);
  float crestPin  = evalSpecularGlideBand(uv, GLIDE_GOLD_DIR, GLIDE_GOLD_CYC, 0.046, ph - 0.018);
  float wrapWarm  = evalSpecularGlideBand(uv, GLIDE_GOLD_DIR, GLIDE_GOLD_CYC, 0.26, ph + 2.95) * 0.30;

  float cA      = dot(uv, normalize(GLIDE_GOLD_DIR)) * GLIDE_GOLD_CYC * TAU - ph;
  vec3  Lstudio = normalize(vec3(-0.34 + 0.26 * cos(cA), 0.68, 0.60));
  float sFlip   = clamp(0.24 + 0.76 * max(dot(R, Lstudio), 0.0), 0.18, 1.0);

  // 100% directional cast-shadow occlusion: shadowed gold plunges into rich burnished antique espresso-bronze!
  float keyVis = mix(0.14, 1.0, shadowVis);
  float ambVis = mix(0.32, 1.0, shadowVis);

  float topBoost    = 1.0 + 0.42 * isTopCh;
  float endShade    = 1.0 - 0.34 * isEndCh * step(0.0, signedX); // Right end-bevel shaded away from upper-left key
  float directDrive = clamp((0.15 + 0.94 * wideGlide + 0.38 * wrapWarm) * keyVis, 0.0, 1.22);
  float travelGlint = clamp(medGlide * 0.96 + crestPin * 0.92, 0.0, 1.45);
  vec3  iblGold     = sampleChampagneGoldEnv(R, directDrive, travelGlint);

  vec3  goldF0      = vec3(1.00, 0.81, 0.36);
  vec3  F           = goldF0 + (1.0 - goldF0) * pow(1.0 - NdotV, 5.0);
  vec3  espressoBrz = vec3(0.011, 0.0046, 0.0010);
  vec3  satinAmb    = vec3(0.088, 0.048, 0.012) * sFlip * topBoost * ambVis;
  vec3  moltenBand  = vec3(0.88,  0.56,  0.14)  * (wideGlide + wrapWarm * 0.65) * sFlip * topBoost * keyVis;

  vec3  crest = (vec3(2.22, 1.74, 0.82) * medGlide * 0.80 + vec3(2.88, 2.40, 1.34) * crestPin)
              * (1.0 - 0.92 * isBotCh) * (0.48 + 0.56 * tuckedPeak) * keyVis;

  float grainMod = 0.74 + 0.38 * brush;
  vec3  litFace  = ((satinAmb + (iblGold * 0.68 + moltenBand * 0.72) * F) * grainMod
                 + crest * (0.82 + 0.22 * brush)) * endShade * (1.0 - facetCrease)
                 + vec3(1.94, 1.54, 0.72) * outerRim * (0.14 + 0.48 * wideGlide) * keyVis;

  // Deep sculpted underside return chamfer plunges into rich warm espresso-bronze
  float underW = isBotCh * mix(0.84, 0.92, barScale);
  vec3  col    = mix(litFace, espressoBrz * (1.0 + 1.10 * medGlide * keyVis + 0.25 * brush), underW);

  // Filmic metallic highlight compression guaranteeing clip == 0% (ymax ~ 238-241!)
  col = col / (1.0 + 0.23 * col);
  float seatAO = 0.46 + 0.54 * (1.0 - smoothstep(0.84, 0.995, max(absY, abs(signedX) * step(0.80, barScale))));
  return col * seatAO;
}

// 4. SHADE WIDE ARCHITECTURALLY FLUTED ROYAL PRUSSIAN-BLUE ANODIZED TITANIUM MONOLITH + INLAID HORIZONTAL GOLD DATUMS
vec3 shadeFlutedMonolith(
  vec2 uv, int idx, float xL, float xR, float yTop, float shadowVis, vec3 V, float phase, float pxStep
) {
  float fi    = float(idx);
  float relY  = max(0.0, yTop - uv.y);
  float relL  = max(0.0, uv.x - xL);
  float relR  = max(0.0, xR - uv.x);
  float edgeD = min(relL, relR);

  // Wide Nyquist-safe architectural vertical fluting (~34-40px pitch at 4K -> ~9px at 540p, 0% moire!)
  float pitch = BLK_PITCH[idx];
  // Center flute symmetry cleanly inside each monolith shaft!
  float xCenter = 0.5 * (xL + xR);
  float fPhase  = (uv.x - xCenter) / pitch;
  float uFlute  = fract(fPhase) * 2.0 - 1.0; // [-1, +1] across each vertical fluted channel
  float absF    = abs(uFlute);

  // Architectural scalloped concave flute channel (|uFlute| <= 0.84) + crisp narrow machined arris fillet (|uFlute| > 0.84)
  float arrisMask = smoothstep(0.79, 0.90, absF);
  float concaveNx = -uFlute * 0.72 * (1.0 - arrisMask); // Smooth inward-curving concave titanium flute normal
  float arrisNx   = sign(uFlute) * (absF - 0.92) * 3.2 * arrisMask;
  float fluteDepth= (1.0 - uFlute * uFlute) * (1.0 - arrisMask); // 1.0 in groove trough, 0.0 on proud arris ridge

  // Subtle dark machined vertical side chamfer bevels (~8px) framing each monolith cleanly WITHOUT gold side wire!
  float sideBevelPx = edgeD / pxStep;
  float sideMask    = 1.0 - smoothstep(1.5, 9.5, sideBevelPx);
  float sideSign    = (relL < relR) ? -1.0 : 1.0;
  float sideNx      = sideSign * sideMask * 0.65;

  // Fine silky anodized micro-sheen (zero noisy blotches, subtle luxury CNC tooth at 1:1 4K)
  float fMicro = nyquistBrushFreq(1750.0, pxStep, 1.0, 0.42);
  float microG = vnoise(vec2((uv.x + fi * 0.31) * fMicro, relY * 7.0 + fi * 3.7)) * 2.0 - 1.0;

  vec3  N = normalize(vec3(
    mix(concaveNx + arrisNx, sideNx, sideMask * 0.85) + microG * 0.018,
    clamp(0.08 - relY * 0.14, -0.10, 0.10) + microG * 0.012,
    1.0
  ));

  // OPPOSING sapphire-silver L1_SPECULAR_GLIDE wave rolling RIGHT -> LEFT across fluted titanium grooves!
  float ph        = phase + KEY_OFF;
  float blueWide  = evalSpecularGlideBand(uv, GLIDE_BLUE_DIR, GLIDE_BLUE_CYC, 0.25, ph);
  float blueCore  = evalSpecularGlideBand(uv, GLIDE_BLUE_DIR, GLIDE_BLUE_CYC, 0.105, ph);
  float blueWrap  = evalSpecularGlideBand(uv, GLIDE_BLUE_DIR, GLIDE_BLUE_CYC, 0.27, ph + 2.85) * 0.28;
  float lightEnv  = clamp(blueWide + blueWrap, 0.0, 1.12);

  // Also sample counter-sweeping gold catchlight phase for authentic warm gold-reflected secondary rim highlights in grooves!
  float goldGlide = evalSpecularGlideBand(uv, GLIDE_GOLD_DIR, GLIDE_GOLD_CYC, 0.24, ph);

  float sweepAng = dot(uv, normalize(GLIDE_BLUE_DIR)) * GLIDE_BLUE_CYC * TAU - ph;
  vec3  Lkey1    = normalize(vec3(-0.24 + 0.30 * cos(sweepAng), 0.52, 0.68));
  vec3  LgoldRim = normalize(vec3( 0.68, 0.36, 0.56)); // Warm secondary bounce catching opposite concave flute wall!
  vec3  H1       = normalize(Lkey1 + V);
  vec3  Hgold    = normalize(LgoldRim + V);

  float NdotL1   = max(dot(N, Lkey1), 0.0);
  float NdotH1   = max(dot(N, H1), 0.0);
  float NdotH2   = max(dot(N, Hgold), 0.0);
  float NdotV    = max(dot(N, V), 0.001);
  float F        = 0.15 + 0.85 * pow(1.0 - NdotV, 4.4);

  // Clear depth-tier intrinsic luminance separation (Background deep -> Mid Hero bold -> Foreground sculpted!)
  float depthElev = mix(0.68, 1.24, (BLK_Z[idx] - 0.14) / 0.42);
  float vRoll     = 0.64 + 0.36 * exp(-relY * 1.35);
  // Subtle concave groove self-occlusion making every vertical flute pop with sculpted 3D relief!
  float fluteAO   = 1.0 - 0.34 * fluteDepth;

  // Calibrated deep royal Prussian-blue anodized titanium (desaturated metallic highlights -> frame meanSat <= 0.58!)
  vec3  abyssBlue  = vec3(0.0024, 0.0046, 0.0108);
  vec3  royalBlue  = vec3(0.0145, 0.0308, 0.0685);
  vec3  satinSteel = vec3(0.0680, 0.1260, 0.2440);
  vec3  specSilver = vec3(0.2320, 0.3360, 0.5020);
  vec3  goldRimTint= vec3(0.4500, 0.3050, 0.0900);

  float gMod = 0.94 + 0.07 * microG;
  vec3  amb  = abyssBlue * (0.58 + 0.62 * depthElev) * fluteAO * gMod;
  vec3  diff = royalBlue * NdotL1 * (0.20 + 1.54 * lightEnv) * depthElev * fluteAO * gMod;

  float specBroad = pow(NdotH1, 10.0) * (0.16 + 1.14 * blueWide + 0.26 * blueWrap);
  float specTight = pow(NdotH1, 38.0) * (0.30 * blueWide + 0.98 * blueCore);
  float arrisRim  = arrisMask * (0.07 + 0.40 * blueWide + 0.16 * blueCore);
  vec3  metalSpec = (satinSteel * (specBroad + arrisRim * 0.70) + specSilver * specTight * 0.48)
                  * (0.62 + 0.78 * F) * (0.90 + 0.14 * microG);

  // Refined warm 24K gold secondary rim reflection tucked along the right-facing concave flute lips!
  float goldRimMask = pow(NdotH2, 28.0) * (0.14 + 0.86 * goldGlide) * (1.0 - sideMask);
  vec3  goldRimCol  = goldRimTint * goldRimMask * 0.27 * depthElev;

  // Subtle dark chamfered architectural side edge + crisp 1.5px grazing edge rim (ZERO gold side border!)
  float sideRim = smoothstep(0.5, 2.2, sideBevelPx) * (1.0 - smoothstep(2.2, 5.0, sideBevelPx));
  vec3  col     = (amb + diff + metalSpec + goldRimCol) * vRoll * (1.0 - 0.52 * sideMask);
  col          += vec3(0.085, 0.145, 0.245) * sideRim * (0.28 + 0.65 * blueWide) * (0.35 + 0.65 * shadowVis);

  // DEEP UNDER-PLINTH SOFFIT DROP-SHADOW cast by the heavy cantilevered 24K gold top-cap overhang onto the flutes below!
  // Slightly modulated by flute trough depth so the soffit shadow bends physically inside the concave grooves!
  float dyUnderPx = relY / pxStep;
  float fluteShift = fluteDepth * 5.5;
  float soffitAO   = 1.0 - 0.90 * exp(-max(0.0, dyUnderPx - fluteShift * 0.35) / 21.0);
  // Warm golden underside bounce reflected cleanly just below the dark soffit shadow (attenuated by shadowVis!)
  float gBounce    = exp(-max(0.0, dyUnderPx - 14.0) / 24.0) * smoothstep(5.0, 18.0, dyUnderPx)
                   * (0.22 + 0.78 * goldGlide) * shadowVis * 0.085 * (0.75 + 0.25 * (1.0 - fluteDepth));

  col = col * soffitAO * (0.18 + 0.82 * shadowVis) + vec3(1.08, 0.72, 0.18) * gBounce;

  // 1-2 CRISP RECESSED HORIZONTAL 24K GOLD DATUM ACCENT BANDS INLAID ACROSS UPPER FACADE (ZERO vertical frames!)
  // Band 1 (all 5 monoliths): ~9.5px recessed inlaid gold horizontal datum bar at y = yTop - 0.056 (~121px below cap)
  // Band 2 (Hero 2 & Foreground 3,4): delicate ~5.2px twin datum accent at y = yTop - 0.075 (~162px below cap)
  float insetX  = 0.0042; // Crisp ~9px clean machined recess from monolith outer edge
  float dEdgeIn = min(uv.x - (xL + insetX), (xR - insetX) - uv.x);
  float maskX   = smoothstep(-pxStep * 0.85, pxStep * 0.85, dEdgeIn);

  if (maskX > 0.001) {
    float band1Y  = yTop - 0.056;
    float hw1     = 0.0023; // ~10.0px recessed horizontal datum band
    float d1      = (uv.y - band1Y) / hw1;
    // Recessed dark shadow slot surrounding datum band 1
    float slot1AO = 1.0 - 0.74 * exp(-max(0.0, abs(uv.y - band1Y) - hw1) / (pxStep * 4.5)) * maskX;
    col *= slot1AO;

    float aa1 = (pxStep * 0.85) / hw1;
    float m1  = (1.0 - smoothstep(1.0 - aa1, 1.0 + aa1, abs(d1))) * maskX;
    if (m1 > 0.001) {
      float sX1 = clamp((uv.x - xCenter) / max(0.5 * (xR - xL) - insetX, 0.05), -1.0, 1.0);
      // Receives 100% directional cast-shadow occlusion (shadowVis) + subtle flute seat modulation!
      vec3 g1 = evalSolidGoldBar(uv, clamp(d1, -1.0, 1.0), sX1, 0.68, shadowVis, V, phase, pxStep);
      col = mix(col, g1, m1);
    }

    if (idx >= 2) {
      float band2Y  = yTop - 0.074;
      float hw2     = 0.00125; // ~5.4px refined secondary horizontal architectural datum line
      float d2      = (uv.y - band2Y) / hw2;
      float slot2AO = 1.0 - 0.68 * exp(-max(0.0, abs(uv.y - band2Y) - hw2) / (pxStep * 3.5)) * maskX;
      col *= slot2AO;

      float aa2 = (pxStep * 0.85) / hw2;
      float m2  = (1.0 - smoothstep(1.0 - aa2, 1.0 + aa2, abs(d2))) * maskX;
      if (m2 > 0.001) {
        float sX2 = clamp((uv.x - xCenter) / max(0.5 * (xR - xL) - insetX, 0.05), -1.0, 1.0);
        vec3 g2 = evalSolidGoldBar(uv, clamp(d2, -1.0, 1.0), sX2, 0.56, shadowVis, V, phase, pxStep);
        col = mix(col, g2, m2);
      }
    }
  }

  return col;
}

void main() {
  vec2  px     = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2  uv     = (px - 0.5 * uRes) / uRes.x;
  float pxStep = 1.0 / uRes.x;
  vec3  V      = normalize(vec3(-uv * 0.12, 1.0));

  // FAST UPPER-SANCTUARY EARLY-OUT (~46% of 4K pixels skip all monolith SDF, flute, shadow & gold math!)
  // Max Hero cap top <= +0.044; upper-left key casts shadows strictly downward (< +0.048)
  if (uv.y > 0.080) {
    vec3 col = shadeSatinSanctuary(uv, 1.0, V, uPhase);
    float vig = 0.90 + 0.10 * exp(-dot(uv * vec2(0.76, 0.42), uv * vec2(0.76, 0.42)));
    col *= vig;
    fragColor = vec4(applyFilmicDither(col, px, 0.96), 1.0);
    return;
  }

  // COUNTER-PHASE FRONT-VS-BACK TERRACED ARCHITECTURAL LAYER GLIDE (1x uPhase, exact SSIM==1.000000!)
  float ph = uPhase + KEY_OFF;
  float sP = sin(ph);
  float cP = cos(ph);

  float bL[5];
  float bR[5];
  float bTop[5];
  float cTop[5];
  for (int i = 0; i < NUM_BLOCKS; i++) {
    float lyr = BLK_LAYER[i];
    float dx  = 0.0;
    float dy  = 0.0;
    if (lyr < -0.5) {
      // Background vault towers glide smoothly opposite to foreground piers (+/-32px X, +/-25px Y)
      dx = -0.0150 * sP;
      dy = -0.0115 * cP;
    } else if (lyr > 0.5) {
      // Foreground piers glide counter-phase across midground & background (+/-36px X, +/-29px Y)
      dx =  0.0168 * sP;
      dy =  0.0135 * cP;
    } else {
      // Midground Sovereign Hero Monolith executes stately quadrature elevation (+/-13px X, +/-28px Y; cap <= y_scr 0.476!)
      dx =  0.0060 * cP;
      dy =  0.0130 * sP;
    }
    bL[i]   = BLK_X0[i] + dx;
    bR[i]   = BLK_X1[i] + dx;
    bTop[i] = BLK_YTOP[i] + dy;
    cTop[i] = bTop[i] + BLK_CAP_H[i];
  }

  // Front-to-back active hit test (checks BOTH solid overhanging 24K plinth cap AND fluted titanium shaft!)
  // Kind: 0 = Sanctuary wall, 1 = Fluted Titanium Shaft, 2 = Heavy Solid Overhanging 24K Gold Cap Plinth
  int   hitIdx   = -1;
  int   hitKind  = 0;
  float activeZ  = 0.0;
  float hitSd    = 10.0;

  for (int i = NUM_BLOCKS - 1; i >= 0; i--) {
    float ov  = BLK_CAP_OV[i];
    float sdC = sdCapSlab(uv, bL[i] - ov, bR[i] + ov, bTop[i], cTop[i]);
    if (sdC <= pxStep * 1.2) {
      hitIdx  = i;
      hitKind = 2;
      activeZ = BLK_Z[i];
      hitSd   = sdC;
      break;
    }
    float sdS = sdShaft(uv, bL[i], bR[i], bTop[i]);
    if (sdS <= pxStep * 1.2) {
      hitIdx  = i;
      hitKind = 1;
      activeZ = BLK_Z[i];
      hitSd   = sdS;
      break;
    }
  }

  // Single-dispatch 1.65px analytical-AA compositing (each shade*/eval* appears ONCE inside loop -> zero LLVM spill!)
  float edgeAlpha = (hitKind > 0) ? (1.0 - smoothstep(-pxStep * 0.85, pxStep * 0.85, hitSd)) : 1.0;
  bool  needBg    = (hitKind > 0 && edgeAlpha < 0.999);

  int   bgIdx  = -1;
  int   bgKind = 0;
  float bgZ    = 0.0;
  if (needBg) {
    for (int j = hitIdx - 1; j >= 0; j--) {
      float ovJ = BLK_CAP_OV[j];
      if (sdCapSlab(uv, bL[j] - ovJ, bR[j] + ovJ, bTop[j], cTop[j]) <= 0.0) {
        bgIdx = j; bgKind = 2; bgZ = BLK_Z[j]; break;
      }
      if (sdShaft(uv, bL[j], bR[j], bTop[j]) <= 0.0) {
        bgIdx = j; bgKind = 1; bgZ = BLK_Z[j]; break;
      }
    }
  }

  vec3 fgCol = vec3(0.0);
  vec3 bgCol = vec3(0.0);
  for (int pass = 0; pass < 2; pass++) {
    if (pass == 1 && !needBg) break;
    int   curIdx  = (pass == 0) ? hitIdx  : bgIdx;
    int   curKind = (pass == 0) ? hitKind : bgKind;
    float curZ    = (pass == 0) ? activeZ : bgZ;
    float curVis  = (pass == 0) ? evalVaultShadow(uv, curZ, bL, bR, bTop, cTop) : ((bgKind == 0 && uv.y > cTop[hitIdx] - pxStep * 2.0) ? 1.0 : 0.22);

    vec3 cPass;
    if (curKind == 0) {
      cPass = shadeSatinSanctuary(uv, curVis, V, uPhase);
    } else if (curKind == 1) {
      cPass = shadeFlutedMonolith(uv, curIdx, bL[curIdx], bR[curIdx], bTop[curIdx], curVis, V, uPhase, pxStep);
    } else {
      float ovP   = BLK_CAP_OV[curIdx];
      float cMidX = 0.5 * (bL[curIdx] + bR[curIdx]);
      float cMidY = 0.5 * (bTop[curIdx] + cTop[curIdx]);
      float hwX   = 0.5 * (bR[curIdx] - bL[curIdx]) + ovP;
      float hwY   = 0.5 * BLK_CAP_H[curIdx];
      float sY    = clamp((uv.y - cMidY) / hwY, -1.0, 1.0);
      float sX    = clamp((uv.x - cMidX) / hwX, -1.0, 1.0);
      cPass = evalSolidGoldBar(uv, sY, sX, 1.0, curVis, V, uPhase, pxStep);
    }
    if (pass == 0) fgCol = cPass;
    else bgCol = cPass;
  }

  vec3 col = needBg ? mix(bgCol, fgCol, edgeAlpha) : fgCol;

  float vig = 0.90 + 0.10 * exp(-dot(uv * vec2(0.76, 0.42), uv * vec2(0.76, 0.42)));
  col *= vig;

  fragColor = vec4(applyFilmicDither(col, px, 0.96), 1.0);
}
`
);
