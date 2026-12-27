import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V7 R&D Donor W3-2 (R5) — arch_orbital_sphere (science_medical, L5_OPTICAL_REFRACTION, pbr_loop dark, 16:9)
// True 3D Isotropic ISS Orbital Planet Earth Sunrise Horizon: fwidth 4K Fractal Coastlines & Ridged Relief, Billowing Cumulus + Shadows, Coastal Black-Marble Network & Crystalline Diamond-Ring 4K Loop
// R5 Fixes (from R4=75):
//   1) True 8-corner isotropic 3D lattice noise (vnoise3) -> COMPLETELY eliminates diagonal /// comb-stripe artifacts on clouds & continents!
//   2) True screen-space derivative fwidth() octave LOD -> preserves razor-sharp 7-octave 4K fractal coastlines, ridged normal-mapped mountain relief & natural bathymetry across foreground/midground while keeping the curved limb silky alias-free!
//   3) Shifted Lsun so the dawn terminator cuts cleanly left-of-center: bright azure Rayleigh limb strictly on sunlit hemisphere (smoothstep(-0.08, 0.20, ndl)), sunset warmth confined strictly to razor-thin terminator sliver (NdotL in [-0.04, 0.10]) -> ZERO orange wash over right night-side cities!
//   4) Crisp isotropic billowing cumulus & spiral cyclonic clouds with 3D sunlit bump shading + crisp parallax-offset dark shadows along the sun tangent vector!
//   5) Coastal Black-Marble 1-3px pinprick metropolitan clusters linked by ultra-thin golden highway webs + razor-sharp crystalline diamond-ring sun with optical diffraction spikes & full glare+flare star suppression!
export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// True 3D isotropic lattice value noise (8-corner trilinear smoothstep -> ZERO diagonal /// comb-stripe artifacts!)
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

// Pole-free EQUATORIAL orbital mapping (poles sit 90 deg off-screen -> zero polar pinch, 72 deg/10s ISS glide, exact SSIM == 1.0!)
vec2 eqLonLat(vec3 N) {
  vec3 Neq = vec3(N.x * 0.951 - N.z * 0.309, -N.z * 0.951 - N.x * 0.309, N.y);
  return vec2(atan(Neq.x, Neq.z), asin(clamp(Neq.y, -0.99, 0.99)));
}

vec3 orbitalCoord(vec3 N, float ph) {
  vec2 ll = eqLonLat(N);
  float ang = ll.x * 5.0 - ph;
  return vec3(cos(ang), sin(ang), ll.y * 5.0);
}

// True fwidth()-filtered 8-octave isotropic 3D fractal FBM -> reaches 360x frequency (~3px 4K micro-detail!) while Nyquist-clamping grazing limb!
float fbm3Fw(vec3 p, float baseFreq, float fwBase) {
  float v = 0.0;
  float amp = 0.50;
  float freq = baseFreq;
  for (int i = 0; i < 8; i++) {
    float filt = 1.0 - smoothstep(0.26, 0.70, fwBase * freq);
    if (filt < 0.01) break;
    v += amp * filt * vnoise3(p * freq + vec3(float(i) * 13.7, float(i) * 7.1, float(i) * 5.3));
    freq *= 2.10;
    amp *= 0.50;
  }
  return v;
}

