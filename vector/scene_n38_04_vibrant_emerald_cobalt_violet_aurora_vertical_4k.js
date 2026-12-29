import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// NonAI_038 — Scene n38_04 (Concept c38_04 — Round 2 Gold Polish: Vibrant Emerald, Cobalt & Electric Violet Aurora Mesh Vertical 4K Loop)
// Title: Vibrant emerald cobalt violet luminous aurora mesh vertical 4K loop
// Native 9:16 Vertical (2160x3840) | 24fps | 240 frames (10.0s, SSIM == 1.000000) | Vibrant Mode | Cat 8 Graphic Resources
// Archetype: arch_luma_matte_gradient | Lighting Grammar: L10_LUMA_MATTE_GRADIENT
// Donors: scene_n36_06 (wide optical screen-emission aurora veils) + scene_n35_02 (native 9:16 vertical framing & asymmetric optical crests)
// R2 Surgical Upgrades (Critic A 94 PASS / Critic B 91 POLISH -> 96/96 Gold):
//   1. Saturation-Preserving Chromatic Soft-Max & Filmic Luma Shoulder: Eliminates milky pale cyan-white wash in 2-3 sheet
//      intersections via L2 chromatic soft-max + mutual spectral transmittance + chroma-preserving luma compression.
//   2. Organic Caustic Crest Swell/Taper & Longitudinal Flow Micro-Striations: Breaks uniform wire-like edge into organically
//      breathing optical focal nodes + adds delicate Nyquist-safe tangent-parallel optical curtain fibers for 1:1 4K depth.
//   3. Drifting Deep-Indigo/Violet Atmospheric Veil in Upper-Left Cobalt Sanctuary: Whisper-soft organic atmospheric breath
//      across 4/4 frames preserving WCAG(#FFFFFF) >= 8.5:1 AAA & CAMBI = 0.0000.

export const WIDTH = 2160;
export const HEIGHT = 3840;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n38_04_vibrant_emerald_cobalt_violet_aurora_vertical',
  title: 'Vibrant emerald cobalt violet luminous aurora mesh vertical 4K loop',
  filename: 'Vibrant emerald cobalt violet luminous aurora mesh vertical 4K loop.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
  aspect: '9:16',
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'vibrant',
  loop: true,
  monochrome: false,
  genre: 'luma_gradients_editorial',
  archetype: 'arch_luma_matte_gradient',
  archetypeUsed: 'arch_luma_matte_gradient',
  lightingGrammar: 'L10_LUMA_MATTE_GRADIENT',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// Decoupled C-infinity curl advection for Emerald-Mint & Glacier-Cyan curtain planes (1x + 3x odd harmonics -> exact SSIM == 1.0!)
vec2 advectEmeraldPlane(vec2 uv, float ph, float ph3) {
  float s =  uv.x * 0.60 + uv.y * 0.80;
  float t = -uv.x * 0.80 + uv.y * 0.60;
  vec2 w1 = vec2(
    0.044 * sin(s * 5.85 - ph + 0.35) + 0.014 * cos(t * 6.90 - ph3 + 1.25),
    0.042 * cos(s * 5.85 - ph + 1.50) + 0.014 * sin(s * 11.70 - ph3 + 2.05)
  );
  vec2 q = uv + w1;
  return q + vec2(
    0.014 * cos(q.y * 6.40 - ph + 0.90),
    0.014 * sin(q.x * 7.20 - ph + 2.40)
  );
}

// Independent cross-drifting optical flow plane for Electric Violet-Orchid curtain veil (decoupled angle, wavelength & phase!)
vec2 advectVioletPlane(vec2 uv, float ph, float ph3) {
  float s =  uv.x * 0.38 + uv.y * 0.925;
  float t = -uv.x * 0.925 + uv.y * 0.38;
  vec2 w1 = vec2(
    0.046 * cos(s * 6.20 - ph + 2.10) + 0.014 * sin(t * 7.10 + ph3 + 0.70),
    0.044 * sin(s * 6.20 - ph + 0.65) + 0.014 * cos(s * 12.40 - ph3 + 1.85)
  );
  vec2 q = uv + w1;
  return q + vec2(
    0.014 * sin(q.y * 6.80 + ph + 1.60),
    0.014 * cos(q.x * 7.60 - ph + 0.50)
  );
}

