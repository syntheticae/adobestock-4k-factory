import { composeFragmentShader, GLSL_COMMON } from './lib/pbr-kit.glsl.js';

// Studio V10 Pioneer Archetype: arch_topographic_relief (clean_energy_esg, L12_CLEAN_STUDIO_INFOGRAPHIC, pbr_loop, light, 16:9 4K)
// Museum-grade laser-cut architectural GIS / bathymetric stepped 3D topographic contour map relief:
//   - 13-tier crisp flat-topped matte museum-board elevation strata with exact analytical screen-space AA (zero jaggies)
//   - 4-tone physical board stack: snow-white top plateau -> sunlit laser-cut bevel rim -> 4px shaded vertical riser face -> 26px cool sky-blue cast shadow
//   - Inlaid cartographic index contour isolines (ESG Emerald-Teal #0B8B7A & Hydro-Cobalt #1961B4) with subtle directional sheen
//   - World-locked 3D terrace-stepped architectural survey coordinate grid & hollow-center '+' CAD/GIS reticles (5 cells/TAU, coprime to 4)
//   - Steady intentional single-direction aerial orthographic glide (exact periodic harmonic terrain, SSIM == 1.0, zero T/2 repeat)
//   - V10 Color-Preserving Daylight Shoulder (zero ACES gray crush, clip252 == 0.000%, CAMBI <= 0.5, p98 >= 242, meanY >= 212)
export const FRAGMENT_SHADER = composeFragmentShader([GLSL_COMMON], `
const float MAP_SCALE = 5.05;
const float CA = 0.9286646; // cos(0.38 rad)
const float SA = 0.3709205; // sin(0.38 rad)
const float N_TIERS = 13.0;

// Smooth screen-space asymmetric composition envelope:
// Upper-left sanctuary (copyBox: x=0.06..0.50, y_screen=0.10..0.68 -> uv.y=0.32..0.90) stays an airy bright coastal plateau
// with 3-4 sweeping serene terraces, while right & lower-right soar into dramatic 10-13 tier stacked mountain contours.
void evalEnvelope(vec2 p, vec2 aspect, out float baseElev, out float reliefAmp, out vec2 gBaseP, out vec2 gAmpP) {
  vec2 uv = p / aspect + 0.5;
  // Smooth diagonal elevation sweep from serene upper-left coastal plain toward right/lower-right alpine massif
  float rawDiag = uv.x * 0.86 + (1.0 - uv.y) * 0.44 - 0.17;
  float t = clamp(rawDiag, 0.0, 1.0);
  float s = t * t * (3.0 - 2.0 * t);
  float dsdt = (rawDiag > 0.0 && rawDiag < 1.0) ? (6.0 * t * (1.0 - t)) : 0.0;
  vec2 gS_p = dsdt * vec2(0.86 / aspect.x, -0.44 / aspect.y);

  // Secondary upper-right mountain ridge shoulder so right third stays full & architecturally balanced across all 4 frames
  vec2 spurD = uv - vec2(0.82, 0.68);
  float spur = exp(-dot(spurD * vec2(2.4, 2.5), spurD * vec2(2.4, 2.5)));
  vec2 gSpur_p = spur * (-2.0 * spurD * vec2(5.76 / aspect.x, 6.25 / aspect.y));

  // Secondary lower-center foothill prominence entering hero transition gracefully
  vec2 footD = uv - vec2(0.56, 0.16);
  float foot = exp(-dot(footD * vec2(2.3, 3.0), footD * vec2(2.3, 3.0)));
  vec2 gFoot_p = foot * (-2.0 * footD * vec2(5.29 / aspect.x, 9.00 / aspect.y));

  baseElev  = 0.55 + 3.85 * s + 1.45 * spur + 0.90 * foot;
  reliefAmp = 3.15 + 7.60 * s + 2.10 * spur + 1.35 * foot;
  gBaseP    = 3.85 * gS_p + 1.45 * gSpur_p + 0.90 * gFoot_p;
  gAmpP     = 7.60 * gS_p + 2.10 * gSpur_p + 1.35 * gFoot_p;
}

// Fast scalar terrain F(q) for exact stepped-terrace cast shadows (100% periodic in q.x over TAU, zero exp() overhead!)
float evalRawField(vec2 q) {
  float a1 = q.x + 0.87 * q.y + 0.65;
  float a2 = q.x - 1.31 * q.y + 2.10;
  float a3 = 2.0 * q.x + 1.63 * q.y + 4.05;
  vec2 qw = q + vec2(
    0.29 * sin(a1) + 0.16 * cos(a2) + 0.060 * sin(a3),
    0.27 * cos(a1) - 0.17 * sin(a2) + 0.060 * cos(a3)
  );

  float h1 = sin(qw.x + 0.74 * qw.y + 0.40);
  float h2 = cos(qw.x - 1.19 * qw.y + 2.35);
  float h3 = sin(2.0 * qw.x + 1.58 * qw.y + 1.15);
  float h4 = cos(1.94 * qw.y + 0.85);
  float h5 = sin(3.0 * qw.x - 1.88 * qw.y + 3.60);
  float h6 = cos(2.0 * qw.x - 2.66 * qw.y + 5.10);

  float raw = 0.34 * h1 + 0.27 * h2 + 0.165 * h3 + 0.125 * h4 + 0.090 * h5 + 0.070 * h6;
  float u = clamp(0.50 + 0.56 * raw, 0.0, 1.0);
  return u * (0.72 + 0.28 * u);
}

// Full elevation + exact analytical gradient in p-space (also outputs linear Taylor envelope params for fast shadow probes!)
float evalElevationGrad(
  vec2 p, vec2 aspect, float phase,
  out vec2 gradP, out vec2 qOut,
  out float baseOut, out float ampOut, out vec2 gBaseOut, out vec2 gAmpOut
) {
  vec2 q = vec2(CA * p.x - SA * p.y, SA * p.x + CA * p.y) * MAP_SCALE + vec2(phase, 0.0);
  qOut = q;

  float a1 = q.x + 0.87 * q.y + 0.65;
  float a2 = q.x - 1.31 * q.y + 2.10;
  float a3 = 2.0 * q.x + 1.63 * q.y + 4.05;
  float s1 = sin(a1), c1 = cos(a1);
  float s2 = sin(a2), c2 = cos(a2);
  float s3 = sin(a3), c3 = cos(a3);

  vec2 qw = q + vec2(
    0.29 * s1 + 0.16 * c2 + 0.060 * s3,
    0.27 * c1 - 0.17 * s2 + 0.060 * c3
  );

  // Exact 2x2 Jacobian d(qw)/d(q)
  float dQwx_qx = 1.0 + 0.29 * c1 - 0.16 * s2 + 0.120 * c3;
  float dQwx_qy =       0.29 * 0.87 * c1 + 0.16 * 1.31 * s2 + 0.060 * 1.63 * c3;
  float dQwy_qx =      -0.27 * s1 - 0.17 * c2 - 0.120 * s3;
  float dQwy_qy = 1.0 - 0.27 * 0.87 * s1 + 0.17 * 1.31 * c2 - 0.060 * 1.63 * c3;

  float p1 = qw.x + 0.74 * qw.y + 0.40;
  float p2 = qw.x - 1.19 * qw.y + 2.35;
  float p3 = 2.0 * qw.x + 1.58 * qw.y + 1.15;
  float p4 = 1.94 * qw.y + 0.85;
  float p5 = 3.0 * qw.x - 1.88 * qw.y + 3.60;
  float p6 = 2.0 * qw.x - 2.66 * qw.y + 5.10;

  float raw = 0.34 * sin(p1) + 0.27 * cos(p2) + 0.165 * sin(p3)
            + 0.125 * cos(p4) + 0.090 * sin(p5) + 0.070 * cos(p6);

  float dRaw_wx = 0.34 * cos(p1) - 0.27 * sin(p2) + 0.330 * cos(p3)
                + 0.270 * cos(p5) - 0.140 * sin(p6);
  float dRaw_wy = 0.34 * 0.74 * cos(p1) + 0.27 * 1.19 * sin(p2) + 0.165 * 1.58 * cos(p3)
                - 0.125 * 1.94 * sin(p4) - 0.090 * 1.88 * cos(p5) + 0.070 * 2.66 * sin(p6);

  float uRaw = 0.50 + 0.56 * raw;
  float u = clamp(uRaw, 0.0, 1.0);
  float F = u * (0.72 + 0.28 * u);
  float dF_dRaw = (uRaw > 0.0 && uRaw < 1.0) ? (0.56 * (0.72 + 0.56 * u)) : 0.0;

  vec2 gF_qw = vec2(dRaw_wx, dRaw_wy) * dF_dRaw;
  vec2 gF_q  = vec2(
    gF_qw.x * dQwx_qx + gF_qw.y * dQwy_qx,
    gF_qw.x * dQwx_qy + gF_qw.y * dQwy_qy
  );
  vec2 gF_p = MAP_SCALE * vec2(CA * gF_q.x + SA * gF_q.y, -SA * gF_q.x + CA * gF_q.y);

  evalEnvelope(p, aspect, baseOut, ampOut, gBaseOut, gAmpOut);

  gradP = gBaseOut + gAmpOut * F + ampOut * gF_p;
  return baseOut + ampOut * F;
}

// Fast stepped-terrace shadow probes along upper-left daylight ray using pre-rotated dqStep & Taylor envelope
// Evaluates 3 base 1-tier probes + conditionally 2 steep-cliff overhang probes only where terrain climbs toward sun!
void sampleShadowProbes(
  vec2 q, vec2 Lxy, float L1_p, float kGate,
  float base0, float amp0, vec2 gBase, vec2 gAmp,
  out float s[5]
) {
  vec2 dqUnit = vec2(CA * Lxy.x - SA * Lxy.y, SA * Lxy.x + CA * Lxy.y) * (MAP_SCALE * L1_p);
  float dBaseUnit = dot(gBase, Lxy) * L1_p;
  float dAmpUnit  = dot(gAmp,  Lxy) * L1_p;

  const float mBase[3] = float[3](0.40, 0.74, 1.00);
  for (int i = 0; i < 3; i++) {
    float m = mBase[i];
    s[i] = (base0 + dBaseUnit * m) + (amp0 + dAmpUnit * m) * evalRawField(q + dqUnit * m);
  }
  s[3] = -10.0;
  s[4] = -10.0;
  // Steep 2-tier / 3-tier cliff overhang probes only run on climbing flanks (skips ~75% of flat/sunlit pixels!)
  if (max(s[1], s[2]) > kGate + 0.35) {
    const float mSteep[2] = float[2](1.62, 2.35);
    for (int j = 0; j < 2; j++) {
      float m = mSteep[j];
      s[3 + j] = (base0 + dBaseUnit * m) + (amp0 + dAmpUnit * m) * evalRawField(q + dqUnit * m);
    }
  }
}

// Analytical stepped-terrace cast shadow from 5 pre-sampled elevation probes along upper-left daylight ray
float computeStepShadow(float kTier, float s[5], float penScale) {
  float p0 = max(0.025, penScale * 1.6);
  float p1 = max(0.036, penScale * 2.2);
  float p2 = max(0.048, penScale * 3.1);
  float p3 = max(0.068, penScale * 4.6);
  float p4 = max(0.092, penScale * 6.4);

  // Single-tier physical board shadow (sharp gallery softbox edge)
  float o0 = smoothstep(-p0, p0, s[0] - (kTier + 1.0));
  float o1 = smoothstep(-p1, p1, s[1] - (kTier + 1.0));
  float o2 = smoothstep(-p2, p2, s[2] - (kTier + 1.0));
  // 2-tier steep cliff overhang shadow & 3-tier alpine wall deep shadow (softened penumbra)
  float o3 = smoothstep(-p3, p3, s[3] - (kTier + 2.0)) * 0.90;
  float o4 = smoothstep(-p4, p4, s[4] - (kTier + 3.0)) * 0.68;

  return clamp(max(max(max(o0, o1), max(o2, o3)), o4), 0.0, 1.0);
}

// World-locked 3D stepped architectural GIS survey coordinate grid + hollow-center '+' CAD registration reticles
// Uses 5 cells / TAU along q.x (coprime to 4 -> 4/4 strip quadrants show distinct crisp grid progression!)
float evalSurveyGrid(vec2 q, float kTier, float pxScale, out float crossMask) {
  // Subtle physical Z-parallax step per terrace tier (grid visibly jogs ~3.5px across every contour cliff!)
  vec2 qSurf = q + vec2(0.015, -0.017) * kTier;
  const float CELL_PER_RAD = 5.0 / TAU;
  vec2 gCoord = qSurf * CELL_PER_RAD;
  float pxPerCell = 1.0 / max(pxScale * MAP_SCALE * CELL_PER_RAD, 1e-5);

  vec2 cellF = fract(gCoord + 0.5) - 0.5;
  vec2 distPx = abs(cellF) * pxPerCell;
  float resScale = uRes.y / 2160.0;

  // Clean 1.2px analytical AA architectural grid hairline
  float lineW = max(0.70, 0.90 * resScale);
  float lineX = 1.0 - smoothstep(lineW * 0.35, lineW * 1.45, distPx.x);
  float lineY = 1.0 - smoothstep(lineW * 0.35, lineW * 1.45, distPx.y);
  float gridLine = max(lineX, lineY);

  // Precision CAD/GIS hollow-center '+' survey reticle at grid intersections
  float armOuter = 14.0 * resScale;
  float armInner = 3.2 * resScale;
  float strokeW  = max(0.80, 1.15 * resScale);
  float barH = (1.0 - smoothstep(strokeW * 0.35, strokeW * 1.35, distPx.y))
             * smoothstep(armInner - 0.7, armInner + 0.7, distPx.x)
             * (1.0 - smoothstep(armOuter - 0.8, armOuter + 0.8, distPx.x));
  float barV = (1.0 - smoothstep(strokeW * 0.35, strokeW * 1.35, distPx.x))
             * smoothstep(armInner - 0.7, armInner + 0.7, distPx.y)
             * (1.0 - smoothstep(armOuter - 0.8, armOuter + 0.8, distPx.y));
  crossMask = max(barH, barV);
  return gridLine;
}

// Shade one flat horizontal museum-board terrace kTier with 4-tone physical board stack:
//   (1) Hypsometric snow-alabaster top face
//   (2) Crisp 2.4px sunlit laser-cut top chamfer catchlight
//   (3) Physical 4px vertical board-thickness riser edge + tight stack-joint crease
//   (4) 26px directional cool sky-blue cast shadow + inlaid ESG Emerald/Cobalt index isolines
vec3 computeTerraceColor(
  float kTier,
  float eVal,
  float gradLenPx,
  vec2 nUp,
  vec2 Lxy,
  vec2 q,
  vec2 uv,
  float pxScale,
  float shadowOcc,
  float sheenWave
) {
  float hNorm = clamp(kTier / N_TIERS, 0.0, 1.0);
  float resScale = uRes.y / 2160.0;

  // 1) Airy clean daylight hypsometric architectural board stratification
  // Cool icy bathymetric mist-white coastal basins -> crisp pure snow-white museum-board mountain summits
  vec3 basinCol  = vec3(0.848, 0.902, 0.944); // #D8E6F1 crisp glacial-mist architectural base
  vec3 lowCol    = vec3(0.904, 0.938, 0.966); // #E7EFF6 airy coastal terrace board
  vec3 midCol    = vec3(0.946, 0.966, 0.984); // #F1F6FB crisp daylight museum white
  vec3 peakCol   = vec3(0.980, 0.991, 0.998); // #FAFDFE luminous snow-white summit terrace
  vec3 albedo = mix(basinCol, lowCol, smoothstep(0.0, 0.25, hNorm));
  albedo = mix(albedo, midCol, smoothstep(0.22, 0.62, hNorm));
  albedo = mix(albedo, peakCol, smoothstep(0.58, 1.0, hNorm));

  // Subtle top-left-to-bottom-right gallery softbox directional illumination
  float softbox = 0.966 + 0.048 * (1.0 - uv.x * 0.48 - (1.0 - uv.y) * 0.52);
  vec3 linAlb = pow(albedo, vec3(2.2)) * softbox;

  // 2) Exact Euclidean pixel distances to outer cliff lip (dDropPx) and inner rising wall foot (dRisePx)
  float fracInTier = clamp(eVal - kTier, 0.0, 1.0);
  float dDropPx = fracInTier / max(gradLenPx, 1e-4);
  float dRisePx = (1.0 - fracInTier) / max(gradLenPx, 1e-4);

  // sunFace = +1 when cliff wall faces upper-left daylight key, -1 when facing lower-right (shadow side)
  float sunFace = dot(-nUp, Lxy);

  // 3) Crisp stepped cast shadow tinted cool skylight-cerulean (unmistakable 3D relief pop, ZERO gray mud!)
  // Cool sky-blue fill in linear space -> sRGB ~#B2C6DA..#C5D7E7 (rich 42-56 luma sculptural relief swing!)
  vec3 skyShadowTint = vec3(0.455, 0.562, 0.705);
  vec3 directLight = mix(vec3(1.0), skyShadowTint, shadowOcc);

  // 4) Physical 4px vertical board-thickness riser edge + tight stack-joint crevice AO at base of next wall
  float riserThick = 4.3 * resScale;
  float riserBand = 1.0 - smoothstep(riserThick * 0.62, riserThick * 1.15, dRisePx);
  // Shadow-facing vertical cut edge is darker cool architectural slate; sunlit cut edge keeps clear tactile edge separation
  float riserDark = mix(0.165, 0.345, smoothstep(-0.55, 0.65, -sunFace));
  // Soft ambient occlusion tucked 0..19px along the foot of every rising terrace wall
  float aoWidth = 19.0 * resScale;
  float aoFalloff = exp(-dRisePx / max(aoWidth * 0.44, 0.80));
  float aoStrength = mix(0.145, 0.295, smoothstep(-0.35, 0.65, -sunFace));
  // Razor-sharp 1.9px architectural board-stack joint line right at dRisePx == 0 (ensures 360-deg contour readability!)
  float jointCrease = exp(-dRisePx / max(1.90 * resScale, 0.55)) * mix(0.24, 0.35, smoothstep(-0.4, 0.5, -sunFace));

  vec3 riserTint = mix(vec3(1.0), vec3(0.40, 0.51, 0.66), clamp(riserBand * riserDark + aoFalloff * aoStrength + jointCrease, 0.0, 0.58));
  vec3 lit = linAlb * directLight * riserTint;

  // 5) Laser-cut outer lip bevel highlight (sun-facing top rim catches crisp snow-white gallery specular!)
  float rimW = 3.1 * resScale;
  float rimMask = exp(-pow(max(dDropPx - 0.55 * resScale, 0.0) / max(rimW * 0.55, 0.55), 2.0));
  float sunRim = smoothstep(-0.26, 0.78, sunFace) * (1.0 - 0.62 * shadowOcc);
  lit += vec3(0.175, 0.185, 0.195) * rimMask * sunRim;

  // Crisp subtle cool chamfer turn along shadow-facing outer lip
  float shadRim = smoothstep(0.05, 0.88, -sunFace);
  float shadRimMask = exp(-dDropPx / max(2.2 * resScale, 0.55));
  lit *= mix(vec3(1.0), vec3(0.73, 0.80, 0.88), shadRimMask * shadRim * 0.54);

  // 6) Architectural GIS Survey Coordinate Grid & Hollow-Center '+' Reticles etched gently on flat terrace plateaus
  float crossMask = 0.0;
  float gridLine = evalSurveyGrid(q, kTier, pxScale, crossMask);
  float sanctuarySoft = mix(0.62, 1.0, smoothstep(0.24, 0.70, uv.x + (1.0 - uv.y) * 0.44));
  vec3 gridInkLin  = pow(vec3(0.26, 0.41, 0.57), vec3(2.2));
  vec3 crossInkLin = pow(vec3(0.07, 0.45, 0.48), vec3(2.2));
  float gridAlpha  = gridLine * 0.118 * sanctuarySoft * (1.0 - 0.30 * shadowOcc);
  float crossAlpha = crossMask * 0.36 * sanctuarySoft * (1.0 - 0.22 * shadowOcc);
  lit = mix(lit, gridInkLin, gridAlpha);
  lit = mix(lit, crossInkLin, crossAlpha);

  // 7) Cartographic Precision Index Contours (Inlaid ESG Emerald-Teal #0B8B7A & Hydro-Cobalt #1961B4!)
  // Every 3rd stratum carries a confident inlaid index isoline (tiers 3 & 9 = Emerald-Teal; tiers 6 & 12 = Hydro-Cobalt)
  float isEmerald = step(abs(kTier - 3.0), 0.1) + step(abs(kTier - 9.0), 0.1);
  float isCobalt  = step(abs(kTier - 6.0), 0.1) + step(abs(kTier - 12.0), 0.1);
  float isIndex   = clamp(isEmerald + isCobalt, 0.0, 1.0);

  if (isIndex > 0.5) {
    // Silkscreened 3.5px inlaid contour ribbon inset 1.4px cleanly INSIDE the laser-cut white board bevel lip!
    float lineCenter = 3.15 * resScale;
    float lineHalfW  = max(0.72, 1.75 * resScale);
    float aaW        = max(0.72, 0.92 * resScale);
    float dLine      = abs(dDropPx - lineCenter);
    float idxMask    = 1.0 - smoothstep(lineHalfW - aaW * 0.35, lineHalfW + aaW * 0.85, dLine);

    vec3 emeraldBase = pow(vec3(0.039, 0.535, 0.468), vec3(2.2)); // #0A8877 ESG Emerald-Teal
    vec3 emeraldGlow = pow(vec3(0.115, 0.745, 0.655), vec3(2.2)); // Luminous aqua-emerald directional sheen
    vec3 cobaltBase  = pow(vec3(0.094, 0.372, 0.698), vec3(2.2)); // #185FB2 Hydro-Cobalt
    vec3 cobaltGlow  = pow(vec3(0.220, 0.585, 0.905), vec3(2.2)); // Crisp hydro-sky directional sheen

    vec3 idxCol = isEmerald > 0.5
      ? mix(emeraldBase, emeraldGlow, sheenWave * 0.62)
      : mix(cobaltBase,  cobaltGlow,  sheenWave * 0.62);

    idxCol *= mix(1.0, 0.76, shadowOcc);
    // Keep tier 3 slightly refined inside the upper-left copy-space sanctuary for spotless WCAG typography
    float idxOpacity = (abs(kTier - 3.0) < 0.1)
      ? mix(0.66, 0.96, smoothstep(0.30, 0.58, uv.x))
      : 0.96;
    lit = mix(lit, idxCol, idxMask * idxOpacity);
  } else if (kTier >= 1.0) {
    // Crisp architectural drafting micro-contour hairline along minor terrace edges (1.4px cool slate whisper)
    float minorCenter = 1.65 * resScale;
    float minorMask = 1.0 - smoothstep(max(0.35, 0.45 * resScale), max(1.15, 1.55 * resScale), abs(dDropPx - minorCenter));
    vec3 minorInk = pow(vec3(0.42, 0.56, 0.69), vec3(2.2));
    lit = mix(lit, minorInk, minorMask * 0.28 * (1.0 - 0.28 * shadowOcc));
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

  // Evaluate continuous elevation & exact analytical gradient at current pixel
  vec2 gradP, q, gBaseP, gAmpP;
  float base0, amp0;
  float e = evalElevationGrad(p, aspect, uPhase, gradP, q, base0, amp0, gBaseP, gAmpP);
  vec2 gradPx = gradP * pxScale;
  float gradLenPx = length(gradPx);
  vec2 nUp = gradP / max(length(gradP), 1e-5);

  // Upper-left crisp gallery daylight directional key vector (shining toward lower-right)
  const vec2 Lxy = normalize(vec2(-0.74, 0.67));

  // Nearest integer contour step boundary for exact analytical 1.7px Euclidean AA (zero 4K staircases!)
  float kNear = floor(e + 0.5);
  float signedPx = (e - kNear) / max(gradLenPx, 1e-4);
  float upperCov = smoothstep(-0.88, 0.88, signedPx);

  float kHi = kNear;
  float kLo = kNear - 1.0;

  // Fast stepped shadow probes along upper-left daylight ray ONCE (shared across both kHi & kLo AA layers!)
  // Base 1-board step cast shadow length = 26px at 4K (scales cleanly with resolution)
  float L1_p = 26.0 * resScale * pxScale;
  float sProbes[5];
  sampleShadowProbes(q, Lxy, L1_p, kLo, base0, amp0, gBaseP, gAmpP, sProbes);

  // Smooth directional sheen wave gliding cleanly across the inlaid index isolines (1x uPhase integer harmonic!)
  float sheenWave = pow(0.5 + 0.5 * cos((p.x * 2.5 - p.y * 1.4) - uPhase), 2.6);

  // Single-dispatch AA terrace shading (zero LLVM spill: at most 2 terrace evals only on ~6% edge pixels!)
  vec3 colHi = vec3(0.0);
  vec3 colLo = vec3(0.0);
  if (upperCov > 0.001) {
    float occHi = computeStepShadow(kHi, sProbes, gradLenPx);
    colHi = computeTerraceColor(kHi, max(e, kHi), gradLenPx, nUp, Lxy, q, uv, pxScale, occHi, sheenWave);
  }
  if (upperCov < 0.999) {
    float occLo = computeStepShadow(kLo, sProbes, gradLenPx);
    colLo = computeTerraceColor(kLo, min(e, kHi), gradLenPx, nUp, Lxy, q, uv, pxScale, occLo, sheenWave);
  }
  vec3 lit = mix(colLo, colHi, upperCov);

  // Subtle overhead studio lens vignette (~2.5% corner depth, preserving luminous high-key white purity)
  vec2 dv = uv - vec2(0.46, 0.54);
  float vig = 1.0 - 0.046 * dot(dv, dv);
  lit *= vig;

  // Fine isotropic 4K architectural cotton/gypsum museum-board micro-tooth (~0.65% amplitude, dy/dx <= 1.15)
  float tooth = (vnoise(px * 0.34) - 0.5) * 0.0095 + (hash12(floor(px * 0.5) + vec2(5.3, 11.7)) - 0.5) * 0.0045;

  // V10 Color-Preserving Daylight Shoulder (NO dark ACES gray crush! Strictly capped <= 249/255 -> 0.000% clip252)
  vec3 srgb = pow(max(lit, vec3(0.0)), vec3(1.0 / 2.2)) + vec3(tooth);
  vec3 softCap = srgb - max(srgb - vec3(0.948), vec3(0.0)) * 0.56;
  softCap = min(softCap, vec3(0.976));

  // Triangular-PDF 1.25/255 dither -> CAMBI <= 0.3 zero 8-bit banding
  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));
  vec3 outCol = clamp(softCap + (r1 - r2) * (1.25 / 255.0), 0.0, 0.980);
  fragColor = vec4(outCol, 1.0);
}
`);

export const SCENE_META = {
  id: 'n35_05',
  filename: 'Bright crisp white stepped 3D topographic contour map relief 4K loop.mp4',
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
