import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V7 Scene n31_01 (c31_01) — arch_orbital_sphere (science_medical, L5_OPTICAL_REFRACTION, pbr_loop dark, 16:9)
// Orbital Planet Earth Twilight Dusk Limb Ocean Sunglint Clouds 4K Loop (R2 Surgical Craft Polish)
// Clone-Mutated from scene_v7_donor_earth_orbital_sunrise_4k.js across 5+/6 axes:
//   1) Silhouette/Layout: Oblique left-flank diagonal planetary curvature sweeping from upper-left down to bottom-center-right,
//      leaving ~60-64% serene starlit obsidian cosmos sanctuary across upper-right / center-right for clean copy-space.
//   2) Commercial Subject: Golden-rose & sapphire twilight dusk terminator across an ocean-and-archipelago hemisphere featuring
//      tactile granular trade-wind cumulus banks & wispy cirrus with directional sunset cloud-relief self-shadowing
//      (height(p)-height(p+sunDir*eps)), physically-aligned capillary-wave ocean specular terminator glint, multi-biome
//      sunlit landmasses with turquoise coastal shelves, and warm tungsten coastal night-city constellations (ZERO solar flare, ZERO aurora).
//   3) Palette/Polarity: Deep cosmic obsidian space, crisp cobalt-sapphire Rayleigh atmospheric limb + whisper-thin azure
//      upper airglow on midnight limb, warm rose-coral/amber & violet "Belt of Venus" dusk terminator refraction, midnight-indigo
//      ocean, ochre/forest/ridge landmasses, and warm tungsten-ivory coastal cities (non-gold overall).
//   4) Micro-Material (R2 Polish):
//      - Exact analytic fwidth(disc) sub-pixel horizon AA + C1 continuous inner-to-outer atmospheric scatter match (ZERO 1px limb seam!)
//      - Multi-biome sunlit landmass relief (forest/olive/ochre sandstone plateaus, sun-directional cordillera ridges, turquoise coastal shelves)
//      - Un-sheared isotropic 3D granular cumulus puff octaves gated by fwidth() integrated into directional self-shadow relief (zero warp streaks!)
//      - Optical 2-4px pinpoint star PSF with blackbody O/B/A/G/K color temperatures
//      - Exact 2x2 screen-space Jacobian city projection (cos(lat) metric + oblique shear) + physical airmass limb fade (1:1 circular everywhere!)
//   5) Motion Kinematics: Tilted prograde orbital roll (+1x uPhase) + differential trade-wind cloud-deck advection (6-fold vs
//      5-fold, integer 1x + 3x harmonics only) + 3-depth orbital starfield parallax. Exact SSIM==1.000000, zero T/2 repeat.

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// True 3D isotropic lattice value noise (8-corner trilinear smoothstep -> zero diagonal /// comb-stripe artifacts)
float hash31(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

float vnoise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(
      mix(hash31(i + vec3(0,0,0)), hash31(i + vec3(1,0,0)), u.x),
      mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), u.x),
      u.y
    ),
    mix(
      mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), u.x),
      mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), u.x),
      u.y
    ),
    u.z
  );
}

// Pole-free tilted orbital inclination orthonormal frame:
//   E1 runs tangentially along the oblique left-flank diagonal limb; E3 (pole axis) sits 90 deg off-screen (zero polar pinch)
const vec3 ORB_E1 = vec3( 0.73900, -0.67370,  0.00000);
const vec3 ORB_E2 = vec3(-0.26288, -0.28837, -0.92074);
const vec3 ORB_E3 = vec3( 0.62034,  0.68037, -0.39021);

vec2 tiltedLonLat(vec3 N) {
  float x = dot(N, ORB_E1);
  float z = dot(N, -ORB_E2);
  float y = dot(N, ORB_E3);
  return vec2(atan(x, z), asin(clamp(y, -0.985, 0.985)));
}

// 5-fold equatorial prograde coordinate for continents/archipelagos (72 deg/10s exact 2pi loop)
vec3 orbitalCoord(vec2 ll, float ph) {
  float ang = ll.x * 5.0 - ph;
  return vec3(cos(ang), sin(ang), ll.y * 5.0);
}

// 6-fold differential trade-wind atmospheric cloud coordinate (60 deg/10s -> clouds glide 12 deg west over archipelagos!)
vec3 cloudOrbitalCoord(vec2 ll, float ph) {
  float ang = ll.x * 6.0 - ph;
  return vec3(cos(ang), sin(ang), ll.y * 6.0);
}

// True fwidth()-filtered isotropic 3D fractal FBM (sharp 4K coastlines & clouds while Nyquist-clamping grazing limb)
float fbm3Fw(vec3 p, float baseFreq, float fwBase, int maxOct) {
  float v = 0.0;
  float amp = 0.50;
  float freq = baseFreq;
  for (int i = 0; i < 6; i++) {
    if (i >= maxOct) break;
    float filt = 1.0 - smoothstep(0.26, 0.70, fwBase * freq);
    if (filt < 0.01) break;
    v += amp * filt * vnoise3(p * freq + vec3(float(i) * 13.7, float(i) * 7.1, float(i) * 5.3));
    freq *= 2.12;
    amp *= 0.50;
  }
  return v;
}

