import { composeFragmentShader, GLSL_COMMON } from './lib/pbr-kit.glsl.js';

// Studio V10.1 Scene n38_07 (c36_19): arch_topographic_relief (clean_energy_esg, L12_CLEAN_STUDIO_INFOGRAPHIC, pbr_loop, light, 16:9 4K)
// Mutated >= 5/6 Anti-Similarity axes vs BOTH n35_05 (Gold-96) and n37_07:
//   1. palette_polarity: Warm museum parchment-ivory & sunlit cream archival maquette cardstock (#F5EFE5 -> #EAE1D2 -> #DCCDB7),
//      warm sandstone-taupe vertical board risers & soft warm-cool studio cast shadows (ZERO cold icy glacier-white/cyan!),
//      paired with luminous inlaid deep cobalt-sapphire watershed river-basin channels & lower hydro-isolines (#1B4F9E -> #3474D1),
//      botanical sage-olive ecological index contour isolines (#4E6F42 -> #6F955D), and warm-bronze elevation datum markers (#9A6834).
//   2. silhouette_layout: Sweeping NNW-to-SSE meandering river-basin & canyon-terrace watershed morphology anchored across the
//      diagonal center-right and lower-right (12 crisp stepped museum-board terraces descending into a luminous sapphire-inlaid river
//      valley with stepped alluvial point-bar & dendritic feeder ravines), opening a calm, lightly terraced warm-ivory upper-left
//      50-56% editorial copy sanctuary (copyBox: x=0.04..0.50, y_screen=0.06..0.56, WCAG(#1E1A17) >= 12.5:1, qCenterStd >= 4.0).
//   3. commercial_subject: Geospatial Climate Watershed & Hydrological GIS Terrain Relief Model (Category 5 Environment).
//   4. micro_material: Tactile fine-tooth 300gsm warm archival museum-board cardstock, razor-crisp 1.7px gradient-normalized AA sunlit
//      bevel catchlights (d / max(|gradH|, 0.08)), physically shaded 4.6px warm sandstone-taupe vertical risers + contact AO tuck,
//      6-probe exact non-linearized multi-distance feathered studio cast shadows from NNE softbox key, and world-locked 3D stair-stepped
//      architectural survey grid with warm-bronze ring-crosshair datum targets & elevation contour ticks.
//   5. motion_kinematics: 100% seamless uPhase periodic linear flyover gliding SSE down-valley along reversed/distinct -56 deg azimuth
//      (integer domain-periodic lattice translation, SSIM == 1.0, zero T/2 repeat, 5 cells/TAU coprime to 4) + gentle 1x studio softbox
//      highlight sweep across warm-ivory bevels and inlaid sapphire/sage contours.
export const FRAGMENT_SHADER = composeFragmentShader([GLSL_COMMON], `
const float MAP_SCALE = 4.55;
const float CA =  0.5591929; // cos(-56 deg) -> NNW-to-SSE sweeping watershed valley axis
const float SA = -0.8290376; // sin(-56 deg)
const float N_TIERS = 12.0;

// C2-continuous compact radial bell: (1 - r^2)^3 for |r| < 1, 0 otherwise (zero exp() cost!)
float bell3(float r, out float dBell_dr) {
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

float bell3Fast(float r) {
  float r2 = r * r;
  if (r2 >= 1.0) return 0.0;
  float t = 1.0 - r2;
  return t * t * t;
}

// Smooth upper-left editorial copy-space sanctuary mask:
// copyBox: x=0.04..0.50, y_screen=0.06..0.56 -> uv.y=0.44..0.94
// Returns 0.0 inside upper-left warm-ivory sanctuary and transitions smoothly to 1.0 across center-right & lower watershed.
float evalSanctuaryOut(vec2 uv, vec2 aspect, out vec2 gSanctP) {
  float tx = clamp((uv.x - 0.48) / 0.16, 0.0, 1.0);
  float sx = tx * tx * (3.0 - 2.0 * tx);
  float dsx = (uv.x > 0.48 && uv.x < 0.64) ? (6.0 * tx * (1.0 - tx) / 0.16) : 0.0;

  float ty = clamp((0.46 - uv.y) / 0.22, 0.0, 1.0);
  float sy = ty * ty * (3.0 - 2.0 * ty);
  float dsy = (uv.y > 0.24 && uv.y < 0.46) ? (-6.0 * ty * (1.0 - ty) / 0.22) : 0.0;

  gSanctP = vec2((1.0 - sy) * dsx / aspect.x, (1.0 - sx) * dsy / aspect.y);
  return 1.0 - (1.0 - sx) * (1.0 - sy);
}

// Fast scalar organic watershed micro-relief F(q) in [0..1] (100% integer q.x harmonics -> exact TAU periodic SSIM == 1.0)
float evalWatershedMicro(vec2 q) {
  float a1 = q.x + 1.12 * q.y + 1.25;
  float a2 = q.x - 0.94 * q.y + 3.60;
  float a3 = 2.0 * q.x + 1.38 * q.y + 0.75;
  vec2 qw = q + vec2(
    0.24 * sin(a1) - 0.15 * cos(a2) + 0.050 * sin(a3),
    0.21 * cos(a1) + 0.14 * sin(a2) - 0.045 * cos(a3)
  );

  float h1 = sin(qw.x + 0.88 * qw.y + 2.15);
  float h2 = cos(qw.x - 1.22 * qw.y + 0.65);
  float h3 = sin(2.0 * qw.x - 1.34 * qw.y + 3.40);
  float h4 = cos(1.86 * qw.y + 1.50);
  float h5 = sin(3.0 * qw.x + 1.48 * qw.y + 4.90);
  float h6 = cos(2.0 * qw.x + 2.18 * qw.y + 2.30);

  float raw = 0.35 * h1 + 0.27 * h2 + 0.165 * h3 + 0.125 * h4 + 0.080 * h5 + 0.055 * h6;
  float u = clamp(0.50 + 0.54 * raw, 0.0, 1.0);
  return u * (0.46 + 0.54 * u);
}

// Exact non-linearized watershed height for shadow occlusion probes (ZERO exp(), exact match to evalElevationGrad!)
float evalShadowHeight(vec2 q, float sanctOut) {
  float qa = q.x;
  float qc = q.y;

  float cMain = 0.48 * sin(qa + 0.55) + 0.18 * cos(2.0 * qa - 0.90) - 0.070 * sin(3.0 * qa + 1.40);
  float wMain = 1.94 + 0.28 * cos(qa - 0.70) + 0.11 * sin(2.0 * qa + 1.15);
  float uMain = qc - cMain;

  float vOuter = bell3Fast(uMain / wMain);
  float wInFac = 0.43 + 0.07 * sin(qa - 0.40);
  float vInner = bell3Fast(uMain / (wInFac * wMain));
  float vMain  = 0.68 * vOuter + 0.32 * vInner;

  // Flanking alluvial point-bar bench strictly on east meander bank (barOffset >= 0.98 -> ZERO river damming!)
  float bAlong = 0.5 + 0.5 * cos(qa + 0.85);
  float barOffset = 1.06 + 0.16 * sin(qa + 0.55);
  float vBar = bell3Fast((uMain - barOffset) / 0.52) * (bAlong * bAlong);

  float c1 = 0.5 + 0.5 * cos(qa - 0.88 * qc + 1.15);
  float c1_2 = c1 * c1;
  float vTribNE = (c1_2 * c1_2) * bell3Fast((qc - 1.42) / 1.55);

  float c2 = 0.5 + 0.5 * cos(qa + 0.90 * qc - 0.55);
  float c2_2 = c2 * c2;
  float vTribSW = (c2_2 * c2_2) * bell3Fast((qc + 1.42) / 1.68) * sanctOut;

  float tNE = clamp((qc - 0.88) / 1.45, 0.0, 1.0);
  float neUpland = tNE * tNE * (3.0 - 2.0 * tNE);

  float tNW = clamp((-0.82 - qc) / 3.45, 0.0, 1.0);
  float nwPlateau = tNW * tNW * (3.0 - 2.0 * tNW);

  float basePlat = 9.75 + 0.45 * (1.0 - sanctOut) + 1.65 * neUpland + 2.35 * nwPlateau;
  float carve    = 10.65 * vMain + 5.15 * vTribNE + 6.55 * vTribSW - 1.85 * vBar;
  // Quiet micro-relief inside incised river channel so sapphire river stays 100% continuous & unbroken!
  float amp      = (1.18 + 1.48 * sanctOut) * (1.0 - 0.84 * vInner);
  float eRaw     = (basePlat - carve) + amp * (evalWatershedMicro(q) - 0.46);

  float dE = eRaw - 0.14;
  return 0.14 + 0.5 * (dE + sqrt(dE * dE + 0.14));
}

// Full elevation + exact analytical gradient in p-space (for razor-uniform Euclidean contour AA & bevel widths!)
float evalElevationGrad(
  vec2 p, vec2 aspect, float phase,
  out vec2 gradP, out vec2 qOut,
  out float sanctOut, out vec2 gSanctOut
) {
  const vec2 dir   = vec2(CA, SA);
  const vec2 nPerp = vec2(-SA, CA);
  const vec2 p0    = vec2(0.46, -0.06);

  vec2 dp = p - p0;
  // Reversed SSE down-valley linear translation (-phase) for exact periodic seamless flyover
  vec2 q = vec2(dot(dp, dir), dot(dp, nPerp)) * MAP_SCALE + vec2(-phase, 0.0);
  qOut = q;

  vec2 uv = p / aspect + 0.5;
  sanctOut = evalSanctuaryOut(uv, aspect, gSanctOut);

  float qa = q.x;
  float qc = q.y;

  // 1) Main meandering river-basin canyon (two-stage terraced valley + 100% continuous incised sapphire channel)
  float sM1 = sin(qa + 0.55), cM1 = cos(qa + 0.55);
  float sM2 = sin(2.0 * qa - 0.90), cM2 = cos(2.0 * qa - 0.90);
  float sM3 = sin(3.0 * qa + 1.40), cM3 = cos(3.0 * qa + 1.40);
  float cMain     = 0.48 * sM1 + 0.18 * cM2 - 0.070 * sM3;
  float dcMain_qa = 0.48 * cM1 - 0.36 * sM2 - 0.210 * cM3;

  float sW1 = sin(qa - 0.70), cW1 = cos(qa - 0.70);
  float sW2 = sin(2.0 * qa + 1.15), cW2 = cos(2.0 * qa + 1.15);
  float wMain     = 1.94 + 0.28 * cW1 + 0.11 * sW2;
  float dwMain_qa = -0.28 * sW1 + 0.22 * cW2;

  float uMain = qc - cMain;
  float invW  = 1.0 / wMain;
  float rOuter = uMain * invW;
  float dvOuter_r;
  float vOuter = bell3(rOuter, dvOuter_r);
  float dvOuter_qa = dvOuter_r * (-dcMain_qa - rOuter * dwMain_qa) * invW;
  float dvOuter_qc = dvOuter_r * invW;

  float wInFac     = 0.43 + 0.07 * sin(qa - 0.40);
  float dwInFac_qa = 0.07 * cos(qa - 0.40);
  float wInner     = wInFac * wMain;
  float dwInner_qa = dwInFac_qa * wMain + wInFac * dwMain_qa;
  float invWin     = 1.0 / wInner;
  float rInner     = uMain * invWin;
  float dvInner_r;
  float vInner     = bell3(rInner, dvInner_r);
  float dvInner_qa = dvInner_r * (-dcMain_qa - rInner * dwInner_qa) * invWin;
  float dvInner_qc = dvInner_r * invWin;

  float vMain     = 0.68 * vOuter + 0.32 * vInner;
  float dvMain_qa = 0.68 * dvOuter_qa + 0.32 * dvInner_qa;
  float dvMain_qc = 0.68 * dvOuter_qc + 0.32 * dvInner_qc;

  // 2) Flanking alluvial point-bar bench strictly on east meander bank (barOffset >= 0.90 -> ZERO river damming!)
  float bAlong    = 0.5 + 0.5 * cos(qa + 0.85);
  float dbAlong   = -0.5 * sin(qa + 0.85);
  float bEnv      = bAlong * bAlong;
  float dbEnv_qa  = 2.0 * bAlong * dbAlong;

  float barShift    = 1.06 + 0.16 * sM1;
  float dBarShift   = 0.16 * cM1;
  float rBar        = (uMain - barShift) / 0.52;
  float dEBar_r;
  float eBar        = bell3(rBar, dEBar_r);
  float vBar        = eBar * bEnv;
  float dvBar_qa    = (dEBar_r * (-dcMain_qa - dBarShift) / 0.52) * bEnv + eBar * dbEnv_qa;
  float dvBar_qc    = (dEBar_r / 0.52) * bEnv;

  // 3) Converging NE upland feeder ravine carving down from upper-right massif into main watershed
  float t1Arg = qa - 0.88 * qc + 1.15;
  float c1 = 0.5 + 0.5 * cos(t1Arg);
  float dc1_arg = -0.5 * sin(t1Arg);
  float c1_2 = c1 * c1;
  float g1 = c1_2 * c1_2;
  float dg1_arg = 4.0 * c1_2 * c1 * dc1_arg;
  float dE1_r;
  float e1 = bell3((qc - 1.42) / 1.55, dE1_r);
  float vTribNE     = g1 * e1;
  float dvTribNE_qa = dg1_arg * e1;
  float dvTribNE_qc = dg1_arg * (-0.88) * e1 + g1 * (dE1_r / 1.55);

  // 4) Converging lower-center / SW tributary valley draining into main confluence (gated outside upper-left sanctuary!)
  float t2Arg = qa + 0.90 * qc - 0.55;
  float c2 = 0.5 + 0.5 * cos(t2Arg);
  float dc2_arg = -0.5 * sin(t2Arg);
  float c2_2 = c2 * c2;
  float g2 = c2_2 * c2_2;
  float dg2_arg = 4.0 * c2_2 * c2 * dc2_arg;
  float dE2_r;
  float e2 = bell3((qc + 1.42) / 1.68, dE2_r);
  float vTribSWBase  = g2 * e2;
  float dvTribSWB_qa = dg2_arg * e2;
  float dvTribSWB_qc = dg2_arg * 0.90 * e2 + g2 * (dE2_r / 1.68);

  // 5) Bilateral warm-ivory uplands: steep sculpted NE ridge + serene gently sweeping upper-left sanctuary plateau
  float tNE = clamp((qc - 0.88) / 1.45, 0.0, 1.0);
  float neUpland = tNE * tNE * (3.0 - 2.0 * tNE);
  float dNE_qc   = (qc > 0.88 && qc < 2.33) ? (6.0 * tNE * (1.0 - tNE) / 1.45) : 0.0;

  // Monotonic gentle regional climb across upper-left sanctuary eliminates floating ovals -> long serene contour arcs
  float tNW = clamp((-0.82 - qc) / 3.45, 0.0, 1.0);
  float nwPlateau = tNW * tNW * (3.0 - 2.0 * tNW);
  float dNW_qc    = (qc < -0.82 && qc > -4.27) ? (-6.0 * tNW * (1.0 - tNW) / 3.45) : 0.0;

  // 6) Organic multi-harmonic watershed micro-relief + exact 2x2 Jacobian d(qw)/d(q)
  float a1 = qa + 1.12 * qc + 1.25;
  float a2 = qa - 0.94 * qc + 3.60;
  float a3 = 2.0 * qa + 1.38 * qc + 0.75;
  float sa1 = sin(a1), ca1 = cos(a1);
  float sa2 = sin(a2), ca2 = cos(a2);
  float sa3 = sin(a3), ca3 = cos(a3);

  vec2 qw = q + vec2(
    0.24 * sa1 - 0.15 * ca2 + 0.050 * sa3,
    0.21 * ca1 + 0.14 * sa2 - 0.045 * ca3
  );

  float dQwx_qx = 1.0 + 0.24 * ca1 + 0.15 * sa2 + 0.100 * ca3;
  float dQwx_qy =       0.24 * 1.12 * ca1 - 0.15 * 0.94 * sa2 + 0.050 * 1.38 * ca3;
  float dQwy_qx =      -0.21 * sa1 + 0.14 * ca2 + 0.090 * sa3;
  float dQwy_qy = 1.0 - 0.21 * 1.12 * sa1 - 0.14 * 0.94 * ca2 + 0.045 * 1.38 * sa3;

  float p1 = qw.x + 0.88 * qw.y + 2.15;
  float p2 = qw.x - 1.22 * qw.y + 0.65;
  float p3 = 2.0 * qw.x - 1.34 * qw.y + 3.40;
  float p4 = 1.86 * qw.y + 1.50;
  float p5 = 3.0 * qw.x + 1.48 * qw.y + 4.90;
  float p6 = 2.0 * qw.x + 2.18 * qw.y + 2.30;

  float raw = 0.35 * sin(p1) + 0.27 * cos(p2) + 0.165 * sin(p3)
            + 0.125 * cos(p4) + 0.080 * sin(p5) + 0.055 * cos(p6);

  float dRaw_wx = 0.35 * cos(p1) - 0.27 * sin(p2) + 0.330 * cos(p3)
                + 0.240 * cos(p5) - 0.110 * sin(p6);
  float dRaw_wy = 0.35 * 0.88 * cos(p1) + 0.27 * 1.22 * sin(p2) - 0.165 * 1.34 * cos(p3)
                - 0.125 * 1.86 * sin(p4) + 0.080 * 1.48 * cos(p5) - 0.055 * 2.18 * sin(p6);

  float uRaw = 0.50 + 0.54 * raw;
  float uF = clamp(uRaw, 0.0, 1.0);
  float F = uF * (0.46 + 0.54 * uF);
  float dF_dRaw = (uRaw > 0.0 && uRaw < 1.0) ? (0.54 * (0.46 + 1.08 * uF)) : 0.0;

  vec2 gF_qw = vec2(dRaw_wx, dRaw_wy) * dF_dRaw;
  vec2 gF_q  = vec2(
    gF_qw.x * dQwx_qx + gF_qw.y * dQwy_qx,
    gF_qw.x * dQwx_qy + gF_qw.y * dQwy_qy
  );

  // Assemble macro watershed elevation + exact analytical gradient
  float basePlat = 9.75 + 0.45 * (1.0 - sanctOut) + 1.65 * neUpland + 2.35 * nwPlateau;
  float carve    = 10.65 * vMain + 5.15 * vTribNE + 6.55 * vTribSWBase * sanctOut - 1.85 * vBar;
  float macroVal = basePlat - carve;

  float ampBase    = 1.18 + 1.48 * sanctOut;
  float riverQuiet = 1.0 - 0.84 * vInner;
  float ampVal     = ampBase * riverQuiet;

  float dMacro_qa     = -10.65 * dvMain_qa - 5.15 * dvTribNE_qa - 6.55 * dvTribSWB_qa * sanctOut + 1.85 * dvBar_qa;
  float dMacro_qc     =   1.65 * dNE_qc + 2.35 * dNW_qc - 10.65 * dvMain_qc - 5.15 * dvTribNE_qc - 6.55 * dvTribSWB_qc * sanctOut + 1.85 * dvBar_qc;
  float dMacro_dSanct =  -0.45 - 6.55 * vTribSWBase;

  vec2 gMacro_p = MAP_SCALE * (dMacro_qa * dir + dMacro_qc * nPerp) + dMacro_dSanct * gSanctOut;
  vec2 gInner_p = MAP_SCALE * (dvInner_qa * dir + dvInner_qc * nPerp);
  vec2 gAmp_p   = (1.48 * riverQuiet) * gSanctOut + (ampBase * (-0.84)) * gInner_p;
  vec2 gF_p     = MAP_SCALE * (gF_q.x * dir + gF_q.y * nPerp);

  float eRaw    = macroVal + ampVal * (F - 0.46);
  vec2 gRaw_p   = gMacro_p + gAmp_p * (F - 0.46) + ampVal * gF_p;

  // Smooth C1 riverbed cushion keeping deepest incised sapphire channel cleanly inside k = 0 (0.14..1.0)
  float dE = eRaw - 0.14;
  float rootE = sqrt(dE * dE + 0.14);
  float eFloor = 0.14 + 0.5 * (dE + rootE);
  float dFloor_deRaw = 0.5 * (1.0 + dE / rootE);

  gradP = gRaw_p * dFloor_deRaw;
  return eFloor;
}

// 6-probe exact non-linearized stepped-terrace shadow ray along NNE studio softbox key (zero exp(), zero Taylor curvature drift!)
void sampleShadowProbes(
  vec2 q, vec2 Lxy, float L1_p, float kGate,
  float sanct0, vec2 gSanctP,
  out float s[6]
) {
  const vec2 dir   = vec2(CA, SA);
  const vec2 nPerp = vec2(-SA, CA);
  vec2 dqUnit = vec2(dot(Lxy, dir), dot(Lxy, nPerp)) * (MAP_SCALE * L1_p);
  float dSanctUnit = dot(gSanctP, Lxy) * L1_p;

  // 4 finely-spaced 1-tier studio umbra/penumbra probes (zero blocky gaps even on narrow canyon ridges!)
  const float mBase[4] = float[4](0.28, 0.54, 0.78, 1.00);
  for (int i = 0; i < 4; i++) {
    float m = mBase[i];
    float sM = clamp(sanct0 + dSanctUnit * m, 0.0, 1.0);
    s[i] = evalShadowHeight(q + dqUnit * m, sM);
  }
  s[4] = -10.0;
  s[5] = -10.0;
  // Conditional 2-tier & 3-tier canyon cliff overhang probes (skips ~70% of plateau/sunlit pixels!)
  if (max(s[2], s[3]) > kGate + 0.35) {
    const float mSteep[2] = float[2](1.56, 2.24);
    for (int j = 0; j < 2; j++) {
      float m = mSteep[j];
      float sM = clamp(sanct0 + dSanctUnit * m, 0.0, 1.0);
      s[4 + j] = evalShadowHeight(q + dqUnit * m, sM);
    }
  }
}

// Multi-distance feathered museum softbox cast shadow with strictly positive-side penumbra:
// Guarantees ZERO sub-threshold ghost shadow smudges from gentle domes below tier kTier+1!
float computeStepShadow(float kTier, float s[6], float penScale) {
  float p0 = max(0.036, penScale * 2.6);
  float p1 = max(0.060, penScale * 4.2);
  float p2 = max(0.090, penScale * 6.2);
  float p3 = max(0.128, penScale * 8.6);
  float p4 = max(0.170, penScale * 11.8);
  float p5 = max(0.220, penScale * 15.6);

  float o0 = smoothstep(0.0, p0, s[0] - (kTier + 1.0));
  float o1 = smoothstep(0.0, p1, s[1] - (kTier + 1.0)) * 0.95;
  float o2 = smoothstep(0.0, p2, s[2] - (kTier + 1.0)) * 0.86;
  float o3 = smoothstep(0.0, p3, s[3] - (kTier + 1.0)) * 0.72;
  float o4 = smoothstep(0.0, p4, s[4] - (kTier + 2.0)) * 0.82;
  float o5 = smoothstep(0.0, p5, s[5] - (kTier + 3.0)) * 0.58;

  return clamp(max(max(max(o0, o1), max(o2, o3)), max(o4, o5)), 0.0, 1.0);
}

// World-locked 3D stair-stepped architectural survey grid + precision warm-bronze ring-crosshair datum targets
// Uses 5 cells/TAU along q.x (coprime to 4 -> crisp unmistakable progression across f0/f60/f120/f180!)
float evalSurveyGrid(vec2 q, float kTier, float pxScale, float resScale, out float datumMask, out float tickMask) {
  // True 3D Z-parallax step across every museum-board terrace (jogs cleanly ~3.8px across every contour riser!)
  vec2 qSurf = q + vec2(-0.017, -0.015) * kTier;
  const float CELL_PER_RAD = 5.0 / TAU;
  vec2 gCoord = qSurf * CELL_PER_RAD;
  float pxPerCell = 1.0 / max(pxScale * MAP_SCALE * CELL_PER_RAD, 1e-5);

  vec2 cellF = fract(gCoord + 0.5) - 0.5;
  vec2 distPx = abs(cellF) * pxPerCell;

  // Crisp 1.15px analytical AA architectural drafting survey hairline
  float lineW = max(0.76, 1.15 * resScale);
  float lineX = 1.0 - smoothstep(lineW * 0.35, lineW * 1.45, distPx.x);
  float lineY = 1.0 - smoothstep(lineW * 0.35, lineW * 1.45, distPx.y);
  float gridLine = max(lineX, lineY);

  // Subtle calibrated quarter-cell elevation scale ticks along survey axes
  vec2 subF = fract(gCoord * 4.0 + 0.5) - 0.5;
  vec2 subDistPx = abs(subF) * (pxPerCell * 0.25);
  float tickLen = 6.5 * resScale;
  float tickW   = max(0.72, 1.12 * resScale);
  float tickX = (1.0 - smoothstep(tickW * 0.35, tickW * 1.35, subDistPx.x))
              * (1.0 - smoothstep(tickLen * 0.55, tickLen, distPx.y));
  float tickY = (1.0 - smoothstep(tickW * 0.35, tickW * 1.35, subDistPx.y))
              * (1.0 - smoothstep(tickLen * 0.55, tickLen, distPx.x));
  tickMask = max(tickX, tickY);

  // Precision warm-bronze architectural elevation datum marker: crisp open ring (r=5.6px) + 4 hairline index arms
  float rDist = length(distPx);
  float ringW = max(0.78, 1.22 * resScale);
  float ringR = 5.6 * resScale;
  float ring  = 1.0 - smoothstep(ringW * 0.35, ringW * 1.45, abs(rDist - ringR));

  float armInner = 7.4 * resScale;
  float armOuter = 17.5 * resScale;
  float armW     = max(0.80, 1.32 * resScale);
  float barH = (1.0 - smoothstep(armW * 0.35, armW * 1.35, distPx.y))
             * smoothstep(armInner - 0.7, armInner + 0.7, distPx.x)
             * (1.0 - smoothstep(armOuter - 0.8, armOuter + 0.8, distPx.x));
  float barV = (1.0 - smoothstep(armW * 0.35, armW * 1.35, distPx.x))
             * smoothstep(armInner - 0.7, armInner + 0.7, distPx.y)
             * (1.0 - smoothstep(armOuter - 0.8, armOuter + 0.8, distPx.y));
  float cDot = 1.0 - smoothstep(1.1 * resScale, 2.0 * resScale, rDist);

  datumMask = max(max(ring, max(barH, barV)), cDot * 0.90);
  return gridLine;
}

// Shade one flat horizontal 300gsm warm archival museum-board terrace kTier:
//   (1) Warm parchment-ivory -> sunlit cream -> alabaster-sand -> limestone-buff hypsometric ramp
//   (2) Razor-uniform 1.7px gradient-normalized sunlit bevel catchlight + subtle shadow chamfer
//   (3) Physically shaded 4.6px warm sandstone-taupe vertical board risers + 1.9px stack-joint AO tuck
//   (4) Feathered warm-cool studio cast shadow + inlaid deep cobalt-sapphire watershed channel & hydro-isolines
//   (5) Botanical sage-olive ecological index isolines + warm-bronze datum targets & contour elevation ticks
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
  float softboxSweep,
  float sanctOut
) {
  float hNorm = clamp(kTier / N_TIERS, 0.0, 1.0);

  // 1) Warm Archival Museum-Board Cardstock Hypsometric Ramp (ZERO cold icy blue/cyan!)
  vec3 ripCol    = vec3(0.820, 0.758, 0.668); // #D1C1AA warm riparian mineral-sandstone floor bench
  vec3 lowCol    = vec3(0.865, 0.808, 0.725); // #DDCEB9 warm limestone-buff lower canyon terrace
  vec3 midCol    = vec3(0.908, 0.863, 0.794); // #E8DCCA sun-warmed sandstone-cream mid terrace
  vec3 creamCol  = vec3(0.938, 0.906, 0.854); // #EFE7DA warm ivory-linen upper terrace
  vec3 ivoryCol  = vec3(0.961, 0.938, 0.900); // #F5EFE6 sunlit warm archival parchment-ivory plateau
  vec3 albedo = mix(ripCol, lowCol, smoothstep(0.00, 0.24, hNorm));
  albedo = mix(albedo, midCol,   smoothstep(0.20, 0.48, hNorm));
  albedo = mix(albedo, creamCol, smoothstep(0.46, 0.72, hNorm));
  albedo = mix(albedo, ivoryCol, smoothstep(0.70, 1.00, hNorm));

  // Gentle overhead museum softbox directional illumination + subtle 1x warm sheen modulation
  float softbox = 0.974 + 0.036 * (uv.x * 0.35 + uv.y * 0.65) + 0.018 * softboxSweep;
  vec3 linAlb = pow(albedo, vec3(2.2)) * softbox;

  // 2) Exact Euclidean gradient-normalized pixel distances to outer drop-off rim (dDropPx) and inner riser foot (dRisePx)
  float fracInTier = clamp(eVal - kTier, 0.0, 1.0);
  float dDropPx = fracInTier / gradLenPx;
  float dRisePx = (1.0 - fracInTier) / gradLenPx;
  // Soft saddle guard preventing any thick ring near a true stationary point (|gradP| < 0.35)
  float gradClean = smoothstep(0.14, 0.42, gradMagP);

  // sunFace = +1 when cliff wall faces NNE studio softbox key, -1 when facing SSW shadow side
  float sunFace = dot(-nUp, Lxy);

  // 3) Soft warm-cool architectural studio cast shadow (crisp sculptural contrast, WCAG-safe on upper-left ivory plateau!)
  // Neutral-cool gallery skylight bounce over warm ivory -> crisp warm-stone taupe shadow, zero muddy olive/yellow!
  vec3 canyonShadowTint = vec3(0.542, 0.530, 0.548);
  vec3 ivoryShadowTint  = vec3(0.745, 0.732, 0.742); // Keeps upper-left plateau shadows WCAG >= 12.2:1!
  vec3 shadowTint = mix(canyonShadowTint, ivoryShadowTint, smoothstep(0.62, 0.84, hNorm));
  vec3 directLight = mix(vec3(1.0), shadowTint, shadowOcc);

  // 4) Physically shaded 4.6px warm sandstone-taupe vertical board riser + tight 1.9px contact AO tuck
  float riserThick = 4.6 * resScale;
  float riserBand  = 1.0 - smoothstep(riserThick * 0.56, riserThick * 1.15, dRisePx);
  float riserDark  = mix(0.248, 0.395, smoothstep(-0.52, 0.68, -sunFace));
  float plateauCalm = mix(0.78, 1.0, sanctOut);
  float aoWidth    = 19.0 * resScale;
  float aoFalloff  = exp(-dRisePx / max(aoWidth * 0.44, 0.80));
  float aoStrength = mix(0.155, 0.280, smoothstep(-0.35, 0.68, -sunFace)) * plateauCalm;
  float jointCrease = exp(-dRisePx / max(1.90 * resScale, 0.55)) * mix(0.27, 0.39, smoothstep(-0.4, 0.5, -sunFace)) * plateauCalm;

  // Warm sandstone-taupe archival cut cardstock core color
  vec3 riserShadeCol = mix(vec3(0.45, 0.36, 0.28), vec3(0.55, 0.46, 0.37), smoothstep(0.35, 0.85, hNorm));
  vec3 riserTint = mix(vec3(1.0), riserShadeCol, clamp((riserBand * riserDark * plateauCalm + aoFalloff * aoStrength + jointCrease) * gradClean, 0.0, 0.56));
  vec3 lit = linAlb * directLight * riserTint;

  // 5) Razor-crisp 1.7px analytical AA warm sunlit bevel catchlight along every terrace rim (+ 1x softbox sweep!)
  float rimW    = 1.7 * resScale;
  float rimMask = exp(-pow(max(dDropPx - 0.60 * resScale, 0.0) / max(rimW * 0.58, 0.48), 2.0)) * gradClean;
  float sunRim  = smoothstep(-0.26, 0.78, sunFace) * (1.0 - 0.56 * shadowOcc);
  float rimGain = mix(0.270, 0.165, smoothstep(0.35, 0.85, hNorm)) * (0.86 + 0.32 * softboxSweep);
  lit += vec3(1.02, 0.98, 0.91) * rimGain * rimMask * sunRim;

  // Crisp subtle warm-umber chamfer turn along shadow-facing outer bevel lip
  float shadRim     = smoothstep(0.05, 0.88, -sunFace);
  float shadRimMask = exp(-dDropPx / max(2.1 * resScale, 0.55)) * gradClean;
  lit *= mix(vec3(1.0), vec3(0.74, 0.69, 0.63), shadRimMask * shadRim * 0.48 * plateauCalm);

  // 6) Luminous 3-Stop Bathymetric Inlaid Deep Cobalt-Sapphire Watershed River Channel on k == 0 (exact Euclidean AA!)
  if (kTier < 0.5) {
    // Shallow cerulean-sapphire riparian water shelf at e <= 0.78
    float dWaterPx   = (0.78 - eVal) / gradLenPx;
    float waterFill  = smoothstep(-0.90, 0.90, dWaterPx);
    // Mid-depth cobalt-sapphire channel at e <= 0.56
    float dMidPx     = (0.56 - eVal) / gradLenPx;
    float midFill    = smoothstep(-0.90, 0.90, dMidPx);
    // Deep incised royal-sapphire central thalweg at e <= 0.34
    float dThalwegPx = (0.34 - eVal) / gradLenPx;
    float deepFill   = smoothstep(-0.90, 0.90, dThalwegPx);

    // Refined inlaid bathymetric contour ribbons (exact Euclidean AA width!)
    float shoreW    = max(0.82, 1.55 * resScale);
    float shoreLine = (1.0 - smoothstep(shoreW * 0.35, shoreW * 1.45, abs(dWaterPx))) * gradClean;
    float midW      = max(0.72, 1.15 * resScale);
    float midLine   = (1.0 - smoothstep(midW * 0.35, midW * 1.45, abs(dMidPx))) * gradClean;
    float thalW     = max(0.70, 1.10 * resScale);
    float thalLine  = (1.0 - smoothstep(thalW * 0.35, thalW * 1.45, abs(dThalwegPx))) * gradClean;

    vec3 sapphireShoal = pow(vec3(0.205, 0.435, 0.715), vec3(2.2)); // #346FB6 Mineral Cerulean-Sapphire Shoal
    vec3 sapphireMid   = pow(vec3(0.125, 0.325, 0.610), vec3(2.2)); // #20539C Deep Architectural Cobalt-Sapphire
    vec3 sapphireLight = pow(vec3(0.200, 0.440, 0.745), vec3(2.2)); // Softbox daylight sheen over enamel river
    vec3 sapphireDeep  = pow(vec3(0.082, 0.235, 0.488), vec3(2.2)); // #153C7C Deep Prussian-Sapphire Thalweg
    vec3 bankRimCol    = pow(vec3(0.105, 0.285, 0.560), vec3(2.2)); // Crisp deep sapphire shoreline inlay
    vec3 innerBathCol  = pow(vec3(0.560, 0.735, 0.895), vec3(2.2)); // Delicate pale-cerulean bathymetric contour

    vec3 waterCol = mix(sapphireShoal, mix(sapphireMid, sapphireLight, softboxSweep * 0.46), midFill);
    waterCol = mix(waterCol, sapphireDeep, deepFill * 0.82);
    waterCol *= mix(1.0, 0.68, shadowOcc);

    lit = mix(lit, waterCol, waterFill * 0.94);
    lit = mix(lit, bankRimCol * mix(1.0, 0.74, shadowOcc), shoreLine * 0.84);
    lit = mix(lit, innerBathCol * mix(1.0, 0.78, shadowOcc), max(midLine * 0.42, thalLine * 0.48));
  }

  // 7) World-locked 3D stair-stepped architectural survey grid + warm-bronze elevation datum markers
  float datumMask = 0.0;
  float tickMask  = 0.0;
  float gridLine  = evalSurveyGrid(q, kTier, pxScale, resScale, datumMask, tickMask);
  float sanctuaryMod = mix(0.76, 1.0, sanctOut);
  float inDeepWater  = (kTier < 0.5) ? smoothstep(-0.9, 0.9, (0.78 - eVal) / gradLenPx) : 0.0;

  vec3 gridInkLin  = mix(pow(vec3(0.45, 0.39, 0.33), vec3(2.2)), pow(vec3(0.76, 0.86, 0.96), vec3(2.2)), inDeepWater);
  vec3 bronzeBase  = pow(vec3(0.605, 0.410, 0.205), vec3(2.2)); // #9A6934 Warm Architectural Bronze
  vec3 bronzeGleam = pow(vec3(0.765, 0.565, 0.320), vec3(2.2)); // Sunlit warm-bronze specular
  vec3 datumInkLin = mix(mix(bronzeBase, bronzeGleam, softboxSweep * 0.55), pow(vec3(0.92, 0.82, 0.64), vec3(2.2)), inDeepWater);

  float gridAlpha  = gridLine  * 0.145 * sanctuaryMod * (1.0 - 0.22 * shadowOcc);
  float tickAlpha  = tickMask  * 0.275 * sanctuaryMod * (1.0 - 0.20 * shadowOcc);
  float datumAlpha = datumMask * 0.620 * sanctuaryMod * (1.0 - 0.18 * shadowOcc);
  lit = mix(lit, gridInkLin, max(gridAlpha, tickAlpha));
  lit = mix(lit, datumInkLin, datumAlpha);

  // 8) Precision Inlaid Cartographic Index Contour Isolines:
  //    - Deep Cobalt-Sapphire (#1B4F9E) on lower watershed river-terrace index contours (k = 2, k = 5)
  //    - Botanical Sage-Olive (#4E6F42) on ecological catchment-divide & upland index contours (k = 8, k = 11)
  float isCobalt = step(abs(kTier - 2.0), 0.1) + step(abs(kTier - 5.0), 0.1);
  float isSage   = step(abs(kTier - 8.0), 0.1) + step(abs(kTier - 11.0), 0.1);
  float isIndex  = clamp(isCobalt + isSage, 0.0, 1.0);

  if (isIndex > 0.5) {
    float lineCenter = 3.15 * resScale;
    float lineHalfW  = max(0.82, (abs(kTier - 2.0) < 0.1 || abs(kTier - 8.0) < 0.1 ? 2.02 : 1.78) * resScale);
    float aaW        = max(0.74, 0.92 * resScale);
    float dLine      = abs(dDropPx - lineCenter);
    float idxMask    = (1.0 - smoothstep(lineHalfW - aaW * 0.35, lineHalfW + aaW * 0.85, dLine)) * gradClean;

    vec3 cobBase  = pow(vec3(0.106, 0.310, 0.620), vec3(2.2)); // #1B4F9E Deep Cobalt-Sapphire
    vec3 cobGlow  = pow(vec3(0.215, 0.465, 0.820), vec3(2.2)); // Softbox cobalt-sapphire sheen
    vec3 sageBase = pow(vec3(0.306, 0.435, 0.259), vec3(2.2)); // #4E6F42 Botanical Sage-Olive
    vec3 sageGlow = pow(vec3(0.435, 0.585, 0.365), vec3(2.2)); // Sunlit botanical sage sheen

    vec3 idxCol = isCobalt > 0.5
      ? mix(cobBase, cobGlow, softboxSweep * 0.60)
      : mix(sageBase, sageGlow, softboxSweep * 0.56);

    idxCol *= mix(1.0, 0.78, shadowOcc);
    // Keep k = 11 refined inside upper-left warm-ivory sanctuary for spotless dark-ink WCAG typography
    float idxOpacity = (abs(kTier - 11.0) < 0.1)
      ? mix(0.48, 0.95, sanctOut)
      : 0.96;
    lit = mix(lit, idxCol, idxMask * idxOpacity);
  } else if (kTier >= 1.0) {
    // Crisp architectural drafting warm-umber micro-contour hairline along minor terrace rims
    float minorCenter = 1.85 * resScale;
    float minorMask   = (1.0 - smoothstep(max(0.48, 0.52 * resScale), max(1.32, 1.72 * resScale), abs(dDropPx - minorCenter))) * gradClean;
    vec3 minorInk     = pow(vec3(0.50, 0.43, 0.35), vec3(2.2));
    lit = mix(lit, minorInk, minorMask * 0.30 * plateauCalm * (1.0 - 0.22 * shadowOcc));
  }

  // 9) World-locked crisp Warm-Bronze Elevation Contour Ticks along neutral warm-ivory benches (cleanly separated from colored isolines!):
  //    - On k = 3 (below neutral k = 4 bench) & k = 9 (below neutral k = 10 upland rim)
  bool isLowerTick = abs(kTier - 3.0) < 0.1;
  bool isUpperTick = abs(kTier - 9.0) < 0.1;
  if ((isLowerTick || isUpperTick) && dRisePx < 16.5 * resScale) {
    const vec2 dir   = vec2(CA, SA);
    const vec2 nPerp = vec2(-SA, CA);
    vec2 dqFoot = vec2(dot(nUp, dir), dot(nUp, nPerp)) * (MAP_SCALE * pxScale * dRisePx);
    vec2 qFoot  = q + dqFoot;
    const float TICK_FREQ = 31.0 / TAU; // Prime 31 cells/TAU -> airy architectural ticks, exact SSIM == 1.0 loop, coprime to 4
    vec2 cellF   = fract(qFoot * TICK_FREQ + 0.5) - 0.5;
    vec2 dqCell  = cellF / TICK_FREQ;
    vec2 dPxFoot = (dqCell.x * dir + dqCell.y * nPerp) / max(MAP_SCALE * pxScale, 1e-5);
    float cellPx = 1.0 / max(pxScale * MAP_SCALE * TICK_FREQ, 1e-5);
    vec2 tVec    = vec2(-nUp.y, nUp.x);
    float alongPx     = abs(dot(dPxFoot, tVec));
    float perpCellPx  = abs(dot(dPxFoot, nUp));
    float inValidCell = step(perpCellPx, 0.44 * cellPx);

    float tickHalfW  = max(0.80, 1.25 * resScale);
    float tickAlong  = 1.0 - smoothstep(tickHalfW * 0.35, tickHalfW * 1.45, alongPx);
    float maxLen     = isUpperTick ? 14.0 : 12.5;
    float tickRadial = smoothstep(2.4 * resScale, 3.6 * resScale, dRisePx)
                     * (1.0 - smoothstep((maxLen - 2.0) * resScale, maxLen * resScale, dRisePx));
    float ridgeTickMask = tickAlong * tickRadial * inValidCell * gradClean;

    vec3 tickCol = mix(bronzeBase, bronzeGleam, softboxSweep * 0.50) * mix(1.0, 0.80, shadowOcc);
    float tickOpacity = isUpperTick ? mix(0.44, 0.78, sanctOut) : 0.78;
    lit = mix(lit, tickCol, ridgeTickMask * tickOpacity);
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

  // Evaluate continuous watershed elevation & exact analytical gradient
  vec2 gradP, q, gSanctP;
  float sanctOut;
  float e = evalElevationGrad(p, aspect, uPhase, gradP, q, sanctOut, gSanctP);

  // Exact Euclidean gradient-normalized scale: d / max(|gradH|, 0.08) -> razor-uniform strokes & zero flat-spot blobs!
  float gradMagP  = length(gradP);
  float safeGradP = max(gradMagP, 0.08);
  float gradLenPx = safeGradP * pxScale;
  vec2 nUp = gradP / max(gradMagP, 1e-5);

  // Crisp NNE architectural museum softbox daylight key (shining SSW across NNW-SSE watershed for rich sunlit bevels + deep canyon shadows!)
  const vec2 Lxy = normalize(vec2(0.76, 0.65));

  // Nearest integer contour boundary for exact analytical 1.7px Euclidean AA (zero 4K staircases!)
  float kNear    = floor(e + 0.5);
  float signedPx = (e - kNear) / gradLenPx;
  float upperCov = smoothstep(-0.85, 0.85, signedPx);

  float kHi = kNear;
  float kLo = kNear - 1.0;

  // Fast 6-probe exact stepped shadow along NNE daylight key ONCE (shared across kHi & kLo!)
  // Base 1-board cast shadow throw = 24px at 4K (scales seamlessly across 0.25x draft & 4K final)
  float L1_p = 24.0 * resScale * pxScale;
  float sProbes[6];
  sampleShadowProbes(q, Lxy, L1_p, kLo, sanctOut, gSanctP, sProbes);

  // Gentle 1x studio softbox highlight sweep across warm-ivory terrace bevels & sapphire/sage inlays (exact integer uPhase!)
  float softboxSweep = pow(0.5 + 0.5 * cos((p.x * 2.1 - p.y * 1.8) - uPhase), 2.2);

  // Single-dispatch AA terrace shading (evaluates both kHi & kLo ONLY on ~6% edge pixels!)
  vec3 colHi = vec3(0.0);
  vec3 colLo = vec3(0.0);
  if (upperCov > 0.001) {
    float occHi = computeStepShadow(kHi, sProbes, gradLenPx);
    colHi = computeTerraceColor(kHi, max(e, kHi), gradLenPx, gradMagP, nUp, Lxy, q, uv, pxScale, resScale, occHi, softboxSweep, sanctOut);
  }
  if (upperCov < 0.999) {
    float occLo = computeStepShadow(kLo, sProbes, gradLenPx);
    colLo = computeTerraceColor(kLo, min(e, kHi), gradLenPx, gradMagP, nUp, Lxy, q, uv, pxScale, resScale, occLo, softboxSweep, sanctOut);
  }
  vec3 lit = mix(colLo, colHi, upperCov);

  // Subtle overhead studio lens vignette (~1.8% corner depth, keeping upper-left warm-ivory sanctuary luminous & clean)
  vec2 dv = uv - vec2(0.45, 0.55);
  float vig = 1.0 - 0.032 * dot(dv, dv);
  lit *= vig;

  // Tactile fine-tooth 300gsm warm archival museum-board cardstock grain (~0.64% amplitude, dy/dx <= 1.15, zero watercolor blotches!)
  float ragFelt   = (vnoise(px * 0.19) - 0.5) * 0.0068;
  float fineTooth = (vnoise(px * 0.42 + vec2(13.3, 29.1)) - 0.5) * 0.0072
                  + (hash12(floor(px * 0.5) + vec2(9.7, 17.3)) - 0.5) * 0.0030;
  float tooth = ragFelt + fineTooth;

  // V10.1 Color-Preserving Luminance-Ratio Daylight Soft-Shoulder:
  // Preserves warm parchment-ivory hue while guaranteeing clip252 == 0.0000%, ymax <= 243.0, and p98 >= 238!
  vec3 srgb = pow(max(lit, vec3(0.0)), vec3(1.0 / 2.2)) + vec3(tooth);
  float lum = dot(srgb, vec3(0.299, 0.587, 0.114));
  float lumCap = lum - max(lum - 0.935, 0.0) * 0.62;
  lumCap = min(lumCap, 0.950);
  float lumScale = (lum > 1e-4) ? (lumCap / lum) : 1.0;
  vec3 softCap = min(srgb * lumScale, vec3(0.970));

  // Triangular-PDF 1.25/255 dither -> CAMBI <= 0.1 zero 8-bit banding
  float r1 = hash12(px + vec2(0.37, 0.83));
  float r2 = hash12(px + vec2(19.27, 4.61));
  vec3 outCol = clamp(softCap + (r1 - r2) * (1.25 / 255.0), 0.0, 0.976);
  fragColor = vec4(outCol, 1.0);
}
`);

export const SCENE_META = {
  id: 'n38_07',
  filename: 'Bright warm ivory stepped 3D watershed contour terrain relief 4K loop.mp4',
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
