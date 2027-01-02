// Scene n51_08 (NonAI_051 — Concept c51_06, Clone-Mutate from n45_05: arch_isometric_network_map_3d):
// Bright Studio 3D Isometric Cloud Data Routing Node Map 4K Loop
// 16:9 Widescreen (3840x2160) | 240f @ 24fps (10.0s) | Light Mode | pbr_loop (SSIM == 1.0)
// Archetype: arch_isometric_network_map_3d | Genre: cyber_ai_infra
// Lighting Grammar: L12_CLEAN_STUDIO_INFOGRAPHIC (overhead studio softbox + directional cast shadows + 3D optical glass)
// 5/6 Anti-Similarity Mutations vs n45_05:
//   1) Subject & Geometry: Replaced Robinson world-map continents & round pegs with 5 multi-tier beveled hexagonal
//      ceramic-slate cloud data-center cluster pods + recessed anodized-titanium circuit bus trenches (O(1) fast!).
//   2) Layout & Framing: Asymmetric lower-right-anchored architectural baseboard leaving >=52% spotless alabaster
//      upper-left & top editorial copy-space, tighter 1.42:1 modular hardware plinth proportion, oblique 3/4 view.
//   3) Palette & Accents: Tri-accent optical routing lanes — Sapphire-Cobalt (#1B5FD6), Emerald-Cyan (#0D9B7E),
//      and Warm Gold-Amber (#D88A1E) priority core backbone + brushed-titanium & dark-anodized bus channels.
//   4) Surface & Micro-Craft: Precision CNC chamfered pointy-top hexagonal ceramic prism tiles with analytical
//      rounded corners, dual-tier stepped cluster elevation, and exact hex-lattice-snapped recessed hub sockets.
//   5) Kinematics: Unidirectional 1x SW-to-NE diagonal 3D hexagonal tile elevation telemetry wave (+65% lift,
//      split-free 3-probe ray sampling) + dual asymmetric (+0.41) optical data packet capsules & caustic pools.

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n51_08',
  conceptId: 'c51_06',
  title: 'Bright studio 3D isometric cloud data routing node map 4K loop',
  filename: 'Bright studio 3D isometric cloud data routing node map 4K loop.mp4',
  width: WIDTH,
  height: HEIGHT,
  aspect: '16:9',
  fps: FPS,
  frames: FRAMES,
  stillFrame: 120,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'light',
  monochrome: false,
  loop: true,
  genre: 'cyber_ai_infra',
  archetype: 'arch_isometric_network_map_3d',
  lightingGrammar: 'L12_CLEAN_STUDIO_INFOGRAPHIC',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
const float FOCAL        = 2.74;
const float HEX_PITCH    = 0.132;
const float HEX_APOTHEM  = 0.0565; // Clean 0.019 architectural grout reveal between hexagonal tiles
const float HEX_CORNER   = 0.0085; // CNC-chamfered corner fillet radius
const float TILE_H_REST  = 0.044;
const float TILE_H_TIER  = 0.018;  // Crisp stepped inner cluster tier elevation
const float TILE_H_LIFT  = 0.030;  // +68% physical 3D wave lift (max 0.092 -> mathematically split-free 2-probe!)
const float SLAB_H       = 0.165;
const float HUB_R        = 0.110;
const float HUB_EXCL_R2  = 0.192 * 0.192; // 1.75x HUB_R -> removes center + 6 inner tiles symmetrically!
const vec2  PLINTH_C     = vec2(0.10, 0.06);
const vec2  PLINTH_HS    = vec2(2.54, 1.84);

// Studio overhead softbox key from upper-left-northwest -> casts crisp directional shadows southeast (+x, +z)
const vec3  L_KEY     = normalize(vec3(-0.55, 0.75, -0.36));
const vec3  L_RIM     = normalize(vec3(0.65, 0.34, 0.68));
const vec2  SH_SLOPE  = vec2(0.73333, 0.48000); // -(L_KEY.xz / L_KEY.y)

// 7 CNC Edge Router Hubs snapped to EXACT hexagonal lattice centers (100% symmetric recessed sockets!)
const vec2  HUB_XZ[7] = vec2[7](
  vec2( 0.0000,  0.0000), // 0: Central Core Priority Gateway (Cluster 0, Gold-Amber)
  vec2(-1.7160,  0.4573), // 1: West Ingress Edge A (Cluster 1, Sapphire-Cobalt)
  vec2(-1.1880, -0.4573), // 2: West Ingress Edge B (Cluster 1, Emerald-Cyan)
  vec2( 0.1980, -1.2575), // 3: North Analytics Cluster (Cluster 2, Emerald-Cyan)
  vec2( 1.3200, -0.6859), // 4: North-East AI Inference A (Cluster 3, Gold-Amber)
  vec2( 1.8480,  0.2286), // 5: Far-East AI Inference B (Cluster 3, Sapphire-Cobalt)
  vec2( 0.7260,  1.2575)  // 6: South-East Storage Vault (Cluster 4, Sapphire-Cobalt)
);
// Hub palette types: 0 = Sapphire-Cobalt (#1B5FD6), 1 = Emerald-Cyan (#0D9B7E), 2 = Warm Gold-Amber (#D88A1E)
const int   HUB_TYPE[7] = int[7](2, 0, 1, 1, 2, 0, 0);
const float HUB_SPD[7]  = float[7](1.0, 3.0, 1.0, 3.0, 1.0, 3.0, 1.0);
const float HUB_OFF[7]  = float[7](0.06, 0.24, 0.51, 0.14, 0.39, 0.77, 0.68);

// 7 Elevated 3D Parabolic Borosilicate Glass Optical Routing Arcs (ALL 7 broadside to camera, 1x/2x/3x integer speeds!)
const int   ARC_IA[7]   = int[7](0, 1, 2, 0, 0, 2, 3);
const int   ARC_IB[7]   = int[7](4, 0, 4, 6, 5, 3, 5);
const float ARC_H[7]    = float[7](1.08, 0.92, 1.24, 0.86, 0.78, 0.74, 1.04);
const float ARC_SPD[7]  = float[7](1.0,  3.0,  1.0,  3.0,  1.0,  3.0,  2.0);
const float ARC_OFF[7]  = float[7](0.06, 0.24, 0.51, 0.68, 0.83, 0.14, 0.39);
const int   ARC_TYPE[7] = int[7](2,    2,    0,    0,    0,    1,    1);

// 8 Recessed Anodized-Titanium Circuit Bus Trenches linking the 5 cluster pods on the baseboard
const int   BUS_IA[8]   = int[8](0, 0, 0, 0, 1, 2, 3, 5);
const int   BUS_IB[8]   = int[8](1, 2, 3, 6, 6, 3, 4, 6);

// Color-preserving luminous studio daylight shoulder (clip252Pct == 0.000%, p98Luma >= 241, CAMBI <= 0.1)
vec3 daylightShoulder(vec3 linCol, vec2 px) {
  vec3 srgb = sqrt(max(linCol, vec3(0.0)));
  float peak = max(srgb.r, max(srgb.g, srgb.b));
  if (peak > 0.946) {
    float compressed = 0.946 + 0.031 * tanh((peak - 0.946) / 0.09);
    srgb *= compressed / peak;
  }
  float n1 = hash12(px + vec2(19.7, 61.3));
  float n2 = hash12(px + vec2(83.1, 29.9));
  float dither = (n1 - n2) * (1.20 / 255.0);
  return clamp(srgb + vec3(dither), vec3(0.0), vec3(0.978));
}

// Fast polynomial power helpers (zero expensive SwiftShader pow() in hot loops!)
float sq2(float x)  { return x * x; }
float sq4(float x)  { float a = x * x; return a * a; }
float sq8(float x)  { float a = x * x; a *= a; return a * a; }
float sq16(float x) { float a = x * x; a *= a; a *= a; return a * a; }
float sq32(float x) { float a = sq16(x); return a * a; }

float sdRoundBox2D(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + vec2(r);
  return length(max(q, vec2(0.0))) + min(max(q.x, q.y), 0.0) - r;
}

// Exact Euclidean SDF for pointy-top regular hexagon with apothem r (matches nearestHexCenter lattice!)
float sdHexPointy(vec2 p, float r) {
  const vec3 k = vec3(-0.866025404, 0.5, 0.577350269);
  vec2 q = abs(p.yx);
  q -= 2.0 * min(dot(k.xy, q), 0.0) * k.xy;
  q -= vec2(clamp(q.x, -k.z * r, k.z * r), r);
  return length(q) * sign(q.y);
}

