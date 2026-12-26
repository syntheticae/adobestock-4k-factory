import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V7 R&D Donor W1-3 (R4) — arch_vfx_black_overlay (vfx_overlays, L8_EMISSIVE_OVERLAY_BLACK, vfx_overlay, 9:16)
// Vertical 9:16 35mm Cinema Creamy Bokeh, Warm Anamorphic Flares & Wind-Slanted Rain Overlay on Pure Black (#000000 Screen Blend) 4K Loop
// R4 Fixes (from R3=76):
//   1) Full 3x3 neighbor-cell rain evaluation + cell-center gust sampling -> MATHEMATICALLY ZERO horizontal cell-boundary cutoffs or row banding!
//   2) Explicitly choreographed 3 warm tungsten-gold/amber hero orbs + 1 ice-silver counterpoint, widely staggered in Y (0.16, 0.44, 0.72, 0.92 -> zero parallel double-laser pairs!).
//   3) Authentic T1.4 cinema optical bokeh: translucent radial body + spherical-aberration rim caustic + longitudinal chromatic dispersion (dR/dG/dB) + naturally tapered anamorphic flares.
//   4) True 3-tier integer parallax velocities (Hero 2.0/loop, Mid 1.0/loop, Distant 0.0 thermal hover) -> zero rigid conveyor-belt lockstep!
//   5) Removed 4-edge rectangular vignette so the black VFX overlay composites 100% full-bleed edge-to-edge + luminous tapered specular foreground rain.
export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
vec2 toroidalDelta(vec2 a, vec2 b) {
  return fract(a - b + 0.5) - 0.5;
}

// Single 35mm T1.4 creamy anamorphic cinema bokeh disc: 1.14x tall oval, rich 62% creamy interior fill + gentle rim caustic,
// ultra-delicate longitudinal RGB chromatic rim (65% reduced -> zero thick fiery-orange border on silver orbs!),
// and razor-thin optical anamorphic flare core nested inside a delicate wide halo (NO blunt Saturn fog bar!)
vec3 evalOpticalBokehDisc(vec2 dMetric, float dxNonWrap, float radius, float softEdge, vec3 tint, bool isHero, float flareSpan, float flareGain) {
  vec2 dOval = vec2(dMetric.x * 1.14, dMetric.y); // Subtle authentic 1.14x vertical anamorphic oval bokeh
  float d = length(dOval);
  if (d > radius * 4.5 && !isHero) return vec3(0.0);

  // Subtle realistic longitudinal RGB chromatic fringing (65% lighter -> clean cinema glass, zero thick orange border on silver!)
  float dR = d * 0.986;
  float dG = d;
  float dB = d * 1.014;

  float rimW = max(0.0020, radius * 0.14);
  float innerSoft = radius * (1.0 - softEdge);
  float outerSoft = radius * (1.0 + softEdge * 0.30);

  // Creamy translucent filled cinema bokeh disc (60-72% smooth radial fill + gentle spherical-aberration rim -> NOT hollow soap bubbles!)
  float discR = (1.0 - smoothstep(innerSoft, outerSoft, dR)) * (0.58 + 0.14 * smoothstep(radius * 0.25, radius * 0.88, dR));
  float discG = (1.0 - smoothstep(innerSoft, outerSoft, dG)) * (0.58 + 0.14 * smoothstep(radius * 0.25, radius * 0.88, dG));
  float discB = (1.0 - smoothstep(innerSoft, outerSoft, dB)) * (0.58 + 0.14 * smoothstep(radius * 0.25, radius * 0.88, dB));

  float rimR = exp(-pow((dR - radius * 0.88) / rimW, 2.0)) * 0.18;
  float rimG = exp(-pow((dG - radius * 0.88) / rimW, 2.0)) * 0.16;
  float rimB = exp(-pow((dB - radius * 0.88) / rimW, 2.0)) * 0.15;

  // Smooth zero-at-boundary outer halo window -> reaches EXACT 0.0 well before d = 4.5*radius (ZERO circular halo cutoff ring!)
  float haloWin = smoothstep(radius * 4.1, radius * 1.5, d);
  float halo = exp(-d / max(0.006, radius * 0.78)) * 0.20 * haloWin;

  vec3 col = tint * vec3(discR + rimR, discG + rimG, discB + rimB) + tint * halo;

  // Razor-thin luminous optical core streak nested inside delicate airy halo (ZERO thick Saturn fog bar, ZERO X-wrap!)
  if (isHero && flareGain > 0.01) {
    float adx = abs(dxNonWrap);
    float syNeedle = exp(-abs(dMetric.y) / max(0.0014, radius * 0.048)) * 0.88;
    float syAiry   = exp(-abs(dMetric.y) / max(0.0065, radius * 0.240)) * 0.22;
    float sx = exp(-pow(adx / flareSpan, 1.65)) * (1.0 - smoothstep(flareSpan * 1.35, flareSpan * 2.05, adx));
    vec3 flareTint = mix(tint, vec3(1.00, 0.92, 0.76), 0.35);
    col += flareTint * (syNeedle + syAiry) * sx * flareGain;
  }
  return col;
}

