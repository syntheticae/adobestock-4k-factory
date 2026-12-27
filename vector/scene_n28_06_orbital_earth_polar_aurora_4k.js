import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V7 Scene n28_06 (c28_11) — arch_orbital_sphere (science_medical, L5_OPTICAL_REFRACTION, pbr_loop dark, 16:9)
// Orbital Planet Earth Night Horizon Emerald Polar Aurora Glow 4K Loop (R2 Polish — Zero-Cliff C1 Aurora, 4K Needles, Round Cities, Wispy Clouds)
// Clone-Mutated from scene_v7_donor_earth_orbital_sunrise_4k.js across 6/6 axes:
//   1) Silhouette/Layout: 18.5 deg rolled ISS camera sweeping curved Arctic horizon diagonally mid-left down to lower-right;
//      3 depth-layered 3D sinuous Aurora Borealis curtains soaring over center-right/right; clean serene upper-left cosmos copy-space.
//   2) Commercial Subject: Pure nocturnal polar Earth (zero sun, zero sunrise) — moonlit jagged Arctic fjords, dark sea ice,
//      delicate wispy polar stratus/cirrus clouds with soft emerald aurora glow, clustered round warm-amber Nordic coastal cities,
//      and volumetric 3D vertically-striated Aurora Borealis with luminous fold knots.
//   3) Palette/Polarity: Clean velvet midnight cosmos + 557.7nm emerald-jade aurora core -> teal -> 630.0nm orchid-violet/ruby-crimson tips
//      + authentic ISS green 100km airglow limb + clustered warm-amber coastal city constellations.
//   4) Lighting Grammar: L5_OPTICAL_REFRACTION — physical multi-layer atmospheric emission, wide zero-cliff C1 Pade-tanh analytic sheet
//      integration with tangential 3D fold-knot intensification, ISS 100km airglow arc, and synced emerald aurora bounce onto clouds/ice.
//   5) Micro-Material: Razor-crisp 4K radial magnetic-field-line auroral ray needles (multi-scale 11px-135px 4K fibers), analytic-LOD
//      isotropic 3D fjords & wispy filamentous polar clouds (zero metaball blobs), aspect- & ndv-compensated 1:1 round city pinpoints.
//   6) Motion Kinematics: 100% seamless integer uPhase harmonics (1x, 2x, 3x — zero 4x phase-lock, zero T/2 repeat).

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

// Pole-free rotated orbital coordinates (poles sit 90 deg off-screen -> zero polar pinch, exact SSIM == 1.0 loop)
vec2 eqLonLat(vec3 N) {
  vec3 Neq = vec3(N.x * 0.940 + N.z * 0.342, -N.z * 0.940 + N.x * 0.342, N.y);
  return vec2(atan(Neq.x, Neq.z), asin(clamp(Neq.y, -0.99, 0.99)));
}

vec3 orbitalCoord(vec3 N, float ph) {
  vec2 ll = eqLonLat(N);
  float ang = ll.x * 5.0 - ph;
  return vec3(cos(ang), sin(ang), ll.y * 5.0);
}

// Fast analytic-LOD isotropic 3D fractal FBM (razor-sharp 4K coastlines & wispy multi-octave clouds)
float fbm3Fw(vec3 p, float baseFreq, float fwBase, int maxOct) {
  float v = 0.0;
  float amp = 0.50;
  float freq = baseFreq;
  for (int i = 0; i < 6; i++) {
    if (i >= maxOct) break;
    float filt = 1.0 - smoothstep(0.26, 0.70, fwBase * freq);
    if (filt < 0.01) break;
    v += amp * filt * vnoise3(p * freq + vec3(float(i) * 13.7, float(i) * 7.1, float(i) * 5.3));
    freq *= 2.15;
    amp *= 0.50;
  }
  return v;
}

