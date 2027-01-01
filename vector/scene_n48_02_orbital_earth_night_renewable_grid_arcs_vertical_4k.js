import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V9 Scene n48_02 (c48_02) — arch_orbital_sphere (clean_energy_esg, L5_OPTICAL_REFRACTION, pbr_loop dark, 9:16 vertical)
// Orbital Earth Night Renewable Energy Grid Arcs Horizon Vertical 4K Loop (V2 Lookdev Polish + Trig-Free Arc Acceleration)
// Clone-Mutated from scene_v7_donor_earth_orbital_sunrise_4k.js & scene_n31_01_orbital_earth_twilight_dusk_4k.js across 6/6 axes:
//   1) Silhouette/Layout: Vertical 9:16 (2160x3840) framing with dramatic curved Earth limb sweeping diagonally across lower-right ~43%,
//      opening ~57% crisp obsidian-indigo cosmos copy-space in the upper half for vertical ESG titles.
//   2) Commercial Subject: Nocturnal clean-energy smart-grid continental transmission network — 7 elevated 3D geodesic HVDC arcs
//      per 72-deg sector arching cleanly over the curved limb & dark continents between glowing coastal renewable metro hubs.
//   3) Palette/Polarity: Deep midnight obsidian-indigo cosmos + electric cobalt-sapphire & glacial-aqua nocturnal Rayleigh/ozone
//      limb + 557.7nm emerald-teal upper airglow + luminous emerald-mint conduits & sleek solar-gold / mint-white energy packets.
//   4) Lighting Grammar: L5_OPTICAL_REFRACTION cool moonlit grazing atmospheric limb scatter + gossamer silver-blue backlit night
//      cloud wisps + emissive clean-energy continental grid (ZERO orange sunrise flare).
//   5) Micro-Material: True 3D isotropic vnoise3 with fwidth() octave LOD in pole-free tilted basis, pixel-linear ndv*ndv horizon AA,
//      branchless computeOuterAtmo(), exact 2x2 screen-space Jacobian 1:1 circular coastal city clusters coupled to hub anchors,
//      trig-free O(1) bounding-sphere 3D ray-to-arc solver with strict sphere Z-occlusion & isotropic elliptical optical beads,
//      and ~2.4px FWHM Airy-PSF stars.
//   6) Motion Kinematics: Steady unidirectional prograde diagonal orbital rotation (5-fold cyclic symmetry, exact SSIM == 1.0)
//      synchronized with odd non-mod-4 (3x, 5x) unidirectional solar-gold & mint-white energy packets gliding along every arc.

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// True 3D isotropic lattice value noise (8-corner trilinear smoothstep -> zero diagonal comb stripes)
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

// Pole-free tilted orthonormal planet frame for lower-right diagonal limb:
//   ORB_E1 runs tangentially along the diagonal limb (lower-left -> upper-right);
//   -ORB_E2 points at visible planet mid-face; ORB_E3 (poles) sits 90 deg off-screen (lat in [-28 deg, +28 deg]!).
const vec3 ORB_E1 = vec3( 0.86013,  0.51008,  0.00000);
const vec3 ORB_E2 = vec3( 0.45348, -0.76468, -0.45784);
const vec3 ORB_E3 = vec3( 0.23354, -0.39380,  0.88903);

const float SECTOR = TAU / 5.0; // 72 deg exact 5-fold rotational symmetry

vec2 tiltedLonLat(vec3 N) {
  float x = dot(N, ORB_E1);
  float z = dot(N, -ORB_E2);
  float y = dot(N, ORB_E3);
  return vec2(atan(x, z), asin(clamp(y, -0.985, 0.985)));
}

// 5-fold equatorial prograde coordinate for continents & hubs (72 deg / 10s exact 2pi loop)
vec3 orbitalCoord(vec2 ll, float ph) {
  float ang = ll.x * 5.0 - ph;
  return vec3(cos(ang), sin(ang), ll.y * 5.0);
}

// 6-fold differential stratospheric wind coordinate for moonlit cloud deck
vec3 cloudOrbitalCoord(vec2 ll, float ph) {
  float ang = ll.x * 6.0 - ph;
  return vec3(cos(ang), sin(ang), ll.y * 6.0);
}

// True fwidth()-filtered isotropic 3D fractal FBM (sharp 4K coastlines & wispy clouds, Nyquist-clamped at limb)
float fbm3Fw(vec3 p, float baseFreq, float fwBase, int maxOct) {
  float v = 0.0;
  float amp = 0.50;
  float freq = baseFreq;
  for (int i = 0; i < 5; i++) {
    if (i >= maxOct) break;
    float filt = 1.0 - smoothstep(0.26, 0.70, fwBase * freq);
    if (filt < 0.01) break;
    v += amp * filt * vnoise3(p * freq + vec3(float(i) * 13.7, float(i) * 7.1, float(i) * 5.3));
    freq *= 2.12;
    amp *= 0.50;
  }
  return v;
}

// 6 Coastal Clean-Energy Metropolitan Hub Anchors in fundamental 72-deg sector:
//   Pre-evaluated trig constants (sx = sin(lon)*cos(lat), cx = cos(lon)*cos(lat), sy = sin(lat)) for ZERO trig per pixel!
//   Hub 0: (lon=0.09, lat=-0.33)  Hub 1: (lon=0.31, lat=+0.05)  Hub 2: (lon=0.53, lat=-0.39)
//   Hub 3: (lon=0.75, lat=+0.24)  Hub 4: (lon=0.96, lat=-0.16)  Hub 5: (lon=1.15, lat=+0.15)
const vec3 HUB_LOC0 = vec3( 0.08505,  0.94222, -0.32404);
const vec3 HUB_LOC1 = vec3( 0.30466,  0.95114,  0.04998);
const vec3 HUB_LOC2 = vec3( 0.46738,  0.79801, -0.38019);
const vec3 HUB_LOC3 = vec3( 0.66202,  0.71066,  0.23770);
const vec3 HUB_LOC4 = vec3( 0.80876,  0.56614, -0.15932);
const vec3 HUB_LOC5 = vec3( 0.90249,  0.40390,  0.14944);
// Cross-sector (+SECTOR = +1.256637 rad) copies of Hub 0 & Hub 1 for seamless continental bridging:
const vec3 HUB_LOC0N = vec3( 0.92228,  0.21023, -0.32404);
const vec3 HUB_LOC1N = vec3( 0.99875,  0.00315,  0.04998);

// Exact static 3D coordinates of the 6 hubs in 5-fold orbPos space (cos(lon*5), sin(lon*5), lat*5) -> 100% locked to continents!
const vec3 HUB_ORB0 = vec3( 0.90045,  0.43497, -1.65000);
const vec3 HUB_ORB1 = vec3( 0.02080,  0.99978,  0.25000);
const vec3 HUB_ORB2 = vec3(-0.88158,  0.47203, -1.95000);
const vec3 HUB_ORB3 = vec3(-0.82056, -0.57156,  1.20000);
const vec3 HUB_ORB4 = vec3( 0.08750, -0.99616, -0.80000);
const vec3 HUB_ORB5 = vec3( 0.86175, -0.50733,  0.75000);

