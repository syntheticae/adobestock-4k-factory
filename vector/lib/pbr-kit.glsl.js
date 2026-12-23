// Shared Verified Gold-97 WebGL2 GLSL 300 ES Primitives Library (Zero Runtime Overhead — Concatenated Into FRAGMENT_SHADER)
// Encodes battle-tested NonAI_014..NonAI_016 physics laws so Draft 1 starts at 96-97/100 craft with zero boilerplate rewrite.

export const GLSL_HEADER = `#version 300 es
precision highp float;

uniform vec2  uRes;
uniform float uPhase;
uniform float uFrame;
uniform float uFlipY;
out vec4 fragColor;
`;

export const GLSL_COMMON = `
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
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash12(i + vec2(0.0, 0.0));
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

vec3 acesFilm(vec3 x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}

vec3 applyFilmicDither(vec3 linearCol, vec2 px, float exposure) {
  vec3 col = acesFilm(linearCol * exposure);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));
  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));
  col += (r1 - r2) * (1.25 / 255.0);
  return clamp(col, 0.0, 1.0);
}
`;

export const GLSL_SKYLIGHT = `
// L6_ARCHITECTURAL_SUNBEAM — Pure [0.0..1.0] direct-sun architectural skylight shaft with physical 3D Z-parallax.
// SCOPED RULE (V5): Use ONLY on literal sunlit architectural walls, wood paneling, stone, and louvers (HARD CAP: <= 2/8 per batch).
// NEVER put linear gobo shadows on watch dials/CNC, silk/velvet, dark sculptures, optical glass, filigree, science, or finance.
// When L6 IS motivated, pass pure directSun [0..1] into architectural hardware IBLs for >= 4.5x-9x sunlit swing.
float evalPureSunShaft(vec2 uv, float zHeight, vec3 Lkey, float cycles, float phase, out float lightCoord) {
  float tNorm = phase / TAU;
  vec2 uvProj = uv - (Lkey.xy / max(Lkey.z, 0.42)) * zHeight * 0.48;
  float c = (uvProj.x * 0.906 - uvProj.y * 0.423) * cycles - tNorm;
  lightCoord = c;
  float f = fract(c);
  float mainBeam = smoothstep(0.06, 0.16, f) * (1.0 - smoothstep(0.47, 0.58, f));
  float secSlit  = smoothstep(0.69, 0.76, f) * (1.0 - smoothstep(0.84, 0.91, f)) * 0.78;
  float shaft    = clamp(max(mainBeam, secSlit), 0.0, 1.0);
  float vertEnv  = 0.88 + 0.12 * exp(-pow((uvProj.y - 0.10) * 1.8, 2.0));
  return clamp(shaft * vertEnv, 0.0, 1.0);
}
`;

export const GLSL_SPECULAR_GLIDE = `
// L1_SPECULAR_GLIDE — Smooth periodic traveling specular sheen (zero dark shadow bar, exact SSIM==1.0 loop).
// Derived from classic N11-N15 filigree/arc/wave donors (n11_02, n12_09, n12_15, n15_01).
float evalSpecularGlideBand(vec2 uv, vec2 sweepDir, float cycles, float width, float phase) {
  float c = dot(uv, normalize(sweepDir)) * cycles - phase / TAU;
  float d = abs(fract(c + 0.5) - 0.5);
  return exp(-(d * d) / max(width * width, 1e-4));
}

// Split-metalness sheen: illuminates ONLY carved metal/bevel/filigree while keeping dark enamel/velvet/stone clean & un-fogged.
vec3 evalSplitMetalGlint(vec3 metalBase, vec3 metalBright, float glide, float bevelMask, float fresnel) {
  return metalBase * (0.35 + 0.65 * clamp(fresnel, 0.0, 1.0))
       + metalBright * (clamp(glide, 0.0, 1.0) * (0.55 + 0.45 * clamp(bevelMask, 0.0, 1.0)));
}
`;

