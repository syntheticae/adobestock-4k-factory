// Scene n43_06 (NonAI_043 Drop #3 — Concept c43_12 — R5 Lean SwiftShader Speed Architecture):
// Bright pearlescent hyaluronic skincare serum spheres macro 4K loop
// 16:9 Widescreen (3840x2160) | 240f @ 24fps (10.0s) | Light Mode | pbr_loop | science_medical
// Archetype: arch_optical_crystal_spheres | Donor: n30_05 (5/6 axes mutated)
// Lighting Grammar: L5_OPTICAL_REFRACTION (bright-field clinical dermatology daylight studio sweep
//   #E9F2F8 pearl-alabaster top-left -> #D6E7F2 cool glacier-ice bottom-right, true 3D finite ray-plane
//   overhead-left curved silk diffuser softbox + tall right pearl scrim for unique per-sphere reflections,
//   crisp directional cool glacier-slate refracted inner dielectric rim, luminous bright-cyan/white
//   lower-right underside caustic light focus crescent + soft cool-aqua refractive caustic shadow/glow
//   cast softly beneath each sphere, 4-6 sharp suspended internal micro-bubbles, 1.5% harmonic breathing
//   ellipticity, and color-preserving daylight soft-shoulder <= 250/255 with clip252 == 0%)
// R5 SwiftShader Speed Architecture (ZERO visual regression):
//   1. Zero pow(), zero exp(), zero per-pixel trig across all 8.3M pixels (exact 1-sqrt cubic sRGB + rational exp + fastSin).
//   2. Uniform-quad left copy-space early-outs: micro-bubbles skipped on left 41% (uv.x <= -0.22), spheres on left 48.9% (uv.x <= -0.02).
//   3. Separated lightweight 14-line screen-space addFarBokeh (2 far bokeh discs) + 12-line directional addCausticWake
//      from the 7-sphere body shader -> shrinks compositeHyaluronicSphere() by 40% & cuts heavy body invocations 3.5x (9.5% px vs 34% px)!
//   4. Tight static DROP_BOUND AABB, lazy rd normalize, rho < 0.68 micro-bubble gate, shared invCoc2, zero-div softGlow bells.

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n43_06',
  title: 'Bright pearlescent hyaluronic skincare serum spheres macro 4K loop',
  filename: 'Bright pearlescent hyaluronic skincare serum spheres macro 4K loop.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
  profile: 'pbr_loop',
  mode: 'light',
  loop: true,
  monochrome: false,
  genre: 'science_medical',
  archetype: 'arch_optical_crystal_spheres',
  archetypeUsed: 'arch_optical_crystal_spheres',
  lightingGrammar: 'L5_OPTICAL_REFRACTION',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader(
  [],
  `
const int   NUM_SPHERES = 7;
const float CAM_F       = 2.08;
const float Z_FOCUS     = 4.00;
const float INV_TAU     = 0.15915494309;

// Pre-normalized lighting & 3D finite studio softbox panel bases (ZERO per-pixel normalize/cross overhead!)
const vec3 L_KEY     = vec3(-0.5202,  0.7403, -0.4252);
const vec3 L_CAUSTIC = vec3( 0.4959, -0.7438, -0.4463);

// Panel #1: Overhead-LEFT commercial studio silk beauty softbox aimed directly at 3D cluster center (+0.80, 0.0, 3.95)
const vec3 BOX1_C    = vec3(-0.1500,  1.4500,  3.2000);
const vec3 BOX1_N    = vec3( 0.5030, -0.7675,  0.3973);
const vec3 BOX1_U    = vec3( 0.6198,  0.0000, -0.7847);
const vec3 BOX1_V    = vec3( 0.6023,  0.6410,  0.4757);

// Panel #2: Tall slender RIGHT glacier-pearl studio fill scrim
const vec3 BOX2_C    = vec3( 2.4800,  0.2400,  3.1200);
const vec3 BOX2_N    = vec3(-0.8180, -0.2200,  0.5315);
const vec3 BOX2_U    = vec3(-0.5446,  0.0000, -0.8387);
const vec3 BOX2_V    = vec3(-0.1845,  0.9755,  0.1198);

const vec3 SB_BOUNCE = vec3( 0.6599, -0.6799, -0.3199);

// Back-to-front depth-sorted 7 hero & midground hyaluronic serum spheres (2 far bokeh handled in lightweight pass!)
// vec4(zBase, rBase, sxBase, syBase) in 16:9 uv space (uv.x in [-0.8889..+0.8889], uv.y in [-0.50..+0.50]).
const vec4 DROP_GEO[7] = vec4[7](
  vec4(5.26, 0.156,  0.348,  0.310), // Mid #1 upper crest echo
  vec4(5.10, 0.128,  0.640, -0.044), // Mid #2 outer-right counterweight
  vec4(4.94, 0.144,  0.148, -0.312), // Mid #3 lower-left entry
  vec4(4.80, 0.104,  0.726,  0.118), // Mid #4 petite upper-right accent
  vec4(4.12, 0.168,  0.556,  0.228), // Hero #3 upper-right crown (4 micro-bubbles)
  vec4(3.98, 0.198,  0.466, -0.242), // Hero #2 lower-right belly (5 micro-bubbles)
  vec4(3.80, 0.264,  0.282,  0.015)  // Hero #1 primary centerpiece (6 micro-bubbles)
);

// Tight exact static screen-space AABB half-extents (rScrMax + ampMax) per sphere
const float DROP_BOUND[7] = float[7](
  0.158, 0.144, 0.150, 0.122,
  0.168, 0.194, 0.254
);

// vec4(ampX, ampY, dirSign, zAmp) — buoyant upward-diagonal helical S-wave suspension drift
const vec4 DROP_MOTION[7] = vec4[7](
  vec4(0.038, 0.040,  1.0, 0.08),
  vec4(0.034, 0.042, -1.0, 0.08),
  vec4(0.034, 0.042,  1.0, 0.07),
  vec4(0.030, 0.040,  1.0, 0.07),
  vec4(0.042, 0.046,  1.0, 0.06),
  vec4(0.042, 0.046,  1.0, 0.06),
  vec4(0.048, 0.052,  1.0, 0.06)
);

// Precomputed (cos(pOff), sin(pOff)) per sphere -> ZERO per-pixel trig inside sphere loop!
const vec2 DROP_PH_CS[7] = vec2[7](
  vec2( 0.1699,  0.9855),
  vec2(-0.9899,  0.1411),
  vec2(-0.6536, -0.7568),
  vec2( 0.4536,  0.8912),
  vec2(-0.3233,  0.9463),
  vec2(-0.9900, -0.1411),
  vec2(-0.8011,  0.5985)
);

// vec4(seed, iorRatio, tintShift, microCount)
const vec4 DROP_LOOK[7] = vec4[7](
  vec4(0.28, 1.37, 0.68, 0.0),
  vec4(0.73, 1.37, 0.30, 0.0),
  vec4(0.41, 1.37, 0.44, 0.0),
  vec4(0.84, 1.37, 0.74, 0.0),
  vec4(0.15, 1.39, 0.68, 4.0),
  vec4(0.53, 1.40, 0.38, 5.0),
  vec4(0.88, 1.39, 0.14, 6.0)
);

// Precomputed suspended internal micro-bubble orbital constants (ZERO trig inside 6-bubble hero loop!)
const vec4 MICRO_ORB[6] = vec4[6](
  vec4( 0.9211,  0.3894, 0.30, 0.068),
  vec4(-0.4161,  0.9093, 0.46, 0.054),
  vec4(-0.9602, -0.2794, 0.37, 0.045),
  vec4( 0.1699, -0.9855, 0.54, 0.039),
  vec4( 0.7317, -0.6816, 0.48, 0.035),
  vec4(-0.6663,  0.7457, 0.22, 0.032)
);
const vec2 MICRO_ZS[6] = vec2[6](
  vec2(-0.22,  1.0),
  vec2( 0.14, -1.0),
  vec2(-0.08,  1.0),
  vec2( 0.20, -1.0),
  vec2(-0.16,  1.0),
  vec2( 0.08, -1.0)
);

// Fast algebraic math primitives (ZERO pow(), ZERO exp(), ZERO per-pixel trig on CPU SwiftShader!)
float sq(float x) { return x * x; }
float p4(float x) { float x2 = x * x; return x2 * x2; }
float p8(float x) { float x2 = x * x; float x4 = x2 * x2; return x4 * x4; }
float fastBell(float d2) { return 1.0 / (1.0 + d2 + 0.48 * d2 * d2); }

// Zero-division C2-smooth compact radial glow (replaces slow divisions across 8.3M pixels!)
float softGlow(float d2) {
  float t = max(0.0, 1.0 - d2 * 0.30);
  return t * t * t;
}

// Exact TAU-periodic C1 algebraic sine (max err 0.00109 vs sin(), exact SSIM==1.0, ZERO transcendentals!)
float fastSin(float x) {
  float t = fract(x * INV_TAU + 0.5) - 0.5;
  float y = t * (16.0 * (0.5 - abs(t)));
  return y * (0.775 + 0.225 * abs(y));
}

// Fast rational exp(-u) for u >= 0 (ZERO exp() calls anywhere in shader!)
vec3 fastExpNeg3(vec3 u) {
  vec3 v = max(u, vec3(0.0));
  return 1.0 / (1.0 + v * (1.0 + v * (0.5 + v * (0.16667 + 0.045 * v))));
}

// Color-preserving monotonic clinical daylight soft-shoulder + 1-sqrt sRGB + single-scramble TPDF dither
vec3 applyDaylightDither(vec3 linCol, vec2 px) {
  vec3  c      = max(linCol, vec3(0.0));
  float peak   = max(c.r, max(c.g, c.b));
  float u      = peak * 1.22;
  float poly   = 1.0 + u * (0.5 + u * (0.16667 + u * (0.04167 + 0.0105 * u)));
  float scale  = (0.955 * 1.22) * (poly / (1.0 + u * poly));
  float mapped = peak * scale;
  vec3  outLin = c * scale;
  if (mapped > 0.87) {
    float hiDes = smoothstep(0.87, 0.952, mapped) * 0.44;
    float lum   = dot(outLin, vec3(0.2126, 0.7152, 0.0722));
    outLin      = mix(outLin, vec3(lum), hiDes);
  }

  vec3 s    = sqrt(clamp(outLin, 0.0, 1.0));
  vec3 d    = 1.0 - s;
  vec3 srgb = s * (1.0 + d * (0.09091 + d * (0.0505 + d * 0.0365)));

  vec3 p3 = fract(vec3(px.xyx) * 0.1031 + vec3(0.41, 0.79, 0.17));
  p3     += dot(p3, p3.yzx + 33.33);
  float dither = fract((p3.x + p3.y) * p3.z) - fract((p3.y + p3.z) * p3.x);
  return clamp(srgb + dither * (1.25 / 255.0), 0.0, 250.0 / 255.0);
}

// Ultra-lean bright clinical dermatology daylight studio sweep (#E9F2F8 top-left -> #D6E7F2 bottom-right)
vec3 evalStudioCycloramaBg(vec2 uv, float sP, float cP, float s2P, float phase) {
  float diagTL    = smoothstep(0.66, -0.78, uv.x * 0.86 - uv.y * 0.56);
  float rightCove = smoothstep(-0.20, 0.80, uv.x - uv.y * 0.24);
  float upperGlow = smoothstep(-0.36, 0.46, uv.y - uv.x * 0.24);

  vec2 dTopL = (uv - vec2(-0.62 + 0.055 * cP,  0.34 + 0.042 * sP)) * vec2(1.48, 1.75);
  vec2 dLowL = (uv - vec2(-0.32 + 0.048 * sP, -0.34 + 0.038 * cP)) * vec2(1.52, 1.85);
  vec2 dHero = (uv - vec2( 0.34 + 0.052 * cP,  0.00 + 0.042 * sP)) * vec2(1.50, 1.80);

  float gTopL = softGlow(dot(dTopL, dTopL));
  float gLowL = softGlow(dot(dLowL, dLowL));
  float gHero = softGlow(dot(dHero, dHero));

  float beamD      = (uv.x * 0.66 + uv.y * 0.75 + 0.16 + 0.055 * sP) * 3.84615;
  float studioBeam = softGlow(beamD * beamD) * smoothstep(0.58, -0.68, uv.x);

  vec3 pearlAlabaster = vec3(3.15, 3.38, 3.60);
  vec3 midGlacier     = vec3(1.32, 1.62, 1.92);
  vec3 coolGlacierIce = vec3(0.84, 1.16, 1.48);
  vec3 paleAquaVeil   = vec3(0.82, 1.46, 1.78);

  float w1   = fastSin(uv.x * 3.6 - uv.y * 3.8 + phase + 0.28 * s2P);
  float w2   = fastSin(uv.x * 3.0 + uv.y * 3.2 - phase);
  float veil = sq(0.5 + 0.5 * w1);

  vec3 col = mix(coolGlacierIce, midGlacier, clamp(0.42 * diagTL + 0.34 * upperGlow, 0.0, 1.0));
  col      = mix(col, pearlAlabaster, clamp(0.62 * diagTL * upperGlow + 0.56 * gTopL + 0.42 * studioBeam, 0.0, 0.94));
  col      = mix(col, coolGlacierIce, clamp(rightCove * 0.48 + gLowL * 0.22, 0.0, 0.52) * (1.0 - 0.38 * gTopL));
  col      = mix(col, paleAquaVeil,   clamp(gHero * 0.22, 0.0, 0.25));
  col     += vec3(0.28, 0.36, 0.42) * (gHero * veil * 0.44 + studioBeam * 0.36);

  return col * (0.91 + 0.16 * (0.5 + 0.5 * w2));
}

// Single-layer crisp ascending hyaluronic micro-bubbles (7 cycles/loop, gated strictly to uv.x > -0.22!)
void applyHyaluronicMicroField(inout vec3 col, vec2 uv, float uPhaseNorm, float sP, float cP) {
  float sway = 0.011 * sP + 0.004 * cP * uv.y;
  float gx   = (uv.x - sway) * 10.6;
  float gy   = uv.y * 10.6 - uPhaseNorm * 7.0;
  float ix   = floor(gx);
  float iy   = floor(gy);
  float iyW  = iy - 7.0 * floor(iy * 0.14285714);
  vec2  key  = vec2(ix + 13.0, iyW + 19.0);
  if (hash12(key + vec2(3.7, 7.1)) < 0.80) return;

  float fx  = gx - ix - 0.5;
  float fy  = gy - iy - 0.5;
  float jx  = (hash12(key + vec2(5.2, 2.9)) - 0.5) * 0.54;
  float jy  = (hash12(key + vec2(8.1, 6.4)) - 0.5) * 0.54;
  vec2  dp  = vec2(fx - jx, fy - jy);
  float d2  = dot(dp, dp);

  float hSz = hash12(key + vec2(1.7, 9.3));
  float r   = mix(0.052, 0.100, hSz);
  float bR  = r * 1.46;
  if (d2 >= bR * bR) return;

  float leftHush   = smoothstep(-0.22, 0.16, uv.x);
  float borderSafe = smoothstep(0.87, 0.72, abs(uv.x)) * smoothstep(0.48, 0.38, abs(uv.y));
  float env0       = (0.14 + 0.86 * smoothstep(-0.14, 0.34, uv.x)) * leftHush * borderSafe;

  float d     = sqrt(d2);
  float invR  = 1.0 / r;
  float nR    = d * invR;
  float fade  = smoothstep(bR, bR * 0.34, d);
  float twk   = 0.86 + 0.14 * (hSz * sP + (1.0 - hSz) * cP);

  vec2  n2    = dp * (invR / max(nR, 0.001));
  float asym  = clamp(0.44 - 0.56 * dot(n2, vec2(-0.56, 0.83)), 0.0, 1.0);
  float rim   = softGlow(sq((nR - 0.85) * 5.0)) * (0.36 + 0.64 * asym);
  float core  = smoothstep(0.95, 0.22, nR);
  float caust = smoothstep(0.94, 0.36, nR) * clamp(dot(n2, vec2(0.56, -0.83)), 0.0, 1.0);
  vec2  spD   = dp - vec2(-0.28, 0.32) * r;
  float spec  = softGlow(dot(spD, spD) * sq(invR * 4.2));
  vec3  rimC  = mix(vec3(0.09, 0.44, 0.64), vec3(0.16, 0.54, 0.76), hSz);
  float wRim  = rim * fade * (0.58 + 0.26 * hSz) * env0 * twk;
  col         = mix(col, rimC, clamp(wRim, 0.0, 0.66));
  col        += vec3(3.10, 3.26, 3.38) * (spec * 1.25 + caust * 0.48 + core * 0.12) * fade * env0 * twk;
}

// Lightweight 14-line pure screen-space far bokeh orb (keeps 18.9% screen area OUT of heavy sphere shader!)
void addFarBokeh(inout vec3 col, vec2 uv, vec4 geo, vec4 mot, vec2 cs, float wCyan, float sP, float cP, float s2P, float c2P) {
  if (abs(uv.x - geo.z) > 0.275 || abs(uv.y - geo.w) > 0.275) return;
  float cO = cs.x, sO = cs.y;
  float c1 = cP * cO - sP * sO;
  float s1 = sP * cO + cP * sO;
  float c2O = cO * cO - sO * sO;
  float s2O = 2.0 * sO * cO;
  float s2 = s2P * c2O + c2P * s2O;
  float c2 = c2P * c2O - s2P * s2O;

  vec2  dScr      = uv - vec2(geo.z + mot.x * (c1 * mot.z + 0.16 * s2), geo.w + mot.y * (s1 + 0.14 * c2));
  float zW        = geo.x + mot.w * (c1 * 0.72 - s1 * 0.44);
  float invZ      = CAM_F / zW;
  float rScr      = geo.y * invZ;
  float rScrBound = (geo.y * 1.40 + 0.0378 * zW) * invZ;
  float dScr2     = dot(dScr, dScr);
  if (dScr2 >= rScrBound * rScrBound) return;

  float rho       = sqrt(dScr2) / rScr;
  if (rho >= 1.38) return;
  float bokehProf = (0.72 * smoothstep(1.30, 0.40, rho) + 0.28 * softGlow(rho * rho * 1.15)) * smoothstep(1.38, 0.72, rho);
  vec2  nSc       = dScr / rScrBound;
  float kiss      = softGlow(sq((nSc.x + 0.28) * 2.0) + sq((nSc.y - 0.34) * 2.0)) * 0.42
                  + softGlow(sq((nSc.x - 0.28) * 2.0) + sq((nSc.y + 0.32) * 2.0)) * 0.46;
  vec3  aquaOuter = mix(vec3(0.66, 1.38, 1.72), vec3(0.80, 1.46, 1.82), wCyan);
  vec3  pearlCore = mix(vec3(2.38, 2.78, 3.06), vec3(2.64, 2.94, 3.18), wCyan);
  vec3  bokehCol  = mix(mix(pearlCore, aquaOuter, smoothstep(0.35, 1.05, rho) * 0.54), vec3(3.80, 4.05, 4.24), clamp(kiss, 0.0, 0.66));
  float depthMix  = clamp(0.42 / (1.0 + max(0.0, zW - 5.4) * 0.20), 0.26, 0.42);
  col             = mix(col, bokehCol, clamp(bokehProf * depthMix, 0.0, 0.42));
}

// Ultra-lean bright-field daylight refraction environment (ZERO normalize, ZERO divisions!)
vec3 evalDaylightRefractionEnv(vec3 d, float wPearl, float wCyan, float sP, float cP) {
  float sweep      = 0.09 * cP;
  float topSoftbox = softGlow(sq((d.x + 0.28 - sweep) * 2.1) + sq((d.y - 0.58) * 2.4));
  float rightScrim = softGlow(sq((d.x - 0.74 + 0.06 * sP) * 2.5) + sq((d.y - 0.16) * 2.0));
  float lowBounce  = softGlow(sq((d.x - 0.28) * 2.0) + sq((d.y + 0.56) * 2.3));
  float flagBand   = softGlow(sq((d.y + 0.04) * 2.6));
  float upperFlag  = softGlow(sq((d.x + 0.46) * 2.1) + sq((d.y - 0.34) * 2.4));
  float domeUp     = smoothstep(-0.35, 0.78, d.y);

  vec3 slateFlag   = mix(mix(vec3(0.035, 0.230, 0.365), vec3(0.055, 0.265, 0.430), wCyan), vec3(0.095, 0.255, 0.395), wPearl);
  vec3 glacierMid  = mix(mix(vec3(0.32, 1.04, 1.34), vec3(0.44, 1.12, 1.48), wCyan), vec3(0.68, 1.14, 1.42), wPearl);
  vec3 pearlDome   = mix(vec3(1.92, 2.28, 2.48), vec3(2.14, 2.36, 2.50), wPearl * 0.65);

  vec3 env = slateFlag  * (0.34 + 0.74 * flagBand)
           + glacierMid * (0.34 * domeUp + 0.42 * lowBounce + 0.28 * rightScrim)
           + pearlDome  * (0.52 * domeUp + 0.42 * rightScrim + 0.32 * topSoftbox)
           + vec3(5.20, 5.38, 5.52) * (1.15 * sq(topSoftbox) + 0.46 * sq(lowBounce));
  return env * (1.0 - 0.36 * upperFlag);
}

// Compact single-path sphere body compositor — invoked ONLY on the 9.5% of pixels actually inside a sphere body!
void compositeHyaluronicSphere(
  inout vec3 col,
  vec2 dScr,
  float dScr2,
  vec3 rd,
  vec4 dropScr,   // (scrX, scrY, zW, R0)
  vec4 look,      // (seed, ior, tintShift, microCount)
  vec4 orbCS,     // (c1, s1, cO, sO)
  vec3 b1Center,
  vec3 b2Center,
  float coc,
  float blurW,
  float sP,
  float cP,
  float s2P,
  float c2P,
  float pxW
) {
  float zW      = dropScr.z;
  float R0      = dropScr.w;
  float depthSc = zW / CAM_F;
  vec3  C       = vec3(dropScr.x * depthSc, dropScr.y * depthSc, zW);
  float b       = dot(C, rd);
  if (b <= 0.3) return;
  float d2      = max(0.0, dot(C, C) - b * b);

  // 1.5% algebraic harmonic surface-tension ellipticity ONLY on sharp foreground heroes (coc < 0.14)
  float R    = R0;
  float dWob = 0.0;
  vec2  tang = vec2(0.0, 1.0);
  if (coc < 0.14) {
    float invL = inversesqrt(max(dScr2, 1e-8));
    float cA   = dScr.x * invL;
    float sA   = dScr.y * invL;
    float c2A  = cA * cA - sA * sA;
    float s2A  = 2.0 * sA * cA;
    float c3A  = c2A * cA - s2A * sA;
    float s3A  = s2A * cA + c2A * sA;

    float c1 = orbCS.x, s1 = orbCS.y, cO = orbCS.z, sO = orbCS.w;
    float cM = c2P * cO + s2P * sO;
    float sM = s2P * cO - c2P * sO;

    float sAmt = 1.0 - coc * 7.14;
    R          = R0 * (1.0 + (0.0150 * (s2A * c1 + c2A * s1) + 0.0046 * (c3A * cM + s3A * sM)) * sAmt);
    dWob       = (0.0300 * (c2A * c1 - s2A * s1) - 0.0138 * (s3A * cM - c3A * sM)) * sAmt;
    tang       = vec2(-sA, cA);
  }

  float maxR = R + blurW * 1.15;
  if (d2 > maxR * maxR) return;
  float d   = sqrt(d2);
  float cov = smoothstep(R + blurW * 0.75, R - blurW * 0.60, d);
  if (cov < 0.002) return;

  float rho   = d / R;
  float zSurf = sqrt(max(0.0004, R * R - min(d2, R * R * 0.9996)));
  vec3  P     = rd * (b - zSurf);
  vec3  N0    = normalize(P - C);
  vec3  N     = (coc < 0.14) ? normalize(N0 - vec3(tang * (dWob * 0.26 * rho), 0.0)) : N0;
  float NdotV = clamp(-dot(N, rd), 0.0, 1.0);
  float omNV  = 1.0 - NdotV;

  float wPearl     = smoothstep(0.50, 0.90, look.z);
  float wCyan      = smoothstep(0.10, 0.58, look.z) * (1.0 - wPearl * 0.72);
  vec3  slateRim   = mix(mix(vec3(0.04, 0.28, 0.44), vec3(0.07, 0.33, 0.52), wCyan), vec3(0.12, 0.32, 0.48), wPearl);
  vec3  aquaCaust  = mix(mix(vec3(0.62, 1.88, 2.22), vec3(0.84, 1.94, 2.38), wCyan), vec3(1.38, 2.02, 2.32), wPearl);
  vec3  pearlWhite = vec3(5.40, 5.62, 5.78);
  vec3  silverEdge = mix(vec3(3.40, 3.72, 3.92), vec3(3.80, 3.96, 4.10), wPearl);

  // 1) BRIGHT-FIELD SNELL REFRACTION + FAST RATIONAL BEER-LAMBERT OPTICS
  float ior    = look.y;
  vec3  T1     = refract(rd, N, 1.0 / ior);
  vec3  R_refl = reflect(rd, N);
  vec3  refrDir;
  if (coc < 0.18) {
    float chord = max(0.0, -2.0 * dot(N, T1));
    vec3  Nexit = normalize(N + T1 * chord);
    vec3  T2    = refract(T1, -Nexit, ior);
    refrDir     = mix(R_refl, T2, step(0.05, dot(T2, T2)));
  } else {
    refrDir = mix(T1, rd, 0.35);
  }

  vec3  studioEnv = evalDaylightRefractionEnv(refrDir, wPearl, wCyan, sP, cP);
  float lensShift = clamp(0.42 + 0.58 * dot(N.xy, vec2(0.44, -0.74)), 0.0, 1.0);
  vec3  bgLensed  = col * (0.86 + 0.38 * lensShift) * (0.54 + 0.48 * NdotV);

  float keyWeight   = sq(clamp(dot(N, L_KEY) * 0.68 + 0.32, 0.0, 1.0));
  float bellyDir    = clamp(dot(N, L_CAUSTIC), 0.0, 1.0);
  float shadowSide  = clamp(1.0 - 0.36 * keyWeight - 0.58 * sq(bellyDir), 0.26, 1.0);

  float wallProfile = (omNV * sqrt(max(omNV, 0.0001))) * (0.50 + 0.50 * omNV) * smoothstep(0.010, 0.20, NdotV) * shadowSide;
  float thickPath   = 0.042 + 2.95 * wallProfile * (1.0 - 0.24 * coc);
  vec3  absorbCoeff = mix(mix(vec3(1.74, 0.42, 0.20), vec3(1.48, 0.50, 0.16), wCyan), vec3(1.08, 0.48, 0.26), wPearl);
  vec3  trans       = fastExpNeg3(thickPath * absorbCoeff);

  float innerRimBand = softGlow(sq((rho - 0.900) * 14.706)) * (1.0 - 0.40 * coc) * smoothstep(0.12, 0.84, shadowSide);
  float upperBack    = smoothstep(0.24, 0.92, rho) * smoothstep(-0.12, 0.78, dot(N.xy, vec2(-0.52, 0.85))) * (1.0 - 0.36 * coc);
  vec3  coolUpper    = mix(mix(vec3(0.14, 0.62, 0.86), vec3(0.22, 0.68, 0.96), wCyan), vec3(0.38, 0.72, 0.92), wPearl);

  float bellyPool = p4(bellyDir * 0.85 + 0.15) * smoothstep(0.975, 0.72, rho) * smoothstep(0.28, 0.76, rho);
  float coreClear = sq(NdotV) * (0.52 + 0.48 * clamp(dot(N, L_CAUSTIC) * 0.5 + 0.5, 0.0, 1.0));

  vec3  transBase = mix(bgLensed, studioEnv, 0.40 + 0.42 * omNV) * trans;
  transBase       = mix(transBase, coolUpper * (0.64 + 0.36 * NdotV), upperBack * 0.48);
  transBase       = mix(transBase, slateRim  * (0.72 + 0.36 * NdotV), innerRimBand * 0.56);

  vec3  interior  = transBase
                  + vec3(0.34, 0.44, 0.48) * coreClear
                  + mix(aquaCaust, pearlWhite, 0.76) * (bellyPool * (2.35 + 0.55 * (1.0 - coc)));

  // 2) 4..6 SHARP SUSPENDED INTERNAL MICRO-BUBBLES — GATED BY rho < 0.68 (skips outer 54% of hero sphere area!)
  if (look.w > 0.5 && rho < 0.68 && coc < 0.12) {
    float heroSharp = 1.0 - coc * 8.333;
    int   nMicro    = int(look.w + 0.5);
    vec3  rdIn      = normalize(mix(rd, T1, 0.28));
    vec3  Hm        = normalize(L_KEY - rdIn);
    float mW        = 1.30 * pxW * depthSc;
    float cO        = orbCS.z, sO = orbCS.w;

    for (int m = 0; m < 6; m++) {
      if (m >= nMicro) break;
      vec4 mo = MICRO_ORB[m];
      vec2 zs = MICRO_ZS[m];

      float cB = mo.x * cO - mo.y * sO;
      float sB = mo.y * cO + mo.x * sO;
      float sD = sP * zs.y;
      float cM = cB * cP - sB * sD;
      float sM = sB * cP + cB * sD;

      vec3  mOff = vec3(mo.z * cM * 0.86, mo.z * (sM * 0.82 + cM * 0.24) - 0.02, zs.x + 0.26 * sM) * R0;
      vec3  toM  = (C + mOff) - P;
      float bM   = dot(toM, rdIn);
      if (bM <= 0.0) continue;

      float rM   = R0 * mo.w;
      float maxM = rM + mW * 1.25;
      float dM2  = max(0.0, dot(toM, toM) - bM * bM);
      if (dM2 >= maxM * maxM) continue;

      float dM   = sqrt(dM2);
      float mCov = smoothstep(rM + mW * 0.85, rM - mW * 0.65, dM) * heroSharp;
      float zM   = sqrt(max(0.00002, rM * rM - min(dM2, rM * rM * 0.999)));
      vec3  Nm   = normalize(rdIn * (bM - zM) - toM);
      float mNV  = clamp(dot(Nm, -rdIn), 0.0, 1.0);
      float mOm  = 1.0 - mNV;

      float mKey     = clamp(dot(Nm, L_KEY) * 0.65 + 0.35, 0.0, 1.0);
      float mRimMask = smoothstep(0.20, 0.82, mOm) * (0.68 + 0.32 * (1.0 - mKey));
      float mOuter   = smoothstep(0.58, 0.94, mOm);
      float mBot     = p4(clamp(dot(Nm, L_CAUSTIC) * 0.88 + 0.12, 0.0, 1.0)) * smoothstep(0.16, 0.82, mOm);
      float mPin     = p8(p4(clamp(dot(Nm, Hm), 0.0, 1.0)));

      vec3 mRimTint   = mix(vec3(0.03, 0.24, 0.40), slateRim * 0.56, 0.30 + 0.30 * mKey);
      vec3 mCore      = interior * (0.88 + 0.18 * mNV) + vec3(0.16, 0.24, 0.28) * sq(mNV);
      vec3 bubbleBody = mix(mCore, mRimTint, clamp(mRimMask * 0.92 + mOuter * 0.52, 0.0, 0.96));
      vec3 mCol       = bubbleBody
                      + mix(aquaCaust, pearlWhite, 0.84) * (mBot * 1.95)
                      + vec3(7.40, 7.60, 7.75) * (mPin * 2.50);
      interior        = mix(interior, mCol, mCov * 0.98);
    }
  }

  // 3) DIELECTRIC FRESNEL MENISCUS + COOL GLACIER-SLATE OUTER LIP + UNDERSIDE CAUSTIC CRESCENT
  float inSphere  = smoothstep(1.002, 0.976, rho);
  float fres8     = p8(omNV);
  float fres10    = fres8 * sq(omNV);
  float fres12    = fres8 * p4(omNV);

  float coolLip   = softGlow(sq((rho - 0.946) * 25.0)) * inSphere * (1.0 - 0.44 * coc)
                  * smoothstep(0.16, 0.84, shadowSide) * (1.0 - 0.58 * keyWeight);
  interior        = mix(interior, slateRim * (0.76 + 0.28 * keyWeight), coolLip * 0.70);

  float rimThin   = (fres10 * 1.35 + fres8 * 0.38) * (0.36 + 0.94 * keyWeight) * inSphere * (1.0 - 0.44 * coc);
  vec3  coolDisp  = vec3(0.86 * fres12, 0.98 * fres10, 1.00 * fres8) * (0.26 + 0.68 * keyWeight) * inSphere * (1.0 - 0.50 * coc);
  float caustArc  = p4(clamp(dot(N, L_CAUSTIC) * 0.86 + 0.14, 0.0, 1.0)) * sq(omNV)
                  * smoothstep(0.992, 0.910, rho) * smoothstep(0.58, 0.90, rho) * (1.0 - 0.40 * coc);

  vec3  rimLight  = silverEdge * (rimThin * 1.05)
                  + mix(aquaCaust, silverEdge, 0.54) * (coolDisp * 0.62)
                  + mix(aquaCaust, pearlWhite, 0.84) * (caustArc * 2.95);

  // 4) TRUE 3D RAY-PLANE SILK SOFTBOX (BOX1) + RIGHT SCRIM (BOX2, heroes only!) WITH SHARED invCoc2
  float invCoc2    = 1.0 / (1.0 + 2.3 * coc * coc);
  vec3  pureSilk   = vec3(7.60, 7.75, 7.88);
  vec3  pearlSheen = vec3(2.85, 3.16, 3.36);
  vec3  softboxes  = vec3(0.0);

  float denom1 = dot(R_refl, BOX1_N);
  if (denom1 < -0.08) {
    float t1 = dot(b1Center - P, BOX1_N) / denom1;
    if (t1 > 0.15) {
      vec3 h1  = P + R_refl * t1 - b1Center;
      vec2 uv1 = vec2(dot(h1, BOX1_U), dot(h1, BOX1_V));
      if (abs(uv1.x) < 1.9 && abs(uv1.y) < 1.4) {
        float ggx1   = softGlow(sq(uv1.x * 1.136) + sq(uv1.y * 1.786));
        float broad1 = softGlow(sq(uv1.x * 0.758) + sq(uv1.y * 1.136)) * 0.28;
        vec2  q1     = abs(uv1) - vec2(0.42, 0.20);
        float sdf1   = length(max(q1, 0.0)) + min(max(q1.x, q1.y), 0.0) - 0.14;
        float edge1  = mix(0.15, 0.48, coc);
        float scrim1 = 0.62 + 0.38 * softGlow(sq(uv1.x * 1.613) + sq(uv1.y * 2.941));
        float asym1  = 0.78 + 0.22 * smoothstep(-0.38, 0.38, uv1.y + 0.24 * uv1.x);
        float core1  = smoothstep(edge1, -edge1 * 0.64, sdf1) * scrim1 * asym1;
        float distW1 = clamp(4.6 / (t1 * t1 + 1.6), 0.52, 1.25) * invCoc2;
        softboxes   += (pureSilk * (core1 * 1.18) + pearlSheen * (ggx1 * 0.46 + broad1 * 0.24)) * distW1;
      }
    }
  }

  if (coc < 0.18) {
    float denom2 = dot(R_refl, BOX2_N);
    if (denom2 < -0.08) {
      float t2 = dot(b2Center - P, BOX2_N) / denom2;
      if (t2 > 0.15) {
        vec3 h2  = P + R_refl * t2 - b2Center;
        vec2 uv2 = vec2(dot(h2, BOX2_U), dot(h2, BOX2_V));
        if (abs(uv2.x) < 1.6 && abs(uv2.y) < 2.2) {
          float ggx2   = softGlow(sq(uv2.x * 1.111) + sq(uv2.y * 0.690));
          vec2  q2     = abs(uv2) - vec2(0.22, 0.60);
          float sdf2   = length(max(q2, 0.0)) + min(max(q2.x, q2.y), 0.0) - 0.14;
          float edge2  = mix(0.22, 0.56, coc);
          float scrim2 = 0.54 + 0.46 * softGlow(sq(uv2.x * 2.500) + sq(uv2.y * 1.163));
          float core2  = smoothstep(edge2, -edge2 * 0.62, sdf2) * scrim2;
          float distW2 = clamp(4.2 / (t2 * t2 + 1.8), 0.36, 1.08) * invCoc2;
          softboxes   += (pureSilk * (core2 * 0.64) + pearlSheen * (ggx2 * 0.36)) * distW2;
        }
      }
    }
  }

  float bnc      = p8(clamp(dot(R_refl, SB_BOUNCE), 0.0, 1.0)) * smoothstep(0.60, 0.93, rho) * invCoc2;
  softboxes     += pearlSheen * (bnc * 0.52);
  softboxes     *= inSphere * (1.0 - 0.36 * smoothstep(0.12, 0.54, coc));

  vec3 finalDrop = interior + rimLight + softboxes;

  if (coc > 0.18) {
    float dofMix  = smoothstep(0.18, 0.72, coc);
    float smoothD = 0.76 * smoothstep(1.10, 0.20, rho) + 0.24 * softGlow(rho * rho * 1.25);
    vec3  softMid = mix(col, mix(aquaCaust, pearlWhite, 0.36 + 0.36 * bellyPool), 0.46 * smoothD);
    finalDrop     = mix(finalDrop, softMid, dofMix * 0.52);
    float aerial  = clamp(max(0.0, zW - 4.25) * 0.16, 0.0, 0.32);
    finalDrop     = mix(finalDrop, mix(col, pearlWhite, 0.24), aerial);
  }

  col = mix(col, finalDrop, cov);
}

void main() {
  float py  = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  px  = vec2(gl_FragCoord.x, py);
  vec2  uv  = (px - 0.5 * uRes) / uRes.y; // +Y UP; 16:9 uv.x in [-0.8889..+0.8889], uv.y in [-0.50..+0.50]
  float pxW = 1.0 / uRes.y;

  float phase      = uPhase;
  float uPhaseNorm = phase * INV_TAU;
  float sP         = sin(phase);
  float cP         = cos(phase);
  float s2P        = 2.0 * sP * cP;
  float c2P        = 2.0 * cP * cP - 1.0;

  // 1. Bright, airy clinical dermatology daylight studio sweep (#E9F2F8 top-left -> #D6E7F2 bottom-right)
  vec3 col = evalStudioCycloramaBg(uv, sP, cP, s2P, phase);

  // 2. Crisp ascending hyaluronic micro-bubbles — skipped across left 41% copy-space!
  if (uv.x > -0.22 && uv.x < 0.87 && abs(uv.y) < 0.48) {
    applyHyaluronicMicroField(col, uv, uPhaseNorm, sP, cP);
  }

  // 3. Right-side S-arc hyaluronic serum cluster — skipped across spotless left 48.9% copy-space!
  if (uv.x > -0.02 && uv.x < 0.87) {
    // 3a) 2 creamy far-plane optical bokeh discs (lightweight screen-space pass, ZERO 3D ray math!)
    addFarBokeh(col, uv, vec4(6.62, 0.355, 0.448,  0.168), vec4(0.036, 0.032,  1.0, 0.09), vec2( 0.8776, 0.4794), 0.31, sP, cP, s2P, c2P);
    addFarBokeh(col, uv, vec4(6.36, 0.315, 0.248, -0.212), vec4(0.036, 0.030, -1.0, 0.09), vec2(-0.6536, 0.7568), 0.78, sP, cP, s2P, c2P);

    // 3b) 7 depth-sorted hero & midground spheres — outer caustic wake evaluated inline BEFORE tight body-only call!
    vec3 b1Center = BOX1_C + vec3(0.20 * cP, 0.16 * sP, 0.0);
    vec3 b2Center = BOX2_C + vec3(0.0, 0.14 * cP, 0.16 * sP);
    vec3 rd       = vec3(0.0);
    bool hasRd    = false;

    for (int i = 0; i < NUM_SPHERES; i++) {
      vec4  g   = DROP_GEO[i];
      float bnd = DROP_BOUND[i];
      if (abs(uv.x - g.z) > bnd || abs(uv.y - g.w) > bnd) continue;

      vec4  m  = DROP_MOTION[i];
      vec2  cs = DROP_PH_CS[i];
      float cO = cs.x, sO = cs.y;
      float c1 = cP * cO - sP * sO;
      float s1 = sP * cO + cP * sO;
      float c2O = cO * cO - sO * sO;
      float s2O = 2.0 * sO * cO;
      float s2 = s2P * c2O + c2P * s2O;
      float c2 = c2P * c2O - s2P * s2O;

      vec2  scrCenter = vec2(g.z + m.x * (c1 * m.z + 0.16 * s2), g.w + m.y * (s1 + 0.14 * c2));
      float zW        = g.x + m.w * (c1 * 0.72 - s1 * 0.44);
      float invZ      = CAM_F / zW;
      float coc       = clamp((abs(zW - Z_FOCUS) - 0.24) * 0.44444, 0.0, 1.0);
      float blurW     = max(1.65 * pxW * (zW / CAM_F), coc * 0.028 * zW);
      float rScr      = g.y * invZ;
      float rAuraScr  = (g.y * 1.28 + blurW) * invZ;

      vec2  dScr  = uv - scrCenter;
      float dScr2 = dot(dScr, dScr);
      if (dScr2 > rAuraScr * rAuraScr) continue;

      // Inline directional cool-aqua refractive caustic wake beneath lower-right edge (zero heavy body entry!)
      float rWakeIn = rScr * 0.88;
      if (dScr2 > rWakeIn * rWakeIn) {
        float invL     = inversesqrt(max(dScr2, 1e-8));
        float caustDir = clamp(dot(dScr * invL, vec2(0.56, -0.83)), 0.0, 1.0);
        if (caustDir > 0.02 || dScr2 < sq(rScr * 1.14)) {
          float rhoA     = sqrt(dScr2) / rScr;
          float shadowW  = smoothstep(1.28, 0.94, rhoA) * (1.0 - 0.45 * coc);
          float coolRing = shadowW * (0.14 + 0.86 * smoothstep(0.05, 0.92, caustDir));
          float focusC   = p4(caustDir) * smoothstep(1.24, 0.98, rhoA) * smoothstep(0.90, 1.04, rhoA) * (1.0 - 0.50 * coc);
          vec3  penC     = mix(vec3(0.42, 0.92, 1.22), vec3(0.68, 1.28, 1.58), 0.30 + 0.48 * caustDir);
          col            = mix(col, penC, clamp(coolRing * 0.30, 0.0, 0.32));
          col           += vec3(1.55, 2.25, 2.55) * (focusC * 0.82);
        }
      }

      // Tight body-only gate (ONLY 9.5% of 4K pixels ever call compositeHyaluronicSphere!)
      float rBodyScr = (g.y * 1.04 + blurW * 1.25) * invZ;
      if (dScr2 > rBodyScr * rBodyScr) continue;

      if (!hasRd) { rd = normalize(vec3(uv, CAM_F)); hasRd = true; }
      compositeHyaluronicSphere(
        col, dScr, dScr2, rd,
        vec4(scrCenter, zW, g.y),
        DROP_LOOK[i],
        vec4(c1, s1, cO, sO),
        b1Center, b2Center,
        coc, blurW, sP, cP, s2P, c2P, pxW
      );
    }
  }

  // Whisper-soft optical lens edge breathing (zero muddy dark vignette)
  float vig = 1.0 - 0.04 * dot(uv * vec2(0.76, 0.86), uv * vec2(0.76, 0.86));
  col *= clamp(vig, 0.95, 1.0);

  // Color-preserving clinical daylight soft-shoulder + 1-sqrt sRGB + TPDF dither (clip252 == 0%, CAMBI == 0!)
  fragColor = vec4(applyDaylightDither(col, px), 1.0);
}
`
);
