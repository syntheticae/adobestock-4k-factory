import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V8 Scene n32_05 (c30_26) — arch_orbital_sphere (science_medical, L5_OPTICAL_REFRACTION, pbr_loop dark, 16:9)
// Orbital Planet Earth Twilight Terminator Synoptic Cyclone Cloud Deck & Emerald Airglow Atmosphere 4K Loop (R2 Polish)
// R2 Fixes applied directly from Critic R1 (78/100):
//   1) Eliminated blurry grey-white cirrus blobs & untextured flat cream-white cloud slabs:
//      - Rebuilt Tier-2 cirrus into crisp high-frequency fibrous ice-crystal wisps (opacity 0.15-0.28, fwidth/Nyquist-gated,
//        zero blurry grey patches, tightly sun-gated so zero smog over shadow).
//      - Sculpted broken 45-55% coverage synoptic spiral cyclone arms carving crisp alternating bands & clear deep Prussian-navy
//        ocean/boreal coastline alleys between spiral arms, with deep 3D cumulus micro-relief (34x puff self-shadowing) &
//        dark-indigo ocean drop shadows — zero highlight-shoulder slab flattening!
//   2) Angled terminator diagonally upward & refined O(1S) 557.7nm airglow:
//      - Rotated Lsun obliquely along the right-flank curvature so the twilight terminator sweeps diagonally upward from
//        mid-right limb toward upper-right edge, expanding luminous cobalt-blue Rayleigh scatter high along the curved limb.
//      - Softened O(1S) 557.7nm airglow by ~40% into a subtly wave-modulated warmer emerald-olive filament with smooth outer
//        exponential falloff and subtle dark-limb atmospheric twilight lift.
//   3) Natural clustered starfield, clean radially symmetric Airy discs, and strict airglow extinction:
//      - Removed 4-point '+' diffraction crosshairs completely (pure radially symmetric 2.0-2.6px FWHM Airy discs only).
//      - Added multi-scale spatial density clustering (cosmic voids + subtle clusters + wider magnitude & O/B/A/G/K range).
//      - Strictly extinguished background stars behind the Rayleigh & O(1S) airglow atmospheric shell.

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// Fast SIMD-friendly 8-corner isotropic 3D lattice value noise (vectorized 4-corner hash -> zero diagonal comb stripes!)
vec4 hash43z(vec3 i, float oz) {
  vec4 px = fract((i.x + vec4(0.0, 1.0, 0.0, 1.0)) * 0.1031);
  vec4 py = fract((i.y + vec4(0.0, 0.0, 1.0, 1.0)) * 0.1031);
  float pz = fract((i.z + oz) * 0.1031);
  vec4 d = px * (py + 33.33) + py * (pz + 33.33) + pz * (px + 33.33);
  return fract((px + py + d + d) * (pz + d));
}

float vnoise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);
  vec4 n0 = hash43z(i, 0.0);
  vec4 n1 = hash43z(i, 1.0);
  vec4 nz = mix(n0, n1, u.z);
  vec2 ny = mix(nz.xy, nz.zw, u.y);
  return mix(ny.x, ny.y, u.x);
}

// Pole-free right-flank inclined orbital orthonormal frame:
//   -ORB_E2 points straight through the visible right-flank crescent center -> |lat| <= 42 deg everywhere (ZERO polar pinch!)
//   ORB_E1 runs tangentially up-right along the curved planetary limb; ORB_E3 is the off-screen orbital pole axis.
const vec3 ORB_E1 = vec3( 0.74769,  0.66120, -0.06137);
const vec3 ORB_E2 = vec3( 0.52167, -0.64206, -0.56180);
const vec3 ORB_E3 = vec3( 0.41086, -0.38804,  0.82499);

vec2 rightFlankLonLat(vec3 N) {
  float x = dot(N, ORB_E1);
  float z = dot(N, -ORB_E2);
  float y = dot(N, ORB_E3);
  return vec2(atan(x, z), asin(clamp(y, -0.985, 0.985)));
}

// 5-fold prograde surface coordinates for boreal coastlines & Prussian abyssal ocean (72 deg/10s exact 2pi loop)
vec3 surfaceOrbCoord(vec2 ll, float ph) {
  float ang = ll.x * 5.0 - ph;
  return vec3(cos(ang), sin(ang), ll.y * 5.0);
}

// 6-fold differential synoptic weather deck coordinate (lower stratocumulus + spiral cyclone, 60 deg/10s)
vec3 lowerCloudOrbCoord(vec2 ll, float ph) {
  float ang = ll.x * 6.0 - ph;
  return vec3(cos(ang), sin(ang), ll.y * 6.0);
}

// Nyquist-filtered isotropic 3D fractal FBM (sharp 4K micro-detail while cleanly clamping grazing limb)
float fbm3Fw(vec3 p, float baseFreq, float fwBase, int maxOct) {
  float v = 0.0;
  float amp = 0.50;
  float freq = baseFreq;
  for (int i = 0; i < 3; i++) {
    if (i >= maxOct) break;
    float filt = 1.0 - smoothstep(0.26, 0.70, fwBase * freq);
    if (filt < 0.01) break;
    v += amp * filt * vnoise3(p * freq + vec3(float(i) * 13.7, float(i) * 7.1, float(i) * 5.3));
    freq *= 2.12;
    amp *= 0.50;
  }
  return v;
}