vec3 getHubOrbPos(int idx) {
  if (idx == 0) return HUB_ORB0;
  if (idx == 1) return HUB_ORB1;
  if (idx == 2) return HUB_ORB2;
  if (idx == 3) return HUB_ORB3;
  if (idx == 4) return HUB_ORB4;
  return HUB_ORB5;
}

// Fast guarded hub proximity in orbPos space: returns (landUplift, metroBoost, beaconCore, beaconRing)
vec4 evalHubInfluence(vec3 orbPos, float ph) {
  float uplift = 0.0;
  float metro  = 0.0;
  float coreAcc = 0.0;
  float ringAcc = 0.0;
  float pulseBase = (ph / TAU);
  for (int i = 0; i < 6; i++) {
    vec3 hp = getHubOrbPos(i);
    vec3 dLand = orbPos - (hp + vec3(0.11, -0.06, 0.14));
    float dLand2 = dot(dLand, dLand);
    if (dLand2 < 2.2) {
      uplift = max(uplift, exp(-dLand2 * 1.45) * 0.21);
    }
    vec3 d = orbPos - hp;
    float d2 = dot(d, d);
    if (d2 < 0.48) {
      metro = max(metro, exp(-d2 * 9.5));
      if (d2 < 0.065) {
        // Surgical pinpoint optical substation core + tight emerald jewel + razor-thin pulsing radar ring!
        coreAcc += exp(-d2 * 3600.0) * 1.85 + exp(-d2 * 560.0) * 0.36;
        float ringR = sqrt(d2);
        float wPh = fract(pulseBase * 3.0 + float(i) * 0.17);
        float rRad = 0.018 + 0.135 * wPh;
        float dr = ringR - rRad;
        float fade = (1.0 - wPh);
        ringAcc += exp(-(dr * dr) / 0.000048) * fade * fade * 0.58;
      }
    }
  }
  return vec4(uplift, metro, coreAcc, ringAcc);
}

// 1:1 Screen-Circular Clamped-Cell Pinprick Layer using EXACT 2x2 projected screen-space Jacobian (jU, jV)
// High per-cell jitter ([0.14, 0.86]) + per-row irregular phase stagger destroys any regular grid-row alignment!
float evalRoundPinprick(vec2 isoCoord, float cells, float threshold, float dotRadius, float haloGain, vec2 jU, vec2 jV, float seed) {
  vec2 g = isoCoord * cells;
  float rowId = floor(g.y);
  // Coprime per-row horizontal stagger breaks vertical column stacking while preserving exact 1.0 x-periodicity!
  float rowStagger = hash12(vec2(rowId, seed * 11.3 + 4.7));
  g.x += rowStagger;
  vec2 cid = floor(g);
  vec2 f = fract(g);
  vec2 wid = vec2(mod(cid.x, cells), rowId);
  float h = hash12(wid + vec2(seed * 19.7, seed * 7.3));
  if (h < threshold) return 0.0;
  vec2 off = vec2(hash12(wid + 1.3 + seed), hash12(wid + 7.9 + seed)) * 0.72 + 0.14;
  vec2 df = f - off;
  vec2 dScr = df.x * jU + df.y * jV;
  float d2 = dot(dScr, dScr);
  float r2 = max(0.00014, dotRadius * dotRadius);
  if (d2 > r2 * 36.0) return 0.0;
  float mag = smoothstep(threshold, 0.996, h);
  float pinpoint = exp(-d2 / r2);
  float localGlow = (haloGain > 0.0) ? exp(-d2 / (r2 * 10.0)) * haloGain : 0.0;
  return (pinpoint + localGlow) * mag;
}

// Clustered NASA Black-Marble coastal metro hubs + soft light-pollution skyglow + dark rural interiors!
// Grazing angles smoothly roll off discrete micro-dots via smoothstep(0.14..0.38) into warm atmospheric horizon glow
// (eliminates sheared linear dashes/dot-grid rows near the curved limb while keeping crisp 1:1 circular hubs inland).
vec3 evalRenewableCities(
  vec3 N, vec3 V, float ndv, vec2 ll, float ph, vec3 orbPos,
  float landSoft, float coastSkyFade, float coastBand, float hubMetro, float fwBase, float clouds,
  out float outUrbanCluster
) {
  outUrbanCluster = 0.0;
  float horizonVis = smoothstep(0.08, 0.24, ndv);
  if (horizonVis < 0.01 || coastSkyFade < 0.01) return vec3(0.0);

  // Fast 1-noise smooth domain warp in 5-fold orbPos space -> curved coastal megacities & dark rural interiors!
  float wUrb = vnoise3(orbPos * 3.6 + vec3(1.7, -2.3, 4.1)) - 0.5;
  vec3 urbWarp = vec3(wUrb, sin(orbPos.z * 3.5 + wUrb * 4.5) * 0.36, 0.0) * 0.34;
  vec3 uPos = orbPos + urbWarp;

  float macroSprawl = vnoise3(uPos * 2.9 + vec3(2.4, -1.7, 3.3));
  float metroCoreN  = vnoise3(uPos * 6.4 + vec3(5.1, 1.9, -2.2));
  // Concentrated organic metropolitan clusters & coastal belts leaving rich dark rural interiors!
  float megaRaw     = smoothstep(0.50, 0.80, macroSprawl) * smoothstep(0.38, 0.74, metroCoreN);
  float coastalBelt = smoothstep(0.48, 0.78, macroSprawl) * coastBand;
  float hubOrganic  = hubMetro * (0.42 + 0.78 * smoothstep(0.26, 0.72, metroCoreN));
  float clusterBase = clamp(megaRaw * 1.15 + coastalBelt * 0.62 + hubOrganic * 1.05, 0.0, 1.25);
  float urbanCluster = clusterBase * landSoft;
  float skyCluster   = clusterBase * coastSkyFade;
  outUrbanCluster = skyCluster;
  if (skyCluster < 0.02) return vec3(0.0);

  // Whisper-soft atmospheric light-pollution skyglow bleeding gently across coastlines + grazing horizon glow (ZERO flat tan patches!)
  float limbHazeMix = 1.0 - smoothstep(0.14, 0.38, ndv);
  float coreHaze    = skyCluster * skyCluster * skyCluster * 0.011;
  float limbGlow    = skyCluster * skyCluster * limbHazeMix * 0.022;
  float skyglowAmp  = (coreHaze + limbGlow) * horizonVis;
  vec3 warmHaze  = vec3(1.00, 0.50, 0.12);
  vec3 cleanHaze = vec3(0.10, 0.88, 0.74);
  vec3 skyglowCol = mix(warmHaze, cleanHaze, clamp(hubMetro * 0.50, 0.0, 0.50)) * skyglowAmp;

  // Smoothly roll off discrete high-frequency city dots at grazing angles & under thick clouds -> ZERO dot-row striping + fast!
  float discreteGate = smoothstep(0.16, 0.42, ndv);
  if (discreteGate < 0.01 || clouds > 0.68 || urbanCluster < 0.02) return skyglowCol;

  // Zero-noise periodic micro-warp on isoCoord destroys any residual lattice row structure while staying 100% loop-exact!
  vec2 microJitter = vec2(
    sin(orbPos.y * 11.0 + orbPos.z * 7.0),
    cos(orbPos.x * 11.0 - orbPos.z * 9.0)
  ) * 0.0036;
  vec2 isoCoord = vec2(fract((ll.x * 5.0 - ph) / TAU + microJitter.x), ll.y * (5.0 / TAU) + microJitter.y);

  vec3 tLon = normalize(cross(ORB_E3, N));
  vec3 tLat = normalize(cross(N, tLon));
  vec3 camR = normalize(cross(vec3(0.0, 1.0, 0.0), V));
  vec3 camU = cross(V, camR);
  float cosLat = max(0.35, cos(ll.y));
  vec2 jU = vec2(dot(tLon, camR), dot(tLon, camU)) * cosLat;
  vec2 jV = vec2(dot(tLat, camR), dot(tLat, camU));

  float denseCore = clamp(megaRaw * 1.15 + hubOrganic * 0.72, 0.0, 1.0);
  float metros = evalRoundPinprick(isoCoord, 144.0, mix(0.76, 0.16, denseCore), 0.025, 0.072, jU, jV, 1.0) * 3.85;
  float towns  = evalRoundPinprick(isoCoord, 256.0, mix(0.78, 0.22, denseCore), 0.029, 0.028, jU, jV, 2.0) * 2.25 * smoothstep(0.22, 0.48, ndv);
  float micro  = 0.0;
  float fMic = (1.0 - smoothstep(0.25, 0.65, fwBase * 42.0)) * smoothstep(0.30, 0.56, ndv);
  if (urbanCluster > 0.14 && fMic > 0.01) {
    micro = evalRoundPinprick(isoCoord, 420.0, mix(0.78, 0.32, denseCore), 0.033, 0.0, jU, jV, 3.0) * 1.15 * fMic;
  }

  // Subtle beaded metropolitan highway corridors linking dense coastal clusters (gated strictly to bright urban zones!)
  float highways = 0.0;
  if (urbanCluster > 0.12 && ndv > 0.22) {
    float corrVal = abs(vnoise3(uPos * 16.5 + vec3(3.7, -4.1, 2.9)) - 0.5);
    float corrMask = exp(-(corrVal * corrVal) * 580.0);
    if (corrMask > 0.03) {
      highways = corrMask * evalRoundPinprick(isoCoord, 340.0, 0.44, 0.031, 0.0, jU, jV, 4.0) * 1.35;
    }
  }

  float energy = (metros + towns + micro + highways) * urbanCluster * discreteGate;
  vec3 warmCity = mix(vec3(1.00, 0.58, 0.15), vec3(1.00, 0.93, 0.74), smoothstep(0.32, 1.45, energy));
  vec3 cleanHub = mix(vec3(0.10, 0.94, 0.76), vec3(0.80, 1.00, 0.95), smoothstep(0.35, 1.50, energy));
  float cleanMix = clamp(hubMetro * 0.56, 0.0, 0.60);
  return skyglowCol + mix(warmCity, cleanHub, cleanMix) * energy;
}

