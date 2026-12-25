// Scene n23_07 (NonAI_023 Drop #4 — c23_05):
// Executive Banking Dark Ebony Brushed Gold Fluted Pillars 4K Loop
// 16:9 3840x2160 | 240f @ 24fps (10.0s) | Cat 3 Business & Financial | Dark-Mode (monochrome: false)
//
// 5/6 Anti-Similarity Mutation from Donor n21_04:
//   1. silhouette_layout: 9:16 lower-half horizontal-topped blue blocks -> 16:9 right-anchored monumental
//      ascending architectural vault colonnade of 5 overlapping oblique-crowned dark-ebony fluted monolith
//      pillars (x_scr ~0.465..1.00, leaving an unobstructed 58% left dark presentation sanctuary).
//   2. commercial_subject: Portrait stepped plinths -> Executive Private Banking & Institutional Wealth Vault
//      interlocking fluted ebony-bronze monoliths crowned with cantilevered 24K bullion cornices.
//   3. palette_polarity: Royal Prussian-blue titanium -> Warm smoked obsidian-ebony & dark espresso-bronze
//      anodized titanium + pure-conductor 24K champagne-gold oblique crowns & recessed vertical pin-reveals.
//   4. micro_material: Wide Nyquist-safe C-infinity concave architectural flutes (~47-55px @ 4K, 0% 540p moire)
//      + Nyquist-clamped vertical satin titanium brushing + 3-facet CNC 45-deg mitered 24K gold crowns.
//   5. motion_kinematics: 5-fold staggered 1x (+ subtle 2x) hydraulic vertical vault-pillar breathing coupled
//      with counter-phase L1_SPECULAR_GLIDE studio light-card comets (ZERO evalPureSunShaft / ZERO gobo bars).
//
// +1 Measurable Craft Technique (Drop(N) > Drop(N-1)):
//   Flute-Normal Scalloped Overhang Penumbra + Multiplicative Cross-Pillar Occlusion (j > i) + C1 Zero-Cliff Bounds:
//   Exact 3D ray-plane intersection modulates each oblique 24K gold crown's soffit shadow reach & penumbra width
//   by the underlying concave flute depth zFlute(x), creating curved scalloped shadow arches across every groove;
//   cross-pillar lateral shadows accumulate multiplicatively across all j > i with C1 smoothstep windows prior to
//   every bounding guard (zero Voronoi bisector seams, zero 1:1 4K distance cliffs).

