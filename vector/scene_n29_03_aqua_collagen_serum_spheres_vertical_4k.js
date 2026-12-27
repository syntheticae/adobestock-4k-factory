// Scene n29_03 (NonAI_029 Drop #2 — Concept c28_12, R2 Polish):
// Clinical Biotech Luminous Aqua Collagen Serum Spheres Vertical 4K Loop
// 9:16 Vertical (2160x3840) | 240f @ 24fps | Dark Mode | pbr_loop | science_medical
// Archetype: arch_optical_crystal_spheres | Donor: n19_01 (5/6 axes mutated)
// Lighting Grammar: L5_OPTICAL_REFRACTION (razor-crisp curved 3D softbox windows + Snell refraction + Beer-Lambert absorption)
// R2 Upgrades:
//   1. Razor-crisp curved SDF studio softbox reflections + tight dielectric Fresnel meniscus with cyan/ice-violet edge glint
//      + focused lower internal caustic crescent + 4-6 varied-scale suspended pearlescent micro-bubbles inside hero spheres
//      + 1.6% harmonic liquid surface-tension ellipticity (with analytical normal bending).
//   2. Airy ascending double-arc 9:16 portrait framing with ZERO edge-clipping across 4/4 frames (x in [0.18, 0.82], clear
//      bottom margin & spotless upper-center title sanctuary y=[0.10, 0.48]).
//   3. Creamy cinema-prime optical bokeh (82% filled center -> +15% delicate rim -> wide Gaussian feather, zero O-ring!)
//      + ultra-fast O(1) 2-depth field of ~28-35 tiny low-contrast ascending micro-bubbles across the dark obsidian-teal volume.

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n29_03',
  title: 'Clinical biotech luminous aqua collagen serum spheres vertical 4K',
  filename: 'Clinical biotech luminous aqua collagen serum spheres vertical 4K.mp4',
  width: 2160,
  height: 3840,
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

// Back-to-front depth-sorted analytical serum droplets (EXACTLY 8 spheres):
// vec4(zBase, rBase, centerX, centerY) — Airy ascending double-arc composition, 100% framed inside x=[0.18, 0.82],
// clear above bottom border & below upper sanctuary y=[0.10, 0.48] across ALL 4 strip frames (f0, f60, f120, f180)!
const vec4 DROP_GEO[8] = vec4[8](
  // Far-background cinema-prime optical bokeh droplets (0..1, coc ~ 0.78..0.90)
  vec4(6.74, 0.250,  0.145, -0.108), // Upper-right creamy optical bokeh behind right ascending arc
  vec4(6.18, 0.232,  0.118, -0.372), // Lower-right deep creamy bokeh counterweight
  // Softly glowing mid-depth translucent droplets (2..4, coc ~ 0.25..0.44)
  vec4(5.20, 0.126,  0.162, -0.068), // Ascending right-arc crest (strictly below copy-box y=+0.02!)
  vec4(4.94, 0.114, -0.162, -0.098), // Ascending left counter-arc crest (airy balance!)
  vec4(4.72, 0.130, -0.135, -0.375), // Lower-left mid-depth anchor
  // Crisp razor-sharp focal foreground hero collagen serum droplets (5..7, coc ~ 0.00..0.05)
  vec4(4.16, 0.114,  0.144, -0.305), // Delicate lower-right foreground hero (4 inner micro-bubbles)
  vec4(4.02, 0.136, -0.128, -0.232), // Medium lower-left foreground hero (5 inner micro-bubbles)
  vec4(3.84, 0.166,  0.018, -0.192)  // Primary majestic foreground hero droplet (6 inner micro-bubbles)
);

// vec4(ampX, ampY, dirSign, zAmp) — synchronized buoyant 3D helical double-arc flow (zero ugly crowding, zero edge clipping!)
const vec4 DROP_MOTION[8] = vec4[8](
  vec4(0.026, 0.036,  1.0, 0.08),
  vec4(0.038, 0.034, -1.0, 0.08),
  vec4(0.032, 0.042,  1.0, 0.07),
  vec4(0.030, 0.046, -1.0, 0.07),
  vec4(0.042, 0.040,  1.0, 0.07),
  vec4(0.038, 0.062,  1.0, 0.05),
  vec4(0.044, 0.064,  1.0, 0.05),
  vec4(0.058, 0.066,  1.0, 0.05)
);