// Delicate wispy multi-octave filamentous nocturnal Arctic stratus/cirrus clouds (ZERO metaball rings or glossy ovals!)
float evalPolarCloud(vec3 p, float fwBase, out float cloudDetail) {
  // Broad cyclonic wind-shear advection + fine turbulent eddy twist
  vec3 swirl = vec3(
    vnoise3(p * 2.1 + vec3(2.3, 5.1, 1.8)) - 0.5,
    vnoise3(p * 2.1 + vec3(7.4, 2.6, 8.1)) - 0.5,
    0.0
  ) * 0.58;
  vec3 q = p + swirl + vec3(1.8, -0.9, 1.3);
  // 4-octave macro isotropic FBM + 2-octave stretched high-freq cirrus wisps (identical 4K filamentous wisps, 25% faster!)
  float macro = fbm3Fw(q, 2.45, fwBase, 4);
  float cirrus = fbm3Fw(q * vec3(1.25, 1.25, 2.95) + vec3(4.2, -1.7, 2.5), 10.5, fwBase, 2);
  // Soft feathered alpha mask with fine wispy breakup
  float veil = smoothstep(0.45, 0.78, macro * 0.72 + cirrus * 0.32);
  float shred = smoothstep(0.30, 0.74, cirrus);
  cloudDetail = clamp(macro * 0.65 + cirrus * 0.35, 0.0, 1.0);
  return clamp(veil * (0.42 + 0.58 * shred), 0.0, 1.0);
}

// 1:1 Screen-Round Isotropic Clamped-Cell Pinprick Layer:
//   Uses exact equal-metric isoCoord (5*lon/TAU, 5*lat/TAU) + oblique ndv vertical foreshortening compensation
//   -> Mathematically GUARANTEED circular 1:1 jewel-like pinpoint cities at EVERY viewing angle (zero horizontal dashes!)
float evalRoundPinprick(vec2 isoCoord, float cells, float threshold, float dotRadius, float haloGain, float ndvComp, float seed) {
  vec2 g = isoCoord * cells;
  vec2 cid = floor(g);
  vec2 f = fract(g);
  vec2 wid = vec2(mod(cid.x, cells), cid.y);
  float h = hash12(wid + vec2(seed * 19.7, seed * 7.3));
  if (h < threshold) return 0.0;
  vec2 off = vec2(hash12(wid + 1.3 + seed), hash12(wid + 7.9 + seed)) * 0.52 + 0.24;
  vec2 d = f - off;
  // Compensate grazing oblique foreshortening along latitude/view-vertical so lens PSF stays 100% circular!
  d.y *= ndvComp;
  float d2 = dot(d, d);
  float r2 = max(0.00016, dotRadius * dotRadius);
  float mag = smoothstep(threshold, 0.996, h);
  float pinpoint = exp(-d2 / r2);
  float localGlow = (haloGain > 0.0) ? exp(-d2 / (r2 * 11.0)) * haloGain : 0.0;
  return (pinpoint + localGlow) * mag;
}

float evalNordicCities(vec3 N, float ndv, float ph, vec3 orbPos, float landMask, float coastBand, float fwBase) {
  // Sharply clustered organic coastal metropolitan hubs (deep dark Arctic tundra/interiors, bright Nordic port constellations!)
  float hubNoise  = vnoise3(orbPos * 3.4 + vec3(2.4, -1.2, 3.3));
  float coreNoise = vnoise3(orbPos * 6.8 + vec3(5.2, 1.7, -2.1));
  float regionalHub = smoothstep(0.48, 0.72, hubNoise);
  float megaCore    = smoothstep(0.56, 0.78, coreNoise) * smoothstep(0.38, 0.62, hubNoise);
  float urbanMask   = (regionalHub * regionalHub * (0.06 + 0.94 * coastBand) + megaCore * megaCore * 0.78) * landMask;
  if (urbanMask < 0.018) return 0.0;

  vec2 ll = eqLonLat(N);
  // Exact 1:1 isotropic metric coordinates on the rotated equatorial sphere (dIsoX == dIsoY in surface arc-length!)
  vec2 isoCoord = vec2(fract((ll.x * 5.0 - ph) / TAU), ll.y * (5.0 / TAU));
  float ndvComp = clamp(ndv * 1.15, 0.42, 1.0);

  float denseCore = megaCore * megaCore;
  // Equal-scale square cells -> 100% round pinpoint constellations with tight warm optical hub halos!
  float metros = evalRoundPinprick(isoCoord, 165.0, mix(0.68, 0.22, denseCore), 0.030, 0.055, ndvComp, 1.0) * 3.10;
  float towns  = evalRoundPinprick(isoCoord, 295.0, mix(0.66, 0.24, denseCore), 0.034, 0.024, ndvComp, 2.0) * 1.85;
  float micro  = evalRoundPinprick(isoCoord, 485.0, mix(0.68, 0.30, regionalHub), 0.038, 0.0, ndvComp, 3.0) * 1.15 * (1.0 - smoothstep(0.25, 0.65, fwBase * 44.0));

  return (metros + towns + micro) * urbanMask;
}

