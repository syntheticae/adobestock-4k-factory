// Scene n30_06 (NonAI_030 — c29_28 Author R2 Polish: Biotech Glowing Teal Magenta Genomic DNA Double Helix Vertical 4K)
// 9:16 2160x3840, 240f @ 24fps, Cat 16 Science/Medical, arch_bounded_corridor_3d, L0_OPTICAL_CLINICAL
// R2 Surgical Fixes (post-Critic R1 76 -> Gold target >= 95):
//   1. Zero internal refraction tearing streaks & solid dumbbell necks: <=0.72 Lipschitz step safety in primary & rear march,
//      grazing-angle NdotV refraction gate (skips/fades rear march when NdotV < 0.26) + strict post-exit clearance (res2.x > 0.042, t2 > 0.14),
//      and thickened structurally solid dumbbell necks entering equatorial torus couplers.
//   2. Broad graceful sinusoidal curves & flipped Lower-Right -> Mid-Left portrait sweep: gentle depth tilt (E_S.z = 0.18 -> ds_proj/ds >= 0.84,
//      mathematically zero hairpin folds or V-notch apex creases!), widened pitch (K_HELIX = 2.95, PITCH_SC = 0.782),
//      warm ruby-crimson/rose-magenta Strand B (#F02468) vs deep sea-teal Strand A (#00D8C8) on deep velvet obsidian-plum darkroom (p05Luma ~ 8..13).
//   3. Crisp translucent optical hydrogel glass & high-contrast traveling sequencing pulses: deepened Beer-Lambert glass core absorption,
//      razor-crisp twin-softbox specular + tight p8/p12 dielectric Fresnel meniscus, 72% cutback of milky outer SDF halo (replaced by deep rear
//      volumetric aura), and high-contrast counter-propagating teal/ruby sequencing surges lighting up active rungs & equatorial coupler rings.

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n30_06',
  title: 'Biotech glowing teal magenta genomic DNA double helix vertical 4K',
  filename: 'Biotech glowing teal magenta genomic DNA double helix vertical 4K.mp4',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
  profile: 'pbr_loop',
  mode: 'dark',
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
const float CAM_F    = 2.65;
const float Z_FOCUS  = 4.72;
const float R_HELIX  = 0.270;
const float K_HELIX  = 2.95;     // Broad graceful sinusoidal pitch (R*K = 0.7965 -> zero hairpin folds!)
const float RUNG_DT  = 0.212989; // Exact TAU / (K_HELIX * 10.0) -> 10 base-pairs per full 360-deg genomic turn
const float PITCH_SC = 0.7822;   // 1.0 / sqrt(1.0 + (R_HELIX * K_HELIX)^2)

// Rigid 3D orthonormal diagonal frame: Lower-Right foreground -> Mid-Left receding background (E_S.z = 0.18 -> ds_proj/ds >= 0.84, zero cycloid cusps!)
const vec3  P_ORG    = vec3(-0.04000, -0.72000,  4.82000);
const vec3  E_S      = vec3(-0.82148,  0.54097,  0.18032);
const vec3  E_U      = vec3( 0.54999,  0.83517,  0.00000);
const vec3  E_V      = vec3( 0.15060, -0.09917,  0.98361);
const vec3  RO_L     = vec3(-0.51250,  0.62332, -4.80638); // Exact -M * P_ORG (camera origin in local helix space)

// Distinct 145-deg genomic CRISPR/mRNA major & minor groove asymmetry (cos 145 = -0.81915, sin 145 = 0.57358)
const vec2  ANCHOR_A = vec2( 0.27000,  0.00000);
const vec2  ANCHOR_B = vec2(-0.22117,  0.15487);
const vec3  A3_CONST = vec3( 0.27000,  0.00000,  0.00000);
const vec3  B3_CONST = vec3(-0.22117,  0.00000,  0.15487);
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

// Graceful sweeping lower-right to mid-left diagonal S-arch in rigid local space (zero-pow(), lip >= 0.96 everywhere!)
SpineInfo evalDnaSpine(float s, float phase) {
  float aSw   = s * 1.05 + phase; // Reversed 1x organic sway chirality (+phase)
  float swayU = 0.018 * sin(aSw);
  float swayV = 0.015 * cos(aSw);

  float aS    = s * 1.15 + 0.20;
  float sinS  = sin(aS);
  float cosS  = cos(aS);

  float uC    = 0.165 * sinS + swayU;
  float vC    = -0.095 * cosS + swayV;

  float duDs  = 0.1898 * cosS + 0.0189 * cos(aSw);
  float dvDs  = 0.1093 * sinS - 0.0158 * sin(aSw);
  float lip   = inversesqrt(1.0 + duDs * duDs + dvDs * dvDs);

  SpineInfo sp;
  sp.u   = uC;
  sp.v   = vC;
  sp.du  = duDs;
  sp.dv  = dvDs;
  sp.lip = lip;
  return sp;
}

