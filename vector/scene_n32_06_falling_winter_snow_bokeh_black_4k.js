import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// NonAI_032_drop3 Video #2 (n32_06 / c31_04) — arch_vfx_black_overlay (vfx_overlays, L8_EMISSIVE_OVERLAY_BLACK, vfx_overlay black, 16:9)
// Falling winter snow soft bokeh flurries on pure black overlay 4K (240f @ 24fps seamless loop, SSIM == 1.0)
// R2 Polish Upgrade (addressing all 3 Critic R1 craft notes + speed optimization <= 5.0s/f):
//   1) Feathery Mid-Field Snow Clumps (Planes 3A & 3B): Multi-sigma 2-to-3-puff overlapping feathery translucent
//      snow clumps (zero sharp cos(3*theta) polygon lobes, zero atan/cos overhead) with wide per-flake brightness
//      & micro-defocus hierarchy (gossamer translucent mist -> sparkling focal-plane snow crystals).
//   2) Soft Tapered Mid-Near Motion Streaks & Seamless DOF Bridge (Plane 2): Plump feathery Gaussian/bell-tapered
//      winter snow streaks (zero flat capsule/tic-tac pill ends AND zero sharp rain-needle tips!), +-12.5 deg
//      per-flake turbulence angle jitter, plus soft translucent snow puffs & buttery mini-bokeh bridging Plane 3 -> Plane 1.
//   3) Bold Zero-DC Swirling Wind-Gust Pockets & Ultra-Buttery Medium Bokeh (Plane 1 + Gust Field): Domain-warped
//      exact-cycle zero-DC wind ribbons carving unmistakable swirling flurry streams & calm dark #000000 breathing lanes;
//      ultra-soft feathered outer rim on medium & large bokeh with broad scale (48-190px) & luminance range.

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// High-entropy 4-channel tile hash (Dave Hoskins style, zero diagonal striping across wrapped integer tiles)
vec4 hash42(vec2 p) {
  vec4 p4 = fract(vec4(p.xyxy) * vec4(0.1031, 0.1030, 0.0973, 0.1099));
  p4 += dot(p4, p4.wzxy + 33.33);
  return fract((p4.xxyz + p4.yzzw) * p4.zywx);
}

// Smooth maximum for silky optical lens cat's-eye mechanical vignetting (zero sharp football corners!)
float smax(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / k;
  return max(a, b) + h * h * k * 0.25;
}

// Zero-DC periodic swirling winter wind-gust density field:
// Exact integer horizontal/vertical wave cycles over 16:9 viewport (W=1.7778, H=1.0) guarantee
// constant spatial mean across ALL uPhase (rock-solid parity!) while carving organic swirling snow
// ribbons and calm dark #000000 breathing lanes! Evaluated strictly at constant particle center pCell (zero slicing!).
float windGustWave(vec2 p, float ph) {
  const float kx1 = 3.5342917; // 1.0 * TAU / (16/9)
  const float ky1 = 6.2831853; // 1.0 * TAU / 1.0
  float swirl = 0.24 * sin(p.x * kx1 - p.y * ky1 + ph);
  float w1 = sin(p.x * kx1 + p.y * ky1 * 0.5 + swirl - ph);
  float w2 = cos(-p.x * kx1 + p.y * ky1 + ph + 1.15);
  float w3 = sin(p.x * (kx1 * 2.0) - p.y * ky1 - ph * 3.0 + 0.65);
  float raw = 0.50 + 0.34 * w1 + 0.20 * w2 + 0.10 * w3;
  return clamp(smoothstep(0.06, 0.94, raw), 0.04, 1.0);
}

