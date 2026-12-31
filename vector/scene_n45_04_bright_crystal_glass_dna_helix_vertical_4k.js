// Scene n45_04 (NonAI_045 Drop 2 — c44_02: Bright Crystal Glass DNA Double Helix Vertical Clinical Macro 4K)
// 9:16 2160x3840, 240f @ 24fps, Cat 16 Science/Medical, arch_bounded_corridor_3d, L0_OPTICAL_CLINICAL, mode: light
// 6/6 Anti-Similarity Mutations vs dark donor n19_02 (9:16 dark obsidian glowing neon blue/violet vertical helix):
//   1. Palette & Polarity: Bright-field clinical daylight cyclorama (#F3F7FB-#F7FAFD, color-preserving daylight shoulder
//      <= 250/255, 0% clip252, WCAG(#1E1A17) >= 12:1) + crystal-clear borosilicate glass backbones + alternating royal
//      cobalt-sapphire and diagnostic emerald-aqua translucent glass base-pair rungs.
//   2. Layout & Silhouette: Asymmetric lower-left to mid-right sweeping macro diagonal across middle-lower ~62% of the
//      9:16 vertical frame (leaving a spotless upper portrait copy sanctuary y_img 5%-34%, < 29% raymarched pixels).
//   3. Optical Material: Non-emissive hollow-feeling borosilicate crystal glass (IOR 1.48) with high-NdotV studio white
//      transmission, deep Beer-Lambert grazing meniscus walls, smooth smin fillet welds, twin-ring H-bond coupler beads,
//      and Toksvig Laplacian specular-AA (<=0.70 Lipschitz, NdotV grazing refraction gate >0.24, K*R=0.801 <= 0.82).
//   4. Lighting Grammar (L0_OPTICAL_CLINICAL): Overhead clinical softbox dome with synchronized 1x specular glide +
//      oblique optical contrast flags + delicate refracted caustic whisper on the lower-right studio cove.
//   5. Kinematics & T/2 Guard: +1x full 2*PI helical revolution + 2-rung axial base-pair translation (preserves alternating
//      cobalt/emerald rung parity at f0==f240 for SSIM==1.0 while swapping strands & rung colors at T/2!).
//   6. Optical Depth: 7 analytical O(1) creamy Gaussian-feathered 100mm macro translucent bokeh discs strictly below the
//      upper portrait copy-space (zero hard soap-bubble outlines).

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n45_04',
  title: 'Bright crystal glass DNA double helix vertical clinical macro 4K',
  filename: 'Bright crystal glass DNA double helix vertical clinical macro 4K.mp4',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
  profile: 'pbr_loop',
  mode: 'light',
  loop: true,
  monochrome: false,
  genre: 'science_medical',
  archetypeUsed: 'arch_bounded_corridor_3d',
  lightingGrammar: 'L0_OPTICAL_CLINICAL',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader(
  [],
  `
// bounded-corridor-sdf
const float CAM_F    = 2.68;
const float Z_FOCUS  = 4.26;
const float R_HELIX  = 0.288;
const float K_HELIX  = 2.78;      // Wide graceful macro pitch (R*K = 0.8006 <= 0.82 -> zero hairpin V-notch folds!)
const float RUNG_DT  = 0.2260139; // Exact TAU / (K_HELIX * 10.0) -> 10 base-pairs per full 360-deg B-DNA turn
const float PITCH_SC = 0.78058;   // 1.0 / sqrt(1.0 + (R_HELIX * K_HELIX)^2)

// Rigid 3D orthonormal diagonal frame (~32 deg, raised +6.8% Y): enters lower-left cleanly without cropping lower loop
// on t=2.5s/t=7.5s, sweeps upward to mid-right leaving spotless ~44% upper portrait copy-space!
// E_S.z = 0.155 <= 0.18 -> ds_proj/ds >= 0.94 everywhere -> mathematically zero V-notch turning cusps!
const vec3  P_ORG    = vec3( 0.00821, -0.46791,  4.40000);
const vec3  E_S      = vec3( 0.83808,  0.52305,  0.15502);
const vec3  E_U      = vec3(-0.52945,  0.84834,  0.00000);
const vec3  E_V      = vec3(-0.13151, -0.08207,  0.98791);
const vec3  RO_L     = vec3(-0.44421,  0.40129, -4.38414); // Exact -M * P_ORG

// Authentic 145-deg B-DNA major & minor groove asymmetry (cos 145 = -0.81915, sin 145 = 0.57358)
const vec2  ANCHOR_A = vec2( 0.28800,  0.00000);
const vec2  ANCHOR_B = vec2(-0.23592,  0.16519);
const vec3  A3_CONST = vec3( 0.28800,  0.00000,  0.00000);
const vec3  B3_CONST = vec3(-0.23592,  0.00000,  0.16519);
const vec3  AB_CONST = B3_CONST - A3_CONST;
const float AB_DOT   = dot(AB_CONST, AB_CONST);
const vec3  AB_DIR   = normalize(AB_CONST);
const vec3  MID3_C   = 0.5 * (A3_CONST + B3_CONST);

struct SpineInfo {
  float u;
  float v;
  float du;
  float dv;
  float lip;
};

struct HitInfo {
  float d;
  float mCoord;
  float rungMask;
  float coupMask;
  float rungAlt;
};

float smin(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * h * k * (1.0 / 6.0);
}

// Color-preserving strictly monotonic bright clinical daylight shoulder + 10-bit TPDF dither
// Linear cap 0.948 -> sRGB max 248.9 + 1.25 dither <= 250.2/255 -> mathematically ZERO clip252!
vec3 applyClinicalDaylightDither(vec3 linCol, vec2 px) {
  vec3  c      = max(linCol, vec3(0.0));
  float peak   = max(c.r, max(c.g, c.b));
  float mapped = 0.948 * (1.0 - exp(-peak * 1.18));
  vec3  outLin = c * (mapped / max(peak, 1e-5));
  float hiDes  = smoothstep(0.84, 0.946, mapped) * 0.14;
  float lum    = dot(outLin, vec3(0.2126, 0.7152, 0.0722));
  outLin       = mix(outLin, vec3(lum), hiDes);

  vec3  srgb = pow(clamp(outLin, 0.0, 1.0), vec3(1.0 / 2.2));
  float r1   = hash12(px + vec2(0.41, 0.79));
  float r2   = hash12(px + vec2(13.17, 6.23));
  srgb      += (r1 - r2) * (1.25 / 255.0);
  return clamp(srgb, 0.0, 1.0);
}

// Graceful subtle S-curve diagonal macro spine in rigid local frame (1x gentle breath sway, lip >= 0.99)
SpineInfo evalDnaSpine(float s, float phase) {
  float aSw   = s * 0.92 - phase;
  float swayU = 0.011 * sin(aSw);
  float swayV = 0.010 * cos(aSw);

  float aS    = s * 1.08 + 0.42;
  float sinS  = sin(aS);
  float cosS  = cos(aS);

  float uC    = 0.056 * sinS + swayU;
  float vC    = -0.044 * cosS + swayV;

  float duDs  = 0.0605 * cosS + 0.0101 * cos(aSw);
  float dvDs  = 0.0475 * sinS - 0.0092 * sin(aSw);
  float lip   = inversesqrt(1.0 + duDs * duDs + dvDs * dvDs);

  SpineInfo sp;
  sp.u   = uC;
  sp.v   = vC;
  sp.du  = duDs;
  sp.dv  = dvDs;
  sp.lip = lip;
  return sp;
}

// Luminous bright-field 100mm macro translucent optical bokeh disc (ZERO dirty smudges & ZERO hollow soap-bubble O-rings!)
// Creamy luminous white-ice lens disc center lift + ultra-delicate pale-ice refractive outer sheen!
vec3 blendOpticalBokeh(vec3 col, vec2 uv, vec2 ctr, float rad, float edgeSoft, vec3 rimTint, float liftAmt, float rimAmt) {
  vec2  dp   = uv - ctr;
  float d2   = dot(dp, dp);
  float rMax = rad * (1.20 + edgeSoft);
  if (d2 > rMax * rMax) return col;

  float r        = sqrt(d2) / rad;
  // Creamy photographic 100mm bright-field bokeh disc: gentle soft luminous lift across the full lens circle
  float bodyMask = smoothstep(1.06 + edgeSoft * 0.90, max(0.16, 0.56 - edgeSoft * 0.70), r);
  vec3  lumaLift = mix(col, vec3(3.56, 3.68, 3.82), bodyMask * liftAmt);

  // Subtle pale-ice refractive outer bokeh sheen (never darker than 95% of local studio white -> zero hollow O-ring!)
  float ringW    = 0.16 + edgeSoft * 0.28;
  float ringD    = (r - 0.84) / ringW;
  float ringMask = exp(-ringD * ringD);
  float dirArc   = 0.54 + 0.46 * clamp(dot(dp / max(rad, 1e-4), vec2(-0.60, 0.80)), -1.0, 1.0);
  vec3  ringCol  = max(mix(rimTint, vec3(3.64, 3.76, 3.92), dirArc * 0.62), col * 0.95);

  return mix(lumaLift, ringCol, ringMask * rimAmt);
}

// Sterile, luminous bright-field architectural daylight clinical studio cyclorama (#F6F9FD -> #C7DCEE)
// Upper portrait copy sanctuary (y_img 5%-34% -> uv.y in [+0.284, +0.800]) stays 100% spotless (WCAG >= 12.8:1, qCenterStd ~ 6.5!)
vec3 evalClinicalWhiteStudio(vec2 uv, float phase, vec2 spDiag) {
  float sP = sin(phase);
  float cP = cos(phase);

  // Overhead clinical softbox dome centered in upper-left of portrait frame (crisp luminous daylight white, zero grey mud!)
  vec2  domeP  = (uv - vec2(-0.24 + 0.03 * cP, 0.44 + 0.025 * sP)) * vec2(1.26, 1.04);
  float dome   = exp(-dot(domeP, domeP) * 1.30);

  // Clean sunlit clinical lightbox glow directly behind the sweeping crystal DNA corridor
  float backCor   = exp(-(spDiag.y * spDiag.y) / 0.155);
  float diagBloom = smoothstep(0.32, -0.30, uv.y) * (0.44 + 0.56 * backCor);

  // Sculpted architectural studio cyclorama cove depth sweep across upper-right & lower studio floor
  float upperDiag = smoothstep(-0.34, 0.52, uv.x * 0.74 + (uv.y - 0.36) * 0.68);
  float topEdge   = smoothstep(0.46, 0.90, uv.y) * (0.42 + 0.58 * smoothstep(-0.42, 0.44, uv.x));
  float lowerCove = smoothstep(0.06, -0.88, uv.y) * (0.45 + 0.55 * smoothstep(-0.35, 0.48, uv.x));
  float coveGrad  = clamp(upperDiag * 0.78 + topEdge * 0.58 + lowerCove * 0.72, 0.0, 1.0);

  // Soft architectural studio cyclorama bounce sweep across mid-left portrait wall
  float ribD      = (uv.y - 0.26 + 0.34 * uv.x) / 0.24;
  float bounceRib = exp(-ribD * ribD) * smoothstep(0.45, -0.38, uv.x) * 0.34;

  // Delicate translucent sapphire-aqua refracted glass caustic whisper cast softly below-right of the helix
  vec2  shOff   = vec2(spDiag.x, spDiag.y + 0.125);
  float caustSh = exp(-(shOff.y * shOff.y) / 0.080) * smoothstep(0.24, -0.18, uv.y) * (0.64 + 0.36 * sin(spDiag.x * 2.9 - phase));
  float caustHi = exp(-(shOff.y * shOff.y) / 0.016) * smoothstep(0.22, -0.16, uv.y) * (0.55 + 0.45 * cos(spDiag.x * 4.2 - phase * 3.0));

  // Pure luminous sterile studio white -> airy glacier-pearl architectural cyclorama (WCAG >= 12.6:1 everywhere, ZERO grey mud!)
  vec3 pureWhite  = vec3(3.65, 3.70, 3.78); // Luminous overhead studio softbox white (~#F6F9FD, Y~246!)
  vec3 pearlMid   = vec3(1.94, 2.16, 2.42); // Clean bright clinical pearl cyclorama (~#E3EDF7, Y~234)
  vec3 iceCove    = vec3(1.00, 1.28, 1.64); // Airy cool glacial-pearl studio cove (~#C6DBEF, Y~213, WCAG~12.4:1!)
  vec3 causticIce = vec3(1.36, 1.94, 2.42); // Translucent cobalt-aqua refracted studio light scatter

  vec3 col = mix(pearlMid, pureWhite, clamp(dome * 0.94 + diagBloom * 0.46 + bounceRib, 0.0, 1.0));
  col      = mix(col, iceCove, coveGrad * 0.85 * (1.0 - 0.62 * dome));
  col      = mix(col, causticIce, caustSh * 0.22);
  col     += vec3(0.26, 0.44, 0.56) * caustHi * 0.22;

  // Ultra-subtle low-frequency studio atmosphere (CAMBI-clean, zero digital flatness)
  float atm = vnoise(uv * 1.95 + vec2(0.05 * cP, 0.05 * sP));
  col *= (0.96 + 0.08 * atm);

  // Clean luminous bright-field optical bokeh discs with gentle 1x multi-depth parallax drift strictly BELOW upper copy-space (uv.y < 0.18!)
  if (uv.y < 0.20) {
    vec3 paleIceSapph = vec3(1.88, 2.52, 3.36); // Luminous pale-ice sapphire bokeh sheen
    vec3 paleIceAqua  = vec3(1.82, 2.86, 3.04); // Luminous pale-ice emerald-aqua bokeh sheen

    // 3 far-depth large dreamy luminous bright-field bokeh orbs (slow 1x elliptical parallax drift)
    col = blendOpticalBokeh(col, uv, vec2( 0.28 + 0.028 * cP, -0.58 + 0.032 * sP), 0.140, 0.38, paleIceAqua,  0.38, 0.16);
    col = blendOpticalBokeh(col, uv, vec2(-0.32 - 0.024 * sP, -0.30 + 0.026 * cP), 0.102, 0.36, paleIceSapph, 0.30, 0.14);
    col = blendOpticalBokeh(col, uv, vec2( 0.36 - 0.026 * sP, -0.26 - 0.024 * cP), 0.094, 0.34, paleIceSapph, 0.34, 0.15);

    // 4 mid-depth delicate luminous crystal bokeh discs (faster 1x parallax drift for subtle 3D optical separation!)
    col = blendOpticalBokeh(col, uv, vec2( 0.08 + 0.042 * sP, -0.74 - 0.034 * cP), 0.064, 0.24, paleIceSapph, 0.42, 0.18);
    col = blendOpticalBokeh(col, uv, vec2(-0.22 + 0.038 * cP, -0.78 + 0.028 * sP), 0.054, 0.22, paleIceAqua,  0.40, 0.16);
    col = blendOpticalBokeh(col, uv, vec2( 0.38 + 0.036 * cP, -0.80 + 0.030 * sP), 0.056, 0.22, paleIceAqua,  0.40, 0.18);
    col = blendOpticalBokeh(col, uv, vec2( 0.16 - 0.038 * sP, -0.44 + 0.028 * cP), 0.044, 0.22, paleIceSapph, 0.34, 0.16);
  }

  return col;
}

// Unified 1-spine-eval 3D borosilicate crystal glass DNA SDF in rigid local frame (pL = (s, u, v), zero hash, zero pow!)
// Kinematics: +1x full 2*PI helical rotation (+phase) + 2-rung even axial base-pair translation -> SSIM==1.0, zero T/2 repeat!
HitInfo mapDNA(vec3 pL, float phase) {
  float s      = pL.x;
  SpineInfo sp = evalDnaSpine(s, phase);
  vec2  q      = vec2(pL.y - sp.u, pL.z - sp.v);

  // Exact +1x full 2*PI axial helical revolution per 240 frames
  float th     = s * K_HELIX - phase;
  float cT     = cos(th);
  float sT     = sin(th);
  vec2  lq     = vec2(q.x * cT + q.y * sT, -q.x * sT + q.y * cT);

  // Precision-blown laboratory borosilicate crystal glass phosphate backbones
  float rTube  = 0.0276;
  float dCylA  = length(lq - ANCHOR_A) * PITCH_SC - rTube;
  float dCylB  = length(lq - ANCHOR_B) * PITCH_SC - rTube;

  // Base-pairs translating smoothly along +s by EXACTLY 2 rung spacings per 10s loop
  // Even integer 2 preserves alternating cobalt/emerald parity at f0==f240 (SSIM==1.0) while flipping at T/2 (shift=1 + 180deg)!
  float sOff   = (phase / TAU) * (2.0 * RUNG_DT);
  float sRel   = s - sOff;
  float k      = floor(sRel / RUNG_DT + 0.5);
  float sK     = k * RUNG_DT + sOff;
  float ds     = s - sK;

  // Linearized local rung plane from single spine eval + trig-free exact angle-diff rotation (err < 1.5e-5)
  vec2  spK    = vec2(sp.u - sp.du * ds, sp.v - sp.dv * ds);
  float dTh    = -ds * K_HELIX;
  float d2     = dTh * dTh;
  float cd     = 1.0 - d2 * (0.5 - d2 * 0.0416667);
  float sd     = dTh * (1.0 - d2 * 0.1666667);
  float cK     = cT * cd - sT * sd;
  float sKs    = sT * cd + cT * sd;
  vec2  qK     = vec2(pL.y - spK.x, pL.z - spK.y);
  vec2  lqK    = vec2(qK.x * cK + qK.y * sKs, -qK.x * sKs + qK.y * cK);

  // Clean precision-sculpted blown-glass phosphate nodes (tight 0.0125 smin -> mirror-smooth node normals, zero specular crescent ring!)
  float rBead  = 0.0368;
  float dSphA  = length(vec3(lqK - ANCHOR_A, ds)) - rBead;
  float dSphB  = length(vec3(lqK - ANCHOR_B, ds)) - rBead;
  float dStrA  = smin(dCylA, dSphA, 0.0125);
  float dStrB  = smin(dCylB, dSphB, 0.0125);

  // C-infinity smooth drawn laboratory borosilicate capillary base-pair rod (zero smoothstep inflection kinks or pinched necks!)
  vec3  pLocal = vec3(lqK.x, ds, lqK.y);
  float hRung  = clamp(dot(pLocal - A3_CONST, AB_CONST) / AB_DOT, 0.0, 1.0);
  float dMid   = hRung - 0.50;
  float rRod   = 0.0138 + 0.0095 * (dMid * dMid);
  float dRod   = (length(pLocal - mix(A3_CONST, B3_CONST, hRung)) - rRod) * 0.92;

  // Clean precision-blown optical quartz hydrogen-bond central lens bead (C-infinity smooth ellipsoidal normal, zero wavy ripples!)
  vec3  qMid    = pLocal - MID3_C;
  float axDist  = dot(qMid, AB_DIR);
  float radDist = length(qMid - AB_DIR * axDist);
  float dCoup   = length(vec2(radDist, axDist * 0.84)) - 0.0222;
  float dRungU  = smin(dRod, dCoup, 0.0052);

  // Tight precision-fused glass weld fillet (0.0074 = ~60% tighter -> crisp blown-glass weld, zero melted-wax bloat or muddy color bleed!)
  float dBack    = min(dStrA, dStrB);
  float dAll     = smin(dBack, dRungU, 0.0074);

  float strandB  = smoothstep(-0.022, 0.022, dStrA - dStrB);
  float rungMask = smoothstep(-0.0068, 0.0068, dBack - dRungU);
  float coupMask = smoothstep(-0.0058, 0.0058, dRod - dCoup) * rungMask;
  float mCoord   = mix(strandB, hRung, rungMask);
  // Rock-solid parity selector: 0.0 = royal cobalt-sapphire rung (even k), 1.0 = diagnostic emerald-aqua rung (odd k)
  float rungAlt  = step(0.5, fract(k * 0.5 + 0.25));

  HitInfo hi;
  hi.d        = dAll * sp.lip;
  hi.mCoord   = mCoord;
  hi.rungMask = rungMask;
  hi.coupMask = coupMask;
  hi.rungAlt  = rungAlt;
  return hi;
}

// 4-tap tetrahedron normal + exact discrete SDF Laplacian curvature (zero extra SDF taps -> branch-free Toksvig AA!)
vec3 calcNormalAndCurvDNA(vec3 pL, float d0, float phase, out float curv) {
  const vec2 e = vec2(0.0014, -0.0014);
  float d1 = mapDNA(pL + e.xyy, phase).d;
  float d2 = mapDNA(pL + e.yyx, phase).d;
  float d3 = mapDNA(pL + e.yxy, phase).d;
  float d4 = mapDNA(pL + e.xxx, phase).d;
  curv     = clamp(abs(d1 + d2 + d3 + d4 - 4.0 * d0) / (4.0 * e.x * e.x), 0.0, 260.0);
  return normalize(e.xyy * d1 + e.yyx * d2 + e.yxy * d3 + e.xxx * d4);
}

// Fast 3-tap forward normal for secondary refracted rear-strand pass
vec3 calcNormalFast(vec3 pL, float d0, float phase) {
  const float eps = 0.0018;
  return normalize(vec3(
    mapDNA(pL + vec3(eps, 0.0, 0.0), phase).d - d0,
    mapDNA(pL + vec3(0.0, eps, 0.0), phase).d - d0,
    mapDNA(pL + vec3(0.0, 0.0, eps), phase).d - d0
  ));
}

float calcContactAO(vec3 pL, vec3 nL, float phase) {
  float s1 = 0.018;
  float s2 = 0.046;
  float ao = clamp((s1 - mapDNA(pL + nL * s1, phase).d) / s1, 0.0, 1.0) * 0.56
           + clamp((s2 - mapDNA(pL + nL * s2, phase).d) / s2, 0.0, 1.0) * 0.44;
  return clamp(1.0 - ao * 0.40, 0.60, 1.0);
}

// Zero-pow() Bright-Field Clinical Studio IBL with Real Dark Negative-Fill Flags & Razor-Sharp Strip-Light Specular Ribbons!
vec3 evalClinicalWhiteIBL(vec3 R, float coc, float aaRough, float phase, out vec3 directSpec) {
  float blur   = clamp(aaRough + coc * 0.36, 0.016, 0.88);
  float cocAtt = 1.0 / (1.0 + 2.4 * coc * coc);
  float sP     = sin(phase);
  float cP     = cos(phase);

  // Authentic bright-field glassware studio environment: luminous pure white overhead dome + REAL DARK NEGATIVE-FILL FLAGS
  // on both oblique studio flanks (defines crisp dark sapphire-slate refractive meniscus lines on crystal glass!)
  float domeUp   = smoothstep(-0.55, 0.68, R.y);
  vec3  domeEnv  = mix(vec3(0.65, 0.92, 1.28), vec3(2.50, 2.60, 2.74), domeUp);
  float sideFlag = exp(-((abs(R.x) - 0.72) / 0.28) * ((abs(R.x) - 0.72) / 0.28)) * smoothstep(0.62, -0.35, R.y);
  float botFlag  = smoothstep(-0.18, -0.78, R.y) * 0.55;
  domeEnv        = mix(domeEnv, vec3(0.008, 0.032, 0.095), clamp(sideFlag * (0.90 - 0.22 * blur) + botFlag * 0.45, 0.0, 0.92));

  vec3 spec = vec3(0.0);

  // Softbox 1: Razor-sharp overhead-left elongated clinical studio strip-light specular ribbon (1x synchronized glide!)
  vec3  L1 = normalize(vec3(-0.34 + 0.09 * cP, 0.64 + 0.06 * sP, -0.69));
  float d1 = dot(R, L1);
  if (d1 > 0.12) {
    vec3  u1    = normalize(cross(vec3(0.0, 0.0, -1.0), L1));
    vec3  v1    = cross(L1, u1);
    float du1   = max(abs(dot(R, u1)) - 0.40, 0.0);
    float dv1   = dot(R, v1);
    float w1    = 0.017 + 0.085 * blur;
    float l1    = 0.068 + 0.125 * blur;
    float norm1 = 0.017 / w1; // Energy-conserving Toksvig peak attenuation -> razor-sharp ribbon, zero 1px stipple!
    float g1    = exp(-(du1 * du1) / (l1 * l1) - (dv1 * dv1) / (w1 * w1)) * norm1 * cocAtt;
    float d1_2  = d1 * d1;
    float d1_4  = d1_2 * d1_2;
    float d1_8  = d1_4 * d1_4;
    float d1_16 = d1_8 * d1_8;
    float d1_32 = d1_16 * d1_16;
    float p1    = mix(d1_32 * d1_16, d1_8, blur) * (0.35 + 0.65 * norm1) * cocAtt;
    spec       += vec3(6.40, 6.55, 6.72) * (g1 * 2.55 + p1 * 0.55);
  }

  // Softbox 2: Crisp thin upper-right opposite strip catchlight (defines opposite curved borosilicate glass ridge!)
  vec3  L2 = normalize(vec3(0.68 - 0.07 * sP, 0.38 + 0.06 * cP, -0.62));
  float d2 = dot(R, L2);
  if (d2 > 0.14) {
    vec3  u2    = normalize(cross(vec3(0.0, 1.0, 0.0), L2));
    vec3  v2    = cross(L2, u2);
    float du2   = max(abs(dot(R, u2)) - 0.34, 0.0);
    float dv2   = dot(R, v2);
    float w2    = 0.015 + 0.078 * blur;
    float l2    = 0.062 + 0.120 * blur;
    float norm2 = 0.015 / w2;
    float g2    = exp(-(du2 * du2) / (l2 * l2) - (dv2 * dv2) / (w2 * w2)) * norm2 * cocAtt;
    spec       += vec3(5.20, 5.45, 5.72) * (g2 * 2.05);
  }

  // Softbox 3: Tight clean lower studio cyclorama bounce highlight (zero fuzzy underside airbrush wash!)
  vec3  L3    = normalize(vec3(-0.08, -0.68, -0.73));
  float d3    = max(dot(R, L3), 0.0);
  float d3_2  = d3 * d3;
  float d3_4  = d3_2 * d3_2;
  float d3_8  = d3_4 * d3_4;
  float d3_16 = d3_8 * d3_8;
  spec       += vec3(2.40, 2.70, 3.05) * (d3_16 * 0.65) * cocAtt;

  directSpec = spec;
  return domeEnv;
}

// TRUE BRIGHT-FIELD LABORATORY BOROSILICATE CRYSTAL GLASS SHADER (IOR 1.48, Bright Clear Core + Dark Negative-Fill Rim!)
// Luminous crystal-clear white-ice center transmission + saturated Beer-Lambert cobalt/emerald grazing meniscus walls +
// authentic dark negative-fill TIR refractive edge lines (ymin ~38-55) + razor-sharp studio strip-light specular ribbons!
vec3 shadeClinicalGlassDNA(vec3 posL, float posZ, vec3 rd, vec3 N, HitInfo hi, float curv, float ao, vec3 refrBg, float phase, bool isPrimary) {
  float s        = posL.x;
  float mB       = hi.mCoord;
  float rungMask = hi.rungMask;
  float coupMask = hi.coupMask;
  float rungAlt  = hi.rungAlt;

  // Authentic 100mm macro depth separation: razor-crisp zero-haze foreground turns (posZ <= 4.22 -> farT=0) vs depth-cued rear turns
  float farT     = clamp((posZ - 4.22) / 0.72, 0.0, 1.0);
  float coc      = farT * 0.52;

  // Saturated jewel Beer-Lambert optical absorption (concentrated strictly along grazing meniscus walls via (1-NdotV)^2.5!):
  // Backbone Strand A: Crystal-clear borosilicate glass with deep jewel sapphire optical walls
  vec3 absorbStrandA  = vec3(8.40, 2.05, 0.24);
  // Backbone Strand B: Crystal-clear borosilicate glass with crisp glacier-aqua optical walls
  vec3 absorbStrandB  = vec3(8.20, 1.05, 0.60);
  // Alternating Base-Pair Rung 0 (even k): Deep royal cobalt-sapphire optical crystal glass (zero violet drift!)
  vec3 absorbCobalt   = vec3(10.80, 2.20, 0.22);
  // Alternating Base-Pair Rung 1 (odd k): Rich diagnostic emerald-aqua optical crystal glass
  vec3 absorbEmerald  = vec3(10.60, 1.15, 1.88);
  // Central H-bond lens bead: Crystal-clear laboratory optical quartz glass
  vec3 absorbCoupler  = vec3(2.40, 1.45, 0.82);

  // Tight clean C1 material blend matching the precision 0.0074 smin weld (ZERO muddy cross-bleed!)
  float collarA    = smoothstep(0.11, 0.015, mB);
  float collarB    = smoothstep(0.89, 0.985, mB);
  float rungBodyW  = clamp(1.0 - collarA - collarB, 0.0, 1.0);
  vec3  backAbsorb = mix(absorbStrandA, absorbStrandB, mB);
  vec3  rungCore   = mix(absorbCobalt, absorbEmerald, rungAlt);
  vec3  rungTint   = rungCore * rungBodyW + absorbStrandA * collarA + absorbStrandB * collarB;
  vec3  rungAbsorb = mix(rungTint, absorbCoupler, coupMask * 0.86);
  vec3  absorb     = mix(backAbsorb, rungAbsorb, rungMask);

  // Internal jewel caustic glint along opposite curved glass meniscus (also derives negative-fill tint without extra registers!)
  vec3 caustStrandA = vec3(0.04, 0.56, 1.55);
  vec3 caustStrandB = vec3(0.03, 1.12, 1.32);
  vec3 caustCobalt  = vec3(0.04, 0.48, 1.70);
  vec3 caustEmerald = vec3(0.02, 1.22, 0.96);
  vec3 caustCoupler = vec3(0.88, 1.04, 1.22);
  vec3 backCaust    = mix(caustStrandA, caustStrandB, mB);
  vec3 rungCaust    = mix(mix(caustCobalt, caustEmerald, rungAlt) * rungBodyW + caustStrandA * collarA + caustStrandB * collarB, caustCoupler, coupMask * 0.86);
  vec3 caustTint    = mix(backCaust, rungCaust, rungMask);
  vec3 negFillTint  = caustTint * 0.046 + vec3(0.001, 0.002, 0.006);

  // Optical-grade polished borosilicate crystal glass (tight specular roughness 0.022-0.034 -> razor-crisp studio strip reflections!)
  float baseRough = 0.022 + rungMask * 0.006 + coupMask * 0.012;

  // Physical dielectric Schlick Fresnel (Borosilicate IOR 1.48, F0 = 0.038)
  vec3  V     = -rd;
  float NdotV = max(dot(N, V), 0.0);
  float omNV  = clamp(1.0 - NdotV, 0.0, 1.0);
  float om2   = omNV * omNV;
  float om4   = om2 * om2;
  float om5   = om4 * omNV;
  float om8   = om4 * om4;

  // Branch-free Analytical Curvature-Derivative Toksvig Specular-AA Roughness Floor
  float pxWorld = posZ / (CAM_F * uRes.x);
  float dNpx    = clamp(curv * pxWorld / max(NdotV, 0.16), 0.0, 0.65);
  float aaRough = sqrt(baseRough * baseRough + 1.10 * dNpx * dNpx);

  float schlick = 0.038 + 0.962 * om5;

  // TRUE BRIGHT-FIELD BOROSILICATE CRYSTAL GLASS OPTICAL PROFILE:
  // 1. Luminous crystal-clear white-ice core at normal incidence (NdotV -> 1: coreThick = 0.012 backbones, 0.038 rungs, 0.008 coupler)
  //    transmitting crisp bright studio cyclorama (#F4F8FD) & refracted rear strand directly through the center!
  // 2. Steep (1 - NdotV)^2.5 Beer-Lambert wall absorption concentrating saturated jewel cobalt/emerald strictly in grazing walls!
  // 3. Authentic bright-field dark negative-fill / TIR refractive edge band pulling ymin to ~38-55 deep jewel sapphire/emerald-slate!
  float om25         = om2 * sqrt(max(omNV, 0.0001));
  float wallMeniscus = om25 * smoothstep(0.010, 0.14, NdotV);
  float nearBoost    = 1.24 - 0.24 * farT;
  float coreThick    = mix(0.012, mix(0.038, 0.008, coupMask), rungMask);
  float wallGain     = mix(5.80, mix(6.80, 4.40, coupMask), rungMask);
  float thickPath    = coreThick + wallGain * wallMeniscus * nearBoost;
  vec3  beerTrans    = evalBeerLambert(thickPath, absorb);

  // Crisp bright-field studio negative-fill / TIR refractive edge line strictly along thin grazing meniscus rim!
  float tirEdge      = smoothstep(0.46, 0.14, NdotV) * smoothstep(0.012, 0.082, NdotV);
  float negStrength  = tirEdge * (0.88 - 0.22 * farT) * (isPrimary ? 1.0 : 0.72);

  // Subtle 1x + 3x longitudinal optical refraction travel along the rotating helix
  float lightWave    = 0.95 + 0.05 * sin(s * 2.40 - phase) + 0.03 * sin(s * 4.15 - phase * 3.0);

  // Crystal-clear bright-field transmission at center core -> deep jewel Beer-Lambert + negative-fill refractive edge at rim!
  vec3  transCore    = refrBg * beerTrans * (0.92 + 0.08 * ao) * lightWave;
  vec3  transCol     = mix(transCore, negFillTint * (0.70 + 0.30 * ao), negStrength);

  // Concentrated internal caustic jewel sheen along opposite curved meniscus wall
  vec3  Lcaust       = normalize(vec3(0.50, -0.58, -0.64));
  float ndlC         = max(dot(N, Lcaust), 0.0);
  float caustLobe    = (ndlC * ndlC * ndlC) * om25 * (1.0 - 0.35 * coc);
  vec3  caustGlow    = caustTint * caustLobe * (0.65 * (1.0 - 0.45 * tirEdge)) * lightWave;

  // Razor-sharp bright-field studio strip-light specular ribbons + dark negative-fill environment reflections
  vec3  R            = reflect(rd, N);
  vec3  directSpec   = vec3(0.0);
  vec3  domeRefl     = evalClinicalWhiteIBL(R, coc, aaRough, phase, directSpec);

  // Crisp directional thin white glass rim glint ONLY on overhead strip-lit outer silhouette (zero chalky uniform outline!)
  float rimLit       = smoothstep(-0.05, 0.68, dot(N, vec3(-0.34, 0.64, -0.69)));
  vec3  rimGlint     = vec3(1.20, 1.28, 1.36) * (om8 * 0.85 * rimLit) * (1.0 - 0.30 * farT);

  // Dark studio negative-fill blocks ambient diffuse dome wash inside the thin grazing TIR edge while strip-lights punch through!
  vec3  col          = transCol * (1.0 - 0.46 * schlick)
                     + domeRefl * (schlick * 0.56) * (1.0 - 0.72 * tirEdge)
                     + directSpec * mix(0.32, 1.00, schlick) * (0.86 + 0.14 * ao)
                     + caustGlow
                     + rimGlint;

  // Subtle depth-cued optical separation on receding rear turns (keeps foreground jewel-crisp with zero haze, gently softens rear strand!)
  vec3  aerialSky    = vec3(2.46, 2.64, 2.88);
  float aerialAmt    = isPrimary ? (farT * farT * 0.28) : (0.16 + farT * 0.18);
  col                = mix(col, aerialSky, aerialAmt);
  return col;
}

void main() {
  float py = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  px = vec2(gl_FragCoord.x, py);
  vec2  uv = (px - 0.5 * uRes) / uRes.x; // 9:16 vertical: uv.x in [-0.5, 0.5], uv.y in [-0.889, 0.889]

  float phase = uPhase;

  // O(1) oblique diagonal coordinate (~32 deg, raised +6.8% Y) matching helix axis for backlight & pre-cull
  vec2  dUv    = uv - vec2(0.005, -0.285);
  float sSc    = dot(dUv, vec2(0.84834, 0.52945));
  float pSc    = dot(dUv, vec2(-0.52945, 0.84834)) - 0.030 * sin(sSc * 1.9 + 0.42);
  vec2  spDiag = vec2(sSc, pSc);

  vec3 bgCol = evalClinicalWhiteStudio(uv, phase, spDiag);
  vec3 col   = bgCol;

  // bounded-corridor-sdf: Tight diagonal pre-cull + exact 3D curved ray-cylinder early-out (< 25% active pixels! Skips upper copy-space!)
  if (abs(pSc) < 0.285 && uv.y < 0.36) {
    vec3 rd  = normalize(vec3(uv.x, uv.y, CAM_F));
    vec3 rdL = vec3(dot(rd, E_S), dot(rd, E_U), dot(rd, E_V));

    // Zero-trig closest approach to straight oblique axis (u=0, v=0) eliminates non-corridor corners immediately
    float aAxis     = max(dot(rdL.yz, rdL.yz), 1e-5);
    float tEst0     = -dot(RO_L.yz, rdL.yz) / aAxis;
    vec2  closestYZ = RO_L.yz + rdL.yz * tEst0;

    if (tEst0 > 2.2 && dot(closestYZ, closestYZ) < 0.225) {
      float s0      = RO_L.x + rdL.x * tEst0;
      SpineInfo sp0 = evalDnaSpine(s0, phase);
      vec3  ps0     = vec3(s0, sp0.u, sp0.v);
      vec3  ts0     = normalize(vec3(1.0, sp0.du, sp0.dv));
      vec3  oc0     = RO_L - ps0;
      vec3  rdP0    = rdL - ts0 * dot(rdL, ts0);
      vec3  ocP0    = oc0 - ts0 * dot(oc0, ts0);
      float tEst1   = -dot(ocP0, rdP0) / max(dot(rdP0, rdP0), 1e-5);

      float s1      = RO_L.x + rdL.x * tEst1;
      SpineInfo sp1 = evalDnaSpine(s1, phase);
      vec3  ps      = vec3(s1, sp1.u, sp1.v);
      vec3  ts      = normalize(vec3(1.0, sp1.du, sp1.dv));
      vec3  oc      = RO_L - ps;
      vec3  rdP     = rdL - ts * dot(rdL, ts);
      vec3  ocP     = oc  - ts * dot(oc,  ts);

      float aC     = dot(rdP, rdP);
      float bC     = dot(ocP, rdP);
      float rBound = R_HELIX + 0.062; // 0.288 + 0.062 = 0.350 (clears rBead 0.0395 + gentle S-curve sagitta)
      float cC     = dot(ocP, ocP) - rBound * rBound;
      float disc   = bC * bC - aC * cC;

      if (disc > 0.0) {
        float sq   = sqrt(disc);
        float tRay = max(2.2, (-bC - sq) / aC);
        float tEnd = (-bC + sq) / aC;

        bool    hit  = false;
        HitInfo hRes;
        hRes.d        = 1e3;
        hRes.mCoord   = 0.0;
        hRes.rungMask = 0.0;
        hRes.coupMask = 0.0;
        hRes.rungAlt  = 0.0;

        float minD = 1e3;
        float minM = 0.0;
        float minR = 0.0;
        float minA = 0.0;
        float minZ = P_ORG.z;

        // Mandatory <=0.70 Lipschitz SDF safety factor + retreating-graze escape -> zero step exhaustion on end-on rungs!
        float prevD = 1e3;
        for (int i = 0; i < 128; i++) {
          vec3    posL = RO_L + rdL * tRay;
          HitInfo res  = mapDNA(posL, phase);
          if (res.d < minD) {
            minD = res.d;
            minM = res.mCoord;
            minR = res.rungMask;
            minA = res.rungAlt;
            minZ = P_ORG.z + posL.x * E_S.z + posL.y * E_U.z + posL.z * E_V.z;
          }
          float eps = 0.00048 + 0.00012 * max(0.0, tRay - 3.8);
          if (res.d < eps) {
            hit  = true;
            hRes = res;
            break;
          }
          float stepScale = (res.d > 0.05) ? 0.70 : 0.64;
          float minStep   = (res.d > prevD) ? 0.0055 : 0.0018;
          prevD           = res.d;
          tRay += max(res.d * stepScale, minStep);
          if (tRay > tEnd) break;
        }

        if (hit) {
          vec3  P1_L   = RO_L + rdL * tRay;
          float P1_Z   = P_ORG.z + P1_L.x * E_S.z + P1_L.y * E_U.z + P1_L.z * E_V.z;
          float curv1  = 0.0;
          vec3  N1_L   = calcNormalAndCurvDNA(P1_L, hRes.d, phase, curv1);
          float ao1    = calcContactAO(P1_L, N1_L, phase);
          vec3  N1_W   = normalize(N1_L.x * E_S + N1_L.y * E_U + N1_L.z * E_V);
          float NdotV1 = max(dot(N1_W, -rd), 0.0);

          // Borosilicate glass Snell refraction (IOR 1.48) + mandatory grazing-angle gate (ZERO vertical tearing streaks!)
          vec3  Tr_L     = refract(rdL, N1_L, 1.0 / 1.48);
          vec3  Tr_W     = normalize(Tr_L.x * E_S + Tr_L.y * E_U + Tr_L.z * E_V);
          float refrGate = smoothstep(0.16, 0.36, NdotV1);

          // Smoothly refracted bright studio cyclorama behind the glass (gated by refrGate for zero grazing discontinuity!)
          vec2  refrUv   = uv + (Tr_W.xy - rd.xy) * 0.24 * refrGate;
          vec3  refrBg   = evalClinicalWhiteStudio(refrUv, phase, spDiag);

          float t2Max = max(0.0, tEnd - tRay);
          if (NdotV1 > 0.22 && t2Max > 0.16 && dot(Tr_L, Tr_L) > 0.01) {
            vec3  P1_off = P1_L - N1_L * 0.006;
            float t2     = 0.072;
            bool  exited = false;
            for (int j = 0; j < 11; j++) {
              if (t2 > t2Max) break;
              vec3    P2_L = P1_off + Tr_L * t2;
              HitInfo res2 = mapDNA(P2_L, phase);
              // Strict post-exit clearance (> 0.044 clears front tube & phosphate node completely!)
              if (res2.d > 0.044) exited = true;
              if (exited && t2 > 0.14 && res2.d < 0.0032) {
                vec3 N2_L = calcNormalFast(P2_L, res2.d, phase);
                if (dot(N2_L, -Tr_L) > 0.15) {
                  float P2_Z  = P_ORG.z + P2_L.x * E_S.z + P2_L.y * E_U.z + P2_L.z * E_V.z;
                  vec3  N2_W  = normalize(N2_L.x * E_S + N2_L.y * E_U + N2_L.z * E_V);
                  float curv2 = 38.0 + 55.0 * res2.coupMask;
                  vec3  backC = shadeClinicalGlassDNA(P2_L, P2_Z, Tr_W, N2_W, res2, curv2, 0.90, refrBg, phase, false);
                  refrBg      = mix(refrBg, backC, 0.94 * refrGate);
                }
                break;
              }
              t2 += max(abs(res2.d) * 0.68, 0.015);
            }
          }

          vec3 glassCol = shadeClinicalGlassDNA(P1_L, P1_Z, rd, N1_W, hRes, curv1, ao1, refrBg, phase, true);

          // Blend sub-pixel extreme grazing edge against refrBg (NOT bgCol -> ZERO bright occlusion halo at strand crossovers!)
          float edgeAA = smoothstep(0.005, 0.065, NdotV1);
          col          = mix(refrBg, glassCol, mix(0.84, 1.0, edgeAA));
        } else {
          // Exact 1.65px sub-pixel analytic outer silhouette feather into bright clinical white (matches dark negative-fill rim!)
          float pxWorld = minZ / (CAM_F * uRes.x);
          float aaBand  = pxWorld * 1.65;
          if (minD < aaBand) {
            float cov     = smoothstep(aaBand, 0.0, minD);
            vec3  strRim  = mix(vec3(0.45, 0.78, 1.48), vec3(0.38, 1.05, 1.32), minM);
            vec3  rungRim = mix(vec3(0.35, 0.68, 1.52), vec3(0.28, 1.10, 1.02), minA);
            vec3  rimTint = mix(strRim, rungRim, minR);
            col           = mix(bgCol, mix(bgCol, rimTint, 0.68), cov);
          }
        }
      }
    }
  }

  fragColor = vec4(applyClinicalDaylightDither(col, px), 1.0);
}
`
);