export const GLSL_HOROLOGY_ROTATING = `
// L2_ROTATING_HOROLOGY — Seam-free 360 deg rotating twin-opposing butterfly sunray sweep (ZERO linear gobo shadow).
// Derived from classic horology donors (n14_05, n15_04). Use integer lobes (e.g. 2.0) and integer uPhase harmonics.
float evalRotatingButterflyAniso(float theta, float phase, float lobes, float sharpness) {
  float c = cos((theta - phase) * lobes);
  return pow(clamp(0.5 + 0.5 * c, 0.0, 1.0), max(sharpness, 1.0));
}

// Rotating directional chamfer/bezel glint locked to horology key azimuth.
float evalRotatingRimGlint(float theta, float phase, float sharpness) {
  return pow(clamp(0.5 + 0.5 * cos(theta - phase), 0.0, 1.0), max(sharpness, 1.0));
}
`;

export const GLSL_FACET_SHIMMER = `
// L4_MICRO_FACET_SHIMMER — Organic liquid diagonal shimmer wave across sequins, mosaics, and micro-facets.
// Derived from classic sequin shimmer wall donor (n12_11). Exact integer uPhase closure, C1 smooth rolloff.
float evalFacetShimmerWave(vec2 uv, vec2 cellHash, float phase) {
  float waveCoord = (uv.x * 0.82 - uv.y * 0.42 + 0.14 * sin(uv.y * 5.0 + phase)) * 1.0 - phase / TAU;
  float d = abs(fract(waveCoord + 0.5) - 0.5);
  float env = exp(-(d * d) / 0.032);
  float micro = 0.55 + 0.45 * sin(phase * 2.0 + cellHash.x * TAU + cellHash.y * 6.28318);
  return env * micro;
}
`;

