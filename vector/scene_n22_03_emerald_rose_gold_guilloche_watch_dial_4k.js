import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_HOROLOGY_ROTATING,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n22_03',
  title: 'Luxury deep emerald rose gold guilloche watch dial macro 4K loop',
  filename: 'Luxury deep emerald rose gold guilloche watch dial macro 4K loop.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
};

// =============================================================================
// NonAI_022 Drop #2 — Video n22_03 (c22_03)
// Luxury Deep Emerald Rose Gold Guilloche Watch Dial Macro 4K Loop
// 16:9 3840x2160 | 24fps | 240f (10.0s) | Dark-Mode Jewel Color | Cat 8
// Lighting Grammar: L2_ROTATING_HOROLOGY (ZERO evalPureSunShaft, ZERO gobo!)
//
// Clone-Mutated from n14_05 & n20_08 across 6/6 Anti-Similarity Axes:
//   1. Silhouette/Layout: Monumental cropped macro Swiss watch dial anchored in
//      LOWER-LEFT quadrant (norm x=0.177, y=0.855 -> uv -0.575, -0.355), sweeping
//      up-right with 58% uninterrupted UPPER-RIGHT emerald-obsidian copy space.
//   2. Commercial Subject: Swiss haute horlogerie British-racing emerald dual-zone
//      (azurage medallion + sunburst field) & 18K rose-gold fluted watch macro.
//   3. Palette/Polarity: Deep British racing emerald-obsidian enamel (#030E0A..#0D3324)
//      paired with sculpted brushed & mirror-chamfered 18K rose-gold (#D89C7E..#F2C4A8).
//   4. Lighting Grammar: L2_ROTATING_HOROLOGY — 360-deg twin-butterfly anisotropic
//      sunray rotation + directional orbiting rose-gold chamfer catchlights.
//   5. Micro-Material: 144x5 polar-locked square Clous-de-Paris emerald hobnails
//      (42px pitch @ 4K -> 10.5px @ 540p, ZERO clipped pyramids & ZERO moire!),
//      emerald-inlaid rose-gold coaxial arbor, sculpted rose-gold sub-dial bezel ring,
//      concave satin 18K rose-gold shoulder, 5px inset chamfer peaks, continuous
//      multiplicative inter-ring overhang drop shadows, Nyquist radial sunburst.
//   6. Motion Kinematics: +1x 360-deg rotating butterfly key sweep + counter-rotating
//      72-tooth fluted 18K rose-gold bezel (-3 teeth/loop) + counter-rotating
//      polar chapter gallery (-1 baton / -5 ticks / -12 hobnails per loop -> SSIM==1).
// =============================================================================
export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_HOROLOGY_ROTATING, GLSL_MICRO_CRAFT],
  `
// Lower-left macro dial anchor: normX = 0.177, normY = 0.855 -> 58% open upper-right copy sanctuary!
const vec2  DIAL_CENTER   = vec2(-0.575, -0.355);
// KEY_OFF = 0.0 -> f0=0 deg, f60=90 deg, f120=180 deg, f180=270 deg (symmetric across +45 deg diagonal!)
const float KEY_OFF       = 0.0;

// 7 Stepped Concentric Haute Horlogerie Radii (copy-box nearest corner r=0.6246 -> 31px clean buffer!)
const float R_HUB_CAP     = 0.024;  // Mirror-domed 18K rose-gold coaxial arbor crown
const float R_HUB_ENAMEL  = 0.041;  // Recessed dark British-racing emerald enamel signature inlay ring
const float R_HUB_OUT     = 0.070;  // Outer chamfered brushed 18K rose-gold retaining arbor collar
const float R_SUB_IN      = 0.194;  // Inner circular-snailed (azurage) emerald medallion outer edge
const float R_SUB_OUT     = 0.210;  // Sculpted beveled 18K rose-gold sub-dial chapter ring outer edge
const float R_DIAL_OUT    = 0.324;  // Outer British-racing emerald radial sunburst field outer edge
const float R_STEP_OUT    = 0.376;  // Sculpted concave satin-brushed 18K rose-gold inner bezel shoulder
const float R_HOB_IN      = 0.384;  // Inset recessed satin shoulder -> exact start of 5 polar hobnail rings
const float R_HOB_OUT     = 0.482;  // Exact end of 5 polar hobnail rings (0.098 / 5 = 42.3px @ 4K -> 0% moire!)
const float R_MIN_TRACK   = 0.487;  // Outer brushed emerald 60-tick rose-gold minute railroad track inner edge
const float R_TRACK_OUT   = 0.514;  // Recessed Clous-de-Paris & rose-gold baton gallery outer wall
const float R_FLUTE_IN    = 0.530;  // Inner 18K rose-gold retaining collar -> 72-tooth fluted bezel inner edge
const float R_FLUTE_OUT   = 0.588;  // 72-tooth diamond-cut fluted 18K rose-gold crown bezel outer edge
const float R_SEAT_OUT    = 0.610;  // Outer brushed 18K rose-gold case flange & architectural seat lip

const float N_FLUTES      = 72.0;   // Monumental Swiss fluted rose-gold bezel (~105px pitch @ 4K -> 0% moire!)
const float N_BATONS      = 12.0;   // 12 applied 3D Zaratsu-faceted 18K rose-gold hour batons
const float N_TICKS       = 60.0;   // 60 applied 18K rose-gold minute indices (5x baton cadence)
const float N_HOB_ANG     = 144.0;  // 144 polar Clous-de-Paris pyramids (12x baton cadence -> ~1:1 square!)
const float N_HOB_RAD     = 5.0;    // 5 exact radial pyramid rings -> ZERO clipped half-pyramids!

const mat2 ROT29 = mat2(0.8746197, -0.4848096, 0.4848096, 0.8746197);

float snoise(vec2 p) {
  return vnoise(p) * 2.0 - 1.0;
}

float fastPow5(float x)  { float x2 = x * x; return x2 * x2 * x; }
float fastPow8(float x)  { float x2 = x * x; float x4 = x2 * x2; return x4 * x4; }
float fastPow16(float x) { float x8 = fastPow8(x); return x8 * x8; }
float fastPow32(float x) { float x16 = fastPow16(x); return x16 * x16; }

// Fast seam-free circular lathe brushing (Nyquist-safe, Chebyshev radDir -> ZERO sin/cos!)
float circularLatheBrush(vec2 radDir, float r, float pxStep, float freqScale) {
  float f1 = nyquistBrushFreq(740.0 * freqScale, pxStep, 1.0, 0.24);
  float c = radDir.x;
  float s = radDir.y;
  float c3 = (4.0 * c * c - 3.0) * c;
  float s3 = (3.0 - 4.0 * s * s) * s;
  return snoise(vec2(c3 * 2.0 + s3 * 1.4, r * f1) + vec2(11.3, 23.7));
}

// 100% Pure Concentric 1D Swiss Azurage (Snailed Lathe) Turning -> ZERO angular clouds, ZERO periodic sin() moire!
float radialLathe1D(float r, float pxStep) {
  float f1 = nyquistBrushFreq(280.0, pxStep, 1.0, 0.16);
  float f2 = nyquistBrushFreq(580.0, pxStep, 1.0, 0.21);
  float x1 = r * f1; float i1 = floor(x1); float t1 = fract(x1); t1 = t1 * t1 * (3.0 - 2.0 * t1);
  float n1 = mix(hash12(vec2(i1, 31.7)), hash12(vec2(i1 + 1.0, 31.7)), t1) * 2.0 - 1.0;
  float x2 = r * f2; float i2 = floor(x2); float t2 = fract(x2); t2 = t2 * t2 * (3.0 - 2.0 * t2);
  float n2 = mix(hash12(vec2(i2, 73.1)), hash12(vec2(i2 + 1.0, 73.1)), t2) * 2.0 - 1.0;
  return n1 * 0.62 + n2 * 0.38;
}

// 100% seam-free periodic 1D angular noise (exact mod(i, N) -> ZERO atan seam, ZERO 2D blotches!)
float angNoise1D(float u01, float N, float seed) {
  float x  = u01 * N;
  float i0 = floor(x);
  float f  = fract(x);
  float u  = f * f * (3.0 - 2.0 * f);
  float a  = hash12(vec2(mod(i0, N), seed));
  float b  = hash12(vec2(mod(i0 + 1.0, N), seed));
  return mix(a, b, u) * 2.0 - 1.0;
}

// Swiss Diamond-Turned Radial Sunburst Hairlines (Nyquist-clamped, silky 5-9px rays @ 4K, ZERO 540p moire!)
float radialSunrayBrush(float theta, float r, float pxStep) {
  float u01 = fract(theta / TAU);
  float refCircPx = 1.50 / pxStep;
  float n1 = floor(clamp(refCircPx * 0.088, 92.0, 310.0));   // ~9.5px silky broad sunburst satin flow
  float n2 = floor(clamp(refCircPx * 0.160, 156.0, 560.0));  // ~5.3px fine diamond-turned micro-filaments
  float ray1 = angNoise1D(u01, n1, 17.3);
  float ray2 = angNoise1D(u01, n2, 53.9) * smoothstep(0.085, 0.16, r);
  return (ray1 * 0.58 + ray2 * 0.42) * smoothstep(R_HUB_OUT, R_HUB_OUT + 0.018, r);
}

// Ultra-Lean 18K Rose-Gold Horology Studio Tent IBL (Warm Copper-Rose R>G>B + Dark Negative-Fill Cards, ZERO trig!)
// Distinct L1 (bright champagne-rose key) vs L2 (deeper copper-rose kicker) -> rich sculpted 18K rose gold!
vec3 sampleRoseGoldHorologyEnv(vec3 R, vec2 keyDir, vec3 L1, vec3 L2) {
  vec2 perpKey = vec2(-keyDir.y, keyDir.x);
  float m1 = max(0.0, dot(R, L1));
  float m2 = max(0.0, dot(R, L2));
  float m1_2 = m1 * m1; float m1_4 = m1_2 * m1_2;
  float m2_2 = m2 * m2; float m2_4 = m2_2 * m2_2;

  float box1      = m1_4 * m1_2;
  float box1Sharp = fastPow16(m1_4 * m1);
  float box2      = m2_4 * m2_2 * m2 * 0.80;
  float box2Sharp = fastPow16(m2_4 * m2) * 0.68;

  // Dark studio negative-fill velvet flags perpendicular to keyDir -> carves crisp dark bronze bands into rose gold!
  float rp  = R.x * perpKey.x + R.y * perpKey.y;
  float rz  = R.z * 0.6258;
  float mn1 = max(0.0,  rp * 0.78 + rz);
  float mn2 = max(0.0, -rp * 0.78 + rz);
  float nc1 = (mn1 * mn1) * (mn1 * mn1);
  float nc2 = (mn2 * mn2) * (mn2 * mn2) * mn2;
  float negFlag = 1.0 - 0.85 * clamp(nc1 + nc2 * 0.90, 0.0, 1.0);

  float horizonCurl = smoothstep(-0.48, 0.56, R.z * 0.68 + (R.x * keyDir.x + R.y * keyDir.y) * 0.58);

  // Calibrated 18K rose-gold palette: espresso-rose shadow -> warm satin #D89C7E -> champagne-rose crest #F2C4A8
  vec3 roseShadow   = vec3(0.016, 0.0072, 0.0060);
  vec3 emeraldBnc   = vec3(0.004, 0.0145, 0.0100) * (1.0 - horizonCurl);
  vec3 satinRose    = vec3(0.40, 0.205, 0.155) * (0.14 + 0.86 * horizonCurl) * negFlag;
  vec3 keyChampRose = vec3(1.18, 0.69, 0.51) * box1 * (0.18 + 0.82 * negFlag);
  vec3 fillCoppRose = vec3(1.04, 0.53, 0.39) * box2 * (0.20 + 0.80 * negFlag);
  vec3 mirrorRose   = vec3(1.88, 1.34, 1.06) * (box1Sharp * 1.12 + box2Sharp * 0.80);

  return roseShadow + emeraldBnc + satinRose + keyChampRose + fillCoppRose + mirrorRose;
}

// Ultra-Fast Algebraic Ward Anisotropic Specular (precomputed H -> zero normalize/exp!)
float fastWard(vec3 N, vec3 H, vec3 T, vec3 B, float NdotL, float NdotV, float invAT2, float invAB2, float invNorm) {
  if (NdotL <= 0.001) return 0.0;
  float NdotH = max(dot(N, H), 0.001);
  float HdotT = dot(H, T);
  float HdotB = dot(H, B);
  float expo  = -2.0 * (HdotT * HdotT * invAT2 + HdotB * HdotB * invAB2) / (1.0 + NdotH);
  float g  = max(0.0, 1.0 + expo * 0.125);
  float g2 = g * g; float g4 = g2 * g2;
  return (g4 * g4) * invNorm * inversesqrt(NdotL * NdotV);
}

// =============================================================================
// 1. PRESTIGIOUS UPPER-RIGHT DEEP EMERALD-OBSIDIAN ENAMEL SANCTUARY (58% OPEN)
//    Ultra-lean 1-noise dark British-racing emerald enamel (#030E0A..#0D3324)
//    with smooth radial gallery depth + gentle orbiting studio softbox sheen,
//    grounded heavy outer bezel cast shadow, ZERO glow halo, ZERO gobo bars!
//    Calibrated for: WCAG(#FFFFFF) p05 >= 14.0:1 AAA (4/4), qCenterStd >= 6.8 (4/4)!
// =============================================================================
vec3 shadeEmeraldSanctuary(vec2 uv, float r, vec2 p, vec2 keyDir, float pxStep) {
  // Smooth diagonal architectural gallery falloff (rich emerald sheen near bezel -> deep obsidian-emerald upper-right!)
  float distFromBezel = clamp((r - R_SEAT_OUT) / 0.96, 0.0, 1.0);
  float diagFalloff   = mix(1.0, 0.04, smoothstep(0.0, 0.86, distFromBezel));

  // Gentle orbiting overhead studio dome centered symmetrically in upper-right sanctuary (+0.20, +0.14)
  // Small controlled orbit radius keeps WCAG >= 14.0:1 & qCenterStd >= 6.8 steadily across all 4 frames!
  vec2 domeAnchor = vec2(0.18, 0.13) + keyDir * vec2(0.09, 0.08);
  vec2 domeDelta  = (uv - domeAnchor) * vec2(1.18, 1.50);
  float domeBase  = max(0.0, 1.0 - dot(domeDelta, domeDelta) * 0.36);
  float domeGlow  = domeBase * domeBase * domeBase;

  // Deep velvety corner vignette toward upper-right (guarantees strong steady tonal variance qCenterStd ~7.0-8.5!)
  float cornerDark = smoothstep(-0.10, 0.88, uv.x * 0.68 + uv.y * 0.78);

  // Single ultra-fast Nyquist-safe rotated isotropic honed enamel micro-grain (dy/dx == 1.00!)
  float fFine = nyquistBrushFreq(200.0, pxStep, 1.0, 0.24);
  float gFine = snoise(ROT29 * (uv * fFine) + vec2(19.4, 7.2));

  float lumTone = (0.04 + 0.84 * diagFalloff + 0.38 * domeGlow) * mix(1.0, 0.11, cornerDark);
  lumTone *= (1.0 + 0.088 * gFine);

  // Calibrated deep British-racing emerald enamel linear ramp (Hue ~152 deg, HSV sat ~0.58 -> jewel, NOT olive/cyan!)
  vec3 deepObsidianEmerald = vec3(0.0010, 0.0033, 0.0023);
  vec3 richRacingEmerald   = vec3(0.0045, 0.0216, 0.0136);
  vec3 sheenEmerald        = vec3(0.0094, 0.0310, 0.0210);

  vec3 col = deepObsidianEmerald + richRacingEmerald * lumTone + sheenEmerald * (domeGlow * domeGlow) * 0.24;

  // Heavy grounded continuous multiplicative outer bezel cast shadow (ZERO peach halo bloom!)
  float dLip = max(0.0, r - R_SEAT_OUT);
  if (dLip < 0.105) {
    float seatCrevice = 1.0 - smoothstep(0.0, 0.0090, dLip);
    float seatHalo    = 1.0 - smoothstep(0.004, 0.044, dLip);

    vec2 pSh = p + keyDir * 0.026;
    float castSh = (1.0 - smoothstep(R_SEAT_OUT - 0.004, R_SEAT_OUT + 0.054, length(pSh)))
                 * smoothstep(0.0, 0.003, dLip)
                 * (1.0 - smoothstep(0.064, 0.102, dLip));

    float shVis = (1.0 - 0.84 * seatCrevice) * (1.0 - 0.42 * seatHalo) * (1.0 - 0.58 * castSh);

    // Ultra-subtle physical warm rose-gold grazing bounce (strictly grounded, zero outer-glow halo!)
    float litDot  = max(0.0, dot(p * (1.0 / max(r, 1e-4)), keyDir));
    float litSide = litDot * litDot;
    float bDecay  = 1.0 - smoothstep(0.005, 0.042, dLip);
    vec3 roseBounce = vec3(0.0065, 0.0036, 0.0026) * (bDecay * bDecay) * litSide * smoothstep(0.002, 0.008, dLip);

    col = col * shVis + roseBounce;
  }

  return col;
}

// =============================================================================
// 2. MONUMENTAL 18K ROSE-GOLD & EMERALD HOROLOGY BEZEL ASSEMBLY
// =============================================================================

// Helper A: Concentric Brushed & Mirror-Chamfered 18K Rose-Gold Bezel Strip
//   - isConcave > 0.5: Inner sculpted CONCAVE satin rose-gold shoulder (R_DIAL_OUT..R_STEP_OUT)
//   - isConcave < 0.5: Precision chamfered rose-gold retaining/seat bezel rings
//   - 5px inset chamfer specular peaks (edgeAO drops cleanly before outer boundary -> ZERO H.264 jaggies!)
vec3 horoRoseBezelStrip(
  float r, float rIn, float rOut, float isConcave,
  vec2 radDir, vec2 tanDir, vec3 V,
  vec2 keyDir, vec3 L1, vec3 L2, vec3 H1, vec3 H2,
  float bfRaw, float rkRaw, float pxStep, float contrastBoost
) {
  float width = max(rOut - rIn, 1e-4);
  float u01   = clamp((r - rIn) / width, 0.0, 1.0);
  float u     = u01 * 2.0 - 1.0;
  float absU  = abs(u);
  float sgnU  = (u >= 0.0) ? 1.0 : -1.0;

  // 5px physical inset safety margin along inner/outer borders so chamfer peaks sit cleanly INSIDE dark lips!
  float insetU = clamp(5.0 * pxStep / width, 0.04, 0.22);

  float slopeRad, isChamfer, creaseAO, edgeAO;
  if (isConcave > 0.5) {
    float innerBevel = 1.0 - smoothstep(0.11, 0.21, u01);
    float outerBevel = smoothstep(0.79, 0.89, u01);
    isChamfer = clamp(innerBevel + outerBevel, 0.0, 1.0);
    float concaveDish = -(u01 - 0.50) * 0.74 * (1.0 - isChamfer);
    slopeRad = -0.88 * innerBevel + 0.88 * outerBevel + concaveDish;

    float dInCr  = (u01 - 0.20) / 0.028;
    float dOutCr = (u01 - 0.80) / 0.028;
    float crIn   = max(0.0, 1.0 - dInCr * dInCr);
    float crOut  = max(0.0, 1.0 - dOutCr * dOutCr);
    creaseAO = (1.0 - 0.54 * crIn * crIn) * (1.0 - 0.50 * crOut * crOut);
    edgeAO   = (1.0 - 0.70 * (1.0 - smoothstep(0.0, insetU, u01)))
             * (1.0 - 0.70 * smoothstep(1.0 - insetU, 1.0, u01));
  } else {
    isChamfer = smoothstep(0.46, 0.66, absU);
    slopeRad  = sgnU * mix(absU * 0.14, 0.86, smoothstep(0.44, 0.86, absU));
    float dSh = (absU - 0.54) / 0.065;
    float shCrease = max(0.0, 1.0 - dSh * dSh);
    creaseAO  = 1.0 - 0.42 * shCrease * shCrease;
    edgeAO    = (1.0 - 0.72 * (1.0 - smoothstep(0.0, insetU * 1.15, u01)))
              * (1.0 - 0.72 * smoothstep(1.0 - insetU * 1.15, 1.0, u01));
  }

  float insetSpecMask = smoothstep(0.0, insetU * 1.35, u01) * (1.0 - smoothstep(1.0 - insetU * 1.35, 1.0, u01));

  float brush = (isChamfer < 0.96) ? circularLatheBrush(radDir, r, pxStep, 1.0) * (1.0 - 0.75 * isChamfer) : 0.0;
  vec3 N = normalize(vec3(radDir * (slopeRad + brush * 0.046), 1.0));
  vec3 T = normalize(vec3(tanDir, -dot(tanDir, N.xy) / N.z));
  vec3 B = cross(N, T);
  vec3 R = reflect(-V, N);
  float NdotV = max(dot(N, V), 0.001);

  float butterfly = bfRaw * bfRaw * sqrt(bfRaw + 1e-4);
  float rimGlint1 = fastPow16(rkRaw);
  float rimGlint2 = fastPow16(1.0 - rkRaw) * 0.68;

  float spec1 = fastWard(N, H1, T, B, max(dot(N, L1), 0.0), NdotV, 5.669, 54.87, 1.4035);
  float spec2 = fastWard(N, H2, T, B, max(dot(N, L2), 0.0), NdotV, 4.726, 36.73, 1.0485) * 0.74;

  vec3 roseF0 = vec3(0.96, 0.71, 0.59);
  vec3 F      = roseF0 + (1.0 - roseF0) * fastPow5(1.0 - NdotV);
  vec3 env    = sampleRoseGoldHorologyEnv(R, keyDir, L1, L2);

  // Stronger directional primary-vs-secondary contrast so f0/f60/f120/f180 gleam unmistakably differently!
  float dirBias   = 0.72 + 0.36 * rkRaw;
  float toneSwing = mix(0.20, 1.0, butterfly) * contrastBoost * dirBias;
  vec3 darkRose   = vec3(0.022, 0.0095, 0.0075) * (0.70 + 0.45 * (1.0 - isChamfer));
  vec3 wardSheen  = vec3(0.44, 0.25, 0.18) * min(spec1 + spec2, 1.48) * (1.0 - 0.45 * isChamfer);
  vec3 chamferPop = vec3(1.52, 1.04, 0.82) * (rimGlint1 + rimGlint2) * (0.34 + 0.66 * isChamfer) * insetSpecMask;

  vec3 col = (darkRose + env * F * mix(0.24 + 0.76 * toneSwing, 0.92, isChamfer) + wardSheen + chamferPop)
           * creaseAO * edgeAO * (0.87 + 0.17 * brush);
  return col / (1.0 + 0.36 * max(col - vec3(0.74), vec3(0.0)));
}

// Helper B: 72-Tooth Counter-Rotating Diamond-Cut Fluted 18K Rose-Gold Crown Bezel (-3 teeth/loop -> SSIM==1.0!)
vec3 horoFlutedRoseBezel(
  float r, float theta, vec2 radDir, vec2 tanDir, vec3 V,
  float tCycle, vec2 keyDir, vec3 L1, vec3 L2, vec3 H1, vec3 H2,
  float bfRaw, float rkRaw, float pxStep
) {
  float uR = clamp((r - R_FLUTE_IN) / (R_FLUTE_OUT - R_FLUTE_IN), 0.0, 1.0);

  // Counter-rotating exact integer tooth progression (-3.0 teeth per 240f cycle -> SSIM == 1.000000!)
  float fluteCoord = fract(theta / TAU) * N_FLUTES - 3.0 * tCycle;
  float uA   = fract(fluteCoord) * 2.0 - 1.0;
  float absA = abs(uA);
  float sgnA = (uA >= 0.0) ? 1.0 : -1.0;

  // Smooth C1 rounded crest & valley shoulders (wide enough for 0% 540p moire, razor-crisp at 4K!)
  float angPxWidth = (pxStep * N_FLUTES) / max(r * PI, 0.25);
  float crestSoft  = max(0.105, angPxWidth * 2.0);
  float valleySoft = max(0.110, angPxWidth * 2.0);

  float tanSlopeMag = smoothstep(0.0, crestSoft, absA) * (1.0 - smoothstep(1.0 - valleySoft, 1.0, absA));
  float tanSlope    = sgnA * 0.90 * tanSlopeMag;

  float radCapIn  = 1.0 - smoothstep(0.0, 0.14, uR);
  float radCapOut = smoothstep(0.86, 1.0, uR);
  float radSlope  = (uR - 0.5) * 0.34 - radCapIn * 0.72 + radCapOut * 0.72;

  float fTooth     = nyquistBrushFreq(360.0, pxStep, 0.72, 0.24);
  float microFlank = snoise(vec2(uA * 3.2, r * fTooth + 19.7)) * 0.026 * tanSlopeMag;

  vec3 N = normalize(vec3(tanDir * (tanSlope + microFlank) + radDir * radSlope, 1.0));
  vec3 R = reflect(-V, N);
  float NdotV = max(dot(N, V), 0.001);

  float flankLit1 = clamp(dot(N, L1), 0.0, 1.0);
  float flankLit2 = clamp(dot(N, L2), 0.0, 1.0);
  float flankPop  = smoothstep(0.16, 0.88, clamp(flankLit1 * 0.96 + flankLit2 * 0.64, 0.0, 1.0));
  float spec1     = fastPow32(max(dot(N, H1), 0.0));
  float spec2     = fastPow32(max(dot(N, H2), 0.0)) * 0.72;

  float macroEnv  = 0.26 + 0.50 * (bfRaw * bfRaw) + 0.24 * (rkRaw * rkRaw * rkRaw);

  vec3 roseF0 = vec3(0.96, 0.71, 0.59);
  vec3 F      = roseF0 + (1.0 - roseF0) * fastPow5(1.0 - NdotV);
  vec3 env    = sampleRoseGoldHorologyEnv(R, keyDir, L1, L2);

  float valleyGroove = smoothstep(0.72, 1.0, absA);
  float valleyAO     = 1.0 - 0.80 * valleyGroove * sqrt(valleyGroove + 0.01);
  float crestEdge    = (1.0 - smoothstep(0.0, 0.14, absA)) * (1.0 - radCapIn) * (1.0 - radCapOut);

  float aoIn  = mix(0.24, 1.0, smoothstep(0.0, 0.10, uR));
  float aoOut = mix(0.24, 1.0, smoothstep(0.0, 0.10, 1.0 - uR));

  vec3 col = (vec3(0.018, 0.008, 0.006)
           + env * F * (0.14 + 0.92 * flankPop) * (0.42 + 0.58 * macroEnv)
           + vec3(1.68, 1.15, 0.88) * (spec1 * 1.12 + spec2 * 0.80) * (0.45 + 0.55 * macroEnv)
           + vec3(1.18, 0.78, 0.60) * crestEdge * (0.22 + 0.66 * macroEnv))
           * valleyAO * aoIn * aoOut * (0.91 + 0.14 * microFlank);
  return col / (1.0 + 0.42 * max(col - vec3(0.74), vec3(0.0)));
}

// Helper C: Polar-Locked Counter-Rotating Emerald Clous-de-Paris Gallery (144x5 Exact Square Pyramids!)
//           + 60-Tick 18K Rose-Gold Railroad Minute Track + 12 Applied Zaratsu 18K Rose-Gold Batons!
// Unified wrap-safe chapter coordinate uChapter = fract((theta + chapterShift) / TAU):
//   -1 baton / -5 ticks / -12 hobnails per 240f cycle -> 100% rigid lockstep, ZERO T/2 repeat, SSIM == 1.0!
vec3 horoEmeraldChapterGallery(
  vec2 p, float r, float theta, vec2 radDir, vec2 tanDir, vec3 V,
  float tCycle, vec2 keyDir, vec3 L1, vec3 L2, vec3 H1, vec3 H2,
  float bfRaw, float rkRaw, float pxStep, float aa
) {
  float macroLit = 0.24 + 0.52 * (bfRaw * bfRaw) + 0.24 * (rkRaw * rkRaw * rkRaw);

  // Counter-rotating exact 12-fold chapter shift (-30 deg/loop -> f0 & f120 offset by 15 deg -> ZERO T/2 repeat!)
  float chapterShift = TAU * tCycle / N_BATONS; // cyclic-symmetry
  float thetaChapter = theta + chapterShift;
  float uChapter     = fract(thetaChapter / TAU); // [0..1) -> ZERO atan(+-PI) seam!

  // Early-out baton trig outside baton radial zone (faster on 60-tick minute track!)
  float rMid    = 0.433;  // Exact midpoint of [R_HOB_IN=0.384 .. R_HOB_OUT=0.482]
  float halfLen = 0.0415; // Bold ~179px applied hour baton
  float halfWid = 0.0112; // ~48.4px sculpted 18K rose-gold body

  float mBaton  = 0.0;
  float sdf     = 1.0;
  float along   = 0.0;
  float across  = 0.0;
  vec2  bDir    = vec2(1.0, 0.0);
  vec2  bPerp   = vec2(0.0, 1.0);
  bool  inBatonBand = (r > R_HOB_IN - 0.008 && r < R_HOB_OUT + 0.012);

  if (inBatonBand) {
    float sector   = floor(thetaChapter / (TAU / N_BATONS) + 0.5);
    float angBaton = sector * (TAU / N_BATONS) - chapterShift;
    bDir           = vec2(cos(angBaton), sin(angBaton));
    bPerp          = vec2(-bDir.y, bDir.x);

    along  = dot(p, bDir);
    across = dot(p, bPerp);
    vec2 q = vec2(abs(along - rMid) - halfLen, abs(across) - halfWid);
    sdf    = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
    mBaton = 1.0 - smoothstep(-aa, aa, sdf);
  }

  vec3 bgCol = vec3(0.0);
  if (mBaton < 0.999) {
    float mTrack = smoothstep(R_MIN_TRACK - aa, R_MIN_TRACK + aa, r);

    if (mTrack < 0.999) {
      // Exact 5 radial rings inside [R_HOB_IN=0.384 .. R_HOB_OUT=0.482] -> ZERO clipped half-pyramids!
      float mHobBed = smoothstep(R_HOB_IN - aa, R_HOB_IN + aa, r)
                    * (1.0 - smoothstep(R_HOB_OUT - aa, R_HOB_OUT + aa, r));

      vec3 frameCol = vec3(0.0045, 0.021, 0.0135) * (0.44 + 0.86 * macroLit);

      if (mHobBed > 0.001) {
        float rNorm    = clamp((r - R_HOB_IN) / (R_HOB_OUT - R_HOB_IN), 0.0, 0.99999);
        float radCoord = rNorm * N_HOB_RAD;    // Exact 5.0 radial rings (42.3px @ 4K -> 10.6px @ 540p!)
        float angCoord = uChapter * N_HOB_ANG; // Exact 144.0 angular pyramids (40.8px @ 4K -> 1:1 square!)

        vec2 cellUV = fract(vec2(radCoord, angCoord)) * 2.0 - 1.0;
        float ax = abs(cellUV.x);
        float ay = abs(cellUV.y);
        float sgnX = (cellUV.x >= 0.0) ? 1.0 : -1.0;
        float sgnY = (cellUV.y >= 0.0) ? 1.0 : -1.0;

        // Broadened smooth velvety Clous-de-Paris lacquer bevels -> rich 4K sculpting & ZERO 540p moire!
        float diagBlend  = smoothstep(-0.22, 0.22, ax - ay);
        float maxA       = max(ax, ay);
        float peakSoft   = smoothstep(0.0, 0.22, maxA);
        float valleySoft = 1.0 - smoothstep(0.76, 1.0, maxA);
        float slopeMag   = 0.62 * peakSoft * valleySoft;

        vec2 localGrad = mix(vec2(0.0, sgnY), vec2(sgnX, 0.0), diagBlend) * slopeMag;
        vec3 Nh = normalize(vec3(radDir * localGrad.x + tanDir * localGrad.y, 1.0));
        float NdotV = max(dot(Nh, V), 0.001);

        float nL1 = max(dot(Nh, L1), 0.0);
        float nL2 = max(dot(Nh, L2), 0.0);
        float facetLit = clamp(nL1 * 0.94 + nL2 * 0.66, 0.0, 1.0);
        float g1 = fastPow32(max(dot(Nh, H1), 0.0));
        float g2 = fastPow32(max(dot(Nh, H2), 0.0)) * 0.70;
        float fres = 0.05 + 0.95 * fastPow5(1.0 - NdotV);

        // Velvety groove depth (0.64 vs harsh 0.78 -> softer 540p Laplacian, richer enamel gloss!)
        float grooveAO = 1.0 - 0.64 * smoothstep(0.70, 1.0, maxA);
        float apexPop  = (1.0 - smoothstep(0.0, 0.26, maxA)) * 0.24;

        vec3 emDark   = vec3(0.0030, 0.0130, 0.0086);
        vec3 emFacet  = vec3(0.015, 0.082, 0.052) * (0.20 + 0.80 * facetLit) * (0.36 + 0.84 * macroLit);
        vec3 emGloss  = vec3(0.22, 0.32, 0.25) * (g1 * 0.95 + g2 * 0.68) * (0.42 + 0.58 * macroLit);
        vec3 roseKick = vec3(0.36, 0.22, 0.16) * (g1 * g1 + g2 * g2 * 0.55) * (0.35 + 0.65 * fres);
        vec3 apexGlow = vec3(0.048, 0.145, 0.100) * apexPop * macroLit;

        vec3 hobCol = (emDark + emFacet + emGloss + roseKick + apexGlow) * grooveAO;
        bgCol = mix(frameCol, hobCol, mHobBed);
      } else {
        bgCol = frameCol;
      }

      // Delicate inset rose-gold micro-fillet framing inner & outer hobnail borders (R_HOB_IN & R_HOB_OUT)
      float dBedIn  = abs(r - R_HOB_IN);
      float dBedOut = abs(r - R_HOB_OUT);
      float bedLine = 1.0 - smoothstep(0.0009 - aa * 0.4, 0.0009 + aa * 0.4, min(dBedIn, dBedOut));
      bgCol = mix(bgCol, vec3(0.22, 0.13, 0.095) * (0.45 + 0.55 * macroLit), bedLine * 0.72);
    }

    if (mTrack > 0.001) {
      float brush = circularLatheBrush(radDir, r, pxStep, 1.05);
      vec3 Nt = normalize(vec3(radDir * (brush * 0.040), 1.0));
      vec3 Rt = reflect(-V, Nt);
      float rtL = max(0.0, dot(Rt, L1)) * 0.76 + max(0.0, dot(Rt, L2)) * 0.60;
      float envT = 0.18 + 0.82 * (rtL * rtL);

      // 60 Applied 18K Rose-Gold Minute Ticks rigidly locked to uChapter (every 5th major aligns 1:1 with baton!)
      float tickCoord = uChapter * N_TICKS;
      float tickIdx   = floor(tickCoord + 0.5);
      float tickArc   = abs(tickCoord - tickIdx) * (r * TAU / N_TICKS);

      float isMajor   = 1.0 - step(0.1, mod(abs(tickIdx) + 0.01, 5.0));
      float halfTickW = mix(0.0015, 0.0026, isMajor);
      float tickR0    = mix(R_MIN_TRACK + 0.0064, R_MIN_TRACK + 0.0038, isMajor);
      float tickR1    = R_TRACK_OUT - 0.0046;
      float mTickR    = smoothstep(tickR0 - aa, tickR0 + aa, r) * (1.0 - smoothstep(tickR1 - aa, tickR1 + aa, r));
      float mTickA    = 1.0 - smoothstep(halfTickW - aa, halfTickW + aa, tickArc);
      float tickMask  = mTickR * mTickA;

      float railLine  = 1.0 - smoothstep(0.0009 - aa * 0.4, 0.0009 + aa * 0.4, abs(r - (R_MIN_TRACK + 0.0017)));

      vec3 emeraldTrack = (vec3(0.0030, 0.0125, 0.0082) + vec3(0.013, 0.052, 0.034) * envT * (0.35 + 0.65 * macroLit))
                        * (0.90 + 0.16 * brush);
      vec3 roseGoldTick = vec3(0.84, 0.51, 0.39) * (0.40 + 0.70 * macroLit);
      vec3 trackCol = mix(emeraldTrack, roseGoldTick, clamp(tickMask * 0.92 + railLine * 0.58, 0.0, 1.0));
      bgCol = (mTrack > 0.999) ? trackCol : mix(bgCol, trackCol, mTrack);
    }

    // Continuous multiplicative wall overhang drop shadows
    float dIn  = max(0.0, r - R_STEP_OUT);
    float dOut = max(0.0, R_TRACK_OUT - r);
    float wallAO = mix(0.24, 1.0, sqrt(smoothstep(0.0, 0.020, dIn) + 1e-4))
                 * mix(0.24, 1.0, sqrt(smoothstep(0.0, 0.020, dOut) + 1e-4))
                 * mix(0.40, 1.0, smoothstep(0.0, 0.0038, min(dIn, dOut)));

    float batonShVis = 1.0;
    if (inBatonBand) {
      vec2 pSh   = p + keyDir * 0.0095;
      vec2 qSh   = vec2(abs(dot(pSh, bDir) - rMid) - halfLen, abs(dot(pSh, bPerp)) - halfWid);
      float sdSh = length(max(qSh, 0.0)) + min(max(qSh.x, qSh.y), 0.0);
      float dirShadow = (1.0 - smoothstep(-0.001, 0.012, sdSh)) * 0.78;
      float baseAO    = (1.0 - smoothstep(0.0, 0.0065, max(0.0, sdf))) * 0.64;
      batonShVis      = (1.0 - dirShadow) * (1.0 - baseAO);
    }

    bgCol *= wallAO * batonShVis;
  }

  if (mBaton > 0.001) {
    float dSide = max(0.0, halfWid - abs(across));
    float dEnd  = max(0.0, halfLen - abs(along - rMid));
    float sgnW  = (across >= 0.0) ? 1.0 : -1.0;
    float sgnL  = ((along - rMid) >= 0.0) ? 1.0 : -1.0;

    // 5px inset bevel peak safety margin so outer baton contour stays liquid-smooth!
    float insetB     = 5.0 * pxStep;
    float edgeMask   = smoothstep(0.0, insetB, min(dSide, dEnd));
    float isEndFacet = smoothstep(-0.0012, 0.0012, dSide - dEnd);
    float isTopCrown = smoothstep(0.0030, 0.0044, min(dSide, dEnd));

    float lBrush = (isTopCrown > 0.05)
      ? snoise(vec2((along - rMid) * 34.0, across * nyquistBrushFreq(1080.0, pxStep, 1.0, 0.25))) * isTopCrown
      : 0.0;

    // Twin-pitched Zaratsu diamond ridge crown -> dramatic espresso-rose shadow side vs molten 18K rose-gold lit side!
    float crownSlope = sgnW * 0.52 * smoothstep(0.0, 0.0015, abs(across));
    vec2 bevelDir    = mix(bPerp * sgnW, bDir * sgnL, isEndFacet);
    vec2 crownDir    = bPerp * (crownSlope + lBrush * 0.05) + bDir * ((along - rMid) * 1.45);

    vec3 Nb = normalize(vec3(mix(bevelDir * 0.88, crownDir, isTopCrown), 1.0));
    vec3 Rb = reflect(-V, Nb);
    float NdotV = max(dot(Nb, V), 0.001);

    float ndh1  = max(dot(Nb, H1), 0.0);
    float ndh2  = max(dot(Nb, H2), 0.0);
    float s1_32 = fastPow32(ndh1);
    float s2_32 = fastPow32(ndh2);
    float sp1   = mix(s1_32 * s1_32, s1_32, isTopCrown);
    float sp2   = mix(s2_32 * s2_32, s2_32, isTopCrown) * 0.72;

    vec3 roseF0 = vec3(0.96, 0.68, 0.55);
    vec3 F      = roseF0 + (1.0 - roseF0) * fastPow5(1.0 - NdotV);
    vec3 env    = sampleRoseGoldHorologyEnv(Rb, keyDir, L1, L2);

    // Synchronized rotating 18K rose-gold baton glint sweep locked to orbiting keyDir!
    float batonAlign = 0.5 + 0.5 * dot(bDir, keyDir);
    float batonGlint = fastPow8(batonAlign) + fastPow8(1.0 - batonAlign) * 0.62;

    float sideSplit = 0.5 + 0.5 * dot(bPerp * sgnW, keyDir);
    float bevelLit  = 0.5 + 0.5 * dot(normalize(bevelDir), keyDir);
    // Deep saturated 18K rose-gold chroma (ZERO flat chalk-white blowout!)
    vec3 crownRose  = mix(vec3(0.055, 0.022, 0.016), vec3(0.76, 0.41, 0.30), smoothstep(0.22, 0.84, sideSplit)) * isTopCrown;
    vec3 bevelRose  = mix(vec3(0.028, 0.011, 0.008), vec3(0.72, 0.37, 0.27), smoothstep(0.22, 0.82, bevelLit)) * (1.0 - isTopCrown);
    vec3 bevelFire  = vec3(1.56, 1.00, 0.76) * (sp1 * 1.10 + sp2 * 0.82) * (1.0 - 0.45 * isTopCrown) * (0.45 + 0.55 * edgeMask);
    vec3 crownFire  = vec3(1.18, 0.72, 0.54) * (sp1 * 0.66 + sp2 * 0.42 + batonGlint * 0.46) * isTopCrown;

    float dSp = across / 0.0011;
    float spineBase = max(0.0, 1.0 - dSp * dSp);
    float spinePop  = (spineBase * spineBase) * isTopCrown * (0.36 + 0.64 * macroLit);

    float seatRim = 0.54 + 0.46 * edgeMask;
    vec3 bCol = (vec3(0.018, 0.0075, 0.006) + crownRose * (0.48 + 0.52 * macroLit) + bevelRose + env * F * 0.42 + bevelFire + crownFire)
              * seatRim * (0.90 + 0.16 * lBrush)
              + vec3(1.42, 0.96, 0.74) * spinePop * 0.40;
    bCol = bCol / (1.0 + 0.48 * max(bCol - vec3(0.68), vec3(0.0)));
    bgCol = (mBaton > 0.999) ? bCol : mix(bgCol, bCol, mBaton);
  }

  return bgCol / (1.0 + 0.32 * max(bgCol - vec3(0.78), vec3(0.0)));
}

// Helper D: Dual-Zone British-Racing Emerald Dial (Inner Pure-1D Concentric Azurage Medallion
//           + Outer Radial Sunburst Field) & Bespoke Emerald-Inlaid 18K Rose-Gold Coaxial Arbor!
vec3 horoEmeraldSunrayDial(
  float r, float theta, vec2 radDir, vec2 tanDir, vec3 V,
  vec2 keyDir, vec3 L1, vec3 L2, vec3 H1, vec3 H2,
  float bfRaw, float rkRaw, float pxStep, float aa
) {
  float mHub = 1.0 - smoothstep(R_HUB_OUT - aa, R_HUB_OUT + aa, r);
  vec3 dialCol = vec3(0.0);

  if (mHub < 0.999) {
    float seatRamp = smoothstep(R_HUB_OUT - 0.002, R_HUB_OUT + 0.014, r);
    float isOuterField = smoothstep(R_SUB_OUT - aa, R_SUB_OUT + aa, r);

    // Distinct Haute Horlogerie dual-texture dial:
    //   - Inner medallion (r < R_SUB_IN): 100% pure concentric 1D Swiss AZURAGE snailed lathe turning (ZERO clouds!)
    //   - Outer field (r > R_SUB_OUT): radiant diamond-turned radial SUNBURST emerald filaments!
    float texBrush = (isOuterField > 0.5)
      ? radialSunrayBrush(theta, r, pxStep)
      : radialLathe1D(r, pxStep) * seatRamp;

    vec2 microN = (isOuterField > 0.5)
      ? tanDir * (texBrush * 0.052) + radDir * (r * 0.038)
      : radDir * (texBrush * 0.036 + r * 0.042);

    vec3 N = normalize(vec3(microN, 1.0));
    vec3 T = (isOuterField > 0.5)
      ? normalize(vec3(radDir, -dot(radDir, N.xy) / N.z))
      : normalize(vec3(tanDir, -dot(tanDir, N.xy) / N.z));
    vec3 B = cross(N, T);
    float NdotV = max(dot(N, V), 0.001);

    // Orthogonal twin-butterfly contrast: inner azurage & outer sunburst butterflies sit 90 deg apart -> mesmerizing jewel depth!
    float bfZone      = mix(bfRaw, 1.0 - bfRaw, isOuterField);
    float bfSharp     = bfZone * bfZone * bfZone;
    float keyQuad     = rkRaw * rkRaw;
    float oppQuad     = (1.0 - rkRaw) * (1.0 - rkRaw) * 0.66;
    float dirBoost    = 0.72 + 0.42 * keyQuad + 0.24 * oppQuad;

    float sp1 = fastWard(N, H1, T, B, max(dot(N, L1), 0.0), NdotV, 4.726, 54.87, 1.2815);
    float sp2 = fastWard(N, H2, T, B, max(dot(N, L2), 0.0), NdotV, 4.000, 36.73, 0.9646) * 0.74;

    // Deep British-racing emerald enamel (inner azurage rich velvet-emerald vs sweeping outer sunburst!)
    float zoneLuma = mix(0.86, 1.04, isOuterField);
    vec3 emShadow  = vec3(0.0018, 0.0080, 0.0053);
    vec3 emMid     = vec3(0.011, 0.064, 0.042) * bfZone * seatRamp * zoneLuma;
    vec3 emBlade   = vec3(0.034, 0.165, 0.110) * bfSharp * seatRamp * dirBoost * zoneLuma;
    vec3 emAniso   = vec3(0.060, 0.205, 0.142) * min(sp1 + sp2, 1.48) * seatRamp * (0.45 + 0.55 * bfZone) * zoneLuma;
    vec3 emGlaze   = vec3(0.110, 0.158, 0.128) * (keyQuad * 0.88 + oppQuad * 0.56) * bfSharp * seatRamp * 0.30;

    float brushAmp = mix(0.16, 0.24, isOuterField);
    vec3 dCol = (emShadow + emMid + emBlade + emAniso + emGlaze) * (1.0 - 0.5 * brushAmp + brushAmp * texBrush);

    // Subtle engraved concentric micro-step inside inner azurage medallion (r = 0.132)
    if (isOuterField < 0.5) {
      float dGrv = abs(r - 0.132);
      float grvM = max(0.0, 1.0 - (dGrv * dGrv) / (0.0022 * 0.0022));
      dCol *= (1.0 - 0.36 * grvM * grvM);
    }

    // Continuous multiplicative overhang AO from outer bezel wall, hub collar, AND sub-dial rose-gold ring!
    float dOuter = max(0.0, R_DIAL_OUT - r);
    float dInner = max(0.0, r - R_HUB_OUT);
    float dSub   = (r < R_SUB_IN) ? (R_SUB_IN - r) : max(0.0, r - R_SUB_OUT);
    float aoOut  = mix(0.22, 1.0, sqrt(smoothstep(0.0, 0.028, dOuter) + 1e-4))
                 * mix(0.38, 1.0, smoothstep(0.0, 0.006, dOuter));
    float aoIn   = mix(0.22, 1.0, smoothstep(0.0, 0.006, dInner))
                 * mix(0.74, 1.0, smoothstep(0.0, 0.016, dInner));
    float aoSub  = mix(0.30, 1.0, smoothstep(0.0, 0.009, dSub));
    dialCol = dCol * aoOut * aoIn * aoSub;
  }

  // Bespoke Emerald-Inlaid Coaxial 18K Rose-Gold Pinion Arbor [0..R_HUB_OUT]
  if (mHub > 0.001) {
    float mEnamel = smoothstep(R_HUB_CAP - aa, R_HUB_CAP + aa, r)
                  * (1.0 - smoothstep(R_HUB_ENAMEL - aa, R_HUB_ENAMEL + aa, r));

    vec3 hubCol = vec3(0.0);
    if (mEnamel < 0.999) {
      float brushH = radialLathe1D(r, pxStep);
      float slopeH, isHubChamfer, hubCrease;
      if (r >= R_HUB_ENAMEL) {
        // Outer chamfered 18K rose-gold retaining collar [0.041..0.070]
        float u1 = clamp((r - R_HUB_ENAMEL) / (R_HUB_OUT - R_HUB_ENAMEL), 0.0, 1.0);
        float outBev = smoothstep(0.56, 0.90, u1);
        float inBev  = 1.0 - smoothstep(0.08, 0.34, u1);
        isHubChamfer = clamp(outBev + inBev, 0.0, 1.0);
        slopeH       = 0.86 * outBev - 0.74 * inBev + (u1 - 0.5) * 0.14;
        hubCrease    = (1.0 - 0.64 * smoothstep(0.84, 1.0, u1)) * (1.0 - 0.58 * (1.0 - smoothstep(0.0, 0.14, u1)));
      } else {
        // Center mirror-domed 18K rose-gold pinion cap [0..0.024]
        float u3 = clamp(r / R_HUB_CAP, 0.0, 1.0);
        isHubChamfer = 1.0;
        slopeH       = u3 * 0.82;
        hubCrease    = 1.0 - 0.60 * smoothstep(0.80, 1.0, u3);
      }
      vec3 Nh = normalize(vec3(radDir * (slopeH + brushH * 0.026 * (1.0 - 0.75 * isHubChamfer)), 1.0));
      vec3 Rh = reflect(-V, Nh);
      float NdotV = max(dot(Nh, V), 0.001);
      vec3 roseF0 = vec3(0.96, 0.71, 0.59);
      vec3 Fh     = roseF0 + (1.0 - roseF0) * fastPow5(1.0 - NdotV);
      vec3 envH   = sampleRoseGoldHorologyEnv(Rh, keyDir, L1, L2);
      hubCol = (vec3(0.018, 0.008, 0.006) + envH * Fh * 0.90) * hubCrease * (0.90 + 0.13 * brushH * (1.0 - 0.7 * isHubChamfer));
    }

    if (mEnamel > 0.001) {
      // Recessed grand-feu British-racing emerald enamel signature ring inlaid inside the rose-gold hub!
      float uE   = clamp((r - R_HUB_CAP) / (R_HUB_ENAMEL - R_HUB_CAP), 0.0, 1.0);
      float well = sin(uE * PI);
      vec3 Ne    = normalize(vec3(radDir * ((uE - 0.5) * 0.55), 1.0));
      float eg1  = fastPow32(max(dot(Ne, H1), 0.0));
      float eg2  = fastPow32(max(dot(Ne, H2), 0.0)) * 0.70;
      vec3 emInlay = (vec3(0.0025, 0.0135, 0.0088) + vec3(0.014, 0.072, 0.046) * (0.35 + 0.65 * bfRaw)
                   + vec3(0.28, 0.36, 0.30) * (eg1 + eg2) * 0.75) * (0.36 + 0.64 * well);
      hubCol = (mEnamel > 0.999) ? emInlay : mix(hubCol, emInlay, mEnamel);
    }

    dialCol = (mHub > 0.999) ? hubCol : mix(dialCol, hubCol, mHub);
  }

  return dialCol / (1.0 + 0.34 * max(dialCol - vec3(0.78), vec3(0.0)));
}

// Unified Single-Call-Site Horology Assembly Router (ZERO LLVM inline spill — horoRoseBezelStrip called ONCE!)
vec3 shadeHorologyAssembly(
  vec2 p, float r, float theta, vec2 radDir, vec2 tanDir, vec3 V,
  float tCycle, float a1, vec2 keyDir, vec3 L1, vec3 L2,
  float pxStep, float aa, float wPlate
) {
  float sFluteOut = smoothstep(R_FLUTE_OUT - aa, R_FLUTE_OUT + aa, r);
  float sFluteIn  = smoothstep(R_FLUTE_IN  - aa, R_FLUTE_IN  + aa, r);
  float sTrackOut = smoothstep(R_TRACK_OUT - aa, R_TRACK_OUT + aa, r);
  float sStepOut  = smoothstep(R_STEP_OUT  - aa, R_STEP_OUT  + aa, r);
  float sDialOut  = smoothstep(R_DIAL_OUT  - aa, R_DIAL_OUT  + aa, r);
  float sSubOut   = smoothstep(R_SUB_OUT   - aa, R_SUB_OUT   + aa, r);
  float sSubIn    = smoothstep(R_SUB_IN    - aa, R_SUB_IN    + aa, r);

  float wS1A     = sFluteOut * (1.0 - wPlate);
  float wFlute   = sFluteIn  * (1.0 - sFluteOut);
  float wS1C     = sTrackOut * (1.0 - sFluteIn);
  float wGallery = sStepOut  * (1.0 - sTrackOut);
  float wS3      = sDialOut  * (1.0 - sStepOut);
  float wSubRing = sSubIn    * (1.0 - sSubOut);
  float wDial    = max(0.0, (1.0 - sDialOut) - wSubRing);
  float wStrip   = wS1A + wS1C + wS3 + wSubRing;

  // Shared L2_ROTATING_HOROLOGY primitives evaluated ONCE per watch pixel!
  float bfRaw = evalRotatingButterflyAniso(theta, a1, 2.0, 1.0);
  float rkRaw = evalRotatingRimGlint(theta, a1, 1.0);
  vec3 H1 = normalize(L1 + V);
  vec3 H2 = normalize(L2 + V);

  vec3 acc = vec3(0.0);

  if (wStrip > 0.001) {
    float rIn, rOut, isConcave, cBoost;
    if (wS1A >= wS1C && wS1A >= wS3 && wS1A >= wSubRing) {
      rIn = R_FLUTE_OUT; rOut = R_SEAT_OUT; isConcave = 0.0; cBoost = 1.04;
    } else if (wS1C >= wS3 && wS1C >= wSubRing) {
      rIn = R_TRACK_OUT; rOut = R_FLUTE_IN; isConcave = 0.0; cBoost = 1.06;
    } else if (wS3 >= wSubRing) {
      rIn = R_DIAL_OUT;  rOut = R_STEP_OUT; isConcave = 1.0; cBoost = 1.14;
    } else {
      rIn = R_SUB_IN;    rOut = R_SUB_OUT;  isConcave = 0.0; cBoost = 1.05;
    }
    acc += horoRoseBezelStrip(r, rIn, rOut, isConcave, radDir, tanDir, V, keyDir, L1, L2, H1, H2, bfRaw, rkRaw, pxStep, cBoost) * wStrip;
  }
  if (wFlute > 0.001) {
    acc += horoFlutedRoseBezel(r, theta, radDir, tanDir, V, tCycle, keyDir, L1, L2, H1, H2, bfRaw, rkRaw, pxStep) * wFlute;
  }
  if (wGallery > 0.001) {
    acc += horoEmeraldChapterGallery(p, r, theta, radDir, tanDir, V, tCycle, keyDir, L1, L2, H1, H2, bfRaw, rkRaw, pxStep, aa) * wGallery;
  }
  if (wDial > 0.001) {
    acc += horoEmeraldSunrayDial(r, theta, radDir, tanDir, V, keyDir, L1, L2, H1, H2, bfRaw, rkRaw, pxStep, aa) * wDial;
  }
  return acc;
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2 uv = (px - 0.5 * uRes) / uRes.y; // 16:9 -> x in [-0.8889, +0.8889], y in [-0.500, +0.500]

  float pxStep = 1.0 / uRes.y;
  vec2 p = uv - DIAL_CENTER;
  float r = length(p);
  float aa = max(1.60 * pxStep, 0.85 * fwidth(r));

  float a1 = uPhase + KEY_OFF;
  float tCycle = uPhase / TAU;
  vec2 keyDir = vec2(cos(a1), sin(a1));

  float wPlate = smoothstep(R_SEAT_OUT - aa, R_SEAT_OUT + aa, r);
  float wBezel = 1.0 - wPlate;

  vec3 colLin = vec3(0.0);
  if (wPlate > 0.001) {
    colLin += shadeEmeraldSanctuary(uv, r, p, keyDir, pxStep) * wPlate;
  }
  if (wBezel > 0.001) {
    float theta = atan(p.y, p.x);
    vec2 radDir = (r > 1e-5) ? (p / r) : vec2(1.0, 0.0);
    vec2 tanDir = vec2(-radDir.y, radDir.x);
    vec3 V = normalize(vec3(-uv * 0.12, 1.0));
    vec3 L1 = vec3( keyDir * 0.720, 0.6940);
    vec3 L2 = vec3(-keyDir * 0.768, 0.6404);
    colLin += shadeHorologyAssembly(p, r, theta, radDir, tanDir, V, tCycle, a1, keyDir, L1, L2, pxStep, aa, wPlate);
  }

  // Soft highlight safety shoulder before ACES so rose-gold crests peak <= 242 sRGB (ZERO 252 clipping!)
  colLin = colLin / (1.0 + 0.18 * max(colLin - vec3(0.85), vec3(0.0)));

  vec3 col = applyFilmicDither(colLin, px, 1.04);
  fragColor = vec4(col, 1.0);
}
`
);
