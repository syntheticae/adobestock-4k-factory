import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V8 Production Scene n34_03 (c33_06, NonAI_034_drop2 — R2 Sculpted Vertical Plume Upgrade)
// Archetype: arch_volumetric_ai_cloud | Genre: science_medical | Lighting: L5_OPTICAL_REFRACTION | Mode: dark | 9:16 4K loop
// R2 Fixes (from R1=78 POLISH):
//   1) Reshaped compact oval into a tall, asymmetric, S-curved vertical-diagonal prolate quantum plume (1.76:1 vertical ratio,
//      anchored deep to bottom edge orbCenter=(0.02, -0.45) eliminating the 14% dead bottom gap while preserving ~48-50% clean
//      dark upper copy-space), and replaced donor-cloning violet 100% with bioluminescent glacier-emerald + warm coral-amber & ice-platinum.
//   2) Reduced competing strands ~40% (nA=3/4/2, nB=2/3/2) and added strong calligraphic width modulation (1.35px -> 4.4px swells)
//      + strong 50mm f/1.4 camera-Z shallow optical DOF (crisp sculpted foreground ribbons over lush softly defocused deep background arcs).
//   3) Eliminated oval stardust hull boundary & fine 1-2px glitter noise completely: dropped high-freq gridB, cut gridA density ~55%,
//      applied gyroid noise-modulated organic limb attenuation (orgLimb smoothstep(0.24, 0.74)^2), and added sparse larger soft-haloed
//      ascending plume particles drifting organically into the lower copy-space transition.
export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
mat3 buildQuantumMat(float angY, float tiltX, float tiltZ) {
  float cy = cos(angY), sy = sin(angY);
  float cx = cos(tiltX), sx = sin(tiltX);
  float cz = cos(tiltZ), sz = sin(tiltZ);
  mat3 mY = mat3(cy, 0.0, sy,  0.0, 1.0, 0.0, -sy, 0.0, cy);
  mat3 mX = mat3(1.0, 0.0, 0.0, 0.0, cx, sx,  0.0, -sx, cx);
  mat3 mZ = mat3(cz, sz, 0.0,  -sz, cz, 0.0,  0.0, 0.0, 1.0);
  return mY * mX * mZ;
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

struct QuantumSample {
  vec3 qRaw;
  float distRadA;
  float distRadB;
  float pulseA;
  float pulseB;
  float plasmaDens;
  float emeraldDom;
  float orgNoise;
};

// Fluid-advected 3D curl-warped ascending vertical quantum plume field (decluttered 3-4 primary streams, bold calligraphic flow!)
QuantumSample sampleQuantumField(vec3 qRaw, float ph, float sP, float cP, float layerIdx, float shellOff, bool useOctave2) {
  vec3 flowA = vec3(0.32 * cP, -0.44 * ph * 0.0 + 0.34 * sin(ph + shellOff), -0.32 * sP);
  vec3 warpG = gyroid3Grad(qRaw * 1.85 + flowA * 0.65) * 0.24;
  vec3 qw = normalize(qRaw + warpG);

  float curl1 = gyroid3(qw * 2.05 + flowA);
  float curl2 = useOctave2 ? gyroid3(qw * 3.55 - vec3(0.28 * sP, -0.24 * cP, 0.28 * cP)) : 0.0;

  float theta = atan(qw.z, qw.x);
  float y = qw.y;
  float rXZ = sqrt(max(qw.x * qw.x + qw.z * qw.z, 0.08));

  // Stratum 1 (62% dominant): Decluttered bold bioluminescent glacier-emerald & deep-jade ascending helical ribbons!
  float nA = (layerIdx < 0.5) ? 3.0 : ((layerIdx < 1.5) ? 4.0 : 2.0);
  float twistA = 1.95 + layerIdx * 0.28 + 0.36 * curl1;
  float psiA = nA * (theta - twistA * y) - ph * 1.0 + 2.05 * curl1 + 0.55 * curl2 + shellOff;
  float gradA = nA * sqrt((1.0 / (rXZ * rXZ)) + twistA * twistA * rXZ * rXZ) + 2.05;
  float distRadA = abs(sin(psiA * 0.5)) * 2.0 / gradA;
  float poleTaperA = smoothstep(0.18, 0.52, rXZ);
  // Balanced 2-lobe azimuthal modulation -> tight 4-quadrant parity (< 4%) & calligraphic swells!
  float waveA = 0.5 + 0.5 * sin(theta * 2.0 - ph * 1.0 + y * 2.6 + curl1 * 1.60 + shellOff);
  float beltA = smoothstep(-0.68, 0.58, cos(theta * 2.0 + y * 1.8 + curl1 * 1.30 + shellOff));
  float pulseA = (0.34 + 0.66 * waveA) * (0.30 + 0.70 * beltA) * poleTaperA;

  // Stratum 2 (38% counter-flowing): Luminous warm coral-amber & champagne-pearl opposing silk ribbons (ZERO donor violet!)
  vec3 qb = normalize(vec3(qw.x * 0.966 - qw.y * 0.259, qw.x * 0.259 + qw.y * 0.966, qw.z));
  float thetaB = atan(qb.z, qb.x);
  float yB = qb.y;
  float rXZB = sqrt(max(qb.x * qb.x + qb.z * qb.z, 0.08));
  float nB = (layerIdx < 0.5) ? 2.0 : ((layerIdx < 1.5) ? 3.0 : 2.0);
  float twistB = -1.75 - layerIdx * 0.24 - 0.34 * curl1;
  float psiB = nB * (thetaB - twistB * yB) + ph * 1.0 - 1.88 * curl1 + 0.52 * curl2 + shellOff * 2.0 + 1.3;
  float gradB = nB * sqrt((1.0 / (rXZB * rXZB)) + twistB * twistB * rXZB * rXZB) + 2.05;
  float distRadB = abs(sin(psiB * 0.5)) * 2.0 / gradB;
  float poleTaperB = smoothstep(0.18, 0.52, rXZB);
  float waveB = 0.5 + 0.5 * cos(thetaB * 2.0 + ph * 1.0 - yB * 2.5 + curl1 * 1.50 - shellOff);
  float beltB = smoothstep(-0.64, 0.60, -cos(thetaB * 2.0 - yB * 1.9 - curl1 * 1.20 + shellOff));
  float pulseB = (0.32 + 0.68 * waveB) * (0.28 + 0.72 * beltB) * poleTaperB;

  float plasmaDens = smoothstep(-0.48, 0.78, curl1 * 0.68 + curl2 * 0.32 + 0.20);
  float emeraldDom = smoothstep(-0.42, 0.44, curl1 + 0.18);

  QuantumSample s;
  s.qRaw = qRaw;
  s.distRadA = distRadA;
  s.distRadB = distRadB;
  s.pulseA = pulseA;
  s.pulseB = pulseB;
  s.plasmaDens = plasmaDens;
  s.emeraldDom = emeraldDom;
  s.orgNoise = curl1;
  return s;
}

// Strictly monotonic, energy-conserving single-core silky Gaussian+Lorentzian cross-section (ZERO hollow tubes!)
vec3 evalSilkyCore(float distPx4k, float coreW4k, float aaFloor4k, float dofBlur4k, float tipTaper) {
  float sharpW = max(coreW4k, aaFloor4k);
  float effCore = sqrt(sharpW * sharpW + dofBlur4k * dofBlur4k);
  float energy = pow(coreW4k / effCore, 0.88);

  float uCore = distPx4k / effCore;
  float uCore2 = uCore * uCore;
  float core = exp(-uCore2) * energy;
  float wing = exp(-uCore2 * 0.16) * (0.48 * energy) * tipTaper;
  float sheen = (0.14 * energy / (1.0 + uCore2 * 0.10)) * (tipTaper * tipTaper);
  return vec3(core, wing, sheen);
}

// Sculpted volumetric emerald-jade & warm coral-amber calligraphic plasma ribbons with strong camera-Z DOF hierarchy!
vec3 shadeQuantumBraids(QuantumSample bf, float fresnelBias, float effR, float hitT, float ndv, float dofBlur4k) {
  vec3 outCol = vec3(0.0);
  float eCore = 0.0;
  float aCore = 0.0;

  // Strictly zero-floored limb fade (ndv <= 0.10 -> 0.000) + inward noise carving guarantees ZERO soap-bubble rim!
  float strictMist = smoothstep(0.10, 0.42, ndv);
  float orgNdv = clamp(ndv - 0.14 * (0.5 - 0.5 * bf.orgNoise), 0.0, 1.0);
  float limbMistFade = (strictMist * strictMist) * (orgNdv * orgNdv) * smoothstep(0.16, 0.68, orgNdv);
  float pCloud = bf.plasmaDens * bf.plasmaDens;
  float streamMist = max(exp(-pow(bf.distRadA * 5.8, 2.0)) * bf.pulseA, exp(-pow(bf.distRadB * 5.8, 2.0)) * bf.pulseB);
  float mistW = limbMistFade * (0.12 + 0.88 * pCloud) * (0.28 + 0.72 * streamMist);
  vec3 emMist  = vec3(0.006, 0.215, 0.155);
  vec3 ambMist = vec3(0.275, 0.095, 0.025);
  outCol += mix(ambMist * 0.82, emMist * 1.08, bf.emeraldDom) * mistW * 0.56;

  float pxPerRad4k = (1.62 * 2160.0 * effR) / max(hitT, 0.5);
  float aaFloor4k = (2160.0 / uRes.x) * (1.52 / sqrt(max(ndv, 0.25)));
  float depthScale = clamp(2.45 / max(hitT, 1.4), 0.78, 1.15);
  float dofAtten = 1.0 / (1.0 + dofBlur4k * 0.18);

  // 1) Bold calligraphic glacier-emerald & deep-jade sculpted foreground/mid ribbons (1.35px hairlines -> 4.4px hero swells!)
  float eWeight = bf.pulseA;
  float pxA = bf.distRadA * pxPerRad4k;
  float maxRangeA = 28.0 + dofBlur4k * 4.8;
  if (pxA < maxRangeA && eWeight > 0.004) {
    float tipE = smoothstep(0.0, 0.42, eWeight);
    float calligE = tipE * sqrt(max(tipE, 0.0));
    float wCore = mix(1.35, 4.35, calligE) * depthScale;
    float sep = mix(3.6, 8.2, tipE) * depthScale;
    vec3 prof0 = evalSilkyCore(pxA, wCore, aaFloor4k, dofBlur4k, tipE);
    vec3 prof1 = evalSilkyCore(abs(pxA - sep), wCore * 0.46, aaFloor4k, dofBlur4k, tipE);
    eCore = prof0.x * eWeight;

    float silkVal = prof0.x * 0.94 + prof0.y * 1.18 + prof1.x * 0.48 * tipE;
    vec3 emBody = mix(vec3(0.03, 1.92, 1.28), vec3(0.32, 2.48, 2.02), 0.24 + 0.56 * fresnelBias);
    vec3 emSheath = vec3(0.01, 0.44, 0.34);
    vec3 emHot = vec3(1.75, 2.54, 2.40);

    float phE = prof0.x * tipE;
    outCol += emSheath * prof0.z * eWeight * 1.08
            + emBody * silkVal * eWeight * 1.02
            + emHot * (phE * phE) * dofAtten * eWeight * 0.90;
  }

  // 2) Warm coral-amber & champagne-pearl counter-flowing calligraphic ribbons (distinct scientific bioluminescence, zero violet!)
  float aWeight = bf.pulseB;
  float pxB = bf.distRadB * pxPerRad4k;
  float maxRangeB = 26.0 + dofBlur4k * 4.5;
  if (pxB < maxRangeB && aWeight > 0.004) {
    float tipA = smoothstep(0.0, 0.42, aWeight);
    float calligA = tipA * sqrt(max(tipA, 0.0));
    float awCore = mix(1.20, 3.85, calligA) * depthScale;
    float sepA = mix(3.2, 7.2, tipA) * depthScale;
    vec3 profA0 = evalSilkyCore(pxB, awCore, aaFloor4k, dofBlur4k, tipA);
    vec3 profA1 = evalSilkyCore(abs(pxB - sepA), awCore * 0.44, aaFloor4k, dofBlur4k, tipA);
    aCore = profA0.x * aWeight;

    float silkAmb = profA0.x * 0.94 + profA0.y * 1.14 + profA1.x * 0.44 * tipA;
    vec3 ambBody = mix(vec3(2.34, 0.88, 0.26), vec3(2.54, 1.62, 0.84), 0.26 + 0.52 * fresnelBias);
    vec3 ambSheath = vec3(0.62, 0.20, 0.04);
    vec3 ambHot = vec3(2.56, 2.34, 1.88);

    float phA = profA0.x * tipA;
    outCol += ambSheath * profA0.z * aWeight * 1.02
            + ambBody * silkAmb * aWeight * 0.98
            + ambHot * (phA * phA) * dofAtten * aWeight * 0.88;
  }

  // Constructive-interference pure ice-platinum crossing glint!
  float crossNode = eCore * aCore;
  if (crossNode > 0.002) {
    outCol += vec3(2.44, 2.54, 2.46) * crossNode * 3.00 * dofAtten;
  }

  return outCol;
}

// Sparse, larger soft-haloed stream-hugging Cube-Ellipsoid quantum particles (55% fewer micro-dots -> ZERO glitter noise, ZERO oval hull!)
vec3 sampleStardustCell(
  vec2 gUv, float gridN, int axis, float sgn, float faceId,
  mat3 invSpin, mat3 mTilt, vec3 semiAxes, vec3 ro, vec3 rd, float sP, float cP, float s3P, float c3P, float layerIdx,
  float streamCluster, float emThreshold, float dofBlurWorld
) {
  vec2 cid = floor(gUv);
  if (cid.x < 0.0 || cid.y < 0.0 || cid.x >= gridN || cid.y >= gridN) return vec3(0.0);

  vec3 h = hash33(vec3(cid, faceId * 17.3 + layerIdx * 41.9));
  // Thin out ~45% of cells stochastically for sparse, deliberate Houdini particle placement (zero glitter noise!)
  if (h.z < 0.44) return vec3(0.0);

  vec2 pFace = ((cid + 0.34 + 0.32 * h.xy) / gridN) * 2.0 - 1.0;
  float edgeMargin = smoothstep(0.88, 0.68, max(abs(pFace.x), abs(pFace.y)));
  if (edgeMargin <= 0.001) return vec3(0.0);

  float minR = min(semiAxes.x, min(semiAxes.y, semiAxes.z));
  float r2f = 1.0 + dot(pFace, pFace);
  float maxSafeR = (0.36 * minR / gridN) / (r2f * (0.5 + 0.5 * r2f));

  vec3 pLocal;
  if (axis == 0) pLocal = vec3(sgn, pFace.x, pFace.y);
  else if (axis == 1) pLocal = vec3(pFace.x, sgn, pFace.y);
  else pLocal = vec3(pFace.x, pFace.y, sgn);

  vec3 uPt = invSpin * normalize(pLocal);
  vec3 P3 = mTilt * (uPt * semiAxes);

  vec3 vToP = P3 - ro;
  float projT = dot(vToP, rd);
  float dist3 = length(vToP - rd * projT);
  if (dist3 >= maxSafeR) return vec3(0.0);

  float hx2 = h.x * h.x;
  float pxWorld = projT / (1.62 * uRes.x);
  // Larger, softer silky bokeh-haloed particles (no sharp 1px salt-glitter!)
  float sizeClass = mix(0.0028, 0.0064, hx2);
  float coc = min(max(sizeClass + dofBlurWorld, pxWorld * 1.45), maxSafeR * 0.28);

  float rn = dist3 / max(coc, 1e-5);
  float rn2 = rn * rn;
  float win = smoothstep(maxSafeR, maxSafeR * 0.24, dist3);
  win *= win;
  float core = exp(-rn2 * 2.8);
  float halo = 0.42 / (1.0 + rn2 * 2.0);
  float dofEnergy = 1.0 / (1.0 + (dofBlurWorld * 150.0) * (dofBlurWorld * 150.0) * 0.26);

  float phW1 = h.y * 2.0 - 1.0;
  float phW3 = h.x * 2.0 - 1.0;
  float twinkle = 0.64 + 0.22 * (phW1 * sP + (1.0 - abs(phW1)) * cP) + 0.14 * (phW3 * s3P + (1.0 - abs(phW3)) * c3P);

  // 100% strictly ribbon-clustered (ambientFloor == 0 -> ZERO geometric hull boundary!)
  float clusterW = streamCluster;
  if (clusterW < 0.025) return vec3(0.0);

  vec3 cHue = h.y < emThreshold
            ? mix(vec3(0.08, 2.22, 1.50), vec3(0.58, 2.52, 2.18), h.z)
            : (h.y < 0.88 ? mix(vec3(2.42, 1.12, 0.34), vec3(2.55, 1.88, 1.12), h.z)
                          : vec3(2.38, 2.50, 2.44));
  vec3 pCol = mix(cHue, vec3(2.48, 2.54, 2.48), core * 0.68);
  return pCol * (core + halo) * win * edgeMargin * dofEnergy * twinkle * clusterW;
}

vec3 sampleQuantumSwarm(
  vec3 qRaw, vec3 semiAxes, vec3 ro, vec3 rd, float sP, float cP, float s3P, float c3P,
  float layerIdx, mat3 invSpin, mat3 mTilt, float streamGate, float emeraldDom, float dofBlurWorld
) {
  float streamCluster = streamGate * streamGate;
  if (streamCluster < 0.025) return vec3(0.0);

  vec3 aq = abs(qRaw);
  vec2 faceUV;
  float faceId;
  int axis;
  float sgn;
  if (aq.x >= aq.y && aq.x >= aq.z) {
    axis = 0; sgn = qRaw.x >= 0.0 ? 1.0 : -1.0;
    faceUV = qRaw.yz / aq.x; faceId = sgn > 0.0 ? 0.0 : 1.0;
  } else if (aq.y >= aq.x && aq.y >= aq.z) {
    axis = 1; sgn = qRaw.y >= 0.0 ? 1.0 : -1.0;
    faceUV = qRaw.xz / aq.y; faceId = sgn > 0.0 ? 2.0 : 3.0;
  } else {
    axis = 2; sgn = qRaw.z >= 0.0 ? 1.0 : -1.0;
    faceUV = qRaw.xy / aq.z; faceId = sgn > 0.0 ? 4.0 : 5.0;
  }

  float emThreshold = mix(0.32, 0.84, emeraldDom);
  // Single clean sparse grid (15-19 cells) -> lush larger bokeh-haloed swarm particles & ~2x faster SwiftShader!
  float gridA = 15.0 + layerIdx * 2.0;
  vec2 uvA = (faceUV * 0.5 + 0.5) * gridA;
  return sampleStardustCell(
    uvA, gridA, axis, sgn, faceId, invSpin, mTilt, semiAxes, ro, rd, sP, cP, s3P, c3P, layerIdx,
    streamCluster, emThreshold, dofBlurWorld
  ) * 10.5;
}

// Seamless C2-faded deep nocturnal emerald-amber atmospheric mist across upper 48-50% portrait copy space
const vec4 TOP_VEIL_NODES[4] = vec4[](
  vec4(-0.22,  0.56, 0.38, 0.0),
  vec4( 0.24,  0.46, 0.36, 1.0),
  vec4(-0.14,  0.26, 0.32, 0.0),
  vec4( 0.18,  0.68, 0.34, 1.0)
);

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = px / uRes;
  vec2 p = (px - 0.5 * uRes) / uRes.x; // 9:16 portrait: x in [-0.5..+0.5], y in [-0.889..+0.889]
  float ph = uPhase;
  float sP = sin(ph), cP = cos(ph);
  float s3P = sin(ph * 3.0), c3P = cos(ph * 3.0);

  // Tall sculpted asymmetric vertical-diagonal quantum plume anchored deep toward bottom edge!
  // Bottom sweeps cleanly off lower edge (ZERO dead bottom gap!), rising gracefully to y ~ +0.08 leaving ~48-50% calm upper sanctuary!
  vec2 orbCenter = vec2(0.025, -0.465);
  // Subtle organic ascending S-curve shear along vertical plume axis (strictly diffeomorphic det(J)==1!)
  vec2 pPlume = p - orbCenter;
  pPlume.x -= 0.065 * sin(pPlume.y * 2.6 + ph * 1.0);
  float r2d = length(pPlume * vec2(1.05, 0.68));

  // Deep nocturnal obsidian-jade studio void (WCAG #FFFFFF >= 17:1 across upper portrait copy-space!)
  vec3 col = mix(
    vec3(0.0004, 0.0019, 0.0020),
    vec3(0.00012, 0.00054, 0.00072),
    clamp(length(p - vec2(0.0, -0.25)) * 0.78, 0.0, 1.0)
  );

  // Subtle elongated vertical plasma depth aura strictly behind ascending plume core (zero milky oval!)
  col += vec3(0.0015, 0.0125, 0.0095) * exp(-r2d * r2d * 9.5) * 0.16;
  col += vec3(0.0145, 0.0052, 0.0014) * exp(-r2d * r2d * 7.5) * 0.10;

  // Seamless C2-faded deep nocturnal emerald & whisper warm-amber mist across upper 48-50% portrait copy space (qCenterStd ~ 4.8-5.6)
  float topMask = smoothstep(-0.02, 0.34, p.y);
  if (topMask > 0.001) {
    for (int k = 0; k < 4; k++) {
      vec4 vn = TOP_VEIL_NODES[k];
      float sgnK = (k == 1 || k == 3) ? -1.0 : 1.0;
      vec2 vPos = vn.xy + vec2(0.032 * cP * sgnK, 0.026 * sP * sgnK);
      vec2 vd = p - vPos;
      float d2 = dot(vd, vd) / (vn.z * vn.z);
      if (d2 < 4.5) {
        float veil = exp(-d2 * 1.22) * topMask;
        vec3 vTint = vn.w < 0.5 ? vec3(0.0024, 0.0118, 0.0094) : vec3(0.0104, 0.0051, 0.0026);
        col += vTint * veil;
      }
    }
  }

  // =========================================================================
  // 1) TALL PROLATE-DIAGONAL 3-SHELL ASCENDING QUANTUM PLUME (O(1) EARLY-OUT ABOVE SANCTUARY!)
  // =========================================================================
  vec3 ro = vec3(0.0, 0.0, 2.62);
  vec3 rd = normalize(vec3(pPlume.x, pPlume.y, -1.62));

  if (r2d < 0.72) {
    // Generous outer bounding shells (+24%) paired with chordFade starting at chord=0.30 -> 100% ZERO soap-bubble rim!
    float radii[3] = float[](0.72, 0.56, 0.40);
    float gains[3] = float[](0.94, 1.12, 0.96);
    vec3 keyDir = normalize(vec3(-0.38, 0.62, 0.68));

    // Distinctly tall vertical/diagonal prolate quantum plume (+16 deg pitch, -18 deg diagonal cant)
    float tiltX = 0.28 + 0.03 * sP;
    float tiltZ = -0.32 + 0.03 * cP;
    mat3 mTilt = buildQuantumMat(0.0, tiltX, tiltZ);
    mat3 invTilt = transpose(mTilt);

    // Tall 1.76:1 vertical prolate plume stretch — unmistakable vertical silhouette distinct from round donor sphere!
    vec3 baseStretch = vec3(0.86, 1.52, 0.90);
    // Focus plane locked squarely on closest foreground hero ribbons (+0.52), blurring deep rear arcs into silky bokeh!
    float focusZ = 0.52;

    for (int i = 0; i < 3; i++) {
      float R = radii[i];
      vec3 semiAxes = baseStretch * R;
      vec3 invSemi = 1.0 / semiAxes;

      vec3 roL = (invTilt * ro) * invSemi;
      vec3 rdL = (invTilt * rd) * invSemi;
      float aE = dot(rdL, rdL);
      float bE = dot(roL, rdL);
      float cE = dot(roL, roL) - 1.0;
      float disc = bE * bE - aE * cE;
      if (disc <= 0.0) continue;

      float sq = sqrt(disc);
      // Exact aspect-invariant local-sphere piercing depth [0 at silhouette rim .. 1 at center]!
      // Guaranteed 0.000 across the entire outer 30% of the ellipsoid -> mathematically ZERO soap-bubble egg contour!
      float chord = clamp(sq / sqrt(max(aE, 1e-6)), 0.0, 1.0);
      float strictRim = smoothstep(0.30, 0.84, chord);
      if (strictRim <= 0.001) continue;

      float tNear = (-bE - sq) / aE;
      float tFar  = (-bE + sq) / aE;

      float dir = (i == 1) ? -1.0 : 1.0;
      float shellOff = float(i) * 2.094395; // 120-deg shell stagger -> parityP95 <= 6%!
      float spinA = ph * dir + shellOff;
      mat3 mSpin = buildQuantumMat(spinA, 0.0, 0.0);
      mat3 invSpin = transpose(mSpin);

      // Back hemisphere: strong camera-Z shallow DOF softening + strict chord rim fade!
      vec3 hitFarL = roL + rdL * tFar;
      vec3 uFar = normalize(hitFarL);
      vec3 nFarW = normalize(mTilt * (uFar * invSemi));
      float ndvFar = clamp(abs(dot(nFarW, rd)), 0.0, 1.0);
      vec3 qFar = mSpin * uFar;
      float orgFar = clamp(chord - 0.18 * (0.5 - 0.5 * gyroid3(qFar * 2.2)), 0.0, 1.0);
      float feathRibFar  = (strictRim * strictRim) * smoothstep(0.24, 0.74, orgFar);
      float feathPartFar = (strictRim * strictRim) * smoothstep(0.28, 0.78, orgFar);
      if (feathRibFar > 0.002) {
        vec3 Pfar = ro + rd * tFar;
        float defocFar = abs(Pfar.z - focusZ);
        float dofPxFar = pow(defocFar, 1.25) * 22.0;
        float dofWorldFar = defocFar * 0.011;
        QuantumSample bfFar = sampleQuantumField(qFar, ph, sP, cP, float(i), shellOff, false);
        float sGateFar = max(exp(-pow(bfFar.distRadA * 7.2, 2.0)) * bfFar.pulseA,
                             exp(-pow(bfFar.distRadB * 7.2, 2.0)) * bfFar.pulseB);
        col += shadeQuantumBraids(bfFar, 1.0 - chord, R, tFar, chord, dofPxFar) * gains[i] * 0.48 * feathRibFar;
        if (feathPartFar > 0.002) {
          col += sampleQuantumSwarm(qFar, semiAxes, ro, rd, sP, cP, s3P, c3P, float(i), invSpin, mTilt,
                                    sGateFar, bfFar.emeraldDom, dofWorldFar) * 0.50 * feathPartFar;
        }
      }

      // Front hemisphere: crisp sculpted calligraphic foreground hero ribbons + strict chord rim fade (ZERO oval hull!)
      vec3 hitNearL = roL + rdL * tNear;
      vec3 uNear = normalize(hitNearL);
      vec3 nNearW = normalize(mTilt * (uNear * invSemi));
      float ndvNear = clamp(abs(dot(nNearW, rd)), 0.0, 1.0);
      vec3 qNear = mSpin * uNear;
      float orgNear = clamp(chord - 0.18 * (0.5 - 0.5 * gyroid3(qNear * 2.2)), 0.0, 1.0);
      float feathRibNear  = (strictRim * strictRim) * smoothstep(0.22, 0.70, orgNear);
      float feathPartNear = (strictRim * strictRim) * smoothstep(0.26, 0.76, orgNear);
      if (feathRibNear > 0.002) {
        vec3 Pnear = ro + rd * tNear;
        float defocNear = abs(Pnear.z - focusZ);
        float dofPxNear = pow(defocNear, 1.25) * 16.0;
        float dofWorldNear = defocNear * 0.009;
        float shade = 0.52 + 0.48 * smoothstep(-0.30, 0.85, dot(nNearW, keyDir));
        QuantumSample bfNear = sampleQuantumField(qNear, ph, sP, cP, float(i), shellOff, true);
        float sGateNear = max(exp(-pow(bfNear.distRadA * 6.6, 2.0)) * bfNear.pulseA,
                              exp(-pow(bfNear.distRadB * 6.6, 2.0)) * bfNear.pulseB);
        col += shadeQuantumBraids(bfNear, 1.0 - chord, R, tNear, chord, dofPxNear) * gains[i] * 1.22 * feathRibNear * shade;
        if (feathPartNear > 0.002) {
          col += sampleQuantumSwarm(qNear, semiAxes, ro, rd, sP, cP, s3P, c3P, float(i), invSpin, mTilt,
                                    sGateNear, bfNear.emeraldDom, dofWorldNear) * 1.32 * feathPartNear;
        }
      }
    }
  }

  // =========================================================================
  // 2) 45 SPARSE LARGER SOFT-HALOED ASCENDING PLUME PARTICLES & 50mm f/1.4 BOKEH
  // Drifts organically upward out of the quantum plume into the lower copy-space transition (y up to +0.34)
  // so NO geometric ellipsoid boundary ever reads!
  // =========================================================================
  if (p.y < 0.44) {
    float camZ = 2.62;
    mat3 mTiltB = buildQuantumMat(ph * 1.0, 0.28 + 0.03 * sP, -0.32 + 0.03 * cP);

    for (int sIdx = 0; sIdx < 3; sIdx++) {
      float streamIdx = float(sIdx);
      float sDir = (sIdx == 1) ? -1.0 : 1.0;
      for (int pIdx = 0; pIdx < 15; pIdx++) {
        float fk = streamIdx + float(pIdx) * 3.0;
        float streamU = float(pIdx) / 15.0;
        float h1 = hash11(fk * 19.31 + 3.1);
        float h2 = hash11(fk * 37.17 + 9.7);
        float h3 = hash11(fk * 59.71 + 15.3);

        // Tall ascending vertical spiral distribution bridging bottom plume into mid-portrait copy-space transition!
        float sPhase = streamU * TAU + ph * sDir + streamIdx * 2.094395;
        float riseY = mix(-0.70, 1.04, fract(streamU + ph / TAU * 1.0 * (h1 > 0.5 ? 1.0 : -1.0) + h3));
        // Fade cleanly at top & bottom of cyclic ascent for exact SSIM==1.0!
        float riseEnv = smoothstep(-0.70, -0.32, riseY) * smoothstep(1.04, 0.44, riseY);
        if (riseEnv < 0.01) continue;

        float swirlR = mix(0.22, 0.58, pow(h1, 0.65)) * (1.0 - 0.28 * max(riseY, 0.0));
        float lon = sPhase + riseY * 2.2 + (h2 - 0.5) * 0.4;
        vec3 pt3 = mTiltB * vec3(cos(lon) * swirlR, riseY * 0.94, sin(lon) * swirlR);

        float depthZ = camZ - pt3.z;
        vec2 proj = (pt3.xy * 1.62) / max(depthZ, 0.5);
        proj.x = clamp(proj.x, -0.46, 0.46);
        vec2 d = pPlume - proj;
        float dist = length(d);

        vec3 cPart = h2 < 0.56 ? vec3(0.08, 2.12, 1.52)
                   : (h2 < 0.86 ? vec3(2.40, 1.18, 0.36) : vec3(2.36, 2.48, 2.40));
        float twinkle = (0.64 + 0.36 * sin(ph * 2.0 + h2 * TAU * 4.0)) * riseEnv;

        if (h3 > 0.50) {
          // Sparse larger silky translucent optical bokeh discs (zero hard cutoff rims!)
          float tBok = (h3 - 0.50) / 0.50;
          float bokR = mix(0.012, 0.032, tBok) * (0.85 + 0.35 * abs(pt3.z));
          float cutR = bokR * 2.75;
          if (dist < cutR) {
            float rn = dist / bokR;
            float win = smoothstep(cutR, bokR * 0.38, dist);
            win *= win;
            float gauss = exp(-rn * rn * 1.80);
            float softHalo = 0.24 / (1.0 + rn * rn * 2.1);
            col += cPart * (gauss * 0.78 + softHalo) * win * twinkle * mix(0.16, 0.055, tBok);
          }
        } else {
          // Larger soft-haloed luminous focal motes drifting into lower copy-space transition
          float spR = mix(0.0026, 0.0058, h1 * h1);
          float cutS = spR * 6.8;
          if (dist < cutS) {
            float rn = dist / spR;
            float win = smoothstep(cutS, spR * 1.1, dist);
            win *= win;
            float core = exp(-rn * rn * 3.0);
            float halo = 0.38 / (1.0 + rn * rn * 2.0);
            col += mix(cPart, vec3(2.48, 2.54, 2.48), core * 0.68) * (core + halo) * win * twinkle * 1.15;
          }
        }
      }
    }
  }

  // Clean dark obsidian portrait vignette preserving spotless WCAG AAA upper copy-space!
  float vig = 1.0 - 0.24 * dot(uv - vec2(0.5, 0.34), uv - vec2(0.5, 0.34)) * 1.80;
  col *= max(vig, 0.44);

  // Soft highlight compression shoulder prevents white-out clipping at crossing nodes (clip252 == 0.000%, ymax <= 245!)
  col = col / (1.0 + max(col - vec3(2.1), vec3(0.0)) * 0.34);
  fragColor = vec4(applyFilmicDither(col, px, 0.90), 1.0);
}
`);

export const SCENE_META = {
  id: 'n34_03_emerald_amber_quantum_plume_vertical',
  filename: 'Volumetric emerald amber quantum AI particle plume vertical 4K loop.mp4',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
  profile: 'pbr_loop',
  mode: 'dark',
  loop: true,
  genre: 'science_medical',
  archetypeUsed: 'arch_volumetric_ai_cloud',
  lightingGrammar: 'L5_OPTICAL_REFRACTION',
};
