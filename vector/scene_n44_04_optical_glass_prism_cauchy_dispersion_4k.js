// Scene n44_04 (NonAI_044 Drop #2 — Concept c44_04 — V11 Seed — R2 Optical Polish):
// Optical glass prism solar spectral dispersion light beam dark 4K
// 16:9 Widescreen (3840x2160) | 240f @ 24fps (10.0s) | Dark Mode | pbr_loop (SSIM == 1.0)
// Genre: clean_energy_esg | Archetype: arch_prism_spectral_optics (NEW_V11_SEED)
// Lighting Grammar: L5_OPTICAL_REFRACTION (locked world-space collimated solar beam + precision rotary/slide
//   3D cut flint-glass equilateral prism + exact 3D vector-Snell planar Cauchy dispersion sheet + true CIE
//   solar spectrum [deep ruby -> fiery orange -> solar gold -> emerald -> glacier cyan -> royal cobalt ->
//   deep indigo-violet, 0% magenta] + physically decoupled satin anodized bench reflection strictly below
//   airborne rays + exact 1-bounce TIR crystal interior + exact screen-derivative bevel AA)

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n44_04',
  conceptId: 'c44_04',
  title: 'Optical glass prism solar spectral dispersion light beam dark 4K',
  filename: 'Optical glass prism solar spectral dispersion light beam dark 4K.mp4',
  width: WIDTH,
  height: HEIGHT,
  aspect: '16:9',
  fps: FPS,
  frames: FRAMES,
  stillFrame: 120,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'dark',
  monochrome: false,
  loop: true,
  genre: 'clean_energy_esg',
  archetype: 'arch_prism_spectral_optics',
  archetypeUsed: 'arch_prism_spectral_optics',
  lightingGrammar: 'L5_OPTICAL_REFRACTION',
  category: 5,
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// =============================================================================
// 1. PHYSICAL PRISM, LOCKED SOLAR RAIL & CAMERA CONSTANTS (3D Y-Up Dark Studio)
// =============================================================================
const float W_HALF   = 0.650;            // Equilateral triangle half-base (W = 1.300)
const float H_PRISM  = 1.125833;         // Equilateral height = W * sqrt(3)/2
const float D_SIDE   = 0.5629165;        // 0.5 * H_PRISM (left/right face plane offset)
const float L_HALF   = 0.720;            // Prism half-length along local Z (total L = 1.440)
const float BEVEL_W  = 0.0145;           // Precision optically ground 0.4mm 45-deg chamfer
const float IOR_MEAN = 1.505;            // Precision optical flint/crown glass mean index
const float IOR_RED  = 1.430;            // Cauchy 680nm deep ruby-red boundary
const float IOR_VIO  = 1.565;            // Cauchy 415nm deep indigo-violet boundary

// Locked world-space collimated white solar beam (ZERO awkward left-edge bobbing!)
const vec3  PRISM_BASE_POS = vec3(-0.74, 0.0, -0.04);
const vec3  BEAM_W_REF     = vec3(-0.98, 0.74, 0.04);
const vec3  BEAM_W_DIR     = vec3(0.9393727, 0.3428978, 0.0); // Fixed +20.05 deg upward collimated rail

// Camera: 85mm studio macro lens, oblique 16.5-deg downward optical-bench view (prism apex strictly below copyBox!)
const vec3  CAM_RO   = vec3(0.32, 2.46, 5.20);
const vec3  CAM_TGT  = vec3(0.34, 0.94, 0.00);
const float CAM_F    = 1.68;

// 5 Outward plane normals for the convex equilateral triangular prism
const vec3  P_N0 = vec3( 0.0,       -1.0,  0.0); // Bottom base (resting flat on bench y = 0)
const vec3  P_N1 = vec3(-0.8660254,  0.5,  0.0); // Left sloping optical entry face
const vec3  P_N2 = vec3( 0.8660254,  0.5,  0.0); // Right sloping optical exit face
const vec3  P_N3 = vec3( 0.0,        0.0,  1.0); // Front triangular end-cap
const vec3  P_N4 = vec3( 0.0,        0.0, -1.0); // Back triangular end-cap

// Fast NaN-proof integer powers
float sq(float x) { return x * x; }
float pow4(float x) { float x2 = x * x; return x2 * x2; }
float pow5(float x) { float x2 = x * x; return x2 * x2 * x; }
float pow16(float x) { float x4 = pow4(x); float x8 = x4 * x4; return x8 * x8; }
float pow64(float x) { float p = pow16(x); float p2 = p * p; return p2 * p2; }

// =============================================================================
// 2. TRUE PHYSICAL CIE SOLAR SPECTRUM (0% MAGENTA/PINK, 0% CRAYOLA STRIPES!)
// =============================================================================
// Exact analytical Gaussian-convolved 7-band CIE solar spectral curve:
//   t=0.05 deep ruby (680nm) -> 0.20 fiery orange (610nm) -> 0.35 solar gold (575nm) ->
//   0.50 crisp emerald (530nm) -> 0.65 glacier cyan (490nm) -> 0.80 royal cobalt (455nm) ->
//   0.95 deep indigo-violet (415nm) fading cleanly into obsidian #030408 (ZERO magenta/pink!).
float gLobe(float t, float mu, float s0, float sb2) {
  float s02   = s0 * s0;
  float sEff2 = s02 + sb2;
  return sqrt(s02 / sEff2) * exp(-sq(t - mu) / sEff2);
}

vec3 evalSolarSpectrum(float t, float sigmaB) {
  float sb  = clamp(sigmaB, 0.032, 0.50);
  float sb2 = sb * sb;

  // Carefully balanced non-magenta CIE solar primaries:
  // Deep ruby-red & clean fiery orange -> solar gold -> emerald -> glacier cyan -> royal cobalt -> deep indigo-violet
  float rRuby   = 1.42 * gLobe(t, 0.120, 0.135, sb2);
  float rGold   = 0.58 * gLobe(t, 0.295, 0.125, sb2);
  float rIndigo = 0.17 * gLobe(t, 0.945, 0.095, sb2); // Subtle true 415nm violet tint (NEVER hot pink/magenta!)
  float gGold   = 0.42 * gLobe(t, 0.365, 0.115, sb2);
  float gEmer   = 1.24 * gLobe(t, 0.515, 0.145, sb2); // Crisp luminous emerald-green core
  float gCyan   = 0.48 * gLobe(t, 0.650, 0.110, sb2); // Translucent glacier-cyan bridge
  float bCyan   = 0.42 * gLobe(t, 0.665, 0.110, sb2);
  float bCobalt = 1.56 * gLobe(t, 0.805, 0.145, sb2); // Deep electric royal cobalt
  float bIndigo = 0.86 * gLobe(t, 0.935, 0.110, sb2); // Rich spectral indigo-violet fading cleanly into obsidian

  vec3 c = vec3(rRuby + rGold + rIndigo, gGold + gEmer + gCyan, bCyan + bCobalt + bIndigo);
  float edgePad = 0.08 + sb * 0.78;
  float visEnv  = smoothstep(-edgePad, 0.09, t) * smoothstep(1.0 + edgePad, 0.90, t);
  // Crisp jewel luminance balance across all 7 bands (zero muddy orange dominance!)
  float lumBal  = mix(0.88, 1.28, smoothstep(0.38, 0.86, t));
  return c * visEnv * lumBal;
}

