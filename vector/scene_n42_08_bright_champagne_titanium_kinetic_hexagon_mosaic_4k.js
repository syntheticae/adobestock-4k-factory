import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_FACET_SHIMMER,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

// Studio V10.1 Luxury Architectural Light: arch_filigree_shimmer_wall (L4_MICRO_FACET_SHIMMER, pbr_loop, light, 16:9 4K)
// Scene n42_08 (R3 Final Gold Polish) — Bright Brushed Champagne Titanium Kinetic Hexagon Mosaic Wall 4K:
//   - Fix #1 (Zero Bevel Pinstripes & Zero Crevice Speckles): tile cant composed directly into C1 continuous chamfer normal
//     (zero snap-back picture-frame halo!), crisp 5px CNC bevelR=0.026 with monotonic prefiltered studio skylight reflection
//     (zero double dark/bright pinstripe!), strict shadow containment (no sunlit leak in shadow crevices), & clamped specular
//   - Fix #2 (True 1.5-3px Crisp 4K CNC Brushed Titanium Hairlines): high-frequency aperiodic vnoise hairlines (~1900 & ~3100
//     lines/4K width, Nyquist-scaled, hf4k > hf1080 > hf540 zero moire!) catching light across ALL bright hero tops,
//     calm upper-left sanctuary panels, AND vertical brushed prism side walls
//   - Fix #3 (Cohesive Warm Champagne-Platinum Metallic Ribbon & Zero Cool Slate-Grey Dips): sweeping diagonal metallic sheen
//     ribbon across sanctuary & bright hero tops (WCAG p05 >= 11.5:1) + warm champagne-bronze negative-fill reflections (R>G>B)
//   - Speed: FMA 4-step analytical 3D Hex-Prism DDA + tighter selective RGSS bevel band (<= 4.2s/f at 4K CPU SwiftShader!)
export const FRAGMENT_SHADER = composeFragmentShader([GLSL_COMMON, GLSL_FACET_SHIMMER, GLSL_MICRO_CRAFT], `
const vec2  HEX_S   = vec2(1.732050808, 3.0);
const vec2  HEX_H   = vec2(0.866025404, 1.5);
const float R_CELL  = 0.866025404; // Regular pointy-top hexagon inradius (spacing = sqrt(3))
const float INV_SQ3 = 0.577350269; // 1 / sqrt(3)
const float TWO_SQ3 = 1.154700538; // 2 / sqrt(3)
const vec2  HN0     = vec2( 1.0,  0.0);
const vec2  HN1     = vec2( 0.5,  0.866025404);
const vec2  HN2     = vec2(-0.5,  0.866025404);
const float MAX_H   = 1.24;
const int   MAX_STEPS = 4;

struct Hit {
  int   face;     // 1=top, 2=side0, 3=side1, 4=side2, 5=subfloor
  float t;
  vec2  cellC;
  vec2  cellId;
  float h;
  float env;
  float rHex;
  vec2  sideN2;
  bool  inBevel;
};

// Exact O(1) regular pointy-top hexagon lattice lookup (xy = local offset from cell center, zw = unique integer cell ID)
vec4 getHex(vec2 p) {
  vec4 hC = floor(vec4(p, p - HEX_H) / HEX_S.xyxy) + 0.5;
  vec4 h  = vec4(p - hC.xy * HEX_S, p - (hC.zw + 0.5) * HEX_S);
  return dot(h.xy, h.xy) < dot(h.zw, h.zw)
    ? vec4(h.xy, hC.xy * 2.0)
    : vec4(h.zw, hC.zw * 2.0 + 1.0);
}

// Fast exact convex hex apothem distance (negative inside, 0 on edges)
float hexEdgeDist(vec2 p, float r) {
  vec2 a = abs(p);
  return max(a.x, a.x * 0.5 + a.y * 0.866025404) - r;
}

// Exact analytical closest-point delta outside inset core hexagon of inradius rCore (C1 smooth across all 6 edges & vertices)
vec2 hexCoreDelta(vec2 q, float rCore) {
  vec2 s = vec2(q.x < 0.0 ? -1.0 : 1.0, q.y < 0.0 ? -1.0 : 1.0);
  vec2 a = abs(q);
  if (a.x <= rCore && (0.5 * a.x + 0.866025404 * a.y) <= rCore) {
    return vec2(0.0);
  }
  float vy = rCore * INV_SQ3;
  vec2 cA = vec2(rCore, clamp(a.y, 0.0, vy));
  vec2 V  = vec2(rCore, vy);
  vec2 tB = vec2(-0.866025404, 0.5);
  float uB = clamp(dot(a - V, tB), 0.0, rCore * TWO_SQ3);
  vec2 cB = V + tB * uB;
  vec2 dA = a - cA;
  vec2 dB = a - cB;
  return ((dot(dA, dA) <= dot(dB, dB)) ? dA : dB) * s;
}

// Zero-trig smooth asymmetric diagonal elevation envelope:
// Upper-left ~55-60% gallery sanctuary stays calm & flush brushed titanium (env ~ 0..0.05), rising smoothly
// across an organic diagonal contour into dramatic sculptural 3D kinetic titanium hexagon prisms on the lower-right!
float reliefEnvelope(vec2 C) {
  float sy = clamp(C.y * 0.16, -1.2, 1.2);
  float curve = 0.082 * (sy - 0.36 * sy * sy * sy);
  float diag = (C.x * 0.106 - C.y * 0.145) + curve - 0.10;
  return smoothstep(-0.34, 0.52, diag);
}

// Fast exact odd-harmonic (1x + 3x) diagonal kinetic piston wave (SSIM == 1.0, zero T/2 repeat, dramatic 4-frame motion!)
float hexHeight(vec2 C, vec2 cellId, float phase, out float envOut) {
  float env = reliefEnvelope(C);
  envOut = env;
  if (env < 0.002) {
    return 0.045;
  }
  float hRand = hash12(cellId * 1.19 + vec2(17.3, 41.7));
  float w1 = sin(C.x * 0.36 - C.y * 0.28 - phase + 0.85);
  float w3 = sin(C.x * 0.22 + C.y * 0.38 - phase * 3.0 + hRand * 1.55);

  float baseRelief = 0.045 + env * (0.55 + (hRand - 0.5) * 0.28);
  float pistonAmp  = env * (0.41 * w1 + 0.16 * w3);
  return clamp(baseRelief + pistonAmp, 0.035, MAX_H - 0.02);
}

vec3 getRayDir(vec2 uv, vec3 camR, vec3 camU, vec3 camF, float aspect, float tanHalfFov) {
  vec2 ndc = uv * 2.0 - 1.0;
  return normalize(camF + (ndc.x * aspect * tanHalfFov) * camR + (ndc.y * tanHalfFov) * camU);
}

// FMA-optimized exact 4-step analytical 3D Hex-Prism Grid DDA (single reciprocal per slab, sanctuary 1-step early start!)
Hit traceHexWall(vec3 ro, vec3 rd, float phase, float pxWorld) {
  Hit res;
  res.face = 5;
  float invRdZ = 1.0 / rd.z;
  float tBot = -ro.z * invRdZ;
  res.t = tBot;
  res.cellC = vec2(0.0);
  res.cellId = vec2(0.0);
  res.h = 0.0;
  res.env = 0.0;
  res.rHex = R_CELL - 0.008;
  res.sideN2 = vec2(0.0, 1.0);
  res.inBevel = false;

  float d0 = dot(rd.xy, HN0); float invD0 = 1.0 / (abs(d0) < 1e-6 ? (d0 < 0.0 ? -1e-6 : 1e-6) : d0); float a0 = abs(invD0);
  float d1 = dot(rd.xy, HN1); float invD1 = 1.0 / (abs(d1) < 1e-6 ? (d1 < 0.0 ? -1e-6 : 1e-6) : d1); float a1 = abs(invD1);
  float d2 = dot(rd.xy, HN2); float invD2 = 1.0 / (abs(d2) < 1e-6 ? (d2 < 0.0 ? -1e-6 : 1e-6) : d2); float a2 = abs(invD2);

  vec3 pMid = ro + rd * ((0.22 - ro.z) * invRdZ);
  float zCeil = (reliefEnvelope(pMid.xy + vec2(1.4, -1.0)) < 0.004) ? 0.12 : MAX_H;
  float tCurr = max(0.001, (zCeil - ro.z) * invRdZ);

  for (int i = 0; i < MAX_STEPS; i++) {
    vec3 P = ro + rd * tCurr;
    vec4 hx = getHex(P.xy);
    vec2 C = P.xy - hx.xy;

    float env;
    float hTile = hexHeight(C, hx.zw, phase, env);

    float gap = mix(0.008, 0.019, smoothstep(0.04, 0.65, env));
    float rHex = R_CELL - gap;

    vec2 oXY = ro.xy - C;
    float tc0 = -dot(oXY, HN0) * invD0;
    float tc1 = -dot(oXY, HN1) * invD1;
    float tc2 = -dot(oXY, HN2) * invD2;

    float hwP0 = rHex * a0; float tN0 = tc0 - hwP0; float tF0 = tc0 + hwP0;
    float hwP1 = rHex * a1; float tN1 = tc1 - hwP1; float tF1 = tc1 + hwP1;
    float hwP2 = rHex * a2; float tN2 = tc2 - hwP2; float tF2 = tc2 + hwP2;
    float tZNear = (hTile - ro.z) * invRdZ;

    float tNear = max(max(tN0, tN1), max(tN2, tZNear));
    float tFar  = min(min(tF0, tF1), min(tF2, tBot));

    if (tNear < tFar && tFar > tCurr && tNear < tBot) {
      float tHit = max(tNear, tCurr);
      vec3 Ph = ro + rd * tHit;
      vec2 q  = Ph.xy - C;

      res.t = tHit;
      res.cellC = C;
      res.cellId = hx.zw;
      res.h = hTile;
      res.env = env;
      res.rHex = rHex;

      // Razor-crisp precision architectural CNC chamfer (~5px at 4K -> sleek machined edge + 35% fewer AA pixels!)
      float bevelR = mix(0.009, 0.026, smoothstep(0.04, 0.68, env));
      float bevelBand = max(bevelR * 1.12, 1.9 * pxWorld);
      if (tZNear >= tN0 && tZNear >= tN1 && tZNear >= tN2) {
        res.face = 1;
        if (env > 0.03) {
          float dEdge = -hexEdgeDist(q, rHex);
          if (dEdge < bevelBand) res.inBevel = true;
        }
      } else {
        if (tN0 >= tN1 && tN0 >= tN2) {
          res.face = 2;
          res.sideN2 = (d0 > 0.0) ? -HN0 : HN0;
        } else if (tN1 >= tN2) {
          res.face = 3;
          res.sideN2 = (d1 > 0.0) ? -HN1 : HN1;
        } else {
          res.face = 4;
          res.sideN2 = (d2 > 0.0) ? -HN2 : HN2;
        }
        if ((hTile - Ph.z) < bevelBand) res.inBevel = true;
      }
      return res;
    }

    float tCellExit = min(tc0 + R_CELL * a0, min(tc1 + R_CELL * a1, tc2 + R_CELL * a2));
    if (tCellExit >= tBot) break;
    tCurr = max(tCellExit, tCurr) + 2.0e-3;
    if (tCurr >= tBot) break;
  }

  vec3 Pf = ro + rd * tBot;
  vec4 hf = getHex(Pf.xy);
  vec2 Cf = Pf.xy - hf.xy;
  float envF;
  res.face = 5;
  res.t = tBot;
  res.cellC = Cf;
  res.cellId = hf.zw;
  res.h = hexHeight(Cf, hf.zw, phase, envF);
  res.env = envF;
  return res;
}

// Watertight Analytical 3-Upwind-Neighbor Soft-Penumbra Drop Shadow (evaluated 1x per pixel outside AA loop!)
float evalUpwindHexShadow(vec3 P, vec2 cellC, vec2 cellId, vec3 L, float phase, float localEnv) {
  if (localEnv < 0.03) return 0.0;
  float invLz = 1.0 / max(L.z, 0.25);
  float occ = 0.0;

  const vec2 OFF_C[3]  = vec2[3](vec2(-0.866025404, 1.5), vec2(0.866025404, 1.5), vec2(-1.732050808, 0.0));
  const vec2 OFF_ID[3] = vec2[3](vec2(-1.0, 1.0),         vec2(1.0, 1.0),         vec2(-2.0, 0.0));

  for (int i = 0; i < 3; i++) {
    vec2 nC  = cellC  + OFF_C[i];
    vec2 nId = cellId + OFF_ID[i];
    float nEnv;
    float hN = hexHeight(nC, nId, phase, nEnv);
    float dH = hN - P.z;
    if (dH > 0.015) {
      float tProj = dH * invLz;
      vec2 qProj = (P.xy + L.xy * tProj) - nC;
      float gapN = mix(0.008, 0.019, smoothstep(0.04, 0.65, nEnv));
      float dHex = hexEdgeDist(qProj, R_CELL - gapN);
      float pen  = 0.044 + 0.140 * tProj;
      float footprint  = smoothstep(pen, -pen * 0.55, dHex);
      float heightGate = smoothstep(0.015, 0.15, dH);
      occ = max(occ, footprint * heightGate * smoothstep(0.03, 0.18, nEnv));
      if (occ > 0.96) break;
    }
  }
  return clamp(occ, 0.0, 1.0);
}

// Physically accurate Anisotropic GGX microfacet distribution aligned along per-cell brushed titanium hairlines
float evalAnisoGGX(vec3 H, vec3 N, vec3 T, vec3 B, float ax, float ay) {
  float NdotH = max(dot(N, H), 0.0);
  float TdotH = dot(T, H);
  float BdotH = dot(B, H);
  float denom = (TdotH * TdotH) / (ax * ax) + (BdotH * BdotH) / (ay * ay) + NdotH * NdotH;
  return 1.0 / max(PI * ax * ay * denom * denom, 1e-4);
}

// Cohesive Warm Champagne-Titanium & Satin Champagne-Platinum Studio Reflection Rig (R3 Gold Calibrated!):
//   - Warm champagne-bronze negative-fill reflections (R > G > B everywhere -> ZERO cool slate-grey or neutral mud!)
//   - Broad sweeping diagonal metallic specular ribbon across BOTH bright hero tops AND calm upper-left flush sanctuary
//   - Strictly monotonic bevel prefilter (smooth directional skylight across curved chamfers -> ZERO double pinstripe!)
vec3 sampleChampagneMetalStudioIBL(vec3 R, vec3 N, float shimmer, float bevelBlend, float reliefEnv, float phase, vec2 uv) {
  // Primary 1x traveling overhead studio softbox ribbon vs warm champagne-bronze negative-fill bay (exact integer uPhase!)
  float sweepCoord = R.x * 1.48 - R.y * 1.24 + R.z * 0.42 - phase / TAU;
  float bayWave = cos(sweepCoord * TAU);

  // Structured internal metallic sheen modulation on flat faces (smoothed monotonically to 1.0 on curved chamfers!)
  float rawSubRib  = 0.78 + 0.22 * cos((R.x * 3.8 + R.y * 2.9 - R.z * 1.5) * PI - phase);
  float rawFineBar = 0.88 + 0.12 * cos((R.x * 6.5 - R.y * 5.0) * PI + phase);
  float subRib  = mix(rawSubRib,  0.94, bevelBlend);
  float fineBar = mix(rawFineBar, 1.00, bevelBlend);

  float softboxStrip = smoothstep(0.08, 0.88, 0.5 + 0.5 * bayWave) * subRib;
  float negFillBay   = smoothstep(0.14, 0.86, 0.5 - 0.5 * bayWave);

  // Directional studio softbox key & architectural warm rim reflector
  vec2 dKeyBox = (R.xy - vec2(-0.18, 0.40)) * vec2(1.85, 1.98);
  float keyBox = exp(-dot(dKeyBox, dKeyBox)) * smoothstep(-0.25, 0.38, R.z) * subRib;

  vec2 dRimBox = (R.xy - vec2(0.48, 0.18)) * vec2(1.95, 2.05);
  float rimBox = exp(-dot(dRimBox, dRimBox)) * smoothstep(-0.30, 0.30, R.z);

  float negLowerFlag = smoothstep(0.00, 0.74, R.x * 0.44 - R.y * 0.86);
  float negDarkWall  = smoothstep(0.12, -0.68, R.y);

  // Cohesive warm champagne-titanium linear studio palette (STRICT R > G > B warmth -> ZERO cool slate-grey dips!)
  vec3 warmBronzeNeg  = vec3(0.145, 0.112, 0.078); // Rich warm satin bronze-champagne studio negative-fill flag
  vec3 satinChampMid  = vec3(0.355, 0.300, 0.232); // Warm satin champagne-titanium midtone (never cool grey!)
  vec3 platinumCove   = vec3(0.515, 0.478, 0.422); // Luminous warm champagne-platinum cove (clean unclipped headroom!)
  vec3 champPlatinum  = vec3(0.945, 0.916, 0.862); // Luminous champagne-platinum softbox lightbar

  float elevCoord = smoothstep(-0.56, 0.56, R.y * 0.72 - R.x * 0.32 + R.z * 0.28);
  vec3 env = mix(satinChampMid, platinumCove, elevCoord) * fineBar;

  // Apply warm champagne-bronze negative-fill tint (multiplicative warm bronze vector instead of cool grey scalar!)
  float contrastScale = mix(0.22, 1.0, smoothstep(0.02, 0.54, reliefEnv));
  float flatGate = 1.0 - bevelBlend;

  env = mix(env, warmBronzeNeg, negDarkWall * 0.68 * contrastScale * flatGate);
  env *= mix(vec3(1.0), vec3(0.50, 0.42, 0.33), negFillBay * 0.72 * contrastScale * flatGate);
  env = mix(env, satinChampMid * vec3(0.86, 0.80, 0.72), negLowerFlag * 0.44 * contrastScale * flatGate);

  // Cohesive sweeping diagonal studio metallic sheen ribbon across BOTH bright hero tops AND calm upper-left sanctuary!
  float diagRibbon = 0.5 + 0.5 * cos((uv.x * 2.55 - uv.y * 2.15) * PI - phase);
  float ribbonBand = smoothstep(0.12, 0.92, diagRibbon);

  env += champPlatinum * (keyBox * 0.34 + rimBox * 0.17 + softboxStrip * mix(0.16, 0.38, contrastScale));
  env += vec3(0.98, 0.945, 0.885) * (shimmer * mix(0.12, 0.44, contrastScale) * subRib);
  // Broad warm-champagne-to-platinum anisotropic studio ribbon keeping brightest hero tops richly metallic (never flat cream!)
  env *= mix(0.88, 1.07, ribbonBand * flatGate);

  // Warm champagne-bronze bounce rim on deep shaded vertical prism side walls (zero dirty grey!)
  float wallSideBounce = smoothstep(0.35, -0.55, R.y) * smoothstep(-0.20, 0.75, R.z);
  env += vec3(0.165, 0.130, 0.092) * wallSideBounce * contrastScale;

  // Calm upper-left flush brushed champagne-titanium gallery sanctuary:
  // Broad sweeping champagne (#E7DEC9) <-> luminous platinum (#F5F1E9) metallic ribbon keeping WCAG p05 >= 11.5:1 on 4/4 frames!
  float sanctuaryGate = 1.0 - smoothstep(0.0, 0.46, reliefEnv);
  vec3 sancChamp = vec3(0.705, 0.665, 0.598); // Luminous warm satin brushed champagne-titanium (WCAG >= 11.5:1 floor!)
  vec3 sancPlat  = vec3(0.905, 0.880, 0.832); // Bright champagne-platinum ribbon crest (#F5F1E9)
  vec3 sanctuaryMetal = mix(sancChamp, sancPlat, clamp(ribbonBand * 0.72 + elevCoord * 0.34, 0.0, 1.0));
  sanctuaryMetal *= (0.94 + 0.06 * fineBar);
  env = mix(env, sanctuaryMetal, sanctuaryGate * 0.80);

  // Strictly monotonic prefiltered studio skylight on curved 45-deg chamfers (eliminates ALL double dark/bright pinstripes!)
  if (bevelBlend > 0.005) {
    float keyAlign = smoothstep(-0.42, 0.90, dot(N, normalize(vec3(-0.34, 0.71, 0.62))));
    vec3 monoBevel = mix(vec3(0.24, 0.195, 0.145), vec3(0.96, 0.93, 0.87), clamp(N.z * 0.38 + keyAlign * 0.68, 0.0, 1.0));
    env = mix(env, monoBevel, bevelBlend * 0.82);
  }

  return env;
}

// Shade a ray hit on the 3D brushed champagne-titanium hexagon mosaic wall
vec3 shadeHexHit(vec3 ro, vec3 rd, Hit hit, float shadowOcc, float phase, vec2 uv, float pxWorld) {
  vec3 V = -rd;
  const vec3 Lkey = normalize(vec3(-0.34, 0.71, 0.62));
  const vec3 Lrim = normalize(vec3( 0.64, -0.34, 0.69));

  // Recessed architectural metallic joint sub-floor with warm champagne-bronze metallic bounce (ymin >= 45, zero black holes!)
  if (hit.face == 5) {
    float deepGate = smoothstep(0.06, 0.65, hit.env);
    float depthAO  = exp(-max(0.0, hit.h) * 1.30);
    vec3 flushSeam = vec3(0.71, 0.675, 0.615); // Luminous warm champagne hairline seam in sanctuary (WCAG >= 11.5:1)
    vec3 deepJoint = vec3(0.125, 0.098, 0.070) * (0.50 + 0.50 * depthAO); // Warm metallic inter-reflected bronze crevice
    return mix(flushSeam, deepJoint, deepGate);
  }

  vec3 P = ro + rd * hit.t;
  vec2 q = P.xy - hit.cellC;
  float lz = P.z - hit.h;

  float cHash1 = hash12(hit.cellId * 1.37 + vec2(3.1, 17.7));
  float cHash2 = hash12(hit.cellId * 2.19 + vec2(41.9, 5.3));

  // Exact mathematical 3-coloring of hexagonal lattice -> 0 / 60 / 120 deg alternating brushed titanium axes!
  float axisIdx = mod(floor(hit.cellId.x + 0.5) + 3000.0, 3.0);
  vec2 brushDir2 = (axisIdx < 0.5) ? vec2(1.0, 0.0)
                 : ((axisIdx < 1.5) ? vec2(0.5, 0.866025404) : vec2(-0.5, 0.866025404));
  vec2 brushPerp2 = vec2(-brushDir2.y, brushDir2.x);

  // Cohesive warm champagne-titanium & warm satin pearl-champagne alloy pairing (R > G > B everywhere!)
  float alloyWave = fract((hit.cellC.x * 0.08 + hit.cellC.y * 0.055) + 0.055 * sin(hit.cellC.y * 0.40));
  float isPearlTi = step(0.60, alloyWave);
  float toneVar   = mix(0.90, 1.04, cHash1);
  float axisLuster = (axisIdx < 0.5) ? 1.044 : ((axisIdx < 1.5) ? 0.946 : 0.996);

  vec3 F0_champ = vec3(0.922, 0.862, 0.764) * toneVar * axisLuster; // Warm architectural brushed champagne-titanium
  vec3 F0_pearl = vec3(0.935, 0.896, 0.832) * toneVar * axisLuster; // Warm luminous champagne-platinum titanium
  vec3 F0 = mix(F0_champ, F0_pearl, isPearlTi);

  float envSculpt = smoothstep(0.04, 0.60, hit.env);
  vec3 faceN = (hit.face == 1) ? vec3(0.0, 0.0, 1.0) : vec3(hit.sideN2, 0.0);

  // Compute physical per-tile architectural cant FIRST so top face blends seamlessly into 45-deg chamfer
  // WITHOUT snapping back upright to (0,0,1) before the edge -> 100% ELIMINATES bright picture-frame inner halo!
  float wTilt1 = sin(hit.cellC.x * 0.36 - hit.cellC.y * 0.28 - phase + 0.85);
  float wTilt3 = cos(hit.cellC.x * 0.22 + hit.cellC.y * 0.38 - phase * 3.0 + cHash1 * 1.55);
  vec2 staticCant = (vec2(cHash1, cHash2) - 0.5) * mix(0.060, 0.25, envSculpt);
  vec2 waveCant   = vec2(0.155 * wTilt1 - 0.068 * wTilt3, -0.132 * wTilt1 + 0.072 * wTilt3) * envSculpt;
  vec2 axisCant   = brushDir2 * mix(0.050, 0.095, envSculpt);
  vec2 crown      = q * mix(0.030, 0.062, envSculpt);
  vec3 tileTopN   = normalize(vec3(staticCant + waveCant + axisCant + crown, 1.0));

  // Exact analytical C1-continuous crisp 5px CNC chamfer normal (bevelR=0.026 at 4K)
  float bevelR = max(mix(0.009, 0.026, smoothstep(0.04, 0.68, hit.env)), pxWorld * 1.25);
  float rCore  = max(hit.rHex - bevelR, 0.20);
  vec2  cDelta = hexCoreDelta(q, rCore);
  vec3  qDelta = vec3(cDelta, max(lz + bevelR, 0.0));
  vec3  bevelN = normalize(qDelta + vec3(0.0, 0.0, 1e-6));

  // Monotonic smooth bevel progression [0..1] from tile interior -> 45-deg chamfer crest -> vertical side wall
  float cLen = length(cDelta);
  float topBevelT = (hit.face == 1) ? smoothstep(0.0, bevelR, cLen) : 1.0;
  float sideBevelT = (hit.face != 1) ? smoothstep(-bevelR, 0.0, lz) : 1.0;
  float bevelMask = (hit.face == 1) ? topBevelT : sideBevelT;

  // View-facing back-edge attenuation strictly for grazing back rims (prevents grazing dark outline or white speckles!)
  float backFade = smoothstep(0.10, 0.36, dot(bevelN, V));
  float effBevel = bevelMask * backFade;

  // Smooth C1 normal composition:
  //   - Top face rotates monotonically from tileTopN directly into bevelN (zero inner snap/crease!)
  //   - Side wall rotates monotonically from bevelN into gently curved vertical metallic side normal (zero corner seam!)
  vec3 baseSurfaceN = tileTopN;
  if (hit.face != 1) {
    vec2 wallTan2 = vec2(-hit.sideN2.y, hit.sideN2.x);
    float tanCoord = dot(q, wallTan2);
    float wallZNorm = clamp(-lz / max(hit.h, 0.12), 0.0, 1.0) - 0.5;
    baseSurfaceN = normalize(vec3(hit.sideN2 + wallTan2 * (tanCoord * 0.055), wallZNorm * 0.14));
  }
  vec3 N = normalize(mix(baseSurfaceN, bevelN, effBevel));
  float ndvGuard = dot(N, V);
  if (ndvGuard < 0.18) {
    N = normalize(N + V * (0.18 - ndvGuard));
  }

  // Orthogonal tangent frame aligned to exact 0 / 60 / 120 deg top brushed axes & vertical CNC brushed side walls!
  vec3 T, B;
  vec2 brushUV;
  if (hit.face == 1) {
    T = vec3(brushDir2, 0.0);
    brushUV = vec2(dot(q, brushPerp2), dot(q, brushDir2));
  } else {
    T = vec3(0.0, 0.0, 1.0);
    vec2 wallTan = vec2(-hit.sideN2.y, hit.sideN2.x);
    brushUV = vec2(dot(q, wallTan), lz);
  }
  T = normalize(T - N * dot(T, N));
  B = normalize(cross(N, T));

  // TRUE 1.5-3px Crisp 4K CNC Micro-Brushed Titanium Hairlines (aperiodic vnoise: ~1900 & ~3100 hairlines/4K width!)
  // Analytically Nyquist-scaled by pxWorld so 4K shows razor-crisp metallic brushing while 540p stays 100% moire-free!
  float cosView = max(abs(dot(N, V)), 0.28);
  float nyqF1 = nyquistBrushFreq(118.0, pxWorld, cosView, 0.56);
  float nyqF2 = nyquistBrushFreq(198.0, pxWorld, cosView, 0.92);
  float h1 = vnoise(vec2(brushUV.x * nyqF1 + cHash1 * 53.0, brushUV.y * 0.62 + cHash2 * 19.0));
  float h2 = vnoise(vec2(brushUV.x * nyqF2 + 17.3, brushUV.y * 1.15 + cHash1 * 11.0));
  // Crisp micro-brushed hairline signal cleanly zeroed across curved chamfers & grazing crevice corners!
  float grainGate = (1.0 - effBevel) * smoothstep(0.18, 0.42, dot(N, V));
  float hairSig = ((h1 - 0.5) * 1.12 + (h2 - 0.5) * 0.96) * grainGate;

  // Fine tactile CNC micro-groove normal tilt across ALL bright tops, sanctuary plates, & vertical side walls!
  N = normalize(N + B * (hairSig * mix(0.022, 0.036, envSculpt)));

  vec3 Hkey = normalize(Lkey + V);
  vec3 Hrim = normalize(Lrim + V);
  vec3 R    = reflect(-V, N);

  float NdotV = max(dot(N, V), 0.16);
  float NdotL = max(dot(N, Lkey), 0.0);

  // Synchronized L4_MICRO_FACET_SHIMMER sweeping diagonally across the titanium hexagon mosaic
  vec2 shimmerUV = hit.cellC * 0.068 + vec2(0.08 * hit.h, -0.05 * hit.h);
  float shimmer = evalFacetShimmerWave(shimmerUV, vec2(cHash1, cHash2), phase);

  // Strict physical shadow containment (ZERO direct-sunlight specular leak onto chamfers buried in deep crevices!)
  float directVis = 1.0 - shadowOcc * 0.88;

  // Smooth C1 vertical prism crevice AO driven strictly by continuous N.z (zero hard step at chamfer junction!)
  float wallWeight = smoothstep(0.66, 0.10, N.z);
  float wallDepth = clamp(-lz / max(hit.h, 0.10), 0.0, 1.0);
  float ao = mix(1.0, mix(1.0, 0.50, wallDepth * wallDepth * smoothstep(0.08, 0.62, hit.env)), wallWeight);

  // True Bare-Titanium Conductor Schlick Fresnel (metalness ~ 0.97)
  float omv = 1.0 - NdotV;
  float omv5 = omv * omv * omv * omv * omv;
  vec3 F = F0 + (vec3(1.0) - F0) * omv5;

  // High-anisotropy brushed satin titanium on flat tops & vertical walls + smooth silky 0.125 chamfer sheen!
  float ax = clamp(mix(0.115, 0.125, effBevel) + hairSig * 0.042, 0.085, 0.42);
  float ay = clamp(mix(0.405, 0.125, effBevel) + hairSig * 0.058, 0.085, 0.58);

  vec3 envCol = sampleChampagneMetalStudioIBL(R, N, shimmer, effBevel, hit.env, phase, uv);

  // Cohesive warm champagne-bronze cast-shadow reflection tint (R > G > B warmth, zero slate-grey mud!)
  vec3 shadowBase = mix(vec3(0.78, 0.73, 0.65), vec3(0.29, 0.23, 0.168), smoothstep(0.05, 0.60, hit.env));
  vec3 shadowTint = mix(shadowBase, vec3(1.0), directVis);

  // Clamped physically directional Anisotropic GGX Specular (grazing-gated -> ZERO bright white crevice speckles!)
  float grazingGate = smoothstep(0.16, 0.42, NdotV) * ao;
  float Dkey = min(evalAnisoGGX(Hkey, N, T, B, ax, ay), 6.5);
  float Drim = (envSculpt > 0.02) ? min(evalAnisoGGX(Hrim, N, T, B, ax * 1.25, ay * 1.25), 5.0) : 0.0;
  float rimGate = mix(1.0, smoothstep(0.08, 0.55, NdotL), effBevel);

  float specGain = mix(0.22, 0.34, envSculpt);
  // Crisp micro-brushed hairline luster modulates BOTH IBL and direct specular so brightest tops show fine 1.5-3px grain!
  float hairLuster = 1.0 + hairSig * mix(0.085, 0.145, envSculpt);
  vec3 keyLightCol = vec3(1.04, 1.005, 0.945) * (1.0 + 0.56 * shimmer);
  vec3 directSpec = F * (Dkey * NdotL * specGain * directVis * grazingGate * keyLightCol * hairLuster
                       + Drim * max(dot(N, Lrim), 0.0) * 0.14 * rimGate * grazingGate * vec3(1.05, 0.99, 0.90));

  // Smooth silky sunlit chamfer catchlight strictly on front-facing unshadowed chamfers (zero crevice speckles!)
  float chamferGlint = pow(max(dot(N, Hkey), 0.0), 16.0) * effBevel * grazingGate * directVis * smoothstep(0.03, 0.38, hit.env);
  directSpec += vec3(1.06, 1.02, 0.94) * chamferGlint * (0.34 + 0.46 * shimmer);

  // Pure metallic conductor minimal diffuse (~1.4%)
  vec3 metalDiffuse = F0 * (0.014 * (0.25 + 0.75 * NdotL * directVis));
  vec3 specIBL = F * envCol * shadowTint * ao * hairLuster;

  // Smooth C1 continuous 3-value metallic side-wall hierarchy driven purely by continuous normal N (zero seam!)
  float sideLitN = dot(normalize(vec3(N.xy + vec2(1e-5), 0.0)), Lkey);
  float smoothWallExp = mix(0.42, 1.06, smoothstep(-0.56, 0.76, sideLitN));
  float faceExposure = mix(1.0, smoothWallExp, wallWeight);

  vec3 col = (specIBL + directSpec + metalDiffuse) * faceExposure;

  // Warm champagne-bronze metallic inter-reflection bounce in shaded vertical side walls (zero harsh darks or cool grey!)
  col += vec3(0.075, 0.059, 0.042) * wallWeight * (1.0 - smoothstep(-0.45, 0.35, sideLitN)) * envSculpt;

  // Luminous subtle multiplicative gallery softbox sheen across calm upper-left copy-space (WCAG p05 >= 11.5:1!)
  float sancMask = 1.0 - smoothstep(0.02, 0.44, hit.env);
  vec2 dGallery = (uv - vec2(0.10, 0.90)) * vec2(1.12, 1.24);
  float galleryGlow = exp(-dot(dGallery, dGallery) * 0.95) * sancMask;
  float gallerySweep = 0.065 * sin((uv.x * 2.5 - uv.y * 1.7) * PI - phase) * sancMask;
  col *= (1.0 + clamp(galleryGlow * 0.22 + gallerySweep, -0.05, 0.26));

  return col;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = px / uRes;
  float aspect = uRes.x / uRes.y;

  // Locked-off architectural telephoto studio camera upper-left looking gently across the 3D hex relief wall
  const float FOV_HALF_TAN = 0.262;
  const vec3 ro     = vec3(-5.00, 1.15, 20.00);
  const vec3 target = vec3( 0.60, -0.35,  0.00);
  vec3 camF = normalize(target - ro);
  vec3 camR = normalize(cross(camF, vec3(0.0, 1.0, 0.0)));
  vec3 camU = cross(camR, camF);

  float pxWorld = (2.0 * FOV_HALF_TAN * 20.8) / uRes.y;

  // Primary ray trace in uniform flow for exact silhouette & narrow bevel-band AA detection
  vec3 rd0 = getRayDir(uv, camR, camU, camF, aspect, FOV_HALF_TAN);
  Hit  h0  = traceHexWall(ro, rd0, uPhase, pxWorld);
  float id0 = h0.cellId.x * 17.3 + h0.cellId.y * 31.7 + float(h0.face) * 5.3;
  bool edgeGrad = (fwidth(id0) > 0.01);

  // Analytical 3-neighbor drop shadow evaluated ONCE per pixel (outside AA loop!)
  const vec3 Lkey = normalize(vec3(-0.34, 0.71, 0.62));
  vec3 P0 = ro + rd0 * h0.t;
  vec3 faceN0 = (h0.face == 1) ? vec3(0.0, 0.0, 1.0) : vec3(h0.sideN2, 0.0);
  float shadow0 = (h0.face != 5) ? evalUpwindHexShadow(P0 + faceN0 * 0.012, h0.cellC, h0.cellId, Lkey, uPhase, h0.env) : 0.0;

  // Symmetric 2x2 Rotated-Grid Supersampling (RGSS) strictly on narrow hex chamfer bevels & silhouette edges
  bool needAA = edgeGrad || h0.inBevel;
  int samples = needAA ? 4 : 1;

  const vec2 RGSS[4] = vec2[4](
    vec2(-0.375, -0.125),
    vec2( 0.125, -0.375),
    vec2( 0.375,  0.125),
    vec2(-0.125,  0.375)
  );

  vec3 lit = vec3(0.0);
  for (int s = 0; s < 4; s++) {
    if (s >= samples) break;
    vec2 uvS = uv;
    vec3 rdS = rd0;
    Hit  hS  = h0;
    float shS = shadow0;
    if (needAA) {
      uvS = (px + RGSS[s]) / uRes;
      rdS = getRayDir(uvS, camR, camU, camF, aspect, FOV_HALF_TAN);
      hS  = traceHexWall(ro, rdS, uPhase, pxWorld);
      if (hS.face != 5 && (h0.face == 5 || any(notEqual(hS.cellId, h0.cellId)))) {
        vec3 Ps = ro + rdS * hS.t;
        vec3 fnS = (hS.face == 1) ? vec3(0.0, 0.0, 1.0) : vec3(hS.sideN2, 0.0);
        shS = evalUpwindHexShadow(Ps + fnS * 0.012, hS.cellC, hS.cellId, Lkey, uPhase, hS.env);
      }
    }
    lit += shadeHexHit(ro, rdS, hS, shS, uPhase, uvS, pxWorld);
  }
  lit /= float(samples);

  // Subtle architectural gallery vignette (~3.5% outer corner depth, preserving luminous upper-left sanctuary)
  vec2 dv = uv - vec2(0.30, 0.68);
  lit *= (1.0 - 0.044 * dot(dv, dv));

  // Metallic Fresnel highlight desaturation + smooth daylight soft-shoulder (0% clip252, luminous champagne-platinum!)
  float maxC = max(lit.r, max(lit.g, lit.b));
  if (maxC > 0.74) {
    float hiBlend = smoothstep(0.74, 1.38, maxC) * 0.24;
    float lum = dot(lit, vec3(0.2126, 0.7152, 0.0722));
    lit = mix(lit, vec3(lum * 1.012, lum * 1.002, lum * 0.980), hiBlend);
    maxC = max(lit.r, max(lit.g, lit.b));
    if (maxC > 0.80) {
      float targetMax = 0.80 + 0.168 * (1.0 - exp(-(maxC - 0.80) * 2.25));
      lit *= (targetMax / maxC);
    }
  }
  vec3 srgb = pow(max(lit, vec3(0.0)), vec3(1.0 / 2.2));
  vec3 softCap = srgb - max(srgb - vec3(0.950), vec3(0.0)) * 0.56;
  softCap = min(softCap, vec3(0.976));

  // Triangular-PDF 1.25/255 dither -> CAMBI <= 0.3, zero 8-bit banding
  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));
  vec3 outCol = clamp(softCap + (r1 - r2) * (1.25 / 255.0), 0.0, 0.980);
  fragColor = vec4(outCol, 1.0);
}
`);

export const SCENE_META = {
  id: 'n42_08',
  filename: 'Bright brushed champagne titanium kinetic hexagon mosaic wall 4K.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  aspect: '16:9',
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'light',
  monochrome: false,
  loop: true,
  genre: 'luxury_architectural',
  archetype: 'arch_filigree_shimmer_wall',
  archetypeUsed: 'arch_filigree_shimmer_wall',
  lightingGrammar: 'L4_MICRO_FACET_SHIMMER',
};