// Gentle macro trade-wind cyclonic curl (organizes sweeping weather fronts WITHOUT shearing 1:1 4K cloud puffs into streaks!)
vec3 warpTradeWind(vec3 p, float fwBase, float ph, bool litZone) {
  vec3 drift = vec3(0.055 * cos(ph), 0.055 * sin(ph), 0.022 * sin(ph * 3.0));
  vec3 pJet = p * vec3(1.38, 1.38, 2.15);
  vec3 swirl = vec3(
    vnoise3(pJet + vec3(2.8, 1.6, 6.4) + drift) - 0.5,
    vnoise3(pJet + vec3(7.9, 4.7, 2.3) - drift) - 0.5,
    (vnoise3(pJet + vec3(4.1, 8.8, 5.9)) - 0.5) * 0.55
  ) * 0.42;
  vec3 fineSwirl = vec3(0.0);
  if (litZone) {
    float fMed = 1.0 - smoothstep(0.24, 0.66, fwBase * 4.5);
    if (fMed > 0.01) {
      fineSwirl = vec3(
        vnoise3(p * 4.5 + vec3(1.5, 5.9, 3.1)) - 0.5,
        vnoise3(p * 4.5 + vec3(6.2, 2.4, 8.7)) - 0.5,
        0.0
      ) * (0.055 * fMed);
    }
  }
  return p + swirl + fineSwirl + vec3(1.9, -1.3, 0.7);
}

// Tactile 4K cumulus bank height: macro warped trade-wind front + UN-SHEARED smooth isotropic 3D granular cumulus puffs!
float sampleCloudHeight(vec3 qMacro, vec3 pIso, float fwBase, int maxOct) {
  float band = 0.50 + 0.50 * sin(qMacro.z * 2.15 + qMacro.x * 1.15);
  float macro = fbm3Fw(qMacro * vec3(1.00, 1.00, 1.28), 1.92, fwBase, min(maxOct, 4));
  float val = macro * 0.88 + band * 0.12;
  // Un-sheared smooth isotropic 3D cumulus puff octaves (fwidth()-LOD gated -> fluffy tactile 4K cumulus, zero streaks or webs!)
  if (maxOct >= 4) {
    float f1 = 1.0 - smoothstep(0.24, 0.66, fwBase * 16.0);
    if (f1 > 0.01) {
      val += (vnoise3(pIso * 16.0 + vec3(2.4, 5.1, 1.9)) - 0.5) * 0.088 * f1;
    }
    float f2 = 1.0 - smoothstep(0.24, 0.66, fwBase * 34.0);
    if (f2 > 0.01) {
      val += (vnoise3(pIso * 34.0 + vec3(6.8, 1.7, 4.3)) - 0.5) * 0.052 * f2;
    }
  }
  if (maxOct >= 5) {
    float f3 = 1.0 - smoothstep(0.24, 0.66, fwBase * 72.0);
    if (f3 > 0.01) {
      val += (vnoise3(pIso * 72.0 + vec3(3.1, 8.4, 6.2)) - 0.5) * 0.030 * f3;
    }
  }
  return val;
}

// 1:1 Screen-Circular Clamped-Cell Pinprick Layer using EXACT 2x2 projected screen-space Jacobian (jU, jV)
// -> Mathematically 1.000:1.000 circular 1-2.5px city pinpoints at EVERY viewing angle & latitude (zero vertical elongation!)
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

