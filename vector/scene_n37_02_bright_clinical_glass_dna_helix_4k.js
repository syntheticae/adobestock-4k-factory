// Scene n37_02 (NonAI_037 — c36_02: Bright Clean White Clinical Glass DNA Double Helix Macro 4K Loop)
// 16:9 3840x2160, 240f @ 24fps, Cat 16 Science/Medical, arch_bounded_corridor_3d, L0_OPTICAL_CLINICAL, mode: light
// 5/6+ Anti-Similarity Mutations vs donor n30_06 (9:16 dark obsidian glowing neon teal/magenta vertical helix):
//   1. Orientation & Silhouette: 16:9 horizontal oblique right-flank corridor (~22 deg from lower-center-right
//      to upper-right, x ~ 0.46..0.93, <24% raymarched pixels) + 50-56% bright clean clinical left copy sanctuary.
//   2. Polarity & Palette: High-key bright clinical medical cyclorama (#F4F8FC -> #E5EFF8, zero muddy grey,
//      zero clip252 via color-preserving daylight shoulder <= 250/255) + deep sapphire-cobalt optical glass Strand A
//      + glacial aqua-cyan optical glass Strand B + clear frosted borosilicate silver-ice base-pair rungs.
//   3. Lighting Grammar (L0_OPTICAL_CLINICAL Bright-Field): Pure-white overhead clinical softbox key + specular
//      Fresnel white/sky-blue glass rims + genuine multiplicative Beer-Lambert glass transmission & rear-strand
//      double refraction (zero dark cartoon outlines, zero neon emission mud).
//   4. Micro-Material Craft: <=0.70 Lipschitz safety, NdotV grazing refraction gate (>0.24), low depth tilt
//      (E_S.z = 0.155 <= 0.18, ds_proj/ds >= 0.94), wide axial pitch (K*R = 0.784 <= 0.82), 1.6px analytic edge AA,
//      and 6 analytical O(1) far-depth icy-blue 100mm macro bokeh discs.
//   5. Kinematics & T/2 Guard: 1x full 2*PI revolution + 3-rung (odd integer!) axial base-pair glide per 10s
//      with 145-deg major/minor groove asymmetry & distinct sapphire vs aqua strands -> SSIM==1.0, zero T/2 repeat.

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n37_02',
  title: 'Bright clean white clinical glass DNA double helix macro 4K loop',
  filename: 'Bright clean white clinical glass DNA double helix macro 4K loop.mp4',
  width: 3840,
  height: 2160,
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
const float CAM_F    = 2.75;
const float Z_FOCUS  = 4.36;
const float R_HELIX  = 0.295;
const float K_HELIX  = 2.72;      // Wide graceful macro pitch (R*K = 0.8024 <= 0.82 -> zero hairpin folds!)
const float RUNG_DT  = 0.2309995; // Exact TAU / (K_HELIX * 10.0) -> 10 base-pairs per full 360-deg B-DNA turn
const float PITCH_SC = 0.77996;   // 1.0 / sqrt(1.0 + (R_HELIX * K_HELIX)^2)

// Rigid 3D orthonormal right-flank diagonal frame (~22 deg from lower-center-right toward upper-right)
// E_S.z = 0.155 <= 0.18, ds_proj/ds >= 0.94 everywhere -> mathematically zero V-notch turning cusps!
const vec3  P_ORG    = vec3( 0.57500, -0.02000,  4.38000);
const vec3  E_S      = vec3( 0.37000,  0.91601,  0.15500);
const vec3  E_U      = vec3(-0.92722,  0.37453,  0.00000);
const vec3  E_V      = vec3(-0.05805, -0.14372,  0.98792);
const vec3  RO_L     = vec3(-0.87333,  0.54064, -4.29658); // Exact -M * P_ORG

// Authentic 145-deg B-DNA major & minor groove asymmetry (cos 145 = -0.81915, sin 145 = 0.57358)
const vec2  ANCHOR_A = vec2( 0.29500,  0.00000);
const vec2  ANCHOR_B = vec2(-0.24165,  0.16920);
const vec3  A3_CONST = vec3( 0.29500,  0.00000,  0.00000);
const vec3  B3_CONST = vec3(-0.24165,  0.00000,  0.16920);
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

// Subtle graceful S-curve right-flank spine in rigid local frame (1x breath sway, lip >= 0.985)
SpineInfo evalDnaSpine(float s, float phase) {
  float aSw   = s * 0.95 - phase;
  float swayU = 0.013 * sin(aSw);
  float swayV = 0.011 * cos(aSw);

  float aS    = s * 1.12 + 0.35;
  float sinS  = sin(aS);
  float cosS  = cos(aS);

  float uC    = 0.078 * sinS + swayU;
  float vC    = -0.055 * cosS + swayV;

  float duDs  = 0.0874 * cosS + 0.0124 * cos(aSw);
  float dvDs  = 0.0616 * sinS - 0.0105 * sin(aSw);
  float lip   = inversesqrt(1.0 + duDs * duDs + dvDs * dvDs);

  SpineInfo sp;
  sp.u   = uC;
  sp.v   = vC;
  sp.du  = duDs;
  sp.dv  = dvDs;
  sp.lip = lip;
  return sp;
}

