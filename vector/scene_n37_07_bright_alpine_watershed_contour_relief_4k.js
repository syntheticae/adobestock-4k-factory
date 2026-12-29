import { composeFragmentShader, GLSL_COMMON } from './lib/pbr-kit.glsl.js';

// Studio V10.1 Scene n37_07: arch_topographic_relief (clean_energy_esg, L12_CLEAN_STUDIO_INFOGRAPHIC, pbr_loop, light, 16:9 4K)
// Mutated >= 5/6 Anti-Similarity axes vs BOTH certified Gold-96 donors (n35_05 & n36_02):
//   1. silhouette_layout: 16:9 asymmetric steep alpine U-shaped glacial watershed canyon & converging braided tributary basin
//      carving diagonally across lower-right & right-center ~58% with bilateral sculpted snow ridges, framing an elevated serene
//      upper-left alpine snow-plateau copy-space sanctuary (copyBox: x=0.04..0.48, y_screen=0.06..0.52)
//   2. palette_polarity: 5-stop Alpine Snow-to-Glacial-Basin elevation ramp — luminous pure snow-white museum-board upper plateaus
//      (#F4F7FA) stepping cleanly through pale glacial ice-blue (#DCEAF0) and alpine slate-teal (#A6C7D4) into deeper glacial
//      river-basin petrol-slate (#5E8A9C), accented with crisp inlaid luminous emerald-turquoise hydrological meltwater basin &
//      index isolines (#14997A), alpine glacier-cerulean major elevation isolines (#1D7DA8), and fine white/slate ridge ticks
//   3. commercial_subject: Alpine Glacier Hydrology, Clean Water & Climate Watershed ESG Analytics (Category 6)
//   4. micro_material: 12-stratum architectural museum-board stack with razor-sharp 1.7px analytic sunlit bevel catchlights,
//      4.5px cool-shaded vertical board risers + AO joint crease, ~24px feathered cool glacial-blue directional cast shadows,
//      cold-pressed architectural cotton-board micro-tooth, and world-locked 3D stair-stepped hydrological survey grid + '+' benchmarks
//   5. motion_kinematics: Steady diagonal orthographic camera glide along the alpine valley axis (100% integer uPhase periodic
//      harmonics, SSIM == 1.0, zero T/2 repeat, zero wiggle, 5 cells/TAU coprime to 4)
export const FRAGMENT_SHADER = composeFragmentShader([GLSL_COMMON], `
const float MAP_SCALE = 4.65;
const float CA = 0.7547096; // cos(0.715 rad) -> NE-SW diagonal alpine glacial valley axis (~41 deg)
const float SA = 0.6560590; // sin(0.715 rad)
const float N_TIERS = 12.0;

// Smooth upper-left alpine snow-plateau copy-space sanctuary protector (16:9 copyBox: x=0.04..0.48, y_screen=0.06..0.52 -> uv.y=0.48..0.94)
// Returns 0.0 inside upper-left snow plateau and transitions smoothly to 1.0 across canyon, upper-right tributary, and lower basin.
float evalSanctuaryOut(vec2 uv, vec2 aspect, out vec2 gSanctP) {
  float tx = clamp((uv.x - 0.47) / 0.15, 0.0, 1.0);
  float sx = tx * tx * (3.0 - 2.0 * tx);
  float dsx = (uv.x > 0.47 && uv.x < 0.62) ? (6.0 * tx * (1.0 - tx) / 0.15) : 0.0;

  float ty = clamp((0.49 - uv.y) / 0.21, 0.0, 1.0);
  float sy = ty * ty * (3.0 - 2.0 * ty);
  float dsy = (uv.y > 0.28 && uv.y < 0.49) ? (-6.0 * ty * (1.0 - ty) / 0.21) : 0.0;

  gSanctP = vec2((1.0 - sy) * dsx / aspect.x, (1.0 - sx) * dsy / aspect.y);
  return 1.0 - (1.0 - sx) * (1.0 - sy);
}

// Fast scalar alpine micro-relief F(q) in [0..1] (100% integer q.x harmonics -> exact TAU periodic SSIM == 1.0, zero exp/pow!)
float evalAlpineField(vec2 q) {
  float a1 = q.x - 1.08 * q.y + 1.85;
  float a2 = q.x + 1.26 * q.y + 4.10;
  float a3 = 2.0 * q.x - 0.94 * q.y + 2.40;
  vec2 qw = q + vec2(
    0.25 * sin(a1) + 0.15 * cos(a2) - 0.050 * sin(a3),
    0.22 * cos(a1) - 0.14 * sin(a2) + 0.045 * cos(a3)
  );

  float h1 = sin(qw.x - 0.96 * qw.y + 1.30);
  float h2 = cos(qw.x + 1.14 * qw.y + 3.85);
  float h3 = sin(2.0 * qw.x + 1.42 * qw.y + 0.65);
  float h4 = cos(1.78 * qw.y + 2.25);
  float h5 = sin(3.0 * qw.x - 1.56 * qw.y + 4.70);
  float h6 = cos(2.0 * qw.x - 2.24 * qw.y + 1.95);

  float raw = 0.36 * h1 + 0.28 * h2 + 0.16 * h3 + 0.12 * h4 + 0.08 * h5 + 0.055 * h6;
  float u = clamp(0.50 + 0.55 * raw, 0.0, 1.0);
  return u * (0.42 + 0.58 * u);
}

// Full elevation + exact analytical gradient in p-space (plus Taylor-linearized macro envelope for fast shadow probes!)
float evalElevationGrad(
  vec2 p, vec2 aspect, float phase,
  out vec2 gradP, out vec2 qOut,
  out float sanctOut,
  out float macroOut, out float ampOut, out vec2 gMacroOut, out vec2 gAmpOut
) {
  const vec2 dir   = vec2(CA, SA);
  const vec2 nPerp = vec2(-SA, CA);
  const vec2 p0    = vec2(0.34, -0.11);

  vec2 dp = p - p0;
  vec2 q = vec2(dot(dp, dir), dot(dp, nPerp)) * MAP_SCALE + vec2(phase, 0.0);
  qOut = q;

  vec2 uv = p / aspect + 0.5;
  vec2 gSanctP;
  sanctOut = evalSanctuaryOut(uv, aspect, gSanctP);

  float qa = q.x;
  float qc = q.y;

  // 1) Main meandering glacial U-valley + exact qa/qc derivatives
  float sM1 = sin(qa + 0.35), cM1 = cos(qa + 0.35);
  float sM2 = sin(2.0 * qa - 0.80), cM2 = cos(2.0 * qa - 0.80);
  float sM3 = sin(3.0 * qa + 1.15), cM3 = cos(3.0 * qa + 1.15);
  float cMain = 0.40 * sM1 + 0.17 * cM2 - 0.07 * sM3;
  float dcMain_qa = 0.40 * cM1 - 0.34 * sM2 - 0.21 * cM3;

  float sW1 = sin(qa - 0.65), cW1 = cos(qa - 0.65);
  float sW2 = sin(2.0 * qa + 0.90), cW2 = cos(2.0 * qa + 0.90);
  float wMain = 0.80 + 0.14 * cW1 + 0.07 * sW2;
  float dwMain_qa = -0.14 * sW1 + 0.14 * cW2;

  float uMain = qc - cMain;
  float invW  = 1.0 / wMain;
  float rMain = uMain * invW;
  float vMain = exp(-rMain * rMain);
  float dvMain_r  = -2.0 * rMain * vMain;
  float dvMain_qa = dvMain_r * (-dcMain_qa - rMain * dwMain_qa) * invW;
  float dvMain_qc = dvMain_r * invW;

  // 2) Braided mid-valley stepped glacial gravel-bar island bifurcating wide basin bends
  float bAlong = 0.5 + 0.5 * sin(qa + 1.55);
  float dbAlong_qa = 0.5 * cos(qa + 1.55);
  float bEnv = bAlong * bAlong;
  float dbEnv_qa = 2.0 * bAlong * dbAlong_qa;

  float barShift = 0.20 * cos(qa - 0.45);
  float dBarShift_qa = -0.20 * sin(qa - 0.45);
  float rBar = (uMain - barShift) / 0.29;
  float eBar = exp(-rBar * rBar);
  float vBar = eBar * bEnv;
  float dEBar_r = -2.0 * rBar * eBar;
  float dvBar_qa = (dEBar_r * (-dcMain_qa - dBarShift_qa) / 0.29) * bEnv + eBar * dbEnv_qa;
  float dvBar_qc = (dEBar_r / 0.29) * bEnv;

  // 3) Converging NW alpine cirque tributary canyon (exact integer 4th power -> zero pow() overhead!)
  float t1Arg = qa + 0.90 * qc - 0.55;
  float c1 = 0.5 + 0.5 * cos(t1Arg);
  float dc1_arg = -0.5 * sin(t1Arg);
  float c1_2 = c1 * c1;
  float g1 = c1_2 * c1_2;
  float dg1_arg = 4.0 * c1_2 * c1 * dc1_arg;
  float r1e = (qc - 0.92) / 1.02;
  float e1 = exp(-r1e * r1e);
  float de1_qc = (-2.0 * r1e / 1.02) * e1;
  float vTrib1Base = g1 * e1;
  float dvTrib1B_qa = dg1_arg * e1;
  float dvTrib1B_qc = dg1_arg * 0.90 * e1 + g1 * de1_qc;

  // 4) Converging SE alpine glacier feeder canyon carving diagonally across southeastern ridge into main basin
  float t2Arg = qa - 0.94 * qc + 1.85;
  float c2 = 0.5 + 0.5 * cos(t2Arg);
  float dc2_arg = -0.5 * sin(t2Arg);
  float c2_2 = c2 * c2;
  float g2 = c2_2 * c2_2;
  float dg2_arg = 4.0 * c2_2 * c2 * dc2_arg;
  float r2e = (qc + 0.98) / 1.02;
  float e2 = exp(-r2e * r2e);
  float de2_qc = (-2.0 * r2e / 1.02) * e2;
  float vTrib2 = g2 * e2;
  float dvTrib2_qa = dg2_arg * e2;
  float dvTrib2_qc = dg2_arg * (-0.94) * e2 + g2 * de2_qc;

  // 5) Bilateral alpine snow massifs: SE alpine ridge framing lower-right + gentle NW snow-plateau terrace climb
  float tSE = clamp((-0.58 - qc) / 1.32, 0.0, 1.0);
  float seMassif = tSE * tSE * (3.0 - 2.0 * tSE);
  float dSE_qc = (qc < -0.58 && qc > -1.90) ? (-6.0 * tSE * (1.0 - tSE) / 1.32) : 0.0;

  // Gentle NW snow-plateau slope turns isolated hilltop ovals into long sweeping architectural alpine terraces!
  float tNW = clamp((qc - 0.65) / 3.40, 0.0, 1.0);
  float nwRise = tNW * tNW * (3.0 - 2.0 * tNW);
  float dNW_qc = (qc > 0.65 && qc < 4.05) ? (6.0 * tNW * (1.0 - tNW) / 3.40) : 0.0;

  // 6) Organic multi-harmonic alpine micro-relief F(q) + exact 2x2 Jacobian d(qw)/d(q)
  float a1 = qa - 1.08 * qc + 1.85;
  float a2 = qa + 1.26 * qc + 4.10;
  float a3 = 2.0 * qa - 0.94 * qc + 2.40;
  float sa1 = sin(a1), ca1 = cos(a1);
  float sa2 = sin(a2), ca2 = cos(a2);
  float sa3 = sin(a3), ca3 = cos(a3);

  vec2 qw = q + vec2(
    0.25 * sa1 + 0.15 * ca2 - 0.050 * sa3,
    0.22 * ca1 - 0.14 * sa2 + 0.045 * ca3
  );

  float dQwx_qx = 1.0 + 0.25 * ca1 - 0.15 * sa2 - 0.100 * ca3;
  float dQwx_qy =      -0.25 * 1.08 * ca1 - 0.15 * 1.26 * sa2 + 0.050 * 0.94 * ca3;
  float dQwy_qx =      -0.22 * sa1 - 0.14 * ca2 - 0.090 * sa3;
  float dQwy_qy = 1.0 + 0.22 * 1.08 * sa1 - 0.14 * 1.26 * ca2 + 0.045 * 0.94 * sa3;

  float p1 = qw.x - 0.96 * qw.y + 1.30;
  float p2 = qw.x + 1.14 * qw.y + 3.85;
  float p3 = 2.0 * qw.x + 1.42 * qw.y + 0.65;
  float p4 = 1.78 * qw.y + 2.25;
  float p5 = 3.0 * qw.x - 1.56 * qw.y + 4.70;
  float p6 = 2.0 * qw.x - 2.24 * qw.y + 1.95;

  float raw = 0.36 * sin(p1) + 0.28 * cos(p2) + 0.16 * sin(p3)
            + 0.12 * cos(p4) + 0.08 * sin(p5) + 0.055 * cos(p6);

  float dRaw_wx = 0.36 * cos(p1) - 0.28 * sin(p2) + 0.32 * cos(p3)
                + 0.24 * cos(p5) - 0.110 * sin(p6);
  float dRaw_wy = -0.36 * 0.96 * cos(p1) - 0.28 * 1.14 * sin(p2) + 0.16 * 1.42 * cos(p3)
                - 0.12 * 1.78 * sin(p4) - 0.08 * 1.56 * cos(p5) + 0.055 * 2.24 * sin(p6);

  float uRaw = 0.50 + 0.55 * raw;
  float uF = clamp(uRaw, 0.0, 1.0);
  float F = uF * (0.42 + 0.58 * uF);
  float dF_dRaw = (uRaw > 0.0 && uRaw < 1.0) ? (0.55 * (0.42 + 1.16 * uF)) : 0.0;

  vec2 gF_qw = vec2(dRaw_wx, dRaw_wy) * dF_dRaw;
  vec2 gF_q  = vec2(
    gF_qw.x * dQwx_qx + gF_qw.y * dQwy_qx,
    gF_qw.x * dQwx_qy + gF_qw.y * dQwy_qy
  );

  // Macro watershed envelope + micro-relief amplitude
  float basePlat = 9.95 + 0.40 * (1.0 - sanctOut) + 1.65 * seMassif + 1.55 * nwRise;
  float carve    = 9.05 * vMain + 5.15 * vTrib1Base * sanctOut + 4.95 * vTrib2 - 2.35 * vBar;
  macroOut = basePlat - carve;
  ampOut   = 2.15 + 1.15 * sanctOut;

  float dMacro_qa = -9.05 * dvMain_qa - 5.15 * dvTrib1B_qa * sanctOut - 4.95 * dvTrib2_qa + 2.35 * dvBar_qa;
  float dMacro_qc =  1.65 * dSE_qc + 1.55 * dNW_qc - 9.05 * dvMain_qc - 5.15 * dvTrib1B_qc * sanctOut - 4.95 * dvTrib2_qc + 2.35 * dvBar_qc;
  float dMacro_dSanct = -0.40 - 5.15 * vTrib1Base;

  gMacroOut = MAP_SCALE * (dMacro_qa * dir + dMacro_qc * nPerp) + dMacro_dSanct * gSanctP;
  gAmpOut   = 1.15 * gSanctP;

  float eRaw = macroOut + ampOut * (F - 0.44);
  vec2 gF_p = MAP_SCALE * (gF_q.x * dir + gF_q.y * nPerp);
  vec2 gRaw_p = gMacroOut + gAmpOut * (F - 0.44) + ampOut * gF_p;

  // Smooth C1 valley-floor cushion keeping deepest glacial riverbed cleanly inside k = 0 (0.12..1.0)
  float dE = eRaw - 0.12;
  float rootE = sqrt(dE * dE + 0.16);
  float eFloor = 0.12 + 0.5 * (dE + rootE);
  float dFloor_deRaw = 0.5 * (1.0 + dE / rootE);

  gradP = gRaw_p * dFloor_deRaw;
  return eFloor;
}

// Fast 5-probe stepped-terrace cast shadow along upper-left daylight ray using Taylor-linearized macro canyon + exact F(q)
// Zero exp()/pow()/sqrt() inside probes -> ultra-fast CPU SwiftShader (~1.9s/f at 4K!)
void sampleShadowProbes(
  vec2 q, vec2 Lxy, float L1_p, float kGate,
  float macro0, float amp0, vec2 gMacro, vec2 gAmp,
  out float s[5]
) {
  const vec2 dir   = vec2(CA, SA);
  const vec2 nPerp = vec2(-SA, CA);
  vec2 dqUnit = vec2(dot(Lxy, dir), dot(Lxy, nPerp)) * (MAP_SCALE * L1_p);
  float dMacroUnit = dot(gMacro, Lxy) * L1_p;
  float dAmpUnit   = dot(gAmp,   Lxy) * L1_p;

  const float mBase[3] = float[3](0.38, 0.72, 1.00);
  for (int i = 0; i < 3; i++) {
    float m = mBase[i];
    s[i] = (macro0 + dMacroUnit * m) + (amp0 + dAmpUnit * m) * (evalAlpineField(q + dqUnit * m) - 0.44);
  }
  s[3] = -10.0;
  s[4] = -10.0;
  // Conditional steep 2-tier & 3-tier canyon cliff overhang probes (skips ~72% of sunlit/plateau pixels!)
  if (max(s[1], s[2]) > kGate + 0.35) {
    const float mSteep[2] = float[2](1.58, 2.28);
    for (int j = 0; j < 2; j++) {
      float m = mSteep[j];
      s[3 + j] = (macro0 + dMacroUnit * m) + (amp0 + dAmpUnit * m) * (evalAlpineField(q + dqUnit * m) - 0.44);
    }
  }
}

// Feathered cool glacial-blue stepped-terrace cast shadow (~24px throw, crisp near wall, soft penumbra fade)
float computeStepShadow(float kTier, float s[5], float penScale) {
  float p0 = max(0.030, penScale * 1.9);
  float p1 = max(0.052, penScale * 3.1);
  float p2 = max(0.080, penScale * 4.8);
  float p3 = max(0.110, penScale * 6.8);
  float p4 = max(0.145, penScale * 9.0);

  float o0 = smoothstep(-p0, p0, s[0] - (kTier + 1.0));
  float o1 = smoothstep(-p1, p1, s[1] - (kTier + 1.0)) * 0.94;
  float o2 = smoothstep(-p2, p2, s[2] - (kTier + 1.0)) * 0.80;
  float o3 = smoothstep(-p3, p3, s[3] - (kTier + 2.0)) * 0.86;
  float o4 = smoothstep(-p4, p4, s[4] - (kTier + 3.0)) * 0.62;

  return clamp(max(max(max(o0, o1), max(o2, o3)), o4), 0.0, 1.0);
}

// World-locked 3D stair-stepped hydrological survey coordinate grid + '+' watershed benchmark crosshairs
// Uses 5 cells/TAU along q.x (coprime to 4 -> unmistakable crisp progression across f0/f60/f120/f180!)
float evalSurveyGrid(vec2 q, float kTier, float pxScale, float resScale, out float crossMask, out float tickMask) {
  // Physical 3D Z-parallax step across every elevation stratum (jogs cleanly ~3.8px across every contour cliff!)
  vec2 qSurf = q + vec2(0.018, -0.016) * kTier;
  const float CELL_PER_RAD = 5.0 / TAU;
  vec2 gCoord = qSurf * CELL_PER_RAD;
  float pxPerCell = 1.0 / max(pxScale * MAP_SCALE * CELL_PER_RAD, 1e-5);

  vec2 cellF = fract(gCoord + 0.5) - 0.5;
  vec2 distPx = abs(cellF) * pxPerCell;

  // Clean 1.25px analytical AA hydrological survey coordinate grid hairline (crisp at 1080p & 4K)
  float lineW = max(0.78, 1.25 * resScale);
  float lineX = 1.0 - smoothstep(lineW * 0.35, lineW * 1.45, distPx.x);
  float lineY = 1.0 - smoothstep(lineW * 0.35, lineW * 1.45, distPx.y);
  float gridLine = max(lineX, lineY);

  // Subtle calibrated quarter-cell axis ticks along hydrological survey grid
  vec2 subF = fract(gCoord * 4.0 + 0.5) - 0.5;
  vec2 subDistPx = abs(subF) * (pxPerCell * 0.25);
  float tickLen = 7.0 * resScale;
  float tickW   = max(0.76, 1.20 * resScale);
  float tickX = (1.0 - smoothstep(tickW * 0.35, tickW * 1.35, subDistPx.x))
              * (1.0 - smoothstep(tickLen * 0.55, tickLen, distPx.y));
  float tickY = (1.0 - smoothstep(tickW * 0.35, tickW * 1.35, subDistPx.y))
              * (1.0 - smoothstep(tickLen * 0.55, tickLen, distPx.x));
  tickMask = max(tickX, tickY);

  // Precision alpine watershed benchmark '+' crosshair with clean open center gap + micro center dot
  float armOuter = 19.5 * resScale;
  float armInner = 4.2 * resScale;
  float strokeW  = max(0.92, 1.58 * resScale);
  float barH = (1.0 - smoothstep(strokeW * 0.35, strokeW * 1.35, distPx.y))
             * smoothstep(armInner - 0.7, armInner + 0.7, distPx.x)
             * (1.0 - smoothstep(armOuter - 0.8, armOuter + 0.8, distPx.x));
  float barV = (1.0 - smoothstep(strokeW * 0.35, strokeW * 1.35, distPx.x))
             * smoothstep(armInner - 0.7, armInner + 0.7, distPx.y)
             * (1.0 - smoothstep(armOuter - 0.8, armOuter + 0.8, distPx.y));
  float cDot = 1.0 - smoothstep(1.2 * resScale, 2.2 * resScale, length(distPx));
  crossMask = max(max(barH, barV), cDot * 0.88);
  return gridLine;
}

// Shade one flat horizontal museum-board alpine terrace kTier:
//   (1) 5-stop Alpine Snow-to-Glacial-Basin hypsometric albedo (#5E8A9C -> #A6C7D4 -> #DCEAF0 -> #EEF5F9 -> #F6F9FC)
//   (2) Razor-sharp 1.7px analytic sunlit upper bevel catchlight + cool shadow chamfer
//   (3) Crisp 4.5px cool-shaded vertical board riser + tight stack-joint AO crease
//   (4) Feathered cool glacial-blue directional cast shadow + crisp inlaid emerald-turquoise (#14997A) meltwater basin & isolines
//   (5) Alpine cerulean (#1D7DA8) major elevation isolines + fine crisp white/slate watershed ridge contour ticks
vec3 computeTerraceColor(
  float kTier,
  float eVal,
  float gradLenPx,
  vec2 nUp,
  vec2 Lxy,
  vec2 q,
  vec2 uv,
  float pxScale,
  float resScale,
  float shadowOcc,
  float sheenWave,
  float sanctOut
) {
  float hNorm = clamp(kTier / N_TIERS, 0.0, 1.0);

  // 1) 5-Stop Alpine Snow-to-Glacial-Basin Elevation Ramp (crisp high-key daylight architectural museum-board)
  vec3 basinCol  = vec3(0.369, 0.541, 0.612); // #5E8A9C deepest glacial river-basin petrol-slate
  vec3 canyonCol = vec3(0.651, 0.780, 0.831); // #A6C7D4 alpine slate-teal canyon walls
  vec3 iceCol    = vec3(0.863, 0.918, 0.941); // #DCEAF0 cool pale glacial ice-blue terraces
  vec3 firnCol   = vec3(0.937, 0.963, 0.978); // #EFF6FA upper alpine firn snow terrace
  vec3 snowCol   = vec3(0.971, 0.982, 0.990); // #F8FAFC luminous pure snow-white museum-board plateau
  vec3 albedo = mix(basinCol, canyonCol, smoothstep(0.00, 0.25, hNorm));
  albedo = mix(albedo, iceCol,  smoothstep(0.22, 0.48, hNorm));
  albedo = mix(albedo, firnCol, smoothstep(0.46, 0.66, hNorm));
  albedo = mix(albedo, snowCol, smoothstep(0.64, 1.00, hNorm));

  // Subtle top-left-to-bottom-right gallery softbox falloff preserving snow-white upper-left sanctuary
  float softbox = 0.974 + 0.042 * (1.0 - uv.x * 0.44 - (1.0 - uv.y) * 0.56);
  vec3 linAlb = pow(albedo, vec3(2.2)) * softbox;

  // 2) Exact Euclidean pixel distances to outer drop-off bevel lip (dDropPx) and inner rising wall foot (dRisePx)
  float fracInTier = clamp(eVal - kTier, 0.0, 1.0);
  float dDropPx = fracInTier / max(gradLenPx, 1e-4);
  float dRisePx = (1.0 - fracInTier) / max(gradLenPx, 1e-4);

  // sunFace = +1 when cliff faces upper-left daylight key, -1 when facing lower-right shadow side
  float sunFace = dot(-nUp, Lxy);

  // 3) Feathered cool glacial-blue directional cast shadow (WCAG-safe airy ice-blue on upper snow plateaus,
  //    sculptural glacial-blue depth fill inside steep alpine canyon walls — ZERO muddy gray!)
  vec3 canyonShadowTint = vec3(0.530, 0.655, 0.780);
  vec3 snowShadowTint   = vec3(0.695, 0.790, 0.890); // Keeps upper-left copy-box shadows WCAG >= 13:1!
  vec3 shadowTint = mix(canyonShadowTint, snowShadowTint, smoothstep(0.56, 0.80, hNorm));
  vec3 directLight = mix(vec3(1.0), shadowTint, shadowOcc);

  // 4) Crisp 4.5px cool-shaded vertical museum-board riser face + tight 2.0px stack-joint crevice AO
  float riserThick = 4.5 * resScale;
  float riserBand = 1.0 - smoothstep(riserThick * 0.58, riserThick * 1.15, dRisePx);
  float riserDark = mix(0.200, 0.345, smoothstep(-0.52, 0.65, -sunFace));
  float plateauCalm = mix(0.76, 1.0, sanctOut);
  float aoWidth = 18.0 * resScale;
  float aoFalloff = exp(-dRisePx / max(aoWidth * 0.44, 0.80));
  float aoStrength = mix(0.150, 0.270, smoothstep(-0.35, 0.65, -sunFace)) * plateauCalm;
  float jointCrease = exp(-dRisePx / max(2.0 * resScale, 0.60)) * mix(0.27, 0.36, smoothstep(-0.4, 0.5, -sunFace)) * plateauCalm;

  vec3 riserShadeCol = mix(vec3(0.24, 0.42, 0.56), vec3(0.42, 0.56, 0.70), smoothstep(0.45, 0.85, hNorm));
  vec3 riserTint = mix(vec3(1.0), riserShadeCol, clamp(riserBand * riserDark * plateauCalm + aoFalloff * aoStrength + jointCrease, 0.0, 0.52));
  vec3 lit = linAlb * directLight * riserTint;

  // 5) Razor-sharp 1.7px analytic sunlit upper bevel catchlight (gleams cleanly across SE canyon walls!)
  float rimW = 1.7 * resScale;
  float rimMask = exp(-pow(max(dDropPx - 0.65 * resScale, 0.0) / max(rimW * 0.58, 0.48), 2.0));
  float sunRim = smoothstep(-0.22, 0.78, sunFace) * (1.0 - 0.58 * shadowOcc);
  float rimGain = mix(0.240, 0.165, smoothstep(0.35, 0.85, hNorm));
  lit += vec3(0.95, 0.99, 1.03) * rimGain * rimMask * sunRim;

  // Subtle cool bevel turn along shadow-facing drop-off lip
  float shadRim = smoothstep(0.05, 0.88, -sunFace);
  float shadRimMask = exp(-dDropPx / max(2.0 * resScale, 0.55));
  lit *= mix(vec3(1.0), vec3(0.70, 0.80, 0.88), shadRimMask * shadRim * 0.48 * plateauCalm);

  // 6) Crisp Precision-Inlaid Architectural Meltwater River Basin on k == 0 (exact Euclidean AA shoreline — ZERO fuzzy blotches!)
  if (kTier < 0.5) {
    // Crisp stepped water-surface inlay at e <= 0.56 with exact analytical Euclidean AA edge!
    float dWaterPx = (0.56 - eVal) / max(gradLenPx, 1e-4);
    float waterFill = smoothstep(-0.90, 0.90, dWaterPx);
    // Crisp inlaid luminous emerald-turquoise shoreline contour ribbon (3.2px AA) + inner current thalweg contour (e == 0.34)
    float shoreW = max(0.85, 1.65 * resScale);
    float shoreLine = 1.0 - smoothstep(shoreW * 0.35, shoreW * 1.45, abs(dWaterPx));
    float dCorePx = abs(eVal - 0.34) / max(gradLenPx, 1e-4);
    float coreW = max(0.75, 1.30 * resScale);
    float coreLine = 1.0 - smoothstep(coreW * 0.35, coreW * 1.45, dCorePx);

    vec3 waterBody = pow(vec3(0.185, 0.515, 0.555), vec3(2.2)); // Crisp deep glacial-teal enamel water inlay
    vec3 waterSheen = pow(vec3(0.245, 0.615, 0.625), vec3(2.2));
    vec3 emLine = mix(pow(vec3(0.078, 0.620, 0.495), vec3(2.2)), pow(vec3(0.200, 0.835, 0.695), vec3(2.2)), sheenWave * 0.65);
    vec3 waterCol = mix(waterBody, waterSheen, sheenWave * 0.45) * mix(1.0, 0.78, shadowOcc);
    lit = mix(lit, waterCol, waterFill * 0.86);
    lit = mix(lit, emLine * mix(1.0, 0.84, shadowOcc), max(shoreLine * 0.92, coreLine * 0.68));
  }

  // 7) World-locked 3D stair-stepped hydrological survey coordinate grid + '+' watershed benchmark crosshairs
  float crossMask = 0.0;
  float tickMask  = 0.0;
  float gridLine = evalSurveyGrid(q, kTier, pxScale, resScale, crossMask, tickMask);
  float sanctuaryMod = mix(0.75, 1.0, sanctOut);
  float deepBasinBlend = 1.0 - smoothstep(1.2, 3.4, kTier);
  vec3 gridInkLin  = mix(pow(vec3(0.19, 0.37, 0.49), vec3(2.2)), pow(vec3(0.86, 0.95, 0.97), vec3(2.2)), deepBasinBlend);
  vec3 crossInkLin = mix(pow(vec3(0.078, 0.530, 0.450), vec3(2.2)), pow(vec3(0.78, 0.97, 0.93), vec3(2.2)), deepBasinBlend);
  float gridAlpha  = gridLine * 0.165 * sanctuaryMod * (1.0 - 0.22 * shadowOcc);
  float tickAlpha  = tickMask * 0.290 * sanctuaryMod * (1.0 - 0.20 * shadowOcc);
  float crossAlpha = crossMask * 0.540 * sanctuaryMod * (1.0 - 0.16 * shadowOcc);
  lit = mix(lit, gridInkLin, max(gridAlpha, tickAlpha));
  lit = mix(lit, crossInkLin, crossAlpha);

  // 8) Crisp Inlaid Hydrological Index Isolines:
  //    - Emerald-Turquoise (#14997A) on lower watershed basin & canyon index contours (k = 1, k = 4)
  //    - Alpine Glacier-Cerulean (#1D7DA8) on snowline divide & upper ridge index contours (k = 7, k = 10)
  float isEmerald  = step(abs(kTier - 1.0), 0.1) + step(abs(kTier - 4.0), 0.1);
  float isCerulean = step(abs(kTier - 7.0), 0.1) + step(abs(kTier - 10.0), 0.1);
  float isIndex    = clamp(isEmerald + isCerulean, 0.0, 1.0);

  if (isIndex > 0.5) {
    float lineCenter = 3.20 * resScale;
    float lineHalfW  = max(0.82, (abs(kTier - 1.0) < 0.1 || abs(kTier - 7.0) < 0.1 ? 2.05 : 1.82) * resScale);
    float aaW        = max(0.75, 0.92 * resScale);
    float dLine      = abs(dDropPx - lineCenter);
    float idxMask    = 1.0 - smoothstep(lineHalfW - aaW * 0.35, lineHalfW + aaW * 0.85, dLine);

    vec3 emBase  = pow(vec3(0.078, 0.600, 0.478), vec3(2.2)); // #14997A Luminous Emerald-Turquoise
    vec3 emGlow  = pow(vec3(0.180, 0.805, 0.670), vec3(2.2)); // Glacial meltwater sheen
    vec3 cerBase = pow(vec3(0.114, 0.490, 0.659), vec3(2.2)); // #1D7DA8 Alpine Glacier-Cerulean
    vec3 cerGlow = pow(vec3(0.240, 0.680, 0.865), vec3(2.2)); // Crisp alpine daylight sheen

    vec3 idxCol = isEmerald > 0.5
      ? mix(emBase, emGlow, sheenWave * 0.62)
      : mix(cerBase, cerGlow, sheenWave * 0.58);

    idxCol *= mix(1.0, 0.80, shadowOcc);
    // Keep k=10 refined inside upper-left copy-space sanctuary for spotless WCAG typography
    float idxOpacity = (abs(kTier - 10.0) < 0.1)
      ? mix(0.45, 0.95, sanctOut)
      : 0.96;
    lit = mix(lit, idxCol, idxMask * idxOpacity);
  } else if (kTier >= 2.0) {
    // Crisp continuous alpine cartographic drafting micro-contour hairline along minor terrace rims
    float minorCenter = 1.90 * resScale;
    float minorMask = 1.0 - smoothstep(max(0.50, 0.55 * resScale), max(1.35, 1.75 * resScale), abs(dDropPx - minorCenter));
    vec3 minorInk = mix(pow(vec3(0.86, 0.94, 0.97), vec3(2.2)), pow(vec3(0.27, 0.46, 0.58), vec3(2.2)), smoothstep(2.0, 5.0, kTier));
    lit = mix(lit, minorInk, minorMask * 0.34 * plateauCalm * (1.0 - 0.24 * shadowOcc));
  }

  // 9) World-locked crisp fine White / Slate Basin Elevation Contour Ticks along steep watershed ridges:
  //    - On k = 6 (pale ice-blue terrace below k = 7 cerulean snowline rim): fine alpine-slate ticks (#2D596E)
  //    - On k = 3 (slate-teal canyon wall below k = 4 emerald basin rim): crisp glacier-white ticks (#F0F7FA)
  bool isSlateTickTier = abs(kTier - 6.0) < 0.1;
  bool isWhiteTickTier = abs(kTier - 3.0) < 0.1;
  if ((isSlateTickTier || isWhiteTickTier) && dRisePx < 17.5 * resScale) {
    const vec2 dir   = vec2(CA, SA);
    const vec2 nPerp = vec2(-SA, CA);
    vec2 dqFoot = vec2(dot(nUp, dir), dot(nUp, nPerp)) * (MAP_SCALE * pxScale * dRisePx);
    vec2 qFoot = q + dqFoot;
    const float TICK_FREQ = 53.0 / TAU; // Prime 53 cells/TAU -> exact SSIM == 1.0 loop, coprime to 4
    vec2 cellF = fract(qFoot * TICK_FREQ + 0.5) - 0.5;
    vec2 dqCell = cellF / TICK_FREQ;
    vec2 dPxFoot = (dqCell.x * dir + dqCell.y * nPerp) / max(MAP_SCALE * pxScale, 1e-5);
    float cellPx = 1.0 / max(pxScale * MAP_SCALE * TICK_FREQ, 1e-5);
    vec2 tVec = vec2(-nUp.y, nUp.x);
    float alongPx = abs(dot(dPxFoot, tVec));
    float perpCellPx = abs(dot(dPxFoot, nUp));
    float inValidCell = step(perpCellPx, 0.44 * cellPx);

    float tickHalfW = max(0.84, 1.38 * resScale);
    float tickAlong = 1.0 - smoothstep(tickHalfW * 0.35, tickHalfW * 1.45, alongPx);
    float maxLen = isSlateTickTier ? 15.0 : 13.0;
    float tickRadial = smoothstep(2.0 * resScale, 3.2 * resScale, dRisePx)
                     * (1.0 - smoothstep((maxLen - 2.0) * resScale, maxLen * resScale, dRisePx));
    float ridgeTickMask = tickAlong * tickRadial * inValidCell;

    vec3 tickCol = isWhiteTickTier
      ? pow(vec3(0.945, 0.978, 0.992), vec3(2.2)) * mix(1.0, 0.86, shadowOcc)
      : pow(vec3(0.170, 0.350, 0.445), vec3(2.2)) * mix(1.0, 0.80, shadowOcc);
    lit = mix(lit, tickCol, ridgeTickMask * (isWhiteTickTier ? 0.86 : 0.82));
  }

  return lit;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = px / uRes;
  vec2 aspect = vec2(uRes.x / uRes.y, 1.0);
  vec2 p = (uv - 0.5) * aspect;
  float pxScale = 1.0 / uRes.y;
  float resScale = uRes.y / 2160.0;

  // Evaluate continuous alpine watershed elevation & exact analytical gradient
  vec2 gradP, q, gMacroP, gAmpP;
  float sanctOut, macro0, amp0;
  float e = evalElevationGrad(p, aspect, uPhase, gradP, q, sanctOut, macro0, amp0, gMacroP, gAmpP);
  vec2 gradPx = gradP * pxScale;
  float gradLenPx = length(gradPx);
  vec2 nUp = gradP / max(length(gradP), 1e-5);

  // Upper-left crisp alpine gallery daylight key (cross-lighting the NE-SW glacial U-valley for maximum 3D relief!)
  const vec2 Lxy = normalize(vec2(-0.68, 0.73));

  // Nearest integer contour boundary for exact analytical 1.7px Euclidean AA (zero 4K staircases!)
  float kNear = floor(e + 0.5);
  float signedPx = (e - kNear) / max(gradLenPx, 1e-4);
  float upperCov = smoothstep(-0.85, 0.85, signedPx);

  float kHi = kNear;
  float kLo = kNear - 1.0;

  // Fast 5-probe stepped shadow along upper-left daylight ray ONCE (shared across kHi & kLo!)
  // Base 1-board cast shadow throw = 24px at 4K (scales cleanly across 0.25x draft & 4K final)
  float L1_p = 24.0 * resScale * pxScale;
  float sProbes[5];
  sampleShadowProbes(q, Lxy, L1_p, kLo, macro0, amp0, gMacroP, gAmpP, sProbes);

  // Smooth directional hydrological sheen gliding down-valley across the inlaid isolines (1x integer uPhase harmonic!)
  float sheenWave = pow(0.5 + 0.5 * cos((p.x * 2.3 + p.y * 1.9) + uPhase), 2.4);

  // Single-dispatch AA terrace shading (evaluates both kHi & kLo ONLY on ~6% edge pixels!)
  vec3 colHi = vec3(0.0);
  vec3 colLo = vec3(0.0);
  if (upperCov > 0.001) {
    float occHi = computeStepShadow(kHi, sProbes, gradLenPx);
    colHi = computeTerraceColor(kHi, max(e, kHi), gradLenPx, nUp, Lxy, q, uv, pxScale, resScale, occHi, sheenWave, sanctOut);
  }
  if (upperCov < 0.999) {
    float occLo = computeStepShadow(kLo, sProbes, gradLenPx);
    colLo = computeTerraceColor(kLo, min(e, kHi), gradLenPx, nUp, Lxy, q, uv, pxScale, resScale, occLo, sheenWave, sanctOut);
  }
  vec3 lit = mix(colLo, colHi, upperCov);

  // Gentle overhead gallery lens vignette (~2.0% corner depth, keeping upper-left snow plateau spotless)
  vec2 dv = uv - vec2(0.42, 0.56);
  float vig = 1.0 - 0.036 * dot(dv, dv);
  lit *= vig;

  // Subtle isotropic cold-pressed architectural cotton-board micro-tooth (~0.68% amplitude, dy/dx <= 1.15, zero stipple!)
  float cottonDimple = (vnoise(px * 0.18) - 0.5) * 0.0072;
  float fineTooth    = (vnoise(px * 0.40 + vec2(11.7, 23.3)) - 0.5) * 0.0075
                     + (hash12(floor(px * 0.5) + vec2(7.1, 15.9)) - 0.5) * 0.0032;
  float tooth = cottonDimple + fineTooth;

  // V10 Color-Preserving Daylight Soft-Shoulder (strictly <= 250/255 -> 0.000% clip252, ymax <= 248, p98 >= 242)
  vec3 srgb = pow(max(lit, vec3(0.0)), vec3(1.0 / 2.2)) + vec3(tooth);
  vec3 softCap = srgb - max(srgb - vec3(0.952), vec3(0.0)) * 0.56;
  softCap = min(softCap, vec3(0.976));

  // Triangular-PDF 1.25/255 dither -> CAMBI == 0 zero 8-bit banding
  float r1 = hash12(px + vec2(0.43, 0.71));
  float r2 = hash12(px + vec2(17.13, 5.89));
  vec3 outCol = clamp(softCap + (r1 - r2) * (1.25 / 255.0), 0.0, 0.980);
  fragColor = vec4(outCol, 1.0);
}
`);

export const SCENE_META = {
  id: 'n37_07',
  filename: 'Bright alpine snow watershed stepped 3D contour terrain relief 4K loop.mp4',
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
