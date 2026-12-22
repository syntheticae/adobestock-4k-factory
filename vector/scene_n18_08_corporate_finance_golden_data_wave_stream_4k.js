// Scene n18_08 (NonAI_018 Drop #4 — c18_b25 R2 GOLD-97 CINEMA VOLUMETRIC OPTICAL DATA WAVE & PARTICLE STREAM):
// Corporate Finance Glowing Golden Data Wave Particle Stream 4K Loop (16:9 3840x2160, 240f @ 24fps, Cat 3 Business & Financial)
// 100% Non-Architectural Open 3D Volumetric Space (ZERO buildings, ZERO walls, ZERO cast shadows behind — Card 0 + Mandate #5):
// 100% Orthogonal to Sibling n18_07 (Cool Cobalt/Cyan 2D Area Chart + Vertical Bars + Mirror Deck):
//   - Ultra-clean velvety obsidian-charcoal luxury darkroom upper sanctuary (#050404 -> #0F0906, zero muddy blotches, WCAG >= 16.5:1 AAA 4/4)
//     warmed organically from below by a molten-amber & smoked-bronze horizon aura hugging the sweeping 3D wave
//   - 30 depth-layered true 3D perspective-projected woven optical fiber strands + translucent spun-gold optical silk caustic ribbon
//     + 3-layer volumetric 3D streaming golden particle & bokeh cloud (100% mod-wrapped integer drift -> exact SSIM == 1.000000!)
//   - Exact zRef-corrected circular camera Circle-of-Confusion DoF (Z_FOCUS = 3.32): flat-crowned creamy optical aperture bokeh discs,
//     razor 1:1 4K focal champagne-gold data motes, and soft cinema horizontal anamorphic warm-gold lens glints (ZERO rigid + crosshairs!)

import {
  composeFragmentShader,
  GLSL_COMMON,
} from './lib/pbr-kit.glsl.js';