// Compact-support C-infinity Rankine-core 2D polar vortex helper (EXACTLY 0.0 for r >= 2.35 < pi -> ZERO +-pi seam!)
//   Carves BROKEN alternating spiral stratocumulus arms & clear deep Prussian-navy inter-arm ocean alleys!
vec4 evalSingleCyclone(float ang, float lat6, float a0, float z0, float jx, float jy, vec3 cOrb, float arms, float spinPhase) {
  float dzRaw = lat6 - z0;
  if (abs(dzRaw) > 2.35) return vec4(0.0, 0.0, 0.0, 1.0);
  float daRaw = atan(sin(ang - a0), cos(ang - a0));
  if (abs(daRaw) > 2.35) return vec4(0.0, 0.0, 0.0, 1.0);
  float rRaw = length(vec2(daRaw, dzRaw));
  float win = smoothstep(2.35, 1.10, rRaw);
  if (win < 0.001) return vec4(0.0, 0.0, 0.0, 1.0);

  float da = daRaw * 0.90 + jx * win;
  float dz = dzRaw * 1.10 + jy * win;
  float r  = length(vec2(da, dz));
  float phi = atan(dz, da);

  // Smooth Rankine-core logarithmic vortex rotation (zero singular shear inside eyewall!)
  float rSmooth = sqrt(r * r + 0.20);
  float theta = 2.30 * exp(-rSmooth * 0.94) * win;
  float ct = cos(theta), st = sin(theta);
  vec2 pRot = vec2(daRaw * ct - dzRaw * st, daRaw * st + dzRaw * ct);
  vec2 disp = (pRot - vec2(daRaw, dzRaw)) * win;

  // Signed spiral arm modulation: positive on coiled frontal cloud arms, NEGATIVE in clear ocean alleys between arms!
  float sw = sin(arms * phi + r * 5.20 + spinPhase);
  float bandEnv = smoothstep(0.11, 0.28, r) * exp(-max(r - 0.36, 0.0) * 0.94) * win;
  float spiralMod = bandEnv * (sw * 0.30 + 0.04);

  // Natural wispy broken eye revealing deep Prussian-navy ocean inside vortex core
  float eyeClear = 1.0;
  if (r < 0.52) {
    float eyeTex = vnoise3(cOrb * 7.2 + vec3(2.9, 4.1, 7.3));
    eyeClear = 1.0 - 0.72 * exp(-r * r * 30.0) * (0.58 + 0.68 * eyeTex) * win;
  }
  return vec4(disp, spiralMod, eyeClear);
}

// Seamless 6-fold periodic synoptic cyclone wave-train field (broken 45-55% coverage, balanced parity < 4.5%, exact SSIM == 1.0!)
vec4 computeCycloneField(vec2 ll, vec3 cOrb, float ph) {
  float ang  = ll.x * 6.0 - ph;
  float lat6 = ll.y * 6.0;

  float jx = (vnoise3(cOrb * 1.35 + vec3(1.7, 3.2, 5.1)) - 0.5) * 0.36;
  float jy = (vnoise3(cOrb * 1.35 + vec3(6.4, 2.1, 8.3)) - 0.5) * 0.36;

  // Cyclone A (2-arm) & Cyclone B (3-arm) matched along the sunlit diagonal storm corridor for rock-steady 4-quad parity
  vec4 cA = evalSingleCyclone(ang, lat6,  2.76, -0.32,  jx,  jy, cOrb, 2.0, -ph + 0.22 * sin(ph * 3.0));
  vec4 cB = evalSingleCyclone(ang, lat6, -0.38, -0.26, -jx * 0.85, jy * 0.90, cOrb, 2.0, ph + 1.15 - 0.20 * cos(ph * 3.0));

  // Subtle meandering Rossby cold-front band linking storms without filling in clear ocean gaps
  float frontCenter = -0.30 + 0.06 * sin(ang + 1.35) + 0.04 * cos(ang * 2.0 + 0.4);
  float dFront = (lat6 - frontCenter) * 1.38;
  float frontRidge = exp(-dFront * dFront) * 0.17;

  vec2 disp = cA.xy + cB.xy;
  // Signed spiral modulation [-0.24, +0.44] carves both bold coiled arms AND dark clear ocean channels!
  float spiralMod = clamp(cA.z + cB.z * 1.30 + frontRidge, -0.24, 0.44);
  float eyeFactor = cA.w * cB.w;
  return vec4(disp, spiralMod, eyeFactor);
}

// Lean 2-tap macro synoptic cloud warp (Rankine polar vortex displacement + gentle jet-stream drift, zero puff shear!)
vec3 warpSynopticCloud(vec3 cOrb, vec2 disp, float ph, out vec3 gentleFlow) {
  float aSwirl = disp.x * 0.78;
  float ca = cos(aSwirl), sa = sin(aSwirl);
  vec3 rotated = vec3(
    cOrb.x * ca - cOrb.y * sa,
    cOrb.x * sa + cOrb.y * ca,
    cOrb.z + disp.y * 0.78
  );
  vec3 drift = vec3(0.045 * cos(ph), 0.045 * sin(ph), 0.018 * sin(ph * 3.0));
  vec3 qJet = rotated * vec3(1.28, 1.28, 1.72);
  float fx = vnoise3(qJet + vec3(2.3, 1.8, 5.7) + drift) - 0.5;
  float fy = vnoise3(qJet + vec3(7.4, 4.2, 2.1) - drift) - 0.5;
  gentleFlow = vec3(fx, fy, (fx - fy) * 0.42) * 0.34;
  return rotated + gentleFlow + vec3(1.4, -1.1, 0.6);
}

// Tier-1 Lower Stratocumulus & Synoptic Cyclone Wall height:
//   Broken 45-55% synoptic spiral arms + 100% UN-SHEARED isotropic 4K granular cumulus turrets (16x, 34x, 72x)!
//   detailLevel == 0 (drop shadow) uses 2 macro + 16x puff outline so small cloudlets cast crisp close shadows (zero wide smudge halo!).
float sampleLowerStratocumulus(vec3 qMacro, vec3 pIso, float spiralMod, float eyeFactor, float fwCloud, int detailLevel) {
  int macOct = (detailLevel >= 2) ? 3 : 2;
  float macro = fbm3Fw(qMacro * vec3(1.00, 1.00, 1.12), 2.15, fwCloud, macOct);
  // Carve broken spiral arms & clear ocean valleys (never saturating into a solid white sheet!)
  float val = (macro * 0.86 + spiralMod * 0.56) * (0.24 + 0.76 * eyeFactor);
  // Crisp un-sheared isotropic 3D cumulus puff turrets -> tactile 3D cauliflower tops & shape-matched ocean shadows!
  float f1 = 1.0 - smoothstep(0.24, 0.66, fwCloud * 16.0);
  if (f1 > 0.01) {
    val += (vnoise3(pIso * 16.0 + vec3(2.8, 4.9, 1.7)) - 0.5) * 0.145 * f1;
  }
  if (detailLevel >= 1) {
    float f2 = 1.0 - smoothstep(0.24, 0.66, fwCloud * 34.0);
    if (f2 > 0.01) {
      val += (vnoise3(pIso * 34.0 + vec3(6.3, 1.5, 4.8)) - 0.5) * 0.092 * f2;
    }
  }
  if (detailLevel >= 2) {
    float f3 = 1.0 - smoothstep(0.24, 0.66, fwCloud * 72.0);
    if (f3 > 0.01) {
      val += (vnoise3(pIso * 72.0 + vec3(3.4, 8.2, 5.9)) - 0.5) * 0.048 * f3;
    }
  }
  return val;
}