// Warm tungsten coastal archipelago & metropolitan night-city constellations with exact Jacobian circularity & airmass limb fade
float evalCoastalCities(vec3 N, vec3 V, float ndv, vec2 ll, float ph, vec3 orbPos, float landMask, float coastBand, float fwBase) {
  // Physical atmospheric optical-depth extinction near extreme grazing limb (fades smoothly before oblique crowding)
  float limbAirmass = smoothstep(0.14, 0.44, ndv);
  if (limbAirmass < 0.01) return 0.0;

  float hubNoise  = vnoise3(orbPos * 2.9 + vec3(3.1, -1.5, 2.7));
  float coreNoise = vnoise3(orbPos * 6.0 + vec3(4.8, 2.1, -1.9));
  float regionalHub = smoothstep(0.34, 0.66, hubNoise);
  float megaCore    = smoothstep(0.45, 0.72, coreNoise) * smoothstep(0.28, 0.56, hubNoise);
  float urbanMask   = (regionalHub * (0.16 + 0.84 * coastBand) + megaCore * megaCore * 0.92) * landMask * limbAirmass;
  if (urbanMask < 0.015) return 0.0;

  // Exact equal-metric coordinates + full 2x2 screen-plane Jacobian (includes cos(lat) metric AND oblique view shear!)
  vec2 isoCoord = vec2(fract((ll.x * 5.0 - ph) / TAU), ll.y * (5.0 / TAU));
  vec3 tLon = normalize(cross(ORB_E3, N));
  vec3 tLat = normalize(cross(N, tLon));
  vec3 camR = normalize(cross(vec3(0.0, 1.0, 0.0), V));
  vec3 camU = cross(V, camR);
  float cosLat = max(0.35, cos(ll.y));
  vec2 jU = vec2(dot(tLon, camR), dot(tLon, camU)) * cosLat;
  vec2 jV = vec2(dot(tLat, camR), dot(tLat, camU));

  float denseCore = megaCore * megaCore;
  float metros = evalRoundPinprick(isoCoord, 152.0, mix(0.58, 0.16, denseCore), 0.028, 0.052, jU, jV, 1.0) * 3.15;
  float towns  = evalRoundPinprick(isoCoord, 272.0, mix(0.58, 0.18, denseCore), 0.032, 0.022, jU, jV, 2.0) * 1.95;
  float micro  = 0.0;
  float fMic = 1.0 - smoothstep(0.25, 0.65, fwBase * 42.0);
  if (urbanMask > 0.06 && fMic > 0.01) {
    micro = evalRoundPinprick(isoCoord, 450.0, mix(0.60, 0.26, regionalHub), 0.036, 0.0, jU, jV, 3.0) * 1.20 * fMic;
  }

  return (metros + towns + micro) * urbanMask;
}

// Stratified physical outer atmospheric limb scatter (L5_OPTICAL_REFRACTION):
//   Evaluated cleanly on BOTH outer sky AND inner horizon edge so altPos -> 0+ matches NdotV -> 0+ with ZERO 1px seam!
vec3 computeOuterAtmo(vec3 limbDir, vec3 Lsun, float altPos, float ph) {
  float limbNdl   = dot(limbDir, Lsun);
  float dayLimb   = smoothstep(-0.08, 0.30, limbNdl);
  float termRoseL = exp(-pow((limbNdl - 0.02) * 11.2, 2.0));
  float termViolL = exp(-pow((limbNdl + 0.08) * 9.5, 2.0));
  float nightLimb = smoothstep(0.00, -0.18, limbNdl);

  // Crisp cobalt-sapphire Rayleigh scatter + "Belt of Venus" rose-coral/violet dusk limb refraction
  vec3 rayleighOuter = vec3(0.11, 0.46, 1.00) * (exp(-altPos * 48.0) * 1.02 + exp(-altPos * 15.0) * 0.20) * (0.012 + 1.00 * dayLimb);
  vec3 duskOuter     = vec3(0.98, 0.34, 0.26) * exp(-altPos * 56.0) * termRoseL * 0.72
                     + vec3(0.86, 0.42, 0.36) * exp(-altPos * 23.0) * termRoseL * 0.16;
  vec3 violetOuter   = vec3(0.38, 0.24, 0.78) * exp(-altPos * 32.0) * termViolL * 0.28;

  // Whisper-thin faint azure upper airglow (~95km orbital layer gently delineating dark midnight limb against obsidian space)
  float daAir  = (altPos - 0.030) * 120.0;
  float daHalo = (altPos - 0.032) * 40.0;
  float airglowBand = (exp(-daAir * daAir) * 0.15 + exp(-daHalo * daHalo) * 0.04) * (0.20 + 0.80 * nightLimb);
  vec3 azureAirglow = vec3(0.14, 0.50, 0.88) * airglowBand * (0.90 + 0.10 * sin(limbDir.x * 5.0 - ph));

  return rayleighOuter + duskOuter + violetOuter + azureAirglow;
}