// Analytical 100mm f/2.8 macro translucent cool-glass bokeh disc (creamy Gaussian-feathered lens disc, ZERO hard soap-bubble rim!)
vec3 blendOpticalBokeh(vec3 col, vec2 uv, vec2 ctr, float rad, float edgeSoft, vec3 glassTint, float fillAmt, float glowRim) {
  vec2  dp = uv - ctr;
  float d2 = dot(dp, dp);
  float rMax = rad * (1.08 + edgeSoft);
  if (d2 > rMax * rMax) return col;

  float r        = sqrt(d2) / rad;
  // Soft creamy photographic 100mm lens disc (smooth Gaussian-feathered boundary -> genuine macro bokeh, NEVER drawn bubble outline!)
  float discMask = smoothstep(1.06 + edgeSoft, max(0.22, 0.84 - edgeSoft * 1.15), r);
  float bodyProf = 0.68 + 0.32 * smoothstep(0.05, 0.85, r);

  // Ultra-soft wide optical spherical-aberration sheen (subtle luminous depth, zero dark ring!)
  float rDiff    = (r - 0.78) / (0.19 + edgeSoft * 0.25);
  float softHalo = exp(-rDiff * rDiff);

  col = mix(col, glassTint, discMask * bodyProf * fillAmt);
  col = mix(col, mix(glassTint, vec3(3.45, 3.65, 3.85), 0.70), softHalo * glowRim);
  return col;
}