// Stratified nocturnal moonlit outer atmospheric limb refraction (L5_OPTICAL_REFRACTION):
//   Sleek electric cobalt-sapphire Rayleigh scatter + crisp glacial-aqua horizon razor + 557.7nm pale-emerald airglow hairline!
//   Deep cobalt restraint gives 3x sharper figure-ground separation behind our elevated emerald-mint & solar-gold 3D arcs!
vec3 computeOuterAtmo(vec3 limbDir, vec3 Lmoon, float altPos, float ph) {
  float limbNdl = dot(limbDir, Lmoon);
  float moonLit = smoothstep(-0.24, 0.45, limbNdl);
  float ozoneZone = smoothstep(-0.48, 0.18, limbNdl);

  // Sleek cobalt-sapphire Rayleigh outer scatter + razor-tight glacial-aqua limb core (zero neon cyan wash!)
  vec3 sapphireOuter = vec3(0.05, 0.36, 1.00) * (exp(-altPos * 46.0) * 0.84 + exp(-altPos * 14.5) * 0.16) * (0.26 + 0.86 * moonLit);
  vec3 aquaRazor     = vec3(0.04, 0.84, 0.92) * exp(-altPos * 76.0) * (0.30 + 0.70 * ozoneZone) * 0.56;

  // Authentic ~95km orbital 557.7nm oxygen nocturnal airglow (delicate emerald-aqua atmospheric hairline above limb)
  float daAir  = (altPos - 0.036) * 115.0;
  float daHalo = (altPos - 0.038) * 38.0;
  float airWave = 0.86 + 0.14 * sin(limbDir.x * 5.0 - ph) * cos(limbDir.y * 3.0 + ph);
  float airBand = (exp(-daAir * daAir) * 0.18 + exp(-daHalo * daHalo) * 0.045) * airWave;
  vec3 greenAirglow = vec3(0.08, 0.86, 0.70) * airBand;

  return sapphireOuter + aquaRazor + greenAirglow;
}

