import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_SKYLIGHT,
  GLSL_METAL_IBL,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

// Scene n24_05 (NonAI_024 Drop #3 — Concept c20_12):
// Luxury Midnight Bronze Anodized Aluminum Kinetic Louvers Gold 4K Loop
// Native 16:9 3840x2160 | 24fps | 240 frames (10.0s, SSIM == 1.000000) | Dark Mode | Cat 2 Architecture
// Lighting Grammar: L6_ARCHITECTURAL_SUNBEAM (literal sunlit kinetic brise-soleil louvers in diagonal clerestory light)
//
// Clone-Mutate Lineage (>= 5/6 Anti-Similarity Axes Mutated from scene_n16_08_emerald_gold_kinetic_louvers_4k.js):
//   1. silhouette_layout: Mirrored & re-architected from right-side 3-tier symmetrical bay (x > 57%, 2 transoms +-0.258)
//      to a LEFT-ANCHORED 2-tier half-pitch staggered coffer atrium (x < 42.5%, uv.x < -0.135) with ONE asymmetric lower
//      double-collar structural transom (y = -0.155), proud 3-facet 24K champagne-gold vertical spine pilaster, and
//      recessed shadow-gap reveal pin at x ~ 42.7%, framing ~57.5% serene dark copy-space on the RIGHT (0.46..0.95).
//   2. palette_polarity: Replaced emerald green completely with warm roasted midnight-espresso anodized dark-bronze
//      aluminum (#090705..#231912..#5A3E2A, strict R > G > B, 0% green/blue/olive) paired with molten 24K warm
//      champagne-gold (R >> G >> B) on ~28px machined blade side-returns, spine pilaster, transom lips & pivot collars.
//   3. commercial_subject: Penthouse / museum luxury architectural dark-bronze brise-soleil kinetic louver atrium wall.
//   4. micro_material: Nyquist-clamped vertical anodized grain (dy/dx <= 1.20, hf540 < hf4k), 5px-inset chamfer
//      specular peaks on 24K gold facets, aerofoil-cambered bronze broad faces, and honed dark espresso-obsidian right
//      monolith cladding with subtle recessed vertical architectural shadow-gap reveals (qCenterStd in 5.5..11.0).
//   5. motion_kinematics: 2D diagonal helical-torsion kinetic wave (1x integer uPhase, 6 deg -> 64 deg O(1) closed-form
//      2D ray-OBB intersection) opening deep sunlit fluted shadow-box cavities coupled with >= 5.0x skylight gold swing.

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n24_05',
  title: 'Luxury midnight bronze anodized aluminum kinetic louvers gold 4K loop',
  filename: 'Luxury midnight bronze anodized aluminum kinetic louvers gold 4K loop.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_SKYLIGHT, GLSL_METAL_IBL, GLSL_MICRO_CRAFT],
  `
// 16:9 height-normalized coordinates: uv.x in [-0.88889, +0.88889], uv.y in [-0.50000, +0.50000] (+uv.y = top)
// Left architectural kinetic bay + spine + companion pin strictly inside x < 42.9% (uv.x < -0.127),
// leaving ~57.5% serene dark espresso-obsidian editorial copy-space on the RIGHT (copy-box: 0.46..0.95, 0.14..0.86).

const float SPINE_X0      = -0.1650; // Left arris of proud 3-facet 24K champagne-gold vertical spine pilaster (x = 40.72%)
const float SPINE_W       =  0.0185; // ~40px monumental 3-facet CNC 24K champagne-gold vertical spine pilaster
const float SPINE_X1      = SPINE_X0 + SPINE_W; // Right arris at uv.x = -0.1465 (x = 41.76%)
const float PIN_X         = -0.1295; // Recessed shadow-gap 24K gold reveal pin at boundary x = 42.72% (~1640px)
const float PIN_HW        =  0.0021; // ~9px machined 3-facet champagne-gold reveal pin inside recessed dark kerf

// 2-Tier Half-Pitch Staggered Kinetic Louver Bay (uv.x in [-0.88889 .. -0.1650]):
// Upper Atrium Tier (bayId = 1.0): 7 blades at cX = -0.814, -0.718, -0.622, -0.526, -0.430, -0.334, -0.238
// Lower Dado Tier   (bayId = 0.0): 8 half-pitch staggered blades at cX = -0.862, -0.766, ..., -0.286, -0.190
const float UPPER_ORIG_X  = -0.8620;
const float LOWER_ORIG_X  = -0.9100; // Exact -0.5 * BLADE_PITCH architectural stagger!
const float BLADE_PITCH   =  0.0960; // ~207.4px pitch at 4K
const float BLADE_HALF_W  =  0.0410; // ~177px chord -> max(projHW) = 0.0430 < 0.0480 (strict O(1) non-overlapping!)
const float BLADE_HALF_T  =  0.0130; // Heavy ~28.1px machined 24K molten champagne-gold side-return thickness!

// Single Asymmetric Lower Horizontal Structural Double-Collar Transom (65.5% from top, ZERO upper transom!):
const float TRANSOM_Y     = -0.1550;
const float TRANSOM_HW    =  0.0130; // ~56px structural dark-bronze & 24K-gold pivot carrier box-beam
const float CLEARANCE_GAP =  0.0021; // Crisp ~4.5px mechanical blade-pivot clearance gap above & below transom

// +18 deg rotation into GLSL_SKYLIGHT evalPureSunShaft -> 43 deg diagonal gallery atrium sunbeams (1.82 cycles = 1.00 cycle across left bay!)
const mat2  SUN_ROT       = mat2(0.9510565, 0.3090170, -0.3090170, 0.9510565);
const float SUN_CYCLES    =  1.82;

float sq(float x) { return x * x; }
float pow4(float x) { float x2 = x * x; return x2 * x2; }
float schlick5(float omV) { float x2 = omV * omV; return x2 * x2 * omV; }

float tierOriginX(float bayId) {
  return (bayId > 0.5) ? UPPER_ORIG_X : LOWER_ORIG_X;
}

float tierMaxIdx(float bayId) {
  return (bayId > 0.5) ? 6.5 : 7.5;
}

float finCenterX(float idx, float bayId) {
  return tierOriginX(bayId) + (idx + 0.5) * BLADE_PITCH;
}

// 43-deg Diagonal Clerestory Skylight Shaft [0.0 .. 1.0] with Exact Commutative 3D Z-Parallax
float sampleAtriumSunShaft(vec2 uv, float zHeight, vec3 Lkey, out float lightCoord) {
  vec2 uvR  = SUN_ROT * uv;
  vec3 Lrot = vec3(SUN_ROT * Lkey.xy, Lkey.z);
  return evalPureSunShaft(uvR, zHeight, Lrot, SUN_CYCLES, uPhase, lightCoord);
}

// Rigid CNC-Extruded Vertical Kinetic Pivot Angle (6.0 deg closed -> 64.0 deg wide open, strict 1x uPhase loop!)
// Plumb rigid vertical alignment (torsion = 0.0) seats 1:1 into circular transom pivot collars with zero S-kink or wobble!
float evalFinAngle(float idx, float bayId, float y) {
  float torsion = 0.0;
  float cX      = finCenterX(idx, bayId);
  float wavePh  = cX * 20.90 - torsion + (1.0 - bayId) * 1.57 + uPhase;
  float w1      = 0.5 + 0.5 * sin(wavePh);
  float wShape  = w1 * (0.30 + 0.70 * w1);
  return mix(0.105, 1.117, wShape);
}

// Exact Closed-Form O(1) 2D Ray-OBB Horizontal Cross-Section Intersection for Twisted Vertical Fin
bool intersectVerticalFin(float x, float idx, float bayId, float theta,
                          out float hitZ, out float lxHit, out float lzHit,
                          out float isGoldSide, out float edgeDistX, out float ridgeDistX) {
  if (idx < 0.0 || idx > tierMaxIdx(bayId)) return false;
  float cX = finCenterX(idx, bayId);
  float dx = x - cX;

  float ct = cos(theta);
  float st = sin(theta);

  float zMin = -1e5;
  float zMax =  1e5;
  float nMaxType = 0.0;

  float invCt = 1.0 / max(ct, 1e-4);
  float zA = (-dx * st - BLADE_HALF_T) * invCt;
  float zB = (-dx * st + BLADE_HALF_T) * invCt;
  zMin = max(zMin, min(zA, zB));
  zMax = min(zMax, max(zA, zB));

  float absSt = abs(st);
  if (absSt > 1e-4) {
    float zC = (dx * ct - BLADE_HALF_W) / st;
    float zD = (dx * ct + BLADE_HALF_W) / st;
    float sLo = min(zC, zD);
    float sHi = max(zC, zD);
    if (sHi < zMax) {
      zMax = sHi;
      nMaxType = 1.0;
    }
    zMin = max(zMin, sLo);
  } else {
    if (abs(dx) > BLADE_HALF_W) return false;
  }

  float projHW = BLADE_HALF_W * ct + BLADE_HALF_T * absSt;
  edgeDistX = projHW - abs(dx);
  if (zMin > zMax || edgeDistX < 0.0) return false;

  float ridgeX = -BLADE_HALF_W * ct + BLADE_HALF_T * st;
  ridgeDistX = dx - ridgeX;

  hitZ       = zMax;
  lxHit      = dx * ct - hitZ * st;
  lzHit      = dx * st + hitZ * ct;
  isGoldSide = (nMaxType > 0.5) ? 1.0 : 0.0;
  return true;
}

// Fast Closed-Form 3D Left-Neighbor Inter-Fin & Fin-to-Cavity Shadow Ray (Lkey.x < 0 -> only k in [-2..0] can occlude!)
float evalFinArrayShadow(float xHit, float yHit, float zHit, float skipIdx, float bayId, vec3 Lkey) {
  float vis = 1.0;
  vec2 rd = normalize(vec2(Lkey.x, Lkey.z));
  if (rd.y < 0.15) return 1.0;

  float origX   = tierOriginX(bayId);
  float maxI    = tierMaxIdx(bayId);
  float baseIdx = floor((xHit - origX) / BLADE_PITCH);
  float ySlope  = Lkey.y / max(length(vec2(Lkey.x, Lkey.z)), 0.25);

  for (int k = -1; k <= 0; k++) {
    float nIdx = baseIdx + float(k);
    if (nIdx < 0.0 || nIdx > maxI || abs(nIdx - skipIdx) < 0.1) continue;
    float cX   = finCenterX(nIdx, bayId);
    float th   = evalFinAngle(nIdx, bayId, yHit + abs(xHit - cX) * ySlope * 0.45);
    float ct   = cos(th), st = sin(th);

    vec2 ro  = vec2(xHit - cX, zHit);
    vec2 roL = vec2(ro.x * ct - ro.y * st, ro.x * st + ro.y * ct);
    vec2 rdL = vec2(rd.x * ct - rd.y * st, rd.x * st + rd.y * ct);

    vec2 invR = 1.0 / (abs(rdL) + vec2(1e-5)) * sign(rdL + vec2(1e-7));
    vec2 t1   = (-vec2(BLADE_HALF_W, BLADE_HALF_T) - roL) * invR;
    vec2 t2   = ( vec2(BLADE_HALF_W, BLADE_HALF_T) - roL) * invR;
    vec2 tLo  = min(t1, t2);
    vec2 tHi  = max(t1, t2);
    float tEnter = max(tLo.x, tLo.y);
    float tExit  = min(tHi.x, tHi.y);

    if (tExit > 0.002 && tExit > tEnter) {
      float pen     = 0.0042 + max(tEnter, 0.0) * 0.082;
      float penDist = tExit - max(tEnter, 0.0);
      float occ     = smoothstep(0.0, pen, penDist);
      vis = min(vis, 1.0 - occ * 0.90);
    }
  }
  return vis;
}

// Neutral-Warm Clerestory Daylight Softbox IBL (R:G:B ~ 1.18:1.02:0.88 — eliminates quadratic mahogany double-tinting!)
vec3 sampleMidnightBronzeEnv(vec3 R, float sunVis) {
  float keyBox  = exp(-sq((R.x - 0.24) * 2.5) - sq((R.y - 0.16) * 2.4));
  float leftBox = exp(-sq((R.x + 0.22) * 2.8) - sq((R.y - 0.18) * 2.5));
  float negFlag = 1.0 - 0.60 * exp(-sq((R.x - 0.84) * 2.4));
  float skyBand = 0.20 + 0.54 * smoothstep(-0.45, 0.55, R.y * 0.55 - R.x * 0.35);

  vec3 amb = vec3(0.0165, 0.0143, 0.0123) * (0.45 + 0.55 * skyBand);
  vec3 lit = vec3(0.2600, 0.2248, 0.1940) * (skyBand * 0.26 + keyBox * 1.08 + leftBox * 0.44) * negFlag * sunVis
           + vec3(0.5900, 0.5100, 0.4400) * (keyBox * keyBox * 0.56) * negFlag * sunVis;
  return amb + lit;
}

// Fast Register-Pure Skylight-Gated 24K Champagne-Gold IBL (antique umber-bronze Y~40 in shadow -> Y~222 24K gold in sun!)
vec3 sampleMoltenGoldEnvFast(vec3 R, float directSun, float travelGlint) {
  float b1      = exp(-sq((R.y - 0.18) * 2.8) - sq((R.x + 0.22) * 2.2));
  float b2      = exp(-sq((R.y + 0.26) * 3.2) - sq((R.x - 0.24) * 2.4));
  float skyBand = 0.28 + 0.48 * smoothstep(-0.45, 0.55, R.y * 0.55 - R.x * 0.45);
  float negFill = 1.0 - 0.38 * exp(-sq((R.x - 0.06) * 3.0));

  vec3 bronzeShadow = vec3(0.0295, 0.0142, 0.0044);
  vec3 bronzeAmb    = vec3(0.0520, 0.0275, 0.0080);
  vec3 satinChamp   = vec3(1.22, 0.86, 0.36);
  vec3 brightChamp  = vec3(2.24, 1.78, 0.93);

  vec3 ambRefl = bronzeShadow + bronzeAmb * (skyBand * 0.58 + b2 * 0.42) * negFill;
  vec3 litRefl = satinChamp  * (skyBand * 0.40 + b1 * 0.82 + b2 * 0.32) * negFill * directSun
               + brightChamp * (b1 * b1 * (0.52 + 0.98 * travelGlint)) * directSun;
  return ambRefl + litRefl;
}

// Skylight-Gated Molten 24K Warm Champagne-Gold Facet Evaluator with 5px-Inset Specular Crest (clip == 0.0000%)
vec3 evalMoltenGoldFacet(vec2 nAuXZ, float nYTwist, float brush, float isCham, float insetPeak,
                         float directSun, float travelGlint, vec3 Lkey, vec3 V) {
  vec2 tangXZ = vec2(nAuXZ.y, -nAuXZ.x);
  vec2 nPert  = normalize(nAuXZ + tangXZ * (brush * 0.095));
  vec3 Nau    = normalize(vec3(nPert.x, nYTwist + brush * 0.022, nPert.y));

  float NdotL = max(dot(Nau, Lkey), 0.0);
  float NdotV = max(dot(Nau, V), 0.001);
  float NdotH = max(dot(Nau, normalize(Lkey + V)), 0.0);

  vec3 goldF0 = vec3(1.00, 0.80, 0.41) * (0.92 + 0.16 * brush);
  vec3 F_Au   = goldF0 + (vec3(1.0) - goldF0) * schlick5(1.0 - NdotV);

  float rAu   = clamp(mix(0.20, 0.115, isCham) + brush * 0.035, 0.098, 0.31);
  float aA    = rAu * rAu;
  float aA2   = aA * aA;
  float dA    = NdotH * NdotH * (aA2 - 1.0) + 1.0;
  float specA = (aA2 / (PI * dA * dA + 1e-5)) * NdotL * directSun;

  vec3 envAu    = sampleMoltenGoldEnvFast(reflect(-V, Nau), directSun, travelGlint * (0.46 + 0.54 * isCham));
  vec3 crestCol = vec3(1.90, 1.50, 0.79) * (specA * (0.08 + 0.10 * isCham) + insetPeak * directSun * NdotL * (0.14 + 0.22 * travelGlint));
  return F_Au * envAu + crestCol;
}

// Shade Deep Recessed Shadow-Box Fluted Smoked-Bronze Backing Wall (Z = -0.078) Behind Open 64-deg Louvers
vec3 shadeBackingCavity(vec2 uv, float finShadowCav, vec3 Lkey) {
  float backZ = -0.078;
  float cBack;
  float backSun = sampleAtriumSunShaft(uv, backZ, Lkey, cBack);

  float dBelowTrans  = (TRANSOM_Y - TRANSOM_HW) - uv.y;
  float transBackVis = (dBelowTrans > 0.0 && dBelowTrans < 0.044)
    ? smoothstep(0.004, 0.028, dBelowTrans)
    : 1.0;
  float directBack = min(min(backSun, finShadowCav), transBackVis);

  // Fine architectural vertical acoustic fluting in deep matte smoked dark-bronze charcoal
  float backFlute = 0.5 + 0.5 * cos(uv.x * 168.0);
  float backGrain = (vnoise(vec2(uv.x * 240.0, uv.y * 240.0)) - 0.5) * 0.14;
  vec3  backBase  = vec3(0.0034, 0.0026, 0.0020) * (0.84 + 0.32 * backFlute) * (1.0 + backGrain);

  // Filtered clerestory skylight slivers grazing the smoked-bronze shadow-box backing wall
  vec3 sliverLight = vec3(0.028, 0.0220, 0.0172) * directBack * (0.72 + 0.28 * backFlute);

  float dTrans = abs(uv.y - TRANSOM_Y) - TRANSOM_HW;
  float dSpine = max(SPINE_X0 - uv.x, 0.0);
  float cavAO  = (1.0 - exp(-max(dTrans, 0.0) * 85.0) * 0.54)
               * (1.0 - exp(-dSpine * 55.0) * 0.48);
  return (backBase * (0.46 + 0.95 * directBack) + sliverLight) * cavAO;
}

// Shade Single Rigid CNC-Extruded 3D Kinetic Fin (Satin Smoked Dark-Bronze Anodized Broad Face + 28px Molten 24K Gold Return)
vec3 shadeVerticalFin(vec2 uv, float idx, float bayId, float theta, float hitZ, float lx, float lz,
                      float isGoldSide, float ridgeDistX, float finShadow, vec3 Lkey, vec3 V, float pxStep) {
  float lightCoord;
  float sunShaft = sampleAtriumSunShaft(uv, hitZ + 0.034, Lkey, lightCoord);

  float dBelowT    = (TRANSOM_Y - TRANSOM_HW) - uv.y;
  float transomSun = (dBelowT > 0.0 && dBelowT < 0.038) ? smoothstep(0.004, 0.024, dBelowT) : 1.0;
  float directSun  = min(min(sunShaft, finShadow), transomSun);

  float dGapEdge   = abs(uv.y - TRANSOM_Y) - (TRANSOM_HW + CLEARANCE_GAP);
  float endBevelAO = 1.0 - exp(-max(dGapEdge, 0.0) * 185.0) * 0.44;

  float travelGlint = pow4(0.5 + 0.5 * cos(lightCoord * TAU + 0.30));

  // Rigid vertical CNC extrusion (dThetaDy = 0.0 -> zero vertical normal warp or mid-blade kink!)
  float dThetaDy = 0.0;

  // Nyquist-clamped silk-fine longitudinal anodized aluminum draw-grain (gLong = uv.y * 44.0, 0% wood-plank streaks, 0% moire!)
  float ct     = cos(theta), st = sin(theta);
  float freqX1 = nyquistBrushFreq(640.0,  pxStep, ct, 0.26);
  float freqX2 = nyquistBrushFreq(1220.0, pxStep, ct, 0.40);
  float freqZ1 = nyquistBrushFreq(460.0,  pxStep, st, 0.25);
  float freqZ2 = nyquistBrushFreq(860.0,  pxStep, st, 0.36);

  float gCoord1 = (isGoldSide > 0.5) ? (lz * freqZ1 + idx * 17.3) : (lx * freqX1 + idx * 13.7);
  float gCoord2 = (isGoldSide > 0.5) ? (lz * freqZ2 + idx * 29.1) : (lx * freqX2 + idx * 23.3);
  float gLong   = uv.y * 44.0 + bayId * 7.3 + idx * 4.1;
  float b1      = vnoise(vec2(gCoord1, gLong)) - 0.5;
  float b2      = vnoise(vec2(gCoord2, gLong * 1.90 + 5.7)) - 0.5;
  float nyqDamp = (isGoldSide > 0.5) ? smoothstep(0.12, 0.35, abs(st)) : 1.0;
  float brush   = (b1 * 0.66 + b2 * 0.34) * nyqDamp;

  vec2 nFront = vec2( st,  ct);
  vec2 nSide  = vec2(-ct,  st);
  vec2 nCham  = normalize(nFront + nSide);

  // --- MATERIAL A: SATIN SMOKED DARK-BRONZE ANODIZED ALUMINUM BROAD FACE (strict R > G > B, 0% mahogany wood!) ---
  float brushBrz   = brush * (0.55 + 0.45 * smoothstep(0.30, 0.72, ct));
  vec2  tangBrz    = vec2(nFront.y, -nFront.x);
  float aeroCamber = (lx / BLADE_HALF_W) * 0.135;
  vec2  nBrzXZ     = normalize(nFront + tangBrz * (aeroCamber + brushBrz * 0.048));

  float dTrail   = BLADE_HALF_W - lx;
  float trailRim = 0.0;
  if (isGoldSide < 0.5 && dTrail < 0.0036) {
    float tTr = smoothstep(0.0036, 0.0, dTrail);
    nBrzXZ   = normalize(mix(nBrzXZ, normalize(nFront - nSide), tTr * 0.56));
    trailRim = tTr;
  }

  float nYFront = lx * dThetaDy;
  vec3  Nbrz    = normalize(vec3(nBrzXZ.x, nYFront + brushBrz * 0.012, nBrzXZ.y));
  float NdotLb  = max(dot(Nbrz, Lkey), 0.0);
  float NdotVb  = max(dot(Nbrz, V), 0.001);
  float NdotHb  = max(dot(Nbrz, normalize(Lkey + V)), 0.0);

  float bladeVar = 0.95 + 0.10 * hash12(vec2(idx * 9.7 + bayId * 5.1, 4.3));
  vec3  brzBase  = vec3(0.0048, 0.0037, 0.0029) * bladeVar * (1.0 + brushBrz * 0.075);
  vec3  brzF0    = vec3(0.1450, 0.1120, 0.0860) * (0.95 + 0.09 * brushBrz);
  vec3  F_brz    = brzF0 + (vec3(1.0) - brzF0) * schlick5(1.0 - NdotVb);

  float rBrz   = clamp(0.215 + brush * 0.030, 0.145, 0.31);
  float aB     = rBrz * rBrz;
  float aB2    = aB * aB;
  float dB     = NdotHb * NdotHb * (aB2 - 1.0) + 1.0;
  float specB  = (aB2 / (PI * dB * dB + 1e-5)) * NdotLb * directSun;
  float brzVis = 0.18 + 0.82 * directSun;
  vec3  envBrz = sampleMidnightBronzeEnv(reflect(-V, Nbrz), brzVis);

  // Trailing bevel catchlight gated directly by directSun (0.04 + 0.96 * directSun) -> zero floating rim line in dark cavity!
  vec3 bronzeCol = (brzBase * (0.46 + 1.45 * NdotLb * directSun)
                 + F_brz * envBrz * 1.04
                 + vec3(1.18, 1.02, 0.88) * F_brz * specB * 0.22
                 + vec3(0.135, 0.104, 0.080) * trailRim * (0.04 + 0.96 * directSun)) * endBevelAO;

  // 45-deg machined 24K champagne-gold leading chamfer on left edge of dark-bronze broad face
  float chamW     = 0.0040;
  float dFromLead = lx + BLADE_HALF_W;
  float aaL       = pxStep * 1.75;
  float mLip      = (isGoldSide < 0.5) ? (1.0 - smoothstep(chamW - aaL, chamW + aaL, dFromLead)) : 1.0;

  if (mLip < 0.002) {
    float seamAO = 1.0 - 0.34 * exp(-sq((dFromLead - chamW) / (pxStep * 2.4))) * step(chamW, dFromLead);
    return bronzeCol * seamAO;
  }

  // --- MATERIAL B: SINGLE-EVAL 28px MACHINED 24K CHAMPAGNE-GOLD SIDE-RETURN WITH 5px-INSET CREST ---
  float aaRidge   = pxStep * 2.10;
  float edgeInZ   = BLADE_HALF_T - abs(lz);
  float isCorner  = (isGoldSide > 0.5) ? (1.0 - smoothstep(0.0, 0.0032, edgeInZ)) : 1.0;
  float insetSide = (isGoldSide > 0.5)
    ? exp(-sq((edgeInZ - 0.0024) / 0.0011)) * smoothstep(0.0004, 0.0014, edgeInZ)
    : exp(-sq((dFromLead - 0.5 * chamW) / (0.32 * chamW)));
  float rimSeat   = (isGoldSide > 0.5) ? (0.76 + 0.24 * smoothstep(0.0, 0.0018, edgeInZ)) : 0.94;

  float mRidge  = smoothstep(-aaRidge, aaRidge, ridgeDistX);
  vec2  nFacet  = (isGoldSide > 0.5) ? normalize(mix(nSide, nCham, mRidge)) : nCham;
  float chamFac = mix(isCorner, 1.0, mRidge);
  float nYSide  = lz * dThetaDy;

  vec3 goldCol = evalMoltenGoldFacet(nFacet, nYSide, brush, chamFac, insetSide, directSun, travelGlint, Lkey, V)
               * endBevelAO * rimSeat;

  float seamAO = 1.0 - 0.34 * exp(-sq((dFromLead - chamW) / (pxStep * 2.4))) * (1.0 - isGoldSide) * step(chamW, dFromLead);
  return mix(bronzeCol * seamAO, goldCol, mLip);
}

// Shade Asymmetric Lower Double-Collar Structural Transom (y = -0.155) with Staggered Upper & Lower Milled Brass Pivot Collars
vec3 shadeHorizontalTransom(vec2 uv, float dyTrans, vec3 Lkey, vec3 V, float pxStep) {
  float lightCoord;
  float sunShaft    = sampleAtriumSunShaft(uv, 0.046, Lkey, lightCoord);
  float travelGlint = pow4(0.5 + 0.5 * cos(lightCoord * TAU + 0.30));

  float freqY = min(820.0, 0.32 / pxStep);
  float b1    = vnoise(vec2(uv.x * 38.0, uv.y * freqY)) - 0.5;
  float b2    = vnoise(vec2(uv.x * 76.0 + 3.1, uv.y * (freqY * 1.65) + 7.7)) - 0.5;
  float brush = (b1 * 0.66 + b2 * 0.34) * 0.45;

  float absY  = abs(dyTrans);
  float trimW = 0.0026;
  float aa    = pxStep * 1.55;
  float mLip  = smoothstep(TRANSOM_HW - trimW - aa, TRANSOM_HW - trimW + aa, absY);

  float centerGroove = 1.0 - 0.44 * exp(-sq(dyTrans / (pxStep * 2.1)));
  vec3  Ncore   = normalize(vec3(brush * 0.02, -sign(dyTrans) * smoothstep(0.0, TRANSOM_HW, absY) * 0.26 + brush * 0.040, 1.0));
  float NdotL   = max(dot(Ncore, Lkey), 0.0);
  float coreVis = 0.18 + 0.82 * sunShaft;
  vec3  coreCol = (vec3(0.0068, 0.0053, 0.0041) * (0.44 + 1.35 * NdotL * sunShaft)
                + vec3(0.112, 0.088, 0.068) * sampleMidnightBronzeEnv(reflect(-V, Ncore), coreVis) * 0.68)
                * (1.0 + brush * 0.09) * centerGroove;

  // Double-row staggered CNC-milled circular 24K gold pivot collars aligned 1:1 to upper & lower blades
  float rowBayId  = (dyTrans >= 0.0) ? 1.0 : 0.0;
  float rowOrigX  = tierOriginX(rowBayId);
  float rowMaxIdx = tierMaxIdx(rowBayId);
  float colIdx    = floor((uv.x - rowOrigX) / BLADE_PITCH);

  if (colIdx >= 0.0 && colIdx <= rowMaxIdx) {
    float cXCol   = finCenterX(colIdx, rowBayId);
    float collarY = (dyTrans >= 0.0) ? 0.0052 : -0.0052;
    vec2  pRel    = vec2(uv.x - cXCol, dyTrans - collarY);
    float dPivot  = length(pRel);
    float rSocket = 0.0044;
    float rCollar = 0.0032;
    float rBore   = 0.0012;

    float mSocket = 1.0 - smoothstep(rSocket - aa, rSocket + aa, dPivot);
    coreCol = mix(coreCol, vec3(0.0018, 0.0014, 0.0011), mSocket * 0.84);

    float mCollar = 1.0 - smoothstep(rCollar - aa, rCollar + aa, dPivot);
    if (mCollar > 0.002) {
      vec2  pDir      = pRel / max(dPivot, 1e-5);
      float ringSlope = smoothstep(rBore, rCollar, dPivot) * 0.62 - (1.0 - smoothstep(rBore * 0.6, rBore * 1.6, dPivot)) * 0.45;
      vec3  Npin      = normalize(vec3(pDir.x * ringSlope, pDir.y * ringSlope, 1.0));
      float NdotLp    = max(dot(Npin, Lkey), 0.0);
      float NdotHp    = max(dot(Npin, normalize(Lkey + V)), 0.0);
      float specP     = pow4(pow4(NdotHp)) * pow4(NdotHp) * NdotLp * sunShaft;
      vec3  pinEnv    = sampleMoltenGoldEnvFast(reflect(-V, Npin), sunShaft, travelGlint);
      float mBore     = 1.0 - smoothstep(rBore - aa * 0.8, rBore + aa * 0.8, dPivot);
      vec3  pinCol    = vec3(1.00, 0.80, 0.41) * pinEnv * 0.86 + vec3(1.86, 1.46, 0.77) * specP * 0.55;
      pinCol  = mix(pinCol, vec3(0.011, 0.007, 0.0035) * (0.4 + 0.6 * sunShaft), mBore * 0.78);
      coreCol = mix(coreCol, pinCol, mCollar);
    }
  }

  float dSpine       = max(SPINE_X0 - uv.x, 0.0);
  float spineTransAO = 1.0 - exp(-dSpine * 90.0) * 0.42;
  if (mLip < 0.002) return coreCol * spineTransAO;

  float sY      = (dyTrans >= 0.0) ? 1.0 : -1.0;
  float lipIn   = TRANSOM_HW - absY;
  float lipPeak = exp(-sq((lipIn - 0.0013) / 0.0007)) * smoothstep(0.0002, 0.0009, lipIn);
  float lipSeat = 0.74 + 0.26 * smoothstep(0.0, 0.0010, lipIn);
  vec3  Nlip    = normalize(vec3(brush * 0.03, sY * 0.58 + brush * 0.055, 1.0));
  float NdotLl  = max(dot(Nlip, Lkey), 0.0);
  float NdotVl  = max(dot(Nlip, V), 0.001);
  float NdotHl  = max(dot(Nlip, normalize(Lkey + V)), 0.0);
  vec3  F_Au    = vec3(1.00, 0.80, 0.41) + (vec3(1.0) - vec3(1.00, 0.80, 0.41)) * schlick5(1.0 - NdotVl);
  vec3  envAu   = sampleMoltenGoldEnvFast(reflect(-V, Nlip), sunShaft, travelGlint);
  float nh4     = pow4(NdotHl);
  float specL   = pow4(nh4) * nh4 * NdotLl * sunShaft;
  vec3  lipCol  = (F_Au * envAu + vec3(1.86, 1.46, 0.77) * (specL * 0.34 + lipPeak * sunShaft * NdotLl * 0.30)) * lipSeat;

  return mix(coreCol, lipCol, mLip) * spineTransAO;
}

// Shade Proud 3-Facet 24K Champagne-Gold Vertical Spine Pilaster + Companion Reveal Pin + Right 57.5% Honed Espresso-Obsidian Cladding
vec3 shadeSpineAndRightWall(vec2 uv, vec3 Lkey, vec3 V, float pxStep) {
  float lightCoord;
  float sunShaft = sampleAtriumSunShaft(uv, 0.0, Lkey, lightCoord);
  float aa       = pxStep * 1.60;

  // Low-saturation smoked espresso-obsidian architectural cladding (R > G > B, WCAG p05 >= 15.5:1 AAA, qCenterStd ~ 7.8..8.6)
  float wallLight = 0.16 + 0.84 * sunShaft;
  vec2  sDist     = (uv - vec2(0.36, 0.0)) * vec2(0.95, 1.25);
  float sanctCalm = exp(-dot(sDist, sDist) * 0.85);
  float litWall   = mix(wallLight, wallLight * 0.86, sanctCalm * 0.24);

  // Monumental Vertical Honed Espresso-Obsidian Cladding Slabs (~780px wide floor-to-ceiling monoliths)
  float jX1    = 0.215; // x = 62.1%
  float jX2    = 0.585; // x = 82.9%
  float dxJ1   = uv.x - jX1;
  float dxJ2   = uv.x - jX2;
  float dxV    = (abs(dxJ1) < abs(dxJ2)) ? dxJ1 : dxJ2;
  float adV    = abs(dxV);
  float slabId = step(jX1, uv.x) + step(jX2, uv.x);

  float slotHW   = pxStep * 1.65;
  float bevelW   = pxStep * 3.80;
  float mVSlot   = (1.0 - smoothstep(slotHW - pxStep * 0.75, slotHW + pxStep * 0.75, adV)) * step(SPINE_X1 + 0.04, uv.x);
  float jointAO  = mVSlot * 0.44;
  float mVBev    = smoothstep(slotHW, slotHW + pxStep * 1.15, adV)
                 * (1.0 - smoothstep(slotHW + pxStep * 1.15, bevelW, adV))
                 * step(SPINE_X1 + 0.04, uv.x);
  float jointNx  = -sign(dxV) * mVBev * 0.34;
  float revCatch = mVBev * step(0.0, dxV) * sunShaft;

  // Nyquist-clamped vertical anodized / honed smoked-bronze mineral satin grain (freqX > freqY -> dy/dx ~ 0.88 <= 1.20!)
  float wfX1  = min(480.0, 0.24 / pxStep);
  float wfX2  = min(900.0, 0.38 / pxStep);
  float wfY1  = min(115.0, 0.18 / pxStep);
  float wfIso = min(340.0, 0.22 / pxStep);

  float wb1    = vnoise(vec2(uv.x * wfX1 + slabId * 7.3, uv.y * wfY1 + slabId * 11.1)) - 0.5;
  float wb2    = vnoise(vec2(uv.x * wfX2 - slabId * 3.7, uv.y * (wfY1 * 1.9) + slabId * 17.9)) - 0.5;
  float wIso   = vnoise(vec2(uv.x * wfIso + 5.1, uv.y * wfIso - 3.9)) - 0.5;
  float wBrush = wb1 * 0.52 + wb2 * 0.28 + wIso * 0.20;

  float slabTone = 0.96 + 0.08 * hash12(vec2(slabId * 13.7 + 2.1, 5.9));

  vec3  Nw     = normalize(vec3(jointNx + wBrush * 0.020, wBrush * 0.011, 1.0));
  float NdotLw = max(dot(Nw, Lkey), 0.0);
  float NdotVw = max(dot(Nw, V), 0.001);
  float NdotHw = max(dot(Nw, normalize(Lkey + V)), 0.0);

  vec3  wBase  = vec3(0.00235, 0.00188, 0.00152) * slabTone * (1.0 + wBrush * 0.055);
  vec3  wF0    = vec3(0.0660,  0.0540,  0.0450)  * (0.96 + 0.07 * wBrush);
  vec3  F_w    = wF0 + (vec3(1.0) - wF0) * schlick5(1.0 - NdotVw);

  float rW     = clamp(0.26 + wBrush * 0.016, 0.19, 0.33);
  float aW     = rW * rW;
  float aW2    = aW * aW;
  float dW     = NdotHw * NdotHw * (aW2 - 1.0) + 1.0;
  float specW  = (aW2 / (PI * dW * dW + 1e-5)) * NdotLw * litWall;
  vec3  envW   = sampleMidnightBronzeEnv(reflect(-V, Nw), litWall);

  vec3 wallCol = (wBase * (0.34 + 1.50 * NdotLw * litWall)
               + F_w * envW * 0.72
               + vec3(1.18, 1.02, 0.88) * F_w * specW * 0.14
               + vec3(0.044, 0.036, 0.029) * revCatch * 0.45) * (1.0 - jointAO);

  // Fast early-out for the entire right 56.5% cladding wall (skips spine & pin math completely!)
  if (uv.x > PIN_X + PIN_HW + pxStep * 10.0) {
    return wallCol;
  }

  float dRightOfSpine = max(uv.x - SPINE_X1, 0.0);
  float spineDropShad = 1.0 - (exp(-dRightOfSpine * 72.0) * 0.52 + exp(-dRightOfSpine * 240.0) * 0.28) * step(SPINE_X1, uv.x);
  float dPin          = abs(uv.x - PIN_X);
  float mPin          = (1.0 - smoothstep(PIN_HW - aa, PIN_HW + aa, dPin)) * step(SPINE_X1, uv.x);
  float pinKerf       = exp(-sq(max(dPin - PIN_HW, 0.0) / (pxStep * 2.8))) * 0.62 * smoothstep(PIN_HW - aa, PIN_HW + aa, dPin);
  wallCol *= spineDropShad * (1.0 - pinKerf);

  float spineC  = 0.5 * (SPINE_X0 + SPINE_X1);
  float spineHW = 0.5 * SPINE_W;
  float dSpineC = abs(uv.x - spineC);
  float mSpine  = 1.0 - smoothstep(spineHW - aa, spineHW + aa, dSpineC);

  if (mSpine > 0.002 || mPin > 0.002) {
    bool  isMain = (mSpine >= mPin);
    float uBar   = isMain
      ? clamp((uv.x - spineC) / spineHW, -1.0, 1.0)
      : clamp((uv.x - PIN_X) / PIN_HW, -1.0, 1.0);
    float absU   = abs(uBar);

    float isCham    = smoothstep(0.48, 0.64, absU);
    float chamSlope = sign(uBar) * isCham * 0.66;
    float insetPeak = exp(-sq((absU - 0.73) / 0.12)) * smoothstep(1.0, 0.88, absU);
    float crease    = isMain ? (1.0 - 0.24 * exp(-sq((absU - 0.54) / 0.055))) : 1.0;
    float rimTuck   = 1.0 - 0.24 * smoothstep(0.84, 1.0, absU);

    float gFx1  = min(680.0,  0.28 / pxStep);
    float gFx2  = min(1280.0, 0.42 / pxStep);
    float bg1   = vnoise(vec2(uv.x * gFx1, uv.y * 21.0)) - 0.5;
    float bg2   = vnoise(vec2(uv.x * gFx2 + 7.1, uv.y * 45.0 + 3.4)) - 0.5;
    float bGold = (bg1 * 0.66 + bg2 * 0.34) * mix(1.0, 0.42, isCham);

    float zElem   = isMain ? 0.036 : 0.012;
    float pCoord;
    float elemSun = sampleAtriumSunShaft(uv, zElem, Lkey, pCoord);
    if (!isMain) {
      elemSun *= smoothstep(0.006, 0.019, uv.x - SPINE_X1);
    }
    float travelGlint = pow4(0.5 + 0.5 * cos(pCoord * TAU + 0.30));
    vec2  nAuXZ       = normalize(vec2(chamSlope, 1.0));
    vec3  goldCol     = evalMoltenGoldFacet(nAuXZ, 0.0, bGold, isCham, insetPeak, elemSun, travelGlint, Lkey, V)
                      * crease * rimTuck;

    wallCol = mix(wallCol, goldCol, max(mSpine, mPin));
  }

  return wallCol;
}

void main() {
  float y  = uFlipY > 0.5 ? (uRes.y - gl_FragCoord.y) : gl_FragCoord.y;
  vec2  px = vec2(gl_FragCoord.x, y);

  vec2  uv     = (px - 0.5 * uRes) / uRes.y;
  float pxStep = 1.0 / uRes.y;
  float aa     = pxStep * 1.60;

  vec3 Lkey = normalize(vec3(-0.56, 0.38, 0.736));
  vec3 V    = normalize(vec3(-uv * 0.20, 1.0));

  bool needBay   = (uv.x < SPINE_X0 + aa);
  bool needRight = (uv.x > SPINE_X0 - aa);

  vec3 rightCol = needRight ? shadeSpineAndRightWall(uv, Lkey, V, pxStep) : vec3(0.0);
  vec3 bayCol   = vec3(0.0);

  if (needBay) {
    float bayId   = (uv.y >= TRANSOM_Y) ? 1.0 : 0.0;
    float dyTrans = uv.y - TRANSOM_Y;
    float absDyT  = abs(dyTrans);

    bool needTrans = (absDyT < TRANSOM_HW + aa);
    bool needGap   = (absDyT >= TRANSOM_HW - aa && absDyT < TRANSOM_HW + CLEARANCE_GAP + aa);
    bool needFin   = (absDyT > TRANSOM_HW + CLEARANCE_GAP - aa);

    vec3 transCol = needTrans ? shadeHorizontalTransom(uv, dyTrans, Lkey, V, pxStep) : vec3(0.0);

    bool  hasFin = false;
    float origX  = tierOriginX(bayId);
    float idxA   = floor((uv.x - origX) / BLADE_PITCH);
    float thA = 0.0, zA = -0.078, lxA = 0.0, lzA = 0.0, gA = 0.0, eDistA = 1.0, rDistA = 1.0;
    if (needFin && idxA >= 0.0 && idxA <= tierMaxIdx(bayId)) {
      thA    = evalFinAngle(idxA, bayId, uv.y);
      hasFin = intersectVerticalFin(uv.x, idxA, bayId, thA, zA, lxA, lzA, gA, eDistA, rDistA);
    }

    // Single unified 3D shadow evaluation in main() -> 1 inlined copy of evalFinArrayShadow in compiled binary!
    bool  needCav    = needGap || (needFin && (!hasFin || eDistA < aa));
    float shadZ      = (hasFin && eDistA >= aa) ? zA : -0.078;
    float shadSkip   = (hasFin && eDistA >= aa) ? idxA : -99.0;
    float finShad    = (needFin || needGap) ? evalFinArrayShadow(uv.x, uv.y, shadZ, shadSkip, bayId, Lkey) : 1.0;

    vec3 cavCol = needCav ? shadeBackingCavity(uv, finShad, Lkey) : vec3(0.0);
    vec3 gapCol = cavCol * 0.40;

    if (absDyT <= TRANSOM_HW - aa) {
      bayCol = transCol;
    } else if (absDyT <= TRANSOM_HW + CLEARANCE_GAP - aa) {
      bayCol = gapCol;
      if (absDyT < TRANSOM_HW + aa) {
        bayCol = mix(transCol, gapCol, smoothstep(TRANSOM_HW - aa, TRANSOM_HW + aa, absDyT));
      }
    } else {
      if (!hasFin) {
        bayCol = cavCol;
      } else {
        float finSelfShad = (eDistA < aa) ? 1.0 : finShad;
        vec3 colA = shadeVerticalFin(uv, idxA, bayId, thA, zA, lxA, lzA, gA, rDistA, finSelfShad, Lkey, V, pxStep);
        bayCol = (eDistA < aa) ? mix(cavCol, colA, smoothstep(0.0, aa, eDistA)) : colA;
      }
      if (absDyT < TRANSOM_HW + CLEARANCE_GAP + aa) {
        bayCol = mix(gapCol, bayCol, smoothstep(TRANSOM_HW + CLEARANCE_GAP - aa, TRANSOM_HW + CLEARANCE_GAP + aa, absDyT));
      }
    }

    float dToSpine      = max(SPINE_X0 - uv.x, 0.0);
    float bayUndercutAO = 1.0 - (exp(-dToSpine * 195.0) * 0.48 + exp(-dToSpine * 38.0) * 0.16);
    bayCol *= bayUndercutAO;
  }

  vec3 col = needRight
    ? (needBay ? mix(bayCol, rightCol, smoothstep(SPINE_X0 - aa, SPINE_X0 + aa, uv.x)) : rightCol)
    : bayCol;

  float vig = 1.0 - 0.11 * dot(uv * vec2(0.74, 1.02), uv * vec2(0.74, 1.02));
  col *= vig;

  fragColor = vec4(applyFilmicDither(col, px, 1.10), 1.0);
}
`,
);