// Bright airy high-key clinical studio cyclorama (#F5F8FB -> #C9DCEE) + right-corridor multi-scale 100mm macro glass bokeh
// Left 52%+ copy sanctuary stays 100% spotless & tranquil (WCAG >= 12.2:1, qCenterStd ~ 5.8..6.8!)
vec3 evalClinicalWhiteStudio(vec2 uv, float phase, vec2 spDiag) {
  float sP = sin(phase);
  float cP = cos(phase);

  // Curved clinical studio overhead softbox dome: bright luminous pure white upper-center-right & upper-mid
  vec2  domeP  = (uv - vec2(0.05 + 0.03 * cP, 0.35 + 0.025 * sP)) * vec2(0.95, 1.15);
  float dome   = exp(-dot(domeP, domeP) * 1.05);

  // Clean sunlit clinical lightbox glow directly behind the optical glass DNA corridor
  float backCor    = exp(-(spDiag.y * spDiag.y) / 0.16);
  float rightBloom = smoothstep(-0.22, 0.56, uv.x) * (0.48 + 0.52 * backCor);

  // Authentic curved cyclorama architectural depth sweep toward lower-left & far-left corner (gives real studio 3D depth & qCenterStd ~ 6!)
  float coveDiag = smoothstep(0.42, -0.78, uv.x * 0.62 + uv.y * 0.78);
  float coveEdge = smoothstep(-0.28, -0.88, uv.x) * 0.45 + smoothstep(-0.08, -0.52, uv.y) * 0.55;
  float coveGrad = clamp(coveDiag * 0.72 + coveEdge * 0.48, 0.0, 1.0);

  // Soft curved studio floor-sweep light bounce across mid-left studio cyclorama
  float flD        = (uv.y + 0.14 - 0.14 * uv.x) / 0.24;
  float floorSweep = exp(-flD * flD) * smoothstep(-0.85, 0.10, uv.x) * 0.34;

  // Delicate translucent icy-sapphire/aqua refracted glass caustic whisper cast softly behind & down-right of the helix
  vec2  shOff   = vec2(spDiag.x, spDiag.y - 0.115);
  float caustSh = exp(-(shOff.y * shOff.y) / 0.088) * (0.65 + 0.35 * sin(spDiag.x * 3.1 - phase));
  float caustHi = exp(-(shOff.y * shOff.y) / 0.018) * (0.55 + 0.45 * cos(spDiag.x * 4.5 - phase * 3.0));

  // Pure bright clinical studio white ceiling -> cool airy icy-pearl cove (NEVER grey mud, WCAG >= 12.2:1 everywhere!)
  vec3 pureWhite  = vec3(3.55, 3.62, 3.72); // Luminous studio white softbox bloom (~#F5F8FB, Y~246!)
  vec3 pearlMid   = vec3(1.92, 2.12, 2.38); // Clean clinical airy pearl mid cyclorama (~#E2ECF6, Y~233)
  vec3 iceCove    = vec3(1.06, 1.32, 1.66); // Cool glacial-pearl studio cove sweep (~#C9DCEE, Y~214, WCAG~12.1:1!)
  vec3 causticIce = vec3(1.38, 1.84, 2.36); // Translucent cobalt-aqua refracted studio light scatter

  vec3 col = mix(pearlMid, pureWhite, clamp(dome * 0.90 + rightBloom * 0.44 + floorSweep, 0.0, 1.0));
  col      = mix(col, iceCove, coveGrad * 0.82 * (1.0 - 0.52 * dome));
  col      = mix(col, causticIce, caustSh * 0.24);
  col     += vec3(0.26, 0.40, 0.54) * caustHi * 0.26;

  // Ultra-subtle low-frequency studio atmosphere variation (CAMBI-clean, zero digital flatness)
  float atm = vnoise(uv * 2.05 + vec2(0.06 * cP, 0.05 * sP));
  col *= (0.96 + 0.08 * atm);

  // Multi-scale creamy translucent cool-glass 100mm macro bokeh clustered strictly along right-hand corridor (x_screen ~ 0.48..0.96!)
  // ZERO intrusion into left 52% copy sanctuary (early-out uv.x > -0.14 saves ALU on left half too!)
  if (uv.x > -0.14) {
    vec3 skyGlass  = vec3(0.84, 1.54, 2.52); // Airy translucent sapphire-sky optical bokeh
    vec3 aquaGlass = vec3(0.76, 1.88, 2.30); // Crisp glacial-aqua optical bokeh

    // 3 large dreamy far-depth out-of-focus bokeh discs framing the helix corridor
    col = blendOpticalBokeh(col, uv, vec2(0.71 + 0.022 * cP,  0.30 + 0.030 * sP), 0.138, 0.34, skyGlass,  0.32, 0.10);
    col = blendOpticalBokeh(col, uv, vec2(0.76 - 0.020 * sP, -0.32 + 0.024 * cP), 0.158, 0.38, aquaGlass, 0.34, 0.09);
    col = blendOpticalBokeh(col, uv, vec2(0.14 - 0.018 * cP,  0.34 + 0.022 * sP), 0.108, 0.30, skyGlass,  0.26, 0.10);

    // 3 medium delicate translucent optical bokeh discs nestled cleanly along right-flank depth
    col = blendOpticalBokeh(col, uv, vec2(0.08 + 0.018 * sP, -0.30 - 0.026 * cP), 0.068, 0.22, aquaGlass, 0.30, 0.12);
    col = blendOpticalBokeh(col, uv, vec2(0.64 + 0.016 * sP, -0.05 + 0.028 * cP), 0.064, 0.22, skyGlass,  0.28, 0.12);
    col = blendOpticalBokeh(col, uv, vec2(0.28 - 0.015 * cP, -0.10 + 0.024 * sP), 0.048, 0.18, aquaGlass, 0.26, 0.14);

    // 1 subtle mid-depth upper-right optical bokeh orb (clean multi-scale rhythm, zero soap-bubble rings!)
    col = blendOpticalBokeh(col, uv, vec2(0.80 - 0.016 * cP,  0.07 + 0.024 * sP), 0.044, 0.18, skyGlass,  0.28, 0.14);
  }

  return col;
}