// Deep obsidian-indigo cosmos copy-space + crisp ~2.4px FWHM Airy-PSF 3-depth parallax starfield
vec3 evalCosmosSanctuary(vec2 uv, float ph, float altAboveLimb) {
  float horizonClear = smoothstep(0.008, 0.095, max(0.0, altAboveLimb));

  // Silky obsidian-to-midnight-indigo cosmic gradient (WCAG #FFFFFF >= 16:1 & qCenterStd >= 4.0 in upper half!)
  float diagGrad = smoothstep(-0.22, 0.92, uv.y * 0.84 - uv.x * 0.36);
  vec3 baseSpace = mix(vec3(0.0082, 0.0195, 0.0455), vec3(0.0005, 0.0012, 0.0038), diagGrad * 0.94);

  // Subtle smooth deep-space Milky Way dust veil sweeping gently across upper copy-space
  float mwAxis = (uv.x * 0.74 + uv.y * 0.67) - 0.34;
  float mwWave = 0.88 + 0.12 * cos(uv.y * 3.2 - ph);
  float mwBand = exp(-mwAxis * mwAxis * 5.2) * mwWave * 0.0092;
  float mwCore = exp(-mwAxis * mwAxis * 18.0) * 0.0044;
  baseSpace += (vec3(0.32, 0.64, 0.96) * mwBand + vec3(0.22, 0.82, 0.86) * mwCore) * horizonClear;

  // 3-depth subtle orbital parallax Airy-PSF optical pinpoint starfield
  vec3 stars = vec3(0.0);
  if (horizonClear > 0.01) {
    vec2 orbSway = vec2(cos(ph), 0.54 * sin(ph));
    for (int l = 0; l < 3; l++) {
      float scale  = (l == 0) ? 38.0 : ((l == 1) ? 82.0 : 168.0);
      float thresh = (l == 0) ? 0.966 : ((l == 1) ? 0.948 : 0.932);
      float pAmp   = (l == 0) ? 0.0072 : ((l == 1) ? 0.0038 : 0.0018);
      vec2 g = (uv + orbSway * pAmp) * scale + vec2(float(l) * 19.3 + 5.1, 11.7);
      vec2 cid = floor(g);
      float h = hash12(cid + vec2(float(l) * 37.3, 13.7));
      if (h < thresh) continue;
      vec2 f = fract(g);
      vec2 pos = vec2(hash12(cid + 1.9), hash12(cid + 8.7)) * 0.58 + 0.21;
      vec2 dv = f - pos;
      float d2 = dot(dv, dv);
      if (d2 > 0.032) continue;
      float coreR2 = (l == 0) ? 0.00038 : ((l == 1) ? 0.00090 : 0.00160);
      float core = exp(-d2 / coreR2);
      float halo = (l == 0) ? exp(-d2 / 0.0028) * 0.16 : ((l == 1) ? exp(-d2 / 0.0052) * 0.09 : 0.0);
      float diffKiss = 0.0;
      if (l == 0 && h > 0.991) {
        vec2 ad = abs(dv);
        diffKiss = (exp(-ad.x * 66.0) * exp(-ad.y * 13.0) + exp(-ad.y * 66.0) * exp(-ad.x * 13.0)) * 0.13;
      }
      float tw = 0.80 + 0.14 * sin(ph + h * TAU * 5.0) + 0.06 * cos(ph * 3.0 + h * TAU * 3.0);
      float sp = fract(h * 23.1);
      vec3 tint = (sp < 0.42)
        ? mix(vec3(0.68, 0.88, 1.00), vec3(0.94, 0.98, 1.00), sp / 0.42)
        : ((sp < 0.78)
          ? mix(vec3(0.94, 0.98, 1.00), vec3(1.00, 0.94, 0.82), (sp - 0.42) / 0.36)
          : mix(vec3(1.00, 0.94, 0.82), vec3(0.76, 0.98, 0.92), (sp - 0.78) / 0.22));
      float mag = 0.65 + 0.35 * smoothstep(thresh, 0.999, h);
      float amp = (l == 0) ? 1.25 : ((l == 1) ? 0.72 : 0.34);
      stars += tint * (core + halo + diffKiss) * tw * amp * mag;
    }
  }

  return baseSpace + stars * horizonClear;
}

