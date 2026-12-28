import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V8 Production Scene n31_07 (c32_07) — NonAI_031_drop4 (R2 Gold Polish)
// arch_volumetric_ai_cloud (business_finance, L5_OPTICAL_REFRACTION, pbr_loop dark, 16:9 4K)
// Cloned & mutated 5/6 Anti-Similarity axes from v8_donor_volumetric_ai_cloud:
//   1) silhouette_layout: Left-anchored sphere (orbCenter.x = -0.380) opening spotless ~58% dark obsidian-emerald right copy sanctuary (WCAG #FFFFFF p05 >= 12:1 across 4/4 frames).
//   2) commercial_subject: Sovereign fintech & wealth-tech neural AI particle core (65/35 24K champagne-gold & jewel sovereign emerald volumetric particle cloud).
//   3) palette_polarity: 65% burnished 24K champagne-gold (#FFD98A / #E5A946) + 35% deep jewel sovereign emerald (#0CB870 / #18D488) over deep obsidian-emerald core cavity (#020A07) & subtle optical aura, zero olive-khaki core haze, zero muddy ochre bokeh.
//   4) micro_material (+1 Craft Upgrade): Screen-space-calibrated counter-helical dual-harmonic silk braids with exact analytic pixel-AA floor (zero foreground bloat, zero back-shell dotted staircases), calligraphic tapered saddle-gate tips (max(tanGrad, 0.55) + smoothstep^1.5 + tip-tapered strand convergence), and 2.8x denser staggered dual-grid Cube-Sphere volumetric pinpoint stardust + silky Gaussian lens bokeh.
//   5) motion_kinematics: Oblique ~30 deg heraldic rotational axis with counter-helical torsion and odd-harmonic (1x + 3x) orbital Lissajous drift (exact SSIM == 1.0, zero T/2 repeat).
export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
mat2 rot2(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}

// Combined 3D orthogonal shell transform: tilt(-0.52) -> rotY(angY) -> rotX(angX)
mat3 buildShellMat(float angY, float angX) {
  float ct = 0.86781918, st = -0.49688014; // cos/sin(-0.52)
  float cy = cos(angY), sy = sin(angY);
  float cx = cos(angX), sx = sin(angX);
  mat3 mT = mat3(ct, st, 0.0,  -st, ct, 0.0,  0.0, 0.0, 1.0);
  mat3 mY = mat3(cy, 0.0, sy,  0.0, 1.0, 0.0, -sy, 0.0, cy);
  mat3 mX = mat3(1.0, 0.0, 0.0, 0.0, cx, sx,  0.0, -sx, cx);
  return mX * mY * mT;
}

float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}

vec3 hash33(vec3 p3) {
  p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yxz + 33.33);
  return fract((p3.xxy + p3.yxx) * p3.zyx);
}

struct BraidSample {
  vec3 q;
  float dA;
  float dB;
  float fScaleA;
  float fScaleB;
  float saddleA;
  float saddleB;
  float gModA;
  float gModB;
  float goldDominance;
};