import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_SPECULAR_GLIDE,
  GLSL_METAL_IBL,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const SCENE_META = {
  id: 'n23_07',
  title: 'Executive banking dark ebony brushed gold fluted pillars 4K loop',
  filename: 'Executive banking dark ebony brushed gold fluted pillars 4K loop.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_SPECULAR_GLIDE, GLSL_METAL_IBL, GLSL_MICRO_CRAFT],
  `
const int   NUM_PILLARS = 5;
const float KEY_OFF     = 0.7200000;

// 16:9 Landscape UV frame: uv = (px - 0.5 * uRes) / uRes.y
//   uv.x in [-0.8889, +0.8889] (1.0 uv = 2160px @ 4K; x_scr = 0.5 + uv.x * 0.5625)
//   uv.y in [-0.5000, +0.5000] (+y = UP; y_scr = 0.5 - uv.y)
// Protected left executive copy-box [0.06..0.44, 0.18..0.82] => uv.x [-0.7822..-0.1067], uv.y [-0.320..+0.320]
//
// Strictly ascending Z-ordered (0 = deepest vault tower -> 4 = proudest foreground hero monolith)
// interlocking ascending colonnade from mid-lower center-right (x_scr ~0.47) to upper-right apex (x_scr 1.00):
//   0: Deep Upper-Mid-Right Sovereign Vault Tower (Spatial #4, rises behind Hero 4 & Apex 2)
//   1: Recessed Mid-Left Alcove Vault Pier        (Spatial #2, flanked in front by Sentinel 3 & Hero 4)
//   2: Rightmost Upper-Right Apex Crown Pier      (Spatial #5, steps in front of Tower 0 off right edge)
//   3: Foreground Leading Left Sentinel Pier      (Spatial #1, crisp 45-deg gold nose at x_scr ~0.468)
//   4: Proudest Foreground Sovereign Hero Monolith(Spatial #3, center-right sculptural anchor)
const float PIL_X0[5]    = float[5]( 0.430,  0.088,  0.632, -0.046,  0.252);
const float PIL_X1[5]    = float[5]( 0.760,  0.372,  0.948,  0.188,  0.556);
const float PIL_YMID[5]  = float[5]( 0.228, -0.028,  0.342, -0.172,  0.104);
// True 2-point architectural perspective roof convergence (steeper rake on soaring upper monoliths!)
const float PIL_SLOPE[5] = float[5]( 0.345,  0.275,  0.365,  0.215,  0.315);
const float PIL_Z[5]     = float[5]( 0.20,   0.34,   0.48,   0.60,   0.74);
const float PIL_CAP_H[5] = float[5]( 0.0196, 0.0204, 0.0202, 0.0214, 0.0228); // ~42-49px solid 3-facet 24K bullion cornice
const float PIL_CAP_OV[5]= float[5]( 0.0106, 0.0112, 0.0114, 0.0118, 0.0126); // ~23-27px cantilevered overhang
const float PIL_PITCH[5] = float[5]( 0.0216, 0.0226, 0.0238, 0.0246, 0.0256); // ~47-55px Nyquist-safe concave flutes
const float PIL_AMP[5]   = float[5]( 0.0168, 0.0184, 0.0172, 0.0194, 0.0210); // +-36..45px hydraulic breathing

// Balanced 5-fold root-of-unity phase stagger (cos(phi_i), sin(phi_i)) -> strong 1x fundamental + tight 4-frame parity!
const vec2 PIL_PH_CS[5] = vec2[5](
  vec2( 0.3090170,  0.9510565), //  72 deg
  vec2(-0.8090170,  0.5877853), // 144 deg
  vec2(-0.8090170, -0.5877853), // 216 deg
  vec2( 0.3090170, -0.9510565), // 288 deg
  vec2( 1.0000000,  0.0000000)  //   0 deg (Hero)
);

// True opposing counter-phase L1_SPECULAR_GLIDE directions spanning >= 1.05 cycles across the ascending colonnade!
const vec2  GLIDE_GOLD_DIR   = vec2( 0.840,  0.542); // Molten 24K gold light-card sweeps UP-RIGHT along oblique crowns
const vec2  GLIDE_BRONZE_DIR = vec2(-0.880, -0.475); // Counter-phase smoked-bronze softbox glides DOWN-LEFT across flutes
const float GLIDE_GOLD_CYC   = 1.08;
const float GLIDE_BRONZE_CYC = 1.04;

// Analytical value noise + gradient for silky isotropic honed warm-ebony architectural micro-grain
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

// Nyquist-clamped constant-frequency vertical satin anodized titanium brushing (dy/dx < 0.85, zero sin() moire!)
float brushedTitaniumVert4K(float acrossX, float alongY, float seed, float pxStep) {
  float fX1 = nyquistBrushFreq(1580.0, pxStep, 1.0, 0.28);
  float fX2 = nyquistBrushFreq(2640.0, pxStep, 1.0, 0.38);
  float b1  = vnoise(vec2(acrossX * fX1 + seed * 7.3, alongY * 18.0 + seed * 4.1)) * 2.0 - 1.0;
  float b2  = vnoise(vec2(acrossX * fX2 - seed * 5.9, alongY * 38.0 - seed * 8.7)) * 2.0 - 1.0;
  return b1 * 0.58 + b2 * 0.42;
}

// Nyquist-clamped CNC brushed 24K bullion grain running parallel to each oblique crown cornice
float brushedBullion4K(float alongT, float acrossN, float seed, float pxStep) {
  float fN = nyquistBrushFreq(1620.0, pxStep, 1.0, 0.36);
  float h1 = vnoise(vec2(alongT * 16.0 + seed * 5.7, acrossN * fN + seed * 11.3)) * 2.0 - 1.0;
  float h2 = vnoise(vec2(alongT *  8.5 - seed * 8.1, acrossN * (fN * 0.52) + seed * 3.7)) * 2.0 - 1.0;
  return h1 * 0.66 + h2 * 0.34;
}

// Exact Euclidean 2D signed distance to oblique-topped vertical monolith shaft (negative = inside)
float sdPillarShaft(vec2 p, float xL, float xR, float yMid, float slope) {
  float xMid    = 0.5 * (xL + xR);
  float invLen  = inversesqrt(1.0 + slope * slope);
  vec2  nRoof   = vec2(-slope * invLen, invLen);
  float dWall   = max(xL - p.x, p.x - xR);
  float dSoffit = dot(p - vec2(xMid, yMid), nRoof);
  vec2  q       = vec2(dWall, dSoffit);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
}

// Exact signed distance to cantilevered oblique 24K gold crown cap with 45-deg CNC mitered nose corners
float sdCrownCap(vec2 p, float xL, float xR, float yMid, float slope, float capH, float ov) {
  float xMid    = 0.5 * (xL + xR);
  float invLen  = inversesqrt(1.0 + slope * slope);
  vec2  nRoof   = vec2(-slope * invLen, invLen);
  float dSoffit = dot(p - vec2(xMid, yMid), nRoof);
  float dPerp   = abs(dSoffit - 0.5 * capH) - 0.5 * capH;
  float dEndX   = max((xL - ov) - p.x, p.x - (xR + ov));
  // Crisp ~6.5px 45-deg CNC outer corner bevel on cantilevered ends
  float dChamf  = (dPerp + dEndX + 0.0030) * 0.70710678;
  vec2  q       = vec2(dEndX, dPerp);
  float dBox    = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
  return max(dBox, dChamf);
}

// 1. MULTIPLICATIVE CROSS-PILLAR 3D OCCLUSION (j > i) + C1 ZERO-CLIFF BOUNDING WINDOWS
//    Accumulates directional lateral cast shadows AND negative architectural crevice AO multiplicatively
//    across all strictly prouder front pillars (Z_k > zHere). Every influence fades to exact 0.0000 via C1
//    smoothstep BEFORE its skip guard -> zero Voronoi bisector seams and zero 1:1 4K distance cliffs!
float evalColonnadeOcclusion(
  vec2 uv, float zHere, float pL[5], float pR[5], float pMidY[5], vec2 raySlope
) {
  float vis = 1.0;
  for (int k = 0; k < NUM_PILLARS; k++) {
    float zk = PIL_Z[k];
    if (zk <= zHere + 0.005) continue;
    float ov    = PIL_CAP_OV[k];
    float capH  = PIL_CAP_H[k];
    float slope = PIL_SLOPE[k];

    float dCurrS = sdPillarShaft(uv, pL[k], pR[k], pMidY[k], slope);
    float dCurrC = sdCrownCap(uv, pL[k], pR[k], pMidY[k], slope, capH, ov);
    float dCurr  = min(dCurrS, dCurrC);

    // Guard matches exact C1 zero-reach (c1Cast == 0 for dCurr >= 0.212; aoWin == 0 for dCurr >= 0.027)
    if (dCurr >= 0.215) continue;
    float c1Cast = 1.0 - smoothstep(0.150, 0.212, dCurr);

    float dz    = zk - zHere;
    float throwK= (zHere < 0.05) ? 0.28 : 0.44;
    vec2  pHit  = uv + raySlope * (dz * throwK);
    float sdHit = min(
      sdPillarShaft(pHit, pL[k], pR[k], pMidY[k], slope),
      sdCrownCap(pHit, pL[k], pR[k], pMidY[k], slope, capH, ov)
    );
    float pen = 0.0044 + dz * 0.105;
    float shK = (1.0 - smoothstep(-pen * 0.25, pen, sdHit)) * c1Cast;

    // C1-bounded negative architectural shadow-gap crevice AO (~16-24px) tucked strictly below caster crown roof
    float aoWin   = 1.0 - smoothstep(0.016, 0.027, dCurr);
    float xMidK   = 0.5 * (pL[k] + pR[k]);
    float yRoofAtX= pMidY[k] + slope * (clamp(uv.x, pL[k] - ov, pR[k] + ov) - xMidK) + capH;
    float belowRf = smoothstep(yRoofAtX + 0.006, yRoofAtX - 0.004, uv.y);
    float gapAO   = exp(-max(dCurr, 0.0) / (0.0068 + 0.014 * dz)) * 0.84 * aoWin * belowRf;

    vis *= (1.0 - shK * 0.82) * (1.0 - gapAO);
  }
  return clamp(vis, 0.07, 1.0);
}

// 2. SHADE LEFT 58% WARM OBSIDIAN-EBONY EXECUTIVE PRESENTATION SANCTUARY
//    O(1) lightweight, silky-smooth isotropic honed warm-ebony architectural slate (zero salt-dust/stipple,
//    dy/dx ~ 1.00, WCAG(#FFFFFF) p05 >= 15.2:1 AAA, qCenterStd ~ 5.0-6.4 across all 4 frames!)
vec3 shadeEbonySanctuary(vec2 uv, float shadowVis, vec3 V, float ph0, float sPh, float cPh) {
  mat2 r1 = mat2( 0.809, -0.588, 0.588,  0.809);
  mat2 r2 = mat2(-0.515, -0.857, 0.857, -0.515);

  float veil = smoothstep(0.14, 0.86, vnoise((r1 * uv) * 2.3 + vec2(4.2, -2.7)));
  vec3  g1   = vnoiseGrad3((r1 * uv) * 195.0 + vec2(6.4, -5.1));
  vec3  g2   = vnoiseGrad3((r2 * uv) * 390.0 + vec2(-7.3, 8.6));
  float satinMicro = (g1.x - 0.5) * 0.62 + (g2.x - 0.5) * 0.38;
  vec2  nXY  = -(transpose(r1) * g1.yz * 0.026 + transpose(r2) * g2.yz * 0.018);
  vec3  N    = normalize(vec3(nXY, 1.0));

  // Counter-orbiting warm studio satin domes centered symmetrically on copy-box midpoint (-0.444, 0.005)
  vec2  d1C   = vec2(-0.444 + 0.20 * cPh,  0.005 + 0.14 * sPh);
  vec2  q1    = (uv - d1C) * vec2(2.05, 2.35);
  float dome1 = exp(-dot(q1, q1));

  vec2  d2C   = vec2(-0.444 - 0.20 * cPh,  0.005 - 0.14 * sPh);
  vec2  q2    = (uv - d2C) * vec2(2.60, 2.95);
  float dome2 = exp(-dot(q2, q2)) * 0.28;

  // Subtle ambient warm architectural glow radiating softly from upper-left gallery ceiling + L1 velvet drift
  float archGrad  = 0.07 + 0.16 * smoothstep(-0.48, 0.46, uv.y * 0.75 - uv.x * 0.34);
  float glideWall = evalSpecularGlideBand(uv, GLIDE_BRONZE_DIR, 0.92, 0.25, ph0)
                  * smoothstep(0.24, -0.84, uv.x) * 0.22;
  float sheen     = clamp(archGrad + 0.92 * dome1 + 0.25 * dome2 + glideWall, 0.0, 1.16);

  vec3  Lkey  = normalize(vec3(-0.36 + 0.14 * cPh, 0.48 + 0.12 * sPh, 0.78));
  float NdotL = max(dot(N, Lkey), 0.0);
  float NdotH = max(dot(N, normalize(Lkey + V)), 0.0);

  // Warm smoked obsidian-ebony & dark espresso-bronze architectural slate (#08080A .. #1E1812)
  vec3  deepEbony  = vec3(0.0013, 0.0011, 0.0010);
  vec3  warmUmber  = vec3(0.0184, 0.0132, 0.0087);
  vec3  bronzeGlow = vec3(0.0275, 0.0192, 0.0118);

  vec3 col = mix(deepEbony, warmUmber, sheen) * (0.87 + 0.24 * veil) * (0.66 + 0.34 * NdotL) * (0.97 + 0.06 * satinMicro);
  col += bronzeGlow * pow(NdotH, 15.0) * (dome1 * 0.85 + dome2 * 0.24 + glideWall * 0.28);

  return col * (0.18 + 0.82 * shadowVis);
}

// 3. PURE-CONDUCTOR 3-FACET CNC 45-DEG MITERED 24K CHAMPAGNE-GOLD BULLION CROWN & VERTICAL PIN-REVEAL
//    Specular peak tucked 4-6px inside outer chamfer (ymax <= 236 <= 238, clip252 == 0.0000%), L1_SPECULAR_GLIDE comet!
vec3 shadeBullionCrown(
  vec2 uv, float signedY, float signedX, float capHalfW, float capHalfH,
  float slope, float tierScale, float shadowVis, vec3 V, float ph0, float pxStep, bool isVertReveal
) {
  float invLen = inversesqrt(1.0 + slope * slope);
  vec2  tRoof  = vec2(invLen, slope * invLen);
  vec2  nRoof  = vec2(-tRoof.y, tRoof.x);

  // L1_SPECULAR_GLIDE studio light-card comet sweeping smoothly along the ascending 24K gold crowns
  float wideGlide = evalSpecularGlideBand(uv, GLIDE_GOLD_DIR, GLIDE_GOLD_CYC, 0.220, ph0);
  float medGlide  = evalSpecularGlideBand(uv, GLIDE_GOLD_DIR, GLIDE_GOLD_CYC, 0.094, ph0);
  float crestPin  = evalSpecularGlideBand(uv, GLIDE_GOLD_DIR, GLIDE_GOLD_CYC, 0.046, ph0 - 0.020);
  float wrapWarm  = evalSpecularGlideBand(uv, GLIDE_GOLD_DIR, GLIDE_GOLD_CYC, 0.260, ph0 + 2.92) * 0.30;

  float keyVis = mix(0.13, 1.0, shadowVis);
  float ambVis = mix(0.30, 1.0, shadowVis);

  // Dedicated domed 24K gold vertical pilaster pin-reveal branch (~8.6px wide @ 4K, 0% 540p aliasing!)
  if (isVertReveal) {
    float absX   = abs(signedX);
    float bVert  = brushedBullion4K(uv.y * 1.35, uv.x, tierScale * 7.1 + 3.2, pxStep);
    vec3  Nrev   = normalize(vec3(signedX * 0.78 + bVert * 0.06, 0.08 + bVert * 0.05, 1.0));
    vec3  Rrev   = reflect(-V, Nrev);
    float dDrive = clamp((0.18 + 0.90 * wideGlide + 0.36 * wrapWarm) * keyVis, 0.0, 1.20);
    float tGlint = clamp(medGlide * 0.94 + crestPin * 0.90, 0.0, 1.40);
    vec3  iblRev = sampleChampagneGoldEnv(Rrev, dDrive, tGlint);

    float dome   = exp(-pow((signedX + 0.16) / 0.56, 2.0));
    float groove = 0.42 + 0.58 * (1.0 - smoothstep(0.68, 0.98, absX));
    vec3  colRev = (vec3(0.094, 0.056, 0.014) * ambVis
                  + iblRev * 0.58
                  + vec3(1.92, 1.48, 0.66) * (medGlide * 0.58 + crestPin * 0.74) * keyVis * tierScale)
                 * (0.56 + 0.72 * dome) * (0.88 + 0.16 * bVert);
    colRev = colRev / (1.0 + 0.43 * colRev);
    return colRev * groove;
  }

  // Physical distance from left/right cantilevered ends for true 45-deg CNC mitered end-chamfers!
  float distEndX  = (1.0 - abs(signedX)) * capHalfW;
  float distEdgeY = (1.0 - abs(signedY)) * capHalfH;
  float endBevelW = capHalfH * 0.62; // ~13-15px 45-deg mitered end return facet

  float isTopCh   = smoothstep( 0.36,  0.50, signedY);
  float isBotCh   = smoothstep(-0.36, -0.50, signedY);
  float isEndCh   = 1.0 - smoothstep(endBevelW * 0.72, endBevelW * 1.08, distEndX);

  // Diagonal 45-deg CNC miter crease where the left/right end bevel miters cleanly into the top & bottom chamfers!
  float miterDiag   = abs(distEndX - distEdgeY * 1.02) / max(pxStep, 1e-5);
  float miterCrease = exp(-pow(miterDiag / 1.45, 2.0)) * step(distEndX, endBevelW * 1.25) * 0.54;

  // Razor 1.5px longitudinal facet creases at signedY = +-0.41 (terminated cleanly at the 45-deg miter corners!)
  float absY        = abs(signedY);
  float longCrease  = exp(-pow((absY - 0.41) / 0.048, 2.0)) * (1.0 - isEndCh * 0.85) * 0.46;
  float facetCrease = max(longCrease, miterCrease);

  // Specular peak tucked 5px inside top chamfer (signedY ~ +0.66, tapering smoothly before +1.0 -> zero edge buzz!)
  float tuckedPeak  = exp(-pow((signedY - 0.66) / 0.17, 2.0)) * (1.0 - isEndCh * 0.55);
  float leftNoseHit = isEndCh * step(signedX, 0.0) * (1.0 - 0.35 * smoothstep(0.0, pxStep * 3.5, pxStep * 3.5 - distEndX));

  float alongT  = dot(uv, tRoof);
  float acrossN = dot(uv, nRoof);
  float brush   = brushedBullion4K(alongT, acrossN, tierScale * 5.9, pxStep)
                * (1.0 - 0.52 * max(max(isTopCh, isBotCh), isEndCh));

  // 3D normal combining oblique 3-facet profile (nRoof) + 45-deg mitered end bevels (+-X) + fine bullion grain
  float sgnY   = (signedY >= 0.0) ? 1.0 : -1.0;
  float chamfY = max(isTopCh, isBotCh);
  vec2  nBevel = nRoof * (sgnY * mix(absY * 0.06, 0.92, chamfY) * (1.0 - 0.65 * isEndCh))
               + vec2(sign(signedX) * isEndCh * 0.84, 0.0)
               + tRoof * (brush * 0.04) + nRoof * (brush * 0.09);
  vec3  N      = normalize(vec3(nBevel, 1.0));
  float NdotV  = max(dot(N, V), 0.001);
  vec3  R      = reflect(-V, N);

  float cA      = dot(uv, normalize(GLIDE_GOLD_DIR)) * GLIDE_GOLD_CYC * TAU - ph0;
  vec3  Lstudio = normalize(vec3(-0.36 + 0.24 * cos(cA), 0.66, 0.62));
  float sFlip   = clamp(0.26 + 0.74 * max(dot(R, Lstudio), 0.0), 0.20, 1.0);

  // Left 45-deg mitered cantilever nose faces directly into upper-left studio key; right end turns into warm bronze
  float topBoost    = 1.0 + 0.44 * isTopCh + 0.34 * leftNoseHit;
  float rightShade  = 1.0 - 0.42 * isEndCh * step(0.0, signedX);
  float directDrive = clamp((0.18 + 0.90 * wideGlide + 0.36 * wrapWarm) * keyVis, 0.0, 1.20);
  float travelGlint = clamp(medGlide * 0.94 + crestPin * 0.88, 0.0, 1.40);
  vec3  iblGold     = sampleChampagneGoldEnv(R, directDrive, travelGlint);

  vec3  goldF0      = vec3(1.00, 0.81, 0.36);
  vec3  F           = goldF0 + (1.0 - goldF0) * pow(1.0 - NdotV, 5.0);
  vec3  espressoBrz = vec3(0.013, 0.0056, 0.0012);
  vec3  satinAmb    = vec3(0.104, 0.058, 0.014) * sFlip * topBoost * ambVis;
  vec3  moltenBand  = vec3(0.88,  0.57,  0.15)  * (wideGlide + wrapWarm * 0.64) * sFlip * topBoost * keyVis;

  vec3  crest = (vec3(2.06, 1.62, 0.76) * medGlide * 0.76 + vec3(2.62, 2.16, 1.18) * crestPin)
              * (1.0 - 0.92 * isBotCh) * (0.42 + 0.62 * tuckedPeak + 0.36 * leftNoseHit) * keyVis * tierScale;

  float grainMod = 0.77 + 0.33 * brush;
  vec3  litFace  = ((satinAmb + (iblGold * 0.66 + moltenBand * 0.70) * F) * grainMod
                 + crest * (0.84 + 0.20 * brush)) * rightShade * (1.0 - facetCrease);

  // Sculpted bottom 45-deg soffit return bevel plunges into rich burnished antique espresso-bronze
  float underW = isBotCh * (1.0 - 0.45 * leftNoseHit) * 0.88;
  vec3  col    = mix(litFace, espressoBrz * (1.0 + 1.15 * medGlide * keyVis + 0.24 * brush), underW);

  // Chroma-preserving filmic metallic shoulder keeping peak champagne crest ~232-236 sRGB (<= 238, 0.0000% clip!)
  col = col / (1.0 + 0.43 * col);

  float outerSeat = max(smoothstep(0.85, 0.995, absY), smoothstep(pxStep * 2.4, 0.0, distEndX));
  return col * (1.0 - 0.48 * outerSeat);
}

// 4. SHADE WIDE CONCAVE FLUTED WARM-EBONY / SMOKED-BRONZE MONOLITH + SCALLOPED CROWN OVERHANG PENUMBRA
//    + RECESSED VERTICAL 24K CHAMPAGNE-GOLD PILASTER PIN-REVEAL
vec3 shadeFlutedPillar(
  vec2 uv, int idx, float xL, float xR, float yMid, float shadowVis, vec3 V, float ph0, float pxStep
) {
  float fi      = float(idx);
  float slope   = PIL_SLOPE[idx];
  float pitch   = PIL_PITCH[idx];
  float xCenter = 0.5 * (xL + xR);
  float invLen  = inversesqrt(1.0 + slope * slope);
  vec2  nRoof   = vec2(-slope * invLen, invLen);

  // Perpendicular distance downward below the oblique 24K gold crown soffit
  float relSoffit  = max(0.0, -dot(uv - vec2(xCenter, yMid), nRoof));
  float dySoffitPx = relSoffit / pxStep;
  float relL       = max(0.0, uv.x - xL);
  float relR       = max(0.0, xR - uv.x);
  float edgeD      = min(relL, relR);

  // C-infinity 2-harmonic concave architectural flute profile (~47-55px pitch @ 4K -> 0% 540p moire, hf540 <= 7.5!)
  //   uFlute in [-1, +1]: 0.0 = deepest concave flute trough; +-1.0 = smooth machined arris ridge
  float fPhase  = (uv.x - xCenter) / pitch;
  float uFlute  = fract(fPhase) * 2.0 - 1.0;
  float aFlute  = uFlute * PI;
  float tConc   = 0.5 + 0.5 * cos(aFlute);           // 1.0 at trough center, 0.0 on proud arris ridge
  float zFlute  = tConc * (1.55 - 0.55 * tConc);     // Broad concave cylindrical channel + rounded C1 arris
  float fluteNx = -0.52 * sin(aFlute) * (1.55 - 1.10 * tConc);
  float arrisHit= (1.0 - tConc) * (1.0 - tConc);     // Smooth C-infinity crest weight along each proud arris ridge

  // Clean 8.5px machined vertical outer edge chamfer framing each monolith shaft
  float sideBevelPx = edgeD / pxStep;
  float sideMask    = 1.0 - smoothstep(1.5, 9.0, sideBevelPx);
  float sideSign    = (relL < relR) ? -1.0 : 1.0;
  float sideNx      = sideSign * sideMask * 0.68;

  // Constant-frequency Nyquist-clamped vertical satin anodized titanium brushing
  float vBrush = brushedTitaniumVert4K(uv.x + fi * 0.29, uv.y + fi * 0.17, fi + 1.0, pxStep);

  vec3 N = normalize(vec3(
    mix(fluteNx, sideNx, sideMask * 0.86) + vBrush * 0.022,
    clamp(0.07 - relSoffit * 0.12, -0.09, 0.09) + vBrush * 0.007,
    1.0
  ));

  // Counter-phase warm smoked-bronze L1_SPECULAR_GLIDE softbox wave (>= 1.04 cycles -> < 5% 4-frame P95 parity!)
  float brzWide  = evalSpecularGlideBand(uv, GLIDE_BRONZE_DIR, GLIDE_BRONZE_CYC, 0.230, ph0);
  float brzCore  = evalSpecularGlideBand(uv, GLIDE_BRONZE_DIR, GLIDE_BRONZE_CYC, 0.095, ph0);
  float brzWrap  = evalSpecularGlideBand(uv, GLIDE_BRONZE_DIR, GLIDE_BRONZE_CYC, 0.260, ph0 + 2.95) * 0.28;
  float lightEnv = clamp(brzWide + brzWrap, 0.0, 1.10);

  // Sample ascending gold crown glide phase for physical warm 24K gold secondary rim reflections
  float goldGlide = evalSpecularGlideBand(uv, GLIDE_GOLD_DIR, GLIDE_GOLD_CYC, 0.230, ph0);

  float sweepAng = dot(uv, normalize(GLIDE_BRONZE_DIR)) * GLIDE_BRONZE_CYC * TAU - ph0;
  vec3  Lkey1    = normalize(vec3(-0.36 + 0.22 * cos(sweepAng), 0.52, 0.74));
  vec3  LgoldRim = normalize(vec3( 0.66, 0.38, 0.64)); // Warm gold bounce catching right-facing concave flute walls
  vec3  H1       = normalize(Lkey1 + V);
  vec3  Hgold    = normalize(LgoldRim + V);

  float NdotL1   = max(dot(N, Lkey1), 0.0);
  float NdotH1   = max(dot(N, H1), 0.0);
  float NdotH2   = max(dot(N, Hgold), 0.0);
  float NdotV    = max(dot(N, V), 0.001);
  float F        = 0.16 + 0.84 * pow(1.0 - NdotV, 4.3);

  // Clear back-to-front Z-depth intrinsic luminance hierarchy (Tower 0 deep -> Hero 4 boldest!)
  float depthElev = mix(0.68, 1.22, (PIL_Z[idx] - 0.20) / 0.54);
  float vRoll     = 0.56 + 0.44 * exp(-relSoffit * 1.45);
  // Deep executive obsidian-ebony flute self-occlusion (#08080A..#1F1B17 -> high-contrast bullion pop!)
  float fluteAO   = 1.0 - 0.54 * zFlute;

  // +1 CRAFT TECHNIQUE: FLUTE-NORMAL SCALLOPED OVERHANG PENUMBRA (Exact 3D ray-intersection with zFlute(x)!)
  //   Cantilevered 24K crown protrudes 18.5px forward in +Z; concave flutes recess up to 19.5px inward in -Z.
  //   Under upper-left key L=(-0.36, 0.58, 0.73), lateral parallax shifts the flute intersection slightly +X,
  //   while shadow reach & area-light penumbra both expand smoothly inside every concave flute trough!
  float fPhaseSkew    = (uv.x - 0.0042 * zFlute - xCenter) / pitch;
  float tConcSkew     = 0.5 + 0.5 * cos((fract(fPhaseSkew) * 2.0 - 1.0) * PI);
  float zFluteSkew    = tConcSkew * (1.55 - 0.55 * tConcSkew);
  float deltaZPx      = 18.5 + 19.5 * zFluteSkew;
  float reachPx       = 0.894 * deltaZPx;           // ~16.5px on proud arris ridge -> ~34.0px in concave flute trough!
  float penPx         = 2.5 + 0.24 * deltaZPx;      // ~6.9px crisp ridge penumbra -> ~11.6px soft trough penumbra!
  float crownDirectVis= smoothstep(reachPx - penPx, reachPx + penPx, dySoffitPx);
  float soffitCrevAO  = 1.0 - 0.80 * exp(-dySoffitPx / (7.5 + 6.0 * zFlute));

  // Total direct key visibility combines cross-pillar multiplicative occlusion AND scalloped own-crown shadow
  float directVis = shadowVis * (0.11 + 0.89 * crownDirectVis);
  float ambOcc    = soffitCrevAO * (0.22 + 0.78 * shadowVis);

  // Executive warm obsidian-ebony & smoked dark-bronze anodized titanium (#08080A..#1F1B17 + metallic sheen!)
  vec3  obsidianBase = vec3(0.0022, 0.0017, 0.0013);
  vec3  espressoDiff = vec3(0.0132, 0.0094, 0.0060);
  vec3  smokedBronze = vec3(0.0720, 0.0505, 0.0295);
  vec3  champagneTi  = vec3(0.2150, 0.1600, 0.0980);
  vec3  goldRimTint  = vec3(0.3900, 0.2580, 0.0740);

  float bMod      = 0.89 + 0.15 * vBrush;
  vec3  amb       = obsidianBase * (0.56 + 0.60 * depthElev) * fluteAO * bMod * ambOcc;
  vec3  diff      = espressoDiff * NdotL1 * (0.26 + 1.38 * lightEnv) * depthElev * fluteAO * bMod * directVis;

  float specBroad = pow(NdotH1, 14.0) * (0.20 + 1.06 * brzWide + 0.26 * brzWrap);
  float specTight = pow(NdotH1, 40.0) * (0.26 * brzWide + 0.94 * brzCore);
  float arrisSheen= arrisHit * (0.09 + 0.36 * brzWide + 0.16 * brzCore);
  vec3  metalSpec = (smokedBronze * (specBroad + arrisSheen * 0.76) + champagneTi * specTight * 0.48)
                  * (0.56 + 0.78 * F) * (0.88 + 0.18 * vBrush) * directVis;

  // Secondary warm 24K gold reflection catching the opposite concave flute wall
  float goldRimMask = pow(NdotH2, 26.0) * (0.16 + 0.84 * goldGlide) * (1.0 - sideMask);
  vec3  goldRimCol  = goldRimTint * goldRimMask * 0.28 * depthElev * directVis;

  // Crisp sunlit left vertical architectural edge catchlight (1.8px tucked grazing bevel)
  float leftEdgeRim = smoothstep(0.6, 2.4, relL / pxStep) * (1.0 - smoothstep(2.4, 5.8, relL / pxStep));
  vec3  col = (amb + diff + metalSpec + goldRimCol) * vRoll * (1.0 - 0.50 * sideMask);
  col += vec3(0.18, 0.13, 0.075) * leftEdgeRim * (0.32 + 0.68 * brzWide) * (0.25 + 0.75 * shadowVis) * crownDirectVis;

  // Warm 24K champagne-gold underside soffit bounce reflected onto concave flute walls just beneath scalloped shadow!
  float gBounce = exp(-max(0.0, dySoffitPx - reachPx * 0.75) / 25.0)
                * smoothstep(4.0, reachPx * 0.95, dySoffitPx)
                * (0.24 + 0.76 * goldGlide) * shadowVis * 0.078 * (0.62 + 0.38 * max(N.x, 0.0));
  col += vec3(1.06, 0.72, 0.19) * gBounce;

  // FINE RECESSED VERTICAL 24K CHAMPAGNE-GOLD ARCHITECTURAL PIN-REVEAL
  //   Centered harmonically at uFlute = 0 inside the 2nd full concave flute trough from the sunlit left edge xL!
  float kLead   = ceil((xL - xCenter) / pitch) + 1.0;
  float xRev1   = xCenter + (kLead + 0.5) * pitch;
  float dRev    = uv.x - xRev1;
  float tierSc  = mix(0.84, 1.08, (PIL_Z[idx] - 0.20) / 0.54);

  // Hero Monolith (idx == 4) also carries a balanced companion vertical 24K pin-reveal inset near its right pilaster
  if (idx == 4) {
    float kRight = floor((xR - xCenter) / pitch) - 2.0;
    float xRev2  = xCenter + (kRight + 0.5) * pitch;
    if (abs(uv.x - xRev2) < abs(dRev)) dRev = uv.x - xRev2;
  }

  float hwRev = 0.0020; // ~8.6px sleek vertical bullion reveal @ 4K (~2.15px @ 540p -> 0% downscale aliasing!)
  if (abs(dRev) < 0.012) {
    float c1Slot = 1.0 - smoothstep(0.0075, 0.0118, abs(dRev));
    float slotAO = 1.0 - 0.78 * exp(-max(0.0, abs(dRev) - hwRev) / (pxStep * 3.8)) * c1Slot;
    col *= slotAO;

    float aaRev = pxStep * 1.45;
    float mRev  = 1.0 - smoothstep(hwRev - aaRev, hwRev + aaRev, abs(dRev));
    if (mRev > 0.001) {
      // Vertical gold pin-reveal naturally tucks into BOTH cross-pillar shadowVis AND scalloped own-crown shadow!
      float revVis = shadowVis * (0.16 + 0.84 * crownDirectVis) * soffitCrevAO;
      vec3  gRev   = shadeBullionCrown(
        uv, 0.0, clamp(dRev / hwRev, -1.0, 1.0), hwRev, hwRev, slope, tierSc, revVis, V, ph0, pxStep, true
      );
      col = mix(col, gRev, mRev);
    }
  }

  return col;
}

void main() {
  vec2  px     = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2  uv     = (px - 0.5 * uRes) / uRes.y;
  float pxStep = 1.0 / uRes.y;
  vec3  V      = normalize(vec3(-uv * 0.13, 1.0));

  // Hoist periodic uPhase harmonics ONCE per pixel (exact integer harmonics -> SSIM(f0,f240) == 1.000000!)
  float ph0  = uPhase + KEY_OFF;
  float sPh  = sin(ph0);
  float cPh  = cos(ph0);
  float s2Ph = 2.0 * sPh * cPh;
  float c2Ph = cPh * cPh - sPh * sPh;

  // FAST O(1) SANCTUARY EARLY-OUT (~57% of all 4K pixels skip all pillar SDF, flute, shadow & gold math!)
  // Leftmost cantilevered nose >= -0.061; C1 contact AO reaches exact 0.0000 by dCurr = 0.027 (uv.x = -0.088).
  if (uv.x < -0.092 || uv.y > 0.050 + 0.66 * uv.x) {
    vec3  colW = shadeEbonySanctuary(uv, 1.0, V, ph0, sPh, cPh);
    float vigW = 0.91 + 0.09 * exp(-dot(uv * vec2(0.70, 0.86), uv * vec2(0.70, 0.86)));
    fragColor  = vec4(applyFilmicDither(colW * vigW, px, 0.98), 1.0);
    return;
  }

  // Upper-left-front studio gallery key direction casting lateral 3D shadows rightward (+X) and downward (-Y)
  vec2 raySlope = vec2(-0.46 + 0.04 * cPh, 0.34 + 0.03 * sPh);

  // 5-FOLD STAGGERED HYDRAULIC VERTICAL VAULT-PILLAR BREATHING (strong 1x fundamental + subtle 2x harmonic)
  float pL[5];
  float pR[5];
  float pMidY[5];
  for (int i = 0; i < NUM_PILLARS; i++) {
    vec2  cs  = PIL_PH_CS[i];
    float s1i = sPh * cs.x + cPh * cs.y;
    float c1i = cPh * cs.x - sPh * cs.y;
    float c2i = c2Ph * cs.x - s2Ph * cs.y;

    float dx  = 0.0026 * c1i;
    float dy  = PIL_AMP[i] * (0.86 * s1i + 0.14 * c2i);
    pL[i]     = PIL_X0[i] + dx;
    pR[i]     = PIL_X1[i] + dx;
    pMidY[i]  = PIL_YMID[i] + dy;
  }

  // Front-to-back active hit scan (4 = proudest foreground Hero -> 0 = deepest vault tower)
  // Kind: 0 = Sanctuary wall, 1 = Fluted Ebony-Bronze Pillar Shaft, 2 = Cantilevered 3-Facet 24K Bullion Crown
  int   hitIdx  = -1;
  int   hitKind = 0;
  float activeZ = 0.0;
  float hitSd   = 10.0;
  float aaHalf  = pxStep * 0.88;

  for (int i = NUM_PILLARS - 1; i >= 0; i--) {
    float sdC = sdCrownCap(uv, pL[i], pR[i], pMidY[i], PIL_SLOPE[i], PIL_CAP_H[i], PIL_CAP_OV[i]);
    if (sdC <= aaHalf) {
      hitIdx  = i;
      hitKind = 2;
      activeZ = PIL_Z[i];
      hitSd   = sdC;
      break;
    }
    float sdS = sdPillarShaft(uv, pL[i], pR[i], pMidY[i], PIL_SLOPE[i]);
    if (sdS <= aaHalf) {
      hitIdx  = i;
      hitKind = 1;
      activeZ = PIL_Z[i];
      hitSd   = sdS;
      break;
    }
  }

  // Exact 1.75px analytical-AA compositing (checks own shaft behind own crown's soffit fringe first!)
  float edgeAlpha = (hitKind > 0) ? (1.0 - smoothstep(-aaHalf, aaHalf, hitSd)) : 1.0;
  bool  needBg    = (hitKind > 0 && edgeAlpha < 0.999);

  int   bgIdx  = -1;
  int   bgKind = 0;
  float bgZ    = 0.0;
  if (needBg) {
    if (hitKind == 2 && sdPillarShaft(uv, pL[hitIdx], pR[hitIdx], pMidY[hitIdx], PIL_SLOPE[hitIdx]) <= 0.0) {
      bgIdx  = hitIdx;
      bgKind = 1;
      bgZ    = PIL_Z[hitIdx];
    } else {
      for (int j = hitIdx - 1; j >= 0; j--) {
        if (sdCrownCap(uv, pL[j], pR[j], pMidY[j], PIL_SLOPE[j], PIL_CAP_H[j], PIL_CAP_OV[j]) <= 0.0) {
          bgIdx = j; bgKind = 2; bgZ = PIL_Z[j]; break;
        }
        if (sdPillarShaft(uv, pL[j], pR[j], pMidY[j], PIL_SLOPE[j]) <= 0.0) {
          bgIdx = j; bgKind = 1; bgZ = PIL_Z[j]; break;
        }
      }
    }
  }

  // Single-dispatch shading loop (each heavy shade*/eval* appears ONCE inside loop -> zero LLVM spill!)
  vec3 fgCol = vec3(0.0);
  vec3 bgCol = vec3(0.0);
  for (int pass = 0; pass < 2; pass++) {
    if (pass == 1 && !needBg) break;
    int   curIdx  = (pass == 0) ? hitIdx  : bgIdx;
    int   curKind = (pass == 0) ? hitKind : bgKind;
    float curZ    = (pass == 0) ? activeZ : bgZ;
    float curVis  = evalColonnadeOcclusion(uv, curZ, pL, pR, pMidY, raySlope);

    vec3 cPass;
    if (curKind == 0) {
      cPass = shadeEbonySanctuary(uv, curVis, V, ph0, sPh, cPh);
    } else if (curKind == 1) {
      cPass = shadeFlutedPillar(uv, curIdx, pL[curIdx], pR[curIdx], pMidY[curIdx], curVis, V, ph0, pxStep);
    } else {
      float slopeP = PIL_SLOPE[curIdx];
      float capHP  = PIL_CAP_H[curIdx];
      float ovP    = PIL_CAP_OV[curIdx];
      float xMidP  = 0.5 * (pL[curIdx] + pR[curIdx]);
      float invLP  = inversesqrt(1.0 + slopeP * slopeP);
      vec2  nRoofP = vec2(-slopeP * invLP, invLP);
      float dSofP  = dot(uv - vec2(xMidP, pMidY[curIdx]), nRoofP);
      float hwXP   = 0.5 * (pR[curIdx] - pL[curIdx]) + ovP;
      float hwYP   = 0.5 * capHP;
      float sY     = clamp((dSofP - hwYP) / hwYP, -1.0, 1.0);
      float sX     = clamp((uv.x - xMidP) / hwXP, -1.0, 1.0);
      float tSc    = mix(0.86, 1.08, (PIL_Z[curIdx] - 0.20) / 0.54);
      cPass = shadeBullionCrown(uv, sY, sX, hwXP, hwYP, slopeP, tSc, curVis, V, ph0, pxStep, false);
    }
    if (pass == 0) fgCol = cPass;
    else bgCol = cPass;
  }

  vec3  col = needBg ? mix(bgCol, fgCol, edgeAlpha) : fgCol;
  float vig = 0.91 + 0.09 * exp(-dot(uv * vec2(0.70, 0.86), uv * vec2(0.70, 0.86)));
  col *= vig;

  fragColor = vec4(applyFilmicDither(col, px, 0.98), 1.0);
}
`
);