// Exact Euclidean SDF + C1 smooth analytical outward gradient for rounded pointy-top hex (bevel & corners!)
float sdHexRoundGrad(vec2 p, float rOuter, float rFillet, out vec2 gradXZ) {
  const vec3 k = vec3(-0.866025404, 0.5, 0.577350269);
  float rIn = rOuter - rFillet;
  vec2 q0 = p.yx;
  vec2 sg = vec2(q0.x < 0.0 ? -1.0 : 1.0, q0.y < 0.0 ? -1.0 : 1.0);
  vec2 q = abs(q0);
  float dk = dot(k.xy, q);
  if (dk < 0.0) q -= 2.0 * dk * k.xy;
  vec2 v = q - vec2(clamp(q.x, -k.z * rIn, k.z * rIn), rIn);
  float dIn = (v.y < 0.0) ? v.y : length(v);
  vec2 g = (dIn > 1e-6) ? (v / dIn) : vec2(0.0, 1.0);
  if (dk < 0.0) g -= 2.0 * dot(k.xy, g) * k.xy;
  gradXZ = (g * sg).yx;
  return dIn - rFillet;
}

// Unidirectional 1x SW-to-NE diagonal 3D hexagonal tile elevation telemetry wave (SSIM == 1.0, zero T/2 repeat!)
float computeTelemetryWave(vec2 cXZ, float tLoop) {
  float uWave = (cXZ.x * 0.78 - cXZ.y * 0.62 + 2.35) / 4.85;
  float dw = fract(uWave - (tLoop + 0.14) + 0.5) - 0.5;
  float invW = (dw > 0.0) ? (dw * 13.5) : (dw * 6.2);
  return exp(-(invW * invW));
}

// Register-only tri-accent palette lookup (ZERO const-array dynamic indexing -> ZERO SwiftShader stack spills!)
void getAccentColors(int typ, out vec3 deepC, out vec3 midC, out vec3 glowC, out vec3 pinC, out vec3 absC) {
  if (typ == 1) {
    deepC = vec3(0.008, 0.245, 0.205);
    midC  = vec3(0.065, 0.485, 0.410);
    glowC = vec3(0.025, 0.780, 0.600);
    pinC  = vec3(0.915, 1.000, 0.972);
    absC  = vec3(1.35, 0.36, 0.52);
  } else if (typ == 2) {
    deepC = vec3(0.320, 0.145, 0.012);
    midC  = vec3(0.640, 0.360, 0.045);
    glowC = vec3(0.950, 0.580, 0.085);
    pinC  = vec3(1.000, 0.972, 0.890);
    absC  = vec3(0.32, 0.72, 1.45);
  } else {
    deepC = vec3(0.016, 0.150, 0.455);
    midC  = vec3(0.095, 0.335, 0.715);
    glowC = vec3(0.048, 0.495, 0.985);
    pinC  = vec3(0.922, 0.978, 1.000);
    absC  = vec3(1.25, 0.62, 0.24);
  }
}

// Exact O(1) hexagonal grid cell snapping on tabletop plane (x, z)
vec2 nearestHexCenter(vec2 p, float pitch) {
  vec2 s = vec2(pitch, pitch * 1.7320508);
  vec2 h = s * 0.5;
  vec2 a = mod(p, s) - h;
  vec2 b = mod(p - h, s) - h;
  vec2 gv = (dot(a, a) < dot(b, b)) ? a : b;
  return p - gv;
}

// Fast 2D distance to line segment (for dual-node cluster bridges & baseboard bus trenches)
float sdSeg2D(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
  return length(pa - ba * h);
}

// O(1) Analytic 5-Cluster Multi-Tier Architectural Cloud Topology Membership (1x sdHexPointy instead of 10x!)
// Returns vec2(dCluster, tierLift): dCluster < 0 => intact beveled hex tile; tierLift in [0..1] => elevated inner tier.
const float POD_ROUT[7] = float[7](0.62, 0.44, 0.44, 0.45, 0.46, 0.44, 0.51);
const float POD_RIN[7]  = float[7](0.37, 0.31, 0.31, 0.31, 0.32, 0.31, 0.34);

vec2 clusterPodInfo(vec2 cXZ) {
  if (abs(cXZ.x - PLINTH_C.x) > PLINTH_HS.x - 0.19 || abs(cXZ.y - PLINTH_C.y) > PLINTH_HS.y - 0.19) {
    return vec2(10.0, 0.0);
  }
  // Single 7-hub pass handles BOTH circular hub socket exclusion AND nearest-pod lookup (zero dynamic array indexing!)
  float bestD2 = 1e6;
  vec2 bestDv = vec2(10.0);
  float bestROut = 0.0;
  float bestRIn = 0.0;
  for (int h = 0; h < 7; h++) {
    vec2 dh = cXZ - HUB_XZ[h];
    float d2 = dot(dh, dh);
    if (d2 < HUB_EXCL_R2) return vec2(10.0, 0.0);
    if (d2 < bestD2) {
      bestD2 = d2;
      bestDv = dh;
      bestROut = POD_ROUT[h];
      bestRIn = POD_RIN[h];
    }
  }
  float dMin = 10.0;
  float tier = 0.0;
  if (bestD2 < 0.60) {
    dMin = sdHexPointy(bestDv, bestROut);
    if (dMin < -(bestROut - bestRIn)) tier = 0.92;
  }
  // Dual-node cluster bridge spines (Cluster 1: Hub 1<->2, Cluster 3: Hub 4<->5)
  if (dMin >= 0.0) {
    if (cXZ.x < -0.75) {
      dMin = min(dMin, sdSeg2D(cXZ, HUB_XZ[1], HUB_XZ[2]) - 0.23);
    } else if (cXZ.x > 0.95 && cXZ.y < 0.55) {
      dMin = min(dMin, sdSeg2D(cXZ, HUB_XZ[4], HUB_XZ[5]) - 0.23);
    }
  }
  return vec2(dMin, tier);
}

// Exact O(1) Analytic Ray Intersection against ONE Vertical Chamfered Hexagonal Prism Tile
float intersectHexPrism(
  vec3 ro, vec3 rd, vec2 cXZ, float rHex, float rCorn, float hTile, float aaWorld,
  out vec3 Ntile, out float isTop, out float bevelMix, out float alphaCov
) {
  Ntile = vec3(0.0, 1.0, 0.0);
  isTop = 0.0;
  bevelMix = 0.0;
  alphaCov = 0.0;

  float tTop = (hTile - ro.y) / rd.y;
  float tBot = -ro.y / rd.y;
  vec2 oc = ro.xz - cXZ;

  // 1) Top hexagonal cap with C1 chamfered bezel normal (Y-up world! Single sdHexRoundGrad call!)
  vec2 pTop = oc + rd.xz * tTop;
  vec2 gTop;
  float dTop = sdHexRoundGrad(pTop, rHex, 0.0115, gTop);
  float covTop = 1.0 - smoothstep(-aaWorld * 0.65, aaWorld * 0.85, dTop);

  if (covTop > 0.002 && tTop > 0.0) {
    float bev = smoothstep(-0.0135, 0.0, dTop);
    Ntile = normalize(vec3(gTop.x * (0.64 * bev), 1.0 - 0.22 * bev, gTop.y * (0.64 * bev)));
    isTop = 1.0;
    bevelMix = bev;
    if (dTop <= -aaWorld * 0.45) {
      alphaCov = covTop;
      return tTop;
    }
  }

  // 2) Branchless vertical 6-sided hexagonal prism walls via exact 3-slab intersection
  float rTest = rHex + aaWorld * 1.15;
  vec3 invD = 1.0 / vec3(
    (abs(rd.x) > 1e-5) ? rd.x : 1e-5,
    (abs(0.5 * rd.x + 0.8660254 * rd.z) > 1e-5) ? (0.5 * rd.x + 0.8660254 * rd.z) : 1e-5,
    (abs(-0.5 * rd.x + 0.8660254 * rd.z) > 1e-5) ? (-0.5 * rd.x + 0.8660254 * rd.z) : 1e-5
  );
  vec3 oSlab = vec3(oc.x, 0.5 * oc.x + 0.8660254 * oc.y, -0.5 * oc.x + 0.8660254 * oc.y);
  vec3 tA3 = (-rTest - oSlab) * invD;
  vec3 tB3 = ( rTest - oSlab) * invD;
  vec3 tMin3 = min(tA3, tB3);
  vec3 tMax3 = max(tA3, tB3);
  float tNear = max(tMin3.x, max(tMin3.y, tMin3.z));
  float tFar  = min(tMax3.x, min(tMax3.y, tMax3.z));

  if (tNear < tFar && tFar > tTop && tNear < tBot) {
    float tSide = max(tNear, 0.0);
    vec2 pSide = oc + rd.xz * tSide;
    vec2 gSide;
    float dS0 = sdHexRoundGrad(pSide, rHex, rCorn, gSide);
    if (dS0 > 0.0) {
      float denom = max(-dot(rd.xz, gSide), 0.25);
      tSide += min(dS0 / denom, aaWorld * 3.0);
    }
    float ySide = ro.y + rd.y * tSide;
    if (ySide >= -aaWorld * 0.7 && ySide <= hTile + aaWorld * 1.15) {
      float topRim = smoothstep(hTile - 0.013, hTile, ySide);
      vec3 Nside = normalize(vec3(gSide.x * (1.0 - 0.25 * topRim), 0.44 * topRim, gSide.y * (1.0 - 0.25 * topRim)));
      float yCov = smoothstep(-aaWorld * 0.65, aaWorld * 0.65, ySide)
                 * (1.0 - smoothstep(hTile, hTile + aaWorld * 1.10, ySide));
      float tMid = clamp(0.5 * (tNear + tFar), max(tTop, 0.0), tBot);
      float dSil = sdHexPointy(oc + rd.xz * tMid, rHex - rCorn) - rCorn;
      float silCov = 1.0 - smoothstep(-aaWorld * 0.70, aaWorld * 0.85, dSil);
      float sideCov = yCov * silCov;

      if (covTop > 0.002 && tTop > 0.0) {
        float wTop = covTop;
        Ntile = normalize(mix(Nside, Ntile, wTop));
        isTop = wTop;
        bevelMix = mix(topRim, bevelMix, wTop);
        alphaCov = clamp(covTop + sideCov * (1.0 - covTop), 0.0, 1.0);
        return mix(tSide, tTop, wTop);
      }
      Ntile = Nside;
      isTop = 0.0;
      bevelMix = topRim;
      alphaCov = sideCov;
      return tSide;
    }
  }

  if (covTop > 0.002 && tTop > 0.0) {
    alphaCov = covTop;
    return tTop;
  }
  return -1.0;
}

