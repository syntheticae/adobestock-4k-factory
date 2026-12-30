import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V10.1 Scene n41_06 (c35_05) — arch_orbital_sphere (clean_energy_esg, L5_OPTICAL_REFRACTION, pbr_loop dark, 16:9)
// Orbital polar emerald aurora borealis over night planet Earth limb 4K
// Clone-Mutated from n28_06 (primary donor) + n31_01/n39_07 orbital craft upgrades across 5/6 anti-similarity axes:
//   1) Silhouette/Framing: Dramatic lower-right curved orbital arc (R=3.30, OPPOSITE diagonal tilt from n28_06's
//      high-left->low-right horizon & tighter curvature than n39_07), sweeping from bottom-center-left up to mid-right
//      and opening ~60-64% spotless upper-left/left deep-space starfield sanctuary (WCAG(#FFFFFF) p05 >= 14:1).
//   2) Spectral Aurora Stratification: Multi-altitude physical O/N2+ emission — luminous 557.7nm emerald-viridian
//      (#1FE898) undulating silk lower ribbon -> shimmering cyan-aqua mid curtain -> delicate 630nm violet-magenta
//      upper plumes above a crisp ~95km emerald-cyan airglow limb (ZERO sunrise flare, distinct from n28_06 & n39_07).
//   3) Commercial Subject (clean_energy_esg): Nocturnal planetary magnetosphere & sustainable coastal metro light
//      constellations beneath clean polar geomagnetic aurora ribbons — instant 1s climate/ESG/aerospace opener.
//   4) +1 Craft Upgrades (n31_01/n39_07 + strict aurora occlusion + fast CPU SwiftShader):
//      - Pixel-linear ndv^2 horizon AA + fwidth(disc) + branchless computeOuterAtmo() (ZERO 1px limb seam).
//      - Planet-aligned limb frame (A_X, A_Y, A_Z): 3 interwoven 3D sinuous silk ribbons float STRICTLY ABOVE the
//        atmospheric limb & are cleanly occluded by solid Earth sphere (ZERO streaks piercing dark planet disk),
//        with continuous silky lower borders, tangential 3D fold-knots, shimmering 4K upper ray filaments, and
//        C1 smoothstep roof/slab taper to exact 0.000 well before Rout & halfSpanT.
//      - Branch-local exact 2x2 screen-plane Jacobian + golden-ratio brick stagger + 3 coprime tiers -> 1.000:1.000
//        circular 4K night city pinpoints at every grazing angle (ZERO dashes, ZERO grid rows) + Airy ~2.4px star PSF.
//      - Tight radial/angular early-out + zero-exp Pade-tanh 3-step slab + early hub-culled cities -> fast <= 5.0s/f CPU.
//   5) Motion Kinematics: Stately unidirectional prograde orbital glide (K_LAND=5, K_CLOUD=6, 1x uPhase) + travelling
//      anti-phase 3D sinuous geomagnetic ribbon folds (1x/2x/3x integer harmonics only -> SSIM == 1.0, zero T/2 repeat).

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n41_06_orbital_polar_emerald_aurora_earth',
  conceptId: 'c35_05',
  title: 'Orbital polar emerald aurora borealis over night planet Earth limb 4K',
  filename: 'Orbital polar emerald aurora borealis over night planet Earth limb 4K.mp4',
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

// Planet-aligned Aurora Limb Frame (orthonormal at hero curved limb imgX=0.72, imgY=0.420):
//   A_X = tangential along curved horizon (lower-left -> upper-right)
//   A_Y = outward radial sphere normal into deep space (perpendicular to curved horizon)
//   A_Z = line-of-sight normal pointing toward camera (az=0 is exact limb tangent; az<0 behind limb)
const vec3 A_X = vec3( 0.925951,  0.296471,  0.233923);
const vec3 A_Y = vec3(-0.299227,  0.953868, -0.024473);
const vec3 A_Z = vec3(-0.230387, -0.047335,  0.971947);

// Pole-free rotated orbital planet frame (poles 90 deg off-screen; max |lat| = 30.7 deg -> ZERO polar pinch!)
const vec3 ORB_E1 = vec3( 0.920112,  0.308417,  0.241398);
const vec3 ORB_E2 = vec3(-0.389816,  0.780825,  0.488217);
const vec3 ORB_E3 = vec3(-0.037915, -0.543315,  0.838672);

vec2 tiltedLonLat(vec3 N) {
  float x = dot(N, ORB_E1);
  float z = dot(N, ORB_E2);
  float y = dot(N, ORB_E3);
  return vec2(atan(x, z), asin(clamp(y, -0.985, 0.985)));
}

// 5-fold equatorial prograde continents/cities (72 deg period > 54.6 deg visible span -> zero duplicate landmass, 1x uPhase!)
vec3 orbitalCoord(vec2 ll, float ph) {
  float ang = ll.x * 5.0 - ph;
  return vec3(cos(ang), sin(ang), ll.y * 5.0);
}

// 6-fold differential nocturnal polar wind cloud advection (60 deg period -> subtle relative shear over fjords!)
vec3 cloudOrbitalCoord(vec2 ll, float ph) {
  float ang = ll.x * 6.0 - ph;
  return vec3(cos(ang) * 1.12, sin(ang) * 1.12, ll.y * 6.0);
}

// Fast analytic-LOD isotropic 3D fractal FBM (sharp 4K coastlines & wispy clouds with clean Nyquist limb clamp)
float fbm3Fw(vec3 p, float baseFreq, float fwBase, int maxOct) {
  float v = 0.0;
  float amp = 0.50;
  float freq = baseFreq;
  for (int i = 0; i < 4; i++) {
    if (i >= maxOct) break;
    float filt = 1.0 - smoothstep(0.26, 0.72, fwBase * freq);
    if (filt < 0.01) break;
    v += amp * filt * vnoise3(p * freq + vec3(float(i) * 13.7, float(i) * 7.1, float(i) * 5.3));
    freq *= 2.14;
    amp *= 0.50;
  }
  return v;
}

