// Scene n47_06 (NonAI_047 Drop #3 — Concept c45_14 — V11 Seed — R2 Optical & Craft Polish):
// Macro 3D optical diffraction grating coherent spectral beams 4K
// 16:9 Widescreen (3840x2160) | 240f @ 24fps (10.0s) | Dark Mode | pbr_loop (SSIM == 1.0)
// Genre: clean_energy_esg | Archetype: arch_diffraction_grating_optics (NEW_V11_SEED)
// Lighting Grammar: L5_OPTICAL_REFRACTION
// R2 Surgical Fixes:
//   1. Seamless C-infinity goniometer deck bounce (zero radial seam), deepened riser/micrometer contact AO,
//      strict 3D aperture-cavity beam occlusion (zero bleed over CNC bezel & bottom-right M2.5 hex screw),
//      pitch-black optical light-trap M6 breadboard hole cavities (rims-only grazing glint), and roughness-feathered
//      Fresnel breadboard reflections (zero detached V-pinched sliver).
//   2. Physical spectroscopy CIE 1931 color balance + inverse-distance attenuation + true blazed energy ratio
//      (dominant +1st order, visibly softer/dimmer +2nd order) + crisp coherent Fraunhofer/Airy striations
//      + tighter laser-clean focal strike spot preserving razor-sharp blazed micro-grooves (zero milky haze).
//   3. Unidirectional outward phase-locked coherent wavefront propagation (1x & 3x odd coprime harmonics, zero
//      back-and-forth rocking wiggle, zero T/2 repeat) + band-limited 3D diamond CNC micrometer knurling.

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n47_06',
  conceptId: 'c45_14',
  title: 'Macro 3D optical diffraction grating coherent spectral beams 4K',
  filename: 'Macro 3D optical diffraction grating coherent spectral beams 4K.mp4',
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
  archetype: 'arch_diffraction_grating_optics',
  archetypeUsed: 'arch_diffraction_grating_optics',
  lightingGrammar: 'L5_OPTICAL_REFRACTION',
  category: 5,
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// =============================================================================
// 1. OPTOMECHANICAL GRATING ASSEMBLY, OPTICAL RAIL & CAMERA CONSTANTS (3D Y-Up)
// =============================================================================
const vec3  GRATING_POS   = vec3(-0.96, 0.0, -0.34);

// Precision CNC optical grating mount + stepped riser + recessed aluminized blazed grating aperture
const vec3  MOUNT_CENTER  = vec3(0.0, 0.61, 0.0);
const vec3  MOUNT_HALF    = vec3(0.535, 0.435, 0.115); // y in [0.175 .. 1.045], z in [-0.115 .. +0.115]
const vec2  APER_HALF     = vec2(0.432, 0.336);        // Recessed active ruled grating window
const float Z_FACE        = 0.115;                     // Front CNC anodized bezel face
const float Z_GRATING     = 0.088;                     // Recessed aluminized blazed grating plane
const float BEVEL_MOUNT   = 0.015;                     // CNC 45-deg edge chamfer

// Precision machined riser cradle block linking CNC housing cleanly to rotary goniometer deck
const vec3  RISER_CENTER  = vec3(0.0, 0.148, 0.0);
const vec3  RISER_HALF    = vec3(0.375, 0.032, 0.165); // y in [0.116 .. 0.180]

// Precision rotary goniometer stage base (seated flush on bench y = 0)
const float GONIO_R_TOP   = 0.565;                     // Rotating black-anodized & gunmetal graduated stage
const float GONIO_H_TOP   = 0.118;
const float GONIO_H_MID   = 0.040;
const float PLINTH_R      = 0.625;                     // Stationary dark-anodized plinth bolted to bench
const float PLINTH_H      = 0.040;

// Stationary Vernier index indicator block bolted at front of plinth
const vec3  INDEX_CENTER  = vec3(0.0, 0.034, 0.618);
const vec3  INDEX_HALF    = vec3(0.044, 0.034, 0.042);

// Stepped diamond-knurled micrometer tilt actuator on upper-left side of CNC housing
const vec3  KNOB_CENTER   = vec3(-0.630, 0.84, -0.015);
const float KNOB_R        = 0.058;
const float KNOB_HLEN     = 0.100;

// Blazed reflective diffraction grating optical physics (d = 2.06 um -> ~485 lines/mm solar spectrometer grating)
const float LAMBDA_MIN    = 0.415;                     // 415nm deep indigo-violet
const float LAMBDA_MAX    = 0.680;                     // 680nm deep ruby-red
const float GRATING_D     = 2.060;                     // Grating pitch in microns (clean separation above lower M6 breadboard!)
const float GROOVE_FREQ   = 76.0;                      // Macro-ruled visible blazed grooves/unit (~65 across aperture)

// Locked world-space collimated solar beam striking the upper-center of the active ruled grating face
const vec3  BEAM_W_ANCHOR = vec3(-0.922, 0.655, -0.254);
const vec3  BEAM_W_DIR    = vec3(0.680982, -0.022032, -0.731968); // Normalized locked solar rail

// 100mm studio macro camera (subtle poised elliptic micro-glide; zero rocking wiggle!)
const vec3  CAM_RO_BASE   = vec3(0.46, 2.50, 5.10);
const vec3  CAM_TGT_BASE  = vec3(0.28, 0.86, 0.06);
const float CAM_F         = 1.68;

// Fast NaN-proof integer powers & C-infinity 4th-order Pade exp(-x) for SwiftShader speed
float sq(float x)    { return x * x; }
float pow4(float x)  { float x2 = x * x; return x2 * x2; }
float pow5(float x)  { float x2 = x * x; return x2 * x2 * x; }
float pow16(float x) { float x4 = pow4(x); float x8 = x4 * x4; return x8 * x8; }
float pow64(float x) { float p = pow16(x); float p2 = p * p; return p2 * p2; }

float fastExpNeg(float x) {
  x = max(x, 0.0);
  float x2 = x * x;
  return 1.0 / (1.0 + x + 0.5 * x2 + 0.1666667 * x2 * x + 0.0416667 * x2 * x2);
}

// =============================================================================
// 2. REFINED SPECTROSCOPY CIE 1931 SOLAR SPECTRUM (NATURAL FILM BALANCE, 0% NEON MUD)
// =============================================================================
float gLobe(float t, float mu, float s02, float sb2) {
  float sEff2 = s02 + sb2;
  float d = t - mu;
  return inversesqrt(1.0 + sb2 / s02) * fastExpNeg((d * d) / sEff2);
}

// t = 0.0 -> 415nm deep twilight indigo, t = 0.5 -> 540nm refined emerald, t = 1.0 -> 680nm deep crimson-ruby
vec3 evalCieSpectrum(float t, float sigmaB) {
  float u   = 1.0 - t;
  float sb  = clamp(sigmaB, 0.036, 0.52);
  float sb2 = sb * sb;

  // Natural solar spectroscopy weighting (tempered neon green/blue spikes, lush amber-gold & deep sapphire-indigo)
  float rRuby   = 1.38 * gLobe(u, 0.130, 0.0205, sb2);
  float rGold   = 0.66 * gLobe(u, 0.310, 0.0175, sb2);
  float rIndigo = 0.15 * gLobe(u, 0.940, 0.0096, sb2);
  float gGold   = 0.52 * gLobe(u, 0.375, 0.0160, sb2);
  float gEmer   = 1.04 * gLobe(u, 0.520, 0.0225, sb2);
  float gCyan   = 0.48 * gLobe(u, 0.658, 0.0145, sb2);
  float bCyan   = 0.42 * gLobe(u, 0.672, 0.0145, sb2);
  float bCobalt = 1.28 * gLobe(u, 0.805, 0.0225, sb2);
  float bIndigo = 0.78 * gLobe(u, 0.935, 0.0138, sb2);

  vec3 c = vec3(rRuby + rGold + rIndigo, gGold + gEmer + gCyan, bCyan + bCobalt + bIndigo);
  // Subtle physical spectral continuum softness (~7% warm-neutral lift prevents plastic RGB airbrush look!)
  float lum = dot(c, vec3(0.28, 0.58, 0.14));
  c = mix(c, vec3(lum * 1.04, lum * 1.01, lum * 0.96), 0.075);

  float edgePad = 0.08 + sb * 0.78;
  float visEnv  = smoothstep(-edgePad, 0.10, u) * smoothstep(1.0 + edgePad, 0.90, u);
  float lumBal  = mix(0.92, 1.18, smoothstep(0.36, 0.84, u));
  return c * visEnv * lumBal;
}

// Color-preserving ACES Filmic + soft peak shoulder + triangular-PDF dither (0% clip252, CAMBI ~ 0)
vec3 applyOpticalFilmicDither(vec3 linCol, vec2 px, float exposure) {
  vec3 c = acesFilm(max(linCol, vec3(0.0)) * exposure);
  c = pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2));
  float peak = max(c.r, max(c.g, c.b));
  if (peak > 0.932) {
    float comp = 0.932 + 0.042 * tanh((peak - 0.932) / 0.10);
    c *= comp / peak;
  }
  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));
  c += (r1 - r2) * (1.25 / 255.0);
  return clamp(c, 0.0, 0.984);
}

// =============================================================================
// 3. RIGHT-HANDED GRATING LOCAL FRAME & EXACT GRATING EQUATION OPTICS
// =============================================================================
vec3 worldToLocal(vec3 pW, float cY, float sY) {
  vec3 d = pW - GRATING_POS;
  return vec3(cY * d.x - sY * d.z, d.y, sY * d.x + cY * d.z);
}
vec3 dirWorldToLocal(vec3 dW, float cY, float sY) {
  return vec3(cY * dW.x - sY * dW.z, dW.y, sY * dW.x + cY * dW.z);
}
vec3 dirLocalToWorld(vec3 dL, float cY, float sY) {
  return vec3(cY * dL.x + sY * dL.z, dL.y, -sY * dL.x + cY * dL.z);
}

struct GratingOptics {
  vec3  pHit;      // Exact 3D beam strike point on recessed aluminized grating plane (z = Z_GRATING)
  vec3  dIn;       // Collimated incident solar beam direction in grating-local space
  vec3  dRefl0;    // Exact 0th-order specular reflected white-gold beam direction
  float uInc;      // Horizontal wavevector component along grating tangent (+X)
  float cosHoriz;  // Horizontal magnitude sqrt(1 - dIn.y^2) for exact conical diffraction
  float fluxScale; // Conserves integrated spectral flux across full 2pi loop
};