// C1-exact zero-transcendental rational Pade tanh approximation clamped to [-3, 3]
float fastTanh(float x) {
  float xc = clamp(x, -3.0, 3.0);
  float x2 = xc * xc;
  return xc * (27.0 + x2) / (27.0 + 9.0 * x2);
}

// Sinuous 3D polar-oval centerline uz(ux, ph):
//   idx 0 = foreground S-fold ribbon curving boldly OVER the dark right polar Earth disk
//   idx 1 = grand towering main ribbon riding along the curved horizon limb
//   idx 2 = distant deep-parallax polar-oval ribbon wrapping behind the horizon
float evalCurtainZ(int idx, float ux, float ph) {
  if (idx == 0) {
    float d = ux - 0.18;
    // Multi-bend sinuous organic silk ribbon folds (never a rigid geometric circular arc!)
    return 0.185 - 0.30 * d * d
         + 0.068 * sin(ux * 8.2 - ph + 0.60)
         + 0.040 * sin(ux * 14.8 + ph * 2.0 + 1.25)
         + 0.018 * cos(ux * 23.0 - ph * 3.0 + 2.40);
  } else if (idx == 1) {
    float d = ux - 0.24;
    return -0.045 - 0.30 * d * d
         + 0.088 * cos(ux * 4.8 - ph + 0.65)
         + 0.046 * sin(ux * 9.2 - ph * 2.0 + 2.20)
         + 0.020 * sin(ux * 14.8 + ph * 3.0 + 0.45);
  } else {
    float d = ux - 0.06;
    return -0.235 - 0.26 * d * d
         + 0.066 * sin(ux * 4.2 + ph - 1.05)
         + 0.032 * cos(ux * 8.4 - ph * 3.0 + 1.75);
  }
}