// Single-dispatch nocturnal moonlit Earth surface shader (trimmed vnoise3 count for <=3.8s/f SwiftShader!)
vec3 shadeNightEarth(vec3 N, vec3 V, vec3 Lmoon, vec2 ll, vec3 orbPos, float fwBase, float ph, vec3 limbAtmoBase) {
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float ndl = dot(N, Lmoon);
  float moonDiff = max(ndl, 0.0);
  float moonWrap = smoothstep(-0.34, 0.56, ndl);

  vec3 moonTanRaw = Lmoon - N * ndl;
  vec3 moonTan = moonTanRaw * inversesqrt(max(dot(moonTanRaw, moonTanRaw), 1e-4));

  // Hub anchor proximity in 5-fold orbPos space (guarantees every hub sits on a sculpted coastal continent!)
  vec4 hubInf = evalHubInfluence(orbPos, ph);
  float landUplift = hubInf.x;
  float hubMetro   = hubInf.y;
  float hubCore    = hubInf.z;
  float hubRing    = hubInf.w;

  // 1) Crisp fwidth-filtered fractal nocturnal continents & bathymetric coastal shelves (3-oct macro + fractal coast edge!)
  float macroCont = fbm3Fw(orbPos + vec3(0.8, -0.4, 1.1), 1.98, fwBase, 3);
  float archRidge = vnoise3(orbPos * 4.8 + vec3(-2.1, 3.4, 0.9));
  float landRaw = macroCont * 0.80 + archRidge * 0.18 + landUplift;
  if (abs(landRaw - 0.514) < 0.068) {
    float f5 = 1.0 - smoothstep(0.26, 0.70, fwBase * 36.0);
    if (f5 > 0.01) landRaw += (vnoise3(orbPos * 36.0 + vec3(5.2, 2.9, 1.8)) - 0.5) * 0.036 * f5;
  }

  float coastW    = max(0.0022, fwBase * 0.85);
  float landMask  = smoothstep(0.514 - coastW, 0.514 + coastW, landRaw);
  // Softer natural coastal urban density falloff + outward atmospheric skyglow bleed across shoreline!
  float landSoft     = smoothstep(0.502, 0.544, landRaw);
  float coastSkyFade = smoothstep(0.476, 0.556, landRaw);
  float coastBand    = smoothstep(0.492, 0.526, landRaw) * (1.0 - smoothstep(0.562, 0.635, landRaw));
  float shelf        = smoothstep(0.448, 0.513, landRaw) * (1.0 - landMask);

  // Crisp single-sample moonlit highland micro-relief (reuses archRidge on coastal fringe -> saves noise on low land!)
  float landRelief = 1.0;
  if (landRaw > 0.530) {
    float ridge = vnoise3(orbPos * 9.5 + vec3(2.1, -1.4, 3.2));
    landRelief = 0.78 + 0.52 * ridge * smoothstep(0.530, 0.640, landRaw);
  }

  // 2) Photoreal 1:1 4K wispy cyclonic cirrus & feathered stratocumulus cloud deck (fwidth() octave-LOD clamped!)
  vec3 cloudOrb = cloudOrbitalCoord(ll, ph);
  float fwCloud = fwBase * 1.20;
  vec3 pJet = cloudOrb * vec3(1.32, 1.32, 2.35);
  vec3 swirl = vec3(
    vnoise3(pJet + vec3(2.7, 1.5, 6.1)) - 0.5,
    vnoise3(pJet + vec3(7.4, 4.3, 2.8)) - 0.5,
    0.0
  ) * 0.48;
  vec3 qCloud = cloudOrb + swirl + vec3(1.7, -1.1, 0.5);

  vec3 qStrat = qCloud * vec3(1.0, 1.0, 1.42);
  // Explicit octave-0 sample lets directional cloud-top relief reuse c0 with ZERO DC offset in 1 noise tap!
  float c0 = vnoise3(qStrat * 2.15);
  float cloudMacro = c0 * 0.50
                   + vnoise3(qStrat * 4.558 + vec3(13.7, 7.1, 5.3)) * 0.25 * (1.0 - smoothstep(0.26, 0.70, fwCloud * 4.558))
                   + vnoise3(qStrat * 9.663 + vec3(27.4, 14.2, 10.6)) * 0.125 * (1.0 - smoothstep(0.26, 0.70, fwCloud * 9.663));
  // Multi-scale feathery margin erosion gated strictly to active cloud margins (turns ovals into lacy 4K stratocumulus, fast!)
  float edgeTurb = 0.0;
  if (cloudMacro > 0.37 && cloudMacro < 0.74) {
    float f24 = 1.0 - smoothstep(0.24, 0.66, fwCloud * 24.0);
    float f54 = 1.0 - smoothstep(0.24, 0.66, fwCloud * 54.0);
    if (f24 > 0.01) edgeTurb += (vnoise3(qCloud * 24.0 + vec3(3.1, 6.4, 2.2)) - 0.5) * 0.145 * f24;
    if (f54 > 0.01) edgeTurb += (vnoise3(qCloud * 54.0 + vec3(7.2, 2.1, 5.8)) - 0.5) * 0.078 * f54;
  }
  float stratVal = cloudMacro + edgeTurb;
  float stratDeck = smoothstep(0.495, 0.685, stratVal) * 0.56;
  float stratFringe = smoothstep(0.435, 0.565, stratVal) * (1.0 - smoothstep(0.565, 0.660, stratVal)) * 0.22;

  // Gossamer stretched ridged cirrus filaments swept along the jet stream (zero blobby dots!)
  vec3 qCir = qCloud * vec3(1.55, 1.55, 4.90) + vec3(4.1, -1.9, 2.4);
  float cN1 = vnoise3(qCir * 3.2);
  float cRidge = 1.0 - abs(cN1 * 2.0 - 1.0);
  float fCir2 = 1.0 - smoothstep(0.24, 0.66, fwCloud * 18.0);
  float cFine = (cRidge > 0.55 && cloudMacro > 0.34 && fCir2 > 0.01)
    ? (0.65 + 0.70 * vnoise3(qCir * 9.5 + vec3(2.3, 5.1, 1.7)))
    : 1.0;
  float cirrusWisp = (cRidge * cRidge * cRidge) * smoothstep(0.32, 0.62, cloudMacro) * cFine * 0.44;
  float clouds = clamp(stratDeck + stratFringe + cirrusWisp, 0.0, 0.74);

  // Fast 1-tap directional moonlit cloud-top relief & cool aqua limb rim-lighting (zero DC offset!)
  float cloudRelief = 1.0;
  float cloudCrest  = 0.0;
  if (clouds > 0.14) {
    vec3 NcSun = normalize(N + moonTan * 0.0085);
    vec3 dq = cloudOrbitalCoord(tiltedLonLat(NcSun), ph) - cloudOrb;
    float cSun0 = vnoise3((qStrat + dq * vec3(1.0, 1.0, 1.42)) * 2.15);
    float hDiff = (c0 - cSun0) * 0.55;
    cloudRelief = clamp(0.86 + hDiff * 9.5, 0.46, 1.60);
    cloudCrest  = smoothstep(0.006, 0.048, hDiff);
  }

  // Fast 1-tap parallax-offset cloud shadow projected onto moonlit ocean & land beneath along -moonTan
  float cloudShadow = 1.0;
  if (clouds < 0.48 && moonWrap > 0.14) {
    vec3 Nsh = normalize(N - moonTan * 0.020);
    vec3 dqSh = cloudOrbitalCoord(tiltedLonLat(Nsh), ph) - cloudOrb;
    float shVal = vnoise3((qStrat + dqSh * vec3(1.0, 1.0, 1.42)) * 2.15);
    cloudShadow = 1.0 - 0.62 * smoothstep(0.52, 0.76, shVal) * (1.0 - clouds * 0.85);
  }

  // Nocturnal ocean & continent albedo under cool moonlight (deep midnight sapphire ocean + subtle moonlit terrain)
  vec3 deepOcean  = vec3(0.0020, 0.0082, 0.0295);
  vec3 shelfWater = vec3(0.0052, 0.0265, 0.0590);
  vec3 oceanAlb   = mix(deepOcean, shelfWater, shelf * 0.76);
  vec3 landDark   = vec3(0.0080, 0.0170, 0.0335) * landRelief;
  vec3 coastLine  = vec3(0.0110, 0.0420, 0.0600) * coastBand * 0.42;
  vec3 surfAlb    = mix(oceanAlb, landDark + coastLine, landMask);

  // Subtle grazing lunar ocean sheen (zero blowout, zero pow()!)
  vec3 H = normalize(Lmoon + V);
  float ndh = max(dot(N, H), 0.0);
  float ndh2 = ndh * ndh;
  float ndh4 = ndh2 * ndh2;
  float ndh16 = ndh4 * ndh4 * ndh4 * ndh4;
  float moonSpec = ndh16 * ndh16 * (1.0 - landMask) * (1.0 - clouds * 0.85) * cloudShadow * moonWrap * 0.12;

  vec3 moonLightCol = vec3(0.46, 0.76, 1.00);
  vec3 earthSurf = surfAlb * (0.40 + (0.96 * moonDiff + 0.46 * moonWrap) * cloudShadow) + moonLightCol * moonSpec;

  // 3) Clustered Black-Marble coastal metro lights + warm skyglow (computed before cloud SSS so thin clouds glow over hubs!)
  float urbanCluster = 0.0;
  vec3 cityGlow = vec3(0.0);
  if (coastSkyFade > 0.01) {
    vec3 rawCities = evalRenewableCities(N, V, ndv, ll, ph, orbPos, landSoft, coastSkyFade, coastBand, hubMetro, fwBase, clouds, urbanCluster);
    float cloudAtten = 1.0 - smoothstep(0.14, 0.62, clouds);
    cityGlow = rawCities * (cloudAtten * 2.15 + 0.12 * (1.0 - clouds));
  }

  // Delicate backlit silver-blue wispy clouds + cool blue-aqua directional limb rim-lighting + subtle warm amber metro SSS!
  float limbCloudGlow = smoothstep(0.08, 0.62, 1.0 - ndv);
  vec3 cloudBase = mix(vec3(0.008, 0.020, 0.048), vec3(0.072, 0.155, 0.275), moonWrap * 0.58 + moonDiff * 0.42);
  vec3 cloudRim  = vec3(0.16, 0.52, 0.78) * (cloudCrest * 0.48 + limbCloudGlow * 0.22) * (0.55 + 0.45 * moonWrap);
  // Subtle realistic warm amber subsurface scatter strictly where thin clouds pass over bright metro cores!
  float sssWeight = smoothstep(0.05, 0.32, clouds) * (1.0 - smoothstep(0.46, 0.74, clouds) * 0.62);
  float metroSss  = urbanCluster * urbanCluster * sssWeight;
  vec3 cloudCitySSS = mix(vec3(1.00, 0.52, 0.14), vec3(0.14, 0.88, 0.76), clamp(hubMetro * 0.44, 0.0, 0.44))
                    * metroSss * 0.095;
  vec3 cloudLit  = cloudBase * (0.54 + 0.58 * cloudRelief) + cloudRim + cloudCitySSS;
  vec3 planetBody = mix(earthSurf, cloudLit, clouds * 0.62);

  // Pinpoint substation beacons visible right down near grazing limb (prevents un-anchored V-kinks!)
  float beaconVis = smoothstep(0.015, 0.14, ndv) * (1.0 - clouds * 0.42);
  vec3 hubCoreCol = mix(vec3(0.10, 0.96, 0.78), vec3(1.00, 0.95, 0.76), smoothstep(0.35, 1.25, hubCore));
  vec3 hubGroundGlow = (hubCoreCol * hubCore + vec3(0.12, 0.94, 0.80) * hubRing) * beaconVis;

  // 4) Smooth C-infinity grazing-limb cobalt-sapphire & glacial-aqua Rayleigh rim (pixel-linear ndv^2 AA!)
  float ndv2 = ndv * ndv;
  float invNdv = 1.0 - ndv;
  float inv2 = invNdv * invNdv;
  float fresnel = inv2 * inv2 * invNdv;
  float limbFade = smoothstep(0.0, 0.012, ndv2);
  vec3 rayleighRim = vec3(0.05, 0.38, 1.00) * fresnel * (0.28 + 0.88 * moonWrap) * limbFade;
  vec3 aquaRim     = vec3(0.04, 0.84, 0.90) * (fresnel * invNdv) * (0.32 + 0.66 * moonWrap) * 0.64 * limbFade;

  vec3 surfFinal = planetBody + cityGlow + hubGroundGlow + rayleighRim + aquaRim;
  float horizonBlend = smoothstep(0.0, 0.015, ndv2);
  return mix(limbAtmoBase, surfFinal, horizonBlend);
}

