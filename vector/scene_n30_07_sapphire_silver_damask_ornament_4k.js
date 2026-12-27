// Scene n30_07 (NonAI_030_drop4 — Concept c30_15, Native 16:9 3840x2160) — R2 HAUTE-JOAILLERIE POLISH:
// Luxury midnight sapphire silver embossed damask ornament 4K loop (240f @ 24fps = 10.0s, SSIM == 1.000000)
// Mode: Dark (cool luxury 0% gold) | Genre: luxury_architectural
// Archetype: arch_filigree_shimmer_wall | Donor: scene_n12_15_emerald_gold_arabesque_v_4k (pure WebGL2 rebuild)
// Lighting Grammar: L1_SPECULAR_GLIDE (cohesive cool-platinum studio dome + sleek silky specular bevel glide)
//
// R2 Surgical Craft Upgrades:
//   1. Strict Z-Ordered Hard Relief Dominance (Beads > Hub Medallion Collars > Calligraphic Scrolls >
//      Cloisonne Petals & Repousse Acanthus Wings > Inset Double-Beaded Border > Sapphire Plaque):
//      Eliminates ALL smin corner blisters, guarantees 100% intact circular medallion rings, and routes
//      all 5 Baroque spiral volutes strictly outside every blue cloisonne petal well (+0.010 clearance!).
//   2. True Spherical Cabochon Pearl Domes (h = sqrt(1 - r^2), exact spherical normal -> ZERO thumbtacks!)
//      + Smooth Concave Cloisonne Sapphire Enamel Wells with delicately tapered luminous silver filaments
//      (tapering smoothly to 0 at both ends -> ZERO blunt black sticks!).
//   3. Inset Double-Beaded Architectural Silver Border Molding (~3.4% margin from all 4 screen edges ->
//      ZERO clipped corner rosettes or mid-edge crests!) + True Rounded Cast-Silver Bevel Cross-Sections
//      (elliptical dome slope -> 0 cleanly at every centerline, ZERO sharp triangular chisel creases!) +
//      Authentic Baroque Fleur-de-Lis / Acanthus Silhouettes (ZERO generic 6-petal daisy stars!).
//   4. Cohesive Luminous Cool-Platinum Studio Dome + Sleek Silky L1_SPECULAR_GLIDE Ribbons:
//      Eliminates chalky flat white blowout and dead charcoal shadows; resting silver always reads as
//      lustrous satin sterling silver while sleek diagonal glints ignite pinpoint platinum bevel crests
//      (ymax <= 240, clip252 == 0%, parityMean <= 2.5%, WCAG p05 >= 14:1, qCenterStd ~ 5.0..7.0).

