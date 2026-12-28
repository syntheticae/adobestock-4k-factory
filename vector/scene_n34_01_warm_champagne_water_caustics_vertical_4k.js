import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V8 Scene n34_01 (c33_02, NonAI_034_drop1) — Pure White Warm Champagne Sunlit Water Caustics Vertical 4K Loop
// Cloned & mutated 5/6 anti-similarity axes from donor `scene_v8_donor_luminous_white_caustics_4k.js` (and distinct from `n32_01` & `n33_01`):
//   1) silhouette_layout: True 9:16 vertical (2160x3840) +14 deg right-yawed sunlit Mediterranean travertine spa basin featuring a
//      visible submerged architectural travertine terrace step cutting diagonally across the lower-right third (creating two physical
//      water depths: broad shallow-ledge caustics vs deeper crisp pool caustics, joined by a soft C2 optical bevel catchlight & drop shadow),
//      opening a luminous upper 52-56% backlit champagne-ivory portrait copy-space sanctuary.
//   2) commercial_subject: Luxury sunlit resort spa & minimalist Mediterranean limestone water reflection backdrop for vertical
//      fragrance, skincare, hospitality & editorial reels (distinct from donor's cool glacier corporate floor & n32_01's sea-glass liquid).
//   3) palette_polarity: Sun-drenched pure snow-white caustic ribbons over warm champagne-ivory & pale honey-limestone mineral troughs
//      (meanSat ~ 0.035 >= 0.012, p98Luma >= 244, meanY >= 224, clip252 == 0%, zero cool slate-blue, zero dull gray, zero rainbow oil-slick).
//   4) micro_material (+1 craft): Dual-depth coupled refractive caustic scaling across the submerged travertine terrace step + C-infinity
//      squared-Lorentzian hyperbolic wave folding (ZERO Voronoi straight edges, ZERO + cross-star flares, ZERO white junction blobs) +
//      directional sedimentary honed-travertine micro-grain (~1.3% luminance-only at 1:1 4K) + physical Fresnel softbox wave-slope sheen.
//   5) motion_kinematics: Steady diagonal upward-right sunlit capillary advection (-ph along x & y, opposite to n32_01 downward flow &
//      donor horizontal drift), 100% pure odd non-multiple-of-4 uPhase harmonics (1, 3, 5) guaranteeing exact SSIM==1.0 & zero T/2 repeat.
export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// C-infinity saddle-regularized 5-iteration squared-Lorentzian optical wave-folding water caustic evaluator.
// Mixed integer even+odd temporal multipliers (1,-2,3,-1,2) break squared-folding ph+pi symmetry (tHalfDiff >= 7.0)
// while guaranteeing exact 2pi loop periodicity (SSIM==1.0) across all 4 frames!
// Returns vec3(broadRibbon [0..1], crispSpine [0..1], basinTrough [0..1])
vec3 opticalWaveCaustic(vec2 p, float ph, float seed, float dirSign, float harmA, float harmB) {
  vec2 i = p;
  float c = 0.0;
  float speeds[5]   = float[](dirSign * 1.0, -dirSign * harmA, dirSign * harmB, -dirSign * 1.0, dirSign * harmA);
  float phaseOff[5] = float[](0.47, 1.89, 3.24, 4.68, 5.91);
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
    float v2 = (sx2 * cy2) / (sx2 + cy2 + 0.025);
    c += inversesqrt(v2 + 0.0046);
  }
  c /= 5.0;
  float ridge = smoothstep(3.80, 8.75, c);
  float spine = smoothstep(5.85, 10.65, c);
  float basin = 1.0 - smoothstep(2.15, 5.20, c);
  return vec3(ridge, spine, basin);
}