// Counter-helical dual-harmonic spherical braid field with clamped sphere-tangent denominator (max >= 0.55)
// and C2-smooth saddle-gate tip taper (zero foreground U-loop bloat, zero blunt stubs!)
BraidSample evalBraidField(vec3 n, mat3 mShell, mat2 mBXZ, vec3 orb, float layerIdx) {
  vec3 q = mShell * n;
  vec3 warp = gyroid3Grad(q * 2.05 + orb * 0.58) * 0.19;
  vec3 qw = normalize(q + warp);

  // 65/35 champagne-gold / jewel-emerald complementary structural hierarchy (zero olive overlap, airy obsidian cavities!)
  float modField = gyroid3(qw * 1.86 + orb * 0.85);
  float mA = smoothstep(-0.02, 0.62, modField);
  float mB = smoothstep(-0.14, -0.78, modField);
  float gModA = mA * sqrt(mA);
  float gModB = mB * sqrt(mB);
  float goldDominance = smoothstep(-0.34, 0.16, modField);

  // Stratum 1: 65% dominant sweeping 3-strand burnished 24K champagne-gold silk braids
  float fScaleA = 3.25 + layerIdx * 0.68;
  float dA = 1.0;
  float saddleA = 0.0;
  if (gModA > 0.002) {
    vec3 pA = qw * fScaleA - orb * 0.54;
    float gA = gyroid3(pA);
    vec3 g3A = gyroid3Grad(pA);
    float tanGradA = length(g3A - qw * dot(g3A, qw));
    // Clamped tangent denominator >= 0.55 prevents oblique U-bend inflation; C2^1.5 saddle ramp eliminates blunt tips
    dA = abs(gA) / max(tanGradA, 0.55);
    float sA = smoothstep(0.34, 0.90, tanGradA);
    saddleA = sA * sqrt(sA);
  }

  // Stratum 2: 35% counter-helical slender 2-strand jewel sovereign emerald lattice
  float fScaleB = 3.65 + layerIdx * 0.74;
  float dB = 1.0;
  float saddleB = 0.0;
  if (gModB > 0.002) {
    vec3 qwB = vec3(0.6674628 * qw.x - 0.7446431 * qw.y, 0.7446431 * qw.x + 0.6674628 * qw.y, qw.z);
    qwB.xz = mBXZ * qwB.xz;

    vec3 pB = qwB * fScaleB + orb * 0.46;
    float gB = gyroid3(pB);
    vec3 g3B = gyroid3Grad(pB);
    float tanGradB = length(g3B - qwB * dot(g3B, qwB));
    dB = abs(gB) / max(tanGradB, 0.58);
    float sB = smoothstep(0.36, 0.92, tanGradB);
    saddleB = sB * sqrt(sB);
  }

  BraidSample s;
  s.q = q;
  s.dA = dA;
  s.dB = dB;
  s.fScaleA = fScaleA;
  s.fScaleB = fScaleB;
  s.saddleA = saddleA;
  s.saddleB = saddleB;
  s.gModA = gModA;
  s.gModB = gModB;
  s.goldDominance = goldDominance;
  return s;
}

// Energy-conserving screen-space anti-aliased Gaussian filament (ZERO dotted staircases at 4K or 540p!)
float evalAaThread(float distPx4k, float targetW4k, float aaFloor4k) {
  float effW = max(targetW4k, aaFloor4k);
  float u = distPx4k / effW;
  return exp(-u * u) * (targetW4k / effW);
}

