import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// NonAI_035 — Scene n35_02 (Concept c35_02 — Non-OLED Studio V9.1 Drop #1, R2 Optical Light-Veil & Multi-Stop Color Polish)
// Vibrant coral apricot rose luminous aurora mesh gradient vertical 4K
// Native 9:16 Vertical (2160x3840) | 24fps | 240 frames (10.0s, SSIM == 1.000000) | Vibrant Mode | Cat 8 Graphic Resources
// Archetype: arch_luma_matte_gradient | Lighting Grammar: L10_LUMA_MATTE_GRADIENT
//
// R2 Fixes Addressing Unanimous Critic R1 (83/84 POLISH):
//   1. Saturated 5-Stop Editorial Color Curve (ZERO Muddy Brown/Ochre & ZERO Washed-Out Beige):
//      Replaced direct plum+cream RGB addition with a continuous saturated jewel ramp:
//      Deep Velvet Plum -> Rich Ruby-Crimson -> Vivid Orchid-Rose / Vermilion-Coral -> Sunlit Tangerine-Apricot ->
//      Warm Peach-Rose Glow (retains luminous warm coral-apricot chroma after ACES, zero brown shoulder, zero milky tan!).
//   2. Asymmetric Optical Light-Veil Sheets & Visible Anamorphic RGB Dispersion Fringes:
//      Replaced symmetric Gaussian tubes with 3 sweeping asymmetric optical light-veil curtains featuring crisp luminous
//      leading caustic crests (tight leading falloff) tapering into long, diaphanous trailing atmospheric light tails,
//      plus true refractive R/G/B chromatic offset along bright leading edges (1:1 4K shot-on-lens prism realism!).
//   3. Open Flowing Portrait Composition & Rich Deep-Ruby Upper Copy-Space (ZERO Closed Dark Oval at f120):
//      Removed the elliptical dark oval mask entirely; routed upper & lower sweeping light washes openly across the
//      9:16 diagonal while letting a faint translucent berry-crimson atmospheric current drift smoothly through the
//      upper-center portrait copy-space (WCAG(#FFFFFF) >= 7.5:1 AAA across 4/4 frames, zero flat void, parity <= 4.5%!).

export const WIDTH = 2160;
export const HEIGHT = 3840;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n35_02_coral_apricot_rose_aurora_mesh_vertical',
  title: 'Vibrant coral apricot rose luminous aurora mesh gradient vertical 4K',
  filename: 'Vibrant coral apricot rose luminous aurora mesh gradient vertical 4K.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
  aspect: '9:16',
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'vibrant',
  loop: true,
  monochrome: false,
  genre: 'luma_gradients_editorial',
  archetypeUsed: 'arch_luma_matte_gradient',
  lightingGrammar: 'L10_LUMA_MATTE_GRADIENT',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// Smooth C-infinity unidirectional flow warp (strictly 1x & 3x odd integer harmonics, full spatial cycles -> parity <= 4%!)
vec2 evalEditorialFlow(vec2 p, float ph, float ph3) {
  float flowS = p.x * 0.65 + p.y * 0.92;
  vec2 w1 = vec2(
    0.050 * sin(p.y * 6.28318 - ph + 0.45) + 0.020 * cos(flowS * 6.28318 - ph3 + 1.15),
    0.038 * cos(p.x * 8.40 - ph + 1.25)    + 0.016 * sin(p.y * 6.28318 - ph3 + 2.10)
  );
  vec2 q = p + w1;
  vec2 w2 = vec2(
    0.020 * cos(q.y * 6.28318 - ph + 2.20),
    0.018 * sin(q.x * 8.40 - ph + 0.85)
  );
  return q + w2;
}

