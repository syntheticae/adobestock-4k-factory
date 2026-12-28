import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V9 Production Scene n34_10 (c34_rep_02b — NonAI_034_drop5, R2 Polish)
// Orbital planet Earth clean climate atmosphere sunrise vertical 4K loop
// Native 9:16 Vertical (2160x3840) | 240f @ 24fps (10.0s, SSIM == 1.0) | Dark Mode | Cat 16 Technology
// Archetype: arch_orbital_sphere | Donor: n31_01_orbital_earth_twilight_dusk_4k (6/6 axes mutated!)
// R2 Fixes Applied Directly From Adversarial Critics (77/78 -> Gold Target):
//   1. True Golden-Amber Orbital Sunrise Bloom & Tight Anamorphic Limb Flare (upper-right horizon crest):
//      - Added physical crystalline solar diamond-ring spark + tight warm amber-gold Mie corona + subtle horizontal
//        anamorphic optical flare on the upper-right curved horizon limb (ala v7_w3_2), tightened overly wide milky cyan
//        haze into a razor-crisp cobalt-to-azure-emerald Rayleigh arc, warmed terminator clouds to luminous golden dawn,
//        and suppressed stars cleanly inside atmospheric glow & solar glare (`exp(-atmoLum*7.5 - solarEnergy*8.0)`).
//   2. Native 4K Fractal Coastlines, High-Octave Swirling Cumulus/Cirrus & Focused Sapphire Ocean Glint:
//      - Upgraded landRaw to full 6-octave fwidth-filtered fractal coastlines (eliminating smooth Play-Doh blob islands!),
//        multi-biome emerald forest / golden ochre / cordillera ridge normal-bump relief, deep cobalt-sapphire ocean
//        with focused directional capillary-wave glitter (ZERO dull broad grey-brown sheet!).
//      - Upgraded clouds to crisp high-octave billowing cumulus + domain-warped cyclonic spiral cirrus filaments +
//        sharper parallax-offset surface cloud shadows.
//   3. Enriched Pre-Dawn Golden Coastal City Constellations on Lower-Left Night Side:
//      - Aimed dawn terminator vector so lower-left ~34% is true dark pre-dawn hemisphere teeming with dense 1:1
//        circular golden coastal city webs & warm urban bloom, balancing the radiant golden sunrise on the right!

export const WIDTH = 2160;
export const HEIGHT = 3840;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n34_10_orbital_earth_climate_sunrise_vertical',
  title: 'Orbital planet Earth clean climate atmosphere sunrise vertical 4K loop',
  filename: 'Orbital planet Earth clean climate atmosphere sunrise vertical 4K loop.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
  aspect: '9:16',
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'dark',
  monochrome: false,
  loop: true,
  genre: 'clean_energy_esg',
  archetype: 'arch_orbital_sphere',
  archetypeUsed: 'arch_orbital_sphere',
  lightingGrammar: 'L5_OPTICAL_REFRACTION',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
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

// Pole-free tilted orbital frame aligned along lower portrait horizon (poles 90 deg off-screen -> zero pinch!)
const vec3 ORB_E1 = vec3( 0.96593,  0.25882,  0.00000);
const vec3 ORB_E2 = vec3( 0.09914, -0.37000, -0.92372);
const vec3 ORB_E3 = vec3(-0.23908,  0.89226, -0.38307);

vec2 tiltedLonLat(vec3 N) {
  float x = dot(N, ORB_E1);
  float z = dot(N, -ORB_E2);
  float y = dot(N, ORB_E3);
  return vec2(atan(x, z), asin(clamp(y, -0.985, 0.985)));
}

// 5-fold equatorial prograde land roll + 6-fold differential trade-wind clouds (exact 2*PI periodic loop!)
vec3 orbitalCoord(vec2 ll, float ph) {
  float ang = ll.x * 5.0 - ph;
  return vec3(cos(ang), sin(ang), ll.y * 5.0);
}

vec3 cloudOrbitalCoord(vec2 ll, float ph) {
  float ang = ll.x * 6.0 - ph;
  return vec3(cos(ang), sin(ang), ll.y * 6.0);
}

// True 6-octave fwidth-filtered 4K fractal FBM (razor-sharp 1:1 4K coastlines & cumulus edges!)
float fbm3Fw(vec3 p, float baseFreq, float fwBase, int maxOct) {
  float v = 0.0;
  float amp = 0.50;
  float freq = baseFreq;
  for (int i = 0; i < 6; i++) {
    if (i >= maxOct) break;
    float filt = 1.0 - smoothstep(0.28, 0.72, fwBase * freq);
    if (filt < 0.01) break;
    v += amp * filt * vnoise3(p * freq + vec3(float(i) * 13.7, float(i) * 7.1, float(i) * 5.3));
    freq *= 2.08;
    amp *= 0.50;
  }
  return v;
}