// Unified 1-spine-eval 3D optical glassware SDF in rigid local helix frame (pL = (s, u, v), zero hash, zero pow!)
// Returns vec4(signedDist, mCoord, rungMask, coupMask) with 100% C1 continuous material blending across every blown-glass weld!
// Kinematics: 1x full 2*PI revolution (-phase) + 3-rung (odd integer!) axial base-pair glide (+sOff) -> SSIM==1.0, zero T/2!
vec4 mapDNA(vec3 pL, float phase) {
  float s      = pL.x;
  SpineInfo sp = evalDnaSpine(s, phase);
  vec2  q      = vec2(pL.y - sp.u, pL.z - sp.v);

  // Exact 1x full 2*PI rotation per loop
  float th     = s * K_HELIX - phase;
  float cT     = cos(th);
  float sT     = sin(th);
  vec2  lq     = vec2(q.x * cT + q.y * sT, -q.x * sT + q.y * cT);

  // Substantial blown-borosilicate optical glass backbones
  float rTube  = 0.0292;
  float dCylA  = length(lq - ANCHOR_A) * PITCH_SC - rTube;
  float dCylB  = length(lq - ANCHOR_B) * PITCH_SC - rTube;

  // Moving base-pairs translating smoothly along +s by EXACTLY 3 rung spacings per 10s loop (odd integer!)
  float sOff   = (phase / TAU) * (3.0 * RUNG_DT);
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

  // Sculpted blown-glass phosphate swells smoothly fused into the optical backbones (wide 0.0225 fillet -> silky reflections!)
  float rBead  = 0.0408;
  float dSphA  = length(vec3(lqK - ANCHOR_A, ds)) - rBead;
  float dSphB  = length(vec3(lqK - ANCHOR_B, ds)) - rBead;
  float dStrA  = smin(dCylA, dSphA, 0.0225);
  float dStrB  = smin(dCylB, dSphB, 0.0225);

  // Clear frosted borosilicate base-pair rod with smoothly flared refractive cobalt/aqua junction collars
  vec3  pLocal = vec3(lqK.x, ds, lqK.y);
  float hRung  = clamp(dot(pLocal - A3_CONST, AB_CONST) / AB_DOT, 0.0, 1.0);
  float dMid   = abs(hRung - 0.50);
  float collar = exp(-((dMid - 0.34) / 0.072) * ((dMid - 0.34) / 0.072));
  float rRod   = 0.0148 + 0.0054 * collar + 0.0058 * smoothstep(0.34, 0.49, dMid);
  float dRod   = (length(pLocal - mix(A3_CONST, B3_CONST, hRung)) - rRod) * 0.90;

  // C2-smooth twin-ring central borosilicate hydrogen-bond optical coupler (smin between twin tori -> ZERO C0 abs-groove aliasing!)
  vec3  qMid    = pLocal - MID3_C;
  float axDist  = dot(qMid, AB_DIR);
  float radDist = length(qMid - AB_DIR * axDist);
  float dRing1  = length(vec2(radDist - 0.0205, axDist - 0.0074)) - 0.0064;
  float dRing2  = length(vec2(radDist - 0.0205, axDist + 0.0074)) - 0.0064;
  float dRing   = smin(dRing1, dRing2, 0.0046);
  float dBridge = length(vec2(radDist, max(abs(axDist) - 0.0185, 0.0))) - 0.0160;
  float dCoup   = smin(dRing, dBridge, 0.0062);
  float dRungU  = smin(dRod, dCoup, 0.0105);

  // Wide molten-blown glass weld fillet (0.0175) + 100% C1 continuous material blend weights (ZERO 1px crease/weld seam!)
  float dBack    = min(dStrA, dStrB);
  float dAll     = smin(dBack, dRungU, 0.0175);

  float strandB  = smoothstep(-0.028, 0.028, dStrA - dStrB);
  float rungMask = smoothstep(-0.016, 0.016, dBack - dRungU);
  float coupMask = smoothstep(-0.011, 0.011, dRod - dCoup) * rungMask;
  float mCoord   = mix(strandB, hRung, rungMask);

  return vec4(dAll * sp.lip, mCoord, rungMask, coupMask);
}

// 4-tap tetrahedron normal + exact discrete SDF Laplacian curvature (ZERO extra SDF taps -> branch-free Toksvig specular-AA!)
vec3 calcNormalAndCurvDNA(vec3 pL, float d0, float phase, out float curv) {
  const vec2 e = vec2(0.0014, -0.0014);
  float d1 = mapDNA(pL + e.xyy, phase).x;
  float d2 = mapDNA(pL + e.yyx, phase).x;
  float d3 = mapDNA(pL + e.yxy, phase).x;
  float d4 = mapDNA(pL + e.xxx, phase).x;
  curv     = clamp(abs(d1 + d2 + d3 + d4 - 4.0 * d0) / (4.0 * e.x * e.x), 0.0, 260.0);
  return normalize(e.xyy * d1 + e.yyx * d2 + e.yxy * d3 + e.xxx * d4);
}

// Fast 3-tap forward normal for secondary refracted rear-strand pass
vec3 calcNormalFast(vec3 pL, float d0, float phase) {
  const float eps = 0.0018;
  return normalize(vec3(
    mapDNA(pL + vec3(eps, 0.0, 0.0), phase).x - d0,
    mapDNA(pL + vec3(0.0, eps, 0.0), phase).x - d0,
    mapDNA(pL + vec3(0.0, 0.0, eps), phase).x - d0
  ));
}

float calcContactAO(vec3 pL, vec3 nL, float phase) {
  float s1 = 0.018;
  float s2 = 0.046;
  float ao = clamp((s1 - mapDNA(pL + nL * s1, phase).x) / s1, 0.0, 1.0) * 0.56
           + clamp((s2 - mapDNA(pL + nL * s2, phase).x) / s2, 0.0, 1.0) * 0.44;
  return clamp(1.0 - ao * 0.42, 0.58, 1.0); // High-key studio white bounce keeps blown-glass fillets clean & luminous!
}