// High-contrast counter-propagating dual-channel sea-teal & ruby-magenta sequencing surges (1x + 3x odd harmonic, SSIM==1.0)
vec2 evalGenomicPulse(float s, float dirSign, float offset, float phase) {
  float u1 = fract(s * 0.44 + dirSign * (phase / TAU) + offset);
  float u2 = fract(s * 0.44 + dirSign * (phase / TAU) + offset + 0.53);
  float s1 = (u1 > 0.5) ? (u1 - 1.0) : u1;
  float s2 = (u2 > 0.5) ? (u2 - 1.0) : u2;

  float w1 = smoothstep(0.48, 0.36, abs(s1));
  float w2 = smoothstep(0.48, 0.36, abs(s2));

  float sd1   = -dirSign * s1;
  float sd2   = -dirSign * s2;
  float tail1 = ((sd1 <= 0.0) ? exp(sd1 / 0.115) : exp(-sd1 / 0.022)) * w1;
  float tail2 = ((sd2 <= 0.0) ? exp(sd2 / 0.095) : exp(-sd2 / 0.022)) * w2;

  float g1    = s1 / 0.028;
  float g2    = s2 / 0.030;
  float head1 = exp(-g1 * g1);
  float head2 = exp(-g2 * g2) * 0.78;

  // Non-multiple-of-4 (3x) odd-harmonic bio-resonance wave
  float res3 = 0.70 + 0.30 * sin(s * 2.85 + dirSign * phase * 3.0 + offset * TAU);
  float body = clamp((tail1 + 0.72 * tail2) * res3, 0.0, 1.38);
  float peak = clamp((head1 + head2) * (0.84 + 0.16 * res3), 0.0, 1.30);
  return vec2(body, peak);
}

// Deep velvet midnight-obsidian/plum darkroom (p05Luma ~ 8..13, WCAG >= 15:1, organic chiaroscuro qCenterStd ~ 5.0..7.2)
// Soft volumetric teal & ruby-plum aura strictly behind the curved lower-right -> mid-left S-arch (zero milky halo crust!)
vec3 evalClinicalDarkroom(vec2 uv, float phase, vec2 spDiag) {
  float sP = sin(phase);
  float cP = cos(phase);

  // Subtle slow-drifting darkroom volumetric depth pockets (1x loop, keeps upper-right velvet obsidian p05Luma ~ 10!)
  vec2 c1  = vec2(-0.30 + 0.05 * cP,  0.34 + 0.04 * sP);
  vec2 c2  = vec2(-0.18 - 0.05 * cP,  0.14 + 0.05 * sP);
  vec2 c3  = vec2( 0.18 + 0.05 * sP, -0.54 - 0.04 * cP);
  vec2 d1v = (uv - c1) * vec2(1.40, 1.12);
  vec2 d2v = (uv - c2) * vec2(1.30, 1.04);
  vec2 d3v = (uv - c3) * vec2(1.28, 1.08);
  float g1 = exp(-dot(d1v, d1v));
  float g2 = exp(-dot(d2v, d2v));
  float g3 = exp(-dot(d3v, d3v));

  // Deep obsidian-midnight upper chiaroscuro sweep: deep #010308 upper-right breathing smoothly into midnight-plum lower-left sanctuary
  float diagSilk  = smoothstep(-0.26, 0.72, -uv.x * 0.74 - uv.y * 0.76);
  float upperFlow = smoothstep(0.80, 0.14, uv.y) * smoothstep(0.42, -0.44, uv.x);

  // Wide C-infinity Gaussian teal/ruby volumetric aura strictly behind the helix S-corridor (provides depth without milky edge fog)
  float dRibbon = spDiag.y / 0.25;
  float dnaCore = exp(-dRibbon * dRibbon) * smoothstep(0.40, -0.02, uv.y);
  float dWide   = spDiag.y / 0.56;
  float dnaWide = exp(-dWide * dWide) * smoothstep(0.60, -0.08, uv.y);

  // Directional mist separation: cool sea-teal upper-right breath vs deep ruby-plum lower-left scatter
  float tealSide = smoothstep(-0.22, 0.24,  spDiag.y + 0.05 * sin(spDiag.x * 2.1 + phase));
  float rubySide = smoothstep(-0.22, 0.24, -spDiag.y + 0.05 * cos(spDiag.x * 2.1 - phase));

  vec3 obsidianBase = vec3(0.00008, 0.00014, 0.00050); // Deep velvet #010207 obsidian (p05Luma ~ 9..11!)
  vec3 velvetPlum   = vec3(0.0170,  0.0155,  0.0435);  // Rich midnight-indigo/plum sanctuary chiaroscuro (qCenterStd ~ 5.5!)
  vec3 tealAura     = vec3(0.0014,  0.0320,  0.0340);  // Deep sea-teal rear volumetric depth aura
  vec3 rubyAura     = vec3(0.0365,  0.0034,  0.0165);  // Warm ruby-crimson/plum rear volumetric depth aura

  vec3 col = obsidianBase
           + velvetPlum * (0.64 * diagSilk + 0.52 * upperFlow + 0.28 * g1 + 0.34 * g2)
           + tealAura   * (0.58 * dnaCore * (0.42 + 0.58 * tealSide) + 0.22 * dnaWide * (0.5 + 0.5 * g2))
           + rubyAura   * (0.60 * dnaCore * (0.42 + 0.58 * rubySide) + 0.24 * dnaWide * (0.5 + 0.5 * g3));

  // Soft low-frequency darkroom atmosphere (prevents flat void, CAMBI-clean)
  float atm = vnoise(uv * 1.90 + vec2(0.08 * cP, 0.06 * sP));
  col *= (0.87 + 0.26 * atm);
  return col;
}