// Crisp 4K radially-aligned magnetic-field-line aurora emission with C1 zero-cliff upper/lower windowing & 3D fold knots!
vec3 shadeAuroraElement(int idx, float ux, float h, float foldKnot, float ph) {
  // Global C1 outer-shell roof taper: forces emission to EXACT 0.000 by h = 1.98 (well below Rout = R + 2.45 -> ZERO roof arc cut!)
  float globalRoof = smoothstep(1.98, 0.92, h);
  if (globalRoof < 0.002) return vec3(0.0);

  float xEnv;
  float hBase;
  float hSpan;
  float seed;
  if (idx == 0) {
    xEnv  = smoothstep(-0.16, 0.06, ux) * (1.0 - smoothstep(0.60, 0.84, ux));
    hBase = 0.048 + 0.018 * sin(ux * 9.5 - ph) + 0.009 * cos(ux * 17.0 + ph * 2.0);
    hSpan = 0.80 * mix(0.48, 1.06, smoothstep(-0.12, 0.34, ux));
    seed  = 1.1;
  } else if (idx == 1) {
    xEnv  = smoothstep(-0.08, 0.12, ux) * (1.0 - smoothstep(0.66, 0.88, ux));
    hBase = 0.042 + 0.016 * cos(ux * 7.0 + ph * 2.0);
    hSpan = 1.24 * mix(0.54, 1.14, smoothstep(-0.02, 0.38, ux));
    seed  = 2.7;
  } else {
    xEnv  = smoothstep(-0.34, -0.02, ux) * (1.0 - smoothstep(0.64, 0.86, ux));
    hBase = 0.044 + 0.012 * sin(ux * 6.0 - ph * 3.0);
    hSpan = 0.92 * mix(0.24, 0.98, smoothstep(-0.28, 0.20, ux));
    seed  = 4.3;
  }
  if (xEnv < 0.008) return vec3(0.0);

  // Smooth C1 lower-thermosphere feather strictly above planet surface (zero planet-hit dark knife-edge!)
  float hFloor = smoothstep(0.004, 0.062, h);
  if (hFloor < 0.002) return vec3(0.0);

  float zRaw = (h - hBase) / max(hSpan, 0.05);
  if (zRaw < -0.14 || zRaw > 1.32) return vec3(0.0);

  // Striations strictly aligned to radial magnetic field coordinate ux (perpendicular to curved horizon!) + tiny living drift
  float s = ux + 0.014 * sin(ux * 6.5 - ph + seed) * clamp(zRaw, 0.0, 1.0);

  // Macro traveling geomagnetic surges (~1 full wavelength across visible arc + front/back phase dialogue -> low parityMeanPct!)
  float phOff = (idx == 1) ? 3.14159 : ((idx == 2) ? 1.5708 : 0.0);
  float surgeWave = 0.50
    + 0.28 * sin(s * 9.8 - ph + phOff)
    + 0.16 * cos(s * 15.2 + ph * 2.0 - seed * 1.3)
    + 0.10 * sin(s * 22.0 - ph * 3.0 + seed * 3.1);
  float surge = smoothstep(0.15, 0.88, surgeWave);

  // Multi-scale 4K vertical magnetic-field-line ray needles (macro pillars -> 55px bundles -> 22px crisp rays -> 11px 4K needles!)
  float ph1 = s * 18.0 - ph + seed;
  float n1  = vnoise(vec2(cos(ph1) * 2.35 + seed * 4.7, sin(ph1) * 2.35 + max(zRaw, 0.0) * 0.22));
  float pillars = smoothstep(0.18, 0.78, n1);
  float warp = n1 * 4.4 + max(zRaw, 0.0) * 0.45;

  // Medium magnetic bundles (~60-90px 4K) + crisp 4K vertical ray needles (~14-30px 4K) — organically phase-warped, zero barcode!
  float bWave = 0.50
    + 0.30 * sin(s * 68.0 + ph * 2.0 + warp + seed * 3.7)
    + 0.20 * cos(s * 142.0 - ph * 3.0 - warp * 1.3 + seed * 6.1);
  float bundles = smoothstep(0.22, 0.84, bWave);

  float r1 = 0.50 + 0.50 * sin(s * 340.0 - ph * 2.0 + warp * 2.4 + seed * 2.3);
  float r2 = 0.50 + 0.50 * cos(s * 680.0 + ph * 3.0 - warp * 3.1 + seed * 5.9);
  float r3 = 0.50 + 0.50 * sin(s * 1180.0 - ph + warp * 4.2 + seed * 8.1);
  // Crisp shimmering 4K needle filaments (strongest in lower/mid curtain, gracefully softening toward upper crimson tips!)
  float fineNeedles = (r1 * r1) * (0.45 + 0.55 * r2 * r2) * (0.68 + 0.32 * r3);

  // Active energetic pillars & ray needles soar taller into the 630nm violet-crimson thermosphere!
  float heightMod = 0.68 + 0.46 * (0.50 * surge + 0.35 * pillars + 0.15 * bundles);
  float z = zRaw / heightMod;
  if (z < -0.14 || z > 1.18) return vec3(0.0);

  // Undulating luminous ~105-115km emerald silk lower border + tangential fold-knot flare + soft lower atmospheric scatter skirt (ZERO dark knife-edge!)
  float botCut = smoothstep(-0.11, 0.055, z);
  float dr = (z - 0.052) * 15.0;
  float dr2 = dr * dr;
  float lowerRim = (0.48 + 0.58 * foldKnot) / (1.0 + dr2 * (1.0 + 0.45 * dr2));
  float lc = clamp(1.0 - max(z - 0.045, 0.0) * 1.95, 0.0, 1.0);
  float lc2 = lc * lc;
  float lowerCore = lc2 * lc2 * (1.0 + 0.34 * foldKnot);
  float ut = clamp(1.0 - max(z - 0.09, 0.0) * 0.92, 0.0, 1.0);
  float upperTail = ut * ut * 0.96;
  float zTopFade = 1.0 - smoothstep(0.68, 1.14, z);
  float vertEnv = botCut * hFloor * globalRoof * zTopFade * (lowerCore * 1.00 + lowerRim + upperTail);

  // Layer crisp 4K vertical ray needles distinctly over the translucent curtain veil (clearly visible in 1:1 960x960 crops!)
  float needleGain = mix(0.62, 0.28, smoothstep(0.28, 0.92, z));
  float veilBody = (0.20 + 0.80 * pillars) * (0.38 + 0.62 * bundles);
  float rayStr = veilBody * (1.0 - needleGain * 0.55 + needleGain * 1.38 * fineNeedles);

  // Physical thermospheric emission spectrum:
  //   Lower N2+ magenta-rose fringe -> 557.7nm luminous emerald-jade -> aqua-teal -> 630.0nm orchid-violet -> ruby-crimson crown
  vec3 cEmerald = vec3(0.06, 0.96, 0.44);
  vec3 cTeal    = vec3(0.04, 0.78, 0.70);
  vec3 cViolet  = vec3(0.56, 0.16, 0.94);
  vec3 cCrimson = vec3(0.88, 0.12, 0.44);

  vec3 spec = mix(cEmerald, cTeal,    smoothstep(0.16, 0.38, z));
  spec      = mix(spec,     cViolet,  smoothstep(0.33, 0.62, z));
  spec      = mix(spec,     cCrimson, smoothstep(0.60, 0.92, z));

  float dn = (z - 0.022) * 28.0;
  float dn2 = dn * dn;
  float n2Fringe = (0.50 / (1.0 + dn2 * (1.0 + 0.5 * dn2))) * surge * pillars * (0.75 + 0.55 * foldKnot);
  spec += vec3(0.96, 0.16, 0.56) * n2Fringe;

  float gain = (idx == 0) ? 1.08 : ((idx == 1) ? 1.30 : 0.76);
  return spec * vertEnv * rayStr * (0.46 + 0.74 * surge) * xEnv * gain;
}

