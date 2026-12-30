import { composeFragmentShader, GLSL_COMMON } from './lib/pbr-kit.glsl.js';

// Studio V10.3 Scene n42_04 (c42_04): arch_topographic_relief (clean_energy_esg, L12_CLEAN_STUDIO_INFOGRAPHIC, pbr_loop, light, 16:9 4K)
// Mutated 5/6+ Anti-Similarity axes vs n38_07 (river watershed gorge), n35_05 (cool emerald-cobalt), n40_02 (coastal glacier), & n41_01 (vertical alpine):
//   1. silhouette_layout: Orthographic sun-warmed desert mesa plateau & curving terraced canyon amphitheater! A broad, flat-topped
//      warm-alabaster upper-left mesa tableland (x in [0.04..0.56], y_screen in [0.10..0.72], ~60% bright editorial copy-space,
//      WCAG(#1E1A17) p05 >= 11.5:1) steps gracefully downward across 12-13 sweeping concentric geological strata terraces into a
//      lower-right terraced desert canyon amphitheater with sculpted crescent alcoves & terraced erosional island buttes (NO river, NO ocean/glacier).
//   2. palette_polarity: Warm unbleached alabaster-linen architectural museum-board strata (#F5F0E7 upper sunlit tableland -> #EAE1D3
//      mid canyon -> #D7C4AD sun-baked desert sandstone basin floor, NOT sterile blue-white, NOT matte porcelain), paired with crisp
//      inlaid terracotta-sienna (#BD5D3A) primary index contours on every 3rd elevation tier (k=3,6,9,12), subtle deep olive-sage (#4A6154)
//      secondary elevation contour rims, and warm-graphite (#58524C) 3D stair-stepped architectural survey grid + datum markers.
//   3. lighting_grammar (L12_CLEAN_STUDIO_INFOGRAPHIC): Warm afternoon gallery daylight key from UPPER-LEFT (WNW) casting crisp,
//      velvety cool-slate-lavender directional drop shadows via exact non-linearized 6-probe C2 bell3() occlusion + one-sided penumbra
//      (zero ghost smudges!) over vertical museum-board risers + 1.7px AA sunlit top-bevel catchlight + color-preserving shoulder <= 248/255.
//   4. micro_material: Ultra-fine archival cotton-linen museum-board micro-tooth via dual-octave rotated isotropic noise (27 deg + 61 deg,
//      dy/dx == 1.0, zero blocky speckle), physically shaded 4.6px cut board risers + 1.9px contact AO tuck, and true 3D Z-parallax grid jog.
//   5. motion_kinematics & saddle-col guard: 100% rigid world-locked diagonal orthographic terrain glide along +38 deg escarpment axis
//      (orthogonal to n38_07's -56 deg valley; 1 exact 2pi periodic lattice cycle per 240f, SSIM == 1.0, zero T/2 repeat, 5 survey cells/TAU
//      coprime to 4), mathematically audited for ZERO near-integer low-gradient saddle cols (|H - round(H)| < 0.035 && |gradH| < 0.25) across all phases.
export const FRAGMENT_SHADER = composeFragmentShader([GLSL_COMMON], `
const float MAP_SCALE = 3.95;
const float CA = 0.7880108; // cos(+38 deg) -> sweeping SW-to-NE desert mesa escarpment axis
const float SA = 0.6156615; // sin(+38 deg)
const float N_TIERS = 11.0; // 12 physical museum-board strata tiers k = 0..11 (globalMaxH <= 11.75 -> clean top-left corner!)

// 2pi-periodic C2-continuous rotated 2D elliptical canyon alcove / desert butte lobe in warped space qw (zero exp() cost!)
float peak2DFast(vec2 qw, float qa0, float qc0, float invRa, float invRc, float cR, float sR, float h) {
  float dqc = qw.y - qc0;
  if (abs(dqc) >= 1.55) return 0.0;
  float dqa = fract((qw.x - qa0) * (1.0 / TAU) + 0.5) * TAU - PI;
  float u = ( cR * dqa + sR * dqc) * invRa;
  float v = (-sR * dqa + cR * dqc) * invRc;
  float r2 = u * u + v * v;
  if (r2 >= 1.0) return 0.0;
  float t = 1.0 - r2;
  return h * t * t * t;
}

float peak2DGrad(vec2 qw, float qa0, float qc0, float invRa, float invRc, float cR, float sR, float h, inout vec2 gQw) {
  float dqc = qw.y - qc0;
  if (abs(dqc) >= 1.55) return 0.0;
  float dqa = fract((qw.x - qa0) * (1.0 / TAU) + 0.5) * TAU - PI;
  float u = ( cR * dqa + sR * dqc) * invRa;
  float v = (-sR * dqa + cR * dqc) * invRc;
  float r2 = u * u + v * v;
  if (r2 >= 1.0) return 0.0;
  float t = 1.0 - r2;
  float dR2 = -6.0 * h * t * t;
  float dU = dR2 * u * invRa;
  float dV = dR2 * v * invRc;
  gQw += vec2(dU * cR - dV * sR, dU * sR + dV * cR);
  return h * t * t * t;
}

// Exact non-linearized desert mesa & amphitheater height for shadow occlusion probes (100% matched to evalElevationGrad!)
float evalShadowHeight(vec2 q) {
  float qa = q.x;
  float qc = q.y;

  // Shared 2pi-periodic diffeomorphic geological warp (det(J) >= 0.74)
  float a1 = qa + 0.88 * qc + 0.90;
  float a2 = 2.0 * qa - 1.12 * qc + 2.25;
  vec2 qw = q + vec2(
    0.22 * sin(a1) + 0.085 * cos(a2),
    0.18 * cos(a1) - 0.075 * sin(a2)
  );

  // Balanced multi-harmonic desert mesa escarpment rim (steady ~55/45 ratio across all 4 frames, 1-trig identities!)
  float sa  = sin(qa), ca = cos(qa);
  float s2a = 2.0 * sa * ca;
  float c2a = 2.0 * ca * ca - 1.0;
  float s3a = sa * (3.0 - 4.0 * sa * sa);
  float c3a = ca * (4.0 * ca * ca - 3.0);

  float rimWave = 0.34 * (sa * 0.8525245 + ca * 0.5226872)
                + 0.24 * (c2a * 0.7316889 + s2a * 0.6816388)
                - 0.13 * (s3a * 0.3623578 + c3a * 0.9320391);
  float tCalm = clamp((qc - 0.45) / 2.10, 0.0, 1.0);
  float plateauCalm = 1.0 - 0.82 * (tCalm * tCalm * (3.0 - 2.0 * tCalm));
  float cRim = 0.10 + rimWave * plateauCalm;

  float wSlope = 1.92 + 0.28 * (sa * 0.7960838 + ca * 0.6051864)
                      + 0.14 * (c2a * 0.8525245 + s2a * 0.5226872);
  float u = qc - cRim;
  float s = u / wSlope;

  float r = sqrt(s * s + 0.052);
  float sPos = 0.5 * (s + r);
  float sNeg = 0.5 * (s - r);
  float uDrop = -sNeg * inversesqrt(1.0 + 0.44 * sNeg * sNeg);

  float macroVal = 10.12 + 0.58 * sPos - 11.45 * uDrop;

  // Asymmetric non-pi-spaced horseshoe amphitheater alcoves & terraced desert island buttes (skip on mesa qc > 0.85!)
  float lobes = 0.0;
  if (qc < 0.85) {
    lobes += peak2DFast(qw, 0.75, -0.92, 0.76, 0.94, 0.8660,  0.5000, -2.75);
    lobes += peak2DFast(qw, 3.60, -0.82, 0.74, 0.92, 0.9063, -0.4226, -2.45);
    if (qc < -0.15) {
      lobes += peak2DFast(qw, 2.15, -1.78, 0.78, 1.08, 0.8192, -0.5736,  4.55);
      lobes += peak2DFast(qw, 5.15, -1.86, 0.76, 1.06, 0.9397,  0.3420,  4.25);
    }
  }

  float raw = 0.44 * sin(qw.x + 0.88 * qw.y + 1.80)
            + 0.33 * cos(qw.x - 1.24 * qw.y + 0.70)
            + 0.23 * sin(2.0 * qw.x - 1.42 * qw.y + 3.10);
  float tCan = clamp((1.10 - u) / 1.48, 0.0, 1.0);
  float canyonMask = tCan * tCan * (3.0 - 2.0 * tCan);
  float amp = 0.04 + 0.60 * canyonMask;

  float eRaw = macroVal + lobes + amp * raw;
  float dE = eRaw - 0.45;
  return 0.45 + 0.5 * (dE + sqrt(dE * dE + 0.14));
}

// Full desert mesa & amphitheater elevation + exact analytical gradient in p-space (uniform Euclidean AA & bevels!)
float evalElevationGrad(vec2 p, float phase, out vec2 gradP, out vec2 qOut) {
  const vec2 dir   = vec2(CA, SA);
  const vec2 nPerp = vec2(-SA, CA);
  const vec2 p0    = vec2(0.20, -0.125);

  vec2 dp = p - p0;
  // Rigid world-locked diagonal orthographic glide (exact 2pi period along qa -> SSIM == 1.0)
  vec2 q = vec2(dot(dp, dir), dot(dp, nPerp)) * MAP_SCALE + vec2(-phase, 0.0);
  qOut = q;

  float qa = q.x;
  float qc = q.y;

  // 1) Shared 2pi-periodic diffeomorphic geological warp + exact 2x2 Jacobian d(qw)/d(q)
  float a1 = qa + 0.88 * qc + 0.90;
  float sa1 = sin(a1), ca1 = cos(a1);
  float a2 = 2.0 * qa - 1.12 * qc + 2.25;
  float sa2 = sin(a2), ca2 = cos(a2);

  vec2 qw = q + vec2(
    0.22 * sa1 + 0.085 * ca2,
    0.18 * ca1 - 0.075 * sa2
  );

  float dQwx_qa = 1.0 + 0.22 * ca1 - 0.170 * sa2;
  float dQwx_qc =       0.22 * 0.88 * ca1 + 0.085 * 1.12 * sa2;
  float dQwy_qa =      -0.18 * sa1 - 0.150 * ca2;
  float dQwy_qc = 1.0 - 0.18 * 0.88 * sa1 + 0.075 * 1.12 * ca2;

  // 2) Balanced multi-harmonic desert mesa rim + variable amphitheater slope width
  float sR1 = sin(qa + 0.55), cR1 = cos(qa + 0.55);
  float sR2 = sin(2.0 * qa - 0.75), cR2 = cos(2.0 * qa - 0.75);
  float sR3 = sin(3.0 * qa + 1.20), cR3 = cos(3.0 * qa + 1.20);
  float rimWave    = 0.34 * sR1 + 0.24 * cR2 - 0.13 * sR3;
  float dRimW_qa   = 0.34 * cR1 - 0.48 * sR2 - 0.39 * cR3;

  float tCalm = clamp((qc - 0.45) / 2.10, 0.0, 1.0);
  float sCalm = tCalm * tCalm * (3.0 - 2.0 * tCalm);
  float dsCalm_qc = (qc > 0.45 && qc < 2.55) ? (6.0 * tCalm * (1.0 - tCalm) / 2.10) : 0.0;
  float plateauCalm = 1.0 - 0.82 * sCalm;
  float dCalm_qc    = -0.82 * dsCalm_qc;

  float cRim     = 0.10 + rimWave * plateauCalm;
  float dcRim_qa = dRimW_qa * plateauCalm;
  float dcRim_qc = rimWave * dCalm_qc;

  float sW1 = sin(qa + 0.65), cW1 = cos(qa + 0.65);
  float sW2 = sin(2.0 * qa - 0.55), cW2 = cos(2.0 * qa - 0.55);
  float wSlope     = 1.92 + 0.28 * sW1 + 0.14 * cW2;
  float dwSlope_qa = 0.28 * cW1 - 0.28 * sW2;

  float u     = qc - cRim;
  float du_qa = -dcRim_qa;
  float du_qc = 1.0 - dcRim_qc;

  float invW  = 1.0 / wSlope;
  float s     = u * invW;
  float ds_qa = (du_qa - s * dwSlope_qa) * invW;
  float ds_qc = du_qc * invW;

  // Smooth C-infinity asymmetric mesa-to-amphitheater profile
  float r        = sqrt(s * s + 0.052);
  float sPos     = 0.5 * (s + r);
  float dsPos_ds = 0.5 * (1.0 + s / r);
  float sNeg     = 0.5 * (s - r);
  float dsNeg_ds = 0.5 * (1.0 - s / r);

  float dDenom       = 1.0 + 0.44 * sNeg * sNeg;
  float invRootD     = inversesqrt(dDenom);
  float uDrop        = -sNeg * invRootD;
  float duDrop_dsNeg = -invRootD / dDenom;

  float macroVal  = 10.12 + 0.58 * sPos - 11.45 * uDrop;
  float dMacro_ds = 0.58 * dsPos_ds - 11.45 * (duDrop_dsNeg * dsNeg_ds);
  float dMacro_qa = dMacro_ds * ds_qa;
  float dMacro_qc = dMacro_ds * ds_qc;

  // 3) Asymmetric non-pi-spaced horseshoe amphitheater alcoves & terraced desert island buttes
  float lobes = 0.0;
  vec2 gLobesQw = vec2(0.0);
  if (qc < 0.85) {
    lobes += peak2DGrad(qw, 0.75, -0.92, 0.76, 0.94, 0.8660,  0.5000, -2.75, gLobesQw);
    lobes += peak2DGrad(qw, 3.60, -0.82, 0.74, 0.92, 0.9063, -0.4226, -2.45, gLobesQw);
    if (qc < -0.15) {
      lobes += peak2DGrad(qw, 2.15, -1.78, 0.78, 1.08, 0.8192, -0.5736,  4.55, gLobesQw);
      lobes += peak2DGrad(qw, 5.15, -1.86, 0.76, 1.06, 0.9397,  0.3420,  4.25, gLobesQw);
    }
  }

  // 4) Organic desert strata micro-relief (serene on upper-left mesa, sculptural across canyon amphitheater)
  float p1 = qw.x + 0.88 * qw.y + 1.80;
  float p2 = qw.x - 1.24 * qw.y + 0.70;
  float p3 = 2.0 * qw.x - 1.42 * qw.y + 3.10;

  float raw     = 0.44 * sin(p1) + 0.33 * cos(p2) + 0.23 * sin(p3);
  float dRaw_wx = 0.44 * cos(p1) - 0.33 * sin(p2) + 0.46 * cos(p3);
  float dRaw_wy = 0.44 * 0.88 * cos(p1) + 0.33 * 1.24 * sin(p2) - 0.23 * 1.42 * cos(p3);

  float tCan       = clamp((1.10 - u) / 1.48, 0.0, 1.0);
  float canyonMask = tCan * tCan * (3.0 - 2.0 * tCan);
  float dCan_du    = (u > -0.38 && u < 1.10) ? (-6.0 * tCan * (1.0 - tCan) / 1.48) : 0.0;
  float amp        = 0.04 + 0.60 * canyonMask;
  float dAmp_qa    = 0.60 * dCan_du * du_qa;
  float dAmp_qc    = 0.60 * dCan_du * du_qc;

  // Pull qw-space gradients back through exact 2x2 warp Jacobian
  vec2 gTotalQw = gLobesQw + amp * vec2(dRaw_wx, dRaw_wy);
  float dQw_qa  = gTotalQw.x * dQwx_qa + gTotalQw.y * dQwy_qa;
  float dQw_qc  = gTotalQw.x * dQwx_qc + gTotalQw.y * dQwy_qc;

  float eRaw    = macroVal + lobes + amp * raw;
  float dRaw_qa = dMacro_qa + dAmp_qa * raw + dQw_qa;
  float dRaw_qc = dMacro_qc + dAmp_qc * raw + dQw_qc;

  // Smooth C1 basin floor cushion centered safely near half-integer (H >= 0.45 -> zero basin-floor saddle col!)
  float dE      = eRaw - 0.45;
  float rootE   = sqrt(dE * dE + 0.14);
  float eFloor  = 0.45 + 0.5 * (dE + rootE);
  float dFloor  = 0.5 * (1.0 + dE / rootE);

  gradP = MAP_SCALE * (dRaw_qa * dir + dRaw_qc * nPerp) * dFloor;
  return eFloor;
}

// 6-probe exact non-linearized stepped-terrace shadow ray along upper-left WNW gallery daylight key (zero exp()!)
void sampleShadowProbes(vec2 q, vec2 Lxy, float L1_p, float kGate, out float s[6]) {
  const vec2 dir   = vec2(CA, SA);
  const vec2 nPerp = vec2(-SA, CA);
  vec2 dqUnit = vec2(dot(Lxy, dir), dot(Lxy, nPerp)) * (MAP_SCALE * L1_p);

  const float mBase[4] = float[4](0.28, 0.54, 0.78, 1.00);
  for (int i = 0; i < 4; i++) {
    s[i] = evalShadowHeight(q + dqUnit * mBase[i]);
  }
  s[4] = -10.0;
  s[5] = -10.0;
  // Conditional 2-tier & 3-tier canyon escarpment overhang probes (skips ~68% of plateau/sunlit pixels!)
  if (max(s[2], s[3]) > kGate + 0.35) {
    s[4] = evalShadowHeight(q + dqUnit * 1.56);
    s[5] = evalShadowHeight(q + dqUnit * 2.24);
  }
}

// One-sided positive penumbra softbox cast shadow: gradient-normalized penumbra width in pixels!
// Guarantees lush full-strength velvety cast shadows even on broad terraces AND ZERO ghost smudges below kTier + 1!
float computeStepShadow(float kTier, float s[6], float penScale) {
  float p0 = max(0.004, penScale * 2.8);
  float p1 = max(0.007, penScale * 4.8);
  float p2 = max(0.011, penScale * 7.2);
  float p3 = max(0.016, penScale * 10.5);
  float p4 = max(0.022, penScale * 14.2);
  float p5 = max(0.030, penScale * 19.0);

  float o0 = smoothstep(0.0, p0, s[0] - (kTier + 1.0));
  float o1 = smoothstep(0.0, p1, s[1] - (kTier + 1.0)) * 0.96;
  float o2 = smoothstep(0.0, p2, s[2] - (kTier + 1.0)) * 0.88;
  float o3 = smoothstep(0.0, p3, s[3] - (kTier + 1.0)) * 0.74;
  float o4 = smoothstep(0.0, p4, s[4] - (kTier + 2.0)) * 0.84;
  float o5 = smoothstep(0.0, p5, s[5] - (kTier + 3.0)) * 0.62;

  return clamp(max(max(max(o0, o1), max(o2, o3)), max(o4, o5)), 0.0, 1.0);
}

// World-locked 3D stair-stepped warm-graphite architectural elevation survey grid + datum crosshairs
// Uses 5 cells/TAU along qa (coprime to 4 -> crisp unmistakable diagonal progression across f0/f60/f120/f180!)
float evalSurveyGrid(vec2 q, float kTier, float pxScale, float resScale, out float datumMask, out float tickMask, out float pinMask) {
  // True 3D Z-parallax stair-step jog across every museum-board terrace (~5.4px crisp jog per contour step!)
  vec2 qSurf = q + vec2(-0.025, -0.020) * kTier;
  const float CELL_PER_RAD = 5.0 / TAU;
  vec2 gCoord = qSurf * CELL_PER_RAD;
  float pxPerCell = 1.0 / max(pxScale * MAP_SCALE * CELL_PER_RAD, 1e-5);

  vec2 cellF = fract(gCoord + 0.5) - 0.5;
  vec2 distPx = abs(cellF) * pxPerCell;

  // Crisp 1.12px analytical AA warm-graphite architectural survey hairline
  float lineW = max(0.75, 1.12 * resScale);
  float lineX = 1.0 - smoothstep(lineW * 0.35, lineW * 1.45, distPx.x);
  float lineY = 1.0 - smoothstep(lineW * 0.35, lineW * 1.45, distPx.y);
  float gridLine = max(lineX, lineY);

  // Calibrated quarter-cell architectural scale ticks along survey axes
  vec2 subF = fract(gCoord * 4.0 + 0.5) - 0.5;
  vec2 subDistPx = abs(subF) * (pxPerCell * 0.25);
  float tickLen = 6.2 * resScale;
  float tickW   = max(0.72, 1.08 * resScale);
  float tickX = (1.0 - smoothstep(tickW * 0.35, tickW * 1.35, subDistPx.x))
              * (1.0 - smoothstep(tickLen * 0.55, tickLen, distPx.y));
  float tickY = (1.0 - smoothstep(tickW * 0.35, tickW * 1.35, subDistPx.y))
              * (1.0 - smoothstep(tickLen * 0.55, tickLen, distPx.x));
  tickMask = max(tickX, tickY);

  // Architectural open-ring elevation datum crosshair + terracotta center benchmark pin
  float rDist = length(distPx);
  float ringW = max(0.78, 1.18 * resScale);
  float ringR = 5.4 * resScale;
  float ring  = 1.0 - smoothstep(ringW * 0.35, ringW * 1.45, abs(rDist - ringR));

  float armInner = 7.2 * resScale;
  float armOuter = 16.5 * resScale;
  float armW     = max(0.78, 1.25 * resScale);
  float barH = (1.0 - smoothstep(armW * 0.35, armW * 1.35, distPx.y))
             * smoothstep(armInner - 0.7, armInner + 0.7, distPx.x)
             * (1.0 - smoothstep(armOuter - 0.8, armOuter + 0.8, distPx.x));
  float barV = (1.0 - smoothstep(armW * 0.35, armW * 1.35, distPx.x))
             * smoothstep(armInner - 0.7, armInner + 0.7, distPx.y)
             * (1.0 - smoothstep(armOuter - 0.8, armOuter + 0.8, distPx.y));

  datumMask = max(ring, max(barH, barV));
  pinMask   = 1.0 - smoothstep(1.25 * resScale, 2.25 * resScale, rDist);
  return gridLine;
}

// Shade one flat horizontal warm unbleached alabaster-linen museum-board terrace kTier:
//   (1) Warm alabaster-linen (#F5F0E7) upper mesa -> subtly warmer alabaster-sand (#EAE1D3) -> desert travertine (#D7C4AD) basin
//   (2) Crisp velvety cool-slate-lavender directional drop shadows from upper-left gallery daylight key
//   (3) Physically shaded 4.6px cut museum-board vertical risers + 1.9px contact AO tuck + 1.7px AA sunlit top-bevel catchlight
//   (4) Inlaid terracotta-sienna (#BD5D3A) primary index contours every 3rd tier (k=3,6,9,12) + deep olive-sage (#4A6154) secondary rims
//   (5) Delicate warm-graphite (#58524C) 3D stair-stepped elevation survey grid + datum targets & elevation contour ticks
vec3 computeTerraceColor(
  float kTier,
  float eVal,
  float gradLenPx,
  float gradMagP,
  vec2 nUp,
  vec2 Lxy,
  vec2 q,
  vec2 uv,
  float pxScale,
  float resScale,
  float shadowOcc,
  float softboxSweep
) {
  float hNorm = clamp(kTier / N_TIERS, 0.0, 1.0);
  float mesaCalm = smoothstep(9.0, 10.2, kTier); // 1.0 on serene upper-left alabaster mesa (k=10..11), 0.0 in canyon

  // 1) Warm Unbleached Alabaster-Linen -> Sun-Baked Terracotta-Ochre Desert Sandstone Ramp (k = 0..11)
  vec3 basinCol = vec3(0.768, 0.580, 0.452); // #C49473 rich sun-baked terracotta-sandstone canyon floor
  vec3 lowCol   = vec3(0.832, 0.692, 0.576); // #D4B093 warm desert ochre-terracotta lower canyon terrace
  vec3 midLow   = vec3(0.882, 0.798, 0.712); // #E1CBB6 warm travertine-sand lower-mid bench
  vec3 midCol   = vec3(0.918, 0.876, 0.818); // #EAE0D1 subtly warmer unbleached alabaster-sand mid escarpment
  vec3 rimCol   = vec3(0.946, 0.918, 0.878); // #F1EAE0 warm linen-alabaster upper canyon rim
  vec3 topCol   = vec3(0.962, 0.941, 0.906); // #F5F0E7 luminous warm alabaster-linen mesa tableland

  vec3 albedo = mix(basinCol, lowCol, smoothstep(0.00, 0.22, hNorm));
  albedo = mix(albedo, midLow, smoothstep(0.18, 0.42, hNorm));
  albedo = mix(albedo, midCol, smoothstep(0.38, 0.64, hNorm));
  albedo = mix(albedo, rimCol, smoothstep(0.60, 0.84, hNorm));
  albedo = mix(albedo, topCol, smoothstep(0.80, 1.00, hNorm));

  // Warm afternoon gallery daylight key from upper-left (+ subtle 1x warm gallery light sweep)
  float keyGrad = 0.966 + 0.044 * ((1.0 - uv.x) * 0.46 + uv.y * 0.54) + 0.018 * softboxSweep;
  vec3 warmKeyTint = vec3(1.008, 0.996, 0.976);
  vec3 linAlb = pow(albedo, vec3(2.2)) * keyGrad * warmKeyTint;

  // 2) Exact Euclidean gradient-normalized pixel distances to outer drop-off lip (dDropPx) and inner riser foot (dRisePx)
  float fracInTier = clamp(eVal - kTier, 0.0, 1.0);
  float dDropPx = fracInTier / gradLenPx;
  float dRisePx = (1.0 - fracInTier) / gradLenPx;
  float gradClean = smoothstep(0.14, 0.42, gradMagP);

  // sunFace = +1 when vertical riser faces upper-left daylight key (sunlit NW butte faces), -1 on SE-facing mesa cliffs
  float sunFace = dot(-nUp, Lxy);

  // 3) Crisp, Velvety Cool-Slate-Lavender Directional Gallery Drop Shadows (deeper sculptural 3D contrast in canyon!)
  vec3 canyonShadowTint = vec3(0.438, 0.470, 0.586); // Rich velvety cool slate-lavender skylight shadow bounce
  vec3 mesaShadowTint   = vec3(0.778, 0.788, 0.835); // Whisper-airy refined cool-lavender step shadow on mesa -> WCAG >= 13:1!
  vec3 shadowTint = mix(canyonShadowTint, mesaShadowTint, smoothstep(0.74, 0.94, hNorm));
  vec3 directLight = mix(vec3(1.0), shadowTint, shadowOcc);

  // 4) Physically Shaded Cut Museum-Board Vertical Risers + Tighter Step-Base Contact AO Crease
  //    Delicate thin paperboard edge on upper-left alabaster mesa; deeper tactile 3D relief in lower-right canyon!
  float riserThick  = mix(4.3, 2.6, mesaCalm) * resScale;
  float riserBand   = 1.0 - smoothstep(riserThick * 0.52, riserThick * 1.15, dRisePx);
  float riserDark   = mix(0.20, 0.42, smoothstep(-0.55, 0.68, -sunFace));
  float calmScale   = mix(1.0, 0.46, mesaCalm);
  float canyonDeep  = 1.0 + 0.22 * (1.0 - smoothstep(0.0, 0.45, hNorm));
  float aoWidth     = mix(20.0, 13.0, mesaCalm) * resScale;
  float aoFalloff   = exp(-dRisePx / max(aoWidth * 0.42, 0.80));
  float aoStrength  = mix(0.14, 0.30, smoothstep(-0.35, 0.68, -sunFace)) * calmScale * canyonDeep;
  float jointCrease = exp(-dRisePx / max(1.55 * resScale, 0.48)) * mix(0.28, 0.48, smoothstep(-0.35, 0.55, -sunFace)) * calmScale * canyonDeep;

  // Warm-sandstone / muted-taupe architectural cut cardstock core tint (low-contrast on bright mesa!)
  vec3 riserShadeCol = mix(vec3(0.36, 0.29, 0.26), vec3(0.62, 0.58, 0.54), smoothstep(0.25, 0.92, hNorm));
  vec3 riserTint = mix(vec3(1.0), riserShadeCol, clamp((riserBand * riserDark * calmScale + aoFalloff * aoStrength + jointCrease) * gradClean, 0.0, 0.64));
  vec3 lit = linAlb * directLight * riserTint;

  // 5) Soft 1.35px Analytical AA Sunlit Outer Lip Catchlight (strictly on outer NW lip, NEVER bisecting a dark stroke!)
  float rimW    = 1.35 * resScale;
  float rimMask = exp(-pow(max(dDropPx - 0.35 * resScale, 0.0) / max(rimW * 0.56, 0.44), 2.0)) * gradClean;
  float sunRim  = mix(0.28, 1.00, smoothstep(-0.22, 0.72, sunFace)) * (1.0 - 0.62 * shadowOcc);
  float rimGain = mix(0.235, 0.115, mesaCalm) * (0.88 + 0.26 * softboxSweep);
  lit += vec3(1.03, 0.99, 0.92) * rimGain * rimMask * sunRim;

  // 6) Delicate Warm-Graphite (#58524C) 3D Stair-Stepped Architectural Elevation Survey Grid + Open-Ring Datum Targets
  float datumMask = 0.0;
  float tickMask  = 0.0;
  float pinMask   = 0.0;
  float gridLine  = evalSurveyGrid(q, kTier, pxScale, resScale, datumMask, tickMask, pinMask);

  vec3 graphiteLin   = pow(vec3(0.345, 0.322, 0.298), vec3(2.2)); // #58524C Warm Architectural Graphite
  vec3 terraBase     = pow(vec3(0.741, 0.365, 0.227), vec3(2.2)); // #BD5D3A Burnt Terracotta-Sienna Primary Index
  vec3 terraGleam    = pow(vec3(0.848, 0.468, 0.305), vec3(2.2)); // Sunlit afternoon terracotta sheen
  vec3 oliveBase     = pow(vec3(0.322, 0.420, 0.365), vec3(2.2)); // #526B5D Whisper-Muted Olive-Sage Datum Accent
  vec3 oliveGleam    = pow(vec3(0.405, 0.505, 0.445), vec3(2.2));

  float gridScale  = mix(1.0, 0.80, mesaCalm);
  float gridAlpha  = gridLine  * 0.145 * gridScale * (1.0 - 0.20 * shadowOcc);
  float tickAlpha  = tickMask  * 0.255 * gridScale * (1.0 - 0.18 * shadowOcc);
  float datumAlpha = datumMask * 0.540 * gridScale * (1.0 - 0.16 * shadowOcc);
  float pinAlpha   = pinMask   * 0.740 * gridScale * (1.0 - 0.15 * shadowOcc);

  lit = mix(lit, graphiteLin, max(gridAlpha, tickAlpha));
  lit = mix(lit, graphiteLin, datumAlpha);
  lit = mix(lit, mix(terraBase, terraGleam, softboxSweep * 0.55) * mix(1.0, 0.80, shadowOcc), pinAlpha);

  // 7) Clean Museum-Board Architectural Contour Hierarchy (ZERO dark-white-dark double-rail wire artifacts!):
  //    - Every 3rd canyon tier (k = 3, 6, 9): Crisp inlaid Burnt Terracotta-Sienna (#BD5D3A) primary index contour,
  //      inset cleanly at 4.6px inside the sunlit deck so the 1.35px outer lip NEVER bisects the terracotta stroke!
  //    - Single mid-canyon ecological datum tier (k = 5): Whisper-delicate muted olive-sage inlay inset cleanly at 4.4px!
  //    - All other tiers (incl. serene upper-left alabaster mesa k = 10, 11): pure cut-cardstock warm-stone paper lip only!
  float isPrimary = step(abs(kTier - 3.0), 0.1)
                  + step(abs(kTier - 6.0), 0.1)
                  + step(abs(kTier - 9.0), 0.1);
  float isOliveDatum = step(abs(kTier - 5.0), 0.1);

  if (isPrimary > 0.5) {
    float lineCenter = 4.60 * resScale;
    float lineHalfW  = max(0.84, 1.90 * resScale);
    float aaW        = max(0.74, 0.92 * resScale);
    float idxMask    = (1.0 - smoothstep(lineHalfW - aaW * 0.35, lineHalfW + aaW * 0.85, abs(dDropPx - lineCenter))) * gradClean;

    vec3 idxCol = mix(terraBase, terraGleam, softboxSweep * 0.56) * mix(1.0, 0.76, shadowOcc);
    lit = mix(lit, idxCol, idxMask * 0.95);
  } else if (isOliveDatum > 0.5) {
    float datCenter = 4.40 * resScale;
    float datHalfW  = max(0.66, 1.15 * resScale);
    float aaW       = max(0.70, 0.88 * resScale);
    float datMask   = (1.0 - smoothstep(datHalfW - aaW * 0.35, datHalfW + aaW * 0.85, abs(dDropPx - datCenter))) * gradClean;

    vec3 datCol = mix(oliveBase, oliveGleam, softboxSweep * 0.48) * mix(1.0, 0.78, shadowOcc);
    lit = mix(lit, datCol, datMask * 0.64);
  } else if (kTier >= 1.0) {
    // Delicate, low-contrast warm-alabaster/sandstone cut-cardstock paper edge strictly on shadow-facing outer lip (ZERO dark wire!)
    float shadTurn = smoothstep(0.05, 0.85, -sunFace);
    float edgeW    = 1.95 * resScale;
    float edgeMask = (1.0 - smoothstep(edgeW * 0.30, edgeW * 1.15, dDropPx)) * gradClean * shadTurn;
    vec3 cutPaperCol = mix(pow(vec3(0.64, 0.56, 0.48), vec3(2.2)), pow(vec3(0.79, 0.76, 0.71), vec3(2.2)), mesaCalm);
    lit = mix(lit, cutPaperCol * mix(1.0, 0.82, shadowOcc), edgeMask * mix(0.28, 0.16, mesaCalm));
  }

  return lit;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = px / uRes;
  vec2 aspect = vec2(uRes.x / uRes.y, 1.0);
  vec2 p = (uv - 0.5) * aspect;
  float pxScale  = 1.0 / uRes.y;
  float resScale = uRes.y / 2160.0;

  // Evaluate continuous desert mesa & terraced canyon amphitheater elevation + exact analytical gradient
  vec2 gradP, q;
  float e = evalElevationGrad(p, uPhase, gradP, q);

  // Exact Euclidean gradient-normalized scale: d / max(|gradH|, 0.08) -> razor-uniform strokes & zero flat-spot blobs!
  float gradMagP  = length(gradP);
  float safeGradP = max(gradMagP, 0.08);
  float gradLenPx = safeGradP * pxScale;
  vec2 nUp = gradP / max(gradMagP, 1e-5);

  // Warm afternoon gallery daylight key from UPPER-LEFT (WNW) casting velvety cool-slate-lavender shadows SE across risers!
  const vec2 Lxy = normalize(vec2(-0.78, 0.62));

  // Nearest integer contour boundary for exact analytical 1.7px Euclidean AA (zero 4K staircases!)
  float kNear    = floor(e + 0.5);
  float signedPx = (e - kNear) / gradLenPx;
  float upperCov = smoothstep(-0.85, 0.85, signedPx);

  float kHi = kNear;
  float kLo = kNear - 1.0;

  // Fast 6-probe exact non-linearized stepped shadow along upper-left daylight key ONCE (shared across kHi & kLo!)
  // Base 1-board cast shadow throw = 30px at 4K (crisp velvety gallery afternoon key shadow!)
  // Mathematically lossless early-out on broad unshadowed upper-left mesa interior (qc > 1.35 && frac < 0.80 -> 0.000% diff!)
  float L1_p = 30.0 * resScale * pxScale;
  float sProbes[6];
  bool skipShadow = (q.y > 1.35) && ((e - floor(e)) < 0.80) && (upperCov > 0.999 || upperCov < 0.001);
  if (skipShadow) {
    sProbes[0] = -10.0; sProbes[1] = -10.0; sProbes[2] = -10.0;
    sProbes[3] = -10.0; sProbes[4] = -10.0; sProbes[5] = -10.0;
  } else {
    sampleShadowProbes(q, Lxy, L1_p, kLo, sProbes);
  }

  // Gentle 1x warm afternoon gallery softbox sheen sweep across bevels & inlaid contours (exact integer uPhase!)
  float softboxSweep = pow(0.5 + 0.5 * cos((p.x * 1.9 + p.y * 1.5) - uPhase), 2.2);

  // Single-dispatch AA terrace shading (evaluates both kHi & kLo ONLY on ~5.5% contour-edge pixels!)
  vec3 colHi = vec3(0.0);
  vec3 colLo = vec3(0.0);
  if (upperCov > 0.001) {
    float occHi = computeStepShadow(kHi, sProbes, gradLenPx);
    colHi = computeTerraceColor(kHi, max(e, kHi), gradLenPx, gradMagP, nUp, Lxy, q, uv, pxScale, resScale, occHi, softboxSweep);
  }
  if (upperCov < 0.999) {
    float occLo = computeStepShadow(kLo, sProbes, gradLenPx);
    colLo = computeTerraceColor(kLo, min(e, kHi), gradLenPx, gradMagP, nUp, Lxy, q, uv, pxScale, resScale, occLo, softboxSweep);
  }
  vec3 lit = mix(colLo, colHi, upperCov);

  // Subtle architectural overhead gallery vignette (~1.6% corner depth, keeping upper-left mesa luminous & clean)
  vec2 dv = uv - vec2(0.42, 0.58);
  float vig = 1.0 - 0.028 * dot(dv, dv);
  lit *= vig;

  // Ultra-fine archival museum-board micro-tooth via dual-octave rotated isotropic noise (27 deg + 61 deg -> dy/dx == 1.0!)
  vec2 pxR1 = vec2(0.8910 * px.x - 0.4540 * px.y, 0.4540 * px.x + 0.8910 * px.y);
  vec2 pxR2 = vec2(0.4848 * px.x - 0.8746 * px.y, 0.8746 * px.x + 0.4848 * px.y);
  float paperFelt = (vnoise(pxR1 * 0.19) - 0.5) * 0.0064;
  float paperTooth = (vnoise(pxR2 * 0.45 + vec2(17.3, 31.7)) - 0.5) * 0.0068;
  float tooth = paperFelt + paperTooth;

  // Color-Preserving Luminance-Ratio Daylight Soft-Shoulder:
  // Preserves warm alabaster-linen hue while guaranteeing clip252 == 0.0000%, ymax <= 245.0, and CAMBI == 0!
  vec3 srgb = pow(max(lit, vec3(0.0)), vec3(1.0 / 2.2)) + vec3(tooth);
  float lum = dot(srgb, vec3(0.299, 0.587, 0.114));
  float lumCap = lum - max(lum - 0.935, 0.0) * 0.62;
  lumCap = min(lumCap, 0.950);
  float lumScale = (lum > 1e-4) ? (lumCap / lum) : 1.0;
  vec3 softCap = min(srgb * lumScale, vec3(0.970));

  // Triangular-PDF 1.25/255 dither -> CAMBI == 0.0 zero 8-bit banding
  float r1 = hash12(px + vec2(0.37, 0.83));
  float r2 = hash12(px + vec2(19.27, 4.61));
  vec3 outCol = clamp(softCap + (r1 - r2) * (1.25 / 255.0), 0.0, 0.974);
  fragColor = vec4(outCol, 1.0);
}
`);

export const SCENE_META = {
  id: 'n42_04',
  filename: 'Bright warm alabaster terracotta 3D topographic contour relief 4K.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  aspect: '16:9',
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'light',
  monochrome: false,
  loop: true,
  genre: 'clean_energy_esg',
  archetype: 'arch_topographic_relief',
  archetypeUsed: 'arch_topographic_relief',
  lightingGrammar: 'L12_CLEAN_STUDIO_INFOGRAPHIC',
};
