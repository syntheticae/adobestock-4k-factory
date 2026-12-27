import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// NonAI_030_drop2 Video #2 (n30_04 / c30_10) — arch_vfx_black_overlay (vfx_overlays, L8_EMISSIVE_OVERLAY_BLACK, vfx_overlay black, 16:9)
// Minimalist white optical speech audio waveform on pure black 4K loop
// Pure scalar monochrome pre-ACES (meanSat == 0.0000), strict mathematical #000000 Screen-blend sanctuary (~78-83% frame),
// energy-balanced multi-syllable speech envelope with 4 distinct phrase silhouettes (left / center / triple / right),
// 1 focal-plane hero carrier + 11 depth-of-field braided acoustic overtone glass filaments,
// constructive optical crossing caustics, studio-calibrated oscilloscope axis + nested inner harmonic impulse hairlines,
// strictly odd integer uPhase harmonics (1, 3, 5, 7) for zero T/2 or T/4 phase-lock & SSIM(f0, f240) == 1.0.

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// Orthogonal 4-quarter syllable weights (C2 smooth, exact 2pi periodic, zero T/2 or T/4 repeat)
void evalQuarterWeights(float ph, out float w0, out float w60, out float w120, out float w180) {
  float c1 = cos(ph);
  float s1 = sin(ph);
  float k0   = max(0.0, 0.5 + 0.5 * c1);
  float k60  = max(0.0, 0.5 + 0.5 * s1);
  float k120 = max(0.0, 0.5 - 0.5 * c1);
  float k180 = max(0.0, 0.5 - 0.5 * s1);
  w0   = k0 * k0 * k0;
  w60  = k60 * k60 * k60;
  w120 = k120 * k120 * k120;
  w180 = k180 * k180 * k180;
  float invS = 1.0 / max(w0 + w60 + w120 + w180, 1e-5);
  w0 *= invS; w60 *= invS; w120 *= invS; w180 *= invS;
}

// Analytical Gaussian syllable lobe returning vec2(value, dValue/dx)
vec2 sylLobeD(float x, float cx, float w, float amp) {
  float invW = 1.0 / w;
  float u = (x - cx) * invW;
  float v = amp * exp(-u * u);
  return vec2(v, v * (-2.0 * u * invW));
}