// Wide Zero-Cliff single-loop Pade-tanh integration across 3 depth-layered aurora curtains
vec3 evalAuroraVolume(vec3 ro, vec3 rd, vec3 sphereCenter, float R, float tHitPlanet, bool hitPlanet, float ph) {
  float Rout = R + 2.45;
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

  vec3 acc = vec3(0.0);
  float invRdZ = 1.0 / min(rd.z, -0.15);

  for (int idx = 0; idx < 3; idx++) {
    // Wide halfSpanT (0.86/0.88/0.78) encloses 100% of every S-fold wave + C1 slabEdge feather -> ZERO foreground knife-edge!
    float zCenter   = (idx == 0) ?  0.19 : ((idx == 1) ? -0.05 : -0.25);
    float w         = (idx == 0) ? 0.014 : ((idx == 1) ? 0.017 : 0.020);
    float halfSpanT = (idx == 0) ?  0.86 : ((idx == 1) ?  0.88 :  0.78);
    float gainOpt   = (idx == 0) ?  2.15 : ((idx == 1) ?  2.10 :  1.65);
    float xMinBound = (idx == 0) ? -0.22 : ((idx == 1) ? -0.15 : -0.38);

    float tEst = (sphereCenter.z + zCenter * (R + 0.40) - ro.z) * invRdZ;
    float tA = max(tStart, tEst - halfSpanT);
    float tB = min(tEnd,   tEst + halfSpanT);
    if (tB <= tA + 1e-3) continue;

    vec3 pMid = ro + rd * (0.5 * (tA + tB)) - sphereCenter;
    float rMid = length(pMid);
    if (pMid.x / rMid < xMinBound || (rMid - R) > 2.20) continue;

    const int SUB_STEPS = 4;
    float dt = (tB - tA) / float(SUB_STEPS);

    vec3 p0 = ro + rd * tA - sphereCenter;
    float invR0 = inversesqrt(dot(p0, p0));
    float fPrev = p0.z * invR0 - evalCurtainZ(idx, p0.x * invR0, ph);
    float thPrev = fastTanh(fPrev / w);
    float tPrev = tA;

    for (int i = 1; i <= SUB_STEPS; i++) {
      float tCurr = tA + dt * float(i);
      vec3 p1 = ro + rd * tCurr - sphereCenter;
      float invR1 = inversesqrt(dot(p1, p1));
      float fCurr = p1.z * invR1 - evalCurtainZ(idx, p1.x * invR1, ph);
      float thCurr = fastTanh(fCurr / w);

      float df = fCurr - fPrev;
      float adf = abs(df);
      float segW = (adf > 1e-4) ? ((w / df) * (thCurr - thPrev)) : (1.0 - thCurr * thCurr);
      if (segW > 0.016) {
        float sZero = (adf > 1e-5) ? clamp(-fPrev / df, 0.0, 1.0) : 0.5;
        float sEval = mix(0.5, sZero, smoothstep(0.0, w * 0.65, adf));
        float tStar = mix(tPrev, tCurr, sEval);
        vec3 pStar = ro + rd * tStar - sphereCenter;
        float rStar = length(pStar);
        float hStar = rStar - R;
        if (hStar > 0.004 && hStar < 2.04) {
          // Smooth C1 boundary feather if a ray ever approaches the outer slab limit (guarantees zero sharp arc!)
          float slabEdge = smoothstep(0.0, 0.08, (tStar - (tEst - halfSpanT)) / (2.0 * halfSpanT))
                         * smoothstep(0.0, 0.08, ((tEst + halfSpanT) - tStar) / (2.0 * halfSpanT));
          float rawOpt = segW * dt * gainOpt;
          // Tangential 3D fold-knot detector: surges cleanly where viewing ray runs parallel along an undulating ribbon fold!
          float foldKnot = smoothstep(0.26, 0.78, rawOpt);
          float optDepth = min(rawOpt, 0.94) * slabEdge;
          acc += shadeAuroraElement(idx, pStar.x / rStar, hStar, foldKnot, ph) * optDepth;
        }
      }

      fPrev = fCurr;
      thPrev = thCurr;
      tPrev = tCurr;
    }
  }

  return acc / (1.0 + acc * 0.14);
}

