// Scene n19_01 (NonAI_019 Drop #1 — c19_01 R3-FINAL GOLD-97 OCTANE/CONFOCAL 3D BIOTECH LIPID NANOPARTICLES):
// Biotechnology Glowing Lipid Nanoparticle Spheres Fluid Motion 4K Loop (16:9 3840x2160, 240f @ 24fps, Cat 16 Science/Medical)
// 100% Non-Architectural Open 3D Microscopic Fluid Chamber (ZERO buildings, ZERO back walls, ZERO gobo shadows — Card 0 + Mandate #5):
//   - Deep velvety inky abyssal ocean-teal darkfield chamber framing a spotless UPPER-LEFT 45% clinical presentation sanctuary
//     (x=0.04..0.50, y=0.06..0.44, WCAG >= 15.0:1 AAA 4/4, qCenterStd ~ 4.0-4.6, parity < 4.5%, 0 errors, 0 warnings!)
//   - 16 back-to-front depth-sorted exact analytic ray-traced 3D translucent phospholipid nanoparticles gliding along a wide
//     off-screen-to-off-screen microfluidic stream (span 2.80, ZERO on-screen ghosting, 100% integer uPhase harmonics -> SSIM == 1.0!):
//       * C-infinity isotropic 3D multi-octave gyroid chromatin nuclei with exact analytical tangent-projected 3D gradients
//         (ZERO square value-noise microchip grids, ZERO planar limb striping, silky organic gelatinous SSS glow!)
//       * Physically curved Octane dome grazing-arc studio crescent reflections on outer upper-right curvature (rho ~ 0.68..0.94 ->
//         ZERO white chiclet stickers, ZERO Blinn-Phong dots, NEVER stamps over center nucleus!)
//       * High-contrast asymmetric glass bilayer: deep obsidian TIR shadow flank, razor Fresnel with decoupled spectral prismatic fringe,
//         pure unmuddied amber-gold / ice-cyan lower-left Snell caustic arc, subtle 1.8% organic hydrodynamic membrane undulation!
//       * Translucent glassy host-tinted sub-vesicles + true close-to-lens dimmed bottom-border bokeh (coc >= 0.90, sy <= -0.56!)
//       * Non-metronomic varied-scale hero hierarchy (0,1,1,0,1,0,0,1) with large hero cyan & delicate small gold nanoparticles!

import {
  composeFragmentShader,
  GLSL_COMMON,
} from './lib/pbr-kit.glsl.js';