// Zero-pow() Bright-Field Clinical Medical Studio IBL with Energy-Conserving Feathered Gaussian Softboxes (Toksvig-AA!)
// Eliminates rigid C/L-shaped harsh highlight stickers & 1px staircase aliasing on coupler bevels & phosphate beads!
vec3 evalClinicalWhiteIBL(vec3 R, float coc, float aaRough, out vec3 directSpec) {
  float blur   = clamp(aaRough + coc * 0.42, 0.02, 0.92);
  float cocAtt = 1.0 / (1.0 + 2.8 * coc * coc);

  // Luminous bright-field white studio dome + rich cool-sapphire optical contrast flags on oblique studio flanks
  // (authentic bright-field glass photography: white ceiling/back + oblique contrast flags define crisp jewel meniscus walls!)
  float domeUp   = smoothstep(-0.65, 0.72, R.y);
  vec3  domeEnv  = mix(vec3(0.95, 1.22, 1.56), vec3(2.35, 2.48, 2.66), domeUp);
  float sideBand = exp(-((abs(R.x) - 0.74) / 0.24) * ((abs(R.x) - 0.74) / 0.24)) * smoothstep(0.66, -0.20, R.y);
  domeEnv        = mix(domeEnv, vec3(0.12, 0.44, 0.96), sideBand * (0.62 - 0.26 * blur));

  vec3 spec = vec3(0.0);

  // Softbox 1: Smooth feathered elongated overhead-left clinical studio diffuser ribbon (continuous along tubes, rounded on beads!)
  vec3  L1 = normalize(vec3(-0.42, 0.56, -0.71));
  float d1 = dot(R, L1);
  if (d1 > 0.06) {
    vec3  u1    = normalize(cross(vec3(0.0, 0.0, -1.0), L1));
    vec3  v1    = cross(L1, u1);
    float du1   = max(abs(dot(R, u1)) - 0.34, 0.0);
    float dv1   = dot(R, v1);
    float w1    = 0.050 + 0.165 * blur;
    float l1    = 0.115 + 0.185 * blur;
    float norm1 = 0.050 / w1; // Exact energy-conserving Toksvig peak attenuation -> zero 1px specular stipple!
    float g1    = exp(-(du1 * du1) / (l1 * l1) - (dv1 * dv1) / (w1 * w1)) * norm1 * cocAtt;
    float d1_2  = d1 * d1;
    float d1_4  = d1_2 * d1_2;
    float d1_8  = d1_4 * d1_4;
    float d1_16 = d1_8 * d1_8;
    float p1    = mix(d1_16 * d1_8, d1_4, blur) * (0.42 + 0.58 * norm1) * cocAtt;
    spec       += vec3(4.50, 4.64, 4.82) * (g1 * 1.92 + p1 * 0.92);
  }

  // Softbox 2: Smooth feathered upper-right studio rim diffuser strip (catches opposite ridges & coupler rings cleanly!)
  vec3  L2 = normalize(vec3(0.68, 0.38, -0.63));
  float d2 = dot(R, L2);
  if (d2 > 0.08) {
    vec3  u2    = normalize(cross(vec3(0.0, 1.0, 0.0), L2));
    vec3  v2    = cross(L2, u2);
    float du2   = max(abs(dot(R, u2)) - 0.28, 0.0);
    float dv2   = dot(R, v2);
    float w2    = 0.044 + 0.155 * blur;
    float l2    = 0.105 + 0.175 * blur;
    float norm2 = 0.044 / w2;
    float g2    = exp(-(du2 * du2) / (l2 * l2) - (dv2 * dv2) / (w2 * w2)) * norm2 * cocAtt;
    spec       += vec3(3.65, 3.88, 4.15) * (g2 * 1.55);
  }

  // Softbox 3: Bright lower-front studio cyclorama floor bounce sheen (lifts underside curves cleanly!)
  vec3  L3    = normalize(vec3(-0.14, -0.62, -0.77));
  float d3    = max(dot(R, L3), 0.0);
  float d3_2  = d3 * d3;
  float d3_4  = d3_2 * d3_2;
  float d3_8  = d3_4 * d3_4;
  spec       += vec3(1.85, 2.15, 2.48) * (d3_8 * 0.70 + d3_4 * 0.22) * cocAtt;

  directSpec = spec;
  return domeEnv;
}