// Color-preserving ACES Filmic + soft peak shoulder + triangular-PDF dither (clip252 == 0%, CAMBI ~ 0)
vec3 applyOpticalFilmicDither(vec3 linCol, vec2 px, float exposure) {
  vec3 c = acesFilm(max(linCol, vec3(0.0)) * exposure);
  c = pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2));
  float peak = max(c.r, max(c.g, c.b));
  if (peak > 0.935) {
    float comp = 0.935 + 0.040 * tanh((peak - 0.935) / 0.10);
    c *= comp / peak;
  }
  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));
  c += (r1 - r2) * (1.25 / 255.0);
  return clamp(c, 0.0, 0.984);
}

// =============================================================================
// 3. EXACT O(1) CONVEX EQUILATERAL PRISM INTERSECTION + SCREEN-DERIVATIVE BEVEL AA
// =============================================================================
vec3 prismPlaneNormal(int idx) {
  if (idx == 0) return P_N0;
  if (idx == 1) return P_N1;
  if (idx == 2) return P_N2;
  if (idx == 3) return P_N3;
  return P_N4;
}

struct PrismHit {
  float tEnter;
  float tExit;
  float perpDist;
  int   fEnter;
  int   fExit;
};

void testSlab(
  vec3 ro, vec3 rd, vec3 n, float d, int id,
  inout float tEnter, inout float tExit, inout int fEnter, inout int fExit,
  inout float denE, inout float denX, inout bool missed
) {
  float num = d - dot(ro, n);
  float den = dot(rd, n);
  if (abs(den) < 1e-6) {
    if (num < 0.0) missed = true;
  } else {
    float t = num / den;
    if (den < 0.0) {
      if (t > tEnter) { tEnter = t; fEnter = id; denE = den; }
    } else {
      if (t < tExit)  { tExit  = t; fExit  = id; denX = den; }
    }
  }
}

PrismHit intersectPrism(vec3 ro, vec3 rd) {
  PrismHit h;
  h.tEnter   = -1e5;
  h.tExit    =  1e5;
  h.perpDist = -1e5;
  h.fEnter   = -1;
  h.fExit    = -1;

  float denE = -1.0;
  float denX =  1.0;
  bool missed = false;

  testSlab(ro, rd, P_N0, 0.0,    0, h.tEnter, h.tExit, h.fEnter, h.fExit, denE, denX, missed);
  testSlab(ro, rd, P_N1, D_SIDE, 1, h.tEnter, h.tExit, h.fEnter, h.fExit, denE, denX, missed);
  testSlab(ro, rd, P_N2, D_SIDE, 2, h.tEnter, h.tExit, h.fEnter, h.fExit, denE, denX, missed);
  testSlab(ro, rd, P_N3, L_HALF, 3, h.tEnter, h.tExit, h.fEnter, h.fExit, denE, denX, missed);
  testSlab(ro, rd, P_N4, L_HALF, 4, h.tEnter, h.tExit, h.fEnter, h.fExit, denE, denX, missed);

  if (missed || h.tExit <= 0.0 || h.fEnter < 0 || h.fExit < 0) return h;

  float tMid = 0.5 * (h.tEnter + h.tExit);
  vec3  pMid = ro + max(tMid, 0.0) * rd;
  float maxOut = max(
    max(dot(pMid, P_N0), max(dot(pMid, P_N1) - D_SIDE, dot(pMid, P_N2) - D_SIDE)),
    max(dot(pMid, P_N3) - L_HALF, dot(pMid, P_N4) - L_HALF)
  );
  if (maxOut > 0.030) {
    h.perpDist = -1e5;
    return h;
  }

  vec3 nE = prismPlaneNormal(h.fEnter);
  vec3 nX = prismPlaneNormal(h.fExit);
  vec3 edgeDir = cross(nE, nX);
  float edgeLen = length(edgeDir);
  if (edgeLen > 1e-4) {
    vec3 uPerp = cross(rd, edgeDir / edgeLen);
    float uLen = length(uPerp);
    if (uLen > 1e-4) {
      uPerp /= uLen;
      float rate = abs(dot(uPerp, nE) / min(denE, -1e-4) - dot(uPerp, nX) / max(denX, 1e-4));
      h.perpDist = (h.tExit - h.tEnter) / max(rate, 1e-4);
    } else {
      h.perpDist = h.tExit - h.tEnter;
    }
  } else {
    h.perpDist = (h.tExit > h.tEnter) ? 1.0 : -1.0;
  }
  return h;
}

void intersectPrismExit(vec3 pIn, vec3 rd, out float tOut, out int fOut) {
  tOut = 1e5;
  fOut = 0;
  float den;
  den = dot(rd, P_N0); if (den > 1e-6) { float t = (0.0    - dot(pIn, P_N0)) / den; if (t < tOut) { tOut = t; fOut = 0; } }
  den = dot(rd, P_N1); if (den > 1e-6) { float t = (D_SIDE - dot(pIn, P_N1)) / den; if (t < tOut) { tOut = t; fOut = 1; } }
  den = dot(rd, P_N2); if (den > 1e-6) { float t = (D_SIDE - dot(pIn, P_N2)) / den; if (t < tOut) { tOut = t; fOut = 2; } }
  den = dot(rd, P_N3); if (den > 1e-6) { float t = (L_HALF - dot(pIn, P_N3)) / den; if (t < tOut) { tOut = t; fOut = 3; } }
  den = dot(rd, P_N4); if (den > 1e-6) { float t = (L_HALF - dot(pIn, P_N4)) / den; if (t < tOut) { tOut = t; fOut = 4; } }
  tOut = max(tOut, 0.001);
}

// Exact analytical screen-space pixel derivative bevel evaluation -> ZERO stair-stepping/dotting at 1:1 4K!
void evalPrismBevel(
  vec3 p, int fId, vec3 rdRay, float pxWorld,
  out vec3 nBevel, out float bevelMask, out float edgeSoft, out int nearIdOut
) {
  vec3 nBase = prismPlaneNormal(fId);
  float minD = 1e5;
  int   nearId = fId;
  float d0 = 0.0    - dot(p, P_N0); if (fId != 0 && d0 < minD) { minD = d0; nearId = 0; }
  float d1 = D_SIDE - dot(p, P_N1); if (fId != 1 && d1 < minD) { minD = d1; nearId = 1; }
  float d2 = D_SIDE - dot(p, P_N2); if (fId != 2 && d2 < minD) { minD = d2; nearId = 2; }
  float d3 = L_HALF - dot(p, P_N3); if (fId != 3 && d3 < minD) { minD = d3; nearId = 3; }
  float d4 = L_HALF - dot(p, P_N4); if (fId != 4 && d4 < minD) { minD = d4; nearId = 4; }

  nearIdOut = nearId;
  vec3  nNear  = prismPlaneNormal(nearId);
  float dClamp = max(minD, 0.0);

  // Exact analytical screen-space derivative |grad_screen(dClamp)| along ray rdRay hitting plane nBase!
  float denB = dot(rdRay, nBase);
  float safeDen = (denB < 0.0) ? min(denB, -0.14) : max(denB, 0.14);
  vec3  gPlane = nNear - nBase * (dot(rdRay, nNear) / safeDen);
  vec3  gPerp  = gPlane - rdRay * dot(gPlane, rdRay);
  float ddPerPx = max(pxWorld * length(gPerp), pxWorld * 1.15);

  // Guarantee >= 2.2px silky-smooth Gaussian bevel width at every grazing angle (0% dotted wireframe!)
  float bw     = max(BEVEL_W, ddPerPx * 3.8);
  float bBlend = smoothstep(bw * 1.45, 0.0, dClamp);
  vec3  nMid   = normalize(nBase + nNear);
  nBevel       = normalize(mix(nBase, nMid, bBlend * 0.85));
  bevelMask    = smoothstep(bw * 1.25, bw * 0.04, dClamp);
  float sharpW = max(bw * 0.36, ddPerPx * 2.15);
  edgeSoft     = exp(-sq((dClamp - bw * 0.30) / sharpW));
}

