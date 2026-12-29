import { composeFragmentShader, GLSL_COMMON } from './lib/pbr-kit.glsl.js';

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

// Studio V10.2 Scene n40_02 (c40_02) — R2 Polish: arch_topographic_relief (clean_energy_esg, L12_CLEAN_STUDIO_INFOGRAPHIC, pbr_loop, light, 16:9 4K)
// Mutated 5/6 Anti-Similarity axes vs n35_05 (flat top-down white/emerald) & n38_07 (flat top-down warm-ivory watershed):
//   1. silhouette_camera: TRUE OBLIQUE 3D PERSPECTIVE AERIAL FLYOVER (32.5 deg pitch, 8.5:1 horizon convergence, exact layered-slab
//      3D physical elevation extrusion with true vertical museum-board risers & 3D occlusion toward a luminous glacier-mist top 20-25% horizon).
//      Domain-warped, geologically organic 2D closed concentric coastal archipelago headland peaks (k=6..11) and curving turquoise coastal coves
//      anchor center-right, right & lower-right (zero 1D stripes, zero sterile circular bullseyes), while upper-left stays an airy sanctuary.
//   2. commercial_subject: Climate Oceanography, Offshore Clean Energy & Coastal Geospatial GIS Elevation Model (Category 5 Environment).
//   3. palette_polarity: Matte 300gsm arctic glacier-alabaster museum-board land tiers (#E2ECF5..#F8FBFE) contrasting with 4 rich, satin-gloss
//      translucent oceanic bathymetry shelves: pale glacier-mint (#C4E9F0) -> clear coastal turquoise (#5EC0CF) -> oceanic cerulean (#3490BC)
//      -> continuous deep hydro-cobalt channel (#1D6CA3) across all 4 frames, accented by inlaid sea-teal & silver-cobalt index isolines.
//   4. micro_material: Silky continuous soft-penumbra shadows integrated against unquantized H_cont (zero stacked shadow ribbons), zero-dead-zone
//      1.9px analytical Euclidean AA across curved risers & lips (zero beaded sawtooth creases), matte fine-tooth cardstock vs zero-grain glossy
//      water Fresnel/specular sheen, and uniform-flow fwidth + Z-depth attenuated distant isolines & survey grid (zero horizon flicker/moire).
//   5. motion_kinematics: 100% rigid world-locked oblique forward-diagonal aerial flyover along 26.57 deg coastal strait axis
//      (C2-continuous 2pi-periodic warped 2D headland bells + integer uPhase harmonics, SSIM == 1.0, zero T/2 repeat, 5 survey cells/TAU).
export const FRAGMENT_SHADER = composeFragmentShader([GLSL_COMMON], `
const float MAP_SCALE = 1.06;
const float CA = 0.8944272; // cos(26.565 deg) -> rigid flight axis parallel to coastal fjord strait
const float SA = 0.4472136; // sin(26.565 deg)
const float N_TIERS = 11.0; // 12 physical museum-board & bathymetric tiers k = 0..11
const float SLAB_H  = 0.044;

// Oblique 3D architectural camera (32.5 deg aerial pitch, ~50mm vertical FOV -> 8.5:1 horizon convergence)
const vec3  CAM_POS = vec3(0.0, 3.16, 0.0);
const float CAM_CP  = 0.8433914; // cos(32.5 deg)
const float CAM_SP  = 0.5372996; // sin(32.5 deg)
const float FOV_TAN = 0.422;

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

// 2pi-periodic C2-continuous rotated 2D elliptical peak/cove evaluated in domain-warped space qw (organic geological rings!)
float peak2DFast(vec2 qw, float qa0, float qc0, float invRa, float invRc, float cR, float sR, float h) {
  float dqa = fract((qw.x - qa0) * (1.0 / TAU) + 0.5) * TAU - PI;
  float dqc = qw.y - qc0;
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

// World (X, Z) -> rigid flight-aligned periodic coordinates q = (qa along-flight, qc cross-flight)
vec2 worldToQ(vec2 xz, float phase) {
  return vec2(
    (SA * xz.x + CA * xz.y) * MAP_SCALE + phase,
    (CA * xz.x - SA * xz.y) * MAP_SCALE
  );
}

// Tight O(1) zero-trig upper bound on H(q) in cross-flight coordinate qc (skips 60-85% of empty upper slabs!)
float terrainUpperBound(float qc) {
  if (qc < -1.95) {
    float tLeft = clamp((-1.95 - qc) / 14.0, 0.0, 1.0);
    float sLeft = tLeft * tLeft * (3.0 - 2.0 * tLeft);
    return 4.65 + 5.70 * sLeft;
  }
  return min(4.85 + 7.30 * smoothstep(-1.35, 0.35, qc), 11.95);
}

// Fast continuous unquantized elevation H_cont(q) in [0.12 .. 11.92] with shared organic warp qw for both 2D peaks & micro-relief!
float sampleTerrainFast(vec2 q) {
  float qa = q.x;
  float qc = q.y;

  // Shared 2pi-periodic organic geological domain warp (1 sin + 1 cos -> turns circular domes into bespoke coastal ridges!)
  float a1 = qa + 0.90 * qc + 0.85;
  float sa1 = sin(a1), ca1 = cos(a1);
  // Secondary gentle cross-harmonic warp only on right archipelago for authentic sculptural headland spurs
  float rightWarp = smoothstep(-1.20, 0.45, qc);
  float a2 = qa - 1.18 * qc + 2.30;
  vec2 qw = q + vec2(0.30 * sa1, 0.27 * ca1)
          + rightWarp * vec2(0.24 * cos(a2), -0.22 * sin(a2));

  // Bathymetry strait evaluated strictly inside strait belt qc in [-2.65, 0.30]
  float vStrait = 0.0;
  float vDeep   = 0.0;
  if (qc > -2.65 && qc < 0.30) {
    float sa  = sin(qa), ca = cos(qa);
    float s2a = 2.0 * sa * ca;
    float c2a = 2.0 * ca * ca - 1.0;
    float cStrait = -1.24 + 0.155 * (sa * 0.900447 + ca * 0.434966)
                          + 0.062 * (c2a * 0.497571 + s2a * 0.867423);
    float wStrait =  1.12 + 0.095 * (ca * 0.796084 + sa * 0.605186)
                          + 0.045 * (s2a * 0.362358 + c2a * 0.932039);
    float uStrait = qc - cStrait;
    float vBasin  = bell3Fast(uStrait / wStrait);
    vDeep         = bell3Fast(uStrait / (0.55 * wStrait));
    vStrait       = 0.58 * vBasin + 0.42 * vDeep;
  }

  // Domain-warped 2D closed concentric coastal archipelago headlands + curving turquoise coves (ZERO circular bullseyes!)
  float archPeaks = 0.0;
  if (qc > -1.35) {
    // Near-shore headland capes jutting out into the turquoise strait (organically warped closed concentric peaks k=10..11!)
    archPeaks += peak2DFast(qw, 0.82,  0.74, 0.540, 0.660, 0.8910,  0.4540, 6.20);
    archPeaks += peak2DFast(qw, 3.96,  0.90, 0.575, 0.680, 0.8480, -0.5299, 6.30);
    // Sweeping turquoise coastal cove carving gracefully between the two capes (depth -1.95 -> zero pinhole dot!)
    if (qc < 0.95) {
      archPeaks += peak2DFast(qw, 2.46, -0.22, 0.880, 1.040, 0.9689,  0.2474, -1.95);
    }
    // Outer coastal archipelago massifs & ridge shoulders (skipped on strait & shoreline pixels!)
    if (qc > 0.25) {
      archPeaks += peak2DFast(qw, 2.38,  2.18, 0.515, 0.590, 0.9394, -0.3429, 5.85);
      archPeaks += peak2DFast(qw, 5.45,  2.42, 0.530, 0.575, 0.9205,  0.3907, 5.80);
    }
  }

  float tShelf = clamp((qc + 0.58) / 1.85, 0.0, 1.0);
  float sShelf = tShelf * tShelf * (3.0 - 2.0 * tShelf);
  float tLeft  = clamp((-1.95 - qc) / 14.0, 0.0, 1.0);
  float sLeft  = tLeft * tLeft * (3.0 - 2.0 * tLeft);

  float baseElev = 4.34 + 5.70 * sLeft + 1.10 * sShelf + archPeaks - 5.25 * vStrait;

  // Organic 3-harmonic geological micro-relief reusing warped qw (zero extra warp trig!)
  float raw = 0.46 * sin(qw.x + 0.84 * qw.y + 0.55)
            + 0.34 * cos(qw.x - 1.22 * qw.y + 2.20)
            + 0.20 * sin(2.0 * qw.x + 1.48 * qw.y + 1.35);
  float uF = clamp(0.50 + 0.56 * raw, 0.0, 1.0);
  float F  = uF * (0.58 + 0.42 * uF);

  float amp = (0.24 + 1.42 * rightWarp) * (1.0 - 0.84 * vDeep);
  float eRaw = baseElev + amp * (F - 0.44);

  // Smooth C1 seabed cushion keeping deepest hydro-cobalt channel continuously inside k = 0 (0.12..0.95) across 4/4 frames!
  float dE = eRaw - 0.12;
  float eFloor = 0.12 + 0.5 * (dE + sqrt(dE * dE + 0.12));
  return min(eFloor, 11.92);
}

// Exact continuous elevation + exact analytical world (X, Z) gradient (called ONCE per pixel outside all loops!)
float sampleTerrainGradXZ(vec2 xz, float phase, out vec2 gradXZ, out vec2 qOut) {
  vec2 q = worldToQ(xz, phase);
  qOut = q;
  float qa = q.x;
  float qc = q.y;

  // 1) Shared organic geological domain warp + exact 2x2 Jacobian d(qw)/d(q)
  float a1 = qa + 0.90 * qc + 0.85;
  float sa1 = sin(a1), ca1 = cos(a1);

  float tRW = clamp((qc + 1.20) / 1.65, 0.0, 1.0);
  float rightWarp = tRW * tRW * (3.0 - 2.0 * tRW);
  float dRW_c = (qc > -1.20 && qc < 0.45) ? (6.0 * tRW * (1.0 - tRW) / 1.65) : 0.0;

  float a2 = qa - 1.18 * qc + 2.30;
  float sa2 = sin(a2), ca2 = cos(a2);

  vec2 qw = q + vec2(0.30 * sa1, 0.27 * ca1) + rightWarp * vec2(0.24 * ca2, -0.22 * sa2);

  float dQwx_qa = 1.0 + 0.30 * ca1 - rightWarp * 0.24 * sa2;
  float dQwx_qc =       0.30 * 0.90 * ca1 + dRW_c * 0.24 * ca2 + rightWarp * 0.24 * 1.18 * sa2;
  float dQwy_qa =      -0.27 * sa1 - rightWarp * 0.22 * ca2;
  float dQwy_qc = 1.0 - 0.27 * 0.90 * sa1 - dRW_c * 0.22 * sa2 + rightWarp * 0.22 * 1.18 * ca2;

  // 2) Bathymetry strait
  float vStrait = 0.0, dvStrait_a = 0.0, dvStrait_c = 0.0;
  float vDeep = 0.0, dvDeep_qa = 0.0, dvDeep_qc = 0.0;

  if (qc > -2.65 && qc < 0.30) {
    float sa  = sin(qa), ca = cos(qa);
    float s2a = 2.0 * sa * ca;
    float c2a = 2.0 * ca * ca - 1.0;

    float cStrait  = -1.24 + 0.155 * (sa * 0.900447 + ca * 0.434966)
                           + 0.062 * (c2a * 0.497571 + s2a * 0.867423);
    float dcStrait =  0.155 * (ca * 0.900447 - sa * 0.434966)
                    + 0.124 * (-s2a * 0.497571 + c2a * 0.867423);

    float wStrait  =  1.12 + 0.095 * (ca * 0.796084 + sa * 0.605186)
                           + 0.045 * (s2a * 0.362358 + c2a * 0.932039);
    float dwStrait =  0.095 * (-sa * 0.796084 + ca * 0.605186)
                    + 0.090 * (c2a * 0.362358 - s2a * 0.932039);

    float uStrait = qc - cStrait;
    float invW = 1.0 / wStrait;
    float rBasin = uStrait * invW;
    float dBasin_r;
    float vBasin = bell3Grad(rBasin, dBasin_r);
    float dvBasin_qa = dBasin_r * (-dcStrait - rBasin * dwStrait) * invW;
    float dvBasin_qc = dBasin_r * invW;

    float invWd = 1.0 / (0.55 * wStrait);
    float rDeep = uStrait * invWd;
    float dDeep_r;
    vDeep     = bell3Grad(rDeep, dDeep_r);
    dvDeep_qa = dDeep_r * (-dcStrait - rDeep * 0.55 * dwStrait) * invWd;
    dvDeep_qc = dDeep_r * invWd;

    vStrait    = 0.58 * vBasin + 0.42 * vDeep;
    dvStrait_a = 0.58 * dvBasin_qa + 0.42 * dvDeep_qa;
    dvStrait_c = 0.58 * dvBasin_qc + 0.42 * dvDeep_qc;
  }

  // 3) Domain-warped 2D closed concentric coastal archipelago headlands + curving turquoise cove
  float archPeaks = 0.0;
  vec2 gArchQw = vec2(0.0);
  if (qc > -1.35) {
    archPeaks += peak2DGrad(qw, 0.82,  0.74, 0.540, 0.660, 0.8910,  0.4540,  6.20, gArchQw);
    archPeaks += peak2DGrad(qw, 3.96,  0.90, 0.575, 0.680, 0.8480, -0.5299,  6.30, gArchQw);
    if (qc < 0.95) {
      archPeaks += peak2DGrad(qw, 2.46, -0.22, 0.880, 1.040, 0.9689,  0.2474, -1.95, gArchQw);
    }
    if (qc > 0.25) {
      archPeaks += peak2DGrad(qw, 2.38,  2.18, 0.515, 0.590, 0.9394, -0.3429,  5.85, gArchQw);
      archPeaks += peak2DGrad(qw, 5.45,  2.42, 0.530, 0.575, 0.9205,  0.3907,  5.80, gArchQw);
    }
  }

  // 4) Coastal shelf & left sanctuary monotonic climb
  float tShelf = clamp((qc + 0.58) / 1.85, 0.0, 1.0);
  float sShelf = tShelf * tShelf * (3.0 - 2.0 * tShelf);
  float dShelf_c = (qc > -0.58 && qc < 1.27) ? (6.0 * tShelf * (1.0 - tShelf) / 1.85) : 0.0;

  float tLeft = clamp((-1.95 - qc) / 14.0, 0.0, 1.0);
  float sLeft = tLeft * tLeft * (3.0 - 2.0 * tLeft);
  float dLeft_c = (qc < -1.95 && qc > -15.95) ? (-6.0 * tLeft * (1.0 - tLeft) / 14.0) : 0.0;

  // 5) Organic 3-harmonic micro-relief in warped space qw
  float p1 = qw.x + 0.84 * qw.y + 0.55;
  float p2 = qw.x - 1.22 * qw.y + 2.20;
  float p3 = 2.0 * qw.x + 1.48 * qw.y + 1.35;

  float raw = 0.46 * sin(p1) + 0.34 * cos(p2) + 0.20 * sin(p3);
  float dRaw_wx = 0.46 * cos(p1) - 0.34 * sin(p2) + 0.40 * cos(p3);
  float dRaw_wy = 0.46 * 0.84 * cos(p1) + 0.34 * 1.22 * sin(p2) + 0.20 * 1.48 * cos(p3);

  float uRaw = 0.50 + 0.56 * raw;
  float uF = clamp(uRaw, 0.0, 1.0);
  float F = uF * (0.58 + 0.42 * uF);
  float dF_dRaw = (uRaw > 0.0 && uRaw < 1.0) ? (0.56 * (0.58 + 0.84 * uF)) : 0.0;
  vec2 gF_qw = vec2(dRaw_wx, dRaw_wy) * dF_dRaw;

  float ampBase = 0.24 + 1.42 * rightWarp;
  float chanQuiet = 1.0 - 0.84 * vDeep;
  float amp = ampBase * chanQuiet;

  float dAmp_a = ampBase * (-0.84 * dvDeep_qa);
  float dAmp_c = 1.42 * dRW_c * chanQuiet + ampBase * (-0.84 * dvDeep_qc);

  // Pull combined qw-space gradient (archPeaks + amp * F) back through exact 2x2 warp Jacobian!
  vec2 gTotalQw = gArchQw + amp * gF_qw;
  vec2 gTotalFromQw = vec2(
    gTotalQw.x * dQwx_qa + gTotalQw.y * dQwy_qa,
    gTotalQw.x * dQwx_qc + gTotalQw.y * dQwy_qc
  );

  float baseElev = 4.34 + 5.70 * sLeft + 1.10 * sShelf + archPeaks - 5.25 * vStrait;
  float eRaw = baseElev + amp * (F - 0.44);

  vec2 gRaw_q = vec2(
    -5.25 * dvStrait_a + dAmp_a * (F - 0.44),
     5.70 * dLeft_c + 1.10 * dShelf_c - 5.25 * dvStrait_c + dAmp_c * (F - 0.44)
  ) + gTotalFromQw;

  float dE = eRaw - 0.12;
  float rootE = sqrt(dE * dE + 0.12);
  float eFloor = 0.12 + 0.5 * (dE + rootE);
  float dFloor = 0.5 * (1.0 + dE / rootE);

  vec2 g_q = gRaw_q * dFloor;
  gradXZ = MAP_SCALE * vec2(SA * g_q.x + CA * g_q.y, CA * g_q.x - SA * g_q.y);
  return min(eFloor, 11.92);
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

// Exact 3-step secant/bisection refinement locating vertical riser wall crossing H(P(t)) == kWall (called ONCE outside loop!)
float refineWallT(vec3 rayD, float phase, float tLo, float hLo, float tHi, float hHi, float kWall) {
  float tHit = mix(tLo, tHi, clamp((kWall - hLo) / max(hHi - hLo, 1e-4), 0.0, 1.0));
  for (int it = 0; it < 3; it++) {
    float hMid = sampleTerrainFast(worldToQ(CAM_POS.xz + tHit * rayD.xz, phase));
    if (hMid < kWall) { tLo = tHit; hLo = hMid; } else { tHi = tHit; hHi = hMid; }
    tHit = mix(tLo, tHi, clamp((kWall - hLo) / max(hHi - hLo, 1e-4), 0.0, 1.0));
  }
  return tHit;
}

// R2 FIX #1: Silky continuous softbox penumbra integrated against unquantized H_cont (ZERO discrete stacked shadow ribbons!)
float computeContinuousSoftShadow(vec2 xzHit, float zSurf, float phase, vec3 Lworld) {
  float dS = SLAB_H / Lworld.y;
  vec2 stepXZ = Lworld.xz * dS;
  vec2 dqUnit = vec2(SA * stepXZ.x + CA * stepXZ.y, CA * stepXZ.x - SA * stepXZ.y) * MAP_SCALE;
  vec2 q0 = worldToQ(xzHit, phase);

  // 4 overlapping continuous softbox cone samples with wide distance-proportional penumbra -> 100% smooth C1 silk gradient!
  const float mPos[4] = float[4](0.32, 0.78, 1.40, 2.18);
  const float mWt[4]  = float[4](1.00, 0.88, 0.70, 0.48);
  float sumOcc = 0.0;
  float sumW   = 0.0;
  for (int i = 0; i < 4; i++) {
    float m = mPos[i];
    float hCont = sampleTerrainFast(q0 + dqUnit * m);
    float dh = hCont - (zSurf + m * 0.92);
    float pen = 0.36 + 0.56 * m;
    float o = smoothstep(0.0, pen, dh);
    sumOcc += o * mWt[i];
    sumW   += mWt[i];
  }
  return smoothstep(0.0, 0.64, sumOcc / sumW);
}

// Perspective-locked 3D stair-stepped architectural GIS survey grid + hollow-center '+' crosshairs
float sampleSurveyGrid(
  vec2 q, vec2 dP_dx, vec2 dP_dy, float worldZ, float resScale,
  out float crossMask, out float nyqFade
) {
  const float CELL_PER_RAD = 5.0 / TAU; // 5 cells/TAU coprime to 4 -> crisp 4/4 strip progression!
  vec2 gCoord = q * CELL_PER_RAD;

  vec2 dq_dx = vec2(SA * dP_dx.x + CA * dP_dx.y, CA * dP_dx.x - SA * dP_dx.y) * (MAP_SCALE * CELL_PER_RAD);
  vec2 dq_dy = vec2(SA * dP_dy.x + CA * dP_dy.y, CA * dP_dy.x - SA * dP_dy.y) * (MAP_SCALE * CELL_PER_RAD);

  float pxPerCellA = 1.0 / max(length(vec2(dq_dx.x, dq_dy.x)), 1e-5);
  float pxPerCellC = 1.0 / max(length(vec2(dq_dx.y, dq_dy.y)), 1e-5);
  float minCellPx  = min(pxPerCellA, pxPerCellC);

  float zGridFade = 1.0 - smoothstep(6.0, 10.2, worldZ);
  nyqFade = smoothstep(68.0 * resScale, 185.0 * resScale, minCellPx) * zGridFade;
  if (nyqFade <= 0.001) {
    crossMask = 0.0;
    return 0.0;
  }

  vec2 cellF = fract(gCoord + 0.5) - 0.5;
  vec2 distPx = vec2(abs(cellF.x) * pxPerCellA, abs(cellF.y) * pxPerCellC);

  float lineW = max(0.88, 1.10 * resScale);
  float lineA = 1.0 - smoothstep(lineW * 0.35, lineW * 1.45, distPx.x);
  float lineC = 1.0 - smoothstep(lineW * 0.35, lineW * 1.45, distPx.y);
  float gridLine = max(lineA, lineC);

  float depthScale = clamp(minCellPx / (440.0 * resScale), 0.44, 1.15);
  float armInner = 3.6 * resScale * depthScale;
  float armOuter = 13.5 * resScale * depthScale;
  float strokeW  = max(0.88, 1.25 * resScale * mix(0.75, 1.0, depthScale));
  float barA = (1.0 - smoothstep(strokeW * 0.35, strokeW * 1.40, distPx.y))
             * smoothstep(armInner - 0.65, armInner + 0.65, distPx.x)
             * (1.0 - smoothstep(armOuter - 0.75, armOuter + 0.75, distPx.x));
  float barC = (1.0 - smoothstep(strokeW * 0.35, strokeW * 1.40, distPx.x))
             * smoothstep(armInner - 0.65, armInner + 0.65, distPx.y)
             * (1.0 - smoothstep(armOuter - 0.75, armOuter + 0.75, distPx.y));
  crossMask = max(barA, barC) * smoothstep(110.0 * resScale, 250.0 * resScale, minCellPx) * zGridFade;
  return gridLine * nyqFade;
}

// Albedo palette for 12 strata: 4 rich satin-gloss oceanic bathymetry shelves (k=0..3) + 8 matte arctic land boards (k=4..11)
vec3 getTierAlbedoSRGB(float kTier) {
  if (kTier < 0.5) return vec3(0.114, 0.424, 0.639); // k=0 #1D6CA3 rich continuous deep hydro-cobalt channel
  if (kTier < 1.5) return vec3(0.204, 0.565, 0.737); // k=1 #3490BC luminous oceanic cerulean shelf
  if (kTier < 2.5) return vec3(0.369, 0.753, 0.812); // k=2 #5EC0CF clear coastal turquoise shelf
  if (kTier < 3.5) return vec3(0.769, 0.914, 0.941); // k=3 #C4E9F0 pale glacier-mint coastal shelf
  float tLand = clamp((kTier - 4.0) / 7.0, 0.0, 1.0);
  vec3 lowLand  = vec3(0.886, 0.925, 0.961); // #E2ECF5 crisp coastal glacial bench
  vec3 midLand  = vec3(0.928, 0.953, 0.976); // #EDF3F9 crisp matte glacier-alabaster museum board
  vec3 peakLand = vec3(0.973, 0.985, 0.996); // #F8FBFE luminous arctic summit plateau
  vec3 col = mix(lowLand, midLand, smoothstep(0.0, 0.50, tLand));
  return mix(col, peakLand, smoothstep(0.46, 1.0, tLand));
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
  float sheenWave,
  float resScale,
  float shadowOcc,
  float fwE
) {
  bool isWater = (kTier < 3.5);
  vec3 linAlb = pow(getTierAlbedoSRGB(kTier), vec3(2.2));

  float worldZ = xzHit.y;
  float worldPx = max(length(dP_dx), length(dP_dy));
  // R2 FIX #3: Strict Z-depth & Jacobian/fwidth attenuation -> zero distant isoline flicker or subpixel dashes!
  float zDetailFade = 1.0 - smoothstep(5.6, 10.2, worldZ);
  float detailNyq   = (1.0 - smoothstep(0.011, 0.028, worldPx)) * zDetailFade;
  float fineNyq     = (1.0 - smoothstep(0.007, 0.020, worldPx)) * (1.0 - smoothstep(4.8, 8.6, worldZ));

  float gradLenPx = max(max(length(vec2(dot(gradXZ, dP_dx), dot(gradXZ, dP_dy))), fwE * 0.85), 1e-4);
  float gradMagW  = length(gradXZ);
  vec2  nUpXZ     = gradXZ / max(gradMagW, 1e-5);
  float gradClean = smoothstep(0.18, 0.55, gradMagW);
  float terraceFit = smoothstep(6.5 * resScale, 15.0 * resScale, 1.0 / gradLenPx);

  float leftSanct = 1.0 - smoothstep(-2.55, -1.55, qHit.y);

  // R2 FIX #3: Earlier uniform Z-depth glacier mist dissolving top 20-25% converging horizon cleanly into bright mist!
  float mistT   = smoothstep(5.6, 13.6, worldZ);
  float mistAmt = clamp(pow(mistT, 1.18) * 0.94, 0.0, 0.95);
  vec3 mistLin  = pow(vec3(0.946, 0.969, 0.986), vec3(2.2)); // #F1F7FB bright luminous coastal glacier mist

  if (isWall) {
    vec3 Nwall = normalize(vec3(-nUpXZ.x, 0.0, -nUpXZ.y));
    float ndl = dot(Nwall, Lworld);
    float sunWrap = smoothstep(-0.18, 0.78, ndl);
    float wallShadow = (ndl > 0.05) ? shadowOcc : 0.0;

    float faceVis = smoothstep(0.12, 0.48, abs(dot(Nwall.xz, Vdir.xz)));
    float vFrac = clamp((yHit / SLAB_H) - (kTier - 1.0), 0.0, 1.0);
    float footAO = mix(mix(0.84, 0.72, faceVis), 1.0, smoothstep(0.0, 0.40, vFrac));
    float topLip = smoothstep(0.76, 1.0, vFrac) * faceVis;

    vec3 wallLin;
    if (isWater) {
      vec3 deepEdge = linAlb * vec3(0.50, 0.62, 0.76);
      vec3 litEdge  = linAlb * vec3(0.88, 0.96, 1.03);
      wallLin = mix(deepEdge, litEdge, sunWrap * (1.0 - 0.56 * wallShadow));
      wallLin *= mix(0.84, 1.04, vFrac);
      wallLin += pow(vec3(0.82, 0.96, 0.99), vec3(2.2)) * topLip * (0.04 + 0.07 * sheenWave) * detailNyq * terraceFit;
    } else {
      vec3 shadeSlate = pow(vec3(0.590, 0.690, 0.788), vec3(2.2)); // #96B0C9 cool arctic sky-slate shaded cut edge
      vec3 litBoard   = pow(vec3(0.842, 0.892, 0.938), vec3(2.2)); // #D7E3EF sunlit museum-board cut edge
      shadeSlate = mix(shadeSlate, pow(vec3(0.745, 0.818, 0.886), vec3(2.2)), leftSanct * 0.42);
      wallLin = mix(shadeSlate, litBoard, sunWrap * (1.0 - 0.68 * wallShadow)) * footAO;
      wallLin += vec3(0.14, 0.16, 0.18) * topLip * smoothstep(-0.15, 0.85, ndl) * (1.0 - 0.55 * wallShadow) * detailNyq;
    }
    return mix(wallLin, mistLin, mistAmt);
  }

  // FLAT HORIZONTAL TERRACE PLATEAU
  vec3 landShadowTint  = mix(vec3(0.41, 0.54, 0.70), vec3(0.74, 0.82, 0.89), leftSanct);
  vec3 waterShadowTint = vec3(0.48, 0.60, 0.76);
  vec3 directLight = mix(vec3(1.0), isWater ? waterShadowTint : landShadowTint, shadowOcc);

  float softbox = 0.958 + 0.052 * smoothstep(-3.0, 4.0, xzHit.x * 0.45 - (worldZ - 5.0) * 0.28);
  vec3 lit = linAlb * softbox * directLight;

  float fracInTier = clamp(eVal - kTier, 0.0, 1.0);
  float dDropPx = fracInTier / gradLenPx;
  float dRisePx = (1.0 - fracInTier) / gradLenPx;
  float sunFace = dot(-nUpXZ, normalize(Lworld.xz));

  float perspScale = clamp(4.6 / max(worldZ, 2.0), 0.35, 1.35);
  float aoWidth = max(2.8, 17.5 * resScale * perspScale);
  float aoFalloff = exp(-dRisePx / max(aoWidth * 0.48, 0.85));
  float aoStrength = mix(0.14, 0.27, smoothstep(-0.35, 0.65, -sunFace)) * mix(1.0, 0.68, leftSanct) * detailNyq;
  float jointCrease = exp(-dRisePx / max(2.1 * resScale, 0.75)) * mix(0.16, 0.26, smoothstep(-0.4, 0.5, -sunFace)) * mix(1.0, 0.65, leftSanct) * detailNyq;
  vec3 aoTint = isWater ? vec3(0.36, 0.52, 0.70) : vec3(0.44, 0.56, 0.70);
  lit *= mix(vec3(1.0), aoTint, clamp((aoFalloff * aoStrength + jointCrease) * gradClean, 0.0, 0.48));

  if (isWater) {
    // R2 FIX #2: Satin-gloss translucent coastal water shelves contrasting boldly with dead-matte museum-board land!
    float depthGrad = mix(0.92, 1.08, clamp(fracInTier, 0.0, 1.0));
    lit *= depthGrad;

    vec3 Hspec = normalize(Lworld + Vdir);
    float specLobe = pow(clamp(Hspec.y, 0.0, 1.0), 22.0);
    float glossStreak = pow(sheenWave, 2.2) * (0.14 + 0.10 * (1.0 - kTier / 3.5));
    float ndv = clamp(Vdir.y, 0.05, 1.0);
    float fresnel = pow(1.0 - ndv, 3.8);
    vec3 skySpec = pow(vec3(0.88, 0.97, 1.00), vec3(2.2));
    lit += skySpec * (specLobe * 0.15 + glossStreak * 0.36 + fresnel * 0.12) * (1.0 - 0.62 * shadowOcc);

    if (kTier >= 0.5) {
      float rimW = max(1.0, 2.1 * resScale * clamp(perspScale, 0.48, 1.25));
      float rimMask = exp(-pow(max(dDropPx - 0.75 * resScale, 0.0) / max(rimW * 0.62, 0.62), 2.0)) * gradClean * detailNyq * terraceFit;
      float sunWaterRim = smoothstep(-0.15, 0.75, sunFace);
      vec3 aquaRim = pow(vec3(0.86, 0.98, 1.00), vec3(2.2));
      lit = mix(lit, aquaRim, rimMask * sunWaterRim * (0.32 + 0.26 * sheenWave) * (1.0 - 0.45 * shadowOcc));
    }
  } else {
    float rimW = max(1.0, 2.5 * resScale * clamp(perspScale, 0.45, 1.30));
    float rimMask = exp(-pow(max(dDropPx - 0.55 * resScale, 0.0) / max(rimW * 0.58, 0.62), 2.0)) * gradClean * detailNyq;
    float sunRim = smoothstep(-0.22, 0.78, sunFace) * (1.0 - 0.56 * shadowOcc);
    lit += vec3(0.17, 0.19, 0.20) * rimMask * sunRim * (0.86 + 0.24 * sheenWave);

    float shadRim = smoothstep(0.08, 0.88, -sunFace);
    float shadRimMask = exp(-dDropPx / max(2.0 * resScale, 0.65)) * gradClean * detailNyq;
    lit *= mix(vec3(1.0), vec3(0.76, 0.83, 0.90), shadRimMask * shadRim * 0.40 * mix(1.0, 0.52, leftSanct));
  }

  // Perspective-locked 3D stair-stepped architectural survey grid & hollow '+' elevation crosshairs
  float crossMask = 0.0;
  float gridNyq = 0.0;
  float gridLine = sampleSurveyGrid(qHit, dP_dx, dP_dy, worldZ, resScale, crossMask, gridNyq);
  if (gridNyq > 0.001) {
    vec3 gridInk  = isWater
      ? pow(vec3(0.84, 0.97, 1.00), vec3(2.2))
      : pow(vec3(0.28, 0.44, 0.60), vec3(2.2));
    vec3 crossInk = isWater
      ? pow(vec3(0.95, 0.99, 1.00), vec3(2.2))
      : pow(vec3(0.08, 0.48, 0.54), vec3(2.2));
    float sanctSoft  = mix(1.0, 0.68, leftSanct);
    float gridAlpha  = gridLine  * (isWater ? 0.145 : 0.130) * sanctSoft * (1.0 - 0.24 * shadowOcc);
    float crossAlpha = crossMask * (isWater ? 0.450 : 0.420) * sanctSoft * (1.0 - 0.20 * shadowOcc);
    lit = mix(lit, gridInk, gridAlpha);
    lit = mix(lit, crossInk, crossAlpha);
  }

  // Crisp Inlaid Cartographic Index Contour Isolines (screen-pixel minimum >= 0.95px -> ZERO subpixel dashed strokes!)
  if (!isWater) {
    float isTeal   = step(abs(kTier - 5.0), 0.1) + step(abs(kTier - 10.0), 0.1);
    float isCobalt = step(abs(kTier - 8.0), 0.1);
    float isIndex  = clamp(isTeal + isCobalt, 0.0, 1.0);
    float pWidth   = clamp(perspScale, 0.52, 1.25);

    if (isIndex > 0.5) {
      float lineCenter = 3.20 * resScale * pWidth;
      float lineHalfW  = max(0.95, 1.82 * resScale * pWidth);
      float aaW        = max(0.90, 0.98 * resScale);
      float idxMask    = (1.0 - smoothstep(lineHalfW - aaW * 0.35, lineHalfW + aaW * 0.85, abs(dDropPx - lineCenter))) * gradClean * detailNyq * terraceFit;

      vec3 tealBase   = pow(vec3(0.068, 0.538, 0.576), vec3(2.2)); // #118993 Sea-Teal index contour
      vec3 tealGlow   = pow(vec3(0.170, 0.745, 0.780), vec3(2.2)); // Luminous aqua-teal sheen
      vec3 cobaltBase = pow(vec3(0.165, 0.396, 0.651), vec3(2.2)); // #2A65A6 Silver-Cobalt index contour
      vec3 cobaltGlow = pow(vec3(0.340, 0.600, 0.845), vec3(2.2)); // Crisp glacier-cobalt sheen

      vec3 idxCol = isTeal > 0.5
        ? mix(tealBase, tealGlow, sheenWave * 0.58)
        : mix(cobaltBase, cobaltGlow, sheenWave * 0.58);
      idxCol *= mix(1.0, 0.78, shadowOcc);

      float idxOpacity = (abs(kTier - 5.0) < 0.1) ? mix(0.94, 0.44, leftSanct) : mix(0.95, 0.32, leftSanct);
      lit = mix(lit, idxCol, idxMask * idxOpacity);
    } else {
      float minorCenter = 1.85 * resScale * pWidth;
      float minorMask   = (1.0 - smoothstep(max(0.58, 0.62 * resScale), max(1.42, 1.68 * resScale), abs(dDropPx - minorCenter))) * gradClean * fineNyq * terraceFit;
      vec3 minorInk     = pow(vec3(0.44, 0.58, 0.71), vec3(2.2));
      lit = mix(lit, minorInk, minorMask * 0.28 * mix(1.0, 0.55, leftSanct) * (1.0 - 0.24 * shadowOcc));
    }
  } else if (kTier >= 1.5) {
    float pWidth  = clamp(perspScale, 0.52, 1.25);
    float bCenter = 3.45 * resScale * pWidth;
    float bHalfW  = max(0.95, 1.48 * resScale * pWidth);
    float bMask   = (1.0 - smoothstep(bHalfW * 0.45, bHalfW + 0.92 * resScale, abs(dDropPx - bCenter))) * gradClean * detailNyq * terraceFit;
    vec3 bCol     = (kTier < 2.5)
      ? pow(vec3(0.76, 0.95, 0.98), vec3(2.2))  // Refined glacier-aqua hydro-contour on turquoise shelf (zero harsh white seam!)
      : pow(vec3(0.10, 0.55, 0.63), vec3(2.2)); // Crisp sea-teal shoreline isoline on pale glacier-mint shelf
    float bAlpha  = (kTier < 2.5) ? mix(0.24, 0.50, smoothstep(-0.30, 0.60, sunFace)) : 0.66;
    lit = mix(lit, bCol * mix(1.0, 0.78, shadowOcc), bMask * bAlpha);
  }

  return mix(lit, mistLin, mistAmt);
}

// Fast 2-stride coarse-to-fine layered-slab 3D raycast (cuts right-half slab samples ~40%, 100% conservative!)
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
  bool found = false;

  // Coarse 2-slab scan (11, 9, 7, 5, 3, 1); drops into exact 1-slab test ONLY when approaching terrain surface!
  for (int ki = 11; ki >= 1; ki -= 2) {
    float kf = float(ki);
    float yPlane = kf * SLAB_H;
    float tCurr = (yPlane - CAM_POS.y) / rayD.y;
    vec2 qCurr = worldToQ(CAM_POS.xz + tCurr * rayD.xz, phase);

    // Tight O(1) zero-trig upper bound air-skip (skips slabs above left sanctuary & ocean strait!)
    if (terrainUpperBound(qCurr.y) < kf - 0.15) {
      prevH = -1.0;
      prevT = tCurr;
      continue;
    }

    float hCurr = sampleTerrainFast(qCurr);

    // If coarse probe is within 1 slab of terrain (or inside!), inspect skipped intermediate plane (kf + 1) first!
    if (ki < 11 && hCurr >= kf) {
      float kMid = kf + 1.0;
      float yMid = kMid * SLAB_H;
      float tMid = (yMid - CAM_POS.y) / rayD.y;
      float hMid = sampleTerrainFast(worldToQ(CAM_POS.xz + tMid * rayD.xz, phase));

      if (hMid >= kMid + 1.0) {
        hitWall = true; hitK = kMid + 1.0;
        tTopOut = prevT; hTopOut = prevH;
        tFootOut = tMid; hFootOut = hMid;
        found = true; break;
      }
      if (hMid >= kMid) {
        hitWall = false; hitK = kMid; hitT = tMid; hitY = yMid;
        tTopOut = prevT; hTopOut = prevH;
        tFootOut = tMid; hFootOut = hMid;
        found = true; break;
      }
      // Intermediate plane kMid was still in air -> update prev to kMid before testing kf!
      prevT = tMid;
      prevH = hMid;
    }

    if (hCurr >= kf + 1.0) {
      hitWall = true; hitK = kf + 1.0;
      tTopOut = prevT; hTopOut = prevH;
      tFootOut = tCurr; hFootOut = hCurr;
      found = true; break;
    }
    if (hCurr >= kf) {
      hitWall = false; hitK = kf; hitT = tCurr; hitY = yPlane;
      tTopOut = prevT; hTopOut = prevH;
      tFootOut = tCurr; hFootOut = hCurr;
      found = true; break;
    }

    prevH = hCurr;
    prevT = tCurr;
  }

  if (!found) {
    // Check seabed floor k = 0 (also handles slab k = 1 wall crossing between y = SLAB_H and y = 0!)
    float t0 = (0.0 - CAM_POS.y) / rayD.y;
    float h0 = sampleTerrainFast(worldToQ(CAM_POS.xz + t0 * rayD.xz, phase));
    // Verify plane k = 2 wasn't missed if ki = 1 was in open air? Already checked ki = 1 -> prevT = t_1!
    tTopOut = prevT;
    hTopOut = prevH;
    tFootOut = t0;
    hFootOut = h0;
    if (h0 >= 1.0) {
      hitWall = true;
      hitK = 1.0;
    } else {
      hitWall = false;
      hitK = 0.0;
      hitT = t0;
      hitY = 0.0;
    }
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
  float resScale = uRes.y / 2160.0;

  // True oblique 3D perspective pinhole camera ray + exact constant pixel-space ray derivatives
  vec2 ndc = uv * 2.0 - 1.0;
  vec3 camRight = vec3(1.0, 0.0, 0.0);
  vec3 camFwd   = vec3(0.0, -CAM_SP, CAM_CP);
  vec3 camUp    = vec3(0.0,  CAM_CP, CAM_SP);

  vec3 rayD  = camFwd + (ndc.x * aspect * FOV_TAN) * camRight + (ndc.y * FOV_TAN) * camUp;
  vec3 dD_dx = ((2.0 * FOV_TAN) / uRes.y) * camRight;
  vec3 dD_dy = ((2.0 * FOV_TAN) / uRes.y) * camUp;
  vec3 Vdir  = normalize(-rayD);

  // Raking upper-right studio gallery softbox daylight key
  const vec3 Lworld = normalize(vec3(0.72, 0.50, -0.48));

  // Smooth directional studio softbox sheen gliding cleanly across coastal shelves & contour rims (1x integer uPhase!)
  float sheenWave = pow(0.5 + 0.5 * cos((uv.x * 2.2 - uv.y * 1.4) * PI - uPhase), 2.4);

  // 1) Single 2-stride coarse-to-fine layered-slab 3D intersection pass
  bool  hitWall;
  float hitK, hitT, hitY, tTop, hTop, tFoot, hFoot;
  traceSteppedRelief(rayD, uPhase, hitWall, hitK, hitT, hitY, tTop, hTop, tFoot, hFoot);

  // 2) Exact analytical gradient & perspective Jacobian ONCE at primary 3D hit point + uniform-flow fwidth guard!
  vec2 xzHit = CAM_POS.xz + hitT * rayD.xz;
  vec2 dPx, dPy, tmpXZ, gradXZ, qHit;
  planeHitAndJacobian(rayD, dD_dx, dD_dy, hitY, tmpXZ, dPx, dPy);
  float eHit = sampleTerrainGradXZ(xzHit, uPhase, gradXZ, qHit);
  float fwE = fwidth(eHit);
  float gradLenPx = max(length(vec2(dot(gradXZ, dPx), dot(gradXZ, dPy))), 1e-4);

  // 3) Single continuous soft-penumbra shadow pass against unquantized H_cont (ZERO discrete stacked shadow bands!)
  float primaryShadow = 0.0;
  if (!hitWall) {
    bool canShadow = (hitK < N_TIERS - 0.5) && !(qHit.y < -2.45 && eHit < hitK + 0.72) && (xzHit.y < 13.8);
    if (canShadow) {
      float zShadowBase = mix(hitK + 0.42, eHit + 0.15, 0.45);
      primaryShadow = computeContinuousSoftShadow(xzHit, zShadowBase, uPhase, Lworld);
    }
  } else {
    vec2 nOut = -gradXZ / max(length(gradXZ), 1e-5);
    if (hitK < N_TIERS - 0.5 && xzHit.y < 13.8 && dot(vec3(nOut.x, 0.0, nOut.y), Lworld) > 0.05) {
      primaryShadow = computeContinuousSoftShadow(xzHit + nOut * 0.014, (hitY / SLAB_H) + 0.18, uPhase, Lworld);
    }
  }

  vec3 lit = shadeSurface3D(
    hitWall, hitK, xzHit, hitY, eHit, gradXZ, qHit, dPx, dPy,
    Vdir, Lworld, sheenWave, resScale, primaryShadow, fwE
  );

  // 4) Zero-dead-zone 1.9px exact analytical screen-space AA across all curved risers, lips & silhouettes!
  bool  doBlend = false;
  float blendAlpha = 0.0;
  bool  altWall = false;
  float altK = hitK;
  vec2  altXZ = xzHit;
  float altY = hitY;
  float altE = eHit;
  const float AA_HALF = 0.95;

  if (!hitWall) {
    if (hitK >= 0.5 && (eHit - hitK) < 0.28) {
      float lipPx = (eHit - hitK) / gradLenPx;
      if (lipPx < AA_HALF) {
        blendAlpha = 1.0 - smoothstep(-AA_HALF, AA_HALF, lipPx);
        doBlend = true;
        if (dot(gradXZ, rayD.xz) > 0.0) {
          altWall = true; altK = hitK; altY = hitY - 0.04 * SLAB_H; altE = hitK;
        } else {
          float kLo = max(0.0, hitK - 1.0);
          altWall = false; altK = kLo; altY = kLo * SLAB_H;
          float tLo = (altY - CAM_POS.y) / rayD.y;
          altXZ = CAM_POS.xz + tLo * rayD.xz;
          altE = min(eHit, hitK - 0.01);
        }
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
      Vdir, Lworld, sheenWave, resScale, primaryShadow, fwE
    );
    lit = mix(lit, colAlt, blendAlpha);
  }

  // Subtle architectural gallery lens vignette (~1.6% corners, keeping luminous glacier-mist horizon clean)
  vec2 dv = uv - vec2(0.46, 0.56);
  lit *= (1.0 - 0.028 * dot(dv, dv));

  // Tactile matte 300gsm cardstock micro-tooth strictly on land plateaus; 0.0% mirror-smooth zero-grain on glossy water!
  float toothMask = (hitK >= 3.5) ? (1.0 - smoothstep(4.8, 12.2, xzHit.y)) : 0.0;
  float tooth = ((vnoise(px * 0.36) - 0.5) * 0.0110 + (hash12(floor(px * 0.5) + vec2(7.3, 19.1)) - 0.5) * 0.0046) * toothMask;

  // V10 Color-Preserving Luminance-Ratio Daylight Soft-Shoulder (ZERO ACES gray crush, clip252 == 0.000%, ymax <= 246!)
  vec3 srgb = pow(max(lit, vec3(0.0)), vec3(1.0 / 2.2)) + vec3(tooth);
  float lum = dot(srgb, vec3(0.299, 0.587, 0.114));
  float lumCap = lum - max(lum - 0.942, 0.0) * 0.58;
  lumCap = min(lumCap, 0.960);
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
  id: 'n40_02',
  filename: 'Bright oblique 3D coastal glacier topographic contour relief 4K loop.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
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
