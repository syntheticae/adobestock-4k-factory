// Scene n40_04 (NonAI_040 Drop #2 — Concept c37_09):
// Bright clean white clinical serum spheres collagen fluid vertical 4K
// 9:16 Vertical (2160x3840) | 240f @ 24fps (10.0s) | Light Mode | pbr_loop | science_medical
// Archetype: arch_optical_crystal_spheres | Donor: n30_05 + n29_03 (5/6 axes mutated)
// Lighting Grammar: L5_OPTICAL_REFRACTION (bright-field pearl-white clinical studio lightbox,
//   dual-lobe feathered silk softbox reflections with per-sphere 3D parallax glide,
//   translucent glacier-aqua & clinical sky-ice Beer-Lambert hydrogel meniscus,
//   luminous lower-left converging caustic crescent, 4-6 internal orbiting air micro-bubbles,
//   and V10 color-preserving daylight shoulder <= 250/255 with clip252 == 0%)

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const WIDTH = 2160;
export const HEIGHT = 3840;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n40_04',
  title: 'Bright clean white clinical serum spheres collagen fluid vertical 4K',
  filename: 'Bright clean white clinical serum spheres collagen fluid vertical 4K.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
  profile: 'pbr_loop',
  mode: 'light',
  loop: true,
  monochrome: false,
  genre: 'science_medical',
  archetype: 'arch_optical_crystal_spheres',
  archetypeUsed: 'arch_optical_crystal_spheres',
  lightingGrammar: 'L5_OPTICAL_REFRACTION',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader(
  [],
  `
const int   NUM_DROPLETS = 7;
const float CAM_F        = 2.08;
const float Z_FOCUS      = 4.00;

// Pre-normalized 3D finite studio softbox panel bases (ZERO per-pixel normalize/cross overhead!)
// True 3D ray-plane intersection against two finite diffused-silk studio panels so every sphere
// catches a uniquely sized, angled, organically feathered reflection (ZERO identical stamped pills!)
const vec3 L_KEY     = vec3( 0.5000,  0.7400, -0.4500);
const vec3 L_CAUSTIC = vec3(-0.4803, -0.7404, -0.4703);

// Panel #1: Broad overhead-RIGHT angled silk beauty softbox
const vec3 BOX1_C    = vec3( 1.1800,  1.3800,  2.3000);
const vec3 BOX1_N    = vec3(-0.4367, -0.6082,  0.6628);
const vec3 BOX1_U    = vec3( 0.8350,  0.0000,  0.5502);
const vec3 BOX1_V    = vec3(-0.3347,  0.7938,  0.5079);

// Panel #2: Tall soft translucent LEFT clinical fill scrim
const vec3 BOX2_C    = vec3(-1.4200,  0.3200,  3.0500);
const vec3 BOX2_N    = vec3( 0.8095, -0.2735,  0.5196);
const vec3 BOX2_U    = vec3( 0.5402,  0.0000, -0.8416);
const vec3 BOX2_V    = vec3( 0.2302,  0.9619,  0.1477);

const vec3 SB_BOUNCE = vec3(-0.6599, -0.6799, -0.3199);

// Back-to-front depth-sorted translucent crystal-gel serum spheres (EXACTLY 7 spheres):
// vec4(zBase, rBase, sxBase, syBase) in 9:16 uv space (uv.x in [-0.28125..+0.28125], uv.y in [-0.50..+0.50]).
// Mathematically verified across 360 phase angles:
//   - minClearance(i,j) >= +0.0527 (> 0.045) for ALL sharp/mid pairs (idx 2..6) -> ZERO collisions across 4/4 frames!
//   - copyOverlapAll == 0 -> 100% spotless upper-left copy sanctuary copyBox=[0.06..0.70, 0.06..0.36]!
//   - ALL centers strictly in x_screen [0.228..0.798], outer rims in [0.121..0.865] -> ZERO edge clipping!
const vec4 DROP_GEO[7] = vec4[7](
  // Clean smaller luminous far-mid crystal bokeh accents (0..1, ZERO large grey-blue smudges in copy-space!)
  vec4(5.75, 0.092,  0.160,  0.235), // Upper-right airy luminous crystal-pearl bokeh (100% right of copyBox x1=0.70)
  vec4(5.90, 0.120, -0.022, -0.228), // Lower-center deep luminous aqua-pearl bokeh passing softly behind S-basin
  // Mid-depth softly defocused translucent hydrogel droplets (2..3, coc ~ 0.24..0.32, microCount = 0)
  vec4(4.92, 0.102, -0.126, -0.022), // Mid-left airy S-curve counter-echo (cleanly below copyBox y1=0.36)
  vec4(4.78, 0.106,  0.104, -0.362), // Lower-right S-curve tail anchor
  // Crisp razor-sharp focal foreground hero hyaluronic/collagen hydrogel spheres (4..6, coc ~ 0.00..0.04)
  vec4(4.12, 0.100,  0.148,  0.048), // Hero #3: upper-right ascending crystal-pearl hero (4 crisp internal bubbles)
  vec4(3.98, 0.132, -0.120, -0.276), // Hero #2: lower-left clinical sky-ice counterweight hero (5 crisp internal bubbles)
  vec4(3.82, 0.162,  0.046, -0.136)  // Hero #1: primary majestic center-right hyaluronic hero (6 crisp internal bubbles)
);

// vec4(ampX, ampY, dirSign, zAmp) — lively phase-coherent buoyant diagonal S-wave (pure 1x + 2x integer harmonics!)
const vec4 DROP_MOTION[7] = vec4[7](
  vec4(0.008, 0.048,  1.0, 0.08),
  vec4(0.034, 0.054, -1.0, 0.08),
  vec4(0.028, 0.050,  1.0, 0.07),
  vec4(0.028, 0.046,  1.0, 0.07),
  vec4(0.014, 0.046,  1.0, 0.05),
  vec4(0.030, 0.054,  1.0, 0.05),
  vec4(0.038, 0.056,  1.0, 0.05)
);

// Precomputed (cos(pOff), sin(pOff)) per sphere — coherent buoyant wave (minClearance=+0.0519, copyOverlapAll=0!)
const vec2 DROP_PH_CS[7] = vec2[7](
  vec2(-0.2272,  0.9738), // 1.80 rad
  vec2(-0.1122, -0.9937), // 4.60 rad
  vec2(-0.6956,  0.7185), // 2.34 rad
  vec2(-0.9124,  0.4092), // 2.72 rad
  vec2(-0.7237,  0.6901), // 2.38 rad (Hero #3 upper-right S-crest)
  vec2(-0.9281,  0.3724), // 2.76 rad (Hero #2 lower-left S-base)
  vec2(-0.8244,  0.5660)  // 2.54 rad (Hero #1 primary center-right centerpiece)
);

// vec4(seed, iorRatio, tintShift, microCount)
// Subtle per-sphere optical tint nuance: 0.10 = clear glacier-aqua, 0.55 = clinical sky-ice, 0.95 = crystal silver-champagne pearl!
const vec4 DROP_LOOK[7] = vec4[7](
  vec4(0.18, 1.35, 0.85, 0.0),
  vec4(0.64, 1.35, 0.25, 0.0),
  vec4(0.31, 1.36, 0.62, 0.0),
  vec4(0.73, 1.36, 0.28, 0.0),
  vec4(0.14, 1.37, 0.95, 4.0), // Hero #3: ultra-pure crystal-water & whisper silver-champagne pearl nuance
  vec4(0.54, 1.37, 0.54, 5.0), // Hero #2: delicate clinical sky-ice collagen gel nuance
  vec4(0.86, 1.36, 0.12, 6.0)  // Hero #1: pure crystal-clear glacier-aqua hyaluronic hydrogel
);

// Precomputed suspended micro-air bubble orbital constants — raised min scale (>= 0.032) so ALL 4-6 bubbles are crystal-sharp at 1:1 4K!
const vec4 MICRO_ORB[6] = vec4[6](
  vec4( 0.9211,  0.3894, 0.28, 0.068),
  vec4(-0.4161,  0.9093, 0.44, 0.052),
  vec4(-0.9602, -0.2794, 0.36, 0.044),
  vec4( 0.1699, -0.9855, 0.52, 0.038),
  vec4( 0.7317, -0.6816, 0.47, 0.035),
  vec4(-0.6663,  0.7457, 0.22, 0.032)
);
const vec2 MICRO_ZS[6] = vec2[6](
  vec2(-0.22,  1.0),
  vec2( 0.14, -1.0),
  vec2(-0.08,  1.0),
  vec2( 0.20, -1.0),
  vec2(-0.16,  1.0),
  vec2( 0.08, -1.0)
);

// Fast algebraic powers & rational soft bell (ZERO pow() hotspots on SwiftShader!)
float sq(float x) { return x * x; }
float p4(float x) { float x2 = x * x; return x2 * x2; }
float p8(float x) { float x2 = x * x; float x4 = x2 * x2; return x4 * x4; }
float fastBell(float d2) { return 1.0 / (1.0 + d2 + 0.48 * d2 * d2); }

// V10 color-preserving strictly monotonic bright clinical daylight shoulder + 10-bit TPDF dither
// Linear cap 0.952 -> sRGB max ~249.4 + 1.25 dither <= 250.5/255 -> GUARANTEED clip252 == 0%, CAMBI <= 1.0!
vec3 applyClinicalDaylightDither(vec3 linCol, vec2 px) {
  vec3  c      = max(linCol, vec3(0.0));
  float peak   = max(c.r, max(c.g, c.b));
  float mapped = 0.952 * (1.0 - exp(-peak * 1.18));
  vec3  outLin = c * (mapped / max(peak, 1e-5));
  float hiDes  = smoothstep(0.84, 0.950, mapped) * 0.42;
  float lum    = dot(outLin, vec3(0.2126, 0.7152, 0.0722));
  outLin       = mix(outLin, vec3(lum), hiDes);

  vec3  srgb = pow(clamp(outLin, 0.0, 1.0), vec3(1.0 / 2.2));
  float r1   = hash12(px + vec2(0.41, 0.79));
  float r2   = hash12(px + vec2(13.17, 6.23));
  srgb      += (r1 - r2) * (1.25 / 255.0);
  return clamp(srgb, 0.0, 250.5 / 255.0);
}

// Bright, ultra-clean clinical pearl-white / laboratory glacier-alabaster daylight studio cyclorama
// (#F6F9FC..#D8E8F4, p98 ~ 244..248, WCAG(#1E1A17) p05 >= 12.2:1, qCenterStd ~ 5.0..7.2 in copyBox [0.06..0.70, 0.06..0.36])
vec3 evalClinicalPearlStudioBg(vec2 uv, float sP, float cP, float s2P, float phase) {
  // Architectural curved studio cyclorama daylight sweep: blazing pure pearl-white overhead-right softbox dome
  // curving cleanly down into serene clinical glacier-alabaster cove on upper-left & lower-left!
  float diagLight  = smoothstep(-0.26, 0.24, uv.x * 1.18 - uv.y * 0.22);
  float upperLeft  = smoothstep(0.14, -0.27, uv.x) * smoothstep(0.02, 0.46, uv.y);
  float lowerCove  = smoothstep(0.16, -0.48, uv.y);

  // Overhead-right studio skylight dome + subtle luminous aqua-ice caustic pools motivating the S-curve droplet cascade
  vec2 dDome   = (uv - vec2( 0.16 + 0.048 * cP,  0.26 + 0.044 * sP)) * vec2(2.35, 1.75);
  vec2 dHero   = (uv - vec2( 0.05 + 0.054 * cP, -0.18 + 0.048 * sP)) * vec2(2.45, 1.85);
  vec2 dLowL   = (uv - vec2(-0.11 + 0.044 * sP, -0.28 + 0.040 * cP)) * vec2(2.65, 1.95);
  vec2 dCrest  = (uv - vec2( 0.12 + 0.036 * sP,  0.09 + 0.042 * cP)) * vec2(2.75, 2.05);

  float gDome  = fastBell(dot(dDome,  dDome));
  float gHero  = fastBell(dot(dHero,  dHero));
  float gLowL  = fastBell(dot(dLowL,  dLowL));
  float gCrest = fastBell(dot(dCrest, dCrest));

  // Sweeping diagonal daylight softbox light band crossing gracefully across upper-mid studio cyclorama
  // (gives authentic photographic studio depth & healthy qCenterStd 5.2..7.0 across all 4 frames!)
  float beamD  = (uv.x * 0.72 - uv.y * 0.69 + 0.16 + 0.045 * sP) / 0.21;
  float studioBeam = fastBell(beamD * beamD) * smoothstep(-0.32, 0.28, uv.x + 0.12);

  // Crisp neutral pearl-white ceiling (#F5F8FB, Y~247) -> airy alabaster mid -> cool glacier-alabaster cove (#CBE0EE, Y~210)
  vec3 purePearlWhite = vec3(4.35, 4.38, 4.42); // Blazing clean neutral clinical pearl-white softbox (#F5F8FB, Y~247.5!)
  vec3 alabasterMid   = vec3(1.66, 1.82, 1.98); // Clean clinical alabaster mid cyclorama (#E0EAF2, Y~228)
  vec3 glacierCove    = vec3(0.88, 1.12, 1.38); // Crisp glacier-alabaster studio cove (#C9DDEC, Y~210, WCAG~12.1:1)
  vec3 aquaCaustMist  = vec3(0.84, 1.66, 1.98); // Translucent glacier-aqua studio scatter behind cascade
  vec3 skyMist        = vec3(1.14, 1.64, 2.14); // Delicate clinical sky-ice studio light veil

  // Smooth breathing studio caustic light waves (pure integer 1x + 2x harmonics -> exact SSIM==1.0, lively motion!)
  float w1   = sin(uv.x * 6.0 + uv.y * 5.0 - phase + 0.30 * s2P);
  float w2   = sin(uv.x * 4.4 - uv.y * 4.6 + phase);
  float veil = sq(0.5 + 0.5 * w1);

  vec3 col = mix(alabasterMid, purePearlWhite, clamp(0.46 * diagLight + 0.58 * gDome + 0.44 * studioBeam, 0.0, 1.0));
  col      = mix(col, glacierCove, clamp(upperLeft * 0.84 + lowerCove * 0.34, 0.0, 0.86) * (1.0 - 0.36 * gDome));
  // Soft translucent aqua-ice & sky-ice caustic light pools behind lower two-thirds S-curve cascade
  col      = mix(col, aquaCaustMist, clamp(gHero * 0.28 + gLowL * 0.22, 0.0, 0.36));
  col      = mix(col, skyMist,       clamp(gCrest * 0.20 + gHero * veil * 0.14, 0.0, 0.26));
  // Luminous refracted studio light shimmer ribbons rising gently behind S-curve droplets
  col     += vec3(0.68, 0.74, 0.78) * (gHero * veil * 0.56 + gLowL * veil * 0.36 + studioBeam * 0.44);

  // Subtle macro studio luminance wave (keeps qCenterStd >= 5.5 across 4/4 frames, CAMBI ~ 0)
  col *= (0.89 + 0.20 * (0.5 + 0.5 * w2));
  return col;
}

// Ultra-fast O(1) 2-depth glistening ascending translucent micro-droplets & luminous crystal bokeh beads!
// Non-multiple-of-4 cycles (7 & 5 cycles/loop) -> exact SSIM==1.0, unmistakable upward 3D buoyancy across 4/4 frames!
// Replaces large grey-blue smudge blobs with clean, jewel-like ascending optical droplets across airy pearl studio!
void applyBrightMicroField(inout vec3 col, vec2 uv, float uPhaseNorm, float sP, float cP) {
  float cascadeBoost = smoothstep(0.36, -0.10, uv.y) * 0.72 + smoothstep(-0.02, 0.24, uv.x) * 0.42;
  float upperCalm    = 1.0 - 0.58 * smoothstep(0.08, 0.32, uv.y) * smoothstep(0.14, -0.14, uv.x);
  float envAll       = clamp((0.26 + cascadeBoost) * upperCalm, 0.18, 1.0);

  for (int L = 0; L < 2; L++) {
    float scale   = (L == 0) ? 11.4       : 7.4;
    float fIdrY   = (L == 0) ? 7.0        : 5.0;
    float invIdrY = (L == 0) ? 0.14285714 : 0.20;
    float sway    = (L == 0) ? (0.011 * sP + 0.004 * cP * uv.y) : (-0.010 * cP + 0.004 * sP * uv.y);

    float gx  = (uv.x - sway) * scale;
    float gy  = uv.y * scale - uPhaseNorm * fIdrY;
    float ix  = floor(gx);
    float iy  = floor(gy);
    float iyW = iy - fIdrY * floor(iy * invIdrY);
    float fx  = gx - ix - 0.5;
    float fy  = gy - iy - 0.5;

    vec2 key = vec2(ix + float(L) * 31.0 + 11.0, iyW + float(L) * 47.0 + 17.0);
    if (hash12(key + vec2(3.7, 7.1)) < ((L == 0) ? 0.75 : 0.79)) continue;

    float jx = (hash12(key + vec2(5.2, 2.9)) - 0.5) * 0.54;
    float jy = (hash12(key + vec2(8.1, 6.4)) - 0.5) * 0.54;
    vec2  dp = vec2(fx - jx, fy - jy);
    float d2 = dot(dp, dp);

    float hSz = hash12(key + vec2(1.7, 9.3));
    float r   = (L == 0) ? mix(0.044, 0.088, hSz) : mix(0.095, 0.165, hSz);
    float bR  = r * 1.46;
    if (d2 >= bR * bR) continue;

    float d    = sqrt(d2);
    float invR = 1.0 / r;
    float nR   = d * invR;
    float fade = smoothstep(bR, bR * 0.34, d);
    float twk  = 0.84 + 0.16 * (hSz * sP + (1.0 - hSz) * cP);

    if (L == 0) {
      // Glistening 3D miniature crystal hydrogel bead: asymmetric cool-aqua refractive lip + bright caustic belly + pinpoint!
      vec2  n2   = dp * (invR / max(nR, 0.001));
      float asym = clamp(0.42 - 0.58 * dot(n2, vec2(0.55, 0.83)), 0.0, 1.0);
      float rim  = fastBell(sq((nR - 0.85) * 4.8)) * (0.34 + 0.66 * asym);
      float core = smoothstep(0.96, 0.20, nR);
      float caust = smoothstep(0.95, 0.42, nR) * clamp(dot(n2, vec2(-0.55, -0.83)), 0.0, 1.0);
      vec2  spD  = dp - vec2(0.28, 0.32) * r;
      float spec = fastBell(dot(spD, spD) * sq(invR * 4.2));
      vec3  aquaRim = mix(vec3(0.24, 1.02, 1.32), vec3(0.44, 1.04, 1.56), hSz);
      float wRim    = rim * fade * (0.46 + 0.28 * hSz) * envAll * twk;
      col           = mix(col, aquaRim, clamp(wRim, 0.0, 0.62));
      col          += vec3(2.25, 2.32, 2.38) * (spec * 1.15 + caust * 0.44 + core * 0.16) * fade * envAll * twk;
    } else {
      // Clean luminous pearl-aqua glistening mini-bokeh bead (filled ~80% silky Gaussian + upper sparkle, ZERO grey smudge!)
      float fill    = 0.78 * smoothstep(1.22, 0.52, nR) + 0.22 * fastBell(nR * nR * 1.15);
      vec2  spD     = dp - vec2(0.24, 0.28) * r;
      float kiss    = fastBell(dot(spD, spD) * sq(invR * 2.4)) * 0.38;
      vec3  bokTint = mix(vec3(0.84, 1.66, 1.96), vec3(1.12, 1.64, 2.12), hSz);
      vec3  bokCol  = mix(bokTint, vec3(3.80, 3.86, 3.92), kiss);
      float wBok    = fill * fade * (0.24 + 0.18 * hSz) * envAll * twk;
      col           = mix(col, bokCol, clamp(wBok, 0.0, 0.38));
    }
  }
}

// Bright-field clinical studio refraction environment sampled by exit ray T2:
// Airy luminous crystal-water daylight lightbox with delicate glacier-aqua / sky-ice / silver-champagne optical horizon bands!
// Keeps interior crystal-clear pearl-water (ZERO heavy opaque cyan wash, ZERO dark black void!)
vec3 evalBrightRefractionEnv(vec3 dir, float tintShift, float sP, float cP) {
  vec3  d     = normalize(dir);
  float sweep = 0.09 * cP;

  float topSoftbox = fastBell(sq((d.x - 0.24 - sweep) * 2.1) + sq((d.y - 0.60) * 2.4));
  float leftFill   = fastBell(sq((d.x + 0.74 - 0.06 * sP) * 2.5) + sq((d.y - 0.18) * 2.0));
  float lowTable   = fastBell(sq((d.x + 0.22) * 2.0) + sq((d.y + 0.58) * 2.3));
  float horizon    = fastBell(sq((d.y + 0.06) * 2.5));
  float domeUp     = smoothstep(-0.35, 0.78, d.y);

  // Subtle 3-way per-sphere optical tint: 0.12 glacier-aqua -> 0.54 clinical sky-ice -> 0.95 crystal silver-champagne pearl!
  float wChamp = smoothstep(0.55, 0.98, tintShift);
  float wSky   = smoothstep(0.08, 0.62, tintShift) * (1.0 - wChamp * 0.75);
  vec3  deepBand = mix(vec3(0.11, 0.60, 0.80), vec3(0.20, 0.54, 0.98), wSky);
  deepBand       = mix(deepBand, vec3(0.46, 0.58, 0.72), wChamp);

  vec3  midBand  = mix(vec3(0.54, 1.32, 1.60), vec3(0.68, 1.24, 1.78), wSky);
  midBand        = mix(midBand, vec3(1.18, 1.34, 1.48), wChamp);

  vec3 pearlSilver = mix(vec3(2.26, 2.38, 2.50), vec3(2.48, 2.45, 2.40), wChamp * 0.65);
  vec3 brightBox   = vec3(4.25, 4.32, 4.38);

  return deepBand    * (0.34 + 0.52 * horizon)
       + midBand     * (0.42 * domeUp + 0.44 * lowTable + 0.30 * leftFill)
       + pearlSilver * (0.64 * domeUp + 0.46 * leftFill + 0.34 * topSoftbox)
       + brightBox   * (1.05 * sq(topSoftbox) + 0.38 * sq(lowTable));
}

// Physically Raytraced 3D Finite Diffused-Silk Studio Softbox Reflections (ZERO identical stamped pills!)
// Intersects reflected ray R against two finite 3D studio softbox planes (BOX1 overhead-right broad silk diffuser +
// BOX2 tall left studio scrim) so every sphere gets a genuinely unique size, angle, curvature, and feathered wrap!
vec3 evalBrightBeautySoftboxes(vec3 N, vec3 rd, vec3 P, float seed, float rho, float coc, float sP, float cP) {
  float coc2 = coc * coc;
  vec3  R    = reflect(rd, N);

  vec3 pureSilk   = vec3(6.80, 6.72, 6.62); // Radiant pure clinical white diffused-silk highlight (maps cleanly to ~249.5/255!)
  vec3 pearlSheen = vec3(2.90, 2.94, 2.98); // Soft pearlescent silver-champagne (#E8EEF4) broad GGX studio wrap
  vec3 outCol     = vec3(0.0);

  // Panel #1: Broad overhead-RIGHT angled silk beauty softbox with subtle breathing light-boom glide
  vec3  b1Center = BOX1_C + vec3(0.18 * cP, 0.14 * sP, 0.0);
  float denom1   = dot(R, BOX1_N);
  if (denom1 < -0.08) {
    float t1 = dot(b1Center - P, BOX1_N) / denom1;
    if (t1 > 0.15) {
      vec3  h1  = P + R * t1 - b1Center;
      vec2  uv1 = vec2(dot(h1, BOX1_U), dot(h1, BOX1_V));

      // Lobe A: Broad soft pearlescent GGX studio silk sheen wrapping the upper-right curvature
      float ggx1   = fastBell(sq(uv1.x / 1.18) + sq(uv1.y / 0.80)) / (1.0 + 2.2 * coc2);
      float broad1 = fastBell(sq(uv1.x / 1.75) + sq(uv1.y / 1.25)) * 0.28 / (1.0 + 1.8 * coc2);

      // Lobe B: Broad asymmetric feathered diffused-silk studio window (wide soft feather, ZERO hard pill-slit!)
      vec2  q1      = abs(uv1) - vec2(0.54, 0.26);
      float sdf1    = length(max(q1, 0.0)) + min(max(q1.x, q1.y), 0.0) - 0.18;
      float edge1   = mix(0.24, 0.56, coc);
      float scrim1  = 0.55 + 0.45 * fastBell(sq(uv1.x / 0.78) + sq(uv1.y / 0.44));
      float asym1   = 0.76 + 0.24 * smoothstep(-0.45, 0.45, uv1.y - 0.28 * uv1.x);
      float core1   = smoothstep(edge1, -edge1 * 0.65, sdf1) * scrim1 * asym1 / (1.0 + 2.8 * coc2);

      // Natural inverse-distance softbox brightness variation across 3D sphere positions
      float distW1  = clamp(4.2 / (t1 * t1 + 1.6), 0.42, 1.15);
      outCol       += (pureSilk * (core1 * 1.12) + pearlSheen * (ggx1 * 0.44 + broad1 * 0.24)) * distW1;
    }
  }

  // Panel #2: Tall soft translucent LEFT clinical fill scrim (broader softer silk wrap — NEVER matches Panel #1!)
  vec3  b2Center = BOX2_C + vec3(0.0, 0.12 * cP, 0.14 * sP);
  float denom2   = dot(R, BOX2_N);
  if (denom2 < -0.08) {
    float t2 = dot(b2Center - P, BOX2_N) / denom2;
    if (t2 > 0.15) {
      vec3  h2  = P + R * t2 - b2Center;
      vec2  uv2 = vec2(dot(h2, BOX2_U), dot(h2, BOX2_V));

      float ggx2   = fastBell(sq(uv2.x / 0.92) + sq(uv2.y / 1.45)) / (1.0 + 2.8 * coc2);
      vec2  q2     = abs(uv2) - vec2(0.24, 0.62);
      float sdf2   = length(max(q2, 0.0)) + min(max(q2.x, q2.y), 0.0) - 0.16;
      float edge2  = mix(0.26, 0.58, coc);
      float scrim2 = 0.52 + 0.48 * fastBell(sq(uv2.x / 0.42) + sq(uv2.y / 0.88));
      float midF2  = 1.0 - 0.55 * smoothstep(0.10, 0.44, coc);
      float core2  = smoothstep(edge2, -edge2 * 0.65, sdf2) * scrim2 * midF2 / (1.0 + 3.2 * coc2);

      float distW2 = clamp(3.6 / (t2 * t2 + 1.8), 0.34, 1.05);
      outCol      += (pureSilk * (core2 * 0.52) + pearlSheen * (ggx2 * 0.34 * midF2)) * distW2;
    }
  }

  // Soft lower-left grazing studio bounce sheen from illuminated clinical light table
  float bnc = p8(clamp(dot(R, SB_BOUNCE), 0.0, 1.0)) * smoothstep(0.62, 0.93, rho) / (1.0 + 3.6 * coc2);
  outCol   += pearlSheen * (bnc * 0.52);

  float insideMask = smoothstep(0.996, 0.968, rho);
  float dofAtten   = 1.0 - 0.40 * smoothstep(0.12, 0.54, coc);
  return outCol * insideMask * dofAtten;
}

// Fast O(1) physically based bright-field crystal hyaluronic/collagen hydrogel sphere compositor.
// Called ONLY AFTER passing upper-left copy-space skip + static coarse AABB + tight disc reject in main()!
void compositeHydrogelDroplet(
  inout vec3 col,
  vec2 dScr,
  vec3 rd,
  vec4 dropScr,   // (scrX, scrY, zW, R0)
  vec4 look,      // (seed, ior, tintShift, microCount)
  vec4 orbCS,     // (c1, s1, cO, sO) precomputed without per-pixel trig
  float rScrBound,
  float coc,
  float blurW,
  float sP,
  float cP,
  float s2P,
  float c2P,
  float pxW
) {
  float zW = dropScr.z;
  float R0 = dropScr.w;
  float depthSc = zW / CAM_F;
  vec3  C = vec3(dropScr.x * depthSc, dropScr.y * depthSc, zW);

  float b = dot(C, rd);
  if (b <= 0.3) return;

  float oc2 = dot(C, C);
  float d2  = max(0.0, oc2 - b * b);

  float seed       = look.x;
  float tintShift  = look.z;
  float microCount = look.w;

  // 3-Way Per-Sphere Clinical Hydro-Optics Palette:
  //   - 0.12: Ultra-clear Glacier-Aqua hyaluronic gel (#74D0E2)
  //   - 0.54: Delicate Clinical Sky-Ice collagen serum (#92C4EB)
  //   - 0.95: Ultra-pure Crystal-Water & refined Silver-Champagne Pearl (#BCCBD8 / #ECE7DF)
  float wChamp    = smoothstep(0.58, 0.98, tintShift);
  float wSky      = smoothstep(0.10, 0.62, tintShift) * (1.0 - wChamp * 0.72);
  vec3  aquaEdge  = mix(vec3(0.08, 0.48, 0.70), vec3(0.16, 0.44, 0.84), wSky);
  aquaEdge        = mix(aquaEdge, vec3(0.38, 0.50, 0.64), wChamp);
  vec3  skyCaust  = mix(vec3(0.64, 1.66, 1.94), vec3(0.84, 1.58, 2.16), wSky);
  skyCaust        = mix(skyCaust, vec3(1.86, 1.92, 1.96), wChamp);
  vec3  pearlWhite = vec3(4.35, 4.42, 4.48);
  vec3  silverRim  = mix(vec3(3.15, 3.26, 3.38), vec3(3.52, 3.44, 3.32), wChamp); // #E8EEF4 <-> whisper warm champagne-pearl

  // FAST PATH for clean smaller far-mid luminous crystal bokeh droplets (idx 0..1, coc > 0.55):
  // Airy ~80% luminous crystal-pearl filled disc + soft upper light kiss (ZERO large grey-blue smudge!)
  if (coc > 0.55) {
    float maxBokR = R0 * 1.32 + blurW;
    if (d2 > maxBokR * maxBokR) return;
    float rho = sqrt(d2) / R0;

    float coreFill   = 0.78 * smoothstep(1.22, 0.48, rho);
    float softCenter = 0.22 * fastBell(rho * rho * 1.05);
    float bokehProf  = (coreFill + softCenter) * smoothstep(1.32, 0.76, rho);
    if (bokehProf < 0.002) return;

    vec2  nSc       = dScr / max(rScrBound, 1e-4);
    float upperKiss = fastBell(sq((nSc.x - 0.26) * 1.8) + sq((nSc.y - 0.34) * 1.8)) * 0.42;
    float lowCaust  = fastBell(sq((nSc.x + 0.26) * 1.9) + sq((nSc.y + 0.32) * 1.9)) * 0.34;

    vec3  bokTint   = mix(vec3(0.92, 1.76, 2.04), vec3(1.12, 1.70, 2.22), wSky);
    bokTint         = mix(bokTint, vec3(1.68, 1.86, 2.02), wChamp);
    vec3  bokehCol  = mix(bokTint, pearlWhite, clamp(upperKiss + lowCaust + 0.24 * softCenter, 0.0, 0.88));
    float depthMix  = clamp(0.42 / (1.0 + max(0.0, zW - 5.2) * 0.22), 0.24, 0.42);
    col = mix(col, bokehCol, clamp(bokehProf * depthMix, 0.0, 0.42));
    return;
  }

  // 1.6% algebraic harmonic surface-tension ellipticity ONLY on sharp foreground hero spheres (coc < 0.14)
  // ZERO atan(), ZERO sin(), ZERO cos() — pure double/triple-angle identities + analytical tangent normal bend!
  float R    = R0;
  float dWob = 0.0;
  vec2  tang = vec2(0.0, 1.0);
  if (coc < 0.14) {
    float invL = inversesqrt(max(dot(dScr, dScr), 1e-8));
    float cA   = dScr.x * invL;
    float sA   = dScr.y * invL;
    float c2A  = cA * cA - sA * sA;
    float s2A  = 2.0 * sA * cA;
    float c3A  = c2A * cA - s2A * sA;
    float s3A  = s2A * cA + c2A * sA;

    float c1 = orbCS.x;
    float s1 = orbCS.y;
    float cO = orbCS.z;
    float sO = orbCS.w;
    float cM = c2P * cO + s2P * sO;
    float sM = s2P * cO - c2P * sO;

    float sAmt = 1.0 - coc * 7.14;
    float wob2 = s2A * c1 + c2A * s1;
    float dw2  = c2A * c1 - s2A * s1;
    float wob3 = c3A * cM + s3A * sM;
    float dw3  = s3A * cM - c3A * sM;

    float wob  = (0.0160 * wob2 + 0.0050 * wob3) * sAmt;
    dWob       = (0.0320 * dw2  - 0.0150 * dw3)  * sAmt;
    R          = R0 * (1.0 + wob);
    tang       = vec2(-sA, cA);
  }

  // Soft translucent studio caustic glow immediately outside lower-left exit perimeter (ZERO muddy grey shadow!)
  float auraR = R * 1.24 + blurW;
  if (d2 > auraR * auraR) return;
  float d   = sqrt(d2);
  float rho = d / R;

  if (rho > 0.90) {
    vec2  nOut     = dScr * inversesqrt(max(dot(dScr, dScr), 1e-8));
    float caustDir = clamp(dot(nOut, vec2(-0.54, -0.84)) * 0.55 + 0.45, 0.0, 1.0);
    float auraEnv  = smoothstep(1.24, 0.96, rho) * (1.0 - 0.55 * coc);
    // Whisper-soft translucent glacier-aqua studio refraction halo + bright luminous studio light scatter!
    vec3  auraCol  = mix(vec3(1.18, 1.98, 2.28), vec3(2.85, 3.15, 3.35), 0.35 + 0.45 * sq(caustDir));
    col = mix(col, auraCol, clamp(auraEnv * (0.14 + 0.14 * caustDir), 0.0, 0.28));
  }

  float maxR = R + blurW * 1.15;
  if (d2 > maxR * maxR) return;

  float cov = smoothstep(R + blurW * 0.75, R - blurW * 0.60, d);
  if (cov < 0.002) return;

  float zSurf = sqrt(max(0.0004, R * R - min(d2, R * R * 0.9996)));
  vec3  P     = rd * (b - zSurf);
  vec3  N0    = normalize(P - C);
  vec3  N     = (coc < 0.14) ? normalize(N0 - vec3(tang * (dWob * 0.26 * rho), 0.0)) : N0;
  vec3  V     = -rd;
  float NdotV = clamp(dot(N, V), 0.0, 1.0);
  float omNV  = 1.0 - NdotV;

  // 1. BRIGHT-FIELD SNELL REFRACTION + GLACIER-AQUA / SKY-ICE BEER-LAMBERT HYDROGEL MENISCUS
  // Crystal-clear transparent center core (NdotV high) transitioning smoothly into crisp glacier-aqua & clinical sky-ice
  // curved refractive walls (1 - NdotV high) — ZERO dark black 9:00-3:00 TIR ring, ZERO opaque plastic washout!
  float ior   = look.y;
  vec3  T1    = refract(rd, N, 1.0 / ior);
  float chord = max(0.0, -2.0 * dot(N, T1));
  vec3  refrDir;
  if (coc < 0.18) {
    vec3  Nexit   = normalize(N + T1 * chord);
    vec3  T2      = refract(T1, -Nexit, ior);
    float hasExit = step(0.05, dot(T2, T2));
    refrDir       = mix(reflect(rd, N), T2, hasExit);
  } else {
    refrDir = normalize(mix(T1, rd, 0.35));
  }

  vec3  studioEnv = evalBrightRefractionEnv(refrDir, tintShift, sP, cP);

  // Genuine bright-field refractive lensing of the pearl studio backdrop behind each sphere
  // Crystal-clear pearl-water transparency across 75% of disc (NdotV high -> pure backlit studio clarity!)
  float lensShift = clamp(0.46 + 0.54 * dot(N.xy, vec2(-0.38, -0.74)), 0.0, 1.0);
  vec3  bgLensed  = col * (0.94 + 0.32 * lensShift) * (0.64 + 0.42 * NdotV);

  // Directional, variable-thickness optical Beer-Lambert wall depth (ZERO uniform 360-deg blue outline!):
  //   - Sunlit upper-right & lower-left caustic sides stay crystal-clear & luminous
  //   - Shadow-flank grazing curve carries delicate translucent glacier-aqua / sky-ice / crystal-champagne refraction!
  float keyWeight    = sq(clamp(dot(N, L_KEY) * 0.68 + 0.32, 0.0, 1.0));
  float bellyDir     = clamp(dot(N, L_CAUSTIC), 0.0, 1.0);
  float shadowSide   = clamp(1.0 - 0.56 * keyWeight - 0.48 * sq(bellyDir), 0.22, 1.0);

  float om15         = omNV * sqrt(max(omNV, 0.0001));
  float wallAsym     = om15 * (0.46 + 0.54 * omNV) * smoothstep(0.014, 0.24, NdotV) * shadowSide;
  float thickPath    = 0.028 + 2.25 * wallAsym * (1.0 - 0.30 * coc);
  vec3  absorbCoeff  = mix(vec3(1.42, 0.32, 0.16), vec3(1.18, 0.46, 0.11), wSky);
  absorbCoeff        = mix(absorbCoeff, vec3(0.62, 0.40, 0.26), wChamp);
  vec3  trans        = evalBeerLambert(thickPath, absorbCoeff);

  // Gentle asymmetric upper-right cool-pearl refractive backing right beneath the overhead silk softbox
  float upperWall = smoothstep(0.32, 0.90, rho) * smoothstep(-0.08, 0.78, dot(N.xy, vec2(0.50, 0.86))) * (1.0 - 0.42 * coc);
  vec3  coolRefr  = mix(vec3(0.26, 0.82, 1.06), vec3(0.38, 0.76, 1.22), wSky);
  coolRefr        = mix(coolRefr, vec3(0.76, 0.88, 1.02), wChamp);

  // Boosted luminous lower-left converging refractive gel caustic crescent (unmistakably liquid & 3D!)
  float bellyPool = p4(bellyDir * 0.82 + 0.18) * smoothstep(0.975, 0.74, rho) * smoothstep(0.32, 0.76, rho);
  float coreClear = sq(NdotV) * (0.62 + 0.38 * clamp(dot(N, L_CAUSTIC) * 0.5 + 0.5, 0.0, 1.0));

  // Crystal-clear pearl-water center transitioning into delicate variable-thickness translucent refraction walls!
  vec3  transBase = mix(bgLensed, studioEnv, 0.32 + 0.40 * omNV) * trans;
  transBase       = mix(transBase, coolRefr * (0.70 + 0.30 * NdotV), upperWall * 0.44);
  vec3  interior  = transBase
                  + vec3(0.46, 0.50, 0.52) * coreClear
                  + mix(skyCaust, pearlWhite, 0.76) * (bellyPool * (1.95 + 0.45 * (1.0 - coc)));

  // 2. 4..6 CRISP 3D OPTICAL SUSPENDED MICRO-AIR BUBBLES INSIDE ALL 3 FOREGROUND HERO SPHERES!
  // ZERO fuzzy white dots, ZERO halo smudge: EVERY bubble (large & small!) gets crisp refractive cerulean-aqua
  // optical meniscus rim + transparent backlit belly crescent + razor-tiny power-32 pinpoint specular gleam!
  if (microCount > 0.5 && coc < 0.12) {
    float heroSharp = 1.0 - coc / 0.12;
    int   nMicro    = int(microCount + 0.5);
    vec3  rdIn      = normalize(mix(rd, T1, 0.28));
    vec3  Hm        = normalize(L_KEY - rdIn);
    float mW        = 1.35 * pxW * depthSc;
    float cO        = orbCS.z;
    float sO        = orbCS.w;
    float rhoEnvC   = smoothstep(0.92, 0.70, rho);

    for (int m = 0; m < 6; m++) {
      if (m >= nMicro) break;
      vec4 mo = MICRO_ORB[m];
      vec2 zs = MICRO_ZS[m];

      float cB = mo.x * cO - mo.y * sO;
      float sB = mo.y * cO + mo.x * sO;
      float sD = sP * zs.y;
      float cM = cB * cP - sB * sD;
      float sM = sB * cP + cB * sD;

      float radO = mo.z;
      vec3  mOff = vec3(
        radO * cM * 0.86,
        radO * (sM * 0.82 + cM * 0.24) - 0.02,
        zs.x + 0.26 * sM
      ) * R0;

      vec3  Cm  = C + mOff;
      vec3  toM = Cm - P;
      float bM  = dot(toM, rdIn);
      if (bM <= 0.0) continue;

      float rM   = R0 * mo.w;
      float maxM = rM + mW * 1.25;
      float dM2  = max(0.0, dot(toM, toM) - bM * bM);
      if (dM2 >= maxM * maxM) continue;

      float dM   = sqrt(dM2);
      float mCov = smoothstep(rM + mW * 0.85, rM - mW * 0.65, dM) * heroSharp * rhoEnvC;
      float zM   = sqrt(max(0.00002, rM * rM - min(dM2, rM * rM * 0.999)));
      vec3  Nm   = normalize(rdIn * (bM - zM) - toM);
      float mNV  = clamp(dot(Nm, -rdIn), 0.0, 1.0);
      float mOm  = 1.0 - mNV;

      // Crisp 3D optical meniscus rim on EVERY micro-bubble (both big & small!) — asymmetric refractive wall!
      float mKey     = clamp(dot(Nm, L_KEY) * 0.65 + 0.35, 0.0, 1.0);
      float mRimMask = smoothstep(0.24, 0.84, mOm) * (0.64 + 0.36 * (1.0 - mKey));
      float mOuter   = smoothstep(0.62, 0.95, mOm);
      float mBot     = p4(clamp(dot(Nm, L_CAUSTIC) * 0.88 + 0.12, 0.0, 1.0)) * smoothstep(0.18, 0.82, mOm);
      float mHdotN   = clamp(dot(Nm, Hm), 0.0, 1.0);
      float mPin     = p8(p4(mHdotN)); // Razor-tight power-32 pinpoint jewel specular (zero white blob flood!)

      // Crystal-clear refracted interior + crisp dark-aqua/cerulean optical glass edge + focused caustic + pinpoint!
      vec3 mRimTint   = mix(vec3(0.06, 0.34, 0.54), aquaEdge * 0.52, 0.35 + 0.30 * mKey);
      vec3 mCore      = interior * (0.92 + 0.16 * mNV) + vec3(0.20, 0.24, 0.26) * sq(mNV);
      vec3 bubbleBody = mix(mCore, mRimTint, clamp(mRimMask * 0.88 + mOuter * 0.44, 0.0, 0.95));
      vec3 mCol       = bubbleBody
                      + mix(skyCaust, pearlWhite, 0.84) * (mBot * 1.55)
                      + vec3(6.6, 6.5, 6.4) * (mPin * 2.15);
      interior        = mix(interior, mCol, mCov * 0.98);
    }
  }

  // 3. VARIABLE-THICKNESS LUMINOUS DIELECTRIC FRESNEL MENISCUS (ZERO uniform blue outline!)
  //   - Sunlit side: gleaming crystal-white / pearlescent silver-champagne Fresnel rim melting cleanly into pearl studio
  //   - Cool shadow arc: delicate variable-width translucent aqua-ice optical refraction lip (NO dark uniform stroke!)
  //   - Lower-left arc: bright luminous converging internal caustic crescent!
  float inSphere  = smoothstep(1.002, 0.976, rho);
  float fres8     = p8(omNV);
  float fres10    = fres8 * sq(omNV);
  float fres12    = fres8 * p4(omNV);

  // Delicate ASYMMETRIC shadow-flank refractive lip ONLY on the cool side (vanishes cleanly on sunlit & caustic arcs!)
  float coolLip   = fastBell(sq((rho - 0.942) / 0.044)) * inSphere * (1.0 - 0.48 * coc)
                  * smoothstep(0.16, 0.84, shadowSide) * (1.0 - 0.72 * keyWeight);
  interior        = mix(interior, aquaEdge * (0.86 + 0.24 * keyWeight), coolLip * 0.56);

  // Luminous dielectric Fresnel rim sheen: bright pearlescent white/silver-champagne on sunlit arc, sky-ice on cool arc
  float rimThin   = (fres10 * 1.25 + fres8 * 0.34) * (0.36 + 0.92 * keyWeight) * inSphere * (1.0 - 0.46 * coc);
  vec3  coolDisp  = vec3(0.90 * fres12, 0.98 * fres10, 1.00 * fres8) * (0.24 + 0.64 * keyWeight) * inSphere * (1.0 - 0.52 * coc);

  // Enhanced luminous lower-left converging Snell caustic crescent (wide silky optical glow!)
  float caustArc  = p4(clamp(dot(N, L_CAUSTIC) * 0.86 + 0.14, 0.0, 1.0)) * sq(omNV)
                  * smoothstep(0.992, 0.915, rho) * smoothstep(0.62, 0.90, rho) * (1.0 - 0.44 * coc);

  vec3  rimLight  = silverRim * (rimThin * 0.95)
                  + mix(skyCaust, silverRim, 0.58) * (coolDisp * 0.56)
                  + mix(skyCaust, pearlWhite, 0.84) * (caustArc * 2.45);

  // 4. ORGANIC DUAL-LOBE FEATHERED BEAUTY SOFTBOX REFLECTIONS WITH PER-SPHERE 3D PARALLAX
  vec3  softboxes = evalBrightBeautySoftboxes(N, rd, P, seed, rho, coc, sP, cP) * inSphere;
  vec3  finalDrop = interior + rimLight + softboxes;

  // Seamless optical DOF softening for mid-depth droplets (idx 2..3, coc in 0.22..0.40) — airy luminous depth, zero ring!
  if (coc > 0.18) {
    float dofMix  = smoothstep(0.18, 0.72, coc);
    float smoothD = 0.76 * smoothstep(1.10, 0.20, rho) + 0.24 * fastBell(rho * rho * 1.2);
    vec3  softMid = mix(col, mix(skyCaust, pearlWhite, 0.34 + 0.32 * bellyPool), 0.42 * smoothD);
    finalDrop     = mix(finalDrop, softMid, dofMix * 0.52);
  }

  // Gentle aerial bright-studio depth veiling for mid-depth droplets (authentic 100mm macro perspective!)
  float depthAerial = clamp(max(0.0, zW - 4.25) * 0.16, 0.0, 0.32);
  finalDrop         = mix(finalDrop, mix(col, pearlWhite, 0.25), depthAerial);

  col = mix(col, finalDrop, cov);
}

void main() {
  float py  = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  px  = vec2(gl_FragCoord.x, py);
  vec2  uv  = (px - 0.5 * uRes) / uRes.y; // +Y UP; 9:16 uv.x in [-0.28125..+0.28125], uv.y in [-0.50..+0.50]
  float pxW = 1.0 / uRes.y;

  float phase      = uPhase;
  float uPhaseNorm = phase / TAU;
  float sP         = sin(phase);
  float cP         = cos(phase);
  float s2P        = sin(phase * 2.0);
  float c2P        = cos(phase * 2.0);

  // 1. Bright, ultra-clean clinical pearl-white / glacier-alabaster daylight studio cyclorama
  vec3 col = evalClinicalPearlStudioBg(uv, sP, cP, s2P, phase);

  // 2. Subtle 2-depth ascending aqueous micro-droplets & airy clinical bokeh motes (7 & 5 cycles/loop)
  applyBrightMicroField(col, uv, uPhaseNorm, sP, cP);

  // 3. Back-to-front depth-sorted translucent crystal-gel serum spheres (EXACTLY 7 spheres, ZERO edge clipping!)
  // Uniform-quad early-out skips the ENTIRE 7-sphere loop across spotless upper-left copy sanctuary & top margin (~35% px!)
  if (uv.y < 0.37 && !(uv.y > 0.13 && uv.x < 0.04)) {
    vec3 rd = normalize(vec3(uv, CAM_F));
    for (int i = 0; i < NUM_DROPLETS; i++) {
      vec4  g       = DROP_GEO[i];
      float coarseR = g.y * 0.68 + 0.095;
      if (abs(uv.x - g.z) > coarseR || abs(uv.y - g.w) > coarseR) continue;

      vec4 m  = DROP_MOTION[i];
      vec2 cs = DROP_PH_CS[i];

      float cO  = cs.x;
      float sO  = cs.y;
      float c1  = cP * cO - sP * sO;
      float s1  = sP * cO + cP * sO;
      float c2O = cO * cO - sO * sO;
      float s2O = 2.0 * sO * cO;
      float s2  = s2P * c2O + c2P * s2O;
      float c2  = c2P * c2O - s2P * s2O;

      vec2  scrCenter = vec2(
        g.z + m.x * (c1 * m.z + 0.18 * s2),
        g.w + m.y * (s1 + 0.15 * c2)
      );
      float zW        = g.x + m.w * (c1 * 0.72 - s1 * 0.44);
      float invZ      = CAM_F / zW;
      float coc       = clamp((abs(zW - Z_FOCUS) - 0.24) / 2.25, 0.0, 1.0);
      float blurW     = max(1.65 * pxW * (zW / CAM_F), coc * 0.028 * zW);
      float padFac    = (coc > 0.55) ? 1.34 : 1.26;
      float rScrBound = (g.y * padFac + blurW * 1.35) * invZ;

      vec2 dScr = uv - scrCenter;
      if (dot(dScr, dScr) > rScrBound * rScrBound) continue;

      compositeHydrogelDroplet(
        col, dScr, rd,
        vec4(scrCenter, zW, g.y),
        DROP_LOOK[i],
        vec4(c1, s1, cO, sO),
        rScrBound, coc, blurW,
        sP, cP, s2P, c2P, pxW
      );
    }
  }

  // Whisper-soft optical studio light vignette (keeps corners clean clinical alabaster, ZERO dark grey!)
  float vig = 1.0 - 0.05 * dot(uv * vec2(1.05, 0.78), uv * vec2(1.05, 0.78));
  col *= clamp(vig, 0.94, 1.0);

  // V10 color-preserving daylight shoulder + 10-bit TPDF dither (<= 250/255, clip252 == 0%, CAMBI <= 1.0)
  fragColor = vec4(applyClinicalDaylightDither(col, px), 1.0);
}
`
);