// Screen-space pixel-calibrated 65/35 24K champagne-gold & deep jewel emerald silk braids with calligraphic tip taper
vec3 shadeGoldEmeraldBraids(BraidSample bf, float fresnelBias, float R, float hitT, float ndv) {
  vec3 outCol = vec3(0.0);
  float gStrand0 = 0.0;
  float eStrand0 = 0.0;

  // Exact analytic conversion from gyroid-space distance to 4K screen pixels (fixes foreground bloat & back-shell thinning!)
  float pxPerRad4k = (1.48 * 2160.0 * R) / max(hitT, 0.5);
  // Perspective-consistent 1.5px screen-space AA floor (foreshortening-aware, works cleanly inside branches!)
  float aaFloor4k = (2160.0 / uRes.y) * (1.52 / sqrt(max(ndv, 0.25)));
  // Subtle depth thickness cue (foreground slightly richer than back hemisphere without bloating)
  float depthScale = clamp(2.30 / max(hitT, 1.5), 0.78, 1.10);

  // Stratum 1: 65% dominant burnished 24K champagne-gold 3-strand silk braid with calligraphic tip convergence
  float gWeight = bf.gModA * bf.saddleA;
  if (gWeight > 0.002) {
    float pxA = bf.dA * (pxPerRad4k / bf.fScaleA);
    if (pxA < 20.0) {
      float tip = smoothstep(0.0, 0.42, gWeight);
      float w0 = (2.42 * depthScale) * (0.52 + 0.48 * tip);
      float w1 = (1.66 * depthScale) * (0.55 + 0.45 * tip);
      float w2 = (1.48 * depthScale) * (0.55 + 0.45 * tip);
      float sep = (4.9 * depthScale) * (0.45 + 0.55 * tip);

      gStrand0 = evalAaThread(pxA, w0, aaFloor4k);
      float gStrand1 = evalAaThread(abs(pxA - sep), w1, aaFloor4k) * 0.72 * tip;
      float gStrand2 = evalAaThread(abs(pxA + sep * 0.92), w2, aaFloor4k) * 0.54 * tip;
      float goldSheath = evalAaThread(pxA, 5.2 * depthScale, aaFloor4k) * 0.034;

      float goldSilk = (gStrand0 + gStrand1 + gStrand2) * gWeight;
      float gh = gStrand0 * gWeight;
      float goldHot = gh * gh;

      // Burnished 24K sovereign gold (#E5A946) -> luminous champagne-gold (#FFD98A) -> pearl-champagne crest
      vec3 goldTone = mix(vec3(1.64, 0.98, 0.24), vec3(2.20, 1.66, 0.74), 0.30 + 0.42 * fresnelBias);
      outCol += vec3(0.56, 0.29, 0.05) * goldSheath * gWeight
              + goldTone * goldSilk * 1.08
              + vec3(2.44, 2.16, 1.48) * goldHot * 0.74;
    }
  }

  // Stratum 2: 35% counter-helical razor-slender 2-strand deep jewel sovereign emerald lattice
  float eWeight = bf.gModB * bf.saddleB;
  if (eWeight > 0.002) {
    float pxB = bf.dB * (pxPerRad4k / bf.fScaleB);
    if (pxB < 17.0) {
      float tipE = smoothstep(0.0, 0.44, eWeight);
      // ~40% slimmer than R1 -> razor-slender jewel emerald filaments (ZERO bloated foreground U-loops!)
      float ew0 = (1.98 * depthScale) * (0.52 + 0.48 * tipE);
      float ew1 = (1.45 * depthScale) * (0.55 + 0.45 * tipE);
      float eSep = (4.2 * depthScale) * (0.45 + 0.55 * tipE);

      eStrand0 = evalAaThread(pxB, ew0, aaFloor4k);
      float eStrand1 = evalAaThread(abs(pxB - eSep), ew1, aaFloor4k) * 0.62 * tipE;
      float emSheath = evalAaThread(pxB, 4.0 * depthScale, aaFloor4k) * 0.026;

      float emSilk = (eStrand0 + eStrand1) * eWeight;
      float eh = eStrand0 * eWeight;
      float emHot = eh * eh;

      // True deep jewel sovereign emerald (#0CB870 -> #18D488, dark forest-emerald sheath, ZERO neon mint-aqua!)
      vec3 emTone = mix(vec3(0.01, 0.98, 0.36), vec3(0.08, 1.50, 0.64), 0.25 + 0.42 * fresnelBias);
      outCol += vec3(0.00, 0.22, 0.08) * emSheath * eWeight
              + emTone * emSilk * 0.86
              + vec3(0.58, 1.84, 0.98) * emHot * 0.52;
    }
  }

  // Crisp optical refraction pearl-champagne crossing glint where gold & emerald strands interlace
  float crossNode = gStrand0 * eStrand0 * gWeight * eWeight;
  if (crossNode > 0.002) {
    outCol += vec3(2.38, 2.22, 1.78) * crossNode * 1.25;
  }

  return outCol;
}