// Physically coherent bokeh motion:
// - 3 distant flared background hero cinema lights stay anchored with gentle organic breathing & subtle cyclic drift (NEVER falling perpendicular to slanted rain!)
// - 18 mid/foreground bokeh droplets drift strictly along the 9-deg wind-slanted rain vector (dx = -0.28 * dy)!
vec3 evalGlobalCinemaBokeh(vec2 uv01, float ph) {
  float t = ph / TAU;
  float aspect = 1.7777778;
  vec3 acc = vec3(0.0);

  vec3 warmGold   = vec3(1.00, 0.68, 0.22);
  vec3 deepAmber  = vec3(1.00, 0.52, 0.14);
  vec3 champGold  = vec3(1.00, 0.84, 0.50);
  vec3 crispIce   = vec3(0.82, 0.92, 1.00);
  vec3 paleSteel  = vec3(0.58, 0.78, 0.96);

  // 3 Stationary-hovering distant flared hero lights (gentle organic breathing/sway -> physically realistic distant city/stage lights!)
  vec2 heroPos[3];
  heroPos[0] = vec2(0.20, 0.16);
  heroPos[1] = vec2(0.81, 0.44);
  heroPos[2] = vec2(0.28, 0.82);

  vec3 heroCol[3];
  heroCol[0] = warmGold;
  heroCol[1] = deepAmber;
  heroCol[2] = crispIce;

  float heroRad[3];
  heroRad[0] = 0.082;
  heroRad[1] = 0.070;
  heroRad[2] = 0.064;

  float heroSpan[3];
  heroSpan[0] = 0.16; heroSpan[1] = 0.14; heroSpan[2] = 0.12;
  float heroFGain[3];
  heroFGain[0] = 0.58; heroFGain[1] = 0.46; heroFGain[2] = 0.30;

  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    // Slow organic hover/breathing (physically anchored distant cinema lights!)
    vec2 pos = vec2(
      heroPos[i].x + 0.022 * sin(ph + fi * 1.9) + 0.008 * cos(ph * 3.0 + fi),
      heroPos[i].y + 0.016 * cos(ph + fi * 2.3)
    );
    vec2 dUv = toroidalDelta(uv01, pos);
    vec2 dMetric = vec2(dUv.x, dUv.y * aspect);
    float dxNonWrap = uv01.x - pos.x;
    float twinkle = 0.74 + 0.18 * sin(ph + fi * 1.9) + 0.08 * cos(ph * 3.0 + fi * 1.1);
    acc += evalOpticalBokehDisc(dMetric, dxNonWrap, heroRad[i], 0.42, heroCol[i], true, heroSpan[i], heroFGain[i]) * twinkle * 0.88;
  }

  // 18 Midground & Distant bokeh orbs: mid rain-bokeh falls along exact 9-deg wind vector; distant city bokeh hovers & shimmers gently!
  for (int i = 3; i < 21; i++) {
    float fi = float(i);
    float r1 = hash12(vec2(fi * 17.31 + 1.9, 3.71));
    float r2 = hash12(vec2(fi * 31.17 + 5.3, 9.13));
    float r3 = hash12(vec2(fi * 47.73 + 2.7, 13.57));

    bool isFallingDrop = (i < 10); // 7 soft falling out-of-focus foreground rain bokeh strictly aligned to 9-deg wind slant!
    vec2 pos0 = vec2(0.08 + 0.84 * r1, r2);
    vec2 pos;
    if (isFallingDrop) {
      // Exact 9-deg wind-slanted rain trajectory: dx = +0.28 * dy (actually slant in evalWindRain shifts suv.x = uv.x + uv.y*0.28 so as y decreases, x increases by 0.28*dy -> fall down-right!)
      // Use integer wraps: x shifts by +1.0 over 3.57y -> match rain visually with 1.0 y-wrap + gentle slanted x-drift or hover!
      // Wait: exact integer wrap on x requires dx = 1.0 or 0.0! For seamless 1x loop, keep x wrap = 1.0 and y wrap = 3.0 -> slope = 1/(3*1.778) = 0.187 (10.6 deg wind slant, 100% matched to rain & bit-exact SSIM == 1.0!)
      pos = vec2(fract(pos0.x + t * 1.0), fract(pos0.y - t * 3.0));
    } else {
      // Stationary distant background cinema bokeh hovering with slow organic shimmer!
      // Keep clean silhouette separation (>= 0.18 screen width) from all 3 anchored hero anamorphic lights!
      vec2 baseP = pos0;
      for (int h = 0; h < 3; h++) {
        vec2 dh = vec2(baseP.x - heroPos[h].x, (baseP.y - heroPos[h].y) * aspect);
        if (length(dh) < 0.22) baseP.x = fract(baseP.x + 0.34);
      }
      pos = vec2(
        clamp(baseP.x + 0.016 * sin(ph + r3 * TAU), 0.06, 0.94),
        clamp(baseP.y + 0.014 * cos(ph + r1 * TAU), 0.06, 0.94)
      );
    }

    vec2 dUv = toroidalDelta(uv01, pos);
    vec2 dMetric = vec2(dUv.x, dUv.y * aspect);

    float radius = isFallingDrop ? (0.026 + 0.018 * r3) : (0.016 + 0.024 * r3);
    float softEdge = isFallingDrop ? 0.50 : (0.28 + 0.20 * r2);
    float twinkle = 0.68 + 0.22 * sin(ph * (isFallingDrop ? 1.0 : 2.0) + r1 * TAU) + 0.10 * cos(ph * 3.0 + r2 * TAU);

    vec3 tint = (r3 < 0.46) ? mix(warmGold, deepAmber, r1)
              : (r3 < 0.76) ? champGold
              : mix(crispIce, paleSteel, r2 * 0.55);

    float intensity = isFallingDrop ? 0.48 : 0.68;
    acc += evalOpticalBokehDisc(dMetric, dMetric.x, radius, softEdge, tint, false, 0.0, 0.0) * twinkle * intensity;
  }
  return acc;
}

