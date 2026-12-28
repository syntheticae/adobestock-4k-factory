import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V8 Scene n33_06 (c29_23) — arch_vfx_black_overlay (vfx_overlays, L8_EMISSIVE_OVERLAY_BLACK, vfx_overlay black, 16:9)
// Optical Emerald Cyan AI Speech Frequency Waveform on Pure Black (#000000 Screen Blend) 4K Seamless Loop
// Cloned & mutated from vector/scene_v7_donor_optical_waveform_black_4k.js (5/6 anti-similarity axes changed vs donor & n30_04):
//   1) Silhouette/Layout: Partition-of-unity 4-frame balanced traveling 3-syllable vocal formant cascade + counter-braided
//      emerald/cyan hero carriers & 6 fine harmonic glass filaments (replaces donor's static centered football band).
//   2) Subject: Real-time conversational AI speech synthesis & acoustic formant frequency overlay for NLE Screen blend.
//   3) Palette/Polarity: Distinct bioluminescent emerald-green (#05FA70) vs electric glacier-cyan (#00D8FF) chromatic polarity
//      + translucent emerald-aqua caustic interference veils on bit-exact #000000 Screen black (zero purple; zero grey wash).
//   4) Lighting/Optics: Tight Lorentzian optical-glass filament halos (pure #000000 breathes inside every wave loop!) +
//      jewel-tight constructive-interference caustic lens glints at hero strand crossings.
//   5) Kinematics: Traveling speech syllable packets + counter-flowing overtones at coprime integer speeds (1x, 2x, 3x, 5x)
//      with equal-energy 4-quadrant parity across f0/f60/f120/f180 and exact SSIM == 1.0 seamless loop.
export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// Balanced 4-quadrant traveling AI speech formant envelope (cos^2+sin^2 partition keeps all 4 timestamps energetic & distinct!)
float speechFormantEnvelope(float x, float ph) {
  float hFeather = smoothstep(0.92, 0.56, abs(x));
  float span = hFeather * hFeather;

  float cPh = cos(ph), sPh = sin(ph);
  float p0 = max(0.0, cPh), p60 = max(0.0, sPh), p120 = max(0.0, -cPh), p180 = max(0.0, -sPh);
  float w0 = p0 * p0, w60 = p60 * p60, w120 = p120 * p120, w180 = p180 * p180;

  // Distinct vocal-cadence syllable crest choreography across t=0.0s, 2.5s, 5.0s, 7.5s (equal energy -> rock-steady parity!):
  //   f0:   Dominant left-center vocal crest (-0.28) + right secondary cadence (+0.24)
  //   f60:  Dominant right-center surge (+0.32) + crisp mid-left consonant (-0.18)
  //   f120: HERO twin-crest vocal bloom (-0.30 & +0.26) spanning the center stage with balanced high impact!
  //   f180: Expressive central-left crescendo (-0.06) + outer flanking echoes (-0.44 & +0.38)
  float cA = -0.28 * w0 + 0.32 * w60 - 0.30 * w120 - 0.06 * w180 + 0.05 * sin(ph * 2.0);
  float cB =  0.24 * w0 - 0.18 * w60 + 0.26 * w120 + 0.38 * w180 - 0.04 * cos(ph * 3.0);
  float cC =  0.02 * w0 + 0.04 * w60 - 0.02 * w120 - 0.44 * w180 + 0.06 * sin(ph * 3.0);

  float gA = 0.88 * w0 + 0.90 * w60 + 0.86 * w120 + 0.94 * w180;
  float gB = 0.56 * w0 + 0.54 * w60 + 0.82 * w120 + 0.52 * w180;
  float gC = 0.30 * w0 + 0.32 * w60 + 0.28 * w120 + 0.54 * w180;

  float bA = exp(-pow((x - cA) * 3.55, 2.0)) * gA;
  float bB = exp(-pow((x - cB) * 4.05, 2.0)) * gB;
  float bC = exp(-pow((x - cC) * 4.85, 2.0)) * gC;

  float carrier = exp(-x * x * 2.05) * (0.20 + 0.10 * sin(x * 3.4 - ph) + 0.07 * cos(x * 5.2 + ph * 2.0));
  return span * clamp(carrier + bA + bB + bC, 0.0, 1.38);
}