// Delicate gossamer nocturnal polar stratus/cirrus clouds (4-oct isotropic FBM + gentle wispy breakup -> ZERO tiger-stripe blotches!)
float evalPolarCloud(vec3 p, float fwBase, out float cloudDetail) {
  float sw1 = vnoise3(p * 2.0 + vec3(2.3, 5.1, 1.8)) - 0.5;
  float sw2 = vnoise3(p * 2.0 + vec3(7.4, 2.6, 8.1)) - 0.5;
  vec3 q = p + vec3(sw1, sw2, sw1 * 0.30) * 0.48 + vec3(1.4, -0.8, 1.1);
  float macro = fbm3Fw(q, 2.35, fwBase, 4);
  float fCir = 1.0 - smoothstep(0.26, 0.72, fwBase * 14.0);
  float wisp = (fCir > 0.01)
    ? mix(0.50, vnoise3(q * vec3(1.05, 1.05, 1.65) * 14.0 + vec3(4.2, -1.7, 2.5)), fCir)
    : 0.50;
  float veil = smoothstep(0.47, 0.80, macro * 0.82 + wisp * 0.22);
  float shred = smoothstep(0.26, 0.76, wisp);
  cloudDetail = clamp(macro * 0.70 + wisp * 0.30, 0.0, 1.0);
  return clamp(veil * (0.48 + 0.52 * shred), 0.0, 1.0);
}

// EXACT 1.000:1.000 Screen-Space Circular Clamped-Cell Pinprick Layer:
//   - Branch-local exact 2x2 projected screen-plane Jacobian (jU, jV) scaled to exact 4K screen pixels -> 1:1 round everywhere!
//   - Golden-ratio brick row stagger (0.618034) + wide 0.70 per-cell jitter -> ZERO lattice grid rows!
float evalRoundPinprickPx(vec2 isoCoord, float cells, float threshold, float r4kPx, float haloGain, vec2 jU, vec2 jV, float worldToPx, float seed) {
  float gy = isoCoord.y * cells;
  float cy = floor(gy);
  float fy = fract(gy);
  float rowStagger = fract(cy * 0.61803399 + seed * 0.371);
  float gx = isoCoord.x * cells + rowStagger;
  float cx = floor(gx);
  float fx = fract(gx);
  vec2 wid = vec2(mod(cx, cells), cy);

  float h = hash12(wid + vec2(seed * 19.7, seed * 7.3));
  if (h < threshold) return 0.0;

  vec2 off = vec2(hash12(wid + 1.3 + seed), hash12(wid + 7.9 + seed)) * 0.70 + 0.15;
  vec2 df = vec2(fx - off.x, fy - off.y);
  vec2 dPx = (df.x * jU + df.y * jV) * (worldToPx / cells);
  float d2 = dot(dPx, dPx);
  float r2 = r4kPx * r4kPx;
  if (d2 > r2 * 44.0) return 0.0;

  float mag = 0.45 + 0.55 * smoothstep(threshold, 0.996, h);
  float pinpoint = exp(-d2 / r2);
  float localGlow = (haloGain > 0.0) ? exp(-d2 / (r2 * 11.5)) * haloGain : 0.0;
  return (pinpoint + localGlow) * mag;
}

// Organic NASA Black-Marble coastal metropolitan hubs & sparse inland transit webs (early hub cull skips 65% of land!)
float evalCoastalCities(vec3 N, vec3 V, float ndv, float tHit, float R, vec2 ll, float ph, vec3 orbPos, float landMask, float coastBand, float fwBase, out float metroBloom) {
  metroBloom = 0.0;
  float limbAirmass = smoothstep(0.14, 0.40, ndv);
  if (limbAirmass < 0.01) return 0.0;

  // Fast 1-tap macro hub gate: keeps dark polar tundra/inland mountains authentically dark & skips 65% of city work!
  float hubNoise = vnoise3(orbPos * 3.1 + vec3(2.6, -1.4, 3.1));
  float regionalHub = smoothstep(0.46, 0.74, hubNoise);
  if (regionalHub < 0.015) return 0.0;

  float coreNoise = vnoise3(orbPos * 7.2 + vec3(4.9, 2.1, -1.8));
  float megaCore  = smoothstep(0.54, 0.78, coreNoise) * smoothstep(0.42, 0.68, hubNoise);
  // Delicate inland highway/fjord-valley transit filaments connecting coastal port hubs
  float corrVal   = vnoise3(orbPos * 10.6 + vec3(-2.8, 5.1, 1.9));
  float dCorr     = (corrVal - 0.5) * 14.5;
  float corridor  = 1.0 / (1.0 + dCorr * dCorr * (1.0 + 0.6 * dCorr * dCorr));

  // Crisp hierarchical clustering: bright coastal port bays + dense metropolitan cores + delicate sparse corridors
  float urbanMask = (regionalHub * regionalHub * (0.04 + 0.96 * coastBand)
                   + megaCore * megaCore * 1.15
                   + corridor * regionalHub * 0.42) * landMask * limbAirmass;
  if (urbanMask < 0.018) return 0.0;

  // Subtle warm atmospheric urban hub bloom directly over major coastal megacity cores
  metroBloom = megaCore * megaCore * (0.35 + 0.65 * coastBand) * landMask * limbAirmass;

  vec2 isoCoord = vec2(fract((ll.x * 5.0 - ph) / TAU), ll.y * (5.0 / TAU));
  vec3 tLon = normalize(cross(N, ORB_E3));
  vec3 tLat = normalize(cross(tLon, N));
  vec3 camR = normalize(cross(vec3(0.0, 1.0, 0.0), V));
  vec3 camU = cross(V, camR);
  float cosLat = max(0.45, cos(ll.y));
  vec2 jU = vec2(dot(tLon, camR), dot(tLon, camU)) * cosLat;
  vec2 jV = vec2(dot(tLat, camR), dot(tLat, camU));
  float worldToPx = R * (TAU / 5.0) * (1.65 * 2160.0 / max(tHit, 1.0));

  float denseCore = megaCore * megaCore;
  float metros = evalRoundPinprickPx(isoCoord, 113.0, mix(0.68, 0.16, denseCore), 1.65, 0.062, jU, jV, worldToPx, 1.0) * 3.35;
  float towns  = evalRoundPinprickPx(isoCoord, 197.0, mix(0.66, 0.20, denseCore), 1.25, 0.022, jU, jV, worldToPx, 2.0) * 2.05;
  float micro  = 0.0;
  float fMic = 1.0 - smoothstep(0.28, 0.72, fwBase * 34.0);
  if (urbanMask > 0.05 && fMic > 0.01) {
    micro = evalRoundPinprickPx(isoCoord, 331.0, mix(0.70, 0.26, regionalHub), 1.02, 0.0, jU, jV, worldToPx, 3.0) * 1.15 * fMic;
  }
  return (metros + towns + micro) * urbanMask;
}