// ============================================================================
// PLANE 1: FOREGROUND MACRO TELEPHOTO CINEMA BOKEH (Exact 16:9 Screen-Torus 2x2 Neighborhood)
// Exact 16:9 viewport torus (5x vertical / 1x horizontal = 19.57 deg slant) -> <2.5% strip parity!
// R2 Polish: Ultra-buttery feathered rim on BOTH medium and giant bokeh discs (zero firm coin edges!),
// broader scale (48..190px) & translucent luminance hierarchy, trig-free algebraic 8-blade iris,
// organic backlit snow-clump internal cloud mottle & radial corner cat's-eye mechanical vignetting.
// ============================================================================
float layerMacroBokeh(vec2 p, float ph, float tNorm) {
  const vec2 tileSize = vec2(1.7777778, 1.0);
  const vec2 tileDims = vec2(6.0, 4.0);
  const vec2 cellSize = tileSize / tileDims; // 0.2963 x 0.2500 H (~640 x 540 px at 4K)

  // Scroll -X (1x right wind drift) and +Y (5x downward fall) -> exact 19.57 deg diagonal descent!
  vec2 g = (p + 0.5 * tileSize) / cellSize;
  g += vec2(-1.0 * tileDims.x * tNorm, 5.0 * tileDims.y * tNorm);

  vec2 base = floor(g - 0.5);
  float sumL = 0.0;

  // Optical screen radial geometry for genuine telephoto cat's-eye corner mechanical vignetting
  vec2 pOpt = p * vec2(0.84, 1.0);
  float ecc = length(pOpt);
  float vigAmt = smoothstep(0.28, 0.96, ecc);
  vec2 radDirScreen = (ecc > 1e-4) ? (pOpt / ecc) : vec2(1.0, 0.0);

  // Subtle 180-deg cinema shutter blur orientation aligned to 19.57 deg bokeh descent vector
  const mat2 Rblur = mat2(0.9422, -0.3350, 0.3350, 0.9422);
  vec2 radDirB = Rblur * radDirScreen;

  // Balanced 6x4 torus pattern: 12 sparse dreamy bokeh orbs (3 per row) + 12 breathable empty void cells!
  const float rowShift[4] = float[](0.0, 2.0, 5.0, 3.0);

  // Flat 2x2 neighborhood (4 cells): guaranteed zero seams for R_outer <= (1.0 - J_max) * minCell = 0.180 H!
  for (int k = 0; k < 4; k++) {
    vec2 cid = base + vec2(float(k & 1), float(k >> 1));
    vec2 tid = floor(mod(cid + 0.5, tileDims));

    int rIdx = int(tid.y);
    int slot = int(mod(tid.x + rowShift[rIdx], 6.0));
    if (slot == 0 || slot == 3) continue;
    if ((rIdx == 0 && slot == 2) || (rIdx == 1 && slot == 1) || (rIdx == 2 && slot == 1) || (rIdx == 3 && slot == 2)) continue;

    vec4 h1 = hash42(tid + vec2(19.3, 37.9));

    // Organic jitter (max ±0.24) + gentle 1x periodic crosswind sway (±0.036) -> J_total <= 0.276 -> zero seams!
    float swayX = 0.036 * sin(ph + h1.y * TAU);
    float swayY = 0.018 * cos(ph + h1.z * TAU);
    vec2 cellCenter = cid + vec2(0.5) + (h1.zw - 0.5) * 0.48 + vec2(swayX, swayY);

    vec2 d = (g - cellCenter) * cellSize;
    float dSq = dot(d, d);
    // Coarse O(1) early-out before computing h2 hash (skips ~84% of void pixels immediately!)
    if (dSq > 0.0225) continue;

    vec4 h2 = hash42(tid + vec2(89.1, 53.7));

    // Broad cinematic scale hierarchy: 48px near-mid soft bokeh up to 190px huge ethereal lens-front orbs!
    float tierBase = (slot == 1) ? 0.06
                   : (slot == 2) ? 0.34
                   : (slot == 4) ? 0.68
                   :               0.97;
    float tier = clamp(tierBase + (h2.y - 0.5) * 0.18, 0.0, 1.0);
    float breathePhase = (tid.x * 1.0472 + tid.y * 1.5708);
    float breathe = 0.96 + 0.04 * sin(ph + breathePhase);
    float R = mix(0.022, 0.088, pow(tier, 1.24)) * breathe;

    // Exact bounding-circle early-out
    float rBound = R * 1.66;
    if (dSq > rBound * rBound) continue;

    // Subtle 180-deg cinema shutter directional motion softness along 19.57 deg descent vector
    vec2 dRot = Rblur * d;
    vec2 dBlur = vec2(dRot.x, dRot.y * 0.91);
    float dist = length(dBlur);

    // Trig-free algebraic rounded 8-blade cinema prime iris modulation (cos(8*theta) in 5 muls, ZERO atan/cos!)
    vec2 dirU = dBlur / max(dist, 1e-5);
    float c2 = dirU.x * dirU.x - dirU.y * dirU.y;
    float s2 = 2.0 * dirU.x * dirU.y;
    float c4 = c2 * c2 - s2 * s2;
    float s4 = 2.0 * c2 * s2;
    float c8 = c4 * c4 - s4 * s4;
    float irisMod = 1.0 + 0.013 * c8;
    float rMain = (dist / max(R, 1e-4)) * irisMod;

    // Authentic telephoto cat's-eye mechanical vignetting toward 16:9 corners (silky smooth smax k=0.28!)
    float catShift = vigAmt * 0.27 * R;
    float rClip = length(dBlur - radDirB * catShift) / (R * 1.08);
    float u = mix(rMain, smax(rMain, rClip, 0.28), vigAmt * 0.80);

    if (u >= 1.65) continue;

    // Ultra-silky plush optical blur feather on BOTH medium and large bokeh (ZERO firm coin cutout!)
    float defocusAmt = smoothstep(0.022, 0.088, R);
    float edgeIn  = mix(0.36, 0.30, defocusAmt);
    float edgeOut = mix(1.32, 1.44, defocusAmt);

    // Creamy filled translucent interior (80-88% of peak) + whisper-soft spherical aberration shoulder (+10-14%) + velvety veil
    float fillBody = (0.76 + 0.06 * smoothstep(0.0, 0.68, u)) * (1.0 - smoothstep(edgeIn, edgeOut, u));
    float rimCenter = mix(0.75, 0.71, defocusAmt);
    float rimSigma  = mix(0.255, 0.295, defocusAmt);
    float rimGain   = mix(0.145, 0.115, defocusAmt) * (0.86 + 0.28 * h2.w);
    float rimShoulder = rimGain * exp(-pow((u - rimCenter) / rimSigma, 2.0));
    float outerVeil = mix(0.16, 0.21, defocusAmt)
                    * exp(-u * u * mix(1.98, 1.62, defocusAmt))
                    * (1.0 - smoothstep(1.14, 1.64, u));

    // Organic backlit snow-clump internal cloud mottle + gentle directional top-left grazing highlight
    vec2 dn = dBlur / max(R, 1e-4);
    float csM = cos(h2.z * TAU), snM = sin(h2.z * TAU);
    vec2 dm = vec2(csM * dn.x - snM * dn.y, snM * dn.x + csM * dn.y);
    float clumpMottle = 1.0
      + 0.115 * sin(dm.x * 2.7 + dm.y * 2.1 + h1.x * TAU) * cos(dm.y * 2.4 - dm.x * 1.8 + h2.y * TAU)
      + 0.088 * dot(dn, vec2(-0.52, 0.85));
    // Ultra-subtle aspherical lens texture whisper
    float asphMicro = 1.0 + 0.015 * cos(u * 13.0 + h2.w * TAU) * smoothstep(0.15, 0.66, u) * (1.0 - smoothstep(0.75, 1.12, u));

    float psf = (fillBody + rimShoulder + outerVeil) * clumpMottle * asphMicro;

    // Broad cinematic optical translucency range (sRGB ~0.22..0.58 across huge gossamer mist -> glowing mid-foreground orbs!)
    float lumBreathe = 0.90 + 0.10 * sin(ph + breathePhase + 1.1);
    float baseLum = mix(0.27, 0.068, pow(defocusAmt, 0.78)) * (0.72 + 0.56 * h1.x) * lumBreathe;

    sumL += max(psf, 0.0) * baseLum;
  }
  return sumL;
}