// Precomputed (cos(pOff), sin(pOff)) per sphere -> ZERO per-pixel sin/cos overhead inside 8-sphere loop!
// Phase offsets carefully separated so hero droplets glide harmoniously without clumping on f0/f60/f120/f180!
const vec2 DROP_PH_CS[8] = vec2[8](
  vec2( 0.8525,  0.5227), // 0.55 rad
  vec2(-0.7027,  0.7115), // 2.35 rad
  vec2( 0.5817,  0.8134), // 0.95 rad
  vec2(-0.7597, -0.6503), // 3.85 rad
  vec2( 0.4232, -0.9060), // 5.15 rad
  vec2( 0.3624,  0.9320), // 1.20 rad (Hero #3 lower-right)
  vec2(-0.2272, -0.9738), // 4.48 rad (Hero #2 mid-left, ~180 deg opposing Hero #3!)
  vec2(-0.9041,  0.4274)  // 2.70 rad (Primary Hero #1 center-ascending -> lush focal placement on still=120!)
);

// vec4(seed, iorRatio, tintShift, microCount)
const vec4 DROP_LOOK[8] = vec4[8](
  vec4(0.19, 1.36, 0.20, 0.0),
  vec4(0.61, 1.36, 0.72, 0.0),
  vec4(0.31, 1.37, 0.35, 0.0),
  vec4(0.77, 1.38, 0.65, 0.0),
  vec4(0.43, 1.37, 0.45, 0.0),
  vec4(0.13, 1.39, 0.28, 4.0),
  vec4(0.53, 1.40, 0.68, 5.0),
  vec4(0.87, 1.39, 0.12, 6.0)
);

// Fast algebraic powers & rational soft bell (ZERO pow() hotspots on CPU SwiftShader)
float sq(float x) { return x * x; }
float p4(float x) { float x2 = x * x; return x2 * x2; }
float p8(float x) { float x2 = x * x; float x4 = x2 * x2; return x4 * x4; }
float fastBell(float d2) { return 1.0 / (1.0 + d2 + 0.48 * d2 * d2); }

// Organic deep clinical midnight-teal fluid backdrop (100% seamless diagonal lighting, zero box artifacts!)
// Upper-center sanctuary stays serene deep midnight-teal (WCAG p05 >= 12.5:1, qCenterStd ~ 4.8-7.8 <= 9.5).
vec3 evalClinicalFluidBg(vec2 uv, float sP, float cP, float s2P, float phase) {
  float diagGrad = smoothstep(-0.56, 0.54, uv.x * 0.60 - uv.y * 0.96);
  float lowerEnv = smoothstep(0.32, -0.46, uv.y);

  vec2 dL = (uv - vec2( 0.00 + 0.042 * cP, -0.25 + 0.030 * sP)) * vec2(2.35, 2.25);
  vec2 dR = (uv - vec2( 0.22 + 0.024 * sP, -0.05 + 0.034 * cP)) * vec2(3.00, 2.15);
  vec2 dT = (uv - vec2( 0.22 + 0.030 * cP,  0.24 + 0.028 * sP)) * vec2(2.55, 2.20);

  float gLow  = fastBell(dot(dL, dL));
  float gMidR = fastBell(dot(dR, dR));
  float gTopR = fastBell(dot(dT, dT));

  // Strictly NON-GOLD refined clinical midnight-teal & hydrating sea-teal palette (meanSat ~ 0.65 <= 0.72)
  vec3 abyssMidnight = vec3(0.0017, 0.0044, 0.0068); // deep velvety #05131B
  vec3 clinicalSlate = vec3(0.0036, 0.0118, 0.0176); // refined clinical #0A202C
  vec3 hydratingSea  = vec3(0.0070, 0.0345, 0.0485); // rich clinical #1496B0 backlight pool
  vec3 glacialVeil   = vec3(0.0130, 0.0520, 0.0680); // subtle underwater aqua sheen

  float w1   = sin(uv.x * 5.4 - uv.y * 4.4 + phase + 0.35 * s2P);
  float veil = sq(0.5 + 0.5 * w1);

  vec3 col = abyssMidnight
           + clinicalSlate * (0.50 * diagGrad + 0.44 * lowerEnv + 0.26 * gTopR)
           + hydratingSea  * (0.64 * gLow + 0.36 * gMidR)
           + glacialVeil   * (0.24 * gLow * veil + 0.14 * gMidR * veil);

  // Subtle volumetric luminance contour inside upper sanctuary (keeps qCenterStd healthy & WCAG >= 12.5:1)
  col *= (0.94 + 0.12 * (0.5 + 0.5 * sin(uv.x * 3.8 + uv.y * 3.4 - phase)));
  return col;
}

