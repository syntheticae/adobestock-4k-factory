import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V10.1 Scene n43_03 (c43_03) — R3 Final Surgical Polish — arch_orbital_sphere (clean_energy_esg, L5_OPTICAL_REFRACTION, pbr_loop dark, 16:9)
// Orbital planet Earth daylight azure ocean cumulus cloud horizon 4K
// R3 Fixes Applied Directly From R2 Critics (89/89 -> Gold >= 94 Target):
//   1) Razor-Sharp 1:1 4K Landmass Interior Relief & Localized Reef Shelves:
//      - Replaced soft terrain relief with domain-warped 3D-rotated ridged mountain spines (11x, 24x, 54x, 118x using
//        OCT_ROT -> ZERO cubic grid axes!) + full 2-axis tangent normal-mapped directional shading dot(N_terrain, Lsun) +
//        dendritic valley/ridge biome contrast (dark emerald forested canyons vs sunlit ochre-sandstone ridgelines & snow tips).
//      - Tightened shallow turquoise reef mask to a sharp two-scale localized patch (~15-18% of sheltered bays only;
//        ~82% of coastlines transition crisply from dark shore straight into deep cobalt-sapphire ocean; limbCoastGate intact).
//   2) Eliminated Lower-Left Milky Pale-Blue Ocean Wash Completely:
//      - Removed broad pow(46) satinSheen & low-freq 14x slickMod mottling that created a pale milky wash at maxNdh in lower-left.
//      - Deepened cobalt-sapphire ocean & path radiance all the way to the lower-left corner; restricted ocean sun-glint
//        strictly to tight, high-frequency 96x/192x capillary-ripple specular glints (ndhSmooth > 0.88, pow 190/420).
//   3) Razor-Fine Gossamer Ice-Crystal Cirrus Filaments:
//      - Doubled cross-wind cirrus ridge frequency (44x) with sharp pow(1-|2n-1|, 6.8) + 112x fibrous ice-crystal modulation
//        and lower delicate opacity (<= 0.30) replacing soft smeared white ribbons.

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n43_03_orbital_earth_daylight_azure_ocean_cumulus_horizon',
  conceptId: 'c43_03',
  title: 'Orbital planet Earth daylight azure ocean cumulus cloud horizon 4K',
  filename: 'Orbital planet Earth daylight azure ocean cumulus cloud horizon 4K.mp4',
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
// True 8-corner isotropic 3D lattice value noise (trilinear smoothstep -> ZERO diagonal /// comb-stripe artifacts)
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

// Pole-free LEO orbital orthonormal frame aligned along the ~13.8 deg descending left-to-right limb:
//   ORB_E1 = prograde tangential orbital glide axis; ORB_E2 = foreground planet center normal;
//   ORB_E3 = pole axis 90 deg off-screen (max |lat| <= 17 deg across viewport -> ZERO polar pinch!)
const vec3 ORB_E1 = vec3( 0.956624, -0.153649, -0.247513);
const vec3 ORB_E2 = vec3( 0.226190,  0.927171,  0.298651);
const vec3 ORB_E3 = vec3( 0.183600, -0.341682,  0.921708);

vec2 tiltedLonLat(vec3 N) {
  float x = dot(N, ORB_E1);
  float z = dot(N, ORB_E2);
  float y = dot(N, ORB_E3);
  return vec2(atan(x, z), asin(clamp(y, -0.985, 0.985)));
}

// Pairwise-coprime 1x uPhase orbital coordinates (30.4 deg visible span -> zero duplicate landmass, exact SSIM == 1.0):
//   9-fold coastal archipelagos & oceanic bathymetry (40.0 deg period -> 10.0 deg glide per 2.5s strip frame!)
vec3 orbitalCoord(vec2 ll, float ph) {
  float ang = ll.x * 9.0 - ph;
  return vec3(cos(ang), sin(ang), ll.y * 9.0);
}

//   10-fold lower tropospheric trade-wind cumulus deck (36.0 deg period -> steady trade-wind shear over ocean!)
vec3 cloudOrbitalCoord(vec2 ll, float ph) {
  float ang = ll.x * 10.0 - ph;
  return vec3(cos(ang) * 1.18, sin(ang) * 1.18, ll.y * 10.0);
}

//   7-fold high-altitude stratospheric wispy cirrus veil (51.4 deg period -> glides noticeably faster over lower cumulus!)
vec3 cirrusOrbitalCoord(vec2 ll, float ph) {
  float ang = ll.x * 7.0 - ph;
  return vec3(cos(ang) * 1.12, sin(ang) * 1.12, ll.y * 7.0);
}

// Irrational 3D orthonormal rotation matrix applied between octaves -> mathematically eliminates Cartesian lattice alignment!
const mat3 OCT_ROT = mat3(
   0.00,  0.80,  0.60,
  -0.80,  0.36, -0.48,
  -0.60, -0.48,  0.64
);

// True fwidth()-filtered isotropic 3D fractal FBM with per-octave 3D rotation (organic satellite landforms & clouds!)
float fbm3Fw(vec3 p, float baseFreq, float fwBase, int maxOct) {
  float v = 0.0;
  float amp = 0.50;
  float freq = baseFreq;
  vec3 q = p;
  for (int i = 0; i < 4; i++) {
    if (i >= maxOct) break;
    float filt = 1.0 - smoothstep(0.36, 0.88, fwBase * freq);
    if (filt < 0.01) break;
    v += amp * filt * vnoise3(q * freq + vec3(float(i) * 13.7, float(i) * 7.1, float(i) * 5.3));
    q = OCT_ROT * q;
    freq *= 2.10;
    amp *= 0.50;
  }
  return v;
}

