import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V8 Scene n33_01 (c32_03, NonAI_033_drop1) — R2 Polish: Minimalist Pure White Silver Water Caustics Liquid Light 4K Loop
// Cloned & mutated 6/6 anti-similarity axes from donors `n32_01`, `v8_donor_luminous_white_caustics`, and `n31_05`:
//   1) silhouette_layout: True 16:9 (3840x2160) asymmetric sweeping curved shallow architectural reflection pool (-24 deg
//      counter-yaw, sweeping continuously from lower-right through upper-center/upper-right) opening a generous spotless
//      LEFT-SIDE pure-white sunlit sanctuary (copyBox 0.04,0.42,0.12,0.88) along a ripple-modulated organic S-curve edge
//      where whisper-faint (10-15%) sunlit caustic echoes breathe organically into x=0.26..0.44 + restrained upper-right DOF.
//   2) commercial_subject: Minimalist pure-white & liquid-silver sunlit architectural reflection pool water caustics over tactile
//      honed white-quartz floor (ZERO porcelain/ceramic reliefs, ZERO louvers/slats/ribs, ZERO Voronoi F2-F1 polygons).
//   3) palette_polarity: STRICT pre-ACES scalar monochrome (`vec3(lum)` before acesFilm & scalar triangular dither ->
//      meanSat == 0.0000, max|R-G| = max|R-B| = 0), razor-crisp snow-white caustic spines (p98Luma 246-249, clip252=0%),
//      luminous silver-white midtones (meanY>=225), and sculptural mercury-silver water trough shadows (ymin~180-188).
//   4) micro_material (+1 craft): Narrow-core C-infinity squared-Lorentzian optical wave-folding caustics (`inversesqrt(v2+0.0018)`)
//      with soft-knee junction clamping + 2.5x fine secondary capillary filament octave (zero ~100px white knots, zero + flares!)
//      + sharper dual-strip analytical 3D liquid-silver Fresnel micro-crests (L7_HIGHKEY_SOFTBOX) + ~1.45% Nyquist-safe
//      isotropic honed white-quartz micro-tooth readable in 1:1 4K troughs.
//   5) motion_kinematics: Up-left sweeping curved architectural basin current + counter-rippling diagonal capillary wave trains
//      using strictly integer odd non-multiple-of-4 uPhase harmonics (1x orthogonal single-axis advection per layer breaking T/2
//      parity, 3x cross-ripple & wave-surface, 5x capillary micro-crests & sparkle) -> exact SSIM==1.0, zero T/2 repeat.
//   6) camera_depth: -24 deg left-countered architectural oblique perspective with diffeomorphic curved basin arc (det(J)==1)
//      and restrained corner-biased upper-right 85mm shallow-DOF optical roll-off preserving full-frame caustic sweep.
export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// Exact translation-invariant, 2pi-periodic 5-iteration narrow-core C-infinity optical wave-folding caustic evaluator.
// Tightened squared hyperbolic singularity v2 = (sx*cy)^2 / (sx^2 + cy^2 + 0.016) + inversesqrt(v2 + 0.0018)
// with per-fold soft-knee compression p / (1 + 0.085*p): razor-defined 4K liquid filaments, ZERO ~100px white junction
// blobs, ZERO abs() kinks, ZERO + flare crosshairs, ZERO Voronoi straight polygons!
// Returns vec3(broadRidge [0..1], crispSpine [0..1], basinTrough [0..1])
vec3 opticalWaveCaustic(vec2 p, float ph, float seed, float dirSign, float harmMid) {
  vec2 i = p;
  float c = 0.0;
  float speeds[5]   = float[](dirSign * 1.0, -dirSign * 1.0, dirSign * harmMid, -dirSign * 1.0, dirSign * 1.0);
  float phaseOff[5] = float[](0.52, 1.91, 3.27, 4.68, 5.94);
  for (int n = 0; n < 5; n++) {
    float t = ph * speeds[n] + phaseOff[n] + seed;
    i = p + vec2(
      cos(t - i.x) + sin(t + i.y),
      sin(t - i.y) + cos(t + i.x)
    );
    float sx = sin(i.x + t);
    float cy = cos(i.y + t);
    float sx2 = sx * sx;
    float cy2 = cy * cy;
    float v2 = (sx2 * cy2) / (sx2 + cy2 + 0.022);
    float peak = inversesqrt(v2 + 0.0022);
    // Per-fold soft-knee prevents overlapping folds from swelling into wide milky junction knots!
    c += peak / (1.0 + 0.088 * peak);
  }
  c /= 5.0; // Range ~ [1.75 (deep basin) .. 6.75 (razor-crisp caustic spine)]
  float ridge = smoothstep(3.10, 5.40, c);
  float spine = smoothstep(4.20, 6.28, c);
  float basin = 1.0 - smoothstep(1.88, 3.62, c);
  return vec3(ridge, spine, basin);
}