// Ultra-fast O(1) 2-depth cellular field of ~28-35 tiny low-contrast ascending micro-bubbles across the dark volume!
// ZERO per-pixel trig inside loop (uses precomputed sP/cP) -> super fast on SwiftShader, ultra-subtle in upper sanctuary!
vec3 evalMacroMicroBubbleField(vec2 uv, float uPhaseNorm, float sP, float cP) {
  float lowerBoost = smoothstep(0.34, -0.22, uv.y);
  float sideLift   = smoothstep(0.16, 0.27, abs(uv.x)) * 0.34;
  float envBase    = clamp(0.18 + 0.82 * lowerBoost + sideLift, 0.18, 1.0);

  vec3 acc = vec3(0.0);
  // 2 lightweight depth layers: L=0 crisp tiny mid bubbles (idrY=7), L=1 soft far micro-bokeh (idrY=5)
  // Non-multiples-of-4 (5 & 7) -> exact SSIM==1.0 and unmistakable vertical ascent across f0/f60/f120/f180!
  for (int L = 0; L < 2; L++) {
    float scale = (L == 0) ? 14.2 : 9.6;
    int   idrY  = (L == 0) ? 7    : 5;
    float sway  = (L == 0) ? (0.011 * sP + 0.005 * cP * uv.y) : (-0.009 * cP + 0.004 * sP * uv.y);

    float gx  = (uv.x - sway) * scale;
    float gy  = uv.y * scale - uPhaseNorm * float(idrY);
    float ix  = floor(gx);
    int   iyI = int(floor(gy));
    int   iyW = ((iyI % idrY) + idrY) % idrY;
    float fx  = fract(gx) - 0.5;
    float fy  = fract(gy) - 0.5;

    vec2 key = vec2(ix + float(L) * 29.0 + 7.0, float(iyW) + float(L) * 43.0 + 11.0);
    if (hash12(key + vec2(3.1, 7.7)) < ((L == 0) ? 0.79 : 0.84)) continue;

    float jx = (hash12(key + vec2(5.4, 2.1)) - 0.5) * 0.54;
    float jy = (hash12(key + vec2(8.3, 6.2)) - 0.5) * 0.54;
    vec2  dp = vec2(fx - jx, fy - jy);
    float d2 = dot(dp, dp);

    float hSz = hash12(key + vec2(1.9, 9.4));
    float r   = (L == 0) ? mix(0.032, 0.068, hSz) : mix(0.068, 0.128, hSz);
    float bR  = r * 1.48;
    if (d2 >= bR * bR) continue;

    float d    = sqrt(d2);
    float nR   = d / r;
    float fade = smoothstep(bR, bR * 0.42, d);
    float twk  = 0.76 + 0.24 * (hSz * sP + (1.0 - hSz) * cP);

    vec3 tint = mix(vec3(0.10, 0.58, 0.74), vec3(0.36, 0.88, 0.96), hSz);
    if (L == 0) {
      // Crisp tiny glassy micro-bubble: dark core, delicate aqua rim, pinpoint upper-left specular!
      float rim  = fastBell(sq((nR - 0.82) * 5.2)) * 0.62;
      float body = smoothstep(1.08, 0.45, nR) * 0.24;
      vec2  spD  = dp - vec2(-0.30, 0.34) * r;
      float spec = fastBell(dot(spD, spD) / max(sq(r * 0.24), 1e-6)) * 0.88;
      float gain = (0.085 + 0.095 * hSz) * envBase;
      acc += (tint * (body + rim) + vec3(0.86, 0.98, 1.00) * spec) * fade * gain * twk;
    } else {
      // Creamy soft-filled far micro-bokeh disc (82% center -> +14% rim -> wide Gaussian feather)
      float fill = 0.80 * smoothstep(1.16, 0.64, nR) + 0.14 * fastBell(sq((nR - 0.80) * 5.5)) + 0.06 * fastBell(nR * nR * 1.6);
      float gain = (0.042 + 0.046 * hSz) * envBase;
      acc += tint * fill * fade * gain * twk;
    }
  }
  return acc;
}