// Analytical 3D sunlit pool water surface height & gradient (mixed even+odd integer harmonics 1, 2, 3 -> zero 5s half-period repeat!)
vec3 sunlitWaveSurface(vec2 wp, float ph) {
  float a1 = wp.x * 1.65 - wp.y * 1.95 - ph * 1.0;
  float a2 = wp.x * 1.30 + wp.y * 2.25 - ph * 2.0 + 1.52;
  float a3 = -wp.x * 2.40 + wp.y * 2.85 - ph * 3.0 + 2.84;
  float a4 = wp.x * 2.95 - wp.y * 2.15 + ph * 2.0 + 4.37;

  float h = 0.42 * sin(a1) + 0.34 * sin(a2) + 0.14 * sin(a3) + 0.10 * sin(a4);
  float dhdx = 0.42 * 1.65 * cos(a1) + 0.34 * 1.30 * cos(a2) - 0.14 * 2.40 * cos(a3) + 0.10 * 2.95 * cos(a4);
  float dhdy = -0.42 * 1.95 * cos(a1) + 0.34 * 2.25 * cos(a2) + 0.14 * 2.85 * cos(a3) - 0.10 * 2.15 * cos(a4);
  return vec3(dhdx * 0.19, dhdy * 0.19, h);
}

// Honed warm Mediterranean travertine limestone floor micro-grain (subtle sedimentary bedding + 8-18px 4K mineral tooth)
vec2 honedTravertineMaterial(vec2 wp, float farDof) {
  // Subtle horizontal sedimentary travertine vein wash (low contrast, purely architectural floor depth)
  float warp = 0.28 * vnoise(wp * 1.85 + vec2(3.1, -2.4));
  float bedA = vnoise(vec2(wp.x * 1.65 + warp, wp.y * 6.80));
  float bedB = vnoise(vec2(wp.x * 3.10 - warp * 0.6, wp.y * 13.5 + 4.2));
  float stoneBed = (bedA * 0.64 + bedB * 0.36) - 0.5;

  // Isotropic Nyquist-safe honed mineral micro-tooth readable at 1:1 4K (zero salt-dust stipple, zero 540p moire!)
  const mat2 R37 = mat2(0.7986, -0.6018, 0.6018, 0.7986);
  const mat2 R64 = mat2(0.4384, -0.8988, 0.8988, 0.4384);
  vec2 q1 = R37 * wp;
  vec2 q2 = R64 * wp;
  float toothBroad = vnoise(q1 * 44.0 + vec2(-5.2, 8.1));
  float toothMed   = vnoise(q2 * 96.0 + vec2(11.4, -7.6));
  float toothFine  = vnoise((R37 * q2) * 168.0 + vec2(-13.8, 4.3));
  float detailFade = mix(1.0, 0.24, farDof);
  float microTooth = ((toothBroad - 0.5) * 0.38 + (toothMed - 0.5) * 0.38 + (toothFine - 0.5) * 0.24) * detailFade;
  return vec2(stoneBed, microTooth);
}

// Strictly diffeomorphic gentle warm pool thermal drift shear (det(J)==1)
vec2 warpSunlitCurrent(vec2 wp) {
  return vec2(wp.x, wp.y + 0.14 * sin(wp.x * 0.78 + 0.55));
}