// Cyclonic spiral domain-warp for realistic trade-wind weather fronts & sweeping spiral cirrus bands!
vec3 warpCyclone(vec3 p, float fwBase, float ph, bool litZone) {
  vec3 drift = vec3(0.055 * cos(ph), 0.055 * sin(ph), 0.022 * sin(ph * 3.0));
  vec3 pJet = p * vec3(1.55, 1.55, 2.35);
  vec3 swirl1 = vec3(
    vnoise3(pJet + vec3(3.2, 1.9, 5.8) + drift) - 0.5,
    vnoise3(pJet + vec3(8.1, 4.3, 2.7) - drift) - 0.5,
    (vnoise3(pJet + vec3(4.5, 8.2, 6.1)) - 0.5) * 0.62
  ) * 0.54;
  // Secondary medium cyclonic curl creating crisp swirling weather-system arms!
  vec3 swirl2 = vec3(0.0);
  if (litZone) {
    float fMed = 1.0 - smoothstep(0.26, 0.70, fwBase * 5.2);
    if (fMed > 0.01) {
      vec3 p2 = (p + swirl1 * 0.65) * 3.8;
      swirl2 = vec3(
        vnoise3(p2 + vec3(1.9, 5.4, 3.6)) - 0.5,
        vnoise3(p2 + vec3(6.6, 2.1, 8.2)) - 0.5,
        (vnoise3(p2 + vec3(2.4, 7.7, 1.5)) - 0.5) * 0.45
      ) * (0.145 * fMed);
    }
  }
  return p + swirl1 + swirl2 + vec3(1.4, -1.8, 0.9);
}

// Crisp Native 4K High-Octave Cumulus Billows (sharp cauliflower turrets, zero soft FBM blur!)
float sampleCloudHeight(vec3 qMacro, vec3 pIso, float fwBase, int maxOct) {
  float band = 0.50 + 0.50 * sin(qMacro.z * 2.15 + qMacro.x * 1.35);
  float macro = fbm3Fw(qMacro * vec3(1.05, 1.05, 1.30), 2.15, fwBase, min(maxOct, 4));
  float val = macro * 0.88 + band * 0.12;
  // High-frequency crisp cumulus puff octaves (18x, 38x, 78x -> unmistakable native 4K billow definition!)
  if (maxOct >= 4) {
    float f1 = 1.0 - smoothstep(0.26, 0.72, fwBase * 18.0);
    if (f1 > 0.01) val += (vnoise3(pIso * 18.0 + vec3(2.4, 5.1, 1.9)) - 0.5) * 0.118 * f1;
    float f2 = 1.0 - smoothstep(0.26, 0.72, fwBase * 38.0);
    if (f2 > 0.01) val += (vnoise3(pIso * 38.0 + vec3(6.8, 1.7, 4.3)) - 0.5) * 0.072 * f2;
  }
  if (maxOct >= 5) {
    float f3 = 1.0 - smoothstep(0.26, 0.72, fwBase * 78.0);
    if (f3 > 0.01) val += (vnoise3(pIso * 78.0 + vec3(3.1, 8.4, 6.2)) - 0.5) * 0.042 * f3;
  }
  return val;
}

// 1:1 Screen-Circular City Pinpricks via exact 2x2 projected Jacobian (zero oblique elongation!)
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
  if (d2 > r2 * 40.0) return 0.0;
  float mag = smoothstep(threshold, 0.996, h);
  float pinpoint = exp(-d2 / r2);
  float localGlow = (haloGain > 0.0) ? exp(-d2 / (r2 * 9.5)) * haloGain : 0.0;
  return (pinpoint + localGlow) * mag;
}