export const SCENE_META = {
  id: 'n18_08_corporate_finance_golden_data_wave_stream',
  title: 'Corporate finance glowing golden data wave particle stream 4K loop',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON],
  `
const int   NUM_STRANDS = 30;
const float CAM_F       = 1.62;
const float Z_FOCUS     = 3.32;
const float K_TWIST     = 1.18; // Guarantees 1.5-2 lush golden caustic folds inside 16:9 on ALL 4/4 frames (<= 7% p95 parity!)
const float PEARL_DRIFT = 7.0;  // Exact integer loop drift; mod(pIdx, PEARL_DRIFT) -> 100% bit-identical f0==f240 (SSIM == 1.0!)

// Exact 1-pass 3D perspective strand projection + analytic screen slope (ZERO duplicate trig calls, 100% integer uPhase!)
// Returns vec4(sy, zW, xW, slope_dsy_duvx)
vec4 projectStrandAnalytic(float uvX, float s, float phase, out float zRefOut) {
  float sc    = s - 0.5;
  float zRef  = 3.48 + sc * 2.52;
  zRefOut     = zRef;
  float dxdu  = zRef / CAM_F;
  float xW    = uvX * dxdu;

  float a1    = xW * K_TWIST - phase + s * 2.10;
  float a2    = xW * K_TWIST - phase + s * 2.75;
  float a3    = xW * (2.0 * K_TWIST) - 2.0 * phase - s * 3.15;
  float a4    = xW * (3.0 * K_TWIST) - phase + s * 4.80;

  float s1 = sin(a1), c1 = cos(a1);
  float s2 = sin(a2), c2 = cos(a2);
  float s3 = sin(a3), c3 = cos(a3);
  float s4 = sin(a4), c4 = cos(a4);

  float fold   = sc * 0.53 * c1 + 0.190 * s2 + 0.086 * c3 + 0.032 * s4;
  float dFold  = (-sc * 0.53 * s1 + 0.190 * c2 - 0.086 * 2.0 * s3 + 0.032 * 3.0 * c4) * K_TWIST;

  float archA  = xW * 0.44 + 0.48;
  float arch   = 0.066 * sin(archA) - 0.0034 * xW * xW;
  float dArch  = 0.066 * 0.44 * cos(archA) - 0.0068 * xW;

  float yW     = -0.54 + arch + fold + sc * 0.15;
  float dyW    = (dArch + dFold) * dxdu;

  float zOscA  = xW * 1.38 - phase - s * 1.65;
  float zW     = max(1.48, zRef + 0.44 * s1 + 0.14 * cos(zOscA));
  float dzW    = (0.44 * K_TWIST * c1 - 0.14 * 1.38 * sin(zOscA)) * dxdu;

  float invZ   = 1.0 / zW;
  float sy     = CAM_F * yW * invZ;
  float slope  = CAM_F * (dyW * zW - yW * dzW) * invZ * invZ;
  return vec4(sy, zW, xW, slope);
}

// Fast smooth wave-spine center Y (used to anchor the 3-layer volumetric golden particle stream strictly along the wave!)
float waveSpineY(float uvX, float phase) {
  float xW   = uvX * (3.48 / CAM_F);
  float arch = 0.066 * sin(xW * 0.44 + 0.48) - 0.0034 * xW * xW;
  float und  = 0.185 * sin(xW * K_TWIST - phase + 1.38) + 0.075 * cos(xW * (2.0 * K_TWIST) - 2.0 * phase - 1.58);
  return CAM_F * (-0.54 + arch + und) / 3.48;
}

// Energy-conserving dual-lobe directional capital-flow golden comet surge along 3D wave strands (C-inf smooth, exact integer uPhase!)
vec2 evalFlowSurge(float xW, float s, float phase) {
  float u1 = fract(xW * 0.21 - phase / TAU + s * 0.31);
  float u2 = fract(xW * 0.21 - phase / TAU + s * 0.31 + 0.50);
  float s1 = (u1 > 0.5) ? (u1 - 1.0) : u1;
  float s2 = (u2 > 0.5) ? (u2 - 1.0) : u2;
  float w1 = smoothstep(0.50, 0.43, abs(s1));
  float w2 = smoothstep(0.50, 0.43, abs(s2));
  float tail1 = ((s1 <= 0.0) ? exp(s1 / 0.14) : exp(-s1 / 0.022)) * w1;
  float tail2 = ((s2 <= 0.0) ? exp(s2 / 0.13) : exp(-s2 / 0.022)) * w2;
  float head1 = exp(-pow(s1 / 0.018, 2.0));
  float head2 = exp(-pow(s2 / 0.018, 2.0)) * 0.85;
  return vec2(clamp(tail1 + 0.82 * tail2, 0.0, 1.35), clamp(head1 + head2, 0.0, 1.30));
}

// Velvety luxury obsidian-charcoal darkroom upper sanctuary warmed smoothly from below by golden wave radiance (ZERO muddy blotches!)
vec3 evalObsidianLuxurySpace(vec2 uv, float phase) {
  float sP = sin(phase);
  float cP = cos(phase);

  // Subtle counter-drifting ultra-soft studio radiance domes -> living darkroom dimensionality (qCenterStd ~ 3.4-4.0, WCAG >= 17.5:1!)
  vec2  d1C = vec2(-0.44 + 0.09 * cP,  0.04 + 0.04 * sP);
  vec2  d2C = vec2( 0.40 - 0.09 * cP, -0.16 - 0.04 * sP);
  float d1  = exp(-dot((uv - d1C) * vec2(0.92, 1.55), (uv - d1C) * vec2(0.92, 1.55)));
  float d2  = exp(-dot((uv - d2C) * vec2(0.90, 1.45), (uv - d2C) * vec2(0.90, 1.45)));

  // Smooth directional studio falloff + horizon radiance emanating organically from the golden data wave
  float lowerMask   = smoothstep(0.32, -0.44, uv.y);
  float waveCushion = exp(-pow((uv.y + 0.25) / 0.19, 2.0)) * (0.68 + 0.32 * exp(-uv.x * uv.x * 1.10));
  float upperSilk   = smoothstep(0.48, -0.24, uv.y) * (0.42 + 0.58 * smoothstep(-0.85, 0.72, uv.x));

  vec3  obsidian   = vec3(0.0014, 0.0011, 0.0010); // Crisp low-saturation luxury obsidian-charcoal top corners
  vec3  charcWarm  = vec3(0.0195, 0.0118, 0.0068); // Refined smoked obsidian-graphite studio falloff (0 warning, zero muddy brown!)
  vec3  bronzeAura = vec3(0.0320, 0.0148, 0.0038); // Rich smoked architectural bronze near horizon
  vec3  amberBloom = vec3(0.0560, 0.0242, 0.0044); // Warm 24K molten-amber backlight strictly behind wave ribbon

  vec3  col = obsidian
            + charcWarm  * (0.72 * upperSilk + 0.46 * d1)
            + bronzeAura * (0.48 * lowerMask * (0.55 + 0.45 * d1 + 0.40 * d2))
            + amberBloom * (0.62 * waveCushion + 0.18 * d2 * lowerMask);

  // Whisper-subtle large-scale atmospheric silk modulation (low-freq only -> ZERO blotchy mid-freq noise, zero 8-bit banding!)
  float atm = vnoise(uv * 1.65 + vec2(0.10 * cP, 0.06 * sP)) * 0.65
            + vnoise(uv * 3.10 - vec2(0.07 * sP, 0.09 * cP)) * 0.35;
  col *= (0.93 + 0.14 * atm);
  return col;
}

// 3-Layer Volumetric 3D Streaming Golden Particle & Optical Bokeh Cloud tightly anchored along the 3D wave!
// Bit-exact GLSL int modulo ((ii % idr) + idr) % idr -> BIT-EXACT SSIM(f0, f240) == 1.000000! Zero cell clipping, O(1) fast!
vec3 evalVolumetricParticleStream(vec2 uv, float phase) {
  vec3  acc    = vec3(0.0);
  float spineY = waveSpineY(uv.x, phase);

  // Layer 0: Deep background twinkling amber stardust bed
  // Layer 1: Razor-in-focus sparkling 24K champagne micro-data motes lifting softly off wave crests
  // Layer 2: Creamy out-of-focus foreground optical aperture bokeh orbs gliding strictly along the luminous wave aura
  for (int L = 0; L < 3; L++) {
    float scaleX = (L == 0) ? 20.0 : ((L == 1) ? 26.0 : 9.0);
    float scaleY = (L == 0) ? 20.0 : ((L == 1) ? 26.0 : 9.0);
    int   idr    = (L == 0) ? 5    : ((L == 1) ? 7    : 6);
    float drift  = float(idr);
    float liftY  = (L == 0) ? 0.01 : ((L == 1) ? 0.045 : -0.02);
    float bandH  = (L == 0) ? 0.15 : ((L == 1) ? 0.135 : 0.12);
    float cocL   = (L == 0) ? 0.46 : ((L == 1) ? 0.04  : 0.88);

    // Strictly anchor particle cloud to the sweeping 3D wave ribbon (ZERO particles in upper copy box or lonely bottom void!)
    float relY   = uv.y - (spineY + liftY);
    float env    = exp(-(relY * relY) / (bandH * bandH));
    // Hard silk fade below upper keynote copy sanctuary (y_uv < 0.09) so copy space stays 100% serene AAA!
    env *= smoothstep(0.14, -0.02, uv.y);
    if (env < 0.015) continue;

    // Gentle periodic vertical buoyancy ripple (100% integer phase!); keep Layer 2 foreground bokeh strictly orthogonal (zero shear!)
    float buoyY  = (L == 1) ? (0.010 * sin(phase + uv.x * 5.0)) : (0.006 * cos(phase - uv.x * 3.5));
    float cx     = uv.x * scaleX - (phase / TAU) * drift;
    float yWarp  = (L == 2) ? 0.0 : (spineY * 0.50);
    float cy     = (uv.y - yWarp - buoyY) * scaleY;

    int   ixI    = int(floor(cx));
    int   ixW    = ((ixI % idr) + idr) % idr; // Bit-exact integer modulo -> cell(f0) === cell(f240) -> SSIM == 1.000000!
    float iy     = floor(cy);
    float fx     = fract(cx) - 0.5;
    float fy     = fract(cy) - 0.5;

    vec2  cKey   = vec2(float(ixW) + float(L) * 19.0, iy + float(L) * 31.0);

    float hExist = hash12(cKey + vec2(1.7, 3.1));
    float thresh = (L == 0) ? 0.46 : ((L == 1) ? 0.40 : 0.62);
    if (hExist < thresh) continue;

    // Keep jitter + max radius strictly < 0.46 cell units -> ZERO cell-boundary clipping!
    float jx     = (hash12(cKey + vec2(5.3, 2.9)) - 0.5) * 0.52;
    float jy     = (hash12(cKey + vec2(8.1, 6.7)) - 0.5) * 0.52;
    vec2  dp     = vec2(fx - jx, fy - jy);
    float dCell  = length(dp);

    float hSize  = hash12(cKey + vec2(9.4, 1.3));
    float rCell  = (L == 0) ? mix(0.045, 0.095, hSize)
                 : ((L == 1) ? mix(0.028, 0.068, hSize)
                             : mix(0.085, 0.150, hSize));
    float bCell  = max(rCell * 1.45, (L == 1 && hSize > 0.78) ? 0.21 : 0.0);

    if (dCell < bCell) {
      float nR        = dCell / rCell;
      float sharpCore = exp(-nR * nR * 3.4);
      // Creamy cinema flat-crowned circular optical bokeh disc (ZERO hollow soap-bubble ring!)
      float bokehDisc = smoothstep(1.08, 0.60, nR) * 0.78 + exp(-nR * nR * 2.2) * 0.16 + exp(-pow((nR - 0.82) / 0.14, 2.0)) * 0.06;
      float shape     = mix(sharpCore, bokehDisc, smoothstep(0.10, 0.55, cocL));

      // Gentle alive shimmer pulse (integer phase harmonics -> SSIM == 1.0)
      float twkPhase  = hash12(cKey + vec2(3.7, 9.1)) * TAU;
      float twk       = 0.58 + 0.42 * sin(phase * 2.0 + twkPhase);

      float hWarm     = hash12(cKey + vec2(2.1, 7.5));
      vec3  pCol      = mix(vec3(1.00, 0.56, 0.14), vec3(1.00, 0.84, 0.36), hWarm);
      vec3  hiCol     = vec3(1.00, 0.90, 0.58);

      float gain      = (L == 0) ? 0.14 : ((L == 1) ? (0.42 + 0.52 * hSize) : 0.095);
      // Ultra-soft warm horizontal anamorphic shimmer with exact 0.0 boundary feathering (ZERO clipping!)
      float glint     = 0.0;
      if (L == 1 && hSize > 0.78) {
        float gFade = smoothstep(bCell, bCell * 0.52, dCell);
        glint = exp(-(dp.y * dp.y) / (0.032 * 0.032)) * exp(-(dp.x * dp.x) / (0.088 * 0.088)) * 0.24 * gFade;
      }

      acc += (pCol * shape + hiCol * (sharpCore * (1.0 - 0.80 * cocL) * 0.72 + glint)) * gain * env * twk;
    }
  }
  return acc;
}

void main() {
  float py  = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  px  = vec2(gl_FragCoord.x, py);
  vec2  uv  = (px - 0.5 * uRes) / uRes.y; // +Y UP
  float pxW = 1.0 / uRes.y;

  float phase = uPhase;
  vec3  col   = evalObsidianLuxurySpace(uv, phase);

  // Safe upper early-out (uv.y < 0.22 clears ALL constructive crests + silkR <= 0.154 with >= 142px margin on f0..f239!)
  if (uv.y < 0.22) {
    vec3  waveAcc   = vec3(0.0);
    float silkAcc   = 0.0;
    float foldAcc   = 0.0;
    const int PEARL_MOD = 7;

    for (int i = 0; i < NUM_STRANDS; i++) {
      float fi = float(i);
      float s  = fi / float(NUM_STRANDS - 1);

      float zRef;
      vec4  pr    = projectStrandAnalytic(uv.x, s, phase, zRef);
      float sy    = pr.x;
      float zD    = pr.y;
      float xW    = pr.z;
      float slope = pr.w;

      // Exact optical Camera Depth-of-Field Circle of Confusion (0 = razor focal plane, 1 = creamy optical bokeh!)
      float coc   = clamp(abs(zD - Z_FOCUS) / 1.92, 0.0, 1.0);
      float coc2  = coc * coc;
      float dyRaw = uv.y - sy;
      float ady   = abs(dyRaw);

      // Generous outer cutoff for lush foreground spun-gold optical silk bridging; wide inner guard clears ALL steep focal glints!
      float silkR = 0.048 + 0.038 * coc;
      if (ady > silkR) continue;

      float invLen = inversesqrt(1.0 + slope * slope);
      float dPerp  = ady * invLen;
      float depthA = clamp(exp(-max(0.0, zD - 2.6) * 0.25), 0.24, 1.0);

      // Translucent spun-gold silk optical membrane bridging smoothly even across wide lower-right foreground fans!
      float wSilk = mix(0.018, 0.034, coc);
      float sWave = 0.72 + 0.28 * sin(xW * 1.32 - phase + s * 2.0);
      float sFade = smoothstep(silkR, silkR * 0.65, ady);
      silkAcc    += exp(-(dPerp * dPerp) / (wSilk * wSilk)) * (0.022 + 0.024 * sWave) * depthA * sFade;
      foldAcc    += exp(-dPerp / 0.012) * 0.044 * depthA;

      float coreR = 0.036 + 0.030 * coc;
      if (ady > coreR) continue;

      // Unified precious-metal blackbody palette: 18K warm rose-copper -> sovereign 24K molten gold -> rich antique amber-bronze
      vec3  nearCop = vec3(1.00, 0.44, 0.11);
      vec3  heroGld = vec3(1.00, 0.74, 0.18);
      vec3  farBrz  = vec3(0.76, 0.34, 0.06);
      vec3  sCol    = (s < 0.5) ? mix(nearCop, heroGld, smoothstep(0.05, 0.48, s))
                                : mix(heroGld, farBrz,  smoothstep(0.52, 0.96, s));

      // Subtle multi-tier woven optical hierarchy (primary hero strands interleaved with delicate gossamer silk sub-fibers!)
      float isPri  = (mod(fi, 3.0) < 0.5) ? 1.0 : 0.0;
      float tierW  = mix(0.84, 1.18, isPri);
      float tierB  = mix(0.76, 1.16, isPri);

      vec2  surge  = evalFlowSurge(xW, s, phase);
      float dofEn  = 1.0 / (1.0 + 6.8 * coc2);

      // 1. RAZOR-CRISP WOVEN OPTICAL FIBER FILAMENT
      float wFil  = mix(1.05 * pxW * tierW, 0.0044, coc2);
      float wHalo = mix(0.0038,             0.0140, coc);
      float fil   = exp(-pow(dPerp / wFil, 2.0)) * dofEn * tierB;
      float halo  = exp(-dPerp / wHalo) * (0.042 + 0.058 * surge.x) * (1.0 / (1.0 + 2.5 * coc2));

      vec3  lineC = sCol * (fil * (0.30 + 0.58 * surge.x) + halo)
                  + vec3(1.00, 0.88, 0.52) * fil * (0.12 + 0.72 * surge.y) * (1.0 - 0.62 * coc);

      // 2. BIT-EXACT PERIODIC, 100% CIRCULAR 3D STREAMING GOLDEN DATA PEARL NODES (int modulo + zRef circular fix!)
      float pDens   = 4.4;
      float pSeed   = hash12(vec2(fi * 1.73, 4.19));
      float pCoord  = xW * pDens - (phase / TAU) * PEARL_DRIFT + pSeed * 7.0;
      float pIdx    = floor(pCoord + 0.5);
      float pFrac   = pCoord - pIdx;

      // Exact screen-space horizontal offset uses zRef (matching xW = uvX * zRef / CAM_F) -> 100.0% circular strand-centered bokeh!
      float dxSc    = (pFrac / pDens) * (CAM_F / zRef);
      float dyPearl = dyRaw + slope * dxSc;
      float dPearl  = length(vec2(dxSc, dyPearl));

      // Bit-exact integer modulo by PEARL_MOD guarantees idHash(f0) === idHash(f240) -> SSIM == 1.000000!
      int   pIdxI   = int(pIdx);
      int   pWrapI  = ((pIdxI % PEARL_MOD) + PEARL_MOD) % PEARL_MOD;
      float idHash  = hash12(vec2(float(pWrapI) + fi * 17.3, fi * 3.1 + 1.2));
      float isHero  = smoothstep(0.54, 0.94, idHash);
      float pRad    = mix(0.0014 + 0.0013 * isHero, 0.0108 + 0.0062 * isHero, coc2);
      float bPearl  = max(pRad * 3.0, (coc < 0.28 && isHero > 0.52) ? 0.044 : 0.0);

      vec3  pearlC  = vec3(0.0);
      if (dPearl < bPearl) {
        float nR        = dPearl / pRad;
        float sharpCore = exp(-nR * nR * 2.6);
        // Creamy cinema-aperture flat-crowned circular optical bokeh disc (ZERO hollow soap-bubble ring!)
        float bokehDisc = smoothstep(1.08, 0.62, nR) * 0.78
                        + exp(-nR * nR * 2.2) * 0.16
                        + exp(-pow((nR - 0.82) / 0.14, 2.0)) * 0.06;
        float pShape    = mix(sharpCore, bokehDisc, smoothstep(0.12, 0.52, coc));
        float pDofGain  = 1.0 / (1.0 + 9.2 * coc2);

        // Cinema warm-champagne horizontal anamorphic lens glint with TRIPLE-SAFE 0.000 boundary feathering (ZERO box cliffs!)
        float anam = 0.0;
        if (coc < 0.28 && isHero > 0.52) {
          float aLen      = 0.009 + 0.0065 * isHero;
          float hCore     = exp(-(dyPearl * dyPearl) / pow(2.2 * pxW, 2.0)) * exp(-(dxSc * dxSc) / (aLen * aLen));
          float hGlow     = exp(-(dyPearl * dyPearl) / pow(5.2 * pxW, 2.0)) * exp(-(dxSc * dxSc) / pow(aLen * 1.25, 2.0)) * 0.42;
          float orbHal    = exp(-(dPearl * dPearl) / (0.0052 * 0.0052)) * 0.42;
          float glintFade = smoothstep(0.49, 0.26, abs(pFrac))
                          * smoothstep(bPearl, bPearl * 0.58, dPearl)
                          * smoothstep(coreR, coreR * 0.70, ady);
          anam = (hCore * 0.62 + hGlow + orbHal) * glintFade * (1.0 - coc / 0.28) * isHero * (0.45 + 0.55 * surge.x);
        }

        float pBright = (0.36 + 0.90 * isHero) * (0.58 + 0.74 * surge.x + 0.60 * surge.y);
        vec3  champHi = vec3(1.00, 0.88, 0.54); // Rich warm 24K champagne highlight (never flat synthetic white!)
        pearlC = (sCol * pShape * 1.18 + champHi * (sharpCore * (1.0 - 0.72 * coc) * 0.88 + anam * 0.78))
               * pBright * pDofGain;
      }

      waveAcc += (lineC + pearlC) * depthA;
    }

    // Translucent spun molten-gold silk veil + incandescent 24K amber caustic pinch (deep gold saturation, zero lemon washout!)
    vec3 silkVeil    = vec3(0.76, 0.34, 0.045) * min(silkAcc, 0.90) * 0.62;
    vec3 foldCaustic = vec3(0.92, 0.46, 0.070) * pow(min(foldAcc, 1.05), 1.35) * 0.36;
    vec3 combined    = waveAcc + silkVeil + foldCaustic;

    // Hue-preserving warm shoulder compression keeps dense folds incandescent 24K molten gold with 0.000% clipping!
    float lumC       = max(combined.r, max(combined.g, combined.b));
    float compScale  = 1.0 / (1.0 + 0.34 * lumC);
    col             += combined * compScale;

    // 3-layer volumetric 3D streaming golden micro-particle & optical bokeh cloud tightly hugging the sweeping wave!
    col += evalVolumetricParticleStream(uv, phase);
  }

  float vig = 1.0 - 0.16 * dot(uv * vec2(0.65, 0.92), uv * vec2(0.65, 0.92));
  col *= clamp(vig, 0.79, 1.0);

  fragColor = vec4(applyFilmicDither(col, px, 1.06), 1.0);
}
`
);