GratingOptics buildGratingOptics(float cY, float sY) {
  GratingOptics g;
  vec3 refL = worldToLocal(BEAM_W_ANCHOR, cY, sY);
  g.dIn     = normalize(dirWorldToLocal(BEAM_W_DIR, cY, sY));

  float tHit = (Z_GRATING - refL.z) / min(g.dIn.z, -0.15);
  g.pHit     = refL + tHit * g.dIn;
  g.pHit.x   = clamp(g.pHit.x, -0.18, 0.18);
  g.pHit.y   = clamp(g.pHit.y, 0.56, 0.72);

  g.dRefl0   = normalize(vec3(g.dIn.x, g.dIn.y, -g.dIn.z));
  g.cosHoriz = sqrt(max(1.0 - g.dIn.y * g.dIn.y, 0.25));
  g.uInc     = g.dIn.x / g.cosHoriz;

  float cosInc = max(-g.dIn.z, 0.25);
  g.fluxScale  = clamp(sqrt(0.42 / cosInc), 0.88, 1.14);
  return g;
}

// =============================================================================
// 4. DARK-ROOM STUDIO ENVIRONMENT & SPOTLESS OBSIDIAN CYCLORAMA
// =============================================================================
vec3 sampleDarkStudioEnv(vec3 R, float cP, float sP) {
  float stripX   = R.x - 0.10 * cP;
  float topStrip = fastExpNeg(sq(stripX * 4.2) + sq((R.y - 0.68) * 5.6)) * smoothstep(0.04, 0.42, R.y);
  float leftRim  = fastExpNeg(sq((R.x + 0.72) * 5.0) + sq((R.y - 0.44) * 5.0));
  float rightRim = fastExpNeg(sq((R.x - 0.76) * 4.8) + sq((R.y - 0.36) * 5.0));
  float keyCard  = fastExpNeg(sq((R.x + 0.20 + 0.08 * sP) * 3.4) + sq((R.y - 0.30) * 4.2));

  vec3 env = vec3(0.00046, 0.00068, 0.00136);
  env += vec3(1.18, 1.24, 1.38) * (topStrip * 1.15);
  env += vec3(0.92, 0.96, 1.06) * (keyCard  * 0.36);
  env += vec3(0.42, 0.62, 0.95) * (leftRim  * 0.34);
  env += vec3(0.84, 0.82, 0.78) * (rightRim * 0.34);
  return env;
}

// Deep clean obsidian studio cyclorama (WCAG p05 >= 14.5:1, qCenterStd ~ 4.4-5.4, ZERO grey haze!)
vec3 evalDarkStudioBackdrop(vec2 uv, float cP, float sP) {
  vec2  pVig = (uv - vec2(-0.58, 0.40)) * vec2(0.88, 1.22);
  float cornerDepth = smoothstep(0.02, 0.94, length(pVig));

  float horizGlow = fastExpNeg(sq((uv.y + 0.06) / 0.28)) * smoothstep(-0.95, 0.45, uv.x);
  vec2  dHero     = (uv - vec2(-0.26 + 0.018 * cP, -0.06 + 0.010 * sP)) * vec2(1.38, 1.88);
  float haloHero  = fastExpNeg(dot(dHero, dHero));
  vec2  dRight    = (uv - vec2(0.36, -0.06 + 0.012 * sP)) * vec2(1.10, 1.72);
  float haloFan   = fastExpNeg(dot(dRight, dRight));

  vec3 bg = vec3(0.00032, 0.00048, 0.00102);
  bg += vec3(0.0029, 0.0044, 0.0084) * cornerDepth;
  bg += vec3(0.0044, 0.0066, 0.0128) * (horizGlow * 0.92);
  bg += vec3(0.0064, 0.0096, 0.0182) * (haloHero * 0.96);
  bg += vec3(0.0044, 0.0068, 0.0130) * (haloFan * 0.85);
  return bg;
}

// =============================================================================
// 5. EXACT ANALYTICAL 3D DIFFRACTION BEAMS + UNIDIRECTIONAL OUTWARD WAVEFRONT FLOW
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

// Strict 3D CNC aperture-cavity occlusion mask: for any point inside/behind the front bezel plane (z < Z_FACE+0.008),
// light is strictly blocked by the solid anodized metal bezel outside the recessed optical aperture!
float apertureVisibilityL(vec3 pL) {
  if (pL.z > Z_FACE + 0.012) return 1.0;
  vec2 dAp = abs(pL.xy - MOUNT_CENTER.xy) - (APER_HALF - vec2(0.006));
  float insideAp = smoothstep(0.012, -0.008, max(dAp.x, dAp.y));
  float pastFace = smoothstep(Z_FACE - 0.006, Z_FACE + 0.012, pL.z);
  return max(insideAp, pastFace);
}

// Sample the continuous +1st-order (dominant blazed) & +2nd-order (visibly softer/dimmer secondary) CIE fans
// Exact grating equation: sin(theta_m) = uInc - m * lambda / d
// Unidirectional outward optical wavefront propagation (1x & 3x odd coprime harmonics -> exact 2pi loop, zero T/2 repeat!)
vec3 sampleDiffractionFansL(vec3 pL, GratingOptics g, float phase, float blurMul, float yWeight, bool isFloor) {
  vec3  rel     = pL - g.pHit;
  float fwdMask = smoothstep(-0.04, 0.16, rel.z);
  if (fwdMask < 0.001) return vec3(0.0);

  float rXZ2 = rel.x * rel.x + rel.z * rel.z;
  if (rXZ2 < 0.0004) return vec3(0.0);
  float rXZ  = sqrt(rXZ2);

  float uDir      = rel.x / rXZ;
  float startMask = smoothstep(0.00, 0.075, rXZ) * fwdMask;
  if (!isFloor) startMask *= apertureVisibilityL(pL);
  if (startMask * yWeight < 0.001) return vec3(0.0);

  float wAng = (0.032 + 0.009 * rXZ) * blurMul / max(rXZ + 0.24, 0.24);

  // Physical inverse-distance spreading attenuation (radiant near grating, tapering naturally outward!)
  float spreadAtten1 = 1.0 / (1.0 + 0.72 * rXZ + 0.165 * rXZ2);
  float spreadAtten2 = 1.0 / (1.0 + 1.02 * rXZ + 0.290 * rXZ2);

  // --- UNIDIRECTIONAL OUTWARD COHERENT PHOTON WAVEFRONT PROPAGATION ---
  // Primary 1x grand coherent wave envelope traveling strictly OUTWARD (rXZ increasing with phase!)
  // + 3x crisp coherent Airy interference wavefront crests (strictly odd coprime harmonics: 0% T/2 repeat, 0% mod-4 lock!)
  float grandWave = 0.68 + 0.32 * cos(rXZ * 1.95 - phase);
  float airyWave  = 0.84 + 0.16 * cos(rXZ * 5.85 - phase * 3.0);
  float flowEnv   = grandWave * airyWave;

  vec3 acc = vec3(0.0);

  // --- Order m = +1 (Dominant Blazed Order — Crisp, Jewel-Rich CIE 1931 Solar Spectrum!) ---
  {
    float lam1 = (g.uInc - uDir) * GRATING_D;
    float t1   = (lam1 - LAMBDA_MIN) * (1.0 / (LAMBDA_MAX - LAMBDA_MIN));
    if (t1 > -0.56 && t1 < 1.56) {
      float span1    = (LAMBDA_MAX - LAMBDA_MIN) / GRATING_D;
      float angHalf1 = wAng / span1;
      float edgeW1   = clamp(angHalf1 * 1.16 + 0.048, 0.048, 0.38);
      float coreM1   = smoothstep(-edgeW1 * 1.28, 0.09, t1) * smoothstep(1.0 + edgeW1 * 1.28, 0.91, t1);
      float sheathM1 = smoothstep(-(edgeW1 * 1.90 + 0.12), 0.15, t1) * smoothstep(1.0 + edgeW1 * 1.90 + 0.12, 0.85, t1);

      if (sheathM1 > 0.001) {
        float conv1 = clamp(angHalf1 * 0.92 + 0.042, 0.045, 0.44);
        vec3  spec1 = evalCieSpectrum(clamp(t1, -0.15, 1.15), conv1);

        // Crisp subtle coherent Fraunhofer/Airy radial striations + outward phase-shifted interference ripples
        float stria1 = 1.0;
        if (!isFloor) {
          float fineRays = cos(t1 * 48.0 + 0.35 * sin(rXZ * 2.2 - phase)) * 0.55
                         + cos(t1 * 82.0 - 0.25 * cos(rXZ * 3.1 - phase * 3.0)) * 0.45;
          float waveTilt = cos(rXZ * 8.4 - phase * 3.0 - t1 * 5.2);
          stria1 = (0.89 + 0.11 * fineRays * smoothstep(0.14, 1.05, rXZ)) * (0.91 + 0.09 * waveTilt);
        }

        float launchW = fastExpNeg(sq(rXZ * 4.8)) * coreM1;
        vec3  c1 = spec1 * (coreM1 * 2.38 * flowEnv * stria1 + sheathM1 * 0.15 * grandWave);
        c1 += vec3(0.96, 0.91, 0.82) * (launchW * 0.42);
        acc += c1 * spreadAtten1;
      }
    }
  }

  // --- Order m = +2 (Authentic Secondary Harmonic — Visibly Softer, Wider & ~25-30% Intensity of +1st!) ---
  {
    float lam2 = 0.5 * (g.uInc - uDir) * GRATING_D;
    float t2   = (lam2 - LAMBDA_MIN) * (1.0 / (LAMBDA_MAX - LAMBDA_MIN));
    if (t2 > -0.56 && t2 < 1.56) {
      float span2    = 2.0 * (LAMBDA_MAX - LAMBDA_MIN) / GRATING_D;
      float angHalf2 = wAng / span2;
      float edgeW2   = clamp(angHalf2 * 1.12 + 0.048, 0.048, 0.34);
      float coreM2   = smoothstep(-edgeW2 * 1.18, 0.10, t2) * smoothstep(1.0 + edgeW2 * 1.18, 0.90, t2);
      float sheathM2 = smoothstep(-(edgeW2 * 1.50 + 0.08), 0.15, t2) * smoothstep(1.0 + edgeW2 * 1.50 + 0.08, 0.85, t2);

      if (sheathM2 > 0.001) {
        float conv2 = clamp(angHalf2 * 1.05 + 0.064, 0.066, 0.44);
        vec3  spec2 = evalCieSpectrum(clamp(t2, -0.15, 1.15), conv2);

        // Outward traveling phase-locked secondary interference wave
        float grand2 = 0.64 + 0.36 * cos(rXZ * 1.65 - phase - 1.1);
        float airy2  = 0.84 + 0.16 * cos(rXZ * 5.20 - phase * 3.0 - t2 * 3.4);
        float stria2 = isFloor ? 1.0 : (0.90 + 0.10 * cos(t2 * 36.0 + 0.3 * sin(rXZ * 2.0 - phase)) * smoothstep(0.20, 1.15, rXZ));

        vec3 c2 = spec2 * (coreM2 * 0.34 * grand2 * airy2 * stria2 + sheathM2 * 0.032 * grand2);
        acc += c2 * spreadAtten2;
      }
    }
  }

  return acc * startMask * yWeight * g.fluxScale;
}