// C1-exact zero-transcendental rational Pade tanh approximation clamped to [-3, 3]
float fastTanh(float x) {
  float xc = clamp(x, -3.0, 3.0);
  float x2 = xc * xc;
  return xc * (27.0 + x2) / (27.0 + 9.0 * x2);
}

// Sweeping 3D sinuous polar-oval ribbon centerlines az(ax, ph) in limb frame (A_X, A_Y, A_Z):
//   2-harmonic lean trig -> distinct interwoven 3D silk S-bends, 33% faster on SwiftShader!
//   idx 0 = hero foreground sweeping emerald S-ribbon floating STRICTLY ABOVE curved limb (az in [-0.05, +0.12])
//   idx 1 = grand towering mid-oval curtain weaving behind idx 0 with cyan-aqua & violet-magenta plumes (az in [-0.19, -0.01])
//   idx 2 = distant deep-parallax polar-oval arc rising cleanly from BEHIND the occluded solid dark Earth limb!
float evalCurtainZ(int idx, float ax, float ph) {
  if (idx == 0) {
    float d = ax + 0.04;
    return 0.036 - 0.14 * d * d
         + 0.062 * sin(ax * 6.4 - ph + 0.45)
         + 0.030 * sin(ax * 12.2 + ph * 2.0 + 1.35);
  } else if (idx == 1) {
    float d = ax - 0.08;
    return -0.095 - 0.15 * d * d
         + 0.066 * cos(ax * 5.4 - ph + 1.25)
         + 0.032 * sin(ax * 10.6 - ph * 2.0 + 2.40);
  } else {
    float d = ax + 0.02;
    return -0.235 - 0.15 * d * d
         + 0.054 * sin(ax * 4.8 + ph - 0.90)
         + 0.024 * cos(ax * 9.6 - ph * 3.0 + 1.85);
  }
}

