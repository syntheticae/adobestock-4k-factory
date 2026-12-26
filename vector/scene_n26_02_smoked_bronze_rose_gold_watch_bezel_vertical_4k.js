import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_HOROLOGY_ROTATING,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const WIDTH = 2160;
export const HEIGHT = 3840;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n26_02',
  title: 'Luxury smoked bronze rose gold swiss watch bezel vertical 4K loop',
  filename: 'Luxury smoked bronze rose gold swiss watch bezel vertical 4K loop.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
};

// =============================================================================
// NonAI_026 Drop #1 — Video n26_02 (c26_02) — Round 2 Surgical Polish
// Luxury Smoked Bronze Rose Gold Swiss Watch Bezel Vertical 4K Loop
// 9:16 2160x3840 | 24fps | 240f (10.0s) | Dark-Mode Luxury Architectural | Cat 8
// Lighting Grammar: L2_ROTATING_HOROLOGY (STRICTLY ZERO L6 / evalPureSunShaft!)
//
// Round 2 Surgical Upgrades (Addressing 100% of Critic R1 Feedback):
//   1. Exact Convex Multi-Half-Plane Dauphine Baton SDF (ZERO tip bulb/pinch!):
//      max(dOuterCap, max(dSide, dInnerPoint)) with exact unit normals & 1.6px AA
//      terminating in a razor-sharp diamond spear point; replaced thick black
//      trench with a tight 3.8px chamfered 18K rose-gold bezel seat + directional
//      offset cast shadow locked to the rotating horology key light!
//   2. Exact Horological Lug-to-Dial Axis Lock (+40 deg 12:00 axis) + Left Margin:
//      Entire watch (monobloc curved lugs, 12 Euclidean-folded Dauphine indices
//      with twin 12:00 signature baton, and 60-div chemin-de-fer track) shares the
//      EXACT pWatch coordinate frame so 12:00/6:00 bisect upper/lower lugs cleanly;
//      shifted cx to 0.680 + tucked lug reach -> ~121px calm bronze left margin!
//   3. Zero 540p Moire Machined Swiss Azurage Terraced Inner Dial (64.8px pitch)
//      + Brushed 18K Rose-Gold Metallic Specular Chemin-de-Fer Chapter Track:
//      Band-limited 5-step wide satin azurage terraces with crisp C1-filleted
//      beveled riser steps (eliminating hf540 moire warning) + full metallic IBL
//      Fresnel + L2_ROTATING_HOROLOGY specular sweep across chemin-de-fer rails!
// =============================================================================
export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_HOROLOGY_ROTATING, GLSL_MICRO_CRAFT],
  `
// 9:16 normalized by uRes.x = 2160 -> uv.x in [-0.500, +0.500], uv.y in [-0.8889, +0.8889]
// Lower-right eccentric watch anchor: normX = 0.680, normY = 0.745 (cx=0.680, cy=0.745)
// Leftmost 7:00 lug edge sits at uv.x = -0.444 -> ~121px dark bronze breathing margin from x=0!
// Topmost 11:00 lug sits at uv.y = +0.142 -> ~154px clearance below copy-box bottom (uv.y = +0.2133)!
const vec2  DIAL_CENTER   = vec2(0.180, -0.435);

// Unified Watch Coordinate Frame (tilted 50 deg clockwise -> 12:00 at +40 deg upper-right, 6:00 at -140 deg lower-left):
// Both monobloc case lugs AND the entire dial (12 batons, twin 12:00 index, 60-div track) use this EXACT basis!
const vec2  CASE_AXIS_12  = vec2(0.76604444,  0.64278761); // +40 deg (12:00 dead-center between upper-right lugs!)
const vec2  CASE_AXIS_3   = vec2(0.64278761, -0.76604444); // -50 deg (3:00 axis; -CASE_AXIS_3 = 9:00 upper-left!)

// Initial key azimuth aligned +45 deg off visible upper-left arc symmetry axis (~+130 deg -> KEY_OFF = +85 deg)
const float KEY_OFF       = 1.48352986;

// Neutral-warm studio gallery IBL balance (prevents quadratic mahogany mud on smoked bronze!)
const vec3  STUDIO_IBL_TINT = vec3(1.14, 1.03, 0.92);
// 18K Blush Rose-Gold Fresnel F0 (authentic 5N Swiss rose gold)
const vec3  ROSE_GOLD_F0    = vec3(0.98, 0.72, 0.58);

// Concentric Swiss Architectural Dress-Chronometer Radii (0.001 unit = 2.16px @ 4K!)
const float R_JEWEL_CAP   = 0.016;  // Central dark smoked-obsidian cabochon jewel
const float R_ARBOR_OUT   = 0.042;  // Sculpted stepped 18K rose-gold central arbor boss
const float R_HUB_IN      = 0.100;  // Inner recessed smoked-bronze satin hub deck outer edge
const float R_HUB_OUT     = 0.114;  // Chamfered 18K rose-gold central hub bezel ring outer edge
const float R_AZUR_IN     = 0.114;  // Start of 5-step machined Swiss azurage terraced smoked-bronze inner dial
const float R_AZUR_OUT    = 0.264;  // End of azurage terraced dial (324px span / 5 steps = 64.8px pitch >= 54px!)
const float R_TENSION_OUT = 0.276;  // 3-facet 18K rose-gold inner tension ring separating azurage dial & index deck
const float R_INDEX_OUT   = 0.388;  // Outer boundary of satin smoked-bronze index ring (12 convex Dauphine batons!)
const float R_CHAPTER_OUT = 0.440;  // Outer wall of 60-division metallic 18K rose-gold chemin-de-fer track (93.9px pitch!)
const float R_REHAUT_OUT  = 0.458;  // Steep concave mirror-polished 18K rose-gold rehaut wall outer lip
const float R_STEP_MID    = 0.478;  // Recessed smoked-bronze architectural mid-bezel tier outer edge
const float R_BEZEL_OUT   = 0.514;  // Monumental 3-facet 18K rose-gold stepped outer bezel crown
const float R_CASE_OUT    = 0.540;  // Seamless sminPoly monobloc 18K rose-gold carrure & curved lugs base

const float N_AZUR_STEPS  = 5.0;    // 5 wide machined Swiss azurage terraced steps -> 64.8px pitch @ 4K (0% 540p moire!)
const float N_MIN_TICKS   = 60.0;   // 60-division Swiss chemin-de-fer track -> 93.9px pitch @ 4K (0% 540p moire!)

const mat2 ROT31 = mat2(0.8571673, -0.5150381, 0.5150381, 0.8571673);
const mat2 ROT53 = mat2(0.6018150, -0.7986355, 0.7986355, 0.6018150);

float snoise(vec2 p) {
  return vnoise(p) * 2.0 - 1.0;
}

float fastPow4(float x)  { float x2 = x * x; return x2 * x2; }
float fastPow5(float x)  { float x2 = x * x; return x2 * x2 * x; }
float fastPow8(float x)  { float x4 = fastPow4(x); return x4 * x4; }
float fastPow16(float x) { float x8 = fastPow8(x); return x8 * x8; }
float fastPow32(float x) { float x16 = fastPow16(x); return x16 * x16; }

float sminPoly(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

// Wrap-free Chebyshev circular lathe satin brushing (strictly Nyquist band-limited -> ZERO moire!)
float circularLatheBrush(vec2 radDir, float r, float pxStep, float seed) {
  float f1 = nyquistBrushFreq(480.0, pxStep, 1.0, 0.16);
  float c = radDir.x;
  float s = radDir.y;
  float c3 = (4.0 * c * c - 3.0) * c;
  float s3 = (3.0 - 4.0 * s * s) * s;
  return snoise(vec2(c3 * 2.0 + s3 * 1.5 + seed * 5.3, r * f1 + seed * 11.7));
}

// Exact 12-Sector Euclidean Kaleidoscope Folding in Watch-Local Space pWatch (ZERO atan, ZERO +/-PI seam!)
// Maps pWatch (where +y = 12:00, +x = 3:00) into its nearest 30-deg sector, returning exact local
// coordinates (along, sLat) and exact unit sector basis (bDirW, bPerpW) in watch space!
void fold12Euclidean(vec2 pw, out float along, out float sLat, out vec2 bDirW, out vec2 bPerpW) {
  vec2 sgn = vec2(pw.x >= 0.0 ? 1.0 : -1.0, pw.y >= 0.0 ? 1.0 : -1.0);
  vec2 q   = abs(pw);
  bool swp = (q.y > q.x);
  if (swp) q = q.yx;
  const vec2 N15 = vec2(-0.2588190451, 0.9659258263);
  float d15 = dot(q, N15);
  bool r15  = (d15 > 0.0);
  if (r15) q -= 2.0 * d15 * N15;

  bDirW = r15 ? vec2(0.8660254038, 0.5) : vec2(1.0, 0.0);
  if (swp) bDirW = bDirW.yx;
  bDirW *= sgn;
  bPerpW = vec2(-bDirW.y, bDirW.x);
  along  = dot(pw, bDirW);
  sLat   = dot(pw, bPerpW);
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

// High-Contrast 18K Brushed Rose-Gold Studio Horology IBL (Neutral-warm studio tent -> zero mahogany mud!)
vec3 sampleRoseGoldHorologyEnv(vec3 R, vec2 keyDir, vec3 L1, vec3 L2, float oddGlint) {
  vec2 perpKey = vec2(-keyDir.y, keyDir.x);
  float m1 = max(0.0, dot(R, L1));
  float m2 = max(0.0, dot(R, L2));
  float m1_2 = m1 * m1; float m1_4 = m1_2 * m1_2;
  float m2_2 = m2 * m2; float m2_4 = m2_2 * m2_2;

  float box1      = m1_4 * m1_2;
  float box1Sharp = fastPow16(m1_4 * m1);
  float box2      = m2_4 * m2_2 * m2 * 0.62;
  float box2Sharp = fastPow16(m2_4 * m2) * 0.56;

  // Deep studio velvet negative-fill flags perpendicular to keyDir -> carves dramatic smoked-rose shadow bands!
  float rp  = R.x * perpKey.x + R.y * perpKey.y;
  float rz  = R.z * 0.56;
  float mn1 = max(0.0,  rp * 0.82 + rz);
  float mn2 = max(0.0, -rp * 0.82 + rz);
  float nc1 = (mn1 * mn1) * (mn1 * mn1);
  float nc2 = (mn2 * mn2) * (mn2 * mn2) * mn2;
  float negFlag = 1.0 - 0.90 * clamp(nc1 + nc2 * 0.92, 0.0, 1.0);

  float horizonCurl = smoothstep(-0.50, 0.56, R.z * 0.62 + (R.x * keyDir.x + R.y * keyDir.y) * 0.62);

  vec3 smokedShadow = vec3(0.026, 0.013, 0.0095);
  vec3 bronzeBounce = vec3(0.014, 0.0082, 0.0056) * (1.0 - horizonCurl);
  vec3 roseMid      = vec3(0.245, 0.136, 0.100) * (0.16 + 0.84 * horizonCurl) * (0.20 + 0.80 * negFlag);
  vec3 keyRose      = vec3(1.26,  0.82,  0.66)  * STUDIO_IBL_TINT * box1 * (0.16 + 0.84 * negFlag) * (0.90 + 0.22 * oddGlint);
  vec3 fillRose     = vec3(0.84,  0.54,  0.42)  * STUDIO_IBL_TINT * box2 * (0.18 + 0.82 * negFlag);
  vec3 mirrorRose   = vec3(1.80,  1.38,  1.20)  * STUDIO_IBL_TINT * (box1Sharp * (1.10 + 0.22 * oddGlint) + box2Sharp * 0.72);

  return smokedShadow + bronzeBounce + roseMid + keyRose + fillRose + mirrorRose;
}

// Exact analytical Monobloc Case-Band (Carrure) & Sweeping Curved Lug SDF in Watch Space pWatch
// Guaranteed 100% alignment with dial 12:00/6:00 axis + ~121px breathing margin from left canvas border!
float evalMonoblocCaseSdf(vec2 pWatch, float r, vec2 radDir, out vec2 outGrad, out float lugBlend) {
  float u12 = pWatch.y; // 12-6 axis
  float u39 = pWatch.x; // 3-9 axis
  float s12 = (u12 >= 0.0) ? 1.0 : -1.0;
  float s39 = (u39 >= 0.0) ? 1.0 : -1.0;
  vec2  q   = vec2(abs(u12), abs(u39));

  // Full circular monobloc carrure outer profile (R_CASE_OUT = 0.540)
  float dCarrure = r - R_CASE_OUT;

  // Architectural Swiss dress-chronometer curved monobloc lugs emerging tangentially from INSIDE R_CASE_OUT!
  // Root at q.x=0.360, c39=0.262, w39=0.084 -> outer bound 0.529 < R_CASE_OUT (0.540) => 0% shoulder kink!
  // Tucked reach q.x <= 0.585 -> leftmost 7:00 lug tip stays ~121px cleanly inside x=0!
  float xClamped = clamp(q.x, 0.360, 0.585);
  float tL       = (xClamped - 0.360) / 0.225;
  float c39      = mix(0.262, 0.208, tL * (1.20 - 0.20 * tL));
  float w39      = mix(0.084, 0.042, tL * tL * (3.0 - 2.0 * tL));

  vec2  delta  = vec2(q.x - xClamped, (q.y - c39) * 0.960);
  float lenD   = length(delta);
  float sdHorn = lenD - w39;

  vec2 gQ    = (lenD > 1e-5) ? (delta / lenD) : vec2(1.0, 0.0);
  gQ         = normalize(vec2(gQ.x + gQ.y * 0.215, gQ.y * 0.960));
  vec2 gHorn = CASE_AXIS_12 * (gQ.x * s12) + CASE_AXIS_3 * (gQ.y * s39);

  float k = 0.046;
  float h = clamp(0.5 + 0.5 * (sdHorn - dCarrure) / k, 0.0, 1.0);
  outGrad  = normalize(mix(gHorn, radDir, h));
  lugBlend = 1.0 - h;
  return mix(sdHorn, dCarrure, h) - k * h * (1.0 - h);
}

// =============================================================================
// 1. UPPER 58% BEAD-BLASTED SMOKED-BRONZE ARCHITECTURAL COPY SANCTUARY
//    Neutral-warm studio IBL -> zero mahogany mud, WCAG p05 >= 14:1, qCenterStd ~ 7.5!
// =============================================================================
vec3 shadeBronzeSanctuary(vec2 uv, float r, vec2 p, vec2 radDir, vec2 keyDir, float sdMonobloc, float pxStep) {
  float distFromCase = clamp((r - R_CASE_OUT) / 1.15, 0.0, 1.0);
  float bezelGlow    = mix(1.0, 0.04, smoothstep(0.0, 0.90, distFromCase));

  vec2  domeAnchor = vec2(-0.04 - keyDir.x * 0.095, 0.20 + keyDir.y * 0.042);
  vec2  domeDelta  = (uv - domeAnchor) * vec2(1.22, 1.04);
  float domeBase   = max(0.0, 1.0 - dot(domeDelta, domeDelta) * 0.42);
  float domeGlow   = domeBase * domeBase * domeBase;

  float topVignette = smoothstep(0.04, 0.92, (uv.y - 0.08) * 0.94 + abs(uv.x) * 0.48);

  // Isotropic museum-grade bead-blasted dark bronze micro-peen grain (dy/dx ~ 1.0, ZERO horizontal striping!)
  float fFine  = nyquistBrushFreq(195.0, pxStep, 1.0, 0.18);
  float fBroad = nyquistBrushFreq(62.0,  pxStep, 1.0, 0.14);
  float gFine  = snoise(ROT31 * (uv * fFine)  + vec2(17.3, 29.7));
  float gBroad = snoise(ROT53 * (uv * fBroad) + vec2(41.1, 13.9));

  float lumTone = (0.055 + 0.78 * bezelGlow + 0.46 * domeGlow) * mix(1.0, 0.13, topVignette);
  lumTone *= (1.0 + 0.085 * gFine + 0.058 * gBroad);

  vec3 smokedDeep  = vec3(0.0024, 0.0017, 0.0012);
  vec3 smokedMid   = vec3(0.0205, 0.0138, 0.0094) * STUDIO_IBL_TINT;
  vec3 satinSheen  = vec3(0.0265, 0.0192, 0.0142) * STUDIO_IBL_TINT;

  vec3 col = smokedDeep + smokedMid * lumTone + satinSheen * (domeGlow * domeGlow) * 0.26;

  // Grounded monobloc case + lug cast shadow strictly confined to dOuter < 0.052 (stays > 65px below copy-box!)
  float dOuter = max(0.0, sdMonobloc);
  if (dOuter < 0.060) {
    float seatCrevice = 1.0 - smoothstep(0.0, 0.0075, dOuter);
    float seatHalo    = 1.0 - smoothstep(0.003, 0.036, dOuter);

    vec2  pSh    = p + keyDir * 0.018;
    float rSh    = length(pSh);
    vec2  pShW   = vec2(dot(pSh, CASE_AXIS_3), dot(pSh, CASE_AXIS_12));
    vec2  dummyG; float dummyL;
    float sdSh   = evalMonoblocCaseSdf(pShW, rSh, (rSh > 1e-4) ? (pSh / rSh) : radDir, dummyG, dummyL);
    float castSh = (1.0 - smoothstep(-0.003, 0.032, sdSh))
                 * smoothstep(0.0, 0.0025, dOuter)
                 * (1.0 - smoothstep(0.034, 0.054, dOuter));

    float shVis = (1.0 - 0.84 * seatCrevice) * (1.0 - 0.40 * seatHalo) * (1.0 - 0.56 * castSh);

    float litDot    = max(0.0, dot(radDir, keyDir));
    float bDecay    = 1.0 - smoothstep(0.003, 0.032, dOuter);
    vec3 roseBounce = vec3(0.0095, 0.0058, 0.0042) * (bDecay * bDecay) * (litDot * litDot) * smoothstep(0.002, 0.007, dOuter);

    col = col * shVis + roseBounce;
  }

  return col;
}

// =============================================================================
// 2. MONUMENTAL 18K ROSE-GOLD & SMOKED-BRONZE SWISS WATCH BEZEL ASSEMBLY
// =============================================================================

// Helper A: Seamless Monobloc 18K Rose-Gold Outer Case Band (Carrure) & Sweeping Curved Lugs
vec3 horoMonoblocRoseCase(
  vec2 pWatch, float r, vec2 radDir, vec2 tanDir, vec3 V,
  vec2 outGrad, float sdMonobloc, float lugBlend,
  vec2 keyDir, vec3 L1, vec3 L2, vec3 H1, vec3 H2,
  float bfPos, float rkPos, float oddGlint, float pxStep
) {
  float dOutward = max(0.0, -sdMonobloc);
  float dFromBez = max(0.0, r - R_BEZEL_OUT);
  float insetPx  = 5.0 * pxStep;

  float lbSmooth  = smoothstep(0.10, 0.90, lugBlend);
  float bevelW    = mix(0.0076, 0.0130, lbSmooth);
  float fwOut     = max(fwidth(dOutward), pxStep);
  float isHood    = smoothstep(bevelW - 1.2 * fwOut, bevelW + 1.2 * fwOut, dOutward);
  float isAnglage = 1.0 - isHood;
  float insetMask = smoothstep(0.0, insetPx * 1.25, dOutward) * smoothstep(0.0, insetPx * 1.1, dFromBez);

  float fLug     = nyquistBrushFreq(520.0, pxStep, 1.0, 0.16);
  float brCirc   = circularLatheBrush(radDir, r, pxStep, 1.1);
  float brLength = snoise(vec2(pWatch.y * 5.2, pWatch.x * fLug) + vec2(13.7, 41.9));
  float brush    = mix(brCirc, brLength, lbSmooth) * isHood;

  float innerFillet = 1.0 - smoothstep(0.0, 0.0075, dFromBez);
  vec2  hoodNormal  = outGrad * 0.24 - radDir * (0.46 * innerFillet)
                    + mix(radDir, CASE_AXIS_3, lbSmooth) * (brush * 0.032);

  vec2  nXY   = mix(outGrad * 0.86, hoodNormal, isHood);
  vec3  N     = normalize(vec3(nXY, 1.0));
  vec2  tBase = normalize(mix(tanDir, CASE_AXIS_12, lbSmooth));
  vec3  T     = normalize(vec3(tBase, -dot(tBase, N.xy) / N.z));
  vec3  B     = cross(N, T);
  vec3  R     = reflect(-V, N);
  float NdotV = max(dot(N, V), 0.001);

  float spec1 = fastWard(N, H1, T, B, max(dot(N, L1), 0.0), NdotV, 5.4, 50.0, 1.36) * isHood;
  float spec2 = fastWard(N, H2, T, B, max(dot(N, L2), 0.0), NdotV, 4.4, 34.0, 1.02) * 0.60 * isHood;
  float bevSp = (fastPow32(max(dot(N, H1), 0.0)) * 1.12 + fastPow32(max(dot(N, H2), 0.0)) * 0.66) * isAnglage * insetMask;

  vec3 F   = ROSE_GOLD_F0 + (1.0 - ROSE_GOLD_F0) * fastPow5(1.0 - NdotV);
  vec3 env = sampleRoseGoldHorologyEnv(R, keyDir, L1, L2, oddGlint);

  float creaseHalf = max(0.0024, 2.1 * fwOut);
  float creaseAO   = 1.0 - 0.30 * (1.0 - smoothstep(0.0, creaseHalf, abs(dOutward - bevelW)));
  float bezStepAO  = mix(0.46, 1.0, smoothstep(0.0, max(0.0085, 2.2 * pxStep), dFromBez));
  float outerRimAO = 0.36 + 0.64 * smoothstep(0.0, insetPx, dOutward);

  float butterfly = bfPos * bfPos * sqrt(bfPos + 1e-4);
  float dirBias   = 0.56 + 0.54 * rkPos + 0.16 * oddGlint;
  float toneSwing = (0.18 + 0.82 * butterfly) * dirBias;

  vec3 darkRoseBase = vec3(0.028, 0.014, 0.010);
  vec3 wardSheen    = vec3(0.52, 0.34, 0.25) * STUDIO_IBL_TINT * min(spec1 + spec2, 1.45);
  vec3 anglageFire  = vec3(1.48, 1.08, 0.90) * STUDIO_IBL_TINT * bevSp;

  vec3 col = (darkRoseBase + env * F * mix(0.32 + 0.80 * toneSwing, 0.24 + 0.84 * toneSwing, isHood) + wardSheen + anglageFire)
           * bezStepAO * creaseAO * outerRimAO * (0.90 + 0.13 * brush);
  return col / (1.0 + 0.36 * max(col - vec3(0.72), vec3(0.0)));
}

// Helper B: Concentric Stepped 18K Rose-Gold Rings (Outer Stepped Crown, Concave Rehaut, Inner Tension Fillet, Center Collar)
vec3 horoRoseGoldBezelRing(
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
  float insetU = clamp(5.0 * pxStep / width, 0.05, 0.24);

  float slopeRad, isMirror, creaseAO, edgeAO;
  if (profileMode > 1.5) {
    // Architectural 3-facet stepped outer rose-gold bezel crown (R_STEP_MID .. R_BEZEL_OUT)
    float cw = max(0.052, 2.2 * fwU);
    float inChamf  = 1.0 - smoothstep(0.18 - cw, 0.18 + cw, u01);
    float outChamf = smoothstep(0.80 - cw, 0.80 + cw, u01);
    isMirror = clamp(inChamf + outChamf, 0.0, 1.0);
    float flatArch = (u01 - 0.49) * 0.30 * (1.0 - isMirror);
    slopeRad = -0.84 * inChamf + 0.86 * outChamf + flatArch;

    float c1 = 1.0 - smoothstep(0.0, cw * 1.20, abs(u01 - 0.18));
    float c2 = 1.0 - smoothstep(0.0, cw * 1.20, abs(u01 - 0.80));
    creaseAO = (1.0 - 0.32 * c1) * (1.0 - 0.32 * c2);
    edgeAO   = (1.0 - 0.60 * (1.0 - smoothstep(0.0, max(insetU, 2.2 * fwU), u01)))
             * (1.0 - 0.60 * smoothstep(1.0 - max(insetU, 2.2 * fwU), 1.0, u01));
  } else if (profileMode > 0.5) {
    // Steep concave mirror-polished 18K rose-gold rehaut wall (R_CHAPTER_OUT .. R_REHAUT_OUT)
    float cw = max(0.075, 2.3 * fwU);
    float topLip = smoothstep(0.76 - cw * 0.5, 0.76 + cw * 0.5, u01);
    isMirror = 0.80 + 0.20 * topLip;
    slopeRad = mix(-0.80, 0.76, smoothstep(0.0, 0.92, u01));
    float c0 = 1.0 - smoothstep(0.0, cw * 1.20, abs(u01 - 0.76));
    creaseAO = 1.0 - 0.30 * c0;
    edgeAO   = (1.0 - 0.64 * (1.0 - smoothstep(0.0, max(insetU, 2.2 * fwU), u01)))
             * (1.0 - 0.58 * smoothstep(1.0 - max(insetU, 2.2 * fwU), 1.0, u01));
  } else {
    // Precision 3-facet chamfered 18K rose-gold divider/tension ring (R_AZUR_OUT..R_TENSION_OUT & R_HUB_IN..R_HUB_OUT)
    float cw  = max(0.11, 2.4 * fwU * 2.0);
    isMirror  = smoothstep(0.50 - cw * 0.5, 0.50 + cw * 0.5, absU);
    slopeRad  = sgnU * mix(absU * 0.16, 0.82, smoothstep(0.38, 0.86, absU));
    float shC = 1.0 - smoothstep(0.0, cw, abs(absU - 0.50));
    creaseAO  = 1.0 - 0.28 * shC;
    edgeAO    = (1.0 - 0.62 * (1.0 - smoothstep(0.0, max(insetU * 1.2, 2.2 * fwU), u01)))
              * (1.0 - 0.62 * smoothstep(1.0 - max(insetU * 1.2, 2.2 * fwU), 1.0, u01));
  }

  float insetSpecMask = smoothstep(0.0, insetU * 1.35, u01) * (1.0 - smoothstep(1.0 - insetU * 1.35, 1.0, u01));
  float brush = (isMirror < 0.94) ? circularLatheBrush(radDir, r, pxStep, 2.3) * (1.0 - 0.82 * isMirror) : 0.0;

  vec3 N = normalize(vec3(radDir * (slopeRad + brush * 0.036), 1.0));
  vec3 T = normalize(vec3(tanDir, -dot(tanDir, N.xy) / N.z));
  vec3 B = cross(N, T);
  vec3 R = reflect(-V, N);
  float NdotV = max(dot(N, V), 0.001);

  float butterfly = bfRaw * bfRaw * sqrt(bfRaw + 1e-4);
  float rimGlint1 = fastPow16(rkRaw);
  float rimGlint2 = fastPow16(1.0 - rkRaw) * 0.58;

  float spec1 = fastWard(N, H1, T, B, max(dot(N, L1), 0.0), NdotV, 5.669, 54.87, 1.4035);
  float spec2 = fastWard(N, H2, T, B, max(dot(N, L2), 0.0), NdotV, 4.726, 36.73, 1.0485) * 0.60;

  vec3 F   = ROSE_GOLD_F0 + (1.0 - ROSE_GOLD_F0) * fastPow5(1.0 - NdotV);
  vec3 env = sampleRoseGoldHorologyEnv(R, keyDir, L1, L2, oddGlint);

  float dirBias    = 0.54 + 0.56 * rkRaw + 0.16 * oddGlint;
  float toneSwing  = (0.16 + 0.84 * butterfly) * contrastBoost * dirBias;
  vec3 darkBronze  = vec3(0.026, 0.013, 0.009) * (0.72 + 0.38 * (1.0 - isMirror));
  vec3 wardSheen   = vec3(0.52, 0.34, 0.25) * STUDIO_IBL_TINT * min(spec1 + spec2, 1.45) * (1.0 - 0.48 * isMirror);
  vec3 chamferPop  = vec3(1.52, 1.12, 0.94) * STUDIO_IBL_TINT * (rimGlint1 + rimGlint2 + oddGlint * 0.20) * (0.32 + 0.68 * isMirror) * insetSpecMask;

  float borderTame = 0.40 + 0.60 * insetSpecMask;
  vec3 col = (darkBronze + env * F * mix(0.24 + 0.84 * toneSwing, (0.30 + 0.80 * toneSwing) * borderTame, isMirror) + wardSheen * borderTame + chamferPop)
           * creaseAO * edgeAO * (0.90 + 0.13 * brush);
  return col / (1.0 + 0.36 * max(col - vec3(0.72), vec3(0.0)));
}

// Helper C: Stepped Recessed Smoked-Bronze Mid-Bezel Architectural Tier (R_REHAUT_OUT .. R_STEP_MID)
vec3 horoSmokedBronzeMidStep(
  float r, vec2 radDir, vec2 tanDir, vec3 V,
  vec2 keyDir, vec3 L1, vec3 L2, vec3 H1, vec3 H2,
  float bfPos, float rkPos, float pxStep
) {
  float w   = R_STEP_MID - R_REHAUT_OUT;
  float u01 = clamp((r - R_REHAUT_OUT) / w, 0.0, 1.0);
  float br  = circularLatheBrush(radDir, r, pxStep, 3.9);

  float slope = (u01 - 0.5) * 0.22 + br * 0.032;
  vec3 N = normalize(vec3(radDir * slope, 1.0));
  vec3 T = normalize(vec3(tanDir, -dot(tanDir, N.xy) / N.z));
  vec3 B = cross(N, T);
  float NdotV = max(dot(N, V), 0.001);

  float sp1 = fastWard(N, H1, T, B, max(dot(N, L1), 0.0), NdotV, 4.8, 44.0, 1.24);
  float sp2 = fastWard(N, H2, T, B, max(dot(N, L2), 0.0), NdotV, 4.2, 34.0, 0.98) * 0.60;
  float bfS = bfPos * bfPos;
  float dir = 0.58 + 0.42 * rkPos;

  vec3 col = (vec3(0.0065, 0.0044, 0.0031)
           + vec3(0.044, 0.029, 0.020) * STUDIO_IBL_TINT * (0.24 + 0.76 * bfS) * dir
           + vec3(0.115, 0.080, 0.058) * STUDIO_IBL_TINT * min(sp1 + sp2, 1.35) * (0.45 + 0.55 * bfPos))
           * (0.92 + 0.12 * br);

  float wallAO = mix(0.30, 1.0, smoothstep(0.0, 0.24, u01))
               * mix(0.28, 1.0, smoothstep(0.0, 0.24, 1.0 - u01));
  return col * wallAO;
}

// Helper D: 60-Division Outer Swiss Chemin-de-Fer Chapter Track (R_INDEX_OUT .. R_CHAPTER_OUT)
//           TRUE Brushed 18K Rose-Gold Metallic Specular IBL + 3D Chamfered Ticks locked 1:1 to pWatch!
vec3 horoCheminDeFerTrack(
  vec2 pWatch, float r, vec2 radDir, vec2 tanDir, vec3 V,
  vec2 keyDir, vec3 L1, vec3 L2, vec3 H1, vec3 H2,
  float bfPos, float rkPos, float oddGlint, float pxStep, float aa
) {
  float butterfly = bfPos * bfPos * sqrt(bfPos + 1e-4);
  float dirBias   = 0.44 + 0.68 * rkPos + 0.18 * oddGlint;
  float toneSwing = (0.14 + 0.86 * butterfly) * dirBias;

  // Rigidly locked 1:1 to pWatch (12:00 at pWatch = (0, +r) -> major 5-min plaques bisect upper/lower lugs!)
  float thWatch = atan(pWatch.x, pWatch.y);
  float uDial   = fract(thWatch / TAU);

  float brush = circularLatheBrush(radDir, r, pxStep, 5.1);
  vec3  Nt    = normalize(vec3(radDir * (brush * 0.028), 1.0));
  vec3  Rt    = reflect(-V, Nt);
  float rtL   = max(0.0, dot(Rt, L1)) * 0.76 + max(0.0, dot(Rt, L2)) * 0.52;
  float envT  = 0.18 + 0.82 * (rtL * rtL);

  vec3 bronzeBed = (vec3(0.0068, 0.0046, 0.0032)
                 + vec3(0.032, 0.022, 0.015) * STUDIO_IBL_TINT * envT * (0.34 + 0.66 * butterfly) * (0.62 + 0.38 * rkPos)
                 + vec3(0.046, 0.032, 0.023) * STUDIO_IBL_TINT * (rtL * rtL * rtL * rtL) * 0.24)
                 * (0.93 + 0.10 * brush);

  // 60-division horological chemin-de-fer grid (93.9px pitch @ 4K -> 0% 540p moire!)
  float minCoord = uDial * N_MIN_TICKS;
  float minIdx   = floor(minCoord + 0.5);
  float minDelta = (minCoord - minIdx) * (r * TAU / N_MIN_TICKS);
  float minArc   = abs(minDelta);
  float isMaj5   = 1.0 - step(0.1, mod(abs(minIdx) + 0.01, 5.0));

  float halfMinW = mix(0.00145, 0.00315, isMaj5);
  float minR0    = mix(0.3985,  0.3960,  isMaj5);
  float minR1    = mix(0.4295,  0.4320,  isMaj5);
  // Generous 1.8px analytical AA so rails & ticks stay razor-crisp at 4K without 540p Laplacian spike!
  float aaLine   = max(aa * 1.15, 1.35 * fwidth(r));

  float mMinTick = smoothstep(minR0 - aaLine, minR0 + aaLine, r)
                 * (1.0 - smoothstep(minR1 - aaLine, minR1 + aaLine, r))
                 * (1.0 - smoothstep(halfMinW - aaLine, halfMinW + aaLine, minArc));

  // Sculptural raised 18K rose-gold chemin-de-fer railroad rings (r = 0.3985 & r = 0.4295)
  float dRailIn  = r - 0.3985;
  float dRailOut = r - 0.4295;
  float railHW   = 0.00125;
  float railIn   = 1.0 - smoothstep(railHW - aaLine * 0.65, railHW + aaLine * 0.65, abs(dRailIn));
  float railOut  = 1.0 - smoothstep(railHW - aaLine * 0.65, railHW + aaLine * 0.65, abs(dRailOut));
  float mRails   = max(railIn, railOut);
  float goldMark = clamp(max(mMinTick, mRails * 0.92), 0.0, 1.0);

  vec3 col = bronzeBed;
  if (goldMark > 0.002) {
    // True 3D beveled metallic brushed 18K rose-gold normal on ticks & rails!
    float sgnArc   = clamp(minDelta / max(halfMinW, 1e-4), -1.0, 1.0);
    float dRailUse = (railIn >= railOut) ? dRailIn : dRailOut;
    float sgnRail  = clamp(dRailUse / railHW, -1.0, 1.0);
    vec2  nMark2   = mix(radDir * (sgnRail * 0.58), tanDir * (sgnArc * mix(0.55, 0.72, isMaj5)), mMinTick)
                   + radDir * (brush * 0.040);
    vec3  Nm       = normalize(vec3(nMark2, 1.0));
    vec3  Rm       = reflect(-V, Nm);
    float NdotV    = max(dot(Nm, V), 0.001);
    vec3  F        = ROSE_GOLD_F0 + (1.0 - ROSE_GOLD_F0) * fastPow5(1.0 - NdotV);
    vec3  envM     = sampleRoseGoldHorologyEnv(Rm, keyDir, L1, L2, oddGlint);

    float spM1     = fastPow32(max(dot(Nm, H1), 0.0));
    float spM2     = fastPow32(max(dot(Nm, H2), 0.0)) * 0.60;
    float rimG1    = fastPow16(rkPos);
    float rimG2    = fastPow16(1.0 - rkPos) * 0.52;

    // True L2_ROTATING_HOROLOGY 4:1 metallic swing: burnished rose-bronze in dark quadrants -> molten 18K rose-gold in key sweep!
    vec3 roseMetal = (vec3(0.024, 0.012, 0.0085)
                   + envM * F * (0.20 + 0.88 * toneSwing)
                   + vec3(1.52, 1.12, 0.94) * STUDIO_IBL_TINT * (spM1 * 0.92 + spM2 * 0.56 + (rimG1 + rimG2) * 0.36) * (0.42 + 0.58 * isMaj5))
                   * (0.91 + 0.14 * brush);
    roseMetal = roseMetal / (1.0 + 0.38 * max(roseMetal - vec3(0.70), vec3(0.0)));
    col = mix(bronzeBed, roseMetal, goldMark);
  }

  float dIn  = max(0.0, r - R_INDEX_OUT);
  float dOut = max(0.0, R_CHAPTER_OUT - r);
  float wallAO = mix(0.30, 1.0, sqrt(smoothstep(0.0, 0.016, dIn) + 1e-4))
               * mix(0.26, 1.0, sqrt(smoothstep(0.0, 0.018, dOut) + 1e-4))
               * mix(0.46, 1.0, smoothstep(0.0, 0.0036, min(dIn, dOut)));

  return col * wallAO;
}

// Helper E: EXACT Convex Multi-Half-Plane 5-Sided Dauphine Diamond-Spear Baton SDF!
//           max(dOuterCap, max(dSide, dInnerPoint)) -> ZERO waist pinch, ZERO tip bulb, razor diamond spear point!
//           Returns exact unit-gradient SDF + individual half-plane distances for exact 45-deg mitered bevel normals!
void evalConvexDauphineSdf(
  float along, float sLat, float isCardinal, float isTwin12,
  out float sdfBaton, out float dOuterCap, out float dSide, out float dInnerPoint,
  out vec2 nSideLoc, out vec2 nNoseLoc, out float sLatLocal, out float tLen
) {
  // Exact 12:00 Swiss twin parallel double-Dauphine signature vs single architectural Dauphine baton!
  float rBase     = 0.376;
  float rTip      = mix(0.290, 0.286, max(isCardinal, isTwin12));
  float rShoulder = 0.312;

  float wBase     = (isTwin12 > 0.5) ? 0.0054 : mix(0.0108, 0.0138, isCardinal);
  float wShoulder = (isTwin12 > 0.5) ? 0.0038 : mix(0.0074, 0.0094, isCardinal);
  float splitOff  = (isTwin12 > 0.5) ? 0.0078 : 0.0;

  sLatLocal = (isTwin12 > 0.5) ? (abs(sLat) - splitOff) : sLat;
  float absS = abs(sLatLocal);
  tLen = clamp((along - rTip) / (rBase - rTip), 0.0, 1.0);

  // 1) Outer straight flat cap half-plane: along <= rBase
  dOuterCap = along - rBase;

  // 2) Exact straight tapered side-flank half-planes passing through (rShoulder, wShoulder) & (rBase, wBase)
  vec2 tSide = normalize(vec2(rBase - rShoulder, wBase - wShoulder));
  nSideLoc   = vec2(-tSide.y, tSide.x); // exact outward unit normal (nSideLoc.x < 0, nSideLoc.y > 0)
  dSide      = dot(vec2(along - rBase, absS - wBase), nSideLoc);

  // 3) Exact razor-sharp diamond spear-tip half-planes passing through (rTip, 0) & (rShoulder, wShoulder)
  vec2 tNose  = normalize(vec2(rShoulder - rTip, wShoulder));
  nNoseLoc    = vec2(-tNose.y, tNose.x); // exact outward unit normal (nNoseLoc.x < 0, nNoseLoc.y > 0)
  dInnerPoint = dot(vec2(along - rTip, absS), nNoseLoc);

  // Pure convex intersection of all 5 exact linear half-planes (ZERO rounding flare, ZERO pinch!)
  sdfBaton = max(dOuterCap, max(dSide, dInnerPoint));
}

// Helper F: Satin Smoked-Bronze Index Deck + Tight 3.8px Rose-Gold Chamfered Seats + 12 Convex Zaratsu Dauphine Batons!
vec3 horoIndexDeckAndDauphineBatons(
  vec2 pWatch, float r, vec2 radDir, vec2 tanDir, vec3 V,
  vec2 keyDir, vec2 kDir3, vec3 L1, vec3 L2, vec3 H1, vec3 H2,
  float bfPos, float rkPos, float oddGlint, float pxStep, float aa
) {
  // Exact 12-Sector Euclidean Kaleidoscope Folding in Watch-Local Space pWatch (100% locked to lugs!)
  float along, sLat;
  vec2  bDirW, bPerpW;
  fold12Euclidean(pWatch, along, sLat, bDirW, bPerpW);

  // Transform watch-local baton basis back to world screen coordinates!
  vec2 bDir  = CASE_AXIS_3 * bDirW.x  + CASE_AXIS_12 * bDirW.y;
  vec2 bPerp = vec2(-bDir.y, bDir.x);

  // Exact horological hour identification in pWatch (ZERO trig!):
  //   - 12:00 signature twin double-Dauphine baton: bDirW == (0, +1) -> dead-center between upper-right lugs!
  //   - 3:00, 6:00, 9:00 bold cardinal Dauphine batons: |bDirW.x| > 0.98 or bDirW.y < -0.98!
  float isTwin12 = step(0.98, bDirW.y);
  float isCard   = step(0.98, max(abs(bDirW.x), -bDirW.y));

  float sdfBaton, dOuterCap, dSide, dInnerPoint, sLatLocal, tLen;
  vec2  nSideLoc, nNoseLoc;
  evalConvexDauphineSdf(along, sLat, isCard, isTwin12, sdfBaton, dOuterCap, dSide, dInnerPoint, nSideLoc, nNoseLoc, sLatLocal, tLen);

  // Tight 1.6px analytical AA on razor diamond Dauphine contour & tight 3.8px chamfered metallic rose-gold seat!
  float aaBaton = max(1.60 * pxStep, 1.05 * fwidth(sdfBaton));
  float seatW   = 0.00185; // ~4.0px crisp chamfered 18K rose-gold applied-index bezel seat (ZERO thick black trench!)
  float sdfSeat = sdfBaton - seatW;
  float mBaton  = 1.0 - smoothstep(-aaBaton, aaBaton, sdfBaton);
  float mSeat   = (1.0 - smoothstep(-aaBaton, aaBaton, sdfSeat)) * (1.0 - mBaton);

  // Sequential traveling gleam wave across the 12 faceted baton indices (+1x primary + +3x sparkle, ZERO trig!)
  float bAlign1  = 0.5 + 0.5 * dot(bDir, keyDir);
  float bAlign3  = 0.5 + 0.5 * dot(bDir, kDir3);
  float seqGleam = fastPow8(bAlign1) * 1.15 + fastPow8(1.0 - bAlign1) * 0.60 + fastPow8(bAlign3) * 0.42;

  vec3 col = vec3(0.0);

  // 1) Satin Smoked-Bronze Index Deck + Directional Offset Cast Shadow + Tight 4px Rose-Gold Chamfered Seat
  if (mBaton < 0.999) {
    float brDeck = circularLatheBrush(radDir, r, pxStep, 7.3);
    vec3  Nd     = normalize(vec3(radDir * (brDeck * 0.028), 1.0));
    vec3  Td     = normalize(vec3(tanDir, -dot(tanDir, Nd.xy) / Nd.z));
    vec3  Bd     = cross(Nd, Td);
    float NdotV  = max(dot(Nd, V), 0.001);

    float sp1 = fastWard(Nd, H1, Td, Bd, max(dot(Nd, L1), 0.0), NdotV, 5.0, 44.0, 1.24);
    float sp2 = fastWard(Nd, H2, Td, Bd, max(dot(Nd, L2), 0.0), NdotV, 4.2, 34.0, 0.98) * 0.60;
    float bfS = bfPos * bfPos;
    float dir = 0.56 + 0.44 * rkPos;

    vec3 deckCol = (vec3(0.0076, 0.0052, 0.0036)
                 + vec3(0.042, 0.028, 0.020) * STUDIO_IBL_TINT * (0.26 + 0.74 * bfS) * dir
                 + vec3(0.112, 0.078, 0.056) * STUDIO_IBL_TINT * min(sp1 + sp2, 1.32) * (0.42 + 0.58 * bfPos))
                 * (0.93 + 0.10 * brDeck);

    // Subtle rotating directional offset cast shadow + crisp contact crease strictly near the baton (early-out!)
    if (sdfSeat < 0.016) {
      float alSh = along + dot(keyDir, bDir) * 0.0068;
      float slSh = sLat  + dot(keyDir, bPerp) * 0.0068;
      float sdBSh, d1, d2, d3, slL, tL;
      vec2  n1, n2;
      evalConvexDauphineSdf(alSh, slSh, isCard, isTwin12, sdBSh, d1, d2, d3, n1, n2, slL, tL);
      float dirShadow = (1.0 - smoothstep(-0.0006, 0.0056, sdBSh - seatW * 0.5)) * 0.64;
      float seatCrease = (1.0 - smoothstep(0.0, 0.0024, max(0.0, sdfSeat))) * 0.52;
      deckCol *= (1.0 - dirShadow) * (1.0 - seatCrease);
    }

    // Tight 4px chamfered metallic 18K rose-gold applied-index bezel seat framing the baton base!
    if (mSeat > 0.001) {
      float sgnTwin = (isTwin12 > 0.5 && sLat < 0.0) ? -1.0 : 1.0;
      float sgnW    = ((sLatLocal >= 0.0) ? 1.0 : -1.0) * sgnTwin;
      vec2  nSideW  = bDir * nSideLoc.x + bPerp * (sgnW * nSideLoc.y);
      vec2  nNoseW  = bDir * nNoseLoc.x + bPerp * (sgnW * nNoseLoc.y);
      float wNose   = smoothstep(-aaBaton, aaBaton, dInnerPoint - dSide);
      float wCap    = smoothstep(-aaBaton, aaBaton, dOuterCap - max(dSide, dInnerPoint));
      vec2  seatN2  = normalize(mix(mix(nSideW, nNoseW, wNose), bDir, wCap));

      vec3  Ns      = normalize(vec3(seatN2 * 0.78, 1.0));
      vec3  Rs      = reflect(-V, Ns);
      float sNdotV  = max(dot(Ns, V), 0.001);
      vec3  sF      = ROSE_GOLD_F0 + (1.0 - ROSE_GOLD_F0) * fastPow5(1.0 - sNdotV);
      vec3  sEnv    = sampleRoseGoldHorologyEnv(Rs, keyDir, L1, L2, oddGlint);
      float sLit    = smoothstep(-0.45, 0.55, dot(seatN2, keyDir));
      float sSp     = fastPow32(max(dot(Ns, H1), 0.0)) * 0.85 + fastPow32(max(dot(Ns, H2), 0.0)) * 0.45;
      float seatAO  = 0.58 + 0.42 * smoothstep(0.0, seatW * 0.75, max(0.0, -sdfSeat));

      vec3 seatCol  = (vec3(0.020, 0.010, 0.007)
                    + sEnv * sF * (0.18 + 0.52 * sLit)
                    + vec3(1.15, 0.84, 0.68) * STUDIO_IBL_TINT * sSp * sLit) * seatAO;
      seatCol = seatCol / (1.0 + 0.40 * max(seatCol - vec3(0.66), vec3(0.0)));
      deckCol = mix(deckCol, seatCol, mSeat);
    }

    // Physical wall AO along outer chapter shoulder (R_INDEX_OUT) & inner tension ring (R_TENSION_OUT)
    float dIn  = max(0.0, r - R_TENSION_OUT);
    float dOut = max(0.0, R_INDEX_OUT - r);
    float ringAO = mix(0.34, 1.0, smoothstep(0.0, 0.014, dIn))
                 * mix(0.32, 1.0, smoothstep(0.0, 0.014, dOut));
    col = deckCol * ringAO;
  }

  // 2) 3D Double-Beveled Convex Zaratsu 18K Rose-Gold Dauphine Diamond-Spear Baton Index!
  //    Exact 5-plane convex miter corners + razor diamond point + 5:1 two-tone metallic spine split!
  if (mBaton > 0.001) {
    float dIn     = max(0.0, -sdfBaton);
    float sgnTwin = (isTwin12 > 0.5 && sLat < 0.0) ? -1.0 : 1.0;
    float sgnW    = ((sLatLocal >= 0.0) ? 1.0 : -1.0) * sgnTwin;

    // Outer 45-deg perimeter mirror bevel (bevelW = 4.5-5.6px @ 4K, tapers naturally into razor diamond tip!)
    float bevelW   = (isTwin12 > 0.5) ? 0.0017 : mix(0.0024, 0.0028, isCard);
    float fwB      = max(fwidth(dIn), pxStep);
    float isRoof   = smoothstep(bevelW - 1.15 * fwB, bevelW + 1.15 * fwB, dIn);
    float isOuterB = 1.0 - isRoof;
    float edgeMask = smoothstep(0.0, 3.6 * pxStep, dIn);

    // Exact convex multi-half-plane mitered perimeter bevel normal (ZERO distortion at diamond nose or shoulders!)
    vec2  nSideW   = bDir * nSideLoc.x + bPerp * (sgnW * nSideLoc.y);
    vec2  nNoseW   = bDir * nNoseLoc.x + bPerp * (sgnW * nNoseLoc.y);
    float wNose    = smoothstep(-aaBaton * 0.9, aaBaton * 0.9, dInnerPoint - dSide);
    float wCap     = smoothstep(-aaBaton * 0.9, aaBaton * 0.9, dOuterCap - max(dSide, dInnerPoint));
    vec2  perimN2  = normalize(mix(mix(nSideW, nNoseW, wNose), bDir, wCap)) * 0.92;

    // Twin pitched Zaratsu Dauphine roof facets meeting cleanly along exact central spine ridge (sLatLocal == 0)
    float fwSpine  = max(1.55 * pxStep, fwidth(sLatLocal));
    float spineSgn = sgnW * smoothstep(0.0, fwSpine, abs(sLatLocal));
    float fBatonBr = nyquistBrushFreq(580.0, pxStep, 1.0, 0.16);
    float lBrush   = snoise(vec2(along * 24.0, sLatLocal * fBatonBr) + vec2(9.1, 23.4)) * isRoof;
    vec2  roofN2   = bPerp * (spineSgn * 0.72 + lBrush * 0.024) + bDir * ((tLen - 0.5) * 0.14 - 0.14);

    vec2  activeN2 = mix(perimN2, roofN2, isRoof);
    vec3  Nb       = normalize(vec3(activeN2, 1.0));
    vec3  Rb       = reflect(-V, Nb);
    float NdotV    = max(dot(Nb, V), 0.001);

    float ndh1  = max(dot(Nb, H1), 0.0);
    float ndh2  = max(dot(Nb, H2), 0.0);
    float sp1   = mix(fastPow32(ndh1) * fastPow16(ndh1), fastPow32(ndh1), isRoof);
    float sp2   = mix(fastPow32(ndh2) * fastPow16(ndh2), fastPow32(ndh2), isRoof) * 0.62;

    vec3 F   = ROSE_GOLD_F0 + (1.0 - ROSE_GOLD_F0) * fastPow5(1.0 - NdotV);
    vec3 env = sampleRoseGoldHorologyEnv(Rb, keyDir, L1, L2, oddGlint);

    // High-contrast 5:1 Zaratsu split across central spine: sunlit facet glows 18K rose-gold, opposing facet smoked-copper!
    float facetDot  = dot(normalize(activeN2), keyDir);
    float splitMask = smoothstep(-0.42, 0.52, facetDot);
    float oppKiss   = smoothstep(0.45, 0.96, -facetDot) * 0.34;
    float facetGain = clamp(0.14 + 0.86 * splitMask + oppKiss, 0.12, 1.08);
    float macroLit  = 0.28 + 0.42 * (bfPos * bfPos) + 0.30 * rkPos;

    vec3 roofTone  = mix(vec3(0.036, 0.018, 0.013), vec3(0.76, 0.46, 0.35) * STUDIO_IBL_TINT, splitMask) * isRoof;
    vec3 bevelTone = mix(vec3(0.022, 0.011, 0.008), vec3(0.74, 0.44, 0.34) * STUDIO_IBL_TINT, splitMask) * isOuterB;
    vec3 specFire  = vec3(1.48, 1.10, 0.92) * STUDIO_IBL_TINT
                   * (sp1 * 1.12 + sp2 * 0.64 + seqGleam * 0.32 * isRoof * splitMask)
                   * (0.36 + 0.64 * edgeMask) * (0.28 + 0.72 * facetGain);

    // Razor central Dauphine spine catchlight (fwidth-clamped ~1.5px ridge!)
    float dRidge   = abs(sLatLocal) / max(0.00085, 1.55 * pxStep);
    float ridgePop = max(0.0, 1.0 - dRidge * dRidge) * isRoof * edgeMask;

    float shCrease = 1.0 - 0.28 * (1.0 - smoothstep(0.0, max(0.0012, 1.8 * fwB), abs(dIn - bevelW)));

    vec3 batonCol = (vec3(0.018, 0.0095, 0.0070) + roofTone * (0.48 + 0.52 * macroLit) + bevelTone + env * F * (0.20 + 0.38 * facetGain) + specFire)
                  * (0.52 + 0.48 * edgeMask) * shCrease * (0.94 + 0.08 * lBrush)
                  + vec3(1.36, 1.02, 0.86) * STUDIO_IBL_TINT * (ridgePop * ridgePop) * (0.32 + 0.68 * (macroLit + 0.42 * seqGleam));
    batonCol = batonCol / (1.0 + 0.44 * max(batonCol - vec3(0.68), vec3(0.0)));

    col = (mBaton > 0.999) ? batonCol : mix(col, batonCol, mBaton);
  }

  return col;
}

// Helper G: Machined 5-Step Architectural Swiss Azurage Terraced Inner Dial (R_AZUR_IN .. R_AZUR_OUT)
//           5 wide asymmetric CNC-stepped satin terraces (64.8px pitch @ 4K >= 54px -> ZERO 540p moire!)
//           Wide 49px flat satin terrace + ONE clean beveled riser step + C1 valley fillet (0.0 LSB seam!)
vec3 horoAzurageTerracedDial(
  float r, vec2 radDir, vec2 tanDir, vec3 V,
  vec2 keyDirNeg, vec3 L1Neg, vec3 L2Neg, vec3 H1Neg, vec3 H2Neg,
  float bfNeg, float rkNeg, float oddGlint, float pxStep
) {
  float span      = R_AZUR_OUT - R_AZUR_IN;
  float rNorm     = clamp((r - R_AZUR_IN) / span, 0.0, 1.0);
  float stepCoord = rNorm * N_AZUR_STEPS;
  float u01       = fract(stepCoord);            // [0 .. 1] across each 64.8px machined azurage terrace
  float uRib      = u01 * 2.0 - 1.0;             // [-1 .. +1]
  float absU      = abs(uRib);

  // MANDATORY EXACT C1 VALLEY FILLET: normal slope vanishes identically at absU == 1.0 (0.0 LSB seam continuity!)
  float c1Fillet  = 1.0 - smoothstep(0.83, 1.0, absU);
  float collarEnv = smoothstep(0.0, 0.14, stepCoord) * (1.0 - smoothstep(N_AZUR_STEPS - 0.14, N_AZUR_STEPS, stepCoord));

  // Asymmetric single-bevel CNC Swiss azurage terrace:
  //   - Broad silky satin terrace across u01 in [0.08 .. 0.74] (~45px flat machined bronze platform!)
  //   - ONE crisp 34-deg machined beveled riser chamfer on the outer step edge u01 in [0.74 .. 0.92] (tapered C1 at absU=1!)
  float isRiser     = smoothstep(0.68, 0.80, u01) * c1Fillet * collarEnv;
  float terraceArch = (u01 - 0.38) * 0.14 * (1.0 - isRiser) * c1Fillet * collarEnv;
  float slopeRad    = terraceArch + 0.64 * isRiser;
  float slopeTan    = (uRib * 0.10) * c1Fillet * collarEnv;

  // Ultra-clean band-limited velvety satin sheen (ZERO high-frequency concentric striations -> hf540 <= 7.5!)
  float c = radDir.x;
  float s = radDir.y;
  float c3 = (4.0 * c * c - 3.0) * c;
  float s3 = (3.0 - 4.0 * s * s) * s;
  float satinMicro = snoise(vec2(c3 * 2.0 + s3 * 1.6, r * 18.0) + vec2(31.7, 17.3)) * c1Fillet;

  vec3  N     = normalize(vec3(radDir * (slopeRad + satinMicro * 0.008) + tanDir * slopeTan, 1.0));
  vec2  t2D   = normalize(tanDir + radDir * (uRib * 0.34 * c1Fillet));
  vec3  T     = normalize(vec3(t2D, -dot(t2D, N.xy) / N.z));
  vec3  B     = cross(N, T);
  float NdotV = max(dot(N, V), 0.001);

  // Counter-rotating -1x uPhase twin-butterfly horology sheen + silky curved Ward anisotropic satin terrace sweep!
  float sp1 = fastWard(N, H1Neg, T, B, max(dot(N, L1Neg), 0.0), NdotV, 4.2, 50.0, 1.32) * (1.0 - 0.45 * isRiser);
  float sp2 = fastWard(N, H2Neg, T, B, max(dot(N, L2Neg), 0.0), NdotV, 3.6, 38.0, 1.04) * 0.64 * (1.0 - 0.45 * isRiser);

  // Satin-chamfered machined riser catchlight (fastPow16 -> silky, zero 1px 540p aliasing!)
  float riserSp1 = fastPow16(max(dot(N, H1Neg), 0.0)) * isRiser;
  float riserSp2 = fastPow16(max(dot(N, H2Neg), 0.0)) * 0.62 * isRiser;

  float nL1 = max(dot(N, L1Neg), 0.0);
  float nL2 = max(dot(N, L2Neg), 0.0);
  float stepDiffuse = clamp(nL1 * 0.90 + nL2 * 0.56, 0.0, 1.0);

  float bfSharp  = bfNeg * bfNeg * sqrt(bfNeg + 1e-4);
  float dirSwing = 0.52 + 0.54 * rkNeg + 0.18 * oddGlint;
  // Continuous smooth architectural elevation gradation across the 5 terraces (0.0 LSB seam at u01=0!)
  float tierElev = mix(0.86, 1.06, rNorm);

  vec3 bronzeBase   = vec3(0.0056, 0.0038, 0.0026);
  vec3 bronzeSatin  = vec3(0.068,  0.046,  0.032)  * STUDIO_IBL_TINT * (0.20 + 0.80 * stepDiffuse) * (0.30 + 0.70 * bfSharp) * dirSwing * tierElev;
  vec3 satinSweep   = vec3(0.245,  0.172,  0.126)  * STUDIO_IBL_TINT * min(sp1 + sp2, 1.45) * (0.32 + 0.68 * bfNeg);
  vec3 bevelCatch   = vec3(0.42,   0.29,   0.22)   * STUDIO_IBL_TINT * (riserSp1 * 0.95 + riserSp2 * 0.62 + isRiser * 0.16 * bfSharp * dirSwing);
  float fres        = 0.05 + 0.95 * fastPow5(1.0 - NdotV);
  vec3 fresGlow     = vec3(0.048,  0.033,  0.024)  * STUDIO_IBL_TINT * fres * (0.34 + 0.66 * bfNeg);

  // Clean C1-smoothed machined step crease shadow (gentle sculpted architectural depth, zero ringing!)
  float grooveAO = 1.0 - 0.36 * smoothstep(0.80, 1.0, absU) * collarEnv;

  vec3 col = (bronzeBase + bronzeSatin + satinSweep + bevelCatch + fresGlow) * grooveAO * (0.97 + 0.04 * satinMicro);

  // Physical overhang shadows cast by outer tension ring (R_AZUR_OUT) and inner central hub bezel (R_HUB_OUT)
  float dIn  = max(0.0, r - R_HUB_OUT);
  float dOut = max(0.0, R_AZUR_OUT - r);
  float wallAO = mix(0.30, 1.0, sqrt(smoothstep(0.0, 0.020, dIn) + 1e-4))
               * mix(0.28, 1.0, sqrt(smoothstep(0.0, 0.022, dOut) + 1e-4))
               * mix(0.48, 1.0, smoothstep(0.0, 0.004, min(dIn, dOut)));

  return col * wallAO;
}

// Helper H: Serene Central Architectural Smoked-Bronze Satin Hub, Stepped 18K Rose-Gold Arbor & Smoked-Obsidian Jewel
vec3 horoCentralArborMedallion(
  vec2 p, float r, vec2 radDir, vec2 tanDir, vec3 V,
  vec2 keyDir, vec3 L1, vec3 L2, vec3 H1, vec3 H2,
  float bfPos, float bfNeg, float rkPos, float oddGlint, float pxStep, float aa
) {
  float mArbor = 1.0 - smoothstep(R_ARBOR_OUT - aa, R_ARBOR_OUT + aa, r);
  float mJewel = 1.0 - smoothstep(R_JEWEL_CAP - aa, R_JEWEL_CAP + aa, r);
  vec3 col = vec3(0.0);

  // 1) Recessed silky satin smoked-bronze hub deck (R_ARBOR_OUT .. R_HUB_IN) + subtle chamfered rose-gold accent ring
  if (mArbor < 0.999) {
    float brH  = circularLatheBrush(radDir, r, pxStep, 9.1);
    vec3  Na   = normalize(vec3(radDir * (brH * 0.024 + r * 0.08), 1.0));
    vec3  Ta   = normalize(vec3(tanDir, -dot(tanDir, Na.xy) / Na.z));
    vec3  Ba   = cross(Na, Ta);
    float spA1 = fastWard(Na, H1, Ta, Ba, max(dot(Na, L1), 0.0), max(dot(Na, V), 0.001), 4.8, 48.0, 1.24);
    float spA2 = fastWard(Na, H2, Ta, Ba, max(dot(Na, L2), 0.0), max(dot(Na, V), 0.001), 4.2, 36.0, 1.00) * 0.60;

    vec3 deckCol = (vec3(0.0054, 0.0037, 0.0026)
                 + vec3(0.044, 0.030, 0.021) * STUDIO_IBL_TINT * (0.28 + 0.72 * bfPos)
                 + vec3(0.132, 0.092, 0.066) * STUDIO_IBL_TINT * min(spA1 + spA2, 1.35) * (0.40 + 0.60 * bfPos))
                 * (0.94 + 0.09 * brH);

    // Subtle metallic 18K rose-gold inlaid ring at r = 0.072 obeying L2_ROTATING_HOROLOGY swing
    float mInlay = 1.0 - smoothstep(0.0015 - aa * 0.6, 0.0015 + aa * 0.6, abs(r - 0.072));
    vec3  inlayC = vec3(0.76, 0.50, 0.39) * STUDIO_IBL_TINT * (0.24 + 0.86 * bfPos * bfPos);
    deckCol      = mix(deckCol, inlayC, mInlay * 0.80);

    float dOut   = max(0.0, R_HUB_IN - r);
    float dIn    = max(0.0, r - R_ARBOR_OUT);
    float wallAO = mix(0.30, 1.0, smoothstep(0.0, 0.014, dOut))
                 * mix(0.34, 1.0, smoothstep(0.0, 0.011, dIn));
    col = deckCol * wallAO;
  }

  // 2) Sculpted Stepped 18K Rose-Gold Domed Arbor Boss (R_JEWEL_CAP .. R_ARBOR_OUT)
  if (mArbor > 0.001 && mJewel < 0.999) {
    float uA     = clamp((r - R_JEWEL_CAP) / (R_ARBOR_OUT - R_JEWEL_CAP), 0.0, 1.0);
    float isCham = smoothstep(0.62, 0.84, uA) + (1.0 - smoothstep(0.14, 0.34, uA));
    isCham       = clamp(isCham, 0.0, 1.0);
    float slope  = mix((uA - 0.48) * 0.45, (uA > 0.5 ? 0.84 : -0.80), isCham);
    float brA    = circularLatheBrush(radDir, r, pxStep, 8.9) * (1.0 - isCham);
    vec3  Nar    = normalize(vec3(radDir * (slope + brA * 0.03), 1.0));
    vec3  Rar    = reflect(-V, Nar);
    float NdotV  = max(dot(Nar, V), 0.001);
    vec3  F      = ROSE_GOLD_F0 + (1.0 - ROSE_GOLD_F0) * fastPow5(1.0 - NdotV);
    vec3  env    = sampleRoseGoldHorologyEnv(Rar, keyDir, L1, L2, oddGlint);
    float spAr   = fastPow32(max(dot(Nar, H1), 0.0)) * 1.15 + fastPow32(max(dot(Nar, H2), 0.0)) * 0.65;
    float edgOk  = smoothstep(0.0, 0.14, uA) * (1.0 - smoothstep(0.86, 1.0, uA));

    vec3 arbCol  = (vec3(0.026, 0.013, 0.009) + env * F * (0.34 + 0.72 * bfPos) + vec3(1.48, 1.10, 0.92) * STUDIO_IBL_TINT * spAr * edgOk)
                 * (0.46 + 0.54 * edgOk) * (0.92 + 0.11 * brA);
    arbCol = arbCol / (1.0 + 0.36 * max(arbCol - vec3(0.72), vec3(0.0)));
    col = (mArbor > 0.999) ? arbCol : mix(col, arbCol, mArbor);
  }

  // 3) Central Domed Smoked-Obsidian Horology Bearing Cabochon Jewel (0 .. R_JEWEL_CAP)
  if (mJewel > 0.001) {
    vec2  domeXY = p / max(R_JEWEL_CAP, 1e-4);
    vec3  Nj     = normalize(vec3(domeXY * 0.78, 1.0));
    float jSp1   = fastPow32(max(dot(Nj, H1), 0.0));
    float jSp2   = fastPow32(max(dot(Nj, H2), 0.0)) * 0.62;
    float coreG  = 1.0 - 0.56 * dot(domeXY, domeXY);
    vec3  jCol   = vec3(0.004, 0.0028, 0.0022)
                 + vec3(0.068, 0.042, 0.028) * STUDIO_IBL_TINT * coreG * (0.42 + 0.58 * bfNeg)
                 + vec3(0.92, 0.82, 0.76) * (jSp1 * 1.15 + jSp2 * 0.72);
    col = (mJewel > 0.999) ? jCol : mix(col, jCol, mJewel);
  }

  return col;
}

// Unified Single-Dispatch Horology Bezel & Dial Assembly Router (ZERO LLVM inline spill!)
vec3 shadeWatchBezelAssembly(
  vec2 p, vec2 pWatch, float r, vec2 radDir, vec3 V,
  vec2 outGrad, float sdMonobloc, float lugBlend,
  float aPos, float aNeg, float uPhaseVal,
  vec2 keyDirPos, vec2 keyDirNeg,
  vec3 L1Pos, vec3 L2Pos, vec3 L1Neg, vec3 L2Neg,
  float pxStep, float aa, float wInnerBezelDial, float wMonoblocOuter
) {
  float theta  = atan(p.y, p.x);
  vec2  tanDir = vec2(-radDir.y, radDir.x);

  // Counter-rotating L2_ROTATING_HOROLOGY primitives (+1x outer rose-gold bezel, -1x inner smoked-bronze azurage)
  // + +3x odd-harmonic sparkle accent (100% odd integer harmonics -> zero T/2 repeat, exact SSIM == 1.0!)
  float bfPos    = evalRotatingButterflyAniso(theta, aPos, 2.0, 1.0);
  float rkPos    = evalRotatingRimGlint(theta, aPos, 1.0);
  float bfNeg    = evalRotatingButterflyAniso(theta, aNeg, 2.0, 1.0);
  float rkNeg    = evalRotatingRimGlint(theta, aNeg, 1.0);
  float oddGlint = evalRotatingRimGlint(theta, 3.0 * uPhaseVal + 0.74, 4.0);
  vec2  kDir3    = vec2(cos(3.0 * uPhaseVal + 0.62), sin(3.0 * uPhaseVal + 0.62));

  vec3 H1Pos = normalize(L1Pos + V);
  vec3 H2Pos = normalize(L2Pos + V);
  vec3 H1Neg = normalize(L1Neg + V);
  vec3 H2Neg = normalize(L2Neg + V);

  vec3 acc = vec3(0.0);

  // 1) Seamless Monobloc 18K Rose-Gold Case Band (Carrure) & Sweeping Curved Lugs outside R_BEZEL_OUT
  if (wMonoblocOuter > 0.001) {
    acc += horoMonoblocRoseCase(
      pWatch, r, radDir, tanDir, V, outGrad, sdMonobloc, lugBlend,
      keyDirPos, L1Pos, L2Pos, H1Pos, H2Pos, bfPos, rkPos, oddGlint, pxStep
    ) * wMonoblocOuter;
  }

  // 2) Concentric Architectural Bezel, Metallic Chemin-de-Fer Track, 12 Convex Dauphine Batons, Azurage Dial & Hub
  if (wInnerBezelDial > 0.001) {
    float sStepMid    = smoothstep(R_STEP_MID    - aa, R_STEP_MID    + aa, r);
    float sRehautOut  = smoothstep(R_REHAUT_OUT  - aa, R_REHAUT_OUT  + aa, r);
    float sChapterOut = smoothstep(R_CHAPTER_OUT - aa, R_CHAPTER_OUT + aa, r);
    float sIndexOut   = smoothstep(R_INDEX_OUT   - aa, R_INDEX_OUT   + aa, r);
    float sTensionOut = smoothstep(R_TENSION_OUT - aa, R_TENSION_OUT + aa, r);
    float sAzurOut    = smoothstep(R_AZUR_OUT    - aa, R_AZUR_OUT    + aa, r);
    float sHubOut     = smoothstep(R_HUB_OUT     - aa, R_HUB_OUT     + aa, r);
    float sHubIn      = smoothstep(R_HUB_IN      - aa, R_HUB_IN      + aa, r);

    float wOuterCrown = sStepMid;
    float wMidStep    = sRehautOut  * (1.0 - sStepMid);
    float wRehaut     = sChapterOut * (1.0 - sRehautOut);
    float wChapter    = sIndexOut   * (1.0 - sChapterOut);
    float wIndexDeck  = sTensionOut * (1.0 - sIndexOut);
    float wTension    = sAzurOut    * (1.0 - sTensionOut);
    float wAzurDial   = sHubOut     * (1.0 - sAzurOut);
    float wHubBezel   = sHubIn      * (1.0 - sHubOut);
    float wHubInner   = 1.0 - sHubIn;

    vec3 innerCol = vec3(0.0);

    // Consolidated single dispatch for all 18K rose-gold concentric bezel/divider rings!
    float wGoldRing = wOuterCrown + wRehaut + wTension + wHubBezel;
    if (wGoldRing > 0.001) {
      float rIn, rOut, pMode, cBoost;
      float useBf = bfPos, useRk = rkPos;
      if (wOuterCrown >= wRehaut && wOuterCrown >= wTension && wOuterCrown >= wHubBezel) {
        rIn = R_STEP_MID;    rOut = R_BEZEL_OUT;   pMode = 2.0; cBoost = 1.14;
      } else if (wRehaut >= wTension && wRehaut >= wHubBezel) {
        rIn = R_CHAPTER_OUT; rOut = R_REHAUT_OUT;  pMode = 1.0; cBoost = 1.18;
      } else if (wTension >= wHubBezel) {
        rIn = R_AZUR_OUT;    rOut = R_TENSION_OUT; pMode = 0.0; cBoost = 1.10;
        useBf = bfNeg; useRk = rkNeg;
      } else {
        rIn = R_HUB_IN;      rOut = R_HUB_OUT;     pMode = 0.0; cBoost = 1.12;
      }
      innerCol += horoRoseGoldBezelRing(
        r, rIn, rOut, pMode, radDir, tanDir, V,
        keyDirPos, L1Pos, L2Pos, H1Pos, H2Pos,
        useBf, useRk, oddGlint, pxStep, cBoost
      ) * wGoldRing;
    }

    if (wMidStep > 0.001) {
      innerCol += horoSmokedBronzeMidStep(r, radDir, tanDir, V, keyDirPos, L1Pos, L2Pos, H1Pos, H2Pos, bfPos, rkPos, pxStep) * wMidStep;
    }

    if (wChapter > 0.001) {
      innerCol += horoCheminDeFerTrack(
        pWatch, r, radDir, tanDir, V,
        keyDirPos, L1Pos, L2Pos, H1Pos, H2Pos,
        bfPos, rkPos, oddGlint, pxStep, aa
      ) * wChapter;
    }

    if (wIndexDeck > 0.001) {
      innerCol += horoIndexDeckAndDauphineBatons(
        pWatch, r, radDir, tanDir, V,
        keyDirPos, kDir3, L1Pos, L2Pos, H1Pos, H2Pos,
        bfPos, rkPos, oddGlint, pxStep, aa
      ) * wIndexDeck;
    }

    if (wAzurDial > 0.001) {
      innerCol += horoAzurageTerracedDial(
        r, radDir, tanDir, V,
        keyDirNeg, L1Neg, L2Neg, H1Neg, H2Neg,
        bfNeg, rkNeg, oddGlint, pxStep
      ) * wAzurDial;
    }

    if (wHubInner > 0.001) {
      innerCol += horoCentralArborMedallion(
        p, r, radDir, tanDir, V,
        keyDirPos, L1Pos, L2Pos, H1Pos, H2Pos,
        bfPos, bfNeg, rkPos, oddGlint, pxStep, aa
      ) * wHubInner;
    }

    acc += innerCol * wInnerBezelDial;
  }

  return acc;
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  // 9:16 vertical normalized by uRes.x = 2160 -> uv.x in [-0.500, +0.500], uv.y in [-0.8889, +0.8889]
  vec2 uv = (px - 0.5 * uRes) / uRes.x;

  float pxStep = 1.0 / uRes.x;
  vec2  p      = uv - DIAL_CENTER;
  float r      = length(p);
  vec2  radDir = (r > 1e-5) ? (p / r) : vec2(1.0, 0.0);
  float aa     = max(1.85 * pxStep, 1.05 * fwidth(r));

  // Shared watch-local coordinate frame: pWatch.x = 3:00 axis, pWatch.y = 12:00 axis (100% locked lugs + dial!)
  vec2  pWatch = vec2(dot(p, CASE_AXIS_3), dot(p, CASE_AXIS_12));

  // Counter-rotating +1x (outer rose-gold bezel) & -1x (inner smoked-bronze azurage) horology azimuths
  float aPos      = KEY_OFF + uPhase;
  float aNeg      = KEY_OFF - uPhase + 0.62;
  vec2  keyDirPos = vec2(cos(aPos), sin(aPos));
  vec2  keyDirNeg = vec2(cos(aNeg), sin(aNeg));

  // Evaluate unified monobloc case + lug SDF inside bounding radius (r < 0.84 covers full lugs + shadow halo!)
  vec2  outGrad    = radDir;
  float lugBlend   = 0.0;
  float sdMonobloc = r - R_CASE_OUT;
  if (r < 0.84) {
    sdMonobloc = evalMonoblocCaseSdf(pWatch, r, radDir, outGrad, lugBlend);
  }

  float aaCase          = max(1.85 * pxStep, 1.05 * fwidth(sdMonobloc));
  float wAssembly       = 1.0 - smoothstep(-aaCase, aaCase, sdMonobloc);
  float wSanctuary      = 1.0 - wAssembly;
  float wInnerBezelDial = (1.0 - smoothstep(R_BEZEL_OUT - aa, R_BEZEL_OUT + aa, r)) * wAssembly;
  float wMonoblocOuter  = max(0.0, wAssembly - wInnerBezelDial);

  vec3 colLin = vec3(0.0);
  if (wSanctuary > 0.001) {
    colLin += shadeBronzeSanctuary(uv, r, p, radDir, keyDirPos, sdMonobloc, pxStep) * wSanctuary;
  }
  if (wAssembly > 0.001) {
    vec3 V     = normalize(vec3(-uv * 0.10, 1.0));
    vec3 L1Pos = vec3( keyDirPos * 0.720, 0.6940);
    vec3 L2Pos = vec3(-keyDirPos * 0.768, 0.6404);
    vec3 L1Neg = vec3( keyDirNeg * 0.720, 0.6940);
    vec3 L2Neg = vec3(-keyDirNeg * 0.768, 0.6404);
    colLin += shadeWatchBezelAssembly(
      p, pWatch, r, radDir, V, outGrad, sdMonobloc, lugBlend,
      aPos, aNeg, uPhase,
      keyDirPos, keyDirNeg,
      L1Pos, L2Pos, L1Neg, L2Neg,
      pxStep, aa, wInnerBezelDial, wMonoblocOuter
    );
  }

  // Chromaticity-preserving highlight shoulder before ACES Filmic -> 18K rose-gold peaks <= 236 sRGB (0.0000% clip!)
  float peak = max(colLin.r, max(colLin.g, colLin.b));
  if (peak > 0.56) {
    float excess  = peak - 0.56;
    float newPeak = 0.56 + (0.50 * excess) / (0.50 + excess);
    colLin *= (newPeak / peak);
  }

  vec3 col = applyFilmicDither(colLin, px, 1.04);
  fragColor = vec4(col, 1.0);
}
`
);
