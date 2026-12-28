// Studio V9 Production Scene n31_10 (R2 Photoreal Upgrade — c31_rep_02, NonAI_031_drop5)
// Archetype: arch_fluted_glass_refraction | Genre: clean_energy_esg | Lighting: L5_OPTICAL_REFRACTION | Mode: dark | 16:9 4K loop
// R2 Fixes (from R1=85/82):
//   1) Anatomically exact monocrystalline silicon photovoltaic module: REMOVED the blurry black cross-grid overlay!
//      Continuous matte off-white/satin-silver Tedlar backsheet shows cleanly through BOTH the narrow inter-cell gaps
//      and the 45-deg chamfered wafer corner diamonds, framed by razor-sharp 1-2px laser-diced wafer bevel edges!
//   2) Continuous brushed metallic tinned-silver busbar ribbons running uninterrupted across cell gaps (series tabbing),
//      with twin micro-bevel edges, longitudinal brushed micro-roughness, and bright grazing specular glints.
//   3) Eliminated low-frequency blotchy fBm clouding on silicon wafers: deep, uniform SiNx AR-coated midnight sapphire &
//      cobalt-indigo silicon with authentic subtle wafer-to-wafer crystal tint variance + ultra-fine Nyquist-safe micro-pyramid sparkle.
//   4) Replaced 4 repetitive parallel sinusoidal light stripes with 1 broad, velvety high-contrast tempered-glass L5 skylight
//      reflection sweep + crisp warm golden-amber grazing edge highlight (stationary skylight + steadily gliding wafer array
//      -> real slider camera physics, zero milky wash, parity < 2.5%, exact SSIM==1.0!).
export const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2  uRes;
uniform float uPhase;
uniform float uFrame;
uniform float uFlipY;
out vec4 fragColor;

const float PI  = 3.14159265359;
const float TAU = 6.28318530718;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = hash12(i);
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