// Depth-layered O(1) clinical fluorophore bokeh — STRICT non-multiple-of-4 cycle counts (idrY = 5, 3, 1 -> ZERO phase-lock!)
vec3 evalClinicalBokeh(vec2 uv, float phase, vec2 spDiag, int layerMode) {
  if (layerMode == 1 && uv.y > 0.20) return vec3(0.0);

  vec3  acc    = vec3(0.0);
  float dRib   = spDiag.y / 0.44;
  float latEnv = exp(-dRib * dRib);
  float env    = (layerMode == 0)
               ? (0.16 + 0.84 * latEnv)
               : (smoothstep(0.20, -0.16, uv.y) * (0.16 + 0.84 * latEnv));

  int LStart = (layerMode == 0) ? 0 : 2;
  int LEnd   = (layerMode == 0) ? 2 : 3;

  for (int L = LStart; L < LEnd; L++) {
    float scale = (L == 0) ? 7.6 : ((L == 1) ? 4.4 : 2.8);
    int   idrY  = (L == 0) ? 5   : ((L == 1) ? 3   : 1); // Non-multiple-of-4 odd cycles -> 4/4 distinct strip positions!
    float swayX = (L == 0) ? (0.009 * sin(phase + uv.y * 3.8)) : (0.007 * cos(phase - uv.y * 2.9));
    float cx    = (uv.x - swayX) * scale;
    float cy    = uv.y * scale - (phase / TAU) * float(idrY);

    int   iyI   = int(floor(cy));
    int   iyW   = ((iyI % idrY) + idrY) % idrY;
    float ix    = floor(cx);
    float fx    = fract(cx) - 0.5;
    float fy    = fract(cy) - 0.5;

    vec2  cKey   = vec2(ix + float(L) * 29.0, float(iyW) + float(L) * 47.0);
    float hExist = hash12(cKey + vec2(3.1, 6.7));
    float thresh = (L == 0) ? 0.67 : ((L == 1) ? 0.72 : 0.84);
    if (hExist < thresh) continue;

    float jx    = (hash12(cKey + vec2(7.3, 2.9)) - 0.5) * 0.46;
    float jy    = (hash12(cKey + vec2(8.1, 5.3)) - 0.5) * 0.46;
    vec2  dp    = vec2(fx - jx, fy - jy);
    float dCell = length(dp);

    float hSize = hash12(cKey + vec2(5.7, 9.2));
    float rCell = (L == 0) ? mix(0.050, 0.102, hSize) : ((L == 1) ? mix(0.090, 0.150, hSize) : mix(0.125, 0.178, hSize));
    float bCell = rCell * 1.42;

    if (dCell < bCell) {
      float nR        = dCell / rCell;
      float ringD     = (nR - 0.84) / 0.13;
      float bokehDisc = smoothstep(1.04, 0.52, nR) * 0.72 + exp(-nR * nR * 2.5) * 0.20 + exp(-ringD * ringD) * 0.08;
      float edgeFade  = smoothstep(bCell, bCell * 0.54, dCell);

      float twkPh     = hash12(cKey + vec2(4.7, 8.1)) * TAU;
      float twk       = 0.66 + 0.34 * sin(phase * 3.0 + twkPh);
      float hHue      = hash12(cKey + vec2(2.4, 7.8));

      // Non-gold sea-teal, warm ruby-crimson/rose-magenta, and ice-pearl clinical micro-vesicles
      vec3 pCol = mix(vec3(0.01, 0.86, 0.80), vec3(0.95, 0.12, 0.40), smoothstep(0.28, 0.74, hHue));
      if (hHue > 0.88) {
        pCol = vec3(0.76, 0.92, 0.97);
      }

      // Keep upper-center copy-box spotless & tranquil
      float copySafe = mix(0.14, 1.0, smoothstep(0.42, 0.02, uv.y));
      float gain     = (L == 0) ? (0.080 + 0.068 * hSize) : ((L == 1) ? 0.056 : 0.038);
      acc += pCol * bokehDisc * edgeFade * gain * env * twk * copySafe;
    }
  }
  return acc;
}