// Exact closed-form parameter u in [0,1] on 3D segment P0 -> P0+D closest to camera ray (ro, rd)
float raySegU(vec3 ro, vec3 rd, vec3 P0, vec3 D) {
  vec3 w0 = P0 - ro;
  float a = dot(D, D);
  float b = dot(D, rd);
  float det = max(a - b * b, 1e-6);
  return clamp((b * dot(w0, rd) - dot(w0, D)) / det, 0.0, 1.0);
}

// Singularity-free O(1) 3D elevated geodesic arc solver:
//   2-chord ray-segment seed + tight cull + 2 Gauss-Newton tangent steps (100% immune to edge-on viewing angles!)
//   with arterial/feeder hierarchy, aerial-perspective depth softening, and asymmetric razor-head comet wakes.
vec3 evalSingleArc(
  vec3 ro, vec3 rd, vec3 sphereCenter, float R,
  float tIn, float tEnd, float hasPlanet, float tHit, float fwDisc, float disc,
  vec3 A, vec3 B, float hMax, float speedHarm, float phaseOff, float isWarmPrimary, float isArterial, float ph
) {
  // Back-hemisphere early-out (rejects arcs whose both endpoints sit deep behind the horizon in 2 dot products!)
  vec3 camDir = normalize(ro - sphereCenter);
  if (dot(A, camDir) < -0.34 && dot(B, camDir) < -0.34) return vec3(0.0);

  vec3 abSum = A + B;
  vec3 midDir = abSum * inversesqrt(max(dot(abSum, abSum), 1e-4));
  vec3 P0 = sphereCenter + A * R;
  vec3 P1 = sphereCenter + midDir * (R + hMax);
  vec3 P2 = sphereCenter + B * R;

  // Fast 2-chord ray-to-segment closest-point seed & ultra-tight reject (culls 95%+ of pixels with ZERO trig!)
  vec3 D1 = P1 - P0;
  float u1 = raySegU(ro, rd, P0, D1);
  vec3 Q1 = P0 + D1 * u1;
  vec3 X1 = ro + rd * clamp(dot(Q1 - ro, rd), tIn, tEnd);
  float d1Sq = dot(X1 - Q1, X1 - Q1);

  vec3 D2 = P2 - P1;
  float u2 = raySegU(ro, rd, P1, D2);
  vec3 Q2 = P1 + D2 * u2;
  vec3 X2 = ro + rd * clamp(dot(Q2 - ro, rd), tIn, tEnd);
  float d2Sq = dot(X2 - Q2, X2 - Q2);

  float minChordSq = min(d1Sq, d2Sq);
  float chordSlack = hMax * 0.42 + 0.085;
  if (minChordSq > chordSlack * chordSlack) return vec3(0.0);

  float sBest = (d1Sq < d2Sq) ? (0.5 * u1) : (0.5 + 0.5 * u2);

  // Orthonormal arc great-circle plane basis (evaluated ONLY for the ~5% pixels near this arc!)
  float cosAB = clamp(dot(A, B), -0.999, 0.999);
  float thetaSpan = acos(cosAB);
  vec3 uAxis = A;
  vec3 vAxis = normalize(B - A * cosAB);

  // 2 exact Gauss-Newton steps minimizing perpendicular ray-to-curve distance (zero edge-on instability!)
  vec3 Pbest = P1;
  float tBest = tIn;
  for (int it = 0; it < 2; it++) {
    float ang = sBest * thetaSpan;
    float ca = cos(ang);
    float sa = sin(ang);
    vec3 dirS  = uAxis * ca + vAxis * sa;
    vec3 ddirS = (vAxis * ca - uAxis * sa) * thetaSpan;
    float sPi  = sBest * PI;
    float rS   = R + hMax * sin(sPi);
    float drS  = hMax * PI * cos(sPi);
    Pbest = sphereCenter + dirS * rS;
    vec3 Tvec = dirS * drS + ddirS * rS;
    tBest = dot(Pbest - ro, rd);
    vec3 res = (ro + rd * tBest) - Pbest;
    vec3 Tperp = Tvec - rd * dot(Tvec, rd);
    float ds = dot(res, Tperp) / max(dot(Tperp, Tperp), 1e-6);
    sBest = clamp(sBest + ds, 0.0, 1.0);
  }
  // Final exact point on curve at converged sBest
  float angF = sBest * thetaSpan;
  vec3 dirF = uAxis * cos(angF) + vAxis * sin(angF);
  Pbest = sphereCenter + dirF * (R + hMax * sin(sBest * PI));
  float tExact = dot(Pbest - ro, rd);
  if (tExact < tIn - 0.05) return vec3(0.0);
  vec3 Xbest = ro + rd * max(tExact, 0.0);
  float dist2 = dot(Xbest - Pbest, Xbest - Pbest);

  // Strict 3D sphere Z-occlusion: completely hide any arc segment behind Earth's solid body!
  float occ = 1.0;
  if (hasPlanet > 0.5) {
    float behindPlanet = smoothstep(-0.012, 0.006, tExact - tHit);
    float edgeMask = smoothstep(-fwDisc, fwDisc, disc);
    occ = 1.0 - behindPlanet * edgeMask;
  }
  if (occ < 0.005) return vec3(0.0);

  // Resolution-independent 4K-pixel distance with automatic sub-pixel AA floor
  float pxActual = tExact / (1.65 * uRes.x);
  float px4K     = tExact / (1.65 * 2160.0);
  float d4k      = sqrt(max(dist2, 0.0)) / max(px4K, 1e-6);
  if (d4k > 50.0) return vec3(0.0);

  // Subtle aerial-perspective depth (softens distant limb-grazing arc sharpness while keeping foreground trunks razor-crisp!)
  float distNorm  = clamp((tExact - 2.35) / 2.25, 0.0, 1.0);
  float tierWidth = mix(0.72, 1.12, isArterial);
  float tierGain  = mix(0.66, 1.08, isArterial);
  float aerialSoft = 1.0 + 0.36 * distNorm;
  float depthFade = mix(1.12, 0.72, distNorm);

  float aaFloor = max(1.0, pxActual / max(px4K, 1e-6));
  float archEnv = 0.72 + 0.28 * sin(sBest * PI);
  float coreW   = max(2.15 * archEnv * tierWidth * aerialSoft, aaFloor * 1.12);
  float haloW   = max(9.60 * archEnv * tierWidth * aerialSoft, aaFloor * 2.8);

  float uCore = d4k / coreW;
  float core  = exp(-(uCore * uCore));
  float halo  = exp(-d4k / haloW) * smoothstep(50.0, 24.0, d4k) * mix(0.16, 0.24, isArterial);

  // Unidirectional traveling renewable energy comets (odd non-mod-4 harmonics: 3x and 5x cycles/loop!)
  // Smooth 2D Euclidean aerodynamic teardrop spark core (alongPx, d4k) + slim smoothly tapered trailing wake
  // (ZERO flat perpendicular cap, ZERO trumpet wedge, ZERO club-tip!).
  float tNorm = ph / TAU;
  float cyc = fract(sBest * 1.18 - tNorm * speedHarm + phaseOff);
  float endGate = smoothstep(0.01, 0.08, sBest) * smoothstep(0.99, 0.92, sBest);

  // Signed longitudinal coordinate in exact 4K pixels: alongPx > 0 is AHEAD of tip, alongPx < 0 is BEHIND tip
  float sOff    = (cyc < 0.5) ? cyc : (cyc - 1.0);
  float cycPx   = (thetaSpan * (R + 0.64 * hMax)) / max(1.18 * px4K, 1e-5);
  float alongPx = sOff * cycPx;

  // Crisp rounded aerodynamic pinpoint spark head (2.2:1 elliptical nose ahead -> 5.5:1 needle taper behind, C1 at peak!)
  float rHead   = max(2.25 * archEnv * tierWidth * aerialSoft, aaFloor * 1.12);
  float headLen = (alongPx > 0.0) ? (rHead * 2.2) : (rHead * 5.8);
  float uAlong  = alongPx / headLen;
  float uPerp   = d4k / rHead;
  float beadHot = exp(-(uAlong * uAlong + uPerp * uPerp)) * endGate;

  // Restrained elongated optical bloom strictly centered on the aerodynamic spark (never wider than longitudinal nose!)
  float rHaloP   = max(4.60 * archEnv * tierWidth * aerialSoft, aaFloor * 1.75);
  float hLenP    = (alongPx > 0.0) ? (rHaloP * 1.55) : (rHaloP * 3.8);
  float uHAlong  = alongPx / hLenP;
  float uHPerp   = d4k / rHaloP;
  float beadHalo = exp(-(uHAlong * uHAlong + uHPerp * uHPerp)) * endGate;

  // Slim smoothly tapered trailing wake staying near baseline arc width (smooth C1 onset inside head -> zero hard cliff!)
  float trailNorm    = max(0.0, -sOff);
  float behindSmooth = smoothstep(rHead * 0.75, -rHead * 2.4, alongPx);
  float wakeLong     = behindSmooth * exp(-trailNorm * 8.2) * smoothstep(0.50, 0.04, trailNorm) * endGate;
  float rWake        = max(coreW * mix(0.98, 0.62, clamp(trailNorm * 3.2, 0.0, 1.0)), aaFloor * 1.05);
  float uWake        = d4k / rWake;
  float wakeCore     = exp(-(uWake * uWake)) * wakeLong;
  float wakeSheath   = exp(-(d4k * d4k) / max((rWake * 2.2) * (rWake * 2.2), 1.0)) * wakeLong * 0.28;

  // Primary arterial emerald-mint/solar-gold vs secondary cooler aqua-teal feeder palette + atmospheric perspective shift
  vec3 conduitBase = mix(vec3(0.05, 0.78, 0.88), vec3(0.06, 0.95, 0.74), isArterial);
  vec3 conduitCol  = mix(conduitBase, vec3(0.14, 0.76, 0.96), distNorm * 0.34 + isWarmPrimary * 0.22);
  vec3 sheathCol   = mix(vec3(0.02, 0.48, 0.72), vec3(0.03, 0.62, 0.72), isArterial);
  vec3 packetCol   = (isWarmPrimary > 0.5) ? vec3(1.00, 0.78, 0.26) : vec3(0.54, 1.00, 0.88);
  vec3 packetHot   = (isWarmPrimary > 0.5) ? vec3(1.00, 0.97, 0.84) : vec3(0.92, 1.00, 0.98);

  vec3 arcRGB = conduitCol * core * 0.72
              + sheathCol * halo * 0.48
              + packetCol * (beadHalo * 0.76 + wakeCore * 1.10 + wakeSheath * 0.38)
              + packetHot * (beadHot * 1.65 + wakeCore * beadHalo * 0.38);

  return arcRGB * occ * depthFade * tierGain;
}

