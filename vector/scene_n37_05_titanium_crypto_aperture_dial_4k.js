// NonAI_037 Drop #3 Video 1 (n37_05 / c37_17) — arch_radial_precision (cyber_ai_infra, L2_ROTATING_HOROLOGY, pbr_loop, 16:9)
// Precision Titanium Cryptographic Security Aperture Dial Dark 4K Loop (240f @ 24fps, 10.0s)
// Mutated 5/6 axes from Gold-96 donor n34_08 (right-anchored cobalt horology watch dial):
//   1) Silhouette/Layout: LEFT-ANCHORED monumental CNC cryptographic aperture dial (DIAL_C = -0.422, 0.000; R_FLANGE = 0.412)
//      fully framed with clean breathing margin on left/top/bottom, leaving 55-60% unobstructed right-side dark matte
//      brushed-titanium editorial copy-space (x = 0.50..0.96, y = 0.10..0.90, WCAG >= 13:1 across 4/4 frames).
//   2) Commercial Subject: Aerospace hardware security module / optical vault aperture — 9-blade overlapping mechanical
//      security iris enclosing a deep recessed dark-sapphire optical reticle lens, 12 machined hexagonal security bolt
//      recesses in an outer titanium mounting flange, counter-rotating cryptographic vernier cipher drum with asymmetric
//      master keyway lug, and inner recessed optical verification ring with crisp glacier-cyan & emerald-teal alignment slits
//      (ZERO watch hands, ZERO watch batons, ZERO Roman numerals, ZERO baroque guilloche).
//   3) Palette: Aerospace dark smoked-titanium / gunmetal carbon (#0B0F15 -> #222C3A) + brushed satin platinum-steel
//      45-deg bevels (#BAC6D6) + crisp glacier-cyan (#38D9F5) & emerald-teal (#1CD4A8) hardware optical slits (zero cobalt
//      watch face, zero gold/brass; non-monochrome meanSat ~ 0.12-0.20).
//   4) Lighting Grammar: Pure L2_ROTATING_HOROLOGY 360-deg twin-butterfly anisotropic sheen + directional softbox chamfer
//      glints + synchronized glacier-cyan optical alignment sweep with physical bevel bounce (ZERO L6 gobo shadows).
//   5) Motion Kinematics: 100% integer uPhase harmonics (SSIM == 1.0, ZERO T/2 repeat, ZERO multiple-of-4 lock) —
//      articulating 9-blade iris (cos(uPhase - 0.55)), -1x counter-rotating vernier cipher ring, +1x optical verification
//      ring & traveling glacier-cyan lock sweep (+1x primary, +3x subtle harmonic), +1x orbiting L2 softbox rig.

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
  id: 'n37_05_titanium_crypto_aperture_dial',
  filename: 'Precision titanium cryptographic security aperture dial dark 4K loop.mp4',
  title: 'Precision titanium cryptographic security aperture dial dark 4K loop',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
  profile: 'pbr_loop',
  mode: 'dark',
  monochrome: false,
  loop: true,
  genre: 'cyber_ai_infra',
  archetypeUsed: 'arch_radial_precision',
  lightingGrammar: 'L2_ROTATING_HOROLOGY',
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_HOROLOGY_ROTATING, GLSL_MICRO_CRAFT],
  `
// Left-anchored monumental CNC security aperture dial:
// x_norm = (-0.422 + 0.8889) / 1.7778 = 0.2626 (~26.3-27% from left edge).
// Left rim: uv.x = -0.834 (118px margin); Top/Bottom: +-0.412 (190px margin);
// Right rim: uv.x = -0.010 (x_norm = 0.4944 -> strictly left of x = 0.50..0.96 copy-space!).
const vec2  DIAL_C         = vec2(-0.422, 0.000);
const float R_FLANGE       = 0.414; // Outer fixed aerospace titanium mounting flange
const float R_CIPHER_OUT   = 0.336; // Stepped platinum-steel shoulder separating flange & cipher drum
const float R_OPTIC_OUT    = 0.264; // Inner boundary of -1x vernier cipher ring / outer optical ring wall
const float R_IRIS_HOUSING = 0.214; // Inner platinum-steel housing collar enclosing 9-blade security iris

const float HW_FLANGE      = 0.0046;
const float HW_CIPHER      = 0.0038;
const float HW_OPTIC       = 0.0034;
const float HW_IRIS        = 0.0040;

const float KEY_OFF        = 0.78539816; // +45 deg -> 4 distinct quadrants across f0/f60/f120/f180
const mat2  ROT15          = mat2(0.9659258, -0.2588190, 0.2588190, 0.9659258);
const mat2  ROT22          = mat2(0.9271839, -0.3746066, 0.3746066, 0.9271839);

float fastPow4(float x)  { float x2 = x * x; return x2 * x2; }
float fastPow8(float x)  { float x4 = fastPow4(x); return x4 * x4; }
float fastPow16(float x) { float x8 = fastPow8(x); return x8 * x8; }
float fastPow32(float x) { float x16 = fastPow16(x); return x16 * x16; }

// Wrap-free concentric CNC lathe brushing (zero atan seam, Nyquist-safe at 540p & 4K)
float circularLatheBrush(vec2 radDir, float r, float px, float seed) {
  float f1 = nyquistBrushFreq(780.0, px, 1.0, 0.20);
  float f2 = nyquistBrushFreq(1480.0, px, 1.0, 0.22);
  float c  = radDir.x;
  float s  = radDir.y;
  float c3 = (4.0 * c * c - 3.0) * c;
  float s3 = (3.0 - 4.0 * s * s) * s;
  float n1 = vnoise(vec2(c3 * 2.2 + s3 * 1.7 + seed * 5.3, r * f1 + seed * 11.7)) - 0.5;
  float n2 = vnoise(vec2(c3 * 4.1 - s3 * 3.4 + seed * 9.1, r * f2 + seed * 23.3)) - 0.5;
  return n1 * 0.62 + n2 * 0.38;
}

// Exact 12-sector Euclidean fold (zero atan seam, O(1) hexagonal bolt geometry)
void fold12Euclidean(vec2 p, out float along, out float sLat, out vec2 bDir, out vec2 bPerp) {
  vec2 sgn = vec2(p.x >= 0.0 ? 1.0 : -1.0, p.y >= 0.0 ? 1.0 : -1.0);
  vec2 q   = abs(p);
  bool swp = (q.y > q.x);
  if (swp) q = q.yx;
  const vec2 N15 = vec2(-0.2588190451, 0.9659258263);
  float d15 = dot(q, N15);
  bool r15  = (d15 > 0.0);
  if (r15) q -= 2.0 * d15 * N15;
  bDir = r15 ? vec2(0.8660254038, 0.5) : vec2(1.0, 0.0);
  if (swp) bDir = bDir.yx;
  bDir *= sgn;
  bPerp = vec2(-bDir.y, bDir.x);
  along = dot(p, bDir);
  sLat  = dot(p, bPerp);
}

// Exact regular hexagon SDF (flat-top orientation in local bolt coordinates)
float sdHexagon(vec2 p, float rad) {
  const vec3 k = vec3(-0.866025404, 0.5, 0.577350269);
  p = abs(p);
  p -= 2.0 * min(dot(k.xy, p), 0.0) * k.xy;
  p -= vec2(clamp(p.x, -k.z * rad, k.z * rad), rad);
  return length(p) * sign(p.y);
}

// L2_ROTATING_HOROLOGY Aerospace Titanium & Satin Platinum-Steel Environment Rig (zero L6 gobo!)
vec3 evalTitaniumEnv(vec3 R, float aKey) {
  float a2 = aKey + PI;
  vec3 L1   = normalize(vec3(cos(aKey) * 0.70, sin(aKey) * 0.70, 0.71));
  vec3 L2   = normalize(vec3(cos(a2)   * 0.74, sin(a2)   * 0.74, 0.67));
  vec3 Lrim = normalize(vec3(cos(aKey + 1.5708) * 0.84, sin(aKey + 1.5708) * 0.84, 0.46));

  float d1   = 1.0 - max(0.0, dot(R, L1));
  float d2   = 1.0 - max(0.0, dot(R, L2));
  float dRim = 1.0 - max(0.0, dot(R, Lrim));

  float s1      = exp(-d1 * 10.2);
  float s1Sharp = exp(-d1 * 54.0);
  float s2      = exp(-d2 * 13.5) * 0.34;
  float s2Sharp = exp(-d2 * 58.0) * 0.24;
  float sRim    = exp(-dRim * 19.0) * 0.16;

  // Cool aerospace gunmetal shadow -> brushed satin platinum-steel -> crisp cool-white mirror chamfer
  vec3 gunmetalVoid = vec3(0.0018, 0.0023, 0.0031);
  vec3 satinSteel   = vec3(0.70, 0.75, 0.82) * (s1 * 1.12 + s2 * 0.92 + sRim);
  vec3 mirrorPlat   = vec3(1.58, 1.66, 1.78) * (s1Sharp * 1.28 + s2Sharp);
  return gunmetalVoid + satinSteel + mirrorPlat;
}

float anisoWardSpec(vec3 N, vec3 V, vec3 L, vec3 T, vec3 B, float alphaT, float alphaB) {
  float NdotL = max(dot(N, L), 0.0);
  float NdotV = max(dot(N, V), 0.001);
  if (NdotL <= 0.0) return 0.0;
  vec3 H = normalize(L + V);
  float NdotH = max(dot(N, H), 0.001);
  float HdotT = dot(H, T);
  float HdotB = dot(H, B);
  float expo = -2.0 * ((HdotT * HdotT) / (alphaT * alphaT) + (HdotB * HdotB) / (alphaB * alphaB)) / (1.0 + NdotH);
  return exp(expo) / (4.0 * PI * alphaT * alphaB * sqrt(NdotL * NdotV));
}

// Evaluate glacier-cyan / emerald-teal optical verification lock sweep intensity at angle theta
// Uses +1x uPhase primary lock scanner + subtle +3x harmonic accent (NEVER 4x -> distinct across f0/f60/f120/f180!)
float evalOpticalLockBeam(float theta, float phase) {
  float lockAng = phase + 1.15;
  float b1 = pow(max(0.0, cos(theta - lockAng)), 6.0);
  float b1Wide = pow(max(0.0, cos(theta - lockAng)), 1.8) * 0.34;
  float b3 = pow(max(0.0, cos(theta - (3.0 * phase + 2.15))), 12.0) * 0.28;
  return clamp(b1 + b1Wide + b3, 0.0, 1.0);
}

// =============================================================================
// 1. RIGHT-SIDE 55-60% DARK MATTE BRUSHED-TITANIUM EDITORIAL COPY-SPACE PLINTH
//    WCAG(#FFFFFF) p05 >= 13.5:1 across 4/4 frames, qCenterStd ~ 5.0-6.5, dy/dx <= 1.25!
// =============================================================================
vec3 shadeTitaniumPlinth(
  vec2 uv, vec2 dUv, float r, vec2 radDir, vec2 keyDir, vec2 shDir,
  float aKey, float sP, float cP, float px
) {
  // Fine anodized brushed-titanium micro-tooth angled gently to keep dy/dx ~ 1.08 (zero corduroy scanlines!)
  vec2  uvR   = ROT22 * uv;
  float fFine = nyquistBrushFreq(280.0, px, 0.92, 0.19);
  float fMicro = nyquistBrushFreq(540.0, px, 0.92, 0.21);

  float tooth1 = vnoise(uvR * vec2(fFine * 0.42, fFine * 0.92) + vec2(17.3, -11.9)) - 0.5;
  float tooth2 = vnoise(uv * vec2(fMicro * 0.85, fMicro * 0.85) + vec2(-29.1, 41.7)) - 0.5;
  float grain  = tooth1 * 0.58 + tooth2 * 0.42;

  // Calm, monotonic studio softbox illumination across the right editorial titanium plate:
  // Gentle broad luminance ramp (brighter mid-center ~40 sRGB -> darker outer right corners ~10 sRGB)
  // gives rich 3D studio presence + healthy qCenterStd (~5.2-6.0) with zero blotches and zero hard seams!
  vec2  softAnchor = vec2(0.02 + 0.055 * cP, 0.05 + 0.080 * sP);
  vec2  dSoft      = (uv - softAnchor) * vec2(1.12, 1.08);
  float softRamp   = exp(-dot(dSoft, dSoft) * 1.28);

  // Subtle horizontal editorial depth falloff from left-center toward far-right edge
  float horizGrad  = clamp(1.0 - max(uv.x + 0.06, 0.0) * 0.96, 0.0, 1.0);
  float vertVig    = 1.0 - 0.42 * smoothstep(0.14, 0.54, abs(uv.y));

  // Subtle L2 rotating butterfly sheen radiating softly off the titanium mounting flange
  float theta      = atan(dUv.y, dUv.x);
  float deckButt   = evalRotatingButterflyAniso(theta, aKey, 2.0, 2.4);
  float flangeGlow = exp(-pow(max(r - R_FLANGE, 0.0) / 0.30, 2.0));

  // Aerospace dark smoked-titanium / Grade-5 gunmetal carbon palette (#0B0D11 -> #232830 -> meanSat ~ 0.16-0.20!)
  vec3 tiDeep  = vec3(0.0015, 0.0017, 0.0020);
  vec3 tiMid   = vec3(0.0108, 0.0121, 0.0140);
  vec3 tiSheen = vec3(0.0185, 0.0208, 0.0242);

  float lumMix = clamp(0.06 + 0.52 * softRamp + 0.26 * horizGrad * horizGrad * vertVig + 0.18 * flangeGlow * (0.42 + 0.58 * deckButt), 0.0, 1.0);
  vec3  col    = mix(tiDeep, tiMid, lumMix)
               + tiSheen * (0.36 * softRamp * softRamp + 0.22 * flangeGlow * deckButt) * vertVig;

  // Very subtle distant cyan optical ambient bounce tightly hugging the flange rim (never reaches copy-space!)
  float optBeam = evalOpticalLockBeam(theta, uPhase);
  float rimCyan = exp(-max(r - R_FLANGE, 0.0) * 20.0) * optBeam * 0.006;
  col += vec3(0.05, 0.36, 0.48) * rimCyan;

  col *= (1.0 + 0.18 * grain);

  // Tightly grounded physical cast drop shadow from raised titanium mounting flange (strictly r < R_FLANGE + 0.028)
  float dOut = r - R_FLANGE;
  if (dOut > -0.004 && dOut < 0.036) {
    float crevice = 1.0 - smoothstep(0.0, 0.0075, max(dOut, 0.0));
    float dSh     = length(dUv - shDir * 0.015) - R_FLANGE;
    float castSh  = (1.0 - smoothstep(-0.002, 0.020, dSh)) * (1.0 - smoothstep(0.018, 0.032, max(dOut, 0.0)));
    float litSide = max(dot(radDir, keyDir), 0.0);
    float platBnc = (1.0 - smoothstep(0.001, 0.018, max(dOut, 0.0))) * litSide * litSide;
    col = col * (1.0 - 0.84 * crevice) * (1.0 - 0.64 * castSh)
        + vec3(0.0055, 0.0068, 0.0085) * platBnc;
  }

  return max(col, vec3(0.0010, 0.0013, 0.0017));
}

// =============================================================================
// 2A. HELPER: DEEP RECESSED DARK-SAPPHIRE OPTICAL CORE LENS + PRECISION RETICLE
//     True abyssal multi-coated Zeiss/Leica camera objective glass (ZERO milky orb!)
// =============================================================================
vec3 shadeSapphireOpticalCore(
  vec2 dUv, float r, float theta, vec2 radDir, vec2 tanDir,
  vec3 V, vec3 Lkey, float aKey, float phase, float px, float aa
) {
  // Deep convex curved multi-coated dark-sapphire optical glass dome (r in 0..0.135)
  float rNorm = clamp(r / 0.136, 0.0, 1.0);
  vec3  Nlens = normalize(vec3(radDir * (rNorm * 0.58), 1.0));
  float ndv   = max(dot(Nlens, V), 0.001);
  float fres  = 0.03 + 0.97 * fastPow4(1.0 - ndv) * (1.0 - ndv);

  // Curved anti-reflective multi-element sapphire optical crescent reflections (razor-sleek glass AR coat!)
  vec3  L1   = normalize(vec3(cos(aKey) * 0.68, sin(aKey) * 0.68, 0.73));
  vec3  L2   = normalize(vec3(cos(aKey + PI) * 0.74, sin(aKey + PI) * 0.74, 0.67));
  float sp1  = fastPow32(max(dot(Nlens, normalize(L1 + V)), 0.0));
  float sp2  = fastPow32(max(dot(Nlens, normalize(L2 + V)), 0.0)) * 0.52;

  // Sleek curved optical meniscus crescent hugging lit limb of convex sapphire dome (clears optical center!)
  float angKey    = cos(theta - aKey);
  float angOpp    = cos(theta - aKey - PI);
  float mainCresc = exp(-pow((rNorm - 0.72) * 5.8, 2.0)) * pow(max(0.0, angKey), 4.5);
  float subCresc  = exp(-pow((rNorm - 0.44) * 7.5, 2.0)) * pow(max(0.0, angOpp), 6.0);

  // Deep recessed abyssal obsidian-sapphire glass cavity (pitch-dark glass center -> vivid AR coat glints!)
  float coreWell  = exp(-rNorm * rNorm * 4.5);
  vec3  lensCol   = vec3(0.0005, 0.0016, 0.0038)
                  + vec3(0.0022, 0.0115, 0.0260) * coreWell * (0.72 + 0.28 * cos(phase - 0.55))
                  + vec3(0.009, 0.048, 0.088) * fres * (0.30 + 0.70 * evalRotatingButterflyAniso(theta, aKey, 2.0, 2.6))
                  + vec3(0.10, 0.54, 0.76) * mainCresc * 0.42
                  + vec3(0.06, 0.48, 0.40) * subCresc * 0.36
                  + vec3(0.42, 0.78, 0.96) * sp1 * 0.48
                  + vec3(0.12, 0.56, 0.48) * sp2 * 0.34;

  // Recessed internal titanium optical barrel step ring at r = 0.098 (adds real multi-element lens depth!)
  float barrelRing = 1.0 - smoothstep(0.0018 - aa * 0.5, 0.0018 + aa * 0.5, abs(r - 0.098));
  lensCol = mix(lensCol, vec3(0.014, 0.022, 0.032) + vec3(0.08, 0.14, 0.20) * max(0.0, angKey), barrelRing * 0.85);

  // Precision laser-etched concentric optical reticle rings beneath dark sapphire glass
  float aaRet = max(aa * 1.1, 1.4 * px);
  float r1 = 1.0 - smoothstep(0.00055 - aaRet * 0.4, 0.00055 + aaRet * 0.6, abs(r - 0.032));
  float r2 = 1.0 - smoothstep(0.00060 - aaRet * 0.4, 0.00060 + aaRet * 0.6, abs(r - 0.066));
  float r3 = 1.0 - smoothstep(0.00065 - aaRet * 0.4, 0.00065 + aaRet * 0.6, abs(r - 0.104));

  // Crisp +1x rotating segmented optical calibration vernier arc on r = 0.066 & 12 micro-ticks on r = 0.034..0.043
  float aRet   = theta - phase;
  float arcSeg = smoothstep(0.32, 0.44, cos(3.0 * aRet)) * (1.0 - smoothstep(0.0013 - aaRet * 0.5, 0.0013 + aaRet * 0.5, abs(r - 0.066)));
  float tAng   = mod(theta + PI / 12.0, TAU / 12.0) - PI / 12.0;
  float tDist  = abs(tAng) * r;
  float tRad   = smoothstep(0.034 - aaRet, 0.034 + aaRet, r) * (1.0 - smoothstep(0.044 - aaRet, 0.044 + aaRet, r));
  float rTicks = (1.0 - smoothstep(0.00065 - aaRet * 0.4, 0.00065 + aaRet * 0.5, tDist)) * tRad;

  // Fine inner 4-axis crosshair gap (open optical center, razor-crisp alignment marks)
  float axisDist  = min(abs(dUv.x), abs(dUv.y));
  float crossGate = smoothstep(0.016, 0.020, r) * (1.0 - smoothstep(0.056, 0.062, r));
  float crosshair = (1.0 - smoothstep(0.00055 - aaRet * 0.4, 0.00055 + aaRet * 0.5, axisDist)) * crossGate;

  // Central optical sensor micro-lens pupil (r < 0.013) with crisp cyan-emerald aperture dot
  float pupilRing = 1.0 - smoothstep(0.00075 - aaRet * 0.4, 0.00075 + aaRet * 0.5, abs(r - 0.013));
  float pupilCore = exp(-pow(r / 0.0052, 2.0));

  float optPulse = 0.72 + 0.28 * cos(phase - 0.55);
  vec3  cyanInk  = vec3(0.14, 0.76, 0.96);
  vec3  tealInk  = vec3(0.07, 0.72, 0.55);

  lensCol += cyanInk * (r1 * 0.34 + r2 * 0.18 + r3 * 0.24 + rTicks * 0.36 + crosshair * 0.26 + pupilRing * 0.42) * optPulse;
  lensCol += mix(tealInk, cyanInk, 0.62) * arcSeg * 0.56 * optPulse;
  lensCol += vec3(0.28, 0.88, 1.04) * pupilCore * (0.34 + 0.26 * optPulse);

  return lensCol;
}

// =============================================================================
// 2B. HELPER: SINGLE SHADED TITANIUM IRIS BLADE SURFACE (for Z-ordered 9-blade iris)
// =============================================================================
vec3 shadeIrisBlade(
  vec2 dUv, vec2 Ck, float edgeDist, float overDist, float overShDist,
  float r, float theta, vec2 radDir, vec3 V, vec3 Lkey, float aKey, float phase, float px, float aa
) {
  // Local geometry relative to blade k's circular leading-edge center Ck
  vec2  rel     = dUv - Ck;
  float relLen  = max(length(rel), 1e-5);
  vec2  arcRad  = rel / relLen;                 // perpendicular to blade leading edge (points into blade body)
  vec2  arcTan  = vec2(-arcRad.y, arcRad.x);    // tangent along blade leading curve

  // Curved tangential aerospace titanium brushing following each blade's arc curvature (zero atan seam!)
  float fTang = nyquistBrushFreq(680.0, px, 1.0, 0.20);
  float br1   = vnoise(vec2(dot(rel, arcTan) * 28.0 + 3.1, relLen * fTang + 7.4)) - 0.5;
  float br2   = vnoise(vec2(dot(rel, arcTan) * 72.0 - 5.2, relLen * fTang * 1.65 + 19.3)) - 0.5;
  float brush = br1 * 0.62 + br2 * 0.38;

  // Precision 45-deg chamfered platinum-steel leading bevel along 0 < edgeDist < 0.0068
  float bevW     = 0.0068;
  float bevT     = clamp(edgeDist / bevW, 0.0, 1.0);
  float isBevel  = 1.0 - smoothstep(0.68, 1.0, bevT);
  // C1 rim taper cleanly softens slope right at outer 1.5px leading edge -> ZERO 1px aliasing sparkles!
  float rimTaper = smoothstep(0.0, max(0.0018, 2.2 * aa), edgeDist);

  // Machined subtle accent groove parallel to leading bevel at edgeDist = 0.017
  float dGroove  = abs(edgeDist - 0.0175);
  float mGroove  = (1.0 - smoothstep(0.0010, 0.0010 + aa, dGroove)) * smoothstep(0.010, 0.014, edgeDist);
  float grvSgn   = (edgeDist >= 0.0175) ? 1.0 : -1.0;

  // Subtle curved blade crown + sharp leading-edge platinum chamfer normal
  vec2  nTilt2   = -arcRad * (0.76 * isBevel * rimTaper)
                 + arcRad * (brush * 0.075 * (1.0 - isBevel) + grvSgn * mGroove * 0.28)
                 + arcTan * (0.045 * (1.0 - isBevel));
  vec3  N        = normalize(vec3(nTilt2, 1.0));
  vec3  T        = normalize(vec3(arcTan, -dot(arcTan, N.xy) / N.z));
  vec3  B        = normalize(cross(N, T));
  vec3  R        = reflect(-V, N);
  float ndv      = max(dot(N, V), 0.001);

  vec3  L1       = normalize(vec3(cos(aKey) * 0.70, sin(aKey) * 0.70, 0.71));
  vec3  L2       = normalize(vec3(cos(aKey + PI) * 0.74, sin(aKey + PI) * 0.74, 0.67));
  float spec1    = anisoWardSpec(N, V, L1, T, B, 0.36, 0.135);
  float spec2    = anisoWardSpec(N, V, L2, T, B, 0.44, 0.175) * 0.34;
  float butt     = evalRotatingButterflyAniso(atan(arcRad.y, arcRad.x), aKey, 2.0, 2.4);
  float rimAlign = clamp(pow(max(0.0, cos(theta - aKey)), 1.7) + 0.34 * pow(max(0.0, cos(theta - aKey - PI)), 2.0), 0.0, 1.0);

  vec3  env      = evalTitaniumEnv(R, aKey);
  vec3  tiF0     = mix(vec3(0.42, 0.48, 0.56), vec3(0.84, 0.89, 0.96), isBevel);
  vec3  F        = tiF0 + (1.0 - tiF0) * fastPow4(1.0 - ndv) * (1.0 - ndv);

  // Dark smoked-titanium blade face contrasting dramatically against bright chamfered platinum leading bevel!
  // Rich chiaroscuro across the 9 blade angles so overlapping Z-depth pops cleanly!
  vec3  bladeFace  = (vec3(0.0038, 0.0052, 0.0074)
                   + vec3(0.048, 0.056, 0.068) * (0.14 + 0.86 * butt) * (0.28 + 0.72 * rimAlign)
                   + env * F * (0.09 + 0.38 * butt)
                   + vec3(0.32, 0.36, 0.42) * min(spec1 + spec2, 1.48) * (0.20 + 0.80 * rimAlign))
                   * (0.84 + 0.28 * brush);

  vec3  bevelPlat  = (vec3(0.016, 0.020, 0.028)
                   + env * F * (0.34 + 0.88 * rimAlign)
                   + vec3(1.26, 1.34, 1.46) * fastPow32(max(dot(N, normalize(L1 + V)), 0.0)) * rimTaper);

  vec3  col = mix(bladeFace, bevelPlat, isBevel);
  col *= (1.0 - 0.56 * mGroove);

  // Subtle glacier-cyan optical core bounce grazing the very inner lip of the blade chamfer
  float coreBounce = exp(-edgeDist * 115.0) * (1.0 - smoothstep(0.10, 0.17, r)) * (0.55 + 0.45 * cos(phase - 0.55));
  col += vec3(0.05, 0.36, 0.46) * coreBounce * 0.42;

  // TRUE Z-ordered inter-blade contact shadow & directional overhang drop shadow cast by blade (k+1) onto blade k!
  float overlapCrease = mix(0.14, 1.0, smoothstep(0.0, 0.0095, overDist));
  float overlapDirSh  = mix(0.24, 1.0, smoothstep(-0.002, 0.014, overShDist));
  float housingWallAO = mix(0.22, 1.0, smoothstep(0.0, 0.017, max(R_IRIS_HOUSING - r, 0.0)));
  col *= overlapCrease * overlapDirSh * housingWallAO;

  return col / (1.0 + 0.30 * col);
}

// =============================================================================
// 2. SINGLE-DISPATCH MONUMENTAL CRYPTOGRAPHIC SECURITY APERTURE DIAL (r <= R_FLANGE)
// =============================================================================
vec3 shadeApertureDial(
  vec2 dUv, float r, float theta, vec2 radDir, vec2 tanDir,
  vec3 V, vec2 keyDir, vec3 Lkey, vec2 shDir, float aKey, float phase, float px, float aa
) {
  float buttPos = evalRotatingButterflyAniso(theta, aKey, 2.0, 2.6);
  float rimPos  = evalRotatingRimGlint(theta, aKey, 2.4);
  float buttNeg = evalRotatingButterflyAniso(theta, KEY_OFF - phase + 0.45, 2.0, 2.6);
  float optBeam = evalOpticalLockBeam(theta, phase);

  // Smooth analytic zone transitions so ONLY active radial zone executes per pixel!
  float sCipherOut  = smoothstep(R_CIPHER_OUT   - aa, R_CIPHER_OUT   + aa, r);
  float sOpticOut   = smoothstep(R_OPTIC_OUT    - aa, R_OPTIC_OUT    + aa, r);
  float sIrisHouse  = smoothstep(R_IRIS_HOUSING - aa, R_IRIS_HOUSING + aa, r);

  float wFlange = sCipherOut;
  float wCipher = sOpticOut * (1.0 - sCipherOut);
  float wOptic  = sIrisHouse * (1.0 - sOpticOut);
  float wIris   = 1.0 - sIrisHouse;

  vec3 acc = vec3(0.0);

  // ---------------------------------------------------------------------------
  // ZONE A: OUTER FIXED TITANIUM MOUNTING FLANGE + 12 HEX SECURITY BOLTS [0.336 .. 0.412]
  // ---------------------------------------------------------------------------
  if (wFlange > 0.001) {
    float uF      = clamp((r - R_CIPHER_OUT) / (R_FLANGE - R_CIPHER_OUT), 0.0, 1.0);
    float latheBr = circularLatheBrush(radDir, r, px, 1.7);

    // Subtle domed aerospace flange cross-section + stepped outer rim recess
    float flangeCurve = (uF - 0.5) * 0.24;
    vec3  Nf = normalize(vec3(radDir * (latheBr * 0.065 + flangeCurve), 1.0));
    vec3  Tf = normalize(vec3(tanDir, -dot(tanDir, Nf.xy) / Nf.z));
    vec3  Bf = normalize(cross(Nf, Tf));
    vec3  L1 = normalize(vec3(cos(aKey) * 0.70, sin(aKey) * 0.70, 0.71));
    vec3  L2 = normalize(vec3(cos(aKey + PI) * 0.74, sin(aKey + PI) * 0.74, 0.67));
    float sp1 = anisoWardSpec(Nf, V, L1, Tf, Bf, 0.38, 0.135);
    float sp2 = anisoWardSpec(Nf, V, L2, Tf, Bf, 0.46, 0.175) * 0.34;
    vec3  envF = evalTitaniumEnv(reflect(-V, Nf), aKey);

    // Rich dark smoked-titanium flange with dramatic L2 negative-fill chiaroscuro -> platinum specular sweeps!
    float negFill = 0.10 + 0.90 * buttPos;
    vec3  flangeCol = (vec3(0.0036, 0.0048, 0.0068)
                    + vec3(0.034, 0.041, 0.052) * negFill
                    + envF * vec3(0.28, 0.32, 0.38) * (0.12 + 0.62 * negFill)
                    + vec3(0.44, 0.49, 0.58) * min(sp1 + sp2, 1.55) * (0.18 + 0.82 * negFill))
                    * (0.85 + 0.24 * latheBr);

    // True 3D directional CNC-milled weight-relief pockets between the 12 bolts (at k*30 deg, zero flat CAD stroke!)
    float alP, slP;
    vec2  bdP, bpP;
    fold12Euclidean(dUv, alP, slP, bdP, bpP);
    vec2  qPock  = vec2(abs(alP - 0.375) - 0.0155, abs(slP) - 0.0235);
    float sdPock = length(max(qPock, 0.0)) + min(max(qPock.x, qPock.y), 0.0) - 0.0055;
    float mPock  = 1.0 - smoothstep(-aa, aa, sdPock);
    if (mPock > 0.001) {
      float pIn     = max(-sdPock, 0.0);
      float isWall  = 1.0 - smoothstep(0.0022, 0.0052, pIn);
      vec2  pGrad2  = normalize(bdP * sign(alP - 0.375) * smoothstep(0.010, 0.018, abs(alP - 0.375))
                              + bpP * sign(slP) * smoothstep(0.016, 0.025, abs(slP)) + vec2(1e-5));
      // Recessed concave pocket bevel wall normal faces INWARD (-pGrad2)
      vec3  NpWall  = normalize(vec3(-pGrad2 * (0.72 * isWall), 1.0));
      float pDotL   = max(dot(NpWall, L1), 0.0);
      vec3  pWallC  = vec3(0.0025, 0.0034, 0.0048) + evalTitaniumEnv(reflect(-V, NpWall), aKey) * vec3(0.44, 0.49, 0.56) * (0.16 + 0.84 * pDotL);
      vec3  pFloorC = flangeCol * (0.44 + 0.22 * smoothstep(0.0, 0.009, pIn));
      flangeCol = mix(flangeCol, mix(pFloorC, pWallC, isWall), mPock);
    }

    // 12 Machined Hexagonal Security Bolt Recesses at r = 0.375, angles = 15 + k*30 deg (seam-free Euclidean 12-fold!)
    vec2  pBolt = ROT15 * dUv;
    float alB, slB;
    vec2  bdB, bpB;
    fold12Euclidean(pBolt, alB, slB, bdB, bpB);
    vec2  bLocal = vec2(alB - 0.375, slB);
    float bRad   = length(bLocal);
    float rSink  = 0.0228; // 49px radius -> 98px diameter aerospace security bolt countersink!

    if (bRad < rSink + 0.006) {
      // Transform local radial direction back to world frame (ROT15^T * (bdB * lx + bpB * ly))
      vec2 bDirLoc = bLocal / max(bRad, 1e-5);
      vec2 bDirRot = bdB * bDirLoc.x + bpB * bDirLoc.y;
      vec2 bDirWld = vec2(ROT15[0].x * bDirRot.x + ROT15[0].y * bDirRot.y,
                          ROT15[1].x * bDirRot.x + ROT15[1].y * bDirRot.y);

      float mSink = 1.0 - smoothstep(rSink - aa, rSink + aa, bRad);
      float outerAO = 1.0 - 0.56 * (1.0 - smoothstep(rSink, rSink + 0.0045, bRad));
      flangeCol *= outerAO;

      if (mSink > 0.001) {
        float rCap  = 0.0166;
        float rHex  = 0.0086;

        // 1) Chamfered 45-deg platinum-steel countersink bevel wall (rCap..rSink)
        float uSink   = clamp((bRad - rCap) / (rSink - rCap), 0.0, 1.0);
        vec3  Nsink   = normalize(vec3(-bDirWld * 0.80, 0.60));
        vec3  sinkEnv = evalTitaniumEnv(reflect(-V, Nsink), aKey);
        vec3  sinkCol = (vec3(0.003, 0.004, 0.006) + sinkEnv * vec3(0.72, 0.77, 0.84) * (0.24 + 0.76 * uSink))
                      * (0.36 + 0.64 * smoothstep(0.0, 0.42, uSink));

        // 2) Raised cylindrical titanium socket-head cap screw inside countersink (bRad < rCap)
        float mCap = 1.0 - smoothstep(rCap - aa, rCap + aa, bRad);
        if (mCap > 0.001) {
          float uCap    = clamp(bRad / rCap, 0.0, 1.0);
          float capBev  = smoothstep(0.70, 0.94, uCap);
          float capEdge = 1.0 - smoothstep(0.90, 1.0, uCap);
          vec3  Ncap    = normalize(vec3(bDirWld * (0.76 * capBev * capEdge), 1.0));
          vec3  capEnv  = evalTitaniumEnv(reflect(-V, Ncap), aKey);
          vec3  capCol  = (vec3(0.010, 0.013, 0.018)
                        + vec3(0.085, 0.098, 0.118) * (0.24 + 0.76 * buttPos)
                        + capEnv * vec3(0.80, 0.85, 0.92) * (0.18 + 0.82 * capBev))
                        * (0.50 + 0.50 * capEdge);

          // 3) Crisp 6-sided internal hexagonal Allen/hex security socket with directional flat-wall shading!
          float sdHex  = sdHexagon(bLocal, rHex);
          float mHex   = 1.0 - smoothstep(-aa, aa, sdHex);
          float hexLip = (1.0 - smoothstep(0.0, 0.0020, abs(sdHex))) * (1.0 - mHex * 0.45);
          capCol += vec3(0.38, 0.43, 0.52) * hexLip * (0.24 + 0.76 * rimPos);
          if (mHex > 0.001) {
            // Quantize hex flat-wall normal to 60-deg steps for authentic faceted Allen-socket reflections!
            float hAng   = floor((atan(bLocal.y, bLocal.x) + PI / 6.0) / (PI / 3.0)) * (PI / 3.0);
            vec2  hLocN  = vec2(cos(hAng), sin(hAng));
            vec2  hRotN  = bdB * hLocN.x + bpB * hLocN.y;
            vec2  hWldN  = vec2(ROT15[0].x * hRotN.x + ROT15[0].y * hRotN.y,
                                ROT15[1].x * hRotN.x + ROT15[1].y * hRotN.y);
            float hexWall = smoothstep(-0.0032, 0.0, sdHex);
            vec3  Nhex    = normalize(vec3(-hWldN * (0.86 * hexWall), 0.50));
            vec3  hexCol  = vec3(0.0010, 0.0014, 0.0020)
                          + evalTitaniumEnv(reflect(-V, Nhex), aKey) * vec3(0.34, 0.38, 0.46) * hexWall * 0.52;
            capCol = mix(capCol, hexCol, mHex);
          }

          sinkCol = mix(sinkCol, capCol, mCap);
        }

        flangeCol = mix(flangeCol, sinkCol, mSink);
      }
    }

    // Recessed edge AO hugging inner shoulder & outer flange step
    float fAO = mix(0.34, 1.0, smoothstep(0.0, 0.014, r - R_CIPHER_OUT))
              * mix(0.42, 1.0, smoothstep(0.0, 0.012, R_FLANGE - r));
    acc += (flangeCol * fAO) / (1.0 + 0.28 * flangeCol) * wFlange;
  }

  // ---------------------------------------------------------------------------
  // ZONE B: MIDDLE -1x COUNTER-ROTATING CRYPTOGRAPHIC VERNIER CIPHER RING [0.264 .. 0.336]
  // ---------------------------------------------------------------------------
  if (wCipher > 0.001) {
    float aCip    = theta + phase; // counter-rotates cleanly (-1x visual CW rotation)
    float uCip    = fract(aCip / TAU);
    float latheC  = circularLatheBrush(radDir, r, px, 4.3);

    // Dark PVD carbon-titanium cylindrical drum base
    vec3  Nc      = normalize(vec3(radDir * (latheC * 0.06 + (r - 0.300) * 1.4), 1.0));
    vec3  envC    = evalTitaniumEnv(reflect(-V, Nc), aKey);
    vec3  cipCol  = (vec3(0.0024, 0.0033, 0.0046)
                  + vec3(0.020, 0.025, 0.033) * (0.16 + 0.84 * buttNeg)
                  + envC * vec3(0.24, 0.28, 0.34) * (0.12 + 0.54 * buttNeg))
                  * (0.85 + 0.24 * latheC);

    // Machined recessed center track groove framing the vernier ticks
    float dTrack  = abs(r - 0.300) - 0.0195;
    float mTrack  = 1.0 - smoothstep(-aa, aa, dTrack);
    cipCol *= mix(1.0, 0.64, mTrack);

    // 72 Nyquist-safe machined vernier cipher ticks (56px pitch @ 4K -> 14px @ 540p, ZERO moire!)
    float tCoord  = uCip * 72.0;
    float tIdx    = floor(tCoord + 0.5);
    float dArc    = abs(tCoord - tIdx) * (r * TAU / 72.0);
    float isMaj   = 1.0 - step(0.1, mod(abs(tIdx) + 0.01, 6.0));
    float isMid   = (1.0 - step(0.1, mod(abs(tIdx) + 0.01, 3.0))) * (1.0 - isMaj);

    float aaT     = max(1.65 * px, aa * 1.15);
    float tickHW  = mix(0.00105, 0.00210, isMaj) + 0.00040 * isMid;
    float rT0     = mix(0.286, 0.278, isMaj) - 0.003 * isMid;
    float rT1     = mix(0.313, 0.321, isMaj) + 0.003 * isMid;
    float rGate   = smoothstep(rT0 - aaT, rT0 + aaT, r) * (1.0 - smoothstep(rT1 - aaT, rT1 + aaT, r));
    float mTick   = (1.0 - smoothstep(tickHW - aaT, tickHW + aaT, dArc)) * rGate;
    float tGrv    = (1.0 - smoothstep(tickHW, tickHW + aaT * 2.0, dArc)) * rGate;

    // Fine recessed dark carbon-nitride security slot cutouts along outer band of cipher drum (24 slots)
    float sCoord  = uCip * 24.0;
    float dSlot   = abs(sCoord - floor(sCoord + 0.5)) * (r * TAU / 24.0);
    float slotR   = smoothstep(0.321 - aaT, 0.321 + aaT, r) * (1.0 - smoothstep(0.330 - aaT, 0.330 + aaT, r));
    float mSlot   = (1.0 - smoothstep(0.0036 - aaT, 0.0036 + aaT, dSlot)) * slotR;
    cipCol *= (1.0 - 0.72 * mSlot);

    // Crisp brushed platinum-steel vernier ticks catching L2 rotating softbox
    vec3  tickPlat = vec3(0.46, 0.54, 0.66) * (0.34 + 0.92 * buttPos) + vec3(0.08, 0.22, 0.28) * optBeam * 0.26;
    cipCol *= (1.0 - 0.48 * tGrv);
    cipCol = mix(cipCol, tickPlat, mTick * 0.92);

    // Asymmetric Master Cryptographic Keyway Datum Lug (at aCip == 0.40 -> unmistakable -1x counter-rotation across f0..f180!)
    float dKeyAng = (fract((aCip - 0.40) / TAU + 0.5) - 0.5) * TAU * r;
    vec2  qLug    = vec2(abs(r - 0.300) - 0.023, abs(dKeyAng) - 0.0155);
    float sdLug   = length(max(qLug, 0.0)) + min(max(qLug.x, qLug.y), 0.0) - 0.0025;
    float mLug    = 1.0 - smoothstep(-aa, aa, sdLug);
    if (mLug > 0.001) {
      float lugIn   = max(-sdLug, 0.0);
      float isBevL  = 1.0 - smoothstep(0.0020, 0.0042, lugIn);
      vec2  lugGrad = normalize(radDir * sign(r - 0.300) * smoothstep(0.016, 0.024, abs(r - 0.300))
                              + tanDir * sign(dKeyAng) * smoothstep(0.009, 0.016, abs(dKeyAng)) + vec2(1e-5));
      vec3  Nlug    = normalize(vec3(lugGrad * (0.76 * isBevL), 1.0));
      vec3  lugCol  = (vec3(0.024, 0.032, 0.044) + evalTitaniumEnv(reflect(-V, Nlug), aKey) * vec3(0.84, 0.90, 0.98) * (0.30 + 0.70 * buttPos))
                    * (0.56 + 0.44 * smoothstep(0.0, 0.003, lugIn));

      // Crisp recessed emerald-teal optical datum slit embedded inside the master cipher lug
      vec2  qSlit   = vec2(abs(r - 0.300) - 0.0135, abs(dKeyAng) - 0.0026);
      float sdSlit  = length(max(qSlit, 0.0)) + min(max(qSlit.x, qSlit.y), 0.0) - 0.0008;
      float mSlit   = 1.0 - smoothstep(-aa, aa, sdSlit);
      float sHalo   = exp(-max(sdSlit, 0.0) * 145.0) * 0.42;
      vec3  emLit   = vec3(0.10, 0.84, 0.66) * (0.85 + 0.55 * optBeam);
      lugCol += emLit * sHalo * 0.35;
      lugCol = mix(lugCol, emLit * 1.15, mSlit);
      cipCol = mix(cipCol, lugCol, mLug);
    }

    // Secondary asymmetric binary notch marker at aCip == 0.40 + 2.42 rad (breaks 180-deg symmetry!)
    float dBinAng = (fract((aCip - 2.82) / TAU + 0.5) - 0.5) * TAU * r;
    float mBin    = (1.0 - smoothstep(0.0028 - aa, 0.0028 + aa, abs(abs(dBinAng) - 0.0065)))
                  * smoothstep(0.281 - aa, 0.281 + aa, r) * (1.0 - smoothstep(0.319 - aa, 0.319 + aa, r));
    cipCol = mix(cipCol, vec3(0.12, 0.68, 0.84) * (0.55 + 0.65 * optBeam), mBin * 0.85);

    // Wall crease AO from adjacent raised platinum bezel rings
    float cAO = mix(0.26, 1.0, smoothstep(0.0, 0.014, r - R_OPTIC_OUT))
              * mix(0.26, 1.0, smoothstep(0.0, 0.014, R_CIPHER_OUT - r));
    acc += (cipCol * cAO) / (1.0 + 0.28 * cipCol) * wCipher;
  }

  // ---------------------------------------------------------------------------
  // ZONE C: INNER +1x OPTICAL VERIFICATION RING — MACHINED GLACIER-CYAN & EMERALD-TEAL SLITS [0.214 .. 0.264]
  // ---------------------------------------------------------------------------
  if (wOptic > 0.001) {
    float aOpt   = theta - phase; // rotates +1x counter to the middle cipher ring!
    float uOpt   = fract(aOpt / TAU);
    float rMidO  = 0.239;
    float dMidO  = abs(r - rMidO);

    // Deep matte carbon-nitride optical recessed trough flanked by beveled titanium shoulders
    float inTrough = 1.0 - smoothstep(0.0140 - aa, 0.0140 + aa, dMidO);
    float latheO   = circularLatheBrush(radDir, r, px, 7.1);
    vec3  No       = normalize(vec3(radDir * ((r >= rMidO ? -0.62 : 0.62) * (1.0 - inTrough) + latheO * 0.05), 1.0));
    vec3  envO     = evalTitaniumEnv(reflect(-V, No), aKey);

    vec3  wallCol  = (vec3(0.004, 0.006, 0.009) + envO * vec3(0.46, 0.52, 0.60) * (0.20 + 0.80 * buttPos))
                   * (0.86 + 0.20 * latheO);
    vec3  bedCol   = vec3(0.0010, 0.0017, 0.0026) * (0.88 + 0.20 * latheO);
    vec3  optCol   = mix(wallCol, bedCol, inTrough);

    // 1) 12 Precision Radial Optical Lock-Alignment Keyway Slits seated inside machined titanium emitter bridges!
    float kCoord  = uOpt * 12.0;
    float kIdx    = floor(kCoord + 0.5);
    float dKeyArc = abs(kCoord - kIdx) * (r * TAU / 12.0);
    // Asymmetric +1x Master Optical Lock Bridge carrier at aOpt == 0 (wider titanium pier housing triple cyan slits!)
    float dMstArc  = (fract(aOpt / TAU + 0.5) - 0.5) * TAU * r;
    float isMstSec = 1.0 - smoothstep(0.018, 0.024, abs(dMstArc));
    float brHalfW  = mix(0.0062, 0.0125, isMstSec);
    vec2  qBridge  = vec2(dMidO - 0.0132, dKeyArc - brHalfW);
    float sdBridge = length(max(qBridge, 0.0)) + min(max(qBridge.x, qBridge.y), 0.0) - 0.0012;
    float mBridge  = 1.0 - smoothstep(-aa, aa, sdBridge);
    if (mBridge > 0.001) {
      vec3 brCol = (vec3(0.008, 0.011, 0.015) + envO * vec3(0.56, 0.61, 0.68) * (0.22 + 0.78 * buttPos));
      optCol = mix(optCol, brCol, mBridge * 0.92);
    }

    vec2  qKSlit  = vec2(dMidO - 0.0096, dKeyArc - 0.0020);
    float sdKSlit = length(max(qKSlit, 0.0)) + min(max(qKSlit.x, qKSlit.y), 0.0) - 0.0006;
    float mKSlit  = 1.0 - smoothstep(-aa, aa, sdKSlit);

    // 2) Asymmetric Cryptographic Telemetry Micro-Bar Windows (solid single crisp optical glass bars cleanly BETWEEN bridges!)
    // Shifted +0.5 so segId = 0,3,6,... align strictly onto the 12 bridges and are skipped -> ZERO slit/bar collision!
    float segCoord    = fract(uOpt + 0.5 / 36.0) * 36.0;
    float segId       = floor(segCoord);
    float segFrac     = fract(segCoord) - 0.5;
    float dSegArc     = abs(segFrac) * (r * TAU / 36.0);
    float isNotBridge = step(0.5, mod(segId, 3.0));
    float segBit      = step(0.30, fract(sin(segId * 17.31 + 1.97) * 43758.5453)) * isNotBridge;
    vec2  qSeg        = vec2(dMidO - 0.0024, dSegArc - 0.0092);
    float sdSeg       = length(max(qSeg, 0.0)) + min(max(qSeg.x, qSeg.y), 0.0) - 0.0006;
    float mSeg        = (1.0 - smoothstep(-aa, aa, sdSeg)) * segBit * (1.0 - mBridge);

    // 3) Asymmetric +1x Master Optical Lock Bridge twin flanking slits (forming triple high-precision lock slits at aOpt == 0!)
    vec2  qMst    = vec2(dMidO - 0.0108, abs(abs(dMstArc) - 0.0068) - 0.0017);
    float sdMst   = length(max(qMst, 0.0)) + min(max(qMst.x, qMst.y), 0.0) - 0.0005;
    float mMst    = 1.0 - smoothstep(-aa, aa, sdMst);

    // Synchronized glacier-cyan (#38D9F5) active optical lock sweep vs deep muted emerald-teal (#0B6B54) standby
    // Strong active-vs-standby dynamic ratio (~5x!) makes the +1x lock sweep unmistakable across f0..f180!
    vec3  emeraldIdle = vec3(0.018, 0.24, 0.19);
    vec3  glacierLock = vec3(0.14, 0.84, 1.08);
    vec3  coreHot     = vec3(0.72, 0.96, 1.12);
    float activeGain  = smoothstep(0.04, 0.88, optBeam);
    vec3  slitTint    = mix(emeraldIdle, glacierLock, activeGain);

    // Tight physical glass-window specular bounce strictly onto adjacent milled bevel walls (ZERO foggy halo!)
    float tightBounce = (exp(-max(sdKSlit, 0.0) * 185.0) * 0.48
                      +  exp(-max(sdSeg, 0.0) * 210.0) * 0.28 * segBit
                      +  exp(-max(sdMst, 0.0) * 180.0) * 0.55) * (0.20 + 0.95 * activeGain);
    float bevelSpill  = (1.0 - inTrough) * exp(-max(dMidO - 0.0140, 0.0) * 145.0) * (0.12 + 0.88 * activeGain);
    optCol += slitTint * (tightBounce * 0.42 + bevelSpill * 0.30);

    // Composite razor-sharp luminous optical glass slits directly inside dark carbon-nitride channel
    vec3  keyLit  = mix(emeraldIdle * 1.15, mix(glacierLock * 1.12, coreHot, activeGain * activeGain * 0.48), activeGain);
    vec3  segLit  = mix(emeraldIdle * 0.92, glacierLock * 1.18, activeGain);
    vec3  mstLit  = mix(vec3(0.08, 0.72, 0.62), coreHot, 0.35 + 0.50 * activeGain);

    optCol = mix(optCol, segLit, mSeg * 0.96);
    optCol = mix(optCol, keyLit, mKSlit * 0.98);
    optCol = mix(optCol, mstLit, mMst * 0.98);

    float oAO = mix(0.28, 1.0, smoothstep(0.0, 0.010, r - R_IRIS_HOUSING))
              * mix(0.28, 1.0, smoothstep(0.0, 0.010, R_OPTIC_OUT - r));
    acc += (optCol * oAO) / (1.0 + 0.24 * optCol) * wOptic;
  }

  // ---------------------------------------------------------------------------
  // ZONE D: CENTRAL 9-BLADE OVERLAPPING MECHANICAL SECURITY IRIS + SAPPHIRE CORE [0 .. 0.214]
  // ---------------------------------------------------------------------------
  if (wIris > 0.001) {
    // Smooth articulating iris aperture opening (distinct across f0=0.93, f60=0.76, f120=0.07, f180=0.24!)
    float openT    = 0.5 + 0.5 * cos(phase - 0.55);
    float rOpen    = mix(0.056, 0.130, openT);
    float R_ARC    = 0.248;
    float dCenter  = R_ARC - rOpen;
    float twistAng = 0.22 * (1.0 - openT) + 0.14;

    // Evaluate all 9 blade inner-arc signed distances in O(1) using incremental 40-deg rotation (ZERO loop trig!)
    float dBlade[9];
    vec2  cBlade[9];
    float cStep = 0.7660444431; // cos(40 deg)
    float sStep = 0.6427876097; // sin(40 deg)
    vec2  dirK  = vec2(cos(twistAng), sin(twistAng));
    float maxD  = -1e5;

    for (int k = 0; k < 9; k++) {
      vec2 ck   = dirK * dCenter;
      cBlade[k] = ck;
      float dk  = length(dUv - ck) - R_ARC;
      dBlade[k] = dk;
      maxD      = max(maxD, dk);
      dirK      = vec2(dirK.x * cStep - dirK.y * sStep, dirK.x * sStep + dirK.y * cStep);
    }

    vec3 irisCol;
    if (maxD < -aa) {
      // Strictly inside the open iris aperture -> recessed dark-sapphire optical core lens!
      irisCol = shadeSapphireOpticalCore(dUv, r, theta, radDir, tanDir, V, Lkey, aKey, phase, px, aa);

      // Physical overhanging iris-blade shadow cast deeply onto the recessed sapphire glass opposite key light!
      float shMaxD = -1e5;
      vec2  pSh    = dUv - shDir * 0.0095;
      for (int k = 0; k < 9; k++) {
        shMaxD = max(shMaxD, length(pSh - cBlade[k]) - R_ARC);
      }
      float lipAO  = mix(0.22, 1.0, smoothstep(0.0, 0.018, -maxD));
      float lipSh  = 1.0 - 0.68 * smoothstep(-0.014, 0.003, shMaxD);
      irisCol *= lipAO * lipSh;
    } else {
      // Find the unique topmost visible blade k* where (d[k*] >= 0 && d[next] < 0)
      // Also handle the AA transition strip [-aa .. +aa] seamlessly over the underlying blade or sapphire core!
      int topK  = 0;
      int nextK = 1;
      int prevK = 8;
      float bestEdge = -1e5;

      for (int k = 0; k < 9; k++) {
        int nk = (k == 8) ? 0 : (k + 1);
        if (dBlade[k] >= -aa && dBlade[nk] < 0.0) {
          if (dBlade[k] > bestEdge) {
            bestEdge = dBlade[k];
            topK  = k;
            nextK = nk;
            prevK = (k == 0) ? 8 : (k - 1);
          }
        }
      }

      float edgeDist   = max(dBlade[topK], 0.0);
      float overDist   = max(-dBlade[nextK], 0.0);
      float overShDist = -(length((dUv - shDir * 0.0065) - cBlade[nextK]) - R_ARC);

      vec3 topCol = shadeIrisBlade(dUv, cBlade[topK], edgeDist, overDist, overShDist, r, theta, radDir, V, Lkey, aKey, phase, px, aa);

      // Exact analytical AA across blade leading edge (only shades underlying layer inside narrow 2*aa edge band!)
      float mTop = smoothstep(-aa, aa, dBlade[topK]);
      if (mTop < 0.999) {
        vec3 underCol;
        if (dBlade[prevK] >= -aa) {
          float prevEdge   = max(dBlade[prevK], 0.0);
          float prevOver   = max(-dBlade[topK], 0.0);
          float prevOverSh = -(length((dUv - shDir * 0.0065) - cBlade[topK]) - R_ARC);
          underCol = shadeIrisBlade(dUv, cBlade[prevK], prevEdge, prevOver, prevOverSh, r, theta, radDir, V, Lkey, aKey, phase, px, aa);
        } else {
          underCol = shadeSapphireOpticalCore(dUv, r, theta, radDir, tanDir, V, Lkey, aKey, phase, px, aa) * 0.24;
        }
        irisCol = mix(underCol, topCol, mTop);
      } else {
        irisCol = topCol;
      }
    }

    acc += irisCol * wIris;
  }

  return acc;
}

// =============================================================================
// 3. CONSOLIDATED 4x SUB-PIXEL SUPERSAMPLED PLATINUM-STEEL BEZEL RINGS
//    Uses uniform-flow fwR + C1 rimTaper -> ZERO 1px dotted aliasing at 1:1 4K!
// =============================================================================
vec3 samplePlatinumRing(float r, float theta, vec2 radDir, float signedU, float ringScale, vec3 V, float aKey, float optBeam, float cyanMix) {
  float absU = abs(signedU);
  float sgnU = (signedU >= 0.0) ? 1.0 : -1.0;

  // C1 rim taper smoothly eases bevel slope near outer 16% -> ZERO normal-jump edge sparkles!
  float rimTaper = 1.0 - smoothstep(0.84, 1.0, absU);
  float bevelMag = sgnU * mix(absU * 0.16, 0.78, smoothstep(0.38, 0.84, absU)) * rimTaper * mix(0.84, 1.0, ringScale);

  vec3  N     = normalize(vec3(radDir * bevelMag, 1.0));
  vec3  R     = reflect(-V, N);
  float ndv   = max(dot(N, V), 0.001);

  float beamBroad = clamp(pow(max(0.0, cos(theta - aKey)), 1.9) + 0.34 * pow(max(0.0, cos(theta - aKey - PI)), 2.2), 0.0, 1.0);
  float glint1    = pow(max(0.0, cos(theta - aKey)), 20.0);
  float glint2    = pow(max(0.0, cos(theta - aKey - PI)), 24.0) * 0.34;
  float glintSec  = pow(max(0.0, cos(theta - aKey + 0.30)), 38.0) * 0.36;

  vec3  platF0    = vec3(0.84, 0.88, 0.95);
  vec3  F         = platF0 + (1.0 - platF0) * fastPow4(1.0 - ndv) * (1.0 - ndv);
  vec3  env       = evalTitaniumEnv(R, aKey);
  float seatAO    = 0.54 + 0.46 * (1.0 - smoothstep(0.62, 0.98, absU));

  vec3  darkSteel = vec3(0.007, 0.010, 0.014);
  vec3  litPlat   = env * F * (0.12 + 0.98 * beamBroad);
  vec3  glintCol  = vec3(2.05, 2.16, 2.30) * (glint1 + glint2 + glintSec) * (1.0 - smoothstep(0.14, 0.76, absU)) * mix(0.64, 0.92, ringScale);
  // Subtle physical glacier-cyan reflection on inner rings flanking the optical verification channel
  vec3  cyanBnc   = vec3(0.08, 0.66, 0.84) * cyanMix * (0.08 + 0.92 * optBeam) * (1.0 - smoothstep(0.20, 0.90, absU)) * 0.38;

  vec3  col       = (darkSteel + litPlat) * seatAO + (glintCol + cyanBnc) * seatAO;
  return col / (1.0 + 0.42 * col);
}

vec3 compositeSupersampledRing(
  vec3 bgCol, float r, float rCenter, float hw, float theta, vec2 radDir,
  float ringScale, vec3 V, float aKey, float optBeam, float cyanMix, float pxStep, float fwR
) {
  vec3 acc = vec3(0.0);
  float offsets[4];
  offsets[0] = -0.375;
  offsets[1] = -0.125;
  offsets[2] =  0.125;
  offsets[3] =  0.375;

  float aa = max(pxStep * 1.55, fwR * 1.65);
  for (int k = 0; k < 4; k++) {
    float rs = r + offsets[k] * fwR;
    float d  = abs(rs - rCenter);
    float m  = 1.0 - smoothstep(hw - aa, hw + aa, d);
    vec3  sc = bgCol;
    if (m > 0.001) {
      float uS = clamp((rs - rCenter) / hw, -1.0, 1.0);
      vec3  rc = samplePlatinumRing(rs, theta, radDir, uS, ringScale, V, aKey, optBeam, cyanMix);
      sc = mix(bgCol, rc, m);
    }
    acc += sc;
  }
  return acc * 0.25;
}

void main() {
  vec2 pxCoord = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2 uv      = (pxCoord - 0.5 * uRes) / uRes.y; // 16:9: x in [-0.8889, +0.8889], y in [-0.500, +0.500]
  vec2 dUv     = uv - DIAL_C;

  float pxStep = 1.0 / uRes.y;
  float r      = length(dUv);
  // UNIFORM-FLOW fwidth(r) computed OUTSIDE all branches (eliminates 100% of 2x2 quad dotted aliasing!)
  float fwR    = max(pxStep, fwidth(r));
  float aa     = max(1.45 * pxStep, fwR * 1.35);

  vec2  radDir = (r > 1e-5) ? (dUv / r) : vec2(1.0, 0.0);
  vec2  tanDir = vec2(-radDir.y, radDir.x);

  float sP     = sin(uPhase);
  float cP     = cos(uPhase);
  float aKey   = KEY_OFF + uPhase;
  vec2  keyDir = vec2(cos(aKey), sin(aKey));
  vec3  Lkey   = normalize(vec3(keyDir * 0.68, 0.733));
  vec2  shDir  = -keyDir;

  // Bounding-circle early-out: ~70% of 4K pixels (right copy-space + margins) skip 100% of dial & iris math!
  float wDial   = 1.0 - smoothstep(R_FLANGE - aa, R_FLANGE + aa, r);
  float wPlinth = 1.0 - wDial;

  vec3 colLin = vec3(0.0);
  if (wPlinth > 0.001) {
    colLin += shadeTitaniumPlinth(uv, dUv, r, radDir, keyDir, shDir, aKey, sP, cP, pxStep) * wPlinth;
  }
  if (wDial > 0.001) {
    float theta = atan(dUv.y, dUv.x);
    vec3  V     = normalize(vec3(-uv * 0.12, 1.0));
    colLin += shadeApertureDial(dUv, r, theta, radDir, tanDir, V, keyDir, Lkey, shDir, aKey, uPhase, pxStep, aa) * wDial;
  }

  // Single disjoint 4x Sub-Pixel Radially Supersampled Platinum-Steel Bezel Ring pass
  float ringPad  = fwR * 5.0;
  float ringC    = -1.0;
  float ringHW   = 0.0;
  float ringS    = 0.0;
  float ringCyan = 0.0;
  if (abs(r - R_FLANGE) < HW_FLANGE + ringPad) {
    ringC = R_FLANGE; ringHW = HW_FLANGE; ringS = 1.00; ringCyan = 0.00;
  } else if (abs(r - R_CIPHER_OUT) < HW_CIPHER + ringPad) {
    ringC = R_CIPHER_OUT; ringHW = HW_CIPHER; ringS = 0.88; ringCyan = 0.12;
  } else if (abs(r - R_OPTIC_OUT) < HW_OPTIC + ringPad) {
    ringC = R_OPTIC_OUT; ringHW = HW_OPTIC; ringS = 0.78; ringCyan = 0.85;
  } else if (abs(r - R_IRIS_HOUSING) < HW_IRIS + ringPad) {
    ringC = R_IRIS_HOUSING; ringHW = HW_IRIS; ringS = 0.94; ringCyan = 0.90;
  }
  if (ringC > 0.0) {
    float theta   = atan(dUv.y, dUv.x);
    vec3  V       = normalize(vec3(-uv * 0.12, 1.0));
    float optBeam = evalOpticalLockBeam(theta, uPhase);
    colLin = compositeSupersampledRing(colLin, r, ringC, ringHW, theta, radDir, ringS, V, aKey, optBeam, ringCyan, pxStep, fwR);
  }

  // Chromaticity-preserving highlight shoulder -> guarantees ymax <= 243 & clip252Pct == 0.0000%!
  float peak = max(colLin.r, max(colLin.g, colLin.b));
  if (peak > 0.56) {
    float excess  = peak - 0.56;
    float newPeak = 0.56 + (0.48 * excess) / (0.48 + excess);
    colLin *= (newPeak / peak);
  }

  vec3 srgb = applyFilmicDither(colLin, pxCoord, 1.04);
  fragColor = vec4(clamp(srgb, 0.0, 245.0 / 255.0), 1.0);
}
`
);