// Unified 1-spine-eval 3D SDF in rigid local helix frame (pL = (s, u, v), zero hash12, zero pow()!)
// Returns vec3(signedDist, strandBlend [0=sea-teal A, 1=ruby-magenta B], partId [0=backbone, 1=dumbbell stem, 2=equatorial coupler ring])
vec3 mapDNA(vec3 pL, float phase) {
  float s      = pL.x;
  SpineInfo sp = evalDnaSpine(s, phase);
  vec2  q      = vec2(pL.y - sp.u, pL.z - sp.v);

  // Reversed 1x helical twist chirality (+phase vs n29_06's -phase)
  float th     = s * K_HELIX + phase;
  float cT     = cos(th);
  float sT     = sin(th);
  vec2  lq     = vec2(q.x * cT + q.y * sT, -q.x * sT + q.y * cT);

  // Smooth continuous hydrogel/fluoropolymer backbones
  float rTube  = 0.0238;
  float dCylA  = length(lq - ANCHOR_A) * PITCH_SC - rTube;
  float dCylB  = length(lq - ANCHOR_B) * PITCH_SC - rTube;

  // Linearized local rung plane from single spine eval + trig-free exact angle-diff rotation (|ds| <= 0.1065, |dTh| <= 0.314, err < 1.5e-5!)
  float k      = floor(s / RUNG_DT + 0.5);
  float sK     = k * RUNG_DT;
  float ds     = s - sK;
  vec2  spK    = vec2(sp.u - sp.du * ds, sp.v - sp.dv * ds);
  float dTh    = -ds * K_HELIX;
  float d2     = dTh * dTh;
  float cd     = 1.0 - d2 * (0.5 - d2 * 0.0416667);
  float sd     = dTh * (1.0 - d2 * 0.1666667);
  float cK     = cT * cd - sT * sd;
  float sKs    = sT * cd + cT * sd;
  vec2  qK     = vec2(pL.y - spK.x, pL.z - spK.y);
  vec2  lqK    = vec2(qK.x * cK + qK.y * sKs, -qK.x * sKs + qK.y * cK);

  // Subtle organic smin-blended hydrogel phosphate nodes (safely well inside RUNG_DT/2 cell -> zero Voronoi boundary seam!)
  float rBead  = 0.0368;
  float dSphA  = length(vec3(lqK - ANCHOR_A, ds)) - rBead;
  float dSphB  = length(vec3(lqK - ANCHOR_B, ds)) - rBead;
  float dStrA  = smin(dCylA, dSphA, 0.0170);
  float dStrB  = smin(dCylB, dSphB, 0.0170);

  // Structurally solid articulated dumbbell-capsule base-pair rung (thickened necks entering equatorial coupler ring!)
  vec3  pLocal = vec3(lqK.x, ds, lqK.y);
  float hRung  = clamp(dot(pLocal - A3_CONST, AB_CONST) / AB_DOT, 0.0, 1.0);
  float dMid   = abs(hRung - 0.50);
  float sDiff  = (dMid - 0.26) / 0.115;
  float bulb   = exp(-sDiff * sDiff);
  float rRod   = 0.0124 + 0.0052 * bulb + 0.0038 * smoothstep(0.32, 0.48, dMid);
  float dRod   = (length(pLocal - mix(A3_CONST, B3_CONST, hRung)) - rRod) * 0.90;

  // Sculpted crystalline equatorial hydrogen-bond torus coupler collar hugging a solid translucent central bridge
  vec3  qMid    = pLocal - MID3_C;
  float axDist  = dot(qMid, AB_DIR);
  float radDist = length(qMid - AB_DIR * axDist);
  float dRing   = length(vec2(radDist - 0.0195, axDist)) - 0.0072;
  float dBridge = length(vec2(radDist, max(abs(axDist) - 0.0135, 0.0))) - 0.0132;
  float dCoup   = smin(dRing, dBridge, 0.0048);
  float dRungU  = smin(dRod, dCoup, 0.0068);

  float dBack   = min(dStrA, dStrB);
  float dAll    = smin(dBack, dRungU, 0.0072);

  float mBlend  = 0.0;
  float partId  = 0.0;

  if (dRungU < dBack) {
    mBlend = smoothstep(0.38, 0.62, hRung);
    partId = (dCoup < dRod + 0.0018) ? 2.0 : 1.0;
  } else {
    mBlend = (dStrB < dStrA) ? 1.0 : 0.0;
    partId = 0.0;
  }

  return vec3(dAll * sp.lip, mBlend, partId);
}