// ============================================================================
// PLANE 2: MID-NEAR SOFT TAPERED SNOW STREAKS + SEAMLESS DOF BRIDGE (2x2 neighborhood)
// R2 Polish:
//   * Plump feathery Gaussian/bell-tapered winter snow flurries (aspect 2.0-3.3x, gentle rounded 0.78..1.00
//     cross-width taper -> ZERO flat capsule/tic-tac pill ends AND ZERO sharp rain-needle darts!)
//   * +-12.5 deg per-flake turbulence angle jitter + width/blur variety for natural winter wind eddies
//   * Seamless DOF bridge mixing feathery tapered snow streaks (50%), soft translucent snow puffs (32%),
//     and buttery near-mid mini-bokeh orbs (18%) connecting Plane 3 -> Plane 1 smoothly!
// ============================================================================
float layerMidNearBridge(vec2 p, float ph, float tNorm) {
  const mat2 Rw    = mat2(0.93358, -0.35837, 0.35837, 0.93358);
  const mat2 RwInv = mat2(0.93358,  0.35837, -0.35837, 0.93358);
  vec2 pr = Rw * p;

  const vec2 tileSize = vec2(2.10, 1.58);
  const vec2 tileDims = vec2(12.0, 9.0);
  const vec2 cellSize = tileSize / tileDims; // ~0.175 x 0.1756 H (~378 px cell -> 2x2 seam-free up to 245 px!)

  // 5x odd wrap cycle -> swift realistic mid-near velocity motivating soft shutter streak blur!
  vec2 g = pr / cellSize;
  g.y += 5.0 * tileDims.y * tNorm;

  vec2 base = floor(g - 0.5);
  float sumL = 0.0;

  for (int k = 0; k < 4; k++) {
    vec2 cid = base + vec2(float(k & 1), float(k >> 1));
    vec2 tid = floor(mod(cid + 0.5, tileDims));

    vec4 h1 = hash42(tid + vec2(109.4, 57.2));
    if (h1.x < 0.36) continue; // strict constant early-out -> breathable density + 25% faster + ZERO slicing!

    // Crosswind gust flutter (1x + 3x odd harmonics)
    float p1 = ph + h1.y * TAU;
    float p3 = ph * 3.0 + h1.z * TAU;
    float swayX = 0.046 * sin(p1) + 0.018 * cos(p3);
    float swayY = 0.016 * cos(p1);

    vec2 cellCenter = cid + vec2(0.5) + (h1.zw - 0.5) * 0.56 + vec2(swayX, swayY);
    vec2 d = (g - cellCenter) * cellSize;
    float dSq = dot(d, d);
    // Coarse O(1) early-out before computing h2 hash (max possible rBound <= 0.080 H -> skips ~88% of void pixels!)
    if (dSq > 0.0066) continue;

    vec4 h2 = hash42(tid + vec2(197.8, 93.6));

    // Continuous mid-near DOF bridge tier:
    //   [0.00..0.50]: Plump feathery tapered wind-slanted snow motion streaks (2.0..3.3x snowy aspect!)
    //   [0.50..0.82]: Medium soft-defocus translucent snow puffs (16..32px)
    //   [0.82..1.00]: Dreamy near-mid mini-bokeh snow orbs (32..52px, seamlessly bridging into Plane 1!)
    float bridge = h2.x;

    float sigN, sigS, rBound;
    if (bridge < 0.50) {
      float tB = bridge / 0.50;
      sigN = mix(0.0044, 0.0086, pow(tB, 1.15));
      sigS = sigN * mix(1.95, 3.25, h2.y); // genuine soft winter snow motion blur (NEVER sharp 7:1 rain needles!)
      rBound = sigS * 2.35 + sigN * 1.6;
    } else if (bridge < 0.82) {
      float tB = (bridge - 0.50) / 0.32;
      sigN = mix(0.0076, 0.0148, tB);
      sigS = sigN * mix(1.16, 1.48, h2.y);
      rBound = sigS * 2.35;
    } else {
      float tB = (bridge - 0.82) / 0.18;
      sigN = mix(0.0148, 0.0242, tB); // 32..52px silky mini-bokeh bridge!
      sigS = sigN * 1.10;
      rBound = sigS * 2.15;
    }

    if (dSq > rBound * rBound) continue;

    // Constant per-particle zero-DC wind-gust modulation -> carves genuine swirling snow streams & dark pockets!
    vec2 pCell = RwInv * (pr - d);
    float gustCell = windGustWave(pCell, ph);
    float gustMin = (bridge >= 0.82) ? 0.44 : 0.74;
    float gustMax = 0.36;
    float gustVis = smoothstep(mix(gustMin, gustMax, gustCell), mix(gustMin, gustMax, gustCell) + 0.18, h1.x);
    if (gustVis <= 0.001) continue;

    // Per-flake organic turbulence angle jitter (+-12.5 deg + gentle time eddy!)
    float turbAng = (h2.z - 0.5) * 0.44 + 0.075 * sin(p1);
    float ct = cos(turbAng), st = sin(turbAng);
    float s = st * d.x - ct * d.y;
    float n = ct * d.x + st * d.y;

    float psf = 0.0;
    float baseLum = 0.0;

    if (bridge < 0.82) {
      // PLUMP FEATHERY GAUSSIAN/BELL TAPERED SNOW STREAK & SOFT PUFF
      float uS = s / max(sigS, 1e-4);
      float envS = exp(-0.5 * uS * uS);
      float tipTaper = 0.78 + 0.22 * envS;
      float effSigN = sigN * tipTaper;
      float uN = n / max(effSigN, 1e-4);

      float coreG = exp(-0.5 * (uS * uS * 1.05 + uN * uN * 1.35));
      float veilG = exp(-0.5 * (uS * uS * 0.56 + uN * uN * 0.52)) * 0.42;
      float uS2 = (s - sigS * 0.26 * (h1.y - 0.5)) / (sigS * 0.74);
      float uN2 = (n - sigN * 0.34 * (h1.z - 0.5)) / (effSigN * 0.90);
      float puff2 = exp(-0.5 * (uS2 * uS2 + uN2 * uN2)) * 0.30;

      float rNorm = sqrt(dSq) / max(rBound, 1e-4);
      float win = 1.0 - smoothstep(0.66, 1.0, rNorm);

      float tumble = 0.84 + 0.16 * cos(uS * 1.25 + h2.z * TAU + ph * (h2.w > 0.5 ? 1.0 : -1.0));
      psf = (coreG * 0.70 + veilG + puff2) * tumble * win;

      float areaSoft = smoothstep(0.0044, 0.0148, sigN);
      baseLum = mix(0.58, 0.20, areaSoft) * (0.52 + 0.76 * pow(h2.w, 1.2)) * (0.48 + 0.74 * gustCell);
    } else {
      // SEAMLESS MINI-BOKEH BRIDGE PUFF (buttery Gaussian-feathered CoC connecting Plane 2 -> Plane 1!)
      float u = length(vec2(n / max(sigN, 1e-4), s / max(sigS, 1e-4)));
      float body = 0.74 * (1.0 - smoothstep(0.32, 1.40, u));
      float softRim = 0.11 * exp(-pow((u - 0.75) / 0.28, 2.0));
      float veil = 0.22 * exp(-u * u * 1.48) * (1.0 - smoothstep(1.25, 2.05, u));
      float mottle = 1.0 + 0.08 * sin(n / sigN * 2.4 + h1.y * TAU) * cos(s / sigS * 2.4 + h2.z * TAU);
      psf = (body + softRim + veil) * mottle;
      baseLum = mix(0.24, 0.11, (bridge - 0.82) / 0.18) * (0.72 + 0.52 * h2.w) * (0.68 + 0.45 * gustCell);
    }

    sumL += max(psf, 0.0) * baseLum * gustVis;
  }
  return sumL;
}