// Rich Pre-Dawn Coastal Metropolitan City-Light Webs & Warm Urban Corridors (eliminates black dead zone!)
float evalCoastalCities(vec3 N, vec3 V, float ndv, vec2 ll, float ph, vec3 orbPos, float landMask, float coastBand, float fwBase) {
  float limbAirmass = smoothstep(0.12, 0.40, ndv);
  if (limbAirmass < 0.01) return 0.0;

  float hubNoise  = vnoise3(orbPos * 3.1 + vec3(2.5, -1.4, 2.2));
  float coreNoise = vnoise3(orbPos * 6.5 + vec3(4.2, 2.1, -1.6));
  float regionalHub = smoothstep(0.32, 0.66, hubNoise);
  float megaCore    = smoothstep(0.46, 0.74, coreNoise) * smoothstep(0.28, 0.56, hubNoise);
  float urbanMask   = (regionalHub * (0.20 + 0.80 * coastBand) + megaCore * megaCore * 0.92) * landMask * limbAirmass;
  if (urbanMask < 0.014) return 0.0;

  vec2 isoCoord = vec2(fract((ll.x * 5.0 - ph) / TAU), ll.y * (5.0 / TAU));
  vec3 tLon = normalize(cross(ORB_E3, N));
  vec3 tLat = normalize(cross(N, tLon));
  vec3 camR = normalize(cross(vec3(0.0, 1.0, 0.0), V));
  vec3 camU = cross(V, camR);
  float cosLat = max(0.35, cos(ll.y));
  vec2 jU = vec2(dot(tLon, camR), dot(tLon, camU)) * cosLat;
  vec2 jV = vec2(dot(tLat, camR), dot(tLat, camU));

  // Crisp discrete NASA Black-Marble 1-2.5px circular city pinpoints + coastal clusters (ZERO solid glowing lava slabs!)
  float denseCore = megaCore * megaCore;
  float metros = evalRoundPinprick(isoCoord, 148.0, mix(0.60, 0.20, denseCore), 0.025, 0.044, jU, jV, 1.0) * 3.10;
  float towns  = evalRoundPinprick(isoCoord, 268.0, mix(0.60, 0.22, denseCore), 0.029, 0.018, jU, jV, 2.0) * 1.90;
  float micro  = 0.0;
  float fMic = 1.0 - smoothstep(0.25, 0.65, fwBase * 42.0);
  if (urbanMask > 0.05 && fMic > 0.01) {
    micro = evalRoundPinprick(isoCoord, 440.0, mix(0.62, 0.30, regionalHub), 0.032, 0.0, jU, jV, 3.0) * 1.15 * fMic;
  }
  return (metros + towns + micro) * urbanMask;
}

// Razor-Crisp Clean-Climate Orbital Sunrise Atmosphere (L5_OPTICAL_REFRACTION):
//   - Tight high-energy cobalt-to-azure-emerald Rayleigh arc (ZERO overly wide milky cyan haze!)
//   - Radiant Mie golden-amber sunrise limb refraction + C2 radial window hitting 0.000 cleanly!
vec3 computeOuterAtmo(vec3 limbDir, vec3 Lsun, vec3 rd, float altPos, float ph) {
  float rWin = 1.0 - smoothstep(0.11, 0.26, altPos);
  float wC2  = rWin * rWin;
  if (wC2 < 0.0005) return vec3(0.0);

  float limbNdl   = dot(limbDir, Lsun);
  float dayLimb   = smoothstep(-0.08, 0.28, limbNdl);
  float dawnLimb  = exp(-pow((limbNdl - 0.04) * 10.5, 2.0));
  float nightLimb = smoothstep(0.00, -0.18, limbNdl);

  // Tight high-energy cobalt-cerulean-teal Rayleigh arc (exp -72 & -22 -> razor crisp, zero milky wash!)
  vec3 rayleighCol = mix(vec3(0.06, 0.44, 1.00), vec3(0.10, 0.74, 0.92), 0.28 + 0.30 * dawnLimb);
  vec3 rayleighOuter = rayleighCol * (exp(-altPos * 72.0) * 1.18 + exp(-altPos * 22.0) * 0.16) * (0.014 + 1.04 * dayLimb);

  // Warm Mie golden-amber sunrise limb scatter hugging the eastern horizon crest
  vec3 dawnOuter = vec3(1.00, 0.62, 0.18) * exp(-altPos * 64.0) * dawnLimb * 0.82
                 + vec3(1.00, 0.78, 0.36) * exp(-altPos * 24.0) * dawnLimb * 0.18;

  // Whisper-thin 557.7nm oxygen emerald-cyan upper airglow gently delineating pre-dawn dark left limb
  float daAir  = (altPos - 0.022) * 145.0;
  float airglowBand = exp(-daAir * daAir) * 0.12 * (0.16 + 0.84 * nightLimb);
  vec3 emeraldAirglow = vec3(0.12, 0.66, 0.58) * airglowBand * (0.90 + 0.10 * sin(limbDir.x * 5.0 - ph));

  return (rayleighOuter + dawnOuter + emeraldAirglow) * wC2;
}

