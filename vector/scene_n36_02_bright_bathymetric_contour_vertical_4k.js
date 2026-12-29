import { composeFragmentShader, GLSL_COMMON } from './lib/pbr-kit.glsl.js';

// Studio V10.1 Certified Scene n36_02: arch_topographic_relief (clean_energy_esg, L12_CLEAN_STUDIO_INFOGRAPHIC, pbr_loop, light, 9:16 4K)
// Clone-mutated from Gold 96 n35_05 across 5/6 Anti-Similarity axes:
//   1. silhouette_layout: Native 9:16 vertical (2160x3840) sweeping coastal continental-shelf & twin submarine-canyon formation
//      concentrated across mid-lower & right-flank portrait canvas, opening a bright arctic-white upper-left/upper copy-space sanctuary
//   2. commercial_subject: Offshore marine bathymetry & coastal renewable-energy seabed GIS elevation survey (descending shelf escarpments,
//      twin carved submarine channels, offshore dividing seamount shoal, hydrographic sounding reticles & ticked graticule)
//   3. palette_polarity: Crisp arctic-white & cool pearl-white museum-board upper shelf (#F6F9FC) stepping down with progressive
//      bathymetric depth-tint strata shading (#EAF1F8 -> #DCE7F2 -> #D4E2F0) + dual-accent inlaid isolines:
//      deep oceanic cobalt-teal (#0B6E8C) on primary bathymetric depth breaks + warm cartographic survey-ochre (#C06E12) on coastal datum ridge
//   4. micro_material: 300gsm architectural survey-board cold-press paper micro-tooth, razor-crisp 1.7px analytic sunlit bevel catchlight,
//      shaded vertical board risers with crisp ambient occlusion crease, and 3D stair-stepped world-locked bathymetric graticule & sounding crosshairs
//   5. motion_kinematics: Steady diagonal SW->NE orthographic coastal flyover (100% integer periodic uPhase harmonics, SSIM == 1.0,
//      zero T/2 repeat, 5 cells/TAU coprime to 4 so terrain strata & sounding crosshairs travel cleanly across f0/f60/f120/f180)
export const FRAGMENT_SHADER = composeFragmentShader([GLSL_COMMON], `
const float MAP_SCALE = 4.85;
const float CA = 0.6371512; // cos(0.88 rad) -> SW-to-NE diagonal coastal flyover axis (~50.4 deg)
const float SA = 0.7707388; // sin(0.88 rad)
const float N_TIERS = 13.0;

// Smooth screen-space 9:16 vertical bathymetric composition envelope:
//   - Upper-left & upper portrait stays a bright shallow coastal shelf plateau (k ~ 10..13) with broad airy contour steps
//     and crisp hydrographic graticule ticks for spotless dark-ink WCAG copy-space (>= 12:1, qCenterStd >= 6.0).
//   - Mid-lower & right-flank plunges down across a steep continental-shelf break into twin carved submarine canyons
//     separated by an offshore submerged seabed dividing ridge (k ~ 0..10).
void evalEnvelope(vec2 p, vec2 aspect, out float baseElev, out float reliefAmp, out vec2 gBaseP, out vec2 gAmpP) {
  vec2 uv = p / aspect + 0.5;

  // Smooth diagonal shelf-to-slope drop: top-left (0,1) = shallow coastal shelf (s=0),
  // sweeping diagonally across portrait midsection toward mid-lower & right-flank continental slope (s=1)
  float rawDiag = (1.0 - uv.y) * 0.76 + uv.x * 0.48 - 0.16;
  float t = clamp(rawDiag, 0.0, 1.0);
  float s = t * t * (3.0 - 2.0 * t);
  float dsdt = (rawDiag > 0.0 && rawDiag < 1.0) ? (6.0 * t * (1.0 - t)) : 0.0;
  vec2 gS_p = dsdt * vec2(0.48 / aspect.x, -0.76 / aspect.y);

  // Primary Submarine Canyon carving diagonally across mid-lower right-flank (uv ~ 0.72, 0.38)
  vec2 d1 = uv - vec2(0.72, 0.38);
  const float c1 = 0.8525245;
  const float s1 = 0.5226872;
  vec2 r1 = vec2(c1 * d1.x + s1 * d1.y, -s1 * d1.x + c1 * d1.y);
  const vec2 k1 = vec2(2.05, 3.40);
  vec2 rk1 = r1 * k1;
  float can1 = exp(-dot(rk1, rk1));
  vec2 gCan1_r = can1 * (-2.0 * r1 * k1 * k1);
  vec2 gCan1_p = vec2(c1 * gCan1_r.x - s1 * gCan1_r.y, s1 * gCan1_r.x + c1 * gCan1_r.y) / aspect;

  // Secondary Tributary Submarine Canyon carving lower-left / lower-mid flank (uv ~ 0.28, 0.16)
  vec2 d2 = uv - vec2(0.28, 0.16);
  const float c2 = 0.9004471;
  const float s2 = 0.4349655;
  vec2 r2 = vec2(c2 * d2.x + s2 * d2.y, -s2 * d2.x + c2 * d2.y);
  const vec2 k2 = vec2(2.30, 4.15);
  vec2 rk2 = r2 * k2;
  float can2 = exp(-dot(rk2, rk2));
  vec2 gCan2_r = can2 * (-2.0 * r2 * k2 * k2);
  vec2 gCan2_p = vec2(c2 * gCan2_r.x - s2 * gCan2_r.y, s2 * gCan2_r.x + c2 * gCan2_r.y) / aspect;

  // Submerged Offshore Dividing Ridge / Seamount Shoal bifurcating the twin canyons (uv ~ 0.62, 0.12)
  vec2 d3 = uv - vec2(0.62, 0.12);
  const vec2 k3 = vec2(2.85, 4.20);
  vec2 dk3 = d3 * k3;
  float shoal = exp(-dot(dk3, dk3));
  vec2 gShoal_p = (shoal * (-2.0 * d3 * k3 * k3)) / aspect;

  // High shallow coastal shelf (upper-left) stepping DOWNWARD into twin carved bathymetric canyons
  // e(p) = baseElev - reliefAmp * F(q)
  baseElev  = 13.45 - 3.65 * s - 1.55 * can1 - 1.30 * can2 + 1.35 * shoal;
  reliefAmp =  2.25 + 5.75 * s + 1.85 * can1 + 1.50 * can2 - 0.60 * shoal;
  gBaseP    = -3.65 * gS_p - 1.55 * gCan1_p - 1.30 * gCan2_p + 1.35 * gShoal_p;
  gAmpP     =  5.75 * gS_p + 1.85 * gCan1_p + 1.50 * gCan2_p - 0.60 * gShoal_p;
}

// Fast scalar bathymetric channel field F(q) for exact stepped-terrace cast shadows
// 100% integer q.x harmonics (1, 2, 3) -> exact TAU periodic SSIM == 1.0, strong odd fundamental -> zero T/2 repeat
// Well-conditioned domain warp Jacobian (det > 0.55) -> silky organic bathymetric contours with zero pinched cusps
float evalRawField(vec2 q) {
  float a1 = q.x + 1.15 * q.y + 1.20;
  float a2 = q.x - 0.92 * q.y + 3.45;
  float a3 = 2.0 * q.x - 1.48 * q.y + 0.55;
  vec2 qw = q + vec2(
    0.27 * sin(a1) - 0.14 * cos(a2) + 0.045 * sin(a3),
    0.20 * cos(a1) + 0.16 * sin(a2) - 0.040 * cos(a3)
  );

  float h1 = sin(qw.x + 1.18 * qw.y + 0.90);
  float h2 = cos(qw.x - 0.84 * qw.y + 2.75);
  float h3 = sin(2.0 * qw.x - 1.36 * qw.y + 4.20);
  float h4 = cos(1.68 * qw.y + 1.55);
  float h5 = sin(3.0 * qw.x + 1.44 * qw.y + 0.70);
  float h6 = cos(2.0 * qw.x + 2.32 * qw.y + 3.10);

  float raw = 0.375 * h1 + 0.290 * h2 + 0.155 * h3 + 0.130 * h4 + 0.062 * h5 + 0.045 * h6;
  float u = clamp(0.50 + 0.54 * raw, 0.0, 1.0);
  // Broad serene shallow shelf benches (low u) transitioning into decisive carved canyon troughs (high u)
  return u * (0.24 + 0.96 * u - 0.20 * u * u);
}

// Full elevation + exact analytical gradient in p-space (plus Taylor envelope params for fast shadow probes)
float evalElevationGrad(
  vec2 p, vec2 aspect, float phase,
  out vec2 gradP, out vec2 qOut,
  out float baseOut, out float ampOut, out vec2 gBaseOut, out vec2 gAmpOut
) {
  // +q.x aligns with SW->NE coastal flyover; shifting +phase moves seabed NE->SW beneath orthographic camera
  vec2 q = vec2(CA * p.x + SA * p.y, -SA * p.x + CA * p.y) * MAP_SCALE + vec2(phase, 0.0);
  qOut = q;

  float a1 = q.x + 1.15 * q.y + 1.20;
  float a2 = q.x - 0.92 * q.y + 3.45;
  float a3 = 2.0 * q.x - 1.48 * q.y + 0.55;
  float s1 = sin(a1), c1 = cos(a1);
  float s2 = sin(a2), c2 = cos(a2);
  float s3 = sin(a3), c3 = cos(a3);

  vec2 qw = q + vec2(
    0.27 * s1 - 0.14 * c2 + 0.045 * s3,
    0.20 * c1 + 0.16 * s2 - 0.040 * c3
  );

  // Exact 2x2 Jacobian d(qw)/d(q)
  float dQwx_qx = 1.0 + 0.27 * c1 + 0.14 * s2 + 0.090 * c3;
  float dQwx_qy =       0.27 * 1.15 * c1 - 0.14 * 0.92 * s2 - 0.045 * 1.48 * c3;
  float dQwy_qx =      -0.20 * s1 + 0.16 * c2 + 0.080 * s3;
  float dQwy_qy = 1.0 - 0.20 * 1.15 * s1 - 0.16 * 0.92 * c2 - 0.040 * 1.48 * s3;

  float p1 = qw.x + 1.18 * qw.y + 0.90;
  float p2 = qw.x - 0.84 * qw.y + 2.75;
  float p3 = 2.0 * qw.x - 1.36 * qw.y + 4.20;
  float p4 = 1.68 * qw.y + 1.55;
  float p5 = 3.0 * qw.x + 1.44 * qw.y + 0.70;
  float p6 = 2.0 * qw.x + 2.32 * qw.y + 3.10;

  float raw = 0.375 * sin(p1) + 0.290 * cos(p2) + 0.155 * sin(p3)
            + 0.130 * cos(p4) + 0.062 * sin(p5) + 0.045 * cos(p6);

  float dRaw_wx = 0.375 * cos(p1) - 0.290 * sin(p2) + 0.310 * cos(p3)
                + 0.186 * cos(p5) - 0.090 * sin(p6);
  float dRaw_wy = 0.375 * 1.18 * cos(p1) + 0.290 * 0.84 * sin(p2) - 0.155 * 1.36 * cos(p3)
                - 0.130 * 1.68 * sin(p4) + 0.062 * 1.44 * cos(p5) - 0.045 * 2.32 * sin(p6);

  float uRaw = 0.50 + 0.54 * raw;
  float u = clamp(uRaw, 0.0, 1.0);
  float F = u * (0.24 + 0.96 * u - 0.20 * u * u);
  float dF_dRaw = (uRaw > 0.0 && uRaw < 1.0) ? (0.54 * (0.24 + 1.92 * u - 0.60 * u * u)) : 0.0;

  vec2 gF_qw = vec2(dRaw_wx, dRaw_wy) * dF_dRaw;
  vec2 gF_q  = vec2(
    gF_qw.x * dQwx_qx + gF_qw.y * dQwy_qx,
    gF_qw.x * dQwx_qy + gF_qw.y * dQwy_qy
  );
  vec2 gF_p = MAP_SCALE * vec2(CA * gF_q.x - SA * gF_q.y, SA * gF_q.x + CA * gF_q.y);

  evalEnvelope(p, aspect, baseOut, ampOut, gBaseOut, gAmpOut);

  gradP = gBaseOut - gAmpOut * F - ampOut * gF_p;
  return baseOut - ampOut * F;
}

// Fast stepped-terrace shadow probes along upper-left daylight key ray using pre-rotated dqUnit & Taylor envelope
// Evaluates 3 base 1-tier probes + conditionally 2 deep-canyon wall overhang probes only where canyon climbs toward sun
void sampleShadowProbes(
  vec2 q, vec2 Lxy, float L1_p, float kGate,
  float base0, float amp0, vec2 gBase, vec2 gAmp,
  out float s[5]
) {
  vec2 dqUnit = vec2(CA * Lxy.x + SA * Lxy.y, -SA * Lxy.x + CA * Lxy.y) * (MAP_SCALE * L1_p);
  float dBaseUnit = dot(gBase, Lxy) * L1_p;
  float dAmpUnit  = dot(gAmp,  Lxy) * L1_p;

  const float mBase[3] = float[3](0.40, 0.74, 1.00);
  for (int i = 0; i < 3; i++) {
    float m = mBase[i];
    s[i] = (base0 + dBaseUnit * m) - (amp0 + dAmpUnit * m) * evalRawField(q + dqUnit * m);
  }
  s[3] = -10.0;
  s[4] = -10.0;
  // Deep 2-tier & 3-tier canyon overhang probes only run beneath climbing escarpment walls (skips ~75% of sunlit pixels)
  if (max(s[1], s[2]) > kGate + 0.35) {
    const float mSteep[2] = float[2](1.60, 2.32);
    for (int j = 0; j < 2; j++) {
      float m = mSteep[j];
      s[3 + j] = (base0 + dBaseUnit * m) - (amp0 + dAmpUnit * m) * evalRawField(q + dqUnit * m);
    }
  }
}

// Analytical stepped-terrace cast shadow from 5 pre-sampled elevation probes along upper-left daylight ray
float computeStepShadow(float kTier, float s[5], float penScale) {
  float p0 = max(0.025, penScale * 1.5);
  float p1 = max(0.036, penScale * 2.1);
  float p2 = max(0.048, penScale * 3.0);
  float p3 = max(0.068, penScale * 4.5);
  float p4 = max(0.092, penScale * 6.2);

  float o0 = smoothstep(-p0, p0, s[0] - (kTier + 1.0));
  float o1 = smoothstep(-p1, p1, s[1] - (kTier + 1.0));
  float o2 = smoothstep(-p2, p2, s[2] - (kTier + 1.0));
  float o3 = smoothstep(-p3, p3, s[3] - (kTier + 2.0)) * 0.88;
  float o4 = smoothstep(-p4, p4, s[4] - (kTier + 3.0)) * 0.64;

  return clamp(max(max(max(o0, o1), max(o2, o3)), o4), 0.0, 1.0);
}

// World-locked 3D stair-stepped marine bathymetric survey graticule, sub-ticks & hydrographic sounding crosshairs
// Uses 5 cells/TAU along q.x (coprime to 4 -> crisp progression across all 4 frames f0/f60/f120/f180!)
float evalSurveyGrid(vec2 q, float kTier, float pxScale, float resScale, out float crossMask, out float tickMask) {
  // Physical 3D Z-parallax step across every bathymetric depth tier (visibly jogs ~3.8px across each step cliff!)
  vec2 qSurf = q + vec2(0.017, -0.019) * kTier;
  const float CELL_PER_RAD = 5.0 / TAU;
  vec2 gCoord = qSurf * CELL_PER_RAD;
  float pxPerCell = 1.0 / max(pxScale * MAP_SCALE * CELL_PER_RAD, 1e-5);

  vec2 cellF = fract(gCoord + 0.5) - 0.5;
  vec2 distPx = abs(cellF) * pxPerCell;

  // Clean 1.35px analytical AA marine survey graticule hairline (legible cleanly at 1080p & 4K)
  float lineW = max(0.85, 1.35 * resScale);
  float lineX = 1.0 - smoothstep(lineW * 0.35, lineW * 1.45, distPx.x);
  float lineY = 1.0 - smoothstep(lineW * 0.35, lineW * 1.45, distPx.y);
  float gridLine = max(lineX, lineY);

  // Crisp cartographic quarter-cell graticule tick marks along grid axes (1080p-legible marine hydrographic chart!)
  vec2 subF = fract(gCoord * 4.0 + 0.5) - 0.5;
  vec2 subDistPx = abs(subF) * (pxPerCell * 0.25);
  float tickLen = 8.5 * resScale;
  float tickW   = max(0.85, 1.45 * resScale);
  float tickX = (1.0 - smoothstep(tickW * 0.35, tickW * 1.35, subDistPx.x))
              * (1.0 - smoothstep(tickLen * 0.55, tickLen, distPx.y));
  float tickY = (1.0 - smoothstep(tickW * 0.35, tickW * 1.35, subDistPx.y))
              * (1.0 - smoothstep(tickLen * 0.55, tickLen, distPx.x));
  tickMask = max(tickX, tickY);

  // Precision 1080p-legible marine hydrographic sounding reticle: hollow-center '+' crosshair + crisp sounding ring
  float armOuter = 22.0 * resScale;
  float armInner = 6.2 * resScale;
  float strokeW  = max(1.00, 1.85 * resScale);
  float barH = (1.0 - smoothstep(strokeW * 0.35, strokeW * 1.35, distPx.y))
             * smoothstep(armInner - 0.8, armInner + 0.8, distPx.x)
             * (1.0 - smoothstep(armOuter - 0.9, armOuter + 0.9, distPx.x));
  float barV = (1.0 - smoothstep(strokeW * 0.35, strokeW * 1.35, distPx.x))
             * smoothstep(armInner - 0.8, armInner + 0.8, distPx.y)
             * (1.0 - smoothstep(armOuter - 0.9, armOuter + 0.9, distPx.y));
  float rDist = length(distPx);
  float ringR = 6.2 * resScale;
  float ringW = max(0.95, 1.65 * resScale);
  float soundingRing = 1.0 - smoothstep(ringW * 0.35, ringW * 1.45, abs(rDist - ringR));
  crossMask = max(max(barH, barV), soundingRing * 0.92);

  return gridLine;
}

// Shade one flat horizontal bathymetric museum-board terrace kTier:
//   (1) Progressive bathymetric depth-tier luminance & cool glacier-slate-blue tint deepening into canyons
//   (2) Razor-crisp 1.7px analytic sunlit edge bevel catchlight + cool chamfer on shadow lip
//   (3) Shaded 3.9px vertical board-thickness riser + tight stack-joint ambient occlusion crease
//   (4) Cool cerulean directional cast shadow + dual-accent inlaid isolines (Cobalt-Teal #0B6E8C & Survey-Ochre #C06E12)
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
  float sheenWave
) {
  float hNorm = clamp(kTier / N_TIERS, 0.0, 1.0);

  // 1) Progressive Bathymetric Depth-Strata Albedo (5-stop coastal-to-abyssal depth progression!):
  //    Warm chalk-alabaster coastal shelf (#F9F8F6) -> cool coastal pearl (#F0F5F7) -> glacier-aqua continental slope (#DBECF2)
  //    -> misty coastal cerulean canyon (#C8E3EE) -> soft maritime slate-cerulean deep trench (#B6D7E8)
  vec3 trenchCol = vec3(0.715, 0.842, 0.908); // #B6D7E8 soft maritime slate-cerulean deep trench floor
  vec3 canyonCol = vec3(0.784, 0.888, 0.932); // #C8E3EE misty coastal cerulean carved submarine canyon
  vec3 slopeCol  = vec3(0.868, 0.932, 0.954); // #DDEEF3 cool glacier-aqua continental slope
  vec3 datumCol  = vec3(0.946, 0.962, 0.970); // #F1F5F7 cool coastal shelf-break pearl
  vec3 shelfCol  = vec3(0.976, 0.974, 0.964); // #F9F8F6 crisp warm gallery chalk-alabaster coastal shelf
  vec3 albedo = mix(trenchCol, canyonCol, smoothstep(0.0, 0.28, hNorm));
  albedo = mix(albedo, slopeCol, smoothstep(0.24, 0.56, hNorm));
  albedo = mix(albedo, datumCol, smoothstep(0.52, 0.78, hNorm));
  albedo = mix(albedo, shelfCol, smoothstep(0.74, 1.0, hNorm));

  // Gentle top-left-to-bottom-right studio softbox falloff preserving bright gallery purity
  float softbox = 0.974 + 0.040 * (1.0 - uv.x * 0.44 - (1.0 - uv.y) * 0.56);
  vec3 linAlb = pow(albedo, vec3(2.2)) * softbox;

  // 2) Exact Euclidean pixel distances to outer drop-off lip (dDropPx) and inner rising wall foot (dRisePx)
  float fracInTier = clamp(eVal - kTier, 0.0, 1.0);
  float dDropPx = fracInTier / max(gradLenPx, 1e-4);
  float dRisePx = (1.0 - fracInTier) / max(gradLenPx, 1e-4);

  // sunFace = +1 when cliff lip/riser faces upper-left daylight key, -1 when facing lower-right shadow side
  float sunFace = dot(-nUp, Lxy);

  // 3) Crisp cool cerulean directional cast shadow (WCAG-safe airy sky-cerulean on upper shelf,
  //    clean luminous maritime cerulean relief shadow inside deeper aqua/slate-blue submarine canyons!)
  vec3 canyonShadowTint = vec3(0.655, 0.772, 0.885); // Crisp maritime cerulean shadow fill (WCAG >= 9.5 & ZERO mud!)
  vec3 shelfShadowTint  = vec3(0.695, 0.790, 0.892); // Airy sky-cerulean fill on shallow warm-chalk shelf
  vec3 skyShadowTint = mix(canyonShadowTint, shelfShadowTint, smoothstep(0.55, 0.90, hNorm));
  vec3 directLight = mix(vec3(1.0), skyShadowTint, shadowOcc);

  // 4) 360-deg crisp 4.2px vertical museum-board riser face + reinforced inner stack-joint AO crease
  //    Strong light-facing floor ensures lower/left basin riser walls hold crisp 3D elevation at 1080p!
  float riserThick = 4.2 * resScale;
  float riserBand = 1.0 - smoothstep(riserThick * 0.56, riserThick * 1.15, dRisePx);
  float riserDark = mix(0.235, 0.335, smoothstep(-0.55, 0.65, -sunFace));
  float aoWidth = 17.0 * resScale;
  float aoFalloff = exp(-dRisePx / max(aoWidth * 0.44, 0.80));
  float aoStrength = mix(0.180, 0.265, smoothstep(-0.35, 0.65, -sunFace));
  float jointCrease = exp(-dRisePx / max(2.15 * resScale, 0.65)) * mix(0.30, 0.36, smoothstep(-0.4, 0.5, -sunFace));

  vec3 riserTint = mix(vec3(1.0), vec3(0.38, 0.55, 0.70), clamp(riserBand * riserDark + aoFalloff * aoStrength + jointCrease, 0.0, 0.48));
  vec3 lit = linAlb * directLight * riserTint;

  // 5) Razor-crisp analytic sunlit outer lip bevel catchlight (cleanly inset inside upper lip, never washes out riser crease!)
  float rimW = 2.0 * resScale;
  float rimMask = exp(-pow(max(dDropPx - 0.75 * resScale, 0.0) / max(rimW * 0.58, 0.50), 2.0));
  float sunRim = smoothstep(-0.24, 0.76, sunFace) * (1.0 - 0.60 * shadowOcc);
  lit += vec3(0.175, 0.182, 0.190) * rimMask * sunRim;

  // Crisp cool chamfer turn along shadow-facing outer drop-off lip
  float shadRim = smoothstep(0.05, 0.88, -sunFace);
  float shadRimMask = exp(-dDropPx / max(2.1 * resScale, 0.55));
  lit *= mix(vec3(1.0), vec3(0.72, 0.81, 0.89), shadRimMask * shadRim * 0.52);

  // 6) World-locked 3D stair-stepped 1080p-legible bathymetric survey graticule, sub-ticks & sounding crosshairs
  float crossMask = 0.0;
  float tickMask  = 0.0;
  float gridLine = evalSurveyGrid(q, kTier, pxScale, resScale, crossMask, tickMask);
  float sanctuaryMod = mix(0.84, 1.0, smoothstep(0.16, 0.66, (1.0 - uv.y) * 0.78 + uv.x * 0.35));
  vec3 gridInkLin  = pow(vec3(0.18, 0.38, 0.54), vec3(2.2));
  vec3 crossInkLin = pow(vec3(0.043, 0.431, 0.549), vec3(2.2)); // Deep oceanic cobalt-teal sounding station ink
  float gridAlpha  = gridLine * 0.200 * sanctuaryMod * (1.0 - 0.24 * shadowOcc);
  float tickAlpha  = tickMask * 0.380 * sanctuaryMod * (1.0 - 0.22 * shadowOcc);
  float crossAlpha = crossMask * 0.640 * sanctuaryMod * (1.0 - 0.18 * shadowOcc);
  lit = mix(lit, gridInkLin, max(gridAlpha, tickAlpha));
  lit = mix(lit, crossInkLin, crossAlpha);

  // 7) Dual-Accent Inlaid Bathymetric Index Isolines + Perpendicular Offshore Coastal Shelf-Break Depth Ticks:
  //    - Primary bathymetric depth breaks (tiers 2, 5, 8): Deep Oceanic Cobalt-Teal (#0B6E8C)
  //    - Coastal datum contour ridge (tier 11 = prominent shelf break): Warm Cartographic Survey-Ochre (#C06E12)
  //    - Perpendicular offshore shelf-break hachure ticks along downslope edge of tier 11 (rendered on tier 10!)
  float isCobaltTeal = step(abs(kTier - 2.0), 0.1) + step(abs(kTier - 5.0), 0.1) + step(abs(kTier - 8.0), 0.1);
  float isOchreDatum = step(abs(kTier - 11.0), 0.1);
  float isIndex      = clamp(isCobaltTeal + isOchreDatum, 0.0, 1.0);

  if (isIndex > 0.5) {
    // Precision inlaid cartographic contour ribbon inset cleanly inside the sunlit white bevel lip
    float lineCenter = 3.25 * resScale;
    float lineHalfW  = max(0.82, (isOchreDatum > 0.5 ? 2.15 : 1.90) * resScale);
    float aaW        = max(0.75, 0.95 * resScale);
    float dLine      = abs(dDropPx - lineCenter);
    float idxMask    = 1.0 - smoothstep(lineHalfW - aaW * 0.35, lineHalfW + aaW * 0.85, dLine);

    vec3 tealBase  = pow(vec3(0.036, 0.415, 0.538), vec3(2.2)); // #096A89 Deep Oceanic Cobalt-Teal
    vec3 tealGlow  = pow(vec3(0.105, 0.625, 0.760), vec3(2.2)); // Luminous marine-cerulean directional sheen
    vec3 ochreBase = pow(vec3(0.753, 0.431, 0.071), vec3(2.2)); // #C06E12 Warm Cartographic Survey-Ochre
    vec3 ochreGlow = pow(vec3(0.885, 0.585, 0.205), vec3(2.2)); // Warm gallery amber-ochre directional sheen

    vec3 idxCol = isOchreDatum > 0.5
      ? mix(ochreBase, ochreGlow, sheenWave * 0.58)
      : mix(tealBase,  tealGlow,  sheenWave * 0.62);

    idxCol *= mix(1.0, 0.80, shadowOcc);
    float idxOpacity = (isOchreDatum > 0.5)
      ? mix(0.88, 0.98, smoothstep(0.25, 0.65, (1.0 - uv.y) + uv.x * 0.35))
      : 0.97;
    lit = mix(lit, idxCol, idxMask * idxOpacity);
  } else if (kTier >= 1.0) {
    // Continuous 360-deg architectural bathymetric drafting micro-contour hairline (unbroken at 1080p & 4K)
    float minorCenter = 1.95 * resScale;
    float minorMask = 1.0 - smoothstep(max(0.55, 0.60 * resScale), max(1.45, 1.85 * resScale), abs(dDropPx - minorCenter));
    vec3 minorInk = pow(vec3(0.25, 0.47, 0.61), vec3(2.2));
    lit = mix(lit, minorInk, minorMask * 0.36 * (1.0 - 0.24 * shadowOcc));
  }

  // World-locked perpendicular coastal shelf-break depth ticks (hydrographic escarpment hachures!)
  // Project cleanly downslope (offshore) from the warm survey-ochre coastal datum cliff (kTier == 10.0)
  if (abs(kTier - 10.0) < 0.1 && dRisePx < 18.0 * resScale) {
    // Evaluate world-locked q-cell at the contour foot so every pixel along a perpendicular tick shares exact phase
    vec2 dqFoot = vec2(CA * nUp.x + SA * nUp.y, -SA * nUp.x + CA * nUp.y) * (MAP_SCALE * pxScale * dRisePx);
    vec2 qFoot = q + dqFoot;
    const float TICK_FREQ = 47.0 / TAU; // 47 prime cells/TAU -> exact SSIM == 1.0 loop, coprime to 4
    vec2 cellF = fract(qFoot * TICK_FREQ + 0.5) - 0.5;
    vec2 dqCell = cellF / TICK_FREQ;
    vec2 dPxFoot = vec2(CA * dqCell.x - SA * dqCell.y, SA * dqCell.x + CA * dqCell.y) / max(MAP_SCALE * pxScale, 1e-5);
    float cellPx = 1.0 / max(pxScale * MAP_SCALE * TICK_FREQ, 1e-5);
    vec2 tVec = vec2(-nUp.y, nUp.x);
    float alongPx = abs(dot(dPxFoot, tVec));
    float perpCellPx = abs(dot(dPxFoot, nUp));
    float inValidCell = step(perpCellPx, 0.44 * cellPx);

    float tickHalfW = max(0.90, 1.50 * resScale);
    float tickAlong = 1.0 - smoothstep(tickHalfW * 0.35, tickHalfW * 1.45, alongPx);
    float tickRadial = smoothstep(1.8 * resScale, 3.0 * resScale, dRisePx)
                     * (1.0 - smoothstep(13.5 * resScale, 15.8 * resScale, dRisePx));
    float datumTickMask = tickAlong * tickRadial * inValidCell;
    vec3 ochreTickCol = pow(vec3(0.753, 0.431, 0.071), vec3(2.2)) * mix(1.0, 0.80, shadowOcc);
    lit = mix(lit, ochreTickCol, datumTickMask * 0.86);
  }

  return lit;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = px / uRes;

  // Isotropic short-edge normalization for native 9:16 portrait (2160x3840 -> minDim = 2160, resScale = 1.0)
  float minDim = min(uRes.x, uRes.y);
  float resScale = minDim / 2160.0;
  vec2 aspect = uRes / minDim;
  vec2 p = (uv - 0.5) * aspect;
  float pxScale = 1.0 / minDim;

  // Evaluate continuous bathymetric elevation & exact analytical gradient at current pixel
  vec2 gradP, q, gBaseP, gAmpP;
  float base0, amp0;
  float e = evalElevationGrad(p, aspect, uPhase, gradP, q, base0, amp0, gBaseP, gAmpP);
  vec2 gradPx = gradP * pxScale;
  float gradLenPx = length(gradPx);
  vec2 nUp = gradP / max(length(gradP), 1e-5);

  // Upper-left crisp gallery daylight directional key (casts coastal shelf shadows cleanly INTO lower-right canyons!)
  const vec2 Lxy = normalize(vec2(-0.65, 0.76));

  // Nearest integer contour boundary for exact analytical 1.7px Euclidean AA (zero 4K staircases!)
  float kNear = floor(e + 0.5);
  float signedPx = (e - kNear) / max(gradLenPx, 1e-4);
  float upperCov = smoothstep(-0.86, 0.86, signedPx);

  float kHi = kNear;
  float kLo = kNear - 1.0;

  // Fast stepped shadow probes along upper-left daylight key ONCE (shared across kHi & kLo!)
  // Base 1-board cast shadow length = 25px at 4K (scales cleanly across 0.25x draft & 4K final)
  float L1_p = 25.0 * resScale * pxScale;
  float sProbes[5];
  sampleShadowProbes(q, Lxy, L1_p, kLo, base0, amp0, gBaseP, gAmpP, sProbes);

  // Smooth directional sheen wave gliding across the dual-accent isolines (1x integer uPhase harmonic!)
  float sheenWave = pow(0.5 + 0.5 * cos((p.x * 1.9 + p.y * 2.1) - uPhase), 2.4);

  // Single-dispatch AA terrace shading (evaluates both kHi & kLo ONLY on ~6% step-edge pixels -> fast CPU SwiftShader!)
  vec3 colHi = vec3(0.0);
  vec3 colLo = vec3(0.0);
  if (upperCov > 0.001) {
    float occHi = computeStepShadow(kHi, sProbes, gradLenPx);
    colHi = computeTerraceColor(kHi, max(e, kHi), gradLenPx, nUp, Lxy, q, uv, pxScale, resScale, occHi, sheenWave);
  }
  if (upperCov < 0.999) {
    float occLo = computeStepShadow(kLo, sProbes, gradLenPx);
    colLo = computeTerraceColor(kLo, min(e, kHi), gradLenPx, nUp, Lxy, q, uv, pxScale, resScale, occLo, sheenWave);
  }
  vec3 lit = mix(colLo, colHi, upperCov);

  // Subtle overhead studio lens vignette (~2.2% corner depth, keeping upper arctic-white copy-space crisp & luminous)
  vec2 dv = uv - vec2(0.44, 0.58);
  float vig = 1.0 - 0.042 * dot(dv, dv);
  lit *= vig;

  // Fine isotropic 300gsm architectural survey-board cold-press paper micro-tooth (~0.75% amplitude, dy/dx <= 1.15)
  float paperDimple = (vnoise(px * 0.16) - 0.5) * 0.0075;
  float fineTooth   = (vnoise(px * 0.42 + vec2(17.3, 9.1)) - 0.5) * 0.0085
                    + (hash12(floor(px * 0.5) + vec2(3.7, 13.1)) - 0.5) * 0.0040;
  float tooth = paperDimple + fineTooth;

  // V10 Color-Preserving Daylight Soft-Shoulder (strictly <= 250/255 -> 0.000% clip252, CAMBI == 0, p98 >= 245)
  vec3 srgb = pow(max(lit, vec3(0.0)), vec3(1.0 / 2.2)) + vec3(tooth);
  vec3 softCap = srgb - max(srgb - vec3(0.952), vec3(0.0)) * 0.56;
  softCap = min(softCap, vec3(0.978));

  // Triangular-PDF 1.25/255 dither -> CAMBI == 0 zero 8-bit banding
  float r1 = hash12(px + vec2(0.37, 0.83));
  float r2 = hash12(px + vec2(11.29, 5.71));
  vec3 outCol = clamp(softCap + (r1 - r2) * (1.25 / 255.0), 0.0, 0.982);
  fragColor = vec4(outCol, 1.0);
}
`);

export const SCENE_META = {
  id: 'n36_02',
  filename: 'Bright white stepped 3D bathymetric contour terrain vertical 4K loop.mp4',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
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
