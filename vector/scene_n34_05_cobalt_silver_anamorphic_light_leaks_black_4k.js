import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// NonAI_034_drop3 Video 1 (n34_05 / c28_03) — arch_vfx_black_overlay (vfx_overlays, L8_EMISSIVE_OVERLAY_BLACK, vfx_overlay black, 16:9)
// Cinematic Cobalt Silver Anamorphic Light Leaks on Pure #000000 (16:9 4K Seamless Loop)
// Mutated >= 5/6 axes from v7_donor_prism_light_leaks_vertical (9:16 warm crimson/amber film burn) & orthogonal to n29_02:
//   1) Silhouette/Layout: 16:9 asymmetric upper-left cobalt-sapphire & lower-right frosted silver-ice diagonal anamorphic lens prism curtains
//      framing a spotless 74-82% pure #000000 Screen-blend central sanctuary.
//   2) Palette: Cool cinema anamorphic cobalt-sapphire + frosted glacier-silver + crisp silver-ivory caustic cores with whisper champagne edge accent
//      (strictly decoupled spatially -> ZERO crimson burn, ZERO grey-lilac mud, ZERO Crayola green).
//   3) Optics: Single-pass analytical snoise2Grad K9 glass wavefront (2 Simplex evals/px total -> <=2.5s/f cloud), wafer-thin sheath-wrapped horizontal
//      anamorphic cylindrical streaks (inner core decays horizontally FIRST -> zero spear tips), and soft-filled ~86% 2:1 elliptical lens bokeh
//      tucked organically inside the refraction veil halos (zero hollow O-rings or floating eggs).
//   4) Kinematics: Counter-breathing asymmetric diagonal glide with mixed phase offset ensuring 4/4 distinct strip frames (strong tHalfDiff).
export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
vec3 mod289_3(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289_2(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute3(vec3 x) { return mod289_3(((x * 34.0) + 1.0) * x); }

// Analytical-gradient Ashima triangular-lattice 2D Simplex noise (value + grad in 1 pass)
vec3 snoise2Grad(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289_2(i);
  vec3 p = permute3(permute3(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 t = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  vec3 t2 = t * t;
  vec3 t3 = t2 * t;
  vec3 t4 = t2 * t2;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  vec3 norm = 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec2 g0 = vec2(a0.x, h.x);
  vec2 g1 = vec2(a0.y, h.y);
  vec2 g2 = vec2(a0.z, h.z);
  vec3 dg = vec3(dot(g0, x0), dot(g1, x12.xy), dot(g2, x12.zw));
  float val = 130.0 * dot(norm * t4, dg);
  vec2 grad = 130.0 * (
    norm.x * (-8.0 * t3.x * dg.x * x0     + t4.x * g0) +
    norm.y * (-8.0 * t3.y * dg.y * x12.xy + t4.y * g1) +
    norm.z * (-8.0 * t3.z * dg.z * x12.zw + t4.z * g2)
  );
  return vec3(val, grad);
}

// Ultra-smooth low-frequency optical glass wavefront (strictly periodic in ph via circular orbit)
vec3 glassWavefrontGrad(vec2 p, float ph) {
  vec2 orb1 = vec2(cos(ph), sin(ph)) * 0.44;
  vec2 orb2 = vec2(cos(ph + 1.42), -sin(ph + 1.42)) * 0.30;
  const mat2 R37  = mat2(0.7986, -0.6018, 0.6018, 0.7986);
  const mat2 R37T = mat2(0.7986,  0.6018, -0.6018, 0.7986);
  vec3 n1 = snoise2Grad(p * 0.52 + orb1);
  vec3 n2 = snoise2Grad(R37 * (p * 0.98) + orb2 + vec2(3.1, -4.4));
  float val = n1.x * 0.74 + n2.x * 0.26;
  vec2 grad = n1.yz * (0.52 * 0.74) + (R37T * n2.yz) * (0.98 * 0.26);
  return vec3(val, grad);
}

// Buttery C-infinity defocused K9 optical glass refraction sheet (zero sharp kinks, rich layered prism folds)
vec2 defocusedGlassSheet(float f, float widthScale) {
  float fs = f / max(widthScale, 0.25);
  float fold  = exp(-fs * fs * 135.0) * 1.12 + exp(-fs * fs * 20.0) * 0.42;
  float fine  = exp(-pow(fs + 0.11, 2.0) * 290.0) * 0.36;
  float sub   = exp(-pow(fs - 0.18, 2.0) * 58.0) * 0.52;
  float apron = (1.0 / (1.0 + fs * fs * 14.0)) * exp(-fs * fs * 4.5) * 0.46;
  return vec2(fold + fine + sub, apron);
}

// 5-wavelength true Cauchy-dispersed K9 glass prism curtain (wide smooth optical envelope -> ZERO pinched beaks or muddy overlap!)
vec3 opticalGlassCurtain(
  vec2 p, float ph, vec2 focus, float ang, float curveK, float flipSide,
  float spanU, float spanV, vec2 gradNorm, float hC, float dispStep,
  vec3 spec0, vec3 spec1, vec3 spec2, vec3 spec3, vec3 spec4,
  vec3 halationTint
) {
  float ca = cos(ang), sa = sin(ang);
  vec2 rel = p - focus;
  float u =  ca * rel.x + sa * rel.y;
  float v = -sa * rel.x + ca * rel.y;

  float bend1 = curveK * u * u + 0.042 * hC + 0.014 * sin(u * 1.25 + ph);
  float bend2 = 0.55 * curveK * u * u - 0.030 * hC + 0.012 * cos(u * 1.10 - ph);

  vec2 e1 = vec2((u + 0.04 * hC) / spanU, (v - bend1 * 0.42) / spanV);
  float env1 = exp(-dot(e1, e1) * 1.38);

  vec2 e2 = vec2((u - 0.12 * flipSide) / (spanU * 0.94), (v + 0.16 * flipSide - bend2 * 0.38) / (spanV * 0.96));
  float env2 = exp(-dot(e2, e2) * 1.52);

  if (env1 + env2 < 0.0004) return vec3(0.0);

  // True physical Cauchy spatial dispersion along glass normal + transverse prism axis
  float refrShift = (1.0 + 0.26 * dot(vec2(-sa, ca), gradNorm)) * dispStep;
  float f1Base = (v - bend1) * flipSide;
  float f2Base = (v + 0.16 * flipSide - bend2) * flipSide;

  vec2 c0 = defocusedGlassSheet(f1Base - 2.2 * refrShift, 1.04) * env1
          + defocusedGlassSheet(f2Base - 1.7 * refrShift, 1.18) * env2 * 0.52;
  vec2 c1 = defocusedGlassSheet(f1Base - 1.1 * refrShift, 1.02) * env1
          + defocusedGlassSheet(f2Base - 0.85 * refrShift, 1.18) * env2 * 0.52;
  vec2 c2 = defocusedGlassSheet(f1Base,                   1.00) * env1
          + defocusedGlassSheet(f2Base,                   1.18) * env2 * 0.52;
  vec2 c3 = defocusedGlassSheet(f1Base + 1.1 * refrShift, 1.02) * env1
          + defocusedGlassSheet(f2Base + 0.85 * refrShift, 1.18) * env2 * 0.52;
  vec2 c4 = defocusedGlassSheet(f1Base + 2.3 * refrShift, 1.08) * env1
          + defocusedGlassSheet(f2Base + 1.8 * refrShift, 1.22) * env2 * 0.52;

  vec3 sheetCol = spec0 * c0.x * 0.82
                + spec1 * c1.x * 0.96
                + spec2 * c2.x * 1.02
                + spec3 * c3.x * 0.92
                + spec4 * c4.x * 0.68;
  float haloSum = (c0.y + c1.y + c2.y + c3.y + c4.y) * 0.20;

  return sheetCol * 0.142 + halationTint * haloSum * 0.46;
}

// Pure C-infinity Gaussian 2.0:1 anamorphic lens bokeh (ZERO max(0,r-r0) kinks -> ZERO oval hairline seams at 1:1 4K!)
vec3 anamorphicGlassBokeh(vec2 p, vec2 center, vec2 radii, vec2 catDir, float catShift, float blurScale, float glassMod, vec3 tint, float gain) {
  vec2 q = (p - center) / radii;
  float r2 = dot(q, q);
  if (r2 > 10.5) return vec3(0.0);
  float r = sqrt(r2);
  vec2 qCat = q - catDir * catShift;
  float kFall = 1.15 / max(blurScale * blurScale, 0.5);

  // Pure C-infinity analytic Gaussian bell + subtle silky spherical edge bloom (zero piecewise derivative discontinuities!)
  float coreBell = exp(-r2 * kFall);
  float catSoft  = exp(-dot(qCat, qCat) * (kFall * 0.45));
  float softRim  = 0.14 * exp(-pow(r - 0.56, 2.0) * 3.6) * exp(-r2 * 0.42);
  float aura     = 0.30 * exp(-r2 * 0.46);

  // Gentle lateral chromatic dispersion using pure C-infinity Gaussians
  float envR = exp(-r2 * (kFall * 0.94));
  float envB = exp(-r2 * (kFall * 1.06));
  vec3 caVec = vec3(mix(coreBell, envR, 0.34), coreBell, mix(coreBell, envB, 0.34));

  float offAxis = 0.82 + 0.18 * tanh(dot(q, catDir) * 0.9);
  float glassCoat = 0.90 + 0.10 * glassMod;
  return tint * ((caVec * (0.86 + softRim) * catSoft + vec3(aura)) * offAxis * glassCoat) * gain;
}

// Cinema anamorphic horizontal cylindrical lens flare: hotspot waist-swelling cobalt-cyan sheath + smooth long taper + offset secondary ghost streak!
vec3 anamorphicStreak(vec2 p, vec2 anchor, float dirSign, float boundaryFade, vec3 coreTint, vec3 sheathTint, vec3 ghostTint, float gain) {
  vec2 d = p - anchor;
  if (abs(d.y) > 0.38) return vec3(0.0);

  // Asymmetric natural cinema glide (longer glide toward frame interior, smooth C-infinity Lorentzian-Gaussian falloff)
  float xGlow = d.x;
  float hotspotWaist = 1.0 + 0.95 * exp(-xGlow * xGlow * 6.5);
  float yCore   = d.y / (0.0085 * (0.78 + 0.22 * hotspotWaist));
  float ySheath = d.y / (0.0280 * hotspotWaist);
  float yVeil   = d.y / (0.0720 * hotspotWaist);

  // Core decays faster horizontally than the wider cobalt-cyan cylindrical sheath (zero rigid needle end!)
  float hCore   = exp(-abs(xGlow) * 3.15) * (1.0 / (1.0 + xGlow * xGlow * 4.2)) * boundaryFade;
  float hSheath = exp(-abs(xGlow) * 1.65) * (1.0 / (1.0 + xGlow * xGlow * 2.1)) * boundaryFade;
  float hVeil   = exp(-abs(xGlow) * 1.35) * (1.0 / (1.0 + xGlow * xGlow * 1.4)) * boundaryFade;

  float coreF   = exp(-yCore * yCore) * hCore * 0.92;
  float sheathF = exp(-ySheath * ySheath) * hSheath * 0.54;
  float veilF   = exp(-yVeil * yVeil) * hVeil * 0.24;

  // Soft anamorphic optical hotspot bloom (2:1 elliptical lens core)
  vec2 dLens = d * vec2(0.85, 1.85);
  float lensCore = exp(-dot(dLens, dLens) * 72.0) * 0.56 + exp(-dot(dLens, dLens) * 10.5) * 0.26;

  // Delicate offset secondary cinema lens ghost streak (classic multi-element cylindrical reflection)
  vec2 dG = p - (anchor + vec2(dirSign * 0.16, -dirSign * 0.036));
  float gH = exp(-abs(dG.x) * 2.4) * (1.0 / (1.0 + dG.x * dG.x * 3.2)) * boundaryFade;
  float gY = exp(-pow(dG.y / 0.019, 2.0));
  vec3 ghostStreak = ghostTint * gY * gH * 0.30;

  vec3 streakCol = mix(coreTint, sheathTint, smoothstep(0.04, 0.42, abs(xGlow)));
  return (coreTint * coreF
        + streakCol * sheathF
        + sheathTint * veilF
        + coreTint * lensCore * boundaryFade * 0.58
        + ghostStreak) * gain;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  // Aspect-normalized 16:9 coordinates: x in [-1.7778..+1.7778], y in [-1.0..+1.0]
  vec2 p = (px - 0.5 * uRes) / (uRes.y * 0.5);

  float ph = uPhase;
  float sPh = sin(ph), cPh = cos(ph);
  float s2 = sin(2.0 * ph), c2 = cos(2.0 * ph);

  // Single-pass analytical glass wavefront (2 Simplex evals/px total -> fast CPU SwiftShader!)
  vec3 wf = glassWavefrontGrad(p, ph);
  float hC = wf.x;
  vec2 gradH = wf.yz;
  vec2 gradNorm = gradH / (1.0 + length(gradH) * 0.36);
  float glassFocus = 0.90 + 0.14 * hC;

  // Counter-breathing diagonal choreography with wide dramatic sweep & balanced total energy parity
  float ulEnv = clamp(0.50 + 0.46 * sin(ph + 0.65) + 0.12 * cos(2.0 * ph - 0.50), 0.0, 1.0);
  float lrEnv = clamp(0.50 - 0.46 * sin(ph + 0.25) + 0.12 * sin(2.0 * ph + 0.45), 0.0, 1.0);
  float ulGain = 0.20 + 0.80 * pow(ulEnv, 1.25);
  float lrGain = 0.20 + 0.80 * pow(lrEnv, 1.25);

  vec3 col = vec3(0.0);

  // =========================================================================
  // 1) UPPER-LEFT HERO: ANAMORPHIC COBALT-SAPPHIRE & FROSTED SILVER K9 GLASS PRISM CURTAIN
  // =========================================================================
  vec2 ulFocus1 = vec2(-1.42 + 0.30 * cPh + 0.08 * s2,  0.58 + 0.22 * sPh - 0.06 * c2);
  float ulAng1  = -0.58 + 0.32 * sPh + 0.14 * cPh;
  // Wide smooth radial corner feather (ZERO rectilinear beak/claw pinch!)
  vec2 ulRad = (p - vec2(-1.68, 0.78)) / vec2(1.42, 1.18);
  float ulMask = exp(-dot(ulRad, ulRad) * 0.85);
  if (ulMask > 0.002) {
    vec3 cSapphire = opticalGlassCurtain(
      p, ph, ulFocus1, ulAng1, 0.16, 1.0,
      1.04, 0.62, gradNorm, hC, 0.085,
      vec3(0.01, 0.12, 2.42),  // deep royal sapphire outer edge (fades cleanly to #000)
      vec3(0.02, 0.56, 2.48),  // rich cinema anamorphic cobalt
      vec3(0.32, 1.24, 2.28),  // luminous glacier-cyan refraction
      vec3(1.68, 1.84, 2.08),  // crystalline frosted silver-ivory core
      vec3(0.06, 0.42, 2.28),  // clean cobalt outer rim (ZERO dark-amber brown/taupe falloff!)
      vec3(0.015, 0.20, 1.28)  // pure sapphire-cobalt halation apron
    );

    vec2 ulFocus2 = vec2(-1.48 + 0.18 * sPh, 0.30 + 0.22 * cPh);
    float ulAng2  = ulAng1 - 0.10;
    vec3 cBounceUL = opticalGlassCurtain(
      p, ph + 1.15, ulFocus2, ulAng2, 0.12, 1.0,
      0.92, 0.54, gradNorm, hC, 0.068,
      vec3(0.01, 0.14, 2.22),
      vec3(0.06, 0.68, 2.38),
      vec3(0.76, 1.40, 2.16),
      vec3(1.64, 1.78, 2.02),
      vec3(0.08, 0.48, 2.18),
      vec3(0.02, 0.18, 1.08)
    );

    vec3 ulCurtain = (cSapphire * 0.96 + cBounceUL * 0.52) * glassFocus;
    float ulVeilLum = clamp(dot(ulCurtain, vec3(0.25, 0.45, 0.30)), 0.0, 1.0);
    col += ulCurtain * ulMask * ulGain;

    vec3 bUL = vec3(0.0);
    bUL += anamorphicGlassBokeh(p, ulFocus1 + vec2( 0.08, -0.06), vec2(0.120, 0.240), normalize(vec2( 0.8, -0.6)), 0.16, 1.05, hC, vec3(0.18, 0.78, 1.98), 0.32);
    bUL += anamorphicGlassBokeh(p, ulFocus1 + vec2( 0.22,  0.04), vec2(0.086, 0.172), normalize(vec2( 0.9, -0.4)), 0.18, 1.10, hC, vec3(1.24, 1.56, 2.04), 0.26);
    bUL += anamorphicGlassBokeh(p, ulFocus2 + vec2( 0.10,  0.06), vec2(0.094, 0.188), normalize(vec2( 0.7,  0.3)), 0.14, 1.08, hC, vec3(0.08, 0.56, 1.92), 0.24);
    float ulBokehGate = smoothstep(0.04, 0.28, ulVeilLum);
    col += bUL * ulMask * ulBokehGate * (0.24 + 0.76 * ulGain);
  }

  // Cinema anamorphic horizontal streak bleeding rightward from upper-left glass crest
  vec2 ulCrest = ulFocus1 + vec2(0.16, -0.04);
  float ulStreakFade = smoothstep(0.28, -0.52, p.x);
  col += anamorphicStreak(
    p, ulCrest, 1.0, ulStreakFade,
    vec3(1.86, 1.96, 2.12), vec3(0.05, 0.58, 2.22), vec3(0.18, 0.92, 2.04),
    (0.22 + 0.78 * pow(ulEnv, 1.25)) * 0.82
  );

  // =========================================================================
  // 2) LOWER-RIGHT COUNTER-WEIGHT: PURE GLACIER-SILVER & COBALT PRISM CURTAIN (ZERO TAUPE MUD!)
  // Spatial Cauchy dispersion separates luminous frosted silver-ice core from royal cobalt halo & whisper champagne bevel!
  // =========================================================================
  vec2 lrFocus1 = vec2(1.38 - 0.28 * sPh - 0.08 * c2, -0.56 - 0.22 * cPh + 0.06 * s2);
  float lrAng1  = 2.52 - 0.30 * cPh + 0.14 * sPh;
  // Wide smooth radial corner feather (ZERO pointed triangle beak or claw!)
  vec2 lrRad = (p - vec2(1.66, -0.76)) / vec2(1.44, 1.20);
  float lrMask = exp(-dot(lrRad, lrRad) * 0.85);
  if (lrMask > 0.002) {
    vec3 cSilver = opticalGlassCurtain(
      p, ph + 2.4, lrFocus1, lrAng1, 0.15, -1.0,
      1.06, 0.64, gradNorm, hC, 0.088,
      vec3(0.015, 0.18, 2.34), // clean royal sapphire-cobalt outer fringe (fades cleanly to #000!)
      vec3(0.14,  0.88, 2.28), // pure electric glacier-cyan
      vec3(1.52,  1.78, 2.10), // crystalline frosted silver-platinum body
      vec3(1.96,  1.88, 1.68), // luminous silver-champagne high-intensity core (ONLY at bright core!)
      vec3(0.12,  0.58, 2.22), // clean cobalt-glacier opposite outer fringe (ZERO muddy taupe!)
      vec3(0.025, 0.26, 1.22)  // silky sapphire-glacier halation apron
    );

    vec2 lrFocus2 = vec2(1.44 - 0.16 * cPh, -0.34 - 0.18 * sPh);
    float lrAng2  = lrAng1 - 0.10;
    vec3 cBounceLR = opticalGlassCurtain(
      p, ph + 3.7, lrFocus2, lrAng2, 0.11, -1.0,
      0.94, 0.56, gradNorm, hC, 0.072,
      vec3(0.01, 0.18, 2.24),
      vec3(0.24, 1.00, 2.22),
      vec3(1.54, 1.78, 2.06),
      vec3(1.88, 1.78, 1.56),
      vec3(0.12, 0.58, 2.14),
      vec3(0.025, 0.24, 1.08)
    );

    vec3 lrCurtain = (cSilver * 0.96 + cBounceLR * 0.50) * glassFocus;
    float lrVeilLum = clamp(dot(lrCurtain, vec3(0.25, 0.45, 0.30)), 0.0, 1.0);
    col += lrCurtain * lrMask * lrGain;

    vec3 bLR = vec3(0.0);
    bLR += anamorphicGlassBokeh(p, lrFocus1 + vec2(-0.08,  0.06), vec2(0.124, 0.248), normalize(vec2(-0.8,  0.6)), 0.16, 1.08, hC, vec3(1.32, 1.62, 1.96), 0.32);
    bLR += anamorphicGlassBokeh(p, lrFocus1 + vec2(-0.22, -0.04), vec2(0.088, 0.176), normalize(vec2(-0.9,  0.4)), 0.18, 1.12, hC, vec3(0.20, 0.90, 2.04), 0.26);
    bLR += anamorphicGlassBokeh(p, lrFocus2 + vec2(-0.10, -0.06), vec2(0.092, 0.184), normalize(vec2(-0.7, -0.3)), 0.14, 1.10, hC, vec3(1.46, 1.64, 1.92), 0.22);
    float lrBokehGate = smoothstep(0.04, 0.28, lrVeilLum);
    col += bLR * lrMask * lrBokehGate * (0.24 + 0.76 * lrGain);
  }

  // Secondary cinema anamorphic horizontal streak bleeding leftward from lower-right frosted silver crest
  vec2 lrCrest = lrFocus1 + vec2(-0.16, 0.04);
  float lrStreakFade = smoothstep(-0.28, 0.52, p.x);
  col += anamorphicStreak(
    p, lrCrest, -1.0, lrStreakFade,
    vec3(1.92, 1.94, 1.96), vec3(0.12, 0.76, 2.12), vec3(1.68, 1.48, 1.14),
    (0.22 + 0.78 * pow(lrEnv, 1.25)) * 0.80
  );

  // =========================================================================
  // 3) CENTRAL 74%+ SPOTLESS PURE #000000 SANCTUARY + FLOOR GATE + 35MM GRAIN + TPDF DITHER
  // =========================================================================
  vec2 cNorm = vec2(p.x / 0.72, p.y / 0.46);
  float centerSanctuary = smoothstep(0.65, 1.45, length(cNorm));
  col *= mix(0.002, 1.0, centerSanctuary);

  float rawLum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  float floorGate = smoothstep(0.005, 0.038, rawLum);
  col *= floorGate;

  col = acesFilm(col * 0.92);
  col = pow(max(col, vec3(0.0)), vec3(1.0 / 2.2));

  // Subtle luminance-weighted 35mm optical emulsion grain strictly outside pure #000000 void
  float outLum = dot(col, vec3(0.299, 0.587, 0.114));
  float grainEnv = smoothstep(0.012, 0.10, outLum) * (1.0 - 0.35 * smoothstep(0.75, 0.98, outLum));
  float gR = hash12(floor(px * 0.5) + vec2(uFrame * 13.7, uFrame * 7.3))
           - hash12(floor(px * 0.5) + vec2(uFrame * 5.9 + 31.1, uFrame * 17.1 + 19.4));
  float gG = hash12(floor(px * 0.5) + vec2(uFrame * 11.3 + 47.2, uFrame * 9.7 + 11.8))
           - hash12(floor(px * 0.5) + vec2(uFrame * 3.7 + 71.9, uFrame * 19.3 + 29.1));
  float gB = hash12(floor(px * 0.5) + vec2(uFrame * 7.1 + 91.4, uFrame * 15.1 + 53.6))
           - hash12(floor(px * 0.5) + vec2(uFrame * 17.9 + 13.5, uFrame * 5.3 + 83.2));
  col += mix(vec3(gR), vec3(gR, gG, gB), 0.22) * 0.0125 * grainEnv;

  float ditherMask = smoothstep(0.004, 0.020, outLum);
  float dA = hash12(px + vec2(0.41, 0.79));
  float dB = hash12(px + vec2(17.13, 9.27));
  col += vec3((dA - dB) * (1.20 / 255.0) * ditherMask);

  col = clamp(col, vec3(0.0), vec3(249.0 / 255.0));
  fragColor = vec4(col, 1.0);
}
`);

export const SCENE_META = {
  id: 'n34_05_cobalt_silver_anamorphic_light_leaks_black',
  filename: 'Cinematic cobalt silver anamorphic light leaks on pure black 4K loop.mp4',
  width: 3840,
  height: 2160,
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