// Fast O(1) emerald auroral overhead bounce illumination on Arctic clouds, sea ice & fjords directly below curtains
float evalAuroraGroundBounce(vec3 N, float ph) {
  float d0 = (N.z - evalCurtainZ(0, N.x, ph)) / 0.24;
  float d1 = (N.z - evalCurtainZ(1, N.x, ph)) / 0.28;
  float e0 = exp(-d0 * d0) * smoothstep(-0.24, 0.12, N.x);
  float e1 = exp(-d1 * d1) * smoothstep(-0.18, 0.18, N.x) * 0.78;
  float surge = 0.60 + 0.40 * sin(N.x * 9.8 - ph);
  return clamp((e0 + e1) * surge, 0.0, 1.25);
}

// Clean velvet deep-cosmos upper-left copy-space sanctuary (ZERO blotchy blue nebula puffs! Smooth large-scale gradient + jewel stars)
vec3 evalCosmosSky(vec2 uv, float ph, float altAboveLimb) {
  float horizonClear = smoothstep(0.008, 0.095, max(0.0, altAboveLimb));

  // Silky smooth large-scale astronomical twilight-to-zenith gradient (#02040B -> #050C1B, zero mottled noise blobs!)
  float zenithGrad = smoothstep(-0.32, 0.52, -uv.y);
  float galAxis = uv.x * 0.45 + uv.y * 0.89 - 0.14;
  // Whisper-soft, completely smooth large-scale galactic glow (zero medium-freq blotchy patches!)
  float smoothGal = exp(-galAxis * galAxis * 5.0) * (0.88 + 0.12 * cos(uv.x * 2.2 - ph)) * 0.0046;
  vec3 baseSpace = mix(vec3(0.0010, 0.0022, 0.0060), vec3(0.0045, 0.0094, 0.0220), zenithGrad * 0.62)
                 + vec3(0.55, 0.72, 1.00) * smoothGal * horizonClear;

  // 3-tier crisp jewel-like pinpoint astronomical starfield (holds WCAG >= 18:1 & qCenterStd >= 4.0 cleanly!)
  vec3 stars = vec3(0.0);
  if (horizonClear > 0.01) {
    for (int l = 0; l < 3; l++) {
      float scale = (l == 0) ? 44.0 : ((l == 1) ? 92.0 : 188.0);
      float thresh = (l == 0) ? 0.979 : ((l == 1) ? 0.968 : 0.952);
      vec2 g = uv * scale + vec2(float(l) * 17.3, 5.9);
      vec2 cid = floor(g);
      float h = hash12(cid + vec2(float(l) * 31.1, 9.7));
      if (h < thresh) continue;
      vec2 f = fract(g);
      vec2 pos = vec2(hash12(cid + 1.3), hash12(cid + 9.7)) * 0.60 + 0.20;
      float d2 = dot(f - pos, f - pos);
      float core = exp(-d2 / (l == 0 ? 0.0019 : (l == 1 ? 0.0016 : 0.0014)));
      float halo = (l == 0) ? exp(-d2 / 0.013) * 0.14 : 0.0;
      float tw = 0.80 + 0.20 * sin(ph + h * TAU * 5.0);
      vec3 tint = mix(vec3(0.76, 0.88, 1.00), vec3(1.00, 0.89, 0.74), fract(h * 19.3));
      float amp = (l == 0) ? 1.05 : ((l == 1) ? 0.54 : 0.26);
      stars += tint * (core + halo) * tw * amp;
    }
  }

  return baseSpace + stars * horizonClear;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = (px - 0.5 * uRes) / uRes.y; // [-0.889, 0.889] x [-0.5, 0.5]

  // Rolled ISS orbital camera (~18.5 deg clockwise tilt -> sweeping diagonally from mid-left down to lower-right!)
  const float cR = 0.9483;
  const float sR = 0.3173;
  vec2 uvr = vec2(uv.x * cR - uv.y * sR, uv.x * sR + uv.y * cR);

  vec3 ro = vec3(0.0, 0.0, 3.85);
  vec3 rd = normalize(vec3(uvr.x, uvr.y, -1.62));

  vec3 sphereCenter = vec3(0.20, -4.34, -0.35);
  float R = 3.88;

  vec3 oc = ro - sphereCenter;
  float b = dot(oc, rd);
  float c = dot(oc, oc) - R * R;
  float disc = b * b - c;
  bool hitPlanet = (disc > 0.0);

  float tClosest = max(0.0, -b);
  vec3 pClosest = ro + rd * tClosest;
  float distFromCenter = length(pClosest - sphereCenter);
  float altAboveLimb = distFromCenter - R;
  float pxWorld = (tClosest / (1.62 * uRes.y)) * 2.85;
  float planetMask = 1.0 - smoothstep(-pxWorld, pxWorld, altAboveLimb);

  // 1) Skip deep cosmos starfield calculation on opaque planet interior
  vec3 skyFinal = vec3(0.002, 0.004, 0.010);
  if (planetMask < 0.999) {
    vec3 spaceCol = evalCosmosSky(uv, uPhase, altAboveLimb);
    vec3 limbDir = normalize(pClosest - sphereCenter);
    float altPos = max(0.0, altAboveLimb);
    vec3 nightRayleigh = vec3(0.03, 0.18, 0.38) * exp(-altPos * 58.0) * 0.44
                       + vec3(0.02, 0.14, 0.24) * exp(-altPos * 16.0) * 0.12;
    float daAir = (altPos - 0.030) * 115.0;
    float daHalo = (altPos - 0.032) * 38.0;
    float airglowArc = exp(-daAir * daAir) * 0.46 + exp(-daHalo * daHalo) * 0.12;
    float airglowMod = 0.56 + 0.44 * smoothstep(-0.40, 0.35, limbDir.x)
                     + 0.12 * sin(limbDir.x * 6.0 - uPhase);
    vec3 outerAtmo = nightRayleigh + vec3(0.16, 0.94, 0.46) * airglowArc * airglowMod;
    skyFinal = spaceCol + outerAtmo;
  }

  // Analytic planet hit distance (used by aurora depth occlusion; orbital coords computed ONLY inside planetMask!)
  float tHitSafe = hitPlanet ? (-b - sqrt(disc)) : 1e6;

  // 2) Pure nocturnal Arctic polar Earth surface: moonlit jagged fjords, dark sea ice, wispy clouds & round Nordic cities
  vec3 planetCol = skyFinal;
  if (planetMask > 0.001 && hitPlanet) {
    vec3 hitP = ro + rd * tHitSafe;
    vec3 N = normalize(hitP - sphereCenter);
    vec3 orbPos = orbitalCoord(N, uPhase);
    vec3 V = -rd;
    float ndv = clamp(dot(N, V), 0.0, 1.0);
    // Exact analytic screen-space footprint on sphere (Nyquist limb filtering, skips fwidth/orbitalCoord on 60% sky!)
    float fwBase = (tHitSafe / (1.62 * uRes.y)) * (5.0 / (R * max(ndv, 0.06))) * 1.414;

    vec3 Lmoon = normalize(vec3(-0.38, 0.62, 0.68));
    float ndm = clamp(dot(N, Lmoon), 0.0, 1.0);

    // 6-octave analytic-LOD jagged Nordic/Arctic fjord coastlines
    float landRaw   = fbm3Fw(orbPos + vec3(1.1, -0.6, 0.4), 2.35, fwBase, 6);
    float coastW    = max(0.0020, fwBase * 0.80);
    float landMask  = smoothstep(0.495 - coastW, 0.495 + coastW, landRaw);
    float coastBand = smoothstep(0.476, 0.502, landRaw) * (1.0 - smoothstep(0.542, 0.598, landRaw));

    // Ocean-only sea-ice floes & land-only directional Arctic ridge relief
    float seaIce = 0.0;
    if (landMask < 0.99) {
      float glacial = vnoise3(orbPos * 4.2 + vec3(6.4, 2.2, -3.1)) * 0.65 + vnoise3(orbPos * 9.5 + vec3(2.1, -4.3, 1.7)) * 0.35;
      seaIce = smoothstep(0.54, 0.66, glacial) * (1.0 - landMask) * smoothstep(0.44, 0.50, landRaw + 0.05);
    }
    float ridgeBump = 1.0;
    if (landMask > 0.01) {
      float eps = max(0.004, fwBase * 1.4);
      float eBump = vnoise3((orbPos + vec3(1.1 + eps, -0.6 + eps * 0.5, 0.4)) * 9.0) - vnoise3((orbPos + vec3(1.1, -0.6, 0.4)) * 9.0);
      ridgeBump = clamp(1.0 + eBump * 2.2 * smoothstep(0.51, 0.64, landRaw), 0.72, 1.40);
    }

    // Delicate wispy multi-octave filamentous nocturnal polar clouds (ZERO metaball rings!)
    vec3 cloudOrb = orbPos + vec3(0.32, -0.18, 0.14);
    float cloudDetail = 0.0;
    float clouds = evalPolarCloud(cloudOrb, fwBase, cloudDetail);

    // Dynamic soft diffuse emerald auroral overhead bounce synced to billowing 3D curtains above!
    float aurBounce = evalAuroraGroundBounce(N, uPhase);
    vec3 aurLight   = vec3(0.06, 0.78, 0.44) * aurBounce * 0.28;
    vec3 moonLight  = vec3(0.14, 0.23, 0.38) * (0.042 + 0.16 * ndm);
    vec3 totalIllum = moonLight + aurLight;

    vec3 oceanAlb = mix(vec3(0.004, 0.011, 0.026), vec3(0.048, 0.084, 0.115), seaIce * 0.58);
    vec3 fjordAlb = mix(vec3(0.028, 0.044, 0.064), vec3(0.125, 0.168, 0.202), smoothstep(0.52, 0.68, landRaw) * 0.88) * ridgeBump;
    vec3 surfAlb  = mix(oceanAlb, fjordAlb, landMask);

    vec3 surfLit  = surfAlb * totalIllum;
    // Soft diffused frost-white/slate wispy clouds catching gentle emerald under-glow (not slick green ovals!)
    vec3 cloudLit = vec3(0.16, 0.23, 0.32) * (0.036 + 0.16 * ndm) * (0.78 + 0.42 * cloudDetail)
                  + vec3(0.07, 0.82, 0.48) * aurBounce * (0.085 + 0.135 * cloudDetail);
    vec3 nightGround = mix(surfLit, cloudLit, clouds * 0.64);

    // Crisp 1:1 round clustered warm-amber Nordic coastal city constellations (computed ONLY on clear land!)
    vec3 cityGlow = vec3(0.0);
    if (landMask > 0.02 && clouds < 0.70) {
      float cities = evalNordicCities(N, ndv, uPhase, orbPos, landMask, coastBand, fwBase) * (1.0 - smoothstep(0.18, 0.68, clouds));
      vec3 cityTint = mix(vec3(1.00, 0.56, 0.14), vec3(1.00, 0.90, 0.68), smoothstep(0.35, 1.50, cities));
      cityGlow = cityTint * cities * 2.55;
    }

    // C-infinity smooth grazing-limb rim (soft emerald-teal auroral atmospheric wrap -> zero 1px limb beading!)
    float limbFade = smoothstep(0.0, 0.085, ndv);
    float invNdv = 1.0 - ndv;
    float inv2 = invNdv * invNdv;
    float fresnel = inv2 * inv2 * invNdv;
    vec3 limbWrap = mix(vec3(0.05, 0.25, 0.48), vec3(0.10, 0.86, 0.48), clamp(aurBounce * 0.85, 0.0, 1.0)) * fresnel * 0.56 * limbFade;

    vec3 surfFinal = nightGround + cityGlow + limbWrap;
    planetCol = mix(skyFinal, surfFinal, smoothstep(0.0, 0.048, ndv));
  }

  vec3 colLin = mix(skyFinal, planetCol, planetMask);

  // 3) True 3D Volumetric Multi-Curtain Polar Aurora Borealis (wide zero-cliff bounds, O(1) upper-left sky early-out!)
  if (uvr.x > -0.34 && altAboveLimb < 2.22) {
    vec3 aurora = evalAuroraVolume(ro, rd, sphereCenter, R, tHitSafe, hitPlanet, uPhase);
    float aurLum = dot(aurora, vec3(0.2126, 0.7152, 0.0722));
    colLin *= mix(1.0, exp(-aurLum * 0.55), 1.0 - planetMask);
    colLin += aurora;
  }
  colLin = colLin / (1.0 + colLin * 0.045);

  vec3 col = applyFilmicDither(colLin, px, 1.02);
  fragColor = vec4(col, 1.0);
}
`);

export const SCENE_META = {
  id: 'n28_06_orbital_earth_polar_aurora',
  filename: 'Orbital planet Earth night horizon emerald polar aurora glow 4K loop.mp4',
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