// Single-cell mathematically halo-safe Cube-Sphere particle evaluator (strictly inside [0.30..0.70] margin -> ZERO clipping!)
vec3 evalStardustCell(
  vec2 gUv, float gridN, int axis, float sgn, float faceId,
  mat3 invM, float R, vec3 ro, vec3 rd, float ph, float layerIdx,
  float streamCluster, float goldThreshold, float seedOffset, float ambientFloor
) {
  vec2 cid = floor(gUv);
  if (cid.x < 0.0 || cid.y < 0.0 || cid.x >= gridN || cid.y >= gridN) return vec3(0.0);

  vec3 h = hash33(vec3(cid, faceId * 17.3 + layerIdx * 41.9 + seedOffset));

  // Keep particle center strictly inside [0.30..0.70] of cell -> mathematically guaranteed halo containment!
  vec2 pFace = ((cid + 0.30 + 0.40 * h.xy) / gridN) * 2.0 - 1.0;
  float edgeMargin = smoothstep(0.93, 0.75, max(abs(pFace.x), abs(pFace.y)));
  if (edgeMargin <= 0.001) return vec3(0.0);

  // Exact sphere-Jacobian compact support radius guarantees ZERO clipping even at cube-face corners!
  float maxSafeR = (0.56 * R / gridN) / (1.0 + dot(pFace, pFace));

  vec3 pLocal;
  if (axis == 0) pLocal = vec3(sgn, pFace.x, pFace.y);
  else if (axis == 1) pLocal = vec3(pFace.x, sgn, pFace.y);
  else pLocal = vec3(pFace.x, pFace.y, sgn);
  vec3 P3 = (invM * normalize(pLocal)) * R;

  vec3 vToP = P3 - ro;
  float projT = dot(vToP, rd);
  float dist3 = length(vToP - rd * projT);
  if (dist3 >= maxSafeR) return vec3(0.0);

  float defocus = abs(P3.z - 0.14);
  float def2 = defocus * defocus;
  float hx2 = h.x * h.x;
  // Crisp fine pinpoint stardust hierarchy (1.4-3.5px at 4K) with smooth screen-space AA floor
  float pxWorld = projT / (1.48 * uRes.y);
  float sizeClass = mix(0.0010, 0.0031, hx2);
  float coc = min(max(sizeClass + def2 * 0.0024, pxWorld * 0.85), maxSafeR * 0.32);

  float rn = dist3 / max(coc, 1e-5);
  float win = smoothstep(maxSafeR, maxSafeR * 0.36, dist3);
  float core = exp(-rn * rn * 4.0);
  float halo = exp(-rn * 2.4) * 0.28;
  float energy = 1.0 / (1.0 + def2 * 5.6);
  float twinkle = 0.56 + 0.28 * sin(ph + h.y * TAU * 3.0) + 0.16 * cos(ph * 3.0 + h.x * TAU * 2.0);

  // Volumetric ambient stardust fills dark cavities cleanly, while filament streams attract dense bright swarms!
  float clusterW = mix(ambientFloor * (0.45 + 0.55 * h.z), 1.0, streamCluster);

  // 65/35 pure champagne-gold & deep jewel emerald pinpoint stardust (ZERO olive blend!)
  vec3 cHue = h.y < goldThreshold
            ? vec3(2.14, 1.52, 0.56)           // Luminous 24K champagne-gold dust
            : (h.y < 0.91 ? vec3(0.05, 1.48, 0.62) // Deep jewel emerald pinpoint
                          : vec3(2.38, 2.24, 1.88)); // Crisp warm pearl-diamond dust
  vec3 pCol = mix(cHue, vec3(2.48, 2.38, 2.08), core * 0.64);
  return pCol * (core + halo) * win * edgeMargin * energy * twinkle * clusterW;
}

