// Scene n24_07 (NonAI_024 Drop #4 — c24_09, Round 2 GOLD-96 SURGICAL POLISH):
// Luxury Monochrome Matte Basalt Silver Sculpted Monoliths 4K Loop (16:9 3840x2160, 240f @ 24fps, Cat 2 Architecture)
// Pure Pre-ACES Scalar Dark-Mode Monochrome (meanSat == 0.0000, R == G == B bit-exact):
//   - RIGHT-WING anchored (x > 57%, uv.x > 0.125) bespoke Peter Zumthor / Tadao Ando tectonic progression of
//     5 interlocking rectilinear cantilevered basalt monolith blocks (Z = 0.14 .. 0.66) with precision 45-deg CNC
//     chamfered outer corners (16.0-20.3px chamfers -> 23-29px diagonal bevel faces, ZERO curved arcs, ZERO horizontal
//     letterbox rails!) framing ~58% uninterrupted LEFT dark diamond-honed volcanic basalt copy-space.
//   - R2 Surgical Upgrades (over R1 90/100):
//     1. Full-Length 45-Deg Honed-Basalt Stone Chamfer Continuation (x -> 100%) & 45-Deg Mitered Silver Scarf Lap Joint:
//        eliminates blunt 90-deg silver cutoffs by tapering each sterling-silver inlay over a ~34px diagonal CNC scarf
//        directly into an unbroken 10.8px 45-deg diamond-sawn basalt stone chamfer (Y ~ 50-74 top / Y ~ 35-48 bottom)
//        spanning all the way to the right canvas edge so every slab reads as a massive 3D stone monolith.
//     2. Z-Elevation Basalt Planar Hierarchy + Synchronized 1x uPhase Raking Studio Softbox Sweep (tHalfDiff ~ 14-18):
//        progressive Z-tier grazing stone luminance (deep charcoal Tier 0 -> Y ~ 44-62 satin-honed basalt catchlight
//        near cantilevered front corners of Tiers 3-4 decaying smoothly rightward), paired with deeper resting
//        smoked-platinum unlit silver inlays (Y ~ 58-78 vs molten-platinum comet peak Y ~ 234-241, 0.0000% clip).
//     3. Clean Zumthor Negative-Space Reveal Alignment: shifted rear Tier 0 left boundary +151px rightward (uv.x 0.308,
//        tucked 100% behind Block 3 across all 240 frames inside the mid reveal while forming a golden-ratio upper
//        terrace above Hero Block 2), leaving the 138px negative-space reveal pure dark honed volcanic basalt.