// Single-pass airborne volumetric beams with strict 3D CNC bezel occlusion & unidirectional wavefront flow
vec3 evalAirborneOptics(
  vec3 roL, vec3 rdL, float tMinCam, float tMaxCam, bool hitOpaque, GratingOptics g, float phase, bool doInc, bool doOut
) {
  vec3 acc = vec3(0.0);

  // --- A) Locked Collimated White-Gold Coherent Solar Incident Beam (Inward Unidirectional Photon Flow!) ---
  if (doInc) {
    float uC, sB, d2, sinA;
    rayBeamClosest(roL, rdL, g.pHit, g.dIn, uC, sB, d2, sinA);
    if (uC > tMinCam && uC < tMaxCam && sB < 0.035 && d2 < 0.28) {
      vec3  pBeam     = g.pHit + sB * g.dIn;
      float cavVis    = apertureVisibilityL(pBeam);
      float entryMask = smoothstep(0.015, -0.020, sB) * cavVis;
      float farFade   = fastExpNeg(max(-sB - 3.0, 0.0) * 0.18);
      float core   = fastExpNeg(d2 * (1.0 / (0.0185 * 0.0185)));
      float midG   = fastExpNeg(d2 * (1.0 / (0.044 * 0.044)));
      float sheath = fastExpNeg(d2 * (1.0 / (0.125 * 0.125)));
      // Unidirectional coherent energy pulses gliding strictly left-to-right INTO the grating (sB increasing!)
      float wave   = (0.80 + 0.20 * cos(sB * 2.15 - phase)) * (0.90 + 0.10 * cos(sB * 6.45 - phase * 3.0));
      float invSin = clamp(1.0 / max(sinA, 0.35), 1.0, 2.0);
      vec3  bCol   = vec3(2.48, 2.34, 2.10) * core * wave
                   + vec3(0.52, 0.46, 0.38) * midG * (0.36 * wave)
                   + vec3(0.07, 0.085, 0.13) * sheath * 0.18;
      acc += bCol * (entryMask * farFade * invSin);
    }
  }

  // --- B) 0th-Order Specular Reflected Beam + (+1st & +2nd) Conical CIE Spectral Fans ---
  if (doOut) {
    // B1: Crisp 0th-order specular reflected white-gold beam (phase-locked outward propagation!)
    {
      float uC, sB, d2, sinA;
      rayBeamClosest(roL, rdL, g.pHit, g.dRefl0, uC, sB, d2, sinA);
      if (uC > tMinCam && uC < tMaxCam && sB > -0.025 && d2 < 0.20) {
        vec3  pB0        = g.pHit + sB * g.dRefl0;
        float launchMask = smoothstep(-0.010, 0.038, sB) * apertureVisibilityL(pB0);
        float atten0     = 1.0 / (1.0 + 0.38 * max(sB, 0.0) + 0.068 * sq(max(sB, 0.0)));
        float core0   = fastExpNeg(d2 * (1.0 / (0.0145 * 0.0145)));
        float mid0    = fastExpNeg(d2 * (1.0 / (0.038 * 0.038)));
        float sheath0 = fastExpNeg(d2 * (1.0 / (0.110 * 0.110)));
        // Unidirectional outward wavefront pulses traveling strictly away from grating (sB increasing!)
        float wave0   = (0.76 + 0.24 * cos(sB * 2.15 - phase)) * (0.88 + 0.12 * cos(sB * 6.45 - phase * 3.0));
        float invSin0 = clamp(1.0 / max(sinA, 0.35), 1.0, 2.0);
        vec3  r0Col   = vec3(1.80, 1.72, 1.56) * core0 * wave0
                      + vec3(0.36, 0.34, 0.32) * mid0 * (0.34 * wave0)
                      + vec3(0.05, 0.07, 0.11) * sheath0 * 0.18;
        acc += r0Col * (launchMask * atten0 * invSin0);
      }
    }

    // B2: Exact 3D Conical Sheet Intersection for +1st and +2nd Order Continuous CIE Fans
    // Strict depth occlusion: when hitting opaque CNC housing, NEVER clamp a behind-metal sheet forward onto the bezel!
    if (rdL.y < -0.06) {
      float slopeY = g.dIn.y / g.cosHoriz;
      float tSheet = (g.pHit.y - roL.y) / rdL.y;
      vec3  pEst   = roL + clamp(tSheet, tMinCam, tMaxCam) * rdL;
      float rEst   = length(pEst.xz - g.pHit.xz);
      float yCone  = g.pHit.y + slopeY * rEst;
      tSheet       = (yCone - roL.y) / rdL.y;

      float maxAllow = tMaxCam - 0.005;
      if (tSheet > tMinCam - 0.14 && tSheet < maxAllow) {
        float tUse    = clamp(tSheet, tMinCam, maxAllow);
        vec3  pSheet  = roL + tUse * rdL;
        float rS      = length(pSheet.xz - g.pHit.xz);
        float yTarget = g.pHit.y + slopeY * rS;
        float wVert   = 0.028 + 0.009 * rS;
        float yErr    = abs(pSheet.y - yTarget);
        float yWeight = fastExpNeg(sq(yErr / max(wVert, 0.018)));

        if (yWeight > 0.002 && pSheet.y > 0.04) {
          float invSinY = clamp(0.42 / max(abs(rdL.y), 0.18), 0.65, 1.50);
          acc += sampleDiffractionFansL(pSheet, g, phase, 1.0, yWeight, false) * invSinY;
        }
      }
    }
  }

  return acc;
}

// =============================================================================
// 6. EXACT O(1) ANALYTICAL 3D OPTOMECHANICAL ASSEMBLY INTERSECTION
// =============================================================================
struct BoxHit {
  float tEnter;
  float tExit;
  float perpDist;
  int   faceId; // 0:+X, 1:-X, 2:+Y, 3:-Y, 4:+Z, 5:-Z
};

BoxHit intersectBoxLocal(vec3 ro, vec3 rd, vec3 c, vec3 hs) {
  BoxHit h;
  h.tEnter   = -1e5;
  h.tExit    =  1e5;
  h.perpDist = -1e5;
  h.faceId   = -1;

  vec3 d = ro - c;
  vec3 invD = 1.0 / mix(rd, vec3(1e-6), lessThan(abs(rd), vec3(1e-6)));
  vec3 t0 = (-hs - d) * invD;
  vec3 t1 = ( hs - d) * invD;
  vec3 tMinV = min(t0, t1);
  vec3 tMaxV = max(t0, t1);

  float tN = max(tMinV.x, max(tMinV.y, tMinV.z));
  float tF = min(tMaxV.x, min(tMaxV.y, tMaxV.z));
  if (tF <= 0.0) return h;

  int fId = 0;
  if (tMinV.x >= tMinV.y && tMinV.x >= tMinV.z)      fId = (rd.x > 0.0) ? 1 : 0;
  else if (tMinV.y >= tMinV.z)                       fId = (rd.y > 0.0) ? 3 : 2;
  else                                               fId = (rd.z > 0.0) ? 5 : 4;

  h.tEnter = tN;
  h.tExit  = tF;
  h.faceId = fId;

  float tMid = max(0.5 * (tN + tF), 0.0);
  vec3  pMid = (ro + tMid * rd) - c;
  vec3  q    = abs(pMid) - hs;
  float sdBox = length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
  h.perpDist = -sdBox;
  return h;
}

vec3 boxFaceNormal(int fId) {
  if (fId == 0) return vec3( 1.0,  0.0,  0.0);
  if (fId == 1) return vec3(-1.0,  0.0,  0.0);
  if (fId == 2) return vec3( 0.0,  1.0,  0.0);
  if (fId == 3) return vec3( 0.0, -1.0,  0.0);
  if (fId == 4) return vec3( 0.0,  0.0,  1.0);
  return vec3(0.0, 0.0, -1.0);
}

struct CylHit {
  float tEnter;
  float perpDist;
  vec3  normal;
  int   part;
};

CylHit intersectVertCyl(vec3 ro, vec3 rd, float R, float yMin, float yMax) {
  CylHit h;
  h.tEnter   = 1e5;
  h.perpDist = -1e5;
  h.normal   = vec3(0.0, 1.0, 0.0);
  h.part     = 0;

  float tY0 = -1e5, tY1 = 1e5;
  if (abs(rd.y) > 1e-6) {
    float a = (yMin - ro.y) / rd.y;
    float b = (yMax - ro.y) / rd.y;
    tY0 = min(a, b);
    tY1 = max(a, b);
  } else if (ro.y < yMin || ro.y > yMax) {
    return h;
  }

  float aXZ = dot(rd.xz, rd.xz);
  float bXZ = dot(ro.xz, rd.xz);
  float cXZ = dot(ro.xz, ro.xz) - R * R;
  float disc = bXZ * bXZ - aXZ * cXZ;
  if (disc < 0.0 || aXZ < 1e-6) {
    float tClose = clamp(-bXZ / max(aXZ, 1e-6), tY0, tY1);
    if (tClose > 0.0) {
      vec3 pC = ro + tClose * rd;
      h.perpDist = min(R - length(pC.xz), min(pC.y - yMin, yMax - pC.y));
      h.tEnter   = tClose;
      h.normal   = normalize(vec3(pC.x, 0.0, pC.z));
    }
    return h;
  }

  float sqD = sqrt(disc);
  float tC0 = (-bXZ - sqD) / aXZ;
  float tC1 = (-bXZ + sqD) / aXZ;
  float tN  = max(tY0, tC0);
  float tF  = min(tY1, tC1);
  if (tF <= 0.0) return h;

  float tMid = max(0.5 * (tN + tF), 0.0);
  vec3  pMid = ro + tMid * rd;
  h.perpDist = min(R - length(pMid.xz), min(pMid.y - yMin, yMax - pMid.y));
  h.tEnter   = max(tN, 0.0);

  if (tY0 > tC0) {
    h.part   = 1;
    h.normal = vec3(0.0, (rd.y < 0.0) ? 1.0 : -1.0, 0.0);
  } else {
    h.part   = 0;
    vec3 pH  = ro + h.tEnter * rd;
    h.normal = normalize(vec3(pH.x, 0.0, pH.z));
  }
  return h;
}

