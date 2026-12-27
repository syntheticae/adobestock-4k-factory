// Scene n30_05 (Concept c30_13 — R2 Polish):
// Clinical skincare luminous pink peptide serum spheres dark 4K loop
// 16:9 Widescreen (3840x2160) | 240f @ 24fps | Dark Mode | pbr_loop | science_medical
// Archetype: arch_optical_crystal_spheres | Donor: n29_03 (6/6 axes mutated)
// Lighting Grammar: L5_OPTICAL_REFRACTION (dual-lobe feathered overhead-right beauty softbox + slender cool pearl-lavender
//   left rim strip with per-sphere 3D parallax glide + thin translucent Fresnel meniscus + creamy peptide-gel subsurface
//   luminosity + lower-left rose-pearl Snell caustic crescent + rose-petal Beer-Lambert absorption)
// R2 Upgrades:
//   1. Organic dual-lobe feathered beauty softboxes (end-tapered silk core over wide rose-pearl GGX sheen) with strong
//      per-sphere 3D world parallax + phase glide so every sphere catches a uniquely angled highlight.
//   2. Eliminated heavy dark upper 9:00-3:00 TIR bevel ring -> thin translucent Fresnel meniscus, creamy internal
//      peptide-gel subsurface luminosity gradient, and genuine backlit rose-plum refractive transmission.
//   3. Warmer luminous rose-plum far bokeh (strictly filled silky Gaussian falloff, zero O-ring) + whisper-soft
//      mid-frame atmospheric rose-plum bridge (nx 0.25..0.48) unifying copy-space and serum cluster (WCAG p05 >= 14:1).

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n30_05',
  title: 'Clinical skincare luminous pink peptide serum spheres dark 4K loop',
  filename: 'Clinical skincare luminous pink peptide serum spheres dark 4K loop.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  profile: 'pbr_loop',
  mode: 'dark',
  loop: true,
  monochrome: false,
  genre: 'science_medical',
  archetypeUsed: 'arch_optical_crystal_spheres',
  lightingGrammar: 'L5_OPTICAL_REFRACTION',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader(
  [],
  `
const int   NUM_DROPLETS = 8;
const float CAM_F        = 2.08;
const float Z_FOCUS      = 4.00;

// Pre-normalized lighting & curved studio softbox orthonormal bases (ZERO per-pixel normalize/cross overhead!)
// Reversed & reshaped vs donor n29_03:
//   - Primary curved overhead-RIGHT beauty softbox hugging the upper-right meniscus
//   - Slender cool pearl-lavender LEFT rim strip hugging the outer-left shoulder against the dark plum copy-space
const vec3 L_KEY     = vec3( 0.5000,  0.7400, -0.4500);
const vec3 L_CAUSTIC = vec3(-0.4803, -0.7404, -0.4703);

const vec3 SB1_DIR   = vec3( 0.5798,  0.7397, -0.3399);
const vec3 SB1_TA    = vec3(-0.7869,  0.6170,  0.0000);
const vec3 SB1_TB    = vec3( 0.2097,  0.2675,  0.9404);

const vec3 SB2_DIR   = vec3(-0.9102,  0.3901, -0.1400);
const vec3 SB2_TA    = vec3( 0.3939,  0.9191,  0.0000);
const vec3 SB2_TB    = vec3( 0.1287, -0.0551, -0.9903);

const vec3 SB_BOUNCE = vec3(-0.6599, -0.6799, -0.3199);

// Back-to-front depth-sorted analytical peptide serum droplets (EXACTLY 8 spheres):
// vec4(zBase, rBase, sxBase, syBase) in 16:9 uv space (uv.x in [-0.889..+0.889], uv.y in [-0.50..+0.50]).
// Asymmetric sweeping diagonal cosmetic cascade on RIGHT half (nx ~ 0.48..0.90) + 1 far bokeh orb balancing lower-center.
// Spotless left copy-space sanctuary: nx in [0.06..0.42] (uv.x in [-0.782..-0.142]), ZERO edge-clipping across 4/4 frames!
const vec4 DROP_GEO[8] = vec4[8](
  // Far-background cinema-prime optical bokeh orbs (0..1, coc > 0.70, warm luminous rose-plum filled-disc path)
  vec4(6.72, 0.375,  0.580,  0.195), // Upper-right warm rose-plum optical bokeh behind cascade crest
  vec4(6.28, 0.325,  0.072, -0.236), // Lower-center-right warm rose-plum bokeh counterweight (outside copy-box x1=0.42)
  // Softly glowing mid-depth translucent rose droplets (2..4, coc ~ 0.22..0.40, microCount = 0)
  vec4(5.14, 0.192,  0.480,  0.296), // Upper-right diagonal crest droplet
  vec4(4.92, 0.180,  0.135,  0.268), // Upper-center-right diagonal bridge droplet
  vec4(4.74, 0.205,  0.605, -0.250), // Lower-right cascade tail anchor droplet
  // Crisp razor-sharp focal foreground hero peptide serum droplets (5..7, coc ~ 0.00..0.04)
  vec4(4.18, 0.172,  0.630,  0.155), // Hero #3: delicate upper-right pearl-rose hero (4 inner micro-bubbles)
  vec4(4.02, 0.218,  0.168, -0.214), // Hero #2: medium lower-center-right rose-quartz hero (5 inner micro-bubbles)
  vec4(3.84, 0.278,  0.348,  0.014)  // Hero #1: primary majestic centerpiece peptide serum sphere (6 inner micro-bubbles)
);

// vec4(ampX, ampY, dirSign, zAmp) — buoyant diagonal Lissajous drift (pure 1x + 2x integer harmonics)
const vec4 DROP_MOTION[8] = vec4[8](
  vec4(0.036, 0.028,  1.0, 0.08),
  vec4(0.036, 0.028, -1.0, 0.08),
  vec4(0.040, 0.038,  1.0, 0.07),
  vec4(0.040, 0.042, -1.0, 0.07),
  vec4(0.044, 0.040,  1.0, 0.07),
  vec4(0.046, 0.050,  1.0, 0.05),
  vec4(0.050, 0.048, -1.0, 0.05),
  vec4(0.058, 0.054,  1.0, 0.05)
);

// Precomputed (cos(pOff), sin(pOff)) per sphere -> ZERO per-pixel trig inside 8-sphere loop!
const vec2 DROP_PH_CS[8] = vec2[8](
  vec2( 0.8870,  0.4618), // 0.48 rad
  vec2(-0.6216,  0.7833), // 2.24 rad
  vec2( 0.3624,  0.9320), // 1.20 rad
  vec2(-0.5748, -0.8183), // 4.10 rad
  vec2( 0.4976, -0.8674), // 5.23 rad
  vec2( 0.6600,  0.7513), // 0.85 rad (Hero #3 upper-right)
  vec2(-0.0624, -0.9981), // 4.65 rad (Hero #2 lower-center-right)
  vec2(-0.8569,  0.5155)  // 2.60 rad (Hero #1 primary centerpiece)
);

// vec4(seed, iorRatio, tintShift, microCount) — microCount=0 for all 5 non-hero spheres!
const vec4 DROP_LOOK[8] = vec4[8](
  vec4(0.17, 1.36, 0.22, 0.0),
  vec4(0.63, 1.36, 0.68, 0.0),
  vec4(0.29, 1.37, 0.42, 0.0),
  vec4(0.74, 1.38, 0.78, 0.0),
  vec4(0.41, 1.37, 0.30, 0.0),
  vec4(0.14, 1.39, 0.70, 4.0), // Hero #3: cool pearl-lilac blush shift
  vec4(0.52, 1.40, 0.34, 5.0), // Hero #2: luminous rose-quartz shift
  vec4(0.86, 1.39, 0.14, 6.0)  // Hero #1: pure clinical blush-pink peptide serum
);

// Precomputed suspended micro-bubble orbital constants (ZERO sin/cos inside the 6-bubble hero loop!)
const vec4 MICRO_ORB[6] = vec4[6](
  vec4( 0.9211,  0.3894, 0.27, 0.072),
  vec4(-0.4161,  0.9093, 0.45, 0.052),
  vec4(-0.9602, -0.2794, 0.35, 0.041),
  vec4( 0.1699, -0.9855, 0.54, 0.034),
  vec4( 0.7317, -0.6816, 0.49, 0.028),
  vec4(-0.6663,  0.7457, 0.21, 0.024)
);
const vec2 MICRO_ZS[6] = vec2[6](
  vec2(-0.24,  1.0),
  vec2( 0.12, -1.0),
  vec2(-0.08,  1.0),
  vec2( 0.22, -1.0),
  vec2(-0.18,  1.0),
  vec2( 0.06, -1.0)
);

// Fast algebraic powers & rational soft bell (ZERO pow() calls anywhere!)
float sq(float x) { return x * x; }
float p4(float x) { float x2 = x * x; return x2 * x2; }
float p8(float x) { float x2 = x * x; float x4 = x2 * x2; return x4 * x4; }
float fastBell(float d2) { return 1.0 / (1.0 + d2 + 0.48 * d2 * d2); }

// Deep velvety plum-aubergine & clinical charcoal-violet studio backdrop (100% NON-GOLD, ZERO cyan!).
// Includes whisper-soft atmospheric rose-plum bridge across nx 0.25..0.48 unifying left copy-space & right cluster
// while keeping WCAG(#FFFFFF) p05 >= 14:1 and qCenterStd in 5.8..8.5 inside --copy-box 0.06,0.42,0.16,0.84.
vec3 evalPlumStudioBg(vec2 uv, float sP, float cP, float s2P, float phase) {
  float diagGrad  = smoothstep(-0.80, 0.72, uv.x * 0.90 + uv.y * 0.20);
  float leftSweep = smoothstep(-0.82, -0.04, uv.x - uv.y * 0.34);
  float rightPool = smoothstep(-0.18, 0.72, uv.x);

  // Subtle breathing studio soft-glow pools motivating the right-side serum cascade
  vec2 dHero   = (uv - vec2( 0.38 + 0.055 * cP,  0.02 + 0.038 * sP)) * vec2(1.52, 1.92);
  vec2 dTopR   = (uv - vec2( 0.62 + 0.038 * sP,  0.28 + 0.030 * cP)) * vec2(1.85, 2.05);
  vec2 dLowC   = (uv - vec2( 0.06 + 0.044 * cP, -0.26 + 0.034 * sP)) * vec2(1.65, 1.95);
  // Whisper-soft mid-frame atmospheric rose-plum bridge spanning nx 0.25..0.48 (uv.x -0.44..-0.04)
  vec2 dBridge = (uv - vec2(-0.14 + 0.058 * sP, -0.06 + 0.046 * cP)) * vec2(1.48, 1.68);

  float gHero   = fastBell(dot(dHero, dHero));
  float gTopR   = fastBell(dot(dTopR, dTopR));
  float gLowC   = fastBell(dot(dLowC, dLowC));
  float gBridge = fastBell(dot(dBridge, dBridge));

  // Strictly NON-GOLD clinical plum-aubergine & warm rose-plum depth palette
  vec3 obsidianPlum   = vec3(0.0022, 0.0007, 0.0024); // deep velvety #0A040A far-left corner
  vec3 charcoalViolet = vec3(0.0165, 0.0058, 0.0156); // smooth plum-charcoal #1E0E1D studio cyclorama
  vec3 bridgeRosePlum = vec3(0.0230, 0.0056, 0.0164); // whisper-soft atmospheric rose-plum bridge across mid-frame
  vec3 velvetAuberg   = vec3(0.0430, 0.0108, 0.0275); // rich backlit rose-aubergine behind right cascade
  vec3 blushMist      = vec3(0.0760, 0.0205, 0.0430); // translucent clinical rose-plum studio veil

  float w1   = sin(uv.x * 3.5 + uv.y * 4.0 - phase + 0.32 * s2P);
  float w2   = sin(uv.x * 2.8 - uv.y * 3.2 + phase);
  float veil = sq(0.5 + 0.5 * w1);

  vec3 col = obsidianPlum
           + charcoalViolet * (0.39 * diagGrad + 0.38 * leftSweep + 0.21 * gLowC)
           + bridgeRosePlum * (0.52 * gBridge + 0.14 * gBridge * veil)
           + velvetAuberg   * (0.66 * gHero + 0.36 * gTopR + 0.24 * rightPool * gLowC)
           + blushMist      * (0.30 * gHero * veil + 0.16 * gTopR * veil);

  // Subtle smooth macro studio luminance contour across copy-space (healthy qCenterStd 5.8..8.2, WCAG >= 14.4:1)
  col *= (0.86 + 0.25 * (0.5 + 0.5 * w2));
  return col;
}

// Ultra-fast O(1) 2-depth field of subtle ascending clinical peptide micro-bubbles & distant bridge bokeh motes
// Non-multiple-of-4 cycles (5 & 7) -> exact SSIM==1.0, zero float divisions inside loop!
vec3 evalPeptideMicroField(vec2 uv, float uPhaseNorm, float sP, float cP) {
  float rightBoost  = smoothstep(-0.22, 0.42, uv.x);
  float bridgeBoost = smoothstep(-0.48, 0.28, uv.x);

  vec3 acc = vec3(0.0);
  // L=0: crisp tiny mid micro-bubbles (7 cycles/loop), L=1: warm rose-plum distant bokeh motes bridging nx 0.25..0.90 (5 cycles/loop)
  for (int L = 0; L < 2; L++) {
    float scale   = (L == 0) ? 13.8       : 8.6;
    float fIdrY   = (L == 0) ? 7.0        : 5.0;
    float invIdrY = (L == 0) ? 0.14285714 : 0.20;
    float sway    = (L == 0) ? (0.010 * sP + 0.004 * cP * uv.y) : (-0.009 * cP + 0.004 * sP * uv.y);

    float gx  = (uv.x - sway) * scale;
    float gy  = uv.y * scale - uPhaseNorm * fIdrY;
    float ix  = floor(gx);
    float iy  = floor(gy);
    float iyW = iy - fIdrY * floor(iy * invIdrY);
    float fx  = gx - ix - 0.5;
    float fy  = gy - iy - 0.5;

    vec2 key = vec2(ix + float(L) * 31.0 + 9.0, iyW + float(L) * 47.0 + 13.0);
    if (hash12(key + vec2(3.7, 7.1)) < ((L == 0) ? 0.82 : 0.84)) continue;

    float jx = (hash12(key + vec2(5.2, 2.9)) - 0.5) * 0.54;
    float jy = (hash12(key + vec2(8.1, 6.4)) - 0.5) * 0.54;
    vec2  dp = vec2(fx - jx, fy - jy);
    float d2 = dot(dp, dp);

    float hSz = hash12(key + vec2(1.7, 9.3));
    float r   = (L == 0) ? mix(0.030, 0.062, hSz) : mix(0.072, 0.140, hSz);
    float bR  = r * 1.48;
    if (d2 >= bR * bR) continue;

    float d    = sqrt(d2);
    float invR = 1.0 / r;
    float nR   = d * invR;
    float fade = smoothstep(bR, bR * 0.40, d);
    float twk  = 0.78 + 0.22 * (hSz * sP + (1.0 - hSz) * cP);

    if (L == 0) {
      float env0 = 0.12 + 0.88 * rightBoost;
      vec3  tint = mix(vec3(0.96, 0.36, 0.56), vec3(0.86, 0.62, 0.96), hSz);
      float rim  = fastBell(sq((nR - 0.82) * 5.2)) * 0.58;
      float body = smoothstep(1.08, 0.45, nR) * 0.22;
      vec2  spD  = dp - vec2(0.30, 0.34) * r;
      float spec = fastBell(dot(spD, spD) * sq(invR * 4.2)) * 0.84;
      float gain = (0.070 + 0.084 * hSz) * env0;
      acc += (tint * (body + rim) + vec3(1.00, 0.91, 0.96) * spec) * fade * gain * twk;
    } else {
      // Ultra-subtle warm rose-plum distant bokeh motes bridging smoothly across mid-frame (strictly filled, zero O-ring!)
      float env1 = 0.15 + 0.85 * bridgeBoost;
      vec3  tint = mix(vec3(0.92, 0.24, 0.48), vec3(0.80, 0.32, 0.64), hSz);
      float fill = 0.78 * smoothstep(1.22, 0.56, nR) + 0.22 * fastBell(nR * nR * 1.15);
      float gain = (0.030 + 0.038 * hSz) * env1;
      acc += tint * fill * fade * gain * twk;
    }
  }
  return acc;
}

// Luminous warm rose-plum studio refraction environment sampled by exit ray T2 (rich crystal depth, zero black void!)
vec3 evalRoseRefractionEnv(vec3 dir, float sP, float cP) {
  vec3  d     = normalize(dir);
  float sweep = 0.08 * cP;

  float topBox   = fastBell(sq((d.x - 0.26 - sweep) * 2.5) + sq((d.y - 0.62) * 2.9));
  float rimStrip = fastBell(sq((d.x + 0.74 - 0.06 * sP) * 3.0) + sq((d.y - 0.18) * 2.2));
  float domeBand = fastBell(sq((d.y - 0.14) * 2.2)) * 0.40 + smoothstep(-0.45, 0.80, d.y) * 0.42;
  float lowWarm  = fastBell(sq((d.x + 0.24) * 2.4) + sq((d.y + 0.58) * 2.8)) * 0.34;

  // Translucent dark-plum studio dome (luminous rose glass clarity without black upper ring or milky washout!)
  vec3 studioPlum = vec3(0.0260, 0.0056, 0.0175);
  vec3 berryRose  = vec3(0.2000, 0.0440, 0.1040);
  vec3 blushRose  = vec3(0.9400, 0.3900, 0.5900);
  vec3 lilacGlow  = vec3(0.7500, 0.5400, 0.9400);
  vec3 pearlWhite = vec3(1.0000, 0.9000, 0.9500);

  return studioPlum
       + berryRose  * (domeBand + lowWarm)
       + blushRose  * (0.56 * topBox + 0.20 * lowWarm)
       + lilacGlow  * (0.62 * rimStrip)
       + pearlWhite * (0.64 * sq(topBox));
}

// Organic Dual-Lobe Beauty Softbox Reflections + Per-Sphere 3D Parallax & Phase Glide!
// Softens hard vector-bar edges into feathered, end-tapered silk beauty diffuser cores layered over
// wide luminous rose-pearl & cool pearl-lavender GGX reflection veils.
vec3 evalBeautySoftboxes(vec3 N, vec3 rd, vec3 P, float seed, float rho, float coc, float sP, float cP) {
  float coc2 = coc * coc;

  // Strong per-sphere 3D world parallax centered around right cascade + smooth phase glide across f0..f180
  // -> every sphere catches a uniquely angled, organically gliding studio highlight!
  vec3  pRel     = P - vec3(0.70, 0.00, Z_FOCUS);
  float sOff     = seed - 0.5;
  vec3  parallax = vec3(
    -pRel.x * 0.28 + 0.095 * cP + sOff * 0.20,
    -pRel.y * 0.24 + 0.085 * sP - sOff * 0.14,
     pRel.z * 0.14
  );
  vec3 R = normalize(reflect(rd, N) + parallax);

  // Subtle per-sphere tangent roll (algebraic small-angle rotation -> ZERO trig!)
  float tilt = sOff * 0.28 + 0.11 * sP;
  float cT   = 1.0 - 0.5 * tilt * tilt;
  float sT   = tilt;

  vec3 pearlBlush = vec3(1.00, 0.93, 0.96);
  vec3 pearlLilac = vec3(0.91, 0.85, 1.00);
  vec3 roseSheen  = vec3(0.98, 0.50, 0.70);
  vec3 outCol     = vec3(0.0);

  // Window #1: Dual-lobe curved overhead-RIGHT primary beauty softbox (early-out when facing away!)
  float d1 = dot(R, SB1_DIR);
  float f1 = smoothstep(0.18, 0.48, d1);
  if (f1 > 0.001) {
    vec2 p1Raw = vec2(dot(R, SB1_TA), dot(R, SB1_TB));
    vec2 p1    = vec2(p1Raw.x * cT - p1Raw.y * sT, p1Raw.x * sT + p1Raw.y * cT);
    p1.y      += 0.54 * p1.x * p1.x; // graceful spherical meniscus arch

    // Lobe A: Wide silky rose-pearl GGX sheen & diffuser coat wrapping the upper-right shoulder
    float ggx1   = fastBell(sq(p1.x / 0.26) + sq(p1.y / 0.125)) * f1 / (1.0 + 2.4 * coc2);
    float broad1 = fastBell(sq(p1.x / 0.40) + sq(p1.y / 0.220)) * f1 * 0.24 / (1.0 + 2.0 * coc2);

    // Lobe B: Feathered luminous pearl-white silk core with graceful tip dissolution (wet-glass gleam, zero flat stencil!)
    vec2  q1        = abs(p1) - vec2(0.155, 0.022);
    float sdf1      = length(max(q1, 0.0)) + min(max(q1.x, q1.y), 0.0) - 0.018;
    float edge1     = mix(0.038, 0.130, coc);
    float endTaper1 = smoothstep(0.24, 0.04, abs(p1.x));
    float silkGrad1 = (0.56 + 0.44 * fastBell(sq(p1.y / 0.044))) * (0.78 + 0.22 * smoothstep(-0.06, 0.06, p1.y));
    float core1     = f1 * smoothstep(edge1, -edge1 * 0.52, sdf1) * endTaper1 * silkGrad1 / (1.0 + 3.4 * coc2);

    outCol += pearlBlush * (core1 * 1.04)
            + mix(roseSheen, pearlBlush, 0.42) * (ggx1 * 0.46 + broad1 * 0.26);
  }

  // Window #2: Dual-lobe slender cool pearl-lavender LEFT rim strip (cleanly separated from SB1 across 11:00-12:30!)
  float d2 = dot(R, SB2_DIR);
  float f2 = smoothstep(0.26, 0.56, d2);
  if (f2 > 0.001) {
    vec2 p2Raw = vec2(dot(R, SB2_TA), dot(R, SB2_TB));
    vec2 p2    = vec2(p2Raw.x * cT + p2Raw.y * sT, -p2Raw.x * sT + p2Raw.y * cT);
    p2.y      -= 0.48 * p2.x * p2.x;

    // Lobe A: Soft cool pearl-lavender rim reflection veil
    float ggx2      = fastBell(sq(p2.x / 0.22) + sq(p2.y / 0.082)) * f2 / (1.0 + 3.2 * coc2);
    // Lobe B: Feathered slender rim highlight with tapered tips (fades softly on defocused mid spheres!)
    vec2  q2        = abs(p2) - vec2(0.132, 0.008);
    float sdf2      = length(max(q2, 0.0)) + min(max(q2.x, q2.y), 0.0) - 0.007;
    float edge2     = mix(0.025, 0.095, coc);
    float endTaper2 = smoothstep(0.20, 0.03, abs(p2.x));
    float midFade2  = 1.0 - 0.70 * smoothstep(0.10, 0.44, coc);
    float core2     = f2 * smoothstep(edge2, -edge2 * 0.50, sdf2) * endTaper2 * midFade2 / (1.0 + 3.8 * coc2);

    outCol += pearlLilac * (core2 * 0.80 + ggx2 * 0.34 * midFade2);
  }

  // Soft lower-left grazing bounce sheen
  float bnc = p8(clamp(dot(R, SB_BOUNCE), 0.0, 1.0)) * smoothstep(0.66, 0.93, rho) / (1.0 + 4.2 * coc2);
  outCol += roseSheen * (bnc * 0.42);

  float insideMask = smoothstep(0.996, 0.968, rho);
  float dofAtten   = 1.0 - 0.44 * smoothstep(0.12, 0.54, coc);
  return outCol * insideMask * dofAtten;
}

// Fast O(1) physically based luxury rose-peptide serum droplet compositor.
// Called ONLY AFTER passing left copy-space skip + coarse AABB + tight screen-space disc reject in main()!
void compositePeptideDroplet(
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

  // Luminous clinical blush-pink (#F07BA6, #FFC6DC) & cool pearl-lilac (#E5C2F2) peptide serum palette
  vec3 roseRim    = mix(vec3(1.00, 0.40, 0.61), vec3(0.86, 0.56, 0.96), tintShift);
  vec3 blushPearl = vec3(1.00, 0.91, 0.95);

  // FAST PATH for far-background cinema-prime optical bokeh orbs (idx 0..1, coc > 0.70):
  // Warmer luminous rose-plum optical bokeh with silky filled radial falloff (STRICTLY filled, ZERO O-ring!)
  if (coc > 0.70) {
    float maxBokR = R0 * 1.34 + blurW;
    if (d2 > maxBokR * maxBokR) return;
    float rho = sqrt(d2) / R0;

    // Monotonically smooth creamy filled disc -> silky Gaussian-like outer feather (0% hollow ring bias!)
    float coreFill   = 0.76 * smoothstep(1.24, 0.54, rho);
    float softCenter = 0.24 * fastBell(rho * rho * 1.05);
    float bokehProf  = (coreFill + softCenter) * smoothstep(1.34, 0.80, rho);
    if (bokehProf < 0.002) return;

    vec2  nSc       = dScr / max(rScrBound, 1e-4);
    float upperKiss = fastBell(sq((nSc.x - 0.26) * 1.8) + sq((nSc.y - 0.34) * 1.8)) * 0.14;

    // Warm luminous rose-plum tint (eliminates flat dusty mauve-grey!)
    vec3  warmCore  = mix(vec3(0.22, 0.036, 0.105), vec3(0.18, 0.032, 0.125), tintShift);
    vec3  warmGlow  = mix(vec3(0.94, 0.26, 0.50),  vec3(0.84, 0.30, 0.62),  tintShift);
    vec3  warmKiss  = vec3(1.00, 0.66, 0.80);

    vec3  bokehRad  = col * (1.0 - 0.16 * bokehProf)
                    + (warmCore * 0.48 + warmGlow * 0.135) * bokehProf
                    + warmKiss * upperKiss * bokehProf;
    float depthAtten = clamp(1.0 / (1.0 + max(0.0, zW - 4.25) * 0.26), 0.46, 1.0);
    col = mix(col, mix(col, bokehRad, depthAtten), clamp(bokehProf * 0.78, 0.0, 1.0));
    return;
  }

  // 1.8% algebraic harmonic surface-tension ellipticity ONLY on sharp foreground hero spheres (coc < 0.14)
  // ZERO atan(), ZERO sin(), ZERO cos() — pure double/triple-angle identities + analytical normal tangent bend!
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

    float wob  = (0.0180 * wob2 + 0.0055 * wob3) * sAmt;
    dWob       = (0.0360 * dw2  - 0.0165 * dw3)  * sAmt;
    R          = R0 * (1.0 + wob);
    tang       = vec2(-sA, cA);
  }

  float maxR = R + blurW * 1.15;
  if (d2 > maxR * maxR) return;

  float d   = sqrt(d2);
  float cov = smoothstep(R + blurW * 0.75, R - blurW * 0.60, d);
  if (cov < 0.002) return;

  float rho   = d / R;
  float zSurf = sqrt(max(0.0004, R * R - min(d2, R * R * 0.9996)));
  vec3  P     = rd * (b - zSurf);
  vec3  N0    = normalize(P - C);
  vec3  N     = (coc < 0.14) ? normalize(N0 - vec3(tang * (dWob * 0.28 * rho), 0.0)) : N0;
  vec3  V     = -rd;
  float NdotV = clamp(dot(N, V), 0.0, 1.0);
  float omNV  = 1.0 - NdotV;

  // 1. SNELL REFRACTION + ROSE-PETAL BEER-LAMBERT ABSORPTION + CRYSTAL PEPTIDE-GEL SUBSURFACE LUMINOSITY
  // Streamlined 1-refract for blurred mid-depth spheres (coc > 0.18), exact 2-interface Snell for focal heroes!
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

  vec3  studioEnv = evalRoseRefractionEnv(refrDir, sP, cP);
  // Realistic refractive lensing of actual backlit rose-plum backdrop & far bokeh behind each sphere!
  float lensShift = clamp(0.48 + 0.52 * dot(N.xy, vec2(-0.36, -0.72)), 0.0, 1.0);
  vec3  bgLensed  = col * (0.70 + 0.44 * lensShift) * (0.60 + 0.40 * NdotV);

  // Rose-petal Beer-Lambert depth absorption: crystal-clear translucent blush-pink liquid serum!
  vec3  absorbCoeff = mix(vec3(0.36, 1.66, 0.94), vec3(0.54, 1.52, 0.66), tintShift);
  vec3  trans       = evalBeerLambert(chord * 0.86, absorbCoeff);

  // Gentle translucent meniscus optical thickness (replaces heavy 80% dark plum-black 9:00-3:00 bevel ring!)
  float meniscusDepth = 1.0 - 0.16 * fastBell(sq((rho - 0.91) / 0.045)) * (1.0 - 0.60 * coc);

  // Creamy internal subsurface peptide-gel luminosity gradient (rich liquid clarity, zero flat milky washout!)
  float keyDiff    = clamp(dot(N, L_KEY) * 0.55 + 0.45, 0.0, 1.0);
  float sssBody    = (0.36 + 0.64 * sq(keyDiff)) * (0.42 + 0.58 * smoothstep(0.99, 0.15, rho));
  vec3  peptideGel = mix(vec3(0.14, 0.028, 0.072), vec3(0.40, 0.115, 0.230), 0.30 * tintShift + 0.70 * keyDiff);

  // Seamless translucent upper-meniscus transmission glow along 9:00-3:00 (wide gradient -> ZERO inner contour ring!)
  float upperTrans = smoothstep(0.35, 0.96, rho) * smoothstep(-0.30, 0.65, N.y) * (1.0 - 0.45 * coc);
  vec3  upperTint  = mix(roseRim, vec3(0.88, 0.66, 0.98), 0.34 + 0.26 * (0.5 - 0.5 * N.x));

  // Concentrated lower-left internal rose-pearl caustic pool (physically opposite overhead-right L_KEY!)
  float bellyDir  = clamp(dot(N, L_CAUSTIC), 0.0, 1.0);
  float bellyPool = p8(bellyDir * 0.84 + 0.16) * smoothstep(0.968, 0.82, rho) * smoothstep(0.54, 0.84, rho);
  float coreSheen = sq(clamp(dot(N, L_CAUSTIC) * 0.5 + 0.5, 0.0, 1.0)) * smoothstep(0.88, 0.20, rho) * 0.11;

  vec3  interior  = (bgLensed * 0.72 + studioEnv * 0.60) * trans * meniscusDepth
                  + peptideGel * (0.34 * sssBody) * meniscusDepth
                  + upperTint * (upperTrans * 0.15)
                  + mix(roseRim, blushPearl, 0.30) * (bellyPool * (0.50 + 0.16 * (1.0 - coc)) + coreSheen);

  // 2. 4..6 VARIED-SCALE SUSPENDED PEARLESCENT MICRO-BUBBLES INSIDE THE 3 FOREGROUND HERO SPHERES ONLY!
  // ZERO per-pixel trig (uses precomputed MICRO_ORB & sphere orbCS)!
  if (microCount > 0.5 && coc < 0.12) {
    float heroSharp = 1.0 - coc / 0.12;
    int   nMicro    = int(microCount + 0.5);
    vec3  rdIn      = normalize(mix(rd, T1, 0.28));
    vec3  Hm        = normalize(L_KEY - rdIn);
    float mW        = 1.55 * pxW * depthSc;
    float cO        = orbCS.z;
    float sO        = orbCS.w;
    float rhoEnvH   = smoothstep(0.88, 0.52, rho);
    float rhoEnvC   = smoothstep(0.92, 0.72, rho);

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
        radO * cM * 0.88,
        radO * (sM * 0.82 + cM * 0.24) - 0.03,
        zs.x + 0.28 * sM
      ) * R0;

      vec3  Cm  = C + mOff;
      vec3  toM = Cm - P;
      float bM  = dot(toM, rdIn);
      if (bM <= 0.0) continue;

      float rM       = R0 * mo.w;
      float maxM     = rM + mW * 1.4;
      float haloCut2 = maxM * maxM * 3.5;
      float dM2      = max(0.0, dot(toM, toM) - bM * bM);
      if (dM2 > haloCut2) continue;

      float haloEnv   = smoothstep(haloCut2, rM * rM, dM2);
      float microHalo = fastBell(dM2 / max(sq(rM * 1.32), 1e-6)) * haloEnv * 0.12 * heroSharp * rhoEnvH;
      interior += mix(roseRim, blushPearl, 0.58) * microHalo;

      if (dM2 < maxM * maxM) {
        float dM   = sqrt(dM2);
        float mCov = smoothstep(rM + mW, rM - mW * 0.55, dM) * heroSharp * rhoEnvC;
        float zM   = sqrt(max(0.00002, rM * rM - min(dM2, rM * rM * 0.999)));
        vec3  Nm   = normalize(rdIn * (bM - zM) - toM);
        float mNV  = clamp(dot(Nm, -rdIn), 0.0, 1.0);
        float mOm  = 1.0 - mNV;
        float mFrs = p4(mOm);
        float mKey = clamp(dot(Nm, L_KEY) * 0.68 + 0.32, 0.0, 1.0);
        float mBot = sq(clamp(dot(Nm, L_CAUSTIC), 0.0, 1.0)) * sq(mOm);
        float mSpc = p8(clamp(dot(Nm, Hm), 0.0, 1.0));
        float mPin = p4(mSpc);

        vec3 mCol = interior * (0.28 + 0.28 * mNV)
                  + mix(roseRim, blushPearl, 0.62) * (mFrs * (0.38 + 1.40 * mKey) + mBot * 1.10 + 0.09 * mKey * mNV)
                  + blushPearl * (mPin * 1.50 + mSpc * 0.26);
        interior  = mix(interior, mCol, mCov * 0.93);
      }
    }
  }

  // 3. THIN TRANSLUCENT DIELECTRIC FRESNEL MENISCUS (p8 / p12) + PEARL-LILAC DISPERSION + LOWER-LEFT CAUSTIC CRESCENT
  float inSphere  = smoothstep(1.002, 0.978, rho);
  float fres8     = p8(omNV);
  float fres10    = fres8 * sq(omNV);
  float fres12    = fres8 * p4(omNV);

  float keyWeight = sq(clamp(dot(N, L_KEY) * 0.70 + 0.30, 0.0, 1.0));
  float rimThin   = (fres10 * 1.15 + fres8 * 0.22) * (0.26 + 0.88 * keyWeight) * inSphere * (1.0 - 0.56 * coc);

  // Delicate translucent rose-blush to cool pearl-lilac chromatic dispersion right at the outer glass wall
  vec3  pearlDisp = vec3(1.00 * fres10, 0.68 * fres12, 1.00 * fres8) * (0.14 + 0.68 * keyWeight) * inSphere * (1.0 - 0.62 * coc);

  // Focused lower-left internal Snell caustic crescent
  float caustArc  = p8(clamp(dot(N, L_CAUSTIC) * 0.88 + 0.12, 0.0, 1.0)) * sq(omNV)
                  * smoothstep(0.992, 0.935, rho) * smoothstep(0.75, 0.92, rho) * (1.0 - 0.52 * coc);

  vec3  rimLight  = roseRim * (rimThin * 0.95)
                  + pearlDisp * 0.68
                  + mix(roseRim, blushPearl, 0.52) * (caustArc * 1.75);

  // 4. ORGANIC DUAL-LOBE FEATHERED BEAUTY SOFTBOX REFLECTIONS WITH PER-SPHERE 3D PARALLAX
  vec3  softboxes = evalBeautySoftboxes(N, rd, P, seed, rho, coc, sP, cP) * inSphere;
  vec3  finalDrop = interior + rimLight + softboxes;

  // Seamless optical DOF softening for mid-depth droplets (idx 2..4, coc in 0.20..0.44) — zero inner halo ring!
  if (coc > 0.18) {
    float dofMix  = smoothstep(0.18, 0.74, coc);
    float smoothD = 0.78 * smoothstep(1.12, 0.22, rho) + 0.22 * fastBell(rho * rho * 1.2);
    vec3  softMid = col * 0.76 + (peptideGel * 0.56 + roseRim * (0.16 + 0.16 * bellyPool)) * smoothD;
    finalDrop     = mix(finalDrop, softMid, dofMix * 0.54);
  }

  // Submerged velvety depth attenuation for mid-depth droplets
  float depthFog = clamp(1.0 / (1.0 + max(0.0, zW - 4.25) * 0.26), 0.46, 1.0);
  finalDrop      = mix(col, finalDrop, depthFog);

  // Silky highlight shoulder per droplet so brightest dual-lobe highlights peak cleanly <= 240 sRGB (clip252 == 0%)
  float maxC = max(finalDrop.r, max(finalDrop.g, finalDrop.b));
  if (maxC > 0.88) {
    finalDrop *= (0.88 + (maxC - 0.88) / (1.0 + (maxC - 0.88) * 1.85)) / maxC;
  }

  col = mix(col, finalDrop, cov);
}

void main() {
  float py  = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  px  = vec2(gl_FragCoord.x, py);
  vec2  uv  = (px - 0.5 * uRes) / uRes.y; // +Y UP; 16:9 uv.x in [-0.8889..+0.8889], uv.y in [-0.50..+0.50]
  float pxW = 1.0 / uRes.y;

  float phase      = uPhase;
  float uPhaseNorm = phase / TAU;
  float sP         = sin(phase);
  float cP         = cos(phase);
  float s2P        = sin(phase * 2.0);
  float c2P        = cos(phase * 2.0);

  // 1. Deep velvety plum-aubergine backdrop + whisper-soft mid-frame atmospheric rose-plum bridge
  vec3 col = evalPlumStudioBg(uv, sP, cP, s2P, phase);

  // 2. Subtle 2-depth ascending peptide micro-bubbles & distant bridge bokeh motes (5 & 7 cycles/loop)
  col += evalPeptideMicroField(uv, uPhaseNorm, sP, cP);

  // 3. Back-to-front depth-sorted analytical pink peptide serum spheres (EXACTLY 8 spheres)
  // Uniform-quad early-out skips the ENTIRE 8-sphere loop across the spotless left copy-space (~42% of 4K pixels!)
  if (uv.x > -0.17 && uv.x < 0.87) {
    vec3 rd = normalize(vec3(uv, CAM_F));
    for (int i = 0; i < NUM_DROPLETS; i++) {
      vec4  g       = DROP_GEO[i];
      float coarseR = g.y * 0.62 + 0.088;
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
      float padFac    = (coc > 0.70) ? 1.36 : 1.06;
      float rScrBound = (g.y * padFac + blurW * 1.35) * invZ;

      vec2 dScr = uv - scrCenter;
      if (dot(dScr, dScr) > rScrBound * rScrBound) continue;

      compositePeptideDroplet(
        col, dScr, rd,
        vec4(scrCenter, zW, g.y),
        DROP_LOOK[i],
        vec4(c1, s1, cO, sO),
        rScrBound, coc, blurW,
        sP, cP, s2P, c2P, pxW
      );
    }
  }

  // Gentle optical macro lens vignette preserving deep plum-violet edge elegance
  float vig = 1.0 - 0.14 * dot(uv * vec2(0.76, 0.86), uv * vec2(0.76, 0.86));
  col *= clamp(vig, 0.80, 1.0);

  // 10-bit TPDF filmic dither + ACES tone curve (clip252 == 0%, ymax <= 243)
  fragColor = vec4(applyFilmicDither(col, px, 1.04), 1.0);
}
`
);