// =============================================================================
// 4. TRUE 3D VECTOR-SNELL OBLIQUE REFRACTION + CONICAL PLANAR CAUCHY SHEET
// =============================================================================
struct OpticalFan3D {
  vec3  pIn;       // Exact 3D entry point on left face (from locked world white beam!)
  vec3  dIn;       // Locked collimated white beam direction in prism-local space
  vec3  pOutRed;   // 3D ruby-red exit point on right face
  vec3  pOutVio;   // 3D deep-indigo-violet exit point on right face
  vec3  pOutMid;   // 3D center of spectral exit window on right face
  vec3  dIntMid;   // 3D mean internal refracted beam direction
  float sIntMid;   // Internal optical path length through flint glass
  vec3  pApex;     // 3D virtual dispersion apex inside right face
  vec3  dOutRed;   // 3D ruby-red exiting ray (least bent, top of conical fan)
  vec3  dOutVio;   // 3D indigo-violet exiting ray (most bent, bottom of conical fan)
  vec3  fanU;      // Orthonormal basis axis along fan center ray
  vec3  fanV;      // Orthonormal basis axis perpendicular in fan plane (pointing red -> violet!)
  vec3  fanN;      // Unit normal to the exact 3D dispersion sheet
  float tanRed;    // v/u tangent of ruby boundary ray
  float tanVio;    // v/u tangent of indigo-violet boundary ray
  float fluxScale; // Conserves integrated photon flux across all 4 frames (parity <= 4%!)
};

vec3 worldToLocal(vec3 pW, vec3 prismPos, float cY, float sY) {
  vec3 d = pW - prismPos;
  return vec3(cY * d.x + sY * d.z, d.y, -sY * d.x + cY * d.z);
}
vec3 dirWorldToLocal(vec3 dW, float cY, float sY) {
  return vec3(cY * dW.x + sY * dW.z, dW.y, -sY * dW.x + cY * dW.z);
}
vec3 dirLocalToWorld(vec3 dL, float cY, float sY) {
  return vec3(cY * dL.x - sY * dL.z, dL.y, sY * dL.x + cY * dL.z);
}

void solveSnell3D(vec3 pIn, vec3 dIn, float nGlass, out vec3 pOut, out vec3 dOut, out vec3 dInt, out float sInt) {
  dInt = refract(dIn, P_N1, 1.0 / nGlass);
  dInt = normalize(dInt);
  sInt = (D_SIDE - dot(pIn, P_N2)) / max(dot(dInt, P_N2), 1e-4);
  pOut = pIn + sInt * dInt;
  dOut = refract(dInt, -P_N2, nGlass);
  if (dot(dOut, dOut) < 1e-4) dOut = normalize(vec3(0.92, -0.39, dInt.z));
  else dOut = normalize(dOut);
}

OpticalFan3D buildOpticalFan3D(vec3 prismPos, float cY, float sY, float dispTilt) {
  OpticalFan3D f;
  // Transform the 100% LOCKED world-space white beam into prism-local space!
  vec3 refL = worldToLocal(BEAM_W_REF, prismPos, cY, sY);
  f.dIn     = normalize(dirWorldToLocal(BEAM_W_DIR, cY, sY));

  // Exact intersection of the locked white rail with the prism's left sloping face (P_N1)
  float tHitL = (D_SIDE - dot(refL, P_N1)) / min(dot(f.dIn, P_N1), -0.15);
  f.pIn = refL + tHitL * f.dIn;

  // True 3D Snell refraction for ruby-red & indigo-violet boundaries (coupled with poised dispersion modulation!)
  float nR = IOR_RED - 0.016 * dispTilt;
  float nV = IOR_VIO + 0.022 * dispTilt;
  vec3 dIntR, dIntV;
  float sIntR, sIntV;
  solveSnell3D(f.pIn, f.dIn, nR, f.pOutRed, f.dOutRed, dIntR, sIntR);
  solveSnell3D(f.pIn, f.dIn, nV, f.pOutVio, f.dOutVio, dIntV, sIntV);

  f.pOutMid = 0.5 * (f.pOutRed + f.pOutVio);
  f.dIntMid = normalize(dIntR + dIntV);
  f.sIntMid = 0.5 * (sIntR + sIntV);

  // Build exact orthonormal 3D dispersion fan frame:
  // fanU = bisector ray, fanV = downward across fan (red -> violet), fanN = sheet normal
  f.fanU = normalize(f.dOutRed + f.dOutVio);
  vec3 spanDir = f.dOutVio - f.dOutRed;
  f.fanV = normalize(spanDir - f.fanU * dot(spanDir, f.fanU));
  f.fanN = normalize(cross(f.fanU, f.fanV));

  f.tanRed = dot(f.dOutRed, f.fanV) / max(dot(f.dOutRed, f.fanU), 0.25); // negative
  f.tanVio = dot(f.dOutVio, f.fanV) / max(dot(f.dOutVio, f.fanU), 0.25); // positive

  // Compute virtual 3D conical apex just behind right exit face where red & violet rays project back cleanly
  float exitHalfV = 0.5 * abs(dot(f.pOutVio - f.pOutRed, f.fanV));
  float backDist  = clamp(exitHalfV / max(f.tanVio - f.tanRed, 0.06), 0.06, 0.34);
  f.pApex = f.pOutMid - f.fanU * backDist;

  float fanSpan = max(f.tanVio - f.tanRed, 0.10);
  f.fluxScale = clamp(sqrt(0.24 / fanSpan), 0.86, 1.15);
  return f;
}

// Convert fan-plane tangent ratio v/u -> continuous physical Cauchy wavelength t in [0..1]
float tanToCauchyT(float tv, OpticalFan3D f) {
  float lin = (tv - f.tanRed) / max(f.tanVio - f.tanRed, 0.06);
  // Subtle physical Cauchy 1/lambda^2 spacing: crisp ruby/orange/gold upper third, lush emerald/cyan/cobalt/indigo lower two-thirds!
  float c = clamp(lin, -0.4, 1.4);
  return lin - 0.085 * c * (1.0 - c) * smoothstep(-0.2, 0.1, lin) * smoothstep(1.2, 0.9, lin);
}