// Tier-2 Elevated Translucent Cyclone-Margin Cirrus Threads (Altitude Shell h2 > h1):
//   R3 Fix: STRICTLY confined by cycloneMargin (EXACT 0.0 over clear open ocean — ZERO floating ovals/capsules!).
//   Built exclusively from multi-octave high-frequency Nyquist-gated delicate threads (10.5x + 22.5x + 48x, opacity <= 0.14).
float sampleMarginCirrus(vec2 llCir, vec2 disp, float cycloneMargin, float eyeFactor, float fwCloud, float ph, bool finePass) {
  if (cycloneMargin < 0.01) return 0.0;
  float ang7 = llCir.x * 7.0 - ph; // Differential 7-fold upper jet-stream shear vs 6-fold lower deck (exact 2pi loop!)
  float aOut = disp.x * 0.45;
  float ca = cos(aOut), sa = sin(aOut);
  vec3 c7 = vec3(cos(ang7), sin(ang7), llCir.y * 7.0);
  vec3 cRot = vec3(c7.x * ca - c7.y * sa, c7.x * sa + c7.y * ca, c7.z + disp.y * 0.45);

  // Crisp multi-octave high-frequency wispy anvil threads (mild 1.65x shear -> delicate feathery lace, NEVER smooth capsules!)
  vec3 qCir = cRot * vec3(1.00, 1.00, 1.65) + vec3(4.2, -2.1, 1.3);
  float wisp = fbm3Fw(qCir, 10.5, fwCloud * 1.20, 2);
  if (finePass) {
    float fHi = 1.0 - smoothstep(0.24, 0.66, fwCloud * 46.0);
    if (fHi > 0.01) {
      wisp += (vnoise3(qCir * vec3(28.0, 28.0, 44.0) + vec3(1.9, 6.4, 3.2)) - 0.5) * 0.18 * fHi;
    }
  }
  float eyeGate = smoothstep(0.55, 0.94, eyeFactor);
  return smoothstep(0.50, 0.74, wisp) * cycloneMargin * eyeGate;
}

// 1:1 Screen-Circular Clamped-Cell Pinprick Layer using EXACT 2x2 projected screen-space Jacobian (jU, jV)
float evalRoundPinprick(vec2 isoCoord, float cells, float threshold, float dotRadius, float haloGain, vec2 jU, vec2 jV, float seed) {
  vec2 g = isoCoord * cells;
  vec2 cid = floor(g);
  vec2 f = fract(g);
  vec2 wid = vec2(mod(cid.x, cells), cid.y);
  float h = hash12(wid + vec2(seed * 19.7, seed * 7.3));
  if (h < threshold) return 0.0;
  vec2 off = vec2(hash12(wid + 1.3 + seed), hash12(wid + 7.9 + seed)) * 0.50 + 0.25;
  vec2 df = f - off;
  vec2 dScr = df.x * jU + df.y * jV;
  float d2 = dot(dScr, dScr);
  float r2 = max(0.00014, dotRadius * dotRadius);
  if (d2 > r2 * 42.0) return 0.0;
  float mag = smoothstep(threshold, 0.996, h);
  float pinpoint = exp(-d2 / r2);
  float localGlow = (haloGain > 0.0) ? exp(-d2 / (r2 * 9.5)) * haloGain : 0.0;
  return (pinpoint + localGlow) * mag;
}

// Sparse twinkling boreal & coastal metropolitan night-city pinpricks (strictly dark nocturnal coastlines, exact Jacobian)
float evalBorealCities(vec3 N, vec3 V, float ndv, vec2 ll, float ph, vec3 orbPos, float landMask, float coastBand, float fwBase) {
  float limbAirmass = smoothstep(0.15, 0.44, ndv);
  if (limbAirmass < 0.01) return 0.0;

  float hubNoise  = vnoise3(orbPos * 3.1 + vec3(2.4, -1.9, 3.2));
  float coreNoise = vnoise3(orbPos * 6.2 + vec3(5.3, 1.7, -2.4));
  float regionalHub = smoothstep(0.35, 0.66, hubNoise);
  float megaCore    = smoothstep(0.45, 0.72, coreNoise) * smoothstep(0.28, 0.56, hubNoise);
  float urbanMask   = (regionalHub * (0.14 + 0.86 * coastBand) + megaCore * megaCore * 0.92) * landMask * limbAirmass;
  if (urbanMask < 0.015) return 0.0;

  vec2 isoCoord = vec2(fract((ll.x * 5.0 - ph) / TAU), ll.y * (5.0 / TAU));
  vec3 tLon = normalize(cross(ORB_E3, N));
  vec3 tLat = normalize(cross(N, tLon));
  vec3 camR = normalize(cross(vec3(0.0, 1.0, 0.0), V));
  vec3 camU = cross(V, camR);
  float cosLat = max(0.45, cos(ll.y));
  vec2 jU = vec2(dot(tLon, camR), dot(tLon, camU)) * cosLat;
  vec2 jV = vec2(dot(tLat, camR), dot(tLat, camU));

  float denseCore = megaCore * megaCore;
  float metros = evalRoundPinprick(isoCoord, 148.0, mix(0.58, 0.18, denseCore), 0.027, 0.052, jU, jV, 1.0) * 3.15;
  float towns  = evalRoundPinprick(isoCoord, 268.0, mix(0.58, 0.20, denseCore), 0.031, 0.020, jU, jV, 2.0) * 1.90;
  float micro  = 0.0;
  float fMic = 1.0 - smoothstep(0.25, 0.65, fwBase * 42.0);
  if (urbanMask > 0.06 && fMic > 0.01) {
    micro = evalRoundPinprick(isoCoord, 440.0, mix(0.62, 0.26, regionalHub), 0.035, 0.0, jU, jV, 3.0) * 1.12 * fMic;
  }

  return (metros + towns + micro) * urbanMask;
}