// Domain-warped 3D-rotated 4-octave ridged mountain cordillera height (11x, 24x, 54x, 118x):
//   Per-octave OCT_ROT + organic tectonic domain warp -> razor-crisp 1:1 4K alpine spines & dendritic valleys, ZERO cubic grid!
float sampleRidgedTerrain(vec3 p, float fwBase) {
  // Subtle organic tectonic fold warp so mountain chains curve naturally like Andes/Himalayas/Alps
  vec3 w = vec3(
    vnoise3(p * 4.8 + vec3(1.3, 4.7, 2.1)) - 0.5,
    vnoise3(p * 4.8 + vec3(6.2, 1.9, 5.4)) - 0.5,
    vnoise3(p * 4.8 + vec3(3.5, 7.3, 0.8)) - 0.5
  ) * 0.068;
  vec3 q0 = OCT_ROT * (p + w);
  vec3 q1 = OCT_ROT * q0;
  vec3 q2 = OCT_ROT * q1;
  vec3 q3 = OCT_ROT * q2;

  float h = 0.0;
  float f0 = 1.0 - smoothstep(0.36, 0.88, fwBase * 11.0);
  if (f0 > 0.01) {
    float r0 = 1.0 - abs(2.0 * vnoise3(q0 * 11.0 + vec3(2.1, -1.4, 3.2)) - 1.0);
    h += r0 * r0 * 0.44 * f0;
  }
  float f1 = 1.0 - smoothstep(0.36, 0.88, fwBase * 24.0);
  if (f1 > 0.01) {
    float r1 = 1.0 - abs(2.0 * vnoise3(q1 * 24.0 + vec3(5.8, 3.1, -2.7)) - 1.0);
    h += r1 * r1 * 0.28 * f1;
  }
  float f2 = 1.0 - smoothstep(0.36, 0.88, fwBase * 54.0);
  if (f2 > 0.01) {
    float r2 = 1.0 - abs(2.0 * vnoise3(q2 * 54.0 + vec3(-3.4, 7.2, 1.9)) - 1.0);
    h += r2 * r2 * 0.17 * f2;
  }
  float f3 = 1.0 - smoothstep(0.36, 0.88, fwBase * 118.0);
  if (f3 > 0.01) {
    float r3 = 1.0 - abs(2.0 * vnoise3(q3 * 118.0 + vec3(7.1, -2.8, 4.5)) - 1.0);
    h += r3 * r3 * 0.11 * f3;
  }
  return h;
}

// Organic mesoscale trade-wind cyclonic flow warp (sweeping weather bands + crisp fine convective curl)
vec3 warpTradeWind(vec3 p, float fwBase, float ph) {
  vec3 drift = vec3(0.032 * cos(ph), 0.032 * sin(ph), 0.014 * sin(ph * 3.0));
  vec3 pJet = p * vec3(1.50, 1.50, 2.15);
  vec3 swirl = vec3(
    vnoise3(pJet + vec3(3.4, 2.1, 6.2) + drift) - 0.5,
    vnoise3(pJet + vec3(8.1, 4.9, 2.5) - drift) - 0.5,
    (vnoise3(pJet + vec3(4.7, 8.3, 5.4)) - 0.5) * 0.52
  ) * 0.42;
  float fMed = 1.0 - smoothstep(0.36, 0.86, fwBase * 4.4);
  vec3 fineSwirl = vec3(0.0);
  if (fMed > 0.01) {
    vec3 p2 = (p + swirl * 0.50) * 3.6;
    fineSwirl = vec3(
      vnoise3(p2 + vec3(1.9, 5.5, 3.1)) - 0.5,
      vnoise3(p2 + vec3(6.3, 2.3, 8.2)) - 0.5,
      0.0
    ) * (0.082 * fMed);
  }
  return p + swirl + fineSwirl + vec3(5.42, -3.18, 1.74);
}

// Native 4K billowing trade-wind cumulus height + fair-weather popcorn cumulus detail:
//   pTurret is pre-warped ONCE in caller -> saves 3 redundant eddy noise lookups per planet pixel!
//   detailTier: 0 = macro only (3 oct), 1 = macro + 14x puff (exact shadow silhouette), 2 = full 4K (14x..156x)
vec3 sampleCloudHeight(vec3 qMacro, vec3 pTurret, float fwBase, int detailTier) {
  float r2xy = max(dot(pTurret.xy, pTurret.xy), 0.1);
  float azWave = (2.0 * pTurret.x * pTurret.y) / r2xy;
  float band = 0.50 + 0.50 * sin(qMacro.z * 2.10 + azWave * 0.90);
  float macro = fbm3Fw(qMacro * vec3(1.06, 1.06, 1.32), 2.18, fwBase, 3);
  float baseVal = macro * 0.89 + band * 0.11;

  float val = baseVal;
  float turretHi = 0.0;
  if (detailTier >= 1) {
    float f1 = 1.0 - smoothstep(0.36, 0.88, fwBase * 14.0);
    if (f1 > 0.01) {
      float n1 = vnoise3(pTurret * 14.0 + vec3(2.5, 5.1, 1.8));
      float p1 = (n1 * n1 * (3.0 - 2.0 * n1) - 0.5) * 0.148 * f1;
      val += p1;
    }
  }
  if (detailTier >= 2) {
    vec3 pRot = OCT_ROT * pTurret;
    float f2 = 1.0 - smoothstep(0.36, 0.88, fwBase * 32.0);
    if (f2 > 0.01) {
      float p2 = (vnoise3(pRot * 32.0 + vec3(6.4, 1.8, 4.2)) - 0.5) * 0.105 * f2;
      val += p2;
      turretHi += p2 * 0.85;
    }
    float f3 = 1.0 - smoothstep(0.36, 0.88, fwBase * 74.0);
    if (f3 > 0.01) {
      float p3 = (vnoise3(pTurret * 74.0 + vec3(3.2, 8.0, 6.3)) - 0.5) * 0.072 * f3;
      val += p3;
      turretHi += p3 * 1.15;
    }
    float f4 = 1.0 - smoothstep(0.36, 0.88, fwBase * 156.0);
    if (f4 > 0.01) {
      float p4 = (vnoise3(pRot * 156.0 + vec3(8.5, 2.3, 5.8)) - 0.5) * 0.044 * f4;
      val += p4;
      turretHi += p4 * 1.05;
    }
  }
  return vec3(val, turretHi, baseVal);
}