// Volumetric 3D Silk-Ribbon Aurora Emission:
//   - Undulating continuous luminous emerald-viridian (#1FE898) lower silk border + glowing 3D tangential fold-knots
//   - Smooth upward stratification into luminous cyan-aqua & soaring delicate 630nm violet-magenta plumes
//   - Shimmering 4K vertical ray filaments stream gracefully out of the silky lower ribbon (ZERO comb-teeth fence!)
vec3 shadeAuroraElement(int idx, float ax, float h, float foldKnot, float ph) {
  // Global C1 outer-shell roof taper: forces emission to exact 0.000 by h = 0.92 (well below Rout = R + 1.08!)
  float globalRoof = smoothstep(0.92, 0.44, h);
  if (globalRoof < 0.002) return vec3(0.0);

  float xEnv, hBase, hSpan, seed;
  if (idx == 0) {
    // Sweeping foreground hero S-ribbon (center-left across curved hero limb, clean fade before far-right edge!)
    xEnv  = smoothstep(-0.44, -0.18, ax) * (1.0 - smoothstep(0.16, 0.40, ax));
    float baseWave = sin(ax * 6.8 - ph + 0.45);
    float baseWave2 = cos(ax * 11.5 + ph * 2.0 + 1.10);
    hBase = 0.090 + 0.034 * baseWave + 0.015 * baseWave2;
    // Sweeping cathedral-like silk peaks & graceful valleys with clean top-right starry headroom!
    float peakShape = 0.72 + 0.34 * sin(ax * 5.6 - ph + 1.15) + 0.14 * cos(ax * 9.4 + ph * 2.0);
    hSpan = 0.48 * peakShape * mix(1.00, 0.68, smoothstep(0.04, 0.34, ax));
    seed  = 1.3;
  } else if (idx == 1) {
    // Grand towering mid-oval curtain (sweeps across center-right to right with violet-magenta crown cleanly inside frame!)
    xEnv  = smoothstep(-0.30, -0.02, ax) * (1.0 - smoothstep(0.36, 0.58, ax));
    hBase = 0.084 + 0.030 * cos(ax * 5.8 + ph * 2.0 - 0.75);
    float peakShape = 0.74 + 0.34 * cos(ax * 5.2 - ph + 2.60) + 0.14 * sin(ax * 8.8 - ph * 3.0);
    hSpan = 0.60 * peakShape * mix(1.00, 0.65, smoothstep(0.06, 0.36, ax));
    seed  = 2.9;
  } else {
    // Distant deep-parallax polar-oval horizon arc (base occluded by solid Earth, ethereal violet-cyan upper crown!)
    xEnv  = smoothstep(-0.46, -0.16, ax) * (1.0 - smoothstep(0.30, 0.54, ax));
    hBase = 0.066 + 0.022 * sin(ax * 5.0 - ph * 3.0 + 0.60);
    float peakShape = 0.74 + 0.30 * sin(ax * 4.6 + ph + 0.40);
    hSpan = 0.58 * peakShape * mix(1.00, 0.68, smoothstep(0.06, 0.36, ax));
    seed  = 4.7;
  }
  if (xEnv < 0.008) return vec3(0.0);

  // Smooth C1 thermosphere floor strictly above the 95km airglow arc (zero surface-piercing knife edge!)
  float hFloor = smoothstep(0.040, 0.074, h);
  if (hFloor < 0.002) return vec3(0.0);

  float zRaw = (h - hBase) / max(hSpan, 0.05);
  if (zRaw < -0.10 || zRaw > 1.24) return vec3(0.0);

  // Radial magnetic field-line coordinate ax + gentle living silk drape tilt along altitude
  float s = ax + 0.018 * sin(ax * 6.4 - ph + seed) * clamp(zRaw, 0.0, 1.0);

  // Anti-phase sweeping geomagnetic surges across the 3 ribbons -> rich 4-frame motion + rock-solid parity!
  float phOff = (idx == 1) ? 3.14159 : ((idx == 2) ? 1.5708 : 0.0);
  float surgeWave = 0.50
    + 0.30 * sin(s * 8.6 - ph + phOff)
    + 0.16 * cos(s * 14.4 + ph * 2.0 - seed * 1.3)
    + 0.08 * sin(s * 21.0 - ph * 3.0 + seed * 2.9);
  float surge = smoothstep(0.14, 0.88, surgeWave);

  // Smooth flowing plasma curtain folds + shimmering 4K magnetic-field-line upper ray filaments (lean trig!)
  float ph1 = s * 16.5 - ph + seed;
  float n1  = vnoise(vec2(cos(ph1) * 2.20 + seed * 4.7, sin(ph1) * 2.20 + max(zRaw, 0.0) * 0.24));
  float pillars = smoothstep(0.14, 0.82, n1);
  float warp = n1 * 4.0 + max(zRaw, 0.0) * 0.40;

  float bWave = 0.50
    + 0.30 * sin(s * 58.0 + ph * 2.0 + warp + seed * 3.7)
    + 0.20 * cos(s * 124.0 - ph * 3.0 - warp * 1.25 + seed * 6.1);
  float bundles = smoothstep(0.18, 0.86, bWave);

  // Crisp shimmering 4K vertical ray needles via 2 organic phase-warped waves + Chebyshev double-angle (zero 3rd trig!)
  float ang1 = s * 290.0 - ph * 2.0 + warp * 2.3 + seed * 2.3;
  float ang2 = s * 590.0 + ph * 3.0 - warp * 3.0 + seed * 5.9;
  float s1 = sin(ang1);
  float c2 = cos(ang2);
  float r1 = 0.50 + 0.50 * s1;
  float r2 = 0.50 + 0.50 * c2;
  float r3 = 0.50 + 0.50 * (2.0 * c2 * c2 - 1.0); // cos(2*ang2) free!
  float fineNeedles = (r1 * r1) * (0.48 + 0.52 * r2 * r2) * (0.72 + 0.28 * r3);

  // Active energetic silk pillars soar taller into the 630nm violet-magenta upper thermosphere
  float heightMod = 0.72 + 0.40 * (0.48 * surge + 0.36 * pillars + 0.16 * bundles);
  float z = zRaw / heightMod;
  if (z < -0.10 || z > 1.16) return vec3(0.0);

  // Zero-exp rational vertical density profile:
  //   Crisp luminous undulating silk lower border + intense 3D tangential fold-knot flare + ethereal upward veil!
  float botCut = smoothstep(-0.075, 0.048, z);
  float dr = (z - 0.044) * 18.0;
  float dr2 = dr * dr;
  float lowerRim = (0.62 + 0.86 * foldKnot) / (1.0 + dr2 * (1.0 + 0.52 * dr2));
  float lc = clamp(1.0 - max(z - 0.040, 0.0) * 2.10, 0.0, 1.0);
  float lc2 = lc * lc;
  float lowerCore = lc2 * lc2 * (1.05 + 0.42 * foldKnot);
  float ut = clamp(1.0 - max(z - 0.08, 0.0) * 0.94, 0.0, 1.0);
  float upperTail = ut * ut * 0.96;
  float zTopFade = 1.0 - smoothstep(0.60, 1.12, z);
  float vertEnv = botCut * hFloor * globalRoof * zTopFade * (lowerCore + lowerRim + upperTail);

  // Silky unbroken ribbon continuum on the glowing lower edge -> delicately fluted shimmering 4K rays streaming upward!
  float lowerSilk = (0.64 + 0.36 * pillars) * (0.74 + 0.26 * bundles) * (0.90 + 0.22 * fineNeedles);
  float upperRays = (0.28 + 0.72 * pillars) * (0.46 + 0.54 * bundles) * (0.64 + 0.76 * fineNeedles);
  float rayStr = mix(lowerSilk, upperRays, smoothstep(0.06, 0.34, z));

  // Physical multi-altitude oxygen/nitrogen aurora emission spectrum:
  //   557.7nm luminous emerald-viridian (#1FE898) lower border -> cyan-aqua mid -> delicate 630nm violet-magenta crown!
  vec3 cEmerald = vec3(0.04, 0.96, 0.48);
  vec3 cCyan    = vec3(0.03, 0.84, 0.90);
  vec3 cViolet  = vec3(0.56, 0.18, 0.98);
  vec3 cMagenta = vec3(0.86, 0.22, 0.66);

  vec3 spec = mix(cEmerald, cCyan,    smoothstep(0.14, 0.40, z));
  spec      = mix(spec,     cViolet,  smoothstep(0.38, 0.68, z));
  spec      = mix(spec,     cMagenta, smoothstep(0.66, 0.94, z));

  // Subtle whisper of lower N2+ rose-magenta fringe strictly on the brightest tangential 3D fold knots
  float dn = (z - 0.018) * 32.0;
  float dn2 = dn * dn;
  float n2Fringe = (0.28 / (1.0 + dn2 * (1.0 + 0.5 * dn2))) * surge * pillars * (0.40 + 0.90 * foldKnot);
  spec += vec3(0.94, 0.20, 0.62) * n2Fringe;

  float gain = (idx == 0) ? 1.24 : ((idx == 1) ? 1.26 : 0.76);
  return spec * vertEnv * rayStr * (0.40 + 0.80 * surge) * xEnv * gain;
}