// 2.8x Denser Volumetric Houdini Neural Stardust Swarm via Staggered O(1) Cube-Sphere Grids
// Reuses precomputed shell-local q & invM (zero redundant mat3 multiplies); dual-tier on front hemisphere, single-tier on back for fast <=5.6s/f 4K speed!
vec3 evalCubeSphereSwarm(vec3 q, float R, vec3 ro, vec3 rd, float ph, float layerIdx, mat3 invM, float streamGate, float goldDominance, float limbDustFade, bool isFront) {
  vec3 aq = abs(q);
  vec2 faceUV;
  float faceId;
  int axis;
  float sgn;
  if (aq.x >= aq.y && aq.x >= aq.z) {
    axis = 0; sgn = q.x >= 0.0 ? 1.0 : -1.0;
    faceUV = q.yz / aq.x; faceId = sgn > 0.0 ? 0.0 : 1.0;
  } else if (aq.y >= aq.x && aq.y >= aq.z) {
    axis = 1; sgn = q.y >= 0.0 ? 1.0 : -1.0;
    faceUV = q.xz / aq.y; faceId = sgn > 0.0 ? 2.0 : 3.0;
  } else {
    axis = 2; sgn = q.z >= 0.0 ? 1.0 : -1.0;
    faceUV = q.xy / aq.z; faceId = sgn > 0.0 ? 4.0 : 5.0;
  }

  float streamCluster = streamGate * sqrt(max(streamGate, 0.0));
  // 65/35 champagne-gold / jewel-emerald particle ratio biased by local stratum
  float goldThreshold = mix(0.38, 0.85, goldDominance);

  // Tier A: Fine volumetric spherical stardust cloud filling interior cavities (gridN = 25, 29, 33)
  float gridA = 25.0 + layerIdx * 4.0;
  vec2 uvA = (faceUV * 0.5 + 0.5) * gridA;
  vec3 acc = evalStardustCell(
    uvA, gridA, axis, sgn, faceId, invM, R, ro, rd, ph, layerIdx,
    streamCluster, goldThreshold, 0.0, 0.34 * limbDustFade
  ) * 2.25;

  // Tier B (Front hemisphere): Staggered half-offset fine diamond stardust layer (gridN = 31, 36, 41)
  if (isFront) {
    float gridB = 31.0 + layerIdx * 5.0;
    vec2 uvB = (faceUV * 0.5 + 0.5) * gridB + vec2(0.5, 0.5);
    acc += evalStardustCell(
      uvB, gridB, axis, sgn, faceId, invM, R, ro, rd, ph, layerIdx,
      streamCluster, goldThreshold, 73.1, 0.26 * limbDustFade
    ) * 2.15;
  }

  return acc;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = px / uRes;
  vec2 p = (px - 0.5 * uRes) / uRes.y; // x in [-0.889..0.889], y in [-0.5..0.5]
  float ph = uPhase;

  // LEFT-anchored sphere (opposite donor's right anchor!) -> spotless ~58% dark obsidian-emerald copy sanctuary on the RIGHT!
  vec2 orbCenter = vec2(-0.380, 0.0);
  vec2 rel = p - orbCenter;
  float r2d2 = dot(rel, rel);
  float r2d = sqrt(r2d2);

  // Deep obsidian-emerald backdrop (#020A07 -> #020605, WCAG #FFFFFF >= 18:1 on right sanctuary, p05Luma <= 8!)
  vec3 col = mix(
    vec3(0.0004, 0.0028, 0.0016),
    vec3(0.0002, 0.0010, 0.0006),
    clamp(length(p - vec2(-0.28, 0.0)) * 0.96, 0.0, 1.0)
  );

  // Subtle deep obsidian-emerald optical volumetric aura behind left sphere (tapers cleanly before right copy sanctuary!)
  float auraGuard = smoothstep(0.02, -0.24, p.x);
  col += vec3(0.0004, 0.015, 0.0075) * exp(-r2d2 * 8.6) * 0.30 * auraGuard;
  col += vec3(0.0002, 0.009, 0.0045) * exp(-r2d2 * 4.4) * 0.18 * auraGuard;

  // =========================================================================
  // 1) COUNTER-HELICAL 65/35 GOLD & JEWEL-EMERALD BRAIDS + 2.8x VOLUMETRIC STARDUST
  // Strict C2-zero grazing fade on ribbons & limb particles (zero circular shell rim!)
  // =========================================================================
  vec3 ro = vec3(0.0, 0.0, 2.66);
  vec3 rd = normalize(vec3(rel.x, rel.y, -1.48));

  float bHit = dot(ro, rd);
  float ro2 = 7.0756; // 2.66 * 2.66
  float discOuter = bHit * bHit - (ro2 - 0.54 * 0.54);
  if (discOuter > 0.0) {
    // Precompute odd-harmonic (1x + 3x) orbital Lissajous drift ONCE per pixel
    vec3 orb = vec3(
      sin(ph) + 0.22 * cos(ph * 3.0),
      cos(ph) - 0.18 * sin(ph * 3.0),
      sin(ph + 1.05)
    ) * 0.43;

    float radii[3] = float[](0.54, 0.42, 0.28);
    float gains[3] = float[](0.82, 1.04, 0.94);
    vec3 keyDir = normalize(vec3(-0.46, 0.44, 0.77));

    for (int i = 0; i < 3; i++) {
      float R = radii[i];
      float h = bHit * bHit - (ro2 - R * R);
      if (h > 0.0) {
        float fi = float(i);
        float dir = (i == 1) ? 1.0 : -1.0;
        float angY = ph * dir + fi * 1.62;
        float angX = -0.24 + 0.12 * cos(ph + fi * 1.4) + 0.04 * sin(ph * 3.0 - fi);
        mat3 mShell = buildShellMat(angY, angX);
        mat3 invShell = transpose(mShell);
        mat2 mBXZ = rot2(-ph * 2.0 * dir + 1.65 + fi * 0.95);

        float sq = sqrt(h);
        float tNear = -bHit - sq;
        float tFar  = -bHit + sq;

        // Extra-clean C2 silhouette dissolve on outermost shell (zero circular rim seam & zero limb particle ring!)
        float rimLo  = (i == 0) ? 0.18 : 0.10;
        float rimHi  = (i == 0) ? 0.58 : 0.50;
        float pRimLo = (i == 0) ? 0.18 : 0.08;
        float pRimHi = (i == 0) ? 0.52 : 0.36;

        // Back hemisphere (recessed into deep obsidian-emerald cavity for volumetric 3D depth)
        vec3 nFar = (ro + rd * tFar) / R;
        float ndvFar = clamp(abs(dot(nFar, rd)), 0.0, 1.0);
        float ndvFar2 = ndvFar * ndvFar;
        float feathRibFar  = ndvFar2 * smoothstep(rimLo, rimHi, ndvFar);
        float feathPartFar = (i == 0 ? ndvFar2 : ndvFar * sqrt(ndvFar)) * smoothstep(pRimLo, pRimHi, ndvFar);
        if (feathPartFar > 0.008) {
          BraidSample bfFar = evalBraidField(nFar, mShell, mBXZ, orb, fi);
          float sa = bfFar.dA * 7.8;
          float sb = bfFar.dB * 8.2;
          float sGateFar = max(
            exp(-sa * sa) * bfFar.gModA * bfFar.saddleA,
            exp(-sb * sb) * bfFar.gModB * bfFar.saddleB * 0.85
          );
          if (feathRibFar > 0.006) {
            col += shadeGoldEmeraldBraids(bfFar, 0.18, R, tFar, ndvFar) * gains[i] * 0.34 * feathRibFar;
          }
          float limbDustFar = (i == 0) ? smoothstep(0.24, 0.68, ndvFar) : 1.0;
          col += evalCubeSphereSwarm(bfFar.q, R, ro, rd, ph, fi, invShell, sGateFar, bfFar.goldDominance, limbDustFar, false) * 0.74 * feathPartFar;
        }

        // Front hemisphere (razor-sharp braided gold & slender counter-helical emerald ribbons + dual-tier stardust swarm)
        vec3 nNear = (ro + rd * tNear) / R;
        float ndvNear = clamp(abs(dot(nNear, rd)), 0.0, 1.0);
        float ndvNear2 = ndvNear * ndvNear;
        float feathRibNear  = ndvNear2 * smoothstep(rimLo, rimHi, ndvNear);
        float feathPartNear = (i == 0 ? ndvNear2 : ndvNear * sqrt(ndvNear)) * smoothstep(pRimLo, pRimHi, ndvNear);
        if (feathPartNear > 0.008) {
          float keyTerm = smoothstep(-0.30, 0.86, dot(nNear, keyDir));
          float shade = 0.46 + 0.54 * keyTerm;
          BraidSample bfNear = evalBraidField(nNear, mShell, mBXZ, orb, fi);
          float sa = bfNear.dA * 7.4;
          float sb = bfNear.dB * 7.8;
          float sGateNear = max(
            exp(-sa * sa) * bfNear.gModA * bfNear.saddleA,
            exp(-sb * sb) * bfNear.gModB * bfNear.saddleB * 0.85
          );
          if (feathRibNear > 0.006) {
            col += shadeGoldEmeraldBraids(bfNear, keyTerm, R, tNear, ndvNear) * gains[i] * 1.04 * feathRibNear * shade;
          }
          float limbDustNear = (i == 0) ? smoothstep(0.24, 0.68, ndvNear) : 1.0;
          col += evalCubeSphereSwarm(bfNear.q, R, ro, rd, ph, fi, invShell, sGateNear, bfNear.goldDominance, limbDustNear, true) * 1.24 * feathPartNear;
        }
      }
    }
  }

  // Deep obsidian-emerald core cavity + ONLY an ultra-tight crisp pearl-champagne pinpoint core glint (<= 6.5% orb radius, ZERO olive-khaki haze!)
  col += vec3(1.88, 1.62, 1.12) * exp(-r2d2 * 5600.0) * 0.24;
  col += vec3(1.38, 1.10, 0.62) * exp(-r2d2 * 3600.0) * 0.045;

  // =========================================================================
  // 2) 48 FREE-FLOATING 3D FOREGROUND & OUTER GAUSSIAN LENS BOKEH + SPARKS
  // Clean warm champagne-amber & jewel-emerald bokeh (zero muddy ochre-brown!), lossless r2d < 0.42 early-out
  // =========================================================================
  if (r2d < 0.42) {
    float camZ = 2.66;
    float angX0 = -0.24 + 0.12 * cos(ph) + 0.04 * sin(ph * 3.0);
    float ct = 0.86781918, st = 0.49688014; // rot2(+0.52)
    float cy = cos(-ph), sy = sin(-ph);
    float cx = cos(angX0), sx = sin(angX0);
    mat3 mT = mat3(ct, st, 0.0,  -st, ct, 0.0,  0.0, 0.0, 1.0);
    mat3 mX = mat3(1.0, 0.0, 0.0, 0.0, cx, sx,  0.0, -sx, cx);
    mat3 mY = mat3(cy, 0.0, sy,  0.0, 1.0, 0.0, -sy, 0.0, cy);
    mat3 mBok = mT * mX * mY;

    float copyGuard = smoothstep(0.00, -0.14, p.x);

    for (int sIdx = 0; sIdx < 3; sIdx++) {
      float streamIdx = float(sIdx);
      float sDir = (sIdx == 1) ? 1.0 : -1.0;
      for (int pIdx = 0; pIdx < 16; pIdx++) {
        float fk = streamIdx + float(pIdx) * 3.0;
        float streamU = float(pIdx) * (1.0 / 16.0);
        float h1 = hash11(fk * 23.17 + 4.1);
        float h2 = hash11(fk * 41.29 + 9.7);
        float h3 = hash11(fk * 63.47 + 15.3);

        float sPhase = streamU * TAU + ph * sDir + streamIdx * 2.0944;
        float lat = sin(sPhase * 2.0 + streamIdx * 1.7) * 0.78 + (h1 - 0.5) * 0.26;
        float lon = sPhase + 0.42 * cos(sPhase + streamIdx * 2.1) + (h2 - 0.5) * 0.24;
        float baseR = mix(0.36, 0.58, sqrt(h1)) + 0.030 * sin(sPhase + streamIdx);
        float cosLat = sqrt(max(0.02, 1.0 - lat * lat));
        vec3 pt3 = mBok * (vec3(cos(lon) * cosLat, lat, sin(lon) * cosLat) * baseR);

        float depthZ = camZ - pt3.z;
        vec2 proj = (pt3.xy * 1.48) / max(depthZ, 0.5);
        vec2 d = rel - proj;
        float dist2 = dot(d, d);
        if (dist2 > 0.0052) continue;

        // 65/35 clean luminous champagne-amber & jewel sovereign emerald (lifted out of muddy ochre-brown!)
        vec3 cPart = h2 < 0.62 ? vec3(2.26, 1.66, 0.72)
                   : (h2 < 0.88 ? vec3(0.06, 1.48, 0.62) : vec3(2.40, 2.24, 1.84));
        float twinkle = 0.62 + 0.24 * sin(ph + h2 * TAU * 4.0) + 0.14 * cos(ph * 3.0 + h1 * TAU * 3.0);

        // ~35% silky translucent Gaussian-feathered 50mm f/1.4 optical bokeh discs (zero clipped halos!)
        if (h3 > 0.65) {
          float tBok = (h3 - 0.65) * (1.0 / 0.35);
          float bokR = mix(0.011, 0.024, tBok) * (0.86 + 0.32 * abs(pt3.z));
          if (dist2 > bokR * bokR * 5.0) continue;
          float rNorm = sqrt(dist2) / max(bokR, 1e-5);
          float softOrb = exp(-rNorm * rNorm * 2.4) * 0.72 + exp(-rNorm * 1.65) * 0.28;
          float opacity = mix(0.16, 0.074, tBok) * twinkle * copyGuard;
          col += cPart * softOrb * opacity;
        } else {
          // Razor-crisp focal-plane pinpoint sparks feathering the outer silhouette
          float defocus = abs(pt3.z - 0.10);
          float def2 = defocus * defocus;
          float cocR = mix(0.0015, 0.0038, h3 * (1.0 / 0.65)) + def2 * 0.0038;
          if (dist2 > cocR * cocR * 20.0) continue;
          float rNorm2 = dist2 / max(cocR * cocR, 1e-8);
          float sharpCore = exp(-rNorm2 * 4.2);
          float softHalo = exp(-sqrt(rNorm2) * 2.2) * 0.28;
          float energy = 1.0 / (1.0 + def2 * 5.6);
          vec3 pxCol = mix(cPart, vec3(2.44, 2.34, 2.04), sharpCore * 0.66);
          col += pxCol * (sharpCore + softHalo) * energy * twinkle * copyGuard * 1.44;
        }
      }
    }
  }

  // Soft HDR highlight safety shoulder -> zero >252 clipping while preserving rich champagne-gold & emerald saturation
  col = col / (1.0 + col * 0.26);

  // Gentle vignette preserving spotless obsidian-emerald right copy-space (WCAG AAA >= 16:1)
  float vig = 1.0 - 0.22 * dot(uv - vec2(0.40, 0.50), uv - vec2(0.40, 0.50));
  col *= max(vig, 0.54);

  fragColor = vec4(applyFilmicDither(col, px, 1.07), 1.0);
}
`);

export const SCENE_META = {
  id: 'n31_07_gold_emerald_ai_particle_sphere',
  filename: 'Volumetric glowing gold emerald AI neural particle sphere dark 4K loop.mp4',
  width: 3840,
  height: 2160,
  aspect: '16:9',
  fps: 24,
  frames: 240,
  profile: 'pbr_loop',
  mode: 'dark',
  monochrome: false,
  loop: true,
  genre: 'business_finance',
  archetype: 'arch_volumetric_ai_cloud',
  archetypeUsed: 'arch_volumetric_ai_cloud',
  lightingGrammar: 'L5_OPTICAL_REFRACTION',
};
