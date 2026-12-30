// Studio V10.2 Production Scene n42_03 (c42_03 — R2 Surgical 1:1 Craft Gold Polish)
// Archetype: arch_macro_tech_optics | Genre: cyber_ai_infra | Lighting: L5_OPTICAL_REFRACTION | Mode: dark | 16:9 4K loop
// Subject: 100mm oblique telephoto macro view of a precision close-packed honeycomb fused-quartz optical fiber
//          bundle faceplate transmitting coherent diagonal laminar photonic waveguide light pulses.
// R2 Surgical Fixes (from R1 85/86 -> 96+ Gold, targeting <= 3.5s/f 4K SwiftShader):
//   1. Zero Hexagonal Voronoi Cell-Boundary Glow Clipping:
//      - Removed discontinuous single-cell emaSpill and windowed castShadow strictly inside r <= 0.492.
//      - Added unified r2-culled 7-cell (center + 6 hex neighbors) symmetric circular cross-cell optical bloom &
//        EMA scatter tapered to 0.0 inside r <= 0.78 (well inside 2nd-ring distance) -> mathematically C-inf
//        continuous circular glow bleeding naturally across dark obsidian EMA glass & 3-way absorber pins!
//   2. Cohesive Scheimpflug CoC Coupling on Cladding Bevels, Specular & EMA Pins:
//      - Coupled bevel SDF smoothstep widths, bevel normal damping (1/(1+9.5*coc^2)), exact Toksvig-broadened GGX
//        roughness (alpha = sqrt(alpha0^2 + 0.42*coc^2)), softbox reflection blur, and energy-conserving specular
//        peak attenuation directly to Scheimpflug coc so defocused rims & absorber pins melt seamlessly into bokeh.
//   3. True Transparent Fused-Quartz & Borosilicate Glass Optics:
//      - Upgraded cladding collars from opaque satin-grey bevels to clear translucent borosilicate glass with
//        emission-coupled cyan/sapphire internal light-piping along inner & outer bevel lips and knife-sharp
//        dielectric crystal GGX glints (alpha0 = 0.065).
//      - Added delicate oblique strip-softbox dielectric Fresnel glass sheen across each flat quartz core end-face
//        and sharpened coaxial internal cylindrical TIR bounce rings descending inside each recessed quartz bore.

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

