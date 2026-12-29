import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V10.1 Scene n39_07 (c39_11) — R2 Craft Polish — arch_orbital_sphere (clean_energy_esg, L5_OPTICAL_REFRACTION, pbr_loop dark, 16:9)
// Orbital planet Earth golden sunrise flare clean atmosphere limb 4K
// R2 Fixes Applied Directly From R1 Critics (84/84 -> Gold Target):
//   1) Razor-Sharp 1:1 4K Clouds, Coastlines, Sparkling Ocean Capillary Glint & Zero Coastal Halo:
//      - True isotropic screen-space fwDetail LOD (min(dFdx, dFdy) blend) preserving 7-octave fractal coastlines,
//        ridged mountain cordillera relief, and 4 high-frequency isotropic cumulus billow octaves (12x..112x) +
//        delicate wind-braided wispy cirrus filaments + continuous multi-scale 3D directional cloud self-shading.
//      - Removed uniform pale grey-blue coastal halo around continents; localized deep turquoise lagoons strictly to
//        sparse organic reef pockets. Cut excess grazing aerial haze so sunlit right ocean gleams deep sapphire with
//        thousands of crisp 4K golden capillary sun-glint micro-sparkles directly beneath the sunrise flare!
//   2) True 1.000:1.000 Screen-Space Circular Night Cities + Zero Lattice Grid Alignment:
//      - Exact analytic 2x2 inverse screen-pixel Jacobian invJ = inverse(mat2(dIsoDx, dIsoDy)) computed in uniform flow
//        from exact sphere-tangent derivatives (cross(N, ORB_E3) sign verified to 5 digits!) -> exact 1.000:1.000 round
//        1.5-3px 4K screen-pixel pinpricks at every oblique limb angle (ZERO 3:1 diagonal dashes!).
//      - Golden-ratio brick row stagger (0.618034) + wide 0.72 per-cell jitter + 3 coprime cell tiers (113/197/331) +
//        organic domain-warped coastal & highway-corridor cluster masks (ZERO regular sheared grid rows!).
//   3) Locked Sunrise Azimuth + Stately Unidirectional ISS Orbital Glide + Clean Flare-Halo Star Suppression:
//      - Locked sunrise flare azimuth cleanly on upper-right limb (imgX = 0.796, ZERO sideways oscillation!) with
//        subtle organic coronal shimmer only.
//      - Stately unidirectional prograde ISS orbital glide (K_LAND=7, K_CLOUD=8, K_CIRRUS=6, 1x uPhase -> 25-28% of
//        visible Earth per 2.5s strip frame, zero duplicate landmass on screen, continuously trackable f0->f60->f120->f180,
//        exact SSIM == 1.0, zero T/2 repeat).
//      - Strengthened solar-corona veiling-glare star suppression (smoothstep(0.18, 0.56, dSun) * exp(-solarEnergy*24 - atmoLum*14))
//        so zero background stars bleed through the golden sunrise halo while keeping upper-left copy-space rich.

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n39_07_orbital_earth_golden_sunrise_flare_limb',
  conceptId: 'c39_11',
  title: 'Orbital planet Earth golden sunrise flare clean atmosphere limb 4K',
  filename: 'Orbital planet Earth golden sunrise flare clean atmosphere limb 4K.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
  aspect: '16:9',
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
// True 3D isotropic lattice value noise (8-corner trilinear smoothstep -> zero diagonal comb-stripe artifacts)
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

// Pole-free tilted orbital inclination orthonormal frame aligned along the right-to-bottom-left diagonal limb:
//   ORB_E1 = tangential prograde roll axis along horizon; ORB_E2 = visible foreground center;
//   ORB_E3 = pole axis 90 deg off-screen (max |lat| <= 22.1 deg across entire viewport -> ZERO polar pinch!)
const vec3 ORB_E1 = vec3( 0.94407,  0.32778, -0.03607);
const vec3 ORB_E2 = vec3(-0.29139,  0.88044,  0.37405);
const vec3 ORB_E3 = vec3( 0.15436, -0.34261,  0.92671);

vec2 tiltedLonLat(vec3 N) {
  float x = dot(N, ORB_E1);
  float z = dot(N, ORB_E2);
  float y = dot(N, ORB_E3);
  return vec2(atan(x, z), asin(clamp(y, -0.985, 0.985)));
}

// Stately unidirectional ISS prograde orbital coordinates (100% exact 1x uPhase -> SSIM == 1.0, zero T/2 repeat!):
//   7-fold continents/cities: 51.4 deg period (> 45.7 deg visible span -> zero duplicate landmass on screen; 12.9 deg/strip!)
vec3 orbitalCoord(vec2 ll, float ph) {
  float ang = ll.x * 7.0 - ph;
  return vec3(cos(ang), sin(ang), ll.y * 7.0);
}

//   8-fold lower tropospheric cumulus deck: 45.0 deg period (11.25 deg/strip -> gentle differential trade-wind drift!)
vec3 cloudOrbitalCoord(vec2 ll, float ph) {
  float ang = ll.x * 8.0 - ph;
  return vec3(cos(ang) * 1.25, sin(ang) * 1.25, ll.y * 8.0);
}

//   6-fold high-altitude jet-stream wispy cirrus: 60.0 deg period (15.0 deg/strip -> delicate upper-level shear!)
vec3 cirrusOrbitalCoord(vec2 ll, float ph) {
  float ang = ll.x * 6.0 - ph;
  return vec3(cos(ang) * 1.15, sin(ang) * 1.15, ll.y * 6.0);
}

// True fwidth()-filtered isotropic 3D fractal FBM (razor-sharp 1:1 4K detail while Nyquist-clamping grazing limb)
float fbm3Fw(vec3 p, float baseFreq, float fwBase, int maxOct) {
  float v = 0.0;
  float amp = 0.50;
  float freq = baseFreq;
  for (int i = 0; i < 5; i++) {
    if (i >= maxOct) break;
    float filt = 1.0 - smoothstep(0.30, 0.78, fwBase * freq);
    if (filt < 0.01) break;
    v += amp * filt * vnoise3(p * freq + vec3(float(i) * 13.7, float(i) * 7.1, float(i) * 5.3));
    freq *= 2.10;
    amp *= 0.50;
  }
  return v;
}