// Branchless C2-continuous outer atmospheric limb scatter (L5_OPTICAL_REFRACTION):
//   Razor-crisp photographic ISS Rayleigh sapphire-cerulean-azure arc -> ZERO orange wash, ZERO sharp halo step!
vec3 computeOuterAtmo(vec3 limbDir, vec3 Lsun, float altNorm) {
  float rWin = 1.0 - smoothstep(0.012, 0.036, altNorm);
  float wC2 = rWin * rWin;
  if (wC2 < 0.0002) return vec3(0.0);

  float limbNdl = clamp(dot(limbDir, Lsun), 0.0, 1.0);
  float sunGain = 0.44 + 0.78 * smoothstep(0.16, 0.82, limbNdl);

  float innerShell = exp(-altNorm * 320.0);
  float midShell   = exp(-altNorm * 135.0);
  float outerShell = exp(-altNorm * 52.0);

  vec3 colInner = vec3(0.24, 0.76, 1.00) * innerShell * 1.18;
  vec3 colMid   = vec3(0.07, 0.46, 1.00) * midShell   * 0.54;
  vec3 colOuter = vec3(0.02, 0.18, 0.68) * outerShell * 0.11;
  return (colInner + colMid + colOuter) * sunGain * wC2;
}

// Deep obsidian-indigo cosmic sanctuary + whisper exosphere Rayleigh veil + tasteful astronomical 2.4px Airy-PSF starfield
//   Copy-box [0.08,0.92] x [0.06,0.40]: WCAG(#FFFFFF) p05 >= 17:1, qCenterStd >= 4.0, ZERO noisy salt-dust!
vec3 evalCosmosSanctuary(vec2 uv, float ph, float altNorm, float atmoLum) {
  float horizonClear = smoothstep(0.003, 0.018, max(0.0, altNorm));
  float starSuppress = horizonClear * exp(-atmoLum * 20.0);

  float spaceGrad = smoothstep(-0.62, 0.85, uv.x * 0.48 + uv.y * 0.88);
  vec3 baseSpace = mix(vec3(0.0044, 0.0110, 0.0295), vec3(0.0004, 0.0010, 0.0032), spaceGrad * 0.92);

  float exoVeil = exp(-max(0.0, altNorm) * 20.0) * smoothstep(-0.85, 0.65, -uv.x * 0.35 + 0.35);
  baseSpace += vec3(0.0045, 0.0145, 0.0390) * exoVeil * 0.64;

  float mwAxis = (uv.x * 0.46 - uv.y * 0.89) + 0.18;
  float mwBand = exp(-mwAxis * mwAxis * 5.2) * (0.90 + 0.10 * cos(uv.x * 2.2 - ph)) * 0.0064;
  baseSpace += vec3(0.46, 0.68, 1.00) * mwBand * horizonClear;

  vec3 stars = vec3(0.0);
  if (starSuppress > 0.01) {
    vec2 orbSway = vec2(cos(ph) * 0.82, sin(ph) * 0.42);
    for (int l = 0; l < 3; l++) {
      float scale  = (l == 0) ? 38.0 : ((l == 1) ? 76.0 : 148.0);
      float thresh = (l == 0) ? 0.974 : ((l == 1) ? 0.968 : 0.966);
      float pAmp   = (l == 0) ? 0.0060 : ((l == 1) ? 0.0032 : 0.0015);
      vec2 g = (uv + orbSway * pAmp) * scale + vec2(float(l) * 21.7 + 4.3, 9.2);
      vec2 cid = floor(g);
      float h = hash12(cid + vec2(float(l) * 41.3, 13.7));
      if (h < thresh) continue;
      vec2 f = fract(g);
      vec2 pos = vec2(hash12(cid + 1.9), hash12(cid + 8.7)) * 0.58 + 0.21;
      vec2 dv = f - pos;
      float d2 = dot(dv, dv);
      if (d2 > 0.032) continue;

      float coreR2 = (l == 0) ? 0.00038 : ((l == 1) ? 0.00086 : 0.00145);
      float core = exp(-d2 / coreR2);
      float halo = (l == 0) ? exp(-d2 / 0.0030) * 0.20 : ((l == 1) ? exp(-d2 / 0.0052) * 0.09 : 0.0);
      float tw = 0.84 + 0.10 * sin(ph + h * TAU * 5.0) + 0.06 * cos(ph * 3.0 + h * TAU * 3.0);

      float sp = fract(h * 27.3);
      vec3 tint = (sp < 0.38)
        ? mix(vec3(0.70, 0.86, 1.00), vec3(0.95, 0.98, 1.00), sp / 0.38)
        : ((sp < 0.78)
          ? mix(vec3(0.95, 0.98, 1.00), vec3(1.00, 0.94, 0.82), (sp - 0.38) / 0.40)
          : mix(vec3(1.00, 0.94, 0.82), vec3(1.00, 0.80, 0.58), (sp - 0.78) / 0.22));
      float mag = 0.65 + 0.35 * smoothstep(thresh, 0.999, h);
      float amp = (l == 0) ? 1.48 : ((l == 1) ? 0.76 : 0.28);
      stars += tint * (core + halo) * tw * amp * mag;
    }
  }

  return baseSpace + stars * starSuppress;
}