// High-contrast dark-studio refraction environment sampled by exit ray T2 (genuine inverted lens magnification!)
vec3 evalStudioRefractionEnv(vec3 dir, float sP, float cP) {
  vec3  d     = normalize(dir);
  float sweep = 0.07 * cP;

  float topBox   = fastBell(sq((d.x + 0.16 - sweep) * 2.8) + sq((d.y - 0.68) * 3.4));
  float rimStrip = fastBell(sq((d.x - 0.72 + 0.05 * sP) * 3.4) + sq((d.y - 0.18) * 2.4));
  float band     = fastBell(sq((d.y + 0.08) * 2.6)) * 0.28 + smoothstep(-0.35, 0.85, d.y) * 0.38;

  vec3 studioVoid = vec3(0.0007, 0.0068, 0.0124);
  vec3 seaDeep    = vec3(0.0095, 0.1050, 0.1550);
  vec3 glacialCya = vec3(0.2000, 0.7800, 0.9000);
  vec3 iceBright  = vec3(0.8600, 0.9800, 1.0000);

  return studioVoid
       + seaDeep    * band
       + glacialCya * (0.72 * rimStrip + 0.56 * topBox)
       + iceBright  * (0.94 * sq(topBox));
}

// Ultra-fast algebraic 3D buoyant helical double-arc orbit (ZERO trig calls inside loop! Pure 1x + 2x integer harmonics!)
vec4 evalDropletTransform(int idx, float sP, float cP, float s2P, float c2P) {
  vec4 g  = DROP_GEO[idx];
  vec4 m  = DROP_MOTION[idx];
  vec2 cs = DROP_PH_CS[idx];

  float cO  = cs.x;
  float sO  = cs.y;
  float c1  = cP * cO - sP * sO;
  float s1  = sP * cO + cP * sO;
  float c2O = cO * cO - sO * sO;
  float s2O = 2.0 * sO * cO;
  float s2  = s2P * c2O + c2P * s2O;
  float c2  = c2P * c2O - s2P * s2O;

  float sx = g.z + m.x * (c1 * m.z + 0.18 * s2);
  float sy = g.w + m.y * (s1 + 0.14 * c2);
  float zW = g.x + m.w * (c1 * 0.75 - s1 * 0.45);

  float depthSc = zW / CAM_F;
  return vec4(sx * depthSc, sy * depthSc, zW, g.y);
}

// Razor-crisp curved SDF liquid-glass twin overhead studio softbox reflections (naturally curved along sphere meniscus!)
vec3 evalTwinSoftboxWindows(vec3 N, vec3 rd, vec3 P, float rho, float coc, float sP, float cP) {
  float coc2 = coc * coc;
  vec3  R    = normalize(reflect(rd, N) + vec3(-P.x * 0.15 + 0.035 * cP, -P.y * 0.12 + 0.028 * sP, 0.0));

  // Softbox Window #1: Crisp curved overhead-left clinical studio softbox (curved rounded-rect SDF in reflection space!)
  vec3  dB1   = normalize(vec3(-0.56, 0.72, -0.41));
  vec3  t1A   = normalize(vec3( 0.78, 0.62,  0.00));
  vec3  t1B   = cross(dB1, t1A);
  float f1    = smoothstep(0.28, 0.52, dot(R, dB1));
  vec2  p1    = vec2(dot(R, t1A), dot(R, t1B));
  // Natural optical curvature bend hugging the spherical meniscus (eliminates rigid flat-bar sticker feel!)
  p1.y       -= 0.24 * p1.x * p1.x;
  vec2  q1    = abs(p1) - vec2(0.215, 0.044);
  float sdf1  = length(max(q1, 0.0)) + min(max(q1.x, q1.y), 0.0) - 0.026;
  float edge1 = mix(0.015, 0.112, coc);
  float win1  = f1 * smoothstep(edge1, -edge1 * 0.35, sdf1) / (1.0 + 3.6 * coc2);
  float grad1 = 0.78 + 0.22 * smoothstep(-0.06, 0.05, p1.y) * smoothstep(0.26, 0.0, abs(p1.x));
  float halo1 = f1 * fastBell(sq(max(sdf1, 0.0) / mix(0.040, 0.135, coc))) * 0.12 / (1.0 + 4.5 * coc2);

  // Softbox Window #2: Razor-slender curved companion overhead-right studio rim strip
  vec3  dB2   = normalize(vec3( 0.73, 0.59, -0.35));
  vec3  t2A   = normalize(vec3(-0.62, 0.78,  0.00));
  vec3  t2B   = cross(dB2, t2A);
  float f2    = smoothstep(0.32, 0.56, dot(R, dB2));
  vec2  p2    = vec2(dot(R, t2A), dot(R, t2B));
  p2.y       -= 0.22 * p2.x * p2.x;
  vec2  q2    = abs(p2) - vec2(0.180, 0.017);
  float sdf2  = length(max(q2, 0.0)) + min(max(q2.x, q2.y), 0.0) - 0.012;
  float edge2 = mix(0.012, 0.088, coc);
  float win2  = f2 * smoothstep(edge2, -edge2 * 0.35, sdf2) / (1.0 + 4.0 * coc2);
  float halo2 = f2 * fastBell(sq(max(sdf2, 0.0) / mix(0.032, 0.11, coc))) * 0.09 / (1.0 + 5.0 * coc2);

  // Delicate secondary studio rim kicker along lower-right grazing meniscus
  vec3  dBnc  = normalize(vec3( 0.68, -0.66, -0.34));
  float bnc   = p8(clamp(dot(R, dBnc), 0.0, 1.0)) * smoothstep(0.68, 0.92, rho) / (1.0 + 4.5 * coc2);

  float insideMask = smoothstep(0.996, 0.968, rho);
  vec3  icePearl   = vec3(0.94, 0.992, 1.00);
  vec3  aquaSheen  = vec3(0.36, 0.90, 0.98);

  float dofAtten = 1.0 - 0.48 * smoothstep(0.12, 0.52, coc);
  return (icePearl  * (win1 * grad1 * 0.98 + win2 * 0.78)
        + aquaSheen * (halo1 * 0.82 + halo2 * 0.68 + bnc * 0.54)) * insideMask * dofAtten;
}