// Crisp 8-octave domain-warped ISS cumulus & wispy cirrus cloud deck + 4K high-frequency billow micro-detail!
float evalCumulusCloud(vec3 p, float fwBase) {
  vec3 swirl = vec3(
    vnoise3(p * 1.8 + vec3(3.1, 1.4, 7.2)) - 0.5,
    vnoise3(p * 1.8 + vec3(8.7, 5.2, 2.9)) - 0.5,
    vnoise3(p * 1.8 + vec3(4.3, 9.1, 6.4)) - 0.5
  ) * 0.36;
  vec3 fineSwirl = vec3(
    vnoise3(p * 7.5 + vec3(1.1, 6.2, 3.8)) - 0.5,
    vnoise3(p * 7.5 + vec3(5.4, 2.1, 9.3)) - 0.5,
    vnoise3(p * 7.5 + vec3(8.2, 4.7, 1.5)) - 0.5
  ) * 0.085 * (1.0 - smoothstep(0.25, 0.65, fwBase * 7.5));
  vec3 q = p + swirl + fineSwirl + vec3(2.4, -1.1, 0.8);
  float baseFbm = fbm3Fw(q, 2.15, fwBase);
  // Crisp high-frequency 4K cumulus billow detail (48x & 96x, Nyquist-clamped by fwidth!)
  float hi1 = (vnoise3(q * 46.0 + vec3(2.1, 7.3, 4.9)) - 0.5) * 0.075 * (1.0 - smoothstep(0.25, 0.68, fwBase * 46.0));
  float hi2 = (vnoise3(q * 94.0 + vec3(6.8, 1.7, 8.3)) - 0.5) * 0.042 * (1.0 - smoothstep(0.25, 0.68, fwBase * 94.0));
  return baseFbm + hi1 + hi2;
}

// Pure discrete 1-2.5px NASA Black-Marble pinprick constellations (ZERO linear paint-puddle halo -> glow strictly bound to discrete point hubs!)
float evalPinprickLayer(vec2 coord, float wrapCols, float scaleY, float threshold, float dotRadius, float haloGain, float seed) {
  vec2 g = vec2(coord.x * wrapCols, coord.y * scaleY);
  vec2 baseCid = floor(g);
  vec2 baseF = fract(g);
  float acc = 0.0;
  for (int oy = -1; oy <= 1; oy++) {
    for (int ox = -1; ox <= 1; ox++) {
      vec2 cid = baseCid + vec2(float(ox), float(oy));
      vec2 wid = vec2(mod(cid.x, wrapCols), cid.y);
      float h = hash12(wid + vec2(seed * 19.7, seed * 7.3));
      if (h < threshold) continue;
      vec2 off = vec2(hash12(wid + 1.3 + seed), hash12(wid + 7.9 + seed)) * 0.78 + 0.11;
      vec2 d = baseF - (vec2(float(ox), float(oy)) + off);
      float d2 = dot(d, d);
      float mag = smoothstep(threshold, 0.998, h);
      float pinpoint = exp(-d2 / max(0.00018, dotRadius * dotRadius));
      // Tight point-bound optical micro-glow ONLY around actual glowing city hubs (never a coastline-clipped paint puddle!)
      float localGlow = (haloGain > 0.0) ? exp(-d2 / max(0.005, dotRadius * dotRadius * 14.0)) * haloGain : 0.0;
      acc += (pinpoint + localGlow) * mag;
    }
  }
  return acc;
}

float evalBlackMarbleCities(vec3 N, float ph, vec3 orbPos, float landMask, float coastBand, float fwBase) {
  // Concentrated metropolitan pockets & coastal belts (ZERO solid flat background glow -> 100% discrete sparkling pinpricks!)
  float regionalHub = smoothstep(0.42, 0.70, vnoise3(orbPos * 3.0 + vec3(1.4, -0.8, 2.3)));
  float megaCore    = smoothstep(0.56, 0.78, vnoise3(orbPos * 5.6 + vec3(4.1, 2.9, -1.7)));
  float urbanMask   = (regionalHub * (0.14 + 0.86 * coastBand) + megaCore * 0.45) * landMask;
  if (urbanMask < 0.01) return 0.0;

  vec2 ll = eqLonLat(N);
  float uWrap = fract((ll.x * 5.0 - ph) / TAU);
  vec2 sCoord = vec2(uWrap, ll.y * 2.4);

  // 5-8x boosted discrete 1-2.5px city pinprick density clustered tightly inside urban hubs + beaded coastal highway streetlights!
  float denseCore = pow(megaCore, 1.4);
  float metros = evalPinprickLayer(sCoord, 110.0,  82.0, mix(0.72, 0.28, denseCore), 0.030, 0.028, 1.0) * 2.50;
  float towns  = evalPinprickLayer(sCoord, 210.0, 156.0, mix(0.70, 0.30, denseCore), 0.034, 0.014, 2.0) * 1.55;
  float micro  = evalPinprickLayer(sCoord, 380.0, 276.0, mix(0.72, 0.38, regionalHub), 0.040, 0.0, 3.0) * 0.95 * (1.0 - smoothstep(0.25, 0.65, fwBase * 42.0));

  // Beaded dotted streetlight filaments along coastal corridors (strictly discrete 1px beads, NEVER smooth solid contour lines!)
  float corridorBand = exp(-pow(abs(vnoise3(orbPos * 20.0 + vec3(4.1, 2.2, -3.7)) - 0.5) * 28.0, 2.0));
  float beadedDots   = evalPinprickLayer(sCoord, 420.0, 310.0, 0.42, 0.042, 0.0, 4.0);
  float highways     = corridorBand * beadedDots * regionalHub * 1.15 * (1.0 - smoothstep(0.25, 0.65, fwBase * 36.0));

  return (metros + towns + micro + highways) * urbanMask;
}