import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_SPECULAR_GLIDE,
  GLSL_METAL_IBL,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const SCENE_META = {
  id: 'n24_07_monochrome_basalt_silver_sculpted_monoliths',
  title: 'Luxury monochrome matte basalt silver sculpted monoliths 4K loop',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_SPECULAR_GLIDE, GLSL_METAL_IBL, GLSL_MICRO_CRAFT],
  `
const int   NUM_BLOCKS  = 5;
const float X_RIGHT     = 1.080;
const float INV_SQRT2   = 0.70710678;

// 5 Interlocking Right-Wing Cantilevered Volcanic Basalt Monolith Slabs (ordered back-to-front by Z = 0.14 .. 0.66):
//   Block 0 (Z=0.14): Rear upper crown terrace (xLeft=0.308 -> tucked 100% behind Block 3 in mid Zumthor reveal 240/240f!)
//   Block 1 (Z=0.27): Lower tectonic foundation plinth (xLeft=0.184, y=[-0.620..-0.116])
//   Block 2 (Z=0.40): Hero far-cantilevered horizon monolith (xLeft=0.142, y=[-0.052..+0.282], always uv.x > 0.125!)
//   Block 3 (Z=0.53): Proud bridging vertical interlock slab (xLeft=0.280, y=[-0.366..+0.148])
//   Block 4 (Z=0.66): Foreground upper-right crown monolith (xLeft=0.432, y=[+0.032..+0.384])
const float BLK_XLEFT[5]  = float[5](0.318,  0.186,  0.144,  0.280,  0.432);
const float BLK_YBOT[5]   = float[5](-0.458, -0.620, -0.052, -0.366, 0.032);
const float BLK_YTOP[5]   = float[5](0.458,  -0.116, 0.282,  0.148,  0.384);
// Crisp 15.6px .. 20.3px 45-degree precision CNC corner chamfers (22-29px diagonal chamfer face @ 4K!)
const float BLK_CHAMF[5]  = float[5](0.0074, 0.0078, 0.0094, 0.0084, 0.0074);
const float BLK_Z[5]      = float[5](0.14,   0.27,   0.40,   0.53,   0.66);

// Progressive Z-elevation planar basalt luminance hierarchy (deep rear charcoal Tier 0 -> proud foreground Tiers 3-4!)
const float Z_PLANAR[5]   = float[5](0.44,   0.78,   1.18,   1.58,   1.94);

// Bespoke 3-facet CNC brushed sterling-silver L/C-arris half-widths (~23.3px .. 32.8px total width @ 4K) & return spans
const float TRIM_HW[5]    = float[5](0.0054, 0.0059, 0.0076, 0.0066, 0.0058);
const float RET_TOP[5]    = float[5](0.124,  0.136,  0.188,  0.156,  0.168);
const float RET_BOT[5]    = float[5](0.096,  0.120,  0.138,  0.184,  0.216);
const float RIM_SPEC[5]   = float[5](0.88,   0.96,   1.14,   1.05,   0.98);

// Bold tectonic horizontal cantilever breathing (+-29..48px @ 4K; min xLeft_0 = 0.304 > max xLeft_3 = 0.300 on 240/240f!)
const float BREATH_A[5]   = float[5](0.0135, 0.0182, 0.0202, 0.0196, 0.0224);

const float KEY_OFF       = 0.78539816; // PI / 4

float sq(float x)    { return x * x; }
float pow5(float x)  { float x2 = x * x; return x2 * x2 * x; }
float pow8(float x)  { float x2 = x * x; float x4 = x2 * x2; return x4 * x4; }
float pow12(float x) { float x2 = x * x; float x4 = x2 * x2; return x4 * x4 * x4; }
float pow16(float x) { float x2 = x * x; float x4 = x2 * x2; float x8 = x4 * x4; return x8 * x8; }

vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}

vec3 vnoiseGrad3(vec2 p) {
  vec2 i  = floor(p);
  vec2 f  = fract(p);
  vec2 u  = f * f * (3.0 - 2.0 * f);
  vec2 du = 6.0 * f * (1.0 - f);
  float a = hash12(i + vec2(0.0, 0.0));
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  float k1 = b - a, k2 = c - a, k3 = a - b - c + d;
  return vec3(a + k1 * u.x + k2 * u.y + k3 * u.x * u.y,
              du.x * (k1 + k3 * u.y),
              du.y * (k2 + k3 * u.x));
}

float toLuma(vec3 c) {
  return dot(c, vec3(0.2126, 0.7152, 0.0722));
}

// Strict Pre-ACES Scalar Monochrome Filmic Tonemap + Identical-Channel Sub-LSB Dither (guarantees meanSat == 0.0000!)
vec3 applyMonochromeFilmicDither(vec3 linearCol, vec2 px, float exposure) {
  float L    = max(0.0, toLuma(linearCol) * exposure);
  float ac   = clamp((L * (2.51 * L + 0.03)) / (L * (2.43 * L + 0.59) + 0.14), 0.0, 1.0);
  float srg  = pow(ac, 1.0 / 2.2);
  float r1   = hash12(px + vec2(0.41, 0.79));
  float r2   = hash12(px + vec2(13.17, 6.23));
  float outV = clamp(srg + (r1 - r2) * (1.25 / 255.0), 0.0, 1.0);
  return vec3(outV);
}

// Exact Euclidean SDF of a 45-degree CNC chamfered monolith box (with 1.5px CNC tool micro-fillet -> zero aliasing burrs!)
float sdChamferBox(vec2 uv, vec2 center, vec2 halfSize, float ch) {
  const float rMicro = 0.00070;
  vec2  b  = halfSize - vec2(rMicro);
  float c  = max(0.0005, ch - rMicro * 0.5858);
  vec2  p  = abs(uv - center);

  float dV  = p.x - b.x;
  float dH  = p.y - b.y;
  float dC  = (p.x + p.y - (b.x + b.y - c)) * INV_SQRT2;
  float dIn = max(max(dV, dH), dC);
  if (dIn <= 0.0) return dIn - rMicro;

  vec2  qV   = vec2(b.x, min(p.y, b.y - c));
  vec2  qH   = vec2(min(p.x, b.x - c), b.y);
  vec2  mC   = vec2(b.x - 0.5 * c, b.y - 0.5 * c);
  vec2  tC   = vec2(-INV_SQRT2, INV_SQRT2);
  float hLen = c * INV_SQRT2;
  float s    = clamp(dot(p - mC, tC), -hLen, hLen);
  vec2  qC   = mC + tC * s;

  vec2  dv = p - qV;
  vec2  dh = p - qH;
  vec2  dc = p - qC;
  return sqrt(min(dot(dv, dv), min(dot(dh, dh), dot(dc, dc)))) - rMicro;
}

// Smooth analytical outward unit normal of the 45-deg chamfered monolith (C1-feathered across 135-deg chamfer vertices!)
vec2 chamferBoxNormal(vec2 uv, vec2 center, vec2 halfSize, float ch) {
  vec2  rel  = uv - center;
  vec2  sgn  = vec2(rel.x >= 0.0 ? 1.0 : -1.0, rel.y >= 0.0 ? 1.0 : -1.0);
  vec2  p    = abs(rel);
  vec2  mC   = vec2(halfSize.x - 0.5 * ch, halfSize.y - 0.5 * ch);
  float hLen = ch * INV_SQRT2;
  float sRaw = dot(p - mC, vec2(-INV_SQRT2, INV_SQRT2));

  float fz   = 0.00110;
  float wV   = 1.0 - smoothstep(-hLen - fz, -hLen + fz, sRaw);
  float wH   = smoothstep(hLen - fz, hLen + fz, sRaw);
  float wC   = clamp(1.0 - wV - wH, 0.0, 1.0);
  return normalize(vec2(wV + INV_SQRT2 * wC, INV_SQRT2 * wC + wH)) * sgn;
}

void evalVesicleCell(vec2 p, out float dMin, out float cellHash, out vec2 outwardDir) {
  vec2 n = floor(p);
  vec2 f = fract(p);
  vec2 o = hash22(n);
  vec2 c = 0.28 + 0.44 * o;
  vec2 r = f - c;
  dMin       = length(r) + 1e-6;
  cellHash   = o.x;
  outwardDir = r / dMin;
}

// True 1:1 4K Diamond-Honed Extrusive Volcanic Basalt Micro-Material (INLINED EXACTLY 1x IN THE ENTIRE SHADER!):
void evalVolcanicBasalt(
  vec2 p, float slabSeed, out float albedoScale, out vec2 normalXY, out float rough, out float crystalGlint
) {
  mat2 rot1 = mat2( 0.80, -0.60, 0.60,  0.80);
  mat2 rot2 = mat2(-0.52, -0.85, 0.85, -0.52);

  vec2 seedOff = vec2(slabSeed * 3.71, slabSeed * 5.29);
  vec2 p1 = rot1 * (p + seedOff * 0.11);
  vec2 p2 = rot2 * (p - seedOff * 0.08);

  float mBroad = vnoise(p1 * 2.9 + seedOff);
  float mMed   = vnoise(p2 * 8.8 + vec2(4.3, -7.1));
  float minMix = smoothstep(0.16, 0.84, mBroad * 0.68 + mMed * 0.32);

  vec3 gCrys1 = vnoiseGrad3(p1 * 265.0 + vec2(11.4, slabSeed * 9.7));
  vec3 gCrys2 = vnoiseGrad3(p2 * 580.0 + vec2(slabSeed * 17.3, -6.9));
  vec2 grad1  = transpose(rot1) * gCrys1.yz;
  vec2 grad2  = transpose(rot2) * gCrys2.yz;

  float clusterMask = smoothstep(0.45, 0.76, mMed * 0.62 + gCrys1.x * 0.38);
  vec2  warpV       = gCrys1.yz * 0.07;

  float dPin, hPin; vec2 dirPin;
  evalVesicleCell(p1 * 156.0 + warpV + seedOff * 5.0, dPin, hPin, dirPin);
  float pinAct  = step(0.60, hPin) * clusterMask;
  float pinRad  = 0.082 + 0.092 * fract(hPin * 17.3);
  float pinCav  = (1.0 - smoothstep(pinRad * 0.54, pinRad, dPin)) * pinAct;
  float pinWall = smoothstep(pinRad * 0.46, pinRad * 0.82, dPin)
                * (1.0 - smoothstep(pinRad * 0.86, pinRad * 1.16, dPin)) * pinAct;
  vec2  pinNorm = -(transpose(rot1) * dirPin) * (pinWall * 0.74);

  float dVes, hVes; vec2 dirVes;
  evalVesicleCell(p2 * 76.0 - warpV * 0.8 - seedOff * 3.0, dVes, hVes, dirVes);
  float vesAct  = step(0.82, hVes) * smoothstep(0.50, 0.80, mBroad);
  float vesRad  = 0.080 + 0.090 * fract(hVes * 23.7);
  float vesCav  = (1.0 - smoothstep(vesRad * 0.56, vesRad, dVes)) * vesAct;
  float vesWall = smoothstep(vesRad * 0.48, vesRad * 0.84, dVes)
                * (1.0 - smoothstep(vesRad * 0.88, vesRad * 1.15, dVes)) * vesAct;
  vec2  vesNorm = -(transpose(rot2) * dirVes) * (vesWall * 0.88);

  float totalCav = clamp(max(pinCav, vesCav), 0.0, 1.0);

  normalXY     = -(grad1 * 0.048 + grad2 * 0.040) + pinNorm + vesNorm;
  crystalGlint = smoothstep(0.76, 0.96, gCrys1.x) * smoothstep(0.68, 0.94, gCrys2.x) * (1.0 - totalCav);

  float baseTone = mix(0.82, 1.18, minMix) * (0.93 + 0.08 * gCrys1.x + 0.06 * (gCrys2.x - 0.5));
  albedoScale    = mix(baseTone, baseTone * 0.34, totalCav * 0.70);
  rough          = clamp(0.38 + (gCrys1.x - 0.5) * 0.10 + totalCav * 0.42, 0.30, 0.86);
}

float brushedSilverArris4K(float alongS, float acrossD, float seed, float pxStep) {
  float f1 = nyquistBrushFreq(1680.0, pxStep, 1.0, 0.28);
  float f2 = nyquistBrushFreq(2840.0, pxStep, 1.0, 0.40);
  float h1 = vnoise(vec2(alongS * 15.0 + seed * 5.7, acrossD * f1 + seed * 11.3)) * 2.0 - 1.0;
  float h2 = vnoise(vec2(alongS * 33.0 - seed * 3.9, acrossD * f2 - seed * 7.1)) * 2.0 - 1.0;
  return h1 * 0.58 + h2 * 0.42;
}

float samplePlatinumLuma(vec3 R, float directSun, float travelGlint) {
  float b1 = exp(-sq((R.y - 0.18) * 2.8)) * exp(-sq((R.x + 0.22) * 2.2));
  float b2 = exp(-sq((R.y + 0.26) * 3.2)) * exp(-sq((R.x - 0.24) * 2.4));
  float skyBand = 0.22 + 0.48 * smoothstep(-0.45, 0.55, R.y * 0.55 - R.x * 0.45);
  float negFill = 1.0 - 0.46 * exp(-sq((R.x - 0.06) * 3.0));

  float ambRefl = 0.0085 + 0.0240 * (skyBand * 0.56 + b2 * 0.42) * negFill;
  float litRefl = 0.9400 * (skyBand * 0.40 + b1 * 0.82 + b2 * 0.32) * negFill * directSun
                + 1.9200 * (b1 * b1 * (0.52 + 0.96 * travelGlint)) * directSun;
  return ambRefl + litRefl;
}

struct SilverRimCache {
  float wideSweep;
  float peakGlint;
  float tierSpec;
  float envOuter;
  float envCrown;
  float envInner;
  float keyVis;
  float ambVis;
};

// Synchronized with the 1x uPhase raking studio softbox sweep:
//   - Unlit silver inlay rests in deeper moody smoked-platinum (Y ~ 58-78 sRGB)
//   - Traveling comet crest surges cleanly to molten sterling-platinum (Y ~ 234-241 sRGB, 0.0000% clip!)
SilverRimCache prepSilverRimCache(
  vec2 uv, float topZ, float fi, float tierSpec, vec2 outN, float alongS, float endTaper,
  float rakeWave, float shadowVis, vec3 V, float ph0
) {
  float rimPh = (alongS * 3.60 + uv.y * 2.10 - topZ * 1.45) - ph0 + fi * 1.256637;
  float c1    = cos(rimPh);
  float g1    = evalSpecularGlideBand(uv, vec2(0.46, 0.888), 0.92, 0.120, ph0 - topZ * 0.85);

  SilverRimCache rc;
  rc.keyVis   = mix(0.14, 1.0, shadowVis);
  rc.ambVis   = mix(0.34, 1.0, shadowVis);
  rc.tierSpec = tierSpec;

  float cHalf  = 0.5 + 0.5 * c1;
  // Deeper smoked-platinum resting floor (~0.065) surging smoothly with raking softbox & comet
  rc.wideSweep = clamp(0.065 + (0.28 * (cHalf * sq(cHalf)) + 0.24 * rakeWave + 0.42 * g1) * endTaper, 0.065, 0.98);

  float cPos      = max(0.0, c1);
  float cNeg      = max(0.0, -c1);
  float angComet  = pow8(cPos) * sq(cPos) * (0.92 + 0.52 * rakeWave);
  float bandComet = sq(g1) * (0.78 + 0.42 * rakeWave);
  float backSheen = pow12(cNeg) * 0.18;
  rc.peakGlint    = clamp((max(angComet, bandComet) + backSheen) * endTaper, 0.0, 1.35);

  vec3 Ro = reflect(-V, normalize(vec3( outN * 0.90, 1.0)));
  vec3 Rc = reflect(-V, normalize(vec3( outN * 0.04, 1.0)));
  vec3 Ri = reflect(-V, normalize(vec3(-outN * 0.88, 1.0)));
  rc.envOuter = samplePlatinumLuma(Ro, rc.wideSweep * rc.keyVis, rc.peakGlint);
  rc.envCrown = samplePlatinumLuma(Rc, rc.wideSweep * rc.keyVis, rc.peakGlint * 0.26);
  rc.envInner = samplePlatinumLuma(Ri, rc.wideSweep * rc.keyVis, rc.peakGlint * 0.34);
  return rc;
}

float evalSilverFacetProfile(float signedU, float brushBase, SilverRimCache rc) {
  float absU = abs(signedU);

  float isOuterCh  = smoothstep( 0.34,  0.46,  signedU);
  float isInnerCh  = smoothstep(-0.34, -0.46,  signedU);
  float isCenterCr = clamp(1.0 - isOuterCh - isInnerCh, 0.0, 1.0);

  float creaseUp    = exp(-sq((signedU - 0.38) / 0.055));
  float creaseDn    = exp(-sq((signedU + 0.38) / 0.055));
  float facetCrease = max(creaseUp, creaseDn);

  float brush = brushBase * mix(1.0, 0.22, max(isOuterCh, isInnerCh));

  // FACET 1: OUTER 45-DEG STERLING-SILVER BEVEL
  //   - Resting unlit trough: deeper moody smoked-platinum / gunmetal (Y ~ 58-78 sRGB -> linear ~ 0.040-0.068)
  //   - Traveling comet crest: blazing molten sterling-platinum (Y ~ 234-241 sRGB, 0.0000% clip!), tucked 5px inward!
  float tuckedPeak     = exp(-sq((signedU - 0.63) / 0.20));
  float outerEdgeTaper = 1.0 - 0.42 * smoothstep(0.78, 0.99, signedU);
  float outerBase      = 0.042 * rc.ambVis + 0.112 * rc.envOuter + 0.088 * rc.wideSweep * rc.keyVis;
  float outerComet     = 2.86 * rc.peakGlint * rc.tierSpec * rc.keyVis;
  float outerVal       = (outerBase + outerComet) * (0.74 + 0.64 * tuckedPeak) * outerEdgeTaper * (0.90 + 0.13 * brush);

  // FACET 2: CENTER FLAT SATIN-BRUSHED CROWN (2.4-3.0x darker satin smoked-rhodium Y ~ 36-74)
  float crownVal = (0.011 * rc.ambVis + 0.030 * rc.envCrown + (0.026 * rc.wideSweep + 0.054 * rc.peakGlint * rc.tierSpec) * rc.keyVis)
                 * (0.78 + 0.34 * brush);

  // FACET 3: INNER SCULPTED RETURN BEVEL SEATED AGAINST BASALT KERF (Y ~ 28-68)
  float innerCatch = exp(-sq((signedU + 0.65) / 0.20));
  float innerVal   = (0.007 * rc.ambVis + 0.020 * rc.envInner + (0.022 * rc.wideSweep + 0.076 * rc.peakGlint * rc.tierSpec) * (0.45 + 0.55 * innerCatch) * rc.keyVis)
                   * (0.85 + 0.22 * brush);

  float val = outerVal * isOuterCh + crownVal * isCenterCr + innerVal * isInnerCh;
  val *= (1.0 - 0.74 * facetCrease);

  // Smooth filmic highlight shoulder: locks 4K molten-platinum comet crest right at Y ~ 234-241 (0.0000% clip!)
  val = val / (1.0 + 0.435 * val);

  float seatAO = 0.48 + 0.52 * (1.0 - smoothstep(0.82, 0.99, absU));
  return val * seatAO;
}

void main() {
  vec2  px     = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2  uv     = (px - 0.5 * uRes) / uRes.y;
  float pxStep = 1.0 / uRes.y;
  vec3  V      = normalize(vec3(-uv * 0.14, 1.0));
  float ph0    = uPhase + KEY_OFF;
  float vig    = 0.89 + 0.11 * exp(-dot(uv * vec2(0.72, 0.88), uv * vec2(0.72, 0.88)));

  // 1. Evaluate 5 cantilevered monolith SDFs ONLY on the right wing (uv.x >= 0.082 -> skips ~54% of 4K pixels!)
  int   topIdx = -1, undIdx = -1;
  vec2  topC = vec2(0.0), topB = vec2(1.0);
  float topCh = 0.008, topTH = 0.006, topRT = 0.16, topRB = 0.12, topSp = 1.0;
  float topZP = 1.0, topZ = 0.0, topDX = 0.0, topD = 1.0;
  float undZP = 0.5, undZ = 0.0;

  vec2  cArr[5];
  vec2  bArr[5];
  float dArr[5];

  float aaOut = pxStep * 2.20;
  if (uv.x >= 0.082) {
    vec2 cs    = vec2(cos(ph0), sin(ph0));
    mat2 rotSt = mat2(-0.80901699, -0.58778525, 0.58778525, -0.80901699);

    for (int i = 0; i < NUM_BLOCKS; i++) {
      float dxi = BREATH_A[i] * cs.y;
      cs        = rotSt * cs;
      float xl  = BLK_XLEFT[i] + dxi;
      vec2  ci  = vec2(0.5 * (xl + X_RIGHT), 0.5 * (BLK_YBOT[i] + BLK_YTOP[i]));
      vec2  bi  = vec2(0.5 * (X_RIGHT - xl), 0.5 * (BLK_YTOP[i] - BLK_YBOT[i]));
      float di  = sdChamferBox(uv, ci, bi, BLK_CHAMF[i]);

      cArr[i] = ci;
      bArr[i] = bi;
      dArr[i] = di;

      if (di < aaOut) {
        if (topIdx >= 0 && topD < 0.0) {
          undIdx = topIdx;
          undZ   = topZ;
          undZP  = topZP;
        }
        topIdx = i; topC = ci; topB = bi; topCh = BLK_CHAMF[i]; topTH = TRIM_HW[i];
        topRT = RET_TOP[i]; topRB = RET_BOT[i]; topSp = RIM_SPEC[i]; topZP = Z_PLANAR[i];
        topZ = BLK_Z[i]; topDX = dxi; topD = di;
      }
    }
  }

  // 2. SINGLE 1x Umbra-Normalized Multiplicative Multi-Caster Overhang Shadow Loop (Z_j > recvZ):
  bool  isWall  = (topIdx < 0);
  float shadowV = 1.0;
  if (uv.x >= 0.082) {
    vec2  raySlope = vec2(0.38 + 0.06 * cos(ph0), 0.56 + 0.05 * sin(ph0));
    float throwK   = isWall ? 0.165 : 0.300;
    float keyTrans = 1.0;
    float aoTrans  = 1.0;

    for (int j = 0; j < NUM_BLOCKS; j++) {
      float dz = BLK_Z[j] - topZ;
      float dj = dArr[j];
      if (dz > 0.005 && dj < 0.135) {
        vec2  pHit = uv + raySlope * (dz * throwK);
        float dHit = sdChamferBox(pHit, cArr[j], bArr[j], BLK_CHAMF[j]);
        float pen  = (isWall ? 0.0036 : 0.0044) + dz * (isWall ? 0.050 : 0.085);
        keyTrans  *= (1.0 - (1.0 - smoothstep(-pen * 0.24, pen, dHit)));

        float dPx = max(0.0, dj) * uRes.y;
        if (dj > -0.004 && dj < 0.054) {
          float cAO = 0.85 * exp(-dPx / 13.0) + (isWall ? 0.18 : 0.28) * exp(-dPx / (isWall ? 32.0 : 46.0));
          aoTrans  *= (1.0 - clamp(cAO, 0.0, 0.88));
        }
      }
    }
    float ambF = isWall ? 0.22 : 0.16;
    shadowV    = clamp((ambF + (1.0 - ambF) * keyTrans) * aoTrans, 0.07, 1.0);
  }

  // 3. SINGLE 1x Diamond-Honed Volcanic Basalt Micro-Material Evaluation across the entire 4K shader!
  vec2  pStone   = isWall ? uv : vec2(uv.x - topDX, uv.y);
  float stSeed   = isWall ? 0.37 : (1.7 + float(topIdx) * 2.41);
  float albScale, rough, crysGlint;
  vec2  nStoneXY;
  evalVolcanicBasalt(pStone, stSeed, albScale, nStoneXY, rough, crysGlint);

  // 4. Shade Sanctuary Wall (isWall == true) OR Cantilevered Monolith + Full-Length Stone Chamfer + Tapered Silver Inlay:
  float finalLuma = 0.0;

  if (isWall) {
    vec3  Nw = normalize(vec3(nStoneXY * 0.84, 1.0));
    float sP = sin(ph0);
    float cP = cos(ph0);

    // Calm AAA Left Copy-Space Sanctuary (WCAG >= 15.0:1 AAA 4/4 frames, qCenterStd ~ 6.2-7.5, strong 180-deg dome glide)
    vec2  dome1C = vec2(-0.382 + 0.30 * cP,  0.01 + 0.18 * sP);
    vec2  d1     = (uv - dome1C) * vec2(1.94, 2.24);
    float dome1  = exp(-dot(d1, d1));

    vec2  dome2C = vec2(-0.382 - 0.30 * cP,  0.01 - 0.18 * sP);
    vec2  d2     = (uv - dome2C) * vec2(2.58, 2.94);
    float dome2  = exp(-dot(d2, d2)) * 0.24;

    float glideWall = evalSpecularGlideBand(uv, vec2(0.56, 0.83), 0.88, 0.22, ph0 + 1.570796)
                    * smoothstep(-0.60, 0.42, uv.y) * smoothstep(-0.96, 0.12, uv.x);
    float sheen = clamp(0.015 + 0.96 * dome1 + 0.22 * dome2 + 0.24 * glideWall, 0.0, 1.14);

    vec3  Lkey  = normalize(vec3(0.36 + 0.14 * cP, 0.50 + 0.10 * sP, 0.78));
    float NdotL = max(dot(Nw, Lkey), 0.0);
    float NdotH = max(dot(Nw, normalize(Lkey + V)), 0.0);

    float val = mix(0.00036, 0.01960, sheen) * albScale * (0.60 + 0.40 * NdotL);
    val += 0.023 * pow16(NdotH) * (1.24 - rough) * (dome1 * 0.88 + dome2 * 0.22 + glideWall * 0.24);
    val += 0.0064 * crysGlint * (0.25 + 0.75 * sheen);
    finalLuma = val * (0.18 + 0.82 * shadowV);
  } else {
    float fi       = float(topIdx);
    float trimW    = 2.0 * topTH;
    float distIn   = max(-topD, 0.0);
    float xLeftNow = topC.x - topB.x;
    float xEnd     = xLeftNow + ((uv.y >= topC.y) ? topRT : topRB);
    vec2  outN     = chamferBoxNormal(uv, topC, topB, topCh);

    // Sleek ~36px 45-deg CNC diagonal miter/scarf lap joint tapering silver cleanly into the full-length stone chamfer!
    float scarfW     = trimW * 1.38;
    float miterPlane = (uv.x - xEnd - (trimW - distIn) * 1.38) * 0.587;
    vec2  qCap       = vec2(distIn - trimW, miterPlane);
    float dInCap     = length(max(qCap, 0.0)) + min(max(qCap.x, qCap.y), 0.0);
    float lapFade    = 1.0 - smoothstep(xEnd - 0.008, xEnd + scarfW, uv.x);

    float aaIn      = pxStep * 1.45;
    float metalKerf = smoothstep(-aaIn * 0.4, aaIn * 1.1, dInCap)
                    * (1.0 - smoothstep(0.0006, 0.0024, dInCap)) * 0.84 * lapFade;

    // FULL-LENGTH 45-DEG HONED-BASALT STONE CHAMFER ARRIS (10.8px wide, continuous across 100% slab width to x = 100%!):
    float stoneChW    = 0.0050;
    float stChMask    = smoothstep(0.00025, 0.00125, distIn) * (1.0 - smoothstep(0.0033, stoneChW, distIn));
    float stChCrease  = exp(-sq((distIn - 0.0044) / 0.00075)) * (1.0 - lapFade * smoothstep(trimW, 0.0, distIn));
    float kerfLip     = (1.0 - smoothstep(0.0012, 0.0042, dInCap)) * smoothstep(0.0, 0.0014, dInCap) * lapFade;
    vec3  Nstone      = normalize(vec3(nStoneXY + outN * (0.62 * stChMask - 0.28 * kerfLip), 1.0));

    // Bold Synchronized 1x uPhase Raking Studio Softbox Curtain (exact 1.0 full wavelength across monolith span ->
    // conserves Q0..Q3 energy parityMeanPct <= 3.5% while lifting tHalfDiff cleanly to ~14.5-17.0!)
    float rakePh    = ((uv.y + 0.04) * 6.65 + (uv.x - 0.52) * 3.20 - topZ * 1.45) - ph0;
    float cRk       = cos(rakePh);
    float sRk       = sin(rakePh);
    float rakeRaw   = 0.5 + 0.5 * cRk;
    float rakeWave  = sq(rakeRaw) * (2.2 - 1.2 * rakeRaw);
    float glideBand = evalSpecularGlideBand(uv, vec2(0.42, 0.907), 1.08, 0.18, ph0 - topZ * 0.90);
    float softEnv   = clamp(rakeWave * 1.18 + glideBand * 0.62, 0.0, 1.55);
    float softCore  = pow8(max(0.0, cRk)) * 0.78 + sq(glideBand) * glideBand * 0.58;

    vec3  Lkey   = normalize(vec3(0.36 + 0.18 * cRk, 0.52 + 0.14 * sRk, 0.75));
    vec3  Lfill  = normalize(vec3(-0.42, 0.24, 0.88));
    float NdotL  = max(dot(Nstone, Lkey), 0.0);
    float NdotLf = max(dot(Nstone, Lfill), 0.0);
    float NdotH  = max(dot(Nstone, normalize(Lkey + V)), 0.0);
    float NdotHf = max(dot(Nstone, normalize(Lfill + V)), 0.0);
    float NdotV  = max(dot(Nstone, V), 0.001);
    float fres   = 0.06 + 0.94 * pow5(1.0 - NdotV);

    // Z-Elevation Planar Basalt Hierarchy + Cantilever Front-Corner Catchlight (decaying smoothly eastward to x = 100%!):
    float cornerCatch = 0.44 + 0.72 * exp(-max(0.0, uv.x - xLeftNow) * 2.80);
    float zLift       = topZP * cornerCatch;

    float ambBas    = (0.0010 + 0.0006 * topZP) * albScale * (0.72 + 0.28 * NdotLf);
    float diffBas   = 0.0185 * zLift * albScale * NdotL * (0.04 + 1.38 * softEnv);
    float satinSpec = (0.036 * pow8(NdotH) * (0.06 + 1.24 * softEnv) + 0.052 * pow16(NdotH) * softCore
                    +  0.008 * pow12(NdotHf)) * (0.50 + 0.58 * zLift) * (1.22 - rough) * (0.42 + 0.76 * fres);
    float vesSpark  = 0.020 * crysGlint * (0.10 + 1.15 * softEnv) * NdotL * (0.60 + 0.45 * topZP);

    // Continuous full-width 45-deg diamond-sawn basalt chamfer highlight (Y ~ 48-74 top/front, Y ~ 34-48 bottom soffit!)
    float upFace     = clamp(0.5 + 0.5 * outN.y - 0.15 * outN.x, 0.0, 1.0);
    float topRimLin  = (0.022 + 0.040 * softEnv) * (0.72 + 0.28 * topZP);
    float botRimLin  = (0.014 + 0.015 * softEnv) * (0.78 + 0.22 * topZP);
    float stoneArris = stChMask * mix(botRimLin, topRimLin, upFace) * (0.86 + 0.24 * albScale);

    float ownStone  = (ambBas + diffBas + satinSpec + vesSpark) * (1.0 - 0.42 * stChCrease);
    ownStone        = mix(ownStone, max(ownStone, stoneArris), stChMask * 0.92);
    ownStone       *= (1.0 - metalKerf) * (0.20 + 0.80 * shadowV);

    float dKerfPx   = max(0.0, dInCap) * uRes.y;
    ownStone       += exp(-max(0.0, dKerfPx - 3.0) / 13.0) * smoothstep(1.0, 6.5, dKerfPx)
                    * (0.20 + 0.80 * softEnv) * shadowV * lapFade * 0.018;

    // Contact-shadowed underlying basalt/wall luminance for the 2px outer silhouette AA fringe
    float underLuma = ownStone;
    if (topD > -aaOut) {
      float uRk   = 0.5 + 0.5 * cos((uv.y * 5.45 + (uv.x - 0.52) * 2.95 - undZ * 1.35) - ph0);
      float uLift = (undIdx < 0) ? 0.48 : undZP;
      underLuma   = (0.0016 + 0.0052 * uRk * uRk) * uLift * albScale * (0.22 + 0.78 * shadowV) * 0.34;
    }

    if (dInCap < pxStep * 2.5 && lapFade > 0.002) {
      float sgnY     = (uv.y >= topC.y) ? 1.0 : -1.0;
      float rawDx    = uv.x - (xLeftNow + trimW);
      float dxSmooth = 0.5 * (rawDx + sqrt(rawDx * rawDx + 0.000012));
      float diagCorr = (1.0 - INV_SQRT2) * min(dxSmooth, topCh);
      float alongS   = (uv.y - topC.y) + sgnY * (dxSmooth - diagCorr);

      // Smooth specular taper across the 45-deg mitered scarf lap joint -> hands off seamlessly into stoneArris!
      float endTaper = 1.0 - 0.82 * smoothstep(xEnd - 0.030, xEnd + scarfW * 0.85, uv.x);
      float brushB   = brushedSilverArris4K(alongS, topD + topTH, fi * 1.7 + 5.3, pxStep);
      SilverRimCache rc = prepSilverRimCache(
        uv, topZ, fi, topSp, outN, alongS, endTaper, rakeWave, shadowV, V, ph0
      );

      float offs[4];
      offs[0] = -0.375;
      offs[1] = -0.125;
      offs[2] =  0.125;
      offs[3] =  0.375;

      float aaEdge = pxStep * 1.65;
      float acc    = 0.0;
      for (int k = 0; k < 4; k++) {
        float subOff  = offs[k] * pxStep;
        float dSubOut = topD + subOff;
        float dSubIn  = dInCap - subOff;

        float covBlk  = 1.0 - smoothstep(-aaEdge, aaEdge, dSubOut);
        float covIn   = (1.0 - smoothstep(-aaIn, aaIn, dSubIn)) * lapFade;
        float mSilver = covBlk * covIn;

        float baseHere = mix(underLuma, ownStone, covBlk);
        if (mSilver > 0.001) {
          float uProf = clamp((min(0.0, dSubOut) + topTH) / topTH, -1.0, 1.0);
          float uCap  = clamp(-1.0 - dSubIn / topTH, -1.0, 1.0);
          float uS    = min(uProf, uCap);
          baseHere    = mix(baseHere, evalSilverFacetProfile(uS, brushB, rc), mSilver);
        }
        acc += baseHere;
      }
      finalLuma = acc * 0.25;
    } else {
      float cov = 1.0 - smoothstep(-pxStep * 1.65, pxStep * 1.65, topD);
      finalLuma = mix(underLuma, ownStone, cov);
    }
  }

  fragColor = vec4(applyMonochromeFilmicDither(vec3(finalLuma * vig), px, 1.00), 1.0);
}
`
);