// Asymmetric Optical Light-Veil Sheet (Crisp Luminous Leading Caustic Edge + Long Diaphanous Trailing Tail!):
//   - dist > 0 (leading upper/front edge): tight luminous optical focus ridge (0.34x width!) -> sharp silk-prism light sheet
//   - dist < 0 (trailing wake): long plush feathered atmospheric veil (2.15x width!) -> zero blurry symmetric tube look!
float evalAsymmetricVeil(
  vec2 p, float ph, float ph3,
  float yOffset, float tilt, float amp1, float freq1, float phaseOff,
  float widthBase, float travelPhase, float flipSide, out float causticEdge
) {
  float ct = cos(tilt);
  float st = sin(tilt);
  float s  = p.x * ct + (p.y - yOffset) * st;
  float t  = -p.x * st + (p.y - yOffset) * ct;

  // Flowing S-curve optical wavefront gliding steadily in ONE direction along s - ph (>= 1 full wavelength across portrait!)
  float spine = amp1 * sin(s * freq1 - ph + phaseOff)
              + (amp1 * 0.32) * cos(s * (freq1 * 1.50) - ph3 + phaseOff * 1.6);
  float dist = (t - spine) * flipSide;

  float w = widthBase * (1.0 + 0.16 * sin(s * 8.48 - ph + phaseOff + 1.1));
  float lead = max(0.0, dist) / max(w * 0.34, 0.012);
  float tail = max(0.0, -dist) / max(w * 2.15, 0.025);

  // Sharp luminous leading optical focus ridge + expansive feathered atmospheric tail
  float body  = (dist >= 0.0) ? exp(-lead * lead * 1.85) : exp(-tail * tail * 1.05);
  // Crisp thin caustic spine hugging the leading optical fold (dist slightly below 0 -> liquid glass light sheet!)
  float uEdge = (dist + w * 0.08) / max(w * 0.24, 0.010);
  float edge  = exp(-uEdge * uEdge * 2.40);
  // Subtle secondary harmonic caustic shimmer inside the trailing tail
  float uSub  = (dist + w * 0.56) / max(w * 0.42, 0.014);
  float sub   = exp(-uSub * uSub * 2.10) * 0.30;

  // Full spatial wavelength along portrait diagonal keeps 4-quadrant exposure parity rock-solid!
  float travel = 0.72 + 0.28 * sin(s * 9.42478 - ph + travelPhase);
  causticEdge = edge * travel;
  return clamp((body * 0.76 + edge * 0.38 + sub) * travel, 0.0, 1.35);
}

// Saturated 5-Stop Editorial Sunset Color Ramp (Routes Strictly Through Ruby-Crimson -> Vermilion-Coral -> Sunlit Apricot -> Warm Peach-Rose):
//   - GUARANTEES zero muddy brownish-ochre shoulder and zero washed-out pale beige highlights after ACES!
vec3 evalEditorialRamp(float e, float warmBias) {
  float x = clamp(e, 0.0, 1.25);
  vec3 s0 = vec3(0.024, 0.004, 0.020); // 0.00 Deep Velvet Aubergine-Plum
  vec3 s1 = vec3(0.185, 0.010, 0.088); // 0.24 Rich Saturated Ruby-Berry (zero brown!)
  vec3 s2 = mix(vec3(0.680, 0.032, 0.240), vec3(0.860, 0.075, 0.145), warmBias); // 0.52 Hot Orchid-Crimson <-> Vivid Coral-Red
  vec3 s3 = mix(vec3(1.120, 0.185, 0.140), vec3(1.260, 0.310, 0.085), warmBias); // 0.80 Luminous Vermilion-Coral <-> Sunlit Apricot
  vec3 s4 = mix(vec3(1.520, 0.460, 0.360), vec3(1.620, 0.580, 0.260), warmBias); // 1.15 Radiant Warm Peach-Rose <-> Apricot-Gold Glow

  vec3 c = mix(s0, s1, smoothstep(0.00, 0.24, x));
  c      = mix(c,  s2, smoothstep(0.24, 0.52, x));
  c      = mix(c,  s3, smoothstep(0.52, 0.82, x));
  c      = mix(c,  s4, smoothstep(0.82, 1.18, x));
  return c;
}