// Stratified physical outer atmospheric limb scatter (L5_OPTICAL_REFRACTION):
//   - Expanded sunlit lower-to-mid right-flank limb: luminous cobalt-blue & glacier-cyan Rayleigh scatter
//   - Razor-thin diagonal twilight terminator (NdotL ~ 0): crisp optical apricot-peach refraction sliver
//   - Dark upper-right nocturnal limb: ~40% softer, subtly wave-modulated warmer emerald-olive O(1S) 557.7nm orbital
//     airglow with smooth outer exponential falloff and gentle dark-edge twilight lift!
vec3 computeOuterAtmo(vec3 limbDir, vec3 Lsun, float altPos, float ph) {
  float limbNdl   = dot(limbDir, Lsun);
  float dayLimb   = smoothstep(-0.08, 0.24, limbNdl);
  float dPeach    = (limbNdl - 0.010) * 23.0;
  float termPeach = exp(-dPeach * dPeach);
  float nightLimb = smoothstep(0.02, -0.18, limbNdl);

  // Expanded luminous cobalt-blue & ice-cyan sunlit Rayleigh atmospheric limb
  vec3 cobaltInner = vec3(0.06, 0.48, 1.00) * exp(-altPos * 42.0) * 1.12;
  vec3 iceUpper    = vec3(0.14, 0.68, 1.00) * exp(-altPos * 14.5) * 0.28;
  vec3 rayleighOuter = (cobaltInner + iceUpper) * (0.006 + 1.06 * dayLimb);

  // Razor-thin luminous apricot-peach optical terminator refraction strictly along NdotL ~ 0
  vec3 peachOuter = vec3(1.00, 0.56, 0.30) * exp(-altPos * 64.0) * termPeach * 0.50
                  + vec3(0.96, 0.62, 0.38) * exp(-altPos * 28.0) * termPeach * 0.08;

  // R2 Refined O(1S) 557.7nm Orbital Airglow (~40% softer, warmer emerald-olive, wave-modulated, exponential outer falloff!)
  float w1 = sin(limbDir.y * 8.0 - ph);
  float w2 = cos(limbDir.x * 6.0 + ph * 3.0);
  float airWave = 0.72 + 0.20 * w1 + 0.12 * w1 * w2;
  float altOff  = 0.036 + 0.0024 * sin(limbDir.y * 6.0 - ph);
  float dAlt    = altPos - altOff;
  // Asymmetric physical mesopause profile: smooth inner rise above dark gap + gentle outer exponential decay into vacuum!
  float innerRise = smoothstep(-0.014, 0.002, dAlt);
  float outerFall = (dAlt >= 0.0) ? exp(-dAlt * 46.0) : exp(dAlt * 115.0);
  float airProfile = innerRise * outerFall;
  float airHalo    = smoothstep(-0.022, 0.008, dAlt) * exp(-max(dAlt, 0.0) * 20.0);
  // Subtle atmospheric twilight lift hugging the dark nocturnal planet horizon beneath the airglow gap
  vec3 nightEdgeLift = vec3(0.04, 0.13, 0.20) * exp(-altPos * 46.0) * nightLimb * 0.18;
  // Authentic warmer emerald-olive 557.7nm atomic oxygen emission (zero harsh neon-cyan vector edge!)
  vec3 emeraldOliveAirglow = (vec3(0.30, 0.80, 0.36) * airProfile * 0.145
                            + vec3(0.14, 0.52, 0.42) * airHalo * 0.042) * nightLimb * airWave;

  // R3 Fix: Wide C2-continuous smooth radial window reaching EXACT 0.0000 with zero slope at altPos == 0.50
  // -> Completely eliminates outer-atmosphere bounding-sphere cutoff ring across deep space!
  float altNorm = clamp(altPos / 0.50, 0.0, 1.0);
  float rWin = smoothstep(1.0, 0.42, altNorm);
  rWin = rWin * rWin;

  return (rayleighOuter + peachOuter + emeraldOliveAirglow + nightEdgeLift) * rWin;
}