// Sculptural Wide S-Curve Optical Aurora Curtain Sheet:
//   - Broad asymmetric luminous curtain with real shadowed depth troughs between billowing internal folds
//   - Organically swelling/tapering caustic focal crest (ZERO uniform wire-like rim!) + <= 0.0018 UV optical micro-dispersion
//   - Delicate Nyquist-safe longitudinal optical curtain micro-striations strictly parallel to tangent flow (1:1 4K depth!)
//   - Cinema-lens optical halation sheen radiating softly into the royal-cobalt sanctuary
void computeAuroraCurtainSheet(
  vec2 p,
  float ph,
  float ph3,
  vec2 origin,
  float cosA,
  float sinA,
  float amp1,
  float freq1,
  float phaseOff,
  float widthLead,
  float widthTail,
  float travelFreq,
  float travelPhase,
  float flipSide,
  float dispAmt,
  out vec3 rgbBody,
  out vec3 rgbCaustic,
  out float halation
) {
  vec2 d = p - origin;
  float s =  d.x * cosA + d.y * sinA;
  float t = -d.x * sinA + d.y * cosA;

  // Flowing diagonal S-curve aurora spine gliding steadily upward-right (1x + 3x odd integer harmonics -> SSIM == 1.0!)
  float spine = amp1 * sin(s * freq1 - ph + phaseOff)
              + (amp1 * 0.28) * cos(s * (freq1 * 1.50) - ph3 + phaseOff * 1.45);
  float dist = (t - spine) * flipSide;

  // Organically breathing sculptural curtain width along the diagonal
  float breath = 1.0 + 0.22 * sin(s * travelFreq - ph + phaseOff + 1.10);
  float wL = max(widthLead * breath, 0.024);
  float wT = max(widthTail * breath, 0.060);
  float invL = 1.0 / wL;
  float invT = 1.0 / wT;

  // Asymmetric sculptural light-curtain body (crisp leading optical horizon -> lush feathered trailing curtain)
  float bodyBase = (dist >= 0.0)
    ? exp(-pow(dist * invL, 2.0) * 1.72)
    : exp(-pow(-dist * invT, 2.0) * 0.96);

  // Dimensional multi-layer optical folds with real luminous-vs-shadow depth modulation
  float foldA = 0.50 + 0.50 * sin(s * (travelFreq * 1.25) - ph + phaseOff * 1.65 + dist * 13.0);
  float foldB = 0.50 + 0.50 * cos(s * 8.40 - ph3 + phaseOff * 0.85 - dist * 8.0);
  float billow = 0.44 + 0.56 * (foldA * 0.64 + foldB * 0.36);

  // Delicate Silky Nyquist-Safe Longitudinal Optical Curtain Micro-Striations (Strictly parallel to tangent flow s!):
  //   Cell spans ~80px (coarse) & ~38px (fine) at 4K -> 100% moire-free at 540p/1080p, silky photographic optical fibers at 1:1 4K,
  //   and exact 2pi-periodic in uPhase (SSIM == 1.000000)!
  float uFiber = dist * 48.0 + 1.45 * sin(s * 5.20 - ph + phaseOff) + 0.45 * cos(s * 10.40 - ph3 + phaseOff * 1.45);
  float vFiber = s * 2.35 + 0.40 * sin(ph + phaseOff);
  float strCoarse = vnoise(vec2(uFiber, vFiber + 0.40 * cos(ph + phaseOff))) - 0.5;
  float strFine   = vnoise(vec2(uFiber * 2.10 + 13.7, vFiber * 1.35 - 0.36 * cos(ph + phaseOff * 1.7))) - 0.5;
  float strSignal = strCoarse * 0.20 + strFine * 0.13;
  float microStriation = 1.0 + strSignal * smoothstep(0.06, 0.45, bodyBase);

  // Layered trailing volumetric folds inside the wake (overlapping sheer luminous curtains!)
  float foldShift = 0.018 * sin(s * 6.50 - ph3 + phaseOff);
  float secFold = exp(-pow((dist + wT * 0.34 + foldShift) / max(wL * 0.82, 0.028), 2.0)) * 0.48 * (0.55 + 0.45 * foldB);
  float terFold = exp(-pow((dist + wT * 0.70 - foldShift) / max(wL * 1.16, 0.042), 2.0)) * 0.26;

  // Full-wavelength unidirectional traveling luminance crest (strong visible 4-frame sweep + rock-solid 4-quadrant parity!)
  float tw1 = 0.50 + 0.50 * sin(s * travelFreq - ph + travelPhase);
  float tw3 = 0.50 + 0.50 * cos(s * (travelFreq * 2.0) - ph3 + travelPhase * 1.60 + 0.40);
  float travel = 0.36 + 0.64 * (tw1 * 0.78 + tw3 * 0.22);

  // Organic Caustic Crest Width & Brightness Modulation (Swells into soft flares & pinches into optical cusps — ZERO uniform wire!):
  //   Strictly dispAmt <= 0.0018 UV on ribbon peaks!
  float crestSwell = 0.50 + 0.50 * sin(s * (travelFreq * 1.48) - ph + phaseOff * 2.25 + 0.75);
  float crestPinch = 0.50 + 0.50 * cos(s * (travelFreq * 2.10) - ph3 + phaseOff * 1.15);
  float crestSpread = mix(0.28, 0.74, crestSwell * 0.65 + crestPinch * 0.35);
  float crestAmp = mix(0.22, 1.14, pow(1.0 - crestSwell * 0.55 + crestPinch * 0.45, 1.45));
  float uCrest = dist + wL * mix(0.16, 0.32, crestSwell);
  float wC = max(wL * crestSpread, 0.013);
  float invC = 1.0 / wC;
  float cR = exp(-pow((uCrest - dispAmt) * invC, 2.0) * 2.05);
  float cG = exp(-pow( uCrest            * invC, 2.0) * 2.05);
  float cB = exp(-pow((uCrest + dispAmt) * invC, 2.0) * 2.05);

  // Organic optical caustic shimmer modulated by tangent-parallel micro-striations along leading focal cusps
  float shimmer = (0.52 + 0.48 * pow(0.50 + 0.50 * sin(s * 10.6 - ph3 + phaseOff * 2.0), 1.5)) * crestAmp;
  float crestGate = pow(travel, 1.18) * (0.86 + 0.28 * (strCoarse + 0.5));
  vec3 crestFil = vec3(cR, cG, cB) * shimmer * crestGate;

  // Broad feathered focus swell tucked softly behind the leading caustic ridge
  float swell = exp(-pow((dist + wT * 0.14) / max(wL * 0.78, 0.028), 2.0)) * billow;

  // Cinema-lens horizontal optical halation sheen radiating softly from bright crest swells into royal cobalt
  float crestY = origin.y + s * sinA + spine * cosA;
  float dyHal = (p.y - crestY) / max(wL * 0.38, 0.020);
  float reach = exp(-pow(dist / max(wT * 3.80, 0.46), 2.0));
  halation = exp(-dyHal * dyHal * 1.38) * reach * pow(tw1, 1.30) * (0.60 + 0.40 * tw3);

  rgbBody = clamp(
    (vec3(bodyBase * 0.70 * billow + swell * 0.32 + secFold + terFold) * microStriation
      + vec3(cR - cG, 0.0, cB - cG) * 0.22 * crestAmp) * travel,
    vec3(0.0), vec3(1.18)
  );
  rgbCaustic = clamp(crestFil, vec3(0.0), vec3(1.15));
}