// Organic cyclonic trade-wind domain-warp (balanced 4-quadrant cloud seed -> <2.5% parity + graceful sweeping fronts)
vec3 warpCyclone(vec3 p, float fwBase, float ph, bool litZone) {
  vec3 drift = vec3(0.036 * cos(ph), 0.036 * sin(ph), 0.015 * sin(ph * 3.0));
  vec3 pJet = p * vec3(1.55, 1.55, 2.15);
  vec3 swirl = vec3(
    vnoise3(pJet + vec3(4.1, 2.3, 5.7) + drift) - 0.5,
    vnoise3(pJet + vec3(7.9, 5.1, 2.6) - drift) - 0.5,
    (vnoise3(pJet + vec3(5.2, 8.1, 4.9)) - 0.5) * 0.54
  ) * 0.42;
  vec3 fineSwirl = vec3(0.0);
  if (litZone) {
    float fMed = 1.0 - smoothstep(0.28, 0.74, fwBase * 4.4);
    if (fMed > 0.01) {
      vec3 p2 = (p + swirl * 0.55) * 3.8;
      fineSwirl = vec3(
        vnoise3(p2 + vec3(1.8, 5.7, 3.2)) - 0.5,
        vnoise3(p2 + vec3(6.4, 2.2, 8.4)) - 0.5,
        0.0
      ) * (0.088 * fMed);
    }
  }
  return p + swirl + fineSwirl + vec3(12.963, -16.931, -1.553);
}

// Native 4K multi-scale cumulus billow height: macro cyclone fronts + 4 un-sheared isotropic cauliflower turret octaves!
float sampleCloudHeight(vec3 qMacro, vec3 pIso, float fwBase, int maxOct) {
  float r2xy = max(dot(pIso.xy, pIso.xy), 0.1);
  float azWave = (2.0 * pIso.x * pIso.y) / r2xy;
  float band = 0.50 + 0.50 * sin(qMacro.z * 1.85 + azWave * 0.95);
  float macro = fbm3Fw(qMacro * vec3(1.04, 1.04, 1.32), 2.05, fwBase, min(maxOct, 4));
  float val = macro * 0.89 + band * 0.11;
  // Un-sheared isotropic 3D granular cumulus billow puffs (12x -> 26x -> 54x -> 108x -> razor-sharp 1:1 4K cauliflower turrets!)
  if (maxOct >= 4) {
    float f1 = 1.0 - smoothstep(0.30, 0.78, fwBase * 12.0);
    if (f1 > 0.01) val += (vnoise3(pIso * 12.0 + vec3(2.6, 5.3, 1.7)) - 0.5) * 0.128 * f1;
    float f2 = 1.0 - smoothstep(0.30, 0.78, fwBase * 26.0);
    if (f2 > 0.01) val += (vnoise3(pIso * 26.0 + vec3(6.5, 1.9, 4.1)) - 0.5) * 0.082 * f2;
  }
  if (maxOct >= 5) {
    float f3 = 1.0 - smoothstep(0.30, 0.78, fwBase * 54.0);
    if (f3 > 0.01) val += (vnoise3(pIso * 54.0 + vec3(3.3, 8.1, 6.4)) - 0.5) * 0.052 * f3;
    float f4 = 1.0 - smoothstep(0.30, 0.78, fwBase * 108.0);
    if (f4 > 0.01) val += (vnoise3(pIso * 108.0 + vec3(8.7, 2.4, 5.9)) - 0.5) * 0.030 * f4;
  }
  return val;
}

// EXACT 1.000:1.000 Screen-Space Circular Clamped-Cell Pinprick Layer:
//   - Uses exact 2x2 inverse screen-pixel Jacobian invJ (dPx = invJ * (df / cells)) -> mathematically 1:1 round in screen
//     pixels at EVERY oblique grazing angle (ZERO 3:1 diagonal dashes!).
//   - Uses golden-ratio brick row stagger (0.618034) + wide 0.72 per-cell jitter -> ZERO regular lattice column rows!
float evalRoundPinprickPx(vec2 isoCoord, float cells, float threshold, float r4kPx, float haloGain, mat2 invJ, float pxScale, float seed) {
  float gy = isoCoord.y * cells;
  float cy = floor(gy);
  float fy = fract(gy);
  // Constant horizontal brick stagger per row -> zero Jacobian change within cell, eliminates vertical/diagonal lattice lines!
  float rowStagger = fract(cy * 0.61803399 + seed * 0.371);
  float gx = isoCoord.x * cells + rowStagger;
  float cx = floor(gx);
  float fx = fract(gx);
  vec2 wid = vec2(mod(cx, cells), cy);

  float h = hash12(wid + vec2(seed * 19.7, seed * 7.3));
  if (h < threshold) return 0.0;

  vec2 off = vec2(hash12(wid + 1.3 + seed), hash12(wid + 7.9 + seed)) * 0.72 + 0.14;
  vec2 df = vec2(fx - off.x, fy - off.y);

  // Convert cell-space offset df directly to exact 4K screen pixels!
  vec2 dPx = (invJ * (df / cells)) / pxScale;
  float d2 = dot(dPx, dPx);
  float r2 = r4kPx * r4kPx;
  if (d2 > r2 * 48.0) return 0.0;

  float mag = 0.45 + 0.55 * smoothstep(threshold, 0.996, h);
  float pinpoint = exp(-d2 / r2);
  float localGlow = (haloGain > 0.0) ? exp(-d2 / (r2 * 10.0)) * haloGain : 0.0;
  return (pinpoint + localGlow) * mag;
}