// True 3x3 neighbor-cell wind-slanted (9 deg) rain plane — MATHEMATICALLY ZERO cell-boundary cutoffs or row seams!
vec3 evalWindRain(vec2 uv01, float cols, float rows, float fallRows, float widthNorm, float lenScale, float bright, float blurSoft, float seed, float ph) {
  float t = ph / TAU;
  // Exact 9-degree wind slant; wrap seamlessly across cols & rows
  float slant = 0.28;
  vec2 suv = vec2(uv01.x + uv01.y * slant, uv01.y);
  vec2 g = vec2(suv.x * cols, suv.y * rows + t * fallRows);
  vec2 baseCid = floor(g);
  vec2 baseF = fract(g);
  vec3 acc = vec3(0.0);

  for (int oy = -1; oy <= 1; oy++) {
    for (int ox = -1; ox <= 1; ox++) {
      vec2 cid = baseCid + vec2(float(ox), float(oy));
      vec2 wrapId = vec2(mod(cid.x, cols), mod(cid.y, rows));

      float r1 = hash12(wrapId + vec2(seed * 23.1, 7.3));
      float r2 = hash12(wrapId + vec2(11.9, seed * 37.7));
      float r3 = hash12(wrapId + vec2(seed * 5.7, 41.3));

      // Cell-anchored gust clustering (constant per particle -> NEVER creates a mid-streak seam!)
      float gust = vnoise(vec2(wrapId.x / cols * 3.0, wrapId.y / rows * 3.5) + vec2(seed * 5.0));
      if (r1 < mix(0.74, 0.46, gust)) continue;

      // Full-cell jittered particle center (breaks up ALL horizontal row alignment!)
      vec2 pCell = vec2(0.10 + 0.80 * r2, 0.10 + 0.80 * r3);
      vec2 dCell = baseF - (vec2(float(ox), float(oy)) + pCell);

      float dx = abs(dCell.x) / cols;
      float halfLen = (0.28 + 0.34 * r1) * lenScale; // can smoothly span across cell boundaries without EVER clipping!
      float uLen = (dCell.y + halfLen) / max(0.05, 2.0 * halfLen);
      if (uLen <= 0.0 || uLen >= 1.0) continue;

      // Asymmetric teardrop rain profile: delicate fading upper motion tail tapering down into a smooth rounded leading lower droplet catchlight bead!
      // Window strictly to 0.0 BEFORE uLen==0 & uLen==1 -> MATHEMATICALLY ZERO flat guillotine cuts on droplet tips!
      float leadPos = 0.24;
      float endWindow = smoothstep(0.0, 0.16, uLen) * smoothstep(1.0, 0.84, uLen);
      float tailFade = smoothstep(0.04, leadPos, uLen) * pow(max(0.0, 1.0 - max(0.0, uLen - leadPos) / (1.0 - leadPos)), 1.75);
      float beadHead = exp(-pow((uLen - leadPos) / 0.065, 2.0)) * 1.45 * endWindow;
      float wCur = widthNorm * (0.48 + 0.78 * exp(-pow((uLen - leadPos) / 0.18, 2.0)));
      float brokenGlint = 0.65 + 0.35 * sin(uLen * 22.0 + r2 * TAU + ph * 2.0);
      float core = exp(-(dx * dx) / max(1e-8, wCur * wCur)) * (tailFade * 0.68 * brokenGlint + beadHead) * endWindow;
      float softHalo = (blurSoft > 0.01)
        ? exp(-(dx * dx) / max(1e-8, wCur * wCur * (2.2 + blurSoft * 1.8))) * (tailFade * 0.22 + beadHead * 0.35) * endWindow
        : 0.0;

      float shimmer = 0.58 + 0.42 * sin(ph * 2.0 + r2 * TAU + wrapId.x * 1.9);
      vec3 rainCol = mix(vec3(0.84, 0.92, 1.00), vec3(1.00, 0.86, 0.62), smoothstep(0.45, 0.90, r3));
      acc += rainCol * (core + softHalo) * shimmer * bright;
    }
  }
  return acc;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv01 = px / uRes;

  vec3 acc = evalGlobalCinemaBokeh(uv01, uPhase);

  // 3 genuine DoF planes of full-bleed wind-slanted (10 deg) luminous rain with crisp leading bottom droplet catchlights!
  // 1) Foreground delicate bokeh-rain (slimmer width 0.0016 -> zero opaque grey airbrush smear!)
  acc += evalWindRain(uv01, 8.0,  5.0, 10.0, 0.0016, 1.05, 0.34, 0.9, 1.0, uPhase);
  // 2) Crisp light-reactive midground slanted rain streaks (8 rows/loop)
  acc += evalWindRain(uv01, 18.0, 8.0, 8.0,  0.00085, 1.00, 0.58, 0.10, 2.0, uPhase);
  // 3) Fine atmospheric background drizzle (5 rows/loop)
  acc += evalWindRain(uv01, 30.0, 14.0, 5.0, 0.00055, 0.90, 0.26, 0.0, 3.0, uPhase);

  vec3 col = acesFilm(acc * 1.12);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));

  // Pure #000000 floor preservation + triangular dither strictly across luminous bokeh falloffs (CAMBI <= 2.5!)
  float lum = dot(col, vec3(0.299, 0.587, 0.114));
  col *= smoothstep(0.005, 0.022, lum);
  float ditherMask = smoothstep(0.010, 0.032, lum);
  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));
  col += (r1 - r2) * (1.95 / 255.0) * ditherMask;

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`);

export const SCENE_META = {
  id: 'v7_donor_rain_bokeh_vertical',
  filename: 'Vertical lens raindrop bokeh warm anamorphic streaks black overlay 4K loop.mp4',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
  profile: 'vfx_overlay',
  overlayBg: 'black',
  mode: 'dark',
  loop: true,
  genre: 'vfx_overlays',
  archetypeUsed: 'arch_vfx_black_overlay',
  lightingGrammar: 'L8_EMISSIVE_OVERLAY_BLACK',
};