// =============================================================================
// 5. DARK-ROOM STUDIO ENVIRONMENT & DEEP OBSIDIAN CYCLORAMA
// =============================================================================
// Sleek narrow dark-room studio strip softboxes (sculpt 3D glass faces & chamfers without grey wash!)
vec3 sampleDarkStudioEnv(vec3 R, float cP, float sP) {
  float stripX   = R.x - 0.12 * cP;
  float topStrip = exp(-sq(stripX * 5.2)) * exp(-sq((R.y - 0.68) * 6.5)) * smoothstep(0.05, 0.45, R.y);
  float leftRim  = exp(-sq((R.x + 0.78) * 6.0)) * exp(-sq((R.y - 0.46) * 6.0));
  float rightRim = exp(-sq((R.x - 0.78) * 5.4)) * exp(-sq((R.y - 0.34) * 5.4));

  vec3 env = vec3(0.00042, 0.00066, 0.00138);
  env += vec3(1.18, 1.25, 1.38) * (topStrip * 1.12);
  env += vec3(0.45, 0.65, 0.96) * (leftRim  * 0.30);
  env += vec3(0.76, 0.84, 1.00) * (rightRim * 0.38);
  return env;
}

// Deep clean obsidian dark-room studio backdrop (WCAG >= 16:1, qCenterStd ~ 4.6-5.5, ZERO grey haze!)
vec3 evalDarkRoomBackdrop(vec2 uv, float cP, float sP) {
  vec2  pVig = uv - vec2(-0.56, 0.38);
  float cornerDepth = smoothstep(0.05, 0.98, length(pVig * vec2(0.86, 1.14)));

  float horizGlow = exp(-sq((uv.y + 0.10) / 0.28)) * smoothstep(-0.92, 0.45, uv.x);
  vec2  dPrism = uv - vec2(-0.24 + 0.025 * cP, -0.14 + 0.015 * sP);
  float rayleighPrism = exp(-dot(dPrism * vec2(1.42, 2.00), dPrism * vec2(1.42, 2.00)));
  vec2  dRight = uv - vec2(0.42, -0.08 + 0.02 * sP);
  float rayleighFan = exp(-dot(dRight * vec2(1.15, 1.85), dRight * vec2(1.15, 1.85)));

  vec3 bg = vec3(0.00046, 0.00066, 0.00132);
  bg += vec3(0.0020, 0.0031, 0.0059) * cornerDepth;
  bg += vec3(0.0027, 0.0042, 0.0085) * (horizGlow * 0.80);
  bg += vec3(0.0050, 0.0076, 0.0146) * (rayleighPrism * 0.92);
  bg += vec3(0.0034, 0.0054, 0.0104) * (rayleighFan * 0.78);
  return bg;
}

// =============================================================================
// 6. STRAIGHT-RAY CONICAL 3D VOLUMETRIC CAUCHY FAN & LOCKED SOLAR BEAM
// =============================================================================
void rayBeamClosest(vec3 ro, vec3 rd, vec3 O, vec3 D, out float uCam, out float sBeam, out float d2, out float sinAng) {
  vec3  w0 = ro - O;
  float b  = dot(rd, D);
  float denom = max(1.0 - b * b, 1e-4);
  float c  = dot(rd, w0);
  float e  = dot(D,  w0);
  uCam  = (b * e - c) / denom;
  sBeam = (e - b * c) / denom;
  vec3 diff = (ro + uCam * rd) - (O + sBeam * D);
  d2 = dot(diff, diff);
  sinAng = sqrt(denom);
}

// Strictly straight-ray conical 3D Cauchy solar spectral dispersion fan (ZERO elbow kink, ZERO magenta!)
vec3 sampleCauchyFan3D(vec3 pL, OpticalFan3D f, float phase, float blurMul, bool clipFloor) {
  vec3  rel   = pL - f.pApex;
  float u     = dot(rel, f.fanU);
  if (u < 0.04) return vec3(0.0);

  float sExit = dot(pL - f.pOutMid, f.fanU);
  float startMask = smoothstep(-0.04, 0.065, sExit);
  // Smooth volumetric bench-contact rolloff so airborne fan melts seamlessly into satin anodized reflection (ZERO crease!)
  float floorMask = clipFloor ? smoothstep(-0.01, 0.145, pL.y) : smoothstep(-0.02, 0.08, pL.y);
  if (startMask * floorMask < 0.001) return vec3(0.0);

  float v       = dot(rel, f.fanV);
  float tv      = v / u;
  float t       = tanToCauchyT(tv, f);
  float fanSpan = max(f.tanVio - f.tanRed, 0.08);

  // Finite-beam physical angular softness (radiant pearl-white at exit -> velvety 7-band solar spectrum!)
  float wBeam   = (0.050 + 0.018 * max(sExit, 0.0)) * blurMul;
  float angHalf = wBeam / (u * fanSpan);

  float edgeWidth = clamp(angHalf * 1.40 + 0.085, 0.085, 0.52);
  float inFanCore = smoothstep(-edgeWidth * 1.40, 0.11, t) * smoothstep(1.0 + edgeWidth * 1.40, 0.89, t);
  float sheathW   = edgeWidth * 2.25 + 0.18;
  float inSheath  = smoothstep(-sheathW, 0.16, t) * smoothstep(1.0 + sheathW, 0.84, t);
  if (inSheath < 0.001) return vec3(0.0);

  float convSigma = clamp(angHalf * 1.12 + 0.038, 0.048, 0.44);
  vec3 specCore   = evalSolarSpectrum(clamp(t, -0.18, 1.18), convSigma);
  vec3 specSheath = evalSolarSpectrum(clamp(t, -0.14, 1.14), clamp(convSigma * 1.75 + 0.14, 0.18, 0.48));

  // Clean atmospheric energy decay (keeps far-right ruby/gold jewel-rich with ZERO muddy orange sprawl!)
  float sPos        = max(sExit, 0.0);
  float spreadAtten = 1.0 / (1.0 + 0.42 * sPos + 0.072 * sPos * sPos);
  // Subtle outward traveling optical wavefront shimmer (1x + 3x integer phase harmonics!)
  float flow = 0.94 + 0.06 * sin(sPos * 3.6 - phase * 1.0 - t * 2.0)
             * (0.65 + 0.35 * cos(sPos * 6.0 - phase * 3.0));

  float whiteOverlap = exp(-sq(sPos / 0.32)) * inFanCore;
  vec3  col = specCore * (inFanCore * 1.62) + specSheath * (inSheath * 0.24);
  col += vec3(0.82, 0.86, 0.94) * whiteOverlap;
  return col * spreadAtten * startMask * floorMask * flow * f.fluxScale;
}