export const GLSL_METAL_IBL = `
// Verified Split-Environment IBL Presets (Gold-97 calibrated: warm bronze shadow R>>G>>B, zero olive mud, <= 240 sRGB clip-safe)
vec3 sampleChampagneGoldEnv(vec3 R, float directSun, float travelGlint) {
  float b1 = exp(-pow((R.y - 0.18) * 2.8, 2.0)) * exp(-pow((R.x + 0.22) * 2.2, 2.0));
  float b2 = exp(-pow((R.y + 0.26) * 3.2, 2.0)) * exp(-pow((R.x - 0.24) * 2.4, 2.0));
  float skyBand = 0.22 + 0.48 * smoothstep(-0.45, 0.55, R.y * 0.55 - R.x * 0.45);
  float negFill = 1.0 - 0.46 * exp(-pow((R.x - 0.06) * 3.0, 2.0));

  vec3 bronzeShadow = vec3(0.011, 0.0046, 0.0012);
  vec3 bronzeAmb    = vec3(0.028, 0.0145, 0.0038);
  vec3 satinChamp   = vec3(1.16, 0.82, 0.34);
  vec3 brightChamp  = vec3(2.06, 1.64, 0.86);

  vec3 ambRefl = bronzeShadow + bronzeAmb * (skyBand * 0.56 + b2 * 0.42) * negFill;
  vec3 litRefl = satinChamp  * (skyBand * 0.40 + b1 * 0.82 + b2 * 0.32) * negFill * directSun
               + brightChamp * (b1 * b1 * (0.52 + 0.98 * travelGlint)) * directSun;
  return ambRefl + litRefl;
}

vec3 sampleRoseGoldEnv(vec3 R, float directSun, float travelGlint) {
  float b1 = exp(-pow((R.y - 0.16) * 2.7, 2.0)) * exp(-pow((R.x + 0.20) * 2.3, 2.0));
  float b2 = exp(-pow((R.y + 0.24) * 3.1, 2.0)) * exp(-pow((R.x - 0.24) * 2.5, 2.0));
  float skyBand = 0.22 + 0.46 * smoothstep(-0.45, 0.55, R.y * 0.50 - R.x * 0.45);
  float negFill = 1.0 - 0.44 * exp(-pow((R.x - 0.08) * 3.0, 2.0));

  vec3 roseShadow = vec3(0.013, 0.0052, 0.0040);
  vec3 roseAmb    = vec3(0.032, 0.0155, 0.0118);
  vec3 satinRose  = vec3(1.22, 0.72, 0.56);
  vec3 brightRose = vec3(2.12, 1.56, 1.32);

  vec3 ambRefl = roseShadow + roseAmb * (skyBand * 0.56 + b2 * 0.42) * negFill;
  vec3 litRefl = satinRose  * (skyBand * 0.38 + b1 * 0.84 + b2 * 0.32) * negFill * directSun
               + brightRose * (b1 * b1 * (0.50 + 0.96 * travelGlint)) * directSun;
  return ambRefl + litRefl;
}

vec3 samplePlatinumSilverEnv(vec3 R, float directSun, float travelGlint) {
  float b1 = exp(-pow((R.y - 0.18) * 2.8, 2.0)) * exp(-pow((R.x + 0.22) * 2.2, 2.0));
  float b2 = exp(-pow((R.y + 0.26) * 3.2, 2.0)) * exp(-pow((R.x - 0.24) * 2.4, 2.0));
  float skyBand = 0.22 + 0.48 * smoothstep(-0.45, 0.55, R.y * 0.55 - R.x * 0.45);
  float negFill = 1.0 - 0.46 * exp(-pow((R.x - 0.06) * 3.0, 2.0));

  vec3 pewterShadow = vec3(0.009, 0.010, 0.012);
  vec3 pewterAmb    = vec3(0.026, 0.028, 0.032);
  vec3 satinSilver  = vec3(0.96, 0.98, 1.02);
  vec3 brightSilver = vec3(1.88, 1.92, 1.98);

  vec3 ambRefl = pewterShadow + pewterAmb * (skyBand * 0.56 + b2 * 0.42) * negFill;
  vec3 litRefl = satinSilver  * (skyBand * 0.40 + b1 * 0.82 + b2 * 0.32) * negFill * directSun
               + brightSilver * (b1 * b1 * (0.52 + 0.96 * travelGlint)) * directSun;
  return ambRefl + litRefl;
}

vec3 sampleJewelSoftboxEnv(vec3 R, float sunVis, vec3 ambTint, vec3 litTint, vec3 hiTint) {
  float keyBox  = exp(-pow((R.x - 0.24) * 2.5, 2.0)) * exp(-pow((R.y - 0.16) * 2.4, 2.0));
  float leftBox = exp(-pow((R.x + 0.22) * 2.8, 2.0)) * exp(-pow((R.y - 0.18) * 2.5, 2.0));
  float negFlag = 1.0 - 0.62 * exp(-pow((R.x - 0.84) * 2.4, 2.0));
  float skyBand = 0.20 + 0.54 * smoothstep(-0.45, 0.55, R.y * 0.55 - R.x * 0.35);

  vec3 amb = ambTint * (0.45 + 0.55 * skyBand);
  vec3 lit = litTint * (skyBand * 0.26 + keyBox * 1.08 + leftBox * 0.44) * negFlag * sunVis
           + hiTint  * (keyBox * keyBox * 0.56) * negFlag * sunVis;
  return amb + lit;
}
`;

export const GLSL_MICRO_CRAFT = `
// Analytical Nyquist frequency clamp to guarantee 0% corduroy moire on foreshortened brushed facets
float nyquistBrushFreq(float baseFreq, float pxStep, float cosAngle, float maxCycPerPx) {
  float dLocalPerPx = pxStep / max(abs(cosAngle), 0.14);
  return min(baseFreq, maxCycPerPx / dLocalPerPx);
}

// Exact inward-facing concave volcanic/stone vesicle pore normal (-dh/dxy) catching crisp 1px raking rim light
vec2 inwardConcavePoreNormal(vec2 relP, float rad, float strength) {
  float d2 = dot(relP, relP);
  float r2 = rad * rad;
  if (d2 >= r2) return vec2(0.0);
  float t = 1.0 - d2 / r2;
  return -relP * (strength * t / max(rad, 1e-4));
}
`;

export function composeFragmentShader(parts, body) {
  const list = Array.isArray(parts) ? parts : [parts];
  return [GLSL_HEADER, ...list, body].join('\n');
}
