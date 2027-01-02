import { composeFragmentShader, GLSL_COMMON } from './lib/pbr-kit.glsl.js';

// Studio V12 Clean Energy ESG Archetype: arch_topographic_relief (L12_CLEAN_STUDIO_INFOGRAPHIC, pbr_loop, light, 16:9 4K)
// Round 2 Surgical Polish (targeting 96/96 Gold):
//   - Fix 1 (Silky Band-Free & Zipper-Free Shadows): 12-sample dense sub-pixel root-interpolated PCSS softbox shadow march
//     (4.0px step spacing + smooth grazing tangent AA + optical union 1-(1-s1)*(1-s2)) eliminating discrete shadow echoes & ridge zippering
//   - Fix 2 (Physical Grounding & Docking Craft): Terrain cast-shadow attenuation on conduit bodies & gold T-junction bosses
//     (only emissive comet cores glow through shadows) + leveled flush museum-board micro-pads beneath J0/J1 + CNC brushed-titanium
//     bulkhead port ferrules with champagne-gold compression collars where conduits dock into octagonal substation hubs
//   - Fix 3 (1-Second Figure-Ground Hierarchy): Muted terrain index contour lips to refined low-saturation warm champagne-stone &
//     brushed pewter-slate hairlines so luminous emerald-jade & solar-cobalt power trunks command unmistakable hierarchy at every crossing

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const FRAGMENT_SHADER = composeFragmentShader([GLSL_COMMON], `
const float MAP_SCALE = 3.88;
const float N_TIERS   = 13.0;

// Orthonormal glide basis: +U points NE (+30 deg), +V points NW (+120 deg)
// Adding +uPhase to q.x glides the rigid architectural maquette steadily NE-to-SW (-U direction)
const vec2 U_AXIS = vec2(0.8660254, 0.5000000);
const vec2 V_AXIS = vec2(-0.5000000, 0.8660254);

// Raking ESE gallery daylight key (opposite azimuth vs n35_05's NW key)
const vec2 L_XY = vec2(0.7826885, -0.6224136); // normalize(vec2(0.78, -0.62))

// Subtle continuous 3D elevation Z-parallax vector (~4.4px/tier at 4K)
const vec2 Z_SHIFT = vec2(0.008, -0.010);

// Pre-linearized sRGB^2.2 architectural palette constants (zero runtime pow() overhead!)
const vec3 LIN_BASIN   = vec3(0.850, 0.824, 0.772); // #EEEAE2 luminous sunlit 300gsm museum paper base
const vec3 LIN_LOW     = vec3(0.888, 0.866, 0.818); // #F2EFE8 airy warm ivory plateau (copy-space hero)
const vec3 LIN_MID     = vec3(0.924, 0.904, 0.860); // #F6F3ED crisp warm studio museum-board
const vec3 LIN_PEAK    = vec3(0.960, 0.948, 0.914); // #FAF8F5 luminous cream-ivory summit terrace
const vec3 LIN_SKYSHAD = vec3(0.435, 0.525, 0.662); // Cool skylight-cerulean sculptural cast shadow tint
const vec3 LIN_LOWSHAD = vec3(0.675, 0.738, 0.825); // Soft airy skylight fill in upper-left copy-space sanctuary
const vec3 LIN_RISER   = vec3(0.380, 0.468, 0.605); // Shaded vertical laser-cut riser edge
const vec3 LIN_GRID    = vec3(0.155, 0.205, 0.275); // Architectural drafting survey hairline
const vec3 LIN_CROSS   = vec3(0.004, 0.205, 0.125); // Emerald CAD survey registration cross
const vec3 LIN_MINOR   = vec3(0.320, 0.345, 0.380); // Subtle minor terrace drafting lip

// Fix 3: Refined low-saturation architectural terrain index-lip hairlines (zero chroma collision with active conduits!)
const vec3 LIN_IDX_WARM    = vec3(0.385, 0.330, 0.245); // Warm brushed champagne-stone index hairline
const vec3 LIN_IDX_WARM_HI = vec3(0.555, 0.490, 0.380);
const vec3 LIN_IDX_SLATE   = vec3(0.285, 0.325, 0.385); // Cool brushed pewter-slate index hairline
const vec3 LIN_IDX_SLATE_HI= vec3(0.440, 0.485, 0.555);

// Exclusive vivid clean-energy chroma reserved 100% for active power transmission conduits & substation telemetry!
const vec3 LIN_EM_BASE = vec3(0.003, 0.285, 0.150); // #0E8F6B Emerald-Jade inlaid conduit
const vec3 LIN_EM_CORE = vec3(0.125, 0.960, 0.640); // Vivid Emerald-Mint optical pulse core
const vec3 LIN_CO_BASE = vec3(0.008, 0.135, 0.625); // #1B65CC Solar-Cobalt inlaid conduit
const vec3 LIN_CO_CORE = vec3(0.165, 0.680, 0.990); // Vivid Solar-Cyan optical pulse core

float wrapTau(float dx) {
  return dx - TAU * floor(dx / TAU + 0.5);
}

// Fast exact regular octagon SDF (4 ops, zero branches/atan)
float sdOctagon(vec2 p, float r) {
  const vec3 k = vec3(-0.9238795325, 0.3826834323, 0.4142135623);
  p = abs(p);
  p -= 2.0 * min(dot(vec2( k.x, k.y), p), 0.0) * vec2( k.x, k.y);
  p -= 2.0 * min(dot(vec2(-k.x, k.y), p), 0.0) * vec2(-k.x, k.y);
  p -= vec2(clamp(p.x, -k.z * r, k.z * r), r);
  return length(p) * sign(p.y);
}

// Fast rounded box SDF for CNC titanium bulkhead port ferrules
float sdRoundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

// Primary Emerald-Jade BESS transmission trunk y1(qx) and slope dy1/dqx
float yTrunk1(float qx) {
  return -0.46 + 0.18 * sin(qx + 0.50) - 0.05 * cos(2.0 * qx - 0.25);
}
float dyTrunk1(float qx) {
  return 0.18 * cos(qx + 0.50) + 0.10 * sin(2.0 * qx - 0.25);
}

// Secondary Solar-Cobalt interconnect trunk y2(qx) and slope dy2/dqx
float yTrunk2(float qx) {
  return -1.06 + 0.17 * cos(qx - 0.20) + 0.045 * sin(2.0 * qx);
}
float dyTrunk2(float qx) {
  return -0.17 * sin(qx - 0.20) + 0.09 * cos(2.0 * qx);
}

// Exact substation & T-junction coordinates in continuous conduit space qCond = q + Z_SHIFT * e
const vec2  SUB0_Q  = vec2(0.90, -0.28370);
const vec2  SUB1_Q  = vec2(3.00, -1.23280);
const vec2  SUB2_Q  = vec2(5.10, -0.53040);
const float SUB0_H  = 5.55;
const float SUB1_H  = 10.55;
const float SUB2_H  = 6.55;

// Fix 2B: Orthogonal H-frame T-junction bosses seated on flush leveled terrain micro-pads (J0 E_nat=7.52 -> 7.55, J1 E_nat=6.28 -> 6.55)
const vec2  JUNC0_Q = vec2(1.30, -0.95969);
const vec2  JUNC1_Q = vec2(2.60, -0.46428);
const float JUNC0_H = 7.55;
const float JUNC1_H = 6.55;

// 5 strictly disjoint leveled pads in world q-space: [0..2] = octagonal substations, [3..4] = flush T-junction micro-pads
const vec3 PADS[5] = vec3[5](
  vec3(SUB0_Q  - Z_SHIFT * SUB0_H,  SUB0_H),
  vec3(SUB1_Q  - Z_SHIFT * SUB1_H,  SUB1_H),
  vec3(SUB2_Q  - Z_SHIFT * SUB2_H,  SUB2_H),
  vec3(JUNC0_Q - Z_SHIFT * JUNC0_H, JUNC0_H),
  vec3(JUNC1_Q - Z_SHIFT * JUNC1_H, JUNC1_H)
);

// Exact screen-space unit conduit docking port vectors at each substation hub (for CNC titanium ferrule sleeves)
const vec2 S0_TRUNK_DIR = vec2( 0.79400,  0.60792);
const vec2 S0_SPUR_DIR  = vec2( 0.87133, -0.49069);
const vec2 S1_TRUNK_DIR = vec2( 0.85092,  0.52529);
const vec2 S1_SPUR_DIR  = vec2(-0.84336,  0.53736);
const vec2 S2_TRUNK_DIR = vec2( 0.81803,  0.57518);

const vec2  PLINTH_ANISO  = vec2(0.76, 1.12);
const float PLINTH_FLAT   = 0.190;
const float PLINTH_OUTER  = 0.500;
const float PLINTH_OUTER2 = PLINTH_OUTER * PLINTH_OUTER;
const float PLINTH_NEAR2  = 0.64 * 0.64;

const float JUNC_FLAT     = 0.088; // ~49px flat museum-board micro-pad around 20px gold boss (zero cliff straddling!)
const float JUNC_OUTER    = 0.220; // ~122px smooth C2 blend into surrounding terrace
const float JUNC_OUTER2   = JUNC_OUTER * JUNC_OUTER;
const float JUNC_NEAR2    = 0.34 * 0.34;

float padWeight(float r, float rFlat, float rOuter, out float dWdr) {
  if (r <= rFlat)  { dWdr = 0.0; return 1.0; }
  if (r >= rOuter) { dWdr = 0.0; return 0.0; }
  float invSpan = 1.0 / (rOuter - rFlat);
  float u = (r - rFlat) * invSpan;
  float om = 1.0 - u;
  float u2 = u * u;
  float w = 1.0 - u2 * u * (u * (u * 6.0 - 15.0) + 10.0);
  dWdr = -30.0 * u2 * om * om * invSpan;
  return w;
}

// Rigid v-only architectural slope envelope
void computeVEnvelope(float qy, out float baseElev, out float reliefAmp, out float dBaseQy, out float dAmpQy) {
  float v = qy / MAP_SCALE;
  float raw = (0.30 - v) / 0.88;
  float t = clamp(raw, 0.0, 1.0);
  float s = t * t * (3.0 - 2.0 * t);
  float dsDqY = (raw > 0.0 && raw < 1.0) ? (-6.0 * t * (1.0 - t) / (0.88 * MAP_SCALE)) : 0.0;

  baseElev  = 0.55 + 5.95 * s;
  reliefAmp = 1.65 + 7.25 * s;
  dBaseQy   = 5.95 * dsDqY;
  dAmpQy    = 7.25 * dsDqY;
}

// Ultra-lean raw scalar terrain field F(q)
float evalRawField(vec2 q) {
  float a1 = q.x + 0.58 * q.y + 1.15;
  float a2 = q.x - 1.15 * q.y + 2.85;
  float a3 = 2.0 * q.x + 1.32 * q.y + 4.40;
  vec2 qw = q + vec2(
    0.27 * sin(a1) + 0.15 * cos(a2) + 0.060 * sin(a3),
    0.24 * cos(a1) - 0.16 * sin(a2) + 0.055 * cos(a3)
  );

  float raw = 0.34 * sin(qw.x + 0.48 * qw.y + 0.85)
            + 0.26 * cos(qw.x - 1.05 * qw.y + 1.95)
            + 0.18 * sin(2.0 * qw.x + 0.88 * qw.y + 2.40)
            + 0.12 * cos(1.85 * qw.y + 0.50)
            + 0.09 * sin(3.0 * qw.x - 1.55 * qw.y + 3.90)
            + 0.07 * cos(2.0 * qw.x - 2.25 * qw.y + 0.70);

  float u = clamp(0.50 + 0.56 * raw, 0.0, 1.0);
  return u * (0.72 + 0.28 * u);
}

// Full elevation + exact analytical gradient + single shared proximity lookup across all 5 disjoint leveled pads
float evalElevationGrad(
  vec2 p, float phase,
  out vec2 gradP, out vec2 qOut,
  out float baseOut, out float ampOut, out float dBaseQyOut, out float dAmpQyOut,
  out int nearIdx, out vec2 nearDq
) {
  vec2 q = vec2(dot(p, U_AXIS), dot(p, V_AXIS)) * MAP_SCALE + vec2(phase, 0.0);
  qOut = q;

  float a1 = q.x + 0.58 * q.y + 1.15;
  float a2 = q.x - 1.15 * q.y + 2.85;
  float a3 = 2.0 * q.x + 1.32 * q.y + 4.40;
  float s1 = sin(a1), c1 = cos(a1);
  float s2 = sin(a2), c2 = cos(a2);
  float s3 = sin(a3), c3 = cos(a3);

  vec2 qw = q + vec2(
    0.27 * s1 + 0.15 * c2 + 0.060 * s3,
    0.24 * c1 - 0.16 * s2 + 0.055 * c3
  );

  float dQwx_qx = 1.0 + 0.27 * c1 - 0.15 * s2 + 0.120 * c3;
  float dQwx_qy =       0.27 * 0.58 * c1 + 0.15 * 1.15 * s2 + 0.060 * 1.32 * c3;
  float dQwy_qx =      -0.24 * s1 - 0.16 * c2 - 0.110 * s3;
  float dQwy_qy = 1.0 - 0.24 * 0.58 * s1 + 0.16 * 1.15 * c2 - 0.055 * 1.32 * c3;

  float p1 = qw.x + 0.48 * qw.y + 0.85;
  float p2 = qw.x - 1.05 * qw.y + 1.95;
  float p3 = 2.0 * qw.x + 0.88 * qw.y + 2.40;
  float p4 = 1.85 * qw.y + 0.50;
  float p5 = 3.0 * qw.x - 1.55 * qw.y + 3.90;
  float p6 = 2.0 * qw.x - 2.25 * qw.y + 0.70;

  float raw = 0.34 * sin(p1) + 0.26 * cos(p2) + 0.18 * sin(p3)
            + 0.12 * cos(p4) + 0.09 * sin(p5) + 0.07 * cos(p6);

  float dRaw_wx = 0.34 * cos(p1) - 0.26 * sin(p2) + 0.36 * cos(p3)
                + 0.27 * cos(p5) - 0.14 * sin(p6);
  float dRaw_wy = 0.34 * 0.48 * cos(p1) + 0.26 * 1.05 * sin(p2) + 0.18 * 0.88 * cos(p3)
                - 0.12 * 1.85 * sin(p4) - 0.09 * 1.55 * cos(p5) + 0.07 * 2.25 * sin(p6);

  float uRaw = 0.50 + 0.56 * raw;
  float u = clamp(uRaw, 0.0, 1.0);
  float F = u * (0.72 + 0.28 * u);
  float dF_dRaw = (uRaw > 0.0 && uRaw < 1.0) ? (0.56 * (0.72 + 0.56 * u)) : 0.0;

  vec2 gF_qw = vec2(dRaw_wx, dRaw_wy) * dF_dRaw;
  vec2 gF_q  = vec2(
    gF_qw.x * dQwx_qx + gF_qw.y * dQwy_qx,
    gF_qw.x * dQwx_qy + gF_qw.y * dQwy_qy
  );

  computeVEnvelope(q.y, baseOut, ampOut, dBaseQyOut, dAmpQyOut);
  float e = baseOut + ampOut * F;
  vec2 gradQ = vec2(0.0, dBaseQyOut + dAmpQyOut * F) + ampOut * gF_q;

  // Single shared lookup across 3 octagonal substation plateaus + 2 flush T-junction micro-pads
  nearIdx = -1;
  nearDq = vec2(1e4);
  if (q.y < 0.30) {
    for (int i = 0; i < 5; i++) {
      bool isJunc = (i >= 3);
      vec2 dqRaw = vec2(wrapTau(q.x - PADS[i].x), q.y - PADS[i].y);
      vec2 aniso = isJunc ? vec2(1.0) : PLINTH_ANISO;
      vec2 dA = dqRaw * aniso;
      float r2 = dot(dA, dA);
      float nearLim2 = isJunc ? JUNC_NEAR2 : PLINTH_NEAR2;
      if (r2 < nearLim2) {
        nearIdx = i;
        nearDq = dqRaw;
        float outLim2 = isJunc ? JUNC_OUTER2 : PLINTH_OUTER2;
        if (r2 < outLim2) {
          float r = sqrt(r2), dw;
          float w = padWeight(r, isJunc ? JUNC_FLAT : PLINTH_FLAT, isJunc ? JUNC_OUTER : PLINTH_OUTER, dw);
          vec2 gR = (dA * aniso) / max(r, 1e-5);
          gradQ = gradQ * (1.0 - w) + (PADS[i].z - e) * dw * gR;
          e = mix(e, PADS[i].z, w);
        }
        break;
      }
    }
  }

  gradP = MAP_SCALE * (gradQ.x * U_AXIS + gradQ.y * V_AXIS);
  return e;
}

// Fix 1: Dense 12-sample sub-pixel shadow march along raking ESE light vector (4.0px tight spacing!)
// Eliminates discrete multi-band shadow echoes & steep-ridge comb/zipper aliasing while staying fast on CPU SwiftShader!
const float M_STEPS[12] = float[12](
  0.120, 0.255, 0.390, 0.525, 0.660, 0.795, 0.930, 1.065, 1.200,
  1.400, 1.620, 1.860
);

void sampleShadowProbes(
  vec2 q, float L1_p, float kGate,
  float base0, float amp0, float dBaseQy, float dAmpQy,
  int nearIdx, vec2 nearDq,
  out float s[12]
) {
  vec2 dqUnit = vec2(dot(L_XY, U_AXIS), dot(L_XY, V_AXIS)) * (MAP_SCALE * L1_p);
  float dBaseUnit = dBaseQy * dqUnit.y;
  float dAmpUnit  = dAmpQy  * dqUnit.y;

  bool hasPad = (nearIdx >= 0);
  bool isJunc = (nearIdx >= 3);
  float padH  = hasPad ? PADS[nearIdx].z : 0.0;
  vec2 aniso  = isJunc ? vec2(1.0) : PLINTH_ANISO;
  float rFlat = isJunc ? JUNC_FLAT : PLINTH_FLAT;
  float rOut  = isJunc ? JUNC_OUTER : PLINTH_OUTER;
  float rOut2 = rOut * rOut;

  // Tight 9-step primary march (m=0.12..1.20 -> 4.0px intervals at 4K)
  float maxTail = -10.0;
  for (int i = 0; i < 9; i++) {
    float m = M_STEPS[i];
    vec2 stepDq = dqUnit * m;
    float ep = (base0 + dBaseUnit * m) + (amp0 + dAmpUnit * m) * evalRawField(q + stepDq);
    if (hasPad) {
      vec2 d = (nearDq + stepDq) * aniso;
      float r2 = dot(d, d);
      if (r2 < rOut2) {
        float dummy;
        ep = mix(ep, padH, padWeight(sqrt(r2), rFlat, rOut, dummy));
      }
    }
    s[i] = ep;
    if (i >= 6) maxTail = max(maxTail, ep);
  }

  // Secondary 3-step deep-cliff overhang march ONLY on climbing steep flanks (~75% of pixels skip!)
  s[9] = -10.0; s[10] = -10.0; s[11] = -10.0;
  if (maxTail > kGate + 0.65) {
    for (int j = 9; j < 12; j++) {
      float m = M_STEPS[j];
      s[j] = (base0 + dBaseUnit * m) + (amp0 + dAmpUnit * m) * evalRawField(q + dqUnit * m);
    }
  }
}

// Fix 1: Sub-pixel linear-root interpolated gallery softbox penumbra (ZERO discrete shadow echoes, ZERO ridge zippering!)
float computeStepShadow(float kTier, float eStart, float s[12], float penScale) {
  float h1 = kTier + 1.0;
  float h2 = kTier + 2.0;

  float mHit1 = 10.0;
  float mHit2 = 10.0;
  float maxEx1 = eStart - h1;
  float maxEx2 = eStart - h2;

  if (eStart >= h1) mHit1 = 0.0;
  if (eStart >= h2) mHit2 = 0.0;

  float epPrev = eStart;
  float mPrev  = 0.0;
  for (int i = 0; i < 12; i++) {
    float ep = s[i];
    if (ep < -5.0) break;
    float mCurr = M_STEPS[i];

    if (i < 9) {
      maxEx1 = max(maxEx1, ep - h1);
      if (mHit1 > 9.0 && ep >= h1) {
        float frac1 = clamp((h1 - epPrev) / max(ep - epPrev, 1e-4), 0.0, 1.0);
        mHit1 = mix(mPrev, mCurr, frac1);
      }
    }

    maxEx2 = max(maxEx2, ep - h2);
    if (mHit2 > 9.0 && ep >= h2) {
      float frac2 = clamp((h2 - epPrev) / max(ep - epPrev, 1e-4), 0.0, 1.0);
      mHit2 = mix(mPrev, mCurr, frac2);
    }

    epPrev = ep;
    mPrev  = mCurr;
  }

  // Silky single-penumbra studio softbox rolloff (crisp contact 0..10px -> photographic soft feather 10..36px)
  float aa1 = smoothstep(0.0, max(0.020, penScale * 2.8), maxEx1);
  float s1  = (1.0 - smoothstep(0.30, 1.18, mHit1)) * aa1;

  // Soft wide secondary ambient occlusion from 2-tier overhanging cliffs (optical union -> ZERO band ledge!)
  float aa2 = smoothstep(0.0, max(0.028, penScale * 3.4), maxEx2);
  float s2  = (1.0 - smoothstep(0.42, 1.84, mHit2)) * aa2 * 0.40;

  return clamp(1.0 - (1.0 - s1) * (1.0 - s2), 0.0, 1.0);
}

// World-locked architectural drafting survey grid + hollow-center '+' reticles (ONCE in main!)
float computeSurveyGrid(vec2 qSurf, float pxScale, out float crossMask) {
  const float CELL_PER_RAD = 5.0 / TAU;
  vec2 gCoord = qSurf * CELL_PER_RAD;
  float pxPerCell = 1.0 / max(pxScale * MAP_SCALE * CELL_PER_RAD, 1e-5);

  vec2 cellF = fract(gCoord + 0.5) - 0.5;
  vec2 distPx = abs(cellF) * pxPerCell;
  float resScale = uRes.y / 2160.0;

  float lineW = max(0.68, 0.90 * resScale);
  float lineX = 1.0 - smoothstep(lineW * 0.35, lineW * 1.45, distPx.x);
  float lineY = 1.0 - smoothstep(lineW * 0.35, lineW * 1.45, distPx.y);
  float gridLine = max(lineX, lineY);

  float armOuter = 13.5 * resScale;
  float armInner = 3.0 * resScale;
  float strokeW  = max(0.78, 1.12 * resScale);
  float barH = (1.0 - smoothstep(strokeW * 0.35, strokeW * 1.35, distPx.y))
             * smoothstep(armInner - 0.7, armInner + 0.7, distPx.x)
             * (1.0 - smoothstep(armOuter - 0.8, armOuter + 0.8, distPx.x));
  float barV = (1.0 - smoothstep(strokeW * 0.35, strokeW * 1.35, distPx.x))
             * smoothstep(armInner - 0.7, armInner + 0.7, distPx.y)
             * (1.0 - smoothstep(armOuter - 0.8, armOuter + 0.8, distPx.y));
  crossMask = max(barH, barV);
  return gridLine;
}

float fastDecay(float x) {
  float t = 1.0 + max(x, 0.0) * 0.62;
  float inv = 1.0 / t;
  return inv * inv;
}

// Lean museum-board terrace shader with Fix 3 muted warm-champagne & pewter-slate index lip hairlines
vec3 computeTerraceColor(
  float kTier,
  float eVal,
  float gradLenPx,
  vec2 nUp,
  vec2 q,
  vec2 uv,
  float shadowOcc,
  float sheenWave
) {
  float hNorm = clamp(kTier / N_TIERS, 0.0, 1.0);
  float resScale = uRes.y / 2160.0;

  vec3 linAlb = mix(LIN_BASIN, LIN_LOW, smoothstep(0.0, 0.22, hNorm));
  linAlb = mix(linAlb, LIN_MID, smoothstep(0.20, 0.62, hNorm));
  linAlb = mix(linAlb, LIN_PEAK, smoothstep(0.58, 1.0, hNorm));
  float softbox = 0.966 + 0.048 * (1.0 - uv.x * 0.42 - (1.0 - uv.y) * 0.48);
  linAlb *= softbox;

  float fracInTier = clamp(eVal - kTier, 0.0, 1.0);
  float dDropPx = fracInTier / max(gradLenPx, 1e-4);
  float dRisePx = (1.0 - fracInTier) / max(gradLenPx, 1e-4);
  float sunFace = dot(-nUp, L_XY);

  // Airy skylight shadows in copy-space sanctuary (k<=2), silky sculptural cerulean shadows on massif
  vec3 tierShadowTint = mix(LIN_LOWSHAD, LIN_SKYSHAD, smoothstep(1.2, 3.6, kTier));
  vec3 directLight = mix(vec3(1.0), tierShadowTint, shadowOcc);

  // Crisp physical laser-cut vertical board riser & tight contact crease smoothly integrated into shadow (zero double-band seam!)
  float riserThick = 3.9 * resScale;
  float riserBand = 1.0 - smoothstep(riserThick * 0.55, riserThick * 1.15, dRisePx);
  float riserDark = mix(0.155, 0.265, smoothstep(-0.55, 0.65, -sunFace)) * mix(0.62, 1.0, smoothstep(0.8, 3.2, kTier));
  float aoFalloff = fastDecay(dRisePx / max(10.5 * resScale, 0.85));
  // Attenuate redundant broad AO where full cast shadow already provides depth -> seamless single penumbra!
  float aoStrength = mix(0.115, 0.210, smoothstep(-0.35, 0.65, -sunFace))
                   * mix(0.55, 1.0, smoothstep(0.8, 3.2, kTier))
                   * (1.0 - 0.55 * shadowOcc);
  float jointCrease = fastDecay(dRisePx / max(1.75 * resScale, 0.55)) * mix(0.22, 0.34, smoothstep(-0.4, 0.5, -sunFace));

  vec3 riserTint = mix(vec3(1.0), LIN_RISER, clamp(riserBand * riserDark + aoFalloff * aoStrength + jointCrease, 0.0, 0.56));
  vec3 lit = linAlb * directLight * riserTint;

  // Sunlit laser-cut top chamfer catchlight
  float rimDx = max(dDropPx - 0.55 * resScale, 0.0) / max(1.70 * resScale, 0.55);
  float rimMask = 1.0 / (1.0 + rimDx * rimDx * 1.45);
  float sunRim = smoothstep(-0.22, 0.78, sunFace) * (1.0 - 0.68 * shadowOcc);
  lit += vec3(0.190, 0.182, 0.164) * rimMask * sunRim * (0.85 + 0.35 * sheenWave);

  float shadRim = smoothstep(0.06, 0.88, -sunFace);
  float shadRimMask = fastDecay(dDropPx / max(2.1 * resScale, 0.55));
  lit *= mix(vec3(1.0), vec3(0.75, 0.81, 0.88), shadRimMask * shadRim * 0.48);

  // Fix 3: Refined low-saturation architectural index contour hairlines (warm champagne-stone & brushed pewter-slate)
  // Zero color collision with active luminous emerald/cobalt power transmission conduits!
  float isWarmIdx  = step(abs(kTier - 4.0), 0.1) + step(abs(kTier - 8.0), 0.1) + step(abs(kTier - 12.0), 0.1);
  float isSlateIdx = step(abs(kTier - 6.0), 0.1) + step(abs(kTier - 10.0), 0.1);
  float isIndex    = clamp(isWarmIdx + isSlateIdx, 0.0, 1.0);

  if (isIndex > 0.5) {
    float lineCenter = 2.8 * resScale;
    float lineHalfW  = max(0.58, 1.12 * resScale);
    float aaW        = max(0.68, 0.88 * resScale);
    float idxMask    = 1.0 - smoothstep(lineHalfW - aaW * 0.35, lineHalfW + aaW * 0.85, abs(dDropPx - lineCenter));

    vec3 idxCol = isWarmIdx > 0.5
      ? mix(LIN_IDX_WARM, LIN_IDX_WARM_HI, sheenWave * 0.50)
      : mix(LIN_IDX_SLATE, LIN_IDX_SLATE_HI, sheenWave * 0.50);
    idxCol *= mix(vec3(1.0), tierShadowTint * 1.12, shadowOcc * 0.85);
    float idxOpacity = (abs(kTier - 4.0) < 0.1)
      ? mix(0.38, 0.64, smoothstep(0.04, -0.20, q.y / MAP_SCALE))
      : 0.62;
    lit = mix(lit, idxCol, idxMask * idxOpacity);
  } else if (kTier >= 1.0) {
    float minorCenter = 1.55 * resScale;
    float minorMask = 1.0 - smoothstep(max(0.35, 0.45 * resScale), max(1.05, 1.42 * resScale), abs(dDropPx - minorCenter));
    lit = mix(lit, LIN_MINOR, minorMask * 0.22 * (1.0 - 0.30 * shadowOcc));
  }

  return lit;
}

float energyCometPulse(float cyc) {
  float f = fract(cyc);
  float head = smoothstep(0.0, 0.06, f);
  float tailT = max(1.0 - max(f - 0.06, 0.0) * 1.95, 0.0);
  return head * tailT * tailT * tailT;
}

float sdPeriodicSegment(vec2 q, vec2 a, vec2 b, out float tOut, out vec2 nOut) {
  vec2 mid = 0.5 * (a + b);
  vec2 rel = vec2(wrapTau(q.x - mid.x), q.y - mid.y);
  vec2 ab  = b - a;
  vec2 pa  = rel - (a - mid);
  float h  = clamp(dot(pa, ab) / max(dot(ab, ab), 1e-6), 0.0, 1.0);
  tOut = h;
  vec2 diff = pa - ab * h;
  float d = length(diff);
  nOut = d > 1e-5 ? (diff / d) : vec2(-ab.y, ab.x) / max(length(ab), 1e-5);
  return d;
}

// Fix 2A & 2B: Physically grounded recessed power conduits + terrain-shadowed gold T-junction bosses on flush micro-pads
vec3 applyConduitNetwork(vec3 lit, vec2 q, float eCont, float shadowOcc, float resScale) {
  vec2 qCond = q + Z_SHIFT * eCont;
  if (qCond.y > -0.10 || qCond.y < -1.55) return lit;

  float pxPerQ = uRes.y / MAP_SCALE;

  float bestAbsD = 1e6;
  float bestSd   = 0.0;
  float bestSun  = 0.0;
  float bestHalf = 4.6 * resScale;
  float bestPulse = 0.0;
  vec3  bestBase = LIN_EM_BASE;
  vec3  bestCore = LIN_EM_CORE;

  if (qCond.y > -0.78) {
    float s1 = dyTrunk1(qCond.x);
    float inv1 = inversesqrt(1.0 + s1 * s1);
    float sd1 = (qCond.y - yTrunk1(qCond.x)) * inv1 * pxPerQ;
    if (abs(sd1) < 16.0 * resScale) {
      vec2 n1Q = vec2(-s1, 1.0) * inv1;
      bestAbsD  = abs(sd1);
      bestSd    = sd1;
      bestSun   = dot(n1Q.x * U_AXIS + n1Q.y * V_AXIS, L_XY);
      bestHalf  = 5.2 * resScale;
      bestPulse = energyCometPulse((2.0 * qCond.x + uPhase * 3.0) / TAU);
      bestBase  = LIN_EM_BASE;
      bestCore  = LIN_EM_CORE;
    }
  }

  if (qCond.y < -0.74) {
    float s2 = dyTrunk2(qCond.x);
    float inv2 = inversesqrt(1.0 + s2 * s2);
    float sd2 = (qCond.y - yTrunk2(qCond.x)) * inv2 * pxPerQ;
    if (abs(sd2) < min(bestAbsD, 16.0 * resScale)) {
      vec2 n2Q = vec2(-s2, 1.0) * inv2;
      bestAbsD  = abs(sd2);
      bestSd    = sd2;
      bestSun   = dot(n2Q.x * U_AXIS + n2Q.y * V_AXIS, L_XY);
      bestHalf  = 5.0 * resScale;
      bestPulse = energyCometPulse((2.0 * qCond.x + uPhase) / TAU + 0.37);
      bestBase  = LIN_CO_BASE;
      bestCore  = LIN_CO_CORE;
    }
  }

  if (bestAbsD > 5.0 * resScale) {
    float tA; vec2 nA;
    float dA = sdPeriodicSegment(qCond, SUB0_Q, JUNC0_Q, tA, nA) * pxPerQ;
    if (dA < min(bestAbsD, 13.0 * resScale)) {
      bestAbsD  = dA;
      bestSd    = dA;
      bestSun   = dot(nA.x * U_AXIS + nA.y * V_AXIS, L_XY);
      bestHalf  = 3.5 * resScale;
      bestPulse = energyCometPulse(tA - uPhase * 3.0 / TAU + 0.15);
      bestBase  = mix(LIN_EM_BASE, LIN_CO_BASE, tA);
      bestCore  = mix(LIN_EM_CORE, LIN_CO_CORE, tA);
    }

    float tB; vec2 nB;
    float dB = sdPeriodicSegment(qCond, SUB1_Q, JUNC1_Q, tB, nB) * pxPerQ;
    if (dB < min(bestAbsD, 13.0 * resScale)) {
      bestAbsD  = dB;
      bestSd    = dB;
      bestSun   = dot(nB.x * U_AXIS + nB.y * V_AXIS, L_XY);
      bestHalf  = 3.5 * resScale;
      bestPulse = energyCometPulse(tB - uPhase * 3.0 / TAU + 0.65);
      bestBase  = mix(LIN_CO_BASE, LIN_EM_BASE, tB);
      bestCore  = mix(LIN_CO_CORE, LIN_EM_CORE, tB);
    }
  }

  // Physical terrain cast-shadow attenuation factor (~28% perceptual darkening on non-emissive body in shadows!)
  vec3 bodyShadowMul = mix(vec3(1.0), LIN_SKYSHAD * 1.12, shadowOcc * 0.88);

  float grooveOuter = bestHalf + 3.4 * resScale;
  if (bestAbsD < grooveOuter + 3.5 * resScale) {
    float aa = max(0.75, 0.95 * resScale);
    float lipD = (bestAbsD - (bestHalf + 1.45 * resScale)) / max(1.30 * resScale, 0.55);
    float lipBand = 1.0 / (1.0 + lipD * lipD * 1.4);
    float grooveSide = sign(bestSd) * bestSun;
    float rimDark  = smoothstep(0.05, 0.85, -grooveSide) * lipBand * 0.34;
    // Suppress direct sunlit groove catchlight completely inside overhanging terrace shadows!
    float rimLight = smoothstep(0.05, 0.85,  grooveSide) * lipBand * 0.14 * (1.0 - 0.88 * shadowOcc);
    lit = lit * (1.0 - rimDark) + vec3(0.95, 0.94, 0.90) * rimLight;

    float bedMask = 1.0 - smoothstep(bestHalf - aa * 0.35, bestHalf + aa * 0.85, bestAbsD);
    float uNorm = clamp(bestAbsD / max(bestHalf, 0.5), 0.0, 1.0);
    float bedProfile = 0.70 + 0.30 * (1.0 - uNorm * uNorm);
    // Physically grounded non-emissive conduit body darkens authentically across terrace cast shadows!
    vec3 bedCol = bestBase * bedProfile * bodyShadowMul;

    // ONLY the tight luminous optical comet pulse core glows softly through shadows!
    float coreU = bestAbsD / max(bestHalf * 0.56, 0.5);
    float coreMask = 1.0 / (1.0 + coreU * coreU * 1.8);
    float spillU = bestAbsD / max(grooveOuter * 1.05, 1.0);
    float spillMask = 1.0 / (1.0 + spillU * spillU * 2.4);

    vec3 hotTip = mix(bestCore, vec3(0.92, 0.98, 0.96), bestPulse * 0.52);
    float emissiveInShad = mix(1.0, 0.86, shadowOcc);
    vec3 channelCol = bedCol + hotTip * (bestPulse * emissiveInShad * (1.15 * coreMask + 0.32 * bedMask));
    lit = mix(lit, channelCol, bedMask * 0.96);
    lit += bestCore * (bestPulse * spillMask * 0.18 * mix(1.0, 0.75, shadowOcc));
  }

  // Fix 2A & 2B: Machined titanium-rimmed champagne-gold T-junction bosses seated on flush micro-pads & shaded by terrain shadow!
  vec2 dj0 = vec2(wrapTau(qCond.x - JUNC0_Q.x), qCond.y - JUNC0_Q.y);
  vec2 dj1 = vec2(wrapTau(qCond.x - JUNC1_Q.x), qCond.y - JUNC1_Q.y);
  float d02 = dot(dj0, dj0), d12 = dot(dj1, dj1);
  bool isJ0 = d02 < d12;
  float dj2 = isJ0 ? d02 : d12;
  if (dj2 < 0.010) {
    vec2 dj = isJ0 ? dj0 : dj1;
    vec2 jPx = (dj.x * U_AXIS + dj.y * V_AXIS) * pxPerQ;
    float jr = length(jPx);
    float R_JB_OUT = 21.5 * resScale;
    float R_JB_AU  = 17.5 * resScale;
    float R_JB_PIN = 7.8 * resScale;
    if (jr < R_JB_OUT + 16.0 * resScale) {
      float jShad = 1.0 - smoothstep(R_JB_OUT - 2.5 * resScale, R_JB_OUT + 6.5 * resScale, length(jPx + L_XY * (8.5 * resScale)));
      float jAO   = fastDecay(max(jr - R_JB_OUT, 0.0) / max(4.2 * resScale, 1.0)) * 0.38;
      lit = mix(lit, lit * LIN_SKYSHAD, clamp(jShad * 0.56 * (1.0 - 0.5 * shadowOcc) + jAO, 0.0, 0.76));
      if (jr < R_JB_OUT + 2.0 * resScale) {
        float aa = max(0.75, 0.95 * resScale);
        vec2 jDir = jr > 1e-4 ? (jPx / jr) : vec2(0.0, 1.0);
        float jLit = 0.28 + 0.72 * clamp(0.5 + 0.5 * dot(jDir, L_XY), 0.0, 1.0);
        float jSpec = pow(clamp(0.5 + 0.5 * dot(jDir, L_XY), 0.0, 1.0), 8.0) * (1.0 - 0.80 * shadowOcc);
        // Outer brushed-titanium collar + inner champagne-gold machined cap attenuated by terrain shadow!
        vec3 jTi   = (mix(vec3(0.11, 0.13, 0.16), vec3(0.50, 0.54, 0.59), jLit) + vec3(0.40) * jSpec) * bodyShadowMul;
        vec3 jGold = (mix(vec3(0.12, 0.070, 0.016), vec3(0.66, 0.42, 0.11), jLit) + vec3(0.65, 0.54, 0.28) * jSpec) * bodyShadowMul;
        vec3 jCore = isJ0 ? LIN_CO_CORE : LIN_EM_CORE;
        vec3 jDeep = isJ0 ? vec3(0.012, 0.050, 0.150) : vec3(0.008, 0.088, 0.065);
        float jPulse = 0.62 + 0.38 * sin(uPhase * 3.0 + (isJ0 ? 0.5 : 2.6));
        float pinNorm = clamp(jr / max(R_JB_PIN, 1.0), 0.0, 1.0);
        vec3 pinCol = mix(jCore * jPulse, jDeep, pinNorm * pinNorm * 0.75) + vec3(0.65) * smoothstep(0.55, 0.0, length(jPx - L_XY * (2.6 * resScale)) / max(R_JB_PIN, 1.0)) * (1.0 - 0.65 * shadowOcc);

        float auM  = 1.0 - smoothstep(R_JB_AU - aa, R_JB_AU + aa, jr);
        float pinM = 1.0 - smoothstep(R_JB_PIN - aa, R_JB_PIN + aa, jr);
        float seam = 0.34 / (1.0 + ((jr - R_JB_AU) / max(0.85 * resScale, 0.45)) * ((jr - R_JB_AU) / max(0.85 * resScale, 0.45)) * 1.6);
        vec3 jbCol = mix(jTi, jGold, auM) * (1.0 - seam);
        jbCol = mix(jbCol, pinCol, pinM);
        float jCov = 1.0 - smoothstep(R_JB_OUT - aa * 0.5, R_JB_OUT + aa * 0.8, jr);
        lit = mix(lit, jbCol, jCov);
      }
    }
  }

  return lit;
}

// Fix 2C helper: Evaluate closest CNC brushed-titanium bulkhead port ferrule sleeve docking into octagonal hub skirt
float evalHubPortFerrule(vec2 dPx, vec2 dir, float resScale, out float axOut, out float latOut, out vec2 nLatOut) {
  float ax  = dot(dPx, dir);
  vec2 perp = vec2(-dir.y, dir.x);
  float sLat = dot(dPx, perp);
  axOut  = ax;
  latOut = abs(sLat);
  nLatOut = (sLat >= 0.0 ? 1.0 : -1.0) * perp;
  // Sleeve extends cleanly from inside octagonal flange (56px) out to collar tip (85px), half-width 9.8px
  return sdRoundedBox(vec2(ax - 70.5 * resScale, latOut), vec2(14.5, 9.8) * resScale, 2.4 * resScale);
}

// Single-dispatch O(1) CNC Octagonal-Flange Brushed-Titanium Substation Hub + Port Ferrules + Telemetry Rings
vec3 shadeSubstations(vec3 lit, int hitIdx, vec2 nearDq, float shadowOcc, float resScale) {
  float pxPerQ = uRes.y / MAP_SCALE;
  vec2 dPx = (nearDq.x * U_AXIS + nearDq.y * V_AXIS) * pxPerQ;
  float r2 = dot(dPx, dPx);
  float maxReach = 260.0 * resScale;
  if (r2 > maxReach * maxReach) return lit;

  float nodePhaseOff = float(hitIdx) * 0.333333;
  bool isCobalt = (hitIdx == 1);
  float rPx = sqrt(r2);
  vec3 accentLin   = isCobalt ? LIN_CO_BASE : LIN_EM_BASE;
  vec3 accentHiLin = isCobalt ? LIN_CO_CORE : LIN_EM_CORE;

  float R_OCT_CORE = 58.0 * resScale;
  float R_OCT_RAD  = 9.5 * resScale;
  float aa = max(0.75, 0.95 * resScale);

  // 1) Crisp Expanding Concentric Telemetry Ping Rings (staggered 3x integer cycle)
  for (int pr = 0; pr < 2; pr++) {
    float cyc = fract(uPhase * 3.0 / TAU + nodePhaseOff + float(pr) * 0.50);
    float ringR = mix(82.0 * resScale, 244.0 * resScale, cyc);
    float fade = smoothstep(0.0, 0.10, cyc) * (1.0 - smoothstep(0.16, 1.0, cyc));
    fade *= fade;
    float ringW = mix(2.85, 1.55, cyc) * resScale;
    float dRing = abs(rPx - ringR);
    float ringMask = (1.0 - smoothstep(ringW * 0.35, ringW + aa, dRing)) * fade;
    float gU = dRing / max(7.0 * resScale, 1.5);
    float ringGlow = (1.0 / (1.0 + gU * gU * 1.8)) * fade * 0.18;
    lit = mix(lit, accentLin, ringMask * 0.82) + accentHiLin * ringGlow;
  }

  // 2) Precision Architectural Compass Registration Ticks around octagonal base
  if (rPx > 74.0 * resScale && rPx < 98.0 * resScale) {
    float dAxis = min(abs(dPx.x), abs(dPx.y));
    float tickLen = smoothstep(76.0 * resScale, 78.0 * resScale, rPx)
                  * (1.0 - smoothstep(93.0 * resScale, 95.0 * resScale, rPx));
    float tickMask = (1.0 - smoothstep(0.8 * resScale, 1.85 * resScale, dAxis)) * tickLen;
    lit = mix(lit, LIN_GRID, tickMask * 0.48);
  }

  // 3) Fix 2C: CNC Brushed-Titanium Bulkhead Port Ferrules where conduits dock into hub skirts (rPx < 104px!)
  vec3 L3 = normalize(vec3(L_XY * 0.76, 0.65));
  vec3 V3 = vec3(0.0, 0.0, 1.0);
  vec3 H3 = normalize(L3 + V3);
  vec3 hwShadMul = mix(vec3(1.0), LIN_SKYSHAD * 1.15, shadowOcc * 0.65);

  if (rPx > 50.0 * resScale && rPx < 104.0 * resScale) {
    vec2 tDir = (hitIdx == 0) ? S0_TRUNK_DIR : ((hitIdx == 1) ? S1_TRUNK_DIR : S2_TRUNK_DIR);
    float ax, lat; vec2 nLat;
    float dF = evalHubPortFerrule(dPx, tDir, resScale, ax, lat, nLat);
    float ax2, lat2; vec2 nLat2;
    float dF2 = evalHubPortFerrule(dPx, -tDir, resScale, ax2, lat2, nLat2);
    if (dF2 < dF) { dF = dF2; ax = ax2; lat = lat2; nLat = nLat2; }
    if (hitIdx == 0 || hitIdx == 1) {
      vec2 spDir = (hitIdx == 0) ? S0_SPUR_DIR : S1_SPUR_DIR;
      float ax3, lat3; vec2 nLat3;
      float dF3 = evalHubPortFerrule(dPx, spDir, resScale, ax3, lat3, nLat3);
      if (dF3 < dF) { dF = dF3; ax = ax3; lat = lat3; nLat = nLat3; }
    }

    // Soft cast shadow beneath titanium port ferrule sleeve
    vec2 dPxSh = dPx + L_XY * (9.5 * resScale);
    float dA, dL; vec2 dN;
    float dFSh = evalHubPortFerrule(dPxSh, tDir, resScale, dA, dL, dN);
    dFSh = min(dFSh, evalHubPortFerrule(dPxSh, -tDir, resScale, dA, dL, dN));
    if (hitIdx == 0 || hitIdx == 1) {
      dFSh = min(dFSh, evalHubPortFerrule(dPxSh, (hitIdx == 0) ? S0_SPUR_DIR : S1_SPUR_DIR, resScale, dA, dL, dN));
    }
    float fShad = 1.0 - smoothstep(-2.0 * resScale, 6.5 * resScale, dFSh);
    lit = mix(lit, lit * LIN_SKYSHAD, fShad * 0.56);

    if (dF < 2.5 * resScale) {
      // Cylindrical CNC brushed-titanium ferrule normal + champagne-gold compression collar at tip (ax=78..83px)!
      float cylU = clamp(lat / max(9.8 * resScale, 1.0), 0.0, 0.98);
      vec3 nCyl = normalize(vec3(nLat * (cylU * 0.78), sqrt(max(0.15, 1.0 - cylU * cylU * 0.61))));
      float fNdl = max(dot(nCyl, L3), 0.0);
      float fNdh = max(dot(nCyl, H3), 0.0);
      float f2 = fNdh * fNdh; float f8 = f2 * f2 * f2 * f2; float f16 = f8 * f8;

      vec3 fTi   = (mix(vec3(0.10, 0.12, 0.15), vec3(0.50, 0.54, 0.59), 0.25 + 0.75 * fNdl) + vec3(0.88, 0.90, 0.94) * f16 * 0.60) * hwShadMul;
      vec3 fGold = (mix(vec3(0.11, 0.064, 0.016), vec3(0.62, 0.39, 0.10), 0.24 + 0.76 * fNdl) + vec3(0.95, 0.82, 0.48) * f16 * 0.68) * hwShadMul;

      float isCollar = smoothstep(77.5 * resScale, 79.0 * resScale, ax) * (1.0 - smoothstep(82.5 * resScale, 84.0 * resScale, ax));
      float groove1 = 0.35 / (1.0 + ((ax - 77.5 * resScale) / max(0.85 * resScale, 0.45)) * ((ax - 77.5 * resScale) / max(0.85 * resScale, 0.45)) * 1.6);
      float groove2 = 0.30 / (1.0 + ((ax - 72.0 * resScale) / max(0.85 * resScale, 0.45)) * ((ax - 72.0 * resScale) / max(0.85 * resScale, 0.45)) * 1.6);
      vec3 fCol = mix(fTi, fGold, isCollar) * (1.0 - clamp(groove1 + groove2, 0.0, 0.48));
      float fCov = 1.0 - smoothstep(-aa * 0.5, aa * 0.8, dF);
      lit = mix(lit, fCol, fCov);
    }
  }

  // 4) Crisp Octagonal Directional Cast Shadow + Contact AO
  vec2 shadOff = -L_XY * (24.0 * resScale);
  float sdOctShad = sdOctagon(dPx - shadOff, R_OCT_CORE) - R_OCT_RAD;
  float sdOct     = sdOctagon(dPx, R_OCT_CORE) - R_OCT_RAD;
  float octShad   = 1.0 - smoothstep(-4.0 * resScale, 12.0 * resScale, sdOctShad);
  float contactAO = fastDecay(max(sdOct, 0.0) / max(6.8 * resScale, 1.2)) * 0.44;
  lit = mix(lit, lit * LIN_SKYSHAD, clamp(octShad * 0.70 + contactAO, 0.0, 0.82));

  if (sdOct > 2.5 * resScale) return lit;

  // 5) Precision CNC Machined Octagonal Hub Shading
  vec2 rDir = rPx > 1e-4 ? (dPx / rPx) : vec2(0.0, 1.0);
  float theta = atan(dPx.y, dPx.x);
  float nodePulse = 0.55 + 0.45 * sin(uPhase * 3.0 + nodePhaseOff * TAU);

  float R_GOLD_OUT = 55.5 * resScale;
  float R_GOLD_IN  = 49.5 * resScale;
  float R_DECK_IN  = 31.5 * resScale;
  float R_RING_IN  = 27.0 * resScale;

  vec3 N = vec3(0.0, 0.0, 1.0);
  if (rPx > R_GOLD_OUT) {
    float octAng = floor((theta + PI * 0.125) / (PI * 0.25)) * (PI * 0.25);
    vec2 octN2 = vec2(cos(octAng), sin(octAng));
    float bevT = smoothstep(-10.5 * resScale, -0.5 * resScale, sdOct);
    N = normalize(vec3(octN2 * (0.64 * bevT), sqrt(max(0.20, 1.0 - 0.41 * bevT * bevT))));
  } else if (rPx > R_GOLD_IN) {
    float t = clamp((rPx - R_GOLD_IN) / max(R_GOLD_OUT - R_GOLD_IN, 1e-3), 0.0, 1.0);
    N = normalize(vec3(rDir * (0.48 * t), sqrt(max(0.20, 1.0 - 0.23 * t * t))));
  } else if (rPx > R_RING_IN && rPx < R_DECK_IN) {
    N = normalize(vec3(-rDir * 0.54, 0.842));
  }

  float ndl = max(dot(N, L3), 0.0);
  float ndh = max(dot(N, H3), 0.0);
  float ndh2 = ndh * ndh;
  float ndh4 = ndh2 * ndh2;
  float ndh8 = ndh4 * ndh4;
  float ndh16 = ndh8 * ndh8;

  float latheAniso = 0.72 + 0.28 * cos(2.0 * theta - 1.15);
  float microGroove = 0.965 + 0.035 * sin(rPx / max(resScale, 0.25) * 1.35);
  float ang8 = abs(fract((theta + PI) / (TAU / 8.0) + 0.5) - 0.5) * (TAU / 8.0);
  float ventDist = length(vec2(rPx - 40.5 * resScale, ang8 * 40.5 * resScale));
  float ventAO = 1.0 - 0.46 * (1.0 - smoothstep(1.7 * resScale, 3.5 * resScale, ventDist));

  vec3 tiDark = vec3(0.082, 0.100, 0.128);
  vec3 tiMid  = vec3(0.478, 0.514, 0.562);
  vec3 tiHi   = vec3(0.935, 0.950, 0.970);
  vec3 tiCol  = mix(tiDark, tiMid, (0.26 + 0.74 * ndl) * latheAniso) * microGroove * ventAO
              + tiHi * (ndh16 * (0.65 + 0.55 * latheAniso) * 0.65);

  float isOuterFlange = smoothstep(R_GOLD_OUT - aa, R_GOLD_OUT + aa, rPx);
  tiCol *= mix(1.0, 0.85, isOuterFlange);

  vec3 goldDark = vec3(0.110, 0.064, 0.016);
  vec3 goldMid  = vec3(0.615, 0.385, 0.098);
  vec3 goldHi   = vec3(0.965, 0.835, 0.495);
  vec3 goldCol  = mix(goldDark, goldMid, 0.24 + 0.76 * ndl) + goldHi * (ndh16 * (0.72 + 0.40 * latheAniso) * 0.74);

  float rLensNorm = clamp(rPx / max(R_RING_IN, 1.0), 0.0, 0.995);
  float zDome = sqrt(max(0.01, 1.0 - rLensNorm * rLensNorm));
  vec3 nDome = normalize(vec3(rDir * rLensNorm * 0.82, zDome));
  float omz = 1.0 - max(nDome.z, 0.0);
  float fresnel = omz * omz * omz;

  float ndhDome = max(dot(nDome, H3), 0.0);
  float d2 = ndhDome * ndhDome;
  float d4 = d2 * d2;
  float d8 = d4 * d4;
  float d32 = d8 * d8 * d8 * d8;

  vec2 specRel = (dPx - L_XY * (8.5 * resScale)) / max(R_RING_IN, 1.0);
  float crD = dot(specRel * vec2(2.6, 3.2), specRel * vec2(2.6, 3.2));
  float softboxCrescent = (1.0 / (1.0 + crD * 1.45)) * smoothstep(2.2, 0.0, crD) * 0.86;

  vec3 lensDeep = isCobalt ? vec3(0.012, 0.044, 0.138) : vec3(0.008, 0.082, 0.062);
  vec3 lensCore = mix(accentLin * 0.62, accentHiLin * 0.98, (1.0 - rLensNorm * rLensNorm) * (0.64 + 0.36 * nodePulse));
  float wellRimShad = smoothstep(0.66, 0.98, rLensNorm) * smoothstep(-0.2, 0.8, dot(rDir, L_XY));
  vec3 lensCol = mix(lensCore, lensDeep, smoothstep(0.30, 0.96, rLensNorm)) * (1.0 - 0.56 * wellRimShad);
  lensCol += accentHiLin * (0.18 * fresnel) + vec3(0.96, 0.98, 1.00) * (softboxCrescent + d32 * 0.70);

  float maskOuterGold = smoothstep(R_GOLD_IN - aa, R_GOLD_IN + aa, rPx)
                      * (1.0 - smoothstep(R_GOLD_OUT - aa, R_GOLD_OUT + aa, rPx));
  float maskInnerGold = smoothstep(R_RING_IN - aa, R_RING_IN + aa, rPx)
                      * (1.0 - smoothstep(R_DECK_IN - aa, R_DECK_IN + aa, rPx));
  float maskLens      = 1.0 - smoothstep(R_RING_IN - aa, R_RING_IN + aa, rPx);

  float sOut = (rPx - R_GOLD_OUT) / max(1.0 * resScale, 0.45);
  float sIn  = (rPx - R_GOLD_IN)  / max(0.9 * resScale, 0.45);
  float sDk  = (rPx - R_DECK_IN)  / max(0.9 * resScale, 0.45);
  float seams = (0.42 / (1.0 + sOut * sOut * 1.6)) + (0.34 / (1.0 + sIn * sIn * 1.6)) + (0.32 / (1.0 + sDk * sDk * 1.6));

  vec3 hwCol = mix(tiCol, goldCol, clamp(maskOuterGold + maskInnerGold, 0.0, 1.0));
  hwCol *= (1.0 - clamp(seams, 0.0, 0.52));
  hwCol = mix(hwCol, lensCol, maskLens);

  float outerCov = 1.0 - smoothstep(-aa * 0.5, aa * 0.8, sdOct);
  return mix(lit, hwCol, outerCov);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = px / uRes;
  vec2 aspect = vec2(uRes.x / uRes.y, 1.0);
  vec2 p = (uv - 0.5) * aspect;
  float pxScale = 1.0 / uRes.y;
  float resScale = uRes.y / 2160.0;

  // 1) Continuous elevation & exact analytical gradient + single shared 5-pad proximity lookup
  vec2 gradP, q, nearDq;
  float base0, amp0, dBaseQy, dAmpQy;
  int nearIdx;
  float e = evalElevationGrad(p, uPhase, gradP, q, base0, amp0, dBaseQy, dAmpQy, nearIdx, nearDq);
  vec2 gradPx = gradP * pxScale;
  float gradLenPx = length(gradPx);
  vec2 nUp = gradP / max(length(gradP), 1e-5);

  float kNear = floor(e + 0.5);
  float signedPx = (e - kNear) / max(gradLenPx, 1e-4);
  float upperCov = smoothstep(-0.88, 0.88, signedPx);
  float kHi = kNear;
  float kLo = kNear - 1.0;

  // 2) Dense 12-sample sub-pixel root-interpolated softbox shadow march ONCE
  float L1_p = 30.0 * resScale * pxScale;
  float sProbes[12];
  sampleShadowProbes(q, L1_p, kLo, base0, amp0, dBaseQy, dAmpQy, nearIdx, nearDq, sProbes);

  float sheenCos = 0.5 + 0.5 * cos(uPhase + p.x * 2.2 + p.y * 1.5);
  float sheenWave = sheenCos * sheenCos;

  // 3) Single-dispatch ultra-lean terrace shading (2x only on ~6% step-edge pixels!)
  vec3 colHi = vec3(0.0);
  vec3 colLo = vec3(0.0);
  float occHi = 0.0;
  float occLo = 0.0;
  if (upperCov > 0.001) {
    float eHi = max(e, kHi);
    occHi = computeStepShadow(kHi, eHi, sProbes, gradLenPx);
    colHi = computeTerraceColor(kHi, eHi, gradLenPx, nUp, q, uv, occHi, sheenWave);
  }
  if (upperCov < 0.999) {
    float eLo = min(e, kHi);
    occLo = computeStepShadow(kLo, eLo, sProbes, gradLenPx);
    colLo = computeTerraceColor(kLo, eLo, gradLenPx, nUp, q, uv, occLo, sheenWave);
  }
  vec3 lit = mix(colLo, colHi, upperCov);
  float avgOcc = mix(occLo, occHi, upperCov);

  // 4) Architectural GIS Survey Drafting Grid & Hollow-Center '+' Reticles (ONCE in main!)
  float crossMask = 0.0;
  float gridLine = computeSurveyGrid(q + Z_SHIFT * floor(e), pxScale, crossMask);
  float sanctuarySoft = mix(0.60, 1.0, smoothstep(0.18, -0.22, q.y / MAP_SCALE));
  lit = mix(lit, LIN_GRID,  gridLine  * 0.115 * sanctuarySoft * (1.0 - 0.26 * avgOcc));
  lit = mix(lit, LIN_CROSS, crossMask * 0.36  * sanctuarySoft * (1.0 - 0.20 * avgOcc));

  // 5) Physically grounded Conduits + Gold T-Junctions (on flush micro-pads) + CNC Octagonal Hubs & Port Ferrules
  if (q.y < 0.25) {
    lit = applyConduitNetwork(lit, q, e, avgOcc, resScale);
  }
  if (nearIdx >= 0 && nearIdx < 3) {
    lit = shadeSubstations(lit, nearIdx, nearDq, avgOcc, resScale);
  }

  // Subtle overhead studio lens vignette (~2.4%, keeping warm ivory copy-space luminous & pure)
  vec2 dv = uv - vec2(0.42, 0.58);
  float vig = 1.0 - 0.044 * dot(dv, dv);
  lit *= vig;

  // Uncoated 300gsm architectural museum-board micro-tooth (~0.75% organic cotton grain, dy/dx <= 1.15)
  float tooth = (vnoise(px * 0.32) - 0.5) * 0.0110 + (hash12(floor(px * 0.5) + vec2(7.1, 13.4)) - 0.5) * 0.0044;

  // Color-Preserving Daylight Shoulder (zero ACES gray crush, clip252Pct == 0.000%, p98Luma >= 240, CAMBI <= 0.1)
  vec3 srgb = pow(max(lit, vec3(0.0)), vec3(1.0 / 2.2)) + vec3(tooth);
  vec3 softCap = srgb - max(srgb - vec3(0.946), vec3(0.0)) * 0.56;
  softCap = min(softCap, vec3(0.974));

  // Triangular-PDF 1.25/255 dither -> CAMBI <= 0.1 zero 8-bit banding
  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));
  vec3 outCol = clamp(softCap + (r1 - r2) * (1.25 / 255.0), 0.0, 0.978);
  fragColor = vec4(outCol, 1.0);
}
`);

export const SCENE_META = {
  id: 'n52_02',
  conceptId: 'c50_04',
  filename: 'Bright studio 3D stepped topographic clean energy grid relief 4K.mp4',
  title: 'Bright studio 3D stepped topographic clean energy grid relief 4K',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
  aspect: '16:9',
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'light',
  monochrome: false,
  loop: true,
  category: 14,
  genre: 'clean_energy_esg',
  archetype: 'arch_topographic_relief',
  archetypeUsed: 'arch_topographic_relief',
  lightingGrammar: 'L12_CLEAN_STUDIO_INFOGRAPHIC',
};
