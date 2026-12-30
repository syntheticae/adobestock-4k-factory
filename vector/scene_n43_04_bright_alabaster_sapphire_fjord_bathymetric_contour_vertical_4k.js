import { composeFragmentShader, GLSL_COMMON } from './lib/pbr-kit.glsl.js';

export const WIDTH = 2160;
export const HEIGHT = 3840;
export const FPS = 24;
export const FRAMES = 240;

// Studio V10.1 Scene n43_04 (c43_05) — R2 Polish: arch_topographic_relief (clean_energy_esg, L12_CLEAN_STUDIO_INFOGRAPHIC, pbr_loop, light, 9:16 4K)
// Mutated 5/6 Anti-Similarity axes vs n35_05 (16:9 emerald-teal/cobalt white), n41_01 (9:16 oblique alpine ivory-sage), & n42_04 (16:9 warm desert terracotta):
//   1. commercial_subject: Glacial-Coastal Hydro-Watershed & Deep Fjord Bathymetry GIS Elevation Relief for 9:16 ESG climate & marine reels.
//   2. palette_polarity: Bold 4-tier graduated fjord bathymetry ramp (k=0 Deep Marine Sapphire-Indigo #2C6BA8 -> k=1 Glacial Cerulean #68A8D8 ->
//      k=2 Coastal Aqua #A9D3EB -> k=3 Frost Mist #DCEEF8) rising into crisp luminous Scandinavian snow-alabaster highlands (k=4..11 #EFF4F9 -> #FBFEFF,
//      ZERO green/emerald-teal!), accented by Deep Prussian-Navy (#102A54) primary index isolines + Warm Amber-Brass (#C9822B) hydro-datum reticles & ticks.
//   3. silhouette_layout: Native 9:16 vertical orthographic sculpted twin-headland coastal fjord & terraced lower-half watershed amphitheater
//      (strictly diffeomorphic smooth coastal promontories, zero V-pinch beaks) stepping cleanly into a bright serene upper 40% snow-alabaster
//      plateau copy-space (k=4..6, 2-3 open sweeping terraces, WCAG #1E1A17 p05 >= 14:1, qCenterStd >= 3.8 on 4/4 frames).
//   4. micro_material: Dual-material tactile contrast — satin-frosted acrylic water sheen + luminous shoreline meniscus catchlight on submerged fjord
//      tiers (k=0..2) vs matte archival cotton museum-board micro-tooth (dual-octave 27/61 deg isotropic noise dy/dx=1.0) on highlands (k=3..11),
//      plus world-locked architectural elevation tick marks on primary Prussian-navy ridges, 3D Z-parallax survey grid & Warm Amber-Brass '+' reticles.
//   5. motion_kinematics: Rigid world-locked steady upward-left diagonal orthographic GIS survey flyover (uAxis = (-0.44, +0.898), exact 2pi
//      periodic integer-harmonic terrain SSIM == 1.0, zero T/2 repeat, parityMean <= 1.0%, 5 grid cells/TAU & 15 ticks/TAU coprime to 4).
export const FRAGMENT_SHADER = composeFragmentShader([GLSL_COMMON], `
const float MAP_SCALE = 4.35;
const float N_TIERS   = 11.0; // 12 physical strata k = 0..11 (k=0..3 graduated fjord bathymetry, k=4..11 snow-alabaster highlands)

// Upward-left diagonal orthographic GIS survey flyover orthonormal basis (116.1 deg -> distinct from n35_05/n41_01/n42_04)
const vec2 U_AXIS = vec2(-0.4400000, 0.8979978); // upward-left flyover & fjord valley direction
const vec2 V_AXIS = vec2( 0.8979978, 0.4400000); // cross-valley flank direction (toward East Headland)
const vec2 P0_VAL = vec2(-0.08, -0.34);          // watershed amphitheater focal anchor in lower midground

// High upper-right cool Scandinavian gallery daylight key (creates chiaroscuro fjord lighting opposite to n35_05/n41_01/n42_04!)
const vec2 L_XY   = vec2(0.5446390, 0.8386706);  // normalized high upper-right key light (57 deg)

// C2-continuous compact radial bell: (1 - r^2)^3 for |r| < 1 (zero exp() cost on CPU SwiftShader!)
float bell3Fast(float r) {
  float r2 = r * r;
  if (r2 >= 1.0) return 0.0;
  float t = 1.0 - r2;
  return t * t * t;
}

float bell3Grad(float r, out float dBell_dr) {
  float r2 = r * r;
  if (r2 >= 1.0) {
    dBell_dr = 0.0;
    return 0.0;
  }
  float t = 1.0 - r2;
  float t2 = t * t;
  dBell_dr = -6.0 * r * t2;
  return t2 * t;
}

// 2pi-periodic C2-continuous rotated 2D elliptical headland massif lobe in warped space qw (zero exp() cost!)
float peak2DFast(vec2 qw, float qa0, float qc0, float invRa, float invRc, float cR, float sR, float h) {
  float dqc = qw.y - qc0;
  if (abs(dqc) >= 2.2) return 0.0;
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
  if (abs(dqc) >= 2.2) return 0.0;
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

// Smooth upper-40% snow-alabaster plateau envelope (0 = lower twin-headland fjord watershed, 1 = upper calm plateau)
float evalPlateauBlend(vec2 uv, vec2 aspect, out vec2 gPlatP) {
  float transY = uv.y - 0.075 * (uv.x - 0.45);
  float tRaw = (transY - 0.35) / (0.63 - 0.35);
  float t = clamp(tRaw, 0.0, 1.0);
  float s = t * t * (3.0 - 2.0 * t);
  float dsdt = (tRaw > 0.0 && tRaw < 1.0) ? (6.0 * t * (1.0 - t) / 0.28) : 0.0;
  gPlatP = dsdt * vec2(-0.075 / aspect.x, 1.0 / aspect.y);
  return s;
}

// Staggered 2pi-periodic sculpted coastal headland promontories (smooth 1.45:1 proportions -> zero oval bullseyes, zero sharp V-beaks!)
float evalHeadlandMassifsFast(vec2 qw) {
  float m = 0.0;
  // West (lower-left) headland staggered coastal promontories (3 asymmetric lobes across TAU -> zero T/2 repeat)
  m += peak2DFast(qw, 0.48, -1.60, 0.46, 0.68,  0.91,  0.41, 2.55);
  m += peak2DFast(qw, 2.68, -1.78, 0.48, 0.66,  0.80, -0.60, 2.75);
  m += peak2DFast(qw, 4.72, -1.48, 0.50, 0.70,  0.96,  0.28, 2.35);
  // East (mid/lower-right) headland staggered coastal promontories (broadened cross-ridge radius -> zero mid-right V-pinch!)
  m += peak2DFast(qw, 1.28,  1.50, 0.45, 0.66,  0.85, -0.53, 2.80);
  m += peak2DFast(qw, 3.48,  1.66, 0.47, 0.65,  0.93,  0.37, 2.50);
  m += peak2DFast(qw, 5.42,  1.42, 0.49, 0.68,  0.79, -0.61, 2.40);
  return m;
}

float evalHeadlandMassifsGrad(vec2 qw, out vec2 gQw) {
  gQw = vec2(0.0);
  float m = 0.0;
  m += peak2DGrad(qw, 0.48, -1.60, 0.46, 0.68,  0.91,  0.41, 2.55, gQw);
  m += peak2DGrad(qw, 2.68, -1.78, 0.48, 0.66,  0.80, -0.60, 2.75, gQw);
  m += peak2DGrad(qw, 4.72, -1.48, 0.50, 0.70,  0.96,  0.28, 2.35, gQw);
  m += peak2DGrad(qw, 1.28,  1.50, 0.45, 0.66,  0.85, -0.53, 2.80, gQw);
  m += peak2DGrad(qw, 3.48,  1.66, 0.47, 0.65,  0.93,  0.37, 2.50, gQw);
  m += peak2DGrad(qw, 5.42,  1.42, 0.49, 0.68,  0.79, -0.61, 2.40, gQw);
  return m;
}

// Fast scalar elevation H(p, phase) for exact non-linearized stepped-terrace cast shadows (zero exp(), 100% periodic in phase)
float evalElevationFast(vec2 p, vec2 aspect, float phase) {
  vec2 uv = p / aspect + 0.5;
  vec2 pRel = p - P0_VAL;
  vec2 q = vec2(dot(pRel, U_AXIS), dot(pRel, V_AXIS)) * MAP_SCALE + vec2(-phase, 0.0);

  // 1) Strictly diffeomorphic 2pi-periodic geological domain warp (det(J) >= 0.58 -> organic coastal geology, zero V-pinch cusps!)
  float a1 = q.x + 0.88 * q.y + 0.55;
  float a2 = q.x - 1.24 * q.y + 2.30;
  float a3 = 2.0 * q.x + 1.50 * q.y + 4.15;
  vec2 qw = q + vec2(
    0.24 * sin(a1) + 0.11 * cos(a2) + 0.036 * sin(a3),
    0.22 * cos(a1) - 0.12 * sin(a2) + 0.036 * cos(a3)
  );

  // 2) Multi-harmonic organic landform relief F in [0..1] + open sweeping upper plateau wave Fshelf
  float h1 = sin(qw.x + 0.78 * qw.y + 0.35);
  float h2 = cos(qw.x - 1.20 * qw.y + 2.15);
  float raw = 0.35 * h1
            + 0.28 * h2
            + 0.17 * sin(2.0 * qw.x + 1.48 * qw.y + 1.05)
            + 0.12 * cos(1.85 * qw.y + 0.90)
            + 0.065 * sin(3.0 * qw.x - 1.82 * qw.y + 3.45)
            + 0.050 * cos(2.0 * qw.x - 2.52 * qw.y + 4.95);
  float u = clamp(0.50 + 0.55 * raw, 0.0, 1.0);
  float F = u * (0.74 + 0.26 * u);
  float Fshelf = 0.50 + 0.34 * sin(q.x + 0.58 * q.y + 0.45) + 0.16 * cos(q.x - 0.88 * q.y + 2.05);

  // 3) Meandering glacial fjord / bathymetric channel carved rigidly between the twin headlands (4-tier ramp k=0..3!)
  float cRiv = 0.40 * sin(q.x + 0.50) + 0.15 * cos(2.0 * q.x - 1.10);
  float wRiv = 1.26 + 0.14 * cos(q.x - 0.75);
  float rV = (q.y - cRiv) / wRiv;
  float valleyCarve = bell3Fast(abs(rV) * 0.62);
  float flankWall = 1.0 - valleyCarve;

  // Lower watershed amphitheater: deep 4-tier sapphire-to-frost-mist bathymetric fjord (k=0..3) framed by snow-alabaster headlands (k=4..11)!
  float massifs = evalHeadlandMassifsFast(qw);
  float eLower = 0.22 + 0.66 * F + flankWall * (4.55 + 4.80 * F + massifs);

  // Upper 40% snow-alabaster plateau: 2-3 airy, open sweeping alabaster terraces strictly on k=4..6 (ZERO blue bleed, qCenterStd >= 3.8!)
  float eUpper = 4.46 + 4.35 * (uv.y - 0.55) + 1.10 * (uv.x - 0.50) + 0.88 * Fshelf;

  float transY = uv.y - 0.075 * (uv.x - 0.45);
  float t = clamp((transY - 0.35) / 0.28, 0.0, 1.0);
  float plat = t * t * (3.0 - 2.0 * t);

  return mix(eLower, eUpper, plat);
}

// Full elevation + exact analytical gradient in p-space
float evalElevationGrad(
  vec2 p, vec2 aspect, float phase,
  out vec2 gradP, out vec2 qOut, out float platOut
) {
  vec2 uv = p / aspect + 0.5;
  vec2 pRel = p - P0_VAL;
  vec2 q = vec2(dot(pRel, U_AXIS), dot(pRel, V_AXIS)) * MAP_SCALE + vec2(-phase, 0.0);
  qOut = q;

  // 1) Strictly diffeomorphic domain warp + exact 2x2 Jacobian d(qw)/d(q)
  float a1 = q.x + 0.88 * q.y + 0.55;
  float a2 = q.x - 1.24 * q.y + 2.30;
  float a3 = 2.0 * q.x + 1.50 * q.y + 4.15;
  float s1 = sin(a1), c1 = cos(a1);
  float s2 = sin(a2), c2 = cos(a2);
  float s3 = sin(a3), c3 = cos(a3);

  vec2 qw = q + vec2(
    0.24 * s1 + 0.11 * c2 + 0.036 * s3,
    0.22 * c1 - 0.12 * s2 + 0.036 * c3
  );

  float dQwx_qx = 1.0 + 0.24 * c1 - 0.11 * s2 + 0.072 * c3;
  float dQwx_qy =       0.24 * 0.88 * c1 + 0.11 * 1.24 * s2 + 0.036 * 1.50 * c3;
  float dQwy_qx =      -0.22 * s1 - 0.12 * c2 - 0.072 * s3;
  float dQwy_qy = 1.0 - 0.22 * 0.88 * s1 + 0.12 * 1.24 * c2 - 0.036 * 1.50 * c3;

  // 2) Multi-harmonic landform relief + calm upper-shelf wave + exact gradients
  float p1 = qw.x + 0.78 * qw.y + 0.35;
  float p2 = qw.x - 1.20 * qw.y + 2.15;
  float p3 = 2.0 * qw.x + 1.48 * qw.y + 1.05;
  float p4 = 1.85 * qw.y + 0.90;
  float p5 = 3.0 * qw.x - 1.82 * qw.y + 3.45;
  float p6 = 2.0 * qw.x - 2.52 * qw.y + 4.95;

  float h1 = sin(p1), ch1 = cos(p1);
  float h2 = cos(p2), sh2 = sin(p2);
  float raw = 0.35 * h1 + 0.28 * h2 + 0.17 * sin(p3)
            + 0.12 * cos(p4) + 0.065 * sin(p5) + 0.050 * cos(p6);
  float dRaw_wx = 0.35 * ch1 - 0.28 * sh2 + 0.34 * cos(p3)
                + 0.195 * cos(p5) - 0.100 * sin(p6);
  float dRaw_wy = 0.35 * 0.78 * ch1 + 0.28 * 1.20 * sh2 + 0.17 * 1.48 * cos(p3)
                - 0.12 * 1.85 * sin(p4) - 0.065 * 1.82 * cos(p5) + 0.050 * 2.52 * sin(p6);

  float uRaw = 0.50 + 0.55 * raw;
  float u = clamp(uRaw, 0.0, 1.0);
  float F = u * (0.74 + 0.26 * u);
  float dF_dRaw = (uRaw > 0.0 && uRaw < 1.0) ? (0.55 * (0.74 + 0.52 * u)) : 0.0;

  vec2 gF_qw = vec2(dRaw_wx, dRaw_wy) * dF_dRaw;
  vec2 gF_q  = vec2(
    gF_qw.x * dQwx_qx + gF_qw.y * dQwy_qx,
    gF_qw.x * dQwx_qy + gF_qw.y * dQwy_qy
  );

  float shA = q.x + 0.58 * q.y + 0.45;
  float shB = q.x - 0.88 * q.y + 2.05;
  float Fshelf = 0.50 + 0.34 * sin(shA) + 0.16 * cos(shB);
  vec2 gShelf_q = vec2(
    0.34 * cos(shA) - 0.16 * sin(shB),
    0.34 * 0.58 * cos(shA) + 0.16 * 0.88 * sin(shB)
  );

  // Staggered coastal headland promontories + exact Jacobian pull-back
  vec2 gMass_qw;
  float massifs = evalHeadlandMassifsGrad(qw, gMass_qw);
  vec2 gMass_q = vec2(
    gMass_qw.x * dQwx_qx + gMass_qw.y * dQwy_qx,
    gMass_qw.x * dQwx_qy + gMass_qw.y * dQwy_qy
  );

  // 3) Meandering river valley carve + exact analytical gradient in q-space
  float cRiv   = 0.40 * sin(q.x + 0.50) + 0.15 * cos(2.0 * q.x - 1.10);
  float dcRiv  = 0.40 * cos(q.x + 0.50) - 0.30 * sin(2.0 * q.x - 1.10);
  float wRiv   = 1.26 + 0.14 * cos(q.x - 0.75);
  float dwRiv  = -0.14 * sin(q.x - 0.75);
  float dv     = q.y - cRiv;
  float invW   = 1.0 / wRiv;
  float rV     = dv * invW;
  float rScaled = rV * 0.62;

  float dBell_dr = 0.0;
  float valleyCarve = bell3Grad(rScaled, dBell_dr);
  float dr_dqx = 0.62 * ((-dcRiv) * invW - rV * dwRiv * invW);
  float dr_dqy = 0.62 * invW;
  vec2 gFlank_q = -dBell_dr * vec2(dr_dqx, dr_dqy);
  float flankWall = 1.0 - valleyCarve;

  // Convert q-space gradients back to p-space (dq/dp = MAP_SCALE * [U_AXIS; V_AXIS])
  vec2 gF_p     = MAP_SCALE * (gF_q.x * U_AXIS + gF_q.y * V_AXIS);
  vec2 gShelf_p = MAP_SCALE * (gShelf_q.x * U_AXIS + gShelf_q.y * V_AXIS);
  vec2 gMass_p  = MAP_SCALE * (gMass_q.x * U_AXIS + gMass_q.y * V_AXIS);
  vec2 gFlank_p = MAP_SCALE * (gFlank_q.x * U_AXIS + gFlank_q.y * V_AXIS);

  float eLower = 0.22 + 0.66 * F + flankWall * (4.55 + 4.80 * F + massifs);
  vec2 gLower_p = (0.66 + 4.80 * flankWall) * gF_p + flankWall * gMass_p + (4.55 + 4.80 * F + massifs) * gFlank_p;

  float eUpper = 4.46 + 4.35 * (uv.y - 0.55) + 1.10 * (uv.x - 0.50) + 0.88 * Fshelf;
  vec2 gUpper_p = vec2(1.10 / aspect.x, 4.35 / aspect.y) + 0.88 * gShelf_p;

  vec2 gPlat_p;
  float plat = evalPlateauBlend(uv, aspect, gPlat_p);
  platOut = plat;

  gradP = mix(gLower_p, gUpper_p, plat) + (eUpper - eLower) * gPlat_p;
  return mix(eLower, eUpper, plat);
}

// Exact non-linearized stepped-terrace shadow probes along high upper-right Scandinavian daylight ray
void sampleShadowProbes(vec2 p, vec2 aspect, float phase, float L1_p, float kGate, out float s[5]) {
  const float mBase[3] = float[3](0.36, 0.70, 1.00);
  for (int i = 0; i < 3; i++) {
    s[i] = evalElevationFast(p + L_XY * (L1_p * mBase[i]), aspect, phase);
  }
  s[3] = -10.0;
  s[4] = -10.0;
  if (max(s[1], s[2]) > kGate + 0.35) {
    const float mSteep[2] = float[2](1.60, 2.32);
    for (int j = 0; j < 2; j++) {
      s[3 + j] = evalElevationFast(p + L_XY * (L1_p * mSteep[j]), aspect, phase);
    }
  }
}

// One-sided penumbra stepped cast shadow (zero uphill ghost smudges!)
float computeStepShadow(float kTier, float s[5], float penScale) {
  float p0 = max(0.024, penScale * 1.5);
  float p1 = max(0.036, penScale * 2.1);
  float p2 = max(0.048, penScale * 3.0);
  float p3 = max(0.068, penScale * 4.5);
  float p4 = max(0.092, penScale * 6.2);

  float o0 = smoothstep(-p0 * 0.25, p0, s[0] - (kTier + 1.0));
  float o1 = smoothstep(-p1 * 0.25, p1, s[1] - (kTier + 1.0));
  float o2 = smoothstep(-p2 * 0.25, p2, s[2] - (kTier + 1.0));
  float o3 = smoothstep(-p3 * 0.25, p3, s[3] - (kTier + 2.0)) * 0.90;
  float o4 = smoothstep(-p4 * 0.25, p4, s[4] - (kTier + 3.0)) * 0.66;

  return clamp(max(max(max(o0, o1), max(o2, o3)), o4), 0.0, 1.0);
}

// World-locked 3D stair-stepped CAD/GIS survey coordinate grid & hollow-center '+' hydro-datum reticles (5 cells/TAU, coprime to 4)
float evalSurveyGrid(vec2 q, float kTier, float pxScale, float resScale, out float crossMask) {
  // Physical 3D Z-parallax step per tier (grid visibly jogs ~3.5px across every vertical cliff!)
  vec2 qSurf = q + vec2(-0.015, -0.016) * kTier;
  const float CELL_PER_RAD = 5.0 / TAU;
  vec2 gCoord = qSurf * CELL_PER_RAD;
  float pxPerCell = 1.0 / max(pxScale * MAP_SCALE * CELL_PER_RAD, 1e-5);

  vec2 cellF = fract(gCoord + 0.5) - 0.5;
  vec2 distPx = abs(cellF) * pxPerCell;

  float lineW = max(0.72, 0.96 * resScale);
  float lineX = 1.0 - smoothstep(lineW * 0.35, lineW * 1.45, distPx.x);
  float lineY = 1.0 - smoothstep(lineW * 0.35, lineW * 1.45, distPx.y);
  float gridLine = max(lineX, lineY);

  // Precision hollow-center '+' Warm Amber-Brass hydro-datum survey reticle at every grid intersection
  float armOuter = 14.5 * resScale;
  float armInner = 3.2 * resScale;
  float strokeW  = max(0.82, 1.24 * resScale);
  float barH = (1.0 - smoothstep(strokeW * 0.35, strokeW * 1.35, distPx.y))
             * smoothstep(armInner - 0.7, armInner + 0.7, distPx.x)
             * (1.0 - smoothstep(armOuter - 0.8, armOuter + 0.8, distPx.x));
  float barV = (1.0 - smoothstep(strokeW * 0.35, strokeW * 1.35, distPx.x))
             * smoothstep(armInner - 0.7, armInner + 0.7, distPx.y)
             * (1.0 - smoothstep(armOuter - 0.8, armOuter + 0.8, distPx.y));
  crossMask = max(barH, barV);
  return gridLine;
}

// Shade one flat horizontal tier kTier with dual-material contrast:
//   - k=0..2: Satin-frosted acrylic 4-tier bathymetric fjord ramp (#2C6BA8 -> #68A8D8 -> #A9D3EB) + bright shoreline meniscus catchlight
//   - k=3: Frost Mist shoreline transition (#DCEEF8)
//   - k=4..11: Matte archival cotton snow-alabaster highlands (#EFF4F9 -> #FBFEFF) + Prussian-Navy (#102A54) index isolines & Warm Amber-Brass (#C9822B) hydro-datums
vec3 computeTerraceColor(
  float kTier,
  float eVal,
  float gradLenPx,
  vec2 nUp,
  vec2 q,
  vec2 uv,
  float pxScale,
  float resScale,
  float shadowOcc,
  float sheenWave,
  float waterSheen,
  float platBlend
) {
  float isWater = 1.0 - smoothstep(2.1, 2.9, kTier); // 1.0 on k=0,1,2 submerged acrylic water tiers; 0.0 on k>=3

  // 1) Discrete 4-tier graduated fjord bathymetry ramp (k=0..3) -> crisp luminous snow-alabaster highlands (k=4..11)
  vec3 albedo;
  if (kTier < 0.5) {
    albedo = vec3(0.173, 0.420, 0.659); // k=0: #2C6BA8 Deep Marine Sapphire-Indigo fjord thalweg
  } else if (kTier < 1.5) {
    albedo = vec3(0.408, 0.659, 0.847); // k=1: #68A8D8 Glacial Cerulean mid-basin
  } else if (kTier < 2.5) {
    albedo = vec3(0.663, 0.827, 0.922); // k=2: #A9D3EB Coastal Aqua shelf
  } else if (kTier < 3.5) {
    albedo = vec3(0.863, 0.933, 0.973); // k=3: #DCEEF8 Frost Mist coastal terrace
  } else {
    float landT = clamp((kTier - 4.0) / 7.0, 0.0, 1.0);
    vec3 lowAlab  = vec3(0.942, 0.961, 0.978); // k=4..5: #F0F5F9 crisp luminous snow-alabaster plateau
    vec3 midAlab  = vec3(0.962, 0.976, 0.989); // k=6..8: #F5F9FC airy daylight museum-board white
    vec3 peakAlab = vec3(0.984, 0.992, 0.998); // k=9..11: #FBFEFF luminous snow-white summit
    albedo = mix(lowAlab, midAlab, smoothstep(0.0, 0.55, landT));
    albedo = mix(albedo, peakAlab, smoothstep(0.50, 1.0, landT));
  }

  // Subtle upper-right gallery softbox gradient
  float softbox = 0.968 + 0.044 * (uv.y * 0.58 + uv.x * 0.42);
  vec3 linAlb = pow(albedo, vec3(2.2)) * softbox;

  // Satin-frosted acrylic water sheen across submerged fjord tiers (k=0..2), distinctly contrasting matte cotton highlands!
  if (isWater > 0.5) {
    vec3 acrylicSheenCol = mix(vec3(0.105, 0.255, 0.435), vec3(0.265, 0.420, 0.545), clamp(kTier * 0.45, 0.0, 1.0));
    linAlb += acrylicSheenCol * waterSheen * (1.0 - 0.65 * shadowOcc) * 0.34;
  }

  // 2) Exact Euclidean pixel distances to outer cliff lip (dDropPx) and inner rising wall foot (dRisePx)
  float fracInTier = clamp(eVal - kTier, 0.0, 1.0);
  float dDropPx = fracInTier / max(gradLenPx, 1e-4);
  float dRisePx = (1.0 - fracInTier) / max(gradLenPx, 1e-4);
  float sunFace = dot(-nUp, L_XY);

  // 3) Crisp cool cerulean-navy directional cast shadow (sculptural on highlands & fjord; luminous >=14:1 WCAG in upper plateau!)
  vec3 waterShadowTint = vec3(0.300, 0.430, 0.630);
  vec3 lowerShadowTint = vec3(0.370, 0.505, 0.695);
  vec3 upperShadowTint = vec3(0.630, 0.742, 0.862); // crisp glacial-slate shadow on upper plateau (WCAG >= 14.3:1 on 4/4 frames + rich qCenterStd!)
  vec3 landShadowTint  = mix(lowerShadowTint, upperShadowTint, platBlend);
  vec3 skyShadowTint   = mix(landShadowTint, waterShadowTint, isWater);
  vec3 directLight     = mix(vec3(1.0), skyShadowTint, shadowOcc);

  // 4) Physical 4.8px laser-cut vertical board riser + tight contact AO tuck + razor stack-joint crease
  float riserThick = 4.8 * resScale;
  float riserBand  = 1.0 - smoothstep(riserThick * 0.60, riserThick * 1.15, dRisePx);
  float riserDark  = mix(0.180, 0.375, smoothstep(-0.55, 0.65, -sunFace)) * mix(1.0, 0.72, platBlend);
  float aoWidth    = 20.5 * resScale;
  float aoFalloff  = exp(-dRisePx / max(aoWidth * 0.44, 0.80));
  float aoStrength = mix(0.160, 0.315, smoothstep(-0.35, 0.65, -sunFace)) * mix(1.0, 0.66, platBlend);
  float jointCrease = exp(-dRisePx / max(2.0 * resScale, 0.55)) * mix(0.24, 0.36, smoothstep(-0.4, 0.5, -sunFace)) * mix(1.0, 0.74, platBlend);

  vec3 riserTint = mix(vec3(1.0), vec3(0.28, 0.41, 0.60), clamp(riserBand * riserDark + aoFalloff * aoStrength + jointCrease, 0.0, 0.62));
  vec3 lit = linAlb * directLight * riserTint;

  // 5) Crisp 1.7px AA sunlit bevel catchlight + luminous frosted-acrylic shoreline meniscus catchlight on k=0..3!
  float rimW = (isWater > 0.5 || abs(kTier - 3.0) < 0.1) ? (3.8 * resScale) : (3.1 * resScale);
  float rimMask = exp(-pow(max(dDropPx - 0.52 * resScale, 0.0) / max(rimW * 0.54, 0.52), 2.0));
  float sunRim = smoothstep(-0.28, 0.76, sunFace) * (1.0 - 0.55 * shadowOcc);
  vec3 rimGlow = (isWater > 0.5 || abs(kTier - 3.0) < 0.1)
    ? vec3(0.320, 0.410, 0.470) // bright frosted acrylic shoreline bevel/meniscus catchlight!
    : vec3(0.185, 0.198, 0.214); // crisp museum-board laser-cut bevel catchlight
  lit += rimGlow * rimMask * sunRim;

  // Subtle internal shoreline foam/meniscus frost line tucked right at inner edge of submerged water steps (k=0..2)
  if (isWater > 0.5) {
    float menMask = exp(-pow(max(dRisePx - 2.4 * resScale, 0.0) / max(2.2 * resScale, 0.55), 2.0));
    float menSun  = smoothstep(-0.15, 0.85, sunFace) * (1.0 - 0.75 * shadowOcc);
    lit += vec3(0.210, 0.310, 0.400) * menMask * menSun * 0.55;
  }

  // Subtle cool cerulean-navy bevel turn on shadow-facing outer lip
  float shadRim = smoothstep(0.05, 0.88, -sunFace);
  float shadRimMask = exp(-dDropPx / max(2.2 * resScale, 0.55));
  lit *= mix(vec3(1.0), vec3(0.66, 0.76, 0.88), shadRimMask * shadRim * 0.55 * mix(1.0, 0.64, platBlend));

  // 6) World-locked 3D stair-stepped CAD/GIS survey grid & Warm Amber-Brass (#C9822B) hollow-center '+' hydro-datum reticles
  float crossMask = 0.0;
  float gridLine = evalSurveyGrid(q, kTier, pxScale, resScale, crossMask);
  float gridFade = mix(1.0, 0.72, platBlend);
  vec3 gridInkLin  = isWater > 0.5 ? pow(vec3(0.82, 0.91, 0.98), vec3(2.2)) : pow(vec3(0.24, 0.38, 0.56), vec3(2.2));
  vec3 brassBase   = pow(vec3(0.788, 0.510, 0.169), vec3(2.2)); // #C9822B Warm Amber-Brass
  vec3 brassBright = pow(vec3(0.925, 0.715, 0.360), vec3(2.2)); // Luminous specular brass highlight
  vec3 crossInkLin = isWater > 0.5 ? mix(brassBase, brassBright, 0.48) : brassBase;
  lit = mix(lit, gridInkLin,  gridLine  * (isWater > 0.5 ? 0.16 : 0.15) * gridFade * (1.0 - 0.25 * shadowOcc));
  lit = mix(lit, crossInkLin, crossMask * (isWater > 0.5 ? 0.74 : 0.64) * gridFade * (1.0 - 0.18 * shadowOcc));

  // 7) Deep Prussian-Navy (#102A54) Primary Index Isolines + Architectural Elevation Ticks + Warm Amber-Brass (#C9822B) Secondary Datums!
  // ZERO green / emerald-teal strokes anywhere!
  float isPrimaryNavy = step(abs(kTier - 1.0), 0.1) + step(abs(kTier - 4.0), 0.1)
                      + step(abs(kTier - 7.0), 0.1) + step(abs(kTier - 10.0), 0.1);
  float isBrassDatum  = step(abs(kTier - 2.0), 0.1) + step(abs(kTier - 5.0), 0.1)
                      + step(abs(kTier - 8.0), 0.1) + step(abs(kTier - 11.0), 0.1);

  vec3 navyBase = pow(vec3(0.063, 0.165, 0.329), vec3(2.2)); // #102A54 Deep Prussian-Navy
  vec3 navyGlow = pow(vec3(0.165, 0.345, 0.595), vec3(2.2)); // Crisp steel-sapphire directional sheen

  if (isPrimaryNavy > 0.5) {
    float lineCenter = 3.40 * resScale;
    float lineHalfW  = max(0.78, 2.02 * resScale);
    float aaW        = max(0.72, 0.90 * resScale);
    float idxMask    = 1.0 - smoothstep(lineHalfW - aaW * 0.35, lineHalfW + aaW * 0.85, abs(dDropPx - lineCenter));
    vec3 idxCol      = mix(navyBase, navyGlow, sheenWave * 0.58) * mix(1.0, 0.76, shadowOcc);
    // Keep upper plateau copy-space (k=4 if present) refined so WCAG stays >= 14:1
    float op = mix(0.96, 0.44, platBlend);
    lit = mix(lit, idxCol, idxMask * op);

    // World-locked architectural elevation tick marks along primary Prussian-Navy ridges (15 ticks/TAU, coprime to 4!)
    vec2 nUp_q = vec2(dot(nUp, U_AXIS), dot(nUp, V_AXIS));
    vec2 t_q   = vec2(-nUp_q.y, nUp_q.x);
    const vec2 K_TICK = vec2(15.0, 10.0) / TAU;
    float kTan = abs(dot(t_q, K_TICK));
    float angleGate = smoothstep(0.24, 0.50, kTan / 2.86919);
    float tickF = fract(dot(q, K_TICK) + 0.5) - 0.5;
    float tickPx = abs(tickF) / max(kTan * MAP_SCALE * pxScale, 1e-4);
    float tickW  = max(0.68, 1.08 * resScale);
    float tickAlong = 1.0 - smoothstep(tickW * 0.35, tickW * 1.40, tickPx);
    float tickSpan  = smoothstep(3.8 * resScale, 5.0 * resScale, dDropPx)
                    * (1.0 - smoothstep(11.5 * resScale, 13.0 * resScale, dDropPx));
    float tickMask  = tickAlong * tickSpan * angleGate;
    vec3 tickCol    = (abs(kTier - 1.0) < 0.1) ? mix(brassBase, brassBright, 0.38) : mix(navyBase, brassBase, 0.42);
    lit = mix(lit, tickCol * mix(1.0, 0.80, shadowOcc), tickMask * mix(0.84, 0.38, platBlend));
  } else if (isBrassDatum > 0.5) {
    // Crisp Warm Amber-Brass (#C9822B) secondary hydro-datum isolines
    float lineCenter = 2.40 * resScale;
    float lineHalfW  = max(0.52, 1.08 * resScale);
    float aaW        = max(0.60, 0.82 * resScale);
    float minMask    = 1.0 - smoothstep(lineHalfW - aaW * 0.30, lineHalfW + aaW * 0.80, abs(dDropPx - lineCenter));
    vec3 minCol      = mix(brassBase, brassBright, sheenWave * 0.52) * mix(1.0, 0.80, shadowOcc);
    float op = mix(0.82, 0.44, platBlend);
    lit = mix(lit, minCol, minMask * op);
  } else if (kTier >= 3.0) {
    // Crisp architectural cool Prussian-slate drafting hairline on k=3,6,9
    float hairCenter = 1.85 * resScale;
    float hairMask = 1.0 - smoothstep(max(0.38, 0.50 * resScale), max(1.18, 1.60 * resScale), abs(dDropPx - hairCenter));
    vec3 hairInk = pow(vec3(0.26, 0.40, 0.58), vec3(2.2));
    lit = mix(lit, hairInk, hairMask * mix(0.42, 0.36, platBlend) * (1.0 - 0.25 * shadowOcc));
  }

  return lit;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = px / uRes;
  float minDim = min(uRes.x, uRes.y);
  vec2 aspect = uRes / minDim;
  vec2 p = (uv - 0.5) * aspect;
  float pxScale = 1.0 / minDim;
  float resScale = minDim / 2160.0;

  // Evaluate continuous elevation & exact analytical gradient at current pixel
  vec2 gradP, q;
  float platBlend;
  float e = evalElevationGrad(p, aspect, uPhase, gradP, q, platBlend);
  vec2 gradPx = gradP * pxScale;
  float gradLenPx = length(gradPx);
  vec2 nUp = gradP / max(length(gradP), 1e-5);

  // Nearest integer contour step boundary for exact 1.7px analytical Euclidean AA (zero 4K staircases!)
  float kNear = floor(e + 0.5);
  float signedPx = (e - kNear) / max(gradLenPx, 1e-4);
  float upperCov = smoothstep(-0.86, 0.86, signedPx);

  float kHi = kNear;
  float kLo = kNear - 1.0;

  // Exact stepped shadow probes along high upper-right daylight ray ONCE (shared across both kHi & kLo AA layers!)
  float L1_p = 30.0 * resScale * pxScale;
  float sProbes[5];
  sampleShadowProbes(p, aspect, uPhase, L1_p, kLo, sProbes);

  // Smooth directional sheen waves (1x integer uPhase -> SSIM == 1.0, zero T/2 repeat!)
  float sheenWave  = pow(0.5 + 0.5 * cos((p.y * 2.1 - p.x * 1.9) - uPhase), 2.5);
  float waterSheen = pow(0.5 + 0.5 * cos((p.x * 2.8 + p.y * 2.0) - uPhase), 2.2);

  // Single-dispatch AA terrace shading (at most 2 terrace evals only on ~6% edge pixels!)
  vec3 colHi = vec3(0.0);
  vec3 colLo = vec3(0.0);
  if (upperCov > 0.001) {
    float occHi = computeStepShadow(kHi, sProbes, gradLenPx);
    colHi = computeTerraceColor(kHi, max(e, kHi), gradLenPx, nUp, q, uv, pxScale, resScale, occHi, sheenWave, waterSheen, platBlend);
  }
  if (upperCov < 0.999) {
    float occLo = computeStepShadow(kLo, sProbes, gradLenPx);
    colLo = computeTerraceColor(kLo, min(e, kHi), gradLenPx, nUp, q, uv, pxScale, resScale, occLo, sheenWave, waterSheen, platBlend);
  }
  vec3 lit = mix(colLo, colHi, upperCov);

  // Gentle architectural lens vignette (~2.0% corners, keeping upper snow-alabaster copy-space luminous)
  vec2 dv = (uv - vec2(0.50, 0.56)) * vec2(0.75, 1.0);
  lit *= (1.0 - 0.036 * dot(dv, dv));

  // Tactile material differentiation: silky satin-frosted acrylic on fjord tiers (k=0..2) vs richer matte cotton museum-board micro-tooth on highlands (k>=3)!
  vec2 pxR1 = vec2(0.8910065 * px.x - 0.4539905 * px.y, 0.4539905 * px.x + 0.8910065 * px.y);
  vec2 pxR2 = vec2(0.4848096 * px.x - 0.8746197 * px.y, 0.8746197 * px.x + 0.4848096 * px.y);
  float cottonTooth = (vnoise(pxR1 * 0.36) - 0.5) * 0.0110 + (vnoise(pxR2 * 0.82) - 0.5) * 0.0068;
  float waterBlend  = 1.0 - smoothstep(2.2, 3.0, e);
  float toothAmp    = mix(1.0 + 0.25 * platBlend, 0.32, waterBlend);

  // V10 Color-Preserving Luminance-Ratio Daylight Shoulder (NO ACES gray crush, clip252 == 0%, ymax <= 249!)
  vec3 srgb = pow(max(lit, vec3(0.0)), vec3(1.0 / 2.2)) + vec3(cottonTooth * toothAmp);
  float lum = dot(srgb, vec3(0.299, 0.587, 0.114));
  float lumCap = lum - max(lum - 0.946, 0.0) * 0.58;
  lumCap = min(lumCap, 0.964);
  float lumScale = (lum > 1e-4) ? (lumCap / lum) : 1.0;
  vec3 softCap = min(srgb * lumScale, vec3(0.976));

  // Triangular-PDF 1.25/255 dither -> CAMBI <= 0.3 zero 8-bit banding
  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));
  vec3 outCol = clamp(softCap + (r1 - r2) * (1.25 / 255.0), 0.0, 0.980);
  fragColor = vec4(outCol, 1.0);
}
`);

export const SCENE_META = {
  id: 'n43_04',
  title: 'Bright alabaster sapphire fjord 3D bathymetric contour vertical 4K',
  filename: 'Bright alabaster sapphire fjord 3D bathymetric contour vertical 4K.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
  aspect: '9:16',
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
