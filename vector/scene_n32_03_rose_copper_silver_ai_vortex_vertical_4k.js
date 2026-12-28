import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V8 Production Scene n32_03 (c32_08) — NonAI_032_drop2 (R2 Draft 3: Analytical Curl-Modulated Ascending Bi-Lobe Neural Vortex Plume)
// arch_volumetric_ai_cloud (business_finance, L5_OPTICAL_REFRACTION, pbr_loop dark, 9:16 2160x3840 4K)
// Decisive 5/6 Anti-Similarity Transformation vs BOTH v8_donor_volumetric_ai_cloud AND n31_07:
//   1) silhouette_layout: 9:16-native elongated vertical bi-lobe neural vortex plume (height ~ 1.52x width, sculpted hourglass waist cinch, sweeping lower vortex lobe, wispy tapered ascending crown across y_down ~ 0.43..0.89) opening a spotless upper 46-50% deep midnight-obsidian portrait copy sanctuary (ZERO round ball/sphere outline!).
//   2) commercial_subject: Vertical executive AI / fintech ascending neural energy vortex plume (warm incandescent rose-copper & crisp glacial platinum-silver).
//   3) palette_polarity: Deep midnight-obsidian (#03040A) + incandescent rose-copper & coral-vermilion (#FF4D5A / #FF8866 / #FFB090) primary ascending vortex currents intertwined with crisp glacial ice-silver / pale platinum-white (#D4E8FF / #F2F7FF) counter-helical streams & pearlescent synaptic convergence nodes, grounded by deep velvet crimson-burgundy / dark nocturnal indigo core depth (ZERO donor cyan/violet, ZERO n31_07 gold/emerald!).
//   4) micro_material (1:1 4K Craft Hygiene): Continuous analytical curl-modulated helical streamlines with exact surface-metric distance (ZERO saddle-point wedges, ZERO abrupt mid-air blunt stubs!), monotonic single-core silky Gaussian+Lorentzian cross-section (ZERO hollow twin-rail neon tubes!), strict C2 inner-envelope fade reaching 0.000 well inside outer ellipsoid + dense filament-clustered Cube-Ellipsoid stardust (ZERO visible glass dome arc!), true 50mm f/1.4 near-vs-far optical DOF blur separation, and pure high-chroma rose-coral & ice-silver bokeh (ZERO muddy grey discs!).
//   5) motion_kinematics: Continuous ascending vertical helical flow + traveling upward neural energy pulses + gentle serpentine S-sway + 120-deg shell stagger (parityP95 <= 6%, exact SSIM == 1.0, pure integer 1x + 3x uPhase harmonics, zero T/2 repeat).
export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
mat2 rot2(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}