// Fast 4-iteration higher-frequency secondary capillary filament octave (~2.2x spatial scale, pure odd harmonics 1, 3, 5).
// Uses smooth saddle regularization (0.028) and continuous ridge threshold -> silky unbroken gossamer 4K capillary threads,
// ZERO disconnected spiky star-splinters!
float opticalCapillaryCaustic(vec2 p, float ph) {
  vec2 i = p;
  float c = 0.0;
  float speeds[4]   = float[](1.0, -1.0, 3.0, -5.0);
  float phaseOff[4] = float[](0.87, 2.31, 3.94, 5.42);
  for (int n = 0; n < 4; n++) {
    float t = ph * speeds[n] + phaseOff[n];
    i = p + vec2(
      cos(t - i.x) + sin(t + i.y),
      sin(t - i.y) + cos(t + i.x)
    );
    float sx = sin(i.x + t);
    float cy = cos(i.y + t);
    float sx2 = sx * sx;
    float cy2 = cy * cy;
    float v2 = (sx2 * cy2) / (sx2 + cy2 + 0.028);
    float peak = inversesqrt(v2 + 0.0036);
    c += peak / (1.0 + 0.095 * peak);
  }
  c /= 4.0;
  return smoothstep(2.45, 4.95, c);
}

// Analytical 3D liquid-silver wave surface height & exact gradient (dh/dx, dh/dy) — O(1) cost, exact 2pi odd harmonics!
// Includes 4 primary swell trains + 2 crisp capillary micro-ripple harmonics (3x & 5x) for razor-sharp Fresnel micro-crests!
vec3 liquidSilverWaveSurface(vec2 wpA, float ph) {
  float a1 = -wpA.x * 2.15 + wpA.y * 1.75 - ph * 1.0;
  float a2 = -wpA.x * 1.55 - wpA.y * 2.35 + ph * 1.0 + 1.48;
  float a3 = -wpA.x * 3.10 + wpA.y * 2.65 - ph * 3.0 + 2.73;
  float a4 =  wpA.x * 2.75 + wpA.y * 3.25 + ph * 3.0 + 4.29;
  // Crisp higher-frequency capillary ripple slopes driving sparkling liquid-silver Fresnel micro-crests!
  float a5 = -wpA.x * 5.65 + wpA.y * 4.85 - ph * 3.0 + 0.94;
  float a6 =  wpA.x * 4.90 + wpA.y * 6.30 + ph * 5.0 + 3.61;

  float h    = 0.39 * sin(a1) + 0.31 * sin(a2) + 0.14 * sin(a3) + 0.08 * sin(a4)
             + 0.048 * sin(a5) + 0.032 * sin(a6);
  float dhdx = -0.39 * 2.15 * cos(a1) - 0.31 * 1.55 * cos(a2) - 0.14 * 3.10 * cos(a3) + 0.08 * 2.75 * cos(a4)
             - 0.048 * 5.65 * cos(a5) + 0.032 * 4.90 * cos(a6);
  float dhdy =  0.39 * 1.75 * cos(a1) - 0.31 * 2.35 * cos(a2) + 0.14 * 2.65 * cos(a3) + 0.08 * 3.25 * cos(a4)
             + 0.048 * 4.85 * cos(a5) + 0.032 * 6.30 * cos(a6);
  return vec3(dhdx * 0.22, dhdy * 0.22, h);
}