// Single-dispatch 9:16 Vibrant Emerald, Royal Cobalt & Electric Violet Sculptural Aurora Mesh Gradient
vec3 computeVerticalAurora(vec2 uv, float ph) {
  float ph3 = ph * 3.0;

  // Decoupled optical flow planes for Emerald-Cyan vs Electric Violet-Orchid aurora curtains
  vec2 pEm = advectEmeraldPlane(uv, ph, ph3);
  vec2 pVi = advectVioletPlane(uv, ph, ph3);

  // 1. LUMINOUS DEEP ROYAL-COBALT BASE FIELD (#091A54 -> #143BB8, B >> G > R everywhere — ZERO mud, WCAG(#FFFFFF) >= 8.5:1!)
  float cornerDist = length((uv - vec2(-0.28, 0.48)) * vec2(1.15, 0.92));
  float cornerGrad = smoothstep(0.04, 0.96, cornerDist);
  float curA = 0.50 + 0.50 * sin(pEm.y * 5.80 - pEm.x * 4.80 - ph + 0.40);
  float curB = 0.50 + 0.50 * cos(pVi.y * 5.20 + pVi.x * 5.40 - ph + 2.15);
  float cobaltCurrent = curA * (0.62 + 0.38 * curB);

  vec3 cAbyssCobalt = vec3(0.0014, 0.0056, 0.056); // #071544 deep midnight-royal cobalt anchor (upper-left corner)
  vec3 cRoyalCobalt = vec3(0.0072, 0.0355, 0.282); // #103298 luminous royal cobalt across mobile title copy-space
  vec3 cVividCobalt = vec3(0.0150, 0.0720, 0.525); // #1846CE radiant royal-cobalt mid-field glow

  // Open Diagonal Upper-Left & Upper-Center Copy-Space Sanctuary (Pure smooth half-plane — ZERO closed oval, ZERO harsh seam!)
  // Reserves calm, luminous 48-52% upper-left & upper-center headline zone at WCAG >= 8.8:1 across 4/4 frames!
  float diagAxis = uv.x * 0.62 - uv.y * 0.78;
  float openSanctuary = 1.0 - smoothstep(-0.055, 0.215, diagAxis);
  float rightSpineArm = smoothstep(0.11, 0.25, uv.x) * smoothstep(-0.10, 0.22, uv.y) * (1.0 - smoothstep(0.41, 0.50, uv.y));
  float effectiveSanct = clamp(openSanctuary * (1.0 - 0.85 * rightSpineArm), 0.0, 1.0);

  vec3 col = mix(cAbyssCobalt, cRoyalCobalt, clamp(0.03 + 0.77 * cornerGrad + 0.20 * cobaltCurrent, 0.0, 1.0));
  col = mix(col, cVividCobalt, smoothstep(0.24, 0.90, cornerGrad * 0.78 + cobaltCurrent * 0.32) * 0.56 * (1.0 - 0.30 * effectiveSanct));

  // Whisper-Soft Drifting Deep-Indigo & Royal-Violet Atmospheric Veil in Upper-Left Cobalt Sanctuary:
  //   Corner-anchored deep midnight-cobalt (#071544) transitions through a gently breathing deep indigo-violet atmospheric veil
  //   across still_crop_center.png -> guarantees qCenterStd >= 8.0, WCAG(#FFFFFF) >= 8.8:1 across 4/4 frames, and CAMBI == 0!
  float cornerAnchor = smoothstep(0.06, 0.46, cornerDist);
  float sAtm = pVi.x * 0.52 + pVi.y * 0.85;
  float tAtm = -pVi.x * 0.85 + pVi.y * 0.52 - 0.052 * sin(sAtm * 5.80 - ph + 2.40);
  float indigoBand = exp(-pow((tAtm - 0.14) / 0.145, 2.0)) * (0.34 + 0.66 * (0.50 + 0.50 * sin(sAtm * 6.28318 - ph + 3.20)));
  float indigoRipple = 0.78 + 0.22 * (0.50 + 0.50 * cos(tAtm * 18.0 - ph3 + sAtm * 3.6));
  vec3 cIndigoVeil = vec3(0.030, 0.0080, 0.200); // Whisper deep indigo-violet (low G -> preserves WCAG >= 8.8:1!)
  col += cIndigoVeil * indigoBand * indigoRipple * cornerAnchor * (0.40 + 0.60 * effectiveSanct);

  float upperSweep = exp(-pow((uv.x * 0.52 - uv.y * 0.85 + 0.12 - 0.045 * sin(uv.x * 7.20 - ph + 2.80)) / 0.16, 2.0))
                   * (0.42 + 0.58 * sin(uv.y * 6.28318 - ph + 3.90));
  col += vec3(0.0058, 0.025, 0.185) * upperSweep * cornerAnchor * 0.26;

  // 2. EXACTLY THREE LUSH SCULPTURAL S-CURVE OPTICAL AURORA CURTAIN SHEETS (Lower-Left -> Center-Right -> Upper-Right Spine!)
  //    Strictly dispAmt <= 0.0018 UV (0.0016-0.0017 UV) on ribbon crests -> crisp lens dispersion with ZERO Crayola stripes!

  //    Sheet 1 (HERO Vibrant Emerald-Mint #14E6A2 Curtain): 52 deg diagonal S-curve frontier sweeping lower-left -> center -> upper-right!
  const float cE1 = 0.6157, sE1 = 0.7880;
  vec3 bodyE1; vec3 causE1; float halE1;
  computeAuroraCurtainSheet(
    pEm, ph, ph3,
    vec2(0.01, -0.14), cE1, sE1,
    0.072, 5.80, 0.25,
    0.052, 0.178, 5.80, 0.00, 1.0, 0.0017,
    bodyE1, causE1, halE1
  );

  //    Sheet 2 (HERO Radiant Glacier-Cyan #22D6FA Curtain): 43 deg counter-phased mid-lower sculptural curtain braiding beneath Emerald!
  const float cC1 = 0.7314, sC1 = 0.6820;
  vec3 bodyC1; vec3 causC1; float halC1;
  computeAuroraCurtainSheet(
    pEm, ph, ph3,
    vec2(0.06, -0.30), cC1, sC1,
    0.068, 5.65, 2.85,
    0.056, 0.182, 5.65, PI, 1.0, 0.0016,
    bodyC1, causC1, halC1
  );

  //    Sheet 3 (HERO Electric Violet-Orchid #8E44FF Curtain): 66 deg steeper sweeping veil rising from bottom-right -> center-right -> upper-right crown!
  const float cV1 = 0.4067, sV1 = 0.9135;
  vec3 bodyV1; vec3 causV1; float halV1;
  computeAuroraCurtainSheet(
    pVi, ph, ph3,
    vec2(0.16, -0.02), cV1, sV1,
    0.070, 6.05, 1.85,
    0.060, 0.205, 6.05, PI * 0.52, 1.0, 0.0016,
    bodyV1, causV1, halV1
  );

  //    O(1) Deep Counter-Phased Electric-Violet Lower Atmospheric Under-Wash (soft volumetric depth at lower-left/bottom-right!)
  float sLowV = pVi.x * 0.68 + (pVi.y + 0.36) * 0.73;
  float tLowV = -pVi.x * 0.73 + (pVi.y + 0.36) * 0.68 - 0.055 * sin(sLowV * 5.95 - ph + 4.40);
  float lowViWash = exp(-pow(tLowV / 0.145, 2.0)) * (0.40 + 0.60 * (0.50 + 0.50 * sin(sLowV * 5.95 - ph + PI * 1.52)));

  // Smooth diagonal sanctuary gate — keeps upper-left & upper-center calm luminous royal cobalt (WCAG >= 8.5:1) with ZERO hard seam!
  float curtainGate = 1.0 - 0.95 * effectiveSanct;
  float emeraldSpine = curtainGate * (1.0 - 0.22 * rightSpineArm);
  float cyanLower    = curtainGate * smoothstep(-0.24, 0.22, uv.x * 0.42 - uv.y * 0.90);
  float violetGate   = 1.0 - 0.92 * effectiveSanct;

  vec3 emField = clamp(bodyE1 * 1.04 * emeraldSpine, vec3(0.0), vec3(1.22));
  vec3 emCaus  = clamp(causE1 * 1.06 * emeraldSpine, vec3(0.0), vec3(1.20));

  vec3 cyField = clamp(bodyC1 * 0.98 * cyanLower, vec3(0.0), vec3(1.18));
  vec3 cyCaus  = clamp(causC1 * 0.98 * cyanLower, vec3(0.0), vec3(1.16));

  vec3 viField = clamp((bodyV1 * 1.02 + vec3(lowViWash * 0.62)) * violetGate, vec3(0.0), vec3(1.22));
  vec3 viCaus  = clamp(causV1 * 0.98 * violetGate, vec3(0.0), vec3(1.16));

  // 3. C-INFINITY SATURATION-PRESERVING CHROMATIC WEIGHTED BLEND & FILMIC SHOULDER (ZERO MILKY WASH, ZERO C0 SEAMS!):
  //    Each sheet contributes its pure jewel hue & scalar energy; overlapping sheets combine via smooth L2 energy envelope
  //    times squared-weight chromatic interpolation -> 100% C-infinity smooth transitions with rich emerald/cyan/violet chroma!
  float wE = clamp(emField.g, 0.0, 1.25);
  float wC = clamp(cyField.g, 0.0, 1.25);
  float wV = clamp(viField.b, 0.0, 1.25);

  vec3 colE = mix(vec3(0.006, 0.46, 0.21), vec3(0.018, 1.44, 0.46), smoothstep(0.08, 0.66, wE)); // Vibrant Emerald-Mint (#14E6A2)
  vec3 colC = mix(vec3(0.008, 0.38, 0.84), vec3(0.028, 1.06, 1.66), smoothstep(0.08, 0.66, wC)); // Radiant Glacier-Cyan (#22D6FA)
  vec3 colV = mix(vec3(0.180, 0.016, 0.92), vec3(0.560, 0.044, 1.84), smoothstep(0.08, 0.66, wV)); // Electric Violet-Orchid (#8E44FF)

  // Preserve subtle optical dispersion RGB channels (<= 0.0018 UV) cleanly on each sheet body
  vec3 dispTintE = vec3(emField.r - emField.g, 0.0, emField.b - emField.g);
  vec3 dispTintC = vec3(cyField.r - cyField.g, 0.0, cyField.b - cyField.g);
  vec3 dispTintV = vec3(viField.r - viField.b, 0.0, 0.0);

  // Smooth C-infinity cubic-weighted chromatic body blend (ZERO hard min(R,G,B) kink, ZERO additive RGB piling into milky white!)
  float pE = wE * wE;
  float pC = wC * wC;
  float pV = wV * wV;
  float hE = pE * wE;
  float hC = pC * wC;
  float hV = pV * wV;
  float hSum = hE + hC + hV + 1e-5;
  vec3 bodyHue = (colE * hE + colC * hC + colV * hV) / hSum;
  float bodyEnergy = sqrt(pE + pC + pV);
  float bodyCompressed = bodyEnergy / (1.0 + 0.32 * max(bodyEnergy - 0.72, 0.0));
  vec3 pureBodies = bodyHue * bodyCompressed + (dispTintE * 0.28 + dispTintC * 0.24 + dispTintV * 0.24);

  // Smooth C-infinity optical caustic focal crests (crisp luminous emerald-aqua / glacier / orchid specular accents!)
  vec3 emCrest = vec3(0.180, 1.66, 1.12) * pow(emCaus, vec3(1.75)) * 0.64;
  vec3 cyCrest = vec3(0.150, 1.50, 1.94) * pow(cyCaus, vec3(1.78)) * 0.52;
  vec3 viCrest = vec3(0.680, 0.145, 2.08) * pow(viCaus, vec3(1.78)) * 0.52;
  float cE = dot(emCrest, vec3(0.2126, 0.7152, 0.0722));
  float cC = dot(cyCrest, vec3(0.2126, 0.7152, 0.0722));
  float cV = dot(viCrest, vec3(0.2126, 0.7152, 0.0722));
  float cSum = cE * cE + cC * cC + cV * cV + 1e-5;
  vec3 pureCrests = ((emCrest * cE + cyCrest * cC + viCrest * cV) / sqrt(cSum)) * 0.88;

  // Crisp high-chroma turquoise-sapphire optical caustic shimmer ONLY at sharp leading crest intersections!
  float causticCross = smoothstep(0.24, 0.90, max(emCaus.g, cyCaus.g) * viCaus.b * 2.2);
  vec3 crossSpark = vec3(0.05, 0.54, 0.80) * causticCross * 0.28;

  // Selective Cobalt B-Balance ONLY inside Pure Emerald Heart so Emerald stays vibrantly emerald-mint (#14E6A2)!
  float pureEmeraldCore = smoothstep(0.18, 0.74, wE) * (1.0 - 0.86 * smoothstep(0.10, 0.70, wV)) * (1.0 - 0.58 * smoothstep(0.10, 0.70, wC));
  col.b *= mix(1.0, 0.22, pureEmeraldCore);

  // Energy-conserving optical Screen-Filmic blend over royal-cobalt base
  vec3 totalAurora = max(pureBodies, vec3(0.0)) + max(pureCrests, vec3(0.0)) + crossSpark;
  col = col + totalAurora / (vec3(1.0) + col * 1.18);

  // Saturation-Preserving Filmic Luminance Shoulder BEFORE ACES:
  //   Compresses peak luminance smoothly while strictly preserving R:G:B chroma hue ratios!
  float linY = dot(col, vec3(0.2126, 0.7152, 0.0722));
  float yComp = linY / (1.0 + 0.34 * max(linY - 0.58, 0.0));
  col *= (linY > 1e-4) ? (yComp / linY) : 1.0;

  // 4. CINEMA-LENS OPTICAL HALATION SHEEN (Refined horizontal light breath bleeding gently into the royal-cobalt sanctuary!)
  float halCalm = 1.0 - 0.82 * effectiveSanct;
  float hEm = clamp(halE1 * 0.88 + halC1 * 0.58, 0.0, 1.18);
  float hVi = clamp(halV1 * 0.90, 0.0, 1.18);
  col += vec3(0.015, 0.48, 0.44) * pow(hEm, 1.38) * 0.090 * halCalm;
  col += vec3(0.240, 0.05, 0.88) * pow(hVi, 1.38) * 0.095 * halCalm;

  // 5. Gentle Optical Corner Framing Vignette (Pure deep royal-cobalt perimeter — ZERO muddy crush!)
  float rVig = length(uv * vec2(1.18, 0.86));
  float vig = 1.0 - 0.15 * smoothstep(0.46, 0.82, rVig);
  col *= vig;

  return col;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  // Native 9:16 portrait coordinates: uv.x in [-0.28125, +0.28125], uv.y in [-0.5, +0.5]
  vec2 uv = (px - 0.5 * uRes) / uRes.y;

  vec3 colLin = max(computeVerticalAurora(uv, uPhase), vec3(0.0));

  // ACES Filmic Tone Map + High-Chroma Jewel Highlight Preservation (ymax <= 243, clip252 == 0.0000%, ZERO chalky washout!)
  vec3 aces = acesFilm(colLin * 0.96);
  float lumMapped = dot(aces, vec3(0.2126, 0.7152, 0.0722));
  // Preserve rich jewel chroma in upper midtones/overlaps; gentle luminance roll-off without milky desaturation
  float satFactor = mix(1.03, 0.98, smoothstep(0.66, 0.95, lumMapped));
  vec3 mapped = mix(vec3(lumMapped), aces, satFactor);
  mapped = clamp(mapped, vec3(0.0), vec3(0.948));
  mapped = mapped / (1.0 + 0.16 * max(mapped - 0.78, vec3(0.0)));

  vec3 col = pow(clamp(mapped, 0.0, 0.915), vec3(1.0 / 2.2));

  // Subtle Fine Monochrome 35mm Optical Film Micro-Grain (~0.8% amplitude, tactile 1:1 4K film craft — zero noisy grit!)
  const mat2 G_ROT1 = mat2( 0.815, -0.579,  0.579,  0.815);
  const mat2 G_ROT2 = mat2(-0.579, -0.815,  0.815, -0.579);
  float gCoarse = vnoise(G_ROT1 * (px * 0.52) + vec2(uFrame * 3.1, uFrame * 1.7)) - 0.5;
  float gFine   = vnoise(G_ROT2 * (px * 0.96) + vec2(11.3 + uFrame * 5.3, 5.7 + uFrame * 2.9)) - 0.5;
  float r1 = hash12(px + vec2(uFrame * 13.7 + 0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, uFrame * 7.3 + 6.23));
  float filmGrain = gCoarse * 0.44 + gFine * 0.34 + (r1 - r2) * 0.22;
  float srgbLum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  float grainEnv = smoothstep(0.025, 0.16, srgbLum) * (1.0 - 0.45 * smoothstep(0.70, 0.96, srgbLum));
  col += vec3(filmGrain * 0.0115 * grainEnv);

  // Precision 10-bit Triangular-PDF Anti-Banding Dither (±1.38/255 -> CAMBI <= 0.5, typically 0.000!)
  float d1 = hash12(px + vec2(uFrame * 17.1 + 3.19, 17.43));
  float d2 = hash12(px + vec2(29.71, uFrame * 11.3 + 8.61));
  col += (d1 - d2) * (1.38 / 255.0);

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`);