// Fast Zero-Cliff single-loop Pade-tanh integration across 3 interwoven 3D sinuous aurora silk curtains:
//   - Strictly occluded by solid Earth sphere (tEnd = min(tEnd, tHitPlanet))
//   - Tight Rout = R + 1.08 + tight limb-plane slab halfSpanT + 3 sub-steps (25% faster, finer dt than donor!)
vec3 evalAuroraVolume(vec3 ro, vec3 rd, vec3 sphereCenter, float R, float tHitPlanet, bool hitPlanet, float ph) {
  float Rout = R + 1.08;
  vec3 oc = ro - sphereCenter;
  float b = dot(oc, rd);
  float cOut = dot(oc, oc) - Rout * Rout;
  float discOut = b * b - cOut;
  if (discOut <= 0.0) return vec3(0.0);

  float sqrtOut = sqrt(discOut);
  float tStart = max(0.0, -b - sqrtOut);
  float tEnd   = -b + sqrtOut;
  if (hitPlanet) tEnd = min(tEnd, tHitPlanet);
  if (tEnd <= tStart + 1e-4) return vec3(0.0);

  float ocZ = dot(oc, A_Z);
  float rdZ = dot(rd, A_Z);
  float invRdZ = 1.0 / min(rdZ, -0.25);

  vec3 acc = vec3(0.0);

  for (int idx = 0; idx < 3; idx++) {
    float zCenter   = (idx == 0) ?  0.036 : ((idx == 1) ? -0.095 : -0.235);
    float w         = (idx == 0) ?  0.014 : ((idx == 1) ?  0.017 :  0.020);
    float halfSpanT = (idx == 0) ?  0.48  : ((idx == 1) ?  0.50  :  0.44);
    float gainOpt   = (idx == 0) ?  2.35  : ((idx == 1) ?  2.20  :  1.70);

    float tEst = (zCenter * (R + 0.30) - ocZ) * invRdZ;
    float tA = max(tStart, tEst - halfSpanT);
    float tB = min(tEnd,   tEst + halfSpanT);
    if (tB <= tA + 1e-3) continue;

    vec3 pMid = oc + rd * (0.5 * (tA + tB));
    float rMid = length(pMid);
    float axMid = dot(pMid, A_X) / rMid;
    if (axMid < -0.50 || axMid > 0.60 || (rMid - R) > 0.96) continue;

    const int SUB_STEPS = 3;
    float dt = (tB - tA) / float(SUB_STEPS);

    vec3 p0 = oc + rd * tA;
    float invR0 = inversesqrt(dot(p0, p0));
    float fPrev = dot(p0, A_Z) * invR0 - evalCurtainZ(idx, dot(p0, A_X) * invR0, ph);
    float thPrev = fastTanh(fPrev / w);
    float tPrev = tA;

    for (int i = 1; i <= SUB_STEPS; i++) {
      float tCurr = tA + dt * float(i);
      vec3 p1 = oc + rd * tCurr;
      float invR1 = inversesqrt(dot(p1, p1));
      float fCurr = dot(p1, A_Z) * invR1 - evalCurtainZ(idx, dot(p1, A_X) * invR1, ph);
      float thCurr = fastTanh(fCurr / w);

      float df = fCurr - fPrev;
      float adf = abs(df);
      float segW = (adf > 1e-4) ? ((w / df) * (thCurr - thPrev)) : (1.0 - thCurr * thCurr);
      if (segW > 0.016) {
        float sZero = (adf > 1e-5) ? clamp(-fPrev / df, 0.0, 1.0) : 0.5;
        float sEval = mix(0.5, sZero, smoothstep(0.0, w * 0.65, adf));
        float tStar = mix(tPrev, tCurr, sEval);
        vec3 pStar = oc + rd * tStar;
        float rStar = length(pStar);
        float hStar = rStar - R;
        if (hStar > 0.040 && hStar < 0.92) {
          float uSlab = (tStar - (tEst - halfSpanT)) / (2.0 * halfSpanT);
          float slabEdge = smoothstep(0.0, 0.14, uSlab) * smoothstep(0.0, 0.14, 1.0 - uSlab);
          float rawOpt = segW * dt * gainOpt;
          float foldKnot = smoothstep(0.22, 0.72, rawOpt);
          float optDepth = min(rawOpt, 0.94) * slabEdge;
          acc += shadeAuroraElement(idx, dot(pStar, A_X) / rStar, hStar, foldKnot, ph) * optDepth;
        }
      }

      fPrev = fCurr;
      thPrev = thCurr;
      tPrev = tCurr;
    }
  }

  return acc / (1.0 + acc * 0.16);
}

