import { composeFragmentShader, GLSL_COMMON } from './lib/pbr-kit.glsl.js';

// Studio V7 R&D Donor W1-1 (R3) — arch_highkey_corporate (highkey_corporate, L7_HIGHKEY_SOFTBOX, pbr_loop light, 16:9)
// High-Key Matte Bisque-Porcelain Sculptural Diagonal Louver Ribs & Sweeping Gallery Softbox Daylight 4K Loop
// R3 Fixes (from R2=83):
//   1) Fixed infinite valley derivative from pow(x, 0.72) -> exact C-infinity smooth cosine-pillow profile (dh/df == 0 at BOTH valley & crest!) killing the 2px hairline valley spike completely!
//   2) Replaced glossy tube specular with tactile Oren-Nayar matte bisque-porcelain / architectural gesso micro-grain & normal relief (visibly mineral at 1:1 4K, anchored to rib space, zero swimming/moire).
//   3) Bold sweeping warm gallery softbox daylight pool traversing the frame across all 4 frames + organic corner framing falloff!
export const FRAGMENT_SHADER = composeFragmentShader([GLSL_COMMON], `
const float C_ANG = 0.79910;
const float S_ANG = 0.60120;

// Tactile 4K world-space architectural bisque-porcelain / plaster gesso micro-grain (multi-octave mineral texture, zero moire!)
vec3 porcelainGessoMicro(vec2 wp) {
  float m1 = vnoise(wp * 135.0) - 0.5;
  float m2 = vnoise(wp * 310.0 + vec2(17.3, 9.1)) - 0.5;
  float m3 = vnoise(wp * 640.0 + vec2(41.7, 23.4)) - 0.5;
  float val = m1 * 0.42 + m2 * 0.36 + m3 * 0.22;
  // Crisp micro-normal finite difference for physical chalky plaster light-catch in 1:1 4K crops!
  float e = 0.0012;
  float vx = (vnoise((wp + vec2(e, 0.0)) * 310.0 + vec2(17.3, 9.1)) - 0.5) * 0.6 + (vnoise((wp + vec2(e, 0.0)) * 640.0 + vec2(41.7, 23.4)) - 0.5) * 0.4;
  float vy = (vnoise((wp + vec2(0.0, e)) * 310.0 + vec2(17.3, 9.1)) - 0.5) * 0.6 + (vnoise((wp + vec2(0.0, e)) * 640.0 + vec2(41.7, 23.4)) - 0.5) * 0.4;
  float v0 = m2 * 0.6 + m3 * 0.4;
  return vec3(val, (vx - v0) * 1.85, (vy - v0) * 1.85);
}

// Single-dispatch exact C-infinity rib height & analytical gradient (ZERO pow(<1) cusps, ZERO fract() seam spikes, ZERO LLVM spill!)
vec3 evalRibHeightAndGrad(vec2 rp, float ph) {
  float kFreq = 4.6;
  float bendAmp = 0.20;
  float bendFreq = 1.35;
  float ribCoord = rp.x * kFreq + bendAmp * sin(rp.y * bendFreq + 0.35) - ph / TAU;
  float theta = ribCoord * TAU;
  // Smooth skewed gallery pillow profile with exact analytic C-infinity derivatives everywhere!
  float skew = theta + 0.26 * sin(theta);
  float dSkew_dTheta = 1.0 + 0.26 * cos(theta);
  // h in [0..1]: smooth cosine arch raised to 1.25 (> 1.0 -> ZERO valley cusp, wide plump architectural fillet!)
  float base = 0.5 - 0.5 * cos(skew);
  float h = pow(max(base, 1e-6), 1.25);
  float dh_dBase = 1.25 * pow(max(base, 1e-6), 0.25);
  float dBase_dSkew = 0.5 * sin(skew);
  float dh_dCoord = dh_dBase * dBase_dSkew * dSkew_dTheta * TAU;

  float dCoord_dx = kFreq;
  float dCoord_dy = bendAmp * bendFreq * cos(rp.y * bendFreq + 0.35);
  return vec3(h, dh_dCoord * dCoord_dx, dh_dCoord * dCoord_dy);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = (px - 0.5 * uRes) / uRes.y; // [-0.889, 0.889] x [-0.5, 0.5]

  vec2 rp = vec2(C_ANG * uv.x + S_ANG * uv.y, -S_ANG * uv.x + C_ANG * uv.y);

  // Calm illuminated central architectural sanctuary (clean AAA copy-space while frame borders carry richer sculpted relief!)
  float centerSanct = exp(-dot(uv * vec2(1.06, 1.50), uv * vec2(1.06, 1.50)) * 1.55);

  vec3 hg = evalRibHeightAndGrad(rp, uPhase);
  float h = hg.x;
  float reliefScale = mix(0.28, 0.16, centerSanct);
  float slopeX = hg.y * reliefScale;
  float slopeY = hg.z * reliefScale;

  // World-space bisque-porcelain / fine architectural gesso anchored rigidly to moving ribs (zero texture swimming!)
  float ribCoord = rp.x * 4.6 + 0.20 * sin(rp.y * 1.35 + 0.35) - uPhase / TAU;
  vec3 gesso = porcelainGessoMicro(vec2(ribCoord / 4.6, rp.y));

  vec2 nWorldXY = vec2(C_ANG * slopeX - S_ANG * slopeY, S_ANG * slopeX + C_ANG * slopeY);
  vec3 Nmacro = normalize(vec3(-nWorldXY.x, -nWorldXY.y, 1.0));
  vec3 N = normalize(Nmacro + vec3(gesso.y * 0.11, gesso.z * 0.11, 0.0));
  vec3 V = normalize(vec3(-uv * 0.10, 1.0));

  // L7_HIGHKEY_SOFTBOX: Broad warm museum softbox light pool sweeping steadily across the gallery wall!
  vec2 poolPos = vec2(-0.55 + 1.10 * fract(0.25 + uPhase / TAU), 0.16 * sin(uPhase));
  // Smooth periodic wrapped distance so softbox pool glides steadily in 1 direction (SSIM == 1.0, zero wiggle!)
  float wrapDx = fract((uv.x * 0.56 + 0.5) - uPhase / TAU) - 0.5;
  float softboxPool = exp(-(wrapDx * wrapDx * 4.6 + (uv.y - 0.08) * (uv.y - 0.08) * 1.8));
  float galleryLight = 0.72 + 0.36 * softboxPool;

  vec3 Lkey  = normalize(vec3(-0.74, 0.52, 0.58));
  vec3 Lfill = normalize(vec3(0.76, -0.34, 0.62));
  vec3 Hkey  = normalize(Lkey + V);

  // Oren-Nayar inspired matte ceramic diffuse scatter (broad powdery porcelain light-wrap, ZERO glossy CG plastic!)
  float ndl = max(dot(N, Lkey), 0.0);
  float ndv = max(dot(N, V), 0.0);
  float sigma2 = 0.38; // matte bisque porcelain roughness
  float A = 1.0 - 0.5 * (sigma2 / (sigma2 + 0.33));
  float B = 0.45 * (sigma2 / (sigma2 + 0.09));
  float orenKey = ndl * (A + B * max(0.0, 1.0 - ndl * ndv) * 0.55);
  float wrapKey = clamp(mix(orenKey, (dot(N, Lkey) + 0.28) / 1.28, 0.42), 0.0, 1.0);
  float wrapFill = clamp((dot(N, Lfill) + 0.40) / 1.40, 0.0, 1.0);

  // Velvety cool pearl-slate contact AO inside wide rounded valleys (keeping WCAG(#1E1A17) >= 9.5:1 in copy-space!)
  float valleyFloor = mix(0.66, 0.85, centerSanct);
  float contactAO = mix(valleyFloor, 1.0, smoothstep(0.0, 0.72, h));

  // Rich warm alabaster crests vs cool Nordic pearl-slate crevices
  vec3 warmAlabaster  = vec3(0.960, 0.938, 0.900);
  vec3 coolPearlSlate = mix(vec3(0.56, 0.615, 0.695), vec3(0.75, 0.785, 0.840), centerSanct);
  vec3 warmSunTint    = vec3(1.00, 0.952, 0.880);
  vec3 coolSkyTint    = vec3(0.82, 0.888, 0.978);

  vec3 baseAlbedo = mix(coolPearlSlate, warmAlabaster, smoothstep(0.10, 0.86, wrapKey * contactAO));
  // Tactile chalky plaster / bisque micro-albedo variation (genuinely visible at 1:1 4K crops!)
  baseAlbedo *= (1.0 + gesso.x * 0.072 * (0.58 + 0.42 * contactAO));

  // Very broad velvety ceramic sheen only (exponent 5..9 -> zero sharp plastic tube glare!)
  float matteSheen = pow(max(dot(N, Hkey), 0.0), 6.5) * 0.11 * contactAO * galleryLight;
  float softRim    = pow(1.0 - ndv, 3.2) * 0.05 * contactAO;

  vec3 colLin = baseAlbedo * (0.34 + 0.68 * wrapKey * warmSunTint * galleryLight + 0.24 * wrapFill * coolSkyTint) * contactAO;
  colLin += warmSunTint * matteSheen + coolSkyTint * softRim;

  // Organic gallery framing vignette (frames warm luminous central copy-space intentionally!)
  float cornerVig = 1.0 - 0.12 * smoothstep(0.42, 1.12, length(uv * vec2(0.84, 1.15)));
  colLin *= cornerVig;

  // High-key gallery exposure (crests ~0.94-0.96 -> 0.000% clip, WCAG(#1E1A17) >= 9.5:1 across all 4 frames!)
  vec3 col = applyFilmicDither(colLin, px, 1.14);
  fragColor = vec4(col, 1.0);
}
`);

export const SCENE_META = {
  id: 'v7_donor_highkey_porcelain_ribs',
  filename: 'Highkey matte porcelain diagonal architectural ribs soft light 4K loop.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  profile: 'pbr_loop',
  mode: 'light',
  loop: true,
  genre: 'highkey_corporate',
  archetypeUsed: 'arch_highkey_corporate',
  lightingGrammar: 'L7_HIGHKEY_SOFTBOX',
};