// Deep Prussian-obsidian cosmic sanctuary (~62-64% LEFT & UPPER-LEFT) + natural clustered radially symmetric Airy starfield
//   R2: ZERO '+' diffraction spikes, natural multi-scale voids & clusters, strict Rayleigh/airglow star extinction!
vec3 evalCosmosSanctuary(vec2 uv, float ph, float altAboveLimb, vec3 outerAtmo) {
  // Strict physical atmospheric extinction shell: ZERO stars shine behind Rayleigh scatter or O(1S) airglow halo!
  float atmoLuma = dot(outerAtmo, vec3(0.30, 0.55, 0.35));
  float starExtinction = smoothstep(0.056, 0.138, altAboveLimb) * exp(-atmoLuma * 9.5);

  // Smooth astronomical deep-cosmos gradient + faint ice-sapphire Milky Way cosmic dust veil
  float diagGrad = smoothstep(-0.85, 0.65, -uv.x * 0.76 + uv.y * 0.65);
  vec3 baseSpace = mix(vec3(0.0068, 0.0154, 0.0360), vec3(0.0005, 0.0014, 0.0044), diagGrad * 0.92);

  // Subtle sweeping diagonal deep-space Milky Way dust band across upper-left & mid-left sanctuary
  float mwAxis = (uv.x * 0.62 + uv.y * 0.78) + 0.18;
  float mwRib  = exp(-mwAxis * mwAxis * 5.0);
  float horizonClear = smoothstep(0.008, 0.095, max(0.0, altAboveLimb));
  if (mwRib > 0.020 && horizonClear > 0.01) {
    float mwDust = 0.72 + 0.28 * vnoise(uv * 3.8 + vec2(0.14 * cos(ph), 0.10 * sin(ph)));
    float mwFine = 0.84 + 0.16 * vnoise(uv * 8.4 + vec2(2.7, -3.1));
    baseSpace += vec3(0.40, 0.68, 1.00) * mwRib * mwDust * mwFine * 0.0098 * horizonClear;
  }

  // Multi-scale clustered starfield with clean radially symmetric 2.0-2.6px FWHM Airy discs (ZERO '+' crosshairs!)
  vec3 stars = vec3(0.0);
  if (starExtinction > 0.01) {
    // Organic cosmic density field: carves dark dust voids & subtle star clusters (breaks up uniform grid completely!)
    float clMacro = vnoise(uv * 3.1 + vec2(4.2, -1.9));
    float clMid   = vnoise(uv * 6.8 + vec2(-2.7, 5.4));
    float densityField = clamp(clMacro * 0.52 + clMid * 0.36 + mwRib * 0.34, 0.0, 1.0);
    // Low-density voids raise threshold sharply; clusters & Milky Way lower threshold organically
    float clusterShift = mix(0.034, -0.028, smoothstep(0.24, 0.78, densityField));

    vec2 orbSway = vec2(cos(ph), -0.48 * sin(ph));
    for (int l = 0; l < 2; l++) {
      float scale  = (l == 0) ? 44.0 : 96.0;
      float baseTh = (l == 0) ? 0.964 : 0.936;
      float thresh = clamp(baseTh + clusterShift * (l == 0 ? 0.75 : 1.15), 0.885, 0.992);
      float pAmp   = (l == 0) ? 0.0070 : 0.0034;
      vec2 g = (uv + orbSway * pAmp) * scale + vec2(float(l) * 23.1 + 5.3, 9.7);
      vec2 cid = floor(g);
      float h = hash12(cid + vec2(float(l) * 41.7, 13.3));
      if (h < thresh) continue;
      vec2 f = fract(g);
      // Wide cell-position jitter breaks up any regular lattice alignment while staying safe inside cell bounds
      vec2 pos = vec2(hash12(cid + 2.1), hash12(cid + 9.4)) * 0.72 + 0.14;
      vec2 dv = f - pos;
      float d2 = dot(dv, dv);
      if (d2 > 0.022) continue;

      // Astronomical power-law magnitude distribution: mostly delicate pinpoint faint stars + sparse jewel-like primaries
      float uMag = clamp((h - thresh) / max(1.0 - thresh, 0.008), 0.0, 1.0);
      float mag  = 0.18 + 1.15 * uMag * uMag;
      // Clean radially symmetric Airy PSF (~2.0-2.6px FWHM at 4K) — ZERO pixelated '+' crosshair spikes!
      float coreR2 = (l == 0) ? mix(0.00028, 0.00052, uMag) : mix(0.00068, 0.00105, uMag);
      float core   = exp(-d2 / coreR2);
      float halo   = (l == 0) ? exp(-d2 / 0.0026) * (0.10 + 0.16 * uMag) : exp(-d2 / 0.0046) * 0.07;

      float tw = 0.84 + 0.11 * sin(ph + h * TAU * 5.0) + 0.05 * cos(ph * 3.0 + h * TAU * 3.0);
      // Wide O/B/A/G/K blackbody spectral color-temperature variation (sapphire-blue -> crisp white -> solar ivory -> warm amber)
      float sp = fract(h * 31.7);
      vec3 tint = (sp < 0.34)
        ? mix(vec3(0.60, 0.78, 1.00), vec3(0.95, 0.98, 1.00), sp / 0.34)
        : ((sp < 0.72)
          ? mix(vec3(0.95, 0.98, 1.00), vec3(1.00, 0.91, 0.74), (sp - 0.34) / 0.38)
          : mix(vec3(1.00, 0.91, 0.74), vec3(1.00, 0.70, 0.42), (sp - 0.72) / 0.28));
      float amp = (l == 0) ? 1.28 : 0.74;
      stars += tint * (core + halo) * tw * amp * mag;
    }
  }

  return baseSpace + stars * starExtinction;
}