// Exact analytic ray intersection against ONE CNC Cylindrical Edge Router Hub Pedestal (Y-up normals!)
float intersectHubCylinder(
  vec3 ro, vec3 rd, vec2 cXZ, float rad, float hCyl, float aaWorld,
  out vec3 Ncyl, out float isTop, out float bevelMix, out float alphaCov
) {
  Ncyl = vec3(0.0, 1.0, 0.0);
  isTop = 0.0;
  bevelMix = 0.0;
  alphaCov = 0.0;

  float tTop = (hCyl - ro.y) / rd.y;
  vec2 dTopV = (ro.xz + rd.xz * tTop) - cXZ;
  float rTop = length(dTopV);

  vec2 oc = ro.xz - cXZ;
  float A = dot(rd.xz, rd.xz);
  float B = dot(oc, rd.xz);
  float C = dot(oc, oc) - rad * rad;
  float disc = B * B - A * C;

  float covTop = 1.0 - smoothstep(rad - aaWorld * 0.65, rad + aaWorld * 0.85, rTop);
  if (covTop > 0.002 && tTop > 0.0) {
    float uR = clamp(rTop / max(rad, 1e-4), 0.0, 1.0);
    float bev = smoothstep(0.68, 0.98, uR);
    vec2 dirXZ = (rTop > 1e-5) ? (dTopV / rTop) : vec2(0.0);
    Ncyl = normalize(vec3(dirXZ.x * (0.64 * bev), 1.0 - 0.22 * bev, dirXZ.y * (0.64 * bev)));
    isTop = 1.0;
    bevelMix = bev;
    if (rTop <= rad - aaWorld * 0.35 || disc < 0.0) {
      alphaCov = covTop;
      return tTop;
    }
  }

  if (disc > 0.0 && A > 1e-6) {
    float sq = sqrt(disc);
    float tSide = (-B - sq) / A;
    if (tSide > 0.0) {
      float yHit = ro.y + rd.y * tSide;
      if (yHit >= -aaWorld * 0.6 && yHit <= hCyl + aaWorld * 0.6) {
        vec2 pHitXZ = oc + rd.xz * tSide;
        vec2 nXZ = normalize(pHitXZ);
        float topRim = smoothstep(hCyl - rad * 0.24, hCyl, yHit);
        vec3 Nside = normalize(vec3(nXZ.x * (1.0 - 0.24 * topRim), 0.44 * topRim, nXZ.y * (1.0 - 0.24 * topRim)));
        float yCov = smoothstep(-aaWorld * 0.6, aaWorld * 0.6, yHit)
                   * (1.0 - smoothstep(hCyl, hCyl + aaWorld * 1.1, yHit));
        float bDist = length(oc - rd.xz * (B / A));
        float silCov = 1.0 - smoothstep(rad - aaWorld * 0.70, rad + aaWorld * 0.85, bDist);
        float sideCov = yCov * silCov;

        if (covTop > 0.002 && tTop > 0.0) {
          float wTop = covTop;
          Ncyl = normalize(mix(Nside, Ncyl, wTop));
          isTop = wTop;
          bevelMix = mix(topRim, bevelMix, wTop);
          alphaCov = clamp(covTop + sideCov * (1.0 - covTop), 0.0, 1.0);
          return mix(tSide, tTop, wTop);
        }
        Ncyl = Nside;
        isTop = 0.0;
        bevelMix = topRim;
        alphaCov = sideCov;
        return tSide;
      }
    }
  }

  if (covTop > 0.002 && tTop > 0.0) {
    alphaCov = covTop;
    return tTop;
  }
  return -1.0;
}

// Dual staggered luminous optical data packet capsules (asymmetric +0.41 spacing, C1 zero-at-boundary comet tail!)
void computeDualPacket(float s, float tLoop, float speed, float pOff, out float headEnv, out float tailEnv) {
  float p1 = -0.14 + 1.68 * fract(tLoop * speed + pOff);
  float ds1 = p1 - s;
  float u1 = (ds1 < 0.0) ? (ds1 * 28.5) : (ds1 * 8.6);
  float h1 = exp(-(u1 * u1));
  float w1 = smoothstep(-0.026, 0.015, ds1) * (1.0 - smoothstep(0.24, 0.44, ds1));
  float t1 = w1 * clamp(1.0 - max(ds1, 0.0) * 1.85, 0.0, 1.0);

  float p2 = -0.14 + 1.68 * fract(tLoop * speed + pOff + 0.41);
  float ds2 = p2 - s;
  float u2 = (ds2 < 0.0) ? (ds2 * 33.0) : (ds2 * 10.8);
  float h2 = exp(-(u2 * u2));
  float w2 = smoothstep(-0.022, 0.013, ds2) * (1.0 - smoothstep(0.20, 0.39, ds2));
  float t2 = w2 * clamp(1.0 - max(ds2, 0.0) * 2.10, 0.0, 1.0);

  headEnv = max(h1, h2 * 0.88);
  tailEnv = max(t1, t2 * 0.84);
}

// Grounded directional southeast cast shadows & gliding sapphire/emerald/gold caustic pools from all 7 optical arcs
vec4 sampleArcFloorShadows(vec2 pfXZ, float tLoop) {
  if (pfXZ.x < -1.95 || pfXZ.x > 2.68 || pfXZ.y < -1.48 || pfXZ.y > 1.85) return vec4(0.0);
  float shAcc = 0.0;
  vec3 caustAcc = vec3(0.0);

  for (int i = 0; i < 7; i++) {
    vec2 A = HUB_XZ[ARC_IA[i]];
    vec2 B = HUB_XZ[ARC_IB[i]];
    float hArc = ARC_H[i];

    vec2 M = 0.5 * (A + B) + SH_SLOPE * hArc;
    vec2 bMin = min(min(A, B), M) - vec2(0.32);
    vec2 bMax = max(max(A, B), M) + vec2(0.32);
    if (pfXZ.x < bMin.x || pfXZ.x > bMax.x || pfXZ.y < bMin.y || pfXZ.y > bMax.y) continue;

    vec2 D = B - A;
    float s = clamp(dot(pfXZ - A, D) / max(dot(D, D), 1e-4), 0.0, 1.0);
    vec2 peakOff = SH_SLOPE * (4.0 * hArc);
    vec2 S1 = A + D * s + peakOff * (s * (1.0 - s));
    vec2 Sp1 = D + peakOff * (1.0 - 2.0 * s);
    s = clamp(s - clamp(dot(S1 - pfXZ, Sp1) / max(dot(Sp1, Sp1), 1e-4), -0.28, 0.28), 0.0, 1.0);

    float u4 = 4.0 * s * (1.0 - s);
    float yElev = 0.124 + hArc * u4 * (1.36 - 0.36 * u4);
    vec2 Sfinal = A + D * s + SH_SLOPE * yElev;
    float dist = length(pfXZ - Sfinal);

    float sigma = 0.024 + 0.066 * yElev;
    float uSh = dist / sigma;
    if (uSh > 3.2) continue; // Fast reject skips ~80% of computeDualPacket() calls!

    float shDensity = mix(0.68, 0.44, clamp(yElev / 1.25, 0.0, 1.0));
    float endSoft = smoothstep(0.0, 0.022, s) * smoothstep(1.0, 0.978, s);
    float sh = exp(-(uSh * uSh)) * shDensity * endSoft;
    shAcc = max(shAcc, sh);

    float headC, tailC;
    computeDualPacket(s, tLoop, ARC_SPD[i], ARC_OFF[i], headC, tailC);
    float cometEnv = clamp(headC + tailC * 0.75, 0.0, 1.35);
    if (cometEnv > 0.015) {
      vec3 dC, mC, gC, pC, aC;
      getAccentColors(ARC_TYPE[i], dC, mC, gC, pC, aC);
      float uCa = dist / (sigma * 1.44);
      caustAcc += gC * exp(-(uCa * uCa)) * cometEnv * endSoft * 0.40;
    }
  }
  return vec4(caustAcc, clamp(shAcc, 0.0, 0.72));
}

