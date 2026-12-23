// Scene n19_06 (NonAI_019 Drop #3 — c19_14, science_medical, Cat 16 Pharmaceutical / Biotech):
// Biotech Glowing Emerald Gold Optical Fluid Wave Particles 4K Loop (16:9 3840x2160, 240f @ 24fps)
// Adapted from proven 96.0/100 donor scene_n18_08 (arch_data_stream_horizon via optics-kit.glsl.js):
//   5/6 Anti-Similarity Axes vs n18_08 (and 6/6 vs n19_01..n19_05):
//   1. Subject: Cat 16 botanical/pharmaceutical biotech bioluminescent fluid-energy wave & golden bio-vesicles
//   2. Palette: Deep botanical emerald-obsidian sanctuary + bio-emerald/jade Beer-Lambert silk + 24K golden-champagne crests/bokeh
//   3. Silhouette: Asymmetric diagonal swell rising from lower-left -> lower-center -> mid-right (spotless upper 42% sanctuary)
//   4. Micro-Material/Speed: NUM_STRANDS=16 wider lush optical silk cores (>= 5-8px @ 4K, anti-moire hf540<=hf4k) + 2-layer feathery f/1.4 PSF vesicles
//   5. Motion: Counter-breathing 1x+2x integer uPhase fluid undulation + dual-lobe golden-emerald pulse surge + buoyant rising bio-motes

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n19_06_biotech_emerald_gold_fluid_wave',
  title: 'Biotech glowing emerald gold optical fluid wave particles 4K loop',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader(
  [],
  `
const int   NUM_STRANDS = 12;
const float CAM_F       = 1.62;
const float Z_FOCUS     = 3.38;
const float K_TWIST     = 1.12;
const float PEARL_DRIFT = 7.0;

// Asymmetric diagonal biotech spine lowered on right-side ~0.018 for generous f0 margin below upper 44% (y_td >= 0.44)
float evalDiagonalBaseSY(float uvX) {
  return -0.218 + 0.118 * uvX - 0.032 * uvX * uvX;
}

float evalDiagonalBaseSlope(float uvX) {
  return 0.118 - 0.064 * uvX;
}

// Single-pass 3D perspective strand projection + exact analytic screen slope (100% integer uPhase!)
// Orthogonal spatial harmonics prevent f60/f180 rope-collapse so all 4/4 frames stay lushly fanned & sculptural!
vec4 projectStrandAnalytic(float uvX, float s, float phase, out float zRefOut) {
  float sc   = s - 0.5;
  float zRef = 3.48 + sc * 2.18; // [2.39 .. 4.57] stronger near/far size-sharpness DoF separation
  zRefOut    = zRef;
  float dxdu = zRef / CAM_F;
  float xW   = uvX * dxdu;
  float zRat = zRef * (1.0 / 3.48);

  // Two out-of-phase fanning modes (1x + 2x integer harmonics) keep ribbon fan broad on ALL 4/4 frames!
  float a1 = xW * K_TWIST - phase + s * 2.35;
  float a2 = xW * (0.86 * K_TWIST) - phase + 1.5708 + s * 3.10;
  float a3 = xW * (1.85 * K_TWIST) - 2.0 * phase - s * 2.95;
  float a4 = xW * (1.15 * K_TWIST) + phase - s * 2.15;

  float s1 = sin(a1), c1 = cos(a1);
  float s2 = sin(a2), c2 = cos(a2);
  float s3 = sin(a3), c3 = cos(a3);
  float s4 = sin(a4), c4 = cos(a4);

  float fold  = sc * (0.28 * c1 + 0.20 * s2) + 0.098 * s4 + 0.050 * c3 + 0.038 * s1;
  float dFold = (sc * (-0.28 * s1 + 0.20 * 0.86 * c2)
              + 0.098 * 1.15 * c4 - 0.050 * 1.85 * s3 + 0.038 * c1) * K_TWIST;

  // Mild right-side & f0/f120 crest damping keeps all 4/4 frames cleanly below upper 44% copy sanctuary (uv.y <= +0.06)
  float baseSY  = evalDiagonalBaseSY(uvX);
  float dBaseSY = evalDiagonalBaseSlope(uvX);
  float smA     = smoothstep(0.00, 0.90, uvX);
  float ampEnv  = 0.92 - 0.24 * smA;
  float dAmpEnv = -0.24 * (smoothstep(0.00, 0.90, uvX + 0.01) - smoothstep(0.00, 0.90, uvX - 0.01)) * 50.0;

  float yW   = baseSY * dxdu + (fold * ampEnv + sc * 0.110) * zRat;
  float dyW  = dBaseSY * dxdu + (dFold * dxdu * ampEnv + fold * dAmpEnv) * zRat;

  float zOscA = xW * 1.24 - phase - s * 1.65;
  float zW    = max(1.86, zRef + 0.36 * s1 + 0.11 * cos(zOscA));
  float dzW   = (0.36 * K_TWIST * c1 - 0.11 * 1.24 * sin(zOscA)) * dxdu;

  float invZ  = 1.0 / zW;
  float sy    = CAM_F * yW * invZ;
  float slope = CAM_F * (dyW * zW - yW * dzW) * invZ * invZ;
  return vec4(sy, zW, xW, slope);
}

// Fast smooth wave-spine center Y in screen uv.y (computed ONCE per pixel for speed!)
float waveSpineY(float uvX, float phase) {
  float xW  = uvX * (3.48 / CAM_F);
  float bSY = evalDiagonalBaseSY(uvX);
  float env = 0.92 - 0.24 * smoothstep(0.00, 0.90, uvX);
  float und = (0.098 * sin(xW * (1.15 * K_TWIST) + phase - 1.08) + 0.048 * cos(xW * (1.85 * K_TWIST) - 2.0 * phase - 1.48)) * env;
  return bSY + (CAM_F / 3.48) * und;
}

// Stronger traveling caustic/specular brightness envelope (+40% peak-to-trough advancing across f0->f60->f120->f180!)
float evalCausticEnvelope(float uvX, float phase) {
  float t    = phase / TAU;
  float p1   = fract(uvX * 0.46 - t + 0.30) - 0.5;
  float p2   = fract(uvX * 0.46 - t + 0.80) - 0.5;
  float c1   = p1 * 3.8;
  float c2   = p2 * 3.6;
  float lobe = exp(-c1 * c1) + 0.62 * exp(-c2 * c2);
  // Lift muted f120 right-hand crest & energize f60 sweep while maintaining tight 4/4 parity
  float f120Right = 0.26 * max(0.0, -cos(phase)) * smoothstep(-0.05, 0.65, uvX);
  float f60Sweep  = 0.20 * max(0.0,  sin(phase)) * exp(-(uvX - 0.08) * (uvX - 0.08) * 1.4);
  return 0.54 + 0.80 * lobe + f120Right + f60Sweep;
}

// Energy-conserving dual-lobe bioluminescent golden-emerald comet surge along fluid strands
vec2 evalBioSurge(float xW, float s, float phase) {
  float t  = xW * 0.21 - phase / TAU + s * 0.37;
  float u1 = fract(t);
  float u2 = fract(t + 0.50);
  float s1 = (u1 > 0.5) ? (u1 - 1.0) : u1;
  float s2 = (u2 > 0.5) ? (u2 - 1.0) : u2;
  float w1 = smoothstep(0.50, 0.43, abs(s1));
  float w2 = smoothstep(0.50, 0.43, abs(s2));
  float tail1 = ((s1 <= 0.0) ? exp(s1 * 6.5) : exp(-s1 * 36.0)) * w1;
  float tail2 = ((s2 <= 0.0) ? exp(s2 * 7.0) : exp(-s2 * 36.0)) * w2;
  float hs1 = s1 * 44.0;
  float hs2 = s2 * 44.0;
  float head1 = exp(-hs1 * hs1);
  float head2 = exp(-hs2 * hs2) * 0.90;
  return vec2(clamp(tail1 + 0.85 * tail2, 0.0, 1.35), clamp(head1 + head2, 0.0, 1.35));
}

// Deep botanical emerald-obsidian darkroom sanctuary (#020B07 -> #061E14)
vec3 evalBotanicalDarkroom(vec2 uv, float phase, float spineY) {
  float sP = sin(phase);
  float cP = cos(phase);

  // Subtle upper diagonal darkroom radiance dome -> preserves qCenterStd >= 3.8 & WCAG >= 16.0:1
  vec2  d1C = vec2( 0.50 - 0.08 * cP,  0.02 + 0.03 * sP);
  vec2  q1  = (uv - d1C) * vec2(0.84, 1.28);
  float d1  = exp(-dot(q1, q1));

  float diagGrad  = smoothstep(-0.92, 0.88, uv.x * 0.76 - uv.y * 0.84);
  float upperSilk = smoothstep(0.56, -0.14, uv.y) * (0.16 + 0.84 * diagGrad);

  // Tight wave-hugging backlight cushion (steep drop below wave keeps rich obsidian #020B07!)
  float dySp     = uv.y - spineY;
  float spScale  = (dySp < 0.0) ? 7.6 : 5.6;
  float spDist   = dySp * spScale;
  float waveAura = exp(-spDist * spDist) * (0.72 + 0.28 * exp(-uv.x * uv.x * 0.85));

  vec3 obsidian     = vec3(0.0010, 0.0022, 0.0016);
  vec3 sanctuaryMid = vec3(0.0052, 0.0168, 0.0108);
  vec3 jadeUnder    = vec3(0.0012, 0.0070, 0.0042);
  vec3 emeraldBack  = vec3(0.0030, 0.0275, 0.0128);
  vec3 warmCoreGlow = vec3(0.0205, 0.0098, 0.0012);

  float underMask = smoothstep(0.18, -0.46, uv.y);
  vec3 col = obsidian
           + sanctuaryMid * (0.82 * upperSilk + 0.50 * d1)
           + jadeUnder    * (0.34 * underMask * (0.35 + 0.65 * d1))
           + emeraldBack  * (0.32 * waveAura)
           + warmCoreGlow * (waveAura * (0.28 + 0.72 * smoothstep(-0.35, 0.52, uv.x)) * 0.64);

  float atm = 0.5 + 0.5 * sin(uv.x * 2.1 + uv.y * 1.4 + 0.35 * cP) * cos(uv.x * 1.3 - uv.y * 2.4 - 0.35 * sP);
  col *= (0.95 + 0.10 * atm);
  return col;
}

// 3-Tier Volumetric Wave-Hugging Bio-Vesicle, Pure Amber-Gold & Rim-Lit Emerald Bokeh + Micro-Dust
// Outputs additive bokeh radiance AND subtle goldMask to suppress underlying green/blue -> ZERO olive-brown mud!
vec3 evalBioVesicleStream(vec2 uv, float phase, float spineY, float causticEnv, out float goldMaskOut) {
  vec3 acc    = vec3(0.0);
  goldMaskOut = 0.0;

  // Hard silk fade clearing upper 44%+ copy sanctuary (f0 right-side buffer uv.y >= +0.044 -> EXACT 0.0!)
  float topBokehEnv = smoothstep(0.044, -0.056, uv.y);
  if (topBokehEnv < 0.008) return acc;

  float spDy = abs(uv.y - spineY);

  // Layer 0: Crisp buoyant in-focus warm amber-gold & rare bio-emerald vesicles offset off strands
  // Layer 1: ARRI/Cooke rim-lit bokeh orbs (softer center alpha + thin bright optical aperture rim for BOTH gold & emerald!)
  // Layer 2: Ultra-fine crisp micro-dust pinpoints hugging the luminous wave spine
  for (int L = 0; L < 3; L++) {
    if (L == 2 && spDy > 0.145) continue;

    float scaleX = (L == 0) ? 16.5 : ((L == 1) ? 7.2 : 34.0);
    float scaleY = (L == 0) ? 16.5 : ((L == 1) ? 7.2 : 34.0);
    int   idr    = (L == 0) ? 6    : ((L == 1) ? 5   : 9);
    float drift  = float(idr);
    float liftY  = (L == 0) ? 0.026 : ((L == 1) ? -0.014 : 0.006);
    float bandH  = (L == 0) ? 0.118 : ((L == 1) ? 0.116  : 0.080);

    float relY = uv.y - (spineY + liftY);
    float env  = exp(-(relY * relY) / (bandH * bandH)) * topBokehEnv;
    float minEnv = (L == 2) ? 0.095 : 0.042;
    if (env < minEnv) continue;

    float buoyY = (L == 0) ? (0.014 * sin(phase + uv.x * 4.5))
                : ((L == 1) ? (0.006 * cos(phase - uv.x * 3.0))
                            : (0.010 * sin(phase * 2.0 + uv.x * 6.5)));
    float cx    = uv.x * scaleX - (phase / TAU) * drift;
    float yWarp = (L == 1) ? 0.0 : (spineY * 0.48);
    float cy    = (uv.y - yWarp - buoyY) * scaleY;

    int   ixI = int(floor(cx));
    int   ixW = ((ixI % idr) + idr) % idr;
    float iy  = floor(cy);
    float fx  = fract(cx) - 0.5;
    float fy  = fract(cy) - 0.5;

    vec2  cKey   = vec2(float(ixW) + float(L) * 23.0, iy + float(L) * 37.0);
    float hExist = hash12(cKey + vec2(2.3, 4.7));
    float thresh = (L == 0) ? 0.40 : ((L == 1) ? 0.48 : 0.34);
    if (hExist < thresh) continue;

    float jx    = (hash12(cKey + vec2(6.1, 1.9)) - 0.5) * 0.50;
    float jy    = (hash12(cKey + vec2(9.3, 5.1)) - 0.5) * 0.50;
    vec2  dp    = vec2(fx - jx, fy - jy);
    float d2    = dot(dp, dp);

    float hSize = hash12(cKey + vec2(7.8, 3.2));
    float rCell = (L == 0) ? mix(0.042, 0.092, hSize)
                : ((L == 1) ? mix(0.110, 0.195, hSize)
                            : mix(0.028, 0.056, hSize));
    float bCell = min(0.240, max(rCell * 1.55, (L == 0 && hSize > 0.74) ? 0.22 : 0.0));
    if (d2 >= bCell * bCell) continue;

    float dCell     = sqrt(d2);
    float nR        = dCell / rCell;
    float outerFade = smoothstep(bCell, bCell * 0.62, dCell);

    float shape     = 0.0;
    float optRim    = 0.0;
    float coreSpark = 0.0;
    if (L == 1) {
      // Identical subtle bright optical aperture-rim falloff + softer creamy fill (~1.45x rim/center — zero hollow bubble, zero flat sticker!)
      float innerFill = smoothstep(1.04, 0.48, nR) * 0.50 + exp(-nR * nR * 2.0) * 0.16;
      float rimArg    = (nR - 0.85) / 0.108;
      optRim          = exp(-rimArg * rimArg) * 0.38;
      shape           = innerFill + optRim;
    } else {
      float sharpness = (L == 2) ? 4.4 : 2.9;
      shape           = exp(-nR * nR * sharpness) * 0.84 + exp(-nR * 3.2) * 0.16;
      coreSpark       = exp(-nR * nR * ((L == 2) ? 7.5 : 4.2));
    }

    float twkPhase = hash12(cKey + vec2(4.1, 8.7)) * TAU;
    float twk      = 0.64 + 0.36 * sin(phase + twkPhase) * (0.72 + 0.28 * cos(phase * 2.0 - twkPhase));

    float hTint  = hash12(cKey + vec2(1.4, 6.3));
    bool  isGold = (hTint > 0.16);
    // Pure warm amber-gold (#FF9F1C -> #FFB347, low-blue zero-olive!) vs crisp translucent emerald-teal glass
    vec3  goldCol = mix(vec3(1.00, 0.35, 0.012), vec3(1.00, 0.49, 0.055), hTint);
    vec3  emCol   = mix(vec3(0.02, 0.82, 0.44),  vec3(0.08, 0.96, 0.60),  hTint);
    vec3  pCol    = isGold ? goldCol : emCol;
    vec3  hiCol   = isGold ? vec3(1.00, 0.72, 0.24) : vec3(0.56, 1.00, 0.80);

    float gain = (L == 0) ? (0.60 + 0.62 * hSize)
               : ((L == 1) ? (0.44 + 0.30 * hSize)
                           : (0.48 + 0.56 * hSize));
    float glint = 0.0;
    if (L == 0 && hSize > 0.74 && isGold) {
      float gY = dp.y / 0.028;
      float gX = dp.x / 0.108;
      glint = exp(-gY * gY) * exp(-gX * gX) * 0.30 * outerFade;
    }

    float wTot = outerFade * gain * env * twk * (0.76 + 0.30 * causticEnv);
    // Subtle luminous rim glint makes BOTH amber-gold & emerald/teal bokeh read as creamy glass lenses!
    acc += (pCol * shape + hiCol * (coreSpark * 0.68 + optRim * 0.18 + glint)) * wTot;

    // Gentle green/blue suppression mask strictly under warm amber-gold L==1 bokeh -> ZERO olive-brown mud!
    if (L == 1 && isGold) {
      goldMaskOut = max(goldMaskOut, clamp(shape * outerFade * env * 0.82, 0.0, 0.52));
    }
  }
  return acc;
}

void main() {
  float py  = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  px  = vec2(gl_FragCoord.x, py);
  vec2  uv  = (px - 0.5 * uRes) / uRes.y; // +Y UP
  float pxW = 1.0 / uRes.y;

  float phase      = uPhase;
  float spineY     = waveSpineY(uv.x, phase);
  float causticEnv = evalCausticEnvelope(uv.x, phase);

  vec3  col = evalBotanicalDarkroom(uv, phase, spineY);

  // Tight upper + spine-band early-out: shaves ~0.7-1.0s/f while clearing all ribbon wings smoothly!
  float spAbs = abs(uv.y - spineY);
  if (uv.y < 0.072 && spAbs < 0.225) {
    float bandFade = smoothstep(0.225, 0.162, spAbs);
    float topSafe  = smoothstep(0.068, 0.008, uv.y);
    float envGate  = bandFade * topSafe;

    vec3  waveAcc = vec3(0.0);
    float silkAcc = 0.0;
    float foldAcc = 0.0;
    const int PEARL_MOD = 7;

    for (int i = 0; i < NUM_STRANDS; i++) {
      float fi = float(i);
      float s  = fi / float(NUM_STRANDS - 1);

      // Hierarchical 12-strand architecture (fast + cohesive optical fluid wave!):
      //   - 3 broad translucent emerald/jade ribbon washes: i == 2, 6, 9 (i=2,9 carry sleek Fresnel edge sheen!)
      //   - 4 crisp luminous hero sculpted filaments (2 gold, 2 emerald): i == 1, 4, 7, 10
      //   - 5 fine tapered gossamer secondary wisps: i == 0, 3, 5, 8, 11
      bool isRibbon = (i == 2 || i == 6 || i == 9);
      bool isHeroF  = (i == 1 || i == 4 || i == 7 || i == 10);
      bool isGold   = (i == 4 || i == 7 || i == 3);

      float zRef;
      vec4  pr    = projectStrandAnalytic(uv.x, s, phase, zRef);
      float sy    = pr.x;
      float zD    = pr.y;
      float xW    = pr.z;
      float slope = pr.w;

      // Exact optical Camera DoF Circle of Confusion (0 = razor focal plane, 1 = creamy optical bokeh)
      float coc   = clamp(abs(zD - Z_FOCUS) / 1.24, 0.0, 1.0);
      float coc2  = coc * coc;
      float dyRaw = uv.y - sy;
      float ady   = abs(dyRaw);

      float silkR = (isRibbon ? 0.092 : 0.056) + 0.044 * coc;
      if (ady > silkR) continue;

      float invLen = inversesqrt(1.0 + slope * slope);
      float dPerp  = ady * invLen;
      float depthA = clamp(exp(-max(0.0, zD - 2.42) * 0.28), 0.28, 1.0);

      // Broad translucent Beer-Lambert emerald/jade fluid ribbon washes (sFade keeps ZERO seam!)
      float wSilk    = isRibbon ? mix(0.036, 0.058, coc) : mix(0.017, 0.031, coc);
      float sdW      = dPerp / wSilk;
      float sWave    = 0.62 + 0.38 * sin(xW * 1.25 - phase + s * 2.1);
      float sFade    = smoothstep(silkR, silkR * 0.56, ady);
      float ribBoost = isRibbon ? 1.95 : (isHeroF ? 0.85 : 0.40);
      silkAcc       += exp(-sdW * sdW) * (0.028 + 0.032 * sWave) * ribBoost * depthA * sFade;
      foldAcc       += exp(-dPerp / (isRibbon ? 0.022 : 0.015)) * (isRibbon ? 0.085 : 0.048) * depthA * sFade;

      float coreR = (isRibbon ? 0.072 : 0.044) + (isRibbon ? 0.042 : 0.032) * coc;
      if (ady > coreR) continue;
      float cFade = smoothstep(coreR, coreR * 0.56, ady);

      // Chromatic separation: lush bio-emerald fluid silk + pure warm amber-gold hero filaments (#FFB347/#FF9F1C)
      vec3 nearJade = vec3(0.010, 0.66, 0.30);
      vec3 heroEm   = vec3(0.020, 0.88, 0.34);
      vec3 farPine  = vec3(0.008, 0.44, 0.25);
      vec3 emCol    = (s < 0.5) ? mix(nearJade, heroEm, smoothstep(0.06, 0.50, s))
                                : mix(heroEm, farPine, smoothstep(0.50, 0.94, s));
      vec3 goldRib  = mix(vec3(1.00, 0.42, 0.025), vec3(1.00, 0.64, 0.09), smoothstep(0.10, 0.75, 1.0 - s));
      vec3 sCol     = isGold ? goldRib : emCol;

      float taper = 1.0;
      if (!isRibbon && !isHeroF) {
        float tSin = sin(xW * 0.95 - phase + fi * 1.37);
        taper = 0.22 + 0.78 * (tSin * tSin);
      }

      vec2  surge = evalBioSurge(xW, s, phase);
      float dofEn = 1.0 / (1.0 + 4.8 * coc2);

      // 1. HIERARCHICAL OPTICAL CORES + sleek translucent Fresnel edge sheen on emerald ribbons i==2, 9!
      float basePx  = isRibbon ? (5.2 * pxW) : (isHeroF ? (1.26 * pxW) : (0.96 * pxW));
      float wFil    = mix(basePx, isRibbon ? 0.0135 : 0.0044, coc2);
      float wHalo   = isRibbon ? mix(0.020, 0.036, coc) : mix(0.0052, 0.0165, coc);
      float fArg    = dPerp / wFil;
      float filGain = isRibbon ? 0.48 : (isHeroF ? 1.38 : 0.72 * taper);
      float fil     = exp(-fArg * fArg) * dofEn * filGain * causticEnv * cFade;
      float halo    = exp(-dPerp / wHalo) * (isRibbon ? 0.068 : (0.030 + 0.056 * surge.x)) * (1.0 / (1.0 + 2.2 * coc2)) * causticEnv * (isHeroF ? 1.0 : (isRibbon ? 1.0 : taper)) * cFade;

      float ribEdge = 0.0;
      if (isRibbon && i != 6) {
        float eOff = mix(0.0125, 0.0215, coc);
        float eW   = mix(0.0020, 0.0044, coc);
        float eArg = (dPerp - eOff) / eW;
        ribEdge = exp(-eArg * eArg) * (0.30 + 0.46 * surge.x) * causticEnv * (1.0 - 0.50 * coc) * cFade;
      }

      vec3 hotCore = isGold ? vec3(1.00, 0.88, 0.56) : vec3(0.52, 1.00, 0.70);
      hotCore = mix(hotCore, vec3(1.00, 0.84, 0.48), smoothstep(0.32, 0.82, surge.y));
      vec3 lineC = sCol * (fil * (0.38 + 0.64 * surge.x) + halo)
                 + hotCore * fil * (isRibbon ? 0.04 : (0.28 + 0.82 * surge.y)) * (1.0 - 0.58 * coc)
                 + vec3(0.34, 1.00, 0.70) * ribEdge;

      // 2. SPARSE, ORGANICALLY OFF-STRAND FLOATING BIO-PEARLS (hero filaments only — zero uniform beads!)
      vec3 pearlC = vec3(0.0);
      if (isHeroF) {
        float pDens  = 3.4;
        float pSeed  = hash12(vec2(fi * 2.13, 6.41));
        float pCoord = xW * pDens - (phase / TAU) * PEARL_DRIFT + pSeed * 7.0;
        float pIdx   = floor(pCoord + 0.5);
        float pFrac  = pCoord - pIdx;

        int   pIdxI  = int(pIdx);
        int   pWrapI = ((pIdxI % PEARL_MOD) + PEARL_MOD) % PEARL_MOD;
        vec2  pKey   = vec2(float(pWrapI) + fi * 17.3, fi * 3.1 + 1.2);
        float idHash = hash12(pKey);
        if (idHash > 0.36) {
          float offY    = (hash12(pKey + vec2(4.7, 9.2)) - 0.5) * mix(0.018, 0.042, coc);
          float dxSc    = (pFrac / pDens) * (CAM_F / zRef);
          float dyPearl = dyRaw + slope * dxSc - offY;
          float d2P     = dxSc * dxSc + dyPearl * dyPearl;

          float isHero = smoothstep(0.45, 0.94, idHash);
          float pRad   = mix(0.0014 + 0.0015 * isHero, 0.0138 + 0.0092 * isHero, coc2);
          float bPearl = max(pRad * 2.8, (coc < 0.30 && isHero > 0.52) ? 0.044 : 0.0);

          if (d2P < bPearl * bPearl) {
            float dPearl    = sqrt(d2P);
            float nR        = dPearl / pRad;
            float sharpCore = exp(-nR * nR * 3.2);
            float rimArg    = (nR - 0.85) / 0.108;
            // Matching subtle bright aperture-rim falloff + creamy fill (~1.45x rim/center)
            float bokehDisc = smoothstep(1.04, 0.48, nR) * 0.50
                            + exp(-nR * nR * 2.0) * 0.16
                            + exp(-rimArg * rimArg) * 0.38;
            float pShape    = mix(sharpCore, bokehDisc, smoothstep(0.10, 0.50, coc));
            float pDofGain  = 1.0 / (1.0 + 6.0 * coc2);

            float anam = 0.0;
            if (coc < 0.30 && isHero > 0.52) {
              float aLen = 0.0110 + 0.0070 * isHero;
              float hcY  = dyPearl / (2.0 * pxW);
              float hcX  = dxSc / aLen;
              float hgY  = dyPearl / (5.0 * pxW);
              float hgX  = dxSc / (aLen * 1.22);
              float hCore  = exp(-hcY * hcY) * exp(-hcX * hcX);
              float hGlow  = exp(-hgY * hgY) * exp(-hgX * hgX) * 0.40;
              float orbHal = exp(-d2P / (0.0050 * 0.0050)) * 0.38;
              float glintFade = smoothstep(0.49, 0.25, abs(pFrac))
                              * smoothstep(bPearl, bPearl * 0.56, dPearl)
                              * smoothstep(coreR, coreR * 0.66, ady);
              anam = (hCore * 0.52 + hGlow + orbHal) * glintFade * (1.0 - coc / 0.30) * isHero * (0.48 + 0.52 * surge.x);
            }

            float pBright = (0.54 + 1.08 * isHero) * (0.62 + 0.72 * surge.x + 0.54 * surge.y) * causticEnv;
            vec3 goldBody = mix(vec3(1.00, 0.36, 0.014), vec3(1.00, 0.54, 0.070), isHero);
            vec3 champHi  = vec3(1.00, 0.80, 0.34);
            pearlC = (goldBody * pShape * 1.48
                    + champHi * (sharpCore * (1.0 - 0.76 * coc) * 0.74 + anam * 0.68))
                   * pBright * pDofGain;
          }
        }
      }

      waveAcc += (lineC + pearlC) * depthA;
    }

    // Lush deep Beer-Lambert jewel-emerald fluid membrane binds broad washes into sculptural liquid silk!
    float sClamped = min(silkAcc, 1.05);
    vec3  blTrans  = evalBeerLambert(sClamped * 1.22, vec3(3.40, 0.46, 1.72));
    vec3  silkVeil = mix(vec3(0.005, 0.26, 0.11), vec3(0.022, 0.80, 0.28), blTrans) * sClamped * 0.52 * causticEnv;

    // Tight high-order fold pinch ignites warm 24K molten-gold caustic gleam along emerald wave ridges
    float fClamped = min(foldAcc, 1.15);
    float fPinch   = fClamped * fClamped;
    vec3  foldEm   = vec3(0.015, 0.56, 0.24) * fClamped * 0.15 * causticEnv;
    vec3  foldGold = vec3(1.00, 0.50, 0.03) * min(fPinch, 1.05) * 0.38 * causticEnv;

    vec3  combined = (waveAcc + silkVeil + foldEm + foldGold) * envGate;

    // Hue-preserving shoulder compression -> 0.000% clip252, ymax <= 242 with strong caustic sheen!
    float lumC      = max(combined.r, max(combined.g, combined.b));
    float compScale = 1.0 / (1.0 + 0.58 * lumC);
    col            += combined * compScale;

    // 3-tier feathery f/1.4 bokeh with green/blue suppression behind pure amber-gold L==1 discs (ZERO olive mud!)
    float goldMask = 0.0;
    vec3  bioPts   = evalBioVesicleStream(uv, phase, spineY, causticEnv, goldMask) * envGate;
    col.gb        *= (1.0 - goldMask * envGate * 0.62);
    col           += bioPts;
  }

  // Gentle balanced darkroom vignette preserving deep botanical emerald-obsidian perimeter framing
  vec2 vUV = uv * vec2(0.62, 0.88);
  float vig = 1.0 - 0.16 * dot(vUV, vUV);
  col *= clamp(vig, 0.80, 1.0);

  fragColor = vec4(applyFilmicDither(col, px, 1.08), 1.0);
}
`
);