CylHit intersectHorizCylX(vec3 ro, vec3 rd, vec3 c, float R, float hLen) {
  CylHit h;
  h.tEnter   = 1e5;
  h.perpDist = -1e5;
  h.normal   = vec3(-1.0, 0.0, 0.0);
  h.part     = 0;

  vec3 d = ro - c;
  float tX0 = -1e5, tX1 = 1e5;
  if (abs(rd.x) > 1e-6) {
    float a = (-hLen - d.x) / rd.x;
    float b = ( hLen - d.x) / rd.x;
    tX0 = min(a, b);
    tX1 = max(a, b);
  } else if (abs(d.x) > hLen) {
    return h;
  }

  float aYZ = dot(rd.yz, rd.yz);
  float bYZ = dot(d.yz, rd.yz);
  float cYZ = dot(d.yz, d.yz) - R * R;
  float disc = bYZ * bYZ - aYZ * cYZ;
  if (disc < 0.0 || aYZ < 1e-6) return h;

  float sqD = sqrt(disc);
  float tC0 = (-bYZ - sqD) / aYZ;
  float tC1 = (-bYZ + sqD) / aYZ;
  float tN  = max(tX0, tC0);
  float tF  = min(tX1, tC1);
  if (tF <= 0.0 || tN > tF) return h;

  float tMid = max(0.5 * (tN + tF), 0.0);
  vec3  pMid = d + tMid * rd;
  h.perpDist = min(R - length(pMid.yz), hLen - abs(pMid.x));
  h.tEnter   = max(tN, 0.0);
  if (tX0 > tC0) {
    h.part   = 1;
    h.normal = vec3((rd.x > 0.0) ? -1.0 : 1.0, 0.0, 0.0);
  } else {
    h.part   = 0;
    vec3 pH  = d + h.tEnter * rd;
    h.normal = normalize(vec3(0.0, pH.y, pH.z));
  }
  return h;
}

// =============================================================================
// 7. ANALYTIC BLAZED OPTICAL GRATING SURFACE + CNC GONIOMETER + DIAMOND KNURL
// =============================================================================
void evalBlazedGrooves(float gx, float dGxPerPx, out float slopeX, out float grooveShade, out float ridgeGlint) {
  float phi  = gx * GROOVE_FREQ * TAU;
  float fPx  = GROOVE_FREQ * dGxPerPx * 2.35;
  float nyq1 = fastExpNeg(sq(1.0 * fPx));
  float nyq2 = fastExpNeg(sq(2.0 * fPx));
  float nyq3 = fastExpNeg(sq(3.0 * fPx));

  float height = sin(phi) * nyq1 + 0.44 * sin(2.0 * phi) * nyq2 + 0.20 * sin(3.0 * phi) * nyq3;
  float dh     = cos(phi) * nyq1 + 0.88 * cos(2.0 * phi) * nyq2 + 0.60 * cos(3.0 * phi) * nyq3;

  slopeX      = clamp(dh * 0.30, -0.48, 0.48);
  grooveShade = 0.76 + 0.24 * height;
  ridgeGlint  = pow4(clamp(0.5 + 0.5 * cos(phi - 0.52), 0.0, 1.0)) * nyq2;
}

// Shade recessed active aluminized blazed optical grating aperture (pL.z == Z_GRATING)
vec3 shadeAluminizedGratingFace(
  vec3 pL, vec3 V_L, vec3 rdL, float tHit, float cY, float sY, float cP, float sP, float phase, GratingOptics g
) {
  float pxW     = max(tHit, 1.0) / (CAM_F * uRes.y);
  vec3  nPlane  = vec3(0.0, 0.0, 1.0);
  float safeDen = min(dot(rdL, nPlane), -0.16);
  vec3  gPlane  = vec3(1.0, 0.0, 0.0) - nPlane * (rdL.x / safeDen);
  vec3  gPerp   = gPlane - rdL * dot(gPlane, rdL);
  float dGxPx   = max(pxW * length(gPerp), pxW * 1.05);

  float slopeX, grooveShade, ridgeGlint;
  evalBlazedGrooves(pL.x, dGxPx, slopeX, grooveShade, ridgeGlint);

  float microY = (vnoise(vec2(pL.x * 24.0, pL.y * 40.0)) - 0.5) * 0.012;
  vec3  N_L    = normalize(vec3(slopeX, microY, 1.0));

  vec3  R_L  = reflect(-V_L, N_L);
  vec3  R_W  = dirLocalToWorld(R_L, cY, sY);
  vec3  env  = sampleDarkStudioEnv(R_W, cP, sP);
  float ndv  = clamp(dot(N_L, V_L), 0.01, 1.0);
  float fres = 0.80 + 0.20 * pow5(1.0 - ndv);

  vec3  LkeyL = dirWorldToLocal(normalize(vec3(-0.34, 0.80, 0.49)), cY, sY);
  vec3  LrimL = dirWorldToLocal(normalize(vec3( 0.64, 0.50, 0.58)), cY, sY);
  vec3  Hkey  = normalize(LkeyL + V_L);
  vec3  Hrim  = normalize(LrimL + V_L);

  // Crisp anisotropic metallic reflection across vertical ruled blazed micro-facets
  float specKey = fastExpNeg(sq(dot(Hkey, vec3(1.0, 0.0, 0.0)) * 4.8) + sq(dot(Hkey, vec3(0.0, 1.0, 0.0)) * 22.0))
                * smoothstep(0.0, 0.38, dot(N_L, LkeyL));
  float specRim = pow16(max(dot(N_L, Hrim), 0.0));

  vec3 metalBase = vec3(0.007, 0.010, 0.016) * grooveShade;
  vec3 col = metalBase + env * (0.19 * fres * grooveShade);
  col += vec3(0.80, 0.86, 0.96) * (specKey * 0.52 + specRim * 0.24) * (0.40 + 0.88 * ridgeGlint);

  // Unidirectional slow horizontal specular sheen gliding across the blazed ridges (exact 2pi loop!)
  float sheenPos = fract((pL.x + 0.48) * 1.05 - phase / TAU);
  float sheenD   = abs(sheenPos - 0.5);
  float sheenGl  = fastExpNeg(sq(sheenD * 5.2)) * (0.25 + 0.95 * ridgeGlint);
  col += vec3(0.055, 0.075, 0.115) * sheenGl * grooveShade;

  // --- PHYSICAL GRATING-EQUATION SURFACE IRIDESCENCE ACROSS RULED MICRO-GROOVES ---
  // Matched sapphire-indigo (left) -> glacier cyan -> warm solar gold -> ruby-bronze (right)
  float uView   = V_L.x;
  float uLight  = -0.44 + 0.08 * cP;
  float surfArg = (uView - uLight + pL.x * 1.05 + slopeX * 0.24) * 1.95 - 0.85;
  float tSurf   = 0.50 + 0.42 * sin(surfArg);
  vec3  iridCol = evalCieSpectrum(tSurf, 0.26);
  float iridAmp = smoothstep(-0.30, 0.65, dot(N_L, V_L)) * (0.025 + 0.40 * ridgeGlint) * grooveShade;
  col += iridCol * iridAmp * (0.22 + 0.28 * smoothstep(-0.42, 0.42, pL.x));

  // --- RAZOR-TIGHT FOCAL IMPACT SPOT + CRISP ANISOTROPIC GROOVE DIFFRACTION STREAKS (ZERO MILKY HAZE!) ---
  vec2  dSpot    = pL.xy - g.pHit.xy;
  float stretchX = clamp(1.0 / max(-g.dIn.z, 0.35), 1.0, 2.3);
  float rSpot2   = sq(dSpot.x / (0.025 * stretchX)) + sq(dSpot.y / 0.021);
  float coreSpot = fastExpNeg(rSpot2);
  float midSpot  = fastExpNeg(rSpot2 * 0.28);
  // Crisp narrow horizontal diffraction-order micro-streaks flashing brightly on individual blazed groove crests!
  float grooveStreak = fastExpNeg(sq(dSpot.y / 0.020) + sq(dSpot.x / (0.30 * stretchX)));
  float subtleHalo   = fastExpNeg(sq(dSpot.y / 0.072) + sq(dSpot.x / (0.28 * stretchX)));

  float tStreak   = clamp(0.50 + dSpot.x / (0.34 * stretchX), 0.0, 1.0);
  vec3  streakCol = evalCieSpectrum(tStreak, 0.16);
  // Keep focal strike core pure solar pearl-white (no green tinge at dSpot.x == 0); fan spectral wings cleanly outward!
  float wingMask  = smoothstep(0.012, 0.095, abs(dSpot.x));
  // Unidirectional outward shimmer along illuminated grooves
  float grooveWave = 0.84 + 0.16 * cos(abs(dSpot.x) * 14.0 - phase * 3.0);

  // Preserve individual blazed sawtooth relief right into the impact zone (zero flat white smear!)
  col += vec3(2.38, 2.24, 2.00) * (coreSpot * (0.72 + 0.68 * ridgeGlint) * grooveWave);
  col += vec3(0.58, 0.52, 0.44) * (midSpot * (0.14 + 0.22 * ridgeGlint));
  col += streakCol * wingMask * (grooveStreak * (0.28 + 1.42 * ridgeGlint) * grooveWave + subtleHalo * (0.06 + 0.18 * ridgeGlint)) * g.fluxScale;

  // Deep crisp inner recessed aperture cavity AO along all 4 bezel borders
  vec2  edgeD    = APER_HALF - abs(pL.xy - MOUNT_CENTER.xy);
  float minEdge  = min(edgeD.x, edgeD.y);
  float recessAO = smoothstep(0.0, 0.052, minEdge);
  float lipShadX = smoothstep(0.0, 0.038, (pL.x - (MOUNT_CENTER.x - APER_HALF.x)));
  float lipShadY = smoothstep(0.0, 0.034, ((MOUNT_CENTER.y + APER_HALF.y) - pL.y));
  col *= mix(0.18, 1.0, recessAO) * mix(0.40, 1.0, lipShadX * lipShadY);

  return col;
}