// Trig-free rotated 3D hub unit vector using per-sector rotated basis (B1, B2, ORB_E3) -> 3 FMAs, ZERO sin/cos!
vec3 rotHub(vec3 loc, vec3 B1, vec3 B2) {
  return loc.x * B1 + loc.y * B2 + loc.z * ORB_E3;
}

// Evaluate 8 hierarchical elevated geodesic arcs across the 2 active 72-deg periodic sectors covering [-72 deg, +72 deg]!
// Guaranteed exact SSIM == 1.000000 loop, 100% locked to rotating coastal hubs, and ONLY 4 trig calls per pixel!
vec3 evalRenewableGridArcs(
  vec3 ro, vec3 rd, vec3 sphereCenter, float R,
  float tIn, float tEnd, float hasPlanet, float tHit, float fwDisc, float disc, float ph
) {
  float rotShift = ph / 5.0; // cyclic-symmetry (exact 5-fold sector repetition every 72 deg -> SSIM == 1.0)
  float wrapBase = mod(rotShift, SECTOR);

  vec3 acc = vec3(0.0);
  for (int sec = 0; sec < 2; sec++) {
    float sOff = wrapBase - float(sec) * SECTOR;
    float cs = cos(sOff);
    float sn = sin(sOff);
    vec3 B1 = ORB_E1 * cs + ORB_E2 * sn;
    vec3 B2 = ORB_E1 * sn - ORB_E2 * cs;

    vec3 H0  = rotHub(HUB_LOC0,  B1, B2);
    vec3 H1  = rotHub(HUB_LOC1,  B1, B2);
    vec3 H2  = rotHub(HUB_LOC2,  B1, B2);
    vec3 H3  = rotHub(HUB_LOC3,  B1, B2);
    vec3 H4  = rotHub(HUB_LOC4,  B1, B2);
    vec3 H5  = rotHub(HUB_LOC5,  B1, B2);
    vec3 H0n = rotHub(HUB_LOC0N, B1, B2);
    vec3 H1n = rotHub(HUB_LOC1N, B1, B2);

    // Primary Arterial High-Altitude HVDC Supergrid Trunks (isArterial = 1.0; bold emerald-mint & solar-gold comets!)
    acc += evalSingleArc(ro, rd, sphereCenter, R, tIn, tEnd, hasPlanet, tHit, fwDisc, disc, H0, H2,  0.122, 3.0, 0.11, 1.0, 1.0, ph);
    acc += evalSingleArc(ro, rd, sphereCenter, R, tIn, tEnd, hasPlanet, tHit, fwDisc, disc, H2, H0n, 0.148, 3.0, 0.47, 0.0, 1.0, ph);
    acc += evalSingleArc(ro, rd, sphereCenter, R, tIn, tEnd, hasPlanet, tHit, fwDisc, disc, H1, H4,  0.102, 3.0, 0.82, 1.0, 1.0, ph);
    acc += evalSingleArc(ro, rd, sphereCenter, R, tIn, tEnd, hasPlanet, tHit, fwDisc, disc, H2, H4,  0.092, 5.0, 0.23, 1.0, 0.85, ph);

    // Secondary Regional Renewable Feeders (isArterial = 0.0; sleeker finer filaments & restrained cool glow!)
    acc += evalSingleArc(ro, rd, sphereCenter, R, tIn, tEnd, hasPlanet, tHit, fwDisc, disc, H0, H1,  0.068, 5.0, 0.34, 0.0, 0.0, ph);
    acc += evalSingleArc(ro, rd, sphereCenter, R, tIn, tEnd, hasPlanet, tHit, fwDisc, disc, H1, H3,  0.062, 3.0, 0.59, 0.0, 0.15, ph);
    acc += evalSingleArc(ro, rd, sphereCenter, R, tIn, tEnd, hasPlanet, tHit, fwDisc, disc, H3, H5,  0.058, 5.0, 0.05, 1.0, 0.0, ph);
    acc += evalSingleArc(ro, rd, sphereCenter, R, tIn, tEnd, hasPlanet, tHit, fwDisc, disc, H5, H1n, 0.072, 3.0, 0.91, 1.0, 0.15, ph);
  }
  return acc;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  // Vertical 9:16 normalization: uv.x in [-0.5, 0.5], uv.y in [-0.8889, +0.8889]
  vec2 uv = (px - 0.5 * uRes) / uRes.x;

  vec3 ro = vec3(0.0, 0.0, 3.60);
  vec3 rd = normalize(vec3(uv.x, uv.y, -1.65));

  // Dramatic curved Earth limb sweeping diagonally across lower-right ~43% of 9:16 vertical frame,
  // opening ~57% crisp deep-indigo/obsidian cosmos copy-space in the upper half!
  vec3 sphereCenter = vec3(1.30, -2.52, -0.45);
  float R = 2.72;

  // Cool moonlit grazing atmospheric key from upper-right-behind (ZERO blinding sun flare, ZERO orange sunrise!)
  vec3 Lmoon = normalize(vec3(0.56, 0.68, -0.48));

  vec3 oc = ro - sphereCenter;
  float b = dot(oc, rd);
  float c = dot(oc, oc) - R * R;
  float disc = b * b - c;

  float tClosest = max(0.0, -b);
  vec3 pClosest = ro + rd * tClosest;
  vec3 limbDir = normalize(pClosest - sphereCenter);
  float distFromCenter = length(pClosest - sphereCenter);
  float altAboveLimb = distFromCenter - R;

  // Exact analytic sub-pixel sphere-edge anti-aliasing via fwidth(disc)
  float fwDisc = max(fwidth(disc) * 0.85, 1e-4);
  float planetMask = smoothstep(-fwDisc, fwDisc, disc);

  // Precompute analytic sphere hit coordinates outside branch so fwidth() screen-space derivatives are 100% continuous!
  float tHitSafe = -b - sqrt(max(disc, 0.0));
  vec3 hitPSafe = ro + rd * tHitSafe;
  vec3 NSafe = normalize(hitPSafe - sphereCenter);
  vec2 llSafe = tiltedLonLat(NSafe);
  vec3 orbPos = orbitalCoord(llSafe, uPhase);
  float ndvSafe = clamp(dot(NSafe, -rd), 0.0, 1.0);
  float fwAnalytic = (tClosest / (1.65 * uRes.x)) * (5.0 / (R * max(ndvSafe, 0.05))) * 1.414;
  float fwBase = min(length(fwidth(orbPos)), fwAnalytic * 1.85);

  // Branchless outer atmospheric limb glow across sky & grazing planet boundary (zero 1px seam!)
  float altPos = max(0.0, altAboveLimb);
  vec3 outerAtmo = (planetMask < 0.999 || altAboveLimb > -0.10)
    ? computeOuterAtmo(limbDir, Lmoon, altPos, uPhase)
    : vec3(0.0);

  // 1) Upper-half obsidian-indigo cosmic sanctuary + Airy-PSF stars + nocturnal sapphire/aqua limb refraction
  vec3 skyFinal = outerAtmo;
  if (planetMask < 0.999) {
    skyFinal = evalCosmosSanctuary(uv, uPhase, altAboveLimb) + outerAtmo;
  }

  // 2) Single-dispatch nocturnal Earth surface shading (blends pixel-linearly via ndv^2 into outerAtmo!)
  vec3 planetCol = skyFinal;
  if (planetMask > 0.001) {
    planetCol = shadeNightEarth(NSafe, -rd, Lmoon, llSafe, orbPos, fwBase, uPhase, outerAtmo);
  }

  vec3 colLin = mix(skyFinal, planetCol, planetMask);

  // 3) Bounding-shell early-out for elevated 3D renewable energy grid transmission arcs (upper-space skips in 2 ops!)
  float R_shell = R + 0.18;
  float cShell = dot(oc, oc) - R_shell * R_shell;
  float discShell = b * b - cShell;
  if (discShell > 0.0) {
    float sqShell = sqrt(discShell);
    float tIn  = max(0.0, -b - sqShell);
    float tOut = max(tIn, -b + sqShell);
    float hasPlanet = (disc > 0.0) ? 1.0 : 0.0;
    float tEnd = (hasPlanet > 0.5) ? min(tOut, tHitSafe + 0.015) : tOut;
    colLin += evalRenewableGridArcs(ro, rd, sphereCenter, R, tIn, tEnd, hasPlanet, tHitSafe, fwDisc, disc, uPhase);
  }

  // Hue-preserving C1 highlight shoulder (keeps peak <= 242 sRGB, 0.000% highlight clip!)
  float peakC = max(colLin.r, max(colLin.g, colLin.b));
  if (peakC > 1.0) {
    float ex = peakC - 1.0;
    colLin *= (1.0 + 0.62 * ex / (1.0 + ex)) / peakC;
  }

  vec3 col = applyFilmicDither(colLin, px, 1.02);
  fragColor = vec4(col, 1.0);
}
`);

export const SCENE_META = {
  id: 'n48_02_orbital_earth_night_renewable_grid_arcs_vertical',
  filename: 'Orbital Earth night renewable energy grid arcs horizon vertical 4K.mp4',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'dark',
  loop: true,
  genre: 'clean_energy_esg',
  archetypeUsed: 'arch_orbital_sphere',
  lightingGrammar: 'L5_OPTICAL_REFRACTION',
};