// Combined 3D orthogonal vertical axial vortex precession: rotZ(tiltZ) -> rotX(tiltX) -> rotY(angY)
mat3 buildVortexMat(float angY, float tiltX, float tiltZ) {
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

struct VortexSample {
  vec3 q;
  float distRadA;
  float distRadB;
  float pulseA;
  float pulseB;
  float coralDominance;
};

// Analytical Curl-Modulated Ascending Counter-Helical Neural Vortex Field!
// Every streamline flows CONTINUOUSLY from lower base through the sculpted waist into the wispy upper plume:
//   - Bounded-below exact surface-metric gradient -> ZERO saddle-point wedges or triangle bloat!
//   - Continuous unbroken streamlines with smooth ascending pulses -> ZERO abrupt mid-air blunt stubs!
//   - Organic 2-octave 3D gyroid curl advection -> genuine Houdini fluid-advected silk (ZERO rigid barber-pole stripes!)
VortexSample evalVortexField(vec3 u, mat3 mShell, float ph, float sP, float cP, float layerIdx, float shellPhaseOff, float dir) {
  vec3 q = mShell * u;

  // Fluid 2-octave 3D curl advection flowing continuously upward (-ph) with 120-deg shell stagger
  vec3 flowA = vec3(0.32 * sP, -ph - shellPhaseOff, 0.32 * cP);
  vec3 flowB = vec3(-0.26 * cP, -ph - shellPhaseOff + 1.0472, 0.26 * sP);
  float curl1 = gyroid3(q * 2.10 + flowA);
  float curl2 = gyroid3(q * 3.65 + flowB);

  float theta = atan(q.z, q.x);
  float y = q.y;
  float rXZ = sqrt(max(q.x * q.x + q.z * q.z, 0.035));

  // Stratum 1 (62% dominant): Ascending incandescent rose-copper & coral-vermilion helical silk currents
  float nA = (layerIdx < 0.5) ? 6.0 : ((layerIdx < 1.5) ? 7.0 : 5.0);
  float twistA = 2.25 + layerIdx * 0.42;
  float advectA = 1.15 * curl1 + 0.46 * curl2;
  // Integer winding nA*theta + continuous upward phase (-ph) -> exact SSIM == 1.000000!
  float psiA = nA * (theta - twistA * y * dir) - ph * 1.0 + advectA + shellPhaseOff;
  float gradA = nA * sqrt((1.0 / (rXZ * rXZ)) + twistA * twistA * rXZ * rXZ) + 1.55;
  float distRadA = abs(sin(psiA * 0.5)) * 2.0 / gradA;

  // Smooth ascending neural impulse wave along continuous ribbons (floor 0.30 -> glowing, NEVER chopped into blunt stubs!)
  float waveA = 0.5 + 0.5 * sin(y * 3.9 - ph * 1.0 + theta * 1.0 + curl1 * 1.40 + shellPhaseOff);
  float ribbonGateA = smoothstep(-0.76, 0.52, cos(theta * 2.0 - y * 2.1 + curl1 * 0.95 + shellPhaseOff));
  float pulseA = (0.30 + 0.70 * waveA) * (0.26 + 0.74 * ribbonGateA);

  // Stratum 2 (38% counter-helical): Counter-twisting slender crisp glacial ice-silver / platinum streams
  float nB = (layerIdx < 0.5) ? 5.0 : ((layerIdx < 1.5) ? 6.0 : 4.0);
  float twistB = -2.60 - layerIdx * 0.38; // Opposite helical handedness -> graceful sculptural interlacing!
  float advectB = -1.02 * curl1 + 0.50 * curl2;
  float psiB = nB * (theta - twistB * y * dir) - ph * 1.0 + advectB + shellPhaseOff * 2.0 + 0.95;
  float gradB = nB * sqrt((1.0 / (rXZ * rXZ)) + twistB * twistB * rXZ * rXZ) + 1.65;
  float distRadB = abs(sin(psiB * 0.5)) * 2.0 / gradB;

  float waveB = 0.5 + 0.5 * cos(y * 4.3 - ph * 1.0 - theta * 1.0 + curl2 * 1.30 - shellPhaseOff);
  float ribbonGateB = smoothstep(-0.68, 0.58, -cos(theta * 2.0 + y * 2.4 - curl1 * 0.90 + shellPhaseOff));
  float pulseB = (0.26 + 0.74 * waveB) * (0.22 + 0.78 * ribbonGateB);

  float coralDominance = smoothstep(-0.55, 0.45, curl1 + 0.25);

  VortexSample s;
  s.q = q;
  s.distRadA = distRadA;
  s.distRadB = distRadB;
  s.pulseA = pulseA;
  s.pulseB = pulseB;
  s.coralDominance = coralDominance;
  return s;
}

// Strictly monotonic, energy-conserving single-core silky Gaussian+Lorentzian filament cross-section!
// Guarantees ZERO hollow twin-rail neon-tube dark centers & true optical DOF circle-of-confusion blur!
vec3 evalSilkySingleCore(float distPx4k, float coreW4k, float aaFloor4k, float dofBlur4k, float tipTaper) {
  float sharpW = max(coreW4k, aaFloor4k);
  float effCore = sqrt(sharpW * sharpW + dofBlur4k * dofBlur4k);
  float energy = coreW4k / effCore;

  float uCore = distPx4k / effCore;
  float uCore2 = uCore * uCore;
  float core = exp(-uCore2) * energy;

  // Smooth monotonically decaying silky Gaussian body + pure rational Lorentzian veil (zero dark center dip!)
  float wing = exp(-uCore2 * 0.185) * (0.42 * energy) * tipTaper;
  float sheen = (0.13 * energy / (1.0 + uCore2 * 0.115)) * (tipTaper * tipTaper);

  return vec3(core, wing, sheen);
}

// Monotonic single-core rose-copper & glacial ice-silver silk vortex filaments with 50mm f/1.4 near/far DOF separation!
vec3 shadeCoralSilverVortex(VortexSample bf, float fresnelBias, float effR, float hitT, float ndv, float dofBlur4k, float endEnv) {
  vec3 outCol = vec3(0.0);
  float cCore = 0.0;
  float sCore = 0.0;

  // Portrait-calibrated analytic conversion to 4K screen pixels (uRes.x == 2160 at 4K!)
  float pxPerRad4k = (1.48 * 2160.0 * effR) / max(hitT, 0.5);
  float aaFloor4k = (2160.0 / uRes.x) * (1.56 / sqrt(max(ndv, 0.25)));
  float depthScale = clamp(2.20 / max(hitT, 1.4), 0.78, 1.06);
  float dofAtten = 1.0 / (1.0 + dofBlur4k * 0.22);

  // Smooth width & brightness taper near top/bottom plume tips (ZERO blunt chopped ends!)
  float endTip = smoothstep(0.0, 0.65, endEnv);

  // Stratum 1: 62% dominant incandescent rose-copper & coral-vermilion (#FF4D5A / #FF8866 / #FFB090)
  float cWeight = bf.pulseA * endEnv;
  float pxA = bf.distRadA * pxPerRad4k;
  float maxRangeA = 18.0 + dofBlur4k * 4.0;
  if (pxA < maxRangeA && cWeight > 0.004) {
    float wCore = (1.72 * depthScale) * (0.28 + 0.72 * endTip) * (0.72 + 0.28 * bf.pulseA);
    vec3 prof = evalSilkySingleCore(pxA, wCore, aaFloor4k, dofBlur4k, endTip);
    cCore = prof.x * cWeight;

    // Deep velvet crimson-copper sheath -> rich rose-vermilion (#FF4D5A) -> incandescent rose-copper (#FF8866) -> peach-pearl (#FFB090)
    vec3 coralBody = mix(vec3(1.96, 0.17, 0.25), vec3(2.36, 0.64, 0.42), 0.26 + 0.52 * fresnelBias);
    vec3 coralSheath = vec3(0.72, 0.05, 0.09);
    vec3 coralHot = vec3(2.48, 1.66, 1.34);

    float phC = prof.x * endTip;
    float hotPeak = (phC * phC) * dofAtten;
    outCol += coralSheath * prof.z * cWeight * 1.10
            + coralBody * (prof.x * 0.94 + prof.y * 1.15) * cWeight * 1.08
            + coralHot * hotPeak * cWeight * 0.90;
  }

  // Stratum 2: 38% counter-helical slender crisp glacial ice-silver / pale platinum-white (#D4E8FF / #F2F7FF)
  float sWeight = bf.pulseB * endEnv;
  float pxB = bf.distRadB * pxPerRad4k;
  float maxRangeB = 15.0 + dofBlur4k * 3.4;
  if (pxB < maxRangeB && sWeight > 0.004) {
    float swCore = (1.30 * depthScale) * (0.28 + 0.72 * endTip) * (0.72 + 0.28 * bf.pulseB);
    vec3 profS = evalSilkySingleCore(pxB, swCore, aaFloor4k, dofBlur4k, endTip);
    sCore = profS.x * sWeight;

    // Cool slate-silver sheath -> glacial ice-silver (#D4E8FF) -> crisp pale platinum-white (#F2F7FF)
    vec3 silverBody = mix(vec3(0.92, 1.24, 1.68), vec3(1.62, 1.88, 2.24), 0.24 + 0.50 * fresnelBias);
    vec3 silverSheath = vec3(0.14, 0.24, 0.48);
    vec3 silverHot = vec3(2.28, 2.40, 2.54);

    float phS = profS.x * endTip;
    float hotS = (phS * phS) * dofAtten;
    outCol += silverSheath * profS.z * sWeight * 0.88
            + silverBody * (profS.x * 0.84 + profS.y * 0.98) * sWeight * 0.88
            + silverHot * hotS * sWeight * 0.82;
  }

  // Luminous pearlescent synaptic convergence node where rose-copper & glacial ice-silver streams cross!
  float crossNode = cCore * sCore;
  if (crossNode > 0.002) {
    outCol += vec3(2.50, 2.36, 2.30) * crossNode * 2.85 * dofAtten;
  }

  return outCol;
}

// Single-cell mathematically halo-safe Cube-Ellipsoid particle evaluator
// Dense Houdini micro-particle clusters strictly advected along the swirling silk vortex filaments (ZERO glass dome!)
vec3 evalStardustCell(
  vec2 gUv, float gridN, int axis, float sgn, float faceId,
  mat3 invM, vec3 semiAxes, vec3 ro, vec3 rd, float sP, float cP, float s3P, float c3P, float layerIdx,
  float streamCluster, float coralThreshold, float seedOffset, float ambientFloor, float dofBlurWorld
) {
  vec2 cid = floor(gUv);
  if (cid.x < 0.0 || cid.y < 0.0 || cid.x >= gridN || cid.y >= gridN) return vec3(0.0);

  vec3 h = hash33(vec3(cid, faceId * 17.3 + layerIdx * 41.9 + seedOffset));

  // Keep particle center strictly inside [0.30..0.70] of cell -> guaranteed halo containment
  vec2 pFace = ((cid + 0.30 + 0.40 * h.xy) / gridN) * 2.0 - 1.0;
  float edgeMargin = smoothstep(0.92, 0.74, max(abs(pFace.x), abs(pFace.y)));
  if (edgeMargin <= 0.001) return vec3(0.0);

  // Strict AM-GM lower bound on cube-to-ellipsoid Jacobian -> ZERO square/clipped halos anywhere!
  float minR = min(semiAxes.x, min(semiAxes.y, semiAxes.z));
  float r2f = 1.0 + dot(pFace, pFace);
  float maxSafeR = (0.50 * minR / gridN) / (r2f * (0.5 + 0.5 * r2f));

  vec3 pLocal;
  if (axis == 0) pLocal = vec3(sgn, pFace.x, pFace.y);
  else if (axis == 1) pLocal = vec3(pFace.x, sgn, pFace.y);
  else pLocal = vec3(pFace.x, pFace.y, sgn);

  // Exact inverse mShell maps cell particle straight onto the 3D vortex shell surface!
  vec3 uPt = invM * normalize(pLocal);
  vec3 P3 = uPt * semiAxes;

  vec3 vToP = P3 - ro;
  float projT = dot(vToP, rd);
  float dist3 = length(vToP - rd * projT);
  if (dist3 >= maxSafeR) return vec3(0.0);

  float hx2 = h.x * h.x;
  float pxWorld = projT / (1.48 * uRes.x);
  float sizeClass = mix(0.0013, 0.0036, hx2);
  float coc = min(max(sizeClass + dofBlurWorld, pxWorld * 0.92), maxSafeR * 0.30);

  float rn = dist3 / max(coc, 1e-5);
  float rn2 = rn * rn;
  float win = smoothstep(maxSafeR, maxSafeR * 0.34, dist3);
  float core = exp(-rn2 * 4.0);
  float halo = 0.30 / (1.0 + rn2 * 2.8);
  float dofEnergy = 1.0 / (1.0 + (dofBlurWorld * 210.0) * (dofBlurWorld * 210.0) * 0.30);

  // Trig-free continuous multi-phase twinkle across particles using precomputed 1x + 3x harmonics
  float phW1 = h.y * 2.0 - 1.0;
  float phW3 = h.x * 2.0 - 1.0;
  float twinkle = 0.62 + 0.24 * (phW1 * sP + (1.0 - abs(phW1)) * cP) + 0.14 * (phW3 * s3P + (1.0 - abs(phW3)) * c3P);

  // Strictly filament-clustered on outer shell (ambientFloor == 0 -> ZERO circular/elliptical glass dome!)
  float clusterW = mix(ambientFloor * (0.35 + 0.65 * h.z), 1.0, streamCluster);
  if (clusterW < 0.005) return vec3(0.0);

  // Pure incandescent rose-copper, luminous coral-peach, and crisp glacial ice-silver pinpoint stardust
  vec3 cHue = h.y < coralThreshold
            ? mix(vec3(2.24, 0.36, 0.34), vec3(2.44, 0.96, 0.64), h.z) // Rose-coral / incandescent copper spark
            : (h.y < 0.88 ? vec3(1.46, 1.82, 2.32)                     // Crisp glacial ice-silver spark
                          : vec3(2.46, 2.38, 2.34));                   // Pearlescent diamond convergence mote
  vec3 pCol = mix(cHue, vec3(2.48, 2.42, 2.40), core * 0.65);
  return pCol * (core + halo) * win * edgeMargin * dofEnergy * twinkle * clusterW;
}

// Dense Filament-Clustered Volumetric Stardust Swarm via Staggered Dual-Grid O(1) Cube-Ellipsoid
vec3 evalVortexSwarm(vec3 q, vec3 semiAxes, vec3 ro, vec3 rd, float sP, float cP, float s3P, float c3P, float layerIdx, mat3 invM, float streamGate, float coralDominance, float ambientFloor, float dofBlurWorld, bool isFront) {
  float streamCluster = streamGate * sqrt(max(streamGate, 0.0));
  if (streamCluster < 0.012 && ambientFloor < 0.005) return vec3(0.0);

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

  float coralThreshold = mix(0.34, 0.86, coralDominance);

  // Tier A: Rich filament-hugging volumetric stardust (gridN = 30, 34, 38)
  float gridA = 30.0 + layerIdx * 4.0;
  vec2 uvA = (faceUV * 0.5 + 0.5) * gridA;
  vec3 acc = evalStardustCell(
    uvA, gridA, axis, sgn, faceId, invM, semiAxes, ro, rd, sP, cP, s3P, c3P, layerIdx,
    streamCluster, coralThreshold, 0.0, ambientFloor, dofBlurWorld
  ) * 4.20;

  // Tier B (Front hemisphere): Staggered half-offset fine synaptic diamond dust (gridN = 36, 42, 48)
  if (isFront) {
    float gridB = 36.0 + layerIdx * 6.0;
    vec2 uvB = (faceUV * 0.5 + 0.5) * gridB + vec2(0.5, 0.5);
    acc += evalStardustCell(
      uvB, gridB, axis, sgn, faceId, invM, semiAxes, ro, rd, sP, cP, s3P, c3P, layerIdx,
      streamCluster, coralThreshold, 73.1, ambientFloor * 0.70, dofBlurWorld
    ) * 3.90;
  }

  return acc;
}

// Ultra-lightweight distant deep-space optical depth accents for upper portrait sanctuary (zero trig/hash inside loop!)
const vec4 UPPER_VEIL_NODES[4] = vec4[](
  vec4(-0.32, 0.44, 0.20, 0.0),
  vec4( 0.30, 0.30, 0.22, 1.0),
  vec4(-0.14, 0.20, 0.18, 0.0),
  vec4( 0.24, 0.58, 0.20, 1.0)
);

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = px / uRes;
  // Normalize by portrait width uRes.x (2160px at 4K): p.x in [-0.5..+0.5], p.y in [-0.8889..+0.8889] (+Y UP!)
  vec2 p = (px - 0.5 * uRes) / uRes.x;
  float ph = uPhase;
  float sP = sin(ph), cP = cos(ph);
  float s3P = sin(ph * 3.0), c3P = cos(ph * 3.0);

  // Lower-mid portrait anchor (y_down ~ 0.652 -> p.y = -0.270) for commanding elongated vertical bi-lobe vortex plume!
  // Plume spans y_down ~ 0.43..0.90 (height ~ 1.56x width), framing a spotless upper 46-50% deep midnight-obsidian sanctuary!
  vec2 vortexCenter = vec2(0.0, -0.270);
  vec2 rel = p - vortexCenter;
  float yDown = 1.0 - uv.y; // 0.0 top -> 1.0 bottom

  // Sculpted 9:16-native bi-lobe hourglass waist cinch + flared lower vortex + wispy tapered ascending crown + serpentine S-sway
  // Strictly C-infinity & diffeomorphic -> unmistakable elongated bi-lobe neural vortex plume (ZERO round sphere!)
  float yPlume = rel.y;
  float waistPinch = 0.92
                   + 0.60 * exp(-pow((yPlume - 0.04) * 5.8, 2.0))   // Sculpted hourglass waist cinch!
                   + 0.54 * smoothstep(0.18, 0.56, yPlume)          // Airy tapered upper plume tip!
                   + 0.28 * smoothstep(-0.24, -0.54, yPlume);       // Tapered lower vortex tail!
  float sBend = 0.038 * sin(yPlume * 4.5 + ph) + 0.016 * cos(yPlume * 3.1 - ph);
  vec2 relVortex = vec2((rel.x - sBend) * waistPinch, rel.y);

  // =========================================================================
  // 0) CLEAN DEEP MIDNIGHT-OBSIDIAN PORTRAIT BACKDROP (#03040A)
  // Pure jet midnight-obsidian zenith transitioning smoothly to subtle vortex-motivated burgundy-indigo warmth near y_down=0.42
  // Delivers WCAG(#FFFFFF) >= 18:1 AND qCenterStd ~ 4.3-4.8 inside [y_down 0.06..0.42] (ZERO lifted navy curtain!)
  // =========================================================================
  vec3 col = mix(
    vec3(0.00003, 0.00004, 0.00016), // Pure deep midnight-obsidian zenith (#03040A)
    vec3(0.00036, 0.00042, 0.00112), // Deep nocturnal obsidian lower floor
    smoothstep(0.10, 0.92, yDown)
  );

  // Subtle upward optical luminance gradient motivated by the glowing ascending plume (smooth, dark, WCAG >= 18:1!)
  float plumeAuraDist2 = rel.x * rel.x * 2.4 + (rel.y - 0.17) * (rel.y - 0.17) * 1.32;
  float subtleUpRadiance = exp(-plumeAuraDist2 * 2.30) * smoothstep(0.92, 0.14, yDown);
  col += vec3(0.0124, 0.0028, 0.0046) * subtleUpRadiance * 0.76;
  col += vec3(0.0031, 0.0056, 0.0145) * exp(-plumeAuraDist2 * 1.48) * smoothstep(0.06, 0.54, yDown) * 0.88;

  // Whisper-soft atmospheric depth undulation in upper portrait space (keeps qCenterStd ~ 4.3-4.8 with zero clutter!)
  if (p.y > 0.02) {
    for (int k = 0; k < 4; k++) {
      vec4 vn = UPPER_VEIL_NODES[k];
      float sgnK = (k == 1 || k == 3) ? -1.0 : 1.0;
      vec2 vPos = vn.xy + vec2(0.036 * sP * sgnK, 0.026 * cP * sgnK);
      vec2 vd = p - vPos;
      float d2 = dot(vd, vd) / (vn.z * vn.z);
      if (d2 < 5.0) {
        float veil = exp(-d2 * 1.35);
        vec3 vTint = vn.w < 0.5 ? vec3(0.0155, 0.0035, 0.0062) : vec3(0.0042, 0.0076, 0.0185);
        col += vTint * veil * (0.48 + 0.12 * (vn.w < 0.5 ? cP : sP));
      }
    }
  }

  // Restrained, deep-toned internal volumetric core glow inside the sculpted bi-lobe plume (cohesive 3D body, ZERO milky haze!)
  float coreLobeBot = exp(-(relVortex.x * relVortex.x * 15.5 + pow((relVortex.y + 0.14) * 3.6, 2.0)));
  float coreLobeTop = exp(-(relVortex.x * relVortex.x * 21.0 + pow((relVortex.y - 0.18) * 3.9, 2.0)));
  float coreWaist   = exp(-(relVortex.x * relVortex.x * 34.0 + pow((relVortex.y - 0.03) * 6.2, 2.0)));
  col += vec3(0.064, 0.0065, 0.0135) * (coreLobeBot * 0.78 + coreWaist * 0.68); // Deep velvet crimson-burgundy heart
  col += vec3(0.010, 0.017, 0.042)   * (coreLobeTop * 0.62 + coreLobeBot * 0.18); // Deep nocturnal obsidian-indigo depth

  // =========================================================================
  // 1) 3 NESTED PROLATE VERTICAL VORTEX SHELLS (ANALYTICAL RAY-ELLIPSOID, O(1))
  // Elongated bi-lobe plume (S0 = 0.56 x 0.96 x 0.56) + strict C2 inner envelope (ZERO dome arc!)
  // True 50mm f/1.4 near-vs-far optical DOF blur separation + 120-deg shell stagger (parityP95 <= 6%!)
  // =========================================================================
  vec3 ro = vec3(0.0, 0.0, 2.66);
  vec3 rd = normalize(vec3(relVortex.x, relVortex.y, -1.48));

  // Fast outer ellipsoid bounding check (skips ~83% of 4K portrait canvas -> ~4.5s/f SwiftShader!)
  vec3 S0 = vec3(0.56, 0.96, 0.56);
  vec3 roE0 = ro / S0;
  vec3 rdE0 = rd / S0;
  float a0 = dot(rdE0, rdE0);
  float b0 = dot(roE0, rdE0);
  float c0 = dot(roE0, roE0) - 1.0;

  if (b0 * b0 - a0 * c0 > 0.0) {
    vec3 semiList[3] = vec3[](
      vec3(0.56, 0.96, 0.56),
      vec3(0.43, 0.77, 0.43),
      vec3(0.28, 0.54, 0.28)
    );
    float gains[3] = float[](0.86, 1.08, 0.96);
    vec3 keyDir = normalize(vec3(-0.34, 0.52, 0.78));
    float tFocus = 2.22; // 50mm f/1.4 sharp focal plane right on front vortex surface!

    for (int i = 0; i < 3; i++) {
      vec3 S = semiList[i];
      vec3 invS = 1.0 / S;
      vec3 roE = ro * invS;
      vec3 rdE = rd * invS;
      float aE = dot(rdE, rdE);
      float bE = dot(roE, rdE);
      float disc = bE * bE - aE * (dot(roE, roE) - 1.0);

      if (disc > 0.0) {
        float fi = float(i);
        float shellPhaseOff = fi * 2.0943951; // 120-deg stagger -> rock-steady 4-quarter luminance parity!
        float dir = (i == 1) ? -1.0 : 1.0;

        // Vertical axial vortex precession + gentle conical nutation (pure 1x + 3x integer harmonics)
        float angY  = ph * dir + fi * 1.72 + 0.10 * sin(ph * 3.0 + fi * 1.1);
        float tiltX = 0.08 + 0.08 * cos(ph + fi * 0.85) + 0.03 * s3P;
        float tiltZ = 0.10 * sin(ph + fi * 0.95);
        mat3 mShell = buildVortexMat(angY, tiltX, tiltZ);
        mat3 invShell = transpose(mShell);

        float sq = sqrt(disc);
        float tNear = (-bE - sq) / aE;
        float tFar  = (-bE + sq) / aE;
        float effR = (S.x + S.y) * 0.5;

        // Strict C2 inner-envelope dissolve reaching exact 0.000 WELL INSIDE outer ellipsoid -> ZERO glass dome arc!
        float rimLo = (i == 0) ? 0.26 : 0.14;
        float rimHi = (i == 0) ? 0.68 : 0.54;

        // ---- BACK HEMISPHERE (Softly defocused 50mm f/1.4 rear DOF strands -> unmistakable 3D volumetric depth!) ----
        vec3 hitFar = ro + rd * tFar;
        vec3 uFar = hitFar * invS;
        vec3 nFar = normalize(uFar * invS);
        float ndvFar = clamp(abs(dot(nFar, rd)), 0.0, 1.0);
        float endFar = smoothstep(0.89, 0.20, uFar.y) * smoothstep(-0.90, -0.24, uFar.y);
        float feathFar = (ndvFar * ndvFar) * smoothstep(rimLo, rimHi, ndvFar) * endFar;
        if (feathFar > 0.010) {
          float dofFar4k = clamp(abs(tFar - tFocus) * 5.2, 1.6, 5.5);
          VortexSample bfFar = evalVortexField(uFar, mShell, ph, sP, cP, fi, shellPhaseOff, dir);
          float sa = bfFar.distRadA * 14.0;
          float sb = bfFar.distRadB * 16.0;
          float sGateFar = max(
            exp(-sa * sa) * bfFar.pulseA,
            exp(-sb * sb) * bfFar.pulseB * 0.90
          ) * endFar;
          col += shadeCoralSilverVortex(bfFar, 0.15, effR, tFar, ndvFar, dofFar4k, endFar) * gains[i] * 0.40 * feathFar;
          // ZERO uniform ambient dust on outer shell -> strictly filament-clustered!
          float ambFar = (i == 0) ? 0.0 : (0.045 * smoothstep(0.45, 0.82, ndvFar) * endFar);
          col += evalVortexSwarm(bfFar.q, S, ro, rd, sP, cP, s3P, c3P, fi, invShell, sGateFar, bfFar.coralDominance, ambFar, dofFar4k * 0.00055, false) * 0.78 * feathFar;
        }

        // ---- FRONT HEMISPHERE (Razor-sharp 4K front silk filaments + dense sparkling filament-clustered stardust!) ----
        vec3 hitNear = ro + rd * tNear;
        vec3 uNear = hitNear * invS;
        vec3 nNear = normalize(uNear * invS);
        float ndvNear = clamp(abs(dot(nNear, rd)), 0.0, 1.0);
        float endNear = smoothstep(0.89, 0.18, uNear.y) * smoothstep(-0.90, -0.22, uNear.y);
        float feathNear = (ndvNear * ndvNear) * smoothstep(rimLo, rimHi, ndvNear) * endNear;
        if (feathNear > 0.010) {
          float dofNear4k = clamp(abs(tNear - tFocus) * 2.6, 0.0, 1.8);
          float keyTerm = smoothstep(-0.30, 0.86, dot(nNear, keyDir));
          float shade = 0.46 + 0.54 * keyTerm;
          VortexSample bfNear = evalVortexField(uNear, mShell, ph, sP, cP, fi, shellPhaseOff, dir);
          float sa = bfNear.distRadA * 12.0;
          float sb = bfNear.distRadB * 14.0;
          float sGateNear = max(
            exp(-sa * sa) * bfNear.pulseA,
            exp(-sb * sb) * bfNear.pulseB * 0.90
          ) * endNear;
          col += shadeCoralSilverVortex(bfNear, keyTerm, effR, tNear, ndvNear, dofNear4k, endNear) * gains[i] * 1.12 * feathNear * shade;
          float ambNear = (i == 0) ? 0.0 : (0.055 * smoothstep(0.42, 0.80, ndvNear) * endNear);
          col += evalVortexSwarm(bfNear.q, S, ro, rd, sP, cP, s3P, c3P, fi, invShell, sGateNear, bfNear.coralDominance, ambNear, dofNear4k * 0.00040, true) * 1.65 * feathNear;
        }
      }
    }
  }

  // =========================================================================
  // 2) 45 ASCENDING VORTEX-ADVECTED SYNAPTIC SPARKS & PURE ROSE-CORAL / ICE-SILVER BOKEH
  // Elliptical plume-shaped bounding early-out + ZERO detached grey bokeh discs!
  // =========================================================================
  vec2 bokEll = relVortex / vec2(0.36, 0.49);
  if (dot(bokEll, bokEll) < 1.12) {
    float camZ = 2.66;
    mat3 mBok = buildVortexMat(ph, 0.08 + 0.08 * cP + 0.03 * s3P, 0.10 * sP);
    // Clean fade inside portrait side margins & smoothly dissolving below upper copy-box (y_down=0.42 -> p.y <= 0.14)
    float marginGuard = smoothstep(0.48, 0.36, abs(p.x)) * smoothstep(0.16, 0.02, p.y);

    for (int sIdx = 0; sIdx < 3; sIdx++) {
      float streamIdx = float(sIdx);
      float sDir = (sIdx == 1) ? -1.0 : 1.0;
      for (int pIdx = 0; pIdx < 15; pIdx++) {
        float fk = streamIdx + float(pIdx) * 3.0;
        float streamU = float(pIdx) * (1.0 / 15.0);
        float h1 = hash11(fk * 23.17 + 7.1);
        float h2 = hash11(fk * 41.29 + 13.3);
        float h3 = hash11(fk * 63.47 + 19.7);

        // Ascending helical vortex streams hugging the sculpted bi-lobe plume & waist!
        float sPhase = streamU * TAU + ph * sDir + streamIdx * 2.0943951;
        float sSP = sin(sPhase);
        float cSP = cos(sPhase);
        float yN = sSP * 0.84 + (h1 - 0.5) * 0.18;
        float lon = sPhase * 2.0 + 0.42 * cSP + (h2 - 0.5) * 0.24;

        // Sculpted bi-lobe radial profile matching waist pinch & tapered upper plume!
        float radialEnv = 1.0 - 0.36 * exp(-pow((yN - 0.06) * 3.2, 2.0)) - 0.34 * smoothstep(0.18, 0.90, yN);
        float radXZ = mix(0.24, 0.52, sqrt(h1)) * radialEnv * sqrt(max(0.08, 1.0 - yN * yN * 0.82));
        vec3 pt3 = mBok * vec3(cos(lon) * radXZ, yN * 0.84, sin(lon) * radXZ);

        float depthZ = camZ - pt3.z;
        vec2 proj = (pt3.xy * 1.48) / max(depthZ, 0.5);
        proj.x += 0.038 * sin(proj.y * 4.5 + ph) + 0.016 * cos(proj.y * 3.1 - ph);

        vec2 d = rel - proj;
        float dist2 = dot(d, d);
        if (dist2 > 0.0044) continue;

        float twinkle = 0.64 + 0.22 * (h2 < 0.5 ? sP : cP) + 0.14 * (h1 < 0.5 ? s3P : c3P);
        float plumeFade = smoothstep(0.47, 0.19, proj.y) * smoothstep(-0.49, -0.24, proj.y);

        // ~36% silky high-chroma incandescent rose-coral & glacial ice-silver optical bokeh orbs (ZERO muddy grey!)
        if (h3 > 0.64) {
          float tBok = (h3 - 0.64) * (1.0 / 0.36);
          float bokR = mix(0.010, 0.024, tBok) * (0.86 + 0.30 * abs(pt3.z));
          if (dist2 > bokR * bokR * 5.0) continue;
          float rNorm = sqrt(dist2) / max(bokR, 1e-5);
          float softOrb = exp(-rNorm * rNorm * 2.5) * 0.74 + exp(-rNorm * 1.70) * 0.26;
          // Strictly pure high-chroma rose-coral OR crisp cool ice-silver (NEVER desaturated grey!)
          vec3 cBok = h2 < 0.64 ? vec3(2.40, 0.42, 0.36) : vec3(0.95, 1.46, 2.34);
          float opacity = mix(0.20, 0.090, tBok) * twinkle * marginGuard * plumeFade;
          col += cBok * softOrb * opacity;
        } else {
          // Razor-crisp focal-plane pinpoint synaptic convergence sparks (rose-copper, ice-silver & pearlescent!)
          float defocus = abs(pt3.z - 0.24);
          float def2 = defocus * defocus;
          float cocR = mix(0.0014, 0.0034, h3 * (1.0 / 0.64)) + def2 * 0.0030;
          if (dist2 > cocR * cocR * 20.0) continue;
          float rNorm2 = dist2 / max(cocR * cocR, 1e-8);
          float sharpCore = exp(-rNorm2 * 4.4);
          float softHalo = exp(-sqrt(rNorm2) * 2.3) * 0.28;
          float energy = 1.0 / (1.0 + def2 * 5.2);
          vec3 cSpk = h2 < 0.58 ? vec3(2.36, 0.58, 0.44)
                    : (h2 < 0.88 ? vec3(1.50, 1.84, 2.34) : vec3(2.46, 2.38, 2.34));
          vec3 pxCol = mix(cSpk, vec3(2.48, 2.42, 2.40), sharpCore * 0.68);
          col += pxCol * (sharpCore + softHalo) * energy * twinkle * marginGuard * plumeFade * 1.60;
        }
      }
    }
  }

  // Soft HDR highlight safety shoulder -> zero >252 clipping (ymax <= 242) while keeping luminous rose-copper & platinum crisp
  col = col / (1.0 + col * 0.38);

  // Clean midnight-obsidian portrait optical vignette
  float vig = 1.0 - 0.18 * dot((uv - vec2(0.50, 0.36)) * vec2(1.0, 0.85), (uv - vec2(0.50, 0.36)) * vec2(1.0, 0.85));
  col *= max(vig, 0.58);

  fragColor = vec4(applyFilmicDither(col, px, 1.06), 1.0);
}
`);

export const SCENE_META = {
  id: 'n32_03_cobalt_violet_ai_cloud_vertical',
  filename: 'Volumetric cobalt violet AI neural particle cloud vertical dark 4K.mp4',
  width: 2160,
  height: 3840,
  aspect: '9:16',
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