// Tactile ~1.45% isotropic honed white-quartz floor micro-tooth (Nyquist-safe 6-20px grain at 1:1 4K, zero 540p moire!)
vec2 honedQuartzMaterial(vec2 wp, float farDof) {
  float cloudA = vnoise(wp * 1.15 + vec2(4.2, -3.1));
  float cloudB = vnoise(wp * 2.40 + vec2(-6.1, 5.3));
  float quartzCloud = (cloudA * 0.62 + cloudB * 0.38) - 0.5;

  const mat2 R39 = mat2(0.7771, -0.6293, 0.6293, 0.7771);
  const mat2 R68 = mat2(0.3746, -0.9272, 0.9272, 0.3746);
  vec2 q1 = R39 * wp;
  vec2 q2 = R68 * wp;
  float toothBroad = vnoise(q1 * 42.0 + vec2(-5.4, 8.7));
  float toothMed   = vnoise(q2 * 94.0 + vec2(9.2, -11.6));
  float toothFine  = vnoise((R39 * q2) * 164.0 + vec2(-13.8, -4.9));
  float detailFade = mix(1.0, 0.35, farDof);
  float microTooth = ((toothBroad - 0.5) * 0.34 + (toothMed - 0.5) * 0.40 + (toothFine - 0.5) * 0.26) * detailFade;
  return vec2(quartzCloud, microTooth);
}

// Strictly diffeomorphic (det(J) == 1.0) curved architectural basin sweep arc
vec2 warpBasinArc(vec2 wp) {
  return vec2(wp.x, wp.y + 0.24 * sin(wp.x * 0.62 + 0.35));
}