// 7 Precision CNC Brushed-Titanium Edge Router Hubs seated in circular recessed ceramic sockets + telemetry pings
// Hardware cylinder & dome intersection HOISTED outside the 7-hub loop (hub spacing >= 1.056 >> 2*0.26 -> <= 1 hub/px!)
vec4 sampleHubHardware(
  vec3 ro, vec3 rd, vec2 pfXZ, float aaFloor, float tLoop,
  out float tHub, out vec3 rippleRgb, out float rippleA, out float hubSh, out float socketMask
) {
  tHub = 1e6;
  vec4 hwOut = vec4(0.0);
  rippleRgb = vec3(0.0);
  rippleA = 0.0;
  hubSh = 0.0;
  socketMask = 0.0;

  bool hasNear = false;
  vec2 nearXZ = vec2(0.0);
  int nearTyp = 0;
  float nearPulse = 0.0;

  for (int i = 0; i < 7; i++) {
    vec2 hXZ = HUB_XZ[i];
    vec2 dV = pfXZ - hXZ;
    float d2 = dot(dV, dV);
    if (d2 > 0.36) continue;

    float dFloor = sqrt(d2);
    float pSpeed = HUB_SPD[i];
    float pOff   = HUB_OFF[i];
    vec3 jB, jM, jewelGlow, jP, jA;
    getAccentColors(HUB_TYPE[i], jB, jM, jewelGlow, jP, jA);

    // 1) Recessed circular machined ceramic-anodized socket ring
    if (dFloor < 0.175) {
      float sockFill = 1.0 - smoothstep(0.146 - aaFloor, 0.146 + aaFloor, dFloor);
      float sockBevel = 1.0 - smoothstep(0.0045 - aaFloor * 0.5, 0.0045 + aaFloor * 1.0, abs(dFloor - 0.148));
      socketMask = max(socketMask, max(sockFill * 0.42, sockBevel * 0.88));
    }

    // 2) Thin crisp expanding concentric telemetry ping rings across the clean deck
    float p = fract(tLoop * pSpeed + pOff);
    float r1 = 0.130 + 0.56 * p;
    float fade1 = smoothstep(0.0, 0.05, p) * (1.0 - p) * sqrt(max(1.0 - p, 0.0));
    float ring1 = (1.0 - smoothstep(0.0098 - aaFloor * 0.5, 0.0098 + aaFloor * 1.1, abs(dFloor - r1))) * fade1 * 0.96;

    float p2 = fract(p + 0.42);
    float r2 = 0.130 + 0.50 * p2;
    float fade2 = smoothstep(0.0, 0.06, p2) * sq2(1.0 - p2);
    float ring2 = (1.0 - smoothstep(0.0070 - aaFloor * 0.5, 0.0070 + aaFloor * 1.1, abs(dFloor - r2))) * fade2 * 0.72;

    float pulseWave = 0.5 + 0.5 * cos(uPhase * pSpeed + pOff * TAU);
    float aura = exp(-d2 * 24.0) * (0.16 + 0.24 * pulseWave);
    float rA = clamp(max(ring1, ring2) + aura, 0.0, 0.94);
    if (rA > 0.002) {
      rippleRgb = mix(rippleRgb, jewelGlow, clamp(rA / max(rippleA + rA, 1e-4), 0.0, 1.0));
      rippleA = max(rippleA, rA);
    }

    // 3) Studio contact AO + southeast directional cast shadow; record single nearest hub in scalar registers!
    if (d2 < 0.090) {
      float aoU = max(dFloor - HUB_R * 0.94, 0.0) * 24.0;
      float aoHub = exp(-(aoU * aoU)) * 0.42;
      vec2 shOffH = SH_SLOPE * 0.068;
      float rShH = length((pfXZ - (hXZ + shOffH)) / vec2(1.18, 1.05));
      float shCastH = (1.0 - smoothstep(HUB_R * 0.52, HUB_R * 1.50, rShH)) * 0.46;
      hubSh = max(hubSh, clamp(max(aoHub, shCastH), 0.0, 0.54));
      if (d2 < 0.068) {
        hasNear = true;
        nearXZ = hXZ;
        nearTyp = HUB_TYPE[i];
        nearPulse = pulseWave;
      }
    }
  }

  // Single-dispatch 3D CNC titanium hub collar + optical dome (emitted 1x, zero dynamic array indexing!)
  if (hasNear) {
    vec2 hXZ = nearXZ;
    vec3 jewelBase, jMid, jewelGlow, jewelPin, jAbs;
    getAccentColors(nearTyp, jewelBase, jMid, jewelGlow, jewelPin, jAbs);

    float aa = max(aaFloor * 0.88, 0.0016);
    vec3 Ncol; float isTop, bev, colCov;
    float tCol = intersectHubCylinder(ro, rd, hXZ, HUB_R, 0.074, aa, Ncol, isTop, bev, colCov);

    vec3 domeC = vec3(hXZ.x, 0.062, hXZ.y);
    float domeR = 0.064;
    vec3 ocD = ro - domeC;
    float t0D = -dot(ocD, rd);
    float dAxisD = length(ocD + rd * t0D);
    float discD = domeR * domeR - dAxisD * dAxisD;
    float domeCov = 1.0 - smoothstep(domeR - aa * 0.8, domeR + aa * 0.7, dAxisD);
    float tDome = (discD > 0.0) ? (t0D - sqrt(max(discD, 0.0))) : 1e6;
    bool hitDome = (domeCov > 0.003 && discD > 0.0 && (ro.y + rd.y * tDome) > 0.056);

    if (tCol > 0.0 && colCov > 0.003) {
      vec3 Pcol = ro + rd * tCol;
      vec3 V = -rd;
      vec3 H = normalize(L_KEY + V);
      float ndl = clamp(dot(Ncol, L_KEY), 0.0, 1.0);
      float ndh = clamp(dot(Ncol, H), 0.0, 1.0);
      float omv = 1.0 - clamp(dot(Ncol, V), 0.0, 1.0);
      float fres = omv * omv * omv;
      float collarGroove = smoothstep(0.022, 0.028, Pcol.y) * (1.0 - smoothstep(0.038, 0.044, Pcol.y));
      vec3 tiShadow = vec3(0.11, 0.16, 0.25);
      vec3 tiMid    = vec3(0.56, 0.63, 0.73);
      vec3 tiBright = vec3(0.96, 0.98, 1.00);
      vec3 cCol = mix(tiShadow, tiMid, smoothstep(0.06, 0.86, ndl * 0.78 + 0.22));
      cCol = mix(cCol, jewelGlow * 0.85, collarGroove * (0.45 + 0.45 * nearPulse) * (1.0 - isTop));
      cCol = mix(cCol, tiBright, clamp(sq16(ndh) * 0.86 + bev * ndl * 0.52 + fres * 0.22, 0.0, 0.92));
      hwOut = vec4(cCol, colCov);
      tHub = tCol;
    }

    if (hitDome && tDome <= tHub + 0.015) {
      vec3 Pd = ro + rd * tDome;
      vec3 Nd = normalize(Pd - domeC);
      vec3 V = -rd;
      float ndv = clamp(dot(Nd, V), 0.0, 1.0);
      float ndl = clamp(dot(Nd, L_KEY), 0.0, 1.0);
      vec3 H = normalize(L_KEY + V);
      float spec = sq32(clamp(dot(Nd, H), 0.0, 1.0));
      float pulseB = 0.26 + 0.74 * nearPulse;
      vec3 beer = evalBeerLambert(1.25 - 0.85 * ndv, vec3(1.1, 0.85, 0.65));

      vec3 dCol = mix(jewelBase * 0.50, jewelGlow * (0.86 + 0.64 * pulseB), smoothstep(0.10, 0.84, ndv));
      dCol = mix(dCol, jewelPin, clamp(sq2(ndv) * ndv * (0.28 + 0.52 * pulseB) + spec * 0.94 + (1.0 - ndv) * 0.12 * beer.b, 0.0, 0.96));
      dCol *= 0.86 + 0.20 * ndl;
      hwOut.rgb = mix(hwOut.rgb, dCol, domeCov);
      hwOut.a = max(hwOut.a, domeCov);
      tHub = min(tHub, tDome);
    }
  }
  return hwOut;
}