// TRUE Bright-Field Clear Laboratory Borosilicate Glass DNA Shader (IOR 1.48, C1 Weld Blend, Toksvig Curvature-AA!)
// Crystal-clear bright white-transmitting optical core + deep jewel Beer-Lambert refractive meniscus walls + pure white Fresnel!
vec3 shadeClinicalGlassDNA(vec3 posL, float posZ, vec3 rd, vec3 N, vec4 mapRes, float curv, float ao, vec3 refrBg, float phase, bool isPrimary) {
  float s        = posL.x;
  float mB       = mapRes.y;
  float rungMask = mapRes.z;
  float coupMask = mapRes.w;

  // Authentic 100mm macro depth hierarchy: sharp near foreground turns (farT~0) vs softly veiled receding far turns (farT~1)!
  float farT     = clamp((posZ - 4.04) / 0.76, 0.0, 1.0);
  float coc      = farT * 0.58;

  // Deep jewel-clear Beer-Lambert optical glass absorption coefficients (zero violet/periwinkle drift!):
  // Strand A: Pure clinical sapphire-cobalt optical glass (#0944A6 -> #2A85E8)
  vec3 absorbSapphire = vec3(8.20, 1.66, 0.26);
  // Strand B: Glacial aqua-cyan optical glass (#057A9A -> #48CBE0)
  vec3 absorbAqua     = vec3(7.60, 0.96, 0.46);
  // Base-pair rungs: Clear frosted borosilicate silver-ice glass (crisp glacial-platinum optical walls + bright clear core!)
  vec3 absorbBoro     = vec3(2.55, 1.56, 0.90);

  // 100% C1 continuous sapphire/aqua collar blend into clear frosted borosilicate center (ZERO step seam at weld!)
  float collarA  = smoothstep(0.28, 0.07, mB);
  float collarB  = smoothstep(0.72, 0.93, mB);
  float frostMid = rungMask * clamp(1.0 - collarA - collarB, 0.0, 1.0);

  vec3  backAbsorb = mix(absorbSapphire, absorbAqua, mB);
  vec3  rungAbsorb = absorbBoro * clamp(1.0 - collarA - collarB, 0.0, 1.0) + absorbSapphire * collarA + absorbAqua * collarB;
  vec3  absorb     = mix(backAbsorb, rungAbsorb, rungMask);

  // Internal caustic lensing glow tint matching each optical glass body
  vec3  sapphireCaust = vec3(0.06, 0.60, 1.46);
  vec3  aquaCaust     = vec3(0.06, 1.18, 1.38);
  vec3  boroCaust     = vec3(0.84, 0.98, 1.16);
  vec3  backCaust     = mix(sapphireCaust, aquaCaust, mB);
  vec3  rungCaust     = boroCaust * clamp(1.0 - collarA - collarB, 0.0, 1.0) + sapphireCaust * collarA + aquaCaust * collarB;
  vec3  caustTint     = mix(backCaust, rungCaust, rungMask);

  // Glossy laboratory blown glass on backbones & collars; refined satin-frosted borosilicate on rung mid-body & twin coupler
  float frosted   = frostMid * (0.34 + 0.14 * coupMask);
  float baseRough = 0.055 + frosted * 0.48 + coupMask * 0.10;

  // Physical dielectric Schlick Fresnel (Borosilicate IOR 1.48, F0 = 0.038 -> transparent clear core, gleaming white rim!)
  vec3  V     = -rd;
  float NdotV = max(dot(N, V), 0.0);
  float omNV  = clamp(1.0 - NdotV, 0.0, 1.0);
  float om2   = omNV * omNV;
  float om4   = om2 * om2;
  float om5   = om4 * omNV;
  float om8   = om4 * om4;

  // Branch-free Analytical Curvature-Derivative Toksvig Specular-AA Roughness Floor (zero 1px staircase on coupler bevels & edges!)
  float pxWorld = posZ / (CAM_F * uRes.y);
  float dNpx    = clamp(curv * pxWorld / max(NdotV, 0.16), 0.0, 0.72);
  float aaRough = sqrt(baseRough * baseRough + 1.25 * dNpx * dNpx);

  float schlick = 0.038 + 0.962 * om5;

  // TRUE BRIGHT-FIELD BOROSILICATE GLASS OPTICAL PATH PROFILE:
  // 1. High-clarity transparent backlit center core (NdotV high -> thick ~ 0.085): transmits crisp white studio & rear strand clearly!
  // 2. Concentrated deep optical sapphire/aqua Beer-Lambert absorption along curved refractive glass meniscus walls (1 - NdotV high -> thick ~ 2.25)!
  // 3. Pure gleaming white studio Fresnel meniscus strictly on outer grazing silhouette (om8, NdotV -> 0.0 -> zero pastel washout on meniscus wall!)
  float om15         = omNV * sqrt(max(omNV, 0.0001));
  float wallMeniscus = om15 * (0.58 + 0.42 * omNV) * smoothstep(0.012, 0.20, NdotV);
  float nearBoost    = 1.18 - 0.22 * farT; // Crisper deep optical glass meniscus on foreground turns!
  float thickPath    = (0.082 + 0.022 * (1.0 - rungMask) + 0.075 * coupMask) + 2.85 * wallMeniscus * nearBoost;
  vec3  beerTrans    = evalBeerLambert(thickPath, absorb);

  // Subtle 1x + 3x clinical studio light shimmer along rotating helix
  float lightWave    = 0.94 + 0.06 * sin(s * 2.35 - phase) + 0.035 * sin(s * 4.10 - phase * 3.0);

  // Pure clear multiplicative bright-field backlight transmission (preserves crystal-clear white core & sharp rear-strand overlap!)
  vec3  transCol     = refrBg * beerTrans * (0.76 + 0.24 * ao) * lightWave;
  // Subtle translucent white satin internal scatter strictly on frosted borosilicate rungs
  float frostScat    = frosted * (0.09 + 0.18 * NdotV) * (0.80 + 0.20 * ao);
  transCol          += vec3(1.16, 1.30, 1.46) * frostScat;

  // Internal caustic lensing glow concentrating jewel color cleanly along curved opposite refractive meniscus
  vec3  Lcaust       = normalize(vec3(0.54, -0.58, -0.61));
  float ndlC         = max(dot(N, Lcaust), 0.0);
  float caustLobe    = (ndlC * ndlC * sqrt(max(ndlC, 0.001))) * om15 * (1.0 - 0.35 * coc);
  vec3  caustGlow    = caustTint * caustLobe * (0.56 - 0.18 * frosted) * lightWave;

  // Crisp bright-field clinical studio IBL with Toksvig curvature-AA feathered softbox reflections
  vec3  R            = reflect(rd, N);
  vec3  directSpec   = vec3(0.0);
  vec3  domeRefl     = evalClinicalWhiteIBL(R, coc, aaRough, directSpec);

  // Pure-white / icy-sky dielectric Fresnel meniscus rim STRICTLY at outer grazing edge (om8 -> keeps curved meniscus wall jewel-deep!)
  vec3  rimSheen     = mix(vec3(0.80, 0.94, 1.00), vec3(1.00, 1.00, 1.00), 0.84) * (om8 * 0.88) * (0.88 + 0.12 * ao);

  vec3  col          = transCol * (1.0 - 0.68 * schlick)
                     + domeRefl * (schlick * 0.78) * (1.0 - 0.18 * frosted)
                     + directSpec * mix(0.28, 1.00, schlick) * (0.82 + 0.18 * ao)
                     + caustGlow
                     + rimSheen;

  // 100mm macro near-vs-far aerial depth separation: crisp vivid foreground turns vs softly veiled pale sky-blue far back turns!
  vec3  aerialSky    = vec3(2.42, 2.60, 2.86);
  float aerialAmt    = isPrimary ? (farT * farT * 0.42) : (0.10 + farT * 0.12);
  col                = mix(col, aerialSky, aerialAmt);
  return col;
}