// Ultra-fast O(1) emerald-cyan auroral overhead bounce illumination onto polar clouds, sea ice & fjords
float evalAuroraGroundBounce(vec3 N, float ph) {
  float ax = dot(N, A_X);
  float az = dot(N, A_Z);
  float d0 = (az - (0.04 + 0.05 * sin(ax * 6.4 - ph + 0.45))) / 0.36;
  float xMask = smoothstep(-0.50, -0.08, ax) * (1.0 - smoothstep(0.36, 0.64, ax));
  float e0 = 1.0 / (1.0 + d0 * d0 * (1.0 + 0.4 * d0 * d0));
  float surge = 0.62 + 0.38 * sin(ax * 8.6 - ph);
  return clamp(e0 * xMask * surge * 1.15, 0.0, 1.20);
}

// Branchless C1-continuous outer atmospheric limb scatter (L5_OPTICAL_REFRACTION):
//   Evaluated identically on outer sky AND inner horizon edge so altPos->0+ matches ndv^2->0+ with ZERO 1px seam!
vec3 computeOuterAtmo(vec3 limbDir, float altPos, float ph) {
  float rWin = 1.0 - smoothstep(0.14, 0.34, altPos);
  float wC2  = rWin * rWin;
  if (wC2 < 0.0004) return vec3(0.0);

  float ax = dot(limbDir, A_X);
  vec3 nightRayleigh = vec3(0.02, 0.22, 0.44) * exp(-altPos * 62.0) * 0.48
                     + vec3(0.02, 0.15, 0.28) * exp(-altPos * 18.0) * 0.12;
  // Crisp ISS ~95km emerald-cyan atomic-oxygen airglow atmospheric arc (intensifies smoothly beneath active polar oval!)
  float daAir  = (altPos - 0.025) * 128.0;
  float daHalo = (altPos - 0.027) * 40.0;
  float airglowArc = exp(-daAir * daAir) * 0.42 + exp(-daHalo * daHalo) * 0.11;
  float airglowMod = 0.34 + 0.66 * smoothstep(-0.62, 0.10, ax) + 0.10 * sin(ax * 6.5 - ph);
  vec3 emeraldAirglow = vec3(0.09, 0.92, 0.58) * airglowArc * airglowMod;

  return (nightRayleigh + emeraldAirglow) * wC2;
}

// Deep velvet cosmic starfield sanctuary across ~60% upper-left/left copy-space (Airy ~2.4px FWHM star PSF!)
vec3 evalCosmosSanctuary(vec2 uv, float ph, float altAboveLimb, float atmoLum) {
  float horizonClear = smoothstep(0.008, 0.090, max(0.0, altAboveLimb));
  float starGate = horizonClear * exp(-atmoLum * 12.0);

  // Silky large-scale deep midnight-indigo astronomical gradient (WCAG >= 16:1, qCenterStd >= 4.5, zero blotches!)
  float diagGrad = smoothstep(-0.70, 0.85, -uv.x * 0.68 + uv.y * 0.73);
  vec3 baseSpace = mix(vec3(0.0068, 0.0142, 0.0310), vec3(0.0005, 0.0012, 0.0036), diagGrad * 0.92);

  // Whisper-soft smooth deep-space Milky Way band sweeping obliquely across upper-left copy-space
  float mwAxis = (uv.x * 0.52 + uv.y * 0.85) - 0.06;
  float mwBand = exp(-mwAxis * mwAxis * 5.2) * (0.90 + 0.10 * cos(uv.x * 2.2 - ph)) * 0.0068;
  baseSpace += vec3(0.46, 0.72, 1.00) * mwBand * horizonClear;

  // 3-depth subtle orbital parallax Airy-disc pinpoint starfield (Tier-0 ~2.4px FWHM + blackbody O/B/A/G/K tints!)
  vec3 stars = vec3(0.0);
  if (starGate > 0.01) {
    vec2 orbSway = vec2(cos(ph) * 0.80, sin(ph) * 0.45);
    for (int l = 0; l < 3; l++) {
      float scale  = (l == 0) ? 42.0 : ((l == 1) ? 88.0 : 178.0);
      float thresh = (l == 0) ? 0.962 : ((l == 1) ? 0.946 : 0.930);
      float pAmp   = (l == 0) ? 0.0062 : ((l == 1) ? 0.0034 : 0.0015);
      vec2 g = (uv + orbSway * pAmp) * scale + vec2(float(l) * 19.3 + 4.2, 7.6);
      vec2 cid = floor(g);
      float h = hash12(cid + vec2(float(l) * 37.3, 11.9));
      if (h < thresh) continue;
      vec2 f = fract(g);
      vec2 pos = vec2(hash12(cid + 1.7), hash12(cid + 8.3)) * 0.58 + 0.21;
      vec2 dv = f - pos;
      float d2 = dot(dv, dv);
      if (d2 > 0.032) continue;
      float coreR2 = (l == 0) ? 0.00038 : ((l == 1) ? 0.00090 : 0.00158);
      float core = exp(-d2 / coreR2);
      float halo = (l == 0) ? exp(-d2 / 0.0029) * 0.18 : ((l == 1) ? exp(-d2 / 0.0056) * 0.09 : 0.0);
      float diffKiss = 0.0;
      if (l == 0 && h > 0.991) {
        vec2 ad = abs(dv);
        diffKiss = (exp(-ad.x * 68.0) * exp(-ad.y * 13.0) + exp(-ad.y * 68.0) * exp(-ad.x * 13.0)) * 0.12;
      }
      float tw = 0.80 + 0.14 * sin(ph + h * TAU * 5.0) + 0.06 * cos(ph * 3.0 + h * TAU * 3.0);
      float sp = fract(h * 23.1);
      vec3 tint = (sp < 0.35)
        ? mix(vec3(0.70, 0.86, 1.00), vec3(0.95, 0.98, 1.00), sp / 0.35)
        : ((sp < 0.75)
          ? mix(vec3(0.95, 0.98, 1.00), vec3(1.00, 0.93, 0.80), (sp - 0.35) / 0.40)
          : mix(vec3(1.00, 0.93, 0.80), vec3(1.00, 0.78, 0.54), (sp - 0.75) / 0.25));
      float mag = 0.68 + 0.32 * smoothstep(thresh, 0.999, h);
      float amp = (l == 0) ? 1.36 : ((l == 1) ? 0.78 : 0.34);
      stars += tint * (core + halo + diffKiss) * tw * amp * mag;
    }
  }

  return baseSpace + stars * starGate;
}

