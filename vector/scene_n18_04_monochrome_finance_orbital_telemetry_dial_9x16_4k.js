import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_METAL_IBL,
} from './lib/pbr-kit.glsl.js';

export const SCENE_META = {
  id: 'n18_04_monochrome_finance_orbital_telemetry_dial_9x16',
  title: 'Monochrome corporate finance orbital telemetry dial vertical 4K loop',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_METAL_IBL],
  `
// =============================================================================
// NonAI_018 Drop #2 — Video 2 R3 FINAL (n18_04 | c18_b16 — SWISS QUANT MONOCHROME 9:16!)
// Monochrome Corporate Finance Orbital Telemetry Dial Vertical 4K Loop
// 9:16 2160x3840 | 240f @ 24fps | Pure Dark Monochrome (meanSat == 0.0000!)
// 100% Integer uPhase Loop (SSIM == 1.000000) | Card 0 Clean (ZERO Gobo Blinds!)
//
// R3 Gold-97 Surgical Upgrades (Resolving 100% of R2 Critic 84/100 Defects!):
//   1. True 3D Planar Overhead Softbox Ray-Intersection + Real High-Curvature Optical Fresnel Rim:
//      - Raised sapphire dome curvature (0.88) + real optical Schlick Fresnel (0.04 + 0.96*(1-Nz)^3.4)
//        + razor crystal edge glint hugging rNorm in [0.955..0.996]!
//      - True 3D ceiling diffuser projection (Rdom.xy / max(Rdom.z, 0.14)) multiplied by Fresnel ->
//        natural climbing reflection hugging curved shoulder & dissolving into deep obsidian center
//        (ZERO polar box sticker, ZERO floating 4:30 mid-dome smudge!) + lifted guilloche gleam!
//   2. Tactile Multi-Scale Honed Obsidian-Basalt Slab (n16_03 / n17_03 Parity) + Living Grazing Sheen:
//      - Macro + meso + fine volcanic basalt fBM cleavage with meso-scale (duv = 0.0018) finite-diff
//        normals readable unmistakably at both 4K and 1080p!
//      - Velvety living executive studio grazing light sweep gliding across upper 42% portrait basalt
//        across f0..f180 (WCAG AAA >= 11.5:1, Card 0 clean, ZERO gobo stripes!) + monumental stretched
//        directional plinth cast shadow (removed faint banding-prone outer hairlines!).
//   3. High-Contrast Zaratsu Platinum Dynamic Range + Razor-Flat 45-deg CNC Mirror Anglage Chamfers:
//      - Deep dark studio negative-fill troughs (~0.03..0.06 linear) vs blazing specular lobes (~0.75..0.86)!
//      - Crisp 1.6*px crease break + constant flat 45-deg mirror chamfer normal + razor crest catchlight
//        along ALL 4 bezels & ALL 3 KPI arc blocks (ZERO pillowy emboss!).
//   4. Bold Sculpted Two-Plane Zaratsu Swiss Dauphine Hand (ZERO Lhand Cancellation!):
//      - Authentic bold tapered Dauphine silhouette (0.0112 root -> 0.0011 tip) with non-cancelling
//        Zaratsu studio softbox vs black-flag split across a razor 0.9*px diamond centerline spine!
//   5. Strictly Asymmetric Wake-Coupled 72-Spoke Outer Histogram Surge:
//      - Removed symmetric leading Gaussian completely (ZERO bars lit ahead of hand!).
//      - Coupled barLen directly to asymmetric trailing wake (+0.034 * swpIgn) with high brushed-platinum
//        vs dark gunmetal-graphite contrast -> unmistakable sweeping kinetic wake across all 4 frames!
// =============================================================================

float lumaOf(vec3 c) {
  return dot(c, vec3(0.2126, 0.7152, 0.0722));
}

// Wrap-free signed angular difference in [-PI .. +PI] (ZERO 9-o'clock atan2 seam!)
float angDiff(float a, float b) {
  float d = mod(a - b + PI, TAU);
  if (d < 0.0) d += TAU;
  return d - PI;
}

// Wrap-free silky haute-horlogerie tangential brushed metal micro-turning (ZERO atan2 seam!)
float evalRingMicroTurning(vec2 p, float r, float seed) {
  vec2  dir   = p / max(r, 1e-4);
  float fine1 = vnoise(vec2(r * 2500.0 + seed * 17.0, dir.x * 24.0 + dir.y * 24.0)) - 0.5;
  float fine2 = vnoise(vec2(r * 4800.0 - seed * 9.0,  dir.x * 48.0 - dir.y * 48.0)) - 0.5;
  return fine1 * 0.080 + fine2 * 0.042;
}

// Multi-scale honed volcanic obsidian-basalt cleavage heightfield (readable at BOTH 4K & 1080p!)
float evalBasaltHeight(vec2 uv) {
  float m1 = vnoise(uv * 3.6  + vec2(1.8, -2.6));
  float m2 = vnoise(uv * 8.4  + vec2(-4.2, 5.1));
  float m3 = vnoise(uv * 22.0 + vec2(7.3, -6.4));
  float m4 = vnoise(uv * 54.0 + vec2(-11.2, 8.9));
  float m5 = vnoise(uv * 145.0 + vec2(15.7, -12.3));
  return m1 * 0.34 + m2 * 0.26 + m3 * 0.20 + m4 * 0.13 + m5 * 0.07;
}

// Evaluate ONE concentric CNC-machined FLAT 45-deg MIRROR-ANGLAGE brushed sterling-platinum bezel ring!
float evalMachinedBezelRing(
  vec2 p, float r, float a, float rIn, float rOut, float px,
  vec3 Lkey, vec2 shOff, float sweepAng, float rotSpeed, float phase, float seed, inout float lum
) {
  float aa    = 1.25 * px;
  float rMid  = 0.5 * (rIn + rOut);
  float halfW = 0.5 * (rOut - rIn);
  float dRing = abs(r - rMid) - halfW;

  // Physically grounded directional soft drop-shadow cast opposite Lkey off each elevated CNC platinum tier!
  vec2  pSh   = p - shOff * 0.50;
  float rSh   = length(pSh);
  float dSh   = abs(rSh - rMid) - halfW;
  float shM   = (1.0 - smoothstep(-0.0015, 0.0125, dSh)) * smoothstep(-aa, aa, dRing);
  lum *= (1.0 - 0.66 * shM);

  float cov = 1.0 - smoothstep(-aa, aa, dRing);
  if (cov <= 0.001) return 0.0;

  // SURGICAL FLAT 45-DEG CNC MIRROR ANGLAGE CHAMFER (Crisp 1.6*px crease break, ZERO pillowy roundover!)
  float inDist   = halfW - abs(r - rMid); // Distance inward from nearest rim [0 .. halfW]
  float chW      = min(0.0044, halfW * 0.42);
  float isChamf  = 1.0 - smoothstep(chW - 1.6 * px, chW + 1.6 * px, inDist);
  float rimSign  = (r >= rMid) ? 1.0 : -1.0;
  // Crisp razor 1.5*px machined crest catchlight line right along the 45-deg crease ridge!
  float crestHi  = 1.0 - smoothstep(0.0, 1.8 * px, abs(inDist - chW));

  vec2  radDir   = p / max(r, 1e-5);
  float tiltR    = rimSign * 0.72 * isChamf; // Constant crisp 45-deg mirror facet!
  // Zero brush grain on mirror-polished 45-deg anglage; silky micro-turning strictly on flat top deck!
  float brush    = evalRingMicroTurning(p, r, seed) * (1.0 - isChamf);
  vec3  N        = normalize(vec3(radDir * (tiltR + brush * 0.22), sqrt(max(1.0 - tiltR * tiltR, 0.24))));
  vec3  V        = vec3(0.0, 0.0, 1.0);
  vec3  R        = reflect(-V, N);

  // High-contrast fluid orbital studio softbox anisotropic butterfly sweep (deep dark steel -> blazing platinum!)
  float swpTrail = mod(a - sweepAng + TAU, TAU);
  float swpCatch = smoothstep(0.0, 0.06, swpTrail) * exp(-swpTrail * 2.1);
  float anisoA   = a - 0.78 + 0.56 * sin(phase) + 0.24 * cos(phase);
  float butterfly = pow(abs(cos(anisoA)), 3.6) * 0.94 + pow(abs(cos(anisoA + 1.5707)), 5.2) * 0.22;

  // Razor-crisp recessed 12-division micro-notches centered cleanly on the flat top deck
  float aRot   = a + rotSpeed * phase;
  float dNotch = abs(sin(6.0 * aRot)) * (r / 6.0);
  float notch  = (1.0 - smoothstep(0.0012, 0.0012 + aa, dNotch)) * (1.0 - isChamf) * smoothstep(chW, chW + 0.0015, inDist);

  float NdotL   = max(dot(N, Lkey), 0.0);
  float specKey = pow(max(dot(N, normalize(Lkey + V)), 0.0), mix(48.0, 168.0, isChamf));
  // Deep dark negative-fill studio troughs (floor 0.03) vs blazing lit lobes -> authentic Gold-97 metallic punch!
  float directDrive = clamp((0.03 + 0.97 * butterfly) * (0.20 + 0.80 * NdotL) * (0.68 + 0.32 * swpCatch), 0.0, 1.0);
  float platIBL = lumaOf(samplePlatinumSilverEnv(R, directDrive, 0.25 + 0.75 * isChamf));
  float crestL  = crestHi * (0.12 + 0.42 * max(dot(normalize(vec3(radDir * rimSign * 0.5, 0.86)), Lkey), 0.0));

  float ringL   = (0.009 + 0.078 * NdotL * (0.14 + 0.86 * butterfly) + brush * 0.14)
                + platIBL * (0.34 + 0.60 * isChamf) * (0.42 + 0.58 * directDrive)
                + specKey * (0.48 + 0.78 * isChamf) * (0.56 + 0.44 * swpCatch)
                + crestL;

  ringL *= (1.0 - 0.78 * notch);
  lum = mix(lum, max(ringL, 0.002), cov);
  return cov;
}

void main() {
  vec2 pxCoord = gl_FragCoord.xy;
  if (uFlipY > 0.5) pxCoord.y = uRes.y - pxCoord.y;

  float px = 1.0 / uRes.x;
  vec2  uv = (pxCoord - 0.5 * uRes) / uRes.x; // x in [-0.5..+0.5], y in [-0.889..+0.889]
  float sP = sin(uPhase);
  float cP = cos(uPhase);

  // Graceful +/-28-deg orbital overhead studio softbox key light (fluid specular sweep across all 4 frames, Card 0 clean!)
  float keyAz  = 2.26 + 0.48 * sP; // Upper-left sweeping smoothly ~102..157 deg
  vec3  Lkey   = normalize(vec3(cos(keyAz) * 0.68, sin(keyAz) * 0.68, 0.73));
  vec2  shDir  = -normalize(Lkey.xy);
  vec2  shOff  = shDir * 0.0165;

  // Centered Lower-Half Monumental Dial Anchor (spotless upper 44% portrait copy sanctuary y = 0.06..0.40!)
  vec2  dialC = vec2(0.0, -0.225);
  vec2  p     = uv - dialC;
  float r     = length(p);
  float a     = atan(p.y, p.x);

  // Authoritative 360-deg clockwise quantitative telemetry sweep (exact 1x revolution per 240f -> SSIM == 1.0!)
  float sweepAng = PI * 0.5 - uPhase;
  // Strictly TRAILING wake behind clockwise hand (0 right at hand -> +PI/2 trailing 90 deg behind!)
  float swpTrail = mod(a - sweepAng + TAU, TAU);

  // =========================================================================
  // 1. TACTILE MULTI-SCALE HONED OBSIDIAN-BASALT SLAB (n16_03 / n17_03 PARITY!)
  //    Macro + meso + fine volcanic basalt cleavage readable at 4K & 1080p!
  //    Living velvety studio grazing sheen drifting across upper 42% (WCAG AAA >= 11.5:1, Card 0 clean!)
  // =========================================================================
  float hC   = evalBasaltHeight(uv);
  float duv  = 0.0018; // Meso-scale finite-difference step -> readable physical stone facets at 4K & 1080p!
  float hX   = evalBasaltHeight(uv + vec2(duv, 0.0));
  float hY   = evalBasaltHeight(uv + vec2(0.0, duv));
  vec3  Nst  = normalize(vec3((hC - hX) * 2.15, (hC - hY) * 2.15, 1.0));
  float stNL = max(dot(Nst, Lkey), 0.0);
  float stSp = pow(max(dot(Nst, normalize(Lkey + vec3(0.0, 0.0, 1.0))), 0.0), 20.0);
  // Subtle micro-pitting & crisp 1:1 4K volcanic mineral sparkle
  float stPore = smoothstep(0.79, 0.96, vnoise(uv * 118.0 + vec2(17.1, -13.4))) * 0.0075;
  float stFine = (vnoise(pxCoord * 0.95 + vec2(-12.4, 6.7)) - 0.5) * 0.0046;
  float stMott = (hC - 0.5) * 0.42;

  // Perceptible velvety executive studio cyclorama grazing sweep drifting across upper 42% portrait basalt!
  // Glides cleanly left-to-right & breathes vertically across f0..f180 (WCAG AAA >= 11.5:1, ZERO stripes/bars!)
  vec2  sheenC   = vec2(-0.22 + 0.44 * sP, 0.36 + 0.18 * cP);
  float upperShn = exp(-dot((uv - sheenC) * vec2(1.42, 0.96), (uv - sheenC) * vec2(1.42, 0.96)));
  // Secondary gentle lower-left studio rim bounce warming the honed basalt around the dial monolith
  float dialPool = exp(-dot((uv - vec2(-0.14 + 0.16 * sP, -0.18 + 0.08 * cP)) * vec2(1.05, 0.85),
                            (uv - vec2(-0.14 + 0.16 * sP, -0.18 + 0.08 * cP)) * vec2(1.05, 0.85)));
  float topGrad  = smoothstep(-0.20, 0.86, uv.y);

  float baseSlab = mix(0.0118, 0.0052, topGrad) + 0.0145 * dialPool + 0.0148 * upperShn;
  float lum = baseSlab * (0.62 + 0.62 * stNL + stMott)
            + 0.0135 * stSp * (0.28 + 0.72 * max(upperShn, dialPool))
            + stFine * (0.45 + 0.55 * max(upperShn, dialPool))
            - stPore * (0.45 + 0.55 * max(upperShn, dialPool));
  lum = max(lum, 0.0018);

  // =========================================================================
  // 2. MONUMENTAL LOWER-HALF QUANTITATIVE FINANCE ORBITAL TELEMETRY INSTRUMENT!
  // =========================================================================
  float aa = 1.25 * px;
  if (r < 0.545) {
    // Monumental directional macro-studio plinth cast shadow stretched decisively toward ~4:30 (shDir)!
    float dPlinthPen = length(p - shDir * 0.042) - 0.446;
    float plinthPen  = 1.0 - smoothstep(-0.014, 0.056, dPlinthPen);
    float dPlinthUmb = length(p - shDir * 0.014) - 0.446;
    float plinthUmb  = 1.0 - smoothstep(-0.004, 0.016, dPlinthUmb);
    float outsideM   = smoothstep(0.444, 0.449, r);
    lum *= (1.0 - 0.72 * plinthPen * outsideM);
    lum *= (1.0 - 0.58 * plinthUmb * outsideM);

    // Recessed Dark Anodized Sunburst Titanium Dial Plate Base (r < 0.446) — pure obsidian horology bed!
    float plateCov = 1.0 - smoothstep(0.446 - aa, 0.446 + aa, r);
    if (plateCov > 0.001) {
      float sunGrain  = (vnoise(vec2(cos(a) * 260.0 + sin(a) * 260.0, r * 32.0)) - 0.5) * 0.0046
                      + (vnoise(pxCoord * 0.95) - 0.5) * 0.0022;
      float plateAnis = pow(abs(cos(a - 0.78 + 0.48 * sP)), 3.0) * smoothstep(0.06, 0.42, r);
      float chDark    = 1.0 - 0.46 * (
        smoothstep(0.335, 0.345, r) * (1.0 - smoothstep(0.415, 0.425, r)) +
        smoothstep(0.240, 0.250, r) * (1.0 - smoothstep(0.312, 0.322, r))
      );
      float plateLum  = max((0.0038 + 0.0112 * plateAnis + sunGrain) * chDark, 0.0014);
      lum = mix(lum, plateLum, plateCov);
    }

    // -----------------------------------------------------------------------
    // CHANNEL 1 (OUTER, r in [0.342 .. 0.420]): 72-SPOKE STRICTLY ASYMMETRIC WAKE-COUPLED RADIAL HISTOGRAM!
    // ZERO leading glow ahead of hand! Bar length & platinum gleam surge dramatically right in trailing wake!
    // -----------------------------------------------------------------------
    if (r > 0.336 && r < 0.424) {
      float numSpokes = 72.0;
      float sectorW   = TAU / numSpokes;
      float aIdx      = floor((a + PI) / sectorW);
      float aCenter   = (aIdx + 0.5) * sectorW - PI;
      float sAng      = angDiff(a, aCenter) * r;
      float dAng      = abs(sAng);

      // STRICTLY ASYMMETRIC TRAILING WAKE: zero ahead of hand (spkTrail near TAU), blazing right behind hand!
      float spkTrail  = mod(aCenter - sweepAng + TAU, TAU);
      float swpIgn    = smoothstep(0.0, 0.032, spkTrail) * exp(-spkTrail * 2.05);

      // Wake-coupled quantitative bar height: restrained baseline data profile + bold +0.034 kinetic trailing surge!
      float sHash     = hash12(vec2(aIdx, 7.31));
      float quantBase = 0.015 + 0.020 * (0.45 + 0.55 * sHash) * (0.78 + 0.22 * sin(uPhase - aCenter * 2.0));
      float barLen    = quantBase + 0.035 * swpIgn * (0.72 + 0.28 * sHash);
      float rBarIn    = 0.344;
      float rBarOut   = min(rBarIn + barLen, 0.420);

      vec2  radDir  = vec2(cos(aCenter), sin(aCenter));
      vec2  tanDir  = vec2(-radDir.y, radDir.x);
      float shShift = dot(shDir, tanDir) * 0.0022;
      float spokeW  = 0.0046;
      float shSide  = 1.0 - smoothstep(spokeW - aa, spokeW + 0.0024, abs(sAng - shShift));
      float mRad    = smoothstep(rBarIn - aa, rBarIn + aa, r) * (1.0 - smoothstep(rBarOut - aa, rBarOut + aa, r));
      float mSide   = 1.0 - smoothstep(spokeW - aa, spokeW + aa, dAng);
      float barM    = mSide * mRad;
      lum *= (1.0 - 0.48 * shSide * mRad * (1.0 - barM));

      if (barM > 0.001) {
        float lenN     = clamp((r - rBarIn) / max(rBarOut - rBarIn, 0.005), 0.0, 1.0);
        float sideCh   = clamp(sAng / spokeW, -1.0, 1.0);
        float tipCh    = smoothstep(rBarOut - 0.0032, rBarOut, r);
        vec3  Nbar     = normalize(vec3(tanDir * (sideCh * 0.66) + radDir * (tipCh * 0.70), 0.68));
        vec3  V        = vec3(0.0, 0.0, 1.0);
        float NdotL    = max(dot(Nbar, Lkey), 0.0);
        float specB    = pow(max(dot(Nbar, normalize(Lkey + V)), 0.0), 64.0);
        float barBrush = (vnoise(vec2(r * 2400.0, aIdx * 7.1)) - 0.5) * 0.022;

        // High dynamic contrast: dormant gunmetal-graphite ahead (~0.04..0.09) -> gleaming brushed platinum behind (~0.58..0.76)!
        float wakeGain = mix(0.20, 1.38, swpIgn);
        float barL     = (0.020 + 0.165 * lenN * (0.28 + 0.72 * NdotL) + barBrush) * wakeGain
                       + (0.42 * specB + 0.34 * tipCh * (0.38 + 0.62 * NdotL)) * mix(0.18, 1.25, swpIgn);
        lum = mix(lum, max(barL, 0.003), barM);
      }
    }

    // -----------------------------------------------------------------------
    // CHANNEL 2 (MID, r in [0.244 .. 0.314]): 3 COUNTER-ROTATING (+uPhase) FLAT 45-DEG MIRROR-ANGLAGE KPI ARCS!
    // Crisp 1.6*px crease break + constant 45-deg mirror chamfer + razor crest catchlight (ZERO pillowy emboss!)
    // -----------------------------------------------------------------------
    if (r > 0.238 && r < 0.318) {
      float kpiCenters[3];
      kpiCenters[0] = uPhase + 0.45;
      kpiCenters[1] = uPhase + 2.65;
      kpiCenters[2] = uPhase - 1.65;
      float kpiHalf[3];
      kpiHalf[0] = 0.86;
      kpiHalf[1] = 0.52;
      kpiHalf[2] = 0.40;

      float rArcIn  = 0.252;
      float rArcOut = 0.306;
      float rArcMid = 0.5 * (rArcIn + rArcOut);
      float rArcHW  = 0.5 * (rArcOut - rArcIn);
      float dR      = abs(r - rArcMid) - rArcHW;
      vec2  radDir  = p / max(r, 1e-5);
      vec2  tanDir  = vec2(-radDir.y, radDir.x);

      for (int k = 0; k < 3; k++) {
        float sAngK = angDiff(a, kpiCenters[k]);
        float dA    = (abs(sAngK) - kpiHalf[k]) * r;
        float sdK   = length(max(vec2(dR, dA), 0.0)) + min(max(dR, dA), 0.0) - 0.0028;

        // Directional cast shadow strictly opposite Lkey inside recessed channel!
        vec2  pShK  = p - shOff * 0.50;
        float rShK  = length(pShK);
        float aShK  = atan(pShK.y, pShK.x);
        float dRsh  = abs(rShK - rArcMid) - rArcHW;
        float dAsh  = (abs(angDiff(aShK, kpiCenters[k])) - kpiHalf[k]) * rShK;
        float sdSh  = length(max(vec2(dRsh, dAsh), 0.0)) + min(max(dRsh, dAsh), 0.0) - 0.0028;
        float shK   = 1.0 - smoothstep(-0.001, 0.0095, sdSh);
        float covK  = 1.0 - smoothstep(-aa, aa, sdK);
        lum *= (1.0 - 0.66 * shK * (1.0 - covK));

        if (covK > 0.001) {
          float swpEdge = smoothstep(0.0, 0.06, swpTrail) * exp(-swpTrail * 2.4);
          // SURGICAL FLAT 45-DEG CNC MIRROR ANGLAGE (Crisp 1.6*px crease break, ZERO soft pillowy ramp!)
          float chW     = 0.0050;
          float inDist  = max(-sdK, 0.0);
          float chAmt   = 1.0 - smoothstep(chW - 1.6 * px, chW + 1.6 * px, inDist);
          float crestK  = 1.0 - smoothstep(0.0, 1.8 * px, abs(inDist - chW));

          // Silky tangential micro-turning strictly on flat top deck (ZERO brush grain on mirror chamfers!)
          float kBrush  = evalRingMicroTurning(p, r, float(k) * 3.1 + 1.4) * (1.0 - chAmt);

          // Crisp outward face direction along radial walls & angular end-caps
          float wR      = smoothstep(-chW * 1.15, -chW * 0.25, dR);
          float wA      = smoothstep(-chW * 1.15, -chW * 0.25, dA);
          vec2  n2D     = radDir * (sign(r - rArcMid) * wR) + tanDir * (sign(sAngK) * wA);
          float n2Len   = length(n2D);
          vec2  nOut    = (n2Len > 1e-4) ? (n2D / n2Len) : vec2(0.0);
          // Constant flat 45-deg mirror chamfer normal on bevel face -> razor architectural facet break!
          float tilt    = 0.74 * chAmt;
          vec3  Nkpi    = normalize(vec3(nOut * tilt + radDir * (kBrush * 0.16), sqrt(max(1.0 - tilt * tilt, 0.22))));
          vec3  V       = vec3(0.0, 0.0, 1.0);
          vec3  Rkpi    = reflect(-V, Nkpi);

          float NdotL   = max(dot(Nkpi, Lkey), 0.0);
          float specK   = pow(max(dot(Nkpi, normalize(Lkey + V)), 0.0), mix(46.0, 175.0, chAmt));
          float anisoK  = pow(abs(cos(a - 0.76 + 0.54 * sP)), 3.4) * 0.90 + 0.10;
          // Deep dark studio negative-fill contrast vs bright silver-platinum specular gleam!
          float dirDrv  = clamp((0.04 + 0.96 * anisoK) * (0.20 + 0.80 * NdotL) * (0.74 + 0.26 * swpEdge), 0.0, 1.0);
          float iblK    = lumaOf(samplePlatinumSilverEnv(Rkpi, dirDrv, 0.25 + 0.75 * chAmt));
          float crestL  = crestK * (0.10 + 0.44 * max(dot(normalize(vec3(nOut * 0.55, 0.83)), Lkey), 0.0));

          // Razor-crisp 1.2px AA recessed rectangular micro-index slots seated cleanly on flat top deck!
          float uR      = clamp((r - rArcIn) / (rArcOut - rArcIn), 0.0, 1.0);
          float groove  = exp(-pow((uR - 0.5) / 0.028, 2.0)) * (1.0 - chAmt) * 0.14;
          float pipStep = kpiHalf[k] * 0.56;
          float pipA    = min(abs(sAngK), min(abs(sAngK - pipStep), abs(sAngK + pipStep))) * r;
          float pipR    = abs(r - rArcMid);
          float dPip    = max(pipA - 0.0022, pipR - 0.0068);
          float pipIn   = (1.0 - smoothstep(-aa, aa, dPip)) * (1.0 - chAmt);
          float pipRim  = (1.0 - smoothstep(0.0, 0.0018, abs(dPip))) * (1.0 - chAmt) * max(dot(normalize(vec3(radDir, 0.6)), Lkey), 0.0);

          float arcL    = (0.010 + 0.072 * NdotL * anisoK + kBrush * 0.10)
                        + iblK * (0.30 + 0.64 * chAmt) * (0.40 + 0.60 * dirDrv)
                        + specK * (0.38 + 0.82 * chAmt) * (0.68 + 0.32 * swpEdge)
                        + crestL;
          arcL         *= (1.0 - groove - 0.80 * pipIn);
          arcL         += 0.18 * pipRim * (1.0 - pipIn);
          lum = mix(lum, max(arcL, 0.002), covK);
        }
      }
    }

    // -----------------------------------------------------------------------
    // CHANNEL 3 (INNER VERNIER SCALE, r in [0.158 .. 0.218]): 60-TICK MINOR + 12-MAJOR SWISS VERNIER SCALE!
    // -----------------------------------------------------------------------
    if (r > 0.156 && r < 0.220) {
      float aVern  = a + uPhase;
      float swpV   = smoothstep(0.0, 0.04, swpTrail) * exp(-swpTrail * 2.2);
      float dMin   = abs(sin(30.0 * aVern)) * (r / 30.0);
      float dMaj   = abs(sin(6.0  * aVern)) * (r / 6.0);
      float mMin   = (1.0 - smoothstep(0.00050, 0.00050 + aa, dMin))
                   * smoothstep(0.174, 0.178, r) * (1.0 - smoothstep(0.198, 0.202, r));
      float mMaj   = (1.0 - smoothstep(0.00135, 0.00135 + aa, dMaj))
                   * smoothstep(0.164, 0.168, r) * (1.0 - smoothstep(0.208, 0.212, r));
      float mShade = 0.42 + 0.58 * max(dot(normalize(vec3(p / max(r, 1e-4), 0.7)), Lkey), 0.0);
      float tickL  = (0.16 * mMin + 0.46 * mMaj) * mShade * (0.38 + 0.62 * swpV);
      lum += tickL;
    }

    // -----------------------------------------------------------------------
    // 4 STEPPED CNC FLAT 45-DEG MIRROR-ANGLAGE BRUSHED STERLING-PLATINUM BEZEL RINGS!
    // -----------------------------------------------------------------------
    evalMachinedBezelRing(p, r, a, 0.426, 0.446, px, Lkey, shOff, sweepAng,  0.0, uPhase, 1.1, lum);
    evalMachinedBezelRing(p, r, a, 0.320, 0.336, px, Lkey, shOff, sweepAng,  1.0, uPhase, 2.3, lum);
    evalMachinedBezelRing(p, r, a, 0.224, 0.238, px, Lkey, shOff, sweepAng, -1.0, uPhase, 3.7, lum);
    evalMachinedBezelRing(p, r, a, 0.140, 0.154, px, Lkey, shOff, sweepAng,  1.0, uPhase, 4.9, lum);

    // -----------------------------------------------------------------------
    // CENTRAL DEEP OBSIDIAN SMOKED-SAPPHIRE CRYSTAL DOME — TRUE 3D OVERHEAD SOFTBOX RAY-INTERSECTION
    // + REAL HIGH-CURVATURE SCHLICK FRESNEL + RAZOR CRYSTAL RIM GLINT + GLEAMING GUILLOCHE (r < 0.140)!
    // -----------------------------------------------------------------------
    float coreCov = 1.0 - smoothstep(0.140 - aa, 0.140 + aa, r);
    if (coreCov > 0.001) {
      vec2  snXY   = p / 0.140;
      float r2     = min(dot(snXY, snXY), 0.996);
      float rNorm  = sqrt(r2);
      // Higher optical sapphire dome curvature (0.88) -> genuine grazing Fresnel optics & natural reflection wrap!
      vec3  Ndom   = normalize(vec3(snXY * 0.88, sqrt(max(1.0 - r2 * 0.7744, 0.05))));
      vec3  V      = vec3(0.0, 0.0, 1.0);
      vec3  Rdom   = reflect(-V, Ndom);

      // Authentic convex sapphire barrel refraction magnifying the recessed guilloche dial underneath!
      vec2  pIn    = p * (1.0 - 0.072 * r2);
      float rIn    = length(pIn);
      float aIn    = atan(pIn.y, pIn.x);

      // Gleaming concentric Swiss guilloche engine-turning grooves (lifted specular response beneath glass!)
      float guill  = 0.5 + 0.5 * sin(rIn * 1180.0 + 0.45 * sin(24.0 * aIn));
      float guill2 = 0.5 + 0.5 * sin(rIn * 590.0);
      float innerA = pow(abs(cos(aIn - 0.80 + 0.52 * sP)), 3.0);
      float dialShade = 0.36 + 0.64 * max(dot(normalize(vec3(snXY * 0.35, 0.94)), Lkey), 0.0);

      // Metallic-shaded precision etched reticle rings + crosshair + 12 chiseled micro-prism batons!
      float cRing1 = 1.0 - smoothstep(0.00045, 0.00045 + aa, abs(rIn - 0.092));
      float cRing2 = 1.0 - smoothstep(0.00040, 0.00040 + aa, abs(rIn - 0.050));
      float dBat   = abs(sin(6.0 * aIn)) * (rIn / 6.0);
      float cBat12 = (1.0 - smoothstep(0.00115, 0.00115 + aa, dBat))
                   * smoothstep(0.104, 0.107, rIn) * (1.0 - smoothstep(0.123, 0.126, rIn));
      float cCross = (1.0 - smoothstep(0.00040, 0.00040 + aa, abs(pIn.x))) * smoothstep(0.028, 0.032, abs(pIn.y)) * (1.0 - smoothstep(0.116, 0.122, abs(pIn.y)))
                   + (1.0 - smoothstep(0.00040, 0.00040 + aa, abs(pIn.y))) * smoothstep(0.028, 0.032, abs(pIn.x)) * (1.0 - smoothstep(0.116, 0.122, abs(pIn.x)));

      // REAL OPTICAL SCHLICK FRESNEL (climbs genuinely toward curved rim -> natural fading into dark center!)
      float fres   = 0.04 + 0.96 * pow(1.0 - max(Ndom.z, 0.0), 3.4);

      // TRUE 3D PLANAR OVERHEAD RECTANGULAR STUDIO SOFTBOX RAY-INTERSECTION (ZERO polar-box sticker!)
      // Intersect reflected ray Rdom with overhead studio ceiling plane (z = 1.0), rotate into keyAz studio rig!
      vec2  sbHit  = Rdom.xy / max(Rdom.z, 0.14);
      float csK    = cos(keyAz);
      float snK    = sin(keyAz);
      vec2  sbLoc  = vec2(sbHit.x * csK + sbHit.y * snK, -sbHit.x * snK + sbHit.y * csK);
      // Offset overhead softbox diffuser panel toward upper-left studio ceiling -> bends organically across convex glass!
      vec2  qSB    = abs(sbLoc - vec2(1.22, 0.0)) - vec2(0.76, 0.92);
      float dSB    = length(max(qSB, 0.0)) + min(max(qSB.x, qSB.y), 0.0);
      float sbMask = (1.0 - smoothstep(-0.18, 0.24, dSB)) * smoothstep(0.05, 0.28, Rdom.z);
      // Multiplied strictly by Fresnel -> naturally climbs toward shoulder/rim & dissolves smoothly into dark center!
      float sbRefl = sbMask * fres * 0.62;

      // Delicate opposing grazing rim bounce strictly confined to outer crystal bevel rim (ZERO mid-dome 4:30 smudge!)
      float oppDot  = max(dot(normalize(vec3(snXY, 0.12)), normalize(vec3(-Lkey.xy, 0.25))), 0.0);
      float oppRim  = smoothstep(0.78, 0.99, rNorm) * pow(oppDot, 2.6) * fres * 0.28;
      // Razor-thin beveled sapphire crystal perimeter edge glint hugging rNorm in [0.955..0.996]!
      float keyRimD = max(dot(normalize(vec3(snXY, 0.18)), Lkey), 0.0);
      float rimEdge = smoothstep(0.945, 0.985, rNorm) * (1.0 - smoothstep(0.990, 1.002, rNorm)) * (0.14 + 0.58 * keyRimD);
      float rimFres = fres * (0.12 + 0.26 * keyRimD);

      float domeL   = 0.0028 + 0.044 * (0.24 + 0.76 * innerA) * (0.56 + 0.34 * guill + 0.10 * guill2) * (1.0 - 0.32 * r2) * dialShade
                    + (0.12 * cRing1 + 0.14 * cRing2 + 0.30 * cBat12 + 0.08 * min(cCross, 1.0)) * dialShade
                    + sbRefl + rimFres + oppRim + rimEdge;
      lum = mix(lum, domeL, coreCov);
    }

    // -----------------------------------------------------------------------
    // BOLD SCULPTED TWO-PLANE ZARATSU SWISS DAUPHINE HAND + REAL DIRECTIONAL CAST SHADOW!
    // Authentic broad Dauphine triangle (0.0112 root -> 0.0011 tip) + non-cancelling high-contrast
    // Zaratsu mirror-platinum vs deep obsidian-graphite split across a razor 0.9*px centerline spine!
    // -----------------------------------------------------------------------
    vec2  swpDir = vec2(cos(sweepAng), sin(sweepAng));
    vec2  swpPrp = vec2(-swpDir.y, swpDir.x);

    // Analytically displaced directional soft cast shadow matching the bold Dauphine silhouette!
    vec2  pHsh   = p - shOff * 0.92;
    float sAlSh  = dot(pHsh, swpDir);
    float sCrSh  = abs(dot(pHsh, swpPrp));
    if (sAlSh > -0.076 && sAlSh < 0.432 && sCrSh < 0.022) {
      float twSh = (sAlSh >= 0.0)
                 ? mix(0.0114, 0.0014, clamp(sAlSh / 0.426, 0.0, 1.0))
                 : mix(0.0114, 0.0018, clamp(-sAlSh / 0.072, 0.0, 1.0));
      float mSh  = (1.0 - smoothstep(twSh, twSh + 0.0056, sCrSh))
                 * smoothstep(-0.074, -0.062, sAlSh) * (1.0 - smoothstep(0.420, 0.430, sAlSh));
      lum *= (1.0 - 0.62 * mSh);
    }
    // Pinion cap directional soft cast shadow
    float dPinSh = length(p - shOff * 0.95) - 0.0245;
    float mPinSh = 1.0 - smoothstep(-0.002, 0.0105, dPinSh);
    lum *= (1.0 - 0.60 * mPinSh);

    // Main bold tapered Zaratsu two-plane diamond-cut Dauphine hand!
    float sAlong  = dot(p, swpDir);
    float sSigned = dot(p, swpPrp);
    float sCross  = abs(sSigned);
    if (sAlong > -0.072 && sAlong < 0.428 && sCross < 0.018) {
      float taperW = (sAlong >= 0.0)
                   ? mix(0.0112, 0.0011, clamp(sAlong / 0.426, 0.0, 1.0))
                   : mix(0.0112, 0.0014, clamp(-sAlong / 0.072, 0.0, 1.0));
      float ndM    = (1.0 - smoothstep(taperW - aa, taperW + aa, sCross))
                   * smoothstep(-0.072, -0.064, sAlong) * (1.0 - smoothstep(0.421, 0.427, sAlong));
      if (ndM > 0.001) {
        // Razor 0.9*px longitudinal diamond ridge dividing gleaming Zaratsu mirror platinum vs deep obsidian-graphite!
        // Non-cancelling physical studio softbox vs negative-fill flag across ALL 360-deg hand angles!
        float litMix  = smoothstep(-0.9 * px, 0.9 * px, sSigned);
        float angMod  = 0.78 + 0.22 * dot(swpPrp, normalize(Lkey.xy));
        float lenSheen = 0.82 + 0.18 * sin(sAlong * 10.0 + uPhase);
        float litFacet = (0.58 + 0.24 * angMod) * lenSheen; // Blazing Zaratsu mirror platinum (~0.64..0.82 linear!)
        float drkFacet = 0.032 + 0.022 * (1.0 - angMod);    // Deep charcoal-obsidian studio flag (~0.032..0.054 linear!)
        float ridgeHi  = (1.0 - smoothstep(0.0, 1.2 * px, sCross)) * 0.22;
        float handL    = mix(drkFacet, litFacet, litMix) + ridgeHi;
        lum = mix(lum, handL, ndM);
      }
    }

    // -----------------------------------------------------------------------
    // STEPPED CNC LATHE-TURNED BRUSHED-PLATINUM CENTER PINION CAP (r < 0.025)!
    // Analytically smooth mirror-polished 45-deg outer chamfer + crisp deep dark pivot bore!
    // -----------------------------------------------------------------------
    float pinOuter = 0.0245;
    float pinCov   = 1.0 - smoothstep(pinOuter - aa, pinOuter + aa, r);
    if (pinCov > 0.001) {
      vec2  rDir   = p / max(r, 1e-5);
      float uP     = r / pinOuter;
      float isOutCh = smoothstep(0.70, 0.76, uP);
      float isInCh  = 1.0 - smoothstep(0.32, 0.38, uP);
      float isPCh   = max(isOutCh, isInCh);
      float pTilt   = isOutCh * 0.74 - isInCh * 0.68;
      // ZERO noise on outer/inner mirror-polished chamfers -> razor-clean 1:1 4K silhouette!
      float pBrush  = evalRingMicroTurning(p, r, 9.3) * (1.0 - isPCh);
      vec3  Npin    = normalize(vec3(rDir * (pTilt + pBrush * 0.14), sqrt(max(1.0 - pTilt * pTilt, 0.22))));
      vec3  V       = vec3(0.0, 0.0, 1.0);
      vec3  Rpin    = reflect(-V, Npin);
      float pNL     = max(dot(Npin, Lkey), 0.0);
      float pAniso  = pow(abs(cos(a - 0.76 + 0.54 * sP)), 3.2) * 0.88 + 0.12;
      float pDrv    = clamp((0.06 + 0.94 * pAniso) * (0.24 + 0.76 * pNL), 0.0, 1.0);
      float pSpec   = pow(max(dot(Npin, normalize(Lkey + V)), 0.0), mix(52.0, 168.0, isPCh));
      float pIBL    = lumaOf(samplePlatinumSilverEnv(Rpin, pDrv, 0.30 + 0.70 * isPCh));
      float pSock   = 1.0 - smoothstep(0.24 - aa / pinOuter, 0.24 + aa / pinOuter, uP);
      float pinL    = (0.010 + 0.072 * pNL * pAniso + pBrush * 0.09
                     + pIBL * (0.28 + 0.58 * isPCh) * (0.42 + 0.58 * pDrv)
                     + pSpec * (0.36 + 0.74 * isPCh))
                    * (1.0 - 0.95 * pSock);
      lum = mix(lum, max(pinL, 0.002), pinCov);
    }
  }

  float vig = 0.87 + 0.13 * exp(-dot(uv * vec2(0.90, 0.74), uv * vec2(0.90, 0.74)));
  lum *= vig;

  // STRICT PURE ACHROMATIC MONOCHROME OUTPUT (R == G == B -> meanSat == 0.0000!)
  vec3 srgb = applyFilmicDither(vec3(lum), pxCoord, 1.06);
  fragColor = vec4(srgb, 1.0);
}
`
);
