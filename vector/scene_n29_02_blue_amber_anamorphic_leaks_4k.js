import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// NonAI_029_drop1 Video 2 (n29_02 / c29_03) — arch_vfx_black_overlay (vfx_overlays, L8_EMISSIVE_OVERLAY_BLACK, vfx_overlay black, 16:9)
// Cinematic Blue Amber Anamorphic Glass Light Leaks & Translucent Elliptical Lens Bokeh on Pure #000000 (16:9 4K Seamless Loop)
// R2 Craft Polish (Addressing Critic R1):
//   1) Authentic Translucent Shot-on-Glass 2.0:1 Anamorphic Lens Bokeh: genuine spherical-aberration radial profile
//      (translucent gossamer belly 0.24-0.36 rising smoothly to a delicate luminous outer ring 0.72-0.88 with buttery
//      Gaussian outer feathering, clean R/G/B lateral CA, and wide shared optical bloom halos tucked organically inside
//      the lateral refraction veils — zero opaque flat eggs, zero floating isolated ovals!).
//   2) Broad, Buttery, Optically Defocused K9 Glass Prism Refraction Sheets: low-frequency analytical Ashima 2D Simplex
//      glass wavefront (0.58 / 1.08 — zero wavy mid-frequency flame tendrils!), broad Lorentzian-exponential optical
//      halation fading organically into spotless pure #000000 Screen sanctuary, and 100% pure spectral palettes
//      (warm burnished amber -> honey gold -> champagne-ivory on right with ZERO cool-blue lilac/beige mud;
//      deep cobalt -> electric glacier blue -> ice-silver on left; lifted cohesive warm golden-amber edge glow on f0!).
//   3) Optically Integrated Horizontal Cylindrical Anamorphic Streaks: anchored inside incandescent lens-core hotspots
//      nestled within the edge refraction curtains, paired with broad soft secondary horizontal anamorphic glow sheaths
//      and smooth Lorentzian-exponential horizontal taper strictly clearing the central #000000 Screen sanctuary.
export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// Ashima triangular-lattice 2D Simplex noise (C-infinity smooth, zero Cartesian grid artifacts at 1:1 4K)
vec3 mod289_3(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289_2(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute3(vec3 x) { return mod289_3(((x * 34.0) + 1.0) * x); }

// Analytical-gradient Ashima 2D Simplex noise: returns vec3(value, dVal/dx, dVal/dy) in 1 pass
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

// Low-frequency, buttery defocused K9 optical glass wavefront (0.56 / 1.04 — zero mid-freq flame wiggle!)
vec3 glassWavefrontGrad(vec2 p, float ph) {
  vec2 orb1 = vec2(cos(ph), sin(ph)) * 0.42;
  vec2 orb2 = vec2(cos(ph - 1.18), -sin(ph - 1.18)) * 0.30;
  const mat2 R37  = mat2(0.7986, -0.6018, 0.6018, 0.7986);
  const mat2 R37T = mat2(0.7986,  0.6018, -0.6018, 0.7986);
  vec3 n1 = snoise2Grad(p * 0.56 + orb1);
  vec3 n2 = snoise2Grad(R37 * (p * 1.04) + orb2 + vec2(3.7, -2.3));
  float val = n1.x * 0.72 + n2.x * 0.28;
  vec2 grad = n1.yz * (0.56 * 0.72) + (R37T * n2.yz) * (1.04 * 0.28);
  return vec3(val, grad);
}

// Broad, Buttery Optically Defocused K9 Prism Caustic Sheet Profile:
// Smooth out-of-focus luminous curved refraction fold + rich tonal depth + silky Lorentzian-exponential optical halation apron
vec2 defocusedGlassSheet(float f, float widthScale) {
  float fs = f / max(widthScale, 0.25);
  // Silky luminous primary curved refraction ridge + velvety out-of-focus optical shoulder (zero flame wiggle!)
  float fold   = exp(-fs * fs * 128.0) * 1.08 + exp(-fs * fs * 21.0) * 0.30;
  // Secondary soft internal-reflection optical band creating layered K9 crystal glass stratification
  float sub    = exp(-pow(fs - 0.20, 2.0) * 68.0) * 0.48;
  // Silky Lorentzian-exponential optical halation apron fading smoothly toward pure #000000
  float apron  = (1.0 / (1.0 + fs * fs * 20.0)) * exp(-abs(fs) * 3.0) * 0.34;
  return vec2(fold + sub, apron);
}

// Broad 5-wavelength pure-spectrum defocused K9 optical prism refraction curtain (rich jewel saturation, ZERO mud!)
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

  // Sweeping broad optical cylinder/prism arc (ultra-smooth low-frequency glass refraction — zero wavy tendrils!)
  float bend1 = curveK * u * u + 0.048 * hC + 0.018 * sin(u * 1.45 + ph);
  float bend2 = -0.68 * curveK * u * u - 0.036 * hC + 0.014 * cos(u * 1.25 - ph);

  vec2 e1 = vec2((u + 0.05 * hC) / spanU, (v - bend1 * 0.50) / spanV);
  float env1 = exp(-dot(e1, e1) * 1.56);

  vec2 e2 = vec2((u - 0.14 * flipSide) / (spanU * 0.88), (v + 0.19 * flipSide - bend2 * 0.45) / (spanV * 0.92));
  float env2 = exp(-dot(e2, e2) * 1.72);

  if (env1 + env2 < 0.0006) return vec3(0.0);

  // Smooth optical dispersion step along curved glass normal
  float refrShift = (1.0 + 0.22 * dot(vec2(-sa, ca), gradNorm)) * dispStep;

  float f1Base = (v - bend1) * flipSide;
  float f2Base = (v + 0.21 * flipSide - bend2) * flipSide;

  vec2 c0 = defocusedGlassSheet(f1Base - 2.0 * refrShift, 1.00) * env1
          + defocusedGlassSheet(f2Base - 1.6 * refrShift, 1.15) * env2 * 0.58;
  vec2 c1 = defocusedGlassSheet(f1Base - 1.0 * refrShift, 1.00) * env1
          + defocusedGlassSheet(f2Base - 0.8 * refrShift, 1.15) * env2 * 0.58;
  vec2 c2 = defocusedGlassSheet(f1Base,                   1.00) * env1
          + defocusedGlassSheet(f2Base,                   1.15) * env2 * 0.58;
  vec2 c3 = defocusedGlassSheet(f1Base + 1.0 * refrShift, 1.00) * env1
          + defocusedGlassSheet(f2Base + 0.8 * refrShift, 1.15) * env2 * 0.58;
  vec2 c4 = defocusedGlassSheet(f1Base + 2.0 * refrShift, 1.00) * env1
          + defocusedGlassSheet(f2Base + 1.6 * refrShift, 1.15) * env2 * 0.58;

  vec3 sheetCol = spec0 * c0.x * 0.72
                + spec1 * c1.x * 0.90
                + spec2 * c2.x * 1.00
                + spec3 * c3.x * 0.90
                + spec4 * c4.x * 0.74;
  float haloSum = (c0.y + c1.y + c2.y + c3.y + c4.y) * 0.20;

  return sheetCol * 0.140 + halationTint * haloSum * 0.44;
}

// Single-channel authentic shot-on-glass 2.0:1 anamorphic optical bokeh disc:
// Gently convex soft-filled interior (~90% of peak luminance, ZERO dark O-ring hole!) + delicate +13% soft edge kiss + wide silky Gaussian outer feather!
float opticalBokehProfile(vec2 q, vec2 catDir, float catShift, float blurEdge, float glassMod) {
  float r = length(q);
  float rCat = length(q - catDir * catShift);

  // Silky out-of-focus Gaussian optical feathering starting softly at r=0.66 (dreamy photographic defocus, zero hard cut!)
  float bEdge = max(blurEdge, 0.26);
  float outerRoll = exp(-pow(max(0.0, r - 0.66) / bEdge, 2.0));
  float catMask   = exp(-pow(max(0.0, rCat - 0.88) / (bEdge * 1.25), 2.0));
  // Smooth zero window strictly before bounding box reject -> ZERO rectangle clip seams
  float win = (1.0 - smoothstep(1.30, 2.30, r)) * (1.0 - smoothstep(1.45, 2.45, rCat));
  float env = outerRoll * catMask * win;
  if (env <= 0.0001) return 0.0;

  // Gentle off-axis lens illumination gradient across the translucent glass disc
  float offAxis = 0.78 + 0.22 * smoothstep(-0.90, 0.90, dot(q, catDir));

  // Even/gently convex filled optical interior (0.90 center -> 0.86 mid) + whisper-soft +13% spherical edge kiss (ZERO hollow ring!)
  float filledInterior = 0.90 - 0.06 * r * r;
  float softEdgeKiss   = 0.13 * exp(-pow((r - 0.80) / (0.26 + bEdge * 0.34), 2.0));
  float glassCoat      = 0.88 + 0.12 * glassMod;

  return env * (filledInterior + softEdgeKiss) * offAxis * glassCoat;
}

// Authentic Shot-on-Glass Soft-Filled Translucent 2.0:1 Elliptical Anamorphic Lens Bokeh (single unified tint -> ZERO O-ring!)
vec3 anamorphicGlassBokeh(
  vec2 p, vec2 center, float rx, float blurEdge,
  vec3 tint, vec3 haloTint, float glassMod
) {
  float ry = rx * 2.0; // Authentic 2.0:1 vertical cinema anamorphic squeeze
  vec2 rel = p - center;
  if (abs(rel.x) > rx * 2.95 || abs(rel.y) > ry * 2.95) return vec3(0.0);

  vec2 q = rel / vec2(rx, ry);
  vec2 catDir = normalize(center + vec2(0.001, 0.0));
  float catShift = clamp(length(center) * 0.24, 0.14, 0.38);

  // Subtle R/G/B lateral chromatic edge dispersion across out-of-focus bokeh boundary (never darkens interior!)
  vec2 caShift = vec2(0.034 * sign(center.x), 0.008 * sign(center.y));
  float bR = opticalBokehProfile(q * 1.018 + caShift, catDir, catShift, blurEdge, glassMod);
  float bG = opticalBokehProfile(q,                   catDir, catShift, blurEdge, glassMod);
  float bB = opticalBokehProfile(q * 0.982 - caShift, catDir, catShift, blurEdge, glassMod);

  vec3 discCol = vec3(bR, bG, bB) * tint;

  // Soft wide optical veiling bloom seamlessly marrying bokeh into its parent refraction curtain
  float r = length(q);
  float haloWin = 1.0 - smoothstep(1.30, 2.70, r);
  float wideHalo = exp(-r * r * 0.65) * haloWin * 0.20;

  return discCol + haloTint * wideHalo;
}

// Optically Integrated Horizontal Cylindrical Anamorphic Streak:
// Sleek velvety parallel horizontal light ribbon emerging from incandescent elliptical hotspot (ZERO spear tip, ZERO stubby cone!)
vec3 anamorphicGlassStreak(
  vec2 p, vec2 crest, float decayX, float sanctuaryGate,
  vec3 hotspotCol, vec3 coreCol, vec3 sheathCol, float coreGain
) {
  vec2 d = p - crest;
  if (abs(d.y) > 0.72) return vec3(0.0);

  float ax = abs(d.x);
  // Smooth Lorentzian-exponential horizontal opacity feather (sheath carries smoothly past core -> ZERO pointy needle tip!)
  float hSheath = (1.0 / (1.0 + ax * ax * 1.45)) * exp(-ax * decayX) * sanctuaryGate;
  if (hSheath < 0.0003) return vec3(0.0);
  float hCore   = (1.0 / (1.0 + ax * ax * 3.80)) * exp(-ax * (decayX * 1.75)) * sanctuaryGate;

  float yWin = 1.0 - smoothstep(0.32, 0.68, abs(d.y));

  // Subtle cylindrical optical defocus expansion (parallel sleek cinema ribbon — zero stubby triangular bulge!)
  float yExpand = 1.0 + ax * 0.34;
  float dyExp = d.y / yExpand;

  // Seamless merged vertical profile: soft luminous ribbon core merging smoothly into ~1.8x broader silky glow sheath!
  float coreFil   = exp(-dyExp * dyExp * 4200.0) * hCore * 0.54;
  float midSheath = exp(-dyExp * dyExp * 760.0)  * hSheath * 0.42 * yWin;
  float wideBloom = exp(-dyExp * dyExp * 185.0)  * hSheath * 0.13 * yWin;

  // Soft glowing incandescent elliptical optical lens-core hotspot anchoring the streak organically inside the edge glass veil
  vec2 dCore = vec2(d.x * 1.18, d.y * 0.68);
  float rCore2 = dot(dCore, dCore);
  float hotTight = exp(-rCore2 * 140.0) * 0.54;
  float hotSoft  = exp(-rCore2 * 24.0)  * 0.26 * yWin;
  float hotApron = (1.0 / (1.0 + rCore2 * 11.0)) * exp(-sqrt(rCore2) * 3.6) * 0.18 * yWin;

  // Smooth lateral chromatic progression from incandescent champagne/ice core into rich amber/sapphire horizontal glow ribbon
  vec3 filTint  = mix(coreCol, sheathCol, smoothstep(0.02, 0.40, ax));
  vec3 haloTint = mix(coreCol, sheathCol, smoothstep(0.02, 0.28, ax));

  return filTint * coreFil
       + haloTint * midSheath
       + sheathCol * wideBloom
       + (hotspotCol * hotTight + coreCol * hotSoft + sheathCol * hotApron) * coreGain;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  // 16:9 widescreen aspect-normalized coordinates: x in [-1.7778..+1.7778], y in [-1.0..+1.0]
  vec2 p = (px - 0.5 * uRes) / (0.5 * uRes.y);

  float ph   = uPhase;
  float cPh  = cos(ph);
  float sPh  = sin(ph);
  float c2Ph = cos(2.0 * ph);
  float s2Ph = sin(2.0 * ph);
  vec3 col = vec3(0.0);

  // =========================================================================
  // 1) LOW-FREQUENCY DEFOCUSED K9 OPTICAL GLASS WAVEFRONT (Zero Mid-Freq Wiggle!)
  // =========================================================================
  vec3 wf = glassWavefrontGrad(p, ph);
  float hC = wf.x;
  vec2 gradH = wf.yz;
  vec2 gradNorm = gradH / (1.0 + length(gradH) * 0.35);
  float glassFocus = 0.90 + 0.14 * hC;

  // =========================================================================
  // 2) ORTHOGONAL C1 PARTITION-OF-UNITY 4-FRAME CINEMA CHOREOGRAPHY (Exact Integer Harmonics!)
  //    w0 + w60 + w120 + w180 === 1.000000 across all 240 frames (cos^2 + sin^2 == 1)
  //    f0   (w0=1):   Hero Left Glacial Sapphire Sweep (1.00) + UL integrated streak | Cohesive warm golden-amber right edge glow (0.36)!
  //    f60  (w60=1):  DUAL-TEMP DIAGONAL PEAK — UL Sapphire Streak & Bokeh Cluster + LR Champagne-Amber Streak & Bokeh Cluster!
  //    f120 (w120=1): HERO STILL — Broad Molten Champagne-Amber Right Prism Curtain (1.04) + Refined Far-Left Glacial Sapphire Counterpoint (0.46)!
  //    f180 (w180=1): Broad Lower-Left Deep Sapphire-Ice Billowing Veil (1.02) + Intimate Top-Right Warm Amber Prism Corner Bloom (0.44)!
  // =========================================================================
  float p0   = max(0.0,  cPh);
  float p60  = max(0.0,  sPh);
  float p120 = max(0.0, -cPh);
  float p180 = max(0.0, -sPh);
  float w0   = p0   * p0;
  float w60  = p60  * p60;
  float w120 = p120 * p120;
  float w180 = p180 * p180;

  float leftGain  = 1.00 * w0 + 0.78 * w60 + 0.46 * w120 + 1.04 * w180;
  float rightGain = 0.36 * w0 + 0.82 * w60 + 1.04 * w120 + 0.44 * w180;

  float leftY  =  0.20 * w0 + 0.50 * w60 - 0.14 * w120 - 0.40 * w180;
  float rightY = -0.24 * w0 - 0.44 * w60 + 0.12 * w120 + 0.56 * w180;

  float leftAng  =  1.12 * w0 + 1.40 * w60 + 1.54 * w120 + 0.92 * w180;
  float rightAng = -1.48 * w0 - 1.36 * w60 - 1.24 * w120 - 0.94 * w180;

  // =========================================================================
  // 3) LEFT LATERAL MARGIN: BROAD BUTTERY GLACIAL SAPPHIRE-COBALT OPTICAL GLASS CURTAIN
  //    100% Pure Cool Optical Spectrum (deep cobalt -> royal sapphire -> electric glacier blue -> ice-silver; ZERO mud!)
  // =========================================================================
  float leftReach = mix(0.34, 0.76, clamp(leftGain, 0.0, 1.0));
  float leftMask = smoothstep(-1.778 + leftReach + 0.28, -1.778 + leftReach * 0.28, p.x - 0.05 * hC);
  if (leftMask > 0.0005) {
    vec2  lFocus = vec2(-1.67 + 0.17 * leftGain + 0.03 * sPh, leftY);
    float lSpanU = 0.44 + 0.36 * leftGain;
    float lSpanV = 0.20 + 0.13 * leftGain;

    vec3 leftCaustic = opticalGlassCurtain(
      p, ph, lFocus, leftAng, 0.28, -1.0, lSpanU, lSpanV, gradNorm, hC, 0.062,
      vec3(0.010, 0.08, 1.88), // Deep midnight optical cobalt
      vec3(0.020, 0.34, 2.12), // Pure royal sapphire
      vec3(0.070, 0.82, 2.15), // Electric glacier cyan-blue
      vec3(0.420, 1.32, 2.08), // Luminous ice-blue highlight
      vec3(1.120, 1.62, 2.02), // Crisp glacial ice-silver refraction core
      vec3(0.014, 0.22, 1.36)  // Velvety deep sapphire optical halation apron
    );

    vec2  lFocus2 = vec2(-1.71 + 0.10 * leftGain, leftY * 0.40 - 0.34 * w0 + 0.28 * w180 + 0.16 * w120);
    float lAng2   = 1.72 - 0.28 * sPh + 0.16 * cPh;
    vec3 leftBounce = opticalGlassCurtain(
      p, ph + 1.5, lFocus2, lAng2, -0.24, -1.0, 0.40 + 0.21 * leftGain, 0.17 + 0.08 * leftGain, gradNorm, hC, 0.052,
      vec3(0.010, 0.11, 1.76),
      vec3(0.024, 0.40, 2.02),
      vec3(0.110, 0.88, 2.04),
      vec3(0.500, 1.34, 1.98),
      vec3(1.020, 1.52, 1.94),
      vec3(0.012, 0.18, 1.12)
    );

    // Silky wide optical barrel glow hugging left rim (cohesive buttery light-leak continuity, rich deep cobalt!)
    float dxL = max(0.0, p.x + 1.7778);
    float lEdgeApron = exp(-pow(dxL / (0.12 + 0.17 * leftGain), 2.0) * 1.72)
                     * exp(-pow((p.y - leftY * 0.88) / (0.42 + 0.25 * leftGain), 2.0))
                     * (0.82 + 0.18 * hC);
    vec3 leftBarrelGlow = (vec3(0.010, 0.12, 0.72) * 0.56 + vec3(0.035, 0.36, 1.24) * pow(lEdgeApron, 1.65) * 0.42) * lEdgeApron;

    col += (leftCaustic * 0.90 + leftBounce * 0.46 + leftBarrelGlow * 0.52) * glassFocus * leftMask * leftGain;
  }

  // =========================================================================
  // 4) RIGHT LATERAL MARGIN: BROAD BUTTERY MOLTEN AMBER-CHAMPAGNE K9 PRISM CURTAIN
  //    100% Pure Warm Optical Spectrum (champagne-ivory -> champagne-gold -> honey-gold -> molten amber -> bronze; ZERO lilac/grey mud!)
  // =========================================================================
  float rightReach = mix(0.30, 0.80, clamp(rightGain, 0.0, 1.0));
  float rightMask = smoothstep(1.778 - rightReach - 0.28, 1.778 - rightReach * 0.26, p.x + 0.05 * hC);
  if (rightMask > 0.0005) {
    vec2  rFocus = vec2(1.69 - 0.19 * rightGain - 0.03 * sPh, rightY);
    float rSpanU = 0.42 + 0.38 * rightGain;
    float rSpanV = 0.19 + 0.14 * rightGain;

    vec3 rightCaustic = opticalGlassCurtain(
      p, ph + 0.8, rFocus, rightAng, 0.28, 1.0, rSpanU, rSpanV, gradNorm, hC, 0.064,
      vec3(2.04, 1.76, 1.08),  // Luminous warm champagne-ivory refraction highlight
      vec3(2.12, 1.40, 0.36),  // Radiant warm champagne-gold
      vec3(2.06, 0.98, 0.09),  // Pure molten honey-gold
      vec3(1.86, 0.54, 0.018), // Rich burnished molten amber
      vec3(1.18, 0.24, 0.006), // Deep golden-bronze shadow (ZERO crimson, ZERO grey-lilac!)
      vec3(1.06, 0.42, 0.022)  // Clean warm golden-amber optical halation apron
    );

    vec2  rFocus2 = vec2(1.71 - 0.13 * rightGain, rightY * 0.36 - 0.36 * w120 + 0.26 * w180 - 0.16 * w60);
    float rAng2   = -1.72 + 0.26 * sPh - 0.18 * cPh;
    vec3 rightBounce = opticalGlassCurtain(
      p, ph + 2.2, rFocus2, rAng2, -0.24, 1.0, 0.40 + 0.23 * rightGain, 0.17 + 0.09 * rightGain, gradNorm, hC, 0.054,
      vec3(1.98, 1.62, 0.86),
      vec3(2.06, 1.26, 0.24),
      vec3(1.98, 0.88, 0.06),
      vec3(1.74, 0.46, 0.014),
      vec3(1.08, 0.20, 0.005),
      vec3(0.92, 0.34, 0.016)
    );

    // Cohesive luminous warm golden-amber barrel glow hugging right rim (keeps f0 right edge cleanly golden-amber, never dim brown!)
    float dxR = max(0.0, 1.7778 - p.x);
    float rEdgeApron = exp(-pow(dxR / (0.13 + 0.19 * rightGain), 2.0) * 1.62)
                     * exp(-pow((p.y - rightY * 0.86) / (0.44 + 0.26 * rightGain), 2.0))
                     * (0.82 + 0.18 * hC);
    vec3 rightBarrelGlow = (vec3(0.84, 0.34, 0.014) * 0.54 + vec3(1.62, 0.88, 0.10) * pow(rEdgeApron, 1.60) * 0.48) * rEdgeApron;

    col += (rightCaustic * 0.92 + rightBounce * 0.48 + rightBarrelGlow * 0.58) * glassFocus * rightMask * rightGain;
  }

  // =========================================================================
  // 5) OPTICALLY INTEGRATED HORIZONTAL CYLINDRICAL ANAMORPHIC STREAKS
  //    Soft parallel translucent ribbon gliding smoothly from incandescent hotspot (ZERO spear-tip!)
  // =========================================================================
  float leftStreakGate  = smoothstep(-0.18, -0.96, p.x);
  float rightStreakGate = smoothstep( 0.18,  0.96, p.x);

  // Streak 1: Upper-Left Glacial Sapphire Streak (f0 & f60 ONLY)
  vec2 crestUL = vec2(-1.44 + 0.08 * sPh + 0.04 * cPh, 0.40 + 0.14 * sPh + 0.04 * c2Ph);
  float sGainUL = 0.86 * w0 + 1.00 * w60;
  if (sGainUL > 0.005) {
    col += anamorphicGlassStreak(
      p, crestUL, 1.32, leftStreakGate,
      vec3(1.96, 2.12, 2.25), vec3(0.92, 1.66, 2.20), vec3(0.06, 0.62, 1.98), 0.90
    ) * sGainUL * 0.66;
  }

  // Streak 2: Lower-Left Silver-Sapphire Streak (PEAKS f180 + refined shorter counterpoint at f120)
  vec2 crestLL = vec2(-1.50 - 0.05 * cPh - 0.06 * sPh, -0.34 - 0.12 * sPh - 0.04 * cPh);
  float sGainLL = 0.46 * w120 + 0.94 * w180;
  if (sGainLL > 0.005) {
    col += anamorphicGlassStreak(
      p, crestLL, 1.46 + 0.44 * w120, leftStreakGate,
      vec3(1.88, 2.06, 2.22), vec3(0.78, 1.54, 2.16), vec3(0.04, 0.52, 1.92), 0.84
    ) * sGainLL * 0.62;
  }

  // Streak 3: Upper-Mid-Right Hero Champagne-Amber Streak (HERO f120 + warm TR corner glint at f180)
  vec2 crestMR = vec2(1.40 - 0.08 * cPh + 0.06 * sPh, 0.30 - 0.26 * sPh - 0.06 * cPh);
  float sGainMR = 1.00 * w120 + 0.48 * w180;
  if (sGainMR > 0.005) {
    col += anamorphicGlassStreak(
      p, crestMR, 1.30 + 0.42 * w180, rightStreakGate,
      vec3(2.24, 2.02, 1.48), vec3(2.14, 1.56, 0.62), vec3(1.88, 0.78, 0.06), 0.92
    ) * sGainMR * 0.68;
  }

  // Streak 4: Lower-Right Dual-Temp Peak Golden-Amber Streak (f60 ONLY)
  vec2 crestLR = vec2(1.40 + 0.04 * cPh - 0.08 * sPh, -0.44 - 0.06 * sPh + 0.04 * c2Ph);
  float sGainLR = 1.00 * w60;
  if (sGainLR > 0.005) {
    col += anamorphicGlassStreak(
      p, crestLR, 1.32, rightStreakGate,
      vec3(2.22, 1.96, 1.36), vec3(2.10, 1.46, 0.52), vec3(1.84, 0.70, 0.04), 0.90
    ) * sGainLR * 0.66;
  }

  // =========================================================================
  // 6) SOFT-FILLED TRANSLUCENT 2.0:1 SHOT-ON-GLASS ANAMORPHIC LENS BOKEH CLUSTERS
  //    Single unified tint, ~90% convex filled optical interior + subtle +13% edge kiss + varied DoF blur & translucency
  // =========================================================================
  // Left Bokeh A: Upper-Left Large Soft Background Sapphire Bokeh (f0 + f60 peak, low-opacity dreamy defocus!)
  vec2 bL1 = vec2(-1.28 + 0.08 * sPh + 0.04 * cPh, 0.50 + 0.08 * sPh - 0.04 * cPh);
  float gL1 = 0.68 * w0 + 0.96 * w60;
  if (gL1 > 0.005) {
    col += anamorphicGlassBokeh(
      p, bL1, 0.132, 0.44,
      vec3(0.14, 0.70, 1.86), vec3(0.025, 0.28, 1.15), hC
    ) * gL1 * 0.21;
  }

  // Left Bokeh B: Far-Left Medium Softly-Defined Ice-Sapphire Bokeh (f120/f60 focal bokeh inside sapphire curtain!)
  vec2 bL2 = vec2(-1.46 + 0.06 * sPh - 0.03 * cPh, 0.00 + 0.30 * sPh - 0.10 * cPh);
  float gL2 = 0.42 * w0 + 0.78 * w60 + 0.68 * w120;
  if (gL2 > 0.005) {
    col += anamorphicGlassBokeh(
      p, bL2, 0.088, 0.29,
      vec3(0.32, 1.02, 1.98), vec3(0.04, 0.38, 1.28), hC
    ) * gL2 * 0.24;
  }

  // Left Bokeh C: Lower-Left Large Ultra-Soft Background Cobalt-Ice Bokeh (dreamy atmospheric defocus at f180 & f120!)
  vec2 bL3 = vec2(-1.34 - 0.06 * cPh + 0.05 * s2Ph, -0.46 - 0.10 * sPh + 0.04 * cPh);
  float gL3 = 0.44 * w120 + 0.96 * w180;
  if (gL3 > 0.005) {
    col += anamorphicGlassBokeh(
      p, bL3, 0.152, 0.50,
      vec3(0.10, 0.58, 1.78), vec3(0.02, 0.24, 1.08), hC
    ) * gL3 * 0.18;
  }

  // Left Bokeh C2: Medium Softly-Defined Translucent Sapphire Companion (layered DoF overlap inside f180!)
  vec2 bL4 = vec2(-1.46 - 0.05 * sPh, -0.22 - 0.08 * sPh);
  float gL4 = 0.84 * w180;
  if (gL4 > 0.005) {
    col += anamorphicGlassBokeh(
      p, bL4, 0.094, 0.31,
      vec3(0.28, 0.96, 1.96), vec3(0.035, 0.32, 1.20), hC
    ) * gL4 * 0.26;
  }

  // Right Bokeh D: Upper-Mid-Right Medium Softly-Defined Champagne-Amber Hero Bokeh (f120 focal bokeh & f180 TR corner!)
  vec2 bR1 = vec2(1.26 - 0.08 * cPh - 0.06 * sPh, 0.22 - 0.32 * sPh - 0.04 * c2Ph);
  float gR1 = 1.00 * w120 + 0.70 * w180;
  if (gR1 > 0.005) {
    col += anamorphicGlassBokeh(
      p, bR1, 0.124, 0.34,
      vec3(2.04, 1.32, 0.30), vec3(1.08, 0.46, 0.03), hC
    ) * gR1 * 0.26;
  }

  // Right Bokeh D2: Softly-Feathered Corner Companion for f180 TR prism glint (low-opacity layered DoF pair!)
  vec2 bR4 = vec2(1.44 - 0.04 * sPh, 0.56 - 0.12 * sPh);
  float gR4 = 0.80 * w180;
  if (gR4 > 0.005) {
    col += anamorphicGlassBokeh(
      p, bR4, 0.090, 0.42,
      vec3(2.08, 1.46, 0.44), vec3(1.16, 0.52, 0.04), hC
    ) * gR4 * 0.22;
  }

  // Right Bokeh E: Lower-Right Large Ultra-Soft Background Honey-Amber Bokeh (dreamy low-opacity DoF bokeh at f60 & f120!)
  vec2 bR2 = vec2(1.28 + 0.06 * cPh - 0.08 * sPh, -0.44 - 0.10 * sPh + 0.05 * c2Ph);
  float gR2 = 0.98 * w60 + 0.72 * w120;
  if (gR2 > 0.005) {
    col += anamorphicGlassBokeh(
      p, bR2, 0.144, 0.48,
      vec3(1.94, 1.06, 0.16), vec3(1.02, 0.40, 0.02), hC
    ) * gR2 * 0.19;
  }

  // Right Bokeh F: Small Softly-Defined Champagne-Gold Accent Bokeh (layered translucent overlap at f120 & f60!)
  vec2 bR3 = vec2(1.36 - 0.06 * cPh + 0.04 * sPh, -0.04 - 0.30 * sPh + 0.06 * cPh);
  float gR3 = 0.80 * w60 + 0.94 * w120;
  if (gR3 > 0.005) {
    col += anamorphicGlassBokeh(
      p, bR3, 0.084, 0.28,
      vec3(2.10, 1.58, 0.58), vec3(1.20, 0.56, 0.05), hC
    ) * gR3 * 0.25;
  }

  // =========================================================================
  // 7) SPOTLESS 72-78% CENTRAL #000000 SCREEN SANCTUARY + FILMIC ROLLOFF + 35MM MICRO-GRAIN + TPDF DITHER
  // =========================================================================
  vec2 cNorm = vec2((p.x + 0.05 * hC) / 1.00, (p.y + 0.04 * hC) / 0.94);
  float centerSanctuary = smoothstep(0.68, 1.24, length(cNorm));
  col *= centerSanctuary;

  // Pure #000000 Screen-blend floor gate (smooth C1 transition so dark tails vanish with zero abrupt edge!)
  float rawLum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col *= smoothstep(0.0025, 0.022, rawLum);

  // ACES Filmic tone mapping + silky photographic highlight shoulder (guarantees ymax <= 243, clip252Pct == 0.0%)
  col = acesFilm(col * 0.96);
  col = col / (1.0 + col * 0.145);
  col = pow(max(col, vec3(0.0)), vec3(1.0 / 2.2));

  // Periodic luminance-gated 35mm cinema dye-cloud optical micro-grain (bit-exact f0 == f240 via mod 240)
  float outLum = dot(col, vec3(0.299, 0.587, 0.114));
  float grainEnv = smoothstep(0.012, 0.105, outLum) * (1.0 - 0.36 * smoothstep(0.74, 0.96, outLum));
  float fLoop = mod(floor(uFrame + 0.5), 240.0);
  vec2 gCell = floor(px * 0.5);
  float gR = hash12(gCell + vec2(fLoop * 13.7, fLoop * 7.3))
           - hash12(gCell + vec2(fLoop * 5.9 + 31.1, fLoop * 17.1 + 19.4));
  float gG = hash12(gCell + vec2(fLoop * 11.3 + 47.2, fLoop * 9.7 + 11.8))
           - hash12(gCell + vec2(fLoop * 3.7 + 71.9, fLoop * 19.3 + 29.1));
  float gB = hash12(gCell + vec2(fLoop * 7.1 + 91.4, fLoop * 15.1 + 53.6))
           - hash12(gCell + vec2(fLoop * 17.9 + 13.5, fLoop * 5.3 + 83.2));
  vec3 filmGrain = mix(vec3(gR), vec3(gR, gG, gB), 0.26) * 0.0135 * grainEnv;
  col += filmGrain;

  // Luminance-gated TPDF anti-banding dither (keeps #000000 void bit-exact RGB(0,0,0) while crushing CAMBI!)
  float ditherMask = smoothstep(0.003, 0.018, outLum);
  float dA = hash12(px + vec2(0.41, 0.79));
  float dB = hash12(px + vec2(17.13, 9.27));
  col += vec3((dA - dB) * (1.65 / 255.0) * ditherMask);

  col = clamp(col, vec3(0.0), vec3(243.0 / 255.0));
  fragColor = vec4(col, 1.0);
}
`);

export const SCENE_META = {
  id: 'n29_02',
  filename: 'Cinematic blue amber anamorphic glass light leaks on black 4K loop.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  profile: 'vfx_overlay',
  overlayBg: 'black',
  mode: 'dark',
  loop: true,
  monochrome: false,
  genre: 'vfx_overlays',
  archetypeUsed: 'arch_vfx_black_overlay',
  lightingGrammar: 'L8_EMISSIVE_OVERLAY_BLACK',
};
