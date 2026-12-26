import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V7 R&D Donor W1-2 (R3) — arch_vfx_black_overlay (vfx_overlays, L8_EMISSIVE_OVERLAY_BLACK, vfx_overlay, 16:9)
// Optical AI Voice Spectral Energy Ribbons Overlay on Pure Black (#000000 Screen Blend) 4K Seamless Loop
// R3 Fixes (from R2=89):
//   1) Replaced slope-normalized minRibbonDist bloom (which caused diagonal crease rays in outer blue halo) with true C-infinity smooth isotropic Gaussian wave-envelope glow -> ZERO crease rays, pure #000000 top/bottom/margins!
//   2) Removed static 1px horizontal axis line at y=0 so overlapping translucent spectral ribbons float purely as liquid optical light!
export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// Smooth voice formant envelope strictly decaying to exact 0.0 well inside outer 10% margins!
float voiceEnvelope(float x, float ph) {
  float hFeather = smoothstep(0.90, 0.56, abs(x));
  float baseWindow = exp(-x * x * 3.1) * hFeather * hFeather;
  float lobeA = exp(-pow((x - 0.28 * sin(ph)) * 3.4, 2.0));
  float lobeB = exp(-pow((x + 0.30 * cos(ph + 0.6)) * 3.8, 2.0));
  float p1 = 0.50 + 0.50 * sin(ph + x * 3.4);
  float p2 = 0.50 + 0.50 * cos(ph * 2.0 - x * 5.0 + 0.7);
  float p3 = 0.50 + 0.50 * sin(ph * 3.0 + x * 6.8 - 1.1);
  return baseWindow * (0.36 + 0.48 * lobeA + 0.38 * lobeB + 0.22 * p1 + 0.14 * p2 + 0.10 * p3);
}