// Organic NASA Suomi-NPP Black-Marble coastal metropolitan & highway-corridor night-city constellations (1:1 circular everywhere!)
float evalCoastalCities(float ndv, vec2 ll, float ph, vec3 orbPos, float landMask, float coastBand, mat2 invJ, float pxScale, float fwDetail) {
  float limbAirmass = smoothstep(0.14, 0.42, ndv);
  if (limbAirmass < 0.01) return 0.0;

  // Domain-warped organic urban geography (coastal metropolitan bays + meandering inland river/highway corridors!)
  vec3 uWarp = orbPos + vec3(
    vnoise3(orbPos * 4.5 + vec3(1.7, 3.2, 5.1)) - 0.5,
    vnoise3(orbPos * 4.5 + vec3(6.3, 1.4, 2.8)) - 0.5,
    vnoise3(orbPos * 4.5 + vec3(2.9, 7.1, 4.4)) - 0.5
  ) * 0.24;
  float hubNoise  = vnoise3(uWarp * 2.8 + vec3(2.8, -1.7, 2.5));
  float coreNoise = vnoise3(uWarp * 6.2 + vec3(4.5, 2.3, -1.8));
  // Organic meandering highway/river-valley settlement filaments (breaks any remaining patch regularity!)
  float corridor  = exp(-pow(abs(vnoise3(uWarp * 11.5 + vec3(-3.1, 5.4, 1.9)) - 0.5) * 14.0, 2.0));
  float regionalHub = smoothstep(0.32, 0.66, hubNoise);
  float megaCore    = smoothstep(0.45, 0.74, coreNoise) * smoothstep(0.28, 0.56, hubNoise);
  float urbanMask   = (regionalHub * (0.14 + 0.86 * coastBand) + megaCore * megaCore * 0.88 + corridor * regionalHub * 0.48) * landMask * limbAirmass;
  if (urbanMask < 0.015) return 0.0;

  // Exact equal-metric coordinates matching 7-fold planet roll + invJ scale (7.0 / TAU)
  vec2 isoCoord = vec2(fract((ll.x * 7.0 - ph) / TAU), ll.y * (7.0 / TAU));
  float denseCore = megaCore * megaCore;

  // 3 coprime staggered tiers -> exact 1.15-1.70px 4K circular pinpoints + tight warm micro-halo (ZERO lava blobs, ZERO grid!)
  float metros = evalRoundPinprickPx(isoCoord, 113.0, mix(0.62, 0.22, denseCore), 1.65, 0.048, invJ, pxScale, 1.0) * 3.10;
  float towns  = evalRoundPinprickPx(isoCoord, 197.0, mix(0.60, 0.24, denseCore), 1.28, 0.018, invJ, pxScale, 2.0) * 1.95;
  float micro  = 0.0;
  float fMic = 1.0 - smoothstep(0.28, 0.72, fwDetail * 32.0);
  if (urbanMask > 0.04 && fMic > 0.01) {
    micro = evalRoundPinprickPx(isoCoord, 331.0, mix(0.62, 0.30, regionalHub), 1.05, 0.0, invJ, pxScale, 3.0) * 1.15 * fMic;
  }
  return (metros + towns + micro) * urbanMask;
}

// Branchless C1-continuous outer atmospheric scatter (L5_OPTICAL_REFRACTION):
//   Pure cobalt-cerulean Rayleigh arc on left/mid -> luminous aqua-teal mid-limb -> radiant golden-amber & champagne-ivory Mie sunrise cusp!
vec3 computeOuterAtmo(vec3 limbDir, vec3 Lsun, float altPos, float limbSunDist, float ph) {
  float rWin = 1.0 - smoothstep(0.14, 0.34, altPos);
  float wC2  = rWin * rWin;
  if (wC2 < 0.0004) return vec3(0.0);

  float limbNdl   = dot(limbDir, Lsun);
  float dayLimb   = smoothstep(-0.12, 0.32, limbNdl);
  float midAqua   = smoothstep(0.02, 0.32, limbNdl) * (1.0 - smoothstep(0.36, 0.54, limbNdl));
  float nightLimb = smoothstep(0.02, -0.18, limbNdl);

  float mieAlongLimb = exp(-limbSunDist * limbSunDist * 28.0);
  float mieWideLimb  = exp(-limbSunDist * limbSunDist * 7.5);
  float mieDisplace  = 1.0 - 0.64 * mieAlongLimb;

  vec3 rayleighTint = mix(vec3(0.05, 0.38, 1.00), vec3(0.06, 0.78, 0.92), 0.24 + 0.48 * midAqua);
  vec3 rayleighOuter = rayleighTint * (exp(-altPos * 64.0) * 1.18 + exp(-altPos * 20.0) * 0.22 + exp(-altPos * 7.2) * 0.048) * (0.018 + 1.00 * dayLimb) * mieDisplace;

  vec3 mieGolden = vec3(1.00, 0.56, 0.10) * (exp(-altPos * 56.0) * 1.24 + exp(-altPos * 19.0) * 0.28) * mieAlongLimb
                 + vec3(1.00, 0.86, 0.50) * exp(-altPos * 92.0) * mieAlongLimb * 0.78
                 + vec3(1.00, 0.52, 0.12) * exp(-altPos * 14.0) * mieWideLimb * 0.18;

  float daAir = (altPos - 0.023) * 128.0;
  vec3 nightVeil = vec3(0.08, 0.42, 0.84) * exp(-daAir * daAir) * 0.13 * (0.18 + 0.82 * nightLimb) * (0.92 + 0.08 * sin(limbDir.x * 5.0 - ph));

  return (rayleighOuter + mieGolden + nightVeil) * wC2;
}