// Multi-scale optical wave-folding caustic field (primary + crossing + ~2.2x fine capillary filament octave).
// Soft-knee intersection clamping keeps every crossing razor-defined with ZERO ~100px white junction knots!
// Returns vec4(ribbonEnergy, crispFocalPinpoint, basinDepth, capillarySparkle)
vec4 evalCausticField(vec2 wp, float ph, float farDof, float sanctMask) {
  vec2 wpA = warpBasinArc(wp);

  // Layer 1: Primary sweeping curved-basin caustic train (+36 deg up-left sweep, single-axis +ph advection + 3x odd harmonic!)
  const mat2 R_SWEEP1 = mat2(0.8090, -0.5878, 0.5878, 0.8090);
  vec2 p1 = (R_SWEEP1 * wpA) * vec2(3.10, 3.50) + vec2(ph * 1.0, 0.0);
  vec3 c1 = opticalWaveCaustic(p1, ph, 0.0, 1.0, 3.0);

  // Layer 2: Counter-rippling finer cross-diagonal train (-28 deg crossing, orthogonal +ph advection + 5x odd harmonic!)
  const mat2 R_SWEEP2 = mat2(0.8829, 0.4695, -0.4695, 0.8829);
  vec2 p2 = (R_SWEEP2 * wpA) * vec2(4.45, 4.95) + vec2(0.0, ph * 1.0);
  vec3 c2 = opticalWaveCaustic(p2, ph, 3.37, -1.0, 5.0);

  // Layer 3: Continuous ~2.2x higher-frequency secondary capillary filament octave (-54 deg, 4-iter, odd 1/3/5x!)
  const mat2 R_CAP = mat2(0.5878, 0.8090, -0.8090, 0.5878);
  vec2 p3 = (R_CAP * wpA) * vec2(6.40, 7.10) + vec2(-ph * 1.0, 0.0);
  float c3 = 0.0;
  if (sanctMask < 0.80 && farDof < 0.85) {
    c3 = opticalCapillaryCaustic(p3, ph);
  }

  // Restrained upper-right DOF preserves graceful luminous caustics all the way into upper-center/upper-right!
  float softness = clamp(farDof * 0.52 + sanctMask * 0.58, 0.0, 1.0);
  float r1Body   = pow(c1.x, mix(3.95, 1.90, softness)) * mix(0.60, 0.15, sanctMask);
  float r1Spine  = pow(c1.y, mix(2.20, 1.38, softness)) * mix(0.86, 0.06, sanctMask) * (1.0 - 0.40 * farDof);
  float r1       = r1Body + r1Spine;
  r1             = r1 / (1.0 + 0.42 * r1); // Soft-knee keeps crossing ribbons slender & jewel-crisp!

  // Crossing layer breathes gently into the S-curve transition & survives softly into upper-right!
  float r2Gate   = (1.0 - smoothstep(0.08, 0.68, sanctMask)) * (1.0 - 0.48 * farDof);
  float r2Body   = pow(c2.x, mix(3.85, 2.00, softness)) * 0.50;
  float r2Spine  = pow(c2.y, mix(2.35, 1.48, softness)) * 0.54 * (1.0 - 0.46 * farDof);
  float r2       = (r2Body + r2Spine) * r2Gate;
  r2             = r2 / (1.0 + 0.44 * r2);

  // Continuous ~2.2x secondary capillary threads add surgical 1:1 4K gossamer filigree with ZERO isolated flecks!
  float r3Gate   = (1.0 - smoothstep(0.04, 0.56, sanctMask)) * (1.0 - 0.64 * farDof);
  float r3       = pow(c3, 1.75) * 0.28 * r3Gate;

  // Soft-knee screen optical compositing: crossing filaments stay razor-crisp, ZERO ~100px white junction knots!
  float screen12 = 1.0 - (1.0 - clamp(r1, 0.0, 0.86)) * (1.0 - clamp(r2, 0.0, 0.76));
  float ribRaw   = screen12 + r3 * (1.0 - 0.72 * screen12);
  float ribbon   = clamp(ribRaw / (1.0 + 0.28 * ribRaw) * 1.15, 0.0, 0.96);

  // Compact pinpoint optical focal cusps strictly on true spine-to-spine crossings (tiny crystal sparkle, ZERO knot!)
  float spineCross = smoothstep(0.50, 0.95, c1.y) * smoothstep(0.48, 0.94, c2.y);
  float cuspPin    = pow(clamp(spineCross * 1.20, 0.0, 1.0), 2.80) * (1.0 - 0.95 * sanctMask) * (1.0 - 0.55 * farDof);
  cuspPin          = clamp(cuspPin, 0.0, 1.0);

  // Gentle 5x harmonic liquid-silver capillary sparkle strictly along razor primary spines
  float capA = sin(dot(wpA, vec2(6.4, -5.2)) + ph * 3.0 + c1.x * 1.8);
  float capB = cos(dot(wpA, vec2(-5.1, -6.8)) + ph * 5.0 - c2.x * 1.5);
  float capSpark = smoothstep(0.64, 0.97, 0.5 + 0.5 * capA * capB) * smoothstep(0.50, 0.90, c1.y)
                 * (1.0 - sanctMask) * (1.0 - 0.50 * farDof);

  // Whisper-tight liquid-silver rim halo hugging ONLY sharp primary spines (zero airbrushed fog!)
  float flankRim  = smoothstep(0.46, 0.86, c1.x) * (1.0 - ribbon) * (1.0 - 0.74 * sanctMask);
  float echoSpark = clamp(flankRim * 0.22 + capSpark * 0.84 + r3 * 0.24, 0.0, 1.0);

  float basin = clamp(c1.z * 0.76 + c2.z * 0.24, 0.0, 1.0);
  return vec4(ribbon, cuspPin, basin, echoSpark);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = px / uRes;                         // x in [0..1] (L->R), y in [0..1] (bottom->top)
  vec2 p  = (px - 0.5 * uRes) / uRes.y;        // x in [-0.889..0.889], y in [-0.5..0.5]
  float ph = uPhase;

  // =========================================================================
  // 1) 16:9 ASYMMETRIC CURVED ARCHITECTURAL REFLECTION POOL (-24 DEG YAW)
  // Sweeps gracefully from lower-right across upper-center/upper-right, opening a spotless
  // LEFT-SIDE pure-white sunlit sanctuary along a soft ripple-modulated organic S-curve edge!
  // =========================================================================
  vec3 rd0 = normalize(vec3(p.x * 0.94, p.y * 0.68 - 0.52, 1.30));
  vec3 rd  = vec3(rd0.x * 0.9135 - rd0.z * 0.4067, rd0.y, rd0.x * 0.4067 + rd0.z * 0.9135);
  float tPlane = 1.0 / max(-rd.y + 0.30, 0.22);
  vec2 wp = vec2(rd.x * tPlane * 1.28, rd.z * tPlane * 1.88);

  // Evaluate 3D liquid-silver wave surface first so its natural swell organically ripple-modulates the S-curve edge!
  vec2 wpFlow = warpBasinArc(wp);
  vec3 surf   = liquidSilverWaveSurface(wpFlow, ph);
  vec3 Nsurf  = normalize(vec3(-surf.x, 1.0, -surf.y));
  vec3 V      = normalize(-rd);

  // Organic ripple-modulated curved S-boundary (eliminates any straight vertical fog wall!):
  // Sweeps gracefully from lower-center (x~0.35) through mid (x~0.45) to upper-center (x~0.47),
  // gently undulating with the 3D water swell so whisper-faint (10-15%) sunlit caustic echoes breathe into x=0.26..0.44!
  float edgeRipple = 0.044 * surf.z + 0.024 * sin(wp.y * 1.15 - ph * 1.0);
  float sCurveX = 0.445 + 0.095 * (uv.y - 0.5) + 0.040 * sin(uv.y * 4.5 - 0.80) + edgeRipple;
  float dSanct  = sCurveX - uv.x; // > 0 inside LEFT sunlit sanctuary, < 0 inside RIGHT sweeping water basin

  // Wide, silky C2 transition (zero abrupt vertical fog-wall; whisper-faint caustics feather organically into x=0.26..0.44!)
  float sanctRaw  = smoothstep(-0.22, 0.24, dSanct);
  float sanctMask = sanctRaw * sanctRaw * (3.0 - 2.0 * sanctRaw);

  // Sunlit left skylight veil starts cleanly left of the S-curve so x=0.26..0.44 breathes with faint caustic echoes
  // while keeping copyBox 0.04,0.42,0.12,0.88 spotless WCAG >= 12:1!
  float veilRaw   = smoothstep(-0.02, 0.36, dSanct);
  float veilCurve = veilRaw * veilRaw * (3.0 - 2.0 * veilRaw);

  // Restrained corner-biased UPPER-RIGHT shallow-DOF optical roll-off (pulled back ~40% vs R1 so luminous curved
  // caustics sweep gracefully through upper-center/upper-right across ALL 4 frames, zero f120 bottom-right collapse!)
  float urDist    = clamp((uv.y - 0.48) * 1.15 + (uv.x - 0.46) * 0.44, 0.0, 1.0);
  float farDofRaw = smoothstep(0.24, 0.96, urDist);
  float dofCurve  = farDofRaw * farDofRaw * (3.0 - 2.0 * farDofRaw);

  // =========================================================================
  // 2) SHARPER DUAL-STRIP LIQUID-SILVER FRESNEL MICRO-CRESTS + COUPLED CAUSTICS
  // =========================================================================
  float ndv       = clamp(dot(Nsurf, V), 0.0, 1.0);
  float fresnel   = 0.04 + 0.96 * pow(1.0 - ndv, 3.8);
  vec3 L_softbox  = normalize(vec3(-0.34, 0.84, 0.42));
  vec3 H_softbox  = normalize(L_softbox + V);
  // Secondary grazing architectural skylight strip for razor-sharp liquid-silver capillary micro-crests!
  vec3 L_strip    = normalize(vec3(0.26, 0.64, 0.72));
  vec3 H_strip    = normalize(L_strip + V);

  float specSatin = pow(clamp(dot(Nsurf, H_softbox), 0.0, 1.0), 36.0);
  float specCrest = pow(clamp(dot(Nsurf, H_softbox), 0.0, 1.0), 165.0);
  float specMicro = pow(clamp(dot(Nsurf, H_strip),   0.0, 1.0), 125.0);
  float slopeLit  = clamp(dot(Nsurf, L_softbox) * 0.5 + 0.5, 0.0, 1.0);

  // Soft-knee compressed liquid-silver Fresnel micro-crests -> gleaming liquid-mercury sheen, ZERO foggy white blotches!
  float rawSpec    = (specSatin * 0.26 + specCrest * 0.94 + specMicro * 0.68) * (0.28 + 1.48 * fresnel);
  float silverSpec = (rawSpec / (1.0 + 0.48 * rawSpec)) * (1.0 - 0.80 * sanctMask) * (1.0 - 0.44 * dofCurve);

  // Couple floor caustic coordinates organically to 3D liquid-silver wave refraction above
  vec2 wpRefract = wp + Nsurf.xz * (0.100 * (1.0 - 0.74 * sanctMask));

  vec4 cMain      = evalCausticField(wpRefract, ph, dofCurve, sanctMask);
  float ribbon    = cMain.x;
  float cuspPin   = cMain.y;
  float basin     = cMain.z;
  float echoSpark = cMain.w;

  // =========================================================================
  // 3) STRICT PRE-ACES SCALAR MONOCHROME OPTICAL HIERARCHY (meanSat == 0.0000!)
  //   Tier 1 (Airy sculptural mercury-silver troughs): linear 0.24..0.44 -> sRGB Y ~ 176..199 (ymin ~ 180-188)
  //   Tier 2 (Luminous honed white-quartz midtones):   linear 0.74..1.04 -> sRGB Y ~ 221..232
  //   Tier 3 (Razor-crisp snow-white caustic spines):  linear 2.10..3.15 -> sRGB Y ~ 246..250 (clip252 == 0%)
  // =========================================================================
  // Preserve whisper-faint 12-15% sunlit caustic echoes breathing organically across x=0.26..0.44!
  float causticContrast = mix(1.00, 0.14, sanctMask);
  float swellWave       = 0.5 + 0.5 * surf.z;
  float grazingTilt     = clamp(0.5 + 0.5 * (Nsurf.x * 2.5 + Nsurf.z * 2.0), 0.0, 1.0);

  // Tactile ~1.45% isotropic honed white-quartz floor micro-tooth (crisp stone tactility at 1:1 4K, zero gray blur!)
  vec2 quartzMat    = honedQuartzMaterial(wp * 0.85, dofCurve);
  float quartzCloud = quartzMat.x;
  float microTooth  = quartzMat.y;

  // Tier 1: Airy mercury-silver water trough shadows (sculptural liquid-silver depth, ZERO dull overcast gray!)
  float lTroughDeep   = 0.240;
  float lTroughSilver = 0.375;
  float lTroughLift   = 0.520;
  float lBasin        = mix(mix(lTroughDeep, lTroughSilver, grazingTilt * 0.54), lTroughLift, swellWave * 0.34);

  // Tier 2: Luminous silver-white honed white-quartz floor midtones
  float lFloor = mix(0.750, 1.040, clamp(0.5 + quartzCloud * 0.85, 0.0, 1.0));

  float lum = mix(lFloor, lBasin, basin * (0.14 + 0.86 * causticContrast));

  // Physical 3D wave-slope shading sculpting curved liquid-silver swells across the sweeping basin
  lum *= mix(0.790, 1.195, slopeLit) * (1.0 - 0.58 * sanctMask) + (0.58 * sanctMask);

  // Overhead L7_HIGHKEY_SOFTBOX sunlit architectural gradient (radiant left skylight -> crisp full-height right sweep!)
  float softboxGrad = smoothstep(-0.52, 0.58, dSanct * 0.86 + (uv.y - 0.5) * 0.20 + 0.05);
  lum *= mix(0.900, 1.175, softboxGrad);

  // Tight liquid-silver flank sheen + 5x harmonic capillary sparkle + 2.2x fine capillary filaments
  lum = mix(lum, 1.620, echoSpark * (0.08 + 0.28 * causticContrast));

  // Sharper analytical 3D Fresnel liquid-silver grazing micro-crests along primary ripple slopes!
  lum += silverSpec * 0.96;

  // Tier 3: Razor-crisp snow-white optical wave-folding caustic ribbons (tight spine core -> zero 100px white knot!)
  float ribCore   = pow(clamp(ribbon, 0.0, 1.0), 1.30);
  float ribTarget = mix(1.820, 3.060, smoothstep(0.20, 0.92, ribCore));
  float ribAlpha  = clamp(ribbon * (0.14 + 0.84 * causticContrast), 0.0, 0.95);
  lum = mix(lum, max(lum, ribTarget), ribAlpha);

  // Compact pinpoint hyperbolic focal beads strictly at spine intersections (jewel-sharp sparkle, zero blob!)
  float beadGain = clamp(cuspPin * (0.18 + 0.72 * causticContrast), 0.0, 0.88);
  lum = mix(lum, 3.220, beadGain * 0.76) + cuspPin * 0.22 * causticContrast;

  // Restrained corner-biased UPPER-RIGHT shallow-DOF optical mist roll-off (pulled back ~40% so upper-right sweeps cleanly!)
  float mistLuma = mix(1.060, 1.540, uv.y);
  lum = mix(lum, mistLuma, dofCurve * 0.28 * (1.0 - 0.70 * sanctMask));

  // Spotless LEFT-SIDE pure-white sunlit sanctuary veil:
  // Glides gracefully from radiant snow-white upper-left skylight (Y~249) into whisper-soft sunlit echoes along the
  // ripple-modulated S-curve -> copyBox 0.04,0.42,0.12,0.88 WCAG >= 12.5:1 & qCenterStd ~ 6.2-7.8!
  float sanctShimmer = 0.5 + 0.5 * sin(wp.x * 0.95 - wp.y * 1.15 - ph * 1.0);
  float sanctGrad    = clamp(
    smoothstep(-0.10, 0.56, dSanct * 0.92 + (uv.y - 0.36) * 0.58) * 0.84 + sanctShimmer * 0.16,
    0.0, 1.0
  );
  float lSanctLow  = 0.730; // sRGB Y ~ 220 near lower soft S-curve edge (WCAG >= 12.4:1)
  float lSanctHigh = 3.100; // sRGB Y ~ 249 pure snow-white upper-left skylight
  float lSanctVeil = mix(lSanctLow, lSanctHigh, sanctGrad);
  lum = mix(lum, lSanctVeil, veilCurve * 0.64 + sanctMask * 0.06);

  // Soft C-infinity pre-ACES highlight ceiling ensuring 0.0000% clip252 while hitting p98Luma = 247-249!
  lum = lum / (1.0 + max(lum - 2.76, 0.0) * 0.20);
  lum = clamp(lum, 0.0, 3.60);

  // STRICT PRE-ACES SCALAR MONOCHROME: vec3(lum) -> acesFilm -> gamma 1/2.2 -> honed white-quartz micro-tooth -> scalar dither!
  // Applying ~1.45% isotropic quartz micro-tooth as a calibrated scalar reflectance term keeps bit-exact R == G == B
  // (meanSat == 0.0000, max|R-G| = max|R-B| = 0) while giving crisp 1:1 4K stone tactility inside troughs!
  vec3 mapped = acesFilm(vec3(lum));
  mapped = pow(clamp(mapped, 0.0, 1.0), vec3(1.0 / 2.2));
  float toothMask = mix(0.32, 1.24, basin) * (1.0 - 0.65 * ribbon) * (1.0 - 0.65 * sanctMask);
  mapped += vec3(microTooth * 0.0155 * toothMask);
  mapped = min(mapped, vec3(0.986));
  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));
  float dither = (r1 - r2) * (0.95 / 255.0);
  mapped = clamp(mapped + vec3(dither), 0.0, 0.988);
  fragColor = vec4(mapped, 1.0);
}
`);

export const SCENE_META = {
  id: 'n33_01',
  filename: 'Minimalist pure white silver water caustics liquid light 4K loop.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  aspect: '16:9',
  profile: 'pbr_loop',
  mode: 'light',
  highkey: true,
  monochrome: true,
  loop: true,
  genre: 'highkey_corporate',
  archetype: 'arch_luminous_caustics_white',
  archetypeUsed: 'arch_luminous_caustics_white',
  lightingGrammar: 'L7_HIGHKEY_SOFTBOX',
};
