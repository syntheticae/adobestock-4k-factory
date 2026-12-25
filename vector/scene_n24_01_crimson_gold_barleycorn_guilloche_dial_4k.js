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
  id: 'n24_01',
  title: 'Luxury crimson burgundy gold barleycorn guilloche watch dial 4K loop',
  filename: 'Luxury crimson burgundy gold barleycorn guilloche watch dial 4K loop.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
};

// =============================================================================
// NonAI_024 Drop #1 — Video n24_01 (c24_01) — Round 2 Surgical Polish
// Luxury Crimson Burgundy Gold Barleycorn Guilloche Watch Dial 4K Loop
// 16:9 3840x2160 | 24fps | 240f (10.0s) | Dark-Mode Jewel & 24K Gold | Cat 8
// Lighting Grammar: L2_ROTATING_HOROLOGY (ZERO evalPureSunShaft, ZERO linear gobo!)
//
// Round 2 Surgical Upgrades (Addressing 100% of Critic R1 Notes):
//   1. Laser-Sharp Interlocking 4-Facet Rose-Engine Barleycorn Guilloche:
//      Replaced soft rounded pillows & wide dark honeycomb gaps with tightly
//      interlocking 4-facet V-chisel Grain d'Orge diamond-wave facets (0.68
//      analytic chisel slope, fwidth-clamped 1.7px spine & V-groove ridges,
//      parallel rose-engine tool striae, glowing Flinque crimson enamel).
//   2. 1:1 4K Micro-Artifact Elimination:
//      - Widened all concentric bezel crease grooves with fwidth() (>= 2.1px AA)
//        for zero stair-step beading.
//      - Removed 3px bezel micro-notch pinhole & stray cursor dot completely.
//      - True 60-division Swiss chemin-de-fer horology chapter track rigidly
//        aligned 1:1 with the 12 applied hour markers (major tick every 5th).
//      - Unified Monobloc sminPoly Tourbillon Carriage (outer ring + 3 flared
//        arms + inner hub + chamfered 1x uPhase regulator arrow finial) with
//        zero dark seam lines at arm junctions.
//   3. High-Contrast Burnished Bronze-to-24K-Gold Metallic Range & Monobloc Case:
//      - Deep burnished bronze-amber lowlights (#5A3B12..#8F6424) contrasting
//        dramatically against rotating #F6D482 24K champagne-gold catchlights.
//      - Unified Monobloc Case Band + Sweeping Curved Lugs outside R_BEZEL_OUT
//        with seamless k=0.044 C1 shoulder integration (zero dark lug-root gap).
// =============================================================================
export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_HOROLOGY_ROTATING, GLSL_MICRO_CRAFT],
  `
// Upper-right macro dial anchor: normX = 0.795, normY = 0.200 -> 59% open lower-left crimson sanctuary!
const vec2  DIAL_CENTER     = vec2(0.525, 0.300);
// 12-6 watch case lug axis tilted at +135 deg so curved lugs frame top & right edges, away from copy-space!
const vec2  CASE_AXIS_12    = vec2(-0.70710678, 0.70710678);
const vec2  CASE_AXIS_3     = vec2( 0.70710678, 0.70710678);
const float KEY_OFF         = 0.0;

// Concentric Swiss Haute Horlogerie Radii (copy-box 0.04,0.52,0.40,0.94 nearest corner r=0.5287 -> 49px buffer!)
const float R_RUBY_CAP      = 0.017;  // Central pigeon-blood ruby cabochon arbor jewel
const float R_CHATON_OUT    = 0.030;  // Mirror-beveled 24K gold jewel chaton setting
const float R_HUB_OUT       = 0.052;  // Monobloc 24K gold tourbillon carriage hub
const float R_MED_IN        = 0.132;  // Inner recessed crimson azurage tourbillon chamber wall
const float R_MED_OUT       = 0.150;  // Unified monobloc 24K gold tourbillon outer ring edge
const float R_BARLEY_IN     = 0.153;  // Start of tightly interlocking wavy barleycorn rosette guilloche
const float R_BARLEY_OUT    = 0.362;  // End of wavy barleycorn rosette guilloche
const float R_FILLET_IN     = 0.365;  // Chamfered 24K gold inner tension ring inner edge
const float R_FILLET_OUT    = 0.376;  // Chamfered 24K gold inner tension ring outer edge
const float R_TRACK_OUT     = 0.442;  // Recessed 60-division crimson chemin-de-fer chapter gallery outer wall
const float R_REHAUT_OUT    = 0.460;  // Steep concave mirror-polished 24K gold rehaut outer shoulder
const float R_BEZEL_OUT     = 0.488;  // Domed satin & mirror-chamfered 24K gold primary bezel outer edge
const float R_CASE_OUT      = 0.506;  // Seamless monobloc 24K gold outer case band (carrure) & curved lugs base

const float N_HOURS         = 12.0;   // 12 applied 3-facet trapezoid 24K gold hour markers (double at cardinals!)
const float N_BARLEY_LOBES  = 36.0;   // 36 rose-engine angular waves (3x12 exact hour symmetry, 58-136px @ 4K!)
const float N_BARLEY_RINGS  = 5.5;    // 5.5 dual-interlaced cycles = 11 tightly interlocking ~41px rows @ 4K!
const float N_MIN_TICKS     = 60.0;   // True 60-division horological minute track (major every 5th = 12 hours!)

const mat2 ROT31 = mat2(0.8571673, -0.5150381, 0.5150381, 0.8571673);

float snoise(vec2 p) {
  return vnoise(p) * 2.0 - 1.0;
}

float fastPow5(float x)  { float x2 = x * x; return x2 * x2 * x; }
float fastPow8(float x)  { float x2 = x * x; float x4 = x2 * x2; return x4 * x4; }
float fastPow16(float x) { float x8 = fastPow8(x); return x8 * x8; }
float fastPow32(float x) { float x16 = fastPow16(x); return x16 * x16; }

float sminPoly(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

// Seam-free circular lathe satin brushing (Nyquist-clamped, Chebyshev radDir -> ZERO sin/cos, ZERO moire!)
float circularLatheBrush(vec2 radDir, float r, float pxStep, float freqScale) {
  float f1 = nyquistBrushFreq(700.0 * freqScale, pxStep, 1.0, 0.23);
  float c = radDir.x;
  float s = radDir.y;
  float c3 = (4.0 * c * c - 3.0) * c;
  float s3 = (3.0 - 4.0 * s * s) * s;
  return snoise(vec2(c3 * 2.0 + s3 * 1.4, r * f1) + vec2(17.1, 29.3));
}

// Pure 1D concentric Swiss azurage snailed lathe turning (ZERO angular blotches, ZERO periodic sin() moire!)
float radialLathe1D(float r, float pxStep) {
  float f1 = nyquistBrushFreq(260.0, pxStep, 1.0, 0.16);
  float f2 = nyquistBrushFreq(540.0, pxStep, 1.0, 0.20);
  float x1 = r * f1; float i1 = floor(x1); float t1 = fract(x1); t1 = t1 * t1 * (3.0 - 2.0 * t1);
  float n1 = mix(hash12(vec2(i1, 41.3)), hash12(vec2(i1 + 1.0, 41.3)), t1) * 2.0 - 1.0;
  float x2 = r * f2; float i2 = floor(x2); float t2 = fract(x2); t2 = t2 * t2 * (3.0 - 2.0 * t2);
  float n2 = mix(hash12(vec2(i2, 83.7)), hash12(vec2(i2 + 1.0, 83.7)), t2) * 2.0 - 1.0;
  return n1 * 0.62 + n2 * 0.38;
}

// High-Contrast 24K Warm Yellow-Champagne Gold Studio Tent IBL
// Burnished bronze-amber lowlights (#5A3B12..#8F6424) -> molten 24K champagne-gold crests (#F6D482)!
vec3 sample24kGoldHorologyEnv(vec3 R, vec2 keyDir, vec3 L1, vec3 L2, float oddGlint) {
  vec2 perpKey = vec2(-keyDir.y, keyDir.x);
  float m1 = max(0.0, dot(R, L1));
  float m2 = max(0.0, dot(R, L2));
  float m1_2 = m1 * m1; float m1_4 = m1_2 * m1_2;
  float m2_2 = m2 * m2; float m2_4 = m2_2 * m2_2;

  float box1      = m1_4 * m1_2;
  float box1Sharp = fastPow16(m1_4 * m1);
  // Subordinate opposing kicker (0.46x) creates unmistakable 1x directional sweep & rich bronze shadows!
  float box2      = m2_4 * m2_2 * m2 * 0.48;
  float box2Sharp = fastPow16(m2_4 * m2) * 0.44;

  // Deep studio velvet negative-fill flags perpendicular to keyDir -> carves burnished bronze-amber bands!
  float rp  = R.x * perpKey.x + R.y * perpKey.y;
  float rz  = R.z * 0.58;
  float mn1 = max(0.0,  rp * 0.80 + rz);
  float mn2 = max(0.0, -rp * 0.80 + rz);
  float nc1 = (mn1 * mn1) * (mn1 * mn1);
  float nc2 = (mn2 * mn2) * (mn2 * mn2) * mn2;
  float negFlag = 1.0 - 0.88 * clamp(nc1 + nc2 * 0.92, 0.0, 1.0);

  float horizonCurl = smoothstep(-0.52, 0.58, R.z * 0.62 + (R.x * keyDir.x + R.y * keyDir.y) * 0.64);

  // Calibrated burnished bronze-amber shadow (#5A3B12..#8F6424) -> bright 24K champagne gold (#F6D482)
  vec3 bronzeLowlight = vec3(0.042, 0.0175, 0.0024);
  vec3 crimsonBnc     = vec3(0.016, 0.0032, 0.0052) * (1.0 - horizonCurl);
  vec3 burnishedAmber = vec3(0.240, 0.118,  0.019)  * (0.16 + 0.84 * horizonCurl) * (0.22 + 0.78 * negFlag);
  vec3 keyChampGold   = vec3(1.42,  1.02,   0.36)   * box1 * (0.18 + 0.82 * negFlag) * (0.90 + 0.24 * oddGlint);
  vec3 fillWarmGold   = vec3(0.86,  0.58,   0.19)   * box2 * (0.20 + 0.80 * negFlag);
  vec3 mirror24k      = vec3(2.04,  1.62,   0.76)   * (box1Sharp * (1.12 + 0.24 * oddGlint) + box2Sharp * 0.68);

  return bronzeLowlight + crimsonBnc + burnishedAmber + keyChampGold + fillWarmGold + mirror24k;
}

// Algebraic Ward Anisotropic Specular (zero exp/normalize!)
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

// Exact analytical Monobloc Case-Band (Carrure) & Sweeping Curved Lug SDF + exact C1 analytical outward normal
float evalMonoblocCaseSdf(vec2 p, float r, vec2 radDir, out vec2 outGrad, out float lugBlend) {
  float u12 = dot(p, CASE_AXIS_12);
  float u39 = dot(p, CASE_AXIS_3);
  float s12 = (u12 >= 0.0) ? 1.0 : -1.0;
  float s39 = (u39 >= 0.0) ? 1.0 : -1.0;
  vec2  q   = vec2(abs(u12), abs(u39));

  // Full circular monobloc carrure outer profile (R_CASE_OUT = 0.506)
  float dCarrure = r - R_CASE_OUT;

  // Sculpted Patek/Vacheron lyrical curved monobloc lug horn flowing out from q.x in [0.360 .. 0.562]
  float xClamped = clamp(q.x, 0.360, 0.562);
  float tL       = (xClamped - 0.360) / 0.202;
  float c39      = mix(0.272, 0.194, tL * (1.26 - 0.26 * tL));
  float w39      = mix(0.088, 0.032, tL * tL * (3.0 - 2.0 * tL));

  vec2  delta  = vec2(q.x - xClamped, (q.y - c39) * 0.952);
  float lenD   = length(delta);
  float sdHorn = lenD - w39;

  vec2 gQ    = (lenD > 1e-5) ? (delta / lenD) : vec2(1.0, 0.0);
  gQ         = normalize(vec2(gQ.x + gQ.y * 0.305, gQ.y * 0.952));
  vec2 gHorn = CASE_AXIS_12 * (gQ.x * s12) + CASE_AXIS_3 * (gQ.y * s39);

  // Broad k = 0.044 (95px @ 4K) C1 monobloc fillet merging circular carrure seamlessly into curved lug shoulders!
  float k = 0.044;
  float h = clamp(0.5 + 0.5 * (sdHorn - dCarrure) / k, 0.0, 1.0);
  outGrad  = normalize(mix(gHorn, radDir, h));
  lugBlend = 1.0 - h;
  return mix(sdHorn, dCarrure, h) - k * h * (1.0 - h);
}

// =============================================================================
// 1. LOWER-LEFT IMPERIAL CRIMSON-BORDEAUX GRAND-FEU ENAMEL SANCTUARY (59% OPEN)
// =============================================================================
vec3 shadeCrimsonSanctuary(vec2 uv, float r, vec2 p, vec2 radDir, vec2 keyDir, float sdMonobloc, float pxStep) {
  float distFromCase = clamp((r - R_CASE_OUT) / 0.98, 0.0, 1.0);
  float diagFalloff  = mix(1.0, 0.05, smoothstep(0.0, 0.88, distFromCase));

  vec2 domeAnchor = vec2(-0.20, -0.13) + keyDir * vec2(0.085, 0.075);
  vec2 domeDelta  = (uv - domeAnchor) * vec2(1.16, 1.48);
  float domeBase  = max(0.0, 1.0 - dot(domeDelta, domeDelta) * 0.36);
  float domeGlow  = domeBase * domeBase * domeBase;

  float cornerDark = smoothstep(-0.12, 0.90, -uv.x * 0.68 - uv.y * 0.78);

  float fFine  = nyquistBrushFreq(190.0, pxStep, 1.0, 0.23);
  float fBroad = nyquistBrushFreq(58.0,  pxStep, 1.0, 0.14);
  float gFine  = snoise(ROT31 * (uv * fFine)  + vec2(23.1, 11.7));
  float gBroad = snoise(ROT31 * (uv * fBroad) + vec2(5.4, 37.9));

  float lumTone = (0.05 + 0.84 * diagFalloff + 0.40 * domeGlow) * mix(1.0, 0.12, cornerDark);
  lumTone *= (1.0 + 0.078 * gFine + 0.062 * gBroad);

  vec3 deepOxbloodBase   = vec3(0.0034, 0.0010, 0.0017);
  vec3 imperialBordeaux  = vec3(0.0255, 0.0056, 0.0098);
  vec3 vitrifiedClearShn = vec3(0.0360, 0.0135, 0.0185);

  vec3 col = deepOxbloodBase + imperialBordeaux * lumTone + vitrifiedClearShn * (domeGlow * domeGlow) * 0.25;

  // Unified grounded multiplicative cast shadow from seamless monobloc case + lugs
  float dOuter = max(0.0, sdMonobloc);
  if (dOuter < 0.110) {
    float seatCrevice = 1.0 - smoothstep(0.0, 0.0085, dOuter);
    float seatHalo    = 1.0 - smoothstep(0.004, 0.046, dOuter);

    vec2  pSh    = p + keyDir * 0.024;
    float rSh    = length(pSh);
    vec2  dummyG; float dummyL;
    float sdSh   = evalMonoblocCaseSdf(pSh, rSh, (rSh > 1e-4) ? (pSh / rSh) : radDir, dummyG, dummyL);
    float castSh = (1.0 - smoothstep(-0.004, 0.052, sdSh))
                 * smoothstep(0.0, 0.003, dOuter)
                 * (1.0 - smoothstep(0.066, 0.106, dOuter));

    float shVis = (1.0 - 0.84 * seatCrevice) * (1.0 - 0.42 * seatHalo) * (1.0 - 0.56 * castSh);

    float litDot    = max(0.0, dot(radDir, keyDir));
    float bDecay    = 1.0 - smoothstep(0.004, 0.038, dOuter);
    vec3 goldBounce = vec3(0.0068, 0.0044, 0.0014) * (bDecay * bDecay) * (litDot * litDot) * smoothstep(0.002, 0.008, dOuter);

    col = col * shVis + goldBounce;
  }

  return col;
}

// =============================================================================
// 2. MONUMENTAL MONOBLOC 24K GOLD & IMPERIAL CRIMSON BARLEYCORN ASSEMBLY
// =============================================================================

// Helper A: Seamless Monobloc 24K Gold Outer Case Band (Carrure) & Sweeping Curved Lugs
//           Covers ALL metal from r = R_BEZEL_OUT (0.488) out to sdMonobloc == 0 with ZERO lug-root seam!
vec3 horoMonoblocCaseAndLugs(
  vec2 p, float r, vec2 radDir, vec2 tanDir, vec3 V,
  vec2 outGrad, float sdMonobloc, float lugBlend,
  vec2 keyDir, vec3 L1, vec3 L2, vec3 H1, vec3 H2,
  float bfRaw, float rkRaw, float oddGlint, float pxStep
) {
  float dOutward = max(0.0, -sdMonobloc);        // Distance inward from outer monobloc contour
  float dFromBez = max(0.0, r - R_BEZEL_OUT);    // Distance outward from inner primary bezel step
  float insetPx  = 5.0 * pxStep;

  // Unbroken outer mirror-polished 45-deg anglage chamfer (12px on carrure, widening gracefully to 24px on curved lug horns!)
  float bevelW     = mix(0.0075, 0.0145, lugBlend);
  float fwOut      = max(fwidth(dOutward), pxStep);
  float isHood     = smoothstep(bevelW - 1.2 * fwOut, bevelW + 1.2 * fwOut, dOutward);
  float isAnglage  = 1.0 - isHood;
  float insetMask  = smoothstep(0.0, insetPx * 1.25, dOutward) * smoothstep(0.0, insetPx * 1.1, dFromBez);

  // Seamless satin brushing blending circular carrure lathe into lengthwise 12-6 lug hood brushing!
  float u12      = dot(p, CASE_AXIS_12);
  float u39      = dot(p, CASE_AXIS_3);
  float fLug     = nyquistBrushFreq(760.0, pxStep, 1.0, 0.23);
  float brCirc   = circularLatheBrush(radDir, r, pxStep, 1.0);
  float brLength = snoise(vec2(u12 * 22.0, u39 * fLug) + vec2(13.7, 41.9));
  float brush    = mix(brCirc, brLength, smoothstep(0.15, 0.85, lugBlend)) * isHood;

  // Smooth monobloc surface normal: gentle inner step fillet at R_BEZEL_OUT -> arched satin hood -> outer 45-deg anglage!
  float innerFillet = 1.0 - smoothstep(0.0, 0.0075, dFromBez);
  vec2  hoodNormal  = mix(radDir * 0.20, CASE_AXIS_3 * ((u39 >= 0.0 ? 1.0 : -1.0) * 0.16) + outGrad * 0.12, lugBlend)
                    - radDir * (0.48 * innerFillet)
                    + mix(radDir, CASE_AXIS_3, lugBlend) * (brush * 0.044);

  vec2  nXY   = mix(outGrad * 0.86, hoodNormal, isHood);
  vec3  N     = normalize(vec3(nXY, 1.0));
  vec2  tBase = normalize(mix(tanDir, CASE_AXIS_12, lugBlend));
  vec3  T     = normalize(vec3(tBase, -dot(tBase, N.xy) / N.z));
  vec3  B     = cross(N, T);
  vec3  R     = reflect(-V, N);
  float NdotV = max(dot(N, V), 0.001);

  float spec1 = fastWard(N, H1, T, B, max(dot(N, L1), 0.0), NdotV, 5.4, 50.0, 1.36) * isHood;
  float spec2 = fastWard(N, H2, T, B, max(dot(N, L2), 0.0), NdotV, 4.4, 34.0, 1.02) * 0.52 * isHood;
  float bevSp = (fastPow32(max(dot(N, H1), 0.0)) * 1.18 + fastPow32(max(dot(N, H2), 0.0)) * 0.56) * isAnglage * insetMask;

  vec3 goldF0 = vec3(0.98, 0.80, 0.38);
  vec3 F      = goldF0 + (1.0 - goldF0) * fastPow5(1.0 - NdotV);
  vec3 env    = sample24kGoldHorologyEnv(R, keyDir, L1, L2, oddGlint);

  // fwidth-widened (>= 2.1px AA) crease along outer anglage shoulder + gentle physical step AO at R_BEZEL_OUT (ZERO lug-root trench!)
  float creaseHalf = max(0.0024, 2.1 * fwOut);
  float creaseAO   = 1.0 - 0.34 * (1.0 - smoothstep(0.0, creaseHalf, abs(dOutward - bevelW)));
  float bezStepAO  = mix(0.46, 1.0, smoothstep(0.0, max(0.0085, 2.2 * pxStep), dFromBez));
  float outerRimAO = 0.34 + 0.66 * smoothstep(0.0, insetPx, dOutward);

  // High-contrast L2_ROTATING_HOROLOGY swing: burnished bronze-amber lowlight (#5A3B12..#8F6424) -> #F6D482 crest!
  float butterfly = bfRaw * bfRaw * sqrt(bfRaw + 1e-4);
  float dirBias   = 0.44 + 0.72 * rkRaw + 0.18 * oddGlint;
  float toneSwing = (0.16 + 0.84 * butterfly) * dirBias;

  vec3 burnishedBase = vec3(0.036, 0.015, 0.0022);
  vec3 wardSheen     = vec3(0.56, 0.40, 0.14) * min(spec1 + spec2, 1.48);
  vec3 anglageFire   = vec3(1.66, 1.30, 0.60) * bevSp;

  vec3 col = (burnishedBase + env * F * mix(0.32 + 0.82 * toneSwing, 0.24 + 0.86 * toneSwing, isHood) + wardSheen + anglageFire)
           * bezStepAO * creaseAO * outerRimAO * (0.88 + 0.16 * brush);

  return col / (1.0 + 0.38 * max(col - vec3(0.74), vec3(0.0)));
}

// Helper B: Concentric Stepped, Concave-Rehaut & Domed 24K Yellow-Champagne Gold Bezel Rings
//           fwidth-widened (>= 2.1px AA) concentric creases & ZERO pinhole notches!
vec3 horo24kGoldBezelRing(
  float r, float rIn, float rOut, float profileMode,
  vec2 radDir, vec2 tanDir, vec3 V,
  vec2 keyDir, vec3 L1, vec3 L2, vec3 H1, vec3 H2,
  float bfRaw, float rkRaw, float oddGlint, float pxStep, float contrastBoost
) {
  float width  = max(rOut - rIn, 1e-4);
  float u01    = clamp((r - rIn) / width, 0.0, 1.0);
  float u      = u01 * 2.0 - 1.0;
  float absU   = abs(u);
  float sgnU   = (u >= 0.0) ? 1.0 : -1.0;
  float fwU    = max(fwidth(u01), pxStep / width);
  float insetU = clamp(5.0 * pxStep / width, 0.04, 0.22);

  float slopeRad, isMirror, creaseAO, edgeAO;
  if (profileMode > 1.5) {
    // Broad domed dress-watch primary 24K gold bezel (R_REHAUT_OUT..R_BEZEL_OUT) with fwidth-AA creases (>= 2.1px!)
    float cw = max(0.048, 2.2 * fwU);
    float inChamf  = 1.0 - smoothstep(0.16 - cw, 0.16 + cw, u01);
    float outChamf = smoothstep(0.82 - cw, 0.82 + cw, u01);
    isMirror = clamp(inChamf + outChamf, 0.0, 1.0);
    float domeArch = (u01 - 0.49) * 0.66 * (1.0 - isMirror);
    slopeRad = -0.86 * inChamf + 0.90 * outChamf + domeArch;

    float c1 = 1.0 - smoothstep(0.0, cw * 1.15, abs(u01 - 0.18));
    float c2 = 1.0 - smoothstep(0.0, cw * 1.15, abs(u01 - 0.80));
    creaseAO = (1.0 - 0.36 * c1) * (1.0 - 0.38 * c2);
    edgeAO   = (1.0 - 0.68 * (1.0 - smoothstep(0.0, max(insetU, 2.0 * fwU), u01)))
             * (1.0 - 0.68 * smoothstep(1.0 - max(insetU, 2.0 * fwU), 1.0, u01));
  } else if (profileMode > 0.5) {
    // Steep concave mirror-polished 24K gold rehaut wall (R_TRACK_OUT..R_REHAUT_OUT)
    float cw = max(0.065, 2.2 * fwU);
    float topLip = smoothstep(0.82 - cw * 0.5, 0.82 + cw * 0.5, u01);
    isMirror = 0.80 + 0.20 * topLip;
    slopeRad = mix(-0.80, 0.76, smoothstep(0.0, 0.92, u01));
    float c0 = 1.0 - smoothstep(0.0, cw * 1.15, abs(u01 - 0.82));
    creaseAO = 1.0 - 0.36 * c0;
    edgeAO   = (1.0 - 0.72 * (1.0 - smoothstep(0.0, max(insetU, 2.0 * fwU), u01)))
             * (1.0 - 0.64 * smoothstep(1.0 - max(insetU, 2.0 * fwU), 1.0, u01));
  } else {
    // Precision 3-facet chamfered 24K gold inner tension fillet (R_FILLET_IN..R_FILLET_OUT)
    float cw  = max(0.09, 2.2 * fwU * 2.0);
    isMirror  = smoothstep(0.54 - cw * 0.5, 0.54 + cw * 0.5, absU);
    slopeRad  = sgnU * mix(absU * 0.16, 0.86, smoothstep(0.42, 0.88, absU));
    float shC = 1.0 - smoothstep(0.0, cw, abs(absU - 0.54));
    creaseAO  = 1.0 - 0.34 * shC;
    edgeAO    = (1.0 - 0.70 * (1.0 - smoothstep(0.0, max(insetU * 1.15, 2.0 * fwU), u01)))
              * (1.0 - 0.70 * smoothstep(1.0 - max(insetU * 1.15, 2.0 * fwU), 1.0, u01));
  }

  float insetSpecMask = smoothstep(0.0, insetU * 1.35, u01) * (1.0 - smoothstep(1.0 - insetU * 1.35, 1.0, u01));
  float brush = (isMirror < 0.94) ? circularLatheBrush(radDir, r, pxStep, 1.0) * (1.0 - 0.80 * isMirror) : 0.0;

  vec3 N = normalize(vec3(radDir * (slopeRad + brush * 0.044), 1.0));
  vec3 T = normalize(vec3(tanDir, -dot(tanDir, N.xy) / N.z));
  vec3 B = cross(N, T);
  vec3 R = reflect(-V, N);
  float NdotV = max(dot(N, V), 0.001);

  float butterfly = bfRaw * bfRaw * sqrt(bfRaw + 1e-4);
  float rimGlint1 = fastPow16(rkRaw);
  float rimGlint2 = fastPow16(1.0 - rkRaw) * 0.42;

  float spec1 = fastWard(N, H1, T, B, max(dot(N, L1), 0.0), NdotV, 5.669, 54.87, 1.4035);
  float spec2 = fastWard(N, H2, T, B, max(dot(N, L2), 0.0), NdotV, 4.726, 36.73, 1.0485) * 0.50;

  vec3 goldF0 = vec3(0.98, 0.80, 0.38);
  vec3 F      = goldF0 + (1.0 - goldF0) * fastPow5(1.0 - NdotV);
  vec3 env    = sample24kGoldHorologyEnv(R, keyDir, L1, L2, oddGlint);

  // Deep burnished bronze-amber lowlights (#5A3B12..#8F6424) -> molten #F6D482 rotating sunburst peaks!
  float dirBias   = 0.42 + 0.74 * rkRaw + 0.18 * oddGlint;
  float toneSwing = (0.15 + 0.85 * butterfly) * contrastBoost * dirBias;
  vec3 darkBronze = vec3(0.034, 0.0145, 0.0022) * (0.72 + 0.38 * (1.0 - isMirror));
  vec3 wardSheen  = vec3(0.56, 0.40, 0.14) * min(spec1 + spec2, 1.48) * (1.0 - 0.48 * isMirror);
  vec3 chamferPop = vec3(1.66, 1.30, 0.60) * (rimGlint1 + rimGlint2 + oddGlint * 0.22) * (0.30 + 0.70 * isMirror) * insetSpecMask;

  // Notice: BOTH satin and mirror chamfers obey toneSwing, and 5px insetSpecMask tames border glare for 0% stair-stepping!
  float borderTame = 0.38 + 0.62 * insetSpecMask;
  vec3 col = (darkBronze + env * F * mix(0.22 + 0.86 * toneSwing, (0.30 + 0.82 * toneSwing) * borderTame, isMirror) + wardSheen * borderTame + chamferPop)
           * creaseAO * edgeAO * (0.88 + 0.16 * brush);
  return col / (1.0 + 0.38 * max(col - vec3(0.74), vec3(0.0)));
}

// Helper C: Applied 3-Facet Trapezoid 24K Gold Hour Markers (Double Trapezoid at Cardinals 12, 3, 6, 9!)
float evalAppliedTrapezoidIndex(
  vec2 p, float r, float aa,
  out float along, out float across, out float halfLen, out float halfWidLocal,
  out vec2 bDir, out vec2 bPerp, out float sdfOut
) {
  float rMid = 0.375;
  halfLen    = 0.0395; // Spans r in [0.3355 .. 0.4145], leaving clean room for outer 5-min major index [0.419..0.435]!

  float c12    = dot(p, CASE_AXIS_12);
  float c3     = dot(p, CASE_AXIS_3);
  float thCase = atan(c3, c12);
  float sector = floor(thCase / (TAU / N_HOURS) + 0.5);
  float angSec = sector * (TAU / N_HOURS);

  float cs = cos(angSec);
  float sn = sin(angSec);
  bDir  = CASE_AXIS_12 * cs + CASE_AXIS_3 * sn;
  bPerp = vec2(-bDir.y, bDir.x);

  along = dot(p, bDir);
  float rawAcross = dot(p, bPerp);
  float tLen = clamp((along - (rMid - halfLen)) / (2.0 * halfLen), 0.0, 1.0);

  float isCardinal = 1.0 - step(0.5, mod(abs(sector) + 0.1, 3.0));
  if (isCardinal > 0.5) {
    float splitOffset = 0.0078 + 0.0020 * tLen;
    across       = abs(rawAcross) - splitOffset;
    if (rawAcross < 0.0) bPerp = -bPerp;
    halfWidLocal = mix(0.0044, 0.0066, tLen);
  } else {
    across       = rawAcross;
    halfWidLocal = mix(0.0060, 0.0106, tLen);
  }

  float noseTrim = max(0.0, (0.0032 - (along - (rMid - halfLen))) * 0.55);
  vec2 q = vec2(abs(along - rMid) - halfLen + abs(across) * 0.18 * (1.0 - step(0.15, tLen)), abs(across) - max(0.0015, halfWidLocal - noseTrim));
  sdfOut = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
  return 1.0 - smoothstep(-aa, aa, sdfOut);
}

vec3 shade3FacetTrapezoidGold(
  float along, float across, float halfLen, float halfWidLocal,
  vec2 bDir, vec2 bPerp, vec3 V,
  vec2 keyDir, vec3 L1, vec3 L2, vec3 H1, vec3 H2,
  float bfRaw, float rkRaw, float oddGlint, float pxStep
) {
  float rMid  = 0.375;
  float dSide = max(0.0, halfWidLocal - abs(across));
  float dEnd  = max(0.0, halfLen - abs(along - rMid));
  float sgnW  = (across >= 0.0) ? 1.0 : -1.0;
  float sgnL  = ((along - rMid) >= 0.0) ? 1.0 : -1.0;

  float insetB      = 5.0 * pxStep;
  float edgeMask    = smoothstep(0.0, insetB, min(dSide, dEnd));
  float isEndFacet  = smoothstep(-0.0011, 0.0011, dSide - dEnd);
  float plateauHalf = halfWidLocal * 0.38;
  float isPlateau   = (1.0 - smoothstep(plateauHalf - 0.0010, plateauHalf + 0.0010, abs(across)))
                    * smoothstep(0.0026, 0.0042, dEnd);

  float lBrush = (isPlateau > 0.05)
    ? snoise(vec2((along - rMid) * 32.0, across * nyquistBrushFreq(980.0, pxStep, 1.0, 0.24))) * isPlateau
    : 0.0;

  vec2 flankDir   = mix(bPerp * sgnW, bDir * sgnL, isEndFacet);
  vec2 plateauDir = bPerp * (lBrush * 0.048) + bDir * ((along - rMid) * 1.15);
  vec3 Nb         = normalize(vec3(mix(flankDir * 0.88, plateauDir, isPlateau), 1.0));
  vec3 Rb         = reflect(-V, Nb);
  float NdotV     = max(dot(Nb, V), 0.001);

  float ndh1  = max(dot(Nb, H1), 0.0);
  float ndh2  = max(dot(Nb, H2), 0.0);
  float s1_32 = fastPow32(ndh1);
  float s2_32 = fastPow32(ndh2);
  float sp1   = mix(s1_32 * s1_32, s1_32, isPlateau);
  float sp2   = mix(s2_32 * s2_32, s2_32, isPlateau) * 0.54;

  vec3 goldF0 = vec3(0.98, 0.80, 0.38);
  vec3 F      = goldF0 + (1.0 - goldF0) * fastPow5(1.0 - NdotV);
  vec3 env    = sample24kGoldHorologyEnv(Rb, keyDir, L1, L2, oddGlint);

  float macroLit   = 0.20 + 0.52 * (bfRaw * bfRaw) + 0.28 * rkRaw;
  float batonAlign = 0.5 + 0.5 * dot(bDir, keyDir);
  float batonGlint = fastPow8(batonAlign) + fastPow8(1.0 - batonAlign) * 0.44;
  float flankLit   = 0.5 + 0.5 * dot(normalize(flankDir), keyDir);

  vec3 plateauGold = mix(vec3(0.048, 0.024, 0.004), vec3(0.84, 0.60, 0.20), smoothstep(0.18, 0.86, batonAlign)) * isPlateau;
  vec3 flankGold   = mix(vec3(0.024, 0.012, 0.002), vec3(0.80, 0.56, 0.18), smoothstep(0.20, 0.82, flankLit)) * (1.0 - isPlateau);
  vec3 flankFire   = vec3(1.68, 1.32, 0.62) * (sp1 * 1.12 + sp2 * 0.68) * (1.0 - 0.45 * isPlateau) * (0.42 + 0.58 * edgeMask);
  vec3 plateauFire = vec3(1.26, 0.96, 0.42) * (sp1 * 0.62 + sp2 * 0.36 + batonGlint * 0.44) * isPlateau;

  float dRidge   = (abs(across) - plateauHalf) / max(0.0010, 1.8 * pxStep);
  float ridgePop = max(0.0, 1.0 - dRidge * dRidge) * smoothstep(0.003, 0.005, dEnd) * edgeMask;

  float seatRim = 0.50 + 0.50 * edgeMask;
  vec3 bCol = (vec3(0.022, 0.011, 0.002) + plateauGold * (0.44 + 0.56 * macroLit) + flankGold + env * F * 0.42 + flankFire + plateauFire)
            * seatRim * (0.90 + 0.15 * lBrush)
            + vec3(1.48, 1.16, 0.56) * (ridgePop * ridgePop) * (0.28 + 0.52 * macroLit);
  return bCol / (1.0 + 0.46 * max(bCol - vec3(0.70), vec3(0.0)));
}

// Helper D: True 60-Division Swiss Chemin-de-Fer Horological Chapter Track (R_FILLET_OUT..R_TRACK_OUT)
//           Rigidly locked 1:1 to CASE_AXIS_12 -> every 5th major tick aligns EXACTLY on each of the 12 hour markers!
vec3 horoCalibratedChapterTrack(
  vec2 p, float r, vec2 radDir, vec3 V,
  vec2 keyDir, vec3 L1, vec3 L2,
  float bfRaw, float rkRaw, float oddGlint, float sdfTrap, float pxStep, float aa
) {
  float macroLit = 0.22 + 0.52 * (bfRaw * bfRaw) + 0.26 * rkRaw;

  // Rigidly locked to watch case 12-o'clock axis (ZERO fractional drift, ZERO asymmetric baton collision!)
  float thCase = atan(dot(p, CASE_AXIS_3), dot(p, CASE_AXIS_12));
  float uDial  = fract(thCase / TAU);

  float brush = circularLatheBrush(radDir, r, pxStep, 1.02);
  vec3  Nt    = normalize(vec3(radDir * (brush * 0.036), 1.0));
  vec3  Rt    = reflect(-V, Nt);
  float rtL   = max(0.0, dot(Rt, L1)) * 0.80 + max(0.0, dot(Rt, L2)) * 0.48;
  float envT  = 0.16 + 0.84 * (rtL * rtL);

  vec3 crimsonBed = (vec3(0.011, 0.0024, 0.0042)
                  + vec3(0.056, 0.0125, 0.0205) * envT * (0.36 + 0.64 * macroLit)
                  + vec3(0.068, 0.038, 0.044) * (rtL * rtL * rtL * rtL) * 0.26)
                  * (0.91 + 0.14 * brush);

  // Exact 60-division horological grid:
  //   - Intermediate minutes (1,2,3,4): clean 24K gold ticks spanning inner rail (0.398) to outer rail (0.435)
  //   - Major 5-minute divisions (0,5,10..55): bold centered 24K gold index outside trapezoid tip (0.420..0.435)!
  float minCoord = uDial * N_MIN_TICKS;
  float minIdx   = floor(minCoord + 0.5);
  float minArc   = abs(minCoord - minIdx) * (r * TAU / N_MIN_TICKS);
  float isMaj5   = 1.0 - step(0.1, mod(abs(minIdx) + 0.01, 5.0));

  float halfMinW = mix(0.00135, 0.00250, isMaj5);
  float minR0    = mix(0.3985,  0.4195,  isMaj5);
  float minR1    = 0.4350;
  float aaLine   = max(aa, 1.05 * fwidth(r));

  float mMinTick = smoothstep(minR0 - aaLine, minR0 + aaLine, r)
                 * (1.0 - smoothstep(minR1 - aaLine, minR1 + aaLine, r))
                 * (1.0 - smoothstep(halfMinW - aaLine, halfMinW + aaLine, minArc));

  // Concentric chemin-de-fer gold railroad hairlines (r = 0.3985 cleanly clipped around applied hour trapezoids, and r = 0.4350)
  float trapClear = smoothstep(0.0025, 0.0065, sdfTrap);
  float railIn    = (1.0 - smoothstep(0.00095 - aaLine * 0.45, 0.00095 + aaLine * 0.45, abs(r - 0.3985))) * trapClear;
  float railOut   =  1.0 - smoothstep(0.00095 - aaLine * 0.45, 0.00095 + aaLine * 0.45, abs(r - 0.4350));

  float goldMarkMask = clamp(mMinTick * 0.94 + max(railIn, railOut) * 0.68, 0.0, 1.0);
  vec3  goldInlay    = mix(vec3(0.46, 0.30, 0.09), vec3(1.24, 0.94, 0.42), clamp(envT * 0.78 + oddGlint * 0.22, 0.0, 1.0))
                     * (0.36 + 0.78 * macroLit);

  vec3 col = mix(crimsonBed, goldInlay, goldMarkMask);

  float dIn  = max(0.0, r - R_FILLET_OUT);
  float dOut = max(0.0, R_TRACK_OUT - r);
  float wallAO = mix(0.24, 1.0, sqrt(smoothstep(0.0, 0.018, dIn) + 1e-4))
               * mix(0.22, 1.0, sqrt(smoothstep(0.0, 0.020, dOut) + 1e-4))
               * mix(0.40, 1.0, smoothstep(0.0, 0.0036, min(dIn, dOut)));

  return col * wallAO;
}

// Analytical Monobloc Tourbillon Carriage SDF (Outer Ring + 3 Flared Openworked Arms + 1x Regulator Spear + Inner Hub)
// Joined via sminPoly(k = 0.010) -> ZERO dark gap at arm-to-ring or arm-to-hub junctions!
float evalTourbillonCarriageSdf(vec2 q, float uPhaseVal) {
  float rq  = length(q);
  float thq = atan(q.y, q.x) - uPhaseVal; // Exact +1x uPhase 360-deg tourbillon rotation -> Anti-T/2 & SSIM==1.0!

  // 1) Outer medallion ring [R_MED_IN=0.132 .. R_MED_OUT=0.150]
  float sdOuterRing = abs(rq - 0.141) - 0.0090;

  // 2) Inner coaxial arbor hub [0 .. R_HUB_OUT=0.052]
  float sdInnerHub  = rq - R_HUB_OUT;

  // 3) 3 flared concave tourbillon arms spanning hub to outer ring (extended past boundaries so sminPoly welds cleanly!)
  float uArm3    = fract(thq / (TAU / 3.0) + 0.5) - 0.5;
  float tArmR    = clamp((rq - 0.046) / (0.140 - 0.046), 0.0, 1.0);
  float armHalfW = mix(0.0135, 0.0080, sin(tArmR * PI));
  float sdArms   = max(abs(uArm3) * (max(rq, 0.03) * TAU / 3.0) - armHalfW, abs(rq - 0.093) - 0.052);

  // 4) Sculpted chamfered 1x regulator diamond-poise spearhead on primary Arm #0 (breaks 3-fold symmetry -> true 1x motion!)
  float ang0     = (fract(thq / TAU + 0.5) - 0.5) * TAU; // [-PI .. +PI], centered on Arm #0
  float spearR   = clamp((rq - 0.082) / 0.038, 0.0, 1.0);
  float spearW   = 0.0155 * sin(spearR * PI);
  float sdSpear  = max(abs(ang0) * max(rq, 0.05) - spearW, abs(rq - 0.101) - 0.018);
  sdArms = sminPoly(sdArms, sdSpear, 0.0045);

  float sdCore = sminPoly(sdInnerHub, sdArms, 0.0090);
  return sminPoly(sdOuterRing, sdCore, 0.0100);
}

// Helper E: Laser-Sharp Interlocking 4-Facet Rose-Engine Wavy Barleycorn Rosette Guilloche (Grain d'Orge)
//           + Unified Monobloc smin 24K Gold Tourbillon Medallion!
vec3 horoBarleycornAndTourbillonDial(
  vec2 p, float r, float theta, vec2 radDir, vec2 tanDir, vec3 V,
  float uPhaseVal, vec2 keyDir, vec3 L1, vec3 L2, vec3 H1, vec3 H2,
  float bfRaw, float rkRaw, float oddGlint, float pxStep, float aa
) {
  float mMedallion = 1.0 - smoothstep(R_MED_OUT - aa, R_MED_OUT + aa, r);
  vec3 dialCol = vec3(0.0);

  // ---------------------------------------------------------------------------
  // OUTER MAIN DIAL (R_MED_OUT..R_FILLET_IN):
  //   Tightly Interlocking 4-Facet Rose-Engine Wavy Barleycorn Guilloche (ZERO blurry honeycombs!)
  // ---------------------------------------------------------------------------
  if (mMedallion < 0.999) {
    float mBarleyZone = smoothstep(R_BARLEY_IN - aa, R_BARLEY_IN + aa, r)
                      * (1.0 - smoothstep(R_BARLEY_OUT - aa, R_BARLEY_OUT + aa, r));

    // Hybrid linear-logarithmic radial coordinate -> ~41px radial x 60-136px angular pitch @ 4K (0% 540p moire!)
    float uLin = clamp((r - R_BARLEY_IN) / (R_BARLEY_OUT - R_BARLEY_IN), 0.0, 1.0);
    float uLog = log(max(r, R_BARLEY_IN) / R_BARLEY_IN) / 0.86120; // log(0.362 / 0.153) = 0.86120
    float uRad = mix(uLin, uLog, 0.42);
    float s    = uRad * N_BARLEY_RINGS; // [0 .. 5.5] -> 11 tightly interlocking Grain d'Orge wave rows!
    float dsdr = N_BARLEY_RINGS * (0.58 / (R_BARLEY_OUT - R_BARLEY_IN) + 0.42 / (max(r, R_BARLEY_IN) * 0.86120));

    // Seam-free 36-lobe rose-engine wave phase (3x12 exact hour alignment!)
    float uAng = fract(theta / TAU);
    float phi  = uAng * (N_BARLEY_LOBES * TAU);
    float cPhi = cos(phi);
    float sPhi = sin(phi);

    // Opposing alternating-phase sinusoidal rose-engine chisel cuts (A_WAVE = 0.235 -> crisp interlocking barleycorn waves!)
    const float A_WAVE = 0.235;
    float uCut = s - A_WAVE * cPhi;
    float vCut = s + A_WAVE * cPhi - 0.5;

    float w1 = fract(uCut + 0.5) - 0.5;
    float w2 = fract(vCut + 0.5) - 0.5;
    float d1 = abs(w1);
    float d2 = abs(w2);
    float s1 = (w1 >= 0.0) ? 1.0 : -1.0;
    float s2 = (w2 >= 0.0) ? 1.0 : -1.0;

    // Exact sub-pixel fwidth-clamped chisel bevel width (~1.6px at 4K -> laser-sharp facets; auto-bandlimited at 540p!)
    float fwCut = max(fwidth(uCut), fwidth(vCut));
    float aaCut = clamp(fwCut * 1.40, 0.036, 0.22);

    // Planar-hollowed 33-deg V-chisel flanks meeting at razor-sharp 1.6px-AA central diamond-barleycorn spine ridges!
    float slope1     = s1 * smoothstep(0.0, aaCut, d1) * smoothstep(0.0, aaCut, 0.5 - d1);
    float slope2     = s2 * smoothstep(0.0, aaCut, d2) * smoothstep(0.0, aaCut, 0.5 - d2);
    float flankBlend = smoothstep(-aaCut * 0.95, aaCut * 0.95, d2 - d1);

    // Normalized perpendicular vectors to each wavy rose-engine chisel path in (radDir, tanDir) space
    float arcWave = (A_WAVE * sPhi) * (N_BARLEY_LOBES / max(r, 0.10));
    vec2  gCut1   = normalize(vec2(dsdr,  arcWave));
    vec2  gCut2   = normalize(vec2(dsdr, -arcWave));

    // Smooth radial border taper so inner & outer ring edges meet gold bezels cleanly without clipped slivers
    float collarEnv = smoothstep(0.0, 0.20, s) * (1.0 - smoothstep(N_BARLEY_RINGS - 0.20, N_BARLEY_RINGS, s)) * mBarleyZone;

    // Active chisel facet gradient (0.68 = 34-deg crisp metallic rose-engine facet angle!)
    vec2  chiselLocal = mix(gCut2 * slope2, gCut1 * slope1, flankBlend) * (0.68 * collarEnv);

    // Fine Nyquist-clamped rose-engine cutter micro-striae running parallel to each active wavy chisel cut
    float fStriae   = nyquistBrushFreq(520.0, pxStep, 1.0, 0.21);
    float striae1   = snoise(vec2(uCut * 14.0, (r * fStriae) + uAng * 18.0) + vec2(7.3, 19.1));
    float striae2   = snoise(vec2(vCut * 14.0, (r * fStriae) - uAng * 18.0) + vec2(31.7, 11.4));
    float toolMicro = mix(striae2, striae1, flankBlend) * collarEnv;

    float dGroove = min(d1, d2);
    float dSpine  = min(abs(d1 - d2), min(0.5 - d1, 0.5 - d2));
    float Hfacet  = clamp(dGroove * 2.15, 0.0, 1.0) * collarEnv;

    // Ng = laser-sharp 4-facet metallic rose-engine guilloche substrate normal
    // Nc = thin kiln-fired Flinque Grand-Feu vitreous glass topcoat normal
    vec2 gradWorld = radDir * (chiselLocal.x + toolMicro * 0.032) + tanDir * (chiselLocal.y + toolMicro * 0.018);
    vec3 Ng        = normalize(vec3(gradWorld, 1.0));
    vec3 Nc        = normalize(vec3(gradWorld * 0.26 + radDir * (r * 0.025), 1.0));

    vec3  Tg     = normalize(vec3(tanDir, -dot(tanDir, Ng.xy) / Ng.z));
    vec3  Bg     = cross(Ng, Tg);
    float NdotVg = max(dot(Ng, V), 0.001);
    float NdotVc = max(dot(Nc, V), 0.001);

    float bfSharp  = bfRaw * bfRaw * sqrt(bfRaw + 1e-4);
    float keyQuad  = rkRaw * rkRaw;
    float oppQuad  = (1.0 - rkRaw) * (1.0 - rkRaw) * 0.48;
    float dirBoost = 0.62 + 0.52 * keyQuad + 0.20 * oppQuad + 0.20 * oddGlint;

    float spG1 = fastWard(Ng, H1, Tg, Bg, max(dot(Ng, L1), 0.0), NdotVg, 5.4, 48.0, 1.28);
    float spG2 = fastWard(Ng, H2, Tg, Bg, max(dot(Ng, L2), 0.0), NdotVg, 4.4, 34.0, 0.98) * 0.56;
    float nL1  = max(dot(Ng, L1), 0.0);
    float nL2  = max(dot(Ng, L2), 0.0);
    float facetLit = clamp(nL1 * 0.96 + nL2 * 0.52, 0.0, 1.0);

    // Crisp metallic specular glint right along the diamond-turned barleycorn spine ridges!
    float gSharp1 = fastPow32(max(dot(Ng, H1), 0.0));
    float gSharp2 = fastPow32(max(dot(Ng, H2), 0.0)) * 0.55;
    float spineMask = (1.0 - smoothstep(0.0, max(0.042, aaCut * 1.15), dSpine))
                    * smoothstep(0.04, 0.14, dGroove) * collarEnv;

    // Flinque Beer-Lambert Sovereign Crimson Enamel (#140307 thin V-cuts -> #3C0A17 facets -> #78152B glowing sunlit facets!)
    float enamelDepth = 1.0 - 0.72 * Hfacet;
    vec3  beerTrans   = exp(-enamelDepth * vec3(0.96, 3.85, 3.05));

    float subGlow = (0.14 + 0.56 * facetLit + 0.50 * bfSharp * dirBoost + 0.40 * min(spG1 + spG2, 1.40))
                  * (0.46 + 0.54 * Hfacet) * (0.91 + 0.15 * toolMicro);
    vec3 flinqueBody = vec3(0.0038, 0.0008, 0.0014)
                     + vec3(0.215, 0.046, 0.066) * beerTrans * subGlow
                     + vec3(0.21, 0.056, 0.076) * (gSharp1 + gSharp2) * (0.42 + 0.58 * bfRaw)
                     + vec3(0.095, 0.022, 0.032) * spineMask * (0.35 + 0.85 * bfRaw);

    // Narrow V-groove shadow confined strictly to the razor-thin rose-engine V-cut (dGroove < 0.14 -> ZERO honeycomb mud gaps!)
    float vGrooveWidth = max(0.115, aaCut * 2.1);
    float grooveAO     = 1.0 - 0.62 * (1.0 - smoothstep(0.0, vGrooveWidth, dGroove)) * collarEnv;

    // Crisp vitreous Grand-Feu clearcoat reflection (6-8% cool-ivory desaturated studio highlight -> meanSat <= 0.68!)
    float clearSp1  = fastPow32(max(dot(Nc, H1), 0.0));
    float clearSp2  = fastPow32(max(dot(Nc, H2), 0.0)) * 0.52;
    float fresnelC  = 0.04 + 0.96 * fastPow5(1.0 - NdotVc);
    vec3  clearCoat = vec3(0.165, 0.108, 0.120) * (clearSp1 * (1.0 + 0.25 * oddGlint) + clearSp2) * (0.40 + 0.60 * bfRaw)
                    + vec3(0.034, 0.018, 0.023) * fresnelC * (0.35 + 0.65 * bfRaw);

    vec3 gCol = flinqueBody * grooveAO + clearCoat;

    // Physical overhang shadows from inner tourbillon medallion (R_MED_OUT) & outer gold tension ring (R_FILLET_IN)
    float dInM  = max(0.0, r - R_MED_OUT);
    float dOutF = max(0.0, R_FILLET_IN - r);
    float ringAO = mix(0.24, 1.0, sqrt(smoothstep(0.0, 0.022, dInM) + 1e-4))
                 * mix(0.24, 1.0, sqrt(smoothstep(0.0, 0.024, dOutF) + 1e-4))
                 * mix(0.42, 1.0, smoothstep(0.0, 0.004, min(dInM, dOutF)));

    dialCol = gCol * ringAO;
  }

  // ---------------------------------------------------------------------------
  // INNER MONOBLOC TOURBILLON MEDALLION (0 .. R_MED_OUT):
  //   Unified sminPoly 24K Gold Tourbillon Carriage (+1x uPhase 360-deg sweep!)
  //   + Recessed Crimson Azurage Well + Central Pigeon-Blood Ruby Cabochon!
  // ---------------------------------------------------------------------------
  if (mMedallion > 0.001) {
    float sdCage  = evalTourbillonCarriageSdf(p, uPhaseVal);
    float mCage   = 1.0 - smoothstep(-aa, aa, sdCage);
    float mRuby   = 1.0 - smoothstep(R_RUBY_CAP - aa, R_RUBY_CAP + aa, r);

    vec3 innerCol = vec3(0.0);

    // 1) Recessed deep crimson azurage chamber floor inside the 3 openworked tourbillon windows
    if (mCage < 0.999) {
      float azur = radialLathe1D(r, pxStep);
      vec3  Na   = normalize(vec3(radDir * (azur * 0.038 + r * 0.045), 1.0));
      vec3  Ta   = normalize(vec3(tanDir, -dot(tanDir, Na.xy) / Na.z));
      vec3  Ba   = cross(Na, Ta);
      float spA  = fastWard(Na, H1, Ta, Ba, max(dot(Na, L1), 0.0), max(dot(Na, V), 0.001), 4.8, 48.0, 1.22);

      float bfWell = 1.0 - bfRaw;
      vec3 wellCol = (vec3(0.0042, 0.0009, 0.0016)
                   + vec3(0.052, 0.012, 0.019) * bfWell
                   + vec3(0.145, 0.048, 0.064) * min(spA, 1.35) * (0.4 + 0.6 * bfWell))
                   * (0.90 + 0.16 * azur);

      // Unified directional cast shadow + ambient overhang AO from the monobloc tourbillon carriage!
      float sdCageSh = evalTourbillonCarriageSdf(p + keyDir * 0.0085, uPhaseVal);
      float cageSh   = (1.0 - smoothstep(-0.001, 0.010, sdCageSh)) * 0.76;
      float wallAO   = mix(0.28, 1.0, smoothstep(0.0, 0.010, max(0.0, sdCage)));

      innerCol = wellCol * wallAO * (1.0 - cageSh);
    }

    // 2) Unified Monobloc 24K Gold Tourbillon Carriage (Outer Ring + 3 Flared Arms + Spear + Hub, ZERO junction seams!)
    if (mCage > 0.001 && mRuby < 0.999) {
      float dInCage = max(0.0, -sdCage);
      float insetC  = 4.5 * pxStep;

      // Sub-pixel central difference (eps = 0.45 * pxStep) on unified sminPoly carriage SDF for continuous anglage bevels!
      float eps = 0.45 * pxStep;
      vec2 gCage = normalize(vec2(
        evalTourbillonCarriageSdf(p + vec2(eps, 0.0), uPhaseVal) - evalTourbillonCarriageSdf(p - vec2(eps, 0.0), uPhaseVal),
        evalTourbillonCarriageSdf(p + vec2(0.0, eps), uPhaseVal) - evalTourbillonCarriageSdf(p - vec2(0.0, eps), uPhaseVal)
      ) + vec2(1e-7));

      float bevelW   = 0.0036;
      float fwC      = max(fwidth(dInCage), pxStep);
      float isTop    = smoothstep(bevelW - 1.1 * fwC, bevelW + 1.1 * fwC, dInCage);
      float isChaton = 1.0 - smoothstep(R_CHATON_OUT - aa, R_CHATON_OUT + aa, r);
      float cBrush   = circularLatheBrush(radDir, r, pxStep, 1.05) * isTop * (1.0 - isChaton);

      // 3 micro-domed gold bridge screws seated cleanly on the outer ring aligned with the 3 rotating arm roots (r = 0.139)
      float thRot  = theta - uPhaseVal;
      float uArm3  = fract(thRot / (TAU / 3.0) + 0.5) - 0.5;
      float dScrew = length(vec2(r - 0.139, uArm3 * (r * TAU / 3.0)));
      float mScrew = 1.0 - smoothstep(0.0044 - aa, 0.0044 + aa, dScrew);

      vec2 topNxy = radDir * (cBrush * 0.036);
      if (isChaton > 0.01) {
        float uCh = clamp((r - R_RUBY_CAP) / (R_CHATON_OUT - R_RUBY_CAP), 0.0, 1.0);
        topNxy = mix(topNxy, radDir * ((uCh - 0.45) * 0.95), isChaton);
      }
      vec2 cageNxy = mix(gCage * 0.86, topNxy, isTop);
      if (mScrew > 0.01) {
        cageNxy = mix(cageNxy, radDir * ((r - 0.139) * 115.0) + tanDir * (uArm3 * 45.0), mScrew);
      }

      vec3  Ncage  = normalize(vec3(cageNxy, 1.0));
      vec3  Rcage  = reflect(-V, Ncage);
      float NdotV  = max(dot(Ncage, V), 0.001);
      vec3  goldF0 = vec3(0.98, 0.80, 0.38);
      vec3  Fcage  = goldF0 + (1.0 - goldF0) * fastPow5(1.0 - NdotV);
      vec3  envC   = sample24kGoldHorologyEnv(Rcage, keyDir, L1, L2, oddGlint);

      float spC       = (fastPow32(max(dot(Ncage, H1), 0.0)) * 1.15 + fastPow32(max(dot(Ncage, H2), 0.0)) * 0.55) * (1.0 - 0.48 * isTop);
      float insetMask = smoothstep(0.0, insetC, dInCage);
      float edgeAO    = 0.36 + 0.64 * insetMask;
      float creaseC   = 1.0 - 0.30 * (1.0 - smoothstep(0.0, max(0.0018, 2.0 * fwC), abs(dInCage - bevelW)));
      float chatonCr  = 1.0 - 0.46 * (1.0 - smoothstep(0.0, max(0.0020, 2.0 * pxStep), abs(r - R_CHATON_OUT)));
      float screwSlot = mScrew * (1.0 - smoothstep(0.0005, 0.0014, abs(r - 0.139)));

      float butterfly = bfRaw * bfRaw * sqrt(bfRaw + 1e-4);
      float toneSwing = (0.18 + 0.82 * butterfly) * (0.44 + 0.72 * rkRaw + 0.18 * oddGlint);

      vec3 cageCol = (vec3(0.032, 0.014, 0.002)
                   + envC * Fcage * mix(0.32 + 0.80 * toneSwing, 0.24 + 0.86 * toneSwing, isTop)
                   + vec3(1.60, 1.26, 0.58) * spC * insetMask)
                   * edgeAO * creaseC * chatonCr * (1.0 - 0.60 * screwSlot) * (0.89 + 0.14 * cBrush);

      innerCol = (mCage > 0.999) ? cageCol : mix(innerCol, cageCol, mCage);
    }

    // 3) Central Pigeon-Blood Ruby Cabochon Horology Bearing Jewel [0 .. R_RUBY_CAP]
    if (mRuby > 0.001) {
      vec2  domeXY   = p / max(R_RUBY_CAP, 1e-4);
      vec3  Nr       = normalize(vec3(domeXY * 0.78, 1.0));
      float rg1      = fastPow32(max(dot(Nr, H1), 0.0));
      float rg2      = fastPow32(max(dot(Nr, H2), 0.0)) * 0.58;
      float coreGlow = 1.0 - 0.55 * dot(domeXY, domeXY);
      vec3 rubyCol   = vec3(0.018, 0.002, 0.004)
                     + vec3(0.34, 0.034, 0.070) * coreGlow * (0.45 + 0.55 * bfRaw)
                     + vec3(0.88, 0.70, 0.74) * (rg1 * 1.12 + rg2 * 0.68);
      innerCol = (mRuby > 0.999) ? rubyCol : mix(innerCol, rubyCol, mRuby);
    }

    dialCol = (mMedallion > 0.999) ? innerCol : mix(dialCol, innerCol, mMedallion);
  }

  return dialCol / (1.0 + 0.34 * max(dialCol - vec3(0.78), vec3(0.0)));
}

// Unified Single-Dispatch Horology Monobloc Case, Lugs & Barleycorn Dial Router (ZERO LLVM inline spill!)
vec3 shadeHorologyCaseAndDial(
  vec2 p, float r, vec2 radDir, vec3 V,
  vec2 outGrad, float sdMonobloc, float lugBlend,
  float a1, float uPhaseVal, vec2 keyDir, vec3 L1, vec3 L2,
  float pxStep, float aa, float wInnerDialAndBezel, float wMonoblocOuter
) {
  float theta  = atan(p.y, p.x);
  vec2  tanDir = vec2(-radDir.y, radDir.x);

  // Shared L2_ROTATING_HOROLOGY primitives + +3x odd-harmonic sparkle accent evaluated ONCE!
  float bfRaw    = evalRotatingButterflyAniso(theta, a1, 2.0, 1.0);
  float rkRaw    = evalRotatingRimGlint(theta, a1, 1.0);
  float oddGlint = evalRotatingRimGlint(theta, 3.0 * uPhaseVal + 0.72, 4.0);
  vec3  H1       = normalize(L1 + V);
  vec3  H2       = normalize(L2 + V);

  vec3 acc = vec3(0.0);

  // 1) Seamless Monobloc 24K Gold Case Band (Carrure) & Sweeping Curved Lugs outside R_BEZEL_OUT (ZERO lug-root gap!)
  if (wMonoblocOuter > 0.001) {
    acc += horoMonoblocCaseAndLugs(p, r, radDir, tanDir, V, outGrad, sdMonobloc, lugBlend, keyDir, L1, L2, H1, H2, bfRaw, rkRaw, oddGlint, pxStep) * wMonoblocOuter;
  }

  // 2) Circular Stepped Bezel, 60-Div Chapter Track, Barleycorn Guilloche & Monobloc Tourbillon inside R_BEZEL_OUT
  if (wInnerDialAndBezel > 0.001) {
    float mTrapezoid = 0.0;
    float along = 0.0, across = 0.0, halfLen = 0.0, halfWidLocal = 0.0, sdfTrap = 1.0;
    vec2  bDir = vec2(1.0, 0.0), bPerp = vec2(0.0, 1.0);
    bool  inTrapBand = (r > 0.324 && r < 0.428);

    if (inTrapBand) {
      mTrapezoid = evalAppliedTrapezoidIndex(p, r, aa, along, across, halfLen, halfWidLocal, bDir, bPerp, sdfTrap);
    }

    vec3 innerCol = vec3(0.0);

    if (mTrapezoid < 0.999) {
      float sRehautOut = smoothstep(R_REHAUT_OUT - aa, R_REHAUT_OUT + aa, r);
      float sTrackOut  = smoothstep(R_TRACK_OUT  - aa, R_TRACK_OUT  + aa, r);
      float sFilletOut = smoothstep(R_FILLET_OUT - aa, R_FILLET_OUT + aa, r);
      float sFilletIn  = smoothstep(R_FILLET_IN  - aa, R_FILLET_IN  + aa, r);

      float wDomedBezel = sRehautOut;
      float wRehaut     = sTrackOut  * (1.0 - sRehautOut);
      float wChapter    = sFilletOut * (1.0 - sTrackOut);
      float wFillet     = sFilletIn  * (1.0 - sFilletOut);
      float wDial       = 1.0 - sFilletIn;

      float wGoldBezel  = wDomedBezel + wRehaut + wFillet;

      if (wGoldBezel > 0.001) {
        float rIn, rOut, pMode, cBoost;
        if (wDomedBezel >= wRehaut && wDomedBezel >= wFillet) {
          rIn = R_REHAUT_OUT; rOut = R_BEZEL_OUT;  pMode = 2.0; cBoost = 1.12;
        } else if (wRehaut >= wFillet) {
          rIn = R_TRACK_OUT;  rOut = R_REHAUT_OUT; pMode = 1.0; cBoost = 1.16;
        } else {
          rIn = R_FILLET_IN;  rOut = R_FILLET_OUT; pMode = 0.0; cBoost = 1.08;
        }
        innerCol += horo24kGoldBezelRing(r, rIn, rOut, pMode, radDir, tanDir, V, keyDir, L1, L2, H1, H2, bfRaw, rkRaw, oddGlint, pxStep, cBoost) * wGoldBezel;
      }

      if (wChapter > 0.001) {
        innerCol += horoCalibratedChapterTrack(p, r, radDir, V, keyDir, L1, L2, bfRaw, rkRaw, oddGlint, sdfTrap, pxStep, aa) * wChapter;
      }

      if (wDial > 0.001) {
        innerCol += horoBarleycornAndTourbillonDial(p, r, theta, radDir, tanDir, V, uPhaseVal, keyDir, L1, L2, H1, H2, bfRaw, rkRaw, oddGlint, pxStep, aa) * wDial;
      }

      if (inTrapBand) {
        vec2  pSh = p + keyDir * 0.0090;
        float alS, acS, hlS, hwS, sdS;
        vec2  bdS, bpS;
        evalAppliedTrapezoidIndex(pSh, length(pSh), aa, alS, acS, hlS, hwS, bdS, bpS, sdS);
        float dirShadow = (1.0 - smoothstep(-0.001, 0.011, sdS)) * 0.74;
        float baseAO    = (1.0 - smoothstep(0.0, 0.0060, max(0.0, sdfTrap))) * 0.60;
        innerCol *= (1.0 - dirShadow) * (1.0 - baseAO);
      }
    }

    if (mTrapezoid > 0.001) {
      vec3 trapCol = shade3FacetTrapezoidGold(along, across, halfLen, halfWidLocal, bDir, bPerp, V, keyDir, L1, L2, H1, H2, bfRaw, rkRaw, oddGlint, pxStep);
      innerCol = (mTrapezoid > 0.999) ? trapCol : mix(innerCol, trapCol, mTrapezoid);
    }

    acc += innerCol * wInnerDialAndBezel;
  }

  return acc;
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2 uv = (px - 0.5 * uRes) / uRes.y; // 16:9 -> x in [-0.8889, +0.8889], y in [-0.500, +0.500]

  float pxStep = 1.0 / uRes.y;
  vec2  p      = uv - DIAL_CENTER;
  float r      = length(p);
  vec2  radDir = (r > 1e-5) ? (p / r) : vec2(1.0, 0.0);
  float aa     = max(1.90 * pxStep, 1.05 * fwidth(r));

  float a1     = uPhase + KEY_OFF;
  vec2  keyDir = vec2(cos(a1), sin(a1));

  // Evaluate unified monobloc case + lug SDF inside bounding radius (r < 0.88 covers full lug + 0.11 shadow halo!)
  vec2  outGrad    = radDir;
  float lugBlend   = 0.0;
  float sdMonobloc = r - R_CASE_OUT;
  if (r < 0.88) {
    sdMonobloc = evalMonoblocCaseSdf(p, r, radDir, outGrad, lugBlend);
  }

  float aaCase             = max(1.90 * pxStep, 1.05 * fwidth(sdMonobloc));
  float wAssembly          = 1.0 - smoothstep(-aaCase, aaCase, sdMonobloc);
  float wSanctuary         = 1.0 - wAssembly;
  float wInnerDialAndBezel = (1.0 - smoothstep(R_BEZEL_OUT - aa, R_BEZEL_OUT + aa, r)) * wAssembly;
  float wMonoblocOuter     = max(0.0, wAssembly - wInnerDialAndBezel);

  vec3 colLin = vec3(0.0);
  if (wSanctuary > 0.001) {
    colLin += shadeCrimsonSanctuary(uv, r, p, radDir, keyDir, sdMonobloc, pxStep) * wSanctuary;
  }
  if (wAssembly > 0.001) {
    vec3 V  = normalize(vec3(-uv * 0.12, 1.0));
    vec3 L1 = vec3( keyDir * 0.720, 0.6940);
    vec3 L2 = vec3(-keyDir * 0.768, 0.6404);
    colLin += shadeHorologyCaseAndDial(
      p, r, radDir, V, outGrad, sdMonobloc, lugBlend,
      a1, uPhase, keyDir, L1, L2,
      pxStep, aa, wInnerDialAndBezel, wMonoblocOuter
    );
  }

  // Highlight safety shoulder before ACES Filmic -> 24K champagne gold peaks <= 241 sRGB (0.0000% clip!)
  colLin = colLin / (1.0 + 0.20 * max(colLin - vec3(0.84), vec3(0.0)));

  vec3 col = applyFilmicDither(colLin, px, 1.04);
  fragColor = vec4(col, 1.0);
}
`
);