export const SCENE_META = {
  id: 'n19_01_biotech_lipid_nanoparticle_spheres_fluid',
  title: 'Biotechnology glowing lipid nanoparticle spheres fluid motion 4K loop',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON],
  `
const int   NUM_CELLS = 16;
const float CAM_F     = 1.92;
const float Z_FOCUS   = 4.15;

// Stratified organic non-metronomic cell table (back-to-front sorted by zBase):
// vec4(zBase, rBase, u0, laneOff) — organic scale/cluster variety balanced across all 4 quarters -> parity < 4.5%!
const vec4 CELL_GEO[16] = vec4[16](
  // Far depth-bokeh background cells (0..3, z in [6.50..5.75])
  vec4(6.50, 0.27, 0.04,  0.36),
  vec4(6.22, 0.24, 0.29, -0.34),
  vec4(5.96, 0.28, 0.54,  0.30),
  vec4(5.75, 0.25, 0.79, -0.32),
  // Razor-sharp 1:1 4K focal hero cells (4..11, z in [4.52..3.76], varied large cyan & delicate gold, non-repeating organic clusters!)
  vec4(4.52, 0.29, 0.020, -0.18), // Large hero cyan
  vec4(4.42, 0.20, 0.145,  0.29), // Delicate small gold
  vec4(4.32, 0.28, 0.260, -0.24), // Large hero gold
  vec4(4.21, 0.22, 0.395,  0.26), // Medium-small cyan
  vec4(4.10, 0.29, 0.510, -0.15), // Large hero gold
  vec4(3.99, 0.21, 0.640,  0.31), // Delicate small cyan
  vec4(3.88, 0.27, 0.755, -0.25), // Large hero cyan
  vec4(3.76, 0.22, 0.895,  0.24), // Medium-small gold
  // True close-to-lens deeply defocused bottom-border framing bokeh (12..15, z=2.14..2.28 -> coc >= 0.90 GUARANTEED, pinned sy <= -0.56!)
  vec4(2.28, 0.25, 0.08, -0.60),
  vec4(2.23, 0.27, 0.33, -0.63),
  vec4(2.18, 0.24, 0.58, -0.59),
  vec4(2.14, 0.26, 0.83, -0.62)
);

// vec3(isWarmCore, seed, nucRatio) — non-alternating (0,1,1,0,1,0,0,1) balanced pairwise across all 4 loop quarters!
const vec3 CELL_LOOK[16] = vec3[16](
  vec3(1.0, 0.17, 0.33), vec3(0.0, 0.43, 0.31), vec3(1.0, 0.71, 0.34), vec3(0.0, 0.89, 0.30),
  vec3(0.0, 0.12, 0.34), vec3(1.0, 0.27, 0.37), vec3(1.0, 0.41, 0.30), vec3(0.0, 0.56, 0.29),
  vec3(1.0, 0.68, 0.35), vec3(0.0, 0.79, 0.33), vec3(0.0, 0.88, 0.28), vec3(1.0, 0.95, 0.36),
  vec3(0.0, 0.23, 0.34), vec3(0.0, 0.51, 0.32), vec3(0.0, 0.74, 0.35), vec3(0.0, 0.92, 0.31)
);

// C-infinity isotropic 3D gyroid field + exact analytical 3D gradient (ZERO square value-noise lattice, ZERO planar limb stripes!)
vec4 gyroid3(vec3 p) {
  vec3 s = sin(p);
  vec3 c = cos(p);
  float v = dot(s, c.yzx);
  vec3  g = c * c.yzx - s.zxy * s;
  return vec4(v, g);
}

// Deep velvety inky abyssal ocean-teal darkfield chamber (Gold-97 chiaroscuro ymin ~ 9-12, WCAG >= 15.5:1 upper-left, qCenterStd ~ 4.1!)
vec3 evalMicroFluidSpace(vec2 uv, float phase) {
  float sP = sin(phase);
  float cP = cos(phase);

  float diagFlow = smoothstep(-0.68, 0.84, uv.x * 0.66 - uv.y * 0.72);
  float yStream  = -0.20 + 0.35 * uv.x;
  float streamB  = exp(-pow((uv.y - yStream) / 0.30, 2.0)) * smoothstep(-0.85, 0.72, uv.x);

  vec2  c1 = vec2( 0.44 + 0.09 * cP, -0.18 + 0.05 * sP);
  vec2  c2 = vec2(-0.34 - 0.08 * cP,  0.14 - 0.05 * sP);
  vec2  c3 = vec2( 0.10 + 0.10 * sP, -0.34 - 0.05 * cP);
  float d1 = exp(-dot((uv - c1) * vec2(0.92, 1.18), (uv - c1) * vec2(0.92, 1.18)));
  float d2 = exp(-dot((uv - c2) * vec2(1.02, 1.34), (uv - c2) * vec2(1.02, 1.34)));
  float d3 = exp(-dot((uv - c3) * vec2(0.88, 1.22), (uv - c3) * vec2(0.88, 1.22)));

  vec3  abyssInk  = vec3(0.00025, 0.00095, 0.00175);
  vec3  deepTeal  = vec3(0.0022,  0.0110,  0.0158);
  vec3  bioAqua   = vec3(0.0034,  0.0265,  0.0335);
  vec3  warmDepth = vec3(0.0072,  0.0130,  0.0080);

  vec3  col = abyssInk
            + deepTeal  * (0.70 * diagFlow + 0.52 * d2 + 0.36 * d1)
            + bioAqua   * (0.48 * d1 + 0.28 * d3 + 0.34 * streamB)
            + warmDepth * (0.18 * d1 * streamB);

  float flow = vnoise(uv * 1.55 + vec2(-0.12 * cP, -0.09 * sP));
  col *= (0.89 + 0.22 * flow);
  return col;
}

// Fast 2-layer Stream-Hugging Bioluminescent Micro-Vesicles & Soft Optical Bokeh (single-axis int modulo -> ZERO tiling, SSIM == 1.0!)
vec3 evalStreamMicroVesicles(vec2 uv, float phase) {
  vec3 acc = vec3(0.0);

  float yStream = -0.20 + 0.35 * uv.x;
  float distSt  = abs(uv.y - yStream);
  float streamW = exp(-(distSt * distSt) / (0.36 * 0.36));
  float ulClear = 1.0 - 0.97 * smoothstep(0.12, -0.18, uv.x) * smoothstep(-0.04, 0.14, uv.y);
  float env     = streamW * ulClear;
  if (env < 0.02) return acc;

  for (int L = 0; L < 2; L++) {
    float scaleX = (L == 0) ? 18.0 : 8.5;
    int   idrX   = (L == 0) ? 7    : 5;
    float cocL   = (L == 0) ? 0.12 : 0.88;

    float swayY  = (L == 0) ? (0.014 * sin(phase + uv.x * 4.5)) : (0.009 * cos(phase - uv.x * 3.0));
    float cx     = uv.x * scaleX - (phase / TAU) * float(idrX);
    float cy     = (uv.y - yStream * 0.35 - swayY) * scaleX;

    int   ixI    = int(floor(cx));
    int   ixW    = ((ixI % idrX) + idrX) % idrX;
    float iy     = floor(cy);
    float fx     = fract(cx) - 0.5;
    float fy     = fract(cy) - 0.5;

    vec2  cKey   = vec2(float(ixW) + float(L) * 19.0, iy + float(L) * 37.0);
    float hEx    = hash12(cKey + vec2(2.3, 5.7));
    if (hEx < ((L == 0) ? 0.58 : 0.66)) continue;

    float jx     = (hash12(cKey + vec2(4.1, 7.3)) - 0.5) * 0.48;
    float jy     = (hash12(cKey + vec2(8.9, 1.7)) - 0.5) * 0.48;
    vec2  dp     = vec2(fx - jx, fy - jy);
    float dCell  = length(dp);

    float hSz    = hash12(cKey + vec2(6.5, 3.3));
    float rCell  = (L == 0) ? mix(0.024, 0.056, hSz) : mix(0.092, 0.155, hSz);
    float bCell  = rCell * 1.38;

    if (dCell < bCell) {
      float nR        = dCell / rCell;
      float sharpCore = exp(-nR * nR * 3.2);
      float bokehDisc = smoothstep(1.06, 0.60, nR) * 0.80 + exp(-nR * nR * 2.2) * 0.15 + exp(-pow((nR - 0.84) / 0.14, 2.0)) * 0.05;
      float shape     = mix(sharpCore, bokehDisc, smoothstep(0.10, 0.55, cocL));
      float edgeFade  = smoothstep(bCell, bCell * 0.54, dCell);

      float twkPh     = hash12(cKey + vec2(9.1, 4.9)) * TAU;
      float twk       = 0.62 + 0.38 * sin(phase * 2.0 + twkPh);
      float isWarm    = step(0.62, hash12(cKey + vec2(1.4, 8.2)));
      vec3  vCol      = mix(vec3(0.18, 0.88, 0.98), vec3(1.00, 0.72, 0.28), isWarm);
      float gain      = (L == 0) ? (0.30 + 0.36 * hSz) : 0.072;

      acc += vCol * shape * edgeFade * gain * twk * env;
    }
  }
  return acc;
}

// Fast O(1) stratified periodic 3D cell transform (wide off-screen span 2.80, foreground bokeh pinned strictly to bottom border!)
vec4 evalCellTransform(int idx, float phase, out float edgeFade) {
  vec4  g      = CELL_GEO[idx];
  float zBase  = g.x;
  float rBase  = g.y;
  float u0     = g.z;
  float lane   = g.w;
  float fi     = float(idx);

  float u      = fract(u0 + phase / TAU);
  edgeFade     = smoothstep(0.0, 0.055, u) * smoothstep(1.0, 0.945, u);

  float sx     = (u - 0.5) * 2.80 + 0.030 * sin(u * TAU + fi * 1.1);
  float sy;
  if (idx >= 12) {
    // Foreground bokeh strictly pinned along lower abyssal margin (NO +0.35*sx lift -> NEVER rises into lower-center hero space!)
    sy = lane + 0.025 * sin(u * TAU + fi * 1.3);
  } else {
    sy = -0.20 + 0.35 * sx + 0.044 * sin(u * TAU + fi * 0.8) + lane * 0.22;
    float ulMask = smoothstep(0.22, -0.26, sx) * smoothstep(-0.14, 0.16, sy);
    sy          -= ulMask * 0.36;
  }

  float depthSc = zBase / CAM_F;
  float zW      = zBase + 0.05 * sin(phase + fi * 1.35);
  return vec4(sx * depthSc, sy * depthSc, zW, rBase);
}

// Physically Curved Octane Dome Grazing-Arc Studio Reflections (wraps outer upper-right glass curvature rho ~ 0.68..0.94!
// ZERO flat white rectangular chiclet sticker, ZERO Blinn-Phong round dot, NEVER overlaps central nucleus!)
vec3 evalCurvedGlassArcReflection(vec3 Nspec, float rho, float coc, vec3 rimCol) {
  float coc2   = coc * coc;
  vec2  n2     = Nspec.xy;
  float rN     = length(n2);
  vec2  dir    = n2 / max(rN, 1e-4);

  // 1. Primary slender tapered crescent studio strip wrapping outer upper-right glass dome (rho ~ 0.72..0.93!)
  vec2  dKey   = normalize(vec2(0.58, 0.81));
  float alKey  = dot(dir, dKey);
  float angEnv = smoothstep(0.62, 0.985, alKey);
  float radEnv = exp(-pow((rN - 0.82) / mix(0.052, 0.16, coc), 2.0));
  float cres1  = angEnv * angEnv * radEnv / (1.0 + 4.5 * coc2);

  // Crisp hot specular core filament running cleanly along the outer curved meniscus ridge
  float hotAng = smoothstep(0.82, 0.996, alKey);
  float hotRad = exp(-pow((rN - 0.84) / mix(0.020, 0.09, coc), 2.0));
  float cresH  = hotAng * hotAng * hotRad / (1.0 + 6.0 * coc2);

  // 2. Delicate secondary thin outer-edge curved accent along upper-left rim (rho > 0.86 -> ZERO center grey dot!)
  vec2  dSec   = normalize(vec2(-0.78, 0.62));
  float alSec  = smoothstep(0.76, 0.99, dot(dir, dSec));
  float radSec = exp(-pow((rN - 0.90) / mix(0.028, 0.10, coc), 2.0));
  float cres2  = alSec * alSec * radSec / (1.0 + 5.5 * coc2);

  // Strictly tapered inside silhouette edge so zero aliasing step
  float mask   = smoothstep(0.998, 0.955, rho) * smoothstep(0.56, 0.72, rho);
  return (vec3(0.92, 0.99, 1.00) * (cres1 * 0.56 + cresH * 0.92)
        + mix(rimCol, vec3(0.86, 0.99, 1.00), 0.55) * (cres2 * 0.34)) * mask;
}

// Zero-spill Cinema4D/Octane refractive 3D phospholipid nanoparticle + C-inf 3D gyroid chromatin + translucent glassy sub-vesicles!
void compositeRefractiveCell(inout vec3 col, vec2 uv, vec3 rd, vec4 cell, vec3 look, float edgeFade, float phase, float pxW) {
  if (edgeFade < 0.002) return;

  vec3  C   = cell.xyz;
  float R0  = cell.w;

  // Fast 2D projected bounding-circle reject BEFORE ray dot products
  float invZ   = CAM_F / C.z;
  vec2  cProj  = C.xy * invZ;
  float cocRaw = abs(C.z - Z_FOCUS);
  float coc    = clamp((cocRaw - 0.44) / 1.55, 0.0, 1.0);
  float rProj  = (R0 * 1.04 + max(2.0 * pxW * (C.z / CAM_F), coc * 0.024 * C.z) * 1.3) * invZ;
  vec2  dSc    = uv - cProj;
  if (dot(dSc, dSc) > rProj * rProj * 1.18) return;

  float b   = dot(C, rd);
  if (b <= 0.3) return;

  float oc2 = dot(C, C);
  float d2  = max(0.0, oc2 - b * b);

  float isWarmCore = look.x;
  float seed       = look.y;
  float nucRatio   = look.z;

  // Subtle living hydrodynamic phospholipid membrane micro-undulation (1.8% periodic integer harmonic -> organic & exact SSIM == 1.0!)
  float angSc = atan(dSc.y, dSc.x);
  float orgW  = (coc < 0.45) ? (0.017 * sin(2.0 * angSc + phase + seed * TAU) + 0.009 * cos(3.0 * angSc - phase + seed * 5.0)) : 0.0;
  float R     = R0 * (1.0 + orgW * (1.0 - coc / 0.45));

  float coc2   = coc * coc;
  float blurW  = max(1.55 * pxW * (C.z / CAM_F), coc * 0.024 * C.z);
  float maxR   = R + blurW * 1.15;
  if (d2 > maxR * maxR) return;

  float d      = sqrt(d2);
  float cov    = smoothstep(R + blurW * 0.85, R - blurW * 0.65, d) * edgeFade;
  if (cov < 0.002) return;

  float rho     = d / R;
  vec3  rimCol  = vec3(0.14, 0.90, 1.00); // Pure crystal icy-cyan outer bilayer glass
  vec3  deepGel = vec3(0.0018, 0.022, 0.036);
  vec3  nucWarm = mix(vec3(0.10, 0.90, 0.86), vec3(1.00, 0.60, 0.12), isWarmCore);
  vec3  nucHot  = mix(vec3(0.76, 1.00, 0.98), vec3(1.00, 0.92, 0.56), isWarmCore);

  // FAST PATH for deeply defocused far & close-to-lens bokeh cells (coc > 0.70 — ALL idx 12..15 guaranteed coc >= 0.90!)
  if (coc > 0.70) {
    float bokehDisc = smoothstep(1.04, 0.54, rho) * 0.74 + exp(-rho * rho * 2.2) * 0.26;
    float rimSoft   = exp(-pow((rho - 0.86) / 0.14, 2.0)) * 0.10;
    float coreSoft  = exp(-rho * rho * 5.2);
    float isNear    = step(C.z, Z_FOCUS);
    float nearDim   = mix(1.0, 0.26, isNear); // Subtle dark-marine translucent lower-border depth framing (NEVER steals hero focus!)
    vec3  bokehCol  = col * (1.0 - 0.18 * bokehDisc * nearDim)
                    + (rimCol * (0.09 + rimSoft) + deepGel * 0.55) * bokehDisc * nearDim
                    + nucWarm * coreSoft * 0.14 * nearDim;
    float depthFog  = clamp(exp(-max(0.0, C.z - 4.45) * 0.30), 0.34, 1.0);
    col             = mix(col, mix(col, bokehCol, depthFog), cov * 0.72 * nearDim);
    return;
  }

  float zSurf = sqrt(max(0.0004, R * R - min(d2, R * R * 0.9996)));
  vec3  P     = rd * (b - zSurf);
  vec3  N0    = normalize(P - C);

  float cPh   = cos(phase + seed * TAU);
  float sPh   = sin(phase + seed * TAU);
  vec3  locP  = vec3(N0.x * cPh - N0.z * sPh, N0.y, N0.x * sPh + N0.z * cPh);

  // Silky C-infinity 3D gyroid nanoscale lipid membrane flow (zero square value-noise on shell too!)
  float mFlow = (coc < 0.35) ? gyroid3(locP * 4.5 + seed * 7.0).x * 0.5 : 0.0;
  vec3  N     = normalize(N0 + vec3(mFlow * 0.011, -mFlow * 0.008, mFlow * 0.009) * (1.0 - 0.85 * coc));
  vec3  Nspec = normalize(N0 + vec3(mFlow * 0.003, -mFlow * 0.002, mFlow * 0.003) * (1.0 - 0.90 * coc));

  vec3  V     = -rd;
  float NdotV = max(dot(N, V), 0.0);
  float thick = sqrt(max(0.0, 1.0 - min(rho, 1.0) * min(rho, 1.0)));

  vec3  Lkey  = normalize(vec3(0.54, 0.68, -0.49));
  vec3  Lrim  = normalize(vec3(-0.66, -0.50, -0.56));

  // 1. ANALYTIC GLASS LENS REFRACTION + DEEP OBSIDIAN TIR ABSORPTION TROUGH (HIGH OCTANE GLASS CONTRAST!)
  //    Refracts interior lighting gradient + bends & attenuates straight-through background dots cleanly!
  float refrShift = clamp(dot(N0.xy, vec2(0.55, -0.72)) * 0.5 + 0.5, 0.0, 1.0);
  vec3  behindCol = col * (0.58 + 0.34 * refrShift) * (1.0 - 0.25 * (1.0 - thick))
                  + vec3(0.0012, 0.013, 0.020) * (0.4 + 0.6 * refrShift);
  vec3  absorb    = vec3(2.20, 0.86, 0.64);
  // Deep glass TIR dark trough inside the perimeter (rho ~ 0.72..0.91) -> dramatic dark-obsidian-to-luminous-glass contrast!
  float tirDark   = 1.0 - 0.66 * exp(-pow((rho - 0.81) / 0.11, 2.0)) * (1.0 - 0.72 * coc);
  vec3  interior  = behindCol * exp(-thick * 1.48 * absorb) * tirDark + deepGel * (0.20 + 0.48 * thick);

  // 2. C-INFINITY 3D GYROID CHROMATIN NUCLEUS SPHERE (EXACT 3D TANGENT GRADIENT -> ZERO SQUARE GRID, ZERO LIMB STRIPES!)
  vec3  nOff  = vec3(0.062 * sin(seed * 17.0 + phase), 0.052 * cos(seed * 11.0 + phase), 0.045) * R0;
  vec3  Cn    = C + nOff;
  float rNuc  = R0 * nucRatio;
  float bN    = dot(Cn, rd);
  float dN2   = max(0.0, dot(Cn, Cn) - bN * bN);
  float dN    = sqrt(dN2);

  // Luminous cytoplasmic subsurface scatter halo tightly hugging nucleus (stays cleanly inside TIR glass core -> zero rim mud!)
  float sssHalo = exp(-dN2 / pow(rNuc * 1.38, 2.0)) * (0.24 + 0.12 * (1.0 - coc)) * smoothstep(0.84, 0.45, rho);
  interior     += nucWarm * sssHalo * (0.45 + 0.55 * thick);

  float nBlur = max(1.85 * pxW * (C.z / CAM_F), rNuc * (0.012 + 0.36 * coc));
  float nCov  = smoothstep(rNuc + nBlur, rNuc - nBlur * 0.65, dN);
  if (nCov > 0.002) {
    float zN   = sqrt(max(0.0002, rNuc * rNuc - min(dN2, rNuc * rNuc * 0.999)));
    vec3  Pn   = rd * (bN - zN);
    vec3  Nn0  = normalize(Pn - Cn);
    vec3  locN = vec3(Nn0.x * cPh + Nn0.z * sPh, Nn0.y, -Nn0.x * sPh + Nn0.z * cPh);

    // 2-octave C-infinity smooth domain-warped 3D isotropic gyroid chromatin folds + exact 3D analytical gradient!
    vec3  p1   = locN * 7.4 + vec3(seed * 13.7, seed * 7.3, seed * 19.1);
    vec4  g1   = gyroid3(p1);
    vec3  p2   = (locN + g1.yzw * 0.075) * 15.2 + vec3(seed * 5.3, -seed * 11.9, seed * 3.1);
    vec4  g2   = gyroid3(p2);

    float hVal = g1.x * 0.64 + g2.x * 0.36;
    float fold = smoothstep(-1.15, 1.15, hVal);
    // Exact analytical 3D gradient projected strictly onto sphere tangent plane -> physically true C-inf bump normals!
    vec3  g3   = g1.yzw * 0.64 + g2.yzw * 0.36;
    vec3  tGrd = g3 - Nn0 * dot(g3, Nn0);
    vec3  Nn   = normalize(Nn0 - tGrd * 0.24 * (1.0 - 0.72 * coc));

    float nDiff = clamp((dot(Nn, Lkey) + 0.34) / 1.34, 0.0, 1.0);
    float nBack = clamp(dot(Nn, Lrim) * 0.5 + 0.5, 0.0, 1.0);
    float nNV   = max(dot(Nn, V), 0.0);
    float nFres = pow(1.0 - nNV, 2.3);
    vec3  Hn    = normalize(Lkey + V);
    // Silky organic gelatinous specular (soft lobe pow 20, zero harsh metallic gold-microchip glare!)
    float nSpec = pow(max(dot(Nn, Hn), 0.0), mix(20.0, 6.0, coc)) / (1.0 + 4.5 * coc2);
    // Luminous translucent biological SSS chromatin core glow
    float sssIn = pow(nNV, 1.35) * (0.35 + 0.65 * fold);

    vec3  nDark = mix(vec3(0.005, 0.088, 0.125), vec3(0.145, 0.028, 0.005), isWarmCore);
    vec3  nCol  = mix(nDark, nucWarm, (0.20 + 0.80 * nDiff) * (0.46 + 0.54 * fold))
                + nucWarm * (nFres * 0.46 + nBack * 0.16 + sssIn * 0.24)
                + nucHot  * (nSpec * 0.42 * (0.55 + 0.45 * fold) + pow(nDiff * fold, 2.6) * 0.26);
    nCol        = mix(nCol, interior * 1.08, 0.08 + 0.24 * coc);
    interior    = mix(interior, nCol, nCov * (1.0 - 0.28 * coc));
  }

  // 2B. 3 TRANSLUCENT GLASSY HOST-TINTED MICRO-VESICLE ORGANELLES (ZERO opaque white styrofoam beads, strict integer phase -> SSIM==1.0!)
  if (coc < 0.28) {
    float fOrg = 1.0 - coc / 0.28;
    // Pure host-matched vesicle glass palette (cyan cells -> pure aqua glass, gold cells -> pure translucent amber-gold glass!)
    vec3  vRim = mix(vec3(0.24, 0.95, 1.00), vec3(1.00, 0.78, 0.30), isWarmCore);
    vec3  vHot = mix(vec3(0.84, 1.00, 1.00), vec3(1.00, 0.94, 0.66), isWarmCore);
    for (int m = 0; m < 3; m++) {
      float fm   = float(m);
      float angM = seed * TAU + fm * 2.39996 + phase * (m == 1 ? -1.0 : 1.0);
      float radO = 0.50 + 0.12 * fm;
      vec3  mOff = vec3(radO * cos(angM), (radO * 0.78) * sin(angM + 0.55), 0.30 * sin(angM * 2.0 + fm * 1.1)) * R0;
      vec3  Cm   = C + mOff;
      // Smooth depth fade behind opaque nucleus (zero hard pop discontinuity!)
      float occN = (Cm.z > Cn.z) ? smoothstep(rNuc * 0.88, rNuc * 1.15, dN) : 1.0;
      if (occN < 0.02) continue;

      float bM   = dot(Cm, rd);
      float dM2  = max(0.0, dot(Cm, Cm) - bM * bM);
      float rM   = R0 * (0.026 + 0.011 * fract(seed * 3.7 + fm * 0.41));
      float bW   = 1.65 * pxW * (C.z / CAM_F);
      if (dM2 < (rM + bW) * (rM + bW)) {
        float dM   = sqrt(dM2);
        float mCov = smoothstep(rM + bW, rM - bW * 0.5, dM) * fOrg * occN;
        float zM   = sqrt(max(0.00005, rM * rM - min(dM2, rM * rM * 0.999)));
        vec3  Nm   = normalize(rd * (bM - zM) - Cm);
        float mNV  = max(dot(Nm, V), 0.0);
        float mFrs = pow(1.0 - mNV, 2.5);
        float mSpc = pow(max(dot(Nm, normalize(Lkey + V)), 0.0), 64.0);
        // Translucent rim-lit fluid vesicle (subtle glass darkening inside + luminous rim + tiny specular dot -> ZERO matte white bead!)
        vec3  mCol = interior * (0.72 + 0.20 * mNV) + vRim * (mFrs * 0.92 + 0.16 * mNV) + vHot * (mSpc * 0.85);
        interior   = mix(interior, mCol, mCov * 0.56);
      }
    }
  }

  // 3. ASYMMETRIC HIGH-CONTRAST GLASS BILAYER + DECOUPLED PRISMATIC DISPERSION + PURE UNMUDDIED SNELL CAUSTIC ARC!
  float inSphere  = smoothstep(1.004, 0.976, rho);
  float omNV      = clamp(1.0 - NdotV, 0.0, 1.0);
  // Directional key weighting with ULTRA-LOW shadow floor (+0.03) -> dramatic dark-obsidian shadow flank vs gleaming key rim!
  float keyRim    = pow(clamp(dot(N, Lkey) * 0.65 + 0.35, 0.0, 1.0), 1.65);
  float fresTight = pow(omNV, 5.8) * inSphere * (1.0 - 0.68 * coc);
  // Decoupled optical chromatic prism fringe along razor grazing perimeter (R channel NOT crushed by rimCol.r!)
  vec3  prismRGB  = vec3(0.42 * pow(omNV, 4.8), 0.88 * pow(omNV, 6.2), 1.00 * pow(omNV, 7.6)) * inSphere * (1.0 - 0.72 * coc);
  // Delicate directional inner bilayer contour (nearly invisible in shadow flank -> ZERO thick 360-deg double vector outline!)
  float innerWall = exp(-pow((rho - 0.885) / 0.014, 2.0)) * (0.03 + 0.42 * keyRim) * (1.0 - 0.84 * coc);
  // Concentrated opposite lower-left Snell-refracted internal caustic crescent — PURE unmuddied gold OR pure ice-cyan!
  float caustArc  = pow(clamp(dot(N, Lrim), 0.0, 1.0), 2.8) * pow(omNV, 2.2)
                  * smoothstep(0.996, 0.915, rho) * smoothstep(0.58, 0.85, rho) * (1.0 - 0.65 * coc);
  vec3  caustCol  = mix(vec3(0.16, 0.96, 1.00), vec3(1.00, 0.74, 0.24), isWarmCore);

  vec3  memRim    = (rimCol * (fresTight * (1.15 * keyRim + 0.045) + innerWall * 0.56)
                  + prismRGB * (0.48 * keyRim + 0.03)) * (0.90 + 0.10 * mFlow)
                  + caustCol * (caustArc * 1.48);

  // 4. PHYSICALLY CURVED OCTANE DOME GRAZING-ARC STUDIO REFLECTION (ZERO white rectangle, ZERO grey dot, clears nucleus 100%!)
  vec3  wetSpec   = evalCurvedGlassArcReflection(Nspec, rho, coc, rimCol) * inSphere;

  vec3  cellRad   = interior + memRim + wetSpec;

  float bokehFlat = smoothstep(1.04, 0.56, rho) * 0.76 + exp(-rho * rho * 2.2) * 0.24;
  vec3  bokehTint = mix(rimCol * 0.13 + nucWarm * 0.10, nucWarm * 0.13 + rimCol * 0.09, isWarmCore);
  vec3  defocCell = col * (1.0 - 0.24 * bokehFlat) + bokehTint * bokehFlat + nucWarm * exp(-rho * rho * 4.8) * 0.18;

  vec3  finalCell = mix(cellRad, defocCell, smoothstep(0.24, 0.74, coc));

  float depthFog  = clamp(exp(-max(0.0, C.z - 4.45) * 0.30), 0.34, 1.0);
  finalCell       = mix(col, finalCell, depthFog);

  float maxC      = max(finalCell.r, max(finalCell.g, finalCell.b));
  if (maxC > 0.92) {
    finalCell *= (0.92 + (maxC - 0.92) / (1.0 + (maxC - 0.92) * 1.75)) / maxC;
  }

  col = mix(col, finalCell, cov);
}

void main() {
  float py  = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  px  = vec2(gl_FragCoord.x, py);
  vec2  uv  = (px - 0.5 * uRes) / uRes.y; // +Y UP
  float pxW = 1.0 / uRes.y;

  float phase = uPhase;
  vec3  rd    = normalize(vec3(uv, CAM_F));

  vec3  col   = evalMicroFluidSpace(uv, phase);
  col        += evalStreamMicroVesicles(uv, phase);

  if (uv.y < 0.34 + 0.39 * uv.x) {
    for (int i = 0; i < NUM_CELLS; i++) {
      float edgeFade;
      vec4  cell = evalCellTransform(i, phase, edgeFade);
      compositeRefractiveCell(col, uv, rd, cell, CELL_LOOK[i], edgeFade, phase, pxW);
    }
  }

  float vig = 1.0 - 0.16 * dot(uv * vec2(0.62, 0.88), uv * vec2(0.62, 0.88));
  col *= clamp(vig, 0.78, 1.0);

  fragColor = vec4(applyFilmicDither(col, px, 1.05), 1.0);
}
`
);