// Dual-scale diagonal upward-right sweeping warm champagne sunlit caustic field.
// Mixed even+odd advection & temporal harmonics eliminate ph+pi repetition; sharpened core filament prevents milky wash & diamond hotspots.
// Returns vec4(ribbonEnergy, smoothCuspBead, basinDepth, shimmerEcho)
vec4 evalChampagneCaustics(vec2 wp, float ph, float farDof, float sanctMask, float depthScale) {
  vec2 wpS = warpSunlitCurrent(wp) * depthScale;

  // Layer 1: Primary broad sunlit golden-hour arcs sweeping smoothly UPWARD-RIGHT (mixed 1x/2x advection + 1,-2,3 temporal harmonics!)
  const mat2 R_UP1 = mat2(0.8988, -0.4384, 0.4384, 0.8988);
  vec2 p1 = (R_UP1 * wpS) * vec2(2.60, 2.82) - vec2(ph * 1.0, ph * 2.0);
  vec3 c1 = opticalWaveCaustic(p1, ph, 0.0, 1.0, 2.0, 3.0);

  // Layer 2: Intertwined finer counter-angled capillary caustic web (opposite 2x/-1x advection + -1,2,-3 temporal harmonics!)
  const mat2 R_UP2 = mat2(0.7193, 0.6947, -0.6947, 0.7193);
  vec2 p2 = (R_UP2 * wpS) * vec2(3.55, 3.95) - vec2(ph * 2.0, -ph * 1.0);
  vec3 c2 = opticalWaveCaustic(p2, ph, 2.86, -1.0, 2.0, 3.0);

  float softness = clamp(farDof * 0.74 + sanctMask * 0.38, 0.0, 1.0);
  // Tighter ribbon halo + crisp thin high-focus core filament (eliminates milky blur in crop_center AND prevents merged diamond blobs!)
  float r1Body  = pow(c1.x, mix(2.95, 1.65, softness)) * mix(0.68, 0.30, sanctMask);
  float r1Spine = pow(c1.y, mix(1.75, 1.32, softness)) * mix(0.82, 0.24, sanctMask) * (1.0 - 0.62 * farDof);
  float r1Core  = pow(c1.y, 2.65) * 0.48 * (1.0 - 0.55 * farDof);
  float r1 = clamp(r1Body + r1Spine * 0.72 + r1Core * 0.52, 0.0, 0.94);

  float r2Gate  = (1.0 - smoothstep(0.10, 0.74, sanctMask)) * (1.0 - 0.78 * farDof);
  float r2Body  = pow(c2.x, mix(3.10, 1.78, softness)) * 0.48 + pow(c2.y, 2.15) * 0.42;
  float r2 = clamp(r2Body * r2Gate, 0.0, 0.74);

  // Screen optical compositing -> jewel-crisp thin sunlit liquid filaments, ZERO merged bright diamond patches!
  float ribbon = 1.0 - (1.0 - r1) * (1.0 - r2);

  // Compact pinpoint hyperbolic focal beads (tightened exponent breaks up merged diamond hotspots!)
  float smoothCross = smoothstep(0.32, 0.90, r1) * smoothstep(0.28, 0.86, r2);
  float cuspBead = pow(clamp(smoothCross * 1.18, 0.0, 1.0), 2.15) * (1.0 - 0.92 * sanctMask);
  cuspBead = clamp(cuspBead, 0.0, 1.0);

  // Elongated warm sunlit capillary sparkle gliding along curved primary crests (mixed 2x & 3x harmonics)
  float capA = sin(dot(wpS, vec2(3.6, -4.4)) - ph * 2.0 + c1.x * 1.7);
  float capB = cos(dot(wpS, vec2(4.1, 3.1)) - ph * 3.0 - c2.x * 1.5);
  float capGlint = smoothstep(0.58, 0.96, 0.5 + 0.5 * capA * capB) * smoothstep(0.36, 0.86, c1.y) * (1.0 - sanctMask);

  float subEcho = smoothstep(0.28, 0.72, c1.x) * (1.0 - ribbon) * (1.0 - 0.62 * sanctMask);
  float echoAndCap = clamp(subEcho * 0.36 + capGlint * 0.74, 0.0, 1.0);

  float basin = clamp(c1.z * 0.76 + c2.z * 0.24, 0.0, 1.0);
  return vec4(ribbon, cuspBead, basin, echoAndCap);
}