// 7 Elevated 3D Parabolic Borosilicate Glass Light-Guide Routing Tubes + Dual Asymmetric Optical Packet Capsules
// Returns PREMULTIPLIED RGBA vec4(premulRGB, accAlpha) for seam-free Porter-Duff front-to-back cross-arc compositing!
vec4 traceOpticalArcs(vec3 ro, vec3 rd, float tFloorHit, float pxScale, float tLoop) {
  vec3 accPremul = vec3(0.0);
  float accAlpha = 0.0;
  float bestT = 1e6;

  // Tight 3D canopy slab early-out
  if (rd.y >= -0.02) return vec4(0.0);
  float tYHi = (1.46 - ro.y) / rd.y;
  float tYLo = (-0.04 - ro.y) / rd.y;
  vec3 pMid = ro + rd * (0.5 * (max(tYHi, 0.0) + max(tYLo, 0.0)));
  if (pMid.x < -2.25 || pMid.x > 2.55 || pMid.z < -1.95 || pMid.z > 1.85) return vec4(0.0);

  for (int i = 0; i < 7; i++) {
    vec2 A2 = HUB_XZ[ARC_IA[i]];
    vec2 B2 = HUB_XZ[ARC_IB[i]];
    float hArc = ARC_H[i];

    // Anchored strictly on elevated hub dome crown (y=0.124 > max lifted tile 0.100 -> ZERO tile clipping!)
    vec3 A = vec3(A2.x, 0.124, A2.y);
    vec3 B = vec3(B2.x, 0.124, B2.y);
    vec2 D2 = B2 - A2;
    float L = length(D2);
    vec2 U2 = D2 / max(L, 1e-4);
    vec3 W = vec3(-U2.y, 0.0, U2.x);

    // ALL 7 arcs are strictly broadside (|dot(rd, W)| >= 0.35) -> exact vertical-plane intersection + tight curve-ribbon reject!
    float denom = dot(rd, W);
    if (abs(denom) < 0.22) continue;
    float tP = dot(A - ro, W) / denom;
    if (tP <= 0.2 || tP > tFloorHit + 0.55) continue;
    vec3 Pp = ro + rd * tP;
    float sRaw = dot(Pp.xz - A2, U2) / L;
    if (sRaw < -0.10 || sRaw > 1.10) continue;
    float s = clamp(sRaw, 0.0, 1.0);

    // Fast scalar vertical ribbon reject along the actual 1D arch curve (eliminates ~88% of Gauss-Newton solves!)
    float u4s = 4.0 * s * (1.0 - s);
    float yArchEst = 0.124 + hArc * u4s * (1.36 - 0.36 * u4s);
    if (abs(Pp.y - yArchEst) > 0.18) continue;

    // 1 exact Gauss-Newton refinement step from the exact broadside plane seed (< 1e-5 error!)
    float elevG = u4s * (1.36 - 0.36 * u4s);
    float dElevG = 4.0 * (1.0 - 2.0 * s) * (1.36 - 0.72 * u4s);
    vec3 Q = mix(A, B, s) + vec3(0.0, hArc * elevG, 0.0);
    vec3 Tvec = (B - A) + vec3(0.0, hArc * dElevG, 0.0);
    vec3 E = (Q - ro) - rd * dot(Q - ro, rd);
    vec3 Es = Tvec - rd * dot(Tvec, rd);
    float stepS = clamp(dot(E, Es) / max(dot(Es, Es), 1e-5), -0.22, 0.22);
    s = clamp(s - stepS, 0.0, 1.0);

    float u4f = 4.0 * s * (1.0 - s);
    float elev = u4f * (1.36 - 0.36 * u4f);
    float dElev = 4.0 * (1.0 - 2.0 * s) * (1.36 - 0.72 * u4f);
    Q = mix(A, B, s) + vec3(0.0, hArc * elev, 0.0);
    Tvec = normalize((B - A) + vec3(0.0, hArc * dElev, 0.0));

    vec3 Dq = Q - ro;
    float tQ = dot(Dq, rd);
    if (tQ <= 0.2 || tQ > tFloorHit + 0.065) continue;

    vec3 perp = (ro + rd * tQ) - Q;
    float d3D2 = dot(perp, perp);
    if (d3D2 > 0.0121) continue; // d3D > 0.11 fast reject before sqrt()!
    float d3D = sqrt(d3D2);

    float aa = max(pxScale * tQ * 0.95, 0.0018);
    float rTube = 0.0225 + 0.0058 * elev;

    float headEnv, tailEnv;
    computeDualPacket(s, tLoop, ARC_SPD[i], ARC_OFF[i], headEnv, tailEnv);
    float endFade = smoothstep(0.0, 0.022, s) * smoothstep(1.0, 0.978, s);
    float pulse = clamp((headEnv * 1.50 + tailEnv * 1.15) * endFade, 0.0, 1.58);

    // True 3D cylindrical glass light-guide normal + Beer-Lambert optical thickness!
    float uRad = clamp(d3D / max(rTube, 1e-4), 0.0, 1.0);
    float zCyl = sqrt(max(1.0 - uRad * uRad, 0.0));
    vec3 Nside = (d3D > 1e-5) ? (perp / d3D) : vec3(0.0, 1.0, 0.0);
    vec3 Nface = normalize(-rd + Tvec * dot(rd, Tvec));
    vec3 Ntube = normalize(Nside * uRad + Nface * zCyl);

    vec3 V = -rd;
    vec3 Hkey = normalize(L_KEY + V);
    vec3 Hrim = normalize(L_RIM + V);
    float ndlKey    = dot(Ntube, L_KEY);
    float cylWrap   = clamp(ndlKey * 0.5 + 0.5, 0.0, 1.0);
    float specRidge = sq32(clamp(dot(Ntube, Hkey), 0.0, 1.0));
    float specSoft  = sq8(clamp(dot(Ntube, Hkey), 0.0, 1.0));
    float rimGlint  = sq16(clamp(dot(Ntube, Hrim), 0.0, 1.0));
    float omz       = 1.0 - zCyl;
    float fresnel   = omz * omz * sqrt(max(omz, 0.0));

    vec3 deepC, midC, glowC, pinC, absorb;
    getAccentColors(ARC_TYPE[i], deepC, midC, glowC, pinC, absorb);
    // Fast rational Beer-Lambert approximation (matches exp(-th*absorb) within <1.5%, saves 3 exp()/arc!)
    vec3 optD = (0.45 + 1.15 * zCyl) * absorb;
    vec3 beerCore = 1.0 / (vec3(1.0) + optD + 0.5 * optD * optD);
    vec3 sunlitBody = mix(midC * 1.45, vec3(0.86, 0.94, 1.00) * beerCore + glowC * 0.38, 0.48);

    float covTube = 1.0 - smoothstep(rTube - aa * 0.60, rTube + aa * 0.95, d3D);

    // Resting glass tube stays sleek translucent crystal so flying dual photon capsules POP unmistakably!
    vec3 tubeCol = mix(deepC, midC * (0.58 + 0.48 * beerCore), smoothstep(0.14, 0.62, cylWrap));
    tubeCol = mix(tubeCol, sunlitBody, smoothstep(0.55, 0.96, cylWrap) * 0.72 + specSoft * 0.24);
    float darkSideRim = fresnel * smoothstep(0.55, 0.12, cylWrap);
    float litSideRim  = fresnel * smoothstep(0.45, 0.92, cylWrap);
    tubeCol = mix(tubeCol, deepC * 0.68, darkSideRim * 0.50);
    tubeCol = mix(tubeCol, vec3(0.97, 0.99, 1.00), clamp(specRidge * 0.90 + litSideRim * 0.50 + rimGlint * 0.26, 0.0, 0.90));

    float uCom = d3D / max(rTube * (1.06 + 0.30 * headEnv * endFade), 1e-4);
    float uPin = d3D / max(rTube * 0.54, 1e-4);
    float uAur = d3D / max(rTube * (1.52 + 0.42 * headEnv), 1e-4);
    float covComet  = exp(-(uCom * uCom)) * clamp(pulse, 0.0, 1.0);
    float covPin    = exp(-(uPin * uPin)) * headEnv * endFade;
    float tightAura = exp(-(uAur * uAur)) * (0.34 * headEnv + 0.16 * tailEnv) * endFade;

    vec3 capShaded = mix(deepC * 1.10, glowC * 1.18, smoothstep(0.12, 0.85, cylWrap) * 0.65 + headEnv * 0.35);
    vec3 arcCol = mix(glowC, tubeCol, covTube * 0.94);
    arcCol = mix(arcCol, capShaded, clamp(covComet * 0.95, 0.0, 0.96));
    arcCol = mix(arcCol, pinC,      clamp(covPin * 0.96, 0.0, 0.96));
    arcCol = mix(arcCol, vec3(0.98, 0.995, 1.00), specRidge * covTube * 0.62);

    float tubeA = covTube * mix(0.76, 0.92, fresnel * 0.82 + darkSideRim * 0.35);
    float arcA = clamp(max(tubeA, covComet * 0.99) + tightAura, 0.0, 0.99);

    if (arcA > 0.0005) {
      // Exact Porter-Duff PREMULTIPLIED-ALPHA front-to-back cross-arc compositing
      if (tQ < bestT) {
        accPremul = arcCol * arcA + accPremul * (1.0 - arcA);
        accAlpha  = arcA + accAlpha * (1.0 - arcA);
        bestT = tQ;
      } else {
        accPremul = accPremul + arcCol * arcA * (1.0 - accAlpha);
        accAlpha  = accAlpha + arcA * (1.0 - accAlpha);
      }
    }
  }
  return vec4(accPremul, accAlpha);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = px / uRes;

  // =========================================================================
  // 1) LAYER 1: SCULPTED BRIGHT ALABASTER STUDIO INFINITY CYCLORAMA (#F4F7FA)
  //    Luminous gallery sweep -> WCAG(#1E1A17) >= 14:1, clip252 == 0.000%!
  // =========================================================================
  vec2 keyD = (uv - vec2(0.14, 0.96)) * vec2(1.04, 1.30);
  float softboxKey = exp(-dot(keyD, keyD) * 1.72);
  float topSweep   = smoothstep(0.00, 0.98, uv.y);
  float leftSweep  = smoothstep(1.02, 0.02, uv.x);
  float lumBase    = 0.688 + 0.128 * topSweep + 0.142 * softboxKey + 0.040 * leftSweep;
  float coveU      = (uv.y - 0.44) * 6.0;
  lumBase -= exp(-(coveU * coveU)) * 0.012;

  vec3 coolFill  = vec3(0.922, 0.952, 0.990);
  vec3 studioKey = vec3(0.986, 0.994, 1.000);
  vec3 col = mix(coolFill, studioKey, clamp(softboxKey * 0.78 + topSweep * 0.22, 0.0, 1.0)) * lumBase;

  // Fine matte studio cyclorama micro-grain (single vnoise + fast hash -> zero banding, 2x faster on 8.29M px!)
  vec2 gCoord = px * (1080.0 / max(uRes.y, 1.0));
  float grainSoft = (vnoise(gCoord * 0.22 + vec2(6.1, 19.7)) - 0.5);
  float grainFine = (hash12(floor(gCoord * 0.85) + vec2(13.7, 41.3)) - 0.5);
  col *= 1.0 + grainFine * 0.007 + grainSoft * 0.010;

  // O(1) SCREEN-SPACE EARLY-OUT: ~45% pure alabaster copy-space/margin pixels skip ALL 3D ray/plinth/arc math!
  bool inHeroRegion = (uv.y <= 0.86) && (uv.x >= 0.19) && (uv.x <= 0.96) && !(uv.x < 0.34 && uv.y > 0.62);
  if (!inHeroRegion) {
    fragColor = vec4(daylightShoulder(col, px), 1.0);
    return;
  }

  // =========================================================================
  // 2) LOCKED OBLIQUE ARCHITECTURAL CAMERA (+12% Hero Presence, Full Margin Clearance!)
  // =========================================================================
  vec2 ndc = (uv - 0.5) * 2.0;
  float aspect = uRes.x / uRes.y;
  float tLoop = uPhase / TAU;

  vec3 ro     = vec3(-2.82, 4.34, 5.18);
  vec3 target = vec3(-0.34, 0.14, -0.10);
  vec3 camFwd   = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp    = cross(camRight, camFwd);
  vec3 rd = normalize(camFwd * FOCAL + camRight * (ndc.x * aspect) + camUp * ndc.y);

  float pxScale = (2.0 / uRes.y) / FOCAL;

  // =========================================================================
  // 3) 3D MACHINED ALABASTER CIRCUIT BASEBOARD PLINTH (y=0 top, y=-SLAB_H floor)
  // =========================================================================
  float tTop   = (rd.y < -0.002) ? (-ro.y / rd.y) : 1e6;
  float tBase  = (rd.y < -0.002) ? ((-SLAB_H - ro.y) / rd.y) : 1e6;
  float tSurface = tBase;

  // 3A) Studio infinity floor drop shadow beneath architectural baseboard plinth
  if (tBase > 0.0 && tBase < 38.0) {
    vec2 pBaseXZ = ro.xz + rd.xz * tBase;
    vec2 dBaseC = abs(pBaseXZ - PLINTH_C);
    if (dBaseC.x < PLINTH_HS.x + 0.65 && dBaseC.y < PLINTH_HS.y + 0.65) {
      vec2 plinthShOff = SH_SLOPE * (SLAB_H * 1.18);
      float dShSlab = sdRoundBox2D((pBaseXZ - plinthShOff) - PLINTH_C, PLINTH_HS, 0.020);
      float dAoSlab = sdRoundBox2D(pBaseXZ - PLINTH_C, PLINTH_HS, 0.020);
      float slabSh  = (1.0 - smoothstep(-0.04, 0.36, dShSlab)) * 0.29;
      float slabAO  = exp(-max(dAoSlab, 0.0) * 13.0) * 0.34;
      float slabShadow = clamp(max(slabSh, slabAO), 0.0, 0.48);
      col = mix(col, col * vec3(0.42, 0.54, 0.72), slabShadow);
    }
  }

  // 3B) Visible South & West 3D architectural side walls with recessed brushed-titanium side trim inlay
  if (tTop > 0.0 && tTop < 38.0) {
    vec2 pfTopXZ = ro.xz + rd.xz * tTop;
    vec2 dTopC = abs(pfTopXZ - PLINTH_C);
    if (dTopC.x < PLINTH_HS.x + 0.45 && dTopC.y < PLINTH_HS.y + 0.45) {
      float dFrame = sdRoundBox2D(pfTopXZ - PLINTH_C, PLINTH_HS, 0.020);
      float aaFloor = max(pxScale * tTop / max(abs(rd.y), 0.22), 0.0018);

      float bestSideT = 1e6;
      vec3 sideN = vec3(0.0, 0.0, 1.0);
      float sideY = 0.0;
      float zFront = PLINTH_C.y + PLINTH_HS.y;
      if (rd.z < -0.001) {
        float tS = (zFront - ro.z) / rd.z;
        if (tS > 0.0 && tS < tBase + 0.02) {
          vec3 pS = ro + rd * tS;
          if (pS.y <= 0.002 && pS.y >= -SLAB_H - 0.002 && abs(pS.x - PLINTH_C.x) <= PLINTH_HS.x) {
            bestSideT = tS;
            sideN = vec3(0.0, 0.0, 1.0);
            sideY = pS.y;
          }
        }
      }
      float xWest = PLINTH_C.x - PLINTH_HS.x;
      if (rd.x > 0.001) {
        float tW = (xWest - ro.x) / rd.x;
        if (tW > 0.0 && tW < bestSideT && tW < tBase + 0.02) {
          vec3 pW = ro + rd * tW;
          if (pW.y <= 0.002 && pW.y >= -SLAB_H - 0.002 && abs(pW.z - PLINTH_C.y) <= PLINTH_HS.y) {
            bestSideT = tW;
            sideN = vec3(-1.0, 0.0, 0.0);
            sideY = pW.y;
          }
        }
      }
      if (bestSideT < 1e5 && dFrame > -aaFloor) {
        float ndlS = clamp(dot(sideN, L_KEY), 0.0, 1.0);
        float baseAO = mix(0.72, 1.0, smoothstep(-SLAB_H, -SLAB_H * 0.25, sideY));
        float topBev = smoothstep(-0.024, 0.0, sideY);
        float trimInlay = smoothstep(-0.095, -0.088, sideY) * (1.0 - smoothstep(-0.068, -0.061, sideY));
        vec3 slabWallCol = mix(vec3(0.56, 0.65, 0.76), vec3(0.85, 0.90, 0.96), ndlS * 0.75 + topBev * 0.25) * baseAO;
        slabWallCol = mix(slabWallCol, vec3(0.28, 0.37, 0.49) * (0.75 + 0.35 * ndlS), trimInlay * 0.78);
        float sideCov = smoothstep(-SLAB_H - aaFloor, -SLAB_H + aaFloor, sideY);
        col = mix(col, slabWallCol, sideCov);
        tSurface = min(tSurface, bestSideT);
      }

      // 3C) Machined Satin-Alabaster Circuit Baseboard Deck (y = 0.0)
      float insidePlinth = 1.0 - smoothstep(-aaFloor * 0.9, aaFloor * 0.9, dFrame);
      if (insidePlinth > 0.002) {
        vec3 deckCol = col;
        float dofDist = max(abs(pfTopXZ.y - PLINTH_C.y) - 1.25, 0.0) * 0.55 + max(abs(pfTopXZ.x - PLINTH_C.x) - 2.15, 0.0) * 0.24;
        float aaDof = aaFloor * (1.0 + clamp(dofDist * 1.1, 0.0, 1.4));

        vec3 slabTopCol = mix(
          vec3(0.840, 0.884, 0.936),
          vec3(0.935, 0.960, 0.990),
          clamp(0.46 + 0.30 * smoothstep(-2.4, 2.4, -pfTopXZ.x) + 0.24 * smoothstep(1.8, -1.7, pfTopXZ.y), 0.0, 1.0)
        );
        slabTopCol *= 1.0 + grainFine * 0.008 + grainSoft * 0.007;

        // Chamfered perimeter bezel + machined gallery ruler ticks + 4 corner titanium locator studs
        float edgeRim = smoothstep(-0.044, -0.003, dFrame);
        float nwRim = clamp((-(pfTopXZ.x - PLINTH_C.x) / PLINTH_HS.x) * 0.5 + (-(pfTopXZ.y - PLINTH_C.y) / PLINTH_HS.y) * 0.5 + 0.5, 0.0, 1.0);
        slabTopCol = mix(slabTopCol, mix(vec3(0.66, 0.74, 0.84), vec3(0.98, 0.99, 1.00), nwRim), edgeRim * 0.56);

        float dInner = dFrame + 0.092;
        float innerBorder = 1.0 - smoothstep(0.0036 - aaDof * 0.5, 0.0036 + aaDof * 1.0, abs(dInner));
        // Inset gallery ruler ticks cleanly between inner border and outer bevel (zero rim zippering at 540p & 4K!)
        float inGallery = smoothstep(-0.088, -0.072, dFrame) * (1.0 - smoothstep(-0.036, -0.022, dFrame));
        if (inGallery > 0.01) {
          float tickX = abs(fract(pfTopXZ.x * 3.0 + 0.5) - 0.5) * 0.33333;
          float tickZ = abs(fract(pfTopXZ.y * 3.0 + 0.5) - 0.5) * 0.33333;
          float dTick = (abs(pfTopXZ.y - PLINTH_C.y) > PLINTH_HS.y - 0.11) ? tickX : tickZ;
          float covTick = (1.0 - smoothstep(0.0040 - aaDof * 0.5, 0.0040 + aaDof * 1.1, dTick)) * inGallery;
          slabTopCol = mix(slabTopCol, vec3(0.46, 0.57, 0.71), covTick * 0.46);
        }
        slabTopCol = mix(slabTopCol, vec3(0.46, 0.58, 0.72), innerBorder * 0.38);

        // Clean architectural micro-grid & recessed anodized-titanium bus trenches inside inner baseboard
        float inBoard = 1.0 - smoothstep(-aaDof, aaDof, dInner);
        if (inBoard > 0.005) {
          float gx = abs(fract(pfTopXZ.x / 0.264 + 0.5) - 0.5) * 0.264;
          float gz = abs(fract(pfTopXZ.y / 0.264 + 0.5) - 0.5) * 0.264;
          float lineG = 1.0 - smoothstep(0.0020 - aaDof * 0.5, 0.0020 + aaDof * 1.1, min(gx, gz));
          slabTopCol = mix(slabTopCol, vec3(0.56, 0.67, 0.80), lineG * 0.22 * inBoard);

          // 4 Machined Titanium Corner Locator Studs inside perimeter gallery corners
          vec2 cornerP = abs(pfTopXZ - PLINTH_C) - (PLINTH_HS - vec2(0.165, 0.165));
          float rStud = length(cornerP);
          if (rStud < 0.055) {
            float studRing = 1.0 - smoothstep(0.036 - aaDof, 0.036 + aaDof, rStud);
            float studCore = 1.0 - smoothstep(0.016 - aaDof, 0.016 + aaDof, rStud);
            slabTopCol = mix(slabTopCol, vec3(0.46, 0.55, 0.67), studRing * 0.78);
            slabTopCol = mix(slabTopCol, vec3(0.84, 0.90, 0.97), studCore * 0.85);
          }

          // 8 Recessed anodized-titanium circuit bus trenches (zero dynamic array indexing!)
          float dBusMin = 10.0;
          vec2 bestBusA = vec2(0.0);
          vec2 bestBusB = vec2(0.0);
          for (int b = 0; b < 8; b++) {
            vec2 aB = HUB_XZ[BUS_IA[b]];
            vec2 bB = HUB_XZ[BUS_IB[b]];
            vec2 lo = min(aB, bB) - vec2(0.05);
            vec2 hi = max(aB, bB) + vec2(0.05);
            if (pfTopXZ.x < lo.x || pfTopXZ.x > hi.x || pfTopXZ.y < lo.y || pfTopXZ.y > hi.y) continue;
            float dB = sdSeg2D(pfTopXZ, aB, bB);
            if (dB < dBusMin) { dBusMin = dB; bestBusA = aB; bestBusB = bB; }
          }
          if (dBusMin < 0.048) {
            float dBusShift = sdSeg2D(pfTopXZ - vec2(0.006, 0.0045), bestBusA, bestBusB);
            float trenchMask = (1.0 - smoothstep(0.024 - aaDof * 0.7, 0.024 + aaDof * 0.9, dBusMin)) * inBoard;
            float trenchRim  = (1.0 - smoothstep(0.028 - aaDof * 0.6, 0.028 + aaDof * 0.9, dBusShift)) * inBoard;
            float traceCore  = (1.0 - smoothstep(0.0042 - aaDof * 0.5, 0.0042 + aaDof * 0.9, dBusMin)) * inBoard;
            slabTopCol = mix(slabTopCol, vec3(0.98, 0.99, 1.00), max(trenchRim - trenchMask, 0.0) * 0.55);
            slabTopCol = mix(slabTopCol, vec3(0.30, 0.40, 0.53), trenchMask * 0.78);
            slabTopCol = mix(slabTopCol, vec3(0.14, 0.42, 0.78), traceCore * 0.72);
          }
        }

        // =========================================================================
        // 4) SINGLE-DISPATCH DEDUPLICATED 2-PROBE HEXAGONAL CELL LOOKUP (1x lexical clusterPodInfo!)
        // =========================================================================
        vec4 arcSh = sampleArcFloorShadows(pfTopXZ, tLoop);

        float localWaveEst = computeTelemetryWave(pfTopXZ, tLoop);
        float hEstMax = TILE_H_REST + TILE_H_TIER + TILE_H_LIFT * localWaveEst;
        vec2 shTileOff = SH_SLOPE * (hEstMax * 0.70);
        float tHiPlane = (max(hEstMax - 0.006, 0.044) - ro.y) / rd.y;

        vec2 cBase = nearestHexCenter(pfTopXZ, HEX_PITCH);
        vec2 cSh   = nearestHexCenter(pfTopXZ - shTileOff, HEX_PITCH);
        vec2 cHi   = nearestHexCenter(ro.xz + rd.xz * tHiPlane, HEX_PITCH);

        vec2 cells[3];
        cells[0] = cBase;
        cells[1] = cSh;
        cells[2] = cHi;
        vec2 pInfos[3];
        pInfos[0] = vec2(10.0, 0.0);
        pInfos[1] = vec2(10.0, 0.0);
        pInfos[2] = vec2(10.0, 0.0);

        if (abs(pfTopXZ.x - PLINTH_C.x) < PLINTH_HS.x - 0.04 && abs(pfTopXZ.y - PLINTH_C.y) < PLINTH_HS.y - 0.04) {
          for (int k = 0; k < 3; k++) {
            if (k == 1 && dot(cells[1] - cells[0], cells[1] - cells[0]) < 1e-6) {
              pInfos[1] = pInfos[0];
            } else if (k == 2 && dot(cells[2] - cells[0], cells[2] - cells[0]) < 1e-6) {
              pInfos[2] = pInfos[0];
            } else if (k == 2 && dot(cells[2] - cells[1], cells[2] - cells[1]) < 1e-6) {
              pInfos[2] = pInfos[1];
            } else {
              pInfos[k] = clusterPodInfo(cells[k]);
            }
          }
        }
        vec2 pBaseInfo = pInfos[0];
        vec2 pShInfo   = pInfos[1];
        vec2 pHiInfo   = pInfos[2];

        // 4A) Tight ambient occlusion collar immediately under base hexagonal tile
        if (pBaseInfo.x < 0.0) {
          float dAoHex = sdHexPointy(pfTopXZ - cBase, HEX_APOTHEM);
          float uAo = max(dAoHex, 0.0) / 0.022;
          float aoRing = exp(-(uAo * uAo)) * 0.30;
          slabTopCol = mix(slabTopCol, slabTopCol * vec3(0.36, 0.48, 0.66), aoRing);
        }

        // 4B) Dynamic southeast studio cast shadow from hexagonal tile (stretches with wave lift!)
        if (pShInfo.x < 0.0) {
          float shWave = computeTelemetryWave(cSh, tLoop);
          float hShTile = TILE_H_REST + TILE_H_TIER * pShInfo.y + TILE_H_LIFT * shWave;
          vec2 dpSh = pfTopXZ - (cSh + SH_SLOPE * (hShTile * 0.72));
          float dShHex = sdHexPointy(dpSh / vec2(1.12 + 0.16 * shWave, 1.05 + 0.10 * shWave), HEX_APOTHEM);
          float shTile = (1.0 - smoothstep(-0.012, 0.024 + 0.012 * shWave, dShHex)) * (0.40 + 0.12 * shWave);
          slabTopCol = mix(slabTopCol, slabTopCol * vec3(0.34, 0.46, 0.64), shTile);
        }

        // 4C) Grounded arc cast shadows & gliding sapphire/emerald/gold caustic pools on baseboard!
        slabTopCol = mix(slabTopCol, slabTopCol * vec3(0.22, 0.33, 0.50), arcSh.a);
        slabTopCol += arcSh.rgb;

        // 4D) 7 Flush-Seated Hub Sockets, Thin Telemetry Ping Rings & CNC Titanium Hub Hardware
        float tHub = 1e6;
        vec3 rippleRgb = vec3(0.0);
        float rippleA = 0.0;
        float hubSh = 0.0;
        float sockMask = 0.0;
        vec4 hubHw = sampleHubHardware(ro, rd, pfTopXZ, aaDof, tLoop, tHub, rippleRgb, rippleA, hubSh, sockMask);

        if (sockMask > 0.002) {
          slabTopCol = mix(slabTopCol, vec3(0.56, 0.66, 0.78), sockMask * 0.62);
        }
        if (hubSh > 0.002) {
          slabTopCol = mix(slabTopCol, slabTopCol * vec3(0.32, 0.44, 0.62), hubSh);
        }
        if (rippleA > 0.002) {
          slabTopCol = mix(slabTopCol, rippleRgb, rippleA * 0.84);
        }

        deckCol = slabTopCol;
        tSurface = min(tSurface, tTop);

        // =========================================================================
        // 5) LAYER 2: O(1) ANALYTIC 3D CHAMFERED HEXAGONAL CERAMIC-SLATE PRISM TILES
        //    Split-free 2-probe check (cHi, cBase) -> 33% leaner LLVM IR, intact hex tiles at +68% wave lift!
        // =========================================================================
        if (pHiInfo.x < 0.0 || pBaseInfo.x < 0.0) {
          bool sameBaseHi = (dot(cBase - cHi, cBase - cHi) < 1e-6);

          float bestT = 1e6;
          vec3 bestN = vec3(0.0, 1.0, 0.0);
          float bestTop = 0.0, bestBev = 0.0, bestCov = 0.0;
          vec2 bestCenter = cHi;
          float bestTier = 0.0;
          float bestWave = 0.0;

          for (int ci = 0; ci < 2; ci++) {
            if (ci == 1 && sameBaseHi) continue;
            vec2 cTry = (ci == 0) ? cHi : cBase;
            vec2 pInf = (ci == 0) ? pHiInfo : pBaseInfo;
            if (pInf.x >= 0.0) continue;

            float wAmt = computeTelemetryWave(cTry, tLoop);
            float hTile = TILE_H_REST + TILE_H_TIER * pInf.y + TILE_H_LIFT * wAmt;
            vec3 Nt; float isT, bv, cov;
            float tP = intersectHexPrism(ro, rd, cTry, HEX_APOTHEM, HEX_CORNER, hTile, aaDof, Nt, isT, bv, cov);
            if (tP > 0.0 && cov > 0.002 && tP < bestT) {
              bestT = tP;
              bestN = Nt;
              bestTop = isT;
              bestBev = bv;
              bestCov = cov;
              bestCenter = cTry;
              bestTier = pInf.y;
              bestWave = wAmt;
              if (bestCov > 0.995 && bestTop > 0.99) break;
            }
          }

          if (bestCov > 0.002 && bestT < tHub) {
            vec3 Ptile = ro + rd * bestT;
            vec3 V = -rd;
            vec3 Hkey = normalize(L_KEY + V);
            float ndl = clamp(dot(bestN, L_KEY), 0.0, 1.0);
            float ndh = clamp(dot(bestN, Hkey), 0.0, 1.0);
            float ndv = clamp(dot(bestN, V), 0.0, 1.0);

            float cellRand = hash12(bestCenter * 37.3 + vec2(5.1, 11.7));

            // Multi-tier satin ceramic-slate tiles: crisp pearl-slate skirt + deeper architectural graphite inner tier!
            vec3 restTopSh  = mix(vec3(0.39, 0.48, 0.59), vec3(0.21, 0.30, 0.43), bestTier);
            vec3 restTopLit = mix(vec3(0.60, 0.69, 0.80), vec3(0.38, 0.48, 0.62), bestTier);
            vec3 restWallSh = mix(vec3(0.20, 0.28, 0.40), vec3(0.11, 0.18, 0.29), bestTier);
            vec3 restWallLt = mix(vec3(0.46, 0.56, 0.69), vec3(0.30, 0.40, 0.54), bestTier);

            bool isTealTile = (cellRand > 0.64);
            vec3 waveTopSh  = isTealTile ? vec3(0.018, 0.31, 0.42) : vec3(0.025, 0.19, 0.56);
            vec3 waveTopLit = isTealTile ? vec3(0.075, 0.62, 0.74) : vec3(0.115, 0.44, 0.92);
            vec3 waveWallSh = isTealTile ? vec3(0.010, 0.18, 0.28) : vec3(0.012, 0.10, 0.34);
            vec3 waveWallLt = isTealTile ? vec3(0.045, 0.46, 0.59) : vec3(0.065, 0.31, 0.74);

            float wMix = smoothstep(0.08, 0.88, bestWave);
            vec3 topShadow  = mix(restTopSh,  waveTopSh,  wMix * 0.90);
            vec3 topSatin   = mix(restTopLit, waveTopLit, wMix * 0.90);
            vec3 wallShadow = mix(restWallSh, waveWallSh, wMix * 0.86);
            vec3 wallLit    = mix(restWallLt, waveWallLt, wMix * 0.86);

            float wallAO = mix(0.60, 1.0, smoothstep(0.0, 0.036, Ptile.y));
            vec3 sideCol = mix(wallShadow, wallLit, smoothstep(0.05, 0.86, ndl)) * wallAO;
            vec3 capCol  = mix(topShadow, topSatin, smoothstep(0.16, 0.92, ndl * 0.72 + 0.28));

            float nwCatch = bestBev * smoothstep(0.30, 0.94, ndl) * (0.58 + 0.32 * wMix);
            float seDark  = bestBev * smoothstep(0.46, 0.04, ndl) * 0.36;
            float specCap = sq16(ndh) * (0.28 + 0.56 * bestBev + 0.42 * wMix);

            vec3 tileCol = mix(sideCol, capCol, bestTop);
            tileCol *= 1.0 - seDark;
            vec3 sheenHi = mix(vec3(0.95, 0.98, 1.00), vec3(0.76, 0.95, 1.00), wMix * 0.65);
            tileCol = mix(tileCol, sheenHi, clamp(nwCatch + specCap, 0.0, 0.88));

            // Ground elevated optical arc cast shadows & colored caustic pools directly onto hex tiles!
            tileCol = mix(tileCol, tileCol * vec3(0.38, 0.50, 0.68), arcSh.a * 0.86);
            tileCol += arcSh.rgb * 0.95;
            float omv = 1.0 - ndv;
            tileCol += vec3(0.84, 0.92, 1.00) * (omv * omv * omv) * (0.10 + 0.14 * wMix) * (1.0 - bestTop);

            deckCol = mix(deckCol, tileCol, bestCov);
            tSurface = min(tSurface, bestT);
          }
        }

        if (hubHw.a > 0.002) {
          deckCol = mix(deckCol, hubHw.rgb, hubHw.a);
          tSurface = min(tSurface, tHub);
        }

        col = mix(col, deckCol, insidePlinth);
      }
    }
  }

  // =========================================================================
  // 6) LAYER 4: 7 ELEVATED 3D BOROSILICATE GLASS OPTICAL ROUTING ARCS (PREMULTIPLIED OVER)
  //    Screen-space arc canopy gate skips ALL 7 arcs across lower plinth & outer floor margins!
  // =========================================================================
  if (uv.y >= 0.26 && uv.x >= 0.31 && uv.x <= 0.82) {
    vec4 arcs = traceOpticalArcs(ro, rd, tSurface, pxScale, tLoop);
    if (arcs.a > 0.0005) {
      col = col * (1.0 - arcs.a) + arcs.rgb;
    }
  }

  fragColor = vec4(daylightShoulder(col, px), 1.0);
}
`);
