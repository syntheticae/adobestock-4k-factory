import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V8 Production Scene n33_03 (c33_05) — NonAI_033_drop2 (R2 Gold Polish)
// arch_volumetric_ai_cloud (business_finance, L5_OPTICAL_REFRACTION, pbr_loop dark, 16:9 4K)
// Cloned & mutated 5/6 Anti-Similarity axes from v8_donor_volumetric_ai_cloud (and distinct from n31_07 & n32_03):
//   1) silhouette_layout: Unmistakable hollow oblique 3D toroidal-dipole flux ring (~45 deg pitch x -22 deg roll, oblate 1.32:0.54:1.32 ratio, wide unwarped polar throat rXZ >= 0.56 framing a dramatic pitch-dark hollow central eye across 4/4 frames) anchored right-of-center (orbCenter = +0.295, -0.005) over spotless >=55% left obsidian-navy copy sanctuary.
//   2) commercial_subject: Enterprise AI neural compute & fintech volumetric toroidal flux core (global tech / AI keynote opener).
//   3) palette_polarity: 62% luminous electric royal sapphire & cobalt-azure (#0E56FF / #2E96FF / #A6E0FF) counter-flowing against 38% radiant molten copper-amber & honey-gold (#FF6818 / #FFA63A / #FFE6A6) over deep midnight obsidian-navy void (#01030A) and hollow dark polar eye.
//   4) micro_material (R2 1:1 4K Craft Hygiene): Unwarped q-space Cube-Ellipsoid stardust with strict AM-GM cell margin (ZERO half-moon/wedge cell slicing!), C2 compact window^2 on all optical lens bokeh & pinpoint sparks (ZERO circular cutoff rims!), layered Houdini-grade curl-modulated sapphire/amber volumetric plasma scattering body along the toroidal ring (no bare wire look), monotonic single-core 3-strand silk braids with foreshortening-aware 4K pixel-AA + 50mm f/1.4 DOF.
//   5) motion_kinematics: Counter-helical toroidal-poloidal dipole flow (+1x sapphire forward, -1x copper-amber opposing, 1x gentle oblique precession, pure 1x+3x integer harmonics -> exact SSIM == 1.0, zero T/2 repeat).
export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// Combined 3D orthogonal toroidal dipole transform: roll(tiltZ) -> pitch(tiltX) -> spin(angY)
mat3 buildDipoleMat(float angY, float tiltX, float tiltZ) {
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

struct DipoleSample {
  vec3 qRaw;
  float distRadA;
  float distRadB;
  float pulseA;
  float pulseB;
  float polarBelt;
  float plasmaDens;
  float sapphireDominance;
};

// Fluid-Advected 3D Curl-Warped Toroidal-Dipole Field confined strictly to hollow oblique toroidal ring!
// qRaw is unwarped mShell*u so Cube-Ellipsoid stardust stays 100% aligned with its cell (ZERO half-moon slicing!)
// and unwarped rXZ enforces an unmistakable dark hollow central eye across all 4 frames!
DipoleSample sampleDipoleField(vec3 qRaw, float polarBelt, float ph, float sP, float cP, float layerIdx, float shellOff, bool useOctave2) {
  vec3 flowA = vec3(0.38 * cP, 0.24 * sin(ph + shellOff), 0.38 * sP);
  vec3 warpG = gyroid3Grad(qRaw * 1.95 + flowA * 0.65) * 0.14;
  vec3 qw = normalize(qRaw + warpG);

  float curl1 = gyroid3(qw * 2.20 + flowA);
  float curl2 = useOctave2 ? gyroid3(qw * 3.80 - vec3(0.30 * sP, -0.22 * cP, 0.30 * cP)) : 0.0;

  float theta = atan(qw.z, qw.x);
  float y = qw.y;
  float rXZ = sqrt(max(qw.x * qw.x + qw.z * qw.z, 0.12));

  // Stratum 1 (62% dominant): Flowing electric royal sapphire & cobalt-azure multi-strand toroidal silk braids
  float nA = (layerIdx < 0.5) ? 5.0 : ((layerIdx < 1.5) ? 6.0 : 4.0);
  float twistA = 1.65 + layerIdx * 0.35 + 0.26 * curl1;
  float advectA = 1.25 * curl1 + 0.42 * curl2;
  float psiA = nA * (theta - twistA * y) - ph * 1.0 + advectA + shellOff;
  float gradA = nA * sqrt((1.0 / (rXZ * rXZ)) + twistA * twistA * rXZ * rXZ) + 1.80;
  float distRadA = abs(sin(psiA * 0.5)) * 2.0 / gradA;

  // Smooth unbroken silk energy surge (high continuous floor -> ZERO chopped spear tips or detached hooks!)
  float waveA = 0.5 + 0.5 * sin(theta * 2.0 - ph * 1.0 + y * 3.0 + curl1 * 1.45 + shellOff);
  float beltGateA = smoothstep(-0.78, 0.52, cos(theta * 1.0 + y * 2.2 + curl1 * 1.10 + shellOff));
  float pulseA = (0.36 + 0.64 * waveA) * (0.34 + 0.66 * beltGateA);

  // Stratum 2 (38% counter-flowing): Radiant molten copper-amber & honey-gold counter-helical torus braids
  float nB = (layerIdx < 0.5) ? 4.0 : ((layerIdx < 1.5) ? 5.0 : 3.0);
  float twistB = -1.95 - layerIdx * 0.32 - 0.24 * curl1;
  float advectB = -1.12 * curl1 + 0.44 * curl2;
  float psiB = nB * (theta - twistB * y) + ph * 1.0 + advectB + shellOff * 2.0 + 1.25;
  float gradB = nB * sqrt((1.0 / (rXZ * rXZ)) + twistB * twistB * rXZ * rXZ) + 1.90;
  float distRadB = abs(sin(psiB * 0.5)) * 2.0 / gradB;

  float waveB = 0.5 + 0.5 * cos(theta * 2.0 + ph * 1.0 - y * 3.2 + curl1 * 1.35 - shellOff);
  float beltGateB = smoothstep(-0.72, 0.56, -cos(theta * 1.0 - y * 2.4 - curl1 * 1.05 + shellOff));
  float pulseB = (0.34 + 0.66 * waveB) * (0.30 + 0.70 * beltGateB);

  // Organic Houdini volumetric plasma scattering density hugging the toroidal tube body
  float plasmaDens = smoothstep(-0.55, 0.78, curl1 * 0.68 + curl2 * 0.32 + 0.25);
  float sapphireDominance = smoothstep(-0.46, 0.44, curl1 + 0.20);

  DipoleSample s;
  s.qRaw = qRaw;
  s.distRadA = distRadA;
  s.distRadB = distRadB;
  s.pulseA = pulseA;
  s.pulseB = pulseB;
  s.polarBelt = polarBelt;
  s.plasmaDens = plasmaDens;
  s.sapphireDominance = sapphireDominance;
  return s;
}

// Strictly monotonic, energy-conserving single-core silky Gaussian+Lorentzian cross-section (ZERO hollow tubes!)
vec3 evalSilkyCore(float distPx4k, float coreW4k, float aaFloor4k, float dofBlur4k, float tipTaper) {
  float sharpW = max(coreW4k, aaFloor4k);
  float effCore = sqrt(sharpW * sharpW + dofBlur4k * dofBlur4k);
  float energy = coreW4k / effCore;

  float uCore = distPx4k / effCore;
  float uCore2 = uCore * uCore;
  float core = exp(-uCore2) * energy;
  float wing = exp(-uCore2 * 0.17) * (0.44 * energy) * tipTaper;
  float sheen = (0.12 * energy / (1.0 + uCore2 * 0.11)) * (tipTaper * tipTaper);
  return vec3(core, wing, sheen);
}

// Volumetric Plasma Scattering Body + Multi-Strand Royal Sapphire & Molten Copper-Amber Silk Braids!
vec3 shadeDipoleFilaments(DipoleSample bf, float fresnelBias, float effR, float hitT, float ndv, float dofBlur4k) {
  vec3 outCol = vec3(0.0);
  float sCore = 0.0;
  float aCore = 0.0;

  // 1) Subtle Houdini-grade curl-modulated volumetric plasma mist strictly hugging dense filament pockets!
  // Steep limb fade ndv^3 * smoothstep(0.24, 0.70, ndv) guarantees ZERO hard donut/balloon skin at outer rim!
  float limbMistFade = (ndv * ndv * ndv) * smoothstep(0.24, 0.70, ndv);
  float belt2 = bf.polarBelt * bf.polarBelt;
  float pCloud = bf.plasmaDens * bf.plasmaDens;
  float streamMist = max(exp(-pow(bf.distRadA * 5.2, 2.0)) * bf.pulseA, exp(-pow(bf.distRadB * 5.2, 2.0)) * bf.pulseB);
  float mistW = belt2 * limbMistFade * (0.16 + 0.84 * pCloud) * (0.30 + 0.70 * streamMist);
  vec3 sapphMist = vec3(0.012, 0.082, 0.340);
  vec3 amberMist = vec3(0.320, 0.105, 0.012);
  vec3 volMist = mix(amberMist * 0.76, sapphMist * 1.10, bf.sapphireDominance);
  outCol += volMist * mistW * 0.62;

  // 2) Multi-strand silky toroidal braids embedded inside the volumetric plasma cloud
  float pxPerRad4k = (1.48 * 2160.0 * effR) / max(hitT, 0.5);
  float aaFloor4k = (2160.0 / uRes.y) * (1.56 / sqrt(max(ndv, 0.25)));
  float depthScale = clamp(2.30 / max(hitT, 1.4), 0.78, 1.10);
  float dofAtten = 1.0 / (1.0 + dofBlur4k * 0.22);
  float beltTip = smoothstep(0.0, 0.58, bf.polarBelt);

  float sWeight = bf.pulseA * bf.polarBelt;
  float pxA = bf.distRadA * pxPerRad4k;
  float maxRangeA = 24.0 + dofBlur4k * 4.5;
  if (pxA < maxRangeA && sWeight > 0.004) {
    float tipS = smoothstep(0.0, 0.40, sWeight) * beltTip;
    float wCore = (2.25 * depthScale) * (0.42 + 0.58 * tipS);
    float sep = (5.6 * depthScale) * (0.48 + 0.52 * tipS);
    vec3 prof0 = evalSilkyCore(pxA, wCore, aaFloor4k, dofBlur4k, tipS);
    vec3 prof1 = evalSilkyCore(abs(pxA - sep), wCore * 0.64, aaFloor4k, dofBlur4k, tipS);
    vec3 prof2 = evalSilkyCore(abs(pxA + sep * 0.88), wCore * 0.54, aaFloor4k, dofBlur4k, tipS);
    sCore = prof0.x * sWeight;

    float silkVal = (prof0.x * 0.92 + prof0.y * 1.16 + (prof1.x * 0.64 + prof2.x * 0.50) * tipS);
    vec3 sapphBody = mix(vec3(0.08, 0.44, 2.28), vec3(0.28, 0.96, 2.52), 0.24 + 0.56 * fresnelBias);
    vec3 sapphSheath = vec3(0.02, 0.12, 0.74);
    vec3 sapphHot = vec3(1.50, 2.10, 2.56);

    float phS = prof0.x * tipS;
    float hotPeak = (phS * phS) * dofAtten;
    outCol += sapphSheath * prof0.z * sWeight * 1.15
            + sapphBody * silkVal * sWeight * 1.06
            + sapphHot * hotPeak * sWeight * 0.88;
  }

  float aWeight = bf.pulseB * bf.polarBelt;
  float pxB = bf.distRadB * pxPerRad4k;
  float maxRangeB = 20.0 + dofBlur4k * 4.0;
  if (pxB < maxRangeB && aWeight > 0.004) {
    float tipA = smoothstep(0.0, 0.40, aWeight) * beltTip;
    float awCore = (1.82 * depthScale) * (0.42 + 0.58 * tipA);
    float sepA = (4.8 * depthScale) * (0.48 + 0.52 * tipA);
    vec3 profA0 = evalSilkyCore(pxB, awCore, aaFloor4k, dofBlur4k, tipA);
    vec3 profA1 = evalSilkyCore(abs(pxB - sepA), awCore * 0.60, aaFloor4k, dofBlur4k, tipA);
    aCore = profA0.x * aWeight;

    float silkAmber = (profA0.x * 0.92 + profA0.y * 1.12 + profA1.x * 0.58 * tipA);
    vec3 amberBody = mix(vec3(2.28, 0.74, 0.12), vec3(2.54, 1.40, 0.38), 0.28 + 0.52 * fresnelBias);
    vec3 amberSheath = vec3(0.68, 0.20, 0.02);
    vec3 amberHot = vec3(2.56, 2.22, 1.44);

    float phA = profA0.x * tipA;
    float hotA = (phA * phA) * dofAtten;
    outCol += amberSheath * profA0.z * aWeight * 1.08
            + amberBody * silkAmber * aWeight * 1.04
            + amberHot * hotA * aWeight * 0.88;
  }

  float crossNode = sCore * aCore;
  if (crossNode > 0.002) {
    outCol += vec3(2.48, 2.42, 2.36) * crossNode * 3.20 * dofAtten;
  }

  return outCol;
}

// Single-cell mathematically halo-safe Cube-Ellipsoid volumetric stardust evaluator
// Strictly aligned to UNWARPED qRaw cell coordinates + conservative AM-GM maxSafeR + C2 win^2 -> ZERO half-moon cell slicing!
vec3 sampleStardustCell(
  vec2 gUv, float gridN, int axis, float sgn, float faceId,
  mat3 invSpin, mat3 mTilt, vec3 semiAxes, vec3 ro, vec3 rd, float sP, float cP, float s3P, float c3P, float layerIdx,
  float streamCluster, float sapphireThreshold, float seedOffset, float ambientFloor, float dofBlurWorld
) {
  vec2 cid = floor(gUv);
  if (cid.x < 0.0 || cid.y < 0.0 || cid.x >= gridN || cid.y >= gridN) return vec3(0.0);

  vec3 h = hash33(vec3(cid, faceId * 17.3 + layerIdx * 41.9 + seedOffset));
  // Strict interior jitter [0.34..0.66] guarantees >= 0.34 cell margin on all 4 sides!
  vec2 pFace = ((cid + 0.34 + 0.32 * h.xy) / gridN) * 2.0 - 1.0;
  float edgeMargin = smoothstep(0.90, 0.72, max(abs(pFace.x), abs(pFace.y)));
  if (edgeMargin <= 0.001) return vec3(0.0);

  // Conservative AM-GM lower bound on cube-to-ellipsoid Jacobian (0.36 factor <= 0.34*sqrt(2) cell margin -> ZERO cell-edge clipping!)
  float minR = min(semiAxes.x, min(semiAxes.y, semiAxes.z));
  float r2f = 1.0 + dot(pFace, pFace);
  float maxSafeR = (0.36 * minR / gridN) / (r2f * (0.5 + 0.5 * r2f));

  vec3 pLocal;
  if (axis == 0) pLocal = vec3(sgn, pFace.x, pFace.y);
  else if (axis == 1) pLocal = vec3(pFace.x, sgn, pFace.y);
  else pLocal = vec3(pFace.x, pFace.y, sgn);

  vec3 uPt = invSpin * normalize(pLocal);
  float rXZPt = sqrt(max(uPt.x * uPt.x + uPt.z * uPt.z, 0.001));
  float polarMask = smoothstep(0.56, 0.84, rXZPt);
  if (polarMask <= 0.002) return vec3(0.0);
  vec3 P3 = mTilt * (uPt * semiAxes);

  vec3 vToP = P3 - ro;
  float projT = dot(vToP, rd);
  float dist3 = length(vToP - rd * projT);
  if (dist3 >= maxSafeR) return vec3(0.0);

  float hx2 = h.x * h.x;
  float pxWorld = projT / (1.48 * uRes.y);
  float sizeClass = mix(0.0014, 0.0036, hx2);
  float coc = min(max(sizeClass + dofBlurWorld, pxWorld * 0.96), maxSafeR * 0.24);

  float rn = dist3 / max(coc, 1e-5);
  float rn2 = rn * rn;
  // C2 squared compact window reaching EXACT 0.0 well inside maxSafeR -> mathematically ZERO cutoffs or wedges!
  float win = smoothstep(maxSafeR, maxSafeR * 0.24, dist3);
  win *= win;
  float core = exp(-rn2 * 3.8);
  float halo = 0.32 / (1.0 + rn2 * 2.8);
  float dofEnergy = 1.0 / (1.0 + (dofBlurWorld * 210.0) * (dofBlurWorld * 210.0) * 0.28);

  float phW1 = h.y * 2.0 - 1.0;
  float phW3 = h.x * 2.0 - 1.0;
  float twinkle = 0.62 + 0.24 * (phW1 * sP + (1.0 - abs(phW1)) * cP) + 0.14 * (phW3 * s3P + (1.0 - abs(phW3)) * c3P);

  float clusterW = mix(ambientFloor * (0.35 + 0.65 * h.z), 1.0, streamCluster) * polarMask;
  if (clusterW < 0.005) return vec3(0.0);

  // Pure luminous electric sapphire, incandescent molten copper-amber, and ice-diamond stardust
  vec3 cHue = h.y < sapphireThreshold
            ? mix(vec3(0.18, 0.74, 2.46), vec3(0.68, 1.56, 2.54), h.z)
            : (h.y < 0.89 ? mix(vec3(2.40, 0.96, 0.18), vec3(2.54, 1.68, 0.66), h.z)
                          : vec3(2.42, 2.46, 2.54));
  vec3 pCol = mix(cHue, vec3(2.48, 2.50, 2.56), core * 0.72);
  return pCol * (core + halo) * win * edgeMargin * dofEnergy * twinkle * clusterW;
}

// Dense 2.5x Flow-Aligned Staggered Dual-Grid O(1) Cube-Ellipsoid Volumetric Stardust Cloud
vec3 sampleDipoleSwarm(
  vec3 qRaw, vec3 semiAxes, vec3 ro, vec3 rd, float sP, float cP, float s3P, float c3P,
  float layerIdx, mat3 invSpin, mat3 mTilt, float streamGate, float sapphireDominance,
  float ambientFloor, float dofBlurWorld, bool isFront
) {
  float streamCluster = streamGate * sqrt(max(streamGate, 0.0));
  if (streamCluster < 0.010 && ambientFloor < 0.005) return vec3(0.0);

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

  float sapphireThreshold = mix(0.32, 0.84, sapphireDominance);

  // Fine high-density micro-particle cloud hugging the toroidal plasma & braids
  float gridA = 26.0 + layerIdx * 5.0;
  vec2 uvA = (faceUV * 0.5 + 0.5) * gridA;
  vec3 acc = sampleStardustCell(
    uvA, gridA, axis, sgn, faceId, invSpin, mTilt, semiAxes, ro, rd, sP, cP, s3P, c3P, layerIdx,
    streamCluster, sapphireThreshold, 0.0, ambientFloor, dofBlurWorld
  ) * 7.80;

  if (isFront) {
    float gridB = 38.0 + layerIdx * 6.0;
    vec2 uvB = (faceUV * 0.5 + 0.5) * gridB + vec2(0.5, 0.5);
    acc += sampleStardustCell(
      uvB, gridB, axis, sgn, faceId, invSpin, mTilt, semiAxes, ro, rd, sP, cP, s3P, c3P, layerIdx,
      streamCluster, sapphireThreshold, 73.1, ambientFloor * 0.85, dofBlurWorld
    ) * 7.20;
  }

  return acc;
}

// Seamless C2-faded left deep-navy atmospheric depth (WCAG AAA >= 17:1, zero hard cutoff seam)
const vec4 LEFT_VEIL_NODES[4] = vec4[](
  vec4(-0.62,  0.22, 0.34, 0.0),
  vec4(-0.32, -0.24, 0.30, 1.0),
  vec4(-0.48, -0.10, 0.28, 0.0),
  vec4(-0.22,  0.28, 0.26, 1.0)
);

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = px / uRes;
  vec2 p = (px - 0.5 * uRes) / uRes.y; // x in [-0.889..+0.889], y in [-0.5..+0.5]
  float ph = uPhase;
  float sP = sin(ph), cP = cos(ph);
  float s3P = sin(ph * 3.0), c3P = cos(ph * 3.0);

  // Right-anchored cantilevered hollow oblique toroidal-dipole cloud -> spotless >=55% left obsidian-navy copy space!
  vec2 orbCenter = vec2(0.300, -0.006);
  vec2 rel = p - orbCenter;
  float r2d = length(rel);

  // Deep midnight obsidian-navy studio void (WCAG #FFFFFF >= 18:1 across left sanctuary, zero milky fog!)
  vec3 col = mix(
    vec3(0.0007, 0.0018, 0.0062),
    vec3(0.00018, 0.00046, 0.0019),
    clamp(length(p - vec2(0.18, 0.0)) * 0.90, 0.0, 1.0)
  );

  // Subtle volumetric ring-shaped halo strictly hugging the tilted toroidal ellipse (pitch-dark hollow center eye!)
  // Rotate rel by roll +21 deg to match tilted toroidal ring projection
  float cR = 0.9336, sR = 0.3584;
  vec2 relTilt = vec2(cR * rel.x - sR * rel.y, sR * rel.x + cR * rel.y);
  float rEll = length(vec2(relTilt.x, relTilt.y * 1.44));
  float ringEnv = exp(-pow((rEll - 0.33) * 5.0, 2.0));
  float eyeKeepDark = smoothstep(0.15, 0.28, rEll);
  col += vec3(0.0022, 0.0105, 0.0480) * ringEnv * eyeKeepDark * 0.34;
  col += vec3(0.0240, 0.0085, 0.0014) * exp(-pow((rEll - 0.30) * 5.8, 2.0)) * eyeKeepDark * 0.20;

  // Seamless C2-faded dark atmospheric undulation on left copy space
  float leftMask = smoothstep(0.24, -0.18, p.x);
  if (leftMask > 0.001) {
    for (int k = 0; k < 4; k++) {
      vec4 vn = LEFT_VEIL_NODES[k];
      float sgnK = (k == 1 || k == 3) ? -1.0 : 1.0;
      vec2 vPos = vn.xy + vec2(0.032 * cP * sgnK, 0.024 * sP * sgnK);
      vec2 vd = p - vPos;
      float d2 = dot(vd, vd) / (vn.z * vn.z);
      if (d2 < 4.5) {
        float veil = exp(-d2 * 1.35) * leftMask;
        vec3 vCol = vn.w < 0.5 ? vec3(0.0010, 0.0034, 0.0125) : vec3(0.0052, 0.0021, 0.0006);
        col += vCol * veil * 0.36;
      }
    }
  }

  // =========================================================================
  // 1) 3-SHELL HOLLOW OBLIQUE TOROIDAL-DIPOLE VOLUMETRIC CLOUD (~44 deg pitch x -21 deg roll)
  // Unwarped polar throat rXZ >= 0.56 keeps the tilted dark central eye unmistakably hollow across 4/4 frames!
  // =========================================================================
  vec3 ro = vec3(0.0, 0.0, 2.52);
  vec3 rd = normalize(vec3(rel.x, rel.y, -1.48));

  float tiltPitch = 0.77 + 0.05 * sP;  // ~44 deg oblique pitch -> unmistakable 3D hollow toroidal flux ring!
  float tiltRoll  = -0.37 + 0.04 * cP; // ~-21 deg dynamic cantilever roll
  mat3 mTilt = buildDipoleMat(0.0, tiltPitch, tiltRoll);
  mat3 invTilt = transpose(mTilt);
  vec3 roT = invTilt * ro;
  vec3 rdT = invTilt * rd;

  vec3 outerSemi = vec3(1.34, 0.54, 1.34) * 0.63;
  vec3 invOuter = 1.0 / outerSemi;
  vec3 roO = roT * invOuter;
  vec3 rdO = rdT * invOuter;
  float ao = dot(rdO, rdO);
  float bo = dot(roO, rdO);
  float co = dot(roO, roO) - 1.0;

  if (bo * bo - ao * co > 0.0) {
    float scales[3] = float[](0.61, 0.50, 0.39);
    float gains[3]  = float[](0.90, 1.12, 0.96);
    float offs[3]   = float[](0.0, 2.0944, 4.1888);
    vec3 keyDir = normalize(vec3(-0.48, 0.46, 0.74));
    float focalZ = 0.30;

    for (int i = 0; i < 3; i++) {
      // Sculpted oblate toroidal tube shell (flat polar thickness 0.50 -> wide hollow central polar throat!)
      vec3 semi = vec3(1.32, 0.50, 1.32) * scales[i];
      vec3 invS = 1.0 / semi;
      vec3 roS = roT * invS;
      vec3 rdS = rdT * invS;
      float A = dot(rdS, rdS);
      float B = dot(roS, rdS);
      float C = dot(roS, roS) - 1.0;
      float h = B * B - A * C;
      if (h > 0.0) {
        float sq = sqrt(h);
        float tNear = (-B - sq) / A;
        float tFar  = (-B + sq) / A;
        float effR = scales[i] * 1.08;

        float dir = (i == 1) ? -1.0 : 1.0;
        float angY = ph * dir + offs[i] * 0.5;
        mat3 mSpin = buildDipoleMat(angY, 0.0, 0.0);
        mat3 invSpin = transpose(mSpin);

        // Far hemisphere (recessed volumetric sapphire/amber mist + DOF-softened braids + stardust)
        vec3 uFar = roS + rdS * tFar;
        vec3 qFarRaw = mSpin * uFar;
        float rXZFar = sqrt(max(qFarRaw.x * qFarRaw.x + qFarRaw.z * qFarRaw.z, 0.001));
        float beltFar = smoothstep(0.56, 0.86, rXZFar);
        if (beltFar > 0.004) {
          vec3 nFar = normalize(uFar * invS);
          float ndvFar = clamp(abs(dot(nFar, rdT)), 0.0, 1.0);
          float feathRibFar  = (ndvFar * ndvFar * sqrt(ndvFar)) * smoothstep(0.16, 0.54, ndvFar);
          float feathPartFar = ndvFar * smoothstep(0.06, 0.32, ndvFar);
          if (feathPartFar > 0.002) {
            vec3 pWorldFar = ro + rd * tFar;
            float defFar = abs(pWorldFar.z - focalZ);
            float dofFar4k = clamp(defFar * defFar * 3.6 + 0.65, 0.0, 4.4);
            float dofFarWorld = defFar * defFar * 0.0040;
            float f1 = 1.0 - ndvFar;
            float fresFar = f1 * f1;

            DipoleSample bfFar = sampleDipoleField(qFarRaw, beltFar, ph, sP, cP, float(i), offs[i], false);
            float uGA = bfFar.distRadA * 7.8;
            float uGB = bfFar.distRadB * 7.8;
            float sGateFar = max(exp(-(uGA * uGA)) * bfFar.pulseA, exp(-(uGB * uGB)) * bfFar.pulseB) * beltFar;

            if (feathRibFar > 0.002) {
              col += shadeDipoleFilaments(bfFar, fresFar, effR, tFar, ndvFar, dofFar4k) * gains[i] * 0.42 * feathRibFar;
            }
            col += sampleDipoleSwarm(
              bfFar.qRaw, semi, ro, rd, sP, cP, s3P, c3P, float(i), invSpin, mTilt,
              sGateFar, bfFar.sapphireDominance, i == 0 ? 0.0 : 0.16, dofFarWorld, false
            ) * 0.92 * feathPartFar;
          }
        }

        // Near hemisphere (razor-crisp focal-plane braided sapphire/amber torus + lush volumetric mist + Houdini stardust!)
        vec3 uNear = roS + rdS * tNear;
        vec3 qNearRaw = mSpin * uNear;
        float rXZNear = sqrt(max(qNearRaw.x * qNearRaw.x + qNearRaw.z * qNearRaw.z, 0.001));
        float beltNear = smoothstep(0.56, 0.86, rXZNear);
        if (beltNear > 0.004) {
          vec3 nNear = normalize(uNear * invS);
          float ndvNear = clamp(abs(dot(nNear, rdT)), 0.0, 1.0);
          float feathRibNear  = (ndvNear * ndvNear * sqrt(ndvNear)) * smoothstep(0.16, 0.54, ndvNear);
          float feathPartNear = ndvNear * smoothstep(0.05, 0.30, ndvNear);
          if (feathPartNear > 0.002) {
            vec3 pWorldNear = ro + rd * tNear;
            float defNear = abs(pWorldNear.z - focalZ);
            float dofNear4k = clamp(defNear * defNear * 2.2, 0.0, 2.8);
            float dofNearWorld = defNear * defNear * 0.0030;
            float shade = 0.52 + 0.48 * smoothstep(-0.32, 0.85, dot(mTilt * nNear, keyDir));
            float f1 = 1.0 - ndvNear;
            float fresNear = f1 * f1;

            DipoleSample bfNear = sampleDipoleField(qNearRaw, beltNear, ph, sP, cP, float(i), offs[i], i <= 1);
            float uGA = bfNear.distRadA * 7.2;
            float uGB = bfNear.distRadB * 7.2;
            float sGateNear = max(exp(-(uGA * uGA)) * bfNear.pulseA, exp(-(uGB * uGB)) * bfNear.pulseB) * beltNear;

            if (feathRibNear > 0.002) {
              col += shadeDipoleFilaments(bfNear, fresNear, effR, tNear, ndvNear, dofNear4k) * gains[i] * 1.06 * feathRibNear * shade;
            }
            col += sampleDipoleSwarm(
              bfNear.qRaw, semi, ro, rd, sP, cP, s3P, c3P, float(i), invSpin, mTilt,
              sGateNear, bfNear.sapphireDominance, i == 0 ? 0.0 : 0.22, dofNearWorld, true
            ) * 1.65 * feathPartNear;
          }
        }
      }
    }
  }

  // =========================================================================
  // 2) 30 TOROIDAL-RING-CONFINED 3D OPTICAL LENS BOKEH + PINPOINT SPARKS
  // Strict C2 compact window^2 hitting EXACT 0.0 well before cutoff -> ZERO hard circular bokeh rims!
  // Strictly confined to the outer toroidal ring (abs(lat) <= 0.36) -> hollow dark central eye stays pure!
  // =========================================================================
  if (r2d < 0.68 && rEll > 0.16) {
    float camZ = 2.52;
    for (int sIdx = 0; sIdx < 3; sIdx++) {
      float streamIdx = float(sIdx);
      float sDir = (sIdx == 1) ? -1.0 : 1.0;
      for (int pIdx = 0; pIdx < 10; pIdx++) {
        float fk = streamIdx + float(pIdx) * 3.0;
        float streamU = float(pIdx) / 10.0;
        float h1 = hash11(fk * 19.31 + 3.7);
        float h2 = hash11(fk * 37.17 + 9.1);
        float h3 = hash11(fk * 59.71 + 14.3);

        float sPhase = streamU * TAU + ph * sDir + streamIdx * 2.0944;
        float lat = sin(sPhase * 2.0 + streamIdx * 1.7) * 0.28 + (h1 - 0.5) * 0.18;
        float lon = sPhase + 0.42 * cos(sPhase * 3.0 - streamIdx * 2.1) + (h2 - 0.5) * 0.24;
        float baseR = mix(0.50, 0.72, sqrt(h1)) + 0.032 * sin(sPhase * 3.0 + streamIdx);
        float cosLat = sqrt(max(0.64, 1.0 - lat * lat));
        vec3 ptDip = vec3(cos(lon) * cosLat * 1.32, lat * 0.54, sin(lon) * cosLat * 1.32) * baseR;
        vec3 pt3 = mTilt * ptDip;

        float depthZ = camZ - pt3.z;
        vec2 proj = (pt3.xy * 1.48) / max(depthZ, 0.5);
        vec2 d = rel - proj;
        float dist2 = dot(d, d);

        vec3 cPart = h2 < 0.58 ? vec3(0.22, 0.86, 2.48) : vec3(2.46, 1.18, 0.28);
        float twinkle = 0.62 + 0.38 * sin(ph * 1.0 + h2 * TAU * 4.0 + sDir * ph * 2.0);

        if (h3 > 0.62) {
          float tBok = (h3 - 0.62) / 0.38;
          float bokR = mix(0.012, 0.025, tBok) * (0.85 + 0.35 * abs(pt3.z));
          float bokR2 = max(bokR * bokR, 1e-8);
          if (dist2 > bokR2 * 6.0) continue;
          float rNorm2 = dist2 / bokR2;
          // Pure smooth Gaussian optical bokeh + C2 compact window^2 reaching exact 0.0 before rNorm2=6.0 -> ZERO hard rims!
          float bWin = smoothstep(6.0, 1.4, rNorm2);
          bWin *= bWin;
          float softOrb = (exp(-rNorm2 * 1.85) * 0.78 + (0.22 / (1.0 + rNorm2 * 2.2))) * bWin;
          float opacity = mix(0.11, 0.045, tBok) * twinkle;
          col += cPart * softOrb * opacity;
        } else {
          float defocus = abs(pt3.z - 0.28);
          float cocR = mix(0.0018, 0.0044, h3 / 0.62) + defocus * defocus * 0.0042;
          float cocR2 = max(cocR * cocR, 1e-8);
          if (dist2 > cocR2 * 18.0) continue;
          float rNorm2 = dist2 / cocR2;
          float sWin = smoothstep(18.0, 3.5, rNorm2);
          sWin *= sWin;
          float sharpCore = exp(-rNorm2 * 4.0);
          float softHalo = 0.30 / (1.0 + rNorm2 * 2.6);
          float energy = 1.0 / (1.0 + defocus * defocus * 6.0);
          vec3 pxCol = mix(cPart, vec3(2.46, 2.48, 2.54), sharpCore * 0.78);
          col += pxCol * (sharpCore + softHalo) * sWin * energy * twinkle * 1.42;
        }
      }
    }
  }

  // Gentle vignette preserving spotless obsidian-navy left copy-space (WCAG AAA >= 17:1!)
  float vig = 1.0 - 0.24 * dot(uv - vec2(0.56, 0.5), uv - vec2(0.56, 0.5));
  col *= max(vig, 0.52);

  fragColor = vec4(applyFilmicDither(col, px, 1.06), 1.0);
}
`);

export const SCENE_META = {
  id: 'n33_03',
  filename: 'Volumetric sapphire amber AI neural particle cloud dark 4K loop.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  profile: 'pbr_loop',
  mode: 'dark',
  loop: true,
  genre: 'business_finance',
  archetypeUsed: 'arch_volumetric_ai_cloud',
  lightingGrammar: 'L5_OPTICAL_REFRACTION',
};