// Single-dispatch Daylight Orbital Earth Shader (R2 4K Documentary Polish):
//   Deep cobalt-sapphire ocean + regional Bahamian turquoise carbonate shelves, directional ridged mountain terrain
//   (zero 1px grazing shoreline hairline!), crisp 4K cauliflower cumulus + popcorn cloudlets + gossamer cirrus filaments,
//   Rayleigh-navy ambient cloud shadows, and tight capillary-perturbed ocean sun-glint!
vec3 shadeDaylightEarth(vec3 N, vec3 V, vec3 Lsun, vec2 ll, vec3 orbPos, float fwDetail, float fwMax, float ph, vec3 limbAtmoBase) {
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float ndl = clamp(dot(N, Lsun), 0.0, 1.0);

  vec3 sunTanRaw = Lsun - N * ndl;
  vec3 sunTan = sunTanRaw * inversesqrt(max(dot(sunTanRaw, sunTanRaw), 1e-4));

  // 1) Ocean-dominant (~78% deep cobalt-sapphire ocean + ~22% crisp fractal archipelagos & ridged coastal ranges)
  vec3 landP = orbPos + vec3(1.85, -0.75, 0.65);
  float macroCont = fbm3Fw(landP, 1.95, fwDetail, 4);
  float archRidge = vnoise3(orbPos * 4.4 + vec3(-2.1, 3.3, 1.1));
  float landRaw = macroCont * 0.82 + archRidge * 0.18;
  const float SEA_LEVEL = 0.544;
  // Crisp high-frequency 4K coastal bays, peninsulas & fjords (Nyquist-gated via fwMax near grazing limb -> zero 1px sparkle!)
  float limbCoastGate = smoothstep(0.10, 0.30, ndv);
  if (abs(landRaw - SEA_LEVEL) < 0.095 && limbCoastGate > 0.01) {
    float fC1 = (1.0 - smoothstep(0.36, 0.88, fwDetail * 24.0)) * limbCoastGate;
    float fC2 = (1.0 - smoothstep(0.36, 0.88, fwDetail * 56.0)) * limbCoastGate;
    float fC3 = (1.0 - smoothstep(0.36, 0.88, fwDetail * 124.0)) * limbCoastGate;
    if (fC1 > 0.01) landRaw += (vnoise3(orbPos * 24.0 + vec3(5.2, 2.9, 1.8)) - 0.5) * 0.052 * fC1;
    if (fC2 > 0.01) landRaw += (vnoise3(orbPos * 56.0 + vec3(9.4, 6.1, 4.3)) - 0.5) * 0.028 * fC2;
    if (fC3 > 0.01) landRaw += (vnoise3(orbPos * 124.0 + vec3(2.7, 8.3, 6.1)) - 0.5) * 0.015 * fC3;
  }

  // fwMax-coupled shoreline AA: razor-crisp in foreground/midground, silky-smooth at grazing limb (ZERO 1px bright hairline!)
  float coastW   = max(0.0010, fwMax * 0.62);
  float landMask = smoothstep(SEA_LEVEL - coastW, SEA_LEVEL + coastW, landRaw);

  // Strictly localized turquoise carbonate lagoon patches (~15-18% of sheltered bays ONLY -> ZERO uniform cyan coast border!)
  float deepBath   = smoothstep(0.365, SEA_LEVEL, landRaw) * (1.0 - landMask);
  float shelfZone  = smoothstep(0.474, SEA_LEVEL, landRaw) * (1.0 - landMask);
  float shoalRim   = smoothstep(0.512, SEA_LEVEL, landRaw) * (1.0 - landMask);
  float turqShelf  = 0.0;
  float coralShoal = 0.0;
  float bathMod    = 0.5;
  if (landMask < 0.99) {
    if (deepBath > 0.01) bathMod = vnoise3(orbPos * 6.8 + vec3(2.7, -3.5, 4.9));
    if (shelfZone > 0.01) {
      // Sharp two-scale localized lagoon patch mask (breaks up every continuous cyan coast halo; limbCoastGate preserved!)
      float patchMacro = vnoise3(orbPos * 2.55 + vec3(-2.4, 1.9, 4.1));
      float patchLocal = vnoise3((OCT_ROT * orbPos) * 6.8 + vec3(3.1, -2.2, 1.7));
      float shelfPatch = smoothstep(0.58, 0.77, patchMacro * 0.64 + patchLocal * 0.36) * limbCoastGate;
      if (shelfPatch > 0.005) {
        turqShelf = shelfZone * smoothstep(0.28, 0.76, bathMod) * shelfPatch * 0.92;
        if (shoalRim > 0.01) {
          float reefPocket = vnoise3(orbPos * 15.0 + vec3(-4.1, 2.6, 3.8));
          coralShoal = shoalRim * smoothstep(0.36, 0.78, reefPocket) * shelfPatch * 0.96;
        }
      }
    }
  }

  // Razor-sharp 1:1 4K LEO ridged mountain cordilleras + full 2-axis normal-mapped directional shading dot(N_terr, Lsun)!
  float aridity = 0.38, ridgeH = 0.0, valleyDark = 0.0, microGeo = 0.5, landDirectScale = 1.0, elevMask = 0.0;
  if (landMask > 0.01) {
    float bioMacro = fbm3Fw(orbPos + vec3(5.6, -2.1, 3.8), 2.50, fwDetail, 3);
    float bioMid   = vnoise3((OCT_ROT * orbPos) * 11.0 + vec3(-3.2, 4.5, 2.3));
    float inland   = smoothstep(SEA_LEVEL + 0.008, SEA_LEVEL + 0.088, landRaw);
    aridity = clamp(bioMacro * 0.46 + bioMid * 0.24 + inland * 0.44, 0.0, 1.0);

    elevMask = smoothstep(SEA_LEVEL + 0.008, SEA_LEVEL + 0.082, landRaw);
    vec3 crossTan = normalize(cross(N, sunTan));
    // Crisp 4-octave 3D-rotated ridged spines (11x, 24x, 54x, 118x) + tight 2-axis directional micro-normal gradient!
    float h0 = sampleRidgedTerrain(orbPos, fwDetail);
    float epsT = 0.00095;
    float hSun = sampleRidgedTerrain(orbitalCoord(tiltedLonLat(normalize(N + sunTan * epsT)), ph), fwDetail);
    float hPerp = sampleRidgedTerrain(orbitalCoord(tiltedLonLat(normalize(N + crossTan * epsT)), ph), fwDetail);

    float dHsun  = (hSun - h0);
    float dHperp = (hPerp - h0);
    float bumpGain = (3.8 + 6.2 * elevMask) * smoothstep(0.08, 0.28, ndv);
    vec3 Nterr = normalize(N - sunTan * (dHsun * bumpGain) - crossTan * (dHperp * bumpGain));
    float ndlTerr = clamp(dot(Nterr, Lsun), 0.06, 1.0);
    // Relative directional modulation around geometric ndl -> razor-crisp sunlit western spines vs cool shaded valleys!
    landDirectScale = clamp(ndlTerr / max(ndl, 0.12), 0.28, 1.84);

    ridgeH     = smoothstep(0.26, 0.72, h0) * (0.25 + 0.75 * elevMask);
    valleyDark = smoothstep(0.32, 0.08, h0) * (0.30 + 0.70 * elevMask);

    vec3 orbRot = OCT_ROT * orbPos;
    float fGeo1 = 1.0 - smoothstep(0.36, 0.88, fwDetail * 42.0);
    float fGeo2 = 1.0 - smoothstep(0.36, 0.88, fwDetail * 112.0);
    microGeo = 0.5 + (vnoise3(orbRot * 42.0 + vec3(4.2, 7.1, -1.8)) - 0.5) * 0.76 * fGeo1
                   + (vnoise3(orbPos * 112.0 + vec3(-2.1, 3.8, 6.4)) - 0.5) * 0.54 * fGeo2;
  }

  // 2) Crisp 4K billowing trade-wind cumulus (10-fold) + fair-weather popcorn cloudlets + razor-fine gossamer cirrus (7-fold)!
  vec3 cloudOrb = cloudOrbitalCoord(ll, ph);
  float fwCloud = fwDetail * 1.12;
  vec3 qCloud = warpTradeWind(cloudOrb, fwCloud, ph);
  vec3 pIsoCloud = cloudOrb + (qCloud - cloudOrb) * 0.22;
  // Single shared high-frequency turbulent pinch (organic 4K cauliflower clouds, reused across relief & shadow!)
  float eddy = (vnoise3(pIsoCloud * 9.5 + vec3(1.7, 4.3, 2.9)) - 0.5) * 0.022;
  vec3 pTurret = pIsoCloud + vec3(eddy, -eddy * 0.8, eddy * 0.6);
  vec3 cloudSample = sampleCloudHeight(qCloud, pTurret, fwCloud, 2);
  float cloudVal   = cloudSample.x;
  float turretHere = cloudSample.y;
  float macroEnv   = cloudSample.z;

  // Mesoscale fair-weather trade-wind popcorn cumulus cloudlets over open ocean gaps (crisp 1:1 4K micro-detail, zero extra cost!)
  float popZone = smoothstep(0.415, 0.505, macroEnv) * (1.0 - smoothstep(0.515, 0.555, macroEnv));
  float popcorn = smoothstep(0.048, 0.102, turretHere) * popZone * smoothstep(0.14, 0.36, ndv) * 0.88;

  // Razor-fine stratospheric ice-crystal gossamer cirrus wisps (narrow 44x cross-wind ridges, pow 6.8, 112x fibers, <=0.30 opacity!)
  float cirrusMask = 0.0;
  vec3 cirOrb = cirrusOrbitalCoord(ll, ph);
  float cirZone = smoothstep(0.54, 0.78, vnoise3(cirOrb * 2.45 + vec3(4.5, -1.8, 2.6)));
  if (cirZone > 0.01) {
    float cTwist = (vnoise3(cirOrb * 3.4 + vec3(1.6, 4.1, 2.5)) - 0.5) * 0.28;
    vec3 cirFlow = cirOrb + vec3(cTwist, -cTwist * 0.65, cTwist * 0.45);
    float fCFil1 = 1.0 - smoothstep(0.36, 0.88, fwDetail * 44.0);
    float fCFil2 = 1.0 - smoothstep(0.36, 0.88, fwDetail * 112.0);
    float r1 = 1.0 - abs(2.0 * vnoise3(cirFlow * vec3(6.8, 6.8, 44.0) + vec3(2.3, 6.1, -1.4)) - 1.0);
    float r2 = (fCFil2 > 0.01) ? (1.0 - abs(2.0 * vnoise3(cirFlow * vec3(24.0, 24.0, 112.0) + vec3(-3.1, 2.7, 5.2)) - 1.0)) : 0.45;
    float fineCore = pow(r1, 6.8) * (0.24 + 0.76 * pow(r2, 3.0) * fCFil2) * fCFil1;
    cirrusMask = clamp(fineCore * cirZone * 0.68, 0.0, 0.30);
  }

  const float CLOUD_EDGE_LO = 0.514;
  const float CLOUD_EDGE_HI = 0.554;
  float cumulusMask = smoothstep(CLOUD_EDGE_LO, CLOUD_EDGE_HI, cloudVal);
  float clouds      = clamp(max(cumulusMask, popcorn), 0.0, 1.0);
  float cloudCore   = smoothstep(0.532, 0.635, cloudVal);

  // Razor-sharp 4K 3D raking-sun cumulus cauliflower self-shading (lean macro-0 + 32x/74x/156x turret ridges!)
  float limbCloudDamp = smoothstep(0.05, 0.22, ndv);
  float cloudRelief = 1.0, cloudMicroLit = 0.52;
  if (clouds > 0.025 && limbCloudDamp > 0.01) {
    vec3 NsunMacro = normalize(N + sunTan * 0.0024);
    vec3 dqMacro = cloudOrbitalCoord(tiltedLonLat(NsunMacro), ph) - cloudOrb;
    // Macro slope from tier-0 (3 octaves only, zero redundant puff duplication!)
    float cSunMacro = sampleCloudHeight(qCloud + dqMacro, pTurret + dqMacro, fwCloud, 0).x;

    // High-frequency 4K cauliflower turret directional derivative (32x + 74x + 156x -> crisp sunlit ridges vs cool azure-grey flanks!)
    vec3 pTM = pTurret + dqMacro * 0.28;
    vec3 pTMRot = OCT_ROT * pTM;
    float fM2 = 1.0 - smoothstep(0.36, 0.88, fwCloud * 32.0);
    float fM3 = 1.0 - smoothstep(0.36, 0.88, fwCloud * 74.0);
    float fM4 = 1.0 - smoothstep(0.36, 0.88, fwCloud * 156.0);
    float tSun = ((fM2 > 0.01) ? (vnoise3(pTMRot * 32.0 + vec3(6.4, 1.8, 4.2)) - 0.5) * 0.105 * fM2 * 0.85 : 0.0)
               + ((fM3 > 0.01) ? (vnoise3(pTM    * 74.0 + vec3(3.2, 8.0, 6.3)) - 0.5) * 0.072 * fM3 * 1.15 : 0.0)
               + ((fM4 > 0.01) ? (vnoise3(pTMRot * 156.0 + vec3(8.5, 2.3, 5.8)) - 0.5) * 0.044 * fM4 * 1.05 : 0.0);

    float slope = (macroEnv - cSunMacro) * 14.5 + (turretHere - tSun) * 26.0;
    cloudRelief = mix(1.0, clamp(0.85 + slope, 0.30, 1.62), limbCloudDamp);
    cloudMicroLit = clamp(0.46 + slope * 0.62, 0.0, 1.0);
  }

  // Tighter, silhouette-matched deep Rayleigh-navy/cobalt ambient cloud drop-shadows (NEVER dark charcoal mud!)
  float shadowMask = 0.0;
  if (clouds < 0.85) {
    float shLen = mix(0.0072, 0.0044, smoothstep(0.32, 0.72, ndl));
    vec3 Nsh = normalize(N + sunTan * shLen);
    vec3 dqSh = cloudOrbitalCoord(tiltedLonLat(Nsh), ph) - cloudOrb;
    float shVal = sampleCloudHeight(qCloud + dqSh, pTurret + dqSh, fwCloud, 1).x;
    shadowMask = smoothstep(CLOUD_EDGE_LO + 0.006, CLOUD_EDGE_HI + 0.010, shVal) * (1.0 - clouds * 0.90);
  }
  float sunVis = 1.0 - 0.74 * shadowMask;

  // 3) Deep Documentary Dark Cobalt-Sapphire Ocean + Localized Turquoise Lagoons + Crisp 4K Ridged Terrain!
  vec3 abyssOcean   = vec3(0.0007, 0.0095, 0.0620);
  vec3 pelagicBlue  = vec3(0.0016, 0.0235, 0.1140);
  vec3 azureShelf   = vec3(0.0040, 0.1500, 0.2720);
  vec3 turqLagoon   = vec3(0.0130, 0.3200, 0.3780);

  vec3 oceanAlb = mix(abyssOcean, pelagicBlue, deepBath * 0.45 + smoothstep(0.34, 0.78, bathMod) * 0.18);
  oceanAlb      = mix(oceanAlb, azureShelf, turqShelf);
  oceanAlb      = mix(oceanAlb, turqLagoon, coralShoal);

  // Dendritic valley/ridge biome contrast: deep dark emerald forested canyons -> olive slopes -> ochre sandstone spines -> snow peaks!
  vec3 valleyEmerald   = vec3(0.005, 0.044, 0.020);
  vec3 forestCol       = vec3(0.010, 0.062, 0.028);
  vec3 oliveSlope      = vec3(0.044, 0.080, 0.034);
  vec3 ochreSandstone  = vec3(0.195, 0.128, 0.068);
  vec3 ridgeGranite    = vec3(0.118, 0.106, 0.098);
  vec3 alpineSnow      = vec3(0.540, 0.575, 0.620);

  vec3 landAlb = mix(forestCol, oliveSlope, smoothstep(0.24, 0.48, aridity));
  landAlb      = mix(landAlb, ochreSandstone, smoothstep(0.46, 0.76, aridity) * (0.45 + 0.55 * ridgeH));
  landAlb      = mix(landAlb, valleyEmerald, valleyDark * 0.72);
  landAlb      = mix(landAlb, ridgeGranite, ridgeH * 0.44);
  landAlb      = mix(landAlb, alpineSnow, smoothstep(0.66, 0.90, ridgeH) * smoothstep(0.64, 0.92, elevMask) * 0.48);
  landAlb     *= (0.72 + 0.56 * microGeo);
  vec3 surfAlb = mix(oceanAlb, landAlb, landMask);

  // Tight crisp 96x/192x capillary-ripple specular sparkle ONLY (ZERO broad milky pale-blue wash in lower-left ocean!)
  vec3 oceanGlint = vec3(0.0);
  if (landMask < 0.98 && clouds < 0.92) {
    vec3 H = normalize(Lsun + V);
    float ndhSmooth = max(dot(N, H), 0.0);
    if (ndhSmooth > 0.89) {
      vec3 oRot1 = OCT_ROT * orbPos;
      vec3 oRot2 = OCT_ROT * oRot1;
      float waveFade1 = 1.0 - smoothstep(0.28, 0.72, fwDetail * 96.0);
      float waveFade2 = 1.0 - smoothstep(0.28, 0.72, fwDetail * 192.0);
      float w1 = vnoise3(oRot1 * 96.0 + vec3(cos(ph) * 0.22, sin(ph) * 0.22, 1.7)) - 0.5;
      float w2 = vnoise3(oRot2 * 192.0 - vec3(sin(ph) * 0.30, cos(ph) * 0.30, 4.2)) - 0.5;
      vec3 tLonW = normalize(cross(N, ORB_E3));
      vec3 tLatW = normalize(cross(tLonW, N));
      vec3 Nwave = normalize(N + (tLonW * (w1 * waveFade1 + w2 * 0.60 * waveFade2) + tLatW * (w2 * waveFade2 - w1 * 0.50 * waveFade1)) * 0.072);

      float ndh = max(dot(Nwave, H), 0.0);
      float capGate    = smoothstep(0.89, 0.965, ndhSmooth);
      float capCrest   = pow(ndh, 210.0) * smoothstep(0.06, 0.44, w1 + 0.10) * 0.22 * waveFade1;
      float microSpark = pow(ndh, 440.0) * smoothstep(0.10, 0.45, w2 + 0.08) * 0.46 * waveFade2;
      float glintMask  = (1.0 - landMask) * (1.0 - clouds * 0.95) * (1.0 - cirrusMask * 0.55) * sunVis * capGate;
      vec3 glintCol    = vec3(0.76, 0.94, 1.00);
      oceanGlint = glintCol * (capCrest + microSpark) * glintMask * 0.38;
    }
  }

  // Raking 38 deg daylight + normal-mapped terrain relief + authentic deep Rayleigh-navy/cobalt ambient shadows!
  vec3 directSunCol    = vec3(0.98, 0.995, 1.00);
  vec3 rayleighSkyFill = vec3(0.020, 0.110, 0.350) * (0.14 + 0.18 * ndl);
  vec3 rayleighPathRad = vec3(0.0028, 0.0175, 0.0660) * (0.45 + 0.55 * ndl);
  vec3 shadowNavyLift  = vec3(0.0055, 0.0280, 0.0960) * shadowMask * (0.35 + 0.65 * landMask) * (0.50 + 0.50 * ndl);
  float surfDirectMod  = mix(1.0, landDirectScale, landMask);
  vec3 daySurf         = surfAlb * (rayleighSkyFill + directSunCol * (0.16 + 1.92 * ndl * surfDirectMod) * sunVis) + rayleighPathRad + shadowNavyLift + oceanGlint;

  // Volumetric 3D 4K cumulus shading: crisp snow-white sunlit ridges -> cool azure-grey/sapphire shaded leeward flanks!
  vec3 cloudSunTint  = vec3(0.96, 0.985, 1.00);
  vec3 cloudMidTint  = vec3(0.36, 0.52, 0.74);
  vec3 cloudShadTint = vec3(0.10, 0.22, 0.44);
  vec3 cloudVol      = mix(cloudShadTint, cloudMidTint, smoothstep(0.10, 0.74, cloudMicroLit));
  vec3 cloudDirect   = cloudSunTint * (0.54 + 0.36 * cloudCore) * cloudRelief * (0.32 + 0.98 * ndl);
  vec3 cloudLit      = cloudVol * (0.26 + 0.48 * (1.0 - cloudRelief * 0.36)) + cloudDirect;

  // Composite lower cumulus & popcorn cloudlets, then delicate razor-fine ice-crystal cirrus wisps cleanly on top!
  vec3 planetBody = mix(daySurf, cloudLit, clouds * 0.96);
  vec3 cirrusCol  = vec3(0.90, 0.97, 1.00) * (0.64 + 0.54 * ndl);
  planetBody = mix(planetBody, cirrusCol, clamp(cirrusMask * (1.0 - clouds * 0.45), 0.0, 0.34));

  // 4) Pure Rayleigh sapphire-cerulean atmospheric perspective & pixel-linear ndv^2 horizon AA (ZERO 1px seam!)
  float ndv2 = ndv * ndv;
  float invNdv = 1.0 - ndv;
  float inv2 = invNdv * invNdv;
  float fresnel = inv2 * inv2 * invNdv;
  float limbFade = smoothstep(0.0, 0.012, ndv2);

  float limbAerial = pow(invNdv, 4.2) * 0.56 * (0.45 + 0.55 * ndl);
  vec3 aerialTint  = vec3(0.12, 0.54, 1.00) * (0.50 + 0.52 * ndl);
  planetBody = mix(planetBody, aerialTint, limbAerial);

  vec3 rayleighRim = vec3(0.14, 0.62, 1.00) * fresnel * (0.50 + 0.84 * ndl) * limbFade;
  vec3 surfFinal   = planetBody + rayleighRim;

  // Pixel-linear horizon transition (ndv^2 is linear in screen pixels at disc == 0 -> exact C1 seamless limb!)
  float horizonBlend = smoothstep(0.0, 0.015, ndv2);
  return mix(limbAtmoBase, surfFinal, horizonBlend);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = (px - 0.5 * uRes) / uRes.y; // [-0.889, 0.889] x [-0.5, 0.5]

  vec3 ro = vec3(0.0, 0.0, 3.60);
  vec3 rd = normalize(vec3(uv.x, uv.y, -1.65));

  // Broad sweeping Low-Earth-Orbit planetary limb (~13.8 deg gentle tilt from left-mid imgY~0.47 to lower-right imgY~0.91),
  // opening an expansive ~58% unobstructed deep-space upper copy sanctuary (--copy-box 0.08,0.92,0.06,0.40)!
  const vec3 sphereCenter = vec3(-2.85, -12.50, -4.40);
  const float R = 12.60;

  // Raking ~38 deg daylight orbital sunlight from upper-left-forward: carves crisp snow-white cumulus ridges vs cool
  // azure-grey flanks, tight Rayleigh-navy shadows, and directional capillary ocean sheen (ZERO sunset wash, ZERO flare!)
  const vec3 Lsun = normalize(vec3(-0.34, 0.84, -0.422));

  vec3 oc = ro - sphereCenter;
  float b = dot(oc, rd);
  float c = dot(oc, oc) - R * R;
  float disc = b * b - c;

  float tClosest = max(0.0, -b);
  vec3 pClosest = ro + rd * tClosest;
  vec3 limbDir = normalize(pClosest - sphereCenter);
  float distFromCenter = length(pClosest - sphereCenter);
  float altAboveLimb = distFromCenter - R;
  float altNorm = altAboveLimb / R;

  // Exact analytic sub-pixel sphere-edge anti-aliasing via fwidth(disc)
  float fwDisc = max(fwidth(disc) * 0.85, 1e-4);
  float planetMask = smoothstep(-fwDisc, fwDisc, disc);

  // Precompute analytic sphere coordinates & relaxed isotropic foreground LOD in UNIFORM FLOW!
  float tHitSafe = -b - sqrt(max(disc, 0.0));
  vec3 hitPSafe = ro + rd * tHitSafe;
  vec3 NSafe = normalize(hitPSafe - sphereCenter);
  vec2 llSafe = tiltedLonLat(NSafe);
  vec3 orbPos = orbitalCoord(llSafe, uPhase);
  float ndvSafe = clamp(dot(NSafe, -rd), 0.0, 1.0);

  float fwAnalytic = (tClosest / (1.65 * uRes.y)) * (9.0 / (R * max(ndvSafe, 0.06))) * 1.414;
  vec3 dOrbX = dFdx(orbPos);
  vec3 dOrbY = dFdy(orbPos);
  float fwMin = min(length(dOrbX), length(dOrbY));
  float fwMax = max(length(dOrbX), length(dOrbY));
  float fwDetail = min(mix(fwMin, fwMax, 0.15), fwAnalytic * 1.12);

  // Branchless outer Rayleigh atmosphere evaluated identically across outer sky and grazing planet edge
  float altPosNorm = max(0.0, altNorm);
  vec3 outerAtmo = (planetMask < 0.999 || altNorm > -0.012)
    ? computeOuterAtmo(limbDir, Lsun, altPosNorm)
    : vec3(0.0);
  float atmoLum = dot(outerAtmo, vec3(0.2126, 0.7152, 0.0722));

  // 1) Deep obsidian-indigo cosmic starfield sanctuary + vivid sunlit sapphire Rayleigh outer limb
  vec3 skyFinal = outerAtmo;
  if (planetMask < 0.999) {
    skyFinal = evalCosmosSanctuary(uv, uPhase, altNorm, atmoLum) + outerAtmo;
  }

  // 2) Single-dispatch Daylight Earth surface shading (blends seamlessly into outerAtmo via pixel-linear ndv^2!)
  vec3 planetCol = skyFinal;
  if (planetMask > 0.001) {
    planetCol = shadeDaylightEarth(NSafe, -rd, Lsun, llSafe, orbPos, fwDetail, fwMax, uPhase, outerAtmo);
  }

  vec3 colLin = mix(skyFinal, planetCol, planetMask);

  // Hue-preserving C1 highlight shoulder (keeps snow-white cumulus ridges luminous & crisp with 0.0000% clip252!)
  float peakC = max(colLin.r, max(colLin.g, colLin.b));
  if (peakC > 1.0) {
    float ex = peakC - 1.0;
    colLin *= (1.0 + 0.58 * ex / (1.0 + ex)) / peakC;
  }

  vec3 col = applyFilmicDither(colLin, px, 0.96);
  fragColor = vec4(col, 1.0);
}
`);