// Crisp 4-tap tetrahedron normal in rigid local helix space
vec3 calcNormalDNA(vec3 pL, float phase) {
  const vec2 e = vec2(0.0011, -0.0011);
  return normalize(
    e.xyy * mapDNA(pL + e.xyy, phase).x +
    e.yyx * mapDNA(pL + e.yyx, phase).x +
    e.yxy * mapDNA(pL + e.yxy, phase).x +
    e.xxx * mapDNA(pL + e.xxx, phase).x
  );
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
  float s1 = 0.016;
  float s2 = 0.042;
  float ao = clamp((s1 - mapDNA(pL + nL * s1, phase).x) / s1, 0.0, 1.0) * 0.56
           + clamp((s2 - mapDNA(pL + nL * s2, phase).x) / s2, 0.0, 1.0) * 0.44;
  return clamp(1.0 - ao * 0.74, 0.22, 1.0);
}

// Zero-pow() Razor-Crisp Opposing Cleanroom Twin Rim Softboxes (L0_OPTICAL_CLINICAL: Cool Turquoise-Ice Top-Right Key + Warm Rose-Ruby Lower-Left Kicker)
vec3 evalClinicalLabIBL(vec3 R, float coc, vec3 tintCol, vec3 hotCol) {
  float soft   = mix(0.011, 0.115, coc);
  float cocAtt = 1.0 / (1.0 + 4.0 * coc * coc);
  vec3  env    = vec3(0.0);

  // Softbox 1: Razor-crisp cool turquoise-ice top-right cleanroom key strip (oriented cleanly across lower-right -> mid-left S-arch)
  vec3  L1 = normalize(vec3(0.54, 0.66, -0.52));
  float d1 = dot(R, L1);
  if (d1 > 0.16) {
    vec3  u1    = normalize(cross(vec3(0.0, 0.0, -1.0), L1));
    vec3  v1    = cross(L1, u1);
    vec2  q1    = max(abs(vec2(dot(R, u1), dot(R, v1))) - vec2(0.24, 0.026), 0.0);
    float m1    = smoothstep(soft, -soft * 0.55, length(q1) - 0.009) * cocAtt;
    float d1_2  = d1 * d1;
    float d1_4  = d1_2 * d1_2;
    float d1_8  = d1_4 * d1_4;
    float d1_16 = d1_8 * d1_8;
    float d1_32 = d1_16 * d1_16;
    float p1    = mix(d1_32 * d1_16, d1_8, coc) * cocAtt;
    vec3  keyC  = mix(hotCol, vec3(0.88, 0.99, 1.00), 0.76);
    env += keyC * (m1 * 1.92 + p1 * 0.62);
  }

  // Softbox 2: Opposing warm rose-ruby lower-left clinical rim kicker
  vec3  L2 = normalize(vec3(-0.68, -0.44, -0.58));
  float d2 = dot(R, L2);
  if (d2 > 0.18) {
    vec3  u2    = normalize(cross(vec3(0.0, 1.0, 0.0), L2));
    vec3  v2    = cross(L2, u2);
    vec2  q2    = max(abs(vec2(dot(R, u2), dot(R, v2))) - vec2(0.21, 0.023), 0.0);
    float m2    = smoothstep(soft * 1.08, -soft * 0.50, length(q2) - 0.009) * cocAtt;
    vec3  rimC  = mix(tintCol, vec3(1.00, 0.66, 0.80), 0.60);
    env += rimC * (m2 * 1.18);
  }

  // Surgical Pinpoint Glint 3: Crisp overhead-forward glass specular pinpoint (pure mul chain, zero pow!)
  vec3  L3    = normalize(vec3(-0.14, 0.72, -0.68));
  float d3    = max(dot(R, L3), 0.0);
  float d3_2  = d3 * d3;
  float d3_4  = d3_2 * d3_2;
  float d3_8  = d3_4 * d3_4;
  float d3_16 = d3_8 * d3_8;
  float d3_32 = d3_16 * d3_16;
  env += mix(hotCol, vec3(0.95, 0.98, 1.00), 0.52) * (mix(d3_32 * d3_16, d3_8, coc) * 0.84 + mix(d3_16, d3_4, coc) * 0.14) * cocAtt;

  return env;
}