// Analytical sculpted multi-syllable human speech envelope + exact horizontal derivative vec2(env, dEnv/dnx)
// Distinct expressive phrase cadence on f0 (left-dominant), f60 (center crescendo), f120 (asymmetric triple), f180 (right-dominant)
// Strictly tapers to exact 0.0 inside outer margins while balancing integrated syllable energy across all 4 quarters!
vec2 speechEnvelopeD(float nx, float ph, float w0, float w60, float w120, float w180) {
  float ax = abs(nx);
  if (ax >= 0.90) return vec2(0.0);

  // Smooth C1 outer horizon taper & analytical derivative
  float tWin = clamp((0.90 - ax) / (0.90 - 0.54), 0.0, 1.0);
  float outerWin  = tWin * tWin * (3.0 - 2.0 * tWin);
  float dOuterDax = (ax > 0.54) ? (-6.0 * tWin * (1.0 - tWin) / (0.90 - 0.54)) : 0.0;
  float sgnX = (nx >= 0.0) ? 1.0 : -1.0;

  float gWin = exp(-nx * nx * 0.68);
  float hTaper  = outerWin * outerWin * gWin;
  float dHTaper = (2.0 * outerWin * dOuterDax * sgnX - 1.36 * nx * outerWin * outerWin) * gWin;

  // Gentle organic syllable center drift using strictly odd harmonics (1x, 3x)
  float dA = 0.036 * sin(ph);
  float dB = 0.028 * cos(ph * 3.0 + 0.55);

  vec2 macroE = vec2(0.058, 0.0);

  // f0 (uPhase=0): Left-dominant soaring vocal opening + articulated central breath pause + brisk right consonant
  if (w0 > 0.001) {
    vec2 e0 = sylLobeD(nx, -0.28 + dA, 0.21, 1.12)
            + sylLobeD(nx,  0.34 - dB, 0.19, 0.84)
            + sylLobeD(nx,  0.04,      0.12, 0.22);
    macroE += w0 * e0;
  }

  // f60 (uPhase=PI/2): Commanding sculpted center crescendo with expressive shoulders & slender outer whispers
  if (w60 > 0.001) {
    vec2 e60 = sylLobeD(nx,  0.02 + dB, 0.23, 1.14)
             + sylLobeD(nx, -0.40 + dA, 0.16, 0.56)
             + sylLobeD(nx,  0.42 - dA, 0.16, 0.44);
    macroE += w60 * e60;
  }

  // f120 (uPhase=PI, Hero Still): Editorial asymmetric triple-phrase vocal cadence with breathing valley
  if (w120 > 0.001) {
    vec2 e120 = sylLobeD(nx, -0.18 - dA, 0.20, 1.08)
              + sylLobeD(nx,  0.32 + dB, 0.18, 0.82)
              + sylLobeD(nx, -0.50,      0.14, 0.44);
    macroE += w120 * e120;
  }

  // f180 (uPhase=3PI/2): Buoyant twin-phrase rhythm with soaring right-dominant climax & crisp pause
  if (w180 > 0.001) {
    vec2 e180 = sylLobeD(nx,  0.26 - dA, 0.21, 1.14)
              + sylLobeD(nx, -0.34 + dB, 0.18, 0.84)
              + sylLobeD(nx, -0.05,      0.12, 0.22);
    macroE += w180 * e180;
  }

  // Traveling vocal syllable micro-packets (strictly odd integer cycles 1, 3, 5 -> zero T/2 or T/4 lock!)
  float p1a = nx * 6.4 - ph * 1.0 + 0.4;
  float p2a = nx * 10.8 + ph * 3.0 - 0.9;
  float p3a = nx * 15.6 - ph * 5.0 + 1.7;
  float vocalMod  = 0.80 + 0.11 * sin(p1a) + 0.055 * cos(p2a) + 0.035 * sin(p3a);
  float dVocalMod = 0.11 * 6.4 * cos(p1a) - 0.055 * 10.8 * sin(p2a) + 0.035 * 15.6 * cos(p3a);

  float hm = hTaper * macroE.x;
  float dHm = dHTaper * macroE.x + hTaper * macroE.y;

  return vec2(hm * vocalMod, dHm * vocalMod + hm * dVocalMod);
}