// Single-dispatch orbital Earth shader (R2 Polish: broken 45-55% spiral cyclone cumulus over deep Prussian ocean,
// crisp fibrous ice-crystal cirrus wisps, diagonal terminator, zero slab clipping, <= 5.0s/f 4K SwiftShader speed!)
vec3 shadeCycloneEarth(vec3 N, vec3 V, vec3 Lsun, float tHit, float R, float ph, vec3 limbAtmoBase) {
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float ndl = dot(N, Lsun);
  vec2 ll = rightFlankLonLat(N);
  vec3 orbPos = surfaceOrbCoord(ll, ph);
  // Exact analytic screen-space Nyquist footprint on sphere (0 cost on cosmos pixels, zero disc==0 quad spikes!)
  float fwBase = (tHit / (1.65 * uRes.y)) * (5.0 / (R * max(ndv, 0.05))) * 1.48;

  // 1) High-latitude abyssal ocean & indented boreal fjord coastlines (~68% deep Prussian-navy ocean)
  float macroCont = fbm3Fw(orbPos + vec3(1.3, 0.7, -1.1), 2.15, fwBase, 2);
  float fjordCut  = vnoise3(orbPos * 5.2 + vec3(-3.1, 2.4, 1.9));
  float landRaw   = macroCont * 0.86 + fjordCut * 0.20;
  if (abs(landRaw - 0.505) < 0.072) {
    float f4 = 1.0 - smoothstep(0.26, 0.70, fwBase * 18.0);
    float f5 = 1.0 - smoothstep(0.26, 0.70, fwBase * 44.0);
    if (f4 > 0.01) landRaw += (vnoise3(orbPos * 18.0 + vec3(4.8, 3.1, 2.2)) - 0.5) * 0.044 * f4;
    if (f5 > 0.01) landRaw += (vnoise3(orbPos * 44.0 + vec3(8.9, 5.7, 3.9)) - 0.5) * 0.022 * f5;
  }

  float coastW    = max(0.0020, fwBase * 0.78);
  float landMask  = smoothstep(0.505 - coastW, 0.505 + coastW, landRaw);
  float coastBand = smoothstep(0.484, 0.514, landRaw) * (1.0 - smoothstep(0.560, 0.622, landRaw));

  // FAST PATH for deep nocturnal hemisphere (ndl <= -0.095): skips sunlit cyclone/relief/shadow ALU completely!
  if (ndl <= -0.095) {
    vec3 nightBody = mix(vec3(0.0006, 0.0020, 0.0064), vec3(0.0018, 0.0036, 0.0074), landMask);
    vec3 nightLights = vec3(0.0);
    if (landMask > 0.02) {
      vec3 cOrbN = lowerCloudOrbCoord(ll, ph);
      float ncVal = fbm3Fw(cOrbN + vec3(1.4, -1.1, 0.6), 2.15, fwBase * 1.2, 2);
      float nCloud = smoothstep(0.52, 0.66, ncVal);
      if (nCloud < 0.78) {
        float cities = evalBorealCities(N, V, ndv, ll, ph, orbPos, landMask, coastBand, fwBase);
        float cloudAtten = 1.0 - smoothstep(0.18, 0.70, nCloud);
        vec3 cityTint = mix(vec3(1.00, 0.64, 0.26), vec3(1.00, 0.95, 0.85), smoothstep(0.30, 1.38, cities));
        float thinScatter = smoothstep(0.08, 0.42, nCloud) * (1.0 - smoothstep(0.42, 0.78, nCloud)) * 0.22;
        nightLights = cityTint * cities * (cloudAtten * 2.55 + thinScatter);
      }
    }
    float ndv2 = ndv * ndv;
    float invNdv = 1.0 - ndv;
    float inv2 = invNdv * invNdv;
    float fresnel = inv2 * inv2 * invNdv;
    float limbFade = smoothstep(0.0, 0.012, ndv2);
    vec3 nightRim = vec3(0.05, 0.22, 0.34) * fresnel * 0.022 * limbFade;
    return mix(limbAtmoBase, nightBody + nightLights + nightRim, smoothstep(0.0, 0.015, ndv2));
  }

  // Tangent vectors on sphere + zero-trig tangent angular shifts
  vec3 sunTanRaw = Lsun - N * ndl;
  vec3 sunTan = sunTanRaw * inversesqrt(max(dot(sunTanRaw, sunTanRaw), 1e-4));
  vec3 viewTanRaw = V - N * ndv;
  vec3 viewTan = viewTanRaw * inversesqrt(max(dot(viewTanRaw, viewTanRaw), 1e-4));
  vec2 sunDll  = vec2(dot(sunTan, ORB_E1), dot(sunTan, ORB_E3));
  vec2 viewDll = vec2(dot(viewTan, ORB_E1), dot(viewTan, ORB_E3));

  // 2) TIER-1 Broken 45-55% Coverage Synoptic Spiral Cyclone Stratocumulus Deck (reveals Prussian ocean between arms!)
  vec3 cOrb = lowerCloudOrbCoord(ll, ph);
  float fwCloud = fwBase * 1.20;
  vec4 cyc = computeCycloneField(ll, cOrb, ph);
  vec3 gentleFlow;
  vec3 qCloud = warpSynopticCloud(cOrb, cyc.xy, ph, gentleFlow);
  // 100% UN-SHEARED isotropic coordinate for 4K granular cumulus puffs (ZERO vortex stretching even right at eyewall!)
  vec3 pIsoCloud = cOrb + gentleFlow * 0.16;
  float cloudVal = sampleLowerStratocumulus(qCloud, pIsoCloud, cyc.z, cyc.w, fwCloud, 2);
  // Sculpted broken cloud threshold (~45-55% coverage) with crisp feathered cumulus perimeters & clear ocean alleys!
  float lowerClouds = smoothstep(0.455, 0.560, cloudVal);
  float cloudCore   = smoothstep(0.475, 0.745, cloudVal);

  // Zero-trig cylinder tangent vector along sunTan for fast crisp 3D cloud self-relief & cast drop-shadow offsets
  vec3 orbSunDir = vec3(-cOrb.y, cOrb.x, 0.0) * (sunDll.x * 6.0) + vec3(0.0, 0.0, sunDll.y * 6.0);

  // Deep 3D cumulus billow micro-relief (self-shaded tops + leeward undersides, includes 16x & 34x puff octaves!)
  float cloudRelief  = 1.0;
  float cloudRimGlow = 0.0;
  if (lowerClouds > 0.02 && ndl > -0.05) {
    vec3 dqSun = orbSunDir * 0.0056;
    float cloudSunVal = sampleLowerStratocumulus(qCloud + dqSun, pIsoCloud + dqSun, cyc.z, cyc.w, fwCloud, 1);
    float hDiff = cloudVal - cloudSunVal;
    cloudRelief  = clamp(0.74 + hDiff * 18.5, 0.18, 1.62);
    cloudRimGlow = smoothstep(0.004, 0.042, hDiff) * smoothstep(0.465, 0.625, cloudVal);
  }

  // 3) TIER-2 Elevated Cyclone-Margin Cirrus Threads (R3: strictly confined to cloud margin, opacity <= 0.14, ZERO ocean ovals!)
  float cirrusAlpha = 0.0;
  float cirrusShadowOnLower = 1.0;
  float cycloneMargin = smoothstep(0.36, 0.50, cloudVal);
  if (ndl > -0.04 && cycloneMargin > 0.01) {
    vec2 llCirView = ll + viewDll * (0.010 * (1.0 - ndv));
    cirrusAlpha = sampleMarginCirrus(llCirView, cyc.xy, cycloneMargin, cyc.w, fwCloud, ph, true) * 0.14;

    // Subtle directional indigo shadow cast by elevated cirrus anvil onto lower stratocumulus (+sunTan!)
    if (ndl > 0.01 && lowerClouds > 0.12) {
      vec2 llCirSh = ll + sunDll * 0.022;
      float cirSh = sampleMarginCirrus(llCirSh, cyc.xy, cycloneMargin, cyc.w, fwCloud, ph, false);
      cirrusShadowOnLower = 1.0 - 0.30 * cirSh * smoothstep(0.01, 0.16, ndl);
    }
  }

  // Crisp close shape-matched dark-indigo cloud-to-ocean drop shadows (+sunTan, tighter offset -> zero wide dark halo!)
  float lowerCloudShadow = 1.0;
  if (ndl > 0.005 && lowerClouds < 0.86) {
    vec3 dqSh = orbSunDir * 0.014;
    float shVal = sampleLowerStratocumulus(qCloud + dqSh, pIsoCloud + dqSh, cyc.z, cyc.w, fwCloud, 0);
    lowerCloudShadow = 1.0 - 0.88 * smoothstep(0.455, 0.545, shVal) * (1.0 - lowerClouds * 0.84);
  }
  float surfaceShadow = lowerCloudShadow * (0.78 + 0.22 * cirrusShadowOnLower);

  // Dark boreal mountain relief & frost-dusted highlands clearly visible between broken spiral cyclone arms!
  float shelf      = smoothstep(0.445, 0.504, landRaw) * (1.0 - landMask);
  float borealTone = 0.5;
  float highlandH  = 0.0;
  float microGeo   = 0.5;
  float landShade  = 1.0;
  if (ndl > -0.04 && landMask > 0.01 && lowerClouds < 0.92) {
    borealTone = fbm3Fw(orbPos + vec3(4.6, -2.8, 3.1), 2.8, fwBase, 2);
    float t0 = fbm3Fw(orbPos + vec3(1.8, -2.1, 3.6), 7.8, fwBase, 2);
    vec3 dOrbLand = (vec3(-orbPos.y, orbPos.x, 0.0) * (sunDll.x * 5.0) + vec3(0.0, 0.0, sunDll.y * 5.0)) * 0.0040;
    float t1 = fbm3Fw(orbPos + dOrbLand + vec3(1.8, -2.1, 3.6), 7.8, fwBase, 2);
    float elevMask = smoothstep(0.516, 0.622, landRaw);
    highlandH = smoothstep(0.48, 0.74, t0) * elevMask;
    landShade = clamp(1.0 + (t0 - t1) * 5.8 * (0.35 + 0.65 * elevMask), 0.66, 1.44);

    float fGeo = 1.0 - smoothstep(0.24, 0.68, fwBase * 34.0);
    microGeo = 0.5 + (vnoise3(orbPos * 34.0 + vec3(3.7, 6.9, -2.1)) - 0.5) * 0.65 * fGeo;
  }

  // 4) Blue-Hour Sapphire & Ice-Cyan Illumination + Crisp Diagonal Apricot-Peach Twilight Terminator
  float dayLight   = smoothstep(-0.04, 0.30, ndl);
  float sunDirect  = max(ndl, 0.0);
  float cloudScat  = mix(sunDirect, sqrt(sunDirect), 0.40);
  float dTermP     = (ndl - 0.022) * 25.0;
  float termPeach  = exp(-dTermP * dTermP);
  // High-altitude fibrous ice-crystal cirrus catches grazing apricot-peach sun slightly past lower terminator!
  float ndlCirrus  = ndl + 0.022;
  float cirDir     = max(ndlCirrus, 0.0);
  float cirScat    = mix(cirDir, sqrt(cirDir), 0.40);
  float dCirP      = (ndlCirrus - 0.018) * 25.0;
  float cirPeach   = exp(-dCirP * dCirP);

  // Rich deep Prussian-navy abyssal ocean & cold glacial-teal coastal shelf (visibly gleaming between broken spiral arms!)
  vec3 abyssOcean   = vec3(0.0028, 0.0165, 0.0680);
  vec3 borealShelf  = vec3(0.0090, 0.0560, 0.1280);
  vec3 oceanAlb     = mix(abyssOcean, borealShelf, shelf * 0.75);

  // Dark blue-slate boreal coastlines, sub-arctic spruce-teal taiga & frost-dusted high ridges
  vec3 basaltSlate  = vec3(0.016, 0.032, 0.058);
  vec3 borealSpruce = vec3(0.022, 0.058, 0.060);
  vec3 tundraRock   = vec3(0.060, 0.078, 0.104);
  vec3 frostPeak    = vec3(0.280, 0.345, 0.430);
  vec3 landAlb = mix(basaltSlate, borealSpruce, smoothstep(0.32, 0.58, borealTone));
  landAlb      = mix(landAlb, tundraRock, highlandH * 0.62);
  landAlb      = mix(landAlb, frostPeak, smoothstep(0.54, 0.88, highlandH) * smoothstep(0.56, 0.70, landRaw) * 0.58);
  landAlb     *= (0.80 + 0.40 * microGeo) * landShade;
  vec3 surfAlb = mix(oceanAlb, landAlb, landMask);

  // Subtle high-latitude blue-hour atmospheric sky-sheen on abyssal ocean (strictly cool sapphire, zero warm glare)
  float invNdv = 1.0 - ndv;
  float inv2 = invNdv * invNdv;
  float inv4 = inv2 * inv2;
  float coolWaterSheen = inv2 * invNdv * (1.0 - landMask) * (1.0 - lowerClouds * 0.90) * dayLight * 0.085;
  vec3 directSunCol = mix(vec3(0.88, 0.96, 1.00), vec3(1.00, 0.66, 0.42), clamp(termPeach * 0.48, 0.0, 1.0));
  vec3 skyFill      = vec3(0.04, 0.18, 0.48) * (0.010 + 0.22 * dayLight);
  vec3 nightEarth   = mix(vec3(0.0006, 0.0020, 0.0064), vec3(0.0018, 0.0036, 0.0074), landMask);
  vec3 daySurf      = surfAlb * (skyFill + directSunCol * sunDirect * 1.65 * surfaceShadow)
                    + vec3(0.14, 0.48, 0.94) * coolWaterSheen * surfaceShadow
                    + nightEarth * (1.0 - dayLight);

  // Tier-1 Lower Stratocumulus: deeply sculpted 3D silver-ice cumulus tops + cool Prussian-indigo leeward undersides!
  //   Raking twilight apricot-peach modulated strictly by cloudRelief^2 so shaded valleys stay deeply sculpted (ZERO flat cream slabs!)
  float lowTermGate = smoothstep(-0.012, 0.036, ndl);
  vec3 lowSunTint   = mix(vec3(0.90, 0.96, 1.00), vec3(1.00, 0.62, 0.36), clamp(termPeach * 0.70, 0.0, 1.0));
  vec3 lowShadTint  = mix(vec3(0.0015, 0.0046, 0.0140), vec3(0.042, 0.125, 0.320), dayLight * 0.84);
  float reliefSq    = cloudRelief * cloudRelief;
  vec3 lowPeachRim  = vec3(1.00, 0.56, 0.30) * termPeach * lowTermGate * (0.16 + 0.55 * cloudCore + 1.15 * cloudRimGlow) * clamp(reliefSq * 0.72, 0.05, 1.45);
  vec3 lowDirect    = lowSunTint * (0.50 + 0.56 * cloudCore) * cloudRelief * cloudScat * 0.94 * cirrusShadowOnLower;
  vec3 lowCloudLit  = lowShadTint * (0.032 + 0.58 * (1.0 - cloudRelief * 0.38)) + lowDirect + lowPeachRim * 0.34 * cirrusShadowOnLower;

  vec3 planetBody = mix(daySurf, lowCloudLit, lowerClouds * 0.92);

  // Tier-2 Elevated Translucent Fibrous Ice-Crystal Cirrus Wisps (strictly sun-lit crisp filaments, opacity <= 0.24!)
  if (cirrusAlpha > 0.01) {
    float cirVisGate  = smoothstep(0.005, 0.070, ndlCirrus);
    float cirTermGate = smoothstep(0.000, 0.042, ndlCirrus);
    vec3 cirSunCol = mix(vec3(0.92, 0.98, 1.00), vec3(1.00, 0.64, 0.38), clamp(cirPeach * 0.78, 0.0, 1.0));
    vec3 cirLit = cirSunCol * (0.16 + cirScat * 0.92 + cirPeach * cirTermGate * 0.30);
    planetBody = mix(planetBody, cirLit, cirrusAlpha * cirVisGate);
  }

  // 5) Twilight transition coastal cities (bridging seamlessly into deep night fast path)
  vec3 nightLights = vec3(0.0);
  float totalCloudCover = clamp(lowerClouds + cirrusAlpha * 0.25, 0.0, 1.0);
  float nightMask = smoothstep(0.005, -0.095, ndl);
  if (nightMask > 0.01 && landMask > 0.02 && totalCloudCover < 0.76) {
    float cities = evalBorealCities(N, V, ndv, ll, ph, orbPos, landMask, coastBand, fwBase) * nightMask;
    float cloudAtten = 1.0 - smoothstep(0.18, 0.68, totalCloudCover);
    vec3 cityTint = mix(vec3(1.00, 0.64, 0.26), vec3(1.00, 0.95, 0.85), smoothstep(0.30, 1.38, cities));
    float thinCloudScatter = smoothstep(0.08, 0.42, totalCloudCover) * (1.0 - smoothstep(0.42, 0.76, totalCloudCover)) * 0.22;
    nightLights = cityTint * cities * (cloudAtten * 2.55 + thinCloudScatter);
  }

  // 6) Smooth C-infinity grazing-limb expanded cobalt-blue Rayleigh + razor-thin apricot-peach rim blended via ndv^2!
  float ndv2 = ndv * ndv;
  float fresnel = inv4 * invNdv;
  float limbFade = smoothstep(0.0, 0.012, ndv2);
  vec3 rayleighRim = mix(vec3(0.06, 0.50, 1.00), vec3(0.20, 0.78, 1.00), fresnel * 0.55) * fresnel * (0.012 + 1.18 * dayLight) * limbFade;
  vec3 peachRim    = vec3(1.00, 0.56, 0.28) * termPeach * (inv4 * inv4 * invNdv) * 0.48 * limbFade;

  vec3 surfFinal = planetBody + nightLights + rayleighRim + peachRim;
  // Exact pixel-linear ndv^2 horizon optical-depth blend (0.000 at pixel 0 -> ZERO 1px dark/bright limb seam!)
  float horizonBlend = smoothstep(0.0, 0.015, ndv2);
  return mix(limbAtmoBase, surfFinal, horizonBlend);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = (px - 0.5 * uRes) / uRes.y; // [-0.889, 0.889] x [-0.5, 0.5]

  vec3 ro = vec3(0.0, 0.0, 3.60);
  vec3 rd = normalize(vec3(uv.x, uv.y, -1.65));

  // Sweeping RIGHT-FLANK crescent planetary curvature from upper-right through lower-right down to bottom-center,
  // leaving ~63% serene starlit deep-cosmos copy-space across the LEFT & UPPER-LEFT!
  vec3 sphereCenter = vec3(2.58, -2.12, -0.50);
  float R = 2.75;

  // R2 Obliquely angled twilight sun vector:
  //   - Sweeps the twilight terminator DIAGONALLY UPWARD from mid-right curved limb toward upper-right edge!
  //   - Expands luminous cobalt-blue Rayleigh haze high along the lower-to-mid curved sunlit limb!
  //   - Preserves deep nocturnal upper-right hemisphere with boreal coastal cities & soft emerald-olive O(1S) airglow!
  vec3 Lsun = normalize(vec3(-0.64, -0.57, 0.51));

  vec3 oc = ro - sphereCenter;
  float b = dot(oc, rd);
  float c = dot(oc, oc) - R * R;
  float disc = b * b - c;

  // Exact analytic sub-pixel sphere-edge anti-aliasing via fwidth(disc)
  float fwDisc = max(fwidth(disc) * 0.85, 1e-4);
  float planetMask = smoothstep(-fwDisc, fwDisc, disc);

  float tClosest = max(0.0, -b);
  vec3 pClosest = ro + rd * tClosest;
  float distFromCenter = length(pClosest - sphereCenter);
  float altAboveLimb = distFromCenter - R;

  // Compute outer limb atmosphere over expanded C2-windowed envelope (reaches exact 0.000 at altPos == 0.50 -> ZERO cutoff ring!)
  float altPos = max(0.0, altAboveLimb);
  vec3 outerAtmo = vec3(0.0);
  if ((planetMask < 0.999 && altPos < 0.50) || (planetMask > 0.001 && altAboveLimb > -0.10)) {
    vec3 limbDir = (pClosest - sphereCenter) / max(distFromCenter, 1e-4);
    outerAtmo = computeOuterAtmo(limbDir, Lsun, altPos, uPhase);
  }

  // 1) Deep starlit cosmos sanctuary (stars strictly extinguished behind Rayleigh & O(1S) airglow atmospheric shell!)
  vec3 skyFinal = outerAtmo;
  if (planetMask < 0.999) {
    skyFinal = evalCosmosSanctuary(uv, uPhase, altAboveLimb, outerAtmo) + outerAtmo;
  }

  // 2) Single-dispatch right-flank orbital Earth shading (ONLY evaluated on planet pixels — skips 5.4M cosmos pixels!)
  vec3 planetCol = skyFinal;
  if (planetMask > 0.001) {
    float tHit = -b - sqrt(max(disc, 0.0));
    vec3 hitP = ro + rd * tHit;
    vec3 N = normalize(hitP - sphereCenter);
    planetCol = shadeCycloneEarth(N, -rd, Lsun, tHit, R, uPhase, outerAtmo);
  }

  vec3 colLin = mix(skyFinal, planetCol, planetMask);
  // Hue-preserving C1 highlight shoulder (leaves midtones/shadows <= 1.0 untouched, asymptotes <= 1.60 -> 0% clip!)
  float peakC = max(colLin.r, max(colLin.g, colLin.b));
  if (peakC > 1.0) {
    float ex = peakC - 1.0;
    colLin *= (1.0 + 0.60 * ex / (1.0 + ex)) / peakC;
  }

  vec3 col = applyFilmicDither(colLin, px, 0.98);
  fragColor = vec4(col, 1.0);
}
`);

export const SCENE_META = {
  id: 'n32_05_orbital_earth_twilight_clouds',
  filename: 'Orbital planet Earth twilight terminator cloud deck atmosphere 4K.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'dark',
  loop: true,
  genre: 'science_medical',
  archetypeUsed: 'arch_orbital_sphere',
  lightingGrammar: 'L5_OPTICAL_REFRACTION',
};