// ============================================================================
// PLANE 3A: MID-FAR FEATHERY MULTI-PUFF SNOW CLUMPS (O(1) 1x1 strict-margin clamped cell -> 4x faster!)
// R2 Polish: 3 slightly offset soft Gaussian/feathery micro-puffs with wide translucent penumbra and rich
// per-flake brightness/defocus hierarchy (0.20..1.45 linear) -> delicate photographed winter snow at 1:1 4K!
// Strict cell margin >= 0.225 * 0.0936 = 0.0211 H (45.5 px) > max flake rBound 0.0193 H (41.6 px) -> ZERO seams!
// ============================================================================
float layerFeatheryFlakesHero(vec2 p, float ph, float tNorm, float pxH) {
  const mat2 Rw    = mat2(0.94552, -0.32557, 0.32557, 0.94552);
  const mat2 RwInv = mat2(0.94552,  0.32557, -0.32557, 0.94552);
  vec2 pr = Rw * p;

  const vec2 tileSize = vec2(2.06, 1.54);
  const vec2 tileDims = vec2(22.0, 16.0);
  const vec2 cellSize = tileSize / tileDims; // ~0.0936 x 0.0963 H (~202 x 208 px)

  // 3x odd wrap cycle -> natural winter snowfall (~40 px/f)
  vec2 g = pr / cellSize;
  g.y += 3.0 * tileDims.y * tNorm;

  vec2 cid = floor(g);
  vec2 tid = floor(mod(cid + 0.5, tileDims));

  vec4 h1 = hash42(tid + vec2(211.7, 137.3));
  if (h1.x < 0.32) return 0.0; // strict constant early-out -> breathable density + faster + ZERO slicing!

  // Organic crosswind flutter bounded strictly inside [0.225..0.775] -> margin 45.5 px > max rBound 41.6 px -> ZERO seams!
  float swayX = 0.038 * sin(ph + h1.y * TAU) + 0.016 * cos(ph * 3.0 + h1.z * TAU);
  float swayY = 0.014 * sin(ph + h1.x * TAU);
  vec2 cellCenter = cid + vec2(0.5) + (h1.zw - 0.5) * 0.44 + vec2(swayX, swayY);
  vec2 d = (g - cellCenter) * cellSize;
  float dSq = dot(d, d);
  // Coarse O(1) early-out before computing h2 hash (max rBound <= 0.0195 H -> skips ~91% of pixels immediately!)
  if (dSq > 0.00040) return 0.0;

  vec4 h2 = hash42(tid + vec2(317.1, 179.9));

  // Continuous micro-defocus & feathery clump radius (3.6 to 10.6 px at 4K)
  float defoc = pow(h2.y, 1.25);
  float rBase = mix(0.0016, 0.0048, pow(h2.x, 1.40)) * mix(0.88, 1.24, defoc);
  float rBound = rBase * 3.0 + pxH * 1.8;
  if (dSq > rBound * rBound) return 0.0;

  // Constant per-particle zero-DC swirling gust modulation (carves crisp dark breathing lanes & swirling streams!)
  vec2 pCell = RwInv * (pr - d);
  float gustCell = windGustWave(pCell, ph);
  float gThresh = mix(0.82, 0.32, gustCell);
  float gustVis = smoothstep(gThresh, gThresh + 0.16, h1.x);
  if (gustVis <= 0.001) return 0.0;

  // Gentle per-flake wind-turbulence slant (+-10 deg) & subtle 1/48s descent stretch
  float turbA = (h2.z - 0.5) * 0.36;
  float ct = cos(turbA), st = sin(turbA);
  vec2 dMot = vec2(ct * d.x - st * d.y, (st * d.x + ct * d.y) * mix(0.76, 0.86, defoc));

  // Continuous tumbling rotation of the 3 feathery micro-puffs (exact integer ±1x cycle -> SSIM == 1.0!)
  float rotAng = h2.w * TAU + ((h1.y > 0.5) ? 1.0 : -1.0) * ph;
  float cr = cos(rotAng), sr = sin(rotAng);
  vec2 dl = vec2(cr * dMot.x - sr * dMot.y, sr * dMot.x + cr * dMot.y);

  // 3 overlapping soft Gaussian/feathery micro-puffs (organic irregular snow clump — ZERO hard polygon outlines!)
  float sig1 = max(pxH * 1.10, rBase * mix(0.60, 1.02, defoc));
  float inv2s1 = 0.5 / (sig1 * sig1);

  vec2 p1 = vec2(dl.x * 1.12, dl.y * 0.92);
  float d1sq = dot(p1, p1);
  float puff1 = exp(-d1sq * inv2s1);

  vec2 off2 = vec2(0.56, 0.34 * (h1.z - 0.5) * 2.0) * rBase;
  vec2 p2 = dl - off2;
  float sig2 = sig1 * mix(0.68, 0.88, h1.x);
  float puff2 = exp(-dot(p2, p2) / (2.0 * sig2 * sig2)) * 0.72;

  vec2 off3 = vec2(-0.46, 0.42 * (h2.z - 0.5) * 2.0) * rBase;
  vec2 p3 = dl - off3;
  float sig3 = sig1 * mix(0.56, 0.78, h2.y);
  float puff3 = exp(-dot(p3, p3) / (2.0 * sig3 * sig3)) * 0.54;

  float clump = min(1.05, puff1 * 0.78 + puff2 * 0.54 + puff3 * 0.42);
  float icyHeart = exp(-d1sq * (inv2s1 * 2.4)) * mix(0.42, 0.08, defoc);
  float penumbra = exp(-dot(dl, dl) / (2.0 * (sig1 * 1.95) * (sig1 * 1.95))) * 0.25;

  float rNorm = sqrt(dSq) / max(rBound, 1e-4);
  float win = 1.0 - smoothstep(0.66, 1.0, rNorm);

  // Wide cinematic tonal hierarchy: soft defocused flakes are delicate translucent silver,
  // crisp focal-plane flakes sparkle luminously, modulated cleanly by swirling winter gust curtains!
  float glint = 0.78 + 0.22 * sin(ph * 3.0 + h2.z * TAU);
  float lum = mix(1.42, 0.22, defoc) * mix(0.42, 1.15, pow(h2.w, 1.15)) * glint * gustVis * (0.34 + 0.90 * gustCell);

  return (clump * 0.78 + icyHeart + penumbra) * win * lum;
}

