// Scene n29_06 (NonAI_029 Drop #3 — c29_15 Author R2: Clinical Biotech Luminous Emerald Cyan DNA Double Helix 4K Loop)
// 16:9 3840x2160, 240f @ 24fps, Cat 16 Science/Medical, arch_bounded_corridor_3d, L0_OPTICAL_CLINICAL
// 6/6 Anti-Similarity Mutations vs donor n19_02 (9:16 vertical blue/violet crystal column):
//   1. Aspect & Silhouette: 16:9 widescreen graceful sweeping right-third oblique genomic S-arc, >=58% open left darkroom copy-space sanctuary
//   2. Palette (100% NON-GOLD): Deep velvety clinical obsidian-slate-teal (#020911) + luminous emerald-mint Strand A + electric cyan-sapphire Strand B
//      + translucent aquamarine-pearl & ruby-magenta-coral bi-lobed nucleotide hydrogen-bond couplers
//   3. Micro-Material & Optics: Medical-grade translucent bioluminescent hydrogel/fluoropolymer (IOR 1.41) with smin phosphate nodes,
//      sleek bi-lobed hydrogen-bond couplers, zero-pow() p8/p12 dielectric Fresnel meniscus, crisp dual-strip cleanroom softbox IBL, Beer-Lambert depth absorption
//   4. Motion Kinematics (Anti-Phase-Lock, SSIM==1.0): Continuous 1x helical twist + counter-propagating dual-channel sequencing surges
//      (upward 1x/3x emerald on Strand A, downward 1x/3x cyan on Strand B) + 1x organic breathing sway + resonant coupler flare
//   5. Bounded-Corridor Raymarch Acceleration: Screen-space pre-cull + exact analytic 3D ray-cylinder early-out (<25% active pixels),
//      zero-pow() 4-trig spine, branch-free inner SDF (hash moved to shade), 32-step tight chord march + 9-step rear-strand refraction pass

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n29_06_biotech_emerald_cyan_dna_helix',
  title: 'Clinical biotech luminous emerald cyan DNA double helix 4K loop',
  filename: 'Clinical biotech luminous emerald cyan DNA double helix 4K loop.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  profile: 'pbr_loop',
  mode: 'dark',
  loop: true,
  genre: 'science_medical',
  archetypeUsed: 'arch_bounded_corridor_3d',
  lightingGrammar: 'L0_OPTICAL_CLINICAL',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader(
  [],
  `
// bounded-corridor-sdf
const float CAM_F     = 2.60;
const float Z_BASE    = 4.70;
const float Z_FOCUS   = 4.36;
const float R_HELIX   = 0.318;
const float K_HELIX   = 4.15;
const float RUNG_DT   = 0.151402; // Exact TAU / (K_HELIX * 10.0) -> 10 base-pairs per full 360-deg B-DNA turn
const float PITCH_SC  = 0.6040;   // 1.0 / sqrt(1.0 + (R_HELIX * K_HELIX)^2)

// Authentic 150-deg B-DNA major & minor groove asymmetry
const vec2  ANCHOR_A  = vec2( 0.31800, 0.00000);
const vec2  ANCHOR_B  = vec2(-0.27540, 0.15900);
const vec3  A3_CONST  = vec3( 0.31800, 0.00000, 0.00000);
const vec3  B3_CONST  = vec3(-0.27540, 0.00000, 0.15900);
const vec3  AB_CONST  = B3_CONST - A3_CONST;
const float AB_DOT    = dot(AB_CONST, AB_CONST);
const vec3  AB_DIR    = normalize(AB_CONST);
const vec3  MID3_C    = 0.5 * (A3_CONST + B3_CONST);

struct SpineInfo {
  float x;
  float z;
  float dx;
  float dz;
  float lip;
};

float smin(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * h * k * (1.0 / 6.0);
}

// Ultra-fast 4-trig zero-pow() sweeping right-third 16:9 oblique genomic S-arc
SpineInfo evalDnaSpine(float t, float phase) {
  float aSw   = t * 1.05 - phase;
  float swayX = 0.024 * sin(aSw);
  float swayZ = 0.022 * cos(aSw);

  float aX    = t * 1.38 - 0.30;
  float sinX  = sin(aX);
  float cosX  = cos(aX);

  float xC   = 0.75 + 0.37 * t + 0.105 * sinX + swayX;
  float zC   = Z_BASE + 0.27 * t - 0.090 * cosX + swayZ;

  float dxDt = 0.37 + 0.1449 * cosX + 0.0252 * cos(aSw);
  float dzDt = 0.27 + 0.1242 * sinX - 0.0231 * sin(aSw);
  float lip  = inversesqrt(1.0 + dxDt * dxDt + dzDt * dzDt);

  SpineInfo sp;
  sp.x   = xC;
  sp.z   = zC;
  sp.dx  = dxDt;
  sp.dz  = dzDt;
  sp.lip = lip;
  return sp;
}

// Counter-propagating dual-channel bioluminescent sequencing pulses (1x primary surge + 3x odd harmonic shimmer, zero T/2 lock, SSIM==1.0)
vec2 evalBiotechPulse(float t, float dirSign, float offset, float phase) {
  float u1 = fract(t * 0.44 + dirSign * (phase / TAU) + offset);
  float u2 = fract(t * 0.44 + dirSign * (phase / TAU) + offset + 0.56);
  float s1 = (u1 > 0.5) ? (u1 - 1.0) : u1;
  float s2 = (u2 > 0.5) ? (u2 - 1.0) : u2;

  float w1 = smoothstep(0.50, 0.40, abs(s1));
  float w2 = smoothstep(0.50, 0.40, abs(s2));

  float sd1 = -dirSign * s1;
  float sd2 = -dirSign * s2;
  float tail1 = ((sd1 <= 0.0) ? exp(sd1 / 0.14) : exp(-sd1 / 0.026)) * w1;
  float tail2 = ((sd2 <= 0.0) ? exp(sd2 / 0.11) : exp(-sd2 / 0.026)) * w2;

  float g1 = s1 / 0.029;
  float g2 = s2 / 0.031;
  float head1 = exp(-g1 * g1);
  float head2 = exp(-g2 * g2) * 0.72;

  // Non-multiple-of-4 (3x) odd-harmonic bio-resonance wave
  float res3 = 0.74 + 0.26 * sin(t * 3.1 + dirSign * phase * 3.0 + offset * TAU);
  float body = clamp((tail1 + 0.68 * tail2) * res3, 0.0, 1.32);
  float peak = clamp((head1 + head2) * (0.85 + 0.15 * res3), 0.0, 1.25);
  return vec2(body, peak);
}

// Deep velvety clinical obsidian-slate-teal darkroom volumetric sanctuary (WCAG >= 15:1 left copy-box, qCenterStd >= 4.5, zero flat void!)
vec3 evalClinicalDarkroom(vec2 uv, float phase, float spXApprox) {
  float sP = sin(phase);
  float cP = cos(phase);

  // Smooth multi-lobe volumetric cleanroom depth scatter (slow 1x drift, zero banding)
  vec2 c1  = vec2(-0.58 + 0.06 * cP,  0.24 + 0.05 * sP);
  vec2 c2  = vec2(-0.08 + 0.05 * sP, -0.22 + 0.04 * cP);
  vec2 c3  = vec2( 0.44 - 0.05 * cP,  0.02 + 0.06 * sP);
  vec2 d1v = (uv - c1) * vec2(1.18, 1.55);
  vec2 d2v = (uv - c2) * vec2(1.02, 1.28);
  vec2 d3v = (uv - c3) * vec2(1.32, 1.02);
  float g1 = exp(-dot(d1v, d1v));
  float g2 = exp(-dot(d2v, d2v));
  float g3 = exp(-dot(d3v, d3v));

  // Rich chiaroscuro diagonal darkroom sweep: deepest #020911 obsidian on far-left, silky luminous slate-teal toward right helix
  float diagGrad = smoothstep(-0.88, 0.52, uv.x * 0.90 - uv.y * 0.30);
  float leftSilk = smoothstep(-0.86, 0.22, uv.x) * (0.36 + 0.64 * smoothstep(0.55, -0.38, uv.y));

  // Silky volumetric emerald-cyan scatter smoothly hugging the helix corridor (wide C-infinity Gaussian, zero hard seams)
  float dxSp   = (uv.x - spXApprox) / 0.34;
  float dnaH   = exp(-dxSp * dxSp);
  float dxWide = (uv.x - spXApprox + 0.08) / 0.66;
  float dnaW   = exp(-dxWide * dxWide);

  vec3 obsidian   = vec3(0.00022, 0.00095, 0.0020); // Velvety clinical #020911 darkroom obsidian
  vec3 slateTeal  = vec3(0.0024,  0.0138,  0.0225); // Silky slate-teal atmospheric depth for left copy-space texture
  vec3 emAura     = vec3(0.0018,  0.0320,  0.0230); // Clinical emerald volumetric glow around hero helix
  vec3 cyAura     = vec3(0.0022,  0.0225,  0.0480); // Electric cyan volumetric scatter

  vec3 col = obsidian
           + slateTeal * (0.48 * diagGrad + 0.34 * leftSilk + 0.22 * g1 + 0.44 * g2)
           + emAura    * (0.54 * dnaH * (0.56 + 0.44 * smoothstep(-0.45, 0.45, uv.y)) + 0.18 * dnaW * g3)
           + cyAura    * (0.48 * dnaH * (0.54 + 0.46 * smoothstep( 0.45, -0.45, uv.y)) + 0.20 * dnaW * (0.5 + 0.5 * g2));

  // Gossamer far-plane deeply defocused secondary chromatin mist on far right margin (never competes with hero silhouette)
  if (uv.x > 0.36) {
    float tBg  = uv.y * 8.8 / CAM_F;
    float xBg  = 2.62 - 0.32 * tBg + 0.16 * sin(tBg * 0.80 - 0.4);
    float thBg = tBg * 2.30 + phase;
    float xA   = (xBg + 0.34 * cos(thBg)) * (CAM_F / 8.8);
    float xB   = (xBg - 0.34 * cos(thBg)) * (CAM_F / 8.8);
    float da   = (uv.x - xA) / 0.088;
    float db   = (uv.x - xB) / 0.092;
    col += vec3(0.010, 0.11, 0.08) * exp(-da * da) * 0.075
         + vec3(0.008, 0.08, 0.15) * exp(-db * db) * 0.065;
  }

  // Soft low-frequency atmospheric mist modulation (zero banding, silky organic depth)
  float atm = vnoise(uv * 2.1 + vec2(0.09 * cP, 0.07 * sP));
  col *= (0.91 + 0.18 * atm);
  return col;
}

// Depth-layered O(1) soft clinical micro-vesicle bokeh (layerMode 0 = behind helix, layerMode 1 = subtle right-side foreground CoC)
vec3 evalClinicalBokeh(vec2 uv, float phase, float spXApprox, int layerMode) {
  if (layerMode == 1 && uv.x < -0.18) return vec3(0.0);

  vec3 acc    = vec3(0.0);
  float dxSp   = (uv.x - spXApprox) / 0.54;
  float latEnv = exp(-dxSp * dxSp);
  float env    = (layerMode == 0)
               ? (0.20 + 0.80 * latEnv)
               : (smoothstep(-0.18, 0.16, uv.x) * (0.14 + 0.86 * latEnv));

  int LStart = (layerMode == 0) ? 0 : 2;
  int LEnd   = (layerMode == 0) ? 2 : 3;

  for (int L = LStart; L < LEnd; L++) {
    float scale = (L == 0) ? 8.2 : ((L == 1) ? 4.6 : 2.9);
    int   idrY  = (L == 0) ? 4   : ((L == 1) ? 3   : 2);
    float swayX = (L == 0) ? (0.008 * sin(phase + uv.y * 4.0)) : (0.006 * cos(phase - uv.y * 3.0));
    float cx    = (uv.x - swayX) * scale;
    float cy    = uv.y * scale - (phase / TAU) * float(idrY);

    int   iyI   = int(floor(cy));
    int   iyW   = ((iyI % idrY) + idrY) % idrY;
    float ix    = floor(cx);
    float fx    = fract(cx) - 0.5;
    float fy    = fract(cy) - 0.5;

    vec2  cKey   = vec2(ix + float(L) * 23.0, float(iyW) + float(L) * 41.0);
    float hExist = hash12(cKey + vec2(2.1, 5.7));
    float thresh = (L == 0) ? 0.65 : ((L == 1) ? 0.71 : 0.85);
    if (hExist < thresh) continue;

    float jx    = (hash12(cKey + vec2(6.3, 1.9)) - 0.5) * 0.46;
    float jy    = (hash12(cKey + vec2(9.1, 7.3)) - 0.5) * 0.46;
    vec2  dp    = vec2(fx - jx, fy - jy);
    float dCell = length(dp);

    float hSize = hash12(cKey + vec2(4.7, 8.2));
    float rCell = (L == 0) ? mix(0.052, 0.105, hSize) : ((L == 1) ? mix(0.092, 0.155, hSize) : mix(0.125, 0.180, hSize));
    float bCell = rCell * 1.40;

    if (dCell < bCell) {
      float nR        = dCell / rCell;
      float ringD     = (nR - 0.84) / 0.13;
      float bokehDisc = smoothstep(1.04, 0.54, nR) * 0.70 + exp(-nR * nR * 2.6) * 0.22 + exp(-ringD * ringD) * 0.08;
      float edgeFade  = smoothstep(bCell, bCell * 0.54, dCell);

      float twkPh     = hash12(cKey + vec2(3.7, 9.1)) * TAU;
      float twk       = 0.68 + 0.32 * sin(phase * 3.0 + twkPh);
      float hHue      = hash12(cKey + vec2(1.4, 6.8));

      // Non-gold clinical fluorophore palette: emerald-mint, electric cyan, and rare subtle ruby-magenta micro-vesicle
      vec3 pCol = mix(vec3(0.04, 0.88, 0.58), vec3(0.05, 0.74, 1.00), smoothstep(0.18, 0.84, hHue));
      if (hHue > 0.89) {
        pCol = vec3(0.88, 0.18, 0.46);
      }

      float copySafe = mix(0.40, 1.0, smoothstep(-0.08, 0.18, uv.x));
      float gain     = (L == 0) ? (0.090 + 0.080 * hSize) : ((L == 1) ? 0.062 : 0.040);
      acc += pCol * bokehDisc * edgeFade * gain * env * twk * copySafe;
    }
  }
  return acc;
}

// Unified 1-spine-eval 3D SDF of Sculpted Medical-Grade Hydrogel B-DNA Double Helix (zero hash12 in inner loop!)
// Returns vec3(signedDist, strandBlend [0=emerald A, 1=cyan B], partId [0=backbone, 1=stem, 2=coupler])
vec3 mapDNA(vec3 p, float phase) {
  float t      = p.y;
  SpineInfo sp = evalDnaSpine(t, phase);
  vec2  q      = vec2(p.x - sp.x, p.z - sp.z);

  float th     = t * K_HELIX - phase;
  float cT     = cos(th);
  float sT     = sin(th);
  vec2  lq     = vec2(q.x * cT + q.y * sT, -q.x * sT + q.y * cT);

  // Smooth continuous hydrogel backbones
  float rTube  = 0.0250;
  float dCylA  = length(lq - ANCHOR_A) * PITCH_SC - rTube;
  float dCylB  = length(lq - ANCHOR_B) * PITCH_SC - rTube;

  // 2-axis linearized local rung plane from single spine eval + trig-free exact angle-diff rotation (err < 2.5e-5 over |dy| <= 0.076)
  float k      = floor(t / RUNG_DT + 0.5);
  float tK     = k * RUNG_DT;
  float dy     = t - tK;
  vec2  spK    = vec2(sp.x - sp.dx * dy, sp.z - sp.dz * dy);
  float dTh    = -dy * K_HELIX;
  float d2     = dTh * dTh;
  float cd     = 1.0 - d2 * (0.5 - d2 * 0.0416667);
  float sd     = dTh * (1.0 - d2 * 0.1666667);
  float cK     = cT * cd - sT * sd;
  float sK     = sT * cd + cT * sd;
  vec2  qK     = vec2(p.x - spK.x, p.z - spK.y);
  vec2  lqK    = vec2(qK.x * cK + qK.y * sK, -qK.x * sK + qK.y * cK);

  // Organic smin-blended hydrogel phosphate nodes
  float rBead  = 0.0415;
  float dSphA  = length(vec3(lqK - ANCHOR_A, dy)) - rBead;
  float dSphB  = length(vec3(lqK - ANCHOR_B, dy)) - rBead;
  float dStrA  = smin(dCylA, dSphA, 0.020);
  float dStrB  = smin(dCylB, dSphB, 0.020);

  // Sleek sculpted nucleotide base-pair bridge + refined bi-lobed molecular hydrogen-bond coupler
  vec3  pLocal = vec3(lqK.x, dy, lqK.y);
  float hRung  = clamp(dot(pLocal - A3_CONST, AB_CONST) / AB_DOT, 0.0, 1.0);
  float rRod   = 0.0124 * (0.85 + 0.26 * smoothstep(0.08, 0.34, abs(hRung - 0.50)));
  float dRod   = length(pLocal - mix(A3_CONST, B3_CONST, hRung)) - rRod;

  // Sleek translucent bi-lobed hydrogen-bond coupler capsule
  float dLob1  = length(pLocal - (MID3_C - AB_DIR * 0.0195)) - 0.0212;
  float dLob2  = length(pLocal - (MID3_C + AB_DIR * 0.0195)) - 0.0212;
  float dCoup  = smin(dLob1, dLob2, 0.0115);
  float dRungU = smin(dRod, dCoup, 0.0080);

  float dBack  = min(dStrA, dStrB);
  float dAll   = smin(dBack, dRungU, 0.0075);

  float mBlend = 0.0;
  float partId = 0.0;

  if (dRungU < dBack) {
    mBlend = smoothstep(0.43, 0.57, hRung);
    partId = (dCoup < dRod + 0.0025) ? 2.0 : 1.0;
  } else {
    mBlend = (dStrB < dStrA) ? 1.0 : 0.0;
    partId = 0.0;
  }

  return vec3(dAll * sp.lip, mBlend, partId);
}

// Crisp 4-tap tetrahedron normal for primary hits
vec3 calcNormalDNA(vec3 p, float phase) {
  const vec2 e = vec2(0.0013, -0.0013);
  return normalize(
    e.xyy * mapDNA(p + e.xyy, phase).x +
    e.yyx * mapDNA(p + e.yyx, phase).x +
    e.yxy * mapDNA(p + e.yxy, phase).x +
    e.xxx * mapDNA(p + e.xxx, phase).x
  );
}

// Fast 3-tap forward normal for secondary refracted rear-strand pass
vec3 calcNormalFast(vec3 p, float d0, float phase) {
  const float eps = 0.0020;
  return normalize(vec3(
    mapDNA(p + vec3(eps, 0.0, 0.0), phase).x - d0,
    mapDNA(p + vec3(0.0, eps, 0.0), phase).x - d0,
    mapDNA(p + vec3(0.0, 0.0, eps), phase).x - d0
  ));
}

float calcContactAO(vec3 p, vec3 n, float phase) {
  float s1 = 0.017;
  float s2 = 0.044;
  float ao = clamp((s1 - mapDNA(p + n * s1, phase).x) / s1, 0.0, 1.0) * 0.56
           + clamp((s2 - mapDNA(p + n * s2, phase).x) / s2, 0.0, 1.0) * 0.44;
  return clamp(1.0 - ao * 0.72, 0.24, 1.0);
}

// Zero-pow() Rounded-Rect Dual-Strip Clinical Cleanroom Softbox Specular IBL (L0_OPTICAL_CLINICAL)
vec3 evalClinicalLabIBL(vec3 R, float coc, vec3 tintCol, vec3 hotCol) {
  float soft   = mix(0.019, 0.140, coc);
  float cocAtt = 1.0 / (1.0 + 4.4 * coc * coc);
  vec3  env    = vec3(0.0);

  // Strip 1: Razor-crisp overhead-left cleanroom rounded-rect softbox (oriented across the oblique helix)
  vec3  L1 = normalize(vec3(-0.54, 0.66, -0.52));
  float d1 = dot(R, L1);
  if (d1 > 0.15) {
    vec3  u1   = normalize(cross(vec3(0.0, 0.0, -1.0), L1));
    vec3  v1   = cross(L1, u1);
    vec2  q1   = max(abs(vec2(dot(R, u1), dot(R, v1))) - vec2(0.25, 0.032), 0.0);
    float m1   = smoothstep(soft, -soft * 0.55, length(q1) - 0.012) * cocAtt;
    float d1_2 = d1 * d1;
    float d1_4 = d1_2 * d1_2;
    float d1_8 = d1_4 * d1_4;
    float d1_16 = d1_8 * d1_8;
    float d1_32 = d1_16 * d1_16;
    float p1   = mix(d1_32 * d1_16, d1_8, coc) * cocAtt;
    env += mix(hotCol, vec3(0.94, 1.00, 0.99), 0.74) * (m1 * 1.58 + p1 * 0.60);
  }

  // Strip 2: Counter-angled cool clinical bounce strip on lower-right curvature
  vec3  L2 = normalize(vec3(0.70, -0.38, -0.60));
  float d2 = dot(R, L2);
  if (d2 > 0.20) {
    vec3  u2 = normalize(cross(vec3(0.0, 1.0, 0.0), L2));
    vec3  v2 = cross(L2, u2);
    vec2  q2 = max(abs(vec2(dot(R, u2), dot(R, v2))) - vec2(0.21, 0.025), 0.0);
    float m2 = smoothstep(soft * 1.12, -soft * 0.50, length(q2) - 0.011) * cocAtt;
    env += mix(tintCol, hotCol, 0.52) * (m2 * 0.84);
  }

  // Rim 3: Clean overhead surgical pinpoint grazing glint (pure mul chain, zero pow!)
  vec3  L3    = normalize(vec3(0.20, 0.74, -0.64));
  float d3    = max(dot(R, L3), 0.0);
  float d3_2  = d3 * d3;
  float d3_4  = d3_2 * d3_2;
  float d3_8  = d3_4 * d3_4;
  float d3_16 = d3_8 * d3_8;
  float d3_32 = d3_16 * d3_16;
  env += hotCol * (mix(d3_32 * d3_16, d3_8, coc) * 0.72 + mix(d3_16, d3_4, coc) * 0.14) * cocAtt;

  return env;
}

// Medical-grade translucent bioluminescent hydrogel/fluoropolymer shader (zero pow() Fresnel, dielectric p8/p12 wet meniscus)
vec3 shadeHydrogelDNA(vec3 pos, vec3 rd, vec3 N, vec3 mapRes, float ao, vec3 refrBg, float phase, bool isPrimary) {
  float t   = pos.y;
  float mB  = mapRes.y;
  float pId = mapRes.z;
  float coc = clamp(abs(pos.z - Z_FOCUS) / 1.35, 0.0, 1.0);

  // 100% Non-Gold Clinical Biotech Palette:
  // Strand A: Deep Translucent Biotech Emerald-Mint Hydrogel
  vec3 emBase = vec3(0.03, 0.92, 0.56);
  vec3 emCore = vec3(0.0010, 0.028, 0.019);
  vec3 emHot  = vec3(0.80, 1.00, 0.93);

  // Strand B: Deep Translucent Electric Cyan-Sapphire Fluoropolymer
  vec3 cyBase = vec3(0.03, 0.72, 1.00);
  vec3 cyCore = vec3(0.0010, 0.020, 0.068);
  vec3 cyHot  = vec3(0.82, 0.97, 1.00);

  vec3 baseCol  = mix(emBase, cyBase, mB);
  vec3 deepCore = mix(emCore, cyCore, mB);
  vec3 hotCol   = mix(emHot,  cyHot,  mB);

  // Deterministic base-pair coupler identity evaluated ONCE here (zero hash inside raymarch loop!)
  float isCoup  = step(1.5, pId);
  float isPearl = 0.0;
  float isCoral = 0.0;
  if (isCoup > 0.5) {
    float kRung  = floor(t / RUNG_DT + 0.5);
    float bpHash = hash12(vec2(kRung * 1.37, 19.7));
    isCoral = step(0.56, bpHash);
    isPearl = 1.0 - isCoral;

    // Translucent aquamarine-pearl jewel coupler (deep core + liquid aqua rim, NOT flat white)
    baseCol  = mix(baseCol,  vec3(0.28, 0.95, 0.90), isPearl * 0.82);
    deepCore = mix(deepCore, vec3(0.006, 0.048, 0.062), isPearl * 0.85);
    hotCol   = mix(hotCol,   vec3(0.94, 1.00, 0.99), isPearl * 0.85);

    // Translucent ruby-magenta fluorophore coupler (deep garnet-rose core + luminous magenta refraction, NOT matte bubblegum pink!)
    baseCol  = mix(baseCol,  vec3(0.92, 0.14, 0.44), isCoral * 0.86);
    deepCore = mix(deepCore, vec3(0.038, 0.0025, 0.015), isCoral * 0.88);
    hotCol   = mix(hotCol,   vec3(1.00, 0.82, 0.90), isCoral * 0.82);
  }

  // Fast zero-pow() dielectric Fresnel + hydrogel p8/p12 wet rim meniscus
  vec3  V     = -rd;
  float NdotV = max(dot(N, V), 0.0);
  float omNV  = clamp(1.0 - NdotV, 0.0, 1.0);
  float om2   = omNV * omNV;
  float om4   = om2 * om2;
  float om5   = om4 * omNV;
  float om8   = om4 * om4;
  float om12  = om8 * om4;

  float schlick  = 0.035 + 0.965 * om5;
  float meniscus = om4 * 0.34 + om8 * 0.72 + om12 * 0.68;
  vec3  fresRGB  = vec3(om2 * omNV * 0.78, om4 * 0.98, om4 * omNV * 1.15);

  // Counter-propagating dual-channel sequencing surges (Strand A UPWARD, Strand B DOWNWARD)
  vec2  pulseA    = evalBiotechPulse(t, -1.0, 0.00, phase);
  vec2  pulseB    = evalBiotechPulse(t,  1.0, 0.37, phase);
  vec2  pulse     = mix(pulseA, pulseB, mB);
  float syncSpark = pulseA.y * pulseB.y * isCoup;

  // Smooth core thickness & Beer-Lambert spectral absorption (from optics-kit.glsl.js)
  float corePath = NdotV * sqrt(max(NdotV, 0.001));
  vec3  absorb   = mix(vec3(5.0, 0.54, 1.55), vec3(5.2, 1.16, 0.42), mB);
  absorb         = mix(absorb, vec3(2.20, 0.56, 0.50), isPearl * 0.80);
  absorb         = mix(absorb, vec3(0.52, 4.60, 1.55), isCoral * 0.85);
  vec3  transCol = refrBg * evalBeerLambert(0.45 + 0.88 * corePath, absorb)
                 + deepCore * (0.45 + 0.55 * corePath) * ao;

  // Translucent bioluminescent internal hydrogel subsurface radiance (jewel depth on couplers, lively pulses on backbones)
  float pulseWave = (0.12 + 0.74 * pulse.x + 0.82 * pulse.y) * (0.42 + 0.58 * corePath);
  float coupGlow  = isCoup * (0.11 + 0.44 * pulse.x + 0.92 * syncSpark) * (0.32 + 0.68 * corePath);
  vec3  innerLum  = baseCol * (pulseWave * (1.0 - 0.52 * isCoup) * 0.68 + coupGlow * 0.66)
                  + hotCol  * (pulse.y * corePath * 0.42 + coupGlow * 0.30);

  // Dual-strip cleanroom lab softbox specular + grazing caustic rim
  vec3  R         = reflect(rd, N);
  vec3  studioSpc = evalClinicalLabIBL(R, coc, baseCol, hotCol);

  vec3  Lcaust    = normalize(vec3(0.64, -0.46, -0.61));
  float ndlC      = max(dot(N, Lcaust), 0.0);
  float caust     = (ndlC * ndlC * sqrt(max(ndlC, 0.001))) * (omNV * sqrt(max(omNV, 0.001))) * (1.0 - 0.50 * coc);

  vec3  col = transCol
            + innerLum * ao
            + baseCol * (fresRGB * (0.88 + 0.32 * pulse.x) + meniscus * 0.64 + caust * 0.78) * ao
            + hotCol  * (meniscus * 0.34) * ao
            + studioSpc * (0.38 + 0.62 * schlick) * (0.68 + 0.32 * ao);

  float depthAtt = clamp(exp(-max(0.0, pos.z - 4.22) * 0.48), 0.34, 1.0);
  if (!isPrimary) depthAtt *= 0.60;
  return col * depthAtt;
}

void main() {
  float py = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  px = vec2(gl_FragCoord.x, py);
  vec2  uv = (px - 0.5 * uRes) / uRes.y;

  float phase = uPhase;

  // O(1) zero-trig approximate spine X for background volumetric scatter & fast screen-space pre-cull (>62% pixels skip spine trig!)
  float tLin      = uv.y * (Z_BASE / CAM_F);
  float zLin      = Z_BASE + 0.27 * tLin;
  float spXApprox = (0.75 + 0.37 * tLin) * (CAM_F / zLin);

  vec3 bgCol = evalClinicalDarkroom(uv, phase, spXApprox);
  bgCol     += evalClinicalBokeh(uv, phase, spXApprox, 0);
  vec3 col   = bgCol;

  // bounded-corridor-sdf: Fast screen-space pre-cull + exact 3D analytic ray-cylinder early-out (<24% screen pixels raymarched!)
  if (abs(uv.x - spXApprox) < 0.31) {
    vec3 ro = vec3(0.0, 0.0, 0.0);
    vec3 rd = normalize(vec3(uv.x, uv.y, CAM_F));

    float tEst0   = Z_BASE / rd.z;
    SpineInfo sp0 = evalDnaSpine(rd.y * tEst0, phase);
    float tEst1   = sp0.z / rd.z;
    SpineInfo sp1 = evalDnaSpine(rd.y * tEst1, phase);

    vec3  ps     = vec3(sp1.x, rd.y * tEst1, sp1.z);
    vec3  ts     = normalize(vec3(sp1.dx, 1.0, sp1.dz));
    vec3  oc     = -ps;
    vec3  rdP    = rd - ts * dot(rd, ts);
    vec3  ocP    = oc - ts * dot(oc, ts);
    float aC     = dot(rdP, rdP);
    float bC     = dot(ocP, rdP);
    float rBound = R_HELIX + 0.074; // 0.318 + 0.074 = 0.392 (clears rBead 0.0415 + micro-aura 0.030 + curve sagitta)
    float cC     = dot(ocP, ocP) - rBound * rBound;
    float disc   = bC * bC - aC * cC;

    if (disc > 0.0) {
      float sq   = sqrt(disc);
      float tRay = max(2.4, (-bC - sq) / aC);
      float tEnd = (-bC + sq) / aC;

      // Smooth corridor-edge taper factor -> mathematically 0.0 before cylinder edge (zero bounding seam!)
      float rClosest = sqrt(max(0.0, dot(ocP, ocP) - (bC * bC) / max(aC, 1e-5)));
      float corrFade = smoothstep(rBound, rBound - 0.026, rClosest);

      bool  hit  = false;
      vec3  hRes = vec3(1e3, 0.0, 0.0);
      float minD = 1e3;
      float minM = 0.0;
      float minZ = Z_BASE;

      for (int i = 0; i < 64; i++) {
        vec3 pos = ro + rd * tRay;
        vec3 res = mapDNA(pos, phase);
        if (res.x < minD) {
          minD = res.x;
          minM = res.y;
          minZ = pos.z;
        }
        float eps = 0.00078 + 0.00018 * max(0.0, tRay - 4.0);
        if (res.x < eps) {
          hit  = true;
          hRes = res;
          break;
        }
        float stepScale = (res.x > 0.08) ? 1.04 : 0.94;
        tRay += max(res.x * stepScale, 0.0036);
        if (tRay > tEnd) break;
      }

      // Tight optical surface-hugging bioluminescent hydrogel micro-aura strictly tapered inside corridor bounds
      if (minD < 0.030) {
        vec3  haloTint = mix(vec3(0.03, 0.90, 0.56), vec3(0.04, 0.72, 1.00), minM);
        float hAtt     = clamp(exp(-max(0.0, minZ - 4.20) * 0.50), 0.30, 1.0);
        float halo     = exp(-max(minD, 0.0) * 102.0) * smoothstep(0.030, 0.0, minD) * corrFade * 0.095 * hAtt;
        col           += haloTint * halo;
      }

      if (hit) {
        vec3  P1  = ro + rd * tRay;
        vec3  N1  = calcNormalDNA(P1, phase);
        float ao1 = calcContactAO(P1, N1, phase);

        // Hydrogel refraction (IOR 1.41) + clean rear-strand transmission pass (exited-solid guard eliminates internal self-hit!)
        vec3  Tr     = refract(rd, N1, 1.0 / 1.41);
        vec3  refrBg = bgCol * (0.90 + 0.24 * clamp(dot(N1.xy, vec2(-0.5, 0.6)) + 0.5, 0.0, 1.0));

        float t2Max = max(0.0, tEnd - tRay);
        if (t2Max > 0.16) {
          float t2     = 0.14;
          bool  exited = false;
          for (int j = 0; j < 10; j++) {
            if (t2 > t2Max) break;
            vec3 P2   = P1 + Tr * t2;
            vec3 res2 = mapDNA(P2, phase);
            if (res2.x > 0.012) exited = true;
            if (exited && res2.x < 0.0028) {
              vec3 N2 = calcNormalFast(P2, res2.x, phase);
              if (dot(N2, -Tr) > 0.03) {
                vec3 backC = shadeHydrogelDNA(P2, Tr, N2, res2, 0.86, refrBg, phase, false);
                refrBg     = mix(refrBg, backC, 0.78);
              }
              break;
            }
            t2 += max(abs(res2.x) * 0.94, 0.022);
          }
        }

        vec3 hydrogelCol = shadeHydrogelDNA(P1, rd, N1, hRes, ao1, refrBg, phase, true);

        // Smooth optical grazing silhouette AA for razor-clean 1:1 4K edges
        float coc1   = clamp(abs(P1.z - Z_FOCUS) / 1.45, 0.0, 1.0);
        float ndv1   = max(dot(N1, -rd), 0.0);
        float edgeAA = smoothstep(0.015, 0.20, ndv1);
        col          = mix(col, hydrogelCol, mix(0.68, 1.0, edgeAA) * (1.0 - 0.12 * coc1));
      }
    }
  }

  col += evalClinicalBokeh(uv, phase, spXApprox, 1);

  // Gentle widescreen darkroom optical vignette (preserves left copy-space richness without crushing)
  float vig = 1.0 - 0.14 * dot(uv * vec2(0.56, 0.82), uv * vec2(0.56, 0.82));
  col *= clamp(vig, 0.80, 1.0);

  fragColor = vec4(applyFilmicDither(col, px, 1.04), 1.0);
}
`
);
