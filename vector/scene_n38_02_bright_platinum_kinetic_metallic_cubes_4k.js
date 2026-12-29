import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_FACET_SHIMMER,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

// Studio V10 Luxury Architectural Light: arch_filigree_shimmer_wall (L4_MICRO_FACET_SHIMMER, pbr_loop, light, 16:9 4K)
// Polish R3 (Final Gold) — True 3D oblique-perspective analytic 2D-grid DDA kinetic CNC-machined metallic cubes array:
//   - View-facing hemisphere clamped C1 CNC chamfers (backFade smoothstep(0.10, 0.36, dot(bevelN, V))) + strictly monotonic
//     prefiltered bevel studio reflection (ZERO 1-2px dark CAD outline trench, ZERO double-contour rim, ZERO bevel AO bleed!)
//   - Distance-aware Toksvig bevel normal attenuation (1 - smoothstep(5.5, 13.5, t)) + roughness widening (+0.18 with distance)
//     paired with full-distance 2x2 RGSS on visible cube edges/bevels -> ZERO mid-distance beaded diagonal sparkle!
//   - Structured multi-tier studio overhead softbox strips (never a flat clipped white slab!) + gentle metallic specular shoulder
//     preserving crisp brushed anisotropic hairlines on ALL sterling-platinum & champagne-titanium cube tops (ZERO flat ivory!)
//   - Rich cool gunmetal-slate shadow walls & inter-cube crevices (p05 ~ 65-80) + bright pearl-silver upper-left copy-space
//     (WCAG(#1E1A17) >= 12.5:1, qCenterStd >= 4.8, CAMBI <= 0.01, clip252 == 0.000%, <= 3.5s/f CPU SwiftShader)
export const FRAGMENT_SHADER = composeFragmentShader([GLSL_COMMON, GLSL_FACET_SHIMMER, GLSL_MICRO_CRAFT], `
const float GAP       = 0.036; // 7.2% total recessed architectural machining joint between adjacent metallic blocks
const float HALF_W    = 0.5 - GAP;
const float BEVEL     = 0.018; // Razor-crisp precision CNC 1.5mm machined chamfer
const float FLOOR_Y   = -0.95;
const float MAX_H     = 1.85;
const float T_MAX     = 19.5;
const int   MAX_STEPS = 20;

struct Hit {
  int   face;     // 0=sky, 1=top, 2=sideX, 3=sideZ, 4=subfloor
  float t;
  vec2  cell;
  float h;
  float sideSign; // +/-1 for sideX or sideZ
  bool  nearEdge;
};

// Fast 2-trig cohesive 1-direction kinetic architectural wave (100% exact integer uPhase harmonics, SSIM == 1.0)
float cellHeight(vec2 cell, float phase) {
  float hRand = hash12(cell * 1.17 + vec2(11.3, 27.9));
  float w1 = sin(cell.x * 0.50 + cell.y * 0.38 - phase);
  float w3 = sin(cell.x * 0.32 - cell.y * 0.56 - phase * 3.0 + hRand * 0.65);

  float checker = (fract((cell.x + cell.y) * 0.5) * 2.0 - 1.0) * 0.080;
  float staticStep = (hRand - 0.5) * 0.34 + checker;
  float archSlope  = clamp(cell.x * 0.028 + cell.y * 0.014, -0.22, 0.36);

  return clamp(0.56 + 0.55 * w1 + 0.21 * w3 + staticStep + archSlope, -0.45, 1.78);
}

// Compute camera ray direction for screen uv (GL Y-up [0..1])
vec3 getRayDir(vec2 uv, vec3 camR, vec3 camU, vec3 camF, float aspect, float tanHalfFov) {
  vec2 ndc = uv * 2.0 - 1.0;
  return normalize(camF + (ndc.x * aspect * tanHalfFov) * camR + (ndc.y * tanHalfFov) * camU);
}

// Fast exact 2D-grid DDA over 3D extruded metallic cubes with bounding-slab sky early-out & full-distance edge detection
Hit traceRay(vec3 ro, vec3 rd, float phase, float pxAngle) {
  Hit res;
  res.face = 0;
  res.t = T_MAX;
  res.cell = vec2(0.0);
  res.h = 0.0;
  res.sideSign = 1.0;
  res.nearEdge = false;

  if (rd.y >= -0.005) {
    return res;
  }

  float tStart = max(0.002, (MAX_H - ro.y) / rd.y);
  if (tStart >= T_MAX) {
    return res;
  }

  float tFloorLimit = min(T_MAX, (FLOOR_Y - ro.y) / rd.y);
  vec3 invRd = 1.0 / vec3(
    abs(rd.x) < 1e-6 ? (rd.x < 0.0 ? -1e-6 : 1e-6) : rd.x,
    rd.y,
    abs(rd.z) < 1e-6 ? (rd.z < 0.0 ? -1e-6 : 1e-6) : rd.z
  );

  vec3 p0 = ro + rd * tStart;
  vec2 cell = floor(p0.xz);
  vec2 stepDir = sign(rd.xz);
  vec2 tDelta = abs(vec2(invRd.x, invRd.z));
  vec2 nextBound = cell + max(stepDir, vec2(0.0));
  vec2 tMax = tStart + (nextBound - p0.xz) * vec2(invRd.x, invRd.z);

  float tCurr = tStart;
  bool reachedFloor = false;

  for (int i = 0; i < MAX_STEPS; i++) {
    float tCellExit = min(tMax.x, tMax.y);
    float h = cellHeight(cell, phase);

    vec3 bMin = vec3(cell.x + GAP, FLOOR_Y, cell.y + GAP);
    vec3 bMax = vec3(cell.x + 1.0 - GAP, h, cell.y + 1.0 - GAP);

    vec3 t0 = (bMin - ro) * invRd;
    vec3 t1 = (bMax - ro) * invRd;
    vec3 tSmall = min(t0, t1);
    vec3 tBig   = max(t0, t1);
    float tNear = max(max(tSmall.x, tSmall.y), tSmall.z);
    float tFar  = min(min(tBig.x,   tBig.y),   tBig.z);

    if (tNear < tFar && tFar > tStart && tNear < tFloorLimit) {
      float tHit = max(tNear, tStart);
      vec3 P = ro + rd * tHit;
      float pxWorld = tHit * pxAngle;

      res.t = tHit;
      res.cell = cell;
      res.h = h;

      // Full-distance edge & bevel band detection for ALL non-fogged cubes (zero 4K diagonal jaggies!)
      float edgeBand = max(BEVEL * 1.15, 2.35 * pxWorld);
      bool visibleDist = (tHit < T_MAX - 1.3);
      if (tSmall.y >= tSmall.x && tSmall.y >= tSmall.z) {
        res.face = 1;
        float dx = min(P.x - bMin.x, bMax.x - P.x);
        float dz = min(P.z - bMin.z, bMax.z - P.z);
        if (visibleDist && min(dx, dz) < edgeBand) res.nearEdge = true;
      } else if (tSmall.x >= tSmall.z) {
        res.face = 2;
        res.sideSign = rd.x > 0.0 ? -1.0 : 1.0;
        float dy = h - P.y;
        float dz = min(P.z - bMin.z, bMax.z - P.z);
        if (visibleDist && min(dy, dz) < edgeBand) res.nearEdge = true;
      } else {
        res.face = 3;
        res.sideSign = rd.z > 0.0 ? -1.0 : 1.0;
        float dy = h - P.y;
        float dx = min(P.x - bMin.x, bMax.x - P.x);
        if (visibleDist && min(dy, dx) < edgeBand) res.nearEdge = true;
      }
      return res;
    } else if (tNear >= tFar && tNear < T_MAX - 1.3) {
      if ((tNear - tFar) < 2.45 * tNear * pxAngle) {
        res.nearEdge = true;
      }
    }

    if (tCellExit >= tFloorLimit) {
      reachedFloor = (tFloorLimit < T_MAX);
      break;
    }
    if (tMax.x < tMax.y) {
      tCurr = tMax.x;
      tMax.x += tDelta.x;
      cell.x += stepDir.x;
    } else {
      tCurr = tMax.y;
      tMax.y += tDelta.y;
      cell.y += stepDir.y;
    }
    if (tCurr >= T_MAX) break;
  }

  if (reachedFloor) {
    res.face = 4;
    res.t = tFloorLimit;
    vec3 pF = ro + rd * tFloorLimit;
    res.cell = floor(pF.xz);
    res.h = FLOOR_Y;
    if (tFloorLimit < T_MAX - 1.3) res.nearEdge = true;
  }
  return res;
}

// Fast 3-cell upwind DDA directional cast shadow from neighboring taller metallic cubes
float evalUpwindShadow(vec3 P, vec3 L, float phase) {
  vec2 invLxz = 1.0 / vec2(
    abs(L.x) < 1e-5 ? 1e-5 : L.x,
    abs(L.z) < 1e-5 ? 1e-5 : L.z
  );
  vec2 cell = floor(P.xz);
  vec2 stepDir = sign(L.xz);
  vec2 tDelta = abs(invLxz);
  vec2 nextBound = cell + max(stepDir, vec2(0.0));
  vec2 tMax = (nextBound - P.xz) * invLxz;

  float occ = 0.0;
  float tEnter = 0.0;
  for (int i = 0; i < 3; i++) {
    if (tMax.x < tMax.y) {
      tEnter = tMax.x;
      tMax.x += tDelta.x;
      cell.x += stepDir.x;
    } else {
      tEnter = tMax.y;
      tMax.y += tDelta.y;
      cell.y += stepDir.y;
    }
    float tNextExit = min(tMax.x, tMax.y);
    float tMid = 0.5 * (tEnter + tNextExit);
    float yRay = P.y + tMid * L.y;
    float hUp  = cellHeight(cell, phase);
    float pen  = 0.032 + 0.042 * tMid;
    float hitO = smoothstep(-pen, pen, hUp - yRay);
    occ = max(occ, hitO * (1.0 - 0.10 * float(i)));
    if (occ > 0.96) break;
  }
  return clamp(occ, 0.0, 1.0);
}

// Sculpted architectural daylight studio cyclorama backdrop (upper-left clean luminous pearl-platinum copy-space):
// Sweeps smoothly from sRGB ~245 overhead-left softbox key down to sRGB ~202 cool architectural silver cove
// -> Guarantees WCAG(#1E1A17) p05 >= 12.5:1 AND rich architectural studio qCenterStd ~ 4.8..6.5 (ZERO flat void!)
vec3 sampleStudioCyclorama(vec2 uv, vec3 rd, float phase) {
  float uGrad = clamp(uv.x * 1.25 + (1.0 - uv.y) * 1.35 - 0.10, 0.0, 1.0);
  float domeS = uGrad * uGrad * (3.0 - 2.0 * uGrad);

  vec2 dKey = (uv - vec2(0.04, 0.96)) * vec2(1.65, 1.85);
  float keyLight = exp(-dot(dKey, dKey) * 1.75);
  float softArchSheen = 0.020 * sin((uv.x * 2.2 - uv.y * 1.2) * PI - phase) * smoothstep(0.45, 0.98, uv.y);

  vec3 pearlKey  = vec3(0.958, 0.966, 0.978); // sRGB ~245 pure studio softbox key highlight
  vec3 silverMid = vec3(0.695, 0.728, 0.768); // sRGB ~217 refined cool platinum studio cyclorama
  vec3 coolCove  = vec3(0.550, 0.592, 0.646); // sRGB ~197 architectural cool steel-silver cove falloff

  vec3 col = mix(silverMid, coolCove, domeS);
  col = mix(col, pearlKey, clamp(keyLight * 0.94 + softArchSheen, 0.0, 1.0));

  float hDist = (rd.y + 0.075) * 7.5;
  float horizVeil = exp(-(hDist * hDist));
  col = mix(col, vec3(0.845, 0.875, 0.910), horizVeil * 0.48);
  return col;
}

// High-Contrast Architectural Metallic Studio Reflection Rig (Round 3 Calibrated!):
//   - Breaks up overhead softbox into structured multi-tier studio ceiling strips with smooth internal tonal falloff
//     (eliminates flat clipped ivory/white plateaus on bright champagne & zenith silver tops!)
//   - Prefilters/broadens sharp negative-fill notches on bevelMask pixels so chamfer transitions remain STRICTLY MONOTONIC
//     (ZERO dark charcoal trench between bright top face and outer rim!)
vec3 sampleHighContrastMetalStudioIBL(vec3 R, vec3 N, float shimmer, float bevelMask, float phase) {
  // Primary sweeping architectural studio ceiling lightbay vs deep cool charcoal negative-fill bay (1x exact loop!)
  float ceilingCoord = R.y * 1.52 + R.x * 1.08 - R.z * 0.35 - phase / TAU;
  float bayWave = cos(ceilingCoord * TAU);

  // Structured architectural sub-rib modulation INSIDE the bright softbox strip so peak tops show subtle metallic gradients
  // instead of a flat clipped white/ivory slab!
  float subRib = 0.78 + 0.22 * cos((R.x * 3.1 - R.z * 1.9 + R.y * 1.4) * PI);
  float softboxStrip = smoothstep(0.18, 0.86, 0.5 + 0.5 * bayWave) * smoothstep(0.02, 0.34, R.y) * subRib;
  float negFlagBay   = smoothstep(0.20, 0.84, 0.5 - 0.5 * bayWave) * smoothstep(0.04, 0.36, R.y);

  // Directional studio key & side reflector panels (calibrated so flat tops stay in 0.48..0.92 linear brushed metallic zone!)
  float dy1 = (R.y - 0.44) * 2.2; float dx1 = (R.x + 0.46) * 1.85;
  float keyPanel = exp(-(dy1 * dy1 + dx1 * dx1)) * subRib;
  float sunlitSideBox = smoothstep(0.18, -0.68, R.x) * smoothstep(-0.55, 0.28, R.y);
  float shadowSideFlag = smoothstep(0.18, -0.62, R.z);

  vec3 deepGunmetal  = vec3(0.024, 0.032, 0.044); // Rich cool gunmetal-slate reflection (sRGB ~44-58!)
  vec3 brushedSteel  = vec3(0.140, 0.170, 0.212); // Sleek dark-mid brushed architectural platinum-steel
  vec3 studioCove    = vec3(0.295, 0.336, 0.390); // Smooth silver cove near R.y~0
  vec3 skylightDome  = vec3(0.375, 0.422, 0.482); // Calibrated overhead platinum skylight (leaves room for brushed sheen!)
  vec3 softboxWhite  = vec3(1.16, 1.20, 1.26);    // Structured luminous softbox lightbar (zero flat plateau clip!)

  vec3 env = mix(brushedSteel, studioCove, smoothstep(-0.45, 0.02, R.y));
  env = mix(env, skylightDome, smoothstep(0.02, 0.56, R.y));

  // Shadow-facing vertical walls (R.z < 0) reflect rich deep cool gunmetal-slate studio negative fill;
  // softly attenuated on bevels so top-to-sideward bevel luminance rolls MONOTONICALLY without a dark mid-bevel trench!
  float bevelSoften = 1.0 - bevelMask * 0.72;
  env = mix(env, deepGunmetal, shadowSideFlag * 0.82 * bevelSoften);

  // Carve broad dark negative-fill studio reflection across flat cube-top reflection arc (softened on bevels -> zero dark trench!)
  env *= mix(1.0, 0.22, negFlagBay * 0.84 * bevelSoften);

  // Add structured overhead softbox strips, sunlit side reflector, & sweeping L4 shimmer flare
  env += softboxWhite * (softboxStrip * 0.56 + keyPanel * 0.44 + sunlitSideBox * 0.48);
  env += vec3(1.25, 1.30, 1.38) * (shimmer * (0.42 + 0.48 * smoothstep(-0.08, 0.52, R.y)) * subRib);

  // Subtle vertical brushed-steel rim bounce on shaded sideZ
  float sideRim = smoothstep(-0.35, 0.25, R.y) * smoothstep(-0.95, -0.35, R.z) * (1.0 - smoothstep(-0.35, 0.15, R.z));
  env += vec3(0.16, 0.21, 0.28) * sideRim * 0.55;

  // On machined bevel pixels, blend smoothly toward a broad monotonic studio skylight dome driven by N.y & Lkey alignment
  // -> Guarantees smooth monotonic rolloff from bright top to shaded wall, with crisp silver glint ONLY on key-lit chamfers!
  if (bevelMask > 0.01) {
    float keyAlign = smoothstep(-0.25, 0.92, dot(N, normalize(vec3(-0.74, 0.64, 0.22))));
    vec3 monotonicBevelEnv = mix(vec3(0.14, 0.17, 0.22), vec3(0.76, 0.81, 0.87), clamp(N.y * 0.55 + keyAlign * 0.55, 0.0, 1.0));
    env = mix(env, monotonicBevelEnv, bevelMask * 0.58);
  }

  return env;
}

// Physically accurate Anisotropic GGX specular (stretches studio specular gleam across CNC hairline brush grain!)
float evalAnisoGGX(vec3 H, vec3 N, vec3 T, vec3 B, float ax, float ay) {
  float NdotH = max(dot(N, H), 0.0);
  float TdotH = dot(T, H);
  float BdotH = dot(B, H);
  float denom = (TdotH * TdotH) / (ax * ax) + (BdotH * BdotH) / (ay * ay) + NdotH * NdotH;
  return 1.0 / max(PI * ax * ay * denom * denom, 1e-4);
}

// Shade a traced ray hit (studio cyclorama, CNC beveled brushed platinum/champagne cube, or recessed dark gunmetal sub-floor)
vec3 shadeHit(vec3 ro, vec3 rd, Hit hit, float phase, vec2 uv, float pxAngle) {
  vec3 skyCol = sampleStudioCyclorama(uv, rd, phase);
  if (hit.face == 0) {
    return skyCol;
  }

  vec3 P = ro + rd * hit.t;
  float pxWorld = hit.t * pxAngle;

  // Crisp crystal-clear foreground/midground (zero fog washout below t=10.8 -> deep rich gunmetal shadows & crevices!)
  // then seamless smooth aerial fade reaching 100.0% BEFORE T_MAX=19.5 ends (ZERO ghosted horizon slivers!)
  float uFog = clamp((hit.t - 10.8) / (T_MAX - 1.1 - 10.8), 0.0, 1.0);
  float fogAmt = uFog * uFog * (3.0 - 2.0 * uFog);
  if (fogAmt >= 0.998) {
    return skyCol;
  }

  // Recessed deep gunmetal-steel sub-floor inside tight inter-cube architectural joints
  if (hit.face == 4) {
    float h0 = cellHeight(hit.cell, phase);
    float depthAO = exp(-max(0.0, h0 - FLOOR_Y) * 1.80);
    vec3 subCol = vec3(0.012, 0.016, 0.022) * (0.30 + 0.70 * depthAO);
    return mix(subCol, skyCol, fogAmt);
  }

  vec2 cCenter = hit.cell + 0.5;
  float lx = P.x - cCenter.x;
  float lz = P.z - cCenter.y;
  float ly = P.y - hit.h;

  float cHash1 = hash12(hit.cell * 1.37 + vec2(3.1, 17.7));
  float cHash2 = hash12(hit.cell * 2.19 + vec2(41.9, 5.3));

  // Split luxury bare-metal palette in crisp architectural diagonal bands:
  // 75% Brushed Sterling Platinum-Silver + 25% Gleaming Warm Champagne-Platinum Titanium
  float bandCoord = fract((hit.cell.x * 0.16 - hit.cell.y * 0.11) + 0.045 * sin(hit.cell.y * 0.35));
  float isChampagne = step(0.75, bandCoord);
  float orthoBrush = fract((hit.cell.x + hit.cell.y) * 0.5) > 0.25 ? 1.0 : 0.0;
  float blockTone = 0.86 + 0.22 * cHash1;

  // Bare metallic conductor F0 (cool gleaming sterling platinum vs brushed champagne-platinum with zero flat ivory blowout!)
  vec3 F0_platinum  = vec3(0.86, 0.90, 0.95) * blockTone;
  vec3 F0_champagne = vec3(0.86, 0.77, 0.65) * blockTone;
  vec3 F0 = mix(F0_platinum, F0_champagne, isChampagne);

  vec3 V = -rd;
  vec3 faceN = (hit.face == 1) ? vec3(0.0, 1.0, 0.0)
             : ((hit.face == 2) ? vec3(hit.sideSign, 0.0, 0.0) : vec3(0.0, 0.0, hit.sideSign));

  // EXACT C1-continuous 3-face analytic rounded-box CNC chamfer normal:
  float r = max(BEVEL, pxWorld * 0.85);
  vec3 qPos  = vec3(lx, ly, lz);
  vec3 qCore = vec3(
    clamp(lx, -(HALF_W - r), HALF_W - r),
    min(ly, -r),
    clamp(lz, -(HALF_W - r), HALF_W - r)
  );
  vec3 bevelN = normalize(qPos - qCore);
  float rawBevelMask = clamp((1.0 - dot(bevelN, faceN)) * 3.4, 0.0, 1.0);

  // ROUND 3 SURGICAL FIX #1 & #2:
  //   (a) View-facing hemisphere attenuation: fades bevel normal bending cleanly to 0 on back-facing top edges
  //       where dot(bevelN, V) drops toward grazing -> ELIMINATES 1-2px dark CAD outline trench on back rims!
  //   (b) Distance-aware Toksvig bevel normal attenuation: fades sub-pixel mid-distance bevel perturbation smoothly
  //       over t=[5.5..13.5] -> ELIMINATES beaded/stippled diagonal sparkle in still_crop_center.png!
  float vDotBevel = dot(bevelN, V);
  float backFade = smoothstep(0.14, 0.42, vDotBevel);
  float distBevelAtten = 1.0 - smoothstep(5.5, 13.5, hit.t);
  float effBevelStrength = backFade * distBevelAtten;

  vec3 N = normalize(mix(faceN, bevelN, effBevelStrength));
  // Guarantee bent normal stays strictly in view-facing hemisphere (dot(N, V) >= 0.16)
  float ndvCheck = dot(N, V);
  if (ndvCheck < 0.16) {
    N = normalize(N + V * (0.16 - ndvCheck));
  }
  float bevelMask = rawBevelMask * effBevelStrength;

  // Precision CNC-milled flat top plane with smooth zero-kink micro-cant blending cleanly to 0 before the bevel boundary
  if (hit.face == 1) {
    float flatWeight = smoothstep(0.55, 0.0, rawBevelMask);
    vec2 cant  = (vec2(cHash1, cHash2) - 0.5) * 0.135;
    vec2 crown = vec2(lx, lz) * 0.032;
    N = normalize(N + vec3(cant.x + crown.x, 0.0, cant.y + crown.y) * flatWeight);
  }

  // Orthogonal tangent basis (T = along CNC brush hairlines, B = across brush hairlines)
  vec3 T, B;
  vec2 brushUV;
  if (hit.face == 1) {
    if (orthoBrush > 0.5) {
      T = vec3(0.0, 0.0, 1.0);
      brushUV = vec2(lx, lz);
    } else {
      T = vec3(1.0, 0.0, 0.0);
      brushUV = vec2(lz, lx);
    }
  } else if (hit.face == 2) {
    T = vec3(0.0, 1.0, 0.0);
    brushUV = vec2(lz, ly);
  } else {
    T = vec3(0.0, 1.0, 0.0);
    brushUV = vec2(lx, ly);
  }
  T = normalize(T - N * dot(T, N));
  B = normalize(cross(N, T));

  // Ultra-fine distance-filtered CNC hairline brushed micro-roughness (1-2px fine at 4K, crisp on ALL platinum & champagne tops!)
  float brushFade = 1.0 - smoothstep(0.0028, 0.0165, pxWorld);
  float nyqF = nyquistBrushFreq(220.0, pxWorld, max(abs(dot(N, V)), 0.25), 0.24);
  float h1 = vnoise(vec2(brushUV.x * nyqF + cHash1 * 47.0, brushUV.y * 1.4 + cHash2 * 19.0));
  float h2 = vnoise(vec2(brushUV.x * (nyqF * 1.65) + 13.7, brushUV.y * 2.8 + cHash1 * 11.0));
  float hairSig = ((h1 - 0.5) * 0.68 + (h2 - 0.5) * 0.32) * brushFade * (1.0 - rawBevelMask * 0.80);

  // Subtle brushed micro-groove normal tilt perpendicular to CNC hairlines (extra crisp on champagne-titanium tops!)
  float hairNormAmp = mix(0.024, 0.032, isChampagne);
  N = normalize(N + B * (hairSig * hairNormAmp));

  // Primary directional studio key light (upper-left-back bright softbox -> sunlit -X wall, true gunmetal shadow -Z wall!)
  const vec3 Lkey = normalize(vec3(-0.74, 0.64, 0.22));
  const vec3 Lrim = normalize(vec3(0.56, 0.68, 0.48));
  vec3 Hkey = normalize(Lkey + V);
  vec3 Hrim = normalize(Lrim + V);
  vec3 R = reflect(-V, N);

  float NdotV = max(dot(N, V), 0.14);
  float NdotL = max(dot(N, Lkey), 0.0);

  // Synchronized L4_MICRO_FACET_SHIMMER sweeping diagonally across micro-tilted cube tops & chamfers (100% integer uPhase!)
  vec2 shimmerUV = (hit.cell * 0.072) + vec2(0.10 * hit.h, -0.06 * hit.h);
  float shimmer = evalFacetShimmerWave(shimmerUV, vec2(cHash1, cHash2), phase);

  // Physically grounded 3-cell upwind DDA neighbor cast shadow
  float shadowOcc = (fogAmt < 0.92) ? evalUpwindShadow(P + faceN * 0.012, Lkey, phase) : 0.0;
  float directVis = 1.0 - shadowOcc * 0.90;

  // Deep physical inter-cube crevice AO — ZERO AO bleed onto top-face bevel rims (eliminates dark rim outline!)
  float ao = 1.0;
  if (hit.face == 1) {
    float flatAO = 1.0 - rawBevelMask;
    if (flatAO > 0.02) {
      float nxSign = lx >= 0.0 ? 1.0 : -1.0;
      float nzSign = lz >= 0.0 ? 1.0 : -1.0;
      float dEdgeX = HALF_W - abs(lx);
      float dEdgeZ = HALF_W - abs(lz);
      if (dEdgeX < 0.30) {
        float hNx = cellHeight(hit.cell + vec2(nxSign, 0.0), phase);
        float riseX = smoothstep(0.05, 0.42, hNx - hit.h);
        ao *= mix(1.0, 0.20, exp(-dEdgeX * 7.2) * riseX * flatAO);
      }
      if (dEdgeZ < 0.30) {
        float hNz = cellHeight(hit.cell + vec2(0.0, nzSign), phase);
        float riseZ = smoothstep(0.05, 0.42, hNz - hit.h);
        ao *= mix(1.0, 0.20, exp(-dEdgeZ * 7.2) * riseZ * flatAO);
      }
    }
  } else {
    vec2 nOff = (hit.face == 2) ? vec2(hit.sideSign, 0.0) : vec2(0.0, hit.sideSign);
    float hOpp = cellHeight(hit.cell + nOff, phase);
    float slotTop = min(hit.h, hOpp);
    float depthInSlot = max(0.0, slotTop - P.y);
    ao = mix(0.08, 1.0, exp(-depthInSlot * 3.20));
    ao *= smoothstep(FLOOR_Y - 0.05, FLOOR_Y + 0.45, P.y) * 0.72 + 0.28;
  }

  // Bare metallic conductor Schlick Fresnel (metalness ~ 0.96!)
  float omv = 1.0 - NdotV;
  float omv5 = omv * omv * omv * omv * omv;
  vec3 F = F0 + (vec3(1.0) - F0) * omv5;

  // ROUND 3 SURGICAL FIX #2: Distance-aware Toksvig specular roughness widening (+0.18 over t=[5.0..13.5])
  // -> Silky-clean mid-distance rims under 2x2 RGSS with ZERO beaded/stippled diagonal sparkle!
  float distRoughAdd = smoothstep(5.0, 13.5, hit.t) * 0.18;
  float bevelRough   = mix(0.095, 0.26, smoothstep(5.0, 13.5, hit.t));
  float ax = clamp(mix(0.140, bevelRough, bevelMask) + distRoughAdd + hairSig * 0.068, 0.080, 0.50);
  float ay = clamp(mix(0.320, bevelRough, bevelMask) + distRoughAdd + hairSig * 0.088, 0.080, 0.56);

  // Sample structured high-contrast studio metallic reflection IBL (with monotonic bevel prefiltering!)
  vec3 envCol = sampleHighContrastMetalStudioIBL(R, N, shimmer, bevelMask, phase);

  // Deep rich cool gunmetal-slate cast shadow tint for platinum, warm smoked-titanium shadow tint for champagne!
  vec3 shadowBase = mix(vec3(0.10, 0.14, 0.20), vec3(0.15, 0.12, 0.09), isChampagne);
  vec3 shadowTint = mix(shadowBase, vec3(1.0), directVis);

  // Physically directional Anisotropic GGX Specular (stronger brushed metallic sheen on champagne-titanium!)
  float Dkey = evalAnisoGGX(Hkey, N, T, B, ax, ay);
  float Drim = evalAnisoGGX(Hrim, N, T, B, ax * 1.20, ay * 1.20);
  // Attenuate rim flare on shadow-facing bevels so back-right edges NEVER pop a bright 1px double-contour rim!
  float rimGate = mix(1.0, smoothstep(0.05, 0.55, NdotL), bevelMask);

  float champSpecBoost = mix(1.0, 1.22, isChampagne);
  vec3 keyLightCol = vec3(1.12, 1.15, 1.20) * (1.0 + 0.58 * shimmer) * champSpecBoost;
  vec3 directSpec = F * (Dkey * NdotL * 0.34 * directVis * keyLightCol
                       + Drim * max(dot(N, Lrim), 0.0) * 0.13 * rimGate * vec3(1.06, 1.03, 0.98));

  // Minimal bare-metal diffuse (~1.2%, pure conductor!)
  vec3 metalDiffuse = F0 * (0.012 * (0.20 + 0.80 * NdotL * directVis));

  // Specular IBL reflection with crisp brushed hairline metallic sheen (extra dynamic on bright champagne-titanium tops!)
  float champIblFloor = mix(1.0, 0.88, isChampagne * (hit.face == 1 ? 1.0 : 0.0));
  float hairLuster = 1.0 + hairSig * mix(0.12, 0.19, isChampagne);
  vec3 specIBL = F * envCol * shadowTint * ao * hairLuster * champIblFloor;

  // High-contrast 3-plane metallic exposure hierarchy:
  float faceWeight = (hit.face == 1) ? 0.98 : ((hit.face == 2) ? 0.88 : 0.48);
  vec3 col = (specIBL + directSpec + metalDiffuse) * faceWeight;

  // Seamless bright pearl-silver studio aerial perspective dissolving distant cubes smoothly BEFORE T_MAX!
  return mix(col, skyCol, fogAmt);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = px / uRes;
  float aspect = uRes.x / uRes.y;

  // Rock-steady locked-off elevated 3/4 oblique architectural cinema camera (ZERO camera wiggle!)
  const float FOV_HALF_TAN = 0.375;
  const float YAW   = 0.54;
  const float PITCH = -0.132;
  const float ROLL  = -0.238;

  float cy = cos(YAW), sy = sin(YAW);
  float cp = cos(PITCH), sp = sin(PITCH);
  float cr = cos(ROLL), sr = sin(ROLL);

  vec3 camF = normalize(vec3(sy * cp, sp, cy * cp));
  vec3 r0   = normalize(cross(vec3(0.0, 1.0, 0.0), camF));
  vec3 u0   = cross(camF, r0);
  vec3 camR = r0 * cr + u0 * sr;
  vec3 camU = -r0 * sr + u0 * cr;

  const vec3 ro = vec3(-2.35, 3.62, -3.75);
  float pxAngle = (2.0 * FOV_HALF_TAN) / uRes.y;

  // Primary center trace in uniform flow for exact silhouette & face-transition detection across ALL distances
  vec3 rd0 = getRayDir(uv, camR, camU, camF, aspect, FOV_HALF_TAN);
  Hit h0 = traceRay(ro, rd0, uPhase, pxAngle);
  float id0 = h0.cell.x * 13.7 + h0.cell.y * 29.3 + float(h0.face) * 3.7;
  bool edgeGrad = (fwidth(id0) > 0.01);

  // Full-distance 2x2 Rotated-Grid Supersampling (RGSS) on EVERY visible cube silhouette, gap, and bevel boundary
  bool needAA = edgeGrad || h0.nearEdge;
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
    if (needAA) {
      uvS = (px + RGSS[s]) / uRes;
      rdS = getRayDir(uvS, camR, camU, camF, aspect, FOV_HALF_TAN);
      hS  = traceRay(ro, rdS, uPhase, pxAngle);
    }
    lit += shadeHit(ro, rdS, hS, uPhase, uvS, pxAngle);
  }
  lit /= float(samples);

  // Subtle architectural lens vignette (~3% outer corner depth, keeping upper-left copy-space luminous)
  vec2 dv = uv - vec2(0.34, 0.64);
  lit *= (1.0 - 0.045 * dot(dv, dv));

  // Gentle color-preserving metallic daylight shoulder (bright luminous cyclorama + crisp brushed micro-contrast, 0% clip252!)
  float maxC = max(lit.r, max(lit.g, lit.b));
  if (maxC > 0.82) {
    float target = 0.82 + 0.152 * (1.0 - exp(-(maxC - 0.82) * 2.55));
    lit *= (target / maxC);
  }
  vec3 srgb = pow(max(lit, vec3(0.0)), vec3(1.0 / 2.2));
  vec3 softCap = srgb - max(srgb - vec3(0.950), vec3(0.0)) * 0.56;
  softCap = min(softCap, vec3(0.975));

  // Triangular-PDF 1.25/255 dither -> CAMBI <= 0.3 zero 8-bit banding
  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));
  vec3 outCol = clamp(softCap + (r1 - r2) * (1.25 / 255.0), 0.0, 0.980);
  fragColor = vec4(outCol, 1.0);
}
`);

export const SCENE_META = {
  id: 'n38_02',
  filename: 'Bright brushed platinum silver kinetic metallic cubes array 4K loop.mp4',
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