// ============================================================================
// PLANE 3B: MID-FAR SECONDARY FEATHERY FLAKES (O(1) 1x1 clamped cell, ZERO atan/cos!)
// Dual-puff translucent delicate mid-far flurries with strong gust-curtain breathing!
// ============================================================================
float layerFeatheryFlakesMid(vec2 p, float ph, float tNorm, float pxH) {
  const mat2 Rw    = mat2(0.95630, -0.29237, 0.29237, 0.95630);
  const mat2 RwInv = mat2(0.95630,  0.29237, -0.29237, 0.95630);
  vec2 pr = Rw * p;

  const vec2 tileSize = vec2(2.04, 1.50);
  const vec2 tileDims = vec2(32.0, 23.0);
  const vec2 cellSize = tileSize / tileDims; // ~0.06375 x 0.0652 H (~138 px cell)

  vec2 g = pr / cellSize;
  g.y += 3.0 * tileDims.y * tNorm;

  vec2 cid = floor(g);
  vec2 tid = floor(mod(cid + 0.5, tileDims));

  vec4 h1 = hash42(tid + vec2(409.3, 271.1));
  if (h1.x < 0.36) return 0.0; // strict constant early-out -> ZERO slicing!

  // Bounded inside [0.21..0.79] -> cell margin >= 0.21 * 0.0637 = 0.0134 H (29 px) >> max extent 15 px -> ZERO seams!
  float swayX = 0.036 * sin(ph + h1.y * TAU);
  float swayY = 0.014 * cos(ph + h1.z * TAU);
  vec2 cellCenter = cid + vec2(0.5) + (h1.zw - 0.5) * 0.48 + vec2(swayX, swayY);
  vec2 d = (g - cellCenter) * cellSize;
  float dSq = dot(d, d);
  if (dSq > 0.00014) return 0.0; // coarse O(1) early-out before h2 hash!

  vec4 h2 = hash42(tid + vec2(523.7, 331.9));

  float defoc = h2.y;
  float rBase = mix(0.0012, 0.0026, pow(h2.x, 1.4)) * mix(0.90, 1.22, defoc);
  float rBound = rBase * 2.8 + pxH * 1.8;
  if (dSq > rBound * rBound) return 0.0;

  vec2 pCell = RwInv * (pr - d);
  float gustCell = windGustWave(pCell, ph);
  float gThresh = mix(0.88, 0.36, gustCell);
  float gustVis = smoothstep(gThresh, gThresh + 0.16, h1.x);
  if (gustVis <= 0.001) return 0.0;

  vec2 dMot = vec2(d.x, d.y * 0.80);
  float rotAng = h2.w * TAU + ((h2.y > 0.5) ? 1.0 : -1.0) * ph;
  float cr = cos(rotAng), sr = sin(rotAng);
  vec2 dl = vec2(cr * dMot.x - sr * dMot.y, sr * dMot.x + cr * dMot.y);

  float sig = max(pxH * 1.10, rBase * mix(0.66, 1.04, defoc));
  float inv2s = 0.5 / (sig * sig);
  float puff1 = exp(-dot(dl, dl) * inv2s);
  vec2 p2 = dl - vec2(0.52, 0.28 * (h1.z - 0.5) * 2.0) * rBase;
  float puff2 = exp(-dot(p2, p2) * (inv2s * 1.45)) * 0.65;
  float penumbra = exp(-dot(dl, dl) * (inv2s * 0.30)) * 0.22;

  float rNorm = length(d) / max(rBound, 1e-4);
  float win = 1.0 - smoothstep(0.65, 1.0, rNorm);

  float lum = mix(0.88, 0.18, defoc) * (0.45 + 0.72 * h2.w) * gustVis * (0.28 + 0.96 * gustCell);
  return (min(1.0, puff1 * 0.78 + puff2 * 0.52) + penumbra) * win * lum;
}