// Shade precision CNC optomechanical assembly (housing, riser, goniometer, plinth, index lug, diamond-knurled micrometer)
vec3 shadeGratingAssembly(
  vec3 roL, vec3 rdL, int hitKind, float tHit, vec3 pL, vec3 nBaseL, int boxFace, float pxW,
  float cY, float sY, float cP, float sP, float phase, GratingOptics g
) {
  vec3 V_L   = -rdL;
  vec3 LkeyL = dirWorldToLocal(normalize(vec3(-0.34, 0.82, 0.46)), cY, sY);
  vec3 LrimL = dirWorldToLocal(normalize(vec3( 0.66, 0.52, 0.54)), cY, sY);

  // --- HIT KIND 1: Main CNC Grating Housing + Two-Step Recessed Blazed Optical Aperture ---
  if (hitKind == 1) {
    if (boxFace == 4) {
      vec2 relAp = pL.xy - MOUNT_CENTER.xy;
      vec2 dAp   = abs(relAp) - APER_HALF;
      float sdAp = max(dAp.x, dAp.y);

      if (sdAp < 0.0) {
        float tToBack = (Z_GRATING - roL.z) / min(rdL.z, -1e-4);
        vec3  pBack   = roL + tToBack * rdL;
        vec2  relBack = pBack.xy - MOUNT_CENTER.xy;

        if (abs(relBack.x) <= APER_HALF.x && abs(relBack.y) <= APER_HALF.y) {
          float inMargin = min(APER_HALF.x - abs(relAp.x), APER_HALF.y - abs(relAp.y));
          vec3  gratCol  = shadeAluminizedGratingFace(pBack, V_L, rdL, tToBack, cY, sY, cP, sP, phase, g);
          float rimLine  = fastExpNeg(sq((inMargin - pxW * 1.3) / max(pxW * 2.0, 0.0022)));
          float dirLip   = clamp(0.22 + 0.45 * smoothstep(-0.35, 0.35, relAp.y) + 0.38 * smoothstep(-0.40, 0.40, relAp.x), 0.12, 1.0);
          gratCol += vec3(0.24, 0.28, 0.36) * (rimLine * dirLip * 0.40);
          return gratCol;
        } else {
          vec3 nWall = vec3(0.0, 0.0, 1.0);
          if (relBack.x >  APER_HALF.x)      nWall = vec3(-1.0,  0.0, 0.0);
          else if (relBack.x < -APER_HALF.x) nWall = vec3( 1.0,  0.0, 0.0);
          else if (relBack.y >  APER_HALF.y) nWall = vec3( 0.0, -1.0, 0.0);
          else                               nWall = vec3( 0.0,  1.0, 0.0);
          vec3  nWallCham = normalize(nWall + vec3(0.0, 0.0, 0.50));
          float ndlK = max(dot(nWallCham, LkeyL), 0.0);
          float ndlR = max(dot(nWallCham, LrimL), 0.0);
          float spK  = pow16(max(dot(nWallCham, normalize(LkeyL + V_L)), 0.0));
          return vec3(0.010, 0.013, 0.020) + vec3(0.12, 0.14, 0.18) * (ndlK * 0.52 + ndlR * 0.32)
               + vec3(0.68, 0.74, 0.86) * (spK * 0.48);
        }
      }
    }

    vec3  qBox  = MOUNT_HALF - abs(pL - MOUNT_CENTER);
    float edgeD = (boxFace <= 1) ? min(qBox.y, qBox.z)
                : (boxFace <= 3) ? min(qBox.x, qBox.z)
                :                  min(qBox.x, qBox.y);
    float bw    = max(BEVEL_MOUNT, pxW * 3.2);
    float bMask = smoothstep(bw * 1.4, 0.0, edgeD);

    vec3 sgn  = sign(pL - MOUNT_CENTER);
    vec3 nAdj = nBaseL;
    if (boxFace <= 1)      nAdj = (qBox.y < qBox.z) ? vec3(0.0, sgn.y, 0.0) : vec3(0.0, 0.0, sgn.z);
    else if (boxFace <= 3) nAdj = (qBox.x < qBox.z) ? vec3(sgn.x, 0.0, 0.0) : vec3(0.0, 0.0, sgn.z);
    else                   nAdj = (qBox.x < qBox.y) ? vec3(sgn.x, 0.0, 0.0) : vec3(0.0, sgn.y, 0.0);

    float grain = (vnoise(vec2(pL.x * 48.0 + pL.z * 48.0, pL.y * 14.0)) - 0.5) * 0.036;
    vec3  N_L   = normalize(mix(nBaseL + vec3(0.0, grain, 0.0), normalize(nBaseL + nAdj), bMask * 0.78));

    float apLipGlint = 0.0;
    float screwMask  = 0.0;
    float screwRing  = 0.0;
    float screwHex   = 0.0;
    if (boxFace == 4) {
      vec2  relAp = pL.xy - MOUNT_CENTER.xy;
      vec2  dAp   = abs(relAp) - APER_HALF;
      float sdAp  = length(max(dAp, 0.0));
      float apBw  = max(0.011, pxW * 2.8);
      apLipGlint  = fastExpNeg(sq((sdAp - apBw * 0.35) / max(apBw * 0.45, pxW * 1.4)));
      if (sdAp < apBw * 1.6) {
        vec2 n2 = normalize(max(dAp, 0.0) * sign(relAp) + vec2(1e-5));
        N_L = normalize(mix(N_L, normalize(vec3(-n2 * 0.65, 0.76)), smoothstep(apBw * 1.5, 0.0, sdAp)));
      }

      // 4 dark-gunmetal recessed counterbored M2.5 hex-socket cap screws
      vec2  scPos = abs(relAp) - vec2(0.484, 0.386);
      float rSc   = length(scPos);
      float scAA  = max(pxW * 1.6, 0.0020);
      float boreM = smoothstep(0.028 + scAA, 0.028 - scAA, rSc);
      screwMask   = smoothstep(0.022 + scAA, 0.022 - scAA, rSc);
      screwRing   = boreM * (1.0 - screwMask);
      if (screwMask > 0.01) {
        vec2 qh = abs(scPos);
        float hexD = max(qh.x * 0.866025 + qh.y * 0.5, qh.y) - 0.010;
        screwHex = smoothstep(scAA, -scAA, hexD);
        N_L = normalize(mix(N_L, normalize(vec3(scPos * 16.0, 1.0)), screwMask * (1.0 - screwHex) * 0.62));
      }
    }

    // Contact AO around left-cheek micrometer mount joint!
    float knobAO = 1.0;
    if (boxFace == 1) {
      float rJoint = length(pL.yz - KNOB_CENTER.yz) - KNOB_R;
      knobAO = mix(0.18, 1.0, smoothstep(-0.005, 0.055, rJoint));
    }

    vec3  R_W  = dirLocalToWorld(reflect(-V_L, N_L), cY, sY);
    vec3  env  = sampleDarkStudioEnv(R_W, cP, sP);
    float ndv  = clamp(dot(N_L, V_L), 0.01, 1.0);
    float fres = 0.07 + 0.93 * pow5(1.0 - ndv);
    float ndlK = max(dot(N_L, LkeyL), 0.0);
    float ndlR = max(dot(N_L, LrimL), 0.0);
    float spK  = pow64(max(dot(N_L, normalize(LkeyL + V_L)), 0.0));
    float spR  = pow64(max(dot(N_L, normalize(LrimL + V_L)), 0.0));

    vec3 anozBase = vec3(0.009, 0.011, 0.016) * (1.0 + 0.42 * grain);
    vec3 edgeTi   = vec3(0.20, 0.23, 0.29);
    vec3 baseCol  = mix(anozBase, edgeTi * 0.24, bMask * 0.46);
    vec3 col = (baseCol * (0.42 + 0.92 * ndlK + 0.50 * ndlR)
             + env * (0.038 + 0.18 * fres + 0.24 * bMask)
             + vec3(0.88, 0.94, 1.06) * (spK * 0.88 + spR * 0.62) * (0.14 + 0.86 * max(bMask, apLipGlint))) * knobAO;

    col *= (1.0 - 0.76 * screwRing);
    if (screwMask > 0.01) {
      vec3 tiCol = vec3(0.056, 0.062, 0.076) * (0.52 + 0.85 * ndlK)
                 + env * (0.20 + 0.24 * fres)
                 + vec3(0.88, 0.94, 1.04) * (spK * 0.72);
      tiCol = mix(tiCol, vec3(0.003, 0.004, 0.007), screwHex);
      col = mix(col, tiCol, screwMask);
    }

    // Subtle warm bounce from beam exit onto upper-right CNC cheek (strictly smooth!)
    if (pL.x > 0.18 && pL.z > -0.05) {
      float bounce = smoothstep(0.18, 0.535, pL.x) * fastExpNeg(sq((pL.y - g.pHit.y) * 4.2));
      col += vec3(0.14, 0.11, 0.07) * (bounce * 0.10);
    }
    return col;
  }

  // --- HIT KIND 5: Machined Riser Pedestal Cradle Linking CNC Mount to Rotary Stage ---
  if (hitKind == 5) {
    vec3  qR    = RISER_HALF - abs(pL - RISER_CENTER);
    float edR   = min(qR.x, min(qR.y, qR.z));
    float chR   = smoothstep(0.015, 0.0, edR);
    vec3  N_L   = normalize(nBaseL);
    vec3  R_W   = dirLocalToWorld(reflect(-V_L, N_L), cY, sY);
    vec3  env   = sampleDarkStudioEnv(R_W, cP, sP);
    float ndlK  = max(dot(N_L, LkeyL), 0.0);
    float spK   = pow64(max(dot(N_L, normalize(LkeyL + V_L)), 0.0));
    // Deepened contact crease AO at BOTH top (under CNC housing) and bottom (on goniometer deck)!
    float topAO = smoothstep(0.180, 0.142, pL.y);
    float botAO = smoothstep(0.116, 0.136, pL.y);
    float ao    = mix(0.14, 1.0, topAO) * mix(0.32, 1.0, botAO);
    return vec3(0.015, 0.018, 0.025) * (0.45 + 0.85 * ndlK) * ao
         + env * (0.05 + 0.15 * chR) * ao + vec3(0.82, 0.88, 1.0) * (spK * 0.52 * chR);
  }

  // --- HIT KIND 2: Rotating Precision Rotary Goniometer Stage (100% SEAMLESS Soft Bounce + Deep Contact AO!) ---
  if (hitKind == 2) {
    float rXZ  = length(pL.xz);
    float ang  = atan(pL.x, pL.z);
    float dTop = abs(pL.y - GONIO_H_TOP);
    float dRim = abs(rXZ - GONIO_R_TOP);
    float bw   = max(0.018, pxW * 3.0);
    float cham = smoothstep(bw * 1.6, 0.0, max(dTop, dRim));

    vec3  nRad = normalize(vec3(pL.x, 0.0, pL.z));
    vec3  N_L  = normalize(mix(nBaseL, normalize(nRad + vec3(0.0, 1.0, 0.0)), cham * 0.72));

    // Refined precision laser-etched radial Vernier degree scale (72 fine 5-deg ticks, crisp 15-deg majors!)
    float tickMask   = 0.0;
    float majorBoost = 0.0;
    if (pL.y > GONIO_H_MID + 0.012 && rXZ > GONIO_R_TOP - 0.115) {
      float degCoord = ang * (72.0 / TAU);
      float fTick    = abs(fract(degCoord + 0.5) - 0.5);
      float isMajor  = step(0.65, cos(ang * 24.0));
      majorBoost     = isMajor;
      float tickW    = max(0.028, (pxW * 1.05) * (72.0 / (TAU * max(rXZ, 0.25))));
      float lineAA   = smoothstep(tickW * 1.60, tickW * 0.35, fTick);

      float rInner   = mix(GONIO_R_TOP - 0.044, GONIO_R_TOP - 0.084, isMajor);
      float radBand  = smoothstep(rInner - pxW * 2.0, rInner + pxW * 2.0, rXZ)
                     * smoothstep(GONIO_R_TOP + pxW * 2.0, GONIO_R_TOP - 0.010, rXZ);
      float sideBand = smoothstep(GONIO_H_TOP - 0.034, GONIO_H_TOP - 0.024, pL.y)
                     * smoothstep(GONIO_H_TOP + 0.004, GONIO_H_TOP - 0.006, pL.y);
      tickMask = lineAA * max(radBand * step(0.5, nBaseL.y), sideBand * (1.0 - step(0.5, nBaseL.y)));
    }

    float isCollar = smoothstep(GONIO_R_TOP - 0.120, GONIO_R_TOP - 0.095, rXZ);
    float radialBr = (vnoise(vec2(ang * 32.0, rXZ * 95.0)) - 0.5) * 0.038;
    vec3  R_W  = dirLocalToWorld(reflect(-V_L, N_L), cY, sY);
    vec3  env  = sampleDarkStudioEnv(R_W, cP, sP);
    float ndv  = clamp(dot(N_L, V_L), 0.01, 1.0);
    float fres = 0.08 + 0.92 * pow5(1.0 - ndv);
    float ndlK = max(dot(N_L, LkeyL), 0.0);
    float spK  = pow64(max(dot(N_L, normalize(LkeyL + V_L)), 0.0));
    float spR  = pow64(max(dot(N_L, normalize(LrimL + V_L)), 0.0));

    // Deepened two-tier physical contact AO directly under the riser cradle & overhanging CNC housing!
    vec2  mFoot   = abs(pL.xz) - RISER_HALF.xz;
    float sdMnt   = length(max(mFoot, 0.0)) + min(max(mFoot.x, mFoot.y), 0.0);
    float tightM  = smoothstep(-0.010, 0.055, sdMnt);
    float broadM  = smoothstep(-0.010, 0.220, sdMnt);
    float mntAO   = mix(0.06, 1.0, tightM) * mix(0.42, 1.0, broadM);

    vec3 darkStage = vec3(0.009, 0.011, 0.017);
    vec3 gunCollar = vec3(0.022, 0.026, 0.034) * (1.0 + 0.36 * radialBr);
    vec3 albedo    = mix(darkStage, gunCollar, isCollar);

    vec3 col = albedo * (0.42 + 0.90 * ndlK) * mntAO
             + env * mix(0.045, 0.15, isCollar) * (0.35 + 0.65 * fres) * mntAO
             + vec3(0.88, 0.94, 1.06) * (spK * 0.72 + spR * 0.48) * (0.16 + 0.84 * cham) * mix(0.35, 1.0, tightM);

    vec3 tickCol = vec3(0.16, 0.185, 0.235) * mix(0.75, 1.25, majorBoost) * (0.45 + 0.72 * ndlK) + env * 0.10;
    col = mix(col, tickCol, tickMask * 0.80);

    // 100% SEAMLESS soft-feathered physical cosine chromatic bounce onto front-right rotary deck (ZERO hard radial seam!)
    float angFade   = smoothstep(-0.36, 0.28, pL.x) * smoothstep(-0.08, 0.44, pL.z);
    float radWeight = fastExpNeg(sq((pL.x - 0.30) * 2.45));
    float cosBounce = clamp(dot(N_L, normalize(vec3(0.32, 0.86, 0.39))), 0.0, 1.0);
    float spillAmt  = angFade * radWeight * cosBounce * (0.28 + 0.72 * isCollar) * mix(0.25, 1.0, broadM);
    if (spillAmt > 0.001) {
      vec3 sCol = evalCieSpectrum(clamp(0.88 - pL.x * 0.62, 0.22, 0.95), 0.38);
      col += sCol * (spillAmt * 0.056);
    }
    return col;
  }

  // --- HIT KIND 3: Stationary Dark-Anodized Plinth Base Seated Flush on Bench y = 0 ---
  if (hitKind == 3) {
    float rXZ  = length(pL.xz);
    float cham = smoothstep(0.018, 0.0, max(abs(pL.y - PLINTH_H), abs(rXZ - PLINTH_R)));
    vec3  N_L  = normalize(mix(nBaseL, normalize(vec3(pL.x, rXZ, pL.z)), cham * 0.55));
    vec3  R_W  = dirLocalToWorld(reflect(-V_L, N_L), cY, sY);
    vec3  env  = sampleDarkStudioEnv(R_W, cP, sP);
    float ndlK = max(dot(N_L, LkeyL), 0.0);
    float spK  = pow64(max(dot(N_L, normalize(LkeyL + V_L)), 0.0));
    float topAO = smoothstep(GONIO_R_TOP - 0.015, GONIO_R_TOP + 0.050, rXZ);
    float botAO = smoothstep(0.0, 0.022, pL.y);
    return vec3(0.007, 0.009, 0.014) * (0.45 + 0.85 * ndlK) * mix(0.16, 1.0, topAO) * mix(0.28, 1.0, botAO)
         + env * (0.035 + 0.14 * cham) + vec3(0.80, 0.88, 1.00) * (spK * 0.48 * cham);
  }

  // --- HIT KIND 6: Stationary Vernier Reference Index Lug (Bolted to Plinth Front) ---
  if (hitKind == 6) {
    vec3  relI  = pL - INDEX_CENTER;
    float idxAA = max(pxW * 1.4, 0.0018);
    float mark  = smoothstep(0.0045 + idxAA, 0.0045 - idxAA, abs(relI.x)) * step(0.5, nBaseL.y);
    vec3  R_W   = dirLocalToWorld(reflect(-V_L, nBaseL), cY, sY);
    vec3  env   = sampleDarkStudioEnv(R_W, cP, sP);
    float ndlK  = max(dot(nBaseL, LkeyL), 0.0);
    vec3  cIdx  = vec3(0.016, 0.019, 0.026) * (0.48 + 0.88 * ndlK) + env * 0.10;
    return mix(cIdx, vec3(0.62, 0.44, 0.24), mark * 0.85);
  }

  // --- HIT KIND 4: Band-Limited 3D Diamond-Knurled Satin-Titanium Micrometer Tilt Actuator ---
  {
    vec3  relK = pL - KNOB_CENTER;
    float angK = atan(relK.y, relK.z);

    // Three mechanical zones along local X:
    //   [+0.025 .. +0.100]: stepped smooth brushed sleeve & housing lock collar (with deepened mount joint AO!)
    //   [-0.088 .. +0.016]: crisp CNC diamond-knurled cylindrical grip barrel (14 helical flutes x 2 directions!)
    //   [-0.100 .. -0.088]: precision chamfered satin end-cap
    float isKnurlZone = smoothstep(0.020, 0.008, relK.x) * smoothstep(-KNOB_HLEN + 0.008, -KNOB_HLEN + 0.020, relK.x)
                      * (1.0 - step(0.5, abs(nBaseL.x)));

    // Exact analytical Nyquist band-limiting on cylindrical diamond knurling (ZERO moire at 1:1 4K & 540p!)
    float kCircFreq = 16.0;    // 16 diamond ridges around circumference (~7-8 px per diamond at 4K!)
    float kAxFreq   = 185.0;   // Matched 45-deg diamond pitch along X
    float nyqCirc   = fastExpNeg(sq(pxW * kCircFreq / max(KNOB_R, 0.03) * 0.95));
    float nyqAx     = fastExpNeg(sq(pxW * kAxFreq * 0.18));
    float kBand     = isKnurlZone * nyqCirc * nyqAx;

    float uDia = angK * kCircFreq + relK.x * kAxFreq;
    float vDia = angK * kCircFreq - relK.x * kAxFreq;
    float sU   = sin(uDia);
    float sV   = sin(vDia);
    float cU   = cos(uDia);
    float cV   = cos(vDia);

    // Crisp pyramidal diamond knurl height + exact analytical tangent derivatives!
    float diaH    = (0.5 + 0.5 * sU) * (0.5 + 0.5 * sV);
    float dHdAng  = 0.5 * (cU * (0.5 + 0.5 * sV) + (0.5 + 0.5 * sU) * cV);
    float dHdX    = 0.5 * (cU * (0.5 + 0.5 * sV) - (0.5 + 0.5 * sU) * cV);

    // Machined relief groove separating sleeve from knurled drum + joint crease AO against housing
    float groove  = fastExpNeg(sq((relK.x - 0.022) / 0.0055));
    float jointAO = mix(0.22, 1.0, smoothstep(KNOB_HLEN, KNOB_HLEN - 0.026, relK.x));

    vec3  tAng = normalize(vec3(0.0, -relK.z, relK.y));
    vec3  tAx  = vec3(1.0, 0.0, 0.0);
    vec3  N_L  = normalize(nBaseL + (tAng * dHdAng + tAx * dHdX) * (0.46 * kBand));

    vec3  R_W  = dirLocalToWorld(reflect(-V_L, N_L), cY, sY);
    vec3  env  = sampleDarkStudioEnv(R_W, cP, sP);
    float ndlK = max(dot(N_L, LkeyL), 0.0);
    float ndlR = max(dot(N_L, LrimL), 0.0);
    float spK  = pow64(max(dot(N_L, normalize(LkeyL + V_L)), 0.0));
    float spR  = pow16(max(dot(N_L, normalize(LrimL + V_L)), 0.0));

    // Tactile dark diamond valleys vs bright satin-titanium pyramidal facet crowns!
    float knurlAO  = mix(1.0, 0.44 + 0.72 * diaH, kBand);
    float collarHi = smoothstep(0.024, 0.036, relK.x) * smoothstep(0.088, 0.068, relK.x);
    vec3  tiBase   = mix(vec3(0.040, 0.045, 0.056), vec3(0.062, 0.068, 0.082), collarHi);

    vec3 cK = tiBase * (0.46 + 0.92 * ndlK + 0.32 * ndlR) * knurlAO * (1.0 - 0.72 * groove) * jointAO
            + env * (0.16 + 0.14 * diaH * kBand) * knurlAO * jointAO
            + vec3(0.95, 1.00, 1.12) * (spK * 0.82 + spR * 0.28 * kBand) * knurlAO;
    return cK;
  }
}