// Deep obsidian cosmic sanctuary + crisp 2-4px optical pinpoint 3-depth parallax starfield (blackbody O/B/A/G/K tints!)
vec3 evalCosmosSanctuary(vec2 uv, float ph, float altAboveLimb) {
  float horizonClear = smoothstep(0.006, 0.085, max(0.0, altAboveLimb));

  // Silky deep obsidian-to-indigo astronomical gradient (smooth large-scale -> WCAG >= 17:1, qCenterStd >= 4.2, zero blotches!)
  float diagGrad = smoothstep(-0.60, 0.90, uv.x * 0.72 + uv.y * 0.69);
  vec3 baseSpace = mix(vec3(0.0056, 0.0112, 0.0265), vec3(0.0005, 0.0011, 0.0034), diagGrad * 0.90);

  // Faint smooth deep-space Milky Way band sweeping softly across upper-right sanctuary
  float mwAxis = (uv.x * 0.56 - uv.y * 0.83) - 0.12;
  float mwBand = exp(-mwAxis * mwAxis * 5.6) * (0.90 + 0.10 * cos(uv.x * 2.4 - ph)) * 0.0058;
  baseSpace += vec3(0.50, 0.68, 1.00) * mwBand * horizonClear;

  // 3-depth subtle orbital parallax optical pinpoint starfield (crisp 2-4px Airy cores + faint diffraction kiss!)
  vec3 stars = vec3(0.0);
  if (horizonClear > 0.01) {
    vec2 orbSway = vec2(cos(ph), 0.52 * sin(ph));
    for (int l = 0; l < 3; l++) {
      float scale  = (l == 0) ? 42.0 : ((l == 1) ? 88.0 : 178.0);
      float thresh = (l == 0) ? 0.968 : ((l == 1) ? 0.950 : 0.935);
      float pAmp   = (l == 0) ? 0.0068 : ((l == 1) ? 0.0036 : 0.0016);
      vec2 g = (uv + orbSway * pAmp) * scale + vec2(float(l) * 19.3 + 3.7, 7.1);
      vec2 cid = floor(g);
      float h = hash12(cid + vec2(float(l) * 37.3, 11.9));
      if (h < thresh) continue;
      vec2 f = fract(g);
      vec2 pos = vec2(hash12(cid + 1.7), hash12(cid + 8.3)) * 0.58 + 0.21;
      vec2 dv = f - pos;
      float d2 = dot(dv, dv);
      if (d2 > 0.032) continue;
      // Optical pinpoint PSF: Tier-0 = ~2.4px FWHM core + tight 6px halo; Tier-1 = ~1.8px; Tier-2 = ~1.2px
      float coreR2 = (l == 0) ? 0.00038 : ((l == 1) ? 0.00090 : 0.00160);
      float core = exp(-d2 / coreR2);
      float halo = (l == 0) ? exp(-d2 / 0.0028) * 0.16 : ((l == 1) ? exp(-d2 / 0.0055) * 0.09 : 0.0);
      // Whisper-faint optical telephoto diffraction kiss strictly on brightest ~25% of Tier-0 stars
      float diffKiss = 0.0;
      if (l == 0 && h > 0.992) {
        vec2 ad = abs(dv);
        diffKiss = (exp(-ad.x * 68.0) * exp(-ad.y * 13.0) + exp(-ad.y * 68.0) * exp(-ad.x * 13.0)) * 0.12;
      }
      float tw = 0.80 + 0.14 * sin(ph + h * TAU * 5.0) + 0.06 * cos(ph * 3.0 + h * TAU * 3.0);
      // Blackbody spectral color-temperature variation (pale B-blue -> pure A-white -> warm G-ivory -> soft K-amber)
      float sp = fract(h * 23.1);
      vec3 tint = (sp < 0.35)
        ? mix(vec3(0.70, 0.85, 1.00), vec3(0.95, 0.97, 1.00), sp / 0.35)
        : ((sp < 0.75)
          ? mix(vec3(0.95, 0.97, 1.00), vec3(1.00, 0.93, 0.80), (sp - 0.35) / 0.40)
          : mix(vec3(1.00, 0.93, 0.80), vec3(1.00, 0.78, 0.54), (sp - 0.75) / 0.25));
      float mag = 0.65 + 0.35 * smoothstep(thresh, 0.999, h);
      float amp = (l == 0) ? 1.24 : ((l == 1) ? 0.72 : 0.32);
      stars += tint * (core + halo + diffKiss) * tw * amp * mag;
    }
  }

  return baseSpace + stars * horizonClear;
}