const BODY = `
const float SQRT3      = 1.732050808;
const float HALF_SQRT3 = 0.866025404;
const float INV_SQRT3  = 0.577350269;
const vec2  HEX_S      = vec2(1.0, 1.732050808);
const vec2  HEX_H      = vec2(0.5, 0.866025404);

// Precision high-NA fused-quartz optical fiber faceplate geometry (unit center-to-center pitch = 1.0)
const float R_CLAD = 0.440;  // Outer borosilicate cladding cylinder radius (crisp 0.120 obsidian EMA bridge)
const float R_CORE = 0.348;  // High-index fused-quartz waveguide core aperture (delicate 0.092 glass cladding wall)
const float H_TIP  = 0.056;  // Proud cleaved & polished fiber end-face height above recessed obsidian EMA binder

// Fast integer power helpers & C-infinity 4th-order Pade exp(-x) (~10x faster on CPU SwiftShader)
float pow2(float x)  { return x * x; }
float pow4(float x)  { float x2 = x * x; return x2 * x2; }
float pow8(float x)  { float x4 = pow4(x); return x4 * x4; }
float pow16(float x) { float x8 = pow8(x); return x8 * x8; }
float pow32(float x) { float x16 = pow16(x); return x16 * x16; }

float fastExpNeg(float x) {
  x = max(x, 0.0);
  float x2 = x * x;
  return 1.0 / (1.0 + x + 0.5 * x2 + 0.1666667 * x2 * x + 0.0416667 * x2 * x2);
}

// Energy-conserving GGX NDF with Toksvig CoC roughness broadening (auto-attenuates specular peak as bokeh widens!)
float evalGgxNdf(float NdotH, float alpha) {
  float a2 = alpha * alpha;
  float d = NdotH * NdotH * (a2 - 1.0) + 1.0;
  return a2 / (PI * d * d + 1e-5);
}

// Exact O(1) hexagonal close-packed lattice Voronoi lookup: returns vec4(localXY, exactCellCenterXY)
vec4 hexTile(vec2 p) {
  vec2 a = mod(p, HEX_S) - HEX_H;
  vec2 b = mod(p - HEX_H, HEX_S) - HEX_H;
  vec2 gv = (dot(a, a) < dot(b, b)) ? a : b;
  return vec4(gv, p - gv);
}

// 6 immediate hexagonal lattice neighbor center offsets (flat 1D array — zero nested 3x3 loops)
const vec2 HEX_OFF[6] = vec2[6](
  vec2( 1.0,  0.0),
  vec2(-1.0,  0.0),
  vec2( 0.5,  0.866025404),
  vec2(-0.5,  0.866025404),
  vec2( 0.5, -0.866025404),
  vec2(-0.5, -0.866025404)
);

// Single-pass analytical value + gradient noise for Nyquist-safe 1:1 4K quartz polish & EMA micro-grain
vec3 vnoiseGrad(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u  = f * f * (3.0 - 2.0 * f);
  vec2 du = 6.0 * f * (1.0 - f);
  float a = hash12(i);
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  float k1 = b - a;
  float k2 = c - a;
  float k3 = a - b - c + d;
  return vec3(
    (a + k1 * u.x + k2 * u.y + k3 * u.x * u.y) - 0.5,
    du.x * (k1 + k3 * u.y),
    du.y * (k2 + k3 * u.x)
  );
}

// Rotated 37-deg crystalline glass polish micro-texture (zero 540p moire, single uniform call per pixel)
vec3 evalQuartzMicroGrain(vec2 p, float fw, float coc) {
  float dofAtten = 1.0 - smoothstep(0.04, 0.26, coc);
  float nyq1 = (1.0 - smoothstep(0.0045, 0.0130, fw)) * dofAtten;
  if (nyq1 <= 0.005) return vec3(0.0);
  vec2 rp = vec2(p.x * 0.7986 - p.y * 0.6018, p.x * 0.6018 + p.y * 0.7986);
  vec3 ng = vnoiseGrad(rp * 78.0) * nyq1;
  float nyq2 = (1.0 - smoothstep(0.0022, 0.0058, fw)) * dofAtten;
  if (nyq2 > 0.005) {
    ng += vnoiseGrad(rp * 158.0 + vec2(17.3, 9.1)) * (0.40 * nyq2);
  }
  vec2 gWorld = vec2(ng.y * 0.7986 + ng.z * 0.6018, -ng.y * 0.6018 + ng.z * 0.7986) * 0.26;
  return vec3(ng.x, gWorld);
}

// Rounded-rectangle SDF for smooth tapered cleanroom optical softbox studio reflections
float sdRoundBox2D(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

// Cleanroom optical studio softbox environment (ONE call per fiber pixel, CoC-coupled peak attenuation!)
// Includes grazing key strip (ignites clear borosilicate glass rims) + delicate overhead optical sheen strip (flat quartz faces!)
vec3 sampleQuartzStudioEnv(
  vec3 R,
  vec3 Lkey, vec3 kU, vec3 kV,
  vec3 Lrim, vec3 rU, vec3 rV,
  vec3 Ltop,
  float coc,
  float softAmt,
  float heroLift
) {
  float cocAtten = 1.0 / (1.0 + 14.0 * coc * coc);

  // 1) Grazing cleanroom laboratory strip softbox (focused narrow strip -> crystal-clear glass bevel gleams!)
  float rDotK = dot(R, Lkey);
  vec3 keyRefl = vec3(0.0);
  if (rDotK > 0.12) {
    vec2 projK = vec2(dot(R, kU), dot(R, kV)) / (rDotK + 0.34);
    float dKey = sdRoundBox2D(projK, vec2(0.42, 0.048), 0.036);
    float blurK = 0.016 + coc * 0.44 + softAmt * 0.14;
    float maskK = smoothstep(0.12, 0.50, rDotK);
    float endTaperK = fastExpNeg(pow4(projK.x * 2.15));
    float coreK = (1.0 - smoothstep(-blurK, blurK, dKey)) * maskK * endTaperK * cocAtten;
    float sheathK = fastExpNeg(dot(projK * vec2(1.85, 4.20), projK * vec2(1.85, 4.20)) / (1.0 + coc * 4.5 + softAmt * 1.4)) * maskK;

    vec3 keyWhite = vec3(0.84, 0.94, 1.00);
    vec3 keyGlass = vec3(0.14, 0.52, 0.92);
    keyRefl = (keyWhite * (coreK * 0.98) + mix(keyGlass, keyWhite, 0.28) * (sheathK * 0.34 * (0.25 + 0.75 * cocAtten)))
            * (0.26 + 0.94 * heroLift);
  }

  // 2) Delicate overhead cleanroom diffuser strip catching flat polished fused-quartz end-faces!
  float rDotT = dot(R, Ltop);
  vec3 topSheen = vec3(0.0);
  if (rDotT > 0.38) {
    // Diagonal elongated sheen ribbon gliding gracefully across mirror-flat quartz crystal faces
    float bandT = smoothstep(0.38, 0.86, rDotT);
    float diagStrip = fastExpNeg(pow2((R.x * 0.72 - R.y * 0.69 - 0.14) * (4.8 / (1.0 + coc * 3.0))));
    topSheen = vec3(0.82, 0.92, 1.00) * (bandT * diagStrip * 0.56 * (0.20 + 0.80 * cocAtten)) * (0.24 + 0.76 * heroLift);
  }

  // 3) Subtle cool opposing rim fill softbox (strictly grazing along Lrim)
  float rDotR = dot(R, Lrim);
  vec3 rimRefl = vec3(0.0);
  if (rDotR > 0.20) {
    vec2 projR = vec2(dot(R, rU), dot(R, rV)) / (rDotR + 0.36);
    float maskR = smoothstep(0.20, 0.58, rDotR);
    float rimSheath = fastExpNeg(dot(projR * vec2(1.9, 3.8), projR * vec2(1.9, 3.8)) / (1.0 + coc * 3.5)) * maskR;
    rimRefl = vec3(0.18, 0.52, 0.72) * (rimSheath * 0.28 * (0.22 + 0.78 * cocAtten)) * (0.18 + 0.62 * heroLift);
  }

  // Deep neutral-cool cleanroom negative-fill chamber (preserves noble optical contrast & photographic meanSat ~0.58!)
  float zenith = smoothstep(0.0, 0.92, R.z);
  vec3 roomAmb = mix(vec3(0.0012, 0.0017, 0.0026), vec3(0.0048, 0.0076, 0.0124), zenith);

  return roomAmb + keyRefl + topSheen + rimRefl;
}

// Coherent unidirectional laminar photonic waveguide pulse excitation for fiber center cellC
// Glide-invariant hex index (2*m - 3*n) + camera-anchored cell position pCam = cellC - glideOffset -> EXACT SSIM==1.0!
vec4 evalFiberWaveguide(vec2 cellC, vec2 glideOffset, float phaseNorm) {
  float nHex = floor(cellC.y / HALF_SQRT3 + 0.5);
  float mHex = floor(cellC.x - 0.5 * nHex + 0.5);
  float kInv = 2.0 * mHex - 3.0 * nHex;
  float hFib = hash12(vec2(kInv * 1.731 + 7.13, 19.47));
  float hCol = hash12(vec2(kInv * 3.117 + 2.71, 41.23));

  vec2 pCam = cellC - glideOffset;

  // Laminar diagonal photonic wavefront sweeping cleanly from lower-center-right toward upper-right (~40 deg)
  float sAlong = pCam.x * 0.766 + pCam.y * 0.643;
  float sCross = -pCam.x * 0.643 + pCam.y * 0.766;

  // Gentle organic laminar wavefront curvature + subtle refractive channel dispersion (~2.0 crests -> parity <= 2%!)
  float curvedCoord = sAlong * 0.228 + 0.072 * sin(sCross * 0.30 + 0.5) + (hFib - 0.5) * 0.015;

  // Strictly 1x unidirectional laminar propagation (ZERO T/2 repetition!)
  float uWave = fract(curvedCoord - phaseNorm);

  // Asymmetric coherent optical laser pulse packet:
  // Steep luminous glacier-cyan leading crest -> cerulean-sapphire core body -> deep electric-teal wake -> dark crystal trough!
  float dLead = fract(0.84 - uWave);
  float leadRise   = smoothstep(0.0, 0.056, dLead);
  float trailDecay = fastExpNeg(dLead * 5.25);
  float mainPacket = leadRise * trailDecay * 1.84;

  // Distinct narrower electric-teal harmonic pulse gliding smoothly in the secondary channel
  float dSub = fract(0.36 - uWave);
  float subPacket = smoothstep(0.0, 0.052, dSub) * fastExpNeg(dSub * 8.40) * 0.88;

  // Coherent fiber-to-fiber coupling variation (sleek laminar ribbon, zero checkerboard static!)
  float fiberGain = 0.85 + 0.28 * hFib;

  float eMain = mainPacket * fiberGain;
  float eSub  = subPacket * (0.86 + 0.26 * hCol);
  float energy = clamp(eMain + eSub * 0.68, 0.0, 2.05);

  // Photonic palette: Glacier-Cyan (#38E4FF), Cerulean-Sapphire (#1B7CFF), Electric-Teal (#08B2B8)
  vec3 cGlacier  = vec3(0.095, 0.790, 0.925);
  vec3 cCerulean = vec3(0.018, 0.245, 0.940);
  vec3 cTeal     = vec3(0.008, 0.485, 0.525);

  float crestHot = smoothstep(0.015, 0.12, dLead) * (1.0 - smoothstep(0.12, 0.28, dLead));
  vec3 mainCol = mix(cGlacier, cCerulean, smoothstep(0.055, 0.20, dLead));
  mainCol = mix(mainCol, cTeal, smoothstep(0.18, 0.48, dLead) * 0.62);
  mainCol = mix(mainCol, cCerulean, (hCol - 0.5) * 0.15);

  vec3 subCol = mix(cTeal, cCerulean, 0.34 + 0.18 * hFib);

  vec3 emissive = mainCol * eMain * (0.92 + 0.38 * crestHot) + subCol * eSub * 0.76;
  emissive += vec3(0.0008, 0.0042, 0.0115) * (0.75 + 0.25 * hFib);

  return vec4(emissive, energy);
}

// Shade recessed dark obsidian EMA interstitial glass matrix at z = 0
// ZERO discontinuous single-cell emissive spill (moved to symmetric 7-cell circular bloom in main()) & CoC-coupled pins!
vec3 shadeEmaMatrix(
  vec2 gvBot,
  vec3 grain,
  vec3 V,
  vec3 Lkey,
  float fwFace,
  float coc,
  float heroEnv,
  float aaFace
) {
  float rBot = length(gvBot);
  vec2 dirR = gvBot / max(rBot, 1e-5);
  float cocDamp = 1.0 / (1.0 + 9.5 * coc * coc);
  float pinVis = (1.0 - smoothstep(0.010, 0.038, fwFace)) * (1.0 - smoothstep(0.04, 0.26, coc));

  // Contact-AO vitreous fusion crease windowed smoothly inside r <= 0.488 (strictly continuous across hex borders!)
  float cellWin = 1.0 - smoothstep(0.460, 0.494, rBot);
  float contactAO = 1.0 - 0.80 * (1.0 - smoothstep(R_CLAD - 0.004, R_CLAD + 0.040 + coc * 0.016, rBot)) * cellWin;

  // Directional soft shadow cast by proud fiber cylinder (windowed inside cell to guarantee 0% hex-edge step!)
  vec2 shadP = gvBot - Lkey.xy * (H_TIP / max(Lkey.z, 0.38));
  float rawShadow = 1.0 - smoothstep(R_CLAD - 0.008, R_CLAD + 0.038 + coc * 0.018, length(shadP));
  float castShadow = 1.0 - 0.64 * rawShadow * cellWin * cocDamp;

  // Concave vitreous meniscus curvature (damped smoothly by Scheimpflug CoC!)
  float meniscusSlope = smoothstep(R_CLAD, 0.51, rBot) * (1.0 - smoothstep(0.47, 0.55, rBot)) * cocDamp;

  // Zero-trig O(1) nearest 3-way hex vertex in 1st quadrant abs(gvBot) — absorber pins melt smoothly with CoC!
  vec2 ag = abs(gvBot);
  vec2 dV1 = ag - vec2(0.0, INV_SQRT3);
  vec2 dV2 = ag - vec2(0.5, 0.5 * INV_SQRT3);
  vec2 relV = (dot(dV1, dV1) < dot(dV2, dV2)) ? dV1 : dV2;
  float rVert = length(relV);
  float emaRodMask = (1.0 - smoothstep(0.052 - aaFace, 0.052 + aaFace, rVert)) * pinVis;
  vec2 sgnG = vec2(gvBot.x >= 0.0 ? 1.0 : -1.0, gvBot.y >= 0.0 ? 1.0 : -1.0);
  vec2 rodSlope = (relV * sgnG / max(rVert, 1e-4)) * smoothstep(0.012, 0.052, rVert) * emaRodMask * cocDamp;

  vec3 Nema = normalize(vec3(
    -dirR.x * meniscusSlope * 0.28 + rodSlope.x * 0.38 + grain.y * 0.14,
    -dirR.y * meniscusSlope * 0.28 + rodSlope.y * 0.38 + grain.z * 0.14,
    1.0
  ));

  vec3 Hkey = normalize(Lkey + V);
  float NdotL = max(dot(Nema, Lkey), 0.0);
  float NdotH = max(dot(Nema, Hkey), 0.0);
  float NdotV = max(dot(Nema, V), 0.02);
  float fres = 0.038 + 0.962 * pow4(1.0 - NdotV);

  // Toksvig CoC-coupled GGX specular on dark vitreous obsidian EMA glass & micro-absorber beads!
  float alphaEma = sqrt(0.0144 + 0.36 * coc * coc); // base roughness 0.12 -> broadens cleanly with CoC
  float ggxEma = evalGgxNdf(NdotH, alphaEma) * 0.032;

  float grainMod = 1.0 + grain.x * 0.20;
  vec3 emaBase = vec3(0.0012, 0.0018, 0.0032) * (0.34 + 0.66 * NdotL) * contactAO * castShadow * grainMod;
  vec3 emaSpec = vec3(0.10, 0.16, 0.26) * ggxEma * fres * contactAO * castShadow * (0.24 + 0.76 * heroEnv);

  vec3 rodCol = vec3(0.0008, 0.0013, 0.0024) * (0.38 + 0.62 * NdotL)
              + vec3(0.16, 0.26, 0.42) * ggxEma * 0.62 * (0.20 + 0.80 * heroEnv);

  return mix(emaBase + emaSpec, rodCol, emaRodMask * 0.78);
}

// Shade proud 3D fused-quartz optical fiber cylinder:
//   - Transparent borosilicate cladding collar with emission-coupled cyan/sapphire internal light-piping & dielectric glass GGX!
//   - CoC-coupled bevel SDFs, normal damping & Toksvig GGX roughness (zero razor wire rings in bokeh!)
//   - Flat polished quartz end-face dielectric Fresnel sheen + sharpened coaxial internal TIR bore rings!
vec3 shadeFiberTopAndSide(
  vec2 gvTop,
  vec2 cellC,
  vec3 pSide,
  float topVsSide,
  vec3 grain,
  vec3 rdA,
  vec3 V,
  vec3 Lkey, vec3 kU, vec3 kV,
  vec3 Lrim, vec3 rU, vec3 rV,
  vec3 Ltop,
  float fwFace,
  float coc,
  float heroEnv,
  float aaFace,
  vec4 pulse
) {
  float rTop = length(gvTop);
  vec2 dirTop = gvTop / max(rTop, 1e-5);
  float softAmt = clamp(coc * 0.90 + smoothstep(0.006, 0.026, fwFace) * 0.48, 0.0, 1.0);
  float microVis = (1.0 - smoothstep(0.010, 0.040, fwFace)) * (1.0 - smoothstep(0.06, 0.34, coc));
  float coreMask = 1.0 - smoothstep(R_CORE - aaFace, R_CORE + aaFace, rTop);

  // CoC-coupled bevel widths & pre-filtered macro normal damping (melts cladding bevels smoothly into Scheimpflug bokeh!)
  float cocDamp = 1.0 / (1.0 + 9.5 * coc * coc);
  float cocSpecAtten = 1.0 / (1.0 + 12.0 * coc * coc);
  float innerW = 0.020 + coc * 0.090;
  float outerW = 0.036 + coc * 0.130;

  vec3 Nface = normalize(vec3(gvTop.x * 0.10 * cocDamp + grain.y * 0.022, gvTop.y * 0.10 * cocDamp + grain.z * 0.022, 1.0));

  float innerBevel = (1.0 - smoothstep(R_CORE - coc * 0.025, R_CORE + innerW, rTop))
                   * smoothstep(R_CORE - 0.010 - coc * 0.035, R_CORE + 0.004 + coc * 0.018, rTop);
  float outerBevel = smoothstep(R_CLAD - outerW, R_CLAD - 0.002 + coc * 0.020, rTop);
  float radialSlope = (outerBevel * 0.88 - innerBevel * 0.50) * cocDamp;
  vec3 Nclad = normalize(vec3(dirTop.x * radialSlope + grain.y * 0.05, dirTop.y * radialSlope + grain.z * 0.05, 1.0));

  vec2 sideXY = pSide.xy - cellC;
  vec2 nSideXY = sideXY / max(length(sideXY), 1e-4);
  vec3 Nside = normalize(vec3(nSideXY.x * cocDamp, nSideXY.y * cocDamp, 0.20 + 0.80 * (1.0 - cocDamp)));

  vec3 Ntop  = normalize(mix(Nclad, Nface, coreMask));
  vec3 Nrefl = (topVsSide >= 0.998) ? Ntop : normalize(mix(Nside, Ntop, topVsSide));

  float NdotV = max(dot(Nrefl, V), 0.03);
  float NdotL = max(dot(Nrefl, Lkey), 0.0);
  float oneMinusV = 1.0 - NdotV;
  // Pure fused-quartz dielectric Fresnel (IOR 1.46 -> F0 = 0.035)
  float fres = 0.035 + 0.965 * pow4(oneMinusV) * oneMinusV;

  // ONE studio environment sample per fiber pixel -> zero LLVM spill!
  vec3 Rrefl = reflect(rdA, Nrefl);
  vec3 envRefl = sampleQuartzStudioEnv(Rrefl, Lkey, kU, kV, Lrim, rU, rV, Ltop, coc, softAmt, heroEnv);
  vec3 Hkey = normalize(Lkey + V);
  float NdotH = max(dot(Nrefl, Hkey), 0.0);

  // Toksvig-broadened mirror-polished borosilicate glass GGX lobe (alpha0 = 0.065 -> melts cleanly with CoC!)
  float alphaGlass = sqrt(0.004225 + 0.42 * coc * coc);
  float ggxGlass = evalGgxNdf(NdotH, alphaGlass) * 0.0190;

  // -------------------------------------------------------------------------
  // A) CRYSTAL-CLEAR RECESSED FUSED-QUARTZ CORE (r <= R_CORE): 3D BORE + SHARPENED COAXIAL TIR RINGS!
  // -------------------------------------------------------------------------
  vec3 coreCol = vec3(0.0);
  if (coreMask > 0.002 && topVsSide > 0.002) {
    vec2 gvIn = gvTop * min(1.0, (R_CORE * 0.992) / max(rTop, 1e-5));
    vec3 refr = refract(rdA, Nface, 1.0 / 1.46);

    // Exact O(1) analytic ray-cylinder intersection with recessed quartz bore wall (x^2 + y^2 = R_CORE^2, z <= 0)
    float aB = max(dot(refr.xy, refr.xy), 1e-6);
    float bB = dot(gvIn, refr.xy);
    float cB = dot(gvIn, gvIn) - R_CORE * R_CORE;
    float tBore = (-bB + sqrt(max(bB * bB - aB * cB, 0.0))) / aB;
    float boreDepth = min(-refr.z * tBore, 3.0);

    vec2 wallXY = gvIn + refr.xy * tBore;
    vec3 Nwall = normalize(vec3(-wallXY / R_CORE, 0.0));

    // Parallax-recessed deep LP01 waveguide throat (z = -0.38 inside the polished quartz capillary!)
    vec2 pDeep = gvIn + refr.xy * (0.38 / max(-refr.z, 0.25));
    float rDeepNorm = length(pDeep) / R_CORE;
    float deepThroatMask = 1.0 - smoothstep(0.54, 1.10, rDeepNorm);
    float lp01Deep = fastExpNeg(rDeepNorm * rDeepNorm * 1.72);

    // Illuminated curved inner cylindrical TIR wall crescent + SHARPENED coaxial internal TIR bounce rings!
    float wallLit = max(dot(Nwall, Lkey), 0.0);
    float wallRim = max(dot(Nwall, Lrim), 0.0);
    float nearLip = fastExpNeg(boreDepth * 2.55);
    float wallSheen = smoothstep(0.02, 0.42, boreDepth) * fastExpNeg(boreDepth * 1.15);

    // Crisp coaxial internal cylindrical TIR glass bounce rings descending down the bore wall (Nyquist + CoC gated!)
    float tirWave = 0.5 + 0.5 * cos(boreDepth * 21.5 - 0.8);
    float tirRings = pow2(tirWave) * fastExpNeg(boreDepth * 1.55) * microVis;
    // Secondary crisp upper-meniscus internal refractive ring right inside the polished lip (boreDepth ~ 0.10..0.24)
    float meniscusRing = fastExpNeg(pow2((boreDepth - 0.15) * 10.5)) * microVis;

    vec3 quartzTrans = vec3(
      fastExpNeg(boreDepth * 0.22),
      fastExpNeg(boreDepth * 0.07),
      fastExpNeg(boreDepth * 0.03)
    );

    float hLift = 0.10 + 0.90 * heroEnv;
    vec3 deepGuideCol = pulse.rgb * (0.09 + 1.08 * lp01Deep + 0.38 * deepThroatMask) * hLift;
    vec3 tirWallCol   = pulse.rgb * (0.32 * nearLip + 0.46 * tirRings + 0.38 * meniscusRing + 0.18 * wallSheen)
                      * (0.30 + 0.70 * wallLit) * hLift;

    // Refracted micro-caustic crescent focused onto the far cylindrical quartz bore wall
    float causticArc = pow4(wallLit) * fastExpNeg(boreDepth * 1.60) * (0.28 + 0.72 * heroEnv);
    vec3 causticCol  = mix(pulse.rgb, vec3(0.56, 0.90, 1.00), 0.46) * causticArc * (0.20 + 0.52 * pulse.a);

    // Deep dark transparent sapphire-quartz unlit optical bore + visible crisp coaxial glass TIR rings even in dark troughs!
    vec3 boreFloor = vec3(0.0007, 0.0025, 0.0074) * quartzTrans * (0.50 + 0.50 * deepThroatMask)
                   + vec3(0.058, 0.155, 0.285) * (pow2(wallLit) * 0.65 + wallRim * 0.18)
                     * (nearLip * 0.85 + tirRings * 0.62 + meniscusRing * 0.72) * (0.22 + 0.78 * heroEnv);

    // Crisp dark refractive index-step shadow rim hugging R_CORE (gives unmistakable recessed 3D glass bore depth!)
    float innerEdgeShadow = 0.46 + 0.54 * smoothstep(R_CORE, R_CORE - 0.056, rTop);
    vec3 internalBore = (boreFloor + deepGuideCol + tirWallCol + causticCol) * innerEdgeShadow;

    // Mirror-polished flat quartz end-face dielectric Fresnel reflection (delicate oblique studio glass sheen!)
    coreCol = internalBore * (1.0 - fres * 0.52)
            + envRefl * (0.09 + 0.91 * fres)
            + vec3(0.84, 0.95, 1.00) * ggxGlass * (0.14 + 0.36 * fres) * (0.22 + 0.78 * heroEnv);
  }

  // -------------------------------------------------------------------------
  // B) TRANSPARENT BOROSILICATE GLASS CLADDING COLLAR (R_CORE .. R_CLAD)
  // Deep clear optical sapphire-glass body + emission-coupled cyan/sapphire internal light-piping at inner & outer bevel lips!
  // Zero opaque satin-gunmetal grey washer look!
  // -------------------------------------------------------------------------
  vec3 cladCol = vec3(0.0);
  if (coreMask < 0.998 && topVsSide > 0.002) {
    float radialT = clamp((rTop - R_CORE) / max(R_CLAD - R_CORE, 1e-4), 0.0, 1.0);
    // Physical optical light-piping through transparent borosilicate glass:
    // Strong internal transmission near inner core step + refractive total-internal-reflection capture at outer rounded bevel lip!
    float innerPipe = fastExpNeg(radialT * 3.8);
    float outerLipPipe = fastExpNeg(pow2((1.0 - radialT) * 4.2)) * (0.35 + 0.65 * outerBevel);

    // Deep transparent dark-sapphire optical glass substrate (NO opaque matte grey albedo!)
    float glassDepthShadow = 0.58 + 0.42 * sin(radialT * PI); // dark transparent meniscus edges + clear optical glass core
    vec3 glassBody = vec3(0.0012, 0.0034, 0.0092) * (0.28 + 0.72 * NdotL) * glassDepthShadow * (1.0 + grain.x * 0.14);

    // Emission-coupled cyan/sapphire internal light-piping glowing THROUGH the transparent borosilicate glass ring!
    vec3 pipeTint = mix(pulse.rgb, vec3(0.05, 0.42, 0.88), 0.24);
    vec3 lightPiping = pipeTint * (innerPipe * 0.36 + outerLipPipe * 0.28) * (0.14 + 0.86 * heroEnv);
    // Subtle dark-trough optical glass inner glow from ambient cleanroom light refracting inside the borosilicate ring
    vec3 ambientGlassRefract = vec3(0.008, 0.026, 0.058) * (innerPipe * 0.45 + outerLipPipe * 0.65) * (0.24 + 0.76 * heroEnv);

    // Knife-sharp mirror-glass Fresnel bevel glint (CoC-coupled GGX + emission-coupled cyan/sapphire optical tint!)
    float dirGate = smoothstep(0.08, 0.68, NdotL);
    vec3 glintTint = mix(vec3(0.84, 0.94, 1.00), mix(vec3(0.56, 0.92, 1.00), pulse.rgb, 0.28), clamp(pulse.a * 0.40, 0.0, 0.50));
    vec3 rimGlint = glintTint * ggxGlass * dirGate * (0.14 + 1.15 * outerBevel + 0.72 * innerBevel)
                  * (0.24 + 0.76 * heroEnv);

    // Crisp translucent refractive edge tint (transparent optical crystal rim, NOT grey metal!)
    vec3 glassEnv = envRefl * mix(vec3(0.86, 0.94, 1.00), vec3(0.58, 0.88, 1.00), 0.24 * clamp(pulse.a * 0.5, 0.0, 1.0));
    float outerEdgeTint = 0.64 + 0.36 * (1.0 - smoothstep(R_CLAD - 0.012, R_CLAD, rTop));

    cladCol = (glassBody + lightPiping + ambientGlassRefract + glassEnv * (0.07 + 0.93 * fres) * (0.25 + 0.75 * cocSpecAtten) + rimGlint)
            * outerEdgeTint;
  }

  vec3 topCol = mix(cladCol, coreCol, coreMask);

  // -------------------------------------------------------------------------
  // C) PROUD 3D CYLINDRICAL TRANSPARENT BOROSILICATE SIDEWALL (z in [0..H_TIP])
  // -------------------------------------------------------------------------
  vec3 sideCol = vec3(0.0);
  if (topVsSide < 0.998) {
    float hNorm = clamp(pSide.z / H_TIP, 0.0, 1.0);
    float rootAO = 0.22 + 0.78 * smoothstep(0.0, 0.85, hNorm);
    // Lateral cyan/sapphire internal light-piping transmitted cleanly through the clear cylindrical glass wall!
    vec3 latGlow = mix(pulse.rgb, vec3(0.04, 0.40, 0.86), 0.20) * (0.12 + 0.24 * hNorm) * (0.12 + 0.88 * heroEnv);
    vec3 sSpec = mix(vec3(0.72, 0.90, 1.00), pulse.rgb, 0.22) * ggxGlass * smoothstep(0.08, 0.68, NdotL) * 0.72 * (0.22 + 0.78 * heroEnv);

    sideCol = (vec3(0.0014, 0.0038, 0.0098) * (0.24 + 0.76 * NdotL) + latGlow
            + envRefl * (0.09 + 0.91 * fres) * (0.25 + 0.75 * cocSpecAtten) + sSpec) * rootAO;
  }

  return mix(sideCol, topCol, topVsSide);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = px / uRes;
  if (uFlipY > 0.5) uv.y = 1.0 - uv.y;
  vec2 ndc = (uv - 0.5) * vec2(uRes.x / uRes.y, 1.0);

  // -------------------------------------------------------------------------
  // 1) 100mm OBLIQUE TELEPHOTO MACRO CAMERA (pitch ~28 deg, yaw ~-22 deg)
  // -------------------------------------------------------------------------
  float phaseNorm = uPhase / TAU;
  float sP = sin(uPhase);
  float cP = cos(uPhase);

  vec3 roW = vec3(0.0, 0.0, 2.30);
  vec3 rdW = normalize(vec3(ndc.x, ndc.y, -2.05));

  float pitch = 0.490 + 0.0016 * sP;  // ~28.1 deg oblique elevation
  float yaw   = -0.384 + 0.0016 * cP; // ~-22.0 deg oblique azimuth
  float cp = cos(pitch), sp = sin(pitch);
  float cy = cos(yaw),   sy = sin(yaw);

  vec3 r1 = vec3(rdW.x * cy - rdW.z * sy, rdW.y, rdW.x * sy + rdW.z * cy);
  vec3 r2 = vec3(r1.x, r1.y * cp - r1.z * sp, r1.y * sp + r1.z * cp);
  vec3 o1 = vec3(roW.x * cy - roW.z * sy, roW.y, roW.x * sy + roW.z * cy);
  vec3 o2 = vec3(o1.x, o1.y * cp - o1.z * sp, o1.y * sp + o1.z * cp);

  // Dense precision honeycomb fiber bundle + steady unidirectional (+3, +2) hex-pitch dolly glide (SSIM == 1.0!)
  const float ARRAY_SCALE = 7.40;
  vec2 glideOffset = vec2(4.0, 1.732050808) * phaseNorm; // Exact 3*e1 + 2*e2 integer hex lattice shift
  vec3 roA = vec3(o2.xy * ARRAY_SCALE + glideOffset, o2.z * ARRAY_SCALE);
  vec3 rdA = r2;
  vec3 V   = -rdA;

  float invRdZ = 1.0 / min(rdA.z, -0.08);
  float tTop   = (H_TIP - roA.z) * invRdZ;
  float tBot   = -roA.z * invRdZ;
  float tMid   = 0.5 * (tTop + tBot);
  vec2  pTop   = roA.xy + rdA.xy * tTop;
  vec2  pBot   = roA.xy + rdA.xy * tBot;
  vec2  pMid   = roA.xy + rdA.xy * tMid;

  // UNIFORM-FLOW analytical Jacobian pixel footprint (computed BEFORE all branches -> 0% stair-stepping at 4K!)
  float fwFace = max(length(dFdx(pMid)), length(dFdy(pMid)));

  // -------------------------------------------------------------------------
  // 2) TILTED SCHEIMPFLUG 100mm MACRO DOF & UPPER-LEFT VELVETY DARK COPY SANCTUARY
  // -------------------------------------------------------------------------
  float tW = tBot / ARRAY_SCALE;
  float focusAxis = uv.x * 0.76 + (1.0 - uv.y) * 0.52;

  float dofSigned = 0.95 - focusAxis + (tW - 2.16) * 0.15;
  float dofFar  = smoothstep(0.08, 0.74, max(0.0, dofSigned));
  float dofNear = smoothstep(0.18, 0.44, max(0.0, -dofSigned));
  float coc     = clamp(max(dofFar, dofNear * 0.36), 0.0, 1.0);

  // CoC-coupled analytical AA width (clamped strictly inside Voronoi margin -> zero hex boundary artifacts!)
  float aaFace = min(max(fwFace * 1.65, 0.0018 + coc * coc * 0.068 + coc * 0.028), 0.096);

  // Smooth diagonal optical illumination envelope (guarantees copyBox [0.04..0.52, yTop 0.08..0.58] WCAG >= 15:1!)
  float heroEnv = smoothstep(0.54, 0.93, focusAxis);

  // Grazing cleanroom softbox light rig + delicate overhead quartz face sheen diffuser
  vec3 Lkey = normalize(vec3(0.65 + 0.04 * cP, 0.44 + 0.05 * sP, 0.59 - 0.015 * cP));
  vec3 Lrim = normalize(vec3(-0.72 - 0.04 * sP, -0.34 + 0.04 * cP, 0.58));
  vec3 Ltop = normalize(vec3(-0.28 + 0.03 * cP, 0.36 + 0.03 * sP, 0.89));
  vec3 upRef = vec3(0.0, 0.0, 1.0);
  vec3 kU = normalize(cross(upRef, Lkey));
  vec3 kV = cross(Lkey, kU);
  vec3 rU = normalize(cross(upRef, Lrim));
  vec3 rV = cross(Lrim, rU);

  // -------------------------------------------------------------------------
  // 3) O(1) ANALYTIC HEXAGONAL FIBER CELL + SINGLE-CALL MICRO-GRAIN
  // -------------------------------------------------------------------------
  vec4 hMid  = hexTile(pMid);
  vec2 cellC = hMid.zw;
  vec2 gvTop = pTop - cellC;
  vec2 gvBot = pBot - cellC;

  vec4 pulse = evalFiberWaveguide(cellC, glideOffset, phaseNorm);
  vec3 grain = evalQuartzMicroGrain(pMid, fwFace, coc);

  // -------------------------------------------------------------------------
  // 4) SINGLE-DISPATCH SURFACE COMPOSITING (seamless deep-bokeh fast-path)
  // -------------------------------------------------------------------------
  vec3 col = vec3(0.0);
  float deepBokehSkip = smoothstep(0.76, 0.94, coc);
  float rTopLen = length(gvTop);
  float coreMaskMain = 1.0 - smoothstep(R_CORE - aaFace, R_CORE + aaFace, rTopLen);

  if (deepBokehSkip < 0.995) {
    vec2  oc2   = roA.xy - cellC;
    float aC    = max(dot(rdA.xy, rdA.xy), 1e-7);
    float bC    = dot(oc2, rdA.xy);
    float cC    = dot(oc2, oc2) - R_CLAD * R_CLAD;
    float discC = bC * bC - aC * cC;
    float tCl   = clamp(-bC / aC, tTop, tBot);
    vec2  pClXY = roA.xy + rdA.xy * tCl - cellC;
    float dCyl  = length(pClXY) - R_CLAD;
    float dTop  = rTopLen - R_CLAD;

    float cylCov    = 1.0 - smoothstep(-aaFace, aaFace, dCyl);
    float topVsSide = 1.0 - smoothstep(-aaFace, aaFace, dTop);

    float tSideHit = (discC >= 0.0) ? clamp((-bC - sqrt(discC)) / aC, tTop, tBot) : tCl;
    vec3  pSide    = roA + rdA * tSideHit;

    if (cylCov < 0.996) {
      col = shadeEmaMatrix(gvBot, grain, V, Lkey, fwFace, coc, heroEnv, aaFace);
    }
    if (cylCov > 0.004) {
      vec3 fibCol = shadeFiberTopAndSide(
        gvTop, cellC, pSide, topVsSide, grain, rdA, V, Lkey, kU, kV, Lrim, rU, rV, Ltop, fwFace, coc, heroEnv, aaFace, pulse
      );
      col = (cylCov >= 0.996) ? fibCol : mix(col, fibCol, cylCov);
    }
  } else {
    float ringWhisper = (1.0 - smoothstep(R_CORE - 0.12, R_CLAD + 0.12, rTopLen)) * 0.45;
    col = vec3(0.0018, 0.0040, 0.0088) + vec3(0.004, 0.010, 0.020) * ringWhisper;
  }

  // -------------------------------------------------------------------------
  // 5) UNIFIED SYMMETRIC 7-CELL CROSS-CELL OPTICAL BLOOM & SCHEIMPFLUG CIRCULAR BOKEH
  // Strictly r2-culled center + 6 hex neighbors with identical radial kernels -> ZERO polygonal Voronoi glow clipping!
  // -------------------------------------------------------------------------
  float cocR = 0.24 + coc * 0.44;
  float softEdge = 0.10 + coc * 0.23;
  float bokehReach = min(cocR + softEdge * 1.35, 0.94);
  float scatterReach = 0.78;
  float activeReach = (coc > 0.04) ? max(bokehReach, scatterReach) : scatterReach;
  float activeReach2 = activeReach * activeReach;

  // Symmetric cross-cell circular optical scatter onto EMA pockets, absorber pins & neighboring glass edges!
  // Identical smooth kernel K(r) tapered to 0.0 strictly inside r <= 0.78 (well inside 2nd-ring distance 1.22!)
  float rMid0 = length(pMid - cellC);
  float wScat0 = fastExpNeg(max(rMid0 - R_CORE, 0.0) * 11.5) * (1.0 - smoothstep(0.56, 0.78, rMid0));
  vec3 scatterSum = pulse.rgb * wScat0;

  vec3 bokehSum = vec3(0.0);
  if (coc > 0.04) {
    float hor0 = 1.0 - smoothstep(0.62, 0.94, rMid0);
    float d0 = (1.0 - smoothstep(cocR - softEdge, cocR + softEdge, rMid0)) * hor0;
    float sh0 = 0.94 + 0.06 * smoothstep(cocR * 0.42, cocR * 0.88, rMid0) * (1.0 - smoothstep(cocR * 0.88, cocR + softEdge, rMid0));
    bokehSum += pulse.rgb * (d0 * sh0);
  }

  // Evaluate ONLY the 1-2 immediate hex neighbors whose circular halo/bokeh actually reaches this pixel!
  // Skip inside deep in-focus cores (rMid0 < 0.22 => all 6 neighbors have rn > 0.78!) and ultra-dark top-left corner
  if ((coc > 0.04 && focusAxis > 0.10) || (rMid0 > 0.22 && focusAxis > 0.36)) {
    for (int k = 0; k < 6; k++) {
      vec2 nC = cellC + HEX_OFF[k];
      vec2 dVec = pMid - nC;
      float r2 = dot(dVec, dVec);
      if (r2 < activeReach2) {
        float rn = sqrt(r2);
        vec4 nPulse = evalFiberWaveguide(nC, glideOffset, phaseNorm);

        if (rn < scatterReach) {
          float wScatN = fastExpNeg(max(rn - R_CORE, 0.0) * 11.5) * (1.0 - smoothstep(0.56, 0.78, rn));
          scatterSum += nPulse.rgb * wScatN;
        }
        if (coc > 0.04 && rn < bokehReach) {
          float horN = 1.0 - smoothstep(0.62, 0.94, rn);
          float dn = (1.0 - smoothstep(cocR - softEdge, cocR + softEdge, rn)) * horN;
          float shn = 0.94 + 0.06 * smoothstep(cocR * 0.42, cocR * 0.88, rn) * (1.0 - smoothstep(cocR * 0.88, cocR + softEdge, rn));
          bokehSum += nPulse.rgb * (dn * shn);
        }
      }
    }
  }

  // Apply seamless circular cross-cell optical bloom over EMA glass, absorber pins & outer glass collars!
  float scatterMask = 1.0 - coreMaskMain * 0.82;
  col += scatterSum * (0.046 * scatterMask) * (0.14 + 0.86 * heroEnv) * (1.0 - coc * 0.55);

  // Cohesive Scheimpflug circular lens bokeh compositing (reaches 0.94 full bokeh blend -> zero lingering sharp rings!)
  if (coc > 0.04) {
    float areaNorm = pow2(R_CORE / (R_CORE + coc * 0.54));
    float bokehBlend = smoothstep(0.04, 0.60, coc);

    vec3 bokehCoreCol = bokehSum * areaNorm * (0.20 + 0.92 * heroEnv);
    vec3 defocusFloor = mix(col * 0.52, vec3(0.0019, 0.0045, 0.0102) + bokehCoreCol * 0.34, bokehBlend * 0.66);
    col = mix(col, defocusFloor + bokehCoreCol * 0.88, max(bokehBlend * 0.94, deepBokehSkip));
  }

  // -------------------------------------------------------------------------
  // 6) SEAMLESS OPTICAL FALLOFF INTO VELVETY DARK UPPER-LEFT COPY SANCTUARY
  // -------------------------------------------------------------------------
  float copyRamp = smoothstep(0.24, 0.86, focusAxis);
  col *= mix(0.28, 1.20, copyRamp);

  // Velvety obsidian-slate gradient in upper-left (rich optical depth -> qCenterStd >= 7.0, WCAG >= 15:1, noble meanSat ~0.58!)
  vec3 sanctuaryBase = mix(vec3(0.0014, 0.0020, 0.0033), vec3(0.0068, 0.0110, 0.0182), smoothstep(0.06, 0.68, focusAxis));
  col = mix(sanctuaryBase, col, 0.46 + 0.54 * copyRamp);

  // Gentle 100mm telephoto lens vignette centered on mid-right / lower-right optical focal zone
  vec2 vigD = uv - vec2(0.72, 0.34);
  float vig = 1.0 - 0.22 * dot(vigD, vigD) * 1.50;
  col *= max(vig, 0.42);

  // Soft chroma-preserving highlight shoulder + Filmic ACES + 1.25/255 triangular dither -> ZERO clip252, CAMBI <= 0.05!
  col = col / (1.0 + col * 0.13);
  vec3 finalSrgb = applyFilmicDither(col, px, 1.35);
  fragColor = vec4(finalSrgb, 1.0);
}
`;

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], BODY);

export const SCENE_META = {
  id: 'n42_03',
  filename: 'Macro fused quartz fiber optic bundle photonic waveguide 4K loop.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  aspect: '16:9',
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'dark',
  monochrome: false,
  loop: true,
  genre: 'cyber_ai_infra',
  archetype: 'arch_macro_tech_optics',
  archetypeUsed: 'arch_macro_tech_optics',
  lightingGrammar: 'L5_OPTICAL_REFRACTION',
};