// Evaluate airborne locked white collimated solar beam + strictly straight-ray conical Cauchy fan
vec3 evalAirborneBeams(
  vec3 roL, vec3 rdL, float tMinCam, float tMaxCam, OpticalFan3D f, float phase, bool doIncident, bool doFan
) {
  vec3 acc = vec3(0.0);

  // --- A) Rock-Steady Collimated Pure-White Solar Beam (Fixed World Rail -> Left Prism Face) ---
  if (doIncident) {
    float uC, sB, d2, sinA;
    rayBeamClosest(roL, rdL, f.pIn, f.dIn, uC, sB, d2, sinA);

    if (uC > tMinCam && uC < tMaxCam && sB < 0.08) {
      float entryMask = smoothstep(0.025, -0.020, sB);
      float farFade   = exp(-max(-sB - 3.0, 0.0) * 0.14);
      float core   = exp(-d2 / (0.027 * 0.027));
      float midG   = exp(-d2 / (0.066 * 0.066));
      float sheath = exp(-d2 / (0.195 * 0.195));

      float wave   = 0.96 + 0.04 * sin(sB * 4.0 - phase * 3.0) * (0.6 + 0.4 * cos(sB * 1.6 - phase));
      float invSin = clamp(1.0 / max(sinA, 0.35), 1.0, 2.0);
      vec3 beamCol = vec3(2.38, 2.44, 2.60) * core * wave
                   + vec3(0.38, 0.46, 0.64) * midG * 0.48
                   + vec3(0.04, 0.065, 0.13) * sheath * 0.28;
      acc += beamCol * (entryMask * farFade * invSin);
    }
  }

  // --- B) Exact 3D Conical Cauchy Spectral Fan Intersected With True 3D Dispersion Plane (f.fanN) ---
  if (doFan) {
    float denom = dot(rdL, f.fanN);
    if (abs(denom) > 0.08) {
      float tSheet = dot(f.pApex - roL, f.fanN) / denom;
      if (tSheet > tMinCam && tSheet < tMaxCam) {
        vec3 pSheet = roL + tSheet * rdL;
        if (pSheet.y > -0.03 && pSheet.y < 1.40) {
          float invCos = clamp(1.0 / max(abs(denom), 0.45), 1.0, 1.75);
          acc += sampleCauchyFan3D(pSheet, f, phase, 1.0, true) * (invCos * 1.08);
        }
      }
    }
  }

  return acc;
}

// =============================================================================
// 7. DECOUPLED DEEP MATTE-BLACK ANODIZED OPTICAL TABLE (REFLECTION STRICTLY BELOW FAN!)
// =============================================================================
vec3 shadeOpticalBench(
  vec3 pW, vec3 Vw, vec3 prismPos, float cY, float sY, float cP, float sP, float phase,
  OpticalFan3D f, float camDist
) {
  vec3 pL = worldToLocal(pW, prismPos, cY, sY);
  vec3 Vl = dirWorldToLocal(Vw, cY, sY);

  // Subtle Nyquist-clamped brushed anodized aluminum grain (visible strictly on lit lower bench!)
  float brush = 0.0;
  if (camDist < 8.6) {
    float distFade = exp(-max(camDist - 4.0, 0.0) * 0.30);
    float brush1 = vnoise(vec2(pW.x * 13.0, pW.z * 84.0));
    float brush2 = vnoise(vec2(pW.x * 34.0, pW.z * 170.0));
    brush = (brush1 * 0.65 + brush2 * 0.35 - 0.5) * distFade;
  }

  vec3  N    = normalize(vec3(brush * 0.015, 1.0, brush * 0.042));
  float ndv  = clamp(dot(N, Vw), 0.001, 1.0);
  float fres = 0.040 + 0.960 * pow5(1.0 - ndv);

  // Grounded crisp contact shadow & ambient occlusion right underneath the prism base footprint
  vec2  bDist  = abs(pL.xz) - vec2(W_HALF, L_HALF);
  float sdBase = length(max(bDist, 0.0)) + min(max(bDist.x, bDist.y), 0.0);
  float contactAO = smoothstep(-0.02, 0.38, sdBase);
  float tightAO   = smoothstep(-0.01, 0.065, sdBase);
  float aoFactor  = mix(0.06, 1.0, contactAO) * mix(0.25, 1.0, tightAO);

  // Deep obsidian anodized aluminum base matching dark-room floor (#030409 - #070B14)
  vec3 Rw = reflect(-Vw, N);
  vec3 studioRefl = sampleDarkStudioEnv(Rw, cP, sP);
  vec3 albedo = vec3(0.0014, 0.0019, 0.0034) * (1.0 + 0.22 * brush);

  vec3 col = albedo * aoFactor;
  col += studioRefl * (0.004 + 0.022 * fres) * aoFactor;

  // Grounded soft anodized reflection of the 3D glass prism directly below its front & right base edges
  if (abs(pL.x) < 1.35 && pL.z > L_HALF - 0.06 && pL.z < L_HALF + 1.35) {
    float reflPrism = smoothstep(L_HALF - 0.03, L_HALF + 0.09, pL.z)
                    * exp(-sq((pL.z - (L_HALF + 0.32)) / 0.40))
                    * exp(-sq(pL.x / 0.64));
    float reflEdgeL = exp(-sq((pL.x + W_HALF * 0.94) / 0.048));
    float reflEdgeR = exp(-sq((pL.x - W_HALF * 0.94) / 0.048));
    col += vec3(0.038, 0.056, 0.098) * reflPrism * (0.14 + 0.52 * (reflEdgeL + reflEdgeR)) * (0.30 + 0.70 * fres);
  }

  // Subtle grounded reflection of the locked white collimated solar beam strictly in front of/under beam on left
  if (pL.x < f.pIn.x + 0.25 && pL.z > f.pIn.z - 0.2 && pL.z < f.pIn.z + 1.9) {
    float dzIn  = pL.z - (f.pIn.z + 0.28);
    float yBeam = max(f.pIn.y - (f.pIn.x - pL.x) * (f.dIn.y / max(f.dIn.x, 0.15)), 0.0);
    float zSpr  = 0.22 + yBeam * 0.45;
    float incRefl = exp(-sq(dzIn / zSpr)) * exp(-yBeam * 1.85) * smoothstep(f.pIn.x + 0.22, f.pIn.x - 0.12, pL.x);
    col += vec3(0.22, 0.27, 0.38) * incRefl * (0.07 + 0.22 * fres) * (1.0 + 0.30 * brush);
  }

  // --- PHYSICALLY DECOUPLED SATIN ANODIZED BENCH REFLECTION (STRICTLY BELOW AIRBORNE FAN!) ---
  // Use clean unperturbed planar mirror direction RwFlat (ZERO jagged comb-teeth jitter at far tips!),
  // then modulate reflected satin radiance by subtle horizontal anodized brushed-aluminum grain!
  vec3 RwFlat = vec3(-Vw.x, Vw.y, -Vw.z);
  vec3 Rl     = dirWorldToLocal(RwFlat, cY, sY);
  float denomR = dot(Rl, f.fanN);
  if (abs(denomR) > 0.06) {
    float tRefl = dot(f.pApex - pL, f.fanN) / denomR;
    if (tRefl > 0.01 && tRefl < 6.8) {
      vec3  pRefl     = pL + tRefl * Rl;
      float sExitRefl = dot(pRefl - f.pOutMid, f.fanU);
      if (pRefl.y > -0.02 && pRefl.y < 1.32 && sExitRefl > -0.05) {
        // Silky satin matte-black anodized aluminum reflection softening smoothly with elevation above table
        float satinBlur = 2.15 + 1.65 * max(pRefl.y, 0.0);
        vec3  fanMirror = sampleCauchyFan3D(pRefl, f, phase, satinBlur, false);
        float tipFade   = smoothstep(0.02, 0.58, sExitRefl);
        float hAtten    = exp(-max(pRefl.y, 0.0) * 1.75) * exp(-tRefl * 0.26) * tipFade;
        float aniso     = (1.0 + 0.34 * brush) * (0.94 + 0.06 * sin(pL.x * 4.4 - phase * 1.0 + pL.z * 2.6));
        col += fanMirror * hAtten * (0.28 + 0.68 * fres) * aniso * aoFactor;
      }
    }
  }

  // Soft grazing floor contact scatter bridging the airborne touchdown cleanly into the satin reflection (ZERO mirror crease!)
  float dSheet = abs(dot(pL - f.pApex, f.fanN));
  if (dSheet < 0.80 && pL.x > f.pOutMid.x + 0.35) {
    vec3  rel0 = pL - f.pApex;
    float u0   = dot(rel0, f.fanU);
    if (u0 > 0.35) {
      float t0      = tanToCauchyT(dot(rel0, f.fanV) / u0, f);
      float inTouch = smoothstep(-0.14, 0.14, t0) * smoothstep(1.20, 0.88, t0);
      if (inTouch > 0.001) {
        float sheetEnv = exp(-sq(dSheet / (0.19 + 0.068 * u0)));
        float farDecay = exp(-max(u0 - 2.6, 0.0) * 0.52);
        vec3  touchCol = evalSolarSpectrum(clamp(t0, -0.1, 1.1), 0.125);
        col += touchCol * (inTouch * sheetEnv * farDecay * 0.72) * (0.35 + 0.65 * fres) * (1.0 + 0.32 * brush) * aoFactor;
      }
    }
  }

  return col;
}

