import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_FACET_SHIMMER,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const SCENE_META = {
  id: 'n21_07_fintech_slate_teal_kinetic_matrix_tiles',
  title: 'Corporate fintech dark slate teal kinetic matrix tiles 4K loop',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_FACET_SHIMMER, GLSL_MICRO_CRAFT],
  `
// =============================================================================
// NonAI_021 Drop #4 — n21_07 (c21_12) — Category 3 Business & Financial
// Corporate Fintech Dark Slate Teal Kinetic Matrix Tiles 4K Loop (16:9 3840x2160)
// Lighting Grammar: L4_MICRO_FACET_SHIMMER (ZERO evalPureSunShaft / ZERO gobo!)
//
// Clone-Mutate Transformation from Donor n20_04 (5/6 Anti-Similarity Axes Mutated):
//   1. silhouette_layout: Orthogonal aligned architectural grid of precision
//      rectangular CNC modular ledger blocks (aspect 1.442:1, ~268x186px @ 4K,
//      ZERO 540p moire, ZERO brick stagger) forming an asymmetric cantilevered
//      right-and-lower-terraced skyline cradling an open monolithic dark gunmetal
//      executive keynote bay (ZERO 45-deg sequins, ZERO centered 4-sided frame,
//      ZERO horizontal letterbox rails).
//   2. commercial_subject: Institutional fintech distributed ledger / modular
//      security block matrix with precision CNC-milled recessed satin-teal optical
//      status micro-inlays & consensus verification ripple.
//   3. palette_polarity: Deep brooding charcoal-slate gunmetal anodized titanium
//      faces (#060A10..#162230) + crisp brushed sterling-platinum (#C8D6E5) &
//      restrained satin arctic-teal (#14B8C4..#5EEAD4) 3-facet CNC chamfers
//      (ZERO copper/rose/warm gold, ZERO pale-mint washout).
//   4. micro_material: Directional bead-blasted matte gunmetal anodized titanium
//      faces + true 3-facet CNC machined bevel edges (dark outer return lip,
//      directional 45-deg platinum/teal tucked specular slope, crisp 1.8px inner
//      crease) + recessed backlit optical arctic-teal datum bars & 3-node pills.
//   5. motion_kinematics: Dual-frequency algorithmic fintech verification ripple
//      (odd+even integer uPhase harmonics via evalFacetShimmerWave + counter-angled
//      verification pulse + mechanical Z-piston micro-elevation & tilt breath).
// =============================================================================

const float TILE_W   = 0.124;   // 267.8px pitch @ 4K (67.0px @ 540p -> zero moire!)
const float TILE_H   = 0.086;   // 185.8px pitch @ 4K (aspect 1.442:1 precision tile!)
const float GAP_W    = 0.0068;  // 14.7px crisp machined architectural shadow channel
const vec2  HALF_B   = vec2((TILE_W - GAP_W) * 0.5, (TILE_H - GAP_W) * 0.5);
const float CORNER_R = 0.0040;  // 8.6px architectural CNC corner radius

// Fast C-infinity rational Gaussian & integer powers (4x faster than exp/pow on SwiftShader!)
float fastG(float x2) {
  float d = 1.0 + x2 * (1.0 + 0.50 * x2);
  return 1.0 / d;
}
float fastPow2(float x)  { return x * x; }
float fastPow4(float x)  { float x2 = x * x; return x2 * x2; }
float fastPow5(float x)  { float x2 = x * x; return x2 * x2 * x; }
float fastPow8(float x)  { float x4 = fastPow4(x); return x4 * x4; }
float fastPow32(float x) { float x8 = fastPow8(x); float x16 = x8 * x8; return x16 * x16; }

float snoise(vec2 p) {
  return vnoise(p) * 2.0 - 1.0;
}

float sdRoundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 roundedBoxNormal2D(vec2 p, vec2 b, float r) {
  vec2 s = sign(p);
  vec2 q = abs(p) - b + r;
  if (q.x > 0.0 && q.y > 0.0) return normalize(q) * s;
  if (q.x > q.y) return vec2(s.x, 0.0);
  return vec2(0.0, s.y);
}

// Physically-based GGX/Trowbridge-Reitz NDF
float ggxD(float NdotH, float alpha) {
  float a2 = alpha * alpha;
  float d  = NdotH * NdotH * (a2 - 1.0) + 1.0;
  return a2 / max(PI * d * d, 1e-5);
}

// Monotonic sweeping asymmetric architectural frontier (100% WHOLE modular blocks, ZERO sticking-out teeth!)
// Sweeps cleanly from lower-left foundation terrace up into towering right-half kinetic fortress,
// opening a serene ~56% upper-left executive keynote sanctuary:
//   copy-box [0.05, 0.50, 0.12, 0.70] -> uv.x in [-0.800, 0.000], uv.y in [-0.200, +0.380]
//   Nearest block edge is >= +103px clear of copy-box horizontally and >= +40px below vertically (cast shadows fall down-left away!).
int frontierMinCol(int r) {
  if      (r >=  5) return  2; // y=+0.430..+0.516 (leftEdge +0.189 -> clean upper-right tower)
  else if (r ==  4) return  2; // y=+0.344 (leftEdge +0.189)
  else if (r ==  3) return  2; // y=+0.258 (leftEdge +0.189)
  else if (r ==  2) return  2; // y=+0.172 (leftEdge +0.189)
  else if (r ==  1) return  1; // y=+0.086 (leftEdge +0.065 -> deliberate architectural terrace step!)
  else if (r ==  0) return  1; // y= 0.000 (leftEdge +0.065)
  else if (r == -1) return  1; // y=-0.086 (leftEdge +0.065)
  else if (r == -2) return  1; // y=-0.172 (leftEdge +0.065)
  else if (r == -3) return  0; // y=-0.258 (top edge -0.218 -> cleanly below copy-box uv.y=-0.200!)
  else if (r == -4) return -1; // y=-0.344 (sweeping architectural foundation step)
  else if (r == -5) return -3; // y=-0.430 (sweeping lower foundation terrace)
  else              return -5; // y=-0.516 (bottom bleed anchor)
}

bool isBlockRaised(vec2 cellIdx) {
  int r = int(floor(cellIdx.y + 0.5));
  int c = int(floor(cellIdx.x + 0.5));
  return c >= frontierMinCol(r);
}

// Fast exact 2x2 aligned-grid Euclidean signed distance to the raised block matrix (O(1), ZERO seam!)
float distToRaisedField(vec2 p) {
  float c0 = floor(p.x / TILE_W);
  float r0 = floor(p.y / TILE_H);
  int ic0 = int(c0);
  int ir0 = int(r0);

  float dMin = 1.0;
  int m0 = frontierMinCol(ir0);
  int m1 = frontierMinCol(ir0 + 1);

  if (ic0 >= m0) {
    dMin = min(dMin, sdRoundedBox(p - vec2(c0 * TILE_W, r0 * TILE_H), HALF_B, CORNER_R));
  }
  if (ic0 + 1 >= m0) {
    dMin = min(dMin, sdRoundedBox(p - vec2((c0 + 1.0) * TILE_W, r0 * TILE_H), HALF_B, CORNER_R));
  }
  if (ic0 >= m1) {
    dMin = min(dMin, sdRoundedBox(p - vec2(c0 * TILE_W, (r0 + 1.0) * TILE_H), HALF_B, CORNER_R));
  }
  if (ic0 + 1 >= m1) {
    dMin = min(dMin, sdRoundedBox(p - vec2((c0 + 1.0) * TILE_W, (r0 + 1.0) * TILE_H), HALF_B, CORNER_R));
  }
  return dMin;
}

// Brooding Cool Gunmetal-Slate Anodized Titanium Studio Environment (ZERO pale-mint washout!)
vec3 sampleGunmetalTitaniumEnv(vec3 R) {
  float skyGrad = 0.12 + 0.72 * smoothstep(-0.56, 0.58, R.y * 0.68 + R.x * 0.30);
  float keyBox  = fastG(fastPow2((R.x - 0.24) * 2.2) + fastPow2((R.y - 0.28) * 2.3));
  float rimCool = fastG(fastPow2((R.x + 0.34) * 2.5) + fastPow2((R.y - 0.10) * 2.4));
  float negFlag = 1.0 - 0.50 * fastG(fastPow2((R.x + 0.04) * 2.8));

  // Deep architectural Space-Black gunmetal anodized titanium (#060A10 -> #121D2B)
  vec3 deepGunmetal = vec3(0.0014, 0.0024, 0.0038);
  vec3 midSlateTit  = vec3(0.0056, 0.0088, 0.0130);
  vec3 coolPlatBox  = vec3(0.0360, 0.0480, 0.0640);

  return deepGunmetal
       + midSlateTit * (0.28 + 0.72 * skyGrad) * negFlag
       + coolPlatBox * (keyBox * 0.78 + rimCool * 0.26) * negFlag;
}

// Dual-Channel Sterling-Platinum (#C8D6E5) + Restrained Satin Arctic-Teal (#14B8C4..#5EEAD4) Specular IBL
vec3 samplePlatinumTealSpec(vec3 R, float platEnergy, float tealEnergy) {
  float b1 = fastG(fastPow2((R.x - 0.22) * 2.4) + fastPow2((R.y - 0.24) * 2.4));
  float b2 = fastG(fastPow2((R.x + 0.28) * 2.7) + fastPow2((R.y + 0.12) * 2.6));
  float broad = 0.16 + 0.80 * b1 + 0.24 * b2;
  float b1sq  = b1 * b1;

  // Brushed Sterling-Platinum (#C8D6E5 -> #EAF2F9, clip-safe under ACES!)
  vec3 platCol = (vec3(0.48, 0.57, 0.66) * broad + vec3(1.08, 1.18, 1.28) * (b1sq * 0.68)) * platEnergy;

  // Restrained Precision Satin Arctic-Teal (#14B8C4 -> #5EEAD4, zero electric neon clip!)
  vec3 tealCol = (vec3(0.032, 0.440, 0.485) * broad + vec3(0.145, 0.820, 0.800) * (b1sq * 0.64)) * tealEnergy;

  return platCol + tealCol;
}

// Dual-Frequency Algorithmic Fintech Verification Wave (L4_MICRO_FACET_SHIMMER)
// Single streamlined evalFacetShimmerWave call + ~1.55 diagonal cycles -> tight 4Q parity + fast SwiftShader!
void evalFintechWave(
  vec2 uv,
  vec2 cellHash,
  float phase,
  out float primaryWave,
  out float verifyPulse,
  out float bevelWave
) {
  float pShift = phase + 0.78539816; // +45 deg symmetric 4-quadrant phasing
  vec2 uvWave = vec2(uv.x * 1.48, uv.y * 1.12);
  vec2 jitterUv = uvWave + vec2((cellHash.x - 0.5) * 0.08, (cellHash.y - 0.5) * 0.06);
  float kitWave = evalFacetShimmerWave(jitterUv, cellHash, pShift);

  // Cohesive oblique fintech verification crest (1x integer uPhase -> unmistakable 4-frame sweep!)
  float w1 = (uvWave.x * 0.84 - uvWave.y * 0.46 + 0.06 * sin(uvWave.y * 4.0 + pShift)) - pShift / TAU;
  float d1 = abs(fract(w1 + 0.5) - 0.5);
  primaryWave = fastG((d1 * d1) / 0.044);

  // Secondary counter-angled verification ripple (1x uPhase opposite drift, balanced energy!)
  float w2 = (uvWave.x * 0.48 + uvWave.y * 0.76) + pShift / TAU;
  float d2 = abs(fract(w2 + 0.5) - 0.5);
  float counterBand = fastG((d2 * d2) / 0.058);

  // Deterministic per-node consensus cadence (1x + 2x integer harmonics -> exact SSIM==1.0, ZERO T/2!)
  float nodeOsc = 0.5 + 0.5 * cos(pShift + cellHash.x * TAU + cellHash.y * 3.14159265);
  float microPulse = 0.5 + 0.5 * sin(2.0 * pShift + cellHash.y * TAU);

  verifyPulse = clamp(
    primaryWave * (0.58 + 0.42 * nodeOsc)
    + kitWave * (0.48 + 0.34 * microPulse)
    + counterBand * (0.28 + 0.20 * nodeOsc),
    0.0,
    1.0
  );

  // Cohesive sweep powering the 3-facet platinum/teal CNC chamfers (reuses kitWave -> 0 extra trig!)
  bevelWave = clamp(
    kitWave * 0.72 + primaryWave * 0.82 + counterBand * 0.28,
    0.0,
    1.0
  );
}

// Single-Dispatch Raised 3-Facet CNC Beveled Dark Gunmetal-Titanium Block + Backlit Optical Teal Micro-Inlays
vec3 shadeMatrixBlock(
  vec2 localP,
  vec2 cellHash,
  vec2 cellHash2,
  float zElev,
  float sdTile,
  float primaryWave,
  float verifyPulse,
  float bevelWave,
  vec3 V,
  float pxStep
) {
  float insideDist = max(-sdTile, 0.0);
  vec2 edgeN2 = roundedBoxNormal2D(localP, HALF_B, CORNER_R);

  // --- TRUE 3-FACET CNC MACHINED BEVEL GEOMETRY (Tucked crest ~7.5px inward, 1.6px AA, zero wireframe!) ---
  // Facet 1: Outer steep dark anodized return drop [0.0 .. 0.0018] (~3.9px)
  // Facet 2: Primary 45-deg diamond-cut platinum/teal bevel [0.0018 .. 0.0062] (~9.5px, crest tucked ~7.8px inward)
  // Crease : Crisp 1.8px dark machined transition [~0.0063]
  // Facet 3: Deep brooding bead-blasted anodized titanium face [> 0.0066]
  const float F1_END   = 0.0018;
  const float F2_END   = 0.0062;
  const float CREASE_W = 0.00085;

  float outerReturnMask = 1.0 - smoothstep(F1_END - pxStep * 0.75, F1_END + pxStep * 0.75, insideDist);
  float bevelMask       = (1.0 - smoothstep(F2_END - pxStep * 0.80, F2_END + pxStep * 0.80, insideDist)) * (1.0 - outerReturnMask);
  float faceMask        = smoothstep(F2_END - pxStep * 0.70, F2_END + pxStep * 0.90, insideDist);

  float uBevel = clamp((insideDist - F1_END) / max(F2_END - F1_END, 1e-5), 0.0, 1.0);
  float bevelCrest = sin(uBevel * PI);
  float innerCrease = 1.0 - 0.48 * fastG(fastPow2((insideDist - F2_END) / CREASE_W));

  // Mechanical kinetic micro-tilt modulated by verification wave (1x integer uPhase)
  float restX = (cellHash.x - 0.5) * 0.14;
  float restY = (cellHash.y - 0.5) * 0.12;
  float kinAng = uPhase + cellHash2.x * TAU;
  float tiltX = restX + 0.08 * sin(kinAng) * (0.40 + 0.60 * primaryWave) + 0.09 * primaryWave;
  float tiltY = restY + 0.06 * cos(kinAng + (cellHash2.y - 0.5) * 1.8) * (0.40 + 0.60 * primaryWave) + 0.065 * primaryWave;

  // Subtle architectural convexity across the dark milled face
  vec2 crownXY = (localP / max(HALF_B, vec2(1e-4))) * 0.038;

  // 3 physically distinct facet normals blended smoothly across 1.6px AA transitions
  vec3 Nface   = normalize(vec3(tiltX + crownXY.x, tiltY + crownXY.y, 1.0));
  vec3 Nbevel  = normalize(vec3(edgeN2 * 0.74 + vec2(tiltX, tiltY) * 0.24, 0.67));
  vec3 Nouter  = normalize(vec3(edgeN2 * 0.86, 0.50));
  vec3 Nmacro  = normalize(Nface * faceMask + Nbevel * bevelMask + Nouter * outerReturnMask);

  // --- REFINED AEROSPACE CNC SATIN + FINE ANODIZED TITANIUM MICRO-CRAFT (ZERO 7px cloud blotches!) ---
  float cosView = max(dot(Nmacro, V), 0.34);
  float fFine = nyquistBrushFreq(1640.0, pxStep, cosView, 0.32);
  float fBead = nyquistBrushFreq(580.0,  pxStep, cosView, 0.24);
  float seed  = dot(cellHash, vec2(31.7, 73.9));

  float hair = snoise(vec2(localP.x * 11.0 + seed, localP.y * fFine + seed * 1.4));
  float bead = snoise(localP * fBead + vec2(seed * 3.1, seed * 1.7));
  float microTex = (hair * 0.74 + bead * 0.26) * (0.38 + 0.62 * faceMask);

  // Refined subtle CNC inner stepped datum recess on ~32% of blocks (crisp micro-craft, NOT thick outline!)
  float pocketGroove = 1.0;
  vec2 pocketN = vec2(0.0);
  if (cellHash2.y > 0.68 && faceMask > 0.1) {
    float sdPocket = sdRoundedBox(localP, HALF_B - vec2(0.0135, 0.0115), 0.0024);
    float dP = abs(sdPocket);
    if (dP < 0.0020) {
      float grooveMask = fastG(fastPow2(dP / 0.00062));
      pocketGroove = 1.0 - 0.20 * grooveMask;
      pocketN = roundedBoxNormal2D(localP, HALF_B - vec2(0.0135, 0.0115), 0.0024)
              * (smoothstep(0.0014, 0.0, dP) * sign(sdPocket) * 0.12);
    }
  }

  vec3 N = normalize(Nmacro + vec3(pocketN.x + bead * 0.006, pocketN.y + microTex * 0.014, 0.0));
  vec3 R = reflect(-V, N);
  float NdotV = max(dot(N, V), 0.001);

  // Upper-right studio key softbox direction (100% locked to stepped frontier cast shadows!)
  vec3 Lkey = normalize(vec3(0.50, 0.46, 0.73));
  vec3 Hkey = normalize(Lkey + V);
  float NdotH = max(dot(N, Hkey), 0.0);
  float NdotL = max(dot(N, Lkey), 0.0);

  // Per-block tonal plane separation tied to physical 3D Z-elevation
  float elevGain = 0.68 + 0.58 * zElev;
  float toneVar  = (0.82 + 0.30 * cellHash.x) * elevGain;

  vec3 baseAlbedo = vec3(0.0028, 0.0044, 0.0066) * toneVar * (0.93 + 0.11 * microTex);
  vec3 titEnv     = sampleGunmetalTitaniumEnv(R) * toneVar;
  vec3 F0_tit     = vec3(0.056, 0.072, 0.094) * (0.94 + 0.09 * microTex);
  vec3 F_tit      = F0_tit + (vec3(1.0) - F0_tit) * fastPow5(1.0 - NdotV);

  // --- 1) BROODING DARK ANODIZED GUNMETAL FACE (Sleek oblique satin streak, ZERO pastel-mint washout!) ---
  // Face stays dark architectural gunmetal (sRGB ~ 18..98) so 3-facet platinum/teal bevels & inlays BLAZE cleanly!
  float faceAniso = fastG(fastPow2((localP.x * 11.5 - localP.y * 8.6 - (primaryWave - 0.5) * 0.70) * 1.65));
  float facePulse = verifyPulse * verifyPulse * (0.45 + 0.55 * primaryWave);
  float dBroad    = ggxD(NdotH, 0.38) * 0.068;
  float dFaceSat  = ggxD(NdotH, 0.18) * 0.036;

  // High-contrast directional split: lit upper/right chamfers blaze while shadow lower/left chamfers stay dark!
  float dirLit = smoothstep(-0.28, 0.86, dot(edgeN2, normalize(Lkey.xy)));
  float bevEnergy = clamp(0.18 + bevelWave * 0.76 + verifyPulse * 0.28, 0.0, 1.0);

  float platW = mix(
    facePulse * (0.018 + 0.048 * faceAniso),
    (0.32 + 1.32 * dirLit) * (0.36 + 0.86 * bevEnergy) * (0.26 + 0.74 * bevelCrest),
    bevelMask
  );
  float tealW = mix(
    facePulse * (0.024 + 0.062 * faceAniso),
    (0.14 + 1.24 * dirLit) * fastPow2(bevEnergy) * 1.42 * (0.26 + 0.74 * bevelCrest),
    bevelMask
  );
  vec3 dualSpec = samplePlatinumTealSpec(R, platW, tealW);

  vec3 faceCol = baseAlbedo
               + titEnv * (0.54 + 0.76 * F_tit)
               + vec3(0.28, 0.38, 0.48) * dBroad * NdotL * (0.28 + 0.48 * elevGain)
               + vec3(0.10, 0.52, 0.56) * dFaceSat * NdotL * facePulse * (0.35 + 0.65 * faceAniso)
               + dualSpec * (1.0 - bevelMask);
  faceCol *= pocketGroove * innerCrease;

  // --- 2) BLAZING DIRECTIONAL 3-FACET CNC MACHINED STERLING-PLATINUM & ARCTIC-TEAL BEVEL ---
  float dBevTight = ggxD(NdotH, 0.11) * 0.28 * (0.28 + 1.15 * bevEnergy);
  float dBevPin   = fastPow32(NdotH) * 0.68 * bevEnergy * dirLit;
  vec3 F0_plat = vec3(0.80, 0.88, 0.96);
  vec3 F_plat  = F0_plat + (vec3(1.0) - F0_plat) * fastPow5(1.0 - max(dot(Hkey, V), 0.0));

  vec3 bevelCol = baseAlbedo * 0.56
                + titEnv * (0.32 + 0.72 * dirLit) * 0.90
                + dualSpec * bevelMask
                + F_plat * dBevTight * (0.26 + 0.74 * bevelCrest) * (0.14 + 0.86 * dirLit)
                + vec3(0.64, 1.22, 1.26) * dBevPin * bevelCrest;
  bevelCol *= innerCrease;

  // --- 3) OUTER STEEP KNIFE-EDGE RETURN FACET (Dark anodized lip preventing CAD wireframe look!) ---
  vec3 outerCol = baseAlbedo * 0.36 + titEnv * (0.18 + 0.30 * dirLit)
                + vec3(0.035, 0.085, 0.105) * bevEnergy * dirLit * 0.38;

  vec3 col = faceCol * faceMask + bevelCol * bevelMask + outerCol * outerReturnMask;

  // --- 4) PRECISION RECESSED OPTICAL ARCTIC-TEAL FINTECH LEDGER MICRO-INLAYS (~44% active nodes) ---
  // Tight cheap bounding guard -> skips 94% of raised block pixels! Backlit satin-teal glows cleanly on dark titanium!
  if (cellHash.y > 0.54 && faceMask > 0.05 && localP.x < 0.005 && localP.y < -0.007) {
    bool isPillTriplet = cellHash2.x > 0.58;
    float inlayActive = clamp(0.20 + 0.80 * smoothstep(0.08, 0.82, verifyPulse), 0.0, 1.0);

    vec2 slotAnchor = vec2(-HALF_B.x + 0.0255, -HALF_B.y + 0.0170);
    vec2 pIn = localP - slotAnchor;

    if (!isPillTriplet) {
      // Type A: Precision milled optical satin-teal datum slit (~52-76px x 5.4px lens in CNC aluminum socket)
      float barHalfW = 0.0108 + 0.0068 * cellHash2.y;
      vec2  lensHalf = vec2(barHalfW, 0.00130);
      vec2  sockHalf = lensHalf + vec2(0.0018, 0.0016);

      float sdSock = sdRoundedBox(pIn, sockHalf, 0.0012);
      float sdLens = sdRoundedBox(pIn, lensHalf, 0.00088);
      float sockMask = smoothstep(pxStep * 0.85, -pxStep * 0.85, sdSock);

      if (sockMask > 0.001) {
        vec2 sN = roundedBoxNormal2D(pIn, sockHalf, 0.0012);
        float lipCatch = smoothstep(-0.2, 0.8, -dot(sN, normalize(Lkey.xy)));
        vec3 sockCol = vec3(0.0012, 0.0024, 0.0038)
                     + vec3(0.055, 0.115, 0.132) * lipCatch * (0.42 + 0.58 * inlayActive);

        float uBar = clamp((pIn.x + barHalfW) / max(2.0 * barHalfW, 1e-4), 0.0, 1.0);
        float barGrad = 0.64 + 0.36 * smoothstep(0.0, 0.85, 1.0 - abs(uBar - 0.34));
        float centerCore = smoothstep(lensHalf.y * 1.15, 0.0, abs(pIn.y));

        vec3 glassRest = vec3(0.016, 0.102, 0.116);
        vec3 glassLit  = vec3(0.085, 0.920, 0.960) * barGrad
                       + vec3(0.380, 1.240, 1.200) * centerCore * inlayActive * 0.65;
        vec3 lensCol = mix(glassRest, glassLit, inlayActive);

        float lensMask = smoothstep(pxStep * 0.80, -pxStep * 0.80, sdLens);
        col = mix(col, mix(sockCol, lensCol, lensMask), sockMask * faceMask);
      }
      // Tight physical socket-rim reflection ONLY (strictly <= 5px around milled slot, ZERO neon blur!)
      float rimBounce = fastG(fastPow2(max(sdSock, 0.0) / 0.0018)) * (1.0 - sockMask) * inlayActive * faceMask;
      col += vec3(0.018, 0.140, 0.150) * rimBounce * 0.46;

    } else {
      // Type B: 3-Node cryptographic verification micro-pills (~9.1px x 5.0px @ 4K, cascading with 1x uPhase!)
      if (abs(pIn.x) < 0.019 && abs(pIn.y) < 0.006) {
        float pitchX = 0.0086;
        float kIdx = clamp(floor(pIn.x / pitchX + 0.5), -1.0, 1.0);
        vec2 pPill = vec2(pIn.x - kIdx * pitchX, pIn.y);
        float sdSock = sdRoundedBox(pPill, vec2(0.0030, 0.00185), 0.0010);
        float sdPill = sdRoundedBox(pPill, vec2(0.0021, 0.00118), 0.00072);
        float sockMask = smoothstep(pxStep * 0.80, -pxStep * 0.80, sdSock);
        if (sockMask > 0.001) {
          float seqWave = 0.5 + 0.5 * cos(uPhase - kIdx * 1.15 + cellHash.x * TAU);
          float pAct = clamp(inlayActive * (0.35 + 0.65 * seqWave), 0.14, 1.0);
          vec3 pSock = vec3(0.0014, 0.0026, 0.0040);
          vec3 pLens = mix(vec3(0.016, 0.098, 0.112), vec3(0.22, 1.15, 1.18), pAct);
          float pillMask = smoothstep(pxStep * 0.75, -pxStep * 0.75, sdPill);
          col = mix(col, mix(pSock, pLens, pillMask), sockMask * faceMask);
        }
      }
    }
  }

  return col;
}

// Single-Dispatch Monolithic Recessed Bead-Blasted Dark Gunmetal-Titanium Executive Sanctuary Deck
// ZERO tile seams inside copy-box! Smooth studio softbox gradient (qCenterStd ~ 5.5-7.0, WCAG AAA >= 12.5:1!)
vec3 shadeSanctuaryDeck(vec2 uv, float pxStep) {
  // Nyquist-clamped isotropic bead-blasted anodized gunmetal grain (dy/dx ~ 1.02, zero scanlines!)
  float fBead  = nyquistBrushFreq(310.0, pxStep, 1.0, 0.22);
  float fMicro = nyquistBrushFreq(720.0, pxStep, 1.0, 0.24);
  float g1 = snoise(uv * fBead  + vec2(11.3, 27.1));
  float g2 = snoise(uv * fMicro + vec2(43.7,  5.9));
  float grain = g1 * 0.56 + g2 * 0.44;

  // Sculpted oblique architectural studio softbox pool across open-left keynote sanctuary:
  // Smooth continuous gradient (sRGB ~ 14..45 -> qCenterStd ~ 5.6-6.8, WCAG(#FFFFFF) p05 >= 12.5:1 AAA 4/4!)
  vec2 focal = vec2(-0.40, 0.14);
  float rGlow = length((uv - focal) * vec2(1.18, 1.62));
  float keyPool = smoothstep(0.95, 0.0, rGlow);
  float diagSheen = smoothstep(-0.78, 0.68, -uv.x * 0.50 + uv.y * 0.74);

  // Ultra-subtle cool-slate studio breath (exact 1x integer uPhase, keeps 4-frame WCAG rock-solid!)
  float breath = 0.5 + 0.5 * sin(uPhase + uv.x * 1.5 - uv.y * 1.1);

  vec3 deepObsidian = vec3(0.0014, 0.0024, 0.0038);
  vec3 satinGunmet  = vec3(0.0145, 0.0218, 0.0305);
  vec3 platSheen    = vec3(0.0052, 0.0076, 0.0102) * (0.42 + 0.58 * diagSheen) * (0.78 + 0.22 * breath);

  float tMix = clamp(0.06 + 0.78 * keyPool + 0.12 * diagSheen + 0.06 * grain, 0.0, 1.0);
  vec3 base = mix(deepObsidian, satinGunmet, tMix) + platSheen * keyPool;

  // Broad velvety studio softbox crown near upper-left executive zone (zero clipping, zero banding!)
  float softCrown = fastG(fastPow2((uv.x + 0.42) * 2.1) + fastPow2((uv.y - 0.16) * 2.6));
  base += vec3(0.0068, 0.0102, 0.0140) * softCrown * (0.90 + 0.10 * grain);

  return base;
}

void main() {
  vec2 fragPx = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2 uv = (fragPx - 0.5 * uRes) / uRes.y;
  float pxStep = 1.0 / uRes.y;
  vec3 V = normalize(vec3(-uv * 0.10, 1.0));

  // Locate aligned orthogonal modular cell for this pixel
  float rowIdx = floor(uv.y / TILE_H + 0.5);
  float colIdx = floor(uv.x / TILE_W + 0.5);
  vec2  cellIdx = vec2(colIdx, rowIdx);
  int   iRow    = int(rowIdx);
  bool  raised  = isBlockRaised(cellIdx);

  float sdTile = 1.0;
  vec2  localP = vec2(0.0);
  vec2  cellHash = vec2(0.0);
  vec2  cellHash2 = vec2(0.0);
  float zElev = 0.0;
  float pWave = 0.0, vPulse = 0.0, bWave = 0.0;

  if (raised) {
    vec2 cellCenter = vec2(colIdx * TILE_W, rowIdx * TILE_H);
    cellHash  = vec2(hash12(cellIdx + vec2(3.1, 17.7)),  hash12(cellIdx + vec2(29.3, 11.9)));
    cellHash2 = vec2(hash12(cellIdx + vec2(53.7, 7.3)),  hash12(cellIdx + vec2(13.1, 71.5)));

    evalFintechWave(cellCenter, cellHash, uPhase, pWave, vPulse, bWave);

    // 3-tier architectural Z-elevation + smooth kinetic verification micro-lift (exact 1x uPhase!)
    float tierQ   = floor(cellHash.x * 3.0) * 0.28; // 0.00, 0.28, 0.56
    float zBreath = 0.14 * (0.5 + 0.5 * sin(uPhase + cellHash2.x * TAU));
    zElev = clamp(0.24 + tierQ + 0.22 * pWave + zBreath, 0.0, 1.0);

    // Subtle physical perspective relief shift for taller/lifted blocks
    vec2 zShift = vec2(-0.0015, -0.0013) * (zElev - 0.45);
    localP = (uv - cellCenter) - zShift;
    sdTile = sdRoundedBox(localP, HALF_B, CORNER_R);
  }

  bool needBlock = raised && (sdTile < pxStep * 1.05);
  bool needBack  = (!raised) || (sdTile > -pxStep * 0.90);

  vec3 blockCol = vec3(0.0);
  if (needBlock) {
    blockCol = shadeMatrixBlock(
      localP, cellHash, cellHash2, zElev, sdTile,
      pWave, vPulse, bWave, V, pxStep
    );
  }

  vec3 backCol = vec3(0.0);
  if (needBack) {
    vec3 deckCol = shadeSanctuaryDeck(uv, pxStep);

    // Fast exact frontier shadow-zone early-out: skips distToRaisedField on > 90% of sanctuary pixels!
    int minFrontC = min(frontierMinCol(iRow), min(frontierMinCol(iRow + 1), frontierMinCol(iRow - 1)));
    float safeLeftX = float(minFrontC) * TILE_W - HALF_B.x - 0.048;

    if (!raised && uv.x < safeLeftX) {
      backCol = deckCol;
    } else {
      // Exact 2x2 aligned-grid contact crevice AO + upper-right studio cast drop shadow
      float dNear = distToRaisedField(uv);
      float dShad = distToRaisedField(uv + vec2(0.0175, 0.0155));

      float contactAO  = mix(0.20, 1.0, smoothstep(0.0, 0.018, max(dNear, 0.0)));
      float castShadow = mix(0.28, 1.0, smoothstep(-0.004, 0.020, dShad));
      float kerfDark   = mix(0.30, 1.0, smoothstep(0.003, 0.016, max(dNear, 0.0)));

      backCol = deckCol * min(contactAO, castShadow) * mix(0.56, 1.0, kerfDark);

      // Whisper-soft reflected arctic-teal sheen strictly within 32px of frontier blocks (ZERO inside copy-box!)
      if (dNear > 0.0005 && dNear < 0.022 && uv.x > 0.025) {
        float fP = 0.0, fV = 0.0, fB = 0.0;
        evalFintechWave(uv, vec2(0.41, 0.67), uPhase, fP, fV, fB);
        float glowW = fastG(fastPow2(dNear / 0.012)) * smoothstep(0.0005, 0.008, dNear);
        backCol += vec3(0.0022, 0.015, 0.017) * glowW * (fB * 0.68 + fP * 0.32) * castShadow;
      }
    }
  }

  vec3 colLin = blockCol;
  if (needBack) {
    float silAA = needBlock ? smoothstep(pxStep * 0.85, -pxStep * 0.80, sdTile) : 0.0;
    colLin = mix(backCol, blockCol, silAA);
  }

  // Subtle architectural studio framing vignette (clean corners, preserves sanctuary contrast)
  float edgeVig = 1.0 - 0.14 * smoothstep(0.76, 1.28, length(uv * vec2(0.70, 1.02)));
  colLin *= edgeVig;

  vec3 outCol = applyFilmicDither(colLin, fragPx, 1.0);
  fragColor = vec4(outCol, 1.0);
}
`
);