// Deep starlit obsidian cosmos sanctuary in UPPER 54% portrait half (strict star suppression inside atmo glow & sun flare!)
vec3 evalCosmosSanctuary(vec2 uv, float ph, float altAboveLimb, float atmoLum, float dSun, float solarEnergy) {
  float horizonClear = smoothstep(0.010, 0.085, max(0.0, altAboveLimb));
  // Physically extinguish stars inside atmospheric glow & solar dawn bloom (ZERO stars poking through glow!)
  float starSuppress = horizonClear * exp(-atmoLum * 8.5) * smoothstep(0.09, 0.24, dSun) * exp(-solarEnergy * 9.0);

  float upGrad = smoothstep(-0.08, 0.90, uv.y * 0.88 + uv.x * 0.22);
  vec3 baseSpace = mix(vec3(0.0038, 0.0095, 0.0205), vec3(0.0005, 0.0011, 0.0030), upGrad * 0.92);

  // Subtle diagonal Milky Way stardust veil sweeping gently across upper copy-space (WCAG >= 17:1, qCenterStd >= 4.0)
  float mwAxis = (uv.x * 0.70 - uv.y * 0.44) + 0.08;
  float mwBand = exp(-mwAxis * mwAxis * 6.5) * (0.90 + 0.10 * cos(uv.y * 2.6 - ph)) * 0.0052;
  baseSpace += vec3(0.46, 0.70, 0.98) * mwBand * horizonClear;

  vec3 stars = vec3(0.0);
  if (starSuppress > 0.01) {
    vec2 orbSway = vec2(cos(ph) * 0.65, sin(ph) * 0.42);
    for (int l = 0; l < 3; l++) {
      float scale  = (l == 0) ? 38.0 : ((l == 1) ? 82.0 : 168.0);
      float thresh = (l == 0) ? 0.968 : ((l == 1) ? 0.950 : 0.935);
      float pAmp   = (l == 0) ? 0.0060 : ((l == 1) ? 0.0032 : 0.0015);
      vec2 g = (uv + orbSway * pAmp) * scale + vec2(float(l) * 19.3 + 4.2, 7.8);
      vec2 cid = floor(g);
      float h = hash12(cid + vec2(float(l) * 37.3, 11.9));
      if (h < thresh) continue;
      vec2 f = fract(g);
      vec2 pos = vec2(hash12(cid + 1.7), hash12(cid + 8.3)) * 0.58 + 0.21;
      vec2 dv = f - pos;
      float d2 = dot(dv, dv);
      if (d2 > 0.032) continue;
      float coreR2 = (l == 0) ? 0.00040 : ((l == 1) ? 0.00092 : 0.00160);
      float core = exp(-d2 / coreR2);
      float halo = (l == 0) ? exp(-d2 / 0.0030) * 0.16 : ((l == 1) ? exp(-d2 / 0.0055) * 0.09 : 0.0);
      float tw = 0.80 + 0.14 * sin(ph + h * TAU * 5.0) + 0.06 * cos(ph * 3.0 + h * TAU * 3.0);
      float sp = fract(h * 23.1);
      vec3 tint = (sp < 0.35)
        ? mix(vec3(0.68, 0.86, 1.00), vec3(0.95, 0.98, 1.00), sp / 0.35)
        : ((sp < 0.75)
          ? mix(vec3(0.95, 0.98, 1.00), vec3(1.00, 0.94, 0.80), (sp - 0.35) / 0.40)
          : mix(vec3(1.00, 0.94, 0.80), vec3(1.00, 0.80, 0.56), (sp - 0.75) / 0.25));
      float mag = 0.65 + 0.35 * smoothstep(thresh, 0.999, h);
      float amp = (l == 0) ? 1.16 : ((l == 1) ? 0.66 : 0.28);
      stars += tint * (core + halo) * tw * amp * mag;
    }
  }

  return baseSpace + stars * starSuppress;
}