// Lightweight bench sample strictly for refracted rays exiting through the bottom of the flint prism
vec3 evalFastGlassBench(vec3 pW, vec3 prismPos, float cY, float sY, OpticalFan3D f) {
  vec3 pL = worldToLocal(pW, prismPos, cY, sY);
  vec3 base = vec3(0.0012, 0.0017, 0.0030);
  float dSh = abs(dot(pL - f.pApex, f.fanN));
  if (dSh < 0.7 && pL.x > f.pOutMid.x + 0.3) {
    vec3 rel = pL - f.pApex;
    float u  = dot(rel, f.fanU);
    if (u > 0.3) {
      float t   = tanToCauchyT(dot(rel, f.fanV) / u, f);
      float env = smoothstep(-0.15, 0.12, t) * smoothstep(1.18, 0.88, t) * exp(-sq(dSh / 0.28));
      base += evalSolarSpectrum(clamp(t, -0.05, 1.05), 0.16) * (env * 0.65);
    }
  }
  return base;
}

// =============================================================================
// 8. TRUE REFRACTIVE 3D FLINT GLASS (EXACT 1-BOUNCE TIR + ZERO WIREFRAME LINES!)
// =============================================================================
// Continuous internal refracted beam wedge evaluated cleanly along ANY internal ray segment (p0 -> p0 + tSeg*dRay)
vec3 evalInternalBeamSegment(vec3 p0, vec3 dRay, float tSeg, OpticalFan3D f) {
  float uC, sB, d2, sinA;
  rayBeamClosest(p0, dRay, f.pIn, f.dIntMid, uC, sB, d2, sinA);
  if (uC < -0.05 || uC > tSeg + 0.06 || sB < -0.08 || sB > f.sIntMid + 0.08) return vec3(0.0);

  vec3  pOnRay  = p0 + clamp(uC, 0.0, tSeg) * dRay;
  vec3  pOnBeam = f.pIn + clamp(sB, 0.0, f.sIntMid) * f.dIntMid;
  vec3  delta   = pOnRay - pOnBeam;
  float fracS   = clamp(sB / max(f.sIntMid, 0.01), 0.0, 1.0);
  float segMask = smoothstep(-0.045, 0.025, sB) * smoothstep(f.sIntMid + 0.045, f.sIntMid - 0.025, sB);

  // Smooth expanding internal dispersion wedge from crisp white entry to subtly pre-dispersed exit window!
  float wV = mix(0.032, 0.076, fracS);
  float wN = mix(0.032, 0.042, fracS);
  float dV = dot(delta, f.fanV);
  float dN = dot(delta, f.fanN);
  float dU = dot(delta, f.dIntMid);
  float d2Aniso = sq(dV / wV) + sq(dN / wN) + sq(dU * 0.25 / wV);
  float core    = exp(-d2Aniso);
  float sheath  = exp(-d2Aniso * 0.16);

  // Continuous ruby-top (dV < 0) to indigo-bottom (dV > 0) internal pre-dispersion inside solid glass!
  float tInt    = clamp(0.5 + dV / (wV * 2.2), 0.0, 1.0);
  vec3  preDisp = mix(vec3(1.0), evalSolarSpectrum(tInt, mix(0.45, 0.22, fracS)) * 1.48, fracS * 0.78);
  float invSin  = clamp(1.0 / max(sinA, 0.38), 1.0, 1.9);

  return preDisp * (vec3(2.35, 2.42, 2.60) * core + vec3(0.28, 0.36, 0.54) * sheath * 0.60) * segMask * invSin;
}