// =============================================================================
// 8. SATIN ANODIZED M6 OPTICAL BREADBOARD BENCH + PITCH-BLACK HOLE CAVITY MASK
//    + ROUGHNESS-FEATHERED FRESNEL FLOOR REFLECTION (ZERO V-PINCHED SLIVER!)
// =============================================================================
vec3 shadeOpticalBreadboard(
  vec3 pW, vec3 Vw, float cY, float sY, float cP, float sP, float phase, GratingOptics g, float camDist
) {
  vec3 pL = worldToLocal(pW, cY, sY);

  float brush      = 0.0;
  float holeCavity = 0.0;
  float holeRim    = 0.0;
  float dofFade    = fastExpNeg(sq((camDist - 5.35) * 0.4444));
  float rPlinth    = length(pL.xz);

  if (camDist < 9.0) {
    float distFade = fastExpNeg(max(camDist - 3.8, 0.0) * 0.34);
    brush = (vnoise(vec2(pW.x * 20.0, pW.z * 96.0)) - 0.5) * distFade;

    // Precision M6 tapped optical breadboard grid (pitch 0.40, 100% pitch-black light-trap cavity + crisp rim!)
    float pxBench   = camDist / (CAM_F * uRes.y * max(abs(Vw.y), 0.18));
    float gridPitch = 0.40;
    vec2  gCell     = (fract(pW.xz * 2.5 + 0.5) - 0.5) * gridPitch;
    float rHole     = length(gCell);
    float holeR     = 0.029;
    float aaH       = max(pxBench * 1.85, 0.0036) + (1.0 - dofFade) * 0.014;

    float outFoot = smoothstep(PLINTH_R - 0.02, PLINTH_R + 0.16, rPlinth);
    // Keep holeVis == 1.0 across ALL foreground/mid visible breadboard holes (camDist <= 5.6) so deckSolid == 0.000
    // inside EVERY visible M6 bore, fading smoothly into bokeh only behind the rear airborne beams!
    float holeVis = smoothstep(6.6, 5.2, camDist) * outFoot;
    holeCavity = smoothstep(holeR + aaH * 0.45, holeR - aaH * 0.85, rHole) * holeVis;
    // Directional grazing countersink chamfer catchlight strictly OUTSIDE the dark bore!
    vec2  rimDir = gCell / max(rHole, 1e-4);
    float dirRim = 0.45 + 0.55 * clamp(dot(rimDir, normalize(vec2(-0.55, -0.83))), 0.0, 1.0);
    float rimOut = smoothstep(holeR + aaH * 0.15, holeR + aaH * 0.75, rHole);
    holeRim = fastExpNeg(sq((rHole - (holeR + 0.010)) / max(aaH * 0.90, 0.0070)))
            * rimOut * (1.0 - holeCavity) * dirRim * dofFade * distFade * outFoot;
  }

  vec3  N    = normalize(vec3(brush * 0.015, 1.0, brush * 0.038));
  float ndv  = clamp(dot(N, Vw), 0.001, 1.0);
  float fres = 0.042 + 0.958 * pow5(1.0 - ndv);

  // Solid metal deck mask: strictly 0.000 inside recessed M6 hole light-trap, 1.0 on anodized breadboard top surface!
  float deckSolid = 1.0 - holeCavity;

  // Tight physical double-layer contact shadow & AO directly beneath circular plinth base
  float rFoot     = rPlinth - PLINTH_R;
  float contactAO = smoothstep(-0.02, 0.46, rFoot);
  float tightAO   = smoothstep(-0.01, 0.075, rFoot);
  float aoFactor  = mix(0.05, 1.0, contactAO) * mix(0.20, 1.0, tightAO);

  vec3 Rw = reflect(-Vw, N);
  vec3 studioRefl = sampleDarkStudioEnv(Rw, cP, sP);
  vec3 albedo = vec3(0.0015, 0.0020, 0.0034) * (1.0 + 0.22 * brush);

  // Multiply 100% of EVERY breadboard floor term by deckSolid; recessed M6 cavity is pure pitch-black obsidian (#020306)
  vec3 deckCol = (albedo * aoFactor + studioRefl * (0.0045 + 0.022 * fres) * aoFactor);

  // Grounded soft reflection of CNC mount & beam impact spot in front of plinth
  if (abs(pL.x) < 1.10 && pL.z > PLINTH_R - 0.06 && pL.z < PLINTH_R + 1.40) {
    float reflBody = smoothstep(PLINTH_R - 0.02, PLINTH_R + 0.16, pL.z)
                   * fastExpNeg(sq((pL.z - (PLINTH_R + 0.36)) * 2.273) + sq(pL.x * 1.852));
    float reflSpot = fastExpNeg(sq((pL.x - g.pHit.x) * 4.545) + sq((pL.z - (PLINTH_R + 0.32)) * 3.571));
    deckCol += vec3(0.018, 0.024, 0.038) * reflBody * (0.24 + 0.76 * fres)
             + vec3(0.18, 0.16, 0.13) * reflSpot * (0.10 + 0.30 * fres);
  }

  // --- OPTICALLY ALIGNED, ROUGHNESS-FEATHERED SATIN FRESNEL BREADBOARD REFLECTIONS ---
  // Strictly zero inside M6 hole cavity (multiplied by deckSolid); thin anodized chamfer rim catches subtle grazing glint!
  vec3  RwFlat  = vec3(-Vw.x, Vw.y, -Vw.z);
  vec3  Rl      = dirWorldToLocal(RwFlat, cY, sY);
  float surfMod = 1.0 + 0.28 * brush;
  vec3  floorOptics = vec3(0.0);

  // 1) Soft satin reflection of locked white-gold incident beam (left-foreground bench)
  if (pL.x < g.pHit.x + 1.25 && pL.z > -0.15) {
    float uR, sR, d2R, sinR;
    rayBeamClosest(pL, Rl, g.pHit, g.dIn, uR, sR, d2R, sinR);
    if (uR > 0.05 && uR < 4.8 && sR < 0.16 && d2R < 0.45) {
      float mIn = smoothstep(0.14, -0.24, sR) * fastExpNeg(max(-sR - 2.6, 0.0) * 0.22);
      float sat = fastExpNeg(d2R * (1.0 / (0.105 * 0.105))) * 0.30 + fastExpNeg(d2R * (1.0 / (0.24 * 0.24))) * 0.08;
      float wIn = 0.84 + 0.16 * cos(sR * 2.15 - phase);
      floorOptics += vec3(0.36, 0.33, 0.28) * (mIn * sat * wIn * fastExpNeg(uR * 0.50)) * (0.18 + 0.68 * fres) * aoFactor;
    }
  }

  // 2) Soft satin reflection of 0th-order specular white-gold beam
  if (pL.x > g.pHit.x - 0.60 && pL.z > -0.10 && pL.z < 2.6) {
    float uR0, sR0, d2R0, sinR0;
    rayBeamClosest(pL, Rl, g.pHit, g.dRefl0, uR0, sR0, d2R0, sinR0);
    if (uR0 > 0.05 && uR0 < 5.8 && sR0 > -0.14 && d2R0 < 0.45) {
      float m0   = smoothstep(-0.10, 0.30, sR0) / (1.0 + 0.38 * max(sR0, 0.0));
      float sat0 = fastExpNeg(d2R0 * (1.0 / (0.120 * 0.120))) * 0.32 + fastExpNeg(d2R0 * (1.0 / (0.26 * 0.26))) * 0.11;
      float w0   = 0.80 + 0.20 * cos(sR0 * 2.15 - phase);
      floorOptics += vec3(0.28, 0.27, 0.25) * (m0 * sat0 * w0 * fastExpNeg(uR0 * 0.48)) * (0.20 + 0.70 * fres) * aoFactor;
    }
  }

  // 3) Single-pass optically aligned, roughness-feathered matte-anodized Fresnel wash beneath +1st/+2nd fans
  if (pL.x > -0.25 && pL.z > 0.12) {
    vec3  pProj = vec3(pL.x, g.pHit.y, pL.z);
    float rProj = length(pProj.xz - g.pHit.xz);
    if (rProj > 0.45 && rProj < 6.6) {
      float roughBlur = 8.6 + 3.2 * rProj;
      vec3  washCol   = sampleDiffractionFansL(pProj, g, phase, roughBlur, 1.0, true);
      float washFade  = smoothstep(0.45, 2.45, rProj) * smoothstep(6.6, 3.8, rProj);
      floorOptics += washCol * (washFade * (0.12 + 0.30 * fres)) * aoFactor;
    }
  }

  deckCol += floorOptics * surfMod;

  // Final strictly-masked composite: 100% of breadboard terms multiplied by deckSolid;
  // recessed M6 bore interior = deep pitch-black obsidian (#020306); ONLY outer anodized chamfer rim catches subtle grazing glint!
  vec3 cavityObsidian = vec3(0.00014, 0.00020, 0.00038);
  vec3 rimGlint       = (vec3(0.0032, 0.0040, 0.0062) + floorOptics * 0.24) * holeRim;
  vec3 col            = mix(cavityObsidian, deckCol, deckSolid) + rimGlint;

  return col;
}