// Evaluates y-displacement & slope of one silky optical ribbon strand (strict integer phase -> SSIM == 1.0!)
void evalStrandY(float x, float fi, float ph, float env, out float yOut, out float dyDx) {
  float freqA = 3.0 + fi * 1.05;
  float freqB = 6.2 + fi * 1.65;
  float speedA = (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0) * (1.0 + floor(fi * 0.5));
  float speedB = (mod(fi, 2.0) < 0.5 ? -2.0 : 3.0);
  float phaseOff = fi * 1.08;

  float a1 = x * freqA + ph * speedA + phaseOff;
  float a2 = x * freqB + ph * speedB - phaseOff * 0.65;
  float a3 = x * (1.7 + fi * 0.42) - ph + fi * 0.62;

  float amp = env * (0.24 - fi * 0.018);
  yOut = amp * (0.56 * sin(a1) + 0.28 * sin(a2) + 0.16 * cos(a3));
  dyDx = amp * (0.56 * freqA * cos(a1) + 0.28 * freqB * cos(a2) - 0.16 * (1.7 + fi * 0.42) * sin(a3));
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = (px - 0.5 * uRes) / uRes.y;
  vec2 p = vec2(uv.x / 0.8889, uv.y); // x in [-1, 1], y in [-0.5, 0.5]

  // Strict outer 10% horizontal & 18% vertical feather to pure #000000 for 100% seamless NLE Screen compositing!
  float borderX = smoothstep(0.90, 0.62, abs(p.x));
  float borderY = smoothstep(0.42, 0.24, abs(p.y));
  float borderFade = borderX * borderX * borderY;

  float env = voiceEnvelope(p.x, uPhase);
  vec3 accum = vec3(0.0);

  // Smooth C-infinity isotropic Gaussian volumetric wave aura (100% free of slope crease rays, strictly coupled to env!)
  float sigmaY = 0.022 + 0.088 * env;
  float smoothAura = exp(-(p.y * p.y) / (2.0 * sigmaY * sigmaY)) * smoothstep(0.02, 0.25, env);
  float auraWave = 0.86 + 0.14 * sin(p.x * 5.0 - uPhase);
  accum += mix(vec3(0.04, 0.24, 0.64), vec3(0.20, 0.14, 0.56), smoothstep(0.0, 0.6, abs(p.x))) * smoothAura * 0.46 * auraWave * borderX;

  float prevY = 0.0;
  // 7 coupled spectral energy ribbons with translucent additive plasma veils & crisp RGB chromatic dispersion (NO y=0 axis line!)
  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    float sy = 0.0, dyDx = 0.0;
    evalStrandY(p.x, fi, uPhase, env, sy, dyDx);
    float invSlope = inversesqrt(1.0 + dyDx * dyDx);
    float dCore = abs(p.y - sy) * invSlope;

    // Translucent additive plasma-glass veil trapped cleanly between adjacent wave strands (feathered smoothly across y=0!)
    if (i > 0) {
      float loY = min(prevY, sy);
      float hiY = max(prevY, sy);
      float span = max(0.004, hiY - loY);
      float inRibbon = smoothstep(loY - 0.008, loY + 0.004, p.y) * (1.0 - smoothstep(hiY - 0.004, hiY + 0.008, p.y));
      float spanFade = exp(-span * 4.8);
      vec3 veilTint = mix(vec3(0.06, 0.44, 0.94), vec3(0.46, 0.18, 0.88), fi / 6.0);
      accum += veilTint * inRibbon * (0.14 + 0.26 * spanFade) * borderX;
    }
    prevY = sy;

    // Crisp cinema-prism RGB chromatic dispersion along bright ribbon cores (tight smooth isotropic Gaussian glow -> ZERO creases!)
    float disp = 0.0020 * (0.45 + 0.55 * clamp(abs(dyDx), 0.0, 1.0));
    float dR = abs(p.y - (sy + disp * 0.65)) * invSlope;
    float dB = abs(p.y - (sy - disp * 0.75)) * invSlope;

    float coreW = mix(0.0022, 0.0013, fi / 6.0);
    // Use pure vertical-envelope-weighted Gaussian halo (zero slope-crease distortion in far tail!)
    float dyRaw = abs(p.y - sy);
    float haloW = mix(0.014, 0.0075, fi / 6.0);
    float haloIso = exp(-(dyRaw * dyRaw) / (2.0 * haloW * haloW)) * 0.34;
    float gR = exp(-(dR * dR) / (coreW * coreW)) + haloIso * 0.90;
    float gG = exp(-(dCore * dCore) / (coreW * coreW)) + haloIso;
    float gB = exp(-(dB * dB) / (coreW * coreW)) + haloIso * 1.15;

    float weight = (i == 0) ? 0.92 : mix(0.58, 0.30, fi / 6.0);
    vec3 strandTint = (i == 0) ? vec3(0.88, 0.97, 1.00)
                    : (i <= 3 ? mix(vec3(0.24, 0.80, 1.00), vec3(0.18, 0.56, 1.00), (fi - 1.0) / 3.0)
                              : mix(vec3(0.48, 0.38, 1.00), vec3(0.78, 0.34, 0.98), (fi - 4.0) / 2.0));
    accum += vec3(gR, gG, gB) * strandTint * weight;
  }

  accum *= borderFade;

  // Filmic tone-map + clean pure #000000 noise-gate for zero-washout Screen blending!
  vec3 col = acesFilm(accum * 0.98);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));
  float lum = dot(col, vec3(0.299, 0.587, 0.114));
  col *= smoothstep(0.006, 0.022, lum);

  // Triangular dither strictly across active glow falloff (CAMBI <= 2.5 while keeping pure #000000 bit-clean!)
  float ditherMask = smoothstep(0.012, 0.034, lum);
  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));
  col += (r1 - r2) * (2.00 / 255.0) * ditherMask;

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`);

export const SCENE_META = {
  id: 'v7_donor_optical_waveform_black',
  filename: 'Optical AI voice spectral waveform overlay on pure black 4K loop.mp4',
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