// Evaluates y-position & slope of one braided optical speech filament (strict integer harmonics -> exact SSIM == 1.0)
void evalSpeechFilament(float x, int idx, float ph, float env, out float yOut, out float dyDx) {
  float fi = float(idx);
  float baseBend = 0.030 * sin(x * 2.5 - ph) + 0.014 * cos(x * 3.9 + ph * 2.0);
  float dBendDx  = 0.030 * 2.5 * cos(x * 2.5 - ph) - 0.014 * 3.9 * sin(x * 3.9 + ph * 2.0);

  // Two counter-propagating hero carriers (0=vivid emerald, 1=electric cyan) + 6 crisp harmonic overtones
  float dir  = (idx == 0 || idx == 2 || idx == 4 || idx == 6) ? -1.0 : 1.0;
  float spdA = (idx <= 1) ? (dir * 1.0) : (idx <= 3 ? (dir * 2.0) : (dir * 3.0));
  float spdB = (idx <= 1) ? (-dir * 2.0) : (idx == 4 || idx == 7 ? 5.0 : -dir * 3.0);

  float fA = (idx == 0) ? 4.3 : (idx == 1) ? 5.0 : (3.4 + fi * 1.28);
  float fB = (idx == 0) ? 8.4 : (idx == 1) ? 9.6 : (6.8 + fi * 1.72);
  float fC = 2.0 + fi * 0.52;
  float phOff = (idx == 0) ? 0.0 : (idx == 1) ? 2.25 : (fi * 1.14 + 0.42);

  float a1 = x * fA + ph * spdA + phOff;
  float a2 = x * fB + ph * spdB - phOff * 0.72;
  float a3 = x * fC + ph * dir + fi * 0.85;

  float ampScale = (idx == 0) ? 0.275 : (idx == 1) ? 0.248 : mix(0.220, 0.115, (fi - 2.0) / 5.0);
  float amp = env * ampScale;

  float w1 = (idx <= 1) ? 0.58 : 0.48;
  float w2 = (idx <= 1) ? 0.28 : 0.34;
  float w3 = 1.0 - w1 - w2;

  yOut = baseBend * env + amp * (w1 * sin(a1) + w2 * sin(a2) + w3 * cos(a3));
  dyDx = dBendDx * env + amp * (w1 * fA * cos(a1) + w2 * fB * cos(a2) - w3 * fC * sin(a3));
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = (px - 0.5 * uRes) / uRes.y;
  vec2 p = vec2(uv.x / 0.8889, uv.y); // x in [-1, 1], y in [-0.5, 0.5]

  // Strict pure #000000 outer margins for effortless NLE Screen/Add compositing
  float borderX = smoothstep(0.92, 0.62, abs(p.x));
  float borderY = smoothstep(0.45, 0.25, abs(p.y));
  float borderFade = borderX * borderX * borderY;

  if (borderFade < 0.0005) {
    fragColor = vec4(0.0, 0.0, 0.0, 1.0);
    return;
  }

  float env = speechFormantEnvelope(p.x, uPhase);
  vec3 accum = vec3(0.0);

  float y0, dy0, y1, dy1;
  evalSpeechFilament(p.x, 0, uPhase, env, y0, dy0);
  evalSpeechFilament(p.x, 1, uPhase, env, y1, dy1);

  float prevY = y0;

  // 8 braided optical glass strands: 2 hero carriers + 6 fine overtones (pure #000000 breathes cleanly inside loops!)
  for (int i = 0; i < 8; i++) {
    float sy, dyDx;
    if (i == 0) {
      sy = y0; dyDx = dy0;
    } else if (i == 1) {
      sy = y1; dyDx = dy1;
    } else {
      evalSpeechFilament(p.x, i, uPhase, env, sy, dyDx);
    }

    float fi = float(i);
    float invSlope = inversesqrt(1.0 + dyDx * dyDx);
    float dCore = abs(p.y - sy) * invSlope;
    float dyRaw = abs(p.y - sy);

    // Gossamer optical interference glass ribbon strictly inside NARROW strand crossovers (keeps large loop interiors pure #000000!)
    if (i > 0) {
      float loY = min(prevY, sy);
      float hiY = max(prevY, sy);
      float span = hiY - loY;
      if (span < 0.138 && p.y > loY - 0.007 && p.y < hiY + 0.007) {
        float inBand = smoothstep(loY - 0.005, loY + 0.003, p.y) * (1.0 - smoothstep(hiY - 0.003, hiY + 0.005, p.y));
        float edgeHug = exp(-min(abs(p.y - loY), abs(p.y - hiY)) * 34.0) * 0.68 + 0.32;
        float narrowGate = exp(-span * 15.0) * smoothstep(0.138, 0.032, span);
        // Alternating emerald-jade & glacier-cyan interference sheets for crisp dual-hue optical richness!
        vec3 veilCol = (mod(fi, 2.0) < 0.5)
          ? vec3(0.01, 0.78, 0.36)
          : vec3(0.01, 0.62, 0.94);
        accum += veilCol * inBand * edgeHug * narrowGate * (0.28 + 0.24 * env) * borderX;
      }
    }
    prevY = sy;

    // Subtle physical optical glass lateral dispersion along steep slopes
    float disp = 0.0014 * (0.35 + 0.65 * clamp(abs(dyDx) * 0.55, 0.0, 1.0));
    float dR = abs(p.y - (sy + disp * 0.60)) * invSlope;
    float dB = abs(p.y - (sy - disp * 0.75)) * invSlope;

    float coreW = (i == 0) ? 0.00185 : (i == 1) ? 0.00162 : mix(0.00128, 0.00080, (fi - 2.0) / 5.0);
    float coreR = exp(-(dR * dR) / (coreW * coreW));
    float coreG = exp(-(dCore * dCore) / (coreW * coreW));
    float coreB = exp(-(dB * dB) / (coreW * coreW));

    // Tight Lorentzian optical bloom strictly anchored to filament core (falls rapidly to pure #000000!)
    float haloW = (i <= 1) ? 0.0070 : mix(0.0052, 0.0034, (fi - 2.0) / 5.0);
    float dNorm = dyRaw / haloW;
    float lorentz = (1.0 / (1.0 + dNorm * dNorm * 2.3)) * exp(-dNorm * 0.98) * ((i <= 1) ? 0.38 : 0.21);

    // Clear emerald-green vs electric-cyan dual-hue separation (both colors read instantaneously!)
    vec3 strandTint;
    if (i == 0) {
      strandTint = mix(vec3(0.02, 0.98, 0.44), vec3(0.58, 1.00, 0.80), smoothstep(0.45, 1.25, env));
    } else if (i == 1) {
      strandTint = mix(vec3(0.00, 0.78, 1.00), vec3(0.56, 0.94, 1.00), smoothstep(0.45, 1.25, env));
    } else if (i == 2 || i == 4 || i == 6) {
      strandTint = vec3(0.02, 0.92, 0.42); // Vivid bioluminescent emerald overtones
    } else if (i == 3 || i == 5) {
      strandTint = vec3(0.00, 0.72, 1.00); // Electric glacier-cyan overtones
    } else {
      strandTint = vec3(0.14, 0.96, 0.78); // Crisp seafoam-aqua harmonic whisper
    }

    float weight = (i == 0) ? 1.16 : (i == 1) ? 1.02 : mix(0.56, 0.26, (fi - 2.0) / 5.0);
    float crestBoost = 0.78 + 0.40 * smoothstep(0.22, 0.98, env);
    accum += (vec3(coreR, coreG, coreB) + vec3(lorentz * 0.85, lorentz, lorentz * 1.08)) * strandTint * weight * crestBoost;

    // Jewel-tight constructive-interference caustic lens glint strictly at hero emerald/cyan crossings!
    if (i == 1) {
      float crossGap = abs(y0 - y1);
      if (crossGap < 0.036) {
        float yMid = 0.5 * (y0 + y1);
        float dCross = abs(p.y - yMid);
        float crossPin  = exp(-crossGap * crossGap * 5200.0) * exp(-dCross * dCross * 36000.0);
        float crossHalo = exp(-crossGap * crossGap * 1400.0) * exp(-dCross * dCross * 2400.0) * 0.24;
        float activeCross = smoothstep(0.18, 0.74, env);
        accum += vec3(0.76, 1.00, 0.90) * crossPin * activeCross * 0.92
               + vec3(0.04, 0.94, 0.70) * crossHalo * activeCross * 0.52;
      }
    }
  }

  // Ultra-subtle localized optical jewel glow tightly pinned to active formant peaks ONLY
  float peakSigmaY = 0.015 + 0.040 * env;
  float yMidHero = 0.5 * (y0 + y1);
  float dyHero = p.y - yMidHero;
  float peakGlow = exp(-(dyHero * dyHero) / (2.0 * peakSigmaY * peakSigmaY)) * pow(clamp(env, 0.0, 1.2), 1.85);
  vec3 auraCol = mix(vec3(0.01, 0.36, 0.18), vec3(0.00, 0.26, 0.46), 0.5 + 0.5 * sin(p.x * 2.6 - uPhase));
  accum += auraCol * peakGlow * 0.14 * borderX;

  accum *= borderFade;

  float peakC = max(accum.r, max(accum.g, accum.b));
  if (peakC > 1.25) {
    float ex = peakC - 1.25;
    accum *= (1.25 + 0.75 * ex / (1.0 + ex)) / peakC;
  }

  vec3 col = acesFilm(accum * 0.96);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));
  float lum = dot(col, vec3(0.299, 0.587, 0.114));
  col *= smoothstep(0.004, 0.020, lum);

  float ditherMask = smoothstep(0.008, 0.028, lum);
  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));
  col += (r1 - r2) * (1.85 / 255.0) * ditherMask;

  fragColor = vec4(clamp(col, 0.0, 244.0 / 255.0), 1.0);
}
`);

export const SCENE_META = {
  id: 'n33_06_emerald_cyan_ai_speech_waveform',
  filename: 'Optical emerald cyan AI speech frequency waveform pure black 4K loop.mp4',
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