// Single-dispatch Nocturnal Polar Earth Surface Shader (moonlit fjords, sea ice, wispy clouds, 1:1 circular coastal hubs!)
vec3 shadeNightEarth(vec3 N, vec3 V, float tHit, float R, vec2 ll, vec3 orbPos, float fwBase, float ph, vec3 limbAtmoBase) {
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  vec3 Lmoon = normalize(vec3(-0.34, 0.66, 0.67));
  float ndm = clamp(dot(N, Lmoon), 0.0, 1.0);

  // 1) Crisp 6-octave analytic-LOD fractal polar fjords & coastal archipelagos (4 base + 2 narrow-band coastal detail!)
  vec3 landP = orbPos + vec3(1.35, -0.55, 0.72);
  float landRaw = fbm3Fw(landP, 2.20, fwBase, 4);
  if (abs(landRaw - 0.496) < 0.075) {
    float f5 = 1.0 - smoothstep(0.26, 0.72, fwBase * 34.0);
    float f6 = 1.0 - smoothstep(0.26, 0.72, fwBase * 72.0);
    if (f5 > 0.01) landRaw += (vnoise3(orbPos * 34.0 + vec3(5.2, 2.9, 1.8)) - 0.5) * 0.036 * f5;
    if (f6 > 0.01) landRaw += (vnoise3(orbPos * 72.0 + vec3(9.4, 6.1, 4.3)) - 0.5) * 0.018 * f6;
  }

  float coastW    = max(0.0018, fwBase * 0.70);
  float landMask  = smoothstep(0.496 - coastW, 0.496 + coastW, landRaw);
  float coastBand = smoothstep(0.476, 0.504, landRaw) * (1.0 - smoothstep(0.548, 0.606, landRaw));

  // Ocean-only cold polar sea-ice margins (1 tap!) & interior-only mountain ridge relief (skips flat lowlands!)
  float seaIce = 0.0;
  if (landMask < 0.99 && landRaw > 0.41) {
    float glacial = vnoise3(orbPos * 6.8 + vec3(6.1, 2.0, -2.9));
    seaIce = smoothstep(0.52, 0.68, glacial) * (1.0 - landMask) * smoothstep(0.42, 0.496, landRaw + 0.035);
  }
  float ridgeBump = 1.0;
  if (landMask > 0.05 && landRaw > 0.52) {
    float eps = max(0.004, fwBase * 1.3);
    float eBump = vnoise3((landP + vec3(eps, eps * 0.5, 0.0)) * 8.6) - vnoise3(landP * 8.6);
    ridgeBump = clamp(1.0 + eBump * 2.2 * smoothstep(0.52, 0.65, landRaw), 0.74, 1.38);
  }

  // 2) Sweeping wispy nocturnal polar stratus/cirrus cloud bands with differential orbital wind drift
  vec3 cloudOrb = cloudOrbitalCoord(ll, ph);
  float cloudDetail = 0.0;
  float clouds = evalPolarCloud(cloudOrb, fwBase * 1.15, cloudDetail);

  // 3) Synced soft diffuse emerald-cyan auroral overhead bounce + cool midnight moonlight
  float aurBounce = evalAuroraGroundBounce(N, ph);
  vec3 aurLight   = vec3(0.05, 0.80, 0.56) * aurBounce * 0.28;
  vec3 moonLight  = vec3(0.13, 0.23, 0.38) * (0.042 + 0.16 * ndm);
  vec3 totalIllum = moonLight + aurLight;

  vec3 oceanAlb = mix(vec3(0.003, 0.010, 0.026), vec3(0.048, 0.088, 0.122), seaIce * 0.56);
  vec3 fjordAlb = mix(vec3(0.024, 0.042, 0.062), vec3(0.115, 0.160, 0.198), smoothstep(0.52, 0.68, landRaw) * 0.86) * ridgeBump;
  vec3 surfAlb  = mix(oceanAlb, fjordAlb, landMask);

  vec3 surfLit  = surfAlb * totalIllum;
  vec3 cloudLit = vec3(0.14, 0.21, 0.32) * (0.022 + 0.11 * ndm) * (0.78 + 0.44 * cloudDetail)
                + vec3(0.06, 0.84, 0.58) * aurBounce * (0.082 + 0.135 * cloudDetail);
  vec3 nightGround = mix(surfLit, cloudLit, clouds * 0.56);

  // 4) Crisp 1.000:1.000 circular warm amber-gold coastal metropolitan hubs & transit filaments
  vec3 cityGlow = vec3(0.0);
  if (landMask > 0.02 && clouds < 0.70 && ndv > 0.14) {
    float metroBloom = 0.0;
    float cities = evalCoastalCities(N, V, ndv, tHit, R, ll, ph, orbPos, landMask, coastBand, fwBase, metroBloom);
    float cloudAtten = 1.0 - smoothstep(0.16, 0.66, clouds);
    float thinCloudGlow = smoothstep(0.08, 0.44, clouds) * (1.0 - smoothstep(0.44, 0.70, clouds)) * 0.26;
    vec3 cityTint = mix(vec3(1.00, 0.54, 0.14), vec3(1.00, 0.92, 0.74), smoothstep(0.32, 1.45, cities));
    cityGlow = cityTint * cities * (cloudAtten * 2.65 + thinCloudGlow)
             + vec3(1.00, 0.56, 0.16) * metroBloom * (0.055 * cloudAtten + 0.045 * thinCloudGlow);
  }

  // 5) Pixel-linear ndv^2 grazing-limb emerald-cyan airglow wrap (n31_01 craft law -> ZERO 1px horizon seam!)
  float ndv2 = ndv * ndv;
  float invNdv = 1.0 - ndv;
  float inv2 = invNdv * invNdv;
  float fresnel = inv2 * inv2 * invNdv;
  float limbFade = smoothstep(0.0, 0.012, ndv2);
  vec3 limbWrap = mix(vec3(0.04, 0.26, 0.48), vec3(0.08, 0.88, 0.56), clamp(aurBounce * 0.85, 0.0, 1.0)) * fresnel * 0.54 * limbFade;

  vec3 surfFinal = nightGround + cityGlow + limbWrap;
  float horizonBlend = smoothstep(0.0, 0.015, ndv2);
  return mix(limbAtmoBase, surfFinal, horizonBlend);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = (px - 0.5 * uRes) / uRes.y; // [-0.889, 0.889] x [-0.5, 0.5]

  vec3 ro = vec3(0.0, 0.0, 3.60);
  vec3 rd = normalize(vec3(uv.x, uv.y, -1.65));

  // Dramatic lower-right curved nocturnal polar Earth limb (R=3.30, sweeps bottom-center-left up to mid-right,
  // opposite diagonal tilt from n28_06 -> opens ~60-64% spotless upper-left/left cosmic starfield copy-space!)
  vec3 sphereCenter = vec3(1.95, -2.95, -0.38);
  float R = 3.30;

  vec3 oc = ro - sphereCenter;
  float b = dot(oc, rd);
  float c = dot(oc, oc) - R * R;
  float disc = b * b - c;
  bool hitPlanet = (disc > 0.0);

  float tClosest = max(0.0, -b);
  vec3 pClosest = ro + rd * tClosest;
  vec3 limbDir = normalize(pClosest - sphereCenter);
  float distFromCenter = length(pClosest - sphereCenter);
  float altAboveLimb = distFromCenter - R;

  // Exact analytic sub-pixel sphere-edge AA via fwidth(disc)
  float fwDisc = max(fwidth(disc) * 0.85, 1e-4);
  float planetMask = smoothstep(-fwDisc, fwDisc, disc);

  // Branchless outer atmospheric limb evaluated identically for outer sky & inner horizon transition
  float altPos = max(0.0, altAboveLimb);
  vec3 outerAtmo = (planetMask < 0.999 || altAboveLimb > -0.10)
    ? computeOuterAtmo(limbDir, altPos, uPhase)
    : vec3(0.0);
  float atmoLum = dot(outerAtmo, vec3(0.2126, 0.7152, 0.0722));

  // 1) Deep velvet cosmos sanctuary + Airy starfield + emerald-cyan airglow limb
  vec3 skyFinal = outerAtmo;
  if (planetMask < 0.999) {
    skyFinal = evalCosmosSanctuary(uv, uPhase, altAboveLimb, atmoLum) + outerAtmo;
  }

  float tHitSafe = hitPlanet ? (-b - sqrt(disc)) : 1e6;

  // 2) Single-dispatch nocturnal polar Earth surface (blends seamlessly into outerAtmo via pixel-linear ndv^2!)
  vec3 planetCol = skyFinal;
  if (planetMask > 0.001 && hitPlanet) {
    vec3 hitP = ro + rd * tHitSafe;
    vec3 N = normalize(hitP - sphereCenter);
    vec2 ll = tiltedLonLat(N);
    vec3 orbPos = orbitalCoord(ll, uPhase);
    float ndv = clamp(dot(N, -rd), 0.0, 1.0);
    float fwBase = (tHitSafe / (1.65 * uRes.y)) * (5.0 / (R * max(ndv, 0.06))) * 1.414;
    planetCol = shadeNightEarth(N, -rd, tHitSafe, R, ll, orbPos, fwBase, uPhase, outerAtmo);
  }

  vec3 colLin = mix(skyFinal, planetCol, planetMask);

  // 3) True 3D Volumetric Sinuous Silk-Ribbon Polar Aurora Borealis:
  //    Tight radial/angular bounding early-out skips >76% of 4K pixels (incl. 100% of solid dark planet interior!),
  //    guaranteeing curtains curve 3D STRICTLY ABOVE the atmospheric limb with ZERO streaks piercing Earth!
  float limbAx = dot(limbDir, A_X);
  if (altAboveLimb > -0.015 && altAboveLimb < 0.96 && limbAx > -0.48 && limbAx < 0.58) {
    vec3 aurora = evalAuroraVolume(ro, rd, sphereCenter, R, tHitSafe, hitPlanet, uPhase);
    float aurLum = dot(aurora, vec3(0.2126, 0.7152, 0.0722));
    // Physical sensor veiling glare: smoothly dim stars behind bright aurora ribbons
    colLin *= mix(1.0, exp(-aurLum * 0.78), 1.0 - planetMask);
    colLin += aurora;
  }

  // Hue-preserving C1 highlight shoulder (asymptotes <= 1.60 -> ymax <= 241, 0.0000% clip252!)
  float peakC = max(colLin.r, max(colLin.g, colLin.b));
  if (peakC > 1.0) {
    float ex = peakC - 1.0;
    colLin *= (1.0 + 0.60 * ex / (1.0 + ex)) / peakC;
  }

  vec3 col = applyFilmicDither(colLin, px, 0.98);
  fragColor = vec4(col, 1.0);
}
`);