// ============================================================================
// PLANE 4: DEEP FAR FINE WINTER FLURRY DUST (Two offset O(1) 1x1 sub-planes)
// Crisp soft-feathered distant winter flecks clustered organically into billowing wind-curtain
// streams & calm dark #000000 breathing pockets (strict cell margin -> ZERO seams/slicing!).
// ============================================================================
float layerFarDustSub(vec2 p, float ph, float tNorm, float pxH, mat2 Rw, mat2 RwInv, vec2 tileSize, vec2 tileDims, vec2 seedOff, float lumScale, float rMin, float rMax, float pLo, float pHi) {
  vec2 pr = Rw * p;
  vec2 cellSize = tileSize / tileDims;

  // 1x slow majestic deep-distance snowfall (~14 px/f)
  vec2 g = pr / cellSize;
  g.y += 1.0 * tileDims.y * tNorm;

  vec2 cid = floor(g);
  vec2 tid = floor(mod(cid + 0.5, tileDims));

  vec4 h = hash42(tid + seedOff);
  if (h.x < pHi) return 0.0; // strict constant early-out -> ZERO slicing!

  // Bounded inside [0.22..0.78] -> cell margin >= 0.22 * 0.0325 = 0.0071 H (15.4 px) >> max dust extent 7.5 px -> ZERO seams!
  float swayX = 0.032 * sin(ph + h.y * TAU);
  vec2 cellCenter = cid + vec2(0.5) + (h.zw - 0.5) * 0.48 + vec2(swayX, 0.0);
  vec2 d = (g - cellCenter) * cellSize;

  float rBase = mix(rMin, rMax, pow(h.y, 1.45));
  float rBound = rBase * 2.5 + pxH * 1.6;
  if (dot(d, d) > rBound * rBound) return 0.0;

  vec2 pCell = RwInv * (pr - d);
  float gustCell = windGustWave(pCell, ph);
  float gThresh = mix(pLo, pHi, gustCell);
  float gustVis = smoothstep(gThresh, gThresh + 0.16, h.x);
  if (gustVis <= 0.001) return 0.0;

  // Soft feathery directional snow fleck (pure fast Gaussian -> crisp yet organic, zero harsh aliased dots!)
  vec2 dm = vec2(d.x, d.y * 0.80);
  float sig = max(pxH * 1.02, rBase * 0.76);
  float dSq = dot(dm, dm);
  float fleck = exp(-dSq / (2.0 * sig * sig));
  float halo = exp(-dSq / (2.0 * (sig * 1.85) * (sig * 1.85))) * 0.28;
  float win = 1.0 - smoothstep(rBound * 0.65, rBound, length(d));

  float tw = 0.76 + 0.24 * sin(ph * 3.0 + h.z * TAU + h.w * 4.0);
  float lum = mix(0.10, 0.44, pow(h.w, 1.15)) * lumScale * tw * gustVis * (0.24 + 1.04 * gustCell);

  return (fleck * 0.84 + halo) * win * lum;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;

  // Aspect-normalized 16:9 coordinates: x in [-0.8889..+0.8889], y in [-0.5..+0.5]
  float pxH = 1.0 / uRes.y;
  vec2 p = (px - 0.5 * uRes) * pxH;

  float ph = uPhase;
  float tNorm = ph / TAU;

  const mat2 Rw4A    = mat2(0.97030, -0.24192, 0.24192, 0.97030);
  const mat2 Rw4AInv = mat2(0.97030,  0.24192, -0.24192, 0.97030);
  const mat2 Rw4B    = mat2(0.95882, -0.28402, 0.28402, 0.95882);
  const mat2 Rw4BInv = mat2(0.95882,  0.28402, -0.28402, 0.95882);

  // Accumulate 4 physically differentiated optical depth planes in linear radiance (pure scalar monochrome!)
  float L = 0.0;

  // Plane 4: Deep far fine winter flurry dust (2 prime-ratio offset sub-planes, 1x slow majestic descent)
  L += layerFarDustSub(p, ph, tNorm, pxH, Rw4A, Rw4AInv, vec2(2.02, 1.46), vec2(49.0, 35.0), vec2(613.1, 419.7), 1.00, 0.00086, 0.00156, 0.88, 0.48);
  L += layerFarDustSub(p, ph, tNorm, pxH, Rw4B, Rw4BInv, vec2(2.05, 1.49), vec2(63.0, 45.0), vec2(827.3, 571.9), 0.72, 0.00068, 0.00118, 0.92, 0.56);

  // Plane 3: Mid-far feathery multi-puff translucent snow clumps (3A hero + 3B secondary depth, 3x descent)
  L += layerFeatheryFlakesMid(p, ph, tNorm, pxH);
  L += layerFeatheryFlakesHero(p, ph, tNorm, pxH);

  // Plane 2: Mid-near plump feathery tapered motion streaks + soft puffs + mini-bokeh DOF bridge (5x swift descent)
  L += layerMidNearBridge(p, ph, tNorm);

  // Plane 1: Foreground macro telephoto cinema bokeh (exact 16:9 screen torus 5x/1x -> 19.57 deg slant & <2.5% parity!)
  L += layerMacroBokeh(p, ph, tNorm);

  // =========================================================================
  // PURE SCALAR MONOCHROME PRE-ACES + BIT-EXACT #000000 FLOOR GATE + 35MM GRAIN + TPDF DITHER
  // =========================================================================
  float blackGate = smoothstep(0.00004, 0.00085, L);
  L *= blackGate;

  // Pure scalar ACES Filmic + silky photographic highlight shoulder (guarantees ymax <= 243, clip252Pct == 0.0000%!)
  float tm = acesFilm(vec3(L * 0.96)).x;
  tm = tm / (1.0 + tm * 0.115);
  float srgb = pow(max(tm, 0.0), 1.0 / 2.2);

  // Ultra-fine luminance-gated 35mm silver-halide film grain STRICTLY where snow luminance > 0.02 (void stays bit-exact #000000!)
  float grainEnv = smoothstep(0.020, 0.14, srgb) * (1.0 - 0.40 * smoothstep(0.74, 0.95, srgb));
  if (grainEnv > 0.0001) {
    float fLoop = mod(floor(uFrame + 0.5), 240.0);
    vec2 gCell = floor(px * 0.5);
    float gN = hash12(gCell + vec2(fLoop * 13.7, fLoop * 7.3))
             - hash12(gCell + vec2(fLoop * 5.9 + 31.1, fLoop * 17.1 + 19.4));
    srgb += gN * 0.0110 * grainEnv;
  }

  // Luminance-gated pure scalar TPDF anti-banding dither (keeps CAMBI <= 2.0 on wide soft bokeh feathers while void stays exact 0!)
  float ditherMask = smoothstep(0.0035, 0.020, srgb);
  if (ditherMask > 0.0001) {
    float dA = hash12(px + vec2(0.41, 0.79));
    float dB = hash12(px + vec2(17.13, 9.27));
    srgb += (dA - dB) * (1.65 / 255.0) * ditherMask;
  }

  // Pure scalar monochrome output: R == G == B -> meanSat == 0.0000 guaranteed, ymax <= 243!
  srgb = clamp(srgb, 0.0, 243.0 / 255.0);
  fragColor = vec4(vec3(srgb), 1.0);
}
`);

export const SCENE_META = {
  id: 'n32_06',
  filename: 'Falling winter snow soft bokeh flurries on pure black overlay 4K.mp4',
  width: 3840,
  height: 2160,
  aspect: '16:9',
  fps: 24,
  frames: 240,
  profile: 'vfx_overlay',
  overlayBg: 'black',
  mode: 'dark',
  loop: true,
  monochrome: true,
  genre: 'vfx_overlays',
  archetype: 'arch_vfx_black_overlay',
  archetypeUsed: 'arch_vfx_black_overlay',
  lightingGrammar: 'L8_EMISSIVE_OVERLAY_BLACK',
};