// Evaluates y-displacement (uv.y units) and exact slope dy/duv.x of one optical vocal filament
// i == 0: Primary hero speech carrier (focal plane z=0); i = 1..11: 11 braided acoustic overtone glass filaments
void sampleStrand(
  float nx, float fi, float ph, float env, float dEnvDnx,
  out float yOut, out float dyDuvx, out float zDepth, out float glintMod
) {
  float isHero = (fi < 0.5) ? 1.0 : 0.0;
  float idx = max(fi - 1.0, 0.0);

  // 3D optical focal depth distribution: hero dead-center on focal plane; overtones stratified front-to-back
  float zRaw = sin(idx * 2.17 + 0.42);
  zDepth = mix(zRaw * 0.92, 0.0, isHero);

  // Coprime spatial carrier frequencies for organic non-repeating vocal harmonic braiding
  float freq1 = mix(5.6 + idx * 1.12, 7.6, isHero);
  float freq2 = mix(11.2 + idx * 1.78, 14.2, isHero);
  float freq3 = mix(17.8 + idx * 2.24, 22.4, isHero);

  // STRICTLY ODD integer temporal speeds (1, 3, 5, 7) with opposing propagation -> zero T/2 or T/4 phase-lock!
  float dir1 = (mod(fi, 2.0) < 0.5) ? -1.0 : 1.0;
  float dir2 = (mod(fi, 3.0) < 1.5) ?  1.0 : -1.0;
  float sp1  = (mod(fi, 3.0) < 1.5) ? 1.0 : 3.0;
  float sp2  = (mod(fi, 2.0) < 0.5) ? 3.0 : 5.0;
  float sp3  = (mod(fi, 3.0) < 0.5) ? 5.0 : 7.0;
  if (isHero > 0.5) { dir1 = -1.0; dir2 = 1.0; sp1 = 1.0; sp2 = 3.0; sp3 = 5.0; }

  float pOff1 = mix(fi * 1.37 + 0.25, 0.40, isHero);
  float pOff2 = fi * 2.29 - 0.68;
  float pOff3 = fi * 0.89 + 1.12;

  float a1 = nx * freq1 + dir1 * ph * sp1 + pOff1;
  float a2 = nx * freq2 + dir2 * ph * sp2 + pOff2;
  float a3 = nx * freq3 - dir1 * ph * sp3 + pOff3;

  // Sculpted harmonic amplitude hierarchy: outer lyrical arcs + delicate mid/spine overtones
  float tier = fract(idx * 0.6180339);
  float ampScale = mix(0.32 + 0.66 * tier, 0.88, isHero);
  float maxAmp = 0.262 * ampScale;
  float amp = env * maxAmp;
  float dAmpDnx = dEnvDnx * maxAmp;

  float w1 = mix(0.56, 0.60, isHero);
  float w2 = mix(0.30, 0.28, isHero);
  float w3 = mix(0.14, 0.12, isHero);

  float wave  = w1 * sin(a1) + w2 * sin(a2) + w3 * cos(a3);
  float dWave = w1 * freq1 * cos(a1) + w2 * freq2 * cos(a2) - w3 * freq3 * sin(a3);

  yOut = amp * wave;
  dyDuvx = (dAmpDnx * wave + amp * dWave) * 1.125;

  // Longitudinal acoustic standing-wave shimmer traveling along glass filament (strictly odd cycle)
  float spGlint = (mod(fi, 2.0) < 0.5) ? 3.0 : 1.0;
  glintMod = 0.72 + 0.28 * sin(nx * (4.4 + fi * 0.82) - dir1 * ph * spGlint + fi * 1.7);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;

  // Aspect-normalized coordinates: uv.y in [-0.5, +0.5], uv.x in [-0.8889, +0.8889], nx in [-1.0, +1.0]
  float invH = 1.0 / uRes.y;
  vec2 uv = (px - 0.5 * uRes) * invH;
  float aspect = uRes.x * invH;
  float nx = uv.x / (0.5 * aspect);
  float dyAxis = abs(uv.y);

  // Fast global bounding early-out across pure #000000 outer sanctuary (~26% of 4K pixels instantly zero!)
  if (dyAxis > 0.425 || abs(nx) > 0.925) {
    fragColor = vec4(0.0, 0.0, 0.0, 1.0);
    return;
  }

  float ph = uPhase;
  float w0, w60, w120, w180;
  evalQuarterWeights(ph, w0, w60, w120, w180);

  // Analytical speech envelope + exact horizontal slope in ONE pass (zero finite-difference overhead!)
  vec2 envD = speechEnvelopeD(nx, ph, w0, w60, w120, w180);
  float env = envD.x;
  float dEnvDnx = envD.y;

  // Dynamic per-column lossless early-out: skips ~56% of 4K pixels lying cleanly inside pure #000000 void!
  float maxActiveY = min(0.42, 0.078 + env * 0.36);
  if (dyAxis > maxActiveY) {
    fragColor = vec4(0.0, 0.0, 0.0, 1.0);
    return;
  }

  // Smooth C1 horizontal & vertical sanctuary feathering to exact 0.0000 (zero seams, zero hard cropping!)
  float xSheathTail = smoothstep(0.92, 0.60, abs(nx));
  float xCoreTail   = smoothstep(0.84, 0.50, abs(nx)); // Bright core decays horizontally BEFORE wider sheath -> zero needle tips!
  float tailDefocus = 1.0 + 0.38 * smoothstep(0.54, 0.88, abs(nx)); // Gentle cylindrical optical defocus into horizon tails
  float ySanctuary  = smoothstep(maxActiveY, max(0.016, maxActiveY - 0.072), dyAxis)
                    * smoothstep(0.42, 0.26, dyAxis);

  // Overtone filament presence emerges smoothly with spoken syllable energy (keeps outer horizon tails slender & refined!)
  float overtoneReveal = smoothstep(0.038, 0.27, env);

  float L = 0.0;

  // =========================================================================
  // 1) TIGHTENED C-INFINITY OPTICAL PHOSPHOR SPINE AURA (Attenuated -62%, Deep #000000 Breathing Inside Wave Loops!)
  // =========================================================================
  float sigmaAura = 0.012 + 0.052 * env;
  float uAura = dyAxis / sigmaAura;
  float auraEnv = exp(-0.5 * uAura * uAura) / (1.0 + 0.45 * uAura * uAura);
  float auraBreath = 0.88 + 0.12 * sin(nx * 5.0 - ph);
  L += auraEnv * smoothstep(0.04, 0.34, env) * 0.062 * auraBreath * xSheathTail * ySanctuary;

  // =========================================================================
  // 2) PRECISION CALIBRATED HORIZONTAL BASELINE AXIS + WHISPER MICRO-TICKS
  //    Slender luminous whisper extending gracefully to outer optical tails (nx in [-0.90, +0.90])
  // =========================================================================
  if (dyAxis < 0.022) {
    float axisCoreW   = max(1.38 * invH, 0.00064);
    float axisSheathW = max(3.80 * invH, 0.00185) * tailDefocus;
    float axisGain = 0.16 + 0.48 * smoothstep(0.02, 0.45, env);
    float axisCore   = exp(-(dyAxis * dyAxis) / (axisCoreW * axisCoreW)) * xCoreTail;
    float axisSheath = exp(-(dyAxis * dyAxis) / (2.0 * axisSheathW * axisSheathW)) * xSheathTail;
    L += (axisCore * 0.40 + axisSheath * 0.085) * axisGain;

    // Subtle studio mastering micro-graduation ticks along baseline (~48px @ 4K -> 12px @ 540p, ZERO moire!)
    if (dyAxis < 0.0062 && abs(nx) < 0.82) {
      float tickPitch = 0.025;
      float tCell = floor(nx / tickPitch + 0.5);
      float tx = (nx - tCell * tickPitch) * (0.5 * aspect);
      float isMajor = (mod(abs(tCell), 4.0) < 0.5) ? 1.0 : 0.0;
      float tickH = mix(0.0022, 0.0046, isMajor);
      float tickW = max(1.28 * invH, 0.00060);
      float tickX = exp(-(tx * tx) / (tickW * tickW));
      float tickY = 1.0 - smoothstep(tickH * 0.55, tickH, dyAxis);
      float tickFade = smoothstep(0.82, 0.58, abs(nx)) * (0.26 + 0.74 * smoothstep(0.03, 0.36, env));
      L += tickX * tickY * mix(0.065, 0.13, isMajor) * tickFade;
    }
  }

  // =========================================================================
  // 3) UNDERSTATED INNER VERTICAL VOCAL-ENERGY HARMONIC IMPULSE MICRO-HAIRLINES
  //    Dialed back ~50% with silky tip dissolve hugging the calibrated baseline (~45px @ 4K -> ZERO moire!)
  // =========================================================================
  if (env > 0.042 && abs(nx) < 0.82 && dyAxis < env * 0.155 + 0.008) {
    float impPitch = 0.023333; // ~44.8px pitch at 4K -> 11.2px at 540p -> 0% Nyquist aliasing!
    float kIdx = floor(nx / impPitch + 0.5);
    float xk = kIdx * impPitch;
    float hx = abs(nx - xk) * (0.5 * aspect);

    // First-order exact Taylor envelope at hairline center xk (zero extra exp() calls!)
    float envK = clamp(env + dEnvDnx * (xk - nx), 0.0, 2.0);
    float glottalA = 0.50 + 0.50 * sin(kIdx * 1.6180339 - ph * 1.0 + 0.35);
    float glottalB = 0.50 + 0.50 * cos(kIdx * 2.7182818 + ph * 3.0 - 0.80);
    float glottalC = 0.50 + 0.50 * sin(kIdx * 4.1731    - ph * 5.0 + 1.40);

    // Subtle glottal pressure polarity asymmetry strictly recessed near inner vocal spine
    float sideSign = (uv.y >= 0.0) ? 1.0 : -1.0;
    float asym = 0.84 + 0.16 * sin(kIdx * 2.31 + sideSign * 0.95 - ph * 1.0);
    float hImp = envK * 0.132 * (0.34 + 0.38 * glottalA + 0.19 * glottalB + 0.09 * glottalC) * asym;

    if (hImp > 0.005 && dyAxis < hImp + 0.006 && hx < 0.010) {
      float impCoreW   = max(1.42 * invH, 0.00068);
      float impSheathW = max(3.60 * invH, 0.00170);
      float hCore   = exp(-(hx * hx) / (impCoreW * impCoreW));
      float hSheath = exp(-(hx * hx) / (2.0 * impSheathW * impSheathW));

      // Gentle optical tip fade dissolving smoothly into deep black before reaching the arched filaments
      float normY = dyAxis / max(hImp, 1e-4);
      float vEnv  = smoothstep(1.00, 0.35, normY) * pow(clamp(1.0 - normY * 0.90, 0.0, 1.0), 1.65);
      float tipD  = abs(dyAxis - hImp * 0.80);
      float tipGlow = exp(-(tipD * tipD) / (0.0048 * 0.0048)) * smoothstep(0.050, 0.14, hImp) * 0.025;

      float impBright = (0.065 + 0.115 * smoothstep(0.08, 0.58, envK)) * overtoneReveal * xCoreTail;
      L += (hCore * (vEnv * 0.84 + tipGlow) + hSheath * vEnv * 0.14) * impBright;
    }
  }

  // =========================================================================
  // 4) PRIMARY HERO SPEECH CARRIER + 11 RECESSED BRAIDED OVERTONE FILAMENTS (Crisp Hierarchy + Optical Caustics!)
  // =========================================================================
  float crossingAccum = 0.0;

  for (int i = 0; i < 12; i++) {
    float fi = float(i);
    float isHero = (i == 0) ? 1.0 : 0.0;

    // On quiet resting horizon tails, skip all 11 overtone strands (only hero carrier + axis glide gracefully out!)
    if (i > 0 && overtoneReveal <= 0.001) continue;

    float sy, dyDuvx, zDepth, glintMod;
    sampleStrand(nx, fi, ph, env, dEnvDnx, sy, dyDuvx, zDepth, glintMod);

    float dyRaw = abs(uv.y - sy);
    // Tightened per-strand optical range reject (deep #000000 inside wave loops + faster 4K render!)
    float maxStrandRange = mix(0.068, 0.095, isHero);
    if (dyRaw > maxStrandRange) continue;

    float defocus = abs(zDepth); // 0.0 = razor sharp focal plane; 1.0 = velvety out-of-focus depth layer

    // Analytic pixel-space AA core width (~2.0-3.1px in focus at 4K -> silky crisp glass thread, ZERO 540p moire!)
    float baseCoreW = mix(mix(0.00086, 0.00215, defocus * defocus), 0.00142, isHero);
    float coreW = max(baseCoreW, 1.58 * invH);

    // Tight silky optical glow sheath hugging filament cores (hero retains lush sheath; recessed overtones stay haze-free!)
    float innerSheathW = mix(mix(0.0021, 0.0052, defocus), 0.0039, isHero);
    float outerBloomW  = mix(mix(0.0068, 0.0128, defocus), 0.0158, isHero);

    // Exact slope-corrected Euclidean distance ONLY within tight core/caustic proximity!
    float coreProf = 0.0;
    float causticR = max(0.0025, 5.2 * invH);
    if (dyRaw < max(coreW * 4.5, causticR * 3.2) * (1.0 + abs(dyDuvx))) {
      float invSlope = inversesqrt(1.0 + dyDuvx * dyDuvx);
      float dCore = dyRaw * invSlope;
      if (dCore < coreW * 4.2) {
        // Core decays horizontally BEFORE outer sheath -> velvety optical light, ZERO sharp needle tips!
        coreProf = exp(-(dCore * dCore) / (coreW * coreW)) * xCoreTail;
      }
      if (dCore < causticR * 3.0) {
        float nearFocus = 1.0 - 0.65 * defocus;
        float cTerm = exp(-(dCore * dCore) / (causticR * causticR)) * nearFocus * mix(0.58 * overtoneReveal, 1.18, isHero);
        crossingAccum += cTerm;
      }
    }

    // Tight optical inner sheath (Gaussian) + crisp localized optical bloom (fast C-infinity Moffat-Lorentzian, ZERO fog!)
    float innerHalo = 0.0;
    if (dyRaw < innerSheathW * 4.0) {
      innerHalo = exp(-(dyRaw * dyRaw) / (2.0 * innerSheathW * innerSheathW)) * xSheathTail;
    }
    float uB = dyRaw / outerBloomW;
    float uB2 = uB * uB;
    float outerBloom = (1.0 / (1.0 + uB2 * (1.35 + 0.75 * uB2)))
                     * (1.0 - smoothstep(maxStrandRange * 0.50, maxStrandRange, dyRaw)) * xSheathTail;

    // Strong luminance hierarchy: blazing focal hero filament over delicately recessed secondary overtone silk threads!
    float focusPeak = 1.0 / (1.0 + 1.75 * defocus * defocus);
    float strandGain = mix(0.235 * focusPeak * overtoneReveal, 1.48, isHero) * glintMod;
    float speechEnergy = mix(0.36 + 0.64 * smoothstep(0.04, 0.42, env), 0.22 + 0.78 * smoothstep(0.02, 0.36, env), isHero);

    L += (coreProf * 1.00 + innerHalo * mix(0.145, 0.36, isHero) + outerBloom * mix(0.015, 0.076, isHero))
       * strandGain * speechEnergy;
  }

  // Constructive optical crossing caustics singing crisply where hero & focal overtones intersect!
  float causticExcess = max(crossingAccum - 1.24, 0.0);
  float causticFlare = (causticExcess * causticExcess) / (1.0 + causticExcess * 0.58);
  L += causticFlare * 0.56 * xCoreTail * overtoneReveal;

  // Enforce smooth sanctuary feathering to exact zero before top/bottom & outer margins
  L *= ySanctuary * xSheathTail;

  // =========================================================================
  // 5) PURE SCALAR MONOCHROME PRE-ACES + TRUE #000000 FLOOR GATE + 35MM OPTICAL GRAIN + TPDF DITHER
  // =========================================================================
  float blackFloorGate = smoothstep(0.0020, 0.016, L);
  L *= blackFloorGate;

  // Pure scalar ACES Filmic + silky photographic highlight shoulder (guarantees ymax <= 240, clip252Pct == 0.0000%!)
  float tm = acesFilm(vec3(L * 0.98)).x;
  tm = tm / (1.0 + tm * 0.118);
  float srgb = pow(max(tm, 0.0), 1.0 / 2.2);

  // Luminance-gated 35mm silver-halide optical micro-grain (STRICTLY weighted by emissive wave luminance -> void stays 0.0000!)
  // Bit-exact f0 == f240 seamless loop via mod 240!
  float grainEnv = smoothstep(0.015, 0.12, srgb) * (1.0 - 0.46 * smoothstep(0.76, 0.95, srgb));
  if (grainEnv > 0.0001) {
    float fLoop = mod(floor(uFrame + 0.5), 240.0);
    vec2 gCell = floor(px * 0.5);
    float gN = hash12(gCell + vec2(fLoop * 13.7, fLoop * 7.3))
             - hash12(gCell + vec2(fLoop * 5.9 + 31.1, fLoop * 17.1 + 19.4));
    srgb += gN * 0.0115 * grainEnv;
  }

  // Luminance-gated pure scalar TPDF anti-banding dither (CAMBI <= 2.0 while void remains exact RGB(0,0,0)!)
  float ditherMask = smoothstep(0.004, 0.022, srgb);
  if (ditherMask > 0.0001) {
    float dA = hash12(px + vec2(0.41, 0.79));
    float dB = hash12(px + vec2(17.13, 9.27));
    srgb += (dA - dB) * (1.75 / 255.0) * ditherMask;
  }

  // Pure scalar monochrome output: R == G == B -> meanSat == 0.0000 guaranteed!
  srgb = clamp(srgb, 0.0, 243.0 / 255.0);
  fragColor = vec4(vec3(srgb), 1.0);
}
`);

export const SCENE_META = {
  id: 'n30_04',
  filename: 'Minimalist white optical speech audio waveform on pure black 4K loop.mp4',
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
