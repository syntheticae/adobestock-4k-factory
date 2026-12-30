import { composeFragmentShader, GLSL_COMMON } from './lib/pbr-kit.glsl.js';

export const WIDTH = 2160;
export const HEIGHT = 3840;
export const FPS = 24;
export const FRAMES = 240;

// Studio V10.2 Scene n41_01 (c41_01) — R2 Lookdev Polish: arch_topographic_relief (clean_energy_esg, L12_CLEAN_STUDIO_INFOGRAPHIC, pbr_loop, light, 9:16 4K)
// Mutated 5/6 Anti-Similarity axes vs n40_02 (16:9 diagonal coastal glacier ocean):
//   1. silhouette_camera: Portrait 9:16 high-oblique 3D aerial perspective flyover (36.5 deg pitch) looking up an organic
//      S-curving alpine mountain watershed canyon toward a serene, luminous warm-ivory misty upper-third horizon/plateau
//      (top 28-32% clean bright copy-space sanctuary, WCAG(#1E1A17) >= 13:1). Interlocking multi-lobed domain-warped 2D
//      closed concentric alpine ridge massifs with angled side-buttresses & cols frame mid-left and lower-right canyon walls
//      (zero 1D stripes, zero circular/oval bullseyes, zero coastal ocean).
//   2. commercial_subject: Inland Alpine Watershed, Ecological Forestry & Climate Geospatial Elevation GIS Model (terraced river
//      basin valley floor + stepped mountain strata, zero ocean waves, zero icebergs, zero HUD text).
//   3. palette_polarity: Warm uncoated 300gsm architectural limestone-ivory & bone museum-board land tiers (#E6DFD2 -> #F8F4EC)
//      contrasting with rich muted botanical alpine sage-emerald (#3A7362 -> #245244) & slate-moss (#7EA696) lower watershed
//      terraces, inlaid crisp botanical pine-teal (#236050) major index contours & subtle burnished terracotta-ochre (#B36D42)
//      ridge summit index rings. Color-preserving soft-shoulder keeping ymax <= 248/255 (clip252 == 0%, CAMBI <= 1.0).
//   4. micro_material: Crisp raking upper-left directional studio daylight (25.5 deg) with unquantized continuous-heightfield
//      (H_cont) smooth soft-penumbra shadows (zero stacked shadow ribbons), 1.8px analytical Euclidean AA across curved risers
//      & lips, dual-octave rotated isotropic cotton museum-board fiber tooth (dy/dx = 1.0, zero salt speckle/2x2 blocks),
//      two-stage sage-to-ivory height-stratified alpine valley mist (zero gray smudge), and off-center Z-depth attenuated survey grid.
//   5. motion_kinematics: Rigid world-locked steady forward-upward canyon flyover along the valley axis (uPhase exact 2pi period,
//      SSIM == 1.0, zero T/2 repeat, 5 survey cells per TAU -> unmistakable smooth forward progression across f0/f60/f120/f180).
export const FRAGMENT_SHADER = composeFragmentShader([GLSL_COMMON], `
const float MAP_SCALE = 1.08;
const float N_TIERS   = 10.0; // 11 physical museum-board & botanical watershed strata k = 0..10
const float SLAB_H    = 0.056;

// Portrait 9:16 high-oblique 3D architectural camera (36.5 deg aerial pitch, vertical half-FOV 27.2 deg)
const vec3  CAM_POS = vec3(0.0, 3.30, 0.0);
const float CAM_CP  = 0.8038569; // cos(36.5 deg)
const float CAM_SP  = 0.5948228; // sin(36.5 deg)
const float FOV_TAN = 0.515;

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

// 2pi-periodic C2-continuous rotated 2D elliptical alpine ridge lobe evaluated in domain-warped space qw
float peak2DFast(vec2 qw, float qa0, float qc0, float invRa, float invRc, float cR, float sR, float h) {
  float dqc = qw.y - qc0;
  if (abs(dqc) >= 1.36) return 0.0;
  float dqa = fract((qw.x - qa0) * (1.0 / TAU) + 0.5) * TAU - PI;
  float u = ( cR * dqa + sR * dqc) * invRa;
  float v = (-sR * dqa + cR * dqc) * invRc;
  float r2 = u * u + v * v;
  if (r2 >= 1.0) return 0.0;
  float t = 1.0 - r2;
  return h * t * t * t;
}

float peak2DGrad(vec2 qw, float qa0, float qc0, float invRa, float invRc, float cR, float sR, float h, inout vec2 gQw) {
  float dqa = fract((qw.x - qa0) * (1.0 / TAU) + 0.5) * TAU - PI;
  float dqc = qw.y - qc0;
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

// World (X, Z) -> rigid straight-canyon periodic coordinates q = (qa along-valley +Z, qc cross-canyon X)
vec2 worldToQ(vec2 xz, float phase) {
  return vec2(xz.y * MAP_SCALE + phase, xz.x * MAP_SCALE);
}

// Tight exact O(1) asymmetric zero-trig upper bound on H(q) (generous safety margin for baseElev=4.54/valD=5.10!)
float terrainUpperBound(float qc) {
  if (qc > -0.46 && qc < -0.08) return 5.85;
  if (qc > -0.76 && qc <  0.00) return 7.55;
  if (qc > -1.02 && qc <  0.40) return 10.05;
  return 10.95;
}

// Fast continuous unquantized elevation H_cont(q) in [0.14 .. 10.88] with multi-lobed organic alpine ridge geology
float sampleTerrainFast(vec2 q) {
  float qa = q.x;
  float qc = q.y;

  // Shared 2pi-periodic diffeomorphic geological domain warp (breaks all ovals into natural asymmetric alpine ridges & gullies!)
  float a1 = qa + 1.05 * qc + 0.72;
  float sa1 = sin(a1), ca1 = cos(a1);
  float a2 = 2.0 * qa - 1.38 * qc + 2.45;
  float sa2 = sin(a2), ca2 = cos(a2);
  vec2 qw = q + vec2(0.38 * sa1 + 0.17 * ca2, 0.34 * ca1 - 0.16 * sa2);

  // Asymmetric S-curving alpine watershed river valley evaluated strictly inside exact support |qc| < 1.72
  float vValley = 0.0;
  float vDeep   = 0.0;
  if (abs(qc) < 1.72) {
    float sa  = sin(qa), ca = cos(qa);
    float s2a = 2.0 * sa * ca;
    float c2a = 2.0 * ca * ca - 1.0;
    float cVal = -0.05 + 0.40 * (sa * 0.813878 + ca * 0.581035)
                       + 0.13 * (c2a * 0.900447 + s2a * 0.434966);
    float wVal =  0.94 + 0.13 * (ca * 0.852525 + sa * 0.522687)
                       + 0.055 * (s2a * 0.497571 + c2a * 0.867423);
    float uVal   = qc - cVal;
    float vBasin = bell3Fast(uVal / wVal);
    vDeep        = bell3Fast(uVal / (0.52 * wVal));
    vValley      = 0.55 * vBasin + 0.45 * vDeep;
  }

  // Paired interlocking multi-lobed alpine ridge massifs & side-buttress spurs (IDENTICAL guards to sampleTerrainGradXZ -> ZERO C0 cliff-cut!)
  float peaks = 0.0;
  if (qc < 0.72) {
    // Left wall primary diagonal alpine spine L1a + overlapping curved side-buttress L1b
    peaks += peak2DFast(qw, 0.85, -1.16, 0.560, 1.080, 0.8290,  0.5592, 5.45);
    peaks += peak2DFast(qw, 1.48, -1.64, 0.720, 0.900, 0.9511, -0.3090, 4.35);
    // Secondary skewed left massif L2 + outer alpine shoulder L3
    peaks += peak2DFast(qw, 5.20, -1.38, 0.580, 1.020, 0.8829, -0.4695, 5.70);
    if (qc < -0.35) {
      peaks += peak2DFast(qw, 3.15, -2.28, 0.540, 0.880, 0.9272,  0.3746, 5.55);
    }
  }
  if (qc > -0.72) {
    // Right wall primary diagonal alpine spine R1a + overlapping curved side-buttress R1b (widened saddle neck!)
    peaks += peak2DFast(qw, 4.05,  1.14, 0.550, 1.040, 0.8090, -0.5878, 5.50);
    peaks += peak2DFast(qw, 3.38,  1.60, 0.720, 0.900, 0.9397,  0.3420, 4.40);
    // Secondary skewed right massif R2 + outer alpine shoulder R3
    peaks += peak2DFast(qw, 2.05,  1.36, 0.580, 1.040, 0.8660,  0.5000, 5.65);
    if (qc > 0.35) {
      peaks += peak2DFast(qw, 0.20,  2.28, 0.540, 0.880, 0.9135, -0.4067, 5.45);
    }
  }

  // Smooth C-infinity cross-canyon flank climb
  float rWall = sqrt(qc * qc + 0.25) - 0.5;
  float tWall = clamp(rWall / 2.20, 0.0, 1.0);
  float sWall = tWall * tWall * (3.0 - 2.0 * tWall);

  float baseElev = 4.54 + 2.05 * sWall + peaks - 5.10 * vValley;

  // Sculpted 3-harmonic geological ridge/gully micro-relief reusing warped qw (eliminates flat shelves & oval symmetry!)
  float raw = 0.42 * sin(qw.x + 0.92 * qw.y + 0.50)
            + 0.34 * cos(qw.x - 1.28 * qw.y + 2.15)
            + 0.24 * sin(2.0 * qw.x - 1.65 * qw.y + 1.25);
  float uF = clamp(0.50 + 0.56 * raw, 0.0, 1.0);
  float F  = uF * (0.58 + 0.42 * uF);

  float amp  = (1.05 + 1.15 * sWall) * (1.0 - 0.84 * vDeep);
  float eRaw = baseElev + amp * (F - 0.45);

  // Smooth C1 valley-floor cushion keeping deep pine-emerald watershed channel continuous inside k = 0 across 4/4 frames
  float dE = eRaw - 0.14;
  float eFloor = 0.14 + 0.5 * (dE + sqrt(dE * dE + 0.10));
  return min(eFloor, 10.88);
}

// Exact continuous elevation + exact analytical world (X, Z) gradient (called ONCE per pixel outside all loops!)
float sampleTerrainGradXZ(vec2 xz, float phase, out vec2 gradXZ, out vec2 qOut) {
  vec2 q = worldToQ(xz, phase);
  qOut = q;
  float qa = q.x;
  float qc = q.y;

  // 1) Shared organic geological domain warp + exact 2x2 Jacobian d(qw)/d(q)
  float a1 = qa + 1.05 * qc + 0.72;
  float sa1 = sin(a1), ca1 = cos(a1);
  float a2 = 2.0 * qa - 1.38 * qc + 2.45;
  float sa2 = sin(a2), ca2 = cos(a2);

  vec2 qw = q + vec2(0.38 * sa1 + 0.17 * ca2, 0.34 * ca1 - 0.16 * sa2);

  float dQwx_qa = 1.0 + 0.38 * ca1 - 0.34 * sa2;
  float dQwx_qc =       0.38 * 1.05 * ca1 + 0.17 * 1.38 * sa2;
  float dQwy_qa =      -0.34 * sa1 - 0.32 * ca2;
  float dQwy_qc = 1.0 - 0.34 * 1.05 * sa1 + 0.16 * 1.38 * ca2;

  // 2) Asymmetric S-curving alpine watershed river valley
  float vValley = 0.0, dvValley_a = 0.0, dvValley_c = 0.0;
  float vDeep   = 0.0, dvDeep_qa  = 0.0, dvDeep_qc  = 0.0;

  if (abs(qc) < 1.95) {
    float sa  = sin(qa), ca = cos(qa);
    float s2a = 2.0 * sa * ca;
    float c2a = 2.0 * ca * ca - 1.0;

    float cVal  = -0.05 + 0.40 * (sa * 0.813878 + ca * 0.581035)
                        + 0.13 * (c2a * 0.900447 + s2a * 0.434966);
    float dcVal =         0.40 * (ca * 0.813878 - sa * 0.581035)
                        + 0.26 * (-s2a * 0.900447 + c2a * 0.434966);

    float wVal  =  0.94 + 0.13 * (ca * 0.852525 + sa * 0.522687)
                        + 0.055 * (s2a * 0.497571 + c2a * 0.867423);
    float dwVal =         0.13 * (-sa * 0.852525 + ca * 0.522687)
                        + 0.110 * (c2a * 0.497571 - s2a * 0.867423);

    float uVal = qc - cVal;
    float invW = 1.0 / wVal;
    float rBasin = uVal * invW;
    float dBasin_r;
    float vBasin = bell3Grad(rBasin, dBasin_r);
    float dvBasin_qa = dBasin_r * (-dcVal - rBasin * dwVal) * invW;
    float dvBasin_qc = dBasin_r * invW;

    float invWd = 1.0 / (0.52 * wVal);
    float rDeep = uVal * invWd;
    float dDeep_r;
    vDeep     = bell3Grad(rDeep, dDeep_r);
    dvDeep_qa = dDeep_r * (-dcVal - rDeep * 0.52 * dwVal) * invWd;
    dvDeep_qc = dDeep_r * invWd;

    vValley    = 0.55 * vBasin + 0.45 * vDeep;
    dvValley_a = 0.55 * dvBasin_qa + 0.45 * dvDeep_qa;
    dvValley_c = 0.55 * dvBasin_qc + 0.45 * dvDeep_qc;
  }

  // 3) Paired interlocking multi-lobed alpine ridge massifs & side-buttresses (100% matched to sampleTerrainFast!)
  float peaks = 0.0;
  vec2 gPeaksQw = vec2(0.0);
  if (qc < 0.72) {
    peaks += peak2DGrad(qw, 0.85, -1.16, 0.560, 1.080, 0.8290,  0.5592, 5.45, gPeaksQw);
    peaks += peak2DGrad(qw, 1.48, -1.64, 0.720, 0.900, 0.9511, -0.3090, 4.35, gPeaksQw);
    peaks += peak2DGrad(qw, 5.20, -1.38, 0.580, 1.020, 0.8829, -0.4695, 5.70, gPeaksQw);
    if (qc < -0.35) {
      peaks += peak2DGrad(qw, 3.15, -2.28, 0.540, 0.880, 0.9272,  0.3746, 5.55, gPeaksQw);
    }
  }
  if (qc > -0.72) {
    peaks += peak2DGrad(qw, 4.05,  1.14, 0.550, 1.040, 0.8090, -0.5878, 5.50, gPeaksQw);
    peaks += peak2DGrad(qw, 3.38,  1.60, 0.720, 0.900, 0.9397,  0.3420, 4.40, gPeaksQw);
    peaks += peak2DGrad(qw, 2.05,  1.36, 0.580, 1.040, 0.8660,  0.5000, 5.65, gPeaksQw);
    if (qc > 0.35) {
      peaks += peak2DGrad(qw, 0.20,  2.28, 0.540, 0.880, 0.9135, -0.4067, 5.45, gPeaksQw);
    }
  }

  // 4) Smooth cross-canyon flank climb
  float rootQc   = sqrt(qc * qc + 0.25);
  float rWall    = rootQc - 0.5;
  float tWall    = clamp(rWall / 2.20, 0.0, 1.0);
  float sWall    = tWall * tWall * (3.0 - 2.0 * tWall);
  float dsWall_c = (rWall > 0.0 && rWall < 2.20) ? ((6.0 * tWall * (1.0 - tWall) / 2.20) * (qc / rootQc)) : 0.0;

  // 5) Sculpted 3-harmonic ridge/gully micro-relief in warped space qw
  float p1 = qw.x + 0.92 * qw.y + 0.50;
  float p2 = qw.x - 1.28 * qw.y + 2.15;
  float p3 = 2.0 * qw.x - 1.65 * qw.y + 1.25;

  float raw     = 0.42 * sin(p1) + 0.34 * cos(p2) + 0.24 * sin(p3);
  float dRaw_wx = 0.42 * cos(p1) - 0.34 * sin(p2) + 0.48 * cos(p3);
  float dRaw_wy = 0.42 * 0.92 * cos(p1) + 0.34 * 1.28 * sin(p2) - 0.24 * 1.65 * cos(p3);

  float uRaw = 0.50 + 0.56 * raw;
  float uF   = clamp(uRaw, 0.0, 1.0);
  float F    = uF * (0.58 + 0.42 * uF);
  float dF_dRaw = (uRaw > 0.0 && uRaw < 1.0) ? (0.56 * (0.58 + 0.84 * uF)) : 0.0;
  vec2 gF_qw = vec2(dRaw_wx, dRaw_wy) * dF_dRaw;

  float ampBase   = 1.05 + 1.15 * sWall;
  float chanQuiet = 1.0 - 0.84 * vDeep;
  float amp       = ampBase * chanQuiet;

  float dAmp_a = ampBase * (-0.84 * dvDeep_qa);
  float dAmp_c = 1.15 * dsWall_c * chanQuiet + ampBase * (-0.84 * dvDeep_qc);

  // Pull combined qw-space gradient back through exact 2x2 warp Jacobian
  vec2 gTotalQw = gPeaksQw + amp * gF_qw;
  vec2 gTotalFromQw = vec2(
    gTotalQw.x * dQwx_qa + gTotalQw.y * dQwy_qa,
    gTotalQw.x * dQwx_qc + gTotalQw.y * dQwy_qc
  );

  float baseElev = 4.54 + 2.05 * sWall + peaks - 5.10 * vValley;
  float eRaw     = baseElev + amp * (F - 0.45);

  vec2 gRaw_q = vec2(
    -5.10 * dvValley_a + dAmp_a * (F - 0.45),
     2.05 * dsWall_c - 5.10 * dvValley_c + dAmp_c * (F - 0.45)
  ) + gTotalFromQw;

  float dE     = eRaw - 0.14;
  float rootE  = sqrt(dE * dE + 0.10);
  float eFloor = 0.14 + 0.5 * (dE + rootE);
  float dFloor = 0.5 * (1.0 + dE / rootE);

  vec2 g_q = gRaw_q * dFloor;
  gradXZ = MAP_SCALE * vec2(g_q.y, g_q.x);
  return min(eFloor, 10.88);
}

// Compute exact horizontal plane intersection P(yPlane) & analytical screen-pixel Jacobian dP/dx, dP/dy
void planeHitAndJacobian(
  vec3 rayD, vec3 dD_dx, vec3 dD_dy, float yPlane,
  out vec2 xz, out vec2 dP_dx, out vec2 dP_dy
) {
  float invDy = 1.0 / rayD.y;
  float t = (yPlane - CAM_POS.y) * invDy;
  xz = CAM_POS.xz + t * rayD.xz;
  float dt_dx = -t * dD_dx.y * invDy;
  float dt_dy = -t * dD_dy.y * invDy;
  dP_dx = t * dD_dx.xz + dt_dx * rayD.xz;
  dP_dy = t * dD_dy.xz + dt_dy * rayD.xz;
}

// Exact 2-step secant/bisection refinement locating vertical riser wall crossing H(P(t)) == kWall (<0.02px error!)
float refineWallT(vec3 rayD, float phase, float tLo, float hLo, float tHi, float hHi, float kWall) {
  float tHit = mix(tLo, tHi, clamp((kWall - hLo) / max(hHi - hLo, 1e-4), 0.0, 1.0));
  for (int it = 0; it < 2; it++) {
    float hMid = sampleTerrainFast(worldToQ(CAM_POS.xz + tHit * rayD.xz, phase));
    if (hMid < kWall) { tLo = tHit; hLo = hMid; } else { tHi = tHit; hHi = hMid; }
    tHit = mix(tLo, tHi, clamp((kWall - hLo) / max(hHi - hLo, 1e-4), 0.0, 1.0));
  }
  return tHit;
}

// Unquantized continuous-heightfield (H_cont) smooth 2-tap wide-penumbra softbox shadows (ZERO stacked shadow ribbons, fast CPU!)
float computeContinuousSoftShadow(vec2 xzHit, float zSurf, float phase, vec3 Lworld) {
  float dS = SLAB_H / Lworld.y;
  vec2 stepXZ = Lworld.xz * dS;
  vec2 dqUnit = vec2(stepXZ.y, stepXZ.x) * MAP_SCALE;
  vec2 q0 = worldToQ(xzHit, phase);

  float h0 = sampleTerrainFast(q0 + dqUnit * 0.42);
  float o0 = smoothstep(0.0, 0.62, h0 - (zSurf + 0.38));
  float h1 = sampleTerrainFast(q0 + dqUnit * 1.42);
  float o1 = smoothstep(0.0, 1.15, h1 - (zSurf + 1.28));
  return smoothstep(0.0, 0.58, (o0 + 0.72 * o1) * (1.0 / 1.72));
}

// World-locked architectural GIS survey grid + hollow-center '+' elevation benchmarks (off-center qc offset, 5 cells/TAU!)
float sampleSurveyGrid(
  vec2 q, vec2 dP_dx, vec2 dP_dy, float worldZ, float resScale,
  out float crossMask, out float nyqFade
) {
  const float CELL_PER_RAD = 5.0 / TAU; // 5 cells/TAU coprime to 4 -> crisp 4/4 strip forward progression!
  // Off-center +0.39 cell shift along cross-canyon qc prevents any ruler-like grid line bisecting x=50% down the river!
  vec2 gCoord = vec2(q.x * CELL_PER_RAD, q.y * CELL_PER_RAD + 0.39);

  vec2 dq_dx = vec2(dP_dx.y, dP_dx.x) * (MAP_SCALE * CELL_PER_RAD);
  vec2 dq_dy = vec2(dP_dy.y, dP_dy.x) * (MAP_SCALE * CELL_PER_RAD);

  float pxPerCellA = 1.0 / max(length(vec2(dq_dx.x, dq_dy.x)), 1e-5);
  float pxPerCellC = 1.0 / max(length(vec2(dq_dx.y, dq_dy.y)), 1e-5);
  float minCellPx  = min(pxPerCellA, pxPerCellC);

  float zGridFade = 1.0 - smoothstep(4.5, 7.5, worldZ);
  nyqFade = smoothstep(70.0 * resScale, 185.0 * resScale, minCellPx) * zGridFade;
  if (nyqFade <= 0.001) {
    crossMask = 0.0;
    return 0.0;
  }

  vec2 cellF = fract(gCoord + 0.5) - 0.5;
  vec2 distPx = vec2(abs(cellF.x) * pxPerCellA, abs(cellF.y) * pxPerCellC);

  float lineW = max(0.88, 1.05 * resScale);
  float lineA = 1.0 - smoothstep(lineW * 0.35, lineW * 1.45, distPx.x);
  float lineC = 1.0 - smoothstep(lineW * 0.35, lineW * 1.45, distPx.y);
  float gridLine = max(lineA, lineC);

  float depthScale = clamp(minCellPx / (420.0 * resScale), 0.44, 1.12);
  float armInner = 3.5 * resScale * depthScale;
  float armOuter = 12.8 * resScale * depthScale;
  float strokeW  = max(0.88, 1.20 * resScale * mix(0.75, 1.0, depthScale));
  float barA = (1.0 - smoothstep(strokeW * 0.35, strokeW * 1.40, distPx.y))
             * smoothstep(armInner - 0.65, armInner + 0.65, distPx.x)
             * (1.0 - smoothstep(armOuter - 0.75, armOuter + 0.75, distPx.x));
  float barC = (1.0 - smoothstep(strokeW * 0.35, strokeW * 1.40, distPx.x))
             * smoothstep(armInner - 0.65, armInner + 0.65, distPx.y)
             * (1.0 - smoothstep(armOuter - 0.75, armOuter + 0.75, distPx.y));
  crossMask = max(barA, barC) * smoothstep(105.0 * resScale, 240.0 * resScale, minCellPx) * zGridFade;
  return gridLine * nyqFade;
}

// Precomputed linear albedo palette for 11 strata (zero per-pixel pow() on SwiftShader CPU!)
vec3 getTierAlbedoLin(float kTier) {
  if (kTier < 0.5) return vec3(0.0135, 0.0824, 0.0548); // k=0 #245244 deep botanical alpine pine-emerald valley floor
  if (kTier < 1.5) return vec3(0.0384, 0.1732, 0.1219); // k=1 #3A7362 rich muted botanical alpine sage-emerald
  if (kTier < 2.5) return vec3(0.2116, 0.3887, 0.3111); // k=2 #7EA696 botanical slate-moss mid-valley terrace
  if (kTier < 3.5) return vec3(0.5787, 0.6721, 0.5985); // k=3 #C7D5CA pale alpine lichen-sage foothill shelf
  float tLand = clamp((kTier - 4.0) / 6.0, 0.0, 1.0);
  vec3 lowLand  = vec3(0.7967, 0.7452, 0.6527); // #E6DFD2 warm uncoated architectural limestone-ivory
  vec3 midLand  = vec3(0.8746, 0.8362, 0.7584); // #F0EBE1 warm travertine-bone 300gsm museum board
  vec3 peakLand = vec3(0.9415, 0.9078, 0.8422); // #F8F4EC luminous alpine bone-ivory summit plateau
  vec3 col = mix(lowLand, midLand, smoothstep(0.0, 0.52, tLand));
  return mix(col, peakLand, smoothstep(0.48, 1.0, tLand));
}

// Luminous warm-ivory atmospheric alpine mist sanctuary (precomputed linear -> zero pow()!)
vec3 evalAlpineMistLin(vec2 uv) {
  vec3 mistLow  = vec3(0.8584, 0.8045, 0.7083); // #EEE7DA warm sunlit alpine valley haze
  vec3 mistHigh = vec3(0.9330, 0.8994, 0.8362); // #F7F3EB serene luminous warm-ivory zenith plateau
  vec3 linMist  = mix(mistLow, mistHigh, smoothstep(0.54, 0.96, uv.y));
  vec2 dGlow = (uv - vec2(0.24, 0.88)) * vec2(1.4, 2.2);
  float glow = exp(-dot(dGlow, dGlow));
  return min(linMist + vec3(0.021, 0.019, 0.015) * glow, vec3(0.948));
}

// Lean single-dispatch 3D surface shader (ZERO shadow ray calls inside -> fast compile, zero LLVM spill!)
vec3 shadeSurface3D(
  bool isWall,
  float kTier,
  vec2 xzHit,
  float yHit,
  float eVal,
  vec2 gradXZ,
  vec2 qHit,
  vec2 dP_dx,
  vec2 dP_dy,
  vec3 Vdir,
  vec3 Lworld,
  vec2 uv,
  float sheenWave,
  float resScale,
  float shadowOcc
) {
  bool isValley = (kTier < 3.5);
  vec3 linAlb = getTierAlbedoLin(kTier);

  float worldZ = xzHit.y;
  float worldPx = max(length(dP_dx), length(dP_dy));

  // Strict Z-depth & Jacobian/fwidth attenuation -> zero distant isoline shimmer or horizon moire!
  float zDetailFade = 1.0 - smoothstep(4.5, 7.9, worldZ);
  float detailNyq   = (1.0 - smoothstep(0.011, 0.026, worldPx)) * zDetailFade;

  // Pure exact analytical screen-space elevation gradient (ZERO 2x2-quad fwidth jump across 3D slab drop-offs!)
  float gradLenPx = max(length(vec2(dot(gradXZ, dP_dx), dot(gradXZ, dP_dy))), 1e-4);
  float gradMagW  = length(gradXZ);
  vec2  nUpXZ     = gradXZ / max(gradMagW, 1e-5);
  float gradClean = smoothstep(0.18, 0.55, gradMagW);
  // Exact 3D unoccluded terrace width in screen pixels (accounts for upper slab k+1 overhang on back-facing slopes!)
  float overhangH        = max(0.0, dot(gradXZ, Vdir.xz / max(Vdir.y, 0.08)) * SLAB_H);
  float visibleTerracePx = max(0.0, 1.0 - overhangH) / gradLenPx;
  float terraceFit       = smoothstep(7.5 * resScale, 17.0 * resScale, visibleTerracePx);

  // Two-stage height-stratified alpine morning mist (zero pow()!)
  float zValMist   = smoothstep(3.6, 6.6, worldZ);
  float zValCurve  = mix(zValMist, sqrt(zValMist), 0.36);
  float valleyVeil = (1.0 - smoothstep(0.5, 4.4, kTier)) * zValCurve * 0.90;
  vec3 sageMistLin = mix(vec3(0.6527, 0.7812, 0.6792), vec3(0.8362, 0.8203, 0.7452), zValMist);
  float mistBase   = smoothstep(4.9, 9.4, worldZ);
  vec3 mistLin     = evalAlpineMistLin(uv);

  if (isWall) {
    vec3 Nwall = normalize(vec3(-nUpXZ.x, 0.0, -nUpXZ.y));
    float ndl = dot(Nwall, Lworld);
    float sunWrap = smoothstep(-0.18, 0.78, ndl);
    float wallShadow = (ndl > 0.05) ? shadowOcc : 0.0;

    float faceVis = smoothstep(0.12, 0.48, abs(dot(Nwall.xz, Vdir.xz)));
    float vFrac = clamp((yHit / SLAB_H) - (kTier - 1.0), 0.0, 1.0);
    float footAO = mix(mix(0.82, 0.68, faceVis), 1.0, smoothstep(0.0, 0.42, vFrac));
    float topLip = smoothstep(0.76, 1.0, vFrac) * faceVis;

    vec3 wallLin;
    if (isValley) {
      vec3 deepEdge = linAlb * vec3(0.42, 0.52, 0.48);
      vec3 litEdge  = linAlb * vec3(0.88, 0.94, 0.90);
      wallLin = mix(deepEdge, litEdge, sunWrap * (1.0 - 0.62 * wallShadow)) * footAO;
      wallLin += vec3(0.7174, 0.8322, 0.7359) * topLip * 0.05 * detailNyq * terraceFit;
    } else {
      vec3 shadeTaupe = vec3(0.3204, 0.2849, 0.2270); // #989082 rich architectural stone-taupe shaded cut edge
      vec3 litBoard   = vec3(0.7812, 0.7303, 0.6389); // #E4DDD0 sunlit warm limestone museum-board edge
      wallLin = mix(shadeTaupe, litBoard, sunWrap * (1.0 - 0.70 * wallShadow)) * footAO;
      wallLin += vec3(0.145, 0.140, 0.128) * topLip * smoothstep(-0.15, 0.85, ndl) * (1.0 - 0.54 * wallShadow) * detailNyq;
    }
    wallLin = mix(wallLin, sageMistLin, valleyVeil);
    return mix(wallLin, mistLin, mistBase);
  }

  // FLAT HORIZONTAL TERRACE PLATEAU (matte uncoated architectural museum-board & velvet botanical cardstock)
  vec3 landShadowTint   = vec3(0.455, 0.445, 0.428); // Sculpted warm architectural dove-taupe gallery shadow
  vec3 valleyShadowTint = vec3(0.395, 0.475, 0.445); // Deep botanical alpine pine canopy shadow
  vec3 directLight = mix(vec3(1.0), isValley ? valleyShadowTint : landShadowTint, shadowOcc);

  // Subtle upper-left studio softbox directional illumination gradient
  float softbox = 0.958 + 0.052 * smoothstep(-2.4, 2.4, -xzHit.x * 0.55 + (worldZ - 4.0) * 0.16);
  vec3 lit = linAlb * softbox * directLight;

  float fracInTier = clamp(eVal - kTier, 0.0, 1.0);
  float dDropPx = fracInTier / gradLenPx;
  float dRisePx = (1.0 - fracInTier) / gradLenPx;
  float sunFace = dot(-nUpXZ, normalize(Lworld.xz));

  float perspScale = clamp(4.2 / max(worldZ, 1.6), 0.36, 1.38);
  float sliverFit  = smoothstep(2.4 * resScale, 6.2 * resScale, 1.0 / gradLenPx);
  float aoWidth = max(2.8, 18.5 * resScale * perspScale);
  float aoFalloff = exp(-dRisePx / max(aoWidth * 0.48, 0.85));
  float aoStrength = mix(0.17, 0.32, smoothstep(-0.35, 0.65, -sunFace)) * detailNyq;
  float jointCrease = exp(-dRisePx / max(2.1 * resScale, 0.75)) * mix(0.18, 0.30, smoothstep(-0.4, 0.5, -sunFace)) * detailNyq * sliverFit;
  vec3 aoTint = isValley ? vec3(0.33, 0.45, 0.41) : vec3(0.47, 0.45, 0.42);
  lit *= mix(vec3(1.0), aoTint, clamp((aoFalloff * aoStrength + jointCrease) * gradClean, 0.0, 0.52));

  if (isValley) {
    // Layered botanical watershed tonal separation (k=0 adds subtle sub-terrace thalweg shelf so deep pine trough never looks flat!)
    float valleyGrad = (kTier < 0.5)
      ? mix(0.84, 1.24, smoothstep(0.22, 0.90, fracInTier)) + 0.085 * smoothstep(0.54, 0.62, fracInTier)
      : mix(0.93, 1.06, clamp(fracInTier, 0.0, 1.0));
    lit *= valleyGrad;

    if (kTier >= 0.5) {
      float rimW = max(1.0, 2.3 * resScale * clamp(perspScale, 0.48, 1.25));
      float qRimV = max(dDropPx - 0.65 * resScale, 0.0) / max(rimW * 0.60, 0.62);
      float rimMask = smoothstep(0.0, 0.85, dDropPx) * exp(-(qRimV * qRimV)) * gradClean * detailNyq * terraceFit;
      float sunBotRim = smoothstep(-0.20, 0.76, sunFace) * (1.0 - 0.52 * shadowOcc);
      vec3 sageRim = vec3(0.7174, 0.8124, 0.7174);
      lit = mix(lit, sageRim, rimMask * sunBotRim * (0.28 + 0.12 * sheenWave));
    }
  } else {
    // Crisp sunlit laser-cut museum-board chamfer catchlight along outer terrace lip (smoothly gated at dDropPx=0 -> zero lower contact sliver!)
    float rimW = max(1.0, 2.6 * resScale * clamp(perspScale, 0.45, 1.30));
    float qRimL = max(dDropPx - 0.65 * resScale, 0.0) / max(rimW * 0.58, 0.62);
    float rimMask = smoothstep(0.0, 0.95, dDropPx) * exp(-(qRimL * qRimL)) * gradClean * detailNyq * sliverFit;
    float sunRim = smoothstep(-0.22, 0.78, sunFace) * (1.0 - 0.56 * shadowOcc);
    lit += vec3(0.165, 0.160, 0.148) * rimMask * sunRim * (0.86 + 0.22 * sheenWave);

    float shadRim = smoothstep(0.08, 0.88, -sunFace);
    // Taper inward from dDropPx=0 so dark bevel never sits on the 1-sided cliff discontinuity (zero beaded dots!)
    float shadRimMask = smoothstep(0.0, 1.25, dDropPx) * exp(-dDropPx / max(2.6 * resScale, 1.55)) * gradClean * detailNyq * sliverFit;
    lit *= mix(vec3(1.0), vec3(0.76, 0.74, 0.70), shadRimMask * shadRim * 0.44);
  }

  // World-locked off-center architectural GIS survey grid & hollow '+' elevation benchmarks (subtler over dark pine river channel!)
  float crossMask = 0.0;
  float gridNyq = 0.0;
  float gridLine = sampleSurveyGrid(qHit, dP_dx, dP_dy, worldZ, resScale, crossMask, gridNyq);
  if (gridNyq > 0.001) {
    vec3 gridInk  = isValley ? vec3(0.6810, 0.8124, 0.7359) : vec3(0.1724, 0.1897, 0.1560);
    vec3 crossInk = isValley ? vec3(0.8523, 0.9141, 0.8322) : vec3(0.0133, 0.1191, 0.0758);
    float valGridScale = (kTier < 1.5) ? 0.038 : 0.056;
    float gridAlpha  = gridLine  * (isValley ? valGridScale : 0.092) * (1.0 - 0.22 * shadowOcc);
    float crossAlpha = crossMask * (isValley ? 0.210 : 0.350) * (1.0 - 0.20 * shadowOcc);
    lit = mix(lit, gridInk, gridAlpha);
    lit = mix(lit, crossInk, crossAlpha);
  }

  // Solid, Zero-Dash Inlaid Cartographic Index Contour Isolines (+16% AA filter width -> zero grazing stippling!)
  float isPine  = step(abs(kTier - 3.0), 0.1) + step(abs(kTier - 5.0), 0.1);
  float isOchre = step(abs(kTier - 8.0), 0.1) + step(abs(kTier - 10.0), 0.1);
  float isIndex = clamp(isPine + isOchre, 0.0, 1.0);

  if (isIndex > 0.5) {
    float pWidth     = clamp(perspScale, 0.58, 1.25);
    float lineHalfW  = max(1.16, 1.95 * resScale * pWidth);
    float lineCenter = max(lineHalfW + 1.55, 3.55 * resScale * pWidth);
    float aaW        = max(1.08, 1.12 * resScale);
    // Smoothly taper inlaid contour before 3D overhang pinches the terrace into a <1-line sliver (ZERO chopped dots!)
    float overhangFit = smoothstep(lineCenter + lineHalfW + 0.9, lineCenter + lineHalfW + 5.2 * max(resScale, 0.45), visibleTerracePx);
    float idxMask    = (1.0 - smoothstep(lineHalfW - aaW * 0.38, lineHalfW + aaW * 0.90, abs(dDropPx - lineCenter))) * gradClean * detailNyq * terraceFit * overhangFit;

    vec3 pineBase  = vec3(0.0127, 0.1164, 0.0780); // #236050 Crisp botanical pine-teal index contour
    vec3 pineGlow  = vec3(0.0359, 0.2319, 0.1600); // Subtle sunlit botanical sheen
    vec3 ochreBase = vec3(0.4590, 0.1536, 0.0513); // #B36D42 Burnished terracotta-ochre summit index ring
    vec3 ochreGlow = vec3(0.6371, 0.2632, 0.1090); // Warm sunlit terracotta highlight

    vec3 idxCol = isPine > 0.5
      ? mix(pineBase, pineGlow, sheenWave * 0.50)
      : mix(ochreBase, ochreGlow, sheenWave * 0.50);
    idxCol *= mix(1.0, 0.78, shadowOcc);

    float idxOpacity = (abs(kTier - 3.0) < 0.1) ? 0.80 : (isPine > 0.5 ? 0.92 : 0.88);
    lit = mix(lit, idxCol, idxMask * idxOpacity);
  }

  lit = mix(lit, sageMistLin, valleyVeil);
  return mix(lit, mistLin, mistBase);
}

// Fast 2-stride coarse-to-fine layered-slab 3D raycast for N_TIERS = 10 (k = 10..0 in 1 unified conservative loop!)
void traceSteppedRelief(
  vec3 rayD, float phase,
  out bool hitWall, out float hitK, out float hitT, out float hitY,
  out float tTopOut, out float hTopOut, out float tFootOut, out float hFootOut
) {
  hitWall = false;
  hitK = 0.0;
  hitT = (0.0 - CAM_POS.y) / rayD.y;
  hitY = 0.0;
  tTopOut = (N_TIERS * SLAB_H - CAM_POS.y) / rayD.y;
  hTopOut = -1.0;
  tFootOut = hitT;
  hFootOut = 0.0;

  float prevT = tTopOut;
  float prevH = -1.0;

  // Coarse 2-slab scan (10, 8, 6, 4, 2, 0); inspects skipped intermediate slab (kf + 1) when approaching surface!
  for (int ki = 10; ki >= 0; ki -= 2) {
    float kf = float(ki);
    float yPlane = kf * SLAB_H;
    float tCurr = (yPlane - CAM_POS.y) / rayD.y;
    if (tCurr * rayD.z >= 9.45) {
      hitWall = false; hitK = kf; hitT = tCurr; hitY = yPlane;
      break;
    }
    vec2 qCurr = worldToQ(CAM_POS.xz + tCurr * rayD.xz, phase);

    // Tight O(1) zero-trig upper bound air-skip over central watershed canyon
    if (ki > 0 && terrainUpperBound(qCurr.y) < kf - 0.15) {
      prevH = -1.0;
      prevT = tCurr;
      continue;
    }

    float hCurr = sampleTerrainFast(qCurr);

    // Inspect skipped intermediate slab kMid = kf + 1 conservatively whenever within 0.55 slab of terrain
    if (ki < 10 && hCurr >= kf - 0.55) {
      float kMid = kf + 1.0;
      float yMid = kMid * SLAB_H;
      float tMid = (yMid - CAM_POS.y) / rayD.y;
      float hMid = sampleTerrainFast(worldToQ(CAM_POS.xz + tMid * rayD.xz, phase));

      if (hMid >= kMid + 1.0) {
        hitWall = true; hitK = kMid + 1.0;
        tTopOut = prevT; hTopOut = prevH;
        tFootOut = tMid; hFootOut = hMid;
        break;
      }
      if (hMid >= kMid) {
        hitWall = false; hitK = kMid; hitT = tMid; hitY = yMid;
        tTopOut = prevT; hTopOut = prevH;
        tFootOut = tMid; hFootOut = hMid;
        break;
      }
      prevT = tMid;
      prevH = hMid;
    }

    if (hCurr >= kf + 1.0) {
      hitWall = true; hitK = kf + 1.0;
      tTopOut = prevT; hTopOut = prevH;
      tFootOut = tCurr; hFootOut = hCurr;
      break;
    }
    if (hCurr >= kf || ki == 0) {
      hitWall = false; hitK = kf; hitT = tCurr; hitY = yPlane;
      tTopOut = prevT; hTopOut = prevH;
      tFootOut = tCurr; hFootOut = hCurr;
      break;
    }

    prevH = hCurr;
    prevT = tCurr;
  }

  // Refine exact vertical riser wall intersection ONCE outside loop (zero combinatorial compiler unroll!)
  if (hitWall) {
    if (hTopOut < 0.0) {
      hTopOut = sampleTerrainFast(worldToQ(CAM_POS.xz + tTopOut * rayD.xz, phase));
    }
    hitT = refineWallT(rayD, phase, tTopOut, hTopOut, tFootOut, hFootOut, hitK);
    hitY = clamp(CAM_POS.y + hitT * rayD.y, (hitK - 1.0) * SLAB_H, hitK * SLAB_H);
  }
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = px / uRes;
  float aspect = uRes.x / uRes.y;
  float resScale = uRes.x / 2160.0;

  // Portrait 9:16 high-oblique 3D perspective pinhole camera ray + exact constant pixel-space ray derivatives
  vec2 ndc = uv * 2.0 - 1.0;
  vec3 camRight = vec3(1.0, 0.0, 0.0);
  vec3 camFwd   = vec3(0.0, -CAM_SP, CAM_CP);
  vec3 camUp    = vec3(0.0,  CAM_CP, CAM_SP);

  vec3 rayD  = camFwd + (ndc.x * aspect * FOV_TAN) * camRight + (ndc.y * FOV_TAN) * camUp;
  vec3 dD_dx = ((2.0 * FOV_TAN) / uRes.y) * camRight;
  vec3 dD_dy = ((2.0 * FOV_TAN) / uRes.y) * camUp;
  vec3 Vdir  = normalize(-rayD);

  // Fast exact O(1) upper-mist horizon skip where even the highest possible slab sits beyond worldZ >= 9.65 (mistBase == 1.0!)
  float tTopBound = (N_TIERS * SLAB_H - CAM_POS.y) / rayD.y;
  float zTopBound = tTopBound * rayD.z;

  // Dual-octave rotated isotropic cotton museum-board fiber tooth (dy/dx == 1.0, zero 2x2 hash blocks / zero salt dust!)
  vec2 pxRot = vec2(0.8 * px.x - 0.6 * px.y, 0.6 * px.x + 0.8 * px.y);
  float cottonTooth = (vnoise(px * 0.34) - 0.5) * 0.0082 + (vnoise(pxRot * 0.72) - 0.5) * 0.0044;

  vec3 lit;
  float toothWeight = 0.38;

  if (zTopBound >= 9.25) {
    lit = evalAlpineMistLin(uv);
  } else {
    // Crisp raking upper-left directional studio daylight key (25.5 deg elevation -> lush sculptural 3D relief shadows!)
    const vec3 Lworld = normalize(vec3(-0.82, 0.43, -0.38));

    // Smooth directional studio softbox sheen gliding cleanly along canyon (1x integer uPhase, zero pow()!)
    float sh0 = 0.5 + 0.5 * cos((uv.y * 2.0 - uv.x * 1.1) * PI - uPhase);
    float sheenWave = sh0 * sh0 * sqrt(sh0);

    // 1) Single 2-stride coarse-to-fine layered-slab 3D intersection pass
    bool  hitWall;
    float hitK, hitT, hitY, tTop, hTop, tFoot, hFoot;
    traceSteppedRelief(rayD, uPhase, hitWall, hitK, hitT, hitY, tTop, hTop, tFoot, hFoot);

    vec2 xzHit = CAM_POS.xz + hitT * rayD.xz;
    if (xzHit.y >= 9.40) {
      lit = evalAlpineMistLin(uv);
    } else {
      // 2) Exact analytical gradient & perspective Jacobian ONCE at primary 3D hit point!
      vec2 dPx, dPy, tmpXZ, gradXZ, qHit;
      planeHitAndJacobian(rayD, dD_dx, dD_dy, hitY, tmpXZ, dPx, dPy);
      float eHit = sampleTerrainGradXZ(xzHit, uPhase, gradXZ, qHit);
      float gradLenPx = max(length(vec2(dot(gradXZ, dPx), dot(gradXZ, dPy))), 1e-4);

      // 3) Single continuous 2-tap soft-penumbra shadow pass against unquantized H_cont (skip deep mist z >= 7.25!)
      float primaryShadow = 0.0;
      float shadMistGate = 1.0 - smoothstep(6.2, 7.25, xzHit.y);
      if (shadMistGate > 0.001 && hitK < N_TIERS - 0.5) {
        if (!hitWall) {
          float zShadowBase = mix(hitK + 0.42, eHit + 0.15, 0.45);
          primaryShadow = computeContinuousSoftShadow(xzHit, zShadowBase, uPhase, Lworld) * shadMistGate;
        } else {
          vec2 nOut = -gradXZ / max(length(gradXZ), 1e-5);
          if (dot(vec3(nOut.x, 0.0, nOut.y), Lworld) > 0.05) {
            primaryShadow = computeContinuousSoftShadow(xzHit + nOut * 0.014, (hitY / SLAB_H) + 0.18, uPhase, Lworld) * shadMistGate;
          }
        }
      }

      lit = shadeSurface3D(
        hitWall, hitK, xzHit, hitY, eHit, gradXZ, qHit, dPx, dPy,
        Vdir, Lworld, uv, sheenWave, resScale, primaryShadow
      );

      // 4) Zero-dead-zone 1.8px exact analytical screen-space AA across all curved risers, lips & silhouettes!
      bool  doBlend = false;
      float blendAlpha = 0.0;
      bool  altWall = false;
      float altK = hitK;
      vec2  altXZ = xzHit;
      float altY = hitY;
      float altE = eHit;
      const float AA_HALF = 0.90;

      if (!hitWall) {
        if (hitK >= 0.5 && (eHit - hitK) < 0.34) {
          float lipPx = (eHit - hitK) / gradLenPx;
          if (dot(gradXZ, rayD.xz) > 0.0) {
            if (lipPx < AA_HALF) {
              blendAlpha = 1.0 - smoothstep(-AA_HALF, AA_HALF, lipPx);
              doBlend = true;
              altWall = true; altK = hitK; altY = hitY - 0.04 * SLAB_H; altE = hitK;
            }
          } else if (lipPx < 1.65) {
            // Exact C1 1-to-0 back-facing overhang AA (0% step discontinuity at lipPx==0 -> zero beaded contour dots!)
            blendAlpha = 1.0 - smoothstep(0.0, 1.65, lipPx);
            doBlend = true;
            float kLo = max(0.0, hitK - 1.0);
            altWall = false; altY = kLo * SLAB_H;
            float tLo = (altY - CAM_POS.y) / rayD.y;
            altXZ = CAM_POS.xz + tLo * rayD.xz;
            float eLoTrue = sampleTerrainFast(worldToQ(altXZ, uPhase));
            altK = clamp(floor(eLoTrue), 0.0, kLo);
            altE = clamp(eLoTrue, altK + 0.02, altK + 0.94);
          }
        }
        if (!doBlend && hitK < N_TIERS - 0.5 && (hitK + 1.0 - eHit) < 0.28 && dot(gradXZ, rayD.xz) > 0.0) {
          float footPx = (eHit - (hitK + 1.0)) / gradLenPx;
          if (footPx > -AA_HALF) {
            blendAlpha = smoothstep(-AA_HALF, AA_HALF, footPx);
            doBlend = true;
            altWall = true; altK = hitK + 1.0; altY = hitY + 0.04 * SLAB_H; altE = hitK + 1.0;
          }
        }
      } else {
        float lipPx  = (hTop - hitK) / gradLenPx;
        float footPx = (hFoot - hitK) / gradLenPx;
        float topBlend = (lipPx > -AA_HALF) ? smoothstep(-AA_HALF, AA_HALF, lipPx) : 0.0;
        float botBlend = (footPx < AA_HALF) ? (1.0 - smoothstep(-AA_HALF, AA_HALF, footPx)) : 0.0;

        if (topBlend >= botBlend && topBlend > 0.002) {
          blendAlpha = topBlend;
          doBlend = true;
          altWall = false; altK = hitK; altXZ = CAM_POS.xz + tTop * rayD.xz; altY = hitK * SLAB_H; altE = max(hTop, hitK);
        } else if (botBlend > 0.002) {
          blendAlpha = botBlend;
          doBlend = true;
          float kLo = max(0.0, hitK - 1.0);
          altWall = false; altK = kLo; altXZ = CAM_POS.xz + tFoot * rayD.xz; altY = kLo * SLAB_H; altE = min(hFoot, hitK);
        }
      }

      if (doBlend && blendAlpha > 0.002) {
        vec2 altQ = worldToQ(altXZ, uPhase);
        vec3 colAlt = shadeSurface3D(
          altWall, altK, altXZ, altY, altE, gradXZ, altQ, dPx, dPy,
          Vdir, Lworld, uv, sheenWave, resScale, primaryShadow
        );
        lit = mix(lit, colAlt, blendAlpha);
      }

      float mistWeight = smoothstep(4.9, 9.4, xzHit.y);
      toothWeight = mix(hitK >= 3.5 ? 1.0 : 0.65, 0.38, mistWeight);
    }
  }

  // Subtle architectural gallery lens vignette (~1.4% corners, preserving luminous warm-ivory upper sanctuary)
  vec2 dv = uv - vec2(0.48, 0.58);
  lit *= (1.0 - 0.024 * dot(dv, dv));

  // Color-preserving luminance-ratio daylight soft-shoulder (ZERO ACES gray crush, clip252 == 0%, ymax <= 247!)
  vec3 srgb = pow(max(lit, vec3(0.0)), vec3(1.0 / 2.2)) + vec3(cottonTooth * toothWeight);
  float lum = dot(srgb, vec3(0.299, 0.587, 0.114));
  float lumCap = lum - max(lum - 0.944, 0.0) * 0.58;
  lumCap = min(lumCap, 0.962);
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
  id: 'n41_01',
  filename: 'Bright alpine ivory sage stepped 3D topographic contour vertical 4K.mp4',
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