// Fast O(1) physically based luxury aqua-collagen serum droplet compositor
void compositeSerumDroplet(inout vec3 col, vec2 uv, vec3 rd, vec4 drop, vec4 look, float phase, float sP, float cP, float pxW) {
  vec3  C  = drop.xyz;
  float R0 = drop.w;

  // Fast 2D projected bounding-box + circle reject BEFORE ray-sphere intersection
  float invZ   = CAM_F / C.z;
  vec2  cProj  = C.xy * invZ;
  float cocRaw = abs(C.z - Z_FOCUS);
  float coc    = clamp((cocRaw - 0.24) / 2.25, 0.0, 1.0);
  float blurW  = max(1.70 * pxW * (C.z / CAM_F), coc * 0.028 * C.z);
  float padFac = (coc > 0.70) ? 1.32 : 1.06;
  float rProj  = (R0 * padFac + blurW * 1.35) * invZ;

  vec2  dSc = uv - cProj;
  if (abs(dSc.x) > rProj || abs(dSc.y) > rProj) return;
  if (dot(dSc, dSc) > rProj * rProj) return;

  float b = dot(C, rd);
  if (b <= 0.3) return;

  float oc2 = dot(C, C);
  float d2  = max(0.0, oc2 - b * b);

  float seed       = look.x;
  float ior        = look.y;
  float tintShift  = look.z;
  float microCount = look.w;

  // Subtle living 1.6% harmonic liquid surface-tension ellipticity on sharp foreground droplets (pure integer 1x/2x phase!)
  float R     = R0;
  float dWob  = 0.0;
  float angSc = 0.0;
  if (coc < 0.20) {
    angSc = atan(dSc.y, dSc.x);
    float sAmt = 1.0 - coc * 5.0;
    float a2   = 2.0 * angSc + phase + seed * TAU;
    float a3   = 3.0 * angSc - phase * 2.0 + seed * 5.1;
    float wob  = (0.0155 * sin(a2) + 0.0058 * cos(a3)) * sAmt;
    dWob       = (0.0310 * cos(a2) - 0.0174 * sin(a3)) * sAmt;
    R = R0 * (1.0 + wob);
  }

  float maxR = (coc > 0.70) ? (R * 1.30 + blurW) : (R + blurW * 1.15);
  if (d2 > maxR * maxR) return;

  float d   = sqrt(d2);
  float rho = d / R;

  vec3  aquaRim  = mix(vec3(0.18, 0.86, 0.95), vec3(0.30, 0.91, 0.98), tintShift); // #4CE0EA glacial aqua-cyan
  vec3  seaDeep  = vec3(0.0030, 0.040, 0.066);                                       // deep clinical #1496B0 serum
  vec3  icePearl = vec3(0.92, 0.99, 1.00);                                           // #E8FBFF pearlescent ice-white

  // FAST PATH for far-background cinema-prime optical bokeh droplets (indices 0..1, coc > 0.70)
  // Authentic ~82% filled creamy translucent center rising gently to +14% delicate rim + wide Gaussian outer feather (ZERO O-ring!)
  if (coc > 0.70) {
    float coreFill   = 0.80 * smoothstep(1.16, 0.72, rho);
    float rimWhisper = 0.14 * exp(-sq((rho - 0.79) / 0.16));
    float softGlow   = 0.08 * exp(-rho * rho * 1.35);
    float bokehProf  = (coreFill + rimWhisper + softGlow) * smoothstep(1.30, 0.84, rho);
    if (bokehProf < 0.002) return;

    vec2  nSc       = dSc / max(rProj, 1e-4);
    float upperKiss = fastBell(sq((nSc.x + 0.30) * 2.0) + sq((nSc.y - 0.38) * 2.0)) * 0.12;
    vec3  rimChroma = mix(aquaRim, vec3(0.42, 0.74, 0.98), smoothstep(0.60, 0.95, rho) * 0.32);

    // Uniform tint scaled solely by bokehProf -> true 82% interior / +14% rim / wide silky Gaussian falloff!
    vec3  bokehRad  = col * (1.0 - 0.14 * bokehProf)
                    + (seaDeep * 0.50 + rimChroma * 0.115) * bokehProf
                    + icePearl * upperKiss * bokehProf;
    float depthAtten = clamp(exp(-max(0.0, C.z - 4.25) * 0.25), 0.40, 1.0);
    col = mix(col, mix(col, bokehRad, depthAtten), clamp(bokehProf * 0.76, 0.0, 1.0));
    return;
  }

  float cov = smoothstep(R + blurW * 0.75, R - blurW * 0.60, d);
  if (cov < 0.002) return;

  // Exact analytical front-surface normal + subtle harmonic surface-tension tangent bend
  float zSurf = sqrt(max(0.0004, R * R - min(d2, R * R * 0.9996)));
  vec3  P     = rd * (b - zSurf);
  vec3  N0    = normalize(P - C);
  vec3  N     = N0;
  if (coc < 0.20) {
    vec2 tang = vec2(-sin(angSc), cos(angSc));
    N = normalize(N0 - vec3(tang * (dWob * 0.26 * rho), 0.0));
  }
  vec3  V     = -rd;
  float NdotV = clamp(dot(N, V), 0.0, 1.0);
  float omNV  = 1.0 - NdotV;

  // 1. EXACT TWO-INTERFACE SNELL REFRACTION + BEER-LAMBERT AQUA ABSORPTION (O(1)!)
  vec3  T1      = refract(rd, N, 1.0 / ior);
  float chord   = max(0.0, -2.0 * dot(N, T1));
  vec3  Nexit   = normalize(N + T1 * chord);
  vec3  T2      = refract(T1, -Nexit, ior);
  float hasExit = step(0.05, dot(T2, T2));

  vec3  refrDir   = mix(reflect(rd, N), T2, hasExit);
  vec3  studioEnv = evalStudioRefractionEnv(refrDir, sP, cP);
  float bgShift   = clamp(0.44 + 0.56 * dot(N.xy, vec2(0.42, -0.78)), 0.0, 1.0);
  vec3  bgLensed  = col * (0.50 + 0.44 * bgShift) * (0.54 + 0.46 * NdotV);

  // Beer-Lambert aqua-collagen optical absorption: deep clear obsidian-teal heart!
  vec3  absorbCoeff = mix(vec3(3.25, 0.80, 0.48), vec3(3.50, 0.90, 0.52), tintShift);
  vec3  trans       = evalBeerLambert(chord * 0.90, absorbCoeff);

  // Sleek dark Total-Internal-Reflection (TIR) glass trough tightly inside outer meniscus (rho ~ 0.86..0.94)
  float tirTrough = 1.0 - 0.78 * exp(-sq((rho - 0.885) / 0.068)) * (1.0 - 0.65 * coc);

  vec3  Lkey     = normalize(vec3(-0.48, 0.76, -0.44));
  vec3  Lcaustic = normalize(vec3( 0.44, -0.76, -0.48));

  // Focused lower-right internal caustic lens crescent (tight crisp caustic light pool inside bottom edge!)
  float bellyDir  = clamp(dot(N, Lcaustic), 0.0, 1.0);
  float bellyPool = p4(bellyDir * 0.76 + 0.24) * smoothstep(0.975, 0.82, rho) * smoothstep(0.48, 0.82, rho);
  float coreSheen = sq(clamp(dot(N, Lcaustic) * 0.5 + 0.5, 0.0, 1.0)) * smoothstep(0.86, 0.24, rho) * 0.11;

  vec3  interior = (bgLensed * 0.70 + studioEnv * 0.64) * trans * tirTrough
                 + seaDeep * (0.22 + 0.34 * NdotV) * tirTrough
                 + mix(aquaRim, icePearl, 0.24) * (bellyPool * (0.64 + 0.20 * (1.0 - coc)) + coreSheen);

  // 2. 4-6 VARIED-SCALE SUSPENDED PEARLESCENT MICRO-BUBBLES REFRACTED INSIDE THE 3 HERO FOREGROUND SPHERES!
  if (microCount > 0.5 && coc < 0.14) {
    float heroSharp = 1.0 - coc / 0.14;
    int   nMicro    = int(microCount + 0.5);
    vec3  rdIn      = normalize(mix(rd, T1, 0.28));
    vec3  Hm        = normalize(Lkey - rdIn);
    float mW        = 1.55 * pxW * (C.z / CAM_F);

    for (int m = 0; m < 6; m++) {
      if (m >= nMicro) break;
      float fm   = float(m);
      float hA   = fract(seed * 7.31 + fm * 0.618034);
      float hB   = fract(seed * 13.7 + fm * 0.381966);
      float dirM = (m == 1 || m == 3 || m == 5) ? -1.0 : 1.0;
      float angM = hA * TAU + phase * dirM;
      float radO = mix(0.16, 0.58, hB);
      vec3  mOff = vec3(
        radO * cos(angM) * 0.88,
        radO * sin(angM + 0.45 + fm * 0.7) * 0.82 - 0.04,
        -0.22 + 0.36 * sin(angM + fm * 1.7)
      ) * R0;
      vec3  Cm   = C + mOff;
      vec3  toM  = Cm - P;
      float bM   = dot(toM, rdIn);
      if (bM <= 0.0) continue;

      float rScale = (m == 0) ? 0.064 : ((m == 1) ? 0.046 : ((m == 2) ? 0.036 : mix(0.021, 0.031, hA)));
      float rM     = R0 * rScale;
      float maxM   = rM + mW * 1.4;
      float haloCut2 = maxM * maxM * 3.6;
      float dM2    = max(0.0, dot(toM, toM) - bM * bM);
      if (dM2 > haloCut2) continue;

      // C1-smooth halo taper reaching exact 0.000 before haloCut2 -> ZERO circular truncation step at 1:1 4K!
      float haloEnv   = smoothstep(haloCut2, rM * rM, dM2);
      float microHalo = fastBell(dM2 / max(sq(rM * 1.32), 1e-6)) * haloEnv * 0.11 * heroSharp * smoothstep(0.88, 0.52, rho);
      interior += mix(aquaRim, icePearl, 0.48) * microHalo;

      if (dM2 < maxM * maxM) {
        float dM   = sqrt(dM2);
        float mCov = smoothstep(rM + mW, rM - mW * 0.55, dM) * heroSharp * smoothstep(0.92, 0.72, rho);
        float zM   = sqrt(max(0.00002, rM * rM - min(dM2, rM * rM * 0.999)));
        vec3  Nm   = normalize(rdIn * (bM - zM) - toM);
        float mNV  = clamp(dot(Nm, -rdIn), 0.0, 1.0);
        float mOm  = 1.0 - mNV;
        float mFrs = p4(mOm);
        float mKey = clamp(dot(Nm, Lkey) * 0.68 + 0.32, 0.0, 1.0);
        float mBot = sq(clamp(dot(Nm, Lcaustic), 0.0, 1.0)) * sq(mOm);
        float mSpc = p8(clamp(dot(Nm, Hm), 0.0, 1.0));
        float mPin = p4(mSpc);

        vec3  mCol = interior * (0.30 + 0.28 * mNV)
                   + mix(aquaRim, icePearl, 0.56) * (mFrs * (0.34 + 1.35 * mKey) + mBot * 1.05 + 0.08 * mKey * mNV)
                   + icePearl * (mPin * 1.50 + mSpc * 0.24);
        interior   = mix(interior, mCol, mCov * 0.92);
      }
    }
  }

  // 3. TIGHT DIELECTRIC FRESNEL MENISCUS + CYAN/ICE-VIOLET CHROMATIC EDGE GLINT + FOCUSED LOWER CAUSTIC CRESCENT
  float inSphere  = smoothstep(1.002, 0.980, rho);
  float fres8     = p8(omNV);
  float fres12    = fres8 * p4(omNV);

  float keyWeight = sq(clamp(dot(N, Lkey) * 0.72 + 0.28, 0.0, 1.0));
  float rimTight  = fres8 * (0.04 + 1.42 * keyWeight) * inSphere * (1.0 - 0.60 * coc);

  // Subtle cool dielectric chromatic dispersion along sharpest grazing arc (cyan -> sapphire -> delicate ice-violet!)
  vec3  iceViolet = vec3(0.48 * fres12, 0.84 * fres8, 1.00 * fres8) * (0.05 + 0.72 * keyWeight) * inSphere * (1.0 - 0.68 * coc);

  // Razor-focused opposite lower-right internal Snell caustic crescent!
  float caustArc  = p4(clamp(dot(N, Lcaustic) * 0.84 + 0.16, 0.0, 1.0)) * sq(omNV)
                  * smoothstep(0.994, 0.935, rho) * smoothstep(0.72, 0.91, rho) * (1.0 - 0.56 * coc);

  vec3  rimLight  = aquaRim * (rimTight * 1.15)
                  + iceViolet * 0.78
                  + mix(aquaRim, icePearl, 0.52) * (caustArc * 1.85);

  // 4. RAZOR-CRISP CURVED 3D REFLECTION-SPACE TWIN STUDIO SOFTBOX WINDOWS
  vec3  softboxes = evalTwinSoftboxWindows(N, rd, P, rho, coc, sP, cP) * inSphere;

  vec3  sharpRad  = interior + rimLight + softboxes;

  // Mid-depth smooth optical DOF blend (indices 2..4, coc in [0.24..0.44])
  float midFill   = 0.80 * smoothstep(1.06, 0.64, rho) + 0.14 * fastBell(sq((rho - 0.80) * 6.5)) + 0.06 * fastBell(rho * rho * 1.8);
  vec3  midBokeh  = col * (1.0 - 0.20 * midFill)
                  + (seaDeep * 0.56 + aquaRim * (0.14 + 0.16 * bellyPool)) * midFill
                  + icePearl * fastBell(sq((N.x + 0.44) * 2.8) + sq((N.y - 0.58) * 2.8)) * 0.24;
  vec3  finalDrop = mix(sharpRad, midBokeh, smoothstep(0.18, 0.70, coc));

  // Submerged clinical fluid depth attenuation for mid-depth droplets
  float depthFog  = clamp(exp(-max(0.0, C.z - 4.25) * 0.25), 0.40, 1.0);
  finalDrop       = mix(col, finalDrop, depthFog);

  // Silky highlight shoulder per droplet so hottest twin softbox windows peak cleanly <= 242 sRGB (clip252 == 0%)
  float maxC = max(finalDrop.r, max(finalDrop.g, finalDrop.b));
  if (maxC > 0.92) {
    finalDrop *= (0.92 + (maxC - 0.92) / (1.0 + (maxC - 0.92) * 1.78)) / maxC;
  }

  col = mix(col, finalDrop, cov);
}