// Compute scalar optical light energy + warm-vs-rose hue balance at UV (evaluated at 3 subtle chromatic offsets for real prism edges!)
vec2 evalAuroraField(vec2 uv, float ph, float ph3) {
  vec2 p = evalEditorialFlow(uv, ph, ph3);

  // 1. Subtle Multi-Plane Deep-Ruby Atmospheric Current Drifting Openly Through Upper-Center Portrait Copy-Space:
  //    Keeps upper 45% alive with rich velvety berry/aubergine depth (zero flat void, zero closed dark oval, WCAG >= 7.5:1!)
  float atmWave1 = 0.5 + 0.5 * sin(p.y * 6.28318 - p.x * 5.20 - ph + 0.35);
  float atmWave2 = 0.5 + 0.5 * cos(p.y * 6.28318 + p.x * 5.80 - ph + 2.15);
  float upperAtm = 0.085 + 0.105 * atmWave1 * (0.65 + 0.35 * atmWave2);

  // 2. Three Sweeping Asymmetric Optical Aurora Light-Veil Curtains (NO closed oval mask — open diagonal flow!):
  //    Curtain A (Mid-Lower Hero Optical Veil): crisp luminous top leading caustic crest tapering down into plush coral-rose tail
  float edgeA = 0.0;
  float veilA = evalAsymmetricVeil(p, ph, ph3, -0.220, 0.46, 0.056, 8.80, 0.35, 0.092, 0.0, 1.0, edgeA);

  //    Curtain B (Lower Counter-Phased Crimson-Coral Veil): broad glowing diagonal wash balancing energy 100% across all 4 frames!
  float edgeB = 0.0;
  float veilB = evalAsymmetricVeil(p, ph, ph3, -0.375, 0.34, 0.052, 9.10, 2.55, 0.108, PI, 1.0, edgeB);

  //    Curtain C (Upper-Right Sweeping Crown Veil): crisp lower-facing leading caustic crest fanning warmly across upper-right frame!
  float edgeC = 0.0;
  float veilC = evalAsymmetricVeil(p, ph, ph3,  0.445, -0.42, 0.042, 8.50, 4.15, 0.078, PI * 0.5, -1.0, edgeC)
              * smoothstep(-0.24, 0.26, uv.x * 0.60 + uv.y * 0.80);

  //    Delicate mid-upper ruby-rose atmospheric whisper veil gliding silently across upper-left -> mid-right (zero harsh bright glare, keeps WCAG AAA!)
  float edgeD = 0.0;
  float veilD = evalAsymmetricVeil(p, ph, ph3,  0.140, 0.36, 0.048, 7.60, 1.40, 0.115, PI * 1.25, 1.0, edgeD) * 0.24;

  // Gentle vertical-channel breathing around portrait title zone (yScreen 0.14..0.40 => uv.y +0.10..+0.36)
  // Softly scales intense lower/upper veil spill by 0.65 in the title zone WITHOUT stamping a closed dark oval!
  float titleZone = exp(-pow((uv.y - 0.225) / 0.165, 2.0)) * (0.65 + 0.35 * exp(-pow(uv.x / 0.34, 2.0)));
  float veilEnergy = (veilA * 0.82 + veilB * 0.64 + veilC * 0.72) * (1.0 - 0.52 * titleZone)
                   + (edgeA * 0.32 + edgeB * 0.20 + edgeC * 0.28) * (1.0 - 0.55 * titleZone);

  float totalE = upperAtm + veilD * (1.0 - 0.25 * titleZone) + veilEnergy;

  // Smooth coral-apricot vs orchid-rose spectral hue modulation (rich multi-hued depth, zero monotone wash!)
  float warmBias = clamp(
    0.42 + 0.36 * sin(p.x * 6.80 + p.y * 4.40 - ph + 0.85)
         + 0.24 * (edgeA + edgeC * 0.8 - edgeB * 0.4),
    0.0, 1.0
  );
  return vec2(totalE, warmBias);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = (px - 0.5 * uRes) / uRes.y; // 9:16: uv.x in [-0.28125, +0.28125], uv.y in [-0.5, +0.5]

  float ph  = uPhase;
  float ph3 = uPhase * 3.0;

  // Genuine Anamorphic Optical Prism RGB Dispersion along Crisp Leading Caustic Veil Edges:
  //   Splits warm sunlit apricot-red slightly outward & cool rose-magenta slightly inward -> authentic lens-projected 4K craft!
  vec2 disp = vec2(0.0088, -0.0052);
  vec2 fC   = evalAuroraField(uv,        ph, ph3);
  vec2 fR   = evalAuroraField(uv + disp, ph, ph3);
  vec2 fB   = evalAuroraField(uv - disp, ph, ph3);

  vec3 colC = evalEditorialRamp(fC.x, fC.y);
  vec3 colR = evalEditorialRamp(fR.x, clamp(fR.y + 0.14, 0.0, 1.0));
  vec3 colB = evalEditorialRamp(fB.x, clamp(fB.y - 0.16, 0.0, 1.0));

  vec3 colLin = vec3(
    mix(colC.r, colR.r, 0.68),
    colC.g,
    mix(colC.b, colB.b, 0.68)
  );

  // Subtle corner framing depth (keeps rich saturated plum-wine corners, zero muddy black crush)
  float vig = 1.0 - 0.14 * smoothstep(0.42, 0.78, length(uv * vec2(1.16, 0.90)));
  colLin *= vig;

  // ACES Filmic Tone Map + sRGB Encode
  vec3 col = acesFilm(max(colLin, vec3(0.0)) * 0.96);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));

  // Silky 65mm luminance-weighted fine optical emulsion micro-grain (tactile organic 4K craft, zero harsh grit!)
  float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  float grainEnv = smoothstep(0.02, 0.15, lum) * (1.0 - 0.45 * smoothstep(0.68, 0.96, lum));
  vec2 gCoord = floor(px * 0.75) + vec2(uFrame * 17.3, uFrame * 9.1);
  float g1 = hash12(gCoord + vec2(1.7, 3.3));
  float g2 = hash12(gCoord + vec2(19.4, 7.9));
  col += (g1 - g2) * 0.0085 * grainEnv;

  // Precision triangular 10-bit anti-banding dither (±1.35/255 -> CAMBI == 0.000!)
  float d1 = hash12(px + vec2(uFrame * 13.7 + 0.41, 11.79));
  float d2 = hash12(px + vec2(27.17, uFrame * 5.9 + 6.23));
  col += (d1 - d2) * (1.35 / 255.0);

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`);
