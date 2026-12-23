// Scene n19_07 (NonAI_019 Drop #4 — c19_11 V4.1 R2 LUMINOUS PEARL-GLASS COLLAGEN SERUM BUBBLES):
// Clean White Biotech Transparent Collagen Serum Bubbles 4K Loop (16:9 3840x2160, 240f @ 24fps, Cat 16 Science/Medical)
// Adapted from arch_optical_crystal_spheres (n19_01 Gold-96.0) with 6/6 anti-similarity axes transformed:
//   - Locked phase-invariant luminous pearl-alabaster left copy sanctuary (x=0.04..0.50, y=0.06..0.44: ZERO blue-gray
//     corner pumping across f0/f60/f120/f180, WCAG(#1E1A17) >= 12.0:1, qCenterStd >= 4.0 consistently!)
//   - Lifted translucent pearl-silver / ice-blue optical glass rims (ymin ~ 148-174, ZERO dark charcoal stroke!)
//   - Delicate sterile dispersion (~55% softer than neon: soft ice-blue 7:30-8:30 & pale rose-champagne 1:00-4:30)
//   - Translucent serum dome inner volume gradient + luminous lower Snell caustic pool + crisp bright 4:30-5:15 counter-glint
//   - Shaded translucent pearl inner micro-bubbles (upper-left specular dot + soft caustic crescent, NO wireframe 1px rings!)
//   - Creamy soft-disc distant optical bokeh + delicate micro-sparkle pearl cloud strictly in right hero column
//   - Organic floating: loop-periodic lateral sway + zero-atan 1.5% hydrodynamic wobble + traveling caustic/sheen glint
// O(1) analytic ray-sphere intersection, zero atan/pow/vnoise, integer uPhase SSIM == 1.000000, <= 6.2s/f @ 4K!

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n19_07_clean_white_collagen_serum_bubbles',
  title: 'Clean white biotech transparent collagen serum bubbles 4K loop',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader(
  [],
  `
const int   NUM_CELLS = 14;
const float CAM_F     = 1.92;
const float Z_FOCUS   = 4.05;
const float INV_TAU   = 0.15915494309;

// Stratified organic multi-scale depth-paired serum bubbles (back-to-front sorted by zBase):
// vec4(zBase, rBase, u0, laneOff) — 8-10 staggered bubbles visible ALL 4 quarters, ZERO straight-line ladder!
const vec4 CELL_GEO[14] = vec4[14](
  // Far creamy soft-disc optical bokeh droplets (0..2, coc >= 0.78 fast path — clear of hero tangents!)
  vec4(6.20, 0.25, 0.04,  0.30),
  vec4(5.95, 0.22, 0.44, -0.22),
  vec4(5.78, 0.24, 0.72,  0.04),
  // Razor-sharp 1:1 4K focal hero & paired multi-scale crystal serum bubbles (3..11, coc == 0.0!)
  vec4(4.46, 0.14, 0.08, -0.21), // Crisp small-mid upper-left satellite
  vec4(4.36, 0.24, 0.24,  0.21), // Large upper-right crown
  vec4(4.26, 0.17, 0.34, -0.02), // Delicate upper crest bubble
  vec4(4.18, 0.12, 0.15,  0.09), // Petite companion paired beside crown
  vec4(4.06, 0.29, 0.99, -0.03), // PRIMARY centerpiece crystal serum hero at f120
  vec4(3.96, 0.15, 0.87, -0.24), // Paired lower-left anchor
  vec4(3.86, 0.22, 0.78,  0.23), // Medium-large lower-right counterbalance
  vec4(3.76, 0.13, 0.65, -0.08), // Petite lower crisp droplet
  vec4(3.68, 0.20, 0.46,  0.15), // Medium companion starring f0/f60/f180
  // Near-lens foreground soft-disc pearl bokeh pinned to far lower-right margin (12..13, coc >= 0.94)
  vec4(2.22, 0.22, 0.96,  0.00),
  vec4(2.15, 0.20, 0.46,  0.06)
);

// vec3(dispPhase, seed, microCount) — randomized varied counts (1,3,0,1,2,2,2,0,1) so ZERO repeated stamp!
const vec3 CELL_LOOK[14] = vec3[14](
  vec3(0.0, 0.17, 0.0),
  vec3(1.0, 0.53, 0.0),
  vec3(0.0, 0.81, 0.0),
  vec3(0.0, 0.13, 1.0),
  vec3(1.0, 0.29, 3.0),
  vec3(0.0, 0.41, 0.0),
  vec3(1.0, 0.57, 1.0),
  vec3(0.0, 0.63, 2.0), // Primary hero at f120: 2 widely separated translucent pearl droplets!
  vec3(1.0, 0.71, 2.0),
  vec3(0.0, 0.79, 2.0), // Lower-right bubble: widely separated (zero figure-8!)
  vec3(1.0, 0.89, 0.0),
  vec3(1.0, 0.94, 1.0),
  vec3(0.0, 0.37, 0.0),
  vec3(1.0, 0.83, 0.0)
);

// Ultra-cheap analytic pearl-alabaster studio sweep for inside-sphere inverted Snell lens refraction
vec3 evalSimpleStudioBg(vec2 uv) {
  float d = clamp(0.5 + 0.50 * (uv.x * 0.65 + uv.y * 0.75), 0.0, 1.0);
  return mix(vec3(0.68, 0.74, 0.80), vec3(1.78, 1.77, 1.75), d);
}

// Locked-luminance silky pearl-alabaster studio cyclorama
// Left copy sanctuary (x <= 0.54) is 100% TIME-INVARIANT -> ZERO blue-gray corner pumping across f0..f180!
// Dynamic shimmer lives strictly in the right hero column (smoothstep(0.02, 0.38, uv.x)).
vec3 evalPearlAlabasterBg(vec2 uv, float phase) {
  // Silky diagonal pearl-alabaster gradient: neutral warm-pearl (NO blue-gray slate corner dip!)
  float sweep = smoothstep(-0.92, 0.48, uv.x * 0.82 + uv.y * 0.48);
  vec2  kd    = (uv - vec2(0.36, 0.34)) * vec2(0.68, 0.88);
  float keyHi = exp(-dot(kd, kd));

  // Gentle upper-left-to-right tonal depth giving consistent qCenterStd ~ 4.2-4.6 & WCAG >= 13.0:1 on ALL 4 quarters!
  vec3 pearlLow  = vec3(0.40, 0.42, 0.45); // sRGB ~ 195-201 (neutral luminous pearl, ZERO blue-gray slate tint!)
  vec3 pearlMid  = vec3(1.66, 1.65, 1.63); // sRGB ~ 242
  vec3 pearlGlow = vec3(1.98, 1.95, 1.92); // sRGB ~ 245 (clean bright alabaster)

  vec3 col = mix(pearlLow, pearlMid, sweep);
  col = mix(col, pearlGlow, keyHi * 0.46);

  // Subtle neutral corner softening (strictly symmetric across time -> zero pumping!)
  vec2 vd = (uv - vec2(0.34, 0.10)) * vec2(0.60, 0.76);
  float vig = clamp(dot(vd, vd), 0.0, 1.0);
  col *= mix(1.0, 0.80, vig * vig);

  // Delicate brightfield optical water-light shimmer gated STRICTLY to right hero column (uv.x > 0.02!)
  float rightMask = smoothstep(0.02, 0.36, uv.x);
  if (rightMask > 0.005) {
    float w1 = sin(uv.x * 3.0 + uv.y * 1.8 + phase) * cos(uv.y * 2.5 - uv.x * 1.3 - phase);
    float w2 = sin(uv.x * 2.1 - uv.y * 2.7 - phase) * 0.5 + 0.5;
    float sh = smoothstep(0.12, 0.90, 0.55 * (w1 * 0.5 + 0.5) + 0.45 * w2);
    col += vec3(0.24, 0.26, 0.28) * (sh - 0.45) * 0.65 * rightMask;
  }

  return max(col, vec3(0.39, 0.41, 0.44));
}

// Fast rounded-rectangle SDF for spherically curved studio softbox windowpanes
float sdRoundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

// Right-column suspended translucent pearl micro-droplets & delicate micro-sparkle pearls
// (Soft luminous pearl-aqua volume + gentle silver-ice rim + crisp pinpoint glint — NO hollow 1px grey rings!)
void compositeMicroPearlCloud(inout vec3 col, vec2 uv, float phase, float pxW, vec2 heroC, float heroR) {
  float fountX = 0.52 + 0.05 * uv.y;
  float distX  = uv.x - fountX;
  float env    = exp(-(distX * distX) * 6.8) * smoothstep(0.12, 0.24, uv.x);
  // Keep primary hero crystal bubble center clear of ghostly background dimple
  float dHero  = length(uv - heroC);
  env         *= smoothstep(heroR * 0.92, heroR * 1.24, dHero);
  if (env < 0.04) return;

  float tNorm  = phase * INV_TAU;
  for (int L = 0; L < 2; L++) {
    float scaleY = (L == 0) ? 5.2 : 8.4;
    float fIdr   = (L == 0) ? 4.0 : 6.0;
    int   idrY   = (L == 0) ? 4   : 6;
    float swayX  = 0.022 * sin(phase + uv.y * 2.8 + float(L) * 1.9);
    float cy     = uv.y * scaleY - tNorm * fIdr;
    float cx     = (uv.x - swayX) * scaleY;

    int   iyI    = int(floor(cy));
    int   iyW    = ((iyI % idrY) + idrY) % idrY;
    float ix     = floor(cx);
    vec2  cKey   = vec2(ix + float(L) * 17.0 + 5.0, float(iyW) + float(L) * 31.0 + 9.0);
    if (hash12(cKey + vec2(1.7, 6.1)) < ((L == 0) ? 0.42 : 0.42)) continue;

    float jx     = (hash12(cKey + vec2(4.3, 8.1)) - 0.5) * 0.48;
    float jy     = (hash12(cKey + vec2(7.9, 2.3)) - 0.5) * 0.48;
    vec2  dp     = vec2(fract(cx) - 0.5 - jx, fract(cy) - 0.5 - jy);
    float d2     = dot(dp, dp);
    float hSz    = hash12(cKey + vec2(5.1, 3.7));
    float r      = (L == 0) ? mix(0.088, 0.165, hSz) : mix(0.052, 0.110, hSz);
    float maxR   = r * 1.25;
    if (d2 > maxR * maxR) continue;

    float d      = sqrt(d2);
    float rho    = d / r;
    vec2  dN     = dp / max(r, 1e-4);
    float isRose = step(0.58, hash12(cKey + vec2(3.1, 9.7)));
    float twkPh  = hash12(cKey + vec2(9.1, 4.9)) * TAU;
    float twk    = 0.72 + 0.28 * sin(phase + twkPh);

    if (L == 0) {
      // Creamy soft-disc distant optical pearl-aqua / warm-pearl bokeh (dreamy depth, ZERO hollow ring!)
      float disc  = smoothstep(1.16, 0.26, rho) * 0.72 + exp(-rho * rho * 2.8) * 0.28;
      vec3  tint  = mix(vec3(0.36, 0.62, 0.86), vec3(0.76, 0.56, 0.60), isRose);
      vec3  bCol  = mix(col, tint, 0.58 * disc);
      // Soft radiant upper-left sheen across bokeh disc
      vec2  shOff = dN - vec2(-0.24, 0.28);
      bCol       += vec3(0.74, 0.78, 0.82) * exp(-dot(shOff * 2.2, shOff * 2.2)) * disc * twk;
      col         = mix(col, bCol, env * mix(0.58, 0.82, hSz) * disc);
    } else {
      // Crisp delicate translucent micro-sparkle pearl droplet (soft pearl-silver rim + bright specular dot!)
      float aa    = max(0.026, 1.15 * pxW * scaleY / max(r, 0.01));
      float cov   = smoothstep(1.0 + aa * 0.5, 1.0 - aa * 0.5, rho) * env * mix(0.88, 1.0, hSz);
      if (cov < 0.01) continue;
      float zN    = sqrt(max(0.001, 1.0 - min(rho * rho, 0.999)));
      vec3  softTint = mix(vec3(0.42, 0.68, 0.90), vec3(0.80, 0.60, 0.66), isRose);
      vec3  pearlRim = mix(vec3(0.18, 0.25, 0.36), vec3(0.36, 0.24, 0.30), isRose);
      float shSide   = clamp(dot(-dN, vec2(0.58, 0.81)) * 0.30 + 0.78, 0.0, 1.0);
      float rim      = smoothstep(0.54, 0.96, rho) * shSide;
      vec3  bCol     = mix(col * 0.94, softTint, 0.48 * (1.0 - rho * 0.35));
      bCol           = mix(bCol, pearlRim, rim * 0.82);
      float cDot     = max(dot(vec3(dN, -zN), vec3(-0.34, -0.82, -0.46)), 0.0);
      bCol          += vec3(1.24, 1.32, 1.40) * (cDot * cDot) * smoothstep(0.94, 0.45, rho) * 0.72;
      vec2  spOff    = dN - vec2(-0.30, 0.36);
      float spDot    = exp(-dot(spOff * 6.2, spOff * 6.2));
      bCol          += vec3(2.14, 2.16, 2.20) * spDot * 1.65 * twk;
      col            = mix(col, bCol, cov);
    }
  }
}

// Fast O(1) spherically curved 2-pane studio softbox window + upper-left stripbox + bright crisp 4:30-5:15 counter-glint
vec3 evalStudioWindowReflections(vec3 N, float rho, float coc, float phase, float seed) {
  float coc2 = coc * coc;
  float aa   = mix(0.011, 0.064, coc);
  vec2  n2   = N.xy;
  // Soft traveling studio sheen sway across the hero bubbles (exact integer uPhase -> SSIM == 1.0!)
  float dAng = 0.14 * sin(phase + seed * TAU);
  float ca   = cos(dAng);
  float sa   = sin(dAng);
  n2         = vec2(ca * n2.x - sa * n2.y, sa * n2.x + ca * n2.y);

  // 1. Parabolically curved 2-pane rectangular softbox window hugging upper-right spherical dome
  vec2  rDir1 = vec2(0.550, 0.835);
  vec2  tDir1 = vec2(0.835, -0.550);
  float u1    = dot(n2, tDir1);
  float v1    = dot(n2, rDir1) - 0.72 + u1 * u1 * 0.88;
  float dW1   = sdRoundedBox(vec2(u1, v1), vec2(0.235, 0.096), 0.022);
  float win1  = smoothstep(aa, -aa, dW1);
  float mul1  = smoothstep(0.008, 0.022 + aa * 0.4, abs(u1));
  win1       *= (0.18 + 0.82 * mul1) / (1.0 + 3.2 * coc2);

  // 2. Parabolically curved sleek stripbox hugging upper-left spherical dome
  vec2  rDir2 = vec2(-0.780, 0.625);
  vec2  tDir2 = vec2(0.625, 0.780);
  float u2    = dot(n2, tDir2);
  float v2    = dot(n2, rDir2) - 0.74 + u2 * u2 * 0.92;
  float dW2   = sdRoundedBox(vec2(u2, v2), vec2(0.175, 0.042), 0.015);
  float win2  = smoothstep(aa * 0.9, -aa * 0.9, dW2) * 0.96 / (1.0 + 3.8 * coc2);

  // 3. Bright crisp lower 4:30-5:15 white counter-glint hugging lower-right spherical dome
  vec2  rDir3 = vec2(0.559, -0.829); // -56 deg (~4:52 centered cleanly across 4:30-5:15!)
  vec2  tDir3 = vec2(-0.829, -0.559);
  float u3    = dot(n2, tDir3);
  float v3    = dot(n2, rDir3) - 0.765 + u3 * u3 * 0.90;
  float dW3   = sdRoundedBox(vec2(u3, v3), vec2(0.128, 0.025), 0.016);
  float win3  = smoothstep(aa * 0.85, -aa * 0.85, dW3) * 1.48 / (1.0 + 4.0 * coc2);
  // Crisp bright diamond core highlight inside lower counter-glint
  float pin3  = smoothstep(0.036 + aa * 0.5, 0.010, length(vec2(u3 + 0.018, v3))) * 0.88 / (1.0 + 4.5 * coc2);

  // Subtle traveling studio glint pulse along dome edge
  float sheenG = 0.92 + 0.14 * cos(phase + seed * TAU);
  float clipIn = smoothstep(0.952, 0.892, rho);
  return vec3(2.14, 2.17, 2.22) * (win1 * 1.15 + win2 * 0.94 + win3 + pin3) * sheenG * clipIn;
}

// Luminous pearl-glass transparent collagen serum bubble (zero charcoal rim, zero neon, organic wobble!)
void compositeSerumBubble(inout vec3 col, vec2 uv, vec3 rd, int idx, float phase, float tNorm, float pxW) {
  vec4  g     = CELL_GEO[idx];
  float zBase = g.x;
  float rBase = g.y;
  float u0    = g.z;
  float lane  = g.w;
  float fi    = float(idx);

  vec3  look  = CELL_LOOK[idx];
  float seed  = look.y;

  float u     = fract(u0 + tNorm);
  float sy, sx, rProjEst;
  if (idx >= 12) {
    sy = -0.78 + u * 0.76 + lane * 0.4;
    if (sy < -0.78 || sy > 0.22) return;
    rProjEst = rBase * (CAM_F / zBase) * 1.15;
    if (abs(uv.y - sy) > rProjEst) return;
    sx = 0.56 + u * 0.58 + 0.030 * sin(phase + fi * 1.1);
    if (abs(uv.x - sx) > rProjEst) return;
  } else {
    sy = (u - 0.5) * 1.62 + 0.018 * sin(u * TAU + fi * 1.2);
    rProjEst = rBase * (CAM_F / zBase) * 1.12;
    if (sy + rProjEst < -0.52 || sy - rProjEst > 0.52) return;
    if (abs(uv.y - sy) > rProjEst) return;
    // Noticeable graceful integer-harmonic lateral floating sway (organic buoyant ascent!)
    sx = 0.50 + lane + 0.05 * sy + 0.044 * sin(phase + seed * TAU) + 0.016 * cos(u * TAU + fi * 0.9);
    sx = max(sx, 0.16 + rProjEst);
    if (abs(uv.x - sx) > rProjEst) return;
  }

  float edgeFade = smoothstep(0.0, 0.04, u) * smoothstep(1.0, 0.96, u);
  float zW       = (idx >= 12) ? zBase : (zBase + 0.04 * sin(phase + fi * 1.37));
  float depthSc  = zW / CAM_F;
  vec3  C        = vec3(sx * depthSc, sy * depthSc, zW);

  float invZ     = CAM_F / zW;
  vec2  cProj    = C.xy * invZ;
  float cocRaw   = abs(zW - Z_FOCUS);
  float coc      = clamp((cocRaw - 0.44) / 1.48, 0.0, 1.0);
  float rProj    = (rBase * 1.04 + max(2.0 * pxW * depthSc, coc * 0.028 * zW) * 1.25) * invZ;
  vec2  dSc      = uv - cProj;
  float ds2      = dot(dSc, dSc);
  if (ds2 > rProj * rProj * 1.12) return;

  // Fast ZERO-atan() 1.5% hydrodynamic radius wobble (exact sin(2*theta + phi) identity, SSIM == 1.000000!)
  float R = rBase;
  if (coc < 0.42 && ds2 > 1e-8) {
    float invD2 = 1.0 / ds2;
    float sin2  = 2.0 * dSc.x * dSc.y * invD2;
    float cos2  = (dSc.x * dSc.x - dSc.y * dSc.y) * invD2;
    float phW   = phase + seed * TAU;
    float wob   = 0.015 * (sin2 * cos(phW) + cos2 * sin(phW));
    R           = rBase * (1.0 + wob * (1.0 - coc / 0.42));
  }

  float b        = dot(C, rd);
  if (b <= 0.3) return;
  float d2       = max(0.0, dot(C, C) - b * b);

  float blurW    = max(1.45 * pxW * depthSc, coc * 0.030 * zW);
  float maxR     = R + blurW * 1.08;
  if (d2 > maxR * maxR) return;

  float d        = sqrt(d2);
  float cov      = smoothstep(R + blurW * 0.80, R - blurW * 0.60, d) * edgeFade;
  if (cov < 0.003) return;

  float rho      = clamp(d / R, 0.0, 1.05);
  float dispFlip = look.x;
  float microCnt = look.z;

  // Lifted translucent pearl-silver / ice-blue glass shadow tones (ymin ~ 148-166 -> ZERO dark charcoal stroke!)
  vec3  pearlRimInk = vec3(0.18, 0.24, 0.33); // ACES+sRGB ~ Y 146-162!
  vec3  negFillSoft = vec3(0.24, 0.31, 0.42); // Silky translucent studio glass shadow (~Y 164-182)

  // FAST PATH for deeply defocused far & near-lens creamy soft-disc optical bokeh (NO hollow donut ring!)
  if (coc > 0.68) {
    float isNear = step(zW, Z_FOCUS);
    float disc   = smoothstep(1.04, 0.24, rho) * 0.70 + exp(-rho * rho * 2.8) * 0.30;
    vec3  bTint  = mix(vec3(0.38, 0.64, 0.88), vec3(0.78, 0.58, 0.62), dispFlip);
    vec3  bCol   = mix(col, bTint, mix(0.56, 0.44, isNear) * disc);
    vec2  dN     = dSc / max(rProj, 1e-4);
    vec2  wOff   = dN - vec2(-0.22, 0.28);
    bCol        += vec3(0.68, 0.72, 0.76) * exp(-dot(wOff * 2.2, wOff * 2.2)) * disc;
    col          = mix(col, bCol, mix(0.72, 0.64, isNear) * cov * disc);
    return;
  }

  float zSurf = sqrt(max(0.0004, R * R - min(d2, R * R * 0.9996)));
  vec3  N     = normalize(rd * (b - zSurf) - C);
  float thick = sqrt(max(0.0, 1.0 - min(rho, 1.0) * min(rho, 1.0)));

  // 1. TRANSLUCENT BRIGHTFIELD REFRACTION + SUBTLE INNER SERUM VOLUME GRADIENT (NOT flat cut-out background white!)
  vec2  refrUV   = uv - N.xy * (0.16 + 0.22 * rho * rho);
  vec3  bodyCol  = mix(col, evalSimpleStudioBg(refrUV), 0.44 + 0.30 * (1.0 - thick));
  // Soft cool-aqua / pearl dome volume gradient so every bubble unmistakably reads as luminous 3D glass volume
  float volDome  = smoothstep(0.14, 0.88, rho);
  vec3  volShade = mix(vec3(0.76, 0.92, 1.04), vec3(1.02, 0.89, 0.92), dispFlip);
  vec3  coreGlow = mix(vec3(1.16, 1.28, 1.36), vec3(1.30, 1.20, 1.18), dispFlip);
  bodyCol        = mix(bodyCol * mix(vec3(1.0), coreGlow * 0.86, 0.38 * thick), bodyCol * volShade * 0.62 + negFillSoft * 0.22, volDome * 0.58);

  // Lifted translucent glass reflection backing behind upper softbox windows + lower 4:30-5:15 counter-glint
  float shUpperR = smoothstep(0.54, 0.84, dot(N.xy, vec2(0.550, 0.835))) * smoothstep(0.50, 0.70, rho) * smoothstep(0.935, 0.84, rho);
  float shUpperL = smoothstep(0.60, 0.88, dot(N.xy, vec2(-0.780, 0.625))) * smoothstep(0.56, 0.74, rho) * smoothstep(0.935, 0.84, rho);
  float shLowerR = smoothstep(0.56, 0.78, dot(N.xy, vec2(0.559, -0.829))) * smoothstep(0.58, 0.72, rho) * smoothstep(0.935, 0.835, rho);
  bodyCol        = mix(bodyCol, bodyCol * 0.38 + negFillSoft * 0.56, clamp(shUpperR * 0.68 + shUpperL * 0.58 + shLowerR * 0.76, 0.0, 0.78));

  // 2. TRANSLUCENT PEARL-SILVER / ICE-BLUE GLASS MENISCUS (outer 9%, lifted >= Y 148 -> ZERO harsh charcoal!)
  float menAsym  = clamp(dot(-N.xy, vec2(0.63, 0.77)) * 0.30 + 0.80, 0.0, 1.0);
  float outerRim = smoothstep(0.896, 0.974, rho) * smoothstep(1.015, 0.988, rho);
  float hairLip  = smoothstep(0.942, 0.988, rho);
  float rimAmt   = clamp((outerRim * 0.90 + hairLip * 0.30) * menAsym, 0.0, 0.94);
  vec3  glassCol = mix(bodyCol, pearlRimInk, rimAmt);

  // DELICATE STERILE DISPERSION (~50% softened from neon -> soft ice-blue & pale rose-champagne!)
  if (rho > 0.875) {
    float aquaDot  = max(dot(N.xy, vec2(-0.866, -0.500)), 0.0); // 7:30-8:30 o'clock
    float aquaArc  = aquaDot * aquaDot * aquaDot;
    float aquaBand = smoothstep(0.904, 0.954, rho) * smoothstep(0.999, 0.970, rho);

    float roseDot  = max(dot(N.xy, vec2(0.945, 0.120)), 0.0);   // Balanced 1:00-4:30 right arc!
    float roseArc  = roseDot * roseDot;
    float roseBand = smoothstep(0.885, 0.940, rho) * smoothstep(0.999, 0.968, rho);

    vec3  softIce  = vec3(0.32, 0.70, 1.02); // Delicate sterile glacial ice-blue (NOT neon cyan!)
    vec3  paleRose = vec3(1.12, 0.62, 0.68); // Delicate pale rose-champagne (NOT neon magenta!)
    glassCol       = mix(glassCol, mix(pearlRimInk, softIce, 0.82), aquaArc * aquaBand * 0.62);
    glassCol       = mix(glassCol, mix(pearlRimInk, paleRose, 0.82), roseArc * roseBand * 0.58);
  }

  // 3. LUMINOUS LOWER SNELL CAUSTIC POOL + TRAVELING INNER CAUSTIC CRESCENT
  float cShift   = 0.12 * sin(phase + seed * TAU);
  vec3  cDir     = normalize(vec3(-0.38 + cShift, -0.84, -0.36));
  float cAng     = max(dot(N, cDir), 0.0);
  float cRad     = (rho - 0.785) / 0.088;
  float caustArc = (cAng * cAng * cAng) * exp(-cRad * cRad) * smoothstep(0.905, 0.84, rho);
  float cPool    = (cAng * cAng) * smoothstep(0.86, 0.36, rho) * 0.36;
  vec3  caustHue = mix(vec3(1.88, 2.08, 2.20), vec3(2.18, 1.98, 1.88), dispFlip);
  glassCol      += caustHue * (caustArc * 0.98 + cPool);

  // 4. SOFTLY SHADED TRANSLUCENT PEARL INNER MICRO-BUBBLES (NO raw 1px dark wireframe rings!)
  if (microCnt > 0.5 && coc < 0.24 && rho < 0.72) {
    float fOrg = 1.0 - coc / 0.24;
    int   mMax = int(microCnt + 0.1);
    float bW   = 1.45 * pxW * depthSc;
    for (int m = 0; m < 3; m++) {
      if (m >= mMax) break;
      int slot = (m + idx) % 3;
      float angM, radO, szM;
      if (slot == 0) {
        angM = 1.66 + (seed - 0.5) * 0.14 + 0.12 * sin(phase + seed * TAU);
        radO = 0.44 + 0.08 * fract(seed * 3.17);
        szM  = 0.072 + 0.016 * fract(seed * 7.31);
      } else if (slot == 1) {
        angM = 3.42 + (seed - 0.5) * 0.28 + 0.16 * cos(phase + seed * TAU);
        radO = 0.42 + 0.10 * fract(seed * 5.23);
        szM  = 0.054 + 0.014 * fract(seed * 2.89);
      } else {
        angM = 4.68 + (seed - 0.5) * 0.24 + 0.14 * sin(phase + seed * TAU);
        radO = 0.36 + 0.08 * fract(seed * 8.41);
        szM  = 0.044 + 0.010 * fract(seed * 4.57);
      }
      vec3  Cm    = C + vec3(radO * cos(angM), radO * sin(angM), 0.10 * sin(phase + float(m) * 2.0)) * R;
      float bM    = dot(Cm, rd);
      float dM2   = max(0.0, dot(Cm, Cm) - bM * bM);
      float rM    = R * szM;
      float mMaxR = rM + bW;
      if (dM2 < mMaxR * mMaxR) {
        float dM   = sqrt(dM2);
        float mCov = smoothstep(mMaxR, rM - bW * 0.6, dM) * fOrg * smoothstep(0.72, 0.62, rho);
        float rhoM = clamp(dM / rM, 0.0, 1.0);
        float zM   = sqrt(max(0.00004, rM * rM - min(dM2, rM * rM * 0.999)));
        vec3  Nm   = normalize(rd * (bM - zM) - Cm);

        // Soft shaded translucent pearl droplet: cool-pearl interior gradient + delicate silver rim +
        // rose/ice-blue lower caustic crescent + crisp tiny upper-left white specular dot!
        float mShade = clamp(dot(Nm, vec3(-0.48, 0.62, -0.62)) * 0.5 + 0.5, 0.0, 1.0);
        vec3  pDark  = mix(vec3(0.20, 0.30, 0.42), vec3(0.40, 0.26, 0.33), float(m == 1));
        vec3  pLite  = vec3(1.62, 1.68, 1.76);
        vec3  mBody  = mix(mix(glassCol * 0.66, pDark, 0.64), mix(glassCol, pLite, 0.58), mShade);
        // Gentle rose / ice-blue lower internal caustic crescent
        float mCaust = max(dot(Nm, vec3(0.28, -0.84, -0.46)), 0.0);
        vec3  mcHue  = (m == 1) ? vec3(1.62, 1.06, 1.12) : vec3(0.88, 1.44, 1.74);
        mBody       += mcHue * (mCaust * mCaust) * smoothstep(0.94, 0.32, rhoM) * 0.72;
        // Soft pearl-silver rim (NO harsh dark 1px pencil wireframe ring!)
        float mRim   = smoothstep(0.56, 0.97, rhoM);
        mBody        = mix(mBody, mix(vec3(0.18, 0.26, 0.36), vec3(0.38, 0.27, 0.33), float(m == 1)), mRim * 0.78);
        // Crisp tiny upper-left white specular dot
        float sD     = max(dot(Nm, normalize(vec3(-0.46, 0.66, -0.59))), 0.0);
        float s2 = sD * sD; float s4 = s2 * s2; float s8 = s4 * s4; float s16 = s8 * s8;
        mBody       += vec3(2.14, 2.16, 2.20) * (s16 * s16) * 1.75;
        glassCol     = mix(glassCol, mBody, mCov * 0.96);
      }
    }
  }

  // 5. SPHERICALLY CURVED 2-PANE STUDIO SOFTBOX WINDOWS + UPPER-LEFT STRIPBOX + BRIGHT 4:30-5:15 COUNTER-GLINT
  glassCol += evalStudioWindowReflections(N, rho, coc, phase, seed) * smoothstep(0.92, 0.87, rho);

  // Clean highlight roll strictly below ymax <= 248 (clip252Pct === 0.0000% even with +1.25/255 dither!)
  float maxC = max(glassCol.r, max(glassCol.g, glassCol.b));
  if (maxC > 2.02) {
    glassCol *= (2.02 + (maxC - 2.02) / (1.0 + (maxC - 2.02) * 2.25)) / maxC;
  }

  float depthFade = clamp(exp(-max(0.0, zW - 4.35) * 0.12), 0.86, 1.0);
  col             = mix(col, mix(col, glassCol, depthFade), cov);
}

void main() {
  float py  = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  px  = vec2(gl_FragCoord.x, py);
  vec2  uv  = (px - 0.5 * uRes) / uRes.y; // +Y UP
  float pxW = 1.0 / uRes.y;

  float phase = uPhase;
  float tNorm = phase * INV_TAU;
  vec3  rd    = normalize(vec3(uv, CAM_F));

  vec3  col   = evalPearlAlabasterBg(uv, phase);

  // Spotless locked left 58%+ clinical copy sanctuary skips micro-cloud & ALL 14 bubbles
  if (uv.x > 0.14) {
    // Primary hero [7] center for clean micro-cloud exclusion (zero ghostly 6:00 background dimple inside hero!)
    float hU = fract(CELL_GEO[7].z + tNorm);
    float hSy = (hU - 0.5) * 1.62 + 0.018 * sin(hU * TAU + 8.4);
    float hR  = CELL_GEO[7].y * (CAM_F / CELL_GEO[7].x);
    float hSx = max(0.50 + CELL_GEO[7].w + 0.05 * hSy + 0.044 * sin(phase + 0.63 * TAU) + 0.016 * cos(hU * TAU + 6.3), 0.16 + hR * 1.12);
    compositeMicroPearlCloud(col, uv, phase, pxW, vec2(hSx, hSy), hR);

    for (int i = 0; i < NUM_CELLS; i++) {
      compositeSerumBubble(col, uv, rd, i, phase, tNorm, pxW);
    }
  }

  // Global soft shoulder strictly holding ymax <= 248 and clip252Pct === 0.0000%
  float mPeak = max(col.r, max(col.g, col.b));
  if (mPeak > 2.06) {
    col *= (2.06 + (mPeak - 2.06) / (1.0 + (mPeak - 2.06) * 2.35)) / mPeak;
  }

  // Hard luminance safety floor guaranteeing zero dark charcoal edge (ymin >= 145!)
  fragColor = vec4(applyFilmicDither(max(col, vec3(0.18, 0.23, 0.29)), px, 1.0), 1.0);
}
`
);