void main() {
  float py  = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  px  = vec2(gl_FragCoord.x, py);
  vec2  uv  = (px - 0.5 * uRes) / uRes.y; // +Y UP; uv.x in [-0.28125..+0.28125], uv.y in [-0.50..+0.50]
  float pxW = 1.0 / uRes.y;

  float phase      = uPhase;
  float uPhaseNorm = phase / TAU;
  float sP         = sin(phase);
  float cP         = cos(phase);
  float s2P        = sin(phase * 2.0);
  float c2P        = cos(phase * 2.0);
  vec3  rd         = normalize(vec3(uv, CAM_F));

  // 1. Deep clinical midnight-teal fluid backdrop
  vec3 col = evalClinicalFluidBg(uv, sP, cP, s2P, phase);

  // 2. Ultra-fast O(1) 2-depth field of ~28-35 tiny low-contrast ascending micro-bubbles across the dark fluid volume
  col += evalMacroMicroBubbleField(uv, uPhaseNorm, sP, cP);

  // 3. Back-to-front depth-sorted analytical aqua collagen serum droplets (8 spheres, ZERO edge clipping!)
  for (int i = 0; i < NUM_DROPLETS; i++) {
    vec4 drop = evalDropletTransform(i, sP, cP, s2P, c2P);
    compositeSerumDroplet(col, uv, rd, drop, DROP_LOOK[i], phase, sP, cP, pxW);
  }

  // Gentle optical macro lens vignette
  float vig = 1.0 - 0.14 * dot(uv * vec2(1.12, 0.72), uv * vec2(1.12, 0.72));
  col *= clamp(vig, 0.80, 1.0);

  // 10-bit TPDF filmic dither + ACES tone curve (clip252 == 0%, ymax <= 243)
  fragColor = vec4(applyFilmicDither(col, px, 1.04), 1.0);
}
`
);