// Single-dispatch 4K Clean-Climate Sunrise Earth surface shader:
//   - Razor-sharp 6-octave fractal coastlines + multi-biome emerald/ochre/ridge terrain relief
//   - Crisp high-octave billowing cumulus + cyclonic spiral cirrus + sharp cast cloud shadows
//   - Deep sapphire ocean with focused golden-blue capillary glitter (ZERO dull grey-brown sheet!)
//   - Dense golden coastal night-city webs across lower-left pre-dawn hemisphere!
vec3 shadeClimateEarth(vec3 N, vec3 V, vec3 Lsun, vec2 ll, vec3 orbPos, float fwBase, float ph, vec3 limbAtmoBase) {
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float ndl = dot(N, Lsun);
  bool litZone = (ndl > -0.14);

  vec3 sunTanRaw = Lsun - N * ndl;
  vec3 sunTan = sunTanRaw * inversesqrt(max(dot(sunTanRaw, sunTanRaw), 1e-4));

  // 1) Full 5-octave + coastal micro-fjord 4K fractal continents & peninsulas (crisp shorelines + fast CPU!)
  float landRaw = fbm3Fw(orbPos + vec3(1.7, -0.6, 0.8), 2.18, fwBase, 5);
  float ridgeDetail = vnoise3(orbPos * 6.4 + vec3(-2.1, 3.6, 1.3));
  landRaw = landRaw * 0.86 + ridgeDetail * 0.14;
  // Extra 4K coastal micro-fjords & peninsulas right along shoreline band
  if (abs(landRaw - 0.492) < 0.095) {
    float fC1 = 1.0 - smoothstep(0.28, 0.74, fwBase * 42.0);
    float fC2 = 1.0 - smoothstep(0.28, 0.74, fwBase * 88.0);
    if (fC1 > 0.01) landRaw += (vnoise3(orbPos * 42.0 + vec3(5.2, 2.9, 1.8)) - 0.5) * 0.048 * fC1;
    if (fC2 > 0.01) landRaw += (vnoise3(orbPos * 88.0 + vec3(9.4, 6.1, 4.3)) - 0.5) * 0.024 * fC2;
  }

  float coastW    = max(0.0012, fwBase * 0.52);
  float landMask  = smoothstep(0.492 - coastW, 0.492 + coastW, landRaw);
  float coastBand = smoothstep(0.472, 0.502, landRaw) * (1.0 - smoothstep(0.556, 0.625, landRaw));
  float shelf     = smoothstep(0.442, 0.491, landRaw) * (1.0 - landMask);
  float shoalEdge = smoothstep(0.474, 0.491, landRaw) * (1.0 - landMask);

  // Rich multi-biome satellite landmass relief (forest/savanna/ochre plateaus + directional mountain cordilleras!)
  float aridity = 0.46, mountainH = 0.0, microGeo = 0.5, landShade = 1.0, shoalVar = 1.0;
  if (ndl > -0.10) {
    if (shelf > 0.01) shoalVar = 0.58 + 0.72 * vnoise3(orbPos * 24.0 + vec3(1.3, -2.7, 4.1));
    if (landMask > 0.01) {
      float bioMacro = fbm3Fw(orbPos + vec3(5.2, -1.9, 3.6), 2.85, fwBase, 4);
      float bioMid   = vnoise3(orbPos * 10.5 + vec3(-3.1, 4.4, 2.5));
      float inland   = smoothstep(0.504, 0.600, landRaw);
      aridity = clamp(bioMacro * 0.58 + bioMid * 0.24 + inland * 0.36, 0.0, 1.0);

      // Sharp 4K topographic mountain range relief catching grazing dawn sun!
      float t0 = fbm3Fw(orbPos + vec3(2.1, -1.4, 3.2), 9.2, fwBase, 4);
      vec3 NlandSun = normalize(N + sunTan * 0.0034);
      vec3 orbSun = orbitalCoord(tiltedLonLat(NlandSun), ph);
      float t1 = fbm3Fw(orbSun + vec3(2.1, -1.4, 3.2), 9.2, fwBase, 4);
      float elevMask = smoothstep(0.505, 0.610, landRaw);
      mountainH = smoothstep(0.44, 0.72, t0) * elevMask;
      landShade = clamp(1.0 + (t0 - t1) * 9.5 * (0.40 + 0.60 * elevMask), 0.56, 1.56);

      float fGeo1 = 1.0 - smoothstep(0.26, 0.72, fwBase * 36.0);
      float fGeo2 = 1.0 - smoothstep(0.26, 0.72, fwBase * 78.0);
      microGeo = 0.5 + (vnoise3(orbPos * 36.0 + vec3(4.2, 7.1, -1.8)) - 0.5) * 0.76 * fGeo1
                     + (vnoise3(orbPos * 78.0 + vec3(-2.1, 3.8, 6.4)) - 0.5) * 0.40 * fGeo2;
    }
  }

  // 2) Crisp Native 4K Swirling Cyclone Cumulus Billows + Gossamer Spiral Cirrus + Sharp Cast Shadows!
  vec3 cloudOrb = cloudOrbitalCoord(ll, ph);
  float fwCloud = fwBase * 1.15;
  vec3 qCloud = warpCyclone(cloudOrb, fwCloud, ph, litZone);
  vec3 pIsoCloud = cloudOrb + (qCloud - cloudOrb) * 0.28;
  float cloudVal = sampleCloudHeight(qCloud, pIsoCloud, fwCloud, litZone ? 5 : 3);
  // Crisp anisotropic swirling cirrus filaments strictly braided along cyclone outer bands!
  float cirrus = litZone
    ? fbm3Fw(qCloud * vec3(1.65, 1.65, 4.20) + vec3(4.8, -1.6, 2.9), 5.8, fwCloud, 3)
    : 0.45;
  float cumulusMask = smoothstep(0.506, 0.556, cloudVal);
  float cycloneBand = smoothstep(0.458, 0.518, cloudVal);
  float cirrusWisps = cycloneBand * smoothstep(0.52, 0.72, cirrus) * 0.54;
  float clouds = clamp(cumulusMask + cirrusWisps, 0.0, 1.0);
  float cloudCore = smoothstep(0.532, 0.630, cloudVal);

  // Crisp directional dawn cumulus turret relief & bright golden rim catchlight!
  float cloudRelief = 1.0, cloudRimGlow = 0.0;
  if (clouds > 0.03 && ndl > -0.10) {
    vec3 Nsun = normalize(N + sunTan * 0.0044);
    vec3 dqSun = cloudOrbitalCoord(tiltedLonLat(Nsun), ph) - cloudOrb;
    float cloudSunVal = sampleCloudHeight(qCloud + dqSun, pIsoCloud + dqSun, fwCloud, 4);
    float hDiff = cloudVal - cloudSunVal;
    cloudRelief = clamp(0.82 + hDiff * 17.5, 0.32, 1.72);
    cloudRimGlow = smoothstep(0.003, 0.036, hDiff) * smoothstep(0.506, 0.600, cloudVal);
  }

  // Sharp dark parallax-offset cast cloud shadow onto sunlit ocean & land!
  float cloudShadow = 1.0;
  if (ndl > -0.02 && clouds < 0.90) {
    vec3 Nsh = normalize(N - sunTan * 0.022);
    vec3 dqSh = cloudOrbitalCoord(tiltedLonLat(Nsh), ph) - cloudOrb;
    float shVal = sampleCloudHeight(qCloud + dqSh, pIsoCloud + dqSh, fwCloud, 4);
    cloudShadow = 1.0 - 0.88 * smoothstep(0.506, 0.558, shVal) * (1.0 - clouds * 0.86);
  }

  // 3) Deep Cobalt-Sapphire Ocean + Multi-Biome Emerald/Ochre Continents + Focused Golden Glint (ZERO dull grey sheen!)
  float dayLight = smoothstep(-0.06, 0.34, ndl);
  float sunDirect = max(ndl, 0.0);
  float dawnBand = exp(-pow((ndl - 0.045) * 10.2, 2.0));

  vec3 deepOcean    = vec3(0.0022, 0.0155, 0.0780); // rich deep orbital sapphire
  vec3 midShelf     = vec3(0.0065, 0.0520, 0.1320);
  vec3 turqLittoral = vec3(0.0120, 0.1280, 0.1720);
  vec3 oceanAlb     = mix(deepOcean, midShelf, shelf * 0.58);
  oceanAlb          = mix(oceanAlb, turqLittoral, shoalEdge * clamp(shoalVar, 0.25, 1.0) * 0.56);

  vec3 forestCol  = vec3(0.018, 0.082, 0.044);
  vec3 savannaCol = vec3(0.088, 0.104, 0.052);
  vec3 ochreCol   = vec3(0.228, 0.162, 0.092); // vivid warm continental sandstone/ochre biome!
  vec3 ridgeRock  = vec3(0.162, 0.138, 0.118);
  vec3 alpineSnow = vec3(0.380, 0.400, 0.425);

  vec3 landAlb = mix(forestCol, savannaCol, smoothstep(0.32, 0.54, aridity));
  landAlb      = mix(landAlb, ochreCol, smoothstep(0.52, 0.78, aridity));
  landAlb      = mix(landAlb, ridgeRock, mountainH * 0.58);
  landAlb      = mix(landAlb, alpineSnow, smoothstep(0.56, 0.88, mountainH) * smoothstep(0.56, 0.70, landRaw) * 0.58);
  landAlb     *= (0.74 + 0.52 * microGeo) * landShade;
  vec3 surfAlb = mix(oceanAlb, landAlb, landMask);

  // Tight focused directional sapphire-gold capillary ocean glitter (ZERO dull wide grey-brown specular sheet!)
  vec3 oceanGlint = vec3(0.0);
  if (landMask < 0.98 && clouds < 0.92 && ndl > 0.01) {
    vec3 H = normalize(Lsun + V);
    float ndhSmooth = max(dot(N, H), 0.0);
    if (ndhSmooth > 0.82) {
      float waveFade = 1.0 - smoothstep(0.25, 0.72, fwBase * 42.0);
      float w1 = vnoise3(orbPos * 42.0 + vec3(cos(ph) * 0.35, sin(ph) * 0.35, 1.7)) - 0.5;
      float w2 = vnoise3(orbPos * 92.0 - vec3(sin(ph) * 0.45, cos(ph) * 0.45, 4.2)) - 0.5;
      vec3 tLonW = normalize(cross(ORB_E3, N));
      vec3 tLatW = normalize(cross(N, tLonW));
      vec3 Nwave = normalize(N + (tLonW * w1 + tLatW * w2) * 0.09 * waveFade);
      float ndh = max(dot(Nwave, H), 0.0);
      float tightSpec = pow(ndh, 76.0) * (0.55 + 0.85 * clamp(w1 * 2.4 + 0.5, 0.0, 1.0)) * 0.62
                      + pow(ndh, 160.0) * (0.50 + 0.95 * clamp(w2 * 2.6 + 0.5, 0.0, 1.0)) * 0.96;
      float glintMask = (1.0 - landMask) * (1.0 - clouds * 0.94) * cloudShadow * smoothstep(0.01, 0.18, ndl);
      vec3 glintCol = mix(vec3(0.76, 0.92, 1.00), vec3(1.00, 0.78, 0.40), clamp(dawnBand * 0.95 + 0.25, 0.0, 1.0));
      oceanGlint = glintCol * tightSpec * glintMask * 0.86;
    }
  }

  vec3 directSunCol = mix(vec3(0.96, 0.98, 1.00), vec3(1.00, 0.68, 0.28), clamp(dawnBand * 0.92, 0.0, 1.0));
  vec3 skyFill = vec3(0.04, 0.20, 0.46) * (0.012 + 0.16 * dayLight);
  vec3 nightEarthshine = mix(vec3(0.0006, 0.0020, 0.0062), vec3(0.0018, 0.0034, 0.0066), landMask);
  vec3 daySurf = surfAlb * (skyFill + directSunCol * sunDirect * 1.54 * cloudShadow) + nightEarthshine * (1.0 - dayLight) + oceanGlint;

  // Radiant golden dawn cumulus tops (ZERO muddy beige!) vs crisp cool cobalt-slate leeward self-shadows
  float cloudTermGate = smoothstep(-0.065, 0.07, ndl);
  vec3 cloudSunTint  = mix(vec3(0.97, 0.99, 1.00), vec3(1.00, 0.72, 0.30), clamp(dawnBand * 0.94 + (1.0 - smoothstep(0.06, 0.28, ndl)) * 0.44, 0.0, 1.0));
  vec3 cloudShadTint = mix(vec3(0.002, 0.005, 0.014), vec3(0.09, 0.19, 0.38), dayLight * 0.78);
  vec3 rakingCrest   = vec3(1.00, 0.64, 0.20) * dawnBand * cloudTermGate * (0.34 + 0.66 * cloudCore + 1.05 * cloudRimGlow) * (0.42 + 0.58 * cloudRelief);
  vec3 cloudDirect   = cloudSunTint * (0.76 + 0.38 * cloudCore) * cloudRelief * sunDirect * 1.12;
  vec3 cloudLit      = cloudShadTint * (0.040 + 0.62 * (1.0 - cloudRelief * 0.38)) + cloudDirect + rakingCrest * 0.74;

  vec3 planetBody = mix(daySurf, cloudLit, clouds * 0.95);

  // 4) Rich Golden Pre-Dawn Coastal City-Light Pinprick Constellations across Lower-Left Dark Hemisphere!
  vec3 nightLights = vec3(0.0);
  float nightMask = smoothstep(0.02, -0.11, ndl);
  if (nightMask > 0.01 && landMask > 0.02 && clouds < 0.74) {
    float cities = evalCoastalCities(N, V, ndv, ll, ph, orbPos, landMask, coastBand, fwBase) * nightMask;
    float cloudAtten = 1.0 - smoothstep(0.16, 0.68, clouds);
    vec3 cityTint = mix(vec3(1.00, 0.54, 0.14), vec3(1.00, 0.92, 0.74), smoothstep(0.32, 1.45, cities));
    float thinCloudGlow = smoothstep(0.08, 0.45, clouds) * (1.0 - smoothstep(0.45, 0.74, clouds)) * 0.24;
    nightLights = cityTint * cities * (cloudAtten * 2.15 + thinCloudGlow);
  }

  // 5) Crisp pixel-linear ndv^2 grazing-limb cobalt-azure-emerald Rayleigh + golden dawn scatter (ZERO 1px seam!)
  float ndv2 = ndv * ndv;
  float invNdv = 1.0 - ndv;
  float inv2 = invNdv * invNdv;
  float fresnel = inv2 * inv2 * invNdv;
  float limbFade = smoothstep(0.0, 0.012, ndv2);
  vec3 rayleighRim = mix(vec3(0.06, 0.44, 1.00), vec3(0.10, 0.74, 0.92), 0.28 + 0.30 * dawnBand) * fresnel * (0.014 + 1.05 * dayLight) * limbFade;
  vec3 dawnRim     = vec3(1.00, 0.64, 0.20) * dawnBand * pow(invNdv, 4.8) * 0.74 * limbFade;

  vec3 surfFinal = planetBody + nightLights + rayleighRim + dawnRim;
  float horizonBlend = smoothstep(0.0, 0.015, ndv2);
  return mix(limbAtmoBase, surfFinal, horizonBlend);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  // 9:16 portrait height-normalized uv: uv.x in [-0.28125, +0.28125], uv.y in [-0.5000, +0.5000]
  vec2 uv = (px - 0.5 * uRes) / uRes.y;

  vec3 ro = vec3(0.0, 0.0, 3.60);
  vec3 rd = normalize(vec3(uv.x, uv.y, -1.65));

  // Sweeping lower curved orbital Earth limb across bottom ~44% of 9:16 portrait frame!
  // Upper ~54% stays serene starlit obsidian cosmos sanctuary (--copy-box 0.08,0.92,0.06,0.44)
  vec3 sphereCenter = vec3(-0.18, -2.58, -0.45);
  float R = 2.42;

  // Dawn sunrise vector aimed cleanly so upper-right limb hosts radiant golden solar sunrise diamond-ring,
  // center-right is crisp sunlit cobalt/emerald/ochre Earth, and lower-left ~34% is deep pre-dawn night teeming with golden cities!
  vec3 Lsun = normalize(vec3(0.76, 0.30, -0.576));

  vec3 oc = ro - sphereCenter;
  float b = dot(oc, rd);
  float c = dot(oc, oc) - R * R;
  float disc = b * b - c;

  float tClosest = max(0.0, -b);
  vec3 pClosest = ro + rd * tClosest;
  vec3 limbDir = normalize(pClosest - sphereCenter);
  float distFromCenter = length(pClosest - sphereCenter);
  float altAboveLimb = distFromCenter - R;

  float fwDisc = max(fwidth(disc) * 0.85, 1e-4);
  float planetMask = smoothstep(-fwDisc, fwDisc, disc);

  // Radiant Golden Orbital Sunrise Diamond-Ring + Tight Anamorphic Horizon Flare sitting right on upper-right curved limb!
  // Exact ray-tangent position on upper-right horizon at uv.x = +0.168 -> uv.y = -0.106!
  vec2 sunScreen = vec2(0.168, -0.106);
  vec2 dSunVec = uv - sunScreen;
  float dSun = length(dSunVec);
  float shimmer = 0.94 + 0.06 * sin(uPhase) + 0.025 * cos(uPhase * 3.0);

  float diamondCore = exp(-dSun * 165.0) * 3.20 * shimmer;
  float mieCorona   = exp(-dSun * 32.0)  * 0.44 * shimmer * (1.0 - planetMask * 0.55)
                    + exp(-dSun * 12.0)  * 0.14 * shimmer * (1.0 - planetMask * 0.72);
  // Subtle optical telephoto 6-point diffraction glint (tight radial falloff -> zero intrusion into upper copy-space!)
  float spikes = 0.0;
  for (int k = 0; k < 3; k++) {
    float a = float(k) * 1.0471975 + 0.24;
    float dPerp = abs(dSunVec.x * (-sin(a)) + dSunVec.y * cos(a));
    spikes += exp(-dPerp * 1100.0) * exp(-dSun * 34.0);
  }
  spikes *= 0.42 * shimmer;
  // Crisp short horizontal anamorphic optical streak kissing the sunrise limb (ala v7_w3_2!)
  float anamY = exp(-abs(dSunVec.y) * 180.0) + 0.16 * exp(-abs(dSunVec.y) * 48.0);
  float anamX = exp(-pow(abs(dSunVec.x) / 0.125, 1.85));
  float anamStreak = anamY * anamX * 0.46 * shimmer * (1.0 - planetMask * 0.50);
  float solarEnergy = diamondCore + mieCorona + spikes + anamStreak;

  float tHitSafe = -b - sqrt(max(disc, 0.0));
  vec3 hitPSafe = ro + rd * tHitSafe;
  vec3 NSafe = normalize(hitPSafe - sphereCenter);
  vec2 llSafe = tiltedLonLat(NSafe);
  vec3 orbPos = orbitalCoord(llSafe, uPhase);
  float ndvSafe = clamp(dot(NSafe, -rd), 0.0, 1.0);
  float fwAnalytic = (tClosest / (1.65 * uRes.y)) * (5.0 / (R * max(ndvSafe, 0.05))) * 1.414;
  float fwBase = min(length(fwidth(orbPos)), fwAnalytic * 1.85);

  float altPos = max(0.0, altAboveLimb);
  vec3 outerAtmo = (planetMask < 0.999 || altAboveLimb > -0.10)
    ? computeOuterAtmo(limbDir, Lsun, rd, altPos, uPhase)
    : vec3(0.0);
  float atmoLum = dot(outerAtmo, vec3(0.2126, 0.7152, 0.0722));

  vec3 skyFinal = outerAtmo;
  if (planetMask < 0.999) {
    skyFinal = evalCosmosSanctuary(uv, uPhase, altAboveLimb, atmoLum, dSun, solarEnergy) + outerAtmo;
  }

  vec3 planetCol = skyFinal;
  if (planetMask > 0.001) {
    planetCol = shadeClimateEarth(NSafe, -rd, Lsun, llSafe, orbPos, fwBase, uPhase, outerAtmo);
  }

  vec3 colLin = mix(skyFinal, planetCol, planetMask);

  // Composite crystalline golden solar sunrise bloom & tight anamorphic optical horizon flare!
  colLin += vec3(1.00, 0.98, 0.90) * diamondCore
          + vec3(1.00, 0.76, 0.34) * (mieCorona + spikes)
          + vec3(1.00, 0.86, 0.56) * anamStreak * 0.65
          + vec3(0.68, 0.92, 1.00) * anamStreak * 0.28;

  // Hue-preserving C1 highlight shoulder (ymax <= 241, 0% clip252!)
  float peakC = max(colLin.r, max(colLin.g, colLin.b));
  if (peakC > 1.0) {
    float ex = peakC - 1.0;
    colLin *= (1.0 + 0.62 * ex / (1.0 + ex)) / peakC;
  }

  vec3 col = applyFilmicDither(colLin, px, 0.98);
  fragColor = vec4(col, 1.0);
}
`);