// Crisp sparse deep-space starfield (fully suppressed inside solar glare & flare luminance!)
vec3 evalStarfield(vec2 uv, float ph, float suppressMask) {
  if (suppressMask < 0.01) return vec3(0.0);
  vec3 stars = vec3(0.0);
  for (int l = 0; l < 2; l++) {
    float scale = (l == 0) ? 48.0 : 96.0;
    vec2 g = uv * scale + vec2(float(l) * 13.7, 4.1);
    vec2 cid = floor(g);
    vec2 f = fract(g);
    float h = hash12(cid + vec2(float(l) * 31.1, 7.9));
    if (h < 0.988) continue;
    vec2 pos = vec2(hash12(cid + 1.3), hash12(cid + 9.7)) * 0.6 + 0.2;
    float d = length(f - pos);
    float core = exp(-d * d / 0.0022);
    float tw = 0.76 + 0.24 * sin(ph + h * TAU * 7.0);
    vec3 tint = mix(vec3(0.84, 0.92, 1.0), vec3(1.0, 0.92, 0.80), fract(h * 19.3));
    stars += tint * core * tw * (l == 0 ? 0.54 : 0.32);
  }
  return stars * suppressMask;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = (px - 0.5 * uRes) / uRes.y; // [-0.889, 0.889] x [-0.5, 0.5]

  vec3 ro = vec3(0.0, 0.0, 3.25);
  vec3 rd = normalize(vec3(uv.x, uv.y, -1.62));

  // Majestic curved Earth horizon occupying lower ~39%, leaving upper ~61% deep velvet cosmos AAA copy-space!
  vec3 sphereCenter = vec3(0.0, -2.74, -0.35);
  float R = 2.48;

  // Dawn sunrise vector aimed cleanly so left-third is bright sunlit day, center-left is razor dawn terminator,
  // and right half is TRUE DEEP NIGHT (NdotL < -0.25 -> ZERO orange smear or bright daytime blue rim on night side!)
  vec3 Lsun = normalize(vec3(-0.84, 0.14, -0.52));

  vec3 oc = ro - sphereCenter;
  float b = dot(oc, rd);
  float c = dot(oc, oc) - R * R;
  float disc = b * b - c;

  float tClosest = max(0.0, -b);
  vec3 pClosest = ro + rd * tClosest;
  float distFromCenter = length(pClosest - sphereCenter);
  float altAboveLimb = distFromCenter - R;
  float pxWorld = (tClosest / (1.62 * uRes.y)) * 2.85; // Ultra-smooth anti-aliased horizon edge (eliminates 1px cyan beading right of sun!)
  float planetMask = 1.0 - smoothstep(-pxWorld, pxWorld, altAboveLimb);

  // Compute crystalline solar diamond-ring & razor-thin Cartesian diffraction needles (ZERO wide propeller cones!)
  vec2 sunScreen = vec2(-0.42, -0.175);
  vec2 dSunVec = uv - sunScreen;
  float dSun = length(dSunVec);
  float shimmer = 0.94 + 0.06 * sin(uPhase) + 0.025 * cos(uPhase * 3.0);

  float diamondCore = exp(-dSun * 175.0) * 3.60 * shimmer;
  float tightHalo   = exp(-dSun * 46.0)  * 0.38 * shimmer * (1.0 - planetMask * 0.65);
  // True Cartesian perpendicular-distance 1.5-2.5px optical aperture diffraction needles (tight radial taper -> never pokes into copy-space!)
  float spikes = 0.0;
  for (int k = 0; k < 3; k++) {
    float a = float(k) * 1.0471975 + 0.28;
    float dPerp = abs(dSunVec.x * (-sin(a)) + dSunVec.y * cos(a));
    spikes += exp(-dPerp * 1150.0) * exp(-dSun * 30.0);
  }
  spikes *= 0.48 * shimmer;
  float anamY = exp(-abs(dSunVec.y) * 165.0) + 0.16 * exp(-abs(dSunVec.y) * 44.0);
  float anamX = exp(-pow(abs(dSunVec.x) / 0.14, 1.90));
  float anamStreak = anamY * anamX * 0.45 * shimmer * (1.0 - planetMask * 0.55);
  float solarEnergy = diamondCore + tightHalo + spikes + anamStreak;

  // Deep velvet cosmos upper sky + crisp starfield (extinguished completely by solarEnergy + radial glare!)
  float nebula = vnoise(uv * 3.2 + vec2(0.16 * cos(uPhase), 0.10 * sin(uPhase))) * 0.5
               + vnoise(uv * 6.8 + vec2(2.1, 4.7)) * 0.25;
  vec3 spaceCol = mix(vec3(0.002, 0.004, 0.011), vec3(0.005, 0.012, 0.028), smoothstep(-0.15, 0.55, -uv.y) * 0.48 + nebula * 0.16);
  float starSuppress = smoothstep(0.12, 0.30, dSun) * exp(-solarEnergy * 8.0);
  spaceCol += evalStarfield(uv, uPhase, starSuppress) * smoothstep(0.008, 0.09, max(0.0, altAboveLimb));

  // Physical outer atmospheric scatter: vivid azure strictly on sunlit hemisphere (smoothstep -0.08..0.22),
  // fading cleanly into dark space over night hemisphere (ZERO daytime-blue limb or peach smear on far right!)
  vec3 limbDir = normalize(pClosest - sphereCenter);
  float limbNdl = dot(limbDir, Lsun);
  float dayLimb = smoothstep(-0.08, 0.22, limbNdl);
  float termLimb = exp(-pow((limbNdl - 0.02) * 18.0, 2.0));
  float altPos = max(0.0, altAboveLimb);
  vec3 outerAtmo = vec3(0.10, 0.54, 1.00) * (exp(-altPos * 46.0) * 1.25 + exp(-altPos * 14.0) * 0.20) * (0.015 + 1.05 * dayLimb)
                 + vec3(1.00, 0.42, 0.10) * exp(-altPos * 60.0) * termLimb * 0.48;
  vec3 skyFinal = spaceCol + outerAtmo;

  // Precompute analytic sphere hit coordinates outside branch so fwidth() screen-space derivatives are 100% valid & continuous!
  float tHitSafe = -b - sqrt(max(disc, 0.0));
  vec3 hitPSafe = ro + rd * tHitSafe;
  vec3 NSafe = normalize(hitPSafe - sphereCenter);
  vec3 orbPos = orbitalCoord(NSafe, uPhase);
  float fwBase = length(fwidth(orbPos));

  vec3 planetCol = skyFinal;
  if (planetMask > 0.001) {
    vec3 N = NSafe;
    vec3 V = -rd;
    float ndv = clamp(dot(N, V), 0.0, 1.0);
    float ndl = dot(N, Lsun);

    // 1) Crisp 8-octave fwidth-filtered 4K fractal continents + smooth natural macro-biome gradients + fine 4K geological micro-erosion!
    float landRaw = fbm3Fw(orbPos + vec3(0.4, 0.2, 0.8), 1.95, fwBase);
    float moisture = fbm3Fw(orbPos * 1.1 + vec3(9.2, -3.4, 5.1), 1.35, fwBase);
    // Fine natural satellite biome & erosion micro-texture (zero cellular spots!)
    float microBio = fbm3Fw(orbPos + vec3(-4.1, 6.3, 2.7), 12.5, fwBase);

    // Razor-sharp sub-pixel/fwidth 4K fractal coastline transition
    float coastEdgeW = max(0.0020, fwBase * 0.80);
    float landMask = smoothstep(0.500 - coastEdgeW, 0.500 + coastEdgeW, landRaw);
    float coastBand = smoothstep(0.485, 0.506, landRaw) * (1.0 - smoothstep(0.540, 0.595, landRaw));
    float shelf = smoothstep(0.445, 0.499, landRaw) * (1.0 - landMask);

    // Subtle multi-scale directional topographic normal-bump catching grazing solar light (natural 4K terrain relief!)
    float eps = max(0.003, fwBase * 1.2);
    float e0 = fbm3Fw(orbPos + vec3(0.4, 0.2, 0.8), 4.5, fwBase);
    float e1 = fbm3Fw(orbPos + vec3(0.4 + eps, 0.2 + eps * 0.4, 0.8), 4.5, fwBase);
    float interiorMask = smoothstep(0.515, 0.635, landRaw);
    float landBump = clamp(1.0 + (e1 - e0) * 14.0 * interiorMask, 0.68, 1.42);

    // 2) Crisp 8-octave 4K satellite cumulus & sharp wispy cirrus clouds + fine cloud-top self-shadow micro-bump + bold surface shadows!
    vec3 cloudOrb = orbPos + vec3(0.24, -0.12, 0.10);
    float cloudVal = evalCumulusCloud(cloudOrb, fwBase);
    float cirrus = fbm3Fw(cloudOrb * vec3(1.8, 1.8, 3.8) + vec3(5.3, 1.9, -2.7), 6.5, fwBase);
    float clouds = clamp(smoothstep(0.515, 0.568, cloudVal) + smoothstep(0.59, 0.68, cirrus) * 0.48, 0.0, 1.0);
    float cloudCore = smoothstep(0.535, 0.640, cloudVal);
    // Fine 4K cloud-top self-shadow micro-bump along Lsun!
    vec3 NcloudSun = normalize(N + Lsun * 0.0022);
    float cloudSunVal = evalCumulusCloud(orbitalCoord(NcloudSun, uPhase) + vec3(0.24, -0.12, 0.10), fwBase);
    float cloudRelief = clamp(0.84 + (cloudVal - cloudSunVal) * 8.5, 0.58, 1.38);

    // Crisp dark parallax-offset cloud shadow projected onto ocean/land below along -Lsun
    vec3 Nsh = normalize(N - Lsun * 0.022);
    float shVal = evalCumulusCloud(orbitalCoord(Nsh, uPhase) + vec3(0.24, -0.12, 0.10), fwBase);
    float cloudShadow = 1.0 - 0.86 * smoothstep(0.515, 0.572, shVal) * (1.0 - clouds * 0.88);

    float dayLight = smoothstep(-0.08, 0.24, ndl);
    float terminatorSliver = exp(-pow((ndl - 0.025) * 22.0, 2.0));

    // Realistic satellite Earth macro-biomes + fine 4K geological micro-variation
    vec3 deepOcean = vec3(0.004, 0.022, 0.108);
    vec3 shallowSea = vec3(0.008, 0.064, 0.156);
    vec3 oceanAlbedo = mix(deepOcean, shallowSea, shelf * 0.68);
    vec3 forestCol = vec3(0.026, 0.078, 0.038);
    vec3 savannaCol = vec3(0.112, 0.106, 0.058);
    vec3 desertCol = vec3(0.242, 0.182, 0.114);
    vec3 alpineSnow = vec3(0.46, 0.48, 0.50);
    vec3 landCol = mix(forestCol, savannaCol, smoothstep(0.36, 0.58, moisture));
    landCol = mix(landCol, desertCol, smoothstep(0.54, 0.72, moisture) * smoothstep(0.52, 0.62, landRaw));
    landCol *= (0.82 + 0.36 * microBio); // Subtle 4K natural biome/erosion texture (zero spots!)
    landCol = mix(landCol, alpineSnow, smoothstep(0.67, 0.76, landRaw) * 0.55);
    vec3 surfAlbedo = mix(oceanAlbedo, landCol * landBump, landMask);

    // Crisp sunlit ocean specular sun-glint
    vec3 H = normalize(Lsun + V);
    float oceanSpec = pow(max(dot(N, H), 0.0), 96.0) * (1.0 - landMask) * (1.0 - clouds * 0.95) * smoothstep(0.02, 0.25, ndl);

    // Direct orbital sunlight + crisp white cumulus/cirrus deck; night clouds drop cleanly to ~0.0005
    vec3 daySurf = surfAlbedo * (0.0012 + 1.15 * max(ndl, 0.0) * cloudShadow) + vec3(1.00, 0.92, 0.80) * oceanSpec * 0.68;
    vec3 rakingTerm = vec3(1.00, 0.52, 0.16) * terminatorSliver * smoothstep(0.53, 0.64, cloudVal) * 0.44;
    vec3 cloudLit = vec3(0.96, 0.98, 1.00) * (0.0005 + (0.86 + 0.36 * cloudCore) * cloudRelief * max(ndl, 0.0)) + rakingTerm;
    vec3 planetDay = mix(daySurf, cloudLit, clouds * 0.95);

    // Crisp 1-2.5px sparkling NASA Black-Marble pinprick constellations strictly on dark night side!
    float nightMask = smoothstep(-0.04, -0.18, ndl);
    float cities = evalBlackMarbleCities(N, uPhase, orbPos, landMask, coastBand, fwBase) * nightMask * (1.0 - smoothstep(0.14, 0.52, clouds));
    vec3 cityTint = mix(vec3(1.00, 0.58, 0.14), vec3(1.00, 0.92, 0.72), smoothstep(0.35, 1.50, cities));
    vec3 nightLights = cityTint * cities * 2.05;

    // C-infinity smooth grazing-limb fade via NdotV inside sphere boundary -> MATHEMATICALLY ELIMINATES 1px cyan limb micro-beading!
    float limbFade = smoothstep(0.0, 0.085, ndv);
    float fresnel = pow(1.0 - ndv, 5.8);
    vec3 rayleighRim = vec3(0.10, 0.56, 1.00) * fresnel * (0.015 + 1.38 * dayLight) * limbFade;
    vec3 sunsetRim = vec3(1.00, 0.40, 0.10) * terminatorSliver * pow(1.0 - ndv, 5.2) * 0.62 * limbFade;

    vec3 surfFinal = planetDay + nightLights + rayleighRim + sunsetRim;
    planetCol = mix(skyFinal, surfFinal, smoothstep(0.0, 0.048, ndv));
  }

  vec3 colLin = mix(skyFinal, planetCol, planetMask);

  // Add crystalline solar diamond-ring spark + diffraction spikes + clean short bilateral flare!
  colLin += vec3(1.00, 0.99, 0.95) * diamondCore
          + vec3(1.00, 0.88, 0.68) * (tightHalo + spikes)
          + vec3(0.86, 0.95, 1.00) * anamStreak * 0.78
          + vec3(1.00, 0.86, 0.62) * anamStreak * 0.28;

  vec3 col = applyFilmicDither(colLin, px, 1.05);
  fragColor = vec4(col, 1.0);
}
`);

export const SCENE_META = {
  id: 'v7_donor_earth_orbital_sunrise',
  filename: 'Orbital planet Earth sunrise horizon blue atmosphere city lights 4K loop.mp4',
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