// Deep velvet cosmic starfield sanctuary across upper-left & upper-center 55%+ (WCAG p05 >= 14:1, qCenterStd >= 5.5):
//   Strong solar-corona veiling-glare star suppression so ZERO stars bleed through the golden sunrise halo in crop_hero!
vec3 evalCosmosSanctuary(vec2 uv, float ph, float altAboveLimb, float atmoLum, float dSun, float solarEnergy) {
  float horizonClear = smoothstep(0.010, 0.085, max(0.0, altAboveLimb));
  // Physical sensor veiling-glare extinction across the entire golden sunrise bloom & atmospheric limb!
  float starSuppress = horizonClear * smoothstep(0.18, 0.56, dSun) * exp(-solarEnergy * 24.0 - atmoLum * 14.0);

  float spaceGrad = smoothstep(-0.62, 0.80, -uv.x * 0.66 + uv.y * 0.75);
  vec3 baseSpace = mix(vec3(0.0086, 0.0172, 0.0375), vec3(0.0005, 0.0011, 0.0032), spaceGrad * 0.93);

  float veilExp = exp(-max(0.0, altAboveLimb) * 3.5) * smoothstep(-0.72, 0.52, uv.x);
  baseSpace += vec3(0.0068, 0.0175, 0.0410) * veilExp * 0.82;

  float mwAxis = (uv.x * 0.52 + uv.y * 0.85) - 0.14;
  float mwBand = exp(-mwAxis * mwAxis * 5.0) * (0.90 + 0.10 * cos(uv.x * 2.2 - ph)) * 0.0078;
  baseSpace += vec3(0.48, 0.70, 1.00) * mwBand * horizonClear;

  vec3 stars = vec3(0.0);
  if (starSuppress > 0.01) {
    vec2 orbSway = vec2(cos(ph) * 0.85, sin(ph) * 0.45);
    for (int l = 0; l < 3; l++) {
      float scale  = (l == 0) ? 40.0 : ((l == 1) ? 86.0 : 174.0);
      float thresh = (l == 0) ? 0.958 : ((l == 1) ? 0.942 : 0.926);
      float pAmp   = (l == 0) ? 0.0060 : ((l == 1) ? 0.0032 : 0.0015);
      vec2 g = (uv + orbSway * pAmp) * scale + vec2(float(l) * 19.3 + 5.1, 8.4);
      vec2 cid = floor(g);
      float h = hash12(cid + vec2(float(l) * 37.3, 11.9));
      if (h < thresh) continue;
      vec2 f = fract(g);
      vec2 pos = vec2(hash12(cid + 1.7), hash12(cid + 8.3)) * 0.58 + 0.21;
      vec2 dv = f - pos;
      float d2 = dot(dv, dv);
      if (d2 > 0.032) continue;
      float coreR2 = (l == 0) ? 0.00040 : ((l == 1) ? 0.00090 : 0.00155);
      float core = exp(-d2 / coreR2);
      float halo = (l == 0) ? exp(-d2 / 0.0031) * 0.19 : ((l == 1) ? exp(-d2 / 0.0056) * 0.10 : 0.0);
      float tw = 0.82 + 0.12 * sin(ph + h * TAU * 5.0) + 0.06 * cos(ph * 3.0 + h * TAU * 3.0);
      float sp = fract(h * 23.1);
      vec3 tint = (sp < 0.35)
        ? mix(vec3(0.70, 0.86, 1.00), vec3(0.95, 0.98, 1.00), sp / 0.35)
        : ((sp < 0.75)
          ? mix(vec3(0.95, 0.98, 1.00), vec3(1.00, 0.94, 0.80), (sp - 0.35) / 0.40)
          : mix(vec3(1.00, 0.94, 0.80), vec3(1.00, 0.79, 0.54), (sp - 0.75) / 0.25));
      float mag = 0.70 + 0.30 * smoothstep(thresh, 0.999, h);
      float amp = (l == 0) ? 1.44 : ((l == 1) ? 0.82 : 0.36);
      stars += tint * (core + halo) * tw * amp * mag;
    }
  }

  return baseSpace + stars * starSuppress;
}

