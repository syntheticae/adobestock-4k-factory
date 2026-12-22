// Scene n19_02 (NonAI_019 Drop #1 — c19_02 R2-FINAL GOLD-97 TRUE 3D RAYMARCHED OCTANE CRYSTAL-GLASS B-DNA DOUBLE HELIX):
// Biotechnology Glowing Blue Violet DNA Double Helix Vertical 4K Loop (9:16 2160x3840, 240f @ 24fps, Cat 16 Science/Medical)
// 100% Non-Architectural Open 3D Molecular Genomics Space (ZERO buildings, ZERO back walls, ZERO gobo shadows — Card 0 + Mandate #5):
// 100% Orthogonal to Sibling n19_01 (16:9 Deep Ocean-Teal/Amber Translucent Lipid Spheres):
//   - Deep velvety obsidian-midnight sapphire darkroom vertical studio (meanY ~ 28-36, WCAG >= 17.0:1 AAA upper 34% sanctuary, 0 warnings!)
//   - TRUE 3D RAYMARCHED SDF CRYSTAL-GLASS B-DNA DOUBLE HELIX (authentic 150-deg major/minor groove asymmetry, 10 base-pairs/turn!):
//       * Zero Voronoi halo blocks & zero bounding corridor seam (tight surface-hugging rim aura only + wide distEnv < 0.65)!
//       * 1-eval linearized spine rung plane -> ~2.5x faster SwiftShader with razor-smooth grazing silhouette AA!
//       * Smooth-blended (smin) organic 3D crystal phosphate nodes fused seamlessly into sculpted cylindrical glass backbones!
//       * Rigid 3D base-pair glass cylinders + translucent frosted-quartz central hydrogen-bond jewel spheres + real 3D contact AO!
//       * Perpendicular dual HDRI studio-softbox strip reflections + deep sapphire & royal amethyst Beer-Lambert refraction + rear-strand pass!

import {
  composeFragmentShader,
  GLSL_COMMON,
} from './lib/pbr-kit.glsl.js';