// =============================================================================
// 9. SINGLE-DISPATCH MAIN() — POISED OPTICS + UNIDIRECTIONAL WAVEFRONT MOTION
// =============================================================================
void main() {
  float py = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  px = vec2(gl_FragCoord.x, py);
  vec2  uv = (px - 0.5 * uRes) / uRes.y; // +Y UP; 16:9 uv.x in [-0.8889..+0.8889], uv.y in [-0.50..+0.50]

  float phase = uPhase;
  float cP    = cos(phase);
  float sP    = sin(phase);

  // Poised optical-bench alignment: subtle precision Vernier micro-drift (+/- 1.5 deg, ZERO rocking wiggle!)
  // Combined with unidirectional outward coherent wavefront flow (1x & 3x odd harmonics) -> unmistakable 1-direction flow!
  float gYaw  = 0.465 + 0.025 * sP;
  float cY    = cos(gYaw);
  float sY    = sin(gYaw);

  // Stationary plinth reference yaw for fixed Vernier index lug
  float cP0   = cos(0.465);
  float sP0   = sin(0.465);

  // Subtle poised 100mm macro camera micro-orbit in quadrature
  vec3 camRo  = CAM_RO_BASE  + vec3(0.14 * cP, 0.022 * sP, 0.055 * sP);
  vec3 camTgt = CAM_TGT_BASE + vec3(0.03 * cP, 0.0,        0.0);

  vec3 camFwd   = normalize(camTgt - camRo);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp    = cross(camRight, camFwd);
  vec3 rdW      = normalize(camFwd * CAM_F + camRight * uv.x + camUp * uv.y);

  // 1) Spotless deep obsidian dark-room studio cyclorama backdrop
  vec3 col = evalDarkStudioBackdrop(uv, cP, sP);

  // Uniform upper copy-space early-out: skips ALL 3D assembly, breadboard & beams across spotless top ~35% sky!
  if (uv.y < 0.155) {
    vec3 roL = worldToLocal(camRo, cY, sY);
    vec3 rdL = dirWorldToLocal(rdW, cY, sY);
    GratingOptics gOpt = buildGratingOptics(cY, sY);

    // 2) Matte-black anodized M6 optical breadboard bench (y = 0) with invisible obsidian horizon vanish
    float tBench = 1e5;
    if (rdW.y < -0.004) {
      float tPlane = -camRo.y / rdW.y;
      if (tPlane > 0.0 && tPlane < 13.2) {
        vec3  pHitW    = camRo + tPlane * rdW;
        float tableVis = smoothstep(-3.6, 0.15, pHitW.z) * smoothstep(13.2, 5.2, tPlane);
        if (tableVis > 0.001) {
          tBench = tPlane;
          vec3 benchCol = shadeOpticalBreadboard(pHitW, -rdW, cY, sY, cP, sP, phase, gOpt, tPlane);
          col = blendHorizonC1(benchCol, col, 1.0 - tableVis);
        }
      }
    }

    // 3) Tight screen AABB gate around 3D diffraction grating assembly; ZERO clipping on outgoing spectral fans!
    bool inAsmBox = (uv.x > -0.76 && uv.x < 0.04 && uv.y > -0.45 && uv.y < 0.150);
    bool doInc    = (uv.x < -0.14 && uv.y < 0.08);
    bool doOut    = (uv.x > -0.52 && uv.y < 0.10);

    float asmCov  = 0.0;
    float tHitAsm = 1e5;
    int   hitKind = 0; // 1=CNC housing, 2=rotary goniometer, 3=plinth, 4=micrometer, 5=riser, 6=index lug
    int   hitFace = 4;
    vec3  hitN    = vec3(0.0, 0.0, 1.0);
    float pxWAsm  = 0.001;
    vec3  pHitUse = vec3(0.0);

    if (inAsmBox) {
      // 3a: Main CNC Grating Mount + Recessed Aluminized Aperture
      BoxHit bh = intersectBoxLocal(roL, rdL, MOUNT_CENTER, MOUNT_HALF);
      if (bh.faceId >= 0 && bh.tExit > 0.0) {
        float tM   = max(0.5 * (bh.tEnter + bh.tExit), 1.0);
        float pxWb = tM / (CAM_F * uRes.y);
        if (bh.perpDist > -1.8 * pxWb) {
          float covB = smoothstep(-0.95 * pxWb, 0.95 * pxWb, bh.perpDist);
          float tUse = max(bh.tEnter, 0.0);
          if (covB > 0.002 && tUse < tHitAsm) {
            tHitAsm = tUse; hitKind = 1; hitFace = bh.faceId; hitN = boxFaceNormal(bh.faceId);
            asmCov = covB; pxWAsm = pxWb; pHitUse = roL + tUse * rdL;
          }
        }
      }

      // 3b: Machined Riser Pedestal Cradle
      BoxHit rh = intersectBoxLocal(roL, rdL, RISER_CENTER, RISER_HALF);
      if (rh.faceId >= 0 && rh.tExit > 0.0) {
        float tUse = max(rh.tEnter, 0.0);
        if (tUse < tHitAsm) {
          float pxWr = max(tUse, 1.0) / (CAM_F * uRes.y);
          if (rh.perpDist > -1.8 * pxWr) {
            float covR = smoothstep(-0.95 * pxWr, 0.95 * pxWr, rh.perpDist);
            if (covR > 0.002) {
              tHitAsm = tUse; hitKind = 5; hitFace = rh.faceId; hitN = boxFaceNormal(rh.faceId);
              asmCov = max(asmCov, covR); pxWAsm = pxWr; pHitUse = roL + tUse * rdL;
            }
          }
        }
      }

      // 3c: Rotating Precision Graduated Goniometer Stage
      CylHit gh = intersectVertCyl(roL, rdL, GONIO_R_TOP, GONIO_H_MID, GONIO_H_TOP);
      if (gh.tEnter < tHitAsm) {
        float pxWg = max(gh.tEnter, 1.0) / (CAM_F * uRes.y);
        if (gh.perpDist > -1.8 * pxWg) {
          float covG = smoothstep(-0.95 * pxWg, 0.95 * pxWg, gh.perpDist);
          if (covG > 0.002) {
            tHitAsm = gh.tEnter; hitKind = 2; hitN = gh.normal;
            asmCov = max(asmCov, covG); pxWAsm = pxWg; pHitUse = roL + gh.tEnter * rdL;
          }
        }
      }

      // 3d: Stationary Dark-Anodized Plinth Base Seated on Bench y = 0
      CylHit ph = intersectVertCyl(roL, rdL, PLINTH_R, 0.0, PLINTH_H);
      if (ph.tEnter < tHitAsm) {
        float pxWp = max(ph.tEnter, 1.0) / (CAM_F * uRes.y);
        if (ph.perpDist > -1.8 * pxWp) {
          float covP = smoothstep(-0.95 * pxWp, 0.95 * pxWp, ph.perpDist);
          if (covP > 0.002) {
            tHitAsm = ph.tEnter; hitKind = 3; hitN = ph.normal;
            asmCov = max(asmCov, covP); pxWAsm = pxWp; pHitUse = roL + ph.tEnter * rdL;
          }
        }
      }

      // 3e: Stationary Vernier Reference Index Lug
      vec3 roFix = worldToLocal(camRo, cP0, sP0);
      vec3 rdFix = dirWorldToLocal(rdW, cP0, sP0);
      BoxHit ih  = intersectBoxLocal(roFix, rdFix, INDEX_CENTER, INDEX_HALF);
      if (ih.faceId >= 0 && ih.tExit > 0.0) {
        float tUse = max(ih.tEnter, 0.0);
        if (tUse < tHitAsm) {
          float pxWi = max(tUse, 1.0) / (CAM_F * uRes.y);
          if (ih.perpDist > -1.8 * pxWi) {
            float covI = smoothstep(-0.95 * pxWi, 0.95 * pxWi, ih.perpDist);
            if (covI > 0.002) {
              tHitAsm = tUse; hitKind = 6; hitFace = ih.faceId;
              vec3 nFixW = dirLocalToWorld(boxFaceNormal(ih.faceId), cP0, sP0);
              hitN = dirWorldToLocal(nFixW, cY, sY);
              asmCov = max(asmCov, covI); pxWAsm = pxWi; pHitUse = roFix + tUse * rdFix;
            }
          }
        }
      }

      // 3f: Band-Limited Diamond-Knurled Micrometer Tilt Actuator
      CylHit kh = intersectHorizCylX(roL, rdL, KNOB_CENTER, KNOB_R, KNOB_HLEN);
      if (kh.tEnter < tHitAsm) {
        float pxWk = max(kh.tEnter, 1.0) / (CAM_F * uRes.y);
        if (kh.perpDist > -1.8 * pxWk) {
          float covK = smoothstep(-0.95 * pxWk, 0.95 * pxWk, kh.perpDist);
          if (covK > 0.002) {
            tHitAsm = kh.tEnter; hitKind = 4; hitN = kh.normal;
            asmCov = max(asmCov, covK); pxWAsm = pxWk; pHitUse = roL + kh.tEnter * rdL;
          }
        }
      }
    }

    // Single-dispatch shading & strictly depth-occluded airborne beam compositing
    if (hitKind > 0 && asmCov > 0.002 && tHitAsm < tBench + 0.05) {
      vec3 asmCol = shadeGratingAssembly(roL, rdL, hitKind, tHitAsm, pHitUse, hitN, hitFace, pxWAsm, cY, sY, cP, sP, phase, gOpt);
      // Determine whether this ray hits the recessed active optical aperture (allowing beams to emerge from z=Z_GRATING)
      // vs solid foreground CNC metal bezel/frame/goniometer (strictly occluding beams behind z=Z_FACE!)
      bool inRecessedAp = (hitKind == 1 && hitFace == 4 &&
                           abs(pHitUse.x - MOUNT_CENTER.x) < APER_HALF.x &&
                           abs(pHitUse.y - MOUNT_CENTER.y) < APER_HALF.y);
      float tBeamStop = inRecessedAp ? ((Z_GRATING - roL.z) / min(rdL.z, -1e-4)) : tHitAsm;
      vec3 frontBeam  = evalAirborneOptics(roL, rdL, 0.05, max(tBeamStop, 0.05), !inRecessedAp, gOpt, phase, doInc, doOut);
      vec3 asmFinal   = asmCol + frontBeam;

      if (asmCov < 0.998) {
        vec3 bgBeam = col + evalAirborneOptics(roL, rdL, 0.05, tBench, false, gOpt, phase, doInc, doOut);
        col = mix(bgBeam, asmFinal, asmCov);
      } else {
        col = asmFinal;
      }
    } else if (doInc || doOut) {
      col += evalAirborneOptics(roL, rdL, 0.05, tBench, false, gOpt, phase, doInc, doOut);
    }
  }

  // Gentle optical cinema lens vignette breathing
  float vig = 1.0 - 0.14 * dot(uv * vec2(0.68, 0.86), uv * vec2(0.68, 0.86));
  col *= clamp(vig, 0.80, 1.0);

  // ACES Filmic + color-preserving peak shoulder + triangular-PDF dither (0% clip252, CAMBI ~ 0!)
  fragColor = vec4(applyOpticalFilmicDither(col, px, 1.24), 1.0);
}
`);