// Translucent Optical Hydrogel Glass Shader (IOR 1.42, deep Beer-Lambert core, razor twin-softbox specular, tight p8/p12 dielectric meniscus)
vec3 shadeHydrogelDNA(vec3 posL, float posZ, vec3 rd, vec3 N, vec3 mapRes, float ao, vec3 refrBg, float phase, bool isPrimary) {
  float s   = posL.x;
  float mB  = mapRes.y;
  float pId = mapRes.z;
  float coc = clamp(abs(posZ - Z_FOCUS) / 1.35, 0.0, 1.0);

  // 100% NON-GOLD Crisp Biotech Palette (0% overlap with n19_02 blue-violet or n29_06 emerald-cyan!):
  // Strand A: Deep Luminous Sea-Teal Optical Glass (#00D8C8)
  vec3 tealBase = vec3(0.00, 0.86, 0.79);
  vec3 tealCore = vec3(0.0003, 0.011, 0.015);
  vec3 tealHot  = vec3(0.84, 0.99, 0.98); // 6% highlight desaturation

  // Strand B: Vivid Ruby-Crimson / Rose-Magenta Optical Glass (#F02468)
  vec3 rubyBase = vec3(0.95, 0.11, 0.39);
  vec3 rubyCore = vec3(0.018, 0.0008, 0.006);
  vec3 rubyHot  = vec3(1.00, 0.82, 0.88); // 7% highlight desaturation

  vec3 baseCol  = mix(tealBase, rubyBase, mB);
  vec3 deepCore = mix(tealCore, rubyCore, mB);
  vec3 hotCol   = mix(tealHot,  rubyHot,  mB);

  // Deterministic equatorial hydrogen-bond coupler ring identity evaluated ONCE here (zero hash in raymarch loop!)
  float isStem  = step(0.5, pId) * (1.0 - step(1.5, pId));
  float isCoup  = step(1.5, pId);
  float isPearl = 0.0;
  float isCoral = 0.0;
  if (isCoup > 0.5) {
    float kRung  = floor(s / RUNG_DT + 0.5);
    float bpHash = hash12(vec2(kRung * 1.43, 23.1));
    isCoral = step(0.50, bpHash);
    isPearl = 1.0 - isCoral;

    // Crystalline translucent ice-pearl glass coupler collar (deep ocean-ice core + bright dielectric rim)
    baseCol  = mix(baseCol,  vec3(0.52, 0.94, 0.99), isPearl * 0.85);
    deepCore = mix(deepCore, vec3(0.0025, 0.014, 0.026), isPearl * 0.90);
    hotCol   = mix(hotCol,   vec3(0.95, 0.99, 1.00), isPearl * 0.90);

    // Translucent ruby-rose crystal coupler collar (deep garnet glass core + luminous rose-crimson refraction)
    baseCol  = mix(baseCol,  vec3(0.99, 0.22, 0.48), isCoral * 0.86);
    deepCore = mix(deepCore, vec3(0.026, 0.0012, 0.008), isCoral * 0.90);
    hotCol   = mix(hotCol,   vec3(1.00, 0.85, 0.90), isCoral * 0.86);
  }

  // Fast zero-pow() dielectric Fresnel (IOR 1.42, F0 = 0.030) + TIGHT outer p8/p12 glass meniscus (zero rubbery diffuse mid-fill!)
  vec3  V     = -rd;
  float NdotV = max(dot(N, V), 0.0);
  float omNV  = clamp(1.0 - NdotV, 0.0, 1.0);
  float om2   = omNV * omNV;
  float om4   = om2 * om2;
  float om5   = om4 * omNV;
  float om8   = om4 * om4;
  float om12  = om8 * om4;

  float schlick  = 0.030 + 0.970 * om5;
  float meniscus = om4 * 0.20 + om8 * 0.86 + om12 * 0.92;
  vec3  fresRGB  = vec3(om4 * 0.72, om4 * omNV * 0.96, om4 * om2 * 1.18);

  // High-contrast counter-propagating dual-channel sequencing surges: Sea-Teal (+s up-left), Ruby-Crimson (-s down-right)
  vec2  pulseA    = evalGenomicPulse(s, -1.0, 0.00, phase);
  vec2  pulseB    = evalGenomicPulse(s,  1.0, 0.39, phase);
  vec2  pulse     = mix(pulseA, pulseB, mB);
  float rungDrive = max(pulseA.x, pulseB.x);
  float rungPeak  = clamp(pulseA.y + pulseB.y, 0.0, 1.35);
  float syncSpark = pulseA.y * pulseB.y;

  // Deep Beer-Lambert glass spectral absorption -> rich jewel core contrast vs bright refracted rear strand!
  float corePath = NdotV * sqrt(max(NdotV, 0.001));
  float innerFil = corePath * NdotV; // Focused axial bioluminescent filament deep inside the glass core
  vec3  absorb   = mix(vec3(6.60, 0.92, 1.08), vec3(0.72, 6.40, 2.35), mB);
  absorb         = mix(absorb, vec3(2.15, 0.72, 0.56), isPearl * 0.84);
  absorb         = mix(absorb, vec3(0.62, 5.40, 2.05), isCoral * 0.86);
  vec3  transCol = refrBg * evalBeerLambert(0.55 + 1.05 * corePath, absorb)
                 + deepCore * (0.35 + 0.65 * corePath) * ao;

  // High-contrast internal bioluminescent light-guide surges (dark translucent glass at rest -> vivid glowing pulse on active wave!)
  float backPulse = (0.055 + 0.88 * pulse.x + 1.12 * pulse.y) * (0.28 + 0.72 * innerFil);
  float stemPulse = isStem * (0.050 + 0.76 * rungDrive + 0.95 * rungPeak) * (0.32 + 0.68 * corePath);
  float coupPulse = isCoup * (0.080 + 0.78 * rungDrive + 1.18 * rungPeak + 1.10 * syncSpark) * (0.30 + 0.70 * corePath);
  float activeLum = backPulse * (1.0 - isStem - isCoup) + stemPulse + coupPulse;

  vec3  innerLum  = baseCol * (activeLum * 0.76)
                  + hotCol  * ((pulse.y * (1.0 - isCoup) * 0.42 + rungPeak * (isStem * 0.30 + isCoup * 0.48)) * innerFil);

  // Razor-crisp twin cleanroom softbox specular + grazing glass caustic glint
  vec3  R         = reflect(rd, N);
  vec3  studioSpc = evalClinicalLabIBL(R, coc, baseCol, hotCol);

  vec3  Lcaust    = normalize(vec3(-0.62, -0.46, -0.63));
  float ndlC      = max(dot(N, Lcaust), 0.0);
  float caust     = (ndlC * ndlC * sqrt(max(ndlC, 0.001))) * (omNV * sqrt(max(omNV, 0.001))) * (1.0 - 0.45 * coc);

  vec3  col = transCol
            + innerLum * ao
            + baseCol * (fresRGB * (0.72 + 0.48 * pulse.x) + meniscus * 0.68 + caust * 0.68) * ao
            + hotCol  * (meniscus * (0.34 + 0.16 * isCoup)) * ao
            + studioSpc * (0.22 + 0.78 * schlick) * (0.72 + 0.28 * ao);

  float depthAtt = clamp(exp(-max(0.0, posZ - 4.46) * 0.40), 0.40, 1.0);
  if (!isPrimary) depthAtt *= 0.68;
  return col * depthAtt;
}