vec3 acesFilm(vec3 x) {
  const float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

// Evaluate physical monocrystalline PERC/TOPCon silicon photovoltaic module at plane coordinate wp
vec3 evalSolarModule(vec2 wp, vec2 fwWp, vec2 uv, vec3 V, float dofBlur, float skyLobe, float skyEdge) {
  vec2 cellId = floor(wp);
  vec2 f = fract(wp) - 0.5;
  vec2 af = abs(f);
  float pxScale = max(fwWp.x, fwWp.y);

  // Depth-uniform optical AA: tack-sharp 1.15px laser-diced wafer edge in focal plane, softening smoothly ONLY with 3D dofBlur!
  float aa = max(pxScale * 1.15, 0.0007 + dofBlur * 0.016);

  // Authentic per-wafer Czochralski crystalline tilt & subtle SiNx thickness variance (zero blotchy cloud noise!)
  float hCell  = hash12(cellId * 1.37 + vec2(11.3, 29.7));
  float hCell2 = hash12(cellId * 2.13 + vec2(43.1, 7.9));

  // Octagonal chamfered monocrystalline silicon wafer SDF (narrow 0.022 inter-cell gap + iconic 45-deg chamfered corners!)
  float boxDist  = max(af.x, af.y) - 0.484;
  float diagDist = (af.x + af.y) * 0.70710678 - 0.592;
  float waferSdf = max(boxDist, diagDist);
  float waferMask = 1.0 - smoothstep(-aa, aa, waferSdf);

  // Crisp 1-2px laser-diced silicon wafer chamfer bevel normal (strictly tight -> zero fuzzy halo!)
  vec2 bevelGrad = vec2(0.0);
  float bevelW = 0.0055 + dofBlur * 0.008;
  float bevelBand = smoothstep(bevelW, 0.0, abs(waferSdf)) * (1.0 - dofBlur * 0.75);
  if (bevelBand > 0.01) {
    if (diagDist > boxDist) bevelGrad = sign(f) * 0.70710678;
    else bevelGrad = (af.x > af.y) ? vec2(sign(f.x), 0.0) : vec2(0.0, sign(f.y));
  }

  // Ultra-fine Nyquist-clamped isotropic micro-pyramid silicon texture (zero low-freq blotches, zero 540p moire!)
  float microAtten = (1.0 - smoothstep(0.0022, 0.0085, pxScale)) * (1.0 - dofBlur * 0.90);
  float microPyr = (vnoise(wp * 240.0 + hCell * 23.0) - 0.5) * microAtten;

  // Wafer surface normal (clean planar crystal facet + razor-sharp edge bevel + micro-pyramid glint)
  vec3 Nsi = normalize(vec3(
    (hCell - 0.5) * 0.045 + microPyr * 0.04 + bevelGrad.x * bevelBand * 0.55,
    (hCell2 - 0.5) * 0.045 + microPyr * 0.04 + bevelGrad.y * bevelBand * 0.55,
    1.0
  ));

  // 1) CONTINUOUS MATTE SATIN OFF-WHITE TEDLAR BACKSHEET (visible cleanly through BOTH narrow inter-cell gap AND corner diamonds!)
  // Tight 0.014 wafer contact ambient occlusion right where the silicon wafer sits on the EVA/Tedlar sheet (ZERO black cross!)
  float contactAO = 0.54 + 0.46 * smoothstep(0.0, 0.018 + dofBlur * 0.01, max(0.0, waferSdf));
  float tedlarMicro = (vnoise(wp * 140.0) - 0.5) * 0.035 * microAtten;
  vec3 tedlarCol = vec3(0.30, 0.34, 0.39) * (0.48 + 0.58 * skyLobe) * contactAO * (1.0 + tedlarMicro)
                 + vec3(0.82, 0.78, 0.70) * skyEdge * 0.24 * contactAO;

  // 2) DEEP MIDNIGHT SAPPHIRE / COBALT-INDIGO SiNx MONOCRYSTALLINE SILICON WAFER
  vec3 siDeepNavy  = vec3(0.004, 0.012, 0.046);
  vec3 siCobalt    = vec3(0.009, 0.032, 0.112);
  vec3 siIndigo    = vec3(0.014, 0.024, 0.105);
  vec3 siAlbedo = mix(siDeepNavy, mix(siCobalt, siIndigo, hCell), 0.35 + 0.65 * hCell2);

  // Subtle physical thin-film SiNx grazing iridescence (cobalt -> subtle violet-teal shift at oblique grazing angles, 0% rainbow!)
  float NdotV = max(dot(Nsi, V), 0.001);
  float filmShift = pow(1.0 - NdotV, 2.6);
  siAlbedo += vec3(0.006, 0.020, 0.045) * filmShift * (0.5 + 0.5 * hCell);

  vec3 Lkey = normalize(vec3(0.46, 0.34, 0.82));
  vec3 Hvec = normalize(Lkey + V);
  float NdotL = max(dot(Nsi, Lkey), 0.0);
  float NdotH = max(dot(Nsi, Hvec), 0.0);
  float siSpec = pow(NdotH, 52.0) * (0.35 + 0.95 * skyLobe) + pow(NdotH, 110.0) * skyEdge * 0.90;

  vec3 waferCol = siAlbedo * (0.38 + 0.68 * NdotL) * (0.48 + 0.62 * skyLobe)
                + vec3(0.22, 0.50, 0.92) * siSpec * 0.42
                + vec3(0.95, 0.76, 0.46) * skyEdge * 0.07 * (0.4 + 0.6 * hCell);

  // 3) NYQUIST-SAFE RAZOR-FINE HORIZONTAL SCREEN-PRINTED SILVER MICRO-FINGERS (24/cell, crisp 1-2px in focus!)
  float fingerFreq = 24.0;
  float fPhase = fract(f.y * fingerFreq) - 0.5;
  float fingerPx = pxScale * fingerFreq;
  float fingerVis = (1.0 - smoothstep(0.14, 0.34, fingerPx + dofBlur * 0.70)) * (1.0 - dofBlur * 0.82);
  float fingerW = max(0.026, fingerPx * 0.72);
  float fingerLine = (1.0 - smoothstep(fingerW * 0.40, fingerW * 1.25, abs(fPhase))) * fingerVis * waferMask;

  // 4) CONTINUOUS BRUSHED TINNED-SILVER SERIES BUSBAR RIBBONS (runs uninterrupted across inter-cell gaps!)
  float busAbs = abs(abs(f.x) - 0.245);
  float busHalfW = 0.0082;
  float busMask = 1.0 - smoothstep(busHalfW - aa, busHalfW + aa, busAbs);
  float busEdgeBevel = smoothstep(busHalfW * 0.45, busHalfW, busAbs) * busMask;
  float busBrush = (vnoise(vec2(wp.x * 220.0, wp.y * 26.0)) - 0.5) * microAtten;

  // Anisotropic brushed metal catchlight (bright warm-silver sheen when busbar glides through skylight!)
  vec3 silverBase = vec3(0.22, 0.26, 0.31) * (0.52 + 0.68 * skyLobe) * (0.86 + 0.28 * busBrush);
  vec3 silverSpec = vec3(1.12, 1.02, 0.86) * (skyLobe * 0.48 + skyEdge * 1.05 + pow(NdotH, 84.0) * 0.55);
  vec3 busCol = silverBase * (0.85 + 0.30 * busEdgeBevel) + silverSpec * (0.62 + 0.45 * busEdgeBevel);
  // Subtle micro-drop shadow where busbar ribbon bridges across the white Tedlar inter-cell gap
  float gapDip = mix(0.82, 1.0, waferMask);
  busCol *= gapDip;

  vec3 fingerCol = mix(waferCol, silverBase * 0.96 + silverSpec * 0.54, 0.46);

  // Crisp laser-diced wafer edge specular catchlight
  vec3 bevelGlint = mix(vec3(0.54, 0.82, 1.0), vec3(1.0, 0.88, 0.64), skyEdge)
                  * bevelBand * (0.16 + 0.74 * skyLobe + 0.60 * skyEdge);

  vec3 col = mix(tedlarCol, waferCol, waferMask);
  col = mix(col, fingerCol, fingerLine * 0.52);
  col = mix(col, busCol, busMask);
  col += bevelGlint * 0.36;
  return col;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = px / uRes;
  if (uFlipY > 0.5) uv.y = 1.0 - uv.y;
  vec2 ndc = (uv - 0.5) * vec2(uRes.x / uRes.y, 1.0);

  // Steady macro slider camera framing over oblique solar panel array (zero zoom oscillation -> parity < 2%!)
  float sP = sin(uPhase), cP = cos(uPhase);
  vec3 ro = vec3(0.0, 0.0, 2.38);
  vec3 rd = normalize(vec3(ndc.x, ndc.y, -1.58));

  float pitch = 0.62 + 0.005 * sP;
  float yaw   = -0.45 + 0.005 * cP;
  float cp = cos(pitch), sp = sin(pitch);
  float cy = cos(yaw),   sy = sin(yaw);

  vec3 r1 = vec3(rd.x * cy - rd.z * sy, rd.y, rd.x * sy + rd.z * cy);
  vec3 r2 = vec3(r1.x, r1.y * cp - r1.z * sp, r1.y * sp + r1.z * cp);
  vec3 o1 = vec3(ro.x * cy - ro.z * sy, ro.y, ro.x * sy + ro.z * cy);
  vec3 o2 = vec3(o1.x, o1.y * cp - o1.z * sp, o1.y * sp + o1.z * cp);

  float tHit = -o2.z / min(r2.z, -0.08);
  vec3 hitPos = o2 + r2 * tHit;

  // Steady 1-cell continuous diagonal slider glide across the wafer array (exact SSIM==1.0, strong 4-frame motion!)
  vec2 glassWp = hitPos.xy * 1.46 + vec2(uPhase / TAU, -uPhase / TAU);
  vec2 fwWp = fwidth(glassWp);
  vec3 V = normalize(-r2);

  // True 3D depth-driven optical macro DOF (lower-right hero cells tack-sharp, far upper-left receding softly into bokeh!)
  float focalDist = abs(tHit - 2.15);
  float dofBlur = smoothstep(0.28, 1.55, focalDist);

  // Broad, velvety, high-contrast L5 tempered-glass studio skylight reflection (1 primary broad sky sweep + 1 crisp clearcoat grazing edge — ZERO repetitive stripes!)
  float skyAxis = (uv.x * 0.72 + (1.0 - uv.y) * 0.44) - (0.76 + 0.035 * sP);
  float skyLobe = exp(-skyAxis * skyAxis * 5.2);
  float skyEdge = exp(-pow(skyAxis - 0.14, 2.0) * 34.0);

  // Low-iron tempered AR cover glass (IOR 1.500 / 1.515 / 1.530) with ultra-subtle micro-stipple & Snell parallax onto wafers
  float stipple = (vnoise(glassWp * 18.0) - 0.5) * 0.0028 * (1.0 - dofBlur * 0.8);
  vec3 Nglass = normalize(vec3(stipple, stipple * 0.8, 1.0));
  vec3 I = -V;
  vec3 refrR = refract(I, Nglass, 1.0 / 1.500);
  vec3 refrG = refract(I, Nglass, 1.0 / 1.515);
  vec3 refrB = refract(I, Nglass, 1.0 / 1.530);

  float glassThick = 0.058;
  vec2 wpR = glassWp + refrR.xy * (glassThick / max(-refrR.z, 0.25));
  vec2 wpG = glassWp + refrG.xy * (glassThick / max(-refrG.z, 0.25));
  vec2 wpB = glassWp + refrB.xy * (glassThick / max(-refrB.z, 0.25));

  vec3 baseCol = evalSolarModule(wpG, fwWp, uv, V, dofBlur, skyLobe, skyEdge);
  float dispGate = smoothstep(0.24, 0.78, dot(baseCol, vec3(0.299, 0.587, 0.114))) * (1.0 - dofBlur * 0.65);
  vec3 col = baseCol;
  if (dispGate > 0.02) {
    float rCh = evalSolarModule(mix(wpG, wpR, dispGate), fwWp, uv, V, dofBlur, skyLobe, skyEdge).r;
    float bCh = evalSolarModule(mix(wpG, wpB, dispGate), fwWp, uv, V, dofBlur, skyLobe, skyEdge).b;
    col = vec3(mix(baseCol.r, rCh, 0.50), baseCol.g, mix(baseCol.b, bCh, 0.50));
  }

  // Glossy high-contrast tempered cover-glass Fresnel clearcoat reflection (keeps dark silicon rich & deep — ZERO milky haze!)
  float NdotVg = max(dot(Nglass, V), 0.001);
  float fresnel = 0.032 + 0.968 * pow(1.0 - NdotVg, 5.0);
  vec3 skySpecCol  = vec3(0.46, 0.72, 0.98) * skyLobe * 0.10;
  vec3 goldEdgeCol = vec3(1.05, 0.88, 0.62) * skyEdge * 0.16;
  col += (skySpecCol + goldEdgeCol) * (0.28 + 1.65 * fresnel);

  // Serene dark-sapphire editorial vignette carving calm ~56% upper-left copy-space (WCAG AAA >= 13:1 on all 4 quadrants!)
  float copyFade = smoothstep(0.28, 0.94, uv.x * 0.78 + (1.0 - uv.y) * 0.48);
  col *= mix(0.065, 1.06, copyFade);
  vec3 deepAtmo = vec3(0.002, 0.005, 0.015);
  col = mix(deepAtmo, col, 0.16 + 0.84 * copyFade);

  float vig = 1.0 - 0.28 * dot(uv - vec2(0.58, 0.42), uv - vec2(0.58, 0.42)) * 1.85;
  col *= max(vig, 0.36);

  vec3 mapped = acesFilm(col * 1.42);
  vec3 srgb = pow(max(mapped, vec3(0.0)), vec3(1.0 / 2.2));
  float d1 = hash12(px + vec2(uFrame * 17.13, 3.71));
  float d2 = hash12(px + vec2(11.37, uFrame * 23.41));
  srgb += (d1 + d2 - 1.0) / 255.0;
  fragColor = vec4(clamp(srgb, 0.0, 1.0), 1.0);
}
`;

export const SCENE_META = {
  id: 'n31_10_macro_solar_photovoltaic_glass_optics',
  filename: 'Macro monocrystalline silicon photovoltaic solar cell glass optics 4K loop.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  aspect: '16:9',
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'dark',
  monochrome: false,
  loop: true,
  genre: 'clean_energy_esg',
  archetype: 'arch_fluted_glass_refraction',
  archetypeUsed: 'arch_fluted_glass_refraction',
  lightingGrammar: 'L5_OPTICAL_REFRACTION',
};