vec3 shadeFlintPrism(
  vec3 roL, vec3 rdL, PrismHit h, vec3 prismPos, float cY, float sY, float cP, float sP, float phase,
  OpticalFan3D f, vec2 uv
) {
  float tHit     = max(h.tEnter, 0.0);
  vec3  pFront   = roL + tHit * rdL;
  float pxWFront = max(tHit, 1.0) / (CAM_F * uRes.y);
  vec3  nFront;
  float bevelF, edgeSoftF;
  int   nearF;
  evalPrismBevel(pFront, h.fEnter, rdL, pxWFront, nFront, bevelF, edgeSoftF, nearF);

  vec3  V = -rdL;
  float ndv = clamp(dot(nFront, V), 0.001, 1.0);
  // True physical dark-room dielectric Fresnel (n=1.505 -> F0=0.041); flat optical faces stay crystal-clear!
  float fresRaw   = 0.041 + 0.959 * pow5(1.0 - ndv);
  float faceFlat  = (h.fEnter == 1) ? 0.32 : 0.46;
  float fresFront = mix(fresRaw * faceFlat, fresRaw * 0.92, bevelF);

  // --- 8A) Front Surface Specular Reflection + Physically Lit Bevel Chamfer Highlights (ZERO Wireframe!) ---
  vec3 RfrontL = reflect(rdL, nFront);
  vec3 RfrontW = dirLocalToWorld(RfrontL, cY, sY);
  vec3 reflCol = sampleDarkStudioEnv(RfrontW, cP, sP);
  if (RfrontW.y < -0.02) {
    float tB = -pFront.y / RfrontW.y;
    if (tB > 0.0 && tB < 9.0) {
      vec3 pFrontW = prismPos + dirLocalToWorld(pFront, cY, sY);
      vec3 bRefl   = evalFastGlassBench(pFrontW + tB * RfrontW, prismPos, cY, sY, f);
      reflCol = mix(reflCol, bRefl * 1.10, smoothstep(-0.02, -0.18, RfrontW.y));
    }
  }
  // Physically directional studio key & rim glints strictly modulated by beveled normal orientation!
  vec3 LkeyL = dirWorldToLocal(normalize(vec3(-0.32, 0.86, 0.40)), cY, sY);
  vec3 LrimL = dirWorldToLocal(normalize(vec3( 0.64, 0.56, 0.52)), cY, sY);
  float ndlKey  = clamp(dot(nFront, LkeyL), 0.0, 1.0);
  float ndlRim  = clamp(dot(nFront, LrimL), 0.0, 1.0);
  float specKey = pow64(max(dot(nFront, normalize(LkeyL + V)), 0.0));
  float specRim = pow64(max(dot(nFront, normalize(LrimL + V)), 0.0));
  vec3 chamferGlint = vec3(1.42, 1.52, 1.72) * (specKey * 1.45 + specRim * 1.05) * (0.10 + 0.90 * bevelF)
                    + vec3(0.32, 0.44, 0.66) * (bevelF * edgeSoftF * (0.18 + 0.68 * max(ndlKey, ndlRim)));

  // --- 8B) Refracted Internal Ray Through Solid Flint Glass (Snell n = 1.505) ---
  vec3 T_int = refract(rdL, nFront, 1.0 / IOR_MEAN);
  if (dot(T_int, T_int) < 1e-4) T_int = rdL;
  T_int = normalize(T_int);

  float tBack;
  int   fBack;
  intersectPrismExit(pFront + T_int * 1e-3, T_int, tBack, fBack);
  vec3  pBack = pFront + tBack * T_int;

  float pxWBack = max(tHit + tBack, 1.0) / (CAM_F * uRes.y);
  vec3  nBack;
  float bevelB, edgeSoftB;
  int   nearB;
  evalPrismBevel(pBack, fBack, T_int, pxWBack, nBack, bevelB, edgeSoftB, nearB);

  vec3 glassTrans = evalBeerLambert(tBack, vec3(0.088, 0.044, 0.030));

  // Continuous internal refracted beam segment #1 (front -> back)
  vec3 internalBeam = evalInternalBeamSegment(pFront, T_int, tBack, f);

  // Clean planar normal on interior bottom base (prevents 1px TIR/refraction stipple along back-bottom seam!)
  vec3 nBackRefr = (fBack == 0) ? P_N0 : normalize(mix(prismPlaneNormal(fBack), nBack, 0.40));
  vec3 T_out = refract(T_int, -nBackRefr, IOR_MEAN);
  bool isTIR = (dot(T_out, T_out) < 1e-4);
  vec3 backCol = vec3(0.0);

  if (isTIR) {
    // True 1-bounce internal crystal reflection: continues cleanly across solid glass instead of cutting to black!
    vec3  R_tir = normalize(reflect(T_int, -nBackRefr));
    float tBack2;
    int   fBack2;
    intersectPrismExit(pBack + R_tir * 1e-3, R_tir, tBack2, fBack2);
    vec3  pBack2 = pBack + tBack2 * R_tir;
    vec3  nBack2 = prismPlaneNormal(fBack2);

    // Sample internal beam along the TIR bounce (gives real crystal prism double-image depth, zero black cut!)
    vec3 tirBeam = evalInternalBeamSegment(pBack, R_tir, tBack2, f) * 0.72;
    vec3 T_out2  = refract(R_tir, -nBack2, IOR_MEAN);
    vec3 envTir  = vec3(0.0);
    if (dot(T_out2, T_out2) > 1e-4) {
      T_out2 = normalize(T_out2);
      vec3 T_out2W = dirLocalToWorld(T_out2, cY, sY);
      envTir = evalDarkRoomBackdrop(uv, cP, sP) + sampleDarkStudioEnv(T_out2W, cP, sP) * 0.24;
      envTir += evalAirborneBeams(pBack2, T_out2, 0.01, 8.0, f, phase, true, true) * 0.78;
    } else {
      vec3 R_tirW = dirLocalToWorld(R_tir, cY, sY);
      envTir = sampleDarkStudioEnv(R_tirW, cP, sP) * 0.26 + vec3(0.0018, 0.0030, 0.0058);
    }
    vec3 trans2 = evalBeerLambert(tBack2, vec3(0.088, 0.044, 0.030));
    backCol = (envTir + tirBeam) * trans2;
  } else {
    T_out = normalize(T_out);
    vec3 T_outW = dirLocalToWorld(T_out, cY, sY);
    vec3 pBackW = prismPos + dirLocalToWorld(pBack, cY, sY);
    if (T_outW.y < -0.01) {
      float tBench = -pBackW.y / T_outW.y;
      if (tBench > 0.0 && tBench < 14.0) {
        vec3 bCol = evalFastGlassBench(pBackW + tBench * T_outW, prismPos, cY, sY, f);
        backCol = mix(evalDarkRoomBackdrop(uv, cP, sP), bCol * 1.05, smoothstep(12.0, 4.5, tBench));
      } else {
        backCol = evalDarkRoomBackdrop(uv, cP, sP);
      }
    } else {
      backCol = evalDarkRoomBackdrop(uv, cP, sP) + sampleDarkStudioEnv(T_outW, cP, sP) * 0.08;
    }
    backCol += evalAirborneBeams(pBack, T_out, 0.01, 9.0, f, phase, true, true) * 0.85;

    float ndvB  = clamp(dot(-nBackRefr, -T_int), 0.0, 1.0);
    float fresB = 0.041 + 0.959 * pow5(1.0 - ndvB);
    vec3 R_intW = dirLocalToWorld(reflect(T_int, -nBackRefr), cY, sY);
    float intReflMul = (fBack == 0) ? 0.08 : 0.22;
    backCol = mix(backCol, sampleDarkStudioEnv(R_intW, cP, sP) * intReflMul + vec3(0.0012, 0.0020, 0.0040), fresB * 0.42);
  }

  // Zero artificial bottom-rear CAD horizontal bar (fBack==0 / nearB==0 suppressed completely!);
  // only whisper-soft translucent internal glass chamfer shimmer on upper sloped crystal edges!
  float backEdgeWeight = (fBack == 0 || nearB == 0) ? 0.0 : 0.42;
  float backGraze      = smoothstep(0.14, 0.38, abs(dot(prismPlaneNormal(fBack), T_int)));
  backCol += vec3(0.16, 0.26, 0.42) * (bevelB * edgeSoftB * backEdgeWeight * backGraze * 0.28);

  // --- 8C) Crisp Fresnel Entry Catchlight (Left) + Continuous Solar Spectral Exit Window (Right) ---
  // (Detached synthetic bottom rainbow blob REMOVED — replaced with grounded crystal base edge light!)
  vec3 surfaceOptics = vec3(0.0);
  if (h.fEnter == 1 || fBack == 1) {
    vec3  p1 = (h.fEnter == 1) ? pFront : pBack;
    float wV = (h.fEnter == 1) ? 1.0 : 0.78;
    vec3  d1 = p1 - f.pIn;
    float spot = exp(-dot(d1, d1) / (0.062 * 0.062));
    float halo = exp(-dot(d1, d1) / (0.185 * 0.185));
    surfaceOptics += (vec3(2.25, 2.36, 2.58) * spot + vec3(0.18, 0.26, 0.44) * halo) * wV;
  }
  if (h.fEnter == 2 || fBack == 2) {
    vec3  p2 = (h.fEnter == 2) ? pFront : pBack;
    float wV = (h.fEnter == 2) ? 1.0 : 0.84;
    float dN2 = dot(p2 - f.pOutMid, f.fanN);
    if (abs(dN2) < 0.34) {
      float spanV = max(abs(dot(f.pOutVio - f.pOutRed, f.fanV)), 0.035);
      float tWin  = dot(p2 - f.pOutRed, f.fanV) / spanV;
      float yEnv  = smoothstep(-0.85, 0.10, tWin) * smoothstep(1.85, 0.90, tWin);
      float zSpot = exp(-sq(dN2 / 0.058));
      float zHalo = exp(-sq(dN2 / 0.165));
      vec3  wSpec = evalSolarSpectrum(clamp(tWin, -0.1, 1.1), 0.26);
      surfaceOptics += (wSpec * (2.45 * zSpot + 0.42 * zHalo) + vec3(0.56, 0.60, 0.72) * zSpot * exp(-sq((tWin - 0.5) / 0.40)))
                     * yEnv * wV;
    }
  }
  // Subtle physical optical glass base rim catchlight (grounded, clear obsidian crystal base — ZERO rainbow blob!)
  if (fBack == 0) {
    float rimExit = exp(-sq((pBack.x - W_HALF * 0.82) / 0.18) - sq((pBack.z - f.pOutMid.z) / 0.30));
    surfaceOptics += vec3(0.06, 0.09, 0.16) * rimExit;
  }

  vec3 transmitted = (backCol + internalBeam) * glassTrans + surfaceOptics;
  return mix(transmitted, reflCol, clamp(fresFront, 0.0, 0.78)) + chamferGlint;
}