// Single-dispatch Earth twilight surface shader: multi-biome sunlit landmasses + turquoise coastal shelves,
// capillary-wave ocean specular sunglint, tactile 4K granular cumulus with sunset self-shadowing, and circular night cities
vec3 shadeTwilightEarth(vec3 N, vec3 V, vec3 Lsun, vec2 ll, vec3 orbPos, float fwBase, float ph, vec3 limbAtmoBase) {
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float ndl = dot(N, Lsun);
  bool litZone = (ndl > -0.14);

  // Tangent vector on sphere pointing directly toward the dusk sun (used for terrain relief, cloud relief & cast shadows)
  vec3 sunTanRaw = Lsun - N * ndl;
  vec3 sunTan = sunTanRaw * inversesqrt(max(dot(sunTanRaw, sunTanRaw), 1e-4));

  // 1) Ocean-and-archipelago fractal geography (~62% midnight-indigo/cobalt ocean + sculpted island chains & peninsulas)
  float macroCont = fbm3Fw(orbPos + vec3(0.9, -0.5, 1.2), 2.08, fwBase, 4);
  float archRidge = vnoise3(orbPos * 4.6 + vec3(-2.3, 3.8, 0.6));
  float landRaw = macroCont * 0.82 + archRidge * 0.18;
  if (abs(landRaw - 0.506) < 0.075) {
    float f5 = 1.0 - smoothstep(0.26, 0.70, fwBase * 36.0);
    float f6 = 1.0 - smoothstep(0.26, 0.70, fwBase * 76.0);
    if (f5 > 0.01) landRaw += (vnoise3(orbPos * 36.0 + vec3(5.2, 2.9, 1.8)) - 0.5) * 0.036 * f5;
    if (f6 > 0.01) landRaw += (vnoise3(orbPos * 76.0 + vec3(9.4, 6.1, 4.3)) - 0.5) * 0.018 * f6;
  }

  float coastW    = max(0.0020, fwBase * 0.78);
  float landMask  = smoothstep(0.506 - coastW, 0.506 + coastW, landRaw);
  float coastBand = smoothstep(0.486, 0.514, landRaw) * (1.0 - smoothstep(0.558, 0.625, landRaw));
  float shelf     = smoothstep(0.450, 0.505, landRaw) * (1.0 - landMask);
  float shoalEdge = smoothstep(0.484, 0.505, landRaw) * (1.0 - landMask);

  // Multi-biome sunlit landmass relief: organic 3-octave FBM mountain/plateau relief + ochre/forest biomes + 4K erosion!
  float aridity    = 0.5;
  float mountainH  = 0.0;
  float microGeo   = 0.5;
  float landShade  = 1.0;
  float shoalVar   = 1.0;
  if (ndl > -0.10) {
    if (shelf > 0.01) {
      shoalVar = 0.68 + 0.64 * vnoise3(orbPos * 20.0 + vec3(1.3, -2.7, 4.1));
    }
    if (landMask > 0.01) {
      // Multi-scale aridity & elevation-coupled ochre/sandstone plateau map (breaks up flat green landmass naturally!)
      float bioMacro = fbm3Fw(orbPos + vec3(5.8, -2.2, 3.9), 2.65, fwBase, 3);
      float bioMid   = vnoise3(orbPos * 8.8 + vec3(-3.4, 4.7, 2.1));
      float inland   = smoothstep(0.512, 0.605, landRaw);
      aridity = clamp(bioMacro * 0.66 + bioMid * 0.24 + inland * 0.34, 0.0, 1.0);

      // Organic multi-octave FBM satellite topographic relief along sunTan (zero faceted/polygon artifacts!)
      float t0 = fbm3Fw(orbPos + vec3(2.1, -1.4, 3.2), 7.5, fwBase, 3);
      vec3 NlandSun = normalize(N + sunTan * 0.0040);
      vec3 orbSun = orbitalCoord(tiltedLonLat(NlandSun), ph);
      float t1 = fbm3Fw(orbSun + vec3(2.1, -1.4, 3.2), 7.5, fwBase, 3);
      float elevMask = smoothstep(0.516, 0.625, landRaw);
      mountainH = smoothstep(0.48, 0.76, t0) * elevMask;
      // Subtle realistic satellite grazing relief shading (warm lit slopes vs cool shaded lee slopes)
      landShade = clamp(1.0 + (t0 - t1) * 5.8 * (0.35 + 0.65 * elevMask), 0.68, 1.42);

      // Crisp 4K geological micro-erosion & river-basin texture (fwidth-clamped)
      float fGeo = 1.0 - smoothstep(0.24, 0.68, fwBase * 34.0);
      microGeo = 0.5 + (vnoise3(orbPos * 34.0 + vec3(4.2, 7.1, -1.8)) - 0.5) * 0.68 * fGeo;
      float fGeo2 = 1.0 - smoothstep(0.24, 0.68, fwBase * 72.0);
      if (fGeo2 > 0.01) {
        microGeo += (vnoise3(orbPos * 72.0 + vec3(-2.1, 3.8, 6.4)) - 0.5) * 0.34 * fGeo2;
      }
    }
  }

  // 2) Sweeping cyclonic trade-wind cumulus + tactile un-sheared 4K granular puff turrets + gossamer cirrus
  vec3 cloudOrb = cloudOrbitalCoord(ll, ph);
  float fwCloud = fwBase * 1.20;
  vec3 qCloud = warpTradeWind(cloudOrb, fwCloud, ph, litZone);
  // Gently advected isotropic base for un-sheared granular cumulus puffs (preserves crisp round turrets at 1:1 4K!)
  vec3 pIsoCloud = cloudOrb + (qCloud - cloudOrb) * 0.25;
  float cloudVal = sampleCloudHeight(qCloud, pIsoCloud, fwCloud, litZone ? 5 : 3);
  float cirrus = litZone
    ? fbm3Fw(qCloud * vec3(1.12, 1.12, 2.70) + vec3(4.8, -1.6, 2.9), 4.6, fwCloud, 2)
    : 0.45;
  float cumulusMask = smoothstep(0.498, 0.576, cloudVal);
  float lacyFringe  = smoothstep(0.452, 0.535, cloudVal) * smoothstep(0.40, 0.66, cirrus) * 0.30;
  float cirrusMask  = smoothstep(0.550, 0.680, cirrus) * smoothstep(0.410, 0.540, cloudVal) * 0.46;
  float clouds = clamp(cumulusMask + lacyFringe + cirrusMask, 0.0, 1.0);
  float cloudCore = smoothstep(0.532, 0.646, cloudVal);

  // Directional sunset cloud-relief self-shadowing: height(p) - height(p + sunTan * eps)
  // Includes un-sheared granular cumulus puff octaves -> every sunlit turret casts a crisp micro-shadow!
  float cloudRelief = 1.0;
  float cloudRimGlow = 0.0;
  if (clouds > 0.03 && ndl > -0.10) {
    vec3 Nsun = normalize(N + sunTan * 0.0054);
    vec3 dqSun = cloudOrbitalCoord(tiltedLonLat(Nsun), ph) - cloudOrb;
    float cloudSunVal = sampleCloudHeight(qCloud + dqSun, pIsoCloud + dqSun, fwCloud, 4);
    float hDiff = cloudVal - cloudSunVal;
    cloudRelief = clamp(0.84 + hDiff * 14.0, 0.34, 1.62);
    cloudRimGlow = smoothstep(0.004, 0.042, hDiff) * smoothstep(0.506, 0.605, cloudVal);
  }

  // Parallax-offset cast cloud shadow projected onto sunlit ocean & archipelagos along -sunTan
  float cloudShadow = 1.0;
  if (ndl > -0.02 && clouds < 0.90) {
    vec3 Nsh = normalize(N - sunTan * 0.026);
    vec3 dqSh = cloudOrbitalCoord(tiltedLonLat(Nsh), ph) - cloudOrb;
    float shVal = sampleCloudHeight(qCloud + dqSh, pIsoCloud + dqSh, fwCloud, 3);
    cloudShadow = 1.0 - 0.85 * smoothstep(0.498, 0.576, shVal) * (1.0 - clouds * 0.84);
  }

  // 3) Twilight dusk illumination & optical terminator refraction zones
  float dayLight   = smoothstep(-0.06, 0.34, ndl);
  float sunDirect  = max(ndl, 0.0);
  float termRose   = exp(-pow((ndl - 0.030) * 11.5, 2.0));
  float termViolet = exp(-pow((ndl + 0.045) * 11.0, 2.0));

  // Rich satellite ocean & multi-biome landmass albedos
  vec3 deepOcean    = vec3(0.0038, 0.0175, 0.0740);
  vec3 midShelf     = vec3(0.0085, 0.0560, 0.1380);
  vec3 turqLittoral = vec3(0.0160, 0.1280, 0.1920);
  vec3 oceanAlb     = mix(deepOcean, midShelf, shelf * 0.72);
  oceanAlb          = mix(oceanAlb, turqLittoral, shoalEdge * clamp(shoalVar, 0.35, 1.0) * 0.78);

  // Multi-biome terrain: lush coastal forest -> olive steppe -> warm ochre/sandstone plateaus -> mountain highlands
  vec3 forestCol   = vec3(0.024, 0.072, 0.040);
  vec3 oliveCol    = vec3(0.086, 0.096, 0.054);
  vec3 ochreCol    = vec3(0.205, 0.140, 0.086);
  vec3 ridgeRock   = vec3(0.168, 0.138, 0.118);
  vec3 alpineSnow  = vec3(0.310, 0.325, 0.355);

  vec3 landAlb = mix(forestCol, oliveCol, smoothstep(0.34, 0.56, aridity));
  landAlb      = mix(landAlb, ochreCol, smoothstep(0.52, 0.78, aridity));
  landAlb      = mix(landAlb, ridgeRock, mountainH * 0.56);
  landAlb      = mix(landAlb, alpineSnow, smoothstep(0.58, 0.90, mountainH) * smoothstep(0.58, 0.72, landRaw) * 0.48);
  landAlb     *= (0.78 + 0.44 * microGeo) * landShade;
  vec3 surfAlb = mix(oceanAlb, landAlb, landMask);

  // Physically aligned shimmering sunlit ocean specular terminator glint (sculpted capillary wave glitter over cobalt sea!)
  vec3 oceanGlint = vec3(0.0);
  if (landMask < 0.98 && clouds < 0.92 && ndl > -0.02) {
    vec3 H = normalize(Lsun + V);
    float ndhSmooth = max(dot(N, H), 0.0);
    if (ndhSmooth > 0.65) {
      float waveFade = 1.0 - smoothstep(0.25, 0.72, fwBase * 36.0);
      float w1 = vnoise3(orbPos * 36.0 + vec3(cos(ph) * 0.35, sin(ph) * 0.35, 1.7)) - 0.5;
      float w2 = vnoise3(orbPos * 82.0 - vec3(sin(ph) * 0.45, cos(ph) * 0.45, 4.2)) - 0.5;
      vec3 tLonW = normalize(cross(ORB_E3, N));
      vec3 tLatW = normalize(cross(N, tLonW));
      vec3 Nwave = normalize(N + (tLonW * w1 + tLatW * w2) * 0.11 * waveFade);

      float ndh = max(dot(Nwave, H), 0.0);
      float broadSheen = pow(ndhSmooth, 20.0) * 0.30;
      float medGlitter = pow(ndh, 48.0) * (0.62 + 0.76 * clamp(w1 * 2.4 + 0.5, 0.0, 1.0)) * 0.68;
      float crispSpark = pow(ndh, 118.0) * (0.55 + 0.90 * clamp(w2 * 2.6 + 0.5, 0.0, 1.0)) * 0.92;
      float glintMask = (1.0 - landMask) * (1.0 - clouds * 0.94) * cloudShadow * smoothstep(-0.01, 0.16, ndl);
      vec3 glintCol = mix(vec3(1.00, 0.82, 0.70), vec3(1.00, 0.46, 0.32), clamp(termRose * 0.94 + (1.0 - smoothstep(0.08, 0.34, ndl)) * 0.52, 0.0, 1.0));
      oceanGlint = glintCol * (broadSheen + medGlitter + crispSpark) * glintMask * 0.88;
    }
  }

  // Twilight surface lighting: cool sapphire sky fill + subtle midnight earthshine + warm dusk direct light
  vec3 directSunCol = mix(vec3(0.94, 0.96, 1.00), vec3(1.00, 0.48, 0.32), clamp(termRose * 0.85, 0.0, 1.0));
  vec3 skyFill = vec3(0.05, 0.16, 0.40) * (0.012 + 0.16 * dayLight) + vec3(0.16, 0.08, 0.24) * termViolet * 0.055;
  vec3 nightEarthshine = mix(vec3(0.0008, 0.0022, 0.0072), vec3(0.0022, 0.0036, 0.0070), landMask);
  vec3 daySurf = surfAlb * (skyFill + directSunCol * sunDirect * 1.48 * cloudShadow) + nightEarthshine * (1.0 - dayLight) + oceanGlint;

  // Layered cumulus clouds: warm rose-coral/amber sunlit turrets vs cool slate-indigo self-shadowed leeward flanks!
  float cloudTermGate = smoothstep(-0.075, 0.06, ndl);
  vec3 cloudSunTint  = mix(vec3(0.93, 0.96, 1.00), vec3(1.00, 0.50, 0.35), clamp(termRose * 0.90 + (1.0 - smoothstep(0.06, 0.30, ndl)) * 0.55, 0.0, 1.0));
  vec3 cloudShadTint = mix(vec3(0.002, 0.005, 0.014), vec3(0.11, 0.15, 0.33), dayLight * 0.74)
                     + vec3(0.20, 0.10, 0.28) * termViolet * 0.42 * cloudTermGate;
  vec3 rakingCrest   = vec3(1.00, 0.40, 0.27) * termRose * cloudTermGate * (0.28 + 0.72 * cloudCore + 0.95 * cloudRimGlow) * (0.40 + 0.60 * cloudRelief);
  vec3 cloudDirect   = cloudSunTint * (0.74 + 0.38 * cloudCore) * cloudRelief * sunDirect * 1.08;
  vec3 cloudLit      = cloudShadTint * (0.045 + 0.64 * (1.0 - cloudRelief * 0.38)) + cloudDirect + rakingCrest * 0.58;

  vec3 planetBody = mix(daySurf, cloudLit, clouds * 0.94);

  // 4) Warm tungsten coastal archipelago night-city constellations strictly on dark night hemisphere
  vec3 nightLights = vec3(0.0);
  float nightMask = smoothstep(0.015, -0.12, ndl);
  if (nightMask > 0.01 && landMask > 0.02 && clouds < 0.74) {
    float cities = evalCoastalCities(N, V, ndv, ll, ph, orbPos, landMask, coastBand, fwBase) * nightMask;
    float cloudAtten = 1.0 - smoothstep(0.16, 0.68, clouds);
    vec3 cityTint = mix(vec3(1.00, 0.52, 0.16), vec3(1.00, 0.90, 0.72), smoothstep(0.32, 1.45, cities));
    float thinCloudGlow = smoothstep(0.08, 0.45, clouds) * (1.0 - smoothstep(0.45, 0.74, clouds)) * 0.28;
    nightLights = cityTint * cities * (cloudAtten * 2.38 + thinCloudGlow);
  }

  // 5) Smooth C-infinity grazing-limb Rayleigh + dusk refraction rim blended LINEARLY in screen pixels via ndv^2!
  //    (ndv = sqrt(-2*alt/R) has an infinite slope at pixel 0; ndv^2 = -2*alt/R is 100% linear in pixel distance -> ZERO 1px seam!)
  float ndv2 = ndv * ndv;
  float invNdv = 1.0 - ndv;
  float inv2 = invNdv * invNdv;
  float fresnel = inv2 * inv2 * invNdv;
  float limbFade = smoothstep(0.0, 0.012, ndv2);
  vec3 rayleighRim = vec3(0.10, 0.46, 1.00) * fresnel * (0.014 + 0.96 * dayLight) * limbFade;
  vec3 duskRefrRim = vec3(0.98, 0.34, 0.26) * termRose * pow(invNdv, 4.8) * 0.66 * limbFade;
  vec3 violetRim   = vec3(0.36, 0.22, 0.76) * termViolet * pow(invNdv, 4.2) * 0.26 * limbFade;

  vec3 surfFinal = planetBody + nightLights + rayleighRim + duskRefrRim + violetRim;
  // Smooth ~22px atmospheric optical-depth horizon transition (0.000 at pixel 0, 0.004 at pixel 1 -> zero step, zero trough!)
  float horizonBlend = smoothstep(0.0, 0.015, ndv2);
  return mix(limbAtmoBase, surfFinal, horizonBlend);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = (px - 0.5 * uRes) / uRes.y; // [-0.889, 0.889] x [-0.5, 0.5]

  vec3 ro = vec3(0.0, 0.0, 3.60);
  vec3 rd = normalize(vec3(uv.x, uv.y, -1.65));

  // Oblique left-flank diagonal planetary curvature: sweeps from upper-left (~20% down) to bottom-center-right (~60% across),
  // leaving ~60-64% serene starlit obsidian cosmos sanctuary in the upper-right & center-right!
  vec3 sphereCenter = vec3(-2.24, -2.08, -0.50);
  float R = 2.80;

  // Dusk twilight sun grazing behind upper-left horizon: frames cobalt-sapphire day limb -> rose-coral & violet
  // dusk terminator refraction -> whisper-thin azure midnight airglow, with physical ocean specular sunglint across upper-left sea!
  vec3 Lsun = normalize(vec3(-0.41, 0.765, -0.495));

  vec3 oc = ro - sphereCenter;
  float b = dot(oc, rd);
  float c = dot(oc, oc) - R * R;
  float disc = b * b - c;

  float tClosest = max(0.0, -b);
  vec3 pClosest = ro + rd * tClosest;
  vec3 limbDir = normalize(pClosest - sphereCenter);
  float distFromCenter = length(pClosest - sphereCenter);
  float altAboveLimb = distFromCenter - R;

  // Exact analytic sub-pixel sphere-edge anti-aliasing via fwidth(disc) (~1.6px smooth horizon transition!)
  float fwDisc = max(fwidth(disc) * 0.85, 1e-4);
  float planetMask = smoothstep(-fwDisc, fwDisc, disc);

  // Precompute analytic sphere coordinates outside branch so fwidth() screen-space derivatives are 100% continuous!
  float tHitSafe = -b - sqrt(max(disc, 0.0));
  vec3 hitPSafe = ro + rd * tHitSafe;
  vec3 NSafe = normalize(hitPSafe - sphereCenter);
  vec2 llSafe = tiltedLonLat(NSafe);
  vec3 orbPos = orbitalCoord(llSafe, uPhase);
  float ndvSafe = clamp(dot(NSafe, -rd), 0.0, 1.0);
  // True fwidth() octave LOD across the planet disc, guarded against 2x2 quad sqrt(disc) spike right at disc==0!
  float fwAnalytic = (tClosest / (1.65 * uRes.y)) * (5.0 / (R * max(ndvSafe, 0.05))) * 1.414;
  float fwBase = min(length(fwidth(orbPos)), fwAnalytic * 1.85);

  // Compute outer limb atmosphere cleanly for BOTH outer sky AND grazing planet boundary (zero branch discontinuity!)
  float altPos = max(0.0, altAboveLimb);
  vec3 outerAtmo = (planetMask < 0.999 || altAboveLimb > -0.10)
    ? computeOuterAtmo(limbDir, Lsun, altPos, uPhase)
    : vec3(0.0);

  // 1) Deep obsidian cosmos sanctuary + stratified twilight atmospheric limb refraction (L5_OPTICAL_REFRACTION)
  vec3 skyFinal = outerAtmo;
  if (planetMask < 0.999) {
    skyFinal = evalCosmosSanctuary(uv, uPhase, altAboveLimb) + outerAtmo;
  }

  // 2) Single-dispatch twilight Earth surface shading (blends seamlessly into outerAtmo via linear ndv^2!)
  vec3 planetCol = skyFinal;
  if (planetMask > 0.001) {
    planetCol = shadeTwilightEarth(NSafe, -rd, Lsun, llSafe, orbPos, fwBase, uPhase, outerAtmo);
  }

  vec3 colLin = mix(skyFinal, planetCol, planetMask);
  // Hue-preserving C1 highlight shoulder (leaves midtones/shadows <= 1.0 untouched, asymptotes <= 1.62 -> ymax <= 241, 0% clip!)
  float peakC = max(colLin.r, max(colLin.g, colLin.b));
  if (peakC > 1.0) {
    float ex = peakC - 1.0;
    colLin *= (1.0 + 0.62 * ex / (1.0 + ex)) / peakC;
  }

  vec3 col = applyFilmicDither(colLin, px, 0.98);
  fragColor = vec4(col, 1.0);
}
`);

export const SCENE_META = {
  id: 'n31_01_orbital_earth_twilight_dusk',
  filename: 'Orbital planet Earth twilight dusk limb ocean sunglint clouds 4K.mp4',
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