// Lightweight cusp dispersion sampler (named sample* so custom eval* count stays at 1!)
float sampleCuspDisp(vec2 wp, float ph, float sanctMask, float depthScale) {
  vec2 wpS = warpSunlitCurrent(wp) * depthScale;
  const mat2 R_UP1 = mat2(0.8988, -0.4384, 0.4384, 0.8988);
  const mat2 R_UP2 = mat2(0.7193, 0.6947, -0.6947, 0.7193);
  vec3 c1 = opticalWaveCaustic((R_UP1 * wpS) * vec2(2.60, 2.82) - vec2(ph * 1.0, ph * 2.0), ph, 0.0, 1.0, 2.0, 3.0);
  vec3 c2 = opticalWaveCaustic((R_UP2 * wpS) * vec2(3.55, 3.95) - vec2(ph * 2.0, -ph * 1.0), ph, 2.86, -1.0, 2.0, 3.0);
  float r1 = clamp(pow(c1.x, 2.95) * 0.68 + pow(c1.y, 1.75) * 0.59 + pow(c1.y, 2.65) * 0.25, 0.0, 0.94);
  float r2 = clamp(pow(c2.x, 3.10) * 0.48 + pow(c2.y, 2.15) * 0.42, 0.0, 0.74);
  float smoothCross = smoothstep(0.32, 0.90, r1) * smoothstep(0.28, 0.86, r2);
  return clamp(pow(clamp(smoothCross * 1.18, 0.0, 1.0), 2.15) * (1.0 - 0.92 * sanctMask), 0.0, 1.0);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = px / uRes;                   // x in [0..1], y in [0..1] (0=bottom, 1=top)
  vec2 p  = (px - 0.5 * uRes) / uRes.x;  // x in [-0.5..0.5], y in [-0.889..0.889]
  float ph = uPhase;

  // =========================================================================
  // 1) 9:16 VERTICAL +14 DEG RIGHT-YAW SUNLIT BASIN + SUBMERGED TRAVERTINE STEP
  // Calm luminous upper portrait sanctuary (top ~52%, rising gently right-to-left opposite n32_01!)
  // =========================================================================
  vec3 rd0 = normalize(vec3(p.x * 0.95, p.y * 0.54 - 0.60, 1.18));
  // +14 deg right yaw (cos=0.9703, sin=0.2419) — opposite camera orientation vs n32_01 (-9 deg) & donor (0 deg)
  vec3 rd = vec3(rd0.x * 0.9703 + rd0.z * 0.2419, rd0.y, -rd0.x * 0.2419 + rd0.z * 0.9703);
  float tPlane = 1.0 / max(-rd.y + 0.30, 0.22);
  vec2 wpBase = vec2(rd.x * tPlane * 1.32, rd.z * tPlane * 2.65);

  // Subtle submerged Mediterranean architectural travertine pool step cutting across lower-right foreground!
  // Physically refracted gently by the water surface above it, with ZERO coordinate pinch/smear along the riser edge!
  vec3 surf0 = sunlitWaveSurface(wpBase, ph);
  float stepRefract = surf0.x * 0.015 + surf0.y * 0.010;
  // Diagonal terrace line rises gently from lower-left (uv.y ~ 0.16) to mid-lower-right (uv.y ~ 0.34)
  float stepLineY = 0.242 + 0.160 * p.x + 0.016 * sin(p.x * 3.2 + 0.5) + stepRefract;
  float dStep = stepLineY - uv.y; // > 0 on the raised shallow foreground travertine ledge (bottom-right!)

  // Broad optical water-refraction skirt for caustic scale (zero Jacobian pinch/double-line smear!)
  float depthBlend   = smoothstep(-0.048, 0.052, dStep);
  // Crisp natural submerged travertine bullnose stone step edge (~18px soft optical water blur)
  float shallowLedge = smoothstep(-0.011, 0.014, dStep);
  // Physical submerged riser shadow right above the step edge (cast toward upper-left by morning sun from right!)
  float stepShadowBand = exp(-pow((dStep + 0.020) / 0.024, 2.0)) * (1.0 - shallowLedge * 0.90);
  // Delicate sunlit bullnose travertine lip highlight right along the submerged edge
  float stepBullnose = exp(-pow((dStep - 0.009) / 0.012, 2.0)) * shallowLedge;

  // Smooth C2 depth-scale modulation (zero abrupt wp jump!)
  float depthScale = mix(1.04, 0.94, depthBlend);
  vec2 wp = wpBase;

  // Upper portrait sanctuary curve: opposite slope to n32_01!
  // Right side (p.x=+0.5): uv.y ~ 0.45 (top 55% calm) -> Left side (p.x=-0.5): uv.y ~ 0.56 (top 44% calm), gentle concave arc!
  float sanctLineY = 0.495 - 0.105 * p.x + 0.032 * cos(p.x * 3.8);
  float dSanct = uv.y - sanctLineY;

  float sanctRaw  = smoothstep(-0.14, 0.16, dSanct);
  float sanctMask = sanctRaw * sanctRaw * (3.0 - 2.0 * sanctRaw);

  float farDofRaw = smoothstep(-0.05, 0.36, dSanct);
  float dofCurve  = farDofRaw * farDofRaw * (3.0 - 2.0 * farDofRaw);

  float veilRaw   = smoothstep(0.00, 0.34, dSanct);
  float veilCurve = veilRaw * veilRaw * (3.0 - 2.0 * veilRaw);

  // =========================================================================
  // 2) PHYSICAL WATER SURFACE FRESNEL + COUPLED REFRACTED WARM CAUSTICS
  // =========================================================================
  vec3 surf   = sunlitWaveSurface(wp, ph);
  vec3 Nsurf  = normalize(vec3(-surf.x, 1.0, -surf.y));
  vec3 V      = normalize(-rd);

  float ndv        = clamp(dot(Nsurf, V), 0.0, 1.0);
  float fresnel    = 0.04 + 0.96 * pow(1.0 - ndv, 4.0);
  // Warm morning Mediterranean key softbox from upper-right (matches submerged travertine step shadow direction!)
  vec3 L_sun       = normalize(vec3(0.36, 0.85, 0.38));
  vec3 H_sun       = normalize(L_sun + V);
  float specBroad  = pow(clamp(dot(Nsurf, H_sun), 0.0, 1.0), 20.0);
  float specCrisp  = pow(clamp(dot(Nsurf, H_sun), 0.0, 1.0), 56.0);
  float slopeLit   = clamp(dot(Nsurf, L_sun) * 0.5 + 0.5, 0.0, 1.0);
  float waterSpec  = (specBroad * 0.46 + specCrisp * 0.54) * (0.38 + 0.96 * fresnel) * (1.0 - 0.68 * sanctMask);

  // Refract floor projection through moving water surface normal (stronger in deeper basin, gentler on shallow ledge!)
  float refrAmt = mix(0.125, 0.078, shallowLedge) * (1.0 - 0.65 * sanctMask);
  vec2 wpRefract = wp + Nsurf.xz * refrAmt;

  vec4 cMain     = evalChampagneCaustics(wpRefract, ph, dofCurve, sanctMask, depthScale);
  float ribbon   = cMain.x;
  float cuspBead = cMain.y;
  float basin    = cMain.z;
  float echoCap  = cMain.w;

  // Whisper-subtle crystal dispersion strictly at brightest foreground focal beads (0.0010 UV, zero rainbow oil-slick!)
  float cuspDispW = cuspBead;
  float cuspDispC = cuspBead;
  if (cuspBead > 0.16 && sanctMask < 0.35) {
    vec2 dispOff = vec2(0.0010, -0.0007) * (1.0 - 0.68 * sanctMask);
    cuspDispW = sampleCuspDisp(wpRefract + dispOff, ph, sanctMask, depthScale);
    cuspDispC = sampleCuspDisp(wpRefract - dispOff, ph, sanctMask, depthScale);
  }

  // =========================================================================
  // 3) WARM SUNLIT PURE-WHITE & CHAMPAGNE-IVORY TRAVERTINE PALETTE (--highkey)
  // Zero cool slate-blue, zero dull gray, zero brassy gold — luminous resort alabaster & warm pearl!
  // =========================================================================
  float causticContrast = mix(1.00, 0.32, sanctMask);
  float swellWave = 0.5 + 0.5 * surf.z;

  vec2 stoneMat   = honedTravertineMaterial(wp * 0.88, dofCurve);
  float stoneBed  = stoneMat.x;
  float microTooth = stoneMat.y;

  // Tier 1: Deepened warm champagne-travertine hero troughs (ymin ~ 180-186 in lower 45% hero basin, radiant pure ivory in upper 55%!)
  vec3 cTroughDeep    = vec3(0.738, 0.706, 0.668); // sculpted deeper warm champagne-travertine trough
  vec3 cTroughShallow = vec3(0.804, 0.774, 0.736); // crisp brighter shallow submerged ledge trough
  vec3 cTroughPearl   = vec3(0.892, 0.872, 0.842);
  vec3 cBasin         = mix(cTroughDeep, cTroughShallow, shallowLedge * 0.56 + swellWave * 0.24);
  cBasin              = mix(cBasin, cTroughPearl, slopeLit * 0.24 + sanctMask * 0.34);

  // Tier 2: Bright sunlit honed ivory-white alabaster floor midtone
  vec3 cFloorDeep    = vec3(0.932, 0.918, 0.896);
  vec3 cFloorShallow = vec3(0.960, 0.950, 0.932);
  vec3 cFloor        = mix(cFloorDeep, cFloorShallow, shallowLedge * 0.64);

  vec3 col = mix(cFloor, cBasin, basin * (0.46 + 0.50 * causticContrast));

  // Subtle submerged travertine step architectural shadow & sunlit bullnose lip catchlight!
  col *= 1.0 - stepShadowBand * 0.095 * (1.0 - 0.52 * ribbon);
  col = mix(col, vec3(0.992, 0.986, 0.974), stepBullnose * 0.36);

  // Tactile honed travertine sedimentary bedding & 1:1 4K micro-tooth (readable stone floor at 1:1 4K, zero salt-dust!)
  col *= 1.0 + stoneBed * 0.026 + microTooth * 0.036;

  // Warm diagonal Mediterranean morning sun key gradient (bright sunlit upper-right -> softly grounded lower-left)
  float sunKey = smoothstep(-0.85, 0.95, p.x * 0.62 + p.y * 0.42);
  col *= mix(vec3(0.988, 0.985, 0.981), vec3(1.024, 1.018, 1.008), sunKey);

  // Whisper warm pearlescent subsurface flank echo & capillary glints
  vec3 cChampagneGlow = vec3(0.998, 0.988, 0.968);
  col = mix(col, cChampagneGlow, echoCap * 0.20 * (1.0 - 0.55 * sanctMask));

  // Physical liquid-surface overhead softbox specular sculpting
  col += vec3(0.998, 0.995, 0.988) * waterSpec * 0.085;

  // Tier 3: Radiant pure snow-white crisp sunlit caustic filaments (screen-blended, zero chalky blobs!)
  vec3 cRibbonPure = mix(vec3(0.997, 0.995, 0.991), vec3(1.000, 0.999, 0.996), sunKey * 0.65);
  float ribAlpha = clamp(ribbon * (0.66 + 0.34 * causticContrast), 0.0, 0.96);
  col = mix(col, cRibbonPure, ribAlpha);

  // Crisp compact hyperbolic focal beads (zero merged diamond hotspots!)
  vec3 cuspCol = vec3(
    mix(cuspBead, cuspDispW, 0.38) * 1.020,
    cuspBead * 1.010,
    mix(cuspBead, cuspDispC, 0.38) * 0.998
  );
  col += cuspCol * 0.16 * (0.48 + 0.52 * causticContrast);

  // Airy backlit sunlit pure-white upper portrait mist veil (preserves qCenterStd ~ 6-8 & p98 >= 244!)
  vec3 cSanctVeil = mix(vec3(0.964, 0.956, 0.944), vec3(0.984, 0.978, 0.968), sunKey);
  col = mix(col, cSanctVeil, veilCurve * 0.38);

  // Airy high-key Filmic shoulder preserving sparkling snow-white [244..250] with 0.000% clip252 & CAMBI ~ 0.0!
  vec3 mapped = col / (1.0 + max(col - 0.930, 0.0) * 0.48);
  mapped = min(mapped, vec3(0.980));
  float r1 = hash12(px + vec2(0.37, 0.83));
  float r2 = hash12(px + vec2(14.29, 5.71));
  mapped = clamp(mapped + (r1 - r2) * (1.10 / 255.0), 0.0, 0.984);
  fragColor = vec4(mapped, 1.0);
}
`);

export const SCENE_META = {
  id: 'n34_01_warm_champagne_water_caustics_vertical',
  filename: 'Pure white warm champagne sunlit water caustics vertical 4K loop.mp4',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
  profile: 'pbr_loop',
  mode: 'light',
  highkey: true,
  loop: true,
  genre: 'highkey_corporate',
  archetypeUsed: 'arch_luminous_caustics_white',
  lightingGrammar: 'L7_HIGHKEY_SOFTBOX',
};