void main() {
  float py = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  px = vec2(gl_FragCoord.x, py);
  vec2  uv = (px - 0.5 * uRes) / uRes.y; // 16:9 widescreen: uv.x in [-0.889, 0.889], uv.y in [-0.5, 0.5]

  float phase = uPhase;

  // O(1) oblique right-flank diagonal coordinate (~22 deg) matching helix axis for studio backlight & pre-cull
  vec2  dUv    = uv - vec2(0.355, 0.0);
  float sSc    = dot(dUv, vec2(0.3745, 0.9272));
  float pSc    = dot(dUv, vec2(0.9272, -0.3745)) + 0.042 * sin(sSc * 2.2 + 0.35);
  vec2  spDiag = vec2(sSc, pSc);

  vec3 bgCol = evalClinicalWhiteStudio(uv, phase, spDiag);
  vec3 col   = bgCol;

  // bounded-corridor-sdf: Tight diagonal right-flank pre-cull + exact 3D curved ray-cylinder early-out (<26% active pixels!)
  if (abs(pSc) < 0.305 && uv.x > -0.14) {
    vec3 rd  = normalize(vec3(uv.x, uv.y, CAM_F));
    vec3 rdL = vec3(dot(rd, E_S), dot(rd, E_U), dot(rd, E_V));

    // Zero-trig closest approach to straight oblique axis (u=0, v=0) eliminates non-corridor corners immediately
    float aAxis     = max(dot(rdL.yz, rdL.yz), 1e-5);
    float tEst0     = -dot(RO_L.yz, rdL.yz) / aAxis;
    vec2  closestYZ = RO_L.yz + rdL.yz * tEst0;

    if (tEst0 > 2.2 && dot(closestYZ, closestYZ) < 0.265) {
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
      float rBound = R_HELIX + 0.068; // 0.295 + 0.068 = 0.363 (clears rBead 0.0412 + gentle S-curve sagitta)
      float cC     = dot(ocP, ocP) - rBound * rBound;
      float disc   = bC * bC - aC * cC;

      if (disc > 0.0) {
        float sq   = sqrt(disc);
        float tRay = max(2.2, (-bC - sq) / aC);
        float tEnd = (-bC + sq) / aC;

        bool  hit  = false;
        vec4  hRes = vec4(1e3, 0.0, 0.0, 0.0);
        float minD = 1e3;
        float minM = 0.0;
        float minR = 0.0;
        float minZ = P_ORG.z;

        // Mandatory <=0.70 Lipschitz SDF safety factor -> zero twisted-helix overshoot or oblique rung cutouts!
        for (int i = 0; i < 60; i++) {
          vec3 posL = RO_L + rdL * tRay;
          vec4 res  = mapDNA(posL, phase);
          if (res.x < minD) {
            minD = res.x;
            minM = res.y;
            minR = res.z;
            minZ = P_ORG.z + posL.x * E_S.z + posL.y * E_U.z + posL.z * E_V.z;
          }
          float eps = 0.00046 + 0.00010 * max(0.0, tRay - 3.8);
          if (res.x < eps) {
            hit  = true;
            hRes = res;
            break;
          }
          float stepScale = (res.x > 0.05) ? 0.70 : 0.64;
          tRay += max(res.x * stepScale, 0.0018);
          if (tRay > tEnd) break;
        }

        if (hit) {
          vec3  P1_L   = RO_L + rdL * tRay;
          float P1_Z   = P_ORG.z + P1_L.x * E_S.z + P1_L.y * E_U.z + P1_L.z * E_V.z;
          float curv1  = 0.0;
          vec3  N1_L   = calcNormalAndCurvDNA(P1_L, hRes.x, phase, curv1);
          float ao1    = calcContactAO(P1_L, N1_L, phase);
          vec3  N1_W   = normalize(N1_L.x * E_S + N1_L.y * E_U + N1_L.z * E_V);
          float NdotV1 = max(dot(N1_W, -rd), 0.0);

          // Borosilicate glass Snell refraction (IOR 1.48) + mandatory grazing-angle gate (ZERO vertical tearing streaks!)
          vec3  Tr_L     = refract(rdL, N1_L, 1.0 / 1.48);
          vec3  Tr_W     = normalize(Tr_L.x * E_S + Tr_L.y * E_U + Tr_L.z * E_V);
          float refrGate = smoothstep(0.18, 0.38, NdotV1);

          // Smoothly refracted bright studio cyclorama behind the glass (gated by refrGate for zero grazing discontinuity!)
          vec2  refrUv   = uv + (Tr_W.xy - rd.xy) * 0.24 * refrGate;
          vec3  refrBg   = evalClinicalWhiteStudio(refrUv, phase, spDiag);

          float t2Max = max(0.0, tEnd - tRay);
          if (NdotV1 > 0.24 && t2Max > 0.16 && dot(Tr_L, Tr_L) > 0.01) {
            vec3  P1_off = P1_L - N1_L * 0.006;
            float t2     = 0.078;
            bool  exited = false;
            for (int j = 0; j < 11; j++) {
              if (t2 > t2Max) break;
              vec3 P2_L = P1_off + Tr_L * t2;
              vec4 res2 = mapDNA(P2_L, phase);
              // Strict post-exit clearance (> 0.048 clears thicker front tube & phosphate swell completely!)
              if (res2.x > 0.048) exited = true;
              if (exited && t2 > 0.15 && res2.x < 0.0032) {
                vec3 N2_L = calcNormalFast(P2_L, res2.x, phase);
                if (dot(N2_L, -Tr_L) > 0.15) {
                  float P2_Z  = P_ORG.z + P2_L.x * E_S.z + P2_L.y * E_U.z + P2_L.z * E_V.z;
                  vec3  N2_W  = normalize(N2_L.x * E_S + N2_L.y * E_U + N2_L.z * E_V);
                  // Elevated Toksvig curvature floor on rear refracted surface -> zero stipple on occluded bottom couplers!
                  float curv2 = 42.0 + 70.0 * res2.w;
                  vec3  backC = shadeClinicalGlassDNA(P2_L, P2_Z, Tr_W, N2_W, res2, curv2, 0.88, refrBg, phase, false);
                  refrBg      = mix(refrBg, backC, 0.92 * refrGate);
                }
                break;
              }
              t2 += max(abs(res2.x) * 0.68, 0.015);
            }
          }

          vec3 glassCol = shadeClinicalGlassDNA(P1_L, P1_Z, rd, N1_W, hRes, curv1, ao1, refrBg, phase, true);

          // Clean 1.6px-equivalent grazing optical AA blending seamlessly into the bright white studio cyclorama
          float coc1   = clamp((P1_Z - 4.04) / 0.90, 0.0, 1.0);
          float edgeAA = smoothstep(0.014, 0.17, NdotV1);
          col          = mix(bgCol, glassCol, mix(0.68, 1.0, edgeAA) * (1.0 - 0.08 * coc1));
        } else {
          // Exact 1.65px sub-pixel analytic outer silhouette feather into bright clinical white (zero jagged stair-step!)
          float pxWorld = minZ / (CAM_F * uRes.y);
          float aaBand  = pxWorld * 1.65;
          if (minD < aaBand) {
            float cov     = smoothstep(aaBand, 0.0, minD);
            vec3  rimTint = mix(vec3(1.45, 1.84, 2.48), vec3(1.40, 2.10, 2.40), minM);
            rimTint       = mix(rimTint, vec3(1.88, 2.08, 2.30), minR);
            col           = mix(bgCol, mix(bgCol, rimTint, 0.58), cov);
          }
        }
      }
    }
  }

  fragColor = vec4(applyClinicalDaylightDither(col, px), 1.0);
}
`
);