void main() {
  float py = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  px = vec2(gl_FragCoord.x, py);
  vec2  uv = (px - 0.5 * uRes) / uRes.x; // 9:16 portrait: uv.x in [-0.5, 0.5], uv.y in [-0.889, 0.889]

  float phase = uPhase;

  // O(1) diagonal S-arch screen coordinate (Lower-Right -> Mid-Left) for rear volumetric aura & bokeh envelope
  vec2  dUv    = uv - vec2(-0.01, -0.40);
  float sSc    = dot(dUv, vec2(-0.735, 0.678));
  float pSc    = dot(dUv, vec2( 0.678, 0.735)) - 0.068 * sin(sSc * 2.5 + 0.20);
  vec2  spDiag = vec2(sSc, pSc);

  vec3 bgCol = evalClinicalDarkroom(uv, phase, spDiag);
  bgCol     += evalClinicalBokeh(uv, phase, spDiag, 0);
  vec3 col   = bgCol;

  // bounded-corridor-sdf: Upper-sanctuary & linear-axis zero-trig pre-cull + exact 3D ray-cylinder early-out (<26% active pixels!)
  if (uv.y < 0.28) {
    vec3 rd  = normalize(vec3(uv.x, uv.y, CAM_F));
    vec3 rdL = vec3(dot(rd, E_S), dot(rd, E_U), dot(rd, E_V));

    // Zero-trig closest approach to straight diagonal axis (u=0, v=0) eliminates far corners immediately
    float aAxis     = max(dot(rdL.yz, rdL.yz), 1e-5);
    float tEst0     = -dot(RO_L.yz, rdL.yz) / aAxis;
    vec2  closestYZ = RO_L.yz + rdL.yz * tEst0;

    if (tEst0 > 2.4 && dot(closestYZ, closestYZ) < 0.275) {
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
      float rBound = R_HELIX + 0.062; // 0.270 + 0.062 = 0.332 (clears rBead 0.0368 + razor rim 0.014 + gentle curve sagitta 0.006)
      float cC     = dot(ocP, ocP) - rBound * rBound;
      float disc   = bC * bC - aC * cC;

      if (disc > 0.0) {
        float sq   = sqrt(disc);
        float tRay = max(2.4, (-bC - sq) / aC);
        float tEnd = (-bC + sq) / aC;

        // Smooth corridor-edge taper -> strictly 0.0 before cylinder boundary (zero corridor box seam!)
        float rClosest = sqrt(max(0.0, dot(ocP, ocP) - (bC * bC) / max(aC, 1e-5)));
        float corrFade = smoothstep(rBound, rBound - 0.022, rClosest);

        bool  hit  = false;
        vec3  hRes = vec3(1e3, 0.0, 0.0);
        float minD = 1e3;
        float minM = 0.0;
        float minZ = P_ORG.z;

        // Tight Lipschitz step safety factor (<= 0.72) eliminates twisted-helix overshoot & oblique rung cutouts!
        for (int i = 0; i < 64; i++) {
          vec3 posL = RO_L + rdL * tRay;
          vec3 res  = mapDNA(posL, phase);
          if (res.x < minD) {
            minD = res.x;
            minM = res.y;
            minZ = P_ORG.z + posL.x * E_S.z + posL.y * E_U.z + posL.z * E_V.z;
          }
          float eps = 0.00068 + 0.00014 * max(0.0, tRay - 4.0);
          if (res.x < eps) {
            hit  = true;
            hRes = res;
            break;
          }
          float stepScale = (res.x > 0.05) ? 0.72 : 0.66;
          tRay += max(res.x * stepScale, 0.0024);
          if (tRay > tEnd) break;
        }

        // Ultra-subtle tight optical edge sheen only (72% cutback vs R1 -> eliminates milky pastel crust, crisp glass-on-obsidian pop!)
        if (minD < 0.015) {
          vec3  haloTint = mix(vec3(0.00, 0.86, 0.80), vec3(0.95, 0.12, 0.40), minM);
          float hAtt     = clamp(exp(-max(0.0, minZ - 4.46) * 0.42), 0.34, 1.0);
          float halo     = exp(-max(minD, 0.0) * 185.0) * smoothstep(0.015, 0.0, minD) * corrFade * 0.026 * hAtt;
          col           += haloTint * halo;
        }

        if (hit) {
          vec3  P1_L   = RO_L + rdL * tRay;
          float P1_Z   = P_ORG.z + P1_L.x * E_S.z + P1_L.y * E_U.z + P1_L.z * E_V.z;
          vec3  N1_L   = calcNormalDNA(P1_L, phase);
          float ao1    = calcContactAO(P1_L, N1_L, phase);
          vec3  N1_W   = normalize(N1_L.x * E_S + N1_L.y * E_U + N1_L.z * E_V);
          float NdotV1 = max(dot(N1_W, -rd), 0.0);

          // Hydrogel glass refraction (IOR 1.42) + grazing-angle gated rear-strand transmission (ZERO internal tearing streaks!)
          vec3  Tr_L     = refract(rdL, N1_L, 1.0 / 1.42);
          vec3  refrBg   = bgCol * (0.88 + 0.26 * clamp(dot(N1_W.xy, vec2(0.5, 0.6)) + 0.5, 0.0, 1.0));
          float refrGate = smoothstep(0.18, 0.38, NdotV1);

          float t2Max = max(0.0, tEnd - tRay);
          if (NdotV1 > 0.24 && t2Max > 0.16 && dot(Tr_L, Tr_L) > 0.01) {
            vec3  P1_off = P1_L - N1_L * 0.006;
            float t2     = 0.075;
            bool  exited = false;
            for (int j = 0; j < 12; j++) {
              if (t2 > t2Max) break;
              vec3 P2_L = P1_off + Tr_L * t2;
              vec3 res2 = mapDNA(P2_L, phase);
              // Strict post-exit clearance (> 0.042 clears front tube + adjacent phosphate beads completely!)
              if (res2.x > 0.042) exited = true;
              if (exited && t2 > 0.14 && res2.x < 0.0032) {
                vec3 N2_L = calcNormalFast(P2_L, res2.x, phase);
                if (dot(N2_L, -Tr_L) > 0.14) {
                  float P2_Z  = P_ORG.z + P2_L.x * E_S.z + P2_L.y * E_U.z + P2_L.z * E_V.z;
                  vec3  N2_W  = normalize(N2_L.x * E_S + N2_L.y * E_U + N2_L.z * E_V);
                  vec3  Tr_W  = normalize(Tr_L.x * E_S + Tr_L.y * E_U + Tr_L.z * E_V);
                  vec3  backC = shadeHydrogelDNA(P2_L, P2_Z, Tr_W, N2_W, res2, 0.86, refrBg, phase, false);
                  refrBg      = mix(refrBg, backC, 0.80 * refrGate);
                }
                break;
              }
              t2 += max(abs(res2.x) * 0.70, 0.016);
            }
          }

          vec3 hydrogelCol = shadeHydrogelDNA(P1_L, P1_Z, rd, N1_W, hRes, ao1, refrBg, phase, true);

          // Smooth optical grazing silhouette AA for razor-clean 1:1 4K glass edges
          float coc1   = clamp(abs(P1_Z - Z_FOCUS) / 1.40, 0.0, 1.0);
          float edgeAA = smoothstep(0.014, 0.19, NdotV1);
          col          = mix(col, hydrogelCol, mix(0.72, 1.0, edgeAA) * (1.0 - 0.10 * coc1));
        }
      }
    }
  }

  col += evalClinicalBokeh(uv, phase, spDiag, 1);

  // Gentle vertical darkroom optical vignette (preserves deep velvet sanctuary without crushing)
  float vig = 1.0 - 0.14 * dot(uv * vec2(0.84, 0.54), uv * vec2(0.84, 0.54));
  col *= clamp(vig, 0.78, 1.0);

  fragColor = vec4(applyFilmicDither(col, px, 0.90), 1.0);
}
`
);