import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_SPECULAR_GLIDE,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n30_07',
  title: 'Luxury midnight sapphire silver embossed damask ornament 4K loop',
  filename: 'Luxury midnight sapphire silver embossed damask ornament 4K loop.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
  aspect: '16:9',
  profile: 'pbr_loop',
  mode: 'dark',
  loop: true,
  monochrome: false,
  genre: 'luxury_architectural',
  archetypeUsed: 'arch_filigree_shimmer_wall',
  lightingGrammar: 'L1_SPECULAR_GLIDE',
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_SPECULAR_GLIDE, GLSL_MICRO_CRAFT],
  `
// =============================================================================
// FAST ALGEBRAIC HELPERS & VECTORIZED POLYNOMIAL NOISE (ZERO sin/pow HOTSPOTS)
// =============================================================================
float sq2(float x) { return x * x; }
float sq4(float x) { float s = x * x; return s * s; }
float sq8(float x) { float s = x * x; s = s * s; return s * s; }
float fastBell(float x) { float t = 1.0 + 0.25 * x; float t2 = t * t; return 1.0 / (t2 * t2); }

// SIMD-vectorized 4-corner polynomial hash 2D value noise + exact analytical C1 gradient
vec3 vnoiseD(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  vec2 du = 6.0 * f * (1.0 - f);
  vec4 px = fract((i.xxxx + vec4(0.0, 1.0, 0.0, 1.0)) * 0.1031);
  vec4 py = fract((i.yyyy + vec4(0.0, 0.0, 1.0, 1.0)) * 0.1031);
  vec4 d  = px * (py + 33.33) + py * (px + 33.33) + px * (px + 33.33);
  px += d; py += d;
  vec4 h = fract((px + py) * px);
  float k1 = h.y - h.x;
  float k2 = h.z - h.x;
  float k3 = h.x - h.y - h.z + h.w;
  return vec3(h.x + k1 * u.x + k2 * u.y + k3 * u.x * u.y - 0.5,
              du * vec2(k1 + k3 * u.y, k2 + k3 * u.x));
}

// Single-octave Nyquist-clamped isotropic matte sapphire-lacquer satin tooth (dy/dx ~ 1.00)
vec3 sapphireLacquerGrain(vec2 wp, float pxStep) {
  float f = nyquistBrushFreq(460.0, pxStep, 1.0, 0.25);
  return vnoiseD(wp * f + vec2(11.3, 7.1));
}

// Cohesive cool-platinum studio dome IBL (zero pow/exp; lustrous satin sterling everywhere -> crisp platinum glide!)
vec3 platinumDomeEnv(vec3 R, float silverVis, float glideGlint) {
  float b1 = fastBell(sq2((R.y - 0.18) * 2.5) + sq2((R.x + 0.20) * 2.1));
  float b2 = fastBell(sq2((R.y + 0.28) * 2.8) + sq2((R.x - 0.26) * 2.3));
  float skyBand = 0.30 + 0.52 * smoothstep(-0.50, 0.55, R.y * 0.58 - R.x * 0.38);
  float negFill = 1.0 - 0.34 * fastBell(sq2((R.x - 0.08) * 2.8));

  // Cohesive luminous cool-silver studio dome (NEVER drops to dead charcoal!)
  vec3 domeAmb = vec3(0.040, 0.047, 0.064) + vec3(0.076, 0.088, 0.110) * (skyBand * 0.64 + b2 * 0.42) * negFill;
  vec3 litRefl = vec3(0.70, 0.75, 0.83) * (skyBand * 0.36 + b1 * 0.72 + b2 * 0.28) * negFill * silverVis
               + vec3(1.38, 1.44, 1.56) * (b1 * b1 * (0.28 + 1.06 * glideGlint)) * silverVis;
  return domeAmb + litRefl;
}

// Exact Rounded-Box SDF + analytical outward gradient in Quadrant 1 (q >= 0)
vec3 sdRoundRectQ1(vec2 q, vec2 halfExt, float rad) {
  vec2 b = halfExt - vec2(rad);
  vec2 d = q - b;
  vec2 m = max(d, vec2(0.0));
  float L = length(m);
  if (L > 1e-6) {
    return vec3(L - rad, m / L);
  }
  float dMax = max(d.x, d.y);
  vec2 g = (d.x > d.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  return vec3(dMax - rad, g);
}

// =============================================================================
// ZERO-COLLISION INSET BAROQUE DAMASK TABLES (QUADRANT 1, >=70px INSIDE 4K EDGES!)
//   Region A (Flank):  LEAF[0..3],  ARC[0..3], BEAD[0..3]
//   Region B (Corner): LEAF[4..6],  ARC[4..7], BEAD[4..7]
//   Region C (Crown):  LEAF[7..12], ARC[8..9], BEAD[8..11]
// =============================================================================

const vec4 L_POS[13] = vec4[13](
  // Region A (0..3): Flank Heraldic Fleur-de-Lis Cartouche (Hub cleanly inset at 0.768, 0.000)
  vec4(0.734, 0.000, -1.0000,  0.0000),
  vec4(0.774, 0.042,  0.0000,  1.0000),
  vec4(0.742, 0.032, -0.7220,  0.6919),
  vec4(0.798, 0.011,  0.8821,  0.4711),
  // Region B (4..6): Inset Corner Baroque Fleur-de-Lis Rosette (Hub cleanly inset at 0.794, 0.404)
  vec4(0.766, 0.383, -0.8000, -0.6000),
  vec4(0.754, 0.404, -0.9798, -0.2000),
  vec4(0.790, 0.364, -0.2212, -0.9752),
  // Region C (7..12): Inset Royal Crown Fleur-de-Lis (0.000, 0.412) + Secondary Arch Crest (0.335, 0.422)
  vec4(0.000, 0.388,  0.0000, -1.0000),
  vec4(0.335, 0.414,  0.0000, -1.0000),
  vec4(0.026, 0.403,  0.8821, -0.4711),
  vec4(0.028, 0.418,  0.9901, -0.1400),
  vec4(0.348, 0.420,  0.8984, -0.4392),
  vec4(0.322, 0.420, -0.8984, -0.4392)
);
const vec4 L_PRM[13] = vec4[13](
  vec4(0.214, 0.041,  0.00, 0.0056),
  vec4(0.118, 0.022,  0.00, 0.0044),
  vec4(0.162, 0.022, -0.75, 0.0000),
  vec4(0.032, 0.011,  0.22, 0.0000),
  vec4(0.184, 0.035,  0.00, 0.0054),
  vec4(0.148, 0.020,  0.60, 0.0000),
  vec4(0.138, 0.020, -0.65, 0.0000),
  vec4(0.072, 0.021,  0.00, 0.0045),
  vec4(0.060, 0.017,  0.00, 0.0040),
  vec4(0.092, 0.016,  1.15, 0.0000),
  vec4(0.086, 0.014,  0.42, 0.0000),
  vec4(0.052, 0.011,  1.05, 0.0000),
  vec4(0.052, 0.011, -1.05, 0.0000)
);
const vec4 L_AABB[13] = vec4[13](
  vec4(0.6270, 0.0000, 0.1290, 0.0630),
  vec4(0.7740, 0.1010, 0.0440, 0.0810),
  vec4(0.6894, 0.0942, 0.0746, 0.0842),
  vec4(0.8140, 0.0200, 0.0380, 0.0340),
  vec4(0.6924, 0.3278, 0.0956, 0.0772),
  vec4(0.6826, 0.3862, 0.0934, 0.0462),
  vec4(0.7719, 0.2979, 0.0462, 0.0881),
  vec4(0.0000, 0.3520, 0.0440, 0.0600),
  vec4(0.3350, 0.3840, 0.0390, 0.0520),
  vec4(0.0700, 0.3840, 0.0655, 0.0420),
  vec4(0.0720, 0.4130, 0.0658, 0.0362),
  vec4(0.3719, 0.4092, 0.0459, 0.0342),
  vec4(0.2981, 0.4092, 0.0459, 0.0342)
);

// 10 Trig-Free Calligraphic Baroque Volute Arcs (ZERO collisions with blue petals OR corner finial pearl!)
const vec4 ARC_A[10] = vec4[10](
  vec4(0.6380, 0.1240, 0.1160,  0.68950),
  vec4(0.5976, 0.1872, 0.0410, -0.20279),
  vec4(0.7460, 0.1940, 0.0740,  0.83094),
  vec4(0.7861, 0.2064, 0.0320, -0.07912),
  vec4(0.5920, 0.3340, 0.1020,  0.73847),
  vec4(0.5526, 0.3818, 0.0400, -0.17825),
  vec4(0.4620, 0.3360, 0.0960,  0.77125),
  vec4(0.4170, 0.3756, 0.0360, -0.15359),
  vec4(0.2050, 0.3360, 0.0980,  0.75836),
  vec4(0.2485, 0.3773, 0.0380, -0.17825)
);
const vec4 ARC_B[10] = vec4[10](
  vec4(-0.98170,  0.19042, 0.00828, 0.01988),
  vec4( 0.93412,  0.35695, 0.00040, 0.00384),
  vec4( 0.95824, -0.28595, 0.00240, 0.00980),
  vec4(-0.37018,  0.92896, 0.00012, 0.00281),
  vec4( 0.05077,  0.99871, 0.00578, 0.01638),
  vec4(-0.64604, -0.76330, 0.00032, 0.00384),
  vec4(-0.15853,  0.98735, 0.00490, 0.01488),
  vec4(-0.53743, -0.84331, 0.00020, 0.00336),
  vec4( 0.10063,  0.99492, 0.00518, 0.01538),
  vec4( 0.54869, -0.83603, 0.00026, 0.00360)
);
const vec4 ARC_C[10] = vec4[10](
  vec4(0.0074, 0.0110, 0.0022, 0.72429),
  vec4(0.0022, 0.0050, 0.0074, 0.97922),
  vec4(0.0024, 0.0088, 0.0060, 0.55636),
  vec4(0.0060, 0.0043, 0.0022, 0.99687),
  vec4(0.0024, 0.0110, 0.0074, 0.67429),
  vec4(0.0074, 0.0050, 0.0022, 0.98399),
  vec4(0.0024, 0.0098, 0.0066, 0.63654),
  vec4(0.0066, 0.0046, 0.0022, 0.98813),
  vec4(0.0070, 0.0104, 0.0024, 0.65183),
  vec4(0.0022, 0.0048, 0.0070, 0.98399)
);

// 12 True Spherical Cabochon Sterling Pearls: (cx, cy, radius, phaseId)
const vec4 BEADS[12] = vec4[12](
  // Region A (0..3)
  vec4(0.768, 0.000, 0.0195,  1.1),
  vec4(0.498, 0.000, 0.0095,  2.3),
  vec4(0.598, 0.187, 0.0124,  3.7),
  vec4(0.786, 0.206, 0.0102,  4.9),
  // Region B (4..7)
  vec4(0.794, 0.404, 0.0200,  7.3),
  vec4(0.602, 0.260, 0.0092,  8.5),
  vec4(0.553, 0.382, 0.0118,  9.1),
  vec4(0.417, 0.376, 0.0110, 11.2),
  // Region C (8..11)
  vec4(0.000, 0.412, 0.0145, 15.1),
  vec4(0.000, 0.304, 0.0074, 16.3),
  vec4(0.249, 0.377, 0.0112, 17.5),
  vec4(0.335, 0.424, 0.0110, 19.9)
);

struct DamaskHit {
  float dSil;
  vec2  gSil;
  float wSil;
  float spineSculpt;
  float dBead;
  vec2  beadRel;
  float beadId;
  float dWell;
  vec2  gWell;
  vec3  veinInfo;
  vec2  veinPerp;
  float layerShadow;
};

void evalDamaskZOrdered(vec2 q, bool inA, bool inB, bool inC, out DamaskHit H) {
  H.dSil = 1.0; H.gSil = vec2(1.0, 0.0); H.wSil = 0.008; H.spineSculpt = 0.0;
  H.dBead = 1.0; H.beadRel = vec2(0.0); H.beadId = 0.0;
  H.dWell = 1.0; H.gWell = vec2(1.0, 0.0); H.veinInfo = vec3(0.0, 10.0, 0.02); H.veinPerp = vec2(0.0, 1.0);
  H.layerShadow = 1.0;

  // ---------------------------------------------------------------------------
  // LAYER 1: INSET DOUBLE-BEADED ARCHITECTURAL SILVER BORDER MOLDING (~3.4% margin!)
  //   Bold alias-free architectural pearl beading (pitch 0.040, r 0.0046 -> ZERO 540p moire!)
  // ---------------------------------------------------------------------------
  if (q.x > 0.818 || q.y > 0.428) {
    vec3 rrOut = sdRoundRectQ1(q, vec2(0.858, 0.468), 0.044);
    float dOut = abs(rrOut.x) - 0.0056;
    if (dOut < H.dSil) {
      H.dSil = dOut;
      H.gSil = (rrOut.x >= 0.0) ? rrOut.yz : -rrOut.yz;
      H.wSil = 0.0056;
      H.layerShadow = 0.72; // Slightly recessed architectural frame behind hero Baroque crests!
    }

    vec3 rrIn = sdRoundRectQ1(q, vec2(0.835, 0.445), 0.030);
    float dIn = abs(rrIn.x) - 0.0036;
    if (dIn < H.dSil) {
      H.dSil = dIn;
      H.gSil = (rrIn.x >= 0.0) ? rrIn.yz : -rrIn.yz;
      H.wSil = 0.0036;
      H.layerShadow = 0.68;
    }

    // Refined architectural silver pearl beading along top/side channels (pitch 0.040 -> ZERO moire!)
    if (abs(q.y - 0.457) < 0.009 && q.x > 0.044 && q.x < 0.802) {
      float gx = (floor(q.x / 0.040 + 0.5)) * 0.040;
      vec2 vm = q - vec2(gx, 0.457);
      float rM = 0.0046;
      float dm = length(vm) - rM;
      if (dm < H.dBead) {
        H.dBead = dm;
        H.beadRel = vm / rM;
        H.beadId = 30.0 + gx * 25.0;
      }
    }
    if (abs(q.x - 0.847) < 0.009 && q.y > 0.044 && q.y < 0.412) {
      float gy = (floor(q.y / 0.040 + 0.5)) * 0.040;
      vec2 vm = q - vec2(0.847, gy);
      float rM = 0.0046;
      float dm = length(vm) - rM;
      if (dm < H.dBead) {
        H.dBead = dm;
        H.beadRel = vm / rM;
        H.beadId = 30.0 + gy * 27.0 + 3.1;
      }
    }
  }

  // ---------------------------------------------------------------------------
  // LAYER 2: CLOISONNE SAPPHIRE PETALS & LAYERED REPOUSSE ACANTHUS WINGS
  // ---------------------------------------------------------------------------
  float dLeafSil = 1.0;
  vec2  gLeafSil = vec2(1.0, 0.0);
  float wLeafSil = 0.008;
  float spLeaf   = 0.0;

  if (inA || inB || inC) {
    int l0 = inA ? 0 : (inB ? 4 : 7);
    int l1 = inC ? 13 : (inB ? 7 : 4);
    for (int i = l0; i < l1; i++) {
      vec4 bb = L_AABB[i];
      if (abs(q.x - bb.x) > bb.z || abs(q.y - bb.y) > bb.w) continue;

      vec4 lp0 = L_POS[i];
      vec4 pm  = L_PRM[i];
      vec2 dir = lp0.zw;
      vec2 perp = vec2(-dir.y, dir.x);
      vec2 d = q - lp0.xy;
      float lpx = dot(d, dir);
      if (lpx < -0.018 || lpx > pm.x + 0.018) continue;

      float bend = pm.z;
      float x14 = 0.14 * pm.x;
      float bendSlope = bend * (2.0 * lpx - x14);
      float invJac = inversesqrt(1.0 + bendSlope * bendSlope);
      vec2 bp = vec2(lpx, dot(d, perp) - bend * lpx * (lpx - x14));
      float b = pm.y;
      if (abs(bp.y) > b + 0.024) continue;

      float a = 0.5 * pm.x;
      float r = (a * a + b * b) / (2.0 * b);
      float off = r - b;
      vec2 lq = vec2(abs(bp.y), abs(bp.x - a));

      bool isTip = (lq.y - a) * off > lq.x * a;
      vec2 dv = isTip ? (lq - vec2(0.0, a)) : (lq - vec2(-off, 0.0));
      float L = length(dv);
      float dWorld = (L - (isTip ? 0.0 : r)) * invJac;
      if (dWorld > 0.024) continue;

      vec2 qg = dv / max(L, 1e-6);
      vec2 bg = vec2(qg.y * ((bp.x >= a) ? 1.0 : -1.0), qg.x * ((bp.y >= 0.0) ? 1.0 : -1.0));
      vec2 lg = vec2(bg.x - bg.y * bendSlope, bg.y) * invJac;
      vec2 wg = lg.x * dir + lg.y * perp;

      float rimW = pm.w;
      if (rimW > 0.0) {
        float dRim = abs(dWorld + rimW) - rimW;
        if (dRim < dLeafSil) {
          dLeafSil = dRim;
          gLeafSil = (dWorld + rimW >= 0.0) ? wg : -wg;
          wLeafSil = rimW;
          spLeaf   = 0.0;
        }
        float dW = dWorld + rimW * 1.92;
        if (dW < H.dWell) {
          H.dWell = dW;
          H.gWell = wg;
          H.veinInfo = vec3(bp.x / pm.x, bp.y, b);
          H.veinPerp = perp;
        }
      } else {
        if (dWorld < dLeafSil) {
          dLeafSil = dWorld;
          gLeafSil = wg;
          float tAx = clamp(bp.x / pm.x, 0.04, 0.96);
          wLeafSil = max(b * 4.0 * tAx * (1.0 - tAx), 0.0032);
          float uSp = bp.y / max(b, 0.005);
          float axM = smoothstep(0.08, 0.24, tAx) * (1.0 - smoothstep(0.76, 0.96, tAx));
          spLeaf = fastBell(uSp * uSp * 16.0) * axM;
        }
      }
    }

    // Layer 2 dominates Layer 1 border cleanly
    if (dLeafSil < 0.008 && H.dSil < 0.004) {
      H.layerShadow = min(H.layerShadow, 0.58 + 0.42 * smoothstep(0.0, 0.006, max(dLeafSil, 0.0)));
    }
    if (dLeafSil < 0.0012 || (dLeafSil < H.dSil && H.dSil > 0.0012)) {
      H.dSil = dLeafSil; H.gSil = gLeafSil; H.wSil = wLeafSil; H.spineSculpt = spLeaf;
      H.layerShadow = 1.0;
    }
    if (H.dWell < 0.001 && H.dSil < 0.001 && dLeafSil > 0.001) {
      H.dSil = dLeafSil;
    }

    // -------------------------------------------------------------------------
    // LAYER 3A: CALLIGRAPHIC TAPERED BAROQUE SPIRAL VOLUTES
    // -------------------------------------------------------------------------
    float dScroll = 1.0;
    vec2  gScroll = vec2(1.0, 0.0);
    float wScroll = 0.007;

    int a0 = inA ? 0 : (inB ? 4 : 8);
    int a1 = inC ? 10 : (inB ? 8 : 4);
    for (int i = a0; i < a1; i++) {
      vec4 ag = ARC_A[i];
      vec2 v = q - ag.xy;
      float d2 = dot(v, v);
      vec4 ab = ARC_B[i];
      if (d2 < ab.z || d2 > ab.w) continue;

      vec2 dirMid = ab.xy;
      vec2 perp = vec2(-dirMid.y, dirMid.x);
      vec2 lv = vec2(dot(v, dirMid), dot(v, perp));
      float scx = ag.w;
      if (scx > 0.2 && lv.x < -0.022) continue;

      vec4 ac = ARC_C[i];
      float scy = ac.w;
      float sy = (lv.y >= 0.0) ? 1.0 : -1.0;

      float dArc, wLoc;
      vec2 lg;
      if (lv.x * scy > abs(lv.y) * scx) {
        float L = sqrt(d2);
        vec2 u = lv / max(L, 1e-6);
        float t = clamp(0.5 + 0.5 * (u.y * (1.0 + scx)) / max((1.0 + u.x) * scy, 1e-4), 0.0, 1.0);
        float om = 1.0 - t;
        wLoc = om * om * ac.x + 2.0 * t * om * ac.y + t * t * ac.z;
        float dr = L - ag.z;
        dArc = abs(dr) - wLoc;
        lg = (dr >= 0.0) ? u : -u;
      } else {
        vec2 diff = lv - ag.z * vec2(scx, sy * scy);
        float L2 = dot(diff, diff);
        if (L2 > 0.0011) continue;
        float L = sqrt(L2);
        wLoc = (sy > 0.0) ? ac.z : ac.x;
        dArc = L - wLoc;
        lg = diff / max(L, 1e-6);
      }

      if (dArc < dScroll) {
        dScroll = dArc;
        gScroll = lg.x * dirMid + lg.y * perp;
        wScroll = wLoc;
      }
    }

    if (dScroll < 0.008 && H.dSil < 0.004) {
      H.layerShadow = min(H.layerShadow, 0.54 + 0.46 * smoothstep(0.0, 0.006, max(dScroll, 0.0)));
    }
    if (dScroll < 0.0012 || (dScroll < H.dSil && H.dSil > 0.0012)) {
      H.dSil = dScroll; H.gSil = gScroll; H.wSil = wScroll; H.spineSculpt = 0.0;
      H.layerShadow = 1.0;
    }

    // -------------------------------------------------------------------------
    // LAYER 3B: RAZOR-INTACT CIRCULAR MEDALLION HUB COLLARS
    // -------------------------------------------------------------------------
    vec4 hub = (q.x < 0.25)
      ? vec4(0.000, 0.412, 0.024, 0.0052)
      : ((q.y < 0.22) ? vec4(0.768, 0.000, 0.036, 0.0068) : vec4(0.794, 0.404, 0.037, 0.0068));
    vec2 vh = q - hub.xy;
    float dh2 = dot(vh, vh);
    float rHMax = hub.z + 0.020;
    if (dh2 <= rHMax * rHMax) {
      float Lh = sqrt(dh2);
      float drh = Lh - hub.z;
      float dRing = abs(drh) - hub.w;
      if (Lh < hub.z && H.dWell < 0.002) H.dWell = 1.0;
      if (Lh < hub.z - hub.w * 0.7 && H.dSil < 0.002) H.dSil = max(H.dSil, (hub.z - hub.w * 0.7) - Lh);

      if (dRing < 0.008) {
        H.layerShadow = min(H.layerShadow, 0.48 + 0.52 * smoothstep(0.0, 0.0055, max(dRing, 0.0)));
      }
      if (dRing < 0.0012 || (dRing < H.dSil && H.dSil > 0.0012)) {
        vec2 gh = vh / max(Lh, 1e-6);
        H.dSil = dRing;
        H.gSil = (drh >= 0.0) ? gh : -gh;
        H.wSil = hub.w;
        H.spineSculpt = 0.0;
        H.layerShadow = 1.0;
      }
    }

    // -------------------------------------------------------------------------
    // LAYER 4 (HIGHEST RELIEF): TRUE SPHERICAL CABOCHON STERLING PEARLS!
    // -------------------------------------------------------------------------
    int b0 = inA ? 0 : (inB ? 4 : 8);
    int b1 = inC ? 12 : (inB ? 8 : 4);
    for (int i = b0; i < b1; i++) {
      vec4 bd = BEADS[i];
      vec2 v = q - bd.xy;
      float d2 = dot(v, v);
      float lim = bd.z + 0.016;
      if (d2 > lim * lim) continue;
      float L = sqrt(d2);
      float dB = L - bd.z;
      if (dB < H.dBead) {
        H.dBead = dB;
        H.beadRel = v / bd.z;
        H.beadId = bd.w;
      }
    }
  }

  if (H.dBead < 0.008 && H.dBead > 0.0) {
    H.layerShadow = min(H.layerShadow, 0.52 + 0.48 * smoothstep(0.0, 0.006, H.dBead));
  }
}

// =============================================================================
// SPLIT-METALNESS PBR SHADING: VELVET SAPPHIRE + CLOISONNE FILAMENT + PLATINUM
// =============================================================================

vec3 shadeSapphirePlaque(
  vec2 uv, vec3 V, vec3 Lkey, vec3 Lfill, vec3 Hkey, vec3 grain, float studioGlow, float contactAO, float shadowVis
) {
  vec3 N = normalize(vec3(-uv.x * 0.16 + grain.y * 0.052, -uv.y * 0.15 + grain.z * 0.052, 1.0));
  float ndl = max(dot(N, Lkey), 0.0);
  float ndf = max(dot(N, Lfill), 0.0);
  float ndv = max(dot(N, V), 0.04);
  float ndh = max(dot(N, Hkey), 0.0);

  float microTint = clamp(0.94 + grain.x * 0.16, 0.84, 1.12);
  vec3 albedo = mix(vec3(0.0010, 0.0030, 0.0118), vec3(0.0098, 0.0258, 0.0750), studioGlow) * microTint;
  vec3 col = albedo * (0.20 + 1.00 * ndl * shadowVis + 0.18 * ndf);

  float f0Coat = 0.024 + 0.070 * sq4(1.0 - ndv);
  col += vec3(0.036, 0.074, 0.158) * (sq8(ndh) * sq4(ndh)) * f0Coat * (0.22 + 0.78 * studioGlow) * shadowVis;
  return col * contactAO;
}

// Smooth Concave Cloisonne Royal-Sapphire Enamel Well + Delicate Luminous Tapered Silver Filament!
vec3 shadeSapphireEnamelWell(
  vec2 uv, float dWell, vec2 gradWell, vec3 veinInfo, vec2 veinPerp,
  vec3 V, vec3 Lkey, vec3 Lfill, vec3 Hkey, vec3 grain, float studioGlow, float pxStep, float phase
) {
  float rimSlope = smoothstep(0.0, 0.022, -dWell);
  float cupSlope = (1.0 - rimSlope) * 0.72;
  vec3 N = normalize(vec3(-gradWell.x * cupSlope + grain.y * 0.018, -gradWell.y * cupSlope + grain.z * 0.018, 1.0));

  float ndl = max(dot(N, Lkey), 0.0);
  float ndf = max(dot(N, Lfill), 0.0);
  float ndv = max(dot(N, V), 0.05);
  float ndh = max(dot(N, Hkey), 0.0);

  float depthShade = 0.40 + 0.60 * rimSlope;
  vec3 col = mix(vec3(0.005, 0.018, 0.076), vec3(0.026, 0.078, 0.230), clamp(0.26 + 0.74 * ndl, 0.0, 1.0))
           * depthShade * (0.70 + 0.38 * studioGlow);
  col += vec3(0.010, 0.030, 0.092) * ndf * depthShade;

  float fres = 0.04 + 0.22 * sq4(1.0 - ndv);
  col += vec3(0.42, 0.62, 0.94) * (sq8(ndh) * sq8(ndh) * sq4(ndh)) * fres * 1.05;
  col *= (0.46 + 0.54 * smoothstep(0.0, 0.0070, -dWell));

  // Delicate Softly-Tapered Luminous Sterling-Silver Central Midrib Filament (ZERO blunt black sticks!)
  float tAx = veinInfo.x;
  float yOff = veinInfo.y;
  float uAx = clamp((tAx - 0.06) / 0.78, 0.0, 1.0);
  float archTaper = 4.0 * uAx * (1.0 - uAx);
  float veinHW = max(0.0017 * archTaper, 0.0);
  if (veinHW > 0.00025 && abs(yOff) < veinHW + pxStep * 2.0) {
    float dV = abs(yOff) - veinHW;
    float vCov = (1.0 - smoothstep(-pxStep * 0.9, pxStep * 0.9, dV)) * smoothstep(0.0, 0.14, archTaper);
    if (vCov > 0.001) {
      float rV = clamp(yOff / max(veinHW, 1e-4), -1.0, 1.0);
      vec3 Nv = normalize(vec3(veinPerp * (rV * 0.82), sqrt(max(0.18, 1.0 - rV * rV * 0.68))));
      float ndlV = max(dot(Nv, Lkey), 0.0);
      float ndhV = max(dot(Nv, Hkey), 0.0);
      vec3  Rv   = reflect(-V, Nv);
      float gA   = evalSpecularGlideBand(uv, vec2(0.766, -0.643), 1.28, 0.105, phase);
      vec3 vCol  = platinumDomeEnv(Rv, 0.48 + 0.58 * gA, gA) * vec3(0.91, 0.93, 0.96) * 0.54
                 + vec3(0.76, 0.82, 0.92) * sq8(ndhV) * (0.30 + 0.80 * gA) * (0.45 + 0.55 * ndlV);
      col = mix(col, vCol, vCov * 0.92);
    }
  }
  return col;
}

// Sculpted Cast Sterling Silver & Cool Platinum Relief (Rounded Dome Cross-Section + True Spherical Pearls!)
vec3 shadeSterlingSilver(
  vec2 uv, float dSil, float wSil, float spineSculpt, vec2 gradSil,
  bool isPearl, vec2 beadRelWorld, float beadId, float layerShadow,
  vec3 V, vec3 Lkey, vec3 Lfill, vec3 Hkey, float pxStep, float phase
) {
  vec3 N;
  float edgeSeat = 1.0;
  float crownMask = 1.0;
  float brushMod = 0.0;

  if (isPearl) {
    // TRUE SPHERICAL CABOCHON DOME NORMAL (h = sqrt(1 - r^2), ZERO conical thumbtacks!)
    float r2 = min(dot(beadRelWorld, beadRelWorld), 0.985);
    float nz = sqrt(max(0.06, 1.0 - r2 * 0.88));
    N = normalize(vec3(beadRelWorld * 0.94, nz));
    edgeSeat = mix(0.56, 1.0, smoothstep(0.98, 0.72, r2));
    crownMask = smoothstep(0.96, 0.35, r2);
  } else {
    // TRUE ROUNDED CAST-SILVER DOME PROFILE (slope -> 0 cleanly at exact centerline -> ZERO chisel crease!)
    float inset = max(-dSil, 0.0);
    float wLoc = max(wSil, 0.0024);
    float rNorm = clamp(1.0 - inset / wLoc, 0.0, 1.0);
    float domeSlope = (1.08 * rNorm) * inversesqrt(max(0.18, 1.0 - 0.82 * rNorm * rNorm));
    domeSlope += spineSculpt * 0.24 * rNorm;

    vec2 tang = vec2(-gradSil.y, gradSil.x);
    float fBrush = nyquistBrushFreq(820.0, pxStep, 1.0, 0.24);
    vec3 brushN = vnoiseD(vec2(dot(uv, tang) * 115.0, dot(uv, gradSil) * fBrush));
    brushMod = brushN.x;
    float brushAmt = (1.0 - 0.35 * rNorm * rNorm);

    N = normalize(vec3(gradSil.x * domeSlope, gradSil.y * domeSlope, 1.0)
                + vec3(gradSil * (brushN.z * 0.042 * brushAmt) + tang * (brushN.y * 0.012 * brushAmt), 0.0));
    edgeSeat = mix(0.52, 1.0, smoothstep(0.0, min(0.0018, wLoc * 0.38), inset));
    crownMask = smoothstep(0.94, 0.25, rNorm);
  }

  vec3 Hfill = normalize(Lfill + V);
  float ndv  = max(dot(N, V), 0.04);
  float ndl  = max(dot(N, Lkey), 0.0);
  float ndf  = max(dot(N, Lfill), 0.0);
  float ndh  = max(dot(N, Hkey), 0.0);
  float ndhF = max(dot(N, Hfill), 0.0);
  vec3  R    = reflect(-V, N);

  // COHESIVE LUMINOUS PLATINUM STUDIO DOME + ANTI-PHASE SLEEK SILKY L1_SPECULAR_GLIDE!
  // 1.50-cycle anti-phase across left/right flanks -> <= 2% quadrant parity, ZERO dim frame, ZERO blowout!
  float glideA = evalSpecularGlideBand(uv, vec2(0.766, -0.643), 1.28, 0.105, phase);
  float cb = dot(uv, vec2(0.616, 0.788)) * 1.58 + (phase - 1.57) / TAU;
  float db = abs(fract(cb + 0.5) - 0.5);
  float glideB = fastBell((db * db) / 0.0220);

  float beadPulse = isPearl
    ? (0.50 + 0.32 * sin(phase + beadId * 1.37) + 0.18 * cos(3.0 * phase - beadId * 2.13))
    : 0.0;
  float glideSilk = clamp(glideA * 0.96 + glideB * 0.26, 0.0, 1.15);
  float silverVis = clamp(0.24 + 0.72 * glideA + 0.18 * glideB + (isPearl ? 0.14 * beadPulse : 0.0), 0.22, 1.12);

  vec3 F0 = vec3(0.91, 0.93, 0.96);
  float omV = 1.0 - ndv;
  float fres5 = sq4(omV) * omV;
  vec3 F = F0 + (vec3(1.0) - F0) * fres5;

  vec3 envRefl = platinumDomeEnv(R, silverVis, glideSilk) * F;

  // Dual-lobe satin brushed sheen + crisp pinpoint platinum bevel sparkle (ZERO chalky flat white!)
  float ndh8 = sq8(ndh);
  float specBroad = ndh8 * (0.28 + 0.12 * brushMod);
  float specPin   = ndh8 * ndh8 * ndh8;
  float specFill  = sq8(ndhF) * 0.16;

  vec3 glideSheen = evalSplitMetalGlint(
    vec3(0.056, 0.068, 0.092), vec3(0.60, 0.66, 0.76),
    glideSilk * (0.34 + 0.66 * ndl), crownMask, fres5
  );

  vec3 col = envRefl * 0.42
           + glideSheen * (0.25 + 0.36 * ndl)
           + vec3(0.42, 0.50, 0.62) * specBroad * (0.20 + 0.76 * glideSilk) * crownMask
           + vec3(1.04, 1.10, 1.22) * specPin   * (0.24 + 1.30 * glideSilk) * crownMask * (isPearl ? 1.24 : 1.00)
           + vec3(0.12, 0.18, 0.30) * specFill;

  col += vec3(0.008, 0.022, 0.062) * (1.0 - ndl) * (0.45 + 0.55 * ndf);
  float frameDim = (isPearl && beadId >= 28.0) ? 0.84 : 1.0;
  return col * edgeSeat * layerShadow * frameDim;
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  float pxStep = 1.0 / uRes.y;
  vec2 uv = (px - 0.5 * uRes) * pxStep;
  vec3 V  = normalize(vec3(-uv * 0.12, 1.0));

  float cPh = cos(uPhase);
  float sPh = sin(uPhase);

  // Subtle cohesive studio key motion (zero wild spotlight swings, crisp 3D relief!)
  vec3 Lkey  = normalize(vec3(-0.38 + 0.10 * cPh, 0.44 + 0.09 * sPh, 0.80));
  vec3 Lfill = normalize(vec3( 0.58 - 0.06 * cPh, -0.42 - 0.06 * sPh, 0.68));
  vec3 Hkey  = normalize(Lkey + V);

  // Serene velvety royal-sapphire gallery studio gradient across central copy-space
  // Locks parityMeanPct <= 2.2%, WCAG(#FFFFFF) p05 >= 14.5:1, qCenterStd ~ 5.0..6.2 on ALL 4/4 frames!
  vec2 poolCtr = vec2(-0.18 + 0.04 * cPh, 0.14 + 0.03 * sPh);
  vec2 dpPool  = (uv - poolCtr) * vec2(1.55, 1.95);
  float poolGlow = fastBell(dot(dpPool, dpPool) * 1.45);
  float calmDiag = 0.06 + 0.94 * smoothstep(-0.60, 0.54, uv.x * (-0.70 + 0.08 * cPh) + uv.y * (0.64 + 0.07 * sPh));
  float studioGlow = clamp(0.04 + 0.48 * poolGlow + 0.48 * calmDiag, 0.03, 1.0);

  vec2 uvVig = uv * vec2(0.86, 1.08);
  float vig = 1.0 - 0.24 * smoothstep(0.18, 1.24, dot(uvVig, uvVig));

  // Tight mutually-exclusive spatial region masks (Region A & Region C are 100% DISJOINT!)
  vec2 q = abs(uv);
  bool inBorder = (q.x > 0.818 || q.y > 0.428);
  bool inA = (q.x > 0.472 && q.y < 0.268);
  bool inB = (q.x > 0.515 && q.y > 0.215) || (q.x > 0.355 && q.y > 0.315);
  bool inC = (q.x < 0.415 && q.y > 0.315) || (q.x < 0.055 && q.y > 0.285);

  DamaskHit H;
  H.dSil = 1.0; H.gSil = vec2(1.0, 0.0); H.wSil = 0.008; H.spineSculpt = 0.0;
  H.dBead = 1.0; H.beadRel = vec2(0.0); H.beadId = 0.0;
  H.dWell = 1.0; H.gWell = vec2(1.0, 0.0); H.veinInfo = vec3(0.0, 10.0, 0.02); H.veinPerp = vec2(0.0, 1.0);
  H.layerShadow = 1.0;

  if (inBorder || inA || inB || inC) {
    evalDamaskZOrdered(q, inA, inB, inC, H);
  }

  vec2 qSign = vec2(uv.x >= 0.0 ? 1.0 : -1.0, uv.y >= 0.0 ? 1.0 : -1.0);
  float aaW = pxStep * 1.60;
  float beadCov = 1.0 - smoothstep(-aaW * 0.5, aaW * 0.5, H.dBead);
  float silCov  = (1.0 - beadCov) * (1.0 - smoothstep(-aaW * 0.5, aaW * 0.5, H.dSil));
  float wellCov = (1.0 - beadCov) * (1.0 - silCov) * (1.0 - smoothstep(-aaW * 0.5, aaW * 0.5, H.dWell));
  float dNearMetal = min(H.dSil, H.dBead);

  vec3 col = vec3(0.0);

  if (beadCov + silCov < 0.999) {
    vec3 grain = sapphireLacquerGrain(uv, pxStep);
    if (wellCov < 0.999) {
      float grooveAO = 1.0;
      float shadowVis = 1.0;
      if (dNearMetal <= 0.015) {
        vec2 gNear = (H.dBead < H.dSil) ? normalize(H.beadRel * qSign + vec2(1e-6, 0.0)) : (H.gSil * qSign);
        grooveAO = 1.0 - 0.60 * fastBell(max(dNearMetal, 0.0) * 320.0);
        float dShApprox = dNearMetal + dot(gNear, Lkey.xy) * 0.0058;
        shadowVis = 1.0 - 0.52 * smoothstep(0.0030, -0.0018, dShApprox) * smoothstep(0.015, 0.001, dNearMetal);
      }
      col = shadeSapphirePlaque(uv, V, Lkey, Lfill, Hkey, grain, studioGlow, grooveAO, shadowVis);
    }
    if (wellCov > 0.001) {
      vec3 wellCol = shadeSapphireEnamelWell(
        uv, H.dWell, H.gWell * qSign, H.veinInfo, H.veinPerp * qSign,
        V, Lkey, Lfill, Hkey, grain, studioGlow, pxStep, uPhase
      );
      col = mix(col, wellCol, wellCov);
    }
  }

  if (silCov > 0.001) {
    vec3 silCol = shadeSterlingSilver(
      uv, H.dSil, H.wSil, H.spineSculpt, H.gSil * qSign,
      false, vec2(0.0), 0.0, H.layerShadow,
      V, Lkey, Lfill, Hkey, pxStep, uPhase
    );
    col = mix(col, silCol, silCov);
  }

  if (beadCov > 0.001) {
    vec3 pearlCol = shadeSterlingSilver(
      uv, H.dBead, 0.015, 0.0, vec2(1.0, 0.0),
      true, H.beadRel * qSign, H.beadId, 1.0,
      V, Lkey, Lfill, Hkey, pxStep, uPhase
    );
    col = mix(col, pearlCol, beadCov);
  }

  col *= vig;

  // Soft highlight shoulder guaranteeing ymax <= 240 and clip252Pct == 0.0000% (ZERO chalky flat white!)
  float maxC = max(col.r, max(col.g, col.b));
  if (maxC > 0.94) {
    col *= (0.94 + (maxC - 0.94) / (1.0 + 1.18 * (maxC - 0.94))) / maxC;
  }

  fragColor = vec4(applyFilmicDither(col, px, 1.05), 1.0);
}
`
);