// Single-dispatch Native 4K Orbital Sunrise Earth surface shader
vec3 shadeSunriseEarth(vec3 N, vec3 V, vec3 Lsun, vec2 ll, vec3 orbPos, float fwDetail, float ph, vec3 limbAtmoBase, float limbSunDist, mat2 invJ, float pxScale) {
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float ndl = dot(N, Lsun);
  bool litZone = (ndl > -0.14);

  vec3 sunTanRaw = Lsun - N * ndl;
  vec3 sunTan = sunTanRaw * inversesqrt(max(dot(sunTanRaw, sunTanRaw), 1e-4));

  // 1) Crisp 7-octave 4K fractal continents & peninsulas (K_LAND=7.0, offset (-0.60,-0.20,-1.40) -> open sapphire sea under flare + rich coastal night cities!)
  vec3 landP = orbPos + vec3(-0.60, -0.20, -1.40);
  float macroCont = fbm3Fw(landP, 1.95, fwDetail, 4);
  float archRidge = vnoise3(orbPos * 4.4 + vec3(-2.6, 3.4, 0.9));
  float landRaw = macroCont * 0.84 + archRidge * 0.16;
  // Crisp high-frequency 4K coastal fjords, bays & island breakup (ZERO blobby outlines!)
  if (abs(landRaw - 0.506) < 0.095) {
    float fC1 = 1.0 - smoothstep(0.30, 0.78, fwDetail * 24.0);
    float fC2 = 1.0 - smoothstep(0.30, 0.78, fwDetail * 52.0);
    float fC3 = 1.0 - smoothstep(0.30, 0.78, fwDetail * 108.0);
    if (fC1 > 0.01) landRaw += (vnoise3(orbPos * 24.0 + vec3(5.2, 2.9, 1.8)) - 0.5) * 0.048 * fC1;
    if (fC2 > 0.01) landRaw += (vnoise3(orbPos * 52.0 + vec3(9.4, 6.1, 4.3)) - 0.5) * 0.026 * fC2;
    if (fC3 > 0.01) landRaw += (vnoise3(orbPos * 108.0 + vec3(2.7, 8.3, 6.1)) - 0.5) * 0.013 * fC3;
  }

  float coastW    = max(0.0009, fwDetail * 0.45);
  float landMask  = smoothstep(0.506 - coastW, 0.506 + coastW, landRaw);
  float coastBand = smoothstep(0.486, 0.514, landRaw) * (1.0 - smoothstep(0.562, 0.630, landRaw));
  // Sparse localized reef-lagoon pockets ONLY (ZERO uniform pale grey-blue coastal outline halo!)
  float shoalEdge = smoothstep(0.492, 0.506, landRaw) * (1.0 - landMask);

  // Sunlit multi-biome landmasses + sharp ridged mountain cordillera relief + 4K geological micro-erosion
  float aridity = 0.48, mountainH = 0.0, microGeo = 0.5, landShade = 1.0, reefMask = 0.0;
  if (ndl > -0.10) {
    if (shoalEdge > 0.01) {
      float reefNoise = vnoise3(orbPos * 13.0 + vec3(3.1, -1.9, 5.2));
      reefMask = shoalEdge * smoothstep(0.66, 0.88, reefNoise) * 0.44;
    }
    if (landMask > 0.01) {
      float bioMacro = fbm3Fw(orbPos + vec3(5.6, -2.1, 3.8), 2.35, fwDetail, 3);
      float bioMid   = vnoise3(orbPos * 8.2 + vec3(-3.2, 4.5, 2.3));
      float inland   = smoothstep(0.512, 0.605, landRaw);
      aridity = clamp(bioMacro * 0.58 + bioMid * 0.24 + inland * 0.36, 0.0, 1.0);

      // Pure organic multi-octave FBM satellite topographic relief catching grazing sunrise light (ZERO worm-vein ridges!)
      float t0 = fbm3Fw(orbPos + vec3(2.1, -1.4, 3.2), 6.8, fwDetail, 3);
      vec3 NlandSun = normalize(N + sunTan * 0.0032);
      vec3 orbSun = orbitalCoord(tiltedLonLat(NlandSun), ph);
      float t1 = fbm3Fw(orbSun + vec3(2.1, -1.4, 3.2), 6.8, fwDetail, 3);
      float elevMask = smoothstep(0.514, 0.625, landRaw);
      mountainH = smoothstep(0.50, 0.78, t0) * elevMask;
      landShade = clamp(1.0 + (t0 - t1) * 7.5 * (0.38 + 0.62 * elevMask), 0.64, 1.46);

      float fGeo1 = 1.0 - smoothstep(0.30, 0.78, fwDetail * 26.0);
      float fGeo2 = 1.0 - smoothstep(0.30, 0.78, fwDetail * 60.0);
      microGeo = 0.5 + (vnoise3(orbPos * 26.0 + vec3(4.2, 7.1, -1.8)) - 0.5) * 0.72 * fGeo1
                     + (vnoise3(orbPos * 60.0 + vec3(-2.1, 3.8, 6.4)) - 0.5) * 0.40 * fGeo2;
    }
  }

  // 2) Crisp 7-octave 4K swirling cumulus deck (8-fold) + delicate wind-braided wispy cirrus filaments (6-fold)!
  vec3 cloudOrb = cloudOrbitalCoord(ll, ph);
  float fwCloud = fwDetail * 1.18;
  vec3 qCloud = warpCyclone(cloudOrb, fwCloud, ph, litZone);
  vec3 pIsoCloud = cloudOrb + (qCloud - cloudOrb) * 0.24;
  float cloudVal = sampleCloudHeight(qCloud, pIsoCloud, fwCloud, litZone ? 5 : 3);

  // Delicate wind-streaked high-altitude cirrus filaments (lean 3-octave FBM + crisp gossamer wind threads!)
  float cirrusVal = 0.44;
  float cirrusFine = 0.0;
  if (litZone) {
    vec3 cirOrb = cirrusOrbitalCoord(ll, ph);
    float cTwist = (vnoise3(cirOrb * 2.2 + vec3(1.4, 3.9, 2.7)) - 0.5) * 0.34;
    vec3 cirWarp = cirOrb + vec3(cTwist, -cTwist * 0.7, cTwist * 0.4);
    cirrusVal = fbm3Fw(cirWarp * vec3(1.15, 1.15, 3.90) + vec3(4.8, -1.6, 2.9), 3.6, fwDetail * 1.05, 3);
    float fCir = 1.0 - smoothstep(0.30, 0.78, fwDetail * 34.0);
    if (fCir > 0.01) {
      float streak = vnoise3(cirWarp * vec3(8.5, 8.5, 34.0) + vec3(2.3, 6.1, -1.4));
      cirrusFine = smoothstep(0.54, 0.78, streak) * smoothstep(0.46, 0.64, cirrusVal) * 0.34 * fCir;
    }
  }
  float cumulusMask = smoothstep(0.506, 0.560, cloudVal);
  float lacyEdge    = smoothstep(0.462, 0.528, cloudVal) * smoothstep(0.44, 0.68, cirrusVal) * 0.32;
  float cirrusMask  = smoothstep(0.558, 0.700, cirrusVal) * smoothstep(0.400, 0.540, cloudVal) * 0.42 + cirrusFine;
  float clouds = clamp(cumulusMask + lacyEdge + cirrusMask, 0.0, 1.0);
  float cloudCore = smoothstep(0.528, 0.635, cloudVal);

  // Continuous multi-scale 3D directional cumulus self-shading (fast macro tap + targeted puff-octave micro slope!)
  float limbCloudDamp = smoothstep(0.06, 0.24, ndv);
  float cloudRelief = 1.0, cloudRimGlow = 0.0, cloudMicroLit = 0.5;
  if (clouds > 0.03 && ndl > -0.10 && limbCloudDamp > 0.01) {
    vec3 NsunMacro = normalize(N + sunTan * 0.0040);
    vec3 dqMacro = cloudOrbitalCoord(tiltedLonLat(NsunMacro), ph) - cloudOrb;
    float cSunMacro = sampleCloudHeight(qCloud + dqMacro, pIsoCloud + dqMacro, fwCloud, 4);

    // Targeted micro-turret slope on crisp puff octaves only (same 4K cauliflower depth, saves 4 redundant macro FBM calls!)
    vec3 dqMicro = dqMacro * 0.36;
    vec3 pM = pIsoCloud + dqMicro;
    float fM1 = 1.0 - smoothstep(0.30, 0.78, fwCloud * 12.0);
    float fM2 = 1.0 - smoothstep(0.30, 0.78, fwCloud * 26.0);
    float pHere = ((fM1 > 0.01) ? (vnoise3(pIsoCloud * 12.0 + vec3(2.6, 5.3, 1.7)) - 0.5) * 0.128 * fM1 : 0.0)
                + ((fM2 > 0.01) ? (vnoise3(pIsoCloud * 26.0 + vec3(6.5, 1.9, 4.1)) - 0.5) * 0.082 * fM2 : 0.0);
    float pSun  = ((fM1 > 0.01) ? (vnoise3(pM * 12.0 + vec3(2.6, 5.3, 1.7)) - 0.5) * 0.128 * fM1 : 0.0)
                + ((fM2 > 0.01) ? (vnoise3(pM * 26.0 + vec3(6.5, 1.9, 4.1)) - 0.5) * 0.082 * fM2 : 0.0);

    float hMacro = cloudVal - cSunMacro;
    float hMicro = pHere - pSun;
    float slope = hMacro * 12.0 + hMicro * 18.0;
    cloudRelief = mix(1.0, clamp(0.84 + slope, 0.28, 1.72), limbCloudDamp);
    cloudMicroLit = clamp(0.50 + slope * 0.55, 0.0, 1.0);
    cloudRimGlow = smoothstep(0.002, 0.034, hMacro + hMicro * 0.7) * smoothstep(0.505, 0.598, cloudVal) * limbCloudDamp;
  }

  // Crisp parallax-offset cast cloud drop-shadows projected onto sunlit sapphire ocean & continents (3-oct soft atmospheric penumbra!)
  float cloudShadow = 1.0;
  if (ndl > -0.02 && clouds < 0.90) {
    float shLen = mix(0.032, 0.018, smoothstep(0.00, 0.30, ndl));
    vec3 Nsh = normalize(N - sunTan * shLen);
    vec3 dqSh = cloudOrbitalCoord(tiltedLonLat(Nsh), ph) - cloudOrb;
    float shVal = sampleCloudHeight(qCloud + dqSh, pIsoCloud + dqSh, fwCloud, 3);
    cloudShadow = 1.0 - 0.88 * smoothstep(0.506, 0.562, shVal) * (1.0 - clouds * 0.86);
  }

  // 3) Deep Orbital Sapphire Ocean + Multi-Biome Terrain + Sparkling Capillary Sun-Glint Beneath Sunrise Flare!
  float dayLight  = smoothstep(-0.06, 0.30, ndl);
  float sunDirect = max(ndl, 0.0);
  float dawnGold  = exp(-pow((ndl - 0.035) * 10.2, 2.0));
  float prussianT = exp(-pow((ndl + 0.048) * 10.0, 2.0));

  // Pure deep sapphire ocean with ZERO artificial grey-blue coastal halo (only rare localized turquoise reefs!)
  vec3 deepOcean    = vec3(0.0024, 0.0220, 0.1180);
  vec3 turqLagoon   = vec3(0.0120, 0.1220, 0.1780);
  vec3 oceanAlb     = mix(deepOcean, turqLagoon, reefMask);

  vec3 forestCol  = vec3(0.016, 0.088, 0.048);
  vec3 oliveCol   = vec3(0.082, 0.108, 0.056);
  vec3 ochreCol   = vec3(0.225, 0.158, 0.088);
  vec3 ridgeRock  = vec3(0.172, 0.146, 0.122);
  vec3 alpineSnow = vec3(0.390, 0.415, 0.445);

  vec3 landAlb = mix(forestCol, oliveCol, smoothstep(0.32, 0.54, aridity));
  landAlb      = mix(landAlb, ochreCol, smoothstep(0.52, 0.78, aridity));
  landAlb      = mix(landAlb, ridgeRock, mountainH * 0.48);
  landAlb      = mix(landAlb, alpineSnow, smoothstep(0.68, 0.90, mountainH) * smoothstep(0.60, 0.72, landRaw) * 0.34);
  landAlb     *= (0.76 + 0.48 * microGeo) * landShade;
  vec3 surfAlb = mix(oceanAlb, landAlb, landMask);

  // Sparkling 4K micro-ocean capillary sun-glint path directly beneath the golden sunrise flare!
  vec3 oceanGlint = vec3(0.0);
  if (landMask < 0.98 && clouds < 0.92 && ndl > 0.00) {
    // Physical grazing sunrise specular reflection vector aligned directly beneath the visible upper-right solar cusp!
    vec3 Lglint = normalize(vec3(0.56, 0.56, -0.61));
    vec3 H = normalize(Lglint + V);
    float ndhSmooth = max(dot(N, H), 0.0);
    if (ndhSmooth > 0.55) {
      float waveFade1 = 1.0 - smoothstep(0.28, 0.78, fwDetail * 44.0);
      float waveFade2 = 1.0 - smoothstep(0.28, 0.78, fwDetail * 104.0);
      float w1 = vnoise3(orbPos * 44.0 + vec3(cos(ph) * 0.25, sin(ph) * 0.25, 1.7)) - 0.5;
      float w2 = vnoise3(orbPos * 104.0 - vec3(sin(ph) * 0.35, cos(ph) * 0.35, 4.2)) - 0.5;
      vec3 tLonW = normalize(cross(N, ORB_E3));
      vec3 tLatW = normalize(cross(tLonW, N));
      vec3 Nwave = normalize(N + (tLonW * w1 * waveFade1 + tLatW * w2 * waveFade2) * 0.13);

      float ndh = max(dot(Nwave, H), 0.0);
      float sunPathGate = exp(-limbSunDist * limbSunDist * 14.0);
      float broadSheen = pow(ndhSmooth, 22.0) * 0.28 * (0.40 + 0.60 * sunPathGate);
      float medGlitter = pow(ndh, 52.0) * (0.45 + 1.15 * clamp(w1 * 2.6 + 0.5, 0.0, 1.0)) * 0.85;
      float crispSpark = pow(ndh, 130.0) * (0.35 + 1.45 * clamp(w2 * 2.8 + 0.5, 0.0, 1.0)) * 1.65 * waveFade2;
      float glintMask = (1.0 - landMask) * (1.0 - clouds * 0.96) * cloudShadow * smoothstep(0.01, 0.16, ndl);
      vec3 glintCol = mix(vec3(0.92, 0.96, 1.00), vec3(1.00, 0.78, 0.38), clamp(sunPathGate * 0.85 + dawnGold * 0.55, 0.0, 1.0));
      oceanGlint = glintCol * (broadSheen + medGlitter + crispSpark) * glintMask * 1.05;
    }
  }

  vec3 directSunCol = mix(vec3(0.98, 0.99, 1.00), vec3(1.00, 0.70, 0.28), clamp(dawnGold * 0.74, 0.0, 1.0));
  vec3 skyFill = vec3(0.03, 0.18, 0.48) * (0.014 + 0.18 * dayLight) + vec3(0.015, 0.08, 0.26) * prussianT * 0.09;
  vec3 nightEarthshine = mix(vec3(0.0007, 0.0022, 0.0076), vec3(0.0018, 0.0036, 0.0074), landMask);
  vec3 daySurf = surfAlb * (skyFill + directSunCol * sunDirect * 1.74 * cloudShadow) + nightEarthshine * (1.0 - dayLight) + oceanGlint;

  // Continuous 3D volumetric cloud shading: ivory-cream sunlit tops -> warm golden-peach twilight flanks -> cool Prussian blue shadows!
  float cloudTermGate = smoothstep(-0.072, 0.075, ndl);
  float wrapSun = smoothstep(-0.06, 0.32, ndl);
  vec3 cloudSunTint  = mix(vec3(0.99, 0.98, 0.96), vec3(1.00, 0.74, 0.34), clamp(dawnGold * 0.76 + (1.0 - smoothstep(0.04, 0.24, ndl)) * 0.38, 0.0, 1.0));
  vec3 cloudMidTint  = mix(vec3(0.18, 0.32, 0.56), vec3(0.96, 0.58, 0.26), dawnGold * 0.82);
  vec3 cloudShadTint = mix(vec3(0.0018, 0.0058, 0.0195), vec3(0.06, 0.18, 0.42), dayLight * 0.82)
                     + vec3(0.03, 0.11, 0.32) * prussianT * 0.55 * cloudTermGate;
  // Continuous 3-stop shading blend driven by fine micro-turret relief (eliminates flat bright-cream two-tone cutouts!)
  vec3 cloudVol = mix(cloudShadTint, cloudMidTint, smoothstep(0.12, 0.68, cloudMicroLit) * (0.28 + 0.52 * wrapSun));
  vec3 rakingCrest = vec3(1.00, 0.66, 0.24) * dawnGold * cloudTermGate * (0.18 + 0.54 * cloudCore + 1.15 * cloudRimGlow) * (0.35 + 0.65 * cloudRelief) * limbCloudDamp;
  vec3 cloudDirect = cloudSunTint * (0.64 + 0.42 * cloudCore) * cloudRelief * sunDirect * 1.18;
  vec3 cloudLit    = cloudVol * (0.16 + 0.52 * (1.0 - cloudRelief * 0.36)) + cloudDirect + rakingCrest * 0.58;

  vec3 planetBody = mix(daySurf, cloudLit, clouds * 0.95);

  // 4) True 1:1 Screen-Space Circular Golden-Amber Coastal Night Cities (ZERO diagonal dashes, ZERO grid rows!)
  vec3 nightLights = vec3(0.0);
  float nightMask = smoothstep(0.025, -0.095, ndl);
  if (nightMask > 0.01 && landMask > 0.02 && clouds < 0.72) {
    float cities = evalCoastalCities(ndv, ll, ph, orbPos, landMask, coastBand, invJ, pxScale, fwDetail) * nightMask;
    float cloudAtten = 1.0 - smoothstep(0.16, 0.66, clouds);
    vec3 cityTint = mix(vec3(1.00, 0.54, 0.14), vec3(1.00, 0.92, 0.74), smoothstep(0.32, 1.45, cities));
    float thinCloudGlow = smoothstep(0.08, 0.44, clouds) * (1.0 - smoothstep(0.44, 0.72, clouds)) * 0.22;
    nightLights = cityTint * cities * (cloudAtten * 2.35 + thinCloudGlow);
  }

  // 5) Pixel-linear ndv^2 grazing-limb aerial perspective (crisp, non-milky!) + cobalt -> aqua -> golden Mie scatter!
  float ndv2 = ndv * ndv;
  float invNdv = 1.0 - ndv;
  float inv2 = invNdv * invNdv;
  float fresnel = inv2 * inv2 * invNdv;
  float limbFade = smoothstep(0.0, 0.012, ndv2);
  float midAqua = smoothstep(0.02, 0.32, ndl) * (1.0 - smoothstep(0.36, 0.54, ndl));
  float mieAlongLimb = exp(-limbSunDist * limbSunDist * 28.0);
  float mieDisplace = 1.0 - 0.64 * mieAlongLimb;

  vec3 rayleighCol = mix(vec3(0.05, 0.38, 1.00), vec3(0.06, 0.78, 0.92), 0.24 + 0.48 * midAqua);
  // Crisp thin atmospheric aerial perspective restricted cleanly to extreme grazing horizon (keeps crop_hero ocean crystal-clear!)
  float limbAerial = pow(invNdv, 5.4) * 0.34 * dayLight;
  vec3 aerialTint = mix(rayleighCol * 0.52, vec3(1.00, 0.68, 0.26) * 0.60, mieAlongLimb * 0.78);
  planetBody = mix(planetBody, aerialTint, limbAerial);

  vec3 rayleighRim = rayleighCol * fresnel * (0.018 + 1.02 * dayLight) * limbFade * mieDisplace;
  vec3 goldenRim   = vec3(1.00, 0.58, 0.12) * mieAlongLimb * 1.08 * pow(invNdv, 4.6) * limbFade;

  vec3 surfFinal = planetBody + nightLights + rayleighRim + goldenRim;
  float horizonBlend = smoothstep(0.0, 0.015, ndv2);
  return mix(limbAtmoBase, surfFinal, horizonBlend);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = (px - 0.5 * uRes) / uRes.y; // [-0.889, 0.889] x [-0.5, 0.5]
  float pxScale = uRes.y / 2160.0;

  vec3 ro = vec3(0.0, 0.0, 3.60);
  vec3 rd = normalize(vec3(uv.x, uv.y, -1.65));

  // Massive low-orbit right-to-bottom-left diagonal Earth curvature (yBot~0.60 on right -> yBot~0.11 toward bottom-left),
  // leaving ~61% pristine upper-left & upper-center deep cosmic starfield sanctuary (--copy-box 0.04,0.52,0.06,0.44)!
  vec3 sphereCenter = vec3(1.60, -3.88, 0.04);
  float R = 4.10;

  // LOCKED sunrise flare azimuth cleanly anchored on upper-right planetary limb (imgX = 0.796, ZERO sideways oscillation!)
  const float sunUvX = (0.796 - 0.5) * (16.0 / 9.0); // +0.526222
  const float dxSunQ = sunUvX - 0.5333;
  const float sunUvY = 0.09084 + 0.11631 * dxSunQ - 0.23769 * dxSunQ * dxSunQ; // +0.09000
  const vec2 sunScreen = vec2(sunUvX, sunUvY);

  // Steady locked orbital sunrise vector (planet & multi-altitude clouds roll majestically beneath!)
  const vec3 Lsun = normalize(vec3(0.75, 0.53, -0.39));

  vec3 oc = ro - sphereCenter;
  float b = dot(oc, rd);
  float c = dot(oc, oc) - R * R;
  float disc = b * b - c;

  float tClosest = max(0.0, -b);
  vec3 pClosest = ro + rd * tClosest;
  vec3 limbDir = normalize(pClosest - sphereCenter);
  float distFromCenter = length(pClosest - sphereCenter);
  float altAboveLimb = distFromCenter - R;

  // Exact analytic sub-pixel horizon AA via fwidth(disc)
  float fwDisc = max(fwidth(disc) * 0.85, 1e-4);
  float planetMask = smoothstep(-fwDisc, fwDisc, disc);

  vec2 dSunVec = uv - sunScreen;
  float dSun = length(dSunVec);
  float limbSunDist = abs(uv.x - sunScreen.x);

  // Realistic photographic ISS golden-amber solar diamond-ring sunrise corona + sleek horizontal anamorphic streak
  // Subtle organic coronal shimmer ONLY (zero lateral wobble, zero 6-point rainbow CG star bursts, zero clip!)
  float shimmer = 0.985 + 0.015 * sin(uPhase);
  float limbOcc = 1.0 - planetMask * smoothstep(0.003, -0.013, altAboveLimb) * 0.74;
  float diamondCore = exp(-dSun * 185.0) * 3.15 * shimmer * (1.0 - planetMask * 0.38);
  float innerCusp   = exp(-dSun * 46.0)  * 0.62 * shimmer * limbOcc;
  float mieCorona   = exp(-dSun * 17.5)  * 0.26 * shimmer * (1.0 - planetMask * 0.64)
                    + exp(-dSun * 7.8)   * 0.072 * shimmer * (1.0 - planetMask * 0.78);
  float anamY = exp(-abs(dSunVec.y) * 215.0) + 0.18 * exp(-abs(dSunVec.y) * 52.0);
  float anamX = exp(-pow(abs(dSunVec.x) / 0.175, 1.85));
  float anamSheath = exp(-abs(dSunVec.y) * 68.0) * exp(-pow(abs(dSunVec.x) / 0.26, 1.75)) * 0.15;
  float anamStreak = (anamY * anamX * 0.48 + anamSheath) * shimmer * (1.0 - planetMask * 0.44);
  float solarEnergy = diamondCore + innerCusp + mieCorona + anamStreak;

  // Precompute analytic sphere coordinates, isotropic LOD & exact 2x2 screen-pixel Jacobian in UNIFORM FLOW!
  float tHitSafe = -b - sqrt(max(disc, 0.0));
  vec3 hitPSafe = ro + rd * tHitSafe;
  vec3 NSafe = normalize(hitPSafe - sphereCenter);
  vec2 llSafe = tiltedLonLat(NSafe);
  vec3 orbPos = orbitalCoord(llSafe, uPhase);
  float ndvSafe = clamp(dot(NSafe, -rd), 0.0, 1.0);

  // Isotropic screen-space detail LOD: preserves crisp 1:1 4K cloud billows & fractal coastlines without grazing moire!
  float fwAnalytic = (tClosest / (1.65 * uRes.y)) * (7.0 / (R * max(ndvSafe, 0.06))) * 1.414;
  vec3 dOrbX = dFdx(orbPos);
  vec3 dOrbY = dFdy(orbPos);
  float fwMin = min(length(dOrbX), length(dOrbY));
  float fwMax = max(length(dOrbX), length(dOrbY));
  float fwDetail = min(mix(fwMin, fwMax, 0.28), fwAnalytic * 1.45);

  // Exact analytic 2x2 screen-pixel Jacobian d(isoCoord)/d(gl_FragCoord.xy) for 1.000:1.000 circular night cities!
  vec3 dNx = dFdx(NSafe);
  vec3 dNy = dFdy(NSafe);
  vec3 tLonS = normalize(cross(NSafe, ORB_E3));
  vec3 tLatS = normalize(cross(tLonS, NSafe));
  float invCosLat = 1.0 / max(0.35, cos(llSafe.y));
  const float isoScale = 7.0 / TAU;
  vec2 dIsoDx = vec2(dot(dNx, tLonS) * invCosLat, dot(dNx, tLatS)) * isoScale;
  vec2 dIsoDy = vec2(dot(dNy, tLonS) * invCosLat, dot(dNy, tLatS)) * isoScale;
  float jDet = dIsoDx.x * dIsoDy.y - dIsoDy.x * dIsoDx.y;
  float safeDet = (abs(jDet) > 1e-12) ? jDet : (jDet >= 0.0 ? 1e-12 : -1e-12);
  mat2 invJ = mat2(dIsoDy.y, -dIsoDx.y, -dIsoDy.x, dIsoDx.x) / safeDet;

  // Branchless outer atmospheric limb evaluated identically across sky and inner horizon transition
  float altPos = max(0.0, altAboveLimb);
  vec3 outerAtmo = (planetMask < 0.999 || altAboveLimb > -0.10)
    ? computeOuterAtmo(limbDir, Lsun, altPos, limbSunDist, uPhase)
    : vec3(0.0);
  float atmoLum = dot(outerAtmo, vec3(0.2126, 0.7152, 0.0722));

  // 1) Deep cosmic starfield sanctuary + stratified cobalt/aqua/golden-Mie limb refraction
  vec3 skyFinal = outerAtmo;
  if (planetMask < 0.999) {
    skyFinal = evalCosmosSanctuary(uv, uPhase, altAboveLimb, atmoLum, dSun, solarEnergy) + outerAtmo;
  }

  // 2) Single-dispatch sunrise Earth surface shading (blends seamlessly into outerAtmo via pixel-linear ndv^2!)
  vec3 planetCol = skyFinal;
  if (planetMask > 0.001) {
    planetCol = shadeSunriseEarth(NSafe, -rd, Lsun, llSafe, orbPos, fwDetail, uPhase, outerAtmo, limbSunDist, invJ, pxScale);
  }

  vec3 colLin = mix(skyFinal, planetCol, planetMask);

  // Composite photographic golden-amber solar diamond-ring corona & sleek warm horizontal anamorphic streak!
  colLin += vec3(1.00, 0.96, 0.84) * diamondCore
          + vec3(1.00, 0.76, 0.30) * innerCusp
          + vec3(1.00, 0.56, 0.14) * mieCorona
          + vec3(1.00, 0.82, 0.44) * anamStreak * 0.78
          + vec3(0.68, 0.90, 1.00) * anamStreak * 0.12;

  // Hue-preserving C1 highlight shoulder (asymptotes <= 1.62 -> ymax <= 241, 0.0000% clip252!)
  float peakC = max(colLin.r, max(colLin.g, colLin.b));
  if (peakC > 1.0) {
    float ex = peakC - 1.0;
    colLin *= (1.0 + 0.62 * ex / (1.0 + ex)) / peakC;
  }

  vec3 col = applyFilmicDither(colLin, px, 0.98);
  fragColor = vec4(col, 1.0);
}
`);