// =============================================================================
// 9. SINGLE-DISPATCH MAIN() — LOCKED SOLAR BEAM + POISED 3D ROTARY PRISM MOTION
// =============================================================================
void main() {
  float py = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  px = vec2(gl_FragCoord.x, py);
  vec2  uv = (px - 0.5 * uRes) / uRes.y; // +Y UP; 16:9 uv.x in [-0.8889..+0.8889], uv.y in [-0.50..+0.50]

  float phase = uPhase;
  float cP    = cos(phase);
  float sP    = sin(phase);
  float s3P   = sin(phase * 3.0);

  // Poised, physically coupled precision optical-bench stage motion (ZERO left-beam bobbing, parity <= 4%, SSIM == 1.0!):
  // Counter-phased glide (slideX) vs Snell dispersion breathing (dispTilt) conserves total luminous flux cleanly across all 4 frames!
  float prismYaw  = -0.21 + 0.155 * cP;
  float cY        = cos(prismYaw);
  float sY        = sin(prismYaw);
  float slideX    = 0.072 * sP + 0.014 * s3P;
  float dispTilt  = -0.82 * sP + 0.28 * cP - 0.14 * s3P;
  vec3  prismPos  = PRISM_BASE_POS + vec3(slideX, 0.0, 0.0);

  vec3 camFwd   = normalize(CAM_TGT - CAM_RO);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp    = cross(camRight, camFwd);
  vec3 rdW      = normalize(camFwd * CAM_F + camRight * uv.x + camUp * uv.y);

  // 1) Spotless deep obsidian dark-room studio backdrop
  vec3 col = evalDarkRoomBackdrop(uv, cP, sP);

  // Uniform upper-sky early-out: skips ALL prism, bench, & Cauchy math across spotless copy-space sky!
  if (uv.y < 0.125) {
    vec3 roL = worldToLocal(CAM_RO, prismPos, cY, sY);
    vec3 rdL = dirWorldToLocal(rdW, cY, sY);
    OpticalFan3D fan = buildOpticalFan3D(prismPos, cY, sY, dispTilt);

    // 2) Matte black anodized optical table (y = 0) with invisible velvet-obsidian horizon vanish (ZERO left seam!)
    float tBench = 1e5;
    if (rdW.y < -0.004) {
      float tPlane = -CAM_RO.y / rdW.y;
      if (tPlane > 0.0) {
        vec3 pHitW = CAM_RO + tPlane * rdW;
        float tableVis = smoothstep(-3.4, 0.25, pHitW.z) * smoothstep(13.5, 5.4, tPlane);
        if (tableVis > 0.001) {
          tBench = tPlane;
          vec3 benchCol = shadeOpticalBench(pHitW, -rdW, prismPos, cY, sY, cP, sP, phase, fan, tPlane);
          col = blendHorizonC1(benchCol, col, 1.0 - tableVis);
        }
      }
    }

    // 3) Tight screen AABB gate around 3D prism -> skips prism raytracing on ~86% of ALL 4K pixels!
    bool inPrismBox = (uv.x > -0.68 && uv.x < 0.04 && uv.y > -0.46 && uv.y < 0.125);
    bool doInc      = (uv.x < -0.16 && uv.y < 0.06);
    bool doFan      = (uv.x > -0.36 && uv.y > -0.44 && uv.y < 0.05);

    float prismCov = 0.0;
    PrismHit h;
    float tMid = 4.0;
    if (inPrismBox) {
      h = intersectPrism(roL, rdL);
      tMid = 0.5 * (h.tEnter + h.tExit);
      float pxW_hit = max(tMid, 1.0) / (CAM_F * uRes.y);
      prismCov = (h.fEnter >= 0 && h.tExit > 0.0 && h.perpDist > -2.0 * pxW_hit)
        ? smoothstep(-0.95 * pxW_hit, 0.95 * pxW_hit, h.perpDist)
        : 0.0;
    }

    if (prismCov > 0.002) {
      PrismHit hSafe = h;
      if (hSafe.tEnter > hSafe.tExit) {
        hSafe.tEnter = tMid;
        hSafe.tExit  = tMid + 0.002;
      }
      vec3 glassCol     = shadeFlintPrism(roL, rdL, hSafe, prismPos, cY, sY, cP, sP, phase, fan, uv);
      vec3 frontAirBeam = evalAirborneBeams(roL, rdL, 0.05, max(hSafe.tEnter, 0.05), fan, phase, doInc, doFan);
      vec3 prismFinal   = glassCol + frontAirBeam;

      if (prismCov < 0.998) {
        vec3 bgWithBeam = col + evalAirborneBeams(roL, rdL, 0.05, tBench, fan, phase, doInc, doFan);
        col = mix(bgWithBeam, prismFinal, prismCov);
      } else {
        col = prismFinal;
      }
    } else if (doInc || doFan) {
      col += evalAirborneBeams(roL, rdL, 0.05, tBench, fan, phase, doInc, doFan);
    }
  }

  // Gentle optical cinema lens edge breathing
  float vig = 1.0 - 0.14 * dot(uv * vec2(0.68, 0.86), uv * vec2(0.68, 0.86));
  col *= clamp(vig, 0.80, 1.0);

  // ACES Filmic + color-preserving peak shoulder + triangular-PDF dither (0% clip252, CAMBI ~ 0!)
  fragColor = vec4(applyOpticalFilmicDither(col, px, 1.24), 1.0);
}
`);