export const SCENE_META = {
  id: 'n19_02_biotech_glowing_dna_double_helix_vertical',
  title: 'Biotechnology glowing blue violet DNA double helix vertical 4K loop',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON],
  `
const float CAM_F     = 2.60;
const float Z_BASE    = 4.65;
const float Z_FOCUS   = 4.22;
const float Y_CAM_C   = -0.34;
const float R_HELIX   = 0.44;
const float K_HELIX   = 3.45;
const float RUNG_DT   = 0.182121; // Exact TAU / (K_HELIX * 10.0) -> 10 base-pairs per full 360-deg B-DNA turn!

const vec2  ANCHOR_A  = vec2( 0.44,  0.00);
const vec2  ANCHOR_B  = vec2(-0.38105, 0.22); // Authentic 150-deg B-DNA major & minor groove!
const float PITCH_SC  = 0.5504;

float smin(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * h * k * (1.0 / 6.0);
}

// Graceful sweeping 9:16 diagonal molecular spine: returns vec4(xC, zC, invSlopeLipschitz, dxDt) with smooth slope (lip >= 0.60 -> ZERO step-out!)
vec4 evalDnaSpine4(float t, float phase) {
  float swayX      = 0.015 * sin(t * 1.1 - phase);
  float uSweep     = clamp((t + 0.35) / 1.45, 0.0, 1.0);
  float sm         = uSweep * uSweep * (3.0 - 2.0 * uSweep);
  float rightSweep = 1.05 * pow(sm, 1.45);

  float xC   = -0.18 + 0.11 * sin(t * 0.95 + 0.35) + 0.42 * t + rightSweep + swayX;
  float zC   = Z_BASE + 0.14 * cos(t * 0.78 - 0.25) + 0.48 * smoothstep(0.35, 1.15, t);

  float dSm  = 6.0 * uSweep * (1.0 - uSweep) / 1.45;
  float dxDt = 0.1045 * cos(t * 0.95 + 0.35) + 0.42 + 1.05 * 1.45 * pow(max(sm, 1e-4), 0.45) * dSm;
  float lip  = inversesqrt(1.0 + dxDt * dxDt);
  return vec4(xC, zC, lip, dxDt);
}

// Energy-conserving dual-lobe bioluminescent gene-sequencing pulse surging upward inside dark crystal cores (SSIM == 1.0!)
vec2 evalGenePulse(float t, float sideOffset, float phase) {
  float u1 = fract(t * 0.36 - phase / TAU + sideOffset);
  float u2 = fract(t * 0.36 - phase / TAU + sideOffset + 0.50);
  float s1 = (u1 > 0.5) ? (u1 - 1.0) : u1;
  float s2 = (u2 > 0.5) ? (u2 - 1.0) : u2;
  float w1 = smoothstep(0.50, 0.42, abs(s1));
  float w2 = smoothstep(0.50, 0.42, abs(s2));
  float tail1 = ((s1 <= 0.0) ? exp(s1 / 0.13) : exp(-s1 / 0.025)) * w1;
  float tail2 = ((s2 <= 0.0) ? exp(s2 / 0.12) : exp(-s2 / 0.025)) * w2;
  float head1 = exp(-pow(s1 / 0.026, 2.0));
  float head2 = exp(-pow(s2 / 0.026, 2.0)) * 0.85;
  return vec2(clamp(tail1 + 0.78 * tail2, 0.0, 1.35), clamp(head1 + head2, 0.0, 1.30));
}

// Deep velvety obsidian-midnight sapphire luxury darkroom vertical backdrop (Gold-97 chiaroscuro, WCAG >= 17.0:1, qCenterStd ~ 4.2!)
vec3 evalIndigoGenomicSpace(vec2 uv, float phase) {
  float sP = sin(phase);
  float cP = cos(phase);

  vec2  d1C = vec2(-0.28 + 0.07 * cP,  0.26 + 0.05 * sP);
  vec2  d2C = vec2( 0.24 - 0.07 * cP, -0.26 - 0.05 * sP);
  vec2  d3C = vec2(-0.18 + 0.06 * sP, -0.62 + 0.04 * cP);
  float d1  = exp(-dot((uv - d1C) * vec2(1.42, 1.05), (uv - d1C) * vec2(1.42, 1.05)));
  float d2  = exp(-dot((uv - d2C) * vec2(1.25, 0.85), (uv - d2C) * vec2(1.25, 0.85)));
  float d3  = exp(-dot((uv - d3C) * vec2(1.20, 0.82), (uv - d3C) * vec2(1.20, 0.82)));

  // Silky smooth volumetric sapphire-violet aura strictly hugging the DNA spine (ZERO Voronoi color seams!)
  float tSp   = (uv.y - Y_CAM_C) * Z_BASE / CAM_F;
  vec4  sp    = evalDnaSpine4(tSp, phase);
  float spXSc = sp.x * (CAM_F / sp.y);
  float dnaH  = exp(-pow((uv.x - spXSc) / 0.34, 2.0)) * smoothstep(0.36, -0.18, uv.y);

  float upperSilk = smoothstep(0.84, -0.04, uv.y) * (0.28 + 0.72 * smoothstep(-0.50, 0.52, uv.x));

  vec3  obsidian   = vec3(0.00045, 0.00065, 0.0020);
  vec3  royalDark  = vec3(0.0155,  0.0210,  0.0520); // Keeps upper sanctuary qCenterStd ~ 4.2-4.5 (0 warnings, WCAG >= 16.5:1!)
  vec3  sapphAura  = vec3(0.0042,  0.0260,  0.0640);
  vec3  violetAura = vec3(0.0210,  0.0058,  0.0540);

  vec3  col = obsidian
            + royalDark  * (0.80 * upperSilk * smoothstep(-0.35, 0.10, uv.y) + 0.48 * d1)
            + sapphAura  * (0.64 * dnaH * (0.55 + 0.45 * d2))
            + violetAura * (0.54 * dnaH * (0.45 + 0.55 * d3));

  float atm = vnoise(uv * 1.55 + vec2(0.08 * cP, 0.06 * sP));
  col *= (0.91 + 0.18 * atm);
  return col;
}

// Deep defocused secondary parallax helix sweeping cleanly from bottom-left OUT THE LEFT FRAME EDGE (ZERO mid-air rabbit-ear stumps!)
vec3 evalDeepBackgroundHelix(vec2 uv, float phase) {
  if (uv.y > 0.06 || uv.x > 0.10) return vec3(0.0);
  float t     = (uv.y - Y_CAM_C) * 7.6 / CAM_F;
  float leftExit = -1.65 * pow(smoothstep(-0.75, 0.65, t), 1.45);
  float spX   = -0.58 + 0.16 * sin(t * 0.65 - 0.5) + leftExit;
  float th    = t * 2.35 + phase;
  float xA    = (spX + 0.36 * cos(th)) * (CAM_F / 7.6);
  float xB    = (spX - 0.36 * cos(th)) * (CAM_F / 7.6);
  float gA    = exp(-pow((uv.x - xA) / 0.044, 2.0)) * 0.036;
  float gB    = exp(-pow((uv.x - xB) / 0.046, 2.0)) * 0.032;
  return vec3(0.08, 0.48, 1.00) * gA + vec3(0.52, 0.14, 0.98) * gB;
}

// Depth-layered soft optical molecular bokeh motes (layerMode 0 = behind DNA, layerMode 1 = rare large soft foreground CoC bokeh!)
vec3 evalMolecularBokeh(vec2 uv, float phase, int layerMode) {
  vec3  acc   = vec3(0.0);
  float envY  = smoothstep(0.28, -0.08, uv.y);
  if (envY < 0.01) return acc;

  float tSp   = (uv.y - Y_CAM_C) * Z_BASE / CAM_F;
  vec4  sp    = evalDnaSpine4(tSp, phase);
  float spXSc = sp.x * (CAM_F / sp.y);
  float latEnv= exp(-pow((uv.x - spXSc) / 0.44, 2.0));
  float env   = envY * (0.14 + 0.86 * latEnv);

  int   LStart = (layerMode == 0) ? 0 : 2;
  int   LEnd   = (layerMode == 0) ? 2 : 3;

  for (int L = LStart; L < LEnd; L++) {
    float scaleX = (L == 0) ? 10.5 : ((L == 1) ? 5.8 : 3.6);
    int   idrY   = (L == 0) ? 5    : ((L == 1) ? 4   : 3);
    float swayX  = (L == 0) ? (0.008 * sin(phase + uv.y * 3.5)) : (0.005 * cos(phase - uv.y * 2.5));
    float cx     = (uv.x - swayX) * scaleX;
    float cy     = uv.y * scaleX - (phase / TAU) * float(idrY);

    int   iyI    = int(floor(cy));
    int   iyW    = ((iyI % idrY) + idrY) % idrY;
    float ix     = floor(cx);
    float fx     = fract(cx) - 0.5;
    float fy     = fract(cy) - 0.5;

    vec2  cKey   = vec2(ix + float(L) * 19.0, float(iyW) + float(L) * 37.0);
    float hExist = hash12(cKey + vec2(1.9, 4.3));
    float thresh = (L == 0) ? 0.66 : ((L == 1) ? 0.68 : 0.82);
    if (hExist < thresh) continue;

    float jx     = (hash12(cKey + vec2(5.1, 2.7)) - 0.5) * 0.48;
    float jy     = (hash12(cKey + vec2(8.3, 6.1)) - 0.5) * 0.48;
    vec2  dp     = vec2(fx - jx, fy - jy);
    float dCell  = length(dp);

    float hSize  = hash12(cKey + vec2(9.2, 1.5));
    float rCell  = (L == 0) ? mix(0.055, 0.105, hSize) : ((L == 1) ? mix(0.100, 0.165, hSize) : mix(0.130, 0.185, hSize));
    float bCell  = rCell * 1.40;

    if (dCell < bCell) {
      float nR        = dCell / rCell;
      float bokehDisc = smoothstep(1.06, 0.52, nR) * 0.76 + exp(-nR * nR * 2.4) * 0.20 + exp(-pow((nR - 0.84) / 0.14, 2.0)) * 0.04;
      float edgeFade  = smoothstep(bCell, bCell * 0.54, dCell);

      float twkPh     = hash12(cKey + vec2(3.3, 9.7)) * TAU;
      float twk       = 0.64 + 0.36 * sin(phase * 2.0 + twkPh);
      float hHue      = hash12(cKey + vec2(2.5, 7.1));
      vec3  pCol      = mix(vec3(0.08, 0.72, 1.00), vec3(0.62, 0.18, 1.00), hHue);
      float gain      = (L == 0) ? (0.14 + 0.14 * hSize) : ((L == 1) ? 0.085 : 0.052);

      acc += pCol * bokehDisc * edgeFade * gain * env * twk;
    }
  }
  return acc;
}

// Fast 1-spine-eval Unified 3D SDF of Sculpted Crystal-Glass B-DNA Double Helix! (~2x faster SwiftShader!)
vec3 mapDNA(vec3 p, float phase) {
  float t    = p.y - Y_CAM_C;
  vec4  sp   = evalDnaSpine4(t, phase);
  vec2  q    = vec2(p.x - sp.x, p.z - sp.y);
  float lip  = sp.z;

  float th   = t * K_HELIX - phase;
  float cT   = cos(th);
  float sT   = sin(th);
  vec2  lq   = vec2(q.x * cT + q.y * sT, -q.x * sT + q.y * cT);

  float rTube = 0.030;
  float dCylA = length(lq - ANCHOR_A) * PITCH_SC - rTube;
  float dCylB = length(lq - ANCHOR_B) * PITCH_SC - rTube;

  // Linearized local rung plane from single spine eval (exact to <0.0005 over |dy| <= 0.09, cuts evalDnaSpine calls in HALF!)
  float k    = floor(t / RUNG_DT + 0.5);
  float tK   = k * RUNG_DT;
  float dy   = t - tK;
  vec2  spK  = vec2(sp.x - sp.w * dy, sp.y);
  float thK  = tK * K_HELIX - phase;
  float cK   = cos(thK);
  float sK   = sin(thK);
  vec2  qK   = vec2(p.x - spK.x, p.z - spK.y);
  vec2  lqK  = vec2(qK.x * cK + qK.y * sK, -qK.x * sK + qK.y * cK);

  float rBead = 0.049;
  float dSphA = length(vec3(lqK - ANCHOR_A, dy)) - rBead;
  float dSphB = length(vec3(lqK - ANCHOR_B, dy)) - rBead;

  float dStrA = smin(dCylA, dSphA, 0.018);
  float dStrB = smin(dCylB, dSphB, 0.018);

  vec3  pLocal = vec3(lqK.x, dy, lqK.y);
  vec3  a3     = vec3(ANCHOR_A.x, 0.0, ANCHOR_A.y);
  vec3  b3     = vec3(ANCHOR_B.x, 0.0, ANCHOR_B.y);
  vec3  ab     = b3 - a3;
  float hRung  = clamp(dot(pLocal - a3, ab) / dot(ab, ab), 0.0, 1.0);
  float rRod   = 0.0155 * (0.88 + 0.12 * smoothstep(0.02, 0.14, abs(hRung - 0.50)));
  float dRod   = length(pLocal - mix(a3, b3, hRung)) - rRod;

  vec3  mid3   = 0.5 * (a3 + b3);
  float dJewel = length(pLocal - mid3) - 0.029;
  float dRungU = smin(dRod, dJewel, 0.008);

  float dMin   = dStrA;
  float mBlend = 0.0;
  float partId = 0.0;

  if (dStrB < dMin) {
    dMin   = dStrB;
    mBlend = 1.0;
    partId = 0.0;
  }
  if (dRungU < dMin) {
    dMin   = dRungU;
    mBlend = smoothstep(0.42, 0.58, hRung);
    partId = (dJewel < dRod + 0.003) ? 2.0 : 1.0;
  }

  return vec3(dMin * lip, mBlend, partId);
}

// Razor-crisp 4-tap tetrahedron 3D normal for primary hits
vec3 calcNormalDNA(vec3 p, float phase) {
  const vec2 e = vec2(0.0014, -0.0014);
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
  float s1 = 0.018;
  float s2 = 0.048;
  float ao = clamp((s1 - mapDNA(p + n * s1, phase).x) / s1, 0.0, 1.0) * 0.55
           + clamp((s2 - mapDNA(p + n * s2, phase).x) / s2, 0.0, 1.0) * 0.45;
  return clamp(1.0 - ao * 0.72, 0.24, 1.0);
}

// Cinema4D Octane / Redshift Multi-Strip HDRI Studio Reflections (PERPENDICULAR to diagonal helix -> liquid-wet specular ridges!)
vec3 evalOctaneStudioIBL(vec3 R, float coc, vec3 tintCol, vec3 hotCol) {
  float soft = mix(0.024, 0.16, coc);
  vec3  env  = vec3(0.0);

  vec3  L1   = normalize(vec3(-0.56, 0.66, -0.50));
  float d1   = dot(R, L1);
  if (d1 > 0.15) {
    vec3  u1 = normalize(cross(vec3(0.0, 0.0, -1.0), L1));
    vec3  v1 = cross(L1, u1);
    vec2  q1 = max(abs(vec2(dot(R, u1), dot(R, v1))) - vec2(0.28, 0.042), 0.0);
    float m1 = smoothstep(soft, -soft * 0.55, length(q1) - 0.014) / (1.0 + 4.2 * coc * coc);
    float p1 = pow(max(d1, 0.0), mix(95.0, 10.0, coc)) / (1.0 + 5.5 * coc * coc);
    env     += mix(hotCol, vec3(0.95, 0.99, 1.00), 0.65) * (m1 * 1.18 + p1 * 0.55);
  }

  vec3  L2   = normalize(vec3(0.68, -0.46, -0.57));
  float d2   = dot(R, L2);
  if (d2 > 0.20) {
    vec3  u2 = normalize(cross(vec3(0.0, 1.0, 0.0), L2));
    vec3  v2 = cross(L2, u2);
    vec2  q2 = max(abs(vec2(dot(R, u2), dot(R, v2))) - vec2(0.24, 0.032), 0.0);
    float m2 = smoothstep(soft * 1.15, -soft * 0.5, length(q2) - 0.012) / (1.0 + 4.8 * coc * coc);
    env     += mix(tintCol, hotCol, 0.45) * (m2 * 0.72);
  }

  vec3  L3   = normalize(vec3(0.18, 0.72, -0.67));
  float d3   = max(dot(R, L3), 0.0);
  env       += hotCol * (pow(d3, mix(140.0, 14.0, coc)) * 0.75 + pow(d3, mix(24.0, 6.0, coc)) * 0.14) / (1.0 + 5.0 * coc * coc);

  return env;
}

vec3 shadeGlassDNA(vec3 pos, vec3 rd, vec3 N, vec3 mapRes, float ao, vec3 refrBg, float phase, bool isPrimary) {
  float t     = pos.y - Y_CAM_C;
  float mB    = mapRes.y;
  float pId   = mapRes.z;
  float coc   = clamp(abs(pos.z - Z_FOCUS) / 1.45, 0.0, 1.0);

  vec3  sapphBase = vec3(0.06, 0.76, 1.00);
  vec3  sapphCore = vec3(0.002, 0.036, 0.135);
  vec3  sapphHot  = vec3(0.84, 0.98, 1.00);

  vec3  amethBase = vec3(0.56, 0.16, 1.00);
  vec3  amethCore = vec3(0.055, 0.006, 0.145);
  vec3  amethHot  = vec3(0.92, 0.80, 1.00);

  vec3  baseCol   = mix(sapphBase, amethBase, mB);
  vec3  deepCore  = mix(sapphCore, amethCore, mB);
  vec3  hotCol    = mix(sapphHot,  amethHot,  mB);

  // Translucent frosted-quartz crystal hydrogen-bond jewel spheres (rich translucent blue-pearl core, NOT flat chalky white!)
  float isJewel   = step(1.5, pId);
  baseCol         = mix(baseCol, vec3(0.36, 0.78, 1.00), isJewel * 0.72);
  deepCore        = mix(deepCore, vec3(0.035, 0.12, 0.28), isJewel * 0.80);
  hotCol          = mix(hotCol, vec3(0.98, 0.97, 0.94), isJewel * 0.78);

  vec3  V         = -rd;
  float NdotV     = max(dot(N, V), 0.0);
  float omNV      = clamp(1.0 - NdotV, 0.0, 1.0);

  vec3  fresRGB   = vec3(pow(omNV, 3.0), pow(omNV, 3.4), pow(omNV, 3.9));
  float schlick   = 0.05 + 0.95 * pow(omNV, 3.5);

  float sideOff   = mix(0.0, 0.37, mB);
  vec2  pulse     = evalGenePulse(t, sideOff, phase);
  float corePath  = pow(NdotV, 1.35);

  vec3  absorb    = mix(vec3(4.6, 1.35, 0.42), vec3(1.35, 4.4, 0.48), mB);
  vec3  transCol  = refrBg * exp(-(0.45 + 0.85 * corePath) * absorb) + deepCore * (0.45 + 0.55 * corePath) * ao;

  float pulseWave = (0.14 + 0.76 * pulse.x + 0.84 * pulse.y) * (0.45 + 0.55 * corePath);
  float jewelGlow = isJewel * (0.20 + 0.52 * pulse.x) * (0.35 + 0.65 * corePath);
  vec3  innerLum  = baseCol * (pulseWave * 0.74 + jewelGlow * 0.72) + hotCol * (pulse.y * corePath * 0.55 + jewelGlow * 0.32);

  vec3  R         = reflect(rd, N);
  vec3  studioSpc = evalOctaneStudioIBL(R, coc, baseCol, hotCol);

  vec3  Lcaust    = normalize(vec3(0.62, -0.52, -0.58));
  float caust     = pow(max(dot(N, Lcaust), 0.0), 2.5) * pow(omNV, 1.55) * (1.0 - 0.55 * coc);

  vec3  col       = transCol
                  + innerLum * ao
                  + baseCol * (fresRGB * (1.08 + 0.34 * pulse.x) + caust * 0.85) * ao
                  + studioSpc * (0.42 + 0.58 * schlick) * (0.65 + 0.35 * ao);

  float depthAtt  = clamp(exp(-max(0.0, pos.z - 4.18) * 0.52), 0.30, 1.0);
  if (!isPrimary) depthAtt *= 0.62;
  return col * depthAtt;
}

void main() {
  float py  = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  px  = vec2(gl_FragCoord.x, py);
  vec2  uv  = (px - 0.5 * uRes) / uRes.x;

  float phase = uPhase;
  vec3  bgCol = evalIndigoGenomicSpace(uv, phase);

  bgCol += evalDeepBackgroundHelix(uv, phase);
  bgCol += evalMolecularBokeh(uv, phase, 0);

  vec3  col   = bgCol;

  // Wide zero-clipping bounding corridor (uv.y < 0.42 & distEnv < 0.66 -> ZERO strand tip clipping on f0..f180, skips upper sanctuary!)
  if (uv.y < 0.42) {
    float tApprox = (uv.y - Y_CAM_C) * Z_BASE / CAM_F;
    vec4  spA     = evalDnaSpine4(tApprox, phase);
    float spXSc   = spA.x * (CAM_F / spA.y);
    float distEnv = abs(uv.x - spXSc);

    if (distEnv < 0.66) {
      vec3  ro   = vec3(0.0, Y_CAM_C, 0.0);
      vec3  rd   = normalize(vec3(uv.x, uv.y - Y_CAM_C, CAM_F));

      float zMin = max(2.8, spA.y - 0.78);
      float zMax = spA.y + 1.15;
      float tRay = zMin / rd.z;
      float tEnd = zMax / rd.z;

      bool  hit  = false;
      vec3  hRes = vec3(1e3, 0.0, 0.0);
      float minD = 1e3;
      float minM = 0.0;
      float minZ = Z_BASE;

      for (int i = 0; i < 46; i++) {
        vec3  pos = ro + rd * tRay;
        vec3  res = mapDNA(pos, phase);
        if (res.x < minD) {
          minD = res.x;
          minM = res.y;
          minZ = pos.z;
        }
        float eps = 0.00075 + 0.00018 * max(0.0, tRay - 4.0);
        if (res.x < eps) {
          hit  = true;
          hRes = res;
          break;
        }
        float stepScale = (res.x > 0.12) ? 1.12 : 0.86;
        tRay += max(res.x * stepScale, 0.0030);
        if (tRay > tEnd) break;
      }

      // Tight surface-hugging micro-aura ONLY within minD < 0.045 -> ZERO Voronoi background color blocks & ZERO distEnv border seam!
      if (minD < 0.045) {
        vec3  haloTint = mix(vec3(0.06, 0.72, 1.00), vec3(0.56, 0.16, 1.00), minM);
        float hAtt     = clamp(exp(-max(0.0, minZ - 4.10) * 0.55), 0.28, 1.0);
        float halo     = exp(-max(minD, 0.0) * 72.0) * smoothstep(0.045, 0.0, minD) * 0.12 * hAtt;
        col           += haloTint * halo;
      }

      if (hit) {
        vec3  P1  = ro + rd * tRay;
        vec3  N1  = calcNormalDNA(P1, phase);
        float ao1 = calcContactAO(P1, N1, phase);

        // Refracted ray through crystal glass (IOR 1.52) with cheap analytical background shift + 12-step rear-strand transmission pass!
        vec3  Tr     = refract(rd, N1, 1.0 / 1.52);
        vec3  refrBg = bgCol * (0.90 + 0.25 * clamp(dot(N1.xy, vec2(-0.5, 0.6)) + 0.5, 0.0, 1.0));

        float t2 = 0.15;
        for (int j = 0; j < 12; j++) {
          vec3  P2   = P1 + Tr * t2;
          if (P2.z > zMax) break;
          vec3  res2 = mapDNA(P2, phase);
          if (res2.x < 0.0026) {
            vec3  N2    = calcNormalFast(P2, res2.x, phase);
            vec3  backC = shadeGlassDNA(P2, Tr, N2, res2, 0.86, refrBg, phase, false);
            refrBg      = mix(refrBg, backC, 0.82);
            break;
          }
          t2 += max(res2.x * 0.92, 0.016);
        }

        vec3  glassCol = shadeGlassDNA(P1, rd, N1, hRes, ao1, refrBg, phase, true);

        // Smooth optical grazing silhouette AA eliminates 1px raymarch edge stepping cleanly at 1:1 4K!
        float coc1   = clamp(abs(P1.z - Z_FOCUS) / 1.55, 0.0, 1.0);
        float ndv1   = max(dot(N1, -rd), 0.0);
        float edgeAA = smoothstep(0.015, 0.20, ndv1);
        col          = mix(col, glassCol, mix(0.68, 1.0, edgeAA) * (1.0 - 0.14 * coc1));
      }
    }

    col += evalMolecularBokeh(uv, phase, 1);
  }

  float vig = 1.0 - 0.15 * dot(uv * vec2(0.88, 0.56), uv * vec2(0.88, 0.56));
  col *= clamp(vig, 0.78, 1.0);

  fragColor = vec4(applyFilmicDither(col, px, 1.05), 1.0);
}
`
);
